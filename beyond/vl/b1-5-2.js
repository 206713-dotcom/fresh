// BPhO Round 1, 5.2 Sound, strings and Doppler. Video lesson script (format: beyond/FORMAT.md section 7).
// Colours: waves and crests blue, speeds and the source gold, forces and echoes rose, results lime.
(function () {
  const PI = Math.PI, loop = T => `(t-${T}*floor(t/${T}))`, on = e => `((1+sign(${e}))/2)`, AIR = a => `rgba(120,180,240,${a})`;
  // a string (or a curve) that moves: y0 - f(x) cos(w t), or a wave that travels
  const swing = (x0, x1, y0, A, loops, w, o, n = 15 * loops) => Array.from({ length: n }, (_, i) => { const p = j => [x0 + (x1 - x0) * j / n, (A * Math.sin(loops * PI * j / n)).toFixed(1)], [a, b] = p(i), [c, d] = p(i + 1); return Object.assign({ t: 'line', x1: a, x2: c, y1: `${y0}-(${b})*cos(${w}*t)`, y2: `${y0}-(${d})*cos(${w}*t)`, w: 4, dur: .2 }, o); });
  // displacement in a pipe closed at x0: q quarter waves fit
  const pipeWave = (x0, x1, y0, A, q, w, o) => [1, -1].flatMap(s => Array.from({ length: 12 * q }, (_, i) => { const n = 12 * q, p = j => [x0 + (x1 - x0) * j / n, (s * A * Math.sin(q * PI / 2 * j / n)).toFixed(1)], [a, b] = p(i), [c, d] = p(i + 1); return Object.assign({ t: 'line', x1: a, x2: c, y1: s > 0 ? `${y0}-(${b})*cos(${w}*t)` : y0 - b, y2: s > 0 ? `${y0}-(${d})*cos(${w}*t)` : y0 - d, w: s > 0 ? 4 : 1.4, dur: .2 }, o, s > 0 ? {} : { col: 'dim' }); }));
  const PLANE = [{ d: 'M-58 0Q-50 -14 -20 -14L30 -14Q58 -12 66 0Q58 10 30 10L-40 10Z', fill: 'dim', col: 'ink', w: 2 }, { d: 'M-52 -4L-70 -36L-50 -36L-26 -12Z', fill: 'dim', col: 'ink', w: 2 }, { d: 'M14 2L-26 34L-8 34L34 4Z', fill: '#5d6b64', col: 'ink', w: 2 }];
  const VAN = (c, s1) => [{ d: 'M-62 0L-62 -44Q-62 -52 -54 -52L22 -52Q32 -52 40 -38L48 -26Q62 -24 62 -12L62 0Z', fill: c, col: 'ink', w: 2 }, { d: 'M20 -44L-2 -44L-2 -26L38 -26L30 -40Q28 -44 20 -44Z', fill: '#10261f' }, { d: 'M-46 0a13 13 0 1 0 26 0a13 13 0 1 0 -26 0M18 0a13 13 0 1 0 26 0a13 13 0 1 0 -26 0', fill: '#10261f', col: 'ink', w: 3 }].concat(s1 ? [{ d: 'M-34 -52L-34 -62L-14 -62L-14 -52Z', fill: 'blue' }] : []);
  // the tune: notes leave the plane at E, the plane does 140 px/s and sound 70 px/s, the listener is at 850
  const U = loop(40), E = [.9, 1.8, 2.7, 3.6], TUNE = ['gold', 'blue', 'rose', 'lime'], XL = 850;
  const notes = E.flatMap((e, i) => { const X = 60 + 140 * e, arr = e + (XL - X) / 70, vis = `${on(`${U}-${e}`)}*${on(`${arr.toFixed(3)}-${U}`)}`, x = `${X}+70*(${U}-${e})`; return [{ t: 'line', x1: x, x2: x, y1: `320-50*${vis}`, y2: `320+50*${vis}`, col: TUNE[i], w: 9, dur: .2, at: 2 }, { t: 'circle', x: 550 + 50 * (3 - i), y: 455, r: `14*${on(`${U}-${arr.toFixed(3)}`)}`, col: TUNE[i], fill: TUNE[i], at: 2 }]; });
  // a source that moves at half the speed of sound: 40 px/s and 20 px/s, a crest every 0.9 s, gone at 190 px
  const D = loop(14.4), SRC = `(250+20*${D})`, crests = Array.from({ length: 16 }, (_, k) => { const e = k * .9, r = `40*(${D}-${e.toFixed(1)})`; return { t: 'circle', x: 250 + 20 * e, y: 320, r: `${r}*${on(r)}*${on(`190-${r}`)}`, col: 'blue', w: 2.6, at: 1, dur: .2 }; });
  // twice the speed of sound: circles under the line of flight, and the cone that touches them
  const C = loop(8), cone = Array.from({ length: 8 }, (_, k) => k).flatMap(k => Array.from({ length: 22 }, (_, i) => { const R = `55*(${C}-${k})`, r = `${R}*${on(R)}*${on(`300-${R}`)}`, q = j => [Math.cos(j * PI / 22).toFixed(4), Math.sin(j * PI / 22).toFixed(4)], [a, b] = q(i), [c, d] = q(i + 1); return { t: 'line', x1: `${60 + 110 * k}+(${a})*${r}`, y1: `180+${b}*${r}`, x2: `${60 + 110 * k}+(${c})*${r}`, y2: `180+${d}*${r}`, col: 'blue', w: 2, at: 1, dur: .2 }; }));
  // a hump that stands still while the string runs through it
  const hump = Array.from({ length: 81 }, (_, i) => { const x = 60 + 7 * i, z = (x - 340) / 100; return [x, 420 - 210 * Math.exp(-z * z)]; });
  const ROPE = loop(5.2);

  BVL.add('b1-5-2', {
    title: 'Sound, strings and Doppler',
    intro: 'A tune that arrives backwards, a pulse that climbs a hanging rope, two wires that sing one note, and a speed gun you can hear. All of it from counting crests and asking when they arrive.',
    chapters: [
      { t: 'The tune that plays backwards', sub: 'Twice the speed of sound, with music', s: [
        { k: 'draw', h: 'Played in one order, heard in the other',
          n: "A plane flies towards you at twice the speed of sound. Somebody on board plays four notes: gold, blue, red, green. Now watch. Each note comes at you at the speed of sound, and the plane overtakes its own music. So the last note gets to you first. Green, red, blue, gold. Right pitch, right tempo, and the tune runs backwards.",
          items: [
            { t: 'line', x1: 30, y1: 384, x2: 930, y2: 384, col: 'dim', w: 2, at: 0 }, { t: 'person', x: XL + 32, y: 322, col: 'gold', at: 0 },
            { t: 'art', x: 90, y: 190, paths: PLANE, at: 0, until: 2 }, { t: 'arrow', x1: 175, y1: 190, x2: 275, y2: 190, col: 'gold', w: 4, at: 0, until: 2 }, { t: 'text', x: 288, y: 190, s: '$2v$', col: 'gold', px: 24, at: 0, until: 2 },
            { t: 'text', x: 60, y: 455, s: 'played', col: 'dim', px: 22, at: 1 }, ...TUNE.map((c, i) => ({ t: 'circle', x: 185 + 50 * i, y: 455, r: 14, col: c, fill: c, at: 1 + .25 * i })),
            { t: 'art', x: `60+140*${U}-2000*${on(U + '-7')}`, y: 190, paths: PLANE, at: 2, dur: .2 }, ...notes,
            { t: 'text', x: 430, y: 455, s: 'heard', col: 'dim', px: 22, at: 2 }, ...[0, 1, 2, 3].map(i => ({ t: 'circle', x: 550 + 50 * i, y: 455, r: 17, col: 'dim', w: 1.6, at: 2 })) ] },
        { k: 'pts', h: 'By the end you can',
          p: ['Say who decides the speed, the frequency and the wavelength', 'Fit waves into strings, pipes and joined wires', 'Count beats without a formula', 'Get every Doppler result from two arrival times', 'Explain the speed gun, and the backwards tune'],
          n: "By the end you'll prove that in two lines. First, who decides what in a wave?" } ] },

      { t: 'Who decides what', sub: 'Speed, frequency, wavelength', s: [
        { k: 'draw', h: 'One swing, one crest',
          n: "Here's a string, shaking. Its tightness and its weight decide how fast waves run along it. Now it shakes the air beside it. Every swing of the string sends out one crest of sound. So the air gets the same frequency. But sound has its own speed, so it has its own wavelength.",
          items: [
            { t: 'line', x1: 110, y1: 140, x2: 110, y2: 260, col: 'ink', w: 5, at: 0 }, { t: 'line', x1: 510, y1: 140, x2: 510, y2: 260, col: 'ink', w: 5, at: 0 }, ...swing(110, 510, 200, 48, 2, 3, { col: 'gold', at: 0 }),
            { t: 'text', x: 560, y: 180, s: 'string: $v_1 = f\\lambda_1$', col: 'gold', px: 22, at: 1 },
            ...Array.from({ length: 6 }, (_, k) => { const T = 2 * PI / 3, x = `110+140*((t/${T.toFixed(5)}+${k})-6*floor((t/${T.toFixed(5)}+${k})/6))`; return { t: 'line', x1: x, x2: x, y1: 330, y2: 430, col: 'blue', w: 6, at: 3, dur: .2 }; }),
            { t: 'text', x: 560, y: 218, s: 'air: $v_2 = f\\lambda_2$', col: 'blue', px: 22, at: 4 }, { t: 'text', x: 110, y: 302, s: 'crests of sound', col: 'blue', at: 3 },
            { t: 'text', x: 480, y: 480, s: 'the same $f$ on both lines, a different $\\lambda$', al: 'c', col: 'lime', px: 22, at: 5 } ] },
        { k: 'draw', h: 'Ride along with the pulse',
          n: "How fast does a pulse run along a string?  Run beside it, so the hump stands still, and the string streams through it at speed v. Look at the piece at the very top. It goes round a little arc of radius R. What turns it? Only the tension, pulling slightly downwards at both ends.",
          items: [
            { t: 'path', pts: hump, col: 'blue', w: 4, at: 0, dur: 2 }, { t: 'flow', pts: hump, speed: 120, n: 14, col: 'gold2', r: 4.5, at: 1 }, { t: 'arrow', x1: 90, y1: 455, x2: 180, y2: 455, col: 'gold', at: 1 }, { t: 'text', x: 194, y: 455, s: '$v$', col: 'gold', px: 24, at: 1 },
            { t: 'path', pts: hump.slice(35, 46), col: 'rose', w: 9, at: 2 }, { t: 'text', x: 340, y: 168, s: 'mass $\\mu\\times2R\\theta$', al: 'c', col: 'rose', at: 2.4 },
            { t: 'line', x1: 340, y1: 260, x2: 306, y2: 222, col: 'dim', w: 2, dash: [5, 5], at: 3 }, { t: 'line', x1: 340, y1: 260, x2: 374, y2: 222, col: 'dim', w: 2, dash: [5, 5], at: 3 }, { t: 'text', x: 340, y: 282, s: '$R$', al: 'c', at: 3 },
            { t: 'arrow', x1: 303, y1: 236, x2: 226, y2: 292, col: 'gold', w: 4, at: 5 }, { t: 'arrow', x1: 377, y1: 236, x2: 454, y2: 292, col: 'gold', w: 4, at: 5 }, { t: 'text', x: 206, y: 282, s: '$T$', al: 'r', col: 'gold', px: 24, at: 5 }, { t: 'text', x: 474, y: 282, s: '$T$', col: 'gold', px: 24, at: 5 },
            { t: 'text', x: 640, y: 220, s: 'inwards: $2T\\theta$', col: 'gold', px: 22, at: 5.3 }, { t: 'text', x: 640, y: 280, s: 'needs $\\dfrac{mv^2}{R}$', col: 'rose', px: 22, at: 5.6 } ] },
        { k: 'eq', h: 'Only the tension turns it',
          lines: ['2T\\theta = (2\\mu R\\theta)\\,\\frac{v^2}{R}', 'T = \\mu v^2', 'v = \\sqrt{\\frac{T}{\\mu}}'], box: 2, at: [0, 2, 3], note: 'Sound in air works the same way: $v = \\sqrt{\\gamma RT/M}$, so $v\\propto\\sqrt T$ with $T$ in kelvin.',
          n: "The tension pulls inwards with two T theta, and that must equal m v squared over R. The mass has an R in it. So R cancels, and theta cancels too. The speed is the square root of T over mu. Big hump or small, no difference." },
        { k: 'calc', h: 'A pulse that climbs', q: 'A uniform rope $4.0\\,\\text{m}$ long hangs from a hook. You flick the lower end. How long does the pulse take to reach the hook?',
          qn: 'A uniform rope, four metres long, hangs from a hook. You flick the lower end. How long does the pulse take to reach the hook?',
          fig: [
            { t: 'line', x1: 660, y1: 120, x2: 840, y2: 120, col: 'dim', w: 7 }, { t: 'line', x1: 750, y1: 124, x2: 750, y2: 470, col: 'ink', w: 4 },
            { t: 'mover', x: 750, y: `470-346*(${ROPE}/5.2)^2`, r: 12, col: 'gold' },
            { t: 'brace', x1: 795, y1: 300, x2: 795, y2: 470, step: 0 }, { t: 'text', x: 810, y: 385, s: '$x$', px: 24, step: 0 }, { t: 'text', x: 735, y: 300, s: '$T=\\mu xg$', al: 'r', col: 'rose', step: 0 } ],
          steps: [
            { s: 'At height $x$: $T = \\mu x g$', why: 'it holds up only the rope below', n: "The tension isn't the same all the way. At height x, the rope only has to hold up what hangs below. So T is mu x g." },
            { s: '$v = \\sqrt{\\mu xg/\\mu} = \\sqrt{gx}$', why: 'faster as it climbs', n: 'Put that into the speed. Mu cancels, and v is the square root of g x. The pulse gets faster as it climbs.' },
            { s: '$v^2 = gx = 2\\left(\\tfrac12g\\right)x$', why: 'compare with $v^2 = 2ax$', n: "No need to integrate. V squared is proportional to distance, just like v squared equals two a x. So this pulse climbs with a constant acceleration, of half g." },
            { s: '$t = 2\\sqrt{L/g} = 1.3\\,\\text{s}$', why: '$L = \\tfrac12(\\tfrac12g)t^2$', n: 'Then L is a quarter g t squared, and the time is two root L over g. One point three seconds. A falling stone would take nought point nine.' } ] } ] },

      { t: 'Waves that fit', sub: 'Pipes, and two wires in one', s: [
        { k: 'draw', h: 'A pipe with one closed end',
          n: "Close one end of a pipe. The air can't move there, so that's a node. At the open end it moves the most. So the longest wave that fits has a quarter of a wavelength in the pipe. The next one has three quarters. Then five. So the notes go one, three, five. Just draw the two ends, and count the quarters.",
          items: [
            ...[190, 310, 430].flatMap((y, i) => [{ t: 'path', pts: [[620, y - 42], [140, y - 42], [140, y + 42], [620, y + 42]], col: 'ink', w: 5, at: [0, 4, 5][i] }, ...pipeWave(142, 620, y, 34, 2 * i + 1, 2.2 * (1 + i * .5), { col: 'blue', at: [3, 4, 5][i] }), { t: 'text', x: 670, y, s: ['$L = \\tfrac14\\lambda$, so $f = \\dfrac{v}{4L}$', '$L = \\tfrac34\\lambda$, so $3f$', '$L = \\tfrac54\\lambda$, so $5f$'][i], col: i ? 'ink' : 'lime', px: 21, at: [3.4, 4, 5][i] }]),
            { t: 'text', x: 118, y: 190, s: 'N', al: 'r', col: 'rose', px: 24, at: 1 }, { t: 'text', x: 640, y: 150, s: 'A', col: 'rose', px: 24, at: 2 } ] },
        { k: 'q', q: 'Two neighbouring resonances of a pipe are $450\\,\\text{Hz}$ and $750\\,\\text{Hz}$. What kind of pipe is it, and what is its lowest note?',
          qn: 'Two neighbouring resonances of a pipe are four hundred and fifty hertz, and seven hundred and fifty. What kind of pipe is it, and what is its lowest note?',
          o: ['open at both ends, $300\\,\\text{Hz}$', 'open at both ends, $150\\,\\text{Hz}$', 'closed at one end, $450\\,\\text{Hz}$', 'closed at one end, $150\\,\\text{Hz}$'], c: 3, a: 'Closed at one end, $150\\,\\text{Hz}$',
          fig: [{ t: 'arrow', x1: 740, y1: 450, x2: 740, y2: 140, col: 'dim', w: 2 }, { t: 'text', x: 740, y: 118, s: '$f$ / Hz', al: 'c', col: 'dim' }, ...[[450, 'heard'], [750, 'heard']].flatMap(([f, w]) => [{ t: 'line', x1: 700, y1: 450 - f * .36, x2: 780, y2: 450 - f * .36, col: 'gold', w: 6 }, { t: 'text', x: 690, y: 450 - f * .36, s: String(f), al: 'r', col: 'gold', px: 22 }]), { t: 'text', x: 796, y: 234, s: 'nothing', col: 'rose' }, { t: 'text', x: 796, y: 258, s: 'between', col: 'rose' }, { t: 'text', x: 690, y: 396, s: '?', al: 'r', col: 'lime', px: 26 }],
          w: ['$450:750 = 3:5$, odd numbers only', 'An open pipe with $150$ would also sound at $600$', '$300$ is only the gap between neighbours'],
          an: 'Closed at one end, and a hundred and fifty. The ratio is three to five. An open pipe would have a note in between, at six hundred. Three hundred is only the gap.' },
        { k: 'draw', h: 'The open end is not quite the end',
          n: "There's one catch. The air just outside the pipe moves too. So the antinode sits a little beyond the rim. That's the end correction. Measure the shortest column for five tuning forks. Plot it against one over the frequency. It's a straight line, and its slope is a quarter of the speed of sound. It misses the origin. The miss is the end correction, and it did no harm.",
          items: [
            { t: 'path', pts: [[110, 190], [110, 440], [210, 440], [210, 190]], col: 'ink', w: 5, at: 0 }, { t: 'path', pts: [[113, 330], [207, 330], [207, 437], [113, 437]], col: 'rgba(0,0,0,0)', fill: AIR(.34), close: true, at: 0 },
            { t: 'line', x1: 90, y1: 166, x2: 230, y2: 166, col: 'rose', w: 2.4, dash: [7, 6], at: 2 }, { t: 'text', x: 245, y: 166, s: 'A', col: 'rose', px: 22, at: 2 }, { t: 'text', x: 245, y: 330, s: 'N', col: 'rose', px: 22, at: 2 },
            { t: 'brace', x1: 80, y1: 190, x2: 80, y2: 330, at: 4 }, { t: 'text', x: 66, y: 260, s: '$L$', al: 'r', px: 22, at: 4 },
            { t: 'text', x: 160, y: 486, s: '$L + e = \\tfrac14\\lambda$', al: 'c', col: 'lime', px: 22, at: 3 },
            { t: 'graph', x: 480, y: 170, w: 380, h: 280, xr: [0, 4.2], yr: [-5, 36], fns: [{ f: '8.6*x-1.2', col: 'blue' }], xt: [[1, '1'], [2, '2'], [3, '3'], [4, '4']], yt: [[10, '10'], [20, '20'], [30, '30']], pts: [[3.906, 32.4], [3.125, 25.7], [2.604, 21.2], [2.083, 16.7], [1.953, 15.6]].map(([x, y]) => ({ x, y })), at: 5, dur: 2 },
            { t: 'text', x: 496, y: 148, s: '$L$ / cm', col: 'dim', px: 18, at: 5 }, { t: 'text', x: 880, y: 462, s: '$\\frac1f$ / ms', al: 'r', col: 'dim', px: 18, at: 5 },
            { t: 'text', x: 690, y: 400, s: 'slope $= \\tfrac14v$', col: 'lime', px: 22, at: 6 }, { t: 'text', x: 500, y: 478, s: 'misses by $e = 1.2\\,\\text{cm}$', col: 'rose', at: 8 } ] },
        { k: 'calc', h: 'Two wires, one note', q: 'A wire of $0.50\\,\\text{m}$ and $1.0\\,\\text{g m}^{-1}$ is joined to one of $0.25\\,\\text{m}$ and $9.0\\,\\text{g m}^{-1}$. The far ends are fixed, and the tension is $90\\,\\text{N}$. What is the lowest frequency with a node at the join?',
          qn: 'A thin wire, half a metre long, with one gram in each metre, is joined to a thick one, a quarter of a metre long, with nine grams in each metre. The far ends are fixed, and the tension is ninety newtons. What is the lowest frequency with a node at the join?',
          fig: [
            { t: 'line', x1: 580, y1: 200, x2: 580, y2: 320, col: 'ink', w: 5 }, { t: 'line', x1: 910, y1: 200, x2: 910, y2: 320, col: 'ink', w: 5 },
            { t: 'line', x1: 580, y1: 260, x2: 800, y2: 260, col: 'blue', w: 1.5 }, { t: 'line', x1: 800, y1: 260, x2: 910, y2: 260, col: 'rose', w: 4 },
            { t: 'text', x: 690, y: 350, s: 'thin, $0.50\\,\\text{m}$', al: 'c', col: 'blue' }, { t: 'text', x: 860, y: 350, s: 'thick', al: 'c', col: 'rose' },
            ...swing(580, 800, 260, 44, 2, 4, { col: 'blue', w: 3, step: 3 }), ...swing(800, 910, 260, 22, 3, 4, { col: 'rose', w: 5, step: 3 }, 30), { t: 'circle', x: 800, y: 260, r: 6, col: 'gold', fill: 'gold' } ],
          steps: [
            { s: 'Same tension, same frequency', why: 'the join passes both on', n: "Ask what's shared. The join has hardly any mass, so the tension is the same on both sides. And both parts shake the same join, so they have the same frequency." },
            { s: '$v_1 = \\sqrt{\\dfrac{90}{0.0010}} = 300$, $v_2 = 100\\,\\text{m s}^{-1}$', why: 'nine times $\\mu$, a third of $v$', n: 'Speeds next. Three hundred metres per second on the thin part. Nine times the weight means a third of that, so one hundred on the thick one.' },
            { s: '$f = \\dfrac{n_1(300)}{2(0.50)} = \\dfrac{n_2(100)}{2(0.25)}$', why: 'whole loops on each part', n: 'Each part needs a whole number of loops. So the frequency is three hundred n one, and it is also two hundred n two.' },
            { s: '$n_1 = 2,\\; n_2 = 3,\\; f = 600\\,\\text{Hz}$', why: 'the smallest whole numbers', n: 'The smallest whole numbers that agree are two and three. That gives six hundred hertz. Two loops, and then three.' } ] } ] },

      { t: 'Beats are lost laps', sub: 'Count cycles, and forget the formula', s: [
        { k: 'draw', h: 'Two runners on one track',
          n: "Play two notes that are nearly the same, and the sound throbs. Why? Think of two runners on a round track, one a bit faster. A lap is one cycle. When they're side by side, the waves agree, and it's loud. When they're on opposite sides, the waves cancel. Every time the fast one gains a whole lap, you hear one beat.",
          items: [
            { t: 'circle', x: 270, y: 310, r: 150, col: 'dim', w: 3, at: 1 }, { t: 'mover', x: '270+150*cos(2.4*t)', y: '310-150*sin(2.4*t)', r: 13, col: 'gold', at: 1 }, { t: 'mover', x: '270+150*cos(1.6*t)', y: '310-150*sin(1.6*t)', r: 13, col: 'blue', at: 1 },
            { t: 'circle', x: 690, y: 260, r: '12+70*abs(cos(0.4*t))', col: 'rose', fill: 'rgba(240,130,130,.25)', at: 1, dur: .2 }, { t: 'text', x: 690, y: 370, s: 'loudness', al: 'c', col: 'rose', px: 22, at: 3 },
            { t: 'text', x: 690, y: 440, s: 'beats each second $= f_1 - f_2$', al: 'c', col: 'lime', px: 22, at: 5 } ] },
        { k: 'draw', h: 'The same note, and you still hear beats',
          n: "And it doesn't matter why one wave gains. Put two loudspeakers at the ends of a hall, playing the same note. Walk from one towards the other. Every second, one path gets longer by u, and the other shorter by u. So one wave gains two u on the other. Divide by the wavelength, and that's the number of beats each second.",
          items: [
            { t: 'path', pts: [[70, 270], [70, 360], [110, 360], [150, 395], [150, 235], [110, 270]], col: 'ink', close: true, w: 4, at: 1 }, { t: 'path', pts: [[890, 270], [890, 360], [850, 360], [810, 395], [810, 235], [850, 270]], col: 'ink', close: true, w: 4, at: 1 },
            { t: 'line', x1: 60, y1: 410, x2: 900, y2: 410, col: 'dim', w: 2, at: 1 }, { t: 'person', x: 260, y: 348, col: 'gold', at: 1, until: 2 }, { t: 'person', x: '260+20*t', y: 348, col: 'gold', at: 2 },
            { t: 'circle', x: '260+20*t', y: 220, r: '6+34*abs(cos(0.9*t))', col: 'rose', fill: 'rgba(240,130,130,.25)', at: 2, dur: .2 },
            { t: 'arrow', x1: 160, y1: 450, x2: 300, y2: 450, col: 'blue', at: 3 }, { t: 'text', x: 315, y: 450, s: '$+u$ each second', col: 'blue', at: 3 }, { t: 'arrow', x1: 800, y1: 450, x2: 680, y2: 450, col: 'blue', at: 3.5 }, { t: 'text', x: 665, y: 450, s: '$-u$', al: 'r', col: 'blue', at: 3.5 },
            { t: 'text', x: 480, y: 502, s: 'beats each second $= \\dfrac{2u}{\\lambda}$', al: 'c', col: 'lime', px: 22, at: 5 }, { t: 'text', x: 480, y: 130, s: 'loud, soft, loud, soft', al: 'c', col: 'rose', at: 2.5 } ] },
        { k: 'q', q: 'Two equal wires both sound $300\\,\\text{Hz}$. The tension of one is raised by $2\\%$. How many beats do you hear each second?',
          qn: 'Two equal wires both sound three hundred hertz. The tension of one is raised by two per cent. How many beats do you hear each second?',
          o: ['$6$', '$3$', '$12$', '$1.5$'], c: 1, a: '$3$ beats each second', w: ['$f\\propto\\sqrt T$, so $2\\%$ more tension is $1\\%$ more $f$', '$1\\%$ of $300$ is $3$', '$6$ forgets the square root; $12$ squares instead'],
          an: 'Three. The frequency goes as the square root of the tension, and a square root halves a small percentage. One per cent of three hundred is three. Six forgets the root.' } ] },

      { t: 'Doppler from two arrivals', sub: 'Follow two crests, and the signs come free', s: [
        { k: 'draw', h: 'A source that chases its own crests',
          n: "Now the siren. This source drives to the right, and it sends out crests at a steady rate. Each crest spreads out from the place where it was sent, and it doesn't care what the source does next. In front, the source runs after its crests, so they're packed. Behind it, they're stretched. In front you hear a high note. And at a steady speed, it's a steady note.",
          items: [
            { t: 'line', x1: 40, y1: 320, x2: 920, y2: 320, col: 'dim', w: 1.5, at: 0 }, { t: 'mover', x: 250, y: 320, r: 12, col: 'gold', at: 0, until: 1 }, ...crests, { t: 'mover', x: SRC, y: 320, r: 12, col: 'gold', at: 1 },
            { t: 'text', x: 740, y: 180, s: 'packed: high', col: 'lime', px: 22, at: 3 }, { t: 'text', x: 40, y: 180, s: 'stretched:', col: 'rose', px: 22, at: 4 }, { t: 'text', x: 40, y: 212, s: 'low', col: 'rose', px: 22, at: 4 } ] },
        { k: 'tip', warn: true, h: 'The note does not climb', wrong: 'The siren sounds higher and higher as it comes.', strikeAt: 1, p: 'At a steady speed straight towards you the note is high and steady. Only the loudness grows. The note slides down as it passes.',
          n: "People say a siren gets higher and higher as it comes. It doesn't. It gets louder and louder, and our ears mix the two up. The note is high, it stays there, and it drops as the thing goes past." },
        { k: 'draw', h: 'Two crests, two arrival times',
          n: "Let's get the formula once, and never worry about signs again. Forwards is from the source to you. The gap is D. The source sends a crest. It gains on you at v minus u o, so divide D by that. One period later it sends another. By now the source has moved up, and you have moved on. So the gap has changed by u o minus u s, times T.",
          items: [
            { t: 'line', x1: 60, y1: 240, x2: 900, y2: 240, col: 'dim', w: 2, at: 0 }, { t: 'art', x: 140, y: 226, paths: VAN('#8a6a34', 1), at: 1 }, { t: 'person', x: 640, y: 178, col: 'blue', at: 1 },
            { t: 'arrow', x1: 212, y1: 190, x2: 270, y2: 190, col: 'gold', at: 1 }, { t: 'text', x: 282, y: 190, s: '$u_s$', col: 'gold', px: 22, at: 1 }, { t: 'arrow', x1: 690, y1: 190, x2: 730, y2: 190, col: 'gold', at: 1 }, { t: 'text', x: 742, y: 190, s: '$u_o$', col: 'gold', px: 22, at: 1 },
            { t: 'brace', x1: 140, y1: 270, x2: 640, y2: 270, at: 2 }, { t: 'text', x: 390, y: 296, s: '$D$', al: 'c', px: 22, at: 2 }, { t: 'line', x1: '140+110*(t-5*floor(t/5))', x2: '140+110*(t-5*floor(t/5))', y1: 212, y2: 238, col: 'rose', w: 6, at: 3 },
            { t: 'text', x: 680, y: 292, s: '$t_1 = \\dfrac{D}{v-u_o}$', col: 'rose', px: 22, at: 4 },
            { t: 'line', x1: 60, y1: 430, x2: 900, y2: 430, col: 'dim', w: 2, at: 5 }, { t: 'art', x: 230, y: 416, paths: VAN('#8a6a34', 1), at: 6 }, { t: 'person', x: 700, y: 368, col: 'blue', at: 6 },
            { t: 'brace', x1: 230, y1: 458, x2: 700, y2: 458, at: 7 }, { t: 'text', x: 465, y: 486, s: '$D - u_sT + u_oT$', al: 'c', col: 'lime', px: 22, at: 7 }, { t: 'text', x: 380, y: 384, s: 'one period later', col: 'dim', at: 5 } ] },
        { k: 'eq', h: 'Subtract, and $D$ has gone',
          lines: ["T' = T + \\frac{(u_o-u_s)\\,T}{v-u_o}", "T' = T\\,\\frac{v-u_s}{v-u_o}", "f' = f\\,\\frac{v-u_o}{v-u_s}"], box: 2, at: [0, 1, 2], note: 'Positive means from the source to the observer. A wind $w$ that way: write $v+w$ for $v$.',
          n: "Subtract the two arrival times. D goes, and the time between crests is T times v minus u s, over v minus u o. Turn it over, and that's the frequency. You on the top, the source underneath, and forwards is from source to you." },
        { k: 'calc', h: 'Overtaken', q: 'A police car with a $700\\,\\text{Hz}$ siren drives at $25\\,\\text{m s}^{-1}$. A cyclist ahead rides the same way at $5.0\\,\\text{m s}^{-1}$. Take $v = 340\\,\\text{m s}^{-1}$. What does the cyclist hear before and after it passes?',
          qn: 'A police car with a seven hundred hertz siren drives at twenty five metres per second. A cyclist ahead rides the same way at five. What does the cyclist hear, before and after the car passes? Sound travels at three hundred and forty metres per second.',
          fig: [
            { t: 'line', x1: 570, y1: 250, x2: 930, y2: 250, col: 'dim', w: 2 }, { t: 'art', x: 650, y: 236, paths: VAN('#33566e', 1) }, { t: 'person', x: 850, y: 188, col: 'gold' }, { t: 'arrow', x1: 720, y1: 200, x2: 790, y2: 200, col: 'lime', step: 0 }, { t: 'text', x: 755, y: 176, s: 'plus', al: 'c', col: 'lime', step: 0 },
            { t: 'line', x1: 570, y1: 430, x2: 930, y2: 430, col: 'dim', w: 2, step: 2 }, { t: 'person', x: 640, y: 368, col: 'gold', step: 2 }, { t: 'art', x: 850, y: 416, paths: VAN('#33566e', 1), step: 2 }, { t: 'arrow', x1: 776, y1: 380, x2: 690, y2: 380, col: 'rose', step: 2 }, { t: 'text', x: 733, y: 354, s: 'plus', al: 'c', col: 'rose', step: 2 } ],
          steps: [
            { s: 'Before: $u_s = +25$, $u_o = +5.0$', why: 'source to cyclist is forwards', n: 'Before it passes, source to cyclist is forwards. Both are moving forwards, so both are positive.' },
            { s: "$f' = 700\\times\\dfrac{335}{315} = 744\\,\\text{Hz}$", why: 'cyclist on top, siren below', n: 'Three hundred and thirty five over three hundred and fifteen. That makes seven hundred and forty four hertz.' },
            { s: 'After: $u_s = -25$, $u_o = -5.0$', why: 'source to cyclist is now backwards', n: 'Afterwards the car is in front. Source to cyclist now points backwards, so both velocities turn negative.' },
            { s: "$f' = 700\\times\\dfrac{345}{365} = 662\\,\\text{Hz}$", why: 'the same formula', n: 'Three hundred and forty five over three hundred and sixty five. Six hundred and sixty two.' } ] },
        { k: 'q', q: 'Two trains run along one line, one behind the other, both at $30\\,\\text{m s}^{-1}$. The one behind sounds a $500\\,\\text{Hz}$ horn. Take $v = 340\\,\\text{m s}^{-1}$. What is heard on the front train?',
          qn: 'Two trains run along one line, one behind the other, both at thirty metres per second. The one behind sounds a five hundred hertz horn. What is heard on the front train?',
          o: ['$500\\,\\text{Hz}$', '$456\\,\\text{Hz}$', '$548\\,\\text{Hz}$', '$597\\,\\text{Hz}$'], c: 0, a: '$500\\,\\text{Hz}$',
          fig: [{ t: 'line', x1: 565, y1: 300, x2: 930, y2: 300, col: 'dim', w: 3 }, ...[[575, '#8a6a34'], [775, '#33566e']].flatMap(([x, c]) => [{ t: 'rect', x, y: 220, w: 130, h: 62, col: 'ink', fill: c }, { t: 'circle', x: x + 28, y: 288, r: 11, col: 'ink', fill: '#10261f' }, { t: 'circle', x: x + 102, y: 288, r: 11, col: 'ink', fill: '#10261f' }, { t: 'arrow', x1: x + 25, y1: 190, x2: x + 95, y2: 190, col: 'gold' }, { t: 'text', x: x + 60, y: 164, s: '$30$', al: 'c', col: 'gold' }]), { t: 'flow', pts: [[712, 250], [770, 250]], speed: 25, n: 3, col: 'blue', r: 5 }], w: ['$\\dfrac{v-u_o}{v-u_s} = \\dfrac{310}{310} = 1$', 'The distance never changes, so every crest takes the same time', '$548$ leaves out the motion of the front train'],
          an: 'Five hundred. The distance between them never changes, so every crest takes equally long. Five hundred and forty eight leaves out the front train.' } ] },

      { t: 'There and back', sub: 'Echoes that count twice', s: [
        { k: 'draw', h: 'The speed gun',
          n: "Here's how a speed gun works. It sends a wave at a car, and the car sends it back. The car moves in by u every second. So the way out gets shorter by u, and so does the way back. That's two u in all. Just like the two loudspeakers. The echo gains two u over lambda cycles each second. The gun mixes the echo with the wave it sent, and counts the beats.",
          items: [
            { t: 'path', pts: [[70, 200], [150, 200], [150, 250], [115, 250], [110, 300], [80, 300], [84, 250], [70, 250]], col: 'ink', fill: '#33443c', close: true, w: 3, at: 0 }, { t: 'line', x1: 60, y1: 366, x2: 920, y2: 366, col: 'dim', w: 2, at: 1 },
            { t: 'art', x: 830, y: 352, paths: [{ d: 'M62 0L62 -44Q62 -52 54 -52L-22 -52Q-32 -52 -40 -38L-48 -26Q-62 -24 -62 -12L-62 0Z', fill: '#8a6a34', col: 'ink', w: 2 }, { d: 'M46 0a13 13 0 1 0 -26 0a13 13 0 1 0 26 0M-18 0a13 13 0 1 0 -26 0a13 13 0 1 0 26 0', fill: '#10261f', col: 'ink', w: 3 }], at: 1, until: 2 },
            { t: 'art', x: '830-4*t', y: 352, paths: [{ d: 'M62 0L62 -44Q62 -52 54 -52L-22 -52Q-32 -52 -40 -38L-48 -26Q-62 -24 -62 -12L-62 0Z', fill: '#8a6a34', col: 'ink', w: 2 }, { d: 'M46 0a13 13 0 1 0 -26 0a13 13 0 1 0 26 0M-18 0a13 13 0 1 0 -26 0a13 13 0 1 0 26 0', fill: '#10261f', col: 'ink', w: 3 }], at: 2, dur: .2 },
            ...Array.from({ length: 9 }, (_, k) => { const x = `170+56*((0.9*t+${k})-9*floor((0.9*t+${k})/9))`; return { t: 'line', x1: x, x2: x, y1: 175, y2: 215, col: 'blue', w: 4, at: 1, dur: .2 }; }), ...Array.from({ length: 10 }, (_, k) => { const x = `674-50*((0.99*t+${k})-10*floor((0.99*t+${k})/10))`; return { t: 'line', x1: x, x2: x, y1: 245, y2: 285, col: 'rose', w: 4, at: 1.5, dur: .2 }; }),
            { t: 'text', x: 690, y: 195, s: 'out', col: 'blue', at: 1 }, { t: 'text', x: 690, y: 265, s: 'echo', col: 'rose', at: 1.5 }, { t: 'arrow', x1: 820, y1: 398, x2: 740, y2: 398, col: 'gold', at: 2 }, { t: 'text', x: 832, y: 398, s: '$u$', col: 'gold', px: 24, at: 2 },
            { t: 'text', x: 110, y: 430, s: 'path shrinks by $2u$ each second', px: 22, at: 4 }, { t: 'text', x: 110, y: 484, s: 'beats each second $= \\dfrac{2u}{\\lambda} = \\dfrac{2u}{c}\\,f$', col: 'lime', px: 22, at: 6 } ] },
        { k: 'q', q: 'A speed gun works at $10\\,\\text{GHz}$. A car comes straight at it at $30\\,\\text{m s}^{-1}$. Take $c = 3.0\\times10^8\\,\\text{m s}^{-1}$. What beat frequency does it count?',
          qn: 'A speed gun works at ten gigahertz. A car comes straight at it at thirty metres per second. What beat frequency does the gun count?',
          o: ['$1.0\\,\\text{kHz}$', '$4.0\\,\\text{kHz}$', '$2.0\\,\\text{kHz}$', '$0.50\\,\\text{kHz}$'], c: 2, a: '$2.0\\,\\text{kHz}$', w: ['$\\lambda = c/f = 3.0\\,\\text{cm}$', '$2u/\\lambda = 60/0.030 = 2000$', '$1.0\\,\\text{kHz}$ counts only one of the two trips'],
          an: 'Two kilohertz. The wavelength is three centimetres, and sixty metres in every second is two thousand of those. You could listen to it. One kilohertz counts only one trip.' } ] },

      { t: 'Faster than its own sound', sub: 'The backwards tune, and Round 1', s: [
        { k: 'tip', h: 'Round 1: say it before you calculate', p: 'Two short lines earn marks: what is shared ("same tension, same frequency") and your signs ("positive from source to observer"). Then the numbers. A bare answer earns nothing.',
          n: "In Round one, working is everything. So write two things before any numbers. What's shared, like the tension or the frequency. And which way is positive. A bare answer earns nothing, even if it's right." },
        { k: 'tip', oly: true, h: 'The tune, in two lines', p: '$t_{\\text{heard}} = t + \\dfrac{D-ut}{v} = \\dfrac Dv + t\\left(1-\\dfrac uv\\right)$. With $u = 2v$ the bracket is $-1$: same tempo, reversed order.',
          n: "Back to the plane. A note played at time t has to cover the distance that's left. So you hear it at t, plus D minus u t, over v. Collect the t's. They come with one minus u over v. At twice the speed of sound, that's one minus two. Minus one. Each second of music still takes a second, but it runs the other way." },
        { k: 'draw', h: 'The cone behind the plane',
          n: "And what's the bang? Draw all the crests of a plane that outruns them. They pile up along one cone, with the plane at its tip. In the time the crest grows to v t, the plane has gone u t. So the sine of the angle is v over u. The plane drags that cone along all the way. You hear the bang when it sweeps over you, well after the plane.",
          items: [
            { t: 'line', x1: 30, y1: 490, x2: 930, y2: 490, col: 'dim', w: 3, at: 0 }, ...cone, { t: 'line', x1: 30, y1: 180, x2: 930, y2: 180, col: 'dim', w: 1.4, dash: [6, 8], at: 1 },
            { t: 'line', x1: `60+110*${C}`, y1: 180, x2: `60+110*${C}-537`, y2: 490, col: 'rose', w: 4, at: 1, dur: .2 },
            { t: 'art', x: `60+110*${C}`, y: 180, s: .7, paths: PLANE, at: 1, dur: .2 }, { t: 'person', x: 620, y: 448, s: .68, col: 'gold', at: 5 },
            { t: 'text', x: 905, y: 400, s: '$\\sin\\alpha = \\dfrac vu$', al: 'r', col: 'lime', px: 24, at: 4 }, { t: 'text', x: 905, y: 340, s: '$\\alpha$: half-angle at the tip', al: 'r', col: 'lime', at: 4 } ] },
        { k: 'q', q: 'A plane comes straight at you at $1.5$ times the speed of sound and plays a tune that lasts $10\\,\\text{s}$. What do you hear?',
          qn: 'A plane comes straight at you at one and a half times the speed of sound. It plays a tune that lasts ten seconds. What do you hear?',
          o: ['forwards, in $5\\,\\text{s}$', 'backwards, in $5\\,\\text{s}$', 'backwards, in $10\\,\\text{s}$', 'backwards, in $15\\,\\text{s}$'], c: 1, a: 'Backwards, in $5\\,\\text{s}$',
          fig: [{ t: 'art', x: 640, y: 210, paths: PLANE }, { t: 'arrow', x1: 715, y1: 210, x2: 790, y2: 210, col: 'gold' }, { t: 'text', x: 752, y: 180, s: '$1.5v$', al: 'c', col: 'gold', px: 22 }, { t: 'person', x: 880, y: 300, col: 'gold' }, { t: 'line', x1: 575, y1: 362, x2: 930, y2: 362, col: 'dim', w: 2 }], w: ['$1 - 1.5 = -0.5$', 'Minus: reversed. A half: ten seconds shrink to five', 'Twice as fast, so also an octave high'],
          an: 'Backwards, in five seconds. One minus one point five is minus a half. The minus reverses it, and the half squeezes ten seconds into five. So it is an octave high as well.' },
        { k: 'xq', ctx: 'A $680\\,\\text{Hz}$ loudspeaker on a trolley moves at $1.5\\,\\text{m s}^{-1}$ straight towards a wall. A listener stands still behind it. $v = 340\\,\\text{m s}^{-1}$.',
          ctxn: 'A loudspeaker of six hundred and eighty hertz is on a trolley. It moves at one point five metres per second, straight towards a flat wall. A listener stands still behind it, on the same line.',
          fig: [{ t: 'line', x1: 905, y1: 290, x2: 905, y2: 440, col: 'ink', w: 9 }, { t: 'line', x1: 575, y1: 440, x2: 905, y2: 440, col: 'dim', w: 2 }, { t: 'person', x: 605, y: 378, col: 'gold' }, { t: 'rect', x: 720, y: 365, w: 60, h: 50, col: 'ink', fill: '#33443c' }, { t: 'circle', x: 735, y: 427, r: 10, col: 'ink' }, { t: 'circle', x: 765, y: 427, r: 10, col: 'ink' }, { t: 'arrow', x1: 790, y1: 390, x2: 850, y2: 390, col: 'gold' }],
          parts: [
            { q: 'Find the frequency that comes straight to the listener.', qn: 'Find the frequency that comes straight from the loudspeaker to the listener.', m: 2, a: ['M1 Moves away: $f_1 = 680\\times\\dfrac{340}{341.5}$', 'A1 $f_1 = 677\\,\\text{Hz}$'], an: 'The source moves away from the listener, so the bottom is three hundred and forty plus one point five. That gives six hundred and seventy seven hertz.' },
            { q: 'Find the frequency of the echo. Why does the wall not shift it?', qn: 'Find the frequency of the echo, and say why the wall does not change it.', m: 3, a: ['M1 To the wall: $f_2 = 680\\times\\dfrac{340}{338.5}$', 'A1 $f_2 = 683\\,\\text{Hz}$', 'B1 The wall is at rest, and so is the listener: no second shift'], an: 'Towards the wall the crests are packed, and the wall gets six hundred and eighty three. The wall and the listener are both at rest, so there is no second shift. Say that, for a mark.' },
            { q: 'How many beats each second? Check it another way.', qn: 'How many beats does the listener hear each second? Check it another way.', m: 2, a: ['A1 $683.0 - 677.0 = 6.0$', 'B1 Check: $2u/\\lambda = 3.0/0.50 = 6.0$'], w: 'Keep four figures until after the subtraction.', an: 'The difference is six beats a second. And the check: the two paths change by three metres each second, and the wavelength is half a metre. Six again.' } ] },
        { k: 'sum', p: ['Medium: speed. Source: frequency. $\\lambda = v/f$', '$v = \\sqrt{T/\\mu}$; sound $v\\propto\\sqrt T$ in kelvin', 'Joined wires share tension and frequency', 'One beat for each cycle gained: $2u/\\lambda$', "$f' = f\\,\\dfrac{v-u_o}{v-u_s}$, positive from source to observer", '$t_{\\text{heard}} = t + r/v$ explains the rest'],
          n: "So here's what to keep. The medium sets the speed, and the source sets the frequency. Joined wires share tension and frequency. One cycle gained is one beat. For Doppler, follow two crests, and count forwards from the source to you. And if you ever do fly at twice the speed of sound, play the tune backwards. They'll hear it just fine." } ] },
    ],
  });
})();
