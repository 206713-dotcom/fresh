// Physical Chemistry, topic 5 — Surfaces, and counting molecules. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: the solid and its places dim, molecules on places gold, oxygen rose, carbon grey, energy k T lime, states blue.
(function () {
  const PI = Math.PI, TAU = 2 * PI;
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k, ease = k => { k = cl(k); return k * k * (3 - 2 * k); };
  const N = (...s) => s.join(' ');   // one string is one sentence, so "at" can be counted
  const T = (x, y, s, at, col, px, al) => ({ t: 'text', x, y, s, at, col, px: px || 22, al }), S = (o, step) => Object.assign(o, { step }), off = (o, until) => Object.assign(o, { until });
  const fx = (h, n, items, d2) => ({ k: 'fx', h, n, items, d2(g, u, t, TT, K) { const sec = k => BVLCore.uAt(this, k) * this.d, at = k => t - sec(k); d2(g, { t, at, sec, K, on: (k, d) => ease(at(k) / (d || .9)), C: K.C, line: K.line, dot: K.dot, arrow: K.arrow, say: (s, x, y, c, px, al) => K.label(g, s, x, y, c, px || 22, al || 'center', '600') }); } });
  const fade = (g, a, f) => { if (a <= 0) return; g.save(); g.globalAlpha *= cl(a); f(); g.restore(); };
  const rng = s => () => (s = s * 48271 % 2147483647) / 2147483647;
  const poly = (g, p, fill, edge, w) => { g.beginPath(); p.forEach((v, i) => i ? g.lineTo(v[0], v[1]) : g.moveTo(v[0], v[1])); g.closePath(); if (fill) { g.fillStyle = fill; g.fill(); } if (edge) { g.strokeStyle = edge; g.lineWidth = w || 2; g.lineJoin = 'round'; g.stroke(); } };
  const ball = (g, x, y, r, fill, edge) => { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fillStyle = fill; g.fill(); g.strokeStyle = edge || 'rgba(10,25,20,.7)'; g.lineWidth = 2; g.stroke(); };
  const PT = '#7f9097', CC = '#56655f', OX = '#f6a58a', GOLD = '#e8bd62';

  // the flour: 190 grains, where each ends up in the cloud
  const FL = (() => { const r = rng(77); return Array.from({ length: 190 }, () => { const a = r() * TAU, d = Math.sqrt(r()); return [690 + 205 * d * Math.cos(a), 290 + 145 * d * Math.sin(a), r(), r()]; }); })();
  // a cube cut twice: 64 small cubes, back to front
  const CU = []; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) for (let k = 0; k < 4; k++) CU.push([i, j, k]); CU.sort((a, b) => a[0] + a[1] + a[2] - b[0] - b[1] - b[2]);
  // twelve places: when a molecule lands and leaves (seconds after the landing starts / after the leaving starts)
  const SITE = (() => { const r = rng(4242), ord = [5, 0, 8, 3, 10, 1, 6, 11, 2, 9, 4, 7]; return Array.from({ length: 12 }, (_, i) => ({ o: ord.indexOf(i), stay: [1.2 + 3 * r(), 3 + 5 * r(), 3 + 5 * r(), 3 + 5 * r(), 4 + 4 * r()], gap: [1 + 1.6 * r(), 1 + 2 * r(), 1 + 2 * r(), 1 + 2 * r(), 1], dx: 90 * (r() - .5) })); })();
  const GAS = (() => { const r = rng(91); return Array.from({ length: 15 }, () => [r(), r(), 40 + 50 * r(), 30 + 40 * r(), r() * TAU]); })();
  const tri = (v, a, b) => { const w = b - a, m = ((v - a) % (2 * w) + 2 * w) % (2 * w); return a + (m < w ? m : 2 * w - m); };
  // levels of turning carbon monoxide: share on each J at temperature K
  const SH = K => { const a = Array.from({ length: 40 }, (_, J) => (2 * J + 1) * Math.exp(-1.93 * J * (J + 1) / (.695035 * K))), q = a.reduce((x, y) => x + y); return a.map(v => v / q); };
  const FLIP = (() => { const r = rng(15); return Array.from({ length: 40 }, () => r() < .5); })();
  const MUD = (() => { const r = rng(33); return Array.from({ length: 30 }, () => [r() * 900, r(), r(), r()]); })();
  // hills: height of the path at s (0 to 1), top h, end at e
  const HILL = (s, h, e) => e * ease(s) + (h - e / 2) * Math.pow(Math.sin(PI * s), 2);

  const floor = (g, x0, n, d, y) => { for (let i = -1; i <= n; i++) ball(g, x0 + i * d, y, d / 2, PT, 'rgba(10,25,20,.8)'); for (let i = -1; i < n; i++) ball(g, x0 + (i + .5) * d, y + d * .86, d / 2, '#5e6d73', 'rgba(10,25,20,.8)'); };
  const co = (g, x, y, r) => { ball(g, x, y - r * 1.35, r, OX); ball(g, x, y, r * .95, CC, '#c8d4cc'); };
  const co2 = (g, x, y, r) => { ball(g, x - r * 1.5, y, r, OX); ball(g, x + r * 1.5, y, r, OX); ball(g, x, y, r * .95, CC, '#c8d4cc'); };

  BVL.add('pc-t5', {
    title: 'Surfaces, and counting molecules',
    intro: 'Count the places on a surface and you can explain catalysts, powders, milk and river deltas. Count the states of a molecule the same way and out come its heat capacity, its entropy, how far a reaction goes and how fast.',
    chapters: [
      { t: 'Same flour, two endings', sub: 'What changed?', s: [
        fx('Minneapolis, 1878',
          N('Here\'s a bag of flour, and a candle.', 'Hold the flame to the bag and it just scorches.', 'Now blow the same flour into the air.', 'In eighteen seventy eight a cloud like this caught fire in the largest flour mill in the world, and killed eighteen people.', 'It was the same flour.', 'The only difference was how much of it could touch the air.'),
          [T(196, 500, 'it only scorches', 1, 'dim', 21, 'c'), T(690, 500, 'it explodes', 3, 'rose', 21, 'c'), T(480, 128, 'same flour, more surface', 5, 'lime', 26, 'c')],
          (g, q) => {
            const { t, on, at, C, line } = q, flame = (x, y, a) => fade(g, a, () => { const w = 1 + .08 * Math.sin(t * 9); g.fillStyle = '#e9e4d2'; g.fillRect(x - 9, y, 18, 62); line(g, x, y, x, y - 8, C.dim, 2); g.fillStyle = C.gold; g.beginPath(); g.moveTo(x, y - 44 * w); g.quadraticCurveTo(x + 15, y - 16, x, y - 6); g.quadraticCurveTo(x - 15, y - 16, x, y - 44 * w); g.fill(); g.fillStyle = C.rose; g.beginPath(); g.arc(x, y - 14, 4.5, 0, TAU); g.fill(); });
            fade(g, on(0), () => { poly(g, [[140, 210], [290, 210], [304, 450], [126, 450]], '#cdbf9c', '#efe6cc', 3); poly(g, [[140, 210], [290, 210], [280, 186], [150, 186]], '#b3a582', '#efe6cc', 3); q.say('FLOUR', 215, 320, '#4a3f28', 30); });
            fade(g, on(1, 2), () => { const G = g.createRadialGradient(304, 400, 4, 304, 400, 46); G.addColorStop(0, 'rgba(40,24,14,.95)'); G.addColorStop(1, 'rgba(40,24,14,0)'); g.fillStyle = G; g.save(); g.beginPath(); g.moveTo(140, 210); g.lineTo(290, 210); g.lineTo(304, 450); g.lineTo(126, 450); g.clip(); g.fillRect(240, 340, 80, 110); g.restore(); });
            flame(338, 428, on(.4)); flame(880, 428, on(2));
            const b0 = q.sec(3) + .8; FL.forEach((p, i) => { const e = ease((at(2) - p[2] * .9) / 1.6); if (e <= 0) return; const x = mix(520, p[0], e) + 5 * Math.sin(t * .8 + i), y = mix(450, p[1], e) + 5 * Math.cos(t * .7 + i * 2), d = Math.hypot(p[0] - 872, p[1] - 400), b = (t - b0 - d / 190), f = cl(b * 3), o = cl(1 - (b - 1.6) / 2.2); if (b > 0) { g.save(); g.globalAlpha *= .5 * f * o; const G = g.createRadialGradient(x, y, 2, x, y, 34); G.addColorStop(0, 'rgba(246,165,100,.9)'); G.addColorStop(1, 'rgba(246,165,100,0)'); g.fillStyle = G; g.fillRect(x - 34, y - 34, 68, 68); g.restore(); } g.fillStyle = b > 0 ? (b > 1.8 ? '#8a8274' : C.gold) : '#efe6cc'; g.globalAlpha = cl(e * 2); g.beginPath(); g.arc(x, y, 3.3, 0, TAU); g.fill(); g.globalAlpha = 1; });
          }),
        { k: 'pts', h: 'What you can do with a count',
          p: ['Work out how much surface a powder has', 'Say what share of its places is taken', 'Explain cold catalysts, sour milk and river deltas', 'Count the states of a molecule in the same way', 'Get entropy, equilibrium and speed from that count'],
          n: 'So this lesson is about counting: first the places on a surface, then the states inside a molecule. It\'s the same sum, and it tells you how far a reaction goes without a test tube.' },
      ] },

      { t: 'Much outside for little inside', sub: 'Six over a', s: [
        fx('Keep cutting',
          N('Take a cube, one centimetre on a side: six square centimetres of surface.', 'Cut it once in each direction, and you have eight cubes.', 'Same weight, but twice the surface, because every cut opens two new faces.', 'Halve them all again, and the surface doubles again.', 'So surface over volume is six over the side: a tenth of the size, ten times the outside.'),
          [T(590, 180, 'side', 0, 'dim', 19, 'c'), T(780, 180, 'surface', 0, 'dim', 19, 'c'), T(590, 228, '$1\\,\\text{cm}$', 0, 'ink', 25, 'c'), T(780, 228, '$6\\,\\text{cm}^2$', .4, 'gold', 25, 'c'), T(590, 284, '$\\tfrac12\\,\\text{cm}$', 1, 'ink', 25, 'c'), T(780, 284, '$12\\,\\text{cm}^2$', 2, 'gold', 25, 'c'), T(590, 344, '$\\tfrac14\\,\\text{cm}$', 3, 'ink', 25, 'c'), T(780, 344, '$24\\,\\text{cm}^2$', 3.5, 'gold', 25, 'c'), T(690, 440, '$\\dfrac{\\text{surface}}{\\text{volume}}=\\dfrac6a$', 4, 'lime', 31, 'c')],
          (g, q) => {
            const { on } = q, g1 = 1.15 * on(1, 1.6), g2 = .5 * on(3, 1.6), u = 46 - 7 * on(1, 1.6) - 7 * on(3, 1.6), P = i => i + Math.floor(i / 2) * g1 + i * g2, M = (P(3) + 1) / 2, X = (x, y, z) => [270 + (x - y) * .866 * u, 318 + ((x + y) * .5 - z) * u];
            fade(g, on(0), () => CU.forEach(([i, j, k]) => { const x = P(i) - M, y = P(j) - M, z = P(k) - M, f = (a, c) => poly(g, a.map(v => X(x + v[0], y + v[1], z + v[2])), c, c, .8); f([[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]], '#f0d592'); f([[1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1]], '#c39a45'); f([[0, 1, 0], [1, 1, 0], [1, 1, 1], [0, 1, 1]], '#94712c'); }));
          }),
        { k: 'calc', h: 'Platinum, cut very small', q: '$1\\,\\text{cm}^3$ of platinum is cut into cubes of side $3\\,\\text{nm}$. What is its surface? A platinum atom is $0.28\\,\\text{nm}$ wide: what share of the atoms is on the outside?',
          qn: 'One cubic centimetre of platinum is cut into cubes three nanometres on a side. What is its surface? And if an atom is zero point two eight nanometres wide, what share of the atoms is on the outside?',
          fig: [{ t: 'cells', x: 596, y: 128, cell: 28, rows: Array.from({ length: 11 }, () => Array(11).fill('')), cols: Array.from({ length: 11 }, () => Array(11).fill('rgba(127,144,151,.55)')) }, S(T(750, 458, '$11$ atoms along each edge', null, 'dim', 20, 'c'), 1), S({ t: 'cells', x: 624, y: 156, cell: 28, rows: Array.from({ length: 9 }, () => Array(9).fill('')), cols: Array.from({ length: 9 }, () => Array(9).fill('#2f4a55')) }, 2), ...[[596, 128, 1, 11], [596, 408, 1, 11], [596, 156, 9, 1], [876, 156, 9, 1]].map(([x, y, a, b]) => S({ t: 'cells', x, y, cell: 28, rows: Array.from({ length: a }, () => Array(b).fill('')), cols: Array.from({ length: a }, () => Array(b).fill('#e8bd62')) }, 3))],
          steps: [
            { s: '$\\dfrac6a\\times V=\\dfrac{6}{3\\times10^{-9}}\\times10^{-6}=2000\\,\\text{m}^2$', why: 'it was $6\\,\\text{cm}^2$ before', n: 'Six over the side, times the volume in cubic metres. Two thousand square metres, from a lump that had six square centimetres.' },
            { s: '$3\\div0.28\\approx11$ atoms, so $11^3=1331$', why: 'atoms along an edge, then in the cube', n: 'Three over zero point two eight is about eleven atoms along each edge, so one thousand three hundred and thirty one in the cube.' },
            { s: 'Inside: $9^3=729$', why: 'peel one layer off every side: $11-2$', n: 'Peel one layer off every side, and nine cubed are left inside: seven hundred and twenty nine.' },
            { s: 'Outside: $\\dfrac{1331-729}{1331}=45\\%$', why: 'in the uncut lump: one atom in six million', n: 'So six hundred and two are outside: forty five percent. In the uncut lump it was one atom in six million.' } ] },
        { k: 'q', q: 'A catalyst gets too hot. Its grains melt together until each one is twice as wide. The mass is the same. Its surface is now', qn: 'A catalyst gets too hot, and its grains run together until each one is twice as wide, with no mass lost. What has happened to its surface?',
          o: ['the same', 'half', 'a quarter', 'four times as large'], c: 1, a: 'Half',
          fig: [...Array.from({ length: 8 }, (_, i) => ({ t: 'circle', x: 598 + (i % 4) * 46, y: 254 + Math.floor(i / 4) * 46, r: 22, col: 'gold', fill: 'rgba(232,189,98,.35)' })), T(667, 346, '$8$ grains, width $a$', null, 'dim', 18, 'c'), { t: 'arrow', x1: 772, y1: 277, x2: 806, y2: 277, col: 'ink' }, { t: 'circle', x: 862, y: 277, r: 44, col: 'gold', fill: 'rgba(232,189,98,.35)' }, T(862, 346, '$1$ grain, $2a$', null, 'dim', 18, 'c')],
          w: ['Surface over volume goes as $1/a$: double $a$, halve the surface', 'One grain has $4$ times the surface, but there are $8$ times fewer', 'So it weighs the same and is half dead'],
          an: 'Half. Each new grain has four times the surface, but there are eight times fewer of them. That\'s how an overheated catalyst dies without losing a gram.' },
      ] },

      { t: 'One place, one molecule', sub: 'Langmuir\'s chairs', s: [
        fx('A floor with places',
          N('Now zoom in on that surface.', 'It has a fixed number of places, and each holds one molecule.', 'Gas keeps hitting it, and a molecule that finds a free place sticks.', 'Others shake loose and fly off.', 'After a while as many land as leave, and the share of places taken settles down.', 'Call that share theta.'),
          [T(480, 512, '$\\theta$ = share of the places that are taken', 5, 'lime', 24, 'c'), T(112, 124, 'gas', 2, 'dim', 20)],
          (g, q) => {
            const { t, on, C } = q, x0 = 106, d = 68, yF = 384, yS = yF - 52; fade(g, on(0), () => floor(g, x0, 12, d, yF));
            fade(g, on(1), () => { for (let i = 0; i < 12; i++) { g.strokeStyle = 'rgba(228,238,178,.55)'; g.lineWidth = 2; g.setLineDash([5, 5]); g.beginPath(); g.arc(x0 + i * d, yS, 20, 0, TAU); g.stroke(); g.setLineDash([]); } });
            fade(g, on(1.6), () => GAS.forEach(p => ball(g, tri(p[0] * 1500 + p[2] * t, 165, 890), tri(p[1] * 400 + p[3] * t, 128, 262), 10, 'rgba(232,189,98,.55)')));
            let n = 0; const s2 = q.sec(2), s3 = q.sec(3); SITE.forEach((s, i) => { const x = x0 + i * d; let on0 = s2 + .3 + s.o * .32, k = 0; while (k < 5) { const lv = k ? on0 + .7 + s.stay[k] : Math.max(on0 + 1.2, s3 + .2 + s.o * .42 + (s.o % 3 ? 2.5 : 0)), a = (t - on0) / .7, b = (t - lv) / .8; if (a > 0 && b < 1) { const e = ease(a), f = cl(b); ball(g, x + s.dx * (1 - e) - s.dx * f * f, b > 0 ? yS - 230 * f * f : mix(180, yS, e * e), 17, GOLD); if (a >= 1 && b <= 0) n++; } if (a < 0) break; on0 = lv + .8 + s.gap[k]; k++; } });
            fade(g, on(4), () => q.say(n + ' of 12 taken', 846, 284, C.gold, 23));
          }),
        { k: 'eq', h: 'Landing = leaving', lines: ['k_a\\,p\\,(1-\\theta)=k_d\\,\\theta', '\\theta=\\frac{Kp}{1+Kp},\\qquad K=\\frac{k_a}{k_d}', 'p=\\frac1K\\;\\Rightarrow\\;\\theta=\\frac12'], box: 1, at: [0, 2, 3],
          note: 'Langmuir, 1916. Myoglobin and enzymes follow the same curve: a fixed number of chairs.',
          n: N('Landing needs pressure, and a free place: one minus theta.', 'Leaving only needs a molecule that\'s there.', 'Set the two equal and solve: theta is K p over one plus K p, and a big K means it sticks well.', 'At a pressure of one over K, exactly half the places are taken.') },
        { k: 'draw', h: 'First easy, then only gaps',
          n: N('Here\'s the curve for K equal to zero point five per kilopascal.', 'Half full at two kilopascals, one over K.', 'At ten it\'s only five sixths, because newcomers keep hitting places that are taken.', 'A gas that sticks six times better climbs much sooner.', 'Neither can pass one, and counting the molecules in a full layer is how you measure the surface of a powder.'),
          items: [{ t: 'graph', x: 120, y: 130, w: 740, h: 330, xr: [0, 12], yr: [0, 1.15], xt: [[2, '2'], [4, '4'], [6, '6'], [8, '8'], [10, '10'], [12, '12']], yt: [[.5, '½'], [1, '1']], fns: [{ f: '0.5*x/(1+0.5*x)', col: 'gold' }], guides: [{ x: 2, y1: .5 }, { y: .5, x1: 2 }], trace: { f: 0, x: '6-6*cos(0.55*t)' }, at: 0 }, T(490, 506, 'pressure in kPa', 0, 'dim', 19, 'c'), T(136, 112, '$\\theta$', 0, 'dim', 22), T(700, 262, '$K=0.5$', 0, 'gold', 22), T(300, 322, 'half full at $p=\\frac1K$', 1, 'ink', 20),
            { t: 'graph', x: 120, y: 130, w: 740, h: 330, xr: [0, 12], yr: [0, 1.15], fns: [{ f: '3*x/(1+3*x)', col: 'blue' }], at: 3 }, T(270, 158, '$K=3$: sticks better', 3, 'blue', 22), { t: 'line', x1: 120, y1: 173, x2: 860, y2: 173, col: 'rose', dash: [7, 7], w: 2, at: 4 }, T(872, 173, 'full', 4, 'rose', 20)] },
        { k: 'q', q: 'A gas has $K=2$ per kPa on some metal. At $3\\,\\text{kPa}$, what share of the places is taken?', qn: 'A gas has K equal to two per kilopascal on some metal. At three kilopascals, what share of the places is taken?',
          o: ['$0.60$', '$0.86$', '$0.14$', '$6$'], c: 1, a: '$\\theta=\\frac67=0.86$',
          fig: Array.from({ length: 7 }, (_, i) => ({ t: 'circle', x: 612 + i * 48, y: 290, r: 20, col: i < 6 ? 'gold' : 'dim', fill: i < 6 ? 'rgba(232,189,98,.6)' : undefined, dash: i < 6 ? undefined : [5, 5], step: 0 })).map(o => { delete o.step; return o; }),
          w: ['$Kp=2\\times3=6$, so $\\theta=\\frac{6}{1+6}$', '$0.60$ is $\\frac{p}{p+K}$: $K$ is not a pressure, $\\frac1K$ is', '$0.14$ is the share still free; $6$ cannot be a share'],
          an: 'Zero point eight six. K p is six, so theta is six sevenths. Zero point six mixes up K and one over K, and zero point one four is the share still empty.' },
      ] },

      { t: 'The meeting place', sub: 'How a catalyst works, and chokes', s: [
        fx('A cold engine',
          N('In a car\'s exhaust, carbon monoxide has to meet oxygen on platinum.', 'They want the same places, and only neighbours can react.', 'In a cold engine, carbon monoxide sits on nearly every place and won\'t let go.', 'Oxygen finds nowhere to land, so the catalyst is choked.', 'At around two hundred and fifty degrees, enough of it shakes loose.', 'Now oxygen lands, meets a neighbour, and carbon dioxide flies away.'),
          [off(T(480, 128, 'cold: choked', 2, 'blue', 26, 'c'), 4), T(480, 128, 'above about $250$ °C: free places', 4, 'rose', 26, 'c'), T(480, 508, 'most of the dirt of a drive comes out in the first two minutes', 5, 'dim', 19, 'c')],
          (g, q) => {
            const { t, on, at } = q, x0 = 104, d = 63, n = 13, yF = 392, yS = yF - 48, r = 16, s2 = q.sec(2), pair = { 1: 0, 4: 1, 7: 2, 10: 3 }; fade(g, on(0), () => floor(g, x0, n, d, yF));
            const X = i => x0 + i * d, fallCO = (i, t0) => { const e = ease((t - t0) / .8); if (e > 0) co(g, X(i), mix(150, yS, e), r); };
            // oxygen that looks for a place and bounces off
            [0, 1, 2].forEach(j => fade(g, on(1) * (1 - on(4.6)), () => { const u = ((at(1) / 2.6 + j / 3) % 1 + 1) % 1, x = 180 + j * 290 + 60 * u, y = 180 + 118 * (1 - Math.abs(2 * u - 1)); ball(g, x - 12, y, 13, OX); ball(g, x + 12, y, 13, OX); }));
            for (let i = 0; i < n; i++) { const a = pair[i], b = pair[i - 1]; if (a == null && b == null) { fallCO(i, s2 - 1 + i * .1 - (i % 3 ? 0 : .7)); continue; }
              const j = a != null ? a : b, t5 = q.sec(5) + j * .45, w = t - t5;
              if (b != null) { const lv = ease((at(4) - .2 - j * .35) / 1); if (lv < 1) { if (t < q.sec(4)) fallCO(i, s2 - 1 + i * .1); else fade(g, 1 - lv, () => co(g, X(i) + 20 * lv, yS - 240 * lv, r)); } }
              if (a != null && w < 0) fallCO(i, s2 - 1 + i * .1);
              if (w >= 0 && a != null) { const u = w % 3.4, O = ease(u / .7); if (u < 1.3) { co(g, X(i), yS, r); ball(g, X(i + 1), mix(170, yS, O), r, OX); } else { const f = (u - 1.3) / 1.1; if (f < 1) fade(g, 1 - f * f, () => co2(g, X(i + .5), yS - 20 - 230 * f * f, r)); const c = (u - 2.1) / .8; if (c > 0) co(g, X(i), mix(150, yS, ease(c)), r); } } }
          }),
        { k: 'draw', h: 'Too much of a good thing',
          n: N('The rate goes as one share times the other.', 'Add carbon monoxide, and at first it climbs.', 'It peaks when carbon monoxide holds half of the places.', 'After that, every extra molecule takes a seat the oxygen needed, and the rate falls.', 'So a good catalyst holds its guests neither too weakly nor too tightly.', 'That\'s Sabatier\'s rule, and it\'s why we pay for platinum.'),
          items: [{ t: 'graph', x: 120, y: 140, w: 720, h: 310, xr: [0, 16], yr: [0, .145], xt: [[2, '2'], [4, '4'], [8, '8'], [12, '12'], [16, '16']], fns: [{ f: 'x/(2+x)^2', col: 'gold' }], guides: [{ x: 2, y1: .125 }], trace: { f: 0, x: '8-8*cos(0.42*t)' }, at: 0 }, T(480, 500, 'carbon monoxide, as $K_A\\,p_A$ (oxygen fixed at $K_B\\,p_B=1$)', 0, 'dim', 19, 'c'), T(136, 118, 'rate $\\propto\\theta_A\\theta_B$', 0, 'dim', 21), T(226, 164, 'best: $\\theta_A=\\frac12$', 2, 'lime', 22), T(560, 262, 'choked: rate $\\propto\\dfrac1{p_A}$', 3, 'rose', 22), T(690, 156, 'not too weak, not too tight', 4, 'ink', 21, 'c')] },
        { k: 'q', q: 'A cold catalyst is almost completely covered with CO. You double the pressure of CO. The rate', qn: 'A cold catalyst is almost completely covered with carbon monoxide. You double the pressure of carbon monoxide. What happens to the rate?',
          o: ['doubles', 'stays the same, it is full already', 'about halves', 'drops to zero'], c: 2, a: 'It about halves',
          w: ['CO already has nearly every place: $\\theta_A$ hardly moves', 'The few gaps for oxygen shrink: $\\theta_B\\approx\\dfrac{K_Bp_B}{K_Ap_A}$', '"Full already" is true for CO, and forgets that oxygen needs the gaps'],
          an: 'It about halves. Carbon monoxide\'s own share hardly moves. What shrinks is the number of gaps, and those were all the oxygen had.' },
        fx('A lower pass',
          N('What does a catalyst really change?', 'Between start and end there is a hill.', 'On the surface there is a lower pass: say one hundred kilojoules per mole instead of two hundred.', 'At six hundred kelvin that makes it five hundred million times faster: one second instead of sixteen years.', 'But look at the two ends.', 'They haven\'t moved, and the way back got easier by the same amount.'),
          [T(480, 128, '$200\\,\\text{kJ mol}^{-1}$', 1.3, 'rose', 21, 'c'), T(480, 346, '$100\\,\\text{kJ mol}^{-1}$', 2, 'lime', 21, 'c'), T(706, 190, '$e^{\\,\\Delta E/RT}=e^{20}$', 3, 'gold', 25), T(706, 236, '$\\approx5\\times10^{8}$', 3.3, 'gold', 25), T(150, 458, 'start', 1, 'dim', 20, 'c'), T(810, 510, 'end', 1, 'dim', 20, 'c')],
          (g, q) => {
            const { t, on, at, C, line } = q, P = (s, h) => [90 + 780 * s, 430 - HILL(cl((s - .12) / .76), h, -50)], path = (h, c, k, w) => { if (k <= 0) return; g.strokeStyle = c; g.lineWidth = w; g.lineJoin = 'round'; g.beginPath(); for (let i = 0; i <= 160 * k; i++) { const p = P(i / 160, h); i ? g.lineTo(...p) : g.moveTo(...p); } g.stroke(); };
            path(255, C.rose, on(1, 1.6), 4); path(127, C.lime, on(2, 1.4), 4);
            fade(g, on(4), () => { line(g, 60, 430, 220, 430, C.gold, 7); line(g, 740, 480, 900, 480, C.gold, 7); });
            if (at(2) > 1.4) for (let i = 0; i < 7; i++) { const back = at(5) > 0 && i % 2, s0 = ((at(2) - 1.4) * .22 + i / 7) % 1, s = back ? 1 - s0 : s0, p = P(s, 127); fade(g, Math.min(1, 8 * s0, 8 * (1 - s0)), () => ball(g, p[0], p[1] - 11, 9, back ? '#8cc8ff' : GOLD)); }
            { const u = Math.abs(Math.sin(t * .8)) * .3, p = P(.14 + u, 255); fade(g, on(1.6), () => ball(g, p[0], p[1] - 11, 9, '#f6a58a')); }
          }),
        { k: 'tip', warn: true, h: 'A catalyst is fair', wrong: 'A catalyst shifts the balance towards the products.',
          p: 'Forward and back speed up by the **same** factor, so $K$ stays as it was. You reach the same balance sooner. Water still lies $237\\,\\text{kJ mol}^{-1}$ below $\\text{H}_2$ and $\\text{O}_2$, whatever powder you add.',
          n: N('So never write that a catalyst gives more product at balance.', 'That\'s wrong: both directions speed up by the same factor.', 'And nobody can sell you a powder that splits water for free.'), strikeAt: 1 },
      ] },

      { t: 'Things too small to sink', sub: 'Milk, mud and a bowl of dishes', s: [
        fx('Droplets that don\'t touch',
          N('Milk is tiny droplets of fat in water, so why don\'t they join up?', 'They do attract: a nanometre apart, they\'d hold on with fifty times k T and never let go.', 'But each carries the same charge, with a cloud of ions round it, and the clouds push each other away.', 'Now add salt, and the clouds get thin.', 'The droplets come close enough, and they stick.'),
          [T(480, 500, 'the clouds keep them apart', 2, 'blue', 23, 'c')].map(o => off(o, 3)).concat([T(480, 500, 'salt: thin clouds, so they clump', 3, 'rose', 23, 'c')]),
          (g, q) => {
            const { t, on, C } = q, R = 78, k = on(3, 1.8), st = on(3.6, 2.4), c = 50 - 40 * k, cloud = on(2), Y = 300, wob = Math.pow(Math.sin(t * .75), 2), gap = mix(104 + 24 * wob, 4, st), xs = [480 - 2 * R - gap, 480, 480 + 2 * R + gap], ys = [Y - 12 * (1 - st) * Math.cos(t * .6), Y, Y + 12 * (1 - st) * Math.cos(t * .6)];
            xs.forEach((x, i) => { fade(g, on(0) * cloud, () => { const G = g.createRadialGradient(x, ys[i], R, x, ys[i], R + c + 6); G.addColorStop(0, 'rgba(140,200,255,.5)'); G.addColorStop(1, 'rgba(140,200,255,0)'); g.fillStyle = G; g.beginPath(); g.arc(x, ys[i], R + c + 6, 0, TAU); g.fill(); for (let j = 0; j < 16; j++) { const a = j / 16 * TAU + t * .12 * (j % 2 ? 1 : -1), rr = R + 9 + (c - 9) * ((j * 7 % 16) / 16); q.say('+', x + rr * Math.cos(a), ys[i] + rr * Math.sin(a), C.blue, 19); } }); });
            xs.forEach((x, i) => fade(g, on(0), () => { ball(g, x, ys[i], R, '#ead9a8', '#f8efd2'); fade(g, cloud, () => { for (let j = 0; j < 10; j++) { const a = (j + .5) / 10 * TAU; q.say('−', x + 62 * Math.cos(a), ys[i] + 62 * Math.sin(a), '#8a3a26', 22); } }); q.say('fat', x, ys[i], '#5c4a1c', 24); }));
            fade(g, on(1) * (1 - on(2)), () => { q.arrow(g, xs[0] + R + 4, ys[0], xs[0] + R + 46, ys[0], C.gold, 4); q.arrow(g, xs[1] - R - 4, Y, xs[1] - R - 46, Y, C.gold, 4); q.arrow(g, xs[1] + R + 4, Y, xs[1] + R + 46, Y, C.gold, 4); q.arrow(g, xs[2] - R - 4, ys[2], xs[2] - R - 46, ys[2], C.gold, 4); });
          }),
        fx('Why there are deltas',
          N('River mud works the same way.', 'The cloud\'s thickness falls as one over the root of the salt concentration.', 'In fresh water it\'s about ten nanometres, so the grains stay afloat.', 'In the sea it\'s a third of a nanometre.', 'So right where the river meets the salt, the grains clump and sink.', 'Pile that up for a few thousand years, and you have the Nile delta.'),
          [T(480, 152, '$\\lambda=0.304\\,\\text{nm}\\,/\\sqrt c$', 1, 'ink', 24, 'c'), T(210, 158, 'river: $10\\,\\text{nm}$', 2, 'lime', 22, 'c'), T(760, 158, 'sea: $0.36\\,\\text{nm}$', 3, 'blue', 22, 'c')],
          (g, q) => {
            const { t, on, C } = q, top = 196, bed = x => x < 400 ? 372 : 372 + 138 * ease((x - 400) / 330), pile = x => { const k = on(4, 9) * .7 + .3 * on(5, 5); return 84 * k * Math.exp(-Math.pow((x - 590) / 115, 2)); };
            fade(g, on(0), () => { const G = g.createLinearGradient(60, 0, 900, 0); G.addColorStop(0, '#3c6a5c'); G.addColorStop(.45, '#33627a'); G.addColorStop(.7, '#1f4a78'); G.addColorStop(1, '#173a66'); g.fillStyle = G; g.beginPath(); g.moveTo(60, top); for (let x = 60; x <= 900; x += 10) g.lineTo(x, top + 2.5 * Math.sin(x / 22 - t * 2)); for (let x = 900; x >= 60; x -= 10) g.lineTo(x, bed(x)); g.closePath(); g.fill(); g.fillStyle = '#6b5638'; g.beginPath(); g.moveTo(60, 530); for (let x = 60; x <= 900; x += 10) g.lineTo(x, bed(x)); g.lineTo(900, 530); g.closePath(); g.fill(); });
            fade(g, on(4), () => { g.fillStyle = '#a98a5a'; g.beginPath(); for (let x = 400; x <= 840; x += 8) g.lineTo(x, bed(x) - pile(x)); for (let x = 840; x >= 400; x -= 8) g.lineTo(x, bed(x) + 2); g.closePath(); g.fill(); });
            MUD.forEach((m, i) => { const x = 60 + (m[0] + 44 * t) % 840, s = ease((x - 440 - 70 * m[2]) / 200), y0 = top + 26 + m[1] * 128, y = Math.min(mix(y0, 520, s * s), bed(x) - pile(x) - 6), h = mix(11, 2, ease((x - 400) / 90)); if (s > .98) return; fade(g, on(.5) * Math.min(1, (x - 60) / 40) * (1 - Math.max(0, s - .8) * 5), () => { g.fillStyle = 'rgba(190,225,255,.3)'; g.beginPath(); g.arc(x, y, 6 + h, 0, TAU); g.fill(); ball(g, x, y, 5.5, '#d9b67c'); if (s > .15) { ball(g, x + 8, y + 3, 5, '#c9a266'); ball(g, x + 2, y - 8, 5, '#c9a266'); } }); });
          }),
        { k: 'tip', more: true, h: 'Dishes, 1880',
          p: 'Agnes Pockels was not allowed to study physics, so she built a trough from a tin and measured the pull of greasy water with a button. Push the film together and the pull changes suddenly: the molecules touch. The film is **one molecule** thick.',
          n: N('Agnes Pockels wasn\'t allowed to study physics, so she measured greasy dishwater at home, with a tin trough and a button.', 'She pushed the film together until the pull suddenly changed.', 'That\'s when the molecules touch, in a layer one molecule thick.') },
      ] },

      { t: 'The same sum, inside a molecule', sub: 'Counting states', s: [
        fx('Weight over total',
          N('Look at Langmuir\'s formula once more.', 'A place can be empty, with weight one, or taken, with weight K p.', 'And the share taken is its own weight over the sum of the weights.', 'Boltzmann does exactly that with the energy levels of a molecule.', 'A level at energy E gets the weight e to the minus E over k T, so high levels count for less.', 'The sum of all the weights is called q.'),
          [T(250, 130, 'a place', 1, 'gold', 24, 'c'), T(700, 130, 'a molecule', 3, 'blue', 24, 'c'), T(250, 410, '$\\theta=\\dfrac{Kp}{1+Kp}$', 2, 'gold', 29, 'c'), T(700, 410, '$\\text{share}=\\dfrac{e^{-E/kT}}{q}$', 4, 'blue', 29, 'c'), T(700, 488, '$q=\\text{sum of the weights}$', 5, 'lime', 25, 'c'), T(400, 226, '$1$', 1, 'ink', 22), T(400, 306, '$Kp$', 1.4, 'ink', 22), ...[0, 1, 2, 3].map(i => T(536, 332 - i * 50, ['$0$', '$1\\,kT$', '$2\\,kT$', '$3\\,kT$'][i], 3, 'dim', 18, 'r'))],
          (g, q) => {
            const { on, C, line } = q, bar = (x, y, w, c, a) => fade(g, a, () => { g.fillStyle = c; g.fillRect(x, y - 15, w * a, 30); });
            fade(g, on(1), () => { ball(g, 110, 242, 22, PT); g.setLineDash([5, 5]); g.strokeStyle = C.dim; g.lineWidth = 2; g.beginPath(); g.arc(110, 208, 14, 0, TAU); g.stroke(); g.setLineDash([]); }); fade(g, on(1.4), () => { ball(g, 110, 326, 22, PT); ball(g, 110, 290, 15, GOLD); });
            bar(160, 226, 110, 'rgba(159,179,164,.8)', on(1.1)); bar(160, 306, 220, C.gold, on(1.5));
            [0, 1, 2, 3].forEach(i => { const y = 332 - i * 50; fade(g, on(3 + i * .12), () => line(g, 550, y, 600, y, C.ink, 3)); bar(620, y, 250 * Math.exp(-i), C.blue, on(4 + i * .1)); });
          }),
        { k: 'def', term: 'Partition function $q$', text: '$q=\\displaystyle\\sum_i g_i\\,e^{-E_i/kT}$, where $g_i$ states share the energy $E_i$. Roughly: **how many states a molecule can reach** at this temperature. Cold: $q\\to1$.',
          n: N('Its name is the partition function, and you can think of it as the number of states within reach.', 'If several states share one energy, count them all: that\'s the g.', 'In the cold q is one, just the ground state.') },
        { k: 'calc', h: 'Two levels', q: 'A molecule has a ground state and one state $2.0\\,\\text{kJ mol}^{-1}$ above it. At $300\\,\\text{K}$, what is $q$, and what share sits above? And if it gets very hot?',
          qn: 'A molecule has a ground state, and one state two kilojoules per mole above it. At three hundred kelvin, what is q, and what share of the molecules sits above? And what if it gets very hot?',
          fig: [{ t: 'line', x1: 590, y1: 400, x2: 910, y2: 400, col: 'ink', w: 4 }, { t: 'line', x1: 590, y1: 240, x2: 910, y2: 240, col: 'ink', w: 4 }, { t: 'arrow', x1: 575, y1: 396, x2: 575, y2: 246, col: 'dim', w: 2.4 }, T(750, 430, 'ground state', null, 'dim', 18, 'c'), T(750, 268, '$2.0\\,\\text{kJ mol}^{-1}$', null, 'dim', 19, 'c'), ...Array.from({ length: 14 }, (_, i) => S({ t: 'circle', x: 620 + i % 7 * 43, y: 384 - Math.floor(i / 7) * 32, r: 12, col: 'gold', fill: 'rgba(232,189,98,.6)' }, 2)), ...Array.from({ length: 6 }, (_, i) => S({ t: 'circle', x: 642 + i * 43, y: 224, r: 12, col: 'blue', fill: 'rgba(140,200,255,.6)' }, 2)), S(T(750, 184, 'at $300\\,\\text{K}$: $6$ of $20$', null, 'blue', 20, 'c'), 2)],
          steps: [
            { s: '$RT=8.314\\times300=2.49\\,\\text{kJ mol}^{-1}$', why: 'per mole, use $RT$ for $kT$', n: 'The energy is per mole, so compare it with R T: two point four nine kilojoules per mole.' },
            { s: '$q=1+e^{-2.0/2.49}=1+0.45=1.45$', why: 'weights $1$ and $0.45$', n: 'The ground state has weight one. The upper one has e to the minus zero point eight, which is zero point four five. So q is one point four five.' },
            { s: 'Above: $\\dfrac{0.45}{1.45}=0.31$', why: 'weight over the sum', n: 'Weight over sum: thirty one percent sit above. That\'s six out of twenty.' },
            { s: 'Very hot: $q\\to2$, share $\\to\\frac12$', why: 'never more than half', n: 'Very hot, both weights become one, q becomes two, and half sit above. Heat alone never puts more in the upper state than in the lower one.' } ] },
        { k: 'q', q: 'Above a single ground state lies a level made of **three** states. At very high temperature, what share of the molecules is in the ground state?', qn: 'Above a single ground state lies a level made of three states. At very high temperature, what share of the molecules is left in the ground state?',
          o: ['none', '$\\frac14$', '$\\frac13$', '$\\frac12$'], c: 1, a: '$\\frac14$',
          fig: [{ t: 'line', x1: 700, y1: 380, x2: 800, y2: 380, col: 'gold', w: 5 }, ...[0, 1, 2].map(i => ({ t: 'line', x1: 580 + i * 120, y1: 240, x2: 680 + i * 120, y2: 240, col: 'blue', w: 5 })), T(750, 414, '$g=1$', null, 'gold', 21, 'c'), T(750, 206, '$g=3$', null, 'blue', 21, 'c')],
          w: ['Hot: every state has weight $1$, so $q=1+3=4$', '$\\frac12$ counts levels and forgets $g$', 'None: no amount of heat empties the lowest state'],
          an: 'A quarter. When it\'s hot, all four states weigh the same, so q is four. A half counts levels and forgets that one of them is three states.' },
      ] },

      { t: 'Which states are open?', sub: 'Compare the step with kT', s: [
        fx('Turning and shaking, to scale',
          N('So always ask: how big is the step, compared with k T?', 'At room temperature k T is two hundred and seven wavenumbers, this band.', 'These are the turning levels of carbon monoxide: many fit in, and q is a hundred and seven.', 'And here\'s the vibration of nitrogen: one step, eleven times k T.', 'About one molecule in ninety thousand gets up there.', 'That vibration is frozen.'),
          [T(132, 474, '$kT=207\\,\\text{cm}^{-1}$', 1, 'lime', 20, 'c'), T(390, 516, 'CO turning: $q=107$', 2, 'gold', 21, 'c'), T(740, 516, '$\\text{N}_2$ shaking: $q=1.00001$', 3, 'blue', 21, 'c'), T(758, 286, '$2359\\,\\text{cm}^{-1}$', 3.3, 'blue', 21), T(758, 322, '$=11\\,kT$', 3.3, 'blue', 21), T(600, 158, 'frozen', 5, 'rose', 24, 'r')],
          (g, q) => {
            const { t, on, C, line } = q, y0 = 492, u = .1455, kT = 207.2 * u;
            fade(g, on(1), () => { g.fillStyle = 'rgba(228,238,178,.2)'; g.fillRect(230, y0 - kT, 680, kT); line(g, 230, y0 - kT, 910, y0 - kT, C.lime, 1.6, [6, 6]); q.arrow(g, 214, y0, 214, y0 - kT, C.lime, 3); });
            for (let J = 0; J < 34; J++) { const y = y0 - 1.93 * J * (J + 1) * u; if (y > 158) fade(g, on(2 + J * .02), () => line(g, 290, y, 490, y, C.gold, J < 9 ? 1.5 : 2.2)); }
            fade(g, on(2), () => { const s = t * 2.2, c = Math.cos(s), n = Math.sin(s) * .5; ball(g, 390 + 14 * c, 130 + 14 * n, 14, OX); ball(g, 390 - 14 * c, 130 - 14 * n, 13, CC, '#c8d4cc'); });
            fade(g, on(3), () => { line(g, 640, y0, 840, y0, C.blue, 4); line(g, 640, y0 - 2359 * u, 840, y0 - 2359 * u, C.blue, 4); q.arrow(g, 740, y0 - 4, 740, y0 - 2359 * u + 5, C.blue, 3); });
            fade(g, on(3.6), () => { for (let i = 0; i < 9; i++) ball(g, 656 + i * 21, y0 - 12 - 6 * Math.abs(Math.sin(t * 1.6 + i * 1.7)), 8, '#8cc8ff'); });
          }),
        fx('A thermometer made of light',
          N('Where do the turning molecules sit?', 'A level J has two J plus one states, but higher ones are harder to reach.', 'Between the two there\'s a hump, at J equals seven at room temperature.', 'Cool the gas to fifty kelvin, and the hump slides down to three.', 'Each level gives its own line in the spectrum, so astronomers can take the temperature of a cloud they\'ll never visit.'),
          [T(520, 506, 'level $J$ of carbon monoxide', 0, 'dim', 19, 'c'), T(118, 116, 'share of the molecules', 0, 'dim', 19)],
          (g, q) => {
            const { on, C, line } = q, k = on(3, 2.6) * (1 - on(4.3, 2.6)), K = mix(298, 50, k), s = SH(K), x0 = 118, y0 = 462, w = 31, H = 1500; line(g, x0 - 6, y0, 912, y0, C.axis, 2); let m = 0; s.forEach((v, i) => { if (v > s[m]) m = i; });
            for (let J = 0; J < 25; J++) { const e = on(.3 + J * .05), h = s[J] * H * e; g.fillStyle = J === m && q.at(2) > 0 ? C.lime : C.gold; g.globalAlpha = .9; g.fillRect(x0 + J * w + 4, y0 - h, w - 8, h); g.globalAlpha = 1; if (J % 2 === 1 || J === 0) q.say(String(J), x0 + (J + .5) * w, y0 + 18, C.dim, 17); }
            fade(g, on(1), () => { q.K.label(g, Math.round(K) + ' K', 780, 190, K < 170 ? C.blue : C.rose, 46, 'center', '600'); });
            fade(g, on(2), () => q.say('J = ' + m, x0 + (m + .5) * w, y0 - s[m] * H - 20, C.lime, 23));
          }),
        { k: 'q', q: 'Nitrogen gas stores $\\frac52R$ of heat per kelvin and mole at room temperature. Moving and turning make $\\frac52$; shaking would add one more $R$. Why is it missing?', qn: 'At room temperature nitrogen has a heat capacity of five halves R. Moving gives three halves and turning gives one. Shaking would add another R. Why is it missing?',
          o: ['The bond is too stiff: one step costs $11\\,kT$', 'Nitrogen molecules are too light to shake', 'A gas loses its vibrations in collisions', 'Shaking cancels: the atoms move in opposite ways'], c: 0, a: 'One step costs $11\\,kT$: frozen',
          w: ['A way of moving stores its share only if its steps are small against $kT$', 'At $1000$ degrees $kT$ is four times larger, and the missing $R$ starts to show', 'Light atoms and a stiff bond make the step **large**; collisions feed vibrations, they do not remove them'],
          an: 'One step costs eleven k T, so almost nobody can pay. At a thousand degrees the missing part starts to show. For decades nobody knew why: it was quantum physics knocking.' },
      ] },

      { t: 'From the count to the flask', sub: 'Disorder, balance and speed', s: [
        fx('Disorder that stays at zero',
          N('Now let\'s cash it in.', 'Entropy per mole is R times the log of the number of ways per molecule; it\'s the formula on Boltzmann\'s grave.', 'Here\'s a crystal of carbon monoxide at absolute zero, which should have one arrangement and no entropy.', 'But its two ends are so alike that each molecule freezes in either way round.', 'Two ways each gives R log two: five point eight.', 'The measured value is four point six, because some did manage to turn.'),
          [T(740, 180, '$S=R\\ln W$', 1, 'lime', 31, 'c'), T(740, 262, '$W=1:\\;S=0$', 2, 'dim', 24, 'c'), T(740, 340, '$W=2:\\;R\\ln2=5.8$', 4, 'gold', 26, 'c'), T(740, 380, '$\\text{J K}^{-1}\\,\\text{mol}^{-1}$', 4, 'dim', 20, 'c'), T(740, 446, 'measured: $4.6$', 5, 'rose', 24, 'c')],
          (g, q) => { const { on } = q; for (let i = 0; i < 40; i++) { const c = i % 8, r = Math.floor(i / 8), x = 104 + c * 58, y = 168 + r * 76, a = FLIP[i] ? PI * on(3 + (i % 11) * .06, 1) : 0, b = -.9 + a, dx = 15 * Math.cos(b), dy = 15 * Math.sin(b); fade(g, on(1.5 + i * .012), () => { ball(g, x - dx, y - dy, 15, CC, '#c8d4cc'); ball(g, x + dx, y + dy, 16, OX); }); } }),
        fx('How far does it go?',
          N('Next, a balance.', 'Mix hydrogen and its heavy twin, deuterium, hot enough for the atoms to swap.', 'Every new molecule is two tosses of a coin.', 'Two H come up a quarter of the time, two D a quarter, and one of each a half, because there are two ways to do that.', 'So K is a half squared, over a quarter times a quarter: four.', 'The measured value at high temperature is close to four.'),
          [T(225, 500, '$\\text{H}_2+\\text{D}_2\\rightleftharpoons2\\,\\text{HD}$', 1, 'ink', 24, 'c'), T(690, 440, '$K=\\dfrac{(1/2)^2}{1/4\\times1/4}=4$', 4, 'lime', 28, 'c'), T(690, 128, 'second atom', 2, 'dim', 19, 'c'), T(490, 262, 'first atom', 2, 'dim', 18, 'c')],
          (g, q) => {
            const { t, on, C } = q, A = (x, y, d) => { ball(g, x, y, 17, d ? '#8cc8ff' : GOLD); q.say(d ? 'D' : 'H', x, y + 1, '#10231c', 19); };
            // eight molecules, sixteen atoms: first all H2 and D2, then two H2, two D2 and four HD
            const P0 = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], P1 = [0, 9, 6, 11, 4, 5, 14, 7, 8, 1, 10, 3, 12, 13, 2, 15], pos = s => { const m = s >> 1, side = s % 2 ? 1 : -1, c = m % 4, r = m >> 2, an = t * .7 + m * 1.3; return [92 + c * 92 + 17 * side * Math.cos(an), 210 + r * 150 + 17 * side * Math.sin(an)]; };
            fade(g, on(.8), () => { g.strokeStyle = C.dim; g.lineWidth = 2.4; g.strokeRect(36, 140, 386, 300); });
            for (let i = 0; i < 16; i++) { const e = on(1.5 + (i % 8) * .05, 1.8), a = pos(P0[i]), b = pos(P1[i]); fade(g, on(.8 + i * .02), () => A(mix(a[0], b[0], e), mix(a[1], b[1], e), i > 7)); }
            [0, 1].forEach(r => [0, 1].forEach(c => { const x = 560 + c * 134, y = 158 + r * 104, k = 3 + (r === c ? r * .25 : .5); fade(g, on(2), () => { g.strokeStyle = 'rgba(228,238,178,.4)'; g.lineWidth = 2; g.strokeRect(x, y, 126, 96); A(x + 46, y + 38, r); A(x + 80, y + 38, c); }); fade(g, on(k), () => { q.say('¼', x + 63, y + 76, r === c ? C.ink : C.lime, 21); if (r !== c) { g.strokeStyle = C.lime; g.lineWidth = 4; g.strokeRect(x, y, 126, 96); } }); }));
          }),
        { k: 'calc', h: 'How high is the hill?', q: 'At $298\\,\\text{K}$ a medicine falls apart with a half-life of $1$ hour. Eyring: $k=\\dfrac{kT}{h}\\,e^{-\\Delta G^\\ddagger/RT}$ with $\\dfrac{kT}h=6.2\\times10^{12}\\,\\text{s}^{-1}$. How high is the hill? And how much higher for a shelf life $100$ times longer?',
          qn: 'And now speed. At room temperature a medicine falls apart with a half-life of one hour. Eyring\'s formula for the rate is on the board. How high is the hill? And how much higher to last a hundred times longer?',
          fig: [{ t: 'path', pts: Array.from({ length: 61 }, (_, i) => [580 + i * 5.5, 420 - HILL(cl((i / 60 - .1) / .8), 200, -40)]), col: 'rose', w: 4 }, { t: 'arrow', x1: 600, y1: 418, x2: 600, y2: 224, col: 'gold', w: 2.6 }, { t: 'line', x1: 592, y1: 220, x2: 745, y2: 220, col: 'dim', dash: [5, 6], w: 1.8 }, T(612, 252, '$\\Delta G^\\ddagger$', null, 'gold', 23), { t: 'mover', x: '606+264*(0.15-0.12*cos(1.7*t))', y: '411-220*sin(pi*(0.15-0.12*cos(1.7*t)))^2+120*(0.15-0.12*cos(1.7*t))^2-80*(0.15-0.12*cos(1.7*t))^3', r: 9 }, S(T(745, 190, '$94\\,\\text{kJ mol}^{-1}$', null, 'lime', 23, 'c'), 2)],
          steps: [
            { s: '$k=\\dfrac{\\ln2}{3600\\,\\text{s}}=1.93\\times10^{-4}\\,\\text{s}^{-1}$', why: 'half-life into a rate', n: 'Turn the half-life into a rate: log two over three thousand six hundred seconds.' },
            { s: '$\\Delta G^\\ddagger=RT\\,\\ln\\dfrac{6.2\\times10^{12}}{1.93\\times10^{-4}}$', why: 'take logs on both sides', n: 'Take logs, and the hill is R T times the log of the one rate over the other.' },
            { s: '$=2.48\\times38.0=94\\,\\text{kJ mol}^{-1}$', why: '$RT=2.48$ at $298\\,\\text{K}$', n: 'The log is thirty eight, so the hill is ninety four kilojoules per mole. Remember it: about ninety five means an hour at room temperature.' },
            { s: '$+RT\\ln100=+11.4$, so about $106$', why: '$5.7$ for every factor of ten', n: 'A hundred times slower adds R T log one hundred: only eleven point four. So a hill of one hundred and six gives four days instead of an hour.' } ] },
        { k: 'tip', h: 'Write this comparison first', p: 'Any question about levels starts with $\\Delta E/kT$. Much larger than $1$: frozen, $q=1$. Much smaller: many states, $q\\approx kT/\\Delta E$ or so. At room temperature $kT$ is $207\\,\\text{cm}^{-1}$, or $2.5\\,\\text{kJ mol}^{-1}$.',
          n: 'Exam tip: with energy levels, always write the step over k T first. Much larger than one is frozen, much smaller is many states.' },
        { k: 'xq', ctx: 'Carbon monoxide sits on a metal as Langmuir describes, with $K=0.25$ per kPa. On a second metal, the hill for its reaction is $50\\,\\text{kJ mol}^{-1}$ lower. ($T=500\\,\\text{K}$, $R=8.314\\,\\text{J K}^{-1}\\,\\text{mol}^{-1}$)',
          ctxn: 'Carbon monoxide sits on a metal as Langmuir describes, with K zero point two five per kilopascal. On a second metal, the hill for its reaction is fifty kilojoules per mole lower.',
          parts: [
            { q: 'Find the share of places taken at $12\\,\\text{kPa}$.', qn: 'Find the share of places taken at twelve kilopascals.', m: 2, a: ['M1 $Kp=0.25\\times12=3$', 'A1 $\\theta=\\dfrac{3}{1+3}=0.75$'], an: 'K p is three, so theta is three quarters: zero point seven five.' },
            { q: 'At what pressure is half taken? If you double that pressure, what is $\\theta$, and why does it not double?', qn: 'At what pressure is half taken? If you double it, what is theta, and why doesn\'t it double?', m: 3, a: ['B1 $p=\\dfrac1K=4\\,\\text{kPa}$', 'A1 At $8\\,\\text{kPa}$: $\\theta=\\dfrac23$', 'B1 Fewer places are free, so fewer of the arriving molecules can stick'], w: 'The reason must mention free places.', an: 'Half is at one over K, four kilopascals. At eight, theta is two thirds. It doesn\'t double because fewer places are free for newcomers.' },
            { q: 'How many times faster is the reaction on the second metal? What happens to the equilibrium?', qn: 'How many times faster is the second metal, and what happens to the equilibrium?', m: 3, a: ['M1 $e^{50\\,000/(8.314\\times500)}=e^{12.0}$', 'A1 about $1.7\\times10^{5}$ times', 'B1 Nothing: forward and back speed up equally'], an: 'E to the twelve, about one hundred and seventy thousand times. And the equilibrium stays put: both directions speed up equally.' } ] },
        { k: 'sum', p: ['Surface over volume is $\\frac6a$: small grains are mostly outside', '$\\theta=\\dfrac{Kp}{1+Kp}$, half full at $p=\\frac1K$', 'A catalyst changes the time, never the balance; not too weak, not too tight', 'Thick charge clouds keep grains apart, salt thins them', '$q=\\sum g_i\\,e^{-E_i/kT}$: the states within reach', '$S=R\\ln W$; symmetry gives $K$; $95\\,\\text{kJ mol}^{-1}$ is an hour'],
          n: 'OK, let\'s put it all together. Small grains are mostly outside. On that outside, count the places. A catalyst changes the time, never the balance. Inside a molecule, count the states, weight over sum, and compare every step with k T. From that count come disorder, balance and speed. And keep the flour in the bag.' },
      ] },
    ],
  });
})();
