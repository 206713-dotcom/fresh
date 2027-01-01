// OFM Physics, topic 29 — Fluids, the whole topic in one lesson. Format: beyond/FORMAT.md section 7.
// Colours: water blue, pressure and weight rose, buoyancy and the metacentre lime, speed gold, drag violet, the skin of a liquid green.
(function () {
  const PI = Math.PI, W1 = 'rgba(90,160,230,.22)', W2 = 'rgba(90,160,230,.42)', WOOD = 'rgba(196,150,92,.75)', HG = 'rgba(190,198,205,.55)';
  const min = (a, b) => `((${a})+(${b})-abs((${a})-(${b})))/2`, pos = a => `(abs(${a})+(${a}))/2`, loop = (T, o = 0) => `(t+${o}-${T}*floor((t+${o})/${T}))`;
  const T = (x, y, s, o) => Object.assign({ t: 'text', x, y, s }, o), A = (x1, y1, x2, y2, col, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col }, o), L = (x1, y1, x2, y2, o) => Object.assign({ t: 'line', x1, y1, x2, y2 }, o);
  const P = (pts, o) => Object.assign({ t: 'path', pts }, o), rod = (x1, y1, x2, y2, col, o) => A(x1, y1, x2, y2, col, Object.assign({ hs: 0.01 }, o));   // a line whose ends may move
  const samp = (n, a, b, f) => Array.from({ length: n + 1 }, (_, i) => f(a + (b - a) * i / n)), seq = (n, f) => Array.from({ length: n }, (_, i) => f(i));
  const boxD = (w, h) => `M${-w / 2} ${-h / 2}L${w / 2} ${-h / 2}L${w / 2} ${h / 2}L${-w / 2} ${h / 2}Z`, dotD = (x, y, r) => `M${x - r} ${y}A${r} ${r} 0 1 0 ${x + r} ${y}A${r} ${r} 0 1 0 ${x - r} ${y}Z`;

  // ---- two bubbles joined: the small one runs from 62 to 15 px while the total volume stays the same
  const go = `(0.5-0.5*cos(3.14159*${min('t', '5')}/5))`, r1 = `(62-47*${go})`, r2 = `((${62 ** 3 + 80 ** 3}-${r1}^3)^(1/3))`;
  const BUB = 'rgba(190,230,240,.14)';

  // ---- a blob under water and the pushes on it: each arrow is as long as the pressure there
  const bcx = 250, bcy = 320, br = 72, depth = a => 30 + .2 * (bcy - br * Math.sin(a) - 170), push = at => seq(12, i => { const a = i * PI / 6 + PI / 12, l = depth(a) * .95, c = Math.cos(a), s = Math.sin(a); return A(bcx + (br + 6 + l) * c, bcy - (br + 6 + l) * s, bcx + (br + 6) * c, bcy - (br + 6) * s, 'rose', { at, w: 2.4, hs: 11 }); });

  // ---- a wide block, relative density 0.60, tilted by 14 degrees about the middle of its waterline (wl)
  const wb = 300, wh = 170, wd = .6 * wh, BM = wb * wb / (12 * wd), ph = 14 * PI / 180, wx = 270, wl = 330;
  const W = (u, v) => [wx + u * Math.cos(ph) + v * Math.sin(ph), wl + u * Math.sin(ph) - v * Math.cos(ph)];
  const pB = W(BM * Math.tan(ph), -wd / 2 + BM * Math.tan(ph) ** 2 / 2), pG = W(0, wh / 2 - wd), pM = W(0, BM - wd / 2), pT = W(0, wh - wd + 40), pK = W(0, -wd);
  const tall = `(90/(1+exp(-1.5*(${loop(8)}-3.6))))`;

  // ---- a pipe with a throat; water in it moves 2.6 times as fast there
  const PX = 300, HP = x => 62 * (1 - .615 * Math.exp(-(((x - PX) / 105) ** 4))), wall = s => samp(90, 60, 540, x => [x, 370 + s * HP(x)]);
  const t1 = 155 / 40, t2 = t1 + 170 / 104, t3 = t2 + 155 / 40;   // 60 to 215 at 40 px/s, 215 to 385 at 104, then 40 again
  const pipe = seq(8, i => [-.66, 0, .66].map((h, j) => { const u = loop(t3.toFixed(4), (i * t3 / 8 + j * .35).toFixed(3)), x = `(60+40*${u}+64*${min(pos(u + '-' + t1.toFixed(4)), (t2 - t1).toFixed(4))})`; return { t: 'mover', x, y: `370+${(62 * h).toFixed(2)}*(1-0.615*exp(-((${x}-${PX})/105)^4))`, r: 4.6, col: 'gold2', at: 0 }; })).flat();

  // ---- a tank with three holes; jets fall from depth d below the surface, 300 px deep
  const TX = 250, TY = 180, TH = 300, jet = (d, o) => { const R = 2 * Math.sqrt(d * (TH - d)); return [P(samp(40, 0, R, x => [TX + x, TY + d + x * x / (4 * d)]), Object.assign({ col: 'blue', w: 4 }, o)), ...seq(3, i => { const u = `(${loop(1.5, i * .5)}/1.5)`; return { t: 'mover', x: `${TX}+${R.toFixed(2)}*${u}`, y: `${TY + d}+${TH - d}*${u}^2`, r: 5, col: 'gold2', at: o.at }; })]; };

  // ---- a ball let go in syrup: speed 1 − e^(−t)
  const V = 23, LT = loop(10), ty = `(205+${V}*(${LT}-1+exp(-${LT})))`;

  BVL.add('ofm-t29', {
    title: 'Fluids: follow the pressure',
    intro: 'Join two soap bubbles and the small one blows up the big one. To see why, follow the pressure: down a dam, round a floating block, through a narrow pipe, past a falling ball and up a thin glass tube.',
    chapters: [
      { t: 'The bubble that gives itself away', sub: 'Two bubbles, one pipe', s: [
        { k: 'draw', h: 'Open the tap',
          n: "Two soap bubbles sit on the ends of one pipe, a small one and a big one, with the tap shut. Which way will the air go when you open it? Most people say they'll even out. Watch. The small one empties itself into the big one. It shrinks, the other swells, and at the end there's just a skin over the pipe.",
          items: [
            P([[256, 400], [256, 470], [684, 470], [684, 400]], { col: 'dim', w: 3, at: 0 }), P([[284, 400], [284, 442], [656, 442], [656, 400]], { col: 'dim', w: 3, at: 0 }),
            { t: 'circle', x: 270, y: 340, r: 62, col: 'green', fill: BUB, w: 3, at: 0, until: 3 }, { t: 'circle', x: 670, y: 322, r: 80, col: 'green', fill: BUB, w: 3, at: 0, until: 3 },
            { t: 'circle', x: 270, y: `402-${r1}`, r: r1, col: 'green', fill: BUB, w: 3, at: 3, dur: .1, until: 5.5 }, { t: 'circle', x: 670, y: `402-${r2}`, r: r2, col: 'green', fill: BUB, w: 3, at: 3, dur: .1 },
            P(samp(10, -14, 14, x => [270 + x, 396 + x * x / 50]), { col: 'green', w: 3, at: 5.5 }),
            L(470, 442, 470, 470, { col: 'rose', w: 7, at: 0, until: 2.8 }), A(470, 440, 470, 408, 'rose', { w: 5, hs: 0.01, at: 0 }), T(470, 388, 'tap', { al: 'c', col: 'dim', px: 18, at: 0 }),
            { t: 'flow', pts: [[300, 456], [650, 456]], speed: 90, n: 8, col: 'gold2', r: 4, at: 3, until: 5.5 },
            T(470, 180, 'even out?', { al: 'c', px: 24, col: 'dim', at: 2, until: 3 }), T(470, 180, 'small feeds big', { al: 'c', px: 24, col: 'gold2', at: 4 }),
            T(270, 505, 'small', { al: 'c', col: 'dim', px: 18, at: 0 }), T(670, 505, 'big', { al: 'c', col: 'dim', px: 18, at: 0 })] },
        { k: 'pts', h: 'One number at every point: the pressure',
          p: ['Deeper water pushes harder: dams', 'Floating, and floating the right way up', 'Moving water: fast means low pressure', 'Sticky liquids: falling balls and narrow pipes', 'The skin of a liquid, and our two bubbles'],
          n: "To explain that, you need one idea, and it runs the whole topic: find the pressure on each side, and see who wins." },
      ] },

      { t: 'Deeper pushes harder', sub: 'Pressure and dams', s: [
        { k: 'draw', h: 'A slab of still water',
          n: "Take a thin slab of still water. The water above pushes down on it, the water below pushes up, and it has weight. It isn't moving, so the push from below must be a little bigger. Go down by d z, and the pressure rises by rho g d z. Add that up from the surface, and you get p nought plus rho g h. Ten metres down, it has doubled.",
          items: [
            { t: 'rect', x: 70, y: 160, w: 330, h: 330, col: 'rgba(0,0,0,0)', fill: W1, at: 0 }, P([[70, 130], [70, 490], [400, 490], [400, 130]], { col: 'dim', w: 3, at: 0 }), L(70, 160, 400, 160, { col: 'blue', w: 3, at: 0 }),
            { t: 'rect', x: 130, y: 300, w: 150, h: 34, col: 'blue', fill: W2, at: 0.2 },
            A(180, 232, 180, 296, 'rose', { at: 1 }), T(168, 250, '$pA$', { col: 'rose', al: 'r', at: 1 }), A(180, 418, 180, 338, 'rose', { at: 1.3 }), T(192, 412, '$(p+dp)A$', { col: 'rose', px: 18, at: 1.3 }), A(240, 318, 240, 376, 'gold', { at: 1.7 }), T(252, 366, 'weight', { col: 'gold', px: 18, at: 1.7 }),
            { t: 'graph', x: 530, y: 160, w: 350, h: 250, xr: [0, 13], yr: [0, 2.5], fns: [{ f: '1.01+0.0981*x', col: 'rose' }], xt: [[5, '5'], [10, '10']], yt: [[1, '1'], [2, '2']], grid: true, trace: { x: '5-5*cos(0.5*t)' }, at: 4 },
            { t: 'mover', x: 345, y: '160+24*(5-5*cos(0.5*t))', r: 9, col: 'gold2', at: 4 },
            T(530, 125, 'pressure / $10^5$ Pa', { col: 'rose', px: 18, at: 4 }), T(880, 445, 'depth / m', { col: 'dim', px: 18, al: 'r', at: 4 }),
            T(705, 495, '$p = p_0 + \\rho gh$', { al: 'c', col: 'gold2', px: 26, at: 4.3 })] },
        { k: 'draw', h: 'A dam feels a triangle',
          n: "Now a dam, with water of depth H behind it. At the top there's no extra push, and at the bottom it's rho g H. So the pushes make a triangle. The average is half of rho g H, and times the area, that's the force. But where does it act? The deep part pushes harder, so the total acts low: a third of the way up. Its turning effect about the foot goes as H cubed.",
          items: [
            { t: 'rect', x: 60, y: 150, w: 370, h: 330, col: 'rgba(0,0,0,0)', fill: W1, at: 0 }, L(60, 150, 430, 150, { col: 'blue', w: 3, at: 0 }),
            P([[430, 120], [475, 120], [570, 480], [430, 480]], { close: true, col: 'ink', fill: 'rgba(200,205,200,.25)', w: 3, at: 0 }), L(40, 480, 640, 480, { col: 'dim', w: 3, at: 0 }),
            { t: 'brace', x1: 90, y1: 152, x2: 90, y2: 478, at: 0 }, T(104, 200, '$H$', { px: 24, at: 0 }),
            ...seq(10, i => A(426 - 20 * (i + 1), 150 + 33 * (i + .9), 426, 150 + 33 * (i + .9), 'rose', { at: 1, w: 2.4, hs: 11 })), L(430, 150, 226, 480, { col: 'rose', dash: [7, 6], w: 2, at: 2 }),
            T(216, 462, '$\\rho gH$', { col: 'rose', al: 'r', at: 1.5 }),
            A(150, 370, 424, 370, 'gold2', { at: 5, w: 7, hs: 22 }), T(140, 370, '$F$', { col: 'gold2', al: 'r', px: 26, at: 5 }), { t: 'brace', x1: 500, y1: 372, x2: 500, y2: 478, col: 'ink', at: 5.5 }, T(512, 440, '$\\tfrac H3$', { px: 24, at: 5.5 }),
            T(640, 190, '$F = \\tfrac12\\rho gH \\times wH$', { px: 24, col: 'rose', at: 3 }), T(640, 232, 'average pressure $\\times$ area', { col: 'dim', px: 18, at: 3 }),
            T(640, 320, '$\\tau = F\\cdot\\tfrac H3 = \\tfrac16\\rho gwH^3$', { px: 22, col: 'gold2', at: 6 }), T(640, 362, 'about the foot', { col: 'dim', px: 18, at: 6 })] },
        { k: 'tip', warn: true, h: 'Half-way down?', wrong: 'The average pressure is at the middle of the wall, so the force acts at the middle.',
          p: 'The average gives the size of the force, not its place. The force acts $\\tfrac23H$ below the surface. For torques, integrate (lever arm) $\\times\\, p\\,dA$.',
          n: "Here's the trap: the average pressure is found half way down, so the force acts there. No. The average gives you how big, not where. For where, you need the torque.", strikeAt: 1 },
        { k: 'q', q: 'A flood doubles the depth of water behind a dam. The torque of the water about the foot of the dam becomes',
          qn: 'A flood doubles the depth of water behind a dam. What happens to the torque of the water about its foot?',
          o: ['twice as big', '4 times as big', '8 times as big', '16 times as big'], c: 2, a: '$\\tau \\propto H^3$: 8 times',
          w: ['Force $\\propto H^2$: twice the average pressure, on twice the area', 'The lever arm $H/3$ doubles too', '4 times is the force alone; 2 times is the pressure at the bottom'],
          an: "Eight times. Twice the pressure on twice the area makes the force four times as big, and its lever arm doubles too. That's why dams are so thick at the bottom." },
      ] },

      { t: 'Floating', sub: 'The water cannot tell', s: [
        { k: 'draw', h: "Archimedes, without the bath",
          n: "Mark out a blob of water inside still water. It stays put, so the pushes all round it must add up to exactly its weight, upwards. Now swap the blob for wood, or iron, of the same shape. The water outside can't tell. It pushes just as before. So the upward push is the weight of the water you moved out of the way. A floating block sinks in until that equals its own weight.",
          items: [
            { t: 'rect', x: 50, y: 170, w: 400, h: 330, col: 'rgba(0,0,0,0)', fill: W1, at: 0 }, L(50, 170, 450, 170, { col: 'blue', w: 3, at: 0 }),
            { t: 'circle', x: bcx, y: bcy, r: br, col: 'blue', dash: [7, 6], fill: 'rgba(90,160,230,.2)', at: 0, until: 2 }, ...push(1),
            T(bcx, 322, 'water', { al: 'c', col: 'blue', at: 0, until: 2 }), { t: 'circle', x: bcx, y: bcy, r: br, col: 'gold', fill: WOOD, at: 2 }, T(bcx, 322, 'anything', { al: 'c', at: 2 }),
            T(250, 130, 'same shape, same pushes', { al: 'c', col: 'rose', at: 3 }),
            { t: 'rect', x: 530, y: 290, w: 380, h: 210, col: 'rgba(0,0,0,0)', fill: W1, at: 5 },
            { t: 'art', x: 700, y: '296+5*sin(1.7*t)', paths: [{ d: boxD(190, 120), fill: WOOD, col: 'gold', w: 3 }], at: 5 }, L(530, 290, 910, 290, { col: 'blue', w: 3, at: 5 }),
            A(672, 300, 672, 410, 'rose', { at: 5.3 }), T(660, 400, '$mg$', { col: 'rose', al: 'r', at: 5.3 }), A(728, 410, 728, 300, 'lime', { at: 5.3 }), T(740, 400, '$F_B$', { col: 'lime', at: 5.3 }),
            T(720, 150, '$F_B = \\rho_{\\text{fluid}}\\,V_{\\text{under}}\\,g$', { al: 'c', col: 'lime', px: 24, at: 4 }), T(720, 460, 'fraction under $= \\dfrac{\\rho_{\\text{body}}}{\\rho_{\\text{fluid}}}$', { al: 'c', px: 20, at: 5.6 })] },
        { k: 'q', q: 'A helium balloon floats on a string tied to the floor of a closed car. The car speeds up. Inside the car, the balloon leans',
          qn: 'A helium balloon floats on a string tied to the floor of a closed car. The car speeds up. Which way does the balloon lean?',
          o: ['backwards, like everything else', 'forwards', 'not at all: the air moves with the car', 'forwards for a moment, then back to upright'], c: 1, a: 'Forwards',
          fig: [{ t: 'art', x: 740, y: 300, s: 0.72, paths: [{ d: 'M-250 130L-250 20L-190 10L-130 -130L150 -130L215 10L255 25L255 130Z', col: 'blue', w: 3, fill: 'rgba(140,200,255,.12)', len: 1700 }, { d: dotD(-150, 135, 36), fill: '#16241e', col: 'blue', w: 3 }, { d: dotD(160, 135, 36), fill: '#16241e', col: 'blue', w: 3 }] }, L(740, 390, 740, 290, { col: 'dim', w: 2 }), { t: 'circle', x: 740, y: 265, r: 25, col: 'rose', fill: 'rgba(246,165,138,.4)' }, A(790, 168, 870, 168, 'gold', {}), T(830, 143, '$a$', { al: 'c', col: 'gold', px: 22 })],
          w: ['In the car, $\\vec g_{\\text{eff}} = \\vec g - \\vec a$ is tilted backwards, so the pressure is highest low down and at the back', 'Buoyancy points along $-\\vec g_{\\text{eff}}$: up and forwards', 'The air is heavier than the balloon, so it is the air that gets left behind'],
          an: "Forwards. In the car, gravity tilts backwards, and the air crowds to the back. So the pressure's higher there, and it pushes the balloon forward. A liquid's surface tilts in the same way, by the angle whose tan is a over g." },
      ] },

      { t: 'Will it stay upright?', sub: 'Stability, and a point called M', s: [
        { k: 'draw', h: 'Tip it and see who pushes where',
          n: "This block floats, but will it stay up? Tip it a little. The weight still acts down through G. But the corner that went under adds water on that side, so the centre of buoyancy, B, slides across. Draw the line up through B. It cuts the block's middle line at M, the metacentre. M is above G, so the two forces turn it back. In a tall thin block, M lies below G, and over it goes.",
          items: [
            { t: 'rect', x: 50, y: wl, w: 440, h: 170, col: 'rgba(0,0,0,0)', fill: W1, at: 0 },
            { t: 'art', x: wx, y: wl, rot: '14*sin(1.3*t)', paths: [{ d: `M${-wb / 2} ${-(wh - wd)}L${wb / 2} ${-(wh - wd)}L${wb / 2} ${wd}L${-wb / 2} ${wd}Z`, fill: WOOD, col: 'gold', w: 3 }], at: 0, until: 1 },
            { t: 'art', x: wx, y: wl, rot: 14, paths: [{ d: `M${-wb / 2} ${-(wh - wd)}L${wb / 2} ${-(wh - wd)}L${wb / 2} ${wd}L${-wb / 2} ${wd}Z`, fill: 'rgba(196,150,92,.4)', col: 'gold', w: 3 }], at: 1 },
            L(50, wl, 490, wl, { col: 'blue', w: 3, at: 0 }), L(pK[0], pK[1], pT[0], pT[1], { col: 'dim', dash: [6, 6], w: 1.8, at: 2 }),
            { t: 'circle', x: pG[0], y: pG[1], r: 6, fill: 'rose', col: 'rose', at: 2 }, A(pG[0], pG[1], pG[0], pG[1] + 110, 'rose', { at: 2 }), T(pG[0] - 14, pG[1] + 2, '$G$', { col: 'rose', al: 'r', px: 22, at: 2 }),
            { t: 'circle', x: pB[0], y: pB[1], r: 6, fill: 'lime', col: 'lime', at: 3 }, T(pB[0] + 14, pB[1] + 4, '$B$', { col: 'lime', px: 22, at: 3 }),
            A(pB[0], pB[1], pB[0], pM[1] - 70, 'lime', { at: 4 }), { t: 'circle', x: pM[0], y: pM[1], r: 7, fill: 'gold2', col: 'gold2', at: 5 }, T(pM[0] + 16, pM[1] - 2, '$M$', { col: 'gold2', px: 24, at: 5 }),
            T(270, 130, '$M$ above $G$: it comes back', { al: 'c', col: 'gold2', at: 6 }),
            { t: 'rect', x: 580, y: wl, w: 320, h: 170, col: 'rgba(0,0,0,0)', fill: W1, at: 7 }, { t: 'art', x: 740, y: wl + 17, rot: tall, paths: [{ d: boxD(96, 200), fill: WOOD, col: 'gold', w: 3 }, { d: dotD(0, 0, 6), fill: 'rose' }], at: 7 }, L(580, wl, 900, wl, { col: 'blue', w: 3, at: 7 }),
            T(740, 130, '$M$ below $G$: over it goes', { al: 'c', col: 'rose', at: 7 })] },
        { k: 'eq', h: 'How high is $M$?',
          lines: ['BM = \\frac IV, \\qquad \\text{stable if } GM = BM - BG > 0', 'BM = \\frac{b^3\\ell/12}{b\\ell\\,(sh)} = \\frac{b^2}{12sh}', '\\frac{b^2}{h^2} > 6s(1-s)'], box: 2, at: [0, 2, 3],
          note: '$I$: second moment of the waterline area. $V$: volume under water. $s$: density of the block over that of the liquid.',
          n: "M sits above B by I over V: the second moment of the waterline area, over the volume under water. Wide is good, and it counts a lot. For a block of width b and height h, that's b squared over twelve s h. Put G in, and it all tidies into one test." },
        { k: 'calc', h: 'One crate, two ways', q: 'A solid crate is $0.50\\,\\text{m}$ wide and $0.36\\,\\text{m}$ high, with relative density $0.40$. Does it float upright in water? And standing on its end, $0.36\\,\\text{m}$ wide and $0.50\\,\\text{m}$ high?',
          qn: 'A solid crate is zero point five metres wide and zero point three six metres high, with relative density zero point four. Does it float upright? And what if you stand it on its end?',
          fig: [{ t: 'rect', x: 590, y: 330, w: 330, h: 112, col: 'rgba(0,0,0,0)', fill: W1 }, { t: 'path', pts: [[600, 265.2], [750, 265.2], [750, 373.2], [600, 373.2]], close: true, col: 'gold', fill: WOOD }, { t: 'path', pts: [[790, 240], [898, 240], [898, 390], [790, 390]], close: true, col: 'gold', fill: WOOD }, L(590, 330, 920, 330, { col: 'blue', w: 3 }),
            T(675, 245, '$0.50$', { al: 'c', px: 18 }), T(844, 220, '$0.36$', { al: 'c', px: 18 }), T(675, 415, 'stays', { al: 'c', col: 'lime', px: 20, step: 2 }), T(844, 425, 'tips', { al: 'c', col: 'rose', px: 20, step: 3 })],
          steps: [
            { s: 'Draft $d = sh = 0.144\\,\\text{m}$, so $B$ is $0.072\\,\\text{m}$ up', why: '$40\\%$ of it is under water', n: 'Forty percent is under water, so the draft is zero point one four four metres, and B is half of that up.' },
            { s: '$BM = \\dfrac{b^2}{12d} = \\dfrac{0.25}{1.728} = 0.145\\,\\text{m}$', why: '$I/V$ for a block', n: 'B M is b squared over twelve d, zero point one four five.' },
            { s: '$M$ at $0.217\\,\\text{m}$, $G$ at $0.180\\,\\text{m}$: stable', why: 'both measured from the base', n: 'So M is at zero point two one seven, and G at zero point one eight. M is higher. It stays.' },
            { s: 'On end: $\\dfrac{b^2}{h^2} = 0.52 < 6(0.40)(0.60) = 1.44$: it tips', why: 'use the test', n: 'On its end, b squared over h squared is only zero point five two, and the test wants one point four four. So it tips over and lies flat.' }] },
      ] },

      { t: 'Water on the move', sub: 'Fast means low pressure', s: [
        { k: 'draw', h: 'A pipe with a narrow throat',
          n: "Now let it flow. What goes in must come out, so where the pipe is narrow, the water goes faster: area times speed stays the same. But something had to push it up to speed. Only the pressure can do that, so the pressure drops into the throat, and the side tubes show it. Keep the accounts for one cubic metre, and you have Bernoulli's equation.",
          items: [
            P(wall(1).concat(wall(-1).reverse()), { close: true, col: 'rgba(0,0,0,0)', fill: W1, at: 0 }), P(wall(1), { col: 'dim', w: 3, at: 0 }), P(wall(-1), { col: 'dim', w: 3, at: 0 }), ...pipe,
            T(110, 462, '$A_1, v_1$', { al: 'c', col: 'gold', at: 1 }), T(300, 425, '$A_2, v_2$', { al: 'c', col: 'gold', at: 1 }),
            { t: 'rect', x: 102, y: 168, w: 16, h: 139, col: 'rgba(0,0,0,0)', fill: W2, at: 3 }, { t: 'rect', x: 292, y: 262, w: 16, h: 84, col: 'rgba(0,0,0,0)', fill: W2, at: 3 },
            ...[[102, 307], [118, 307], [292, 345], [308, 345]].map(([x, y]) => L(x, 130, x, y, { col: 'dim', w: 2, at: 3 })), T(136, 168, 'high $p$', { col: 'rose', at: 3 }), T(326, 262, 'low $p$', { col: 'rose', at: 3 }),
            T(740, 180, '$A_1v_1 = A_2v_2$', { al: 'c', col: 'gold', px: 26, at: 1.5 }), T(740, 300, '$p + \\tfrac12\\rho v^2 + \\rho gz$', { al: 'c', col: 'gold2', px: 28, at: 4 }), T(740, 342, 'the same all along a streamline', { al: 'c', px: 18, at: 4.3 }),
            T(740, 430, 'pressure, motion, height:', { al: 'c', col: 'dim', px: 18, at: 4.5 }), T(740, 458, 'joules in each cubic metre', { al: 'c', col: 'dim', px: 18, at: 4.5 })] },
        { k: 'tip', h: 'Say when it holds', p: 'Bernoulli needs steady flow, an incompressible fluid, no viscous losses, and two points on one streamline. Not across a pump, and not in syrup.',
          n: "In an answer, say when Bernoulli holds. Steady flow, nothing squashed, no friction, and along one streamline. So never across a pump, and never in syrup." },
        { k: 'calc', h: 'A flow meter with no moving parts', q: 'Water flows along a level pipe of diameter $6.0\\,\\text{cm}$ that narrows to $3.0\\,\\text{cm}$. The pressure in the throat is $4.8\\,\\text{kPa}$ lower. How many litres pass each second?',
          qn: 'Water flows along a level pipe, six centimetres across, that narrows to three. The pressure in the throat is four point eight kilopascals lower. How many litres pass each second?',
          fig: [P([[600, 230], [700, 230], [750, 270], [830, 270], [880, 230], [920, 230]], { col: 'dim', w: 3 }), P([[600, 350], [700, 350], [750, 310], [830, 310], [880, 350], [920, 350]], { col: 'dim', w: 3 }), { t: 'flow', pts: [[600, 290], [735, 290]], speed: 30, n: 6, col: 'gold2' }, { t: 'flow', pts: [[745, 290], [840, 290]], speed: 120, n: 2, col: 'gold2' }, { t: 'flow', pts: [[850, 290], [920, 290]], speed: 30, n: 3, col: 'gold2' }, T(650, 205, '$v_1$', { al: 'c', col: 'gold' }), T(790, 245, '$4v_1$', { al: 'c', col: 'gold', step: 0 })],
          steps: [
            { s: '$\\dfrac{A_1}{A_2} = 2^2 = 4$, so $v_2 = 4v_1$', why: 'area goes as diameter squared', n: 'Half the diameter is a quarter of the area. So the throat is four times as fast, not twice.' },
            { s: '$\\Delta p = \\tfrac12\\rho(v_2^2 - v_1^2) = \\tfrac12\\rho(16 - 1)v_1^2$', why: 'same height, so $\\rho gz$ cancels', n: 'The heights cancel, so the pressure drop is a half rho times sixteen minus one, times v one squared.' },
            { s: '$v_1^2 = \\dfrac{2(4800)}{(1000)(15)} = 0.64$, so $v_1 = 0.80\\,\\text{m s}^{-1}$', why: 'pascals, not kilopascals', n: 'Put the numbers in, and v one is zero point eight metres per second.' },
            { s: '$Q = \\pi(0.030)^2(0.80) = 2.3\\times10^{-3}\\,\\text{m}^3\\,\\text{s}^{-1}$', why: 'the radius of the wide part', n: 'Times the area of the wide part: two point three litres a second.' }] },
        { k: 'draw', h: 'Three holes in a tank',
          n: "Knock a hole in a tank, at depth h. The surface and the jet are both at air pressure, so all the height turns into speed: root two g h, just as if the water had fallen. Now three holes. The low one is fastest, but it has hardly any way to fall. The high one has time, but no speed. The middle one wins, and lands as far out as the water is deep.",
          items: [
            { t: 'rect', x: 80, y: TY, w: TX - 80, h: TH, col: 'rgba(0,0,0,0)', fill: W1, at: 0 }, P([[80, 150], [80, 480], [250, 480], [250, 150]], { col: 'dim', w: 3, at: 0 }), L(80, TY, TX, TY, { col: 'blue', w: 3, at: 0 }), L(250, 480, 900, 480, { col: 'dim', w: 2, at: 0 }),
            ...jet(150, { at: 0 }), { t: 'brace', x1: 220, y1: TY + 2, x2: 220, y2: TY + 148, at: 0 }, T(206, 250, '$h$', { al: 'r', px: 24, at: 0 }), { t: 'brace', x1: 110, y1: TY + 2, x2: 110, y2: 478, at: 0 }, T(122, 410, '$H$', { px: 24, at: 0 }), T(620, 160, '$v = \\sqrt{2gh}$', { col: 'gold', px: 28, at: 1 }),
            ...jet(225, { at: 2 }), ...jet(75, { at: 2 }), T(620, 250, '$x = 2\\sqrt{h(H-h)}$', { col: 'gold2', px: 26, at: 5 }), T(620, 292, 'best: $h = \\tfrac H2$, and $x = H$', { px: 20, at: 5.3 }),
            { t: 'brace', x1: 252, y1: 505, x2: 550, y2: 505, at: 5.5 }, T(400, 523, '$H$', { al: 'c', at: 5.5 })] },
        { k: 'q', q: 'In a level pipe with a throat the pressure drop is $\\Delta p$. The flow is turned up until twice as much water passes each second. The drop becomes',
          qn: 'In a level pipe with a throat, the pressure drop is delta p. You turn up the flow until twice as much water passes each second. What is the drop now?',
          o: ['$\\Delta p$', '$2\\Delta p$', '$4\\Delta p$', '$16\\Delta p$'], c: 2, a: '$4\\Delta p$',
          w: ['$\\Delta p = \\tfrac12\\rho v_1^2\\left[(A_1/A_2)^2 - 1\\right] \\propto v_1^2$', 'Twice the flow is twice the speed everywhere, so $4$ times the drop', '$2\\Delta p$ forgets the square; $\\Delta p$ treats the drop as a property of the pipe'],
          an: "Four times. Twice the flow means twice the speed everywhere, and the drop goes as speed squared. So a flow meter reads the square root of its pressure drop." },
      ] },

      { t: 'Sticky', sub: 'Viscosity', s: [
        { k: 'draw', h: 'A ball let go in syrup',
          n: "Real liquids rub. Let a steel ball go in a jar of glycerol. Its weight pulls down, and buoyancy pushes up. As it speeds up, a third force grows: viscous drag, six pi eta r v. When the two upward forces match the weight, the speeding up stops, and it drifts down at a steady speed. That speed goes as the radius squared, so mist hangs in the air, and rain falls.",
          items: [
            { t: 'rect', x: 90, y: 160, w: 230, h: 335, col: 'rgba(0,0,0,0)', fill: 'rgba(232,189,98,.16)', at: 0 }, P([[90, 125], [90, 495], [320, 495], [320, 125]], { col: 'dim', w: 3, at: 0 }), L(90, 160, 320, 160, { col: 'gold', w: 2.4, at: 0 }),
            { t: 'circle', x: 205, y: 205, r: 15, fill: '#aeb8bd', col: 'ink', w: 2, at: 1, until: 3 }, A(205, 220, 205, 310, 'rose', { at: 2, until: 3 }), T(218, 300, 'weight', { col: 'rose', px: 18, at: 2, until: 3 }), A(195, 190, 195, 172, 'lime', { at: 2.5, until: 3 }), T(184, 180, 'buoyancy', { col: 'lime', px: 17, al: 'r', at: 2.5, until: 3 }),
            { t: 'circle', x: 205, y: ty, r: 15, fill: '#aeb8bd', col: 'ink', w: 2, at: 3, dur: .1 }, A(205, `${ty}+15`, 205, `${ty}+85`, 'rose', { at: 3 }), A(192, `${ty}-12`, 192, `${ty}-28`, 'lime', { at: 3, hs: 9 }), A(214, `${ty}-12`, 214, `${ty}-12-54*(1-exp(-${LT}))`, 'violet', { at: 3 }),
            T(345, 200, 'drag', { col: 'violet', at: 3.3 }), T(345, 232, '$6\\pi\\eta rv$', { col: 'violet', px: 24, at: 3.5 }),
            { t: 'graph', x: 550, y: 150, w: 320, h: 190, xr: [0, 10], yr: [0, 1.25], fns: [{ f: '1-exp(-x)', col: 'gold' }, { f: '1', col: 'dim', dash: [7, 6], w: 1.8 }], trace: { x: LT }, at: 3, dur: 0.6 }, T(536, 150, '$v$', { col: 'gold', al: 'r', at: 3 }), T(880, 366, 'time', { col: 'dim', px: 18, al: 'r', at: 3 }), T(862, 168, '$v_t$', { col: 'dim', al: 'r', at: 4 }),
            T(700, 440, '$v_t = \\dfrac{2r^2(\\rho_s - \\rho_f)g}{9\\eta}$', { al: 'c', col: 'gold2', px: 26, at: 5 })] },
        { k: 'calc', h: 'Use it, then check you were allowed to', q: 'A steel ball of radius $1.5\\,\\text{mm}$ ($\\rho = 7800\\,\\text{kg m}^{-3}$) falls through glycerol ($1260\\,\\text{kg m}^{-3}$, $\\eta = 1.41\\,\\text{Pa s}$). Find its steady speed. Would the same formula work in water ($\\eta = 1.0\\times10^{-3}\\,\\text{Pa s}$)?',
          qn: 'A steel ball of radius one point five millimetres falls through glycerol. Find its steady speed, using the numbers on the board. Would the same formula work in water?',
          fig: [{ t: 'rect', x: 610, y: 170, w: 120, h: 270, col: 'dim', fill: 'rgba(232,189,98,.16)' }, { t: 'rect', x: 790, y: 170, w: 120, h: 270, col: 'dim', fill: W1 }, { t: 'mover', x: 670, y: '185+12*' + loop(20), r: 9, col: 'ink' }, { t: 'mover', x: 850, y: `185+240*(${min(loop(4), '0.9')}/0.9)`, r: 9, col: 'ink' }, T(670, 145, 'glycerol', { al: 'c', px: 18, col: 'gold' }), T(850, 145, 'water', { al: 'c', px: 18, col: 'blue' })],
          steps: [
            { s: '$v_t = \\dfrac{2(1.5\\times10^{-3})^2(6540)(9.81)}{9(1.41)} = 0.023\\,\\text{m s}^{-1}$', why: '$\\rho_s - \\rho_f = 7800 - 1260$: keep the buoyancy', n: 'Take the difference in densities, square the radius in metres, and you get two point three centimetres a second.' },
            { s: '$\\text{Re} = \\dfrac{\\rho vd}{\\eta} = \\dfrac{(1260)(0.0228)(0.0030)}{1.41} = 0.06$', why: 'inertia over stickiness; needs to be below about 1', n: 'The drag law is only for slow, sticky flow. The Reynolds number tests that: rho v d over eta. It is zero point zero six, well under one. Fine.' },
            { s: 'In water: $v_t = 33\\,\\text{m s}^{-1}$? $\\;\\text{Re} \\approx 10^5$: nonsense', why: 'the law does not apply', n: 'In water the formula says thirty three metres a second, with a Reynolds number near a hundred thousand. So the law is out of its depth, and the answer is nonsense.' }] },
        { k: 'draw', h: 'Why a narrow pipe is so mean',
          n: "In a pipe, the layer at the wall sticks to it, and each layer inside slides over the next. So the speed is zero at the wall and greatest in the middle: a parabola. Make the pipe narrower, and you lose area and speed together. The flow goes as the fourth power of the radius. Lose a sixth of the width, and half the flow is gone.",
          items: [
            { t: 'rect', x: 70, y: 180, w: 500, h: 260, col: 'rgba(0,0,0,0)', fill: W1, at: 0 }, L(70, 180, 570, 180, { col: 'ink', w: 5, at: 0 }), L(70, 440, 570, 440, { col: 'ink', w: 5, at: 0 }),
            ...seq(9, i => { const s = (i - 4) / 4 * .96, v = 1 - s * s; return seq(3, j => ({ t: 'mover', x: `80+${loop(480, 0).replace('t+0', (120 * v).toFixed(2) + '*t+' + j * 160).replace('t+0', (120 * v).toFixed(2) + '*t+' + j * 160)}`, y: 310 + 130 * s * .96, r: 4.6, col: 'gold2', at: 0 })); }).flat(),
            P(samp(40, -1, 1, s => [330 + 150 * (1 - s * s), 310 + 130 * s]), { col: 'gold', w: 3.4, at: 1 }), L(330, 180, 330, 440, { col: 'gold', w: 1.8, dash: [6, 6], at: 1 }), ...[-.66, -.33, 0, .33, .66].map(s => A(330, 310 + 130 * s, 326 + 150 * (1 - s * s), 310 + 130 * s, 'gold', { at: 1.3, w: 2.2, hs: 10 })),
            { t: 'brace', x1: 100, y1: 312, x2: 100, y2: 438, col: 'ink', at: 3 }, T(114, 380, '$R$', { px: 22, at: 3 }),
            T(760, 200, '$v \\propto R^2 - s^2$', { al: 'c', col: 'gold', px: 24, at: 1.5 }), T(760, 300, '$Q = \\dfrac{\\pi R^4\\,\\Delta p}{8\\eta L}$', { al: 'c', col: 'gold2', px: 28, at: 3 }), T(760, 390, '$0.84^4 = 0.50$', { al: 'c', px: 22, at: 4 }), T(760, 428, '16% narrower, half the flow', { al: 'c', col: 'dim', px: 18, at: 4 })] },
        { k: 'q', q: 'In still air a droplet of mist falls at $12\\,\\text{mm s}^{-1}$. A droplet of twice the radius, still small enough for the drag law, falls at',
          qn: 'In still air, a droplet of mist falls at twelve millimetres a second. How fast does a droplet of twice the radius fall, if the drag law still holds?',
          o: ['$12\\,\\text{mm s}^{-1}$', '$24\\,\\text{mm s}^{-1}$', '$48\\,\\text{mm s}^{-1}$', '$96\\,\\text{mm s}^{-1}$'], c: 2, a: '$v_t \\propto r^2$: $48\\,\\text{mm s}^{-1}$',
          w: ['The weight goes up 8 times, as $r^3$', 'The drag at a given speed doubles, as $r$: so the speed must go up 4 times', '$96$ forgets that drag grows with $r$; $24$ and $12$ forget how fast the weight grows'],
          an: "Forty eight. The weight goes up eight times, but the drag at each speed only doubles, so the speed has to go up four times. Ninety six forgets that a bigger ball feels more drag." },
      ] },

      { t: 'The skin of a liquid', sub: 'Surface tension', s: [
        { k: 'draw', h: 'Cut a drop in half',
          n: "A liquid pulls its surface tight, with gamma newtons on every metre of edge. Cut a drop in half, in your head. The extra pressure inside pushes the halves apart, over a circle of area pi r squared. The skin holds them together, round an edge of two pi r. So the extra pressure is two gamma over r. A soap bubble has two skins, inside and out, so it's four.",
          items: [
            P(samp(40, PI / 2, 3 * PI / 2, a => [250 + 130 * Math.cos(a), 300 - 130 * Math.sin(a)]), { close: true, col: 'blue', fill: W1, w: 4, at: 1 }), { t: 'circle', x: 250, y: 300, r: 130, col: 'blue', fill: W1, w: 4, at: 0, until: 1 },
            ...[-.75, -.45, -.15, .15, .45, .75].map(s => A(252, 300 + 130 * s, 185, 300 + 130 * s, 'rose', { at: 2, w: 2.6 })), T(168, 300, '$\\Delta p$', { al: 'r', col: 'rose', px: 24, at: 2 }),
            A(252, 170, 350, 170, 'green', { at: 3, w: 5, hs: 16 }), A(252, 430, 350, 430, 'green', { at: 3, w: 5, hs: 16 }), T(362, 170, '$\\gamma$', { col: 'green', px: 26, at: 3 }), T(362, 430, '$\\gamma$', { col: 'green', px: 26, at: 3 }),
            L(250, 300, 250, 172, { col: 'dim', dash: [5, 5], w: 1.8, at: 2.5 }), T(262, 225, '$r$', { px: 22, at: 2.5 }),
            T(690, 165, '$\\Delta p\\,\\pi r^2 = \\gamma\\,2\\pi r$', { al: 'c', px: 26, at: 3.5 }), T(690, 250, 'drop: $\\Delta p = \\dfrac{2\\gamma}{r}$', { al: 'c', col: 'gold2', px: 26, at: 4 }),
            { t: 'circle', x: 560, y: 410, r: 62, col: 'green', w: 2.6, at: 5 }, { t: 'circle', x: 560, y: 410, r: 54, col: 'green', w: 2.6, at: 5.2 }, T(790, 410, 'bubble: $\\Delta p = \\dfrac{4\\gamma}{r}$', { al: 'c', col: 'gold2', px: 26, at: 5 })] },
        { k: 'draw', h: 'Back to the two bubbles',
          n: "And there's your answer. Four gamma over r: the smaller the bubble, the higher the pressure inside. So the small one pushes its air into the big one. That makes it smaller still, so its pressure goes up again, and there's no way back. It stops only when what's left is a cap with the same curve as the big bubble.",
          items: [
            { t: 'graph', x: 110, y: 150, w: 430, h: 310, xr: [0, 4.4], yr: [0, 12], fns: [{ f: '10/x', a: .84, b: 4.3, col: 'rose' }], pts: [], xt: [[1, '1'], [2, '2'], [3, '3'], [4, '4']], yt: [[5, '5'], [10, '10']], at: 0, dur: 1 },
            T(110, 120, 'extra pressure / Pa', { col: 'rose', px: 18, at: 0 }), T(560, 492, 'radius / cm', { col: 'dim', px: 18, al: 'r', at: 0 }),
            { t: 'mover', x: '110+97.727*(2-0.14*(exp(0.2*(' + min('t', '10') + '))-1))', y: '460-25.833*10/(2-0.14*(exp(0.2*(' + min('t', '10') + '))-1))', r: 9, col: 'green', at: 2 }, { t: 'mover', x: '110+97.727*(27+8-(2-0.14*(exp(0.2*(' + min('t', '10') + '))-1))^3)^(1/3)', y: '460-25.833*10/(27+8-(2-0.14*(exp(0.2*(' + min('t', '10') + '))-1))^3)^(1/3)', r: 13, col: 'green', at: 2 },
            T(345, 290, 'small: pressure climbs', { col: 'green', px: 18, at: 2.5 }), T(440, 346, 'big: falls', { col: 'green', px: 18, at: 2.5 }),
            T(760, 220, 'smaller', { al: 'c', px: 22, at: 3 }), A(760, 240, 760, 290, 'gold', { at: 3.2 }), T(760, 315, 'higher pressure', { al: 'c', px: 22, col: 'rose', at: 3.3 }), A(760, 335, 760, 385, 'gold', { at: 3.5 }), T(760, 410, 'loses more air', { al: 'c', px: 22, at: 3.6 }), P([[856, 410], [905, 410], [905, 220], [830, 220]], { col: 'gold', w: 3, at: 3.8 }), A(845, 220, 816, 220, 'gold', { at: 3.9 })] },
        { k: 'draw', h: 'Water climbs a thin tube',
          n: "Glass pulls water up. Round the inside of the tube, the skin tugs upwards on an edge two pi r long. It lifts a column until the weight matches. The edge goes as r, but the weight as r squared, so thin tubes win: half the radius, twice the height. Mercury doesn't like glass. Its skin pulls down, and it sinks.",
          items: [
            { t: 'rect', x: 60, y: 420, w: 420, h: 90, col: 'rgba(0,0,0,0)', fill: W2, at: 0 }, L(60, 420, 480, 420, { col: 'blue', w: 3, at: 0 }),
            ...[[130, 24, 60], [265, 12, 120], [390, 6, 240]].flatMap(([x, r, h], i) => [{ t: 'chart', x: x - r / .66, y: 420 - h, w: 2 * r / .66, h, vals: [h], max: h, show: false, cols: ['rgba(90,160,230,.5)'], at: 1 + i * .15, dur: 3 }, P(samp(16, -1, 1, u => [x + r * u, 420 - h - r * .75 * u * u]).concat([[x + r, 420 - h], [x - r, 420 - h]]), { close: true, col: 'rgba(0,0,0,0)', fill: 'rgba(90,160,230,.5)', w: 1, at: 2.2, dur: .1 }), L(x - r - 2, 130, x - r - 2, 480, { col: 'ink', w: 2.4, at: 0 }), L(x + r + 2, 130, x + r + 2, 480, { col: 'ink', w: 2.4, at: 0 })]),
            A(104, 356, 104, 312, 'green', { at: 1.3, hs: 10 }), A(156, 356, 156, 312, 'green', { at: 1.3, hs: 10 }), T(130, 110, '$4r$', { al: 'c', at: 3 }), T(265, 110, '$2r$', { al: 'c', at: 3 }), T(390, 110, '$r$', { al: 'c', at: 3 }),
            T(720, 150, '$2\\pi r\\,\\gamma\\cos\\theta = \\rho g\\,\\pi r^2h$', { al: 'c', px: 22, at: 2 }), T(720, 225, '$h = \\dfrac{2\\gamma\\cos\\theta}{\\rho gr}$', { al: 'c', col: 'gold2', px: 28, at: 3 }),
            { t: 'rect', x: 590, y: 380, w: 260, h: 130, col: 'rgba(0,0,0,0)', fill: HG, at: 4 }, { t: 'rect', x: 709, y: 322, w: 22, h: 158, col: 'rgba(0,0,0,0)', fill: '#14261f', at: 4 }, L(708, 320, 708, 480, { col: 'ink', w: 2.4, at: 4 }), L(732, 320, 732, 480, { col: 'ink', w: 2.4, at: 4 }), { t: 'rect', x: 710, y: 435, w: 20, h: 45, col: 'rgba(0,0,0,0)', fill: HG, at: 5 }, T(604, 488, 'mercury', { px: 18, at: 4 }), T(750, 345, '$\\cos\\theta < 0$', { px: 18, at: 5 })] },
        { k: 'q', q: 'Water climbs $6\\,\\text{cm}$ up a thin glass tube. You cut the tube so that only $3\\,\\text{cm}$ stands above the water. What happens?',
          qn: 'Water climbs six centimetres up a thin glass tube. You cut the tube so that only three centimetres stands above the water. What happens?',
          o: ['The water spills over the top and keeps flowing', 'It fills the tube and stops, with a flatter surface', 'It stops half way up, at $1.5\\,\\text{cm}$', 'It falls back out of the tube'], c: 1, a: 'It fills the tube and stops, with a flatter surface',
          w: ['Below the surface the pressure must be $p_0 - \\rho g(3\\,\\text{cm})$: half the drop, so half the curvature', 'The surface bends less: radius of curvature twice as big', 'A fountain that never stops would be free energy'],
          an: "It fills the tube and stops, and the surface just bends less. Half the height needs only half the curve. A fountain that ran for ever would be free energy, so whenever your answer is a free fountain, look again." },
      ] },

      { t: 'Olympiad corner and exam practice', sub: 'Missing energy, and a rod in a pond', s: [
        { k: 'tip', oly: true, h: 'Half the energy goes missing',
          p: 'Wetting the glass releases $2\\pi rh\\,\\gamma\\cos\\theta$. Lifting the column costs $\\rho g\\,\\pi r^2h\\cdot\\tfrac h2 = \\pi rh\\,\\gamma\\cos\\theta$: exactly half. Viscosity turns the rest into heat as the column overshoots and settles.',
          n: "Try finding that height by energy, and you get twice the right answer. Why? The column is lifted by only half its height on average, so it uses half the energy the glass gives out. The rest goes into overshooting, and viscosity turns it to heat. To find where something rests, balance forces." },
        { k: 'xq', ctx: 'A thin uniform rod of length $1.50\\,\\text{m}$ and relative density $0.49$ is hinged at its lower end to the bottom of a pond $0.84\\,\\text{m}$ deep. It rests at an angle $\\theta$ to the vertical.',
          ctxn: 'A thin uniform rod, one point five metres long with relative density zero point four nine, is hinged at its lower end to the bottom of a pond zero point eight four metres deep. It rests at an angle theta to the vertical.',
          fig: [{ t: 'rect', x: 630, y: 441, w: 200, h: 84, col: 'rgba(0,0,0,0)', fill: W1 }, L(630, 441, 830, 441, { col: 'blue', w: 2.6 }), L(630, 525, 830, 525, { col: 'dim', w: 3 }), L(680, 525, 770, 405, { col: 'gold', w: 7 }), { t: 'circle', x: 680, y: 525, r: 6, fill: 'ink' }],
          parts: [
            { q: 'Name the forces on the rod other than the hinge\'s, and say where each acts.', qn: "Name the forces on the rod, other than the hinge's, and say where each acts.", m: 2,
              a: ['B1 Weight, at the middle of the rod', 'B1 Buoyant force, upwards, at the middle of the part under water'],
              an: 'The weight, at the middle of the rod. And buoyancy, at the middle of the part under water, not the middle of the rod.' },
            { q: 'Take torques about the hinge to find the length under water, and $\\theta$.', qn: 'Take torques about the hinge to find the length under water, and theta.', m: 4,
              a: ['M1 $sL\\cdot\\tfrac L2\\sin\\theta = \\ell\\cdot\\tfrac\\ell2\\sin\\theta$', 'A1 $\\ell = L\\sqrt s = 1.50\\times0.70 = 1.05\\,\\text{m}$', 'M1 $\\cos\\theta = \\dfrac{0.84}{1.05} = 0.80$', 'A1 $\\theta = 37^\\circ$'],
              w: 'About the hinge, the hinge\'s own force drops out.',
              an: 'Each force is a length, acting half way along that length. So the wet length is L times root s: one point zero five metres. Then cos theta is the depth over that, zero point eight, and theta is thirty seven degrees.' },
            { q: 'Rain raises the pond to $1.20\\,\\text{m}$. What does the rod do?', qn: 'Rain raises the pond to one point two metres. What does the rod do?', m: 2,
              a: ['M1 A tilted rest needs $1.05\\,\\text{m}$ under water, less than the depth', 'A1 No tilted position works: it stands upright'],
              an: 'A tilted rod would need one point zero five metres under water, but the pond is deeper than that. So no tilt works, and it stands straight up.' }] },
        { k: 'sum', p: ['$p = p_0 + \\rho gh$; on a dam the force acts $H/3$ up', 'Buoyancy: the weight of the fluid moved aside', 'Stable if $M$ is above $G$: $BM = I/V$', 'Bernoulli: fast means low pressure, along a streamline', 'Viscous: $6\\pi\\eta rv$ if $\\text{Re} < 1$; pipes go as $R^4$', 'Skin: $2\\gamma/r$ for a drop, $4\\gamma/r$ for a bubble'],
          n: "So follow the pressure. It grows with depth, holds ships up, drops where water hurries, and is highest in the smallest bubble. Before you use a law, check you're allowed to. The lecture adds how long a tank takes to drain, tubes that measure the speed of air, and tilted water in a braking truck." },
      ] },
    ],
  });
})();
