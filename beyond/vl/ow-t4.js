// Waves and Optics, topic 4: Waves put to work (one lesson for the topic).
// Colours: light and the clean beam gold, the object's wave blue, what you get out lime, what is lost or blocked rose, lenses and film violet.
(function () {
  const PI = Math.PI, r2 = v => +v.toFixed(2);
  const wave = (x0, x1, n, f, o) => Array.from({ length: n }, (_, i) => { const a = x0 + (x1 - x0) * i / n, b = x0 + (x1 - x0) * (i + 1) / n; return Object.assign({ t: 'line', x1: r2(a), y1: f(r2(a)), x2: r2(b), y2: f(r2(b)), w: 3, dur: .3 }, o); });
  const ramp = T => `((t-abs(t-${T})+${T})/${2 * T})`;              // 0 to 1 in the first T seconds, then 1
  const T = (x, y, s, col, at, o) => Object.assign({ t: 'text', x, y, s, col, at, px: 18, al: 'c' }, o);
  const box = (x, y, w, h, col, fill, at, o) => Object.assign({ t: 'rect', x, y, w, h, col, fill, at }, o), NONE = 'rgba(0,0,0,0)';
  const L = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, at, w: 2.6 }, o);

  // the lion: mane, ears, face, muzzle, eyes, whiskers
  const mane = Array.from({ length: 36 }, (_, i) => { const a = i * PI / 18, r = i % 2 ? 78 : 104; return (i ? 'L' : 'M') + r2(r * Math.sin(a)) + ' ' + r2(-r * Math.cos(a)); }).join(' ') + 'Z';
  const O = (x, y, r) => `M${x - r} ${y} A${r} ${r} 0 1 1 ${x + r} ${y} A${r} ${r} 0 1 1 ${x - r} ${y} Z`;
  const lion = (x, y, s, at, o) => Object.assign({ t: 'art', x, y, s, at, dur: .8, paths: [{ d: mane, fill: '#b5702e', col: '#8a4f1c', w: 2 }, { d: O(-44, -46, 15) + O(44, -46, 15), fill: '#d99a4e' }, { d: O(0, 0, 58), fill: '#e8b566' }, { d: 'M-26 22 A26 20 0 1 1 26 22 A26 22 0 1 1 -26 22 Z', fill: '#f5dcab' }, { d: O(-22, -12, 6) + O(22, -12, 6), fill: '#2a1a10' }, { d: 'M-10 10 H10 L0 21 Z', fill: '#5b2e1c' }, { d: 'M0 21 V29 M0 29 Q-10 38 -18 31 M0 29 Q10 38 18 31', col: '#5b2e1c', w: 2.4 }, { d: 'M-24 22 L-56 16 M-24 27 L-56 29 M24 22 L56 16 M24 27 L56 29', col: '#8a4f1c', w: 1.6 }] }, o);
  const fence = (x, y, w, h, n, at, o) => Array.from({ length: n }, (_, i) => box(r2(x + (i + .5) * w / n - 5), y, 10, h, '#8fa39a', '#5f7269', at, Object.assign({ lw: 1 }, o)));
  // a lens seen from the side
  const lens = (x, y, h, at, o) => Object.assign({ t: 'art', x, y, at, paths: [{ d: `M0 ${-h} Q26 0 0 ${h} Q-26 0 0 ${-h} Z`, fill: 'rgba(190,160,255,.22)', col: 'violet', w: 2.6 }] }, o);
  const dots = (cx, cy, gap, n, at, r) => Array.from({ length: 2 * n + 1 }, (_, i) => i - n).filter(i => i).map(i => ({ t: 'circle', x: cx + i * gap, y: cy, r: r2((r || 6.5) - Math.abs(i) * .9), col: 'rose', fill: 'rose', at }));
  const glow = (x, y, at, k) => [[34, .1], [24, .16], [15, .28], [8, .9]].map(([r, a]) => ({ t: 'circle', x, y, r: r * (k || 1), col: NONE, fill: `rgba(255,226,160,${a})`, at }));

  const TAN = '(0.27*sin(0.8*t))';                                   // the direction that swings
  const SIN = `(0.2+0.32*${ramp(6)})`, COS = `sqrt(1-${SIN}^2)`;      // the first beam of a pattern that gets finer
  const TURN = `(1.5708*${ramp(3)})`;
  // the hologram: fringes on the film where a plane wave meets ripples from a point 400 px away, wavelength 20 px as drawn
  const fr = y => .5 + .5 * Math.cos(2 * PI * (Math.hypot(400, y - 315) - 400) / 20);
  // sound running round a room: each coordinate goes to and fro
  const tri = (a, w, v, p) => `(${a}+${w}*abs(2*(${r2(v / (2 * w) * 1000) / 1000}*t+${p}-floor(${r2(v / (2 * w) * 1000) / 1000}*t+${p}))-1))`;
  const sound = (at, tau, o) => Array.from({ length: 16 }, (_, i) => { const a = .35 + i * 2.39996, v = 190; return Object.assign({ t: 'circle', x: tri(92, 376, r2(Math.abs(Math.cos(a)) * v) + 5, r2((i * .37) % 1)), y: tri(162, 306, r2(Math.abs(Math.sin(a)) * v) + 5, r2((i * .61) % 1)), r: `10*exp(-t/${tau})+0.3`, col: 'gold2', fill: 'gold2', w: 1, at, dur: .2 }, o); });
  // the click and its echoes: 130 px a second, again every 9 s
  const TT = '(t-9*floor(t/9))', click = (x, a, b, col, dir, h) => ({ t: 'art', x: `${x}+3000*(1-(sign(${TT}-${a})-sign(${TT}-${b}))/2)`, y: 250, at: 1, dur: .2, paths: [{ d: `M${-6 * dir} ${-h} Q${14 * dir} 0 ${-6 * dir} ${h} M${-20 * dir} ${-h * .8} Q${-2 * dir} 0 ${-20 * dir} ${h * .8}`, col, w: 4, len: 400 }] });

  BVL.add('ow-t4', {
    title: 'Waves put to work',
    intro: 'Sort a wave, and you can use it. A lens sorts light by spacing, so a strip of tape can wipe a fence out of a photo. A hologram keeps the part every camera throws away. Rooms, ears, ultrasound and bats do the same with sound.',
    chapters: [
      { t: 'A lion, a fence and a bit of tape', sub: 'Editing a photo without a computer', s: [
        { k: 'draw', h: 'How do you take away the fence?',
          n: 'Here is a photo of a lion, behind a fence. You want the lion without the fence. No computer: you get a laser, a lens and some black tape. Shine the laser through the slide. Before the light makes a picture again, it gathers into a few bright dots. Tape over this row of dots. Behind them the picture forms, and the fence is gone. The lion is still there.',
          items: [
            box(50, 165, 260, 260, 'dim', 'rgba(210,225,205,.12)', 0), lion(180, 295, 1.05, 0), ...fence(50, 165, 260, 260, 7, .5), T(180, 450, 'the slide', 'dim', 0),
            T(480, 130, 'laser, lens, black tape', 'gold', 2, { px: 22, until: 4 }),
            lens(378, 295, 120, 2), T(378, 440, 'lens', 'violet', 2),
            ...[[165, 265], [295, 295], [425, 325]].flatMap(([a]) => [L(310, a, 378, 295 + (a - 295) * .8, 'rgba(245,206,120,.55)', 3), L(378, 295 + (a - 295) * .8, 424, 295, 'rgba(245,206,120,.55)', 3.4, { dash: [6, 6] })]),
            box(424, 235, 160, 120, 'gold', 'rgba(10,25,20,.75)', 4), ...glow(504, 295, 4.2, .8), ...dots(504, 295, 23, 3, 4.3), T(504, 385, 'bright dots', 'gold2', 4.3),
            box(424, 283, 64, 24, '#111', '#05080a', 5, { lw: 1 }), box(520, 283, 64, 24, '#111', '#05080a', 5, { lw: 1 }), T(504, 212, 'tape', 'rose', 5),
            ...[165, 295, 425].map(a => L(584, 295, 650, a, 'rgba(245,206,120,.55)', 6, { dash: [6, 6] })),
            box(650, 165, 260, 260, 'lime', 'rgba(210,225,205,.12)', 6), lion(780, 295, 1.05, 6.2), T(780, 450, 'the picture (turned upright)', 'lime', 6.3), T(480, 500, 'no fence', 'lime', 6.6, { px: 26 }) ] },
        { k: 'pts', h: 'Sort the wave, then use it', p: ['By spacing: lenses, microscopes, holograms', 'By frequency: your ear', 'By time: rooms, ultrasound, bats'], at: [1, 2, 3],
          n: 'The trick is always the same: sort the wave, then use it. A lens sorts light by spacing. Your ear sorts sound by frequency. And a bat sorts echoes by time.' } ] },

      { t: 'A lens sorts by spacing', sub: 'The place where nobody looks', s: [
        { k: 'draw', h: 'Same direction, same point',
          n: 'A lens has a habit. Rays that leave in the same direction all meet in one point, one focal length behind it, wherever they started. Change the direction, and the point moves. Now, a pattern of lines sends light off at an angle, like a grating. So each spacing in the picture gets its own spot. Coarse ones sit near the middle, fine ones far out.',
          items: [
            L(40, 310, 720, 310, 'dim', 0, { w: 1.4, dash: [5, 7] }), L(110, 190, 110, 430, 'ink', 0, { w: 5 }), T(110, 456, 'object', 'ink', 0), lens(380, 310, 165, 0), T(380, 498, 'lens', 'violet', 0),
            ...[['gold', 240], ['gold2', 310], ['blue', 380]].flatMap(([c, y]) => [L(110, y, 380, `${y}-270*${TAN}`, c, 1, { w: 3.2, dur: .4 }), L(380, `${y}-270*${TAN}`, 650, `310-270*${TAN}`, c, 1, { w: 3.2, dur: .4 })]),
            L(650, 190, 650, 430, 'rose', 1, { w: 3, dash: [9, 6] }), T(650, 168, 'focal plane', 'rose', 1), { t: 'circle', x: 650, y: `310-270*${TAN}`, r: 10, col: 'rose', fill: 'rose', at: 1, dur: .3 },
            { t: 'brace', x1: 384, y1: 470, x2: 650, y2: 470, at: 1.5 }, T(517, 492, '$f$', 'ink', 1.5, { px: 22 }),
            T(800, 235, 'fine lines', 'gold2', 5), T(800, 262, 'spot far out', 'rose', 5), T(800, 325, 'coarse lines', 'gold2', 4.6), T(800, 352, 'near the middle', 'rose', 4.6),
            T(800, 420, '$d\\sin\\theta = \\lambda$', 'lime', 3, { px: 24 }) ] },
        { k: 'eq', h: 'Where is the spot for a spacing $d$?', lines: ['d\\sin\\theta = \\lambda', 'x = f\\tan\\theta \\approx f\\,\\theta', 'x = \\frac{f\\lambda}{d}'], box: 2, at: [0, 1, 2], note: 'The focal plane holds the **Fourier transform** of the object: not places, but spacings.',
          n: 'The pattern sends light to sine theta equals lambda over d. The lens puts that direction a distance f theta from the axis. So the spot sits at f lambda over d. Any picture is a sum of patterns, so that plane holds its Fourier transform. You can put your finger on it.' },
        { k: 'calc', h: 'Where does the tape go?', q: 'The fence bars on the slide are $0.50\\,\\text{mm}$ apart. You use a laser of $633\\,\\text{nm}$ and a lens with $f = 500\\,\\text{mm}$. Where are the spots you must cover? The film also has grain, about $20\\,\\mu\\text{m}$ apart. Where does that go?',
          qn: 'The bars on the slide are half a millimetre apart. The laser has six hundred and thirty three nanometres, and the lens a focal length of five hundred millimetres. Which spots must you cover? The film also has grain, about twenty micrometres apart. Where does that go?',
          fig: [box(600, 170, 320, 210, 'gold', 'rgba(10,25,20,.7)', 0), ...glow(760, 275, 0), ...dots(760, 275, 40, 3, 0, 8).map(o => Object.assign(o, { step: 0 })), { t: 'brace', x1: 760, y1: 312, x2: 800, y2: 312, step: 0 }, T(780, 336, '$0.63\\,\\text{mm}$', 'rose', 0, { step: 0 }),
            ...[640, 800].map(x => box(x - 8, 263, 96, 24, '#222', '#05080a', 0, { step: 1, lw: 1 })), T(760, 195, 'keep the centre', 'gold2', 0, { step: 2 }), T(760, 410, 'grain: $16\\,\\text{mm}$ out, all round', 'lime', 0, { step: 3 }), T(760, 438, '(far off this card)', 'dim', 0, { step: 3, px: 17 })],
          steps: [
            { s: '$x = \\dfrac{f\\lambda}{d} = \\dfrac{0.500\\times633\\times10^{-9}}{0.50\\times10^{-3}} = 0.63\\,\\text{mm}$', why: 'the bars stand upright, so the spots lie sideways', n: 'F lambda over d is zero point six three millimetres. The bars stand upright, so the spots lie to the left and right.' },
            { s: 'Also $2x$, $3x$, …: a row of dots every $0.63\\,\\text{mm}$', why: 'bars have sharp edges, so they contain finer waves too', n: 'Sharp bars contain finer waves as well, at twice, three times the distance. So cover the whole row.' },
            { s: 'Leave the centre open', why: 'the centre is the average light, the lion needs it', n: 'But not the centre. That is the average light of the whole picture, and the lion needs it. The rest of the lion is spread everywhere, so it hardly misses the row.' },
            { s: 'Grain: $x = \\dfrac{0.500\\times633\\times10^{-9}}{20\\times10^{-6}} = 16\\,\\text{mm}$', why: 'twenty-five times finer, twenty-five times further out', n: 'The grain is twenty five times finer, so it lies twenty five times further out, sixteen millimetres, on all sides. A round hole removes it, and the finest whiskers too.' } ] },
        { k: 'q', q: 'In the focal plane you cover everything except the bright spot in the middle. What does the picture show?', qn: 'In the focal plane you cover everything except the bright spot in the middle. What does the picture show?',
          o: ['only the edges of things', 'the whole lion, only darker', 'an even grey, no lion at all', 'nothing, it is black'], c: 2, a: 'An even grey: the average, and nothing else',
          w: ['The middle is the part with no pattern in it: the average brightness', 'Every detail of the lion sat in the spots you covered', 'Only edges: that is what you get if you cover the middle and keep the rest'],
          an: 'An even grey. The middle holds the average brightness, and every detail sat in the light you covered. Only edges is the opposite case: cover the middle, and keep the rest.' } ] },

      { t: 'What a lens can never show', sub: 'And how to see what is clear as glass', s: [
        { k: 'draw', h: 'When the beam misses the lens',
          n: 'Put a fine pattern under a microscope. It splits the light into a straight beam and two bent ones. The lens catches all three, they meet again, and you see lines. Now make the pattern finer. The bent beams swing out, and at some point they miss the lens. What\'s left is one straight beam, and that\'s an even grey. The lines are there, but nobody will ever see them.',
          items: [
            ...[-4, -3, -2, -1, 0, 1, 2, 3, 4].flatMap(i => [L(140, 310 + 22 * i - 6, 140, 310 + 22 * i + 6, 'ink', 0, { w: 6, until: 3 }), { t: 'line', x1: 140, y1: `310+${22 * i}*0.2/${SIN}-3.2`, x2: 140, y2: `310+${22 * i}*0.2/${SIN}+3.2`, col: 'ink', w: 6, at: 3, dur: .2 }]), T(140, 440, 'pattern', 'ink', 0),
            { t: 'arrow', x1: 50, y1: 310, x2: 126, y2: 310, col: 'gold', w: 4, at: .5 }, lens(500, 310, 110, 1.5), T(500, 445, 'lens', 'violet', 1.5),
            L(150, 310, 500, 310, 'gold', 1, { w: 4 }), L(150, 310, 500, 238.6, 'blue', 1, { w: 3.4, until: 3 }), L(150, 310, 500, 381.4, 'blue', 1, { w: 3.4, until: 3 }),
            L(500, 310, 712, 310, 'gold', 2, { w: 4 }), L(500, 238.6, 712, 310, 'blue', 2, { w: 3.4, until: 4 }), L(500, 381.4, 712, 310, 'blue', 2, { w: 3.4, until: 4 }),
            { t: 'line', x1: 150, y1: 310, x2: `150+357.2*${COS}`, y2: `310-357.2*${SIN}`, col: 'blue', w: 3.4, at: 3, dur: .2 }, { t: 'line', x1: 150, y1: 310, x2: `150+357.2*${COS}`, y2: `310+357.2*${SIN}`, col: 'blue', w: 3.4, at: 3, dur: .2 },
            box(716, 200, 190, 220, 'dim', 'rgba(170,185,170,.35)', 2), ...[0, 1, 2, 3, 4, 5].map(i => box(720, 210 + 36 * i, 182, 16, NONE, 'rgba(10,25,20,.9)', 2, { until: 4.3, lw: .1 })), T(811, 445, 'what you see', 'lime', 2), T(620, 150, 'missed', 'rose', 4.5, { px: 25 }), T(811, 180, 'even grey', 'rose', 5, { px: 21 }) ] },
        { k: 'eq', h: 'Abbe\'s limit, 1873', lines: ['\\sin\\theta = \\frac{\\lambda}{n\\,d} \\;\\le\\; \\sin\\alpha', 'd_{\\min} = \\frac{\\lambda}{2n\\sin\\alpha}', '\\frac{500\\,\\text{nm}}{2\\times1.41} = 177\\,\\text{nm}'], box: 1, at: [0, 1, 3], note: '$\\alpha$: half the opening angle of the lens, $n$: index of the oil. The 2 comes from lighting it aslant.',
          n: 'The bent beam must fit inside the opening angle alpha. Light it aslant, so that only one bent beam has to get in, and you gain a factor of two. That\'s Abbe\'s limit. With the best oil it is about a hundred and eighty nanometres. A bacterium is fine. A virus isn\'t, and no better glass will help.' },
        { k: 'q', q: 'Green light, $520\\,\\text{nm}$, and an oil lens with $n\\sin\\alpha = 1.30$. The finest spacing it can show is', qn: 'Green light of five hundred and twenty nanometres, and an oil lens where n sine alpha is one point three. What is the finest spacing it can show?',
          o: ['$200\\,\\text{nm}$', '$260\\,\\text{nm}$', '$338\\,\\text{nm}$', '$400\\,\\text{nm}$'], c: 0, a: '$\\dfrac{520}{2\\times1.30} = 200\\,\\text{nm}$',
          w: ['$260$ forgets the oil: $\\lambda/2$', '$400$ forgets the factor $2$', '$338$ multiplies by $1.30$ instead of dividing: the wave is shorter in oil'],
          an: 'Two hundred nanometres. Two hundred and sixty forgets the oil, and four hundred forgets the two. Three hundred and thirty eight multiplies by the index, but waves get shorter in oil, and that\'s why one uses it.' },
        { k: 'draw', h: 'Zernike: make a phase visible',
          n: 'A living cell is clear as glass. It only delays the light a little. So its wave is the straight light, one long arrow, plus a tiny one at right angles. The sum is hardly longer, and you see nothing. Zernike put a small plate in the middle spot, and turned the long arrow by a quarter wave. Now both point the same way. The cell is twenty percent brighter, alive, and without any dye.',
          items: [
            { t: 'circle', x: 190, y: 440, r: 5, col: 'ink', fill: 'ink', at: 2 },
            { t: 'arrow', x1: 190, y1: 440, x2: 410, y2: 440, col: 'gold', w: 5, at: 2, until: 4 }, T(300, 466, 'straight light', 'gold', 2, { until: 4 }), { t: 'arrow', x1: 410, y1: 440, x2: 410, y2: 380, col: 'blue', w: 5, at: 2.5, until: 4 }, T(424, 410, 'the cell', 'blue', 2.5, { al: 'l', until: 4 }),
            { t: 'arrow', x1: 190, y1: 440, x2: 410, y2: 380, col: 'lime', w: 3.4, at: 3, until: 4 }, T(285, 388, 'sum', 'lime', 3, { until: 4 }),
            { t: 'arrow', x1: 190, y1: 440, x2: `190+220*cos(${TURN})`, y2: `440-220*sin(${TURN})`, col: 'gold', w: 5, at: 4, dur: .2 }, { t: 'arrow', x1: `190+220*cos(${TURN})`, y1: `440-220*sin(${TURN})`, x2: `190+220*cos(${TURN})`, y2: `380-220*sin(${TURN})`, col: 'blue', w: 5, at: 4, dur: .2 },
            { t: 'line', x1: 175, y1: 440, x2: 175, y2: 160, col: 'lime', w: 5, at: 5.2 }, T(160, 300, 'sum', 'lime', 5.2, { al: 'r' }), T(235, 330, 'turned by', 'gold', 4.5, { al: 'l' }), T(235, 356, '$90^\\circ$', 'gold', 4.5, { al: 'l', px: 21 }),
            T(320, 496, '(the blue arrow is drawn three times too long)', 'dim', 2.5, { px: 17 }),
            { t: 'chart', x: 600, y: 170, w: 290, h: 270, vals: [1, 1], to: [1, 1.2], toAt: 6, labels: ['water', 'cell'], cols: ['dim', 'lime'], max: 1.35, dp: 1, at: 1, px: 18 }, T(745, 130, 'brightness', 'dim', 1) ] } ] },

      { t: 'Film that remembers everything', sub: 'The hologram', s: [
        { k: 'draw', h: 'Write down the phase',
          n: 'A camera throws half of the message away. Film notes how bright the light is, and never its phase. Gabor\'s idea, in 1947: let a clean beam fall on the film together with the light from the object. Where the two are in step, it gets bright. Where they aren\'t, it stays dark. So the film fills up with stripes, about a thousandth of a millimetre apart, and the stripes hold the phase.',
          items: [
            { t: 'art', x: 190, y: 315, at: 0, s: 1, paths: [{ d: 'M-26 52 H26 L20 36 H-20 Z', fill: 'blue' }, { d: 'M-16 36 C-10 10 -30 4 -24 -22 C-20 -40 -2 -52 14 -50 L10 -38 C26 -30 32 -10 30 -4 L22 2 L8 -8 C10 8 16 20 16 36 Z', fill: 'blue' }] }, T(190, 392, 'object', 'blue', 0),
            ...[1, 2].flatMap(at => Array.from({ length: 19 }, (_, i) => { const r = 20 * (i + 1), a = Math.min(1.2, Math.asin(Math.min(1, 185 / r))), c = r2(Math.cos(a) * 1000) / 1000, s = r2(Math.sin(a) * 1000) / 1000; return { t: 'art', x: 222, y: 315, s: `20*(${i}.05+0.8*t-floor(0.8*t))`, at, until: at === 1 ? 2 : undefined, dur: .2, paths: [{ d: `M${c} ${-s} A1 1 0 0 1 ${c} ${s}`, col: 'rgba(140,200,255,.6)', w: 2, len: 9 }] }; })),
            ...Array.from({ length: 17 }, (_, i) => ({ t: 'line', x1: `${263 + 20 * i}+16*t-20*floor(0.8*t)`, y1: 130, x2: `${263 + 20 * i}+16*t-20*floor(0.8*t)`, y2: 500, col: 'rgba(232,189,98,.5)', w: 2, at: 2, dur: .2 })), { t: 'arrow', x1: 60, y1: 150, x2: 200, y2: 150, col: 'gold', w: 4, at: 2 }, T(130, 178, 'clean beam', 'gold', 2),
            L(622, 125, 622, 505, 'violet', 1, { w: 5 }), T(622, 112, 'film', 'violet', 1),
            ...Array.from({ length: 95 }, (_, i) => { const y = 125 + 4 * i; return box(640, y, 90, 4, NONE, `rgba(232,240,200,${r2(.04 + .86 * fr(y + 2))})`, 3 + i * .01, { lw: .1 }); }),
            T(750, 250, 'bright: in step', 'lime', 3, { al: 'l' }), T(750, 285, 'dark: out of step', 'rose', 4, { al: 'l' }), T(750, 350, 'stripes about', 'ink', 5, { al: 'l' }), T(750, 378, '$1\\,\\mu\\text{m}$ apart', 'ink', 5, { al: 'l', px: 21 }) ] },
        { k: 'eq', h: 'Light it again, and the object is back', lines: ['|R+O|^2 = |R|^2 + |O|^2 + R^*O + RO^*', 'R\\times(\\dots) = R\\,(|R|^2+|O|^2) + |R|^2\\,O + R^2O^*', '|R|^2\\,O \\;=\\; \\text{the wave from the object}'], box: 2, at: [0, 2, 3], note: '$R$ clean beam, $O$ object. $|R|^2$ is just a number, the same all over the film.',
          n: 'Call the clean beam R and the object O. The brightness has the two of them mixed. Now take the object away, and light the film with R alone. One part of what comes out is O, times a plain number. That is the object\'s own wave, with every direction in it. Your eye can\'t tell it from the real thing.' },
        { k: 'draw', h: 'Cut them in half',
          n: 'Now the strange part. In a photo, a lens sends each point of the object to one point of the film. Cut the film, and the lower half of the lion is gone. In a hologram there is no lens. Every point sends light to the whole film. Cut that, and each piece still knows every point. It\'s just a smaller window to look through, so things are less sharp.',
          items: [
            T(245, 125, 'photo', 'rose', 1, { px: 24 }), L(70, 190, 70, 430, 'dim', 1, { w: 2 }), { t: 'circle', x: 70, y: 200, r: 10, col: 'gold', fill: 'gold', at: 1 }, { t: 'circle', x: 70, y: 420, r: 10, col: 'blue', fill: 'blue', at: 1 }, lens(245, 310, 125, 1),
            ...[['gold', 200, 420], ['blue', 420, 200]].flatMap(([c, a, b]) => [200, 310, 420].flatMap(m => [L(80, a, 245, m, c, 1.3, { w: 2 }), L(245, m, 410, b, c, 1.5, { w: 2 })])),
            L(416, 175, 416, 445, 'violet', 1, { w: 6 }), { t: 'circle', x: 416, y: 420, r: 9, col: 'gold', fill: 'gold', at: 1.8 }, { t: 'circle', x: 416, y: 200, r: 9, col: 'blue', fill: 'blue', at: 1.8 },
            box(404, 312, 30, 140, 'rose', 'rgba(8,16,14,.96)', 2), T(245, 485, 'the gold point is lost', 'rose', 2.4, { px: 20 }),
            T(715, 125, 'hologram', 'lime', 3, { px: 24 }), L(540, 190, 540, 430, 'dim', 3, { w: 2 }), { t: 'circle', x: 540, y: 200, r: 10, col: 'gold', fill: 'gold', at: 3 }, { t: 'circle', x: 540, y: 420, r: 10, col: 'blue', fill: 'blue', at: 3 }, L(886, 175, 886, 445, 'violet', 3, { w: 6 }),
            ...[185, 230, 275, 345, 390, 435].flatMap(y => [L(550, 200, 880, y, y > 300 ? 'rgba(232,189,98,.55)' : 'gold', 4, { w: 2, until: y > 300 ? 5 : undefined }), L(550, 420, 880, y, y > 300 ? 'rgba(140,200,255,.55)' : 'blue', 4.2, { w: 2, until: y > 300 ? 5 : undefined })]),
            box(874, 312, 30, 140, 'rose', 'rgba(8,16,14,.96)', 5), T(715, 485, 'both points are still there', 'lime', 5.3, { px: 20 }) ] },
        { k: 'q', q: 'You break a hologram $10\\,\\text{cm}$ wide and keep a piece of $1\\,\\text{cm}$. Lit by the laser, the piece shows', qn: 'You break a hologram ten centimetres wide, and keep a piece of one centimetre. What does the piece show?',
          o: ['a tenth of the scene', 'the whole scene, ten times smaller', 'the whole scene, about ten times less sharp', 'the whole scene, just as sharp'], c: 2, a: 'Everything, but ten times coarser',
          w: ['Light from every point reached this piece: nothing is missing', 'An opening ten times smaller spreads light ten times more: $\\theta \\approx \\lambda/D$', 'You also lose directions: you look through a smaller window'],
          an: 'The whole scene, about ten times less sharp. Every point sent light to this piece, so nothing is missing. But a smaller opening spreads light more, so the details are coarser.' },
        { k: 'tip', more: true, h: 'A camera as large as the Earth', p: 'In 2019 telescopes on several continents were joined into one. Each pair gave one point of the sky\'s Fourier transform; a computer did what the lens does. The result: the ring round the black hole in M87, as large in the sky as an orange on the Moon.',
          n: 'You don\'t even need the lens. In 2019 telescopes across the Earth each caught a few points of the Fourier transform, and a computer did the rest. Out came the ring around a black hole, as small in the sky as an orange on the Moon.' } ] },

      { t: 'A room and an ear', sub: 'How long sound stays, and where it lands', s: [
        { k: 'draw', h: 'A clap that will not die',
          n: 'On to sound. Clap in a bare classroom. The sound races round and hits the walls again and again, and each hit swallows a small share. In decibels, that is a straight line down. In 1895 Wallace Sabine timed it, night after night, with an organ pipe, a stopwatch and borrowed seat cushions. Now put something soft on the ceiling. Every hit takes more, and the line drops three times as fast.',
          items: [
            box(80, 150, 400, 330, 'ink', NONE, 0, { lw: 5 }), ...sound(1, 9, { until: 5 }), T(280, 505, 'bare walls', 'rose', 1, { until: 5, px: 21 }),
            box(83, 153, 394, 17, 'lime', 'rgba(170,220,120,.45)', 5), ...sound(5.3, 2.6), T(280, 505, 'soft ceiling', 'lime', 5, { px: 21 }),
            { t: 'graph', x: 580, y: 170, w: 310, h: 270, xr: [0, 2], yr: [0, 66], fns: [{ f: '60-36.8*x', b: 1.63, col: 'rose' }], xt: [[1, '1'], [2, '2']], yt: [[60, '60']], at: 3, dur: 1.5 }, T(590, 138, 'loudness in dB', 'dim', 3, { al: 'l' }), T(735, 482, 'time in s', 'dim', 3), T(800, 255, 'bare: $1.6\\,\\text{s}$', 'rose', 3.4),
            { t: 'path', pts: [[580, 194.5], [657.5, 440]], col: 'lime', w: 4, at: 6 }, T(668, 400, 'soft: $0.5\\,\\text{s}$', 'lime', 6.2, { al: 'l' }) ] },
        { k: 'eq', h: 'Sabine\'s law', lines: ['V\\,\\frac{dw}{dt} = -\\frac{cA}{4}\\,w', 'w = w_0\\,e^{-cAt/4V}', 'T_{60} = \\frac{4\\ln10^6}{c}\\,\\frac VA = 0.161\\,\\frac VA'], box: 2, at: [0, 1, 2], note: '$w$: sound energy per $\\text{m}^3$. $A$: every surface times the share $\\alpha$ it swallows, in $\\text{m}^2$. $T_{60}$: down by $60\\,\\text{dB}$.',
          n: 'The energy in the room flows into the walls, at a rate c A over four times the density. That gives an exponential. Ask when it has fallen to a millionth, sixty decibels, and you get zero point one six one times volume over A. A is every surface, times the share it swallows.' },
        { k: 'calc', h: 'Rescue a classroom', q: 'A room $9\\times7\\times3\\,\\text{m}$ has hard surfaces, $\\alpha = 0.03$. Its 24 students swallow $0.50\\,\\text{m}^2$ each. How long does it ring? What if the ceiling gets tiles with $\\alpha = 0.70$?',
          qn: 'A room is nine by seven by three metres. Its surfaces swallow three percent, and each of twenty four students counts as half a square metre. How long does it ring? And with ceiling tiles that swallow seventy percent?',
          fig: [{ t: 'art', x: 740, y: 290, paths: [{ d: 'M-120 -60 H70 V90 H-120 Z', col: 'ink', w: 3 }, { d: 'M-120 -60 L-60 -110 H130 L70 -60 Z', fill: 'rgba(170,220,120,.25)', col: 'lime', w: 3 }, { d: 'M70 -60 L130 -110 V40 L70 90', col: 'ink', w: 3 }] }, T(715, 400, '$9\\,\\text{m}$', 'ink', 0), T(862, 365, '$7\\,\\text{m}$', 'ink', 0), T(604, 305, '$3\\,\\text{m}$', 'ink', 0, { al: 'r' }), { t: 'people', x: 650, y: 335, n: 12, per: 6, gap: 26, size: 19 }, T(745, 206, 'tiles', 'lime', 0, { step: 2 }), T(740, 440, '$1.6\\,\\text{s} \\rightarrow 0.50\\,\\text{s}$', 'lime', 0, { px: 23, step: 3 })],
          steps: [
            { s: '$V = 189\\,\\text{m}^3$, surfaces $2(63+27+21) = 222\\,\\text{m}^2$', why: 'floor, ceiling and four walls', n: 'The volume is a hundred and eighty nine cubic metres. Floor, ceiling and walls make two hundred and twenty two square metres.' },
            { s: '$A = 0.03\\times222 + 24\\times0.50 = 18.7\\,\\text{m}^2$, so $T = 1.6\\,\\text{s}$', why: '$0.161\\times189/18.7$', n: 'A is six point seven from the walls, and twelve from the students. T is one point six seconds, and for speech that\'s mud.' },
            { s: 'Tiles: $A = 18.7 - 1.9 + 0.70\\times63 = 60.9\\,\\text{m}^2$', why: 'take the old ceiling out before you put the new one in', n: 'Take the old ceiling out and put the tiles in: forty four square metres for just under two. A is now sixty point nine.' },
            { s: '$T = \\dfrac{0.161\\times189}{60.9} = 0.50\\,\\text{s}$', why: 'about right for speech', n: 'T is half a second. And nobody has to shout over the echo any more.' } ] },
        { k: 'tip', warn: true, h: 'Never add decibels', wrong: '$60\\,\\text{dB} + 60\\,\\text{dB} = 120\\,\\text{dB}$', p: '$L = 10\\log_{10}(I/I_0)$. Add the intensities, then go back: twice the intensity is $+3\\,\\text{dB}$, so $63\\,\\text{dB}$. Ten times is $+10\\,\\text{dB}$.', strikeAt: 1, pAt: 2,
          n: 'Two people talk at sixty decibels each, so together it\'s a hundred and twenty? No, that would hurt. Decibels count factors. Turn them into intensities, add those, and go back. Twice the intensity is three decibels more: sixty three.' },
        { k: 'q', q: 'One student talking gives $60\\,\\text{dB}$ at your desk. How many such students does it take for $80\\,\\text{dB}$?', qn: 'One student talking gives sixty decibels at your desk. How many such students does it take for eighty?',
          o: ['$2$', '$20$', '$100$', '$1000$'], c: 2, a: '$+20\\,\\text{dB} = 10\\times10 = 100$ times the intensity',
          w: ['Every $+10\\,\\text{dB}$ is a factor of ten, and here are two of them', '$2$ students give $63\\,\\text{dB}$; $20$ treats decibels as if one student were one decibel', '$1000$ would be $+30\\,\\text{dB}$'],
          an: 'A hundred. Ten decibels is a factor of ten, and we need two of those. Two students only make sixty three. Twenty counts one decibel per student, and a thousand would give ninety.' },
        { k: 'draw', h: 'Your ear does what the lens does',
          n: 'And who sorts sound by frequency? You do. Rolled up in your inner ear is a band, stiff at the entrance and soft at the far end. Each place on it swings best at one frequency. Play a high tone and it moves near the door. Let the tone fall, and the place slides along. Play two at once, and two places swing. That\'s a Fourier transform, done by three and a half thousand hair cells. They don\'t grow back.',
          items: [
            { t: 'path', pts: [[90, 285], [880, 303], [880, 317], [90, 335]], close: true, fill: 'rgba(190,160,255,.13)', col: 'violet', w: 2, at: 1 }, T(95, 420, 'entrance: stiff', 'violet', 1, { al: 'l' }), T(880, 420, 'far end: soft', 'violet', 1.5, { al: 'r' }),
            { t: 'arrow', x1: 90, y1: 465, x2: 880, y2: 465, col: 'dim', w: 2, at: 2 }, T(95, 492, 'high tones', 'gold2', 2, { al: 'l' }), T(880, 492, 'low tones', 'gold2', 2, { al: 'r' }),
            ...wave(95, 875, 170, x => `310-75*exp(-((${x}-190)/50)^2)*sin(${r2(x * .09)}-9*t)`, { col: 'gold', w: 3.4, at: 3, until: 4 }),
            ...wave(95, 875, 170, x => `310-75*exp(-((${x}-190-560*${ramp(5)})/50)^2)*sin(${r2(x * .09)}-(9-5*${ramp(5)})*t)`, { col: 'gold', w: 3.4, at: 4, until: 5 }),
            ...wave(95, 875, 170, x => `310-70*(exp(-((${x}-300)/50)^2)*sin(${r2(x * .09)}-8*t)+exp(-((${x}-640)/50)^2)*sin(${r2(x * .09)}-5*t))`, { col: 'lime', w: 3.4, at: 5 }),
            T(485, 150, 'one tone, one place', 'gold', 3, { px: 23, until: 5 }), T(485, 150, 'two tones, two places', 'lime', 5, { px: 23 }), T(485, 535, '', 'dim', 0) ].filter(o => o.s !== '') } ] },

      { t: 'Pictures from echoes', sub: 'Ultrasound, blood and gel', s: [
        { k: 'draw', h: 'Time tells you the depth',
          n: 'Last tool: time. A probe sends one click of ultrasound into the body. At each border a little comes back, and the rest runs on. The near echo arrives first, the deep one later. You know the speed, fifteen hundred and forty metres a second. So the time gives the depth, if you halve it, because the sound went there and back. At a border with air nearly everything turns round. Hence the cold gel.',
          items: [
            box(50, 205, 92, 90, 'ink', 'rgba(228,238,178,.16)', 0), T(96, 250, 'probe', 'ink', 0), box(150, 170, 230, 160, NONE, 'rgba(246,165,138,.20)', 0), box(380, 170, 260, 160, NONE, 'rgba(246,165,138,.34)', 0), box(640, 170, 260, 160, NONE, 'rgba(246,165,138,.16)', 0),
            L(380, 165, 380, 335, 'rose', 2, { w: 3 }), L(640, 165, 640, 335, 'rose', 2, { w: 3 }), T(380, 145, 'border 1', 'rose', 2), T(640, 145, 'border 2', 'rose', 2),
            click(`150+130*${TT}`, 0, 5.75, 'gold', 1, 44), click(`380-130*(${TT}-1.77)`, 1.77, 3.54, 'blue', -1, 28), click(`640-130*(${TT}-3.77)`, 3.77, 7.54, 'lime', -1, 22),
            { t: 'arrow', x1: 150, y1: 460, x2: 905, y2: 460, col: 'dim', w: 2, at: 1 }, T(900, 486, 'time', 'dim', 1, { al: 'r' }), { t: 'line', x1: `150+62*${TT}`, y1: 365, x2: `150+62*${TT}`, y2: 460, col: 'gold2', w: 1.6, dash: [5, 5], at: 1, dur: .2 },
            { t: 'path', pts: [[345, 460], [358, 460], [364, 392], [371, 458], [376, 440], [382, 460], [395, 460]], col: 'blue', w: 3.4, at: 3 }, { t: 'path', pts: [[595, 460], [606, 460], [612, 408], [618, 459], [623, 446], [628, 460], [640, 460]], col: 'lime', w: 3.4, at: 3.5 }, T(369, 486, 'near echo', 'blue', 3), T(617, 486, 'deep echo', 'lime', 3.5),
            T(790, 395, '$d = \\dfrac{ct}{2}$', 'gold2', 5, { px: 26 }) ] },
        { k: 'calc', h: 'How fast can you film a heart?', q: 'Ultrasound of $3.5\\,\\text{MHz}$ looks $15\\,\\text{cm}$ deep, $c = 1540\\,\\text{m s}^{-1}$. How fine can the details be? How many pictures of 128 lines can it make in a second?',
          qn: 'Ultrasound of three point five megahertz looks fifteen centimetres deep, at fifteen hundred and forty metres a second. How fine can the details be? And how many pictures of a hundred and twenty eight lines can it make in a second?',
          fig: [{ t: 'art', x: 745, y: 130, paths: [{ d: 'M-36 -22 H36 L30 14 Q0 26 -30 14 Z', fill: 'rgba(228,238,178,.25)', col: 'ink' }] }, { t: 'path', pts: [[715, 148], [615, 400], [680, 430], [745, 440], [810, 430], [875, 400], [775, 148]], close: true, col: 'dim', fill: 'rgba(246,165,138,.12)', w: 2 },
            ...Array.from({ length: 13 }, (_, i) => { const u = i / 12, x = 615 + 260 * u; return L(r2(717 + 56 * u), 152, r2(x), r2(438 - 38 * (2 * u - 1) ** 2), i === 4 ? 'gold' : 'rgba(228,238,178,.28)', 0, { w: i === 4 ? 4 : 1.6, step: i === 4 ? 1 : 2 }); }),
            { t: 'art', x: 745, y: 312, paths: [{ d: 'M0 62 C-20 40 -62 18 -58 -20 C-54 -52 -14 -56 0 -28 C14 -56 54 -52 58 -20 C62 18 20 40 0 62 Z', col: 'rose', fill: 'rgba(246,120,110,.35)' }] }, { t: 'brace', x1: 905, y1: 150, x2: 905, y2: 438 }, T(893, 200, '$15\\,\\text{cm}$', 'ink', 0, { al: 'r' }), T(745, 475, '128 lines, one after the other', 'lime', 0, { step: 2 })],
          steps: [
            { s: '$\\lambda = \\dfrac{1540}{3.5\\times10^6} = 0.44\\,\\text{mm}$', why: 'nothing much finer than a wavelength can show', n: 'The wavelength is zero point four four millimetres. As with light, you can\'t do much better than that.' },
            { s: '$t = \\dfrac{2\\times0.15}{1540} = 195\\,\\mu\\text{s}$', why: 'there and back', n: 'One line needs the way there and back, thirty centimetres: a hundred and ninety five microseconds. The next click has to wait for it.' },
            { s: '$128\\times195\\,\\mu\\text{s} = 25\\,\\text{ms}$', why: 'each line waits for the one before', n: 'A hundred and twenty eight lines take twenty five milliseconds.' },
            { s: '$\\dfrac{1}{0.025} = 40$ pictures a second', why: 'fast enough for heart valves', n: 'So forty pictures a second, good enough to watch a heart valve. Want finer pictures? Shorter waves are swallowed sooner, so you can\'t look so deep.' } ] },
        { k: 'eq', h: 'An echo from something that moves', lines: ['\\Delta f_{\\text{there}} = f\\,\\frac vc\\cos\\theta', '\\Delta f = 2f\\,\\frac vc\\,\\cos\\theta'], box: 1, at: [1, 2], note: '$\\theta$: the angle between the beam and the motion.',
          n: 'If the target moves, the echo comes back at another pitch. The blood hears the click shifted, like someone driving towards a siren. Then it sends it back while moving, and that shifts it again. So there is a two.' },
        { k: 'q', q: 'Ultrasound of $5.0\\,\\text{MHz}$ meets blood flowing at $0.40\\,\\text{m s}^{-1}$, at $60^\\circ$ to the beam ($c = 1540\\,\\text{m s}^{-1}$). By how much is the echo shifted?', qn: 'Ultrasound of five megahertz meets blood flowing at zero point four metres a second, at sixty degrees to the beam. By how much is the echo shifted?',
          o: ['$0.65\\,\\text{kHz}$', '$1.3\\,\\text{kHz}$', '$2.2\\,\\text{kHz}$', '$2.6\\,\\text{kHz}$'], c: 1, a: '$2(5.0\\times10^6)\\dfrac{0.40}{1540}\\cos60^\\circ = 1.3\\,\\text{kHz}$',
          w: ['$0.65$ counts only one of the two shifts', '$2.6$ forgets $\\cos60^\\circ$; $2.2$ uses the sine', 'At $90^\\circ$ there would be no shift at all'],
          an: 'One point three kilohertz. Zero point six five counts only one of the two shifts. Two point six forgets the cosine, and two point two uses the sine. And this is a pitch you can hear. The doctor just plugs in a loudspeaker: whoosh, whoosh.' } ] },

      { t: 'A bat at work', sub: 'All of it in one small animal', s: [
        { k: 'xq', ctx: 'A bat calls at $50\\,\\text{kHz}$. Sound travels at $343\\,\\text{m s}^{-1}$.', ctxn: 'A bat calls at fifty kilohertz. Sound in air travels at three hundred and forty three metres a second.',
          parts: [
            { q: 'Find the wavelength. Why does the bat not use $2\\,\\text{kHz}$ to find moths of $1\\,\\text{cm}$?', qn: 'Find the wavelength. Why doesn\'t it use two kilohertz to find moths of one centimetre?', m: 2, a: ['A1 $\\lambda = \\dfrac{343}{50\\,000} = 6.9\\,\\text{mm}$', 'B1 At $2\\,\\text{kHz}$ $\\lambda = 17\\,\\text{cm}$: the wave runs round a moth and sends hardly any echo'],
              an: 'Six point nine millimetres, a bit smaller than a moth. At two kilohertz it would be seventeen centimetres. Such a wave runs round the moth, and hardly anything comes back.' },
            { q: 'The echo returns after $12\\,\\text{ms}$. How far away is the moth?', qn: 'The echo returns after twelve milliseconds. How far away is the moth?', m: 2, a: ['M1 $d = \\dfrac{ct}{2}$', 'A1 $d = \\dfrac{343\\times0.012}{2} = 2.1\\,\\text{m}$'], w: '4.1 m is the whole way, there and back.',
              an: 'Half of speed times time: two point one metres. If you got four point one, you forgot the way back.' },
            { q: 'The bat waits for each echo before the next call. How many calls a second are possible at $0.50\\,\\text{m}$?', qn: 'The bat waits for each echo before it calls again. How many calls a second are possible at half a metre?', m: 2, a: ['M1 $t = \\dfrac{2\\times0.50}{343} = 2.9\\,\\text{ms}$', 'A1 $\\dfrac1t = 343$ calls a second'],
              an: 'One metre there and back takes two point nine milliseconds, so about three hundred and forty calls a second. Real bats reach two hundred.' },
            { q: 'Bat and moth approach at $6.0\\,\\text{m s}^{-1}$. By how much is the echo shifted, and which way?', qn: 'They approach each other at six metres a second. By how much is the echo shifted, and which way?', m: 2, a: ['M1 $\\Delta f = 2f\\dfrac vc = 2(50\\,000)\\dfrac{6.0}{343}$', 'A1 $1.7\\,\\text{kHz}$ higher'],
              an: 'Two f v over c, and the angle is zero: one point seven kilohertz, higher, because they approach.' } ] },
        { k: 'sum', p: ['A lens sorts by spacing: $x = f\\lambda/d$', 'Cover a spot, and that pattern is gone', 'Abbe: $d_{\\min} = \\lambda/(2n\\sin\\alpha)$', 'A hologram stores the wave, so each piece shows all', 'Rooms: $T_{60} = 0.161\\,V/A$; add intensities, not decibels', 'Echo: $d = ct/2$, moving: $\\Delta f = 2f\\frac vc\\cos\\theta$'], at: [0, 1, 2, 3, 4, 5],
          n: 'A lens sorts light by spacing. Cover a spot, and that pattern is gone from the picture. What misses the lens can never be seen, and that\'s Abbe\'s limit. A hologram keeps the whole wave, so every piece shows everything. A room rings for its volume over what it swallows, and you never add decibels. And an echo went there and back, so mind the two.' } ] },
    ],
  });
})();
