// Classical Mechanics, topic 3 — Swinging together, spinning alone. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: the first body gold, the second blue, "together" lime, "opposite" and every push rose, turning violet.
(function () {
  const PI = Math.PI, TR = 'rgba(0,0,0,0)', n4 = v => (+v.toFixed(4)).toString();
  const upTo = (T, a) => `((${a || 't'}+${T}-abs(${a || 't'}-${T}))/2)`;
  const ln = (x1, y1, x2, y2, col, w, at, more) => Object.assign({ t: 'line', x1, y1, x2, y2, col, w, at, dur: 0.05 }, more || {});
  // a spring between two places that may move (across, or down with v)
  const coil = (a, b, y, col, at, o = {}) => { const n = o.n || 12, s = o.s || 12, P = k => { const e = `(${a})+((${b})-(${a}))*${n4(k / n)}`, q = y + (k === 0 || k === n ? 0 : k % 2 ? s : -s); return o.v ? [q, e] : [e, q]; }; return Array.from({ length: n }, (_, i) => { const p = P(i), q = P(i + 1); return Object.assign(ln(p[0], p[1], q[0], q[1], col, o.w || 2.6, at), o.step != null ? { step: o.step } : {}); }); };
  const wave = (f, T, X, Y, N = 240) => Array.from({ length: N + 1 }, (_, i) => { const t = T * i / N; return [X(t), Y(f(t))]; });
  const BOX = 'M-34 -28L34 -28L34 28L-34 28Z';
  const box = (x, y, col, at, s) => ({ t: 'art', x, y, s: s || 1, paths: [{ d: BOX, fill: col, col }], at, dur: 0.3 });

  // two pendulums on one string: together 2.4 rad/s, opposite 2.7 rad/s
  const TH1 = '(0.5*cos(0.15*t)*cos(2.55*t))', TH2 = '(0.5*sin(0.15*t)*sin(2.55*t))';
  const pend = (x, th, col, at, o) => [ln(x, 158, `${x}+215*sin${th}`, `158+215*cos${th}`, 'ink', 4, at, o), Object.assign({ t: 'circle', x: `${x}+215*sin${th}`, y: `158+215*cos${th}`, r: 21, fill: col, col, at, dur: 0.05 }, o || {})];

  // from the ground and from the roundabout (R = 150 px, turning at 0.12 rad/s, the ball thrown at 50 px/s)
  const U = upTo(5.31, '(t-6.6*floor(t/6.6))'), C = `cos(0.12*${U})`, S = `sin(0.12*${U})`, GX = `(18*${U})`, GY = `(50*${U}-150)`;
  const bent = Array.from({ length: 41 }, (_, i) => { const t = 5.31 * i / 40, x = 18 * t, y = 50 * t - 150, c = Math.cos(0.12 * t), s = Math.sin(0.12 * t); return [715 + x * c + y * s, 315 - (y * c - x * s)]; });

  // a T-shaped handle in space, worked out from Euler's equations with moments 1, 2, 3 (Runge–Kutta), then written as a cosine series in t
  const T0 = 24, TT = (() => {
    const W = 2.6, I = [1, 2, 3], h = 0.002, N = Math.round(T0 / h), f = ([a, b, c, ...R]) => { const w = [a, b, c], d = [(I[1] - I[2]) / I[0] * b * c, (I[2] - I[0]) / I[1] * c * a, (I[0] - I[1]) / I[2] * a * b]; for (let r = 0; r < 3; r++) { const q = R.slice(3 * r, 3 * r + 3); d.push(q[1] * w[2] - q[2] * w[1], q[2] * w[0] - q[0] * w[2], q[0] * w[1] - q[1] * w[0]); } return d; };
    const ad = (a, b, m) => a.map((v, i) => v + b[i] * m); let s = [0.00024 * W, W, 0, 0, 1, 0, 1, 0, 0, 0, 0, -1]; const P = [s];   // rows: world x, y, z of the body's axes 1, 2, 3
    for (let i = 0; i < N; i++) { const a = f(s), b = f(ad(s, a, h / 2)), c = f(ad(s, b, h / 2)), d = f(ad(s, c, h)); s = s.map((v, j) => v + h / 6 * (a[j] + 2 * b[j] + 2 * c[j] + d[j])); P.push(s); }
    const see = (q, j) => { const X = q[3 + j], Y = q[6 + j], Z = q[9 + j]; return [X * Math.cos(0.45) + Z * Math.sin(0.45), Y * Math.cos(0.3) - (Z * Math.cos(0.45) - X * Math.sin(0.45)) * Math.sin(0.3)]; };
    const ser = g => { let o = ''; for (let k = 0; k <= 84; k++) { let u = 0; for (let i = 0; i <= N; i += 4) u += g(P[i]) * Math.cos(PI * k * i / N) * (i === 0 || i === N ? 0.5 : 1); u *= (k ? 2 : 1) * 4 / N; if (Math.abs(u) > 2e-3) o += `${u < 0 ? '-' : '+'}${n4(Math.abs(u))}*cos(${n4(PI * k / T0)}*t)`; } return `(${o.replace(/^\+/, '')})`; };
    return { P, N, bx: ser(q => see(q, 0)[0]), by: ser(q => see(q, 0)[1]), sx: ser(q => see(q, 1)[0]), sy: ser(q => see(q, 1)[1]), dir: ser(q => q[4]), dirPts: P.filter((_, i) => i % 40 === 0).map((q, i) => [i * 40 * h, q[4]]) };
  })();

  // a tennis racket about its centre of mass: u across, v up
  const HEAD = Array.from({ length: 17 }, (_, i) => { const a = -PI / 2 + i / 16 * 2 * PI; return [44 * Math.cos(a), 74 + 58 * Math.sin(a)]; });
  const RK = HEAD.slice(1).map((p, i) => [HEAD[i], p]).concat([[[0, 16], [0, -98]], [[-20, 26], [-20, 122]], [[20, 26], [20, 122]], [[-42, 58], [42, 58]], [[-42, 92], [42, 92]]]);
  const racket = (cx, cy, how, col, at) => RK.map(([a, b], i) => { const w = 1.6, q = ([u, v]) => how === 1 ? [`${cx}+${n4(u)}*cos(${w}*t)`, cy - v] : how === 2 ? [cx + u, `${cy}-(${n4(v)})*cos(${w}*t)`] : [`${cx}+(${n4(u)})*cos(${w}*t)-(${n4(v)})*sin(${w}*t)`, `${cy}-(${n4(v)})*cos(${w}*t)-(${n4(u)})*sin(${w}*t)`], A = q(a), B = q(b); return ln(A[0], A[1], B[0], B[1], col, i === 16 ? 9 : i > 16 ? 1.6 : 4, at); });

  // four rows of waves: the two modes, their sum and their difference (1.00 Hz and 1.10 Hz)
  const WX = t => 250 + 62 * t, row = (f, y, col, at, dur) => ({ t: 'path', pts: wave(f, 10, WX, v => y - 34 * v, 400), col, w: 2.6, at, dur: dur || 2 });
  const c1 = t => Math.cos(2 * PI * t), c2 = t => Math.cos(2.2 * PI * t), SW = `(0.62*${upTo(16)})`;

  BVL.add('cm-t3', {
    title: 'Swinging together, spinning alone',
    intro: 'Pendulums that swap their motion, a glass that breaks at one note, a ball that bends on a roundabout and a racket that flips by itself. Each one is a muddle until you look from the right place, and then it is two or three simple motions.',
    chapters: [
      { t: 'The pendulum nobody touched', sub: 'A puzzle with two strings', s: [
        { k: 'draw', h: 'Where does the motion go?',
          n: "Two equal pendulums hang from one string. Pull the left one aside, let go, and leave the other alone. The left one slowly tires. Its neighbour, which nobody touched, starts to swing. And now the left one stands still, and the right one has everything. Then it all comes back. So where did the motion go, and how did it find its way home?",
          items: [
            { t: 'path', pts: [[90, 120], [330, 158], [630, 158], [870, 120]], col: 'dim', w: 4, at: 0 }, { t: 'circle', x: 90, y: 120, r: 7, fill: 'ink', col: 'ink', at: 0 }, { t: 'circle', x: 870, y: 120, r: 7, fill: 'ink', col: 'ink', at: 0 },
            ...pend(330, '(0)', 'gold', 0, { until: 1 }), ...pend(330, '(0.5)', 'gold', 1, { until: 1.55 }), ...pend(630, '(0)', 'blue', 0, { until: 1.55 }),
            ...pend(330, TH1, 'gold', 1.55), ...pend(630, TH2, 'blue', 1.55),
            { t: 'text', x: 480, y: 452, s: 'energy', al: 'c', px: 21, col: 'dim', at: 1.55 },
            ln(230, 490, '230+200*cos(0.15*t)^2', 490, 'gold', 20, 1.55), ln(530, 490, '530.5+200*sin(0.15*t)^2', 490, 'blue', 20, 1.55),
            { t: 'rect', x: 220, y: 478, w: 220, h: 24, col: 'dim', lw: 1.4, at: 1.55 }, { t: 'rect', x: 520, y: 478, w: 220, h: 24, col: 'dim', lw: 1.4, at: 1.55 } ] },
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Say how a push makes an oscillator answer, and why a glass breaks', 'Split coupled motion into normal modes', 'Work in a turning frame, with Coriolis', 'Say which spins are safe, and why a racket flips'],
          n: "The trick is to look at the right thing. Then a muddle falls apart into simple pieces. We'll use it on springs, on a turning Earth, and on a racket that flips by itself. But first, one oscillator alone." },
      ] },

      { t: 'One oscillator', sub: 'Friction and a push', s: [
        { k: 'draw', h: 'Left alone, it fades',
          n: 'One mass on one spring. The spring pulls it back, and a little friction drags on it. So each swing is smaller than the last. The dashed curve is the size of the swing. It falls like e to the minus gamma t over two. Mind that two. Energy goes with the square, so it falls like e to the minus gamma t.',
          items: [
            { t: 'line', x1: 90, y1: 118, x2: 210, y2: 118, col: 'ink', w: 5, at: 0 }, ...coil('118', "(292-110*exp(-0.11*t)*cos(1.7*t))", 150, 'lime', 0, { v: 1 }), box(150, '320-110*exp(-0.11*t)*cos(1.7*t)', 'gold', 0),
            { t: 'graph', x: 290, y: 200, w: 600, h: 240, xr: [0, 24], yr: [-1.1, 1.1], fns: [{ f: 'exp(-0.11*x)*cos(1.7*x)', col: 'gold' }], at: 0 },
            { t: 'mover', x: `290+25*${upTo(24)}`, y: '320-109*exp(-0.11*t)*cos(1.7*t)', r: 8, col: 'gold2', at: 0 },
            { t: 'text', x: 890, y: 345, s: 'time', al: 'r', px: 20, col: 'dim', at: 0 }, { t: 'text', x: 304, y: 180, s: '$x$', px: 22, col: 'dim', at: 0 },
            { t: 'text', x: 590, y: 135, s: '$\\ddot x+\\gamma\\,\\dot x+\\omega_0^2\\,x = 0$', al: 'c', px: 25, at: 1 },
            { t: 'path', pts: wave(t => Math.exp(-0.11 * t), 24, t => 290 + 25 * t, v => 320 - 109 * v), col: 'rose', w: 2.4, dash: [8, 7], at: 3 }, { t: 'path', pts: wave(t => -Math.exp(-0.11 * t), 24, t => 290 + 25 * t, v => 320 - 109 * v), col: 'rose', w: 2.4, dash: [8, 7], at: 3 },
            { t: 'text', x: 640, y: 225, s: 'swing: $e^{-\\gamma t/2}$', px: 24, col: 'rose', at: 4 }, { t: 'text', x: 640, y: 440, s: 'energy: $e^{-\\gamma t}$', px: 24, col: 'gold', at: 6 } ] },
        { k: 'draw', h: 'Now push it, at three speeds',
          n: "Now a hand moves the top up and down, always by the same small amount. Go slowly, and the mass just follows. Shake it fast, and the mass can't keep up. It hardly moves. But push at its own pace, and every push comes at the right moment. The swing grows until friction eats as much as you put in. Plot its size against your speed, and you get a peak.",
          items: [
            ...[[100, 0.84, 13.7, 0.07, 'blue', 1], [255, 2.4, 72, PI / 2, 'rose', 4], [410, 6, 2.3, 3.06, 'lime', 2]].flatMap(([x, w, A, d, col, at]) => { const H = `(165+12*sin(${w}*t))`, M = `(345+${A}*sin(${w}*t-${n4(d)}))`; return [ln(x - 38, H, x + 38, H, 'ink', 7, at), ...coil(H, `(${M}-22)`, x, 'dim', at, { v: 1, n: 10, s: 11 }), { t: 'art', x, y: M, s: 0.8, paths: [{ d: BOX, fill: col, col }], at, dur: 0.3 }]; }),
            { t: 'text', x: 255, y: 128, s: 'the hand: $\\pm$ the same each time', al: 'c', px: 20, col: 'dim', at: 0 },
            { t: 'text', x: 100, y: 475, s: 'slow', al: 'c', px: 22, col: 'blue', at: 1 }, { t: 'text', x: 410, y: 475, s: 'fast', al: 'c', px: 22, col: 'lime', at: 2 }, { t: 'text', x: 255, y: 475, s: 'its own pace', al: 'c', px: 22, col: 'rose', at: 4 },
            { t: 'graph', x: 560, y: 150, w: 330, h: 310, xr: [0, 2.8], yr: [0, 6.6], xt: [[1, 'ω₀']], yt: [1, 6], fns: [{ f: '1/sqrt((1-x^2)^2+x^2/36)', col: 'gold' }], at: 6, pts: [{ x: 0.35, y: 1.14, col: 'blue' }, { x: 1, y: 6, col: 'rose' }, { x: 2.5, y: 0.19, col: 'lime' }] },
            { t: 'text', x: 890, y: 495, s: 'speed of the push, $\\omega$', al: 'r', px: 20, col: 'dim', at: 6 }, { t: 'text', x: 580, y: 128, s: 'size of the swing', px: 20, col: 'dim', at: 6 } ] },
        { k: 'eq', h: 'How high is the peak?',
          lines: ['\\ddot x+\\gamma\\,\\dot x+\\omega_0^2\\,x = \\frac{F_0}{m}\\cos\\omega t', 'A(\\omega) = \\frac{F_0/m}{\\sqrt{(\\omega_0^2-\\omega^2)^2+\\gamma^2\\omega^2}}', '\\frac{A(\\omega_0)}{A(0)} = \\frac{F_0/(m\\gamma\\omega_0)}{F_0/(m\\omega_0^2)} = \\frac{\\omega_0}{\\gamma} = Q'], box: 2, at: [0, 1, 3],
          note: 'Width of the peak (full width at half the energy): about $\\gamma$.',
          n: 'Put the push on the right. In the end the mass moves with the frequency of the push, and with this size. At resonance the first bracket is zero, and only friction is left below. Compare that with a steady force of the same strength. The ratio is omega nought over gamma: Q, the quality.' },
        { k: 'calc', h: 'Singing at a wine glass', q: 'A glass rings at $440\\,$Hz. The ring fades to $\\tfrac1e$ of its size in $0.80\\,$s. Find $\\gamma$ and $Q$. How close must a singer be to the right note?',
          qn: 'A glass rings at four hundred and forty hertz. The ring fades to one over e of its size in zero point eight seconds. Find gamma and Q. And how close must a singer be to the right note?',
          fig: [
            { t: 'art', x: 750, y: 300, paths: [{ d: 'M-82 -140C-82 -20 -40 20 0 24C40 20 82 -20 82 -140', col: 'blue', w: 4 }, { d: 'M0 24L0 142M-58 148C-30 140 30 140 58 148', col: 'blue', w: 4 }] },
            { t: 'line', x1: '668-7*sin(5*t)', y1: 160, x2: '832+7*sin(5*t)', y2: 160, col: 'gold', w: 3, dur: 0.1, at: 0 }, { t: 'line', x1: '668-7*sin(5*t)', y1: 148, x2: '668-7*sin(5*t)', y2: 172, col: 'gold', w: 4, dur: 0.1, at: 0 }, { t: 'line', x1: '832+7*sin(5*t)', y1: 148, x2: '832+7*sin(5*t)', y2: 172, col: 'gold', w: 4, dur: 0.1, at: 0 },
            { t: 'text', x: 750, y: 120, s: 'the rim swings in and out', al: 'c', px: 19, col: 'gold' }, { t: 'text', x: 750, y: 480, s: '$440\\,$Hz', al: 'c', px: 22, col: 'blue' } ],
          steps: [
            { s: '$\\dfrac\\gamma2\\,(0.80) = 1$, so $\\gamma = 2.5\\,\\text{s}^{-1}$', why: 'the swing falls like $e^{-\\gamma t/2}$', n: 'The size reaches one over e when gamma t over two is one. So gamma is two point five.' },
            { s: '$Q = \\dfrac{2\\pi(440)}{2.5} = 1100$', why: 'in tune, the swing is $1100$ times that of a steady push', n: 'Q is two pi times four hundred and forty, over gamma: about eleven hundred. So in tune, the swing is eleven hundred times that of a steady push.' },
            { s: 'Width: $\\dfrac{\\gamma}{2\\pi} = 0.40\\,$Hz', why: 'turn $\\gamma$ from rad/s into hertz', n: 'The peak is gamma wide, over two pi: zero point four hertz. So stay within a fifth of a hertz.' } ] },
        { k: 'q', q: 'In 2000 a new footbridge in London began to sway sideways under the crowd. People take about $2$ steps a second. How often does a walker repeat the same sideways push?',
          qn: 'In the year 2000, a new footbridge in London began to sway sideways under the crowd. People take about two steps a second. How often does a walker repeat the same sideways push?',
          o: ['$4\\,$times a second', '$2\\,$times a second', 'Once a second', 'Never: they cancel'], c: 2, a: 'Once a second: $1\\,$Hz, and the bridge had a mode just there',
          fig: [ ...Array.from({ length: 6 }, (_, i) => ({ t: 'text', x: 600 + 56 * i, y: 200, s: i % 2 ? 'R' : 'L', al: 'c', px: 24, col: i % 2 ? 'gold' : 'lime' })), ...Array.from({ length: 6 }, (_, i) => ({ t: 'arrow', x1: 600 + 56 * i, y1: i % 2 ? 235 : 285, x2: 600 + 56 * i, y2: i % 2 ? 285 : 235, col: 'rose', w: 4 })), { t: 'text', x: 740, y: 320, s: 'sideways push', al: 'c', px: 20, col: 'rose' },
            ...[375, 445].map(y => ln(575, `${y}+12*sin(3.14159*t)`, 905, `${y}+12*sin(3.14159*t)`, 'blue', 5, 0)), ...Array.from({ length: 6 }, (_, i) => ({ t: 'circle', x: 600 + 56 * i, y: `${410 + (i % 3 - 1) * 14}+12*sin(3.14159*t)`, r: 9, fill: 'gold', col: 'gold', dur: 0.05, at: 0 })), { t: 'text', x: 740, y: 490, s: 'the bridge from above', al: 'c', px: 19, col: 'dim' } ],
          w: ['Left foot pushes one way, right foot the other: the same push comes back after two steps', '$2\\,$Hz is right for the downward push', 'People fell into step with the sway and fed it. The cure: dampers, so more $\\gamma$ and a lower $Q$'],
          an: 'Once a second. The left foot pushes one way and the right foot the other, so the same push returns every two steps. And the bridge had a mode just there. People stepped in time with the sway, and fed it. Twice a second is the push downwards. The cure was dampers: more gamma.' },
      ] },

      { t: 'Two that talk', sub: 'Add them, then subtract them', s: [
        { k: 'draw', h: 'Every force is a stretched spring',
          n: 'Now two equal masses, each on its own spring, with one more spring between them. Move the first one to the right. Its own spring pulls it back, with k x one. The middle one is squeezed, and pushes on both. So each equation contains the other mass, and that is the whole difficulty.',
          items: [
            { t: 'line', x1: 70, y1: 150, x2: 70, y2: 310, col: 'ink', w: 6, at: 0 }, { t: 'line', x1: 890, y1: 150, x2: 890, y2: 310, col: 'ink', w: 6, at: 0 },
            ...['0', `(70*(1-exp(-2.5*t)))`].flatMap((d, j) => { const o = j ? 1 : 0, off = j ? {} : { until: 1 }, X = `(310+${d})`, L = [...coil('73', `(${X}-34)`, 240, 'lime', j ? 1 : 0.3), ...coil(`(${X}+34)`, '616', 240, 'rose', j ? 1 : 0.6), box(X, 240, 'gold', o)]; return L.map(i => Object.assign({}, i, off)); }),
            ...coil('684', '887', 240, 'lime', 0.3), box(650, 240, 'blue', 0),
            { t: 'text', x: 180, y: 195, s: '$k$', al: 'c', px: 24, col: 'lime', at: 0.3 }, { t: 'text', x: 785, y: 195, s: '$k$', al: 'c', px: 24, col: 'lime', at: 0.3 }, { t: 'text', x: 500, y: 195, s: "$k'$", al: 'c', px: 24, col: 'rose', at: 0.6 },
            { t: 'arrow', x1: 310, y1: 320, x2: 380, y2: 320, col: 'gold', at: 0.8 }, { t: 'text', x: 395, y: 320, s: '$x_1$', px: 23, col: 'gold', at: 0.8 }, { t: 'line', x1: 310, y1: 285, x2: 310, y2: 335, col: 'dim', w: 1.6, dash: [5, 5], at: 0.8 },
            { t: 'arrow', x1: 650, y1: 320, x2: 720, y2: 320, col: 'blue', at: 0.9 }, { t: 'text', x: 735, y: 320, s: '$x_2$', px: 23, col: 'blue', at: 0.9 }, { t: 'line', x1: 650, y1: 285, x2: 650, y2: 335, col: 'dim', w: 1.6, dash: [5, 5], at: 0.9 },
            { t: 'arrow', x1: 375, y1: 145, x2: 290, y2: 145, col: 'lime', w: 4, at: 2 }, { t: 'text', x: 278, y: 145, s: '$k\\,x_1$', al: 'r', px: 22, col: 'lime', at: 2 },
            { t: 'arrow', x1: 440, y1: 290, x2: 400, y2: 290, col: 'rose', w: 4, at: 3 }, { t: 'arrow', x1: 560, y1: 290, x2: 600, y2: 290, col: 'rose', w: 4, at: 3 },
            { t: 'text', x: 480, y: 400, s: "$m\\ddot x_1 = -k\\,x_1-k'(x_1-x_2)$", al: 'c', px: 27, col: 'gold', at: 4 }, { t: 'text', x: 480, y: 455, s: "$m\\ddot x_2 = -k\\,x_2-k'(x_2-x_1)$", al: 'c', px: 27, col: 'blue', at: 4.3 } ] },
        { k: 'eq', h: 'Add them. Subtract them.',
          lines: ['s = x_1+x_2, \\qquad d = x_1-x_2', 'm\\,\\ddot s = -k\\,s \\;\\Rightarrow\\; \\omega_s = \\sqrt{\\frac km}', "m\\,\\ddot d = -(k+2k')\\,d \\;\\Rightarrow\\; \\omega_d = \\sqrt{\\frac{k+2k'}m}"], box: 2, at: [1, 2, 3],
          note: 'Unequal masses or more of them: $\\det(K-\\omega^2M) = 0$ finds the modes.',
          n: "So don't ask for x one and x two. Ask for their sum and their difference. Add the equations, and the middle spring cancels: one ordinary oscillator. Subtract, and the middle spring counts twice: another one, faster. Two separate problems, and you can already solve both." },
        { k: 'draw', h: 'The two modes',
          n: 'Here they are. In the first, both swing together. The middle spring never changes its length, so it might as well be asleep. In the second, they swing against each other. The middle spring is squeezed from both ends, so it counts twice, and everything goes quicker. Each one is a normal mode: every part keeps the same beat. And every motion is a mixture of them.',
          items: [
            ...[[215, '45*sin(1.5*t)', '45*sin(1.5*t)', 1, 'lime', 'dim'], [405, '45*sin(2.12*t)', '(-45)*sin(2.12*t)', 3, 'rose', 'rose']].flatMap(([y, a, b, at, c, mid]) => [ln(50, y - 60, 50, y + 60, 'ink', 6, at), ln(690, y - 60, 690, y + 60, 'ink', 6, at), ...coil('53', `(226+${a})`, y, 'lime', at), ...coil(`(294+${a})`, `(446+${b})`, y, mid, at), ...coil(`(514+${b})`, '687', y, 'lime', at), box(`260+${a}`, y, 'gold', at), box(`480+${b}`, y, 'blue', at)]),
            { t: 'text', x: 720, y: 172, s: 'together', px: 24, col: 'lime', at: 1 }, { t: 'text', x: 720, y: 236, s: '$\\omega_s^2 = \\dfrac km$', px: 23, col: 'lime', at: 1.5 }, { t: 'text', x: 370, y: 295, s: 'middle spring: asleep', al: 'c', px: 20, col: 'dim', at: 2 },
            { t: 'text', x: 720, y: 352, s: 'opposite', px: 24, col: 'rose', at: 3 }, { t: 'text', x: 720, y: 418, s: "$\\omega_d^2 = \\dfrac{k+2k'}m$", px: 23, col: 'rose', at: 4 }, { t: 'text', x: 370, y: 488, s: 'middle spring: counts twice', al: 'c', px: 20, col: 'rose', at: 4 }, { t: 'text', x: 720, y: 498, s: 'normal modes', px: 24, col: 'gold', at: 5 } ] },
        { k: 'draw', h: 'The puzzle, solved',
          n: "Back to the pendulums. Pulling only one aside starts both modes, equally strong. Here is the swing together, and the opposite one, slightly faster. The left pendulum is their sum. At first they agree. Later they're out of step, and cancel: it stands still. The right one is their difference, so just there it swings the most. Nothing travelled. Two steady swings drifted apart, and met again.",
          items: [
            row(t => 0.9 * c1(t), 148, 'lime', 2), row(t => 0.9 * c2(t), 228, 'rose', 2.5), { t: 'text', x: 232, y: 148, s: 'together', al: 'r', px: 21, col: 'lime', at: 2 }, { t: 'text', x: 232, y: 228, s: 'opposite', al: 'r', px: 21, col: 'rose', at: 2.5 },
            row(t => (c1(t) + c2(t)) / 1.5, 335, 'gold', 3, 3), { t: 'text', x: 232, y: 335, s: 'left: sum', al: 'r', px: 21, col: 'gold', at: 3 }, row(t => (c1(t) - c2(t)) / 1.5, 440, 'blue', 6, 3), { t: 'text', x: 232, y: 440, s: 'right: difference', al: 'r', px: 21, col: 'blue', at: 6 },
            { t: 'line', x1: 250, y1: 500, x2: 880, y2: 500, col: 'dim', w: 2, at: 2 }, ...[0, 5, 10].flatMap(v => [{ t: 'line', x1: WX(v), y1: 494, x2: WX(v), y2: 506, col: 'dim', w: 2, at: 2 }, { t: 'text', x: WX(v), y: 522, s: v + ' s', al: 'c', px: 19, col: 'dim', at: 2 }]),
            ln(`250+62*${SW}`, 112, `250+62*${SW}`, 500, 'gold2', 2, 4, { dash: [6, 6] }), { t: 'mover', x: `250+62*${SW}`, y: `335-22.67*(cos(6.28319*${SW})+cos(6.91150*${SW}))`, r: 8, col: 'gold2', at: 4 },
            { t: 'rect', x: 522, y: 290, w: 76, h: 90, col: 'gold2', lw: 2, at: 5 }, { t: 'text', x: 612, y: 283, s: 'they cancel', px: 20, col: 'gold2', at: 5 } ] },
        { k: 'calc', h: 'When does the first one stop?', q: "Two carts of $0.50\\,$kg, outer springs $k = 8.0\\,$N/m, middle spring $k' = 1.0\\,$N/m. Only the first is pulled aside. When has all the motion gone to the second?",
          qn: 'Two carts of half a kilogram. The outer springs have k equal to eight newtons per metre, and the middle one has one. Only the first is pulled aside. When has all the motion gone to the second?',
          fig: [ ln(575, 250, 575, 350, 'ink', 5), ln(935, 250, 935, 350, 'ink', 5),
            ...coil('578', '(657+26*cos(0.236*t)*cos(4.236*t))', 300, 'lime', 0, { n: 8, s: 9 }), ...coil('(703+26*cos(0.236*t)*cos(4.236*t))', '(807+26*sin(0.236*t)*sin(4.236*t))', 300, 'rose', 0, { n: 8, s: 9 }), ...coil('(853+26*sin(0.236*t)*sin(4.236*t))', '932', 300, 'lime', 0, { n: 8, s: 9 }),
            box('680+26*cos(0.236*t)*cos(4.236*t)', 300, 'gold', 0, 0.68), box('830+26*sin(0.236*t)*sin(4.236*t)', 300, 'blue', 0, 0.68), { t: 'text', x: 680, y: 370, s: '$0.50\\,$kg', al: 'c', px: 20, col: 'gold' }, { t: 'text', x: 830, y: 370, s: '$0.50\\,$kg', al: 'c', px: 20, col: 'blue' }, { t: 'text', x: 612, y: 232, s: '$8$', al: 'c', px: 21, col: 'lime' }, { t: 'text', x: 755, y: 232, s: '$1$', al: 'c', px: 21, col: 'rose' }, { t: 'text', x: 895, y: 232, s: '$8$', al: 'c', px: 21, col: 'lime' } ],
          steps: [
            { s: '$\\omega_s = \\sqrt{\\dfrac{8.0}{0.50}} = 4.00\\,$rad/s', why: 'together: the middle spring sleeps', n: 'Together: eight over a half is sixteen, so omega s is four.' },
            { s: '$\\omega_d = \\sqrt{\\dfrac{8.0+2(1.0)}{0.50}} = 4.47\\,$rad/s', why: 'opposite: the middle one counts twice', n: 'Opposite: eight plus twice one is ten. Over a half, twenty. Omega d is four point four seven.' },
            { s: '$x_1 = a\\,\\cos\\!\\left(\\dfrac{\\omega_d-\\omega_s}2\\,t\\right)\\cos\\!\\left(\\dfrac{\\omega_s+\\omega_d}2\\,t\\right)$', why: 'equal shares of both modes, added', n: 'Add equal shares of both, and two cosines become a product. The first factor is slow: it is the size of the swing.' },
            { s: '$\\dfrac{0.472}2\\,t = \\dfrac\\pi2$, so $t = 6.7\\,$s', why: 'the slow factor is zero', n: 'The first cart stands still when the slow factor is zero. So t is pi over zero point four seven two: six point seven seconds. A weak spring, and yet it moves everything across.' } ] },
        { k: 'q', q: "In the two-cart system you swap the middle spring for a stiffer one. Which mode frequencies change?",
          o: ['Both go up', 'Only the "together" mode goes up', 'Only the "opposite" mode goes up', 'Neither: the walls decide'], c: 2, a: 'Only the opposite mode goes up',
          w: ["$\\omega_s^2 = \\dfrac km$: no $k'$ in it, because the middle spring keeps its length", "$\\omega_d^2 = \\dfrac{k+2k'}m$ goes up", 'So the gap grows, and the carts swap their motion sooner'],
          an: 'Only the opposite one. When both move together, the middle spring keeps its length, so its stiffness does not matter. The opposite mode gets faster. So the gap grows, and the motion goes across sooner.' },
        { k: 'draw', h: 'Carbon dioxide, as three balls',
          n: 'Carbon dioxide is three atoms in a line. In one mode the oxygens move apart, and the carbon rests. In the other, both oxygens go one way, and the lighter carbon goes further the other way. That one is quicker, by a factor of one point nine in this model, and one point eight in the real gas. And here the charges shift to and fro. So this one catches infrared light, and warms the Earth.',
          items: [
            ...[[215, '34*sin(1.5*t)', '(-34)*sin(1.5*t)', '0*t', 1, 'lime'], [405, '20*sin(2.87*t)', '20*sin(2.87*t)', '(-53.3)*sin(2.87*t)', 2, 'rose']].flatMap(([y, a, b, c, at]) => [...coil(`(160+${a}+36)`, `(360+${c}-30)`, y, 'dim', at), ...coil(`(360+${c}+30)`, `(560+${b}-36)`, y, 'dim', at), { t: 'circle', x: `160+${a}`, y, r: 36, fill: 'rose', col: 'rose', at, dur: 0.05 }, { t: 'circle', x: `560+${b}`, y, r: 36, fill: 'rose', col: 'rose', at, dur: 0.05 }, { t: 'circle', x: `360+${c}`, y, r: 30, fill: 'dim', col: 'ink', at, dur: 0.05 }]),
            { t: 'text', x: 160, y: 135, s: 'oxygen', al: 'c', px: 21, col: 'rose', at: 1 }, { t: 'text', x: 360, y: 135, s: 'carbon', al: 'c', px: 21, col: 'dim', at: 1 }, { t: 'text', x: 560, y: 135, s: 'oxygen', al: 'c', px: 21, col: 'rose', at: 1 },
            { t: 'text', x: 640, y: 215, s: '$\\omega_1^2 = \\dfrac km$', px: 25, col: 'lime', at: 1 }, { t: 'text', x: 640, y: 365, s: '$\\omega_2^2 = \\dfrac km\\left(1+\\dfrac{2m}M\\right)$', px: 21, col: 'rose', at: 2 },
            { t: 'text', x: 640, y: 436, s: 'model: $\\dfrac{\\omega_2}{\\omega_1} = 1.91$', px: 20, at: 3 }, { t: 'text', x: 640, y: 494, s: 'measured: $1.76$', px: 20, col: 'dim', at: 3.5 }, { t: 'text', x: 360, y: 490, s: 'charge moves: it catches infrared', al: 'c', px: 21, col: 'gold', at: 4 } ] },
      ] },

      { t: 'The turning chair', sub: 'Coriolis, and the floor under you', s: [
        { k: 'draw', h: 'One throw, seen twice',
          n: 'Now turn the place you look from. Two children on a roundabout, and one throws a ball straight at the other. From the ground, the ball flies straight. The friend is carried away, so it misses. Now sit on the roundabout. Both children are still, but the ball bends to the right. Nobody pushed it. You turned.',
          items: [
            ...[245, 715].map((x, i) => ({ t: 'circle', x, y: 315, r: 150, col: 'violet', w: 3, at: i ? 4 : 1 })), { t: 'text', x: 245, y: 497, s: 'from the ground', al: 'c', px: 22, col: 'dim', at: 2 }, { t: 'text', x: 715, y: 497, s: 'from the roundabout', al: 'c', px: 22, col: 'dim', at: 4 },
            ...[0, 1, 2].map(i => ln(`245+150*cos(0.12*${U}+${n4(0.5236 + i * 1.0472)})`, `315-150*sin(0.12*${U}+${n4(0.5236 + i * 1.0472)})`, `245-150*cos(0.12*${U}+${n4(0.5236 + i * 1.0472)})`, `315+150*sin(0.12*${U}+${n4(0.5236 + i * 1.0472)})`, 'rgba(201,180,255,.28)', 1.6, 2)),
            ...[0, 1, 2].map(i => { const a = 0.5236 + i * 1.0472; return ln(715 + 150 * Math.cos(a), 315 - 150 * Math.sin(a), 715 - 150 * Math.cos(a), 315 + 150 * Math.sin(a), 'rgba(201,180,255,.28)', 1.6, 4); }),
            { t: 'line', x1: 245, y1: 465, x2: 340.6, y2: 199.4, col: 'gold2', w: 2, dash: [6, 7], at: 2 }, { t: 'circle', x: `245+150*${S}`, y: `315+150*${C}`, r: 14, fill: 'lime', col: 'lime', at: 2, dur: 0.05 }, { t: 'circle', x: `245-150*${S}`, y: `315-150*${C}`, r: 14, fill: 'blue', col: 'blue', at: 2, dur: 0.05 }, { t: 'mover', x: `245+${GX}`, y: `315-${GY}`, r: 9, col: 'gold', at: 2 },
            { t: 'circle', x: 715, y: 465, r: 14, fill: 'lime', col: 'lime', at: 4 }, { t: 'circle', x: 715, y: 165, r: 14, fill: 'blue', col: 'blue', at: 4 }, { t: 'path', pts: bent, col: 'gold2', w: 2, dash: [6, 7], at: 5 }, { t: 'mover', x: `715+${GX}*${C}+${GY}*${S}`, y: `315-(${GY}*${C}-${GX}*${S})`, r: 9, col: 'gold', at: 4 },
            { t: 'text', x: 396, y: 196, s: '$\\omega$', px: 25, col: 'violet', at: 1 }, { t: 'path', pts: Array.from({ length: 21 }, (_, i) => { const a = 0.35 + i * 0.03; return [245 + 172 * Math.cos(a), 315 - 172 * Math.sin(a)]; }), col: 'violet', w: 3, at: 1 }, { t: 'arrow', x1: 352, y1: 180, x2: 343, y2: 173, col: 'violet', w: 3, at: 1.2 },
            { t: 'text', x: 715, y: 128, s: 'friend', al: 'c', px: 20, col: 'blue', at: 4 } ] },
        { k: 'eq', h: 'The price of turning with it',
          lines: ['\\left(\\frac{d\\mathbf A}{dt}\\right)_{\\text{rest}} = \\left(\\frac{d\\mathbf A}{dt}\\right)_{\\text{turning}}+\\boldsymbol\\omega\\times\\mathbf A', "m\\,\\mathbf a_{\\text{turning}} = \\mathbf F-2m\\,\\boldsymbol\\omega\\times\\mathbf v-m\\,\\boldsymbol\\omega\\times(\\boldsymbol\\omega\\times\\mathbf r)"], box: 1, at: [0, 1],
          note: 'Coriolis: $-2m\\,\\boldsymbol\\omega\\times\\mathbf v$, only if you move. Centrifugal: outwards, of size $m\\omega^2r$.',
          n: 'Seen from outside, a vector has its own change, plus the turning of the frame, omega cross A. Use that twice on the position, move the new terms to the side of the forces, and there they are. The Coriolis force only acts on things that move. The centrifugal force points outwards, always.' },
        { k: 'q', q: 'You stand still on the roundabout. In its own frame, which of the two extra forces acts on you?',
          qn: 'You stand still on the roundabout. In its own frame, which of the two extra forces acts on you?',
          o: ['Only Coriolis', 'Only centrifugal', 'Both', 'Neither: you are at rest'], c: 1, a: 'Only the centrifugal force',
          w: ['$\\mathbf v = 0$ in this frame, so $-2m\\,\\boldsymbol\\omega\\times\\mathbf v = 0$', 'The centrifugal force needs only a place, $r$, and not a speed', 'Your shoes push inwards to balance it. From the ground, that push is what keeps you on a circle'],
          an: 'Only the centrifugal one. In this frame your speed is zero, so there is no Coriolis force. The floor pushes your shoes inwards to balance it. From the ground, that same push simply keeps you on a circle. Both stories work. Never mix them.' },
        { k: 'draw', h: 'Seeing the Earth turn',
          n: 'You sit on a slow roundabout yourself. At latitude beta, only part of the turning points straight up: omega sine beta. That part spins the floor. So in 1851 Léon Foucault hung a long pendulum in Paris. Look down on it. The swing keeps its direction while the floor turns, so to you it wanders round, clockwise. In Paris, a full turn takes thirty two hours. In Kuala Lumpur, near the equator, eighteen days.',
          items: [
            { t: 'circle', x: 250, y: 320, r: 135, col: 'blue', w: 3, at: 0 }, { t: 'path', pts: Array.from({ length: 41 }, (_, i) => { const a = PI + i / 40 * PI; return [250 + 135 * Math.cos(a), 320 - 30 * Math.sin(a)]; }), col: 'dim', w: 1.8, at: 0 },
            { t: 'arrow', x1: 250, y1: 505, x2: 250, y2: 128, col: 'violet', w: 3, at: 0.5 }, { t: 'text', x: 264, y: 132, s: '$\\omega$', px: 25, col: 'violet', at: 0.5 },
            { t: 'line', x1: 250, y1: 320, x2: 339, y2: 218, col: 'dim', w: 1.8, dash: [5, 6], at: 1 }, { t: 'angle', x: 250, y: 320, r: 52, a0: 0, a1: 0.8526, col: 'gold', at: 1 }, { t: 'text', x: 311, y: 292, s: '$\\beta$', px: 23, col: 'gold', at: 1 }, { t: 'line', x1: 250, y1: 320, x2: 385, y2: 320, col: 'dim', w: 1.4, dash: [5, 6], at: 1 },
            { t: 'circle', x: 339, y: 218, r: 8, fill: 'gold', col: 'gold', at: 1 }, { t: 'arrow', x1: 339, y1: 218, x2: 405, y2: 142, col: 'rose', w: 4, at: 1.3 }, { t: 'text', x: 392, y: 120, s: '$\\omega\\sin\\beta$', px: 23, col: 'rose', at: 1.3 },
            { t: 'circle', x: 715, y: 262, r: 135, col: 'dim', w: 3, at: 4 }, ...Array.from({ length: 24 }, (_, i) => { const a = i * PI / 12; return { t: 'line', x1: 715 + 127 * Math.cos(a), y1: 262 - 127 * Math.sin(a), x2: 715 + 135 * Math.cos(a), y2: 262 - 135 * Math.sin(a), col: 'dim', w: 2, at: 4 }; }),
            { t: 'line', x1: 715, y1: 144, x2: 715, y2: 380, col: 'dim', w: 2, dash: [6, 7], at: 4 }, ln('715+118*sin(0.06*t)', '262-118*cos(0.06*t)', '715-118*sin(0.06*t)', '262+118*cos(0.06*t)', 'gold2', 2.4, 4), { t: 'mover', x: '715+118*sin(0.06*t)*cos(2*t)', y: '262-118*cos(0.06*t)*cos(2*t)', r: 13, col: 'gold', at: 4 },
            { t: 'text', x: 715, y: 420, s: 'the floor, seen from above', al: 'c', px: 21, col: 'dim', at: 4 }, { t: 'text', x: 690, y: 462, s: 'Paris: $23.93\\,\\text{h}\\,/\\sin48.85^\\circ = 31.8\\,$h', al: 'c', px: 20, col: 'gold', at: 6 }, { t: 'text', x: 690, y: 508, s: 'Kuala Lumpur, $3.1^\\circ$ N: $442\\,$h $= 18$ days', al: 'c', px: 20, col: 'lime', at: 7 } ] },
        { k: 'tip', warn: true, h: 'The sink does not know where it is', wrong: 'Water drains anticlockwise in the north because of Coriolis.',
          p: 'Water at $0.1\\,$m/s: $\\;2v\\omega\\sin\\beta \\le 2(0.1)(7.3\\times10^{-5}) \\approx 1.5\\times10^{-5}\\,$m/s$^2$, about a millionth of $g$. It wins only when it can work for hours: on winds and storms.',
          n: 'You will hear that water drains anticlockwise in the north. Work it out. At ten centimetres a second, the Coriolis pull is about a millionth of g. The way you pulled the plug beats that easily. But give it hours and hundreds of kilometres, and it turns whole storms.', strikeAt: 1 },
        { k: 'q', q: 'A stone is dropped from a high tower on the equator. Ignore the air. Where does it land?',
          o: ['Exactly below', 'A little to the east', 'A little to the west: the ground moves on', 'A little to the north'], c: 1, a: 'A little to the east ($2.2\\,$cm for $100\\,$m)',
          w: ['From outside: the top is further from the axis, so it moves east faster than the foot, and the stone keeps that speed', 'On the ground: down $\\times$ axis gives a Coriolis push to the east', '"West" forgets that the stone was already moving with the tower'],
          an: 'To the east. The top of the tower is further from the axis, so it moves faster than the foot, and the stone keeps that speed. From a hundred metres it gains about two centimetres. West forgets that the stone was moving too.' },
      ] },

      { t: 'Why a racket flips', sub: 'Three axes, and one of them is trouble', s: [
        { k: 'draw', h: 'Three ways to spin a racket',
          n: 'Last, something that spins with nothing touching it. Every body has three special axes. For a racket: along the handle. All of it lies close to that line, so this moment is the smallest. Across the face: the middle one. And straight through the face: the largest. Two of these spins are safe. Which one would you not trust?',
          items: [
            ...racket(170, 310, 1, 'lime', 2), { t: 'line', x1: 170, y1: 125, x2: 170, y2: 430, col: 'violet', w: 2, dash: [7, 7], at: 2 }, { t: 'text', x: 170, y: 462, s: 'along the handle', al: 'c', px: 21, col: 'lime', at: 2 }, { t: 'text', x: 170, y: 498, s: '$I_1$: smallest', al: 'c', px: 21, at: 3 },
            ...racket(480, 290, 2, 'rose', 4), { t: 'line', x1: 365, y1: 290, x2: 595, y2: 290, col: 'violet', w: 2, dash: [7, 7], at: 4 }, { t: 'text', x: 480, y: 462, s: 'across the face', al: 'c', px: 21, col: 'rose', at: 4 }, { t: 'text', x: 480, y: 498, s: '$I_2$: middle', al: 'c', px: 21, at: 4 },
            ...racket(790, 280, 3, 'blue', 5), { t: 'sym', x: 790, y: 280, s: 'out', r: 11, col: 'violet', at: 5 }, { t: 'text', x: 790, y: 462, s: 'straight through it', al: 'c', px: 21, col: 'blue', at: 5 }, { t: 'text', x: 790, y: 498, s: '$I_3$: largest', al: 'c', px: 21, at: 5 } ] },
        { k: 'draw', h: 'The wing nut in the space station',
          n: 'In 1985 the cosmonaut Vladimir Dzhanibekov watched a wing nut float off, spinning. Here is a handle of the same kind, worked out step by step. It spins about its stem, and for a while nothing happens. Then it turns right over, and spins on. The curve shows which way the stem points. Nothing pushed it. There is no torque at all. And a little later, it turns back again. So what is going on?',
          items: [
            ln('480', '245', `480+150*${TT.sx}`, `245-150*${TT.sy}`, 'gold', 15, 1.4), ln(`480-120*${TT.bx}`, `245+120*${TT.by}`, `480+120*${TT.bx}`, `245-120*${TT.by}`, 'blue', 15, 1.4), { t: 'circle', x: `480+150*${TT.sx}`, y: `245-150*${TT.sy}`, r: 15, fill: 'rose', col: 'rose', at: 1.4, dur: 0.05 }, { t: 'circle', x: `480+120*${TT.bx}`, y: `245-120*${TT.by}`, r: 12, fill: 'lime', col: 'lime', at: 1.4, dur: 0.05 },
            { t: 'path', pts: TT.dirPts.map(([t, v]) => [170 + 28 * t, 455 - 32 * v]), col: 'gold', w: 2.4, at: 1.4, dur: 2 }, { t: 'mover', x: `170+28*${upTo(T0)}`, y: `455-32*${TT.dir}`, r: 8, col: 'gold2', at: 1.4 }, { t: 'text', x: 155, y: 423, s: 'right', al: 'r', px: 20, col: 'dim', at: 1.4 }, { t: 'text', x: 155, y: 487, s: 'left', al: 'r', px: 20, col: 'dim', at: 1.4 }, { t: 'text', x: 842, y: 520, s: 'time', al: 'r', px: 19, col: 'dim', at: 1.4 },
            { t: 'text', x: 60, y: 130, s: 'moments $1 : 2 : 3$', px: 21, col: 'dim', at: 1.4 }, { t: 'text', x: 60, y: 166, s: 'spun about the middle one', px: 21, col: 'dim', at: 2 } ] },
        { k: 'eq', h: 'A wobble that feeds itself',
          lines: ['I_1\\dot\\omega_1 = (I_2-I_3)\\,\\omega_2\\omega_3, \\qquad I_3\\dot\\omega_3 = (I_1-I_2)\\,\\omega_1\\omega_2', '\\ddot\\omega_1 = \\frac{(I_2-I_3)(I_1-I_2)}{I_1I_3}\\,\\omega_2^2\\;\\omega_1 = \\lambda^2\\,\\omega_1', '(-)(-) = + \\;\\Rightarrow\\; \\omega_1\\text{ grows like }e^{\\lambda t}'], box: 2, at: [0, 2, 3],
          note: 'Seen from the spinning body, with no torque. About axis 1 or 3 one bracket changes sign: only a small wobble.',
          n: "Sit on the body, a turning frame again, and you get Euler's equations. Spin fast about the middle axis, with a tiny wobble about the other two. Put one equation into the other. Both brackets are negative, so the product is positive, and the wobble feeds itself. About the other two axes only one bracket is negative. That's a spring: it just trembles." },
        { k: 'calc', h: 'Can you throw a book without a flip?', q: 'A book, $24\\times16\\times3\\,$cm, tied shut, is thrown with $2.0$ turns a second about its middle axis. It starts with a wobble of only $1^\\circ$. It is in the air for $1.0\\,$s. Does it flip?',
          qn: 'A book, twenty four by sixteen by three centimetres, tied shut, is thrown with two turns a second about its middle axis. It starts with a wobble of just one degree, and it is in the air for one second. Does it flip?',
          fig: [ { t: 'path', pts: [[630, 200], [790, 200], [790, 440], [630, 440]], close: 1, col: 'gold', fill: 'rgba(232,189,98,.14)', w: 3 }, { t: 'path', pts: [[630, 200], [652, 182], [812, 182], [790, 200]], col: 'gold', w: 2.4 }, { t: 'path', pts: [[812, 182], [812, 422], [790, 440]], col: 'gold', w: 2.4 },
            { t: 'line', x1: 575, y1: 320, x2: 860, y2: 320, col: 'rose', w: 2.6, dash: [7, 7], step: 0 }, { t: 'text', x: 870, y: 320, s: 'middle', px: 20, col: 'rose', step: 0 }, { t: 'line', x1: 710, y1: 140, x2: 710, y2: 485, col: 'lime', w: 2, dash: [7, 7], step: 0 }, { t: 'text', x: 722, y: 142, s: 'smallest', px: 20, col: 'lime', step: 0 },
            { t: 'text', x: 617, y: 255, s: '$24$', al: 'r', px: 21 }, { t: 'text', x: 755, y: 463, s: '$16$', al: 'c', px: 21 }, { t: 'text', x: 820, y: 440, s: '$3$', px: 21 } ],
          steps: [
            { s: '$I \\propto$ sum of the squares of the other two sides: $\\;16^2+3^2 = 265$, $\\;24^2+3^2 = 585$, $\\;24^2+16^2 = 832$', why: 'a solid block: $I = \\tfrac{m}{12}(b^2+c^2)$', n: 'For a solid block, each moment goes with the sum of the squares of the other two sides. That gives these three numbers. The mass will cancel.' },
            { s: '$\\lambda = \\omega_2\\sqrt{\\dfrac{(832-585)(585-265)}{(265)(832)}} = 0.60\\,\\omega_2$', why: 'the shape alone gives the number', n: 'Put them into lambda. The root is zero point six. That number depends only on the shape.' },
            { s: '$\\omega_2 = 2\\pi(2.0) = 12.6\\,$rad/s, so $\\lambda = 7.5\\,\\text{s}^{-1}$', why: 'two turns a second', n: 'Two turns a second is twelve point six radians. So lambda is seven point five per second.' },
            { s: '$1^\\circ \\to 1\\,$rad: $\\;t = \\dfrac{\\ln 57}{7.5} = 0.54\\,$s. It flips', why: 'a radian of wobble is about $57$ times larger', n: 'To become a real tumble, a radian, one degree must grow fifty seven times. The log of that, over lambda, is about half a second. You have a whole one. So yes, it flips. And a steadier hand buys you little: the time grows only with a logarithm.' } ] },
        { k: 'q', q: 'You throw each of these up, spinning freely. Which one may suddenly flip?',
          o: ['A wheel, about its axle', 'A pencil, about its length', 'A phone, top over bottom, about the line across its screen', 'A ball'], c: 2, a: 'The phone: that is its middle axis',
          fig: [ { t: 'path', pts: [[685, 160], [815, 160], [815, 430], [685, 430]], close: 1, col: 'ink', fill: 'rgba(140,200,255,.14)', w: 4 }, { t: 'line', x1: 605, y1: 295, x2: 895, y2: 295, col: 'violet', w: 2.6, dash: [7, 7] }, { t: 'line', x1: 728, y1: 178, x2: 772, y2: 178, col: 'ink', w: 4 }, { t: 'arrow', x1: 845, y1: 325, x2: 845, y2: 262, col: 'rose', w: 4 } ],
          w: ['Phone: smallest about its length, largest straight through the screen, and this one in between', 'Wheel: the axle has the largest moment. Pencil: its length has the smallest. Both only wobble', 'Ball: all three are equal, so every bracket is $0$'],
          an: 'The phone. Smallest is about its length, largest is straight through the screen, and top over bottom is in between. The wheel turns about its largest axis, the pencil about its smallest, so they only tremble. For a ball every bracket is zero. Please try this over a bed.' },
        { k: 'tip', more: true, h: 'Will the Earth flip?',
          p: 'Nothing pushes, so $L$ stays. But a body that bends a little turns energy into heat, and $E = \\dfrac{L^2}{2I}$ is least about the axis with the **largest** $I$. The Earth is already there. Explorer 1, a thin pencil spun along its length, was not: it ended up tumbling end over end.'.replace(/\*\*/g, ''),
          n: 'Will the Earth ever flip? No, it turns about its largest axis. And there is a second reason. A body that bends a little loses energy, but not angular momentum, and then the lowest energy is at the largest moment. Explorer One, a thin satellite spun like a pencil, was tumbling within hours.' },
      ] },

      { t: 'Your turn', sub: 'Two swings on one beam', s: [
        { k: 'xq', ctx: 'Two equal swings hang from one beam. Together they swing at $0.500\\,$Hz, opposite at $0.520\\,$Hz. Only the first is pulled aside and let go. Ignore friction.',
          ctxn: 'Two equal swings hang from one beam. Together they swing at zero point five hertz, and opposite at zero point five two. Only the first one is pulled aside and let go.',
          parts: [
            { q: 'Explain, with modes, why the first swing comes to rest and the second one takes over.', qn: 'Explain, with modes, why the first swing comes to rest, and the second one takes over.', m: 3,
              a: ['B1 The start is a mixture of both modes, with equal strength', 'B1 Their frequencies differ, so they get out of step', 'B1 Half a beat later they cancel in the first swing and add in the second'],
              w: '"Energy is transferred" alone earns nothing: it only says again what you saw.',
              an: 'One mark for both modes, equally strong. One for the different frequencies, which take them out of step. And one for the end: they cancel in the first, and add in the second.' },
            { q: 'When does the first swing stand still for the first time?', qn: 'When does the first swing stand still?', m: 2,
              a: ['M1 Full beat: $\\dfrac1{0.520-0.500} = 50\\,$s', 'A1 Half of it: $25\\,$s'],
              an: 'The full beat is one over the difference: fifty seconds. It stands still half way, at twenty five.' },
            { q: 'The link between them is made twice as stiff. When does it stand still now?', qn: 'The link is made twice as stiff. When now?', m: 3,
              a: ["M1 $\\omega_d^2-\\omega_s^2 = \\dfrac{2k'}m$, so $f_d^2-f_s^2$ doubles", 'A1 $f_d = \\sqrt{0.2500+2(0.0204)} = 0.539\\,$Hz', 'A1 $t = \\dfrac1{2(0.0393)} = 12.7\\,$s'],
              w: 'Halving the time is a good guess, and nearly right, but it needs a reason.',
              an: 'The link enters only through the square of the opposite frequency. So the difference of the squares doubles. That gives zero point five three nine hertz, and twelve point seven seconds.' } ] },
        { k: 'sum', p: ['A driven oscillator follows the push; at resonance it is $Q = \\dfrac{\\omega_0}\\gamma$ times larger', 'Sum and difference: two modes that ignore each other', 'Swapped motion is a beat: $T = \\dfrac1{|f_1-f_2|}$, half of it to stand still', 'Turning frame: add $-2m\\,\\boldsymbol\\omega\\times\\mathbf v$ and $m\\omega^2r$ outwards', 'Spin about the middle axis grows its own wobble'],
          n: 'So look back. Two pendulums in a muddle were two plain swings. A ball that bends was a straight line, seen from a turning chair. And the racket has one axis where a wobble feeds itself. Now go and throw a book. Tie it shut first.' },
      ] },
    ],
  });
})();
