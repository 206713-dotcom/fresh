// BPhO Round 1, 1.2 — Models, estimates and small quantities. Colours: ropes and the main quantity gold, heights and changes rose, angles violet, lengths blue, results lime.
(function () {
  const PI = Math.PI, T = (x, y, s, col, at, o) => Object.assign({ t: 'text', x, y, s, col, at }, o), C = { al: 'c' };
  const L = (x1, y1, x2, y2, col, w, at, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col: col || 'dim', w: w || 2, at }, o);
  const D = (x1, y1, x2, y2, col, at, o) => L(x1, y1, x2, y2, col, 1.8, at, Object.assign({ dash: [6, 6] }, o));
  const A = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, at }, o);
  const P = (pts, col, at, o) => Object.assign({ t: 'path', pts, col, w: 3, at }, o);
  const F = (pts, col, fill, at, o) => P(pts, col, at, Object.assign({ close: true, fill, w: 2 }, o));
  const min = (a, b) => `((${a}+${b}-abs(${a}-${b}))/2)`, pos = a => `((${a}+abs(${a}))/2)`, lap = (k, hold) => min(`(t-${k + hold}*floor(t/${k + hold}))`, k);
  // from 0 to 1 once, slowly at both ends, in s seconds
  const rise = s => `((1-cos(3.14159*${min('t', s)}/${s}))/2)`;
  const ball = (x, y, r, col, fill, at, o) => Object.assign({ t: 'circle', x, y, r, col, fill, at }, o);
  // a wobbling drop: 40 short lines round an ellipse that goes tall and wide
  const drop = (x, y, r, w, at) => Array.from({ length: 40 }, (_, i) => { const p = k => [Math.cos(2 * PI * k / 40).toFixed(4), Math.sin(2 * PI * k / 40).toFixed(4)], a = p(i), b = p(i + 1), q = `0.2*sin(${w}*t)`, X = c => `${x}+${r}*(1+${q})*(${c})`, Y = c => `${y}+${r}*(1-${q})*(${c})`; return { t: 'line', x1: X(a[0]), y1: Y(a[1]), x2: X(b[0]), y2: Y(b[1]), col: 'blue', w: 4, at, dur: .2 }; });
  const XX = '(0.75-0.73*cos(0.6*t))', PLANE = 'M34 0C32 -6 20 -7 8 -7L-8 -36L-17 -36L-8 -7L-22 -5L-29 -15L-34 -15L-31 0L-34 15L-29 15L-22 5L-8 7L-17 36L-8 36L8 7C20 7 32 6 34 0Z';
  const plane = (v1, t1, v2, y, col, q, at) => ({ t: 'art', x: `150+${v1}*${min(q, t1)}-${v2}*${pos(`(${q}-${t1})`)}`, y, rot: `90*(1+sign(${q}-${t1}))`, s: .8, paths: [{ d: PLANE, fill: col, col }], at });
  const person = (x, y, s, col, at) => [ball(x, y - 34 * s, 6 * s, col, col, at), L(x, y - 28 * s, x, y - 12 * s, col, 3, at), L(x, y - 12 * s, x - 7 * s, y, col, 3, at), L(x, y - 12 * s, x + 7 * s, y, col, 3, at), L(x - 9 * s, y - 20 * s, x + 9 * s, y - 20 * s, col, 3, at)];
  const arc = (x, y, r, a, b) => Array.from({ length: 41 }, (_, i) => { const q = a + (b - a) * i / 40; return [x + r * Math.cos(q), y - r * Math.sin(q)]; });
  const GOLD = 'rgba(232,189,98,.22)', ROSE = 'rgba(246,165,138,.32)', BLUE = 'rgba(140,200,255,.16)', LIME = 'rgba(190,225,120,.2)';
  // the tight rope round a ball of radius R at (x, y): it leaves the ball at q each side of the top
  const TQ = 0.9, tight = (x, y, R) => [x + R * Math.sin(TQ), y - R * Math.cos(TQ), y - R / Math.cos(TQ)];
  const [hx, hy, top] = tight(300, 360, 130), [gx, gy, gtop] = tight(290, 380, 142);

  const now = a => a.map(i => i.at == null && i.step == null ? Object.assign(i, { at: 0 }) : i);

  BVL.add('b1-1-2', {
    title: 'Models, estimates and small quantities',
    intro: 'Add one metre to a rope round the Earth and pull it tight. How high does it go? The tools that answer this, small quantities, fractions, units, logs and limits, turn the messy questions of Round 1 into short ones.',
    chapters: [
      { t: 'One spare metre', sub: 'A puzzle to keep until the end', s: [
        { k: 'draw', h: 'A rope round the Earth',
          n: "Imagine a rope lying snugly round the whole equator. That's forty thousand kilometres of rope. Now I cut it, and splice in one more metre. Just one. Take hold of it at one place, and pull upwards until it's tight. How high does your hand go? Could a finger slip under? Could a cat? Could you walk under it with a hat on? Write down a guess. We'll work it out at the end.",
          items: [ball(300, 360, 125, 'blue', BLUE, 0), P(arc(300, 360, 130, PI / 2, PI / 2 - 2 * PI), 'gold', 0, { w: 4, dur: 2.5, until: 4 }), T(300, 360, 'Earth', 'blue', 0, C),
            T(560, 170, '$40\\,000\\ \\text{km}$ of rope', 'gold', 1, { px: 26 }), T(560, 222, '$+\\,1\\ \\text{m}$', 'rose', 2, { px: 34 }),
            P(arc(300, 360, 130, PI / 2 - TQ, PI / 2 + TQ - 2 * PI), 'gold', 4, { w: 4, dur: .6 }), L(600 - hx, hy, 300, top, 'gold', 4, 4), L(hx, hy, 300, top, 'gold', 4, 4), { t: 'brace', x1: 300, y1: top + 10, x2: 300, y2: 236, col: 'rose', at: 5 }, T(316, 212, '?', 'rose', 5, { px: 30 }),
            T(560, 290, 'a finger?', 'ink', 6, { px: 24 }), T(560, 330, 'a cat?', 'ink', 7, { px: 24 }), T(560, 370, 'you, in a hat?', 'ink', 8, { px: 24 }), T(560, 440, 'write down a guess', 'lime', 9, { px: 24 })] },
        { k: 'pts', h: 'The kit for messy questions',
          p: ['Replace an awkward function by a short one when something is small', 'Turn powers into percentages', 'Estimate in layers', 'Find a formula from units, or from a straight line', 'Test any answer at its limits'],
          n: "Round 1 loves this sort of thing: a real object, and no formula in sight. So here's the kit: small quantities, percentages, estimates, formulas out of units and graphs, and limits to catch your own mistakes." },
      ] },

      { t: 'Nearly straight', sub: 'What a thin triangle hides', s: [
        { k: 'draw', h: 'One centimetre too long',
          n: "Let's start with a smaller rope. Here are two posts, a hundred metres apart. The rope between them is just one centimetre too long. Take the middle and lift. It keeps going, and it only comes tight seventy one centimetres up. A dog could trot under that. Where did all that height come from?",
          items: [L(80, 430, 880, 430, 'dim', 2, 0), L(110, 430, 110, 350, 'ink', 6, 1), L(850, 430, 850, 350, 'ink', 6, 1), { t: 'brace', x1: 112, y1: 470, x2: 848, y2: 470, at: 1 }, T(480, 496, '$100\\ \\text{m}$', 'blue', 1, { al: 'c', px: 24 }),
            L(110, 360, 480, `360-170*${rise(5)}`, 'gold', 4, 2), L(850, 360, 480, `360-170*${rise(5)}`, 'gold', 4, 2), T(200, 150, 'spare rope: $1\\ \\text{cm}$', 'gold', 2, { px: 22, al: 'c' }),
            D(110, 360, 850, 360, 'dim', 3), { t: 'brace', x1: 480, y1: 200, x2: 480, y2: 358, col: 'rose', at: 4 }, T(496, 290, '$71\\ \\text{cm}$', 'rose', 4, { px: 28 }), T(760, 150, '(height drawn far too big)', 'dim', 4, { px: 17, al: 'c' })] },
        { k: 'eq', h: 'Half the rope, one thin triangle',
          lines: ['a+e = \\sqrt{a^2+h^2} = a\\sqrt{1+\\frac{h^2}{a^2}}', '(1+x)^n \\approx 1+nx \\qquad (x\\ll1)', 'a+e \\approx a+\\frac{h^2}{2a} \\;\\Rightarrow\\; h \\approx \\sqrt{2ae}', 'h = \\sqrt{2\\times50\\times0.005} = 0.71\\ \\text{m}'], box: 2,
          note: '$a$: half the gap. $e$: half the spare rope. $h$: the height.',
          n: "Take half of it. That's a thin right-angled triangle: base a, height h, and a long side of a plus e. Pythagoras gives a nasty square root. So use the best shortcut in physics: one plus x, to the power n, is nearly one plus n x. Here n is a half, so e is h squared over two a. The spare rope goes as the square of the height. That's why a tiny bit buys so much." },
        { k: 'draw', h: 'Is the shortcut honest?',
          n: "Should you trust that shortcut? Here's the real curve, the square root of one plus x. And here's the shortcut, a straight line that touches it. Slide along. At x equals nought point one, they differ by about a tenth of a per cent. Out at one and a half, it's rubbish. In our rope, x was two parts in ten thousand. Perfectly safe.",
          items: [{ t: 'graph', x: 110, y: 130, w: 480, h: 340, xr: [0, 1.6], yr: [.9, 1.9], xt: [[.5, '0.5'], [1, '1.0'], [1.5, '1.5']], yt: [[1, '1.0'], [1.5, '1.5']], fns: [{ f: 'sqrt(1+x)', col: 'blue' }], at: 1 },
            { t: 'graph', x: 110, y: 130, w: 480, h: 340, xr: [0, 1.6], yr: [.9, 1.9], fns: [{ f: '1+x/2', col: 'gold' }], at: 2 },
            { t: 'line', x1: `110+300*${XX}`, y1: `470-340*(sqrt(1+${XX})-0.9)`, x2: `110+300*${XX}`, y2: `470-340*(0.1+${XX}/2)`, col: 'rose', w: 4, at: 3, dur: .2 }, { t: 'mover', x: `110+300*${XX}`, y: `470-340*(sqrt(1+${XX})-0.9)`, r: 7, col: 'blue', at: 3 }, { t: 'mover', x: `110+300*${XX}`, y: `470-340*(0.1+${XX}/2)`, r: 7, at: 3 },
            T(615, 488, '$x$', 'ink', 1), T(520, 320, '$\\sqrt{1+x}$', 'blue', 1, { px: 24 }), T(430, 170, '$1+\\tfrac12x$', 'gold', 2, { px: 24, al: 'c' }),
            T(630, 350, '$x=0.1$: out by $0.1\\%$', 'lime', 4, { px: 20 }), T(630, 400, '$x=1.5$: useless', 'rose', 5, { px: 20 }), T(630, 450, 'our rope: $x=0.0002$', 'gold', 6, { px: 20 })] },
        { k: 'tip', warn: true, h: 'The bracket must start with 1', wrong: '$\\sqrt{a^2+h^2} \\approx a+\\tfrac12h^2$', strikeAt: 1,
          p: 'Take the big part out first: $\\sqrt{a^2+h^2} = a\\sqrt{1+h^2/a^2} \\approx a+\\dfrac{h^2}{2a}$. The units agree: metres plus metres.',
          n: "The usual slip is to half remember the shortcut, and write a plus half h squared. But that adds metres to square metres. Pull the big part out first, so the bracket starts with a one." },
        { k: 'q', q: 'The same posts, $100\\ \\text{m}$ apart. This time the rope is $4\\ \\text{cm}$ too long instead of $1\\ \\text{cm}$. The middle can now be lifted to about', qn: 'Same posts, but now the rope is four centimetres too long instead of one. How high does the middle go?',
          o: ['$0.71\\ \\text{m}$', '$1.4\\ \\text{m}$', '$2.8\\ \\text{m}$', '$11\\ \\text{m}$'], c: 1, a: '$1.4\\ \\text{m}$',
          w: ['$h = \\sqrt{2ae}$, so $h\\propto\\sqrt e$', 'Four times the spare rope gives $\\sqrt4 = 2$ times the height', '$2.8$ treats it as in proportion, $11$ squares the $4$'],
          an: "One point four metres. The height goes as the square root of the spare rope, so four times the rope doubles the height." },
      ] },

      { t: 'Powers become percentages', sub: 'Small changes as fractions', s: [
        { k: 'draw', h: 'Where the 2 comes from',
          n: "Here's a square of side x. Let the side grow by a sliver. What did the area gain? One strip up the side. Another along the top. And a tiny square in the corner, so small that we throw it away. Two strips. So if the side grows by one per cent, the area grows by two. A cube gains three slabs, so three per cent. The power multiplies the percentage.",
          items: [F([[120, 220], [380, 220], [380, 480], [120, 480]], 'blue', BLUE, 0), T(250, 350, '$x^2$', 'blue', 0, { al: 'c', px: 34 }), T(250, 506, '$x$', 'blue', 0, { al: 'c', px: 24 }),
            L(`380+34*${rise(2)}`, 480, `380+34*${rise(2)}`, `220-34*${rise(2)}`, 'gold', 3, 1), L(120, `220-34*${rise(2)}`, `380+34*${rise(2)}`, `220-34*${rise(2)}`, 'gold', 3, 1),
            F([[384, 224], [414, 224], [414, 480], [384, 480]], 'gold', GOLD, 3), T(430, 350, '$x\\,\\delta x$', 'gold', 3, { px: 24 }), F([[120, 186], [380, 186], [380, 216], [120, 216]], 'gold', GOLD, 4), T(250, 156, '$x\\,\\delta x$', 'gold', 4, { px: 24, al: 'c' }),
            F([[384, 186], [414, 186], [414, 216], [384, 216]], 'rose', ROSE, 5), T(430, 180, '$(\\delta x)^2$: forget it', 'rose', 5, { px: 20 }),
            T(560, 280, 'side $+1\\%$, area $+2\\%$', 'ink', 7, { px: 22 }), T(560, 325, 'side $+1\\%$, volume $+3\\%$', 'ink', 8, { px: 22 }), T(560, 410, '$y=kx^n:\\ \\dfrac{\\delta y}{y} = n\\,\\dfrac{\\delta x}{x}$', 'lime', 9, { px: 26 })] },
        { k: 'calc', h: 'A clock up a mountain', q: 'A pendulum clock is right at sea level. It is carried $3.0\\ \\text{km}$ up. How many seconds does it lose in a day? ($R = 6.37\\times10^6\\ \\text{m}$)',
          qn: 'A pendulum clock keeps perfect time at sea level. You carry it three kilometres up a mountain. How many seconds does it lose in a day?',
          fig: now([ball(760, 590, 200, 'blue', BLUE), F([[700, 399], [760, 310], [820, 399]], 'ink', 'rgb(34,66,54)'), L(690, 130, 830, 130, 'dim', 4), L(760, 130, '760+150*sin(0.3*sin(2.2*t))', '130+150*cos(0.3*sin(2.2*t))', 'gold', 3), { t: 'mover', x: '760+150*sin(0.3*sin(2.2*t))', y: '130+150*cos(0.3*sin(2.2*t))', r: 12 },
            { t: 'brace', x1: 850, y1: 310, x2: 850, y2: 399, col: 'rose' }, T(866, 352, '$h$', 'rose', undefined, { px: 24 }), D(760, 530, 760, 400, 'blue', undefined), T(772, 470, '$R$', 'blue', undefined, { px: 24 })]),
          steps: [
            { s: '$g \\propto \\dfrac1{r^2}$ and $T \\propto \\dfrac1{\\sqrt g}$', why: 'inverse square law; $T = 2\\pi\\sqrt{L/g}$', n: 'Gravity falls as one over r squared. A pendulum has a period that goes as one over root g.' },
            { s: 'So $T \\propto r$', why: 'the square and the root undo each other', n: 'Put them together, and the square and the root cancel. The period is simply in proportion to r.' },
            { s: '$\\dfrac{\\delta T}{T} = \\dfrac{h}{R} = \\dfrac{3000}{6.37\\times10^6}$', why: 'power 1: same fraction', n: 'So the period grows by the same fraction as r does: three thousand over the radius of the Earth.' },
            { s: '$= 4.7\\times10^{-4}$', why: 'about one part in two thousand', n: "That's four point seven times ten to the minus four." },
            { s: '$4.7\\times10^{-4}\\times86\\,400\\ \\text{s} = 41\\ \\text{s}$ lost', why: 'seconds in a day', n: "Times the seconds in a day, and it loses forty one seconds. We never needed big G, or even the length of the pendulum." } ] },
        { k: 'q', q: 'The power of a wind turbine is $P = k\\,d^2v^3$. Its diameter $d$ is known to $1\\%$ and the wind speed $v$ to $4\\%$. The uncertainty in $P$ is about', qn: 'The power of a wind turbine goes as its diameter squared times the wind speed cubed. The diameter is known to one per cent, the wind speed to four. How uncertain is the power?',
          o: ['$5\\%$', '$10\\%$', '$12\\%$', '$14\\%$'], c: 3, a: '$14\\%$',
          w: ['Uncertainties use the same rule: power times percentage, then add', '$2\\times1\\%+3\\times4\\% = 14\\%$', '$5$ forgets the powers, $10$ subtracts, $12$ leaves out $d$', 'They add even for something you divide by'],
          an: "Fourteen per cent. Two times one, plus three times four. Ten subtracts, and uncertainties never subtract: a worse ruler can't give you a better answer." },
      ] },

      { t: 'Estimates in layers', sub: 'Never guess the big thing', s: [
        { k: 'draw', h: 'How to guess well',
          n: "How heavy is a tennis ball? You may not know, but you know something. It's surely more than ten grams. It's surely less than a kilogram. So where's the fair guess? The ordinary middle is about five hundred grams, which feels silly. On a scale of powers of ten, the middle is a hundred grams. It's really about sixty. So multiply your limits, and take the root.",
          items: [A(100, 340, 880, 340, 'dim', 1, { w: 2 }), ...[['1 g', 160], ['10 g', 340], ['100 g', 520], ['1 kg', 700]].flatMap(([s, x]) => [L(x, 330, x, 350, 'ink', 2, 1), T(x, 374, s, 'ink', 1, { al: 'c', px: 20 })]),
            ball(480, 190, 46, 'lime', LIME, 0), P(arc(415, 190, 50, -.8, .8), 'ink', 0, { w: 2 }), P(arc(545, 190, 50, PI - .8, PI + .8), 'ink', 0, { w: 2 }),
            T(340, 300, 'at least', 'blue', 2, { al: 'c', px: 20 }), T(700, 300, 'at most', 'blue', 3, { al: 'c', px: 20 }), { t: 'hl', x: 340, y: 332, w: 360, h: 16, col: 'blue', at: 3 },
            T(660, 418, '$500\\ \\text{g}$?', 'rose', 5, { al: 'c', px: 22 }), A(646, 400, 646, 354, 'rose', 5, { w: 2 }), { t: 'mover', x: `340+180*${rise(2)}`, y: 340, r: 9, at: 6 }, T(520, 418, '$\\sqrt{10\\times1000} = 100\\ \\text{g}$', 'gold', 6, { al: 'r', px: 22 }),
            T(480, 480, 'really about $60\\ \\text{g}$', 'lime', 7, { al: 'c', px: 24 })] },
        { k: 'calc', h: 'What one turn costs', q: 'Estimate the thickness of rubber a car tyre loses in one turn of the wheel.',
          qn: 'Estimate how much rubber a car tyre loses in one turn of the wheel. I want a thickness.',
          fig: now([ball(750, 290, 120, 'ink', 'rgba(20,20,20,.35)', undefined, { w: 3 }), ball(750, 290, 100, 'dim', null), ball(750, 290, 14, 'gold', 'gold'), ...[0, 1, 2, 3, 4].map(i => L(750, 290, `750+98*cos(1.3*t+${(i * 2 * PI / 5).toFixed(3)})`, `290+98*sin(1.3*t+${(i * 2 * PI / 5).toFixed(3)})`, 'gold', 3)),
            L(570, 412, 940, 412, 'dim', 3), ...[0, 1, 2, 3].map(i => L(`575+((${i * 88}-156*t)-352*floor((${i * 88}-156*t)/352))`, 424, `590+((${i * 88}-156*t)-352*floor((${i * 88}-156*t)/352))`, 424, 'ink', 3)), T(750, 466, 'one turn: about $2\\ \\text{m}$ of road', 'blue', undefined, { al: 'c', px: 20, step: 1 })]),
          steps: [
            { s: 'Worn out after about $40\\,000\\ \\text{km}$, having lost about $8\\ \\text{mm}$', why: 'two guesses you can defend', n: "A tyre lasts about forty thousand kilometres, and loses about eight millimetres of tread." },
            { s: 'One turn $= \\pi\\times0.6 \\approx 2\\ \\text{m}$', why: 'a wheel is about 60 cm across', n: 'A wheel is about sixty centimetres across, so one turn covers about two metres.' },
            { s: 'Turns: $\\dfrac{4\\times10^7\\ \\text{m}}{2\\ \\text{m}} = 2\\times10^7$', why: 'kilometres to metres', n: 'So in forty thousand kilometres it makes about twenty million turns.' },
            { s: '$\\dfrac{8\\times10^{-3}}{2\\times10^7} = 4\\times10^{-10}\\ \\text{m}$', why: 'about the thickness of one or two atoms', n: "Divide, and each turn takes off four times ten to the minus ten metres. That's one or two atoms! The tyre is peeled, one layer of atoms at a time." } ] },
        { k: 'q', q: 'A small white cloud is about $1\\ \\text{km}$ long, wide and high. Each cubic metre of it holds about $0.5\\ \\text{g}$ of water drops. The water in the cloud has a mass of about', qn: 'A fluffy white cloud is about a kilometre long, wide and high. Each cubic metre holds about half a gram of water. What is the mass of all that water?',
          o: ['$500\\ \\text{g}$', '$500\\ \\text{kg}$', '$500$ tonnes', '$500\\,000$ tonnes'], c: 2, a: 'About $500$ tonnes',
          w: ['$1\\ \\text{km}^3 = (10^3\\ \\text{m})^3 = 10^9\\ \\text{m}^3$', '$0.5\\ \\text{g}\\times10^9 = 5\\times10^5\\ \\text{kg} = 500$ tonnes', 'The first two take $1\\ \\text{km}^3$ as $10^3$ or $10^6\\ \\text{m}^3$; the last reads grams as kilograms'],
          an: "Five hundred tonnes. A cubic kilometre is ten to the nine cubic metres, because you cube the thousand too. The last answer reads grams as kilograms. And yes, that's a hundred elephants, floating over your head." },
      ] },

      { t: 'A formula from units', sub: 'Three unknowns, three equations', s: [
        { k: 'draw', h: 'A drop that wobbles',
          n: "Here's a drop of water in a space station. Poke it, and it wobbles: wide, tall, wide. How long does one wobble take? Nobody has taught you that formula. So ask what it could depend on. Its radius, r. Its density, because heavy stuff is slow to get moving. And the surface tension, gamma, which pulls it back into a ball. What about g? In orbit everything floats together, so leave g out. That's the whole model.",
          items: [...drop(270, 320, 120, 2.4, 0), T(270, 500, 'free in a space station', 'dim', 0, { al: 'c', px: 18 }),
            T(470, 190, 'radius $r$', 'blue', 5, { px: 26 }), T(800, 190, '$\\text{m}$', 'blue', 5, { px: 26 }), T(470, 260, 'density $\\rho$', 'gold', 6, { px: 26 }), T(800, 260, '$\\text{kg m}^{-3}$', 'gold', 6, { px: 26 }), T(470, 330, 'surface tension $\\gamma$', 'rose', 7, { px: 26 }), T(800, 330, '$\\text{kg s}^{-2}$', 'rose', 7, { px: 26 }),
            T(470, 400, 'gravity $g$', 'dim', 8, { px: 26 }), { t: 'strike', x1: 462, y1: 402, x2: 600, y2: 398, at: 9 }, T(470, 470, '$T = k\\,\\rho^a\\,r^b\\,\\gamma^c$', 'lime', 10, { px: 30 })] },
        { k: 'calc', h: 'Balance the units', q: 'Find how the period $T$ of the drop depends on $\\rho$, $r$ and $\\gamma$. Then estimate it for a water drop of radius $1.0\\ \\text{mm}$ ($\\gamma = 0.072\\ \\text{N m}^{-1}$).',
          qn: 'Find the formula for the period from units alone. Then estimate it for a water drop of radius one millimetre, with a surface tension of nought point nought seven two newtons per metre.',
          fig: now([...drop(750, 290, 105, 2.4), T(750, 450, '$T = k\\,\\rho^a\\,r^b\\,\\gamma^c$', 'lime', undefined, { al: 'c', px: 26 })]),
          steps: [
            { s: 'Seconds: $1 = -2c$, so $c = -\\tfrac12$', why: 'only $\\gamma$ has seconds in it', n: "Start with seconds. They're only in gamma, as s to the minus two. We need one second, so c is minus a half." },
            { s: 'Kilograms: $0 = a+c$, so $a = \\tfrac12$', why: 'a time has no kilograms', n: 'A time has no kilograms in it, so a plus c is zero, and a is a half.' },
            { s: 'Metres: $0 = -3a+b$, so $b = \\tfrac32$', why: 'density brings $\\text{m}^{-3}$', n: 'No metres either. Density brings minus three a, so b must be three halves.' },
            { s: '$T = k\\sqrt{\\dfrac{\\rho r^3}{\\gamma}}$', why: '$k$ is a pure number that units cannot give', n: "So the period is k times the root of rho r cubed over gamma. Heavier is slower, and a tighter skin is quicker. Good." },
            { s: '$\\sqrt{\\dfrac{1000\\times10^{-9}}{0.072}} = 3.7\\ \\text{ms}$', why: 'taking $k = 1$', n: "With k equal to one, that's about four milliseconds. The full theory says k is two point two, so it's really eight. Units got us the formula, and the right size." } ] },
        { k: 'q', q: 'A star swells and shrinks again and again. Suppose the period depends only on $G$, its density $\\rho$ and its radius $R$. Two such stars have the same density, and one has twice the radius. Its period is', qn: 'A pulsing star swells and shrinks. Suppose its period depends only on big G, its density and its radius. Two stars have the same density, but one has twice the radius. How does its period compare?',
          o: ['the same', '$\\sqrt2$ times as long', 'twice as long', '$2\\sqrt2$ times as long'], c: 0, a: 'The same',
          w: ['$G$ is in $\\text{m}^3\\,\\text{kg}^{-1}\\,\\text{s}^{-2}$, so $G\\rho$ is in $\\text{s}^{-2}$: no metres left', '$T = \\dfrac{k}{\\sqrt{G\\rho}}$, and $R$ cannot appear', 'The last answer is the drop: there surface tension pulls it back, here gravity does'],
          an: "The same! Big G times density has units of one over seconds squared. No metres are left, so the radius can't appear. So time the pulse, and you know the density of the star." },
      ] },

      { t: 'Straight lines and limits', sub: 'Find the power, then test the answer', s: [
        { k: 'draw', h: 'Let the gradient find the power',
          n: "Clamp a ruler to a desk and twang it. Measure the period for different lengths. You get a curve, and every curve looks like a square if you want it to. So don't judge by eye. Take logs of both. If T is k times l to the n, then log T is n log l, plus a constant. That's a straight line. Its gradient is the power, and here it's two.",
          items: [{ t: 'graph', x: 110, y: 150, w: 300, h: 280, xr: [0, .6], yr: [0, .4], xt: [[.2, '0.2'], [.4, '0.4']], yt: [[.1, '0.1'], [.2, '0.2'], [.3, '0.3']], fns: [{ f: '1.3*x*x', col: 'dim', b: .54, w: 2 }], pts: [{ x: .2, y: .052 }, { x: .3, y: .117 }, { x: .4, y: .208 }, { x: .5, y: .325 }], at: 1 },
            T(420, 462, '$\\ell\\,/\\,\\text{m}$', 'ink', 1, { al: 'r' }), T(128, 140, '$T\\,/\\,\\text{s}$', 'ink', 1),
            { t: 'graph', x: 580, y: 150, w: 300, h: 280, xr: [0, .6], yr: [0, 1.2], xt: [[.1, '−0.7'], [.3, '−0.5'], [.5, '−0.3']], yt: [[.2, '−1.3'], [.6, '−0.9'], [1, '−0.5']], fns: [{ f: '2*x+0.014', col: 'gold', a: .04, b: .57 }], pts: [{ x: .101, y: .216 }, { x: .277, y: .568 }, { x: .402, y: .818 }, { x: .499, y: 1.012 }], at: 5 },
            T(900, 478, '$\\lg(\\ell/\\text{m})$', 'ink', 5, { al: 'r' }), T(600, 140, '$\\lg(T/\\text{s})$', 'ink', 5),
            A(440, 290, 510, 290, 'lime', 4), T(475, 264, 'logs', 'lime', 4, { al: 'c', px: 20 }), L(655, 357, 805, 357, 'rose', 2, 6), L(805, 357, 805, 217, 'rose', 2, 6), T(730, 380, 'gradient $2$', 'rose', 7, { px: 22, al: 'c' }), T(480, 515, '$\\lg T = n\\lg\\ell+\\lg k$', 'lime', 5, { al: 'c', px: 24 })] },
        { k: 'draw', h: 'Does wind cancel out?',
          n: "Two planes fly to a city and straight back. One has still air. The other has a wind behind it on the way out, and against it on the way home. Surely that evens out? Watch. The windy plane gets there first. But then it crawls, and it comes home last. It spends longer being slowed than being helped.",
          items: [L(150, 200, 150, 440, 'dim', 3, 1), L(790, 200, 790, 440, 'dim', 3, 1), T(150, 178, 'home', 'dim', 1, { al: 'c' }), T(790, 178, 'city', 'dim', 1, { al: 'c' }), T(470, 216, 'still air', 'blue', 2, { al: 'c', px: 20 }), T(470, 428, 'wind', 'gold', 3, { al: 'c', px: 20 }), ...[330, 430, 530].map(x => A(x, 456, x + 70, 456, 'gold', 3, { w: 2 })),
            plane(160, 4, 160, 270, 'blue', lap(8, 2), 1.5), plane(208, 3.0769, 112, 375, 'gold', lap(8.791, 1.209), 1.5),
            T(470, 500, 'out quickly, back slowly: the slow part lasts longer', 'rose', 7, { al: 'c', px: 22 })] },
        { k: 'eq', h: 'There and back in a wind',
          lines: ['t = \\frac{d}{v+u}+\\frac{d}{v-u} = \\frac{2dv}{v^2-u^2}', 't = \\frac{2d}{v}\\,\\frac{1}{1-u^2/v^2} \\approx \\frac{2d}{v}\\left(1+\\frac{u^2}{v^2}\\right)', '\\frac uv = 0.10 \\;\\Rightarrow\\; 1\\%\\ \\text{longer}'], box: 1,
          note: '$d$: one way. $v$: airspeed. $u$: wind speed.',
          n: "Here's the sum. Add the two times, and test what you get. No wind gives two d over v, which is right. And u equal to v gives infinity, which is right too. Now expand. The first-order bits of the two legs cancel, and a second-order bit is left. A wind of a tenth of your airspeed costs one per cent, whichever way it blows." },
        { k: 'tip', h: 'Round 1: spend one line on a limit', p: 'After a formula, write one line: "as $u\\to0$, $t\\to2d/v$, as expected". If a limit fails, fix the formula before you build the next part on it. Always show the steps, because a bare answer earns nothing.',
          n: "So here's a Round 1 habit. When later parts depend on your formula, spend one line on a limit. It can save you from building three more parts on a wrong sign. And show every step, because in Round 1 a bare answer earns nothing." },
        { k: 'q', q: 'A block $m$ on a smooth table is tied, over a light pulley, to a hanging mass $M$. The tension could be', qn: 'A block of mass m sits on a smooth table. A string runs from it over a pulley to a hanging mass, big M. Which of these could be the tension? Try limits before you draw any forces.',
          o: ['$Mg$', '$\\dfrac{M^2g}{m+M}$', '$(M-m)g$', '$\\dfrac{mMg}{m+M}$'], c: 3, a: '$\\dfrac{mMg}{m+M}$',
          fig: now([L(580, 260, 800, 260, 'dim', 4), L(620, 260, 620, 460, 'dim', 3), F([[630, 205], [710, 205], [710, 258], [630, 258]], 'blue', BLUE), T(670, 232, '$m$', 'blue', undefined, { al: 'c', px: 24 }), ball(822, 250, 20, 'ink', null), L(710, 230, 822, 230, 'gold', 3), L(842, 250, 842, 360, 'gold', 3), F([[812, 360], [872, 360], [872, 420], [812, 420]], 'rose', ROSE), T(842, 391, '$M$', 'rose', undefined, { al: 'c', px: 24 })]),
          w: ['Let $m\\to0$: nothing to pull, so the tension must go to $0$', 'The first three all become $Mg$: gone', 'The last also passes $m\\to\\infty$: $M$ just hangs, and it gives $Mg$'],
          an: "The last one. Shrink little m to nothing. Then the string has nothing to pull, so its tension must go to zero. The first three all turn into M g, and one test has killed the lot. Now make little m enormous. Big M just hangs there, and the last one gives M g." },
      ] },

      { t: 'Back to the rope', sub: 'When the first term cancels', s: [
        { k: 'draw', h: 'Pull it tight',
          n: "Right, the Earth, and our one spare metre. The tight rope leaves the ground at two points, and runs straight up to your hand. Call the angle at the centre theta. Before, this bit of rope lay along the ground, and it was R theta long. Now it's R tan theta. The extra metre is the difference, on both sides.",
          items: [ball(290, 380, 137, 'blue', BLUE, 0), P(arc(290, 380, 142, PI / 2 - TQ, PI / 2 + TQ - 2 * PI), 'gold', 0, { w: 4, dur: .8 }), L(580 - gx, gy, 290, gtop, 'gold', 4, 1), L(gx, gy, 290, gtop, 'gold', 4, 1), ball(gx, gy, 6, 'ink', 'ink', 1), ball(580 - gx, gy, 6, 'ink', 'ink', 1),
            L(290, 380, 290, gtop, 'dim', 2, 2), L(290, 380, gx, gy, 'dim', 2, 2), { t: 'angle', x: 290, y: 380, r: 44, a0: PI / 2 - TQ, a1: PI / 2, col: 'violet', at: 2 }, T(314, 322, '$\\theta$', 'violet', 2, { px: 24, al: 'c' }), T(356, 346, '$R$', 'ink', 2, { px: 22 }),
            P(arc(290, 380, 142, PI / 2, PI / 2 - TQ), 'blue', 3, { w: 6 }), T(540, 200, 'before: $R\\theta$', 'blue', 3, { px: 28 }), P([[290, gtop], [gx, gy]], 'rose', 4, { w: 6 }), T(540, 260, 'now: $R\\tan\\theta$', 'rose', 4, { px: 28 }), T(540, 350, '$\\ell = 2R(\\tan\\theta-\\theta)$', 'lime', 5, { px: 32 }), T(540, 400, '$\\ell = 1\\ \\text{m}$', 'gold', 5, { px: 24 })] },
        { k: 'tip', oly: true, h: 'If you get zero, keep going', p: 'To first order $\\tan\\theta-\\theta = \\theta-\\theta = 0$. So keep the next term: $\\tan\\theta \\approx \\theta+\\tfrac13\\theta^3$. Keep terms up to the first one that does not cancel.',
          n: "For small angles, tan theta is nearly theta. Put that in, and you get theta minus theta, which is zero. You stopped too early. The first terms cancelled, so you need the next one, a third of theta cubed. When an approximation gives you exactly zero, it hasn't told you anything yet." },
        { k: 'eq', h: 'How high is your hand?',
          lines: ['\\ell = \\tfrac23R\\theta^3 \\;\\Rightarrow\\; \\theta = \\left(\\frac{3\\ell}{2R}\\right)^{1/3}', '\\theta = \\left(\\frac{3\\times1}{2\\times6.37\\times10^6}\\right)^{1/3} = 6.2\\times10^{-3}\\ \\text{rad}', 'h = \\frac{R}{\\cos\\theta}-R \\approx \\tfrac12R\\theta^2', 'h = 121\\ \\text{m}'], box: 3,
          n: "That makes the slack two thirds of R theta cubed. Put in one metre, and theta is about six thousandths of a radian. Your hand's height is about a half R theta squared. And that comes to... a hundred and twenty one metres." },
        { k: 'draw', h: 'What fits under the rope',
          n: "Here it is to scale. There's you, in your hat. There's a tall tree, and a twenty-storey block. And there, far above the lot, is the rope, all from one extra metre. Even one spare millimetre would lift it above your waist.",
          items: [L(80, 500, 900, 500, 'dim', 3, 0), { t: 'brace', x1: 130, y1: 137, x2: 130, y2: 500, col: 'rose', at: 3 }, T(146, 320, '$121\\ \\text{m}$', 'rose', 3, { px: 26 }), P([[90, 139], [490, 137], [890, 139]], 'gold', 3, { w: 5 }), T(490, 116, 'the rope', 'gold', 3, { al: 'c', px: 20 }),
            ...person(330, 500, .14, 'lime', 1), A(330, 455, 330, 488, 'lime', 1, { w: 2 }), T(330, 440, 'you', 'lime', 1, { al: 'c', px: 20 }), L(480, 500, 480, 450, 'ink', 5, 2), ball(480, 438, 28, 'lime', LIME, 2), T(480, 384, '$30\\ \\text{m}$', 'lime', 2, { al: 'c', px: 20 }),
            F([[640, 320], [710, 320], [710, 500], [640, 500]], 'blue', BLUE, 2.5), ...Array.from({ length: 9 }, (_, i) => L(648, 338 + 18 * i, 702, 338 + 18 * i, 'blue', 2, 2.7, { dur: .2 })), T(724, 400, '$60\\ \\text{m}$', 'blue', 2.5, { px: 20 }), T(700, 200, '$h \\propto \\ell^{\\,2/3}$', 'lime', 3.6, { px: 28 })] },
        { k: 'xq', ctx: 'A guitar string $0.65\\ \\text{m}$ long has a tension of $70\\ \\text{N}$. A player pushes its middle sideways by $3.0\\ \\text{mm}$. Each extra millimetre of length raises the tension by $45\\ \\text{N}$.',
          ctxn: "One in the style of Round 1, Section One. A guitar string is nought point six five metres long, with a tension of seventy newtons. A player pushes its middle sideways by three millimetres. Each extra millimetre of length raises the tension by forty five newtons.",
          fig: now([L(590, 420, 920, 420, 'dim', 2, undefined, { dash: [6, 6] }), L(590, 420, 755, '420-55*(1-cos(1.5*t))/2', 'gold', 4), L(920, 420, 755, '420-55*(1-cos(1.5*t))/2', 'gold', 4), ball(590, 420, 6, 'ink', 'ink'), ball(920, 420, 6, 'ink', 'ink'), { t: 'brace', x1: 592, y1: 460, x2: 918, y2: 460 }, T(755, 484, '$0.65\\ \\text{m}$', 'blue', undefined, { al: 'c' }), T(755, 342, '$3.0\\ \\text{mm}$', 'rose', undefined, { al: 'c' })]),
          parts: [
            { q: 'Show that the string gets longer by about $0.028\\ \\text{mm}$.', qn: 'Part a. Show that the string gets longer by about nought point nought two eight millimetres.', m: 2,
              a: ['M1 Each half: $\\sqrt{a^2+y^2}-a \\approx \\dfrac{y^2}{2a}$, $a = 0.325\\ \\text{m}$', 'A1 Both halves: $\\dfrac{y^2}{a} = \\dfrac{(3.0\\times10^{-3})^2}{0.325}$ $= {2.8\\times10^{-5}}\\ \\text{m}$'],
              an: 'Each half grows by y squared over two a. Two halves make y squared over a, which is two point eight times ten to the minus five metres.' },
            { q: 'The frequency goes as $\\sqrt T$. By what percentage does it rise?', qn: 'Part b. The frequency goes as the root of the tension. By what percentage does it rise?', m: 3,
              a: ['M1 $\\delta T = 45\\times0.028 = 1.2\\ \\text{N}$', 'M1 $\\dfrac{\\delta f}{f} = \\tfrac12\\,\\dfrac{\\delta T}{T}$', 'A1 $= \\tfrac12\\times\\dfrac{1.2}{70} = 0.9\\%$'],
              w: 'Taking both square roots works too, but then you subtract two nearly equal numbers.',
              an: "The tension rises by forty five times nought point nought two eight, about one point two newtons. The frequency changes by half that fraction. So it rises by nought point nine per cent, about a seventh of a semitone. That's why guitarists wobble the string." } ] },
        { k: 'sum', p: ['Small $x$: $(1+x)^n \\approx 1+nx$, with a bracket that starts at $1$', 'Powers multiply percentages: $\\dfrac{\\delta y}{y} = n\\dfrac{\\delta x}{x}$; uncertainties add', 'Estimate in layers, one significant figure, every guess written down', 'No formula? Balance the units, or find the gradient of a log–log graph', 'Test limits. If the first terms cancel, keep the next'],
          n: "Let's put it all together. When something's small, one plus x to the n is one plus n x. Powers multiply percentages. Estimates come in layers you can defend. Units and log graphs find formulas nobody taught you. Limits catch your slips. And when everything cancels, look one term further. There might be a hundred metres hiding there." },
      ] },
    ],
  });
})();
