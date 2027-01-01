// Classical Mechanics, topic 4 — Many worlds and a new language. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: the Earth and the sea blue, the Moon dim, Sun and planets gold, the small third body rose, what stays the same lime.
(function () {
  const PI = Math.PI, TR = 'rgba(0,0,0,0)', n4 = v => (+v.toFixed(4)).toString();
  const upTo = (T, a) => `((${a || 't'}+${T}-abs(${a || 't'}-${T}))/2)`;
  const ln = (x1, y1, x2, y2, col, w, at, more) => Object.assign({ t: 'line', x1, y1, x2, y2, col, w, at, dur: 0.05 }, more || {});
  const dot = (x, y, r, col, at, more) => Object.assign({ t: 'circle', x, y, r, fill: col, col, at, dur: 0.05 }, more || {});
  const ell = (x, y, a, b, n = 60) => Array.from({ length: n }, (_, i) => [x + a * Math.cos(2 * PI * i / n), y + b * Math.sin(2 * PI * i / n)]);
  const rk = (f, s, h, t) => { const ad = (a, b, m) => a.map((v, i) => v + b[i] * m), a = f(s, t), b = f(ad(s, a, h / 2), t + h / 2), c = f(ad(s, b, h / 2), t + h / 2), d = f(ad(s, c, h), t + h); return s.map((v, i) => v + h / 6 * (a[i] + 2 * b[i] + 2 * c[i] + d[i])); };
  // a motion worked out step by step, written as a cosine series in t (good from 0 to T)
  const series = (P, g, T, K, tol, speed = 1) => { const N = P.length - 1; let o = ''; for (let k = 0; k <= K; k++) { let u = 0; for (let i = 0; i <= N; i++) u += g(P[i]) * Math.cos(PI * k * i / N) * (i === 0 || i === N ? 0.5 : 1); u *= (k ? 2 : 1) / N; if (Math.abs(u) > tol) o += `${u < 0 ? '-' : '+'}${n4(Math.abs(u))}*cos(${n4(PI * k / T * speed)}*t)`; } return `(${o.replace(/^\+/, '')})`; };

  // a moon that came too near: 26 lumps, each on its own Kepler circle (x is the distance from Saturn in pixels)
  const LUMPS = Array.from({ length: 26 }, (_, i) => { const a = i * 2.39996, q = 17 * Math.sqrt((i + 0.5) / 26), x = 132 + q * Math.cos(a), y = q * Math.sin(a), r = Math.hypot(x, y); return [r, Math.atan2(y, x), 0.95 * Math.pow(132 / r, 1.5)]; });

  // the slingshot: 3 px for a km/s. Seen from Jupiter in at 23 and out at 23; Jupiter itself goes left at 13
  const TAU = '(t-15*floor(t/15)-7)', ROOT = `sqrt(${TAU}^2+1)`, REL = `(138-69*${ROOT})`, JX = `(560-39*${TAU})`, SIDE = `48*${TAU}/${ROOT}`;

  // two suns on a circle and two planets that start less than a pixel apart (equal suns, one apart, G times their mass 1)
  const CH = (() => {
    const T = 30, h = 0.004, N = Math.round(T / h), f = ([x, y, u, v], t) => { let a = 0, b = 0; for (const s of [0.5, -0.5]) { const X = x - s * Math.cos(t), Y = y - s * Math.sin(t), q = 0.5 / Math.pow(X * X + Y * Y, 1.5); a -= q * X; b -= q * Y; } return [u, v, a, b]; };
    return [0, 0.006].map(d => { let s = [-1.021 + d, -0.178, -0.762, 0.052]; const P = [s]; for (let i = 0; i < N; i++) { s = rk(f, s, h, i * h); P.push(s); } return { P: P, x: series(P, q => q[0], T, 175, 1.5e-3, 0.7), y: series(P, q => q[1], T, 175, 1.5e-3, 0.7), pts: P.filter((_, i) => i % 20 === 0).map(q => [320 + 145 * q[0], 318 - 145 * q[1]]) }; });
  })();

  // the pendulum, g / l = 1: the turn that starts at (x, p), as a short series in t
  const pd = ([x, p]) => [p, -Math.sin(x)];
  const orbit = (x, p, sp) => {   // swinging: the angle is a series of cosines counted from the turning point
    const h = 0.004, E = p * p / 2 - Math.cos(x), M = Math.acos(-E); let s = [M, 0], t = 0, P = [s], off = null, best = 9, n = 0;
    do { s = rk(pd, s, h); P.push(s); n++; } while (!(P[n - 1][1] > 0 && s[1] <= 0) || n < 50);   // one whole turn
    P.forEach((q, i) => { const d = Math.hypot(q[0] - x, q[1] - p); if (d < best) { best = d; off = i * h; } });
    const W = 2 * PI / (n * h); let X = '', Y = ''; for (const k of [1, 3, 5]) { let u = 0; for (let i = 0; i < n; i++) u += P[i][0] * Math.cos(2 * PI * k * i / n); u *= 2 / n; if (Math.abs(u) < 3e-4) continue; const c = `(${n4(k * W * sp)}*t+${n4(k * W * off)})`; X += `+(${n4(u)})*cos${c}`; Y += `-(${n4(u * k * W)})*sin${c}`; }
    return { x: `(0${X})`, p: `(0${Y})`, pts: P };
  };
  const over = (() => { const h = 0.004; let s = [-PI, 1.2], P = [s], n = 0; while (s[0] < PI) { s = rk(pd, s, h); P.push(s); n++; } const T = n * h, W = 2 * PI / T, sp = 1; let X = `(${n4(W)}*t-3.14159`, Y = ''; for (let k = 1; k <= 7; k++) { let u = 0; for (let i = 0; i < n; i++) u += (P[i][0] - (-PI + W * i * h)) * Math.sin(k * W * i * h); u *= 2 / n; X += `+(${n4(u)})*sin(${n4(k * W)}*t)`; } for (let k = 0; k <= 7; k++) { let u = 0; for (let i = 0; i < n; i++) u += P[i][1] * Math.cos(k * W * i * h); u *= (k ? 2 : 1) / n; Y += `+(${n4(u)})*cos(${n4(k * W)}*t)`; } return { x: X + ')', p: `(0${Y})` }; })();
  const wrap = x => `(${x}-6.28319*floor((${x}+3.14159)/6.28319))`, SEP = '(0.9*t-3)', sx = `(2*atan((exp(${SEP})-exp(-${SEP}))/2))`, sp = `(4/(exp(${SEP})+exp(-${SEP})))`;
  const PD = { x0: 640, y0: 315, sx: 82, sy: 66 }, on = (B, pts) => pts.map(([x, y]) => [B.x0 + B.sx * x, B.y0 - B.sy * y]), ex = (B, e) => `${B.x0}+${B.sx}*${e}`, ey = (B, e) => `${B.y0}-${B.sy}*${e}`;
  const level = (B, E, a, b, sg) => on(B, Array.from({ length: 81 }, (_, i) => { const x = a + (b - a) * i / 80; return [x, sg * Math.sqrt(Math.max(0, 2 * (E + Math.cos(x))))]; }));
  const bob = (x, col, at, off) => [ln(168, 300, `168+115*sin(${x})`, `300+115*cos(${x})`, 'dim', 5, at, off ? { until: off } : {}), dot(`168+115*sin(${x})`, `300+115*cos(${x})`, 17, col, at, off ? { until: off } : {})];
  const small = orbit(0.9, 0, 1.3);
  // a cloud of pendulums: its edge (a ring of points) and a few inside
  const LQ = { x0: 360, y0: 320, sx: 120, sy: 100 }, RING = Array.from({ length: 76 }, (_, i) => orbit(1.25 + 0.5 * Math.cos(i / 76 * 2 * PI), 0.5 * Math.sin(i / 76 * 2 * PI), 1.25)), IN = [[0, 0], [0.28, 0], [-0.28, 0], [0, 0.3], [0, -0.3], [0.2, 0.25], [-0.2, -0.25]].map(([a, b]) => orbit(1.25 + a, b, 1.25));

  // a pendulum on a string that is slowly pulled up, from length 1 to one half in 13 s
  const B = (Math.SQRT2 - 1) / 13, UP = upTo(13), ST = `(1+${n4(B)}*${UP})`, AM = `(${ST}*sqrt(${ST}))`, PH = `(2.1*(${UP}+${n4(B / 2)}*${UP}^2+1.41421*(t-${UP})))`, LEN = `(250/${ST}^2)`, AN = `(0.3*${AM}*cos(${PH}))`;

  BVL.add('cm-t4', {
    title: 'Many worlds and a new language',
    intro: 'Three bodies cannot be solved, and yet they give us tides, rings, parking places for telescopes and free speed for space probes. Then a new way of drawing motion: one page that holds every motion at once, and a liquid on it that nobody can squeeze.',
    chapters: [
      { t: 'The tide on the wrong side', sub: 'Two high tides a day', s: [
        { k: 'draw', h: 'Why twice?',
          n: "The Moon pulls the sea towards it. So there's a bulge of water under the Moon, and the Earth turns beneath it. Follow this island. It passes the bulge: high tide. Then low. Half a day later it is high tide again, on the side facing away. There is a second bulge, where the Moon pulls the least. So what is holding that water up?",
          items: [
            { t: 'path', pts: ell(310, 315, 215, 145), close: 1, col: 'blue', fill: 'rgba(140,200,255,.22)', w: 3, at: 1 }, { t: 'circle', x: 310, y: 315, r: 128, fill: '#2c5a46', col: 'green', w: 2.6, at: 0 },
            { t: 'circle', x: 850, y: 315, r: 34, fill: 'dim', col: 'ink', at: 0 }, { t: 'text', x: 850, y: 372, s: 'Moon', al: 'c', px: 22, col: 'dim', at: 0 }, { t: 'arrow', x1: 560, y1: 315, x2: 740, y2: 315, col: 'dim', w: 3, at: 0 }, { t: 'text', x: 650, y: 290, s: 'pull', al: 'c', px: 20, col: 'dim', at: 0 },
            { t: 'text', x: 310, y: 315, s: 'Earth', al: 'c', px: 22, col: 'green', at: 0 },
            { t: 'mover', x: '310+128*cos(0.44*t-1.4)', y: '315-128*sin(0.44*t-1.4)', r: 12, col: 'gold', trail: 2, at: 1.5 }, dot(548, 420, 9, 'gold', 2), { t: 'text', x: 566, y: 420, s: 'an island', px: 20, col: 'gold', at: 2 },
            { t: 'text', x: 60, y: 130, s: 'the second bulge', px: 22, col: 'rose', at: 6 }, { t: 'arrow', x1: 130, y1: 150, x2: 118, y2: 262, col: 'rose', w: 3, at: 6 } ] },
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Explain tides, and rings like those of Saturn', 'Find the place where the James Webb telescope hangs', 'Gain speed at a planet without fuel', 'Read a phase space, and use the one rule its liquid obeys'],
          n: 'That answer also explains rings, parking places in space and free speed for probes. Then we change the language, and put every possible motion on a single page.' },
      ] },

      { t: 'Tides are differences', sub: 'The cube of the distance', s: [
        { k: 'draw', h: 'Take away what everyone gets',
          n: 'Look at three places: the near side, the centre, the far side. The Moon pulls the near side most, and the far side least. But the whole Earth is falling towards the Moon together, as fast as its centre. You only notice what is different. So take the pull at the centre away from each. Now the near side is pulled ahead, and the far side is left behind. Nothing holds up the second bulge. It is simply late.',
          items: [
            { t: 'circle', x: 330, y: 315, r: 100, col: 'blue', w: 3, at: 0 }, { t: 'circle', x: 860, y: 315, r: 30, fill: 'dim', col: 'ink', at: 0 }, { t: 'text', x: 860, y: 368, s: 'Moon', al: 'c', px: 21, col: 'dim', at: 0 },
            ...[[430, 'near', 0], [330, 'centre', 0.2], [230, 'far', 0.4]].flatMap(([x, s, at]) => [dot(x, 315, 7, 'ink', at), { t: 'text', x: s === 'near' ? 452 : s === 'far' ? 208 : 330, y: s === 'centre' ? 350 : 436, s: s + (s === 'centre' ? '' : ' side'), al: 'c', px: 20, col: 'dim', at }]),
            { t: 'arrow', x1: 430, y1: 315, x2: 570, y2: 315, col: 'gold', w: 5, at: 1, until: 4 }, { t: 'arrow', x1: 330, y1: 315, x2: 420, y2: 315, col: 'gold', w: 5, at: 1.3, until: 4 }, { t: 'arrow', x1: 230, y1: 315, x2: 270, y2: 315, col: 'gold', w: 5, at: 1.6, until: 4 },
            ...[[430, 140], [330, 90.1], [230, 40]].map(([x, L]) => ({ t: 'arrow', x1: x, y1: 315, x2: `${x + L}-90*${upTo(2.5)}/2.5`, y2: 315, col: 'rose', w: 5, at: 4, dur: 0.05 })),
            { t: 'path', pts: ell(330, 315, 150, 82), close: 1, col: 'blue', w: 2.6, dash: [8, 7], at: 5 },
            { t: 'text', x: 330, y: 150, s: 'the pull of the Moon', al: 'c', px: 23, col: 'gold', at: 1, until: 4 }, { t: 'text', x: 330, y: 150, s: 'what is left: a stretch', al: 'c', px: 23, col: 'rose', at: 4 },
            { t: 'text', x: 130, y: 250, s: 'late', al: 'c', px: 22, col: 'rose', at: 6 }, { t: 'text', x: 530, y: 250, s: 'ahead', al: 'c', px: 22, col: 'rose', at: 5 }, { t: 'text', x: 480, y: 480, s: 'not to scale: the real difference is a ten-millionth of $g$', al: 'c', px: 20, col: 'dim', at: 5.5 } ] },
        { k: 'eq', h: 'How strong is the stretch?',
          lines: ['\\Delta g = \\frac{GM}{(d-r)^2}-\\frac{GM}{d^2}', '\\frac1{(d-r)^2} \\approx \\frac1{d^2}\\left(1+\\frac{2r}d\\right)', '\\Delta g \\approx \\frac{2GMr}{d^3}'], box: 2, at: [0, 1, 2],
          note: '$M$: the body that pulls. $d$: its distance. $r$: the radius of the one that is stretched.',
          n: 'Write the near side minus the centre. The radius r is tiny next to the distance d, so expand. The big part cancels, and a cube is left at the bottom. The pull falls with the square of the distance, but the stretch falls with the cube.' },
        { k: 'calc', h: 'Sun against Moon', q: 'The Sun pulls the Earth $178$ times as hard as the Moon does, and is $390$ times as far away. Which makes the bigger tide? How do they add up?',
          qn: 'The Sun pulls the Earth one hundred and seventy eight times as hard as the Moon does, and is three hundred and ninety times as far away. Which makes the bigger tide? And how do they add up?',
          fig: [ { t: 'path', pts: ell(700, 210, 62, 40), close: 1, col: 'blue', w: 2.6, step: 2 }, { t: 'circle', x: 700, y: 210, r: 34, fill: '#2c5a46', col: 'green', w: 2 }, { t: 'circle', x: 800, y: 210, r: 11, fill: 'dim', col: 'ink' }, { t: 'circle', x: 895, y: 210, r: 26, fill: 'gold', col: 'gold' }, { t: 'text', x: 700, y: 142, s: 'in line: spring tide', al: 'c', px: 20, col: 'lime', step: 2 },
            { t: 'path', pts: ell(700, 400, 46, 42), close: 1, col: 'blue', w: 2.6, step: 2 }, { t: 'circle', x: 700, y: 400, r: 34, fill: '#2c5a46', col: 'green', w: 2 }, { t: 'circle', x: 700, y: 312, r: 11, fill: 'dim', col: 'ink' }, { t: 'circle', x: 895, y: 400, r: 26, fill: 'gold', col: 'gold' }, { t: 'text', x: 740, y: 470, s: 'at right angles: neap tide', al: 'c', px: 20, col: 'rose', step: 2 } ],
          steps: [
            { s: '$\\Delta g = \\dfrac{GM}{d^2}\\cdot\\dfrac{2r}d$', why: 'tide $=$ pull, times $\\tfrac{2r}{d}$', n: 'Split the formula. The tide is the pull, times two r over d. So being far away costs you once more.' },
            { s: '$\\dfrac{\\text{Sun}}{\\text{Moon}} = \\dfrac{178}{390} = 0.46$', why: '$r$ is the same for both', n: 'So divide by the distance again. One hundred and seventy eight over three hundred and ninety: zero point four six. The Moon wins.' },
            { s: 'In line: $1.46$. At right angles: $0.54$', why: 'the stretches add, or work against each other', n: 'In line, at new and full Moon, they add: one point four six. At right angles they fight: zero point five four. That is nearly a factor of three.' } ] },
        { k: 'q', q: 'Suppose the Moon were at half its distance. How much stronger would its tides be?',
          o: ['$2$ times', '$4$ times', '$8$ times', '$16$ times'], c: 2, a: '$8$ times: $\\;\\Delta g \\propto \\dfrac1{d^3}$',
          w: ['$2^3 = 8$', '$4$ is right for the pull itself, $\\tfrac1{d^2}$', 'The Moon really was nearer once: it moves away by $3.8\\,$cm a year'],
          an: 'Eight times: two cubed. Four is right for the pull, and wrong for the tide. And the Moon was closer once. It moves away by nearly four centimetres a year, because the tides push it along, and slow the Earth in return.' },
        { k: 'draw', h: 'A moon that came too close',
          n: 'Bring the distance down, and the cube wins. This is Saturn, with a moon further out. Its own gravity holds it together. Now put a loose one inside the dashed line, the Roche limit. Here the stretch is stronger than its own gravity. So each lump goes round by itself, and the inner ones are faster. Give it time, and you have a ring.',
          items: [
            { t: 'circle', x: 360, y: 315, r: 66, fill: 'gold', col: 'gold2', at: 1 }, { t: 'text', x: 360, y: 315, s: 'Saturn', al: 'c', px: 20, col: '#16241e', at: 1 },
            dot('360+205*cos(0.49*t)', '315-205*sin(0.49*t)', 13, 'dim', 1), { t: 'circle', x: 360, y: 315, r: 161, col: 'rose', w: 2.4, dash: [8, 8], at: 3 },
            ...LUMPS.map(([r, a, w]) => dot(`360+${n4(r)}*cos(${n4(w)}*t+${n4(a)})`, `315-${n4(r)}*sin(${n4(w)}*t+${n4(a)})`, 4, 'rose', 3.3)),
            { t: 'text', x: 620, y: 170, s: 'outside: a moon holds', px: 22, col: 'dim', at: 2 }, { t: 'text', x: 620, y: 260, s: 'Roche limit', px: 23, col: 'rose', at: 3 }, { t: 'text', x: 620, y: 310, s: '$d = 2.44\\,R\\left(\\dfrac{\\rho_{\\text{planet}}}{\\rho_{\\text{moon}}}\\right)^{1/3}$', px: 21, at: 4 }, { t: 'text', x: 620, y: 392, s: 'inside: torn apart', px: 22, col: 'rose', at: 4 } ] },
      ] },

      { t: 'Five places to stand still', sub: 'Turn with them', s: [
        { k: 'draw', h: 'The points of Lagrange',
          n: 'Sun, Earth and something small: the famous three-body problem, and there is no formula for it. But turn with the Earth, once a year. Then Sun and Earth stand still, and you can ask where a third body could stand still too. There are five places. Three are on the line, and there a small push grows. Two more make triangles with equal sides. Those two hold: whatever drifts off is bent round by Coriolis. Jupiter keeps thousands of asteroids there.',
          items: [
            { t: 'circle', x: 320, y: 318, r: 205, col: 'dim', w: 1.8, dash: [6, 8], at: 1 }, { t: 'circle', x: 320, y: 318, r: 30, fill: 'gold', col: 'gold', at: 0 }, { t: 'circle', x: 525, y: 318, r: 14, fill: 'blue', col: 'blue', at: 0 }, { t: 'text', x: 320, y: 370, s: 'Sun', al: 'c', px: 21, col: 'gold', at: 0 }, { t: 'text', x: 538, y: 352, s: 'Earth', px: 20, col: 'blue', at: 0 },
            ...[[462, 318, 'L1', 462, 292], [588, 318, 'L2', 588, 292], [115, 318, 'L3', 84, 318]].flatMap(([x, y, s, a, b], i) => [dot(x, y, 7, 'rose', 4 + i * 0.25), { t: 'text', x: a, y: b, s, al: 'c', px: 21, col: 'rose', at: 4 + i * 0.25 }]),
            ...[[422.5, 140.5, 'L4', 385, 148], [422.5, 495.5, 'L5', 385, 486]].flatMap(([x, y, s, a, b], i) => [dot(x, y, 7, 'lime', 5), { t: 'text', x: a, y: b, s, al: 'c', px: 21, col: 'lime', at: 5 }, { t: 'line', x1: 320, y1: 318, x2: x, y2: y, col: 'lime', w: 1.6, dash: [5, 7], at: 5 }, { t: 'line', x1: 525, y1: 318, x2: x, y2: y, col: 'lime', w: 1.6, dash: [5, 7], at: 5 }]),
            ...[-1, 1].flatMap(sg => [0, 1.7, 3.1, 4.6].map((p, i) => { const A = `(1.0472+${n4(0.14 + 0.05 * i)}*cos(0.8*t+${p}))`, R = `(205+${3 + 2 * i}*sin(0.8*t+${p}))`; return dot(`320+${R}*cos${A}`, `318+${-sg}*${R}*sin${A}`, 4, 'gold2', 6); })),
            { t: 'text', x: 645, y: 160, s: 'L4, L5: they hold', px: 23, col: 'lime', at: 6 }, { t: 'text', x: 645, y: 240, s: 'L1, L2, L3: unstable', px: 22, col: 'rose', at: 4.5 }, { t: 'text', x: 645, y: 330, s: 'in the turning frame:', px: 20, col: 'dim', at: 2 }, { t: 'text', x: 645, y: 368, s: 'pulls $+$ centrifugal $= 0$', px: 20, at: 2 }, { t: 'text', x: 645, y: 450, s: '(L1, L2 not to scale)', px: 19, col: 'dim', at: 4.5 } ] },
        { k: 'calc', h: 'Where does the telescope hang?', q: 'L2 lies behind the Earth, at a distance $x$ from it. What is out there must circle the Sun in exactly one year. Find $x$, with $m/M = 3.0\\times10^{-6}$ and $a = 1.5\\times10^8\\,$km.',
          qn: 'L two lies behind the Earth, a distance x further out. What hangs there must circle the Sun in exactly one year. Find x. The Earth is three millionths of the mass of the Sun, and a is one hundred and fifty million kilometres.',
          fig: [ { t: 'circle', x: 600, y: 300, r: 28, fill: 'gold', col: 'gold' }, { t: 'circle', x: 790, y: 300, r: 13, fill: 'blue', col: 'blue' }, dot(890, 300, 7, 'rose', 0), { t: 'text', x: 890, y: 272, s: 'L2', al: 'c', px: 21, col: 'rose' }, { t: 'text', x: 600, y: 350, s: '$M$', al: 'c', px: 22, col: 'gold' }, { t: 'text', x: 790, y: 335, s: '$m$', al: 'c', px: 22, col: 'blue' },
            { t: 'brace', x1: 600, y1: 220, x2: 790, y2: 220 }, { t: 'text', x: 695, y: 198, s: '$a$', al: 'c', px: 22 }, { t: 'brace', x1: 790, y1: 220, x2: 890, y2: 220 }, { t: 'text', x: 840, y: 198, s: '$x$', al: 'c', px: 22 },
            { t: 'arrow', x1: 880, y1: 385, x2: 790, y2: 385, col: 'gold', w: 4, step: 0 }, { t: 'text', x: 835, y: 412, s: 'Sun: too weak', al: 'c', px: 19, col: 'gold', step: 0 }, { t: 'arrow', x1: 880, y1: 445, x2: 845, y2: 445, col: 'blue', w: 4, step: 1 }, { t: 'text', x: 835, y: 472, s: 'Earth helps', al: 'c', px: 19, col: 'blue', step: 1 } ],
          steps: [
            { s: 'Needed: $\\omega^2(a+x)$. Sun gives: $\\dfrac{GM}{(a+x)^2}$. Missing: $\\approx 3\\omega^2x$', why: '$\\omega^2x$ more needed, $2\\omega^2x$ less given', n: 'Further out, a yearly circle needs omega squared x more pull. But the Sun gives two omega squared x less. So three omega squared x is missing.' },
            { s: '$\\dfrac{Gm}{x^2} = 3\\omega^2x = \\dfrac{3GM}{a^3}\\,x$', why: 'the Earth pulls inwards too', n: 'The Earth pulls inwards as well, and fills the gap. And omega squared is G M over a cubed.' },
            { s: '$x = a\\left(\\dfrac{m}{3M}\\right)^{1/3} = a\\,(10^{-6})^{1/3} = \\dfrac a{100}$', why: 'the cube root again', n: 'Solve for x. A third of three millionths is one millionth, and its cube root is one hundredth.' },
            { s: '$x = 1.5\\times10^6\\,$km', why: 'four times as far as the Moon', n: 'One and a half million kilometres, four times as far as the Moon. The James Webb telescope has been there since 2022.' } ] },
        { k: 'q', q: 'At L2, the gravity of the Sun and the Earth on the telescope',
          qn: 'What about the gravity of the Sun and the Earth, on the telescope at L two?',
          o: ['is zero', 'cancels: they pull opposite ways', 'adds up, and bends it round once a year', 'pushes it outwards'], c: 2, a: 'It adds up, just enough for one circle a year',
          w: ['Both bodies lie on the same side, so both pull inwards', 'That is why it keeps up with us, although it is further out', '"Balance" is only true in the turning frame, with the centrifugal force'],
          an: 'It adds up. Sun and Earth lie on the same side, so both pull inwards, just enough to bend the telescope round once a year. Cancelling is the usual answer. But with no force at all, it would fly off in a straight line.' },
      ] },

      { t: 'Speed for nothing', sub: 'The slingshot', s: [
        { k: 'draw', h: 'Change frames, and change back',
          n: "A probe flies towards Jupiter at ten kilometres a second. Jupiter comes the other way at thirteen. First sit on Jupiter. The probe comes in at twenty three, swings round behind, and leaves at twenty three. Only its direction is new. Now watch from the Sun. In at ten. And out, with Jupiter's own speed on top: thirty six. It's a ball thrown at an oncoming train. Jupiter pays, and never notices.",
          items: [
            { t: 'text', x: 50, y: 120, s: 'seen from Jupiter', px: 22, col: 'blue', at: 2 }, { t: 'line', x1: 50, y1: 300, x2: 910, y2: 300, col: 'dim', w: 1.4, dash: [4, 8], at: 2 },
            dot(640, 205, 30, 'gold', 2), { t: 'mover', x: `640+${REL}`, y: `205+${SIDE}`, r: 8, col: 'rose', trail: 2.5, at: 2.5 }, { t: 'text', x: 330, y: 132, s: '$23\\,$km/s in', px: 21, col: 'rose', at: 3 }, { t: 'text', x: 330, y: 278, s: '$23\\,$km/s out', px: 21, col: 'rose', at: 3.5 },
            { t: 'text', x: 50, y: 330, s: 'seen from the Sun', px: 22, col: 'gold', at: 5 }, dot(JX, 415, 30, 'gold', 6), { t: 'mover', x: `${JX}+${REL}`, y: `415+${SIDE}`, r: 8, col: 'rose', trail: 2.5, at: 5 },
            { t: 'text', x: 330, y: 342, s: '$10\\,$km/s in', px: 21, col: 'rose', at: 6 }, { t: 'text', x: 330, y: 495, s: '$13+23 = 36\\,$km/s out', px: 21, col: 'rose', at: 7 }, { t: 'text', x: 720, y: 495, s: "$v' = v+2V$", px: 24, col: 'lime', at: 8 } ] },
        { k: 'q', q: 'Another probe flies at $16\\,$km/s and catches up with a planet moving the same way at $10\\,$km/s. It is turned right round. How fast is it afterwards, seen from the Sun?',
          qn: 'Another probe, at sixteen kilometres a second, catches up with a planet moving the same way at ten. It is turned right round. How fast is it afterwards, seen from the Sun?',
          o: ['$36\\,$km/s', '$26\\,$km/s', '$6\\,$km/s', '$4\\,$km/s'], c: 3, a: '$4\\,$km/s: this one brakes',
          w: ['Seen from the planet: in at $16-10 = 6$, out at $6$ the other way', 'Seen from the Sun: $10-6 = 4$', '$36$ uses $v+2V$, which is for head-on. $6$ forgets to change back'],
          an: 'Four. Seen from the planet, it comes in at six and leaves at six, backwards. The planet moves forwards at ten, so four is left. Thirty six is the formula for head-on, and six forgets to change back. That is how you brake on the way to Mercury.' },
      ] },

      { t: 'A new language', sub: 'Place and momentum on one page', s: [
        { k: 'draw', h: 'Why we need one',
          n: 'Here is why three bodies have no formula. Two suns circle each other, and two planets start in nearly the same place. The gap is smaller than one dot of your screen. For a while you see only one. Then they part, and soon they have nothing to do with each other. In 1889 Henri Poincaré found this hiding in his own prize paper. We call it chaos. So he stopped asking for one path, and asked for the picture of all paths at once.',
          items: [
            dot('320+72.5*cos(0.7*t)', '318-72.5*sin(0.7*t)', 17, 'gold', 1), dot('320-72.5*cos(0.7*t)', '318+72.5*sin(0.7*t)', 17, 'gold', 1),
            { t: 'mover', x: `320+145*${CH[1].x}`, y: `318-145*${CH[1].y}`, r: 9, col: 'blue', trail: 4, at: 1 }, { t: 'mover', x: `320+145*${CH[0].x}`, y: `318-145*${CH[0].y}`, r: 9, col: 'rose', trail: 4, at: 1 },
            { t: 'text', x: 610, y: 180, s: 'two suns', px: 23, col: 'gold', at: 1 }, { t: 'text', x: 610, y: 230, s: 'two planets, one start', px: 22, col: 'rose', at: 1.5 }, { t: 'text', x: 610, y: 310, s: 'same law, same pulls,', px: 21, col: 'dim', at: 4 }, { t: 'text', x: 610, y: 342, s: 'and another future', px: 21, col: 'dim', at: 4 }, { t: 'text', x: 610, y: 420, s: 'chaos', px: 28, col: 'ink', at: 6 } ] },
        { k: 'eq', h: 'Two halves instead of one square',
          lines: ['H(q,p) = \\frac{p^2}{2m}+\\tfrac12kq^2', '\\dot q = \\frac{\\partial H}{\\partial p} = \\frac pm, \\qquad \\dot p = -\\frac{\\partial H}{\\partial q} = -kq', '\\oint p\\,dq = \\pi\\sqrt{\\frac{2E}k}\\sqrt{2mE} = \\frac Ef'], box: 1, at: [1, 2, 4],
          note: '$q$: where it is. $p$: its momentum. $H$: the energy, written with $p$ and never with $\\dot q$.',
          n: 'The page has two axes: place q, and momentum p. Write the energy with those two, and call it H. Then its slopes tell you how both change. For a spring, out comes Newton, in two halves. Curves of equal energy are ellipses, and their area is the energy over the frequency. Remember that one.' },
        { k: 'draw', h: 'Every pendulum there is',
          n: 'So one dot is a whole state, and its future is a curve. Take the pendulum. A small swing is a closed loop. Throw it hard, and the curve runs on: it goes over the top, always the same way. Between them lies one special curve, the separatrix. On it, the pendulum climbs towards the top, slower and slower, and never arrives. Every pendulum there is, on one page.',
          items: [
            { t: 'circle', x: 168, y: 300, r: 6, fill: 'ink', col: 'ink', at: 0 }, { t: 'circle', x: 168, y: 300, r: 115, col: 'dim', w: 1.4, dash: [4, 8], at: 1 },
            { t: 'arrow', x1: 365, y1: 315, x2: 925, y2: 315, col: 'axis', w: 2, at: 0 }, { t: 'arrow', x1: 640, y1: 505, x2: 640, y2: 112, col: 'axis', w: 2, at: 0 }, { t: 'text', x: 925, y: 356, s: 'angle', al: 'r', px: 20, col: 'dim', at: 0 }, { t: 'text', x: 654, y: 116, s: 'momentum', px: 20, col: 'dim', at: 0 }, { t: 'text', x: 912, y: 290, s: '$\\pi$', al: 'c', px: 21, col: 'dim', at: 0 }, { t: 'text', x: 366, y: 290, s: '$-\\pi$', al: 'c', px: 21, col: 'dim', at: 0 },
            { t: 'path', pts: on(PD, small.pts.filter((_, i) => i % 12 === 0)), close: 1, col: 'blue', w: 3, at: 2, dur: 2 }, ...bob(small.x, 'blue', 2, 3), { t: 'mover', x: ex(PD, small.x), y: ey(PD, small.p), r: 8, col: 'gold2', at: 2, until: 3 },
            { t: 'path', pts: level(PD, 1.72, -PI, PI, 1), col: 'rose', w: 3, at: 3, dur: 1.5 }, { t: 'path', pts: level(PD, 1.72, PI, -PI, -1), col: 'rose', w: 3, at: 3.3, dur: 1.5 }, ...bob(over.x, 'rose', 3, 4), { t: 'mover', x: ex(PD, wrap(over.x)), y: ey(PD, over.p), r: 8, col: 'gold2', at: 3, until: 4 },
            { t: 'path', pts: level(PD, 1, -PI, PI, 1), col: 'gold', w: 4, at: 4 }, { t: 'path', pts: level(PD, 1, PI, -PI, -1), col: 'gold', w: 4, at: 4.2 }, ...bob(sx, 'gold', 4), { t: 'mover', x: ex(PD, sx), y: ey(PD, sp), r: 8, col: 'gold2', at: 4 },
            { t: 'text', x: 180, y: 475, s: '$H = \\dfrac{p^2}{2ml^2}-mgl\\cos\\theta$', al: 'c', px: 21, at: 1 } ] },
        { k: 'q', q: 'A pendulum passes its lowest point again and again. Can two different curves on this page cross?',
          o: ['Yes, at the lowest point', 'Yes, if the energies are equal', 'No: one dot has only one future', 'Only with friction'], c: 2, a: 'No: one dot has one future',
          w: ["A dot gives $q$ and $p$, and Hamilton's equations then fix what comes next", 'Two curves through one dot would be two futures for one state', 'The lowest point is passed to the right ($p>0$) and to the left ($p<0$): two dots'],
          an: 'No. A dot is a place and a momentum, and the equations give it exactly one future. Where two curves cross, one state would have two. And the lowest point? It passes once to the right, and once to the left: same place, other momentum, two different dots.' },
      ] },

      { t: 'The liquid nobody can squeeze', sub: "Liouville's theorem", s: [
        { k: 'draw', h: 'Runners with no forces',
          n: 'Now many dots. Start simple: particles with no force on them. This square holds all those that start within one millimetre, with speeds from zero to one metre a second. Let go. The fast ones, at the top, run ahead. The square leans over, but its base and its height stay. So the area stays. Look along this line: at any one place, the speeds are now nearly the same. What you win one way, you lose the other.',
          items: [
            { t: 'arrow', x1: 90, y1: 430, x2: 900, y2: 430, col: 'axis', w: 2, at: 1 }, { t: 'arrow', x1: 90, y1: 430, x2: 90, y2: 130, col: 'axis', w: 2, at: 1 }, { t: 'text', x: 900, y: 405, s: 'place', al: 'r', px: 21, col: 'dim', at: 1 }, { t: 'text', x: 106, y: 136, s: 'speed', px: 21, col: 'dim', at: 1 },
            ...Array.from({ length: 49 }, (_, i) => { const f = i / 48, y = 430 - 200 * f, c = i % 48 ? 'rgba(232,189,98,.38)' : 'gold', S = `${n4(560 * f)}*${upTo(11)}/11`; return [ln(140, y, 240, y, c, 4, 2, { until: 3 }), ln(`140+${S}`, y, `240+${S}`, y, c, 4, 3)]; }).flat(),
            ...[140, 240].map(x => ln(x, 430, `${x}+560*${upTo(11)}/11`, 230, 'gold', 3.4, 3)),
            { t: 'brace', x1: 140, y1: 455, x2: 240, y2: 455, at: 2 }, { t: 'text', x: 190, y: 480, s: '$1\\,$mm', al: 'c', px: 20, at: 2 }, { t: 'line', x1: 84, y1: 230, x2: 96, y2: 230, col: 'dim', w: 2, at: 2 }, { t: 'text', x: 78, y: 230, s: '$1$', al: 'r', px: 20, at: 2 },
            { t: 'text', x: 480, y: 130, s: 'area: $1\\,\\text{mm}\\times1\\,\\text{m/s}$, before and after', al: 'c', px: 23, col: 'lime', at: 6 }, { t: 'line', x1: 500, y1: 190, x2: 500, y2: 480, col: 'rose', w: 2.6, dash: [7, 7], at: 7 }, { t: 'text', x: 515, y: 478, s: 'one place: nearly one speed', px: 21, col: 'rose', at: 7 } ] },
        { k: 'eq', h: 'Liouville: the area never changes',
          lines: ['\\text{the flow has velocity }(\\dot q,\\dot p) = \\left(\\frac{\\partial H}{\\partial p},\\,-\\frac{\\partial H}{\\partial q}\\right)', '\\frac{\\partial\\dot q}{\\partial q}+\\frac{\\partial\\dot p}{\\partial p} = \\frac{\\partial^2H}{\\partial q\\,\\partial p}-\\frac{\\partial^2H}{\\partial p\\,\\partial q} = 0'], box: 1, at: [1, 2],
          note: 'With more coordinates it is the volume: $10$ particles in space have a phase space of $60$ dimensions.',
          n: 'This holds for every system with an H. The dots move over the page like a liquid. Take its divergence, which says how fast it spreads out. Two mixed derivatives appear, with opposite signs, and they cancel. So the liquid can be bent and folded, but never squeezed.' },
        { k: 'draw', h: 'The same with a pendulum',
          n: 'Here is a cloud of pendulums, all a bit different. They go round the page together, but the wide swings take longer. So the outer part falls behind, and the cloud is drawn out into a hook. In the end it is a thin thread, wound up like a spring. It looks as if it fills everything. But measure it, and the area is what it was.',
          items: [
            { t: 'arrow', x1: 60, y1: 320, x2: 665, y2: 320, col: 'axis', w: 2, at: 0 }, { t: 'arrow', x1: 360, y1: 520, x2: 360, y2: 112, col: 'axis', w: 2, at: 0 }, { t: 'text', x: 665, y: 348, s: 'angle', al: 'r', px: 20, col: 'dim', at: 0 }, { t: 'text', x: 374, y: 116, s: 'momentum', px: 20, col: 'dim', at: 0 },
            { t: 'path', pts: on(LQ, orbit(0.75, 0, 1).pts.filter((_, i) => i % 15 === 0)), close: 1, col: 'rgba(140,200,255,.35)', w: 1.8, at: 0 }, { t: 'path', pts: on(LQ, orbit(1.75, 0, 1).pts.filter((_, i) => i % 15 === 0)), close: 1, col: 'rgba(140,200,255,.35)', w: 1.8, at: 0 },
            ...RING.map((a, i) => { const b = RING[(i + 1) % RING.length]; return ln(ex(LQ, a.x), ey(LQ, a.p), ex(LQ, b.x), ey(LQ, b.p), 'gold', 3.4, 0.5); }), ...IN.map(a => dot(ex(LQ, a.x), ey(LQ, a.p), 5, 'rose', 0.5)),
            { t: 'text', x: 695, y: 190, s: 'wide ones lag', px: 22, col: 'blue', at: 1 }, { t: 'text', x: 695, y: 260, s: 'shape: changes', px: 22, col: 'gold', at: 2 }, { t: 'text', x: 695, y: 330, s: 'area: stays', px: 22, col: 'lime', at: 5 } ] },
        { k: 'tip', warn: true, h: 'Same area, not same shape', wrong: 'Liouville says that the cloud keeps its shape.',
          p: 'Only its area stays: water, not jelly. And only while it follows an $H$. Friction squeezes the cloud, and so does cooling: something else must take away what you lose.',
          n: 'Be careful with what stays. It is not the shape. Think of water, not jelly. And friction does squeeze the cloud, because then something else takes the energy away.', strikeAt: 1 },
        { k: 'calc', h: 'All the light into one fibre?', q: 'A lamp $1.0\\,$mm wide shines into $\\pm60^\\circ$. A fibre is $0.20\\,$mm wide and takes $\\pm12^\\circ$. With the best lenses in the world, what share of the light can get in?',
          qn: 'A lamp one millimetre wide shines into plus or minus sixty degrees. A fibre is zero point two millimetres wide, and takes plus or minus twelve degrees. With the best lenses in the world, what share of the light can get in?',
          fig: [ { t: 'line', x1: 585, y1: 230, x2: 585, y2: 370, col: 'gold', w: 9 }, ...[-60, -30, 0, 30, 60].map(a => ({ t: 'arrow', x1: 592, y1: 300, x2: 592 + 85 * Math.cos(a * PI / 180), y2: 300 - 85 * Math.sin(a * PI / 180), col: 'gold', w: 2.4 })), { t: 'path', pts: [...Array.from({ length: 13 }, (_, i) => [735 + 16 * (1 - ((i - 6) / 6) ** 2), 190 + i * 220 / 12]), ...Array.from({ length: 13 }, (_, i) => [735 - 16 * (1 - ((i - 6) / 6) ** 2), 410 - i * 220 / 12])], close: 1, col: 'blue', w: 3 },
            { t: 'rect', x: 855, y: 286, w: 80, h: 28, col: 'lime', lw: 3 }, { t: 'text', x: 600, y: 435, s: 'lamp', al: 'c', px: 20, col: 'gold' }, { t: 'text', x: 735, y: 435, s: 'lens', al: 'c', px: 20, col: 'blue' }, { t: 'text', x: 890, y: 345, s: 'fibre', al: 'c', px: 20, col: 'lime' } ],
          steps: [
            { s: 'Axes for light: place, and $\\sin$ of the angle', why: 'the sine is the sideways part of its momentum', n: 'For light, the two axes are the place, and the sine of the angle. That is its sideways momentum.' },
            { s: 'Lamp: $1.0\\times2\\sin60^\\circ = 1.73$. Fibre: $0.20\\times2\\sin12^\\circ = 0.083$', why: 'width times spread, both in mm', n: 'The lamp fills an area of one point seven three. The fibre has room for zero point zero eight three.' },
            { s: 'In this direction: $\\dfrac{0.083}{1.73} = 4.8\\%$', why: 'the liquid cannot be squeezed in', n: 'The liquid cannot be squeezed. So at most four point eight per cent fits.' },
            { s: 'Both directions: $0.048^2 = 0.23\\%$', why: 'up and down counts as well', n: 'Up and down is just as bad. Square it: under a quarter of a per cent. Do not blame the lens maker. It is a theorem, and it is why fibres are fed by lasers.' } ] },
      ] },

      { t: 'Change it slowly', sub: 'And the step to quantum theory', s: [
        { k: 'draw', h: 'Pull the string up',
          n: 'A pendulum swings while you pull its string up, slowly, to half the length. You do work, so the energy grows. The swing gets wider and quicker. What stays? Look at the page. The loop gets wide and flat, but it holds the same area. And for an oscillator, that area is the energy over the frequency. So E over f stays. Einstein said so at once, when Lorentz asked him in 1911.',
          items: [
            { t: 'line', x1: 170, y1: 130, x2: 310, y2: 130, col: 'ink', w: 5, at: 0 }, { t: 'line', x1: 240, y1: 130, x2: 340, y2: 112, col: 'rose', w: 3, at: 0 }, { t: 'text', x: 350, y: 112, s: 'pull', px: 20, col: 'rose', at: 0 },
            ln(240, 130, `240+${LEN}*sin${AN}`, `130+${LEN}*cos${AN}`, 'ink', 3.4, 0), dot(`240+${LEN}*sin${AN}`, `130+${LEN}*cos${AN}`, 18, 'gold', 0),
            { t: 'arrow', x1: 450, y1: 320, x2: 915, y2: 320, col: 'axis', w: 2, at: 0 }, { t: 'arrow', x1: 680, y1: 470, x2: 680, y2: 130, col: 'axis', w: 2, at: 0 }, { t: 'text', x: 915, y: 364, s: 'angle', al: 'r', px: 20, col: 'dim', at: 0 }, { t: 'text', x: 694, y: 134, s: 'momentum', px: 20, col: 'dim', at: 0 },
            ...Array.from({ length: 40 }, (_, i) => { const a = i / 40 * 2 * PI, b = (i + 1) / 40 * 2 * PI, P = q => [`680+${n4(112 * Math.cos(q))}*${AM}`, `320-${n4(122 * Math.sin(q))}/${AM}`], A = P(a), Q = P(b); return ln(A[0], A[1], Q[0], Q[1], 'lime', 3, 0); }),
            { t: 'mover', x: `680+112*${AM}*cos(${PH})`, y: `320+122/${AM}*sin(${PH})`, r: 8, col: 'gold2', at: 0 },
            { t: 'text', x: 240, y: 440, s: 'half the length:', al: 'c', px: 21, col: 'dim', at: 1 }, { t: 'text', x: 240, y: 478, s: 'energy $\\times\\,1.41$, $\\;$angle $\\times\\,1.68$', al: 'c', px: 21, at: 2 }, { t: 'text', x: 680, y: 505, s: 'area $= \\dfrac Ef$ stays', al: 'c', px: 23, col: 'lime', at: 6 } ] },
        { k: 'q', q: 'You slowly stiffen a spring while its mass swings, until the frequency has gone from $10$ to $25\\,$Hz. What happens to the energy?',
          qn: 'You slowly stiffen a spring while its mass swings, until the frequency has gone from ten to twenty five hertz. What happens to the energy?',
          o: ['It stays', 'It grows $2.5$ times', 'It grows $6.25$ times', 'It falls to $0.4$'], c: 1, a: 'It grows $2.5$ times',
          w: ['$\\dfrac Ef$ stays, and $f$ grows by $\\dfrac{25}{10} = 2.5$', 'Energy is not conserved: you do work while you change the spring', '$6.25$ would be right for the same width, since $E \\propto f^2$. But the swing gets narrower'],
          an: 'It grows two and a half times. E over f stays, and f has grown two and a half times. Energy alone does not stay, because you do work on the spring. Six and a quarter would be right if the swing kept its width, but it gets narrower.' },
        { k: 'draw', h: 'How big is one state?',
          n: "Why did Einstein care? In quantum theory things come in whole steps, and you can only count something that slow changes leave alone. That is this area. Each state takes up one cell, of size h, Planck's constant. Take a spring on your desk. Its loop holds about ten to the thirty two cells, so you never see a step. Now an electron, in a box one nanometre wide. It has room for one or two. There, you see nothing but steps.",
          items: [
            { t: 'path', pts: ell(250, 282, 190, 150), close: 1, col: 'gold', w: 3.4, at: 4 }, ...Array.from({ length: 23 }, (_, i) => { const x = -176 + 16 * i, y = 150 * Math.sqrt(1 - (x / 190) ** 2); return { t: 'line', x1: 250 + x, y1: 282 - y, x2: 250 + x, y2: 282 + y, col: 'rgba(232,189,98,.4)', w: 1, at: 5 }; }), ...Array.from({ length: 17 }, (_, i) => { const y = -136 + 17 * i, x = 190 * Math.sqrt(1 - (y / 150) ** 2); return { t: 'line', x1: 250 - x, y1: 282 + y, x2: 250 + x, y2: 282 + y, col: 'rgba(232,189,98,.4)', w: 1, at: 5 }; }),
            { t: 'text', x: 250, y: 484, s: 'a spring: $\\dfrac{0.063\\,\\text{J s}}h \\approx 10^{32}$ cells', al: 'c', px: 21, col: 'gold', at: 5 },
            { t: 'rect', x: 610, y: 136, w: 210, h: 326, col: 'blue', lw: 3.4, at: 6 }, { t: 'rect', x: 612, y: 262, w: 206, h: 198, col: 'rose', fill: 'rgba(246,165,138,.3)', at: 7 }, { t: 'text', x: 715, y: 361, s: 'one cell: $h$', al: 'c', px: 22, col: 'rose', at: 7 }, { t: 'text', x: 715, y: 200, s: '$0.6$ of a cell', al: 'c', px: 20, col: 'dim', at: 7 }, { t: 'text', x: 715, y: 490, s: 'an electron in $1\\,$nm, up to $1\\,$eV', al: 'c', px: 20, col: 'blue', at: 6 },
            { t: 'text', x: 870, y: 300, s: '$p$', px: 22, col: 'dim', at: 6 }, { t: 'text', x: 715, y: 110, s: '$q$', al: 'c', px: 22, col: 'dim', at: 6 } ] },
        { k: 'tip', more: true, h: 'The liquid comes in drops',
          p: 'A state needs an area of about $h$. So it cannot be sharp in $q$ and in $p$ at once: $\\Delta x\\,\\Delta p \\ge \\dfrac\\hbar2$, which is Heisenberg. And the $H$ in the equation of quantum theory is Hamilton\'s own, written down ninety years before.',
          n: "So the liquid comes in drops. Make a state narrow in place, and it must be wide in momentum. That is Heisenberg. And the H in the main equation of quantum theory is Hamilton's. For ninety years, people had called his mechanics elegant, and useless." },
      ] },

      { t: 'Your turn', sub: 'A string pulled up further', s: [
        { k: 'xq', ctx: 'A pendulum $1.0\\,$m long swings with an angle of $4.0^\\circ$ at $0.50\\,$Hz. The string is pulled up slowly until it is $0.25\\,$m long.',
          ctxn: 'A pendulum one metre long swings with an angle of four degrees, at half a hertz. The string is pulled up slowly, until it is a quarter of a metre long.',
          parts: [
            { q: 'Find the new frequency.', qn: 'Find the new frequency.', m: 2,
              a: ['M1 $f \\propto \\dfrac1{\\sqrt l}$', 'A1 $f = 0.50\\times\\sqrt4 = 1.0\\,$Hz'],
              an: 'The frequency goes with one over the root of the length. A quarter of the length gives twice the frequency: one hertz.' },
            { q: 'By what factor does the energy of the swing grow, and why?', qn: 'By what factor does the energy of the swing grow, and why?', m: 2,
              a: ['B1 The change is slow, so $\\dfrac Ef$ stays', 'A1 $E$ doubles'],
              w: '"Energy is conserved" scores nothing: a hand is doing work on the string.',
              an: 'Slow means that E over f stays. The frequency doubles, so the energy doubles. Saying that energy is conserved scores nothing: your hand does work.' },
            { q: 'Find the new angle.', qn: 'Find the new angle.', m: 3,
              a: ['M1 $E = \\tfrac12mgl\\,\\theta^2$, so $\\theta^2 \\propto \\dfrac El$', 'M1 $\\theta^2$ grows by $2\\times4 = 8$', 'A1 $\\theta = 4.0^\\circ\\times\\sqrt8 = 11^\\circ$'],
              an: 'The energy is a half m g l theta squared. Twice the energy on a quarter of the length: theta squared grows eight times. So the angle is four times root eight, eleven degrees.' } ] },
        { k: 'sum', p: ['Tides are differences: $\\Delta g \\approx \\dfrac{2GMr}{d^3}$, a stretch on both sides', 'L2: $x = a\\left(\\dfrac m{3M}\\right)^{1/3}$. Slingshot: to the planet\'s frame and back', 'One dot is $(q,p)$: $\\;\\dot q = \\dfrac{\\partial H}{\\partial p}$, $\\;\\dot p = -\\dfrac{\\partial H}{\\partial q}$. Curves never cross', 'Liouville: the area of a cloud never changes', 'Slow changes keep $\\oint p\\,dq = \\dfrac Ef$; each state takes an area $h$'],
          n: 'So. The water on the far side is not lifted, it is late. Turn with two worlds, and five places stand still. Visit a planet in its own frame, and you leave it faster. Then put place and momentum on one page, and every motion is one liquid that keeps its area. Next time you cannot solve a problem, ask what its picture looks like.' },
      ] },
    ],
  });
})();
