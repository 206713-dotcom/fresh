// Classical Mechanics, topic 1 — Newton's laws, done with calculus. One lesson for the topic (format: beyond/FORMAT.md §7).
// Colours: velocity gold, forces rose, position and distance blue, potential energy lime, total energy violet, centre of mass gold2.
(function () {
  const T = (x, y, s, o) => Object.assign({ t: 'text', x, y, s }, o), A = (x1, y1, x2, y2, col, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col }, o), L = (x1, y1, x2, y2, o) => Object.assign({ t: 'line', x1, y1, x2, y2 }, o);
  const pos = a => `((abs(${a})+(${a}))/2)`, loop = P => `(t-${P}*floor(t/${P}))`, cap = (a, m) => `(${m}-${pos(m + '-' + a)})`;
  const ball = r => `M${-r} 0A${r} ${r} 0 1 0 ${r} 0A${r} ${r} 0 1 0 ${-r} 0Z`;
  // axes with readable numbers; curves are paths, so each can come with its own sentence
  const axes = (x, y, w, h, xr, yr, o = {}) => {
    const X = v => x + (v - xr[0]) / (xr[1] - xr[0]) * w, Y = v => y + h - (v - yr[0]) / (yr[1] - yr[0]) * h, y0 = Y(Math.max(yr[0], Math.min(yr[1], 0))), x0 = X(Math.max(xr[0], Math.min(xr[1], 0))), k = o.step != null ? { step: o.step } : { at: o.at || 0 };
    return { X, Y,
      xs: e => `(${X(0)}+${w / (xr[1] - xr[0])}*(${e}))`, ys: e => `(${Y(0)}-${h / (yr[1] - yr[0])}*(${e}))`,
      items: [{ t: 'graph', x, y, w, h, xr, yr, xt: (o.xt || []).map(v => [v[0], '']), yt: (o.yt || []).map(v => [v[0], '']), ...k },
        ...(o.xt || []).map(v => T(X(v[0]), y0 + 21, v[1], { px: 17, col: 'dim', al: 'c', ...k })), ...(o.yt || []).map(v => T(x0 - 12, Y(v[0]), v[1], { px: 17, col: 'dim', al: 'r', ...k }))],
      curve: (f, a, b, col, q) => ({ t: 'path', pts: Array.from({ length: 141 }, (_, i) => { const v = a + (b - a) * i / 140; return [X(v), Y(f(v))]; }), col, w: 3.2, dur: 1.4, ...q }) };
  };

  // the boat: 400 kg, 6 m/s, drag 80v: it dies away in 5 s steps and its bow never reaches the 30 m buoy (22 px to a metre)
  const die = 'exp(-t/5)', BOAT = [{ d: 'M-96 -4L-4 -4L-22 20L-82 20Z', fill: 'blue' }, { d: 'M-74 -4L-74 -26L-42 -26L-34 -4Z', fill: 'gold2' }];
  const s1 = axes(110, 330, 330, 150, [0, 30], [0, 6.6], { at: 1, xt: [[10, '10'], [20, '20'], [30, '30']], yt: [[6, '6']] }), d1 = axes(560, 330, 330, 150, [0, 30], [0, 33], { at: 4, xt: [[10, '10'], [20, '20'], [30, '30']], yt: [[30, '30']] });

  // one force, many futures
  const fu = axes(120, 120, 560, 380, [0, 4], [-8, 26], { xt: [[1, '1'], [2, '2'], [3, '3']], yt: [[10, '10'], [20, '20']] }), thr = (x0, v) => t => x0 + v * t - 5 * t * t;

  // a ball falling through syrup: speed settles in steps of 1.6 s (loop of 9 s)
  const u9 = loop(9), grow = `(1-exp(-${u9}/1.6))`, fallY = `(150+46*(${u9}-1.6*${grow}))`;
  const vt = axes(500, 140, 380, 320, [0, 5.6], [0, 1.3], { at: 2, xt: [[1, '$1$'], [2, '$2$'], [3, '$3$'], [4, '$4$'], [5, '$5$']], yt: [[1, '$v_T$']] });

  // speed against distance for stones thrown from the Earth (km/s, Earth radii): v^2 = v0^2 - 125(1 - 1/r)
  const es = axes(120, 120, 740, 360, [0.4, 9], [0, 14.5], { xt: [[1, '1'], [3, '3'], [5, '5'], [7, '7'], [9, '9']], yt: [[5, '5'], [10, '10']] }), ve = v0 => r => Math.sqrt(Math.max(0, v0 * v0 - 125 * (1 - 1 / r)));
  const esX = e => `(${es.X(0)}+${740 / 8.6}*(${e}))`, esY = (e, v2) => `(480-${360 / 14.5}*sqrt(abs(${v2}-125+125/(${e}))))`;

  // the double well V = x^4 - 2x^2, mass 1: the true motion, found by small steps and written as a sum of cosines (half speed)
  const V = x => x ** 4 - 2 * x * x, swing = E => {
    let x = Math.sqrt(1 + Math.sqrt(1 + E)), v = 0, n = 0; const dt = 1e-4, xs = [x]; let a = -4 * x ** 3 + 4 * x, half = 0;
    while (!half) { v += a * dt / 2; x += v * dt; a = -4 * x ** 3 + 4 * x; v += a * dt / 2; xs.push(x); n++; if (v >= 0 && n > 10) half = n; }
    const w = Math.PI / (half * dt), c = k => xs.slice(0, half).reduce((s, q, i) => s + (i ? 1 : .5) * q * Math.cos(k * Math.PI * i / half), 0) * (k ? 2 : 1) / half;
    return '(' + Array.from({ length: 9 }, (_, k) => `(${c(k).toFixed(5)})*cos(${(k * w / 2).toFixed(5)}*t)`).join('+') + ')';
  }, low = swing(-0.5), high = swing(0.8);
  const well = (at) => axes(130, 120, 640, 290, [-1.9, 1.9], [-1.25, 1.9], { at }), W1 = well(0), vOf = x => `(${x}^4-2*${x}^2)`;
  const bead = (x, E, at, until) => [L(W1.xs(x), 470, W1.xs(x), W1.ys(vOf(x)), { col: 'dim', w: 1.6, dash: [4, 6], at, until }), L(W1.xs(x), W1.ys(vOf(x)), W1.xs(x), W1.ys(String(E)), { col: 'gold', w: 8, at, until }), { t: 'circle', x: W1.xs(x), y: 470, r: 11, fill: 'gold2', col: 'gold2', at, until }];
  const track = at => [L(130, 482, 770, 482, { col: 'dim', w: 3, at }), T(786, 482, 'the real line', { col: 'dim', px: 17, at })];
  // the bottom of one valley, close up
  const zl = axes(80, 130, 340, 330, [-1.75, 1.75], [-1.3, 1.5], {}), zr = axes(560, 130, 330, 330, [0.55, 1.45], [-1.06, 0.1], { at: 2 });
  const wob = '(1+0.16*cos(2.4*t))', zX = `(${zr.X(0)}+${330 / .9}*${wob})`, zY = `(${130 + 330 - 1.06 / 1.16 * 330}-${330 / 1.16}*(${wob}^4-2*${wob}^2))`;
  // two atoms: energy against distance, in units of the depth and the resting distance
  const at2 = axes(600, 130, 310, 300, [0.7, 2.5], [-1.25, 1.6], { xt: [[2, '$2a$']], yt: [] }), LJ = r => r ** -12 - 2 * r ** -6;

  // a firework: bursts after 3 s, and the middle of the pieces keeps to the curve (loop of 11 s)
  const u8 = `(0.75*${loop(11.2)})`, cmx = `(110+78*${u8})`, cmy = `(490-130*${u8}+13*${u8}^2)`, aft = pos(u8 + '-2.4'), bits = [[32, -9], [-29, -17], [10, -26], [-22, 20], [9, 32]];
  // a 3 kg ball at 4 m/s hits a 1 kg ball: from the ground, and from the centre of mass (20 px to a metre)
  const w4 = `(${loop(8)}-4)`, H1 = k => `(${k}*abs(${w4}))`;
  // rocket
  const ROCK = [{ d: 'M-90 -34L70 -34Q120 -22 142 0Q120 22 70 34L-90 34Z', fill: 'rgba(140,200,255,.35)', col: 'blue', w: 3 }, { d: 'M-90 -34L-122 -58L-122 -30M-90 34L-122 58L-122 30M-90 -18L-112 -26L-112 26L-90 18', col: 'blue', w: 3 }];
  const ln = axes(120, 120, 740, 350, [0, 24], [0, 3.5], { xt: [[1, '1'], [2.718, '2.7'], [7.389, '7.4'], [20.09, '20.1']], yt: [[1, '$u$'], [2, '$2u$'], [3, '$3u$']] });

  BVL.add('cm-t1', {
    title: 'Newton\'s laws, done with calculus',
    intro: 'A boat that never stops and still never gets past thirty metres. Find out why, and F = ma turns from a formula into a machine for predicting the future: through syrup, off the Earth, over a hill of energy and into orbit.',
    chapters: [
      { t: 'The boat that never stops', sub: 'And never arrives', s: [
        { k: 'draw', h: 'Cut the engine',
          n: "A boat is doing six metres a second when the engine dies. The water drags on it, and the drag is proportional to its speed. So as it slows, the drag fades, and it slows less and less. It never actually stops. Not after a minute, not after a year. And yet there's a buoy thirty metres ahead, and the boat will never touch it. How can both be true?",
          items: [
            { t: 'art', x: `130+660*(1-${die})`, y: 190, paths: BOAT, at: 0 }, L(60, 212, 900, 212, { col: 'blue', w: 3, at: 0 }),
            A(`130+660*(1-${die})`, 150, `130+660*(1-${die})+110*${die}`, 150, 'gold', { at: 0 }), A(130, 240, 130, 222, 'dim', { w: 2, at: 0 }), T(130, 256, '$0$', { col: 'dim', px: 18, al: 'c', at: 0 }),
            ...s1.items, s1.curve(t => 6 * Math.exp(-t / 5), 0, 30, 'gold', { at: 1 }), T(122, 306, 'speed (m/s)', { col: 'gold', px: 18, at: 1 }), T(440, 524, 'time (s)', { col: 'dim', px: 17, al: 'r', at: 1 }), { t: 'art', x: s1.xs(cap('t', 30)), y: s1.ys(`6*${die}`), paths: [{ d: ball(8), fill: 'gold2', at: 1.3 }], at: 0 }, T(275, 410, 'never zero', { col: 'gold', px: 19, at: 3 }),
            { t: 'art', x: 804, y: 212, paths: [{ d: 'M-11 8L0 -46L11 8Z', fill: 'rose' }, { d: 'M0 -46L0 -60L16 -53L0 -47', fill: 'gold2' }], at: 5 }, T(804, 256, '$30\\,\\text{m}$', { col: 'rose', px: 20, al: 'c', at: 5 }),
            ...d1.items.map(i => Object.assign({}, i, { at: 5 })), d1.curve(t => 30 * (1 - Math.exp(-t / 5)), 0, 30, 'blue', { at: 5 }), L(560, d1.Y(30), 890, d1.Y(30), { col: 'rose', w: 2, dash: [6, 6], at: 5 }), T(572, 306, 'distance (m)', { col: 'blue', px: 18, at: 5 }), T(890, 524, 'time (s)', { col: 'dim', px: 17, al: 'r', at: 5 }), T(690, 420, 'never thirty', { col: 'blue', px: 19, at: 5 }), { t: 'art', x: d1.xs(cap('t', 30)), y: d1.ys(`30*(1-${die})`), paths: [{ d: ball(8), fill: 'gold2', at: 5.3 }], at: 0 }] },
        { k: 'pts', h: 'What you will be able to do', p: ['Turn any force into a prediction of the motion', 'Find a top speed without solving anything', 'Read where a particle can go from one graph', 'Turn the bottom of any valley into a spring', 'Say why a rocket is mostly fuel'],
          n: "At school, F equals m a was a place to put numbers. Today it's a machine: feed it a force and a start, and out comes the whole future." },
      ] },

      { t: 'One force, one start, one future', sub: 'F = ma is a differential equation', s: [
        { k: 'draw', h: 'Which of these is your ball?',
          n: "Here's a ball with only gravity on it. Every one of these curves obeys F equals m a. So the force alone doesn't tell you where the ball is. You need the height it starts from. That's still not enough. You also need how fast it starts: the slope at the beginning. Now one curve is left, and the ball has to follow it.",
          items: [
            ...fu.items, T(135, 112, 'height (m)', { col: 'blue', px: 18, at: 0 }), T(680, fu.Y(0) + 48, 'time (s)', { col: 'dim', px: 17, al: 'r', at: 0 }),
            ...[[0, 10], [0, 15], [0, 20]].map(([a, v]) => fu.curve(thr(a, v), 0, v === 20 ? 4 : (v + Math.sqrt(v * v + 120)) / 10, 'dim', { at: 1, until: v === 15 ? 6 : 5, w: 2.6 })),
            ...[[12, 0], [12, 9], [6, 4]].map(([a, v]) => fu.curve(thr(a, v), 0, (v + Math.sqrt(v * v + 20 * (a + 7))) / 10, 'dim', { at: 1, until: 3, w: 2.6 })),
            { t: 'circle', x: fu.X(0), y: fu.Y(0), r: 8, fill: 'blue', col: 'blue', at: 3 }, A(fu.X(0), fu.Y(0), fu.X(.62), fu.Y(9.3), 'gold', { w: 5, at: 5 }),
            fu.curve(thr(0, 15), 0, 3.4, 'gold2', { at: 6, w: 4.5 }), { t: 'circle', x: `${fu.X(0)}+${(fu.X(1) - fu.X(0))}*${loop(3.3)}`, y: `${fu.Y(0)}-${380 / 34}*(15*${loop(3.3)}-5*${loop(3.3)}^2)`, r: 11, fill: 'gold2', col: 'gold2', at: 6 },
            T(715, 190, '$m\\ddot x = F$', { px: 28, at: 1 }), T(715, 262, 'start: $x(0)$', { px: 22, col: 'blue', at: 3 }), T(715, 312, 'and $\\dot x(0)$', { px: 22, col: 'gold', at: 5 }), T(715, 375, 'one future', { px: 24, col: 'gold2', at: 6 })] },
        { k: 'tbl', h: 'What does the force depend on?', rows: [['The force depends on', 'Write $a$ as', 'Then'], ['time only, $F(t)$', '$\\dfrac{dv}{dt}$', 'integrate twice'], ['speed only, $F(v)$', '$\\dfrac{dv}{dt}$', 'separate $v$ and $t$'], ['position only, $F(x)$', '$v\\,\\dfrac{dv}{dx}$', 'separate $v$ and $x$']], at: [0, 2, 3, 4],
          n: "So how do you find that curve? Ask one question first: what does the force depend on? If it's time, integrate twice. If it's speed, separate v and t. If it's position, use the chain rule: d v by d t is d v by d x, times d x by d t. And d x by d t is just v. So the acceleration is v d v by d x." },
        { k: 'q', q: 'A $3\\,\\text{kg}$ particle starts from rest. The force on it grows with time: $F = 12t$ (newtons, seconds). What is its speed after $5\\,\\text{s}$?',
          qn: 'A three kilogram particle starts from rest. The force on it is twelve t newtons, so it keeps growing. How fast is it going after five seconds?',
          o: ['$20\\,\\text{m s}^{-1}$', '$50\\,\\text{m s}^{-1}$', '$100\\,\\text{m s}^{-1}$', '$150\\,\\text{m s}^{-1}$'], c: 1, a: '$\\dfrac{dv}{dt} = 4t \\;\\Rightarrow\\; v = 2t^2 = 50\\,\\text{m s}^{-1}$',
          w: ['The force depends on time, so integrate: $v = 2t^2 + C$, and $C = 0$ from rest', '$100$ is $v = at$ with the final acceleration, as if it had been that big all along', '$20$ is the acceleration at $5\\,\\text{s}$; $150$ forgets to divide by the mass'],
          an: "Fifty. The acceleration is four t, so the speed is two t squared. A hundred comes from v equals a t, with the last acceleration used for the whole trip. That formula needs a constant a." },
      ] },

      { t: 'When speed pushes back', sub: 'Drag, terminal speed, and the boat', s: [
        { k: 'draw', h: 'Dropped into syrup',
          n: "Drop a steel ball into syrup. Its weight never changes. At first it falls as if the syrup weren't there. But speed brings drag, and the drag grows until it matches the weight. Then nothing is left to accelerate it. That's the terminal speed, and you can find it without solving anything: just set the two forces equal. The full curve gets sixty three percent of the way in a time m over b.",
          items: [
            L(120, 120, 120, 500, { col: 'dim', w: 4, at: 0 }), L(330, 120, 330, 500, { col: 'dim', w: 4, at: 0 }), { t: 'rect', x: 122, y: 135, w: 206, h: 365, col: 'rgba(232,189,98,.1)', fill: 'rgba(232,189,98,.1)', at: 0 },
            { t: 'circle', x: 225, y: fallY, r: 20, fill: '#8fa3b0', col: 'ink', at: 0 }, A(225, `${fallY}+20`, 225, `${fallY}+92`, 'ink', { w: 5, at: 0, dur: .3 }), T(345, 300, 'upthrust', { col: 'dim', px: 17, at: 1 }), T(345, 324, 'left out', { col: 'dim', px: 17, at: 1 }),
            A(225, `${fallY}-20`, 225, `${fallY}-20-72*${grow}`, 'rose', { w: 5, at: 0, dur: .3 }), T(345, 180, 'drag $bv$', { col: 'rose', px: 20, at: 3 }), T(345, 470, 'weight $mg$', { px: 20, at: 1 }),
            ...vt.items, T(512, 118, 'speed', { col: 'gold', px: 18, at: 2 }), T(880, 505, 'time, in steps of $m/b$', { col: 'dim', px: 17, al: 'r', at: 2 }),
            vt.curve(x => x, 0, 1.25, 'dim', { dash: [7, 6], at: 2, w: 2.6 }), T(600, 172, 'no drag', { col: 'dim', px: 18, at: 2 }), vt.curve(x => 1 - Math.exp(-x), 0, 5.6, 'gold', { at: 3 }), L(500, vt.Y(1), 880, vt.Y(1), { col: 'rose', w: 2, dash: [6, 6], at: 4 }),
            { t: 'circle', x: `500+${380 / 5.6}*${u9}/1.6`, y: `460-${320 / 1.3}*${grow}`, r: 8, fill: 'gold2', col: 'gold2', at: 0 },
            T(705, 315, '$mg = bv_T$', { px: 25, col: 'rose', at: 5 }), { t: 'circle', x: vt.X(1), y: vt.Y(.632), r: 7, col: 'gold2', fill: 'gold2', at: 6 }, T(vt.X(1) + 16, vt.Y(.632) + 20, '$63\\%$', { col: 'gold2', px: 19, at: 6 })] },
        { k: 'eq', h: 'The curve, in four lines', lines: ['m\\frac{dv}{dt} = mg - bv', '\\frac{dv}{v_T - v} = \\frac bm\\,dt, \\qquad v_T = \\frac{mg}b', '-\\ln\\!\\left(1-\\frac v{v_T}\\right) = \\frac{bt}m', 'v = v_T\\left(1-e^{-bt/m}\\right)'], box: 3, at: [0, 1, 3, 4],
          n: "Down is positive. Divide by m, and pull out the terminal speed: now all the v's sit on one side and the t on the other. Integrate both sides, from rest. Undo the logarithm, and there's the curve." },
        { k: 'calc', h: 'The boat, settled', q: 'A $400\\,\\text{kg}$ boat moving at $6\\,\\text{m s}^{-1}$ turns off its engine. The drag is $80v$ newtons. How far does it go, and how long does it take?',
          qn: 'The boat is four hundred kilograms, doing six metres a second. The drag is eighty v. How far does it go, and how long does it take?',
          fig: (() => { const g = axes(620, 140, 280, 290, [0, 35], [0, 7], { xt: [[10, '10'], [20, '20'], [30, '30']], yt: [[6, '6']], step: 1 }); return [...g.items, g.curve(x => 6 - x / 5, 0, 30, 'gold', { step: 1 }), T(632, 120, 'speed (m/s)', { col: 'gold', px: 18, step: 1 }), T(910, 478, 'distance (m)', { col: 'blue', px: 18, al: 'r', step: 1 }), { t: 'circle', x: g.X(30), y: g.Y(0), r: 8, fill: 'rose', col: 'rose', step: 2 }, T(g.X(30) + 6, g.Y(.85), '$30\\,\\text{m}$', { col: 'rose', px: 20, step: 2 })]; })(),
          steps: [
            { s: '$400\\,v\\dfrac{dv}{dx} = -80v$', why: 'we want a distance, so use $v\\,\\tfrac{dv}{dx}$', n: "The question is about distance, so write the acceleration as v d v by d x. And look: there's a v on both sides." },
            { s: '$\\dfrac{dv}{dx} = -\\dfrac15 \\;\\Rightarrow\\; v = 6 - \\dfrac x5$', why: 'the $v$ cancels', n: "Cancel it. Every metre costs it a fifth of a metre per second. Against distance, that's a straight line." },
            { s: '$v \\to 0$ at $x = 30\\,\\text{m}$', why: 'in general $x = \\dfrac{mv_0}{b}$', n: 'That line runs out at thirty metres. There is the buoy.' },
            { s: '$400\\,\\dfrac{dv}{dt} = -80v \\;\\Rightarrow\\; v = 6e^{-t/5}$: never zero', why: 'now ask about time instead', n: "Now ask about time. The same force gives an exponential, six e to the minus t over five, and that's never zero. Both halves of the puzzle, one equation." } ] },
        { k: 'q', q: 'Things moving fast in air feel a drag closer to $cv^2$. A skydiver of $80\\,\\text{kg}$ has $c = 0.25\\,\\text{kg m}^{-1}$. The terminal speed is ($g = 9.81\\,\\text{m s}^{-2}$)',
          qn: 'Big fast things in air feel a drag nearer to c v squared. A skydiver of eighty kilograms has c equal to zero point two five. What is the terminal speed?',
          o: ['$17.9\\,\\text{m s}^{-1}$', '$56.0\\,\\text{m s}^{-1}$', '$3140\\,\\text{m s}^{-1}$', 'there is none: the speed keeps growing'], c: 1, a: '$mg = cv^2 \\;\\Rightarrow\\; v = \\sqrt{\\dfrac{mg}{c}} = 56.0\\,\\text{m s}^{-1}$',
          w: ['Balance the forces: $80(9.81) = 0.25v^2$', '$3140$ forgets the square root: nine times the speed of sound', '$17.9$ leaves $g$ out, balancing a mass against a force'],
          an: "Fifty six metres a second, about two hundred kilometres an hour. Set the forces equal and take the root. Forget the root, and your skydiver is doing nine times the speed of sound." },
      ] },

      { t: 'When position decides', sub: 'How fast to leave the Earth?', s: [
        { k: 'draw', h: 'Three stones, straight up',
          n: "Throw a stone straight up, and ignore the air. Gravity weakens with distance, so this force depends on position. Here's the speed, against the distance from the centre of the Earth. Leave at ten kilometres a second, and you get to five Earth radii before you fall back. Leave at thirteen, and some speed is left over, however far you go. In between there's a stone that only just makes it.",
          items: [
            ...es.items, T(135, 112, 'speed (km/s)', { col: 'gold', px: 18, at: 0 }), T(860, 528, 'distance from the centre (Earth radii)', { col: 'dim', px: 17, al: 'r', at: 2 }), L(es.X(1), 120, es.X(1), 480, { col: 'blue', w: 2, dash: [5, 6], at: 2 }), T(es.X(1) + 10, 455, 'surface', { col: 'blue', px: 18, at: 2 }),
            es.curve(ve(10), 1, 5, 'rose', { at: 3 }), T(es.X(5) + 12, 455, 'falls back', { col: 'rose', px: 19, at: 3 }), { t: 'circle', x: esX('3-2*cos(0.8*t)'), y: esY('(3-2*cos(0.8*t))', 100), r: 9, fill: 'rose', col: 'rose', at: 3.5 },
            es.curve(ve(13), 1, 9, 'lime', { at: 4 }), T(es.X(8.9), 262, 'speed to spare', { col: 'lime', px: 19, al: 'r', at: 4 }), { t: 'circle', x: esX(cap('(1+0.8*t)', 9)), y: esY(cap('(1+0.8*t)', 9), 169), r: 9, fill: 'lime', col: 'lime', at: 4.5 },
            es.curve(r => Math.sqrt(125 / r), 1, 9, 'gold', { at: 5, w: 4.5 }), T(es.X(8.9), 362, 'only just', { col: 'gold', px: 21, al: 'r', at: 5 }), { t: 'circle', x: esX(cap('(1+0.8*t)', 9)), y: esY(cap('(1+0.8*t)', 9), 125), r: 9, fill: 'gold2', col: 'gold2', at: 5.4 }] },
        { k: 'eq', h: 'Escape speed', lines: ['v\\,\\frac{dv}{dr} = -\\frac{GM}{r^2}', '\\tfrac12v^2 - \\tfrac12v_0^2 = \\frac{GM}r - \\frac{GM}R', 'r\\to\\infty,\\; v\\to0:\\quad v_0 = \\sqrt{\\frac{2GM}R} = \\sqrt{2gR}', 'v_0 = \\sqrt{2(9.81)(6.37\\times10^6)} = 11.2\\ \\text{km s}^{-1}'], box: 3, at: [0, 1, 3, 5],
          n: "Use v d v by d r. Integrate from the surface outwards. Half v squared on the left, one over r on the right. The stone that only just makes it has nothing left at infinity, so both of those vanish. Notice the stone's mass never came in. Eleven point two kilometres a second, for a pebble or a battleship." },
      ] },

      { t: 'One graph that says where you can go', sub: 'Energy and potential wells', s: [
        { k: 'draw', h: 'The gap is the motion',
          n: "Look at what just happened: half v squared, changed by an integral of the force. Give that integral a name. The potential energy, V, is minus the integral of F. Turn that round: the force is minus the slope of V. Now draw a level line at the total energy. The gap between line and curve is the kinetic energy. Where they meet, the gap is gone, and the particle turns back. It's trapped.",
          items: [
            ...W1.items, T(W1.X(0) + 12, 112, 'energy', { col: 'dim', px: 18, at: 0 }), T(794, W1.Y(0), '$x$', { px: 20, col: 'dim', at: 0 }), W1.curve(V, -1.66, 1.66, 'lime', { at: 2 }), T(W1.X(1.66) + 14, 124, '$V$', { col: 'lime', px: 24, at: 2 }), T(160, 430, '$F = -\\dfrac{dV}{dx}$', { px: 22, col: 'rose', at: 3 }),
            L(130, W1.Y(-.5), 770, W1.Y(-.5), { col: 'violet', w: 2.6, at: 4 }), T(786, W1.Y(-.5), '$E = -\\tfrac12$', { col: 'violet', px: 20, at: 4 }),
            ...track(4).map(i => i), ...bead(low, -.5, 5), T(822, 200, '$\\tfrac12mv^2 = E - V$', { px: 20, col: 'gold', al: 'c', at: 5 }),
            ...[.5412, 1.3066].map(x => ({ t: 'circle', x: W1.X(x), y: W1.Y(-.5), r: 7, col: 'rose', fill: 'rose', at: 6 })), T(W1.X(.92), W1.Y(-.5) - 24, 'turns back', { col: 'rose', px: 18, al: 'c', at: 6, until: 99 })] },
        { k: 'draw', h: 'Turn up the energy',
          n: "Now give it more energy. The line clears the hill in the middle, so the particle crosses from one valley to the other and back. Watch it slow down over the top, where the gap is thin, and race through the valleys. Flat places on the curve have no force. At the bottom of a valley a nudge is pushed back: stable. On top of the hill a nudge grows: unstable.",
          items: [
            ...W1.items, W1.curve(V, -1.66, 1.66, 'lime', { at: 0 }), T(W1.X(1.62) + 14, 135, '$V$', { col: 'lime', px: 24, at: 0 }), T(794, W1.Y(0), '$x$', { px: 20, col: 'dim', at: 0 }),
            L(130, W1.Y(.8), 770, W1.Y(.8), { col: 'violet', w: 2.6, at: 0 }), T(786, W1.Y(.8), '$E = 0.8$', { col: 'violet', px: 20, at: 0 }), ...track(0), ...bead(high, .8, 1),
            ...[-1, 1].map(x => ({ t: 'circle', x: W1.X(x), y: W1.Y(-1), r: 8, col: 'green', fill: 'green', at: 4 })), { t: 'circle', x: W1.X(0), y: W1.Y(0), r: 8, col: 'rose', fill: 'rose', at: 5 }, T(W1.X(1), W1.Y(-1) + 28, 'stable', { col: 'green', px: 19, al: 'c', at: 4 }), T(W1.X(-1), W1.Y(-1) + 28, 'stable', { col: 'green', px: 19, al: 'c', at: 4 }), T(W1.X(0) + 16, W1.Y(.42), 'unstable', { col: 'rose', px: 19, at: 5 })] },
        { k: 'tip', warn: true, h: 'The curve is not a track', wrong: 'The particle slides along the curve of $V$, up and down the hills.',
          p: 'The particle moves only along the $x$ axis. The height of the curve is an energy, not a place. The ball-on-a-hill picture is a good memory aid for which way it is pushed, and nothing more.', strikeAt: 1,
          n: "The classic misreading is that the particle rides along this curve. It doesn't. It moves left and right on a line, and the height is an energy. V could belong to a spring, with no hill anywhere." },
        { k: 'q', q: 'A particle of mass $1$ sits at $x = 1$, at the bottom of a valley of $V = x^4 - 2x^2$. What is the least speed that gets it into the other valley?',
          qn: 'A particle of mass one sits at x equals one, at the bottom of the right hand valley. What is the least speed that gets it into the other one?',
          o: ['$1$', '$\\sqrt2$', '$2$', 'any speed at all'], c: 1, a: '$\\tfrac12v^2 + V(1) = V(0) \\;\\Rightarrow\\; \\tfrac12v^2 - 1 = 0,\\; v = \\sqrt2$',
          w: ['The top of the hill is at $x = 0$, where $V = 0$; the valley is at $V = -1$', 'So the climb is $1$, and $\\tfrac12v^2$ must pay for it', '$1$ forgets the half; $2$ forgets to take the root'],
          an: "Root two. The valley sits at minus one and the hilltop at zero, so the climb costs one. Half v squared must be at least one. One drops the half, and two forgets the root." },
      ] },

      { t: 'Every valley is a spring', sub: 'If you only nudge it', s: [
        { k: 'draw', h: 'Zoom in on the bottom',
          n: "Here's an odd thing about valleys. Zoom in on the bottom. It looks like a parabola. Nearly every smooth valley does. And we know what has a parabola for its energy: half k x squared, a spring. The stiffness is the second derivative of V at the bottom. So for small wobbles, omega squared is V double dash over m.",
          items: [
            ...zl.items, zl.curve(V, -1.62, 1.62, 'lime', { at: 0 }), T(zl.X(1.62) + 14, 136, '$V$', { col: 'lime', px: 22, at: 0 }), { t: 'hl', x: zl.X(.66), y: zl.Y(-.62), w: zl.X(1.34) - zl.X(.66), h: zl.Y(-1.1) - zl.Y(-.62), at: 1 },
            A(zl.X(1.4), zl.Y(-.85), 530, 380, 'dim', { w: 2, at: 1 }), { t: 'rect', x: 545, y: 120, w: 360, h: 350, col: 'gold', at: 1 },
            { t: 'path', pts: Array.from({ length: 101 }, (_, i) => { const x = .55 + .9 * i / 100; return [zr.X(x), zr.Y(V(x))]; }).filter(p => p[1] > 125), col: 'lime', w: 4, at: 1.4 },
            { t: 'path', pts: Array.from({ length: 101 }, (_, i) => { const x = .55 + .9 * i / 100; return [zr.X(x), zr.Y(-1 + 4 * (x - 1) ** 2)]; }).filter(p => p[1] > 125), col: 'gold', w: 3, dash: [9, 7], at: 2 },
            T(725, 250, 'parabola', { col: 'gold', px: 19, al: 'c', at: 2 }), { t: 'circle', x: zX, y: zY, r: 10, fill: 'gold2', col: 'gold2', at: 4 },
            T(725, 185, '$k = V\'\'(x_0)$', { px: 24, al: 'c', at: 5 }), T(250, 500, '$\\omega^2 = V\'\'(x_0)/m$', { px: 24, col: 'gold', al: 'c', at: 6 })] },
        { k: 'calc', h: 'How stiff is the bond between two atoms?', q: 'Two atoms a distance $r$ apart have energy $V = \\varepsilon\\left[\\left(\\dfrac ar\\right)^{12} - 2\\left(\\dfrac ar\\right)^6\\right]$. Where do they rest, and how stiff is the bond? For argon, $\\varepsilon = 1.65\\times10^{-21}\\,\\text{J}$ and $a = 3.8\\times10^{-10}\\,\\text{m}$.',
          qn: "Two atoms attract from far away, and push back hard up close. This energy is a good model of that. Where do they rest, and how stiff is the bond between them?",
          fig: [...at2.items, at2.curve(LJ, .9, 2.45, 'lime', {}), T(612, 118, '$V$', { col: 'lime', px: 22 }), T(918, at2.Y(0) - 20, '$r$', { px: 20, col: 'dim', al: 'r' }), { t: 'circle', x: at2.X(1), y: at2.Y(-1), r: 8, col: 'gold2', fill: 'gold2', step: 1 }, L(at2.X(1), at2.Y(0), at2.X(1), at2.Y(-1), { col: 'gold2', w: 1.8, dash: [5, 5], step: 1 }), T(at2.X(1) + 8, at2.Y(0) - 18, '$a$', { col: 'gold2', px: 20, step: 1 }), T(at2.X(1) + 30, at2.Y(-1) + 10, 'depth $\\varepsilon$', { col: 'gold2', px: 18, step: 1 }),
            { t: 'path', pts: Array.from({ length: 61 }, (_, i) => { const x = .84 + .32 * i / 60; return [at2.X(x), at2.Y(-1 + 36 * (x - 1) ** 2)]; }), col: 'gold', w: 3, dash: [8, 6], step: 2 }],
          steps: [
            { s: '$V\' = \\varepsilon\\left[-\\dfrac{12a^{12}}{r^{13}} + \\dfrac{12a^6}{r^7}\\right] = 0$', why: 'at rest the force is zero', n: 'At rest there is no force, so the slope is zero.' },
            { s: '$a^6 = r^6 \\;\\Rightarrow\\; r = a$, with $V(a) = -\\varepsilon$', why: 'so $\\varepsilon$ is the energy that breaks the bond', n: 'The twelves cancel, and r equals a. The energy there is minus epsilon, so epsilon is what it costs to pull them apart.' },
            { s: '$V\'\'(a) = \\dfrac{\\varepsilon}{a^2}(156 - 84) = \\dfrac{72\\varepsilon}{a^2}$', why: 'differentiate again, then put $r = a$', n: 'Differentiate once more, then put r equal to a. A hundred and fifty six minus eighty four: the stiffness is seventy two epsilon over a squared.' },
            { s: 'Argon: $k = \\dfrac{72(1.65\\times10^{-21})}{(3.8\\times10^{-10})^2} = 0.82\\,\\text{N m}^{-1}$', why: 'two cold argon atoms', n: "For two argon atoms, that's zero point eight two newtons per metre. Hang an apple on a spring that soft, and it would stretch by more than a metre." } ] },
      ] },

      { t: 'The thing a crash cannot change', sub: 'Momentum and the centre of mass', s: [
        { k: 'draw', h: 'Follow the middle',
          n: "A firework climbs, and bursts. Pieces go everywhere. But every push inside it came as a pair, equal and opposite, so inside the sum they cancel. Only gravity is left. So the average position of the pieces, the centre of mass, carries on along the same curve, as if nothing had happened.",
          items: [
            L(60, 496, 900, 496, { col: 'dim', w: 3, at: 0 }), { t: 'path', pts: Array.from({ length: 61 }, (_, i) => { const u = i / 6.1; return [110 + 78 * u, 490 - 130 * u + 13 * u * u]; }), col: 'dim', w: 2, dash: [6, 8], at: 0 },
            ...bits.map(([a, b], i) => ({ t: 'circle', x: `${cmx}+${a}*${aft}`, y: `${cmy}+${b}*${aft}`, r: 8, fill: ['rose', 'blue', 'lime', 'violet', 'rose'][i], col: ['rose', 'blue', 'lime', 'violet', 'rose'][i], at: 0, dur: .2 })),
            { t: 'circle', x: cmx, y: cmy, r: 13, col: 'gold2', w: 3.5, at: 0, dur: .2 }, T(110, 128, '$\\dot{\\mathbf P} = \\mathbf F_{\\text{outside}}$', { px: 25, at: 3 }), T(110, 180, 'centre of mass', { col: 'gold2', px: 20, at: 4 }), T(110, 216, '$M\\ddot{\\mathbf R} = \\mathbf F_{\\text{outside}}$', { col: 'gold2', px: 23, at: 4 })] },
        { k: 'q', q: 'A $60\\,\\text{kg}$ person walks $4\\,\\text{m}$ from one end of a $180\\,\\text{kg}$ raft to the other. The water gives no friction. How far does the raft move?',
          qn: 'A sixty kilogram person walks four metres, from one end of a hundred and eighty kilogram raft to the other. The water gives no friction. How far does the raft move?',
          o: ['it does not move', '$1.0\\,\\text{m}$', '$1.33\\,\\text{m}$', '$4.0\\,\\text{m}$'], c: 1, a: '$60(4 - d) = 180d \\;\\Rightarrow\\; d = 1.0\\,\\text{m}$',
          w: ['No outside force along the water, so the centre of mass stays put', 'The raft slides back $d$, so over the water the person goes only $4 - d$', '$1.33$ uses $60(4) = 180d$: it forgets the raft carries the person back'],
          an: "One metre. Nothing outside pushes along the water, so the centre of mass can't shift. The raft slides back d, so the person only gains four minus d. One point three three forgets that the floor was moving too." },
        { k: 'draw', h: 'Two balls, two points of view',
          n: "Three kilograms at four metres a second hits one kilogram at rest. They bounce, and no energy is lost. From the ground that's two equations, one with squares. So don't stand on the ground. Ride with the centre of mass, at three metres a second. From there, each ball goes straight back out at the speed it came in. Now add the three back on, and you get two and six.",
          items: [
            T(80, 120, 'from the ground', { col: 'dim', px: 20, at: 0 }), L(60, 262, 900, 262, { col: 'dim', w: 2.6, at: 0 }), { t: 'circle', x: `368+20*(3*${w4}-abs(${w4}))`, y: 232, r: 28, fill: 'blue', col: 'blue', at: 0, dur: .3 }, { t: 'circle', x: `416+60*(${w4}+abs(${w4}))`, y: 242, r: 19, fill: 'rose', col: 'rose', at: 0, dur: .3 },
            T(280, 160, 'in: $4$ and $0$', { px: 21, al: 'c', at: 0.5 }), T(700, 160, 'out: $2$ and $6$', { px: 21, col: 'gold', al: 'c', at: 6 }),
            T(80, 330, 'riding with the centre of mass', { col: 'gold2', px: 20, at: 4 }), L(60, 472, 900, 472, { col: 'dim', w: 2.6, at: 4 }), { t: 'art', x: `452-${H1(20)}`, y: 443, paths: [{ d: ball(28), fill: 'blue', at: 4 }], at: 0 }, { t: 'art', x: `500+${H1(60)}`, y: 452, paths: [{ d: ball(19), fill: 'rose', at: 4 }], at: 0 },
            T(280, 370, 'in: $+1$ and $-3$', { px: 21, al: 'c', at: 5 }), T(700, 370, 'out: $-1$ and $+3$', { px: 21, col: 'gold', al: 'c', at: 5.5 }), T(480, 508, '$V = \\tfrac{3(4)}{3+1} = 3\\,\\text{m s}^{-1}$', { px: 20, al: 'c', at: 4 })] },
      ] },

      { t: 'Speeding up with nothing to push on', sub: 'The rocket equation', s: [
        { k: 'draw', h: 'Ride the rocket for a moment',
          n: "A rocket in empty space has nothing to push against, except its own fuel. Ride along for one short moment, so the rocket is at rest. It throws a little gas backwards, at speed u measured from the rocket. Total momentum was zero, and it stays zero. So what the gas takes back, the rocket takes forward: m d v equals u times the mass thrown out.",
          items: [
            ...[[140, 130], [300, 470], [470, 120], [640, 490], [800, 150], [880, 430], [200, 330], [730, 250]].map(([x, y], i) => ({ t: 'circle', x: `${x}-(18*t-${920}*floor((18*t+${920 - x})/920))`, y, r: 2.6, fill: 'dim', col: 'dim', at: 0, dur: .3 })),
            { t: 'art', x: 520, y: 290, paths: ROCK, at: 0 }, T(515, 290, '$m$', { px: 28, al: 'c', at: 0 }),
            { t: 'flow', pts: [[402, 275], [90, 236]], speed: 150, n: 8, r: 6, col: 'rose', at: 2 }, { t: 'flow', pts: [[402, 290], [90, 290]], speed: 150, n: 8, r: 7, col: 'rose', at: 2 }, { t: 'flow', pts: [[402, 305], [90, 344]], speed: 150, n: 8, r: 6, col: 'rose', at: 2 },
            A(330, 385, 130, 385, 'rose', { w: 4, at: 2 }), T(230, 415, '$u$, from the rocket', { col: 'rose', px: 20, al: 'c', at: 2 }), A(675, 290, 790, 290, 'gold', { w: 5, at: 4 }), T(805, 290, '$dv$', { col: 'gold', px: 24, at: 4 }),
            T(480, 490, '$m\\,dv = -u\\,dm$', { px: 27, al: 'c', at: 4 }), T(480, 525, '$dm$ is negative: the rocket gets lighter', { px: 17, col: 'dim', al: 'c', at: 4.5 })] },
        { k: 'draw', h: 'The cruel logarithm',
          n: "Divide by m and integrate, and out comes a logarithm. The speed you gain is u times the log of the starting mass over the final mass. To gain u, start two point seven times heavier than you finish. To gain two u, that's seven point four times. For three u, twenty. To double the gain, you square the ratio.",
          items: [
            ...ln.items, T(135, 112, 'speed gained', { col: 'gold', px: 18, at: 0 }), T(860, 518, 'starting mass $\\div$ final mass', { col: 'dim', px: 18, al: 'r', at: 0 }), ln.curve(Math.log, 1, 23.5, 'gold', { at: 0 }), T(440, 395, '$\\Delta v = u\\ln\\dfrac{m_0}{m_1}$', { px: 28, at: 1 }),
            ...[[1, 2], [2, 3], [3, 4]].flatMap(([k, at]) => { const x = Math.exp(k); return [L(ln.X(x), ln.Y(0), ln.X(x), ln.Y(k), { col: 'rose', w: 2, dash: [5, 5], at }), L(ln.X(0), ln.Y(k), ln.X(x), ln.Y(k), { col: 'rose', w: 2, dash: [5, 5], at }), { t: 'circle', x: ln.X(x), y: ln.Y(k), r: 7, fill: 'rose', col: 'rose', at }]; }),
            { t: 'circle', x: `${ln.X(0)}+${740 / 24}*exp(${cap('0.35*t', 3.1)})`, y: `470-100*${cap('0.35*t', 3.1)}`, r: 10, col: 'gold2', w: 3.4, at: 2 }] },
        { k: 'q', q: 'A rocket is $80\\%$ fuel at launch. Its gas leaves at $3000\\,\\text{m s}^{-1}$. In empty space, how much speed does it gain?',
          qn: 'A rocket is eighty percent fuel. Its gas leaves at three thousand metres a second. In empty space, how much speed does it gain?',
          o: ['$669\\,\\text{m s}^{-1}$', '$2400\\,\\text{m s}^{-1}$', '$4830\\,\\text{m s}^{-1}$', '$12\\,000\\,\\text{m s}^{-1}$'], c: 2, a: '$\\Delta v = 3000\\ln\\dfrac{1}{0.20} = 4830\\,\\text{m s}^{-1}$',
          w: ['What is left is $20\\%$, so the ratio is $5$ and $\\ln 5 = 1.61$', '$669$ uses $\\ln\\tfrac1{0.8}$: the fuel, not what remains', '$12\\,000$ treats all the gas as thrown at once from a rocket already empty'],
          an: "Four thousand eight hundred and thirty. Twenty percent is left, so the ratio is five. Six hundred and sixty nine puts the fuel on the bottom, not what remains. And yes, it ends up faster than its own gas. That's allowed: u is measured from the rocket." },
        { k: 'calc', h: 'Can one stage reach orbit?', q: 'Counting losses to gravity and air, low orbit needs about $9.4\\,\\text{km s}^{-1}$. The gas leaves at $3.5\\,\\text{km s}^{-1}$. What fraction of the launch mass arrives? Suppose tanks and engines are $8\\%$ of it. What is left for cargo?',
          qn: 'Low orbit costs about nine point four kilometres a second, and the gas leaves at three point five. What fraction of the launch mass arrives? And if tanks and engines are eight percent, what is left for cargo?',
          fig: [{ t: 'rect', x: 690, y: 110, w: 110, h: 370, col: 'blue' }, { t: 'rect', x: 692, y: 112 + 366 * .068, w: 106, h: 366 * .932, col: 'rgba(246,165,138,.55)', fill: 'rgba(246,165,138,.55)', step: 2 }, T(745, 320, 'fuel', { px: 22, al: 'c', step: 2 }), T(820, 350, '$93.2\\%$', { px: 21, col: 'rose', step: 2 }), T(820, 126, '$6.8\\%$', { px: 21, col: 'blue', step: 2 }), T(745, 505, 'launch mass', { px: 18, col: 'dim', al: 'c' }), L(680, 110 + 370 * .08, 810, 110 + 370 * .08, { col: 'gold', w: 3, step: 3 }), T(674, 156, 'tanks: $8\\%$', { px: 19, col: 'gold', al: 'r', step: 3 })],
          steps: [
            { s: '$\\ln\\dfrac{m_0}{m_1} = \\dfrac{9.4}{3.5} = 2.69$', why: 'the rocket equation, turned round', n: 'Divide the speed you need by the speed of the gas. The log of the ratio is two point six nine.' },
            { s: '$\\dfrac{m_0}{m_1} = e^{2.69} = 14.7$', why: 'undo the logarithm', n: 'So the ratio is fourteen point seven.' },
            { s: '$\\dfrac{m_1}{m_0} = \\dfrac1{14.7} = 6.8\\%$', why: 'all the rest was fuel', n: 'Turn it over. Six point eight percent arrives. The other ninety three was fuel.' },
            { s: 'Cargo: $6.8\\% - 8\\% < 0$', why: 'so drop the empty tanks on the way up', n: "But the tanks alone are eight. So this rocket can't even deliver itself. That's why real ones drop their empty stages." } ] },
      ] },

      { t: 'A strange particle, and an exam', sub: 'Where the machine breaks, and where you get marks', s: [
        { k: 'tip', more: true, h: 'A particle that leaves for no reason',
          p: 'Let $\\ddot x = 12\\sqrt x$, with $x = 0$ and $\\dot x = 0$ at the start. One solution: $x = 0$ for ever. Another: $x = t^4$, since $\\ddot x = 12t^2 = 12\\sqrt{t^4}$. Same force, same start, two futures. The theorem of Picard and Lindelöf says what went wrong: $\\sqrt x$ is infinitely steep at $0$.',
          n: "I promised one future. Here's a force that breaks the promise. Put a particle at rest at zero. It can stay for ever. Or it can follow t to the fourth, which obeys the same law from the same start. Differentiate twice and see. The trouble is that root x is infinitely steep at zero. Keep forces smooth, and the promise holds." },
        { k: 'tip', h: 'Two lines before any calculus',
          p: '1. Mark the positive direction and write the equation of motion. 2. Say what the force depends on, and so which form of $a$ you use. Drag always points against the velocity: check its sign for your direction.',
          n: 'Before you integrate anything, write two lines. The equation of motion, with your positive direction marked. Then which form of the acceleration, and why.' },
        { k: 'xq', ctx: 'A ball of mass $m = 0.020\\,\\text{kg}$ is thrown straight up at $u = 8.0\\,\\text{m s}^{-1}$ in a gas whose drag is $bv$, with $b = 0.049\\,\\text{kg s}^{-1}$. Take $g = 9.8\\,\\text{m s}^{-2}$.',
          ctxn: 'A small ball is thrown straight up at eight metres a second, and the drag is b v. The numbers are on the board.',
          parts: [
            { q: 'Write the equation of motion on the way up, and find the acceleration just after the throw.', m: 3,
              a: ['M1 Up positive: gravity and drag both point down', 'A1 $m\\dot v = -mg - bv$', 'A1 $\\dot v = -9.8 - \\dfrac{0.049(8.0)}{0.020} = -29.4\\,\\text{m s}^{-2}$'],
              an: 'Gravity and drag both point down on the way up, so both are negative. At the start that gives minus twenty nine point four: three times g.' },
            { q: 'Show that it reaches the top at $t = \\dfrac mb\\ln\\!\\left(1 + \\dfrac{bu}{mg}\\right)$, and find this time.', qn: 'Show that it reaches the top at m over b, times the log of one plus b u over m g, and find this time.', m: 4,
              a: ['M1 Separate: $\\dfrac{m\\,dv}{mg + bv} = -dt$', 'A1 $\\dfrac mb\\ln(mg + bv)$ on the left', 'A1 Limits $v = u$ and $v = 0$ give the result', 'A1 $t = 0.408\\ln 3 = 0.448\\,\\text{s}$'],
              w: 'Without drag it would take $\\tfrac ug = 0.816\\,\\text{s}$.',
              an: 'Separate, integrate to a logarithm, and use the limits: speed u at the start, zero at the top. Here b u over m g is two, so the time is zero point four zero eight, times the log of three: zero point four four eight seconds.' },
            { q: 'Show that for very small $b$ this becomes the school answer $\\dfrac ug$.', qn: 'Show that for a very small b this becomes the school answer, u over g.', m: 2,
              a: ['M1 $\\ln(1+x) \\approx x$ for small $x$', 'A1 $t \\approx \\dfrac mb\\cdot\\dfrac{bu}{mg} = \\dfrac ug$'],
              an: 'For small x, the log of one plus x is about x. The b and the m cancel, and u over g is left.' } ] },
        { k: 'sum', p: ['$m\\ddot x = F$ and two starting values: one future', 'Ask what $F$ depends on: $\\dfrac{dv}{dt}$ or $v\\dfrac{dv}{dx}$', '$F = -\\dfrac{dV}{dx}$; the gap $E - V$ is the kinetic energy', 'Bottom of a valley: $\\omega = \\sqrt{V\'\'/m}$', 'Only outside forces move the centre of mass', '$\\Delta v = u\\ln\\dfrac{m_0}{m_1}$'],
          n: "So, a force and two starting values fix everything. What the force depends on tells you how to integrate. If it's position, draw V, and see where the particle can go and how it wobbles. Inside pushes cancel, so the centre of mass ignores them. And the boat? Ask about distance, and it has an end. Ask about time, and it doesn't." },
      ] },
    ],
  });
})();
