// Theory of computation, topic 4: information and space (one long lesson, FORMAT.md section 7).
// Colours: the thing being measured gold, memory and paper blue, what fits or wins green, waste, loss and the enemy rose.
(function () {
  'use strict';
  const text = (x, y, s, col, px, al, at, more) => Object.assign({ t: 'text', x, y, s, col, px: px || 19, al: al || 'c', at }, more || {});
  const art = (x, y, paths, at, more) => Object.assign({ t: 'art', x, y, paths, at }, more || {});
  const line = (x1, y1, x2, y2, col, at, more) => Object.assign({ t: 'line', x1, y1, x2, y2, col, at }, more || {});
  const arrow = (x1, y1, x2, y2, col, at, more) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, at }, more || {});
  const rect = (x, y, w, h, col, fill, at, more) => Object.assign({ t: 'rect', x, y, w, h, col, fill, at }, more || {});
  const circle = (x, y, r, col, fill, at, more) => Object.assign({ t: 'circle', x, y, r, col, fill, at }, more || {});
  const cells = (x, y, cell, rows, at, more) => Object.assign({ t: 'cells', x, y, cell, rows, at }, more || {});
  const brace = (x1, y1, x2, y2, at, more) => Object.assign({ t: 'brace', x1, y1, x2, y2, at }, more || {});
  const S = (c, sp) => `(0.5+0.5*tanh(${sp || 6}*(t-${c})))`;

  // television snow: four frames of white dots, 20 by 20
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const FR = Array.from({ length: 4 }, () => Array.from({ length: 400 }, () => rnd() < .5));
  const snow = f => f.map((on, i) => on ? `M${i % 20 * 13} ${Math.floor(i / 20) * 13}h13v13h-13Z` : '').join('');
  const F4 = '(floor(4*t)-4*floor(t))', HORSE = 'M-30 -8Q-10 -15 12 -9L24 -31L30 -36L32 -30L42 -20L38 -14L29 -17L25 4L23 30H16L13 10H-14L-18 30H-25L-26 8Q-33 4 -36 20L-42 18Q-41 -3 -30 -8Z';
  const HX = i => 106 + 107 * i;     // the winner is horse 3 (index 2)
  const when = { 4: 4, 5: 4, 6: 4, 7: 4, 0: 6, 1: 6, 3: 8 };

  // the eight files of 3 bits and the seven shorter ones
  const LONG = ['000', '001', '010', '011', '100', '101', '110', '111'], SHORT = ['00', '01', '10', '11', '0', '1', 'empty'];
  const FY = i => 148 + 48 * i;

  // ten lamps counting: starts at 980 so the first pattern comes back while we watch
  const T10 = '(floor(4*t)+980)', lamp = i => `17.5*(floor(${T10}/${2 ** (9 - i)})-2*floor(${T10}/${2 ** (10 - i)}))`;

  // a game with three moves and three choices each, walked line by line
  const L27 = '(floor(2.5*t)-27*floor(2.5*t/27))', NX = i => 60 + 23 * i;
  const d1 = `floor(${L27}/9)`, d2 = `floor(${L27}/3)`, X1 = `(60+23*(9*${d1}+4))`, X2 = `(60+23*(3*${d2}+1))`, X3 = `(60+23*${L27})`;
  const D2 = `(${d2}-3*${d1})`, D3 = `(${L27}-3*${d2})`;

  // Savitch: at level k the piece being worked on
  const SV = k => { const w = 800 / 2 ** k, i = `floor((1.6*t-16*floor(t/10))/${2 ** (4 - k)})`; return [`80+${w}*${i}`, `${80 + w}+${w}*${i}`]; };

  // the map of what lies in what; m = 0 draws it sentence by sentence, -1 all at once
  const MAP = m => [[50, 110, 440, 400, 'dim', null, 'EXP', 'chess on $n\\times n$', 6], [85, 160, 370, 315, 'blue', 'rgba(140,200,255,.06)', 'PSPACE', 'formula game', 4], [125, 215, 290, 220, 'rose', 'rgba(246,165,138,.06)', 'NP', 'sudoku', 3]]
    .flatMap(([x, y, w, h, c, f, a, b, at]) => { const k = m < 0 ? 0 : at; return [rect(x, y, w, h, c, f, k), text(x + 20, y + 25, a, c, 21, 'l', k), text(x + w - 18, y + 25, b, c, 17, 'r', k + .3)]; })
    .concat([rect(170, 275, 200, 120, 'green', 'rgba(150,220,150,.1)', m < 0 ? 0 : 1), text(270, 322, 'P', 'green', 28, 'c', m < 0 ? 0 : 1), text(270, 358, 'sorting', 'green', 17, 'c', m < 0 ? .3 : 2)]);

  BVL.add('tc-t4', {
    title: 'Information and space',
    intro: 'How much is really in a message, why no program can shrink every file, and what a machine can do with paper it may wipe and use again. From bits of surprise to the hardest games.',
    chapters: [
      { t: 'Two pictures down a phone line', sub: 'Same size, not the same amount', s: [
        { k: 'draw', h: 'Describe them to me',
          n: "Two pictures, the same size, four hundred dots each. Describe them to me over the phone. The first is black all over. Done, in three words. The second is snow, from an old television. Now you're stuck. Black, white, white, black, dot after dot, four hundred times. Both files are the same size, but one holds far more. So how much is really in a message?",
          items: [
            rect(150, 120, 260, 260, 'ink', '#000000', 0), rect(560, 120, 260, 260, 'ink', '#1a2723', 0),
            ...FR.map((f, k) => art(560, 120, [{ d: snow(f), fill: '#dfe6da' }], 0, { s: `(1-sign(abs(${F4}-${k})))+0.0001`, until: 5 })),
            art(560, 120, [{ d: snow(FR[0]), fill: '#dfe6da' }], 5, { dur: .3 }),
            art('560+13*(floor(7*t)-20*floor(7*t/20))', '120+13*floor(7*t/20)', [{ d: 'M-1 -1H14V14H-1Z', col: 'gold', w: 4 }], 6),
            text(280, 418, '“black all over”', 'green', 24, 'c', 3), text(280, 455, 'a handful of letters', 'dim', 19, 'c', 3.3),
            text(690, 418, FR[0].slice(0, 12).map(b => (b ? 1 : 0)).join(' ') + ' …', 'rose', 24, 'c', 6), text(690, 455, '400 dots, 400 answers', 'dim', 19, 'c', 6.5),
            text(480, 505, 'how much is really in there?', 'gold', 24, 'c', 8) ] },
        { k: 'pts', h: 'Two things a computer pays with', p: ['Signs: how few bits will carry a message?', 'The shortest description of one single thing', 'Paper: memory, which you can wipe and use again', 'Games: a move for every move'], at: [1, 2, 3, 4],
          n: "Today we count two prices. First, signs: how few will do? Then the shortest description of one single file. Then paper, which can be wiped. And last, games, where that wiping decides everything." } ] },

      { t: 'Surprise, in bits', sub: 'Shannon, 1948', s: [
        { k: 'draw', h: 'Which horse won?',
          n: "News is worth what it rules out. Eight horses, all equally good, and one has won. Ask me yes or no questions. Is it in the first four? Yes, half of them are out. Three or four? Yes, half again. Number three? Yes, your winner. Three halvings, so the news was worth three bits. A thing with chance p takes log two of one over p. That's its surprise.",
          items: [
            ...Array.from({ length: 8 }, (_, i) => art(HX(i), i === 2 ? `190-5*abs(sin(5*t))*${S(.1)}` : 190, [{ d: HORSE, fill: '#b98a56', col: 'ink', w: 2 }], 1 + .06 * i, when[i] ? { until: when[i] + .3, dim: true } : {})),
            ...Array.from({ length: 8 }, (_, i) => text(HX(i), 244, `$${i + 1}$`, i === 2 ? 'gold' : 'dim', 21, 'c', 1.2)),
            brace(70, 285, 462, 285, 3, { col: 'green' }), text(266, 312, 'first four? yes', 'green', 19, 'c', 4), text(700, 300, '1 bit', 'gold', 24, 'c', 4.4),
            brace(284, 350, 462, 350, 5, { col: 'green' }), text(373, 377, 'three or four? yes', 'green', 19, 'c', 6), text(700, 365, '2 bits', 'gold', 24, 'c', 6.4),
            brace(284, 415, 356, 415, 7, { col: 'green' }), text(320, 442, 'three? yes', 'green', 19, 'c', 8), text(700, 430, '3 bits', 'gold', 28, 'c', 9),
            text(480, 498, 'surprise $=\\log_2\\dfrac1p$ bits: $\\;\\log_2 8 = 3$', 'gold', 24, 'c', 10) ] },
        { k: 'def', term: 'Entropy $H$', text: 'The average surprise of a source: $H=\\sum p_i\\log_2\\dfrac1{p_i}$ bits per sign. Each surprise counts as often as it comes.',
          n: 'Most sources mix dull news with rare news. So take the average: each surprise, times how often it comes. That\'s the entropy, H, in bits per sign.' },
        { k: 'draw', h: 'The entropy of a bent coin',
          n: "Here's that average for a coin. Along the bottom, the chance of heads. At the top sits a fair coin, worth one whole bit a throw. Bend it, and you slide down the hill. At three quarters, zero point eight one. A coin that always lands heads says nothing at all. Entropy is biggest when you have nothing to guess by.",
          items: [
            { t: 'graph', x: 130, y: 135, w: 560, h: 320, xr: [0, 1], yr: [0, 1.1], fns: [{ f: '-(x*ln(x+0.000000001)+(1-x)*ln(1-x+0.000000001))/0.693147', col: 'gold' }], xt: [[.25, '¼'], [.5, '½'], [.75, '¾'], [1, '1']], yt: [[.5, '0.5'], [1, '1']], trace: { x: '0.5+0.48*sin(0.55*t)' }, at: 0, dur: 2 },
            text(410, 500, 'chance of heads, $p$', 'dim', 19, 'c', 1), text(146, 116, 'bits a throw', 'dim', 19, 'l', .5),
            circle(410, 164, 9, 'green', null, 2), text(410, 132, 'fair: 1 bit', 'green', 19, 'c', 2),
            circle(550, 219, 9, 'blue', null, 4), text(572, 208, '$0.811$', 'blue', 20, 'l', 4),
            circle(690, 455, 9, 'rose', null, 5), text(712, 440, 'always heads: 0', 'rose', 19, 'l', 5),
            text(810, 200, 'most entropy', 'green', 20, 'c', 6), text(810, 230, '= nothing to guess by', 'green', 20, 'c', 6) ] },
        { k: 'calc', h: 'The weather in a desert', q: 'In a desert it rains on 1 day in 32. How many bits does the daily weather report carry? And a whole year of reports?', qn: 'In a desert it rains on one day in thirty two. How many bits does the daily report carry, on average? And a whole year of them?',
          fig: [ cells(590, 170, 41, Array.from({ length: 4 }, () => Array(8).fill('')), 0, { cols: Array.from({ length: 4 }, (_, r) => Array.from({ length: 8 }, (_, c) => (r === 2 && c === 5 ? 'blue' : '#c9a25e'))) }), text(754, 145, '32 days', 'dim', 19, 'c'), text(754, 362, 'rain: $5$ bits, but rare', 'blue', 20, 'c', null, { step: 0 }), text(754, 396, 'dry: $0.046$ bits, always', '#d9b777', 20, 'c', null, { step: 1 }) ],
          steps: [
            { s: 'Rain: $\\log_2 32 = 5$ bits', why: 'five halvings of 32', n: 'Rain has chance one in thirty two. That is five halvings, so five bits.' },
            { s: 'Dry: $\\log_2\\dfrac{32}{31} = 0.0458$ bits', why: 'you expected it', n: 'No rain: log two of thirty two over thirty one. Under a twentieth of a bit. Hardly news.' },
            { s: '$H = \\dfrac{5}{32}+\\dfrac{31}{32}(0.0458) = 0.201$', why: 'each surprise times its chance', n: 'Weigh each by its chance, and add. Zero point two zero one bits a day.' },
            { s: 'A year: $365\\,(0.2006) = 73$ bits', why: 'about nine typed letters', n: 'A year of reports is seventy three bits. Nine typed letters, for a whole year.' } ] },
        { k: 'q', q: 'A bent coin lands heads with chance $\\frac14$. What is its entropy, in bits per throw?', qn: 'A bent coin lands heads one time in four. What is its entropy, in bits per throw?',
          o: ['$0.5$', '$0.811$', '$1$', '$2$'], c: 1, a: '$\\frac14(2)+\\frac34(0.415) = 0.811$',
          w: ['Heads: $\\log_2 4 = 2$ bits. Tails: $\\log_2\\frac43 = 0.415$ bits', '$0.5$ counts only the heads', '$1$ is the fair coin; $2$ is the surprise of heads, not the average'],
          an: "Zero point eight one one. Heads brings two bits, a quarter of the time. Tails brings zero point four one five, the rest. Zero point five forgets the tails. Two is the surprise of heads alone, and one is a fair coin." } ] },

      { t: 'Short words for common things', sub: 'Codes, and the price of a word', s: [
        { k: 'draw', h: 'Sharing out all the strings',
          n: "Now spend as few bits as you can. Four letters. A comes half the time, B a quarter, C and D an eighth each. Here is every endless string of bits, in order. Zero means A, and half of them belong to A. B gets one zero, and pays with a quarter. C and D get three bits, and an eighth each. Full, to the last crumb. And since no word begins another, you never need a gap.",
          items: [
            rect(100, 160, 760, 76, 'dim', null, 3), text(100, 136, '$000\\ldots$', 'dim', 19, 'l', 3), text(860, 136, '$111\\ldots$', 'dim', 19, 'r', 3), text(480, 136, 'all strings of bits', 'dim', 19, 'c', 3),
            ...[['A', 100, 380, 'gold', '0', '\\frac12', 4], ['B', 480, 190, 'blue', '10', '\\frac14', 5], ['C', 670, 95, 'green', '110', '\\frac18', 6], ['D', 765, 95, 'violet', '111', '\\frac18', 6.3]].flatMap(([s, x, w, c, code, p, at]) => [rect(x, 160, w, 76, '#0a1914', c, at, { lw: 3 }), text(x + w / 2, 198, s, '#0a1914', 30, 'c', at), text(x + w / 2, 285, `$${p}$`, 'ink', 26, 'c', 2), text(x + w / 2, 355, '$\\mathtt{' + code + '}$', c, 30, 'c', at), text(x + w / 2, 405, `$2^{-${code.length}}$`, 'dim', 22, 'c', at + .4)]),
            text(84, 285, '$p$', 'dim', 22, 'r', 2), text(84, 355, 'word', 'dim', 19, 'r', 4), text(84, 405, 'share', 'dim', 19, 'r', 4.4), text(480, 470, '$\\frac12+\\frac14+\\frac18+\\frac18 = 1$: full', 'gold', 26, 'c', 7), text(480, 512, 'no word is the beginning of another', 'green', 20, 'c', 8) ] },
        { k: 'draw', h: 'Fourteen bits, no gaps',
          n: "Somebody sends you this. Start at the left. Zero can only be A. One, one, zero: that's C. One, zero: B. And on, without one pause. Eight letters in fourteen bits: one point seven five each. Now work out the entropy of those four chances. One point seven five. Not a bit wasted.",
          items: [
            cells(95, 150, 55, [[...'01101001110100']], 0, { dur: 1, px: 26 }),
            ...[[0, 1, 'A', 'gold', 2], [1, 3, 'C', 'green', 3], [4, 2, 'B', 'blue', 4], [6, 1, 'A', 'gold', 5], [7, 3, 'D', 'violet', 5.25], [10, 1, 'A', 'gold', 5.5], [11, 2, 'B', 'blue', 5.7], [13, 1, 'A', 'gold', 5.9]].flatMap(([c, n, s, col, at]) => [rect(97 + 55 * c, 152, 55 * n - 4, 51, col, null, at, { lw: 4.5, dur: .5 }), line(95 + 55 * (c + n / 2), 212, 95 + 55 * (c + n / 2), 240, col, at, { dur: .4 }), text(95 + 55 * (c + n / 2), 268, s, col, 32, 'c', at + .15)]),
            line(250, 375, '250+28*14*(0.5+0.5*tanh(2*(t-1)))', 375, 'green', 6, { w: 26, dur: .4 }), text(236, 375, 'this code', 'dim', 19, 'r', 6), text(662, 375, '14 bits, $1.75$ a letter', 'green', 20, 'l', 6.3),
            line(250, 425, '250+28*16*(0.5+0.5*tanh(2*(t-1)))', 425, 'rose', 6, { w: 26, dur: .4 }), text(236, 425, 'two bits each', 'dim', 19, 'r', 6), text(712, 425, '16 bits', 'rose', 20, 'l', 6.3),
            text(480, 495, '$H=\\frac12\\cdot1+\\frac14\\cdot2+\\frac18\\cdot3+\\frac18\\cdot3 = 1.75$', 'gold', 24, 'c', 8) ] },
        { k: 'eq', h: 'Nobody can do better', lines: ['\\sum 2^{-l_i}\\le 1', 'H\\le\\bar l<H+1'], box: 1, note: 'Kraft: a word of length $l$ uses up $2^{-l}$ of all strings. Shannon: so the average length is at least $H$.', at: [1, 4],
          n: "Could a cleverer code win? A word of length l uses up two to the minus l of all the strings, and there's only one whole to share. So short words are dear. Share well, and each thing gets about as many bits as its surprise. The average never drops below H, and the best code stays within one bit of it." },
        { k: 'calc', h: 'When one sign is too short', q: 'A sensor sends 0 with chance $0.9$ and 1 with chance $0.1$, so $H=0.469$. A code for single signs needs 1 bit each. Do better.', qn: 'A sensor sends zero nine times in ten, and one the rest. Its entropy is zero point four six nine. Yet a code for single signs needs a whole bit each. Do better.',
          fig: [ { t: 'chart', x: 590, y: 170, w: 330, h: 230, vals: [1, .645, .533, .469], labels: ['singles', 'pairs', 'threes', 'H'], cols: ['rose', 'gold', 'gold', 'green'], max: 1.05, dp: 3, step: 2 }, text(590, 125, 'bits per sign', 'dim', 19, 'l', null, { step: 2 }), cells(590, 450, 33, [[...'0000100000']], null, { px: 18, cols: [[0, 0, 0, 0, 'gold']] }) ],
          steps: [
            { s: 'Pairs: 00: $0.81$; 01, 10: $0.09$ each; 11: $0.01$', why: 'chances multiply', n: 'Send them in pairs. Zero zero comes eighty one times in a hundred. The two mixed pairs nine each, and one one just once.' },
            { s: 'Lengths 1, 2, 3, 3', why: 'the common pair gets the shortest word', n: 'The common pair gets one bit, the others two, three and three. Exactly full, as before.' },
            { s: '$0.81+0.18+0.27+0.03 = 1.29$ for two', why: 'so $0.645$ per sign', n: 'One point two nine bits on average. But that carries two signs, so zero point six four five each.' },
            { s: 'Threes: $0.533$. Longer blocks: as near to $0.469$ as you like', why: "Shannon's source theorem", n: "Threes give zero point five three. Longer blocks creep as close to the entropy as you like, and never under it. That's Shannon's theorem." } ] },
        { k: 'q', q: 'Somebody wants a prefix code (no word begins another) with word lengths 1, 2, 2 and 3. Possible?', qn: 'Somebody wants a code where no word begins another, with lengths one, two, two and three. Is it possible?',
          o: ['Yes, with room to spare', 'Yes, exactly full', 'No', 'It depends on the chances'], c: 2, a: 'No: $\\frac12+\\frac14+\\frac14+\\frac18 = \\frac98 > 1$',
          w: ['Each length $l$ costs a share $2^{-l}$ of all strings', 'The first three words already use up everything', 'The chances decide whether a code is good, not whether it exists'],
          an: "No. A half, a quarter and a quarter already use up everything, so the last word has nowhere to go. The chances decide if a code is good, not if it exists." } ] },

      { t: 'The machine that shrinks everything', sub: 'And the shortest description', s: [
        { k: 'draw', h: 'Eight files, seven places',
          n: "An inventor sells a program that makes every file shorter, and gets each one back. Let's count. Files of three bits: eight of them. Shorter files: four with two bits, two with one bit, and the empty one. Seven. So seven files find a place. The eighth has to share, and then you can't tell the two apart. It's one place short at every length. Zip works because our files have patterns.",
          items: [
            text(150, 113, 'three bits: 8', 'gold', 20, 'c', 2), ...LONG.map((s, i) => text(150, FY(i), `$\\mathtt{${s}}$`, 'gold', 25, 'c', 2 + .08 * i)),
            text(560, 113, 'shorter: $4+2+1 = 7$', 'blue', 20, 'c', 3), ...SHORT.map((s, i) => text(560, FY(i), s === 'empty' ? '(empty)' : `$\\mathtt{${s}}$`, 'blue', s === 'empty' ? 20 : 25, 'c', 3 + .1 * i)),
            ...SHORT.map((s, i) => arrow(195, FY(i), i === 6 ? 503 : 520, FY(i), 'green', 5 + .12 * i, { w: 2.4, dur: .6 })), arrow(195, FY(7), 503, FY(6) + 15, 'rose', 6, { w: 3.4 }), rect(510, FY(6) - 19, 100, 38, 'rose', null, 6.4, { lw: 3.5 }),
            text(620, FY(6), 'which of the two?', 'rose', 20, 'l', 6.6),
            text(660, 220, '$n$ bits: $2^n$ files', 'gold', 22, 'l', 7), text(660, 258, 'shorter: $2^n-1$', 'blue', 22, 'l', 7.3), text(660, 296, 'always one short', 'rose', 20, 'l', 7.6) ] },
        { k: 'tip', warn: true, h: 'Zip it twice', wrong: 'Zip a file again and it gets smaller still.', p: 'The first zip already took the pattern out. What is left looks like snow, so the second zip only adds its own label.', strikeAt: 1,
          n: 'Do two zips help more? No. The first one took the pattern out. What\'s left looks like snow.' },
        { k: 'draw', h: 'One single string',
          n: "So far we measured a source. What about one single string? Its complexity, K, is the length of the shortest program that prints it. Zero one, zero one, a million digits: twenty signs will do. Pi, a million digits. It looks like snow, but a short program works it out. Now a million throws of a coin. No rule, so the program has to carry the whole list. That is what random means: nothing shorter than itself.",
          items: [
            text(60, 118, 'the string', 'dim', 19, 'l', 2), text(520, 118, 'its shortest program, $K$', 'dim', 19, 'l', 2),
            text(60, 190, '$\\mathtt{0101010101010101\\ldots}$', 'gold', 25, 'l', 3), rect(520, 172, 5, 36, 'green', 'green', 3.5), text(545, 190, 'print “01”, 500 000 times', 'green', 20, 'l', 3.5),
            text(60, 300, '$\\mathtt{3141592653589793\\ldots}$', 'gold', 25, 'l', 4), rect(520, 282, 6, 36, 'green', 'green', 5), text(545, 300, 'a few hundred signs', 'green', 20, 'l', 5),
            text(60, 410, '$\\mathtt{0110100010110111\\ldots}$', 'gold', 25, 'l', 6), line(538, 410, `545+345*${S(1.6, 1.2)}`, 410, 'rose', 7, { w: 36, dur: .4 }), text(520, 452, 'the whole list: a million bits', 'rose', 20, 'l', 7.4),
            text(480, 508, 'random: $K(x)$ is about as long as $x$', 'gold', 24, 'c', 8) ] },
        { k: 'draw', h: 'Nobody can work out K',
          n: "Could a program find K for you? Suppose one does, and it's fifty thousand bits long. Put a few lines round it. Go through all strings in order, and print the first whose K is over a million. All in all, about fifty one thousand bits. Yet it prints a string that no program under a million bits can print. That can't be. So nobody will ever write the first one.",
          items: [
            rect(70, 130, 440, 250, 'gold', 'rgba(232,189,98,.06)', 2, { lw: 3 }), text(95, 165, 'for every string $s$, in order:', 'ink', 21, 'l', 3), text(125, 210, 'if', 'ink', 21, 'l', 3.2), text(160, 210, '$K(s) > 1\\,000\\,000$', 'ink', 21, 'l', 3.2), text(125, 250, 'print $s$ and stop', 'ink', 21, 'l', 3.5),
            rect(125, 285, 300, 70, 'blue', 'rgba(140,200,255,.12)', 1, { lw: 3 }), text(275, 320, 'finds $K$: 50 000 bits', 'blue', 20, 'c', 1),
            brace(70, 405, 510, 405, 4), text(290, 435, 'about 51 000 bits', 'gold', 22, 'c', 4),
            arrow(520, 255, 602, 255, 'gold', 5), rect(612, 215, 306, 80, 'rose', 'rgba(246,165,138,.1)', 5, { lw: 3 }), text(765, 242, '$s=\\mathtt{1011\\ldots}$', 'ink', 21, 'c', 5), text(765, 272, 'needs over 1 000 000 bits', 'rose', 19, 'c', 5.3),
            text(765, 345, 'printed by 51 000 bits', 'gold', 19, 'c', 5.7), text(765, 385, 'contradiction', 'rose', 26, 'c', 6), { t: 'strike', x1: 130, y1: 350, x2: 420, y2: 290, at: 7 }, text(480, 495, 'no program finds $K(x)$ for every $x$', 'gold', 24, 'c', 7.4) ] },
        { k: 'q', q: 'You are given the first million binary digits of $\\pi$. Zeros and ones come equally often, in no visible order. Which is right?', qn: 'You are given the first million binary digits of pi. Zeros and ones come equally often, in no order you can see. Which is right?',
          o: ['$K$ is about a million', '$K$ is small', '$K$ is $0$', 'Zip will shrink it a lot'], c: 1, a: '$K$ is small: a short program prints them',
          w: ['$K$ asks for the shortest program, not for how it looks', 'A million would mean there is no rule, as for coin throws', 'Zip only looks for repeats, and finds none'],
          an: "K is small, since a short program prints those digits. To anyone who only counts zeros and ones, they look like coin throws. That's where the million comes from, and zip is fooled the same way." } ] },

      { t: 'Paper that can be wiped', sub: 'Memory is not like time', s: [
        { k: 'draw', h: 'Ten lamps',
          n: "Now the other price: paper. Time is gone once you've used it. Paper you can wipe. Here are ten lamps, ten bits of memory, and they're counting. One thousand and twenty four patterns go by before one comes back. So little memory can use up huge time. But not endless time. A pattern that comes back means going round in circles. So such a machine stops by then, or never.",
          items: [
            ...Array.from({ length: 10 }, (_, i) => circle(142 + 75 * i, 165, 24, 'dim', '#0d211b', 3, { w: 3, dur: .3 })), ...Array.from({ length: 10 }, (_, i) => circle(142 + 75 * i, 165, lamp(i), 'gold', 'gold', 3, { w: 1, dur: .1 })),
            text(480, 222, '10 bits of memory', 'blue', 20, 'c', 3.4),
            { t: 'graph', x: 130, y: 265, w: 460, h: 205, xr: [0, 10.4], yr: [0, 1100], fns: [{ f: '2^x', col: 'rose' }, { f: 'x', col: 'blue', w: 4 }], xt: [[2, '2'], [4, '4'], [6, '6'], [8, '8'], [10, '10']], yt: [[512, '512'], [1024, '1024']], trace: { x: '5+5*sin(0.8*t)' }, at: 4, dur: 2 },
            text(360, 510, 'lamps', 'dim', 19, 'c', 4), text(620, 300, 'steps before', 'rose', 20, 'l', 4.5), text(620, 328, 'a pattern returns: $2^n$', 'rose', 20, 'l', 4.5), text(620, 455, 'paper used: $n$', 'blue', 20, 'l', 5), text(620, 378, 'after that: round', 'gold', 20, 'l', 7), text(620, 406, 'in circles for ever', 'gold', 20, 'l', 7) ] },
        { k: 'draw', h: 'A whole game on a slip of paper',
          n: "Here's a little game: three moves, three choices each. To look through all of it, follow one line to its end, and note who won. Go back one move. Wipe it. Try the next. Twenty seven lines go by. But look at the paper on the right. It only ever holds the line you're on, three notes. Time counts all the ends. Paper counts only how deep you are.",
          items: [
            ...[0, 1, 2].flatMap(a => [line(NX(13), 135, NX(9 * a + 4), 235, 'dim', .1, { w: 1.5 }), ...[0, 1, 2].flatMap(b => [line(NX(9 * a + 4), 235, NX(9 * a + 3 * b + 1), 335, 'dim', .3, { w: 1.5 }), ...[0, 1, 2].map(c => line(NX(9 * a + 3 * b + 1), 335, NX(9 * a + 3 * b + c), 435, 'dim', .5, { w: 1.5 }))])]),
            ...Array.from({ length: 27 }, (_, i) => circle(NX(i), 448, `7*${S((i / 2.5 + .1).toFixed(2), 12)}`, (i * 7 + 3) % 5 < 2 ? 'green' : 'rose', (i * 7 + 3) % 5 < 2 ? 'green' : 'rose', 1, { w: 1, dur: .1 })),
            line(NX(13), 135, X1, 235, 'gold', 1, { w: 5, dur: .1 }), line(X1, 235, X2, 335, 'gold', 1, { w: 5, dur: .1 }), line(X2, 335, X3, 435, 'gold', 1, { w: 5, dur: .1 }), circle(NX(13), 135, 9, 'gold', 'gold', 0),
            text(360, 495, 'time: $3^3 = 27$ ends', 'rose', 22, 'c', 5),
            rect(735, 160, 185, 250, 'blue', 'rgba(140,200,255,.08)', 6, { lw: 3 }), ...[0, 1, 2].flatMap(r => [0, 1, 2].map(c => rect(757 + 50 * c, 185 + 75 * r, 40, 48, 'dim', null, 6, { lw: 1.6 }))), ...[['d1', d1], ['d2', D2], ['d3', D3]].map(([, e], r) => circle(`777+50*${e}`, 209 + 75 * r, 13, 'gold', 'gold', 1, { dur: .1 })), text(827, 135, 'the paper', 'blue', 20, 'c', 6), text(827, 440, '3 notes, ever', 'blue', 22, 'c', 7) ] },
        { k: 'calc', h: 'The same for a real game', q: 'A game lasts at most 40 moves with up to 30 choices each. How much time and how much paper does the plain search need?', qn: 'A game lasts at most forty moves, with up to thirty choices each. How much time, and how much paper, does the plain search need?',
          fig: [ ...Array.from({ length: 30 }, (_, i) => line(750, 110, 590 + 11 * i, 205, i === 11 ? 'gold' : 'dim', null, { w: i === 11 ? 4 : 1.4 })), circle(750, 110, 8, 'gold', 'gold'), text(750, 230, '30 choices, 40 times over', 'dim', 19, 'c'), text(750, 280, 'the paper, every bit of it', 'blue', 20, 'c', null, { step: 2 }), cells(580, 302, 17, Array.from({ length: 10 }, () => Array(20).fill('')), null, { step: 2, cols: Array.from({ length: 10 }, (_, r) => Array.from({ length: 20 }, (_, c) => ((r * 7 + c * 5 + r * c) % 3 ? '#8cc8ff' : '#1c3a48'))) }), text(750, 496, '200 bits', 'blue', 22, 'c', null, { step: 2 }) ],
          steps: [
            { s: 'Ends: $30^{40}\\approx 1.2\\times10^{59}$', why: '30 choices, 40 times over', n: 'Thirty choices, forty times over. Thirty to the forty is about ten to the fifty nine ends.' },
            { s: 'A million million a second: $4\\times10^{39}$ years', why: 'the universe is about $10^{10}$ years old', n: 'At a million million a second, four times ten to the thirty nine years. The universe is about ten to the ten years old.' },
            { s: 'Paper: 40 choices of 5 bits $= 200$ bits', why: '$2^5 = 32$ covers 30 choices', n: 'And the paper? One note for each move on the line, five bits each. Two hundred bits. They fit on a stamp.' } ] },
        { k: 'draw', h: 'Is there a way through the maze?',
          n: "Wiping paper has a beautiful trick in it. A maze with a million crossings. Is there a way from s to t? The plain method ticks off every crossing, a million bits. Savitch, in 1970, asked: which crossing is halfway? Try them all. For each, check the first half, wipe, then the second half on the same paper. And each half splits the same way. Only twenty levels lie open at once, each with a few small numbers. About twelve hundred bits. The time is dreadful.",
          items: [
            circle(80, 150, 10, 'green', 'green', 2), text(60, 150, '$s$', 'green', 24, 'r', 2), circle(880, 150, 10, 'rose', 'rose', 2), text(900, 150, '$t$', 'rose', 24, 'l', 2), line(80, 150, 880, 150, 'dim', 2, { w: 2, dash: [6, 6] }),
            circle('480+150*sin(1.1*t)*exp(-0.25*t)', 150, 10, 'gold', 'gold', 4), text(480, 122, 'halfway, $m$?', 'gold', 20, 'c', 4),
            ...[1, 2, 3, 4].flatMap(k => [line(80, 150 + 62 * k, 880, 150 + 62 * k, 'dim', 6 + (k > 1 ? .4 + k * .1 : 0), { w: 1, dash: [3, 7] }), line(SV(k)[0], 150 + 62 * k, SV(k)[1], 150 + 62 * k, ['', 'gold', 'blue', 'green', 'violet'][k], 6 + (k > 1 ? 1 : 0), { w: 12, dur: .2 })]),
            text(60, 212, '½', 'gold', 20, 'r', 6), text(60, 274, '¼', 'blue', 20, 'r', 7), text(60, 336, '⅛', 'green', 20, 'r', 7),
            text(480, 445, '20 levels, each 3 numbers of 20 bits: $20\\cdot3\\cdot20 = 1200$ bits', 'blue', 22, 'c', 8.5), text(480, 490, 'instead of $1\\,000\\,000$', 'dim', 20, 'c', 9) ] },
        { k: 'q', q: 'A machine has 10 bits of memory and 4 inner states, and nothing else can change. It has run for 5000 steps without stopping. What do you know?', qn: 'A machine has ten bits of memory and four inner states, and nothing else can change. It has run for five thousand steps without stopping. What do you know?',
          o: ['It may still stop', 'It will never stop', 'It needs more memory', 'Nothing: that is the halting problem'], c: 1, a: 'It never stops: only $2^{10}\\cdot4 = 4096$ situations',
          w: ['After 4096 steps some situation has come twice', 'From there it must do the same again, for ever', 'The halting problem needs memory without a limit'],
          an: "It will never stop. Ten bits and four states make four thousand and ninety six situations. So one has come back, and from there it goes round for ever. The halting problem bites only when memory has no limit." } ] },

      { t: 'A move for every move', sub: 'Games, and the map of hard problems', s: [
        { k: 'draw', h: 'You, your enemy, you',
          n: "A puzzle asks: is there a way? A game asks more. You choose x, your enemy y, then you z. You want all three brackets true. Try x equals zero. Your enemy answers zero, and the first bracket is dead. Now x equals one. Two brackets are true at once. If y is zero, so is the middle one. If y is one, you take z equals one. Won, whatever they do. A move, for every answer, a move: nothing in P space is harder than that.",
          items: [
            text(480, 130, '$(x\\lor y)\\;\\land\\;(\\lnot y\\lor z)\\;\\land\\;(x\\lor\\lnot z)$', 'ink', 30, 'c', 3),
            circle(480, 205, 24, 'gold', '#11302a', 2), text(480, 205, '$x$', 'gold', 24, 'c', 2), text(520, 200, 'you', 'gold', 19, 'l', 2),
            line(458, 216, 284, 283, 'gold', 4, { w: 3 }), text(352, 234, '$0$', 'gold', 22, 'c', 4), circle(262, 294, 24, 'rose', '#11302a', 4), text(262, 294, '$y$', 'rose', 24, 'c', 4), text(226, 294, 'enemy', 'rose', 19, 'r', 4),
            line(246, 313, 185, 393, 'rose', 5, { w: 3 }), text(196, 348, '$0$', 'rose', 22, 'c', 5), text(175, 418, 'lost', 'rose', 26, 'c', 5), text(175, 450, '$0\\lor0 = 0$', 'dim', 20, 'c', 5),
            line(502, 216, 676, 283, 'gold', 6, { w: 3 }), text(608, 234, '$1$', 'gold', 22, 'c', 6), circle(698, 294, 24, 'rose', '#11302a', 6), text(698, 294, '$y$', 'rose', 24, 'c', 6), text(734, 294, 'enemy', 'rose', 19, 'l', 6),
            line(682, 313, 620, 393, 'rose', 8, { w: 3 }), text(632, 348, '$0$', 'rose', 22, 'c', 8), text(610, 418, 'won', 'green', 26, 'c', 8), text(610, 450, 'any $z$', 'dim', 20, 'c', 8),
            line(714, 313, 776, 393, 'rose', 9, { w: 3 }), text(766, 348, '$1$', 'rose', 22, 'c', 9), text(790, 418, 'won', 'green', 26, 'c', 9), text(790, 450, '$z=1$', 'gold', 20, 'c', 9),
            text(480, 508, '$\\exists x\\;\\forall y\\;\\exists z$: a move, for every answer, a move', 'gold', 23, 'c', 11) ] },
        { k: 'draw', h: 'The map, as far as we know it',
          n: "Here's the map. P: quick to solve. Sorting lives here. N P: quick to check. P space: a modest amount of paper, and any time you like. That holds N P, since every proof can be tried on the same sheet. Outside sits E X P, exponential time. And now the embarrassing part. No two neighbours have ever been proved different.",
          items: [...MAP(0), ...[[560, 1, '$\\text{P}$: quick to solve', 'green', 335], [560, 3, '$\\text{NP}$: quick to check', 'rose', 285], [560, 4, '$\\text{PSPACE}$: modest paper', 'blue', 235], [560, 6, '$\\text{EXP}$: time $2^n$, $2^{n^2}$, …', 'dim', 185]].map(([x, at, str, c, y]) => text(x, y, str, c, 23, 'l', at)), text(560, 420, '$=$ or $\\ne$? Nobody knows,', 'gold', 23, 'l', 8), text(560, 455, 'for any two neighbours', 'gold', 23, 'l', 8)] },
        { k: 'draw', h: 'At least one wall is real',
          n: "But the inner and the outer do differ. Build a machine, D. It takes a program, runs it on its own text for two to the n steps, and says the opposite. Could a quick program p do just what D does? Feed it itself. It has to disagree with itself. So at least one of these walls is real, and nobody knows which.",
          items: [...MAP(-1), rect(170, 275, 200, 120, 'gold', null, 6, { lw: 5 }), rect(50, 110, 440, 400, 'gold', null, 6, { lw: 5 }),
            { t: 'boxes', at: 1, px: 19, list: [{ x: 730, y: 145, w: 250, h: 54, s: 'D gets a program p', at: 2 }, { x: 730, y: 245, w: 330, h: 54, s: 'runs p on p, for 2ⁿ steps', col: 'blue', at: 2.3 }, { x: 730, y: 345, w: 250, h: 54, s: 'says the opposite', col: 'rose', at: 2.7 }], links: [{ a: 0, b: 1, at: 2.3 }, { a: 1, b: 2, at: 2.7 }] },
            text(730, 410, 'p does the same as D?', 'dim', 20, 'c', 3), text(730, 445, '$p(p) = \\text{not } p(p)$', 'rose', 25, 'c', 5), text(730, 492, '$\\text{P}\\ne\\text{EXP}$', 'gold', 28, 'c', 6) ] },
        { k: 'tip', more: true, h: 'Let the board grow', p: 'Chess on $8\\times8$ is one finite table. To ask how hard, let the board grow: $n\\times n$ chess is EXP-complete, so no quick program exists, whatever becomes of P and NP. Hex is PSPACE-complete.',
          n: 'Chess on eight by eight is finite. For theory, one big table. Let the board grow, and no quick program exists. That is proved, whatever becomes of P and N P.' },
        { k: 'tip', h: 'Counting memory', p: 'Ask: what is on the paper at the same moment? Notes you have wiped do not add up. Time adds up, paper takes the largest.',
          n: "In an exam, ask what's on the paper at the same moment. Wiped notes don't count. Times add up. For paper, take the largest." },
        { k: 'q', q: 'Which of these is known for certain?', o: ['$\\text{P}\\ne\\text{NP}$', '$\\text{NP}\\ne\\text{PSPACE}$', '$\\text{P}\\ne\\text{EXP}$', '$\\text{P}=\\text{PSPACE}$'], c: 2, qn: 'Which of these is known for certain? P is not N P. N P is not P space. P is not E X P. Or: P equals P space.',
          a: '$\\text{P}\\ne\\text{EXP}$', w: ['The machine that says the opposite proves it', 'Most people believe A and B, but nobody has a proof', 'D would be a sensation, and is not ruled out'],
          an: "P is not E X P. The machine that says the opposite proves it. Nearly everyone believes the first two, but nobody has a proof. The last would be a sensation, yet it isn't ruled out." } ] },

      { t: 'Put to the test', sub: 'An exam question, and the thread', s: [
        { k: 'xq', ctx: 'A buoy reports the sea as calm, choppy, rough or storm, with chances $0.4,\\ 0.3,\\ 0.2,\\ 0.1$. Its code words have lengths 1, 2, 3 and 3.', ctxn: 'A buoy reports the sea as calm, choppy, rough or storm. The chances are zero point four, zero point three, zero point two and zero point one. Its code words have lengths one, two, three and three.',
          parts: [
            { q: 'Show that such a prefix code exists, and give one.', m: 2, a: ['M1 Kraft: $\\frac12+\\frac14+\\frac18+\\frac18 = 1\\le1$', 'A1 For example $0,\\ 10,\\ 110,\\ 111$'], an: 'The shares add up to exactly one, so the code exists. Zero, one zero, one one zero, one one one is one of them.' },
            { q: 'Find the average length and the entropy. Could another code need only 1.8 bits per report on average?', m: 4, a: ['M1 $0.4(1)+0.3(2)+0.2(3)+0.1(3)$', 'A1 $= 1.9$ bits', 'A1 $H = 1.85$ bits', 'B1 No: no code gets below $H$'], w: 'For $H$, use $0.4\\log_2\\frac1{0.4}=0.529$ and so on.', qn: 'Find the average length and the entropy. Could another code need only one point eight bits a report, on average?', an: 'The average length is one point nine. The entropy is one point eight five. So no: one point eight lies below the entropy, and no code gets there.' },
            { q: 'The buoy has a counter of 12 bits. Can it count 5000 reports?', m: 2, a: ['M1 12 bits have $2^{12} = 4096$ patterns', 'A1 No: 13 bits are needed ($2^{13} = 8192$)'], qn: 'It has a counter of twelve bits. Can it count five thousand reports?', an: 'Twelve bits make four thousand and ninety six patterns. Too few. It needs thirteen.' } ] },
        { k: 'sum', p: ['Surprise: $\\log_2\\frac1p$ bits. Entropy $H$: its average', 'Word lengths must obey $\\sum2^{-l_i}\\le1$, and $\\bar l\\ge H$', 'No program shrinks every file: $2^n$ files, $2^n-1$ places', '$K(x)$: the shortest program for $x$. Nobody can work it out', 'Paper can be wiped: huge time, little memory', '$\\text{P}\\subseteq\\text{NP}\\subseteq\\text{PSPACE}\\subseteq\\text{EXP}$, and $\\text{P}\\ne\\text{EXP}$'], at: [0, 1, 2, 3, 4, 5],
          n: "So: news is worth its surprise, and entropy is the average. Short words use up room, so no code beats the entropy. No program shrinks everything. And none can always find the shortest description. Paper can be wiped, so a slip of it sees a whole game. And between quick and exponential stands at least one real wall." } ] },
    ],
  });
})();
