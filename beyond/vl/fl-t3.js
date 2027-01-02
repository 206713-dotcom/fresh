// Fluids and Flight, topic 3. Flight. Video lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: air blue, speed gold, lift green, drag and weight rose, pressure violet, metal ink.
(function () {
  const PI = Math.PI, f3 = v => String(+v.toFixed(3)), sg = v => (v < 0 ? '-' : '+') + f3(Math.abs(v));
  // straight pieces through the points (ts, ys), written with abs so that it is one expression in u
  const pl = (ts, ys, u) => {
    const n = ts.length, m = Array.from({ length: n - 1 }, (_, i) => (ys[i + 1] - ys[i]) / (ts[i + 1] - ts[i])); let a = (m[0] + m[n - 2]) / 2, s = '', c0 = 0;
    for (let i = 1; i < n - 1; i++) { const c = (m[i] - m[i - 1]) / 2; s += `${c < 0 ? '-' : '+'}${Math.abs(c).toFixed(4)}*abs(${u}-${f3(ts[i])})`; c0 += c * Math.abs(ts[0] - ts[i]); }
    return `${f3(ys[0] - a * ts[0] - c0)}${a < 0 ? '-' : '+'}${Math.abs(a).toFixed(4)}*${u}${s}`;
  };
  const loop = (P, ph) => `(t${ph ? sg(ph) : ''}-${P}*floor((t${ph ? sg(ph) : ''})/${P}))`;

  // ---- the true flow round a wing: a Joukowski profile at 8 degrees, the air leaving the tail smoothly ----
  const AL = 8 * PI / 180, CX = -0.09, CY = 0.11, R = Math.hypot(1 - CX, CY), BE = Math.asin(CY / R), G = 2 * R * Math.sin(AL + BE);
  const mul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]], inv = a => { const d = a[0] * a[0] + a[1] * a[1]; return [a[0] / d, -a[1] / d]; };
  const rotA = [Math.cos(AL), -Math.sin(AL)];
  const toZ = z => { const i = inv(z); return mul([z[0] + i[0], z[1] + i[1]], rotA); };                       // circle plane to the picture
  const back = z => { const w = mul(z, inv(rotA)), q = mul(w, w); q[0] -= 4; const r = Math.hypot(q[0], q[1]), s = [Math.sqrt((r + q[0]) / 2), Math.sqrt((r - q[0]) / 2) * (q[1] < 0 ? -1 : 1)]; const c = [[(w[0] + s[0]) / 2, (w[1] + s[1]) / 2], [(w[0] - s[0]) / 2, (w[1] - s[1]) / 2]]; const d = c.map(p => Math.hypot(p[0] - CX, p[1] - CY)); return d[0] > d[1] ? c[0] : c[1]; };
  const vel = z => { const q = [z[0] - CX, z[1] - CY], i = inv(q), e = [Math.cos(AL), -Math.sin(AL)], f = [Math.cos(AL), Math.sin(AL)], i2 = mul(i, i), a = mul(f, i2); const W = [e[0] - R * R * a[0] - G * i[1], e[1] - R * R * a[1] + G * i[0]]; const j = inv(mul(z, z)), d = [1 - j[0], -j[1]], n = Math.max(d[0] * d[0] + d[1] * d[1], 1e-4); return [W[0] / n, -W[1] / n]; };
  const run = (x0, y0, T, n) => { let z = back([x0, y0]); const h = T / n, out = [toZ(z)]; for (let i = 0; i < n; i++) { const k1 = vel(z), k2 = vel([z[0] + h / 2 * k1[0], z[1] + h / 2 * k1[1]]), k3 = vel([z[0] + h / 2 * k2[0], z[1] + h / 2 * k2[1]]), k4 = vel([z[0] + h * k3[0], z[1] + h * k3[1]]); z = [z[0] + h / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]), z[1] + h / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1])]; out.push(toZ(z)); } return out; };
  const S0 = 105, X0 = 470, Y0 = 318, px = p => [X0 + S0 * p[0], Y0 - S0 * p[1]];
  const prof = Array.from({ length: 73 }, (_, i) => { const a = i / 72 * 2 * PI - BE; return toZ([CX + R * Math.cos(a), CY + R * Math.sin(a)]); });
  const wing = prof.map(px);
  // the same profile without its tilt, for the turning wing: centred, 1 unit = 1 px at scale 1
  const flat = prof.map(p => mul(p, inv(rotA))), dOf = (P, s, x, y) => 'M' + P.map(p => `${(x + s * p[0]).toFixed(1)} ${(y - s * p[1]).toFixed(1)}`).join('L') + 'Z';
  // the height at which the air divides, far in front
  const DIV = (() => { let a = -2.5, b = 1.5; for (let i = 0; i < 24; i++) { const m = (a + b) / 2, P = run(-4.1, m, 6, 900), q = P.find(p => p[0] > 0.2) || P[P.length - 1]; const mid = 0.1; (q[1] > mid) ? b = m : a = m; } return (a + b) / 2; })();
  const puff = (dy, P, o) => { const N = 30, W = run(-4.1, DIV + dy, 8.2, 900), ts = [], xs = [], ys = []; for (let i = 0; i <= N; i++) { const p = px(W[i * 30]); ts.push(i / N * P); xs.push(p[0]); ys.push(p[1]); } const u = loop(P); return Object.assign({ t: 'mover', x: pl(ts, xs, u), y: pl(ts, ys, u), r: 6 }, o); };
  const stream = dy => run(-4.4, DIV + dy, 11, 1100).filter((_, i) => i % 7 === 0).map(px).filter(p => p[0] < 915);

  // ---- a rocket nozzle: one-dimensional flow with gamma = 1.4 ----
  const GA = 1.4, areaOf = M => Math.pow((1 + 0.2 * M * M) / 1.2, 3) / M;
  const machAt = (A, sup) => { let a = sup ? 1 : 0.02, b = sup ? 6 : 1; for (let i = 0; i < 50; i++) { const m = (a + b) / 2; (areaOf(m) > A) === sup ? b = m : a = m; } return (a + b) / 2; };
  const NX0 = 110, NXT = 390, NX1 = 850, smooth = s => s * s * (3 - 2 * s);
  const areaX = x => x < NXT ? 3 - 2 * smooth((x - NX0) / (NXT - NX0)) : 1 + 2.6 * Math.pow(Math.sin((x - NXT) / (NX1 - NXT) * PI / 2), 1.35);
  const half = x => 24 * areaX(x), machX = x => machAt(Math.max(1, areaX(x)), x > NXT), speedX = x => { const M = machX(x); return M / Math.sqrt(1 + 0.2 * M * M); };
  const nozX = (() => { const o = [[0, NX0 - 20]]; let x = NX0 - 20, t = 0; while (x < NX1 + 30) { x += 135 * speedX(Math.min(NX1, Math.max(NX0, x))) * 0.02; t += 0.02; o.push([t, x]); } return o; })(), NP = +nozX[nozX.length - 1][0].toFixed(2);
  const nozP = (() => { const ts = [], xs = []; for (let i = 0; i <= 26; i++) { const q = nozX[Math.round(i / 26 * (nozX.length - 1))]; ts.push(q[0]); xs.push(q[1]); } return [ts, xs]; })();
  const gas = (s, ph, o) => { const u = loop(NP, ph), ys = nozP[1].map(x => 225 - s * half(Math.min(NX1, Math.max(NX0, x)))); return Object.assign({ t: 'mover', x: pl(nozP[0], nozP[1], u), y: pl(nozP[0], ys, u), r: 4.5, col: 'blue' }, o); };
  const wall = s => Array.from({ length: 75 }, (_, i) => { const x = NX0 + (NX1 - NX0) * i / 74; return [x, 225 - s * (half(x) + 5)]; });
  const mk = Array.from({ length: 31 }, (_, i) => NX0 + (NX1 - NX0) * i / 30).concat([NXT]).sort((a, b) => a - b), MACH = pl(mk, mk.map(x => x === NXT ? 1 : machX(x)), 'x');

  // ---- sound rings from a moving plane ----
  const pos = e => `((${e})+abs(${e}))/2`;
  const rings = (x0, v, c, gap, n, P, o) => Array.from({ length: n }, (_, i) => ({ t: 'circle', x: x0 + v * i * gap, y: 315, r: pos(`${c}*(${loop(P)}-${f3(i * gap)})`), col: 'rgba(140,200,255,.5)', w: 1.8, ...o }));
  const MU = Math.asin(60 / 108);

  // ---- puffs thrown out by a rocket that starts from rest ----
  const ru = pos(loop(11) + '-3.2'), rx = `(420+4.2*${ru}^2)`;
  const thrown = Array.from({ length: 12 }, (_, i) => { const a = 0.4 + i * 0.62, x = 420 + 4.2 * a * a, v = 8.4 * a - 120, H = `(1+sign(${ru}-${f3(a)}))/2`; return { t: 'mover', x: `(1-${H})*(${rx}-60)+${H}*(${f3(x - 60)}+${f3(v)}*(${ru}-${f3(a)}))`, y: `265+${H}*${f3(9 * Math.sin(i * 2.3))}*(${ru}-${f3(a)})/2`, r: 7, col: 'rose', at: 0 }; });

  const WING = 'rgba(240,244,232,.22)', ALPHA = '(18.5+1.45*t-abs(18.5-1.45*t))/2';
  // a plane seen from behind, half width 1
  const behind = (x, y, s) => ({ t: 'art', x, y, s, paths: [{ d: 'M-150 -6 L-16 4 L16 4 L150 -6 L150 -2 L16 14 L-16 14 L-150 -2 Z', fill: 'rgba(240,244,232,.3)', col: 'ink', w: 2 }, { d: 'M0 -18 A18 18 0 1 0 0.1 -18 Z', fill: '#24463d', col: 'ink', w: 2 }, { d: 'M0 -18 L0 -50', col: 'ink', w: 3 }] });

  BVL.add('fl-t3', {
    title: 'Flight',
    intro: 'Why the famous story about wings is wrong, what really holds up an aeroplane and what it costs, why air above the speed of sound does everything backwards, and why it takes 33 kilograms on the ground to put one in orbit.',
    chapters: [
      { t: 'A race that nobody loses together', sub: 'The story about wings, tested', s: [
        { k: 'draw', h: 'Two puffs of smoke and a wing',
          n: "Two puffs of smoke, side by side, heading for a wing. The gold one will go over it, the red one under. The famous story says the top is the longer way, so gold must hurry, to meet its friend at the tail. Now watch the tail. Gold is long gone when red arrives.",
          items: [
            { t: 'path', pts: wing, close: true, fill: WING, col: 'ink', w: 2.6, at: 0 },
            ...[1.5, 1.15, 0.8, 0.45, -0.45, -0.8, -1.15].map(d => puff(d, 8, { col: 'dim', r: 4.5, at: 0 })),
            puff(0.13, 8, { col: 'gold', r: 8.5, at: 0 }), puff(-0.13, 8, { col: 'rose', r: 8.5, at: 0 }),
            { t: 'text', x: 470, y: 128, s: 'the story: they meet again at the tail', col: 'dim', al: 'c', px: 20, at: 2, until: 3 },
            { t: 'text', x: 470, y: 128, s: 'gold (over) gets there first', col: 'gold', al: 'c', px: 21, at: 4 },
            { t: 'text', x: 470, y: 505, s: 'red (under) comes in late', col: 'rose', al: 'c', px: 21, at: 4 } ] },
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Say what really holds a plane up, in two sentences', 'Find landing speeds, and how far a plane glides with no engine', 'Explain why a rocket nozzle gets wider', 'Work out why rockets come in pieces'],
          n: "So what does hold up seventy tonnes of aeroplane? We'll settle that first. Then we'll go faster than sound, and then to orbit." },
      ] },

      { t: 'Air goes down, the plane stays up', sub: 'Lift in two sentences', s: [
        { k: 'draw', h: 'Look at where the air goes',
          n: "Forget the race. Look at where the air goes. In front, it's almost level. It leaves heading down. Air doesn't turn for no reason: the wing pushed it down. So, by Newton's third law, the air pushed the wing up. That push is lift, and there's no other secret ingredient.",
          items: [
            { t: 'path', pts: wing, close: true, fill: WING, col: 'ink', w: 2.6, at: 0 },
            ...[1.5, 1.1, 0.7, 0.33, 0.06, -0.08, -0.42, -0.8].map(d => ({ t: 'path', pts: stream(d), col: 'rgba(140,200,255,.62)', w: 2.2, at: 1.3, dur: 3.4 })),
            { t: 'text', x: 62, y: 130, s: 'in: level', col: 'blue', px: 20, at: 2 },
            { t: 'text', x: 905, y: 130, s: 'out: heading down', col: 'blue', al: 'r', px: 20, at: 3 },
            { t: 'arrow', x1: 800, y1: 285, x2: 800, y2: 490, col: 'rose', w: 5, at: 4.4 },
            { t: 'text', x: 800, y: 515, s: 'wing pushes air down', col: 'rose', al: 'c', px: 19, at: 4.4 },
            { t: 'arrow', x1: 440, y1: 290, x2: 440, y2: 140, col: 'green', w: 6, at: 5 },
            { t: 'text', x: 456, y: 145, s: 'lift', col: 'green', px: 26, at: 5.5 } ] },
        { k: 'draw', h: 'How a wing pushes air it never touches',
          n: "But how does it move air high above it? Take one parcel of air going round a bend. To turn, it needs a push inwards. So the pressure outside must beat the pressure inside. Now slide a wing into the bend. High up, the pressure is ordinary. So on the wing's back, it has to be lower. Air speeds up into that low pressure. So yes, the top air is fast, but not because it's late for a meeting.",
          items: [
            { t: 'path', pts: Array.from({ length: 41 }, (_, i) => { const a = PI * (0.87 - 0.74 * i / 40); return [480 + 400 * Math.cos(a), 585 - 340 * Math.sin(a)]; }), col: 'blue', w: 2, dash: [7, 7], at: 1 },
            { t: 'mover', x: '480+400*cos(2.73-2.32*(t/5-floor(t/5)))', y: '585-340*sin(2.73-2.32*(t/5-floor(t/5)))', r: 13, col: 'blue', at: 1 },
            { t: 'arrow', x1: '480+380*cos(2.73-2.32*(t/5-floor(t/5)))', y1: '585-320*sin(2.73-2.32*(t/5-floor(t/5)))', x2: '480+290*cos(2.73-2.32*(t/5-floor(t/5)))', y2: '585-240*sin(2.73-2.32*(t/5-floor(t/5)))', col: 'violet', w: 4, at: 1, until: 4 },
            { t: 'text', x: 480, y: 150, s: 'higher pressure outside', col: 'violet', al: 'c', px: 21, at: 3, until: 5 },
            { t: 'text', x: 480, y: 420, s: 'lower pressure inside', col: 'violet', al: 'c', px: 21, at: 3, until: 4 },
            { t: 'art', x: 480, y: 405, s: 1, rot: 8, paths: [{ d: dOf(flat, 105, 0, 0), fill: WING, col: 'ink', w: 2.6 }], at: 4 },
            { t: 'text', x: 480, y: 150, s: 'ordinary pressure', col: 'violet', al: 'c', px: 21, at: 5 },
            { t: 'text', x: 480, y: 318, s: 'low pressure', col: 'violet', al: 'c', px: 24, at: 6 },
            { t: 'arrow', x1: 250, y1: 385, x2: 250, y2: 315, col: 'green', w: 4, at: 6 }, { t: 'arrow', x1: 705, y1: 385, x2: 705, y2: 315, col: 'green', w: 4, at: 6 },
            { t: 'text', x: 480, y: 500, s: 'a little higher below', col: 'violet', al: 'c', px: 20, at: 6.5 } ] },
        { k: 'calc', h: 'How much air, how hard?', q: 'A $70$ tonne plane flies at $230\\,\\text{m s}^{-1}$ where $\\rho = 0.38\\,\\text{kg m}^{-3}$. Its wings are $34\\,\\text{m}$ across, and take hold of roughly a circle of air that wide. How fast must that air be pushed down?',
          qn: 'A seventy tonne plane, at two hundred and thirty metres per second, takes hold of roughly a circle of air as wide as its wings. How fast must that air go down?',
          fig: [
            { t: 'circle', x: 750, y: 290, r: 160, col: 'blue', dash: [8, 7], w: 2.4, fill: 'rgba(140,200,255,.08)' }, behind(750, 285, 1.02),
            { t: 'brace', x1: 590, y1: 118, x2: 910, y2: 118 }, { t: 'text', x: 750, y: 101, s: '$b = 34$ m', al: 'c', px: 19 },
            ...[665, 750, 835].map(x => ({ t: 'arrow', x1: x, y1: 330, x2: x, y2: 400, col: 'blue', w: 3.4, step: 1 })), { t: 'text', x: 750, y: 422, s: '$w$', col: 'blue', al: 'c', step: 1 } ],
          steps: [
            { s: '$\\dot m = \\rho v\\,\\dfrac{\\pi b^2}{4} = 7.9\\times10^{4}\\,\\text{kg s}^{-1}$', why: '$(0.38)(230)(908)$: the air swept up each second', n: 'The air swept up each second is density times speed times area. Seventy nine tonnes.' },
            { s: '$\\dot m\\,w = mg$', why: 'momentum given to the air each second = the weight', n: 'The downward momentum we give it each second is a force, and it must equal the weight.' },
            { s: '$w = \\dfrac{(70\\,000)(9.81)}{7.9\\times10^{4}} = 8.7\\,\\text{m s}^{-1}$', why: 'about the speed of a good sprint', n: 'So eight point seven metres per second. More than its own mass of air, every second, sent down at the speed of a sprinter.' } ] },
        { k: 'q', q: 'A paper plane has flat wings: the way over and the way under are equally long. It flies. Why?',
          o: ['Paper is so light that it needs no lift', 'Its tilted wings turn air downwards', 'The air above is still faster, as it has the longer way', 'It is only falling slowly, as a flat sheet does'], c: 1, a: 'Its tilted wings turn air downwards',
          w: ['A flat plate at a small angle bends the stream too: air down, plane up', 'The ways are equal here, so the "longer way" cannot be the reason for anything', 'Light or not, its weight must be balanced. And a loose sheet flutters down: it does not glide across a room'],
          an: "Its wings are tilted, so they turn air downwards. With flat wings neither way is longer, so the old story predicts no lift at all. Planes can fly upside down for the same reason: it only takes the right angle." },
      ] },

      { t: 'How slowly can you go?', sub: 'The lift equation, and where it breaks', s: [
        { k: 'def', term: 'Lift, and the lift coefficient $C_L$',
          text: '$L = \\tfrac12\\rho v^2 S\\,C_L$, where $S$ is the area of the wing. $C_L$ has no unit. It holds the shape of the wing and its **angle of attack** $\\alpha$, the tilt against the air coming in. For a thin wing $C_L \\approx 2\\pi\\alpha$, with $\\alpha$ in radians.'.replace(/\*\*/g, ''),
          n: "Lift is half rho v squared, times the area of the wing, times a plain number, C L. That number holds the shape, and the tilt against the air, called the angle of attack. Notice v squared: twice as fast, four times the lift." },
        { k: 'draw', h: 'Tilt it, and tilt it too far',
          n: "Let's tilt one. C L climbs in a straight line, about nought point one one for each degree. More tilt, more lift. But near fifteen, the air can no longer follow the bend. It breaks away from the wing's back, and the lift falls away. That's a stall. The engine is fine. The cure is nose down, which feels exactly wrong.",
          items: [
            { t: 'graph', x: 560, y: 150, w: 340, h: 300, xr: [0, 21], yr: [0, 1.8], xt: [[5, '5°'], [10, '10°'], [15, '15°'], [20, '20°']], yt: [[0.5, '0.5'], [1, '1.0'], [1.5, '1.5']], grid: true, fns: [{ f: '0.105*(x+3)-0.0135*((x-11+abs(x-11))/2)^2', col: 'green' }], trace: { f: 0, x: ALPHA }, at: 0.3 },
            { t: 'text', x: 572, y: 126, s: 'lift coefficient $C_L$', col: 'green', px: 18, at: 0.3 }, { t: 'text', x: 900, y: 495, s: 'angle of attack', col: 'dim', al: 'r', px: 18, at: 0.3 },
            { t: 'art', x: 270, y: 330, s: 0.92, rot: ALPHA, paths: [{ d: dOf(flat, 95, 0, 0), fill: WING, col: 'ink', w: 2.6 }], at: 0.3 },
            ...[[-55, 0], [-88, 1], [-122, 2]].map(([d, i]) => ({ t: 'path', pts: Array.from({ length: 41 }, (_, j) => { const x = 50 + 11 * j, s = j / 40; return [x, 330 + d + 26 * Math.sin(PI * s) * -1 + 50 * s * s]; }), col: 'blue', w: 2.2, at: 0.6, until: 3.8 })),
            ...[78, 112].map(d => ({ t: 'path', pts: Array.from({ length: 41 }, (_, j) => { const x = 50 + 11 * j, s = j / 40; return [x, 330 + d + 30 * s * s]; }), col: 'blue', w: 2.2, at: 0.6 })),
            ...[-60, -95, -130].map(d => ({ t: 'path', pts: Array.from({ length: 41 }, (_, j) => { const x = 50 + 11 * j, s = j / 40; return [x, 330 + d - 46 * Math.sin(PI * Math.min(s, 0.42) / 0.84) - 10 * Math.max(0, s - 0.42)]; }), col: 'blue', w: 2.2, at: 4 })),
            ...[[250, 262, 15], [318, 268, 20], [395, 285, 24], [455, 330, 20]].map(([x, y, r], i) => ({ t: 'mover', x: `${x}+${r}*cos(${3 - i * 0.3}*t+${i})`, y: `${y}+${r}*0.8*sin(${3 - i * 0.3}*t+${i})`, r: 4, col: 'rose', trail: 1.7, at: 4 })),
            { t: 'text', x: 800, y: 330, s: 'stall', col: 'rose', px: 24, at: 5 } ] },
        { k: 'calc', h: 'The slowest landing', q: 'A plane of $60$ tonnes has $S = 122\\,\\text{m}^2$. Its largest $C_L$ is $1.5$ with a clean wing, and $2.8$ with flaps out. Find its slowest speed near the ground each way. ($\\rho = 1.2\\,\\text{kg m}^{-3}$)',
          qn: 'A sixty tonne plane has a largest C L of one point five with a clean wing, and two point eight with flaps out. How slowly can it fly, each way?',
          fig: [
            { t: 'art', x: 762, y: 210, s: 0.72, rot: 9, paths: [{ d: dOf(flat, 100, 0, 0), fill: WING, col: 'ink', w: 2.4 }] }, { t: 'text', x: 762, y: 145, s: 'clean: $C_L \\le 1.5$', al: 'c', px: 19 },
            { t: 'art', x: 762, y: 375, s: 0.72, rot: 9, paths: [{ d: dOf(flat, 100, 0, 0), fill: WING, col: 'ink', w: 2.4 }, { d: 'M168 6 C205 14 235 42 250 82 C222 60 192 42 164 26 Z', fill: WING, col: 'gold', w: 2.4 }, { d: 'M-196 -4 C-222 4 -238 22 -242 44 C-226 32 -212 24 -194 18 Z', fill: WING, col: 'gold', w: 2.4 }] }, { t: 'text', x: 762, y: 305, s: 'flaps out: $C_L \\le 2.8$', col: 'gold', al: 'c', px: 19 } ],
          steps: [
            { s: '$\\tfrac12\\rho v^2SC_L = mg \\;\\Rightarrow\\; v = \\sqrt{\\dfrac{2mg}{\\rho SC_L}}$', why: 'level flight; the largest $C_L$ gives the smallest $v$', n: 'Lift equals weight. Solve for v, and use the largest C L.' },
            { s: 'Clean: $v = \\sqrt{\\dfrac{2(60\\,000)(9.81)}{(1.2)(122)(1.5)}} = 73.2\\,\\text{m s}^{-1}$', why: '264 km/h', n: 'With the clean wing, seventy three point two metres per second.' },
            { s: 'Flaps: $v = 73.2\\sqrt{\\dfrac{1.5}{2.8}} = 53.6\\,\\text{m s}^{-1}$', why: '193 km/h. $E\\propto v^2$: 54% of the energy', n: 'For the flaps, scale it by the root of one point five over two point eight. Fifty three point six, with only about half the energy for the brakes to get rid of.' } ] },
        { k: 'q', q: 'A light plane stalls at $25\\,\\text{m s}^{-1}$ in level flight. Banked at $60^\\circ$ in a turn, its wings must give twice the weight. Its stall speed is now',
          qn: 'A light plane stalls at twenty five metres per second in level flight. In a turn banked at sixty degrees, its wings must give twice the weight. At what speed does it stall now?',
          o: ['$25\\,\\text{m s}^{-1}$', '$35\\,\\text{m s}^{-1}$', '$50\\,\\text{m s}^{-1}$', '$100\\,\\text{m s}^{-1}$'], c: 1, a: '$25\\sqrt2 = 35\\,\\text{m s}^{-1}$',
          fig: [{ t: 'art', x: 740, y: 310, s: 1, rot: -60, paths: behind(0, 0, 1).paths }, { t: 'arrow', x1: 725, y1: 300, x2: 578, y2: 215, col: 'green', w: 5 }, { t: 'text', x: 585, y: 190, s: '$L = 2mg$', col: 'green', px: 20 }, { t: 'arrow', x1: 740, y1: 330, x2: 740, y2: 415, col: 'rose', w: 5 }, { t: 'text', x: 756, y: 412, s: '$mg$', col: 'rose', px: 20 }],
          w: ['At the stall $C_L$ is already at its largest, so $L \\propto v^2$', 'Twice the lift needs $\\sqrt2$ times the speed: $35.4\\,\\text{m s}^{-1}$', '$50$ doubles the speed: that gives four times the lift. $25$ forgets that a wing stalls by angle, not at one fixed speed'],
          an: "Thirty five. Lift goes with v squared, so twice the lift needs root two times the speed. Fifty would give four times the lift. Twenty five is the mistake that hurts people: a plane flying happily at thirty can stall the moment it turns hard." },
        { k: 'tip', more: true, h: 'The whirl round a wing, and round a football',
          p: 'Faster above, slower below: on top of the straight stream, air goes round the wing. Its circulation $\\Gamma$ gives the lift on each metre of wing: $\\rho v\\Gamma$ (Kutta and Joukowski). A spinning ball drags air round itself: kicked at $25\\,\\text{m s}^{-1}$ with $8$ turns a second, it curves about $2.3\\,\\text{m}$ in $20\\,\\text{m}$.',
          n: "Going further. Faster above and slower below is a straight stream plus a whirl round the wing, and the whirl's strength sets the lift. A spinning football makes its own whirl. At eight turns a second, it curves about two metres on its way to the goal." },
      ] },

      { t: 'What lift costs', sub: 'Two kinds of drag', s: [
        { k: 'draw', h: 'The wing leaks at its tips',
          n: "Here's the same plane from behind. High pressure under the wing, low pressure above. At the tips, nothing keeps them apart. So air slips round, from below to above, and leaves a whirl behind each tip. Making those whirls costs push, called induced drag. To pay less, grow a long, narrow wing, like an albatross. A short, fat one of the same area leaks far more.",
          items: [
            { ...behind(480, 245, 1.9), at: 0 },
            { t: 'text', x: 350, y: 300, s: 'high pressure', col: 'violet', al: 'c', px: 19, at: 1 }, { t: 'text', x: 350, y: 190, s: 'low pressure', col: 'violet', al: 'c', px: 19, at: 1 },
            ...[[22, 4.2, 0], [22, 4.2, 3.14], [44, 2.5, 1], [44, 2.5, 4.1], [68, 1.7, 2], [68, 1.7, 5]].flatMap(([r, w, p]) => [-1, 1].map(s => ({ t: 'mover', x: `${480 + s * 290}${s > 0 ? '-' : '+'}${r}*cos(${w}*t+${p})`, y: `232+${r}*sin(${w}*t+${p})`, r: 4.5, col: 'blue', trail: +(2.4 / w).toFixed(2), at: 3 }))),
            { t: 'text', x: 480, y: 365, s: 'the price of lift: induced drag', col: 'rose', al: 'c', px: 23, at: 4 },
            { t: 'rect', x: 150, y: 432, w: 360, h: 20, fill: 'rgba(159,224,182,.5)', col: 'green', at: 5 }, { t: 'text', x: 330, y: 485, s: 'long and narrow: $b^2/S = 18$', col: 'green', al: 'c', px: 19, at: 5 },
            { t: 'rect', x: 660, y: 412, w: 120, h: 60, fill: 'rgba(246,165,138,.4)', col: 'rose', at: 6 }, { t: 'text', x: 720, y: 500, s: 'same area: $b^2/S = 2$', col: 'rose', al: 'c', px: 19, at: 6 } ] },
        { k: 'draw', h: 'Flying too slowly costs more, too',
          n: "So drag has two parts. Pushing air aside costs more with v squared. But the price of lift shrinks with v squared, because a fast wing needs only a slight tilt. Add them, and you get a valley. Its lowest point is where the two parts are equal. And on its left, flying slower needs more push, not less.",
          items: [
            { t: 'graph', x: 130, y: 130, w: 660, h: 340, xr: [0, 2.3], yr: [0, 2.6], xt: [[0.5, '0.5'], [1, '1'], [1.5, '1.5'], [2, '2']], yt: [[1, '1'], [2, '2']], grid: true, fns: [{ f: '0.5*x^2', col: 'rose', a: 0.02 }], at: 0.5 },
            { t: 'graph', x: 130, y: 130, w: 660, h: 340, xr: [0, 2.3], yr: [0, 2.6], fns: [{ f: '0.5/x^2', col: 'violet', a: 0.42 }], at: 2 },
            { t: 'graph', x: 130, y: 130, w: 660, h: 340, xr: [0, 2.3], yr: [0, 2.6], fns: [{ f: '0.5*x^2+0.5/x^2', col: 'gold', a: 0.44, w: 4 }], pts: [{ x: 1, y: 1, col: 'green' }], trace: { f: 0, x: '1.25+0.77*cos(0.55*t)' }, at: 3 },
            { t: 'text', x: 145, y: 118, s: 'drag', col: 'dim', px: 18, at: 0.5 }, { t: 'text', x: 845, y: 512, s: 'speed ÷ best speed', col: 'dim', al: 'r', px: 18, at: 0.5 },
            { t: 'text', x: 800, y: 243, s: '$a\\,v^2$: air', col: 'rose', px: 19, at: 1 }, { t: 'text', x: 800, y: 440, s: '$b/v^2$: lift', col: 'violet', px: 19, at: 2 },
            { t: 'text', x: 640, y: 135, s: 'total', col: 'gold', px: 22, at: 3 }, { t: 'text', x: 417, y: 298, s: 'both parts equal', col: 'green', al: 'c', px: 19, at: 4 } ] },
        { k: 'calc', h: 'Engines off at ten kilometres', q: 'An airliner has $C_D = 0.020 + \\dfrac{C_L^2}{\\pi e A}$, with $e = 0.85$ and $A = \\dfrac{b^2}{S} = 9.5$. Both engines stop at a height of $10\\,\\text{km}$. How far can it glide?',
          qn: 'Here is an airliner\'s drag coefficient: a fixed part, plus the price of lift. Both engines stop at ten kilometres. How far can it glide?',
          fig: [
            { t: 'line', x1: 580, y1: 450, x2: 940, y2: 450, col: 'dim' }, { t: 'line', x1: 600, y1: 250, x2: 930, y2: 445, col: 'gold', w: 3, dash: [8, 6] },
            { t: 'mover', x: '600+33*(t-10*floor(t/10))', y: '250+19.5*(t-10*floor(t/10))', r: 8, col: 'ink' },
            { t: 'brace', x1: 585, y1: 250, x2: 585, y2: 448 }, { t: 'text', x: 600, y: 395, s: '$10$ km', px: 19 }, { t: 'text', x: 760, y: 475, s: 'not to scale: $L/D$ times as far', al: 'c', col: 'dim', px: 17 },
            { t: 'arrow', x1: 740, y1: 320, x2: 795, y2: 205, col: 'green', w: 4, step: 0 }, { t: 'text', x: 806, y: 205, s: '$L$', col: 'green', step: 0 }, { t: 'arrow', x1: 740, y1: 320, x2: 690, y2: 291, col: 'rose', w: 4, step: 0 }, { t: 'text', x: 690, y: 268, s: '$D$', col: 'rose', al: 'c', step: 0 } ],
          steps: [
            { s: 'Glide: $\\dfrac{\\text{distance}}{\\text{height}} = \\dfrac LD = \\dfrac{C_L}{C_D}$', why: 'the path slopes just enough for weight to beat drag', n: 'In a glide, distance over height equals lift over drag. So we want the best ratio.' },
            { s: 'Least drag: $\\dfrac{C_L^2}{\\pi(0.85)(9.5)} = 0.020 \\;\\Rightarrow\\; C_L = 0.712$', why: 'the bottom of the valley: both parts equal', n: 'That\'s the bottom of the valley, where the two parts are equal. So C L is zero point seven one two.' },
            { s: '$C_D = 0.020 + 0.020 = 0.040$, so $\\dfrac LD = 17.8$', why: 'twice the first part', n: 'C D is then double the fixed part, and lift over drag comes to seventeen point eight.' },
            { s: 'Distance $= 17.8 \\times 10 = 178\\,\\text{km}$', why: 'in still air', n: "A hundred and seventy eight kilometres, in silence. In two thousand and one, an Airbus with three hundred and six people ran dry over the Atlantic. It glided a hundred and twenty, and landed on the Azores." } ] },
        { k: 'q', q: 'At $100\\,\\text{m s}^{-1}$ a plane has $2000\\,\\text{N}$ of each kind of drag. What is its total drag at $50\\,\\text{m s}^{-1}$, in level flight?',
          qn: 'At one hundred metres per second, a plane has two thousand newtons of each kind of drag. What is the total at fifty, in level flight?',
          o: ['$1000\\,\\text{N}$', '$2500\\,\\text{N}$', '$4000\\,\\text{N}$', '$8500\\,\\text{N}$'], c: 3, a: '$500 + 8000 = 8500\\,\\text{N}$',
          w: ['Half the speed: $av^2$ falls to a quarter, $500\\,\\text{N}$', '$b/v^2$ grows four times, $8000\\,\\text{N}$', '$1000$ lets both fall. $2500$ leaves the induced drag as it was. $4000$ treats drag as fixed'],
          an: "Eight thousand five hundred. Pushing air aside falls to five hundred, but the price of lift goes up four times, to eight thousand. One thousand lets both parts fall, as they would for a car." },
        { k: 'tip', h: 'Two equations, then divide',
          p: 'Level flight: always write $L = mg$ and $\\text{thrust} = D$. Dividing them gives $\\text{thrust} = \\dfrac{mg}{L/D}$. For $70$ tonnes and $L/D = 17.8$ that is a push of only $39\\,\\text{kN}$.',
          n: "Exam tip. Write two equations: lift equals weight, thrust equals drag. Then divide them." },
      ] },

      { t: 'When the air gets no warning', sub: 'The speed of sound', s: [
        { k: 'draw', h: 'Slower than sound, then faster',
          n: "A plane pushes the air, and the push travels ahead as sound. Here it flies at six tenths of the speed of sound: Mach nought point six. The rings run ahead, so the air can step aside. Now make it one point eight. It outruns every ring. They pile up along a cone, and ahead of it, the air knows nothing. Then it all changes at once, in a step thinner than a thousandth of a millimetre: a shock. You hear it as a bang.",
          items: [
            ...rings(230, 36, 60, 0.9, 10, 9, { at: 0, until: 3 }),
            { t: 'mover', x: `230+36*${loop(9)}`, y: 315, r: 9, col: 'gold', at: 0, until: 3 },
            { t: 'text', x: 900, y: 135, s: '$M = \\dfrac va = 0.6$', col: 'gold', al: 'r', px: 24, at: 1, until: 3 },
            { t: 'text', x: 900, y: 505, s: 'the warning runs ahead', col: 'blue', al: 'r', px: 21, at: 2, until: 3 },
            ...rings(90, 108, 60, 0.55, 13, 7.5, { at: 3.2 }),
            { t: 'mover', x: `90+108*${loop(7.5)}`, y: 315, r: 9, col: 'gold', at: 3.2 },
            ...[1, -1].map(s => ({ t: 'line', x1: `90+108*${loop(7.5)}`, y1: 315, x2: `90+${f3(60 * Math.sin(MU))}*${loop(7.5)}`, y2: `315${s > 0 ? '-' : '+'}${f3(60 * Math.cos(MU))}*${loop(7.5)}`, col: 'rose', w: 4, at: 3.2 })),
            { t: 'text', x: 900, y: 505, s: '$M = 1.8$', col: 'gold', al: 'r', px: 26, at: 3.2 },
            { t: 'text', x: 900, y: 135, s: 'no news ahead of the cone', col: 'rose', al: 'r', px: 21, at: 5 } ] },
        { k: 'eq', h: 'Stopping air makes it hot',
          lines: ['c_pT + \\tfrac12v^2 = c_pT_0', '\\frac{T_0}{T} = 1 + \\frac{\\gamma-1}{2}M^2', '\\frac{T_0}{T} = 1 + 0.2M^2 \\quad\\text{(air)}', '216\\,\\text{K}\\times(1 + 0.2\\times2^2) = 389\\,\\text{K}'], box: 2,
          note: '$T_0$: where the air is brought to rest, at the nose. $T$ in kelvin.', at: [1, 2, 2.6, 4],
          n: "Now stand on the nose. The air there has to stop, and its energy of motion turns to heat. So energy per kilogram gives T nought, the temperature at the nose. In terms of the Mach number, M, the factor is one plus nought point two M squared. Concorde flew at Mach two, in air at two hundred and sixteen kelvin. So its nose sat at a hundred and sixteen degrees Celsius, and the whole plane grew by twenty centimetres." },
        { k: 'q', q: 'A test plane flies at $M = 3$ through air at $220\\,\\text{K}$. How hot is the tip of its nose?',
          qn: 'A test plane flies at Mach three, through air at two hundred and twenty kelvin. How hot is the tip of its nose?',
          o: ['$352\\,\\text{K}$', '$396\\,\\text{K}$', '$616\\,\\text{K}$', '$1980\\,\\text{K}$'], c: 2, a: '$220(1 + 0.2\\times9) = 616\\,\\text{K}$',
          w: ['$M^2 = 9$, so $T_0/T = 1 + 1.8 = 2.8$', '$352$ forgets to square $M$. $396$ forgets the $1$: that is only the rise', '$1980$ multiplies by $M^2$ and leaves out the $0.2$'],
          an: "Six hundred and sixteen. Three squared is nine, so the factor is two point eight. Three hundred and fifty two forgets the square. Three hundred and ninety six is only the rise." },
      ] },

      { t: 'The pipe that turns round', sub: 'Why rocket nozzles get wider', s: [
        { k: 'eq', h: 'Area and speed',
          lines: ['\\rho vA = \\text{const} \\;\\Rightarrow\\; \\frac{d\\rho}{\\rho} + \\frac{dv}{v} + \\frac{dA}{A} = 0', 'dp = -\\rho v\\,dv,\\quad dp = a^2\\,d\\rho \\;\\Rightarrow\\; \\frac{d\\rho}{\\rho} = -M^2\\,\\frac{dv}{v}', '\\frac{dA}{A} = (M^2 - 1)\\,\\frac{dv}{v}'], box: 2, at: [2, 3, 4],
          note: '$a$: the speed of sound, $M = v/a$. The sign of $M^2-1$ decides everything.',
          n: "To make water faster, you narrow the pipe. Gas is trickier. The mass through every section is the same, so density, speed and area must balance. But speeding a gas up also thins it out, by M squared times as much. Put that in, and look at the bracket, M squared minus one. Below Mach one it's negative: narrower is faster. Above Mach one it's positive: wider is faster." },
        { k: 'draw', h: 'A rocket nozzle',
          n: "So a rocket nozzle changes its mind. Hot gas comes in slowly from the left. The pipe narrows, and the gas speeds up. In the throat it's at exactly Mach one. So now the pipe opens out, and the gas goes on speeding up, to more than two and a half times the speed of sound. Gustaf de Laval found this in the eighteen eighties, for a machine that separates cream from milk.",
          items: [
            { t: 'path', pts: wall(1), col: 'ink', w: 5, at: 0 }, { t: 'path', pts: wall(-1), col: 'ink', w: 5, at: 0 },
            ...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].flatMap(j => [-0.7, 0, 0.7].map(s => gas(s, j * NP / 10, { at: 1, col: 'gold2' }))),
            { t: 'line', x1: NXT, y1: 185, x2: NXT, y2: 265, col: 'rose', dash: [5, 5], w: 2.4, at: 3 }, { t: 'text', x: NXT, y: 162, s: '$M = 1$', col: 'rose', al: 'c', px: 22, at: 3 },
            { t: 'text', x: 62, y: 120, s: 'slow, hot, dense', col: 'dim', px: 18, at: 1 }, { t: 'text', x: 925, y: 108, s: 'fast, cold, thin', col: 'dim', al: 'r', px: 18, at: 4 },
            { t: 'graph', x: NX0, y: 375, w: NX1 - NX0, h: 125, xr: [NX0, NX1], yr: [0, 3.2], yt: [[1, '1'], [2, '2'], [3, '3']], fns: [{ f: MACH, col: 'gold', w: 3.4 }], guides: [{ y: 1, col: 'rose' }, { x: NXT, y1: 1, col: 'rose' }], trace: { f: 0, x: pl(nozP[0], nozP[1].map(x => Math.min(NX1, Math.max(NX0, x))), loop(NP)) }, at: 1 },
            { t: 'text', x: 125, y: 362, s: 'Mach number along the pipe', col: 'gold', px: 18, at: 1 } ] },
        { k: 'q', q: 'Gas reaches $M = 1$ at the narrow end of a pipe. You lower the pressure outside even more. The mass of gas coming through each second',
          qn: 'Gas reaches Mach one at the narrow end of a pipe. You lower the pressure outside even more. What happens to the mass coming through each second?',
          o: ['grows, since the pressure difference is larger', 'stays the same', 'falls, since the gas is thinner', 'turns back into the pipe'], c: 1, a: 'It stays the same: the pipe is choked',
          w: ['News of the lower pressure travels upstream at the speed of sound', 'In the throat the gas comes down just as fast, so the news never gets in', 'The first answer is right only while $M < 1$ everywhere'],
          an: "It stays the same. News of the lower pressure swims upstream at the speed of sound, and in the throat the gas comes down just as fast. So the tank never finds out. The pipe is choked, and only a wider throat or a harder squeeze gets more through." },
      ] },

      { t: 'Rockets come in pieces', sub: 'The logarithm that runs space travel', s: [
        { k: 'draw', h: 'Throw something backwards',
          n: "Now bolt that nozzle to a rocket, out in space, at rest. It throws gas to the left. So the rocket goes to the right. Nothing needed but momentum. Each puff adds a little speed. And as the tank empties, the rocket gets lighter, so each puff counts for more.",
          items: [
            ...[[90, 150], [210, 480], [330, 130], [520, 500], [640, 140], [760, 470], [880, 160], [860, 400], [120, 360]].map(([x, y]) => ({ t: 'circle', x, y, r: 2, fill: 'dim', col: 'dim', at: 0 })),
            ...thrown,
            { t: 'art', x: rx, y: 265, s: 1, paths: [{ d: 'M-50 -32 L70 -32 C110 -32 140 -14 158 0 C140 14 110 32 70 32 L-50 32 Z', fill: '#2c5147', col: 'ink', w: 2.6 }, { d: 'M-50 -14 L-72 -28 L-72 28 L-50 14 Z', fill: '#3a3f46', col: 'ink', w: 2.4 }, { d: 'M-40 -32 L-62 -62 L-14 -32 Z M-40 32 L-62 62 L-14 32 Z', fill: '#4d6f92', col: 'ink', w: 2.2 }, { d: 'M88 0 m-11 0 a11 11 0 1 0 22 0 a11 11 0 1 0 -22 0', fill: 'blue', col: 'ink', w: 2 }], at: 0 },
            { t: 'arrow', x1: 300, y1: 385, x2: 150, y2: 385, col: 'rose', w: 4, at: 1 }, { t: 'text', x: 225, y: 412, s: 'gas: mass $dm$, speed $u$', col: 'rose', al: 'c', px: 19, at: 1 },
            { t: 'arrow', x1: 560, y1: 385, x2: 700, y2: 385, col: 'green', w: 4, at: 2 }, { t: 'text', x: 630, y: 412, s: 'rocket: mass $m$, gains $dv$', col: 'green', al: 'c', px: 19, at: 2 },
            { t: 'text', x: 480, y: 475, s: '$m\\,dv = -u\\,dm$', col: 'gold', al: 'c', px: 28, at: 4 } ] },
        { k: 'draw', h: 'Every step costs 2.7 times more',
          n: "Add up all those gains, and you get a logarithm. The whole gain, delta v, is u times the log of full mass over empty mass. Look how it flattens. To reach the speed of your own exhaust, start two point seven times as heavy. To reach twice that, seven point four times. Three times, twenty.",
          items: [
            { t: 'graph', x: 130, y: 130, w: 740, h: 335, xr: [0, 22], yr: [0, 3.4], xt: [[1, '1'], [5, '5'], [10, '10'], [15, '15'], [20, '20']], yt: [[1, '1u'], [2, '2u'], [3, '3u']], grid: true, fns: [{ f: 'ln(x)', a: 1, b: 22, col: 'gold', w: 4 }], trace: { f: 0, x: '11.5-10.4*cos(0.3*t)' }, at: 0.3 },
            { t: 'text', x: 145, y: 118, s: 'gain in speed', col: 'dim', px: 18, at: 0.3 }, { t: 'text', x: 885, y: 508, s: 'full mass ÷ empty mass', col: 'dim', al: 'r', px: 18, at: 0.3 },
            { t: 'text', x: 560, y: 395, s: '$\\Delta v = u\\,\\ln\\dfrac{m_0}{m_1}$', col: 'gold', al: 'c', px: 28, at: 1 },
            ...[[2.718, 1, 3, '2.7'], [7.389, 2, 4, '7.4'], [20.086, 3, 5, '20']].map(([x, y, at, s]) => ({ t: 'circle', x: 130 + x / 22 * 740, y: 465 - y / 3.4 * 335, r: 8, fill: 'green', col: 'green', at })),
            { t: 'text', x: 235, y: 378, s: '2.7', col: 'green', px: 21, at: 3 }, { t: 'text', x: 388, y: 290, s: '7.4', col: 'green', px: 21, at: 4 }, { t: 'text', x: 806, y: 146, s: '20', col: 'green', al: 'c', px: 21, at: 5 } ] },
        { k: 'calc', h: 'To orbit, in one piece or two', q: 'A low orbit needs about $9.4\\,\\text{km s}^{-1}$. The exhaust leaves at $u = 3.3\\,\\text{km s}^{-1}$. Empty tanks and engines are $8\\%$ of a fuelled stage. What fraction of the rocket can be payload, with one stage, and with two that share the job equally?',
          qn: 'Orbit needs nine point four kilometres per second. The exhaust leaves at three point three. Empty tanks are eight percent of a stage. What fraction can be payload, with one stage, and with two?',
          fig: [
            { t: 'chart', x: 600, y: 150, w: 320, h: 110, vals: [5.8, 8], labels: ['mass left', 'tanks alone'], cols: ['gold', 'rose'], max: 10, unit: '%', dp: 1, px: 17, step: 0 }, { t: 'text', x: 760, y: 118, s: 'one stage', al: 'c', px: 19, step: 0 },
            { t: 'chart', x: 600, y: 350, w: 320, h: 105, vals: [24.1, 6.6, 17.5], labels: ['left', 'tanks', 'payload'], cols: ['gold', 'rose', 'green'], max: 28, unit: '%', dp: 1, px: 17, step: 2 }, { t: 'text', x: 760, y: 312, s: 'each of two stages', al: 'c', px: 19, step: 2 } ],
          steps: [
            { s: 'One: $\\dfrac{m_1}{m_0} = e^{-9.4/3.3} = 0.058$', why: 'everything that is left when the fuel has gone', n: 'With one stage, turn the log round. Five point eight percent of the mass is left at the end.' },
            { s: 'Tanks alone are $8\\%$: impossible', why: 'there is less than nothing for the payload', n: "But empty tanks alone are eight percent. So one stage can't do it, even carrying nothing." },
            { s: 'Two: each leaves $e^{-4.7/3.3} = 0.241$', why: '$4.7\\,\\text{km s}^{-1}$ each', n: 'Two stages do four point seven each, and each leaves twenty four percent.' },
            { s: '$0.08s + (1-s) = 0.241 \\;\\Rightarrow\\; s = 0.825$', why: '$s$: the stage as a fraction of what it lifts off with', n: 'That\'s its own empty tanks, plus what it carries. Solve, and it carries seventeen and a half percent.' },
            { s: 'Payload: $0.175^2 = 0.031 = 3.1\\%$', why: 'the second stage is the payload of the first', n: 'The second stage is the payload of the first, so square it. Three point one percent: thirty three kilograms on the ground for each one in orbit. No wonder people try to catch the first stage.' } ] },
        { k: 'tip', warn: true, h: 'What does a rocket push against?', wrong: 'In empty space there is no air to push against, so a rocket cannot work.', strikeAt: 1,
          p: 'It pushes against its own gas: thrust $= \\dot m u$. Air only gets in the way.',
          n: "In nineteen twenty, a New York newspaper laughed at Robert Goddard, a professor who didn't know that a rocket needs something to push against. It does not need air. It pushes against its own gas. The paper took it back in July nineteen sixty nine, while three men were on their way to the Moon." },
        { k: 'xq', ctx: 'An airliner of $70$ tonnes cruises at $250\\,\\text{m s}^{-1}$ where the air is at $223\\,\\text{K}$. Its lift-to-drag ratio is $17.8$. Sound travels at $340\\,\\text{m s}^{-1}$ in air at $288\\,\\text{K}$, and its speed is proportional to $\\sqrt T$.',
          ctxn: 'A seventy tonne airliner cruises at two hundred and fifty metres per second, in cold, thin air. Take care: the speed of sound goes with the root of the temperature.',
          parts: [
            { q: 'Explain how the wings make lift, and why "the air above must hurry to meet the air below" is not the reason.', m: 3,
              a: ['B1 The wing turns air downwards, so the air pushes the wing upwards', 'B1 The curved stream above needs lower pressure at the wing than far away', 'B1 Nothing makes the two parts arrive together; the upper air arrives earlier'],
              an: 'One mark for air pushed down, wing pushed up. One for low pressure inside the curve. And one for saying that nothing makes the two streams meet.' },
            { q: 'Find its Mach number.', m: 2, a: ['M1 $a = 340\\sqrt{223/288} = 299\\,\\text{m s}^{-1}$', 'A1 $M = 250/299 = 0.84$'], w: 'Using $340\\,\\text{m s}^{-1}$ gives $0.74$ and loses both marks: always take the local speed of sound.',
              an: 'The local speed of sound is two hundred and ninety nine. So it\'s Mach zero point eight four. Three hundred and forty belongs to the ground.' },
            { q: 'Find the thrust of its engines.', m: 2, a: ['M1 $L = mg$ and thrust $= D$, so thrust $= mg/17.8$', 'A1 $3.9\\times10^{4}\\,\\text{N}$'], an: 'Divide the weight by seventeen point eight. Thirty nine kilonewtons.' },
            { q: 'Its wings are swept back by $30^\\circ$. Find the Mach number of the flow across the wing, and say why that helps.', qn: 'Its wings are swept back by thirty degrees. Find the Mach number across the wing, and say why that helps.', m: 2,
              a: ['B1 $0.84\\cos30^\\circ = 0.72$', 'B1 The air over the wing then stays below $M = 1$ for longer, so shocks, and their drag, come later'], an: 'Only the part across the wing matters: zero point seven two. So the fast air on top reaches Mach one later, and the shocks stay away.' } ] },
        { k: 'sum', p: ['Lift: air pushed down, wing pushed up. $L = \\tfrac12\\rho v^2SC_L$, until the stall', 'Drag $= av^2 + b/v^2$: least where both are equal', '$T_0/T = 1 + 0.2M^2$; no news travels ahead of $M = 1$', '$\\dfrac{dA}{A} = (M^2-1)\\dfrac{dv}{v}$: above $M = 1$, wider is faster', '$\\Delta v = u\\ln\\dfrac{m_0}{m_1}$: throw the dead mass away'],
          n: "So. A wing turns air down, and the air holds it up. Lift has a price, smallest at one best speed. Past Mach one the air gets no warning, and pipes work backwards. And a rocket pays two point seven times over for every step, so it drops what it no longer needs. The lectures add shocks in numbers, and how two bicycle makers flew first." },
      ] },
    ],
  });
})();
