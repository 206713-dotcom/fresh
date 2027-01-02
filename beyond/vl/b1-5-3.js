// BPhO Round 1, 5.3 Rays, lenses and fibres. Video lesson script (format: beyond/FORMAT.md section 7).
// Colours: light gold, water blue, glass pale green, images and turned rays rose, results lime.
(function () {
  const PI = Math.PI, R = PI / 180, loop = T => `(t-${T}*floor(t/${T}))`, mn = (a, b) => `((${a}+${b}-abs(${a}-${b}))/2)`, c01 = z => `((abs(${z})-abs(${z}-1)+1)/2)`;
  const BLUE = a => `rgba(120,180,240,${a})`, GLASS = a => `rgba(170,225,190,${a})`, NONE = 'rgba(0,0,0,0)';
  // something that runs along straight pieces, each at its own speed, on a clock u
  const run = (pts, sp, u) => { let T = 0, x = `${pts[0][0]}`, y = `${pts[0][1]}`; pts.slice(1).forEach((p, i) => { const q = pts[i], dx = p[0] - q[0], dy = p[1] - q[1], d = Math.hypot(dx, dy) / sp[i], z = c01(`((${u}-${T.toFixed(3)})/${d.toFixed(4)})`); x += `+(${dx.toFixed(2)})*${z}`; y += `+(${dy.toFixed(2)})*${z}`; T += d; }); return { x, y }; };
  const ring = (cx, cy, r, a, b, n = 60) => Array.from({ length: n + 1 }, (_, i) => { const q = (a + (b - a) * i / n) * R; return [cx + r * Math.cos(q), cy - r * Math.sin(q)]; });
  // the same ray through air, water, glass, air: 50 degrees from the normal in air
  const S0 = Math.sin(50 * R), LAY = [[110, 200, 1], [200, 300, 1.33], [300, 400, 1.5], [400, 500, 1]], ray = [[150, 110]]; LAY.forEach(([a, b, n]) => { const p = ray[ray.length - 1]; ray.push([p[0] + (b - a) * Math.tan(Math.asin(S0 / n)), b]); });
  // a mirage: level at (430, 420), your eye at (830, 250)
  const MIR = Array.from({ length: 61 }, (_, i) => { const x = 60 + 770 * i / 60; return [x, 418 - 168 * ((x - 430) / 400) ** 2]; });
  // a tank that fills, 16 px a second up to 230 px
  const LV = mn('16*t', '230');
  // a turning mirror: 0.16 sin(0.8 t) radians about 45 degrees
  const AL = '0.16*sin(0.8*t)', M1 = { x: 330, y: 400 };
  // a 60 degree prism of n = 1.5, turned to and fro: the apex at (270, 130), light in at 170 px below it
  const TH = '((53+14*sin(0.6*t))*pi/180)', R1 = `asin(sin${TH}/1.5)`, TH2 = `asin(1.5*sin(pi/3-${R1}))`, K = 170, T3 = Math.tan(30 * R), PX = 270 - T3 * K, PY = 130 + K, EL = `(${R1}-pi/6)`, DD = `(${(2 * T3 * K).toFixed(3)}/(cos${EL}+${T3.toFixed(5)}*sin${EL}))`, QX = `(${PX.toFixed(2)}+${DD}*cos${EL})`, QY = `(${PY}-${DD}*sin${EL})`;
  // a lens as a stack of slices
  const lens = (x, y, h, w) => { const P = []; for (let i = -20; i <= 20; i++) P.push([x + w * (1 - (i / 20) ** 2), y + h * i / 20]); for (let i = 20; i >= -20; i--) P.push([x - w * (1 - (i / 20) ** 2), y + h * i / 20]); return P; };
  // a lens (f = 170 px) that moves between a lamp at 80 and a screen at 880
  const UU = '(400+175*sin(0.45*t))', VV = `(${UU}*170/(${UU}-170))`, IX = `(80+${UU}+${VV})`, IH = `(60*${VV}/${UU})`;
  // a telescope (400 px and 80 px) and a star that wanders: slope a
  const AA = '(0.045*sin(0.7*t))', FY = `(300+400*${AA})`;
  // a race in a fibre: one ray straight, one at 30 degrees
  const FU = loop(9.5), ZX = mn(`104*${FU}`, '800'), zig = []; for (let i = 0; i <= 200; i++) { const x = 4 * i; zig.push([80 + x, 290 + 70 * 2 / PI * Math.asin(Math.sin(2 * PI * x / 485))]); }
  // equal times through a lens: 110 px/s in air, n = 1.5
  const HT = loop(9), TH_ = h => 57 * (1 - (h / 150) ** 2), fer = [0, 75, 150, -75, -150].map(h => [[100, 310], [480 - TH_(h), 310 - h], [480 + TH_(h), 310 - h], [860, 310]]);

  BVL.add('b1-5-3', {
    title: 'Rays, lenses and fibres',
    intro: 'The Sun that has already set, water on a dry road, a mirror that caught light in the act, and why a glass fibre can only blink so fast. One rule for layers and one picture of a lens do nearly all of it.',
    chapters: [
      { t: 'The Sun that has already set', sub: 'You have seen this, and been fooled', s: [
        { k: 'draw', h: 'Where is the Sun?',
          n: "Watch the Sun go down over the sea. There. Its lower edge is just touching the water. So where is the Sun really? It's down here, below the horizon, all of it. The air bends its light round the edge of the Earth, by a little more than the Sun's own width. The sunset you're watching is already over.",
          items: [
            { t: 'path', pts: ring(200, 1500, 1100, 102, 44), col: 'ink', w: 4, at: 0 }, { t: 'path', pts: ring(200, 1500, 1260, 100, 44), col: 'blue', w: 1.6, dash: [6, 8], at: 0 }, { t: 'text', x: 330, y: 226, s: 'air', col: 'blue', at: 0 }, { t: 'text', x: 320, y: 440, s: 'Earth', col: 'dim', at: 0 }, { t: 'person', x: 180, y: 363, s: .6, col: 'gold', at: 0 },
            { t: 'line', x1: 200, y1: 355, x2: 930, y2: 355, col: 'dim', w: 1.6, dash: [7, 7], at: 0 }, { t: 'text', x: 330, y: 330, s: 'towards the horizon', col: 'dim', px: 17, at: 0 },
            { t: 'circle', x: 850, y: mn('200+18*t', '325'), r: 30, col: 'gold', fill: 'gold', at: 0, dur: .2 }, { t: 'text', x: 806, y: 306, s: 'seen', al: 'r', col: 'gold', at: 2 },
            { t: 'circle', x: 850, y: 389, r: 30, col: 'rose', fill: 'rgba(240,130,130,.3)', at: 4 }, { t: 'text', x: 806, y: 424, s: 'really', al: 'r', col: 'rose', at: 4 },
            { t: 'path', pts: Array.from({ length: 41 }, (_, i) => { const q = i / 40; return [(1 - q) ** 2 * 820 + 2 * q * (1 - q) * 540 + q * q * 205, (1 - q) ** 2 * 389 + 2 * q * (1 - q) * 355 + q * q * 355]; }), col: 'rose', w: 3, at: 5, dur: 3 } ] },
        { k: 'pts', h: 'By the end you can',
          p: ['Send a ray through any number of layers in one line', 'Explain mirages, and the coin that seems to rise', 'Find the least deviation of a prism', 'See a lens as a stack of prisms', 'Say how fast a fibre can blink'],
          n: "To see why, we need what light does in layers. Luckily, it's one short rule." } ] },

      { t: 'One ticket for all the layers', sub: 'Why the ones in the middle never matter', s: [
        { k: 'draw', h: 'Air, water, glass, air',
          n: "Here's a ray coming in at fifty degrees from the normal. In water it bends towards the normal. In glass, more. Then it comes out into air. At fifty degrees again. At each surface, n sine theta stays the same. And the layers are parallel, so the angle out of one is the angle into the next. That product is the ray's ticket for the whole trip.",
          items: [
            { t: 'path', pts: [[60, 200], [620, 200], [620, 300], [60, 300]], col: NONE, fill: BLUE(.24), close: true, at: 0, dur: .3 }, { t: 'path', pts: [[60, 300], [620, 300], [620, 400], [60, 400]], col: NONE, fill: GLASS(.3), close: true, at: 0, dur: .3 },
            ...[200, 300, 400].map(y => ({ t: 'line', x1: 60, y1: y, x2: 620, y2: y, col: 'ink', w: 2, at: 0 })), { t: 'text', x: 76, y: 250, s: 'water 1.33', col: 'blue', at: 1 }, { t: 'text', x: 76, y: 350, s: 'glass 1.5', col: 'lime', at: 2 }, { t: 'text', x: 76, y: 450, s: 'air', at: 3 },
            ...[0, 1, 2, 3].map(i => ({ t: 'path', pts: [ray[i], ray[i + 1]], col: 'gold', w: 4, at: i })), { t: 'flow', pts: ray, speed: 110, n: 6, col: 'gold2', r: 5, at: 4 },
            { t: 'line', x1: ray[1][0], y1: 125, x2: ray[1][0], y2: 285, col: 'dim', w: 1.6, dash: [5, 6], at: 0 }, { t: 'text', x: ray[1][0] - 12, y: 128, s: '$50^\\circ$', al: 'r', col: 'rose', at: 0 }, { t: 'line', x1: ray[3][0], y1: 330, x2: ray[3][0], y2: 490, col: 'dim', w: 1.6, dash: [5, 6], at: 3 }, { t: 'text', x: ray[3][0] + 12, y: 484, s: '$50^\\circ$', col: 'rose', at: 5 },
            { t: 'text', x: 660, y: 230, s: '$n\\sin\\theta$ is the same', col: 'lime', px: 23, at: 6 }, { t: 'text', x: 660, y: 264, s: 'in every layer', col: 'lime', px: 23, at: 6 }, { t: 'text', x: 660, y: 330, s: '$1\\times\\sin50^\\circ = 0.766$', at: 7 } ] },
        { k: 'q', q: 'A lamp in a pool sends a ray up at $55^\\circ$ to the vertical. It cannot get out. The water has $n = 1.33$. You pour oil on it, with $n = 1.47$. What happens to the ray now?',
          qn: 'A lamp in a pool sends a ray up at fifty five degrees to the vertical. It is totally reflected, so it cannot get out. You pour a layer of oil on the water. What happens to the ray now?',
          o: ['it gets out, close to the surface', 'it turns back at the top of the oil', 'it turns back at the bottom of the oil', 'it gets out at $55^\\circ$'], c: 1, a: 'It turns back at the top of the oil',
          fig: [{ t: 'path', pts: [[580, 320], [930, 320], [930, 480], [580, 480]], col: NONE, fill: BLUE(.26), close: true }, { t: 'path', pts: [[580, 220], [930, 220], [930, 320], [580, 320]], col: NONE, fill: 'rgba(229,180,90,.28)', close: true }, { t: 'line', x1: 580, y1: 220, x2: 930, y2: 220, col: 'ink', w: 2 }, { t: 'line', x1: 580, y1: 320, x2: 930, y2: 320, col: 'ink', w: 2 }, { t: 'arrow', x1: 610, y1: 440, x2: 781, y2: 320, col: 'gold', w: 4 }, { t: 'text', x: 800, y: 290, s: '?', col: 'rose', px: 28 }, { t: 'text', x: 596, y: 270, s: 'oil' }, { t: 'text', x: 596, y: 348, s: 'water' }, { t: 'text', x: 596, y: 195, s: 'air' }],
          w: ['The ticket: $1.33\\sin55^\\circ = 1.09$', 'In oil, $\\sin\\theta = 1.09/1.47 = 0.74$: fine', 'In air, $\\sin\\theta = 1.09$: impossible'],
          an: 'It gets into the oil, and turns back at the top of it. Its ticket is one point nought nine. Oil can take that. Air would need a sine bigger than one.' },
        { k: 'draw', h: 'Water on a dry road',
          n: "Now make the layers as thin as you like. On a hot road, the lowest air is the hottest and the thinnest, so n gets smaller on the way down. A ray that comes down at a low angle bends a little in every layer. In the end it runs level. Then it bends back up, and into your eye. Your brain believes in straight lines. So you see a piece of sky on the road, and call it water.",
          items: [
            ...[0, 1, 2, 3, 4, 5].map(i => ({ t: 'path', pts: [[40, 250 + 32 * i], [920, 250 + 32 * i], [920, 282 + 32 * i], [40, 282 + 32 * i]], col: NONE, fill: `rgba(240,130,90,${(.05 + .05 * i).toFixed(2)})`, close: true, at: 1, dur: .3 })), { t: 'line', x1: 40, y1: 442, x2: 920, y2: 442, col: 'ink', w: 5, at: 0 },
            { t: 'text', x: 56, y: 424, s: 'hot, small $n$', col: 'rose', at: 1 }, { t: 'text', x: 400, y: 200, s: 'cooler, larger $n$', col: 'blue', al: 'c', at: 1 },
            { t: 'path', pts: MIR.slice(0, 31), col: 'gold', w: 4, at: 2, dur: 3 }, { t: 'path', pts: MIR.slice(30), col: 'gold', w: 4, at: 4, dur: 2 }, { t: 'flow', pts: MIR, speed: 150, n: 9, col: 'gold2', r: 5, at: 5 }, { t: 'text', x: 445, y: 392, s: 'level', al: 'c', col: 'gold', at: 3 },
            { t: 'person', x: 858, y: 266, s: 1, col: 'blue', at: 0 }, { t: 'line', x1: 830, y1: 250, x2: 550, y2: 488, col: 'rose', w: 2.4, dash: [8, 7], at: 6 }, { t: 'text', x: 535, y: 490, s: 'sky seen here', al: 'r', col: 'rose', at: 6 } ] },
        { k: 'calc', h: 'How near can the water be?', q: 'Your eyes are $1.6\\,\\text{m}$ above a road. There $n_1 = 1.00027$. Right above the hot road $n_2 = 1.00025$. How near can the mirage be?',
          qn: 'Your eyes are one point six metres above a hot road. Up there, n is one point nought nought nought two seven. Right above the road, the last digit is a five. How near can the mirage be?',
          fig: [{ t: 'line', x1: 575, y1: 400, x2: 930, y2: 400, col: 'ink', w: 4 }, { t: 'person', x: 890, y: 338, col: 'blue' }, { t: 'line', x1: 862, y1: 324, x2: 600, y2: 400, col: 'gold', w: 4 }, { t: 'brace', x1: 600, y1: 430, x2: 862, y2: 430 }, { t: 'text', x: 730, y: 456, s: 'how near?', al: 'c' }, { t: 'text', x: 690, y: 386, s: '$\\varphi$', col: 'rose', px: 24, step: 0 }, { t: 'text', x: 610, y: 340, s: 'level here', col: 'dim', step: 0 }],
          steps: [
            { s: 'Level at the road: $n_1\\cos\\varphi = n_2$', why: '$\\theta = 90^\\circ-\\varphi$ up here, $90^\\circ$ down there', n: 'Call the angle with the road phi. At the turning point the ray is level, so its ticket is n two. Up here, the ticket is n one cos phi.' },
            { s: '$\\cos\\varphi\\approx1-\\tfrac12\\varphi^2$, so $\\varphi^2 = 2(n_1-n_2)$', why: 'a very small angle, and $n_1\\approx1$', n: 'The angle is tiny, so cos phi is one minus a half phi squared. That makes phi squared twice the difference in n.' },
            { s: '$\\varphi = \\sqrt{4.0\\times10^{-5}} = 6.3\\times10^{-3}\\,\\text{rad}$', why: 'about a third of a degree', n: 'Phi is six point three thousandths of a radian. About a third of a degree.' },
            { s: 'Distance: $\\dfrac{1.6}{0.0063} = 250\\,\\text{m}$', why: 'nearer means steeper', n: "So the nearest water is about two hundred and fifty metres off. Drive towards it, and it backs away." } ] } ] },

      { t: 'Coins and mirrors', sub: 'Divide by n, and count by two', s: [
        { k: 'draw', h: 'The coin that rises',
          n: "Put a coin in an empty tank, and look straight down. Now let water in. The coin stays where it is, but what you see of it comes up. Rays from the coin bend away from the normal at the surface. So they seem to come from higher up, at the depth over n. With several liquids, do each one, and add.",
          items: [
            { t: 'path', pts: [[160, 190], [160, 462], [460, 462], [460, 190]], col: 'ink', w: 5, at: 0 }, { t: 'line', x1: 275, y1: 454, x2: 345, y2: 454, col: 'gold', w: 10, at: 0 },
            ...Array.from({ length: 36 }, (_, i) => ({ t: 'line', x1: 167 + 8.17 * i, x2: 167 + 8.17 * i, y1: 458, y2: `458-${LV}`, col: BLUE(.3), w: 8.2, at: 1, dur: .2 })),
            { t: 'line', x1: 275, x2: 345, y1: `454-0.248*${LV}`, y2: `454-0.248*${LV}`, col: 'rose', w: 7, at: 1, dur: .2 }, { t: 'text', x: 485, y: 398, s: 'seen here', col: 'rose', at: 2 }, { t: 'text', x: 485, y: 454, s: 'coin', col: 'gold', at: 0 },
            { t: 'path', pts: [[310, 450], [341, 228], [362, 118]], col: 'gold', w: 3.4, at: 3 }, { t: 'path', pts: [[310, 450], [279, 228], [258, 118]], col: 'gold', w: 3.4, at: 3 }, { t: 'line', x1: 341, y1: 228, x2: 310, y2: 397, col: 'rose', w: 2, dash: [6, 6], at: 4 }, { t: 'line', x1: 279, y1: 228, x2: 310, y2: 397, col: 'rose', w: 2, dash: [6, 6], at: 4 },
            { t: 'text', x: 620, y: 205, s: 'seen at $\\dfrac dn$', col: 'lime', px: 24, at: 4 }, { t: 'text', x: 620, y: 335, s: 'layers: $\\dfrac{d_1}{n_1}+\\dfrac{d_2}{n_2}$', col: 'lime', px: 24, at: 5 } ] },
        { k: 'draw', h: 'The beam turns twice as far',
          n: "Mirrors count by two. Turn this one a little, and watch the beam. The ray comes in at a new angle, and goes out at a new angle, and both changed by the same amount. So the beam turns twice as far as the mirror. In eighteen sixty two, Foucault sent light from a spinning mirror to a fixed one and back. By then the mirror had turned a tiny bit. The spot had moved, and that gave him the speed of light.",
          items: [
            { t: 'line', x1: 60, y1: 400, x2: 330, y2: 400, col: 'gold', w: 4, at: 0 }, { t: 'flow', pts: [[60, 400], [330, 400]], speed: 120, n: 5, col: 'gold2', r: 4.5, at: 0 }, { t: 'line', x1: 110, y1: 140, x2: 620, y2: 140, col: 'dim', w: 5, at: 0 }, { t: 'line', x1: 330, y1: 400, x2: 330, y2: 145, col: 'dim', w: 1.6, dash: [6, 7], at: 1 },
            { t: 'line', x1: `330-85*cos(pi/4+${AL})`, y1: `400+85*sin(pi/4+${AL})`, x2: `330+85*cos(pi/4+${AL})`, y2: `400-85*sin(pi/4+${AL})`, col: 'blue', w: 8, at: 1, dur: .2 }, { t: 'line', x1: 330, y1: 400, x2: `330-258*tan(2*${AL})`, y2: 142, col: 'gold', w: 4, at: 1, dur: .2 }, { t: 'circle', x: `330-258*tan(2*${AL})`, y: 140, r: 9, col: 'rose', fill: 'rose', at: 1, dur: .2 },
            { t: 'text', x: 420, y: 430, s: 'mirror turns $\\alpha$', col: 'blue', at: 1 }, { t: 'text', x: 480, y: 220, s: 'beam turns $2\\alpha$', col: 'gold', px: 23, at: 3 }, { t: 'text', x: 680, y: 330, s: '$\\alpha = 2\\pi f\\times\\dfrac{2L}{c}$', px: 23, at: 5 }, { t: 'text', x: 680, y: 395, s: 'spot: $2\\alpha\\times$ distance', col: 'rose', at: 6 } ] },
        { k: 'q', q: 'A beam from a small mirror hits a scale $2.0\\,\\text{m}$ away. The mirror turns by $0.10\\,\\text{rad}$. About how far does the spot move?',
          qn: 'A light beam goes from a tiny mirror to a scale two metres away, and hits it at right angles. The mirror turns by nought point one radians. About how far does the spot move?',
          o: ['$0.10\\,\\text{m}$', '$0.20\\,\\text{m}$', '$0.80\\,\\text{m}$', '$0.40\\,\\text{m}$'], c: 3, a: '$2(0.10)(2.0) = 0.40\\,\\text{m}$',
          fig: [{ t: 'line', x1: 640, y1: 130, x2: 890, y2: 130, col: 'dim', w: 5 }, { t: 'line', x1: 722, y1: 448, x2: 778, y2: 392, col: 'blue', w: 7 }, { t: 'line', x1: 600, y1: 420, x2: 750, y2: 420, col: 'gold', w: 3.4 }, { t: 'line', x1: 750, y1: 420, x2: 750, y2: 134, col: 'gold', w: 3.4 }, { t: 'line', x1: 750, y1: 420, x2: 692, y2: 134, col: 'rose', w: 2.4, dash: [7, 6] }, { t: 'text', x: 768, y: 280, s: '$2.0\\,\\text{m}$' }, { t: 'text', x: 720, y: 108, s: '?', al: 'c', col: 'rose', px: 24 }],
          w: ['The beam turns by $2\\times0.10 = 0.20\\,\\text{rad}$', 'Arc $\\approx$ angle $\\times$ distance $= 0.20\\times2.0$', '$0.20\\,\\text{m}$ forgets the factor of 2'],
          an: 'Nought point four metres. The beam turns by nought point two radians, and that times two metres is nought point four. Nought point two forgets the double.' } ] },

      { t: 'Prisms', sub: 'The turn that stops, and goes back', s: [
        { k: 'draw', h: 'Turn the prism slowly',
          n: "We change the angle at which light comes in. Watch the turn of the ray, on the graph. It falls, it stops, and it rises again. There's one least deviation. And at that moment the ray goes through symmetrically. Why? Light can run any path backwards. If the best way were lopsided, its mirror image would be just as good. But there's only one.",
          items: [
            { t: 'path', pts: [[270, 130], [270 - T3 * 300, 430], [270 + T3 * 300, 430]], col: 'ink', fill: GLASS(.2), close: true, w: 3, at: 0 },
            { t: 'line', x1: `${PX.toFixed(2)}-150*cos(${TH}-pi/6)`, y1: `${PY}+150*sin(${TH}-pi/6)`, x2: PX, y2: PY, col: 'gold', w: 4, at: 0.5, dur: .2 }, { t: 'line', x1: PX, y1: PY, x2: QX, y2: QY, col: 'gold', w: 4, at: 0.5, dur: .2 }, { t: 'line', x1: QX, y1: QY, x2: `${QX}+150*cos(${TH2}-pi/6)`, y2: `${QY}+150*sin(${TH2}-pi/6)`, col: 'gold', w: 4, at: 0.5, dur: .2 },
            { t: 'text', x: 270, y: 180, s: '$A$', al: 'c', px: 22, at: 0 }, { t: 'text', x: 78, y: 260, s: '$\\theta_1$', al: 'c', px: 22, col: 'gold', at: 0.5 }, { t: 'text', x: 462, y: 260, s: '$\\theta_2$', al: 'c', px: 22, col: 'gold', at: 0.5 },
            { t: 'graph', x: 610, y: 190, w: 290, h: 220, xr: [35, 72], yr: [34, 48], fns: [{ f: 'x+180/pi*asin(1.5*sin(pi/3-asin(sin(x*pi/180)/1.5)))-60', col: 'blue' }], xt: [[40, '40'], [50, '50'], [60, '60'], [70, '70']], yt: [[37.2, '37'], [42, '42'], [47, '47']], trace: { f: 0, x: '53+14*sin(0.6*t)' }, guides: [{ y: 37.2, x1: 48.6 }], at: 0.5 },
            { t: 'text', x: 626, y: 166, s: 'turn $D$ / degrees', px: 18, col: 'dim', at: 1 }, { t: 'text', x: 915, y: 450, s: '$\\theta_1$ / degrees', al: 'r', px: 18, col: 'dim', at: 1 }, { t: 'text', x: 745, y: 496, s: 'least turn: $\\theta_1 = \\theta_2$', al: 'c', col: 'lime', at: 4 } ] },
        { k: 'eq', h: 'At the least deviation',
          lines: ['r_1 + r_2 = A \\;\\Rightarrow\\; r = \\tfrac12A', 'D = 2\\theta - A \\;\\Rightarrow\\; \\theta = \\tfrac12(A+D)', 'n = \\frac{\\sin\\frac12(A+D)}{\\sin\\frac12A}'], box: 2, at: [0, 2, 3], note: 'A thin prism: every sine is its angle, so $D = (n-1)A$.',
          n: "Inside, the two angles always add up to A. So by symmetry, each is half of A. Outside, the ray turns by two theta minus A. Put both into Snell's law, and you have n. And for a thin prism all the sines are just angles. Then D is n minus one, times A, whichever way the ray comes in." },
        { k: 'q', q: 'A thin wedge of glass ($n = 1.5$) has an apex angle of $6.0^\\circ$. By how much does it turn a ray that meets it nearly head on?',
          qn: 'A thin wedge of glass, with n equal to one point five, has an apex angle of six degrees. By how much does it turn a ray that meets it nearly head on?',
          o: ['$3.0^\\circ$', '$4.0^\\circ$', '$9.0^\\circ$', '$6.0^\\circ$'], c: 0, a: '$(1.5-1)\\times6.0^\\circ = 3.0^\\circ$',
          fig: [{ t: 'path', pts: [[740, 170], [718, 400], [762, 400]], col: 'ink', fill: GLASS(.28), close: true, w: 3 }, { t: 'line', x1: 590, y1: 300, x2: 729, y2: 300, col: 'gold', w: 4 }, { t: 'arrow', x1: 750, y1: 301, x2: 910, y2: 320, col: 'gold', w: 4 }, { t: 'line', x1: 750, y1: 300, x2: 915, y2: 300, col: 'dim', w: 1.6, dash: [6, 6] }, { t: 'text', x: 740, y: 145, s: '$6.0^\\circ$', al: 'c' }],
          w: ['Thin prism: $D = (n-1)A$', '$9.0^\\circ$ is $nA$: that is the angle with the second normal', '$4.0^\\circ$ divides by $n$'],
          an: 'Three degrees. N minus one is a half, and half of six is three.' } ] },

      { t: 'A lens is a stack of prisms', sub: 'Every ray gets turned by h over f', s: [
        { k: 'draw', h: 'The higher, the harder it turns',
          n: "Slice up a lens, and each slice is a thin prism. Near the middle the faces are almost parallel, so the turn is small. Further out the wedge is steeper, and the turn is larger, in step with the height. So at height h, every ray is turned by h over f. Now take one point, and send out a whole fan of rays. The high ones have further to come back, and they're turned more. And they all meet.",
          items: [
            { t: 'line', x1: 40, y1: 310, x2: 920, y2: 310, col: 'dim', w: 1.4, dash: [8, 8], at: 0 }, { t: 'path', pts: lens(420, 310, 180, 34), col: 'ink', fill: GLASS(.2), close: true, w: 3, at: 0 }, ...[-144, -108, -72, -36, 0, 36, 72, 108, 144].map(h => { const w = 34 * (1 - (h / 180) ** 2); return { t: 'line', x1: 420 - w, y1: 310 + h, x2: 420 + w, y2: 310 + h, col: 'ink', w: 1.4, at: 0.5 }; }),
            { t: 'brace', x1: 480, y1: 310, x2: 480, y2: 166, at: 3, until: 5 }, { t: 'text', x: 495, y: 236, s: '$h$', px: 24, at: 3, until: 5 }, { t: 'text', x: 560, y: 150, s: 'turn $= \\dfrac hf$', col: 'lime', px: 24, at: 3 },
            { t: 'circle', x: 100, y: 310, r: 7, col: 'gold', fill: 'gold', at: 4 }, ...[-144, -90, -40, 40, 90, 144].flatMap(h => [{ t: 'path', pts: [[100, 310], [420, 310 + h]], col: 'gold', w: 2.4, at: 4 }, { t: 'path', pts: [[420, 310 + h], [820, 310]], col: 'rose', w: 2.4, at: 5 }]), { t: 'circle', x: 820, y: 310, r: 7, col: 'rose', fill: 'rose', at: 6 }, ...[-144, -40, 90].map(h => ({ t: 'flow', pts: [[100, 310], [420, 310 + h], [820, 310]], speed: 120, n: 5, col: 'gold2', r: 4, at: 6 })) ] },
        { k: 'eq', h: 'The lens formula in three lines',
          lines: ['\\delta = \\alpha + \\beta', '\\frac hf = \\frac hu + \\frac hv', '\\frac1f = \\frac1u + \\frac1v'], box: 2, at: [0, 1, 2], note: 'In contact the turns add: $\\frac1f = \\frac1{f_1}+\\frac1{f_2}$. Real is positive, virtual is negative.',
          n: "The turn is the angle going up plus the angle coming down. For small angles those are h over u and h over v. And h cancels. The height doesn't matter, so every ray goes to the same place. That's what an image is. Put two lenses together and the turns add up, so one over f does too." },
        { k: 'draw', h: 'Two places where it is sharp',
          n: "A lamp on the left, a screen on the right, and a lens that we slide between them. The red arrow is where the image forms. Most of the time it misses the screen. But there are two places where it lands on it. In one the image is large, and in the other it's small. Light can run backwards, so the second place is just the first one with u and v swapped.",
          items: [
            { t: 'line', x1: 40, y1: 290, x2: 920, y2: 290, col: 'dim', w: 1.4, dash: [8, 8], at: 0 }, { t: 'arrow', x1: 80, y1: 290, x2: 80, y2: 230, col: 'gold', w: 5, at: 0 }, { t: 'line', x1: 880, y1: 120, x2: 880, y2: 470, col: 'ink', w: 6, at: 0 }, { t: 'text', x: 80, y: 205, s: 'lamp', al: 'c', col: 'gold', at: 0 }, { t: 'text', x: 866, y: 128, s: 'screen', al: 'r', at: 0 },
            { t: 'line', x1: `80+${UU}`, x2: `80+${UU}`, y1: 180, y2: 400, col: 'lime', w: 9, at: 0, dur: .2 }, { t: 'line', x1: 80, y1: 230, x2: IX, y2: `290+${IH}`, col: 'dim', w: 1.6, at: 0, dur: .2 }, { t: 'line', x1: 80, y1: 230, x2: `80+${UU}`, y2: 230, col: 'dim', w: 1.6, at: 0, dur: .2 }, { t: 'line', x1: `80+${UU}`, y1: 230, x2: IX, y2: `290+${IH}`, col: 'dim', w: 1.6, at: 0, dur: .2 },
            { t: 'line', x1: IX, x2: IX, y1: 290, y2: `290+${IH}`, col: 'rose', w: 7, at: 0, dur: .2 },
            { t: 'text', x: 60, y: 480, s: 'large: $u$ short, $v$ long', col: 'rose', at: 4 }, { t: 'text', x: 400, y: 480, s: 'small: $u$ long, $v$ short', col: 'rose', at: 4.5 } ] },
        { k: 'calc', h: 'Measure f with two sharp images', q: 'A lamp and a screen are $1.20\\,\\text{m}$ apart. A lens gives a sharp image in two places, $0.60\\,\\text{m}$ apart. Find its focal length.',
          qn: 'A lamp and a screen are one point two metres apart. A lens gives a sharp image in two places, nought point six metres apart. Find its focal length.',
          fig: [{ t: 'line', x1: 580, y1: 250, x2: 920, y2: 250, col: 'dim', w: 1.6 }, { t: 'arrow', x1: 585, y1: 250, x2: 585, y2: 205, col: 'gold', w: 4 }, { t: 'line', x1: 915, y1: 170, x2: 915, y2: 330, col: 'ink', w: 5 }, { t: 'path', pts: lens(667, 250, 70, 11), col: 'lime', close: true, w: 2.6 }, { t: 'path', pts: lens(833, 250, 70, 11), col: 'lime', close: true, w: 2, dash: [5, 5] }, { t: 'brace', x1: 667, y1: 150, x2: 833, y2: 150 }, { t: 'text', x: 750, y: 126, s: '$0.60$', al: 'c' }, { t: 'brace', x1: 585, y1: 400, x2: 915, y2: 400 }, { t: 'text', x: 750, y: 424, s: '$1.20\\,\\text{m}$', al: 'c' }, { t: 'brace', x1: 585, y1: 350, x2: 667, y2: 350, step: 1 }, { t: 'text', x: 626, y: 372, s: '$u$', al: 'c', step: 1 }, { t: 'brace', x1: 667, y1: 350, x2: 915, y2: 350, step: 1 }, { t: 'text', x: 790, y: 372, s: '$v$', al: 'c', step: 1 }],
          steps: [
            { s: '$u+v = 1.20$', why: 'lamp to screen', n: 'Wherever the lens stands, u plus v is one point two.' },
            { s: '$v-u = 0.60$', why: '$u$ and $v$ swap', n: 'In the second place, u and v have swapped. So the lens has moved by v minus u. That is nought point six.' },
            { s: '$v = 0.90$, $u = 0.30\\,\\text{m}$', why: 'add, and subtract', n: 'Add them and halve. V is nought point nine, and u is nought point three.' },
            { s: '$f = \\dfrac{uv}{u+v} = \\dfrac{0.27}{1.20} = 0.225\\,\\text{m}$', why: 'the lens formula turned over', n: 'So f is u v over u plus v. Twenty two and a half centimetres. And nobody had to find the middle of a thick lens.' } ] },
        { k: 'q', q: 'A lens makes an image. You cover the lower half of the lens with a card. Now the image is:',
          qn: 'A lens makes an image. You cover the lower half of the lens with a card. What happens to the image?',
          o: ['half gone', 'blurred', 'dimmer', 'smaller'], c: 2, a: 'It stays whole, but dimmer',
          fig: [{ t: 'path', pts: lens(740, 290, 130, 26), col: 'ink', fill: GLASS(.22), close: true, w: 3 }, { t: 'path', pts: [[700, 296], [780, 296], [780, 440], [700, 440]], col: 'ink', fill: '#5d4a2c', close: true, w: 3 }, { t: 'text', x: 740, y: 368, s: 'card', al: 'c' }],
          w: ['Every point of the object lights the whole lens', 'So each half of the lens makes a complete image', 'Half of the light: half as bright'],
          an: 'It stays whole, and it gets dimmer. Every point of the object sends light to all of the lens, so the upper half alone makes a complete picture.' } ] },

      { t: 'Telescopes and threads of glass', sub: 'Two lenses, and a race', s: [
        { k: 'draw', h: 'Small angle in, large angle out',
          n: "Two lenses now. The first lens makes a small image of a star here, in its focal plane. The second lens uses that image as its object. Watch the star wander. A small tilt on the left becomes a large tilt on the right, by f one over f two. The beam also gets narrower, so more starlight fits into your eye. That's why you see faint stars.",
          items: [
            { t: 'line', x1: 30, y1: 300, x2: 930, y2: 300, col: 'dim', w: 1.4, dash: [8, 8], at: 0 }, { t: 'path', pts: lens(170, 300, 120, 15), col: 'ink', fill: GLASS(.2), close: true, w: 3, at: 0 }, { t: 'path', pts: lens(650, 300, 62, 12), col: 'ink', fill: GLASS(.2), close: true, w: 3, at: 0 },
            ...[-90, 0, 90].flatMap(h => [{ t: 'line', x1: 30, y1: `300+${h}-140*${AA}`, x2: 170, y2: 300 + h, col: 'gold', w: 2.6, at: 1, dur: .2 }, { t: 'line', x1: 170, y1: 300 + h, x2: 570, y2: FY, col: 'gold', w: 2.6, at: 1, dur: .2 }, { t: 'line', x1: 570, y1: FY, x2: 650, y2: `${FY}+0.2*(${FY}-300-(${h}))`, col: 'gold', w: 2.6, at: 1, dur: .2 }, { t: 'line', x1: 650, y1: `${FY}+0.2*(${FY}-300-(${h}))`, x2: 925, y2: `${FY}+0.2*(${FY}-300-(${h}))-275*5*${AA}`, col: 'rose', w: 2.6, at: 1, dur: .2 }]),
            { t: 'circle', x: 570, y: FY, r: 7, col: 'lime', fill: 'lime', at: 1, dur: .2 }, { t: 'text', x: 560, y: 226, s: 'image', al: 'c', col: 'lime', at: 1 }, { t: 'brace', x1: 170, y1: 440, x2: 570, y2: 440, at: 1.5 }, { t: 'text', x: 370, y: 464, s: '$f_1$', al: 'c', px: 22, at: 1.5 }, { t: 'brace', x1: 570, y1: 440, x2: 650, y2: 440, at: 2 }, { t: 'text', x: 610, y: 464, s: '$f_2$', al: 'c', px: 22, at: 2 },
            { t: 'text', x: 780, y: 470, s: '$M = \\dfrac{f_1}{f_2}$', al: 'c', col: 'lime', px: 24, at: 4 } ] },
        { k: 'tip', warn: true, h: 'Light that is already closing in', wrong: 'The first image would be $10\\,\\text{cm}$ behind the second lens, so $u = +10$.', strikeAt: 2, p: 'The rays never get there. They are still converging when they meet the second lens. That is a virtual object: $u = -10\\,\\text{cm}$.',
          n: "Here's the sign that people lose. The first image would fall ten centimetres behind the second lens. So they write plus ten. No. The light hasn't got there yet, it's still closing in. That's a virtual object, and u is minus ten." },
        { k: 'draw', h: 'The long way down a fibre',
          n: "A glass fibre is a core, with a cladding of slightly lower n around it. Light at a small angle hits the wall almost along it, so it's totally reflected, again and again. Now race two rays, at the same speed in the same glass. But one goes straight, and one zigzags. The zigzag has further to go, so it comes in late. Send in one short flash, and a smeared one comes out.",
          items: [
            { t: 'path', pts: [[80, 220], [880, 220], [880, 360], [80, 360]], col: NONE, fill: GLASS(.22), close: true, at: 0 }, { t: 'line', x1: 80, y1: 220, x2: 880, y2: 220, col: 'ink', w: 3, at: 0 }, { t: 'line', x1: 80, y1: 360, x2: 880, y2: 360, col: 'ink', w: 3, at: 0 }, { t: 'text', x: 480, y: 190, s: 'cladding, $n_2$', al: 'c', col: 'dim', at: 0 }, { t: 'text', x: 480, y: 388, s: 'core, $n_1$, a little larger', al: 'c', col: 'lime', at: 0 },
            { t: 'path', pts: zig, col: 'rose', w: 1.8, at: 1, dur: 3 }, { t: 'line', x1: 80, y1: 290, x2: 880, y2: 290, col: 'gold', w: 1.8, at: 2 },
            { t: 'mover', x: `80+${mn(`120*${FU}`, '800')}`, y: 290, r: 11, col: 'gold', at: 2 }, { t: 'mover', x: `80+${ZX}`, y: `290+70*2/pi*asin(sin(2*pi*${ZX}/485))`, r: 11, col: 'rose', at: 2 },
            { t: 'text', x: 150, y: 436, s: 'one flash in', al: 'c', at: 5 }, { t: 'path', pts: [[146, 490], [146, 456], [154, 456], [154, 490]], col: NONE, fill: '#e5b45a', close: true, at: 5 }, { t: 'text', x: 800, y: 436, s: 'smeared out', al: 'c', at: 5.5 }, { t: 'path', pts: [[750, 490], [750, 474], [850, 474], [850, 490]], col: NONE, fill: 'rgba(240,170,110,.6)', close: true, at: 5.5 } ] },
        { k: 'calc', h: 'How fast can it blink?', q: 'A fibre $4.0\\,\\text{km}$ long has $n_1 = 1.50$ and $n_2 = 1.48$. How many separate flashes can it carry each second?',
          qn: 'A fibre four kilometres long has a core of one point five, and a cladding of one point four eight. How many separate flashes can it carry each second?',
          fig: [{ t: 'path', pts: [[580, 220], [930, 220], [930, 350], [580, 350]], col: NONE, fill: GLASS(.22), close: true }, { t: 'line', x1: 580, y1: 220, x2: 930, y2: 220, col: 'ink', w: 3 }, { t: 'line', x1: 580, y1: 350, x2: 930, y2: 350, col: 'ink', w: 3 }, { t: 'line', x1: 580, y1: 285, x2: 930, y2: 285, col: 'gold', w: 2, dash: [7, 6] }, { t: 'path', pts: [[580, 285], [710, 350], [930, 240]], col: 'rose', w: 3.4 }, { t: 'text', x: 648, y: 302, s: '$\\varphi$', col: 'rose', px: 22, step: 1 }, { t: 'line', x1: 710, y1: 350, x2: 710, y2: 240, col: 'dim', w: 1.6, dash: [5, 6], step: 1 }, { t: 'text', x: 750, y: 250, s: '$90^\\circ-\\varphi$', px: 18, step: 1 }],
          steps: [
            { s: '$t = \\dfrac{n_1L}{c} = 20\\,\\mu\\text{s}$', why: 'straight down the middle', n: 'Straight down the middle, light goes at c over n. That takes twenty microseconds.' },
            { s: 'Steepest ray: $\\cos\\varphi = \\dfrac{n_2}{n_1}$', why: 'at the critical angle with the wall', n: 'The steepest ray that stays in meets the wall at the critical angle. So cos phi, from the axis, is n two over n one.' },
            { s: '$\\Delta t = t\\left(\\dfrac{n_1}{n_2}-1\\right) = 0.27\\,\\mu\\text{s}$', why: 'path $L/\\cos\\varphi$ instead of $L$', n: 'Its path is longer by one over cos phi, so by one point five over one point four eight. The delay is nought point two seven microseconds.' },
            { s: 'Rate $\\approx1/\\Delta t\\approx4\\times10^6$ each second', why: 'closer flashes would run together', n: 'Flashes closer together than that run into each other. So about four million a second. Your home connection wants far more, so long fibres are made so thin that only one path is left.' } ] },
        { k: 'q', q: 'The cladding of a fibre is replaced by one whose index is closer to that of the core. What happens?',
          o: ['less spread, and a narrower cone of light gets in', 'less spread, and a wider cone of light gets in', 'more spread, and a narrower cone of light gets in', 'more spread, and a wider cone of light gets in'], c: 0, a: 'Less spread, narrower cone',
          w: ['$\\cos\\varphi\\ge n_2/n_1$ leaves only small angles', 'Small angles: paths of nearly the same length', 'But light at larger angles leaks out, so less gets in'],
          an: 'Less spread, and a narrower cone. Only rays close to the axis stay in now, and their paths are nearly equally long. The price is that less light gets in.' } ] },

      { t: 'Fermat, and Round 1', sub: 'Why a lens is thick in the middle', s: [
        { k: 'draw', h: 'Everybody arrives together',
          n: "Here's a deeper way to see a lens. Light leaves this point in all directions, at the same moment. The edge is a longer way. The middle is short, but through thick glass, and glass is slow. Look at the far side. They all arrive together. A lens is thick in the middle because the short way has to be made slow.",
          items: [
            { t: 'path', pts: lens(480, 310, 150, 57), col: 'ink', fill: GLASS(.24), close: true, w: 3, at: 0 }, { t: 'circle', x: 100, y: 310, r: 7, col: 'gold', fill: 'gold', at: 0 }, { t: 'circle', x: 860, y: 310, r: 7, col: 'rose', fill: 'rose', at: 0 },
            ...fer.map(p => ({ t: 'path', pts: p, col: 'dim', w: 1.5, at: 1 })), ...fer.map((p, i) => Object.assign({ t: 'mover', r: 9, col: i ? 'gold' : 'lime', at: 1 }, run(p, [110, 110 / 1.5, 110], HT))),
            { t: 'text', x: 300, y: 172, s: 'longer way', al: 'c', at: 2 }, { t: 'text', x: 480, y: 490, s: 'short way, slow glass', al: 'c', col: 'lime', at: 3 }, { t: 'text', x: 800, y: 380, s: 'same time', al: 'c', col: 'rose', at: 5 } ] },
        { k: 'tip', oly: true, h: 'The lens formula from equal times', p: 'Extra way at height $h$: $h^2/2u+h^2/2v$. Extra glass in the middle costs $(n-1)h^2/2R$. Set them equal: $\\dfrac1u+\\dfrac1v = \\dfrac{n-1}{R}$.',
          n: "Put numbers on it, for a lens with one flat face. At height h, the way through the edge is longer by h squared over two u, plus h squared over two v. The middle has extra glass, h squared over two R thick, and it costs n minus one times that. Set them equal, and h cancels. That's the lens formula, without a single angle." },
        { k: 'tip', h: 'Round 1: the picture earns marks', p: 'Use a ruler, draw the normals, and name the angles you use. Write "small angles, so $\\sin\\theta\\approx\\theta$" when you use it. Then the algebra.',
          n: "In Round one, draw a large picture, with a ruler, and name every angle you use. If the examiner can't see which angle you mean, there is nothing to give you a mark for." },
        { k: 'xq', ctx: 'A ray passes symmetrically through a prism with three equal angles, made of glass with $n = 1.50$.',
          ctxn: 'A ray passes symmetrically through a prism with three equal angles, made of glass with n equal to one point five.',
          fig: [{ t: 'path', pts: [[745, 210], [630, 410], [860, 410]], col: 'ink', fill: GLASS(.22), close: true, w: 3 }, { t: 'line', x1: 575, y1: 348, x2: 682, y2: 320, col: 'gold', w: 4 }, { t: 'line', x1: 682, y1: 320, x2: 808, y2: 320, col: 'gold', w: 4 }, { t: 'arrow', x1: 808, y1: 320, x2: 920, y2: 350, col: 'gold', w: 4 }, { t: 'text', x: 745, y: 250, s: '$60^\\circ$', al: 'c', px: 18 }],
          parts: [
            { q: 'Find the angle of incidence.', m: 3, a: ['B1 Symmetry: $r = 60^\\circ/2 = 30^\\circ$', 'M1 $\\sin\\theta = 1.50\\sin30^\\circ = 0.75$', 'A1 $\\theta = 48.6^\\circ$'], an: 'By symmetry each inside angle is half of sixty, so thirty degrees. Say why, for the first mark. Then sine theta is nought point seven five, and theta is forty eight point six degrees.' },
            { q: 'Find the deviation.', m: 2, a: ['M1 $D = 2\\theta - A$', 'A1 $D = 97.2^\\circ - 60^\\circ = 37.2^\\circ$'], an: 'The deviation is two theta minus A. Ninety seven point two minus sixty is thirty seven point two degrees.' },
            { q: 'Find it again in water, $n = 1.33$.', qn: 'The prism is put in water, and the ray is symmetrical again. What is the deviation now?', m: 2, a: ['M1 $1.33\\sin\\theta = 0.75$, so $\\theta = 34.3^\\circ$', 'A1 $D = 8.7^\\circ$'], w: 'Inside, nothing has changed: $r$ is still $30^\\circ$.', an: 'Inside it is still thirty degrees. In water theta is only thirty four point three degrees, so the deviation drops to eight point seven.' } ] },
        { k: 'sum', p: ['$n\\sin\\theta$ is the same in every flat layer', 'Apparent depth: add up $d/n$. Mirrors count by 2', 'Least deviation is the symmetrical ray', 'A lens turns each ray by $h/f$, so $\\frac1f = \\frac1u+\\frac1v$', 'Telescope: $f_1/f_2$. Virtual object: $u<0$', 'Fibre: $\\cos\\varphi\\ge n_2/n_1$, and $\\Delta t = \\frac{n_1L}{c}\\left(\\frac{n_1}{n_2}-1\\right)$'],
          n: "So, what to keep. N sine theta is the same in every flat layer. Depths get divided by n, and mirrors count by two. A lens turns each ray by h over f, and all rays to an image take the same time. And when somebody tells you to look, the Sun is just touching the sea, you can tell them they're late." } ] },
    ],
  });
})();
