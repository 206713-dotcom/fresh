// BPhO Round 1, 1.1, How Round 1 works. Video lesson script (format: beyond/FORMAT.md section 7).
// Colours: marks and answers gold, working blue, slips rose, what moves gold2, things that are paid green.
(function () {
  const N = v => String(+v.toFixed(3));
  const loop = (T, p = 0) => `(t+${p}-${T}*floor((t+${p})/${T}))`, cl = u => `((abs(${u})-abs((${u})-1)+1)/2)`, on = (s, a, b) => `((sign(${s}-${N(a)})-sign(${s}-${N(b)}))/2)`;
  // the bouncing ball: dropped from 1.5 m, keeps 80% of its speed; slowed to 0.45 of real time
  const g = 9.81, v0 = Math.sqrt(2 * g * 1.5), T1 = v0 / g, V1 = .8 * v0, T2 = T1 + 2 * V1 / g, V2 = .8 * V1, T3 = T2 + 2 * V2 / g, S = `(0.45*${loop(5.6)})`, Sb = `(${S}*${on(S, -1, T3)})`;
  const H = `(${on(S, -1, T1)}*(1.5-4.905*${S}^2)+${on(S, T1, T2)}*(${N(V1)}*(${S}-${N(T1)})-4.905*(${S}-${N(T1)})^2)+${on(S, T2, T3)}*(${N(V2)}*(${S}-${N(T2)})-4.905*(${S}-${N(T2)})^2))`;
  const VV = `(${on(S, -1, T1)}*(0-9.81*${S})+${on(S, T1, T2)}*(${N(V1)}-9.81*(${S}-${N(T1)}))+${on(S, T2, T3)}*(${N(V2)}-9.81*(${S}-${N(T2)})))`;
  const bx = x => 420 + x / 2.4 * 440, by = v => 310 - v / 6 * 165;
  const seg = (a, b, c, d, at, dash) => ({ t: 'line', x1: bx(a), y1: by(b), x2: bx(c), y2: by(d), col: dash ? 'dim' : 'gold', w: dash ? 2 : 3.4, ...(dash ? { dash: [6, 6] } : {}), at });
  // the bubble: 40 m down to the surface in 6 s, its radius as the cube root of the volume
  const bu = cl(`(${loop(7)}/6)`), br = `(15*exp(ln(4.885/(1+3.885*(1-${bu})))/3))`;
  // the slide: 2 s down a curve, then 2.5 s along the floor
  const ds = loop(6), du = `(${cl(`(${ds}/2)`)}^2)`, df = `(2.5*${cl(`((${ds}-2)/2.5)`)})`, slide = Array.from({ length: 31 }, (_, i) => { const u = i / 30; return [90 + 300 * u, 200 + 200 * (1 - (1 - u) * (1 - u))]; });
  const part = (x, y, w, name, marks, mins, at, o = {}) => [{ t: 'rect', x, y, w, h: 44, col: o.col || 'blue', fill: o.fill || 'rgba(120,170,230,.18)', at }, { t: 'text', x: x + 12, y: y + 22, s: `${name}: ${marks} marks`, px: 20, at }, { t: 'text', x: x + w + 12, y: y + 22, s: `${mins} min`, px: 18, col: 'dim', at }];
  const drop = (x, y0, h, p) => ({ t: 'mover', x, y: `${y0}+${h}*((${loop(2.7, p)})/2.7)^2`, r: 8, col: 'blue', at: 1 });
  const row = (y, s, at, lab, o = {}) => [{ t: 'text', x: 90, y, s, px: o.px || 23, col: o.col || 'ink', at }, { t: 'line', x1: 540, y1: y, x2: 600, y2: y, col: 'gold', w: 2, at: o.la || at + .4 }, { t: 'text', x: 615, y, s: lab, col: 'gold', px: 20, at: o.la || at + .4 }];

  BVL.add('b1-1-1', {
    title: 'How Round 1 works',
    intro: 'A right answer with no working earns nothing. See how the two hours divide, how to choose, and how to set out a solution so that every line can be paid for, with short questions and a long one.',
    chapters: [
      { t: 'Right answer, no marks', sub: 'And the other way round', s: [
        { k: 'draw', h: 'Who gets the marks?',
          n: "A child goes down a smooth slide, three metres high. How fast at the bottom? Student one writes: seven point six seven metres per second. That's all, and it's correct. Student two writes the energy equation, rearranges it, puts the numbers in, and then hits the wrong key. Seven point seven six. Wrong. Now, in Round One of the Physics Olympiad, who gets the marks? Student two gets most of them. Student one gets nothing. Not one. A bare final answer earns no credit, even when it's right.",
          items: [
            { t: 'rect', x: 70, y: 120, w: 380, h: 340, col: 'dim', fill: 'rgba(240,240,220,.06)', at: 2 }, { t: 'text', x: 90, y: 148, s: 'student 1', col: 'dim', px: 18, at: 2 },
            { t: 'text', x: 110, y: 260, s: '$7.67\\ \\text{m s}^{-1}$', px: 32, at: 2.4 }, { t: 'text', x: 110, y: 320, s: 'correct', col: 'green', px: 22, at: 3.4 },
            { t: 'rect', x: 510, y: 120, w: 380, h: 340, col: 'dim', fill: 'rgba(240,240,220,.06)', at: 4 }, { t: 'text', x: 530, y: 148, s: 'student 2', col: 'dim', px: 18, at: 4 },
            { t: 'text', x: 540, y: 200, s: '$mgh = \\tfrac12mv^2$', px: 24, at: 4 }, { t: 'text', x: 540, y: 255, s: '$v = \\sqrt{2gh}$', px: 24, at: 4.3 }, { t: 'text', x: 540, y: 310, s: '$= \\sqrt{2\\times9.81\\times3.0}$', px: 24, at: 4.6 },
            { t: 'text', x: 540, y: 370, s: '$= 7.76\\ \\text{m s}^{-1}$', px: 24, at: 5 }, { t: 'strike', x1: 560, y1: 385, x2: 700, y2: 355, at: 6 }, { t: 'text', x: 880, y: 396, s: 'wrong key', al: 'r', px: 18, col: 'rose', at: 6 },
            { t: 'text', x: 700, y: 430, s: 'most of the marks', al: 'c', px: 26, col: 'gold', at: 8 }, { t: 'text', x: 260, y: 430, s: '0', al: 'c', px: 40, col: 'rose', at: 9 },
            { t: 'text', x: 480, y: 500, s: 'a bare final answer earns no credit', al: 'c', px: 21, at: 11 } ] },
        { k: 'pts', h: 'By the end of this lesson you can', p: ['Split two hours so that no mark costs too much', 'Set out a solution line by line', 'Handle "show that", sketches, and parts that go wrong', 'Take a long question to pieces'],
          n: "So today is about the space between the question and the answer, because that's where the marks are. We'll do the clock first, then the writing, then whole questions." },
      ] },

      { t: 'Two hours, and what they buy', sub: 'Seventy-two seconds a mark', s: [
        { k: 'draw', h: 'One price for every mark',
          n: "Round One is two hours, with a calculator. Section One is short questions. You choose what to do, and at most fifty marks count. Section Two has four long questions, twenty five marks each, and you answer two, at about half an hour each. That leaves an hour for Section One. Now divide: sixty minutes for fifty marks, or thirty for twenty five. Either way, a mark costs seventy two seconds. So a five-mark part is a six-minute job. Once you've spent ten on it, walk away.",
          items: [
            { t: 'rect', x: 100, y: 190, w: 380, h: 90, col: 'blue', fill: 'rgba(120,170,230,.18)', at: 1 }, { t: 'text', x: 290, y: 220, s: 'Section 1: short questions', al: 'c', px: 20, at: 1 }, { t: 'text', x: 290, y: 252, s: 'at most 50 marks count', al: 'c', px: 19, col: 'gold', at: 2 },
            { t: 'rect', x: 480, y: 190, w: 190, h: 90, col: 'violet', fill: 'rgba(170,140,230,.18)', at: 3 }, { t: 'text', x: 575, y: 220, s: 'long question', al: 'c', px: 20, at: 3 }, { t: 'text', x: 575, y: 252, s: '25 marks', al: 'c', px: 19, col: 'gold', at: 3.3 },
            { t: 'rect', x: 670, y: 190, w: 190, h: 90, col: 'violet', fill: 'rgba(170,140,230,.18)', at: 3.5 }, { t: 'text', x: 765, y: 220, s: 'long question', al: 'c', px: 20, at: 3.5 }, { t: 'text', x: 765, y: 252, s: '25 marks', al: 'c', px: 19, col: 'gold', at: 3.7 },
            ...[[100, '0'], [480, '60'], [670, '90'], [860, '120 min']].map(q => ({ t: 'text', x: q[0], y: 308, s: q[1], al: 'c', col: 'dim', px: 18, at: 1 })),
            { t: 'mover', x: `100+760*${loop(16)}/16`, y: 170, r: 8, at: 0 }, { t: 'text', x: 100, y: 130, s: 'the clock', col: 'gold2', px: 18, at: 0 },
            { t: 'text', x: 290, y: 365, s: '$\\dfrac{60\\ \\text{min}}{50} = 1.2\\ \\text{min}$', al: 'c', px: 24, at: 5 }, { t: 'text', x: 670, y: 365, s: '$\\dfrac{30\\ \\text{min}}{25} = 1.2\\ \\text{min}$', al: 'c', px: 24, at: 5.5 },
            { t: 'text', x: 480, y: 440, s: '72 seconds a mark', al: 'c', px: 32, col: 'gold', at: 6 }, { t: 'text', x: 480, y: 492, s: '5 marks: 6 minutes', al: 'c', px: 22, at: 7 } ] },
        { k: 'draw', h: 'Shop around',
          n: "In Section One you're shopping. So look at the whole shelf before you buy. Say there are ten minutes left and four parts still open. Next to each, write how long you think it'll take. Part P has the most marks, and it looks grand. But it eats eight minutes, and nothing fits in the two that are left. So P is worth five. Can you do better with two small ones?",
          items: [
            { t: 'line', x1: 110, y1: 130, x2: 110, y2: 420, col: 'dim', w: 2, at: 2 }, { t: 'line', x1: 760, y1: 130, x2: 760, y2: 420, col: 'rose', w: 2.4, dash: [7, 7], at: 2 }, { t: 'text', x: 760, y: 448, s: '10 min left', al: 'c', col: 'rose', px: 19, at: 2 },
            ...part(110, 145, 520, 'P', 5, 8, 3), ...part(110, 215, 260, 'Q', 3, 4, 3.2), ...part(110, 285, 390, 'R', 4, 6, 3.4), ...part(110, 355, 260, 'S', 2, 4, 3.6),
            { t: 'hl', x: 104, y: 139, w: 532, h: 56, at: 4, until: 7 }, { t: 'text', x: 695, y: 200, s: '2 min lost', al: 'c', col: 'rose', px: 18, at: 5 },
            { t: 'text', x: 110, y: 488, s: 'P alone: 5 marks', px: 24, col: 'gold', at: 6 }, { t: 'text', x: 420, y: 488, s: 'two small ones: ?', px: 24, at: 7 } ] },
        { k: 'q', q: 'Ten minutes left. P: 5 marks, 8 min. Q: 3 marks, 4 min. R: 4 marks, 6 min. S: 2 marks, 4 min. Which choice should earn most?', qn: 'Ten minutes left. P is five marks for eight minutes. Q, three marks for four. R, four marks for six. S, two marks for four. What earns the most?',
          o: ['P alone', 'Q and S', 'Q and R', 'R and S'], c: 2, a: 'Q and R: 7 marks in 10 minutes', w: ['P alone: 5 marks', 'Q and S: 5. R and S: 6', 'Look at marks per minute, and at what fits'],
          an: 'Q and R. Together they take exactly ten minutes, and they pay seven. P alone pays five. R and S also fill the ten minutes, but for six. Two small jobs you know beat one big one you hope for.' },
      ] },

      { t: 'Lines that get paid', sub: 'Symbols first, numbers last', s: [
        { k: 'draw', h: 'One line, one job',
          n: "Here's that slide again, written so that somebody can pay for it. First, why the law applies: there's no friction, so energy is conserved. Then the law itself. Then the algebra, down to the thing you want. Then the numbers, all in one go. Then the answer, with its unit and two figures, because the data had two. Five lines, each with one job. Break the last one, and the other four still stand.",
          items: [ { t: 'rect', x: 70, y: 110, w: 450, h: 390, col: 'dim', fill: 'rgba(240,240,220,.06)', at: 0 },
            ...row(155, 'no friction: energy conserved', 1, 'why it applies', { px: 21 }), ...row(230, '$mgh = \\tfrac12mv^2$', 2, 'the law'), ...row(305, '$v = \\sqrt{2gh}$', 3, 'the algebra'), ...row(380, '$= \\sqrt{2\\times9.81\\times3.0}$', 4, 'the numbers'), ...row(455, '$= 7.7\\ \\text{m s}^{-1}$', 5, 'answer, unit, 2 figures', { col: 'green' }) ] },
        { k: 'draw', h: 'A dripping gutter',
          n: "Now a short question, in the style of Section One. A gutter drips at equal intervals, one point eight metres above the path. Just as one drop lands, the third one after it lets go. So at that instant there are two drops in the air. How far apart are they? You've got no time, no speed, nothing but one height. It looks as if something's missing. Nothing is.",
          items: [
            { t: 'rect', x: 180, y: 118, w: 180, h: 24, col: 'dim', fill: 'dim', at: 0 }, { t: 'line', x1: 110, y1: 492, x2: 430, y2: 492, col: 'ink', w: 3, at: 1 }, { t: 'text', x: 330, y: 514, s: 'path', col: 'dim', px: 18, at: 1 },
            drop(270, 150, 334, 0), drop(270, 150, 334, .9), drop(270, 150, 334, 1.8),
            { t: 'brace', x1: 400, y1: 150, x2: 400, y2: 490, at: 1 }, { t: 'text', x: 420, y: 320, s: '$1.8\\ \\text{m}$', px: 22, at: 1 },
            { t: 'text', x: 560, y: 150, s: 'the instant one lands:', px: 20, at: 2 }, { t: 'line', x1: 600, y1: 492, x2: 760, y2: 492, col: 'ink', w: 3, at: 2 },
            ...[[150, 2], [187.1, 3], [298.4, 3], [484, 2]].map(q => ({ t: 'circle', x: 680, y: q[0] + 30 * (1 - (q[0] - 150) / 334), r: 8, fill: 'blue', col: 'blue', at: q[1] })),
            { t: 'brace', x1: 720, y1: 213.8, x2: 720, y2: 315.1, at: 4 }, { t: 'text', x: 740, y: 264, s: 'how far?', col: 'gold', px: 22, at: 4 } ] },
        { k: 'calc', h: 'The gap between two drops', q: 'Drops leave a gutter at equal intervals and fall $1.8\\ \\text{m}$. As one lands, the third drop after it lets go. Find the gap between the two drops in the air.',
          qn: 'Find the gap between the two drops. Use letters, and leave the numbers alone for as long as you can.',
          fig: [ { t: 'line', x1: 640, y1: 458, x2: 800, y2: 458, col: 'ink', w: 3 }, ...[130, 166, 274, 450].map((y, i) => ({ t: 'circle', x: 720, y, r: 8, fill: 'blue', col: 'blue' })), ...['$0$', '$\\tau$', '$2\\tau$', '$3\\tau$'].map((s, i) => ({ t: 'text', x: 690, y: [130, 166, 274, 436][i], s, al: 'r', px: 20, step: 0 })), ...['$\\tfrac19h$', '$\\tfrac49h$'].map((s, i) => ({ t: 'text', x: 745, y: [166, 274][i], s, col: 'gold', px: 22, step: 1 })), { t: 'brace', x1: 815, y1: 166, x2: 815, y2: 274, step: 2 }, { t: 'text', x: 832, y: 220, s: '$\\tfrac13h$', col: 'green', px: 24, step: 2 } ],
          steps: [
            { s: '$h = \\tfrac12g(3\\tau)^2$', why: '$\\tau$ is the time between drops', n: 'Call the interval tau. The drop that lands has been falling for three of them.' },
            { s: 'Others: $\\dfrac{2^2}{3^2}h = \\tfrac49h$ and $\\tfrac19h$', why: 'distance goes as time squared', n: 'The other two have been falling for two and for one. Distance goes as time squared, so they have fallen four ninths of h, and one ninth.' },
            { s: 'Gap $= \\tfrac49h - \\tfrac19h = \\tfrac13h$', why: '$g$ has gone, and so has $\\tau$', n: "Subtract, and the gap is a third of h. Look what's left. No g, no tau. You never needed them." },
            { s: '$= 0.60\\ \\text{m}$', why: 'the only number, on the last line', n: 'And now, one number. Nought point six metres. Start with numbers, and you give yourself four chances to slip.' } ] },
        { k: 'q', q: 'Many drops fall from the same gutter at equal intervals. From the top down, the gaps between neighbours are in the ratio', qn: 'Suppose there are many drops in the air. From the top down, what is the ratio of the gaps between them?',
          o: ['$1:2:3$', '$1:1:1$', '$1:4:9$', '$1:3:5$'], c: 3, a: '$1:3:5$', w: ['Distances fallen: $1,\\ 4,\\ 9$', 'Gaps: $1,\\ 4-1,\\ 9-4$', '$1:4:9$ is the distance from the gutter'],
          an: 'One, three, five. The distances go one, four, nine, and a gap is the difference between two of them. One, four, nine is the trap: it is measured from the gutter.' },
        { k: 'q', q: 'A $60\\ \\text{kg}$ student climbs $3.0\\ \\text{m}$ of stairs in $4.0\\ \\text{s}$ and calculates a power of $440\\ \\text{kW}$. Most likely slip?', qn: 'A sixty kilogram student climbs three metres of stairs in four seconds, and works out a power of four hundred and forty kilowatts. What was the slip?',
          o: ['left out $g$', 'put the mass in as grams', 'multiplied by the time', 'height in centimetres'], c: 1, a: 'The mass went in as grams', w: ['Right answer: $\\dfrac{60\\times9.81\\times3.0}{4.0} = 441\\ \\text{W}$', 'Exactly 1000 times too big: a kilo went missing', 'Centimetres would give 100 times'],
          an: "Grams. The true answer is four hundred and forty one watts, and this one is a thousand times bigger. That's a racing car. So take ten seconds and ask: would I believe this? It's the cheapest mark on the paper." },
      ] },

      { t: 'Show that', sub: 'When they give you the answer', s: [
        { k: 'draw', h: 'A bubble on its way up',
          n: "A diver lets go a bubble, forty metres down. On the way up, it grows. Down there, the water presses hard. Near the top, it's only the air pressing. So the same gas takes up more and more room. Now the question says: show that its volume becomes about four point nine times larger. They've told you the answer. So how can there be marks? Because all of them are for the road.",
          items: [
            { t: 'rect', x: 70, y: 150, w: 380, h: 350, col: 'blue', fill: 'rgba(80,140,220,.16)', at: 0 }, { t: 'line', x1: 70, y1: 150, x2: 450, y2: 150, col: 'blue', w: 3, at: 0 }, { t: 'text', x: 90, y: 128, s: 'air', col: 'dim', px: 18, at: 0 },
            { t: 'circle', x: `260+8*sin(3*t)`, y: `465-285*${bu}`, r: br, col: 'ink', fill: 'rgba(230,240,255,.35)', w: 2.4, at: 0 },
            { t: 'brace', x1: 410, y1: 152, x2: 410, y2: 468, at: 0 }, { t: 'text', x: 398, y: 310, s: '$40\\ \\text{m}$', al: 'r', px: 21, at: 0 },
            { t: 'text', x: 500, y: 455, s: 'down here: $p_0 + \\rho gd$', px: 22, col: 'blue', at: 2 }, { t: 'text', x: 500, y: 180, s: 'up here: $p_0$', px: 22, col: 'blue', at: 3 },
            { t: 'text', x: 500, y: 290, s: '"show that it becomes about', px: 21, col: 'gold', at: 5 }, { t: 'text', x: 500, y: 322, s: '4.9 times larger"', px: 21, col: 'gold', at: 5.2 } ] },
        { k: 'calc', h: 'Show that it is about 4.9', q: 'A bubble rises from $40\\ \\text{m}$ down to just below the surface of a lake, at constant temperature. Show that its volume becomes about $4.9$ times larger. Take $p_0 = 1.01\\times10^5\\ \\text{Pa}$ and $\\rho = 1000\\ \\text{kg m}^{-3}$.',
          qn: 'The temperature stays the same. Atmospheric pressure is one point nought one times ten to the five pascals. Show that the volume becomes about four point nine times larger.',
          fig: [ { t: 'rect', x: 620, y: 150, w: 250, h: 300, col: 'blue', fill: 'rgba(80,140,220,.16)' }, { t: 'circle', x: 700, y: 415, r: 20, col: 'ink', fill: 'rgba(230,240,255,.35)' }, { t: 'circle', x: 700, y: 190, r: 34, col: 'ink', fill: 'rgba(230,240,255,.35)' }, { t: 'arrow', x1: 700, y1: 388, x2: 700, y2: 232, col: 'dim' }, { t: 'text', x: 735, y: 415, s: '$p_1,\\ V_1$' }, { t: 'text', x: 750, y: 190, s: '$p_0,\\ V_2$' } ],
          steps: [
            { s: '$p_1 = p_0 + \\rho gd$', why: 'air and water both press', n: 'Pressure at the bottom: the air, plus forty metres of water.' },
            { s: '$= 1.01\\times10^5 + 3.92\\times10^5$', why: '$1000\\times9.81\\times40$', n: 'That is one point nought one, plus three point nine two, times ten to the five pascals.' },
            { s: 'Trapped gas, constant temperature: $p_1V_1 = p_0V_2$', why: 'say why the law applies', n: 'The gas is trapped, and its temperature is constant. So p V is the same at both ends. Write those two reasons down.' },
            { s: '$\\dfrac{V_2}{V_1} = \\dfrac{p_1}{p_0} = 4.89$', why: 'one more figure than you were given', n: 'So the ratio of volumes is four point eight nine.' },
            { s: '$= 4.9$ to 2 s.f., as required', why: 'end on what they asked for', n: 'And then the last line: four point nine to two significant figures, as required. That extra figure proves you really did the sum.' } ] },
        { k: 'tip', warn: true, h: 'Do not start from the answer', wrong: '$4.9\\times1.01\\times10^5 = 4.95\\times10^5\\ \\text{Pa}$, which fits $40\\ \\text{m}$, so it is true.', p: 'Go from the data to the answer. If yours does not agree, leave the working, say what you expected, and go on with the printed value.', strikeAt: 1,
          n: "What you can't do is start from four point nine and show that it fits. That's walking in a circle. And if your answer doesn't come out, don't bend a line to make it. Leave the working, write, I expected four point nine, and go on with theirs." },
      ] },

      { t: 'Sketches, and parts that fail', sub: 'Marks hide in both', s: [
        { k: 'draw', h: 'Sketch a bouncing ball',
          n: "Sketch the velocity of a bouncing ball against time, with up as positive. Before you draw, ask what acts on it. In the air, only its weight. So every flight is a straight line, and they all have the same slope. It falls: down we go. It hits the floor, and the velocity jumps from minus to plus. Then the same slope again, through zero at the top, to minus. Another jump, a bit smaller. Parallel lines. Most people draw them getting flatter, and lose the mark.",
          items: [
            { t: 'line', x1: 90, y1: 480, x2: 320, y2: 480, col: 'ink', w: 4, at: 0 }, { t: 'mover', x: 205, y: `467-205*${H}`, r: 13, at: 0 },
            { t: 'arrow', x1: 420, y1: 310, x2: 890, y2: 310, col: 'dim', w: 2, at: 0 }, { t: 'arrow', x1: 420, y1: 490, x2: 420, y2: 125, col: 'dim', w: 2, at: 0 }, { t: 'text', x: 434, y: 128, s: 'velocity, up is +', px: 18, at: 0 }, { t: 'text', x: 890, y: 338, s: 'time', al: 'r', px: 18, at: 0 },
            seg(0, 0, T1, -v0, 4), seg(T1, -v0, T1, V1, 5, 1), seg(T1, V1, T2, -V1, 6), seg(T2, -V1, T2, V2, 7, 1), seg(T2, V2, T3, -V2, 7.3),
            { t: 'text', x: bx((T1 + T2) / 2) + 12, y: 290, s: 'top', col: 'green', px: 18, at: 6 }, { t: 'text', x: 600, y: 500, s: 'all with slope $-g$', col: 'gold', px: 21, at: 8 },
            { t: 'mover', x: `420+183.33*${Sb}`, y: `310-27.5*${VV}`, r: 8, col: 'gold2', at: 8 } ] },
        { k: 'q', q: 'In your sketch, how do you show that the ball loses energy at each bounce?', qn: 'In that sketch, how do you show that the ball loses energy at each bounce?',
          o: ['It leaves slower than it arrived', 'The lines get less steep', 'The lines start to curve', 'The jumps lean over to the right'], c: 0, a: 'It leaves with less speed than it came in with', w: ['Energy is lost at the floor, so it shows at the jump', 'The slope is the acceleration, $-g$ all the time', 'So the flights also get shorter'],
          an: "At the jump. It comes in at minus five, and leaves at plus four, so it has less energy. The slope has nothing to do with it. Slope is acceleration, and the Earth hasn't changed its mind." },
        { k: 'draw', h: 'Part (a) has beaten you. Now what?',
          n: "A slide again. This one is two point four metres high, and at the bottom there's a flat rough floor. Friction there is nought point three of the child's weight. Part a says: show that the speed at the bottom is about six point nine. Part b: how far along the floor? Say part a has beaten you completely. Do you lose b as well? No! The speed is printed right there in the question. Use it.",
          items: [
            { t: 'path', pts: slide, col: 'blue', w: 4, at: 0 }, { t: 'line', x1: 390, y1: 400, x2: 880, y2: 400, col: 'rose', w: 5, at: 1 }, { t: 'text', x: 830, y: 428, s: 'rough', al: 'c', col: 'rose', at: 1 },
            { t: 'line', x1: 90, y1: 400, x2: 390, y2: 400, col: 'dim', w: 1.4, dash: [5, 6], at: 1 }, { t: 'brace', x1: 76, y1: 200, x2: 76, y2: 400, at: 1 }, { t: 'text', x: 90, y: 372, s: '$2.4\\ \\text{m}$', px: 20, at: 1 },
            { t: 'mover', x: `90+300*${du}+300*${df}-60*${df}^2`, y: `186+200*(1-(1-${du})^2)`, r: 13, at: 0 },
            { t: 'text', x: 400, y: 150, s: '(a) show that $v\\approx6.9\\ \\text{m s}^{-1}$', px: 22, at: 3 }, { t: 'text', x: 400, y: 195, s: '(b) how far along the floor?', px: 22, at: 4 }, { t: 'text', x: 400, y: 250, s: 'it is printed there: use $6.9$', px: 22, col: 'gold', at: 8 },
            { t: 'brace', x1: 390, y1: 440, x2: 765, y2: 440, at: 4 }, { t: 'text', x: 577, y: 466, s: '$d$', al: 'c', px: 24, at: 4 } ] },
        { k: 'calc', h: 'Part (b) without part (a)', q: 'A child reaches a flat rough floor at about $6.9\\ \\text{m s}^{-1}$. Friction is $0.30$ of the weight. How far does the child slide? (The smooth slide was $2.4\\ \\text{m}$ high.)',
          qn: 'So do part b. The child arrives at six point nine metres per second, and friction is nought point three of the weight. How far?',
          fig: [ { t: 'line', x1: 590, y1: 330, x2: 900, y2: 330, col: 'rose', w: 5 }, { t: 'circle', x: 680, y: 305, r: 22, fill: 'gold', col: 'gold' }, { t: 'arrow', x1: 706, y1: 290, x2: 800, y2: 290, col: 'gold2' }, { t: 'text', x: 812, y: 290, s: '$v$', col: 'gold2' }, { t: 'arrow', x1: 655, y1: 318, x2: 585, y2: 318, col: 'rose' }, { t: 'text', x: 575, y: 360, s: '$0.30\\,mg$', col: 'rose', px: 20 } ],
          steps: [
            { s: '$0.30\\,mg\\,d = \\tfrac12mv^2$', why: 'friction takes all the kinetic energy', n: 'Friction takes away all the kinetic energy. The mass cancels, as it likes to do.' },
            { s: '$d = \\dfrac{v^2}{0.60\\,g} = \\dfrac{6.9^2}{5.886}$', why: 'the value they printed', n: 'So d is v squared over nought point six g. Put in their six point nine.' },
            { s: '$d = 8.1\\ \\text{m}$', why: 'part (b) done, part (a) blank', n: "Eight point one metres. That's part b done, and part a is still blank." },
            { s: 'Better: $v^2 = 2gh$, so $d = \\dfrac{h}{0.30} = 8.0\\ \\text{m}$', why: 'no rounding, and no $g$', n: 'And if you did have part a, in letters, then v squared is two g h, and d is just h over nought point three. Eight metres, on any planet you like.' } ] },
        { k: 'q', q: 'Part (b) needs a speed from part (a). You could not find it, and nothing is printed. Best move?', qn: 'Now a worse case. Part b needs a speed from part a. You could not find it, and there is no printed value. What is your best move?',
          o: ['Skip (b)', 'Describe (b) in words', 'Use $10\\ \\text{m s}^{-1}$ and keep quiet', 'Call it $u$ and do (b) in terms of $u$'], c: 3, a: 'Call it $u$ and carry on', w: ['Every step of (b) is then on the paper', 'A made-up value is fine if you say so', 'Skipping throws away marks you can earn'],
          an: "Call it u, and do everything in u. Every step is then there to be paid for. Making up ten is all right too, if you own up to it. If you keep quiet, it looks like a mistake." },
      ] },

      { t: 'The long question', sub: 'Twenty-five marks, one story', s: [
        { k: 'draw', h: 'A lake that works as a battery',
          n: "Section Two questions tell a story. Here's one of ours. At night, a power station pumps water up to a lake in the hills. At supper time, the water runs down three hundred metres, through turbines, and out comes one point two gigawatts. Then the parts start climbing. How much energy is in the lake? How long will it last? How fast is the water in the pipes? How much does it warm up? How much is lost in the cables? That's mechanics, then heat, then circuits, all in one story.",
          items: [
            { t: 'art', x: 0, y: 100, paths: [{ d: 'M60 320L110 100L150 90H330L380 140L540 300H900V400H60Z', fill: 'rgba(110,130,90,.25)', col: 'dim', w: 2 }], at: 1 },
            { t: 'path', pts: [[130, 165], [350, 165], [325, 215], [155, 215]], close: true, col: 'blue', fill: 'rgba(80,140,220,.35)', at: 2 }, { t: 'text', x: 240, y: 190, s: 'lake', al: 'c', px: 19, at: 2 },
            { t: 'line', x1: 338, y1: 205, x2: 560, y2: 420, col: 'blue', w: 9, at: 3 }, { t: 'flow', pts: [[338, 205], [560, 420]], speed: 110, n: 9, col: 'ink', at: 3 }, { t: 'rect', x: 560, y: 392, w: 90, h: 54, col: 'gold', fill: 'rgba(230,190,90,.3)', at: 3.5 }, { t: 'text', x: 605, y: 420, s: 'turbines', al: 'c', px: 17, at: 3.5 },
            { t: 'path', pts: [[650, 425], [880, 425], [865, 470], [665, 470]], close: true, col: 'blue', fill: 'rgba(80,140,220,.35)', at: 3.5 },
            { t: 'line', x1: 350, y1: 165, x2: 704, y2: 165, col: 'dim', w: 1.4, dash: [5, 6], at: 3 }, { t: 'brace', x1: 690, y1: 167, x2: 690, y2: 418, at: 3 }, { t: 'text', x: 704, y: 355, s: '$300\\ \\text{m}$', px: 20, at: 3 },
            { t: 'arrow', x1: 605, y1: 388, x2: 605, y2: 340, col: 'gold', at: 3.8 }, { t: 'text', x: 605, y: 322, s: '$1.2\\ \\text{GW}$', al: 'c', col: 'gold', px: 20, at: 3.8 },
            ...['(a) energy', '(b) time', '(c) pipe speed', '(d) warming', '(e) cables'].map((s, i) => ({ t: 'text', x: 720, y: 130 + i * 38, s, px: 20, col: ['ink', 'ink', 'ink', 'rose', 'lime'][i], at: 5 + i })) ] },
        { k: 'draw', h: 'Which parts hang on which?',
          n: "Now look at how the parts are joined. Time needs the energy, or the mass, so b hangs on a. The speed in the pipes needs the flow from b. But warming only needs the height, three hundred metres, and that's in the question. And the cables only need the power. So if the first part beats you, two of the five are still wide open. Look for those doors before you start.",
          items: [ { t: 'boxes', px: 20, list: [ { x: 170, y: 220, w: 170, h: 80, s: '(a) energy, mass', col: 'blue', at: 0 }, { x: 430, y: 220, w: 150, h: 80, s: '(b) time, flow', col: 'blue', at: 0 }, { x: 700, y: 220, w: 190, h: 80, s: '(c) speed in the pipes', col: 'blue', at: 0 }, { x: 300, y: 400, w: 190, h: 80, s: '(d) warming', col: 'green', at: 3 }, { x: 650, y: 400, w: 190, h: 80, s: '(e) cables', col: 'green', at: 4 } ], links: [ { a: 0, b: 1, at: 1 }, { a: 1, b: 2, at: 2 } ] },
            { t: 'text', x: 300, y: 462, s: 'needs only 300 m', al: 'c', col: 'green', px: 18, at: 3 }, { t: 'text', x: 650, y: 462, s: 'needs only 1.2 GW', al: 'c', col: 'green', px: 18, at: 4 }, { t: 'text', x: 480, y: 510, s: 'open doors', al: 'c', col: 'gold', px: 22, at: 6 } ] },
        { k: 'tip', oly: true, h: 'Is the average drop allowed?', p: 'The lake falls $10\\ \\text{m}$, so the drop goes from $305$ to $295\\ \\text{m}$. Using $300$ for the energy is exact: layers above and below the middle pair off. In general, $E = mg\\times$ the drop of the centre of mass.',
          n: "One deeper thing. Say the lake goes down by ten metres as it empties. So the top layer falls three hundred and five metres, and the last one only two hundred and ninety five. Is three hundred just a guess, then? No, it's exact. For every layer above the middle there's one below it, and they pair off. It's the centre of mass that counts. Put that in the margin, in one sentence, and your examiner will smile." },
        { k: 'tip', h: 'Round 1: leave a trail', p: 'A line for each step, with its reason. Symbols until the last line. A unit on every answer. Wrong line? One neat stroke through it, so it can still be seen.',
          n: "For Round One, leave a trail. One line for each step, and a reason with it. A unit on every answer. And check bpho dot org dot uk for this year's rules." },
      ] },

      { t: 'Your turn', sub: 'In the style of Round 1', s: [
        { k: 'xq', ctx: 'A round hailstone of radius $r$ and density $\\rho_i$ falls at a steady speed $v$. The drag on it is $\\tfrac12C\\rho_aAv^2$, where $A = \\pi r^2$ and $\\rho_a$ is the density of air.',
          ctxn: 'A round hailstone of radius r falls at a steady speed v. The drag on it is a half, C, times the density of air, times its area, times v squared. Nine marks, so about eleven minutes. Write it out in full, as if a stranger had to follow it.',
          fig: [ { t: 'circle', x: 830, y: 436, r: 26, fill: 'rgba(220,235,255,.5)', col: 'ink' }, { t: 'arrow', x1: 830, y1: 462, x2: 830, y2: 512, col: 'rose' }, { t: 'text', x: 845, y: 502, s: '$mg$', col: 'rose' }, { t: 'arrow', x1: 830, y1: 410, x2: 830, y2: 360, col: 'blue' }, { t: 'text', x: 845, y: 372, s: 'drag', col: 'blue' }, ...[0, 1, 2].map(i => ({ t: 'line', x1: 746 + 22 * i, y1: `506-110*${loop(1.5, i * .5)}/1.5`, x2: 746 + 22 * i, y2: `488-110*${loop(1.5, i * .5)}/1.5`, col: 'dim', w: 2.4 })) ],
          parts: [
            { q: 'Show that $v = \\sqrt{\\dfrac{8\\rho_i gr}{3C\\rho_a}}$.', qn: 'First, show the formula for v.', m: 4, a: ['B1 Steady speed, so drag = weight', 'M1 $m = \\tfrac43\\pi r^3\\rho_i$', 'M1 $\\tfrac12C\\rho_a\\pi r^2v^2 = \\tfrac43\\pi r^3\\rho_i g$', 'A1 Cancel $\\pi r^2$, multiply by $\\tfrac{2}{C\\rho_a}$, take the root'],
              w: 'The B1 is for the reason, in words.', an: "Steady speed means the drag equals the weight. Say it in words, that's one mark. The mass is four thirds pi r cubed times the density of ice. Put it in, cancel pi r squared, and take the root. The answer was given, so show every line." },
            { q: 'Find $v$ for $r = 5.0\\ \\text{mm}$, $C = 0.60$, $\\rho_i = 917$ and $\\rho_a = 1.2\\ \\text{kg m}^{-3}$.', qn: 'Then find v for a radius of five millimetres, with C equal to nought point six.', m: 2, a: ['M1 $v = \\sqrt{\\dfrac{8\\times917\\times9.81\\times0.0050}{3\\times0.60\\times1.2}}$', 'A1 $13\\ \\text{m s}^{-1}$'],
              an: 'Numbers in, with the radius in metres, and you get thirteen metres per second. That line of numbers has its own mark, so never do it in your head.' },
            { q: 'Could its kinetic energy melt it? ($L = 3.34\\times10^5\\ \\text{J kg}^{-1}$)', qn: 'And last: when it hits the ground, could that kinetic energy melt it?', m: 3, a: ['M1 Fraction melted: $\\dfrac{\\tfrac12mv^2}{mL} = \\dfrac{v^2}{2L}$', 'A1 $\\dfrac{167}{2\\times3.34\\times10^5} = 2.5\\times10^{-4}$', 'B1 No: only 1 part in 4000 could melt'],
              w: 'With the (a) formula alone, or with $v$ left as a letter, the M1 is still there.', an: 'Compare the kinetic energy with the energy to melt it all. The mass cancels. You get two and a half parts in ten thousand. So no, it bounces off your head as solid ice. And if you got stuck on v, the letter alone still earns the first mark.' } ] },
        { k: 'sum', p: ['72 seconds a mark; choose by marks per minute, and by what fits', 'Reason, law, algebra, numbers, answer with its unit', '"Show that": from data to answer, one figure more', 'A part fails: use the printed value, or call it $u$', 'Long question: read to the end, find the open doors'],
          n: "So, seventy two seconds a mark. Reason, law, algebra, numbers, answer. When they give you the answer, show the road. When a part fails, call it u and keep walking. And when you've got a lovely right answer, don't you dare leave it standing there alone. Now try the questions, on paper, in full." },
      ] },
    ],
  });
})();
