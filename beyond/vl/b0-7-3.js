// BPhO Round 0, 7.3: Interference and diffraction. Video lesson script (format: beyond/FORMAT.md section 7).
// Colours: first wave blue, second wave rose, the sum and the point we watch gold, path difference and answers lime, laser light red.
(function () {
  const PI = Math.PI, N = (v, d = 3) => String(+v.toFixed(d)), sinc = v => Math.abs(v) < 1e-6 ? 1 : Math.sin(PI * v) / (PI * v);
  // light on a wall: upright bars, brightness from the one-slit pattern, v in units of the first dark place; x is an expression of v
  const mix = a => `rgb(${[[16, 40, 33], [244, 98, 88]].reduce((p, q) => p.map((v, i) => Math.round(v + (q[i] - v) * a))).join(',')})`;
  const wall = (y, h, x, w, top, step, o) => { const L = [], n = Math.round(2 * top / step); for (let i = 0; i <= n; i++) { const v = -top + i * step, a = Math.pow(Math.abs(sinc(v)), .9); if (a < .06) continue; L.push(Object.assign({ t: 'art', x: x(v), y, paths: [{ d: `M${-w / 2} 0H${w / 2}V${h}H${-w / 2}Z`, fill: mix(a) }], dur: .2 }, o)); } return L; };
  // a wave that runs along a slanted line from a source; crest spacing lam, all in step at the source
  const ray = (x0, y0, x1, y1, n, A, lam, w, o) => { const D = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / D, uy = (y1 - y0) / D, at = i => { const s = D * i / n, q = `${A}*sin(${N(2 * PI * s / lam)}-${w}*t)`; return [`${N(x0 + ux * s, 1)}+${N(-uy)}*${q}`.replace('+-', '-'), `${N(y0 + uy * s, 1)}+${N(ux)}*${q}`]; }; return Array.from({ length: n }, (_, i) => { const a = at(i), b = at(i + 1); return Object.assign({ t: 'line', x1: a[0], y1: a[1], x2: b[0], y2: b[1], w: 2.8, dur: .25 }, o); }); };
  const spk = (x, y, o) => Object.assign({ t: 'art', x, y, paths: [{ d: 'M-34 -18L-14 -18L12 -40L12 40L-14 18L-34 18Z', fill: 'dim' }] }, o);
  const fr = (y, k0, x, col, o, w = 13, h = 46) => Array.from({ length: 2 * k0 + 1 }, (_, i) => Object.assign({ t: 'line', x1: x(i - k0), y1: y, x2: x(i - k0), y2: y + h, col, w, dur: .25 }, o));
  const cos2 = (x0, x1, base, top, W) => Array.from({ length: 161 }, (_, i) => { const x = x0 + (x1 - x0) * i / 160; return [x, base - top * Math.cos(PI * (x - (x0 + x1) / 2) / W) ** 2]; });
  const many = (n, x0, x1, base, top, W) => Array.from({ length: 401 }, (_, i) => { const x = x0 + (x1 - x0) * i / 400, p = PI * (x - (x0 + x1) / 2) / W, s = Math.sin(p), v = Math.abs(s) < 1e-4 ? 1 : (Math.sin(n * p) / (n * s)) ** 2; return [x, base - top * v]; });
  const S20 = Math.sin(20 * PI / 180), C20 = Math.cos(20 * PI / 180);
  const SL = Array.from({ length: 7 }, (_, i) => 130 + 45 * i), ux = Math.cos(PI / 6), uy = .5;      // seven slits, beam 30 degrees down, 22.5 px between crests
  const beams = (x, y, R, q, n, o) => Array.from({ length: 2 * n + 1 }, (_, i) => { const s = (i - n) * q; return Object.assign({ t: 'arrow', x1: x, y1: y, x2: x + R * s, y2: y - R * Math.sqrt(1 - s * s), col: i === n ? 'gold' : 'blue', w: 2.6 }, o); });
  const half = (x, y, R) => Array.from({ length: 61 }, (_, i) => [x + R * Math.cos(PI * i / 60), y - R * Math.sin(PI * i / 60)]);
  const Q = '(1.7+0.9*sin(0.7*t))';

  BVL.add('b0-7-3', {
    title: 'Interference and diffraction',
    intro: 'Measure the thickness of a hair with a school ruler, and find that one question about two waves runs loudspeakers, double slits, gratings and lasers. No calculator, as Round 0 wants it.',
    chapters: [
      { t: 'Measure a hair with a ruler', sub: 'The thinner it is, the bigger it looks', s: [
        { k: 'draw', h: 'A hair, a laser and a wall',
          n: "Pull out a hair. Tape it across a laser pointer, and aim at a wall five metres away. Never at eyes. You'd expect a red spot with a thin shadow. You get this. Red dashes, marching sideways, with dark gaps between them. Now use a thinner hair. The whole pattern gets wider! The smaller the thing, the bigger the picture. So you can measure a hair from across the room, with a school ruler.",
          items: [
            { t: 'rect', x: 90, y: 150, w: 130, h: 44, col: 'dim', fill: 'rgba(150,160,150,.18)', at: 1 }, { t: 'text', x: 155, y: 172, s: 'laser', al: 'c', px: 18, at: 1 },
            { t: 'line', x1: 222, y1: 172, x2: 330, y2: 172, col: 'red', w: 4, at: 1 },
            { t: 'line', x1: 332, y1: 125, x2: 332, y2: 220, col: 'gold2', w: 4, at: 0, until: 6 }, { t: 'line', x1: 332, y1: 125, x2: 332, y2: 220, col: 'gold2', w: 2, at: 6 }, { t: 'text', x: 332, y: 240, s: 'hair', al: 'c', col: 'gold2', px: 18, at: 0 },
            { t: 'line', x1: 336, y1: 172, x2: 800, y2: 172, col: 'red', w: 2, dash: [7, 7], at: 1 }, { t: 'line', x1: 805, y1: 120, x2: 805, y2: 224, col: 'ink', w: 5, at: 1 }, { t: 'text', x: 805, y: 242, s: 'wall', al: 'c', px: 18, at: 1 },
            { t: 'text', x: 570, y: 150, s: '5 m', al: 'c', col: 'dim', px: 18, at: 1 },
            { t: 'text', x: 480, y: 300, s: 'the wall, from in front', al: 'c', col: 'dim', px: 18, at: 4 },
            ...wall(325, 62, v => 480 + 60 * v, 7, 3, .1, { at: 4, until: 6 }),
            ...wall(325, 62, v => `480+${N(60 * v, 1)}*(2-exp(0-1.1*t))`.replace('+-', '-'), 13, 3, .1, { at: 6 }),
            { t: 'text', x: 480, y: 440, s: 'thinner hair, wider pattern', al: 'c', col: 'lime', px: 24, at: 7 } ] },
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Say where two speakers go quiet, and why', 'Use $w = \\lambda D/a$ by ratios', 'Count every beam from a grating', 'Turn a laser pattern into the thickness of a hair'],
          n: "By the end you'll have that thickness. And you'll know why two speakers can make silence. One question does all of it." } ] },

      { t: 'The one question', sub: 'How many wavelengths further?', s: [
        { k: 'draw', h: 'Three metres, four metres, five',
          n: "Two speakers play one note, in step. You stand here, at the gold dot. The blue sound comes four units, the rose one five. So rose has come one unit further. Here that's exactly one wavelength. Crest meets crest, and your ear swings twice as far. Now a lower note, with twice the wavelength. Same room, same dot. But one unit is now half a wavelength. Crest meets trough. Silence!",
          items: [
            spk(140, 150, { at: 0 }), spk(140, 450, { at: 0 }),
            ...ray(155, 150, 555, 150, 90, 15, 100, 3, { col: 'blue', at: 2, until: 6 }), ...ray(155, 450, 555, 150, 112, 15, 100, 3, { col: 'rose', at: 2, until: 6 }),
            ...ray(155, 150, 555, 150, 90, 15, 200, 3, { col: 'blue', at: 6 }), ...ray(155, 450, 555, 150, 112, 15, 200, 3, { col: 'rose', at: 6 }),
            { t: 'circle', x: 555, y: 150, r: 9, col: 'gold', fill: 'gold', at: 1 },
            { t: 'text', x: 355, y: 118, s: '4', al: 'c', col: 'blue', px: 24, at: 2 }, { t: 'text', x: 400, y: 312, s: '5', al: 'c', col: 'rose', px: 24, at: 2 },
            { t: 'text', x: 740, y: 145, s: 'at the gold dot', al: 'c', col: 'gold', at: 5 },
            { t: 'line', x1: 640, y1: 280, x2: 860, y2: 280, col: 'dim', w: 1.4, dash: [5, 6], at: 5 },
            { t: 'mover', x: 670, y: '280-32*sin(0-3*t)', r: 10, col: 'blue', at: 5, until: 6 }, { t: 'mover', x: 740, y: '280-32*sin(0-3*t)', r: 10, col: 'rose', at: 5, until: 6 }, { t: 'mover', x: 820, y: '280-64*sin(0-3*t)', r: 13, col: 'gold', at: 5, until: 6 },
            { t: 'mover', x: 670, y: '280-32*sin(0-3*t)', r: 10, col: 'blue', at: 6 }, { t: 'mover', x: 740, y: '280+32*sin(0-3*t)', r: 10, col: 'rose', at: 6 }, { t: 'circle', x: 820, y: 280, r: 13, col: 'gold', fill: 'gold', at: 6 },
            { t: 'text', x: 705, y: 370, s: 'each alone', al: 'c', px: 17, col: 'dim', at: 5 }, { t: 'text', x: 820, y: 370, s: 'both', al: 'c', px: 17, col: 'gold', at: 5 },
            { t: 'text', x: 745, y: 430, s: 'further by $\\lambda$: loud', al: 'c', col: 'lime', px: 23, at: 5, until: 6 }, { t: 'text', x: 745, y: 430, s: 'further by $\\tfrac12\\lambda$: quiet', al: 'c', col: 'lime', px: 23, at: 9 } ] },
        { k: 'def', term: 'Path difference', text: 'The extra distance one wave travels, counted in wavelengths. A whole number: strong. A whole number and a half: weak. (For two sources that start in step.)',
          n: "That extra distance is the path difference. Count it in wavelengths. A whole number, strong. A whole number and a half, weak. That's the question for the whole lesson." },
        { k: 'draw', h: 'Walk past the speakers',
          n: "Now walk in a line past the two speakers. The gold bar is how loud it is. In the middle the paths are equal, so it's loud. Move a bit, and one path grows while the other shrinks. Quiet. A bit more, and loud again. You're walking through stripes of sound. Try it at home with one steady note, and your family will love you.",
          items: [
            spk(150, 250, { at: 0 }), spk(150, 370, { at: 0 }),
            { t: 'line', x1: 560, y1: 110, x2: 560, y2: 510, col: 'dim', dash: [5, 7], w: 1.6, at: 0 },
            { t: 'line', x1: 168, y1: 250, x2: 560, y2: '310+175*sin(0.42*t)', col: 'blue', w: 2.2, at: 0 }, { t: 'line', x1: 168, y1: 370, x2: 560, y2: '310+175*sin(0.42*t)', col: 'rose', w: 2.2, at: 0 },
            { t: 'mover', x: 560, y: '310+175*sin(0.42*t)', r: 12, col: 'gold', at: 0 },
            { t: 'line', x1: 600, y1: '310+175*sin(0.42*t)', x2: '602+230*cos(pi*175*sin(0.42*t)/80)^2', y2: '310+175*sin(0.42*t)', col: 'gold', w: 14, at: 0 },
            { t: 'path', pts: Array.from({ length: 161 }, (_, i) => { const y = 120 + 380 * i / 160; return [602 + 230 * Math.cos(PI * (y - 310) / 80) ** 2, y]; }), col: 'dim', w: 2, at: 4 },
            { t: 'text', x: 850, y: 310, s: 'loud', col: 'gold', at: 2 }, { t: 'text', x: 850, y: 350, s: 'quiet', col: 'dim', px: 18, at: 4 }, { t: 'text', x: 850, y: 230, s: 'loud', col: 'gold', at: 5 }, { t: 'text', x: 850, y: 390, s: 'loud', col: 'gold', at: 5 } ] },
        { k: 'calc', h: 'The quiet note', q: 'Speakers in step stand $3.0\\,\\text{m}$ apart. You are $4.0\\,\\text{m}$ straight out from one. Sound: $340\\,\\text{m s}^{-1}$. Find the lowest note you hardly hear.',
          qn: 'Two speakers in step stand three metres apart. You are four metres straight out in front of one of them. Sound goes at three hundred and forty metres per second. What is the lowest frequency that you hardly hear?',
          fig: [spk(620, 200), spk(620, 395), { t: 'line', x1: 640, y1: 200, x2: 900, y2: 200, col: 'blue' }, { t: 'line', x1: 640, y1: 395, x2: 900, y2: 200, col: 'rose' }, { t: 'circle', x: 900, y: 200, r: 9, col: 'gold', fill: 'gold' }, { t: 'text', x: 770, y: 175, s: '4 m', al: 'c', col: 'blue' }, { t: 'text', x: 590, y: 298, s: '3 m', al: 'c', col: 'dim' }, { t: 'text', x: 800, y: 322, s: '5 m', al: 'c', col: 'rose', step: 0 } ],
          steps: [
            { s: '3, 4, so the long side is $5\\,\\text{m}$', why: 'a right-angled triangle', n: 'Three and four at a right angle. The long side is five.' },
            { s: 'Path difference: $5 - 4 = 1\\,\\text{m}$', why: 'far minus near', n: 'So one sound comes a metre further.' },
            { s: 'Lowest quiet note: $\\tfrac12\\lambda = 1\\,\\text{m}$, $\\lambda = 2\\,\\text{m}$', why: 'low note, long wave', n: 'A low note means a long wave. The longest one that cancels has half a wavelength in that metre. So the wavelength is two metres.' },
            { s: '$f = \\dfrac{340}{2} = 170\\,\\text{Hz}$', why: '$f = v/\\lambda$', n: 'A hundred and seventy hertz. Double it, and the metre is a whole wavelength, so it is loud.' } ] },
        { k: 'q', q: 'The two wires of one speaker are swapped. You stand at equal distances from both speakers. You hear',
          qn: 'Somebody swaps the two wires at the back of one speaker. You stand at equal distances from both. What do you hear as the note goes up?',
          o: ['loud sound at every frequency', 'loud and quiet by turns', 'almost nothing, at every frequency', 'half as much as before'], c: 2, a: 'Almost nothing, at every frequency',
          fig: [spk('640+5*sin(5*t)', 210, {}), spk('640-5*sin(5*t)', 400, {}), { t: 'line', x1: 665, y1: 210, x2: 870, y2: 305, col: 'blue' }, { t: 'line', x1: 665, y1: 400, x2: 870, y2: 305, col: 'rose' }, { t: 'circle', x: 870, y: 305, r: 10, col: 'gold', fill: 'gold' }, { t: 'text', x: 640, y: 150, s: 'one moves out…', al: 'c', col: 'blue', px: 18 }, { t: 'text', x: 640, y: 462, s: '…as the other moves in', al: 'c', col: 'rose', px: 18 } ],
          w: ['The cones now move in opposite ways', 'Equal paths keep them opposite, whatever $\\lambda$ is', '"By turns" needs a path difference'],
          an: "Almost nothing, at every frequency. One cone pushes while the other pulls, and the paths are equal, so they stay opposite. If your new stereo has no bass, check the wires." } ] },

      { t: 'Two slits', sub: 'The same thing, with light', s: [
        { k: 'draw', h: 'The little lime triangle',
          n: "For light, we split one wave with two slits, a distance a apart. A far screen means the two rays are nearly parallel. Drop a perpendicular. The lower ray has this lime piece further to go. The angle in this triangle is the same theta. So the extra path is a sine theta. Now step back. At a distance D, a place x up the screen has an angle of about x over D.",
          items: [
            { t: 'line', x1: 130, y1: 112, x2: 130, y2: 202, col: 'ink', w: 5, at: 0 }, { t: 'line', x1: 130, y1: 218, x2: 130, y2: 392, col: 'ink', w: 5, at: 0 }, { t: 'line', x1: 130, y1: 408, x2: 130, y2: 500, col: 'ink', w: 5, at: 0 },
            { t: 'brace', x1: 92, y1: 210, x2: 92, y2: 400, at: 0 }, { t: 'text', x: 70, y: 305, s: '$a$', al: 'c', px: 24, at: 0 },
            { t: 'arrow', x1: 130, y1: 210, x2: 130 + 270 * C20, y2: 210 - 270 * S20, col: 'blue', at: 1 }, { t: 'arrow', x1: 130, y1: 400, x2: 130 + 335 * C20, y2: 400 - 335 * S20, col: 'rose', at: 1 },
            { t: 'line', x1: 130, y1: 210, x2: 130 + 190 * S20 * C20, y2: 400 - 190 * S20 * S20, col: 'dim', dash: [6, 6], w: 2, at: 2 },
            { t: 'line', x1: 130, y1: 400, x2: 130 + 190 * S20 * C20, y2: 400 - 190 * S20 * S20, col: 'lime', w: 7, at: 3 },
            { t: 'angle', x: 130, y: 210, r: 62, a0: -PI / 2, a1: -PI / 2 + PI / 9, col: 'gold', at: 4 }, { t: 'text', x: 149, y: 292, s: '$\\theta$', al: 'c', col: 'gold', at: 4 },
            { t: 'line', x1: 130, y1: 400, x2: 420, y2: 400, col: 'dim', dash: [5, 7], w: 1.6, at: 4 }, { t: 'angle', x: 130, y: 400, r: 130, a0: 0, a1: PI / 9, col: 'gold', at: 4 }, { t: 'text', x: 280, y: 374, s: '$\\theta$', al: 'c', col: 'gold', at: 4 },
            { t: 'text', x: 200, y: 440, s: 'extra path $= a\\sin\\theta$', col: 'lime', px: 23, at: 5 },
            { t: 'line', x1: 590, y1: 285, x2: 590, y2: 315, col: 'ink', w: 5, at: 6 }, { t: 'line', x1: 890, y1: 170, x2: 890, y2: 420, col: 'ink', w: 4, at: 6 },
            { t: 'line', x1: 590, y1: 300, x2: 890, y2: 300, col: 'dim', dash: [5, 7], w: 1.6, at: 7 }, { t: 'line', x1: 590, y1: 300, x2: 888, y2: 205, col: 'gold', at: 7 },
            { t: 'brace', x1: 590, y1: 345, x2: 888, y2: 345, at: 7 }, { t: 'text', x: 740, y: 370, s: '$D$', al: 'c', at: 7 }, { t: 'brace', x1: 912, y1: 205, x2: 912, y2: 300, at: 7 }, { t: 'text', x: 932, y: 253, s: '$x$', al: 'c', at: 7 },
            { t: 'text', x: 890, y: 150, s: 'screen', al: 'c', px: 18, at: 6 }, { t: 'text', x: 740, y: 440, s: '$\\theta\\approx\\dfrac{x}{D}$', al: 'c', col: 'gold', px: 24, at: 7 } ] },
        { k: 'eq', h: 'The spacing of the fringes',
          lines: ['a\\sin\\theta = m\\lambda \\quad\\text{(bright)}', '\\frac{a\\,x}{D} = m\\lambda', 'w = \\frac{\\lambda D}{a}'], box: 2, note: 'Small angles only. $w$ is from one bright fringe to the next.',
          n: "Bright means a whole number of wavelengths. Put x over D for the sine, and step from one fringe to the next. The spacing is lambda D over a. Small on the bottom means big on the wall." },
        { k: 'draw', h: 'Three changes, no sums',
          n: "So don't calculate. Compare. Here are red fringes. Halve the gap between the slits, and the fringes spread to twice the width. Swap red for blue, and they shrink: shorter waves. Put it all under water, and every wavelength is divided by n, four thirds. So the fringes squeeze to three quarters.",
          items: [
            { t: 'text', x: 60, y: 150, s: 'red light', px: 19, at: 2 }, ...fr(125, 3, k => 560 + 55 * k, 'red', { at: 2 }),
            { t: 'text', x: 60, y: 250, s: '$a$ halved', col: 'lime', px: 21, at: 3 }, ...fr(225, 3, k => `560+${55 * k}*(2-exp(0-1.2*t))`.replace('+-', '-'), 'red', { at: 3 }),
            { t: 'text', x: 60, y: 350, s: 'blue light', col: 'blue', px: 19, at: 4 }, ...fr(325, 3, k => `560+${55 * k}*(0.68+0.32*exp(0-1.2*t))`.replace('+-', '-'), 'blue', { at: 4 }),
            { t: 'text', x: 60, y: 450, s: 'red, under water', col: 'gold', px: 19, at: 5 }, ...fr(425, 3, k => `560+${55 * k}*(0.75+0.25*exp(0-1.2*t))`.replace('+-', '-'), 'red', { at: 5 }) ] },
        { k: 'q', q: 'A double slit gives fringes $2.0\\,\\text{mm}$ apart with $600\\,\\text{nm}$ light. Now the light is $450\\,\\text{nm}$, the screen is twice as far away, and the slits are half as far apart. The fringes are',
          qn: 'Fringes are two millimetres apart with light of six hundred nanometres. Now use four hundred and fifty, put the screen twice as far away, and the slits half as far apart. What is the new spacing?',
          o: ['$1.5\\,\\text{mm}$', '$8.0\\,\\text{mm}$', '$11\\,\\text{mm}$', '$6.0\\,\\text{mm}$'], c: 3, a: '$6.0\\,\\text{mm}$',
          fig: [...fr(200, 2, k => 750 + 26 * k, 'red', {}, 9), { t: 'brace', x1: 750, y1: 270, x2: 776, y2: 270 }, { t: 'text', x: 763, y: 294, s: '2.0 mm', al: 'c', px: 18 }, ...fr(350, 2, k => 750 + 78 * k, 'blue', {}, 9), { t: 'brace', x1: 750, y1: 420, x2: 828, y2: 420 }, { t: 'text', x: 789, y: 444, s: '?', al: 'c', px: 22 } ],
          w: ['$\\times\\tfrac34$ for the light, $\\times2$ for $D$, $\\times2$ for $a$', '$2.0\\times3 = 6.0\\,\\text{mm}$', '$8.0$ forgets the light; $11$ has it upside down'],
          an: 'Six millimetres. Three quarters for the light, then two, then two again. That makes three. Eight forgets the light, and eleven turns it upside down.' },
        { k: 'calc', h: 'When two colours agree', q: 'Slits $0.30\\,\\text{mm}$ apart, screen $2.0\\,\\text{m}$ away, light of $600\\,\\text{nm}$ (orange) mixed with $450\\,\\text{nm}$ (blue). Where, away from the middle, do two bright fringes first coincide?',
          qn: 'Slits nought point three millimetres apart, and a screen two metres away. The light is orange, six hundred nanometres, mixed with blue, four hundred and fifty. Away from the middle, where do two bright fringes first fall together?',
          fig: [...[0, 1, 2, 3].map(k => ({ t: 'line', x1: 590 + 96 * k, y1: 190, x2: 590 + 96 * k, y2: 250, col: '#f0a050', w: 9, step: 0 })), ...[0, 1, 2, 3, 4].map(k => ({ t: 'line', x1: 590 + 72 * k, y1: 275, x2: 590 + 72 * k, y2: 335, col: 'blue', w: 9, step: 1 })),
            ...[4, 8, 12].map(k => ({ t: 'text', x: 590 + 24 * k, y: 170, s: String(k), al: 'c', col: '#f0a050', px: 18, step: 0 })), ...[3, 6, 9, 12].map(k => ({ t: 'text', x: 590 + 24 * k, y: 355, s: String(k), al: 'c', col: 'blue', px: 18, step: 1 })),
            { t: 'arrow', x1: 590, y1: 390, x2: 925, y2: 390, col: 'dim', w: 2 }, { t: 'text', x: 740, y: 415, s: 'distance from the middle / mm', al: 'c', col: 'dim', px: 17 }, { t: 'line', x1: 590, y1: 165, x2: 590, y2: 390, col: 'dim', w: 1.6, dash: [5, 6] }, { t: 'text', x: 590, y: 148, s: 'middle', al: 'c', col: 'dim', px: 17 }, { t: 'hl', x: 858, y: 155, w: 40, h: 215, step: 2 } ],
          steps: [
            { s: 'Orange: $w = \\dfrac{600\\times10^{-9}\\times2.0}{0.30\\times10^{-3}} = 4.0\\,\\text{mm}$', why: '$\\lambda D/a$', n: 'Orange first. Lambda D over a. Six hundred times two, over nought point three, is four thousand. Put in the powers of ten: four millimetres.' },
            { s: 'Blue: $\\tfrac34\\times4.0 = 3.0\\,\\text{mm}$', why: 'only $\\lambda$ has changed', n: "Blue has three quarters of the wavelength, so three millimetres. Don't work it all out again." },
            { s: '4, 8, 12 and 3, 6, 9, 12: at $12\\,\\text{mm}$', why: 'the first number in both lists', n: 'Count in fours, count in threes. They meet at twelve.' } ] } ] },

      { t: 'Where does the light go?', sub: 'Dark places and the energy', s: [
        { k: 'draw', h: 'Brightness across the screen',
          n: "Say one slit alone gives brightness I, everywhere. Open both. In a bright fringe the amplitude doubles, so the brightness is four I. Two slits, four times the light? Look at the dark places. Nothing. On average it's two I, as it should be. So no energy is lost. It has moved next door.",
          items: [
            { t: 'arrow', x1: 110, y1: 460, x2: 900, y2: 460, col: 'dim', w: 2, at: 0 }, { t: 'arrow', x1: 110, y1: 460, x2: 110, y2: 120, col: 'dim', w: 2, at: 0 }, { t: 'text', x: 125, y: 120, s: 'brightness', col: 'dim', px: 18, at: 0 }, { t: 'text', x: 900, y: 490, s: 'place on the screen', al: 'r', col: 'dim', px: 18, at: 0 },
            { t: 'line', x1: 110, y1: 385, x2: 860, y2: 385, col: 'blue', w: 3, at: 0 }, { t: 'text', x: 96, y: 385, s: '$I$', al: 'r', col: 'blue', at: 0 },
            { t: 'path', pts: cos2(110, 860, 460, 300, 150), col: 'gold', w: 3.6, at: 1, dur: 2.5 }, { t: 'text', x: 96, y: 160, s: '$4I$', al: 'r', col: 'gold', at: 2 },
            ...[260, 410, 560, 710].map((x, i) => ({ t: 'circle', x: x, y: 460, r: 7, col: 'rose', fill: 'rose', at: 4 })),
            { t: 'line', x1: 110, y1: 310, x2: 860, y2: 310, col: 'lime', w: 2.6, dash: [9, 7], at: 6 }, { t: 'text', x: 96, y: 310, s: '$2I$', al: 'r', col: 'lime', at: 6 }, { t: 'text', x: 925, y: 284, s: 'average', al: 'r', col: 'lime', px: 18, at: 6 } ] },
        { k: 'q', q: 'You look at the middle of a dark fringe. Then one of the two slits is covered. There it gets',
          qn: 'You watch the middle of a dark fringe. Somebody covers one of the slits. What happens there?',
          o: ['brighter', 'darker still', 'no different', 'half as bright'], c: 0, a: 'Brighter: from $0$ to $I$',
          fig: [{ t: 'path', pts: cos2(590, 910, 400, 200, 160), col: 'gold', w: 3.2 }, { t: 'line', x1: 590, y1: 350, x2: 910, y2: 350, col: 'blue', w: 2.6, dash: [7, 6] }, { t: 'line', x1: 580, y1: 400, x2: 920, y2: 400, col: 'dim', w: 1.8 }, { t: 'circle', x: 670, y: 400, r: 9, col: 'rose', fill: 'rose' }, { t: 'text', x: 670, y: 430, s: 'here', al: 'c', col: 'rose' }, { t: 'text', x: 912, y: 332, s: '$I$', col: 'blue' } ],
          w: ['Nothing is left to cancel the other slit', 'It goes from $0$ to $I$', 'In a bright fringe: $4I$ down to $I$, a quarter'],
          an: 'Brighter. You took light away, and a dark place lit up, as nothing cancels the other slit any more. And a bright place drops from four I to I. A quarter, never a half.' },
        { k: 'tip', warn: true, h: 'Two lamps', wrong: 'Two lamps of the same colour will make fringes.', strikeAt: 1, p: 'Each lamp\'s phase jumps at random, millions of times a second. Coherent means a phase difference that stays fixed. One lamp, split in two, does it.',
          n: "Could you use two red lamps in place of two slits? No. Each lamp's phase jumps about, millions of times a second, and the fringes jump with it. Your eye sees a blur. Coherent means a phase difference that stays fixed. So split one wave, and both halves jump together." } ] },

      { t: 'Ten thousand slits', sub: 'The grating, and counting its beams', s: [
        { k: 'draw', h: 'Everyone in step',
          n: "A grating is a whole crowd of slits, a distance d apart. Look in a direction where each slit is one wavelength behind its neighbour. All of them are in step. Their waves join into straight crests, and a beam leaves at an angle. The step between neighbours is d sine theta. So d sine theta equals n lambda.",
          items: [
            { t: 'line', x1: 200, y1: 112, x2: 200, y2: 418, col: 'ink', w: 7, at: 0 }, ...SL.map(y => ({ t: 'circle', x: 200, y, r: 6, col: 'gold', fill: 'gold', at: 0 })),
            ...[0, 1, 2].map(i => ({ t: 'line', x1: `90+30*(t/1.2+${i}-3*floor((t/1.2+${i})/3))`, y1: 125, x2: `90+30*(t/1.2+${i}-3*floor((t/1.2+${i})/3))`, y2: 405, col: 'blue', w: 2.4, at: 0 })),
            { t: 'brace', x1: 178, y1: 130, x2: 178, y2: 175, at: 0 }, { t: 'text', x: 66, y: 150, s: '$d$', al: 'c', px: 24, at: 0 }, { t: 'line', x1: 80, y1: 152, x2: 170, y2: 152, col: 'dim', w: 1.4, dash: [4, 5], at: 0 },
            ...SL.map((y, i) => ({ t: 'line', x1: 200, y1: y, x2: 200 + (150 + 22.5 * (6 - i)) * ux, y2: y + (150 + 22.5 * (6 - i)) * uy, col: 'dim', w: 1.6, at: 1 })),
            ...[0, 1, 2, 3, 4, 5].map(k => { const s = `(25*(t/1.2+${k}-6*floor((t/1.2+${k})/6)))`; return { t: 'line', x1: `200+${N(ux)}*${s}`, y1: `400+0.5*${s}`, x2: `${N(200 + 135 * ux, 1)}+${N(ux)}*${s}`, y2: `${N(130 + 135 * uy, 1)}+0.5*${s}`, col: 'blue', w: 3, at: 3 }; }),
            { t: 'arrow', x1: 420, y1: 400, x2: 420 + 90 * ux, y2: 445, col: 'gold', w: 5, at: 3 },
            { t: 'line', x1: 200, y1: 130, x2: 200 + 22.5 * ux, y2: 130 + 22.5 * uy, col: 'lime', w: 6, at: 4 },
            { t: 'text', x: 600, y: 160, s: 'step between neighbours:', px: 20, at: 4 }, { t: 'text', x: 600, y: 205, s: '$d\\sin\\theta$', col: 'lime', px: 28, at: 4 },
            { t: 'text', x: 600, y: 300, s: '$d\\sin\\theta = n\\lambda$', col: 'gold', px: 34, at: 5 }, { t: 'text', x: 580, y: 370, s: '$d = \\dfrac1N$, for $N$ lines a metre', px: 19, at: 5 } ] },
        { k: 'draw', h: 'Why so many?',
          n: "Two slits would give the same angles, so why bother with thousands? Go a little off the peak. With two slits, the waves are still nearly in step, so the peak is fat. With thousands, each one is a tiny bit behind the last. Somewhere down the line, one slit is exactly opposite to the first. So everything cancels in pairs. The peaks turn into needles.",
          items: [
            { t: 'text', x: 90, y: 128, s: '2 slits', col: 'blue', px: 20, at: 0 }, { t: 'line', x1: 90, y1: 285, x2: 870, y2: 285, col: 'dim', w: 1.8, at: 0 }, { t: 'path', pts: many(2, 90, 870, 285, 130, 260), col: 'blue', w: 3.2, at: 0, dur: 2 },
            { t: 'line', x1: 505, y1: 145, x2: 505, y2: 480, col: 'rose', w: 1.8, dash: [5, 6], at: 1 }, { t: 'text', x: 518, y: 128, s: 'a little off', col: 'rose', px: 18, at: 1 },
            { t: 'text', x: 90, y: 325, s: 'many slits', col: 'gold', px: 20, at: 3 }, { t: 'line', x1: 90, y1: 480, x2: 870, y2: 480, col: 'dim', w: 1.8, at: 3 }, { t: 'path', pts: many(20, 90, 870, 480, 130, 260), col: 'gold', w: 2.8, at: 5.5, dur: 1.8 },
            { t: 'text', x: 870, y: 508, s: 'direction', al: 'r', col: 'dim', px: 17, at: 0 } ] },
        { k: 'calc', h: 'Count the beams', q: 'Light of $600\\,\\text{nm}$ falls straight on a grating with $400$ lines per millimetre. How many beams come out?',
          qn: 'Light of six hundred nanometres falls straight on a grating with four hundred lines per millimetre. How many beams come out?',
          fig: [{ t: 'line', x1: 565, y1: 440, x2: 935, y2: 440, col: 'ink', w: 3 }, { t: 'arrow', x1: 750, y1: 528, x2: 750, y2: 446, col: 'gold' }, { t: 'text', x: 764, y: 508, s: '600 nm', col: 'gold', px: 18 }, { t: 'text', x: 750, y: 200, s: '400 lines per mm', al: 'c', col: 'dim', px: 18 }, { t: 'path', pts: half(750, 440, 170), col: 'dim', w: 2, step: 0 }, { t: 'text', x: 610, y: 462, s: 'radius $d$', al: 'c', col: 'dim', px: 18, step: 0 },
            ...[1, 2, 3, 4].map(k => ({ t: 'line', x1: 750 + 40.8 * k, y1: 440, x2: 750 + 40.8 * k, y2: 440 - 170 * Math.sqrt(1 - (.24 * k) ** 2), col: 'lime', w: 1.8, dash: [5, 5], step: 1 })), ...[0, 1, 2, 3].map(k => ({ t: 'text', x: 770 + 40.8 * k, y: 462, s: '$\\lambda$', al: 'c', col: 'lime', px: 18, step: 1 })), ...beams(750, 440, 170, .24, 4, { step: 2 }) ],
          steps: [
            { s: '$d = \\dfrac{1\\,\\text{mm}}{400} = 2500\\,\\text{nm}$', why: 'in nanometres, like the light', n: 'One millimetre over four hundred is two thousand five hundred nanometres. Keep it in nanometres, like the light. Draw a half circle with that radius.' },
            { s: '$\\sin\\theta\\le1$, so $n\\le\\dfrac{2500}{600} = 4.2$', why: 'steps of $\\lambda$ that fit', n: "A sine can't beat one. So the question is, how many steps of lambda fit into d? Four, and a bit. Round down, always." },
            { s: '$2\\times4 + 1 = 9$ beams', why: 'both sides, and the middle', n: "Four on each side, and don't forget the one straight on. Nine." } ] },
        { k: 'q', q: 'A grating sends its first-order beam out at $\\sin\\theta = 0.30$. How many beams are there in all?',
          qn: 'A grating sends its first order out at an angle whose sine is nought point three. How many beams are there in all?',
          o: ['3', '4', '7', '9'], c: 2, a: '7',
          fig: [{ t: 'line', x1: 565, y1: 420, x2: 935, y2: 420, col: 'ink', w: 3 }, { t: 'path', pts: half(750, 420, 170), col: 'dim', w: 2 }, ...beams(750, 420, 170, .3, 1, {}), { t: 'text', x: 812, y: 240, s: '0.30', col: 'blue', px: 18 } ],
          w: ['Sines go up in equal steps: $0.3,\\ 0.6,\\ 0.9,\\ 1.2$', '$1.2$ is impossible, so $n = 3$ is the last', '$2\\times3+1 = 7$'],
          an: "Seven. The sines climb in equal steps: point three, point six, point nine, and one point two, which isn't a sine. Three on each side, and the middle." },
        { k: 'draw', h: 'White light: who overlaps?',
          n: "Now white light, from four hundred to seven hundred nanometres. What sets the angle is n lambda. First order, four hundred to seven hundred. Second, eight hundred to fourteen hundred. There's a gap between them. Third, twelve hundred to twenty one hundred. So red of the second lands on violet of the third. On any grating. And red is bent the most here. In a prism, it's violet.",
          items: [
            { t: 'arrow', x1: 90, y1: 450, x2: 910, y2: 450, col: 'dim', w: 2, at: 1 }, { t: 'text', x: 905, y: 500, s: '$n\\lambda$ / nm', al: 'r', col: 'dim', px: 18, at: 1 }, ...[400, 800, 1200, 1600, 2000].map(v => ({ t: 'text', x: 100 + .38 * v, y: 472, s: String(v), al: 'c', col: 'dim', px: 17, at: 1 })),
            ...[[1, 160, 2], [2, 255, 3], [3, 350, 5]].flatMap(([n, y, at]) => { const L = []; for (let i = 0; i < 30; i++) { const x0 = 100 + .38 * n * (400 + 10 * i), x1 = 100 + .38 * n * (410 + 10 * i), h = Math.round(275 - 275 * i / 29); L.push({ t: 'rect', x: x0, y: y - 17, w: x1 - x0, h: 34, fill: `hsl(${h},75%,62%)`, col: `hsl(${h},75%,62%)`, lw: 1, at, dur: .3 }); } L.push({ t: 'text', x: 78, y, s: `$n = ${n}$`, px: 21, al: 'c', at }); return L; }),
            { t: 'line', x1: 366, y1: 130, x2: 366, y2: 200, col: 'dim', w: 1.4, dash: [4, 5], at: 4 }, { t: 'line', x1: 404, y1: 180, x2: 404, y2: 235, col: 'dim', w: 1.4, dash: [4, 5], at: 4 }, { t: 'text', x: 385, y: 205, s: 'gap', al: 'c', px: 17, at: 4 },
            { t: 'hl', x: 556, y: 230, w: 76, h: 145, at: 6 }, { t: 'text', x: 645, y: 300, s: 'overlap', col: 'gold', px: 19, at: 6 } ] } ] },

      { t: 'One slit, one hair', sub: 'Why light spreads at all', s: [
        { k: 'draw', h: 'Every ray has a partner',
          n: "Now only one slit, of width b. Pick the direction where the top edge and the bottom edge differ by one whole wavelength. You'd think that's bright. But cut the slit in two halves. The top ray of each half: half a wavelength apart. They cancel. Slide both down. Still half a wavelength. Every ray has a partner that kills it. Nothing's left, so this direction is dark.",
          items: [
            { t: 'line', x1: 190, y1: 105, x2: 190, y2: 150, col: 'ink', w: 6, at: 0 }, { t: 'line', x1: 190, y1: 450, x2: 190, y2: 500, col: 'ink', w: 6, at: 0 }, { t: 'brace', x1: 90, y1: 150, x2: 90, y2: 450, at: 0 }, { t: 'text', x: 66, y: 300, s: '$b$', al: 'c', px: 24, at: 0 },
            { t: 'arrow', x1: 190, y1: 150, x2: 600, y2: 110, col: 'dim', w: 2, at: 1, until: 3 }, { t: 'arrow', x1: 190, y1: 450, x2: 600, y2: 410, col: 'dim', w: 2, at: 1, until: 3 }, { t: 'text', x: 400, y: 280, s: 'top and bottom differ by $\\lambda$', al: 'c', col: 'dim', px: 20, at: 1, until: 3 },
            { t: 'line', x1: 170, y1: 152, x2: 170, y2: 298, col: 'blue', w: 9, at: 3 }, { t: 'line', x1: 170, y1: 302, x2: 170, y2: 448, col: 'rose', w: 9, at: 3 }, { t: 'text', x: 152, y: 225, s: 'half', al: 'r', col: 'blue', px: 18, at: 3 }, { t: 'text', x: 152, y: 375, s: 'half', al: 'r', col: 'rose', px: 18, at: 3 },
            { t: 'arrow', x1: 190, y1: '152+72*(1-cos(0.6*t))', x2: 600, y2: '112+72*(1-cos(0.6*t))', col: 'blue', at: 4 }, { t: 'arrow', x1: 190, y1: '302+72*(1-cos(0.6*t))', x2: 600, y2: '262+72*(1-cos(0.6*t))', col: 'rose', at: 4 },
            { t: 'text', x: 780, y: 170, s: 'partners:', al: 'c', at: 4 }, { t: 'text', x: 780, y: 212, s: '$\\tfrac12\\lambda$ apart', al: 'c', col: 'lime', px: 26, at: 4 },
            { t: 'text', x: 780, y: 330, s: '$b\\sin\\theta = \\lambda$', al: 'c', col: 'gold', px: 30, at: 8 }, { t: 'text', x: 780, y: 378, s: 'the first dark direction', al: 'c', px: 19, at: 8 } ] },
        { k: 'draw', h: 'Squeeze it and it spreads',
          n: "Watch the slit breathe. Narrow slit, wide patch. Wide slit, narrow patch. Since sine theta is lambda over b, a small b gives a big angle. Squeeze it down to one wavelength, and the light fills everything. That's why you hear round a doorway. A voice has a wavelength of about a metre, the width of the door. For light, the door is a million wavelengths wide.",
          items: [
            { t: 'line', x1: 130, y1: 190, x2: `480-34/${Q}`, y2: 190, col: 'ink', w: 9, at: 0 }, { t: 'line', x1: `480+34/${Q}`, y1: 190, x2: 830, y2: 190, col: 'ink', w: 9, at: 0 },
            ...[0, 1, 2].map(i => ({ t: 'line', x1: 300, y1: `115+22*(t/0.9+${i}-3*floor((t/0.9+${i})/3))`, x2: 660, y2: `115+22*(t/0.9+${i}-3*floor((t/0.9+${i})/3))`, col: 'red', w: 1.8, at: 0 })),
            { t: 'line', x1: 480, y1: 195, x2: `480-62*${Q}`, y2: 385, col: 'dim', w: 2, dash: [6, 6], at: 0 }, { t: 'line', x1: 480, y1: 195, x2: `480+62*${Q}`, y2: 385, col: 'dim', w: 2, dash: [6, 6], at: 0 },
            ...wall(390, 48, v => `480+${N(62 * v, 1)}*${Q}`.replace('+-', '-'), 16.4, 2.9, .1, { at: 0 }),
            { t: 'text', x: 150, y: 160, s: 'slit, width $b$', px: 19, at: 0 }, { t: 'text', x: 100, y: 365, s: 'wall', px: 19, at: 0 },
            { t: 'text', x: 480, y: 485, s: '$\\sin\\theta = \\dfrac{\\lambda}{b}$ to the first dark place', al: 'c', col: 'lime', px: 22, at: 3 } ] },
        { k: 'calc', h: 'The hair', q: 'A $650\\,\\text{nm}$ laser, a wall $5.0\\,\\text{m}$ away. The first dark gap is $5.0\\,\\text{cm}$ from the middle. How thick is the hair? (A hair gives the same gaps as a slit of its width.)',
          qn: "Back to our hair. The laser is six hundred and fifty nanometres, and the wall is five metres away. The first dark gap is five centimetres from the middle. A hair gives the same gaps as a slit of its width. How thick is it?",
          fig: [...wall(200, 60, v => 750 + 62 * v, 7, 2.8, .1, {}), { t: 'brace', x1: 750, y1: 285, x2: 812, y2: 285 }, { t: 'text', x: 781, y: 310, s: '5.0 cm', al: 'c', px: 18 }, { t: 'line', x1: 750, y1: 190, x2: 750, y2: 290, col: 'gold', w: 1.6, dash: [5, 5] }, { t: 'line', x1: 812, y1: 190, x2: 812, y2: 290, col: 'gold', w: 1.6, dash: [5, 5] }, { t: 'text', x: 750, y: 170, s: 'on the wall, 5.0 m away', al: 'c', col: 'dim', px: 18 } ],
          steps: [
            { s: '$\\sin\\theta\\approx\\dfrac{5\\,\\text{cm}}{5\\,\\text{m}} = \\dfrac{1}{100}$', why: 'a tiny angle', n: 'Five centimetres in five metres. One part in a hundred.' },
            { s: '$b = \\dfrac{\\lambda}{\\sin\\theta} = 650\\,\\text{nm}\\times100$', why: '$b\\sin\\theta = \\lambda$', n: 'So b is lambda over that: a hundred wavelengths.' },
            { s: '$b = 65\\,000\\,\\text{nm} = 65\\,\\mu\\text{m}$', why: 'about $\\tfrac1{15}$ of a millimetre', n: 'Sixty five thousand nanometres. Sixty five micrometres, a fifteenth of a millimetre. You measured that with a ruler, lying on the floor.' } ] },
        { k: 'q', q: 'A laser shines through a single slit. The slit is made half as wide. The bright band in the middle of the wall becomes',
          qn: 'A laser shines through one slit. Make the slit half as wide. What happens to the bright band on the wall?',
          o: ['narrower and dimmer', 'wider and dimmer', 'wider and brighter', 'narrower and brighter'], c: 1, a: 'Wider and dimmer',
          fig: [...wall(190, 55, v => 750 + 30 * v, 4, 2.8, .1, {}), { t: 'text', x: 750, y: 168, s: 'before', al: 'c', col: 'dim', px: 18 }, { t: 'text', x: 750, y: 350, s: 'after: ?', al: 'c', col: 'dim', px: 20 } ],
          w: ['$\\sin\\theta = \\lambda/b$: half the $b$, twice the width', 'Less light gets in, and it covers more wall'],
          an: "Wider and dimmer. Half the width gives twice the angle. And less light gets in, to cover more wall, so it can't be brighter." } ] },

      { t: 'Round 0, and one trick', sub: 'Speed, symmetry and microwaves', s: [
        { k: 'tip', h: 'Round 0: kill two options first', p: 'Ask which way it changes: wider or narrower? Then check the sines. Two slits, $\\lambda$: bright. One slit, $\\lambda$: dark. Between two sources, loud places are $\\tfrac12\\lambda$ apart.',
          n: "Exam tip for Round nought. Before any sum, ask, wider or narrower? That often kills two options. Then watch for the famous swap. Two slits, one wavelength of path difference: bright. One slit, edge to edge: dark. And never leave a blank. Wrong answers cost nothing." },
        { k: 'tip', oly: true, h: 'Why a hair is as good as a slit', p: 'Slit open only: wave $S$. Everything but the slit open, a hair: wave $H$. Both open: nothing in the way, so off to the side it is dark. $S + H = 0$, so $H = -S$, and the brightness is the same.',
          n: "I owe you a reason. Why does a hair act like a slit? Cut the laser beam into two parts: the strip a hair would block, and the rest. Only the strip gets through: that's a slit. Only the rest gets through: that's a hair. Let both through, and nothing is in the way, so off to the side it's dark. So the two waves add to nothing. They must be equal and opposite. And brightness doesn't care about the sign. No sums at all." },
        { k: 'xq', ctx: 'In the style of Round 0. Microwaves, $\\lambda = 3.0\\,\\text{cm}$, meet two narrow gaps $6.0\\,\\text{cm}$ apart in a metal sheet. A detector moves on a big half circle.',
          ctxn: 'One to finish, in the style of Round nought. Microwaves of wavelength three centimetres pass through two gaps, six centimetres apart. A detector moves round in a big half circle.',
          fig: [
            { t: 'line', x1: 580, y1: 440, x2: 715, y2: 440, col: 'ink', w: 7 }, { t: 'line', x1: 729, y1: 440, x2: 771, y2: 440, col: 'ink', w: 7 }, { t: 'line', x1: 785, y1: 440, x2: 920, y2: 440, col: 'ink', w: 7 },
            { t: 'path', pts: half(750, 430, 105), col: 'dim', w: 1.8, dash: [5, 7] }, { t: 'mover', x: '750+105*sin(0.9*sin(0.5*t))', y: '430-105*cos(0.9*sin(0.5*t))', r: 11, col: 'gold' }, { t: 'text', x: 750, y: 385, s: 'detector', al: 'c', col: 'gold', px: 18 },
            { t: 'brace', x1: 722, y1: 468, x2: 778, y2: 468 }, { t: 'text', x: 750, y: 492, s: '6.0 cm', al: 'c', px: 18 } ],
          parts: [
            { q: 'At what angle is the first maximum beside the middle one?', m: 2, a: ['M1 $a\\sin\\theta = \\lambda$', 'A1 $\\sin\\theta = \\tfrac{3}{6} = \\tfrac12$, $\\theta = 30^\\circ$'], an: 'One wavelength of path difference. So six times sine theta is three. The sine is a half, and the angle is thirty degrees.' },
            { q: 'With one gap covered, what happens to the intensity there?', m: 2, a: ['M1 the amplitude falls to a half', 'A1 the intensity falls to a quarter'], an: 'Two equal waves were adding. Now there is one, so half the amplitude, and a quarter of the intensity.' },
            { q: 'With both open, how many maxima are there in all?', m: 1, a: ['B1 three: $n = 2$ needs $\\sin\\theta = 1$, along the sheet'], an: 'Three. The second order needs a sine of one. That is along the metal itself, so the detector never gets there.' } ] },
        { k: 'sum', h: 'What to keep',
          p: ['How many wavelengths further? Whole: strong. And a half: weak', 'Two slits: $w = \\lambda D/a$. Compare, do not calculate', 'Both slits: $4I$ or $0$, and $2I$ on average', 'Grating: $d\\sin\\theta = n\\lambda$; round $d/\\lambda$ down', 'One slit: $b\\sin\\theta = \\lambda$ is dark', 'The hair: $65\\,\\mu\\text{m}$, with a ruler'],
          n: "So, one question. How many wavelengths further? Whole number, strong. And a half, weak. Two slits: lambda D over a. A grating: d sine theta is n lambda, and round down. One slit: the first dark place is at lambda over b. So small things make big patterns. Now try the questions, and maybe put the hair back." } ] },
    ],
  });
})();
