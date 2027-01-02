// BPhO Round 0, 1.2, Physics without a calculator. Video lesson script (format: beyond/FORMAT.md section 7).
// Colours: figures gold, powers of ten blue, the answer green, small leftovers rose.
(function () {
  const PI = Math.PI, loop = T => `(t-${T}*floor(t/${T}))`, min = (a, b) => `((${a}+${b}-abs(${a}-${b}))/2)`;
  const TH = '(0.25*cos(3.1416*t))';                     // the metre pendulum, in real time: one second across
  const F = min(`(0.6*${loop(7)})`, '3');                 // the falling stone: 0.6 s of its time for each second of ours
  const A = '(0.14+0.5*(1-cos(0.9*t))/2)';                // the small angle, opening and shutting
  const H = '(95*(1-exp(-0.7*t)))';                       // how far the middle of the rail has risen on the board
  const T = (x, y, s, at, o = {}) => ({ t: 'text', x, y, s, at, ...o });

  BVL.add('b0-1-2', {
    title: 'Physics without a calculator',
    intro: 'Why pi squared and gravity are nearly the same number, and how to do every Round 0 sum by hand: tens apart from figures, roots between two squares, small changes, angles you know, and powers of two.',
    chapters: [
      { t: 'Pi squared and gravity', sub: 'Two numbers that should not know each other', s: [
        { k: 'draw', h: 'One metre, one second',
          n: "Here are two numbers that have no business knowing each other. Pi squared is nine point eight seven. The strength of gravity is nine point eight one. Hang a weight on one metre of string, and those two very nearly cancel. Every swing across takes one second. Count it. That's no miracle. One early plan for the metre was to define it as the string that does exactly this. They picked another definition in the end, and the length came out almost the same.",
          items: [
            { t: 'line', x1: 130, y1: 120, x2: 350, y2: 120, col: 'ink', w: 5, at: 0 },
            { t: 'line', x1: 240, y1: 120, x2: `240+330*sin(${TH})`, y2: `120+330*cos(${TH})`, col: 'ink', at: 0, dur: .2 }, { t: 'mover', x: `240+330*sin(${TH})`, y: `120+330*cos(${TH})`, r: 16, at: 0, dur: .2 },
            { t: 'brace', x1: 110, y1: 120, x2: 110, y2: 450, at: 3 }, T(98, 285, '$1\\ \\text{m}$', 3, { al: 'r' }),
            T(240, 505, 'one second across', 4, { al: 'c', col: 'gold' }),
            T(520, 160, '$\\pi^2 = 9.87$', 1, { px: 34, col: 'gold' }), T(520, 225, '$g = 9.81\\ \\text{m s}^{-2}$', 2, { px: 34, col: 'blue' }),
            T(520, 308, '$T = 2\\pi\\sqrt{\\dfrac{L}{g}}$', 3, { px: 24 }), T(520, 412, '$= 2\\sqrt{\\dfrac{\\pi^2}{g}} \\approx 2\\ \\text{s}$', 3.5, { px: 24, col: 'green' }), T(520, 490, 'there and back, for $L = 1\\ \\text{m}$', 4, { px: 18, col: 'dim' }) ] },
        { k: 'draw', h: 'Ten makes falling easy',
          n: "So in your head, pi squared is ten, and g is ten. Look what that does to a falling stone. It drops five t squared metres. After one second, five metres. After two, twenty. After three, forty five. You'll meet those numbers again and again, because people who write papers like them too. And the error is only two percent, which won't move you from one option to the next.",
          items: [
            { t: 'line', x1: 180, y1: 120, x2: 180, y2: 490, col: 'dim', at: 1 }, { t: 'mover', x: 240, y: `125+40*${F}*${F}`, r: 12, at: 1, dur: .2 },
            ...[[0, 0], [1, 5], [2, 20], [3, 45]].flatMap(([t, d], i) => [{ t: 'line', x1: 172, y1: 125 + 8 * d, x2: 188, y2: 125 + 8 * d, col: 'ink', at: i ? i + 2 : 1 }, T(160, 125 + 8 * d, `$${t}\\ \\text{s}$`, i ? i + 2 : 1, { al: 'r', px: 19 }), { t: 'circle', x: 240, y: 125 + 8 * d, r: 12, col: 'dim', dash: [4, 4], at: i ? i + 2 : 1 }, T(275, 125 + 8 * d, `$${d}\\ \\text{m}$`, i ? i + 2 : 1, { col: 'gold' })]),
            T(480, 170, '$g\\approx10\\ \\text{m s}^{-2}$', 0, { px: 30, col: 'blue' }), T(480, 230, '$\\pi^2\\approx10$', 0, { px: 30, col: 'gold' }), T(480, 320, '$s = \\tfrac12gt^2 = 5t^2$', 2, { px: 30 }), T(480, 420, '$10$ for $9.81$: 2% too big', 7, { px: 22, col: 'dim' }) ] },
        { k: 'pts', h: 'By the end of this lesson you can', p: ['Count powers of ten without losing one', 'Find a square root in your head', 'See the effect of a small change at once', 'Know your angles, and the small ones too', 'Turn a thousand into ten halvings'],
          n: "Round Zero has no calculator, so its numbers are built to fall apart. Today you'll learn where to push." },
      ] },

      { t: 'Figures here, tens there', sub: 'One ugly sum, or two small ones', s: [
        { k: 'draw', h: 'Split every number in two',
          n: "Here's an ugly sum. Write every number as a small figure times a power of ten. Then pull them apart. Figures on one side: four times three over six is two. Tens on the other: five, minus eight, and now be careful. Dividing by ten to the minus four adds four. That makes one. So two times ten, which is twenty. Two sums a ten year old could do, where there used to be one nobody wants.",
          items: [
            T(480, 138, '$\\dfrac{400\\,000\\times0.00000003}{0.0006}$', 0, { al: 'c', px: 22 }),
            T(480, 240, '$\\dfrac{(4\\times10^{5})\\,(3\\times10^{-8})}{6\\times10^{-4}}$', 1, { al: 'c', px: 23 }),
            { t: 'arrow', x1: 400, y1: 280, x2: 280, y2: 325, col: 'gold', at: 2 }, { t: 'arrow', x1: 560, y1: 280, x2: 680, y2: 325, col: 'blue', at: 2 },
            { t: 'rect', x: 110, y: 335, w: 320, h: 90, col: 'gold', at: 3 }, T(270, 380, '$\\dfrac{4\\times3}{6} = 2$', 3, { al: 'c', px: 26, col: 'gold' }),
            { t: 'rect', x: 530, y: 335, w: 320, h: 90, col: 'blue', at: 4 }, T(690, 380, '$5 - 8 + 4 = 1$', 4.5, { al: 'c', px: 26, col: 'blue' }),
            T(480, 475, '$2\\times10^{1} = 20$', 7, { al: 'c', px: 32, col: 'green' }) ] },
        { k: 'calc', h: 'A long thin wire', q: 'A copper wire is $12\\ \\text{m}$ long and $0.50\\ \\text{mm}^2$ in cross-section. Resistivity: $1.7\\times10^{-8}\\ \\Omega\\ \\text{m}$. What is its resistance?',
          qn: 'A copper wire, twelve metres long, with a cross section of half a square millimetre. The resistivity is one point seven times ten to the minus eight ohm metres. What is its resistance?',
          fig: [ { t: 'art', x: 610, y: 210, paths: [{ d: 'M0 0H280V46H0Z', fill: 'gold', col: 'gold' }, { d: 'M280 23m-10 0a10 23 0 1 0 20 0a10 23 0 1 0 -20 0', fill: 'gold2', col: 'ink' }] }, { t: 'brace', x1: 610, y1: 290, x2: 890, y2: 290 }, { t: 'text', x: 750, y: 316, s: '$12\\ \\text{m}$', al: 'c' }, { t: 'text', x: 890, y: 180, s: '$0.50\\ \\text{mm}^2$', al: 'r' }, { t: 'text', x: 750, y: 390, s: '$1\\ \\text{mm}^2 = 10^{-6}\\ \\text{m}^2$', al: 'c', col: 'blue', step: 0 } ],
          steps: [
            { s: '$A = 0.50\\times10^{-6} = 5\\times10^{-7}\\ \\text{m}^2$', why: 'a millimetre squared is $(10^{-3})^2$', n: 'A millimetre is ten to the minus three metres, so a square millimetre is ten to the minus six. Half of that is five times ten to the minus seven.' },
            { s: '$R = \\dfrac{\\rho L}{A} = \\dfrac{1.7\\times10^{-8}\\times12}{5\\times10^{-7}}$', why: 'one fraction line, nothing multiplied yet', n: 'Rho L over A, all on one fraction line, and nothing multiplied yet.' },
            { s: '$\\dfrac{1.7\\times12}{5} = \\dfrac{20.4}{5}\\approx4.1$', why: 'the figures', n: 'Figures. One point seven times twelve is twenty point four. Over five, about four point one.' },
            { s: 'Tens: $-8+7 = -1$, so $R = 0.41\\ \\Omega$', why: 'dividing by $10^{-7}$ adds 7', n: 'Tens. Minus eight plus seven is minus one. So, nought point four one ohms.' } ] },
        { k: 'tip', warn: true, h: 'The square millimetre', wrong: '$1\\ \\text{mm}^2 = 10^{-3}\\ \\text{m}^2$', p: 'Square the prefix as well: $(10^{-3})^2 = 10^{-6}$. Cubic centimetres are $(10^{-2})^3 = 10^{-6}\\ \\text{m}^3$.',
          n: "Milli means ten to the minus three, so a square millimetre is ten to the minus three square metres. No! The prefix gets squared too. It's ten to the minus six. That one slip is worth a factor of a thousand, and yes, it will be one of the options.", strikeAt: 1 },
        { k: 'q', q: 'A $0.24\\ \\text{kg}$ stone goes round a circle of radius $0.36\\ \\text{m}$ at $12\\ \\text{m s}^{-1}$. The force towards the centre is', qn: 'A stone of nought point two four kilograms goes round a circle of radius nought point three six metres, at twelve metres per second. What force does it need? Cancel first, multiply last.',
          o: ['$8\\ \\text{N}$', '$96\\ \\text{N}$', '$960\\ \\text{N}$', '$35\\ \\text{N}$'], c: 1, a: '$96\\ \\text{N}$',
          fig: [ { t: 'circle', x: 750, y: 290, r: 120, col: 'dim', dash: [6, 7] }, { t: 'line', x1: 750, y1: 290, x2: '750+120*cos(1.5*t)', y2: '290-120*sin(1.5*t)', col: 'ink', at: 0 }, { t: 'mover', x: '750+120*cos(1.5*t)', y: '290-120*sin(1.5*t)', r: 13, at: 0 }, { t: 'text', x: 750, y: 455, s: '$F = \\dfrac{mv^2}{r}$', al: 'c', px: 24 } ],
          w: ['$\\dfrac{0.24}{0.36} = \\dfrac{24}{36} = \\dfrac23$', '$\\tfrac23\\times12 = 8$, and $8\\times12 = 96$', '$8$ forgets to square the speed', '$35$ forgets to divide by the radius'],
          an: 'Ninety six newtons. Nought point two four over nought point three six is two thirds. Two thirds of twelve is eight, times the other twelve is ninety six. Eight is what you get if you forget the square.' },
      ] },

      { t: 'Roots without a button', sub: 'Trap them between two squares', s: [
        { k: 'draw', h: 'How fast after seven metres?',
          n: "A stone drops seven metres. Two g h is a hundred and forty, so its speed is the root of a hundred and forty. Now trap it. Eleven squared is a hundred and twenty one. Twelve squared is a hundred and forty four. So the root sits between them, and much nearer to twelve. Nineteen steps out of twenty three. Call it eleven point eight. The real value is eleven point eight three, and nobody will ever ask you for more.",
          items: [
            T(90, 140, '$v = \\sqrt{2gh} = \\sqrt{2\\times10\\times7} = \\sqrt{140}$', 0.5, { px: 26 }),
            { t: 'line', x1: 100, y1: 320, x2: 860, y2: 320, col: 'ink', w: 3, at: 2 },
            ...Array.from({ length: 24 }, (_, i) => ({ t: 'line', x1: 135 + 30 * i, y1: i % 23 ? 313 : 300, x2: 135 + 30 * i, y2: i % 23 ? 327 : 340, col: i % 23 ? 'dim' : 'ink', w: 2, at: i % 23 ? 5 : i ? 4 : 3 })),
            T(135, 272, '$11$', 3, { al: 'c', px: 28 }), T(135, 368, '$121$', 3, { al: 'c', px: 24, col: 'blue' }), T(825, 272, '$12$', 4, { al: 'c', px: 28 }), T(825, 368, '$144$', 4, { al: 'c', px: 24, col: 'blue' }),
            { t: 'circle', x: '135+570*(1-exp(-0.9*t))', y: 320, r: 12, col: 'gold', fill: 'gold', at: 5 }, T(705, 368, '$140$', 6, { al: 'c', px: 24, col: 'gold' }), T(705, 272, '$11.8$', 7, { al: 'c', px: 28, col: 'green' }),
            T(480, 455, '$11 + \\tfrac{19}{23}\\approx11.8\\ \\text{m s}^{-1}$', 7, { al: 'c', px: 28, col: 'green' }) ] },
        { k: 'q', q: '$\\sqrt{6.4\\times10^{5}}$ is', qn: 'One more, with tens in it. What is the square root of six point four times ten to the five? Make the power even first.',
          o: ['$800$', '$253$', '$2530$', '$80$'], c: 0, a: '$\\sqrt{64\\times10^{4}} = 8\\times10^{2}$',
          w: ['You cannot halve 5, so borrow a ten: $6.4\\times10^5 = 64\\times10^4$', '$\\sqrt{64} = 8$ and $\\sqrt{10^4} = 10^2$', '$253$ is the root of $6.4\\times10^{4}$', 'Check: $800^2 = 640\\,000$'],
          an: "Eight hundred. Half of five isn't a whole number, so borrow a ten: sixty four times ten to the four. Now the root is eight times ten squared. Two hundred and fifty three is the root of the number ten times smaller, and it's waiting for you." },
      ] },

      { t: 'A small change', sub: 'Powers multiply it, roots halve it', s: [
        { k: 'draw', h: 'A square grows by one percent',
          n: "Take a square, and make each side one percent longer. How much bigger is the area? Here's what you've added. One thin strip along the side, which is one percent of the square. Another along the top, one percent more. And a tiny corner, a hundredth of a hundredth. Throw the corner away. The area grew by two percent. A cube would grow by three, and a root does the reverse: it halves the change.",
          items: [
            { t: 'rect', x: 110, y: 200, w: 290, h: 290, col: 'blue', at: 0 }, T(255, 345, '$1$', 0, { al: 'c', px: 30, col: 'blue' }),
            { t: 'rect', x: 400, y: 200, w: 26, h: 290, col: 'gold', fill: 'gold', at: 3 }, { t: 'rect', x: 110, y: 174, w: 290, h: 26, col: 'gold', fill: 'gold', at: 4 }, { t: 'rect', x: 400, y: 174, w: 26, h: 26, col: 'rose', fill: 'rose', at: 5, until: 6.6 },
            T(440, 345, '$x$', 3, { col: 'gold', px: 26 }), T(255, 148, '$x$', 4, { col: 'gold', px: 26, al: 'c' }), T(440, 180, '$x^2$', 5, { col: 'rose', px: 24, until: 6.6 }),
            T(540, 160, '$(1+x)^2 = 1 + 2x$', 5, { px: 27 }), T(655, 210, '$+\\ x^2$', 5.5, { px: 27, col: 'rose' }), { t: 'strike', x1: 648, y1: 225, x2: 725, y2: 195, at: 6.5 },
            T(540, 280, '$1.01^2 = 1.0201$', 7, { px: 27, col: 'green' }), T(540, 350, 'square: $\\times2$', 7, { px: 24 }), T(540, 395, 'cube: $\\times3$', 8, { px: 24 }), T(540, 440, 'root: $\\times\\tfrac12$', 8.5, { px: 24 }), T(540, 490, '(strips drawn too thick)', 3, { px: 17, col: 'dim' }) ] },
        { k: 'eq', h: 'One rule for all of them', lines: ['(1+x)^n\\approx1+nx', '\\sqrt{1+x}\\approx1+\\tfrac12x', '\\frac{1}{1+x}\\approx1-x'], box: 0, note: 'For small $nx$ only. At 10% it is fine for choosing an option; at 50% use the real factors.',
          n: "One rule covers them all. One plus x, to the power n, is about one plus n x. A root is the power a half, so it halves the change. Dividing is the power minus one, so a rise turns into a fall. It only works when the change is small." },
        { k: 'calc', h: 'A clock on a warm day', q: 'On a warm day the rod of a pendulum clock grows by $0.02\\%$. How many seconds does it lose in a day of $86\\,400\\ \\text{s}$?',
          qn: 'On a warm day, the rod of a pendulum clock grows by nought point nought two percent. How many seconds does the clock lose in a day?',
          fig: [ { t: 'rect', x: 660, y: 120, w: 180, h: 350, col: 'dim' }, { t: 'circle', x: 750, y: 190, r: 48, col: 'ink' }, { t: 'line', x1: 750, y1: 190, x2: 750, y2: 156, col: 'gold', w: 4 }, { t: 'line', x1: 750, y1: 190, x2: 774, y2: 200, col: 'gold', w: 4 }, { t: 'line', x1: 750, y1: 245, x2: '750+165*sin(0.3*cos(3.1416*t))', y2: '245+165*cos(0.3*cos(3.1416*t))', col: 'ink', at: 0 }, { t: 'mover', x: '750+165*sin(0.3*cos(3.1416*t))', y: '245+165*cos(0.3*cos(3.1416*t))', r: 15, at: 0 } ],
          steps: [
            { s: '$T = 2\\pi\\sqrt{L/g}$, so $T\\propto\\sqrt L$', why: 'only what changes matters', n: 'The period goes as the root of the length. Two, pi and g stay the same, so forget them.' },
            { s: '$L$ up $0.02\\%$ means $T$ up $0.01\\%$', why: 'a root halves a small change', n: 'A root halves the change. So each swing takes nought point nought one percent longer, which is one part in ten thousand.' },
            { s: '$86\\,400\\times10^{-4} = 8.6\\ \\text{s}$', why: 'one part in ten thousand of a day', n: "One ten-thousandth of a day is eight point six seconds. And you never found out how long the rod was." } ] },
        { k: 'draw', h: 'Up twenty, down twenty',
          n: "Big changes are different. Put a price up by twenty percent, then bring it down by twenty. Are you back where you began? No. The second twenty percent is taken from a bigger number. Up is times one point two, down is times nought point eight, and together that's nought point nine six. You've lost four percent. So small changes add, and big ones multiply.",
          items: [
            { t: 'line', x1: 90, y1: 480, x2: 560, y2: 480, col: 'ink', at: 1 },
            { t: 'rect', x: 120, y: 230, w: 100, h: 250, col: 'blue', fill: 'blue', at: 1 }, { t: 'rect', x: 275, y: 180, w: 100, h: 300, col: 'gold', fill: 'gold', at: 1.3 }, { t: 'rect', x: 430, y: 240, w: 100, h: 240, col: 'rose', fill: 'rose', at: 1.7 },
            T(170, 205, '$1.00$', 1, { al: 'c' }), T(325, 155, '$1.20$', 1.3, { al: 'c' }), T(480, 205, '$0.96$', 5, { al: 'c', col: 'rose' }), { t: 'line', x1: 120, y1: 230, x2: 560, y2: 230, col: 'dim', dash: [6, 6], w: 1.6, at: 2 },
            T(610, 220, '$1.2\\times0.8 = 0.96$', 5, { px: 28 }), T(610, 290, '4% down', 6, { px: 26, col: 'rose' }), T(610, 385, 'small: add', 7, { px: 24, col: 'green' }), T(610, 430, 'large: multiply', 7.4, { px: 24, col: 'green' }) ] },
        { k: 'q', q: 'The speed of waves on a string is $\\sqrt{T/\\mu}$. The tension $T$ goes up by 4%. The speed goes up by', qn: 'The speed of waves on a string is the root of tension over mass per length. The tension goes up by four percent. By how much does the speed go up?',
          o: ['4%', '8%', '2%', '16%'], c: 2, a: '2%', w: ['A root halves a small change', '$\\sqrt{1.04} = 1.0198$', '8% is what a square would do', '16% squares the 4, which means nothing here'],
          an: 'Two percent. A root halves a small change. Eight percent is what you would get from a square, and sixteen is what you get from panic.' },
      ] },

      { t: 'Angles you already know', sub: 'Two triangles, and one trick for the tiny ones', s: [
        { k: 'draw', h: 'Two triangles are the whole table',
          n: "You don't need a table of sines. You need two triangles. Cut a square along its diagonal: sides one and one, and root two across. So the sine of forty five is one over root two, about nought point seven. Now take an equilateral triangle with sides of two, and cut it down the middle. The base is one, and the height is root three. So the sine of thirty is exactly a half, and the sine of sixty is root three over two, nought point eight seven. Sketch them in the margin.",
          items: [
            { t: 'path', pts: [[110, 400], [330, 400], [330, 180]], close: true, col: 'blue', w: 3, at: 2 }, T(220, 425, '$1$', 2, { al: 'c' }), T(348, 290, '$1$', 2), T(198, 268, '$\\sqrt2$', 2.5, { al: 'r', col: 'gold', px: 24 }), { t: 'angle', x: 110, y: 400, r: 48, a0: 0, a1: PI / 4, col: 'violet', at: 2.5 }, T(168, 377, '$45^\\circ$', 2.5, { col: 'violet', px: 18 }),
            T(110, 485, '$\\sin45^\\circ = \\tfrac{1}{\\sqrt2} = 0.71$', 3, { px: 24, col: 'green' }),
            { t: 'path', pts: [[540, 400], [820, 400], [680, 157.5]], close: true, col: 'dim', w: 2, dash: [6, 6], at: 4 }, { t: 'path', pts: [[540, 400], [680, 400], [680, 157.5]], close: true, col: 'blue', w: 3, at: 4.5 },
            T(610, 425, '$1$', 5, { al: 'c' }), T(695, 320, '$\\sqrt3$', 5.4, { px: 24, col: 'gold' }), T(592, 268, '$2$', 4.5, { al: 'r', px: 22 }), { t: 'angle', x: 540, y: 400, r: 44, a0: 0, a1: PI / 3, col: 'violet', at: 5 }, T(588, 372, '$60^\\circ$', 5, { col: 'violet', px: 18 }), T(662, 222, '$30^\\circ$', 5.5, { col: 'violet', px: 17, al: 'c' }),
            T(510, 485, '$\\sin30^\\circ = \\tfrac12$', 6, { px: 24, col: 'green' }), T(700, 485, '$\\sin60^\\circ = \\tfrac{\\sqrt3}{2}$', 6.5, { px: 24, col: 'green' }) ] },
        { k: 'draw', h: 'When an angle is small',
          n: "Small angles have their own trick. Here's a slice of a circle. The blue arc has length r times theta, with theta in radians. The gold line is r times sine theta. When the angle is wide, they're different. Now shut it. At small angles the arc is so short that it's almost straight, and the two are the same length. So sine theta is just theta. And a radian is fifty seven degrees, so one degree is one fifty-seventh.",
          items: [
            { t: 'line', x1: 110, y1: 420, x2: 560, y2: 420, col: 'ink', at: 1 }, { t: 'line', x1: 110, y1: 420, x2: `110+420*cos(${A})`, y2: `420-420*sin(${A})`, col: 'ink', at: 1, dur: .2 },
            ...Array.from({ length: 30 }, (_, i) => ({ t: 'line', x1: `110+420*cos(${A}*${i}/30)`, y1: `420-420*sin(${A}*${i}/30)`, x2: `110+420*cos(${A}*${i + 1}/30)`, y2: `420-420*sin(${A}*${i + 1}/30)`, col: 'blue', w: 4, at: 1, dur: .2 })),
            { t: 'line', x1: `110+420*cos(${A})`, y1: `420-420*sin(${A})`, x2: `110+420*cos(${A})`, y2: 420, col: 'gold', w: 4, at: 1, dur: .2 },
            T(330, 448, '$r$', 1, { al: 'c' }), T(210, 402, '$\\theta$', 1, { col: 'violet' }),
            T(610, 180, 'arc $= r\\theta$', 2, { px: 26, col: 'blue' }), T(610, 235, 'line $= r\\sin\\theta$', 3, { px: 26, col: 'gold' }), T(610, 320, '$\\sin\\theta\\approx\\theta$', 7, { px: 30, col: 'green' }), T(610, 365, '(radians, small $\\theta$)', 7, { px: 18, col: 'dim' }), T(610, 435, '$1^\\circ = \\tfrac{1}{57}\\ \\text{rad}$', 8, { px: 26 }) ] },
        { k: 'calc', h: 'Hide the Moon behind a coin', q: 'The full Moon is half a degree wide in the sky. How far from your eye must a coin $2.0\\ \\text{cm}$ wide be to just cover it?',
          qn: 'The full Moon is half a degree wide in the sky. How far from your eye must you hold a coin, two centimetres wide, to just cover it? Guess first.',
          fig: [ { t: 'circle', x: 590, y: 290, r: 7, col: 'ink', fill: 'ink' }, { t: 'text', x: 590, y: 322, s: 'eye', al: 'c', px: 18 }, { t: 'line', x1: 590, y1: 290, x2: 900, y2: 210, col: 'dim' }, { t: 'line', x1: 590, y1: 290, x2: 900, y2: 370, col: 'dim' }, { t: 'line', x1: 730, y1: 254, x2: 730, y2: 326, col: 'gold', w: 7 }, { t: 'text', x: 742, y: 290, s: 'coin', col: 'gold', px: 18 }, { t: 'circle', x: 875, y: 290, r: 72, col: 'ink' }, { t: 'text', x: 875, y: 290, s: 'Moon', al: 'c', px: 18 }, { t: 'brace', x1: 590, y1: 400, x2: 730, y2: 400 }, { t: 'text', x: 660, y: 425, s: '$d$', al: 'c' }, { t: 'text', x: 750, y: 470, s: 'angle drawn far too wide', al: 'c', px: 17, col: 'dim' } ],
          steps: [
            { s: '$\\theta = \\dfrac{0.5}{57}\\ \\text{rad}$', why: 'degrees to radians', n: 'Half a degree is a half, over fifty seven, of a radian.' },
            { s: 'width $= d\\theta$, so $d = \\dfrac{2.0\\ \\text{cm}\\times57}{0.5}$', why: 'small angle: width is distance times angle', n: 'For a small angle, width is distance times angle. So the distance is two centimetres times fifty seven, over a half.' },
            { s: '$d = 228\\ \\text{cm}\\approx2.3\\ \\text{m}$', why: 'dividing by a half doubles', n: "Dividing by a half doubles it: two hundred and twenty eight centimetres. Over two metres! Most people guess arm's length. The Moon is much smaller than it feels. Go and try it." } ] },
        { k: 'q', q: 'A car of weight $10\\,000\\ \\text{N}$ stands on a road that slopes at $2^\\circ$. The part of its weight that pulls it down the road is about', qn: 'A car weighs ten thousand newtons, and stands on a road that slopes at two degrees. How big is the part of its weight that pulls it down the road?',
          o: ['$350\\ \\text{N}$', '$20\\,000\\ \\text{N}$', '$9990\\ \\text{N}$', '$35\\ \\text{N}$'], c: 0, a: '$350\\ \\text{N}$',
          fig: [ { t: 'path', pts: [[590, 390], [900, 390], [900, 330]], close: true, col: 'dim' }, { t: 'art', x: 750, y: 357, rot: -11, paths: [{ d: 'M-45 -12V-30H-22L-10 -48H22L32 -30H45V-12Z', fill: 'gold', col: 'gold' }, { d: 'M-25 -9m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0M25 -9m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0', fill: 'ink', col: 'ink' }] }, { t: 'arrow', x1: 690, y1: 335, x2: 610, y2: 351, col: 'rose' }, { t: 'text', x: 600, y: 310, s: '$W\\sin\\theta$', col: 'rose', px: 19 }, { t: 'text', x: 750, y: 425, s: 'slope drawn too steep', al: 'c', px: 17, col: 'dim' } ],
          w: ['$\\sin2^\\circ\\approx\\tfrac{2}{57} = 0.035$', '$10\\,000\\times0.035 = 350\\ \\text{N}$', '$20\\,000$ leaves the angle in degrees', '$9990$ is the cosine: the push into the road'],
          an: 'Three hundred and fifty newtons. Two degrees is two over fifty seven, which is nought point nought three five. Twenty thousand leaves the angle in degrees, and nine thousand nine hundred and ninety is the cosine, the part that presses into the road.' },
      ] },

      { t: 'Powers of two', sub: 'Ten halvings make a thousandth', s: [
        { k: 'draw', h: 'Halve it ten times',
          n: "Last tool. Start with a column, and halve it. And again, and again. After three halvings there's an eighth. After five, a thirty-second. After ten, you can't see it: one part in a thousand and twenty four. That's so near a thousand that you can use it as a thousand. So a thousandth is ten half-lives, and a hundredth lies between six and seven. That works for radioactive atoms, for a capacitor, and for light going through glass.",
          items: [
            { t: 'line', x1: 80, y1: 470, x2: 890, y2: 470, col: 'ink', at: 0 },
            ...Array.from({ length: 11 }, (_, i) => ({ t: 'rect', x: 95 + 72 * i, y: 470 - Math.max(1.5, 330 / 2 ** i), w: 50, h: Math.max(1.5, 330 / 2 ** i), col: i % 2 ? 'blue' : 'gold', fill: i % 2 ? 'blue' : 'gold', at: i < 2 ? i * .6 : i < 4 ? 1 + (i - 2) * .6 : i < 6 ? 2.5 + (i - 4) * .5 : 3.6 + (i - 6) * .25 })),
            ...[[0, '$1$', 0], [1, '$\\tfrac12$', .6], [3, '$\\tfrac18$', 2], [5, '$\\tfrac1{32}$', 3], [10, '$\\tfrac1{1024}$', 4]].map(([i, s, at]) => T(120 + 72 * i, 495, s, at, { al: 'c', px: 19 })),
            T(380, 190, '$2^{10} = 1024\\approx10^3$', 5, { px: 32, col: 'green' }), T(380, 265, 'a thousandth: 10 halvings', 6, { px: 22 }), T(380, 310, 'a hundredth: 6 to 7', 6.5, { px: 22 }), T(380, 355, 'RC circuit: half in $0.7RC$', 7, { px: 22, col: 'blue' }) ] },
        { k: 'q', q: 'The voltage of a discharging capacitor halves every $2.0\\ \\text{s}$. It starts at $24\\ \\text{V}$. It reaches $1.5\\ \\text{V}$ after', qn: 'The voltage of a discharging capacitor halves every two seconds. It starts at twenty four volts. When does it reach one point five?',
          o: ['$4\\ \\text{s}$', '$16\\ \\text{s}$', '$32\\ \\text{s}$', '$8\\ \\text{s}$'], c: 3, a: '$8\\ \\text{s}$', w: ['$24/1.5 = 16 = 2^4$', 'Four halvings of $2.0\\ \\text{s}$ each', 'Check: $24, 12, 6, 3, 1.5$', '$32$ multiplies 16 by 2: it counts the factor, not the halvings'],
          an: 'Eight seconds. Twenty four, twelve, six, three, one and a half: four halvings, two seconds each. Thirty two comes from using the factor of sixteen as if it were the number of halvings.' },
        { k: 'tip', h: 'Round 0: let the options set the accuracy', p: 'A factor of ten apart? Count tens and stop. 20% apart? One careful figure. Only options that nearly touch deserve a second figure. Then say the unit.',
          n: "Before you start any sum, look at the gaps between the options. If they're a factor of ten apart, count the tens and stop. If they're twenty percent apart, you need one careful figure. Hardly ever two. Working out more than the options ask for is how an hour disappears." },
      ] },

      { t: 'Two centimetres, one metre', sub: 'A surprise, and a full question', s: [
        { k: 'draw', h: 'The rail that stood up',
          n: "A steel rail is a hundred metres long, and fixed at both ends. The sun warms it, and it grows by two centimetres. It has nowhere to go but up. How high does the middle rise? A centimetre? Three? Say a number before I go on.",
          items: [
            { t: 'line', x1: 110, y1: 340, x2: 850, y2: 340, col: 'dim', dash: [6, 6], at: 0 }, { t: 'rect', x: 84, y: 318, w: 26, h: 70, col: 'ink', fill: 'dim', at: 0 }, { t: 'rect', x: 850, y: 318, w: 26, h: 70, col: 'ink', fill: 'dim', at: 0 },
            { t: 'circle', x: 760, y: 170, r: '26+2*sin(2*t)', col: 'gold', fill: 'gold', at: 1 },
            { t: 'line', x1: 110, y1: 340, x2: 850, y2: 340, col: 'gold', w: 6, at: 0, until: 2 },
            { t: 'line', x1: 110, y1: 340, x2: 480, y2: `340-${H}`, col: 'gold', w: 6, at: 2, dur: .2 }, { t: 'line', x1: 850, y1: 340, x2: 480, y2: `340-${H}`, col: 'gold', w: 6, at: 2, dur: .2 },
            { t: 'brace', x1: 112, y1: 400, x2: 848, y2: 400, at: 0 }, T(480, 428, '$100\\ \\text{m}$', 0, { al: 'c', px: 24 }), T(110, 170, 'grows by $2\\ \\text{cm}$', 1, { px: 26, col: 'gold' }),
            { t: 'line', x1: 480, y1: 252, x2: 480, y2: 340, col: 'rose', dash: [5, 5], at: 3 }, T(494, 300, '$h = {?}$', 3, { col: 'rose', px: 26 }) ] },
        { k: 'draw', h: 'Half of it is a triangle',
          n: "Treat it as a low tent. Each half is fifty metres and one centimetre long, over a base of fifty metres. Now don't square those. Use the difference of two squares: one hundredth, times a hundred, is one. So the middle goes up by one metre. From two centimetres of steel! You could walk under it with a small dog.",
          items: [
            { t: 'path', pts: [[110, 320], [560, 320], [560, 170]], close: true, col: 'dim', w: 2, at: 0 }, { t: 'line', x1: 110, y1: 320, x2: 560, y2: 170, col: 'gold', w: 6, at: 1 }, T(310, 215, '$50.01\\ \\text{m}$', 1, { al: 'r', col: 'gold', px: 24 }), T(335, 348, '$50\\ \\text{m}$', 1.5, { al: 'c', px: 24 }), { t: 'line', x1: 560, y1: 170, x2: 560, y2: 320, col: 'rose', w: 4, at: 0 }, T(578, 250, '$h$', 0, { col: 'rose', px: 28 }), T(650, 145, 'height drawn far too big', 0, { px: 17, col: 'dim' }),
            T(110, 420, '$h^2 = 50.01^2 - 50^2$', 2, { px: 26 }), T(425, 420, '$= (0.01)(100.01)$', 3, { px: 26 }), T(715, 420, '$= 1.0$', 3.6, { px: 26 }), T(700, 270, '$h = 1\\ \\text{m}$', 4, { px: 36, col: 'green' }) ] },
        { k: 'tip', oly: true, h: 'Never subtract two nearly equal numbers', p: '$\\sqrt{D^2+y^2}-D\\approx\\dfrac{y^2}{2D}$. Change the form first, then put numbers in. All of two-slit interference grows out of this line.',
          n: "The lesson hiding in that rail is one you'll use up to the last round. When two big numbers nearly cancel, don't subtract them. Change the form first. The extra length of a slanting path is y squared over two D, and that one line gives you the whole of two-slit interference." },
        { k: 'xq', ctx: 'In the style of Round 0. Light of wavelength $310\\ \\text{nm}$ falls on a metal whose threshold wavelength is $496\\ \\text{nm}$. Use $hc/e = 1240\\ \\text{eV nm}$, $e = 1.6\\times10^{-19}\\ \\text{C}$, $m_e = 9\\times10^{-31}\\ \\text{kg}$. No calculator.',
          ctxn: 'In the style of Round Zero, with every tool from today. Light of three hundred and ten nanometres falls on a metal. Its threshold wavelength is four hundred and ninety six nanometres. Take h c over e as one thousand two hundred and forty electronvolt nanometres, and the electron mass as nine times ten to the minus thirty one kilograms. Find the greatest energy of an electron, and then its speed.',
          fig: [ { t: 'art', x: 850, y: 190, paths: [{ d: 'M0 0H70V230H0Z', fill: 'dim', col: 'ink' }] }, { t: 'text', x: 885, y: 440, s: 'metal', al: 'c', px: 18 }, { t: 'circle', x: `${min(`610+120*${loop(4)}`, '843')}`, y: `${min(`185+62*${loop(4)}`, '305')}`, r: `4*(1+sign(1.94-${loop(4)}))`, col: 'violet', fill: 'violet', at: 0 }, { t: 'charge', x: `843-130*(abs(${loop(4)}-1.94)+${loop(4)}-1.94)/2`, y: `305+45*(abs(${loop(4)}-1.94)+${loop(4)}-1.94)/2`, q: -1, r: 11, at: 0 }, { t: 'text', x: 592, y: 240, s: 'photon', col: 'violet', px: 18 }, { t: 'text', x: 625, y: 425, s: 'electron', col: 'blue', px: 18 } ],
          parts: [
            { q: 'Find the greatest kinetic energy of an electron, in eV.', qn: 'First, the greatest kinetic energy, in electronvolts.', m: 3, a: ['M1 Photon: $1240/310 = 4.0\\ \\text{eV}$', 'M1 Work function: $1240/496 = 2.5\\ \\text{eV}$', 'A1 $E_{max} = 4.0 - 2.5 = 1.5\\ \\text{eV}$'],
              an: "The photon brings one thousand two hundred and forty over three hundred and ten, which is four. The metal keeps one thousand two hundred and forty over four hundred and ninety six, which is two and a half. That leaves one point five electronvolts." },
            { q: 'Estimate its speed.', qn: 'And then estimate its speed.', m: 3, a: ['M1 $E = 1.5\\times1.6\\times10^{-19} = 2.4\\times10^{-19}\\ \\text{J}$', 'M1 $v^2 = \\dfrac{2E}{m} = \\dfrac{4.8\\times10^{-19}}{9\\times10^{-31}} = 53\\times10^{10}$', 'A1 $v\\approx7.3\\times10^{5}\\ \\text{m s}^{-1}$'],
              w: '$7^2 = 49$ and $8^2 = 64$, so $\\sqrt{53}$ is just above 7.', an: "In joules, that's two point four times ten to the minus nineteen. Twice that, over nine times ten to the minus thirty one, is fifty three times ten to the ten, with the power made even. The root of fifty three is a bit over seven. So about seven point three times ten to the five metres per second." } ] },
        { k: 'sum', p: ['$g$ and $\\pi^2$ are 10; a stone falls $5t^2$', 'Figures apart from tens; cancel first, multiply last', 'Roots: even power, then between two squares', 'Small changes: $(1+x)^n\\approx1+nx$', '$\\sin\\theta\\approx\\theta$ in radians; $2^{10}\\approx10^3$'],
          n: "So, here's your kit. Pi squared and g are ten. Keep figures and tens apart, and cancel before you multiply. Trap a root between two squares. Powers multiply a small change, and roots halve it. Tiny angles are their own sines, and ten halvings make a thousandth. Put the calculator in a drawer for a week. You'll be slower for two days, and then you won't be." },
      ] },
    ],
  });
})();
