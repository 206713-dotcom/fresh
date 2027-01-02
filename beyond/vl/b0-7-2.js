// BPhO Round 0, 7.2: Refraction, mirrors and trapped light. Video lesson script (format: beyond/FORMAT.md section 7).
// Colours: light gold, surfaces and materials blue, trapped light rose, results lime.
(function () {
  const PI = Math.PI, N = (v, d = 3) => String(+v.toFixed(d)), rad = d => d * PI / 180;
  // crests that run straight into glass at x = 440: 90 px/s in the air, 60 px/s in the glass, one crest every 2/3 s
  const S3 = i => `(t+${N(i * 2 / 3)}-10.667*floor((t+${N(i * 2 / 3)})/10.667))`, M3 = i => `((${S3(i)}+4-abs(${S3(i)}-4))/2)`, X3 = i => `80+90*${M3(i)}+60*(${S3(i)}-${M3(i)})`;
  // slanting crests: they meet the surface y = 300 at points that run along it together
  const X4 = i => `(210+55*t+${i * 120}-600*floor((55*t+${i * 120})/600))`;
  const CI = Math.cos(rad(60)), SI = Math.sin(rad(60)), CR = Math.cos(rad(30)), SR = Math.sin(rad(30));
  // the swimmer's rays: eye at (480, 430), surface y = 230
  const eye = (dx, L = 110) => { const s = dx / Math.hypot(dx, 200), S = Math.min(1, s * 4 / 3), c = Math.sqrt(1 - S * S); return [[480 + dx + L * S, 230 - L * c], [480 + dx, 230], [480, 430]]; };
  const RW = 200 * 3 / Math.sqrt(7);
  // the swinging lamp beam: lamp (250, 470), surface y = 290, water below
  const AN = '(0.62-0.5*cos(0.45*t))', SN = `(1.3333*sin(${AN}))`, OUT = `((1+sign(1-${SN}))/2)`, HX = `(250+180*sin(${AN})/cos(${AN}))`;
  // two mirrors in a corner
  const PH = '(0.72+0.27*sin(0.8*t))', TN = `(sin(${PH})/cos(${PH}))`;
  // zigzag in a fibre: half width 55 px, 0.484 down for each px along
  const FX = '(127*0.9*(t-6.6*floor(t/6.6)))', FS = '(127*(t-6.6*floor(t/6.6)))', Q = `(${FX}*0.484/110+0.5)`;
  const mirage = Array.from({ length: 81 }, (_, i) => { const x = -1 + i / 40; return [480 + 330 * x, 430 - 190 * x * x]; });
  const prism = [[610, 130], [610, 400], [880, 400]];

  BVL.add('b0-7-2', {
    title: 'Refraction, mirrors and trapped light',
    intro: 'Under water the whole sky fits into one bright circle. Find out why, and do refraction, trapped light, shallow-looking pools and mirrors in your head, with the sides of a 3-4-5 triangle.',
    chapters: [
      { t: 'The circle in the ceiling', sub: 'What a swimmer sees', s: [
        { k: 'draw', h: 'Look up from the bottom of a pool',
          n: "Lie on the bottom of a swimming pool and look up. You won't see sky all over. You'll see one bright circle. And the whole world is in it. The clouds, the diving board, people at the edge, right down to the horizon. Outside the circle, the surface is a mirror, and it shows you the floor. So who cut a round hole in the ceiling?",
          items: [
            { t: 'line', x1: 60, y1: 230, x2: 900, y2: 230, col: 'blue', w: 3, at: 0 }, { t: 'text', x: 70, y: 260, s: 'water', col: 'blue', at: 0 }, { t: 'text', x: 70, y: 200, s: 'air', col: 'blue', at: 0 },
            { t: 'circle', x: 480, y: 430, r: 9, fill: 'ink', at: 0 }, { t: 'text', x: 480, y: 462, s: 'you', al: 'c', at: 0 },
            { t: 'line', x1: 480 - RW, y1: 230, x2: 480 + RW, y2: 230, col: 'gold', w: 7, at: 2 }, { t: 'text', x: 480, y: 120, s: 'the whole sky', al: 'c', col: 'gold', at: 3 },
            ...[-150, -75, 0, 75, 150].map(d => ({ t: 'path', pts: eye(d, 85), col: 'gold2', w: 2, at: 3 })),
            ...[-150, -75, 0, 75, 150].map(d => ({ t: 'flow', pts: eye(d, 85), speed: 70, n: 5, r: 4, col: 'gold', at: 3.2 })),
            ...[-226, 226].map(d => ({ t: 'path', pts: [[480 + Math.sign(d) * 400, 226], [480 + d, 229], [480, 430]], col: 'gold', w: 2.6, at: 4 })),
            { t: 'text', x: 885, y: 200, s: 'horizon', al: 'r', col: 'gold', at: 4 },
            ...[-1, 1].map(s => ({ t: 'path', pts: [[480, 430], [480 + s * 290, 230], [480 + s * 400, 306]], col: 'rose', w: 2.6, at: 5 })),
            { t: 'text', x: 845, y: 330, s: 'mirror', al: 'c', col: 'rose', at: 5 }, { t: 'text', x: 480, y: 508, s: 'who cut a round hole in the ceiling?', al: 'c', at: 6 } ] },
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Bend light with one law, and no calculator', 'Say when light is trapped, and how big the circle is', 'Say why pools look shallow', 'Follow a ray round mirrors without drawing it'],
          n: "You'll be able to work out how big that circle is, in your head. You'll also know why pools look shallow, how light gets trapped in glass, and what a corner of mirrors does to a ray. We'll use numbers made for no calculator." } ] },

      { t: 'Slower light', sub: 'One number for each material', s: [
        { k: 'draw', h: 'Crests going into glass',
          n: "Here are crests of light, marching into a block of glass. In glass, light is slower. Look what happens to the crests. They bunch up. But count them as they arrive at the surface, and count them as they leave it. It has to be the same number each second, or they'd pile up there. So the frequency stays. The speed drops, and the wavelength drops with it. How much by? By the refractive index, n. Glass has n of one and a half, so both are divided by one and a half.",
          items: [
            { t: 'rect', x: 440, y: 130, w: 400, h: 240, col: 'blue', fill: 'rgba(90,140,200,.14)', at: 0 },
            ...Array.from({ length: 16 }, (_, i) => ({ t: 'line', x1: X3(i), y1: 150, x2: X3(i), y2: 350, col: 'gold', w: 3, dur: .3, at: 0 })),
            { t: 'text', x: 260, y: 115, s: 'air', al: 'c', col: 'blue', at: 0 }, { t: 'text', x: 640, y: 115, s: 'glass, $n = 1.5$', al: 'c', col: 'blue', at: 1 },
            { t: 'text', x: 480, y: 405, s: 'same number each second: $f$ stays', al: 'c', col: 'lime', at: 6 },
            { t: 'text', x: 480, y: 470, s: '$n = \\dfrac{c}{v}\\qquad v = \\dfrac{c}{n}\\qquad \\lambda = \\dfrac{\\lambda_{\\text{air}}}{n}$', al: 'c', px: 24, at: 8 } ] },
        { k: 'q', q: 'Orange light of wavelength $600\\,\\text{nm}$ in air enters glass of index $1.5$. In the glass it has',
          qn: 'Orange light has a wavelength of six hundred nanometres in air. It goes into glass of index one point five. What does it have in the glass?',
          o: ['$400\\,\\text{nm}$ and a higher frequency', '$900\\,\\text{nm}$ and the same frequency', '$400\\,\\text{nm}$ and the same frequency', '$600\\,\\text{nm}$ and a lower frequency'], c: 2, a: '$400\\,\\text{nm}$, same frequency',
          w: ['$f$ never changes at a surface: A and D die', 'Slower light, shorter wavelength: $600/1.5$', 'Still orange: colour goes with frequency'],
          an: "Four hundred nanometres, same frequency. The frequency can't change, so two options are dead before you do any sum. Slower means shorter, so divide. And no, it hasn't turned violet. Colour goes with frequency. A diver's orange flippers stay orange." },
        { k: 'draw', h: 'Why it bends',
          n: "Now send the crests in at a slant. One end of each crest reaches the glass first, and slows down first. So the crest swings round, like a line of people marching off a road into deep sand. Now watch the surface itself. Every crest in the air joins a crest in the glass. So along the surface, the spacing is shared. That one fact gives the whole law.",
          items: [
            { t: 'rect', x: 60, y: 300, w: 840, h: 150, col: 'blue', fill: 'rgba(90,140,200,.14)', at: 0 }, { t: 'text', x: 880, y: 425, s: 'glass', al: 'r', col: 'blue', at: 0 },
            ...[0, 1, 2, 3, 4].flatMap(i => [
              { t: 'line', x1: X4(i), y1: 300, x2: `${X4(i)}+${N(170 * CI)}`, y2: 300 - 170 * SI, col: 'gold', w: 3, dur: .3, at: 0 },
              { t: 'line', x1: X4(i), y1: 300, x2: `${X4(i)}-${N(170 * CR)}`, y2: 300 + 170 * SR, col: 'gold2', w: 3, dur: .3, at: 0 },
              { t: 'mover', x: X4(i), y: 300, r: 6, col: 'lime', at: 0 }]),
            { t: 'arrow', x1: 85, y1: 180, x2: 85 + 90 * SI, y2: 180 + 90 * CI, col: 'ink', at: 0 }, { t: 'text', x: 90, y: 155, s: 'this way', px: 18, at: 0 },
            { t: 'text', x: 480, y: 490, s: 'the green points: one spacing, shared by both sides', al: 'c', col: 'lime', at: 5 } ] },
        { k: 'eq', h: "Snell's law",
          lines: ['\\frac{\\lambda_1}{\\sin\\theta_1} = \\frac{\\lambda_2}{\\sin\\theta_2}', 'n_1\\sin\\theta_1 = n_2\\sin\\theta_2'], box: 1,
          note: 'Angles are measured from the normal. Into a larger $n$: towards the normal.',
          n: "The spacing along the surface is the wavelength over sine theta, and both sides share it. Wavelength goes as one over n. So n sine theta is the same on both sides. That's Snell's law, and theta is always measured from the normal, never from the surface." },
        { k: 'calc', h: 'The surface trap', q: 'A ray in air makes $37^\\circ$ with the surface of a pond, $n = \\tfrac43$. What angle does it make with the normal in the water? ($\\sin37^\\circ = 0.6$, $\\sin53^\\circ = 0.8$)',
          qn: 'A ray in air makes thirty seven degrees with the surface of a pond. The water has an index of four thirds. What is its angle from the normal in the water? Sine thirty seven is nought point six, and sine fifty three is nought point eight.',
          fig: [
            { t: 'rect', x: 590, y: 300, w: 330, h: 170, col: 'blue', fill: 'rgba(90,140,200,.14)' }, { t: 'line', x1: 750, y1: 130, x2: 750, y2: 460, col: 'dim', dash: [6, 6], w: 1.8 },
            { t: 'arrow', x1: 750 - 150 * Math.sin(rad(53)), y1: 300 - 150 * Math.cos(rad(53)), x2: 750, y2: 300, col: 'gold' }, { t: 'angle', x: 750, y: 300, r: 56, a0: PI - rad(37), a1: PI, col: 'rose' }, { t: 'text', x: 672, y: 276, s: '$37^\\circ$', al: 'c', col: 'rose', px: 18 },
            { t: 'angle', x: 750, y: 300, r: 74, a0: PI / 2, a1: PI - rad(37), col: 'lime', step: 0 }, { t: 'text', x: 706, y: 208, s: '$53^\\circ$', al: 'c', col: 'lime', step: 0 },
            { t: 'arrow', x1: 750, y1: 300, x2: 750 + 150 * Math.sin(rad(37)), y2: 300 + 150 * Math.cos(rad(37)), col: 'gold', step: 2 }, { t: 'text', x: 778, y: 385, s: '$37^\\circ$', al: 'c', col: 'lime', step: 2, px: 18 } ],
          steps: [
            { s: 'From the normal: $90 - 37 = 53^\\circ$', why: "the law wants the normal", n: "First, the trap. Thirty seven is from the surface. From the normal it's fifty three." },
            { s: '$1\\times0.8 = \\tfrac43\\sin r$', why: 'air has $n = 1$', n: 'Snell. One times nought point eight equals four thirds of sine r.' },
            { s: '$\\sin r = 0.8\\times\\tfrac34 = 0.6$, so $r = 37^\\circ$', why: 'a 3-4-5 triangle', n: "Three quarters of nought point eight is nought point six. So r is thirty seven degrees. It bent towards the normal, as it should." } ] } ] },

      { t: 'Skip the middle', sub: 'Any stack of flat layers', s: [
        { k: 'draw', h: 'Three layers, one number',
          n: "Put a sheet of glass on water, and send a ray down through both. It bends at the first surface. It bends back a little at the second. But n sine theta came through the first surface unchanged. And it came through the second unchanged. So it's the same number in every layer. That means you can go straight from the air to the water. The glass in the middle makes no difference to the last angle. None.",
          items: [
            { t: 'rect', x: 60, y: 220, w: 560, h: 110, col: 'blue', fill: 'rgba(90,140,200,.26)', at: 0 }, { t: 'rect', x: 60, y: 330, w: 560, h: 170, col: 'blue', fill: 'rgba(90,140,200,.1)', at: 0 },
            { t: 'text', x: 75, y: 140, s: 'air, $1$', col: 'blue', at: 0 }, { t: 'text', x: 75, y: 245, s: 'glass, $\\tfrac32$', col: 'blue', at: 0 }, { t: 'text', x: 75, y: 475, s: 'water, $\\tfrac43$', col: 'blue', at: 0 },
            { t: 'path', pts: [[190, 130], [310, 220], [379.4, 330], [502, 493]], col: 'gold', w: 3.4, at: 0, dur: 4 }, { t: 'flow', pts: [[190, 130], [310, 220], [379.4, 330], [502, 493]], speed: 70, n: 9, col: 'gold2', r: 4.5, at: 2 },
            { t: 'line', x1: 310, y1: 130, x2: 310, y2: 300, col: 'dim', dash: [5, 6], w: 1.6, at: 1 }, { t: 'line', x1: 379.4, y1: 260, x2: 379.4, y2: 440, col: 'dim', dash: [5, 6], w: 1.6, at: 2 },
            { t: 'text', x: 660, y: 165, s: '$1\\times0.80 = 0.80$', col: 'lime', at: 3 }, { t: 'text', x: 660, y: 275, s: '$\\tfrac32\\times0.53 = 0.80$', col: 'lime', at: 3.5 }, { t: 'text', x: 660, y: 415, s: '$\\tfrac43\\times0.60 = 0.80$', col: 'lime', at: 4 },
            { t: 'hl', x: 650, y: 142, w: 220, h: 46, at: 6 }, { t: 'hl', x: 650, y: 390, w: 220, h: 50, at: 6 } ] },
        { k: 'q', q: 'Oil ($n = 1.5$) floats on water ($n = \\tfrac43$). A ray in the water has $\\sin\\theta = 0.60$ and goes up through the oil into the air. In the air, $\\sin\\theta$ is',
          qn: 'Oil floats on water. A ray in the water, with a sine of nought point six, goes up through the oil and out into the air. The water has an index of four thirds, the oil one point five. What is the sine in the air?',
          o: ['$0.80$', '$0.45$', '$0.53$', '$0.90$'], c: 0, a: '$0.80$',
          fig: [
            { t: 'rect', x: 600, y: 240, w: 310, h: 70, col: 'gold', fill: 'rgba(200,160,60,.18)' }, { t: 'rect', x: 600, y: 310, w: 310, h: 130, col: 'blue', fill: 'rgba(90,140,200,.14)' },
            { t: 'text', x: 612, y: 275, s: 'oil', col: 'gold' }, { t: 'text', x: 835, y: 415, s: 'water', col: 'blue' }, { t: 'text', x: 612, y: 205, s: 'air', col: 'blue' },
            { t: 'arrow', x1: 680, y1: 430, x2: 770, y2: 310, col: 'gold2' }, { t: 'line', x1: 770, y1: 310, x2: 814.1, y2: 240, col: 'gold2' }, { t: 'arrow', x1: 814.1, y1: 240, x2: 900, y2: 175.6, col: 'gold2' } ],
          w: ['$n\\sin\\theta$ is shared: $\\tfrac43\\times0.60 = 0.80$', 'The oil is there to frighten you', '$0.45$ divides; $0.90$ stops at the oil'],
          an: "Nought point eight. Four thirds of nought point six, and air has an index of one. The oil is only there to frighten you. And leaving water, the ray must lean over more, so anything below nought point six was dead already." } ] },

      { t: 'Trapped', sub: 'The critical angle, and the circle', s: [
        { k: 'draw', h: 'Lean the beam over',
          n: "A lamp under water, with a beam that swings. Going out into the air, the light bends away from the normal. Lean the beam over, and the ray outside leans over faster. At one angle it lies flat along the surface. That's the critical angle. Lean any further, and there's no angle left for it in the air. So nothing gets out. All the light is reflected. Look: the surface is now a perfect mirror.",
          items: [
            { t: 'rect', x: 60, y: 290, w: 840, h: 208, col: 'blue', fill: 'rgba(90,140,200,.12)', at: 0 }, { t: 'text', x: 75, y: 265, s: 'air', col: 'blue', at: 0 }, { t: 'text', x: 75, y: 315, s: 'water', col: 'blue', at: 0 },
            { t: 'circle', x: 250, y: 470, r: 10, fill: 'gold', col: 'gold', at: 0 },
            { t: 'line', x1: 250, y1: 470, x2: HX, y2: 290, col: 'gold', w: 4, dur: .4, at: 0 },
            { t: 'line', x1: HX, y1: 290, x2: `${HX}+230*${SN}*${OUT}`, y2: `290-180*sqrt(abs(1-${SN}^2))*${OUT}`, col: 'gold2', w: 4, dur: .4, at: 0 },
            { t: 'line', x1: HX, y1: 290, x2: `${HX}+190*sin(${AN})`, y2: `290+190*cos(${AN})`, col: 'dim', w: 1.6, dur: .4, at: 0 },
            { t: 'line', x1: HX, y1: 290, x2: `${HX}+190*sin(${AN})*(1-${OUT})`, y2: `290+190*cos(${AN})*(1-${OUT})`, col: 'rose', w: 4.5, dur: .4, at: 0 },
            { t: 'text', x: 880, y: 130, s: 'small lean: most gets out', al: 'r', col: 'gold2', at: 1 }, { t: 'text', x: 880, y: 165, s: 'at $C$: along the surface', al: 'r', col: 'lime', at: 4 }, { t: 'text', x: 880, y: 200, s: 'beyond $C$: all of it reflected', al: 'r', col: 'rose', at: 7 } ] },
        { k: 'eq', h: 'The critical angle',
          lines: ['n_1\\sin C = n_2\\sin90^\\circ', '\\sin C = \\frac{n_2}{n_1}', '\\text{into air:}\\quad \\sin C = \\frac1n'], box: 1,
          note: 'Compare sines. If $\\sin\\theta > n_2/n_1$, the light is trapped.',
          n: "Put ninety degrees on the far side, and its sine is one. So sine C is the small index over the big one. Into air, one over n. For water, three quarters. You don't need the angle itself. Compare sines." },
        { k: 'calc', h: 'How big is the circle?', q: 'You lie $5.3\\,\\text{m}$ below the surface of calm water, $n = \\tfrac43$. Find the radius of the bright circle. ($\\sqrt7\\approx2.65$)',
          qn: 'You lie five point three metres below the surface of calm water, of index four thirds. What is the radius of the bright circle? Root seven is about two point six five.',
          fig: [
            { t: 'line', x1: 575, y1: 190, x2: 935, y2: 190, col: 'blue', w: 3 }, { t: 'circle', x: 640, y: 410, r: 8, fill: 'ink' },
            { t: 'line', x1: 640, y1: 410, x2: 640, y2: 190, col: 'dim', dash: [6, 6], w: 2 }, { t: 'path', pts: [[935, 185], [640 + 220 * 3 / Math.sqrt(7), 189], [640, 410]], col: 'gold', w: 3.4, step: 0 },
            { t: 'text', x: 626, y: 300, s: '$5.3\\,\\text{m}$', al: 'r' }, { t: 'angle', x: 640, y: 410, r: 60, a0: PI / 2 - Math.asin(.75), a1: PI / 2, col: 'lime', step: 0 }, { t: 'text', x: 668, y: 330, s: '$C$', al: 'c', col: 'lime', step: 0 },
            { t: 'brace', x1: 640, y1: 165, x2: 640 + 220 * 3 / Math.sqrt(7), y2: 165 }, { t: 'text', x: 765, y: 142, s: 'radius', al: 'c' }, { t: 'text', x: 845, y: 320, s: 'sides $3, \\sqrt7, 4$', al: 'c', col: 'lime', step: 1, px: 18 } ],
          steps: [
            { s: 'Edge of the circle: $\\sin C = \\tfrac34$', why: 'light from the horizon skims in at $90^\\circ$', n: "The edge is light from the horizon. It skims in at ninety degrees, so under water it's at the critical angle. Sine C is three quarters." },
            { s: 'Third side: $\\sqrt{4^2 - 3^2} = \\sqrt7$', why: 'opposite 3, hypotenuse 4', n: 'Draw the triangle. Opposite is three, hypotenuse is four. Pythagoras gives root seven for the side pointing up.' },
            { s: '$\\tan C = \\dfrac{3}{2.65}$', why: 'opposite over adjacent', n: 'So tan C is three over two point six five.' },
            { s: 'Radius $= 5.3\\times\\dfrac{3}{2.65} = 6.0\\,\\text{m}$', why: '$5.3$ is twice $2.65$', n: "Five point three is twice two point six five. So the radius is six metres. The whole sky, in a circle whose radius is a little more than your depth." } ] },
        { k: 'tip', warn: true, h: 'Trapped the wrong way round', wrong: 'Light in air hits glass at $80^\\circ$. That is past the critical angle, so it is totally reflected.',
          p: 'Light can only be trapped on its way to a smaller index. Going into glass, some always gets in, at any angle.',
          n: "Light in air hits glass at eighty degrees. Past the critical angle, so it's all reflected. No! Light can only be trapped on its way to a smaller index. Going into glass, some always gets in. So first ask which way it's going.", strikeAt: 2 },
        { k: 'q', q: 'This glass prism, $n = 1.5$, turns light through $90^\\circ$ in air. What happens if it is under water, $n = \\tfrac43$? ($\\sin45^\\circ = 0.71$)',
          qn: 'This glass prism, of index one point five, turns light through ninety degrees in air. What happens if the prism is under water, of index four thirds? Sine forty five is nought point seven one.',
          o: ['It works just as well', 'Nothing gets into the glass', 'It works only for red light', 'Most of the light leaks out'], c: 3, a: 'Most of it leaks out',
          fig: [
            { t: 'path', pts: prism, close: true, col: 'blue', fill: 'rgba(90,140,200,.18)', w: 3 }, { t: 'path', pts: [[582, 290], [770, 290], [770, 480]], col: 'gold', w: 3.4 },
            { t: 'flow', pts: [[582, 290], [770, 290], [770, 480]], speed: 70, n: 7, col: 'gold2', r: 4.5, at: 0 }, { t: 'line', x1: 725, y1: 335, x2: 850, y2: 210, col: 'dim', dash: [6, 6], w: 1.8 }, { t: 'text', x: 712, y: 314, s: '$45^\\circ$', al: 'c', px: 18 } ],
          w: ['In air: $\\sin C = \\tfrac23 = 0.67$, and $0.71$ is more: trapped', 'In water: $\\sin C = \\tfrac43\\div\\tfrac32 = \\tfrac89$, and $0.71$ is less', 'So it goes through'],
          an: "Most of it leaks out. In air, sine C is two thirds, and nought point seven one beats it. So it's trapped. Under water, sine C is eight ninths, and nought point seven one doesn't make it. That's also why a wet diamond loses some of its sparkle." } ] },

      { t: 'Fibres and shallow pools', sub: 'Light that arrives late, coins that float', s: [
        { k: 'draw', h: 'A race inside a fibre',
          n: "An optical fibre is a glass core in a coat of slightly smaller index. Light hits the wall at a slant and it's trapped, thousands of times over. But here's the catch. One ray goes straight down the middle. Another zigzags. Same speed, longer path, so it arrives late. The worst one hits the wall at the critical angle. If sine C is nought point nine, then for every nought point nine metres along, it travels one. So a sharp flash comes out smeared.",
          items: [
            { t: 'rect', x: 60, y: 190, w: 850, h: 170, col: 'dim', fill: 'rgba(90,140,200,.07)', at: 0 }, { t: 'rect', x: 60, y: 220, w: 850, h: 110, col: 'blue', fill: 'rgba(90,140,200,.2)', at: 0 },
            { t: 'text', x: 480, y: 165, s: 'coat: smaller $n$', al: 'c', col: 'dim', px: 18, at: 0 },
            { t: 'mover', x: `70+${FS}`, y: 275, r: 9, col: 'gold', trail: .5, at: 0 },
            { t: 'mover', x: `70+${FX}`, y: `220+110*abs(2*(${Q}/2-floor(${Q}/2))-1)`, r: 9, col: 'rose', trail: .5, at: 0 },
            { t: 'text', x: 80, y: 395, s: 'straight: first', col: 'gold', at: 3 }, { t: 'text', x: 80, y: 430, s: 'zigzag: late', col: 'rose', at: 5 },
            { t: 'path', pts: [[520, 400], [700, 487.2], [520, 487.2]], close: true, col: 'lime', w: 2.6, at: 7 }, { t: 'text', x: 632, y: 432, s: '$1$ m of glass', col: 'rose', at: 7 }, { t: 'text', x: 610, y: 508, s: '$0.9$ m along', al: 'c', col: 'gold', at: 7 } ] },
        { k: 'draw', h: 'A coin that seems to float',
          n: "A coin lies on the bottom, and you look from straight above. Two rays leave it, and bend outwards at the surface. Your brain doesn't know about Snell. It traces the rays straight back, and they meet up here. So the coin seems nearer. For small angles, the depth is simply divided by n. Water two metres deep looks one and a half. So test it with your foot, not your eyes.",
          items: [
            { t: 'rect', x: 120, y: 230, w: 480, h: 270, col: 'blue', fill: 'rgba(90,140,200,.13)', at: 0 }, { t: 'circle', x: 330, y: 478, r: 11, fill: 'gold', col: 'gold', at: 0 }, { t: 'text', x: 350, y: 484, s: 'coin', col: 'gold', at: 0 },
            ...[38, 72].flatMap(d => { const s = d / Math.hypot(d, 248), S = s * 4 / 3, q = S / Math.sqrt(1 - S * S), D = d / q; return [{ t: 'path', pts: [[330, 478], [330 + d, 230], [330 + d + 120 * q, 110]], col: 'gold2', w: 3, at: 1, dur: 2 }, { t: 'line', x1: 330 + d, y1: 230, x2: 330, y2: 230 + D, col: 'rose', dash: [7, 6], w: 2.4, at: 3 }]; }),
            { t: 'circle', x: 330, y: 415, r: 9, col: 'rose', at: 3.5 }, { t: 'text', x: 315, y: 400, s: 'it seems here', al: 'r', col: 'rose', at: 4 },
            { t: 'brace', x1: 650, y1: 232, x2: 650, y2: 478, at: 5 }, { t: 'text', x: 664, y: 440, s: '$d$', at: 5 }, { t: 'brace', x1: 720, y1: 232, x2: 720, y2: 415, col: 'rose', at: 5 }, { t: 'text', x: 734, y: 325, s: '$d\' = \\dfrac dn$', col: 'rose', px: 24, at: 5 },
            { t: 'text', x: 680, y: 150, s: '$2.0\\,\\text{m}$ looks $1.5\\,\\text{m}$', col: 'lime', at: 6 } ] },
        { k: 'calc', h: 'Two layers', q: 'A glass plate $3\\,\\text{cm}$ thick, $n = \\tfrac32$, covers a tank of water $12\\,\\text{cm}$ deep, $n = \\tfrac43$. From straight above, how far below the top of the glass does the bottom seem to be?',
          qn: 'A glass plate three centimetres thick covers water twelve centimetres deep. From straight above, how far down does the bottom seem to be? Glass is three halves, water is four thirds.',
          fig: [
            { t: 'rect', x: 610, y: 150, w: 190, h: 60, col: 'blue', fill: 'rgba(90,140,200,.3)' }, { t: 'rect', x: 610, y: 210, w: 190, h: 240, col: 'blue', fill: 'rgba(90,140,200,.1)' },
            { t: 'text', x: 705, y: 180, s: 'glass, $3$ cm', al: 'c' }, { t: 'text', x: 705, y: 300, s: 'water, $12$ cm', al: 'c' },
            { t: 'line', x1: 600, y1: 370, x2: 850, y2: 370, col: 'rose', dash: [7, 6], w: 3, step: 2 }, { t: 'brace', x1: 840, y1: 150, x2: 840, y2: 370, col: 'rose', step: 2 }, { t: 'text', x: 854, y: 260, s: '$11$ cm', col: 'rose', step: 2 } ],
          steps: [
            { s: 'Glass: $3\\div\\tfrac32 = 2\\,\\text{cm}$', why: 'each layer is divided by its own $n$', n: 'Each layer shrinks by its own index. Three centimetres of glass looks like two.' },
            { s: 'Water: $12\\div\\tfrac43 = 9\\,\\text{cm}$', why: 'three quarters of 12', n: 'Twelve of water looks like three quarters of that, nine.' },
            { s: 'Together: $11\\,\\text{cm}$', why: 'apparent depths add', n: 'Add them. Eleven centimetres, where there are really fifteen.' } ] },
        { k: 'q', q: 'A bird is $6\\,\\text{m}$ above calm water, $n = \\tfrac43$. To a fish straight below, how high above the surface does it seem?',
          qn: 'A bird is six metres above calm water. To a fish straight below, looking up, how high above the surface does the bird seem?',
          o: ['$4.5\\,\\text{m}$', '$8\\,\\text{m}$', '$6\\,\\text{m}$', '$3\\,\\text{m}$'], c: 1, a: '$8\\,\\text{m}$',
          fig: [
            { t: 'rect', x: 590, y: 350, w: 330, h: 130, col: 'blue', fill: 'rgba(90,140,200,.14)' }, { t: 'art', x: 740, y: '200+6*sin(2*t)', paths: [{ d: 'M-34 -12Q-16 -22 0 0Q16 -22 34 -12', col: 'gold', w: 4 }], at: 0 },
            { t: 'art', x: '740+5*sin(1.3*t)', y: 430, paths: [{ d: 'M-26 0Q0 -20 22 0Q0 20 -26 0ZM20 0L38 -12L38 12Z', fill: 'rose' }], at: 0 }, { t: 'brace', x1: 830, y1: 205, x2: 830, y2: 350 }, { t: 'text', x: 844, y: 278, s: '$6\\,\\text{m}$' } ],
          w: ['Into water the rays bend towards the normal', 'Traced back, they meet higher up: $6\\times\\tfrac43 = 8\\,\\text{m}$', '$4.5$ is what you get for looking down'],
          an: "Eight metres. This time the rays go into the water, and bend towards the normal. Trace those back and they meet higher up. So you multiply by four thirds. The fish thinks the danger is further off than it is. Bad news for the fish." } ] },

      { t: 'Mirrors', sub: 'One rule, three surprises', s: [
        { k: 'draw', h: 'A corner that sends light home',
          n: "Two mirrors, at right angles. A ray comes in, hits one, hits the other, and leaves. Now I swing the ray about. Look at the way out. It always goes back parallel to the way in. Here's why. The floor mirror turns down into up. The wall mirror turns left into right. Do both, and the whole direction is reversed. Bicycle reflectors are full of such corners, so a car's light goes straight back to the car.",
          items: [
            { t: 'line', x1: 220, y1: 110, x2: 220, y2: 480, col: 'blue', w: 6, at: 0 }, { t: 'line', x1: 220, y1: 480, x2: 800, y2: 480, col: 'blue', w: 6, at: 0 },
            { t: 'line', x1: `350+330*cos(${PH})`, y1: `480-330*sin(${PH})`, x2: 350, y2: 480, col: 'gold', w: 4, dur: .4, at: 0 },
            { t: 'arrow', x1: `350+330*cos(${PH})`, y1: `480-330*sin(${PH})`, x2: `350+190*cos(${PH})`, y2: `480-190*sin(${PH})`, col: 'gold', w: 4, dur: .4, at: 0 },
            { t: 'line', x1: 350, y1: 480, x2: 220, y2: `480-130*${TN}`, col: 'gold2', w: 4, dur: .4, at: 0 },
            { t: 'arrow', x1: 220, y1: `480-130*${TN}`, x2: `220+190*cos(${PH})`, y2: `480-130*${TN}-190*sin(${PH})`, col: 'lime', w: 4, dur: .4, at: 0 },
            { t: 'text', x: 612, y: 220, s: 'gold: the way in', col: 'gold', at: 1 }, { t: 'text', x: 612, y: 260, s: 'green: the way out', col: 'lime', at: 1 },
            { t: 'text', x: 612, y: 340, s: 'floor: down becomes up', at: 6 }, { t: 'text', x: 612, y: 385, s: 'wall: left becomes right', at: 7 }, { t: 'text', x: 612, y: 430, s: 'both: straight back', col: 'lime', at: 8 } ] },
        { k: 'q', q: 'You are $1.80\\,\\text{m}$ tall. What is the shortest upright mirror in which you can see all of yourself, and where do you stand?',
          qn: 'You are one metre eighty tall. What is the shortest upright mirror in which you can see all of yourself?',
          o: ['$1.80\\,\\text{m}$, at any distance', '$0.90\\,\\text{m}$, only from far away', '$0.90\\,\\text{m}$, at any distance', '$0.45\\,\\text{m}$, at any distance'], c: 2, a: '$0.90\\,\\text{m}$, at any distance',
          fig: [
            { t: 'line', x1: 600, y1: 440, x2: 930, y2: 440, col: 'dim', w: 2 }, { t: 'circle', x: 640, y: 155, r: 15, col: 'ink', w: 3 }, { t: 'path', pts: [[640, 170], [640, 340], [622, 440]], w: 3 }, { t: 'line', x1: 640, y1: 340, x2: 658, y2: 440, w: 3 }, { t: 'path', pts: [[612, 260], [640, 200], [668, 260]], w: 3 },
            { t: 'line', x1: 850, y1: 147.5, x2: 850, y2: 297.5, col: 'blue', w: 7 }, { t: 'path', pts: [[658, 440], [850, 297.5], [655, 155]], col: 'gold', w: 2.6 }, { t: 'path', pts: [[645, 140], [850, 147.5], [655, 155]], col: 'gold2', w: 2.6 } ],
          w: ['Light from your toes bounces half-way between toes and eyes', 'The same for the top of your head: half your height', 'Step back and the geometry scales: nothing changes'],
          an: "Ninety centimetres, at any distance. Light from your toes bounces off the mirror halfway between your toes and your eyes. So half your height is enough. Step back, and every triangle scales up together. Try it tonight. It annoys everyone." } ] },

      { t: 'Round 0, and one step further', sub: 'Speed, wet roads and a block', s: [
        { k: 'tip', h: 'Round 0: ask which way the light is going',
          p: 'Into a larger $n$: bends towards the normal, never trapped. Into a smaller $n$: bends away, may be trapped. Changed frequency, or a sine above 1? Dead. Most questions lose two options here.',
          n: "In Round nought, one question comes before any sum. Which way is the light going? Into a larger index it bends in, and it's never trapped. Into a smaller one it bends out, and it may be. That alone usually kills two options. And a sine above one is always dead." },
        { k: 'draw', h: 'The road that looks wet',
          n: "One step further. On a hot day, the air just above the road is hotter, and its index is a tiny bit smaller. Cut that air into thin flat layers. You know this one! n sine theta is the same in every layer. So as n falls, the sine has to grow. When it gets to one, the ray is level, and then it curves back up. Your brain traces it back into the road, and sees sky down there. It says water. It's sky.",
          items: [
            { t: 'rect', x: 60, y: 455, w: 840, h: 40, col: 'dim', fill: 'rgba(160,160,160,.2)', at: 0 }, { t: 'text', x: 480, y: 476, s: 'hot road', al: 'c', col: 'dim', px: 18, at: 0 },
            ...[425, 385, 340, 290, 235].map((y, i) => ({ t: 'line', x1: 60, y1: y, x2: 900, y2: y, col: i < 2 ? 'rose' : 'dim', w: 1.2, dash: [4, 8], at: 2 })),
            { t: 'text', x: 890, y: 405, s: 'hot: smaller $n$', al: 'r', col: 'rose', px: 18, at: 1 }, { t: 'text', x: 890, y: 212, s: 'cooler: larger $n$', al: 'r', col: 'dim', px: 18, at: 1 },
            { t: 'path', pts: mirage, col: 'gold', w: 3.6, at: 5, dur: 5 }, { t: 'flow', pts: mirage, speed: 90, n: 9, col: 'gold2', r: 4.5, at: 7 },
            { t: 'circle', x: 820, y: 240, r: 11, fill: 'ink', at: 0 }, { t: 'text', x: 840, y: 240, s: 'eye', at: 0 }, { t: 'text', x: 130, y: 215, s: 'from the sky', col: 'gold', al: 'c', at: 5 },
            { t: 'text', x: 480, y: 150, s: '$n\\sin\\theta$ is the same in every layer', al: 'c', col: 'lime', at: 4 }, { t: 'text', x: 480, y: 363, s: 'level here: $\\sin\\theta = 1$', al: 'c', col: 'lime', px: 18, at: 7 } ] },
        { k: 'tip', oly: true, h: 'The quickest way',
          p: 'A lifeguard runs fast and swims slowly, so her quickest path has a kink at the water. The kink obeys $\\dfrac{\\sin\\theta_1}{v_1} = \\dfrac{\\sin\\theta_2}{v_2}$. That is Snell. Light takes the path of least time.',
          n: "And here's the deepest way to see all this. A lifeguard runs fast and swims slowly. Her quickest path to a swimmer has a kink at the water's edge. Work out the kink, and you get Snell's law. Light does the same. Between two points, it takes the quickest way. How does it know? Save that one for quantum physics." },
        { k: 'xq', ctx: 'In the style of Round 0. A ray in air enters the flat top of a glass block, $n = \\sqrt2$, at $45^\\circ$ to the normal. It then meets the upright side of the block.',
          ctxn: 'A last one, in the style of Round nought. A ray enters the flat top of a glass block at forty five degrees. The index is root two. Then it meets the upright side of the block.',
          fig: [
            { t: 'rect', x: 600, y: 370, w: 230, h: 145, col: 'blue', fill: 'rgba(90,140,200,.16)' }, { t: 'arrow', x1: 708, y1: 318, x2: 760, y2: 370, col: 'gold' }, { t: 'line', x1: 760, y1: 325, x2: 760, y2: 425, col: 'dim', dash: [5, 6], w: 1.6 },
            { t: 'line', x1: 760, y1: 370, x2: 830, y2: 370 + 70 * Math.sqrt(3), col: 'gold' }, { t: 'text', x: 618, y: 490, s: '$n = \\sqrt2$', col: 'blue' } ],
          parts: [
            { q: 'Find the angle of refraction at the top.', m: 2, a: ['M1 $\\sin45^\\circ = \\sqrt2\\,\\sin r$', 'A1 $\\sin r = \\tfrac12$, $r = 30^\\circ$'], an: 'Sine forty five is one over root two. Divide by root two again and you get a half. So r is thirty degrees.' },
            { q: 'Show that no light gets out at the side.', m: 2, a: ['M1 at the side, $90 - 30 = 60^\\circ$ from its normal', 'A1 $\\sin C = 1/\\sqrt2$, so $C = 45^\\circ$, and $60^\\circ > 45^\\circ$'], an: 'The side is upright, so its normal is level. Measured from that, the ray is at sixty degrees. Sine C is one over root two, so C is forty five. Sixty is more, and the light is trapped.' },
            { q: 'It goes on to the flat base. At what angle does it leave?', m: 1, a: ['B1 $45^\\circ$: the base is parallel to the top'], an: 'It reaches the base at thirty degrees, the same as at the top. So it comes out at forty five. Parallel faces give the angle back.' } ] },
        { k: 'sum', h: 'What to keep',
          p: ['$f$ stays; $v$ and $\\lambda$ are divided by $n$', '$n\\sin\\theta$ is shared by every flat layer', 'Trapped only towards a smaller $n$: $\\sin C = n_2/n_1$', 'Looking down into water: depth divided by $n$', 'Two mirrors at $90^\\circ$ send a ray straight back', 'The circle: all the sky, inside the critical angle'],
          n: "Frequency stays, and speed and wavelength are divided by n. In flat layers, n sine theta is shared, so skip the middle. Light is trapped only on its way to a smaller index. Depths are divided by n. A right-angled corner sends light home. And the circle in the ceiling? It's the whole sky, squeezed inside the critical angle. Nobody cut a hole. Now try the questions." } ] },
    ],
  });
})();
