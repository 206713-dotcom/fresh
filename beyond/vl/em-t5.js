// Electricity and Magnetism, topic 5. Working the field out, and reading it from far away. Video lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: voltage gold, electric field lime, high voltage and plus rose, low voltage and minus blue, magnetic things violet.
(function () {
  const PI = Math.PI, f3 = v => (+v).toFixed(4);
  // moving curves: short lines whose ends are expressions in t
  const curve = (x0, x1, n, y, o) => Array.from({ length: n }, (_, i) => { const a = x0 + (x1 - x0) * i / n, b = x0 + (x1 - x0) * (i + 1) / n; return Object.assign({ t: 'line', x1: a, x2: b, y1: y(a), y2: y(b), dur: 0.5 }, o); });
  const upright = (y0, y1, n, x, o) => Array.from({ length: n }, (_, i) => { const a = y0 + (y1 - y0) * i / n, b = y0 + (y1 - y0) * (i + 1) / n; return Object.assign({ t: 'line', y1: a, y2: b, x1: x(a), x2: x(b), dur: 0.5 }, o); });

  // the oven door: a 3 mm mesh at x = 430, holes every 34 px; the cooking wave behind it, and light
  const mesh = Array.from({ length: 12 }, (_, i) => ({ t: 'line', x1: 430, y1: 112 + i * 34, x2: 430, y2: 130 + i * 34, col: 'ink', w: 9, at: 0 }));

  // relaxation in a square tube: a 7 by 7 grid, lid at 100, other walls at 0
  const relax = n => { let g = Array.from({ length: 7 }, (_, r) => Array.from({ length: 7 }, () => r === 0 ? 100 : 0)); for (let k = 0; k < n; k++) g = g.map((row, r) => row.map((v, c) => r && c && r < 6 && c < 6 ? (g[r - 1][c] + g[r + 1][c] + g[r][c - 1] + g[r][c + 1]) / 4 : v)); return g; };
  const sheet = (n, o) => { const g = relax(n).map(r => r.map(Math.round)); return Object.assign({ t: 'cells', x: 80, y: 106, cell: 54, px: 19, rows: g, cols: g.map(r => r.map(v => v >= 50 ? 'rose' : v >= 20 ? 'gold' : null)), dur: 0.8 }, o); };

  // the voltage across a channel at depth d (in widths): the sum over odd n, sliding down with time
  const DEP = '(0.02+0.98*((t+15-abs(t-15))/30)^2.5)';
  const across = x => { const u = (x - 540) / 330; return '440-280*(' + [1, 3, 5, 7, 9, 11, 13].map(n => `${f3(4 / (n * PI) * Math.sin(n * PI * u))}*exp(-${f3(n * PI)}*${DEP})`).join('+').replace(/\+-/g, '-') + ')'; };

  // field lines round a metal ball (radius 75 px) in a uniform field pointing up, from the exact solution
  const BX = 320, BY = 312, BR = 75;
  const lineFrom = x0 => { let x = x0, y = 198; const out = [[BX + x, BY + y]]; for (let i = 0; i < 500; i++) { const r = Math.hypot(x, y), c = -y / r, s = x / r, k = (BR / r) ** 3, Er = (1 + 2 * k) * c, Et = -(1 - k) * s; let ex = Er * s + Et * c, ey = -(Er * c - Et * s); const m = Math.hypot(ex, ey); x += 2 * ex / m; y += 2 * ey / m; if (Math.hypot(x, y) < BR || y < -198) break; if (i % 3 === 0) out.push([BX + x, BY + y]); } return out; };
  const flipY = P => P.map(([x, y]) => [x, 2 * BY - y]).reverse();
  const ballLines = [-200, -165, -130, -95, -60, -22, 22, 60, 95, 130, 165, 200].flatMap(x => { const P = lineFrom(x), end = P[P.length - 1]; return end[1] > BY ? [P, flipY(P)] : [P]; });

  // the Earth's dipole lines, r = L sin² θ about an axis tilted by 10 degrees
  const EX = 262, EY = 318, ER = 78, TL = 10 * PI / 180;
  const dip = (L, side) => { const out = []; for (let i = 0; i <= 90; i++) { const th = PI * i / 90, r = L * Math.sin(th) ** 2; if (r < ER) continue; const a = side * th + TL; out.push([EX + r * Math.sin(a), EY - r * Math.cos(a)]); } return out; };

  // a current loop that is no particular shape
  const blob = Array.from({ length: 48 }, (_, i) => { const a = i / 48 * 2 * PI, r = 88 + 16 * Math.sin(3 * a) + 10 * Math.cos(2 * a); return [710 + 1.15 * r * Math.cos(a), 285 - r * Math.sin(a)]; });

  // electrons on either side of a coil
  const TT = '(t-5*floor(t/5))';
  const way = s => ({ t: 'mover', x: `110+130*${TT}`, y: `310-${s}*115*exp(-((${TT}-2.55)/1.05)^2)`, q: -1, r: 10, at: 2 });

  BVL.add('em-t5', {
    title: 'Working the field out, and reading it from far away',
    intro: 'In empty space every voltage is the average of its neighbours. From that one sentence come the safe door of a microwave oven, a proof that guessing is allowed, and the reason a planet full of churning iron looks like one small magnet from far away.',
    chapters: [
      { t: 'The holes do it', sub: 'A mesh that lets light out and keeps dinner in', s: [
        { k: 'draw', h: 'Looking at your dinner',
          n: "Look through the door of a running microwave oven. You can see your dinner, so light gets out through the holes in the mesh. The waves that do the cooking don't. Five millimetres past the metal, they're thirty five thousand times weaker. And nothing there absorbs them. The holes do it. To see why, we need an equation with nothing in it.",
          items: [
            ...mesh, { t: 'text', x: 430, y: 520, s: 'mesh: a hole every $3\\,\\text{mm}$', al: 'c', px: 18, at: 1 },
            { t: 'text', x: 70, y: 130, s: 'inside the oven', col: 'dim', px: 18, at: 0 }, { t: 'text', x: 890, y: 130, s: 'you', col: 'dim', px: 18, al: 'r', at: 0 },
            ...curve(80, 870, 158, x => `203-9*sin(${f3(2 * PI / 36 * x)}-5*t)`, { col: 'lime', w: 2.4, at: 1 }), { t: 'text', x: 640, y: 168, s: 'light gets out', col: 'lime', al: 'c', at: 1 },
            ...curve(80, 430, 50, x => `355-85*cos(${f3(2 * PI / 640 * (430 - x))})*cos(3*t)`, { col: 'gold', w: 4, at: 2 }),
            ...curve(430, 620, 50, x => `355-${f3(85 * Math.exp(-(x - 430) / 26))}*cos(3*t)`, { col: 'gold', w: 4, at: 2 }), { t: 'line', x1: 620, y1: 355, x2: 870, y2: 355, col: 'gold', w: 4, at: 2 },
            { t: 'text', x: 90, y: 478, s: 'cooking wave, $12\\,\\text{cm}$ long', col: 'gold', px: 18, at: 2 },
            { t: 'text', x: 680, y: 318, s: 'after $5\\,\\text{mm}$: $\\div\\,35\\,000$', col: 'rose', al: 'c', at: 3 } ] },
        { k: 'pts', h: 'What you will be able to do',
          p: ['Get a voltage with no integral at all', 'Say how fast a screen or a mesh kills a field', 'Find the field on a metal ball by guessing, and prove the guess', 'Read charges and magnets from far away'], at: [0, 0.5, 1, 2],
          n: "You'll get voltages without a single integral, and say how fast a mesh kills a field. You'll guess the field on a metal ball, and prove the guess. Then we'll step back, and see what's left of it all from far away." },
      ] },

      { t: 'The average of its neighbours', sub: "Laplace's equation, in plain words", s: [
        { k: 'draw', h: 'Let the numbers settle',
          n: "Here's a square metal tube, cut across. The lid is held at a hundred volts, the other three walls at zero. What's the voltage inside, where there's no charge at all? Start with zeros. Now replace each number by the average of its four neighbours. And again. The hundred soaks in from the top. Keep going, and in the end nothing changes any more. Every point is the average of the points around it. And that is Laplace's equation.",
          items: [
            sheet(0, { at: 0, until: 4 }), sheet(1, { at: 4, until: 5 }), sheet(2, { at: 5, until: 6 }), sheet(5, { at: 6, until: 7 }), sheet(300, { at: 7 }),
            { t: 'text', x: 269, y: 502, s: 'walls at $0$, lid at $100\\,\\text{V}$', al: 'c', col: 'dim', px: 17, at: 1 },
            { t: 'text', x: 510, y: 135, s: 'all zeros', col: 'gold', at: 3, until: 4 }, { t: 'text', x: 510, y: 135, s: 'sweep 1', col: 'gold', at: 4, until: 5 }, { t: 'text', x: 510, y: 135, s: 'sweep 2', col: 'gold', at: 5, until: 6 }, { t: 'text', x: 510, y: 135, s: 'sweep 5', col: 'gold', at: 6, until: 7 }, { t: 'text', x: 510, y: 135, s: 'settled', col: 'gold', at: 7 },
            { t: 'circle', x: 705, y: 290, r: 32, col: 'gold', w: 3.4, at: 4 }, ...[['V_1', 0, -105], ['V_2', 120, 0], ['V_3', 0, 105], ['V_4', -120, 0]].flatMap(([s, dx, dy]) => { const L = Math.hypot(dx, dy); return [{ t: 'circle', x: 705 + dx, y: 290 + dy, r: 26, col: 'blue', w: 2.6, at: 4 }, { t: 'text', x: 705 + dx, y: 290 + dy, s: `$${s}$`, al: 'c', at: 4 }, { t: 'arrow', x1: 705 + dx - dx / L * 30, y1: 290 + dy - dy / L * 30, x2: 705 + dx / L * 36, y2: 290 + dy / L * 36, col: 'dim', w: 2.4, at: 4 }]; }),
            { t: 'text', x: 705, y: 290, s: '$V$', al: 'c', col: 'gold', at: 4 },
            { t: 'text', x: 705, y: 472, s: '$V=\\dfrac{V_1+V_2+V_3+V_4}{4}$', al: 'c', col: 'gold', px: 22, at: 8 } ] },
        { k: 'eq', h: 'The equation with nothing in it',
          lines: ['\\nabla\\cdot\\vec E=0,\\qquad \\vec E=-\\nabla V', '\\nabla^2V=\\frac{\\partial^2V}{\\partial x^2}+\\frac{\\partial^2V}{\\partial y^2}+\\frac{\\partial^2V}{\\partial z^2}=0'], box: 1, at: [0, 1], note: 'If $V$ curves upwards one way, it must curve downwards another way.',
          n: "With no charge about, as much field leaves any little box as enters it. Write the field as the slope of V, and the three curvatures must add to zero. So if V bends up in one direction, it has to bend down in another." },
        { k: 'calc', h: 'The middle of the tube, with no integral', q: 'A long square tube has its lid at $100\\,\\text{V}$, its left wall at $40\\,\\text{V}$ and the other two walls at $0$. What is the voltage on the middle line?',
          qn: 'A long square tube has its lid at a hundred volts, its left wall at forty, and the other two at zero. What is the voltage in the middle?',
          fig: [
            { t: 'line', x1: 640, y1: 150, x2: 860, y2: 150, col: 'rose', w: 8 }, { t: 'line', x1: 640, y1: 158, x2: 640, y2: 370, col: 'gold', w: 8 }, { t: 'line', x1: 860, y1: 158, x2: 860, y2: 370, col: 'blue', w: 8 }, { t: 'line', x1: 640, y1: 370, x2: 860, y2: 370, col: 'blue', w: 8 },
            { t: 'text', x: 750, y: 122, s: '$100\\,\\text{V}$', col: 'rose', al: 'c' }, { t: 'text', x: 625, y: 260, s: '$40$', col: 'gold', al: 'r' }, { t: 'text', x: 878, y: 260, s: '$0$', col: 'blue' }, { t: 'text', x: 750, y: 398, s: '$0$', col: 'blue', al: 'c' },
            { t: 'circle', x: 750, y: 260, r: 6, col: 'ink', fill: 'ink' }, { t: 'text', x: 750, y: 292, s: '$35\\,\\text{V}$', col: 'lime', al: 'c', step: 3 } ],
          steps: [
            { s: 'Only the lid at $100\\,\\text{V}$: call the middle $c$', why: 'one unknown number', n: 'First put only the lid at a hundred, and call the middle c.' },
            { s: 'Turn the tube three times and add all four: every wall at $100\\,\\text{V}$', why: 'the equation is linear, so solutions add', n: 'Now turn the tube by a quarter, three times, and add the four pictures. Every wall is then at a hundred volts.' },
            { s: 'Then it is $100\\,\\text{V}$ everywhere: $4c=100$, $c=25\\,\\text{V}$', why: 'an average of hundreds is a hundred', n: 'With every wall at a hundred, the inside is a hundred everywhere. So four c is a hundred, and c is twenty five.' },
            { s: 'Each wall gives a quarter: $\\dfrac{100+40+0+0}{4}=35\\,\\text{V}$', why: 'add the lid alone and the left wall alone', n: "So each wall hands the middle a quarter of its voltage. A quarter of a hundred, plus a quarter of forty: thirty five volts." } ] },
        { k: 'draw', h: 'No peaks, no pits, only saddles',
          n: "A point can't be higher than all its neighbours if it's their average. So in empty space, the voltage has no peak and no pit. Only saddles. Now try to hold an ion still, using fixed charges. Along one line it sits in a valley, and rocks to and fro. Along the other it's on a hill, and off it goes. Every trap made of fixed charges leaks. That's Earnshaw's theorem. Wolfgang Paul beat it by swapping valley and hill millions of times a second, and won a share of a Nobel Prize.",
          items: [
            { t: 'path', pts: Array.from({ length: 41 }, (_, i) => { const u = -1 + i / 20; return [250 + 180 * u, 400 - 190 * u * u]; }), col: 'gold', w: 4, at: 2 },
            { t: 'path', pts: Array.from({ length: 41 }, (_, i) => { const u = -1 + i / 20; return [700 + 180 * u, 230 + 190 * u * u]; }), col: 'gold', w: 4, at: 2 },
            { t: 'text', x: 250, y: 462, s: 'along $x$: a valley', al: 'c', at: 4 }, { t: 'text', x: 700, y: 462, s: 'along $y$: a hill', al: 'c', at: 5 },
            { t: 'text', x: 475, y: 150, s: 'the energy of one ion, at one point', al: 'c', col: 'dim', px: 18, at: 3 },
            { t: 'mover', x: '250+110*cos(2.2*t)', y: '388-71*cos(2.2*t)^2', q: 1, r: 12, at: 4 },
            { t: 'mover', x: '700+3*exp(0.85*(t-5*floor(t/5)))', y: '218+190*(3*exp(0.85*(t-5*floor(t/5)))/180)^2', q: 1, r: 12, at: 5 },
            { t: 'text', x: 475, y: 512, s: 'curving up one way means curving down another', al: 'c', col: 'lime', px: 18, at: 6 } ] },
        { k: 'q', q: 'In an empty trap, $V$ curves upwards by $6$ units along $x$ and by $2$ units along $y$. Along $z$ it must curve',
          qn: 'In an empty trap, V curves up by six units along x, and up by two along y. How does it curve along z?',
          o: ['up by $4$', 'not at all', 'down by $4$', 'down by $8$'], c: 3, a: 'Down by $8$',
          w: ['The three curvatures add to zero: $6+2+(-8)=0$', 'C takes the average of the two, as if $z$ had to balance one of them', 'A would make it a real pit, which is forbidden'],
          an: "Down by eight. The three must add to zero, and six plus two needs minus eight. Down by four is the average of the two, which balances nothing. And up by anything would make a true pit, which empty space doesn't allow." },
        { k: 'eq', h: 'Why a guess can be a proof',
          lines: ['W=V_1-V_2', 'W=0\\;\\text{ on every wall}', '\\nabla^2W=0\\;\\Rightarrow\\;\\text{no peak, no pit inside}', 'W=0\\;\\text{ everywhere, so }\\;V_1=V_2'], box: 3, at: [1, 2, 3, 4],
          n: "And now the best part. Suppose two answers both fit the same walls. Take the difference, W. On every wall it's zero. Inside it obeys the same equation, so it has no peak and no pit. Then it can only be zero everywhere, and the two answers are one. So if you guess something and it fits, it's the answer." },
        { k: 'q', q: 'An empty box has walls held at various voltages, from $20\\,\\text{V}$ to $80\\,\\text{V}$. The voltage at some point inside',
          qn: 'An empty box has walls held at various voltages, from twenty to eighty volts. What can you say about a point inside?',
          o: ['may rise above $80\\,\\text{V}$ near the middle', 'must be exactly $50\\,\\text{V}$ in the middle', 'lies between $20\\,\\text{V}$ and $80\\,\\text{V}$', 'is zero, since there is no charge there'], c: 2, a: 'Between $20\\,\\text{V}$ and $80\\,\\text{V}$',
          w: ['No peak and no pit inside, so the extremes are on the walls', 'B averages the two numbers, not the walls: it depends how much wall is at which voltage', 'D: no charge means no peak. It does not mean no voltage'],
          an: "Between twenty and eighty. With no peaks or pits inside, the extremes sit on the walls. Fifty is tempting, but it depends how much of the wall is at each voltage. And no charge doesn't mean no voltage." },
      ] },

      { t: 'Detail dies first', sub: 'How deep a field gets', s: [
        { k: 'draw', h: 'Walking down a channel',
          n: "Take a deep channel. Its sides are earthed, and its lid is at V nought. Slide a line down from the lid, and plot the voltage along it. At the top it's a box, flat with sharp corners. A little lower, the corners have gone. Lower still it's one smooth hump. And a full width down, five and a half per cent is left. Look at the order. The sharp detail went first, and the broad shape last.",
          items: [
            { t: 'line', x1: 100, y1: 140, x2: 380, y2: 140, col: 'rose', w: 8, at: 1 }, { t: 'line', x1: 92, y1: 150, x2: 92, y2: 490, col: 'blue', w: 7, at: 1 }, { t: 'line', x1: 388, y1: 150, x2: 388, y2: 490, col: 'blue', w: 7, at: 1 },
            { t: 'text', x: 240, y: 115, s: '$V_0$', col: 'rose', al: 'c', at: 1 }, { t: 'text', x: 76, y: 330, s: '$0$', col: 'blue', al: 'r', at: 1 }, { t: 'text', x: 404, y: 330, s: '$0$', col: 'blue', at: 1 },
            { t: 'line', x1: 100, y1: `146+280*${DEP}`, x2: 380, y2: `146+280*${DEP}`, col: 'gold', w: 4, at: 2 },
            { t: 'brace', x1: 240, y1: 146, x2: 240, y2: 426, at: 6 }, { t: 'text', x: 254, y: 250, s: 'width $a$', px: 18, at: 6 },
            { t: 'graph', x: 540, y: 150, w: 330, h: 290, xr: [0, 1], yr: [0, 1.036], fns: [], yt: [[1, 'V₀']], at: 2 },
            ...curve(540, 870, 66, across, { col: 'gold', w: 4, at: 2 }),
            { t: 'text', x: 705, y: 468, s: 'across the channel', col: 'dim', al: 'c', px: 17, at: 2 }, { t: 'text', x: 560, y: 124, s: 'voltage on the line', col: 'dim', px: 17, at: 2 },
            { t: 'text', x: 850, y: 400, s: '$5.5\\%$ left', col: 'rose', al: 'r', at: 6 } ] },
        { k: 'eq', h: 'Every ripple has its own depth',
          lines: ['V=X(x)\\,Y(y)\\;\\Rightarrow\\;\\frac{X\'\'}{X}=-\\frac{Y\'\'}{Y}=-k^2', 'X=\\sin\\frac{n\\pi x}{a},\\qquad Y=e^{-n\\pi y/a}', 'V=\\sum_{n\\text{ odd}}\\frac{4V_0}{n\\pi}\\,\\sin\\frac{n\\pi x}{a}\\;e^{-n\\pi y/a}'], box: 2, at: [0, 1, 4], note: 'After one width: $n=1$ keeps $e^{-\\pi}=4.3\\%$, $n=3$ keeps $0.008\\%$.',
          n: "Why? Try V as a function of x times a function of y. If it waves across, it must die away downwards, at a matching rate. The third ripple is three times finer, so it dies three times faster in the exponent. A sharp corner is made of fine ripples. So space works like a filter, and it blurs." },
        { k: 'calc', h: 'The oven door', q: 'Behind a mesh with a hole every $s$, the field dies as $e^{-2\\pi z/s}$. With $s=3.0\\,\\text{mm}$, how much weaker is it at $z=5.0\\,\\text{mm}$? And if the holes were $6.0\\,\\text{mm}$ apart?',
          qn: 'Behind a mesh with spacing s, the field dies as e to the minus two pi z over s. The spacing is three millimetres. How much weaker is the field five millimetres behind it? And with a spacing of six millimetres?',
          fig: [
            { t: 'graph', x: 630, y: 140, w: 260, h: 230, xr: [0, 5.6], yr: [0, 5.2], fns: [{ f: '0.9096*x', col: 'gold' }, { f: '0.4548*x', col: 'rose' }], xt: [[1, '1'], [2, '2'], [3, '3'], [4, '4'], [5, '5']], yt: [[1, '10'], [2, '100'], [3, '1000'], [4, '10⁴'], [5, '10⁵']], guides: [{ x: 5, y1: 4.548 }], grid: 1, step: 1 },
            ...Array.from({ length: 6 }, (_, i) => ({ t: 'line', x1: 640 + i * 44, y1: 496, x2: 664 + i * 44, y2: 496, col: 'ink', w: 9 })), { t: 'brace', x1: 718, y1: 472, x2: 762, y2: 472, col: 'gold' }, { t: 'text', x: 740, y: 452, s: '$s$', col: 'gold', al: 'c' },
            { t: 'text', x: 600, y: 110, s: 'times weaker', col: 'dim', px: 17, step: 1 }, { t: 'text', x: 890, y: 408, s: 'mm behind the mesh', col: 'dim', px: 17, al: 'r', step: 1 },
            { t: 'text', x: 765, y: 205, s: '$3\\,\\text{mm}$', col: 'gold', al: 'r', step: 1 }, { t: 'text', x: 852, y: 318, s: '$6\\,\\text{mm}$', col: 'rose', al: 'r', step: 2 } ],
          steps: [
            { s: 'Holes $\\ll12\\,\\text{cm}$: near them, Laplace holds', why: 'no time for a wave to form across so small a gap', n: "The holes are tiny next to twelve centimetres, so close to them the field obeys Laplace's equation." },
            { s: '$\\dfrac{2\\pi z}{s}=\\dfrac{2\\pi(5.0)}{3.0}=10.5$, so $e^{10.5}\\approx35\\,000$', why: 'the slowest ripple fits once into each spacing', n: 'Two pi times five over three is ten and a half, and e to that is about thirty five thousand. There is the number from the start.' },
            { s: '$s=6.0\\,\\text{mm}$: exponent $5.24$, only $188$ times', why: 'the exponent halves, so you take the square root', n: 'Double the spacing and the exponent halves. But halving an exponent means a square root. From thirty five thousand, you fall to a hundred and eighty eight.' } ] },
        { k: 'q', q: 'The same holes stop the microwaves but not the light. Why?',
          o: ['Light carries more energy, so it pushes through', 'Light is far shorter than the holes, so it simply travels through them', 'The metal is transparent to light', 'Light dies as well, but our eyes are very sensitive'], c: 1, a: 'Light waves are far shorter than the holes',
          w: ['Light is half a micrometre long: a $3\\,\\text{mm}$ hole is a wide-open window', 'The decay needs holes much smaller than the wave', 'A: gamma rays apart, energy per photon is not what decides it. Size against size does', 'C: then you could see through the metal between the holes too'],
          an: "Light is half a micrometre long. To it, a three millimetre hole is a barn door. The rapid decay only works when the holes are much smaller than the wave. It isn't about energy. It's size against size." },
      ] },

      { t: 'A ball, and a knife', sub: 'Guess, check, done', s: [
        { k: 'draw', h: 'A metal ball in a field',
          n: "Let's use our licence to guess. An uncharged metal ball sits in a uniform field. Its electrons shift until the whole surface is at one voltage. That leaves plus on top, and minus below. Seen from outside, that looks like a dipole. So guess: the old field, plus one dipole. Field lines bend in to meet the surface at right angles. And at the two poles, the field is three times what it was.",
          items: [
            ...ballLines.map(pts => ({ t: 'path', pts, col: 'lime', w: 2.2, at: 5, dur: 2 })), ...[-200, -165, -130, -95, -60, -22, 22, 60, 95, 130, 165, 200].map(x => ({ t: 'arrow', x1: BX + x, y1: 126, x2: BX + x, y2: 107, col: 'lime', w: 2.2, hs: 10, at: 5.5 })),
            ...[-200, -120, -40, 40, 120, 200].map(x => ({ t: 'arrow', x1: BX + x, y1: 508, x2: BX + x, y2: 110, col: 'dim', w: 1.8, at: 1, until: 5 })),
            { t: 'circle', x: BX, y: BY, r: BR, col: 'ink', fill: 'rgb(38,62,54)', w: 3, at: 1 },
            ...[-38, 0, 38].map(x => ({ t: 'text', x: BX + x, y: BY - 46 + Math.abs(x) * 0.45, s: '$+$', col: 'rose', al: 'c', at: 3 })), ...[-38, 0, 38].map(x => ({ t: 'text', x: BX + x, y: BY + 46 - Math.abs(x) * 0.45, s: '$-$', col: 'blue', al: 'c', at: 3 })),
            { t: 'text', x: 575, y: 175, s: '$V=-E_0\\cos\\theta\\left(r-\\dfrac{R^3}{r^2}\\right)$', col: 'gold', px: 20, at: 5 },
            { t: 'text', x: 575, y: 245, s: 'old field $+$ one dipole', col: 'dim', px: 18, at: 5 },
            { t: 'text', x: 575, y: 335, s: '$V=0$ all over the ball', at: 6 },
            { t: 'text', x: 575, y: 410, s: 'at the poles: $E=3E_0$', col: 'lime', px: 24, at: 7 } ] },
        { k: 'eq', h: 'Check the guess',
          lines: ['V(R)=-E_0\\cos\\theta\\left(R-\\frac{R^3}{R^2}\\right)=0', 'E_r=-\\frac{\\partial V}{\\partial r}=E_0\\cos\\theta\\left(1+\\frac{2R^3}{r^3}\\right)', 'E_r(R)=3E_0\\cos\\theta,\\qquad \\sigma=3\\varepsilon_0E_0\\cos\\theta'], box: 2, at: [1, 3, 4],
          n: "Does it fit? Put r equal to R, and V is zero all over the ball. Far away, the dipole fades and the old field is left. So it's right, and it's the only answer. Take the slope, and at the surface one plus two makes three. Notice what has dropped out: the size of the ball." },
        { k: 'q', q: 'Under a thundercloud, the field at the top of a metal ball of radius $10\\,\\text{cm}$ is $36\\,\\text{kV m}^{-1}$. Put a ball of radius $20\\,\\text{cm}$ there instead. The field at its top is',
          qn: 'Under a thundercloud, the field at the top of a metal ball is thirty six kilovolts per metre. Swap it for a ball of twice the radius. What is the field at its top?',
          o: ['$18\\,\\text{kV m}^{-1}$', '$36\\,\\text{kV m}^{-1}$', '$72\\,\\text{kV m}^{-1}$', '$144\\,\\text{kV m}^{-1}$'], c: 1, a: 'Still $3E_0=36\\,\\text{kV m}^{-1}$',
          w: ['$R$ has cancelled: three times the field, for a marble or a house', 'C and D let a bigger ball gather a bigger field', 'A mixes this up with a charged ball, where more radius means a weaker field'],
          an: "Still thirty six. R cancelled, so a marble and a house both get three times the field. C and D let the bigger ball gather more. A is thinking of a charged ball. Shape matters here, not size." },
        { k: 'draw', h: 'What sharp edges do',
          n: "So what shape is dangerous? Count beta, the empty angle around the metal. By a flat wall it's a hundred and eighty degrees, and the field stays finite. Round a square corner it's two hundred and seventy, and the field climbs as one over the cube root of r. Round a knife edge it's the full circle, and it climbs as one over root r. On paper, that's infinite at the edge. In air, you get a spark first. That's why high voltage fittings are fat and round.",
          items: [
            { t: 'path', pts: [[70, 250], [290, 250], [290, 290], [70, 290]], close: true, fill: 'rgba(140,200,255,.3)', col: 'blue', w: 3, at: 2 }, { t: 'angle', x: 180, y: 250, r: 44, a0: 0, a1: PI, col: 'gold', at: 2 }, { t: 'text', x: 180, y: 180, s: '$\\beta=180^\\circ$', al: 'c', col: 'gold', at: 2 }, { t: 'text', x: 180, y: 322, s: '$E$ finite', al: 'c', at: 2 },
            { t: 'path', pts: [[370, 220], [480, 220], [480, 290], [370, 290]], close: true, fill: 'rgba(140,200,255,.3)', col: 'blue', w: 3, at: 3 }, { t: 'angle', x: 480, y: 220, r: 40, a0: -PI / 2, a1: PI, col: 'gold', at: 3 }, { t: 'text', x: 480, y: 150, s: '$\\beta=270^\\circ$', al: 'c', col: 'gold', at: 3 }, { t: 'text', x: 460, y: 322, s: '$E\\propto r^{-1/3}$', al: 'c', at: 3 },
            { t: 'line', x1: 660, y1: 230, x2: 780, y2: 230, col: 'blue', w: 5, at: 4 }, { t: 'angle', x: 780, y: 230, r: 40, a0: -PI * 0.97, a1: PI * 0.97, col: 'gold', at: 4 }, { t: 'text', x: 780, y: 155, s: '$\\beta=360^\\circ$', al: 'c', col: 'gold', at: 4 }, { t: 'text', x: 770, y: 322, s: '$E\\propto r^{-1/2}$', al: 'c', at: 4 },
            ...[[180, 236], [494, 206], [798, 230]].map(([x, y], i) => ({ t: 'circle', x, y, r: i ? `${3 + 2 * i}+${2 * i}*sin(5*t)` : 4, col: 'rose', fill: 'rose', w: 1, at: 5 })),
            { t: 'text', x: 480, y: 415, s: '$V\\propto r^{\\pi/\\beta},\\qquad E\\propto r^{\\pi/\\beta-1}$', al: 'c', col: 'gold', px: 25, at: 1 },
            { t: 'text', x: 480, y: 485, s: 'sharper metal, larger $\\beta$, stronger field', al: 'c', col: 'rose', px: 18, at: 6 } ] },
        { k: 'tip', h: 'Write the magic sentence',
          p: '"It obeys $\\nabla^2V=0$ where there is no charge, and it has the right value on every boundary. By uniqueness it is the solution." Leave it out and a right guess is only a guess.',
          n: "When you guess in an exam, say why you're allowed to. It obeys Laplace's equation, it fits every boundary, so by uniqueness it's the solution. Without that sentence, a right guess is only a guess." },
      ] },

      { t: 'From far away', sub: 'You see the first thing that does not cancel', s: [
        { k: 'draw', h: 'Three lumps of charge',
          n: "Now walk away from a lump of charge. From a single charge, the voltage falls as one over r. Put a minus beside the plus, and from far off they nearly cancel. What survives falls as one over r squared. Now set two such pairs back to back, and even the pairs cancel. One over r cubed is left. So from far away, you see the first thing that isn't zero. All the finer detail has faded long before.",
          items: [
            { t: 'charge', x: 130, y: 165, q: 1, r: 16, at: 1 }, { t: 'text', x: 210, y: 165, s: 'charge: $\\dfrac1r$', col: 'gold', at: 1 },
            { t: 'charge', x: 130, y: 270, q: 1, r: 16, at: 2 }, { t: 'charge', x: 130, y: 308, q: -1, r: 16, at: 2 }, { t: 'text', x: 210, y: 290, s: 'dipole: $\\dfrac1{r^2}$', col: 'rose', at: 3 },
            { t: 'charge', x: 130, y: 390, q: 1, r: 16, at: 4 }, { t: 'charge', x: 113, y: 426, q: -1, r: 16, at: 4 }, { t: 'charge', x: 147, y: 426, q: -1, r: 16, at: 4 }, { t: 'charge', x: 130, y: 462, q: 1, r: 16, at: 4 }, { t: 'text', x: 210, y: 428, s: 'quadrupole: $\\dfrac1{r^3}$', col: 'blue', at: 5 },
            { t: 'graph', x: 520, y: 150, w: 360, h: 300, xr: [0, 5], yr: [0, 1.05], fns: [], xt: [[1, '1'], [2, '2'], [3, '3'], [4, '4']], at: 1 },
            { t: 'graph', x: 520, y: 150, w: 360, h: 300, xr: [0, 5], yr: [0, 1.05], fns: [{ f: '1/x', a: 1, b: 5, col: 'gold' }], at: 1 }, { t: 'graph', x: 520, y: 150, w: 360, h: 300, xr: [0, 5], yr: [0, 1.05], fns: [{ f: '1/x^2', a: 1, b: 5, col: 'rose' }], at: 3 }, { t: 'graph', x: 520, y: 150, w: 360, h: 300, xr: [0, 5], yr: [0, 1.05], fns: [{ f: '1/x^3', a: 1, b: 5, col: 'blue' }], at: 5 },
            ...[[1, 'gold'], [2, 'rose'], [3, 'blue']].map(([n, col]) => ({ t: 'mover', x: '592+125*(1-cos(0.5*t))', y: `450-285.71/(1+1.7361*(1-cos(0.5*t)))^${n}`, r: 7, col, at: 6 })),
            { t: 'text', x: 875, y: 490, s: 'distance, in sizes of the lump', col: 'dim', px: 17, al: 'r', at: 1 }, { t: 'text', x: 536, y: 124, s: 'voltage', col: 'dim', px: 17, at: 1 } ] },
        { k: 'calc', h: 'A thing with no charge and no dipole', q: 'Charges $+q$, $-2q$, $+q$ sit in a row, a distance $a$ apart. Find the voltage on their line at $r=10a$ from the middle, in units of $\\dfrac{q}{4\\pi\\varepsilon_0a}$. What happens to it at $20a$?',
          qn: 'Charges of plus q, minus two q and plus q sit in a row, a apart. Find the voltage on their line, ten a from the middle. What happens to it at twenty a?',
          fig: [
            { t: 'line', x1: 600, y1: 250, x2: 910, y2: 250, col: 'dim', w: 1.8, dash: [6, 6] }, { t: 'charge', x: 620, y: 250, q: 1, r: 15 }, { t: 'charge', x: 665, y: 250, q: -1, r: 21 }, { t: 'charge', x: 710, y: 250, q: 1, r: 15 },
            { t: 'text', x: 620, y: 212, s: '$+q$', al: 'c', col: 'rose', px: 18 }, { t: 'text', x: 665, y: 205, s: '$-2q$', al: 'c', col: 'blue', px: 18 }, { t: 'text', x: 712, y: 212, s: '$+q$', al: 'c', col: 'rose', px: 18 },
            { t: 'circle', x: 895, y: 250, r: 6, col: 'gold', fill: 'gold' }, { t: 'brace', x1: 665, y1: 300, x2: 895, y2: 300 }, { t: 'text', x: 780, y: 326, s: '$r=10a$', al: 'c', col: 'gold' } ],
          steps: [
            { s: 'Charge: $q-2q+q=0$. Dipole: $qa-qa=0$', why: 'so the first two terms are missing', n: 'The charges add to nothing. The two ends pull the dipole opposite ways, so that is nothing too.' },
            { s: '$\\dfrac19+\\dfrac1{11}-\\dfrac2{10}=0.00202$', why: 'add the three voltages, one by one', n: 'Add the three voltages exactly: a ninth, plus an eleventh, minus two tenths. Nought point nought nought two nought two.' },
            { s: 'Quadrupole: $\\dfrac{2a^3}{r^3}=0.00200$, one per cent off', why: '$V=\\dfrac{qa^2}{4\\pi\\varepsilon_0}\\dfrac{3\\cos^2\\theta-1}{r^3}$ on the axis', n: 'The quadrupole formula gives nought point nought nought two, one per cent off. So ten sizes away already counts as far.' },
            { s: 'At $20a$: $2^3=8$ times weaker', why: 'one over $r$ cubed', n: 'Double the distance, and it drops by two cubed, eight times.' } ] },
        { k: 'tip', warn: true, h: 'A dipole moment needs an address', wrong: 'The dipole moment of an ion is the same wherever you put the origin.',
          p: 'Move the origin by $\\vec d$ and $\\vec p\\to\\vec p-Q\\vec d$. Only the first moment that is not zero is safe. Neutral thing: $\\vec p$ is safe. Ion: say where your origin is.', strikeAt: 1,
          n: "People quote the dipole moment of an ion as if it were one fixed number. It isn't. Shift the origin by d, and p changes by minus Q d. Only the first moment that isn't zero is safe. So with a net charge, say where your origin is." },
        { k: 'q', q: 'On the axis of a neutral molecule, $1\\,\\text{nm}$ away, the voltage is $8\\,\\text{mV}$. The molecule has a dipole moment. At $2\\,\\text{nm}$ it is about',
          qn: 'One nanometre from a neutral molecule with a dipole moment, the voltage is eight millivolts. What is it at two nanometres, along the same line?',
          o: ['$4\\,\\text{mV}$', '$2\\,\\text{mV}$', '$1\\,\\text{mV}$', '$8\\,\\text{mV}$'], c: 1, a: '$V\\propto\\dfrac1{r^2}$, so $\\dfrac84=2\\,\\text{mV}$',
          w: ['Neutral, so the charge term is gone; the dipole term goes as $1/r^2$', 'A is for a net charge', "C is the dipole's field, $1/r^3$, not its voltage"],
          an: "Two millivolts. It's neutral, so the dipole comes first, and its voltage goes as one over r squared. A would need a net charge. C uses one over r cubed, which is the dipole's field, not its voltage." },
      ] },

      { t: 'Magnets have no single pole', sub: 'The Earth, a coil, and a detector in California', s: [
        { k: 'draw', h: 'A planet as one small magnet',
          n: "Deep in the Earth, thousands of kilometres of liquid iron churn about. Yet from outside, nine tenths of the field is one dipole. One number, one direction. But where's the simpler term, a single magnetic pole? It's missing, and here's why. A steady current always comes back to where it started. For every bit that flows right, another bit flows left. Add it all up, and you get nothing. So for magnets, the list starts at the dipole.",
          items: [
            ...[122, 160, 215].flatMap(L => [1, -1].map(s => ({ t: 'path', pts: dip(L, s), col: 'violet', w: 2.4, at: 1, dur: 2 }))),
            { t: 'circle', x: EX, y: EY, r: ER, col: 'blue', fill: 'rgb(22,48,60)', w: 3, at: 0 }, { t: 'circle', x: EX, y: EY, r: 43, col: 'gold', fill: 'rgba(232,150,80,.35)', w: 2, at: 0 },
            ...[[EX - 14, EY - 12, 14, 1], [EX + 16, EY + 6, 16, -1], [EX - 12, EY + 18, 11, 1]].map(([x, y, r, s]) => ({ t: 'mover', x: `${x}+${r}*cos(${2 * s}*t)`, y: `${y}+${r}*sin(${2 * s}*t)`, r: 4, trail: 1.6, col: 'gold2', at: 0 })),
            { t: 'arrow', x1: EX + 150 * Math.sin(TL), y1: EY - 150 * Math.cos(TL), x2: EX - 150 * Math.sin(TL), y2: EY + 150 * Math.cos(TL), col: 'violet', w: 1.8, dash: [5, 5], at: 2 },
            { t: 'text', x: EX, y: 496, s: '$m=7.7\\times10^{22}\\,\\text{A m}^2$', al: 'c', col: 'violet', at: 2 },
            { t: 'path', pts: blob, close: true, col: 'gold', w: 3, at: 5 }, { t: 'flow', pts: blob, close: true, speed: 60, n: 16, col: 'gold2', r: 5, at: 5 },
            { t: 'arrow', x1: 755, y1: 165, x2: 665, y2: 165, col: 'rose', w: 4, at: 6 }, { t: 'arrow', x1: 665, y1: 405, x2: 755, y2: 405, col: 'rose', w: 4, at: 6 },
            { t: 'text', x: 710, y: 285, s: '$\\displaystyle\\int\\vec J\\,d\\tau=0$', al: 'c', col: 'ink', px: 22, at: 7 },
            { t: 'text', x: 710, y: 470, s: 'no single-pole term: start at the dipole', al: 'c', col: 'rose', px: 18, at: 8 } ] },
        { k: 'draw', h: 'A potential you can measure',
          n: "No field line ever ends, so B can be written as the curl of something, the vector potential A. It sounds like book-keeping. Now send electrons past a tight coil, on both sides, and they make stripes on a screen. Turn on the current. All of B stays inside the coil, so nothing pushes the electrons. And yet the stripes slide. Out there A isn't zero, and each electron wave keeps count of it. Aharonov and Bohm predicted it in 1959, and a year later it was seen in Bristol.",
          items: [
            { t: 'circle', x: 440, y: 310, r: 38, col: 'violet', fill: 'rgba(190,160,255,.2)', w: 4, at: 2 }, ...[[0, 0], [-16, -14], [16, -14], [-16, 14], [16, 14]].map(([a, b]) => ({ t: 'sym', x: 440 + a, y: 310 + b, s: 'out', bare: 1, r: 8, col: 'violet', at: 3 })),
            { t: 'text', x: 440, y: 366, s: '$\\vec B$ here', col: 'violet', al: 'c', px: 18, at: 4 },
            way(1), way(-1),
            { t: 'path', pts: Array.from({ length: 51 }, (_, i) => { const u = i / 10; return [110 + 130 * u, 310 - 115 * Math.exp(-(((u - 2.55) / 1.05) ** 2))]; }), col: 'blue', w: 1.6, dash: [5, 7], at: 2 }, { t: 'path', pts: Array.from({ length: 51 }, (_, i) => { const u = i / 10; return [110 + 130 * u, 310 + 115 * Math.exp(-(((u - 2.55) / 1.05) ** 2))]; }), col: 'blue', w: 1.6, dash: [5, 7], at: 2 },
            { t: 'circle', x: 440, y: 310, r: 82, col: 'lime', w: 2, dash: [8, 6], at: 6 }, { t: 'arrow', x1: 446, y1: 228, x2: 434, y2: 228, col: 'lime', w: 2, at: 6 }, { t: 'text', x: 548, y: 312, s: '$\\vec A\\neq0$', col: 'lime', at: 6 },
            { t: 'line', x1: 775, y1: 130, x2: 775, y2: 490, col: 'ink', w: 4, at: 2 },
            ...upright(130, 490, 72, y => 822 + 34 * Math.cos(2 * PI * (y - 310) / 60), { col: 'gold', w: 3, at: 2, until: 5 }),
            ...upright(130, 490, 72, y => `822+34*cos(${f3(2 * PI * (y - 310) / 60)}-3.1416*(1-exp(-0.5*t)))`, { col: 'gold', w: 3, at: 5 }),
            { t: 'text', x: 822, y: 515, s: 'stripes', col: 'gold', al: 'c', px: 18, at: 2 }, { t: 'text', x: 440, y: 485, s: 'phase gained round the loop: $\\dfrac{q\\Phi}{\\hbar}$', al: 'c', at: 6 } ] },
        { k: 'tip', more: true, h: 'One click, on Valentine\'s Day',
          p: 'Dirac (1931): a single magnetic pole anywhere would explain why every charge is a whole number of $e$. On 14 February 1982 a superconducting loop at Stanford jumped by exactly the right amount, once. Nothing like it has been seen since.',
          n: "Our proof covers every magnet made of currents. It doesn't forbid a true magnetic charge. Dirac showed that just one, anywhere, would explain why charge comes in equal lumps. On the fourteenth of February 1982, a detector at Stanford jumped by exactly the right amount. Once. Nobody has seen another." },
      ] },

      { t: 'Put it together', sub: 'One magnet, one exam question', s: [
        { k: 'xq', ctx: 'A fridge magnet is a disc $10\\,\\text{mm}$ across and $3.0\\,\\text{mm}$ thick, with magnetisation $1.0\\times10^6\\,\\text{A m}^{-1}$ along its axis. On the axis, far away, $B=\\dfrac{\\mu_0m}{2\\pi z^3}$. The Earth\'s field is about $30\\,\\mu\\text{T}$.',
          ctxn: "A fridge magnet is a disc ten millimetres across and three thick, magnetised at a million amps per metre. Far away on its axis, B is mu nought m over two pi z cubed. The Earth's field is about thirty microtesla.",
          parts: [
            { q: 'Find its magnetic moment.', m: 2,
              a: ['M1 $m=MV=(1.0\\times10^6)\\,\\pi(0.0050)^2(0.0030)$', 'A1 $m=0.24\\,\\text{A m}^2$'], w: 'Use the radius, $5.0\\,\\text{mm}$, not the width.',
              an: 'Magnetisation times volume, with a radius of five millimetres. That gives nought point two four amp metres squared. Using the width as the radius makes it four times too big.' },
            { q: 'Find the field $5.0\\,\\text{cm}$ away on the axis.', qn: 'Find the field five centimetres away on the axis.', m: 2,
              a: ['M1 $B=\\dfrac{(2\\times10^{-7})(0.236)}{(0.050)^3}$', 'A1 $B=3.8\\times10^{-4}\\,\\text{T}=0.38\\,\\text{mT}$'],
              an: 'Put it in, with the distance cubed: nought point three eight millitesla, about twelve times the field of the Earth.' },
            { q: 'How far away does it equal the Earth\'s field?', qn: "How far away does it equal the Earth's field?", m: 2,
              a: ['M1 $z^3=\\dfrac{(2\\times10^{-7})(0.236)}{3.0\\times10^{-5}}=1.57\\times10^{-3}\\,\\text{m}^3$', 'A1 $z=0.12\\,\\text{m}$'],
              an: 'Turn it round for z cubed, and take the cube root: twelve centimetres. Twelve times weaker, and the distance has only a bit more than doubled.' },
            { q: 'Explain why no term in $1/z^2$ could be there.', qn: 'Explain why there could be no term in one over z squared.', m: 2,
              a: ['B1 A $1/z^2$ field would be that of a single magnetic charge', 'B1 Steady currents close on themselves ($\\nabla\\cdot\\vec B=0$), so that term is zero and the dipole comes first'],
              an: 'One mark for saying that it would be the field of a single magnetic charge. One for saying that steady currents close on themselves, so that term adds up to nothing.' } ] },
        { k: 'sum', p: ['$\\nabla^2V=0$: each point is the average of those around it, so no peaks and no traps', 'Fits the equation and the walls? Then it is the only answer', 'A ripple of spacing $s$ dies as $e^{-2\\pi z/s}$: fine detail goes first', 'Metal ball: $3E_0$ at the poles, whatever its size', 'Far away: the first moment that is not zero. Magnets start at the dipole'], at: [0, 2, 3, 4, 5],
          n: "So, back to the oven door. In empty space, every voltage is the average of its neighbours. That forbids peaks and traps. It makes the answer unique, so you may guess. It kills fine detail first, and a mesh is nothing but fine detail. And from far away, only the first thing that doesn't cancel is left. The lectures add the full proofs, the deuteron that isn't round, and George Green, the miller who taught himself all this." },
      ] },
    ],
  });
})();
