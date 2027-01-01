// Molecular Biology, topic 2. The message. One lesson for the topic (format: beyond/FORMAT.md §7).
// Colours: A gold, T blue, U violet, G lime, C rose. Old strands blue, new strands gold, RNA violet, machines lime, damage red.
(function () {
  const PI = Math.PI, n2 = v => +(+v).toFixed(3);
  const T = (x, y, s, o) => Object.assign({ t: 'text', x, y, s }, o), A = (x1, y1, x2, y2, col, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col }, o), L = (x1, y1, x2, y2, o) => Object.assign({ t: 'line', x1, y1, x2, y2 }, o);
  const O = (x, y, r, c, o) => Object.assign({ t: 'circle', x, y, r, col: c, fill: c }, o), P = (pts, o) => Object.assign({ t: 'path', pts }, o), R = (x, y, w, h, o) => Object.assign({ t: 'rect', x, y, w, h }, o);
  const pos = a => `((abs(${a})+(${a}))/2)`, cap = (a, m) => `(${m}-${pos(`${m}-(${a})`)})`, H = a => `((1+sign(${a}))/2)`;
  const ramp = (t0, d) => `((1-cos(${n2(PI)}*${cap(pos(`t-${n2(t0)}`) + '/' + d, 1)}))/2)`;      // 0 to 1, smoothly, from t0 on, in d seconds

  // letters as strokes, so that a tile with a letter can move
  const GL = { A: 'M-8 11L0 -11L8 11M-5 4H5', B: 'M-7 -11V11M-7 -11H1Q7 -11 7 -5.5Q7 0 1 0H-7M1 0Q8 0 8 5.5Q8 11 1 11H-7', C: 'M8 -7Q4 -11 0 -11Q-8 -11 -8 0Q-8 11 0 11Q4 11 8 7', D: 'M-7 -11V11H-1Q8 11 8 0Q8 -11 -1 -11Z', E: 'M7 -11H-6V11H7M-6 0H5', G: 'M8 -7Q4 -11 0 -11Q-8 -11 -8 0Q-8 11 0 11Q8 11 8 2H1', H: 'M-7 -11V11M7 -11V11M-7 0H7', I: 'M0 -11V11', L: 'M-6 -11V11H7', N: 'M-7 11V-11L7 11V-11', O: 'M0 -11Q-8.5 -11 -8.5 0Q-8.5 11 0 11Q8.5 11 8.5 0Q8.5 -11 0 -11Z', R: 'M-7 11V-11H1Q7 -11 7 -5Q7 1 1 1H-7M0 1L8 11', T: 'M-8 -11H8M0 -11V11', U: 'M-7 -11V3Q-7 11 0 11Q7 11 7 3V-11' };
  const BC = { A: 'gold', T: 'blue', U: 'violet', G: 'lime', C: 'rose' }, RC = 'M-14 -18H14Q18 -18 18 -14V14Q18 18 14 18H-14Q-18 18 -18 14V-14Q-18 -18 -14 -18Z';
  const tile = (c, x, y, o) => { const { s = 1, col, lw = 3, ...r } = o || {}; return { t: 'art', x, y, s, dur: .4, paths: [{ d: RC, fill: col || BC[c] }, { d: GL[c], col: '#0a1914', w: lw }], ...r }; };
  const row = (str, x, y, step, o) => [...str].map((c, i) => tile(c, n2(x + step * i), y, { s: n2((step - 4) / 36), ...(typeof o === 'function' ? o(i, c) : o) }));
  const mate = (s, rna) => [...s].map(c => ({ A: rna ? 'U' : 'T', T: 'A', G: 'C', C: 'G' }[c])).join('');

  // 1: a sentence of three-letter words
  const SEN = 'HEROLDDOGATEONEBIGREDBUN', WC = i => Math.floor(i / 3) % 2 ? 'blue' : 'gold', SX = 89;
  const lose = (y, a, n, at) => [...SEN].map((c, i) => i >= a && i < a + n ? tile(c, SX + 34 * i, `${y}+62*${ramp(.5, .9)}+900*${H('t-1.48')}`, { s: `0.85*(1.001-${ramp(.7, .8)})`, col: 'red', at }) : tile(c, i < a ? SX + 34 * i : `${SX + 34 * i}-${34 * n}*${ramp(1.5, 1.4)}`, y, { s: .85, col: WC(i), at }));
  const frames = (y, n, col, at) => Array.from({ length: n }, (_, g) => R(SX - 17 + 102 * g + 1, y - 21, 100, 42, { col, at: at + g * .06, dur: .4, lw: 3 }));

  // 2: the fork. It runs right at 36 px a second from x = 200; pieces of 150 px on the lower side
  const V = 36, F0 = 190, FK = `(${F0}+${V}*${cap('t', 17)})`, step = (x, tt, y1, y2, o) => L(x, y1, x, `${y1}+${n2(y2 - y1)}*${H(`t-${n2(tt)}`)}`, { w: 2, dur: .1, ...o });
  const xs = Array.from({ length: 41 }, (_, i) => 90 + 20 * i), tf = x => (x - F0) / V, frag = [1, 2, 3, 4].map(i => F0 + 150 * i);

  // 3: transcription
  const MR = 'GCAUGGCUUUUAAAUGAGC', DN = MR.replace(/U/g, 'T'), MX = 120, MP = 40, PV = 1.6;      // letters a second

  // 4: reads falling on a genome: 5% of the width each
  const rnd = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
  const miss = P => { let m = 0; for (let i = 0; i < 2000; i++) { const x = i / 2000; if (!P.some(p => x >= p && x < p + .05)) m++; } return m / 2000; };
  let READS = null; for (let k = 0; k < 4000 && !READS; k++) { const p = Array.from({ length: 60 }, () => rnd() * .95); if (Math.abs(miss(p.slice(0, 20)) - .37) < .006 && Math.abs(miss(p) - .05) < .005) READS = p; }
  const tops = []; const RL = READS.map(p => { let k = 0; while ((tops[k] || []).some(q => Math.abs(q - p) < .054)) k++; (tops[k] = tops[k] || []).push(p); return [80 + 800 * p, 436 - 15 * k]; });
  const gaps = P => { const G = []; let a = null; for (let i = 0; i <= 800; i++) { const x = i / 800, c = i === 800 || P.some(p => x >= p && x < p + .05); if (!c && a == null) a = i; if (c && a != null) { G.push([80 + a, 80 + i]); a = null; } } return G; };

  // 5: the CRISPR target: the strand the guide pairs with, and its partner
  const TG = 'GATTCGGATCAAGTCTGACATTGACC', CX = 64 + 16, CS = 32.6, cx = i => n2(CX + CS * i), GA = 3;
  const dna = (at, until, f) => [[TG, 372], [mate(TG), 424]].flatMap(([s, y]) => [...s].map((c, i) => { const q = f(i); return tile(c, q.x || cx(i), q.fall ? `${y}+50*${q.fall}` : y, { s: q.s || .78, at, until }); }));
  const cas = 'M-335 -30Q-350 -120 -210 -128Q0 -150 210 -128Q350 -120 335 -20Q330 96 200 104Q0 118 -200 104Q-335 96 -335 -30Z';

  const blob = 'M-46 0Q-50 -38 -8 -40Q46 -42 48 -2Q48 38 2 40Q-44 40 -46 0Z', hex = 'M0 -13L11 -6.5V6.5L0 13L-11 6.5V-6.5Z';
  const codon = (s, x, y, o) => row(s, x, y, 34, o);

  BVL.add('bi-t2', {
    title: 'The message',
    intro: 'Lose three letters of a gene and you may be fine. Lose one and the rest is rubbish. From that puzzle you get to how DNA is copied, how a cell builds a protein from it, and how we now copy, sequence and cut genes ourselves.',
    chapters: [
      { t: 'One letter or three', sub: 'A puzzle about spelling', s: [
        { k: 'draw', h: 'Count in threes',
          n: "Her old dog ate one big red bun. Every word has three letters, so I can leave out the spaces, and you just count in threes. Now lose one letter. Everything after it slides along, and from there on it's rubbish. Lose three letters in a row instead. Her dog ate one big red bun. Your genes are written like this, in words of three letters. So one lost letter can do far more harm than three.",
          items: [
            ...[...SEN].map((c, i) => tile(c, SX + 34 * i, 165, { s: .85, col: WC(i), at: i / 30 })), ...frames(165, 8, 'dim', 1),
            T(72, 240, 'one letter lost', { px: 20, col: 'red', at: 2 }), ...lose(285, 4, 1, 2), ...frames(285, 7, 'red', 3.3),
            T(72, 380, 'three letters lost', { px: 20, col: 'lime', at: 4 }), ...lose(425, 3, 3, 4), ...frames(425, 7, 'lime', 5)] },
        { k: 'pts', h: 'By the end you can', p: ['Say how a cell copies its DNA, and how well', 'Turn a gene into a protein, letter by letter', 'Say what a virus test really counts', 'Work out how often CRISPR breaks a gene'],
          n: "Today you'll copy the message, turn it into a protein by hand, find out what a virus test is counting, and then break a gene on purpose. That lost letter will come back." },
      ] },

      { t: 'Copying', sub: 'Each strand knows the other', s: [
        { k: 'draw', h: 'Two strands, one message',
          n: "Here is a strand of DNA: a backbone, and four letters, A, T, G and C. Each letter has one partner. A pairs with T, and G pairs with C. So from one strand you can always build the other. A and T are held by two weak bonds, G and C by three. And look at the arrows. The strands run in opposite directions, each from its five prime end to its three prime end. Mix those up, and nothing fits.",
          items: [
            A(118, 176, 850, 176, 'ink', { w: 6, hs: 18, at: 0 }), T(98, 176, "$5'$", { px: 24, al: 'r', at: 5.6 }), T(866, 176, "$3'$", { px: 24, at: 5.6 }), ...row('ATGGCTAAC', 160, 218, 80, (i) => ({ s: 1.6, at: .3 + i * .06 })),
            ...[...'TACCGATTG'].map((c, i) => tile(c, 160 + 80 * i, `372+170*(1-${ramp(.25 * i, .7)})`, { s: 1.6, at: 2, dur: .2 })),
            A(842, 414, 110, 414, 'ink', { w: 6, hs: 18, at: 3.4 }), T(866, 414, "$5'$", { px: 24, at: 6 }), T(90, 414, "$3'$", { px: 24, al: 'r', at: 6 }),
            ...[...'ATGGCTAAC'].flatMap((c, i) => ('AT'.includes(c) ? [-8, 8] : [-14, 0, 14]).map(d => L(160 + 80 * i + d, 254, 160 + 80 * i + d, 336, { col: 'AT'.includes(c) ? 'ink' : 'green', w: 3, dash: [2, 9], at: 4 }))),
            T(300, 476, 'A–T: 2 bonds', { px: 21, al: 'c', at: 4.3 }), T(620, 476, 'G–C: 3 bonds', { px: 21, al: 'c', col: 'green', at: 4.5 })] },
        { k: 'q', q: "Which strand pairs with $5'$-ATGC-$3'$?", qn: 'Which strand pairs with five prime, A T G C, three prime?',
          o: ["$5'$-TACG-$3'$", "$5'$-GCAT-$3'$", "$5'$-ATGC-$3'$", "$5'$-CGTA-$3'$"], c: 1, a: "$5'$-GCAT-$3'$",
          fig: [A(596, 220, 920, 220, 'ink', { w: 5, hs: 16 }), T(584, 220, "$5'$", { px: 23, al: 'r' }), T(928, 220, "$3'$", { px: 23 }), ...row('ATGC', 640, 258, 72, { s: 1.5 }), ...[0, 1, 2, 3].map(i => R(613 + 72 * i, 327, 54, 54, { col: 'dim', dash: [5, 5] })), A(912, 400, 590, 400, 'ink', { w: 5, hs: 16 })],
          w: ["The partners are $3'$-TACG-$5'$. Now write it from its $5'$ end", "$5'$-TACG-$3'$ has the right letters the wrong way round", 'ATGC pairs with nothing here: it is the same strand again'],
          an: 'G C A T. The partners are T, A, C, G, but that strand runs the other way, so from its five prime end you get G C A T. The first answer has the right letters, back to front. That is the mistake nearly everybody makes once.' },
        { k: 'draw', h: 'The fork',
          n: "To copy, a cell unzips the helix, and the place where it opens is the fork. The copying machine, D N A polymerase, adds letters at a three prime end only. On the upper strand that suits it: it just follows the fork. On the lower strand it has to work away from the fork. So it makes a short piece, comes back, and makes another. The pieces are sewn together afterwards. In the end each helix has one old strand and one new.",
          items: [
            L(`${FK}+60`, 290, 900, 290, { col: 'blue', w: 6, at: 0, dur: .3 }), L(`${FK}+60`, 316, 900, 316, { col: 'blue', w: 6, at: 0, dur: .3 }), L(80, 190, FK, 190, { col: 'blue', w: 6, at: 0, dur: .3 }), L(FK, 190, `${FK}+60`, 290, { col: 'blue', w: 6, at: 0, dur: .3 }), L(80, 416, FK, 416, { col: 'blue', w: 6, at: 0, dur: .3 }), L(FK, 416, `${FK}+60`, 316, { col: 'blue', w: 6, at: 0, dur: .3 }),
            ...xs.filter(x => x > 250).map(x => L(x, 290, x, `290+26*${H(`${x}-${FK}-60`)}`, { col: 'dim', w: 2, at: 0, dur: .1 })),
            A(80, 222, `${FK}-16`, 222, 'gold', { w: 6, hs: 17, at: 0, dur: .2 }), ...xs.filter(x => x < 790).map(x => step(x, tf(x) + .5, 190, 222, { col: 'dim', at: 0 })),
            ...[F0, ...frag].map((f, i) => i === 0 ? A(F0 - 4, 384, 84, 384, 'gold', { w: 6, hs: 17, at: 0, dur: .2 }) : A(`${f - 6}+900*(1-${H(`t-${n2(tf(f))}`)})`, 384, `${f - 6}-${cap(pos(`${V}*(t-${n2(tf(f))})`), 138)}+900*(1-${H(`t-${n2(tf(f))}`)})`, 384, 'gold', { w: 6, hs: 17, at: 0, dur: .1 })),
            ...xs.filter(x => x < 770).map(x => { const f = [F0, ...frag].find(q => q >= x); return step(x, f === F0 ? -1 : tf(f) + (f - x) / V, 416, 384, { col: 'dim', at: 0 }); }),
            T(92, 160, "$3'$", { px: 20, col: 'blue', al: 'c', at: 1 }), T(92, 446, "$5'$", { px: 20, col: 'blue', al: 'c', at: 1 }), T(430, 160, 'one smooth strand', { px: 20, col: 'gold', al: 'c', at: 2 }), T(430, 450, 'short pieces, made backwards', { px: 20, col: 'gold', al: 'c', at: 4 }), T(480, 502, 'blue: old   ·   gold: new', { px: 20, col: 'dim', al: 'c', at: 6 })] },
        { k: 'calc', h: 'How many places must it start?', q: 'A cell has $6.4\\times10^9$ letter pairs to copy in $8$ hours. A fork copies $50$ pairs a second, and each starting point opens two forks. How many starting points are needed?',
          qn: 'A cell has six point four thousand million letter pairs to copy, in eight hours. A fork copies fifty a second, and each starting point opens two forks. How many starting points does it need?',
          fig: [L(590, 200, 690, 200, { col: 'blue', w: 5 }), L(590, 214, 690, 214, { col: 'blue', w: 5 }), L(830, 200, 920, 200, { col: 'blue', w: 5 }), L(830, 214, 920, 214, { col: 'blue', w: 5 }), P([[690, 200], [715, 165], [805, 165], [830, 200]], { col: 'blue', w: 5 }), P([[690, 214], [715, 249], [805, 249], [830, 214]], { col: 'blue', w: 5 }), A(735, 207, 690, 207, 'gold', { w: 4 }), A(785, 207, 830, 207, 'gold', { w: 4 }), T(760, 285, 'one start, two forks', { px: 19, col: 'dim', al: 'c' }),
            ...[0, 1, 2, 3, 4].flatMap(i => [P([[596 + 66 * i, 380], [608 + 66 * i, 362], [638 + 66 * i, 362], [650 + 66 * i, 380]], { col: 'blue', w: 4, step: 2 }), P([[596 + 66 * i, 386], [608 + 66 * i, 404], [638 + 66 * i, 404], [650 + 66 * i, 386]], { col: 'blue', w: 4, step: 2 })]), T(760, 436, 'so: thousands at once', { px: 19, col: 'gold', al: 'c', step: 2 })],
          steps: [
            { s: 'One start: $\\dfrac{6.4\\times10^9}{100} = 6.4\\times10^7\\,\\text{s} \\approx 2$ years', why: 'two forks, so $100$ pairs a second', n: 'With one starting point it does a hundred a second, and that takes two years. You would be an embryo of one cell for a long time.' },
            { s: 'In $8\\,\\text{h}$: $100\\times28\\,800 = 2.88\\times10^6$ pairs', why: '$8\\times3600 = 28\\,800\\,\\text{s}$', n: 'In eight hours one starting point gets through about three million.' },
            { s: '$\\dfrac{6.4\\times10^9}{2.88\\times10^6} \\approx 2200$ starts', why: 'the least that will do', n: 'So at least two thousand two hundred. Real cells use tens of thousands.' } ] },
        { k: 'draw', h: 'One mistake in how many?',
          n: "How good is the copy? On its own, polymerase gets about one letter in a hundred thousand wrong. Then it checks the letter it has just put in, and that makes it a hundred times better. And a second team comes along behind and mends most of what's left: a thousand times better again. That's one mistake in ten thousand million letters. Picture sixteen thousand books, with one misprint.",
          items: [
            ...[[260, 5, 'rose', 1], [480, 7, 'gold', 2], [700, 10, 'lime', 3]].flatMap(([x, v, col, at], i) => [{ t: 'chart', x: x - 75, y: 150, w: 150, h: 290, vals: [v], max: 290 / 27, show: false, cols: [col], at, dur: 1.2 }, T(x, 440 - 27 * v - 28, `1 in $10^{${v}}$`, { px: 25, al: 'c', col, at: at + .4 })]),
            L(150, 441, 810, 441, { col: 'axis', w: 2, at: 0 }), ...[[260, 'polymerase'], [480, 'it checks itself'], [700, 'repair']].map(([x, s], i) => T(x, 470, s, { px: 21, col: 'dim', al: 'c', at: i + 1 }))] },
        { k: 'draw', h: 'How we know: weigh it',
          n: "One old strand, one new. How could anybody know? In nineteen fifty eight, Meselson and Stahl grew bacteria on heavy nitrogen, so all their D N A was heavy. It sinks to a low band in the tube. Then they moved them to light nitrogen. After one copying there was one band, exactly halfway. After two, there were two: halfway, and light. Only one old strand with one new strand gives you that.",
          items: [
            ...[180, 480, 780].flatMap((x, i) => [P([[x - 48, 260], [x - 48, 455], [x - 36, 488], [x, 500], [x + 36, 488], [x + 48, 455], [x + 48, 260]], { col: 'ink', w: 3, fill: 'rgba(140,200,255,.10)', at: [2, 5, 6][i] })]),
            L(138, 452, 222, 452, { col: 'blue', w: 13, at: 3 }), L(438, 388, 522, 388, { col: 'green', w: 13, at: 5.4 }), L(738, 388, 822, 388, { col: 'green', w: 13, at: 6.3 }), L(738, 322, 822, 322, { col: 'gold', w: 13, at: 6.6 }),
            T(112, 452, 'heavy', { px: 19, col: 'blue', al: 'r', at: 3 }), T(412, 388, 'halfway', { px: 19, col: 'green', al: 'r', at: 5.4 }), T(712, 388, 'halfway', { px: 19, col: 'green', al: 'r', at: 6.3 }), T(712, 322, 'light', { px: 19, col: 'gold', al: 'r', at: 6.6 }),
            ...[[180, 'b', 'b', 2], [444, 'b', 'g', 5], [516, 'g', 'b', 5], [690, 'b', 'g', 6], [750, 'g', 'g', 6], [810, 'g', 'g', 6], [870, 'g', 'b', 6]].flatMap(([x, a, b, at]) => [L(x - 9, 145, x - 9, 205, { col: a === 'b' ? 'blue' : 'gold', w: 7, at }), L(x + 9, 145, x + 9, 205, { col: b === 'b' ? 'blue' : 'gold', w: 7, at })]),
            T(180, 232, 'at the start', { px: 19, col: 'dim', al: 'c', at: 2 }), T(480, 232, 'one copying', { px: 19, col: 'dim', al: 'c', at: 5 }), T(780, 232, 'two copyings', { px: 19, col: 'dim', al: 'c', at: 6 })] },
      ] },

      { t: 'From gene to protein', sub: 'The cell counts in threes', s: [
        { k: 'draw', h: 'First a copy: messenger RNA',
          n: "The DNA stays in the nucleus. When a gene is wanted, R N A polymerase slides along it and copies one strand into a messenger. The messenger is R N A, which has U in place of T. Look what you get: it pairs with the lower strand, so it reads just like the upper one, with U for T. In our cells some stretches, the introns, are then cut out.",
          items: [
            T(100, 130, "DNA $5'$", { px: 20, col: 'dim', at: 0 }), ...row(DN, MX, 168, MP, (i) => ({ at: i * .03 })), ...row(mate(DN), MX, 270, MP, (i) => ({ at: .3 + i * .03 })), L(MX - 22, 142, MX + 18 * MP + 22, 142, { col: 'ink', w: 4, at: 0 }), L(MX - 22, 297, MX + 18 * MP + 22, 297, { col: 'ink', w: 4, at: .3 }), T(MX + 18 * MP + 22, 322, "$5'$", { px: 20, col: 'dim', al: 'r', at: .3 }), T(MX - 22, 322, "$3'$", { px: 20, col: 'dim', at: .3 }),
            { t: 'art', x: `${MX - 60}+${MP}*${PV}*${cap('t', 12.9)}`, y: 220, s: 1, at: 1, dur: .4, paths: [{ d: 'M-62 0Q-66 -88 0 -92Q66 -88 64 0Q64 92 0 94Q-64 92 -62 0Z', fill: 'rgba(228,238,178,.20)', col: 'lime', w: 3 }] },
            ...[...MR].map((c, i) => tile(c, MX + MP * i, `220+186*${ramp((i * MP + 60) / MP / PV + 1, 1)}+900*(1-${H(`t-${n2((i * MP + 60) / MP / PV - .08)}`)})`, { s: `0.001+1*${ramp((i * MP + 60) / MP / PV - .1, .3)}`, at: 1, dur: .1 })),
            T(100, 448, "messenger RNA $5'$", { px: 20, col: 'violet', at: 2 }), T(MX + 18 * MP + 20, 448, "$3'$", { px: 20, col: 'violet', al: 'r', at: 3 }), T(480, 496, 'the same as the upper strand, with U for T', { px: 20, al: 'c', at: 3 })] },
        { k: 'draw', h: 'Then the ribosome takes over',
          n: "Now the ribosome takes the messenger and looks for the first A U G. That is the start, and it also means methionine. Then it moves along, three letters at a time. G C U: alanine. U U U: phenylalanine. Triple A: lysine. And U G A means stop. The chain is let go, folds up, and goes to work. Each word of three is called a codon. There are sixty four of them for twenty amino acids, so most amino acids have several.",
          items: [
            L(MX - 22, 424, MX + 18 * MP + 22, 424, { col: 'violet', w: 4, at: 0 }), ...row(MR, MX, 398, MP, { at: 0 }),
            ...[[0, 0, 3.8, 1, 0], [3, 3, 6.8, 2, 3.8], [4, 4, 9.8, 3, 6.8], [5, 5, 12.8, 4, 9.8], [6, 6, 15.8, 5, 12.8]].map(([a, , x, n, from], i, all) => ({ t: 'art', x: `${MX + MP * (i ? all[i - 1][2] - .8 : -3)}+${i ? MP * 3 : MP * 6}*${ramp(.1, i ? .8 : 1.4)}`, y: 396, s: 1, at: a, until: i < 4 ? all[i + 1][0] : 7, dur: .1, paths: [{ d: 'M-82 -40Q-90 -108 -20 -112Q70 -116 84 -44Q86 -32 70 -30H-66Q-80 -30 -82 -40Z', fill: 'rgba(228,238,178,.16)', col: 'lime', w: 3 }, { d: 'M-70 32H72Q84 34 80 50Q66 76 0 76Q-66 76 -78 50Q-82 34 -70 32Z', fill: 'rgba(228,238,178,.16)', col: 'lime', w: 3 }] })),
            ...[['Met', 3, 1], ['Ala', 6, 3], ['Phe', 9, 4], ['Lys', 12, 5]].flatMap(([s, i, at]) => [...(i > 3 ? [L(MX + MP * (i - 3) + 34, 205, MX + MP * i - 34, 205, { col: 'ink', w: 6, at: at + .5 })] : []), { t: 'circle', x: `${MX + MP * i}+150*(1-${ramp(.3, .9)})`, y: `205-90*(1-${ramp(.3, .9)})`, r: 34, col: 'gold', fill: 'rgba(232,189,98,.28)', w: 3, at, dur: .2 }, T(MX + MP * i, 205, s, { px: 21, al: 'c', at: at + .55 })]),
            T(MX + MP * 15, 205, 'stop', { px: 23, al: 'c', col: 'red', at: 6 }), ...[2, 5, 8, 11, 14].map((i, j) => R(MX + MP * i - 20, 377, 120, 42, { col: j > 3 ? 'red' : 'ink', lw: 3, at: [1, 3, 4, 5, 6][j], dur: .4 })), T(480, 505, '$4\\times4\\times4 = 64$ codons', { px: 22, al: 'c', at: 9 })] },
        { k: 'calc', h: 'Be the ribosome', q: "A messenger is $5'$-CCAUGGAGUUUUAUUAGCA-$3'$. What protein does it make? And if its seventh letter, the A of GAG, turns into U?",
          qn: "The messenger on the board, please. Use the list of codons. What protein does it make? And what changes if the seventh letter, the A in G A G, turns into U?",
          fig: [['AUG', 'Met, start'], ['GAG', 'Glu'], ['GUG', 'Val'], ['UUU', 'Phe'], ['UAU', 'Tyr'], ['UAG', 'stop']].flatMap(([c, s], i) => [...codon(c, 640, 140 + 56 * i), T(745, 140 + 56 * i, s, { px: 22, col: i === 5 ? 'red' : 'ink' })]),
          steps: [
            { s: 'Find the start: CC **AUG** …', why: 'the first AUG, not the first letter', n: 'Find the first A U G. The two letters before it are not part of the protein.' },
            { s: 'AUG · GAG · UUU · UAU · UAG', why: 'in threes, until a stop', n: 'From there, count in threes until you meet a stop.' },
            { s: 'Met – Glu – Phe – Tyr', why: 'stop adds no amino acid', n: 'Methionine, glutamate, phenylalanine, tyrosine. Stop adds nothing.' },
            { s: 'GAG → GUG: Met – **Val** – Phe – Tyr', why: 'one amino acid changed', n: 'With the U, the second codon is G U G, valine. One amino acid is different. In your haemoglobin, exactly this change, glutamate to valine, is sickle cell disease.' } ] },
        { k: 'tip', warn: true, h: 'Where do you start?', wrong: 'Split the messenger into threes from its first letter.', p: 'Start at the first **AUG**. It sets the frame: every later codon follows from it.', strikeAt: 1,
          n: "The common slip is to cut the messenger into threes from its very first letter. Don't. The first A U G sets the count, and everything after depends on it." },
        { k: 'q', q: 'A gene codes for $200$ amino acids. Which change does the most harm?', qn: 'A gene codes for two hundred amino acids. Which of these changes probably does the most harm?',
          o: ['one letter lost, near the start', 'three letters in a row lost', 'GCU turned into GCC', 'one letter lost, in the last codon but one'], c: 0, a: 'One letter lost, near the start',
          fig: [...codon('GCU', 640, 190), A(745, 190, 785, 190, 'dim'), ...codon('GCC', 812, 190), T(742, 240, 'C: both alanine', { px: 20, al: 'c', col: 'dim' }), R(590, 330, 320, 34, { col: 'dim', fill: 'rgba(232,189,98,.18)' }), L(606, 324, 606, 370, { col: 'red', w: 5 }), L(894, 324, 894, 370, { col: 'red', w: 5 }), T(606, 390, 'A', { px: 22, col: 'red', al: 'c' }), T(894, 390, 'D', { px: 22, col: 'red', al: 'c' }), T(590, 312, 'start', { px: 18, col: 'dim' }), T(910, 312, 'stop', { px: 18, col: 'dim', al: 'r' })],
          w: ['Every codon after the gap is misread, and a stop turns up after about $21$ of them', 'Three lost: one amino acid fewer, and the rest is right', 'GCC is alanine too: a silent change', 'Near the end, almost all of the protein is already made'],
          an: "One letter, near the start. That's our sentence again: everything after it is misread. Three of the sixty four codons mean stop, so a wrong stop soon turns up, after about twenty one. Three letters lost costs one amino acid. Even that can hurt: it's the most common cause of cystic fibrosis." },
        { k: 'draw', h: 'Which genes are on?',
          n: "Every cell in you has the whole message. So why isn't your liver a brain? Because most genes are switched off. Here's the first switch anybody understood, in the gut bacterium E. coli. These genes are for eating milk sugar, and a repressor sits on the D N A and blocks the way. Now milk sugar arrives. It pulls the repressor off, the polymerase gets through, and the tools are made. No sugar, no tools.",
          items: [
            L(60, 404, 900, 404, { col: 'blue', w: 6, at: 0 }), L(60, 424, 900, 424, { col: 'blue', w: 6, at: 0 }), ...Array.from({ length: 42 }, (_, i) => L(70 + 20 * i, 404, 70 + 20 * i, 424, { col: 'dim', w: 2, at: 0 })),
            R(430, 396, 440, 36, { col: 'gold', fill: 'rgba(232,189,98,.3)', lw: 3, at: 4 }), T(650, 466, 'genes for eating milk sugar', { px: 21, col: 'gold', al: 'c', at: 4 }),
            { t: 'art', x: 200, y: 362, s: 1.15, at: 4, until: 6, dur: .5, paths: [{ d: blob, fill: 'rgba(228,238,178,.3)', col: 'lime', w: 3 }] }, T(185, 290, 'polymerase, waiting', { px: 20, col: 'lime', al: 'c', at: 4.3, until: 6 }),
            { t: 'art', x: 345, y: 372, s: .95, at: 4.5, until: 6, dur: .5, paths: [{ d: blob, fill: 'rgba(246,165,138,.45)', col: 'rose', w: 3 }] }, T(370, 466, 'repressor', { px: 20, col: 'rose', al: 'c', at: 4.6, until: 6 }),
            { t: 'art', x: `860-505*${ramp(.1, 1.9)}`, y: `160+166*${ramp(.1, 1.9)}`, s: 1.3, at: 5, until: 6, dur: .2, paths: [{ d: hex, fill: 'violet', col: 'ink', w: 2 }] }, ...[[760, 130], [830, 200], [700, 180]].map(([x, y], i) => ({ t: 'art', x: `${x}+12*sin(t+${i})`, y: `${y}+9*cos(1.3*t+${i})`, s: 1.3, at: 5, dur: .3, paths: [{ d: hex, fill: 'violet', col: 'ink', w: 2 }] })), T(765, 246, 'milk sugar', { px: 20, col: 'violet', al: 'c', at: 5 }),
            { t: 'art', x: `345+35*${ramp(.1, 1.6)}`, y: `372-195*${ramp(.1, 1.6)}`, rot: `-25*${ramp(.1, 1.6)}`, s: .95, at: 6, dur: .1, paths: [{ d: blob, fill: 'rgba(246,165,138,.45)', col: 'rose', w: 3 }, { d: 'M16 -54L29 -47V-33L16 -26L3 -33V-47Z', fill: 'violet', col: 'ink', w: 2 }] },
            { t: 'art', x: `200+620*${ramp(1.4, 5)}`, y: 362, s: 1.15, at: 6, dur: .1, paths: [{ d: blob, fill: 'rgba(228,238,178,.3)', col: 'lime', w: 3 }] }, L(`430+370*0`, 330, `430+${pos(`620*${ramp(1.4, 5)}-250`)}`, 330, { col: 'violet', w: 6, at: 6, dur: .1 }), T(445, 302, 'messenger', { px: 20, col: 'violet', at: 6.6 })] },
        { k: 'q', q: 'A nerve cell makes no insulin because', qn: 'A nerve cell makes no insulin. Why not?',
          o: ['it has lost the insulin gene', 'the gene is there, but switched off', 'it has no ribosomes', 'the gene there has a frameshift'], c: 1, a: 'The gene is there, but switched off',
          fig: [{ t: 'art', x: 700, y: 290, s: 1.1, paths: [{ d: 'M-46 -20Q-60 -60 -96 -84Q-52 -76 -30 -50Q-22 -90 -40 -124Q0 -96 2 -54Q30 -84 66 -96Q50 -60 42 -28Q56 -4 110 -2Q160 0 200 60Q160 24 108 20Q60 22 40 34Q40 70 74 104Q28 88 10 52Q-10 84 -52 104Q-30 66 -32 38Q-66 46 -104 32Q-64 20 -46 -20Z', fill: 'rgba(140,200,255,.25)', col: 'blue', w: 3 }] }, { t: 'circle', x: 700, y: 290, r: 25, col: 'gold', fill: 'rgba(232,189,98,.3)' }, T(700, 290, 'DNA', { px: 17, al: 'c' }), T(745, 440, 'a nerve cell', { px: 20, col: 'dim', al: 'c' })],
          w: ['Nearly every cell carries all the DNA', 'Cells differ in which genes are on', 'Without ribosomes it could make no protein at all'],
          an: "The gene is there, switched off. Cells don't have different messages. They use different pages of the same one. And without ribosomes a cell couldn't make any protein at all." },
        { k: 'tip', more: true, h: 'Which came first?', p: 'DNA is needed to make proteins, and proteins to copy DNA. The place in the ribosome where the chain is joined is made of **RNA** alone. RNA can carry a message *and* do chemistry. So perhaps RNA came before both.',
          n: "A riddle before we go on. You need D N A to make proteins, and proteins to copy D N A. So which came first? In the year two thousand people saw the ribosome atom by atom. The spot that joins the chain is pure R N A. So perhaps, once, R N A did both jobs." },
      ] },

      { t: 'Copying on purpose', sub: 'PCR', s: [
        { k: 'draw', h: 'Hot, cool, warm',
          n: "You have one copy of a gene, and you need millions. This is P C R, which Kary Mullis thought of while driving at night. Heat it to ninety five degrees, and the strands come apart. Cool it to about fifty five, and two short primers stick, one at each end of the piece you want. Warm it to seventy two, and a polymerase from a hot spring fills in the rest. Now you have two. Do it again, and you have four.",
          items: [
            ...[[0, 2, '0'], [2, 99, ramp(.3, 1.4)]].flatMap(([at, until, r]) => [L(70, `296-96*${r}`, 590, `296-96*${r}`, { col: 'blue', w: 7, at, until, dur: .1 }), L(70, `322+96*${r}`, 590, `322+96*${r}`, { col: 'blue', w: 7, at, until, dur: .1 })]),
            T(70, 172, "$5'$", { px: 20, col: 'blue', at: 2.6 }), T(590, 172, "$3'$", { px: 20, col: 'blue', al: 'r', at: 2.6 }), T(70, 448, "$3'$", { px: 20, col: 'blue', at: 2.6 }), T(590, 448, "$5'$", { px: 20, col: 'blue', al: 'r', at: 2.6 }),
            L(590, `226+70*(1-${ramp(0, .8)})`, 520, `226+70*(1-${ramp(0, .8)})`, { col: 'rose', w: 8, at: 3, dur: .1 }), L(70, `392-70*(1-${ramp(0, .8)})`, 140, `392-70*(1-${ramp(0, .8)})`, { col: 'rose', w: 8, at: 3, dur: .1 }), T(330, 309, 'primers', { px: 21, col: 'rose', al: 'c', at: 3, until: 4 }), A(385, 300, 500, 244, 'rose', { w: 2, hs: 9, at: 3.3, until: 4 }), A(280, 318, 150, 374, 'rose', { w: 2, hs: 9, at: 3.3, until: 4 }),
            A(514, 226, `514-430*${ramp(.2, 3)}`, 226, 'gold', { w: 7, hs: 18, at: 4, dur: .1 }), A(146, 392, `146+430*${ramp(.2, 3)}`, 392, 'gold', { w: 7, hs: 18, at: 4, dur: .1 }), T(330, 309, 'two, where there was one', { px: 22, col: 'gold', al: 'c', at: 5 }),
            A(680, 470, 680, 130, 'axis', { w: 2, hs: 10, at: 1 }), L(680, 470, 915, 470, { col: 'axis', w: 2, at: 1 }), T(694, 130, 'temperature, °C', { px: 18, col: 'dim', at: 1 }), T(915, 492, 'time', { px: 18, col: 'dim', al: 'r', at: 1 }),
            P([[682, 440], [700, 175], [750, 175]], { col: 'red', w: 4, at: 2 }), T(725, 198, '95', { px: 22, col: 'red', al: 'c', at: 2.3 }), P([[750, 175], [766, 375], [820, 375]], { col: 'blue', w: 4, at: 3 }), T(793, 398, '55', { px: 22, col: 'blue', al: 'c', at: 3.3 }), P([[820, 375], [832, 290], [900, 290]], { col: 'gold', w: 4, at: 4 }), T(866, 268, '72', { px: 22, col: 'gold', al: 'c', at: 4.3 })] },
        { k: 'draw', h: 'Doubling is fast',
          n: "Two, four, eight. It looks harmless. But ten rounds make about a thousand copies out of one. Twenty make a million. Thirty make a thousand million, and that's an afternoon in the lab. One hair root holds enough D N A to start with.",
          items: [
            ...[0, 1, 2, 3, 4, 5, 6].flatMap(n => { const N = 2 ** n, w = [1, 1, 2, 2, 4, 4, 8][n], x0 = [90, 140, 190, 250, 325, 425, 540][n]; return Array.from({ length: N }, (_, i) => O(x0 + 13 * (i % w), 440 - 15 * Math.floor(i / w), 5, n === 6 ? 'gold2' : 'gold', { at: n * .28, dur: .3 })); }),
            ...[[90, 1], [140, 2], [196, 4], [256, 8], [344, 16], [444, 32], [585, 64]].map(([x, v], i) => T(x, 472, '' + v, { px: 19, col: 'dim', al: 'c', at: i * .28 })), L(70, 454, 650, 454, { col: 'axis', w: 2, at: 0 }), T(70, 505, 'copies after each round', { px: 19, col: 'dim', at: .5 }),
            ...[[2, 10, 'about $10^3$', 170], [3, 20, 'about $10^6$', 270], [4, 30, 'about $10^9$', 370]].flatMap(([at, n, s, y]) => [R(690, y - 40, 220, 80, { col: 'gold', fill: 'rgba(232,189,98,.1)', at }), T(706, y - 16, n + ' rounds', { px: 19, col: 'dim', at }), T(706, y + 14, s, { px: 25, col: 'gold', at: at + .2 })])] },
        { k: 'calc', h: 'What a virus test counts', q: 'A machine runs PCR on two swabs and watches the copies glow. A crosses the line after $22$ rounds, B after $27$. How much more virus was on swab A? What if each round copies only $90\\%$ of the pieces?',
          qn: 'A machine runs P C R on two swabs and watches the copies glow. Swab A crosses the line after twenty two rounds, swab B after twenty seven. How much more virus was on A? And what if each round copies only ninety percent of the pieces?',
          fig: [{ t: 'graph', x: 610, y: 150, w: 290, h: 290, xr: [14, 36], yr: [0, 1.08], xt: [[22, '22'], [27, '27'], [34, '34']], fns: [{ f: '1/(1+4*2^(22-x))', col: 'rose', w: 4 }, { f: '1/(1+4*2^(27-x))', col: 'blue', w: 4 }] }, L(610, 386.3, 900, 386.3, { col: 'ink', w: 2, dash: [6, 6] }), T(622, 368, 'the line', { px: 18 }), T(622, 134, 'glow', { px: 18, col: 'dim' }), T(900, 480, 'rounds', { px: 18, col: 'dim', al: 'r' }), T(708, 200, 'A', { px: 24, col: 'rose' }), T(838, 290, 'B', { px: 24, col: 'blue' }), { t: 'brace', x1: 715.5, y1: 412, x2: 781.4, y2: 412, step: 0 }],
          steps: [
            { s: 'B needed $27 - 22 = 5$ more rounds', why: 'both cross with the same number of copies', n: 'At the line both tubes hold the same number of copies. B took five more rounds to get there.' },
            { s: 'Perfect doubling: $2^5 = 32$ times as much on A', why: 'each round is a factor of $2$', n: 'Each round is a factor of two, so A had thirty two times as much. Few rounds means a lot of virus. People get that backwards.' },
            { s: 'At $90\\%$: $1.9^5 = 24.8$ times', why: '$N = N_0(1+e)^n$ with $e = 0.9$', n: 'If only ninety percent are copied, a round multiplies by one point nine, not two. Then it is about twenty five times.' } ] },
      ] },

      { t: 'Reading it all', sub: 'Sequencing by brute force', s: [
        { k: 'draw', h: 'Rain on a road',
          n: "To sequence a genome, machines take millions of short pieces from random places. A computer fits them together by their overlaps. Picture rain on a road. Let the pieces together be as long as the genome. You might think that's enough. But look at the red: over a third was never hit, while other spots were hit three times. Three times as many, and five percent is still missing.",
          items: [
            L(80, 466, 880, 466, { col: 'blue', w: 12, at: 0 }), T(80, 498, 'the genome', { px: 20, col: 'blue', at: 0 }),
            ...RL.map(([x, y], i) => L(n2(x), `${y}-320*(1-${ramp(i < 20 ? .14 * i : .05 * (i - 20), .8)})`, n2(x + 40), `${y}-320*(1-${ramp(i < 20 ? .14 * i : .05 * (i - 20), .8)})`, { col: i < 20 ? 'gold' : 'rgba(228,238,178,.8)', w: 8, at: i < 20 ? 2 : 6, dur: .1 })),
            ...gaps(READS.slice(0, 20)).map(([a, b]) => L(a + 3, 466, b - 3, 466, { col: 'red', w: 12, at: 5, until: 6, dur: .4 })), ...gaps(READS).map(([a, b]) => L(a + 2, 466, b - 2, 466, { col: 'red', w: 12, at: 6.5, dur: .4 })),
            T(880, 498, 'once over: $37\\%$ missed', { px: 22, col: 'red', al: 'r', at: 5, until: 6 }), T(880, 498, 'three times over: $5\\%$ missed', { px: 22, col: 'red', al: 'r', at: 6.3 })] },
        { k: 'eq', h: 'How much is missed?', lines: ['c = \\frac{NL}{G}', 'P(\\text{missed}) = \\left(1-\\frac LG\\right)^N \\approx e^{-c}', 'c = 30:\\quad 3.2\\times10^9\\times e^{-30} \\approx 0.0003'], box: 1, at: [0, 2, 4],
          note: '$c$: coverage. $N$ pieces of $L$ letters, a genome of $G$.',
          n: "Call c the coverage: how many times over you have covered the genome. One piece misses your letter with probability one minus L over G. All of them must miss it, so that's to the power N, and that is very nearly e to the minus c. With c equal to thirty you miss, on average, not even one letter in the whole human genome. What still hurts is long repeats, where a piece fits in many places." },
        { k: 'q', q: 'You may miss only $1$ letter in $10\\,000$. Which coverage do you need?', qn: 'You may miss only one letter in ten thousand. Which coverage do you need?',
          o: ['about $4$', 'about $9$', 'about $100$', '$10\\,000$'], c: 1, a: '$c = \\ln 10\\,000 = 9.2$',
          fig: [{ t: 'graph', x: 620, y: 150, w: 280, h: 290, xr: [0, 10], yr: [0, 1.05], xt: [1, 3, 5, 7, 9], fns: [{ f: 'exp(-x)', col: 'red', w: 4 }], trace: { f: 0, x: '4.8-4.6*cos(0.6*t)' } }, T(634, 134, 'share missed', { px: 18, col: 'dim' }), T(900, 480, 'coverage', { px: 18, col: 'dim', al: 'r' })],
          w: ['$e^{-c} = 10^{-4}$, so $c = \\ln 10^4 = 9.2$', '$4$ takes the logarithm to base ten', '$e^{-4}$ still misses nearly $2\\%$'],
          an: "About nine. E to the minus c must be one in ten thousand, so c is the natural log of ten thousand, nine point two. Four is the log to base ten, and it would still miss nearly two percent." },
      ] },

      { t: 'Cutting it', sub: 'CRISPR, and the lost letter', s: [
        { k: 'draw', h: 'A guide and a pair of scissors',
          n: "Bacteria keep scraps of the viruses that attacked them, like a wanted list. A protein called Cas nine carries a copy, and looks for a match. Here it slides along. Twenty letters fit, so it stops, and cuts both strands. In twenty twelve Doudna and Charpentier showed that you can write those twenty letters yourself. And then? The cell glues the ends together, in a hurry, and often drops a letter or two.",
          items: [
            ...dna(0, 3.6, i => ({})), ...dna(3.6, 5.3, i => i >= 20 ? { x: `${cx(i)}+30*${ramp(0, .6)}` } : {}), ...dna(5.3, 99, i => i === 20 ? { x: `${cx(i)}+30*(1-${ramp(0, .8)})`, fall: `(${ramp(.1, .9)}+20*${H('t-1.08')})`, s: `0.78*(1.001-${ramp(.3, .8)})` } : i > 20 ? { x: `${cx(i)}+30-${n2(30 + CS)}*${ramp(.6, 1)}` } : {}),
            { t: 'art', x: `150+${n2(cx(12.5) - 150)}*${ramp(2, 3)}`, y: 350, s: 1, at: 1, until: 5, dur: .5, paths: [{ d: cas, fill: 'rgba(228,238,178,.13)', col: 'lime', w: 3 }] }, T(cx(12.5), 190, 'Cas9', { px: 22, col: 'lime', al: 'c', at: 2.6, until: 5 }),
            ...[...mate(TG.slice(3, 23), true)].map((c, j) => tile(c, `${n2(cx(3 + j) - cx(12.5) + 150)}+${n2(cx(12.5) - 150)}*${ramp(2, 3)}`, `262+58*${ramp(5.4, .7)}`, { s: .78, at: 1, until: 5, dur: .4 })),
            T(cx(12.5), 238, 'guide RNA: 20 letters', { px: 20, col: 'violet', al: 'c', at: 2.6, until: 5 }),
            L(cx(19.5), 340, cx(19.5), 456, { col: 'red', w: 5, at: 3.3, until: 5 }), T(cx(19.5), 258, 'one letter gone,', { px: 24, col: 'red', al: 'c', at: 6 }), T(cx(19.5), 302, 'and the rest slides along', { px: 24, col: 'red', al: 'c', at: 6 }), A(cx(19.5), 320, cx(19.5), 348, 'red', { at: 6 })] },
        { k: 'q', q: 'The glue loses $1$ to $9$ letters, all equally likely. You cut both copies of a gene. How often are both broken?', qn: 'The glue loses a few letters. Suppose every number from one to nine is equally likely. You cut both copies of a gene. How often does the count of threes go wrong in both?',
          o: ['$\\dfrac13$', '$\\dfrac49$', '$\\dfrac23$', '$\\dfrac19$'], c: 1, a: '$\\left(\\frac23\\right)^2 = \\frac49$',
          fig: [T(760, 150, 'letters lost', { px: 20, col: 'dim', al: 'c' }), { t: 'cells', x: 655, y: 175, cell: 70, px: 28, rows: [[1, 2, 3], [4, 5, 6], [7, 8, 9]], cols: [['red', 'red', 'lime'], ['red', 'red', 'lime'], ['red', 'red', 'lime']] }, T(760, 412, 'red: the count goes wrong', { px: 19, col: 'red', al: 'c' })],
          w: ['Only multiples of $3$ keep the count: one in three', 'One copy broken: $\\frac23$. Both: $\\frac23\\times\\frac23$', '$\\frac19$ is both copies still counting right'],
          an: "Four ninths. Lose three, or six, and the count of threes survives, as it did with the dog. That's one in three. So one copy breaks two times in three, and both, two thirds squared. Two thirds is for one copy only." },
        { k: 'tip', more: true, h: 'Can, and may', p: '2023: the first CRISPR medicine, for sickle cell disease. It cuts a switch in blood cells, so the body makes its haemoglobin from before birth again. 2018: twins born from changed **embryos**. That change goes to their children too.',
          n: "In twenty twenty three the first CRISPR medicine was approved, for sickle cell disease. It doesn't mend the letter. It breaks a switch, so the blood goes back to the haemoglobin it made before birth. That changes one person, who said yes. In twenty eighteen a scientist changed embryos. Their children will inherit it, and nobody could ask them. He went to prison." },
        { k: 'xq', ctx: "A messenger is $5'$-GGAUGGAGUAUUUUUAACC-$3'$. Use the list of codons.", ctxn: 'Here is the whole of a short messenger, and the codons you need.',
          fig: [['AUG', 'Met'], ['GAG', 'Glu'], ['UAU', 'Tyr'], ['UUU', 'Phe'], ['UAA', 'stop']].flatMap(([c, s], i) => { const x = i < 3 ? 580 : 808, y = 392 + 50 * (i % 3); return [...row(c, x, y, 30), T(x + 84, y, s, { px: 20, col: i === 4 ? 'red' : 'ink' })]; }),
          parts: [
            { q: 'Which protein does it make?', qn: 'Which protein does it make?', m: 2, a: ['M1 Start at AUG: AUG GAG UAU UUU UAA', 'A1 Met – Glu – Tyr – Phe'], an: 'Start at the A U G, not at the G G. Methionine, glutamate, tyrosine, phenylalanine, stop.' },
            { q: 'One changed letter leaves only two amino acids. Which?', qn: 'One changed letter leaves a protein of only two amino acids. Which letter?', m: 2, a: ['M1 The third codon, UAU, must become a stop', 'A1 Its last letter: U to A gives UAA'], an: 'The third codon has to turn into a stop. U A U needs only its last letter changed, to A.' },
            { q: 'PCR from $5$ copies of the gene, $20$ perfect rounds: how many?', qn: 'P C R starts from five copies of the gene and runs twenty perfect rounds. How many copies?', m: 2, a: ['M1 $5\\times2^{20}$', 'A1 $5.2\\times10^6$'], an: 'Five times two to the twenty: about five million.' },
            { q: 'A primer of $10$ letters: how many places in $6.4\\times10^9$ letters fit by chance? Is it long enough?', qn: 'A primer has only ten letters. In how many places among six point four thousand million does it fit by chance? Is it long enough?', m: 3, a: ['M1 $\\dfrac{6.4\\times10^9}{4^{10}}$', 'A1 About $6100$ places', 'B1 No: it takes at least $17$ letters to drop below one'], an: 'Divide by four to the ten: about six thousand one hundred places. Hopeless. You need at least seventeen letters, and people use about twenty.' } ] },
        { k: 'sum', p: ['A with T, G with C, and the strands run opposite ways', 'A fork copies one side smoothly, the other in pieces', 'Start at AUG, count in threes, end at a stop', 'PCR: $N = N_0(1+e)^n$; few rounds means a lot at the start', 'Coverage $c$ misses a share $e^{-c}$', 'CRISPR cuts; the cell’s own glue breaks the gene'],
          n: "So, back to the dog and the bun. The cell counts in threes from the first A U G, and has no way of noticing that it slipped. That's why one lost letter is worse than three. And it's why a quick cut, and some careless glue, is enough to switch a gene off." },
      ] },
    ],
  });
})();
