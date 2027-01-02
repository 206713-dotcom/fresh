// Waves and Optics, topic 2. Rays. Video lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: the ray light takes gold, the quickest way lime, a way or ray that loses rose, water and glass blue, angles violet.
(function () {
  const PI = Math.PI, f4 = v => (+v).toFixed(4), f1 = v => +(+v).toFixed(1);
  const least = (a, b) => `((${a}+${b}-abs(${a}-${b}))/2)`, most = (a, b) => `((${a}+${b}+abs(${a}-${b}))/2)`, loop = P => `(t-${P}*floor(t/${P}))`;
  const WATER = 'rgba(140,200,255,.16)', GLASS = 'rgba(140,200,255,.22)';
  const pts = (x0, x1, n, y) => Array.from({ length: n + 1 }, (_, i) => { const x = x0 + (x1 - x0) * i / n; return [f1(x), f1(y(x))]; });

  // scene 1: 10 px = 1 m. Guard 18 m up the beach, swimmer 18 m out, 60 m along. Run 7 m/s, swim 2 m/s. One second on the board is 2.5 s.
  const G = [150, 480], S = [750, 120], SH = 300;
  const race = (X, col, at) => { const t1 = Math.hypot(X, 18) / 7 / 2.5, t2 = Math.hypot(60 - X, 18) / 2 / 2.5, a = `${f4(1 / t1)}*${least('t', f4(t1))}`, b = `${f4(1 / t2)}*(${least('t', f4(t1 + t2))}-${least('t', f4(t1))})`, cx = G[0] + 10 * X;
    return [{ t: 'path', pts: [G, [f1(cx), SH], S], col, w: 2.6, dash: [7, 7], at, dur: 0.8 }, { t: 'mover', x: `${G[0]}+${f1(10 * X)}*${a}+${f1(S[0] - cx)}*${b}`, y: `${G[1]}-180*${a}-180*${b}`, r: 9, col, at }]; };

  // the bending point: 100 px = 1 unit, air above, glass (n = 1.5) below. Time = way in air + 1.5 times the way in glass; least at 3.687.
  const BX = '(3.1+1.2*sin(0.5*t))', time = x => Math.hypot(1.5, x - 1.2) + 1.5 * Math.hypot(1.6, 4.8 - x), XM = 3.6874, TM = time(XM);
  // the same ways as little arrows, each turned by its own time (wavelength 0.06), and put end to end
  const LAM = 0.06, turn = x => 2 * PI * (time(x) - TM) / LAM, N = 180, xs = Array.from({ length: N }, (_, i) => 1.9 + (5.15 - 1.9) * i / (N - 1));
  const chain = (() => { let p = [0, 0]; const P = [p]; xs.forEach(x => { const a = turn(x); p = [p[0] + Math.cos(a), p[1] - Math.sin(a)]; P.push(p); }); const X = P.map(q => q[0]), Y = P.map(q => q[1]), x0 = Math.min(...X), x1 = Math.max(...X), y0 = Math.min(...Y), y1 = Math.max(...Y), s = Math.min(290 / (x1 - x0), 250 / (y1 - y0)); return P.map(q => [f1(760 + s * (q[0] - (x0 + x1) / 2)), f1(305 + s * (q[1] - (y0 + y1) / 2))]); })();
  const good = xs.map((x, i) => [i, turn(x)]).filter(q => q[1] < 1.2).map(q => q[0]), mid = chain.slice(good[0], good[good.length - 1] + 2);
  const dials = [-4, -3, -2, -1, 0, 1, 2, 3].map(i => XM + 0.4 * i);

  // a lamp under water (n = 1.33); the ray meets the surface at P and its angle grows from 0.15 to 1.07 rad
  const P = [480, 250], TH = `(0.15+0.0342*${least('t', 27)})`, SN = `(1.33*sin(${TH}))`, OUT = `((1+sign(1-${SN}))/2)`, CO = `sqrt((1-${SN}^2+abs(1-${SN}^2))/2)`;

  // equal times through a lens: object and image 360 px either side, paths at height h, glass of index 1.5 just thick enough
  const LD = 360, CL = (2 * LD + 0.5 * 5) / (LD / Math.hypot(LD, 140)), thick = h => 2 * (CL * LD / Math.hypot(LD, h) - 2 * LD), HS = [-140, -70, 0, 70, 140];
  const lensEdge = Array.from({ length: 41 }, (_, i) => -140 + 7 * i), half = h => Math.max(1, thick(Math.min(140, Math.abs(h))) / 2);
  const lensPts = lensEdge.map(h => [f1(480 - half(h)), f1(305 + h)]).concat(lensEdge.slice().reverse().map(h => [f1(480 + half(h)), f1(305 + h)]));
  const runner = (h, glass, o) => { const v = 190, c = LD / Math.hypot(LD, h), d = glass ? thick(h) : 0, T = loop(6), vx = v * c, t1 = (LD - d / 2) / vx, t2 = t1 + 1.5 * d / vx, t3 = t2 + (LD - d / 2) / vx;
    const X = `(120+${f4(vx)}*${least(T, f4(t1))}+${f4(vx / 1.5)}*(${least(T, f4(t2))}-${least(T, f4(t1))})+${f4(vx)}*(${least(T, f4(t3))}-${least(T, f4(t2))}))`;
    return Object.assign({ t: 'mover', x: X, y: `305-(${h})*(1-abs(${X}-480)/360)`, r: 7 }, o); };
  const ways = o => HS.map(h => Object.assign({ t: 'path', pts: [[120, 305], [480, 305 - h], [840, 305]], col: 'rgba(232,189,98,.4)', w: 2 }, o));

  // an object that walks to and from a lens of focal length 110 px; first it stands at 290 px while the rays are drawn one by one
  const SO = '(290-130*sin(0.6*t))', SI = `(110*${SO}/(${SO}-110))`, LX = 480, HI = `(65*${SI}/${SO})`;

  // the outline of a lens: half height H, half thickness a in the middle and b at the edge
  const outline = (x, y, H, a, b) => { const R = Array.from({ length: 25 }, (_, i) => { const h = -H + H * i / 12; return [f1(x + b + (a - b) * (1 - (h / H) ** 2)), f1(y + h)]; }); return R.concat(R.slice().reverse().map(q => [f1(2 * x - q[0]), q[1]])); };

  // Galileo's telescope, drawn with focal lengths 560 and -140 px: magnifies 4 times. u is the slope of the light coming in.
  const U = '(0.08*sin(0.8*t))', tele = (h, o) => { const e = `(${300 + h / 4}+420*${U})`; return [
    Object.assign({ t: 'line', x1: 40, y1: `${300 + h}-160*${U}`, x2: 200, y2: 300 + h, w: 2.6, dur: 0.1 }, o), Object.assign({ t: 'line', x1: 200, y1: 300 + h, x2: 620, y2: e, w: 2.6, dur: 0.1 }, o), Object.assign({ t: 'line', x1: 620, y1: e, x2: 880, y2: `${e}+1040*${U}`, w: 2.6, dur: 0.1 }, o)]; };

  // Jupiter's four moons: distance (14 px for one radius of Jupiter) and period in days; 1.5 s on the board is a day
  const MOONS = [['Io', 5.9, 1.77, 0.4, 'gold'], ['Europa', 9.4, 3.55, 2, 'ink'], ['Ganymede', 15, 7.15, 4, 'lime'], ['Callisto', 26.4, 16.69, 5.5, 'blue']];

  BVL.add('ow-t2', {
    title: 'Rays',
    intro: 'Light takes the quickest way. From that one sentence come the bent stick in the water, the glass fibre, the shape of a lens and the telescope that moved the Earth out of the middle.',
    chapters: [
      { t: 'The race to the swimmer', sub: 'The shortest way loses', s: [
        { k: 'draw', h: 'Three lifeguards, one swimmer',
          n: 'Somebody is in trouble, out in the water. Three lifeguards set off together. They all run at seven metres a second, and swim at two. Rose takes the straight line, and swims a long way. Blue swims as little as possible. Lime does something in between. And lime gets there first, by a third of a second. Light does exactly what lime does, and nobody trained it.',
          items: [
            { t: 'rect', x: 60, y: 100, w: 840, h: 200, col: 'blue', fill: WATER, at: 0 }, { t: 'rect', x: 60, y: 300, w: 840, h: 200, col: 'gold2', fill: 'rgba(245,220,162,.14)', at: 0 },
            { t: 'text', x: 80, y: 125, s: 'water: $2\\,\\text{m s}^{-1}$', col: 'blue', px: 18, at: 2 }, { t: 'text', x: 880, y: 475, s: 'sand: $7\\,\\text{m s}^{-1}$', col: 'gold2', al: 'r', px: 18, at: 2 },
            { t: 'circle', x: 750, y: 120, r: 11, col: 'ink', fill: 'ink', at: 0 }, { t: 'text', x: 770, y: 122, s: 'swimmer', px: 18, at: 0 }, { t: 'circle', x: 150, y: 480, r: 11, col: 'ink', fill: 'ink', at: 1 },
            ...race(30, 'rose', 3), ...race(60, 'blue', 3), ...race(54.922, 'lime', 3),
            { t: 'text', x: 430, y: 265, s: '$22.5\\,\\text{s}$', col: 'rose', al: 'r', at: 6 }, { t: 'text', x: 765, y: 255, s: '$17.9\\,\\text{s}$', col: 'blue', at: 6 }, { t: 'text', x: 640, y: 368, s: '$17.6\\,\\text{s}$', col: 'lime', at: 6 } ] },
        { k: 'pts', h: 'What comes out of one sentence',
          p: ['How light bends at a surface, and when it cannot get out', 'Why a lens has the shape it has, and where the picture is', 'How Galileo saw the sky twenty times as large'],
          n: "From that one idea you'll get the bending of light, the glass fibre, the lens, and the telescope that Galileo pointed at Jupiter." },
      ] },

      { t: 'The quickest way', sub: 'Fermat, and what light really does', s: [
        { k: 'draw', h: 'Slide the corner, watch the clock',
          n: 'Here light goes from a point in air to a point in glass. In glass it is slower, by a factor called n, here one and a half. Slide the corner to and fro, and plot the time. There is a lowest point. And look how flat the curve is down there. Move the corner a little, and the time hardly changes. That flat place is where the light goes. This is Fermat\'s principle.',
          items: [
            { t: 'rect', x: 60, y: 300, w: 520, h: 190, col: 'blue', fill: WATER, at: 0 }, { t: 'text', x: 76, y: 130, s: 'air, $n_1 = 1$', col: 'dim', px: 18, at: 0 }, { t: 'text', x: 76, y: 470, s: 'glass, $n_2 = 1.5$', col: 'blue', px: 18, at: 1 },
            { t: 'circle', x: 180, y: 150, r: 7, col: 'ink', fill: 'ink', at: 0 }, { t: 'circle', x: 540, y: 460, r: 7, col: 'ink', fill: 'ink', at: 0 },
            { t: 'line', x1: 180, y1: 150, x2: `60+100*${BX}`, y2: 300, col: 'gold', w: 3.4, at: 2, dur: 0.2 }, { t: 'line', x1: `60+100*${BX}`, y1: 300, x2: 540, y2: 460, col: 'gold', w: 3.4, at: 2, dur: 0.2 }, { t: 'mover', x: `60+100*${BX}`, y: 300, r: 8, col: 'gold2', at: 2 },
            { t: 'graph', x: 640, y: 150, w: 260, h: 300, xr: [1, 5], yr: [5.6, 7.4], fns: [{ f: 'sqrt(2.25+(x-1.2)^2)+1.5*sqrt(2.56+(4.8-x)^2)', col: 'gold' }], trace: { x: BX }, at: 2, dur: 1 },
            { t: 'text', x: 652, y: 130, s: 'time', col: 'dim', px: 18, at: 2 }, { t: 'text', x: 910, y: 476, s: 'where the corner is', col: 'dim', al: 'r', px: 18, at: 2 },
            { t: 'line', x1: 760, y1: f1(450 - (TM - 5.6) / 1.8 * 300), x2: 870, y2: f1(450 - (TM - 5.6) / 1.8 * 300), col: 'lime', w: 4, at: 4 }, { t: 'text', x: 815, y: 435, s: 'flat', col: 'lime', al: 'c', at: 4 },
            { t: 'path', pts: [[180, 150], [428.7, 300], [540, 460]], col: 'lime', w: 3, dash: [8, 7], at: 6 } ] },
        { k: 'draw', h: 'How does it know?',
          n: 'How can light know the quickest way before it has tried it? It does try. A wave goes every way there is. Give each way a little arrow, turned by the time it took. Now put the arrows end to end. Far from the best way, each arrow points somewhere else, and they curl up and come to nothing. Near the best way the times agree, so the arrows line up. They make nearly all of the light that arrives.',
          items: [
            { t: 'rect', x: 60, y: 300, w: 520, h: 190, col: 'blue', fill: WATER, at: 0 }, { t: 'circle', x: 180, y: 150, r: 7, col: 'ink', fill: 'ink', at: 0 }, { t: 'circle', x: 540, y: 460, r: 7, col: 'ink', fill: 'ink', at: 0 },
            ...dials.map(x => ({ t: 'path', pts: [[180, 150], [f1(60 + 100 * x), 300], [540, 460]], col: 'rgba(232,189,98,.5)', w: 1.6, at: 2 })),
            ...dials.map(x => { const a = turn(x), c = [60 + 100 * x, 300], n = turn(x) < 1.2; return { t: 'arrow', x1: f1(c[0] - 17 * Math.cos(a)), y1: f1(c[1] + 17 * Math.sin(a)), x2: f1(c[0] + 17 * Math.cos(a)), y2: f1(c[1] - 17 * Math.sin(a)), col: n ? 'lime' : 'rose', w: 3, at: 3 }; }),
            { t: 'path', pts: chain, col: 'rose', w: 3, at: 4, dur: 7 }, { t: 'path', pts: mid, col: 'lime', w: 6, at: 6, dur: 2 },
            { t: 'arrow', x1: chain[0][0], y1: chain[0][1], x2: chain[N][0], y2: chain[N][1], col: 'gold', w: 3.4, at: 7 },
            { t: 'text', x: 760, y: 130, s: 'all the arrows, end to end', col: 'dim', al: 'c', px: 18, at: 4 }, { t: 'text', x: 760, y: 470, s: 'gold: what arrives', col: 'gold', al: 'c', px: 19, at: 7 } ] },
        { k: 'eq', h: 'Snell\'s law, out of laziness',
          lines: ['T(x) = \\frac{n_1}{c}\\sqrt{a^2+x^2} + \\frac{n_2}{c}\\sqrt{b^2+(d-x)^2}', '0 = n_1\\,\\frac{x}{\\sqrt{a^2+x^2}} - n_2\\,\\frac{d-x}{\\sqrt{b^2+(d-x)^2}}', 'n_1\\sin\\theta_1 = n_2\\sin\\theta_2'], box: 2,
          note: '$n$: how many times slower than in empty space. Angles are measured from the normal, the line straight through the surface.',
          n: 'Write down the time. It is the way in each medium, by Pythagoras, divided by the speed there. At the flat place the derivative is zero. And look what those fractions are: the sines of the two angles. So n one sine theta one equals n two sine theta two. That is Snell\'s law, and we never mentioned a surface pushing on anything.' },
        { k: 'q', q: 'You stand beside a pond and look at a fish. Compared with where it is, the fish seems to be',
          qn: 'You stand beside a pond and look at a fish. Where does the fish seem to be?',
          o: ['exactly where it is', 'higher up', 'deeper down', 'nearer to you, at the same depth'], c: 1, a: 'Higher up',
          fig: [
            { t: 'rect', x: 575, y: 260, w: 350, h: 210, col: 'blue', fill: WATER }, { t: 'text', x: 912, y: 450, s: 'water', col: 'blue', al: 'r', px: 18 },
            { t: 'art', x: 630, y: 430, paths: [{ d: 'M-24 0 Q-4 -17 20 0 Q-4 17 -24 0 Z M-22 0 L-36 -10 L-36 10 Z', fill: 'gold', col: 'gold2', w: 1.5 }] },
            { t: 'line', x1: 640, y1: 415, x2: 740, y2: 260, col: 'gold', w: 3 }, { t: 'arrow', x1: 740, y1: 260, x2: 866, y2: 140, col: 'gold', w: 3 }, { t: 'text', x: 880, y: 125, s: 'eye', al: 'c', px: 18 } ],
          w: ['Leaving the water, a ray bends away from the normal', 'Your eye follows it straight back, to a place above the fish', 'Deeper (C) is what you get if it bent the other way'],
          an: 'Higher up. Coming out, the ray bends away from the normal. Your eye knows nothing of that, and follows the ray straight back, to a point above the fish. Deeper is what you would see if it bent the other way. So to catch it, aim low.' },
      ] },

      { t: 'No way out', sub: 'Light caught in glass', s: [
        { k: 'draw', h: 'Turn the lamp and lose the light',
          n: 'Put a lamp under water, and tilt it slowly. The ray comes out bent away from the normal, and a little bounces back. Keep tilting. The ray outside leans over faster than the one inside. At forty eight point eight degrees it skims along the surface. Tilt more, and Snell asks for a sine above one. There is no such angle. So nothing gets out, and all the light goes back down: total reflection.',
          items: [
            { t: 'rect', x: 60, y: 250, w: 840, h: 260, col: 'blue', fill: WATER, at: 0 }, { t: 'text', x: 80, y: 490, s: 'water, $n = 1.33$', col: 'blue', px: 18, at: 0 }, { t: 'text', x: 80, y: 130, s: 'air', col: 'dim', px: 18, at: 0 },
            { t: 'line', x1: 480, y1: 105, x2: 480, y2: 490, col: 'dim', w: 1.6, dash: [5, 7], at: 0 }, { t: 'text', x: 494, y: 480, s: 'normal', col: 'dim', px: 17, at: 0 },
            { t: 'line', x1: `480-225*sin(${TH})`, y1: `250+225*cos(${TH})`, x2: 480, y2: 250, col: 'gold', w: 5, at: 0, dur: 0.1 }, { t: 'circle', x: `480-225*sin(${TH})`, y: `250+225*cos(${TH})`, r: 11, col: 'gold2', fill: 'gold2', at: 0, dur: 0.1 },
            { t: 'line', x1: 480, y1: 250, x2: `480+225*sin(${TH})`, y2: `250+225*cos(${TH})`, col: 'rgba(246,165,138,.4)', w: 2, at: 0, dur: 0.1 },
            { t: 'line', x1: 480, y1: 250, x2: `480+(1-${OUT})*225*sin(${TH})`, y2: `250+(1-${OUT})*225*cos(${TH})`, col: 'rose', w: 5, at: 0, dur: 0.1 },
            { t: 'line', x1: 480, y1: 250, x2: `480+${OUT}*140*${SN}`, y2: `250-${OUT}*140*${CO}`, col: 'gold', w: 4, at: 0, dur: 0.1 },
            { t: 'text', x: 708, y: 190, s: '$\\sin\\theta_c = \\dfrac{n_2}{n_1} = \\dfrac{1}{1.33}$, $\\;\\theta_c = 48.8^\\circ$', col: 'violet', al: 'c', at: 4 }, { t: 'text', x: 840, y: 455, s: 'all of it', col: 'rose', al: 'r', at: 7 } ] },
        { k: 'draw', h: 'A thread of glass',
          n: 'A glass fibre lives on this. The core has a slightly larger n than the glass around it. Light that runs nearly along the thread meets the wall at a large angle, so all of it bounces, up to thousands of times a metre, round corners and under oceans. Light that comes in too steeply loses some at every bounce, and is soon gone.',
          items: [
            { t: 'rect', x: 60, y: 160, w: 840, h: 280, col: 'dim', fill: 'rgba(159,179,164,.12)', at: 1 }, { t: 'rect', x: 60, y: 220, w: 840, h: 160, col: 'blue', fill: GLASS, at: 1 },
            { t: 'text', x: 76, y: 190, s: 'cladding, $n_2 = 1.460$', col: 'dim', px: 18, at: 1 }, { t: 'text', x: 880, y: 244, s: 'core, $n_1 = 1.480$', al: 'r', col: 'blue', px: 18, at: 1 },
            { t: 'path', pts: [[60, 270], [280, 220], [900, 361]], col: 'lime', w: 2, at: 2 }, { t: 'flow', pts: [[60, 270], [280, 220], [900, 361]], speed: 230, n: 16, col: 'lime', r: 5, at: 2 },
            { t: 'path', pts: [[60, 300], [140, 380], [300, 220]], col: 'rose', w: 4, at: 3 }, { t: 'path', pts: [[300, 220], [460, 380]], col: 'rose', w: 2.4, at: 3.3 }, { t: 'path', pts: [[460, 380], [620, 220]], col: 'rose', w: 1.2, at: 3.6 },
            { t: 'arrow', x1: 140, y1: 380, x2: 215, y2: 430, col: 'rose', w: 2.4, at: 3 }, { t: 'arrow', x1: 300, y1: 220, x2: 375, y2: 170, col: 'rose', w: 2, at: 3.3 }, { t: 'arrow', x1: 460, y1: 380, x2: 535, y2: 430, col: 'rose', w: 1.5, at: 3.6 },
            { t: 'text', x: 880, y: 190, s: 'stays in', col: 'lime', al: 'r', at: 2 }, { t: 'text', x: 560, y: 415, s: 'leaks away', col: 'rose', at: 3.6 }, { t: 'text', x: 480, y: 480, s: 'angles drawn larger than they are', col: 'dim', al: 'c', px: 17, at: 2 } ] },
        { k: 'calc', h: 'How wide is the door?', q: 'A fibre has a core with $n_1 = 1.480$ and a cladding with $n_2 = 1.460$. Light comes in from air through the flat end. What is the largest angle $\\theta$ to the axis at which it stays inside?',
          qn: 'A fibre has a core of n one point four eight, and a cladding of n one point four six. Light comes in from air through the flat end. What is the largest angle to the axis at which it stays inside?',
          fig: [
            { t: 'rect', x: 690, y: 190, w: 230, h: 220, col: 'dim', fill: 'rgba(159,179,164,.12)' }, { t: 'rect', x: 690, y: 230, w: 230, h: 140, col: 'blue', fill: GLASS }, { t: 'line', x1: 570, y1: 300, x2: 920, y2: 300, col: 'dim', w: 1.6, dash: [5, 6] },
            { t: 'line', x1: 575, y1: 372, x2: 690, y2: 300, col: 'gold', w: 3.4 }, { t: 'line', x1: 690, y1: 300, x2: 850, y2: 230, col: 'gold', w: 3.4 }, { t: 'line', x1: 850, y1: 230, x2: 920, y2: 261, col: 'gold', w: 3.4 },
            { t: 'text', x: 618, y: 322, s: '$\\theta$', col: 'violet', al: 'c' }, { t: 'text', x: 762, y: 285, s: '$\\alpha$', col: 'violet', al: 'c' }, { t: 'text', x: 905, y: 350, s: '$n_1$', col: 'blue', al: 'r', px: 18 }, { t: 'text', x: 905, y: 391, s: '$n_2$', col: 'dim', al: 'r', px: 18 },
            { t: 'line', x1: 850, y1: 230, x2: 850, y2: 300, col: 'violet', w: 1.8, dash: [4, 5], step: 0 }, { t: 'text', x: 840, y: 262, s: '$\\theta_c$', col: 'violet', al: 'r', px: 18, step: 0 } ],
          steps: [
            { s: '$\\sin\\theta_c = \\dfrac{1.460}{1.480}$, so $\\theta_c = 80.6^\\circ$', why: 'total reflection at the wall', n: 'At the wall, the critical angle has sine one point four six over one point four eight. That is eighty point six degrees from the normal.' },
            { s: 'So $\\alpha \\le 90^\\circ - 80.6^\\circ = 9.4^\\circ$', why: 'the axis is at right angles to the wall\'s normal', n: 'Measured from the axis, that leaves at most nine point four degrees. Mind which line you measure from. This is where most people slip.' },
            { s: '$\\sin\\theta = n_1\\sin\\alpha = 0.242$, so $\\theta = 14.0^\\circ$', why: '$n_1\\sin\\alpha = \\sqrt{n_1^2 - n_2^2}$, the numerical aperture', n: 'Now go back through the flat end, with Snell. Sine theta is zero point two four two, so theta is fourteen degrees. That zero point two four two is the number printed on the fibre: its numerical aperture.' } ] },
        { k: 'q', q: 'A diamond ($n = 2.42$) has a critical angle of $24.4^\\circ$ in air. Under water ($n = 1.33$) it sparkles less. Its critical angle there is',
          qn: 'A diamond has n two point four two, and a critical angle of twenty four degrees in air. Under water it sparkles less. What is its critical angle there?',
          o: ['$18.1^\\circ$', '$24.4^\\circ$', '$33.3^\\circ$', '$48.8^\\circ$'], c: 2, a: '$\\sin\\theta_c = \\dfrac{1.33}{2.42}$, $\\;\\theta_c = 33.3^\\circ$',
          w: ['A larger critical angle catches less light inside', '$24.4^\\circ$ forgets that the outside matters', '$48.8^\\circ$ is water against air, with no diamond in it', '$18.1^\\circ$ multiplies the two: $1/(1.33\\times2.42)$'],
          an: 'Thirty three point three degrees: the sine is one point three three over two point four two. So fewer rays are caught. Twenty four forgets the water. Forty eight point eight is water against air. And eighteen multiplies the two indexes, where you need the ratio.' },
      ] },

      { t: 'What a lens is for', sub: 'Making every way equally long', s: [
        { k: 'draw', h: 'They all arrive together',
          n: 'Five flashes leave one point at the same moment, for one other point. The straight way is shortest, so the middle one wins. But we want them all to arrive together. Then all those ways count as quickest, and light takes every one of them. So slow the middle one down, with glass. Lots in the middle, less further out, none at the edge. Watch them now. A dead heat. That shape is a lens.',
          items: [
            { t: 'circle', x: 120, y: 305, r: 8, col: 'ink', fill: 'ink', at: 0 }, { t: 'circle', x: 840, y: 305, r: 8, col: 'ink', fill: 'ink', at: 0 }, { t: 'text', x: 120, y: 340, s: 'from here', col: 'dim', al: 'c', px: 18, at: 0 }, { t: 'text', x: 840, y: 340, s: 'to here', col: 'dim', al: 'c', px: 18, at: 0 },
            ...ways({ at: 0 }), ...HS.map(h => runner(h, false, { at: 0, until: 4, col: h ? 'gold2' : 'rose' })),
            { t: 'path', pts: lensPts, close: true, col: 'blue', fill: GLASS, w: 3, at: 4, dur: 1.5 }, ...HS.map(h => runner(h, true, { at: 5, col: h ? 'gold2' : 'lime' })),
            { t: 'text', x: 480, y: 490, s: 'in the glass light is slower by the factor $n$', col: 'blue', al: 'c', at: 5 } ] },
        { k: 'eq', h: 'The lens formula in two lines',
          lines: ['\\text{longer way at height } y:\\quad \\frac{y^2}{2s} + \\frac{y^2}{2s\'}', '\\text{less glass there:}\\quad (n-1)\\,\\frac{y^2}{2}\\left(\\frac1{R_1} - \\frac1{R_2}\\right)', '\\frac1s + \\frac1{s\'} = \\frac1f,\\qquad \\frac1f = (n-1)\\left(\\frac1{R_1} - \\frac1{R_2}\\right)'], box: 2,
          note: 'Magnification $m = -\\dfrac{s\'}{s}$. $s\' > 0$: behind the lens, real. $f < 0$: a lens that spreads light.',
          n: 'Now with symbols. A way that crosses the lens at height y is longer, by y squared over two s on one side, and the same with s prime on the other. It also meets less glass, which saves this much. Set them equal, and y drops out. That is the whole point: one lens works for every height at once. You are left with the lens formula.' },
        { k: 'q', q: 'You cover the upper half of a camera lens with your hand. The picture',
          qn: 'You cover the upper half of a camera lens with your hand. What happens to the picture?',
          o: ['loses its upper half', 'loses its lower half', 'is complete, but darker', 'disappears'], c: 2, a: 'Complete, but darker',
          w: ['Every point of the picture is made by light from all over the lens', 'Half the ways are gone, so half the light', 'A and B treat the lens as a window, where each part shows its own piece'],
          an: 'It is complete, but darker. Each point of the picture collects light from all over the lens, and you have taken away half of it. Losing the top or bottom would be true of a window, where each part shows its own piece.' },
        { k: 'q', q: 'A glass lens ($n = 1.5$) has $f = 30\\,\\text{cm}$ in air. Under water ($n = 1.33$) its focal length is about',
          qn: 'A glass lens of n one point five has a focal length of thirty centimetres in air. What is its focal length under water, where n is one point three three?',
          o: ['$23\\,\\text{cm}$', '$30\\,\\text{cm}$', '$40\\,\\text{cm}$', '$117\\,\\text{cm}$'], c: 3, a: '$f\' = 30\\times\\dfrac{1.5 - 1}{1.5/1.33 - 1} = 117\\,\\text{cm}$',
          w: ['Only the contrast counts: $n - 1$ falls from $0.5$ to $\\frac{1.5}{1.33} - 1 = 0.128$', '$30$ says only the shape matters', '$23$ and $40$ just divide or multiply by $1.33$'],
          an: 'A hundred and seventeen. What bends light is the contrast. In air n minus one is a half. In water it is only zero point one two eight, so the lens is nearly four times as weak. The same happens to your eyes when you swim without goggles.' },
      ] },

      { t: 'Where is the picture?', sub: 'Three rays and a sign', s: [
        { k: 'draw', h: 'Three rays find it',
          n: 'To find a picture, three rays from the tip are enough. One goes in flat, and leaves through the focus. One goes straight through the middle. One goes in through the near focus, and comes out flat. Where they cross is the tip of the picture, upside down. Now let the object walk. As it comes nearer, the picture runs away, and grows.',
          items: [
            { t: 'line', x1: 40, y1: 290, x2: 920, y2: 290, col: 'dim', w: 1.6, at: 0 }, { t: 'path', pts: outline(480, 290, 195, 20, 2), close: true, col: 'blue', fill: GLASS, w: 2.6, at: 0 },
            { t: 'circle', x: 590, y: 290, r: 5, fill: 'ink', col: 'ink', at: 0 }, { t: 'circle', x: 370, y: 290, r: 5, fill: 'ink', col: 'ink', at: 0 }, { t: 'text', x: 598, y: 266, s: '$F\'$', px: 18, at: 0 }, { t: 'text', x: 360, y: 314, s: '$F$', al: 'r', px: 18, at: 0 },
            { t: 'arrow', x1: 190, y1: 290, x2: 190, y2: 225, col: 'ink', w: 4, at: 0, until: 5 }, { t: 'text', x: 60, y: 130, s: 'object at $s$', px: 19, at: 0 },
            { t: 'path', pts: [[190, 225], [480, 225], [657.2, 329.7]], col: 'gold', w: 2.6, at: 1, dur: 1.6, until: 5 }, { t: 'path', pts: [[190, 225], [657.2, 329.7]], col: 'lime', w: 2.6, at: 2, dur: 1.6, until: 5 }, { t: 'path', pts: [[190, 225], [480, 329.7], [657.2, 329.7]], col: 'violet', w: 2.6, at: 3, dur: 1.6, until: 5 },
            { t: 'arrow', x1: 657.2, y1: 290, x2: 657.2, y2: 329.7, col: 'rose', w: 4, at: 4, until: 5 }, { t: 'text', x: 900, y: 130, s: 'picture at $s\' = \\dfrac{sf}{s-f}$', col: 'rose', al: 'r', at: 4 },
            { t: 'arrow', x1: `480-${SO}`, y1: 290, x2: `480-${SO}`, y2: 225, col: 'ink', w: 4, at: 5, dur: 0.1 },
            { t: 'line', x1: `480-${SO}`, y1: 225, x2: 480, y2: 225, col: 'gold', w: 2.6, at: 5, dur: 0.1 }, { t: 'line', x1: 480, y1: 225, x2: `480+${SI}`, y2: `290+${HI}`, col: 'gold', w: 2.6, at: 5, dur: 0.1 },
            { t: 'line', x1: `480-${SO}`, y1: 225, x2: `480+${SI}`, y2: `290+${HI}`, col: 'lime', w: 2.6, at: 5, dur: 0.1 },
            { t: 'line', x1: `480-${SO}`, y1: 225, x2: 480, y2: `290+${HI}`, col: 'violet', w: 2.6, at: 5, dur: 0.1 }, { t: 'line', x1: 480, y1: `290+${HI}`, x2: `480+${SI}`, y2: `290+${HI}`, col: 'violet', w: 2.6, at: 5, dur: 0.1 },
            { t: 'arrow', x1: `480+${SI}`, y1: 290, x2: `480+${SI}`, y2: `290+${HI}`, col: 'rose', w: 4, at: 5, dur: 0.1 },
            { t: 'text', x: 60, y: 415, s: 'flat, then through $F\'$', col: 'gold', px: 17, at: 1 }, { t: 'text', x: 60, y: 445, s: 'straight through the middle', col: 'lime', px: 17, at: 2 }, { t: 'text', x: 60, y: 475, s: 'through $F$, then flat', col: 'violet', px: 17, at: 3 } ] },
        { k: 'q', q: 'A lens has $f = 20\\,\\text{cm}$. You hold a stamp $15\\,\\text{cm}$ from it. The picture is',
          qn: 'A lens has a focal length of twenty centimetres. You hold a stamp fifteen centimetres from it. Where is the picture?',
          o: ['$60\\,\\text{cm}$ behind the lens, upside down', '$60\\,\\text{cm}$ away on the stamp\'s side, upright', '$8.6\\,\\text{cm}$ behind the lens, upside down', 'nowhere'], c: 1, a: '$\\dfrac1{s\'} = \\dfrac1{20} - \\dfrac1{15} = -\\dfrac1{60}$, $\\;m = +4$',
          w: ['Nearer than $f$ the rays still spread after the lens: a virtual picture, four times as large', 'A drops the minus sign', 'C adds $\\frac1{20}$ and $\\frac1{15}$', 'D is true only at exactly $20\\,\\text{cm}$'],
          an: 'Sixty centimetres away on the same side as the stamp, upright, and four times as large. It is a magnifying glass. Minus sixty means the rays only seem to come from there. A loses the minus sign, and C adds the fractions. No picture at all is only true at exactly twenty.' },
        { k: 'tip', warn: true, h: 'The second lens has its own ruler', wrong: 'Put the first $s\'$ straight into the second lens as $s$.', strikeAt: 1,
          p: 'The picture of lens 1 is the object of lens 2, and its distance is measured from lens 2: $s_2 = d - s\'_1$.',
          n: 'With two lenses, people take the first picture distance and feed it straight into the second lens. No. The picture of the first lens is the object of the second, but measure it again, from the second lens. So it is the gap between the lenses, minus s prime.' },
        { k: 'calc', h: 'Two lenses in a row', q: 'Lenses with $f_1 = 10\\,\\text{cm}$ and $f_2 = 20\\,\\text{cm}$ stand $40\\,\\text{cm}$ apart. An object is $15\\,\\text{cm}$ in front of the first. Where is the final picture, and how large?',
          qn: 'Two lenses, of focal length ten and twenty centimetres, stand forty centimetres apart. An object is fifteen centimetres in front of the first. Where is the final picture, and how large?',
          fig: [
            { t: 'line', x1: 565, y1: 290, x2: 925, y2: 290, col: 'dim', w: 1.6 }, { t: 'line', x1: 665, y1: 150, x2: 665, y2: 430, col: 'blue', w: 4 }, { t: 'line', x1: 905, y1: 150, x2: 905, y2: 430, col: 'blue', w: 4 }, { t: 'text', x: 665, y: 130, s: '$f_1$', col: 'blue', al: 'c' }, { t: 'text', x: 905, y: 130, s: '$f_2$', col: 'blue', al: 'c' },
            { t: 'arrow', x1: 575, y1: 290, x2: 575, y2: 262, w: 4 }, { t: 'text', x: 575, y: 244, s: '$1$', al: 'c', px: 18 },
            { t: 'arrow', x1: 845, y1: 290, x2: 845, y2: 346, col: 'gold', w: 4, step: 0 }, { t: 'text', x: 845, y: 366, s: '$-2$', col: 'gold', al: 'c', px: 18, step: 0 },
            { t: 'brace', x1: 845, y1: 270, x2: 905, y2: 270, col: 'violet', step: 1 }, { t: 'text', x: 875, y: 252, s: '$10$', col: 'violet', al: 'c', px: 18, step: 1 },
            { t: 'arrow', x1: 785, y1: 290, x2: 785, y2: 402, col: 'rose', w: 4, step: 2 }, { t: 'text', x: 785, y: 422, s: '$-4$', col: 'rose', al: 'c', px: 18, step: 2 } ],
          steps: [
            { s: '$\\dfrac1{s\'_1} = \\dfrac1{10} - \\dfrac1{15} = \\dfrac1{30}$: $30\\,\\text{cm}$, $m_1 = -2$', why: 'lens 1 alone, as if lens 2 were not there', n: 'Lens one alone. A tenth minus a fifteenth is a thirtieth, so the picture is thirty centimetres behind it, upside down and twice as large.' },
            { s: '$s_2 = 40 - 30 = 10\\,\\text{cm}$', why: 'measured from lens 2', n: 'From lens two, that is ten centimetres in front. And ten is less than its focal length of twenty, so expect a magnifying glass.' },
            { s: '$\\dfrac1{s\'_2} = \\dfrac1{20} - \\dfrac1{10}$: $s\'_2 = -20\\,\\text{cm}$, $m = (-2)(+2) = -4$', why: 'magnifications multiply', n: 'A twentieth minus a tenth: minus twenty centimetres. Upright, twice as large. Together, minus four. Seen from behind, the object is upside down and four times as large. That is how a microscope works.' } ] },
      ] },

      { t: 'Four stars that would not stay put', sub: 'The telescope', s: [
        { k: 'draw', h: 'Small angles, made large',
          n: 'A star is so far away that its light comes in parallel. The front lens, with a long focal length, starts to bring it together. Before it gets there, a small hollow lens makes it parallel again. So where is the gain? In the angle. Let the star drift a little to and fro. The light at your eye swings four times as far. The gain is one focal length over the other.',
          items: [
            { t: 'line', x1: 40, y1: 300, x2: 900, y2: 300, col: 'dim', w: 1.4, dash: [5, 7], at: 0 },
            ...[-52, 0, 52].flatMap(h => [[40, 300 + h, 200, 300 + h], [200, 300 + h, 620, 300 + h / 4], [620, 300 + h / 4, 880, 300 + h / 4]].map(([x1, y1, x2, y2], i) => ({ t: 'line', x1, y1, x2, y2, col: h ? 'gold' : 'gold2', w: 2.6, at: i + (i ? 0.3 : 0), until: 5 }))),
            ...[-52, 0, 52].flatMap(h => tele(h, { col: h ? 'gold' : 'gold2', at: 5 })),
            { t: 'path', pts: outline(200, 300, 112, 15, 2), close: true, col: 'blue', fill: GLASS, w: 2.6, at: 1 }, { t: 'text', x: 200, y: 440, s: '$f_o$, long', col: 'blue', al: 'c', at: 1 },
            { t: 'path', pts: outline(620, 300, 70, 4, 17), close: true, col: 'blue', fill: GLASS, w: 2.6, at: 2 }, { t: 'text', x: 620, y: 408, s: '$f_e$, short and hollow', col: 'blue', al: 'c', at: 2 },
            { t: 'text', x: 60, y: 140, s: 'from the star', col: 'gold', at: 0 }, { t: 'text', x: 900, y: 140, s: 'to your eye', col: 'gold', al: 'r', at: 2 }, { t: 'text', x: 480, y: 485, s: '$M = \\dfrac{f_o}{|f_e|}$', al: 'c', px: 26, at: 7 } ] },
        { k: 'draw', h: 'January 1610',
          n: 'In January sixteen ten, Galileo pointed his tube at Jupiter and saw small stars beside it, in a line. The next night they had moved. Night after night they changed places, and never left Jupiter. Here they are, with their true periods. The inner one goes round in less than two days. They were going round Jupiter. So not everything went round the Earth.',
          items: [
            { t: 'line', x1: 60, y1: 290, x2: 900, y2: 290, col: 'rgba(159,179,164,.3)', w: 1.2, at: 0 }, { t: 'circle', x: 480, y: 290, r: 14, col: 'gold2', fill: 'gold2', at: 0 }, { t: 'text', x: 480, y: 250, s: 'Jupiter', col: 'gold2', al: 'c', px: 18, at: 0 },
            ...MOONS.map(([, a, T, ph, c]) => ({ t: 'circle', x: `480+${f1(14 * a)}*cos(${ph}+${f4(2 * PI / (1.5 * T))}*t)`, y: 290, r: 6, col: c, fill: c, at: 0, dur: 0.3 })),
            ...MOONS.map(([n, a, T, , c], i) => ({ t: 'line', x1: 480 - f1(14 * a), y1: 350 + 36 * i, x2: 480 + f1(14 * a), y2: 350 + 36 * i, col: c, w: 3, at: 4 })),
            ...MOONS.map(([n, a, T, , c], i) => ({ t: 'text', x: i < 3 ? 480 + f1(14 * a) + 14 : 480 - 14 * 15 - 20, y: i < 3 ? 350 + 36 * i : 477, s: `${n}: ${T.toFixed(1)} days`, col: c, al: i < 3 ? 'l' : 'r', px: 17, at: i ? 4 : 5 })),
            { t: 'text', x: 60, y: 130, s: 'seen from the side, so every circle is a line', col: 'dim', px: 18, at: 3 } ] },
        { k: 'calc', h: 'What did Galileo see?', q: 'Galileo\'s best tube had $f_o = 980\\,\\text{mm}$ and a hollow eyepiece with $f_e = -50\\,\\text{mm}$. How much did it magnify, and how long was it? Callisto is $1.9$ million km from Jupiter, which was $630$ million km away. How wide was the gap in the tube?',
          qn: "Galileo's best tube had focal lengths of nine hundred and eighty millimetres, and minus fifty. How much did it magnify, and how long was it? Callisto is one point nine million kilometres from Jupiter, and Jupiter was six hundred and thirty million away. How wide was that gap in the tube?",
          fig: [
            { t: 'circle', x: 620, y: 190, r: 4, fill: 'gold2', col: 'gold2' }, { t: 'circle', x: 634, y: 190, r: 2, fill: 'blue', col: 'blue' }, { t: 'text', x: 590, y: 150, s: 'by eye: $0.17^\\circ$', col: 'dim', px: 18 },
            { t: 'text', x: 590, y: 265, s: 'in the tube', col: 'dim', px: 18, step: 2 }, { t: 'circle', x: 610, y: 320, r: 9, fill: 'gold2', col: 'gold2', step: 2 }, { t: 'circle', x: 890, y: 320, r: 5, fill: 'blue', col: 'blue', step: 2 }, { t: 'brace', x1: 610, y1: 350, x2: 890, y2: 350, col: 'rose', step: 2 }, { t: 'text', x: 750, y: 378, s: '$3.4^\\circ$', col: 'rose', al: 'c', step: 2 },
            { t: 'circle', x: 610, y: 430, r: 20, col: 'ink', fill: 'rgba(240,244,232,.3)', step: 2 }, { t: 'text', x: 642, y: 430, s: 'the full Moon, $0.5^\\circ$', col: 'dim', px: 17, step: 2 } ],
          steps: [
            { s: '$M = \\dfrac{980}{50} = 20$, upright', why: 'the hollow eyepiece keeps the picture the right way up', n: 'Nine hundred and eighty over fifty, about twenty times. And with a hollow eyepiece the picture stands upright.' },
            { s: 'Length $= 980 - 50 = 930\\,\\text{mm}$', why: 'the focal lengths add, and $f_e$ is negative', n: 'The lenses stand as far apart as the sum of their focal lengths. One is negative, so the tube is ninety three centimetres long.' },
            { s: '$\\dfrac{1.9}{630}\\,\\text{rad} = 0.17^\\circ$, times $20$: $3.4^\\circ$', why: 'small angle: size over distance', n: 'The gap is one point nine over six hundred and thirty radians, or zero point one seven degrees. Times twenty: three point four degrees, about seven full Moons side by side. Nobody could miss that.' } ] },
        { k: 'tip', more: true, h: 'From light to everything',
          p: 'Feynman, 1942: a particle takes every path, each with an arrow turned by its action over $\\hbar$. For large things only the paths beside Newton\'s line up.',
          n: 'A schoolteacher told the young Richard Feynman about Fermat, and about a thrown ball that obeys a rule like it. In nineteen forty two he turned the little arrows into a law for all matter. A ball takes every path too. Only the ones beside the path Newton drew line up.' },
        { k: 'xq', ctx: 'A lens of focal length $f$ throws a sharp picture of a lamp onto a wall at a distance $D$ from the lamp. The lens is at a distance $s$ from the lamp.',
          ctxn: 'A lens of focal length f throws a sharp picture of a lamp onto a wall, a distance D from the lamp. The lens is at a distance s from the lamp.',
          parts: [
            { q: 'Show that $D = \\dfrac{s^2}{s - f}$.', qn: 'Show that D is s squared over s minus f.', m: 2,
              a: ['M1 $D = s + s\'$ with $s\' = \\dfrac{sf}{s-f}$', 'A1 $D = \\dfrac{s(s-f) + sf}{s-f} = \\dfrac{s^2}{s-f}$'],
              an: 'Method: D is s plus s prime, and s prime is s f over s minus f. Answer: over one denominator, the s f terms cancel, and s squared is left.' },
            { q: 'Here $f = 20\\,\\text{cm}$ and $D = 100\\,\\text{cm}$. Find the two places for the lens, and say how the pictures differ.', qn: 'Now f is twenty centimetres and D is one hundred. Find the two places for the lens, and say how the pictures differ.', m: 3,
              a: ['M1 $s^2 - 100s + 2000 = 0$', 'A1 $s = 27.6\\,\\text{cm}$ or $72.4\\,\\text{cm}$', 'B1 Near the lamp the picture is larger than the lamp ($2.6$ times), near the wall smaller ($0.38$ times)'],
              an: 'Method: s squared minus one hundred s plus two thousand is zero. Answer: twenty seven point six, or seventy two point four centimetres. They add up to one hundred, because light can run the same way backwards. Last mark: near the lamp the picture is large, near the wall it is small.' },
            { q: 'How near can the wall be to the lamp before no sharp picture is possible?', qn: 'How near can the wall be to the lamp before no sharp picture is possible?', m: 2,
              a: ['M1 Real $s$ needs $D^2 - 4Df \\ge 0$', 'A1 $D \\ge 4f = 80\\,\\text{cm}$'],
              w: 'Setting $\\dfrac{dD}{ds} = 0$ gives $s = 2f$ and the same answer.',
              an: 'Method: the quadratic has a real answer only if D squared is at least four D f. Answer: four f, eighty centimetres. Setting the derivative to zero does it too.' } ] },
        { k: 'sum', p: ['Light takes the way whose time is stationary: $n_1\\sin\\theta_1 = n_2\\sin\\theta_2$', 'From dense to thin, beyond $\\sin\\theta_c = \\dfrac{n_2}{n_1}$, all of it is reflected', 'A lens makes all ways equally long: $\\dfrac1s + \\dfrac1{s\'} = \\dfrac1f$, $\\;m = -\\dfrac{s\'}{s}$', 'The picture of lens 1 is the object of lens 2, measured from lens 2', 'Telescope: $M = \\dfrac{f_o}{|f_e|}$'],
          n: 'So light tries every way, and the ones that agree are what you see. That gives Snell, the fibre, and the lens that makes all ways equal. Sketch two rays before you trust a sign. The lecture adds ray matrices, which turn a whole instrument into one multiplication.' },
      ] },
    ],
  });
})();
