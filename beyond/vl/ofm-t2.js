// OFM Physics, topic 2 — Kinematics. One lesson for the topic (format: beyond/FORMAT.md §7).
// Colours: velocity gold, acceleration rose, displacement blue, relative quantities violet, times lime.
(function () {
  const T = (x, y, s, col, at, o) => Object.assign({ t: 'text', x, y, s, col, at }, o);
  const C = { al: 'c' }, R = { al: 'r' };
  const bar = (x1, y1, x2, y2, col, w, at, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, w, at, hs: 0.01 }, o);
  const dash = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col: col || 'dim', dash: [6, 6], w: 1.8, at }, o);
  const axes = (x, y, w, h, at, down) => [{ t: 'arrow', x1: x, y1: y, x2: x + w, y2: y, col: 'dim', w: 2, at }, { t: 'arrow', x1: x, y1: y + (down || 0), x2: x, y2: y - h, col: 'dim', w: 2, at }];
  const run = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n));
  // expressions in t: the smaller of two, what is above zero, and a clock that starts again every k seconds
  const min = (a, b) => `((${a}+${b}-abs(${a}-${b}))/2)`;
  const pos = a => `((${a}+abs(${a}))/2)`;
  const lap = (k, hold) => hold ? min(`(t-${k + hold}*floor(t/${k + hold}))`, k) : `(t-${k}*floor(t/${k}))`;
  // a monkey, a trolley, a boat seen from the side and one seen from above
  const MONKEY = [{ d: 'M-9 -14 Q-20 -40 -12 -58 M9 -14 Q20 -40 12 -58 M-5 22 Q-14 34 -9 46 M5 22 Q14 34 9 46', col: '#a9744f', w: 6 }, { d: 'M-12 8 a12 17 0 1 0 24 0 a12 17 0 1 0 -24 0', fill: '#a9744f', col: '#a9744f' }, { d: 'M-22 -19 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 M10 -19 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 M-14 -20 a14 13 0 1 0 28 0 a14 13 0 1 0 -28 0', fill: '#a9744f', col: '#a9744f' }, { d: 'M-9 -17 a9 9 0 1 0 18 0 a9 9 0 1 0 -18 0', fill: '#ead0b0', col: '#ead0b0' }, { d: 'M-5 -20 a2 2 0 1 0 4 0 a2 2 0 1 0 -4 0 M1 -20 a2 2 0 1 0 4 0 a2 2 0 1 0 -4 0 M-4 -12 Q0 -9 4 -12', fill: '#1b2420', col: '#1b2420', w: 1.4 }];
  const TROLLEY = [{ d: 'M-32 -10 L32 -10 L32 -32 L-32 -32 Z', fill: 'rgba(140,200,255,.45)', col: 'blue' }, { d: 'M-24 -5 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0 M14 -5 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0', fill: 'ink', col: 'ink' }];
  const SHIP = [{ d: 'M-42 -14 L46 -14 L32 8 L-34 8 Z', fill: '#335f8a', col: 'blue' }, { d: 'M-22 -14 L-22 -32 L10 -32 L18 -14', fill: 'rgba(240,244,232,.7)', col: 'ink' }];
  const HULL = [{ d: 'M0 -24 Q13 -8 10 18 L-10 18 Q-13 -8 0 -24 Z', fill: 'rgba(232,189,98,.55)', col: 'gold' }];
  // the vet, the monkey and the dart: it crosses 590 px in 3 s, and both fall 24.4 t squared
  const scene = at => [bar(40, 490, 920, 490, 'dim', 2.4, at),
    { t: 'art', x: 0, y: 0, paths: [{ d: 'M822 490 L828 120 L850 120 L858 490 Z', fill: '#5b4636', col: '#7a5f49' }, { d: 'M826 142 L700 138', col: '#7a5f49', w: 10 }, { d: 'M760 128 Q752 96 800 104 Q812 84 848 98 Q890 84 896 112 Q930 128 896 146 Q860 160 838 146 Q790 160 760 128 Z', fill: 'rgba(120,175,125,.5)', col: 'green' }], at },
    { t: 'person', x: 100, y: 425, s: 1, col: 'gold', at }];
  const dart = (stop, at, o) => Object.assign({ t: 'mover', x: `150+196.67*${min('t', stop)}`, y: `400-65*${min('t', stop)}+24.4*${min('t', stop)}^2`, r: 8, col: 'rose', trail: 4, at }, o);
  // the trolley: speeds up at 2, holds 6, then slows at 2 through zero (x in metres, v in metres per second)
  const tr = min('t', 12), TV = `(2*${min(tr, 3)}-2*${pos(`(${tr}-7)`)})`, TX = `(${tr}^2-${pos(`(${tr}-3)`)}^2-${pos(`(${tr}-7)`)}^2)`;
  const gx = t => 120 + 50 * t, gv = v => 395 - 19 * v;
  // level-ground flights from one point at one speed: u squared over g is 760 px
  const arc = (deg, x0, y0) => { const a = deg * Math.PI / 180, L = 760 * Math.sin(2 * a), H = 380 * Math.sin(a) ** 2; return run(60, k => [x0 + L * k, y0 - 4 * H * k * (1 - k)]); };
  const shot = (deg, at) => { const a = deg * Math.PI / 180, u = 275.68, ux = (u * Math.cos(a)).toFixed(2), uy = (u * Math.sin(a)).toFixed(2), k = min('t', (2 * u * Math.sin(a) / 100).toFixed(3)); return { t: 'mover', x: `100+${ux}*${k}`, y: `490-${uy}*${k}+50*${k}^2`, r: 9, at }; };
  const P = lap(5, 1);                                                // one flight of the ball with its velocity arrows

  BVL.add('ofm-t2', {
    title: 'Motion: graphs, equations and frames',
    intro: 'Where should a vet aim at a monkey that lets go of its branch? The answer takes everything in kinematics: what gradients and areas mean, the equations of steady acceleration, what to do when it is not steady, two motions at once, and the trick of choosing who is standing still.',
    chapters: [
      { t: 'Where do you aim?', sub: 'A puzzle to carry through the lesson', s: [
        { k: 'draw', h: 'The vet and the monkey',
          n: 'A vet wants to put a sleeping dart into a monkey. The dart is slow, so gravity bends its path. And this monkey is clever. The moment it hears the shot, it lets go of the branch. So where should she aim: above it, straight at it, or below? Keep your guess. By the end, the answer takes one sentence.',
          items: [...scene(0),
            { t: 'art', x: 740, y: 202, paths: MONKEY, at: 0, until: 3 }, { t: 'art', x: 740, y: '202+24.4*' + min('t', 1.8) + '^2', paths: MONKEY, at: 3, until: 4, dur: 0.01 }, { t: 'art', x: 740, y: 202, paths: MONKEY, at: 4.1 },
            dash(150, 400, 738, 206, 'dim', 4), dash(150, 400, 738, 128, 'dim', 4), dash(150, 400, 738, 300, 'dim', 4),
            T(560, 166, 'above?', 'gold2', 4, R), T(650, 214, 'at it?', 'gold2', 4.3, R), T(560, 356, 'below?', 'gold2', 4.6, R),
            dart(2.3, 1, { until: 3 }), dart(1.8, 3, { until: 4 }) ] },
        { k: 'pts', h: 'By the end you can',
          p: ['Get speeds and distances off a graph', 'Choose the right equation, and know when none of them works', 'Handle any projectile', 'Cross a river, and find how near two ships come', 'Answer the monkey question in one sentence'],
          n: "On the way you'll handle graphs, equations, projectiles, rivers and ships." },
      ] },

      { t: 'Graphs that talk', sub: 'Gradients go down, areas go up', s: [
        { k: 'draw', h: 'One trolley, one graph',
          n: "Here's a trolley, with its velocity plotted underneath. It speeds up, cruises, slows down, and then the line goes below zero. Look at the trolley. It's rolling back. The gradient is the acceleration. The area is the change of position: forty two metres forward, then four metres back. So its displacement is thirty eight metres, but the distance it covered is forty six.",
          items: [
            bar(80, 168, 850, 168, 'dim', 2.4, 0), { t: 'art', x: '120+16*' + TX, y: 168, paths: TROLLEY, at: 0 },
            ...axes(120, 395, 625, 150, 0, 95), T(752, 395, '$t$', 'dim', 0), T(106, 250, '$v$', 'gold', 0, R),
            ...[[3, '3'], [7, '7'], [10, '10']].flatMap(([v, s]) => [bar(gx(v), 390, gx(v), 400, 'dim', 2, 0), T(gx(v) - (v === 10 ? 14 : 0), 416, `$${s}$`, 'dim', 0, { al: 'c', px: 17 })]),
            dash(120, gv(6), gx(3), gv(6), 'dim', 0), T(108, gv(6), '$6$', 'dim', 0, { al: 'r', px: 17 }), dash(120, gv(-4), gx(12), gv(-4), 'dim', 1), T(108, gv(-4), '$-4$', 'dim', 1, { al: 'r', px: 17 }),
            { t: 'path', pts: [[gx(0), gv(0)], [gx(3), gv(6)], [gx(7), gv(6)], [gx(10), gv(0)]], close: true, col: 'blue', fill: 'rgba(140,200,255,.25)', w: 1, at: 5 },
            { t: 'path', pts: [[gx(10), gv(0)], [gx(12), gv(0)], [gx(12), gv(-4)]], close: true, col: 'rose', fill: 'rgba(246,165,138,.35)', w: 1, at: 5.5 },
            { t: 'path', pts: [[gx(0), gv(0)], [gx(3), gv(6)], [gx(7), gv(6)], [gx(12), gv(-4)]], col: 'gold', w: 3.4, at: 0, dur: 0.01 },
            { t: 'mover', x: '120+50*' + tr, y: '395-19*' + TV, r: 8, at: 0 },
            T(gx(5), 340, '$42\\ \\text{m}$', 'blue', 5, { al: 'c', px: 24 }), T(gx(12) + 12, 445, '$4\\ \\text{m}$', 'rose', 5.5, { px: 22 }),
            T(195, 308, '$+2$', 'rose', 4, { al: 'r', px: 18 }), T(585, 308, '$-2$', 'rose', 4.3, { px: 18 }),
            T(850, 232, 'displacement', 'ink', 6, C), T(850, 264, '$42 - 4 = 38\\ \\text{m}$', 'blue', 6, C), T(850, 322, 'distance', 'ink', 6.5, C), T(850, 354, '$42 + 4 = 46\\ \\text{m}$', 'blue', 6.5, C) ] },
        { k: 'tip', warn: true, h: 'What a negative acceleration means', wrong: 'Negative acceleration means slowing down.',
          p: 'It means the acceleration points the negative way. Slowing down is when $v$ and $a$ have opposite signs. After $t = 10\\ \\text{s}$ the trolley has $v < 0$ and $a < 0$: it is speeding up.',
          n: "Here's a trap. Negative acceleration means slowing down? No. It only says which way the acceleration points. After ten seconds the trolley's velocity and acceleration were both negative, and it was speeding up, backwards. Things slow down when the two signs are opposite.", strikeAt: 2, pAt: 3 },
        { k: 'q', q: 'A particle has $v = 6 - 2t$, in $\\text{m s}^{-1}$ with $t$ in seconds. The distance it travels in the first $4\\ \\text{s}$ is',
          qn: 'A particle has velocity six minus two t. What distance does it travel in the first four seconds?',
          o: ['$8\\ \\text{m}$', '$10\\ \\text{m}$', '$12\\ \\text{m}$', '$24\\ \\text{m}$'], c: 1, a: '$9\\ \\text{m}$ forward, $1\\ \\text{m}$ back: $10\\ \\text{m}$',
          fig: [...axes(610, 360, 290, 190, 0, 90), T(906, 380, '$t$', 'dim', 0), T(598, 180, '$v$', 'gold', 0, R),
            { t: 'line', x1: 610, y1: 210, x2: 850, y2: 410, col: 'gold', w: 3.4 }, T(598, 212, '$6$', 'dim', 0, R), T(778, 338, '$3$', 'dim', 0), T(850, 340, '$4$', 'dim', 0, C)],
          w: ['$v = 0$ at $t = 3\\ \\text{s}$: it turns round there', 'Areas: $\\tfrac12(3)(6) = 9\\ \\text{m}$ and $\\tfrac12(1)(2) = 1\\ \\text{m}$', 'A is the displacement, $9 - 1$; C treats it as one triangle; D keeps $6\\ \\text{m s}^{-1}$ throughout'],
          an: 'Ten metres. It turns round at three seconds. The triangle before that is nine metres, and the small one after is one metre, backwards. A subtracts them, which is the displacement. C takes one big triangle, and D forgets that it slows at all.' },
      ] },

      { t: 'Steady acceleration', sub: 'One picture holds all the equations', s: [
        { k: 'draw', h: 'Read them off the graph',
          n: "Suppose the acceleration is steady. Then the velocity graph is a straight line, from u up to v. Its gradient gives the first equation: v is u plus a t. The area is a trapezium, the average speed times the time. Or cut it in two: a rectangle, u t, and a triangle, a half a t squared. Get rid of t, and you have v squared equals u squared plus two a s. Each equation leaves one letter out. Choose the one missing the letter you don't know and don't want.",
          items: [
            ...axes(130, 460, 370, 320, 0), T(508, 460, '$t$', 'dim', 0), T(144, 150, 'velocity', 'dim', 0, { px: 18 }),
            { t: 'path', pts: [[130, 460], [130, 350], [450, 350], [450, 460]], close: true, col: 'blue', fill: 'rgba(140,200,255,.25)', w: 1, at: 4 }, T(290, 408, '$ut$', 'blue', 4, { al: 'c', px: 26 }),
            { t: 'path', pts: [[130, 350], [450, 350], [450, 200]], close: true, col: 'rose', fill: 'rgba(246,165,138,.3)', w: 1, at: 4.5 }, T(358, 318, '$\\tfrac12at^2$', 'rose', 4.5, { al: 'c', px: 26 }),
            { t: 'line', x1: 130, y1: 350, x2: 450, y2: 200, col: 'gold', w: 4, at: 1 }, T(118, 350, '$u$', 'gold', 1, { al: 'r', px: 22 }), T(458, 188, '$v$', 'gold', 1, { px: 22 }),
            { t: 'brace', x1: 466, y1: 205, x2: 466, y2: 350, at: 2 }, T(476, 280, '$at$', 'rose', 2, { px: 22 }), dash(450, 350, 450, 460, 'dim', 1),
            T(600, 165, '$v = u + at$', 'ink', 2, { px: 25 }), T(600, 235, '$s = \\tfrac12(u + v)t$', 'ink', 3, { px: 25 }), T(600, 305, '$s = ut + \\tfrac12at^2$', 'ink', 4.5, { px: 25 }), T(600, 375, '$v^2 = u^2 + 2as$', 'ink', 5, { px: 25 }),
            T(600, 445, 'only if $a$ is constant', 'rose', 6, { px: 22 }) ] },
        { k: 'draw', h: 'The top of a throw',
          n: "Free fall is steady acceleration: nine point eight one, always down. Throw a ball up and watch its arrows. The velocity shrinks, vanishes at the top, and grows downwards. The acceleration never changes, not even at the top. If it were zero there, the ball would stay up. On the graph that's one straight line, passing through zero without a kink.",
          items: [
            bar(90, 490, 400, 490, 'dim', 2.4, 0),
            { t: 'circle', x: 230, y: `474-256*${lap(5)}+51.2*${lap(5)}^2`, r: 15, fill: 'blue', col: 'blue', at: 0, dur: 0.01 },
            { t: 'arrow', x1: 230, y1: `474-256*${lap(5)}+51.2*${lap(5)}^2`, x2: 230, y2: `474-256*${lap(5)}+51.2*${lap(5)}^2-0.42*(256-102.4*${lap(5)})`, col: 'gold', w: 4.4, at: 0 },
            { t: 'arrow', x1: 272, y1: `454-256*${lap(5)}+51.2*${lap(5)}^2`, x2: 272, y2: `524-256*${lap(5)}+51.2*${lap(5)}^2`, col: 'rose', w: 4.4, at: 0 },
            T(200, 150, '$v$', 'gold', 1, { al: 'r', px: 24 }), T(292, 150, '$a = g$ down', 'rose', 1, { px: 22 }),
            ...axes(520, 310, 350, 180, 0, 180), T(878, 310, '$t$', 'dim', 0), T(508, 140, '$v$', 'gold', 0, R),
            { t: 'line', x1: 520, y1: 170, x2: 820, y2: 450, col: 'gold', w: 3.4, at: 0 }, T(508, 170, '$u$', 'gold', 0, R), T(770, 450, '$-u$', 'gold', 2, R),
            { t: 'mover', x: `520+60*${lap(5)}`, y: `170+56*${lap(5)}`, r: 8, at: 0 },
            T(690, 288, 'the top: $v = 0$', 'ink', 3), T(770, 228, 'gradient $-g$ throughout', 'rose', 5, { al: 'c', px: 20 }) ] },
        { k: 'calc', h: 'Thrown up from a cliff', q: 'A stone is thrown straight up at $12.0\\ \\text{m s}^{-1}$ from the edge of a cliff $30.0\\ \\text{m}$ high. How long until it hits the beach below, and how fast is it then? ($g = 9.81\\ \\text{m s}^{-2}$)',
          qn: 'A stone is thrown straight up at twelve metres per second from the edge of a cliff thirty metres high. How long until it hits the beach, and how fast is it then?',
          fig: [
            { t: 'art', x: 0, y: 0, paths: [{ d: 'M575 230 L690 230 L702 330 L694 400 L710 480 L575 480 Z', fill: 'rgba(122,95,73,.55)', col: '#a08468' }, { d: 'M575 480 L865 480', col: 'dim' }] },
            { t: 'circle', x: 722, y: `230-8.333*(12*${lap(3.982, 1.2)}-4.905*${lap(3.982, 1.2)}^2)`, r: 9, fill: 'gold2', col: 'gold2', at: 0, dur: 0.01 },
            { t: 'brace', x1: 770, y1: 232, x2: 770, y2: 478 }, T(784, 380, '$30.0\\ \\text{m}$', 'ink', null),
            { t: 'arrow', x1: 840, y1: 250, x2: 840, y2: 170, col: 'lime', w: 3, step: 0 }, T(852, 180, '$+$', 'lime', null, { px: 26, step: 0 }), T(784, 428, '$s = -30.0$', 'rose', null, { step: 0 }) ],
          steps: [
            { s: 'Up positive: $u = 12.0$, $a = -9.81$, $s = -30.0$', why: 'it lands below the start, so $s$ is negative', n: 'Choose up as positive. Then a is minus nine point eight one. And it lands below its start, so s is minus thirty. That sign is the one people lose.' },
            { s: '$-30.0 = 12.0t - 4.905t^2$', why: '$s = ut + \\tfrac12at^2$: no need to split the flight', n: 'Put them into s equals u t plus a half a t squared. One equation covers the way up and the way down.' },
            { s: '$t = \\dfrac{12.0 + \\sqrt{144 + 588.6}}{9.81} = 3.98\\ \\text{s}$', why: 'the other root, $-1.54\\ \\text{s}$, is before the throw', n: 'The quadratic formula gives three point nine eight seconds. The other root is negative, before the throw began, so leave it.' },
            { s: '$v^2 = 12.0^2 + 2(9.81)(30.0)$: $v = 27.1\\ \\text{m s}^{-1}$', why: '$a$ and $s$ are both negative, so $2as$ is positive', n: 'For the speed use v squared, which has no t in it. Both minus signs cancel, and the stone lands at twenty seven point one metres per second.' } ] },
        { k: 'q', q: 'A car braking hard from $40\\ \\text{km h}^{-1}$ stops in $12\\ \\text{m}$. With the same brakes, from $60\\ \\text{km h}^{-1}$ it stops in',
          qn: 'A car braking hard from forty kilometres per hour stops in twelve metres. With the same brakes, what does it need from sixty?',
          o: ['$18\\ \\text{m}$', '$24\\ \\text{m}$', '$27\\ \\text{m}$', '$36\\ \\text{m}$'], c: 2, a: '$12\\times1.5^2 = 27\\ \\text{m}$',
          w: ['$0 = u^2 - 2as$, so $s = \\dfrac{u^2}{2a}$ and $s \\propto u^2$', '$1.5$ times the speed, $2.25$ times the distance; no need to change units', 'A scales with $u$, not $u^2$; B doubles and D trebles for no reason in the physics'],
          an: 'Twenty seven metres. With v zero, s goes as u squared. The speed is one and a half times bigger, so the distance is two and a quarter times bigger. Eighteen forgets the square. No unit change was needed, because only the ratio matters.' },
      ] },

      { t: 'When the acceleration changes', sub: 'Put the equations away', s: [
        { k: 'tbl', h: 'Start from what $a$ depends on',
          rows: [['You are given', 'Write', 'You get'], ['$a$ in terms of $t$', '$dv = a\\,dt$', '$v(t)$, then $x(t)$'], ['$a$ in terms of $x$', '$v\\,dv = a\\,dx$', '$v(x)$'], ['$a$ in terms of $v$', '$dt = \\dfrac{dv}{a}$ or $dx = \\dfrac{v\\,dv}{a}$', 'time, or distance']], at: [0, 2, 3, 5],
          n: "If the acceleration changes, those equations are simply wrong. Go back to calculus, and ask what a depends on. On time? Integrate it. On position? Use the chain rule: d v by d t is d v by d x, times v. So a is v times d v by d x. On velocity? Separate the variables, for time or for distance." },
        { k: 'calc', h: 'The boat that runs out of push', q: 'A boat moves at $8.0\\ \\text{m s}^{-1}$ when its engine cuts out. Water resistance then gives $a = -0.40\\,v$. How far does it go, and how long does it take to stop?',
          qn: 'A boat is moving at eight metres per second when its engine cuts out. The water then gives an acceleration of minus zero point four times v. How far does it go, and how long does it take to stop?',
          fig: [
            bar(570, 300, 940, 300, 'blue', 3, null), { t: 'art', x: `620+270*(1-exp(-0.4*${lap(9)}))`, y: 296, paths: SHIP, at: 0 },
            { t: 'arrow', x1: `620+270*(1-exp(-0.4*${lap(9)}))`, y1: 225, x2: `620+270*(1-exp(-0.4*${lap(9)}))+110*exp(-0.4*${lap(9)})`, y2: 225, col: 'gold', w: 4, at: 0 }, T(640, 190, '$v$', 'gold', null, { px: 24 }),
            T(755, 345, '$a = -0.40\\,v$', 'rose', null, { al: 'c', px: 24 }) ],
          steps: [
            { s: '$v\\,\\dfrac{dv}{dx} = -0.40\\,v$', why: 'we want a distance, so use $a = v\\,dv/dx$', n: 'We want a distance, so write a as v times d v by d x.' },
            { s: '$\\dfrac{dv}{dx} = -0.40 \\;\\Rightarrow\\; v = 8.0 - 0.40x$', why: 'a $v$ cancels on each side', n: 'A v cancels, and look what is left: the speed falls by the same amount for every metre. So v is eight minus zero point four x.' },
            { s: '$v = 0$ at $x = \\dfrac{8.0}{0.40} = 20\\ \\text{m}$', why: 'a definite distance', n: 'That reaches zero at twenty metres. A definite stopping distance.' },
            { s: '$v = 8.0\\,e^{-0.40t}$: never exactly zero', why: 'from $dv/dt = -0.40v$', n: 'Now the time. From d v by d t, the speed decays exponentially, and an exponential never reaches zero. So it goes twenty metres, and takes for ever.' } ] },
        { k: 'draw', h: 'Twenty metres, for ever',
          n: "Both are true, and here's how. Plot v against distance: a straight line, straight down to zero at twenty metres. Plot it against time: every one point seven seconds the speed halves, and it's always still moving. The last centimetres take longest. Real boats do stop, because this law fails at low speed.",
          items: [
            bar(90, 200, 900, 200, 'blue', 3, 0), { t: 'art', x: '150+620*(1-exp(-0.4*t))', y: 196, paths: SHIP, at: 0 }, dash(770, 130, 770, 215, 'rose', 1), T(770, 232, '$20\\ \\text{m}$', 'rose', 1, C),
            ...axes(130, 480, 320, 190, 0), T(458, 480, '$x$', 'dim', 0), T(118, 300, '$v$', 'gold', 0, R), { t: 'line', x1: 130, y1: 330, x2: 400, y2: 480, col: 'gold', w: 3.4, at: 1 }, T(400, 504, '$20\\ \\text{m}$', 'rose', 1, C), { t: 'mover', x: '130+270*(1-exp(-0.4*t))', y: '480-150*exp(-0.4*t)', r: 8, at: 0 },
            ...axes(560, 480, 340, 190, 0), T(908, 480, '$t$', 'dim', 0), T(548, 300, '$v$', 'gold', 0, R), { t: 'path', pts: run(60, k => [560 + 310 * k, 480 - 150 * Math.exp(-0.4 * 11 * k)]), col: 'gold', w: 3.4, at: 2 }, { t: 'mover', x: '560+28.18*' + min('t', 11), y: '480-150*exp(-0.4*' + min('t', 11) + ')', r: 8, at: 0 },
            dash(608.8, 405, 608.8, 480, 'lime', 2.4), dash(657.7, 442.5, 657.7, 480, 'lime', 2.7), T(640, 385, 'halves every $1.7\\ \\text{s}$', 'lime', 2.5) ] },
        { k: 'q', q: 'A particle moves so that $v = 3x$, in SI units. At $x = 2\\ \\text{m}$ its acceleration is',
          qn: 'A particle moves so that its velocity is three times x. What is its acceleration at x equals two metres?',
          o: ['$3\\ \\text{m s}^{-2}$', '$6\\ \\text{m s}^{-2}$', '$9\\ \\text{m s}^{-2}$', '$18\\ \\text{m s}^{-2}$'], c: 3, a: '$a = v\\,\\dfrac{dv}{dx} = (3x)(3) = 9x = 18\\ \\text{m s}^{-2}$',
          w: ['$v$ is given against $x$, so use $a = v\\,dv/dx$', 'A is $dv/dx$: its unit is $\\text{s}^{-1}$, so it cannot be an acceleration', 'B is the velocity at that point; C is the $9$ in $9x$, before putting in $x = 2$'],
          an: 'Eighteen. We know v against x, so a is v times d v by d x: three x times three, nine x. Three is only the gradient, and its units are wrong for an acceleration. Six is the velocity. Nine forgets to put in x.' },
      ] },

      { t: 'Two motions at once', sub: 'Projectiles', s: [
        { k: 'draw', h: 'Dropped and fired',
          n: 'Two balls leave a table at the same moment. One is dropped. One is fired sideways. Which lands first? Neither. Freeze them at equal times, and they are level every time. Moving sideways does nothing to falling. So split any projectile in two: steady speed across, free fall down, and one clock for both.',
          items: [
            bar(60, 490, 920, 490, 'dim', 2.4, 0), { t: 'art', x: 0, y: 0, paths: [{ d: 'M60 150 L232 150 L232 166 L60 166 Z', fill: '#5b4636', col: '#a08468' }, { d: 'M84 166 L84 490 M210 166 L210 490', col: '#a08468', w: 6 }], at: 0 },
            { t: 'circle', x: 252, y: `138+37.33*${lap(3, 1)}^2`, r: 12, fill: 'blue', col: 'blue', at: 0, dur: 0.01 }, { t: 'circle', x: `262+190*${lap(3, 1)}`, y: `138+37.33*${lap(3, 1)}^2`, r: 12, fill: 'gold', col: 'gold', at: 0, dur: 0.01 },
            { t: 'path', pts: run(40, k => [262 + 570 * k, 138 + 336 * k * k]), col: 'gold2', w: 2, dash: [5, 6], at: 3 },
            ...[1, 1.5, 2, 2.5, 3].flatMap((s, i) => { const y = 138 + 37.33 * s * s, x = 262 + 190 * s; return [dash(264, y, x - 12, y, 'lime', 5 + i * 0.12), { t: 'circle', x: 252, y, r: 12, col: 'blue', w: 2, at: 5 + i * 0.12 }, { t: 'circle', x, y, r: 12, col: 'gold', w: 2, at: 5 + i * 0.12 }]; }),
            T(560, 130, 'across: steady speed', 'gold', 7, { px: 22 }), T(560, 168, 'down: free fall', 'blue', 7.3, { px: 22 }) ] },
        { k: 'draw', h: 'The arrows of a flight',
          n: "Launch at speed u, at angle theta. Across, the velocity is u cosine theta, all the way. That arrow never changes. Upwards, it begins at u sine theta, and g takes it away. At the top only the sideways part is left, so the velocity there isn't zero: it's u cosine theta. Then the same steps run backwards on the way down.",
          items: [
            bar(60, 480, 920, 480, 'dim', 2.4, 0),
            { t: 'path', pts: run(50, k => [110 + 700 * k, 480 - 4 * 250 * k * (1 - k)]), col: 'dim', w: 2, dash: [5, 6], at: 0 },
            { t: 'circle', x: `110+140*${P}`, y: `480-200*${P}+40*${P}^2`, r: 11, fill: 'ink', col: 'ink', at: 0, dur: 0.01 },
            { t: 'arrow', x1: `110+140*${P}`, y1: `480-200*${P}+40*${P}^2`, x2: `200+140*${P}`, y2: `480-200*${P}+40*${P}^2`, col: 'gold', w: 4, at: 0 },
            { t: 'arrow', x1: `110+140*${P}`, y1: `480-200*${P}+40*${P}^2`, x2: `110+140*${P}`, y2: `480-200*${P}+40*${P}^2-0.64*(200-80*${P})`, col: 'rose', w: 4, at: 0 },
            T(70, 135, '$v_x = u\\cos\\theta$', 'gold', 1, { px: 22 }), T(70, 180, '$v_y = u\\sin\\theta - gt$', 'rose', 3, { px: 22 }),
            T(600, 135, '$x = ut\\cos\\theta$', 'gold', 2, { px: 22 }), T(600, 180, '$y = ut\\sin\\theta - \\tfrac12gt^2$', 'rose', 3.4, { px: 22 }),
            T(460, 265, 'top: speed $u\\cos\\theta$', 'ink', 4, { al: 'c', px: 20 }) ] },
        { k: 'eq', h: 'Back to launch height',
          lines: ['y = 0:\\quad T = \\frac{2u\\sin\\theta}{g}', 'v_y = 0:\\quad H = \\frac{u^2\\sin^2\\theta}{2g}', 'R = u\\cos\\theta\\,T = \\frac{u^2\\sin 2\\theta}{g}', 'R_{\\max} = \\frac{u^2}{g}\\quad\\text{at } 45^\\circ'], box: 2, at: [0, 2, 3, 4],
          note: 'Level ground only. From a cliff or a table, use the components.',
          n: 'On level ground, set the height to zero, and out comes the flight time. Set the upward velocity to zero for the greatest height. Speed across times the time gives the range, with sine of two theta. That peaks at forty five degrees. But these need it to land at the height it left. From a cliff, go back to the components.' },
        { k: 'draw', h: 'Same place, different times',
          n: "Sine of two theta hides a present. Here's forty five degrees, the farthest. Now thirty, and sixty. They land on the same spot, because the angles add to ninety. But watch the clock. The flat shot gets there long before the lob. So most targets can be hit in two ways.",
          items: [
            bar(60, 490, 920, 490, 'dim', 2.4, 0), { t: 'circle', x: 100, y: 490, r: 6, fill: 'ink', at: 0 },
            { t: 'path', pts: arc(45, 100, 490), col: 'gold', w: 3, at: 1, dur: 2 }, T(480, 328, '$45^\\circ$', 'gold', 1.5, { al: 'c', px: 22 }),
            { t: 'path', pts: arc(30, 100, 490), col: 'blue', w: 3, at: 2, dur: 1.4 }, T(430, 420, '$30^\\circ$', 'blue', 2, { al: 'c', px: 22 }),
            { t: 'path', pts: arc(60, 100, 490), col: 'rose', w: 3, at: 2.5, dur: 1.4 }, T(430, 180, '$60^\\circ$', 'rose', 2.5, { al: 'c', px: 22 }),
            Object.assign(shot(30, 4), { col: 'blue' }), Object.assign(shot(60, 4), { col: 'rose' }),
            { t: 'circle', x: 758.2, y: 490, r: 15, col: 'lime', w: 3, at: 3 }, T(745, 518, 'same range', 'lime', 3, C) ] },
        { k: 'q', q: 'A ball is launched at $20\\ \\text{m s}^{-1}$, $60^\\circ$ above the horizontal. Ignoring air resistance, its speed at the top of its path is',
          qn: 'A ball is launched at twenty metres per second, sixty degrees above the horizontal. What is its speed at the top of its path?',
          o: ['$0$', '$10\\ \\text{m s}^{-1}$', '$17\\ \\text{m s}^{-1}$', '$20\\ \\text{m s}^{-1}$'], c: 1, a: '$u\\cos60^\\circ = 10\\ \\text{m s}^{-1}$',
          w: ['Only the upward part is zero at the top', 'The sideways part stays at $20\\cos60^\\circ = 10\\ \\text{m s}^{-1}$', 'A is for a ball thrown straight up; C is the upward part at launch; D forgets that gravity slowed it'],
          an: 'Ten metres per second. Only the upward part dies at the top. The sideways part is still twenty cosine sixty. Zero is for a ball thrown straight up. Seventeen is the upward part at launch.' },
      ] },

      { t: 'Who is standing still?', sub: 'Relative velocity', s: [
        { k: 'draw', h: 'Two ways over a river',
          n: 'A river is ninety metres wide, and flows at one point two metres per second. Your boat does two. Point it straight across. The current carries you sideways, but it can neither help nor slow the crossing: forty five seconds, and fifty four metres downstream. To land opposite, point upstream so the current cancels. That uses up part of your speed. Only one point six is left across, so it takes fifty six seconds.',
          items: [
            { t: 'rect', x: 40, y: 150, w: 880, h: 300, col: 'blue', fill: 'rgba(70,130,190,.22)', lw: 2, at: 0 },
            ...[190, 265, 340, 415].map(y => ({ t: 'flow', pts: [[50, y], [910, y]], n: 9, speed: 28, r: 2.6, col: 'rgba(140,200,255,.6)', at: 0 })),
            { t: 'arrow', x1: 440, y1: 128, x2: 520, y2: 128, col: 'blue', at: 0 }, T(532, 128, '$1.2\\ \\text{m s}^{-1}$', 'blue', 0),
            { t: 'art', x: '150+28.2*' + min('t', 5), y: '425-47*' + min('t', 5), paths: HULL, at: 2 },
            dash(150, 425, 291, 190, 'gold2', 3), { t: 'brace', x1: 150, y1: 138, x2: 291, y2: 138, at: 3.6 }, dash(150, 425, 150, 138, 'dim', 3.6),
            T(235, 480, '$t = \\dfrac{90}{2.0} = 45\\ \\text{s}$', 'gold', 3.3, { al: 'c', px: 22 }), T(220, 116, 'drift $54\\ \\text{m}$', 'gold', 3.6, C),
            { t: 'art', x: 640, y: '425-37.6*' + min('t', 6.25), rot: -36.87, paths: HULL, at: 4 }, dash(640, 425, 640, 190, 'gold2', 4),
            { t: 'arrow', x1: 850, y1: 390, x2: 730, y2: 230, col: 'gold', at: 4.3 }, { t: 'arrow', x1: 730, y1: 230, x2: 850, y2: 230, col: 'blue', at: 4.6 }, { t: 'arrow', x1: 850, y1: 390, x2: 850, y2: 234, col: 'violet', w: 4, at: 5 },
            T(772, 322, '$2.0$', 'gold', 4.3, { al: 'r', px: 20 }), T(790, 210, '$1.2$', 'blue', 4.6, { al: 'c', px: 20 }), T(862, 318, '$1.6$', 'violet', 5, { px: 20 }),
            T(690, 482, '$t = \\dfrac{90}{\\sqrt{2.0^2 - 1.2^2}} = 56\\ \\text{s}$', 'violet', 6, { al: 'c', px: 21 }) ] },
        { k: 'def', term: 'Velocity of A relative to B', text: '$\\vec v_{AB} = \\vec v_A - \\vec v_B$: what an observer riding with B measures. Take B\'s velocity away from everything, and B stands still.',
          n: 'The trick underneath is the relative velocity. Take away the velocity of B from everything, and B stands still. Now only A moves. Any problem with two moving things becomes a problem with one.' },
        { k: 'q', q: 'Rain falls straight down at $8.0\\ \\text{m s}^{-1}$. You cycle through it at $6.0\\ \\text{m s}^{-1}$. Relative to you, the rain moves at',
          qn: 'Rain falls straight down at eight metres per second, and you cycle through it at six. How does the rain move, relative to you?',
          o: ['$2.0\\ \\text{m s}^{-1}$, straight down', '$10\\ \\text{m s}^{-1}$, slanting $37^\\circ$ from the vertical', '$10\\ \\text{m s}^{-1}$, slanting $53^\\circ$ from the vertical', '$14\\ \\text{m s}^{-1}$, slanting $37^\\circ$ from the vertical'], c: 1, a: '$\\sqrt{8.0^2 + 6.0^2} = 10\\ \\text{m s}^{-1}$, at $\\tan^{-1}\\dfrac{6.0}{8.0} = 37^\\circ$',
          fig: [...run(11, k => { const i = Math.round(k * 11), y = `(110+abs(${i * 97 % 320}+120*t-320*floor((${i * 97 % 320}+120*t)/320)))`; return bar(600 + 28 * i, y, 600 + 28 * i, `${y}+22`, 'blue', 2.6, 0); }), { t: 'person', x: 690, y: 400, s: 0.9, col: 'gold', at: 0 }, { t: 'arrow', x1: 740, y1: 425, x2: 830, y2: 425, col: 'gold', w: 4, at: 0 }, T(842, 425, '$6.0$', 'gold', 0, { px: 22 }), bar(570, 458, 865, 458, 'dim', 2.4, 0)],
          w: ['Subtract your velocity: $8.0$ down and $6.0$ backwards, at right angles', 'It comes from in front, so tilt the umbrella forwards', 'A and D subtract or add the sizes; C has the tangent upside down'],
          an: 'Ten metres per second, at thirty seven degrees to the vertical. Subtract your velocity, and the rain gains six backwards. With eight down, that makes ten, and it hits you from the front. A and D just subtract or add the sizes. C has the tangent upside down.' },
        { k: 'calc', h: 'How near do the ships come?', q: 'Ship B is $16.9\\ \\text{km}$ due east of ship A. A sails north at $12\\ \\text{m s}^{-1}$; B sails west at $5.0\\ \\text{m s}^{-1}$. When are they nearest, and how far apart are they then?',
          qn: 'Ship B is sixteen point nine kilometres due east of ship A. A sails north at twelve metres per second, and B sails west at five. When are they nearest, and how far apart are they then?',
          fig: [
            { t: 'circle', x: 610, y: 190, r: 9, fill: 'gold', col: 'gold' }, T(610, 160, 'A', 'gold', null, C), T(610, 134, 'at rest', 'gold', null, { al: 'c', step: 0 }), { t: 'circle', x: 897, y: 190, r: 7, fill: 'blue', col: 'blue' }, T(897, 160, 'B', 'blue', null, C),
            dash(620, 190, 888, 190, 'dim', null), T(750, 172, '$16.9\\ \\text{km}$', 'dim', null, { al: 'c', px: 18 }),
            { t: 'line', x1: 897, y1: 190, x2: 793, y2: 440, col: 'violet', w: 2.6, step: 0 }, { t: 'mover', x: `897-26*${lap(4)}`, y: `190+62.4*${lap(4)}`, r: 8, col: 'blue', at: 0, step: 0 }, T(826, 415, '$\\vec w$', 'violet', null, { px: 24, step: 0 }),
            { t: 'line', x1: 610, y1: 190, x2: 854.5, y2: 292, col: 'lime', w: 3, step: 2 }, { t: 'path', pts: [[840, 286], [846, 271.5], [860.5, 277.5]], col: 'lime', w: 2, step: 2 }, T(700, 262, '$d$', 'lime', null, { px: 24, step: 2 }) ],
          steps: [
            { s: '$\\vec w = \\vec v_B - \\vec v_A = (-5.0,\\,-12)$, so $w = 13\\ \\text{m s}^{-1}$', why: 'ride with A: B moves in a straight line', n: 'Ride with ship A. Take its velocity away from B, and B moves five west and twelve south: thirteen metres per second, in a straight line.' },
            { s: 'Nearest when $\\vec r\\cdot\\vec w = 0$, with $\\vec r = \\vec r_0 + \\vec wt$', why: 'the shortest way from a point to a line is at right angles', n: 'The shortest way from a point to a line meets it at right angles. So B is nearest when its position is at right angles to w.' },
            { s: '$t = \\dfrac{16\\,900\\times5.0}{13^2} = 500\\ \\text{s}$', why: '$t = -\\vec r_0\\cdot\\vec w/w^2$', n: 'That gives sixteen thousand nine hundred times five, over thirteen squared: five hundred seconds.' },
            { s: '$d = 16.9\\times\\dfrac{12}{13} = 15.6\\ \\text{km}$', why: '$d = |\\vec r_0\\times\\vec w|/w$', n: 'And the distance is sixteen point nine times twelve thirteenths: fifteen point six kilometres. Without changing frame, you would be differentiating a square root.' } ] },
      ] },

      { t: 'The monkey, answered', sub: 'And the exam', s: [
        { k: 'draw', h: 'Aim straight at it',
          n: "So, ride with the monkey. Dart and monkey both accelerate at g, downwards. Subtract, and nothing is left. To the falling monkey, the dart comes in a straight line at steady speed. So aim straight at it. Look from the ground: each has dropped below its starting line by the same amount, at every moment. The one condition is that the dart arrives before the ground does.",
          items: [...scene(0),
            { t: 'art', x: 740, y: '202+24.4*' + min(pos('(t-1)'), 3) + '^2', paths: MONKEY, at: 0, until: 5 }, { t: 'mover', x: '150+196.67*' + min(pos('(t-1)'), 3), y: '400-65*' + min(pos('(t-1)'), 3) + '+24.4*' + min(pos('(t-1)'), 3) + '^2', r: 8, col: 'rose', trail: 4, at: 0, until: 5 },
            dash(150, 400, 738, 206, 'gold2', 0),
            { t: 'art', x: 740, y: '202+24.4*' + lap(3, 1.5) + '^2', paths: MONKEY, at: 5 }, { t: 'mover', x: '150+196.67*' + lap(3, 1.5), y: '400-65*' + lap(3, 1.5) + '+24.4*' + lap(3, 1.5) + '^2', r: 8, col: 'rose', at: 5 },
            { t: 'path', pts: run(40, k => [150 + 590 * k, 400 - 195 * k + 219.6 * k * k]), col: 'rose', w: 2, dash: [5, 6], at: 5 },
            ...[1, 1.5, 2, 2.5].map((s, i) => ({ t: 'arrow', x1: 150 + 196.67 * s, y1: 400 - 65 * s, x2: 150 + 196.67 * s, y2: 400 - 65 * s + 24.4 * s * s, col: 'lime', w: 2.6, at: 5.1 + i * 0.1 })),
            T(535, 400, '$\\tfrac12gt^2$', 'lime', 5.3, { al: 'c', px: 24 }), T(420, 180, '$\\vec a_{\\text{rel}} = \\vec g - \\vec g = 0$', 'gold', 2, { al: 'c', px: 26 }) ] },
        { k: 'draw', h: 'What can you reach?',
          n: "One last picture, for the Olympiad. Keep the speed, and change only the angle. Every path stays under one curve. It's another parabola, called the safety parabola. Inside it, every point can be hit in two ways. On it, one way. Outside, you're safe.",
          items: [
            bar(60, 490, 920, 490, 'dim', 2.4, 0), { t: 'circle', x: 480, y: 490, r: 7, fill: 'ink', at: 0 },
            ...[20, 32, 45, 56, 66, 75, 83].flatMap((a, i) => { const p = arc(a, 0, 490).map(([x, y]) => [x * 0.53, 490 - (490 - y) * 0.53 * 1.0]); return [{ t: 'path', pts: p.map(([x, y]) => [480 + x, y]), col: 'rgba(232,189,98,.75)', w: 2, at: 1 + i * 0.13 }, { t: 'path', pts: p.map(([x, y]) => [480 - x, y]), col: 'rgba(232,189,98,.75)', w: 2, at: 1 + i * 0.13 }]; }),
            { t: 'path', pts: run(80, k => { const x = (2 * k - 1) * 402.8; return [480 + x, 490 - (201.4 - x * x / 805.6)]; }), col: 'rose', w: 4, at: 2, dur: 2 },
            T(480, 212, '$y = \\dfrac{u^2}{2g} - \\dfrac{gx^2}{2u^2}$', 'rose', 3, { al: 'c', px: 24 }),
            { t: 'circle', x: 640, y: 420, r: 7, fill: 'lime', col: 'lime', at: 4 }, T(655, 420, 'two ways', 'lime', 4), { t: 'circle', x: 800, y: 300, r: 7, fill: 'blue', col: 'blue', at: 6 }, T(800, 274, 'safe', 'blue', 6, C) ] },
        { k: 'tip', oly: true, h: 'The slowest shot that reaches a point',
          p: 'Put the target on the curve itself: $u_{\\min}^2 = g\\left(y + \\sqrt{x^2 + y^2}\\right)$, launched halfway between straight up and the line to the target. Flat ground: $y = 0$ gives $u_{\\min}^2 = gx$ at $45^\\circ$.',
          n: "Turn that round. The slowest shot that reaches a target is the one whose curve just touches it. And the best direction is halfway between straight up and the line to the target. Check it on flat ground: halfway between up and along is forty five degrees." },
        { k: 'xq', ctx: 'A ball is thrown from the edge of a roof, $24.0\\ \\text{m}$ above level ground, at $18.0\\ \\text{m s}^{-1}$ and $30^\\circ$ above the horizontal. Air resistance is negligible. ($g = 9.81\\ \\text{m s}^{-2}$)',
          ctxn: 'A ball is thrown from the edge of a roof twenty four metres above the ground, at eighteen metres per second, thirty degrees above the horizontal.',
          parts: [
            { q: 'Explain why the horizontal velocity stays constant.', m: 1,
              a: ['B1 The only force is the weight, which is vertical, so the horizontal acceleration is zero'],
              an: 'The only force is the weight, and it is vertical. So there is no horizontal acceleration. Name the force.' },
            { q: 'Find the time taken to reach the ground.', m: 3,
              a: ['B1 Vertical component $18.0\\sin30^\\circ = 9.00\\ \\text{m s}^{-1}$', 'M1 $-24.0 = 9.00t - 4.905t^2$', 'A1 $t = 3.31\\ \\text{s}$'],
              w: 'Using $T = 2u\\sin\\theta/g$ earns only the B1: it lands below its launch height.',
              an: 'One mark for nine metres per second upwards. One for the equation, with minus twenty four. And one for three point three one seconds. The level ground formula earns nothing more here.' },
            { q: 'Find the horizontal distance travelled, and the speed on landing.', m: 4,
              a: ['M1 $x = (18.0\\cos30^\\circ)(3.31)$', 'A1 $x = 51.6\\ \\text{m}$', 'M1 $v^2 = 15.6^2 + 9.00^2 + 2(9.81)(24.0) = 795$', 'A1 $v = 28.2\\ \\text{m s}^{-1}$'],
              an: 'The sideways speed times the time gives fifty one point six metres. Then combine the two parts: v squared is u squared plus two g h. Twenty eight point two metres per second, whatever the launch angle.' } ] },
        { k: 'sum', p: ['Gradients: $x \\to v \\to a$. Areas under $v$-$t$: displacement, with signs', 'Constant $a$ only: choose the equation by its missing letter', 'Otherwise: $a = \\dfrac{dv}{dt} = v\\,\\dfrac{dv}{dx}$', 'Projectiles: steady across, free fall down, one clock', 'Two moving things: subtract a velocity, and one stands still'],
          n: "Let's put it together. Gradients take you from position to velocity to acceleration, and areas take you back. Steady acceleration has its equations, each with a letter missing. Anything else needs calculus. A projectile is two easy motions sharing a clock. And with two moving things, sit on one of them. Even if it's a monkey." },
      ] },
    ],
  });
})();
