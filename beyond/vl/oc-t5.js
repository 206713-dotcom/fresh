// Organic Chemistry, topic 5. Making it pure and finding out what it is. Video lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: ether gold, water blue, the substance we want lime, whatever is in its way rose, answers lime.
(function () {
  const PI = Math.PI, TAU = PI * 2, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k, ease = k => { k = cl(k); return k * k * (3 - 2 * k); };
  const rnd = (i, k) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };
  const T = (x, y, s, at, col, px, al) => ({ t: 'text', x, y, s, at, col, px: px || 21, al }), S = (it, step) => { if (step != null) it.step = step; return it; };
  const L = (x1, y1, x2, y2, col, w, at, e) => ({ t: 'line', x1, y1, x2, y2, col, w, at, ...e });
  const fx = (h, n, items, d2) => ({ k: 'fx', h, n, items, d2(g, u, t, TT, K) { const at = k => t - BVLCore.uAt(this, k) * this.d; d2(g, { t, at, on: (k, d) => ease(at(k) / (d || .9)), C: K.C, K, say: (s, x, y, c, px, al) => K.label(g, s, x, y, c, px || 21, al || 'center', '600') }); } });
  const fade = (g, a, f) => { if (a <= 0) return; g.save(); g.globalAlpha *= a; f(); g.restore(); };
  const poly = (g, p, close) => { g.beginPath(); p.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); if (close) g.closePath(); };

  /* ---------- a separating funnel: the cone narrows, so equal volumes meet at y = -56 ---------- */
  const half = y => y < -120 ? 120 - (-120 - y) * 1.5 : 120 - (y + 120) * 106 / 270, MEET = -56;
  const FUN = [[-24, -190], [-24, -172], [-75, -150], [-120, -120], [-14, 150], [-14, 205], [14, 205], [14, 150], [120, -120], [75, -150], [24, -172], [24, -190]];
  function funnel(g, K, x, y, low, lowC) { const C = K.C; g.save(); g.translate(x, y); g.save(); poly(g, FUN, 1); g.clip(); g.fillStyle = 'rgba(232,189,98,.30)'; g.fillRect(-130, -124, 260, MEET + 124); g.fillStyle = lowC || 'rgba(140,200,255,.32)'; g.fillRect(-130, MEET + low * 210, 260, 400); g.restore(); K.poly(g, FUN, 1, C.ink, 3); K.line(g, -34, 168, 34, 168, C.ink, 7); g.restore(); }
  // where molecule i floats: up = 1 in the ether, 0 in the water
  const spot = (i, up, t) => { const a = mix(-112, MEET - 11, rnd(i, 1)), b = mix(MEET + 14, 92, Math.pow(rnd(i, 2), 1.5)), y = mix(b, a, up) + 3 * Math.sin(t * 1.7 + i), w = half(y) - 12; return [w * .94 * (2 * rnd(i, 3) - 1) + 3 * Math.cos(t * 1.3 + 2 * i), y]; };

  const gs = (x, c, w) => Math.exp(-(((x - c) / w) ** 2)), lor = (x, c, w) => 1 / (1 + ((x - c) / w) ** 2);
  const curve = (f, x0, x1, n, X, Y) => Array.from({ length: n + 1 }, (_, i) => { const x = mix(x0, x1, i / n); return [X(x), Y(f(x))]; });

  /* ---------- molecules as balls with letters ---------- */
  const AC = { C: ['rgba(120,140,130,.95)', 16], H: ['rgba(226,232,220,.95)', 11], O: ['rgba(222,104,88,.95)', 16] };
  const mol = (A, B, at, step, k = 1) => [...B.flatMap(([i, j, d]) => { const a = A[i], b = A[j], n = Math.hypot(b[1] - a[1], b[2] - a[2]), px = -(b[2] - a[2]) / n * 4.5, py = (b[1] - a[1]) / n * 4.5; return (d ? [-1, 1] : [0]).map(s => S(L(a[1] + s * px, a[2] + s * py, b[1] + s * px, b[2] + s * py, 'ink', 3, at, { dur: .4 }), step)); }),
    ...A.map(([e, x, y]) => S({ t: 'circle', x, y, r: AC[e][1] * k, col: '#0a1914', w: 1.5, fill: AC[e][0], at, dur: .4 }, step)), ...A.filter(a => a[0] !== 'H').map(([e, x, y]) => S({ t: 'text', x, y, s: e, col: e === 'C' ? '#ffffff' : '#ffffff', px: 17, al: 'c', at }, step))];
  // butanedioic acid, and ethyl ethanoate
  const amber = (x, y, at, step) => mol([['O', x - 158, y - 46], ['C', x - 110, y], ['O', x - 145, y + 48], ['H', x - 172, y + 66], ['C', x - 38, y], ['H', x - 38, y - 42], ['H', x - 38, y + 42], ['C', x + 38, y], ['H', x + 38, y - 42], ['H', x + 38, y + 42], ['C', x + 110, y], ['O', x + 158, y - 46], ['O', x + 145, y + 48], ['H', x + 172, y + 66]],
    [[1, 0, 1], [1, 2], [2, 3], [1, 4], [4, 5], [4, 6], [4, 7], [7, 8], [7, 9], [7, 10], [10, 11, 1], [10, 12], [12, 13]], at, step);

  /* ---------- NMR: lines at ppm, drawn the usual way, larger numbers on the left ---------- */
  const nX = p => 880 - 176 * p, J60 = 7 / 60;
  const ETH = p => { const w = .018; let y = 0;[1, 3, 3, 1].forEach((a, i) => { y += .25 * a * lor(p, 3.7 + (i - 1.5) * J60, w); });[1, 2, 1].forEach((a, i) => { y += .75 * a * lor(p, 1.2 + (i - 1) * J60, w); }); return y + lor(p, 2.6, w); };

  const ARC = (r, n) => Array.from({ length: n + 1 }, (_, i) => { const a = i / n * PI / 2; return [330 + r * Math.sin(a), 450 - r * (1 - Math.cos(a))]; });
  const stick = (x, h, c, at, lab) => [L(x, 420, x, 420 - h, c, 9, at), T(x, 446, lab, at, 'dim', 17, 'c')];

  BVL.add('oc-t5', {
    title: 'Making it pure, and finding out what it is',
    intro: 'A brown sludge comes out of a flask. First you get one white powder out of it, with a funnel, a column and a beaker of hot water. Then you work out how its fourteen atoms are joined, and nobody has ever seen one.',
    chapters: [
      { t: 'Fourteen atoms nobody can see', sub: 'From brown sludge to a name', s: [
        fx('What comes out of the flask',
          "This is what a chemist gets on a good day. Brown sludge. Somewhere in it is the thing they wanted. First, get it out: one substance, and nothing else. Here it's a white powder. Second, say what it is. No light can show you one molecule of it. Yet by the end of this lesson you'll know how all fourteen of its atoms are joined.",
          [T(190, 480, 'brown sludge', 1, 'rose', 23, 'c'), T(480, 480, 'one substance', 3, 'lime', 23, 'c'), T(780, 480, '14 atoms, but how?', 7, 'gold', 23, 'c'), T(335, 255, 'make it pure', 3, 'dim', 19, 'c'), T(622, 255, 'find out', 5, 'dim', 19, 'c')],
          (g, q) => {
            const { C, K, at, on } = q; g.save(); g.translate(190, 320); const F = [[-20, -170], [-20, -80], [-105, 95], [-90, 120], [90, 120], [105, 95], [20, -80], [20, -170]]; fade(g, on(1), () => { g.save(); poly(g, F, 1); g.clip(); g.fillStyle = '#6b4526'; g.fillRect(-120, 10 + 3 * Math.sin(q.t * 1.5), 240, 130); for (let i = 0; i < 9; i++) { const k = (q.t * .25 + rnd(i, 1)) % 1; g.globalAlpha = .8 * (1 - k); g.fillStyle = '#9a6a3e'; g.beginPath(); g.arc(-75 + 150 * rnd(i, 2), 110 - 95 * k, 4 + 5 * rnd(i, 3), 0, TAU); g.fill(); g.globalAlpha = 1; } g.restore(); }); K.poly(g, F, 1, C.ink, 3); g.restore();
            fade(g, on(3), () => K.arrow(g, 290, 290, 385, 290, C.dim, 3.5, on(3), 15));
            fade(g, on(4), () => { g.fillStyle = '#f4f6ee'; g.beginPath(); g.moveTo(395, 430); g.quadraticCurveTo(445, 412, 478, 348); g.quadraticCurveTo(518, 412, 568, 430); g.closePath(); g.fill(); for (let i = 0; i < 46; i++) { g.fillStyle = i % 2 ? '#c4cebf' : '#ffffff'; const k = rnd(i, 5), x = (rnd(i, 4) * 2 - 1) * mix(8, 76, k); g.fillRect(480 + x, 364 + 62 * k, 4, 4); } K.line(g, 375, 433, 588, 433, C.ink, 3); });
            fade(g, on(5), () => K.arrow(g, 575, 290, 670, 290, C.dim, 3.5, on(5), 15));
            fade(g, on(6), () => { for (let i = 0; i < 14; i++) { const k = ease((at(7) - i * .08) / 1.2), a = i / 14 * TAU + q.t * .25, r = 72 + 24 * Math.sin(3 * i + q.t); const c = i < 4 ? '#78908a' : i < 8 ? '#de6858' : '#e2e8dc'; K.dot(g, 780 + r * Math.cos(a) * mix(.3, 1.15, k), 330 + r * Math.sin(a) * mix(.3, 1, k), i < 8 ? 14 : 9, c); } q.say('?', 780, 332, C.gold, 60); });
          }),
        { k: 'pts', h: 'By the end of this lesson you can', p: ['Move a substance from one liquid to another, and back', 'Say whether a column has separated two things', 'Crystallise, and lose as little as possible', 'Work out a structure from a mass, a band and a few peaks'], at: [0, 1, 1.5, 2],
          n: 'To separate two things, you find one way in which they differ. That is the whole craft: a funnel, a column, a crystal. Then come three machines, and each gives one clue.' },
      ] },

      { t: 'Two liquids that will not mix', sub: 'The funnel', s: [
        fx('Everybody picks a side',
          "Water below, ether on top. They don't mix. Put twenty molecules into the water. Now shake it, and let it settle. This substance likes ether, so sixteen have moved up, and four stayed. They keep crossing, both ways, but the numbers hold. Sixteen to four, in equal volumes. That ratio is the partition coefficient, K. Here it's four.",
          [T(468, 212, 'ether', 0, 'gold', 23), T(468, 330, 'water', 0, 'blue', 23), T(585, 212, '16', 4, 'lime', 28), T(585, 330, '4', 4, 'lime', 28), T(770, 250, '$K=\\dfrac{c_{\\text{ether}}}{c_{\\text{water}}}$', 7, 'ink', 27, 'c'), T(770, 345, '$K=\\dfrac{16}{4}=4$', 8, 'lime', 27, 'c')],
          (g, q) => {
            const { K, at, on } = q, X = 290, Y = 310, a = at(3), sh = a > 0 && a < 2 ? Math.sin(a * 16) * 12 * Math.sin(a / 2 * PI) : 0; g.save(); g.translate(sh, 0); funnel(g, K, X, Y, 0);
            fade(g, on(2), () => { for (let i = 0; i < 20; i++) { let up = a < 0 ? 0 : i < 16 ? ease((a - .5 - rnd(i, 6) * 1.2) / 1) : 0; if (a > 0 && a < 2) up = cl(up + .5 * Math.sin(a * 5 + i) * Math.sin(a / 2 * PI)); const b = at(5); if (b > 0) { const sw = .5 - .5 * Math.cos(b * .9), n = Math.floor(b * .9 / TAU) % 4; if (i === n) up = 1 - sw; if (i === 16 + n) up = sw; } const p = spot(i, up, q.t); K.dot(g, X + p[0], Y + p[1], 7, K.C.lime); } }); g.restore();
          }),
        { k: 'calc', h: 'Once with a lot, or three times with a little?', q: '$5.0\\,\\text{g}$ are dissolved in $100\\,\\text{ml}$ of water, with $K=4$. You have $150\\,\\text{ml}$ of ether. Use it all at once, or in three lots of $50\\,\\text{ml}$?',
          qn: 'Five grams are dissolved in a hundred millilitres of water, and K is four. You have a hundred and fifty millilitres of ether. Use it all at once, or in three lots of fifty?',
          fig: [S(T(750, 130, 'still in the water', null, 'dim', 19, 'c'), 1), S({ t: 'chart', x: 610, y: 180, w: 290, h: 240, vals: [14.3, 3.7], labels: ['once', 'three times'], cols: ['rose', 'lime'], unit: '%', max: 16, px: 19 }, 2)],
          steps: [
            { s: 'Left in water: $\\dfrac{1}{1+K\\,V_o/V_w}$', why: 'one part stays for every $K V_o/V_w$ that leave', n: 'For every part that stays, K times the ratio of volumes goes over. So the share left behind is one over one plus that.' },
            { s: 'Once: $\\dfrac{1}{1+4\\times1.5}=\\dfrac17=14.3\\%$', why: '$0.71\\,\\text{g}$ lost', n: 'All at once: one over seven. Fourteen percent stays behind, and goes down the sink.' },
            { s: 'Three times: $\\left(\\dfrac{1}{1+4\\times0.5}\\right)^3=\\dfrac1{27}=3.7\\%$', why: 'each fresh lot leaves a third', n: 'In three lots, each leaves a third. A third of a third of a third is one in twenty seven. Under four percent.' },
            { s: 'Same ether, a quarter of the loss', why: 'rinse a shirt the same way', n: "The same ether, and about a quarter of the loss. It's how you rinse a shirt, too." } ] },
        { k: 'q', q: 'A substance with $K=3$ is in $100\\,\\text{ml}$ of water. You extract it twice, each time with $50\\,\\text{ml}$ of ether. How much is still in the water?',
          qn: 'K is three. You have a hundred millilitres of water, and extract twice, with fifty millilitres of ether each time. How much is still in the water?',
          o: ['$6\\%$', '$16\\%$', '$25\\%$', '$40\\%$'], c: 1, a: '$\\left(\\dfrac{1}{1+3\\times0.5}\\right)^2=\\dfrac{1}{6.25}=16\\%$',
          w: ['Each lot leaves $\\dfrac1{2.5}=40\\%$, and $40\\%$ of $40\\%$ is $16\\%$', 'A uses $V_o/V_w=1$ each time', 'C is one extraction with all $100\\,\\text{ml}$', 'D stops after the first lot'],
          an: 'Sixteen percent. Each lot leaves forty percent, and forty percent of forty is sixteen. Twenty five is what one big extraction leaves, and forty is after the first lot only.' },
        fx('A substance with a switch',
          "Now a better trick. Two things sit in the ether: benzoic acid, and an oil. Add sodium hydroxide. The acid gives up a proton and becomes an ion, and ions love water. Down it goes. The oil can't do that, so it stays. Run off the water. Add acid, and the ions get their proton back. Now they can't stand water, and out falls a white solid.",
          [T(424, 212, 'oil', 1, 'rose', 21), { ...T(424, 180, 'benzoic acid', 1, 'lime', 21), until: 3 }, T(424, 300, '$\\mathrm{C_6H_5COO^-}$', 3, 'lime', 23), T(424, 332, 'an ion', 3, 'dim', 18), T(720, 130, 'the water, by itself', 6, 'blue', 20, 'c'), T(720, 482, '$\\mathrm{C_6H_5COOH}$, solid', 8, 'lime', 22, 'c')],
          (g, q) => {
            const { C, K, at, on } = q, X = 280, Y = 310, dr = ease(at(6) / 2); funnel(g, K, X, Y, dr); for (let i = 0; i < 22; i++) { const oil = i % 2, dn = oil ? 0 : ease((at(3) - .2 - rnd(i, 7)) / 1.1), p = spot(i, 1 - dn, q.t); if (oil || dr < .05) K.dot(g, X + p[0], Y + p[1], 7, oil ? C.rose : C.lime); }
            fade(g, on(5.8, .5), () => { const B = [[620, 190], [620, 445], [820, 445], [820, 190]], top = 435 - 175 * dr; g.fillStyle = 'rgba(140,200,255,.32)'; g.fillRect(622, top, 196, 443 - top); K.poly(g, B, 1, C.ink, 3); if (dr > .05) for (let i = 0; i < 11; i++) { const k = ease((at(7.4) - .15 * i) / 1.3), x = 640 + 160 * rnd(i, 1) + 3 * Math.cos(q.t + i), y = top + 20 + (415 - top) * rnd(i, 2) * .9, x2 = 650 + i * 14, y2 = 434 - (i % 3) * 9; fade(g, cl(dr * 2 - .6), () => { const c = k > .5 ? '#ffffff' : C.lime; if (k > .5) { g.fillStyle = c; g.fillRect(mix(x, x2, k) - 8, mix(y, y2, k) - 7, 16, 13); } else K.dot(g, mix(x, x2, k), mix(y, y2, k), 7, c); }); } });
          }),
      ] },

      { t: 'A race down a column', sub: 'Chromatography', s: [
        fx('Who sticks, who runs',
          "Some mixtures have no switch. Then you let them race. Pack a tube with powder, put the mixture on top, and let liquid flow through. Blue sticks to the powder now and then. Rose sticks more, so it falls behind. A detector at the bottom writes a peak as each one comes out. Mikhail Tsvet did this in nineteen hundred and three, with chalk and the green of leaves.",
          [T(210, 490, 'detector', 5, 'dim', 18), T(310, 130, 'signal', 5, 'dim', 19), T(905, 492, 'time', 5, 'dim', 19, 'r')],
          (g, q) => {
            const { C, K, at, on } = q, u = Math.max(0, at(2.5)), t1 = 11, t2 = 15, X = s => 320 + 30 * s, f = s => 250 * (gs(s, t1, .75) + gs(s, t2, 1)); g.fillStyle = 'rgba(228,238,178,.10)'; g.fillRect(120, 125, 70, 350); for (let i = 0; i < 150; i++) { g.fillStyle = 'rgba(228,238,178,.20)'; g.beginPath(); g.arc(125 + 60 * rnd(i, 1), 130 + 340 * rnd(i, 2), 3, 0, TAU); g.fill(); }
            fade(g, on(2), () => [[t2, 'rgba(246,165,138,.85)', 1], [t1, 'rgba(140,200,255,.85)', .75]].forEach(([tt, c, w]) => { const y = 135 + 340 * u / tt, h = 9 + 16 * w * Math.sqrt(cl(u / tt)); if (y < 475 + h) { g.save(); g.beginPath(); g.rect(120, 125, 70, 350); g.clip(); g.fillStyle = c; g.fillRect(120, y - h, 70, 2 * h); g.restore(); } }));
            K.line(g, 120, 115, 120, 475, C.ink, 3); K.line(g, 190, 115, 190, 475, C.ink, 3); K.line(g, 108, 475, 202, 475, C.gold, 6);
            K.arrow(g, 300, 460, 900, 460, C.axis, 2, 1, 10); K.arrow(g, 300, 460, 300, 150, C.axis, 2, 1, 10); const e = Math.min(u, 18.6); if (e > .1) { K.poly(g, curve(f, 0, e, 220, X, y => 452 - y), 1, C.gold2, 4); K.dot(g, X(e), 452 - f(e), 7, C.gold2); } if (u > t1 + 1) q.say('blue', X(t1), 180, C.blue); if (u > t2 + 1) q.say('rose', X(t2), 180, C.rose);
          }),
        fx('Are they apart?',
          "Did it work? Look at how far apart the peaks are, and how wide. Twice the distance, divided by the two widths added. That's the resolution, R. At one, the feet still overlap. At one and a half, they come down to the base line between them, so you can catch each one in its own flask. Anything more is luxury.",
          [T(480, 150, '$R=\\dfrac{2\\,\\Delta t}{w_1+w_2}$', 3, 'ink', 27, 'c'), T(905, 490, 'time', 0, 'dim', 19, 'r')],
          (g, q) => {
            const { C, K, at } = q, s = 52, R = mix(mix(.6, 1, ease(at(4) / 1.2)), 1.5, ease(at(5) / 1.4)) + .8 * ease(at(6) / 1.4), d = R * 4 * s / 2, f = (x, c) => 190 * Math.exp(-((x - c) ** 2) / (2 * s * s)), a = 480 - d, b = 480 + d; K.arrow(g, 60, 450, 900, 450, C.axis, 2, 1, 10);
            const P = (F, c, w, m, h) => K.poly(g, curve(F, Math.max(60, m - h), Math.min(890, m + h), 260, x => x, y => 448 - y), 1, c, w); P(x => f(x, a), C.blue, 3, a, 160); P(x => f(x, b), C.rose, 3, b, 160); g.save(); g.globalAlpha = .5; P(x => f(x, a) + f(x, b), C.gold2, 5, 480, 450); g.restore();
            fade(g, q.on(1), () => { K.arrow(g, (a + b) / 2, 232, a, 232, C.ink, 2, 1, 9); K.arrow(g, (a + b) / 2, 232, b, 232, C.ink, 2, 1, 9); q.say('Δt', 480, 214, C.ink, 19); K.line(g, a - 2 * s, 466, a + 2 * s, 466, C.blue, 5); K.line(g, b - 2 * s, 478, b + 2 * s, 478, C.rose, 5); q.say('w₁', a, 496, C.blue, 20); q.say('w₂', b, 505, C.rose, 20); }); fade(g, q.on(3), () => q.say('R = ' + R.toFixed(1), 800, 150, R > 1.49 ? C.lime : C.rose, 30));
          }),
        { k: 'q', q: 'Two peaks come out at $4.0$ and $4.6$ minutes. Each is $0.20$ minutes wide at the base. Find $R$.',
          qn: 'Two peaks come out at four point nought and four point six minutes. Each is nought point two minutes wide at the base. Find the resolution.',
          o: ['$1.5$', '$3.0$', '$6.0$', '$0.33$'], c: 1, a: '$R=\\dfrac{2\\times0.6}{0.20+0.20}=3.0$: well apart',
          w: ['Twice the gap, over both widths added', 'A forgets the $2$ on top', 'C divides by only one width', 'D is upside down'],
          an: 'Three, so they are well apart. One and a half forgets the two on top. Six uses only one of the widths.' },
      ] },

      { t: 'Crystals are choosy', sub: 'Why hot water cleans', s: [
        fx('Only the right shape fits',
          "A column cleans milligrams. For a kilogram, you grow crystals. Dissolve everything hot, and let it cool. Now the molecules settle, one by one, each into a gap of exactly its own shape. A stranger comes along. It doesn't fit, it holds on badly, and it drifts off again. So the dirt stays in the liquid. Do it twice, and it beats almost any column.",
          [T(480, 515, 'the right ones settle, the strangers go back', 6, 'lime', 21, 'c')],
          (g, q) => {
            const { C, K, at } = q, u = Math.max(0, at(3)), W = 50, N = 40; g.fillStyle = 'rgba(140,200,255,.13)'; g.fillRect(60, 112, 840, 380); const sq = (x, y, r, c) => { g.save(); g.translate(x, y); g.rotate(r); g.fillStyle = c; g.beginPath(); g.moveTo(-23, -23); g.lineTo(-7, -23); g.lineTo(0, -14); g.lineTo(7, -23); g.lineTo(23, -23); g.lineTo(23, 23); g.lineTo(7, 23); g.lineTo(0, 32); g.lineTo(-7, 23); g.lineTo(-23, 23); g.closePath(); g.fill(); g.strokeStyle = '#0a1914'; g.lineWidth = 2; g.stroke(); g.restore(); };
            for (let i = 0; i < N; i++) { const r = Math.floor(i / 10), c = i % 10, X = 255 + c * W, Y = 465 - r * (W - 2), t0 = .3 + i * .42, k = ease((u - t0) / 1.1), x0 = 100 + 760 * rnd(i, 1) + 12 * Math.cos(q.t * .8 + i), y0 = 140 + 110 * rnd(i, 2) + 10 * Math.sin(q.t * .9 + 2 * i); sq(mix(x0, X, k), mix(y0, Y, k), (1 - k) * (rnd(i, 3) * 6 + q.t * .5), k > .98 ? C.lime : 'rgba(228,238,178,.75)'); }
            for (let i = 0; i < 7; i++) { const a = u * .9 + i * 1.7, dip = Math.pow(Math.max(0, Math.sin(a)), 3), lay = Math.min(4, Math.floor(u / 4.4)), yy = mix(150 + 60 * rnd(i, 5), 465 - lay * 48 - 46, u > 1 ? dip : 0); K.dot(g, 150 + i * 108 + 14 * Math.sin(q.t + i), Math.min(yy, 440), 17, C.rose); }
          }),
        { k: 'calc', h: 'How much comes back?', q: '$100\\,\\text{g}$ of water dissolve $25\\,\\text{g}$ of a substance when hot and $2.0\\,\\text{g}$ when cold. You have $10.0\\,\\text{g}$ of it, mixed with $0.5\\,\\text{g}$ of dirt that dissolves exactly as well. How much water do you take, and what do you get back?',
          qn: 'A hundred grams of water dissolve twenty five grams hot, and only two grams cold. You have ten grams, mixed with half a gram of dirt. The dirt dissolves exactly as well. How much water do you take, and what comes back?',
          fig: [{ t: 'graph', x: 620, y: 150, w: 280, h: 260, xr: [0, 100], yr: [0, 27], fns: [{ f: '2+23*(x/100)^2.4', col: 'blue' }], xt: [[100, 'hot']], yt: [[2, '2'], [25, '25']], guides: [{ x: 100, y1: 25 }, { y: 25, x1: 100 }], trace: { x: '50+50*cos(0.6*t)' } }, T(632, 122, 'grams in $100\\,\\text{g}$ of water', null, 'dim', 18), T(905, 452, 'temperature', null, 'dim', 18, 'r')],
          steps: [
            { s: 'Least hot water: $100\\times\\dfrac{10.0}{25}=40\\,\\text{g}$', why: 'just enough, no more', n: 'Take the least hot water that will do it. Ten over twenty five, times a hundred: forty grams.' },
            { s: 'Cold, $40\\,\\text{g}$ hold $0.8\\,\\text{g}$: back come $9.2\\,\\text{g}$', why: '$92\\%$', n: 'Cold, forty grams hold nought point eight of a gram. That is what you lose. Nine point two come back: ninety two percent.' },
            { s: 'Dirt: $0.5\\,\\text{g}<0.8\\,\\text{g}$, so it all stays dissolved', why: 'there is too little of it to fall out', n: 'Here is the neat part. The cold water could hold nought point eight of the dirt too, and there is only half a gram. So none of it falls out. It loses because there is so little of it.' },
            { s: 'With $100\\,\\text{g}$ of water: only $8.0\\,\\text{g}$ back', why: 'too much water keeps too much', n: 'And if you are generous with the water, and take a hundred grams? It keeps two grams, and you get only eight.' } ] },
        { k: 'tip', warn: true, h: 'Rinsing the crystals', wrong: 'Wash the crystals with hot solvent, because hot cleans better.', p: 'Hot solvent dissolves them again. Use a **little**, **ice cold**: it rinses off the dirty liquid and takes almost nothing with it.', strikeAt: 2,
          n: 'Your crystals are wet with dirty liquid, so you rinse them. With hot solvent, since hot cleans better? No. That dissolves them again, and your product runs through the filter. A little, and ice cold.' },
      ] },

      { t: 'Weigh it', sub: 'The first clue: a mass', s: [
        fx('Heavy ones bend less',
          "So now we have a white powder, and it's pure. What is it? Start by weighing single molecules. Give them a charge, shoot them into a magnet, and they bend. Light ones bend more, heavy ones less. Count who lands where. This is a molecule with one chlorine, and look, there are two kinds. Three light ones for each heavy one. That's chlorine itself: thirty five and thirty seven.",
          [T(130, 492, 'ions come in', 3, 'dim', 19, 'c'), T(505, 480, 'magnet', 3, 'blue', 20, 'c'), T(815, 500, 'bends drawn far too big', 7, 'dim', 17, 'c')],
          (g, q) => {
            const { C, K, at, on } = q; fade(g, on(3), () => { g.fillStyle = 'rgba(140,200,255,.13)'; g.fillRect(330, 190, 350, 272); K.poly(g, [[330, 190], [680, 190], [680, 462], [330, 462]], 1, 'rgba(140,200,255,.6)', 2, [7, 7]); }); K.line(g, 430, 128, 680, 128, C.gold, 6);
            const u = Math.max(0, at(3)), tot = 90 + 240 * 1.571 + 90; let nl = 0, nh = 0; for (let i = 0; i < 100; i++) { const s = (u - i * .42) * 210, hv = i % 4 === 2, r = hv ? 255 : 185, a = s - 250, arc = r * PI / 2, y1 = 450 - r; if (s < 0) continue; let x, y; if (a < 0) { x = 80 + s; y = 450; } else if (a < arc) { const b = a / r; x = 330 + r * Math.sin(b); y = 450 - r * (1 - Math.cos(b)); } else { x = 330 + r; y = y1 - (a - arc); } if (y <= 130) { hv ? nh++ : nl++; continue; } K.dot(g, x, y, hv ? 11 : 8, hv ? C.rose : C.lime); }
            fade(g, on(5), () => { K.line(g, 735, 455, 905, 455, C.axis, 2); const h = n => Math.min(n * 5.5, 300); [[775, nl, C.lime, '35'], [865, nh, C.rose, '37']].forEach(([x, n, c, s]) => { g.fillStyle = c; g.fillRect(x - 20, 455 - h(n), 40, h(n)); fade(g, on(8), () => q.say(s, x, 474, c, 20)); }); });
          }),
        { k: 'draw', h: 'Three signatures in a mass spectrum',
          n: "So isotopes sign their name. Chlorine: two peaks, two apart, three to one. Bromine: two apart as well, but almost equal. And carbon? One atom in ninety has a spare neutron. So there's a small peak just one higher, about one point one percent for each carbon. Ours stands at a hundred and eighteen, with a small brother of four point four percent. Four carbons.",
          items: [...[[80, 300], [370, 590], [660, 900]].map(([a, b]) => L(a, 420, b, 420, 'axis', 2, 0)), T(190, 490, 'chlorine, $3:1$', 1, 'lime', 21, 'c'), ...stick(140, 240, 'lime', 1, '$M$'), ...stick(240, 80, 'lime', 1, '$M+2$'), T(480, 490, 'bromine, $1:1$', 2, 'rose', 21, 'c'), ...stick(430, 240, 'rose', 2, '$M$'), ...stick(530, 233, 'rose', 2, '$M+2$'),
            T(780, 490, 'our powder', 6, 'gold', 21, 'c'), ...stick(745, 240, 'gold', 6, '118'), ...stick(805, 10.6, 'gold', 5, '119'), T(768, 180, '$4.4\\%$', 6.5, 'gold', 21), { t: 'arrow', x1: 800, y1: 200, x2: 805, y2: 396, col: 'dim', w: 2, at: 6.5 }, T(700, 128, '$4.4\\div1.1=4$', 7, 'lime', 22), T(780, 518, '4 carbons', 7, 'lime', 20, 'c')] },
        { k: 'tbl', h: 'Everybody weighs 118, nearly', rows: [['formula', 'exact mass', '$M+1$'], ['$\\mathrm{C_9H_{10}}$', '$118.0783$', '$9.9\\%$'], ['$\\mathrm{C_5H_{10}O_3}$', '$118.0630$', '$5.5\\%$'], ['$\\mathrm{C_4H_6O_4}$', '$118.0266$', '$4.4\\%$']],
          n: 'Many formulas weigh a hundred and eighteen. But only carbon twelve is a whole number exactly. Hydrogen is a touch heavy, oxygen a touch light. So every formula has its own fourth decimal. The machine says one hundred and eighteen point nought two six six. C four, H six, O four.' },
        { k: 'q', q: 'A molecule gives two peaks, at 108 and 110, nearly the same height. What does it contain?', qn: 'A molecule gives two peaks, at a hundred and eight and a hundred and ten, nearly the same height. What does it contain?',
          o: ['Two extra hydrogens, as an impurity', 'Chlorine', 'Bromine', 'Two carbon-13 atoms'], c: 2, a: 'Bromine: $^{79}\\mathrm{Br}$ and $^{81}\\mathrm{Br}$, about $1:1$ ($\\mathrm{C_2H_5Br}$)',
          w: ['Two apart and equal is bromine', 'Chlorine would be $3:1$', 'Two carbon-13 in one small molecule is very rare: a tiny peak'],
          an: "Bromine. Chlorine is two apart as well, but three to one. Before you blame dirt for a second peak, look at the heights." },
      ] },

      { t: 'Listen to its springs', sub: 'The second clue: infrared', s: [
        fx('Bonds are springs',
          "Two atoms and a bond are two balls on a spring. They swing at their own pace, and take in infrared light of just that pace. A stiffer spring is faster: a double bond beats a single one. A lighter ball is faster too, so a bond to hydrogen wins easily. We measure it in waves per centimetre.",
          [T(230, 180, '$\\mathrm{C{-}O}$', 0, 'blue', 25, 'r'), T(230, 300, '$\\mathrm{C{=}O}$', 2, 'rose', 25, 'r'), T(230, 420, '$\\mathrm{C{-}H}$', 3, 'lime', 25, 'r'), T(690, 180, '$1100\\,\\text{cm}^{-1}$', 4, 'blue', 23), T(690, 300, '$1700\\,\\text{cm}^{-1}$', 4, 'rose', 23), T(690, 420, '$3000\\,\\text{cm}^{-1}$', 4, 'lime', 23), T(480, 502, '$\\tilde\\nu\\propto\\sqrt{k/\\mu}$', 3, 'ink', 25, 'c')],
          (g, q) => {
            const { C, K, on } = q; [[180, 2.2, 1, 23, .43, 0, '#de6858', C.blue], [300, 3.4, 2, 23, .43, 2, '#de6858', C.rose], [420, 6, 1, 13, .92, 3, '#e2e8dc', C.lime]].forEach(([y, w, n, r, sh, k, c, sc]) => fade(g, on(k), () => { const a = 34 * Math.sin(w * q.t), x1 = 330 - a * (1 - sh), x2 = 570 + a * sh; for (let m = 0; m < n; m++) { const o = n > 1 ? (m ? 11 : -11) : 0; K.poly(g, Array.from({ length: 121 }, (_, i) => { const s = i / 120; return [mix(x1 + 20, x2 - r + 2, s), y + o + 10 * Math.sin(s * TAU * 9)]; }), 1, sc, n > 1 ? 3.5 : 3); } K.dot(g, x1, y, 24, '#78908a'); q.say('C', x1, y + 1, '#fff', 20); K.dot(g, x2, y, r, c); q.say(k === 3 ? 'H' : 'O', x2, y + 1, k === 3 ? '#16241e' : '#fff', k === 3 ? 15 : 20); }));
          }),
        fx('Our powder in the infrared',
          "Here is our powder. Where the curve dips, light has gone in. A deep, sharp dip at about seventeen hundred: a C double bond O. And this great wide valley, from twenty five hundred to thirty three hundred? That's an O H, held by its neighbours through hydrogen bonds, each one a little differently. The two together mean one thing. A carboxylic acid.",
          [T(700, 400, '$\\mathrm{C{=}O}$', 2, 'rose', 24), T(700, 430, 'sharp', 2, 'rose', 18), T(365, 400, '$\\mathrm{O{-}H}$, wide', 4, 'blue', 24, 'c'), T(825, 350, '$\\mathrm{-COOH}$', 6, 'lime', 28, 'c'), T(112, 118, 'light that gets through', 1, 'dim', 18), T(905, 518, 'waves per cm', 0, 'dim', 18, 'r')],
          (g, q) => {
            const { C, K, at, on } = q, X = v => 110 + (3700 - v) / 2700 * 780, F = v => .93 - .55 * Math.exp(-(((v - 2950) / 330) ** 4)) * (1 + .09 * Math.sin(v / 38)) - .8 * gs(v, 1700, 34) - .33 * gs(v, 1420, 25) - .4 * gs(v, 1310, 22) - .36 * gs(v, 1200, 26) + .01 * Math.sin(v / 17);
            K.arrow(g, 100, 470, 900, 470, C.axis, 2, 1, 10); K.arrow(g, 100, 470, 100, 130, C.axis, 2, 1, 10); [3300, 2500, 1700, 1200].forEach(v => { K.line(g, X(v), 465, X(v), 475, C.axis, 2); q.say(String(v), X(v), 492, C.dim, 18); });
            fade(g, on(4), () => { g.fillStyle = 'rgba(140,200,255,.16)'; g.fillRect(X(3300), 140, X(2500) - X(3300), 328); }); fade(g, on(2), () => { g.fillStyle = 'rgba(246,165,138,.20)'; g.fillRect(X(1745), 140, X(1655) - X(1745), 328); }); const k = ease(at(.3) / 3); if (k > 0) K.poly(g, curve(F, 3700, 3700 - 2700 * k, 400, X, y => 465 - 310 * y), 1, C.gold2, 3.5);
          }),
        { k: 'q', q: 'A $\\mathrm{C{-}H}$ bond swings at $3000\\,\\text{cm}^{-1}$. Put deuterium, twice as heavy, in place of the H. Where is the band now?', qn: 'A C H bond swings at three thousand. Swap the hydrogen for deuterium, twice as heavy. Where is the band now?',
          o: ['$1500$', '$2200$', '$3000$', '$4100$'], c: 1, a: '$3000\\sqrt{\\dfrac{12/13}{24/14}}=2200\\,\\text{cm}^{-1}$',
          w: ['$\\mu=\\dfrac{m_1m_2}{m_1+m_2}$: from $0.923$ to $1.714$', 'A forgets the square root', 'C forgets the mass matters; D has it upside down'],
          an: 'Twenty two hundred. The spring is the same, the ball is heavier, so it is slower, but only by a square root. Fifteen hundred forgets the root.' },
      ] },

      { t: 'Let the hydrogens ring', sub: 'The third clue: NMR', s: [
        fx('Ethanol, three voices',
          "Put hydrogen nuclei in a strong magnet and they ring, like bells. Electrons round them shield them a little, so each kind rings at its own note. Here's ethanol. Three groups, so three kinds. The area tells you how many: three, two and one. The C H two sits further left, because oxygen pulls its electrons away. But why is one group split into three lines, and another into four?",
          [T(880 - 176 * 3.7, 165, '$\\mathrm{CH_2}$', 3, 'blue', 24, 'c'), T(880 - 176 * 2.6, 165, '$\\mathrm{OH}$', 3, 'rose', 24, 'c'), T(880 - 176 * 1.2, 165, '$\\mathrm{CH_3}$', 3, 'lime', 24, 'c'), T(880 - 176 * 3.7, 128, 'area $2$', 4, 'blue', 19, 'c'), T(880 - 176 * 2.6, 128, 'area $1$', 4, 'rose', 19, 'c'), T(880 - 176 * 1.2, 128, 'area $3$', 4, 'lime', 19, 'c'), T(905, 518, 'shift in ppm', 2, 'dim', 18, 'r')],
          (g, q) => {
            const { C, K, at, on } = q; fade(g, 1 - on(2, .6), () => { for (let i = 0; i < 5; i++) { const x = 200 + 140 * i, a = .42 * Math.sin((2 + i * .5) * q.t); g.save(); g.translate(x, 310); K.line(g, 0, -95, 0, 95, 'rgba(159,179,164,.35)', 2, [5, 6]); g.rotate(a); K.arrow(g, 0, 78, 0, -84, C.gold, 5, 1, 18); K.dot(g, 0, 0, 24, '#e2e8dc'); K.label(g, 'H', 0, 1, '#16241e', 21, 'center', '600'); g.restore(); } });
            fade(g, on(2), () => { K.arrow(g, 70, 468, 905, 468, C.axis, 2, 1, 10); [0, 1, 2, 3, 4].forEach(p => { K.line(g, nX(p), 463, nX(p), 473, C.axis, 2); q.say(String(p), nX(p), 491, C.dim, 18); }); const k = ease((at(2) - .3) / 2.4); K.poly(g, curve(ETH, 4.5, 4.5 - 4.5 * k, 900, nX, y => 462 - 165 * y), 1, C.gold2, 3); });
            fade(g, on(6), () => { q.say('4 lines', nX(3.7), 220, C.blue, 20); q.say('3 lines', nX(1.2) + 62, 250, C.lime, 20, 'left'); });
          }),
        { k: 'draw', h: 'It hears its neighbours',
          n: "Because each hydrogen next door is a tiny magnet too, pointing up or down. Take the C H three. Next door are two hydrogens. Both up, and the field is a bit stronger. Both down, a bit weaker. One of each, no change, and that can happen in two ways. So three lines, one, two, one. With n neighbours you get n plus one lines. Three neighbours gave the C H two its four.",
          items: [
            ...[[190, [1, 1], 2], [420, [1, -1], 4], [540, [-1, 1], 4], [770, [-1, -1], 3]].flatMap(([x, d, a]) => d.map((s, i) => ({ t: 'arrow', x1: x - 20 + 40 * i, y1: 160 + 32 * s, x2: x - 20 + 40 * i, y2: 160 - 32 * s, col: s > 0 ? 'gold' : 'blue', w: 5, hs: 15, at: a }))),
            T(190, 218, 'both up', 2, 'dim', 18, 'c'), T(480, 218, 'one of each: two ways', 4, 'dim', 18, 'c'), T(770, 218, 'both down', 3, 'dim', 18, 'c'),
            L(90, 430, 870, 430, 'axis', 2, 1), L(190, 430, 190, 340, 'lime', 9, 2), L(770, 430, 770, 340, 'lime', 9, 3), L(480, 430, 480, 250, 'lime', 9, 4), ...[[190, '1', 2], [480, '2', 4], [770, '1', 3]].map(([x, s, a]) => T(x + 24, s === '2' ? 300 : 370, '$' + s + '$', a + .4, 'lime', 24)),
            T(480, 490, '$n$ neighbours $\\;\\Rightarrow\\; n+1$ lines', 6, 'gold', 26, 'c')] },
        fx('What a bigger magnet buys',
          "These are two doublets, from two different hydrogens, on a small machine. What a mess. Now turn up the magnet. The groups move apart in hertz, in step with the field. But the splitting comes from the bonds, and bonds don't care about your magnet. Seven hertz stays seven hertz. So the tangle comes apart. That's what the money is for.",
          [T(905, 505, 'hertz', 0, 'dim', 19, 'r')],
          (g, q) => {
            const { C, K, at, on } = q, M = mix(60, 400, ease(at(2) / 5)), D = .06 * M, sc = 17, a = -D / 2, b = D / 2, X = h => 480 + sc * h, f = h => [a - 3.5, a + 3.5].reduce((s, c) => s + lor(h, c, .55), 0), e = h => [b - 3.5, b + 3.5].reduce((s, c) => s + lor(h, c, .55), 0); K.arrow(g, 60, 455, 900, 455, C.axis, 2, 1, 10); const sep = on(5); fade(g, 1 - .6 * sep, () => K.poly(g, curve(h => f(h) + e(h), -24, 24, 700, X, y => 450 - 165 * y), 1, C.gold2, 4)); fade(g, sep, () => { K.poly(g, curve(f, -24, 24, 700, X, y => 450 - 165 * y), 1, C.blue, 4); K.poly(g, curve(e, -24, 24, 700, X, y => 450 - 165 * y), 1, C.rose, 4); });
            q.say(Math.round(M) + ' MHz', 800, 140, C.gold, 30); fade(g, on(4), () => [a, b].forEach((c, i) => { K.arrow(g, X(c), 245, X(c - 3.5), 245, C.ink, 2, 1, 9); K.arrow(g, X(c), 245, X(c + 3.5), 245, C.ink, 2, 1, 9); q.say('7 Hz', X(c), 222, i ? C.rose : C.blue, 21); }));
          }),
        { k: 'q', q: 'In $\\mathrm{CH_3{-}CO{-}CH_2{-}CH_3}$, into how many lines is each group split, from left to right?', qn: 'Take butanone: C H three, C O, C H two, C H three. Into how many lines is each group split, from left to right?',
          o: ['$4,\\;3,\\;4$', '$1,\\;4,\\;3$', '$3,\\;3,\\;2$', '$1,\\;3,\\;4$'], c: 1, a: '$1,\\;4,\\;3$', fig: [...mol([['C', 610, 290], ['C', 690, 290], ['O', 690, 215], ['C', 770, 290], ['C', 850, 290]], [[0, 1], [1, 2, 1], [1, 3], [3, 4]]), T(610, 330, '$\\mathrm{H_3}$', null, 'dim', 19, 'c'), T(770, 330, '$\\mathrm{H_2}$', null, 'dim', 19, 'c'), T(850, 330, '$\\mathrm{H_3}$', null, 'dim', 19, 'c')],
          w: ['The first $\\mathrm{CH_3}$ sits beside C=O: no hydrogen next door, one line', '$\\mathrm{CH_2}$ has $3$ neighbours: $4$. The last $\\mathrm{CH_3}$ has $2$: $3$', 'A counts each group\'s own hydrogens; D swaps the last two'],
          an: 'One, four, three. The first C H three sits beside a carbon with no hydrogen, so it stays one line. Four, three, four counts each group by its own hydrogens. Always count the neighbours.' },
      ] },

      { t: 'The white powder', sub: 'Three clues, one molecule', s: [
        { k: 'calc', h: 'What is it?', q: 'The powder is $\\mathrm{C_4H_6O_4}$. Infrared: a wide band from $2500$ to $3300$, and $1700\\,\\text{cm}^{-1}$. NMR: two single lines, at $12.1$ and $2.4\\,\\text{ppm}$, with areas $1:2$. Draw it.',
          qn: 'The powder is C four, H six, O four. Infrared shows a carboxylic acid. NMR shows just two single lines, at twelve point one and two point four, with areas one to two. Draw it.',
          fig: [{ t: 'arrow', x1: 590, y1: 260, x2: 915, y2: 260, col: 'axis', w: 2 }, L(630, 260, 630, 200, 'rose', 7), L(850, 260, 850, 140, 'lime', 5), T(630, 284, '12.1', null, 'dim', 18, 'c'), T(850, 284, '2.4', null, 'dim', 18, 'c'), T(742, 284, 'ppm', null, 'dim', 18, 'c'), T(630, 176, 'area $1$', null, 'rose', 19, 'c'), T(842, 124, 'area $2$', null, 'lime', 19, 'c'), ...amber(745, 395, null, 3)],
          steps: [
            { s: 'Rings and double bonds: $\\dfrac{2\\times4+2-6}{2}=2$', why: 'four hydrogens missing from $\\mathrm{C_4H_{10}}$', n: 'Count what is missing. Four carbons could hold ten hydrogens, and we have six. Two pairs are gone: two rings or double bonds.' },
            { s: 'Four O, two C=O: two $\\mathrm{-COOH}$ groups', why: 'the wide band and the $1700$', n: 'Infrared says acid. A COOH has two oxygens and one double bond. We have four oxygens and two double bonds. So there are two of them.' },
            { s: 'Areas $1:2$ of six H: $2$ H and $4$ H', why: 'areas give a ratio, not a number', n: 'Now the areas. One to two looks like one hydrogen and two, but there are six to share out. So it is two and four. Two acid hydrogens, and four of another kind.' },
            { s: '$\\mathrm{HOOC{-}CH_2{-}CH_2{-}COOH}$', why: 'four equal H: one line, no splitting', n: 'Four hydrogens on two carbons, all alike. Identical hydrogens do not split each other, so there is one line. The molecule is the same from both ends. Fourteen atoms, and you know where each one is.' } ] },
        { k: 'tip', h: 'A simple spectrum is not a small molecule', p: 'Few lines mean few **kinds** of hydrogen. Halves that are mirror images ring together. Areas give a **ratio**: use the formula to turn it into numbers.',
          n: "It's butanedioic acid, once made by heating amber. And note the trap. Two lines did not mean a tiny molecule. They meant a symmetrical one. So start from the formula, every time." },
        { k: 'tip', more: true, h: 'From one note to a picture of your knee', p: 'The note is set by the field: $f=42.58\\,\\text{MHz}$ per tesla. Make the field **different at every place**, and the note tells you **where** the hydrogen is. That is an MRI scanner.',
          n: 'Going further. The note depends on the field. In nineteen seventy one Paul Lauterbur asked: what if the field were different at every place? Then each note tells you where its hydrogen sits. That is a hospital scanner, and it listens to the water in your knee.' },
        { k: 'xq', ctx: 'A liquid that smells of nail varnish remover has a peak at $88.0524$, with $M+1$ at $4.4\\%$, and the formula $\\mathrm{C_4H_8O_2}$. Infrared: $1740\\,\\text{cm}^{-1}$, and nothing wide above $2500$. NMR: $4.1$ (quartet, $2$H), $2.0$ (singlet, $3$H), $1.25$ (triplet, $3$H).',
          ctxn: 'A liquid has the formula C four, H eight, O two. Infrared shows seventeen forty, and nothing wide. NMR shows a quartet of two hydrogens at four point one, a singlet of three at two point nought, and a triplet of three at one point two five.',
          parts: [
            { q: 'Show that there is one ring or double bond, and name the group it is in.', qn: 'Show that there is one ring or double bond, and name its group.', m: 2, a: ['M1 $\\dfrac{2\\times4+2-8}{2}=1$', 'A1 C=O at $1740$ with no wide O–H: an ester, not an acid'], an: 'Ten minus eight, over two, is one. The band at seventeen forty is a C double bond O, and with no wide O H it is an ester, not an acid.' },
            { q: 'Draw the molecule. Say why it is not $\\mathrm{CH_3CH_2COOCH_3}$.', qn: 'Draw the molecule, and say why it is not methyl propanoate.', m: 4, a: ['B1 Quartet and triplet: $\\mathrm{-CH_2{-}CH_3}$', 'B1 Singlet of 3H, no neighbours: $\\mathrm{CH_3}$ on C=O', 'A1 $\\mathrm{CH_3COOCH_2CH_3}$, ethyl ethanoate', 'B1 The $\\mathrm{CH_2}$ is at $4.1$, so it sits on O; in the other ester the $\\mathrm{CH_3}$ would be on O, near $3.7$'],
              w: 'The splitting is the same in both esters. Only the shift decides.', an: 'The quartet and triplet are an ethyl group. The singlet is a methyl with no neighbours, on the C O. That gives ethyl ethanoate. Methyl propanoate has the same splitting, so the shift decides. Here the C H two is far left, so that is the group on oxygen.' },
            { q: 'On a column it comes out at $6.0$ minutes and an impurity at $6.3$. Both peaks are $0.15$ minutes wide. Are they separated?', qn: 'On a column it comes out at six minutes, and an impurity at six point three. Both peaks are nought point one five wide. Are they separated?', m: 2, a: ['M1 $R=\\dfrac{2\\times0.3}{0.15+0.15}=2.0$', 'A1 Above $1.5$: yes, down to the base line'], an: 'Nought point six over nought point three is two. That is above one and a half, so yes.' } ] },
        { k: 'sum', p: ['To separate: find one difference, and use it', 'Extract little and often; switch an acid with base', 'Column: $R=\\dfrac{2\\Delta t}{w_1+w_2}$, apart from $1.5$', 'Crystals: least hot solvent, then ice cold to rinse', 'Mass for the formula, infrared for the group, NMR for who sits beside whom'], at: [0, 1, 2, 3, 4],
          n: "So, back to the sludge. Find one difference, and use it. In the funnel, little and often. On the column, one and a half is enough. For crystals, as little hot water as you can. Then the mass gives the formula, infrared gives the group, and NMR says who sits beside whom. In that order." },
      ] },
    ],
  });
})();
