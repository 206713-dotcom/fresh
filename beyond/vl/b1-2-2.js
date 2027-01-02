// BPhO Round 1, 2.2: connected bodies, friction and constraints. Long video lesson (format: beyond/FORMAT.md section 7). Everything here is our own.
// Colours: strings lime, weights and friction rose, accelerations and pushes gold, bodies blue, angles and distances violet.
(function () {
  const L = n => `(t-${n}*floor(t/${n}))`, mn = (a, b) => `(((${a})+(${b})-abs((${a})-(${b})))/2)`, mx = (a, b) => `(((${a})+(${b})+abs((${a})-(${b})))/2)`;
  const text = (x, y, s, col, at, o) => Object.assign({ t: 'text', x, y, s, col, at }, o), line = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, at }, o), arrow = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, at }, o);
  const both = (x1, y1, x2, y2, at, o) => Object.assign({ t: 'brace', x1, y1, x2, y2, col: 'violet', at }, o), art = (x, y, paths, at, o) => Object.assign({ t: 'art', x, y, paths, at }, o);
  // figures drawn as strokes, so a moving block can carry its own number
  const DIG = { 1: 'M-4 -6L1 -10V10', 2: 'M-6 -5Q-5 -10 0 -10Q6 -10 6 -5Q6 -1 -6 10H7', 3: 'M-6 -8Q-1 -12 4 -8Q7 -3 -1 -1Q8 1 5 7Q0 12 -6 8', 4: 'M4 10V-10L-7 4H8', 5: 'M6 -10H-4L-5 -2Q0 -5 4 -1Q8 5 2 9Q-2 11 -6 8' };
  const box = (x, y, w, h, col, n, at, o) => art(x, y, [{ d: `M${-w / 2} 0H${w / 2}V${h}H${-w / 2}Z`, fill: { blue: 'rgba(140,200,255,.2)', rose: 'rgba(246,165,138,.22)', gold: 'rgba(232,189,98,.22)' }[col], col }].concat(n ? [{ d: DIG[n].replace(/(-?[\d.]+) (-?[\d.]+)|V(-?[\d.]+)/g, (m, a, b, v) => v != null ? 'V' + (+v + h / 2) : `${a} ${+b + h / 2}`), col: 'ink', w: 2.6 }] : []), at, o);
  const wheel = (x, y, r, at, o) => art(x, y, [{ d: `M${-r} 0A${r} ${r} 0 1 0 ${r} 0A${r} ${r} 0 1 0 ${-r} 0Z`, fill: 'rgba(240,244,232,.1)', col: 'ink' }, { d: 'M-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0', fill: '#f0f4e8' }], at, o);
  // four on the left, three and one over a light pulley on the right: u is how far the left block has dropped, in pixels. The real ratio 1 : 1 : 3 : 5.
  const rig = (X, u, n, at, o) => [
    line(X - 60, 106, X + 60, 106, 'ink', at, Object.assign({ w: 4 }, o)), line(X, 106, X, 165, 'ink', at, o), wheel(X, 165, 48, at, o), art(X, 165, [{ d: 'M-48 0A48 48 0 0 1 48 0', col: 'lime' }], at, o),
    line(X - 48, 165, X - 48, `270+${u}`, 'lime', at, o), line(X + 48, 165, X + 48, `280-${u}`, 'lime', at, o), wheel(X + 48, `280-${u}`, 32, at, o), art(X + 48, `280-${u}`, [{ d: 'M-32 0A32 32 0 0 1 32 0', col: 'lime' }], at, o),
    line(X + 16, `280-${u}`, X + 16, `345+3*${u}`, 'lime', at, o), line(X + 80, `280-${u}`, X + 80, `465-5*${u}`, 'lime', at, o),
    box(X - 48, `270+${u}`, 58, 58, 'blue', n[0], at, o), box(X + 16, `345+3*${u}`, 50, 52, 'rose', n[1], at, o), box(X + 80, `465-5*${u}`, 36, 36, 'gold', n[2], at, o) ];
  const U = `(2*${mn(mx(L(5) + '-0.8', 0), 3)}^2)`;
  // two to one: the load bobs, the free block moves twice as far the other way
  const S = '(28*cos(0.9*t))';
  // the boat: the rope gets shorter at a steady 36 pixels a second, and the boat's place follows from Pythagoras (h = 150)
  const TB = mn(L(8), 7), RL = `(440-36*${TB})`, BX = `(sqrt(${RL}^2-22500))`, bx = `(120+${BX})`;
  const boat = (at, o) => [line(120, 270, bx, 420, 'lime', at, o), art(`${bx}+40`, 420, [{ d: 'M-46 -6H62L40 26H-30Z', fill: '#8a5a34' }, { d: 'M6 -8V-46H34V-8Z', fill: 'rgba(240,244,232,.5)' }], at, o), arrow(bx, 420, `${bx}-62*${BX}/${RL}`, `420-62*150/${RL}`, 'green', at, Object.assign({ w: 5 }, o))];
  // stacked blocks at the real ratio of accelerations, 3.92 and 7.45
  const TS = mn(mx(L(4.5) + '-0.7', 0), 2.6), SM = `(25.3*${TS}^2)`, SL = `(48*${TS}^2)`;
  // the bag on the belt: 120 pixels a second, reached after two seconds
  const TC = L(5), BG = `(120+30*${mn(TC, 2)}^2+120*${mx(TC + '-2', 0)})`, MK = `(120*${TC}-30*${mn(TC, 2)}^2-120*${mx(TC + '-2', 0)})`, V = '(1-exp(-1.2*t)*cos(3*t))';
  const bag = (at, o) => [line(`${BG}+28`, 416, `${BG}+28+${MK}`, 416, 'red', at, Object.assign({ w: 6 }, o)), art(BG, 360, [{ d: 'M-32 0H32V56H-32Z', fill: '#8a5a34', col: 'gold' }, { d: 'M-12 0V-13H12V0', col: 'gold' }], at, o)];
  // gravity swinging across the friction cone, for a slope of 35 degrees and mu = 0.3
  const PH = '(0.611-0.5*cos(0.55*t))';
  const A = '(0.5-0.5*cos(0.8*t))';                                                     // the car's acceleration, as a part of its greatest
  const car = (x, y, at, o) => art(x, y, [{ d: 'M-175 20V-22L-165 -48L-90 -56L-48 -96H58L102 -54L172 -42L178 20Z', fill: 'rgba(140,200,255,.16)', col: 'blue' }, { d: 'M-74 -56L-40 -86H2V-56ZM12 -86H52L82 -56H12Z', col: 'blue', w: 1.8 }], at, o);
  const tyre = (x, y, at, o) => art(x, y, [{ d: 'M-34 0A34 34 0 1 0 34 0A34 34 0 1 0 -34 0Z', fill: '#16231e', col: 'ink', w: 4 }, { d: 'M0 -20V20M-20 0H20M-14 -14L14 14M-14 14L14 -14', col: 'dim', w: 2 }], at, o);

  const drive = (at, o) => [car(330, 370, at, Object.assign({ rot: `-3*${A}` }, o)), tyre(215, 396, at, o), tyre(445, 396, at, o), Object.assign({ t: 'circle', x: 330, y: 318, r: 8, col: 'rose', fill: 'rose', at }, o)];

  BVL.add('b1-2-2', {
    title: 'Connected bodies, friction and constraints',
    intro: 'Four kilograms hang on each side of a pulley, and it does not balance. From that puzzle to boats on winches, stacked blocks, conveyor belts, tilted gravity and the question of which wheels should drive a car.',
    chapters: [
      { t: 'Four against four', sub: 'A balance that falls', s: [
        { k: 'draw', h: 'Four kilograms on each side',
          n: "Here's a pulley. On the left, four kilograms. On the right, a second, light pulley, with three kilograms and one kilogram over it. Three and one is four. So, four against four. Let go! And the left side drops. Look at the right side too. Its centre of mass is the gold dot, and that goes down as well. Both sides of a balance, falling!",
          items: [
            ...rig(300, '(0*t)', [4, 3, 1], 0, { until: 5 }), ...rig(300, U, [4, 3, 1], 5, { dur: .2 }),
            text(120, 300, '$4\\,\\text{kg}$', 'blue', 1), text(440, 260, 'light pulley', 'dim', 2, { px: 18 }), text(440, 360, '$3 + 1 = 4\\,\\text{kg}$', 'rose', 3),
            line(600, 300, 900, 300, 'dim', 5, { dash: [6, 7], w: 1.6 }), text(600, 270, 'start', 'dim', 5, { px: 18 }), { t: 'mover', x: 690, y: `300+2.5*${U}`, r: 11, col: 'blue', at: 5 }, { t: 'mover', x: 820, y: `300+2.5*${U}`, r: 11, col: 'gold', at: 5 },
            text(690, 390, 'left side', 'blue', 5, { al: 'c', px: 18 }), text(820, 390, 'right side:', 'gold', 7, { al: 'c', px: 18 }), text(820, 416, 'centre of mass', 'gold', 7, { al: 'c', px: 18 }), text(750, 480, 'both go down', 'ink', 8, { al: 'c' }) ] },
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Turn any string into one equation', 'Say what a hanging pulley really weighs', 'Decide which way friction points, and how big it is', 'Tilt gravity, and work out the fastest start a car can make'],
          n: "Nothing's broken. It's Newton, and about four lines of algebra. One diagram for each body, one equation for each body, and one more for whatever ties them together." },
      ] },

      { t: 'A string is an equation', sub: 'Constraints', s: [
        { k: 'draw', h: 'Two lengths hold the load',
          n: "Start with one moving pulley. The string is tied to the ceiling, goes under the moving pulley, over the fixed one, and down to a free block. Call the two depths y and x. Two lengths of string reach the load, and one reaches the block. So two y plus x is the length, and it never changes. Watch. When the load moves one step, the block moves two, the other way. The same goes for speeds and accelerations.",
          items: [
            line(120, 108, 420, 108, 'ink', 0, { w: 4 }), line(150, 108, 150, `300-${S}`, 'lime', 1), line(218, `300-${S}`, 218, 160, 'lime', 1), wheel(262, 160, 44, 1), line(262, 108, 262, 160, 'ink', 1), art(262, 160, [{ d: 'M-44 0A44 44 0 0 1 44 0', col: 'lime' }], 1), line(306, 160, 306, `300+2*${S}`, 'lime', 1),
            wheel(184, `300-${S}`, 34, 1), art(184, `300-${S}`, [{ d: 'M-34 0A34 34 0 0 0 34 0', col: 'lime' }], 1), line(184, `300-${S}`, 184, `366-${S}`, 'ink', 1), box(184, `366-${S}`, 84, 62, 'rose', 0, 1), box(306, `300+2*${S}`, 54, 54, 'blue', 0, 1),
            both(108, 112, 108, 300, 2), text(94, 206, '$y$', 'violet', 2, { al: 'r', px: 24 }), both(360, 112, 360, 300, 2), text(374, 206, '$x$', 'violet', 2, { px: 24 }),
            text(560, 190, '$2y + x = \\text{constant}$', 'ink', 4, { px: 24 }), line(560, 380, 840, 380, 'dim', 5, { w: 1.5 }), ...[['620', -1.3, 'rose'], ['760', 2.6, 'blue']].map(([x, k, c]) => art(+x, `380+(${k})*${S}`, [{ d: 'M-13 0a13 13 0 1 0 26 0a13 13 0 1 0 -26 0', fill: c, at: 5 }], 1)), line(620, 343, 620, 417, 'rose', 5, { w: 2 }), line(760, 306, 760, 454, 'blue', 5, { w: 2 }), text(620, 490, 'load: 1', 'rose', 6, { al: 'c' }), text(760, 490, 'block: 2', 'blue', 6, { al: 'c' }), text(560, 240, '$a_x = -2\\,a_y$', 'gold', 7, { px: 24 }) ] },
        { k: 'draw', h: 'Is the boat faster than the rope?',
          n: "Now one that catches nearly everybody. A winch on a quay pulls in a rope at a steady speed, u. How fast does the boat go? Slower than the rope? Watch the red arrow. It's the longer one, and it grows! Here's why. The boat's velocity is the whole thing, flat along the water. The rope only sees the part along itself: v cosine theta. That part is u. So v is u over cosine theta. Divide. Don't multiply.",
          items: [
            line(120, 420, 920, 420, 'blue', 0, { w: 2 }), art(75, 270, [{ d: 'M-45 0H45V230H-45Z', fill: 'rgba(240,244,232,.14)', col: 'ink' }], 1), { t: 'circle', x: 120, y: 270, r: 13, col: 'ink', fill: '#11302a', at: 1 }, text(75, 245, 'winch', 'dim', 1, { al: 'c', px: 18 }),
            ...boat(1, { until: 4 }), ...boat(4, { dur: .2 }), arrow(bx, 466, `${bx}-62*${RL}/${BX}`, 466, 'red', 4, { w: 5, dur: .2 }),
            text(560, 130, 'green: the rope, $u$', 'green', 1), text(560, 165, 'red: the boat, $v$', 'red', 4), text(560, 230, '$v\\cos\\theta = u$', 'ink', 8, { px: 24 }), text(560, 300, '$v = \\dfrac{u}{\\cos\\theta}$', 'gold', 9, { px: 26 }) ] },
        { k: 'q', q: 'A rope is wound in at $0.80\\,\\text{m s}^{-1}$. At the moment when it makes $60^\\circ$ with the water, the boat moves at',
          qn: 'A rope is wound in at zero point eight metres per second. At the moment when it makes sixty degrees with the water, how fast is the boat?',
          o: ['$0.40\\,\\text{m s}^{-1}$', '$0.80\\,\\text{m s}^{-1}$', '$0.92\\,\\text{m s}^{-1}$', '$1.6\\,\\text{m s}^{-1}$'], c: 3, a: '$v = \\dfrac{0.80}{\\cos60^\\circ} = 1.6\\,\\text{m s}^{-1}$',
          fig: [ line(600, 400, 930, 400, 'blue', undefined, { w: 2 }), line(620, 200, 735, 400, 'lime'), { t: 'circle', x: 620, y: 200, r: 10, col: 'ink' }, arrow(735, 400, 695, 330, 'green', undefined, { w: 5 }), text(716, 335, '$0.80$', 'green'), { t: 'angle', x: 735, y: 400, r: 34, a0: 2.094, a1: 3.1416, col: 'violet' }, text(690, 380, '$60^\\circ$', 'violet', undefined, { al: 'r', px: 18 }), art(770, 400, [{ d: 'M-36 -5H50L34 22H-22Z', fill: '#8a5a34' }]), text(770, 450, '$v = ?$', 'red', undefined, { al: 'c' }) ],
          w: ['$v\\cos60^\\circ = 0.80$, so $v = 1.6$', '$0.40$ multiplies by the cosine', '$0.92$ divides by $\\sin60^\\circ$: the wrong angle'],
          an: "One point six. Its part along the rope is half of it, and that half is zero point eight. Zero point four multiplies where it should divide. A boat slower than its own rope can't be right: the rope would go slack." },
      ] },

      { t: 'A pulley that hangs in the air', sub: 'What does it really weigh?', s: [
        { k: 'eq', h: 'Two masses on a light pulley', lines: ['t = \\dfrac{2m_1m_2}{m_1+m_2}\\,(g+A)', 'T = 2t', 'T = \\dfrac{4m_1m_2}{m_1+m_2}\\,(g+A)', 'm_{\\text{eff}} = \\dfrac{4m_1m_2}{m_1+m_2}'], box: 3, at: [1, 3, 4, 5],
          note: '$A$: the upward acceleration of the axle. $t$: lower string. $T$: upper string.',
          n: "Back to the puzzle. Ride on the hanging pulley, and let it accelerate upwards at A. To you, gravity is g plus A, and the lower string has its usual tension. The pulley is light, so the string above pulls with twice that. Now compare one plain block, pulled up at A. It needs m times g plus A. Same form! So it all behaves like one block, of mass four m one m two, over m one plus m two." },
        { k: 'calc', h: 'Solve the puzzle', q: '$4\\,\\text{kg}$ hangs on the left. A light pulley with $3\\,\\text{kg}$ and $1\\,\\text{kg}$ hangs on the right. Find the acceleration of the $4\\,\\text{kg}$ block, and of the other two.',
          qn: 'Four kilograms on the left. On the right, a light pulley with three and one. Find the acceleration of the four kilogram block, and then of the other two.',
          fig: [ ...rig(730, '(0*t)', [4, 3, 1]), arrow(646, 285, 646, 325, 'gold', undefined, { step: 1, w: 4 }), text(634, 305, '$\\frac{g}{7}$', 'gold', undefined, { al: 'r', step: 1 }), arrow(858, 500, 858, 400, 'gold', undefined, { step: 3, w: 4 }), text(870, 440, '$\\frac{5g}{7}$', 'gold', undefined, { step: 3 }), arrow(746, 404, 746, 464, 'gold', undefined, { step: 3, w: 4 }), text(746, 490, '$\\frac{3g}{7}$', 'gold', undefined, { al: 'c', step: 3 }) ],
          steps: [
            { s: '$m_{\\text{eff}} = \\dfrac{4\\times3\\times1}{3+1} = 3\\,\\text{kg}$', why: 'what the right side feels like', n: "Four times three times one, over four. Three. That's the riddle solved. The right side has a mass of four, but it only pulls like three." },
            { s: '$a = \\dfrac{4-3}{4+3}\\,g = \\dfrac g7 = 1.40\\,\\text{m s}^{-2}$', why: 'four against three', n: 'So it is four against three. The difference over the sum, times g: one seventh of g, or one point four zero.' },
            { s: '$T = 4\\left(g - \\dfrac g7\\right) = \\dfrac{24g}{7}$, so $t = \\dfrac{12g}{7}$', why: 'the lower string has half', n: 'The upper string pulls with four times six sevenths of g. The lower string carries half of that, twelve sevenths.' },
            { s: 'Down: $g - \\dfrac{12g}{21} = \\dfrac{3g}{7}$. Up: $\\dfrac{12g}{7} - g = \\dfrac{5g}{7}$', why: 'the $3\\,\\text{kg}$ and the $1\\,\\text{kg}$', n: "The three falls at three sevenths of g. The one rises at five sevenths. And the centre of mass? Three threes, minus one five, over four. That's one. It falls at one seventh of g, exactly like the other side." } ] },
        { k: 'q', q: '$5\\,\\text{kg}$ on one side. On the other, a light pulley with $2\\,\\text{kg}$ and $4\\,\\text{kg}$. Once released, the $5\\,\\text{kg}$ block',
          qn: 'Five kilograms hang on one side. On the other, a light pulley carries two and four. Let go. What does the five kilogram block do?',
          o: ['stays still', 'goes up', 'goes down', 'depends on $g$'], c: 1, a: 'It goes up: $m_{\\text{eff}} = \\dfrac{4\\times2\\times4}{6} = 5.33\\,\\text{kg}$',
          fig: rig(730, '(0*t)', [5, 2, 4]),
          w: ['$5.33$ beats $5$, but only just', 'The acceleration is $\\dfrac{0.33}{10.33}\\,g = 0.32\\,\\text{m s}^{-2}$', 'Unequal masses pull with less than their total weight, here still with enough'],
          an: "Up, but lazily. Four times two times four, over six, is five point three three. That just beats five. So the moving side loses some of its pull, but it doesn't always lose the contest." },
      ] },

      { t: 'Friction picks its own side', sub: 'Stacks and belts', s: [
        { k: 'draw', h: 'Pull the bottom block hard',
          n: "A block on a block. I pull the lower one, hard. The upper one is left behind, and soon falls off the back. So which way does friction push the upper block? Backwards? No! Forwards. It's the only horizontal force on it, and it is speeding up. It just can't keep pace. Friction is at most mu m g, so the upper block can never do better than mu times g. Pull gently, and friction is only as big as it needs to be.",
          items: [
            line(60, 430, 900, 430, 'ink', 0, { w: 3 }), art(`230+${SL}`, 340, [{ d: 'M-150 0H150V90H-150Z', fill: 'rgba(140,200,255,.18)', col: 'blue' }], 0), art(`300+${SM}`, 270, [{ d: 'M-45 0H45V70H-45Z', fill: 'rgba(232,189,98,.25)', col: 'gold' }], 0), art(`380+${SL}`, 385, [{ d: 'M0 0H80', col: 'lime', w: 5, at: 1 }, { d: 'M92 0L76 -8V8Z', fill: 'lime', at: 1 }], 0),
            art(`300+${SM}`, 322, [{ d: 'M0 0H68', col: 'rose', w: 5, at: 5 }, { d: 'M80 0L64 -8V8Z', fill: 'rose', at: 5 }], 0), text(560, 140, 'friction on the upper block', 'rose', 5), text(560, 185, '$f \\le \\mu mg$', 'ink', 8, { px: 24 }), text(560, 235, '$a_{\\text{upper}} \\le \\mu g$', 'gold', 8.6, { px: 24 }) ] },
        { k: 'calc', h: 'How hard can you pull?', q: '$2.0\\,\\text{kg}$ sits on $3.0\\,\\text{kg}$ on a rough floor: $\\mu = 0.40$ between the blocks, $0.20$ with the floor. Find the largest pull on the lower block that keeps them together.',
          qn: 'Two kilograms sit on three kilograms, on a rough floor. Mu is zero point four between the blocks, zero point two below. What is the largest pull on the lower block that keeps them together?',
          fig: [ line(580, 430, 930, 430, 'ink', undefined, { w: 3 }), box(730, 330, 220, 100, 'blue', 3), box(730, 260, 110, 70, 'gold', 2), arrow(840, 380, 925, 380, 'lime', undefined, { w: 4 }), text(905, 352, '$F$', 'lime'), arrow(732, 242, 812, 242, 'rose', undefined, { step: 0, w: 4 }), text(735, 214, '$0.40\\times2.0g$', 'rose', undefined, { al: 'c', step: 0 }), arrow(730, 452, 650, 452, 'rose', undefined, { step: 2, w: 4 }), text(730, 482, '$0.20\\times5.0g$', 'rose', undefined, { al: 'c', step: 2 }) ],
          steps: [
            { s: 'Upper block: $a \\le 0.40g = 3.92\\,\\text{m s}^{-2}$', why: 'friction is all it has', n: "The upper block has only friction. So its acceleration is at most zero point four g: three point nine two." },
            { s: 'Together, at the limit, $a = 0.40g$ for both', why: 'one acceleration while nothing slips', n: 'Together means one acceleration. So at the limit, all five kilograms move at zero point four g.' },
            { s: '$F - 0.20(5.0g) = 5.0(0.40g)$', why: 'the pair: friction between them is internal', n: 'Now take the pair as one body. The friction between them drops out. Only the pull and the floor are left.' },
            { s: '$F = 0.60\\times5.0g = 29.4\\,\\text{N}$', why: '$(\\mu_1+\\mu_2)(m+M)g$', n: 'So the pull is zero point six times five g. Twenty nine point four newtons.' } ] },
        { k: 'draw', h: 'A bag dropped on a belt',
          n: "A bag is put down on a moving belt. At first the belt slides under it. Friction drags it forward until the speeds match. The red streak is the mark it leaves. Now the graph. The belt's distance is a rectangle. The bag's is a triangle, exactly half. So half the motor's extra work goes into the bag, and half into heat. A grippier belt doesn't help. Same heat, shorter mark.",
          items: [
            art(40, 420, [{ d: 'M0 0H800V16H0Z', fill: 'rgba(140,200,255,.25)', col: 'blue' }], 0), { t: 'flow', pts: [[46, 428], [834, 428]], speed: 120, n: 14, col: 'blue', r: 4, at: 0 }, { t: 'circle', x: 48, y: 462, r: 24, col: 'dim', at: 0 }, { t: 'circle', x: 832, y: 462, r: 24, col: 'dim', at: 0 },
            ...bag(0, { until: 4 }), ...bag(4, { dur: .2 }), text(700, 380, 'the mark', 'red', 3),
            { t: 'graph', x: 120, y: 140, w: 360, h: 160, xr: [0, 5], yr: [0, 1.25], fns: [{ f: '1+0*x', col: 'blue' }, { f: '(0.5*x+1-abs(0.5*x-1))/2', col: 'gold' }], trace: { f: 1, x: TC }, at: 4, dur: .3 }, text(128, 118, 'speed', 'dim', 4, { px: 17 }), text(478, 322, 'time', 'dim', 4, { al: 'r', px: 17 }), text(490, 165, 'belt', 'blue', 4, { px: 18 }), text(490, 200, 'bag', 'gold', 4, { px: 18 }),
            text(600, 165, 'belt: $vt$', 'blue', 5), text(600, 205, 'bag: $\\tfrac12vt$', 'gold', 6), text(600, 250, 'motor: $mv^2$', 'ink', 7), text(600, 290, 'bag: $\\tfrac12mv^2$, heat: $\\tfrac12mv^2$', 'rose', 7.5) ] },
        { k: 'tip', warn: true, h: 'The sentence to unlearn', wrong: 'Friction opposes motion.',
          p: 'Friction opposes **slipping**. Imagine the surface turns to ice. Which way would this block slide over the other? Friction on it points against that. The floor of a lorry pushes the crate forwards.'.replace(/\*\*/g, ''),
          n: "Here's a sentence to unlearn. Friction opposes motion. It doesn't. It opposes slipping. Imagine the surface turns to ice, and ask which way this block would slide. Friction points against that. It pushed our bag forward, and it pushes you forward at every step.", strikeAt: 2 },
        { k: 'q', q: '$2.0\\,\\text{kg}$ sits on $3.0\\,\\text{kg}$ on a smooth floor, $\\mu = 0.30$ between them. You push the upper block. Largest push with no slipping?',
          qn: 'Two kilograms sit on three, on a smooth floor, with mu zero point three between them. This time you push the upper block. What is the largest push that keeps them together?',
          o: ['$5.9\\,\\text{N}$', '$14.7\\,\\text{N}$', '$9.8\\,\\text{N}$', '$8.8\\,\\text{N}$'], c: 2, a: '$9.8\\,\\text{N}$',
          fig: [ line(580, 430, 930, 430, 'ink', undefined, { w: 3 }), box(770, 330, 220, 100, 'blue', 3), box(770, 250, 110, 80, 'gold', 2), arrow(620, 290, 712, 290, 'lime', undefined, { w: 4 }), text(640, 262, '$F$', 'lime') ],
          w: ['The lower block has only friction, so $a \\le 1.96\\,\\text{m s}^{-2}$', 'The pair: $F = 5.0\\times1.96 = 9.8\\,\\text{N}$', '$5.9$ is the friction itself', '$14.7$ is the answer when you pull the lower block'],
          an: 'Nine point eight. Now the lower block is the one with only friction. That gives it one point nine six, and the pair needs five times that. Five point nine is just the friction. So first ask who depends on friction.' },
      ] },

      { t: 'Tilted gravity', sub: 'Life inside an accelerating bus', s: [
        { k: 'draw', h: 'A lamp, a tank and a balloon',
          n: "Get on a bus that speeds up to the right. Inside, everything loose feels pulled backwards, as well as down. Add the two, and you have one gravity, leaning back. The lamp hangs along it. The water settles square to it. And the helium balloon? It floats against gravity. So it leans forwards. The heavier air takes the back seat. And the tangent of the angle is a over g.",
          items: [
            art(330, 300, [{ d: 'M-250 -170H220Q250 -170 255 -120L262 130H-250Z', fill: 'rgba(140,200,255,.07)', col: 'blue' }], 0), { t: 'circle', x: 170, y: 440, r: 30, col: 'ink', at: 0 }, { t: 'circle', x: 490, y: 440, r: 30, col: 'ink', at: 0 }, line(60, 472, 900, 472, 'dim', 0, { w: 2 }),
            ...[0, 1, 2, 3, 4, 5, 6].map(i => line(`60+(${i}*120-5*t^2+120000-840*floor((${i}*120-5*t^2+120000)/840))`, 486, `60+(${i}*120-5*t^2+120000-840*floor((${i}*120-5*t^2+120000)/840))+26`, 486, 'dim', 0, { w: 4 })), arrow(620, 200, 720, 200, 'gold', 0, { w: 5 }), text(735, 200, '$a$', 'gold', 0, { px: 24 }),
            arrow(330, 220, 330, 310, 'dim', 2), arrow(330, 220, 297, 220, 'dim', 2), arrow(330, 220, 297, 310, 'rose', 2, { w: 5 }), text(345, 282, '$g_{\\text{eff}}$', 'rose', 2),
            art(160, 132, [{ d: 'M0 0V92', col: 'ink' }, { d: 'M-22 122Q-20 92 0 92Q20 92 22 122Z', fill: '#e8bd62' }], 3, { rot: `20*${V}` }),
            art(400, 420, [{ d: 'M-55 -80V0H55V-80', col: 'ink' }], 4), { t: 'path', pts: [[347, 342.7], [453, 381.3], [453, 418], [347, 418]], close: true, col: 'blue', fill: 'rgba(140,200,255,.45)', at: 4 },
            art(488, 428, [{ d: 'M0 0V-120', col: 'dim', w: 2 }, { d: 'M0 -120C-34 -140 -30 -190 0 -190C30 -190 34 -140 0 -120Z', fill: '#f6a58a' }], 6.5, { rot: `20*${V}` }),
            text(640, 290, '$\\tan\\theta = \\dfrac ag$', 'ink', 9, { px: 24 }), text(640, 350, '$g_{\\text{eff}} = \\sqrt{g^2+a^2}$', 'rose', 9) ] },
        { k: 'q', q: 'The bus now brakes hard. Compared with its string when the bus is at rest, the helium balloon leans',
          qn: 'The bus now brakes hard. Which way does the helium balloon lean?',
          o: ['towards the front, like the passengers', 'not at all', 'up, and nothing else', 'towards the back'], c: 3, a: 'Towards the back',
          w: ['Braking: gravity leans forwards', 'The balloon floats the opposite way', 'Passengers go forwards, and so does the denser air'],
          an: "Towards the back. The bus slows, so gravity inside leans forwards. Passengers follow it. The balloon goes the other way. Try it in a car, as long as somebody else is driving." },
        { k: 'draw', h: 'The friction cone',
          n: "Now a block on a rough slope. Draw the normal, straight into the surface. Either side of it, mark the angle of friction, lambda, where tan lambda is mu. The block holds if gravity falls inside that cone. On a slope at rest, gravity points down, and here that is outside. So it slides. But push the whole wedge to the left, and gravity swings. Into the cone: it holds. Out of the far side: the block slides up the slope!",
          items: [
            { t: 'path', pts: [[90, 480], [530, 480], [530, 172]], close: true, col: 'blue', fill: 'rgba(140,200,255,.12)', at: 0 }, art(330, 312, [{ d: 'M-34 0H34V-52H-34Z', fill: 'rgba(232,189,98,.3)', col: 'gold' }], 0, { rot: -35 }),
            line(315, 291, `315+190*sin(0.611)`, `291+190*cos(0.611)`, 'dim', 1, { dash: [6, 6] }), { t: 'path', pts: [[315, 291], [374.7, 471.4], [411, 455], [445, 433], [464.1, 411.4]], close: true, col: 'green', fill: 'rgba(159,224,182,.22)', at: 2, w: 1.6 },
            arrow(315, 291, 315, 400, 'rose', 4, { w: 5, until: 6 }), arrow(315, 291, `315+109*tan(${PH})`, 400, 'rose', 6, { w: 5 }), arrow(270, 510, `270-95*tan(${PH})`, 510, 'gold', 6, { w: 5 }), text(290, 512, '$a$', 'gold', 6),
            text(590, 180, 'green: $\\lambda$ each side', 'green', 2), text(590, 225, '$\\tan\\lambda = \\mu$', 'ink', 2.4), text(590, 300, 'red: gravity it feels', 'rose', 4), text(590, 370, 'inside the cone: it holds', 'green', 7), text(590, 415, 'outside: it slides', 'dim', 8) ] },
        { k: 'calc', h: 'The window of accelerations', q: 'A wedge of slope $35^\\circ$ is pushed along with a block on it, slope in front. $\\mu = 0.30$. For which accelerations does the block stay where it is?',
          qn: 'A wedge with a slope of thirty five degrees is pushed along, with a block on the slope in front. Mu is zero point three. For which accelerations does the block stay where it is?',
          fig: [ { t: 'path', pts: [[590, 440], [920, 440], [920, 209]], close: true, col: 'blue', fill: 'rgba(140,200,255,.12)' }, art(790, 300, [{ d: 'M-28 0H28V-42H-28Z', fill: 'rgba(232,189,98,.3)', col: 'gold' }], undefined, { rot: -35 }), text(655, 420, '$35^\\circ$', 'violet', undefined, { px: 18 }), arrow(760, 475, 660, 475, 'gold', undefined, { w: 5 }), text(780, 475, '$a$', 'gold'),
            line(778, 283, 824, 422, 'green', undefined, { step: 0, w: 2 }), line(778, 283, 893, 374, 'green', undefined, { step: 0, w: 2 }), text(772, 400, '$18.3^\\circ$', 'green', undefined, { step: 1, px: 18, al: 'c' }), text(862, 338, '$51.7^\\circ$', 'green', undefined, { step: 2, px: 18 }) ],
          steps: [
            { s: '$\\lambda = \\arctan0.30 = 16.7^\\circ$', why: 'half the width of the cone', n: 'The angle of friction is the inverse tangent of zero point three: sixteen point seven degrees.' },
            { s: 'Least: $a = g\\tan(35^\\circ - 16.7^\\circ) = 3.24\\,\\text{m s}^{-2}$', why: 'gravity on the near edge of the cone', n: 'Gravity must lean back by at least thirty five minus sixteen point seven degrees. G times the tangent of that is three point two four. Any less, and the block slides down.' },
            { s: 'Most: $a = g\\tan(35^\\circ + 16.7^\\circ) = 12.4\\,\\text{m s}^{-2}$', why: 'the far edge', n: 'And at most thirty five plus sixteen point seven. That gives twelve point four. Any more, and it climbs. The long way needs four equations and a cup of tea.' } ] },
      ] },

      { t: 'Which wheels should drive?', sub: 'Weight on the move', s: [
        { k: 'draw', h: 'Watch the nose lift',
          n: "A car pulls away, over and over. The push comes from the grip of the road, down here, below the centre of mass. So it tries to tip the car backwards. Something has to balance that. The rear wheels press harder, and the front wheels press less. Weight moves to the back. Now, grip is mu times that press. So which wheels would you drive?",
          items: [
            line(60, 430, 620, 430, 'ink', 0, { w: 3 }), ...drive(0, { until: 1 }), ...drive(1, { until: 4, dur: .2 }), ...drive(4, { dur: .2 }), text(330, 240, 'centre of mass', 'rose', 1, { al: 'c', px: 18 }), line(330, 254, 330, 306, 'rose', 1, { w: 1.6, dash: [5, 5] }),
            arrow(215, 446, `225+110*${A}`, 446, 'gold', 1, { w: 6, until: 4 }), arrow(215, 446, `225+110*${A}`, 446, 'gold', 4, { w: 6, dur: .2 }), text(215, 478, 'grip', 'gold', 1),
            arrow(215, 428, 215, `430-125-83*${A}`, 'lime', 4, { w: 6 }), arrow(445, 428, 445, `430-125+83*${A}`, 'lime', 4, { w: 6 }), text(199, 250, '$N_r$', 'lime', 4, { al: 'r' }), text(461, 285, '$N_f$', 'lime', 4),
            { t: 'rect', x: 720, y: 180, w: 50, h: 250, col: 'dim', at: 4 }, { t: 'rect', x: 830, y: 180, w: 50, h: 250, col: 'dim', at: 4 }, line(745, 412, 745, `446-125-83*${A}`, 'lime', 4, { w: 32 }), line(855, 412, 855, `446-125+83*${A}`, 'lime', 4, { w: 32 }), text(745, 455, 'rear', 'ink', 5, { al: 'c' }), text(855, 455, 'front', 'ink', 5, { al: 'c' }), text(800, 155, 'share of the weight', 'dim', 5, { al: 'c', px: 18 }) ] },
        { k: 'eq', h: 'Moments about the centre of mass', lines: ['N_r\\,d_r = N_f\\,d_f + (Ma)\\,h', 'N_r + N_f = Mg', 'N_r = \\dfrac{M(g\\,d_f + a\\,h)}{L}'], box: 2, at: [1, 3, 4],
          note: '$d_r$, $d_f$: from the centre of mass to the rear and front axles. $L = d_r + d_f$. $h$: its height.',
          n: "The car isn't turning over, so moments about the centre of mass balance: the rear press, against the front press and the grip. The grip is M a, at a depth h. Up and down, the two presses add to the weight. Solve, and the rear wheels get their share, plus M a h over L. Always use the centre of mass here. The car's other points accelerate, and the rule fails there." },
        { k: 'q', q: 'A car brakes with all four wheels at the limit of grip. Its weight shifts to the front. Compared with $\\mu g$, its deceleration is',
          qn: 'A car brakes, with all four wheels at the limit of their grip. Weight shifts to the front wheels. Compared with mu times g, how big is its deceleration?',
          o: ['the same', 'larger', 'smaller', 'larger for a heavy car'], c: 0, a: 'The same: $\\mu N_r + \\mu N_f = \\mu Mg$',
          w: ['What the front gains, the rear loses', 'With every wheel at its limit only the total matters', 'And the mass cancels'],
          an: 'Exactly the same. What the front wheels gain, the rear wheels lose. Moving weight about only matters when some wheels are idle. And the mass cancels.' },
      ] },

      { t: 'Ropes, and a Round 1 question', sub: 'Going further, then marks', s: [
        { k: 'draw', h: 'One sailor against a ferry',
          n: "How does one person stop a ferry? She winds the rope round a post. Each turn multiplies the pull by the same factor. With mu at zero point three, one turn gives about seven. Two turns, forty three. Three turns, nearly three hundred. She holds a hundred newtons, and the ferry pulls with almost thirty thousand. A thicker post makes no difference.",
          items: [
            { t: 'circle', x: 250, y: 300, r: 80, col: 'ink', fill: 'rgba(240,244,232,.12)', at: 0 }, { t: 'path', pts: Array.from({ length: 181 }, (_, i) => { const a = -Math.PI / 2 + i / 180 * 6 * Math.PI, q = 84 + i / 180 * 24; return [250 + q * Math.cos(a), 300 + q * Math.sin(a)]; }), col: 'lime', w: 4, at: 1, dur: 4 },
            arrow(250, 216, 90, 216, 'green', 1, { w: 4 }), text(90, 180, 'her: $100\\,\\text{N}$', 'green', 1), arrow(250, 192, 480, 192, 'rose', 2, { w: 8 }), text(400, 160, 'the ferry', 'rose', 2),
            { t: 'chart', x: 560, y: 150, w: 350, h: 290, vals: [1, 6.6, 43, 286], labels: ['0', '1', '2', '3'], cols: ['green', 'gold', 'gold', 'rose'], max: 300, dp: 0, pre: '× ', at: 3 }, text(735, 490, 'turns round the post', 'dim', 3, { al: 'c', px: 18 }) ] },
        { k: 'tip', oly: true, h: 'Where the exponential comes from',
          p: 'A tiny angle $d\\phi$ of rope is pressed on the post with $N = T\\,d\\phi$. At the limit its friction is the rise in tension: $dT = \\mu T\\,d\\phi$. So $T = T_0\\,e^{\\mu\\phi}$, with $\\phi$ in radians.',
          n: "Why? Take a tiny piece of rope. Its two ends lean in, and press it on the post with T times the tiny angle. Friction is mu times that, and it's the rise in tension. So the tension grows in proportion to itself. That's an exponential: T nought, times e to the mu phi." },
        { k: 'tip', h: 'Round 1: write the link',
          p: 'A bare answer earns nothing. For each body: a diagram and $F = ma$. Then one line of words: "string inextensible, so $a_1 = 2a_2$", or "on the point of slipping, so $F = \\mu N$".',
          n: "In Round One, working is what gets the credit. So give every body its own little diagram and its own equation, in letters. Then write the link in words. String inextensible. On the point of slipping." },
        { k: 'xq', ctx: 'A car of mass $M$ has axles $L = 2.80\\,\\text{m}$ apart. Its centre of mass is midway between them and $h = 0.60\\,\\text{m}$ above the road. $\\mu = 0.80$, $g = 9.81\\,\\text{m s}^{-2}$.',
          ctxn: 'In the style of Round One. A car has its axles two point eight metres apart. Its centre of mass is midway, and zero point six metres above the road. Mu is zero point eight.',
          parts: [
            { q: 'Show that at acceleration $a$ the rear wheels carry $N_r = \\tfrac12Mg + \\dfrac{Mah}{L}$.', qn: 'Show that at acceleration a, the rear wheels carry half of M g, plus M a h over L.', m: 3,
              a: ['B1 $N_r + N_f = Mg$', 'M1 Moments about the centre of mass: $(N_r - N_f)\\tfrac L2 = Mah$', 'A1 Add: $N_r = \\tfrac12Mg + \\dfrac{Mah}{L}$'], w: 'Say which point the moments are about.',
              an: 'One mark for the vertical balance. One for moments: the difference of the two presses, times half of L, is M a h. Then add for the last mark.' },
            { q: 'Find the greatest acceleration with rear-wheel drive.', qn: 'Find the greatest acceleration with rear wheel drive.', m: 3,
              a: ['M1 At the limit $Ma = \\mu N_r$', 'M1 $a\\left(1 - \\dfrac{\\mu h}{L}\\right) = \\tfrac12\\mu g$', 'A1 $a = \\dfrac{3.924}{0.829} = 4.74\\,\\text{m s}^{-2}$'],
              an: 'At the limit, M a is mu times the rear press. Collect the a terms, and the mass cancels. Four point seven four.' },
            { q: 'Without more calculation, explain why front-wheel drive is worse.', qn: 'Without more calculation, explain why front wheel drive is worse.', m: 2,
              a: ['B1 Accelerating takes weight off the front wheels', 'B1 So their greatest grip $\\mu N_f$ falls below $\\tfrac12\\mu Mg$'],
              an: 'Accelerating takes weight off the front wheels, one mark. So their grip gets smaller, just when it is needed. That is the other.' } ] },
        { k: 'sum', p: ['String: total length constant. Two lengths to the load, half the motion', 'Boat on a rope: $v = u/\\cos\\theta$', 'Hanging pulley: $m_{\\text{eff}} = \\dfrac{4m_1m_2}{m_1+m_2}$', 'Friction opposes slipping: $f \\le \\mu N$. Who depends on it?', 'Accelerating frame: tilt gravity by $\\arctan(a/g)$', 'Speeding up moves $Mah/L$ on to the rear wheels'],
          n: "Let's put it all together. A string is an equation: its length doesn't change. A hanging pulley can pull with less than its weight, and that's why four beat four. Friction fights slipping, so find out who depends on it. In anything that accelerates, tilt gravity and carry on. And if a balloon leans the wrong way in a car, it's the only passenger who has understood the lesson." },
      ] },
    ],
  });
})();
