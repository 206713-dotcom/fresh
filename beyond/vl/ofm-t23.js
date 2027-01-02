// OFM Physics topic 23 · Geometrical optics (one lesson for the whole topic)
// Colours: light gold, rays that are only traced back dashed, object green, image rose, focus and angles violet, water and glass blue.
(function () {
  'use strict';
  const PI = Math.PI, R = PI / 180, f4 = v => (+v).toFixed(5), GLASS = 'rgba(140,200,255,.20)', WATER = 'rgba(140,200,255,.24)';
  const mod = (e, P) => `((${e})-${P}*floor((${e})/${P}))`;
  const seg = (x1, y1, x2, y2, col, w, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, w: w || 2.6, hs: 0.01 }, o);
  const T = (x, y, s, col, at, o) => Object.assign({ t: 'text', x, y, s, col, at, px: 19 }, o);
  const L = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, at, w: 2 }, o);
  const dash = (x1, y1, x2, y2, col, at, o) => L(x1, y1, x2, y2, col, at, Object.assign({ dash: [6, 6], w: 1.8 }, o));
  // a ray along points, with an arrowhead on every piece long enough to carry one
  const ray = (pts, at, o) => { o = o || {}; const col = o.col || 'gold', w = o.w || 2.6, x = o.step != null ? { step: o.step } : { at };
    return [Object.assign({ t: 'path', pts, col, w, dur: o.dur || 1.3 }, x)].concat(pts.slice(1).map((q, i) => { const p = pts[i], k = o.k || .55; return Math.hypot(q[0] - p[0], q[1] - p[1]) < 60 ? null : Object.assign({ t: 'arrow', x1: p[0] + (q[0] - p[0]) * (k - .05), y1: p[1] + (q[1] - p[1]) * (k - .05), x2: p[0] + (q[0] - p[0]) * k, y2: p[1] + (q[1] - p[1]) * k, col, w, hs: 13, dur: o.dur || 1.3 }, x); }).filter(Boolean)); };
  const lens = (x, y, H, b, at, o) => Object.assign({ t: 'art', x, y, paths: [{ d: `M0 ${-H} Q${b} 0 0 ${H} Q${-b} 0 0 ${-H} Z`, fill: GLASS, col: 'blue', w: 2.4 }] }, o, at != null ? { at } : {});
  const arrowUp = (x, y, h, col, at, o) => Object.assign({ t: 'arrow', x1: x, y1: y, x2: x, y2: y - h, col, w: 4, hs: 13, at }, o);
  const eye = (x, y, at, flip, rot) => ({ t: 'art', x, y, flip, rot: rot || 0, paths: [{ d: 'M-30 0 Q0 -27 30 0 Q0 27 -30 0 Z', fill: 'ink', col: 'ink', w: 2 }, { d: 'M4 0 a10 10 0 1 0 20 0 a10 10 0 1 0 -20 0 Z', fill: '#2b6a8a' }, { d: 'M10 0 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0 Z', fill: '#101c18' }], at });
  const spot = (x, y, s, at, dx, dy) => [{ t: 'circle', x, y, r: 5, fill: 'violet', col: 'violet', at }, T(x + (dx || 0), y + (dy == null ? 24 : dy), s, 'violet', at, { al: 'c' })];

  // the coin in the mug: the eye looks just over the near rim; with water up to y = 255 the coin's light bends into that line (n = 1.33)
  const TAN2 = 1.5, S2 = Math.sin(Math.atan(TAN2)), TAN1 = Math.tan(Math.asin(S2 / 1.33)), XS = 330 + 25 * TAN2, COIN = XS + 215 * TAN1, GHOST = 230 + (COIN - 330) / TAN2;
  const coin = (y, o) => Object.assign({ t: 'art', x: COIN, y, paths: [{ d: 'M-26 -3 a26 8 0 1 0 52 0 a26 8 0 1 0 -52 0 Z', fill: 'gold', col: 'gold2', w: 1.6 }] }, o);

  // the concave mirror: pole at (850, 320), centre of curvature 520 px to the left
  const CX = 330, CY = 320, RR = 520, arc = a => Array.from({ length: 41 }, (_, i) => { const q = (-a + 2 * a * i / 40) * R; return [CX + RR * Math.cos(q), CY + RR * Math.sin(q)]; });
  const hit = h => { const th = Math.asin(h / RR), M = [CX + RR * Math.cos(th), CY - h], F = CX + RR / (2 * Math.cos(th)), k = (M[0] - 470) / (M[0] - F); return [[215, CY - h], M, [470, CY - h + h * k]]; };

  // thin lens with the object moving: lens at x = 480, f = 110 px, axis y = 320
  const U = '(240+80*cos(0.6*t))', V = `(110*${U}/(${U}-110))`, U2 = '(62+17*sin(0.7*t))', V2 = `(110*${U2}/(110-${U2}))`;

  // wavefronts crossing from air into glass: 45 degrees in, 28.1 out
  const T1 = 45 * R, T2 = Math.asin(Math.sin(T1) / 1.5), fronts = Array.from({ length: 9 }, (_, i) => { const X = `(200+${mod(`62*t+${i * 62}`, 558)})`; return [seg(X, 315, `${X}+${f4(205 * Math.cos(T1))}`, f4(315 - 205 * Math.sin(T1)), 'dim', 2, { at: 0, dur: .4 }), seg(X, 315, `${X}-${f4(150 * Math.cos(T2))}`, f4(315 + 150 * Math.sin(T2)), 'blue', 2, { at: 0, dur: .4 })]; }).flat();

  // a ray inside glass swinging past the critical angle
  const TH = '(0.6458+0.4363*sin(0.5*t-1.5708))', SS = `(1.5*sin(${TH}))`, OUT = `(190*(1+sign(1-${SS}))/2)`, INN = `(215*(1+sign(${SS}-1))/2)`;

  // the fibre: core 100 px wide, 18 degrees inside
  const tn = Math.tan(18 * R), zig = [[110, 300 + 150 * Math.tan(Math.asin(1.5 * Math.sin(18 * R)))], [260, 300]]; { let x = 260 + 50 / tn, up = true; while (x < 900) { zig.push([x, up ? 250 : 350]); x += 100 / tn; up = !up; } const l = zig[zig.length - 1]; zig.push([900, l[1] + (900 - l[0]) * tn * (l[1] < 300 ? 1 : -1)]); }
  const bad = 25.4 * R, leak = [[150, 300 - 110 * Math.tan(Math.asin(1.5 * Math.sin(bad)))], [260, 300], [260 + 50 / Math.tan(bad), 350], [260 + 50 / Math.tan(bad) + 45 / Math.tan(14.5 * R), 395]];

  // the telescope: objective at 170, eyepiece at 690, focal lengths 420 and 100 px
  const tele = [-62, 0, 62].map(y => { const s = (37.8 - y) / 420, e = 37.8 + 100 * s; return [[40, 310 + y - 130 * .09], [170, 310 + y], [590, 347.8], [690, 310 + e], [868, 310 + e - 178 * .378]]; });

  // Fermat: from A in air to B in water, crossing the surface at x
  const A = [80, 165], B = [520, 480], YS = 325, time = x => Math.hypot(x - A[0], YS - A[1]) + 1.33 * Math.hypot(B[0] - x, B[1] - YS); let best = 80; for (let x = 80; x <= 520; x += .25) if (time(x) < time(best)) best = x;
  const straight = A[0] + (B[0] - A[0]) * (YS - A[1]) / (B[1] - A[1]), XC = '(325+165*sin(0.7*t))', gx = x => 620 + (x - 100) / 420 * 290, gy = q => 440 - (q - 560) / 140 * 250;
  const TIMEX = `(sqrt((${XC}-80)^2+25600)+1.33*sqrt((520-${XC})^2+24025))`;

  BVL.add('ofm-t23', {
    title: 'Geometrical optics',
    intro: 'A coin hidden in a mug comes back when you pour in water. One idea explains it, and mirrors, lenses, fibres and telescopes too: an image is the place the light seems to come from.',
    chapters: [
      { t: 'The coin that comes back', sub: 'Try it in the kitchen', s: [
        { k: 'draw', h: 'Nothing moved except the water',
          n: "Put a coin in an empty mug. Step back until the rim just hides it. Your line of sight skims the rim and hits the wall. Now keep still, while somebody pours in water. The coin floats into view. You didn't move, and the coin didn't move. So what did?",
          items: [
            L(330, 230, 330, 478, 'ink', 0, { w: 7 }), L(610, 230, 610, 478, 'ink', 0, { w: 7 }), L(330, 478, 610, 478, 'ink', 0, { w: 7 }), { t: 'path', pts: [[614, 270], [660, 285], [668, 350], [614, 395]], col: 'ink', w: 6, at: 0 },
            coin(468, { at: 0 }), eye(150, 110, 1, false, 34),
            { t: 'path', pts: [[172, 124.7], [330, 230], [606, 414]], col: 'dim', w: 2.2, dash: [7, 6], at: 2, until: 4 },
            T(716, 200, 'dry: you see', 'dim', 2), T(716, 228, 'only the wall', 'dim', 2),
            ...Array.from({ length: 20 }, (_, i) => ({ t: 'rect', x: 334, y: 474 - (i + 1) * 10.95, w: 272, h: 10.95, col: 'rgba(0,0,0,0)', fill: WATER, at: 3 + i * .045, dur: .3 })), L(334, 255, 606, 255, 'blue', 3.9, { w: 2.6 }),
            ...ray([[COIN, 462], [XS, 255], [172, 124.7]], 4, { dur: 2 }), dash(XS, 255, COIN, GHOST, 'gold2', 4.5), coin(GHOST, { at: 4.5, paths: [{ d: 'M-26 -3 a26 8 0 1 0 52 0 a26 8 0 1 0 -52 0 Z', col: 'rose', w: 2.4 }] }),
            T(716, 330, 'wet: the coin', 'rose', 4.5), T(716, 358, 'looks higher', 'rose', 4.5), T(470, 512, 'what moved?', 'ink', 6, { al: 'c', px: 22 }) ] },
        { k: 'draw', h: 'Your eye always believes in straight lines',
          n: "The light moved. It bent at the surface. But your eye knows nothing about bending. It takes the rays that arrive, traces them straight back, and puts the coin where they cross. That place is called an image. Here's the whole topic: follow the light forwards, then trace it straight back.",
          items: [
            { t: 'rect', x: 60, y: 260, w: 840, h: 246, col: 'blue', fill: WATER, at: 0 },
            { t: 'circle', x: 240, y: 480, r: 8, fill: 'gold', col: 'gold', at: 0 }, T(216, 480, 'coin', 'gold', 0, { al: 'r' }),
            ...[50, 95].flatMap(x => { const a = Math.asin(1.33 * Math.sin(Math.atan(x / 220))); return ray([[240, 480], [240 + x, 260], [240 + x + 118 * Math.tan(a), 142]], 0, { dur: 2 }); }),
            Object.assign(eye(374, 124, 2, true, -62), { s: 1.4 }),
            ...[50, 95].map(x => { const a = Math.asin(1.33 * Math.sin(Math.atan(x / 220))); return dash(240 + x, 260, 240, 260 + x / Math.tan(a), 'gold2', 3); }),
            { t: 'circle', x: 240, y: 418, r: 9, col: 'rose', w: 3, at: 3.6 }, T(216, 414, 'image', 'rose', 4, { al: 'r' }),
            T(500, 320, 'solid: where the light goes', 'gold', 5), T(500, 360, 'dashed: traced straight back', 'gold2', 5), T(500, 420, 'rays really meet: real image', 'rose', 5), T(500, 455, 'only seem to: virtual image', 'rose', 5) ] },
      ] },

      { t: 'Mirrors', sub: 'Equal angles, and a focus', s: [
        { k: 'draw', h: 'Behind a plane mirror',
          n: "Start with a flat mirror. Each ray bounces off at the angle it came in, measured from the normal, the line at right angles to the surface. Now trace the reflected rays back. They all cross at one point, as far behind the mirror as the lamp is in front. There's no light there at all, so it's a virtual image.",
          items: [
            L(480, 115, 480, 505, 'blue', 0, { w: 6 }), ...Array.from({ length: 13 }, (_, i) => L(484, 122 + i * 31, 498, 136 + i * 31, 'dim', 0, { w: 1.6 })),
            { t: 'circle', x: 230, y: 360, r: 9, fill: 'green', col: 'green', at: 0 }, T(210, 360, 'lamp', 'green', 0, { al: 'r' }),
            ...[320, 270, 220].flatMap(y => ray([[230, 360], [480, y], [330, y - (360 - y) * 150 / 250]], 1, { dur: 1.8 })),
            dash(330, 270, 480, 270, 'dim', 1.5), T(322, 270, 'normal', 'dim', 1.5, { al: 'r', px: 17 }),
            { t: 'angle', x: 480, y: 270, r: 70, a0: PI, a1: PI + Math.atan(90 / 250), col: 'violet', at: 1.5 }, { t: 'angle', x: 480, y: 270, r: 82, a0: PI - Math.atan(90 / 250), a1: PI, col: 'violet', at: 1.5 }, T(400, 284, '$i$', 'violet', 1.5, { al: 'r' }), T(388, 256, '$r$', 'violet', 1.5, { al: 'r' }),
            ...[320, 270, 220].map(y => dash(480, y, 730, 360, 'gold2', 2)), { t: 'circle', x: 730, y: 360, r: 9, col: 'rose', w: 3, at: 3 }, T(750, 360, 'virtual image', 'rose', 4),
            { t: 'brace', x1: 230, y1: 455, x2: 476, y2: 455, col: 'dim', at: 3 }, { t: 'brace', x1: 484, y1: 455, x2: 730, y2: 455, col: 'dim', at: 3 }, T(353, 480, '$d$', 'ink', 3, { al: 'c' }), T(607, 480, '$d$', 'ink', 3, { al: 'c' }) ] },
        { k: 'q', q: 'A ray makes $25^\\circ$ with the surface of a plane mirror. The angle between the incident ray and the reflected ray is',
          qn: 'A ray makes twenty five degrees with the surface of a flat mirror. What is the angle between the ray going in and the ray coming out?',
          o: ['$25^\\circ$', '$50^\\circ$', '$65^\\circ$', '$130^\\circ$'], c: 3, a: '$2i = 2(90^\\circ - 25^\\circ) = 130^\\circ$',
          w: ['Angles are measured from the normal: $i = 65^\\circ$, and $r = 65^\\circ$', '$50^\\circ$ doubles the angle with the surface', '$65^\\circ$ is $i$ alone, not the angle between the rays'],
          an: "A hundred and thirty. Measured from the normal, the ray comes in at sixty five and leaves at sixty five. Fifty doubles the angle with the surface, and sixty five is only half the answer." },
        { k: 'draw', h: 'A curved mirror brings light together',
          n: "Now bend the mirror. Every normal points to the centre of curvature, C. Send in rays parallel to the axis. Each obeys the same rule, and they meet at F, the focus. Look at this triangle. It has two equal angles, so C F equals F M. Near the axis that puts F halfway: f is half of r. Far from the axis they cross a little early. That blur is spherical aberration.",
          items: [
            dash(60, CY, 900, CY, 'dim', 0), { t: 'path', pts: arc(21), col: 'blue', w: 6, at: 0 },
            ...spot(CX, CY, '$C$', 1), ...[45, 85, 120].flatMap(h => [h, -h]).flatMap(h => ray(hit(h), 2, { dur: 2.2, k: .6 })), ...spot(CX + RR / 2, CY, '$F$', 3, 0, 30),
            { t: 'flow', pts: hit(85), speed: 150, n: 6, at: 3, col: 'gold2' }, { t: 'flow', pts: hit(-85), speed: 150, n: 6, at: 3, col: 'gold2' },
            dash(CX, CY, hit(120)[1][0], hit(120)[1][1], 'violet', 4, { w: 2.4 }), T(hit(120)[1][0] + 14, hit(120)[1][1] - 4, '$M$', 'ink', 4),
            { t: 'angle', x: CX, y: CY, r: 90, a0: 0, a1: Math.asin(120 / RR), col: 'violet', at: 5 }, T(435, 306, '$\\theta$', 'violet', 5, { al: 'c', px: 17 }),
            { t: 'brace', x1: CX, y1: 508, x2: 850, y2: 508, col: 'dim', at: 6 }, T(314, 508, '$r$', 'ink', 6, { al: 'r', px: 21 }),
            { t: 'hl', x: 58, y: 200, w: 124, h: 66, at: 6.3 }, T(120, 233, '$f = \\dfrac{r}{2}$', 'lime', 6.3, { al: 'c' }),
            ...[160, -160].flatMap(h => ray(hit(h), 7, { col: 'rose', dur: 1.8, k: .6 })) ] },
      ] },

      { t: 'One formula for every image', sub: 'Lenses, and what a minus sign means', s: [
        { k: 'draw', h: 'Two rays find the image',
          n: "A lens does the same job by bending. To find an image you need two rays. One through the centre goes straight on. One parallel to the axis bends through F. Where they meet is the tip of the image. Now compare triangles. The green and rose ones say image over object is v over u. The violet pair say it is v minus f, over f.",
          items: [
            dash(60, 300, 900, 300, 'dim', 0), lens(400, 300, 155, 56, 0), ...spot(530, 300, '$F$', 0, 16, -22),
            arrowUp(190, 300, 80, 'green', 1), T(176, 258, '$h_o$', 'green', 1, { al: 'r' }),
            ...ray([[190, 220], [400, 300], [741.25, 430]], 2), ...ray([[190, 220], [400, 220], [741.25, 430]], 3),
            { t: 'arrow', x1: 741.25, y1: 300, x2: 741.25, y2: 430, col: 'rose', w: 4, at: 4 }, T(756, 365, '$h_i$', 'rose', 4),
            { t: 'brace', x1: 190, y1: 462, x2: 400, y2: 462, at: 4.5 }, T(295, 485, '$u$', 'ink', 4.5, { al: 'c' }), { t: 'brace', x1: 400, y1: 462, x2: 741, y2: 462, at: 4.5 }, T(570, 485, '$v$', 'ink', 4.5, { al: 'c' }),
            { t: 'path', pts: [[190, 220], [190, 300], [400, 300]], close: true, col: 'green', fill: 'rgba(159,224,182,.28)', w: 1, at: 6 }, { t: 'path', pts: [[741, 430], [741, 300], [400, 300]], close: true, col: 'rose', fill: 'rgba(246,165,138,.22)', w: 1, at: 6, until: 7 },
            { t: 'path', pts: [[400, 220], [400, 300], [530, 300]], close: true, col: 'violet', fill: 'rgba(201,180,255,.34)', w: 1, at: 7 }, { t: 'path', pts: [[741, 430], [741, 300], [530, 300]], close: true, col: 'violet', fill: 'rgba(201,180,255,.34)', w: 1, at: 7 },
            T(580, 140, '$\\dfrac{h_i}{h_o} = \\dfrac{v}{u}$', 'green', 6, { px: 21 }), T(702, 140, '$= \\dfrac{v-f}{f}$', 'violet', 7, { px: 21 }) ] },
        { k: 'eq', h: 'The lens and mirror formula',
          lines: ['\\frac vu = \\frac{v-f}{f} \\;\\Rightarrow\\; vf = uv - uf', '\\frac1u + \\frac1v = \\frac1f', 'm = \\frac{h_i}{h_o} = \\frac{|v|}{u}'], box: 1, at: [0, 1, 3],
          note: 'Real is positive: real images $v > 0$, virtual $v < 0$. Concave mirror, converging lens $f > 0$; convex mirror, diverging lens $f < 0$.',
          n: "Set the two equal, multiply out, and divide by u v f. One over u plus one over v equals one over f. The same line works for mirrors, and for every case, if you let the signs speak. Real is positive, virtual is negative. Anything that spreads light has a negative f." },
        { k: 'draw', h: 'Slide the object and watch',
          n: "Slide the object, and watch the image. Bring it nearer, and the image runs away and grows. The rays still meet, so it's real, and upside down. Now go inside the focus. The rays leave the lens still spreading. Trace them back, and there's a big upright image on the same side as the object. That's a magnifying glass, and v is negative.",
          items: [
            dash(40, 320, 920, 320, 'dim', 0), lens(480, 320, 165, 58, 0), ...spot(590, 320, '$F$', 0, 14, -22), ...spot(370, 320, '$F$', 0, -12, 24),
            { t: 'arrow', x1: `480-${U}`, y1: 320, x2: `480-${U}`, y2: 250, col: 'green', w: 4, at: 0, until: 3 }, seg(`480-${U}`, 250, 480, 250, 'gold', 2.6, { at: 0, until: 3 }), seg(480, 250, `480+${V}`, `320+70*${V}/${U}`, 'gold', 2.6, { at: 0, until: 3 }), seg(`480-${U}`, 250, `480+${V}`, `320+70*${V}/${U}`, 'gold', 2.6, { at: 0, until: 3 }),
            { t: 'arrow', x1: `480+${V}`, y1: 320, x2: `480+${V}`, y2: `320+70*${V}/${U}`, col: 'rose', w: 4, at: 0, until: 3 },
            T(700, 150, 'outside $F$: real, inverted, $v > 0$', 'rose', 2, { al: 'c', until: 3 }),
            { t: 'arrow', x1: `480-${U2}`, y1: 320, x2: `480-${U2}`, y2: 272, col: 'green', w: 4, at: 3 }, seg(`480-${U2}`, 272, 480, 272, 'gold', 2.6, { at: 3 }), seg(480, 272, 840, 429.1, 'gold', 2.6, { at: 3 }), seg(`480-${U2}`, 272, 860, `320+48*380/${U2}`, 'gold', 2.6, { at: 3 }),
            seg(480, 272, `480-${V2}`, `320-48*${V2}/${U2}`, 'gold2', 1.5, { at: 3 }), seg(`480-${U2}`, 272, `480-${V2}`, `320-48*${V2}/${U2}`, 'gold2', 1.5, { at: 3 }),
            { t: 'arrow', x1: `480-${V2}`, y1: 320, x2: `480-${V2}`, y2: `320-48*${V2}/${U2}`, col: 'rose', w: 4, at: 3 },
            T(700, 150, 'inside $F$: virtual, upright, $v < 0$', 'rose', 5, { al: 'c' }) ] },
        { k: 'tip', warn: true, h: 'A minus sign is an answer', wrong: '$v$ came out negative, so I must have made a slip.', strikeAt: 1,
          p: '$v < 0$ tells you the image is virtual: behind a mirror, or on the object\'s side of a lens. Keep the sign, and say so in words.',
          n: "Here's a classic. The image distance comes out negative, and students go hunting for a slip. Don't. The minus sign is the answer: it says the image is virtual. Keep it, and say so." },
        { k: 'calc', h: 'A make-up mirror', q: 'With your face $15\\,\\text{cm}$ from a concave mirror you see it upright and $2.5$ times as big. Find the focal length and the radius of curvature.',
          qn: 'With your face fifteen centimetres from a concave mirror, you see it upright, and two and a half times as big. Find the focal length, and the radius of curvature.',
          steps: [
            { s: 'Upright, from one mirror: virtual, so $v$ is negative', why: 'a real image here would be upside down', n: 'The word that matters is upright. One mirror only gives an upright image when it is virtual, so v is negative.' },
            { s: '$|v| = 2.5 \\times 15 = 37.5$, so $v = -37.5\\,\\text{cm}$', why: '$m = |v|/u$', n: 'The size is two and a half times fifteen. So v is minus thirty seven point five.' },
            { s: '$\\dfrac1f = \\dfrac1{15} - \\dfrac1{37.5} = 0.0400$, so $f = 25\\,\\text{cm}$', why: 'the sign goes in with the number', n: 'One over fifteen, minus one over thirty seven point five, is zero point zero four. So f is twenty five centimetres.' },
            { s: '$r = 2f = 50\\,\\text{cm}$', why: 'check: $15 < 25$, the face is inside $F$', n: 'And r is fifty. Check it: your face is inside the focus, as it must be. Lose the minus sign and you get ten point seven, which would put your face outside it.' } ] },
        { k: 'q', q: 'An object is $12\\,\\text{cm}$ from a converging lens of focal length $20\\,\\text{cm}$. The image is',
          qn: 'An object is twelve centimetres from a converging lens, of focal length twenty centimetres. Where is the image, and what kind is it?',
          o: ['real, $30\\,\\text{cm}$ from the lens', 'virtual, $30\\,\\text{cm}$ from the lens', 'real, $7.5\\,\\text{cm}$ from the lens', 'virtual, $7.5\\,\\text{cm}$ from the lens'], c: 1, a: 'Virtual, $30\\,\\text{cm}$ from the lens, $2.5$ times as big',
          w: ['$\\dfrac1v = \\dfrac1{20} - \\dfrac1{12} = -\\dfrac1{30}$, so $v = -30\\,\\text{cm}$', 'The minus sign means virtual: on the same side as the object', '$7.5\\,\\text{cm}$ comes from adding the two fractions'],
          an: "Virtual, thirty centimetres away. One over twenty minus one over twelve is minus one over thirty. Real is for people who dropped the sign. Seven point five adds the fractions when it should subtract them." },
      ] },

      { t: 'Why light bends', sub: 'It slows down', s: [
        { k: 'draw', h: 'One end of the wave brakes first',
          n: "Why does light bend at all? Because it slows down. These lines are the crests of a wave, coming in at an angle. The end that reaches the glass first is slowed first, while the rest keeps going. So the whole line swings round, towards the normal. No crest is ever lost, so the frequency stays the same. The crests are just packed closer: a shorter wavelength.",
          items: [
            { t: 'rect', x: 60, y: 315, w: 840, h: 191, col: 'blue', fill: 'rgba(140,200,255,.13)', at: 0 }, ...fronts,
            T(890, 130, 'air: fast, $v = c$', 'ink', 1, { al: 'r' }), T(890, 480, 'glass: slower, $v = \\dfrac{c}{n}$', 'blue', 1, { al: 'r' }),
            ...ray([[290, 125], [480, 315], [480 + 175 * Math.tan(T2), 490]], 3, { w: 4, dur: 1.6 }), dash(480, 120, 480, 500, 'ink', 4),
            { t: 'angle', x: 480, y: 315, r: 75, a0: PI / 2, a1: PI / 2 + T1, col: 'violet', w: 3, at: 4 }, T(440, 215, '$\\theta_1$', 'violet', 4, { al: 'c', px: 23 }), { t: 'angle', x: 480, y: 315, r: 85, a0: -PI / 2, a1: -PI / 2 + T2, col: 'violet', w: 3, at: 4 }, T(506, 424, '$\\theta_2$', 'violet', 4, { al: 'c', px: 23 }) ] },
        { k: 'eq', h: 'Snell\'s law, and the raised coin',
          lines: ['n_1\\sin\\theta_1 = n_2\\sin\\theta_2', 'n\\,\\frac{x}{d} \\approx \\frac{x}{d\'} \\quad(\\text{small angles: } \\sin\\theta \\approx \\tan\\theta)', 'd\' = \\frac dn'], box: 2, at: [0, 2, 3.5],
          note: '$n = c/v$: water $1.33$, glass about $1.5$. The image is up by $d\\left(1 - \\tfrac1n\\right)$.',
          n: "That swing gives Snell's law: n one sine theta one equals n two sine theta two. Now look straight down at the coin. The angles are small, so sine is nearly tan: x over the depth. The x cancels. The apparent depth is the real depth over n. Water looks a quarter shallower than it is, which is how people get into trouble in pools." },
        { k: 'calc', h: 'A coin under two liquids', q: 'A coin lies under $9.0\\,\\text{cm}$ of water ($n = 1.33$) with $6.0\\,\\text{cm}$ of oil ($n = 1.47$) floating on top. Seen from straight above, how far does it seem to be raised?',
          qn: 'A coin lies under nine centimetres of water, with six centimetres of oil floating on top. The indices are one point three three, and one point four seven. From straight above, how far does the coin seem to be raised?',
          fig: [
            { t: 'rect', x: 620, y: 200, w: 270, h: 108, col: 'gold', fill: 'rgba(232,189,98,.2)' }, { t: 'rect', x: 620, y: 308, w: 270, h: 162, col: 'blue', fill: WATER },
            { t: 'text', x: 640, y: 225, s: 'oil, $6.0\\,\\text{cm}$', col: 'gold' , px: 18 }, { t: 'text', x: 640, y: 335, s: 'water, $9.0\\,\\text{cm}$', col: 'blue', px: 18 },
            { t: 'art', x: 755, y: 464, paths: [{ d: 'M-26 -3 a26 8 0 1 0 52 0 a26 8 0 1 0 -52 0 Z', fill: 'gold' }] }, eye(755, 145, 0, false, 90),
            { t: 'art', x: 755, y: 200 + 10.85 * 18 - 3, paths: [{ d: 'M-26 -3 a26 8 0 1 0 52 0 a26 8 0 1 0 -52 0 Z', col: 'rose', w: 2.4 }], step: 2 }, { t: 'brace', x1: 850, y1: 395, x2: 850, y2: 466, col: 'rose', step: 3 }, { t: 'text', x: 838, y: 432, s: '$4.2\\,\\text{cm}$', col: 'rose', al: 'r', px: 18, step: 3 } ],
          steps: [
            { s: 'Water: $\\dfrac{9.0}{1.33} = 6.77\\,\\text{cm}$', why: 'each layer shrinks by its own $n$', n: 'Each layer shrinks by its own index. Nine over one point three three is six point seven seven.' },
            { s: 'Oil: $\\dfrac{6.0}{1.47} = 4.08\\,\\text{cm}$', why: '$n\\sin\\theta$ is the same in every layer', n: 'Six over one point four seven is four point zero eight.' },
            { s: 'Apparent depth $= 6.77 + 4.08 = 10.85\\,\\text{cm}$', why: 'small angles: the layers simply add', n: 'For small angles they add: ten point eight five.' },
            { s: 'Raised by $15.0 - 10.85 = 4.2\\,\\text{cm}$', why: 'real depth minus apparent depth', n: 'The real depth is fifteen, so the coin seems raised by about four point two centimetres.' } ] },
        { k: 'q', q: 'Red light of wavelength $660\\,\\text{nm}$ in air goes into water, $n = 1.33$. In the water',
          qn: 'Red light has a wavelength of six hundred and sixty nanometres in air. It goes into water. What is true in the water?',
          o: ['$\\lambda = 496\\,\\text{nm}$, and it looks green', '$\\lambda = 496\\,\\text{nm}$, and it still looks red', '$\\lambda = 660\\,\\text{nm}$, and it still looks red', '$\\lambda = 878\\,\\text{nm}$, and it cannot be seen'], c: 1, a: '$\\lambda = \\dfrac{660}{1.33} = 496\\,\\text{nm}$, still red',
          w: ['The speed falls by $n$ and $f$ is fixed, so $\\lambda$ falls by $n$', 'Colour goes with frequency, and that has not changed', '$878\\,\\text{nm}$ multiplies by $n$: light would have to speed up'],
          an: "Four hundred and ninety six, and still red. The speed drops, the frequency doesn't, so the wavelength shrinks by n. But colour goes with frequency. Your friend's red swimsuit stays red under water." },
      ] },

      { t: 'Light that cannot get out', sub: 'Total internal reflection', s: [
        { k: 'draw', h: 'Tilt it until it stays in',
          n: "Now run it backwards: light inside glass, trying to get out. It bends away from the normal. Tilt the ray, and the one outside leans over faster, until it skims the surface. That's the critical angle, about forty two degrees for glass. Tilt any more, and there's nowhere left to bend. All of the light turns back. Not most of it. All of it.",
          items: [
            { t: 'rect', x: 60, y: 300, w: 840, h: 206, col: 'blue', fill: 'rgba(140,200,255,.13)', at: 0 }, T(880, 482, 'glass, $n_1 = 1.50$', 'blue', 0, { al: 'r' }), T(880, 135, 'air, $n_2 = 1.00$', 'ink', 0, { al: 'r' }),
            dash(420, 130, 420, 502, 'dim', 0),
            seg(`420-215*sin(${TH})`, `300+215*cos(${TH})`, 420, 300, 'gold', 4, { at: 0 }), { t: 'mover', x: `420-215*sin(${TH})`, y: `300+215*cos(${TH})`, r: 9, col: 'gold', at: 0 },
            seg(420, 300, `420+${OUT}*${SS}`, `300-${OUT}*sqrt(abs(1-${SS}^2))`, 'gold2', 3.4, { at: 0 }), seg(420, 300, `420+150*sin(${TH})`, `300+150*cos(${TH})`, 'gold', 1.2, { at: 0 }), seg(420, 300, `420+${INN}*sin(${TH})`, `300+${INN}*cos(${TH})`, 'gold', 4, { at: 0 }),
            dash(420, 300, 420 - 225 * Math.sin(41.81 * R), 300 + 225 * Math.cos(41.81 * R), 'violet', 3, { w: 2.4 }), { t: 'angle', x: 420, y: 300, r: 60, a0: -PI / 2 - 41.81 * R, a1: -PI / 2, col: 'violet', at: 3 }, T(252, 478, '$c = 41.8^\\circ$', 'violet', 3, { al: 'r', px: 21 }),
            T(640, 215, '$\\sin c = \\dfrac{n_2}{n_1} = \\dfrac{1}{1.50}$', 'lime', 3.5, { px: 21 }), T(640, 375, 'past $c$: all reflected', 'rose', 5, { px: 21 }) ] },
        { k: 'draw', h: 'A glass thread that keeps its light',
          n: "Stretch that into a thread, and you have an optical fibre. The core is wrapped in cladding with a slightly lower index. Light meets the wall beyond the critical angle, so it bounces along, for kilometres. But come in too steeply, and it leaks into the cladding. The steepest angle that works has a sine of the root of n one squared minus n two squared.",
          items: [
            { t: 'rect', x: 260, y: 205, w: 660, h: 190, col: 'dim', fill: 'rgba(159,179,164,.12)', at: 1 }, { t: 'rect', x: 260, y: 250, w: 660, h: 100, col: 'blue', fill: GLASS, at: 0 },
            T(900, 228, 'cladding, $n_2 = 1.40$', 'dim', 1, { al: 'r' }), T(900, 372, 'core, $n_1 = 1.50$', 'blue', 1, { al: 'r' }), dash(90, 300, 920, 300, 'dim', 0),
            ...ray(zig, 2, { dur: 3 }), { t: 'flow', pts: zig, speed: 170, n: 14, r: 4.6, col: 'gold2', at: 2 },
            ...ray(leak, 3, { col: 'rose', dur: 1.8 }), T(150, 178, 'too steep: lost', 'rose', 3, { al: 'c' }), T(130, 420, 'guided', 'gold', 2, { al: 'c' }),
            T(480, 465, '$\\sin\\theta_{\\max} = \\sqrt{n_1^2 - n_2^2} = \\sqrt{1.50^2 - 1.40^2} \\;\\Rightarrow\\; \\theta_{\\max} = 32.6^\\circ$', 'lime', 4, { al: 'c', px: 21 }) ] },
        { k: 'q', q: 'In air, a $45^\\circ$ glass prism ($n = 1.50$) turns a beam by total internal reflection at its long face, where $i = 45^\\circ$. The long face is then covered with water ($n = 1.33$). Now',
          qn: 'A glass prism turns a beam by total internal reflection at its long face, at forty five degrees. Then that face is covered with water. What happens?',
          o: ['it still works: $45^\\circ > 41.8^\\circ$', 'it works better: water is denser than air', 'it fails: the critical angle is now $62.5^\\circ$', 'it fails: the critical angle is now $48.8^\\circ$'], c: 2, a: 'It fails: $\\sin c = \\dfrac{1.33}{1.50}$, $c = 62.5^\\circ$',
          fig: [ { t: 'path', pts: [[640, 180], [640, 400], [860, 400]], close: true, col: 'blue', fill: GLASS, w: 2.6, at: 0 }, ...ray([[570, 300], [760, 300], [760, 480]], 0), { t: 'line', x1: 712, y1: 348, x2: 808, y2: 252, col: 'dim', dash: [5, 5], w: 1.8, at: 0 }, { t: 'text', x: 704, y: 321, s: '$45^\\circ$', col: 'violet', px: 18, al: 'c', at: 0 }, { t: 'text', x: 800, y: 205, s: 'long face', col: 'blue', px: 18, al: 'c', at: 0 } ],
          w: ['$c$ belongs to the pair of media: glass to water is $62.5^\\circ$', '$45^\\circ < 62.5^\\circ$, so most of the light goes out into the water', '$41.8^\\circ$ is glass to air; $48.8^\\circ$ is water to air'],
          an: "It fails. The critical angle depends on both sides. From glass to water it is sixty two point five degrees, and forty five isn't enough, so the light pours out. Forty one point eight is for glass and air. Forty eight point eight is for water and air." },
      ] },

      { t: 'Building with lenses', sub: 'Curves, pairs and telescopes', s: [
        { k: 'draw', h: 'The same lens, in air and in water',
          n: "What makes a lens strong? Curved faces, and a big change of speed. So take a glass lens with a focal length of twenty four centimetres, and drop it in water. Glass and water are nearly as slow as each other, so the light hardly bends. The focus moves out to ninety four. That's why everything blurs when you open your eyes under water: your eye's front surface stops working.",
          items: [
            lens(190, 190, 72, 40, 0), dash(50, 190, 910, 190, 'dim', 0), T(60, 118, 'in air', 'ink', 0), ...[48, 24, -24, -48].flatMap(h => ray([[50, 190 - h], [190, 190 - h], [190 + 210, 190 + h * .4]], 1, { dur: 1.6 })), ...spot(340, 190, '$F$', 1, 0, -26), { t: 'brace', x1: 190, y1: 275, x2: 340, y2: 275, at: 1 }, T(265, 297, '$24\\,\\text{cm}$', 'violet', 1, { al: 'c' }),
            { t: 'rect', x: 40, y: 318, w: 880, h: 188, col: 'blue', fill: WATER, at: 2 }, lens(190, 420, 72, 40, 2), dash(50, 420, 910, 420, 'dim', 2), T(60, 342, 'in water', 'blue', 2),
            ...[48, 24, -24, -48].flatMap(h => ray([[50, 420 - h], [190, 420 - h], [900, 420 - h + h * 710 / 587]], 3, { dur: 2, k: .45 })), ...spot(777, 420, '$F$', 4, 0, -24), { t: 'brace', x1: 190, y1: 490, x2: 777, y2: 490, at: 4 }, T(483, 470, '$94\\,\\text{cm}$', 'violet', 4, { al: 'c' }) ] },
        { k: 'eq', h: 'The lensmaker\'s equation', lines: ['\\frac1f = \\left(\\frac{n}{n_m} - 1\\right)\\left(\\frac1{R_1} + \\frac1{R_2}\\right)', '\\text{thin lenses touching:}\\quad \\frac1F = \\frac1{f_1} + \\frac1{f_2}'], box: 0, at: [0, 3],
          note: '$n_m$: what is round the lens, $1$ for air. A face that bulges out has $R > 0$, a hollow one $R < 0$, a flat one $1/R = 0$.',
          n: "Here it is as an equation. The bracket with n is the change of speed, compared with whatever is round the lens. The other bracket is the curves: bulging faces count as positive, hollow ones as negative. And if two thin lenses touch, just add their powers." },
        { k: 'calc', h: 'Caught before it lands', q: 'An object is $20\\,\\text{cm}$ in front of a converging lens, $f_1 = 12\\,\\text{cm}$. A second converging lens, $f_2 = 15\\,\\text{cm}$, stands $20\\,\\text{cm}$ beyond the first. Find the final image and its magnification.',
          qn: 'An object is twenty centimetres in front of a converging lens of focal length twelve. A second converging lens, of focal length fifteen, stands twenty centimetres beyond the first. Find the final image, and its magnification.',
          fig: [
            { t: 'line', x1: 560, y1: 250, x2: 945, y2: 250, col: 'dim', w: 1.6, dash: [5, 5], at: 0 }, lens(690, 250, 90, 34, 0), lens(810, 250, 90, 34, 0), { t: 'arrow', x1: 570, y1: 250, x2: 570, y2: 206, col: 'green', w: 4, at: 0 }, { t: 'text', x: 690, y: 145, s: '$12$', col: 'blue', al: 'c', px: 18, at: 0 }, { t: 'text', x: 810, y: 145, s: '$15$', col: 'blue', al: 'c', px: 18, at: 0 },
            { t: 'line', x1: 570, y1: 206, x2: 810, y2: 294, col: 'gold', w: 2.4, step: 0 }, { t: 'line', x1: 570, y1: 206, x2: 690, y2: 206, col: 'gold', w: 2.4, step: 0 }, { t: 'line', x1: 690, y1: 206, x2: 810, y2: 279.33, col: 'gold', w: 2.4, step: 0 },
            { t: 'line', x1: 810, y1: 294, x2: 870, y2: 316, col: 'gold2', w: 1.8, dash: [5, 5], step: 0 }, { t: 'line', x1: 810, y1: 279.33, x2: 870, y2: 316, col: 'gold2', w: 1.8, dash: [5, 5], step: 0 }, { t: 'arrow', x1: 870, y1: 250, x2: 870, y2: 316, col: 'dim', w: 3, step: 0 },
            { t: 'line', x1: 810, y1: 294, x2: 846, y2: 289.6, col: 'gold', w: 2.4, step: 2 }, { t: 'line', x1: 810, y1: 279.33, x2: 846, y2: 289.6, col: 'gold', w: 2.4, step: 2 }, { t: 'arrow', x1: 846, y1: 250, x2: 846, y2: 289.6, col: 'rose', w: 4, step: 2 },
            { t: 'brace', x1: 810, y1: 372, x2: 870, y2: 372, step: 1 }, { t: 'text', x: 846, y: 395, s: '$10$', al: 'c', px: 18, step: 1 }, { t: 'brace', x1: 570, y1: 372, x2: 690, y2: 372, at: 0 }, { t: 'text', x: 630, y: 395, s: '$20$', al: 'c', px: 18, at: 0 }, { t: 'brace', x1: 690, y1: 372, x2: 810, y2: 372, at: 0 }, { t: 'text', x: 750, y: 395, s: '$20$', al: 'c', px: 18, at: 0 } ],
          steps: [
            { s: '$\\dfrac1{v_1} = \\dfrac1{12} - \\dfrac1{20} = \\dfrac1{30}$, so $v_1 = 30\\,\\text{cm}$', why: 'the first lens, as if it were alone', n: 'First lens, as if it were alone: the image would be thirty centimetres beyond it.' },
            { s: '$u_2 = 20 - 30 = -10\\,\\text{cm}$', why: 'the light is still closing in: a virtual object', n: 'But the second lens is only twenty away. It catches the light ten centimetres early, while it is still coming together. So for this lens, u is minus ten: a virtual object.' },
            { s: '$\\dfrac1{v_2} = \\dfrac1{15} + \\dfrac1{10} = \\dfrac16$, so $v_2 = +6.0\\,\\text{cm}$', why: 'minus a minus', n: 'One over fifteen, minus minus one over ten, is one sixth. A real image, six centimetres beyond the second lens.' },
            { s: '$m = \\dfrac{30}{20} \\times \\dfrac{6.0}{10} = 0.90$, inverted', why: 'multiply the two magnifications', n: 'Multiply the magnifications: one point five times zero point six, zero point nine, and upside down. Use plus ten for u, and you would find a virtual image thirty centimetres back.' } ] },
        { k: 'draw', h: 'A telescope magnifies angle',
          n: "Last machine. The Moon's rays arrive parallel, at a tiny angle alpha. A long lens brings them to a point at its focus. A short lens, one focal length further on, turns them parallel again, at a much bigger angle beta. That's all a telescope does. Alpha is h over the long focal length, beta is h over the short one. So the magnification is f o over f e.",
          items: [
            dash(40, 310, 920, 310, 'dim', 0), lens(170, 310, 110, 36, 2), lens(690, 310, 85, 46, 3),
            ...tele.flatMap(p => ray(p.slice(0, 2), 1, { dur: 1 })), ...tele.flatMap(p => ray(p.slice(1, 3), 2, { dur: 1.6 })), ...tele.flatMap(p => ray(p.slice(2), 3, { dur: 1.6 })), ...tele.map(p => ({ t: 'flow', pts: p, speed: 140, n: 6, col: 'gold2', at: 4 })),
            T(170, 178, 'objective, $f_o$', 'blue', 2, { al: 'c' }), T(690, 200, 'eyepiece, $f_e$', 'blue', 3, { al: 'c' }), { t: 'arrow', x1: 590, y1: 310, x2: 590, y2: 348, col: 'rose', w: 4, at: 2 }, T(576, 372, '$h$', 'rose', 2, { al: 'r', px: 21 }),
            T(54, 265, '$\\alpha$', 'violet', 1, { px: 23 }), T(812, 262, '$\\beta$', 'violet', 3, { px: 23, al: 'c' }), eye(900, 268, 3, true, 20),
            { t: 'brace', x1: 170, y1: 440, x2: 590, y2: 440, at: 2 }, T(380, 462, '$f_o$', 'ink', 2, { al: 'c' }), { t: 'brace', x1: 590, y1: 440, x2: 690, y2: 440, at: 3 }, T(640, 462, '$f_e$', 'ink', 3, { al: 'c' }),
            T(820, 440, '$M = \\dfrac{\\beta}{\\alpha} = \\dfrac{f_o}{f_e}$', 'lime', 6, { al: 'c', px: 23 }), T(300, 500, '$\\alpha = \\dfrac{h}{f_o}$', 'violet', 5, { al: 'c', px: 21 }), T(560, 500, '$\\beta = \\dfrac{h}{f_e}$', 'violet', 5.5, { al: 'c', px: 21 }) ] },
        { k: 'q', q: 'An astronomical telescope in normal adjustment is $93\\,\\text{cm}$ long and magnifies $30$ times. The focal length of its eyepiece is',
          qn: 'A telescope in normal adjustment is ninety three centimetres long, and magnifies thirty times. What is the focal length of its eyepiece?',
          o: ['$3.0\\,\\text{cm}$', '$3.1\\,\\text{cm}$', '$3.2\\,\\text{cm}$', '$90\\,\\text{cm}$'], c: 0, a: '$31f_e = 93\\,\\text{cm}$, so $f_e = 3.0\\,\\text{cm}$',
          w: ['$f_o = 30f_e$ and $f_o + f_e = 93\\,\\text{cm}$', '$3.1$ takes the whole length for $f_o$; $3.2$ uses $f_o - f_e$', '$90\\,\\text{cm}$ is the objective'],
          an: "Three centimetres. The objective is thirty times the eyepiece, and together they make ninety three, so thirty one eyepieces make ninety three. Three point one takes the whole length as the objective. Three point two subtracts the focal lengths. Ninety is the other lens." },
      ] },

      { t: 'The quickest way, and the exam', sub: 'One rule under all the others', s: [
        { k: 'draw', h: 'Light takes the quickest path',
          n: "One last look at that bend. Light goes from A in air to B in water. Try every crossing point, and plot how long each path takes. The straight line isn't the quickest: it spends too long in the slow water. The quickest path crosses further along. Set the slope of this graph to zero, and out comes Snell's law. That's Fermat's principle.",
          items: [
            { t: 'rect', x: 40, y: YS, w: 520, h: 180, col: 'blue', fill: WATER, at: 0 }, { t: 'circle', x: A[0], y: A[1], r: 7, fill: 'ink', at: 0 }, T(A[0], A[1] - 26, '$A$', 'ink', 0, { al: 'c', px: 21 }), { t: 'circle', x: B[0], y: B[1], r: 7, fill: 'ink', at: 0 }, T(B[0] + 14, B[1] + 4, '$B$', 'ink', 0, { px: 21 }),
            seg(A[0], A[1], XC, YS, 'gold2', 2.4, { at: 2, until: 4 }), seg(XC, YS, B[0], B[1], 'gold2', 2.4, { at: 2, until: 4 }),
            { t: 'arrow', x1: 620, y1: 440, x2: 920, y2: 440, col: 'dim', w: 1.8, at: 2 }, { t: 'arrow', x1: 620, y1: 440, x2: 620, y2: 160, col: 'dim', w: 1.8, at: 2 }, T(632, 158, 'time taken', 'dim', 2, { px: 18 }), T(905, 465, 'crossing point', 'dim', 2, { al: 'r', px: 18 }),
            { t: 'path', pts: Array.from({ length: 71 }, (_, i) => { const x = 155 + i * 5; return [gx(x), gy(time(x))]; }), col: 'gold', w: 3, at: 2 }, { t: 'mover', x: `620+(${XC}-100)/420*290`, y: `440-(${TIMEX}-560)/140*250`, r: 7, col: 'gold2', at: 2, until: 4 },
            dash(A[0], A[1], B[0], B[1], 'rose', 3, { w: 2.6 }), T(322, 410, 'straight', 'rose', 3, { al: 'r', px: 18 }), { t: 'circle', x: gx(straight), y: gy(time(straight)), r: 7, fill: 'rose', col: 'rose', at: 3 },
            ...ray([A, [best, YS], B], 4, { w: 4 }), { t: 'circle', x: gx(best), y: gy(time(best)), r: 7, fill: 'lime', col: 'lime', at: 4 }, T(gx(best), gy(time(best)) + 28, 'quickest', 'lime', 4, { al: 'c', px: 18 }), T(466, 385, 'quickest', 'lime', 4, { px: 18 }) ] },
        { k: 'tip', oly: true, h: 'Two results to keep ready', pAt: 0,
          p: 'Prism at least deviation, apex $A$: the ray crosses symmetrically, so $n = \\dfrac{\\sin\\frac12(A+\\delta_m)}{\\sin\\frac12A}$. Glass ball, radius $R$: $f = \\dfrac{nR}{2(n-1)}$ from the centre.',
          n: "Two results for your pocket. A prism bends light least when the ray goes through symmetrically, and that gives the best way to measure n. And a glass ball is just two curved surfaces, one after the other. Its focus is n R over two n minus two, from the centre." },
        { k: 'tip', h: 'Marks people leave behind', p: 'Ray diagrams: two construction rays, with arrows, and dashed lines for virtual ones. Calculations: write "real is positive" first, and end with "real" or "virtual".',
          n: "In the exam, draw two rays, with arrows on them, and dash anything that isn't real light. Say real is positive before you start, and real or virtual when you finish." },
        { k: 'xq', ctx: 'A biconvex glass lens, $n = 1.50$, has two faces of equal radius $R$. An object $30\\,\\text{cm}$ from it gives a sharp image on a screen $60\\,\\text{cm}$ from it on the other side.',
          ctxn: 'A glass lens of index one point five has two bulging faces with the same radius. An object thirty centimetres from it gives a sharp image, on a screen sixty centimetres away on the other side.',
          parts: [
            { q: 'Find the focal length of the lens.', m: 2, a: ['M1 $\\dfrac1f = \\dfrac1{30} + \\dfrac1{60}$, both positive: a screen needs a real image', 'A1 $f = 20\\,\\text{cm}$'], an: 'An image on a screen is real, so both distances are positive. That gives twenty centimetres.' },
            { q: 'Find $R$.', qn: 'Find the radius of its faces.', m: 2, a: ['M1 $\\dfrac1{20} = (1.50-1)\\left(\\dfrac1R + \\dfrac1R\\right) = \\dfrac1R$', 'A1 $R = 20\\,\\text{cm}$'], an: 'Half, times two over R, is one over R. So R is twenty centimetres as well.' },
            { q: 'The object is moved to $15\\,\\text{cm}$ from the lens. Describe the image fully.', qn: 'The object is moved to fifteen centimetres from the lens. Describe the image fully.', m: 3, a: ['M1 $\\dfrac1v = \\dfrac1{20} - \\dfrac1{15} = -\\dfrac1{60}$', 'A1 $v = -60\\,\\text{cm}$: virtual, on the same side as the object', 'A1 Upright, $m = 60/15 = 4.0$'], w: '"Fully" wants the position, real or virtual, upright or inverted, and the size.', an: 'Now v is minus sixty. So the image is virtual, on the same side as the object, upright, and four times as big. The word fully wants all of that.' } ] },
        { k: 'sum', p: ['An image is where rays meet (real), or seem to come from (virtual)', '$\\dfrac1u + \\dfrac1v = \\dfrac1f$, real is positive; mirror $f = r/2$', 'Light slows in glass: $n_1\\sin\\theta_1 = n_2\\sin\\theta_2$, depth looks like $d/n$', 'Past $\\sin c = n_2/n_1$, from the denser side, it all reflects', 'Lens: $\\left(\\dfrac{n}{n_m}-1\\right)$ times the curves; telescope $M = f_o/f_e$'],
          n: "So back to the mug. The water slowed the light, the light bent over the rim, and your eye traced it straight back to a coin that wasn't there. Every image today was that same trick. Find where the rays meet, or seem to, keep your signs, and say which it is. Then go and pour some water in a mug." },
      ] },
    ],
  });
})();
