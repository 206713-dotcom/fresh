// Organic Chemistry, topic 1 — The shape of molecules. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: carbon grey, oxygen rose, nitrogen blue, hydrogen pale; rank 1 gold, 2 blue, 3 rose, 4 dim; electrons lime.
(function () {
  const PI = Math.PI, TAU = 2 * PI, RAD = PI / 180;
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k, ease = k => { k = cl(k); return k * k * (3 - 2 * k); };
  const N = (...s) => s.join(' ');   // one string is one sentence, so "at" can be counted
  const T = (x, y, s, at, col, px, al) => ({ t: 'text', x, y, s, at, col, px: px || 22, al }), S = (o, step) => Object.assign(o, { step }), off = (o, until) => Object.assign(o, { until });
  const fx = (h, n, items, d2) => ({ k: 'fx', h, n, items, d2(g, u, t, TT, K) { const sec = k => BVLCore.uAt(this, k) * this.d, at = k => t - sec(k); d2(g, { t, at, sec, K, on: (k, d) => ease(at(k) / (d || .9)), C: K.C, line: K.line, dot: K.dot, arrow: K.arrow, say: (s, x, y, c, px, al) => K.label(g, s, x, y, c, px || 22, al || 'center', '600') }); } });
  const fade = (g, a, f) => { if (a <= 0) return; g.save(); g.globalAlpha *= cl(a); f(); g.restore(); };
  const ball = (g, x, y, r, fill, edge) => { const G = g.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r * 1.1); G.addColorStop(0, '#fff'); G.addColorStop(.35, fill); G.addColorStop(1, fill); g.beginPath(); g.arc(x, y, r, 0, TAU); g.fillStyle = G; g.fill(); g.strokeStyle = edge || 'rgba(10,25,20,.75)'; g.lineWidth = 2; g.stroke(); };
  const ring = (g, x, y, r, c, w) => { g.strokeStyle = c; g.lineWidth = w || 3; g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke(); };
  const GREY = '#6b7f76', OX = '#f6a58a', HY = '#dfe8dc', INK = '#f0f4e8';
  // a point in space seen after a turn (yaw) about the upright axis and a tilt: [x, y on the screen, nearness]
  const P3 = (p, cx, cy, s, yaw, pit) => { const c = Math.cos(yaw), n = Math.sin(yaw), x = p[0] * c + p[2] * n, z = -p[0] * n + p[2] * c, a = Math.cos(pit), b = Math.sin(pit); return [cx + x * s, cy - (p[1] * a - z * b) * s, p[1] * b + z * a]; };

  /* ---------- molecules: atoms [x, y, label], bonds [i, j, order, kind]; kind 'wedge', 'dash' or [cx, cy] of the ring a double bond leans to ---------- */
  const prims = (A, B) => B.flatMap(([i, j, o, kind], bi) => {
    let [x1, y1, l1] = A[i], [x2, y2, l2] = A[j]; const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L; const tr = typeof kind === 'string' ? 19 : 15; if (l1) { x1 += ux * 15; y1 += uy * 15; } if (l2) { x2 -= ux * tr; y2 -= uy * tr; } const nx = -uy, ny = ux, b = bi;
    if (kind === 'wedge') return [{ b, w: [[x1, y1], [x2 + nx * 7, y2 + ny * 7], [x2 - nx * 7, y2 - ny * 7]] }];
    if (kind === 'dash') return Array.from({ length: 7 }, (_, k) => { const q = (k + 1) / 7, w = 7 * q, x = mix(x1, x2, q), y = mix(y1, y2, q); return { b, l: [x + nx * w, y + ny * w, x - nx * w, y - ny * w] }; });
    if (o === 2 && Array.isArray(kind)) { const sg = (kind[0] - (x1 + x2) / 2) * nx + (kind[1] - (y1 + y2) / 2) * ny > 0 ? 8 : -8; return [{ b, l: [x1, y1, x2, y2] }, { b, l: [x1 + nx * sg + ux * 8, y1 + ny * sg + uy * 8, x2 + nx * sg - ux * 8, y2 + ny * sg - uy * 8] }]; }
    if (o === 2) return [{ b, l: [x1 + nx * 4, y1 + ny * 4, x2 + nx * 4, y2 + ny * 4] }, { b, l: [x1 - nx * 4, y1 - ny * 4, x2 - nx * 4, y2 - ny * 4] }];
    return [{ b, l: [x1, y1, x2, y2] }];
  });
  const LC = { O: 'rose', N: 'blue' };
  const labs = (A, at) => A.filter(a => a[2]).map(([x, y, l, c]) => { const al = /^(HO|H_3C|H_5C_2)/.test(l) ? 'r' : l.replace(/\^.*|_./g, '').length > 1 ? 'l' : 'c'; return T(al === 'r' ? x + 9 : al === 'l' ? x - 9 : x, y, `$\\mathrm{${l}}$`, at, c || LC[l[0]] || (l === 'HO' ? 'rose' : 'ink'), 23, al); });
  const MI = (A, B, o = {}) => prims(A, B).map(p => Object.assign(p.w ? { t: 'path', pts: p.w, close: true, fill: 'ink', col: 'ink', w: 1.5 } : { t: 'line', x1: p.l[0], y1: p.l[1], x2: p.l[2], y2: p.l[3], col: 'ink', w: 3 }, o)).concat(labs(A, o.at).map(x => Object.assign(x, o)));
  const MG = (g, pr, a, c) => pr.forEach(p => fade(g, typeof a === 'function' ? a(p.b) : a, () => { g.strokeStyle = g.fillStyle = c || INK; g.lineWidth = 3.2; g.lineCap = 'round'; g.beginPath(); if (p.w) { p.w.forEach((v, i) => i ? g.lineTo(...v) : g.moveTo(...v)); g.closePath(); g.fill(); } else { g.moveTo(p.l[0], p.l[1]); g.lineTo(p.l[2], p.l[3]); g.stroke(); } }));
  const hex = (cx, cy, r) => [150, 210, 270, 330, 30, 90].map(a => [cx + r * Math.cos(a * RAD), cy - r * Math.sin(a * RAD)]);

  // carvone: ring C3 C4 C5 C6 C1 C2, then the oxygen, the methyl, and the three-carbon piece on C5
  const CARV = (cx, cy, m) => { const h = hex(0, 0, 62), q = [...h, [107, -62, 'O'], [0, -122], [0, 126], [-50, 155], [50, 155]]; return { A: q.map(p => [cx + m * p[0], cy + p[1], p[2]]), B: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0, 2, [cx, cy]], [4, 6, 2], [5, 7], [2, 8, 1, 'dash'], [8, 9, 2], [8, 10]] }; };
  const CL = CARV(235, 285, 1), CR = CARV(725, 285, -1), PL = prims(CL.A, CL.B), PR = prims(CR.A, CR.B);
  // propan-1-ol, every atom; carbon positions are the corners of the zigzag
  const ZC = [[170, 330], [325, 250], [480, 330]], ZO = [635, 250], ZH = [[740, 305], [88, 262], [96, 392], [196, 425], [268, 168], [382, 168], [423, 412], [537, 412]], ZB = [[0, 1], [0, 2], [0, 3], [1, 4], [1, 5], [2, 6], [2, 7]];
  // cyclohex-2-en-1-ol, caffeine
  const H6 = hex(742, 300, 66), CHX = [[...H6, [742, 168, 'OH']], [[0, 1], [1, 2], [2, 3], [3, 4, 2, [742, 300]], [4, 5], [5, 0], [5, 6]]];
  const CAF = (() => { const h = hex(690, 320, 60), e = h[3][0]; return { A: [[...h[0], 'N'], h[1], [...h[2], 'N'], h[3], h[4], h[5], [690, 198, 'O'], [588, 380, 'O'], [586, 259], [690, 440], [e + 57, 271, 'N'], [e + 92, 320], [e + 57, 369, 'N'], [e + 76, 214]], B: [[0, 1], [1, 2], [2, 3], [3, 4, 2, [690, 320]], [4, 5], [5, 0], [5, 6, 2], [1, 7, 2], [0, 8], [2, 9], [4, 10], [10, 11], [11, 12, 2, [e + 40, 320]], [12, 3], [10, 13]] }; })();
  const TET = [[0, 1, 0], [0, -.333, .943], [-.816, -.333, -.471], [.816, -.333, -.471]], TC = ['#e8bd62', '#8cc8ff', '#f6a58a', '#9fe0b6'];
  const TRI = [[0, 1, 0], [.866, -.5, 0], [-.866, -.5, 0]], LIN = [[1, 0, 0], [-1, 0, 0]];
  const star = (g, pts, cx, cy, s, yaw, pit, cols, r, cc) => { const q = pts.map((p, i) => [P3(p, cx, cy, s, yaw, pit), i]), dr = z => q.filter(([p]) => z ? p[2] > 0 : p[2] <= 0).sort((a, b) => a[0][2] - b[0][2]).forEach(([p, i]) => { g.strokeStyle = 'rgba(228,238,178,.75)'; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx, cy); g.lineTo(p[0], p[1]); g.stroke(); ball(g, p[0], p[1], r * (1 + .13 * p[2]), cols[i % cols.length]); }); dr(0); ball(g, cx, cy, r * .95, cc || GREY); dr(1); return q; };
  const HP = i => { const a = (240 - 60 * i) * RAD; return [[230 + 100 * i, 300 + (i % 2 ? -29 : 29), i % 2 ? 90 : 270], [480 + 100 * Math.cos(a), 300 - 100 * Math.sin(a), 240 - 60 * i < 0 ? 240 - 60 * i : 240 - 60 * i]]; };

  // the ethanoate ion: two drawings and the blend; lactic acid
  const ION = (x, top, bot) => prims([[x, 290, 'C'], [x + 84, 290], [x + 132, 206, 'O'], [x + 132, 374, 'O']], [[0, 1], [1, 2, top], [1, 3, bot]]), M1a = ION(90, 2, 1), M1b = ION(400, 1, 2), M1c = ION(736, 1, 1);
  const LAC = prims([[270, 306], [270, 176, 'C'], [142, 372, 'C'], [402, 348, 'O'], [312, 424, 'H']], [[0, 1], [0, 2], [0, 3, 1, 'wedge'], [0, 4, 1, 'dash']]);

  BVL.add('oc-t1', {
    title: 'The shape of molecules',
    intro: 'Read a zigzag like a chemist: count its hydrogens, see its shape, find where its electrons sit. Then hold it up to a mirror, because your nose can tell a molecule from its own reflection.',
    chapters: [
      { t: 'Two smells', sub: 'What can a mirror change?', s: [
        fx('The same, except for a mirror',
          N('Here are two molecules with the same atoms, joined in the same order.', 'They weigh the same, and they melt and boil at the same temperatures.', 'Yet this one smells of spearmint, and that one of caraway seeds.', 'The only difference is that they\'re mirror images.', 'So your nose can tell apart what a thermometer can\'t.'),
          [T(235, 492, 'spearmint', 2, 'green', 26, 'c'), T(725, 492, 'caraway', 2.5, 'gold', 26, 'c'), T(480, 508, 'mirror', 3, 'dim', 20, 'c'), T(CL.A[6][0], CL.A[6][1], '$\\mathrm{O}$', .3, 'rose', 24, 'c'), T(CR.A[6][0], CR.A[6][1], '$\\mathrm{O}$', .6, 'rose', 24, 'c'), T(480, 200, 'same mass', 1, 'dim', 20, 'c'), T(480, 236, 'same boiling point', 1.4, 'dim', 20, 'c')].map((o, i) => i > 4 ? off(o, 3) : o),
          (g, q) => {
            const { t, on, C, line } = q; MG(g, PL, b => on(.05 + b * .05)); MG(g, PR, b => on(.4 + b * .05));
            fade(g, on(2), () => { g.save(); g.translate(352, 470); g.rotate(-.5 + .05 * Math.sin(t)); g.fillStyle = '#5fae78'; g.beginPath(); g.moveTo(-34, 0); g.quadraticCurveTo(0, -30, 36, 0); g.quadraticCurveTo(0, 30, -34, 0); g.fill(); line(g, -34, 0, 30, 0, '#d6f0dc', 2); [-14, 2, 16].forEach(x => { line(g, x, 0, x + 8, -10, '#d6f0dc', 1.6); line(g, x, 0, x + 8, 10, '#d6f0dc', 1.6); }); g.restore(); });
            fade(g, on(2.5), () => { [[812, 460, .5], [838, 478, -.3], [828, 502, .2]].forEach(([x, y, a]) => { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = '#a9803c'; g.beginPath(); g.ellipse(0, 0, 17, 6, 0, 0, TAU); g.fill(); line(g, -14, 0, 14, 0, '#e8d2a0', 1.5); g.restore(); }); });
            fade(g, on(3), () => { line(g, 480, 112, 480, 484, C.blue, 3, [12, 9]); const k = (t * .35) % 1; [[235, 725]].forEach(([a, b]) => [[285 - 122], [285], [285 + 126]].forEach(([y], i) => { const d = (k + i / 3) % 1; fade(g, .7 * Math.sin(PI * d), () => { q.dot(g, mix(480, a + 40, d), y, 4, C.blue); q.dot(g, mix(480, b - 40, d), y, 4, C.blue); }); })); });
          }),
        { k: 'pts', h: 'By the end you can', p: ['Turn a zigzag into a formula, and back', 'Say how many rings and double bonds a formula hides', 'Give the angle at any carbon', 'Point to the spot where a molecule gets attacked', 'Spot a handed molecule, and call it R or S'],
          n: 'To see how that works, you need to see shape on flat paper. So first we learn to read the drawings, then the shapes, then the electrons, and then we come back to the mirror.' },
      ] },

      { t: 'Reading a zigzag', sub: 'Where are all the atoms?', s: [
        fx('Throw away the letters',
          N('This is a small alcohol with every atom written out.', 'It\'s slow to draw, and hard to see.', 'So drop the hydrogens on carbon, because carbon makes four bonds, and you can always count them back.', 'Drop the letter C as well: every corner and every end is a carbon.', 'Keep the oxygen and its hydrogen, since that\'s where things happen.', 'Now count back: three hydrogens on the end, then two, then two.'),
          [T(635, 250, '$\\mathrm{OH}$', 4, 'rose', 30, 'l'), T(480, 500, '$\\mathrm{CH_3CH_2CH_2OH}$', 5.4, 'lime', 27, 'c')].map((o, i) => i ? o : Object.assign(o, { x: 622 })),
          (g, q) => {
            const { on, C, line } = q, h = on(.1) * (1 - on(2, 1.4)), c = on(.1) * (1 - on(3, 1.2)), o = on(.1) * (1 - on(4, .5)), B = (a, b, s) => line(g, mix(a[0], b[0], s), mix(a[1], b[1], s), mix(b[0], a[0], s), mix(b[1], a[1], s), C.ink, 3.4);
            fade(g, h, () => ZB.forEach(([i, j]) => B(ZC[i], ZH[j], .2))); const s = .13 * c; fade(g, on(.1), () => { B(ZC[0], ZC[1], s); B(ZC[1], ZC[2], s); line(g, mix(ZC[2][0], ZO[0], s), mix(ZC[2][1], ZO[1], s), mix(ZC[2][0], ZO[0], .87), mix(ZC[2][1], ZO[1], .87), C.ink, 3.4); });
            fade(g, o, () => { B(ZO, ZH[0], .22); q.say('O', ...ZO, C.rose, 30); q.say('H', ...ZH[0], C.ink, 26); }); fade(g, c, () => ZC.forEach(p => q.say('C', p[0], p[1] + 1, C.ink, 30)));
            fade(g, h, () => ZB.forEach(([, j]) => q.say('H', ZH[j][0] + (1 - h) * (ZH[j][0] - 325) * .25, ZH[j][1] + (1 - h) * (ZH[j][1] - 290) * .4, C.dim, 25)));
            [['3 H', 150, 375, 5], ['2 H', 325, 208, 5.35], ['2 H', 480, 375, 5.6]].forEach(([s2, x, y, k]) => fade(g, on(k, .5), () => q.say(s2, x, y, C.lime, 25)));
            fade(g, on(3, .8) * (1 - on(4.8)), () => ZC.forEach(p => ring(g, p[0], p[1], 13, C.gold, 3)));
          }),
        { k: 'q', q: 'What is the formula of this molecule?', qn: 'What is the formula of this molecule: a ring of six with one double bond, and an O H next to it?',
          o: ['$\\mathrm{C_6H_6O}$', '$\\mathrm{C_6H_{10}O}$', '$\\mathrm{C_6H_9O}$', '$\\mathrm{C_6H_{12}O}$'], c: 1, a: '$\\mathrm{C_6H_{10}O}$', fig: MI(...CHX),
          w: ['Double bond: two carbons with $1$ H each', 'The carbon with OH: $1$ H. The other three: $2$ H each', '$2+1+6=9$, plus the H on oxygen: $10$', '$\\mathrm{H_9}$ forgets the H on oxygen; $\\mathrm{H_{12}}$ ignores the double bond'],
          an: 'C six H ten O. The double bond carbons have one hydrogen each, the carbon with O H has one, and the other three have two. That\'s nine, plus the one on oxygen. Nine alone forgets that last one.' },
        fx('The missing hydrogens',
          N('Now go the other way, from formula to shape.', 'A chain of six carbons holds fourteen hydrogens: two each, and one more at each end.', 'Bend it round and join the ends, and two hydrogens have to go.', 'Make a double bond, and two more go.', 'So count what\'s missing, halve it, and you know the rings and double bonds before you\'ve drawn a thing.'),
          [T(640, 190, '$\\mathrm{C_6H_{14}}$', 1, 'ink', 27), T(640, 262, '$\\mathrm{C_6H_{12}}$: one ring', 2.5, 'gold', 25), T(640, 334, '$\\mathrm{C_6H_{10}}$: $+\\,\\mathrm{C{=}C}$', 3.3, 'rose', 25), T(480, 490, 'rings $+$ double bonds $=\\dfrac{2C+2+N-H-X}{2}$', 4, 'lime', 27, 'c')],
          (g, q) => {
            const { on, C, line } = q, sh = -130 * on(2, 1.8), k = on(2, 2), j = on(2.45, .8), d = on(3, 1), P = Array.from({ length: 6 }, (_, i) => { const [a, b] = HP(i); let a0 = a[2], a1 = b[2]; while (a1 - a0 > 180) a1 -= 360; while (a1 - a0 < -180) a1 += 360; return [mix(a[0] * .78 + 20, b[0], k) + sh * 1.6, mix(a[1], b[1], k), mix(a0, a1, k) * RAD]; });
            fade(g, on(.6), () => {
              const Hs = (x, y, a, lose, r = 44) => { const u = r + 130 * lose, X = x + u * Math.cos(a), Y = y - u * Math.sin(a); fade(g, 1 - lose, () => { if (lose < .05) line(g, x, y, X, Y, 'rgba(228,238,178,.6)', 3); ball(g, X, Y, 10, HY); }); };
              P.forEach(([x, y, a], i) => { const dbl = i === 2 || i === 3; Hs(x, y, a + .62 * (dbl ? 1 - d : 1), 0); Hs(x, y, a - .62, dbl ? d : 0); }); Hs(P[0][0], P[0][1], PI + .25 - 1.0 * k, on(2.3, 1)); Hs(P[5][0], P[5][1], -.25 + 1.0 * k, on(2.3, 1));
              for (let i = 0; i < 5; i++) line(g, P[i][0], P[i][1], P[i + 1][0], P[i + 1][1], C.ink, 5); fade(g, j, () => line(g, P[5][0], P[5][1], P[0][0], P[0][1], C.gold, 5)); fade(g, d, () => line(g, P[2][0], P[2][1] + 11, P[3][0], P[3][1] + 11, C.rose, 5)); P.forEach(([x, y]) => ball(g, x, y, 14, GREY));
            });
          }),
        { k: 'calc', h: 'Caffeine', q: 'Caffeine is $\\mathrm{C_8H_{10}N_4O_2}$. How many rings and double bonds does it have?', qn: 'Caffeine is C eight, H ten, N four, O two. How many rings and double bonds does it have?',
          fig: [...MI(CAF.A, CAF.B), ...[[690, 320, 36], [CAF.A[3][0] + 37, 320, 28]].map(([x, y, r]) => S({ t: 'circle', x, y, r, col: 'gold', w: 3.5, dash: [7, 6] }, 3)), ...[[5, 6], [1, 7], [3, 4], [11, 12]].map(([a, b]) => S({ t: 'circle', x: (CAF.A[a][0] + CAF.A[b][0]) / 2, y: (CAF.A[a][1] + CAF.A[b][1]) / 2, r: 15, col: 'lime', w: 3 }, 3))],
          steps: [
            { s: 'Chain of $8$ carbons: $2\\times8+2=18$ H', why: 'the most hydrogens eight carbons can hold', n: 'Eight carbons in a chain can hold two times eight plus two: eighteen hydrogens. Oxygen sits between two bonds, so it changes nothing.' },
            { s: 'Each N brings one more: $18+4=22$', why: 'nitrogen makes three bonds', n: 'Nitrogen makes three bonds, so each one brings room for an extra hydrogen. That\'s twenty two.' },
            { s: '$\\dfrac{22-10}2=6$', why: 'two H lost for each', n: 'It has only ten. Twelve are missing, two for each ring or double bond, so six.' },
            { s: 'Drawn: $2$ rings $+\\,4$ double bonds', why: 'the formula knew before we did', n: 'And here\'s the real thing: two rings, four double bonds. Six. Forget the nitrogens, and you\'d have got four.' } ] },
      ] },

      { t: 'Count the neighbours', sub: 'Shape in one number', s: [
        fx('As far apart as they can',
          N('Now the shape, and all you have to do is count.', 'Electrons in bonds push each other away, so a carbon\'s neighbours sit as far apart as they can.', 'Four neighbours point to the corners of a tetrahedron, about one hundred and nine degrees apart.', 'Three lie flat, at one hundred and twenty.', 'Two make a straight line.', 'These are called s p three, s p two and s p, and a lone pair counts as a neighbour too.'),
          [T(180, 420, '$4$: $109.5^\\circ$', 2, 'gold', 27, 'c'), T(480, 420, '$3$: $120^\\circ$', 3, 'blue', 27, 'c'), T(780, 420, '$2$: $180^\\circ$', 4, 'rose', 27, 'c'), T(180, 472, '$sp^3$', 5, 'ink', 25, 'c'), T(480, 472, '$sp^2$', 5.2, 'ink', 25, 'c'), T(780, 472, '$sp$', 5.4, 'ink', 25, 'c')],
          (g, q) => { const { t, on } = q; fade(g, on(1), () => star(g, TET, 180, 270, 98 * on(1, 1.4), t * .7, .25, [TC[0]], 22)); fade(g, on(3), () => star(g, TRI, 480, 262, 98 * on(3), .6 * Math.sin(t * .6), .1, [TC[1]], 22)); fade(g, on(4), () => star(g, LIN, 780, 262, 98 * on(4), .7 * Math.sin(t * .6), .1, [TC[2]], 22)); }),
        { k: 'q', q: 'In $\\mathrm{CH_3{-}CH{=}C{=}O}$, what is the angle at the carbon between the two double bonds?', qn: 'Here\'s a carbon between two double bonds, one to carbon, one to oxygen. What\'s the angle there?',
          o: ['$90^\\circ$', '$109.5^\\circ$', '$120^\\circ$', '$180^\\circ$'], c: 3, a: '$180^\\circ$',
          fig: [...MI([[638, 346, 'H_3C'], [704, 292], [792, 292, 'C', 'gold'], [880, 292, 'O']], [[0, 1], [1, 2, 2], [2, 3, 2]]), T(704, 262, '$\\mathrm{H}$', null, 'dim', 22, 'c'), { t: 'circle', x: 792, y: 292, r: 22, col: 'gold', dash: [5, 5] }],
          w: ['Count neighbours, not bonds: one carbon, one oxygen. Two, so $sp$ and straight', '$120^\\circ$ belongs to the CH beside it: three neighbours', '$109.5^\\circ$ counts four bonds as four neighbours'],
          an: 'One hundred and eighty. Count neighbours, not bonds. This carbon has just two, so it\'s straight. A hundred and twenty is right for the carbon next door, which has three.' },
        fx('Why a double bond won\'t turn',
          N('A flat carbon has one orbital left over, sticking out above and below.', 'Put two of them side by side, and those overlap: that\'s the second bond, called pi.', 'Now try to turn one end.', 'The overlap shrinks, and at ninety degrees it\'s gone.', 'That costs two hundred and seventy kilojoules per mole, about a hundred times what room temperature has to spend.', 'So a double bond keeps its shape, while single bonds spin all day.'),
          [T(745, 490, 'angle of the turn', 2, 'dim', 19, 'c'), T(604, 150, 'cost in $\\text{kJ mol}^{-1}$', 2, 'dim', 19), T(768, 196, '$270$', 4, 'rose', 25), T(300, 490, '$\\pi$ bond', 1, 'lime', 26, 'c')],
          (g, q) => {
            const { t, on, at, C, line } = q, ta = Math.max(0, at(2.2)), th = PI / 2 * (1 - Math.cos(ta * .75)), ya = -.42, pi = .24, cx = 300, cy = 310, s = 105, X = p => P3(p, cx, cy, s, ya, pi), ap = on(1, 1.3), d = mix(1.15, .72, ap);
            const lobe = (x, a, c, k) => fade(g, k, () => [1, -1].forEach(u => { const n = [0, Math.cos(a) * u, Math.sin(a) * u], p0 = X([x, 0, 0]), p1 = X([x, n[1] * 1.22, n[2] * 1.22]), L = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]), b = Math.atan2(p1[1] - p0[1], p1[0] - p0[0]); g.save(); g.translate(p0[0], p0[1]); g.rotate(b); g.fillStyle = c; g.globalAlpha *= .62; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(L * .35, -46, L * 1.05, -50, L, 0); g.bezierCurveTo(L * 1.05, 50, L * .35, 46, 0, 0); g.fill(); g.restore(); }));
            const ov = Math.cos(th) ** 2; fade(g, on(1.3) * ov, () => [1, -1].forEach(u => { const a = X([-d, .82 * u, 0]), b = X([d, .82 * u, 0]); g.strokeStyle = 'rgba(228,238,178,.6)'; g.lineWidth = 40; g.lineCap = 'round'; g.beginPath(); g.moveTo(...a.slice(0, 2)); g.lineTo(...b.slice(0, 2)); g.stroke(); }));
            const A = X([-d, 0, 0]), B = X([d, 0, 0]), arm = (x, sg, a, r) => [1, -1].forEach(u => { const p = X([x + sg * .42, .78 * Math.sin(a) * u, .78 * Math.cos(a) * u]), c = X([x, 0, 0]); line(g, c[0], c[1], p[0], p[1], 'rgba(228,238,178,.75)', 5); ball(g, p[0], p[1], 12, HY); });
            fade(g, on(0), () => { arm(-d, -1, 0); arm(d, 1, -th); }); lobe(-d, 0, '#8cc8ff', on(.3)); lobe(d, th, '#e8bd62', on(.3)); fade(g, on(0), () => { fade(g, ap, () => line(g, A[0], A[1], B[0], B[1], C.ink, 7)); ball(g, A[0], A[1], 17, GREY); ball(g, B[0], B[1], 17, GREY); });
            fade(g, on(2), () => { const x0 = 600, w = 290, y0 = 440, h = 215, G = v => [x0 + w * v / PI, y0 - h * Math.sin(v) ** 2]; line(g, x0, y0, x0 + w + 10, y0, C.axis, 2); line(g, x0, y0, x0, 172, C.axis, 2); g.strokeStyle = C.rose; g.lineWidth = 3.4; g.beginPath(); for (let i = 0; i <= 90; i++) { const p = G(i / 90 * PI); i ? g.lineTo(...p) : g.moveTo(...p); } g.stroke(); [[0, '0°'], [PI / 2, '90°'], [PI, '180°']].forEach(([v, l]) => q.say(l, G(v)[0], y0 + 21, C.dim, 18)); const p = G(th); line(g, p[0], y0, p[0], p[1], 'rgba(245,220,162,.5)', 1.6, [4, 4]); q.dot(g, p[0], p[1], 8, C.gold2); });
          }),
      ] },

      { t: 'Where the electrons sit', sub: 'The weak spot', s: [
        fx('A tug of war',
          N('Two carbons share a bond fairly.', 'But oxygen, nitrogen and the halogens pull harder than carbon.', 'So next to oxygen the cloud slides over, and the carbon is left a little positive.', 'And anything rich in electrons will go for exactly that carbon.', 'A good half of organic chemistry is that one sentence.'),
          [T(150, 190, 'fair', 0, 'dim', 22, 'c'), T(150, 384, 'pulled', 1, 'rose', 22, 'c'), T(370, 320, '$\\delta^+$', 2, 'gold', 30, 'c'), T(610, 320, '$\\delta^-$', 2, 'blue', 30, 'c'), T(480, 498, 'attack here', 3, 'lime', 23, 'c')].map((o, i) => i === 4 ? Object.assign(o, { x: 370 }) : o),
          (g, q) => {
            const { t, on, C, line } = q, cloud = (x1, x2, y, k) => { for (let i = 0; i < 46; i++) { const a = i * 2.39996, r = Math.sqrt((i + .5) / 46), u = r * Math.cos(a + t * .25), v = r * Math.sin(a + t * .25), m = mix((x1 + x2) / 2, x2, k * .82), w = mix((x2 - x1) / 2 + 42, 78, k); g.globalAlpha = .55; q.dot(g, m + u * w, y + v * mix(40, 58, k), 5, C.lime); g.globalAlpha = 1; } };
            const A = on(0), B = on(1); fade(g, A, () => { line(g, 370, 190, 610, 190, C.ink, 6); ball(g, 370, 190, 26, GREY); ball(g, 610, 190, 26, GREY); q.say('C', 370, 191, '#fff', 24); q.say('C', 610, 191, '#fff', 24); }); fade(g, on(.3), () => cloud(370, 610, 190, 0));
            fade(g, B, () => { line(g, 370, 376, 610, 376, C.ink, 5); line(g, 370, 392, 610, 392, C.ink, 5); ball(g, 370, 384, 26, GREY); ball(g, 610, 384, 30, OX); q.say('C', 370, 385, '#fff', 24); q.say('O', 610, 385, '#3a1a10', 24); }); fade(g, B, () => cloud(370, 610, 384, on(2, 1.6)));
            fade(g, on(3), () => { const u = ((q.at(3) * .42) % 1 + 1) % 1, e = ease(u / .7), x = mix(200, 332, e), y = mix(476, 414, e); ball(g, x, y, 15, '#8cc8ff'); q.say('−', x, y, '#10231c', 24); });
          }),
        fx('One molecule, two drawings',
          N('Some molecules won\'t fit into one drawing.', 'This is what\'s left of vinegar\'s acid once its proton has gone, with the charge on the lower oxygen.', 'Shift two pairs of electrons, and the charge is on the upper one.', 'So which is right?', 'Neither: the real ion is a blend of both, with two equal bonds and half the charge on each oxygen.', 'That spreading is called resonance, and it makes the ion calm.'),
          [...labs([[90, 290, 'H_3C'], [222, 206, 'O'], [222, 374, 'O^-']], 1), ...labs([[400, 290, 'H_3C'], [532, 206, 'O^-'], [532, 374, 'O']], 2), ...labs([[736, 290, 'H_3C'], [868, 206, 'O'], [868, 374, 'O']], 4), T(900, 190, '$\\frac12-$', 4.3, 'lime', 23), T(900, 392, '$\\frac12-$', 4.3, 'lime', 23), T(800, 470, 'the real one', 4, 'lime', 24, 'c'), T(310, 470, 'only drawings', 4, 'dim', 22, 'c')],
          (g, q) => {
            const { t, on, C } = q; MG(g, M1a, on(1)); MG(g, M1b, on(2.3)); fade(g, on(2), () => { q.arrow(g, 300, 290, 340, 290, C.dim, 3.4); q.arrow(g, 312, 290, 274, 290, C.dim, 3.4); });
            const curl = (p, k) => { if (k <= 0) return; const B = u => [0, 1].map(i => (1 - u) ** 2 * p[0][i] + 2 * u * (1 - u) * p[1][i] + u * u * p[2][i]); g.strokeStyle = C.lime; g.lineWidth = 3.4; g.beginPath(); for (let i = 0; i <= 30 * k; i++) { const v = B(i / 30); i ? g.lineTo(...v) : g.moveTo(...v); } g.stroke(); if (k > .5) { const a = B(k - .12), b = B(k); q.arrow(g, a[0], a[1], b[0], b[1], C.lime, 3.4, 1, 13); } };
            curl([[240, 352], [262, 318], [206, 330]], on(2, .9)); curl([[190, 240], [172, 196], [206, 190]], on(2.4, .9));
            fade(g, on(4), () => { const a = [[866, 214], [824, 290], [866, 366]]; g.save(); g.globalAlpha *= .3 + .08 * Math.sin(t * 1.5); g.strokeStyle = C.lime; g.lineWidth = 58; g.lineCap = g.lineJoin = 'round'; g.beginPath(); a.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.stroke(); g.restore(); }); MG(g, M1c, on(4)); fade(g, on(4), () => { g.setLineDash([7, 7]); g.strokeStyle = C.ink; g.lineWidth = 3; g.beginPath(); g.moveTo(831, 297); g.lineTo(870, 365); g.moveTo(831, 283); g.lineTo(870, 215); g.stroke(); g.setLineDash([]); });
          }),
        { k: 'tip', warn: true, h: 'It doesn\'t flip', wrong: 'The ion jumps back and forth between its two drawings.',
          p: 'It is **one thing all the time**. A mule is not a horse one second and a donkey the next. In resonance only electrons are redrawn: if an atom moved, you drew another molecule.',
          n: N('People say the ion jumps between the two.', 'It doesn\'t.', 'A mule isn\'t a horse one second and a donkey the next.', 'And if you moved an atom, that\'s not resonance, that\'s another molecule.'), strikeAt: 1 },
        { k: 'q', q: 'Ethanoic acid has $pK_a=4.8$, ethanol $16$. So the acid gives up its proton about $10^{11}$ times more readily. Why?', qn: 'Both have an O H. Yet the acid in vinegar gives up its proton about a hundred billion times more readily than ethanol. Why?',
          o: ['It has more oxygen atoms to hold the proton', 'Its ion spreads the charge over two oxygens', 'Its O–H bond is longer', 'Ethanol has more hydrogens'], c: 1, a: 'Its ion spreads the charge',
          w: ['Compare what is **left** after the proton has gone', 'Ethanoate: half a charge on each oxygen. Ethoxide: a whole one stuck on a single oxygen', 'Spread-out charge is stable charge, so that proton leaves easily'],
          an: 'Its ion spreads the charge. To compare acids, look at what\'s left behind. One ion shares the charge between two oxygens, the other is stuck with it on one. Holding the proton better would make it a weaker acid, not a stronger one.' },
      ] },

      { t: 'Back to the mirror', sub: 'Left and right molecules', s: [
        fx('Try to make them fit',
          N('Take a carbon with four different neighbours, and its mirror image.', 'Now lay one on top of the other.', 'You can match the top one and the front one, but then the other two are swapped.', 'Turn it however you like, it never fits, just as a left glove never fits a right hand.', 'A molecule like that is called chiral, and the carbon is a stereocentre.'),
          [off(T(480, 508, 'mirror', 0, 'dim', 20, 'c'), 1), T(700, 220, 'two match', 2, 'green', 24), T(700, 262, 'two swapped', 2.4, 'red', 24), T(480, 500, 'four different groups: chiral', 4, 'lime', 25, 'c')],
          (g, q) => {
            const { t, on, at, C, line } = q, m = on(1, 2), x1 = mix(250, 480, m), x2 = mix(710, 480, m), y0 = 305, s = 128, w = .5 * Math.sin(t * .6) * (1 - on(1, 1.5)) + (at(3) > 0 ? .8 * (at(3) - Math.sin(at(3))* .6) : 0) * 1, IM = TET.map(p => [-p[0], p[1], p[2]]);
            fade(g, on(0) * (1 - m), () => line(g, 480, 115, 480, 485, C.blue, 3, [12, 9]));
            fade(g, on(0), () => { star(g, TET, x1, y0, s, w + .35, .28, TC, 24); });
            fade(g, on(.5), () => { const yaw = mix(-w - .35, w + .35, m); if (m < .85) fade(g, 1 - m * 1.2, () => star(g, IM, x2, y0, s, yaw, .28, TC, 24)); fade(g, (m - .5) * 2, () => IM.forEach((p, i) => { const v = P3(p, x2, y0, s, yaw, .28); ring(g, v[0], v[1], 36, TC[i], 6); })); });
            fade(g, on(2.4), () => [2, 3].forEach(i => { const v = P3(TET[i], x1, y0, s, w + .35, .28); line(g, v[0] - 10, v[1] - 10, v[0] + 10, v[1] + 10, '#c0392b', 5); line(g, v[0] + 10, v[1] - 10, v[0] - 10, v[1] + 10, '#c0392b', 5); }));
          }),
        { k: 'q', q: 'Which of these alcohols is chiral?', qn: 'Four small alcohols are on the board. Which one is chiral?',
          o: ['$\\mathrm{CH_3CH(OH)CH_3}$', '$\\mathrm{CH_3CH_2CH_2CH_2OH}$', '$\\mathrm{CH_3CH(OH)CH_2CH_3}$', '$\\mathrm{(CH_3)_3COH}$'], c: 2, a: '$\\mathrm{CH_3CH(OH)CH_2CH_3}$',
          w: ['Its second carbon holds H, OH, $\\mathrm{CH_3}$ and $\\mathrm{C_2H_5}$: four different groups', 'A has two $\\mathrm{CH_3}$ on that carbon, D has three', 'B: every carbon has at least two H'],
          an: 'The third one. Its second carbon holds hydrogen, O H, a methyl and an ethyl: four different groups. In the first and the last, two or three methyls are the same, and in the second every carbon has at least two hydrogens.' },
        fx('R or S?',
          N('To name the two hands, rank the four neighbours by atomic number.', 'In lactic acid, oxygen wins.', 'Two carbons tie, so look one step further: the acid carbon has three oxygens, counting the double bond twice, and methyl has only hydrogens.', 'Hydrogen comes last, and you look from the side where it points away from you.', 'Now go one, two, three.', 'That\'s anticlockwise, so this is S; clockwise is R.'),
          [...labs([[270, 176, 'COOH', 'blue'], [142, 372, 'H_3C', 'rose'], [402, 348, 'OH', 'gold'], [312, 424, 'H', 'dim']], .2), T(580, 170, '$1$: $\\mathrm{OH}$', 1, 'gold', 26), T(580, 218, '$2$: $\\mathrm{COOH}$ $(\\mathrm{O,O,O})$', 2, 'blue', 26), T(580, 266, '$3$: $\\mathrm{CH_3}$ $(\\mathrm{H,H,H})$', 2.5, 'rose', 26), T(580, 314, '$4$: $\\mathrm{H}$, pointing away', 3, 'dim', 26), T(580, 400, 'anticlockwise: S', 5, 'lime', 30), T(580, 446, 'clockwise: R', 5.5, 'dim', 24)],
          (g, q) => {
            const { on, C } = q, c = [270, 306], a0 = -20 * RAD, a1 = 196 * RAD, k = on(4, 2.2); MG(g, LAC, on(.1));
            [['1', 448, 306, 1, C.gold], ['2', 222, 176, 2, C.blue], ['3', 142, 330, 2.5, C.rose], ['4', 346, 440, 3, C.dim]].forEach(([s, x, y, at, col]) => fade(g, on(at, .5), () => { g.fillStyle = col; g.beginPath(); g.arc(x, y, 15, 0, TAU); g.fill(); q.say(s, x, y + 1, '#10231c', 20); }));
            if (k > 0) { const a = mix(a0, a1, k), r = 70; g.strokeStyle = C.lime; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.arc(c[0], c[1], r, -a0, -a, true); g.stroke(); q.arrow(g, c[0] + r * Math.cos(a - .1), c[1] - r * Math.sin(a - .1), c[0] + r * Math.cos(a + .16), c[1] - r * Math.sin(a + .16), C.lime, 5, 1, 20); }
          }),
        { k: 'calc', h: 'When hydrogen points at you', q: 'Name this hand of 2-bromobutane: R or S? A solid wedge comes towards you, a dashed one goes back.', qn: 'Is this molecule R or S? A solid wedge comes towards you, and a dashed one goes back.',
          fig: [...MI([[735, 300], [735, 190, 'Br', 'gold'], [638, 356, 'H_3C', 'rose'], [838, 340, 'C_2H_5', 'blue'], [766, 408, 'H', 'dim']], [[0, 1], [0, 2], [0, 3, 1, 'dash'], [0, 4, 1, 'wedge']]), ...[['$1$', 782, 190, 'gold'], ['$2$', 850, 300, 'blue'], ['$3$', 620, 316, 'rose'], ['$4$', 798, 408, 'dim']].map(([s, x, y, c]) => S(T(x, y, s, null, c, 24, 'c'), 0)), S({ t: 'path', pts: Array.from({ length: 31 }, (_, i) => { const a = (80 - i / 30 * 220) * RAD; return [735 + 58 * Math.cos(a), 300 - 58 * Math.sin(a)]; }), col: 'lime', w: 5 }, 1), S({ t: 'arrow', x1: 695, y1: 343, x2: 683, y2: 326, col: 'lime', w: 5, hs: 18 }, 1)],
          steps: [
            { s: '$\\mathrm{Br}>\\mathrm{C_2H_5}>\\mathrm{CH_3}>\\mathrm{H}$', why: 'ethyl has $(\\mathrm{C,H,H})$, methyl $(\\mathrm{H,H,H})$', n: 'Rank them. Bromine first. The two carbons tie, but ethyl has a carbon one step out and methyl doesn\'t, so ethyl is two. Hydrogen is last.' },
            { s: '$1\\to2\\to3$ on the page: clockwise', why: 'so it looks like R', n: 'Go from one to two to three on the page. Clockwise, so it looks like R.' },
            { s: 'But H points at us: swap. It is **S**', why: 'from behind, clockwise is anticlockwise', n: 'But hydrogen is on the wedge, pointing at us, so we\'re looking from the wrong side. From behind, the turn goes the other way. Swap it: this is S.' } ] },
      ] },

      { t: 'What the difference does', sub: 'Light, noses and medicines', s: [
        fx('Turning light',
          N('So how do two mirror images differ?', 'Not in melting point, not in density, not in energy.', 'But send polarised light through, and one of them turns it to the right, the other to the left, by exactly the same angle.', 'And anything that is one-handed itself can tell them apart, like an enzyme, or a receptor in your nose.', 'R and S don\'t tell you which way the light turns; you have to measure.'),
          [T(478, 126, 'one hand', 2, 'gold', 21, 'c'), T(478, 320, 'its mirror image', 2, 'blue', 21, 'c'), T(140, 126, 'light in', 2, 'dim', 19, 'c'), T(850, 126, 'light out', 2, 'dim', 19, 'c'), T(480, 510, 'the same angle, opposite ways', 2.5, 'lime', 22, 'c')],
          (g, q) => {
            const { t, on, C, line } = q; [[218, 1, '#e8bd62'], [412, -1, '#8cc8ff']].forEach(([y, sg, c]) => fade(g, on(1.6), () => {
              g.fillStyle = 'rgba(159,200,190,.13)'; g.fillRect(300, y - 62, 356, 124); g.strokeStyle = 'rgba(228,238,178,.5)'; g.lineWidth = 2; g.strokeRect(300, y - 62, 356, 124); line(g, 70, y, 780, y, 'rgba(228,238,178,.35)', 1.5); let pv = null; const k = on(2, 2.4);
              for (let x = 80; x <= 770; x += 8) { const f = sg * 42 * RAD * cl((x - 300) / 356) * k, a = 48 * Math.cos(x / 17 - t * 3), p = [x + .55 * a * Math.sin(f), y - a * Math.cos(f)]; line(g, x, y, p[0], p[1], x < 300 ? 'rgba(240,244,232,.55)' : c, 2); if (pv) line(g, pv[0], pv[1], p[0], p[1], x < 300 ? C.ink : c, 2.6); pv = p; }
              const f = sg * 42 * RAD * k; ring(g, 850, y, 52, 'rgba(228,238,178,.5)', 2); line(g, 850, y - 48, 850, y + 48, C.dim, 2, [5, 5]); q.arrow(g, 850 - 44 * Math.sin(f), y + 44 * Math.cos(f), 850 + 44 * Math.sin(f), y - 44 * Math.cos(f), c, 5, 1, 15);
            }));
          }),
        { k: 'q', q: 'An (R) compound turns light by $+12^\\circ$. What about its mirror image, measured in the same way?', qn: 'An R compound turns light by plus twelve degrees. What about its mirror image, measured in the same way?',
          o: ['(R), $-12^\\circ$', '(S), $+12^\\circ$', '(S), $-12^\\circ$', '(S), $0^\\circ$'], c: 2, a: '(S), $-12^\\circ$',
          w: ['In a mirror clockwise becomes anticlockwise: R turns into S', 'The light turns by the same angle the other way: $+$ becomes $-$', '$0^\\circ$ is what a half-and-half mixture gives. And another R compound may well turn light to the left'],
          an: 'S, and minus twelve. The mirror flips both. Zero is what you\'d get from an equal mixture, where the two cancel. But don\'t link R with plus: another R molecule may well turn light to the left.' },
        { k: 'calc', h: 'How pure is it?', q: 'Pure (S)-ibuprofen turns light by $[\\alpha]=+54.5$. A sample gives $+38.2$. What percentage of it is S?', qn: 'Pure S ibuprofen has a rotation of plus fifty four point five. A sample gives plus thirty eight point two. What percentage of it is S?',
          fig: [{ t: 'rect', x: 590, y: 250, w: 330, h: 80, col: 'ink' }, T(755, 224, 'the sample', null, 'dim', 20, 'c'), S({ t: 'rect', x: 590, y: 250, w: 231, h: 80, col: 'gold', fill: 'rgba(232,189,98,.55)' }, 0), S(T(705, 290, '$70\\%$ extra S', null, 'gold', 22, 'c'), 0), S({ t: 'rect', x: 821, y: 250, w: 49.5, h: 80, col: 'gold', fill: 'rgba(232,189,98,.3)' }, 1), S({ t: 'rect', x: 870.5, y: 250, w: 49.5, h: 80, col: 'blue', fill: 'rgba(140,200,255,.45)' }, 1), S(T(846, 290, 'S', null, 'gold', 23, 'c'), 1), S(T(895, 290, 'R', null, 'blue', 23, 'c'), 1), S({ t: 'brace', x1: 590, y1: 356, x2: 870, y2: 356 }, 2), S(T(730, 386, '$85\\%$ S', null, 'lime', 27, 'c'), 2)],
          steps: [
            { s: '$ee=\\dfrac{38.2}{54.5}=70.1\\%$', why: 'enantiomeric excess: the part that still turns light', n: 'Thirty eight point two over fifty four point five: seventy percent of the full turn. This is called the enantiomeric excess. It is not yet the share of S.' },
            { s: 'The other $29.9\\%$: half S, half R', why: 'equal amounts cancel', n: 'The other thirty percent turns nothing, because it\'s half S and half R, cancelling.' },
            { s: 'S: $70.1+\\dfrac{29.9}2=85\\%$', why: 'so $15\\%$ is R', n: 'So half of that is S as well. Seventy plus fifteen: eighty five percent S, and fifteen percent R.' } ] },
        { k: 'tip', more: true, h: 'Why this is serious', p: 'Your proteins are all built from one hand of amino acids. So two mirror-image medicines can act differently. Thalidomide was sold as a mixture in the 1950s and harmed thousands of unborn children, and even the pure form turns into the mixture in the body.',
          n: N('This matters beyond smells.', 'Your proteins are built from one hand only, so a medicine and its mirror image can do different things.', 'Thalidomide was sold as a mixture in the nineteen fifties, and harmed thousands of unborn children.', 'Even the pure form turns into the mixture inside the body.') },
      ] },

      { t: 'More than one centre', sub: 'Three, not four', s: [
        fx('The one that cancels',
          N('With two stereocentres you get up to four combinations.', 'R R and S S are mirror images: a pair.', 'But suppose both centres carry the same four groups, as in tartaric acid.', 'Then turn S R upside down, and it becomes R S: they\'re one and the same.', 'It has a mirror plane through its middle, its two halves cancel, and it isn\'t chiral at all.', 'That\'s called meso, and so there are three forms, not four.'),
          [T(240, 458, 'mirror pair', 1, 'gold', 23, 'c'), T(680, 458, 'one molecule: meso', 3.5, 'lime', 23, 'c'), T(480, 508, 'up to $2^n$ forms, fewer with a mirror plane', 5, 'ink', 23, 'c')],
          (g, q) => {
            const { on, C, line } = q, curl = (x, y, r, c) => { const s = r ? 1 : -1; g.strokeStyle = c; g.lineWidth = 4.5; g.beginPath(); for (let i = 0; i <= 40; i++) { const a = -2.4 + i / 40 * 4.6, X = x + s * 33 * Math.sin(a), Y = y - 33 * Math.cos(a); i ? g.lineTo(X, Y) : g.moveTo(X, Y); } g.stroke(); const a = 2.2, X = x + s * 33 * Math.sin(a), Y = y - 33 * Math.cos(a), dx = s * Math.cos(a), dy = Math.sin(a); q.arrow(g, X - dx * 6, Y - dy * 6, X + dx * 10, Y + dy * 10, c, 4, 1, 16); };
            const card = (x, y, a, b, rot, al) => fade(g, al, () => { const c = Math.cos(rot), s = Math.sin(rot), R = (u, v) => [x + u * c - v * s, y + u * s + v * c]; g.beginPath(); [[-58, -122], [58, -122], [58, 122], [-58, 122]].forEach((p, i) => i ? g.lineTo(...R(...p)) : g.moveTo(...R(...p))); g.closePath(); g.fillStyle = 'rgba(10,25,20,.75)'; g.fill(); g.strokeStyle = 'rgba(228,238,178,.5)'; g.lineWidth = 2.4; g.stroke(); line(g, ...R(0, -25), ...R(0, 25), C.ink, 6); [[a, -60], [b, 60]].forEach(([r, v]) => { const p = R(0, v), k = r ? C.gold : C.blue; curl(p[0], p[1], r, k); q.say(r ? 'R' : 'S', p[0], p[1] + 1, k, 30); }); });
            card(145, 275, 1, 1, 0, on(0)); card(335, 275, 0, 0, 0, on(.2)); const m = on(3.45, 1.2); if (m < 1) card(mix(775, 682, m), 275, 0, 1, PI * on(3, 1.8), on(.6)); card(mix(590, 682, m), 275, 1, 0, 0, on(.4));
            fade(g, on(1), () => line(g, 240, 130, 240, 430, C.blue, 3, [11, 8])); fade(g, on(4), () => line(g, 570, 275, 794, 275, C.blue, 4, [11, 8]));
          }),
        fx('Frozen double bonds',
          N('One more shape can\'t turn: the double bond.', 'Rank the two groups at each end.', 'If the higher ones are on the same side, it\'s called Z, and on opposite sides, E.', 'Only light can break the rule for a moment.', 'In your eye, one photon flips one double bond in one molecule, and that\'s how you see.'),
          [T(250, 122, 'Z: same side', 2, 'gold', 25, 'c'), T(710, 122, 'E: opposite sides', 2.4, 'blue', 25, 'c'), T(640, 440, 'light flips it', 4, 'lime', 24)],
          (g, q) => {
            const { t, on, at, C, line } = q, mol = (x, y, f, a, s = 1) => fade(g, a, () => { const L = [x - 44 * s, y], R = [x + 44 * s, y], e = [[L, -46, -58, 1], [L, -46, 58, 0], [R, 46, -58 * f, 1], [R, 46, 58 * f, 0]]; line(g, L[0], y - 6, R[0], y - 6, C.ink, 4.5); line(g, L[0], y + 6, R[0], y + 6, C.ink, 4.5); e.forEach(([c, dx, dy, big]) => { const p = [c[0] + dx * s, y + dy * s]; line(g, c[0], y, p[0], p[1], C.ink, 4.5); ball(g, p[0], p[1], big ? 21 * s : 12 * s, big ? '#e8bd62' : HY); if (big) q.say('CH₃', p[0], p[1] + 1, '#3a2b0c', 14.5); }); ball(g, ...L, 13, GREY); ball(g, ...R, 13, GREY); });
            mol(250, 240, 1, on(0)); mol(710, 240, -1, on(.4)); fade(g, on(1), () => [[250, 1], [710, -1]].forEach(([x, f]) => { ring(g, x - 90, 240 - 58, 28, C.lime, 3.4); ring(g, x + 90, 240 - 58 * f, 28, C.lime, 3.4); }));
            const k = on(4, 1.4), u = cl(at(3) / Math.max(.5, q.sec(4) - q.sec(3))); mol(480, 440, Math.cos(PI * k), on(3)); if (u > 0 && k < 1) fade(g, 1 - k * 1.5, () => { const x0 = mix(60, 372, u); g.strokeStyle = C.lime; g.lineWidth = 3.4; g.beginPath(); for (let i = 0; i <= 70; i++) { const d = i / 70, x = x0 - 110 + 110 * d, y = 440 + 15 * Math.sin(PI * d) * Math.sin(d * 26 - t * 6); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); q.arrow(g, x0, 440, x0 + 20, 440, C.lime, 3.4, 1, 15); });
          }),
        { k: 'tip', h: 'To show a molecule is chiral', p: 'Point to a stereocentre, **and** say that there is no mirror plane. One without the other loses the mark: meso forms have stereocentres too.',
          n: 'Exam tip: to show that a molecule is chiral, point to a stereocentre, and say there\'s no mirror plane. Finding stereocentres isn\'t enough, because a meso form has them too.' },
        { k: 'xq', ctx: 'Butane-2,3-diol, $\\mathrm{CH_3CH(OH)CH(OH)CH_3}$, has the formula $\\mathrm{C_4H_{10}O_2}$. Its pure (R,R) form has $[\\alpha]=-13$.', ctxn: 'This is butane two three diol, C four H ten O two. Its pure R R form has a rotation of minus thirteen.',
          parts: [
            { q: 'How many rings and double bonds does the formula allow?', m: 2, a: ['M1 $\\dfrac{2(4)+2-10}{2}$', 'A1 $=0$: none'], an: 'Four carbons can hold ten hydrogens, and it has ten. So none at all.' },
            { q: 'Show that it has exactly three stereoisomers.', m: 4, a: ['B1 Carbons $2$ and $3$ are stereocentres: H, OH, $\\mathrm{CH_3}$ and the rest', 'B1 At most $2^2=4$: RR, SS, RS, SR', 'B1 RR and SS are a pair of mirror images', 'B1 RS has a mirror plane, so RS and SR are the same meso form'], w: 'The mirror plane must be named for the last mark.', an: 'Carbons two and three are stereocentres, so at most four. R R and S S are a mirror pair. R S has a mirror plane, so R S and S R are the same meso form. That leaves three.' },
            { q: 'A mixture of RR and SS has $[\\alpha]=-7.8$. What percentage is RR?', qn: 'A mixture of R R and S S has a rotation of minus seven point eight. What percentage is R R?', m: 3, a: ['M1 $ee=\\dfrac{7.8}{13}$', 'A1 $=60\\%$', 'A1 $60+\\dfrac{40}2=80\\%$ RR'], an: 'Seven point eight over thirteen is an excess of sixty percent. The other forty is half and half, so eighty percent is R R. Stopping at sixty loses a mark.' } ] },
        { k: 'sum', p: ['Corners and ends are carbon; count hydrogens up to four bonds', 'Missing H, halved $=$ rings $+$ double bonds', 'Neighbours: $4\\to109.5^\\circ$, $3\\to120^\\circ$, $2\\to180^\\circ$', 'Carbon next to O, N or a halogen is $\\delta^+$; spread charge is stable', 'Four different groups, no mirror plane: chiral. Name it R or S', 'Equal groups on two centres: look for the meso form'],
          n: 'OK, let\'s put it all together. Corners are carbons. Missing hydrogens tell you the rings and double bonds. Count neighbours for the shape. Carbon beside oxygen is the weak spot, and a spread-out charge is a calm one. Four different groups and no mirror plane, and you\'ve got a left and a right hand. Next time you chew spearmint, that\'s the R one.' },
      ] },
    ],
  });
})();
