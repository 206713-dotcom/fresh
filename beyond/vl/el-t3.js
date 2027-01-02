// Electronics and Signals, topic 3: Numbers and waves. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: a one gold, a nought blue, signals lime, noise rose, carriers and negative numbers violet.
(function () {
  const PI = Math.PI, f1 = v => +v.toFixed(1), f3 = v => +v.toFixed(3);
  const cyc = T => `(t-${T}*floor(t/${T}))`;                                        // time that starts again every T seconds
  const upTo = (T, s) => { const u = s ? `(t-${s})` : 't', p = s ? `((${u}+abs(${u}))/2)` : 't'; return `((${p}+${T}-abs(${p}-${T}))/2)`; };   // 0 until s, then time, stopped after T more seconds
  const rnd = i => { const r = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return r - Math.floor(r); };
  const txt = (x, y, s, col, at, px, al, o) => Object.assign({ t: 'text', x, y, s, col, px: px || 21, al: al || 'l', at }, o);
  const ln = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, at }, o);

  // Voyager, its dish towards the left, and the dish on the ground, towards the right
  const PROBE = [{ d: 'M18 -6L120 -62M18 6L74 60', col: 'ink', w: 3 }, { d: 'M12 -20L44 -20L44 20L12 20Z', fill: '#8a7440', col: 'ink', w: 2 }, { d: 'M-10 -58Q34 0 -10 58Q-2 0 -10 -58Z', fill: '#dfe6da', col: 'ink', w: 2 }, { d: 'M0 0L-26 0', col: 'ink', w: 3 }, { d: 'M112 -70L128 -54', col: 'gold', w: 5 }];
  const DISH = [{ d: 'M-8 20L-40 110L40 110L8 20Z', fill: '#4b5f57', col: 'ink', w: 2 }, { d: 'M22 -84Q-52 0 22 84Q4 0 22 -84Z', fill: '#dfe6da', col: 'ink', w: 2 }, { d: 'M4 0L48 0', col: 'ink', w: 3 }];
  // NAND: the body 360 to 475 wide round its own centre, and the small ring at its nose
  const NAND = [{ d: 'M-70 -48L0 -48A48 48 0 0 1 0 48L-70 48Z', fill: 'rgba(10,25,20,.85)', col: 'ink', w: 3 }, { d: 'M48 0A9 9 0 1 0 66 0A9 9 0 1 0 48 0', col: 'ink', w: 3 }];
  // the ring of two gates: each output's way into the other gate
  const TOPW = [[496, 200], [640, 200], [640, 268], [290, 332], [290, 376], [360, 376]], BOTW = [[496, 400], [640, 400], [640, 332], [290, 268], [290, 224], [360, 224]];
  const wire = (pts, v, o) => [{ t: 'path', pts, col: v ? 'gold' : 'rgba(140,200,255,.55)', w: v ? 4 : 2.6, dur: .5, ...o }, ...(v ? [{ t: 'flow', pts, speed: 90, n: 9, r: 4.5, col: 'gold2', ...o }] : [])];
  const bit = (x, y, v, o) => ({ t: 'text', x, y, s: `$${v}$`, al: 'c', px: 30, col: v ? 'gold' : 'blue', ...o });

  // a wheel: n spokes at the angle A (a string in t, degrees)
  const spokes = (cx, cy, r, n, A, at, mark) => Array.from({ length: n }, (_, i) => { const q = `((${A}+${i * 360 / n})*${f3(PI / 180)})`.replace('0.017', '0.0174533'); return { t: 'line', x1: cx, y1: cy, x2: `${cx}+${r}*sin(${q})`, y2: `${cy}-${r}*cos(${q})`, col: mark && !i ? 'gold' : 'ink', w: mark && !i ? 6 : 3, dur: .1, at }; });

  // a signal with hiss on it: signal A, hiss N (pixels), all times G; each may be a string in t
  const NX = 96, noisy = (A, N, G, o) => { const y = i => `290-(${G})*((${A})*${f3(Math.sin(i / NX * 6 * PI))}+${N}*${f3(1.7 * (rnd(i) - .5))}*cos(${f1(5 + 5 * rnd(i + 200))}*t+${f1(6.3 * rnd(i + 400))})+${N}*${f3(1.3 * (rnd(i + 600) - .5))})`; const Y = Array.from({ length: NX + 1 }, (_, i) => y(i)); return Array.from({ length: NX }, (_, i) => ({ t: 'line', x1: f1(100 + i * 760 / NX), y1: Y[i], x2: f1(100 + (i + 1) * 760 / NX), y2: Y[i + 1], col: 'lime', w: 3, dur: .1, ...o })); };

  // AM on the move: height 1 + 0.6 cos, carrier inside
  const NA = 150, env = x => `(1+0.6*cos(${f3(x * .0172)}-1.1*t))`, am = at => { const P = Array.from({ length: NA + 1 }, (_, i) => { const x = i * 560 / NA; return [f1(90 + x), `225-52*${env(x)}*cos(${f3(x * .29)}-6*t)`]; }); return Array.from({ length: NA }, (_, i) => ({ t: 'line', x1: P[i][0], y1: P[i][1], x2: P[i + 1][0], y2: P[i + 1][1], col: 'violet', w: 2.6, dur: .1, at })); };
  const envl = (s, at) => Array.from({ length: 40 }, (_, i) => { const a = i * 14, b = a + 14; return { t: 'line', x1: 90 + a, y1: `225-${s}*52*${env(a)}`, x2: 90 + b, y2: `225-${s}*52*${env(b)}`, col: 'lime', w: s > 0 ? 4 : 2, dur: .1, at, ...(s < 0 ? { dash: [5, 5] } : {}) }; });

  // points on a plane, n by n, each shaken by noise of size N (a string in t)
  const qam = (n, d, N, o) => Array.from({ length: n * n }, (_, i) => { const x = 290 + (i % n - (n - 1) / 2) * d, y = 315 + (Math.floor(i / n) - (n - 1) / 2) * d, r = k => f1(3 + 5 * rnd(i * 7 + k)), p = k => f1(6.3 * rnd(i * 5 + k)); return { t: 'mover', x: `${x}+(${N})*(sin(${r(1)}*t+${p(1)})+0.7*sin(${r(2)}*1.7*t+${p(2)}))`, y: `${y}+(${N})*(sin(${r(3)}*t+${p(3)})+0.7*sin(${r(4)}*1.7*t+${p(4)}))`, r: n > 4 ? 6 : 8, col: (i % n + Math.floor(i / n)) % 2 ? 'gold' : 'lime', ...o }; });

  // four square waves that count: bit k of the column number
  const SQ = k => { let d = `M150 ${f1(178 + k * 84)}`, v = 0; for (let n = 0; n < 16; n++) { const b = n >> k & 1, x = 150 + n * 42; if (b !== v) { d += `L${x} ${178 + k * 84 - (v ? 46 : 0)}L${x} ${178 + k * 84 - (b ? 46 : 0)}`; v = b; } d += `L${x + 42} ${178 + k * 84 - (b ? 46 : 0)}`; } return d; };
  const CN = `(2*${cyc(8)})`;   // the column the line is in, 16 columns in 8 seconds

  // the wheel of sixteen numbers
  const W = (n, r) => [f1(270 + r * Math.sin(n * PI / 8)), f1(318 - r * Math.cos(n * PI / 8))], hand = (n, col, o) => [{ t: 'arrow', x1: 270, y1: 318, x2: `270+112*sin((${n})*0.392699)`, y2: `318-112*cos((${n})*0.392699)`, col, w: 6, dur: .2, ...o }];

  // the tree that joins 64 blocks in six stages
  const TREE = Array.from({ length: 6 }, (_, j) => { const n = 64 >> j, w = 800 / n, y = 352 + j * 24; let d = ''; for (let i = 0; i < n; i += 2) { const a = 80 + (i + .5) * w, b = a + w; d += `M${f1(a)} ${y}L${f1(a)} ${y + 12}L${f1(b)} ${y + 12}L${f1(b)} ${y}M${f1((a + b) / 2)} ${y + 12}L${f1((a + b) / 2)} ${y + 24}`; } return { d, col: 'rgba(228,238,178,.55)', w: 1.6 }; });
  const ROW = y => { let d = ''; for (let i = 0; i < 64; i++) { const x = 80 + i * 12.5; d += `M${f1(x + 1)} ${y}L${f1(x + 11.5)} ${y}L${f1(x + 11.5)} ${y + 26}L${f1(x + 1)} ${y + 26}Z`; } return { d, col: 'rgba(228,238,178,.55)', w: 1.4 }; };
  const RACE = cyc(8.4);

  BVL.add('el-t3', {
    title: 'Numbers and waves', challenge: true,
    intro: 'From a light on the stairs to a space probe beyond the planets: how switches reason, add and remember, how a wave becomes numbers, and how those numbers get through the hiss without a mistake.',
    chapters: [
      { t: 'A fridge lamp beyond the planets', sub: '23 watts, 24 billion kilometres', s: [
        { k: 'draw', h: 'Voyager 1 is calling',
          n: "This is Voyager 1, more than twenty four billion kilometres from here. Its radio has twenty three watts, like the lamp in a fridge. The signal is on its way for most of a day. And what lands in a dish seventy metres wide is less than a billionth of a billionth of a watt. Yet its letters arrive without a mistake. How?",
          items: [
            { t: 'art', x: 780, y: 240, s: 1.2, paths: PROBE, at: 0 }, { t: 'art', x: 130, y: 300, s: 1.3, paths: DISH, at: 3 },
            ...[0, 1, 2, 3].map(i => ({ t: 'mover', x: `730-${520}*(0.16*t+${i / 4}-floor(0.16*t+${i / 4}))`, y: `250+50*(0.16*t+${i / 4}-floor(0.16*t+${i / 4}))`, r: 6, col: 'lime', trail: .5, at: 2 })),
            txt(800, 375, '$23$ W', 'gold', 1, 30, 'c'), { t: 'brace', x1: 175, y1: 470, x2: 790, y2: 470, at: 0 }, txt(482, 500, '$24\\,000\\,000\\,000$ km', 'ink', 0, 26, 'c'),
            txt(482, 225, 'about $22$ hours', 'lime', 2, 23, 'c'), txt(225, 415, '$1.6\\times10^{-19}$ W', 'rose', 3, 28), txt(215, 160, '“no mistakes”', 'gold2', 4.3, 24) ] },
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Turn a rule in words into switches', 'Add, subtract and remember with them', 'Say how often a wave has to be sampled', 'Work out the most that any radio can say', 'Find Voyager\'s own speed limit'],
          n: "Two halves, then. Turn everything into ones and noughts, and get those through the noise. We start small: on the stairs." },
      ] },

      { t: 'Switches that reason', sub: 'One and nought', s: [
        { k: 'draw', h: 'The light on the stairs',
          n: "One switch at the bottom, one at the top, and two wires that cross between them. Both down: dark. Flip the bottom one: light. Flip the top one as well: dark again. Put the bottom one back: light. So the lamp is on when exactly one of the two is up. Call up one and down nought, and your stairs follow a rule of logic: exclusive or.",
          items: [
            ln(70, 300, 200, 300, 'ink', 0), { t: 'circuit', parts: [{ t: 'ac', a: [70, 300], b: [70, 460] }, { t: 'wire', a: [70, 460], b: [600, 460] }, { t: 'wire', a: [600, 460], b: [600, 410] }, { t: 'lamp', a: [600, 410], b: [600, 330] }, { t: 'wire', a: [600, 330], b: [600, 300] }, { t: 'wire', a: [600, 300], b: [520, 300] }], at: 0, dur: 1.6 },
            ln(270, 235, 450, 365, 'dim', 0.4, { w: 3 }), ln(270, 365, 450, 235, 'dim', 0.4, { w: 3 }),
            ...[[270, 235], [270, 365], [450, 235], [450, 365], [200, 300], [520, 300]].map(p => ({ t: 'circle', x: p[0], y: p[1], r: 5, fill: 'ink', col: 'ink', at: 0.2 })),
            txt(200, 420, 'bottom', 'ink', 0, 21, 'c'), txt(510, 420, 'top', 'ink', 0, 21, 'c'),
            ...[[0, 0, 1, 2], [1, 0, 2, 3], [1, 1, 3, 4], [0, 1, 4, null]].flatMap(([a, b, at, until]) => { const o = { at, dur: .15, ...(until ? { until } : {}) }, ya = a ? 235 : 365, yb = b ? 235 : 365, on = a !== b; return [{ t: 'line', x1: 200, y1: 300, x2: 270, y2: ya, col: 'gold', w: 7, ...o }, { t: 'line', x1: 520, y1: 300, x2: 450, y2: yb, col: 'gold', w: 7, ...o }, ...(on ? [{ t: 'flow', pts: [[70, 284], [70, 300], [200, 300], [270, ya], [450, yb], [520, 300], [600, 300], [600, 352]], speed: 110, n: 13, r: 4.5, col: 'gold2', ...o }, { t: 'circle', x: 600, y: 370, r: 26, fill: 'rgba(250,215,110,.55)', col: 'gold2', w: 2, ...o }, { t: 'circle', x: 600, y: 370, r: '38+3*sin(5*t)', col: 'gold', w: 2, dash: [5, 9], ...o }] : [])]; }),
            { t: 'line', x1: 200, y1: 300, x2: 270, y2: 365, col: 'gold', w: 7, at: 0, until: 1, dur: .1 }, { t: 'line', x1: 520, y1: 300, x2: 450, y2: 365, col: 'gold', w: 7, at: 0, until: 1, dur: .1 },
            { t: 'cells', x: 700, y: 140, cell: 64, rows: [['bottom', 'top', 'lamp']], px: 18, at: 1 },
            ...[[0, 0, 0], [1, 0, 1], [1, 1, 0], [0, 1, 1]].map((r, i) => ({ t: 'cells', x: 700, y: 204 + 64 * i, cell: 64, rows: [r], cols: [[null, null, r[2] ? 'gold' : null]], px: 28, at: i + 1 })),
            txt(330, 130, 'lamp $=a\\oplus b$', 'gold2', 6, 28, 'c') ] },
        { k: 'tbl', h: 'Four rules, two numbers', rows: [['$a$', '$b$', 'AND $\\;ab$', 'OR $\\;a+b$', 'XOR $\\;a\\oplus b$', 'NAND $\\;\\overline{ab}$'], ['$0$', '$0$', '$0$', '$0$', '$0$', '$1$'], ['$0$', '$1$', '$0$', '$1$', '$1$', '$1$'], ['$1$', '$0$', '$0$', '$1$', '$1$', '$1$'], ['$1$', '$1$', '$1$', '$1$', '$0$', '$0$']],
          n: "In 1937 a student of twenty one, Claude Shannon, noticed that all switches obey one algebra. AND is written like times. OR is written like plus, so here one plus one is one. NAND means not both, and from that one gate you can build all the others." },
        { k: 'calc', h: 'Two out of three', q: 'Three sensors watch a reactor. The alarm must ring if at least two of them say yes. Find the simplest formula.',
          qn: 'Three sensors watch a reactor. The alarm must ring if at least two of them say yes. Find the simplest formula.',
          fig: [
            { t: 'cells', x: 660, y: 112, cell: 42, rows: [['a', 'b', 'c', 'bell']], px: 18 }, { t: 'cells', x: 660, y: 154, cell: 42, rows: Array.from({ length: 8 }, (_, i) => { const a = i >> 2 & 1, b = i >> 1 & 1, c = i & 1; return [a, b, c, a + b + c > 1 ? 1 : 0]; }), cols: Array.from({ length: 8 }, (_, i) => [null, null, null, (i >> 2 & 1) + (i >> 1 & 1) + (i & 1) > 1 ? 'gold' : null]), px: 21 },
            ...[3, 5, 6, 7].map(i => ({ t: 'rect', x: 656, y: 154 + 42 * i, w: 176, h: 42, col: 'gold', lw: 3, step: 0 })), txt(848, 427, '$\\checkmark$', 'lime', 3, 26, 'l', { at: undefined, step: 3 }), txt(848, 343, '$\\checkmark$', 'lime', 3, 26, 'l', { at: undefined, step: 3 }) ],
          steps: [
            { s: '$\\bar abc+a\\bar bc+ab\\bar c+abc$', why: 'four lines ring: one AND for each, joined by OR', n: 'Four lines of the table ring the bell. Each is one AND, and OR joins them.' },
            { s: '$x+x=x$, so write $abc$ three times', why: 'saying a thing twice changes nothing', n: 'Saying a thing twice changes nothing. So use the last line three times.' },
            { s: '$bc(\\bar a+a)+ca(\\bar b+b)+ab(\\bar c+c)=ab+bc+ca$', why: 'one of $a$ and $\\bar a$ is always $1$', n: "Pair it with each of the others. A or not A is always one, so it drops out. Any two of them: that's all." },
            { s: 'Check $110$: $1+0+0=1$. Check $100$: $0$', why: 'two lines of the table find most slips', n: "Check two lines of the table. Both fit. Remember this formula: it comes back twice." } ] },
        { k: 'q', q: 'In a lift, $a=1$ means the door is open and $b=1$ means it is too full. It may start if NOT ($a$ OR $b$). That is the same as', qn: 'In a lift, A means the door is open, and B means it is too full. It may start if not, A or B. Which of these is the same?',
          o: ['$\\bar a+\\bar b$', '$\\bar a\\,\\bar b$', '$\\overline{ab}$', '$ab$'], c: 1, a: '$\\overline{a+b}=\\bar a\\,\\bar b$',
          w: ['Not one of the two: the door is shut AND it is not too full', 'NOT turns an OR into an AND. That is De Morgan\'s law', 'The first starts with an open door, as long as the lift is empty. $\\overline{ab}$ says the same thing'],
          an: "B. Door shut, and not too full: the not turns the or into an and. The first answer, not A or not B, would let an empty lift start with its door open." },
      ] },

      { t: 'Adding with switches', sub: 'Carry one', s: [
        { k: 'draw', h: '$11+6$, in twos',
          n: "Now let switches add. Eleven plus six, in twos. One plus nought is one. One plus one is two: write nought, carry one. Nought, one, and the carry: the same again. Once more. And the last carry drops down. Sixteen and one: seventeen. Look at any column. The sum is the stairs: exclusive or. And the carry is one if at least two of the three are. That's your alarm.",
          items: [
            { t: 'cells', x: 180, y: 130, cell: 78, rows: [['', '', '', '', ''], ['', 1, 0, 1, 1], ['', 0, 1, 1, 0], ['', '', '', '', '']], px: 34, at: 1, marks: [{ r: 0, c: 4, rs: 4, at: 2, off: 3 }, { r: 0, c: 3, rs: 4, at: 3, off: 4 }, { r: 0, c: 2, rs: 4, at: 4, off: 5 }, { r: 0, c: 1, rs: 4, at: 5, off: 6 }, { r: 0, c: 0, rs: 4, at: 6, off: 8 }] },
            txt(166, 169, 'carry', 'gold', 3, 22, 'r'), txt(166, 247, '$11$', 'ink', 1, 26, 'r'), txt(166, 325, '$6$', 'ink', 1, 26, 'r'), txt(166, 403, 'sum', 'lime', 2, 22, 'r'),
            ...[[4, 1, 2], [3, 0, 3], [2, 0, 4], [1, 0, 5], [0, 1, 6]].map(([c, v, at]) => txt(219 + 78 * c, 403, `$${v}$`, 'lime', at + .2, 36, 'c')), ...[[2, 3.6], [1, 4.6], [0, 5.5]].map(([c, at]) => txt(219 + 78 * c, 169, '$1$', 'gold', at, 36, 'c')),
            ...[16, 8, 4, 2, 1].map((v, i) => txt(219 + 78 * i, 468, `$${v}$`, 'dim', 1, 22, 'c')), txt(375, 508, '$16+1=17$', 'lime', 7, 26, 'c'),
            txt(610, 190, '$s=a\\oplus b\\oplus c$', 'lime', 9, 29), txt(610, 232, 'the stairs', 'dim', 9, 21), txt(610, 325, '$c_{\\text{out}}=ab+bc+ca$', 'gold', 10, 26), txt(610, 367, 'the alarm', 'dim', 11, 21) ] },
        { k: 'draw', h: 'Waiting for the carry',
          n: "There's a catch. Each column waits for the carry from the one before. In a chain of sixty four, at ten picoseconds each, that's up to six hundred and forty. So one point six gigahertz at most. So let each block say beforehand whether it makes a carry or only hands one on. Then join them in pairs, in fours, in eights. Six stages, not sixty four: about eighty picoseconds.",
          items: [
            { t: 'art', x: 0, y: 0, paths: [ROW(150)], at: 1 }, { t: 'line', x1: 80, y1: 163, x2: `80+800*${upTo(6.4)}/6.4`, y2: 163, col: 'gold', w: 24, dur: .1, at: 1, until: 4 }, { t: 'line', x1: 80, y1: 163, x2: `80+800*((${RACE}+6.4-abs(${RACE}-6.4))/12.8)`, y2: 163, col: 'gold', w: 24, dur: .1, at: 4 },
            txt(80, 212, 'chain: $64\\times10$ ps $=640$ ps', 'gold', 2, 25), txt(880, 212, '$1.6$ GHz at most', 'rose', 3, 23, 'r'),
            { t: 'art', x: 0, y: 0, paths: [ROW(326), ...TREE], at: 4, dur: 2.5 },
            { t: 'line', x1: `80+400*((${RACE}+0.8-abs(${RACE}-0.8))/1.6)`, y1: `340+156*((${RACE}+0.8-abs(${RACE}-0.8))/1.6)`, x2: `880-400*((${RACE}+0.8-abs(${RACE}-0.8))/1.6)`, y2: `340+156*((${RACE}+0.8-abs(${RACE}-0.8))/1.6)`, col: 'lime', w: 7, dur: .1, at: 5 }, { t: 'mover', x: 480, y: 496, r: 9, col: 'lime', at: 5 },
            txt(80, 298, 'tree: $\\log_2 64=6$ stages, about $80$ ps', 'lime', 6, 25), txt(880, 298, 'the same race', 'dim', 6, 20, 'r') ] },
        { k: 'draw', h: 'Minus five is eleven',
          n: "And minus numbers? Bend the numbers into a wheel. Four bits give sixteen places, and after fifteen comes nought. Go five back from nought, and you land on eleven. So let eleven mean minus five. Now try seven minus five. Start at seven, and go eleven forwards. You land on two. So the adder can subtract. And minus five is quick to write: flip every bit of five, and add one.",
          items: [
            { t: 'circle', x: 270, y: 318, r: 150, col: 'dim', w: 2, at: 1 },
            ...Array.from({ length: 16 }, (_, n) => { const p = W(n, 176); return txt(p[0], p[1], `$${n}$`, n === 11 ? 'violet' : 'ink', 2, 23, 'c'); }),
            ...Array.from({ length: 16 }, (_, n) => { const a = W(n, 142), b = W(n, 158); return ln(a[0], a[1], b[0], b[1], 'dim', 2, { w: 2, dur: .3 }); }),
            ...hand(`-5*${upTo(2.5)}/2.5`, 'violet', { at: 3, until: 5 }), txt(70, 428, '$-5$', 'violet', 4, 30, 'c'),
            ...hand(`7+11*${upTo(4, 1.6)}/4`, 'gold', { at: 6 }), ...hand('7', 'gold', { at: 5, until: 6 }), { t: 'circle', x: W(2, 176)[0], y: W(2, 176)[1], r: 20, col: 'lime', w: 3, at: 7 },
            txt(530, 165, '$7+11=18$', 'gold', 6, 29), txt(530, 212, '$18-16=2$', 'lime', 7, 29), txt(530, 255, 'the $16$ falls off the edge', 'dim', 7.5, 21),
            txt(530, 340, '$5=0101$', 'ink', 9, 27), txt(530, 384, 'flip: $1010$', 'ink', 9.3, 27), txt(530, 428, 'add $1$: $\\;1011=11$', 'violet', 9.6, 27), txt(530, 480, '$-x\\;\\to\\;2^n-x$', 'gold2', 9.7, 29) ] },
        { k: 'q', q: 'Eight bits hold whole numbers from $-128$ to $127$. The register holds $100$. You add $50$. What does it say now?', qn: 'Eight bits hold numbers up to a hundred and twenty seven. It says one hundred. You add fifty. What does it say now?',
          o: ['$150$', '$127$', '$-106$', '$22$'], c: 2, a: '$150-256=-106$',
          w: ['$150$ is beyond $127$, so on the wheel it lies in the negative half: $150-256=-106$', '$127$ would need an end stop. A wheel has none', '$22=150-128$ takes off half a turn instead of a whole one'],
          an: "Minus a hundred and six. A hundred and fifty lies in the minus half, so take off a whole turn. A wheel has no end stop. In 1996 the first Ariane 5 squeezed a speed into sixteen bits. It didn't fit, the steering was fed nonsense, and within a minute the rocket blew up." },
      ] },

      { t: 'A ring that remembers', sub: 'Two gates, one bit', s: [
        { k: 'draw', h: 'Each one holds the other',
          n: "An adder forgets. So where does a bit stay? Take two NAND gates, and feed each output into the other gate. Say the top one gives a one. Then the bottom gate gets two ones, and answers nought. And that nought keeps the top one at one. Now give the lower input a short nought. The bottom gate has to say one, so the top one falls to nought. Let go, and it stays. That's a bit.",
          items: [
            { t: 'art', x: 430, y: 200, paths: NAND, at: 2 }, { t: 'art', x: 430, y: 400, paths: NAND, at: 2 }, { t: 'path', pts: TOPW, col: 'dim', w: 2.4, at: 2.4, until: 3 }, { t: 'path', pts: BOTW, col: 'dim', w: 2.4, at: 2.4, until: 4 },
            ln(170, 176, 360, 176, 'gold', 2, { w: 4 }), bit(150, 176, 1, { at: 2 }), ln(170, 424, 360, 424, 'gold', 2, { w: 4, until: 6 }), bit(150, 424, 1, { at: 2, until: 6 }), ln(170, 424, 360, 424, 'rgba(140,200,255,.55)', 6, { w: 2.6, until: 8, dur: .2 }), bit(150, 424, 0, { at: 6, until: 8 }), ln(170, 424, 360, 424, 'gold', 8, { w: 4, dur: .2 }), bit(150, 424, 1, { at: 8 }),
            ...wire(TOPW, 1, { at: 3, until: 7.5 }), ...wire(BOTW, 0, { at: 4, until: 7 }), ...wire(BOTW, 1, { at: 7 }), ...wire(TOPW, 0, { at: 7.5 }),
            { t: 'line', x1: 640, y1: 200, x2: 700, y2: 200, col: 'dim', w: 3, at: 2.4 }, { t: 'line', x1: 640, y1: 400, x2: 700, y2: 400, col: 'dim', w: 3, at: 2.4 },
            bit(728, 200, 1, { at: 3, until: 7.5, px: 44 }), bit(728, 400, 0, { at: 4, until: 7, px: 44 }), bit(728, 400, 1, { at: 7, px: 44 }), bit(728, 200, 0, { at: 7.5, px: 44 }),
            txt(150, 482, 'a short nought', 'blue', 6, 21, 'c', { until: 8 }), txt(150, 482, 'let go', 'gold', 8, 21, 'c'), txt(770, 300, 'it stays', 'gold2', 8, 27, 'l') ] },
        { k: 'draw', h: 'A row of bits can count',
          n: "Let it listen only to the tick of a clock, and it's called a flip-flop. Here's the beat. The first flip-flop turns over half as often, the next half as often again. Now look down any column: it's counting, in twos. The quartz in a watch swings thirty two thousand seven hundred and sixty eight times a second. That's two to the fifteen. So fifteen flip-flops later, you have one tick a second.",
          items: [
            ...[0, 1, 2, 3].map(k => ({ t: 'art', x: 0, y: 0, paths: [{ d: SQ(k), col: ['ink', 'gold', 'lime', 'violet'][k], w: 3.4 }], dur: 2, at: [0, 1, 2, 2.5][k] })),
            ...[['beat', 0], ['$\\div2$', 1], ['$\\div4$', 2], ['$\\div8$', 2.5]].map(([s, at], k) => txt(132, 158 + 84 * k, s, ['ink', 'gold', 'lime', 'violet'][k], at, 24, 'r')),
            { t: 'line', x1: `150+42*${CN}`, y1: 120, x2: `150+42*${CN}`, y2: 436, col: 'rgba(240,244,232,.6)', w: 2, dur: .1, at: 3 }, ...[0, 1, 2, 3].map(k => ({ t: 'mover', x: `868+3000*(1-(floor(${CN}/${2 ** k})-2*floor(${CN}/${2 ** (k + 1)})))`, y: 155 + 84 * k, r: 14, col: ['ink', 'gold', 'lime', 'violet'][k], at: 3 })), ...[0, 1, 2, 3].map(k => ({ t: 'circle', x: 868, y: 155 + 84 * k, r: 17, col: 'dim', w: 2, at: 3 })),
            ...Array.from({ length: 16 }, (_, n) => txt(171 + 42 * n, 458, `$${n}$`, 'dim', 3, 20, 'c')), txt(486, 505, '$32\\,768=2^{15}$: fifteen in a row, one tick a second', 'gold2', 6, 24, 'c') ] },
        { k: 'q', q: 'A stopwatch counts seconds from $0$ to $59$. How many flip-flops does that counter need?', qn: 'A stopwatch counts seconds from nought to fifty nine. How many flip-flops does that counter need?',
          o: ['$5$', '$6$', '$30$', '$60$'], c: 1, a: '$2^5=32<60\\le 64=2^6$: six',
          w: ['$n$ bits have $2^n$ states, and you need $60$', 'Five reach only $31$. Six reach $63$, so the logic jumps back after $59$', '$60$ would be one for each second. $30$ counts two states for each and adds instead of multiplying'],
          an: "Six. Every bit doubles the number of states, and two to the six is sixty four. Five bits stop at thirty one. Sixty would be one for each second." },
      ] },

      { t: 'Waves into numbers', sub: 'How often must you look?', s: [
        { k: 'draw', h: 'The wheel that turns backwards',
          n: "A voice isn't ones and noughts. It's a smooth wave. So look at it at regular moments, and write down numbers. But looking now and then can fool you. This wheel has twelve spokes and turns one point nine times a second. A film takes twenty four pictures a second. Between two pictures, each spoke gets almost to the place of the next. So in the film, the wheel creeps backwards.",
          items: [
            { t: 'circle', x: 250, y: 300, r: 140, col: 'ink', w: 7, at: 4 }, ...spokes(250, 300, 138, 12, '342*t', 4, true), { t: 'circle', x: 250, y: 300, r: 14, fill: 'ink', col: 'ink', at: 4 }, txt(250, 475, '$22.8$ spokes a second', 'gold', 4, 23, 'c'),
            { t: 'rect', x: 520, y: 130, w: 380, h: 316, col: 'dim', fill: 'rgba(0,0,0,.35)', at: 5 }, ...[0, 1].flatMap(s => Array.from({ length: 9 }, (_, i) => ({ t: 'rect', x: 530 + i * 41.5, y: s ? 428 : 138, w: 20, h: 10, col: 'dim', fill: 'rgba(228,238,178,.35)', lw: 1, dur: .2, at: 5 }))),
            { t: 'circle', x: 710, y: 288, r: 124, col: 'ink', w: 7, at: 5 }, ...spokes(710, 288, 122, 12, '-1.5*floor(12*t)', 5), { t: 'circle', x: 710, y: 288, r: 13, fill: 'ink', col: 'ink', at: 5 }, txt(710, 475, '$22.8-24=-1.2$', 'rose', 7, 23, 'c'), txt(480, 512, 'both at half speed', 'dim', 5, 20, 'c') ] },
        { k: 'draw', h: 'Nine swings, ten samples',
          n: "Sound does the same. Here's a tone: nine swings. Take ten samples of it. Now look only at the dots. They sit just as well on one slow swing: a tone that was never there. That's aliasing. The false tone comes out at the difference between the two rates. So sample more than twice as often as the highest tone swings. Then, surprisingly, nothing at all is lost. The dots fix the whole wave.",
          items: [
            { t: 'graph', x: 90, y: 140, w: 780, h: 270, xr: [0, 1], yr: [-1.2, 1.2], fns: [{ f: 'sin(18*pi*x)', col: 'lime', w: 2.6 }], at: 1, until: 3, dim: true, dur: 2 }, { t: 'mover', x: `90+780*${upTo(5)}/5`, y: `275-112.5*sin(56.549*${upTo(5)}/5)`, r: 8, col: 'lime', at: 1, until: 3 }, txt(880, 418, 'time', 'dim', 1, 20, 'r'),
            ...Array.from({ length: 11 }, (_, i) => ({ t: 'mover', x: 90 + 78 * i, y: f1(275 - 112.5 * Math.sin(1.8 * PI * i)), r: 9, col: 'gold2', at: f3(2 + i * .07) })),
            { t: 'graph', x: 90, y: 140, w: 780, h: 270, xr: [0, 1], yr: [-1.2, 1.2], acol: 'rgba(0,0,0,0)', fns: [{ f: '-sin(2*pi*x)', col: 'rose', w: 5 }], at: 4, dur: 2.5 },
            txt(480, 448, 'false tone: $\\;|f-f_s|$', 'rose', 6, 27, 'c'), txt(480, 500, 'safe: $\\;f_s>2f_{\\max}$', 'gold2', 7, 30, 'c') ] },
        { k: 'tip', warn: true, h: 'First the filter', wrong: 'Sample first. If a false tone turns up, filter it out afterwards.',
          p: 'A CD takes $44\\,100$ samples a second. A dog whistle at $25$ kHz comes out at $44.1-25=19.1$ kHz, among the real tones. Cut off everything too high before you sample.', strikeAt: 1,
          n: "Can't you just filter out the false tone afterwards? No. On a CD, a dog whistle at twenty five kilohertz turns into nineteen point one, and nothing marks it as false. So the filter has to come first." },
        { k: 'q', q: 'A recorder takes $48\\,000$ samples a second, and somebody forgot the filter. A $30$ kHz squeak gets in. What is on the recording?', qn: 'A recorder takes forty eight thousand samples a second, and somebody forgot the filter. A squeak at thirty kilohertz gets in. What is on the recording?',
          o: ['nothing: it is too high', 'a tone of $30$ kHz', 'a tone of $6$ kHz', 'a tone of $18$ kHz'], c: 3, a: '$48-30=18$ kHz',
          w: ['The limit is half of $48$, so $24$ kHz. $30$ is above it', 'It comes out at the difference to the sampling rate: $48-30=18$ kHz', '$6$ is the distance to the limit of $24$, not to the rate of $48$. And it does not vanish: the samples are still taken'],
          an: "Eighteen kilohertz: forty eight minus thirty. Six is how far it lies above the limit." },
      ] },

      { t: 'The hiss and the limit', sub: 'How much can you say?', s: [
        { k: 'draw', h: 'Louder is not clearer',
          n: "Now send it. And meet the enemy. In anything warm, electrons jiggle, and that makes a hiss. Its power is k T times the bandwidth you listen to. Near the sender, the signal stands well above it. Far away, the signal has shrunk, but the hiss hasn't. So turn up the amplifier! The signal grows, and the hiss grows with it. Only the ratio counts: signal to noise.",
          items: [
            ln(100, 290, 870, 290, 'axis', 2, { w: 1.6 }), ...noisy('0', 10, '1', { col: 'rose', at: 2, until: 4 }), ...noisy(`95*${upTo(1)}`, 10, '1', { at: 4, until: 5 }), ...noisy(`95-77*${upTo(3)}/3`, 10, '1', { at: 5, until: 6 }), ...noisy('18', 10, `1+3.6*${upTo(2.5)}/2.5`, { at: 6 }),
            txt(100, 140, 'hiss: $N=kTB$', 'rose', 3, 28), txt(870, 140, 'near the sender', 'lime', 4, 23, 'r', { until: 5 }), txt(870, 140, 'far away', 'lime', 5, 23, 'r', { until: 6 }), txt(870, 140, 'far away, amplified', 'lime', 6, 23, 'r'), txt(480, 495, 'what counts: $\\;S/N$', 'gold2', 8, 30, 'c') ] },
        { k: 'def', term: "Shannon's limit, 1948", text: '$C=B\\log_2\\!\\left(1+\\dfrac SN\\right)$ bits a second, through a channel of bandwidth $B$. $\\;S/N$ is a plain number: every $10$ dB is a factor of ten, so $30$ dB means $1000$.',
          n: "In 1948 Shannon, the student with the switches, worked out how much you can say through that hiss: bandwidth, times the log to base two of one plus S over N. Stay below that, and you can have as few mistakes as you like. Above it, you can't. And S over N is a plain number: thirty decibels means a thousand, not thirty." },
        { k: 'draw', h: 'More power, or more room?',
          n: "Try it on your Wi-Fi. Eighty megahertz, signal a thousand times the noise: about eight hundred megabits a second. Use ten times the power. You get a third more. That's the log for you. Now take twice the bandwidth instead. Twice the hiss gets in as well, and it's still eighty per cent more. Room beats shouting. That's why states sell it for billions.",
          items: [
            { t: 'chart', x: 110, y: 130, w: 240, h: 300, vals: [797], max: 1560, cols: ['blue'], px: 24, at: 1 }, { t: 'chart', x: 360, y: 130, w: 240, h: 300, vals: [797], to: [1063], toAt: 2.5, max: 1560, dp: 0, cols: ['rose'], px: 24, at: 2 }, { t: 'chart', x: 610, y: 130, w: 240, h: 300, vals: [797], to: [1435], toAt: 5.5, max: 1560, dp: 0, cols: ['lime'], px: 24, at: 5 },
            ln(110, 276.7, 850, 276.7, 'dim', 2, { dash: [6, 7], w: 1.6 }), txt(230, 456, '$S/N=1000$', 'blue', 1, 22, 'c'), txt(480, 456, 'power $\\times10$', 'rose', 2, 22, 'c'), txt(730, 456, 'bandwidth $\\times2$', 'lime', 5, 22, 'c'), txt(480, 502, '$+33\\,\\%$', 'rose', 3, 27, 'c'), txt(730, 502, '$+80\\,\\%$', 'lime', 6, 27, 'c'), txt(100, 125, 'Mbit/s', 'dim', 1, 21, 'r') ] },
        { k: 'calc', h: "Voyager's speed limit", q: '$1.6\\times10^{-19}$ W arrive from Voyager. The receiver is cooled to $20$ K. Use as much bandwidth as you like. How many bits a second are possible at most? ($k=1.38\\times10^{-23}$ J/K)',
          qn: "Back to Voyager. Its power is on the board, and the receiver is cooled to twenty kelvin. Use as much bandwidth as you like. How many bits a second are possible at most?",
          fig: [
            { t: 'graph', x: 630, y: 160, w: 280, h: 250, xr: [0, 3000], yr: [0, 1000], fns: [{ f: '1.442695*x*ln(1+579.71/(x+0.001))', col: 'lime' }], trace: { x: '1500-1400*cos(0.6*t)' } }, txt(618, 130, '$C$ (bit/s)', 'lime', null, 20), txt(915, 436, '$B$ (Hz)', 'dim', null, 20, 'r'), { t: 'line', x1: 630, y1: 200.9, x2: 910, y2: 200.9, col: 'gold', dash: [7, 6], w: 2, step: 2 }, txt(916, 180, '$836$', 'gold', null, 23, 'r', { step: 3 }) ],
          steps: [
            { s: '$\\dfrac SN=\\dfrac{S}{kTB}=\\dfrac{580}{B}$', why: 'twice the bandwidth, twice the hiss', n: 'The noise is k T B. So S over N is five hundred and eighty, divided by the bandwidth.' },
            { s: '$B$ large: $\\;\\log_2(1+x)\\approx\\dfrac{x}{\\ln2}$', why: 'for small $x$, $\\;\\ln(1+x)\\approx x$', n: 'Make the band wide, and the ratio gets tiny. Then the log is just that ratio, over the natural log of two.' },
            { s: '$C\\to B\\cdot\\dfrac{S}{kTB\\,\\ln2}=\\dfrac{S}{kT\\ln2}$', why: 'the bandwidth cancels', n: "Multiply by B, and B cancels. So there's a ceiling, even with all the room in the world." },
            { s: '$C=\\dfrac{1.6\\times10^{-19}}{(1.38\\times10^{-23})(20)(0.693)}=836$ bit/s', why: 'Voyager really sends $160$', n: 'Eight hundred and thirty six bits a second. Voyager sends a hundred and sixty, a fifth of what nature allows. So no mistakes is possible.' } ] },
      ] },

      { t: 'Riding on a wave', sub: 'Why radio needs a carrier', s: [
        { k: 'draw', h: 'An aerial for your voice',
          n: "How do you get it into the air? With an aerial, a rod where charge swings up and down. It works best at a quarter of a wavelength. For your voice, a thousand swings a second, that's seventy five kilometres. Good luck putting that up. At a hundred megahertz it's seventy five centimetres. For Wi-Fi, one and a half centimetres. So let a fast wave carry the slow one.",
          items: [
            ln(210, 150, 210, 440, 'ink', 1, { w: 8 }), ln(110, 444, 330, 444, 'dim', 1, { w: 4 }), ...Array.from({ length: 9 }, (_, i) => ({ t: 'mover', x: 210, y: `${170 + i * 30}-${f1(22 * Math.sin((i + 1) / 10 * PI / 2))}*sin(3*t)`, q: -1, r: 10, at: 1 })),
            ...Array.from({ length: 3 }, (_, i) => ({ t: 'circle', x: 210, y: 300, r: `40+22*(0.6*t+${i}-3*floor((0.6*t+${i})/3))`, col: 'rgba(160,220,120,.45)', w: 2.4, dur: .2, at: 1 })),
            { t: 'brace', x1: 96, y1: 150, x2: 96, y2: 440, at: 2 }, txt(82, 295, '$\\dfrac\\lambda4$', 'gold2', 2, 28, 'r'), txt(210, 490, '$\\lambda/4=c/(4f)$', 'gold2', 2, 25, 'c'),
            ...[['your voice', '$1$ kHz', '$75$ km', 'rose', 3], ['FM radio', '$100$ MHz', '$75$ cm', 'lime', 5], ['Wi-Fi', '$5$ GHz', '$1.5$ cm', 'lime', 6]].flatMap(([a, b, c, col, at], i) => [txt(420, 200 + 90 * i, a, 'ink', at, 24), txt(715, 200 + 90 * i, b, 'dim', at, 22, 'r'), txt(890, 200 + 90 * i, c, col, at, 32, 'r'), ln(420, 244 + 90 * i, 890, 244 + 90 * i, 'rgba(228,238,178,.25)', at, { w: 1.4 })]), txt(420, 140, 'needs an aerial of', 'dim', 3, 21) ] },
        { k: 'draw', h: 'One wave becomes three',
          n: "Take a carrier, and let its height follow the voice. That's amplitude modulation, A M. In maths it's one cosine times another, and that makes two new waves: one at the sum of the frequencies, one at the difference. So on the air there are really three. That's why a station needs twice the width of its highest tone. In your radio, a diode and a capacitor get the voice back out.",
          items: [
            ...am(0), ...envl(1, 0), ...envl(-1, 0), txt(670, 190, 'voice: $5$ kHz', 'lime', 0, 23), txt(670, 240, 'carrier: $1000$ kHz', 'violet', 0, 23), txt(670, 285, '(not to scale)', 'dim', 0, 20),
            txt(90, 352, '$\\cos a\\cos b=\\tfrac12\\cos(a+b)+\\tfrac12\\cos(a-b)$', 'gold2', 2, 24),
            { t: 'arrow', x1: 90, y1: 490, x2: 660, y2: 490, col: 'axis', w: 2, at: 2.5 }, ln(375, 490, 375, 390, 'violet', 2.5, { w: 9 }), ln(255, 490, 255, 440, 'lime', 2.7, { w: 9 }), ln(495, 490, 495, 440, 'lime', 2.9, { w: 9 }), txt(375, 514, '$1000$', 'violet', 2.5, 21, 'c'), txt(255, 514, '$995$', 'lime', 2.7, 21, 'c'), txt(495, 514, '$1005$', 'lime', 2.9, 21, 'c'), txt(672, 490, 'kHz', 'dim', 2.5, 20),
            { t: 'brace', x1: 255, y1: 424, x2: 365, y2: 424, at: 4 }, { t: 'brace', x1: 385, y1: 424, x2: 495, y2: 424, at: 4 }, txt(530, 424, '$10$ kHz wide', 'gold', 4, 22) ] },
        { k: 'draw', h: 'Sixty four points',
          n: "Digital radio sends points. Each symbol has a height and a phase, so it's a place on a plane. Sixty four places are six bits in one go. Noise shakes every point. While the clouds stay apart, you can tell which is which. Let the noise grow, and neighbours get mixed up. Then your phone drops to sixteen places, four bits. So when you walk away from the router, the words don't get fainter. They get slower.",
          items: [
            { t: 'arrow', x1: 90, y1: 315, x2: 500, y2: 315, col: 'axis', w: 1.6, at: 1 }, { t: 'arrow', x1: 290, y1: 515, x2: 290, y2: 115, col: 'axis', w: 1.6, at: 1 },
            ...qam(8, 48, '0', { at: 1, until: 3 }), ...qam(8, 48, '4', { at: 3, until: 5 }), ...qam(8, 48, `4+14*${upTo(3)}/3`, { at: 5, until: 6 }), ...qam(4, 108, '17', { at: 6 }),
            txt(540, 190, '$64=2^6$: six bits', 'gold', 2, 28), txt(540, 245, 'quiet: all clear', 'lime', 4, 24), txt(540, 300, 'noisy: mixed up', 'rose', 5, 24), txt(540, 375, '$16=2^4$: four bits', 'gold', 6, 28), txt(540, 420, 'same noise, clear', 'lime', 6.5, 24), txt(540, 490, 'slower, not fainter', 'gold2', 7, 23) ] },
        { k: 'q', q: 'Next to the router your laptop goes from $64$ points to $256$. How many bits does each symbol carry now?', qn: 'Next to the router, your laptop goes from sixty four points to two hundred and fifty six. How many bits does each symbol carry now?',
          o: ['$8$', '$12$', '$24$', '$256$'], c: 0, a: '$256=2^8$: eight bits',
          w: ['Bits count doublings: $\\log_2 256=8$', 'Four times as many points, but only two bits more', '$24$ multiplies the six bits by four. That is the slip Shannon\'s log is there to stop'],
          an: "Eight. Bits count doublings, and two hundred and fifty six is two to the eight. Twenty four multiplies the bits by four. Each new bit costs double the points: that's the log again." },
      ] },

      { t: 'Without a mistake', sub: 'The alarm, once more', s: [
        { k: 'calc', h: 'Send it three times', q: 'One bit in a hundred arrives wrong. So you send each bit three times and let the copies vote. How often is the vote wrong, and what does it cost?',
          qn: 'One bit in a hundred arrives wrong. So you send each bit three times, and let the copies vote. How often is the vote wrong, and what does it cost?',
          fig: [
            { t: 'cells', x: 640, y: 140, cell: 54, rows: [[1, 0, 1, 1, 0], [1, 0, 0, 1, 0], [1, 1, 1, 1, 0]], cols: [[null, null, null, null, null], [null, null, 'rose', null, null], [null, 'rose', null, null, null]], px: 24 }, { t: 'cells', x: 640, y: 340, cell: 54, rows: [[1, 0, 1, 1, 0]], cols: [['lime', 'lime', 'lime', 'lime', 'lime']], px: 24, step: 0 }, txt(628, 221, 'copies', 'dim', null, 21, 'r'), txt(628, 367, 'vote', 'lime', null, 21, 'r', { step: 0 }), txt(775, 430, '$ab+bc+ca$', 'gold', null, 26, 'c', { step: 0 }) ],
          steps: [
            { s: 'The vote is $ab+bc+ca$: wrong only if two or three copies are', why: 'the alarm again', n: "The vote is your alarm formula, for the third time. It fails only if at least two copies do." },
            { s: 'Two wrong: $3(0.01)^2(0.99)=0.000297$', why: 'three ways to choose the good copy', n: 'Exactly two wrong can happen in three ways: zero point nought nought nought two nine seven.' },
            { s: 'Three wrong: $(0.01)^3=0.000001$. Together $0.0298\\,\\%$', why: 'one bit in about $3400$', n: 'All three wrong: one in a million. Together, one bit in about three thousand four hundred.' },
            { s: 'Cost: one third of the speed', why: 'and still not zero mistakes', n: "But you send at a third of the speed. And more copies make it slower still." } ] },
        { k: 'tip', more: true, h: 'What Shannon saw', p: 'Everyone thought: no mistakes, no speed. Shannon proved that with $1\\,\\%$ of wrong bits you can keep $92\\,\\%$ of the speed, with as few mistakes as you like, if you protect long blocks together. How, he did not say. Codes that come close were found in 1993.',
          n: "So everyone thought: no mistakes, no speed. Shannon proved them wrong. Even with one bad bit in a hundred, you can keep ninety two per cent of the speed, with as few mistakes as you like. You must protect long blocks together. How, he didn't say. That took until 1993." },
        { k: 'xq', ctx: 'A wireless link carries music up to $20$ kHz, in two channels, $24$ bits a sample. It takes $48\\,000$ samples a second. Its radio channel is $500$ kHz wide.',
          ctxn: 'A wireless link carries music up to twenty kilohertz, in two channels. The numbers are on the board.',
          parts: [
            { q: 'Is that sampling rate enough, and what must come before the sampler?', qn: 'Is that sampling rate enough, and what must come before the sampler?', m: 2,
              a: ['B1 Yes: $48>2\\times20=40$ kHz', 'B1 A filter that cuts off everything above $24$ kHz'],
              an: 'Yes: forty eight is more than twice twenty. Before it, a filter that cuts off everything above twenty four.' },
            { q: 'How many bits a second must it send?', qn: 'How many bits a second must it send?', m: 2,
              a: ['M1 $48\\,000\\times24\\times2$', 'A1 $2.30$ Mbit/s'],
              an: 'Samples times bits times channels: two point three megabits a second.' },
            { q: 'The signal to noise ratio is $20$ dB. Does the music get through?', qn: 'The signal to noise ratio is twenty decibels. Does the music get through?', m: 3,
              a: ['M1 $20$ dB is $S/N=100$', 'M1 $C=500\\,000\\,\\log_2(101)$', 'A1 $3.33$ Mbit/s, more than $2.30$: yes'],
              w: 'Putting in $20$ instead of $100$ gives $2.20$, and the wrong verdict.',
              an: "Twenty decibels is a hundred. The limit is three point three three megabits, so yes. Put in twenty, and you'd say no." },
            { q: 'Behind a wall it is $10$ dB. What now? Which ratio would just do?', qn: 'Behind a wall it is ten decibels. What now, and which ratio would just do?', m: 3,
              a: ['B1 $C=500\\,000\\,\\log_2(11)=1.73$ Mbit/s: too little', 'M1 $2^{2.304/0.5}-1$', 'A1 $23.4$, which is $13.7$ dB'],
              an: 'Now the limit is one point seven three: too little. Turn the formula round, and you need a ratio of twenty three, about fourteen decibels.' } ] },
        { k: 'sum', p: ['Two out of three, $ab+bc+ca$: an alarm, a carry, a vote', 'Minus $x$ is $2^n-x$: the adder subtracts. Two gates in a ring keep a bit', 'Filter first, then sample: $\\;f_s>2f_{\\max}$', '$C=B\\log_2(1+S/N)$: bandwidth beats power', 'Below the limit, mistakes can be made as rare as you like'],
          n: "So that's how Voyager does it. Switches reason, add and remember. Look at a wave more than twice per swing, and it turns into numbers with nothing lost. Send those below Shannon's limit, well protected, and the hiss can't touch them." },
      ] },
    ],
  });
})();
