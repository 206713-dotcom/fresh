// OFM Physics topic 6: Gravitation (6.1 fields and potential, 6.2 orbits). Long video lesson for the whole topic. Format: beyond/FORMAT.md section 7.
// Colours: gravity and force rose, field g gold, potential blue, kinetic energy lime, total energy violet, velocity gold2.
(function () {
  'use strict';
  const PI = Math.PI, TAU = 2 * PI, f1 = x => (x < 0 ? '(' + x.toFixed(2) + ')' : x.toFixed(2));
  const range = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n));
  // an array of samples over P seconds → an expression in t that replays it, again and again (a cosine series)
  const U = P => `(t-${P.toFixed(4)}*floor(t/${P.toFixed(4)}))`;
  function replay(a, P, N) {
    const n = a.length - 1, out = []; for (let k = 0; k <= N; k++) { let s = 0; for (let i = 0; i <= n; i++) s += a[i] * Math.cos(k * PI * i / n) * (i === 0 || i === n ? .5 : 1); s *= (k ? 2 : 1) / n; if (!k) out.push(f1(s)); else if (Math.abs(s) > .04) out.push(`${f1(s)}*cos(${(k * PI / P).toFixed(4)}*${U(P)})`); } return '(' + out.join('+') + ')';
  }
  const play = (S, dt, N) => { const P = S.length * dt, pick = i => range(600, q => S[Math.round(q * (S.length - 1))][i]); return { P, x: replay(pick(0), P, N || 36), y: replay(pick(1), P, N || 36) }; };
  // a graph drawn with lines and words: axes (ax) and a curve (cv) in the box b {x, y, w, h, xr, yr}
  const gx = (b, x) => b.x + (x - b.xr[0]) / (b.xr[1] - b.xr[0]) * b.w, gy = (b, y) => b.y + b.h - (y - b.yr[0]) / (b.yr[1] - b.yr[0]) * b.h;
  const cv = (b, f, x0, x1, col, o) => ({ t: 'path', pts: range(200, q => { const x = x0 + q * (x1 - x0); return [gx(b, x), gy(b, f(x))]; }), col, w: 3, ...o });
  const ring = (x, y, r, col, o) => ({ t: 'circle', x, y, r, col, w: 1.6, dash: [6, 7], ...o });
  const EARTH = { fill: 'rgba(95,140,175,.32)', col: 'blue', w: 2.4 };
  // the flight of something let go at (x, y) from the planet's centre with velocity (u, v): stops on the ground (radius g), off the board, or after T seconds
  function fly(c, k, x, y, u, v, ground, T, hold) { const dt = .002, S = []; let t = 0; for (; t < T; t += dt) { const r = Math.hypot(x, y); if (r < ground || c[1] + y > 575 || c[1] + y < -40 || c[0] + x < -40 || c[0] + x > 1000) break; S.push([c[0] + x, c[1] + y]); const a = -k / (r * r * r); u += a * x * dt; v += a * y * dt; x += u * dt; y += v * dt; } const line = range(160, q => S[Math.round(q * (S.length - 1))]); for (let i = 0; i < (hold || 0) / dt; i++) S.push(S[S.length - 1]); return { line, ...play(S, dt) }; }
  // tunnels: the Earth on the board, a chord from one angle to another, and a ball swinging along it
  const TC = [480, 320], TR = 190, on = a => [TC[0] + TR * Math.cos(a * PI / 180), TC[1] - TR * Math.sin(a * PI / 180)];
  const tunnel = (a, b, o) => { const A = on(a), B = on(b); return { t: 'line', x1: A[0], y1: A[1], x2: B[0], y2: B[1], col: 'dim', w: 5, ...o }; };
  const drop = (a, b, col, o) => { const A = on(a), B = on(b), m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]; return { t: 'mover', x: `${m[0].toFixed(1)}+${(A[0] - m[0]).toFixed(1)}*cos(0.8*t)`, y: `${m[1].toFixed(1)}+${(A[1] - m[1]).toFixed(1)}*cos(0.8*t)`, r: 9, col, ...o }; };
  const KL = 90, LON = 185, TYO = 42, MORE = [[15, 130], [215, 325], [240, 20], [150, 300]];
  // g inside and outside: the probe is s radii from the centre
  const PS = '(1.15+1.1*cos(0.3*t))', PX = 210, PY = 320, PR = 100, GB = { x: 540, y: 140, w: 350, h: 320, xr: [0, 2.5], yr: [0, 1.12] }, gOf = s => s < 1 ? s : 1 / (s * s), HI = `((${PS}+1+abs(${PS}-1))/2)`, LO = `((${PS}+1-abs(${PS}-1))/2)`;
  // the well: V in units of GM/R, x in radii
  const W = { x: 80, y: 130, w: 800, h: 370, xr: [-6, 6], yr: [-1.62, 0] }, V = x => Math.abs(x) < 1 ? -(3 - x * x) / 2 : -1 / Math.abs(x), VX = '(3.1-2.1*cos(0.55*t))';
  const tang = (x, w, col, o) => { const s = (V(x + .001) - V(x - .001)) / .002; return { t: 'line', x1: gx(W, x - w), y1: gy(W, V(x) - s * w), x2: gx(W, x + w), y2: gy(W, V(x) + s * w), col, w: 4, ...o }; };
  // from the Earth to the Moon: V in MJ/kg, x as a fraction of the distance
  const M = { x: 110, y: 135, w: 740, h: 320, xr: [0, 1], yr: [-6, 0] }, VM = x => -(1.0365 / x + .012767 / (1 - x)), CX = '(0.2+0.392*(1-cos(0.42*t)))';
  const CA = [300, 335], cK = 110 * 110 * 175, c1 = fly(CA, cK, 0, -175, .5 * 110, 0, 135, 20, .8), c2 = fly(CA, cK, 0, -175, .83 * 110, 0, 135, 20, .8);
  const PA = [700, 300], pK = 130 * 130 * 85, p2 = fly(PA, pK, 85, 0, 0, 1.2 * 130, 10, TAU * 85 / 130 * Math.pow(1 / (2 - 1.44), 1.5)), p3 = fly(PA, pK, 85, 0, 0, Math.SQRT2 * 130, 10, 20, .6);
  // the satellite in the thin air: r falls from 165 to 92 in 12 s, and the angle keeps Kepler's third law
  const DU = U(12), DB = (1 - Math.pow(92 / 165, 1.5)) / 12, DQ = `(1-${DB.toFixed(5)}*${DU})`, Dr = `(165*${DQ}^0.66667)`, Dp = `(-${(.9 / DB).toFixed(3)}*ln(${DQ}))`, DX = `(240+${Dr}*cos(${Dp}))`, DY = `(320-${Dr}*sin(${Dp}))`, GROW = `(1/${DQ}^0.66667)`;
  const bar = (x, h, col, o) => ({ t: 'arrow', x1: x, y1: 255, x2: x, y2: `255${h < 0 ? '+' : '-'}${Math.abs(h)}*${GROW}`, col, w: 20, hs: .01, ...o });
  // Kepler: an ellipse, the Sun at its right-hand focus, the planet placed by Kepler's equation; n = part of the period gone
  const EA = 245, EE = .6, EB = EA * Math.sqrt(1 - EE * EE), EC = [330, 322], SUN = [EC[0] + EA * EE, EC[1]];
  const kep = n => { const m = TAU * n; let e = m; for (let i = 0; i < 60; i++) e -= (e - EE * Math.sin(e) - m) / (1 - EE * Math.cos(e)); return [EC[0] + EA * Math.cos(e), EC[1] - EB * Math.sin(e)]; };
  const KP = play(range(2000, kep), 11 / 2001), slice = (a, b) => [SUN].concat(range(40, q => kep(a + q * (b - a))));
  // a stone falling from two radii to one, for the first worked example
  const fall = (() => { const dt = .002, S = []; let y = 190, v = 0; while (y > 95) { S.push([750, 445 - y]); v += 240 * 9025 / (y * y) * dt * .25; y -= v * dt; } for (let i = 0; i < 350; i++) S.push([750, 350]); return play(S, dt); })();
  const orb = (x, y, r, w, p, o) => ({ t: 'mover', x: `${x}+${r}*cos(${w}*t+${p})`, y: `${y}-${r}*sin(${w}*t+${p})`, r: 7, ...o });
  // the tunnel again, with the angle
  const QC = [270, 318], QR = 190, QB = 95, QH = Math.sqrt(QR * QR - QB * QB), QX = `(${QC[0]}+${QH.toFixed(1)}*cos(0.7*t))`;

  BVL.add('ofm-t6', {
    title: 'Gravitation',
    intro: 'Why every straight tunnel through the Earth takes forty-two minutes, how deep the Earth\'s energy well is, and why a satellite speeds up when the air slows it down. Field and potential, orbits, escape speed and Kepler\'s laws, all from one inverse square law.',
    chapters: [
      { t: 'Forty-two minutes to anywhere', sub: 'A tunnel through the Earth', s: [
        { k: 'draw', h: 'Drop into a tunnel',
          n: "Imagine a straight tunnel from Kuala Lumpur to London, right through the Earth. Pump out the air, and make the walls perfectly smooth. Now drop in. With no engine, just gravity, you come to rest at the far end forty two minutes later. Try a shorter one, to Tokyo. Forty two minutes. Any straight tunnel, between any two places on Earth, takes forty two minutes.",
          items: [ { t: 'circle', x: TC[0], y: TC[1], r: TR, ...EARTH, at: 0 }, tunnel(KL, LON, { at: 0.4 }),
            { t: 'text', x: 480, y: 112, s: 'Kuala Lumpur', al: 'c', px: 18, at: 0.3 }, { t: 'text', x: on(LON)[0] - 12, y: on(LON)[1], s: 'London', al: 'r', px: 18, at: 0.4 },
            drop(KL, LON, 'gold2', { at: 2, until: 6 }), { t: 'text', x: 60, y: 460, s: '$42\\,\\text{min}$', col: 'gold', px: 30, at: 3 },
            tunnel(KL, TYO, { at: 4 }), { t: 'text', x: on(TYO)[0] + 12, y: on(TYO)[1] - 8, s: 'Tokyo', px: 18, at: 4 }, drop(KL, TYO, 'lime', { at: 4, until: 6 }), { t: 'text', x: 710, y: 460, s: '$42\\,\\text{min}$', col: 'lime', px: 30, at: 5 },
            ...MORE.map(c => tunnel(c[0], c[1], { at: 6 })), drop(KL, LON, 'gold2', { at: 6 }), drop(KL, TYO, 'lime', { at: 6 }), ...MORE.map((c, i) => drop(c[0], c[1], ['rose', 'violet', 'ink', 'gold'][i], { at: 6 })),
            { t: 'text', x: 720, y: 510, s: '(a uniform Earth)', col: 'dim', px: 17, at: 6 } ] },
        { k: 'pts', h: 'By the end you can', p: ['Find $g$ outside and inside a planet', 'Use potential to see what a climb costs', 'Work out orbits, escape speed and what drag does', 'Use Kepler\'s laws, and explain the forty-two minutes'], at: [0, 1, 1.3, 1.7],
          n: "To see why, you need the field inside a planet. On the way you'll meet orbits, comets, and a satellite that speeds up because something slows it down." } ] },

      { t: 'The pull of a planet', sub: 'Outside it, and inside it', s: [
        { k: 'draw', h: 'Is the Moon just a falling apple?',
          n: "Every mass pulls every other mass, along the line between them. Double the distance, and the pull drops to a quarter. Does the Moon obey the same rule as an apple? Newton checked. The Moon is sixty Earth radii away, so its gravity should be sixty squared times weaker. And how sharply does its path really bend? V squared over r gives two point seven millimetres per second squared, and so does the rule.",
          items: [ { t: 'circle', x: 150, y: 330, r: 44, ...EARTH, at: 0 }, { t: 'text', x: 150, y: 395, s: 'Earth', al: 'c', px: 18, at: 0 },
            { t: 'path', pts: range(50, q => { const a = -.5 + q * 1.0; return [150 + 620 * Math.cos(a), 330 - 620 * Math.sin(a) * .62]; }), col: 'dim', w: 1.6, dash: [6, 7], at: 2 },
            { t: 'mover', x: '150+620*cos(0.028*t-0.4)', y: '330-384.4*sin(0.028*t-0.4)', r: 13, col: 'ink', at: 0 }, { t: 'arrow', x1: '150+600*cos(0.028*t-0.4)', y1: '330-372*sin(0.028*t-0.4)', x2: '150+510*cos(0.028*t-0.4)', y2: '330-316*sin(0.028*t-0.4)', col: 'rose', w: 4, at: 0 },
            { t: 'arrow', x1: 196, y1: 330, x2: 285, y2: 330, col: 'rose', w: 4, at: 0, until: 4 }, { t: 'text', x: 800, y: 330, s: 'Moon', px: 18, at: 0.3 },
            { t: 'text', x: 480, y: 160, s: '$F = \\dfrac{Gm_1m_2}{r^2}$', col: 'rose', px: 30, al: 'c', at: 1 },
            { t: 'circle', x: 150, y: 262, r: 7, fill: 'red', col: 'red', at: 2 }, { t: 'text', x: 164, y: 250, s: 'apple: $9.81\\,\\text{m s}^{-2}$', px: 18, at: 2 },
            { t: 'brace', x1: 152, y1: 330, x2: 768, y2: 330, at: 4 }, { t: 'text', x: 530, y: 305, s: '$60$ Earth radii', col: 'dim', al: 'c', at: 4 },
            { t: 'text', x: 300, y: 398, s: 'rule: $\\dfrac{9.81}{60^2} = 2.7\\times10^{-3}\\,\\text{m s}^{-2}$', col: 'gold', px: 22, at: 4 }, { t: 'text', x: 300, y: 486, s: 'path: $\\dfrac{v^2}{r} = 2.7\\times10^{-3}\\,\\text{m s}^{-2}$', col: 'lime', px: 22, at: 6 } ] },
        { k: 'draw', h: 'Field strength, outside and inside',
          n: "The field, g, is the pull on each kilogram. Outside a planet it's G M over r squared, measured from the centre. Now go below the surface. The shells of rock further out pull you every way at once, and it all cancels. Only the ball of rock beneath your feet still counts. Its mass goes as r cubed. Divide by r squared, and g is proportional to r: a straight line, down to nothing at the centre.",
          items: [ { t: 'circle', x: PX, y: PY, r: PR, ...EARTH, at: 0 }, { t: 'circle', x: PX, y: PY, r: `${PR}*${LO}`, col: 'gold', fill: 'rgba(232,189,98,.28)', w: 2, at: 2 }, { t: 'circle', x: PX, y: PY, r: PR, col: 'gold', fill: 'rgba(232,189,98,.28)', w: 2, at: 0, until: 2 }, { t: 'circle', x: PX + 2.25 * PR, y: PY, r: 8, col: 'ink', fill: 'ink', at: 0, until: 2 }, { t: 'arrow', x1: PX + 2.25 * PR, y1: PY, x2: PX + 2.25 * PR - 95 / 5.06, y2: PY, col: 'rose', w: 4, at: 0, until: 2 },
            { t: 'mover', x: `${PX}+${PR}*${PS}`, y: PY, r: 9, col: 'ink', at: 2 }, { t: 'arrow', x1: `${PX}+${PR}*${PS}`, y1: PY, x2: `${PX}+${PR}*${PS}-95*${LO}/${HI}^2`, y2: PY, col: 'rose', w: 4, at: 2 },
            { t: 'text', x: PX, y: 455, s: 'gold: the rock that pulls', col: 'gold', al: 'c', px: 18, at: 1 },
            { t: 'arrow', x1: GB.x, y1: GB.y + GB.h, x2: GB.x + GB.w + 14, y2: GB.y + GB.h, col: 'dim', w: 2, hs: 10, at: 0 }, { t: 'arrow', x1: GB.x, y1: GB.y + GB.h, x2: GB.x, y2: GB.y - 14, col: 'dim', w: 2, hs: 10, at: 0 },
            { t: 'text', x: GB.x + 12, y: 125, s: '$g$', col: 'gold', at: 0 }, { t: 'text', x: GB.x + GB.w, y: 486, s: '$r$', al: 'r', at: 0 }, { t: 'text', x: gx(GB, 1), y: 486, s: '$R$', al: 'c', at: 0 }, { t: 'line', x1: gx(GB, 1), y1: gy(GB, 0), x2: gx(GB, 1), y2: gy(GB, 1), col: 'dim', w: 1.4, dash: [5, 6], at: 0 },
            cv(GB, gOf, 1, 2.5, 'gold', { at: 1, dur: 2 }), { t: 'text', x: 745, y: 250, s: '$g = \\dfrac{GM}{r^2}$', col: 'gold', px: 24, at: 1 }, cv(GB, gOf, 1, 0, 'lime', { at: 6, dur: 2 }), { t: 'text', x: 700, y: 420, s: '$g = g_0\\,\\dfrac{r}{R}$', col: 'lime', px: 24, at: 6 },
            { t: 'mover', x: `${GB.x}+${GB.w / 2.5}*${PS}`, y: `${GB.y + GB.h}-${(GB.h / 1.12).toFixed(2)}*${LO}/${HI}^2`, r: 8, at: 2 } ] },
        { k: 'eq', h: 'The most useful line in the topic', lines: ['g_0 = \\frac{GM}{R^2} \\;\\Rightarrow\\; GM = g_0R^2', 'r \\ge R:\\quad g = g_0\\,\\frac{R^2}{r^2}', 'r \\le R:\\quad g = \\frac{GM}{r^2}\\cdot\\frac{r^3}{R^3} = g_0\\,\\frac{r}{R}'], box: 0, at: [0, 2, 3], note: 'For the Earth $g_0 = 9.81\\,\\text{m s}^{-2}$ and $R = 6.37\\times10^6\\,\\text{m}$.',
          n: "At the surface, g is G M over R squared, so G M is g times R squared. Keep that one: you already know g and R. Outside, g falls as one over r squared. Inside, it's the surface value times r over R." },
        { k: 'q', q: 'At what height above the surface of a planet of radius $R$ is $g$ one ninth of its surface value?', qn: 'At what height above the surface of a planet is g one ninth of its surface value?',
          o: ['$2R$', '$3R$', '$8R$', '$9R$'], c: 0, a: 'At $r = 3R$, which is a height of $2R$',
          w: ['$g \\propto 1/r^2$, so a ninth of the field is at three times the distance: $r = 3R$', 'Height is measured from the ground: $3R - R = 2R$', '$3R$ is the distance from the centre', '$8R$ and $9R$ treat $g$ as $1/r$, not $1/r^2$'],
          an: "A, two radii up. A ninth of the field means three times the distance from the centre, and you started one radius out. B forgets that. C and D forget the square." } ] },

      { t: 'The well', sub: 'Potential, and what a climb costs', s: [
        { k: 'draw', h: 'A planet sits at the bottom of a well',
          n: "What does it cost to leave? Potential is energy per kilogram, and far away from everything we call it zero. Come nearer and you sink below zero: V is minus G M over r. Plot it, and the planet sits in a well. Standing on the ground, every kilogram of you is sixty two and a half million joules down. Where the wall is steeper, the field is stronger. G is the slope of the well.",
          items: [ { t: 'line', x1: 80, y1: gy(W, 0), x2: 880, y2: gy(W, 0), col: 'dim', w: 2, dash: [8, 7], at: 1 }, { t: 'text', x: 96, y: gy(W, 0) - 16, s: '$V = 0$, far away', col: 'dim', px: 18, at: 1 },
            cv(W, V, -6, 6, 'blue', { at: 2, dur: 3, w: 3.6 }), { t: 'text', x: 710, y: 290, s: '$V = -\\dfrac{GM}{r}$', col: 'blue', px: 26, at: 2 },
            { t: 'brace', x1: gx(W, -1), y1: 514, x2: gx(W, 1), y2: 514, at: 3 }, { t: 'text', x: gx(W, -1) - 12, y: 510, s: 'the planet', al: 'r', px: 18, at: 3 }, { t: 'mover', x: `${gx(W, 0)}+${(W.w / 12).toFixed(3)}*${VX}`, y: `${W.y}+${(W.h / 1.62).toFixed(2)}/${VX}`, r: 9, at: 3 },
            { t: 'text', x: gx(W, 1) + 22, y: gy(W, -1) + 8, s: 'ground: $-62.5\\,\\text{MJ kg}^{-1}$', px: 20, at: 4 }, { t: 'circle', x: gx(W, 1), y: gy(W, -1), r: 6, fill: 'ink', at: 4 },
            tang(-1.35, .38, 'gold', { at: 5 }), { t: 'text', x: gx(W, -1.35) - 26, y: gy(W, V(-1.35)) + 4, s: 'steep: strong $g$', col: 'gold', al: 'r', px: 19, at: 5 }, tang(-4.6, .9, 'gold', { at: 5.3 }), { t: 'text', x: gx(W, -4.6), y: gy(W, V(-4.6)) + 32, s: 'gentle: weak $g$', col: 'gold', al: 'c', px: 19, at: 5.3 },
            { t: 'text', x: 710, y: 465, s: '$g = -\\dfrac{dV}{dr}$', col: 'gold', px: 26, at: 6 } ] },
        { k: 'eq', h: 'Where $V = -GM/r$ comes from', lines: ['W = \\int_\\infty^r \\frac{GMm}{x^2}\\,dx = \\left[-\\frac{GMm}{x}\\right]_\\infty^r = -\\frac{GMm}{r}', 'V = \\frac{W}{m} = -\\frac{GM}{r}', '-\\frac{dV}{dr} = -\\frac{GM}{r^2}'], box: 1, at: [0, 1, 2], note: 'You hold the mass back as it comes in, so you do negative work.',
          n: "Carry a mass in from infinity, holding it back against the pull, and add up force times distance: minus G M m over r. Divide by m, and that's the potential. Differentiate, and the field comes back. The minus sign says it points inwards." },
        { k: 'tip', warn: true, h: 'When $mgh$ stops working', wrong: 'A rocket climbs $1000\\,\\text{km}$, so it gains $mgh$.', strikeAt: 1, pAt: 2, p: '$g$ falls on the way up. Use $\\Delta U = m\\,\\Delta V = GMm\\left(\\dfrac1{r_1} - \\dfrac1{r_2}\\right)$. Here $mgh$ is $16\\%$ too big.',
          n: "The common mistake: a rocket climbs a thousand kilometres, so it gains m g h. It doesn't. G gets weaker on the way up, so that's sixteen percent too big. For a big change of height, use the difference in potential." },
        { k: 'calc', h: 'A stone from space', q: 'A stone is let go from rest at a height $R$ above the Earth. Ignoring the air, how fast does it hit the ground? ($g_0 = 9.81\\,\\text{m s}^{-2}$, $R = 6.37\\times10^6\\,\\text{m}$)',
          qn: 'A stone is let go from rest one Earth radius above the ground. Ignoring the air, how fast does it hit?',
          fig: [ { t: 'circle', x: 750, y: 445, r: 90, ...EARTH }, { t: 'mover', x: fall.x, y: fall.y, r: 9 }, ring(750, 445, 190, 'dim', {}), { t: 'brace', x1: 850, y1: 445, x2: 850, y2: 355 }, { t: 'text', x: 862, y: 405, s: '$R$' }, { t: 'brace', x1: 850, y1: 350, x2: 850, y2: 258 }, { t: 'text', x: 862, y: 300, s: '$R$' } ].filter(i => i.dash === undefined || i.t !== 'circle'),
          steps: [
            { s: '$\\tfrac12v^2 = V(2R) - V(R) = \\dfrac{GM}{R} - \\dfrac{GM}{2R} = \\dfrac{GM}{2R}$', why: 'energy per kilogram; it starts at $r = 2R$', n: "Work per kilogram. It falls from two R to R, so it gains G M over R minus G M over two R, which is half of G M over R." },
            { s: '$GM = g_0R^2 \\;\\Rightarrow\\; v = \\sqrt{g_0R}$', why: 'the useful line', n: "Swap G M for g R squared, and v is just root g R." },
            { s: '$v = \\sqrt{(9.81)(6.37\\times10^6)} = 7.91\\,\\text{km s}^{-1}$', why: 'constant $g$ would give $11.2\\,\\text{km s}^{-1}$', n: "Seven point nine one kilometres per second. With a constant g you'd have said eleven point two. Remember seven point nine. It's coming back." } ] },
        { k: 'draw', h: 'Two wells and a ridge',
          n: "Between the Earth and the Moon there are two wells, side by side. Climb out of the big one, and the slope gets gentler. Nine tenths of the way across, the two pulls cancel, and the field is zero. But look at the potential there. It's the top of a ridge, and still far below zero. Cross it at any speed at all, and you fall to the Moon.",
          items: [ { t: 'line', x1: M.x, y1: gy(M, 0), x2: M.x + M.w + 30, y2: gy(M, 0), col: 'dim', w: 2, dash: [8, 7], at: 0 }, { t: 'text', x: M.x + 190, y: gy(M, 0) + 18, s: '$V = 0$', col: 'dim', px: 18, at: 0 }, { t: 'arrow', x1: M.x, y1: M.y + M.h, x2: M.x, y2: M.y - 14, col: 'dim', w: 2, hs: 10, at: 0 }, ...[-2, -4].flatMap(v => [{ t: 'text', x: M.x - 10, y: gy(M, v), s: String(v).replace('-', '−'), col: 'dim', al: 'r', px: 17, at: 0 }, { t: 'line', x1: M.x - 4, y1: gy(M, v), x2: M.x + 4, y2: gy(M, v), col: 'dim', w: 1.6, at: 0 }]), { t: 'text', x: M.x + 14, y: 116, s: '$V$ / MJ kg$^{-1}$', col: 'dim', px: 17, at: 0 },
            cv(M, VM, .1745, .99547, 'blue', { at: 0, dur: 3, w: 3.6 }), { t: 'circle', x: M.x, y: 490, r: 24, ...EARTH, at: 0 }, { t: 'circle', x: M.x + M.w, y: 490, r: 8, fill: 'dim', col: 'ink', at: 0 }, { t: 'text', x: M.x + 36, y: 490, s: 'Earth', px: 18, at: 0 }, { t: 'text', x: M.x + M.w - 20, y: 490, s: 'Moon', px: 18, al: 'r', at: 0 },
            { t: 'mover', x: `${M.x}+${M.w}*${CX}`, y: `${M.y}+${(M.h / 6).toFixed(3)}*(1.0365/${CX}+0.012767/(1-${CX}))`, r: 9, at: 1 },
            { t: 'circle', x: gx(M, .9), y: gy(M, VM(.9)), r: 11, col: 'gold', at: 2 }, { t: 'line', x1: gx(M, .9), y1: gy(M, VM(.9)) + 12, x2: gx(M, .9), y2: 470, col: 'gold', w: 1.6, dash: [5, 6], at: 2 }, { t: 'text', x: gx(M, .9) - 14, y: 330, s: '$g = 0$ at $0.90$ of the way', col: 'gold', al: 'r', at: 2 }, { t: 'text', x: gx(M, .9) - 14, y: 375, s: '$V = -1.28\\,\\text{MJ kg}^{-1}$, not zero', col: 'blue', al: 'r', at: 4 } ] },
        { k: 'q', q: 'Two stars, each of mass $M$, are a distance $d$ apart. A dust grain sits midway between them. The energy per kilogram needed to take it right away from both is', qn: 'Two equal stars, each of mass M, are a distance d apart, with a dust grain midway between them. How much energy per kilogram takes it right away from both?',
          o: ['$0$', '$\\dfrac{2GM}{d}$', '$\\dfrac{4GM}{d}$', '$\\dfrac{8GM}{d^2}$'], c: 2, a: '$V = 2\\times\\left(-\\dfrac{GM}{d/2}\\right) = -\\dfrac{4GM}{d}$, so $\\dfrac{4GM}{d}$ is needed',
          w: ['Potentials are numbers, so they add: each star gives $-\\dfrac{GM}{d/2}$', '$0$ mixes up field and potential: only the field cancels', '$2GM/d$ counts one star, or uses $d$ for $d/2$', '$8GM/d^2$ is a field, not an energy per kilogram'],
          an: "C. Potentials are just numbers, so they add. Each star gives minus two G M over d, four in all. A is the trap: the fields cancel, but the grain is still at the bottom of two wells. D isn't even an energy." } ] },

      { t: 'Falling, and missing', sub: 'Orbits', s: [
        { k: 'draw', h: 'Newton\'s cannon',
          n: "Put a cannon on a mountain, high above the air. Fire gently, and the ball curves down to the ground. Fire harder, and it lands further round. At one particular speed it falls exactly as fast as the ground curves away, and it never lands. That's an orbit: falling, and missing.",
          items: [ { t: 'circle', x: CA[0], y: CA[1], r: 135, ...EARTH, at: 0 }, { t: 'path', pts: [[262, 206], [292, 168], [308, 168], [338, 206]], col: 'ink', fill: 'rgba(159,179,164,.5)', w: 2, at: 0 }, { t: 'line', x1: 296, y1: 160, x2: 318, y2: 160, col: 'ink', w: 8, at: 0 },
            { t: 'path', pts: c1.line, col: 'rose', w: 2, dash: [6, 6], at: 1 }, { t: 'mover', x: c1.x, y: c1.y, r: 8, col: 'rose', at: 1, until: 4 }, { t: 'path', pts: c2.line, col: 'gold', w: 2, dash: [6, 6], at: 2 }, { t: 'mover', x: c2.x, y: c2.y, r: 8, col: 'gold', at: 2, until: 4 },
            ring(300, 335, 175, 'lime', { at: 3, dur: 3 }), { t: 'mover', x: '300+175*sin(0.6286*t)', y: '335-175*cos(0.6286*t)', r: 9, col: 'lime', at: 3 },
            { t: 'text', x: 560, y: 190, s: 'too slow: it lands', col: 'rose', at: 1 }, { t: 'text', x: 560, y: 230, s: 'faster: lands further round', col: 'gold', at: 2 }, { t: 'text', x: 560, y: 270, s: 'just right: it never lands', col: 'lime', at: 3 },
            { t: 'arrow', x1: '300+175*sin(0.6286*t)', y1: '335-175*cos(0.6286*t)', x2: '300+105*sin(0.6286*t)', y2: '335-105*cos(0.6286*t)', col: 'rose', w: 4, at: 3 }, { t: 'text', x: 560, y: 350, s: 'falling, and missing', px: 24, at: 4 } ] },
        { k: 'tip', h: 'Why astronauts float', p: 'Not "there is no gravity": at $400\\,\\text{km}$, $g$ is still $8.7\\,\\text{m s}^{-2}$. Write: "The astronaut and the station fall with the same acceleration, so there is no normal force between them."',
          n: "Exam tip: never write that there's no gravity in a space station. It's nearly nine tenths of ours. Write that the astronaut and the station fall with the same acceleration, so the floor doesn't push." },
        { k: 'eq', h: 'Speed and period', lines: ['\\frac{GMm}{r^2} = \\frac{mv^2}{r} \\;\\Rightarrow\\; v = \\sqrt{\\frac{GM}{r}}', 'T = \\frac{2\\pi r}{v}', 'T^2 = \\frac{4\\pi^2}{GM}\\,r^3'], box: 2, at: [0, 2, 3], note: 'Just above the ground: $v = \\sqrt{g_0R} = 7.91\\,\\text{km s}^{-1}$.',
          n: "Gravity is the centripetal force, so v is root G M over r. Your mass cancels, and a higher orbit is a slower one. One lap is two pi r over v. Square it, and T squared goes as r cubed: that's Kepler's third law." },
        { k: 'draw', h: 'Hanging over one spot',
          n: "Look down on the north pole. A satellite two Earth radii out goes round six times a day. Further out, the way is longer and the speed is lower. At about six point six radii, one lap takes exactly a day. Put it above the equator, going west to east with the ground, and it hangs over one spot: geostationary.",
          items: [ { t: 'circle', x: 270, y: 322, r: 29, ...EARTH, at: 0 }, ring(270, 322, 58, 'rose', { at: 1 }), orb(270, 322, 58, 2.11, 0, { col: 'rose', at: 1 }), ring(270, 322, 191, 'lime', { at: 3 }),
            { t: 'arrow', x1: '270+29*cos(0.35*t)', y1: '322-29*sin(0.35*t)', x2: '270+191*cos(0.35*t)', y2: '322-191*sin(0.35*t)', col: 'lime', w: 1.6, hs: .01, at: 3 }, orb(270, 322, 191, .35, 0, { col: 'lime', r: 9, at: 3 }), orb(270, 322, 29, .35, 0, { col: 'gold2', r: 5, at: 3 }),
            { t: 'text', x: 530, y: 170, s: '$r = 2R$: $\\;T = 4\\,\\text{h}$', col: 'rose', px: 24, at: 1 }, { t: 'text', x: 530, y: 225, s: '$r = 6.6R$: $\\;T = 24\\,\\text{h}$', col: 'lime', px: 24, at: 3 },
            { t: 'text', x: 530, y: 320, s: 'Geostationary means all of:', at: 4 }, { t: 'text', x: 550, y: 360, s: 'circular, above the equator', col: 'dim', at: 4.2 }, { t: 'text', x: 550, y: 395, s: 'west to east', col: 'dim', at: 4.5 }, { t: 'text', x: 550, y: 430, s: 'period $24\\,\\text{h}$', col: 'dim', at: 4.8 } ] },
        { k: 'calc', h: 'A weather satellite for Mars', q: 'A day on Mars lasts $8.86\\times10^4\\,\\text{s}$. How high must a satellite be to hang over one spot on Mars? ($GM = 4.28\\times10^{13}\\,\\text{m}^3\\,\\text{s}^{-2}$, radius $3.39\\times10^6\\,\\text{m}$)',
          qn: 'A day on Mars lasts eighty eight thousand six hundred seconds. How high must a satellite be to hang over one spot on Mars?',
          fig: [ { t: 'circle', x: 755, y: 300, r: 27, col: 'rose', fill: 'rgba(246,165,138,.3)', w: 2.4 }, ring(755, 300, 160, 'lime', {}), { t: 'arrow', x1: '755+27*cos(0.35*t)', y1: '300-27*sin(0.35*t)', x2: '755+160*cos(0.35*t)', y2: '300-160*sin(0.35*t)', col: 'lime', w: 1.6, hs: .01 }, orb(755, 300, 160, .35, 0, { col: 'lime', r: 9 }),
            { t: 'text', x: 755, y: 485, s: '$r = 6.0$ Mars radii', col: 'lime', al: 'c', step: 2 } ],
          steps: [
            { s: '$T = 8.86\\times10^4\\,\\text{s}$, above the equator', why: 'one lap in one Martian day', n: "It must go round once in a Martian day, above the equator." },
            { s: '$r^3 = \\dfrac{GMT^2}{4\\pi^2} = 8.51\\times10^{21}\\,\\text{m}^3$', why: "Kepler's third law, turned round", n: "Turn Kepler's third law round. R cubed is G M T squared over four pi squared: eight point five one times ten to the twenty one." },
            { s: '$r = 2.04\\times10^7\\,\\text{m}$', why: 'cube root', n: "The cube root is two point zero four times ten to the seven metres, six Mars radii." },
            { s: '$h = r - R = 1.70\\times10^7\\,\\text{m}$', why: '$r$ runs from the centre', n: "That's from the centre. Take off the radius, and it's seventeen thousand kilometres up. Mars's moon Phobos is lower than that, so it laps the planet three times a day." } ] },
        { k: 'q', q: 'Satellite B orbits at $9$ times the radius of satellite A, round the same planet. Compared with A, B has', qn: 'Satellite B orbits at nine times the radius of satellite A, round the same planet. How do its speed and period compare?',
          o: ['$\\tfrac13$ of the speed and $9$ times the period', '$\\tfrac13$ of the speed and $27$ times the period', '$\\tfrac19$ of the speed and $81$ times the period', '$3$ times the speed and $3$ times the period'], c: 1, a: '$v \\propto r^{-1/2}$ gives $\\tfrac13$; $T \\propto r^{3/2}$ gives $27$',
          w: ['$\\sqrt9 = 3$, so the speed is a third', '$9$ times as far at a third of the speed takes $27$ times as long', 'A forgets that B is slower as well as further out', 'D thinks a bigger orbit needs more speed'],
          an: "B. Speed goes as one over root r, so a third. Nine times as far, at a third of the speed, takes twenty seven times as long. A forgets that B is slower too. D thinks a bigger orbit needs more speed." } ] },

      { t: 'The energy of an orbit', sub: 'Drag, a push, and escape', s: [
        { k: 'draw', h: 'The air slows it, so it speeds up',
          n: "A low satellite skims the top of the air, and the air drags on it. So it slows down? No. Watch. It sinks, and goes round faster and faster. In a circular orbit, K is G M m over two r, and U is minus twice as much. So when drag takes one joule, the fall gives back two. One is lost to the air, and the other goes into speed.",
          items: [ { t: 'circle', x: 240, y: 320, r: 95, col: 'rgba(140,200,255,.25)', fill: 'rgba(140,200,255,.1)', w: 1, at: 0 }, { t: 'circle', x: 240, y: 320, r: 76, ...EARTH, at: 0 }, ring(240, 320, 165, 'dim', { at: 0 }), { t: 'mover', x: DX, y: DY, r: 9, at: 0 },
            { t: 'line', x1: 540, y1: 255, x2: 900, y2: 255, col: 'dim', w: 2, at: 4 }, { t: 'text', x: 530, y: 255, s: '$0$', col: 'dim', al: 'r', px: 18, at: 4 },
            bar(600, 62, 'lime', { at: 0 }), bar(720, -124, 'blue', { at: 0 }), bar(840, -62, 'violet', { at: 0 }),
            { t: 'text', x: 600, y: 285, s: '$K$', col: 'lime', al: 'c', px: 24, at: 0.5 }, { t: 'text', x: 720, y: 225, s: '$U$', col: 'blue', al: 'c', px: 24, at: 0.5 }, { t: 'text', x: 840, y: 225, s: '$E$', col: 'violet', al: 'c', px: 24, at: 0.5 },
            { t: 'text', x: 600, y: 348, s: '$\\dfrac{GMm}{2r}$', col: 'lime', al: 'c', px: 20, at: 4 }, { t: 'text', x: 720, y: 160, s: '$-\\dfrac{GMm}{r}$', col: 'blue', al: 'c', px: 20, at: 4 }, { t: 'text', x: 840, y: 160, s: '$-\\dfrac{GMm}{2r}$', col: 'violet', al: 'c', px: 20, at: 5 },
            { t: 'text', x: 240, y: 124, s: 'drag $-1$, gravity $+2$, speed $+1$', col: 'gold', al: 'c', at: 6 } ] },
        { k: 'eq', h: 'Three energies, one rule', lines: ['K = \\tfrac12mv^2 = \\frac{GMm}{2r}', 'U = -\\frac{GMm}{r}', 'E = K + U = -\\frac{GMm}{2r} = -K'], box: 2, at: [0, 1, 1.5], note: '$E < 0$: the satellite is bound to the planet.',
          n: "In symbols: K is half m v squared, with v squared equal to G M over r. Add U, and the total is minus K. A negative total means it's bound: it can't get away without help." },
        { k: 'q', q: 'A satellite in a circular orbit has total energy $-30\\,\\text{GJ}$. Drag slowly takes $1\\,\\text{GJ}$ from it. Its kinetic energy is now', qn: 'A satellite in a circular orbit has a total energy of minus thirty gigajoules. Drag slowly takes one gigajoule from it. What is its kinetic energy now?',
          o: ['$29\\,\\text{GJ}$', '$30\\,\\text{GJ}$', '$31\\,\\text{GJ}$', '$62\\,\\text{GJ}$'], c: 2, a: '$E = -31\\,\\text{GJ}$, so $K = -E = 31\\,\\text{GJ}$',
          w: ['Losing energy makes $E$ more negative: $-31\\,\\text{GJ}$', '$29$ takes the loss straight off $K$, as if it stayed at the same height', '$30$ was the value before', '$62$ is the size of $U = 2E$'],
          an: "C, thirty one. The total drops to minus thirty one, and K is the same size without the minus sign. A takes the loss off the kinetic energy, as you would for a car. But a car can't fall." },
        { k: 'draw', h: 'Give it a push instead',
          n: "Now push a satellite forwards. At circular speed, it circles. Twenty percent more, and the orbit stretches into an ellipse. At root two times the circular speed, its kinetic energy exactly pays for the climb out of the well. The total is zero, and it never comes back. From the ground that escape speed is root two g R: eleven point two kilometres per second.",
          items: [ { t: 'circle', x: PA[0], y: PA[1], r: 48, ...EARTH, at: 0 }, { t: 'arrow', x1: 785, y1: 300, x2: 785, y2: 375, col: 'gold2', w: 4, at: 0.3, until: 1 }, ring(PA[0], PA[1], 85, 'lime', { at: 1 }), { t: 'mover', x: '700+85*cos(1.529*t)', y: '300+85*sin(1.529*t)', r: 8, col: 'lime', at: 1 },
            { t: 'path', pts: p2.line, col: 'gold', w: 2, dash: [6, 6], at: 2, dur: 2 }, { t: 'mover', x: p2.x, y: p2.y, r: 8, col: 'gold', at: 2 }, { t: 'path', pts: p3.line, col: 'rose', w: 2, dash: [6, 6], at: 3, dur: 2 }, { t: 'mover', x: p3.x, y: p3.y, r: 8, col: 'rose', at: 3 },
            { t: 'text', x: 60, y: 150, s: '$v_c = \\sqrt{\\dfrac{GM}{r}}$: circle', col: 'lime', px: 22, at: 1 }, { t: 'text', x: 60, y: 225, s: '$1.2\\,v_c$: ellipse, $E < 0$', col: 'gold', px: 22, at: 2 }, { t: 'text', x: 60, y: 285, s: '$\\sqrt2\\,v_c$: gone, $E = 0$', col: 'rose', px: 22, at: 3 },
            { t: 'text', x: 60, y: 375, s: '$\\tfrac12mv^2 - \\dfrac{GMm}{R} = 0$', px: 22, at: 4 }, { t: 'text', x: 60, y: 460, s: '$v_{\\text{esc}} = \\sqrt{2g_0R} = 11.2\\,\\text{km s}^{-1}$', col: 'rose', px: 24, at: 5 } ] } ] },

      { t: 'Ellipses', sub: 'Kepler, and a comet', s: [
        { k: 'draw', h: 'Equal areas in equal times',
          n: "Bound orbits are ellipses, with the Sun at one focus. Far out, a planet crawls. Near the Sun, it races. Draw the line from the Sun to the planet, and in equal times it sweeps out equal areas. Why? Gravity pulls straight towards the Sun, so it can't change the angular momentum. At the two ends, that says r times v is the same.",
          items: [ { t: 'path', pts: range(120, q => [EC[0] + EA * Math.cos(TAU * q), EC[1] - EB * Math.sin(TAU * q)]), col: 'dim', w: 2, at: 0, dur: 2 }, { t: 'circle', x: SUN[0], y: SUN[1], r: 15, fill: 'gold', col: 'gold2', at: 0 }, { t: 'text', x: SUN[0] - 12, y: SUN[1] + 42, s: 'Sun', col: 'gold', al: 'r', px: 18, at: 0 },
            { t: 'path', pts: slice(-.06, .06), close: true, fill: 'rgba(246,165,138,.35)', col: 'rose', w: 2, at: 3 }, { t: 'path', pts: slice(.44, .56), close: true, fill: 'rgba(140,200,255,.3)', col: 'blue', w: 2, at: 3.4 },
            { t: 'arrow', x1: SUN[0], y1: SUN[1], x2: KP.x, y2: KP.y, col: 'ink', w: 2, hs: .01, at: 0 }, { t: 'mover', x: KP.x, y: KP.y, r: 10, at: 0 },
            { t: 'text', x: 620, y: 170, s: 'same time, same area', px: 22, at: 3.6 }, { t: 'text', x: 620, y: 250, s: '$\\dfrac{dA}{dt} = \\tfrac12r^2\\omega = \\dfrac{L}{2m}$', col: 'gold', px: 24, at: 5 }, { t: 'text', x: 620, y: 350, s: '$r_pv_p = r_av_a$', col: 'gold', px: 26, at: 6 }, { t: 'text', x: 620, y: 395, s: '$p$: nearest, $\\;a$: furthest', col: 'dim', px: 18, at: 6 } ] },
        { k: 'eq', h: 'Swap $r$ for $a$', lines: ['2a = r_p + r_a', 'T^2 = \\frac{4\\pi^2}{GM}\\,a^3, \\qquad E = -\\frac{GMm}{2a}', 'v^2 = GM\\left(\\frac2r - \\frac1a\\right)'], box: 2, at: [0, 1, 2], note: 'For a circle, $a = r$, and you get $v^2 = GM/r$ back.',
          n: "The long axis of the ellipse is two a. Put a where r was, and the formulas for the period and the energy still hold. Write that energy out at any point, and you get the vis viva equation: the speed at any distance." },
        { k: 'q', q: 'Satellite X moves on a circle of radius $a$. An identical satellite Y moves on a long ellipse of semi-major axis $a$ round the same planet. Which do they share?', qn: 'Satellite X moves on a circle of radius a. An identical satellite Y moves on a long ellipse whose semi major axis is also a. What do they share?',
          o: ['the same speed at every moment', 'the same period, but different energies', 'the same period and the same total energy', 'the same angular momentum'], c: 2, a: 'The same period and the same total energy',
          w: ['$T$ and $E = -\\dfrac{GMm}{2a}$ depend only on $a$, not on the shape', 'Y races at one end and crawls at the other, so not the same speed', 'For the same $a$, a thinner ellipse has less angular momentum'],
          an: "C. Period and energy depend only on a, not on how thin the ellipse is. A can't be right, because Y speeds up and slows down. And a thinner ellipse has less angular momentum." },
        { k: 'calc', h: 'A comet every 27 years', q: 'A comet comes back every $27$ years. At its nearest it is $0.50\\,\\text{AU}$ from the Sun. How far out does it go, and how fast is it moving at its nearest? (The Earth, at $1\\,\\text{AU}$, moves at $29.8\\,\\text{km s}^{-1}$.)',
          qn: "A comet comes back every twenty seven years. At its nearest it is half as far from the Sun as the Earth is. How far out does it go, and how fast is it moving at its nearest?",
          fig: [ { t: 'path', pts: range(120, q => [745 + 162 * Math.cos(TAU * q), 300 - 162 * .329 * Math.sin(TAU * q)]), col: 'dim', w: 2 }, { t: 'circle', x: 745 + 162 * .9444, y: 300, r: 5, fill: 'gold', col: 'gold2' }, { t: 'circle', x: 745 + 162 * .9444, y: 300, r: 18, col: 'blue', w: 1.6 }, { t: 'text', x: 940, y: 236, s: "Earth's orbit", col: 'blue', al: 'r', px: 17 },
            { t: 'brace', x1: 583, y1: 380, x2: 907, y2: 380, step: 1 }, { t: 'text', x: 745, y: 402, s: '$2a = 18\\,\\text{AU}$', al: 'c', step: 1 }, { t: 'text', x: 720, y: 300, s: '$17.5\\,\\text{AU}$', col: 'gold', al: 'c', step: 1 } ],
          steps: [
            { s: '$T^2 = a^3$ in years and AU: $\\;a = 27^{2/3} = 9.0\\,\\text{AU}$', why: 'compare with the Earth, and $GM$ cancels', n: "Compare it with the Earth. In years and astronomical units, T squared equals a cubed. So a is twenty seven to the two thirds, which is nine." },
            { s: '$r_a = 2a - r_p = 18 - 0.50 = 17.5\\,\\text{AU}$', why: '$a$ is half the long axis', n: "The long axis is eighteen, less the half: seventeen and a half. That's nearly out to Uranus." },
            { s: '$\\dfrac{v^2}{v_E^2} = \\dfrac2r - \\dfrac1a = \\dfrac2{0.50} - \\dfrac19 = 3.89$', why: 'vis-viva divided by $v_E^2 = GM/(1\\,\\text{AU})$', n: "Divide vis viva by the same thing for the Earth, and G M goes. Two over a half, minus a ninth, is three point eight nine." },
            { s: '$v = 29.8\\sqrt{3.89} = 58.8\\,\\text{km s}^{-1}$', why: 'at the far end: $58.8 \\div 35 = 1.7\\,\\text{km s}^{-1}$', n: "So fifty eight point eight kilometres per second. At the far end it's thirty five times further away, so thirty five times slower: one point seven." } ] } ] },

      { t: 'Olympiad corner and exam practice', sub: 'The tunnel, two stars and a satellite', s: [
        { k: 'draw', h: 'Why forty-two minutes?',
          n: "Back to the tunnel. Inside the Earth, the pull is g times r over R, towards the centre. Only the part along the tunnel speeds you up, and that's g times x over R, where x is your distance from the middle. The length of the tunnel is nowhere in it. A pull towards the middle, proportional to x: that's simple harmonic motion, and its period doesn't care how far you swing.",
          items: [ { t: 'circle', x: QC[0], y: QC[1], r: QR, ...EARTH, at: 0 }, { t: 'line', x1: QC[0] - QH, y1: QC[1] + QB, x2: QC[0] + QH, y2: QC[1] + QB, col: 'dim', w: 6, at: 0 }, { t: 'circle', x: QC[0], y: QC[1], r: 4, fill: 'ink', at: 0 }, { t: 'line', x1: QC[0], y1: QC[1], x2: QC[0], y2: QC[1] + QB, col: 'dim', w: 1.6, dash: [5, 6], at: 0 },
            { t: 'arrow', x1: QC[0], y1: QC[1], x2: QX, y2: QC[1] + QB, col: 'dim', w: 1.6, hs: .01, at: 0 }, { t: 'arrow', x1: QX, y1: QC[1] + QB, x2: `${QX}+0.62*(${QC[0]}-${QX})`, y2: QC[1] + QB - .62 * QB, col: 'rose', w: 4, at: 0 }, { t: 'mover', x: QX, y: QC[1] + QB, r: 10, at: 0 },
            { t: 'arrow', x1: QX, y1: QC[1] + QB + 20, x2: `${QX}+0.62*(${QC[0]}-${QX})`, y2: QC[1] + QB + 20, col: 'gold', w: 4, at: 0 }, { t: 'text', x: 530, y: 440, s: 'gold: the part along the tunnel', col: 'gold', px: 18, at: 2 }, { t: 'text', x: 530, y: 475, s: '$x$: distance from the middle', col: 'dim', px: 18, at: 2.5 },
            { t: 'text', x: 530, y: 165, s: 'pull: $\\;g_0\\,\\dfrac rR$', col: 'rose', px: 24, at: 1 }, { t: 'text', x: 530, y: 255, s: 'along it: $\\;g_0\\,\\dfrac rR\\cdot\\dfrac xr = \\dfrac{g_0}R\\,x$', col: 'gold', px: 24, at: 2 }, { t: 'text', x: 530, y: 350, s: '$a = -\\omega^2x,\\;\\; \\omega^2 = \\dfrac{g_0}R$', col: 'lime', px: 26, at: 4 } ] },
        { k: 'eq', h: 'The same for every tunnel', lines: ['T = 2\\pi\\sqrt{\\frac{R}{g_0}} = 2\\pi\\sqrt{\\frac{6.37\\times10^6}{9.81}} = 5060\\,\\text{s}', '\\tfrac12T = 2530\\,\\text{s} = 42\\,\\text{min}'], box: 1, at: [0, 1], note: 'A satellite skimming the ground takes the same $5060\\,\\text{s}$ a lap. Through the centre, your top speed is $\\sqrt{g_0R} = 7.91\\,\\text{km s}^{-1}$.',
          n: "Two pi root R over g is five thousand and sixty seconds, there and back. One way is half of that: forty two minutes. Through the centre your top speed is seven point nine one again, level with a satellite skimming the ground overhead." },
        { k: 'tip', oly: true, h: 'Two stars, one clock', p: 'Two stars circle their centre of mass in step. $\\dfrac{Gm_1m_2}{d^2} = m_1\\omega^2r_1$ with $r_1 = \\dfrac{m_2d}{m_1 + m_2}$ gives $T^2 = \\dfrac{4\\pi^2d^3}{G(m_1 + m_2)}$. $d$ is the separation, not either star\'s own radius.',
          n: "Two stars circle their centre of mass in step, the heavier one on the smaller circle. Kepler's third law still holds, with the total mass, and the distance between the stars. That's how stars are weighed." },
        { k: 'xq', ctx: 'A satellite of mass $1200\\,\\text{kg}$ is in a circular orbit of radius $7.00\\times10^6\\,\\text{m}$ round the Earth. ($GM = 3.98\\times10^{14}\\,\\text{m}^3\\,\\text{s}^{-2}$)',
          ctxn: 'A satellite of twelve hundred kilograms is in a circular orbit of radius seven million metres round the Earth.',
          parts: [
            { q: 'Find its speed and its period.', m: 3, a: ['M1 $\\dfrac{GMm}{r^2} = \\dfrac{mv^2}{r}$, so $v = \\sqrt{\\dfrac{GM}{r}}$', 'A1 $v = 7.54\\times10^3\\,\\text{m s}^{-1}$', 'A1 $T = \\dfrac{2\\pi r}{v} = 5.83\\times10^3\\,\\text{s}$'],
              an: "The method mark is gravity as the centripetal force. Then seven point five four kilometres per second, and five thousand eight hundred and thirty seconds, about ninety seven minutes." },
            { q: 'Find its total energy.', m: 2, a: ['M1 $E = K + U = -\\dfrac{GMm}{2r}$', 'A1 $E = -3.41\\times10^{10}\\,\\text{J}$'], w: 'The minus sign is part of the answer.', an: "Minus G M m over two r: minus three point four one times ten to the ten joules. The minus sign is part of the answer." },
            { q: 'Drag slowly lowers the orbit. State and explain what happens to its speed.', m: 3, a: ['B1 The speed increases', 'B1 Drag does negative work, so the total energy falls and $r$ decreases', 'B1 Gravity does more positive work than drag removes (or: $K = -E$, so $K$ rises)'],
              an: "One mark for saying it speeds up. One for the total energy falling, so r gets smaller. And one for the reason: gravity does more work on the way down than drag takes away." } ] },
        { k: 'sum', p: ['Outside $g = \\dfrac{GM}{r^2}$, inside $g = g_0\\dfrac rR$, and $GM = g_0R^2$', '$V = -\\dfrac{GM}{r}$: forces from $g$, speeds from $V$', 'Orbit: $v = \\sqrt{\\dfrac{GM}{r}}$, $T^2 \\propto r^3$, $E = -K = -\\dfrac{GMm}{2r}$', 'Escape: $E = 0$, $v = \\sqrt2\\,v_c$', 'Ellipse: $a$ for $r$; $r_pv_p = r_av_a$'],
          n: "So, one inverse square law. Use the field for forces, and the potential for speeds. Higher orbits go slower, and a negative total means bound. For an ellipse, swap r for a. And if anyone builds that tunnel, you know how long it takes." } ] },
    ],
  });
})();
