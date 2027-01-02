// OFM topic 11, thermodynamics of gases: one lesson for the whole topic (FORMAT.md section 7).
// Colours: heat rose, work gold, internal energy lime, isothermal blue, adiabatic violet.
(function () {
  const ROSE = 'rgba(232,140,130,.28)', GOLD = 'rgba(232,189,98,.3)', LIME = 'rgba(190,220,120,.28)', VIO = 'rgba(178,150,230,.22)';
  // 0 to 1 between t0 and t0 + d; a bouncing 0 to 1
  const ramp = (t0, d) => `((abs(t-${t0})-abs(t-${t0 + d})+${d})/${2 * d})`;
  const tri = u => `abs((${u})-2*floor((${u})/2+0.5))`;
  const after = t0 => `((t-${t0}+abs(t-${t0}))/2)`;
  // a gas: n molecules in a box whose left edge, width, top and height are given (width, top, height may move); boost: [when, how much faster]
  const gas = (n, x0, w, y0, h, o = {}) => Array.from({ length: n }, (_, i) => {
    const a = .28 + .22 * ((i * 7) % 5) / 5, b = .24 + .26 * ((i * 3) % 7) / 7, k = o.sp || 1, z = o.boost ? `+${o.boost[1]}*${after(o.boost[0])}` : '';
    const u = c => tri(`${(c * k).toFixed(3)}*(t${z})+${((i * .618 * (c === a ? 1 : 3.77)) % 2).toFixed(3)}`);
    return { t: 'mover', x: `${x0}+(${w})*${u(a)}`, y: `${y0}+(${h})*${u(b)}`, r: o.r || 5.5, col: o.col || 'gold2', at: o.at || 0, until: o.until };
  });
  const flame = (x, y, s, at, more) => Object.assign({ t: 'art', x, y, s: `${s}*(1+0.07*sin(8*t))`, paths: [
    { d: 'M0 0C-26 -4 -30 -30 -14 -46C-12 -36 -6 -34 -4 -40C-4 -58 2 -68 8 -76C8 -58 28 -44 26 -22C25 -8 14 0 0 0Z', fill: '#e07a4a', col: '#e07a4a' },
    { d: 'M0 -3C-13 -5 -14 -20 -4 -30C0 -24 4 -28 5 -38C14 -28 16 -6 0 -3Z', fill: '#f6d27a', col: '#f6d27a' }], dur: .3, at }, more);
  const plunger = (x, y, h, at, more, L = 196) => Object.assign({ t: 'art', x, y, dur: .1, at, paths: [
    { d: `M0 ${-h / 2}H14V${h / 2}H0Z`, fill: '#7d8f86', col: 'ink' }, { d: `M14 -5H${L}V5H14Z`, fill: '#4b5d55', col: 'ink' }, { d: `M${L} -26H${L + 12}V26H${L}Z`, fill: '#7d8f86', col: 'ink' }] }, more);
  const lid = (x, y, w, at, more) => Object.assign({ t: 'art', x, y, dur: .1, at, paths: [{ d: `M0 -14H${w}V0H0Z`, fill: '#7d8f86', col: 'ink' }] }, more);
  const curve = (f, a, b, X, Y, n = 60) => Array.from({ length: n + 1 }, (_, i) => { const v = a + (b - a) * i / n; return [X(v), Y(f(v))]; });
  const T = (x, y, s, col, at, more) => Object.assign({ t: 'text', x, y, s, col, at }, more);

  // axes of a graph, with numbered ticks: [[value, 'label'], …]
  const axes = (x, y, w, h, xr, yr, at, xt = [], yt = []) => [{ t: 'arrow', x1: x, y1: y + h, x2: x + w + 14, y2: y + h, col: 'axis', w: 2, at, dur: .6 }, { t: 'arrow', x1: x, y1: y + h, x2: x, y2: y - 14, col: 'axis', w: 2, at, dur: .6 },
    ...xt.flatMap(([v, l]) => { const X = x + v / xr * w; return [{ t: 'line', x1: X, y1: y + h - 4, x2: X, y2: y + h + 4, col: 'axis', w: 1.6, at }, { t: 'text', x: X, y: y + h + 18, s: l, col: 'dim', px: 17, al: 'c', at }]; }),
    ...yt.flatMap(([v, l]) => { const Y = y + h - v / yr * h; return [{ t: 'line', x1: x - 4, y1: Y, x2: x + 4, y2: Y, col: 'axis', w: 1.6, at }, { t: 'text', x: x - 10, y: Y, s: l, col: 'dim', px: 17, al: 'r', at }]; })];

  // the work slices
  const sX = v => 560 + 66 * v, sY = p => 440 - 72.5 * p, sp = v => 3.4 / Math.pow(v, .75);
  const slices = Array.from({ length: 24 }, (_, i) => { const v = 1 + i * .125, y = sY(sp(v + .0625)); return { t: 'rect', x: sX(v), y, w: 8.25, h: 440 - y, col: 'gold', lw: .8, fill: GOLD, at: 3 + i / 27, dur: .3 }; });
  // three ways from A to B
  const rX = v => 110 + 80 * v, rY = p => 470 - 82.5 * p, rp = L => L.map(([v, p]) => [rX(v), rY(p)]);
  const route = (L, at, until) => [{ t: 'path', pts: rp(L).concat([[rX(5), 470], [rX(2), 470]]), close: true, fill: GOLD, col: 'rgba(0,0,0,0)', dur: .2, at, until }, { t: 'path', pts: rp(L), col: 'gold', w: 3.4, at, dur: 1.2 }, { t: 'flow', pts: rp(L), n: 1, r: 7, speed: 90, col: 'gold2', at, until }];
  // one gas, two squeezes
  const cX = v => 110 + 118.2 * v, cY = p => 480 - 103 * p, iso = v => 2 / v, adi = v => Math.pow(2 / v, 1.4);
  // the rectangular loop
  const lX = v => 110 + 117.5 * v, lY = p => 470 - 85 * p, loop = [[1, 1], [1, 3], [3, 3], [3, 1]].map(([v, p]) => [lX(v), lY(p)]);
  // Carnot with a monatomic gas, hot and cold temperatures as 3 to 2
  const kX = v => 110 + 128 * v, kY = p => 480 - 98 * p, VC = 2 * Math.pow(1.5, 1.5), VD = Math.pow(1.5, 1.5), ad = (v0, p0) => v => p0 * Math.pow(v0 / v, 5 / 3);
  const AB = curve(v => 3 / v, 1, 2, kX, kY, 30), BC = curve(ad(2, 1.5), 2, VC, kX, kY, 30), CD = curve(v => 2 / v, VC, VD, kX, kY, 30), DA = curve(ad(1, 3), VD, 1, kX, kY, 30);
  // the straight line
  const oX = v => 110 + 83.33 * v, oY = p => 480 - 58.33 * p, LV = `(1+4*${ramp(0.5, 9)})`;

  BVL.add('ofm-t11', {
    title: 'Thermodynamics of gases',
    intro: 'Why a hard push can light a fire: heat, work and the first law, the two heat capacities, slow and fast squeezes, engines and fridges, Carnot’s limit, and a gas that takes in heat and gets colder.',
    chapters: [
      { t: 'Fire from a push', sub: 'Slow does nothing, fast burns', s: [
        { k: 'draw', h: 'The fire piston',
          n: 'Here is some air sealed in a tube, with a scrap of cotton wool at the end. Push the plunger in slowly, to a tenth of the length, and nothing much happens. Now take the same tube and the same squeeze, but slam it. The cotton catches fire. No flame, no spark, only a push. So where did the fire come from?',
          items: [
            { t: 'path', pts: [[700, 130], [120, 130], [120, 220], [700, 220]], col: 'ink', w: 3.4, at: 0 },
            { t: 'circle', x: 138, y: 200, r: 12, col: 'ink', fill: 'rgba(240,244,232,.75)', at: 0.5 },
            T(160, 246, 'cotton wool', 'dim', 0.5, { px: 17, al: 'c', until: 1 }),
            ...gas(9, 128, '544', 138, '74', { at: 0, until: 1 }), plunger(680, 175, 86, 0, { until: 1 }),
            ...gas(9, 128, `544-496*${ramp(.2, 3.5)}`, 138, '74', { at: 1 }), plunger(`680-496*${ramp(.2, 3.5)}`, 175, 86, 1),
            ...[132, 152, 172].map(x => ({ t: 'arrow', x1: x, y1: 226, x2: x, y2: 262, col: 'rose', w: 2.4, at: 1.5 })),
            T(192, 248, 'heat leaks out through the wall', 'rose', 1.5, { px: 18 }),
            T(105, 175, 'slow', 'blue', 1, { al: 'r' }), T(725, 175, 'about $20\\,{}^\\circ\\text{C}$', 'blue', 1.9),
            { t: 'path', pts: [[700, 340], [120, 340], [120, 430], [700, 430]], col: 'ink', w: 3.4, at: 2 },
            { t: 'circle', x: 138, y: 410, r: 12, col: 'ink', fill: 'rgba(240,244,232,.75)', at: 2 },
            ...gas(9, 128, '544', 348, '74', { at: 2, until: 2.7 }), plunger(680, 385, 86, 2, { until: 2.7 }),
            ...gas(9, 128, `544-496*${ramp(.1, .25)}`, 348, '74', { at: 2.7, sp: 2.2, col: 'rose' }), plunger(`680-496*${ramp(.1, .25)}`, 385, 86, 2.7),
            T(105, 385, 'fast', 'violet', 2, { al: 'r' }), flame(146, 426, 1.05, 3), T(725, 385, 'over $450\\,{}^\\circ\\text{C}$', 'violet', 3),
            T(480, 490, 'same air, same squeeze', 'gold', 5, { al: 'c', px: 24 }) ] },
        { k: 'pts', h: 'By the end of this lesson you can', p: ['Use the first law, and get its signs right', 'Explain why $C_p$ beats $C_V$', 'Tell an isothermal from an adiabatic', 'Work out an engine’s efficiency, and its limit', 'Find where a gas takes in heat and cools'],
          n: 'By the end you\'ll have the numbers. You\'ll also know how good an engine could ever be, and meet a gas that takes in heat and gets colder.' },
      ] },

      { t: 'Two ways to warm a gas', sub: 'Heat, work and the first law', s: [
        { k: 'draw', h: 'What a push does to one molecule',
          n: "Start with one molecule. It hits a wall that\'s standing still, and comes back at the same speed. Now let the wall move in, like a bat meeting a ball. It comes back faster: in at four hundred metres a second, out at four hundred and ten. Push in a piston, and every molecule that hits it gets this. That\'s work, and the gas gets hotter.",
          items: [
            { t: 'line', x1: 150, y1: 130, x2: 150, y2: 250, col: 'dim', at: 0 }, { t: 'rect', x: 760, y: 130, w: 16, h: 120, col: 'ink', fill: '#4b5d55', at: 1 },
            { t: 'mover', x: `170+576*${tri('t/4')}`, y: 190, r: 11, trail: .5, at: 0 },
            T(460, 275, 'still wall: $400\\,\\text{m s}^{-1}$ in, $400\\,\\text{m s}^{-1}$ out', 'ink', 1.4, { al: 'c' }),
            { t: 'line', x1: 150, y1: 330, x2: 150, y2: 450, col: 'dim', at: 2 },
            { t: 'art', x: '850-30*(t-7*floor(t/7))', y: 390, dur: .1, at: 2, paths: [{ d: 'M0 -60H16V60H0Z', fill: '#8a6d2c', col: 'gold' }] },
            { t: 'arrow', x1: '846-30*(t-7*floor(t/7))', y1: 345, x2: '796-30*(t-7*floor(t/7))', y2: 345, col: 'gold', at: 2 },
            { t: 'mover', x: '170+135*((t-7*floor(t/7))-abs((t-7*floor(t/7))-4.06)+4.06)/2-195*(abs((t-7*floor(t/7))-4.06)-abs((t-7*floor(t/7))-6.87)+2.81)/2', y: 390, r: 11, col: 'rose', trail: .5, at: 2 },
            T(460, 478, 'wall moving in at $5\\,\\text{m s}^{-1}$: $400\\,\\text{m s}^{-1}$ in, $410\\,\\text{m s}^{-1}$ out', 'gold', 3, { al: 'c' }),
            T(460, 515, 'faster molecules: a hotter gas', 'rose', 5, { al: 'c' }) ] },
        { k: 'draw', h: 'The first law: follow the joules',
          n: 'The other way in is heat. Give this gas eight hundred joules from a flame. It pushes its lid up, and that lifting takes three hundred joules of work. The other five hundred stay inside, as faster molecules: internal energy. That\'s the first law: heat in equals the rise in internal energy plus the work the gas does.',
          items: [
            { t: 'path', pts: [[130, 140], [130, 430], [370, 430], [370, 140]], col: 'ink', w: 3.4, at: 0 },
            ...gas(11, 142, '216', 302, '118', { at: 0, until: 1 }), lid(132, 292, 236, 0, { until: 2 }),
            ...gas(11, 142, '216', 302, '118', { at: 1, until: 2, sp: 1.5 }),
            flame(250, 520, 1, 1), { t: 'arrow', x1: 195, y1: 500, x2: 195, y2: 442, col: 'rose', at: 1 }, { t: 'arrow', x1: 305, y1: 500, x2: 305, y2: 442, col: 'rose', at: 1 },
            T(392, 475, '$Q = 800\\,\\text{J}$', 'rose', 1),
            ...gas(11, 142, '216', `302-80*${ramp(.2, 3)}`, `118+80*${ramp(.2, 3)}`, { at: 2, sp: 1.7 }), lid(132, `292-80*${ramp(.2, 3)}`, 236, 2),
            { t: 'arrow', x1: 250, y1: 190, x2: 250, y2: 128, col: 'gold', w: 4, at: 2.5 }, T(392, 165, '$W = 300\\,\\text{J}$', 'gold', 2.5),
            T(392, 350, '$\\Delta U = 500\\,\\text{J}$', 'lime', 3),
            { t: 'rect', x: 610, y: 230, w: 90, h: 240, col: 'rose', fill: ROSE, at: 1 }, T(655, 350, '$Q$', 'rose', 1, { al: 'c', px: 24 }),
            { t: 'rect', x: 790, y: 230, w: 90, h: 90, col: 'gold', fill: GOLD, at: 2.5 }, T(835, 275, '$W$', 'gold', 2.5, { al: 'c', px: 24 }),
            { t: 'rect', x: 790, y: 320, w: 90, h: 150, col: 'lime', fill: LIME, at: 3 }, T(835, 395, '$\\Delta U$', 'lime', 3, { al: 'c', px: 24 }),
            T(655, 495, 'heat in', 'dim', 1, { al: 'c', px: 18 }), T(835, 495, 'where it went', 'dim', 3, { al: 'c', px: 18 }),
            T(745, 150, '$Q = \\Delta U + W$', 'ink', 4, { al: 'c', px: 32 }) ] },
        { k: 'tip', warn: true, h: 'Whose work?', wrong: 'Work is done on the gas, so $W$ is positive.',
          p: 'In $Q = \\Delta U + W$, $W$ is the work done by the gas. Squeeze it and $W$ is negative. Some books write $\\Delta U = Q + W$, with $W$ done on the gas. Same physics, other sign: say which you use.',
          n: 'Watch the sign. Here W is work done by the gas, so when you squeeze it, W is negative. Chemistry books often count work done on the gas. Both are fine; mixing them isn\'t.', strikeAt: 1 },
        { k: 'q', q: 'A gas absorbs $600\\,\\text{J}$ of heat while $250\\,\\text{J}$ of work is done on it. Its internal energy changes by', qn: 'A gas absorbs six hundred joules of heat while two hundred and fifty joules of work is done on it. How does its internal energy change?',
          o: ['$+350\\,\\text{J}$', '$+850\\,\\text{J}$', '$-350\\,\\text{J}$', '$-850\\,\\text{J}$'], c: 1, a: '$\\Delta U = Q - W = 600 - (-250) = +850\\,\\text{J}$',
          w: ['Work done on the gas: $W = -250\\,\\text{J}$', 'Both channels put energy in, so they add', '$+350\\,\\text{J}$ treats the gas as doing the work'],
          an: 'It rises by eight hundred and fifty joules. Energy comes in both ways, so they add. Three hundred and fifty is for a gas that did the work itself.' },
      ] },

      { t: 'Work is an area', sub: 'And it depends on the route', s: [
        { k: 'draw', h: 'Slices of $p\\,dV$',
          n: 'How much work, exactly? The gas pushes this piston, area A, with a force p A. Move it out by d x and the work is p A d x, which is p d V. On a graph, that\'s one thin slice. The piston slides out, the slices pile up, and the work is the area under the curve. Squeeze instead, and it counts as negative.',
          items: [
            { t: 'path', pts: [[460, 220], [80, 220], [80, 350], [460, 350]], col: 'ink', w: 3.4, at: 0 },
            ...gas(10, 90, '66', 230, '110', { at: 0, until: 3 }), plunger(166, 285, 126, 0, { until: 3 }, 100),
            { t: 'arrow', x1: 92, y1: 385, x2: 166, y2: 385, col: 'blue', at: 1, until: 3 }, T(180, 385, 'force $pA$', 'blue', 1, { until: 3 }),
            T(80, 440, '$dW = pA\\,dx = p\\,dV$', 'gold', 1.5, { px: 26 }),
            ...axes(560, 150, 330, 290, 5, 4, 2), { t: 'path', pts: curve(sp, 1, 4, sX, sY), col: 'blue', w: 3.4, at: 2.4 },
            T(546, 140, '$p$', 'dim', 2, { al: 'r' }), T(915, 440, '$V$', 'dim', 2),
            ...gas(10, 90, `66+240*${ramp(.2, 6)}`, 230, '110', { at: 3 }), plunger(`166+240*${ramp(.2, 6)}`, 285, 126, 3, {}, 100), ...slices,
            T(725, 485, '$W = \\int p\\,dV$ = area under the path', 'gold', 3.7, { al: 'c' }),
            T(80, 490, 'squeezing: $W$ is negative', 'rose', 4) ] },
        { k: 'draw', h: 'Three routes from A to B',
          n: 'Now take a monatomic gas from A to B, three ways. Raise the pressure first, then expand: nine hundred joules. Go straight across: six hundred. Expand first, then raise the pressure: only three hundred. Same ends, three different amounts of work. But internal energy depends only on the state, so its rise is the same each time. The heat makes up the difference, so heat depends on the route too.',
          items: [
            ...axes(110, 140, 480, 330, 6, 4, 0, [[2, '2'], [5, '5']], [[1, '1'], [3, '3']]),
            T(124, 118, '$p\\,/\\,10^5\\,\\text{Pa}$', 'dim', 0, { px: 17 }), T(390, 502, '$V\\,/\\,10^{-3}\\,\\text{m}^3$', 'dim', 0, { px: 17, al: 'c' }),
            { t: 'circle', x: rX(2), y: rY(1), r: 7, fill: 'ink', at: 0 }, { t: 'circle', x: rX(5), y: rY(3), r: 7, fill: 'ink', at: 0 },
            T(252, 400, 'A', 'ink', 0, { al: 'r', px: 22 }), T(524, 212, 'B', 'ink', 0, { px: 22 }),
            ...route([[2, 1], [2, 3], [5, 3]], 1, 2), ...route([[2, 1], [5, 3]], 2, 3), ...route([[2, 1], [5, 1], [5, 3]], 3, 4),
            T(640, 150, '$W$', 'gold', 1, { px: 22 }), T(740, 150, '$\\Delta U$', 'lime', 5, { px: 22 }), T(850, 150, '$Q$', 'rose', 6, { px: 22 }),
            T(640, 200, '$900\\,\\text{J}$', 'gold', 1), T(640, 250, '$600\\,\\text{J}$', 'gold', 2), T(640, 300, '$300\\,\\text{J}$', 'gold', 3),
            T(740, 200, '$1950\\,\\text{J}$', 'lime', 5), T(740, 250, '$1950\\,\\text{J}$', 'lime', 5), T(740, 300, '$1950\\,\\text{J}$', 'lime', 5),
            T(850, 200, '$2850\\,\\text{J}$', 'rose', 6), T(850, 250, '$2550\\,\\text{J}$', 'rose', 6), T(850, 300, '$2250\\,\\text{J}$', 'rose', 6),
            T(640, 375, '$\\Delta U = \\tfrac32\\,\\Delta(pV)$', 'lime', 5), T(640, 425, '$U$: only the state', 'lime', 5.5), T(640, 465, '$Q$, $W$: the route too', 'ink', 6) ] },
      ] },

      { t: 'One kelvin, two prices', sub: 'Heat capacities of a gas', s: [
        { k: 'draw', h: 'Warm one mole of helium by one kelvin',
          n: 'Here are two cylinders, each with a mole of helium. Warm both by one kelvin. On the left the lid is bolted, so there\'s no work, and the gas needs twelve and a half joules. On the right the gas lifts its lid as it warms. It needs the same twelve and a half for its molecules, and another eight point three for the lifting. So constant pressure costs more.',
          items: [
            ...[90, 330].flatMap(x => [{ t: 'path', pts: [[x, 150], [x, 420], [x + 170, 420], [x + 170, 150]], col: 'ink', w: 3.4, at: 0 }]),
            ...gas(9, 100, '150', 272, '138', { at: 0, until: 1 }), ...gas(9, 340, '150', 272, '138', { at: 0, until: 1 }),
            lid(92, 262, 166, 0), lid(332, 262, 166, 0, { until: 3 }),
            { t: 'rect', x: 72, y: 236, w: 24, h: 12, col: 'red', fill: 'red', at: 2 }, { t: 'rect', x: 254, y: 236, w: 24, h: 12, col: 'red', fill: 'red', at: 2 },
            ...gas(9, 100, '150', 272, '138', { at: 1, sp: 1.5 }), ...gas(9, 340, '150', 272, '138', { at: 1, sp: 1.5, until: 3 }),
            flame(175, 505, .9, 1), flame(415, 505, .9, 1),
            ...gas(9, 340, '150', `272-62*${ramp(.2, 3)}`, `138+62*${ramp(.2, 3)}`, { at: 3, sp: 1.5 }), lid(332, `262-62*${ramp(.2, 3)}`, 166, 3),
            { t: 'arrow', x1: 415, y1: 180, x2: 415, y2: 122, col: 'gold', w: 4, at: 3.4 },
            T(205, 480, 'volume fixed', 'dim', 2, { px: 18 }), T(445, 480, 'pressure fixed', 'dim', 3, { px: 18 }),
            { t: 'line', x1: 610, y1: 450, x2: 930, y2: 450, col: 'axis', w: 2, at: 2 },
            { t: 'rect', x: 640, y: 290, w: 100, h: 160, col: 'lime', fill: LIME, at: 2.4 }, T(690, 370, '$12.5\\,\\text{J}$', 'lime', 2.4, { al: 'c' }),
            { t: 'rect', x: 800, y: 290, w: 100, h: 160, col: 'lime', fill: LIME, at: 4 }, T(850, 370, '$12.5\\,\\text{J}$', 'lime', 4, { al: 'c' }),
            { t: 'rect', x: 800, y: 184, w: 100, h: 106, col: 'gold', fill: GOLD, at: 4.5 }, T(850, 237, '$8.3\\,\\text{J}$', 'gold', 4.5, { al: 'c' }),
            T(690, 480, '$C_V$', 'ink', 2.4, { al: 'c', px: 24 }), T(850, 480, '$C_p$', 'ink', 4, { al: 'c', px: 24 }), T(850, 155, '$20.8\\,\\text{J}$', 'rose', 5, { al: 'c', px: 22 }) ] },
        { k: 'eq', h: 'Why the gap is exactly $R$', lines: ['\\Delta U = nC_V\\,\\Delta T \\quad\\text{(any process)}', 'W = p\\,\\Delta V = nR\\,\\Delta T \\quad\\text{(constant } p)', 'nC_p\\,\\Delta T = nC_V\\,\\Delta T + nR\\,\\Delta T', 'C_p - C_V = R'], box: 3, at: [0, 1, 2, 3],
          note: 'At constant pressure $nC_p\\,\\Delta T$ is the heat. $\\Delta U$ is still $nC_V\\,\\Delta T$.',
          n: 'Internal energy depends only on temperature, so its change is n C V delta T, whatever the process. At constant pressure the work is p delta V, which is n R delta T. Put both into the first law. Cancel, and C p minus C V is exactly R, for every ideal gas.' },
        { k: 'tbl', h: 'Counting the ways to move', rows: [['Gas', 'Ways to move', 'Fixed volume', 'Fixed pressure', 'Gamma'], ['monatomic', '$3$', '$\\tfrac32R$', '$\\tfrac52R$', '$1.67$'], ['diatomic', '$5$', '$\\tfrac52R$', '$\\tfrac72R$', '$1.40$'], ['bent molecule', '$6$', '$3R$', '$4R$', '$1.33$']],
          n: 'Each way a molecule can move adds half an R. Helium only flies about: three ways. Nitrogen also spins: five. Add R for C p, and divide. That ratio is gamma, one point four for air, and you\'ll need it in a minute.' },
        { k: 'q', q: 'One mole of helium is warmed by $10\\,\\text{K}$ at constant pressure, then cooled by $10\\,\\text{K}$ at constant volume. The net heat it takes in is', qn: 'One mole of helium is warmed by ten kelvin at constant pressure, then cooled by ten kelvin at constant volume. What net heat does it take in?',
          o: ['$0$', '$83\\,\\text{J}$', '$125\\,\\text{J}$', '$208\\,\\text{J}$'], c: 1, a: '$Q = 10C_p - 10C_V = 10R = 83\\,\\text{J}$',
          w: ['In at the $C_p$ price, out at the $C_V$ price', '$0$ treats heat as something the gas contains; only $\\Delta U = 0$', '$208\\,\\text{J}$ and $125\\,\\text{J}$ are the two halves on their own'],
          an: 'Eighty three joules. It takes in heat at the C p price and gives it back at the C V price, and the difference, ten R, went on work. Zero is right for internal energy, not heat.' },
      ] },

      { t: 'Slow squeeze, fast squeeze', sub: 'Isothermal and adiabatic', s: [
        { k: 'draw', h: 'Two curves from one point',
          n: 'Back to our tube. Push slowly, and heat leaks out as fast as work goes in. The temperature holds, so p V is constant: an isothermal. Push fast, and nothing has time to leak. That\'s adiabatic: Q is zero, and the work heats the gas. Hotter gas pushes back harder, so this curve is steeper, gamma times steeper where they meet. Let it expand instead, and it cools, and drops below.',
          items: [
            ...axes(110, 130, 520, 350, 4.4, 3.398, 0), T(96, 122, '$p$', 'dim', 0, { al: 'r' }), T(655, 480, '$V$', 'dim', 0),
            { t: 'circle', x: cX(2), y: cY(1), r: 7, fill: 'ink', at: 0 },
            { t: 'path', pts: curve(iso, 2, .9, cX, cY), col: 'blue', w: 3.4, at: 1, dur: 3 },
            { t: 'mover', x: `110+118.2*(2-1.1*${ramp(.2, 3)})`, y: `480-103*2/(2-1.1*${ramp(.2, 3)})`, r: 8, col: 'blue', at: 1 },
            T(670, 150, 'isothermal', 'blue', 2, { px: 24 }), T(670, 188, '$pV$ constant, $\\Delta U = 0$', 'blue', 2), T(670, 240, '$Q = W = nRT\\ln\\dfrac{V_2}{V_1}$', 'blue', 2.5),
            { t: 'path', pts: curve(adi, 2, .9, cX, cY), col: 'violet', w: 3.4, at: 3, dur: 1 },
            { t: 'mover', x: `110+118.2*(2-1.1*${ramp(.1, 1)})`, y: `480-103*(2/(2-1.1*${ramp(.1, 1)}))^1.4`, r: 8, col: 'violet', at: 3 },
            T(670, 310, 'adiabatic', 'violet', 4, { px: 24 }), T(670, 348, '$Q = 0$, so $W = -\\Delta U$', 'violet', 4), T(670, 386, '$pV^\\gamma$ constant', 'violet', 5),
            T(128, 400, 'start', 'dim', 0, { px: 17 }), { t: 'arrow', x1: 176, y1: 398, x2: cX(2) - 14, y2: cY(1) - 3, col: 'dim', w: 1.6, at: 0 },
            { t: 'path', pts: curve(iso, 2, 4.2, cX, cY), col: 'blue', w: 3.4, at: 6, dur: 1.5 }, { t: 'path', pts: curve(adi, 2, 4.2, cX, cY), col: 'violet', w: 3.4, at: 6, dur: 1.5 },
            { t: 'mover', x: `110+118.2*(2+2.2*${ramp(.1, 2)})`, y: `480-103*(2/(2+2.2*${ramp(.1, 2)}))^1.4`, r: 8, col: 'violet', at: 6 },
            T(530, 350, 'expanding: cooler', 'violet', 6.5, { al: 'c', px: 18 }), { t: 'arrow', x1: 540, y1: 366, x2: 566, y2: 430, col: 'violet', w: 1.8, at: 6.5 } ] },
        { k: 'eq', h: 'Where $pV^\\gamma$ comes from', lines: ['0 = nC_V\\,dT + p\\,dV', 'n\\,dT = \\frac{p\\,dV + V\\,dp}{R}', '\\gamma\\,\\frac{dV}{V} + \\frac{dp}{p} = 0', 'pV^\\gamma = \\text{constant}, \\qquad TV^{\\gamma-1} = \\text{constant}'], box: 3, at: [0, 1, 2, 3],
          note: 'For a slow, reversible change with no heat flow.',
          n: 'With no heat, n C V d T plus p d V is zero. The gas law trades d T for changes in p and V. Tidy up, and gamma d V over V plus d p over p is zero. Integrate, and p V to the gamma is constant. Swap p for T, and the power drops by one.' },
        { k: 'calc', h: 'Lighting the cotton', q: 'Air ($\\gamma = 1.40$) at $293\\,\\text{K}$ and $1.0\\times10^5\\,\\text{Pa}$ is squeezed adiabatically to one tenth of its volume. Find the new temperature and pressure. If the cotton catches at $673\\,\\text{K}$, how far did you need to squeeze?', qn: 'Air at two hundred and ninety three kelvin is squeezed adiabatically to a tenth of its volume. Find the new temperature and pressure. If the cotton catches at six hundred and seventy three kelvin, how far did you need to squeeze?',
          steps: [
            { s: '$T_2 = T_1\\left(\\dfrac{V_1}{V_2}\\right)^{\\gamma-1} = 293\\times10^{0.40} = 736\\,\\text{K}$', why: '$TV^{\\gamma-1}$ is constant: the power is $0.40$', n: 'T times V to the nought point four is constant. So T goes up by ten to the nought point four, about two and a half times, to seven hundred and thirty six kelvin. There\'s the fire.' },
            { s: '$p_2 = p_1\\left(\\dfrac{V_1}{V_2}\\right)^{\\gamma} = 1.0\\times10^5\\times10^{1.40} = 2.5\\times10^6\\,\\text{Pa}$', why: 'a slow squeeze would give only $1.0\\times10^6\\,\\text{Pa}$', n: 'For pressure the power is one point four. Twenty five times atmospheric, where a slow squeeze would only give ten.' },
            { s: '$\\dfrac{V_1}{V_2} = \\left(\\dfrac{673}{293}\\right)^{1/0.40} = 2.297^{2.5} = 8.0$', why: 'undo the power: $1/0.40 = 2.5$', n: 'Last part: undo the power. Raise the temperature ratio to two point five, and you get eight. An eighth of the volume is enough, if you\'re quick.' } ] },
        { k: 'draw', h: 'Breaking the wall',
          n: 'Now a trap. This box is insulated, with gas on the left and nothing on the right. Break the wall. The gas rushes across, but it has nothing to push, so it does no work. No heat either. So the temperature doesn\'t change. The adiabatic formula needs a slow, reversible change, and this is neither.',
          items: [
            { t: 'rect', x: 150, y: 140, w: 660, h: 260, col: 'ink', lw: 4, at: 1 }, { t: 'rect', x: 138, y: 128, w: 684, h: 284, col: 'dim', dash: [6, 6], lw: 1.6, at: 1 },
            { t: 'line', x1: 480, y1: 142, x2: 480, y2: 398, col: 'gold', w: 5, at: 1, until: 2 }, T(645, 270, 'vacuum', 'dim', 1, { al: 'c', until: 2 }),
            ...gas(18, 164, '300', 154, '232', { at: 1, until: 2, r: 7 }), ...gas(18, 164, `300+332*${ramp(0, 1.6)}`, 154, '232', { at: 2, r: 7 }),
            T(200, 450, '$W = 0$', 'gold', 3, { px: 24, al: 'c' }), T(380, 450, '$Q = 0$', 'rose', 4, { px: 24, al: 'c' }), T(580, 450, '$\\Delta U = 0$', 'lime', 5, { px: 24, al: 'c' }), T(780, 450, '$T$ unchanged', 'ink', 5, { px: 24, al: 'c' }),
            T(480, 502, 'not $TV^{\\gamma-1}$: that needs a slow push on something', 'violet', 6, { al: 'c' }) ] },
        { k: 'q', q: 'A monatomic gas at $320\\,\\text{K}$ fills one eighth of an insulated box; the rest is vacuum. The partition breaks. The final temperature is', qn: 'A monatomic gas at three hundred and twenty kelvin fills one eighth of an insulated box. The rest is vacuum. The partition breaks. What is the final temperature?',
          o: ['$40\\,\\text{K}$', '$80\\,\\text{K}$', '$320\\,\\text{K}$', '$1280\\,\\text{K}$'], c: 2, a: '$320\\,\\text{K}$: no heat, no work',
          w: ['$Q = 0$ and $W = 0$, so $\\Delta U = 0$', '$80\\,\\text{K}$ uses $TV^{\\gamma-1}$: true only if it had pushed a piston slowly', '$40\\,\\text{K}$ divides by eight, which is the pressure'],
          an: 'Still three hundred and twenty. No heat, no work, no change. Eighty kelvin is for a gas that slowly pushes a piston out. Forty divides by eight, and that\'s what happens to the pressure.' },
      ] },

      { t: 'Round the loop', sub: 'Engines and fridges', s: [
        { k: 'draw', h: 'The work you keep',
          n: "An engine has to get back to where it started, so its path is a loop. Going out at high pressure, the gas does this much work. Coming back at low pressure, we do this much on it. The difference, the area inside, is yours to keep. After a lap the internal energy is back where it began, so net heat equals net work. Clockwise is an engine. Anticlockwise is a fridge.",
          items: [
            ...axes(110, 130, 470, 340, 4, 4, 0), T(96, 122, '$p$', 'dim', 0, { al: 'r' }), T(605, 470, '$V$', 'dim', 0),
            { t: 'path', pts: [loop[1], loop[2], [lX(3), 470], [lX(1), 470]], close: true, fill: GOLD, col: 'rgba(0,0,0,0)', at: 1, until: 3, dur: .3 },
            { t: 'path', pts: [loop[0], loop[3], [lX(3), 470], [lX(1), 470]], close: true, fill: ROSE, col: 'rose', w: 1.6, at: 2, until: 3, dur: .3 },
            { t: 'path', pts: loop, close: true, col: 'gold', w: 3.6, at: 0, dur: 2 }, { t: 'path', pts: loop, close: true, fill: GOLD, col: 'gold', w: 3.6, at: 3, dur: .2 },
            { t: 'flow', pts: loop, close: true, n: 1, r: 9, speed: 150, col: 'gold2', at: 0 },
            T(345, 238, 'work out', 'gold', 1, { al: 'c', until: 3 }), T(345, 430, 'work back in', 'rose', 2, { al: 'c', until: 3 }),
            T(345, 300, 'net work', 'gold2', 3, { al: 'c', px: 26 }),
            T(640, 180, 'one lap: $\\Delta U = 0$', 'lime', 4, { px: 22 }), T(640, 230, '$Q_{\\text{net}} = W_{\\text{net}}$ = area', 'gold', 4.5, { px: 22 }),
            T(640, 320, 'clockwise: engine', 'ink', 5, { px: 22 }), T(640, 370, 'anticlockwise: fridge', 'ink', 6, { px: 22 }) ] },
        { k: 'calc', h: 'How good is this engine?', q: 'A monatomic gas goes round the loop A B C D, with $p$ in $10^5\\,\\text{Pa}$ and $V$ in $10^{-3}\\,\\text{m}^3$. Find its efficiency.', qn: 'A monatomic gas goes round this rectangle, A, B, C, D. Each side of it runs from one to three, in the units shown. Find the efficiency.',
          fig: [...axes(640, 160, 260, 250, 4, 4, undefined, [[1, '1'], [3, '3']], [[1, '1'], [3, '3']]), { t: 'path', pts: [[705, 347.5], [705, 222.5], [835, 222.5], [835, 347.5]], close: true, col: 'gold', w: 3.4, fill: GOLD },
            { t: 'flow', pts: [[705, 347.5], [705, 222.5], [835, 222.5], [835, 347.5]], close: true, n: 1, r: 7, speed: 80, col: 'gold2' },
            { t: 'text', x: 690, y: 365, s: 'A', al: 'r' }, { t: 'text', x: 690, y: 206, s: 'B', al: 'r' }, { t: 'text', x: 848, y: 206, s: 'C' }, { t: 'text', x: 848, y: 365, s: 'D' }, { t: 'text', x: 628, y: 140, s: '$p$', col: 'dim', al: 'r' }, { t: 'text', x: 925, y: 410, s: '$V$', col: 'dim' },
            { t: 'text', x: 770, y: 285, s: '$400\\,\\text{J}$', col: 'gold2', al: 'c', step: 0 }, { t: 'arrow', x1: 655, y1: 285, x2: 698, y2: 285, col: 'rose', step: 1 }, { t: 'arrow', x1: 770, y1: 168, x2: 770, y2: 215, col: 'rose', step: 2 } ],
          steps: [
            { s: '$W = (2\\times10^5)(2\\times10^{-3}) = 400\\,\\text{J}$', why: 'the area inside', n: 'The net work is the area inside: two times two, four hundred joules.' },
            { s: 'A to B: $Q = \\Delta U = \\tfrac32(300 - 100) = 300\\,\\text{J}$', why: '$\\Delta U = \\tfrac32\\Delta(pV)$, and no work', n: 'Where does heat go in? From A to B it\'s all internal energy, three halves of the change in p V: three hundred joules.' },
            { s: 'B to C: $Q = \\tfrac32(900 - 300) + 600 = 1500\\,\\text{J}$', why: 'internal energy plus work', n: 'B to C is nine hundred of internal energy plus six hundred of work.' },
            { s: '$\\eta = \\dfrac{W}{Q_{\\text{in}}} = \\dfrac{400}{300 + 1500} = 22\\%$', why: 'on C to D and D to A heat leaves: do not subtract it', n: 'The other two sides give heat out. So it\'s four hundred over eighteen hundred, twenty two per cent. Divide by the net heat instead, and every engine would be perfect.' } ] },
        { k: 'draw', h: 'An engine, and an engine backwards',
          n: 'Here\'s an engine. Five hundred joules come from the hot side, two hundred leave as work, three hundred are dumped in the cold. That\'s forty per cent. A fridge turns the arrows round. A hundred joules of work lift three hundred out of the cold, and all four hundred land in the kitchen. Three hundred moved for a hundred paid: a coefficient of performance of three.',
          items: [
            { t: 'boxes', at: 0, list: [{ x: 230, y: 140, w: 220, h: 54, s: 'hot', col: 'rose' }, { x: 230, y: 480, w: 220, h: 54, s: 'cold', col: 'blue' }] }, { t: 'circle', x: 230, y: 310, r: 44, col: 'ink', fill: 'rgba(10,25,20,.8)', at: 0 }, T(230, 310, 'engine', 'ink', 0, { al: 'c', px: 18 }),
            { t: 'arrow', x1: 230, y1: 170, x2: 230, y2: 262, col: 'rose', w: 9, hs: 20, at: 1 }, { t: 'flow', pts: [[230, 170], [230, 262]], n: 4, col: 'ink', speed: 50, at: 1 }, T(212, 212, '$500\\,\\text{J}$', 'rose', 1, { al: 'r' }),
            { t: 'arrow', x1: 276, y1: 310, x2: 372, y2: 310, col: 'gold', w: 5, hs: 16, at: 1.4 }, { t: 'flow', pts: [[276, 310], [372, 310]], n: 2, col: 'ink', speed: 50, at: 1.4 }, T(322, 284, '$200\\,\\text{J}$', 'gold', 1.4, { al: 'c' }),
            { t: 'arrow', x1: 230, y1: 356, x2: 230, y2: 450, col: 'blue', w: 6, hs: 17, at: 1.7 }, { t: 'flow', pts: [[230, 356], [230, 450]], n: 3, col: 'ink', speed: 50, at: 1.7 }, T(212, 402, '$300\\,\\text{J}$', 'blue', 1.7, { al: 'r' }),
            T(262, 402, '$\\eta = \\dfrac{W}{Q_{\\text{in}}} = 40\\%$', 'gold', 2),
            { t: 'line', x1: 480, y1: 120, x2: 480, y2: 500, col: 'dim', w: 1.4, dash: [5, 6], at: 3 },
            { t: 'boxes', at: 3, list: [{ x: 690, y: 140, w: 220, h: 54, s: 'kitchen', col: 'rose' }, { x: 690, y: 480, w: 220, h: 54, s: 'inside the fridge', col: 'blue' }] }, { t: 'circle', x: 690, y: 310, r: 44, col: 'ink', fill: 'rgba(10,25,20,.8)', at: 3 }, T(690, 310, 'fridge', 'ink', 3, { al: 'c', px: 18 }),
            { t: 'arrow', x1: 832, y1: 310, x2: 738, y2: 310, col: 'gold', w: 3.5, hs: 13, at: 4 }, { t: 'flow', pts: [[832, 310], [738, 310]], n: 1, col: 'ink', speed: 50, at: 4 }, T(790, 286, '$100\\,\\text{J}$', 'gold', 4, { al: 'c' }),
            { t: 'arrow', x1: 690, y1: 450, x2: 690, y2: 358, col: 'blue', w: 6, hs: 17, at: 4.3 }, { t: 'flow', pts: [[690, 450], [690, 358]], n: 3, col: 'ink', speed: 50, at: 4.3 }, T(672, 402, '$300\\,\\text{J}$', 'blue', 4.3, { al: 'r' }),
            { t: 'arrow', x1: 690, y1: 264, x2: 690, y2: 172, col: 'rose', w: 8, hs: 19, at: 4.7 }, { t: 'flow', pts: [[690, 264], [690, 172]], n: 4, col: 'ink', speed: 50, at: 4.7 }, T(672, 216, '$400\\,\\text{J}$', 'rose', 4.7, { al: 'r' }),
            T(722, 402, '$\\text{COP} = \\dfrac{Q_c}{W} = 3$', 'gold', 5) ] },
        { k: 'q', q: 'A fridge runs with its door open in a sealed, insulated kitchen. The kitchen as a whole', qn: 'A fridge runs with its door open in a sealed, insulated kitchen. What happens to the kitchen as a whole?',
          o: ['cools down', 'warms up', 'stays the same', 'cools at first, then stays cool'], c: 1, a: 'It warms up, by the electrical work $W$',
          w: ['$Q_h = Q_c + W$: more heat goes out at the back than comes in at the front', '“Cools” looks only at the front', '“Stays the same” forgets the electricity coming in'],
          an: 'It warms up. Whatever the fridge takes in at the front it puts out at the back, plus the electrical work. Cooling counts only the front. Staying the same forgets the energy coming in along the cable.' },
      ] },

      { t: 'The best possible engine', sub: 'Carnot, and why', s: [
        { k: 'draw', h: 'The Carnot cycle',
          n: 'What\'s the best loop of all? Carnot\'s rule: never let heat drop across a temperature gap. From A to B, expand at the hot temperature, taking heat in. Insulate it, and let it expand and cool to C. From C to D, squeeze at the cold temperature, giving heat out. Insulate again, and squeeze back to A. No engine between the same two temperatures does better.',
          items: [
            ...axes(110, 130, 520, 350, 4.0625, 3.571, 0), T(96, 122, '$p$', 'dim', 0, { al: 'r' }), T(655, 480, '$V$', 'dim', 0),
            { t: 'path', pts: AB.concat(BC, CD, DA), close: true, fill: GOLD, col: 'rgba(0,0,0,0)', at: 6, dur: .2 },
            { t: 'path', pts: AB, col: 'rose', w: 4, at: 2 }, { t: 'path', pts: BC, col: 'violet', w: 4, at: 3 }, { t: 'path', pts: CD, col: 'blue', w: 4, at: 4 }, { t: 'path', pts: DA, col: 'violet', w: 4, at: 5 },
            { t: 'flow', pts: AB, n: 1, r: 8, speed: 60, at: 2, until: 3 }, { t: 'flow', pts: BC, n: 1, r: 8, speed: 60, at: 3, until: 4 }, { t: 'flow', pts: CD, n: 1, r: 8, speed: 60, at: 4, until: 5 }, { t: 'flow', pts: DA, n: 1, r: 8, speed: 60, at: 5, until: 6 }, { t: 'flow', pts: AB.concat(BC, CD, DA), close: true, n: 1, r: 8, speed: 170, at: 6 },
            T(kX(1) - 14, kY(3) - 8, 'A', 'ink', 2, { al: 'r', px: 22 }), T(kX(2) + 12, kY(1.5) - 14, 'B', 'ink', 2.6, { px: 22 }), T(kX(VC) + 12, kY(.544) - 12, 'C', 'ink', 3.5, { px: 22 }), T(kX(VD) - 12, kY(1.089) + 18, 'D', 'ink', 4.6, { al: 'r', px: 22 }),
            { t: 'arrow', x1: 360, y1: 190, x2: 312, y2: 252, col: 'rose', at: 2 }, T(368, 178, '$Q_h$ in, at $T_h$', 'rose', 2), { t: 'arrow', x1: 440, y1: 424, x2: 412, y2: 458, col: 'blue', at: 4 }, T(302, 462, '$Q_c$ out, at $T_c$', 'blue', 4, { px: 18, al: 'c' }),
            T(680, 175, 'AB: isothermal, $T_h$', 'rose', 2), T(680, 225, 'BC: adiabatic', 'violet', 3), T(680, 275, 'CD: isothermal, $T_c$', 'blue', 4), T(680, 325, 'DA: adiabatic', 'violet', 5),
            T(680, 400, 'nothing beats it', 'gold', 6), T(680, 432, 'between $T_h$ and $T_c$', 'gold', 6) ] },
        { k: 'eq', h: 'The limit', lines: ['Q_h = nRT_h\\ln\\frac{V_B}{V_A}, \\qquad Q_c = nRT_c\\ln\\frac{V_C}{V_D}', '\\frac{V_B}{V_A} = \\frac{V_C}{V_D} \\;\\Rightarrow\\; \\frac{Q_c}{Q_h} = \\frac{T_c}{T_h}', '\\eta_{\\max} = 1 - \\frac{T_c}{T_h}', '\\frac{Q_h}{T_h} = \\frac{Q_c}{T_c} \\quad\\text{(entropy } \\Delta S = Q/T)'], box: 2, at: [0, 1, 2, 3],
          note: 'Also in the lecture, a model petrol engine (Otto): $\\eta = 1 - r^{1-\\gamma}$.',
          n: 'The heats are isothermal works, each with a logarithm. The adiabatics make the volume ratios equal, so the logarithms cancel, and the heats go as the temperatures. So the best efficiency is one minus T cold over T hot. Heat over temperature has a name, entropy, and this loop gives out exactly as much as it takes in. Real engines always make extra.' },
        { k: 'q', q: 'An engine works between $327\\,{}^\\circ\\text{C}$ and $27\\,{}^\\circ\\text{C}$. The greatest efficiency it could have is', qn: 'An engine works between three hundred and twenty seven and twenty seven degrees Celsius. What is its greatest possible efficiency?',
          o: ['$92\\%$', '$50\\%$', '$100\\%$', '$33\\%$'], c: 1, a: '$1 - \\dfrac{300}{600} = 50\\%$',
          w: ['Kelvin first: $600\\,\\text{K}$ and $300\\,\\text{K}$', '$92\\%$ is $1 - 27/327$, in Celsius', '$100\\%$ needs a cold side at absolute zero', '$33\\%$ adds the temperatures: $300/(600 + 300)$'],
          an: 'Fifty per cent. In kelvin it\'s three hundred over six hundred. Ninety two comes from using Celsius. A hundred would need a cold side at absolute zero.' },
      ] },

      { t: 'Takes in heat, gets colder', sub: 'Olympiad corner and exam practice', s: [
        { k: 'draw', h: 'Down a straight line',
          n: 'A monatomic gas expands down a straight line. At first it takes in heat and warms up. Halfway, the line just touches its hottest isothermal, and from there the gas cools. So is it giving out heat now? Not yet. Heat turns round only where the line touches an adiabatic, further on, here. In between, it takes in heat and gets colder, because it spends more on work than the heat brings in.',
          items: [
            ...axes(110, 130, 500, 350, 6, 6, 0, [[1, '1'], [3, '3'], [3.75, '3.75'], [5, '5']], [[1, '1'], [5, '5']]), T(124, 112, '$p\\,/\\,10^5\\,\\text{Pa}$', 'dim', 0, { px: 17 }), T(276, 515, '$V\\,/\\,10^{-3}\\,\\text{m}^3$', 'dim', 0, { px: 17, al: 'c' }),
            { t: 'line', x1: oX(1), y1: oY(5), x2: oX(5), y2: oY(1), col: 'dim', w: 2.4, at: 0 },
            { t: 'line', x1: oX(1), y1: oY(5), x2: oX(3), y2: oY(3), col: 'rose', w: 5, at: 1 },
            { t: 'mover', x: `110+83.33*${LV}`, y: `480-58.33*(6-${LV})`, r: 9, at: 1 },
            { t: 'path', pts: curve(v => 9 / v, 1.6, 5.8, oX, oY), col: 'blue', w: 2.2, dash: [7, 6], at: 2 }, { t: 'circle', x: oX(3), y: oY(3), r: 7, fill: 'blue', at: 2 }, T(612, 384, 'isothermal', 'blue', 2, { px: 17 }),
            { t: 'path', pts: curve(v => 2.25 * Math.pow(3.75 / v, 5 / 3), 2.1, 5.9, oX, oY), col: 'violet', w: 2.2, dash: [7, 6], at: 5 }, { t: 'circle', x: oX(3.75), y: oY(2.25), r: 7, fill: 'violet', at: 5 }, T(612, 420, 'adiabatic', 'violet', 5, { px: 17 }),
            { t: 'line', x1: oX(3), y1: oY(3), x2: oX(3.75), y2: oY(2.25), col: 'gold', w: 6, at: 6 }, { t: 'line', x1: oX(3.75), y1: oY(2.25), x2: oX(5), y2: oY(1), col: 'blue', w: 5, at: 5.5 },
            T(650, 150, 'heat in, warming', 'rose', 1, { px: 22 }), T(650, 215, 'heat in, cooling', 'gold', 6, { px: 22 }), T(650, 246, 'a negative heat capacity', 'gold', 6.4, { px: 18 }), T(650, 311, 'heat out, cooling', 'blue', 5.5, { px: 22 }) ] },
        { k: 'calc', h: 'The heat it really takes in', q: 'That gas goes from $(1.0\\times10^{-3}\\,\\text{m}^3,\\,5.0\\times10^5\\,\\text{Pa})$ to $(5.0\\times10^{-3}\\,\\text{m}^3,\\,1.0\\times10^5\\,\\text{Pa})$ along $p = a - bV$. How much heat flows in, counting only the part where heat flows in?', qn: 'That gas goes from one litre at five hundred kilopascals to five litres at one hundred, along p equals a minus b V. Counting only the part where heat flows in, how much does?',
          steps: [
            { s: 'Whole path: $\\Delta U = 0$, $W = \\tfrac12(5 + 1)(4)\\times10^2 = 1200\\,\\text{J}$', why: '$pV$ is $500\\,\\text{J}$ at both ends. The tempting answer is $1200\\,\\text{J}$', n: 'The product p V is the same at both ends, so internal energy is too, and the net heat is the area, twelve hundred joules. Tempting, but that\'s heat in minus heat out.' },
            { s: '$\\dfrac{dQ}{dV} = \\tfrac32\\dfrac{d(pV)}{dV} + p = \\tfrac32(a - 2bV) + a - bV$', why: 'the first law for a small step, $pV = aV - bV^2$', n: 'So write the first law for one small step: three halves of the change in p V, plus p d V.' },
            { s: 'Zero at $V = \\dfrac{5a}{8b} = 3.75\\times10^{-3}\\,\\text{m}^3$, where $p = 2.25\\times10^5\\,\\text{Pa}$', why: '$a = 6.0\\times10^5\\,\\text{Pa}$, $a/b = 6.0\\times10^{-3}\\,\\text{m}^3$', n: 'It\'s zero at five a over eight b, three point seven five litres. Heat flows in up to there, and out after.' },
            { s: '$Q_{\\text{in}} = \\tfrac32(844 - 500) + \\tfrac12(5 + 2.25)(2.75)\\times10^2 = 1.51\\times10^3\\,\\text{J}$', why: '$516\\,\\text{J} + 997\\,\\text{J}$; then about $310\\,\\text{J}$ flows out', n: 'Up to there, add the internal energy and the work: about fifteen hundred and ten joules. Then three hundred and ten come back out. For an efficiency, you divide by the first number.' } ] },
        { k: 'tip', oly: true, h: 'One formula for every path', p: 'Along $pV^n = $ constant, $C = C_V + \\dfrac{R}{1 - n}$. Check: $n = 0$ gives $C_p$, $n = \\gamma$ gives $0$, $n \\to 1$ gives infinity. Between $1$ and $\\gamma$ it is negative.',
          n: 'Along any path where p V to the n is constant, the heat capacity is C V plus R over one minus n. Put n at zero and out comes C p. Put in gamma and you get zero. Between one and gamma, it\'s negative.' },
        { k: 'xq', ctx: 'A bicycle pump holds $0.040\\,\\text{mol}$ of air ($\\gamma = 1.40$, $C_V = \\tfrac52R$) at $300\\,\\text{K}$. With the outlet blocked, the handle is pushed in quickly until the volume is one fifth of its first value.', ctxn: 'A bicycle pump holds zero point zero four moles of air at three hundred kelvin. With the outlet blocked, the handle is pushed in quickly, to one fifth of the volume.',
          parts: [
            { q: 'Use the first law to explain why the air gets hotter.', qn: 'Use the first law to explain why the air gets hotter.', m: 3, a: ['B1 The push is quick, so no heat has time to flow: $Q = 0$', 'B1 Work is done on the gas, so $W$ (by the gas) is negative', 'B1 $\\Delta U = -W$ is positive, and $U$ depends only on $T$, so $T$ rises'], w: '“Friction” earns nothing.', an: 'One mark for quick, so Q is zero. One for work done on the gas. One for internal energy rising, and the temperature with it. Blaming friction earns nothing.' },
            { q: 'Find the final temperature.', qn: 'Find the final temperature.', m: 2, a: ['M1 $T_2 = T_1(V_1/V_2)^{\\gamma-1} = 300\\times5^{0.40}$', 'A1 $T_2 = 571\\,\\text{K}$'], an: 'Method: three hundred times five to the nought point four. Answer: five hundred and seventy one kelvin.' },
            { q: 'Find the work done on the air.', qn: 'Find the work done on the air.', m: 2, a: ['M1 Work on the gas $= \\Delta U = nC_V\\,\\Delta T = (0.040)(2.5)(8.31)(271)$', 'A1 $225\\,\\text{J}$'], an: 'With no heat, the work on the gas is the rise in internal energy, n C V delta T: two hundred and twenty five joules.' } ] },
        { k: 'sum', p: ['$Q = \\Delta U + W$, with $W$ done by the gas: the area under the path', '$\\Delta U = nC_V\\,\\Delta T$ always; $C_p - C_V = R$', 'Slow: $pV$ constant. Fast: $pV^\\gamma$ and $TV^{\\gamma-1}$ constant', 'Loop: $\\eta = W/Q_{\\text{in}}$, at most $1 - T_c/T_h$, in kelvin', 'Heat turns round where the path touches an adiabatic'],
          n: 'So where did the fire come from? Your arm. Push fast, no heat escapes, and all your work goes into faster molecules. The first law does the accounts, the area gives the work, and C V gives the internal energy every time. Find a bicycle pump, block the end, push hard, and feel it get hot.' },
      ] },
    ],
  });
})();
