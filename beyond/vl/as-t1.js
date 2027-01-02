// Stars, Galaxies and Cosmology, topic 1: Measuring what you cannot touch. One long lesson for the whole topic (format: beyond/FORMAT.md section 7).
// Colours: starlight and brightness gold, distance blue, heat rose, mass and its pull lime, planets and what is missing violet.
(function () {
  const PI = Math.PI;
  const box = (x, y, w, h, xr, yr) => { const kx = w / (xr[1] - xr[0]), ky = h / (yr[1] - yr[0]); return { X: v => x + (v - xr[0]) * kx, Y: v => y + h - (v - yr[0]) * ky, ax: o => Object.assign({ t: 'graph', x, y, w, h, xr, yr }, o) }; };
  const seg = (x1, y1, x2, y2, col, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, w: 2.6 }, o);
  const dash = (x1, y1, x2, y2, col, o) => seg(x1, y1, x2, y2, col, Object.assign({ w: 2, dash: [7, 6] }, o));
  const arr = (x1, y1, x2, y2, col, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, w: 3.2 }, o);
  const say = (x, y, s, o) => Object.assign({ t: 'text', x, y, s, px: 20 }, o);
  const dot = (x, y, r, col, o) => Object.assign({ t: 'circle', x, y, r, fill: col, col }, o);
  const ring = (x, y, r, col, o) => Object.assign({ t: 'circle', x, y, r, col, w: 2.2 }, o);
  const path = (pts, col, o) => Object.assign({ t: 'path', pts, col, w: 3 }, o);
  const mov = (x, y, r, col, o) => Object.assign({ t: 'mover', x, y, r, col }, o);
  const rect = (x, y, w, h, col, o) => Object.assign({ t: 'rect', x, y, w, h, col }, o);
  const NONE = 'rgba(0,0,0,0)', DARK = '#0b1d17', saw = (T, p) => `((t+${p || 0})/${T}-floor((t+${p || 0})/${T}))`;
  const up = (a, d) => `((abs((t-${a})/${d})-abs((t-${a})/${d}-1)+1)/2)`;                     // 0 to 1 between a and a + d seconds
  const rnd = i => { const v = Math.sin(i * 127.1 + 3.7) * 43758.5453; return v - Math.floor(v); };
  const hue = v => { const P = [[400, 90, 50, 150], [440, 60, 70, 210], [485, 40, 150, 205], [520, 50, 180, 90], [575, 215, 205, 70], [610, 225, 130, 50], [660, 205, 60, 50], [700, 120, 30, 32]], i = Math.max(1, P.findIndex(p => p[0] >= v)), a = P[i - 1], b = P[i], f = (v - a[0]) / (b[0] - a[0]); return `rgba(${[1, 2, 3].map(j => Math.round(a[j] + f * (b[j] - a[j]))).join()},.88)`; };

  // a prism: red bends least (top), violet most
  const SY = v => 130 + (700 - v) / 300 * 330, fan = Array.from({ length: 40 }, (_, i) => rect(710, SY(700 - 7.5 * i), 80, 8.6, NONE, { fill: hue(696.5 - 7.5 * i), at: 2, dur: 0.5 + i * 0.03 }));
  const LN = [[656, 'hydrogen'], [589, 'sodium'], [517, 'magnesium'], [486, 'hydrogen'], [434, 'hydrogen']];
  // parallax: the Earth on its orbit, the line of sight through the near star to the far ones
  const EX = '(480+130*cos(0.8*t))', EY = '(445+26*sin(0.8*t))', BX = `(480-130*cos(0.8*t)*160/(155+26*sin(0.8*t)))`;
  // tiles in the light of a lamp: n by n at n times the distance
  const pane = (n, at) => { const s = 68, cx = 110 + 195 * n, u = [0.42 * s, -0.24 * s], L = []; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const x = cx + (i - n / 2) * u[0], y = 310 + (i - n / 2) * u[1] + (j - n / 2) * s; L.push(path([[x, y], [x + u[0], y + u[1]], [x + u[0], y + u[1] + s], [x, y + s]], 'gold', { close: true, fill: `rgba(232,189,98,${(0.55 / n ** 1.6).toFixed(2)})`, w: 2, at })); } return L; };
  const rays = Array.from({ length: 9 }, (_, k) => { const i = k % 3 - 1, j = Math.floor(k / 3) - 1, x = 695 + i * 28.6, y = 310 - i * 16.3 + j * 68; return mov(`110+${(x - 110).toFixed(1)}*${saw(3, k * 0.33)}`, `310+${(y - 310).toFixed(1)}*${saw(3, k * 0.33)}`, 4, 'gold2', { at: 0 }); });
  // magnitudes on a line
  const MX = m => 480 + (m - 2) * 13.2;
  // the glow of a hot body, wavelength in micrometres, temperature in thousands of kelvin
  const gb = box(120, 130, 560, 320, [0.1, 2], [0, 0.42]), planck = (x, T) => Math.pow(x, -5) / (Math.exp(14.388 / (x * T)) - 1);
  const curve = T => Array.from({ length: 96 }, (_, i) => { const x = 0.1 + i * 0.02; return [gb.X(x), gb.Y(planck(x, T))]; });
  const TT = `(3.6+2.9*${up(1, 9)})`, heat = (() => { const Q = Array.from({ length: 57 }, (_, i) => 0.14 + 1.86 * (i / 56) ** 1.25), yy = x => `(450-${(320 / 0.42 * Math.pow(x, -5)).toFixed(3)}/(exp(${(14.388 / x).toFixed(4)}/${TT})-1))`; return Q.slice(1).map((x, i) => seg(gb.X(Q[i]), yy(Q[i]), gb.X(x), yy(x), 'rose', { w: 4, dur: 0.2, at: 2 })); })();
  const seen = Array.from({ length: 20 }, (_, i) => rect(gb.X(0.4 + 0.015 * i), 476, 5, 13, NONE, { fill: hue(405 + 15 * i), at: 0.5, dur: 0.5 }));
  // the great diagram: temperature (log, hot on the left) and luminosity (log)
  const hx = T => 130 + (4.66 - Math.log10(T)) / 1.26 * 640, hy = L => 460 - (Math.log10(L) + 4.4) / 10.6 * 330, MS = [[4.62, 5.6], [4.5, 4.9], [4.4, 4.15], [4.2, 2.8], [4.05, 1.95], [3.99, 1.5], [3.86, 0.75], [3.761, 0], [3.64, -0.75], [3.585, -1.2], [3.5, -2.3], [3.46, -3]];
  const msL = lt => { let i = 1; while (i < MS.length - 1 && MS[i][0] > lt) i++; const a = MS[i - 1], b = MS[i], f = (lt - a[0]) / (b[0] - a[0]); return a[1] + f * (b[1] - a[1]); };
  const tint = lt => lt > 4.05 ? 'blue' : lt > 3.85 ? 'ink' : lt > 3.7 ? 'gold2' : lt > 3.6 ? 'gold' : 'rose';
  const field = Array.from({ length: 74 }, (_, i) => { const lt = 4.58 - 1.1 * Math.pow((i + 0.5) / 74, 0.62), l = msL(lt) + (rnd(i) - 0.5) * 0.45; return dot(hx(10 ** lt), hy(10 ** l), 3.2, tint(lt), { at: 2, dur: 0.4 + i * 0.02 }); });
  const clump = (n, t0, dt, l0, dl, col, at, r) => Array.from({ length: n }, (_, i) => dot(hx(10 ** (t0 + (rnd(i * 3 + 50) - 0.5) * dt)), hy(10 ** (l0 + (rnd(i * 5 + 90) - 0.5) * dl)), r, col, { at, dur: 0.5 }));
  const same = (R, o) => { const f = lt => 2 * Math.log10(R) + 4 * (lt - 3.7614), a = [4.66, 3.4].map(lt => [lt, f(lt)]), P = []; for (let i = 0; i <= 60; i++) { const lt = a[0][0] - 1.26 * i / 60, l = f(lt); if (l <= 5.5 && l >= -4.4) P.push([hx(10 ** lt), hy(10 ** l)]); } return path(P, 'dim', Object.assign({ w: 1.8, dash: [6, 7] }, o)); };
  // S2: an ellipse of eccentricity 0.876 (Kepler's equation by repeated substitution); 0.37 px for one astronomical unit
  const EC = 0.876, A2 = 359, B2 = A2 * Math.sqrt(1 - EC * EC), kep = (w, p) => { const M = `(${w}*t+${p})`; let e = M; for (let i = 0; i < 26; i++) e = `(${M}+${EC}*sin(${e}))`; return e; };
  const s2 = (cx, cy, k, w, p) => { const E = kep(w, p); return [`${cx}+${(A2 * k).toFixed(1)}*cos(${E})`, `${cy}+${(B2 * k).toFixed(1)}*sin(${E})`]; }, oval = (cx, cy, k) => Array.from({ length: 121 }, (_, i) => [cx + A2 * k * Math.cos(i * PI / 60), cy + B2 * k * Math.sin(i * PI / 60)]);
  // two bodies round their common centre
  const pair = (cx, cy, r1, r2, w, a, b, o) => [mov(`${cx}-${r1}*cos(${w}*t)`, `${cy}-${r1}*sin(${w}*t)`, a.r, a.col, o), mov(`${cx}+${r2}*cos(${w}*t)`, `${cy}+${r2}*sin(${w}*t)`, b.r, b.col, o)];
  const ladder = (x, y, w, h) => Array.from({ length: 30 }, (_, i) => rect(x + i * w / 30, y, w / 30 + 0.8, h, NONE, { fill: hue(405 + 10 * i), at: 2, dur: 0.5 }));
  // a transit: the planet and the point on the light curve are always one above the other
  const TX = `(250+460*${saw(7)})`, dip = (s, e) => `((abs((${TX}-${s})/${e - s})-abs((${TX}-${s})/${e - s}-1)+1)/2)`;
  // a galaxy whose stars all move at the same speed
  const stars = Array.from({ length: 84 }, (_, i) => { const r = 14 + 138 * Math.sqrt((i + 0.5) / 84), a = i * 2.4; return mov(`215+${r.toFixed(1)}*cos(${a.toFixed(2)}+${(36 / r).toFixed(3)}*t)`, `305+${(r * 0.85).toFixed(1)}*sin(${a.toFixed(2)}+${(36 / r).toFixed(3)}*t)`, r < 55 ? 3.6 : 2.4, r < 55 ? 'gold2' : 'dim', { at: 0 }); });
  const rc = box(480, 130, 400, 300, [0, 33], [0, 270]);

  BVL.add('as-t1', {
    title: 'Measuring what you cannot touch',
    intro: 'All a star ever gives you is its light. From that light you get its distance, its true power, its heat, its size and its weight, then the planets round it, and at last the matter that nobody has seen.',
    chapters: [
      { t: 'One thing we would never know', sub: 'Everything is in the light', s: [
        { k: 'draw', h: 'Never say never',
          n: 'In eighteen thirty five the philosopher Auguste Comte named something people would never find out: what the stars are made of. Nobody could fetch a piece. Twenty five years later, somebody put starlight through a prism. The rainbow has thin dark gaps in it. Each element swallows its own colours. So there it was: sodium, magnesium, and a great deal of hydrogen.',
          items: [
            { t: 'person', x: 130, y: 330, s: 1.7, col: 'blue', face: 'flat', s1: 'Auguste Comte, 1835', at: 0 }, { t: 'say', x: 50, y: 140, w: 250, s: 'What are they made of? We cannot know.', px: 20, at: 0 },
            dot(360, 300, 9, 'gold2', { at: 1 }), say(360, 336, 'a star', { al: 'c', col: 'gold2', at: 1 }), seg(372, 300, 535, 300, 'gold2', { w: 4, at: 2 }), mov(`372+163*${saw(1.6)}`, 300, 5, 'ink', { at: 2 }), path([[560, 232], [500, 358], [620, 358]], 'ink', { close: true, fill: 'rgba(240,244,232,.1)', at: 2 }),
            ...[690, 610, 530, 470, 410].map(v => seg(588, 302, 708, SY(v), hue(v), { w: 3, at: 2.2 })), ...fan, ...LN.map(([v]) => seg(710, SY(v), 790, SY(v), DARK, { w: 5, at: 3 })), ...LN.map(([v, s]) => say(800, SY(v), s, { px: 18, col: 'ink', at: 4.5 })) ] },
        { k: 'pts', h: 'From one point of light', at: [0, 1, 2, 3], p: ['How far away it is, and how strongly it really shines', 'How hot it is, and how large', 'How heavy it is, and what circles it', 'And the part of a galaxy that gives no light at all'],
          n: "Today you get the rest: how far, and how strong. How hot, and how large. How heavy, and whether it has planets. And the last answer is something that doesn't shine at all." },
      ] },

      { t: 'How far', sub: 'Six months, two looks', s: [
        { k: 'draw', h: 'Parallax',
          n: 'Hold up a finger and close one eye, then the other. Your finger jumps. Now do it with the Earth. This is the Sun, with the Earth going round. Look at a near star, against very distant ones. In the course of a year it sways. Half of the whole swing is the parallax, p: the angle between the Sun and the Earth, seen from the star.',
          items: [
            dot(480, 445, 15, 'gold', { at: 3 }), say(480, 486, 'Sun', { al: 'c', px: 18, col: 'gold', at: 3 }), path(Array.from({ length: 61 }, (_, i) => [480 + 130 * Math.cos(i * PI / 30), 445 + 26 * Math.sin(i * PI / 30)]), 'dim', { w: 1.8, at: 3 }), dot(610, 445, 9, 'blue', { at: 3, until: 4 }), mov(EX, EY, 9, 'blue', { at: 4 }), say(640, 445, 'Earth, all year', { px: 18, col: 'blue', at: 3 }),
            dot(480, 290, 10, 'gold2', { at: 4 }), say(460, 276, 'near star', { px: 18, al: 'r', col: 'gold2', at: 4 }), ...Array.from({ length: 22 }, (_, i) => dot(290 + i * 18 + 8 * rnd(i), 122 + 18 * rnd(i + 40), 2.4, 'ink', { at: 4, dur: 0.4 })), say(280, 130, 'far stars', { px: 18, al: 'r', col: 'dim', at: 4 }),
            seg(EX, EY, BX, 130, 'gold', { w: 2, at: 4, dur: 0.3 }), ring(BX, 130, 10, 'gold', { at: 4, w: 3, dur: 0.3 }), { t: 'brace', x1: 341, y1: 158, x2: 619, y2: 158, col: 'gold', at: 5 },
            dash(480, 302, 480, 428, 'blue', { at: 6 }), dash(480, 290, 610, 445, 'blue', { at: 6 }), { t: 'angle', x: 480, y: 290, r: 62, a0: -PI / 2, a1: -PI / 2 + 0.698, col: 'rose', at: 6 }, say(508, 370, '$p$', { px: 24, col: 'rose', al: 'c', at: 6 }),
            say(690, 250, '$p$ = half the swing', { px: 21, col: 'rose', at: 6 }), say(328, 160, 'swing $=2p$', { px: 21, al: 'r', col: 'gold', at: 5 }) ] },
        { k: 'draw', h: 'One second of arc, one parsec',
          n: 'If p is one second of arc, the star is one parsec away, three point two six light-years. And the distance is simply one over p. A second of arc is tiny: a small coin seen from four kilometres. Even the nearest star, Proxima, doesn\'t reach it. Its parallax is zero point seven six eight, so it is one point three parsecs away, more than four years for light. Shrink the Sun to a grain of sand. The next grain lies in another town, twenty nine kilometres away.',
          items: [
            say(560, 158, '$d\\,[\\text{pc}]=\\dfrac{1}{p\\,[\'\']}$', { al: 'c', px: 30, col: 'gold', at: 1 }), say(100, 158, '1 pc = 3.26 light-years', { px: 20, col: 'blue', at: 0 }),
            dot(120, 290, 15, 'gold', { at: 3 }), say(120, 255, 'Sun', { al: 'c', col: 'gold', at: 3 }), dot(840, 290, 8, 'rose', { at: 3 }), say(840, 255, 'Proxima', { al: 'c', col: 'rose', at: 3 }), seg(140, 290, 828, 290, 'dim', { w: 1.8, at: 3 }), ...[1, 2, 3, 4].flatMap(y => [seg(120 + y * 169.8, 283, 120 + y * 169.8, 297, 'dim', { w: 2, at: 4 }), say(120 + y * 169.8, 317, y + (y > 1 ? ' years' : ' year'), { al: 'c', px: 17, col: 'dim', at: 4 })]),
            mov(`120+720*${saw(8)}`, 290, 6, 'gold2', { at: 4 }), say(480, 250, '$d=\\dfrac{1}{0.768}=1.30$ pc $=4.24$ light-years', { al: 'c', px: 21, at: 4 }),
            dot(120, 420, 3.5, 'gold', { at: 5 }), say(70, 452, 'a grain of sand, 1 mm', { px: 18, at: 5 }), dot(840, 420, 2, 'rose', { at: 6 }), say(840, 452, 'the next one', { al: 'c', px: 18, at: 6 }), { t: 'brace', x1: 136, y1: 420, x2: 826, y2: 420, at: 6 }, say(480, 395, '29 km', { al: 'c', px: 26, col: 'blue', at: 6 }) ] },
        { k: 'q', q: 'From January to July a star moves by $0.10\'\'$ against the far stars, and by December it is back. How far away is it?', qn: 'From January to July, a star moves by zero point one seconds of arc against the far stars, and then it moves back. How far away is it?',
          o: ['5 pc', '10 pc', '20 pc', '0.05 pc'], c: 2, a: '20 pc',
          w: ['The whole swing is $2p=0.10\'\'$, so $p=0.05\'\'$', '$d=\\dfrac{1}{0.05}=20$ pc', '10 pc takes the whole swing for the parallax; 5 pc doubles it instead of halving; 0.05 pc is the angle, not one over it'],
          an: 'Twenty parsecs. The swing is twice the parallax, so p is zero point zero five, and one over that is twenty. If you said ten, you used the whole swing.' },
      ] },

      { t: 'How bright, and how bright really', sub: 'A candle in the room beats Rigel', s: [
        { k: 'draw', h: 'Light thins out',
          n: 'The star sends out a power L, its luminosity. At some distance the light falls on one tile. At twice the distance the same light has to cover four tiles. At three times, nine. So each square metre gets L over four pi d squared. That is the flux, and it is all you see.',
          items: [
            dot(110, 310, 20, 'gold', { at: 0 }), say(110, 355, '$L$', { al: 'c', px: 26, col: 'gold', at: 0 }), ...rays, ...[[-1, -1], [1, 1], [1, -1], [-1, 1]].map(([a, b]) => seg(110, 310, 695 + a * 42.8, 310 - a * 24.5 + b * 102, 'dim', { w: 1.3, at: 1 })),
            ...pane(1, 1), ...pane(2, 2), ...pane(3, 3), say(305, 458, 'distance 1', { al: 'c', px: 19, at: 1 }), say(500, 458, 'distance 2', { al: 'c', px: 19, at: 2 }), say(700, 458, 'distance 3', { al: 'c', px: 19, at: 3 }), say(305, 486, '1 tile', { al: 'c', px: 19, col: 'gold', at: 1 }), say(500, 486, '4 tiles', { al: 'c', px: 19, col: 'gold', at: 2 }), say(700, 486, '9 tiles', { al: 'c', px: 19, col: 'gold', at: 3 }),
            say(850, 250, 'flux', { al: 'c', px: 22, col: 'gold', at: 4 }), say(850, 315, '$F=\\dfrac{L}{4\\pi d^2}$', { al: 'c', px: 29, col: 'gold', at: 4 }) ] },
        { k: 'draw', h: 'A scale that runs backwards',
          n: 'Astronomers give brightness as a magnitude, and it runs backwards: the smaller the number, the brighter the star. The faintest star you can see without help is about six. Sirius is minus one and a half. The full Moon is about minus thirteen, and the Sun minus twenty seven. Large telescopes get past thirty. Five steps are always a factor of one hundred in light.',
          items: [
            arr(880, 300, 90, 300, 'gold', { at: 0, w: 2.6 }), arr(230, 375, 110, 375, 'gold', { at: 0, w: 2.4 }), say(242, 375, 'brighter', { px: 20, col: 'gold', at: 0 }), ...[-20, -10, 0, 10, 20, 30].flatMap(m => [seg(MX(m), 294, MX(m), 306, 'dim', { w: 2, at: 0 }), say(MX(m), 325, `$${m}$`, { al: 'c', px: 18, col: 'dim', at: 0 })]),
            dot(MX(6), 300, 4, 'ink', { at: 1 }), dash(MX(6), 240, MX(6), 292, 'ink', { at: 1 }), say(MX(6), 222, 'your eye: 6', { al: 'c', at: 1 }), dot(MX(-1.46), 300, 8, 'gold2', { at: 2 }), dash(MX(-1.46), 188, MX(-1.46), 290, 'gold2', { at: 2 }), say(MX(-1.46), 170, 'Sirius: $-1.46$', { al: 'c', col: 'gold2', at: 2 }),
            dot(MX(-12.7), 300, 14, 'ink', { at: 3 }), say(MX(-12.7), 262, 'full Moon', { al: 'c', at: 3 }), dot(MX(-26.7), 300, 23, 'gold', { at: 3.5 }), say(MX(-26.7), 250, 'Sun', { al: 'c', col: 'gold', at: 3.5 }), dot(MX(30.5), 300, 2.5, 'ink', { at: 4 }), say(MX(28), 262, 'large telescopes', { al: 'c', at: 4 }),
            { t: 'brace', x1: MX(10), y1: 365, x2: MX(15), y2: 365, col: 'blue', at: 5 }, say(MX(12.5), 392, '5 steps: $100$ times', { al: 'c', px: 20, col: 'blue', at: 5 }), say(480, 460, '$m_1-m_2=-2.5\\,\\log_{10}\\dfrac{F_1}{F_2}$', { al: 'c', px: 27, at: 5 }) ] },
        { k: 'eq', h: 'Put every star at the same distance', at: [0, 1, 2], lines: ['m:\\ \\text{as we see it}\\qquad M:\\ \\text{as it would look from }10\\text{ pc}', '\\frac{F_1}{F_2}=\\left(\\frac{d}{10\\text{ pc}}\\right)^2', 'm-M=5\\,\\log_{10}\\frac{d}{10\\text{ pc}}'], box: 2, note: 'Know $m$ and $M$, and the same line gives you the distance.',
          n: 'To compare stars fairly, we imagine them all at ten parsecs. What they would show from there is the absolute magnitude, capital M. Light falls off as distance squared, so the two and a half becomes a five. So m minus M equals five times the log of d over ten parsecs.' },
        { k: 'calc', h: 'Sirius against Rigel', q: 'Sirius: $m=-1.46$ at $2.64$ pc. Rigel: $m=0.13$ at $265$ pc. Which one really shines more strongly, and how many times?', qn: 'Sirius has magnitude minus one point four six, at two point six four parsecs. Rigel has zero point one three, at two hundred and sixty five parsecs. Which one really shines more, and by what factor?',
          fig: [arr(590, 430, 925, 430, 'dim', { w: 2 }), say(925, 496, 'distance', { al: 'r', px: 18, col: 'dim' }), ...[1, 10, 100].flatMap((d, i) => [seg(620 + 115 * i, 424, 620 + 115 * i, 436, 'dim', { w: 2 }), say(620 + 115 * i, 456, d + ' pc', { al: 'c', px: 18, col: 'dim' })]), dash(735, 140, 735, 424, 'blue', { step: 0 }),
            dot(668.5, 370, 9, 'ink', { until: 1 }), say(668, 340, 'Sirius', { al: 'c', px: 19 }), dot(898.7, 220, 9, 'gold', {}), say(898, 190, 'Rigel', { al: 'c', px: 19, col: 'gold' }), mov(`668.5+66.5*${up(0.6, 2)}`, 370, 9, 'ink', { step: 0 }), say(752, 370, '$M=1.43$', { px: 20, step: 0 }), mov(`898.7-163.7*${up(0.6, 2)}`, 220, `9`, 'gold', { step: 1 }), dot(735, 220, `9+21*${up(2.6, 1.5)}`, 'gold', { step: 1, dur: 0.1 }), say(694, 222, '$M=-6.99$', { al: 'r', px: 20, col: 'gold', step: 1 })].map(o => { delete o.until; if (o.t === 'mover' && typeof o.r === 'string') o.r = 9; return o; }),
          steps: [
            { s: 'Sirius: $M=-1.46-5\\log_{10}0.264=1.43$', why: 'closer than 10 pc, so moving it out makes it fainter', n: 'Move Sirius out to ten parsecs. It fades: its number goes up, to one point four three.' },
            { s: 'Rigel: $M=0.13-5\\log_{10}26.5=-6.99$', why: 'pulled in from 26.5 times as far', n: 'Pull Rigel in from twenty six and a half times as far. It climbs to almost minus seven. It would cast shadows at night.' },
            { s: '$8.42$ magnitudes: $10^{8.42/2.5}\\approx 2300$', why: 'five magnitudes are 100, so divide by 2.5', n: 'The gap is eight point four two magnitudes. That is a factor of about two thousand three hundred. Sirius only wins because it is next door.' } ] },
        { k: 'q', q: 'A star of magnitude $m=3$ is carried ten times as far away. Its magnitude becomes', qn: 'A star of magnitude three is carried ten times as far away. What is its magnitude now?',
          o: ['$-2$', '$5.5$', '$8$', '$103$'], c: 2, a: '$m=8$',
          w: ['10 times as far: $10^2=100$ times fainter', '100 times is 5 magnitudes, and fainter means a larger number: $3+5=8$', '$-2$ has the scale the wrong way round; $5.5$ forgets the square; $103$ adds the factor itself'],
          an: 'Eight. Ten times as far means a hundred times fainter, which is five magnitudes, and fainter means a larger number. Minus two turns the scale round.' },
      ] },

      { t: 'How hot, and how large', sub: 'The colour gives it away', s: [
        { k: 'draw', h: 'Heat a ball and watch',
          n: 'Anything hot and dense glows at every wavelength at once. At three thousand six hundred kelvin it peaks in the infrared, and looks orange. Now turn up the heat. The peak slides towards the blue. And the whole curve shoots up. The Sun peaks in the middle of what we can see. So the colour of a star is a thermometer, for its surface.',
          items: [
            gb.ax({ xt: [[0.5, '0.5'], [1, '1'], [1.5, '1.5'], [2, '2']], at: 0 }), say(gb.X(0.72), 483, 'visible', { px: 17, col: 'dim', at: 0.5 }), say(680, 486, 'wavelength in $\\mu$m', { al: 'r', px: 18, col: 'dim', at: 0 }), say(132, 122, 'light given out', { px: 18, col: 'dim', at: 0 }), ...seen,
            path(curve(3.6), 'dim', { w: 2, dash: [5, 6], at: 1 }), say(gb.X(1.03), gb.Y(0.041), '3600 K', { px: 17, col: 'dim', at: 1 }), ...heat, path(curve(5.772), 'gold', { w: 2.4, at: 5 }), say(gb.X(0.53), gb.Y(0.093), 'Sun, 5772 K', { px: 18, col: 'gold', at: 5 }), dash(gb.X(0.502), gb.Y(0), gb.X(0.502), gb.Y(0.2206), 'gold', { at: 5 }),
            say(700, 195, 'peak:', { px: 20, col: 'blue', at: 3 }), say(690, 240, '$\\lambda_{\\max}=\\dfrac{2.898\\text{ mm K}}{T}$', { px: 20, col: 'blue', at: 4 }), say(700, 315, 'all of it:', { px: 20, col: 'rose', at: 4 }), say(700, 355, '$L=4\\pi R^2\\,\\sigma T^4$', { px: 23, col: 'rose', at: 4.5 }) ] },
        { k: 'eq', h: 'The size, without seeing it', at: [0, 1.2, 2], lines: ['L=4\\pi R^2\\,\\sigma T^4', '\\frac{L}{L_\\odot}=\\left(\\frac{R}{R_\\odot}\\right)^2\\left(\\frac{T}{T_\\odot}\\right)^4', '\\frac{R}{R_\\odot}=\\sqrt{\\frac{L}{L_\\odot}}\\,\\left(\\frac{T_\\odot}{T}\\right)^2'], box: 2, note: '$\\sigma=5.67\\times10^{-8}\\text{ W m}^{-2}\\text{K}^{-4}$. In ratios to the Sun it never appears.',
          n: 'Each square metre gives off sigma T to the fourth, and the ball has four pi R squared of them. Divide by the same line for the Sun, and every constant goes. Turn it round, and out comes the radius of a mere point of light.' },
        { k: 'calc', h: 'How large is Betelgeuse?', q: 'Betelgeuse has $L\\approx10^5\\,L_\\odot$ and $T=3600$ K. The Sun has $5772$ K and $R_\\odot=6.96\\times10^8$ m. Find its radius in astronomical units.', qn: 'Betelgeuse shines like a hundred thousand Suns, at only three thousand six hundred kelvin. Find its radius, in astronomical units.',
          fig: [dot(745, 300, 121, 'rgba(246,165,138,.55)', { step: 1, dur: 2 }), dot(745, 300, 4, 'gold'), ...[[1, 'blue', 1.5], [1.52, 'rose', 0.8], [5.2, 'gold2', 0.13]].flatMap(([a, c, w]) => [ring(745, 300, a * 32, 'dim', { w: 1.5 }), mov(`745+${a * 32}*cos(${w}*t)`, `300+${a * 32}*sin(${w}*t)`, 6, c)]), say(745, 494, 'orbits of Earth, Mars and Jupiter', { al: 'c', px: 18, col: 'dim' }), say(745, 120, 'Jupiter', { al: 'c', px: 18, col: 'gold2' }), say(745, 394, 'Betelgeuse', { al: 'c', px: 19, step: 1 })],
          steps: [
            { s: '$\\sqrt{10^5}=316$', why: 'more light needs more surface', n: 'The root of a hundred thousand is three hundred and sixteen. That would be it, if it were as hot as the Sun.' },
            { s: '$\\left(\\dfrac{5772}{3600}\\right)^2=2.57$, so $R=813\\,R_\\odot$', why: 'a cool surface gives less light per square metre', n: 'But it is cooler, so each square metre does less. That makes the radius two point five seven times larger still: eight hundred and thirteen Suns.' },
            { s: '$813\\times6.96\\times10^8\\text{ m}=5.7\\times10^{11}\\text{ m}=3.8$ AU', why: '1 AU $=1.50\\times10^{11}$ m', n: 'Three point eight astronomical units. Put it in the Sun\'s place, and the Earth and Mars would both be inside.' } ] },
        { k: 'draw', h: 'The great diagram',
          n: 'Now plot every star you have measured. Temperature goes across, with hot on the left, and luminosity goes up. Nine out of ten fall on one line, the main sequence, and our Sun sits in the middle of it. Draw lines of equal size. They slope, because of T to the fourth. So the top right, cool and yet bright, must be giants. And the bottom left, white hot and still feeble, must be tiny.',
          items: [
            seg(130, 130, 130, 460, 'axis', { w: 2, at: 1 }), seg(130, 460, 785, 460, 'axis', { w: 2, at: 1 }), ...[[40000, '40 000'], [20000, '20 000'], [10000, '10 000'], [5772, '5800'], [3000, '3000']].flatMap(([T, s]) => [seg(hx(T), 456, hx(T), 464, 'dim', { w: 2, at: 1 }), say(hx(T), 481, s, { al: 'c', px: 17, col: 'dim', at: 1 })]), say(460, 508, 'surface temperature in K', { al: 'c', px: 18, col: 'dim', at: 1 }),
            ...[[1e4, '$10^4$'], [100, '$100$'], [1, '$1$'], [0.01, '$0.01$'], [1e-4, '$10^{-4}$']].map(([L, s]) => say(118, hy(L), s, { al: 'r', px: 17, col: 'dim', at: 1 })), say(144, 122, 'luminosity (Sun = 1)', { px: 18, col: 'dim', at: 1 }),
            ...field, ...clump(20, 3.67, 0.11, 1.9, 1, 'gold', 5, 4.6), ...clump(6, 3.57, 0.09, 4.8, 0.7, 'rose', 5, 9), ...clump(12, 4.18, 0.4, -2.4, 0.9, 'blue', 6, 2.6),
            dot(hx(5772), hy(1), 8, 'gold', { at: 2.6 }), say(hx(5772) + 14, hy(1) - 20, 'Sun', { px: 20, col: 'gold', at: 2.6 }), say(hx(13500), hy(1) + 10, 'main sequence', { al: 'r', px: 20, at: 2 }),
            same(1, { at: 3 }), same(100, { at: 3 }), same(0.01, { at: 3 }), say(790, hy(10 ** -1.45), '$1\\,R_\\odot$', { px: 19, at: 3 }), say(790, hy(10 ** 2.55), '$100\\,R_\\odot$', { px: 19, at: 3 }), say(hx(4570) + 12, hy(10 ** -4), '$0.01\\,R_\\odot$', { px: 19, at: 3 }), say(790, hy(10 ** 4.9), 'giants', { px: 22, col: 'rose', at: 5 }), say(hx(30000), hy(10 ** -3.3), 'white dwarfs', { al: 'c', px: 20, col: 'blue', at: 6 }) ] },
        { k: 'q', q: 'Two stars have exactly the same colour. In absolute magnitude, one is 10 brighter than the other. How do their radii compare?', qn: 'Two stars have exactly the same colour, but in absolute magnitude one is ten brighter. How many times larger is its radius?',
          o: ['10 times', '100 times', '$10^4$ times', 'you cannot tell without the distance'], c: 1, a: '100 times',
          w: ['Same colour: same $T$, so $L\\propto R^2$', '10 magnitudes are $100\\times100=10^4$ in luminosity, and $R$ grows as its root: $100$', '$10^4$ is the light, not the radius; absolute magnitudes already have the distance taken out'],
          an: 'A hundred times. Same colour, same temperature, so the light only depends on the area. Ten magnitudes are a factor of ten thousand, and the radius is the square root of that.' },
      ] },

      { t: 'How heavy', sub: 'Put it on the scales of gravity', s: [
        { k: 'draw', h: 'Two stars that waltz',
          n: 'You cannot weigh a lonely star. But many have company, and then gravity does it for you. Both circle the point between them where they balance. The heavy one stays nearer, and moves slowly. So the distances give you the ratio of the masses. The size of the orbit and its period give you the sum. In solar masses, astronomical units and years, the constants go.',
          items: [
            ring(290, 300, 62, 'dim', { w: 1.5, at: 2 }), ring(290, 300, 124, 'dim', { w: 1.5, at: 2 }), seg(`290-62*cos(0.9*t)`, `300-62*sin(0.9*t)`, `290+124*cos(0.9*t)`, `300+124*sin(0.9*t)`, 'dim', { w: 2, at: 1, dur: 0.2 }), ...pair(290, 300, 62, 124, 0.9, { r: 20, col: 'lime' }, { r: 11, col: 'gold2' }, { at: 1 }), seg(282, 300, 298, 300, 'rose', { at: 2 }), seg(290, 292, 290, 308, 'rose', { at: 2 }), say(290, 460, 'the balance point stays', { al: 'c', px: 19, col: 'rose', at: 2 }),
            say(540, 160, 'ratio:', { px: 20, col: 'dim', at: 4 }), say(620, 160, '$M_1a_1=M_2a_2$', { px: 24, col: 'lime', at: 4 }), say(620, 200, '$M_1v_1=M_2v_2$', { px: 24, col: 'lime', at: 4 }), say(540, 275, 'sum:', { px: 20, col: 'dim', at: 5 }), say(620, 275, '$M_1+M_2=\\dfrac{4\\pi^2a^3}{GP^2}$', { px: 25, at: 5 }), say(620, 385, '$\\boxed{M_1+M_2=\\dfrac{a^3}{P^2}}$', { px: 28, col: 'gold', at: 6 }), say(620, 474, 'in $M_\\odot$, AU and years', { px: 19, col: 'dim', at: 6 }) ] },
        { k: 'draw', h: 'A star that circles nothing',
          n: 'In the middle of our galaxy is a star called S two. Once in sixteen years it goes round. This is its orbit, to scale. For comparison, here is the orbit of Neptune. Watch the near end: it comes within a hundred and twenty astronomical units of something, at seven thousand seven hundred kilometres a second, and hits nothing. There is no light there. So how heavy is that something?',
          items: [
            path(oval(465, 312, 1), 'dim', { w: 2, at: 1, dur: 3 }), mov(...s2(465, 312, 1, 0.6, 1), 9, 'gold2', { at: 0, trail: 1 }), say(160, 180, 'S2', { px: 26, col: 'gold2', al: 'r', at: 0 }), say(330, 300, 'one round: 16 years', { px: 21, al: 'c', at: 1 }), ring(465 + A2 * EC, 312, 11.1, 'blue', { at: 3 }), say(465 + A2 * EC - 22, 340, 'Neptune', { al: 'r', px: 17, col: 'blue', at: 3 }), say(330, 335, '$a=970$ AU', { px: 21, al: 'c', at: 2 }),
            dot(465 + A2 * EC, 312, 3, 'violet', { at: 4 }), say(700, 255, '?', { px: 40, col: 'violet', at: 6 }), arr(722, 268, 768, 300, 'violet', { at: 6, w: 2.4 }), say(880, 214, '120 AU', { px: 18, col: 'rose', at: 4, al: 'c' }), arr(868, 230, 806, 303, 'rose', { at: 4, w: 1.8 }) ] },
        { k: 'q', q: 'Take $a=1000$ AU and $P=16$ years, and let the star itself weigh next to nothing. What is the dark thing\'s mass?', qn: 'Use round numbers: a thousand astronomical units, and sixteen years. What is the mass of the dark thing?',
          o: ['$62\\,M_\\odot$', '$3900\\,M_\\odot$', '$3.9$ million $M_\\odot$', '$62$ million $M_\\odot$'], c: 2, a: '$3.9$ million $M_\\odot$',
          w: ['$\\dfrac{a^3}{P^2}=\\dfrac{10^9}{256}=3.9\\times10^6$', '$3900$ squares $a$ instead of cubing it; $62$ million forgets to square $P$; $62$ forgets both', 'Better data give $4.2$ million'],
          an: 'Three point nine million Suns: a thousand cubed, over sixteen squared. All that in so small a space, without a glimmer, is a black hole. Andrea Ghez and Reinhard Genzel shared a Nobel Prize for it in twenty twenty.' },
      ] },

      { t: 'Planets you never see', sub: 'A wobble and a blink', s: [
        { k: 'draw', h: 'The wobble',
          n: 'A planet beside its star is far too faint to see. But it pulls. So the star walks round a small circle, drawn far too large here. We look from the right. When the star comes towards us its dark lines slide to the blue, then to the red. Its speed gives the mass of the planet. Jupiter makes our Sun walk at thirteen metres a second. The Earth manages nine centimetres.',
          items: [
            ring(250, 300, 150, 'dim', { w: 1.5, at: 1 }), ring(250, 300, 22, 'dim', { w: 1.5, at: 2 }), mov('250-22*cos(1.1*t)', '300-22*sin(1.1*t)', 20, 'gold', { at: 0 }), mov('250+150*cos(1.1*t)', '300+150*sin(1.1*t)', 9, 'violet', { at: 0 }), arr(430, 300, 520, 300, 'dim', { at: 3 }), say(475, 276, 'to us', { al: 'c', px: 19, col: 'dim', at: 3 }),
            ...ladder(560, 170, 330, 70), ...[620, 705, 830].map(x => seg(`${x}-16*sin(1.1*t)`, 170, `${x}-16*sin(1.1*t)`, 240, DARK, { w: 5, at: 0, dur: 0.2 })), say(560, 262, 'coming: bluer', { px: 18, col: 'blue', at: 4 }), say(890, 262, 'going: redder', { px: 18, al: 'r', col: 'rose', at: 4 }),
            say(725, 325, '$v_\\star=v_p\\,\\dfrac{m_p}{M_\\star}$', { al: 'c', px: 27, col: 'gold', at: 5 }), say(725, 410, 'Jupiter moves the Sun at 13 m/s', { al: 'c', px: 20, at: 6 }), say(725, 445, 'the Earth, at 0.09 m/s', { al: 'c', px: 20, at: 7 }) ] },
        { k: 'draw', h: 'The blink',
          n: 'Then there is luck. If we sit in the plane of the orbit, the planet passes in front of its star. Follow it, and the light below. It falls, stays low, and climbs back. How deep is the dip? It is the small area over the large one, so the ratio of the radii, squared. Jupiter would take one per cent of the Sun\'s light.',
          items: [
            dot(480, 220, 90, 'rgba(232,189,98,.9)', { at: 0 }), mov(TX, 220, 15, DARK, { at: 1 }), ring(TX, 220, 15, 'violet', { at: 1, dur: 0.2 }), path([[250, 360], [375, 360], [405, 408], [555, 408], [585, 360], [710, 360]], 'gold', { at: 2, dur: 2.5 }), mov(TX, `360+48*${dip(375, 405)}-48*${dip(555, 585)}`, 7, 'gold2', { at: 1 }), seg(TX, 240, TX, `355+48*${dip(375, 405)}-48*${dip(555, 585)}`, 'dim', { w: 1.4, dash: [4, 5], at: 1, dur: 0.2 }), say(235, 360, 'light', { al: 'r', px: 19, col: 'gold', at: 2 }), arr(250, 430, 710, 430, 'dim', { w: 1.8, at: 2 }), say(722, 430, 'time', { px: 19, col: 'dim', at: 2 }),
            dash(590, 408, 770, 408, 'dim', { at: 4 }), dash(712, 360, 770, 360, 'dim', { at: 4 }), { t: 'brace', x1: 755, y1: 358, x2: 755, y2: 410, col: 'rose', at: 4 }, say(770, 384, 'depth', { px: 20, col: 'rose', at: 4 }), say(480, 480, 'depth $=\\left(\\dfrac{R_p}{R_\\star}\\right)^2$', { al: 'c', px: 23, col: 'rose', at: 5 }), say(640, 160, '$R_\\star$', { px: 22, col: 'gold', at: 5 }), seg(480, 220, 544, 156, DARK, { w: 2.4, at: 5 }), seg(548, 158, 632, 160, 'dim', { w: 1.4, at: 5 }) ] },
        { k: 'calc', h: 'What is it made of?', q: 'Every $3.52$ days a star just like the Sun loses $1.5\\,\\%$ of its light. It also wobbles by $85$ m/s. Find the radius, the mass and the density of the planet. ($M_\\odot=1.99\\times10^{30}$ kg)', qn: 'Every three point five two days a star just like the Sun loses one and a half per cent of its light. It also wobbles by eighty five metres a second. Find the radius, the mass and the density of its planet.',
          fig: [dot(745, 205, 95, 'rgba(232,189,98,.85)'), dot(745, 205, 11.6, DARK, { step: 0 }), say(745, 318, '$R_p=0.122\\,R_\\odot$', { al: 'c', px: 20, step: 0 }), { t: 'chart', x: 600, y: 345, w: 300, h: 115, vals: [1330, 1000, 470], labels: ['Jupiter', 'water', 'this one'], cols: ['gold', 'blue', 'violet'], max: 1500, px: 17, step: 3 }, say(750, 503, 'kg in each cubic metre', { al: 'c', px: 17, col: 'dim', step: 3 }) ],
          steps: [
            { s: '$R_p=\\sqrt{0.015}\\,R_\\odot=0.122\\,R_\\odot=8.5\\times10^7$ m', why: 'the depth is the square of the ratio', n: 'The dip is the square, so take the root: about an eighth of the star. That is larger than Jupiter.' },
            { s: '$a=\\left(\\dfrac{3.52}{365.25}\\right)^{2/3}=0.0453$ AU', why: '$a^3=P^2$ for one solar mass', n: 'Its year gives its orbit: under a twentieth of our distance from the Sun.' },
            { s: '$v_p=\\dfrac{2\\pi a}{P}=140$ km/s, $\\;m_p=\\dfrac{85}{140\\,000}M_\\odot=1.21\\times10^{27}$ kg', why: '$m_pv_p=M_\\star v_\\star$', n: 'Once round in three and a half days is a hundred and forty kilometres a second. The star does eighty five metres. So the planet has that fraction of its mass: two thirds of a Jupiter.' },
            { s: '$\\rho=\\dfrac{1.21\\times10^{27}}{\\frac43\\pi(8.5\\times10^7)^3}=470$ kg/m³', why: 'mass over volume', n: 'Mass over volume: four hundred and seventy kilograms per cubic metre. In a large enough bath it would float. It is a ball of gas, puffed up by heat.' } ] },
        { k: 'tip', warn: true, h: 'Two slips with planets', wrong: 'The light drops by $1\\,\\%$, so the planet is $1\\,\\%$ as wide as the star.', strikeAt: 1,
          p: 'Areas go as the square: $\\sqrt{0.01}=0.1$, a tenth as wide. And if the orbit is tilted, the wobble shows only $m_p\\sin i$: the planet has at least that mass, perhaps more.',
          n: 'One per cent less light, so one per cent of the width? No. Light goes with area, so it is a tenth of the width. And if the orbit is tilted, the wobble shows only part of the speed. Without a transit, the mass you get is the least it can be.' },
      ] },

      { t: 'What is missing', sub: 'Weigh a whole galaxy', s: [
        { k: 'draw', h: 'Too fast at the edge',
          n: 'Now use the same scales on a galaxy. Something at distance r is held by the mass inside its orbit, so that mass is v squared r over G. Nearly all the stars are in the bright middle. So further out the speed should fall. In the nineteen seventies Vera Rubin measured it. The first curve was flat. So was the next one, and so were all of them.',
          items: [
            ...stars, say(215, 462, 'gas and stars, all at 220 km/s', { al: 'c', px: 18, at: 5 }), ring(215, 305, 158, NONE, { at: 0 }), rc.ax({ xt: [[8, '8'], [20, '20'], [30, '30']], yt: [[100, '100'], [200, '200']], at: 1 }), say(494, 122, 'speed in km/s', { px: 18, col: 'dim', at: 1 }), say(880, 474, 'distance from the middle in kpc', { al: 'r', px: 18, col: 'dim', at: 1 }),
            say(215, 140, '$M(r)=\\dfrac{v^2r}{G}$', { al: 'c', px: 23, col: 'lime', at: 1 }), path(Array.from({ length: 45 }, (_, i) => [rc.X(8 + i * 0.5), rc.Y(220 * Math.sqrt(8 / (8 + i * 0.5)))]), 'rose', { dash: [8, 7], at: 3, dur: 2 }), say(rc.X(24), rc.Y(88), 'expected', { al: 'c', px: 20, col: 'rose', at: 3 }),
            path(Array.from({ length: 61 }, (_, i) => [rc.X(i * 0.5), rc.Y(220 * (1 - Math.exp(-i * 0.5 / 1.8)))]), 'gold', { at: 5, dur: 3, w: 3.6 }), ...[2, 4, 6, 8, 11, 14, 17, 20, 23, 26, 30].map((x, i) => dot(rc.X(x), rc.Y(220 * (1 - Math.exp(-x / 1.8)) + (rnd(i) - 0.5) * 12), 5, 'gold2', { at: 5 + i * 0.12 })), say(rc.X(21), rc.Y(250), 'measured', { al: 'c', px: 21, col: 'gold', at: 5 }) ] },
        { k: 'pts', h: 'The sum at the edge', at: [1, 2, 3, 4], p: ['At $8$ kpc: $M=9.0\\times10^{10}\\,M_\\odot$', 'At $30$ kpc, same speed, $3.75$ times the distance: $3.4\\times10^{11}\\,M_\\odot$', 'Three quarters of it lie where almost nothing shines', 'Clusters of galaxies, and light bent by gravity, say the same'],
          n: 'Put in two hundred and twenty kilometres a second. Inside eight thousand parsecs there are ninety billion Suns. Go three point seven five times as far, at the same speed, and there is three point seven five times the mass. Nearly all the extra is dark. Clusters of galaxies agree, and so does light bent by gravity. There is five times as much dark matter as ordinary. Nobody knows what it is.' },
        { k: 'q', q: 'The rotation curve of a galaxy is flat far out. What does the mass inside radius $r$ do there?', qn: 'The rotation curve of a galaxy stays flat far out. What does the mass inside radius r do there?',
          o: ['it stays the same', 'it grows like $r$', 'it grows like $r^3$', 'it falls like $1/r$'], c: 1, a: 'It grows like $r$',
          w: ['$M=\\dfrac{v^2r}{G}$ with $v$ constant: $M\\propto r$', 'Staying the same gives $v\\propto1/\\sqrt r$, as for the planets', '$r^3$ is a ball of even density; mass inside can never fall as you go out'],
          an: 'It grows in step with r, because v squared is constant. If the mass stayed the same, the speed would fall, as it does for the planets.' },
        { k: 'tip', more: true, h: 'The virial theorem', p: 'Any bound system that keeps its size has $2E_{kin}+E_{pot}=0$. So $M\\approx\\dfrac{Rv^2}{G}$ weighs star clusters and clusters of galaxies, and the total is $E=-E_{kin}$: take energy away, and it moves faster.',
          n: 'For anything held together by its own gravity, twice the kinetic energy plus the potential energy is zero, on average. So R v squared over G weighs a whole swarm. And here\'s something odd: take energy away, and it shrinks and speeds up. That is what makes stars hot.' },
      ] },

      { t: 'One star, everything', sub: 'Put it together yourself', s: [
        { k: 'tip', h: 'Measure in Suns', p: '$L=R^2T^4$ in units of the Sun, $M=a^3/P^2$ in $M_\\odot$, AU and years. Write which units you use, and check that the answer is a sensible star.', n: 'Work in ratios to the Sun, and say so. There are no constants to look up, and you see at once whether the answer is a star or a mistake.' },
        { k: 'xq', ctx: 'Two stars circle each other in $20$ years, $10$ AU apart. Star A moves at $6.0$ km/s, star B at $9.0$ km/s. Their parallax is $0.050\'\'$. Star A has $m=4.70$ and $T=7000$ K. (Sun: $M=4.74$, $T=5772$ K)', ctxn: 'Two stars circle each other in twenty years, ten astronomical units apart. Star A moves at six kilometres a second, star B at nine. Their parallax is zero point zero five seconds of arc. Star A has magnitude four point seven and is at seven thousand kelvin. The Sun\'s absolute magnitude is four point seven four.',
          fig: [ring(765, 300, 64, 'dim', { w: 1.4 }), ring(765, 300, 96, 'dim', { w: 1.4 }), ...pair(765, 300, 64, 96, 0.8, { r: 16, col: 'gold2' }, { r: 11, col: 'gold' }, { at: 0 }), seg(758, 300, 772, 300, 'rose'), seg(765, 293, 765, 307, 'rose'), say(765, 428, 'inner: A, 6.0 km/s', { al: 'c', px: 18, col: 'gold2' }), say(765, 456, 'outer: B, 9.0 km/s', { al: 'c', px: 18, col: 'gold' })],
          parts: [
            { q: 'Find the mass of both stars together.', qn: 'Find their mass together.', m: 2, a: ['M1 $M_A+M_B=\\dfrac{a^3}{P^2}=\\dfrac{10^3}{20^2}$', 'A1 $2.5\\,M_\\odot$'], an: 'Ten cubed over twenty squared. Two and a half solar masses.' },
            { q: 'Find the mass of each.', qn: 'Find the mass of each.', m: 2, a: ['M1 $M_A v_A=M_Bv_B$, so $M_A:M_B=9:6$', 'A1 $M_A=1.5\\,M_\\odot$, $M_B=1.0\\,M_\\odot$'], w: 'The slower star is the heavier one.', an: 'The masses go the other way round from the speeds, nine to six. So A has one point five, and B has one. The slower one is heavier.' },
            { q: 'Find $M$ and $L$ for star A.', qn: 'Find the absolute magnitude of A, and its luminosity.', m: 3, a: ['B1 $d=\\dfrac{1}{0.050}=20$ pc', 'M1 $M=4.70-5\\log_{10}2=3.19$', 'A1 $L=10^{(4.74-3.19)/2.5}=4.2\\,L_\\odot$'], an: 'One over the parallax gives twenty parsecs. So the absolute magnitude is three point one nine. That beats the Sun by one point five five, a factor of four point two.' },
            { q: 'Find its radius.', qn: 'Find its radius.', m: 2, a: ['M1 $R=\\sqrt{4.2}\\left(\\dfrac{5772}{7000}\\right)^2$', 'A1 $1.4\\,R_\\odot$'], an: 'The root of four point two, times the temperature ratio squared: one point four times the Sun.' } ] },
        { k: 'sum', h: 'What a dot of light tells you', at: [0, 1, 2, 3, 4], p: ['Distance: $d=1/p$, with $p$ half the swing', 'True brightness: $m-M=5\\log_{10}(d/10\\text{ pc})$', 'Heat from colour, then size from $L=4\\pi R^2\\sigma T^4$', 'Mass from an orbit: $a^3/P^2$, or $v^2r/G$', 'Planets from a wobble and a blink; dark matter from flat curves'],
          n: 'Half the swing gives the distance. Distance and magnitude give the true power. Colour gives the heat, and heat with power gives the size. Anything in orbit gives the mass. And orbits that were too fast showed that most matter is dark. Next: what goes on inside a star, and what happens when its fuel runs out.' },
      ] },
    ],
  });
})();
