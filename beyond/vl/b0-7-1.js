// BPhO Round 0, 7.1: Waves and standing waves. Video lesson script (format: beyond/FORMAT.md section 7).
// Colours: first wave blue, second wave rose, the sum and the point we watch gold, nodes and answers lime.
(function () {
  const PI = Math.PI, N = (v, d = 4) => String(+v.toFixed(d)), S = v => (v < 0 ? '-' : '+') + N(Math.abs(v));
  // a rope drawn as short pieces whose heights move: y(x) gives an expression in t
  const rope = (x0, x1, n, y, o) => Array.from({ length: n }, (_, i) => { const a = x0 + (x1 - x0) * i / n, b = x0 + (x1 - x0) * (i + 1) / n; return Object.assign({ t: 'line', x1: a, y1: y(a), x2: b, y2: y(b), w: 3.2, dur: .25 }, o && o.step != null ? {} : { at: 0 }, o); });
  // a wave running right (w > 0) or left (w < 0)
  const run = (y0, A, lam, w, ph = 0) => x => `${y0}-${A}*sin(${N(2 * PI * x / lam + ph)}${S(-w)}*t)`;
  const still = (y0, A, lam, ph = 0) => (x0, x1, n = 120) => Array.from({ length: n + 1 }, (_, i) => { const x = x0 + (x1 - x0) * i / n; return [x, y0 - A * Math.sin(2 * PI * (x - x0) / lam + ph)]; });
  // two bumps that meet at u = 3.2 s in every turn of 6.4 s
  const U = '(t-6.4*floor(t/6.4))', bump = (y0, A, c, v) => x => `${A > 0 ? '-' : '+'}${Math.abs(A)}*exp(0-((${N(x, 1)}-${c}-(${v})*${U})/42)^2)`;
  const two = x => `300${bump(300, 90, 130, 109.4)(x)}${bump(300, -90, 830, -109.4)(x)}`;
  // hidden (above the board) until about T seconds in, so that it keeps step with what moves from the start
  const hid = T => `-500*(1-sign(t-${T}))`, late = (f, T) => x => f(x) + hid(T);
  // a filter: a ring with lines at an angle from upright; y may carry an extra expression
  const filter = (x, y, r, deg, o, dy = '') => { const a = (90 - deg) * PI / 180, L = [Object.assign({ t: 'circle', x, y: dy ? `${y}${dy}` : y, r, w: 3 }, o)]; [-.66, -.33, 0, .33, .66].forEach(d => { const h = r * Math.sqrt(1 - d * d) * .94, ox = x + d * r * Math.sin(a), oy = y + d * r * Math.cos(a), ux = h * Math.cos(a), uy = -h * Math.sin(a); L.push(Object.assign({ t: 'line', x1: ox - ux, y1: dy ? `${N(oy - uy, 1)}${dy}` : oy - uy, x2: ox + ux, y2: dy ? `${N(oy + uy, 1)}${dy}` : oy + uy, w: 2.2 }, o)); }); return L; };
  // a string or pipe pattern that swings: shape(x) from -1 to 1
  const swing = (x0, x1, n, y0, A, shape, w, o) => rope(x0, x1, n, x => `${y0}-${N(A * shape((x - x0) / (x1 - x0)), 2)}*cos(${w}*t)`, o);
  const shade = (x0, x1, y0, A, shape, o) => [1, -1].map(s => Object.assign({ t: 'path', pts: Array.from({ length: 61 }, (_, i) => [x0 + (x1 - x0) * i / 60, y0 - s * A * shape(i / 60)]), col: 'dim', w: 1.4, dash: [4, 6] }, o));
  const loops = n => q => Math.sin(n * PI * q);
  const nodes = (x0, x1, y, n, o) => Array.from({ length: n + 1 }, (_, i) => Object.assign({ t: 'circle', x: x0 + (x1 - x0) * i / n, y, r: 5, col: 'lime', fill: 'lime' }, o));
  const grating = Array.from({ length: 41 }, (_, i) => 130 + i * 17.5);

  BVL.add('b0-7-1', {
    title: 'Waves and standing waves',
    intro: 'A rope that is perfectly straight and still remembers two bumps, a third filter that lets light in, and the counting trick that settles every string and every pipe. All without a calculator, as Round 0 wants it.',
    chapters: [
      { t: 'The rope that remembers', sub: 'Two bumps, one straight rope', s: [
        { k: 'draw', h: 'Now you see them',
          n: "Two friends hold a long rope. One flicks a bump upwards. At the same instant, the other flicks a bump downwards. Watch the middle. For one moment, the whole rope is dead straight. Take a photo then, and there's nothing in it. A blink later, out come two bumps. So how does a straight rope know it has two bumps to grow?",
          items: [
            ...rope(90, 870, 78, two, { col: 'gold', at: 0 }),
            { t: 'circle', x: 90, y: 300, r: 9, fill: 'ink', at: 0 }, { t: 'circle', x: 870, y: 300, r: 9, fill: 'ink', at: 0 },
            { t: 'arrow', x1: 130, y1: 175, x2: 230, y2: 175, col: 'blue', at: 1 }, { t: 'text', x: 245, y: 175, s: 'up bump', col: 'blue', at: 1 },
            { t: 'arrow', x1: 830, y1: 430, x2: 730, y2: 430, col: 'rose', at: 2 }, { t: 'text', x: 715, y: 430, s: 'down bump', col: 'rose', al: 'r', at: 2 },
            { t: 'text', x: 480, y: 135, s: 'when they meet: a straight rope', al: 'c', col: 'lime', at: 4 },
            { t: 'text', x: 480, y: 500, s: 'so where are the bumps, and where is the energy?', al: 'c', at: 7 } ] },
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Say why the rope remembers', 'Tell a photo of a wave from a film of one point', 'Work out polarisers, phase and intensity as fractions', 'Solve any string or pipe by counting loops'],
          n: "By the end, that rope will make sense. You'll let light through by adding a filter, and solve any string or pipe by counting loops. No calculator." } ] },

      { t: 'What moves, and what stays', sub: 'One wavelength in one period', s: [
        { k: 'draw', h: 'Watch the gold bead',
          n: "Here's a wave running to the right. Pick one bead. Up, down, up, down. It never goes anywhere. Only the pattern does. While the bead makes one full swing, the pattern moves on by exactly one wavelength. So speed is wavelength over period, or frequency times wavelength.",
          items: [
            ...rope(80, 880, 80, run(290, 60, 260, 2.2), { col: 'blue', at: 0 }),
            { t: 'arrow', x1: 640, y1: 190, x2: 780, y2: 190, col: 'blue', at: 0 }, { t: 'text', x: 625, y: 190, s: 'pattern', col: 'blue', al: 'r', at: 0 },
            { t: 'line', x1: 405, y1: 205, x2: 405, y2: 375, col: 'dim', dash: [5, 6], w: 1.6, at: 1 },
            { t: 'mover', x: 405, y: run(290, 60, 260, 2.2)(405), r: 11, col: 'gold', at: 0 },
            { t: 'text', x: 405, y: 185, s: 'this bead', al: 'c', col: 'gold', at: 1 },
            { t: 'brace', x1: 405, y1: 395, x2: 665, y2: 395, at: 5 }, { t: 'text', x: 535, y: 418, s: 'in one period: $\\lambda$', al: 'c', at: 5 },
            { t: 'text', x: 480, y: 478, s: '$v = \\dfrac{\\lambda}{T} = f\\lambda$', al: 'c', col: 'lime', px: 30, at: 6 } ] },
        { k: 'draw', h: 'Who decides what?',
          n: "The source decides the frequency. The material decides the speed. Here the right half is a heavier rope, so waves crawl along it. But at the join, each side shakes the other, so the frequency can't change. So the wavelength has to shrink. If an option changes the frequency at a boundary, cross it out.",
          items: [
            ...rope(80, 480, 50, x => `290-55*sin(${N(2 * PI * (x - 480) / 230)}-2.4*t)`, { col: 'blue', at: 0 }),
            ...rope(480, 880, 66, x => `290-55*sin(${N(2 * PI * (x - 480) / 115)}-2.4*t)`, { col: 'rose', w: 6, at: 0 }),
            { t: 'line', x1: 480, y1: 190, x2: 480, y2: 390, col: 'dim', dash: [5, 6], w: 1.6, at: 0 },
            { t: 'text', x: 280, y: 180, s: 'light rope: fast', al: 'c', col: 'blue', at: 1 }, { t: 'text', x: 680, y: 180, s: 'heavy rope: slow', al: 'c', col: 'rose', at: 2 },
            { t: 'mover', x: 480, y: '290+55*sin(2.4*t)', r: 10, col: 'gold', at: 0 },
            { t: 'text', x: 480, y: 440, s: 'same frequency at the join', al: 'c', col: 'gold', at: 3 },
            { t: 'brace', x1: 165, y1: 375, x2: 395, y2: 375, at: 4 }, { t: 'brace', x1: 595, y1: 375, x2: 710, y2: 375, at: 4 },
            { t: 'text', x: 280, y: 393, s: '$\\lambda$', al: 'c', at: 4 }, { t: 'text', x: 652, y: 393, s: '$\\lambda$', al: 'c', at: 4 },
            { t: 'text', x: 480, y: 485, s: '$f$ from the source, $v$ from the material, $\\lambda$ follows', al: 'c', col: 'lime', at: 5 } ] },
        { k: 'draw', h: 'A photo and a film',
          n: "Two graphs that look like twins. On the left, the axis along the bottom is distance. It's a photo of the whole rope. So the repeat is the wavelength. On the right, the axis is time. It's a film of one bead. So that repeat is the period. Check the axis before anything else.",
          items: [
            { t: 'arrow', x1: 80, y1: 290, x2: 450, y2: 290, col: 'dim', w: 2, at: 0 }, { t: 'arrow', x1: 80, y1: 400, x2: 80, y2: 150, col: 'dim', w: 2, at: 0 },
            { t: 'path', pts: still(290, 70, 160)(80, 420), col: 'blue', w: 3.4, at: 0 },
            { t: 'arrow', x1: 540, y1: 290, x2: 910, y2: 290, col: 'dim', w: 2, at: 0 }, { t: 'arrow', x1: 540, y1: 400, x2: 540, y2: 150, col: 'dim', w: 2, at: 0 },
            { t: 'path', pts: still(290, 70, 140)(540, 880), col: 'gold', w: 3.4, at: 0 },
            { t: 'text', x: 95, y: 142, s: 'displacement', col: 'dim', px: 17, at: 0 }, { t: 'text', x: 555, y: 142, s: 'displacement', col: 'dim', px: 17, at: 0 },
            { t: 'text', x: 450, y: 415, s: 'distance / m', al: 'r', col: 'blue', at: 1 }, { t: 'text', x: 265, y: 475, s: 'a photo of the whole rope', al: 'c', col: 'blue', at: 2 },
            { t: 'brace', x1: 120, y1: 200, x2: 280, y2: 200, at: 3 }, { t: 'text', x: 200, y: 180, s: '$\\lambda$', al: 'c', at: 3 },
            { t: 'text', x: 910, y: 415, s: 'time / s', al: 'r', col: 'gold', at: 4 }, { t: 'text', x: 725, y: 475, s: 'a film of one bead', al: 'c', col: 'gold', at: 5 },
            { t: 'brace', x1: 575, y1: 200, x2: 715, y2: 200, at: 6 }, { t: 'text', x: 645, y: 180, s: '$T$', al: 'c', at: 6 },
            { t: 'mover', x: '540+28*(t-11*floor(t/11))', y: '290-70*sin(1.2566*(t-11*floor(t/11)))', r: 8, col: 'gold2', at: 5 } ] },
        { k: 'calc', h: 'Two speeds', q: 'A photo of a rope shows crests $0.60\\,\\text{m}$ apart, and an amplitude of $2\\,\\text{cm}$. A film shows each bead taking $0.020\\,\\text{s}$ for one swing. How far does the wave go in one second? How far does a bead travel?',
          qn: 'A photo of a rope shows crests sixty centimetres apart, with an amplitude of two centimetres. Each bead takes nought point nought two seconds for one swing. How far do the wave and one bead each travel in a second?',
          fig: [
            ...rope(590, 920, 44, x => `270-50*sin(${N(2 * PI * (x - 590) / 165)}-2*t)`, { col: 'blue' }),
            { t: 'mover', x: 755, y: `270-50*sin(${N(2 * PI)}-2*t)`, r: 10, col: 'gold', at: 0 },
            { t: 'text', x: 755, y: 385, s: 'the bead: $4A$ in each period', al: 'c', col: 'gold', step: 1 },
            { t: 'text', x: 755, y: 165, s: 'the pattern: $\\lambda$ in each period', al: 'c', col: 'blue', step: 0 } ],
          steps: [
            { s: '$v = \\dfrac{\\lambda}{T} = \\dfrac{0.60}{0.020} = \\dfrac{60}{2} = 30\\,\\text{m s}^{-1}$', why: 'top and bottom times 100', n: 'The photo gives the wavelength, the film the period. Divide: sixty over two, thirty metres in a second.' },
            { s: 'Bead: $4\\times2 = 8\\,\\text{cm}$ per period', why: 'up, back, down, back', n: 'Now the bead. Up, back, down, back: four amplitudes, eight centimetres, in each period.' },
            { s: '$50\\times8 = 400\\,\\text{cm} = 4\\,\\text{m}$', why: '$1/0.020 = 50$ periods a second', n: "Fifty periods in a second, so that's four metres. And it's never more than two centimetres from home. I know people like that." } ] },
        { k: 'q', q: 'The wave travels to the right. At this instant, point P is moving',
          qn: 'This wave travels to the right. At this instant, which way is point P moving?',
          o: ['up', 'down', 'to the right', 'not at all'], c: 1, a: 'Down',
          fig: [
            { t: 'line', x1: 580, y1: 280, x2: 930, y2: 280, col: 'dim', w: 1.6 },
            { t: 'path', pts: still(280, 75, 200)(600, 920), col: 'blue', w: 3.4 },
            { t: 'circle', x: 800, y: 280, r: 9, fill: 'gold', col: 'gold' }, { t: 'text', x: 822, y: 304, s: 'P', col: 'gold', px: 24, al: 'c' },
            { t: 'arrow', x1: 690, y1: 165, x2: 810, y2: 165, col: 'blue' } ],
          w: ['Slide the picture to the right: P gets what is now on its left', 'That is a trough, so P is on its way down', '"To the right" is the pattern, never the rope'],
          an: "Down. Slide the picture to the right. P is about to get whatever is now on its left, and that's a trough. The crest on the right has already gone past." } ] },

      { t: 'Fractions of a turn', sub: 'Phase, and a graph that fools people', s: [
        { k: 'draw', h: 'Two corks, a quarter of a wave apart',
          n: "Two corks float on a pond, a quarter of a wavelength apart. The second does the same swing, a little late. Draw each swing as an arrow going round a clock. One swing is one turn. A quarter of a wavelength apart means a quarter of a turn late. Ninety degrees. That's phase: the same fraction, of a turn instead of a wavelength.",
          items: [
            ...rope(60, 560, 56, run(300, 50, 280, 1.6), { col: 'blue', at: 0 }),
            { t: 'mover', x: 200, y: run(300, 50, 280, 1.6)(200), r: 12, col: 'gold', at: 0 }, { t: 'mover', x: 270, y: run(300, 50, 280, 1.6)(270), r: 12, col: 'rose', at: 0 },
            { t: 'brace', x1: 200, y1: 385, x2: 270, y2: 385, at: 0 }, { t: 'text', x: 235, y: 412, s: '$\\lambda/4$', al: 'c', at: 0 },
            { t: 'circle', x: 760, y: 290, r: 110, col: 'dim', w: 1.6, at: 2 },
            { t: 'arrow', x1: 760, y1: `290${hid(8.3)}`, x2: `760+110*cos(1.6*t-${N(2 * PI * 200 / 280)})`, y2: `290-110*sin(${N(2 * PI * 200 / 280)}-1.6*t)${hid(8.3)}`, col: 'gold', at: 0 },
            { t: 'arrow', x1: 760, y1: `290${hid(8.3)}`, x2: `760+110*cos(1.6*t-${N(2 * PI * 270 / 280)})`, y2: `290-110*sin(${N(2 * PI * 270 / 280)}-1.6*t)${hid(8.3)}`, col: 'rose', at: 0 },
            { t: 'text', x: 760, y: 430, s: 'always a quarter of a turn', al: 'c', at: 4 },
            { t: 'text', x: 480, y: 480, s: '$\\Delta\\phi = \\dfrac{d}{\\lambda}\\times360^\\circ$', al: 'c', col: 'lime', px: 27, at: 6 } ] },
        { k: 'q', q: 'A loudspeaker sounds at $170\\,\\text{Hz}$. Sound travels at $340\\,\\text{m s}^{-1}$. Two microphones stand in line with it, $0.50\\,\\text{m}$ apart. Their phase difference is',
          qn: 'A loudspeaker sounds at a hundred and seventy hertz. Sound goes at three hundred and forty metres per second. Two microphones stand in line with it, half a metre apart. What is their phase difference?',
          o: ['$45^\\circ$', '$180^\\circ$', '$90^\\circ$', '$120^\\circ$'], c: 2, a: '$90^\\circ$',
          fig: [
            { t: 'art', x: 620, y: 290, paths: [{ d: 'M-30 -18L-12 -18L14 -44L14 44L-12 18L-30 18Z', fill: 'dim' }] },
            { t: 'line', x1: '650+100*(t-2.8*floor(t/2.8))', y1: 235, x2: '650+100*(t-2.8*floor(t/2.8))', y2: 325, col: 'blue', w: 3, at: 0 }, { t: 'text', x: 755, y: 200, s: 'a crest of the sound', al: 'c', col: 'blue', px: 18 },
            { t: 'circle', x: 800, y: 290, r: 10, fill: 'gold', col: 'gold' }, { t: 'circle', x: 870, y: 290, r: 10, fill: 'rose', col: 'rose' },
            { t: 'brace', x1: 800, y1: 345, x2: 870, y2: 345 }, { t: 'text', x: 835, y: 370, s: '$0.50\\,\\text{m}$', al: 'c' } ],
          w: ['$\\lambda = 340/170 = 2\\,\\text{m}$', 'Half a metre is a quarter of that: a quarter turn', '$180^\\circ$ would need a whole metre'],
          an: "Ninety degrees. The wavelength is two metres, and half a metre is a quarter of it. So it's a quarter of a turn." },
        { k: 'draw', h: 'Where is the air squeezed?',
          n: "Now sound. These are slices of air, each swinging along the direction the sound travels. So it's longitudinal. Underneath, I plot how far each slice has moved to the right. Where is the air most squeezed? Most people say at the crest. It's where the curve falls through zero. Just before it, slices have moved right. Just after it, they've moved left. So they crowd in between.",
          items: [
            ...grating.map(x => ({ t: 'line', x1: `${x}+24*sin(${N(2 * PI * (x - 130) / 280)}-1.3*t)`, y1: 120, x2: `${x}+24*sin(${N(2 * PI * (x - 130) / 280)}-1.3*t)`, y2: 215, col: 'blue', w: 2.2, dur: .3, at: 0 })),
            { t: 'arrow', x1: 130, y1: 375, x2: 860, y2: 375, col: 'dim', w: 1.8, at: 3 },
            ...rope(130, 830, 76, late(run(375, 65, 280, 1.3, -2 * PI * 130 / 280), 8), { col: 'gold', at: 0 }),
            { t: 'text', x: 130, y: 452, s: 'moved to the right', col: 'gold', px: 18, at: 3 }, { t: 'text', x: 868, y: 452, s: 'position', col: 'dim', px: 17, al: 'r', at: 3 },
            ...[0, 1].map(i => ({ t: 'line', x1: `${270 + 280 * i}+${N(280 * 1.3 / 2 / PI)}*t-280*floor((${140}+${N(280 * 1.3 / 2 / PI)}*t)/280)`, y1: `225${hid(18.5)}`, x2: `${270 + 280 * i}+${N(280 * 1.3 / 2 / PI)}*t-280*floor((${140}+${N(280 * 1.3 / 2 / PI)}*t)/280)`, y2: `375${hid(18.5)}`, col: 'rose', dash: [5, 6], w: 2, at: 0 })),
            { t: 'text', x: 480, y: 505, s: 'squeezed where the curve falls through zero', al: 'c', col: 'rose', at: 6 } ] } ] },

      { t: 'The filter that lets light in', sub: 'Polarisation and brightness', s: [
        { k: 'draw', h: 'Add a filter, get more light',
          n: "Light from a lamp swings every way at once. This filter passes only the upright part, half the brightness. This second filter passes only the sideways part. There isn't any, so it's dark. Now slide a third filter in between, at forty five degrees. And light comes out of the far side! I added something that blocks light, and got more.",
          items: [
            { t: 'flow', pts: [[40, 280], [180, 280]], speed: 90, n: 7, col: 'gold2', r: 5, at: 0 }, { t: 'text', x: 100, y: 240, s: '$I_0$', al: 'c', col: 'gold2', at: 0 },
            ...filter(250, 280, 66, 0, { col: 'blue', at: 1 }), { t: 'text', x: 250, y: 378, s: 'upright', al: 'c', col: 'blue', at: 1 },
            { t: 'flow', pts: [[325, 280], [400, 280]], speed: 90, n: 4, col: 'gold2', r: 4.4, at: 1 }, { t: 'text', x: 362, y: 240, s: '$\\tfrac12I_0$', al: 'c', col: 'gold2', at: 1 },
            { t: 'flow', pts: [[400, 280], [660, 280]], speed: 90, n: 12, col: 'gold2', r: 4.4, at: 1, until: 4 },
            ...filter(740, 280, 66, 90, { col: 'rose', at: 2 }), { t: 'text', x: 740, y: 378, s: 'sideways', al: 'c', col: 'rose', at: 2 },
            { t: 'text', x: 870, y: 280, s: 'dark', al: 'c', col: 'dim', at: 3, until: 5 },
            ...filter(495, 280, 66, 45, { col: 'lime', at: 4 }, '-260*exp(0-2.4*t)'), { t: 'text', x: 495, y: 378, s: '$45^\\circ$', al: 'c', col: 'lime', at: 4 },
            { t: 'flow', pts: [[570, 280], [665, 280]], speed: 90, n: 5, col: 'gold2', r: 3.8, at: 5 }, { t: 'flow', pts: [[815, 280], [935, 280]], speed: 90, n: 6, col: 'gold2', r: 3.2, at: 5 },
            { t: 'text', x: 480, y: 470, s: 'more filters, more light', al: 'c', col: 'gold', at: 6 } ] },
        { k: 'draw', h: 'Split the swing like a force',
          n: "Here's the filter's direction. The light arrives swinging at an angle theta to it. Split that swing, just as you'd split a force. The part along the filter, A cosine theta, gets through. And brightness goes as amplitude squared, so the intensity is multiplied by cos squared theta. At forty five degrees, that's exactly a half. So our three filters give a half, three times over. One eighth of the light.",
          items: [
            { t: 'line', x1: 260, y1: 480, x2: 260, y2: 130, col: 'blue', w: 4, at: 0 }, { t: 'text', x: 246, y: 138, s: 'filter', col: 'blue', al: 'r', at: 0 },
            { t: 'arrow', x1: 260, y1: 420, x2: 430, y2: 250, col: 'gold', w: 4, at: 1 }, { t: 'text', x: 444, y: 242, s: '$A$', col: 'gold', at: 1 },
            { t: 'angle', x: 260, y: 420, r: 62, a0: PI / 4, a1: PI / 2, col: 'dim', at: 1 }, { t: 'text', x: 290, y: 338, s: '$\\theta$', al: 'c', at: 1 },
            { t: 'line', x1: 430, y1: 250, x2: 260, y2: 250, col: 'dim', dash: [6, 6], w: 1.8, at: 3 },
            { t: 'arrow', x1: 260, y1: 420, x2: 260, y2: 250, col: 'lime', w: 5, at: 3 }, { t: 'text', x: 244, y: 320, s: '$A\\cos\\theta$', col: 'lime', al: 'r', at: 3 },
            { t: 'text', x: 560, y: 190, s: '$I \\propto A^2$', px: 28, at: 4 }, { t: 'text', x: 560, y: 260, s: '$I = I_0\\cos^2\\theta$', px: 30, col: 'lime', at: 4 },
            { t: 'text', x: 560, y: 340, s: '$\\cos^2 45^\\circ = \\tfrac12$', px: 24, at: 5 },
            { t: 'text', x: 560, y: 420, s: '$\\tfrac12\\times\\tfrac12\\times\\tfrac12 = \\tfrac18$', px: 30, col: 'gold', at: 6 } ] },
        { k: 'q', q: 'Light from a lamp, of intensity $I_0$, goes through two filters set at $60^\\circ$ to each other. What comes out?',
          qn: 'Light from a lamp goes through two filters, set at sixty degrees to each other. What fraction of the intensity comes out?',
          o: ['$\\tfrac14I_0$', '$\\tfrac38I_0$', '$\\tfrac12I_0$', '$\\tfrac18I_0$'], c: 3, a: '$\\tfrac18I_0$',
          fig: [{ t: 'flow', pts: [[570, 290], [618, 290]], speed: 60, n: 3, col: 'gold2', r: 5 }, ...filter(680, 290, 54, 0, { col: 'blue' }), { t: 'flow', pts: [[742, 290], [786, 290]], speed: 60, n: 3, col: 'gold2', r: 4 }, ...filter(848, 290, 54, 60, { col: 'rose' }), { t: 'text', x: 848, y: 375, s: '$60^\\circ$', al: 'c', col: 'rose' }],
          w: ['First filter: unpolarised light is halved', 'Second: $\\cos^260^\\circ = \\tfrac14$', '$\\tfrac14$ forgets the first, $\\tfrac38$ uses $\\cos^230^\\circ$'],
          an: 'One eighth. The first filter halves light from a lamp. Then cos sixty is a half, squared is a quarter. Half of a quarter is an eighth.' },
        { k: 'draw', h: 'Farther away, spread thinner',
          n: "A small siren sends its power out in all directions. At twice the distance, the same power is spread over a sphere with four times the area. So the intensity drops to a quarter. But intensity is amplitude squared. So the amplitude drops only to a half. Three times as far: a ninth, and a third.",
          items: [
            { t: 'circle', x: 250, y: 310, r: 8, fill: 'gold', col: 'gold', at: 0 },
            ...[0, 1, 2, 3].map(i => ({ t: 'circle', x: 250, y: 310, r: `10+50*(t/1.3+${i}-4*floor((t/1.3+${i})/4))`, col: 'blue', w: 1.8, at: 0 })),
            { t: 'line', x1: 250, y1: 310, x2: 345, y2: 310, col: 'ink', w: 2, at: 1 }, { t: 'text', x: 322, y: 290, s: '$r$', al: 'c', at: 1 },
            { t: 'line', x1: 345, y1: 310, x2: 440, y2: 310, col: 'ink', w: 2, at: 1 }, { t: 'text', x: 418, y: 290, s: '$2r$', al: 'c', at: 1 },
            { t: 'circle', x: 345, y: 310, r: 4, fill: 'ink', at: 1 }, { t: 'circle', x: 440, y: 310, r: 4, fill: 'ink', at: 1 },
            { t: 'text', x: 540, y: 170, s: '$I = \\dfrac{P}{4\\pi r^2}$', px: 27, at: 1 },
            { t: 'text', x: 540, y: 255, s: 'twice as far: $I$ falls to $\\tfrac14$', col: 'blue', px: 22, at: 2 }, { t: 'text', x: 540, y: 315, s: 'and $A$ falls to $\\tfrac12$', col: 'gold', px: 22, at: 4 },
            { t: 'text', x: 540, y: 390, s: '3 times as far: $\\tfrac19$ and $\\tfrac13$', col: 'lime', px: 22, at: 5 } ] } ] },

      { t: 'When waves meet', sub: 'The rope explained, and waves that stand', s: [
        { k: 'draw', h: 'The rope again',
          n: "The rule is simple. Where waves overlap, add the displacements. Up plus down is nothing, so the rope goes straight. But look at how it moves. In the up bump, the front is rising and the back is falling. The down bump is flipped, and runs the other way. Two reversals, so the rope moves the same way. So the shapes cancel, and the velocities add. At that instant the straight rope is moving at double speed. All the energy is motion. That's what it remembers.",
          items: [
            { t: 'text', x: 60, y: 150, s: 'up bump', col: 'blue', px: 18, at: 0 }, { t: 'arrow', x1: 60, y1: 175, x2: 140, y2: 175, col: 'blue', w: 2.4, at: 0 },
            { t: 'path', pts: Array.from({ length: 101 }, (_, i) => { const x = 200 + 5.6 * i; return [x, 205 - 75 * Math.exp(-(((x - 480) / 75) ** 2))]; }), col: 'blue', w: 3.4, at: 0 },
            { t: 'arrow', x1: 540, y1: 165, x2: 540, y2: 112, col: 'lime', at: 4 }, { t: 'arrow', x1: 420, y1: 165, x2: 420, y2: 218, col: 'lime', at: 4 },
            { t: 'text', x: 60, y: 290, s: 'down bump', col: 'rose', px: 18, at: 0 }, { t: 'arrow', x1: 140, y1: 315, x2: 60, y2: 315, col: 'rose', w: 2.4, at: 0 },
            { t: 'path', pts: Array.from({ length: 101 }, (_, i) => { const x = 200 + 5.6 * i; return [x, 265 + 75 * Math.exp(-(((x - 480) / 75) ** 2))]; }), col: 'rose', w: 3.4, at: 0 },
            { t: 'arrow', x1: 540, y1: 305, x2: 540, y2: 252, col: 'lime', at: 5.5 }, { t: 'arrow', x1: 420, y1: 305, x2: 420, y2: 358, col: 'lime', at: 5 },
            { t: 'text', x: 60, y: 440, s: 'together', col: 'gold', px: 18, at: 2 }, { t: 'line', x1: 200, y1: 440, x2: 760, y2: 440, col: 'gold', w: 3.6, at: 2 },
            { t: 'arrow', x1: 540, y1: 440, x2: 540, y2: 372, col: 'lime', w: 5, at: 7 }, { t: 'arrow', x1: 420, y1: 440, x2: 420, y2: 508, col: 'lime', w: 5, at: 7 },
            { t: 'text', x: 770, y: 135, s: 'green: how the', col: 'lime', px: 18, at: 4 }, { t: 'text', x: 770, y: 165, s: 'rope moves', col: 'lime', px: 18, at: 4 },
            { t: 'text', x: 790, y: 440, s: 'straight, but', col: 'gold', px: 18, at: 8 }, { t: 'text', x: 790, y: 465, s: 'moving fast', col: 'gold', px: 18, at: 8 } ] },
        { k: 'draw', h: 'Two travellers make one that stands',
          n: "Now send two long waves through each other. Blue goes right, rose goes left. The gold curve underneath is their sum. It doesn't go anywhere. It just breathes. At these points the two always cancel, so the rope never moves. They're called nodes. Halfway between them, the swing is twice as big as either wave. From one node to the next is half a wavelength. And inside one loop, everything swings in step. The next loop does the opposite.",
          items: [
            ...rope(90, 870, 72, run(165, 34, 260, 1.5), { col: 'blue', w: 2.8, at: 0 }), ...rope(90, 870, 72, run(245, 34, 260, -1.5), { col: 'rose', w: 2.8, at: 0 }),
            { t: 'arrow', x1: 880, y1: 165, x2: 930, y2: 165, col: 'blue', at: 1 }, { t: 'arrow', x1: 930, y1: 245, x2: 880, y2: 245, col: 'rose', at: 1 },
            ...rope(90, 870, 72, late(x => `385-${N(68 * Math.sin(2 * PI * x / 260), 2)}*cos(1.5*t)`, 5.7), { col: 'gold', w: 3.6, at: 0 }),
            ...[130, 260, 390, 520, 650, 780].map(x => ({ t: 'circle', x, y: 385, r: 6, col: 'lime', fill: 'lime', at: 5 })),
            { t: 'text', x: 130, y: 480, s: 'node', al: 'c', col: 'lime', at: 6 }, { t: 'text', x: 325, y: 480, s: 'antinode', al: 'c', col: 'gold', at: 7 },
            { t: 'brace', x1: 520, y1: 475, x2: 650, y2: 475, at: 8 }, { t: 'text', x: 585, y: 502, s: '$\\lambda/2$', al: 'c', at: 8 } ] },
        { k: 'q', q: 'A string $0.90\\,\\text{m}$ long vibrates in three loops. What is the phase difference between the points $0.20\\,\\text{m}$ and $0.35\\,\\text{m}$ from one end?',
          qn: 'A string ninety centimetres long vibrates in three loops. What is the phase difference between the points at twenty and at thirty five centimetres from one end?',
          o: ['$180^\\circ$', '$90^\\circ$', '$45^\\circ$', '$0^\\circ$'], c: 0, a: '$180^\\circ$: opposite',
          fig: [
            ...shade(590, 920, 280, 62, loops(3)), ...swing(590, 920, 42, 280, 62, loops(3), 3, { col: 'gold' }), ...nodes(590, 920, 280, 3),
            { t: 'mover', x: 663.3, y: `280-${N(62 * Math.sin(3 * PI * 20 / 90))}*cos(3*t)`, r: 9, col: 'blue', at: 0 }, { t: 'mover', x: 718.3, y: `280-${N(62 * Math.sin(3 * PI * 35 / 90))}*cos(3*t)`, r: 9, col: 'rose', at: 0 } ],
          w: ['Each loop is $0.30\\,\\text{m}$: one node lies between the points', 'One node between them: opposite', '$90^\\circ$ is right for a travelling wave, where $\\lambda = 0.60\\,\\text{m}$'],
          an: "A hundred and eighty. Each loop is thirty centimetres, so one node lies between the points. Neighbouring loops, always opposite. Ninety would be right for a travelling wave. Here it's only ever in step or opposite, so count nodes." } ] },

      { t: 'Strings and pipes', sub: 'Count the loops', s: [
        { k: 'draw', h: 'A string has to fit',
          n: "Fix a string at both ends, and there must be a node at each end. So the length holds a whole number of loops. One loop, and the length is half a wavelength. Two loops, and it's a whole one. Three, and it's one and a half. Same speed each time, so three loops means three times the frequency. They're spaced like the rungs of a ladder. And the gap between two rungs is the lowest note.",
          items: [
            ...[[1, 155, 2, 2], [2, 275, 4, 3], [3, 395, 6, 4]].flatMap(([n, y, w, at]) => [...shade(150, 620, y, 42, loops(n), { at }), ...swing(150, 620, 48, y, 42, loops(n), w * .8, { col: 'blue', at }), ...nodes(150, 620, y, n, { at })]),
            { t: 'text', x: 120, y: 155, s: '1', al: 'c', px: 24, at: 2 }, { t: 'text', x: 120, y: 275, s: '2', al: 'c', px: 24, at: 3 }, { t: 'text', x: 120, y: 395, s: '3', al: 'c', px: 24, at: 4 },
            { t: 'text', x: 660, y: 155, s: '$L = \\tfrac12\\lambda,\\quad f_1$', at: 2, px: 22 }, { t: 'text', x: 660, y: 275, s: '$L = \\lambda,\\quad 2f_1$', at: 3, px: 22 }, { t: 'text', x: 660, y: 395, s: '$L = \\tfrac32\\lambda,\\quad 3f_1$', at: 4, px: 22 },
            { t: 'text', x: 480, y: 500, s: '$f_n = \\dfrac{nv}{2L}$, and the gap is $f_1$', al: 'c', col: 'lime', px: 22, at: 7 } ] },
        { k: 'calc', h: 'Two neighbours tell all', q: 'A string $0.50\\,\\text{m}$ long gives standing waves at $360\\,\\text{Hz}$ and $450\\,\\text{Hz}$, and nothing in between. Find the speed of waves on it. A finger now rests a quarter of the way along. What is the lowest note?',
          qn: 'A string half a metre long gives standing waves at three hundred and sixty and at four hundred and fifty hertz, with nothing in between. How fast are waves on it? Then a finger rests a quarter of the way along. What is the lowest note now?',
          fig: [
            ...shade(590, 920, 280, 52, loops(4), { step: 3 }), ...swing(590, 920, 44, 280, 52, loops(4), 3, { col: 'blue', step: 3 }), ...nodes(590, 920, 280, 4, { step: 3 }),
            { t: 'line', x1: 590, y1: 280, x2: 920, y2: 280, col: 'dim', w: 2 }, { t: 'arrow', x1: 672.5, y1: 170, x2: 672.5, y2: 268, col: 'gold', step: 3 }, { t: 'text', x: 672.5, y: 150, s: 'finger', al: 'c', col: 'gold', step: 3 },
            { t: 'brace', x1: 590, y1: 375, x2: 920, y2: 375 }, { t: 'text', x: 755, y: 400, s: '$0.50\\,\\text{m}$', al: 'c' } ],
          steps: [
            { s: '$f_1 = 450 - 360 = 90\\,\\text{Hz}$', why: 'the gap is the lowest note', n: 'Neighbours on the ladder. The gap is the lowest note: ninety hertz.' },
            { s: 'One loop: $\\lambda = 2L = 1.0\\,\\text{m}$', why: 'one loop is half a wavelength', n: 'The lowest note has one loop, so the wavelength is twice the length. One metre.' },
            { s: '$v = f\\lambda = 90\\,\\text{m s}^{-1}$', why: 'same speed for every note', n: 'Ninety times one: ninety metres per second.' },
            { s: 'Finger at $\\tfrac14L$: 4 loops, $360\\,\\text{Hz}$', why: 'the finger makes a node', n: 'The finger forces a node a quarter of the way along, so the pattern needs four loops at least. Three hundred and sixty hertz.' } ] },
        { k: 'draw', h: 'A pipe has ends of two kinds',
          n: "In a pipe the wave is sound. At an open end, air is free to swing, so you get an antinode. At a closed end it can't move, so you get a node. Open at both ends: half a wavelength fits. Closed at one end: only a quarter fits. So the same length gives a note one octave lower. The next pattern in the closed pipe holds three quarters. Then five. Odd numbers only.",
          items: [
            { t: 'line', x1: 80, y1: 140, x2: 420, y2: 140, w: 4, at: 0 }, { t: 'line', x1: 80, y1: 230, x2: 420, y2: 230, w: 4, at: 0 },
            ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => ({ t: 'mover', x: `${100 + 37.5 * i}+${N(24 * Math.cos(PI * (20 + 37.5 * i) / 340), 2)}*sin(3*t)`, y: 185, r: 6, col: 'blue', at: 1 })),
            ...shade(80, 420, 185, 38, q => Math.cos(PI * q), { at: 3 }), { t: 'text', x: 250, y: 260, s: 'open at both ends: $L = \\lambda/2$', al: 'c', at: 3 },
            { t: 'path', pts: [[880, 140], [540, 140], [540, 230], [880, 230]], w: 4, at: 2 },
            ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => ({ t: 'mover', x: `${556 + 38 * i}+${N(24 * Math.sin(PI / 2 * (16 + 38 * i) / 340), 2)}*sin(1.5*t)`, y: 185, r: 6, col: 'rose', at: 2 })),
            ...shade(540, 880, 185, 38, q => Math.sin(PI / 2 * q), { at: 4 }), { t: 'text', x: 710, y: 260, s: 'closed at one end: $L = \\lambda/4$', al: 'c', at: 4 },
            { t: 'path', pts: [[880, 335], [540, 335], [540, 425], [880, 425]], w: 4, at: 6 },
            ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => ({ t: 'mover', x: `${556 + 38 * i}+${N(20 * Math.sin(1.5 * PI * (16 + 38 * i) / 340), 2)}*sin(4.5*t)`, y: 380, r: 6, col: 'rose', at: 6 })),
            ...shade(540, 880, 380, 38, q => Math.sin(1.5 * PI * q), { at: 6 }), { t: 'text', x: 710, y: 455, s: '$L = 3\\lambda/4$', al: 'c', at: 6 },
            { t: 'text', x: 250, y: 350, s: 'open, open: $f = \\dfrac{v}{2L}\\times1, 2, 3$', al: 'c', col: 'blue', at: 3, px: 21 }, { t: 'text', x: 250, y: 425, s: 'closed, open: $f = \\dfrac{v}{4L}\\times1, 3, 5$', al: 'c', col: 'rose', at: 7.2, px: 21 } ] },
        { k: 'tip', warn: true, h: 'The missing note', wrong: 'A closed pipe sounds at $150\\,\\text{Hz}$, so its next note is $300\\,\\text{Hz}$.',
          p: 'A pipe closed at one end has only odd multiples: $150, 450, 750\\,\\text{Hz}$. The gap is twice the lowest note.',
          n: "A closed pipe's lowest note is a hundred and fifty, so the next is three hundred. No. It skips the even ones. The next is four hundred and fifty. So the gap is twice the lowest note.", strikeAt: 1 },
        { k: 'calc', h: 'What sort of pipe?', q: 'A pipe resonates at $300\\,\\text{Hz}$ and next at $500\\,\\text{Hz}$. Sound travels at $340\\,\\text{m s}^{-1}$. Is the pipe closed at one end? How long is it?',
          qn: 'A pipe resonates at three hundred hertz, and next at five hundred. Sound goes at three hundred and forty metres per second. Is one end closed, and how long is the pipe?',
          fig: [
            { t: 'line', x1: 640, y1: 460, x2: 640, y2: 130, col: 'dim', w: 2 }, { t: 'text', x: 740, y: 130, s: 'frequency / Hz', px: 17, col: 'dim', al: 'c' },
            ...[[100, 413, 2], [300, 319, null], [500, 225, null]].map(([f, y, st]) => Object.assign({ t: 'line', x1: 620, y1: y, x2: 760, y2: y, col: st ? 'lime' : 'gold', w: 4 }, st ? { step: st } : {})),
            { t: 'text', x: 776, y: 319, s: '$300$', col: 'gold' }, { t: 'text', x: 776, y: 225, s: '$500$', col: 'gold' }, { t: 'text', x: 776, y: 413, s: '$100$, lowest', col: 'lime', step: 2 },
            { t: 'brace', x1: 690, y1: 228, x2: 690, y2: 316, step: 0 }, { t: 'text', x: 704, y: 272, s: 'gap $200$', step: 0 }, { t: 'text', x: 632, y: 460, s: '$0$', al: 'r', col: 'dim' } ],
          steps: [
            { s: 'Gap $= 500 - 300 = 200\\,\\text{Hz}$', why: 'always start with the gap', n: 'Start with the gap. Two hundred hertz.' },
            { s: '$300 = 1\\tfrac12\\times200$: one end closed', why: 'whole multiples would mean two open ends', n: "Is three hundred a multiple of it? No, it's one and a half. Halves mean one end is closed." },
            { s: 'Lowest note: $100\\,\\text{Hz}$', why: '$300 = 3\\times100$, $500 = 5\\times100$', n: 'So the lowest note is half the gap, one hundred. These two are three and five times that.' },
            { s: '$L = \\dfrac{\\lambda}{4} = \\dfrac14\\times\\dfrac{340}{100} = 0.85\\,\\text{m}$', why: 'the lowest note holds a quarter wave', n: 'A quarter of three point four metres is eighty five centimetres.' } ] } ] },

      { t: 'Round 0, and one step further', sub: 'Speed, a kitchen and two wires', s: [
        { k: 'tip', h: 'Round 0: kill two options first',
          p: 'Changed frequency at a boundary? Dead. Phase of $90^\\circ$ in a standing wave? Dead. Even multiples in a closed pipe? Dead. Then draw the loops and count.',
          n: "In Round nought, let physics kill options for free. Frequency changed at a boundary? Dead. Ninety degrees in a standing wave? Dead. Even multiples in a closed pipe? Dead. Then draw the loops and count. Twenty seconds." },
        { k: 'q', q: 'In a microwave oven with the turntable out, chocolate melts in spots $6\\,\\text{cm}$ apart. The label says $2.5\\,\\text{GHz}$. What speed does this give for light?',
          qn: 'Take the turntable out of a microwave oven, and chocolate melts in spots six centimetres apart. The label says two point five gigahertz. What speed does that give for light?',
          o: ['$1.5\\times10^8\\,\\text{m s}^{-1}$', '$3.0\\times10^8\\,\\text{m s}^{-1}$', '$6.0\\times10^8\\,\\text{m s}^{-1}$', '$1.5\\times10^{10}\\,\\text{m s}^{-1}$'], c: 1, a: '$3.0\\times10^8\\,\\text{m s}^{-1}$',
          fig: [
            { t: 'rect', x: 600, y: 350, w: 310, h: 46, col: 'gold', fill: 'rgba(120,70,40,.55)' }, ...[645, 755, 865].map(x => ({ t: 'circle', x, y: 373, r: 13, fill: 'rose', col: 'rose' })),
            { t: 'brace', x1: 645, y1: 420, x2: 755, y2: 420 }, { t: 'text', x: 700, y: 444, s: '$6\\,\\text{cm}$', al: 'c' },
            ...shade(590, 920, 240, 60, loops(3)), ...swing(590, 920, 42, 240, 60, loops(3), 3, { col: 'blue' }) ],
          w: ['Spots are antinodes, $\\lambda/2$ apart: $\\lambda = 0.12\\,\\text{m}$', '$c = 2.5\\times10^9\\times0.12 = 3.0\\times10^8$', 'A takes $6\\,\\text{cm}$ as a whole wavelength'],
          an: "Three times ten to the eight. The hot spots are antinodes, half a wavelength apart. So the wavelength is twelve centimetres, and two point five times nought point one two is nought point three. The first option forgot the half. But you know the speed of light, so you'd have smelled that." },
        { k: 'draw', h: 'Two wires tied together',
          n: "A thin wire is tied to a thick one of the same length, with four times the mass per metre. I want a node exactly at the knot. What's shared? The tension, or the knot would fly off. And the frequency. But speed goes as one over the root of the mass per metre, so the thick wire has half the speed. Half the speed means loops half as long. One loop here, so two loops there. Three in all.",
          items: [
            ...shade(100, 480, 270, 62, loops(1), { at: 6 }), ...swing(100, 480, 40, 270, 62, loops(1), 2.6, { col: 'blue', at: 0 }),
            ...shade(480, 860, 270, 31, loops(2), { at: 6 }), ...swing(480, 860, 48, 270, -31, loops(2), 2.6, { col: 'rose', w: 7, at: 0 }),
            { t: 'line', x1: 100, y1: 190, x2: 100, y2: 350, w: 5, at: 0 }, { t: 'line', x1: 860, y1: 190, x2: 860, y2: 350, w: 5, at: 0 },
            { t: 'circle', x: 480, y: 270, r: 9, fill: 'lime', col: 'lime', at: 1 }, { t: 'text', x: 480, y: 203, s: 'node at the knot', al: 'c', col: 'lime', px: 18, at: 1 },
            { t: 'text', x: 290, y: 165, s: 'thin: speed $2v$', al: 'c', col: 'blue', at: 5 }, { t: 'text', x: 670, y: 165, s: 'thick: speed $v$', al: 'c', col: 'rose', at: 5 },
            { t: 'text', x: 480, y: 410, s: 'shared: tension $F$, frequency $f$', al: 'c', col: 'gold', at: 4 }, { t: 'text', x: 480, y: 465, s: '$v = \\sqrt{F/\\mu}$', al: 'c', px: 24, at: 5 } ] },
        { k: 'tip', oly: true, h: 'Ask what is shared',
          p: 'At any join, ask what both sides must agree on. Two ropes: tension and frequency. Light entering glass: frequency. Two resistors in a row: current. Everything else is free to differ, and then it is a ratio.',
          n: "That question opens far more than wires. Light going into glass shares its frequency. Find what both sides must agree on, and the rest is a ratio." },
        { k: 'xq', ctx: 'In the style of Round 0. A string of length $0.60\\,\\text{m}$, fixed at both ends, vibrates in three loops at $150\\,\\text{Hz}$.',
          ctxn: 'One more, in the style of Round nought. A string sixty centimetres long, fixed at both ends, vibrates in three loops at a hundred and fifty hertz.',
          fig: [...shade(590, 920, 430, 55, loops(3)), ...swing(590, 920, 42, 430, 55, loops(3), 3, { col: 'blue' }), ...nodes(590, 920, 430, 3)],
          parts: [
            { q: 'Find the speed of waves on the string.', m: 2, a: ['M1 $\\lambda = \\tfrac23\\times0.60 = 0.40\\,\\text{m}$', 'A1 $v = 150\\times0.40 = 60\\,\\text{m s}^{-1}$'], an: "Three loops in sixty centimetres, so each is twenty, and two of them make a wavelength: forty centimetres. Times a hundred and fifty gives sixty metres per second." },
            { q: 'What is the phase difference between the points $0.10\\,\\text{m}$ and $0.50\\,\\text{m}$ from one end?', qn: 'What is the phase difference between the points at ten and at fifty centimetres?', m: 1, a: ['B1 $0$: two nodes lie between them'], an: 'Nodes sit at twenty and forty, so two nodes lie between them. Flip twice and you are back in step. Zero.' },
            { q: 'The tension is made four times as big. At what frequency does it now vibrate in three loops?', m: 2, a: ['M1 $v\\propto\\sqrt F$, so $v$ doubles', 'A1 same $\\lambda$, so $f = 300\\,\\text{Hz}$'], an: 'Speed goes as the root of the tension, so it doubles. The loops are the same length, so the frequency doubles too. Three hundred hertz.' } ] },
        { k: 'sum', h: 'What to keep',
          p: ['One wavelength in one period: $v = f\\lambda$; the source keeps $f$', 'Phase is a fraction of a turn: $d/\\lambda$', 'Filters: one half first, then $\\cos^2\\theta$; $I\\propto A^2$', 'Nodes are $\\lambda/2$ apart; phase is $0^\\circ$ or $180^\\circ$', 'The gap $v/2L$ settles every string and pipe', 'The straight rope remembers, because it is moving'],
          n: "One wavelength in each period, and the source keeps the frequency. Phase is a fraction of a turn. The first filter takes half, and after that it's cos squared. The gap between neighbours settles every string and every pipe. And that straight rope? It remembers because it's moving." } ] },
    ],
  });
})();
