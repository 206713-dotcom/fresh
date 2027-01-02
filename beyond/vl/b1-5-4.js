// BPhO Round 1, 5.4 Interference, gratings and thin films. Video lesson script (format: beyond/FORMAT.md section 7).
// Colours: first wave blue, second gold, third rose, extra path and results lime.
(function () {
  const loop = (T, o) => `(t+${o || 0}-${T}*floor((t+${o || 0})/${T}))`, GL = 'rgba(120,180,240,.20)';
  // three arrows, each turned by F from the last, folding and unfolding
  const F3 = '(pi*(1-cos(0.085*t)))', A3 = 105, X3 = 250, Y3 = 320, c3 = `${A3}*cos(${F3})`, s3 = `${A3}*sin(${F3})`;
  // many small arrows along a slit: an arc of fixed length 300 that bends until it closes
  const PHI = '(0.02+7*(1-exp(-0.2*t)))', KA = `(${PHI}/300)`, node = s => [`250+sin(${KA}*(${s}))/${KA}`, `400-(1-cos(${KA}*(${s})))/${KA}`];
  const chain = Array.from({ length: 10 }, (_, i) => { const a = node(-150 + 30 * i), b = node(-120 + 30 * i); return { t: 'arrow', x1: a[0], y1: a[1], x2: b[0], y2: b[1], col: i % 2 ? 'gold' : 'blue', w: 3.4, hs: 9, at: 1 }; });
  // a pulse on a light rope meets a heavy rope at x = 520: one third comes back upside down
  const U = loop(6.5), g1 = (x, c, w) => `exp(-(((${x})-(${c}))/${w})^2)`;
  const rope = x => x <= 520 ? `290-66*${g1(x, `150+130*${U}`, 30)}+22*${g1(x, `890-130*${U}`, 30)}` : `290-44*${g1(x, `520+65*(${U}-2.846)`, 15)}`;
  const ropes = [].concat(Array.from({ length: 44 }, (_, i) => [80 + 10 * i, 90 + 10 * i]), Array.from({ length: 36 }, (_, i) => [520 + 10 * i, 530 + 10 * i])).map(([a, b]) => ({ t: 'line', x1: a, y1: rope(a), x2: b, y2: rope(b === 530 || a >= 520 ? b : b), col: a < 520 ? 'blue' : 'gold', w: a < 520 ? 3 : 7, at: 1, dur: .1 }));
  // an octagon of arrows
  const oct = Array.from({ length: 8 }, (_, i) => { const p = k => [215 + 52 * Math.cos(k * Math.PI / 4 + Math.PI / 8), 400 - 52 * Math.sin(k * Math.PI / 4 + Math.PI / 8)]; return [p(i), p(i + 1)]; });
  // the Michelson mirror, in steps of half a wavelength
  const M = '(2-2*cos(0.5*t))';
  // a source climbing over the sea: drawn angle 20 to 40 degrees
  const UP = '(0.5-0.5*cos(0.32*t))', TH = `((20+20*${UP})*pi/180)`, RX = `(690-200/tan(${TH}))`;

  BVL.add('b1-5-4', {
    title: 'Interference, gratings and thin films',
    intro: 'How to measure a wave of light with a school ruler, and the two questions that settle every interference problem: how much later does the second wave arrive, and was it turned upside down?',
    chapters: [
      { t: 'A ruler that measures light', sub: 'Something you can do on a kitchen table', s: [
        { k: 'draw', h: 'Skim the marks',
          n: "Here's an ordinary steel ruler, with a mark every millimetre. Shine a laser along it, so low that the beam only just skims the marks. Keep it out of everyone's eyes. There's a wall four metres away. You expect one spot, the mirror reflection. You get a ladder of spots, climbing the wall. And from their heights you can work out the length of one wave of light. It's about a fifteen hundredth of a millimetre.",
          items: [
            { t: 'rect', x: 120, y: 420, w: 420, h: 24, col: 'ink', fill: 'rgba(240,244,232,.10)', at: 0 }, ...Array.from({ length: 20 }, (_, i) => ({ t: 'line', x1: 140 + 20 * i, y1: 420, x2: 140 + 20 * i, y2: i % 5 ? 429 : 436, col: 'ink', w: 2, at: 0 })), { t: 'text', x: 330, y: 470, s: 'steel ruler, marks $1\\,\\text{mm}$ apart', al: 'c', col: 'dim', at: 0 },
            { t: 'line', x1: 60, y1: 352, x2: 340, y2: 418, col: 'rose', w: 4, at: 1 }, { t: 'flow', pts: [[60, 352], [340, 418]], speed: 120, n: 6, col: 'rose', at: 1 }, { t: 'text', x: 60, y: 326, s: 'laser', col: 'rose', at: 1 },
            { t: 'line', x1: 840, y1: 110, x2: 840, y2: 460, col: 'ink', w: 5, at: 3 }, { t: 'text', x: 822, y: 130, s: 'wall', al: 'r', col: 'dim', at: 3 },
            { t: 'line', x1: 340, y1: 418, x2: 836, y2: 330, col: 'rose', w: 2.4, at: 4 }, { t: 'circle', x: 838, y: 330, r: 8, col: 'rose', fill: 'rose', at: 4 }, { t: 'text', x: 858, y: 330, s: 'mirror', col: 'rose', px: 18, at: 4 },
            ...[[252, '1'], [203, '2'], [164, '3']].flatMap(([y, s], i) => [{ t: 'line', x1: 340, y1: 418, x2: 836, y2: y, col: 'gold', w: 2, at: 5 + i * .25 }, { t: 'circle', x: 838, y, r: 8, col: 'gold', fill: 'gold', at: 5 + i * .25 }, { t: 'text', x: 858, y, s, col: 'gold', at: 5 + i * .25 }]),
            { t: 'text', x: 300, y: 160, s: '$\\lambda \\approx \\dfrac{1}{1500}\\,\\text{mm}$', al: 'c', col: 'lime', px: 28, at: 7 } ] },
        { k: 'pts', h: 'By the end you can',
          p: ['Add waves as arrows, for any number of slits', 'Handle light that comes in at an angle', 'Say what a grating can split, and why', 'Count flips in films and find a thickness', 'Use moving mirrors, and the sea as a mirror'],
          n: "Two questions will do it. How much later does the second wave arrive? And was it turned upside down?" } ] },

      { t: 'A wave is an arrow', sub: 'Nose to tail, then square', s: [
        { k: 'draw', h: 'Two waves, one arrow each',
          n: "Let an arrow turn steadily. Its height goes up and down, and that's the wave. A second wave, a bit late, has its arrow turned back a bit. You could add them with a page of trigonometry. Or put the arrows nose to tail, and there's the total. Its length is the amplitude. Square that for the intensity. One whole wavelength late means one whole turn.",
          items: [
            { t: 'phasor', x: 210, y: 300, r: 130, w: 1.1, ph: [{ a: .55, p: 0, col: 'blue' }], wave: { x: 400, w: 470, cyc: 2 }, at: 0, until: 2 },
            { t: 'phasor', x: 210, y: 300, r: 130, w: 1.1, ph: [{ a: .55, p: 0, col: 'blue' }, { a: .55, p: -1.2, col: 'gold' }], wave: { x: 400, w: 470, cyc: 2 }, at: 2, until: 4 },
            { t: 'phasor', x: 210, y: 300, r: 130, w: 1.1, ph: [{ a: .9079, p: -.6, col: 'lime' }], wave: { x: 400, w: 470, cyc: 2 }, at: 4 },
            { t: 'phasor', x: 210, y: 300, r: 130, w: 1.1, ph: [{ a: .55, p: 0, col: 'blue' }, { a: .55, p: -1.2, col: 'gold' }], wave: { x: 400, w: 470, cyc: 2 }, at: 4 },
            { t: 'arrow', x1: '210+71.5*cos(1.1*t)', y1: '300-71.5*sin(1.1*t)', x2: '210+71.5*cos(1.1*t)+71.5*cos(1.1*t-1.2)', y2: '300-71.5*sin(1.1*t)-71.5*sin(1.1*t-1.2)', col: 'gold', w: 3.2, at: 4 }, { t: 'text', x: 635, y: 150, s: 'total', al: 'c', col: 'lime', at: 4 },
            { t: 'text', x: 635, y: 462, s: 'length = amplitude, length$^2$ = intensity', al: 'c', col: 'lime', px: 22, at: 6 },
            { t: 'text', x: 635, y: 508, s: '$\\phi = 2\\pi\\times\\dfrac{\\text{path difference}}{\\lambda}$', al: 'c', px: 20, at: 7 } ] },
        { k: 'draw', h: 'Three slits, three arrows',
          n: "Three slits. Straight ahead the arrows line up: three times the length, nine times the intensity. Now walk along the screen. Each arrow turns by the same angle from the last one. At a third of a turn they close into a triangle, and it's dark. At half a turn, two cancel and one is left over, a small bright fringe. When the arrows close up, the light has gone.",
          items: [
            { t: 'arrow', x1: `${X3}-${A3 / 2}-${c3}`, y1: `${Y3}-${s3}`, x2: X3 - A3 / 2, y2: Y3, col: 'blue', w: 4.5, at: 0 }, { t: 'arrow', x1: X3 - A3 / 2, y1: Y3, x2: X3 + A3 / 2, y2: Y3, col: 'gold', w: 4.5, at: 0 }, { t: 'arrow', x1: X3 + A3 / 2, y1: Y3, x2: `${X3}+${A3 / 2}+${c3}`, y2: `${Y3}-${s3}`, col: 'rose', w: 4.5, at: 0 },
            { t: 'text', x: 250, y: 470, s: 'watch them close up', al: 'c', col: 'dim', at: 1 },
            { t: 'graph', x: 540, y: 170, w: 350, h: 260, xr: [0, 1], yr: [0, 10], fns: [{ f: '(1+2*cos(2*pi*x))^2', col: 'lime' }], xt: [[.333, 'λ/3'], [.5, 'λ/2'], [.667, '2λ/3'], [1, 'λ']], yt: [[1, 'I'], [9, '9I']], trace: { f: 0, x: '(1-cos(0.085*t))/2' }, at: 0, dur: 1.2 },
            { t: 'text', x: 556, y: 142, s: 'intensity', px: 17, col: 'dim', at: 0 }, { t: 'text', x: 905, y: 482, s: 'path step from slit to slit', px: 17, al: 'r', col: 'dim', at: 0 },
            { t: 'text', x: 656, y: 335, s: 'dark', al: 'c', col: 'rose', at: 4 }, { t: 'text', x: 715, y: 370, s: '$I$', al: 'c', col: 'lime', at: 5 } ] },
        { k: 'q', q: 'Four equal slits. At one point the path step from slit to slit is $\\tfrac14\\lambda$, and it is dark. Now cover one slit. Each slit alone gives $I$. The intensity there is',
          qn: 'Four equal slits. At one point on the screen the path step from slit to slit is a quarter of a wavelength, and it is dark. Now cover one of the slits. Each slit alone gives an intensity I. What is the intensity at that point now?',
          o: ['$0$', '$I$', '$3I$', '$9I$'], c: 1, a: '$I$: as bright as one slit',
          fig: [{ t: 'arrow', x1: 680, y1: 380, x2: 820, y2: 380, col: 'blue', w: 5 }, { t: 'arrow', x1: 820, y1: 374, x2: 820, y2: 240, col: 'gold', w: 5 }, { t: 'arrow', x1: 814, y1: 234, x2: 680, y2: 234, col: 'rose', w: 5 }, { t: 'arrow', x1: 674, y1: 240, x2: 674, y2: 374, col: 'violet', w: 5 }],
          w: ['A quarter wave is a quarter turn: the four arrows make a closed square', 'Take one away: the other three add up to its exact opposite', '$3I$ adds intensities; $9I$ needs three arrows in line'],
          an: "I. A quarter of a turn each time, so the arrows make a closed square. Take one side away, and the gap is one arrow long. So you made a dark place brighter by blocking light." } ] },

      { t: 'Light that comes in at an angle', sub: 'And how the ruler works', s: [
        { k: 'draw', h: 'Two slits, tilted light',
          n: "Round 1 likes to tilt things. So let the light come in at an angle i. It reaches the top slit first. The lower one has this much further to come: d sine i. Now follow the light out at an angle theta. Here it's the top wave that goes further, by d sine theta. Take one from the other, and that's the path difference. If theta equals i, it's zero. So the middle of the pattern lies straight along the beam.",
          items: [
            { t: 'line', x1: 400, y1: 110, x2: 400, y2: 222, col: 'ink', w: 7, at: 0 }, { t: 'line', x1: 400, y1: 238, x2: 400, y2: 382, col: 'ink', w: 7, at: 0 }, { t: 'line', x1: 400, y1: 398, x2: 400, y2: 515, col: 'ink', w: 7, at: 0 },
            { t: 'line', x1: 90, y1: 117, x2: 400, y2: 230, col: 'blue', w: 3, at: 1 }, { t: 'line', x1: 90, y1: 277, x2: 400, y2: 390, col: 'gold', w: 3, at: 1 }, { t: 'flow', pts: [[90, 117], [400, 230]], speed: 60, n: 6, col: 'blue', at: 2 }, { t: 'flow', pts: [[90, 277], [400, 390]], speed: 60, n: 6, col: 'gold', at: 2 },
            { t: 'line', x1: 240, y1: 230, x2: 392, y2: 230, col: 'dim', w: 1.6, dash: [6, 6], at: 1 }, { t: 'angle', x: 400, y: 230, r: 110, a0: Math.PI * 160 / 180, a1: Math.PI, col: 'dim', at: 1 }, { t: 'text', x: 272, y: 210, s: '$i$', al: 'c', at: 1 },
            { t: 'line', x1: 400, y1: 230, x2: 348.6, y2: 371.3, col: 'dim', w: 1.8, dash: [6, 6], at: 3 }, { t: 'line', x1: 348.6, y1: 371.3, x2: 400, y2: 390, col: 'lime', w: 8, at: 3 }, { t: 'text', x: 350, y: 416, s: '$d\\sin i$', al: 'r', col: 'lime', at: 3 },
            { t: 'line', x1: 400, y1: 230, x2: 710, y2: 343, col: 'blue', w: 3, at: 4 }, { t: 'line', x1: 400, y1: 390, x2: 710, y2: 503, col: 'gold', w: 3, at: 4 }, { t: 'flow', pts: [[400, 230], [710, 343]], speed: 60, n: 6, col: 'blue', at: 4 }, { t: 'flow', pts: [[400, 390], [710, 503]], speed: 60, n: 6, col: 'gold', at: 4 },
            { t: 'line', x1: 400, y1: 390, x2: 451.4, y2: 248.7, col: 'dim', w: 1.8, dash: [6, 6], at: 5 }, { t: 'line', x1: 400, y1: 230, x2: 451.4, y2: 248.7, col: 'lime', w: 8, at: 5 }, { t: 'text', x: 430, y: 212, s: '$d\\sin\\theta$', col: 'lime', at: 5 },
            { t: 'text', x: 720, y: 180, s: '$d(\\sin\\theta - \\sin i) = m\\lambda$', al: 'c', col: 'lime', px: 24, at: 6 }, { t: 'text', x: 720, y: 232, s: 'middle: $\\theta = i$', al: 'c', px: 21, at: 7 } ] },
        { k: 'draw', h: 'Two marks on the ruler',
          n: "Now lie down next to the ruler. Here are two marks, d apart. The beam comes in at a low angle alpha, and goes d cos alpha further to the second mark. It leaves at a steeper angle beta. Now the wave from the first mark goes further, by d cos beta. Take the difference. For tiny angles, cos is one minus half the angle squared. So a whole millimetre gets multiplied by about a thousandth. That's the secret.",
          items: [
            { t: 'line', x1: 80, y1: 434, x2: 880, y2: 434, col: 'ink', w: 5, at: 0 }, { t: 'rect', x: 322, y: 424, w: 16, h: 9, col: 'gold', fill: 'gold', at: 1 }, { t: 'rect', x: 602, y: 424, w: 16, h: 9, col: 'gold', fill: 'gold', at: 1 }, { t: 'brace', x1: 330, y1: 464, x2: 610, y2: 464, at: 1 }, { t: 'text', x: 470, y: 486, s: '$d$', al: 'c', at: 1 },
            { t: 'arrow', x1: 83, y1: 345, x2: 328, y2: 424, col: 'blue', w: 3, at: 2 }, { t: 'arrow', x1: 211, y1: 294, x2: 607, y2: 423, col: 'blue', w: 3, at: 2 }, { t: 'text', x: 150, y: 412, s: '$\\alpha$', al: 'c', col: 'blue', px: 22, at: 2 },
            { t: 'line', x1: 330, y1: 424, x2: 356.7, y2: 341.7, col: 'dim', w: 1.8, dash: [6, 6], at: 2.4 }, { t: 'line', x1: 356.7, y1: 341.7, x2: 603, y2: 421.7, col: 'lime', w: 7, at: 2.4 }, { t: 'text', x: 584, y: 370, s: '$d\\cos\\alpha$', al: 'l', col: 'lime', at: 2.4 },
            { t: 'arrow', x1: 330, y1: 424, x2: 652, y2: 154, col: 'rose', w: 3, at: 3 }, { t: 'arrow', x1: 610, y1: 424, x2: 840, y2: 231, col: 'rose', w: 3, at: 3 }, { t: 'text', x: 690, y: 400, s: '$\\beta$', al: 'c', col: 'rose', px: 22, at: 3 },
            { t: 'line', x1: 610, y1: 424, x2: 494.3, y2: 286.1, col: 'dim', w: 1.8, dash: [6, 6], at: 4 }, { t: 'line', x1: 330, y1: 424, x2: 494.3, y2: 286.1, col: 'gold2', w: 7, at: 4 }, { t: 'text', x: 440, y: 300, s: '$d\\cos\\beta$', al: 'r', col: 'gold2', at: 4 },
            { t: 'text', x: 300, y: 140, s: '$d(\\cos\\alpha - \\cos\\beta) = m\\lambda$', al: 'c', col: 'lime', px: 23, at: 5 }, { t: 'text', x: 300, y: 190, s: '$\\tfrac12 d\\,(\\beta^2 - \\alpha^2) = m\\lambda$', al: 'c', col: 'lime', px: 23, at: 6 } ] },
        { k: 'calc', h: 'Read the wall', q: 'Marks $1.0\\,\\text{mm}$ apart, wall $4.00\\,\\text{m}$ away. The spots are $80$, $165$, $219$ and $262\\,\\text{mm}$ above the level of the ruler. Find the wavelength.',
          qn: 'The marks are one millimetre apart and the wall is four metres away. The spots are at eighty, one hundred and sixty five, two hundred and nineteen and two hundred and sixty two millimetres above the level of the ruler. What is the wavelength?',
          fig: [
            { t: 'line', x1: 590, y1: 430, x2: 870, y2: 430, col: 'dim', w: 1.6, dash: [6, 6] }, { t: 'line', x1: 590, y1: 430, x2: 680, y2: 430, col: 'ink', w: 6 }, { t: 'line', x1: 870, y1: 130, x2: 870, y2: 440, col: 'ink', w: 4 },
            ...[[350, '80', 'rose'], [265, '165', 'gold'], [211, '219', 'gold'], [168, '262', 'gold']].flatMap(([y, s, c]) => [{ t: 'line', x1: 635, y1: 428, x2: 866, y2: y, col: c, w: 2.2 }, { t: 'circle', x: 868, y, r: 6, col: c, fill: c }, { t: 'text', x: 884, y, s, col: c, px: 18 }]),
            { t: 'text', x: 884, y: 130, s: 'mm', col: 'dim', px: 18 } ],
          steps: [
            { s: '$\\alpha = \\dfrac{h_0}{D}$, $\\beta = \\dfrac{h_m}{D}$', why: 'small angles; spot 0 is the mirror spot', n: 'The lowest spot is the mirror reflection, so it gives alpha. The others give beta. Each is height over distance.' },
            { s: '$h_m^2 - h_0^2 = \\dfrac{2\\lambda D^2}{d}\\,m$', why: 'put them in $\\tfrac12d(\\beta^2-\\alpha^2) = m\\lambda$', n: 'Put those in. The heights squared should go up in equal steps.' },
            { s: '$262^2 - 80^2 = 62\\,200\\,\\text{mm}^2$, $m = 3$', why: 'the two readings furthest apart', n: 'Take the two readings furthest apart. Their squares differ by sixty two thousand two hundred.' },
            { s: '$\\lambda = \\dfrac{1.0\\times62\\,200}{6\\times4000^2} = 6.5\\times10^{-4}\\,\\text{mm}$', why: 'millimetres throughout; that is $650\\,\\text{nm}$, red', n: "Times d, over six D squared, all in millimetres. Six hundred and fifty nanometres. That's what it says on the side of the laser." } ] },
        { k: 'q', q: 'A film $10\\,\\mu\\text{m}$ thick, $n = 1.5$, covers the upper of two slits $0.25\\,\\text{mm}$ apart. How must the beam be turned to put the central fringe back?',
          qn: 'A clear film, ten micrometres thick and of index one point five, covers the upper of two slits, a quarter of a millimetre apart. How must you turn the beam, to put the central fringe back?',
          o: ['$0.020\\,\\text{rad}$, to come from below', '$0.060\\,\\text{rad}$, to come from above', '$0.020\\,\\text{rad}$, to come from above', 'No angle can do it'], c: 2, a: '$0.020\\,\\text{rad}$, from above',
          fig: [{ t: 'line', x1: 760, y1: 130, x2: 760, y2: 218, col: 'ink', w: 6 }, { t: 'line', x1: 760, y1: 232, x2: 760, y2: 348, col: 'ink', w: 6 }, { t: 'line', x1: 760, y1: 362, x2: 760, y2: 450, col: 'ink', w: 6 }, { t: 'rect', x: 738, y: 200, w: 16, h: 50, col: 'blue', fill: GL }, { t: 'text', x: 724, y: 190, s: 'film', al: 'r', col: 'blue' }, { t: 'arrow', x1: 620, y1: 300, x2: 730, y2: 300, col: 'gold' }, { t: 'text', x: 640, y: 326, s: 'beam', col: 'gold' }],
          w: ['The film puts the upper wave behind by $(n-1)t = 5\\,\\mu\\text{m}$', 'Give it a head start: $d\\sin i = 5\\,\\mu\\text{m}$, so $i = 0.020\\,\\text{rad}$', '$0.060$ uses $nt$: but the film took the place of some air'],
          an: 'Nought point nought two radians, from above. The film holds the upper wave back by n minus one times t, five micrometres. So let it arrive early. Nought point nought six forgets the air it replaced.' } ] },

      { t: 'One slit, and thousands', sub: 'Why gratings are sharp', s: [
        { k: 'draw', h: 'One slit is a crowd',
          n: "A single slit is a row of tiny sources. Each sends a small arrow, turned a little from the last. The further to the side, the more the row curls. And when it has curled right round, it's dark. That's when one edge is a whole wavelength behind the other: b sine theta equals lambda. Where one slit sends nothing, two slits send nothing. So some of their fringes go missing.",
          items: [ ...chain, { t: 'text', x: 250, y: 500, s: 'the row of arrows curls up', al: 'c', col: 'dim', at: 2 },
            { t: 'graph', x: 540, y: 170, w: 350, h: 240, xr: [0, 2.2], yr: [0, 1.1], fns: [{ f: '(sin(pi*x+0.00001)/(pi*x+0.00001))^2', col: 'lime' }], xt: [[1, 'λ'], [2, '2λ']], trace: { f: 0, x: `${PHI}/(2*pi)` }, at: 1, dur: 1.2 },
            { t: 'text', x: 556, y: 142, s: 'intensity', px: 17, col: 'dim', at: 1 }, { t: 'text', x: 905, y: 460, s: 'path difference, edge to edge', px: 17, al: 'r', col: 'dim', at: 1 },
            { t: 'text', x: 720, y: 250, s: 'dark: $b\\sin\\theta = \\lambda$', col: 'rose', px: 22, at: 4 } ] },
        { k: 'draw', h: 'Two lines, then eight',
          n: "Now light two slits. To kill the light, two arrows must point opposite ways. That takes half a turn, so each fringe is wide. Light eight, and the arrows close after an eighth of a turn. So the bright line is narrow. Light eight thousand, and it's a needle, standing in the same place as before.",
          items: [
            { t: 'arrow', x1: 150, y1: 205, x2: 280, y2: 205, col: 'blue', w: 4.5, at: 1 }, { t: 'arrow', x1: 280, y1: 225, x2: 150, y2: 225, col: 'gold', w: 4.5, at: 1 }, { t: 'text', x: 215, y: 260, s: '$N = 2$: half a turn', al: 'c', col: 'blue', at: 2 },
            ...oct.map(([p, q], i) => ({ t: 'arrow', x1: p[0], y1: p[1], x2: q[0], y2: q[1], col: i % 2 ? 'gold' : 'lime', w: 3.6, hs: 9, at: 3 + i * .05 })), { t: 'text', x: 215, y: 482, s: '$N = 8$: an eighth', al: 'c', col: 'lime', at: 3.3 },
            { t: 'graph', x: 420, y: 160, w: 470, h: 280, xr: [0, 2.3], yr: [0, 1.1], fns: [{ f: 'cos(pi*x)^2', col: 'blue' }], xt: [[1, 'm = 1'], [2, 'm = 2']], at: 0 },
            { t: 'graph', x: 420, y: 160, w: 470, h: 280, xr: [0, 2.3], yr: [0, 1.1], fns: [{ f: '(sin(8*pi*x+0.00008)/(8*sin(pi*x+0.00001)))^2', col: 'lime' }], at: 3 },
            { t: 'text', x: 436, y: 132, s: 'intensity (each drawn to the same height)', px: 17, col: 'dim', at: 0 }, { t: 'text', x: 905, y: 490, s: 'path step from line to line, in wavelengths', px: 17, al: 'r', col: 'dim', at: 0 } ] },
        { k: 'eq', h: 'What can a grating split?',
          lines: ['\\text{other colour: } m\\,\\Delta\\lambda = \\frac{\\lambda}{N}', '\\frac{\\lambda}{\\Delta\\lambda} = mN'], box: 1, at: [1, 2],
          note: '$mN$ = largest path difference in the apparatus, counted in wavelengths.',
          n: "Two colours are split when the peak of one sits on the first dark place of the other. So in order m, m delta lambda has to equal lambda over N. That gives lambda over delta lambda equals m N. And that's the path difference from one end of the grating to the other, counted in waves." },
        { k: 'q', q: 'A beam lights a whole grating, which can just split two spectral lines. Half of the grating is now covered. In the same order, the smallest $\\Delta\\lambda$ it can split',
          qn: 'A beam lights a whole grating, which can just split two spectral lines. Now half of the grating is covered. In the same order, what happens to the smallest difference in wavelength it can split?',
          o: ['halves', 'stays the same', 'becomes four times as large', 'doubles'], c: 3, a: 'It doubles',
          fig: [{ t: 'rect', x: 620, y: 200, w: 280, h: 170, col: 'ink' }, ...Array.from({ length: 27 }, (_, i) => ({ t: 'line', x1: 630 + 10 * i, y1: 204, x2: 630 + 10 * i, y2: 366, col: 'blue', w: 2 })), { t: 'rect', x: 620, y: 190, w: 140, h: 190, col: 'dim', fill: '#1b3a30' }, { t: 'text', x: 690, y: 285, s: 'covered', al: 'c' }],
          w: ['$\\Delta\\lambda = \\dfrac{\\lambda}{mN}$ and $N$ has halved', 'The lines stay in the same directions but are twice as wide', '"The same" mixes up the spacing of the lines with their number'],
          an: "It doubles, so the grating gets worse. Half the lines means each bright line is twice as wide. They stay where they were, but they blur together sooner." } ] },

      { t: 'Films: who got turned over?', sub: 'The second question', s: [
        { k: 'draw', h: 'A pulse meets a heavier rope',
          n: "Time for the second question. Tie a light rope to a heavy one, and send a pulse along it. Watch the join. Some of it goes on. And some comes back, upside down. Light does the same when it reflects from a higher index. It gets turned over, as if it had gone half a wavelength further. From high to low there's no flip.",
          items: [ ...ropes, { t: 'circle', x: 520, y: 290, r: 7, col: 'ink', fill: 'ink', at: 1 }, { t: 'text', x: 250, y: 400, s: 'light rope, fast', al: 'c', col: 'blue', at: 1 }, { t: 'text', x: 700, y: 400, s: 'heavy rope, slow', al: 'c', col: 'gold', at: 1 },
            { t: 'text', x: 250, y: 180, s: 'comes back upside down', al: 'c', col: 'rose', at: 4 }, { t: 'text', x: 480, y: 470, s: 'low index to high index: flipped, like an extra $\\tfrac12\\lambda$', al: 'c', col: 'lime', px: 22, at: 5 } ] },
        { k: 'draw', h: 'Count the flips',
          n: "Here's a soap film in air. Light bounces off the front, from air to soap, and that's a flip. It bounces off the back, from soap to air. No flip. So one wave is upside down. Make the film very thin, and the two cancel. That's why a bubble goes black just before it bursts. Now a coating on glass, with a higher index below. Two flips. They undo each other.",
          items: [
            { t: 'rect', x: 90, y: 280, w: 340, h: 80, col: 'blue', fill: GL, at: 0 }, { t: 'text', x: 110, y: 320, s: 'soap', col: 'blue', at: 0 }, { t: 'text', x: 110, y: 410, s: 'air', col: 'dim', at: 0 }, { t: 'text', x: 110, y: 240, s: 'air', col: 'dim', at: 0 },
            { t: 'arrow', x1: 190, y1: 130, x2: 240, y2: 274, col: 'ink', w: 3, at: 1 }, { t: 'arrow', x1: 246, y1: 274, x2: 296, y2: 130, col: 'rose', w: 4, at: 1 }, { t: 'text', x: 300, y: 118, s: 'flipped', al: 'c', col: 'rose', at: 1 },
            { t: 'line', x1: 243, y1: 282, x2: 268, y2: 358, col: 'ink', w: 2, at: 2 }, { t: 'line', x1: 268, y1: 358, x2: 293, y2: 282, col: 'gold', w: 3, at: 2 }, { t: 'arrow', x1: 294, y1: 276, x2: 336, y2: 155, col: 'gold', w: 4, at: 2 }, { t: 'text', x: 346, y: 176, s: 'not flipped', col: 'gold', at: 3 },
            { t: 'text', x: 260, y: 470, s: '$2nt = m\\lambda$: dark', al: 'c', col: 'lime', px: 23, at: 4 },
            { t: 'line', x1: 480, y1: 120, x2: 480, y2: 500, col: 'dim', w: 1.4, at: 7 },
            { t: 'rect', x: 530, y: 280, w: 340, h: 60, col: 'blue', fill: GL, at: 7 }, { t: 'text', x: 546, y: 310, s: 'coating', col: 'blue', at: 7 }, { t: 'rect', x: 530, y: 340, w: 340, h: 80, col: 'ink', fill: 'rgba(240,244,232,.14)', at: 7 }, { t: 'text', x: 546, y: 382, s: 'glass', at: 7 },
            { t: 'arrow', x1: 630, y1: 130, x2: 680, y2: 274, col: 'ink', w: 3, at: 7 }, { t: 'arrow', x1: 686, y1: 274, x2: 736, y2: 130, col: 'rose', w: 4, at: 8 }, { t: 'line', x1: 683, y1: 282, x2: 702, y2: 338, col: 'ink', w: 2, at: 8 }, { t: 'line', x1: 702, y1: 338, x2: 721, y2: 282, col: 'rose', w: 3, at: 8 }, { t: 'arrow', x1: 722, y1: 276, x2: 768, y2: 142, col: 'rose', w: 4, at: 8 }, { t: 'text', x: 784, y: 176, s: 'both flipped', col: 'rose', at: 8 },
            { t: 'text', x: 700, y: 470, s: '$2nt = m\\lambda$: bright', al: 'c', col: 'lime', px: 23, at: 9 } ] },
        { k: 'tip', warn: true, h: 'Flips first, formula second', wrong: '$2nt = m\\lambda$ means bright. Always.', strikeAt: 2,
          p: 'One flip: $2nt = m\\lambda$ is **dark**. None or two: bright. Write the number of flips on the page before the formula.'.replace(/\*\*/g, ''),
          n: "Here's the trap. People learn that a whole number of wavelengths means bright, and stop there. With one flip it means dark. Write down the number of flips first, and then the formula." },
        { k: 'calc', h: 'Two colours give a thickness', q: 'A soap film in air, $n = 1.33$, reflects most strongly at $630\\,\\text{nm}$ and $450\\,\\text{nm}$, with one dark band between. How thick is it?',
          qn: 'A soap film in air has index one point three three. Straight on, it reflects most strongly at six hundred and thirty and at four hundred and fifty nanometres, with one dark band between them. How thick is it?',
          fig: [
            { t: 'graph', x: 620, y: 190, w: 280, h: 200, xr: [410, 690], yr: [0, 1.1], fns: [{ f: 'sin(pi*1575/x)^2', col: 'lime' }], xt: [[450, '450'], [525, '525'], [630, '630']], guides: [{ x: 450, y1: 1 }, { x: 630, y1: 1 }] },
            { t: 'text', x: 632, y: 162, s: 'reflected light', px: 17, col: 'dim' }, { t: 'text', x: 912, y: 436, s: 'wavelength / nm', px: 17, al: 'r', col: 'dim' } ],
          steps: [
            { s: 'One flip, so bright is $2nt = (m+\\tfrac12)\\lambda$', why: 'flips first', n: 'Flips first. A film in air has one, so bright means a whole number and a half.' },
            { s: '$(m+\\tfrac12)630 = (m+\\tfrac32)450$', why: 'same film, next bright colour', n: 'Both colours see the same film, and the shorter one fits in one more wave.' },
            { s: '$180m = 360$, so $m = 2$', why: 'a whole number: a good sign', n: "Multiply out, and m is two. It came out whole, which is a good sign." },
            { s: '$t = \\dfrac{2.5\\times630}{2\\times1.33} = 592\\,\\text{nm}$', why: '$2nt = 1575\\,\\text{nm} = 3\\times525$: the dark band', n: 'So two n t is two and a half times six hundred and thirty. Divide by two n. The film is five hundred and ninety two nanometres thick.' } ] },
        { k: 'q', q: 'A lens of index $1.5$ rests on a plate of index $1.7$. Oil of index $1.6$ fills the gap. In reflected light the centre of the rings is',
          qn: 'A lens of index one point five rests on a plate of one point seven. Oil of one point six fills the gap. You look at the rings in reflected light. What is the centre like?',
          o: ['bright: two flips', 'dark: the gap is zero there', 'bright: no flips', 'dark: one flip'], c: 0, a: 'Bright: both reflections are flipped',
          fig: [{ t: 'path', pts: Array.from({ length: 33 }, (_, i) => { const x = -140 + 280 * i / 32; return [750 + x, 372 - x * x / 190]; }).concat([[890, 210], [610, 210]]), close: true, col: 'blue', fill: GL }, { t: 'rect', x: 590, y: 376, w: 320, h: 50, col: 'ink', fill: 'rgba(240,244,232,.14)' }, { t: 'text', x: 750, y: 250, s: 'lens $1.5$', al: 'c' }, { t: 'text', x: 750, y: 402, s: 'plate $1.7$', al: 'c' }, { t: 'text', x: 606, y: 350, s: '$1.6$', al: 'c', col: 'gold' }],
          w: ['$1.5$ to $1.6$: up, a flip. $1.6$ to $1.7$: up, a flip', 'Zero gap and nothing between them: in step', '"Dark in the middle" is true for air, with one flip'],
          an: "Bright. One point five to one point six goes up, so it flips. One point six to one point seven flips too. At zero gap they're in step. Books say dark, but that is for air." } ] },

      { t: 'Counting with mirrors', sub: 'A Michelson interferometer, and the sea', s: [
        { k: 'draw', h: 'Michelson\'s machine',
          n: "Here's Michelson's machine. A half-silvered plate splits one beam in two. One half goes to a fixed mirror, the other to a mirror you can move. They come back and meet down here. Now turn the screw. Move the mirror by x, and that path grows by two x, there and back. So every half wavelength, one more bright fringe goes past.",
          items: [
            { t: 'line', x1: 60, y1: 330, x2: 250, y2: 330, col: 'rose', w: 4, at: 0 }, { t: 'text', x: 60, y: 304, s: 'laser', col: 'rose', at: 0 }, { t: 'line', x1: 222, y1: 358, x2: 278, y2: 302, col: 'ink', w: 5, at: 1 },
            { t: 'line', x1: 250, y1: 330, x2: 250, y2: 146, col: 'blue', w: 3, at: 2 }, { t: 'line', x1: 205, y1: 142, x2: 295, y2: 142, col: 'ink', w: 6, at: 2 }, { t: 'text', x: 308, y: 142, s: 'fixed', col: 'dim', at: 2 },
            { t: 'line', x1: 250, y1: 330, x2: `436+15*${M}`, y2: 330, col: 'gold', w: 3, at: 2.5 }, { t: 'line', x1: `440+15*${M}`, y1: 285, x2: `440+15*${M}`, y2: 375, col: 'ink', w: 6, at: 2.5 }, { t: 'text', x: 470, y: 400, s: 'moving', al: 'c', col: 'dim', at: 2.5 },
            { t: 'line', x1: 250, y1: 330, x2: 250, y2: 470, col: 'rose', w: 4, at: 3 }, { t: 'rect', x: 205, y: 472, w: 90, h: 8, col: 'ink', fill: 'ink', at: 3 }, { t: 'text', x: 310, y: 476, s: 'detector', col: 'dim', at: 3 },
            { t: 'graph', x: 610, y: 190, w: 280, h: 180, xr: [0, 4.3], yr: [0, 1.1], fns: [{ f: 'cos(pi*x)^2', col: 'lime' }], xt: [[1, 'λ/2'], [2, 'λ'], [3, '3λ/2'], [4, '2λ']], trace: { f: 0, x: M }, at: 2.5, dur: .6 }, { t: 'text', x: 624, y: 162, s: 'light at the detector', px: 17, col: 'dim', at: 3 }, { t: 'text', x: 905, y: 416, s: 'mirror moved by $x$', px: 17, al: 'r', col: 'dim', at: 3 },
            { t: 'text', x: 750, y: 470, s: 'fringes passed $= \\dfrac{2x}{\\lambda}$', al: 'c', col: 'lime', px: 23, at: 6 } ] },
        { k: 'q', q: 'The mirror moves by $30\\,\\mu\\text{m}$ in light of $600\\,\\text{nm}$. How many bright fringes pass?',
          qn: 'The mirror moves by thirty micrometres, in light of six hundred nanometres. How many bright fringes pass?',
          fig: [{ t: 'line', x1: 590, y1: 300, x2: 760, y2: 300, col: 'gold', w: 3 }, { t: 'line', x1: 760, y1: 250, x2: 760, y2: 350, col: 'dim', w: 4, dash: [7, 7] }, { t: 'line', x1: 760, y1: 300, x2: 850, y2: 300, col: 'gold2', w: 3, dash: [6, 6] }, { t: 'line', x1: 850, y1: 250, x2: 850, y2: 350, col: 'ink', w: 6 }, { t: 'brace', x1: 760, y1: 376, x2: 850, y2: 376 }, { t: 'text', x: 805, y: 402, s: '$30\\,\\mu\\text{m}$', al: 'c' }],
          o: ['25', '50', '100', '200'], c: 2, a: '$\\dfrac{2\\times30\\,\\mu\\text{m}}{0.60\\,\\mu\\text{m}} = 100$',
          w: ['There and back: the path grows by $60\\,\\mu\\text{m}$', '$60/0.60 = 100$ wavelengths, so 100 fringes', '$50$ forgets the way back'],
          an: 'A hundred. There and back is sixty micrometres, and each wave is nought point six. Fifty forgets the way back.' },
        { k: 'calc', h: 'The index of air', q: 'A tube $10.0\\,\\text{cm}$ long in one arm is pumped empty. Air is let in, and $94$ fringes pass in light of $589\\,\\text{nm}$. Find $n$ for air.',
          qn: 'A glass tube, ten centimetres long, sits in one arm, pumped empty. Let air in slowly, and ninety four fringes go past, in light of five hundred and eighty nine nanometres. What is the index of air?',
          fig: [{ t: 'rect', x: 640, y: 260, w: 200, h: 70, col: 'blue', fill: GL }, { t: 'line', x1: 580, y1: 284, x2: 886, y2: 284, col: 'gold', w: 3 }, { t: 'line', x1: 886, y1: 306, x2: 580, y2: 306, col: 'gold', w: 3 }, { t: 'flow', pts: [[580, 284], [886, 284], [886, 306], [580, 306]], speed: 90, n: 9, col: 'gold2' }, { t: 'line', x1: 892, y1: 240, x2: 892, y2: 350, col: 'ink', w: 6 }, { t: 'brace', x1: 640, y1: 366, x2: 840, y2: 366 }, { t: 'text', x: 740, y: 392, s: '$L = 10.0\\,\\text{cm}$', al: 'c' }, { t: 'text', x: 740, y: 232, s: 'air coming in', al: 'c', col: 'blue' }],
          steps: [
            { s: 'Optical path: $2L \\to 2nL$', why: 'through the tube twice', n: 'The light goes through the tube twice. So the optical path goes from two L to two n L.' },
            { s: '$2(n-1)L = 94\\lambda$', why: 'one fringe for each wavelength', n: 'The change is two times n minus one times L. Each fringe is one wavelength.' },
            { s: '$n - 1 = \\dfrac{94\\times589\\times10^{-9}}{2\\times0.100} = 2.77\\times10^{-4}$', why: '$n = 1.000277$: seven figures, by counting', n: 'So n is one point nought nought nought two seven seven. Seven figures, and all you did was count.' } ] },
        { k: 'draw', h: 'The sea as a mirror',
          n: "In the nineteen forties, astronomers in Sydney stood a radio aerial on a cliff, and used the sea as a mirror. A source comes up. One wave goes straight to the aerial. Another bounces off the water. So it's two slits again, with the second one under the sea. But at such a low angle the sea flips the wave. As the source climbs, the signal swings up and down.",
          items: [
            { t: 'line', x1: 40, y1: 390, x2: 900, y2: 390, col: 'blue', w: 4, at: 0 }, { t: 'path', pts: [[700, 190], [700, 390], [900, 390], [900, 190]], close: true, col: 'ink', fill: '#1b3a30', at: 0 }, { t: 'text', x: 800, y: 300, s: 'cliff', al: 'c', col: 'dim', at: 0 }, { t: 'line', x1: 710, y1: 190, x2: 690, y2: 190, col: 'ink', w: 4, at: 0 }, { t: 'circle', x: 690, y: 190, r: 8, col: 'rose', fill: 'rose', at: 0 }, { t: 'text', x: 712, y: 166, s: 'aerial', at: 0 }, { t: 'text', x: 640, y: 412, s: 'sea', al: 'r', col: 'blue', at: 0 },
            { t: 'line', x1: `690-420*cos(${TH})`, y1: `190-420*sin(${TH})`, x2: 686, y2: 188, col: 'gold', w: 3, at: 2, until: 3 }, { t: 'line', x1: `690-210*cos(${TH})`, y1: `190-210*sin(${TH})`, x2: 686, y2: 188, col: 'gold', w: 3.4, at: 2 },
            { t: 'line', x1: `${RX}-(${RX}-50)*1`, y1: `390-(${RX}-50)*tan(${TH})`, x2: RX, y2: 390, col: 'rose', w: 3.4, at: 3 }, { t: 'line', x1: RX, y1: 390, x2: 686, y2: 193, col: 'rose', w: 3.4, at: 3 },
            { t: 'text', x: 540, y: 190, s: 'straight', al: 'c', col: 'gold', at: 2.3 }, { t: 'text', x: 80, y: 360, s: 'off the sea', col: 'rose', at: 3.3 }, { t: 'text', x: 60, y: 126, s: '(angles drawn much too large)', px: 17, col: 'dim', at: 2 },
            { t: 'graph', x: 120, y: 440, w: 420, h: 62, xr: [0, 2.6], yr: [0, 1.05], fns: [{ f: 'sin(pi*x)^2', col: 'lime' }], trace: { f: 0, x: `2.5*${UP}` }, at: 6, dur: .6 }, { t: 'text', x: 556, y: 462, s: 'signal, as the source climbs', px: 18, col: 'lime', at: 6 } ] } ] },

      { t: 'Olympiad corner and exam practice', sub: 'Two yellows, and eight marks', s: [
        { k: 'tip', h: 'Round 1: look for equal steps',
          p: 'Given a list of spot heights or ring radii, find what goes up evenly. Here it is the square: $h^2$ or $r^2$. Then subtract two readings far apart, so that dust and lost counts cancel.',
          n: "Given a list of numbers, ask what goes up in equal steps. Here it was the height squared. For Newton's rings it's the radius squared. Then subtract two readings far apart, and any dust under the lens drops out. Show that line: a bare answer earns nothing." },
        { k: 'draw', h: 'Fringes that die and come back',
          n: "Put a sodium lamp in Michelson's machine and turn the screw. Beautiful fringes. Then they fade, until there's nothing at all. You think you've broken it. Keep turning. Back they come, as clear as new. Sodium gives two yellows, and each makes its own fringes. When the bright ones of one fill the dark ones of the other, you see nothing.",
          items: [
            { t: 'graph', x: 110, y: 180, w: 760, h: 230, xr: [0, 2.1], yr: [0, 1.08], fns: [{ f: '0.5+0.5*cos(18*pi*x)*cos(pi*x)', col: 'gold', w: 2.4 }], xt: [[.5, 'gone'], [1, 'back'], [1.5, 'gone'], [2, 'back']], trace: { f: 0, x: '1.05-1.05*cos(0.16*t)' }, at: 0, dur: 9 },
            { t: 'text', x: 126, y: 150, s: 'light at the detector', px: 17, col: 'dim', at: 0 }, { t: 'text', x: 885, y: 456, s: 'mirror moved by $x$', px: 17, al: 'r', col: 'dim', at: 0 },
            { t: 'text', x: 480, y: 500, s: 'two yellows: $589.0$ and $589.6\\,\\text{nm}$', al: 'c', col: 'gold', px: 22, at: 6 }, { t: 'text', x: 870, y: 150, s: 'in truth: $982$ fringes from clear to clear', px: 17, al: 'r', col: 'dim', at: 6 } ] },
        { k: 'tip', oly: true, h: 'A screw that splits two yellows',
          p: 'From clear to clear one colour gains exactly one fringe: $\\dfrac{2x}{\\lambda_1} - \\dfrac{2x}{\\lambda_2} = 1$. So $x = \\dfrac{\\lambda_1\\lambda_2}{2\\,\\Delta\\lambda} = 0.29\\,\\text{mm}$, a path difference of about $980$ wavelengths. A grating needs $mN \\approx 980$ for the same job.',
          n: "From clear to clear, one yellow gains exactly one fringe on the other. That's nought point two nine millimetres of mirror, a path difference of nine hundred and eighty waves. And a grating needs m N of nine hundred and eighty to split them. Two machines, one number." },
        { k: 'xq', ctx: 'An aerial stands $H = 60\\,\\text{m}$ above a calm sea and receives radio waves of wavelength $2.0\\,\\text{m}$ from a very distant source, which rises from the horizon at $15^\\circ$ per hour. (In the style of Round 1.)',
          ctxn: 'An aerial stands sixty metres above a calm sea. It receives radio waves two metres long, from a very distant source that rises from the horizon at fifteen degrees an hour.',
          fig: [{ t: 'line', x1: 590, y1: 502, x2: 930, y2: 502, col: 'blue', w: 4 }, { t: 'line', x1: 880, y1: 502, x2: 880, y2: 406, col: 'ink', w: 5 }, { t: 'circle', x: 880, y: 400, r: 7, col: 'rose', fill: 'rose' }, { t: 'line', x1: 761, y1: 331, x2: 874, y2: 396, col: 'gold', w: 3 }, { t: 'line', x1: 750, y1: 400, x2: 870, y2: 400, col: 'dim', w: 1.6, dash: [6, 6] }, { t: 'text', x: 800, y: 380, s: '$\\theta$', al: 'c', col: 'gold' }, { t: 'text', x: 896, y: 454, s: '$H$' }, { t: 'text', x: 620, y: 480, s: 'sea', col: 'blue' }],
          parts: [
            { q: 'Show that the direct and the reflected wave differ in path by $2H\\sin\\theta$.', qn: 'Show that the path difference is two H sine theta, for a source at an angle theta above the horizon.', m: 3,
              a: ['B1 The reflected wave travels as if to an image aerial $H$ below the sea', 'M1 The aerial and its image are $2H$ apart, and the rays are parallel', 'A1 Perpendicular from the aerial to the ray: extra path $2H\\sin\\theta$'],
              an: 'One mark for an image aerial below the sea. One for parallel rays to two points, two H apart. And one for the triangle that gives two H sine theta.' },
            { q: 'Explain why there is almost no signal as the source appears.', qn: 'Explain why there is almost no signal as the source appears.', m: 2,
              a: ['B1 $\\theta = 0$: no path difference', 'B1 The reflected wave is inverted, so the two cancel'],
              an: 'One mark for no path difference at theta equals nought. And one for the flip, which makes the two cancel.' },
            { q: 'Find the time from rising to the first maximum.', qn: 'How long after the source rises does the first maximum come?', m: 3,
              a: ['M1 Maximum: $2H\\sin\\theta = \\tfrac12\\lambda$', 'A1 $\\sin\\theta = \\dfrac{2.0}{240}$, so $\\theta = 0.477^\\circ$', 'A1 $\\dfrac{0.477}{15}\\,\\text{h} = 1.9\\,\\text{minutes}$'],
              w: 'Using $\\lambda$ in place of $\\tfrac12\\lambda$ finds the next minimum, at 3.8 minutes.',
              an: 'With one flip, a maximum needs half a wavelength. Sine theta is two over two hundred and forty, so theta is nought point four seven seven degrees. That takes one point nine minutes.' } ] },
        { k: 'sum', p: ['Arrows nose to tail, then square. Closed up means dark', '$d(\\sin\\theta - \\sin i) = m\\lambda$: the middle lies along the beam', '$\\lambda/\\Delta\\lambda = mN$: the largest path difference, in waves', 'Count the flips, then write $2nt$', 'Mirrors: there and back, $2x/\\lambda$ fringes'],
          n: "So, two questions. How much later, and did it flip? Add waves as arrows, and look for the shape that closes. Count flips first. Mirrors count twice. Now go and find a steel ruler." } ] },
    ],
  });
})();
