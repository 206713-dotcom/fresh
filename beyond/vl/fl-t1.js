// Fluids and Flight, topic 1 — At rest and flowing: one long lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: water blue, pressure and the forces it makes rose, speed gold, weight violet.
(function () {
  const PI = Math.PI, cos = Math.cos, sin = Math.sin, R = v => +v.toFixed(4);
  const W = 'rgba(140,200,255,.17)', STEEL = 'rgba(159,179,164,.3)';
  const T = (x, y, s, o) => Object.assign({ t: 'text', x, y, s, px: 19 }, o);
  const ln = (x1, y1, x2, y2, o) => Object.assign({ t: 'line', x1, y1, x2, y2 }, o);
  const ar = (x1, y1, x2, y2, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col: 'rose', w: 3, hs: 11 }, o);
  const circ = (x, y, r, o) => Object.assign({ t: 'circle', x, y, r }, o);
  const mv = (x, y, o) => Object.assign({ t: 'mover', x, y, r: 5, col: 'blue' }, o);
  const art = (x, y, paths, o) => Object.assign({ t: 'art', x, y, paths }, o);
  const arc = (n, X, Y) => Array.from({ length: n + 1 }, (_, i) => [R(X(i / n)), R(Y(i / n))]);
  // 0 → 1 between the seconds a and b, smoothly
  const ramp = (a, b) => `((abs(t-${a})-abs(t-${b})+${b - a})/${2 * (b - a)})`, ease = (a, b) => { const r = ramp(a, b); return `(${r}^2*(3-2*${r}))`; };
  // straight lines through the knots [[time, value]…], in the clock u
  const pl = (K, u) => { let s = `${R(K[0][1])}`, m0 = 0; for (let i = 0; i < K.length - 1; i++) { const m = (K[i + 1][1] - K[i][1]) / (K[i + 1][0] - K[i][0]); if (Math.abs(m - m0) > 1e-6) s += `+(${R(i ? (m - m0) / 2 : m)})*${i ? `(abs(${u}-${R(K[i][0])})+${u}-${R(K[i][0])})` : `(${u}-${R(K[0][0])})`}`; m0 = m; } return s; };
  const clock = (T0, ph) => `(t+${R(ph)}-${R(T0)}*floor((t+${R(ph)})/${R(T0)}))`;

  // water through a pipe that narrows to half its width: every drop keeps (width)² × speed
  function pipe(X, cy, w, v1, rows, n, at) {           // X: [start, taper, throat, throat end, taper end, end]; w: half width of the wide part
    const KX = [], KS = []; let t = 0, x = X[0]; const s = x => x < X[1] ? 1 : x < X[2] ? 1 - .5 * (x - X[1]) / (X[2] - X[1]) : x < X[3] ? .5 : x < X[4] ? .5 + .5 * (x - X[3]) / (X[4] - X[3]) : 1;
    const go = (x1, k) => { for (let i = 1; i <= k; i++) { const a = x, b = x + (x1 - x) / (k - i + 1); let dt = 0; for (let j = 0; j < 50; j++) dt += (b - a) / 50 * s(a + (b - a) * (j + .5) / 50) ** 2 / v1; t += dt; x = b; KX.push([t, x]); KS.push([t, s(x - 1e-6)]); } };
    KX.push([0, x]); KS.push([0, 1]); go(X[1], 1); go(X[2], 3); go(X[3], 1); go(X[4], 3); go(X[5], 1);
    const out = []; rows.forEach((o, r) => { for (let i = 0; i < n; i++) { const u = clock(t, t * (i + r / rows.length) / n); out.push(mv(pl(KX, u), `${cy}+${o}*(${pl(KS, u)})`, { r: 4.5, at, dur: .3 })); } });
    const h = w / 2, wall = q => `M${X[0]} ${cy + q * w}H${X[1]}L${X[2]} ${cy + q * h}H${X[3]}L${X[4]} ${cy + q * w}H${X[5]}`;
    const body = `M${X[0]} ${cy - w}H${X[1]}L${X[2]} ${cy - h}H${X[3]}L${X[4]} ${cy - w}H${X[5]}V${cy + w}H${X[4]}L${X[3]} ${cy + h}H${X[2]}L${X[1]} ${cy + w}H${X[0]}Z`;
    return { drops: out, walls: art(0, 0, [{ d: body, fill: W }, { d: wall(-1), col: 'ink', w: 4 }, { d: wall(1), col: 'ink', w: 4 }], { at }) };
  }
  const P1 = pipe([60, 340, 420, 560, 640, 900], 340, 84, 75, [-58, 0, 58], 9, 0);
  const P2 = pipe([60, 340, 420, 560, 640, 900], 420, 62, 75, [-40, 0, 40], 9, 0);
  const PX = pipe([585, 690, 725, 785, 820, 925], 445, 44, 40, [-28, 0, 28], 5, 0);
  // an open tube standing on a pipe: from the top wall y0 up to yt, with water to yw
  const stand = (x, y0, yt, yw, at, w = 13) => [art(0, 0, [{ d: `M${x - w} ${yw}H${x + w}V${y0}H${x - w}Z`, fill: 'rgba(140,200,255,.55)' }, { d: `M${x - w} ${yt}V${y0}M${x + w} ${yt}V${y0}`, col: 'ink', w: 3 }], { at }), ln(x - w, yw, x + w, yw, { col: 'blue', w: 4, at })];

  // barrel: 200 wide, 180 tall, its lid at y = 0
  const barrel = [{ d: 'M-84 0H84C104 50 104 130 84 180H-84C-104 130 -104 50 -84 0Z', fill: 'rgba(200,130,70,.34)', col: 'gold', w: 4 }, { d: 'M-97 48H97M-97 132H97', col: 'dim', w: 6 }, { d: 'M-44 0C-54 50 -54 130 -44 180M44 0C54 50 54 130 44 180M0 0V180', col: 'rgba(232,189,98,.45)', w: 2 }];
  const spurt = (x, y, d, v, i) => { const u = clock(1.1, i * .27); return mv(`${x}+${d * v}*${u}`, `${y}-60*${u}+${260}*${u}^2`, { r: 5, at: 3, dur: .2 }); };

  // the growing column in the tank
  const D = '(155+110*sin(0.55*t))';
  // the air: dots thinning out with height, 23.5 px for a kilometre
  const KM = 23.5, air = []; for (let i = 0, a = .37, b = .71; air.length < 130 && i < 2000; i++) { a = (a + .61803) % 1; b = (b * 3.99 * (1 - b)) || .3; const h = -7.3 * Math.log(1 - b * .895), x = 62 + a * 420, y = 500 - KM * h; if (y < 112 || (y > 292 && Math.abs(x - 275) < (y - 284) * .86 + 8)) continue; air.push([R(x), R(y)]); }
  const climb = `(8.85*${ease(1, 9)})`;

  // the dam: base at y = 500, water to the height H (px)
  const push = (H, o) => [.06, .28, .5, .72, .92].map(f => ar(typeof H === 'number' ? 426 - (1 - f) * H * .6 : `426-${R((1 - f) * .6)}*${H}`, typeof H === 'number' ? 500 - f * H : `500-${f}*${H}`, 426, typeof H === 'number' ? 500 - f * H : `500-${f}*${H}`, o));
  const H2 = `(170+170*${ease(0, 1.6)})`;

  // a raft, 80 px for a metre, rocking; B and M worked out from the tilt
  const th = '(0.2*cos(1.1*t))', bx = `260+sin(${th})*(67+53.5*tan(${th})^2)`, by = `330+107*sin(${th})^2/cos(${th})+(40-53.5*tan(${th})^2)*cos(${th})`;
  const box = (w, h, mast) => [{ d: `M${-w} ${-h}H${w}V${h}H${-w}Z`, fill: 'rgba(200,130,70,.34)', col: 'gold', w: 4 }, ...(mast ? [{ d: `M0 ${-h}V${-h - 82}`, col: 'gold', w: 3 }] : [])];

  // three holes in a tank: 360 px of water, g = 130 px/s²
  const G = 130, jets = [90, 180, 270].map((h, j) => { const v = Math.sqrt(2 * G * h), y0 = 140 + h, Tf = Math.sqrt(2 * (360 - h) / G), col = ['lime', 'gold', 'rose'][j]; return { h, v, y0, Tf, col, curve: { t: 'path', pts: arc(40, u => 232 + v * u * Tf, u => y0 + G * (u * Tf) ** 2 / 2), col, w: 2, dash: [5, 6] }, drops: [0, 1, 2, 3, 4].map(i => { const u = clock(Tf, Tf * i / 5); return mv(`232+${R(v)}*${u}`, `${y0}+${G / 2}*${u}^2`, { r: 6, col }); }) }; });

  // a jet on a wall, and in a cup
  const wallDrops = []; for (let i = 0; i < 16; i++) { const s = i % 2 ? 1 : -1, K = [[0, 96], [2, 312], [2.15, 322], [3.5, 322]], Y = [[0, 300 + s * 7], [2, 300 + s * 7], [2.15, 300 + s * 24], [3.5, 300 + s * 168]]; const u = clock(3.5, 3.5 * i / 16); wallDrops.push(mv(pl(K, u), pl(Y, u), { r: 5, dur: .3, at: 1 })); }
  const cupDrops = []; for (let i = 0; i < 20; i++) { const s = i % 2 ? 1 : -1, K = [[0, 530]], Y = [[0, 300 + s * 7]], n = 8; K.push([2.2, 768]); Y.push([2.2, 300 + s * 7]); for (let j = 1; j <= n; j++) { const a = PI / 2 - PI * j / n; K.push([2.2 + 1.2 * j / n, 768 + 41 * cos(a)]); Y.push([2.2 + 1.2 * j / n, 300 + s * 48 - s * 41 * sin(a)]); } K.push([5.4, 560]); Y.push([5.4, 300 + s * 89]); const u = clock(5.4, 5.4 * i / 20); cupDrops.push(mv(pl(K, u), pl(Y, u), { r: 5, dur: .3, at: 4 })); }
  const nozzle = (x, at) => art(x, 300, [{ d: 'M-46 -26H-10L36 -14V14L-10 26H-46Z', fill: STEEL, col: 'ink', w: 3 }], { at });

  // air through a rotor at y = 205: the stream narrows as it gets faster (w/2 at the rotor, w far below)
  const rotor = []; { const K = [[0, 110]], S = [[0, 148]]; let t = 0, y = 110; const sp = y => 62 * (1 + Math.tanh((y - 205) / 70)) + 8; while (y < 500) { const y2 = Math.min(500, y + 39); let dt = 0; for (let j = 0; j < 30; j++) dt += (y2 - y) / 30 / sp(y + (y2 - y) * (j + .5) / 30); t += dt; y = y2; K.push([t, y]); S.push([t, Math.min(148, 118 * Math.sqrt(sp(205) / sp(y)))]); } for (let i = 0; i < 42; i++) { const u = clock(t, t * i / 42), o = [-.9, .2, -.55, .9, -.2, .55][i % 6]; rotor.push(mv(`752+${o}*(${pl(S, u)})`, pl(K, u), { r: 3.6 })); } }

  BVL.add('fl-t1', {
    title: 'At rest and flowing',
    intro: 'How one litre of water bursts a barrel, why a dam never notices the lake behind it, what keeps a ship upright, and why water that hurries pushes less. Two ideas do all of it: pressure carries what stands above, and pressure pays for speed.',
    chapters: [
      { t: 'One litre bursts a barrel', sub: 'Pascal climbs a ladder', s: [
        { k: 'draw', h: 'A full barrel, a thin tube, a jug of water',
          n: "In sixteen forty six, so the story goes, Blaise Pascal took a full barrel and fixed a thin tube in its lid, ten metres tall. He climbed a ladder, and poured in a single jug of water. The level crept up. And the barrel burst. It had held hundreds of litres all morning without complaining. One more litre finished it. So what was so special about that one?",
          items: [
            ln(60, 514, 560, 514, { col: 'dim', at: 0 }), art(270, 332, barrel, { at: 0 }), art(0, 0, [{ d: 'M262 160V332M278 160V332', col: 'ink', w: 2.6 }], { at: 0 }),
            { t: 'brace', x1: 222, y1: 160, x2: 222, y2: 330, at: 0.5 }, T(208, 245, '10 m', { al: 'r', at: 0.5 }),
            art(0, 0, [{ d: 'M444 514L338 166M474 514L368 166M350 205H380M362 245H392M374 285H404M386 325H416M399 365H429M411 405H441M423 445H453M435 485H465', col: 'dim', w: 4 }], { at: 1 }), { t: 'person', x: 352, y: 136, s: .56, col: 'lime', at: 1 }, art(302, 132, [{ d: 'M-14 -12L10 -18L18 8L-4 14ZM14 -12C28 -12 28 4 17 4', fill: 'rgba(140,200,255,.6)', col: 'ink', w: 2.4 }, { d: 'M-12 -4C-26 6 -30 14 -31 30', col: 'blue', w: 4 }], { at: 1.3 }),
            ln(270, 332, 270, `332-168*${ramp(0, 3)}`, { col: 'blue', w: 11, dur: .2, at: 2 }),
            art(270, 332, [{ d: 'M-90 60L-62 74L-84 92L-58 108M90 40L62 58L86 80L60 96M-10 4L8 30L-8 56L10 84', col: 'red', w: 4 }], { at: 3, dur: .3 }), ...[0, 1, 2, 3].flatMap(i => [spurt(176, 400, -1, 105, i), spurt(364, 395, 1, 105, i), spurt(182, 445, -1, 60, i + .5), spurt(358, 440, 1, 60, i + .5)]),
            T(590, 250, 'barrel: hundreds of litres', { col: 'blue', at: 4 }), T(590, 300, 'tube: 1 litre', { col: 'gold', px: 28, at: 5 }), T(590, 360, 'why does that one burst it?', { at: 6 }) ] },
        { k: 'pts', h: 'By the end you can',
          p: ['Find the pressure at any depth, in water or in air', 'Work out the push on a dam', 'Say what floats, and what tips over', 'Trade pressure for speed with Bernoulli', 'Use momentum on a fire hose and a helicopter'],
          n: 'Two ideas will take us all the way. At rest, pressure carries whatever stands above it. In motion, pressure pays for speed. And that is the whole lesson.' } ] },

      { t: 'Only the height counts', sub: 'Pressure at a depth', s: [
        { k: 'draw', h: 'Who carries the water above?',
          n: "Here's a tank of water, standing still. Cut out a column in your mind, from the surface down. It has weight, yet it isn't falling. So something carries it: the pressure on its lower end. Now let the column grow. Twice as tall, twice the weight, on the same end. So the pressure climbs in a straight line. And notice what never came up: how wide the tank is, or what shape.",
          items: [
            art(0, 0, [{ d: 'M70 160H450V505H70Z', fill: W }, { d: 'M70 120V505H450V120', col: 'ink', w: 4 }, { d: 'M70 160H450', col: 'blue', w: 3 }], { at: 0 }),
            ...[[155, { at: 1, until: 4 }, { at: 3, until: 4 }], [D, { at: 4, dur: .05 }, { at: 4, dur: .05 }]].flatMap(([d, o, q]) => [ln(215, 160, 215, `160+${d}`, { col: 'gold', dash: [7, 6], ...o }), ln(305, 160, 305, `160+${d}`, { col: 'gold', dash: [7, 6], ...o }), ln(215, `160+${d}`, 305, `160+${d}`, { col: 'gold', w: 4, ...o }),
              ar(260, 178, 260, `185+0.55*${d}`, { col: 'violet', w: 5, hs: 13, ...o }), ...[230, 260, 290].map(x => ar(x, `168+${d}+0.24*${d}`, x, `164+${d}`, { w: 4, hs: 10, ...q }))]),
            T(325, 205, 'weight', { col: 'violet', at: 2 }), T(325, 375, 'pressure', { col: 'rose', at: 3, until: 4 }),
            ar(600, 160, 915, 160, { col: 'axis', w: 2 , at: 4 }), ar(600, 160, 600, 515, { col: 'axis', w: 2, at: 4 }), T(905, 135, 'pressure', { al: 'r', col: 'rose', at: 5 }), T(586, 500, 'depth', { al: 'r', at: 5 }),
            ln(680, 160, 890, 505, { col: 'rose', w: 4, at: 6 }), T(680, 135, '$p_0$', { al: 'c', at: 5 }), ln(680, 160, 680, 505, { col: 'dim', dash: [4, 6], w: 1.6, at: 5 }),
            circ(`680+${R(210 / 345)}*${D}`, `160+${D}`, 8, { col: 'gold2', fill: 'gold2', dur: .05, at: 4 }), ln(600, `160+${D}`, `680+${R(210 / 345)}*${D}`, `160+${D}`, { col: 'gold', dash: [5, 6], w: 1.8, dur: .05, at: 4 }) ] },
        { k: 'eq', h: 'Pressure at the depth $h$',
          lines: ['pA=p_0A+\\rho g\\,(A\\,h)', 'p=p_0+\\rho gh'], box: 1, at: [0.6, 2],
          note: '$p$: force per area, in pascal. $p_0=101\\,\\text{kPa}$: the air on top. Water: $\\rho=1000\\,\\text{kg m}^{-3}$.',
          n: "Write it down. The push from below carries the air's push on top, plus the weight of the column. The area cancels. So p is p nought plus rho g h. In water, that's roughly one more atmosphere for every ten metres. And at any one depth it pushes equally hard in every direction: down, sideways, even up." },
        { k: 'calc', h: 'The lid of the barrel', q: 'The tube is $10\\,\\text{m}$ tall and $1.0\\,\\text{cm}^2$ across its opening. The lid of the barrel is $0.50\\,\\text{m}$ wide. How hard does the added water push the lid up, and how much water did it take? ($g=9.81\\,\\text{m s}^{-2}$)',
          qn: 'The tube is ten metres tall, with an opening of one square centimetre. The lid is half a metre across. How hard does the added water push up on the lid, and how much water did that take?',
          fig: [ art(750, 330, [{ d: 'M-84 0H84C104 50 104 130 84 180H-84C-104 130 -104 50 -84 0Z', fill: W, col: 'gold', w: 4 }]), art(0, 0, [{ d: 'M743 130V328H757V130Z', fill: 'rgba(140,200,255,.6)', col: 'ink', w: 2.4 }]), { t: 'brace', x1: 712, y1: 130, x2: 712, y2: 326 }, T(698, 225, '10 m', { al: 'r' }), { t: 'brace', x1: 668, y1: 480, x2: 832, y2: 480 }, T(750, 458, '0.50 m', { al: 'c' }),
            ...[680, 708, 792, 820].map(x => ar(x, 398, x, 338, { w: 4, step: 0 })), T(770, 275, '$\\rho gh$ on the lid', { col: 'rose', step: 0 }), T(770, 185, '1 litre', { col: 'blue', step: 3 }) ],
          steps: [
            { s: '$\\rho gh=1000\\times9.81\\times10=98.1\\,\\text{kPa}$', why: 'the air pushes on both sides of the lid, so only the extra counts', n: 'The extra pressure is rho g h: ninety eight point one kilopascals. The air pushes on both sides, so leave it out.' },
            { s: '$A=\\pi(0.25)^2=0.196\\,\\text{m}^2$', why: 'radius, not width', n: 'The lid has a radius of a quarter of a metre: zero point one nine six square metres.' },
            { s: '$F=pA=19.3\\,\\text{kN}$', why: 'the weight of about two tonnes', n: "Pressure times area: nineteen point three kilonewtons. That's two tonnes." },
            { s: '$V=10\\,\\text{m}\\times10^{-4}\\,\\text{m}^2=10^{-3}\\,\\text{m}^3=1\\,\\text{litre}$', why: 'a thinner tube would need even less', n: 'And the tube holds ten metres times one square centimetre. One litre.' } ] },
        { k: 'q', q: 'Three vessels have the same base and are filled to the same height. On which base does the water push hardest?',
          qn: 'Three vessels have the same base, and water to the same height.  On which base does the water push hardest?',
          o: ['A, the one that holds the most', 'B, the straight one', 'C, the narrow one', 'the same on all three'], c: 3, a: 'The same: $F=\\rho gh\\times A$',
          fig: [ art(0, 0, [{ d: 'M600 420L568 220H692L660 420Z', fill: W }, { d: 'M565 200L600 420H660L695 200', col: 'ink', w: 4 }, { d: 'M725 420V220H785V420Z', fill: W }, { d: 'M725 200V420H785V200', col: 'ink', w: 4 }, { d: 'M820 420L843 220H861L884 420Z', fill: W }, { d: 'M841 200L820 420H884L863 200', col: 'ink', w: 4 }]), ln(565, 220, 925, 220, { col: 'dim', dash: [5, 6], w: 1.6 }), T(630, 450, 'A', { al: 'c' }), T(755, 450, 'B', { al: 'c' }), T(852, 450, 'C', { al: 'c' }) ],
          w: ['Same height, same pressure; same base, same force', 'In A the slanting walls carry the extra water', 'In C the walls lean inwards and push the water down'],
          an: "The same on all three. Same height, so same pressure, on the same base. But A holds far more water. Who carries the rest? Its slanting walls do. And in C, the walls lean in and push down, which is exactly the barrel's trick." } ] },

      { t: 'A sea of air', sub: 'The same law, with something squashy', s: [
        { k: 'draw', h: 'You live at the bottom of it',
          n: "Air is a fluid too, and you're standing at the bottom of it. But air squashes. Low down it's packed tight, so the first kilometre you climb takes off more than the next. Five kilometres up, half the pressure has gone. Five more, and half of that. On Everest about thirty per cent is left, and water boils at around seventy degrees. Good luck with a boiled egg.",
          items: [
            ...air.map(([x, y]) => circ(x, y, 2.2, { fill: 'blue', col: 'blue', w: 1, dur: .5, at: 0 })), art(0, 0, [{ d: 'M92 500L190 390L214 400L275 292L322 372L346 366L458 500Z', fill: 'rgba(159,179,164,.3)', col: 'ink', w: 3 }, { d: 'M245 345L275 292L306 345L290 336L276 350L262 338Z', fill: 'ink', col: 'ink', w: 1 }], { at: 0 }), ln(60, 500, 500, 500, { col: 'dim', at: 0 }),
            ar(600, 500, 925, 500, { col: 'axis', w: 2, at: 1 }), ar(600, 500, 600, 112, { col: 'axis', w: 2, at: 1 }), T(925, 524, 'pressure', { al: 'r', col: 'rose', px: 18, at: 1 }), T(590, 114, 'height', { al: 'r', px: 18, at: 1 }), ...[5, 10, 15].map(h => T(590, 500 - KM * h, `${h} km`, { al: 'r', px: 17, col: 'dim', at: 1 })),
            { t: 'path', pts: arc(60, u => 600 + 280 * Math.exp(-u * 16 / 7.3), u => 500 - KM * 16 * u), col: 'rose', w: 4, at: 2 }, T(845, 452, '101 kPa', { al: 'l', px: 17, col: 'rose', at: 2 }),
            ln(600, 500 - KM * 5.06, 740, 500 - KM * 5.06, { col: 'gold', dash: [5, 5], w: 2, at: 3 }), T(754, 500 - KM * 5.06 - 6, 'half', { col: 'gold', at: 3 }), ln(600, 500 - KM * 10.12, 670, 500 - KM * 10.12, { col: 'gold', dash: [5, 5], w: 2, at: 4 }), T(684, 500 - KM * 10.12 - 6, 'a quarter', { col: 'gold', at: 4 }),
            ln(278, 292, `600+280*exp(-8.85/7.3)`, 292, { col: 'lime', dash: [6, 6], w: 2, at: 5 }), T(706, 292, '30%', { px: 23, col: 'lime', at: 5 }), circ(`600+280*exp(-${climb}/7.3)`, `500-${KM}*${climb}`, 8, { fill: 'gold2', col: 'gold2', dur: .3, at: 2.5 }), circ(`92+${R(183 / 8.85)}*${climb}`, `500-${KM}*${climb}`, 8, { fill: 'gold2', col: 'gold2', dur: .3, at: 2.5 }) ] },
        { k: 'q', q: 'You drink from a glass on the ground through a very long straw, standing on a balcony. With perfect lungs, how high can the balcony be?',
          qn: 'You stand on a balcony and drink through a very long straw, from a glass on the ground. Your lungs are perfect. How high can the balcony be?',
          o: ['about $1\\,\\text{m}$', 'about $10\\,\\text{m}$', 'about $100\\,\\text{m}$', 'any height, if you suck hard enough'], c: 1, a: '$h=\\dfrac{p_0}{\\rho g}=\\dfrac{101\\,000}{9810}=10.3\\,\\text{m}$',
          w: ['You only take the air away. The air outside does the pushing', 'It can hold up $\\rho gh=101\\,\\text{kPa}$ and no more', 'D thinks the straw pulls. A perfect vacuum still gives $10.3\\,\\text{m}$'],
          an: "About ten metres. You don't pull the water. You take away the air above it, and the air outside pushes it up. That air can hold ten point three metres of water, and no more, however hard you suck." } ] },

      { t: 'Walls and dams', sub: 'Adding up a pressure that changes', s: [
        { k: 'draw', h: 'What the dam feels',
          n: "Here's a dam, with the water halfway up. At the surface there's no push at all. At the bottom it's hardest, and it grows evenly in between. So the average pressure is the one at half the depth. Times the area, that gives the whole force: a half rho g b, times H squared. Most of it sits low, so it acts a third of the way up, not in the middle. Now double the depth. Four times the force. And how long is the lake? The dam can't tell.",
          items: [
            { t: 'rect', x: 70, y: 330, w: 360, h: 170, fill: W, col: 'rgba(0,0,0,0)', at: 0 }, { t: 'rect', x: 70, y: 160, w: 360, h: 170, fill: W, col: 'rgba(0,0,0,0)', at: 6, dur: 1.6 },
            ln(50, 500, 920, 500, { col: 'dim', at: 0 }), art(0, 0, [{ d: 'M430 500V125H486L612 500Z', fill: STEEL, col: 'ink', w: 4 }], { at: 0 }), ln(70, 330, 428, 330, { col: 'blue', w: 4, at: 0, until: 6 }), ln(70, `500-${H2}`, 428, `500-${H2}`, { col: 'blue', w: 4, dur: .1, at: 6 }),
            ...push(170, { at: 2, until: 6 }), ...push(H2, { at: 6, dur: .1 }), T(80, 308, 'no push here', { px: 17, col: 'dim', at: 1, until: 5.8 }),
            T(650, 190, '$F=\\tfrac12\\rho gb\\,H^2$', { px: 27, at: 4 }), T(650, 236, '$b$: how wide the dam is', { px: 18, col: 'dim', at: 4.3 }),
            ar(381, 443, 428, 443, { col: 'gold', w: 8, hs: 18, at: 5, until: 6 }), ar(`426-180*(${H2}/340)^2`, `500-${H2}/3`, 428, `500-${H2}/3`, { col: 'gold', w: 8, hs: 18, dur: .1, at: 6 }), ln(430, 443, 460, 443, { col: 'gold', w: 1.6, dash: [4, 4], at: 5, until: 6 }), ln(430, 387, 460, 387, { col: 'gold', w: 1.6, dash: [4, 4], at: 6.9 }), { t: 'brace', x1: 452, y1: 443, x2: 452, y2: 498, at: 5, until: 6 }, { t: 'brace', x1: 452, y1: 387, x2: 452, y2: 498, at: 6.9 }, T(464, 470, '$H/3$', { px: 18, at: 5 }),
            T(650, 310, 'acts at $H/3$', { px: 22, col: 'gold', at: 5 }), T(650, 370, '$2H\\;\\Rightarrow\\;4F$', { px: 24, col: 'rose', at: 7 }), T(650, 430, 'no length of lake in it', { px: 19, col: 'blue', at: 8 }) ] },
        { k: 'q', q: 'A sluice gate is $3.0\\,\\text{m}$ wide and $4.0\\,\\text{m}$ high, with water to its top. The force on it is',
          qn: 'A sluice gate is three metres wide and four metres high, with water right up to its top. What is the force on it?',
          o: ['$58.9\\,\\text{kN}$', '$235\\,\\text{kN}$', '$471\\,\\text{kN}$', 'not enough said: how long is the canal?'], c: 1, a: '$\\tfrac12\\times9810\\times3.0\\times4.0^2=235\\,\\text{kN}$',
          fig: [ { t: 'rect', x: 590, y: 200, w: 200, h: 240, fill: W, col: 'rgba(0,0,0,0)' }, ln(590, 200, 788, 200, { col: 'blue', w: 3 }), ln(794, 180, 794, 440, { col: 'ink', w: 9 }), ln(580, 440, 920, 440, { col: 'dim' }), ...[240, 290, 340, 390, 430].map(y => ar(786 - (y - 200) * .55, y, 786, y)), { t: 'brace', x1: 826, y1: 200, x2: 826, y2: 438 }, T(840, 320, '4.0 m') ],
          w: ['Average pressure $\\tfrac12\\rho gH=19.6\\,\\text{kPa}$, on $12\\,\\text{m}^2$', 'A forgets to square the height', 'C uses the pressure at the bottom for the whole gate', 'D: only depth counts'],
          an: 'Two hundred and thirty five kilonewtons. The average pressure is nineteen point six kilopascals, on twelve square metres. C takes the pressure at the bottom as if it acted everywhere. A forgets the square.' } ] },

      { t: 'Why things float', sub: 'Take the block away and think', s: [
        { k: 'draw', h: 'The pressure does not know what is inside',
          n: "Hold a block under water. Left and right cancel. But underneath is deeper than on top, so the push from below wins. By how much? Here's the trick. Take the block away, and let water fill the gap. That water just hangs there, so the pressure around it carries exactly its weight. And the pressure doesn't know what's inside! Put any block back, and it gets that same push: the weight of the water it displaced. Lighter than that, it rises. Heavier, it sinks.",
          items: [
            art(0, 0, [{ d: 'M50 145H910V515H50Z', fill: W }, { d: 'M50 145H910', col: 'blue', w: 3 }], { at: 0 }),
            art(190, 310, [{ d: 'M-55 -55H55V55H-55Z', fill: 'rgba(200,130,70,.5)', col: 'gold', w: 4 }], { at: 0 }), ar(90, 310, 130, 310, { at: 1 }), ar(290, 310, 250, 310, { at: 1 }), ar(190, 219, 190, 249, { at: 2 }), ar(190, 441, 190, 371, { w: 6, hs: 15, at: 2 }), T(190, 462, 'deeper: a bigger push', { al: 'c', px: 17, col: 'rose', at: 2 }),
            art(480, 310, [{ d: 'M-55 -55H55V55H-55Z', fill: 'rgba(140,200,255,.25)', col: 'blue', w: 3 }], { at: 5 }), ar(380, 310, 420, 310, { at: 5.3 }), ar(580, 310, 540, 310, { at: 5.3 }), ar(480, 219, 480, 249, { at: 5.3 }), ar(480, 441, 480, 371, { w: 6, hs: 15, at: 5.3 }), ar(480, 290, 480, 345, { col: 'violet', w: 5, at: 6 }), T(470, 318, '$\\rho Vg$', { al: 'r', col: 'violet', at: 6 }), T(480, 462, 'it hangs still: balance', { al: 'c', px: 17, at: 6 }),
            T(480, 495, 'push up $=\\rho_{\\text{fluid}}\\,V\\,g$', { al: 'c', px: 23, col: 'rose', at: 8 }),
            art(715, `300-131*${ease(0, 2.4)}`, [{ d: 'M-42 -42H42V42H-42Z', fill: 'rgba(200,130,70,.6)', col: 'gold', w: 3 }], { at: 9, dur: .3 }), T(715, 240, 'wood', { al: 'c', px: 18, col: 'gold', at: 9 }), art(845, `300+171*${ease(0, 1.8)}`, [{ d: 'M-42 -42H42V42H-42Z', fill: 'rgba(159,179,164,.75)', col: 'ink', w: 3 }], { at: 10, dur: .3 }), T(845, 240, 'steel', { al: 'c', px: 18, at: 10 }) ] },
        { k: 'q', q: 'Ice has $917\\,\\text{kg m}^{-3}$ and sea water $1025\\,\\text{kg m}^{-3}$. What share of an iceberg shows above the water?',
          qn: 'Ice has nine hundred and seventeen kilograms in a cubic metre, and sea water ten twenty five. What share of an iceberg shows above the water?',
          o: ['$10.5\\%$', '$11.8\\%$', '$50\\%$', '$89.5\\%$'], c: 0, a: '$1-\\dfrac{917}{1025}=10.5\\%$',
          fig: [ { t: 'rect', x: 575, y: 232, w: 345, h: 250, fill: W, col: 'rgba(0,0,0,0)' }, ln(575, 232, 920, 232, { col: 'blue', w: 3 }), art(750, 232, [{ d: 'M-46 0L-22 -42L6 -30L24 -48L52 0L112 34L128 110L84 176L20 214L-58 192L-112 132L-120 48Z', fill: 'rgba(228,240,250,.35)', col: 'ink', w: 3 }]) ],
          w: ['Floating: weight of ice $=$ weight of water displaced, $917V=1025V_{\\text{under}}$', 'So $V_{\\text{under}}/V=0.895$', 'D is the part under water; B divides by the ice'],
          an: 'Ten point five per cent. Begin every floating question the same way: weight equals the weight of water displaced. So nine seventeen over ten twenty five is under, and that is eighty nine point five per cent. D is the part that sinks ships.' },
        { k: 'tip', warn: true, h: 'Whose density?', wrong: '$F=\\rho_{\\text{body}}\\,V\\,g$', strikeAt: 1,
          p: '$F=\\rho_{\\text{fluid}}\\,V_{\\text{under}}\\,g$. The push is the weight of **fluid** moved aside, by the part that is under. What the body is made of sits on the other side of the equation, in its weight.'.replace(/\*\*/g, ''),
          n: "A common slip: the body's own density in the push. Wrong one. It's the fluid's density, and only the volume that's under. The body's own density decides its weight." },
        { k: 'draw', h: 'Will it stay upright?',
          n: "Will it also stay upright? Tilt this raft. B, the middle of the displaced water, slides to the low side. The push goes up through B, and turns the raft back. Its line meets the mast at M. While M is above G, the centre of mass, you're safe. Now stand a plank on its edge. B hardly moves, so M sits below G. And over it goes. So ships are wide, and carry heavy things low.",
          items: [
            { t: 'rect', x: 50, y: 330, w: 860, h: 118, fill: W, col: 'rgba(0,0,0,0)', at: 0 }, ln(50, 330, 910, 330, { col: 'blue', w: 3, at: 0 }),
            art(260, 330, box(160, 80, 1), { rot: 0.2 * 180 / PI, at: 1, until: 5 }), circ(R(260 + sin(.2) * (67 + 53.5 * Math.tan(.2) ** 2)), 370, 7, { fill: 'rose', col: 'rose', dur: .3, at: 2, until: 5 }), ar(273.7, 372, 273.7, 205, { w: 4, at: 3, until: 5 }), circ(273.3, 264.3, 7, { fill: 'lime', col: 'lime', dur: .3, at: 4, until: 5 }), circ(260, 330, 7, { fill: 'violet', col: 'violet', dur: .3, at: 4.6, until: 5 }),
            art(260, 330, box(160, 80, 1), { rot: `${180 / PI}*${th}`, dur: .05, at: 5 }), circ(bx, by, 7, { fill: 'rose', col: 'rose', dur: .05, at: 5 }), ar(bx, by, bx, `${by}-165`, { w: 4, dur: .05, at: 5 }), circ(`260+67*sin(${th})`, `330-67*cos(${th})`, 7, { fill: 'lime', col: 'lime', dur: .05, at: 5 }), circ(260, 330, 7, { fill: 'violet', col: 'violet', dur: .05, at: 5 }),
            T(292, 388, '$B$', { col: 'rose', px: 22, at: 2 }), T(294, 266, '$M$', { col: 'lime', px: 22, at: 4 }), T(216, 318, '$G$', { col: 'violet', px: 22, at: 4.6 }),
            T(260, 468, '4 m wide, 1 m deep in the water', { al: 'c', px: 18, col: 'dim', at: 1 }), T(270, 500, '$BM=b^2/12d=1.33\\,\\text{m}$', { al: 'c', px: 19, col: 'lime', at: 5 }),
            art(700, 330, box(40, 80), { at: 6, until: 8 }), circ(700, 330, 6, { fill: 'violet', col: 'violet', dur: .3, at: 6.3, until: 8 }), T(752, 318, '$G$', { col: 'violet', px: 22, at: 6.3, until: 8 }), circ(700, 364, 6, { fill: 'lime', col: 'lime', dur: .3, at: 7, until: 8 }), T(752, 362, '$M$', { col: 'lime', px: 22, at: 7, until: 8 }),
            art(700, 330, box(40, 80), { rot: `90*${ease(0, 2.2)}+5*sin(3*t)*exp(-0.5*t)*${ramp(2, 2.6)}`, dur: .05, at: 8 }),
            T(700, 468, '1 m wide, 1 m deep in the water', { al: 'c', px: 18, col: 'dim', at: 6 }), T(700, 500, '$BM=0.083\\,\\text{m}<BG=0.5\\,\\text{m}$', { al: 'c', px: 19, col: 'red', at: 7.5 }) ] } ] },

      { t: 'Let it flow', sub: 'Pressure pays for speed', s: [
        { k: 'draw', h: 'Watch one drop',
          n: "Now open the tap. Water runs along this pipe, and the pipe narrows. Water hardly squashes, so whatever goes in each second has to come out each second. In the narrow part it must hurry. Area times speed stays the same. Half the width is only a quarter of the area, so there it goes four times as fast. Follow one drop: slow, fast, slow again.",
          items: [ P1.walls, ...P1.drops, { t: 'brace', x1: 90, y1: 258, x2: 90, y2: 422, at: 4, col: 'ink' }, { t: 'brace', x1: 490, y1: 300, x2: 490, y2: 380, at: 4, col: 'ink' }, T(200, 228, '$A_1$, slow', { al: 'c', px: 21, at: 3 }), T(490, 272, '$A_2$, fast', { al: 'c', px: 21, col: 'gold', at: 3 }), T(770, 228, 'slow again', { al: 'c', px: 21, at: 6 }),
            T(480, 145, '$A_1v_1=A_2v_2$', { al: 'c', px: 29, at: 4 }), T(480, 480, 'half the width: $\\;\\tfrac14$ of the area: $\\;4$ times the speed', { al: 'c', px: 22, col: 'gold', at: 5 }) ] },
        { k: 'draw', h: 'What sped it up?',
          n: "What sped that drop up? Only the water around it can push it. So behind it, in the wide part, the pressure must be higher. Stand three open tubes on the pipe, and you can see it. The water stands high, low, and high again. Slow water, high pressure. Fast water, low pressure. Fast water doesn't suck. It was pushed, and the pressure paid for the speed.",
          items: [ P2.walls, ...P2.drops, ...stand(200, 358, 120, 165, 3), ...stand(490, 389, 120, 330, 3), ...stand(770, 358, 120, 165, 3), ln(215, 165, 755, 165, { col: 'dim', dash: [5, 7], w: 1.6, at: 4 }),
            ar(300, 440, 372, 440, { w: 7, hs: 18, at: 2 }), ar(460, 430, 428, 430, { w: 4, hs: 11, at: 2 }), T(228, 250, 'high', { px: 22, col: 'rose', at: 4 }), T(518, 250, 'low', { px: 22, col: 'rose', at: 4 }), T(798, 250, 'high', { px: 22, col: 'rose', at: 4 }),
            T(200, 510, 'slow', { al: 'c', px: 20, col: 'gold', at: 5 }), T(490, 510, 'fast', { al: 'c', px: 20, col: 'gold', at: 6 }), T(770, 510, 'slow', { al: 'c', px: 20, col: 'gold', at: 6 }) ] },
        { k: 'eq', h: 'The bill, for each cubic metre',
          lines: ['(p_1-p_2)V=\\tfrac12\\rho V(v_2^2-v_1^2)+\\rho Vg(z_2-z_1)', 'p+\\tfrac12\\rho v^2+\\rho gz=\\text{constant}'], box: 1, at: [1, 3],
          note: 'Bernoulli, 1738. Along one stream line, steady, no friction, constant density.',
          n: "Now the accounts. Push some water along, and the pressures do work on it: p one minus p two, times its volume. That goes into motion and height. Divide by the volume, and you have Bernoulli's law. It's conservation of energy, one cubic metre at a time. Take away the motion, and rho g h is left, where we began." },
        { k: 'calc', h: 'Squeeze it until something gives', q: 'Water flows at $2.0\\,\\text{m s}^{-1}$ and $200\\,\\text{kPa}$ along a level pipe $10\\,\\text{cm}$ wide. Find its speed and pressure where the pipe narrows to $4.0\\,\\text{cm}$. Could it narrow to $3.0\\,\\text{cm}$?',
          qn: 'Water flows at two metres per second, at two hundred kilopascals, along a level pipe ten centimetres wide. The pipe narrows to four centimetres. Find the speed and the pressure there. And could it narrow to three?',
          fig: [ art(0, 0, [{ d: 'M575 210H690L740 260H920V300H740L690 350H575Z', fill: W }, { d: 'M575 210H690L740 260H920M575 350H690L740 300H920', col: 'ink', w: 4 }]), T(622, 185, '10 cm', { al: 'c' }), T(830, 235, '4.0 cm', { al: 'c' }), ar(590, 280, 640, 280, { col: 'gold' }), T(615, 310, '2.0', { al: 'c', col: 'gold' }), ar(755, 280, 880, 280, { col: 'gold', step: 0 }), T(830, 328, '12.5 m/s', { al: 'c', col: 'gold', step: 0 }), T(622, 385, '200 kPa', { al: 'c', col: 'rose' }), T(830, 385, '124 kPa', { al: 'c', col: 'rose', step: 1 }),
            ...[0, 1, 2, 3, 4, 5].map(i => circ(765 + i * 26, [466, 478, 460, 474, 464, 480][i], `5+3*sin(5*t+${i * 1.3})`, { col: 'ink', w: 2, step: 3 })), T(830, 432, 'at 3.0 cm: boiling, cold', { al: 'c', step: 3 }) ],
          steps: [
            { s: '$v_2=2.0\\times\\left(\\dfrac{10}{4}\\right)^2=12.5\\,\\text{m s}^{-1}$', why: 'area goes as width squared', n: 'The speed first. Area goes as the width squared, so ten over four, squared: twelve point five metres per second.' },
            { s: '$p_2=200\\,000+\\tfrac12(1000)(2.0^2-12.5^2)=124\\,\\text{kPa}$', why: 'level pipe: the height terms cancel', n: "The pipe is level, so height drops out. A half rho times the difference of the squares comes off, leaving a hundred and twenty four kilopascals." },
            { s: '$3.0\\,\\text{cm}$: $v=22.2\\,\\text{m s}^{-1}$, $\\;p=-45\\,\\text{kPa}$', why: 'the same two steps', n: 'Now three centimetres. Twenty two metres per second, and a pressure of minus forty five kilopascals. Negative?' },
            { s: 'Impossible: first the water boils, cold. Cavitation', why: 'the bubbles collapse and eat holes in ship propellers', n: 'It never gets there. Before the pressure reaches nought, the water boils, stone cold. We call it cavitation, and the collapsing bubbles eat holes in ship propellers.' } ] },
        { k: 'draw', h: 'Three holes in a tank',
          n: "Three holes in a tank. At each one, the water steps out into open air, so all its extra pressure has become speed. That gives v equal to root two g h, just as if it had fallen from the surface. So the lowest jet is the fastest. Does it land furthest, then? No. It's nearly on the ground, so it gets no time to fly. The middle one wins. And the top and bottom jets land on the same spot.",
          items: [
            art(0, 0, [{ d: 'M80 140H228V500H80Z', fill: W }, { d: 'M80 110V500H228V416M228 404V326M228 314V236M228 224V110', col: 'ink', w: 5 }, { d: 'M80 140H226', col: 'blue', w: 3 }], { at: 0 }), ln(60, 502, 920, 502, { col: 'dim', at: 0 }),
            ...jets.flatMap((j, i) => [...j.drops.map(d => Object.assign(d, { at: 1, dur: .3 })), Object.assign(j.curve, { at: 1 })]),
            T(640, 170, '$\\rho gh=\\tfrac12\\rho v^2$', { px: 25, at: 1.5 }), T(640, 225, '$v=\\sqrt{2gh}$', { px: 29, at: 2 }), { t: 'brace', x1: 150, y1: 142, x2: 150, y2: 410, at: 2.4 }, T(138, 280, '$h$', { al: 'r', px: 22, at: 2.4 }),
            T(262, 394, 'fastest', { col: 'rose', px: 18, at: 3 }), T(640, 300, 'lowest: fast, but no time', { col: 'rose', at: 6 }), T(640, 340, 'middle: furthest', { col: 'gold', at: 7 }), circ(544, 502, 10, { col: 'ink', w: 3, at: 8 }), circ(592, 502, 10, { col: 'gold', w: 3, at: 7 }), T(640, 380, 'top: slow, but a long fall', { col: 'lime', at: 8 }) ] },
        { k: 'q', q: 'You hold two sheets of paper side by side, a few centimetres apart, and blow down between them. They',
          qn: 'Hold two sheets of paper side by side, a few centimetres apart, and blow down between them. What do they do?',
          o: ['fly apart', 'stay as they were', 'swing together', 'one goes left and one goes right'], c: 2, a: 'They swing together',
          fig: [ art(0, 0, [{ d: 'M700 190V450M800 190V450', col: 'ink', w: 5 }]), ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => { const u = clock(1.4, 1.4 * i / 8); return mv(i % 2 ? 738 : 762, `175+200*${u}`, { r: 4, col: 'gold2' }); }), ar(750, 120, 750, 165, { col: 'gold', w: 5 }), T(768, 138, 'your breath', { col: 'gold' }) ],
          w: ['Fast air between them: the pressure there is below $p_0$', 'The still air outside pushes them in', 'A thinks of the breath as a wedge. Two ships side by side are drawn together the same way'],
          an: "They swing together. Between them the air moves fast, so its pressure drops below the still air outside, and that pushes them in. Ships sailing close side by side have the same problem, and it's less funny." } ] },

      { t: 'Throwing water', sub: 'Force is momentum per second', s: [
        { k: 'draw', h: 'A wall, and then a cup',
          n: "Another way to get a force: throw the water at something. This jet hits a flat wall, and runs off sideways. Every second, so many kilograms lose all their forward speed. The force is that momentum per second: rho Q, times the change in velocity. Now bend the wall into a cup, and send the water back where it came from. The change is twice as big, and so is the push. Water turbines have buckets shaped like that.",
          items: [ nozzle(66, 1), ...wallDrops, art(0, 0, [{ d: 'M332 120H346V480H332Z', fill: STEEL, col: 'ink', w: 3 }], { at: 1 }), ar(352, 300, 412, 300, { w: 7, hs: 18, at: 3 }), T(382, 272, '$F$', { al: 'c', col: 'rose', px: 23, at: 3 }), T(215, 262, '$v$', { al: 'c', col: 'gold', px: 22, at: 2 }), ar(150, 278, 280, 278, { col: 'gold', w: 2.4, at: 2 }),
            nozzle(500, 4), ...cupDrops, art(0, 0, [{ d: 'M742 200H768A52 52 0 0 1 800 300A52 52 0 0 1 768 400H742', col: 'ink', w: 6 }], { at: 4 }), ar(826, 300, 946, 300, { w: 7, hs: 18, at: 5 }), T(886, 272, '$2F$', { al: 'c', col: 'rose', px: 23, at: 5 }),
            T(210, 145, '$v\\to0$', { al: 'c', px: 22, at: 2 }), T(650, 145, '$v\\to-v$', { al: 'c', px: 22, at: 5 }), T(480, 508, '$F=\\rho Q\\,\\Delta v$', { al: 'c', px: 27, at: 3 }) ] },
        { k: 'q', q: 'A fire hose delivers $20$ litres a second through a nozzle $3.0\\,\\text{cm}$ wide. How hard does it push back on whoever holds it? (The water in the hose itself is slow.)',
          qn: 'A fire hose gives twenty litres a second, through a nozzle three centimetres wide. In the hose itself the water is slow. How hard does it push back?',
          o: ['$141\\,\\text{N}$', '$283\\,\\text{N}$', '$566\\,\\text{N}$', '$1130\\,\\text{N}$'], c: 2, a: '$F=\\rho Qv=20\\times28.3=566\\,\\text{N}$',
          w: ['$v=\\dfrac{Q}{A}=\\dfrac{0.020}{\\pi(0.015)^2}=28.3\\,\\text{m s}^{-1}$', 'A takes the width for the radius', 'B slips in the $\\tfrac12$ of kinetic energy', 'D is for water sent right back, as in the cup'],
          an: 'Five hundred and sixty six newtons. The speed is flow over area, twenty eight point three metres per second, and twenty kilograms leave every second. A used the width as a radius, and B slipped in a half from kinetic energy. It takes two people to hold that hose.' },
        { k: 'calc', h: 'What does hovering cost?', q: 'A helicopter of $1000\\,\\text{kg}$ hovers on a rotor $10\\,\\text{m}$ across, in air of $1.2\\,\\text{kg m}^{-3}$. How fast must it throw the air down, and what power does that take at the least?',
          qn: 'A helicopter of one thousand kilograms hovers, on a rotor ten metres across. How fast must it throw the air down, and how much power does that take, at the very least?',
          fig: [ ...rotor, ln(634, 205, 870, 205, { col: 'ink', w: 6 }), art(752, 205, [{ d: 'M0 0V22M-46 48C-44 24 -10 20 14 22C30 24 40 34 46 42L108 36L112 22L122 24L120 50L44 60C30 74 -30 76 -46 48Z', fill: '#2c4a40', col: 'ink', w: 3 }]), T(890, 190, '$u$', { col: 'gold', px: 23, step: 0 }), ar(880, 180, 880, 222, { col: 'gold', w: 3, step: 0 }), ar(860, 400, 860, 484, { col: 'gold', w: 3, step: 0 }), T(872, 445, '$w$', { col: 'gold', px: 23, step: 0 }), T(890, 245, '$=\\tfrac12w$', { col: 'gold', px: 20, step: 1 }) ],
          steps: [
            { s: '$mg=(\\rho Au)\\,w$', why: 'kilograms per second through the rotor, times the speed they end up with', n: 'Momentum first. Rho A u kilograms a second go through the rotor. Far below, they all move down at w. That carries the weight.' },
            { s: '$mg\\,u=\\tfrac12(\\rho Au)\\,w^2\\;\\Rightarrow\\;u=\\tfrac12w$', why: 'work done at the rotor $=$ energy of the wind it leaves', n: "Now energy. The rotor pushes with m g on air moving at u, and all of that ends up as wind. Compare the two lines, and u is half of w." },
            { s: '$w=\\sqrt{\\dfrac{2mg}{\\rho A}}=\\sqrt{\\dfrac{19\\,620}{1.2\\times78.5}}=14.4\\,\\text{m s}^{-1}$', why: '$A=\\pi(5.0)^2=78.5\\,\\text{m}^2$', n: 'So w is the root of two m g over rho A. Fourteen point four metres per second.' },
            { s: '$P=mg\\,u=9810\\times7.21=70.8\\,\\text{kW}$', why: '$P\\propto1/\\sqrt A$', n: "The power is m g times u: seventy point eight kilowatts. A bigger rotor costs less. That's why the blades are so long, and why jet packs never last." } ] },
        { k: 'tip', more: true, h: 'The most you can take from the wind',
          p: 'Wind $v$ in front, $w$ behind, the mean at the wheel: $P=\\tfrac12\\rho A\\,\\tfrac{v+w}{2}\\,(v^2-w^2)$. Largest at $w=\\tfrac v3$, where the wheel takes $\\tfrac{16}{27}=59\\%$ (Betz). And $P\\propto v^3$.',
          n: "A windmill is a helicopter backwards. Take all the energy, and the air stops dead behind it, so no more gets through. Take none, and you have none. Best is to leave the wind a third of its speed. That gives sixteen twenty sevenths, fifty nine per cent, and no wheel in open wind can beat it." } ] },

      { t: 'Put it to work', sub: 'A meter with no moving parts', s: [
        { k: 'xq', ctx: 'Water flows without friction along a level pipe of area $20\\,\\text{cm}^2$ with a narrow part of $5.0\\,\\text{cm}^2$. Open tubes stand on both parts. In the tube on the narrow part the water stands $0.75\\,\\text{m}$ lower. ($g=9.81\\,\\text{m s}^{-2}$)',
          ctxn: 'Water flows along a level pipe of twenty square centimetres, with a narrow part of five. Open tubes stand on both. Over the narrow part, the water stands zero point seven five metres lower.',
          fig: [ PX.walls, ...PX.drops, ...stand(635, 401, 285, 305, 0, 9), ...stand(755, 423, 285, 385, 0, 9), ln(646, 305, 800, 305, { col: 'dim', dash: [4, 5], w: 1.6 }), ln(766, 385, 800, 385, { col: 'dim', dash: [4, 5], w: 1.6 }), { t: 'brace', x1: 795, y1: 305, x2: 795, y2: 385 }, T(808, 345, '0.75 m') ],
          parts: [
            { q: 'Explain why the water stands lower over the narrow part.', qn: 'Explain why the water stands lower over the narrow part.', m: 2,
              a: ['B1 The same flow through a smaller area: the water is faster there', 'B1 The pressure behind it gave it that speed, so the pressure there is lower and holds up less water'],
              an: 'One mark for the same flow through a smaller area, so faster. One for the pressure: it dropped to pay for that speed, so it holds up a shorter column.' },
            { q: 'Find the speed in the wide part, and the flow.', qn: 'Find the speed in the wide part, and the flow.', m: 4,
              a: ['M1 $v_2=4v_1$', 'M1 $\\rho g\\,\\Delta h=\\tfrac12\\rho(16-1)v_1^2$', 'A1 $v_1=\\sqrt{\\dfrac{2(9.81)(0.75)}{15}}=0.99\\,\\text{m s}^{-1}$', 'A1 $Q=(20\\times10^{-4})(0.99)=2.0$ litres per second'],
              w: 'Writing $(4-1)$ for $(16-1)$ is the usual loss: square first, then subtract.',
              an: "The narrow part is four times smaller, so four times faster. Rho g delta h equals a half rho times sixteen minus one, v squared. The density cancels: zero point nine nine metres per second, and two litres a second. It's sixteen minus one, not four minus one." },
            { q: 'The flow doubles. Find the new difference.', qn: 'The flow doubles. What is the new difference in height?', m: 2,
              a: ['M1 $\\Delta h\\propto v^2$', 'A1 $4\\times0.75=3.0\\,\\text{m}$'],
              an: 'The height goes as the speed squared. Double the flow, four times the height: three metres.' } ] },
        { k: 'sum', p: ['$p=p_0+\\rho gh$: height, never amount or shape', 'Wall: $F=\\tfrac12\\rho gbH^2$, at $\\tfrac H3$; air: half gone every $5\\,\\text{km}$', 'Push up $=\\rho_{\\text{fluid}}Vg$; upright while $M$ is above $G$', '$Av$ stays, $\\;p+\\tfrac12\\rho v^2+\\rho gz$ stays', '$F=\\rho Q\\,\\Delta v$: hoses, turbines, rotors'],
          n: "So the last litre wasn't special. Its height was. At rest, pressure carries what stands above, and that gives dams, air and floating. In motion, pressure pays for speed, and momentum gives you the push. The lectures add the press that lifts a car, the concrete dam that mustn't tip, and how long a bath takes to empty. Half the water goes in under a third of the time." } ] },
    ],
  });
})();
