// BPhO Round 2, 6.2: Light paths, lenses and least time. Video lesson script (format: beyond/FORMAT.md section 7).
// Colours: light gold, glass and water blue, what bends or costs time rose, results lime, angles violet.
(function () {
  const PI = Math.PI, f1 = x => +x.toFixed(1), f2 = x => +x.toFixed(2), f4 = x => +x.toFixed(4);
  // a straight-line table as one expression in u
  const table = (ts, xs, u) => {
    const s = ts.slice(1).map((t, i) => (xs[i + 1] - xs[i]) / (t - ts[i])), n = s.length, c = s.slice(1).map((v, i) => (v - s[i]) / 2), b = (s[0] + s[n - 1]) / 2;
    const a = xs[0] - b * ts[0] - c.reduce((q, v, i) => q + v * Math.abs(ts[0] - ts[i + 1]), 0);
    return `(${f4(a)}+(${f4(b)})*${u}` + c.map((v, i) => `+(${f4(v)})*abs(${u}-${f4(ts[i + 1])})`).join('') + ')';
  };
  const loop = T => `(t-${f4(T)}*floor(t/${f4(T)}))`;

  // the race: a lamp, a lens whose thickness at each height makes every route take the same time, and a card
  const LX = 480, LY = 310, LA = 370, LH = 150, LN = 1.65, TOT = 2 * Math.hypot(LA, LH), SP = 170;
  const thick = h => { let a = 0, b = 200; for (let i = 0; i < 50; i++) { const T = (a + b) / 2; (2 * Math.hypot(LA - T / 2, h) + LN * T < TOT) ? a = T : b = T; } return a; };
  const hs = Array.from({ length: 31 }, (_, i) => -LH + i * LH / 15), lens = hs.map(h => [f1(LX - thick(h) / 2), f1(LY + h)]).concat(hs.slice().reverse().map(h => [f1(LX + thick(h) / 2), f1(LY + h)]));
  const RU = loop(TOT / SP + 1.6), runners = [-146, -98, -49, 0, 49, 98, 146].map(h => { const T = thick(h), a = Math.hypot(LA - T / 2, h) / SP, g = LN * T / SP; return { t: 'mover', x: table([0, a, a + g, 2 * a + g, 9], [LX - LA, LX - T / 2, LX + T / 2, LX + LA, LX + LA], RU), y: table([0, a, a + g, 2 * a + g, 9], [LY, LY + h, LY + h, LY, LY], RU), r: 8, col: 'gold' }; });
  const routes = [-146, -98, -49, 0, 49, 98, 146].map(h => ({ t: 'path', pts: [[LX - LA, LY], [f1(LX - thick(h) / 2), LY + h], [f1(LX + thick(h) / 2), LY + h], [LX + LA, LY]], col: 'dim', w: 1.6 }));

  // the walker: the hut is 120 m from the road; 0.9 px a metre; the crossing point slides to and fro
  const WX = 470, WY = 440, WH = 200, K = WH / 120, wx = '(90+70*cos(0.7*t))';   // metres before the nearest point

  // a row of walkers turning: outer edge faster
  const QX = 480, QY = 720, QA = `(2.25-0.3*${loop(4.4)})`, row = [390, 425, 460, 495, 530];

  // one curved surface
  const SX = 470, SY = 310, SR = 300, Sh = 135, Ss = SR - Math.sqrt(SR * SR - Sh * Sh), cap = Array.from({ length: 31 }, (_, i) => { const a = (-34 + i * 68 / 30) * PI / 180; return [f1(SX + SR - SR * Math.cos(a)), f1(SY - SR * Math.sin(a))]; });

  // the mirror: parabola with its focus F
  const MX = 400, MY = 500, MF = 130, MS = 140, my = x => MY - x * x / (4 * MF), MU = loop(520 / MS + 1.5);
  const para = Array.from({ length: 41 }, (_, i) => { const x = -330 + i * 16.5; return [MX + x, f1(my(x))]; });
  const starl = [-300, -220, -140, -70, 70, 140, 220, 300].map(x => { const a = (my(x) - 110) / MS, b = 520 / MS; return { t: 'mover', x: table([0, a, b, 9], [MX + x, MX + x, MX, MX], MU), y: table([0, a, b, 9], [110, my(x), MY - MF, MY - MF], MU), r: 7, col: 'gold' }; });

  // a ray through a drop, at height b (an expression or a number) of the radius
  const drop = (b, cx, cy, R, inX, out, it = {}) => {
    const e = (f) => f, i = `asin(${b})`, r = `asin(0.75*(${b}))`, a1 = `(${f4(PI)}-${i})`, a2 = `(2*${r}-${i})`, a3 = `(4*${r}-${i}-${f4(PI)})`, P = a => [`${cx}+${R}*cos(${a})`, `${cy}-${R}*sin(${a})`], dn = `(4*${r}-2*${i}-${f4(PI)})`, A = P(a1), B = P(a2), C = P(a3);
    return [{ t: 'line', x1: inX, y1: A[1], x2: A[0], y2: A[1], col: 'gold', w: 3, ...it }, { t: 'line', x1: A[0], y1: A[1], x2: B[0], y2: B[1], col: 'gold', w: 3, ...it }, { t: 'line', x1: B[0], y1: B[1], x2: C[0], y2: C[1], col: 'gold', w: 3, ...it }, { t: 'line', x1: C[0], y1: C[1], x2: `${C[0]}+${out}*cos(${dn})`, y2: `${C[1]}-${out}*sin(${dn})`, col: 'gold', w: 3, ...it }];
  };
  const SB = '(0.5-0.49*cos(0.55*t))';
  const fish = 'M-20 0C-12 -12 8 -12 18 -2L30 -11L27 0L30 11L18 2C8 12 -12 12 -20 0Z';

  BVL.add('b2-6-2', {
    title: 'Light paths, lenses and least time',
    intro: 'Seven rays take seven different routes through a lens and finish in a dead heat. From that one idea come Snell\'s law, rays that bend in clear air, the fish in a round bowl, a telescope mirror made by spinning, and the 42 degrees of the rainbow.',
    chapters: [
      { t: 'A dead heat', sub: 'Seven routes, one time', s: [
        { k: 'draw', h: 'Who gets to the card first?',
          n: "A lamp, a card, and a fat piece of glass between them. Seven bits of light set off together, by seven different routes. Who wins? Nobody. It's a dead heat. The ones at the edge have further to go. The one in the middle wades through the most glass, and glass is slow. The shape of a lens is exactly what makes that race a draw.",
          items: [
            { t: 'path', pts: lens, close: true, col: 'blue', w: 3, at: 0 }, { t: 'circle', x: LX - LA, y: LY, r: 9, fill: 'gold', col: 'gold', at: 0 }, { t: 'line', x1: LX + LA, y1: 190, x2: LX + LA, y2: 430, col: 'ink', w: 5, at: 0 },
            { t: 'text', x: LX - LA, y: 350, s: 'lamp', al: 'c', px: 19, at: 0 }, { t: 'text', x: LX + LA, y: 456, s: 'card', al: 'c', px: 19, at: 0 }, { t: 'text', x: LX, y: 482, s: 'glass', al: 'c', px: 19, col: 'blue', at: 0 },
            ...routes.map(r => ({ ...r, at: 1 })), ...runners.map(r => ({ ...r, at: 1 })),
            { t: 'text', x: 250, y: 150, s: 'longer way round', al: 'c', px: 19, col: 'rose', at: 5 }, { t: 'text', x: 700, y: 150, s: 'more slow glass', al: 'c', px: 19, col: 'rose', at: 6 }, { t: 'arrow', x1: 650, y1: 168, x2: 522, y2: 288, col: 'rose', w: 2, at: 6 } ] },
        { k: 'pts', h: 'By the end of this lesson you can', at: [0, .5, 1, 1.5, 2],
          p: ['Get Snell\'s law from a nudge', 'Say how tightly a ray curves where $n$ changes', 'Design a surface by asking for a dead heat', 'Make a perfect mirror out of a spinning dish', 'Prove that a rainbow sits at $42^\\circ$'],
          n: "One idea does this whole lesson. Ask for equal times, and lenses, mirrors and mirages fall out." } ] },

      { t: 'Nudge the path', sub: 'Least time without calculus', s: [
        { k: 'draw', h: 'When do you leave the road?',
          n: "You're on a road, and there's a hut out in a field. You're quick on the road, and slow in the field. Where should you turn off? Watch the turning point slide. Somewhere in the middle, the time is least. And at the bottom of that curve, it's flat. Move a little either way, and the time doesn't change.",
          items: [
            { t: 'line', x1: 60, y1: WY, x2: 540, y2: WY, col: 'ink', w: 4, at: 0 }, { t: 'text', x: 70, y: 468, s: 'road: $2.5\\,\\text{m s}^{-1}$', px: 19, at: 1 }, { t: 'text', x: 70, y: 300, s: 'field: $1.5\\,\\text{m s}^{-1}$', px: 19, col: 'lime', at: 1 },
            { t: 'circle', x: WX, y: WY - WH, r: 9, fill: 'rose', col: 'rose', at: 0 }, { t: 'text', x: WX, y: 210, s: 'hut', al: 'c', px: 19, col: 'rose', at: 0 }, { t: 'line', x1: WX, y1: WY - WH + 12, x2: WX, y2: WY, col: 'dim', w: 1.6, dash: [5, 6], at: 0 },
            { t: 'line', x1: 70, y1: WY - 5, x2: `${WX}-${f4(K)}*${wx}`, y2: WY - 5, col: 'gold', w: 5, at: 3 }, { t: 'line', x1: `${WX}-${f4(K)}*${wx}`, y1: WY - 5, x2: WX - 4, y2: WY - WH + 8, col: 'gold', w: 5, at: 3 },
            { t: 'graph', x: 620, y: 170, w: 270, h: 250, xr: [0, 170], yr: [220, 245], fns: [{ f: '(400-x)/2.5+sqrt(x^2+14400)/1.5', col: 'gold' }], trace: { f: 0, x: wx }, xt: [[50, '50'], [90, '90'], [150, '150']], yt: [[224, '224'], [240, '240']], at: 3 },
            { t: 'text', x: 640, y: 135, s: 'time / s', px: 18, at: 3 }, { t: 'text', x: 760, y: 468, s: 'turn off this far before / m', al: 'c', px: 18, at: 3 } ] },
        { k: 'draw', h: 'Push the crossing point by a tiny step',
          n: "Now do it with light, crossing into glass. Push the crossing point along by a tiny step, delta. In the air, the path gets longer. By how much? Only the part of the step along the ray: delta sine theta one. In the glass it gets shorter, by delta sine theta two. Multiply each by its index, and for no change they must cancel. There's Snell's law, without one square root.",
          items: [
            { t: 'rect', x: 60, y: 310, w: 480, h: 200, fill: 'rgba(110,165,220,.16)', col: 'blue', at: 0 }, { t: 'text', x: 76, y: 490, s: 'glass, $n_2$', px: 19, col: 'blue', at: 0 }, { t: 'text', x: 76, y: 130, s: 'air, $n_1$', px: 19, at: 0 },
            { t: 'line', x1: 270, y1: 120, x2: 270, y2: 500, col: 'dim', w: 1.6, dash: [5, 6], at: 0 },
            { t: 'line', x1: 100, y1: 160, x2: 270, y2: 310, col: 'gold', w: 3.4, at: 0 }, { t: 'line', x1: 270, y1: 310, x2: 360, y2: 490, col: 'gold', w: 3.4, at: 0 },
            { t: 'line', x1: 100, y1: 160, x2: 320, y2: 310, col: 'rose', w: 2.4, dash: [8, 6], at: 1 }, { t: 'line', x1: 320, y1: 310, x2: 360, y2: 490, col: 'rose', w: 2.4, dash: [8, 6], at: 1 }, { t: 'line', x1: 270, y1: 310, x2: 320, y2: 310, col: 'lime', w: 6, at: 1 }, { t: 'text', x: 300, y: 286, s: '$\\delta$', px: 24, col: 'lime', at: 1 },
            { t: 'text', x: 244, y: 232, s: '$\\theta_1$', al: 'c', px: 19, col: 'violet', at: 4 }, { t: 'angle', x: 270, y: 310, r: 56, a0: PI / 2, a1: PI - .723, col: 'violet', at: 4 }, { t: 'text', x: 289, y: 398, s: '$\\theta_2$', al: 'c', px: 19, col: 'violet', at: 5 }, { t: 'angle', x: 270, y: 310, r: 66, a0: -PI / 2, a1: -PI / 2 + .464, col: 'violet', at: 5 },
            { t: 'text', x: 755, y: 200, s: 'longer: $n_1\\,\\delta\\sin\\theta_1$', al: 'c', px: 24, at: 4 }, { t: 'text', x: 755, y: 262, s: 'shorter: $n_2\\,\\delta\\sin\\theta_2$', al: 'c', px: 24, at: 5 }, { t: 'text', x: 755, y: 370, s: '$n_1\\sin\\theta_1 = n_2\\sin\\theta_2$', al: 'c', px: 30, col: 'lime', at: 7 } ] },
        { k: 'calc', h: 'The hut, with a nudge', q: 'A hut is $120\\,\\text{m}$ from a road. Its nearest point on the road is $400\\,\\text{m}$ ahead. You do $2.5\\,\\text{m s}^{-1}$ on the road and $1.5\\,\\text{m s}^{-1}$ in the field. Where do you turn off, and how long does it take?',
          qn: 'Here are some numbers. You do two and a half metres per second on the road, one and a half in the field. Where do you turn off, and how long does it take?',
          fig: [ { t: 'line', x1: 575, y1: 430, x2: 930, y2: 430, col: 'ink', w: 4 }, { t: 'circle', x: 880, y: 210, r: 9, fill: 'rose', col: 'rose' }, { t: 'text', x: 880, y: 180, s: 'hut', al: 'c', px: 19, col: 'rose' }, { t: 'line', x1: 880, y1: 222, x2: 880, y2: 430, col: 'dim', w: 1.6, dash: [5, 6] }, { t: 'text', x: 892, y: 320, s: '$120$', px: 19 }, { t: 'line', x1: 585, y1: 424, x2: 715, y2: 424, col: 'gold', w: 5 }, { t: 'line', x1: 715, y1: 424, x2: 875, y2: 218, col: 'gold', w: 5 }, { t: 'line', x1: 715, y1: 424, x2: 715, y2: 270, col: 'dim', w: 1.6, dash: [5, 6], step: 0 }, { t: 'angle', x: 715, y: 424, r: 60, a0: PI / 2, a1: .91, col: 'violet', step: 0 }, { t: 'text', x: 741, y: 340, s: '$\\theta$', col: 'violet', step: 0 }, { t: 'text', x: 798, y: 456, s: '$90$', al: 'c', px: 19, step: 2 } ],
          steps: [
            { s: 'Turn off $\\delta$ earlier: $\\dfrac{\\delta}{2.5} = \\dfrac{\\delta\\sin\\theta}{1.5}$', why: 'time saved on the road = time lost in the field', n: 'Turn off a step delta earlier. You save delta of road, and add delta sine theta of field. At the best place, those times are equal.' },
            { s: '$\\sin\\theta = \\dfrac{1.5}{2.5} = 0.60$', why: 'the critical angle', n: "So sine theta is nought point six. That's the critical angle. And look, it doesn't care how far away you started." },
            { s: '$120\\tan\\theta = 120\\times0.75 = 90\\,\\text{m}$ before', why: 'a 3, 4, 5 triangle', n: 'Three, four, five triangle. So turn off ninety metres early.' },
            { s: '$\\dfrac{310}{2.5} + \\dfrac{150}{1.5} = 224\\,\\text{s}$', why: 'straight across the field: $278\\,\\text{s}$', n: 'Three hundred and ten metres of road, then a hundred and fifty of field. Two hundred and twenty four seconds, nearly a minute better than going straight across.' } ] },
        { k: 'q', q: 'You start $1\\,\\text{km}$ further back along the same road. Compared with before, the best turning point is',
          qn: 'Now start a whole kilometre further back, on the same road. Where is the best turning point?',
          o: ['further from the hut', 'nearer to the hut', 'in the same place', 'at the nearest point to the hut'], c: 2, a: 'In the same place',
          w: ['The nudge only compares what happens at the turning point', '$\\sin\\theta = \\dfrac{1.5}{2.5}$ has no starting distance in it', 'The extra kilometre is extra road whatever you do'],
          an: "The same place. The extra kilometre is road, whatever you decide. The nudge only sees the corner." } ] },

      { t: 'Bending in thin air', sub: 'When n changes smoothly', s: [
        { k: 'draw', h: 'The slow end of the row',
          n: "Here's a row of people marching, arms linked. The inside end is slow, and the outside end is quick. So the row swings round, towards the slow end. A beam of light is just like that row. Light is slower where the index is bigger. So a ray always curls towards the bigger n, with no surface to hit.",
          items: [
            { t: 'line', x1: `${QX}+390*cos${QA}`, y1: `${QY}-390*sin${QA}`, x2: `${QX}+530*cos${QA}`, y2: `${QY}-530*sin${QA}`, col: 'ink', w: 3, at: 0, dur: .1 },
            ...row.map(r => ({ t: 'mover', x: `${QX}+${r}*cos${QA}`, y: `${QY}-${r}*sin${QA}`, r: 9, col: 'gold', at: 0 })), ...row.map(r => ({ t: 'path', pts: Array.from({ length: 31 }, (_, i) => { const a = 2.25 - i * 1.32 / 30; return [f1(QX + r * Math.cos(a)), f1(QY - r * Math.sin(a))]; }), col: 'dim', w: 1.4, dash: [5, 7], at: 0 })),
            { t: 'text', x: 480, y: 158, s: 'quick: $n$ smaller', al: 'c', px: 21, col: 'blue', at: 1 }, { t: 'text', x: 480, y: 384, s: 'slow: $n$ bigger', al: 'c', px: 21, col: 'rose', at: 1 },
            { t: 'text', x: 480, y: 470, s: 'the ray curls towards the bigger $n$', al: 'c', px: 24, col: 'lime', at: 5 } ] },
        { k: 'eq', h: 'How tight is the curve?', lines: ['\\frac{R+\\delta}{R} = \\frac{v_{\\text{outer}}}{v_{\\text{inner}}} = \\frac{n}{n-\\delta n}', '1 + \\frac{\\delta}{R} = 1 + \\frac{\\delta n}{n}', '\\frac1R = \\frac1n\\left\\lvert\\frac{dn}{dh}\\right\\rvert'], box: 2, note: 'For a ray at right angles to the direction in which $n$ changes. $\\delta$ is the width of the beam, $\\delta n$ the change in $n$ across it.',
          n: "How tight? The two edges go round circles of radius R, and R plus delta, and they keep level. So their speeds are in that ratio, and speed goes as one over n. Tidy it up, and one over R is the gradient of n, divided by n." },
        { k: 'calc', h: 'Does light follow the Earth round?', q: 'At the ground air has $n - 1 = 2.8\\times10^{-4}$. It falls to $\\tfrac1e$ every $8.0\\,\\text{km}$. Find the radius of curvature of a level ray, and compare it with the Earth\'s radius, $6.37\\times10^6\\,\\text{m}$.',
          qn: 'At the ground, the index of air is above one by two point eight times ten to the minus four. That extra falls to one over e of itself every eight kilometres. How tightly does a level ray curve, compared with the Earth?',
          fig: [ { t: 'circle', x: 690, y: 370, r: 110, col: 'blue', fill: 'rgba(110,165,220,.22)', w: 3 }, { t: 'text', x: 690, y: 370, s: 'Earth', al: 'c', px: 19, col: 'blue' }, { t: 'line', x1: 690, y1: 256, x2: 935, y2: 256, col: 'dim', w: 2, dash: [6, 6] }, { t: 'text', x: 900, y: 236, s: 'straight', al: 'c', px: 17, col: 'dim' }, { t: 'path', pts: Array.from({ length: 25 }, (_, i) => [f1(690 + 495 * Math.sin(i * .0215)), f1(256 + 495 * (1 - Math.cos(i * .0215)))]), col: 'gold', w: 3.5, step: 1 }, { t: 'text', x: 888, y: 330, s: 'real ray', al: 'c', px: 17, col: 'gold', step: 1 }, { t: 'mover', x: '690+116*sin(0.8*t)', y: '370-116*cos(0.8*t)', r: 7, col: 'rose', trail: 3, step: 3 } ],
          steps: [
            { s: '$\\left\\lvert\\dfrac{dn}{dh}\\right\\rvert = \\dfrac{2.8\\times10^{-4}}{8000} = 3.5\\times10^{-8}\\,\\text{m}^{-1}$', why: 'slope of an exponential: value ÷ scale height', n: 'An exponential starts off falling at its value over its scale height: three point five times ten to the minus eight per metre.' },
            { s: '$R = \\dfrac n{\\lvert dn/dh\\rvert} = 2.9\\times10^7\\,\\text{m}$', why: '$n$ is as good as $1$', n: 'Turn it over, and the radius is two point nine times ten to the seven metres.' },
            { s: 'That is $4.5$ Earth radii', why: 'bent the right way, but not enough', n: "Four and a half Earths. The ray bends the right way, but not enough, and the ground drops away beneath it." },
            { s: 'To go all the way round: $4.5$ times the gradient', why: '$R$ must equal the Earth\'s radius', n: 'If air thinned out four and a half times as steeply, light would go right round. You could look ahead and see the back of your own head, an eighth of a second out of date.' } ] },
        { k: 'q', q: 'In a tank of sugar solution, $n$ falls steadily from the bottom to the top. A laser beam goes in level. Inside, it',
          qn: 'A tank of sugar solution is strongest at the bottom, so n is biggest there. What does a level laser beam do?',
          o: ['curves downwards', 'goes straight on', 'curves upwards', 'spreads equally up and down'], c: 0, a: 'It curves downwards',
          fig: [ { t: 'rect', x: 590, y: 200, w: 330, h: 230, col: 'blue', fill: 'rgba(110,165,220,.16)', at: 0 }, { t: 'text', x: 755, y: 228, s: 'weak', al: 'c', px: 18, col: 'blue' }, { t: 'text', x: 755, y: 406, s: 'strong', al: 'c', px: 18, col: 'blue' }, { t: 'arrow', x1: 560, y1: 300, x2: 640, y2: 300, col: 'gold', w: 4 } ],
          w: ['The lower edge of the beam is in the slower liquid', 'The front swings towards the slow side, which is down', 'Light bends towards the larger $n$, as air bends it towards the ground'],
          an: 'Down. The bottom edge of the beam is in the slow liquid, so the row swings that way.' } ] },

      { t: 'Surfaces from a dead heat', sub: 'And a fish', s: [
        { k: 'draw', h: 'One curved surface',
          n: "Let's design something. Light leaves a point, meets a curved surface of glass, and comes to a point inside. Take one ray along the axis, and one at a small height h. The top ray slopes, so it's longer on both sides. But look at the surface. It has curved away, by h squared over two R. So the top ray does a bit more air, and a bit less glass, and glass is slow. Demand a dead heat.",
          items: [
            { t: 'path', pts: cap, col: 'blue', w: 4, at: 0 }, { t: 'text', x: 620, y: 140, s: 'glass, $n_2$', px: 20, col: 'blue', at: 1 }, { t: 'text', x: 250, y: 140, s: 'air, $n_1$', px: 20, at: 1 }, { t: 'circle', x: 90, y: SY, r: 7, fill: 'gold', col: 'gold', at: 1 }, { t: 'circle', x: 880, y: SY, r: 7, fill: 'gold', col: 'gold', at: 1 },
            { t: 'line', x1: 90, y1: SY, x2: 880, y2: SY, col: 'gold', w: 3, at: 2 }, { t: 'path', pts: [[90, SY], [f1(SX + Ss), SY - Sh], [880, SY]], col: 'gold', w: 3, at: 2 }, { t: 'line', x1: f1(SX + Ss), y1: SY - Sh, x2: f1(SX + Ss), y2: SY, col: 'dim', w: 1.8, dash: [5, 6], at: 2 }, { t: 'text', x: 512, y: 258, s: '$h$', px: 22, at: 2 },
            { t: 'text', x: 250, y: 338, s: '$u$', al: 'c', px: 23, at: 3 }, { t: 'text', x: 690, y: 338, s: '$v$', al: 'c', px: 23, at: 3 }, { t: 'text', x: 232, y: 216, s: '$+\\dfrac{h^2}{2u}$', al: 'c', px: 21, col: 'rose', at: 3 }, { t: 'text', x: 742, y: 216, s: '$+\\dfrac{h^2}{2v}$', al: 'c', px: 21, col: 'rose', at: 3 },
            { t: 'line', x1: SX, y1: 130, x2: SX, y2: 500, col: 'dim', w: 1.8, dash: [5, 6], at: 5 }, { t: 'line', x1: SX, y1: 458, x2: f1(SX + 40.6), y2: 458, col: 'lime', w: 6, at: 5 }, { t: 'text', x: 536, y: 462, s: '$\\dfrac{h^2}{2R}$', px: 22, col: 'lime', at: 5 } ] },
        { k: 'eq', h: 'Write the dead heat down', lines: ['n_1\\left(\\frac{h^2}{2u} + \\frac{h^2}{2R}\\right) + n_2\\left(\\frac{h^2}{2v} - \\frac{h^2}{2R}\\right) = 0', '\\frac{n_1}{u} + \\frac{n_2}{v} = \\frac{n_2-n_1}{R}', '\\text{thin lens: } \\frac1u+\\frac1v = (n-1)\\left(\\frac1{R_1}+\\frac1{R_2}\\right)'], box: 1, note: '$R$ is positive when the surface bulges towards the object. $v$ negative: a virtual image, on the object\'s side. $h$ must be small.',
          n: "Extra time in the air, plus extra time in the glass, makes zero. Every term has h squared, so it cancels, and every ray near the axis agrees. We get n one over u, plus n two over v, is the difference in n, over R. Do it for two faces, and you have the lens formula." },
        { k: 'calc', h: 'The fish in the round bowl', q: 'A thin round bowl of radius $15\\,\\text{cm}$ is full of water, $n = \\tfrac43$. A fish is $20\\,\\text{cm}$ from the wall nearest your eye, on the line through the centre. Where does it seem to be, and how much bigger?',
          qn: 'A round bowl of water has a radius of fifteen centimetres. The index is four thirds. A fish is twenty centimetres from the wall nearest you. Where does it seem to be, and how much bigger?',
          fig: [ { t: 'circle', x: 750, y: 300, r: 140, col: 'blue', fill: 'rgba(110,165,220,.16)', w: 4 }, { t: 'circle', x: 750, y: 300, r: 4, fill: 'dim', col: 'dim' }, { t: 'line', x1: 575, y1: 300, x2: 770, y2: 300, col: 'dim', w: 1.6, dash: [5, 6] }, { t: 'text', x: 563, y: 322, s: 'you', al: 'l', px: 18 }, { t: 'art', x: 797, y: 300, s: .9, paths: [{ d: fish, fill: 'rose', col: 'rose', w: 2 }] }, { t: 'line', x1: 797, y1: 300, x2: 618.4, y2: 252.1, col: 'gold', w: 2.6, step: 1 }, { t: 'line', x1: 797, y1: 300, x2: 618.4, y2: 347.9, col: 'gold', w: 2.6, step: 1 }, { t: 'line', x1: 618.4, y1: 252.1, x2: 572, y2: 241, col: 'gold', w: 2.6, step: 1 }, { t: 'line', x1: 618.4, y1: 347.9, x2: 572, y2: 359, col: 'gold', w: 2.6, step: 1 }, { t: 'art', x: 823, y: 300, s: 1.35, paths: [{ d: fish, col: 'lime', w: 2 }], step: 3 } ],
          steps: [
            { s: '$n_1 = \\tfrac43$, $n_2 = 1$, $R = -15\\,\\text{cm}$', why: 'the fish sees the wall bulge away', n: 'The light starts in water, so n one is four thirds. And for the fish, the wall bulges away. So R is minus fifteen.' },
            { s: '$\\dfrac{4/3}{20} + \\dfrac1v = \\dfrac{1-\\frac43}{-15}$', why: 'the one surface formula', n: 'Put those in the formula, with u equal to twenty.' },
            { s: '$v = -22.5\\,\\text{cm}$', why: 'virtual, and further away', n: "So v is minus twenty two and a half. The fish looks further off than it is. In a flat tank, it would look nearer." },
            { s: 'Size: $\\dfrac{n_1\\lvert v\\rvert}{n_2u} = \\dfrac43\\times\\dfrac{22.5}{20} = 1.5$', why: 'Snell for the ray to the middle of the wall', n: 'For the size, use Snell where the axis meets the wall. One and a half times as big. The fish is less frightening than it looks.' } ] },
        { k: 'q', q: 'The fish swims to the exact centre of the bowl. Now it appears',
          qn: 'The fish swims to the exact centre of the bowl. What do you see now?',
          o: ['nearer, and larger', 'at the centre, and true size', 'further away, and larger', 'at the centre, and larger'], c: 3, a: 'At the centre, $\\tfrac43$ as large',
          fig: [ { t: 'circle', x: 750, y: 310, r: 140, col: 'blue', fill: 'rgba(110,165,220,.16)', w: 4 }, { t: 'art', x: 747, y: 310, s: 1, paths: [{ d: fish, fill: 'rose', col: 'rose', w: 2 }] }, { t: 'text', x: 563, y: 322, s: 'you', px: 18 } ],
          w: ['A ray from the centre meets the wall square on, so it is not bent', 'The formula with $u = 15$, $R = -15$ gives $v = -15$', 'Rays from its nose and tail do bend: $\\tfrac43\\times\\tfrac{15}{15} = \\tfrac43$'],
          an: 'At the centre, but bigger. Rays from the middle hit the wall square on, so the place is honest. The size is four thirds of the truth.' },
        { k: 'tip', warn: true, h: 'Shortest is not quickest', wrong: 'Light always takes the shortest path.', strikeAt: 1,
          p: 'It is time that counts, so count $n\\times$ distance. And "least" really means: no change for a small push. Through a lens, many paths tie.',
          n: "Light takes the shortest path? No. It's the time that counts, so add up n times distance. And the true rule is that a small push makes no change. So seven paths can all be right at once." } ] },

      { t: 'A mirror made by spinning', sub: 'Exact, for once', s: [
        { k: 'draw', h: 'Starlight in step',
          n: "Starlight comes down as a flat front, all in step. We want all of it to reach one point, F, together. No small angles this time. Light at the edge meets the mirror early, a height y up. So it saves y on the way down, and must spend f plus y on the way to F. Pythagoras does the rest. It's a parabola, and it's exact.",
          items: [
            { t: 'path', pts: para, col: 'blue', w: 5, at: 0 }, ...starl.map(s => ({ ...s, at: 0 })), { t: 'circle', x: MX, y: MY - MF, r: 6, fill: 'rose', col: 'rose', at: 1 }, { t: 'text', x: MX, y: MY - MF + 28, s: 'F', al: 'c', px: 20, col: 'rose', at: 1 },
            { t: 'line', x1: MX, y1: MY, x2: 730, y2: MY, col: 'dim', w: 1.6, dash: [5, 6], at: 3 }, { t: 'line', x1: MX + 220, y1: f1(my(220)), x2: MX + 220, y2: MY, col: 'lime', w: 3, at: 3 }, { t: 'text', x: MX + 232, y: 462, s: '$y$', px: 22, col: 'lime', at: 3 },
            { t: 'line', x1: MX + 220, y1: f1(my(220)), x2: MX, y2: MY - MF, col: 'rose', w: 3, at: 4.4 }, { t: 'text', x: 502, y: 360, s: '$f+y$', al: 'c', px: 22, col: 'rose', at: 4.4 },
            { t: 'text', x: 785, y: 140, s: '$x^2+(f-y)^2 = (f+y)^2$', al: 'c', px: 20, at: 5 }, { t: 'text', x: 800, y: 236, s: '$y = \\dfrac{x^2}{4f}$', al: 'c', px: 27, col: 'lime', at: 6 } ] },
        { k: 'draw', h: 'How to make one for nothing',
          n: "Grinding a perfect parabola takes months. Or you could pour mercury in a dish, and spin it. Look at one drop on the surface. It goes round in a circle, so it needs a force inwards. That comes from the liquid, pushing square to its own surface. So the surface tilts, with a slope of omega squared x, over g. And a slope in proportion to x is a parabola.",
          items: [
            { t: 'path', pts: [[80, 250], [80, 500], [520, 500], [520, 250]], col: 'ink', w: 4, at: 0 }, { t: 'line', x1: 300, y1: 130, x2: 300, y2: 530, col: 'dim', w: 1.8, dash: [6, 6], at: 1 }, { t: 'path', pts: Array.from({ length: 31 }, (_, i) => { const x = -220 + i * 220 / 15; return [300 + x, f1(440 - x * x / 440)]; }), col: 'blue', w: 5, at: 1 },
            { t: 'mover', x: '300+150*cos(1.8*t)', y: '389-16*sin(1.8*t)', r: 7, col: 'gold', at: 2, trail: 1.5 },
            { t: 'arrow', x1: 450, y1: 389, x2: 375, y2: 279, col: 'rose', w: 4, at: 4 }, { t: 'text', x: 366, y: 262, s: 'push', al: 'r', px: 19, col: 'rose', at: 4 }, { t: 'arrow', x1: 450, y1: 389, x2: 450, y2: 490, col: 'ink', w: 4, at: 4 }, { t: 'text', x: 462, y: 478, s: '$mg$', px: 19, at: 4 }, { t: 'circle', x: 450, y: 389, r: 7, fill: 'gold', col: 'gold', at: 4 },
            { t: 'text', x: 750, y: 140, s: 'inwards: $m\\omega^2x$', al: 'c', px: 23, at: 3 }, { t: 'text', x: 750, y: 226, s: 'slope $= \\dfrac{m\\omega^2x}{mg}$', al: 'c', px: 23, at: 5 }, { t: 'text', x: 750, y: 336, s: '$y = \\dfrac{\\omega^2x^2}{2g}$', al: 'c', px: 24, at: 6 }, { t: 'text', x: 750, y: 450, s: '$f = \\dfrac{g}{2\\omega^2}$', al: 'c', px: 30, col: 'lime', at: 6.6 } ] },
        { k: 'q', q: 'The dish of mercury is now spun twice as fast. The focal length becomes',
          qn: 'Spin the dish twice as fast. What happens to its focal length?',
          o: ['twice as long', 'a quarter as long', 'half as long', 'four times as long'], c: 1, a: 'A quarter as long',
          w: ['$f = \\dfrac{g}{2\\omega^2}$, so $f\\propto\\dfrac1{\\omega^2}$', 'Faster means steeper sides, so a shorter focal length', 'Half forgets the square in $m\\omega^2x$'],
          an: 'A quarter. Omega comes in squared. For a focal length of one and a half metres, it turns only seventeen times a minute.' } ] },

      { t: 'Why 42 degrees?', sub: 'The rainbow', s: [
        { k: 'draw', h: 'One drop, every ray',
          n: "Now a raindrop. Sunlight comes in, bounces once off the back, and leaves. Slide the ray up the drop, and watch the way out. Near the middle, it comes almost straight back. Higher up, it swings further round. Then it stops, and turns back. At that turn, lots of different rays leave in nearly the same direction. So that's where the drop is bright.",
          items: [
            { t: 'circle', x: 340, y: 240, r: 105, col: 'blue', fill: 'rgba(110,165,220,.16)', w: 3, at: 0 }, ...drop(SB, 340, 240, 105, 60, 215, { at: 1, dur: .1 }), { t: 'text', x: 64, y: 116, s: 'sunlight', px: 19, col: 'gold', at: 1 },
            { t: 'graph', x: 590, y: 160, w: 300, h: 270, xr: [0, 1.06], yr: [0, 50], fns: [{ f: '(4*asin(0.75*x)-2*asin(x))*57.2958', a: 0, b: .999, col: 'gold' }], trace: { f: 0, x: SB }, xt: [[.5, '0.5'], [1, '1']], yt: [[20, '20'], [42, '42']], at: 1 }, { t: 'text', x: 606, y: 125, s: 'angle back / °', px: 18, at: 1 }, { t: 'text', x: 740, y: 478, s: 'height on the drop ÷ radius', al: 'c', px: 17, at: 1 },
            { t: 'line', x1: 590, y1: f1(430 - 270 * 42.03 / 50), x2: 890, y2: f1(430 - 270 * 42.03 / 50), col: 'rose', w: 2.2, dash: [6, 6], at: 5 }, { t: 'text', x: 730, y: 176, s: 'it turns here', al: 'c', px: 18, col: 'rose', at: 5 } ] },
        { k: 'calc', h: 'Find the turn', q: 'The ray is turned through $D = 180^\\circ + 2i - 4r$. For water, $n = \\tfrac43$, find where $D$ stops changing, and the angle of the bow.',
          qn: 'In all, the ray turns through a hundred and eighty degrees, plus two i, minus four r. Find where that stops changing, and the angle of the bow.',
          fig: [ { t: 'circle', x: 770, y: 225, r: 95, col: 'blue', fill: 'rgba(110,165,220,.16)', w: 3 }, ...drop('0.86', 770, 225, 95, 590, 170), { t: 'line', x1: 770, y1: 225, x2: 686, y2: 92, col: 'dim', w: 1.8, dash: [5, 6] }, { t: 'text', x: 668, y: 116, s: '$i$', al: 'c', px: 20, col: 'violet' }, { t: 'text', x: 758, y: 184, s: '$r$', al: 'c', px: 18, col: 'violet' }, { t: 'line', x1: 785, y1: 320, x2: 610, y2: 320, col: 'dim', w: 1.8, dash: [5, 6], step: 3 }, { t: 'text', x: 656, y: 356, s: '$42^\\circ$', al: 'c', px: 21, col: 'lime', step: 3 } ],
          steps: [
            { s: '$2\\,\\delta i = 4\\,\\delta r$, and $\\cos i\\,\\delta i = n\\cos r\\,\\delta r$', why: 'no change in $D$; then Snell, nudged', n: 'Nudge i. D must not change, so two delta i is four delta r. And nudge Snell: cos i delta i is n cos r delta r.' },
            { s: '$2\\cos i = n\\cos r \\;\\Rightarrow\\; \\cos^2i = \\dfrac{n^2-1}3$', why: 'square, and use $\\sin i = n\\sin r$', n: 'Divide, square, and get rid of r with Snell. Cos squared i is n squared minus one, over three.' },
            { s: '$\\cos^2i = \\tfrac7{27}$: $\\;i = 59.4^\\circ$, $\\;r = 40.2^\\circ$', why: '$n = \\tfrac43$', n: "For water that's seven over twenty seven. So i is fifty nine point four degrees, and r is forty point two." },
            { s: '$D = 138^\\circ$, so $180^\\circ - 138^\\circ = 42^\\circ$', why: 'red $42.4^\\circ$, violet $40.6^\\circ$', n: "D is a hundred and thirty eight, so the light comes back at forty two degrees. Red is a bit more, violet a bit less, and there's your rainbow." } ] },
        { k: 'draw', h: 'Where to stand',
          n: "So where do you look? Put the Sun behind you, and find the shadow of your head. That points straight away from the Sun. Now look forty two degrees from it. As each drop falls through, it shows you red, then the other colours in turn. Two people side by side see two different rainbows.",
          items: [
            { t: 'line', x1: 60, y1: 490, x2: 900, y2: 490, col: 'dim', w: 4, at: 0 }, { t: 'person', x: 250, y: 434, s: 1, col: 'ink', at: 1 }, ...[130, 200, 270].map(y => ({ t: 'arrow', x1: 60, y1: y, x2: 200, y2: f1(y + 29.8), col: 'gold', w: 3, at: 1 })), { t: 'text', x: 64, y: 110, s: 'sunlight', px: 19, col: 'gold', at: 1 },
            { t: 'line', x1: 262, y1: 396, x2: 704, y2: 490, col: 'dim', w: 2, dash: [6, 6], at: 2 }, { t: 'text', x: 716, y: 516, s: 'shadow of your head', al: 'c', px: 18, at: 2 },
            { t: 'line', x1: 262, y1: 396, x2: 780, y2: 117, col: 'rose', w: 3, at: 3 }, { t: 'line', x1: 262, y1: 396, x2: 780, y2: 136, col: 'violet', w: 3, at: 3 }, { t: 'angle', x: 262, y: 396, r: 150, a0: -.209, a1: .49, col: 'lime', at: 3 }, { t: 'text', x: 424, y: 382, s: '$42^\\circ$', px: 24, col: 'lime', at: 3 },
            ...[0, 1, 2, 3, 4, 5].map(i => ({ t: 'mover', x: 600 + 34 * i, y: `110+${300}*((t*0.16+${f2((i * .37) % 1)})-floor(t*0.16+${f2((i * .37) % 1)}))`, r: 6, col: 'blue', at: 4 })) ] },
        { k: 'q', q: 'Road signs are covered in tiny clear beads with $n = 2$. Use $\\cos^2i = \\dfrac{n^2-1}3$. The light they return is strongest',
          qn: 'Road signs are covered in tiny clear beads with an index of two. Where do they send the light most strongly?',
          o: ['in a ring at $42^\\circ$', 'straight back', 'in a ring at $60^\\circ$', 'straight on'], c: 1, a: 'Straight back, $0^\\circ$',
          fig: [ { t: 'circle', x: 760, y: 310, r: 100, col: 'blue', fill: 'rgba(110,165,220,.16)', w: 3 }, { t: 'arrow', x1: 575, y1: 310, x2: 655, y2: 310, col: 'gold', w: 4 }, { t: 'text', x: 760, y: 310, s: '$n = 2$', al: 'c', px: 24, col: 'blue' } ],
          w: ['$\\cos^2i = \\tfrac{4-1}3 = 1$, so $i = 0$ and $r = 0$', '$D = 180^\\circ$: the light goes back the way it came', 'So the sign looks bright to the driver whose lamps lit it'],
          an: "Straight back. Cos squared i is one, so i is nought. The bow has shrunk to a point, right on top of your headlamps. That's why the sign glows at you, and not at the trees." } ] },

      { t: 'Gravity, and the marks', sub: 'Olympiad corner and a long question', s: [
        { k: 'draw', h: 'The biggest lens there is',
          n: "One last lens. Light going past a galaxy is bent towards it, as if space had a slightly bigger index near the mass. So a star behind it can reach you round both sides. In fact, round every side. If you're all perfectly in line, you see the star as a ring.",
          items: [
            { t: 'circle', x: 90, y: 310, r: 8, fill: 'gold', col: 'gold', at: 0 }, { t: 'text', x: 90, y: 345, s: 'far star', al: 'c', px: 18, at: 2 }, { t: 'art', x: 450, y: 310, s: 1, paths: [{ d: 'M-62 0C-40 -22 40 -22 62 0C40 22 -40 22 -62 0Z', fill: 'violet', col: 'violet', w: 2 }], at: 1 }, { t: 'text', x: 450, y: 355, s: 'galaxy', al: 'c', px: 18, col: 'violet', at: 1 }, { t: 'text', x: 745, y: 345, s: 'you', al: 'c', px: 18, at: 2 }, { t: 'circle', x: 745, y: 310, r: 7, fill: 'ink', col: 'ink', at: 2 },
            ...[-1, 1].map(s => ({ t: 'path', pts: Array.from({ length: 41 }, (_, i) => { const x = 90 + i * 655 / 40, u = x - 450, w = u < 0 ? -u / 360 : u / 295; return [f1(x), f1(310 + s * 118 * (1 - Math.sqrt(w * w + .012)) / (1 - Math.sqrt(.012)))]; }), col: 'gold', w: 2.4, at: 1 })), ...[-1, 1].map(s => ({ t: 'flow', pts: Array.from({ length: 41 }, (_, i) => { const x = 90 + i * 655 / 40, u = x - 450, w = u < 0 ? -u / 360 : u / 295; return [f1(x), f1(310 + s * 118 * (1 - Math.sqrt(w * w + .012)) / (1 - Math.sqrt(.012)))]; }), speed: 90, n: 9, col: 'gold', at: 2 })),
            { t: 'circle', x: 865, y: 310, r: 52, col: 'gold', w: 7, at: 4 }, { t: 'circle', x: 865, y: 310, r: 12, fill: 'violet', col: 'violet', at: 4 }, { t: 'text', x: 865, y: 395, s: 'what you see', al: 'c', px: 18, at: 4 } ] },
        { k: 'tip', oly: true, h: 'Going further (not in the syllabus)', p: 'Near a mass $M$ light behaves as if $n = 1 + 2GM/(rc^2)$. Add up the bending along a path that passes at distance $b$: $\\alpha = 4GM/(bc^2)$. At the edge of the Sun: $1.75$ seconds of arc. Rays further out bend less, so there is no single focus.',
          n: "This isn't in the syllabus, but you have the tools. Give space that index, use our rule for curving, and add it up along the path. At the edge of the Sun it comes to under two seconds of arc, and an eclipse in nineteen nineteen agreed." },
        { k: 'tip', h: 'Round 2: say why the times are equal', p: '1. Write: "All rays from the object to the image take the same time." 2. Then the equation, with $n\\times$ distance. 3. Say where you used $h\\ll R$. 4. Sketch the two rays you compare, and label them.',
          n: "In Round two, write the sentence before the sum. All rays from the object to the image take the same time. Then say where you took h to be small." },
        { k: 'xq', ctx: 'A glass rod has index $n = n_0\\left(1-\\tfrac12k^2y^2\\right)$ at distance $y$ from its axis, with $k = 250\\,\\text{m}^{-1}$. Light enters one flat end parallel to the axis, with $y$ up to $1\\,\\text{mm}$.',
          ctxn: 'In the style of Round two. A glass rod has its biggest index on the axis, and less further out, as shown. Light goes in parallel to the axis.',
          fig: [ { t: 'rect', x: 600, y: 396, w: 320, h: 84, col: 'blue', fill: 'rgba(110,165,220,.16)', at: 0 }, { t: 'line', x1: 575, y1: 438, x2: 935, y2: 438, col: 'dim', w: 1.6, dash: [6, 6], at: 0 }, ...[-32, -17, 17, 32].map(y => ({ t: 'arrow', x1: 562, y1: 438 + y, x2: 600, y2: 438 + y, col: 'gold', w: 3, at: 0 })), { t: 'text', x: 760, y: 504, s: 'largest $n$ on the axis', al: 'c', px: 18, col: 'blue', at: 0 } ],
          parts: [
            { q: 'Explain which way the rays bend.', qn: 'First, explain which way the rays bend.', m: 2,
              a: ['B1 Light is slower where $n$ is larger, near the axis', 'B1 So the inner edge of each beam lags, and the ray curves towards the axis'],
              an: 'Light is slower near the axis, where n is bigger. So the inner edge lags, and the beam swings towards the axis. One mark each.' },
            { q: 'Show that $d^2y/dx^2 = -k^2y$ near the axis, and name this motion.', qn: 'Next, show that the second derivative of y is minus k squared y, and name the motion.', m: 3,
              a: ['M1 Curvature $\\dfrac1R = \\dfrac1n\\dfrac{dn}{dy}$, with $n\\approx n_0$', 'A1 $\\dfrac{dn}{dy} = -n_0k^2y$; at small angles $\\dfrac1R = \\dfrac{d^2y}{dx^2}$', 'B1 Simple harmonic, with $x$ in place of $t$'],
              an: "The curvature is the gradient of n, over n. Differentiate, and n nought cancels. At small angles, curvature is the second derivative of y. And that's simple harmonic motion, with distance in place of time." },
            { q: 'How long must the rod be to bring all the light to a point on its far face? Why does the height not matter?', qn: 'Last, how long must the rod be, to bring all the light to a point on its far face? Why does the height not matter?', m: 4,
              a: ['M1 The rays start at greatest $y$ and must reach $y = 0$: a quarter of a cycle', 'M1 $kL = \\dfrac\\pi2$', 'A1 $L = \\dfrac{\\pi}{2\\times250} = 6.3\\,\\text{mm}$', 'B1 In SHM the period does not depend on the amplitude'], w: 'Half a cycle would bring the rays to the other edge, parallel again.',
              an: "They go in parallel, so they start at full amplitude, and must get to zero. That's a quarter of a cycle, so k L is pi over two. The rod is six point three millimetres long. The height doesn't matter, because the period never depends on the amplitude." } ] },
        { k: 'sum', p: ['Push the path a little: no change in time', 'A ray curls towards larger $n$: $\\dfrac1R = \\dfrac1n\\left\\lvert\\dfrac{dn}{dh}\\right\\rvert$', 'Object to image: a dead heat. $\\dfrac{n_1}u+\\dfrac{n_2}v = \\dfrac{n_2-n_1}R$', 'Parabola $y = \\dfrac{x^2}{4f}$; spinning dish $f = \\dfrac g{2\\omega^2}$', 'Rainbow: bright where $D$ stops changing, $\\cos^2i = \\dfrac{n^2-1}3$'],
          n: "So the seven runners tied because the glass was cut to make them tie. Push a path a little, and ask what changes. At the best path, nothing does. That gave you lenses, mirrors and a fish, and the same question found the rainbow. Next time it rains with the Sun out, find the shadow of your head, and measure." } ] },
    ],
  });
})();
