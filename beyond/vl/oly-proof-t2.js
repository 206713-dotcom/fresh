// The Proof Toolkit, topic 2 — Induction and counting. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: what is new or counted gold, friends and crossings rose, strangers and the second count blue, results lime.
(function () {
  const PI = Math.PI, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k, ease = k => { k = cl(k); return k * k * (3 - 2 * k); };
  const N = (...s) => s.join(' ');   // one string is one sentence, so "at" can be counted
  const T = (x, y, s, at, col, px, al) => ({ t: 'text', x, y, s, at, col, px: px || 22, al });
  const S = (o, step) => Object.assign(o, { step });
  const fx = (h, n, items, d2) => ({ k: 'fx', h, n, items, d2(g, u, t, TT, K) { const sec = k => BVLCore.uAt(this, k) * this.d, at = k => t - sec(k); d2(g, { t, at, sec, K, on: (k, d) => ease(at(k) / (d || .9)), C: K.C, arrow: K.arrow, line: K.line, dot: K.dot, say: (s, x, y, c, px, al) => K.label(g, s, x, y, c, px || 22, al || 'center', '600') }); } });
  const fade = (g, a, f) => { if (a <= 0) return; g.save(); g.globalAlpha *= cl(a); f(); g.restore(); };
  const shape = (g, p, fill, edge, lw) => { g.beginPath(); p.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.closePath(); if (fill) { g.fillStyle = fill; g.fill(); } if (edge) { g.strokeStyle = edge; g.lineWidth = lw || 2; g.stroke(); } };
  const PAL = ['#e8bd62', '#8cc8ff', '#f6a58a', '#9fe0b6', '#c9b4ff', '#e4eeb2'];

  // pieces of a convex shape cut by straight lines
  const area = p => Math.abs(p.reduce((s, q, i) => { const r = p[(i + 1) % p.length]; return s + q[0] * r[1] - r[0] * q[1]; }, 0)) / 2;
  const split = (p, a, b) => { const s = q => (b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0]), L = [], R = []; p.forEach((q, i) => { const r = p[(i + 1) % p.length], u = s(q), v = s(r); if (u >= -1e-6) L.push(q); if (u <= 1e-6) R.push(q); if (u * v < -1e-9 && Math.abs(u) > 1e-6 && Math.abs(v) > 1e-6) { const k = u / (u - v), m = [q[0] + (r[0] - q[0]) * k, q[1] + (r[1] - q[1]) * k]; L.push(m); R.push(m); } }); return [L, R].filter(z => z.length > 2 && area(z) > 1); };
  const cut = (P, a, b) => P.flatMap(p => split(p, a, b));
  const meet = (a, b, c, d) => { const D = (b[0] - a[0]) * (d[1] - c[1]) - (b[1] - a[1]) * (d[0] - c[0]), k = ((c[0] - a[0]) * (d[1] - c[1]) - (c[1] - a[1]) * (d[0] - c[0])) / D, m = ((c[0] - a[0]) * (b[1] - a[1]) - (c[1] - a[1]) * (b[0] - a[0])) / D; return k > .001 && k < .999 && m > .001 && m < .999 ? [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, k] : null; };

  // six dots on a circle, set so that no three chords meet in a point
  const DEG = [-70, 47, 172, -1, 123, 241], QX = 285, QY = 320, QR = 185;
  const ON = d => [QX + QR * Math.cos(d * PI / 180), QY + QR * Math.sin(d * PI / 180)], DOT = DEG.map(ON);
  const disc = [...Array.from({ length: 180 }, (_, i) => i * 2), ...DEG].map(d => (d + 360) % 360).sort((a, b) => a - b).filter((v, i, z) => !i || v - z[i - 1] > 1e-9).map(ON);
  const PIECES = [[disc]]; DOT.forEach((p, i) => { let R = PIECES[i]; for (let j = 0; j < i; j++) R = cut(R, p, DOT[j]); PIECES.push(R); });   // PIECES[n]: after n dots, 1 1 2 4 8 16 31
  const byAngle = PIECES[6].map((p, i) => [p, i]).sort((a, b) => { const c = p => { const x = p.reduce((s, q) => s + q[0], 0) / p.length - QX, y = p.reduce((s, q) => s + q[1], 0) / p.length - QY; return Math.atan2(y, x); }; return c(a[0]) - c(b[0]); }).map(x => x[0]);

  // four lines across a sheet: 11 pieces
  const SHEET = [[60, 115], [540, 115], [540, 505], [60, 505]], LN = [[[60, 450], [540, 200]], [[540, 306], [60, 334]], [[441, 505], [60, 256]], [[328, 505], [538, 115]]];
  const SP = [[SHEET]]; LN.forEach(l => SP.push(cut(SP[SP.length - 1], ...l)));
  const HIT = LN.slice(0, 3).map(l => meet(...LN[3], ...l)).sort((a, b) => a[2] - b[2]);
  const along = (Ps, l) => Ps.map(p => split(p, ...l)).filter(z => z.length === 2).map(z => { const e = z[0].filter(q => Math.abs((l[1][0] - l[0][0]) * (q[1] - l[0][1]) - (l[1][1] - l[0][1]) * (q[0] - l[0][0])) < .5), k = e.reduce((s, q) => s + Math.hypot(q[0] - l[0][0], q[1] - l[0][1]), 0) / e.length; return [k, z[0]]; }).sort((a, b) => a[0] - b[0]).map(z => z[1]);
  const NEW = along(SP[3], LN[3]);
  // the last chord of the circle, 2 to 6: what it crosses and the pieces it adds
  const CH = []; for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) CH.push([i, j]);
  const ring = DEG.map((d, i) => [(d + 360) % 360, i]).sort((a, b) => a[0] - b[0]).map(x => x[1]), LAST = [ring[1], ring[4]], REST = CH.filter(c => !(c.includes(LAST[0]) && c.includes(LAST[1])));
  const XS = REST.map(c => meet(DOT[LAST[0]], DOT[LAST[1]], DOT[c[0]], DOT[c[1]])).filter(Boolean).sort((a, b) => a[2] - b[2]);
  let R0 = [disc]; REST.forEach(c => { R0 = cut(R0, DOT[c[0]], DOT[c[1]]); }); const NEWC = along(R0, [DOT[LAST[0]], DOT[LAST[1]]]);
  const QUAD = []; for (let a = 0; a < 6; a++) for (let b = a + 1; b < 6; b++) for (let c = b + 1; c < 6; c++) for (let d = c + 1; d < 6; d++) QUAD.push([a, b, c, d].map(i => ring[i]));

  // the Tower of Hanoi: 15 moves of four discs from peg 0 to peg 2
  const MV = []; (function go(n, a, b, c) { if (!n) return; go(n - 1, a, c, b); MV.push([n, a, b]); go(n - 1, c, b, a); })(4, 0, 2, 1);
  const horse = (g, x, y, s, c) => { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = c; g.strokeStyle = c; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.ellipse(0, 0, 34, 16, 0, 0, 7); g.fill(); g.lineWidth = 7; [[-26, 6, -29, 40], [-17, 8, -15, 40], [18, 8, 16, 40], [27, 5, 30, 40]].forEach(q => { g.beginPath(); g.moveTo(q[0], q[1]); g.lineTo(q[2], q[3]); g.stroke(); }); g.beginPath(); g.moveTo(16, -8); g.lineTo(36, -42); g.lineTo(48, -36); g.lineTo(33, 6); g.closePath(); g.fill(); g.lineWidth = 12; g.beginPath(); g.moveTo(42, -38); g.lineTo(60, -26); g.stroke(); g.lineWidth = 4; g.beginPath(); g.moveTo(38, -44); g.lineTo(40, -53); g.stroke(); g.lineWidth = 6; g.beginPath(); g.moveTo(-32, -4); g.quadraticCurveTo(-48, 0, -46, 24); g.stroke(); g.restore(); };
  const bracket = (g, x1, x2, y, c, k) => { g.save(); g.strokeStyle = c; g.lineWidth = 3.4; g.beginPath(); const m = mix(x1, x2, k); g.moveTo(x1, y - 12); g.lineTo(x1, y); g.lineTo(m, y); if (k > .98) g.lineTo(m, y - 12); g.stroke(); g.restore(); };
  // a board of 2^k squares a side with a hole, covered by L-shapes as far as depth d (one L in the middle first)
  const board = (g, x, y, s, n, hole, k, C) => { for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) { const h = r === hole[0] && c === hole[1]; g.fillStyle = h ? 'rgba(255,138,122,.9)' : 'rgba(240,244,232,.09)'; g.fillRect(x + c * s + 1, y + r * s + 1, s - 2, s - 2); } };
  const tiles = (g, x, y, s, T3, f) => T3.forEach((q, i) => { const a = f(q, i); if (a > 0) { g.save(); LA.tile(g, q.cells, x, y, s, PAL[q.d === 0 ? 0 : 1 + (i * 7 + q.d) % 5], cl(a), ease(a)); g.restore(); } });
  const HOLES = [[2, 5], [7, 0], [4, 3], [0, 6], [5, 5]];

  // 45 problems in 30 days: the running totals, and the same list moved up by 14
  const DAY = [2, 1, 1, 3, 1, 1, 2, 1, 1, 1, 2, 1, 2, 1, 1, 3, 1, 1, 1, 2, 1, 1, 4, 1, 1, 1, 2, 2, 1, 2], SUM = DAY.map((s => x => s += x)(0)), NX = v => 578 + v * 5.9;
  const row = (L, y, col, step) => L.map(v => S({ t: 'circle', x: NX(v), y, r: 2.9, col, fill: col }, step));
  const TEN = [3, 37, 79, 110, 151, 182, 221, 249, 290, 331].map(d => [755 + 165 * Math.cos(d * PI / 180), 310 + 165 * Math.sin(d * PI / 180)]);
  const TENC = []; TEN.forEach((p, i) => TEN.slice(0, i).forEach(q => TENC.push(S({ t: 'line', x1: p[0], y1: p[1], x2: q[0], y2: q[1], col: 'blue', w: 1.3 }, 0))));
  // the football: one pentagon with its five hexagons
  const BX = 755, BY = 300, pent = Array.from({ length: 5 }, (_, i) => [BX + 52 * Math.cos(-PI / 2 + i * 2 * PI / 5), BY + 52 * Math.sin(-PI / 2 + i * 2 * PI / 5)]);
  const hexa = pent.map((p, i) => { const q = pent[(i + 1) % 5], o = 2.02, f = (r, z) => [BX + (r[0] - BX) * z, BY + (r[1] - BY) * z], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], far = f(m, 3.05), d = [(q[0] - p[0]) * .4, (q[1] - p[1]) * .4]; return [p, q, f(q, o), [far[0] + d[0], far[1] + d[1]], [far[0] - d[0], far[1] - d[1]], f(p, o)]; });

  BVL.add('oly-proof-t2', {
    title: 'Induction and counting',
    intro: 'One, two, four, eight, sixteen, and then thirty one. This lesson is about being sure: induction, strong induction, the pigeonhole principle and counting twice, four tools that together explain where the missing piece went.',
    chapters: [
      { t: 'The pattern that lies', sub: '1, 2, 4, 8, 16, …', s: [
        fx('How many pieces?',
          N('Put dots on a circle, join every pair with a straight line, and count the pieces.', 'One dot, one piece.', 'Two dots, two.', 'Three dots, four.', 'Four dots, eight.', 'Five dots, sixteen.', 'So, six dots?', 'You were going to say thirty two.', "Let's count them, all the way round.", 'Thirty one.', "That's why a pattern is never enough."),
          [T(645, 128, 'dots', 0.3, 'dim', 20, 'c'), T(780, 128, 'pieces', 0.3, 'dim', 20, 'c'), ...[1, 2, 4, 8, 16].flatMap((v, i) => [T(645, 172 + i * 50, `$${i + 1}$`, i + 1, 'ink', 26, 'c'), T(780, 172 + i * 50, `$${v}$`, i + 1.4, 'gold', 28, 'c')]), T(645, 422, '$6$', 6, 'ink', 26, 'c'), T(780, 422, '$32$?', 7, 'dim', 28, 'c'), { t: 'strike', x1: 750, y1: 436, x2: 812, y2: 408, at: 9 }, T(865, 422, '$31$', 9, 'lime', 38, 'c')],
          (g, q) => {
            const { on, at, C, dot, say } = q; let n = 0; for (let i = 1; i <= 6; i++) if (at(i) > .5) n = i; const k = 31.5 * at(8) / (q.sec(9) - q.sec(8)), cnt = Math.max(0, Math.min(31, Math.floor(k)));
            const P = n === 6 && at(8) > 0 ? byAngle : PIECES[n]; fade(g, on(0), () => P.forEach((p, i) => { const lit = at(8) > 0 && i < cnt; g.save(); g.globalAlpha *= lit ? .72 : at(8) > 0 ? .1 : .3; shape(g, p, PAL[i % 6]); g.restore(); }));
            fade(g, on(0), () => { g.strokeStyle = C.ink; g.lineWidth = 3; g.beginPath(); g.arc(QX, QY, QR, -PI / 2, -PI / 2 + 2 * PI * on(0, 1.6)); g.stroke(); });
            DOT.forEach((p, i) => { const e = on(i + 1, .7); for (let j = 0; j < i; j++) if (e > 0) q.line(g, p[0], p[1], mix(p[0], DOT[j][0], e), mix(p[1], DOT[j][1], e), C.ink, 2.2); });
            DOT.forEach((p, i) => { const e = on(i + 1, .4); if (e > 0) dot(g, p[0], p[1], 8 * e, C.gold); });
            if (cnt > 0) say(String(cnt), 520, 145, C.lime, 40);
          }),
        { k: 'pts', h: 'Four ways to be sure',
          p: ['Induction: each case hands its truth to the next', 'Strong induction: lean on everything smaller', 'Pigeonhole: too many things, too few boxes', 'Counting twice: one set, two counts', 'And then: where did piece $32$ go?'], at: [0, 1, 2, 3, 4],
          n: N('So here are four ways to be sure: induction.', 'Strong induction.', 'The pigeonhole principle.', 'And counting one thing twice.', "Put them together, and you'll find the missing piece yourself.") },
      ] },

      { t: 'Push the first domino', sub: 'Induction', s: [
        { k: 'draw', h: 'Two checks for infinitely many statements',
          n: N('Stand dominoes close together in a row.', "Push the first, and they all fall, even the ones you can't see.", 'Induction is exactly that, and it needs two checks.', "One: the first statement is true, and that's your push.", 'Two: if statement k is true, so is statement k plus one.', "That's the gaps being small enough.", "You never claim that statement k is true, only that it hands its truth on."),
          items: [
            { t: 'fall', cx: 470, cy: 215, n: 13, w: 800, go: 1, at: 0 },
            { t: 'rect', x: 70, y: 365, w: 270, h: 110, col: 'gold', at: 3 }, T(205, 398, 'the push', 3, 'gold', 20, 'c'), T(205, 442, '$P(1)$ is true', 3.3, 'ink', 24, 'c'),
            { t: 'rect', x: 380, y: 365, w: 300, h: 110, col: 'blue', at: 4 }, T(530, 398, 'small enough gaps', 5, 'blue', 20, 'c'), T(530, 442, '$P(k) \\Rightarrow P(k+1)$', 4.3, 'ink', 24, 'c'),
            T(705, 420, '$\\Rightarrow$ all $P(n)$', 6, 'lime', 27) ] },
        fx('The first proof',
          N('Add the numbers from one to n.', 'The claim is n times n plus one, over two.', 'The push: one is one times two, over two.', 'Now assume it for k, and add the next number, k plus one, to both sides.', 'Take out the factor k plus one.', "What's left is the same formula, one step further on.", 'So every n is done.', 'Or skip the algebra: two staircases fit into a rectangle, n by n plus one.'),
          [T(60, 145, '$1+2+\\dots+n = \\dfrac{n(n+1)}2$', 1, 'gold', 25), T(60, 218, '$n=1:\\;\\; 1 = \\dfrac{1\\cdot2}2$', 2, 'ink', 22), T(60, 292, '$1+\\dots+k+(k+1) = \\dfrac{k(k+1)}2+(k+1)$', 3, 'ink', 18), T(60, 370, '$= (k+1)\\left(\\dfrac k2+1\\right)$', 4, 'ink', 22), T(60, 446, '$= \\dfrac{(k+1)(k+2)}2$', 5, 'lime', 25)],
          (g, q) => {
            const { on, at, C, say } = q, n = 6, s = 42, x0 = 640, y1 = 450;
            for (let i = 0; i < n; i++) { const a = on(.2 + i * .13, .5); fade(g, a, () => { g.fillStyle = C.gold; g.globalAlpha *= .85; for (let r = 0; r <= i; r++) g.fillRect(x0 + (i + 1) * s + 2, y1 - (r + 1) * s + 2, s - 4, s - 4); }); }
            const b = on(7, 2); if (b > 0) { g.save(); g.globalAlpha *= cl(b * 2); g.translate(x0 + 3.5 * s, y1 - 3 * s - (1 - b) * 40); g.rotate((1 - b) * PI); g.translate(-x0 - 3.5 * s, -y1 + 3 * s); g.fillStyle = C.blue; g.globalAlpha *= .8; for (let i = 0; i < n; i++) for (let r = i; r < n; r++) g.fillRect(x0 + i * s + 2, y1 - (r + 1) * s + 2, s - 4, s - 4); g.restore(); }
            fade(g, on(7.5), () => { say('n + 1', x0 + 3.5 * s, y1 + 26, C.ink, 22); say('n', x0 - 20, y1 - 3 * s, C.ink, 22); });
          }),
        fx('Slicing a sheet of paper',
          N('This pattern tells the truth, and you can see why.', 'Cut a flat sheet with straight lines, no two parallel, no three through one point.', 'One line makes two pieces, two lines make four, three make seven.', 'Now draw the fourth one slowly.', 'It crosses each old line once, so three crossings chop it into four parts.', 'And each part splits one old piece in two, so you gain four.', 'Line five will gain five.', 'So n lines make one, plus the sum from one up to n.'),
          [T(600, 135, 'lines', 2, 'dim', 20), T(715, 135, 'pieces', 2, 'dim', 20), ...[[0, 1, 1.6], [1, 2, 2], [2, 4, 2.35], [3, 7, 2.7], [4, 11, 5.6]].flatMap(([a, b, k], i) => [T(620, 178 + i * 44, `$${a}$`, k, 'ink', 24, 'c'), T(745, 178 + i * 44, `$${b}$`, k, i === 4 ? 'gold' : 'ink', 25, 'c'), ...(i ? [T(800, 156 + i * 44, `$+${i}$`, k, 'rose', 21)] : [])]), T(600, 440, '$1+\\dfrac{n(n+1)}2$', 7, 'lime', 30)],
          (g, q) => {
            const { on, at, C, dot } = q, L = [on(2, .9), on(2.35, .9), on(2.7, .9)], n = L.filter(x => x > .95).length, span = q.sec(5) - q.sec(3), k4 = cl(at(3.2) / span);
            fade(g, on(1), () => { SP[n].forEach((p, i) => { g.save(); g.globalAlpha *= .2; shape(g, p, PAL[i % 6]); g.restore(); }); shape(g, SHEET, null, C.ink, 2.6); });
            NEW.forEach((p, i) => fade(g, on(5 + i * .2, .5) * .75, () => shape(g, p, C.gold)));
            L.forEach((e, i) => { if (e > 0) q.line(g, LN[i][0][0], LN[i][0][1], mix(LN[i][0][0], LN[i][1][0], e), mix(LN[i][0][1], LN[i][1][1], e), C.ink, 3); });
            if (k4 > 0) { const cuts = [0, ...HIT.map(h => h[2]), 1], X = k => [mix(LN[3][0][0], LN[3][1][0], k), mix(LN[3][0][1], LN[3][1][1], k)]; for (let i = 0; i < 4; i++) { const a = cuts[i], b = Math.min(cuts[i + 1], k4); if (b > a) { const p = X(a), r = X(b); q.line(g, p[0], p[1], r[0], r[1], [C.gold, C.rose, C.gold, C.rose][i], 6); } } HIT.forEach(h => { if (k4 > h[2]) dot(g, h[0], h[1], 8, C.ink); }); }
          }),
        { k: 'calc', h: 'A surprising multiple of 64', q: 'Prove that $9^n-8n-1$ is a multiple of $64$ for every $n\\ge1$.',
          qn: 'Prove that nine to the n, minus eight n, minus one, is always a multiple of sixty four.',
          fig: [T(600, 130, '$n$', null, 'dim', 20, 'c'), T(765, 130, '$9^n-8n-1$', null, 'dim', 20, 'c'), ...[[1, '64\\cdot0'], [2, '64\\cdot1'], [3, '64\\cdot11'], [4, '64\\cdot102']].flatMap(([n, s], i) => [S(T(600, 180 + i * 82, `$${n}$`, null, 'ink', 24, 'c'), i ? 3 : 0), S(T(765, 180 + i * 82, `$${s}$`, null, i ? 'ink' : 'gold', 26, 'c'), i ? 3 : 0)]), ...[0, 1, 2].flatMap(i => [S({ t: 'arrow', x1: 765, y1: 200 + i * 82, x2: 765, y2: 242 + i * 82, col: 'rose', w: 2.4 }, 3), S(T(785, 221 + i * 82, `$9\\times\\,+\\,${i + 1}$`, null, 'rose', 19), 3)])],
          steps: [
            { s: '$n=1$: $\\;9-8-1 = 0 = 64\\cdot0$', why: 'zero is a multiple of everything', n: "The push: nine minus eight minus one is zero, and zero counts as a multiple of sixty four." },
            { s: 'Assume $9^k-8k-1 = 64m$, so $9^k = 64m+8k+1$', why: 'solve for the part you will need', n: 'Assume it for k, and call the multiple sixty four m. Then solve for nine to the k.' },
            { s: '$9^{k+1}-8(k+1)-1 = 9(64m+8k+1)-8k-9$', why: 'this is where the assumption is used', n: 'Nine to the k plus one is nine lots of that, so put it in. This is where the assumption gets used.' },
            { s: '$= 64\\cdot9m+64k = 64(9m+k)$', why: '$72k-8k = 64k$, and the nines cancel', n: 'Seventy two k minus eight k is sixty four k, and the nines cancel. So it is a multiple of sixty four again. Watch them grow: zero, one, eleven, a hundred and two.' } ] },
        fx('All horses are the same colour',
          N('Now a silly claim.', 'Any group of horses is all one colour.', 'One horse, obviously.', 'Assume it for any k horses, and bring in one more.', 'The first k match, the last k match, and the groups overlap, so they all match.', "Can you find the hole?", 'Try two horses.', 'The first group is one horse, the last group is the other, and nothing overlaps.', 'One missing domino, and everything after it stays up.'),
          [T(60, 128, '$k+1$ horses', 3, 'dim', 20), T(60, 348, '$2$ horses', 6, 'dim', 20), T(610, 395, 'no overlap', 7.5, 'rose', 25), T(610, 445, '$P(1)\\not\\Rightarrow P(2)$', 7.7, 'rose', 25)],
          (g, q) => {
            const { on, C, say } = q; for (let i = 0; i < 6; i++) fade(g, i ? on(3 + i * .1, .5) : on(1), () => horse(g, 150 + i * 132, 200, .95, i === 0 ? '#c98d5a' : i === 5 ? '#8f9fb0' : '#b9a58c'));
            const a = on(4), b = on(4.35); if (a > 0) { bracket(g, 105, 735, 262, C.gold, a); fade(g, a, () => say('first k', 200, 282, C.gold, 20)); } if (b > 0) { bracket(g, 240, 868, 300, C.blue, b); fade(g, b, () => say('last k', 780, 320, C.blue, 20)); }
            fade(g, on(6), () => { horse(g, 200, 412, 1.05, '#c98d5a'); horse(g, 430, 412, 1.05, '#8f9fb0'); }); const c = on(7), d = on(7.4); if (c > 0) { bracket(g, 140, 278, 480, C.gold, c); fade(g, c, () => say('first', 209, 500, C.gold, 20)); } if (d > 0) { bracket(g, 370, 508, 480, C.blue, d); fade(g, d, () => say('last', 439, 500, C.blue, 20)); }
          }),
        { k: 'q', q: '$P(1)$ is true, and $P(k)\\Rightarrow P(k+2)$ for every $k\\ge1$. What have you proved?', qn: 'P of one is true, and each P of k gives you P of k plus two. What have you proved?',
          o: ['$P(n)$ for every $n\\ge1$', '$P(n)$ for odd $n$ only', '$P(1)$ and $P(3)$ only', '$P(n)$ for every $n\\ge3$'], c: 1, a: '$P(n)$ for all odd $n$',
          w: ['$1\\to3\\to5\\to7\\to\\dots$ never touches an even number', 'For "every $n$" you need a second push, $P(2)$', '"Only $1$ and $3$" stops too early: the step works again from $3$'],
          fig: [{ t: 'numline', cx: 750, cy: 290, a: 1, b: 6, w: 310, pts: [{ v: 1, col: 'gold' }], hops: [{ from: 1, to: 3, lab: '+2', col: 'rose' }] }, T(595, 372, 'the push', null, 'gold', 20, 'c')],
          an: 'The odd ones. One gives three, three gives five, and no even number is ever touched. For every n you need a second push, P of two: reach back two, check two base cases.' },
      ] },

      { t: 'Lean on everything smaller', sub: 'Strong induction', s: [
        fx('One square is missing',
          N('Cross out any square you like on this board.', 'Can L shapes of three squares cover the rest?', "Here's the move: cut the board into quarters.", 'One quarter has the hole.', 'Put a single L in the middle, so that it bites one square from each of the other three.', 'Now every quarter has one square missing.', "That's the same puzzle again, four times, at half the size.", 'So do it again, down to a two by two with a hole, and that is an L.'),
          [T(560, 150, 'board $2^k\\times2^k$, one hole', 0.3, 'ink', 24), T(560, 250, 'one L in the middle', 4, 'gold', 24), T(560, 315, 'now four boards,', 5, 'ink', 24), T(560, 355, 'one hole each', 5.4, 'ink', 24), T(560, 435, '$P(k) \\Rightarrow P(k+1)$', 6, 'lime', 28)],
          (g, q) => {
            const { on, at, C } = q, s = 49, x = 90, y = 112, h = [2, 5], T3 = LA.trominoes(3, ...h); fade(g, on(0), () => board(g, x, y, s, 8, at(.5) > 0 ? h : [-1, -1], 1, C));
            tiles(g, x, y, s, T3, t3 => t3.d === 0 ? on(4, .8) : t3.d === 1 ? on(7, .8) : on(7.35 + (t3.cells[0][0] * 8 + t3.cells[0][1]) / 64 * .5, .5));
            const c = on(2, 1); if (c > 0) { q.line(g, x + 4 * s, y, x + 4 * s, y + 8 * s * c, C.lime, 4); q.line(g, x, y + 4 * s, x + 8 * s * c, y + 4 * s, C.lime, 4); } fade(g, on(3) * (1 - on(4)), () => { g.strokeStyle = C.rose; g.lineWidth = 5; g.strokeRect(x + 4 * s, y, 4 * s, 4 * s); });
            if (at(5) > 0 && at(7) < 0) { const z = .5 + .5 * Math.sin(at(5) * 5); [[2, 5], [3, 3], [4, 3], [4, 4]].forEach(([r, c]) => fade(g, .35 + .65 * z, () => { g.strokeStyle = C.red; g.lineWidth = 4; g.strokeRect(x + c * s + 3, y + r * s + 3, s - 6, s - 6); })); }
          }),
        fx('It works wherever the hole is',
          N('Move the hole anywhere: the proof is a program, and it draws this picture.', 'It leaned on smaller copies of itself.', 'Sometimes one step back is no help.', 'To factor a hundred, ninety nine is useless, but ten times ten is perfect.', 'So strong induction lets you assume every smaller case at once.', 'And each number splits, and splits, until only primes are left.'),
          [T(700, 128, 'assume $P(1),\\dots,P(k)$, all of them', 4, 'lime', 22, 'c')],
          (g, q) => {
            const { on, t, C, say } = q, s = 47, x = 70, y = 118, w = 3.4, i = Math.floor(t / w) % HOLES.length, u = (t % w) / w, T3 = LA.trominoes(3, ...HOLES[i]); board(g, x, y, s, 8, HOLES[i], 1, C); fade(g, cl((1 - u) * 9), () => tiles(g, x, y, s, T3, (t3, j) => (u * w - .25 - t3.d * .55 - (j % 7) * .03) / .4));
            const nd = (v, X, Y, k, c) => { const a = on(k, .6); fade(g, a, () => { g.fillStyle = C.bg1 || '#11302a'; g.strokeStyle = c; g.lineWidth = 3; g.beginPath(); g.arc(X, Y, 29, 0, 7); g.fill(); g.stroke(); say(String(v), X, Y + 1, C.ink, 22); }); }, ed = (a, b, c, d, k) => { const e = on(k, .6); if (e > 0) q.line(g, a, b, mix(a, c, e), mix(b, d, e), C.dim, 2.4); };
            ed(700, 205, 620, 310, 3.6); ed(700, 205, 780, 310, 3.6); [[620, 575, 2], [620, 665, 5], [780, 735, 2], [780, 825, 5]].forEach(e => ed(e[0], 310, e[1], 420, 5.2)); nd(100, 700, 205, 3, C.gold); nd(10, 620, 310, 3.6, C.gold); nd(10, 780, 310, 3.6, C.gold); [[575, 2], [665, 5], [735, 2], [825, 5]].forEach(e => nd(e[1], e[0], 420, 5.2, C.lime)); fade(g, on(3) * (1 - on(3.7) * .5), () => { say('99', 850, 205, C.dim, 24); if (on(3.35) > 0) q.line(g, 828, 218, 872, 192, C.red, 3.4); });
          }),
        fx('The Tower of Hanoi',
          N('Move this tower to another peg, one disc at a time, never a bigger one on a smaller.', 'How many moves?', "Before the biggest disc can move, the three above it must all be parked on the spare peg, which takes seven.", 'The big one moves once.', 'Then the three climb back on top, seven more.', 'Fifteen.', 'So each new disc doubles the count and adds one.', 'That gives two to the n, minus one.', 'With sixty four discs, at a move a second, allow five hundred and eighty five billion years.'),
          [T(835, 245, 'moves', 2, 'dim', 20, 'c'), Object.assign(T(60, 480, '$a_{n+1} = 2a_n+1$', 6, 'gold', 25), { until: 7 }), T(60, 480, '$1,\\;3,\\;7,\\;15,\\;\\dots,\\;2^n-1$', 7, 'lime', 25), T(530, 480, '$64$ discs: $585$ billion years', 8, 'rose', 22)],
          (g, q) => {
            const { on, at, sec, t, C, say } = q, PX = [160, 395, 630], base = 420, H = 36, W = [0, 74, 112, 150, 188], st = i => i < 7 ? mix(sec(2), sec(3), i / 7) : i === 7 ? sec(3) : mix(sec(4), sec(5), (i - 8) / 7), ln = i => i === 7 ? 1.4 : (i < 7 ? sec(3) - sec(2) : sec(5) - sec(4)) / 7;
            fade(g, on(0), () => { PX.forEach(x => q.line(g, x, base, x, 205, C.dim, 6)); q.line(g, 50, base + 4, 745, base + 4, C.dim, 7); });
            const P = [[4, 3, 2, 1], [], []], D = {}; let cnt = 0, fly = null; MV.forEach((m, i) => { const k = (t - st(i)) / (ln(i) * .85); if (k <= 0) return; const d = P[m[1]].pop(), y0 = P[m[1]].length, y1 = P[m[2]].length; P[m[2]].push(d); if (k >= 1) cnt++; else fly = [d, m, k, y0, y1]; });
            P.forEach((z, p) => z.forEach((d, j) => { D[d] = [PX[p], base - (j + .5) * H]; })); if (fly) { const [d, m, k, y0, y1] = fly, up = 178, a = base - (y0 + .5) * H, b = base - (y1 + .5) * H; D[d] = k < .3 ? [PX[m[1]], mix(a, up, ease(k / .3))] : k < .7 ? [mix(PX[m[1]], PX[m[2]], ease((k - .3) / .4)), up] : [PX[m[2]], mix(up, b, ease((k - .7) / .3))]; }
            [4, 3, 2, 1].forEach(d => fade(g, on(.1), () => { const [x, y] = D[d]; g.fillStyle = [0, C.rose, C.blue, C.green, C.gold][d]; g.beginPath(); g.roundRect ? g.roundRect(x - W[d] / 2, y - H / 2 + 2, W[d], H - 4, 10) : g.rect(x - W[d] / 2, y - H / 2 + 2, W[d], H - 4); g.fill(); if (d === 4 && at(1.8) > 0 && at(4) < 0) { g.strokeStyle = C.ink; g.lineWidth = 3; g.stroke(); } }));
            fade(g, on(2), () => say(String(cnt), 835, 310, cnt === 15 ? C.lime : C.gold, 72));
          }),
        { k: 'q', q: 'There are $21$ coins. You and a friend take $1$, $2$ or $3$ in turn, and whoever takes the last coin wins. You start. How many do you take?', qn: 'Twenty one coins. You and a friend take one, two or three in turn, and whoever takes the last coin wins. You go first. How many do you take?',
          o: ['$1$', '$2$', '$3$', 'It makes no difference: you lose'], c: 0, a: 'Take $1$ and leave $20$',
          w: ['A multiple of $4$ is a losing place to start from: whatever they take, you bring it to the next multiple of $4$', '$20\\to16\\to12\\to8\\to4\\to0$, and the last coin is yours', 'Take $2$ or $3$, and your friend can leave $16$ for you'],
          fig: Array.from({ length: 21 }, (_, i) => ({ t: 'circle', x: 615 + i % 7 * 46, y: 220 + Math.floor(i / 7) * 56, r: 18, col: 'gold2', fill: 'gold' })),
          an: 'One. That leaves twenty. Whatever your friend takes, you top it up to four, so they face sixteen, twelve, eight, four, and then nothing. Take two or three, and they can leave sixteen for you. The proof is strong induction: every move lands on a smaller case you already know.' },
      ] },

      { t: 'Too many pigeons', sub: 'The pigeonhole principle', s: [
        { k: 'draw', h: 'Thirteen people, twelve months',
          n: N('Thirteen people, twelve months.', 'Drop each one into their birth month, as evenly as you like.', 'Person thirteen has nowhere to hide: some month gets two.', "You don't know which month, or who.", "You're just certain.", 'More things than boxes means some box holds at least two.'),
          items: [
            { t: 'holes', cx: 480, cy: 215, boxes: 12, w: 840, br: 21, labs: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], balls: [4, 9, 1, 6, 11, 2, 7, 0, 10, 5, 3, 8, 6].map((b, i) => ({ b, at: i < 12 ? 1 + i * .07 : 2 })), at: 0 },
            T(480, 415, 'more things than boxes $\\;\\Rightarrow\\;$ some box holds at least two', 5, 'gold', 25, 'c'), T(480, 468, '$N$ things in $n$ boxes: some box holds at least $\\lceil N/n\\rceil$', 5.6, 'ink', 22, 'c') ] },
        { k: 'draw', h: 'Invent your own boxes',
          n: N('Choose six different numbers from one to ten.', 'Two of them must add up to eleven.', 'Six numbers are your pigeons, but where are the boxes?', "You invent them, and that's the whole art.", 'One with ten, two with nine, three with eight, four with seven, five with six.', 'Each number lives in exactly one box.', 'Six numbers, five boxes, so one pair is complete, and it adds up to eleven.'),
          items: [
            ...[3, 9, 1, 6, 8, 2].map((v, i) => ({ t: 'text', x: 300 + i * 72, y: 138, s: `$${v}$`, col: 'gold', px: 30, al: 'c', at: .3 + i * .1 })),
            { t: 'holes', cx: 480, cy: 275, boxes: 5, w: 760, br: 25, px: 22, lpx: 20, labs: ['1, 10', '2, 9', '3, 8', '4, 7', '5, 6'], balls: [[2, 3], [1, 9], [0, 1], [4, 6], [2, 8], [1, 2]].map(([b, v], i) => ({ b, lab: String(v), at: 6 + i * .09 })), at: 4 },
            T(480, 480, '$6$ numbers, $5$ boxes: $\\;3+8 = 11\\;$ and $\\;2+9 = 11$', 6.8, 'lime', 24, 'c') ] },
        fx('Six people at a party',
          N('Six people at a party, and any two are friends or strangers.', "I say there are three who all know each other, or three who are all strangers.", 'Pick Ann.', 'Five lines leave her, in two colours, so at least three match.', "Say they're friends: Ben, Cat and Dan.", 'Now look at just those three.', 'If any two are friends, they make a triangle with Ann.', "If no two are, there's your triangle of strangers.", 'With five people it can fail: a ring, each knowing only the two beside them.'),
          [T(560, 125, 'friends', 0.2, 'rose', 21), T(690, 125, 'strangers', 0.2, 'blue', 21), T(560, 180, '$5$ lines, so $3$ match', 3, 'ink', 22), T(740, 515, 'five people can escape', 8, 'dim', 20, 'c')],
          (g, q) => {
            const { on, at, C, say } = q, X = 275, Y = 312, R = 165, P = Array.from({ length: 6 }, (_, i) => [X + R * Math.cos(-PI / 2 + i * PI / 3), Y + R * Math.sin(-PI / 2 + i * PI / 3)]), nm = ['Ann', 'Ben', 'Cat', 'Dan', 'Eve', 'Fay'], ed = (a, b, c, e, w) => { if (e > 0) q.line(g, P[a][0], P[a][1], mix(P[a][0], P[b][0], e), mix(P[a][1], P[b][1], e), c, w || 5); };
            fade(g, on(.4) * .22, () => { for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) ed(i, j, C.ink, 1, 1.8); });
            const tri = (a, b, c, col, k) => fade(g, k * .35, () => shape(g, [P[a], P[b], P[c]], col)), z = at(6) > 0 && at(7) < 0 ? Math.floor(at(6) / 1.1) % 3 : -1, two = [[1, 2], [2, 3], [1, 3]];
            if (z >= 0) { tri(0, two[z][0], two[z][1], C.rose, 1); ed(two[z][0], two[z][1], C.rose, 1, 6); } const b = on(7, 1); if (b > 0) { tri(1, 2, 3, C.blue, b); two.forEach(e => ed(e[0], e[1], C.blue, b, 6)); }
            [1, 2, 3].forEach(i => ed(0, i, C.rose, on(3 + i * .1, .5))); [4, 5].forEach(i => ed(0, i, C.blue, on(3 + i * .1, .5), 3.4));
            P.forEach((p, i) => fade(g, on(i * .12, .5), () => { const hot = i === 0 && at(2) > 0 || i > 0 && i < 4 && at(4) > 0; g.fillStyle = '#14382f'; g.strokeStyle = hot ? C.gold : C.dim; g.lineWidth = hot ? 4 : 2.4; g.beginPath(); g.arc(p[0], p[1], 29, 0, 7); g.fill(); g.stroke(); say(nm[i], p[0], p[1] + 1, hot ? C.gold : C.ink, 18); }));
            fade(g, on(8), () => { const V = Array.from({ length: 5 }, (_, i) => [740 + 115 * Math.cos(-PI / 2 + i * 2 * PI / 5), 355 + 115 * Math.sin(-PI / 2 + i * 2 * PI / 5)]); for (let i = 0; i < 5; i++) { q.line(g, ...V[i], ...V[(i + 2) % 5], C.blue, 3.4); q.line(g, ...V[i], ...V[(i + 1) % 5], C.rose, 5); } V.forEach(v => q.dot(g, v[0], v[1], 13, C.gold2)); });
          }),
        { k: 'calc', h: 'Exactly fourteen', q: 'You solve at least one problem a day for $30$ days, $45$ in all. Prove that there is a run of days on which you solved exactly $14$.',
          qn: 'You solve at least one problem a day for thirty days, forty five in all. Prove that in some run of days you solved exactly fourteen.',
          fig: [T(580, 375, 'problems each day', null, 'ink', 19), ...DAY.map((d, i) => ({ t: 'rect', x: 579 + i * 11.9, y: 500 - d * 23, w: 8.4, h: d * 23, col: 'lime', fill: 'lime' })),
            S(T(580, 122, 'totals $s_i$', null, 'gold', 20), 0), ...row(SUM, 154, 'gold', 0), S(T(580, 200, '$s_i+14$', null, 'blue', 20), 1), ...row(SUM.map(v => v + 14), 232, 'blue', 1), S({ t: 'line', x1: 578, y1: 262, x2: 934, y2: 262, col: 'dim', w: 2 }, 0), ...[1, 20, 40, 59].map(v => S(T(NX(v), 284, `$${v}$`, null, 'dim', 18, 'c'), 0)), S({ t: 'line', x1: NX(21), y1: 142, x2: NX(21), y2: 262, col: 'rose', w: 3 }, 3), S(T(580, 326, '$7+14 = 21$: days $5$ to $15$', null, 'rose', 20), 3), S({ t: 'hl', x: 575 + 4 * 11.9, y: 396, w: 11 * 11.9, h: 110 }, 3)],
          steps: [
            { s: 'Let $s_i$ be the total after day $i$: $\\;1\\le s_1<s_2<\\dots<s_{30} = 45$', why: 'at least one a day, so they strictly grow', n: 'Look at the running totals. At least one a day, so they climb strictly, up to forty five.' },
            { s: 'Also take $s_1+14<\\dots<s_{30}+14 = 59$', why: 'you want two totals that differ by $14$', n: 'You want two totals that differ by fourteen. So write a second list, each total plus fourteen, ending at fifty nine.' },
            { s: '$60$ numbers, all from $1$ to $59$: two are equal', why: 'the pigeonhole principle', n: 'Thirty and thirty is sixty numbers, all between one and fifty nine. Two of them must be equal.' },
            { s: 'Not two from one list, so $s_j = s_i+14$: days $i+1$ to $j$', why: 'inside one list they are all different', n: "Not two from the same list, because each list strictly grows. So some total is an earlier one plus fourteen, and the days between are your run. Here, days five to fifteen." } ] },
        { k: 'tip', warn: true, h: 'Say less', wrong: 'So box $3$ holds two.',
          p: 'You only know that <b>some</b> box holds two. Write three sentences: the pigeons are …, the boxes are …, there are more pigeons than boxes.'.replace(/<\/?b>/g, ''),
          n: N('A mistake that costs marks: naming the box.', 'You have no idea which one it is.', 'Say what the pigeons are, what the boxes are, and that there are too many pigeons.'), strikeAt: 1 },
        { k: 'q', q: 'A drawer has $10$ red, $10$ blue and $10$ green socks. In the dark, how many must you take to be certain of two <em>red</em> ones?'.replace(/<\/?em>/g, ''), qn: 'A drawer has ten red, ten blue and ten green socks. In the dark, how many must you take to be certain of two red ones?',
          o: ['$4$', '$12$', '$21$', '$22$'], c: 3, a: '$10+10+2 = 22$',
          w: ['The worst luck: all $20$ blue and green ones first. Then two more', '$4$ gives a pair of some colour, not a red pair', '$12$ forgets one colour, and $21$ can leave you with a single red'],
          fig: ['blue', 'green', 'red'].flatMap((c, r) => Array.from({ length: 10 }, (_, i) => ({ t: 'rect', x: 590 + i * 33, y: 190 + r * 70, w: 24, h: 44, col: c, fill: c }))),
          an: 'Twenty two. Imagine the worst luck: all twenty blue and green ones come out first, and then you need two more. Four guarantees a pair of some colour, not red. And twenty one can leave you with a single red sock.' },
      ] },

      { t: 'Count it twice', sub: 'One set, two answers, one theorem', s: [
        fx('Handshakes',
          N('Last tool: count one thing in two ways, and the answers must agree.', 'Each number here is how many hands that person has shaken.', 'Every new handshake adds one at both of its ends.', 'So they add up to twice the handshakes, which is even.', 'So can fifteen computers have exactly three cables each?', 'Fifteen threes are forty five, which is odd.', 'No wiring plan will ever do it.'),
          [T(590, 145, 'handshakes', 1.5, 'ink', 22), T(590, 200, 'their sum', 1.5, 'gold', 22), T(590, 270, 'sum $= 2\\times$ handshakes', 3, 'lime', 23), T(590, 370, '$15\\times3 = 45$', 5, 'ink', 27), T(590, 425, 'odd, so impossible', 6, 'rose', 24)],
          (g, q) => {
            const { on, at, C, say } = q, E = [[0, 1], [1, 2], [2, 4], [4, 0], [0, 3], [3, 5], [5, 2], [1, 4]], d = [0, 0, 0, 0, 0, 0], P = d.map((_, i) => [285 + 160 * Math.cos(-PI / 2 + i * PI / 3), 315 + 160 * Math.sin(-PI / 2 + i * PI / 3)]); let n = 0;
            E.forEach(([a, b], i) => { const e = on(1.4 + i * .22, .6); if (e > 0) q.line(g, ...P[a], mix(P[a][0], P[b][0], e), mix(P[a][1], P[b][1], e), C.rose, 5); if (e > .9) { d[a]++; d[b]++; n++; } });
            P.forEach((p, i) => fade(g, on(.5 + i * .06, .5), () => { g.fillStyle = '#14382f'; g.strokeStyle = C.gold; g.lineWidth = 3.4; g.beginPath(); g.arc(p[0], p[1], 31, 0, 7); g.fill(); g.stroke(); say(String(d[i]), p[0], p[1] + 2, C.gold, 28); })); fade(g, on(1.5), () => { say(String(n), 850, 145, C.ink, 30); say(String(2 * n), 850, 200, C.gold, 30); });
          }),
        { k: 'q', q: 'A football has $12$ pentagons and some hexagons. At every corner, one pentagon and two hexagons meet. How many hexagons?', qn: 'A football is made of twelve pentagons and some hexagons. At every corner, one pentagon and two hexagons meet. How many hexagons are there?',
          o: ['$12$', '$20$', '$24$', '$60$'], c: 1, a: '$6h = 60\\times2$, so $h = 20$',
          w: ['Each corner lies on one pentagon: $12\\times5 = 60$ corners', 'Count pairs (corner, hexagon): $60\\times2$ by corners, $6h$ by hexagons', '$60$ is the number of corners, and $24$ counts two hexagons for each pentagon'],
          fig: [...hexa.map(p => ({ t: 'path', pts: p, close: true, col: 'dim', fill: 'rgba(240,244,232,.16)', w: 2.4 })), { t: 'path', pts: pent, close: true, col: 'gold', fill: 'gold', w: 2.4 }],
          an: 'Twenty. Twelve pentagons make sixty corners. Now count pairs, a corner with a hexagon that touches it. By corners, sixty times two. By hexagons, six each. So six h is a hundred and twenty. Sixty is just the corners.' },
        { k: 'def', term: 'Choosing: $\\dbinom nk$',
          text: 'The number of ways to choose $k$ things from $n$ when order does not matter. Count rows of $k$ people twice: $\\;\\dbinom nk\\cdot k! = n(n-1)\\cdots(n-k+1)$. So $\\dbinom n2 = \\dfrac{n(n-1)}2$ and $\\dbinom n4 = \\dfrac{n(n-1)(n-2)(n-3)}{24}$.',
          n: N('You need one number: n choose k, the ways to pick k things from n when order does not matter.', 'Its formula is itself a double count: put k people in a row in order, or choose the group first and then arrange it.') },
        { k: 'q', q: 'From $6$ people you pick a team of any size, at least one, and make one of its members captain. In how many ways?', qn: 'From six people you pick a team of any size, at least one, and make one of its members captain. In how many ways?',
          o: ['$63$', '$64$', '$192$', '$384$'], c: 2, a: '$6\\cdot2^5 = 192$',
          w: ['Captain first: $6$ ways. Each of the other $5$ is in or out: $2^5$', '$63$ counts the teams and forgets the captain', '$384 = 6\\cdot2^6$ lets the captain be off the team'],
          fig: [{ t: 'people', x: 620, y: 290, n: 6, per: 6, gap: 54, size: 46, mark: [2], col: 'gold' }, T(728, 232, 'captain', null, 'gold', 20, 'c')],
          an: 'A hundred and ninety two. Choose the captain first: six ways. Each of the other five is in or out, two to the five. Sixty three forgets the captain, and three hundred and eighty four lets the captain be off the team.' },
      ] },

      { t: 'Where piece 32 went', sub: 'Back to the circle', s: [
        fx('Chords and crossings',
          N('Back to six dots.', 'Draw the last chord.', "It's the sheet of paper again: four crossings chop it into five parts, so it adds five pieces.", 'One for itself, and one for each crossing.', 'So in all, pieces equal one, plus chords, plus crossings.', 'Chords are easy: choose two dots.', 'And crossings?', 'Any four dots give exactly one, where their diagonals meet.', 'A perfect pairing, called a bijection, so choose four.', 'For six dots, that is one, plus fifteen, plus fifteen.', 'Thirty two was never coming.'),
          [T(560, 125, '$+1$ for the chord', 3, 'gold', 22), T(560, 162, '$+1$ for each crossing', 3.4, 'rose', 22), T(560, 225, '$1+$ chords $+$ crossings', 4, 'ink', 22), T(560, 288, 'chords: $\\binom n2$', 5, 'ink', 24), T(560, 342, 'crossings: $\\binom n4$', 8, 'rose', 24), T(560, 412, '$1+\\binom n2+\\binom n4$', 8.5, 'lime', 29), T(560, 480, '$1+15+15 = 31$', 9, 'lime', 29)],
          (g, q) => {
            const { on, at, C, dot } = q, e = on(1, 1.6), A = DOT[LAST[0]], B = DOT[LAST[1]], quad = at(7) > 0 && at(9) < 0, dimm = quad ? .3 : 1;
            fade(g, on(0), () => R0.forEach((p, i) => { g.save(); g.globalAlpha *= .16; shape(g, p, PAL[i % 6]); g.restore(); })); NEWC.forEach((p, i) => fade(g, on(2.45 + i * .08, .5) * (1 - on(4)) * .75, () => shape(g, p, C.gold)));
            fade(g, on(0), () => { g.strokeStyle = C.ink; g.lineWidth = 3; g.beginPath(); g.arc(QX, QY, QR, 0, 2 * PI); g.stroke(); g.save(); g.globalAlpha *= dimm; REST.forEach(c => q.line(g, ...DOT[c[0]], ...DOT[c[1]], at(5) > 0 && at(6) < 0 ? C.blue : C.ink, 2.2)); g.restore(); });
            if (e > 0) fade(g, dimm, () => q.line(g, A[0], A[1], mix(A[0], B[0], e), mix(A[1], B[1], e), at(4) > 0 ? C.ink : C.gold, at(4) > 0 ? 2.2 : 5)); XS.forEach(x => { if (e > x[2] && at(4) < 0) dot(g, x[0], x[1], 7, C.rose); });
            if (quad) { const Q = QUAD[Math.floor(at(7) / .75) % 15].map(i => DOT[i]), m = meet(Q[0], Q[2], Q[1], Q[3]); fade(g, .25, () => shape(g, Q, C.rose)); shape(g, Q, null, C.dim, 2); q.line(g, ...Q[0], ...Q[2], C.rose, 4.4); q.line(g, ...Q[1], ...Q[3], C.rose, 4.4); if (m) dot(g, m[0], m[1], 9, C.gold); Q.forEach(p => dot(g, p[0], p[1], 13, C.rose)); }
            if (at(9) > 0) QUAD.forEach((z, i) => { const Q = z.map(i => DOT[i]), m = meet(Q[0], Q[2], Q[1], Q[3]); if (m && on(9 + i * .05, .3) > 0) dot(g, m[0], m[1], 6, C.rose); }); DOT.forEach(p => fade(g, on(0), () => dot(g, p[0], p[1], 8, C.gold)));
          }),
        { k: 'calc', h: 'Ten dots', q: 'Ten dots on a circle are all joined, and no three chords meet in one point inside. Into how many pieces is the disc cut?',
          qn: 'Ten dots on a circle are all joined, no three chords through one point. How many pieces?',
          fig: [{ t: 'circle', x: 755, y: 310, r: 165, col: 'ink' }, ...TENC, ...TEN.map(p => ({ t: 'circle', x: p[0], y: p[1], r: 6, col: 'gold', fill: 'gold' }))],
          steps: [
            { s: 'Chords: $\\dbinom{10}2 = \\dfrac{10\\cdot9}2 = 45$', why: 'two dots for each chord', n: 'Chords first. Ten choose two is ten times nine over two: forty five.' },
            { s: 'Crossings: $\\dbinom{10}4 = \\dfrac{10\\cdot9\\cdot8\\cdot7}{24} = 210$', why: 'four dots for each crossing', n: 'Crossings next. Ten choose four is ten, nine, eight, seven multiplied, over twenty four: two hundred and ten.' },
            { s: 'Pieces: $1+45+210 = 256$', why: 'not $2^9 = 512$', n: "One plus forty five plus two hundred and ten is two hundred and fifty six. Doubling predicted five hundred and twelve. And yet it's a power of two again, just to tease you." } ] },
        { k: 'tip', oly: true, h: 'Prove more, and it gets easier',
          p: 'Show $\\dfrac1{1^2}+\\dots+\\dfrac1{n^2} < 2$. The step fails: below $2$, plus something, may pass $2$. Prove $\\le 2-\\dfrac1n$ instead. Now it works, since $\\dfrac1k-\\dfrac1{k+1} = \\dfrac1{k(k+1)} > \\dfrac1{(k+1)^2}$.',
          n: N('An Olympiad trick.', 'Show that one over n squared, summed, stays below two.', 'The obvious induction breaks: you are below two, you add a bit, and who knows?', 'So prove more: it is at most two minus one over n.', 'A stronger claim gives you a stronger assumption, and now the step works.') },
      ] },

      { t: 'Write it so it counts', sub: 'Proofs for marks', s: [
        { k: 'tip', h: 'Four sentences the examiner looks for',
          p: '"For $n=1$ …, true." "Assume it is true for $n=k$." The step to $k+1$, with the place where the assumption is used. "So by induction it is true for all $n\\ge1$."',
          n: N('For induction, examiners look for four things.', 'The base case.', 'Assume it is true for one k, never for all n.', 'The step, with the place you use the assumption.', 'And a last sentence: so by induction, it is true for all n.') },
        { k: 'xq', ctx: 'A chess club has $9$ players. Any two of them play each other at most once.',
          ctxn: 'A chess club has nine players, and any two play each other at most once.',
          parts: [
            { q: 'Can every player play exactly $5$ games?', qn: 'Can every player play exactly five games?', m: 3,
              a: ['B1 Count pairs (player, game): the players\' numbers add up to $2\\times$ the number of games', 'M1 The sum would be $9\\times5 = 45$', 'A1 $45$ is odd, so it is impossible'],
              an: 'One mark for the double count: every game has two players, so the total is even. One for nine fives, forty five. And one for saying that is odd, so no.' },
            { q: 'Prove that at any moment two players have played the same number of games.', qn: 'Prove that at any moment, two players have played the same number of games.', m: 4,
              a: ['B1 Each number is from $0$ to $8$', 'M1 $0$ and $8$ cannot both occur: whoever played $8$ has played everybody', 'M1 So at most $8$ different values for $9$ players', 'A1 By the pigeonhole principle two players have the same number'],
              w: 'Without the second mark there are $9$ values for $9$ players, and no contradiction.',
              an: 'Zero to eight is nine values for nine players, one too many. But if someone has played everybody, nobody has played none. So at most eight values occur, and two players share one.' },
            { q: 'Prove by induction that $n$ players, each pair playing once, need $\\dfrac{n(n-1)}2$ games.', qn: 'Prove by induction that n players, each pair playing once, need n times n minus one, over two, games.', m: 4,
              a: ['B1 $n=1$: no games, and $\\dfrac{1\\cdot0}2 = 0$', 'M1 Assume $\\dfrac{k(k-1)}2$ for $k$ players', 'M1 A new player plays all $k$ others: $\\dfrac{k(k-1)}2+k$', 'A1 $= \\dfrac{(k+1)k}2$, the formula for $k+1$; so by induction it holds for all $n\\ge1$'],
              an: 'One player, no games: the push. Assume it for k players. The newcomer plays all of them, so add k, and that tidies to the formula one step on. Then the closing sentence.' } ] },
        { k: 'sum', p: ['Induction: a true first case, and each case gives the next', 'Strong induction: assume every smaller case, and check enough base cases', 'Pigeonhole: say what the boxes are; some box holds two', 'Counting twice: one set, two counts, so they are equal', 'Dots on a circle: $1+\\dbinom n2+\\dbinom n4$, not $2^{n-1}$'],
          n: N("Let's put it together.", 'Induction needs a push and small gaps.', 'Strong induction leans on everything smaller.', 'Pigeonhole means inventing the boxes.', 'Counting twice turns two counts into a theorem.', 'The lectures add stamps, Fibonacci tilings and knockout cups.', 'Next time a pattern works five times, ask it for a proof.'), at: [1, 2, 3, 4, 6] },
      ] },
    ],
  });
})();
