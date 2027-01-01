// Genetics and Evolution, topic 2 — Populations. One lesson for the topic (format: beyond/FORMAT.md §7).
// Colours: the allele A gold, the allele a blue, harm and loss red, what survives lime, luck violet.
(function () {
  const PI = Math.PI;
  const T = (x, y, s, o) => Object.assign({ t: 'text', x, y, s }, o), A = (x1, y1, x2, y2, col, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col }, o), L = (x1, y1, x2, y2, o) => Object.assign({ t: 'line', x1, y1, x2, y2 }, o);
  const O = (x, y, r, c, o) => Object.assign({ t: 'circle', x, y, r, col: c, fill: c }, o), P = (pts, o) => Object.assign({ t: 'path', pts }, o), R = (x, y, w, h, o) => Object.assign({ t: 'rect', x, y, w, h }, o);
  const n2 = v => +v.toFixed(3), n6 = v => +v.toFixed(6), pos = a => `((abs(${a})+(${a}))/2)`, cap = (a, m) => `(${m}-${pos(m + '-' + a)})`;
  const ramp = (t0, d) => `((1-cos(${n2(PI)}*${cap(pos('t-' + t0) + '/' + d, 1)}))/2)`;      // 0 to 1, smoothly, from t0 on, in d seconds
  // a value that follows a worked-out list [[seconds, value] …] in straight pieces, and rests before and after
  const follow = L => { const n = L.length, s = i => i < 0 || i >= n - 1 ? 0 : (L[i + 1][1] - L[i][1]) / (L[i + 1][0] - L[i][0]), c = L.map((p, i) => (s(i) - s(i - 1)) / 2), k = L[0][1] - c.reduce((a, v, i) => a + v * L[i][0], 0); return `(${n6(k)}${c.map((v, i) => Math.abs(v) < 1e-7 ? '' : `${v < 0 ? '-' : '+'}${n6(Math.abs(v))}*abs(t-${n6(L[i][0])})`).join('')})`; };
  const rnd = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const SEA = 'rgba(70,130,180,.34)', SOFT = 'rgba(159,179,164,.16)';

  // one generation of selection: p is the share of the first allele
  const sel = (p, a, b, c) => { const q = 1 - p; return (p * p * a + p * q * b) / (p * p * a + 2 * p * q * b + q * q * c); };
  const run = (p, n, a, b, c) => { const o = [p]; for (let i = 0; i < n; i++) o.push(p = sel(p, a, b, c)); return o; };
  const DOM = run(.01, 60, 1, 1, .7), REC = run(.01, 60, 1, .7, .7), MOTH = run(.0005, 52, 1, 1, .7).map(p => 1 - (1 - p) * (1 - p));
  // the sickle allele: 50 generations with malaria, then 60 without
  const SIC = [.01, .35].map(q => { const o = [q]; for (let i = 0; i < 110; i++) o.push(q = 1 - sel(1 - q, i < 50 ? 1 - .12 / .88 : 1, 1, 0)); return o; });

  // pure chance: ten copies drawn again and again, each child\'s place next to its brothers'
  const DRAW = (() => { for (let s = 1; ; s++) { const r = rnd(s), G = [Array.from({ length: 10 }, (_, i) => ({ c: i }))]; for (let g = 1; g < 15; g++) { const ps = Array.from({ length: 10 }, () => Math.floor(r() * 10)).sort((a, b) => a - b); G.push(ps.map(p => ({ c: G[g - 1][p].c, p }))); } const k = G.map(x => new Set(x.map(y => y.c)).size); if (k[14] === 1 && k[12] > 1 && k[5] > 2 && G[14][0].c > 2 && G[14][0].c < 8) return G; } })();
  const TEN = ['gold', 'blue', '#e879b8', '#d6e85c', 'violet', '#58c48a', '#ff8a7a', '#f4f1e6', '#5f9bd1', '#b98a4a'];
  const walk = (N, seed) => { const r = rnd(seed), o = [.5]; let p = .5; for (let g = 0; g < 40; g++) { let k = 0; for (let i = 0; i < 2 * N; i++) if (r() < p) k++; o.push(p = k / (2 * N)); } return o; };
  const SMALL = [3, 8, 11, 21, 29].map(s => walk(10, s)), BIG = [1, 2, 3, 4, 5].map(s => walk(1000, s));

  // pictures
  const MOTH_D = 'M0 -10C-12 -26 -44 -28 -50 -12C-46 6 -26 18 -6 10L0 24L6 10C26 18 46 6 50 -12C44 -28 12 -26 0 -10Z', SPOTS = 'M-34 -14L-22 -6L-30 2M34 -14L22 -6L30 2M-14 -12L-10 2M14 -12L10 2';
  const moth = (x, y, s, dark, o) => ({ t: 'art', x, y, s, paths: [{ d: MOTH_D, fill: dark ? '#14110f' : '#e6e6d6', col: dark ? '#b8a898' : '#8d9182', w: 1.8 }, ...(s > .6 ? [{ d: SPOTS, col: dark ? '#4a423c' : '#a9ac9b', w: 2 }] : [])], ...o });
  const BIRD = 'M-46 4C-30 -10 -8 -12 10 -8C18 -18 34 -18 40 -8L56 -4L40 2C34 14 8 18 -12 12L-46 18ZM-6 -8C-14 -34 -38 -48 -60 -50C-50 -30 -36 -12 -20 -4Z';
  const COW = 'M-30 -14H14L20 -22L34 -18L38 -8L28 -4L22 4V20H16V6H-18V20H-24V2L-30 -4Z';
  const RED = (x, y, s, o) => ({ t: 'art', x, y, s, paths: [{ d: 'M0 -24A24 24 0 1 1 -.1 -24Z', fill: '#d9584a', col: '#ffb3a4', w: 1.6 }, { d: 'M0 -10A10 10 0 1 1 -.1 -10Z', fill: 'rgba(90,10,10,.35)' , col: 'rgba(90,10,10,.2)', w: 1 }], ...o });
  const SICK = (x, y, s, rot, o) => ({ t: 'art', x, y, s, rot, paths: [{ d: 'M-30 14C-22 -24 22 -30 34 4C14 -12 -8 -8 -30 14Z', fill: '#d9584a', col: '#ffb3a4', w: 1.6 }], ...o });
  const SPIRAL = (() => { let d = ''; for (const a0 of [0, PI]) for (let i = 0; i <= 40; i++) { const a = a0 + i / 40 * 3.6, r = 12 + i * 2.1; d += `${i ? 'L' : 'M'}${n2(r * Math.cos(a))} ${n2(r * Math.sin(a) * .8)}`; } return d; })();
  const PALM = 'M0 0C4 -30 2 -60 14 -88M14 -88C-4 -100 -24 -98 -36 -82M14 -88C2 -110 -14 -116 -30 -112M14 -88C30 -106 48 -106 58 -92M14 -88C30 -92 44 -82 48 -66';

  // the pool: ten people, six in ten copies A
  const WHO = ['AA', 'Aa', 'AA', 'aa', 'Aa', 'AA', 'Aa', 'aa', 'AA', 'Aa'], BEADS = []; { let i = 0, j = 0; WHO.forEach((w, k) => [...w].forEach((c, h) => BEADS.push({ c, x: 102 + 84 * k + (h ? 13 : -13), y: 204, X: 180 + 44 * (c === 'A' ? i++ : j++), Y: c === 'A' ? 318 : 368 }))); }
  const AC = { A: 'gold', a: 'blue' };

  // the square: side 370 at (110, 122)
  const SX = 110, SY = 122, SS = 370, pt = '(0.55+0.35*sin(0.7*t+0.143))';

  // bells on the finches' picture: a curve of short lines whose middle and floor may move
  const bell = (mu, base, sg, h, o) => Array.from({ length: 30 }, (_, i) => { const X = k => `${mu}+${n2((-3 + 6 * k / 30) * sg)}`, Y = k => `${base}-${n2(h * Math.exp(-((-3 + 6 * k / 30) ** 2) / 2))}`; return L(X(i), Y(i), X(i + 1), Y(i + 1), { w: 4, dur: .3, ...o }); });
  const HEADB = b => `M-30 30C-40 0 -26 -26 2 -26C22 -26 30 -14 32 -${b}L62 4L32 ${b}C30 20 20 26 16 34Z`;
  const binom = n => { const o = [1]; for (let i = 1; i <= n; i++) o.push(o[i - 1] * (n - i + 1) / i); return o.map(v => v / 2 ** n); };
  const SEEDS = [.62, .95, .74, 1, .55, .84, .68, .9];

  BVL.add('ge-t2', {
    title: 'Populations', challenge: true,
    intro: 'On one small island one person in twelve sees no colours at all. Nobody chose it and nothing favours it. Count alleles instead of people, and you can say why, and also how fast a moth turns black, why sickle cells stay, and what “heritable” does not mean.',
    chapters: [
      { t: 'The island without colours', sub: 'A storm in 1775', s: [
        { k: 'draw', h: 'Pingelap, in the Pacific',
          n: "Pingelap is a tiny atoll in the Pacific. In seventeen seventy five a typhoon ran over it, and about twenty people lived. Today, one in twelve people there sees no colours at all. In the rest of the world it\'s one in thirty thousand. Seeing no colours is no use to anybody. So how does a thing like that become normal?",
          items: [
            P([[0, 400], [960, 400], [960, 540], [0, 540]], { close: true, col: 'rgba(0,0,0,0)', fill: SEA, w: .1, at: 0 }), { t: 'art', x: 480, y: 400, paths: [{ d: 'M-400 6C-330 -34 -180 -46 0 -46C180 -46 330 -34 400 6Z', fill: '#cdb983', col: '#f5dca2', w: 2 }], at: 0 }, ...[[170, 1], [800, -1]].map(([x, f]) => ({ t: 'art', x, y: 372, s: 1.25, flip: f < 0, paths: [{ d: PALM, col: '#58c48a', w: 5 }], at: 0 })),
            { t: 'people', x: 252, y: 268, n: 40, per: 20, gap: 24, size: 20, off: '#d9c49a', at: 0, until: 1.5 }, { t: 'people', x: 252, y: 336, n: 20, per: 20, gap: 24, size: 20, off: '#e4eeb2', at: 0, until: 2 },
            { t: 'art', x: '1000-170*t', y: 200, s: 1.5, rot: '-200*t', paths: [{ d: SPIRAL, col: 'ink', w: 6 }], at: 1, dur: .2, until: 2 }, T(480, 462, 'about 20 people lived', { px: 24, al: 'c', at: 1.7, until: 2 }),
            { t: 'people', x: 216, y: 318, n: 12, per: 12, gap: 48, size: 42, mark: [7], col: '#8b918d', off: '#dd6a55', at: 2 }, T(480, 448, 'on Pingelap: $1$ in $12$', { px: 26, col: 'gold2', al: 'c', at: 2 }), T(480, 492, 'everywhere else: $1$ in $30\\,000$', { px: 24, col: 'ink', al: 'c', at: 3 }), T(480, 180, 'why?', { px: 38, col: 'gold', al: 'c', at: 5 })] },
        { k: 'pts', h: 'What you will be able to do', p: ['Work out who carries an allele that nobody can see', 'Say how fast selection works, and when it fails', 'Say how much luck does, in a herd or on an island', 'Say what a “heritable” trait really tells you'],
          n: "By the end you\'ll work out that island yourself. It takes two forces, selection and luck. First: what happens with neither?" },
      ] },

      { t: 'Count the copies, not the people', sub: 'Hardy, Weinberg and one square', s: [
        { k: 'draw', h: 'Tip them all into one bag',
          n: "In nineteen oh eight a biologist asked a question over cricket. If brown eyes are dominant, why isn\'t everybody brown-eyed by now? G. H. Hardy, a mathematician, answered in one page. Forget the people. Everyone carries two, so tip them all into one bag. Here six in ten are big A. Call that share p. The rest are small a, and that\'s q. Now a child is simply two draws from the bag.",
          items: [
            { t: 'people', x: 102, y: 150, n: 10, per: 10, gap: 84, size: 46, off: '#7f9a8c', at: 0 }, ...BEADS.flatMap(b => [O(b.x, b.y, 11, AC[b.c], { at: 3, until: 4 }), O(`${b.x}+${n2(b.X - b.x)}*${ramp(0, 1.4)}`, `${b.y}+${b.Y - b.y}*${ramp(0, 1.4)}`, 11, AC[b.c], { at: 4, dur: .1 })]),
            T(148, 318, '$A$', { px: 24, col: 'gold', al: 'r', at: 5 }), T(148, 368, '$a$', { px: 24, col: 'blue', al: 'r', at: 7 }), T(720, 318, '$p = 0.6$', { px: 26, col: 'gold', at: 6 }), T(720, 368, '$q = 0.4$', { px: 26, col: 'blue', at: 7 }),
            O(`400+60*${ramp(0, 1.2)}`, `318+150*${ramp(0, 1.2)}`, 13, 'gold', { at: 8, dur: .1 }), O(`268+226*${ramp(.5, 1.2)}`, `368+100*${ramp(.5, 1.2)}`, 13, 'blue', { at: 8, dur: .1 }), { t: 'circle', x: 477, y: 468, r: 42, col: 'ink', w: 3, at: 8.3 }, T(540, 468, 'a child: two draws', { px: 21, at: 8.3 })] },
        { k: 'draw', h: 'All the draws in one square',
          n: "Put every possible pair into one square. Along each side, big A takes six tenths and small a takes four. Two big ones: zero point six squared, thirty six in a hundred. Two small ones: sixteen. And the two strips, one of each, make forty eight. That\'s the law of Hardy and Weinberg: p squared, two p q, q squared. Now slide p up and down, and watch the three shares go with it.",
          items: [
            R(SX, SY, SS, SS, { col: 'ink', fill: 'rgba(201,180,255,.34)', at: 0 }), ...[[1, 6], [6, 99]].flatMap(([at, until]) => { const p = at === 1 ? .6 : pt, d = at === 1 ? 1 : .1; return [{ t: 'art', x: SX, y: SY, s: p, paths: [{ d: `M0 0H${SS}V${SS}H0Z`, fill: 'rgba(232,189,98,.8)', col: 'gold2', w: 2 }], at: at === 1 ? 2 : at, until, dur: d }, { t: 'art', x: SX + SS, y: SY + SS, s: at === 1 ? .4 : `(1-${pt})`, paths: [{ d: `M0 0H-${SS}V-${SS}H0Z`, fill: 'rgba(140,200,255,.8)', col: 'blue', w: 2 }], at: at === 1 ? 3 : at, until, dur: d }]; }),
            L(SX + .6 * SS, SY, SX + .6 * SS, SY + SS, { col: 'ink', w: 2, at: 1, until: 6 }), L(SX, SY + .6 * SS, SX + SS, SY + .6 * SS, { col: 'ink', w: 2, at: 1, until: 6 }),
            T(92, SY + .3 * SS, '$0.6$', { px: 22, col: 'gold', al: 'r', at: 1, until: 6 }), T(92, SY + .8 * SS, '$0.4$', { px: 22, col: 'blue', al: 'r', at: 1, until: 6 }), T(SX + .3 * SS + 22, 512, '$0.6$', { px: 22, col: 'gold', al: 'c', at: 1, until: 6 }), T(SX + .8 * SS, 512, '$0.4$', { px: 22, col: 'blue', al: 'c', at: 1, until: 6 }),
            T(SX + .3 * SS, SY + .3 * SS, '$0.36$', { px: 30, col: '#1c1607', al: 'c', at: 2, until: 6 }), T(SX + .8 * SS, SY + .8 * SS, '$0.16$', { px: 26, col: '#071624', al: 'c', at: 3, until: 6 }), ...[[.8, .3], [.3, .8]].map(([a, b]) => T(SX + a * SS, SY + b * SS, '$0.24$', { px: 24, al: 'c', at: 4, until: 6 })),
            { t: 'graph', x: 590, y: 150, w: 310, h: 310, xr: [0, 1], yr: [0, 1], xt: [[1, '1']], yt: [[.5, '0.5'], [1, '1']], fns: [{ f: 'x^2', col: 'gold', w: 4 }, { f: '2*x*(1-x)', col: 'violet', w: 4 }, { f: '(1-x)^2', col: 'blue', w: 4 }], at: 5 }, T(604, 122, 'share of people', { px: 19, col: 'dim', at: 5 }), T(905, 508, 'share $p$ of $A$', { px: 19, col: 'dim', al: 'r', at: 5 }), T(820, 232, '$p^2$', { px: 24, col: 'gold', al: 'r', at: 5 }), T(746, 284, '$2pq$', { px: 24, col: 'violet', al: 'c', at: 5 }), T(636, 196, '$q^2$', { px: 24, col: 'blue', at: 5 }),
            ...[['gold', `${pt}^2`], ['violet', `2*${pt}*(1-${pt})`], ['blue', `(1-${pt})^2`]].map(([c, f]) => O(`590+310*${pt}`, `460-310*(${f})`, 9, c, { at: 6, dur: .1 }))] },
        { k: 'eq', h: 'And the next generation?', lines: ["p' = p^2 + \\tfrac12\\cdot 2pq", "p' = p\\,(p + q)", "p' = p"], box: 2, at: [1, 2, 3],
          note: 'In a large group, mating at random, with no selection, no mutation and nobody moving in or out.',
          n: "So does the dominant one take over? Count big A in the children: all of the first group, and half of the mixed one. Take p outside the bracket. But p plus q is one, so p comes out just as it went in. Dominant decides what you see. It doesn\'t decide what gets passed on. So if a share does change, something is pushing." },
        { k: 'tip', warn: true, h: 'Dominant does not mean common', wrong: 'Dominant alleles spread through a population by themselves.', strikeAt: 1,
          p: 'Extra fingers are often due to a dominant allele, and they are rare. Blood group O is recessive, and very common.',
          n: "People think the dominant allele must win in the end. It won\'t. Extra fingers are often dominant, and you\'ve hardly ever met them. Blood group O is recessive, and it\'s everywhere." },
        { k: 'calc', h: 'Who carries it?', q: 'One newborn in $2500$ has cystic fibrosis, which is recessive. How many people carry one copy? What is the risk for the child of two healthy strangers?',
          qn: 'One newborn in two thousand five hundred has cystic fibrosis, which is recessive. How many people carry one copy? And how likely is an ill child for two healthy strangers?',
          fig: [{ t: 'people', x: 620, y: 150, n: 25, per: 5, gap: 52, size: 40, off: '#7f9a8c' }, { t: 'people', x: 620 + 52 * 2, y: 150 + 65 * 2, n: 1, size: 40, mark: 1, col: 'blue', step: 1 }, T(725, 476, 'one in $25$ carries it', { px: 21, col: 'blue', al: 'c', step: 1 })],
          steps: [
            { s: '$q^2 = \\dfrac1{2500}$, so $q = 0.02$', why: 'only people with two copies are ill', n: 'The ill have two copies: q squared. So take the root. q is two in a hundred.' },
            { s: '$2pq = 2(0.98)(0.02) = 3.9\\%$', why: 'one in $25$', n: 'Carriers are two p q. That\'s one person in twenty five, for an illness that hits one in two and a half thousand.' },
            { s: '$\\dfrac1{25}\\cdot\\dfrac1{25}\\cdot\\dfrac14 = \\dfrac1{2500}$', why: 'both carry it, and both pass it on', n: 'Both parents must be carriers, and then it\'s one chance in four. One in two and a half thousand, of course. That\'s where nearly all ill children come from.' },
            { s: 'Share of the copies inside ill people: $\\;\\dfrac{q^2}{q} = q = 2\\%$', why: 'the other $98\\%$ sit in healthy carriers', n: 'And here\'s what matters. Of all the copies, only two in a hundred are in ill people. The rest are hidden in healthy ones.' } ] },
        { k: 'q', q: 'A village counts $60$ people $AA$, $20$ $Aa$ and $20$ $aa$. How many $Aa$ would Hardy and Weinberg expect?', qn: 'A village counts sixty people with two big A, twenty mixed, and twenty with two small a. How many mixed ones would Hardy and Weinberg expect?',
          o: ['$20$', '$42$', '$49$', '$50$'], c: 1, a: '$2(0.7)(0.3) = 42$ in a hundred',
          fig: [{ t: 'chart', x: 590, y: 170, w: 320, h: 250, vals: [60, 20, 20], labels: ['AA', 'Aa', 'aa'], cols: ['gold', 'violet', 'blue'], max: 64, px: 20 }, T(750, 482, 'counted, of $100$', { px: 19, col: 'dim', al: 'c' })],
          w: ['$p = \\dfrac{120 + 20}{200} = 0.7$', '$49$ is $p^2$; $50$ takes $p = 0.5$ for granted', '$20$ were counted: half of the mixed ones are missing'],
          an: "Forty two. A hundred and forty of two hundred copies are big A, so p is zero point seven. But only twenty were found. Half the mixed ones are missing, so people marry inside two clans, or among relatives." },
      ] },

      { t: 'Selection', sub: 'What a push can do', s: [
        { k: 'draw', h: 'The moth and the soot',
          n: "In eighteen forty eight somebody caught a black peppered moth in Manchester. It was a curiosity. Nearly all of them were pale, and on a pale tree you can\'t see them. Then soot turned the trees black, and now the birds found the pale ones first. By eighteen ninety five, ninety eight in a hundred were dark. Not one moth had changed colour. The pale ones just left fewer young.",
          items: [
            P([[70, 525], [84, 380], [66, 240], [80, 104], [330, 104], [344, 250], [326, 400], [346, 525]], { close: true, fill: '#c4c8b2', col: '#e4eeb2', at: 0 }), ...[[120, 160, 30], [290, 190, 24], [110, 330, 26], [300, 330, 30], [150, 470, 34], [280, 480, 24], [210, 150, 18]].map(([x, y, r]) => O(x, y, r, '#dfe2cc', { at: 0 })), ...[[150, 110, 140, 520], [214, 110, 226, 520], [274, 110, 262, 520]].map(a => L(...a, { col: 'rgba(90,96,80,.5)', w: 2, at: 0 })),
            { t: 'art', x: 0, y: 0, paths: [{ d: 'M70 525L84 380L66 240L80 104H330L344 250L326 400L346 525Z', fill: '#332c28', col: '#6a5f57', w: 2 }], at: 3, dur: 2 },
            moth(140, 236, 1.15, false, { at: 2, until: 3.9 }), moth(262, 400, 1.15, true, { at: 0 }), { t: 'art', x: follow([[0, 480], [1.5, 196], [1.9, 196], [3.2, -120]]), y: follow([[0, 90], [1.5, 222], [1.9, 222], [3.2, 120]]), s: 1.15, flip: true, paths: [{ d: BIRD, fill: '#8cc8ff', col: '#dff0ff', w: 2 }], at: 3.5, dur: .2, until: 4 },
            ...Array.from({ length: 50 }, (_, i) => { const x = 416 + 53 * (i % 10), y = 150 + 62 * Math.floor(i / 10), k = (i * 23) % 50, z = Math.log((k + .6) / (50 - k)) / 8 + .5, at = 3.1 + 1.7 * z; return k === 49 ? [moth(x, y, .44, false, { at: 2 })] : [moth(x, y, .44, false, { at: 2, until: at }), moth(x, y, .44, true, { at, dur: .5 })]; }).flat(),
            T(655, 470, '$1848$: nearly all pale', { px: 23, al: 'c', at: 2, until: 4 }), T(655, 470, '$1895$: $98$ in $100$ are dark', { px: 23, col: 'gold', al: 'c', at: 4 })] },
        { k: 'eq', h: 'One generation of selection', lines: ['\\bar w = p^2w_{AA} + 2pq\\,w_{Aa} + q^2w_{aa}', "p' = \\frac{p^2w_{AA} + pq\\,w_{Aa}}{\\bar w}"], box: 1, at: [2, 3],
          note: '$w$, the fitness: how many young survive, compared with the best type.',
          n: "Give each type a fitness. That isn\'t strength. It\'s how many of its young survive, compared with the best type. Multiply each share by its fitness, and add up: that\'s w bar, everyone who\'s left. And the new p is big A\'s part of those." },
        { k: 'calc', h: 'How fast does a moth turn black?', q: 'Dark is dominant. On sooty trees a pale moth survives only $70\\%$ as well. At first $p = 0.0005$. When has it reached $0.05$? When are $98\\%$ of the moths dark?',
          qn: 'Dark is dominant, and a pale moth survives only seventy percent as well. At first, one copy in two thousand is dark. How many generations until it is one in twenty? And until ninety eight percent of moths are dark?',
          fig: [{ t: 'graph', x: 615, y: 170, w: 290, h: 260, xr: [0, 52], yr: [0, 1.05], xt: [[13, '1861'], [46, '1894']], yt: [[.5, '50%'], [1, '100%']], fns: [] }, T(628, 140, 'dark moths', { px: 19, col: 'dim' }), P(MOTH.map((v, i) => [n2(615 + i * 290 / 52), n2(430 - v * 260 / 1.05)]), { col: 'gold', w: 4, step: 2, dur: 3 }), O(n2(615 + 46 * 290 / 52), n2(430 - MOTH[46] * 260 / 1.05), 8, 'gold2', { step: 2 })],
          steps: [
            { s: 'While rare: $p\' \\approx \\dfrac p{0.7} = 1.43\\,p$', why: 'nearly every dark moth is $Aa$, and nearly every other moth is pale', n: 'While dark is rare, nearly all moths are pale, so w bar is about zero point seven. Divide by that: p grows by a factor of one point four three.' },
            { s: '$n = \\dfrac{\\ln 100}{\\ln 1.43} = 12.9$', why: 'from $0.0005$ to $0.05$ is a factor of $100$', n: 'We want a hundred times as much. Take logs. Thirteen generations.' },
            { s: 'Then the full formula: $98\\%$ dark after $46$', why: 'one generation a year: $1848 + 46 = 1894$', n: 'After that, run the full formula step by step. Ninety eight percent after forty six. They have one generation a year, so that\'s eighteen ninety four. It fits. And when the air was cleaned, it all turned round.' } ] },
        { k: 'draw', h: 'The same push, and a recessive allele',
          n: "Now give the same advantage to two alleles. One is dominant, one is recessive, and both start at one in a hundred. The dominant one shows from its very first copy, so up it goes. Then it stalls, because the last bad copies hide in mixed pairs. The recessive one has that trouble right from the start. Nearly all its copies sit in mixed pairs, doing nothing. Sixty generations, and it has hardly moved.",
          items: [
            { t: 'graph', x: 90, y: 140, w: 560, h: 330, xr: [0, 60], yr: [0, 1.05], xt: [[20, '20'], [40, '40'], [60, '60']], yt: [[.5, '0.5'], [1, '1']], fns: [], at: 0 }, T(104, 118, 'share of the good allele', { px: 19, col: 'dim', at: 0 }), T(650, 514, 'generations', { px: 19, col: 'dim', al: 'r', at: 0 }),
            ...[[DOM, 'gold', 2], [REC, 'blue', 4]].flatMap(([D, c, at]) => { const X = i => n2(90 + i * 560 / 60), Y = v => n2(470 - v * 330 / 1.05); return [P(D.map((v, i) => [X(i), Y(v)]), { col: c, w: 2.4, dash: [3, 7], at: 1, dur: 1 }), O(X(0), Y(D[0]), 10, c, { at: 1, until: at }), O(`90+560*${cap('t/11', 1)}`, follow(D.filter((_, i) => i % 3 === 0).map((v, i) => [i * 11 / 20, Y(v)])), 10, c, { at, dur: .1 })]; }),
            T(330, 250, 'dominant', { px: 22, col: 'gold', at: 2 }), T(330, 436, 'recessive', { px: 22, col: 'blue', at: 4 }),
            ...[[180, 'gold', 'dominant', 'one copy shows', 2], [330, 'blue', 'recessive', 'one copy hides', 5]].flatMap(([y, c, a, b, at]) => [R(700, y - 46, 220, 104, { col: c, fill: SOFT, at }), O(752, y - 10, 15, c, { at }), O(790, y - 10, 15, '#6c7f74', { at }), T(810 + 20, y - 10, c === 'gold' ? '✓' : '?', { px: 28, col: c, at }), T(810, y + 34, b, { px: 19, al: 'c', at })]), T(810, 440, 'half after $244$', { px: 22, col: 'blue', al: 'c', at: 6.5 })] },
        { k: 'q', q: 'Every child with two copies of an allele dies young. Then $\\dfrac1{q\'} = \\dfrac1q + 1$. How many generations does it take from $q = 1\\%$ to $0.5\\%$?', qn: 'Every child with two copies of some allele dies young. Then one over q goes up by exactly one per generation. How many generations from one percent to half a percent?',
          o: ['$1$', '$10$', '$100$', '$200$'], c: 2, a: '$\\dfrac1{0.005} - \\dfrac1{0.01} = 200 - 100 = 100$',
          w: ['$1$: that would need every copy to show. Only one child in $10\\,000$ has two', '$200$ is where $\\frac1q$ ends; it started at $100$', 'At $25$ years each: $2500$ years'],
          an: "A hundred. One over q has to climb from a hundred to two hundred. That\'s two and a half thousand years, under the harshest selection there is. So the old dream of breeding an illness away wasn\'t only cruel. It was bad arithmetic too." },
        { k: 'draw', h: 'When a bad allele is worth keeping',
          n: "In parts of Africa, twelve copies in a hundred are the sickle cell allele. Without medicine, a child with two of them rarely lives. So why doesn\'t it go? Look at the others. With no copy, malaria takes about one child in seven. With one copy, you\'re protected, and healthy. So the allele gains while it\'s rare, and loses when it\'s common. It settles in between.",
          items: [
            ...[[170, 'no copy', 2], [480, 'one copy', 4], [790, 'two copies', 1]].flatMap(([x, s, at], i) => [R(x - 130, 112, 260, 404, { col: i === 1 ? 'lime' : 'dim', fill: SOFT, at: 0 }), T(x, 138, s, { px: 23, al: 'c', col: i === 1 ? 'lime' : 'ink', at: 0 }), O(x - 17, 172, 12, i < 2 ? 'gold' : 'blue', { at: 0 }), O(x + 17, 172, 12, i < 1 ? 'gold' : 'blue', { at: 0 })]),
            ...[[110, 228], [170, 244], [232, 226]].map(([x, y]) => RED(x, y, .95, { at: 3 })), ...[[420, 228], [480, 244], [542, 226]].map(([x, y]) => RED(x, y, .95, { at: 4 })), SICK(728, 226, 1, -20, { at: 1 }), SICK(792, 246, 1, 30, { at: 1 }), RED(854, 226, .95, { at: 1 }),
            ...[[170, .864, 'gold', 3], [480, 1, 'lime', 4], [790, 0, 'red', 1]].flatMap(([x, v, c, at]) => [L(x - 60, 474, x + 60, 474, { col: 'axis', w: 2, at }), ...(v ? [L(x, 468, x, 468 - 128 * v, { col: c, w: 64, at, cap: 0 })] : [])].filter(q => q.w !== 64).concat(v ? [{ t: 'chart', x: x - 60, y: 330, w: 120, h: 144, vals: [v], cols: [c], max: 1, show: false, at }] : [])),
            T(170, 496, '$0.86$: malaria', { px: 20, col: 'gold', al: 'c', at: 3 }), T(480, 496, '$1$: protected', { px: 20, col: 'lime', al: 'c', at: 4 }), T(790, 496, 'about $0$', { px: 20, col: 'red', al: 'c', at: 1 }), T(790, 410, 'without medicine', { px: 19, col: 'dim', al: 'c', at: 1 })] },
        { k: 'calc', h: 'The price of protection', q: 'With fitness $1-s$ for $AA$, $1$ for $AS$ and $1-t$ for $SS$, the share of $S$ rests at $\\hat q = \\dfrac s{s+t}$. In a malaria region $\\hat q = 0.12$, and $t = 1$. How strong is the protection, and what does it cost?',
          qn: 'Say people with no copy lose a share s, and people with two lose a share t. Then the allele rests at s over s plus t. Here q is zero point one two, and t is one. How strong is the protection, and what does it cost?',
          fig: [{ t: 'people', x: 610, y: 150, n: 70, per: 10, gap: 31, size: 24, off: '#7f9a8c' }, { t: 'people', x: 610, y: 150, n: 1, size: 24, mark: 1, col: 'red', step: 2 }, { t: 'people', x: 641, y: 150, n: 9, per: 9, gap: 31, size: 24, mark: 9, col: 'lime', step: 3 }, { t: 'people', x: 610, y: 188.75, n: 6, per: 6, gap: 31, size: 24, mark: 6, col: 'lime', step: 3 }, T(750, 442, '$70$ children', { px: 20, col: 'dim', al: 'c' })],
          steps: [
            { s: '$0.12 = \\dfrac s{s+1}$ $\\;\\Rightarrow\\;$ $s = \\dfrac{0.12}{0.88} = 0.136$', why: 'multiply out: $0.12s + 0.12 = s$', n: 'Solve it, and s is zero point one three six.' },
            { s: 'Malaria took $13.6\\%$: one in $7$', why: 'of the children without the allele', n: 'So malaria took one in seven of the children without it. We never counted a grave. The allele kept the record.' },
            { s: 'With two copies: $q^2 = 1.4\\%$', why: 'about one child in $70$', n: 'The cost is q squared. One child in seventy has two copies.' },
            { s: 'Protected: $2pq = 2(0.88)(0.12) = 21\\%$', why: 'about fifteen in $70$', n: 'And twenty one percent are protected. One child pays for fifteen. Evolution doesn\'t aim at health. It counts children.' } ] },
        { k: 'draw', h: 'It always comes back to twelve',
          n: "Start the allele at one percent, or at thirty five. With malaria about, both end up at twelve. Now take the malaria away. The allele sinks, but slower and slower, because rare copies hide.",
          items: [
            R(100, 140, 346, 330, { col: 'rgba(0,0,0,0)', fill: 'rgba(246,165,138,.13)', lw: .1, at: 0 }), { t: 'graph', x: 100, y: 140, w: 760, h: 330, xr: [0, 110], yr: [0, .4], xt: [[50, '50'], [100, '100']], yt: [[.12, '12%'], [.35, '35%']], fns: [], at: 0 }, T(114, 118, 'share of the sickle allele', { px: 19, col: 'dim', at: 0 }), T(862, 514, 'generations', { px: 19, col: 'dim', al: 'r', at: 0 }), T(273, 162, 'malaria', { px: 21, col: 'rose', al: 'c', at: 1 }), T(650, 162, 'no malaria', { px: 21, col: 'lime', al: 'c', at: 2 }), L(100, 371, 860, 371, { col: 'dim', w: 1.6, dash: [5, 7], at: 1 }),
            ...SIC.flatMap((D, k) => { const X = i => n2(100 + i * 760 / 110), Y = v => n2(470 - v * 825), c = k ? 'violet' : 'blue', half = (a, b, n, sec) => Array.from({ length: n + 1 }, (_, i) => { const g = Math.round(a + (b - a) * (i / n) ** (a || k ? 2 : 1)); return [sec * (i / n) ** (a || k ? 2 : 1), g]; }).filter((p, i, Z) => !i || p[1] > Z[i - 1][1]).map(([s, g]) => [s, Y(D[g])]); return [
              P(D.slice(0, 51).map((v, i) => [X(i), Y(v)]), { col: c, w: 2.4, dash: [3, 7], at: 0.3, dur: 1 }), O(X(0), Y(D[0]), 10, c, { at: 0, until: 1 }), O(`100+${n2(50 * 760 / 110)}*${cap('t/4', 1)}`, follow(half(0, 50, 14, 4)), 10, c, { at: 1, dur: .1, until: 2 }),
              ...(k ? [] : [P(D.slice(50).map((v, i) => [X(50 + i), Y(v)]), { col: c, w: 2.4, dash: [3, 7], at: 2, dur: 1 }), O(`${X(50)}+${n2(60 * 760 / 110)}*${cap('t/6', 1)}`, follow(half(50, 110, 16, 6)), 10, c, { at: 2, dur: .1 })])]; })] },
      ] },

      { t: 'Luck', sub: 'Change with no reason at all', s: [
        { k: 'draw', h: 'Ten copies, drawn again and again',
          n: "Now switch selection off. Here are ten copies, five animals, each copy in its own colour. None is better. The next generation is ten draws, with luck. One copy gets drawn twice, another not at all, and that one is gone for good. Do it again, and again. Colours can be lost, but they never come back. In the end a single copy is the ancestor of them all. This is called drift.",
          items: DRAW.flatMap((G, g) => { const X = 76 + 58 * g, at = g === 0 ? 1 : g === 1 ? 3 : g === 2 ? 4.4 : g < 9 ? 5 + (g - 3) * .17 : 6 + (g - 9) * .26; return G.flatMap((b, i) => [...(g ? [L(X - 58 + 11, 132 + 40 * b.p, X - 11, 132 + 40 * i, { col: TEN[b.c], w: 2.2, at, dur: .5 })] : []), O(X, 132 + 40 * i, 10, TEN[b.c], { at: at + (g ? .05 : 0), dur: .4 })]); }).concat([T(76, 524, 'start', { px: 18, col: 'dim', al: 'c', at: 1 }), A(440, 524, 560, 524, 'dim', { w: 2, hs: 9, at: 5 }), T(426, 524, 'generations', { px: 18, col: 'dim', al: 'r', at: 5 }), T(888, 524, 'all one', { px: 18, col: 'gold', al: 'c', at: 7 })]) },
        { k: 'draw', h: 'Small groups stagger',
          n: "Start at half and half, and let luck run five times over. With ten animals the share staggers about, until it hits the top or the bottom. There it stays. With a thousand it hardly stirs. The typical step is the root of p q over two N. For ten animals, eleven points up or down in one generation. For a thousand, one.",
          items: [
            ...[[80, SMALL, '10 animals', 1, '$\\pm\\,11\\%$', 5], [540, BIG, '1000 animals', 3, '$\\pm\\,1\\%$', 6]].flatMap(([x, W, s, at, d, a2]) => [{ t: 'graph', x, y: 156, w: 350, h: 270, xr: [0, 40], yr: [0, 1], xt: [[20, '20'], [40, '40']], yt: [[.5, '50%'], [1, '100%']], fns: [], at: 0 }, T(x + 175, 126, s, { px: 23, col: at === 1 ? 'violet' : 'lime', al: 'c', at: 0 }), ...W.map((w, i) => P(w.map((v, g) => [n2(x + g * 350 / 40), n2(426 - 270 * v)]), { col: [TEN[0], TEN[1], TEN[2], TEN[3], TEN[4]][i], w: 3, at, dur: at === 1 ? 7 : 4 })), T(x + 175, 500, d, { px: 28, col: at === 1 ? 'violet' : 'lime', al: 'c', at: a2 })]),
            T(430, 462, 'generations', { px: 18, col: 'dim', al: 'r', at: 0 }), T(890, 462, 'generations', { px: 18, col: 'dim', al: 'r', at: 0 }), T(480, 496, '$\\sqrt{\\dfrac{pq}{2N}}$', { px: 23, col: 'gold', al: 'c', at: 4 })] },
        { k: 'calc', h: 'Fifty cows and one bull', q: 'A herd has $50$ cows and always just one bull. As far as luck goes, how many animals is that worth? How much of its variety is left after ten generations?',
          qn: 'A herd has fifty cows and always just one bull. As far as luck goes, how many animals is that worth? And how much variety is left after ten generations?',
          fig: [...Array.from({ length: 50 }, (_, i) => ({ t: 'art', x: 600 + 34 * (i % 10), y: 150 + 34 * Math.floor(i / 10), s: .42, paths: [{ d: COW, fill: '#d8ccb4', col: '#f0f4e8', w: 1 }] })), { t: 'art', x: 750, y: 372, s: 1.5, paths: [{ d: COW, fill: '#e8bd62', col: '#f5dca2', w: 2 }] }, T(750, 434, 'half of every calf', { px: 21, col: 'gold', al: 'c', step: 0 })],
          steps: [
            { s: '$N_e = \\dfrac{4N_mN_f}{N_m + N_f}$', why: 'half of all copies come from the males, however few they are', n: 'Every calf has one father. So half of all copies pass through that one bull, and this formula counts that.' },
            { s: '$N_e = \\dfrac{4\\cdot1\\cdot50}{51} = 3.9$', why: 'the effective size', n: 'Four times fifty, over fifty one. Fifty one animals, and they count as four.' },
            { s: 'Lost each time: $\\dfrac1{2N_e} = 12.75\\%$', why: 'the share of mixed pairs falls by $\\frac1{2N}$ per generation', n: 'Each generation loses one part in two N. That\'s nearly thirteen percent.' },
            { s: 'After ten: $(1 - 0.1275)^{10} = 26\\%$', why: 'multiply, because each loss is a share of what is left', n: 'Ten times over, and a quarter is left. With fifty one equal animals it would have been ninety one percent.' } ] },
        { k: 'eq', h: 'The clock inside luck', lines: ['\\text{new in each generation:}\\quad 2N\\mu', '\\text{chance that one wins:}\\quad \\frac1{2N}', '2N\\mu\\cdot\\frac1{2N} = \\mu'], box: 2, at: [1, 2, 3],
          note: '$\\mu$: mutations per letter and generation. You have about $70$ new letters that neither parent has.',
          n: "New alleles are copying mistakes. In a group of N, two N mu turn up per generation. Most do nothing, and each has one chance in two N of taking over by luck. Multiply, and N cancels. So harmless changes build up at the rate mu, however big the group. That\'s a clock, and the next lesson uses it." },
        { k: 'q', q: 'A new mutation turns up in one person out of $500$. It does nothing at all. What is the chance that one day everybody has it?', qn: 'A new mutation turns up in one person out of five hundred. It does nothing at all. What is the chance that one day everybody will have it?',
          o: ['$0$', '$\\dfrac1{1000}$', '$\\dfrac1{500}$', '$\\dfrac12$'], c: 1, a: '$\\dfrac1{2N} = \\dfrac1{1000}$',
          w: ['$500$ people hold $1000$ copies, and one of them will win', '$\\frac1{500}$ counts people and not copies', '$0$ says that only useful things spread. Luck needs no reason'],
          an: "One in a thousand. Five hundred people hold a thousand copies, each with the same chance. And zero says things only spread if they\'re useful. Luck needs no reason." },
      ] },

      { t: 'Many genes at once', sub: 'Height, milk and beaks', s: [
        { k: 'draw', h: 'Where the bell curve comes from',
          n: "Most things about you don\'t come from one gene. Suppose height did, with both alleles equally common. You\'d get three heights, one, two, one. Now let three genes add up, each a little. Seven heights. With ten genes the steps melt into a bell curve. And for height, twelve thousand places in the DNA have been found so far, each with a tiny effect.",
          items: [[2, 2, 3, '1 gene'], [6, 3, 5, '3 genes'], [20, 5, 99, '10 genes']].flatMap(([n, at, until, s], i) => { const b = binom(n), w = [330, 560, 760][i]; return [{ t: 'chart', x: 480 - w / 2, y: 180, w, h: 280, vals: b, cols: b.map((_, k) => ['#8cc8ff', '#a9c8e0', '#c9b4ff', '#e8bd62', '#e8bd62'][Math.min(4, Math.floor(k / (n + 1) * 5))]), show: false, at, until }, T(880, 140, s, { px: 27, col: 'gold', al: 'r', at, until })]; }).concat([P(Array.from({ length: 61 }, (_, i) => { const z = -10 + i / 3; return [480 + z * 760 / 21, n2(460 - 280 * Math.exp(-z * z / 10))]; }), { col: 'ink', w: 4, at: 5.5, dur: 2 }), T(110, 490, 'short', { px: 21, col: 'dim', at: 2 }), T(850, 490, 'tall', { px: 21, col: 'dim', al: 'r', at: 2 }), T(110, 140, 'how many people', { px: 19, col: 'dim', at: 2 })]) },
        { k: 'draw', h: 'A year without rain',
          n: "On one small Galápagos island, Peter and Rosemary Grant measured nearly every finch, every year. In nineteen seventy seven it didn\'t rain. Only big hard seeds were left. Of twelve hundred finches, a hundred and eighty lived, with beaks half a millimetre deeper. Call that shift S. Then they had chicks. The chicks kept part of it: R. The part they keep is the heritability, h squared.",
          items: [
            L(150, 232, 760, 232, { col: 'axis', w: 2, at: 0 }), L(150, 366, 760, 366, { col: 'axis', w: 2, at: 3 }), A(150, 500, 780, 500, 'axis', { w: 2, hs: 10, at: 4.6 }),
            ...bell(420, 230, 82, 104, { col: 'ink', at: 0 }), ...bell(`(420+74*${ramp(.4, 1.4)})`, `(230+134*${ramp(.1, 1.2)})`, 82, 104, { col: 'rose', at: 3 }), ...bell(`(494-22*${ramp(.5, 1.4)})`, `(364+134*${ramp(.1, 1.2)})`, 82, 104, { col: 'lime', at: 5 }),
            L(420, 126, 420, 500, { col: 'dim', w: 2, dash: [5, 6], at: 2 }), L(494, 256, 494, 372, { col: 'rose', w: 2, dash: [5, 6], at: 4 }), A(420, 382, 494, 382, 'rose', { w: 3.4, hs: 11, at: 4 }), T(510, 384, '$S$', { px: 24, col: 'rose', at: 4 }), A(420, 516, 472, 516, 'lime', { w: 3.4, hs: 11, at: 6 }), T(488, 518, '$R$', { px: 24, col: 'lime', at: 6 }),
            T(700, 150, '$1976$', { px: 21, at: 0 }), T(700, 178, '$1200$ birds', { px: 21, at: 0 }), T(700, 286, '$180$ lived', { px: 21, col: 'rose', at: 3.2 }), T(700, 420, 'their chicks', { px: 21, col: 'lime', at: 5 }), T(925, 468, '$R = h^2S$', { px: 26, col: 'gold', al: 'r', at: 7 }), T(780, 526, 'deep beak', { px: 18, col: 'dim', al: 'r', at: 4.6 }), T(150, 526, 'flat beak', { px: 18, col: 'dim', at: 4.6 }),
            { t: 'art', x: 84, y: 190, s: .9, paths: [{ d: HEADB(8), fill: '#7d6c58', col: '#f0f4e8', w: 2 }, { d: 'M8 -8A3 3 0 1 1 7.9 -8Z', fill: '#0a1914', col: '#0a1914', w: 1 }], at: 0 }, { t: 'art', x: 866, y: 330, s: 1, paths: [{ d: HEADB(17), fill: '#7d6c58', col: '#f6a58a', w: 2 }, { d: 'M8 -8A3 3 0 1 1 7.9 -8Z', fill: '#0a1914', col: '#0a1914', w: 1 }], at: 3.4 }] },
        { k: 'q', q: 'Cows give $8000$ litres a year on average. You breed only from cows that give $9500$. With $h^2 = 0.3$, what will their daughters give?', qn: 'Cows give eight thousand litres a year on average. You breed only from those at nine thousand five hundred. The heritability is zero point three. What will the daughters give?',
          o: ['$9500$', '$9050$', '$8450$', '$2850$'], c: 2, a: '$8000 + 0.3\\times1500 = 8450$ litres',
          w: ['$9500$ hopes that the whole lead is in the genes', '$9050$ takes away $30\\%$ of the lead and should keep $30\\%$', '$2850$ multiplies the milk itself and not the lead'],
          an: "Eight thousand four hundred and fifty. The lead is fifteen hundred, and the daughters keep three tenths of it. The rest of that lead was good hay and good luck, and hay isn\'t passed on. " },
        { k: 'draw', h: 'One sack of seed, two beds',
          n: "Take one sack of mixed seed. Sow half in good soil, and half in poor. Inside each bed, every plant has the same soil. So all the differences there come from genes: heritability, one hundred percent. But look at the gap between the beds. Same sack, so that gap is all soil. Heritability inside groups says nothing about why two groups differ.",
          items: [
            ...[[70, '#5a3d24', 'good soil', 1, 1], [520, '#a9977a', 'poor soil', .5, 1.5]].flatMap(([x, c, s, k, at]) => [R(x, 430, 370, 62, { col: 'rgba(0,0,0,0)', fill: c, lw: .1, at }), T(x + 185, 515, s, { px: 21, col: 'ink', al: 'c', at }), ...SEEDS.flatMap((h, i) => { const X = x + 34 + 43 * i, H = n2(270 * h * k), g = ramp(.3, 2.6 + .2 * i); return [L(X, 430, X, `430-${H}*${g}`, { col: '#58c48a', w: 5, at, dur: .2 }), ...[.45, .75].flatMap(f => [-1, 1].map(d => L(X, `430-${n2(H * f)}*${g}`, `${X}+${d * 14}*${g}`, `430-${n2(H * f + 12)}*${g}`, { col: '#9fe0b6', w: 5, at, dur: .2 }))), O(X, `430-${H}*${g}`, `3+7*${g}`, 'gold', { at, dur: .2 })]; })]),
            T(255, 126, '$h^2 = 1$ in here', { px: 22, col: 'lime', al: 'c', at: 3 }), T(705, 250, '$h^2 = 1$ in here', { px: 22, col: 'lime', al: 'c', at: 3.4 }), ...[[70, 1], [520, .5]].map(([x, k]) => { const y = n2(430 - 270 * k * SEEDS.reduce((a, b) => a + b) / 8); return L(x, y, x === 70 ? 900 : 890, y, { col: 'red', w: 2.6, dash: [8, 7], at: 4 }); }), A(900, 316, 900, 217, 'red', { w: 3, hs: 10, at: 4 }), A(900, 222, 900, 318, 'red', { w: 3, hs: 10, at: 4 }), T(884, 190, 'all of it soil', { px: 22, col: 'red', al: 'r', at: 5 })] },
        { k: 'q', q: 'In a country where every child gets equally good food, the heritability of height', qn: 'Now every child in a country gets equally good food. What happens to the heritability of height?',
          o: ['it falls', 'it stays the same', 'it rises', 'it drops to zero'], c: 2, a: 'It rises',
          w: ['Food no longer makes any difference between children', 'So more of the differences that are left come from genes', 'It is a number about a group now, and not about a gene'],
          an: "It rises. No gene has changed. But food no longer makes a difference between children, so genes have a bigger share of what\'s left." },
        { k: 'tip', more: true, h: 'Where bad arithmetic led', p: 'In the United States some $60\\,000$ people were sterilised by law, “to stop bad genes”. By then it was known that most copies hide in healthy people, and that poverty runs in families too. Of all human variety, about $85\\%$ lies within any one population.',
          n: "In the United States some sixty thousand people were sterilised by law, to stop what were called bad genes. The Nazis studied those laws, and it ended in murder. And the sums were wrong. You\'ve just done them yourself." },
      ] },

      { t: 'Back to the island', sub: 'Put it together', s: [
        { k: 'xq', ctx: 'On Pingelap one person in $12$ sees no colours. The trait is recessive. In the rest of the world it is $1$ in $30\\,000$. In $1775$ about $20$ people survived the typhoon, and one of them carried a single copy. Take Hardy and Weinberg as a fair guide.',
          ctxn: 'Back to Pingelap. One in twelve sees no colours, and the trait is recessive. About twenty people survived the typhoon, one of them with a single copy.',
          parts: [
            { q: 'What share of the islanders today carries one copy?', qn: 'What share of the islanders today carries one copy?', m: 3, a: ['M1 $q = \\sqrt{\\frac1{12}} = 0.289$', 'M1 $p = 0.711$ and the carriers are $2pq$', 'A1 $2(0.711)(0.289) = 41\\%$'], an: 'The root of one twelfth is zero point two nine. Two p q gives forty one percent. And they see every colour.' },
            { q: 'What was $q$ just after the storm? How big is a typical step by luck in one generation of $20$?', qn: 'What was q just after the storm, and how big is a typical step by luck in one generation of twenty people?', m: 3, a: ['B1 One copy in $40$: $q = 2.5\\%$', 'M1 $\\sqrt{\\frac{pq}{2N}} = \\sqrt{\\frac{0.975\\times0.025}{40}}$', 'A1 $2.5\\%$: as big as $q$ itself'], an: 'One copy among forty: two and a half percent. And the typical step? Also two and a half percent. In one generation luck could double it, or wipe it out.' },
            { q: 'The trait has no advantage. Why did the allele not simply disappear?', qn: 'So why did the allele not simply disappear?', m: 2, a: ['B1 In so small a group luck outweighs a weak selection', 'B1 Most copies hide in carriers, where nothing acts on them'], an: 'In a group that small, luck is stronger than a little selection. And most copies sit in carriers, who notice nothing. That survivor was the chief, and he had many grandchildren.' } ] },
        { k: 'sum', h: 'What to keep', p: ['With no push, $p$ stays, and people come as $p^2 : 2pq : q^2$', 'Rare and recessive means hidden: $2pq$ is far bigger than $q^2$', 'Selection: $\\frac1{q\'} = \\frac1q + 1$ at its harshest. Two-sided: $\\hat q = \\frac s{s+t}$', 'Luck: steps of $\\sqrt{\\frac{pq}{2N}}$, and a new copy wins with $\\frac1{2N}$', '$R = h^2S$, and $h^2$ says nothing about gaps between groups'],
          n: "So, count copies. With no push, nothing changes. Selection moves what shows, and can\'t see what\'s hidden. Luck moves everything, most of all in small groups. And heritability is about differences inside one group. The lectures add twins and whole genomes." },
      ] },
    ],
  });
})();
