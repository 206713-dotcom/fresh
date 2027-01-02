// BPhO Round 0, 3.3: forces, slopes and pulleys. Long video lesson (format: beyond/FORMAT.md section 7). Everything here is our own.
// Colours: weight rose, string and normal force lime, pushes and friction gold, acceleration violet, bodies blue.
(function () {
  const L = n => `(t-${n}*floor(t/${n}))`, mn = (a, b) => `(((${a})+(${b})-abs((${a})-(${b})))/2)`, mx = (a, b) => `(((${a})+(${b})+abs((${a})-(${b})))/2)`;
  const text = (x, y, s, col, at, o) => Object.assign({ t: 'text', x, y, s, col, at }, o), line = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, at }, o), arrow = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, at }, o);
  const box = (x, y, w, h, col, at, o) => Object.assign({ t: 'art', x, y, at, paths: [{ d: `M${-w / 2} ${-h}H${w / 2}V0H${-w / 2}Z`, fill: 'rgba(140,200,255,.16)', col: col || 'blue' }] }, o);
  const cart = (x, y, at, o) => Object.assign({ t: 'art', x, y, at, paths: [{ d: 'M-36 -36H36V-10H-36Z', fill: 'rgba(140,200,255,.18)', col: 'blue' }, { d: 'M-29 -7a7 7 0 1 0 14 0a7 7 0 1 0 -14 0M15 -7a7 7 0 1 0 14 0a7 7 0 1 0 -14 0', fill: '#0a1914', col: 'blue' }] }, o);
  // trolley on a table, its string over a pulley, a hanging mass: q is how far it has moved
  const pulled = (x0, y, xp, q, at, o) => [cart(`${x0}+${q}`, y, at, o), line(`${x0 + 36}+${q}`, y - 23, xp, y - 23, 'lime', at, o), line(xp + 12, y - 11, xp + 12, `${y + 20}+${q}`, 'lime', at, o), box(xp + 12, `${y + 56}+${q}`, 38, 36, 'rose', at, o)];
  const hand = (x0, y, q, at, o) => [cart(`${x0}+${q}`, y, at, o), arrow(`${x0 + 36}+${q}`, y - 23, `${x0 + 140}+${q}`, y - 23, 'gold', at, o)];
  const T1 = mn(L(6), 3.5);
  // a slope with sin 0.6 and cos 0.8: up the slope is (0.8, -0.6) on the board, out of it is (-0.6, -0.8)
  const S = (x, y, a, b) => [x + .8 * a - .6 * b, y - .6 * a - .8 * b], C0 = S(320, 350, 0, 27), to = (a, b, col, at, o) => { const e = S(C0[0], C0[1], a, b); return arrow(C0[0], C0[1], e[0], e[1], col, at, o); };
  const TF = L(10), push = `(14*${TF})`, X = `(650+6*${mx(TF + '-5.714', 0)}^2)`, slid = `((1+sign(${TF}-5.714))/2)`, fr = `(${push}*(1-${slid})+60*${slid})`;
  const TS = mn(L(5), 2), YL = '(300+85*cos(0.9*t))';
  const TA = mn(L(6), 3.5), TU = L(14), th = `((exp(0.56*${TU})-1)/(exp(0.56*${TU})+1))`, D = `(260*ln((exp(0.28*${TU})+exp(-0.28*${TU}))/2))`;
  // a ball thrown up at 45 m/s with drag proportional to the square of its speed, terminal velocity 30 m/s, g = 10: 2.948 s up, 3.583 s down, 53.0 m
  const TB = mn(L(9), 6.531), ua = `(${mx('2.948-' + TB, 0)}/3)`, da = `(${mx(TB + '-2.948', 0)}/3)`, thd = `((exp(2*${da})-1)/(exp(2*${da})+1))`, hB = `(53.04+90*ln(cos(${ua}))-90*ln((exp(${da})+exp(-${da}))/2))`, yB = `(430-5.2*${hB})`;
  const vB = `(30*tan(${ua})-30*${thd})`;

  BVL.add('b0-3-3', {
    title: 'Forces, slopes and pulleys',
    intro: 'Two trolleys, each pulled by ten newtons, and one beats the other by a factor of two. Choosing the right body explains it, and with it lifts, friction, slopes, trains, the Atwood machine and falling through air.',
    chapters: [
      { t: 'Two pulls of ten newtons', sub: 'And only one of them wins', s: [
        { k: 'draw', h: 'Same trolley, same ten newtons?',
          n: "Here are two identical trolleys, one kilogram each, on smooth tables. The top one is tied to a hanging mass, also one kilogram, so it weighs ten newtons. The bottom one is pulled by hand, with the string kept at ten newtons. Same trolley, same ten newtons. Now let go. The hand wins easily, with twice the acceleration. So where did half of the other pull go?",
          items: [
            line(60, 220, 800, 220, 'ink', 0), line(800, 220, 800, 300, 'ink', 0), line(60, 500, 780, 500, 'ink', 0),
            { t: 'circle', x: 820, y: 209, r: 12, col: 'ink', at: 1 }, line(800, 220, 814, 212, 'ink', 1),
            ...pulled(110, 220, 820, '0', 0, { until: 4 }), ...hand(110, 500, '0', 2, { until: 4 }).slice(1), cart(110, 500, 0, { until: 4 }),
            ...pulled(110, 220, 820, `18*${T1}^2`, 4), ...hand(110, 500, `36*${T1}^2`, 4),
            text(60, 150, 'pulled by a hanging $1\\,\\text{kg}$', 'rose', 1), text(864, 232, '$10\\,\\text{N}$', 'rose', 1),
            text(60, 430, 'pulled by hand, always $10\\,\\text{N}$', 'gold', 2),
            text(500, 430, 'twice the acceleration', 'violet', 5) ] },
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Say what scales show in a lift', 'Decide if a crate slips, and how a block moves on a slope', 'Solve trains, trolleys and pulleys in two short steps', 'Explain terminal velocity, and why down takes longer than up'],
          n: "By the end you'll answer that in ten seconds. On the way: lifts, friction, slopes, pulleys and falling through air. We'll use ten for g, because Round Zero takes your calculator away." },
      ] },

      { t: 'Choose a body', sub: 'Three laws, used as tools', s: [
        { k: 'draw', h: 'Who pushes whom?',
          n: "A book lies on a table. The Earth pulls it down. The table pushes it up. Those two are equal, so you might call them a third law pair. They're not! Swap the names instead. The Earth pulls the book, so the book pulls the Earth. The table pushes the book, so the book pushes the table. Each pair is one kind of force, on two different bodies.",
          items: [
            line(80, 330, 440, 330, 'ink', 0, { w: 4 }), line(120, 330, 120, 480, 'ink', 0), line(400, 330, 400, 480, 'ink', 0), box(260, 329, 150, 46, 'blue', 0), text(195, 306, 'book', 'blue', 0, { px: 18, al: 'l' }),
            arrow(280, 306, 280, 440, 'rose', 1), text(294, 420, 'weight', 'rose', 1), arrow(260, 283, 260, 150, 'lime', 2), text(276, 166, 'table pushes', 'lime', 2),
            { t: 'strike', x1: 70, y1: 225, x2: 235, y2: 190, at: 4, w: 3, until: 5 }, text(70, 208, 'a pair?', 'dim', 3, { until: 5 }),
            { t: 'boxes', at: 6, px: 18, list: [{ x: 590, y: 200, w: 190, h: 66, s: 'Earth pulls book', col: 'rose' }, { x: 840, y: 200, w: 190, h: 66, s: 'book pulls Earth', col: 'rose' }], links: [{ a: 0, b: 1, col: 'rose' }] },
            { t: 'boxes', at: 7, px: 18, list: [{ x: 590, y: 350, w: 190, h: 66, s: 'table pushes book', col: 'lime' }, { x: 840, y: 350, w: 190, h: 66, s: 'book pushes table', col: 'lime' }], links: [{ a: 0, b: 1, col: 'lime' }] },
            text(715, 268, 'gravity', 'dim', 8, { al: 'c', px: 18 }), text(715, 418, 'contact', 'dim', 8, { al: 'c', px: 18 }) ] },
        { k: 'eq', h: 'The first law, used backwards',
          lines: ['\\text{constant velocity} \\;\\Rightarrow\\; \\textstyle\\sum F = 0', '\\text{accelerating} \\;\\Rightarrow\\; \\textstyle\\sum F = ma', '\\text{one body, every force on it}'], box: 1,
          note: 'How fast it moves does not matter. Whether the velocity is changing does.',
          n: "So choose one body, and draw only the forces on it. Then ask one question. Is its velocity changing? If it's steady, the forces balance, however fast it goes. If it's changing, the resultant force is m a." },
        { k: 'q', q: 'A parachutist, $90\\,\\text{kg}$ with all her kit, comes down at a steady $6\\,\\text{m s}^{-1}$. The total drag on her is',
          qn: 'A parachutist, ninety kilograms with her kit, comes down at a steady six metres per second. What is the drag on her?',
          o: ['$0$', '$540\\,\\text{N}$', 'a little less than $900\\,\\text{N}$', '$900\\,\\text{N}$'], c: 3, a: 'Exactly $900\\,\\text{N}$',
          w: ['Steady velocity: the forces balance', 'Weight $= 90\\times10 = 900\\,\\text{N}$, so drag is $900\\,\\text{N}$', 'C says "she moves down, so down must win". It does not: then she would speed up', '$540$ is mass times speed, which is not a force'],
          an: "Nine hundred newtons, exactly her weight. Steady means balanced. The tempting answer is a little less, because she's moving down. But if the weight won, even slightly, she'd be speeding up." },
      ] },

      { t: 'Lifts', sub: 'What the scales really show', s: [
        { k: 'draw', h: 'You feel the floor, not your weight',
          n: "Stand on scales in a lift. Your weight, in rose, never changes. The push of the floor, in green, does, and that push is what the scales show. At the bottom the lift starts upwards, the floor has to win, and you feel heavy. Halfway up you're moving fastest, yet the scales show your normal weight. Near the top you slow down, the floor eases off, and you feel light.",
          items: [
            { t: 'rect', x: 90, y: 112, w: 210, h: 410, col: 'dim', at: 0, lw: 1.6 },
            { t: 'art', x: 195, y: YL, at: 0, paths: [{ d: 'M-75 -85H75V75H-75Z', fill: 'rgba(140,200,255,.08)', col: 'ink' }, { d: 'M-34 68H34V75H-34Z', fill: '#9fb3a4' }, { d: 'M-22 67V12Q-22 -14 0 -14Q22 -14 22 12V67Z', fill: '#4f7fae' }, { d: 'M-15 -32a15 15 0 1 0 30 0a15 15 0 1 0 -30 0', fill: '#e6bd98' }] },
            arrow(160, `${YL}+20`, 160, `${YL}+95`, 'rose', 0), arrow(232, `${YL}+66`, 232, `${YL}+66-(75+30*cos(0.9*t))`, 'lime', 0), arrow(345, 300, 345, '300-70*cos(0.9*t)', 'violet', 0),
            text(362, 300, '$a$', 'violet', 0), text(335, 405, 'weight $mg$', 'rose', 1, { px: 18 }), text(335, 440, 'floor $N$', 'lime', 2, { px: 18 }),
            { t: 'graph', x: 480, y: 160, w: 400, h: 300, xr: [0, 13.96], yr: [0, 130], fns: [{ f: '75+30*cos(0.9*x)', col: 'lime' }], guides: [{ y: 75, col: 'rose' }], trace: { f: 0, x: 't-13.963*floor(t/13.963)' }, at: 0 },
            text(496, 138, 'scales show', 'lime', 2, { px: 18 }), text(880, 484, 'time', 'dim', 0, { px: 17, al: 'r' }), text(890, 287, '$mg$', 'rose', 1),
            text(680, 196, 'heavy', 'gold', 3, { al: 'c', px: 18 }), text(580, 384, 'light', 'gold', 5, { al: 'c', px: 18 }) ] },
        { k: 'eq', h: 'The lift equation',
          lines: ['N - mg = ma', 'N = m(g + a)', '\\text{falling freely: } a = -g \\;\\Rightarrow\\; N = 0'], box: 1,
          note: '$a$ is positive upwards. The direction of motion does not appear anywhere.',
          n: 'Up is positive. The floor minus the weight is m a, so N is m times g plus a. It never asks which way the lift is moving. And if the cable snaps, a is minus g, N is zero, and you float. Not for long.' },
        { k: 'q', q: 'A $50\\,\\text{kg}$ student stands on scales in a lift. They show $400\\,\\text{N}$. The lift could be',
          qn: 'A fifty kilogram student stands on scales in a lift, and they show four hundred newtons. What could the lift be doing?',
          o: ['going up and slowing down', 'going up at a steady speed', 'going up and speeding up', 'going down and slowing down'], c: 0, a: 'Going up and slowing down',
          w: ['$400 < 500$: the acceleration is downwards', '$500 - 400 = 50a$, so $a = 2\\,\\text{m s}^{-2}$ down', 'Going up and slowing down has a downward acceleration', 'C and D both accelerate upwards: the scales would show more than $500\\,\\text{N}$'],
          an: "Going up and slowing down. Her weight is five hundred, so the floor is losing, and the acceleration is down, at two metres per second squared. Going up and slowing fits. Speeding up on the way up, and slowing on the way down, both accelerate upwards, so those would show more than five hundred." },
      ] },

      { t: 'Friction and slopes', sub: 'Friction gives what is asked', s: [
        { k: 'draw', h: 'Push harder and harder',
          n: "A twenty kilogram crate, and you push it gently. Nothing happens, so friction equals your push. Push harder, and friction grows to match. At eighty newtons it can give no more, and the crate slips. Now friction drops to sixty, and stays there, however hard you push. So mu N is a limit. It isn't the answer until something slips.",
          items: [
            { t: 'graph', x: 110, y: 150, w: 360, h: 320, xr: [0, 145], yr: [0, 100], xt: [[80, '80 N']], yt: [[60, '60 N'], [80, '80 N']], fns: [{ f: 'x*(1-sign(x-80))/2+60*(1+sign(x-80))/2', col: 'gold' }], guides: [{ x: 80, y1: 80 }], trace: { f: 0, x: `14*${TF}` }, at: 0 },
            text(122, 128, 'friction', 'gold', 0, { px: 18 }), text(470, 510, 'push', 'rose', 0, { px: 18, al: 'r' }),
            line(530, 400, 930, 400, 'ink', 0), box(X, 399, 90, 76, 'blue', 0), arrow(`${X}-46-${push}`, 356, `${X}-46`, 356, 'rose', 0), arrow(X, 420, `${X}-${fr}`, 420, 'gold', 0),
            text(740, 270, 'push', 'rose', 0, { px: 18, al: 'c' }), text(740, 300, 'friction', 'gold', 1, { px: 18, al: 'c' }),
            text(290, 190, 'slips', 'ink', 3, { px: 18 }), text(740, 480, '$\\mu N$ is a limit, not a value', 'ink', 5, { al: 'c' }) ] },
        { k: 'draw', h: 'On a slope, turn your axes',
          n: "On a slope, a block can only move along it. So measure along the slope, and straight into it. The surface pushes straight out: that's N. Only the weight points the wrong way, so split it. Into the slope, m g cos theta, and N balances that. Along the slope, m g sine theta, and that's what pulls it down. Friction acts against the sliding. Mix them up? Flatten the slope. The part along it must vanish, and sine of nought is nought.",
          items: [
            { t: 'path', pts: [[120, 500], [520, 500], [520, 200]], close: true, col: 'ink', fill: 'rgba(228,238,178,.05)', at: 0 }, { t: 'angle', x: 120, y: 500, r: 70, a0: 0, a1: .6435, col: 'dim', at: 0 }, text(200, 474, '$\\theta$', 'dim', 0),
            { t: 'art', x: 320, y: 349, rot: -36.87, at: 0, paths: [{ d: 'M-38 -54H38V0H-38Z', fill: 'rgba(140,200,255,.18)', col: 'blue' }] },
            arrow(600, 180, 680, 120, 'dim', 1, { w: 2 }), arrow(600, 180, 648, 244, 'dim', 1, { w: 2 }), text(690, 122, 'along', 'dim', 1, { px: 18 }), text(660, 244, 'into', 'dim', 1, { px: 18 }),
            to(0, 150, 'lime', 2), text(188, 196, '$N$', 'lime', 2), to(-93, -124, 'rose', 3), text(318, 480, '$mg$', 'rose', 3),
            to(0, -124, 'rose', 4, { w: 2.2 }), text(392, 424, '$mg\\cos\\theta$', 'rose', 4), to(-93, 0, 'rose', 5, { w: 2.2 }), text(226, 370, '$mg\\sin\\theta$', 'rose', 5, { al: 'r' }),
            to(130, 0, 'gold', 6), text(420, 232, 'friction', 'gold', 6, { al: 'r' }),
            text(600, 330, '$N = mg\\cos\\theta$', 'lime', 4.5), text(600, 385, 'sliding down:', 'dim', 6.5, { px: 18 }), text(600, 425, '$a = g(\\sin\\theta - \\mu\\cos\\theta)$', 'violet', 6.5), text(600, 480, 'flat: $\\sin 0 = 0$', 'gold', 9) ] },
        { k: 'calc', h: 'Down a rough slope', q: 'A slope is $8\\,\\text{m}$ long, with $\\sin\\theta = 0.6$ and $\\cos\\theta = 0.8$. A block is released at the top, where $\\mu = 0.25$. How long does it take to reach the bottom?',
          qn: 'A slope is eight metres long, with sine theta zero point six and cosine zero point eight. Mu is zero point two five. A block is released at the top. How long does it take to slide down?',
          fig: [
            { t: 'path', pts: [[580, 460], [900, 460], [900, 220]], close: true, col: 'ink', fill: 'rgba(228,238,178,.05)' },
            { t: 'art', x: `864-60*${TS}^2`, y: `247+45*${TS}^2`, rot: -36.87, paths: [{ d: 'M-20 -30H20V0H-20Z', fill: 'rgba(140,200,255,.2)', col: 'blue' }] },
            { t: 'brace', x1: 828, y1: 199, x2: 588, y2: 379 }, text(690, 270, '$8\\,\\text{m}$', 'ink', undefined, { al: 'r' }), text(740, 490, '$\\sin\\theta = 0.6$, $\\cos\\theta = 0.8$', 'dim', undefined, { al: 'c', px: 18 }) ],
          steps: [
            { s: '$a = g(\\sin\\theta - \\mu\\cos\\theta)$', why: 'the mass cancels: none was given', n: "Nobody told us the mass, and that's a hint. It cancels. The acceleration is g times sine theta minus mu cosine theta." },
            { s: '$a = 10(0.6 - 0.2) = 4\\,\\text{m s}^{-2}$', why: '$0.25\\times0.8 = 0.2$', n: 'A quarter of zero point eight is zero point two. So a is ten times zero point four: four metres per second squared.' },
            { s: '$8 = \\tfrac12\\times4\\times t^2 \\;\\Rightarrow\\; t = 2\\,\\text{s}$', why: 'from rest, $s = \\tfrac12at^2$', n: 'From rest, eight is a half times four times t squared. So t squared is four, and it takes two seconds. Clean numbers are a good sign in Round Zero.' } ] },
        { k: 'q', q: 'A $2\\,\\text{kg}$ block rests on a $30^\\circ$ slope. The coefficient of static friction is $0.8$. The friction on it is about',
          qn: 'A two kilogram block rests on a thirty degree slope. The coefficient of static friction is zero point eight. What is the friction on it?',
          o: ['$14\\,\\text{N}$', '$10\\,\\text{N}$', '$16\\,\\text{N}$', '$17\\,\\text{N}$'], c: 1, a: '$10\\,\\text{N}$',
          fig: [ { t: 'path', pts: [[590, 440], [900, 440], [900, 261]], close: true, col: 'ink', fill: 'rgba(228,238,178,.05)' }, { t: 'art', x: 745, y: 350, rot: -30, paths: [{ d: 'M-30 -42H30V0H-30Z', fill: 'rgba(140,200,255,.2)', col: 'blue' }] }, { t: 'angle', x: 590, y: 440, r: 60, a0: 0, a1: .5236, col: 'dim' }, text(660, 418, '$30^\\circ$', 'dim', undefined, { px: 18 }), text(735, 290, '$2\\,\\text{kg}$', 'blue', undefined, { al: 'r' }) ],
          w: ['It is at rest, so friction balances $mg\\sin30^\\circ$', '$20\\times\\tfrac12 = 10\\,\\text{N}$', '$14\\,\\text{N}$ is $\\mu N$: the most it *could* be', '$17\\,\\text{N}$ is $mg\\cos30^\\circ$, and $16\\,\\text{N}$ is $\\mu mg$'],
          an: "Ten newtons. It's at rest, so friction only has to balance the weight along the slope: twenty times a half. Fourteen is mu N, the most friction could give. The block never asked for that much." },
      ] },

      { t: 'The whole system first', sub: 'Trains, trolleys and the puzzle', s: [
        { k: 'draw', h: 'One train, then one truck',
          n: "Three trolleys, joined by strings, on a smooth floor. You pull with twenty four newtons. Step one: treat all three as one body. Six kilograms, twenty four newtons, so a is four. The strings don't count, because they pull equally both ways. Step two: choose the part with the fewest forces. The last string pulls three kilograms only: twelve newtons. The first string drags five kilograms: twenty newtons. The pull in a string depends on the mass behind it.",
          items: [
            line(70, 330, 900, 330, 'ink', 0), box(200, 329, 150, 90, 'blue', 0), box(420, 329, 116, 74, 'blue', 0), box(600, 329, 84, 58, 'blue', 0), line(275, 305, 362, 305, 'lime', 0, { w: 4 }), line(478, 305, 558, 305, 'lime', 0, { w: 4 }),
            text(200, 285, '$3\\,\\text{kg}$', 'ink', 0, { al: 'c' }), text(420, 292, '$2\\,\\text{kg}$', 'ink', 0, { al: 'c' }), text(600, 300, '$1\\,\\text{kg}$', 'ink', 0, { al: 'c' }),
            arrow(642, 300, 800, 300, 'gold', 1), text(720, 272, '$24\\,\\text{N}$', 'gold', 1, { al: 'c' }),
            { t: 'hl', x: 112, y: 220, w: 542, h: 122, at: 2, until: 5 }, text(112, 390, '1. all of it: $a = \\dfrac{24}{6} = 4\\,\\text{m s}^{-2}$', 'violet', 3),
            { t: 'hl', x: 112, y: 224, w: 176, h: 118, at: 5, until: 7 }, text(318, 268, '$12\\,\\text{N}$', 'lime', 6, { al: 'c' }), text(112, 445, '2. last string: $3\\times4 = 12\\,\\text{N}$', 'lime', 6),
            { t: 'hl', x: 112, y: 224, w: 376, h: 118, at: 7 }, text(520, 268, '$20\\,\\text{N}$', 'lime', 7, { al: 'c' }), text(112, 490, '    first string: $5\\times4 = 20\\,\\text{N}$', 'lime', 7),
            text(560, 445, 'tension $\\propto$ mass behind it', 'gold', 8) ] },
        { k: 'calc', h: 'The opening puzzle', q: 'A $1\\,\\text{kg}$ trolley on a smooth table is pulled by a hanging $1\\,\\text{kg}$ mass. Find its acceleration and the tension in the string.',
          qn: 'Now the puzzle. A one kilogram trolley on a smooth table is pulled by a hanging one kilogram mass. Find the acceleration, and the tension.',
          fig: [ line(570, 260, 850, 260, 'ink'), line(850, 260, 850, 340, 'ink'), { t: 'circle', x: 866, y: 249, r: 12, col: 'ink' }, line(850, 260, 860, 252, 'ink'),
            ...pulled(620, 260, 866, `12*${T1}^2`), text(590, 190, '$1\\,\\text{kg}$', 'blue'), text(842, 380, '$1\\,\\text{kg}$', 'rose', undefined, { al: 'r' }), arrow(700, 300, 770, 300, 'violet', undefined, { step: 0 }), text(735, 325, '$a$', 'violet', undefined, { al: 'c', step: 0 }) ],
          steps: [
            { s: 'All of it: $10 = (1 + 1)a$, so $a = 5\\,\\text{m s}^{-2}$', why: 'one outside force drives two kilograms', n: 'Whole system first. The only outside force along the motion is the hanging weight, ten newtons. But it has to move both masses, two kilograms. So a is five.' },
            { s: 'The trolley: $T = 1\\times5 = 5\\,\\text{N}$', why: 'only the string pulls it', n: 'Now the trolley alone. Only the string pulls it, so the tension is one times five: five newtons. There is the missing half!' },
            { s: 'Check the hanging mass: $10 - 5 = 1\\times5$', why: 'the other five newtons make it fall', n: 'Where did the rest go? Into the hanging mass. Ten minus five leaves five newtons, just enough to make one kilogram fall at five.' } ] },
        { k: 'tip', warn: true, h: 'The tension trap', wrong: 'The tension equals the weight that hangs on the string.',
          p: 'Only if that weight is not accelerating. Falling faster and faster: $T < mg$. Pulled up faster and faster: $T > mg$.',
          n: 'This is the trap of the whole topic: the tension equals the hanging weight. Cross it out. It is true only when the mass is not accelerating. If it is speeding up downwards, the string must be losing, so T is less than m g.', strikeAt: 1 },
        { k: 'q', q: 'An engine pulls four identical trucks along a smooth track with a force $F$ on the first. The tension in the coupling between the first and the second truck is',
          qn: 'An engine pulls four identical trucks along a smooth track, with a force F on the first. What is the tension between the first and second trucks?',
          o: ['$\\tfrac14F$', '$\\tfrac12F$', '$\\tfrac34F$', '$F$'], c: 2, a: '$\\tfrac34F$',
          fig: [ line(570, 320, 940, 320, 'ink'), ...[600, 680, 760, 840].map(x => box(x, 319, 58, 50, 'blue')), ...[629, 709, 789].map(x => line(x, 300, x + 22, 300, 'lime', undefined, { w: 4 })), arrow(869, 298, 925, 298, 'gold'), text(900, 268, '$F$', 'gold', undefined, { al: 'c' }), arrow(800, 380, 800, 316, 'dim', undefined, { w: 2 }), text(800, 398, '?', 'gold', undefined, { al: 'c' }) ],
          w: ['Three of the four trucks are behind that coupling', 'Same acceleration, three quarters of the mass: $\\tfrac34F$', '$\\tfrac14F$ is the *last* coupling', '$F$ would leave nothing to accelerate the first truck'],
          an: "Three quarters of F, because three of the four trucks are behind that coupling. A quarter is the last coupling." },
      ] },

      { t: 'The Atwood machine', sub: 'Two masses, one string, one pulley', s: [
        { k: 'draw', h: 'Three against two',
          n: "Two masses hang over a light, smooth pulley: three kilograms and two. Let go, and the heavier one wins. What drives them? The difference in weight, thirty minus twenty: ten newtons. What has to move? All of it, five kilograms. So a is two metres per second squared. The light one rises, so T is more than twenty. The heavy one falls, so T is less than thirty. Before any sum, you know it lies between them.",
          items: [
            line(200, 108, 400, 108, 'ink', 0, { w: 4 }), line(300, 108, 300, 165, 'ink', 0), { t: 'circle', x: 300, y: 165, r: 42, col: 'ink', at: 0 }, { t: 'circle', x: 300, y: 165, r: 4, col: 'ink', fill: 'ink', at: 0 },
            line(258, 165, 258, `255+12*${TA}^2`, 'dim', 0), line(342, 165, 342, `402-12*${TA}^2`, 'dim', 0),
            box(258, `305+12*${TA}^2`, 56, 50, 'blue', 0), box(342, `440-12*${TA}^2`, 44, 38, 'blue', 0),
            arrow(258, `255+12*${TA}^2`, 258, `195+12*${TA}^2`, 'lime', 0), arrow(342, `402-12*${TA}^2`, 342, `342-12*${TA}^2`, 'lime', 0), arrow(258, `305+12*${TA}^2`, 258, `365+12*${TA}^2`, 'rose', 0), arrow(342, `440-12*${TA}^2`, 342, `480-12*${TA}^2`, 'rose', 0),
            text(205, 290, '$3\\,\\text{kg}$', 'blue', 0, { al: 'r' }), text(390, 430, '$2\\,\\text{kg}$', 'blue', 0), arrow(170, 330, 170, 390, 'violet', 1), arrow(430, 390, 430, 330, 'violet', 1), text(150, 360, '$a$', 'violet', 1, { al: 'r' }), text(446, 360, '$a$', 'violet', 1),
            text(530, 170, 'drives it: $30 - 20 = 10\\,\\text{N}$', 'rose', 3), text(530, 225, 'has to move: $3 + 2 = 5\\,\\text{kg}$', 'blue', 5), text(530, 285, '$a = \\dfrac{10}{5} = 2\\,\\text{m s}^{-2}$', 'violet', 6),
            text(530, 360, 'light one rises: $T > 20\\,\\text{N}$', 'lime', 7), text(530, 405, 'heavy one falls: $T < 30\\,\\text{N}$', 'lime', 8), text(530, 460, '$20\\,\\text{N} < T < 30\\,\\text{N}$', 'gold', 9) ] },
        { k: 'eq', h: 'In symbols', lines: ['a = \\frac{(m_1 - m_2)g}{m_1 + m_2}', 'T = m_2(g + a) = m_1(g - a)', 'T = 2(10 + 2) = 3(10 - 2) = 24\\,\\text{N}'], box: 0,
          note: 'Test it: equal masses give $a = 0$. With $m_2 = 0$, $a = g$.',
          n: 'In symbols, the difference over the sum, times g. Then the tension from one mass, and the other mass to check it. Here both give twenty four newtons. And test the extremes. Equal masses, and nothing moves. Take one mass away, and the other falls freely.' },
        { k: 'calc', h: 'What does the ceiling feel?', q: 'Masses of $7\\,\\text{kg}$ and $3\\,\\text{kg}$ hang over a light smooth pulley fixed to the ceiling. They are released. What force does the ceiling feel?',
          qn: 'Seven kilograms and three kilograms hang over a light pulley fixed to the ceiling, and are released. What force does the ceiling feel?',
          fig: [ line(660, 125, 840, 125, 'ink', undefined, { w: 4 }), line(750, 125, 750, 185, 'ink'), { t: 'circle', x: 750, y: 185, r: 40, col: 'ink' }, line(710, 185, 710, 330, 'dim'), line(790, 185, 790, 300, 'dim'), box(710, 394, 66, 64, 'blue'), box(790, 340, 46, 40, 'blue'), text(660, 365, '$7\\,\\text{kg}$', 'blue', undefined, { al: 'r' }), text(828, 322, '$3\\,\\text{kg}$', 'blue'),
            arrow(710, 210, 710, 275, 'lime', undefined, { step: 2 }), arrow(790, 210, 790, 275, 'lime', undefined, { step: 2 }), text(690, 250, '$T$', 'lime', undefined, { al: 'r', step: 2 }), text(810, 250, '$T$', 'lime', undefined, { step: 2 }) ],
          steps: [
            { s: '$a = \\dfrac{70 - 30}{10} = 4\\,\\text{m s}^{-2}$', why: 'difference in weight over total mass', n: 'Difference over total. Seventy minus thirty is forty, over ten kilograms: four metres per second squared.' },
            { s: '$T = 3(10 + 4) = 42\\,\\text{N}$', why: 'check: $7(10 - 4) = 42\\,\\text{N}$', n: 'The light mass: three times fourteen, forty two newtons. The heavy one agrees: seven times six.' },
            { s: 'Ceiling: $2T = 84\\,\\text{N}$', why: 'the string pulls the pulley down on both sides', n: 'The string pulls down on both sides of the pulley, so the ceiling holds twice that, eighty four newtons. The total weight is a hundred! It is less because, on the whole, the mass is falling.' } ] },
        { k: 'q', q: 'Masses $m_1$ and $m_2$ hang over a light smooth pulley and are released. Which expression could be the tension?',
          qn: 'Masses m one and m two hang over a light pulley and are released. Which expression could be the tension? Do not derive it. Test each one.',
          o: ['$\\tfrac12(m_1 + m_2)g$', '$\\dfrac{2m_1m_2g}{m_1 + m_2}$', '$(m_1 - m_2)g$', '$\\dfrac{m_1m_2g}{m_1 + m_2}$'], c: 1, a: '$T = \\dfrac{2m_1m_2g}{m_1 + m_2}$',
          w: ['Equal masses: nothing moves, so $T = mg$. C gives $0$, D gives $\\tfrac12mg$: both out', 'Take $m_2 = 0$: free fall, so $T = 0$. A gives $\\tfrac12m_1g$: out', 'B passes both tests'],
          an: 'B, and you can find it with two tests. Make the masses equal. Nothing moves, so T should be m g. C gives nought and D gives half of it, so they go. Now make one mass zero. The other falls freely, so T should be zero, and A fails. B is the last one standing.' },
      ] },

      { t: 'Falling through air', sub: 'A force that grows with speed', s: [
        { k: 'draw', h: 'How to stop accelerating',
          n: "A skydiver steps out. At first there's only her weight, and she accelerates at g. The graph starts as steep as free fall. But as she speeds up, drag grows. The resultant shrinks, so the gradient shrinks too. In the end drag equals weight, the resultant is zero, and the speed stays put. That's terminal velocity: two large forces that balance, not no force.",
          items: [
            ...[0, 1, 2, 3, 4, 5].map(i => { const y = `(530-(${D}+${i * 72}-430*floor((${D}+${i * 72})/430)))`; return line([90, 340, 130, 370, 80, 350][i], y, [90, 340, 130, 370, 80, 350][i], `${y}+${26}`, 'dim', 0, { w: 2 }); }),
            { t: 'person', x: 230, y: 300, s: .9, col: 'blue', face: 'flat', at: 0 }, arrow(230, 358, 230, 458, 'rose', 1), text(246, 440, 'weight', 'rose', 1), arrow(230, 258, 230, `258-100*${th}^2`, 'lime', 0), text(246, 180, 'drag', 'lime', 3),
            { t: 'graph', x: 500, y: 150, w: 380, h: 310, xr: [0, 20], yr: [0, 60], yt: [[50, '50']], fns: [{ f: '50*(exp(0.4*x)-1)/(exp(0.4*x)+1)', col: 'blue' }, { f: '10*x', a: 0, b: 5.6, col: 'rose', dash: [6, 6], w: 2 }], guides: [{ y: 50 }], trace: { f: 0, x: `1.4*${TU}` }, at: 0 },
            text(512, 126, 'speed / m s$^{-1}$', 'blue', 0, { px: 18 }), text(880, 484, 'time', 'dim', 0, { px: 17, al: 'r' }), text(622, 172, 'free fall', 'rose', 2, { px: 18 }), text(790, 232, 'terminal velocity', 'gold', 6, { al: 'c', px: 18 }), text(690, 330, 'the gradient', 'violet', 4, { px: 18 }), text(690, 358, 'is her acceleration', 'violet', 4, { px: 18 }) ] },
        { k: 'draw', h: 'Up is quicker than down',
          n: "Now throw a ball straight up, in air. On the way up, drag and weight both point down, so it stops in a hurry. On the way down, drag fights the weight, so it gathers speed slowly. Same height, smaller acceleration, more time. This ball takes two point nine seconds up, and three point six down. In Round Zero you need the reason, not the numbers.",
          items: [
            line(80, 444, 300, 444, 'dim', 0, { dash: [6, 6], w: 1.6 }), { t: 'circle', x: 180, y: yB, r: 13, col: 'blue', fill: 'rgba(140,200,255,.35)', at: 0 },
            arrow(180, yB, 180, `${yB}+40`, 'rose', 0), arrow(206, yB, 206, `${yB}+40*tan(${ua})^2-40*${thd}^2`, 'lime', 0, { hs: 9 }), text(262, 200, 'weight', 'rose', 1, { px: 18 }), text(262, 230, 'drag', 'lime', 1, { px: 18 }),
            { t: 'graph', x: 420, y: 140, w: 450, h: 350, xr: [0, 7], yr: [-32, 50], xt: [], yt: [], fns: [{ f: '30*tan((2.948-x)/3)', a: 0, b: 2.948, col: 'gold', fill: 'rgba(232,189,98,.18)' }, { f: '-30*(exp(2*(x-2.948)/3)-1)/(exp(2*(x-2.948)/3)+1)', a: 2.948, b: 6.531, col: 'violet', fill: 'rgba(201,180,255,.18)' }], at: 0 },
            { t: 'mover', x: `420+450/7*${TB}`, y: `${140 + 350 * 50 / 82}-350/82*${vB}`, r: 7, at: 0 },
            text(434, 118, 'velocity', 'dim', 0, { px: 18 }), text(886, 330, 'time', 'dim', 0, { px: 17, al: 'l' }),
            text(520, 205, 'up: $2.9\\,\\text{s}$', 'gold', 4), text(700, 480, 'down: $3.6\\,\\text{s}$', 'violet', 4, { al: 'l' }), text(640, 250, 'equal areas: same height', 'ink', 3, { px: 18 }) ] },
        { k: 'q', q: 'A ball is falling at half its terminal velocity. The drag on it is proportional to the square of its speed. Its acceleration is',
          qn: 'A ball is falling at half its terminal velocity, and drag goes as the square of the speed. What is its acceleration?',
          o: ['$2.5\\,\\text{m s}^{-2}$', '$5\\,\\text{m s}^{-2}$', '$10\\,\\text{m s}^{-2}$', '$7.5\\,\\text{m s}^{-2}$'], c: 3, a: '$7.5\\,\\text{m s}^{-2}$',
          w: ['At terminal velocity, drag $= mg$', 'Half the speed: a quarter of the drag, $\\tfrac14mg$', 'Left over: $\\tfrac34mg$, so $a = \\tfrac34g = 7.5\\,\\text{m s}^{-2}$', '$5$ is for drag proportional to speed; $2.5$ is the drag, not what is left'],
          an: 'Seven point five. At full terminal velocity drag equals the weight. At half the speed, drag is a quarter of it. That leaves three quarters to accelerate the ball. Five forgets the square, and two point five counts the drag, not what is left.' },
      ] },

      { t: 'Round 0 practice', sub: 'Kill options, then count', s: [
        { k: 'tip', h: 'Round 0: kill two options first',
          p: 'Equal masses? One mass zero? Slope flat, or vertical? An option that gives nonsense there is gone in five seconds. Nothing is taken off for a wrong answer, so never leave a blank.',
          n: 'Round Zero is twenty five questions in an hour: about two and a half minutes each. So before you calculate, push the problem to an extreme. Equal masses. One mass zero. The slope laid flat. Two options often die on the spot. And never leave a blank. A wrong answer costs nothing.' },
        { k: 'draw', h: 'Two blocks pushed up a slope',
          n: "This one looks horrible. You push two blocks up a rough slope, with a force F on the lower one. How hard do they press on each other? Angle, friction, two masses. But watch. Tilt the slope any way you like. Gravity holds back every kilogram equally, and so does friction. So neither can make one block lean on the other. Only F does that, and it's shared out by mass.",
          items: [
            line(80, 490, 520, 490, 'dim', 0, { w: 1.6, dash: [6, 6] }),
            { t: 'art', x: 80, y: 488, rot: '-(18-17*cos(0.7*t))', at: 1, paths: [{ d: 'M0 0H460', col: 'ink', w: 3 }, { d: 'M150 -56H216V-1H150Z', fill: 'rgba(140,200,255,.2)', col: 'blue' }, { d: 'M218 -84H318V-1H218Z', fill: 'rgba(246,165,138,.2)', col: 'rose' }, { d: 'M70 -28H144M132 -36L145 -28L132 -20', col: 'gold', w: 3.4 }] },
            text(600, 170, 'lower block $A$', 'blue', 1), text(600, 205, 'upper block $B$', 'rose', 1), text(600, 240, 'push $F$', 'gold', 1),
            text(600, 310, 'angle: same per kg', 'dim', 6), text(600, 345, 'friction: same per kg', 'dim', 6), text(600, 425, '$R = \\dfrac{m_B}{m_A + m_B}\\,F$', 'lime', 8, { px: 24 }) ] },
        { k: 'tip', oly: true, h: 'Why the slope drops out',
          p: 'Let $k = g(\\sin\\theta + \\mu\\cos\\theta)$. Both blocks: $F = (m_A + m_B)(a + k)$. Upper block alone: $R = m_B(a + k)$. Divide: $\\dfrac{R}{F} = \\dfrac{m_B}{m_A + m_B}$.',
          n: 'The proof takes two lines. Call the pull back on each kilogram k. Both blocks together: F is the total mass times a plus k. The upper block alone: R is its own mass times the same a plus k. Divide, and the angle, the friction and even the acceleration are gone.' },
        { k: 'xq', ctx: 'In the style of Round 0, one mark each. A $4\\,\\text{kg}$ block on a level table is joined by a light string over a smooth light pulley to a hanging mass $m$. Between block and table $\\mu = 0.5$, still or sliding. $g = 10\\,\\text{m s}^{-2}$.',
          fig: [line(580, 340, 850, 340, 'ink'), line(850, 340, 850, 430, 'ink'), { t: 'circle', x: 868, y: 316, r: 14, col: 'ink' }, line(850, 340, 861, 325, 'ink'), box(660, 339, 84, 62, 'blue'), line(702, 302, 868, 302, 'lime'), line(882, 316, 882, 420, 'lime'), box(882, 466, 44, 46, 'rose'), text(660, 308, '$4\\,\\text{kg}$', 'ink', undefined, { al: 'c', px: 18 }), text(852, 446, '$m$', 'rose', undefined, { al: 'r' }), text(620, 366, '$\\mu = 0.5$', 'gold')],
          ctxn: 'Your turn, in the style of Round Zero. A four kilogram block on a level table is joined over a pulley to a hanging mass m. The coefficient of friction is zero point five, still or sliding.',
          parts: [
            { q: 'With $m = 1\\,\\text{kg}$ what is the friction?', qn: 'With m equal to one kilogram, what is the friction?', m: 1, a: ['A1 $10\\,\\text{N}$: at rest, so it matches the tension'], w: 'The limit is $0.5\\times40 = 20\\,\\text{N}$, and $10\\,\\text{N}$ is below it.', an: 'Ten newtons. The limit is twenty, the string asks for ten, so the block stays put and friction matches.' },
            { q: 'The largest $m$ that does not move it?', qn: 'What is the largest m that does not move it?', m: 1, a: ['A1 $2\\,\\text{kg}$: $10m = 20$'], an: 'Two kilograms, whose weight just reaches the limit of twenty newtons.' },
            { q: 'With $m = 6\\,\\text{kg}$ the acceleration is?', qn: 'With m equal to six kilograms, what is the acceleration?', m: 1, a: ['A1 $\\dfrac{60 - 20}{4 + 6} = 4\\,\\text{m s}^{-2}$'], an: 'Sixty minus twenty is forty, over ten kilograms: four metres per second squared.' },
            { q: 'And the tension then?', qn: 'And what is the tension then?', m: 1, a: ['A1 $6(10 - 4) = 36\\,\\text{N}$'], w: 'Check on the block: $36 - 20 = 4\\times4$.', an: 'Six times six: thirty six newtons. The block agrees. Thirty six minus twenty is sixteen, and that is four times four.' } ] },
        { k: 'sum', p: ['Choose one body; steady velocity means the forces balance', 'Lift: $N = m(g + a)$, whichever way it moves', 'Friction matches the push up to $\\mu N$; on a slope, split only the weight', 'Whole system for $a$, then one part for $T$', 'Terminal velocity: drag equals weight, not "no force"'],
          n: "OK, let's put it all together. Choose one body, and ask if its velocity is changing. In a lift, only the acceleration counts. Friction matches the push until it can't. Take the whole system for the acceleration, then one part for the tension. And that hanging kilogram? It had itself to move as well." },
      ] },
    ],
  });
})();
