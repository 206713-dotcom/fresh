// BPhO Round 1, 2.4: Circles in the real world. Video lesson script (format: beyond/FORMAT.md section 7).
// Colours: real forces rose, acceleration and centre lime, velocity gold, water and distances blue, angles violet.
(function () {
  const PI = Math.PI, f1 = x => +x.toFixed(2), f4 = x => +x.toFixed(4);
  // a straight-line table as one expression in u: motion worked out step by step below, then played back exactly
  const table = (ts, xs, u) => {
    const s = ts.slice(1).map((t, i) => (xs[i + 1] - xs[i]) / (t - ts[i])), n = s.length, c = s.slice(1).map((v, i) => (v - s[i]) / 2), b = (s[0] + s[n - 1]) / 2;
    const a = xs[0] - b * ts[0] - c.reduce((q, v, i) => q + v * Math.abs(ts[0] - ts[i + 1]), 0);
    return `(${f4(a)}+(${f4(b)})*${u}` + c.map((v, i) => `+(${f4(v)})*abs(${u}-${f4(ts[i + 1])})`).join('') + ')';
  };
  const thin = (L, n) => { const k = Math.max(1, Math.floor(L.length / n)), o = L.filter((_, i) => i % k === 0); if (o[o.length - 1] !== L[L.length - 1]) o.push(L[L.length - 1]); return o; };
  const arc = (x, y, r, a0, a1, n = 60) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [f1(x + r * Math.cos(a)), f1(y - r * Math.sin(a))]; });   // anticlockwise from the right

  // a liquid surface that is level at first and then hollows out: segments whose ends move
  const surface = (cx, y0, R, D, rate, it = {}, n = 24) => Array.from({ length: n }, (_, i) => { const u = k => 2 * (i + k) / n - 1, y = k => `${y0}-${f4(D * (u(k) ** 2 - .5))}*(1-exp(-${rate}*t))`; return { t: 'line', x1: f1(cx + R * u(0)), y1: y(0), x2: f1(cx + R * u(1)), y2: y(1), col: 'blue', w: 4, ...it }; });
  // the same surface standing still, and the light it gathers (focal length R^2/4D)
  const par = (cx, yb, R, D) => Array.from({ length: 41 }, (_, i) => { const u = i / 20 - 1; return [f1(cx + R * u), f1(yb - D * u * u)]; });
  const ray = (cx, yb, R, D, dx, y0) => { const y = yb - D * (dx / R) ** 2, F = yb - R * R / 4 / D; return [[cx + dx, y0], [cx + dx, f1(y)], [cx, f1(F)]]; };

  // a smooth block on a parabolic ramp and round a loop of radius LR, starting level with the top; it comes off at sin a = 2/3
  const LR = 135, LX = 590, LB = 490, W = 400, G = 210, ramp = x => LB - 2 * LR * ((LX - x) / W) ** 2, LT = [[0, LX - W, ramp(LX - W)]];
  let LOFF, LEND; {
    let t = 0, x = LX - W, v = 0; const dt = .002;
    while (x < LX) { const m = 4 * LR * (LX - x) / W / W, c = 1 / Math.hypot(1, m); v += G * m * c * dt; x += v * c * dt; t += dt; LT.push([t, Math.min(x, LX), ramp(Math.min(x, LX))]); }
    let p = 0; while (v * v / LR + G * Math.cos(p) > 0) { v -= G * Math.sin(p) * dt; p += v / LR * dt; t += dt; LT.push([t, LX + LR * Math.sin(p), LB - LR + LR * Math.cos(p)]); }
    LOFF = [LX + LR * Math.sin(p), LB - LR + LR * Math.cos(p), t]; let [X, Y] = LOFF, vx = v * Math.cos(p), vy = -v * Math.sin(p);
    while (Math.hypot(X - LX, Y - LB + LR) <= LR + .5 || vy < 0) { vy += G * dt; X += vx * dt; Y += vy * dt; t += dt; LT.push([t, X, Y]); }
    LEND = t;
  }
  const LP = thin(LT, 60), LU = `(t-${f4(LEND + .6)}*floor(t/${f4(LEND + .6)}))`; LP.push([LEND + .7, LP[LP.length - 1][1], LP[LP.length - 1][2]]);
  const LOOPX = table(LP.map(p => p[0]), LP.map(p => p[1]), LU), LOOPY = table(LP.map(p => p[0]), LP.map(p => p[2]), LU);
  const flight = LT.filter(p => p[0] >= LOFF[2]).filter((_, i) => i % 20 === 0).map(p => [f1(p[1]), f1(p[2])]);
  const loopFig = (cx, yb, R, al) => [[cx + R * Math.cos(al), yb - R - R * Math.sin(al)], [cx, yb - R]];

  // a block off a dome of radius DR: it lets go at cos = 2/3 and then flies
  const DR = 230, DX = 330, DY = 500, DG = 300, DT = []; let DOFF, DEND; {
    let t = 0, a = .07, v = Math.sqrt(2 * DG * DR * (1 - Math.cos(.07))); const dt = .002;
    while (DG * Math.cos(a) > v * v / DR) { v += DG * Math.sin(a) * dt; a += v / DR * dt; t += dt; DT.push([t, DX + DR * Math.sin(a), DY - DR * Math.cos(a)]); }
    DOFF = [DX + DR * Math.sin(a), DY - DR * Math.cos(a), t, a]; let [X, Y] = DOFF, vx = v * Math.cos(a), vy = v * Math.sin(a);
    while (Y < DY) { vy += DG * dt; X += vx * dt; Y += vy * dt; t += dt; DT.push([t, X, Math.min(Y, DY)]); }
    DEND = t;
  }
  const DP = thin(DT, 50), DU = `(t-${f4(DEND + .9)}*floor(t/${f4(DEND + .9)}))`; DP.push([DEND + 1, DP[DP.length - 1][1], DP[DP.length - 1][2]]);
  const DOMEX = table(DP.map(p => p[0]), DP.map(p => p[1]), DU), DOMEY = table(DP.map(p => p[0]), DP.map(p => p[2]), DU);
  const fall = DT.filter(p => p[0] >= DOFF[2]).filter((_, i) => i % 20 === 0).map(p => [f1(p[1]), f1(p[2])]).concat([[f1(DP[DP.length - 1][1]), DY]]);

  // a hoop turning about its vertical diameter, seen from the side
  const hoop = (cx, cy, R, w, it) => Array.from({ length: 44 }, (_, i) => { const p = k => 2 * PI * (i + k) / 44; return { t: 'line', x1: `${cx}+${f4(R * Math.sin(p(0)))}*cos(${w}*t)`, y1: f1(cy + R * Math.cos(p(0))), x2: `${cx}+${f4(R * Math.sin(p(1)))}*cos(${w}*t)`, y2: f1(cy + R * Math.cos(p(1))), col: 'ink', w: 3, ...it }; });
  const MAN = [{ d: 'M-7 -34A7 7 0 1 0 7 -34A7 7 0 1 0 -7 -34Z', fill: 'gold2' }, { d: 'M0 -26L0 4M0 4L-9 30M0 4L9 30M0 -18L-15 -2M0 -18L15 -2', col: 'gold2', w: 4 }];

  BVL.add('b1-2-4', {
    title: 'Circles in the real world',
    intro: 'A telescope mirror made of spinning mercury, a wet bend, a fairground drum with no floor, blocks that come off loops and domes, and rings that burst: all with the same two lines of mechanics, set out the way Round 1 wants them.',
    chapters: [
      { t: 'A mirror nobody polished', sub: 'Mercury, a dish and eight seconds', s: [
        { k: 'draw', h: 'How does a puddle know this shape?',
          n: "On a hill in northern India there's a telescope with a liquid mirror. It's a shallow dish of mercury, four metres across. Nobody grinds it. Nobody polishes it. They just spin it, once every eight seconds. The middle sinks, the edge climbs, and the surface settles into a curve. Starlight coming straight down bounces off that curve and meets at one point. So how does a puddle know the shape?",
          items: [
            { t: 'path', pts: [[228, 330], [228, 500], [732, 500], [732, 330]], col: 'dim', w: 4, at: 0 },
            { t: 'line', x1: 230, y1: 430, x2: 730, y2: 430, col: 'blue', w: 4, at: 1, until: 4 },
            { t: 'brace', x1: 230, y1: 522, x2: 730, y2: 522, at: 1 }, { t: 'text', x: 752, y: 520, s: '$4\\,\\text{m}$', px: 19, at: 1 },
            { t: 'text', x: 480, y: 478, s: 'mercury', col: 'dim', al: 'c', px: 17, at: 1, until: 4 },
            ...surface(480, 430, 250, 110, .8, { at: 4, dur: .1 }),
            ...[-200, -110, 110, 200].map(d => ({ t: 'flow', pts: ray(480, 485, 250, 110, d, 112), speed: 110, n: 9, col: 'gold2', at: 6 })),
            ...[-200, -110, 110, 200].map(d => ({ t: 'path', pts: ray(480, 485, 250, 110, d, 112), col: 'gold2', w: 1.4, at: 6 })),
            { t: 'circle', x: 480, y: 343, r: 7, fill: 'lime', col: 'lime', at: 6.5 }, { t: 'text', x: 480, y: 316, s: 'focus', col: 'lime', al: 'c', px: 18, at: 6.5 },
            { t: 'text', x: 865, y: 420, s: 'hollow drawn', col: 'dim', al: 'c', px: 17, at: 5 }, { t: 'text', x: 865, y: 442, s: 'too deep', col: 'dim', al: 'c', px: 17, at: 5 } ] },
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Find the shape of any spinning liquid', 'Give the safe speeds on a tilted bend, grip included', 'Explain a ride with no floor', 'Say exactly where a block leaves a loop or a dome', 'Find the speed at which a spinning ring bursts'],
          n: "The same two lines of mechanics run wet bends, fairground drums and flywheels that explode. The maths is short. The marks are in setting it out." } ] },

      { t: 'What shape is spinning water?', sub: 'Two directions, one acceleration', s: [
        { k: 'draw', h: 'One small piece of the surface',
          n: "Pick one small piece of water at the surface, a distance r from the axis. It goes round in a level circle, so its acceleration is horizontal. Gravity pulls it down. The water underneath pushes it, and a liquid can only push at right angles to its own surface. That's the whole list. Together they must point straight at the axis.",
          items: [
            { t: 'path', pts: [[170, 120], [170, 500], [790, 500], [790, 120]], col: 'dim', w: 3, at: 0 },
            { t: 'path', pts: par(480, 440, 310, 250), col: 'blue', w: 4, at: 0 },
            { t: 'line', x1: 480, y1: 105, x2: 480, y2: 500, col: 'dim', dash: [6, 7], w: 1.8, at: 0 },
            { t: 'circle', x: 680, y: 336, r: 10, fill: 'gold2', col: 'gold2', at: 0 },
            { t: 'brace', x1: 480, y1: 476, x2: 680, y2: 476, at: 0 }, { t: 'text', x: 580, y: 458, s: '$r$', al: 'c', at: 0 },
            { t: 'arrow', x1: 920, y1: 336, x2: 830, y2: 336, col: 'lime', w: 4, at: 1 }, { t: 'text', x: 872, y: 312, s: '$\\omega^2r$', col: 'lime', al: 'c', at: 1 },
            { t: 'arrow', x1: 680, y1: 336, x2: 680, y2: 430, col: 'rose', at: 2 }, { t: 'text', x: 694, y: 420, s: '$mg$', col: 'rose', at: 2 },
            { t: 'arrow', x1: 680, y1: 336, x2: 583, y2: 242, col: 'rose', at: 3 }, { t: 'text', x: 570, y: 228, s: '$N$', col: 'rose', al: 'r', at: 3 },
            { t: 'line', x1: 680, y1: 336, x2: 680, y2: 220, col: 'dim', dash: [5, 6], w: 1.6, at: 3 }, { t: 'angle', x: 680, y: 336, r: 56, a0: PI / 2, a1: PI / 2 + .801, col: 'violet', at: 3 }, { t: 'text', x: 654, y: 266, s: '$\\phi$', col: 'violet', al: 'c', at: 3 },
            { t: 'text', x: 340, y: 190, s: 'vertical: balance', al: 'c', px: 19, at: 4 }, { t: 'text', x: 340, y: 222, s: 'inwards: $m\\omega^2r$', col: 'lime', al: 'c', px: 19, at: 5 } ] },
        { k: 'eq', h: 'The surface is a parabola',
          lines: ['N\\cos\\phi = mg \\qquad N\\sin\\phi = m\\omega^2r', '\\tan\\phi = \\frac{\\omega^2r}{g}', 'y = \\frac{\\omega^2r^2}{2g}', 'f = \\frac{g}{2\\omega^2}'], box: 2, note: 'Slope proportional to $r$, so height goes as $r^2$. A parabola $y = r^2/4f$ has focal length $f$.',
          n: "Up and down: N cos phi equals m g. Towards the axis: N sine phi equals m omega squared r. Divide, and the slope is omega squared r over g. A curve whose slope grows in step with r is a parabola. And a parabola is the one curve that brings a parallel beam to a point." },
        { k: 'q', q: 'Two identical round tanks turn at the same rate. One holds water, the other holds mercury, $13.6$ times as dense. Where is the hollow deeper?',
          qn: 'Two identical round tanks turn at the same rate. One holds water. The other holds mercury, over thirteen times as dense. Which has the deeper hollow?',
          o: ['In the water', 'In the mercury', 'The same in both', 'It depends on how full they are'], c: 2, a: 'The same in both',
          fig: [ ...[[665, 'blue', 'water'], [845, 'ink', 'mercury']].flatMap(([x, c, s]) => [{ t: 'path', pts: [[x - 70, 200], [x - 70, 380], [x + 70, 380], [x + 70, 200]], col: 'dim', w: 3 }, { t: 'path', pts: par(x, 335, 70, 90), col: c, w: 4 }, { t: 'text', x, y: 410, s, al: 'c', px: 18 }]) ],
          w: ['$\\tan\\phi = \\omega^2r/g$ has no density and no mass in it', 'Mercury needs more force to turn it, and gets more from its own weight', 'How full the tank is shifts the whole surface up or down, without bending it'],
          an: 'The same in both. The mass cancelled when we divided, so density never appears.' },
        { k: 'calc', h: 'How fast before the mug spills?', q: 'A mug of radius $4.0\\,\\text{cm}$ and height $12\\,\\text{cm}$ holds water $8.0\\,\\text{cm}$ deep. It is spun about its axis. At what spin does the water reach the rim?',
          qn: 'A mug of radius four centimetres and height twelve centimetres holds water eight centimetres deep. You spin it about its axis. At what spin does the water reach the rim?',
          fig: [ { t: 'path', pts: [[620, 130], [620, 445], [830, 445], [830, 130]], col: 'ink', w: 4 }, { t: 'line', x1: 622, y1: 235, x2: 828, y2: 235, col: 'dim', dash: [7, 6], w: 2 },
            ...surface(725, 235, 103, 210, .5, { step: 1, dur: .1 }, 16), { t: 'line', x1: 622, y1: 235, x2: 828, y2: 235, col: 'blue', w: 4, until: 1 },
            { t: 'brace', x1: 855, y1: 130, x2: 855, y2: 235 }, { t: 'text', x: 868, y: 182, s: '$4\\,\\text{cm}$', px: 19 }, { t: 'brace', x1: 855, y1: 235, x2: 855, y2: 445 }, { t: 'text', x: 868, y: 340, s: '$8\\,\\text{cm}$', px: 19 } ],
          steps: [
            { s: 'Rim above centre: $\\dfrac{\\omega^2R^2}{2g}$', why: 'the parabola, at $r = R$', n: 'The rim stands omega squared R squared over two g above the centre.' },
            { s: 'Rim rises and centre falls by half of that', why: 'same volume: the average of $r^2$ over a disc is $\\tfrac12R^2$', n: "But no water is made or lost. Averaged over a disc, r squared is half of R squared, so the old level sits exactly halfway. Half the height goes up, half goes down." },
            { s: '$\\dfrac{\\omega^2R^2}{4g} = 0.040\\,\\text{m}$', why: 'the rim has $4.0\\,\\text{cm}$ to climb', n: 'The rim has four centimetres to climb, so omega squared R squared over four g is zero point zero four.' },
            { s: '$\\omega = \\sqrt{981} = 31.3\\,\\text{rad s}^{-1}$', why: 'five turns a second; the centre is still $4\\,\\text{cm}$ deep', n: "That gives thirty one point three radians per second, about five turns a second. The middle has sunk four centimetres, so it's still wet and the formula holds." } ] } ] },

      { t: 'A bend with grip', sub: 'Make two forces into one', s: [
        { k: 'draw', h: 'The push of the road can lean',
          n: "Now a car on a tilted bend, seen from behind. N and friction would both turn up in both equations. Let's be lazier. Add them into one arrow: the total push of the road. With no friction it stands square to the road. Friction lets it lean away from that line, either way, but only so far. The most it can lean is an angle lambda, whose tangent is mu. Go faster, and the push leans over towards the centre of the bend. Slow down, and it leans back.",
          items: [
            { t: 'line', x1: 200, y1: 480, x2: 760, y2: 276.2, col: 'ink', w: 5, at: 0 }, { t: 'line', x1: 200, y1: 480, x2: 420, y2: 480, col: 'dim', dash: [6, 6], w: 1.8, at: 0 }, { t: 'angle', x: 200, y: 480, r: 90, a0: 0, a1: .349, col: 'violet', at: 0 }, { t: 'text', x: 302, y: 462, s: '$\\theta$', col: 'violet', at: 0 },
            { t: 'art', x: 500, y: 352, rot: -20, paths: [{ d: 'M-46 10L-46 -12L-32 -18L-24 -42L24 -42L32 -18L46 -12L46 10Z', fill: 'blue', col: 'ink', w: 2 }, { d: 'M-42 8L-26 8L-26 22L-42 22ZM26 8L42 8L42 22L26 22Z', fill: 'ink' }], at: 0 },
            { t: 'arrow', x1: 150, y1: 250, x2: 70, y2: 250, col: 'lime', w: 4, at: 0 }, { t: 'text', x: 110, y: 222, s: 'centre of the bend', col: 'lime', al: 'c', px: 17, at: 0 },
            { t: 'line', x1: 505, y1: 352, x2: 422.9, y2: 126.5, col: 'dim', dash: [7, 6], w: 2, at: 4 }, { t: 'text', x: 412, y: 122, s: 'square to the road', col: 'dim', al: 'r', px: 17, at: 4 },
            { t: 'arrow', x1: 505, y1: 352, x2: 433.2, y2: 154.7, col: 'rose', w: 4.5, at: 3, until: 5 },
            { t: 'arrow', x1: 505, y1: 352, x2: '505-210*sin(0.349+0.3*sin(0.9*t))', y2: '352-210*cos(0.349+0.3*sin(0.9*t))', col: 'rose', w: 4.5, at: 5 },
            { t: 'line', x1: 505, y1: 352, x2: 360, y2: 161, col: 'gold', dash: [4, 6], w: 2, at: 6 }, { t: 'line', x1: 505, y1: 352, x2: 493.2, y2: 112.3, col: 'gold', dash: [4, 6], w: 2, at: 6 },
            { t: 'text', x: 800, y: 130, s: '$\\tan\\lambda = \\mu$', col: 'gold', al: 'c', px: 28, at: 6 },
            { t: 'text', x: 330, y: 165, s: 'fastest', col: 'gold', al: 'r', px: 19, at: 7 }, { t: 'text', x: 515, y: 120, s: 'slowest', col: 'gold', px: 19, at: 8 } ] },
        { k: 'eq', h: 'Every speed that holds', lines: ['P\\cos\\beta = mg \\qquad P\\sin\\beta = \\frac{mv^2}{r}', '\\tan\\beta = \\frac{v^2}{rg}', '\\tan(\\theta-\\lambda) \\;\\le\\; \\frac{v^2}{rg} \\;\\le\\; \\tan(\\theta+\\lambda)'], box: 2, note: '$\\beta$ is the lean of the push from the vertical. Flat road: $v^2 = \\mu rg$. No friction: $v^2 = rg\\tan\\theta$.',
          n: "With only two forces, it's the water all over again. The tangent of the lean equals v squared over r g. And the lean runs from theta minus lambda up to theta plus lambda. Check it on a flat road: v squared is mu r g. Good. With no friction, r g tan theta. Good again." },
        { k: 'calc', h: 'A wet bend', q: 'A bend of radius $60\\,\\text{m}$ is tilted at $20^\\circ$. It is wet, and $\\mu = 0.20$. Between which speeds can a car take it without slipping? ($g = 9.81\\,\\text{m s}^{-2}$)',
          qn: "A bend of radius sixty metres is tilted at twenty degrees. It's wet, and mu is only zero point two. Between which speeds can a car take it without slipping?",
          fig: [ { t: 'graph', x: 620, y: 150, w: 300, h: 270, xr: [0, 24], yr: [0, 1], fns: [{ f: 'x^2/588.6', col: 'gold' }], xt: [[9.48, '9.5'], [18.9, '18.9']], yt: [[.153, '0.15'], [.608, '0.61']], guides: [{ x: 9.48, y1: .153 }, { x: 18.9, y1: .608 }, { y: .153, x1: 9.48 }, { y: .608, x1: 18.9 }] },
            { t: 'text', x: 770, y: 470, s: 'speed / $\\text{m s}^{-1}$', al: 'c', px: 18 }, { t: 'text', x: 625, y: 128, s: '$v^2/rg$', col: 'gold', px: 20 } ],
          steps: [
            { s: '$\\lambda = \\tan^{-1}0.20 = 11.3^\\circ$', why: 'the largest lean from the normal', n: 'First, lambda: the angle whose tangent is zero point two, eleven point three degrees.' },
            { s: '$v^2 = (60)(9.81)\\tan31.3^\\circ = 358$', why: 'fastest: about to slide up the road', n: 'Fastest: about to slide up, so add the angles. Tan of thirty one point three degrees gives v squared as three hundred and fifty eight.' },
            { s: '$v^2 = (60)(9.81)\\tan8.7^\\circ = 90$', why: 'slowest: about to slide down', n: 'Slowest: about to slide down, so subtract them. That gives v squared as ninety.' },
            { s: '$9.5\\,\\text{m s}^{-1} \\le v \\le 18.9\\,\\text{m s}^{-1}$', why: 'units in the final line', n: "So anything from nine point five to eighteen point nine metres per second. Notice the lower limit. Crawl round this bend in the wet, and you'll slide down it sideways." } ] },
        { k: 'q', q: 'A test track is tilted at $50^\\circ$ and its coefficient of friction is $1.0$. What is the greatest speed at which a car can go round without slipping up it?',
          qn: 'A test track is tilted at fifty degrees, and mu is one. What is the greatest speed at which a car can go round without slipping up it?',
          o: ['$\\sqrt{rg\\tan50^\\circ}$', '$\\sqrt{\\mu rg}$', '$\\sqrt{rg\\tan5^\\circ}$', 'There is no greatest speed'], c: 3, a: 'There is no greatest speed',
          w: ['$\\mu = 1$ means $\\lambda = 45^\\circ$, so $\\theta+\\lambda = 95^\\circ$, past the vertical', 'Going faster raises $N$, and the grip grows at least as fast as it is needed', 'A forgets friction, B forgets the tilt, C is the least speed'],
          an: "There's no greatest speed. Mu of one means lambda is forty five degrees, and fifty plus forty five is past ninety. Go faster and the road just presses harder, and grip keeps up. The third answer is the slowest speed." } ] },

      { t: 'The ride with no floor', sub: 'What holds them up?', s: [
        { k: 'draw', h: 'The floor drops and they do not',
          n: "A fairground drum, with people standing against the wall. It spins up. Then the floor drops away, and nobody falls. So what holds them? Look at one rider. Weight, down. The wall pushes inwards, and that push is what turns them. Friction from the wall acts upwards, and must equal the weight. Friction is at most mu N. So omega squared must be at least g over mu r. No mass, so one speed suits everybody.",
          items: [
            { t: 'path', pts: [[90, 180], [90, 440]], col: 'ink', w: 4, at: 0 }, { t: 'path', pts: [[450, 180], [450, 440]], col: 'ink', w: 4, at: 0 },
            { t: 'path', pts: Array.from({ length: 61 }, (_, i) => [f1(270 + 180 * Math.cos(i * PI / 30)), f1(180 + 36 * Math.sin(i * PI / 30))]), col: 'dim', w: 2.4, at: 0 },
            ...[0, 1, 2].map(i => ({ t: 'art', x: `270+164*cos(1.5*t+${f4(i * 2.0944)})`, y: `315+30*sin(1.5*t+${f4(i * 2.0944)})`, paths: MAN, at: 1 })),
            { t: 'path', pts: Array.from({ length: 61 }, (_, i) => [f1(270 + 180 * Math.cos(i * PI / 30)), f1(372 + 36 * Math.sin(i * PI / 30))]), col: 'gold', w: 3, at: 0, until: 2 },
            ...Array.from({ length: 30 }, (_, i) => ({ t: 'line', x1: f1(270 + 180 * Math.cos(i * PI / 15)), y1: `${f1(372 + 36 * Math.sin(i * PI / 15))}+95*(1-exp(-1.2*t))`, x2: f1(270 + 180 * Math.cos((i + 1) * PI / 15)), y2: `${f1(372 + 36 * Math.sin((i + 1) * PI / 15))}+95*(1-exp(-1.2*t))`, col: 'gold', w: 3, at: 2, dur: .1 })),
            { t: 'text', x: 470, y: 470, s: 'floor', col: 'gold', px: 18, at: 2.5 },
            { t: 'line', x1: 780, y1: 130, x2: 780, y2: 430, col: 'ink', w: 5, at: 4 }, { t: 'art', x: 758, y: 282, s: 1.5, paths: MAN, at: 4 },
            { t: 'arrow', x1: 758, y1: 332, x2: 758, y2: 420, col: 'rose', at: 5 }, { t: 'text', x: 744, y: 408, s: '$mg$', col: 'rose', al: 'r', at: 5 },
            { t: 'arrow', x1: 732, y1: 282, x2: 610, y2: 282, col: 'rose', at: 6 }, { t: 'text', x: 600, y: 258, s: '$N = m\\omega^2r$', col: 'rose', al: 'c', at: 6 },
            { t: 'arrow', x1: 758, y1: 215, x2: 758, y2: 128, col: 'rose', at: 7 }, { t: 'text', x: 744, y: 140, s: '$f = mg$', col: 'rose', al: 'r', at: 7 },
            { t: 'text', x: 715, y: 490, s: '$\\omega^2 \\ge \\dfrac{g}{\\mu r}$', col: 'gold', al: 'c', px: 28, at: 9 } ] },
        { k: 'tip', warn: true, h: 'The sentence that loses the mark', wrong: 'The riders are flung outwards against the wall.', strikeAt: 1,
          p: 'Write: "The wall exerts an inward normal force on the rider, which provides the centripetal force. Friction, upwards, balances the weight."',
          n: "This sentence loses the mark: the riders are flung outwards against the wall. Nothing flings them. They'd go straight on, and the wall keeps shoving them off that line. So write that the wall exerts an inward normal force, and friction, upwards, balances the weight." },
        { k: 'q', q: 'A second drum has twice the radius. The same riders, the same wall. Compared with the first drum, its least spin in turns per minute is',
          qn: 'A second drum has twice the radius, with the same riders and the same wall. Compare its least spin, in turns per minute, with the first.',
          o: ['half as big', '$0.71$ times as big', '$1.41$ times as big', 'twice as big'], c: 1, a: '$0.71$ times as big',
          w: ['$\\omega = \\sqrt{g/\\mu r}$, so $\\omega \\propto 1/\\sqrt r$', 'Twice the radius: $1/\\sqrt2 = 0.71$', '"Half" forgets the square root'],
          an: 'Zero point seven one times as big. Omega goes as one over the square root of r. If you said half, you lost the square root.' } ] },

      { t: 'Letting go', sub: 'Where N reaches nought', s: [
        { k: 'draw', h: 'Released level with the top',
          n: "Here's a smooth track into a loop. You let a block go, exactly level with the top of the loop. No friction, no energy lost. Does it reach the top? Watch. It comes off. A track can push, but it can't pull. Partway up, gravity alone is bending the path enough, the push drops to nothing, and from there the block is just a stone in the air.",
          items: [
            { t: 'path', pts: Array.from({ length: 41 }, (_, i) => { const x = LX - W + W * i / 40; return [f1(x), f1(ramp(x))]; }), col: 'ink', w: 4, at: 0 }, { t: 'circle', x: LX, y: LB - LR, r: LR, col: 'ink', w: 4, at: 0 },
            { t: 'line', x1: 150, y1: LB - 2 * LR, x2: 860, y2: LB - 2 * LR, col: 'dim', dash: [7, 7], w: 1.8, at: 1 }, { t: 'text', x: 770, y: LB - 2 * LR - 20, s: 'release level', col: 'dim', px: 18, at: 1 },
            { t: 'circle', x: LX - W, y: ramp(LX - W), r: 9, fill: 'gold', col: 'gold', at: 1, until: 4 },
            { t: 'mover', x: LOOPX, y: LOOPY, r: 9, trail: .5, at: 4 },
            { t: 'circle', x: f1(LOFF[0]), y: f1(LOFF[1]), r: 15, col: 'rose', w: 3, at: 7 }, { t: 'text', x: f1(LOFF[0]) + 26, y: f1(LOFF[1]), s: 'no push here', col: 'rose', px: 19, at: 7 },
            { t: 'path', pts: flight, col: 'gold2', dash: [5, 6], w: 2, at: 7.5 } ] },
        { k: 'calc', h: 'Exactly where?', q: 'A block starts from rest at height $2R$ and slides without friction into a loop of radius $R$. Find the height at which it leaves the track, and the greatest height it reaches afterwards.',
          qn: 'A block starts from rest at height two R, and slides without friction into a loop of radius R. At what height does it leave the track, and how high does it get after that?',
          fig: [ { t: 'circle', x: 750, y: 300, r: 140, col: 'ink', w: 4 }, { t: 'line', x1: 750, y1: 300, x2: 890, y2: 300, col: 'dim', dash: [6, 6], w: 1.8 }, { t: 'line', x1: 750, y1: 300, x2: 854.3, y2: 206.7, col: 'dim', w: 2 }, { t: 'circle', x: 750, y: 300, r: 4, fill: 'ink' },
            { t: 'angle', x: 750, y: 300, r: 46, a0: 0, a1: .7297, col: 'violet' }, { t: 'text', x: 798, y: 281, s: '$\\alpha$', col: 'violet', px: 18 }, { t: 'circle', x: 854.3, y: 206.7, r: 9, fill: 'gold', col: 'gold' }, { t: 'text', x: 790, y: 238, s: '$R$', al: 'c' },
            { t: 'arrow', x1: 854.3, y1: 206.7, x2: 854.3, y2: 284, col: 'rose' }, { t: 'text', x: 847, y: 256, s: '$mg$', col: 'rose', al: 'r', px: 18 },
            { t: 'arrow', x1: 854.3, y1: 206.7, x2: 801, y2: 147, col: 'gold', step: 3 }, { t: 'text', x: 795, y: 180, s: '$v$', col: 'gold', al: 'r', step: 3 } ],
          steps: [
            { s: '$v^2 = 2g(2R - R - R\\sin\\alpha)$', why: 'energy, at angle $\\alpha$ above the centre', n: 'Call alpha the angle above the level of the centre. Its height is R plus R sine alpha, so energy gives v squared.' },
            { s: '$mg\\sin\\alpha = \\dfrac{mv^2}{R}$', why: 'leaving: $N = 0$, so gravity alone turns it', n: "Along the radius, at the moment of leaving, N is zero. Only a part of the weight points at the centre: m g sine alpha." },
            { s: '$\\sin\\alpha = \\tfrac23$: height $\\tfrac53R$', why: '$\\sin\\alpha = 2(1-\\sin\\alpha)$', n: 'Put them together. Sine alpha equals two, minus two sine alpha. So it is two thirds, and the block leaves at a height of five thirds of R.' },
            { s: '$\\dfrac{(v\\cos\\alpha)^2}{2g} = \\dfrac{5}{27}R$ higher', why: '$v^2 = \\tfrac23gR$, $\\cos^2\\alpha = \\tfrac59$', n: 'After that only the upward part of the velocity matters, v cos alpha. It carries the block up another five twenty-sevenths of R.' },
            { s: 'Greatest height $= 1.85R$', why: 'it is still moving sideways at the top of its flight', n: "So it peaks at one point eight five R, and never gets back to two R. Nothing was lost. It's still moving sideways up there, and that's where the missing height went." } ] },
        { k: 'draw', h: 'The same thing, inside out',
          n: "Turn it inside out. A block slides off the top of a smooth dome. Now gravity must do all the turning, and the faster it slides, the more it needs. At some angle, gravity can't supply it. Energy and the radius again, and cos theta is two thirds. That's a third of the radius below the top. It clears the foot of the dome by only twelve per cent of the radius. And there's no g in that angle, so it leaves at the same place on the Moon.",
          items: [
            { t: 'path', pts: arc(DX, DY, DR, 0, PI), col: 'ink', w: 4, at: 0 }, { t: 'line', x1: 60, y1: DY, x2: 900, y2: DY, col: 'ink', w: 3, at: 0 },
            { t: 'mover', x: DOMEX, y: DOMEY + '-9', r: 9, trail: .5, at: 1 },
            { t: 'line', x1: DX, y1: DY, x2: DX, y2: DY - DR, col: 'dim', dash: [6, 6], w: 1.8, at: 4 }, { t: 'line', x1: DX, y1: DY, x2: f1(DOFF[0]), y2: f1(DOFF[1]), col: 'dim', dash: [6, 6], w: 1.8, at: 4 },
            { t: 'angle', x: DX, y: DY, r: 64, a0: PI / 2 - DOFF[3], a1: PI / 2, col: 'violet', at: 4 }, { t: 'text', x: DX + 36, y: DY - 82, s: '$\\theta$', col: 'violet', al: 'c', at: 4 },
            { t: 'text', x: 740, y: 180, s: '$\\cos\\theta = \\tfrac23$', col: 'gold', al: 'c', px: 32, at: 4.6 },
            { t: 'line', x1: 70, y1: DY - DR, x2: DX, y2: DY - DR, col: 'blue', dash: [5, 6], w: 1.8, at: 5 }, { t: 'line', x1: 70, y1: f1(DOFF[1]), x2: f1(DOFF[0]), y2: f1(DOFF[1]), col: 'blue', dash: [5, 6], w: 1.8, at: 5 }, { t: 'brace', x1: 90, y1: DY - DR, x2: 90, y2: f1(DOFF[1]), col: 'blue', at: 5 }, { t: 'text', x: 78, y: f1(DY - DR * 5 / 6), s: '$R/3$', col: 'blue', al: 'r', px: 18, at: 5 },
            { t: 'path', pts: fall, col: 'gold2', dash: [5, 6], w: 2, at: 6 }, { t: 'text', x: 640, y: 470, s: '$0.12R$ past the foot', col: 'gold2', px: 19, at: 6 },
            { t: 'text', x: 740, y: 250, s: 'no $m$, no $g$', al: 'c', px: 20, at: 7 } ] },
        { k: 'q', q: 'The block now starts at a height of $1.75R$. At what height above the bottom of the loop does it leave the track?',
          qn: 'Back to the loop. The block now starts at one point seven five R. At what height does it leave the track?',
          o: ['$1.5R$', '$1.67R$', '$1.75R$', '$R$'], c: 0, a: '$1.5R$',
          w: ['$\\sin\\alpha = 2(0.75 - \\sin\\alpha)$, so $\\sin\\alpha = 0.5$', 'Height $= R + 0.5R = 1.5R$', '$1.67R$ belongs to a start at $2R$; at $1.75R$ it would be at rest, and it let go long before'],
          an: 'One point five R. Energy now leaves nought point seven five minus sine alpha, so sine alpha is a half. One point six seven belonged to the old start.' } ] },

      { t: 'Rings that burst', sub: 'Who pulls the rim inwards?', s: [
        { k: 'draw', h: 'Only its neighbours touch it',
          n: "Spin a thin metal ring, all by itself. Every piece of it is going round in a circle. Who's pulling it inwards? Nothing touches it except its two neighbours. Zoom in on one piece. Each neighbour pulls along the ring. But those two pulls aren't quite in line. Each tips inwards by half the small angle delta. Together they give T times delta, towards the centre.",
          items: [
            { t: 'circle', x: 220, y: 310, r: 140, col: 'ink', w: 7, at: 0 }, ...Array.from({ length: 8 }, (_, i) => ({ t: 'mover', x: `220+140*cos(1.6*t+${f4(i * PI / 4)})`, y: `310-140*sin(1.6*t+${f4(i * PI / 4)})`, r: 6, at: 1 })),
            { t: 'circle', x: 220, y: 170, r: 26, col: 'gold', dash: [5, 5], w: 2, at: 4 }, { t: 'line', x1: 246, y1: 168, x2: 470, y2: 190, col: 'gold', dash: [5, 6], w: 1.6, at: 4 },
            { t: 'path', pts: arc(700, 480, 290, 1.9, 1.2416), col: 'blue', w: 12, at: 4 },
            { t: 'arrow', x1: 793.8, y1: 205.6, x2: 906, y2: 243.8, col: 'rose', at: 5 }, { t: 'text', x: 914, y: 262, s: '$T$', col: 'rose', al: 'c', at: 5 }, { t: 'arrow', x1: 606.2, y1: 205.6, x2: 494, y2: 243.8, col: 'rose', at: 5 }, { t: 'text', x: 486, y: 262, s: '$T$', col: 'rose', al: 'c', at: 5 },
            { t: 'line', x1: 700, y1: 480, x2: 793.8, y2: 205.6, col: 'dim', dash: [6, 6], w: 1.8, at: 7 }, { t: 'line', x1: 700, y1: 480, x2: 606.2, y2: 205.6, col: 'dim', dash: [6, 6], w: 1.8, at: 7 }, { t: 'angle', x: 700, y: 480, r: 70, a0: 1.2416, a1: 1.9, col: 'violet', at: 7 }, { t: 'text', x: 700, y: 392, s: '$\\delta$', col: 'violet', al: 'c', at: 7 },
            { t: 'arrow', x1: 700, y1: 205, x2: 700, y2: 290, col: 'lime', w: 4, at: 8 }, { t: 'text', x: 700, y: 312, s: '$T\\delta$', col: 'lime', al: 'c', at: 8 } ] },
        { k: 'eq', h: 'The radius drops out', lines: ['T\\delta = m\\,\\frac{\\delta}{2\\pi}\\,\\omega^2R', 'T = \\frac{m\\omega^2R}{2\\pi}', '\\sigma = \\frac TA = \\rho v^2'], box: 2, note: 'The mass of the ring is $\\rho\\,(2\\pi R)A$. Steel at $4\\times10^8\\,\\text{Pa}$: $v = \\sqrt{\\sigma/\\rho} = 226\\,\\text{m s}^{-1}$.',
          n: "That piece has a fraction delta over two pi of the mass. So the tension is m omega squared R over two pi. Divide by the cross section, put in the density, and look what's left. The stress is rho v squared. No radius. A good steel rim gives up at about two hundred and twenty six metres per second, whether it's the size of a coin or a house." },
        { k: 'q', q: 'Two thin steel rings are spun until they burst. Ring B has twice the radius of ring A. The spin at which B bursts, in turns per second, is',
          qn: 'Two thin steel rings are spun until they burst. Ring B has twice the radius of ring A. How does its bursting spin, in turns per second, compare?',
          o: ['the same as for A', 'half that for A', 'a quarter of that for A', 'twice that for A'], c: 1, a: 'Half that for A',
          w: ['Both burst at the same rim speed: $\\sigma = \\rho v^2$', '$\\omega = v/R$: twice the radius, half the spin', '"The same" confuses the speed of the rim with the spin'],
          an: 'Half. They burst at the same rim speed, and omega is v over R. If you said the same, you were thinking of the speed of the rim.' } ] },

      { t: 'A bead that changes its mind', sub: 'And how to collect the marks', s: [
        { k: 'draw', h: 'A bead on a spinning hoop',
          n: "Thread a bead on a smooth hoop, and spin the hoop about its vertical diameter. Slowly, and the bead just sits at the bottom. Speed up a little. It doesn't creep up. It waits. Then you pass one particular speed, and up it climbs. Why?",
          items: [
            ...hoop(330, 320, 170, 1.3, { at: 0, until: 5, dur: .2 }), { t: 'line', x1: 330, y1: 105, x2: 330, y2: 525, col: 'dim', dash: [7, 7], w: 1.8, at: 0 }, { t: 'circle', x: 330, y: 490, r: 11, fill: 'gold', col: 'gold', at: 0, until: 5 },
            ...hoop(330, 320, 170, 3.6, { at: 5, dur: .1 }), { t: 'mover', x: '330+170*sin(1.15*(1-exp(-0.9*t)))*cos(3.6*t)', y: '320+170*cos(1.15*(1-exp(-0.9*t)))', r: 11, at: 5 },
            { t: 'text', x: 740, y: 210, s: 'slow: $\\omega^2 < g/R$', al: 'c', px: 24, at: 1 }, { t: 'text', x: 740, y: 245, s: 'the bead stays at the bottom', col: 'dim', al: 'c', px: 19, at: 1 },
            { t: 'text', x: 740, y: 322, s: 'fast: $\\omega^2 > g/R$', col: 'gold', al: 'c', px: 24, at: 5 }, { t: 'text', x: 740, y: 402, s: '$\\cos\\theta = \\dfrac{g}{\\omega^2R}$', col: 'gold', al: 'c', px: 28, at: 5.5 } ] },
        { k: 'draw', h: 'Whose bottom is lower?',
          n: "A smooth wire pushes its bead at right angles to itself, exactly as the water did. So a spinning thing has its own idea of level: the parabola. Here's the hoop, with that parabola laid under it. At slow spin it's nearly flat, and the bead is happy at the bottom. Now spin faster. The parabola curls up past the hoop, and the bottom has become a hilltop.",
          items: [
            { t: 'path', pts: arc(480, 250, 220, PI, 2 * PI), col: 'ink', w: 4, at: 2 }, { t: 'text', x: 715, y: 240, s: 'hoop', px: 20, at: 2 },
            { t: 'line', x1: 480, y1: 110, x2: 480, y2: 530, col: 'dim', dash: [6, 7], w: 1.8, at: 2 },
            ...Array.from({ length: 30 }, (_, i) => { const u = k => 260 * (2 * (i + k) / 30 - 1), y = k => f1(474 - u(k) ** 2 / 440 * .35); return { t: 'line', x1: f1(480 + u(0)), y1: y(0), x2: f1(480 + u(1)), y2: y(1), col: 'blue', w: 3.4, at: 2, until: 4, dur: .2 }; }),
            { t: 'text', x: 752, y: 420, s: '"level", slow', col: 'blue', px: 19, at: 2.5, until: 4 },
            { t: 'circle', x: 480, y: 458, r: 11, fill: 'gold', col: 'gold', at: 3, until: 5 },
            ...Array.from({ length: 30 }, (_, i) => { const u = k => 232 * (2 * (i + k) / 30 - 1), K = '(0.35+1.65*(1-exp(-0.8*t)))', y = k => `474-${f4(u(k) ** 2 / 440)}*${K}+${f4(220 * .25)}*(1-exp(-0.8*t))`; return { t: 'line', x1: f1(480 + u(0)), y1: y(0), x2: f1(480 + u(1)), y2: y(1), col: 'blue', w: 3.4, at: 4, dur: .1 }; }),
            { t: 'text', x: 715, y: 300, s: '"level", fast', col: 'blue', px: 19, at: 5 },
            { t: 'mover', x: '480+209*sin(1.0472*(1-exp(-1.1*t)))', y: '250+209*cos(1.0472*(1-exp(-1.1*t)))', r: 11, at: 5 } ] },
        { k: 'tip', oly: true, h: 'One rule for any wire',
          p: 'A bead rests where the slope of the wire is $\\omega^2r/g$, and it is safe there if the wire curves up more strongly than $y = \\dfrac{\\omega^2r^2}{2g}$. Hoop: $\\tan\\theta = \\dfrac{\\omega^2R\\sin\\theta}{g}$, so $\\cos\\theta = \\dfrac{g}{\\omega^2R}$. Wire $y = kr^2$ with $\\omega^2 = 2gk$: it rests anywhere.',
          n: "So here's a rule for any wire at all. The bead rests where the slope is omega squared r over g. And bend the wire into that very parabola? It's level everywhere, and the bead stays where you put it." },
        { k: 'tip', h: 'Round 1: make every step visible', p: '1. A diagram with real forces only. 2. "Towards the centre:" and the equation. 3. "Vertically:" and the equation. 4. The limit in words: "about to slip, so $f = \\mu N$". 5. Letters until the last line, then numbers and a unit.',
          n: "In Round one a bare answer earns nothing. So say which direction you're resolving in. Say what's about to happen, slip, lift off or break, and turn that into an equation. Keep letters to the last line. Masses love to cancel, and decimals hide it." },
        { k: 'xq', ctx: 'A swing ride: seats hang on chains $5.0\\,\\text{m}$ long from the edge of a turning disc of radius $3.0\\,\\text{m}$. At steady speed the chains lean out at $30^\\circ$ to the vertical. A seat with its rider has mass $60\\,\\text{kg}$. Take $g = 9.81\\,\\text{m s}^{-2}$.',
          ctxn: "A question in the style of Round one. On a swing ride, seats hang on chains five metres long from the edge of a turning disc of radius three metres. At steady speed the chains lean out at thirty degrees to the vertical. A seat with its rider has a mass of sixty kilograms.",
          fig: [ { t: 'line', x1: 740, y1: 398, x2: 740, y2: 528, col: 'dim', w: 6, at: 0 }, { t: 'line', x1: '740-62*cos(0.9*t)', y1: 398, x2: '740+62*cos(0.9*t)', y2: 398, col: 'ink', w: 6, at: 0 }, { t: 'line', x1: '740+62*cos(0.9*t)', y1: 398, x2: '740+113*cos(0.9*t)', y2: '486+10*sin(0.9*t)', col: 'gold2', w: 2.6, at: 0 }, { t: 'mover', x: '740+113*cos(0.9*t)', y: '486+10*sin(0.9*t)', r: 8, at: 0 }, { t: 'line', x1: '740-62*cos(0.9*t)', y1: 398, x2: '740-113*cos(0.9*t)', y2: '486-10*sin(0.9*t)', col: 'gold2', w: 2.6, at: 0 }, { t: 'mover', x: '740-113*cos(0.9*t)', y: '486-10*sin(0.9*t)', r: 8, at: 0 }, { t: 'line', x1: 580, y1: 528, x2: 900, y2: 528, col: 'dim', w: 3, at: 0 } ],
          parts: [
            { q: 'Find the angular speed of the ride.', qn: 'First, find the angular speed.', m: 4,
              a: ['B1 Radius of the circle: $3.0 + 5.0\\sin30^\\circ = 5.5\\,\\text{m}$', 'M1 Vertically $T\\cos30^\\circ = mg$; towards the axis $T\\sin30^\\circ = m\\omega^2r$', 'M1 Divide: $\\tan30^\\circ = \\omega^2r/g$', 'A1 $\\omega = \\sqrt{9.81\\tan30^\\circ/5.5} = 1.01\\,\\text{rad s}^{-1}$'], w: 'Using $2.5\\,\\text{m}$ or $5.0\\,\\text{m}$ for the radius loses the B1.',
              an: "The trap is the radius. The circle's centre is on the axis, so it's three, plus five sine thirty: five point five metres. Then resolve both ways, divide, and omega is one point zero one radians per second." },
            { q: 'Find the tension in the chains of one seat.', qn: 'Next, the tension.', m: 2, a: ['M1 $T = mg/\\cos30^\\circ$', 'A1 $T = 680\\,\\text{N}$'], an: 'Vertically, T is m g over cos thirty: six hundred and eighty newtons.' },
            { q: 'A shoe falls off when the seat is $4.0\\,\\text{m}$ above the ground. How far from the axis does it land?', qn: 'Last, a shoe falls off, four metres above the ground. How far from the axis does it land?', m: 4,
              a: ['M1 It leaves along the tangent at $v = \\omega r = 5.58\\,\\text{m s}^{-1}$', 'M1 $t = \\sqrt{2(4.0)/9.81} = 0.903\\,\\text{s}$', 'A1 It travels $5.04\\,\\text{m}$ along the tangent', 'A1 Distance from the axis $= \\sqrt{5.5^2+5.04^2} = 7.5\\,\\text{m}$'], w: 'Adding $5.5 + 5.04$ treats the shoe as flying outwards along the radius.',
              an: "The shoe leaves along the tangent, at omega r, and falls for nought point nine seconds. It travels five metres sideways, at right angles to the radius. So use Pythagoras: seven point five metres. Don't just add them. Nothing flies outwards along the radius." } ] },
        { k: 'sum', p: ['Real forces only; balance one way, $m\\omega^2r$ the other, then divide', 'Spinning liquid: $y = \\omega^2r^2/2g$', 'Tilted bend: $v^2/rg$ from $\\tan(\\theta-\\lambda)$ to $\\tan(\\theta+\\lambda)$', 'Leaving: put $N = 0$, then use energy', 'Spinning ring: $\\sigma = \\rho v^2$, whatever the radius'],
          n: "So, the puddle. It knows nothing. Each piece balances its weight and turns, and the only surface that lets them all do it is a parabola. Same two lines for the bend, the drum and the swing. When something lets go, put N equal to nought and bring in energy. And stand well back from fast rings." } ] },
    ],
  });
})();
