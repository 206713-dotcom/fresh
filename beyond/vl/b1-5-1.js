// BPhO Round 1, 5.1 Simple harmonic motion everywhere. Video lesson script (format: beyond/FORMAT.md section 7).
// Colours: things that swing gold, water blue, the force back rose, results and lengths lime.
(function () {
  const PI = Math.PI, WATER = 'rgba(90,150,220,.3)', LIQ = '#5a96dc', NO = 'rgba(0,0,0,0)';
  const mod = (T, o) => `(t+${o || 0}-${T}*floor((t+${o || 0})/${T}))`;
  // a spring between two ends that may move: zigzag pieces, along the page (h) or down it (v)
  const zig = (n, i) => i === 0 || i === n ? 0 : i % 2 ? 1 : -1;
  const spring = (dir, a, b, c, n, o, amp = 12) => Array.from({ length: n }, (_, i) => { const P = j => `(${a})+${(j / n).toFixed(4)}*((${b})-(${a}))`, q = j => c + amp * zig(n, j); return Object.assign({ t: 'line', w: 3, col: 'ink', dur: .3 }, dir === 'h' ? { x1: P(i), x2: P(i + 1), y1: q(i), y2: q(i + 1) } : { y1: P(i), y2: P(i + 1), x1: q(i), x2: q(i + 1) }, o); });
  const arc = (x, y, r, a, b) => Array.from({ length: 41 }, (_, i) => { const q = (a + (b - a) * i / 40) * PI / 180; return [x + r * Math.cos(q), y - r * Math.sin(q)]; });
  const box = (w, h) => `M${-w / 2} ${-h / 2}L${w / 2} ${-h / 2}L${w / 2} ${h / 2}L${-w / 2} ${h / 2}Z`;
  // one period of the coin on the plate: u from the bottom, plate 90 sin(1.5u - pi/2), coin = the higher of plate and its own free flight
  const U = mod((2 * PI / 1.5).toFixed(4)), PL = `(90*sin(1.5*${U}-1.5708))`, FL = `(60+100.62*(${U}-1.5337)-67.5*(${U}-1.5337)^2)`, COIN = `(${PL}+${FL}+abs(${PL}-${FL}))/2`;

  BVL.add('b1-5-1', {
    title: 'Simple harmonic motion everywhere',
    intro: 'A pendulum, a bobbing tube and water in a U-tube keep time together. One recipe shows why, and then finds the period of cut springs, accelerating cars and tunnels through the Earth, and the moment a coin leaves a shaking plate.',
    chapters: [
      { t: 'Three clocks that agree', sub: 'Nothing in common, except the time', s: [
        { k: 'draw', h: 'In step',
          n: "Here are three things with nothing in common. A bob on a thread. A test tube, floating upright in water. And some water, sloshing in a bent pipe. Start them together, and watch. They keep time with each other, swing after swing. Nobody tuned them. So what do they share? There's one length hiding in all three. Spot it, and you can time almost anything that swings.",
          items: [
            { t: 'line', x1: 110, y1: 140, x2: 250, y2: 140, col: 'ink', w: 5, at: 1 },
            { t: 'rect', x: 350, y: 250, w: 210, h: 262, col: NO, fill: WATER, at: 2 }, { t: 'path', pts: [[350, 220], [350, 512], [560, 512], [560, 220]], col: 'dim', w: 3, at: 2 },
            { t: 'path', pts: [[727, 180], ...arc(785, 395, 58, 180, 360), [843, 180]], col: 'ink', w: 3, at: 3 }, { t: 'path', pts: [[757, 180], ...arc(785, 395, 28, 180, 360), [813, 180]], col: 'ink', w: 3, at: 3 }, { t: 'path', pts: arc(785, 395, 43, 180, 360), col: LIQ, w: 24, at: 3, dur: .3 },
            ...[['1', { at: 1, until: 4 }, { at: 2, until: 4 }, { at: 3, until: 4 }], ['cos(1.6*t)', { at: 4 }, { at: 4 }, { at: 4 }]].flatMap(([c, a, b, d]) => [   // held still until they are all let go together
              { t: 'line', x1: 180, y1: 140, x2: `180+200*sin(0.22*${c})`, y2: `140+200*cos(0.22*${c})`, col: 'dim', w: 3, dur: .2, ...a }, { t: 'circle', x: `180+200*sin(0.22*${c})`, y: `140+200*cos(0.22*${c})`, r: 17, col: 'gold2', fill: 'gold', dur: .2, ...a },
              { t: 'art', x: 455, y: `320+38*${c}`, paths: [{ d: box(46, 260), fill: '#8a6a2c', col: 'gold2', w: 3 }], dur: .2, ...b },
              { t: 'line', x1: 742, y1: 395, x2: 742, y2: `275+38*${c}`, col: LIQ, w: 24, dur: .2, ...d }, { t: 'line', x1: 828, y1: 395, x2: 828, y2: `275-38*${c}`, col: LIQ, w: 24, dur: .2, ...d } ]),
            { t: 'text', x: 200, y: 420, s: 'thread: $L$', al: 'c', col: 'lime', at: 8 }, { t: 'brace', x1: 585, y1: 250, x2: 585, y2: 450, col: 'lime', at: 8 }, { t: 'text', x: 600, y: 350, s: '$L$ deep', col: 'lime', at: 8 }, { t: 'text', x: 785, y: 490, s: 'water: $2L$ long', al: 'c', col: 'lime', at: 8 } ] },
        { k: 'pts', h: 'By the end you can',
          p: ['Turn any small swing into a period, in four lines', 'Handle springs that are cut or joined', 'Deal with pendulums in cars and lifts', 'Say when a coin leaves a shaking plate', 'Explain resonance without waving your hands'],
          n: "We'll build one recipe, and then we'll point it at springs, cars, planets, and a coin that won't stay put." } ] },

      { t: 'The recipe', sub: 'Find what pulls it back', s: [
        { k: 'draw', h: 'Push the tube down',
          n: "Let's do the tube slowly. At rest, a depth h is under water, and the upthrust holds up the weight. Now it's a distance x lower. It pushes aside an extra slice of water, so there's an extra upthrust, rho S g x. What about the weight? It was balanced before, and it still is. So the extra is the whole net force. And when the tube is too high, it's the other way round. Always towards the resting place, and always in proportion to x.",
          items: [
            { t: 'rect', x: 90, y: 240, w: 380, h: 280, col: NO, fill: WATER, at: 0 }, { t: 'line', x1: 90, y1: 240, x2: 470, y2: 240, col: 'blue', w: 3, at: 0 }, { t: 'art', x: 280, y: 295, paths: [{ d: box(70, 270), fill: '#8a6a2c', col: 'gold2', w: 3 }, { d: 'M-35 -55L35 -55', col: 'ink', w: 3 }], at: 0, until: 2 }, { t: 'art', x: 280, y: '295+45*sin(1.3*t)', paths: [{ d: box(70, 270), fill: '#8a6a2c', col: 'gold2', w: 3 }, { d: 'M-35 -55L35 -55', col: 'ink', w: 3 }], at: 2, dur: .2 },
            { t: 'brace', x1: 200, y1: 242, x2: 200, y2: 428, col: 'lime', at: 1 }, { t: 'text', x: 186, y: 335, s: '$h$', al: 'r', col: 'lime', px: 24, at: 1 }, { t: 'line', x1: 210, y1: 430, x2: 350, y2: 430, col: 'dim', dash: [6, 6], w: 2, at: 1 },
            { t: 'arrow', x1: 400, y1: 330, x2: 400, y2: '330-90*sin(1.3*t)', col: 'rose', w: 5, at: 2, dur: .2 }, { t: 'text', x: 418, y: 330, s: '$F$', col: 'rose', at: 2 },
            { t: 'text', x: 540, y: 170, s: 'at rest: $mg = \\rho S h g$', px: 22, at: 1 }, { t: 'text', x: 540, y: 240, s: 'moved by $x$: extra $\\rho S g\\,x$', px: 22, col: 'rose', at: 3 }, { t: 'text', x: 540, y: 330, s: '$ma = -\\rho S g\\,x$', px: 26, at: 6 }, { t: 'text', x: 540, y: 385, s: 'minus: back towards rest', px: 18, col: 'dim', at: 8 } ] },
        { k: 'eq', h: 'Divide, and find the time', at: [0, 1, 3],
          lines: ['(\\rho S h)\\,a = -\\rho S g\\,x', 'a = -\\frac{g}{h}\\,x = -\\omega^2x', 'T = \\frac{2\\pi}{\\omega} = 2\\pi\\sqrt{\\frac{h}{g}}'], box: 2,
          note: '$\\omega^2 = $ force back per metre $\\div$ mass that moves. (We ignored the water it has to push about.)',
          n: "The mass is rho S h, so almost everything cancels. What's left is minus g over h, times x. That's the signature of simple harmonic motion, acceleration proportional to x and pointing back. The number in front is omega squared, and that gives the period. Compare it with a pendulum. It's the same formula, and the length is the depth under water." },
        { k: 'calc', h: 'The bent pipe', q: 'A U-tube of uniform bore holds a thread of water $40.0\\,\\text{cm}$ long. One surface is pushed down a little and released. Find the period. ($g = 9.81\\,\\text{m s}^{-2}$)',
          qn: 'A U-tube holds a thread of water forty centimetres long. One surface is pushed down a little and let go. Find the period.',
          fig: [{ t: 'path', pts: [[692, 150], ...arc(765, 360, 73, 180, 360), [838, 150]], col: 'ink', w: 3 }, { t: 'path', pts: [[728, 150], ...arc(765, 360, 37, 180, 360), [802, 150]], col: 'ink', w: 3 }, { t: 'path', pts: arc(765, 360, 55, 180, 360), col: LIQ, w: 30, dur: .3 }, { t: 'line', x1: 710, y1: 360, x2: 710, y2: 290, col: LIQ, w: 30, dur: .3 }, { t: 'line', x1: 820, y1: 360, x2: 820, y2: 220, col: LIQ, w: 30, dur: .3 }, { t: 'line', x1: 680, y1: 240, x2: 850, y2: 240, col: 'dim', dash: [6, 6], w: 2 }, { t: 'brace', x1: 870, y1: 206, x2: 870, y2: 274, col: 'rose', step: 0 }, { t: 'text', x: 884, y: 240, s: '$2x$', col: 'rose', step: 0 } ],
          steps: [
            { s: 'Down $x$ on one side, up $x$ on the other', why: 'so the levels differ by $2x$', n: 'If one side goes down by x, the other goes up by x. So there is a piece, two x tall, with nothing to balance it.' },
            { s: 'Force back: $\\rho S\\,(2x)\\,g$', why: 'the weight of that piece', n: 'Its weight is the force back. Rho S, times two x, times g.' },
            { s: 'All of it moves: $\\rho S \\ell\\,a = -2\\rho S g\\,x$', why: 'the whole thread, $\\ell$', n: 'Now the trap. That little piece does the pushing, but it has to shift the whole thread. So the mass is rho S l.' },
            { s: '$T = 2\\pi\\sqrt{\\dfrac{\\ell}{2g}} = 2\\pi\\sqrt{\\dfrac{0.200}{9.81}} = 0.897\\,\\text{s}$', why: 'the length is half the thread', n: 'Omega squared is two g over l. The length in the formula is half the thread, and the time is nought point nine of a second.' } ] },
        { k: 'q', q: 'The water in the U-tube is swapped for the same length of mercury, $13.6$ times as dense. The period',
          qn: 'Swap the water for the same length of mercury, which is nearly fourteen times as dense. What happens to the period?',
          o: ['gets shorter', 'gets longer', 'stays the same', 'depends on the bore'], c: 2, a: 'Stays the same',
          w: ['The density is in the force and in the mass: it cancels', 'So does the bore, $S$', 'When gravity does all the pulling, mass usually cancels'],
          an: 'It stays the same. The force back is nearly fourteen times bigger, and so is the mass it has to move. That happens whenever gravity does all the pulling.' } ] },

      { t: 'The circle behind it', sub: 'Time as an angle', s: [
        { k: 'draw', h: 'A shadow on the wall',
          n: "Picture a point going round a circle, at a steady rate. Now look at it from the side, so that you only see its height. Up and down it goes, and that's exactly simple harmonic motion. So every moment in the swing is an angle on this circle. Near the ends, the point is moving mostly sideways. That's why a swing lingers at the ends, and rushes through the middle.",
          items: [
            { t: 'phasor', x: 220, y: 320, r: 120, w: 1.1, ph: [{ a: 1, p: 0, col: 'gold' }], wave: { x: 430, w: 430, cyc: 2 }, at: 0 },
            { t: 'text', x: 220, y: 480, s: 'steady circle', al: 'c', at: 0 }, { t: 'text', x: 645, y: 480, s: 'its height, and where it has been', al: 'c', col: 'gold', at: 2 }, { t: 'text', x: 645, y: 140, s: '$x = A\\sin\\omega t$', al: 'c', px: 24, col: 'lime', at: 3 } ] },
        { k: 'q', q: 'In simple harmonic motion, for what fraction of the time is $x$ further from the centre than half the amplitude?',
          qn: 'A swing of amplitude A. For what fraction of the time is it further than half of A from the centre? Use the circle.',
          o: ['$\\tfrac12$', '$\\tfrac13$', '$\\tfrac34$', '$\\tfrac23$'], c: 3, a: '$\\dfrac{240}{360} = \\dfrac23$',
          fig: [{ t: 'circle', x: 760, y: 300, r: 130, col: 'dim' }, { t: 'path', pts: arc(760, 300, 130, 30, 150), col: 'gold', w: 7 }, { t: 'path', pts: arc(760, 300, 130, 210, 330), col: 'gold', w: 7 }, { t: 'line', x1: 610, y1: 235, x2: 910, y2: 235, col: 'rose', dash: [6, 6], w: 2 }, { t: 'line', x1: 610, y1: 365, x2: 910, y2: 365, col: 'rose', dash: [6, 6], w: 2 }, { t: 'text', x: 905, y: 215, s: '$A/2$', al: 'r', col: 'rose', px: 18 }, { t: 'circle', at: 0, x: '760+130*cos(0.9*t)', y: '300-130*sin(0.9*t)', r: 9, col: 'gold2', fill: 'gold2' }, { t: 'line', at: 0, x1: 760, y1: 300, x2: '760+130*cos(0.9*t)', y2: '300-130*sin(0.9*t)', col: 'gold2', w: 2 }],
          w: ['$\\sin\\omega t > \\tfrac12$ from $30^\\circ$ to $150^\\circ$, and again below', 'Two arcs of $120^\\circ$: $240^\\circ$ in all', '$\\tfrac12$ would need a steady speed'],
          an: 'Two thirds. The height passes a half at thirty degrees, and comes back at a hundred and fifty. That is a hundred and twenty degrees at the top, and the same below. How long is always a question about an angle.' } ] },

      { t: 'Springs, hung and cut', sub: 'Count the coils', s: [
        { k: 'draw', h: 'What does cutting a spring do?',
          n: "Hang a mass on a spring, and it stretches by e before it settles. There k e equals m g, so m over k is e over g. The period is two pi root e over g. Another pendulum! Its length is the stretch. Now cut the spring to a third, and hang the same mass. Every coil feels the same pull, so each opens as before. But there are a third of the coils, so a third of the stretch. It's three times as stiff.",
          items: [
            { t: 'line', x1: 90, y1: 130, x2: 480, y2: 130, col: 'ink', w: 5, at: 0 }, ...spring('v', '130', '390+34*cos(1.3*t)', 180, 24, { at: 0 }), { t: 'art', x: 180, y: '412+34*cos(1.3*t)', paths: [{ d: box(54, 44), fill: '#8a6a2c', col: 'gold2', w: 3 }], at: 0 },
            ...spring('v', '130', '216.7+11.3*cos(2.252*t)', 390, 8, { at: 5 }), { t: 'art', x: 390, y: '238.7+11.3*cos(2.252*t)', paths: [{ d: box(54, 44), fill: '#8a6a2c', col: 'gold2', w: 3 }], at: 5 },
            { t: 'text', x: 180, y: 495, s: 'whole: $k$', al: 'c', at: 0 }, { t: 'text', x: 390, y: 305, s: 'a third: $3k$', al: 'c', col: 'lime', at: 8 },
            { t: 'text', x: 560, y: 165, s: '$ke = mg \\;\\Rightarrow\\; \\dfrac mk = \\dfrac eg$', px: 22, at: 1 }, { t: 'text', x: 560, y: 250, s: '$T = 2\\pi\\sqrt{\\dfrac mk} = 2\\pi\\sqrt{\\dfrac eg}$', px: 22, col: 'lime', at: 2 }, { t: 'text', x: 560, y: 355, s: 'same pull, a third of the coils,', at: 6 }, { t: 'text', x: 560, y: 390, s: 'so a third of the stretch', at: 7 }, { t: 'text', x: 560, y: 450, s: '$k \\propto \\dfrac{1}{\\text{length}}$', px: 24, col: 'lime', at: 8 } ] },
        { k: 'calc', h: 'Cut, and put back', q: 'A spring of $40\\,\\text{N m}^{-1}$ is cut into pieces of one third and two thirds. A $0.45\\,\\text{kg}$ trolley on a smooth track is fixed between them, and the far ends are fixed to walls. Find the period.',
          qn: 'A spring of forty newtons per metre is cut into one third and two thirds. A trolley of nought point four five kilograms is fixed between the pieces, on a smooth track, and the far ends are fixed to walls. Find the period.',
          fig: [{ t: 'line', x1: 585, y1: 230, x2: 585, y2: 362, col: 'ink', w: 6 }, { t: 'line', x1: 925, y1: 230, x2: 925, y2: 362, col: 'ink', w: 6 }, { t: 'line', x1: 585, y1: 362, x2: 925, y2: 362, col: 'dim', w: 3 }, ...spring('h', '588', '666+16*sin(3*t)', 318, 8, { at: 0 }), ...spring('h', '734+16*sin(3*t)', '922', 318, 16, { at: 0 }), { t: 'art', at: 0, x: '700+16*sin(3*t)', y: 318, paths: [{ d: box(68, 52), fill: '#8a6a2c', col: 'gold2', w: 3 }, { d: 'M-20 34a9 9 0 1 0 0.1 0M20 34a9 9 0 1 0 0.1 0', col: 'ink', w: 3 }] }, { t: 'text', x: 628, y: 270, s: '$3k$', al: 'c', col: 'lime', step: 0 }, { t: 'text', x: 835, y: 270, s: '$\\tfrac32k$', al: 'c', col: 'lime', step: 0 } ],
          steps: [
            { s: 'Pieces: $3k = 120$ and $\\tfrac32k = 60\\,\\text{N m}^{-1}$', why: 'stiffness goes as one over the length', n: 'A third of the length is three times as stiff. Two thirds is one and a half times. So, a hundred and twenty, and sixty.' },
            { s: 'Move it by $x$: both push it back', why: 'one is squeezed, one is stretched', n: 'Move the trolley right. One spring pulls it back and the other pushes it back. They help each other, so the constants add.' },
            { s: '$\\omega^2 = \\dfrac{180}{0.45} = 400\\,\\text{s}^{-2}$', why: 'force per metre over mass', n: 'A hundred and eighty newtons for each metre, over the mass. Omega squared is four hundred, so omega is twenty.' },
            { s: '$T = \\dfrac{2\\pi}{20} = 0.314\\,\\text{s}$', why: 'the track is level, and it does not matter', n: 'Two pi over twenty. Nought point three one four seconds. Springs on opposite sides behave like parallel.' } ] },
        { k: 'q', q: 'A load on a spring bobs with period $T$. The spring is cut in half, and the load is hung from both halves side by side. The period is now',
          qn: 'A load on a spring has period T. Cut the spring in half, and hang the load from both halves, side by side. What is the period now?',
          o: ['$\\tfrac14T$', '$\\tfrac12T$', '$T$', '$2T$'], c: 1, a: '$\\tfrac12T$',
          fig: [{ t: 'line', x1: 650, y1: 140, x2: 870, y2: 140, col: 'ink', w: 6 }, ...spring('v', '140', '300+18*cos(3*t)', 725, 12, { at: 0 }), ...spring('v', '140', '300+18*cos(3*t)', 795, 12, { at: 0 }), { t: 'art', at: 0, x: 760, y: '325+18*cos(3*t)', paths: [{ d: box(130, 50), fill: '#8a6a2c', col: 'gold2', w: 3 }] }, { t: 'text', x: 692, y: 215, s: '$2k$', al: 'r', col: 'lime' }, { t: 'text', x: 828, y: 215, s: '$2k$', col: 'lime' }],
          w: ['Half the length: $2k$ each. Side by side: $4k$', '$T \\propto 1/\\sqrt k$, so $\\tfrac12$', '$\\tfrac14$ forgets the root'],
          an: 'Half. Each half is twice as stiff, and two of them side by side make four k. Then take the root.' } ] },

      { t: 'When gravity changes direction', sub: 'Cars, lifts and tunnels', s: [
        { k: 'draw', h: 'A pendulum in a car',
          n: "Put a pendulum in a car, and put your foot down. The bob hangs back, at an angle. To anyone inside, it's as if gravity now points down and backwards, and is a bit stronger. So use that. Add minus a to g, as vectors, and call it g effective. The bob swings about the new direction, and the period has g effective in it. It's shorter. At a steady speed, even a silly one, nothing changes.",
          items: [
            { t: 'rect', x: 110, y: 130, w: 370, h: 290, col: 'ink', lw: 4, at: 0 }, { t: 'circle', x: 190, y: 448, r: 26, col: 'ink', w: 4, at: 0 }, { t: 'circle', x: 400, y: 448, r: 26, col: 'ink', w: 4, at: 0 }, { t: 'flow', pts: [[560, 482], [40, 482]], speed: 210, n: 9, r: 3, col: 'dim', at: 0 }, { t: 'arrow', x1: 495, y1: 270, x2: 560, y2: 270, col: 'gold', w: 4, at: 0 }, { t: 'text', x: 528, y: 242, s: '$a$', al: 'c', col: 'gold', px: 24, at: 0 },
            { t: 'line', x1: 320, y1: 132, x2: 243, y2: 343, col: 'dim', dash: [7, 7], w: 2, at: 1 }, { t: 'line', x1: 320, y1: 132, x2: '320-200*sin(0.35+0.16*cos(2*t))', y2: '132+200*cos(0.35+0.16*cos(2*t))', col: 'ink', w: 3, at: 0, dur: .3 }, { t: 'circle', x: '320-200*sin(0.35+0.16*cos(2*t))', y: '132+200*cos(0.35+0.16*cos(2*t))', r: 16, col: 'gold2', fill: 'gold', at: 0, dur: .3 },
            { t: 'arrow', x1: 760, y1: 130, x2: 760, y2: 310, col: 'blue', w: 4, at: 2 }, { t: 'text', x: 774, y: 220, s: '$g$', col: 'blue', px: 24, at: 2 }, { t: 'arrow', x1: 760, y1: 310, x2: 694, y2: 310, col: 'gold', w: 4, at: 4 }, { t: 'text', x: 727, y: 334, s: '$-a$', al: 'c', col: 'gold', px: 22, at: 4 }, { t: 'arrow', x1: 760, y1: 130, x2: 695, y2: 306, col: 'lime', w: 4, at: 4 }, { t: 'text', x: 712, y: 205, s: '$g_{\\text{eff}}$', al: 'r', col: 'lime', px: 24, at: 4 },
            { t: 'text', x: 610, y: 400, s: '$g_{\\text{eff}} = \\sqrt{g^2 + a^2}$', px: 22, at: 4 }, { t: 'text', x: 610, y: 458, s: '$T = 2\\pi\\sqrt{L/g_{\\text{eff}}}$', px: 22, col: 'lime', at: 5 } ] },
        { k: 'q', q: 'A pendulum is swinging in a lift. The cable snaps just as the bob is at the end of its swing. Seen from inside the falling lift, the bob',
          qn: "A pendulum is swinging in a lift. Just as the bob reaches the end of its swing, the cable snaps. You're inside, watching. What does the bob do?",
          o: ['stays where it is', 'swings faster', 'swings as before', 'drops to the bottom and stops'], c: 0, a: 'Stays where it is',
          fig: [{ t: 'art', x: 755, y: '270+22*(1-cos(0.9*t))', paths: [{ d: box(210, 250), col: 'ink', w: 4 }, { d: 'M0 -125L-62 30', col: 'dim', w: 3 }, { d: 'M-80 42a16 16 0 1 0 32 0a16 16 0 1 0 -32 0', fill: '#c99a45', col: 'gold2', w: 2 }] }, { t: 'path', pts: [[755, 66], [755, 104], [747, 114], [761, 124]], col: 'dim', w: 3 }, { t: 'arrow', x1: 900, y1: 220, x2: 900, y2: 330, col: 'rose', w: 4 }, { t: 'text', x: 900, y: 352, s: '$g$', al: 'c', col: 'rose', px: 22 }],
          w: ['In free fall $g_{\\text{eff}} = g - g = 0$', 'Nothing pulls it back, and it was at rest', 'The period has become infinite'],
          an: 'It stays where it is. Everything falls together, so g effective is zero, and nothing brings the bob back. You would have a moment to admire it.' },
        { k: 'draw', h: 'Any tunnel, the same time',
          n: "Now a bigger pendulum. Bore a straight tunnel through the Earth, and let a train fall in. Inside a uniform Earth, the pull gets weaker towards the middle, in proportion to the distance. So that's our signature again, and the length is the radius of the Earth. Here's the lovely part. Bore it anywhere you like, short or long. A shorter tunnel has a gentler slope, in just the right proportion. Every train takes forty two minutes. London to Paris, or London to New Zealand.",
          items: [
            { t: 'circle', x: 300, y: 320, r: 190, col: 'blue', fill: '#1d4560', w: 4, at: 0 }, { t: 'line', x1: 110, y1: 320, x2: 490, y2: 320, col: 'ink', w: 9, at: 0 }, { t: 'line', x1: 110, y1: 320, x2: 490, y2: 320, col: '#10261f', w: 4, at: 0 }, ...[{ at: 1, until: 5 }, { at: 5 }].map(o => ({ t: 'circle', x: '300+178*cos(0.8*t)', y: 320, r: 11, col: 'gold2', fill: 'gold', dur: .3, ...o })),
            { t: 'line', x1: 145, y1: 210, x2: 455, y2: 210, col: 'ink', w: 9, at: 4 }, { t: 'line', x1: 145, y1: 210, x2: 455, y2: 210, col: '#10261f', w: 4, at: 4 }, { t: 'line', x1: 220, y1: 148, x2: 380, y2: 148, col: 'ink', w: 9, at: 4 }, { t: 'line', x1: 220, y1: 148, x2: 380, y2: 148, col: '#10261f', w: 4, at: 4 },
            ...[[145, 210], [72, 148]].map(([a, y]) => ({ t: 'circle', x: `300+${a}*cos(0.8*t)`, y, r: 11, col: 'rose', fill: '#c4685a', at: 5, dur: .3 })),
            { t: 'text', x: 560, y: 130, s: 'pull along the tunnel:', at: 2 }, { t: 'text', x: 560, y: 185, s: '$\\dfrac{mg}{R}\\,x$', px: 22, at: 2 }, { t: 'text', x: 560, y: 275, s: '$T = 2\\pi\\sqrt{\\dfrac{R}{g}} = 84\\,\\text{min}$', px: 22, col: 'lime', at: 3 }, { t: 'text', x: 560, y: 370, s: 'one way: $42$ minutes', px: 24, at: 7 } ] } ] },

      { t: 'Losing touch', sub: 'A coin on a shaking plate', s: [
        { k: 'draw', h: 'When does it let go?',
          n: "A coin sits on a plate that goes up and down. The plate can push the coin up, but it can't pull it down. Only gravity does that. So the coin can't fall faster than g. Near the top, the plate has to turn round, and its acceleration is omega squared x, downwards. The moment that reaches g, they part. Not at the top. Lower, at g over omega squared, with both of them still on the way up. From there the coin is a projectile.",
          items: [
            { t: 'line', x1: 130, y1: `310-${PL}`, x2: 370, y2: `310-${PL}`, col: 'ink', w: 9, at: 0, dur: .3 }, { t: 'line', x1: 250, y1: `318-${PL}`, x2: 250, y2: 505, col: 'dim', w: 12, at: 0, dur: .3 }, { t: 'line', x1: 224, y1: `297-(${COIN})`, x2: 276, y2: `297-(${COIN})`, col: 'gold', w: 14, at: 0, dur: .3 },
            { t: 'line', x1: 100, y1: 310, x2: 400, y2: 310, col: 'dim', dash: [6, 6], w: 1.6, at: 4 }, { t: 'text', x: 95, y: 310, s: 'centre', al: 'r', px: 17, col: 'dim', at: 4 }, { t: 'line', x1: 100, y1: 250, x2: 400, y2: 250, col: 'rose', dash: [6, 6], w: 2, at: 7 }, { t: 'text', x: 92, y: 250, s: '$g/\\omega^2$', al: 'r', px: 18, col: 'rose', at: 7 },
            { t: 'graph', x: 510, y: 160, w: 370, h: 300, xr: [0, 4.3], yr: [-100, 110], fns: [{ f: '90*sin(1.5*x-1.5708)', col: 'ink' }, { f: '60+100.62*(x-1.5337)-67.5*(x-1.5337)^2', a: 1.5337, b: 3.92, col: 'gold' }], seq: true, guides: [{ y: 60, x1: 1.534, col: 'rose' }], pts: [{ x: 1.534, y: 60, col: 'rose' }], at: 5, dur: 5 },
            { t: 'text', x: 526, y: 134, s: 'height', px: 17, col: 'dim', at: 5 }, { t: 'text', x: 905, y: 340, s: 'time', px: 17, al: 'r', col: 'dim', at: 5 }, { t: 'text', x: 815, y: 185, s: 'coin', px: 18, col: 'gold', at: 8 }, { t: 'text', x: 545, y: 440, s: 'plate', px: 18, at: 5 } ] },
        { k: 'calc', h: 'Three shakes a second', q: 'A plate moves vertically at $3.0\\,\\text{Hz}$ with amplitude $40\\,\\text{mm}$. Where does a coin on it lose contact? How much higher does the coin go from there?',
          qn: 'A plate moves up and down three times a second, with an amplitude of forty millimetres. Where does a coin on it lose contact? And how much higher does it go from there?',
          fig: [{ t: 'line', x1: 660, y1: '330-70*sin(2*t)', x2: 850, y2: '330-70*sin(2*t)', col: 'ink', w: 8 }, { t: 'line', x1: 640, y1: 330, x2: 870, y2: 330, col: 'dim', dash: [6, 6], w: 2 }, { t: 'text', x: 634, y: 330, s: 'centre', al: 'r', px: 17, col: 'dim' }, { t: 'line', x1: 640, y1: 281.7, x2: 870, y2: 281.7, col: 'rose', dash: [6, 6], w: 2, step: 1 }, { t: 'text', x: 634, y: 281, s: '$27.6$', al: 'r', col: 'rose', step: 1 }, { t: 'line', x1: 640, y1: 260, x2: 870, y2: 260, col: 'dim', w: 2 }, { t: 'text', x: 634, y: 252, s: '$40$', al: 'r', px: 18, col: 'dim' }, { t: 'line', x1: 730, y1: 224, x2: 780, y2: 224, col: 'gold', w: 12, step: 3 }, { t: 'text', x: 634, y: 222, s: '$42.8$', al: 'r', col: 'gold', step: 3 } ],
          steps: [
            { s: '$\\omega = 2\\pi\\times3.0 = 18.8$; $\\;\\omega^2A = 14.2 > g$', why: 'so it does lose contact', n: 'Omega is eighteen point eight, so the greatest acceleration is over fourteen. More than g, so the coin will leave.' },
            { s: '$x = \\dfrac{g}{\\omega^2} = \\dfrac{9.81}{355} = 27.6\\,\\text{mm}$', why: 'the contact force is zero here', n: 'It leaves where omega squared x is g. That is twenty seven point six millimetres above the centre.' },
            { s: '$v = \\omega\\sqrt{A^2 - x^2} = 0.546\\,\\text{m s}^{-1}$', why: 'still moving up', n: 'The speed there is omega, root A squared minus x squared. Nought point five four six metres a second.' },
            { s: '$\\dfrac{v^2}{2g} = 15.2\\,\\text{mm}$ higher', why: 'to $42.8\\,\\text{mm}$ above the centre', n: 'From there it just coasts. v squared over two g is fifteen millimetres. So it only just beats the plate, which gets to forty.' } ] } ] },

      { t: 'Dying away, and being pushed', sub: 'Damping and resonance', s: [
        { k: 'draw', h: 'The same fraction each swing',
          n: "Real swings die away. With light damping, each swing loses the same fraction of its amplitude. Halve it in so many swings, and it halves again in the next so many. The energy goes as amplitude squared, so that drops to a quarter. But look along the axis. The crossings stay evenly spaced. The swing gets smaller, and keeps the time.",
          items: [
            { t: 'graph', x: 120, y: 140, w: 720, h: 320, xr: [0, 20], yr: [-1.1, 1.1], fns: [{ f: 'exp(-0.0866*x)*cos(3.14159*x)', col: 'gold' }, { f: 'exp(-0.0866*x)', col: 'rose', dash: [7, 7], w: 2 }, { f: '-exp(-0.0866*x)', col: 'rose', dash: [7, 7], w: 2 }], yt: [[1, 'A'], [0.5, 'A/2'], [0.25, 'A/4']], xt: [[8, '8'], [16, '16']], at: 1, dur: 4 },
            { t: 'text', x: 136, y: 118, s: 'displacement', px: 17, col: 'dim', at: 1 }, { t: 'text', x: 912, y: 328, s: 'time / s', px: 17, al: 'r', col: 'dim', at: 1 }, { t: 'circle', x: 408, y: 227.3, r: 8, col: 'lime', at: 2 }, { t: 'circle', x: 696, y: 263.6, r: 8, col: 'lime', at: 2.5 }, { t: 'text', x: 480, y: 155, s: 'amplitude halves every $8\\,\\text{s}$', col: 'lime', at: 2 }, { t: 'text', x: 480, y: 495, s: 'the period does not change', al: 'c', col: 'gold', at: 5 } ] },
        { k: 'draw', h: 'Three ways to shake a spring',
          n: "Now hold the top of a spring, and shake it. Slowly first. The mass just follows your hand. Now very fast, on the right. The mass has no time to answer, and it barely moves, in the opposite sense to your hand. In the middle, shake at the natural frequency. Each push arrives when it's wanted, and the swing builds up, until friction takes out as much as you put in. The same small hand. That's resonance, and a bridge full of marching soldiers found out about it in eighteen thirty one.",
          items: [
            ...[[190, .5, 15.5, 1], [480, 1.6, 0, 5], [770, 4, -2.7, 3]].flatMap(([x, w, A, at]) => { const top = `150+14*sin(${w}*t)`, m = A ? `340+${A}*sin(${w}*t)` : `340-${68}*(1-exp(-0.25*t))*cos(${w}*t)`; return [{ t: 'line', x1: x - 50, y1: top, x2: x + 50, y2: top, col: 'rose', w: 8, at, dur: .3 }, ...spring('v', top, `${m}-22`, x, 16, { at }), { t: 'art', x, y: m, paths: [{ d: box(58, 44), fill: '#8a6a2c', col: 'gold2', w: 3 }], at }]; }),
            { t: 'text', x: 190, y: 465, s: 'slow: follows', al: 'c', px: 22, at: 2 }, { t: 'text', x: 480, y: 465, s: 'matched: huge', al: 'c', px: 22, col: 'lime', at: 6 }, { t: 'text', x: 770, y: 465, s: 'fast: hardly moves', al: 'c', px: 22, at: 4 }, { t: 'text', x: 480, y: 505, s: 'each hand moves by the same small amount', al: 'c', px: 18, col: 'rose', at: 7 } ] },
        { k: 'q', q: 'A mass on a spring has a natural frequency of $2\\,\\text{Hz}$. You move the top by $1\\,\\text{cm}$ each way at $20\\,\\text{Hz}$. In the end the mass moves by',
          qn: 'A mass on a spring has a natural frequency of two hertz. You move the top by one centimetre each way, at twenty hertz. How far does the mass move in the end?',
          o: ['about $1\\,\\text{cm}$, in step', 'about $1\\,\\text{cm}$, out of step', 'about $10\\,\\text{cm}$', 'almost nothing'], c: 3, a: 'Almost nothing',
          w: ['Ten times too fast: it has no time to answer', 'The spring is squeezed and stretched instead', '$1\\,\\text{cm}$ in step is the answer for very slow shaking'],
          an: "Almost nothing, about a tenth of a millimetre. By the time it starts to move, your hand has gone back. The spring does all the squashing. That's how a car's suspension gives you a smooth ride over cobbles." } ] },

      { t: 'Olympiad corner and exam practice', sub: 'Cut a spring without scissors', s: [
        { k: 'draw', h: 'Two trolleys and one spring',
          n: "Two trolleys, joined by a spring, on a smooth table. The right one has twice the mass. Pull them apart and let go. Both move, so where do you measure from? Nothing outside pushes them, so the centre of mass stays still, and so does that point of the spring. You could nail it to the table, and nobody would know. So treat it as cut there. Each trolley has its own piece, and you know what cutting does.",
          items: [
            { t: 'line', x1: 90, y1: 340, x2: 870, y2: 340, col: 'dim', w: 3, at: 0 }, ...spring('h', '236-46*cos(1.8*t)', '664+23*cos(1.8*t)', 290, 24, { at: 0 }, 14),
            { t: 'art', x: '200-46*cos(1.8*t)', y: 290, paths: [{ d: box(72, 56), fill: '#8a6a2c', col: 'gold2', w: 3 }, { d: 'M-20 29a9 9 0 1 0 0.1 0M20 29a9 9 0 1 0 0.1 0', col: 'ink', w: 3 }], at: 0 }, { t: 'art', x: '720+23*cos(1.8*t)', y: 272, paths: [{ d: box(112, 92), fill: '#7c4038', col: 'rose', w: 3 }, { d: 'M-34 47a9 9 0 1 0 0.1 0M34 47a9 9 0 1 0 0.1 0', col: 'ink', w: 3 }], at: 0 },
            { t: 'text', x: 200, y: 230, s: '$m$', al: 'c', px: 24, at: 0 }, { t: 'text', x: 720, y: 195, s: '$2m$', al: 'c', px: 24, at: 1 },
            { t: 'line', x1: 521.3, y1: 180, x2: 521.3, y2: 380, col: 'lime', dash: [6, 6], w: 2.4, at: 4 }, { t: 'text', x: 521, y: 160, s: 'centre of mass: still', al: 'c', col: 'lime', at: 4 }, { t: 'text', x: 370, y: 410, s: '$\\tfrac23$ of the spring: $\\tfrac32k$', al: 'c', at: 7 }, { t: 'text', x: 680, y: 410, s: '$\\tfrac13$: $3k$', al: 'c', at: 7 }, { t: 'text', x: 480, y: 480, s: '$\\omega^2 = \\dfrac{3k/2}{m} = \\dfrac{3k}{2m}$', al: 'c', px: 24, col: 'lime', at: 7 } ] },
        { k: 'tip', oly: true, h: 'Find the point that does not move',
          p: '$\\omega^2 = \\dfrac{k(m_1 + m_2)}{m_1m_2}$. The same from either side, as it must be.',
          n: "Check it from the other side. Three k over two m is the same answer, so the two stay in step. The general trick is to look for a point that doesn't move, and make it your wall. It works for molecules too." },
        { k: 'tip', warn: true, h: 'Which mass?', wrong: '$\\omega^2 = \\dfrac{\\text{force back per metre}}{\\text{the bit out of balance}}$', strikeAt: 1,
          p: 'Divide by all the mass that has to move: both blocks, the whole liquid, the load as well.',
          n: "And here's the slip that costs the most marks. People divide by the bit that's out of balance. It's always all the mass that moves. The whole thread of water. The trolley, and the load on the string as well." },
        { k: 'tip', h: 'Round 1: the line that earns the marks',
          p: '$a = -(\\dots)\\,x$, and say: "the force is towards the resting place, and proportional to $x$".',
          n: "In Round 1, show that means show it. Get to a equals minus something times x, and say in words what the minus means. Then write down the period." },
        { k: 'xq', ctx: 'A weighted test tube of mass $30\\,\\text{g}$ and cross-section $3.0\\,\\text{cm}^2$ floats upright in water, $\\rho = 1000\\,\\text{kg m}^{-3}$. Ignore the motion of the water round it.',
          ctxn: 'One in the style of Round 1. A weighted test tube, of mass thirty grams and cross-section three square centimetres, floats upright in water. Ignore the motion of the water round it.',
          fig: [{ t: 'rect', x: 750, y: 300, w: 170, h: 190, col: NO, fill: WATER }, { t: 'line', x1: 750, y1: 300, x2: 920, y2: 300, col: 'blue', w: 3 }, { t: 'art', x: 835, y: '345+14*sin(2.2*t)', paths: [{ d: 'M-20 -95L-20 65Q-20 85 0 85Q20 85 20 65L20 -95', col: 'ink', w: 3 }, { d: 'M-18 50L-18 65Q-18 83 0 83Q18 83 18 65L18 50Z', fill: '#c99a45' }] }],
          parts: [
            { q: 'Find the depth under water.', m: 2, a: ['M1 weight = upthrust: $m = \\rho Sh$', 'A1 $h = 0.10\\,\\text{m}$'],
              an: 'Weight equals upthrust, so the depth is the mass over rho S. Ten centimetres.' },
            { q: 'Show that it bobs with simple harmonic motion.', m: 3, a: ['M1 extra upthrust $\\rho Sgx$ when $x$ lower', 'B1 directed back to rest', 'A1 $a = -(g/h)\\,x$'],
              an: 'One mark for the extra upthrust. One for saying which way it acts. One for a equals minus g over h, times x.' },
            { q: 'Find the period.', m: 1, a: ['A1 $T = 2\\pi\\sqrt{h/g} = 0.63\\,\\text{s}$'],
              an: 'Two pi root h over g. Nought point six three seconds.' },
            { q: 'Ripples at $0.50\\,\\text{m s}^{-1}$: what $\\lambda$ bobs it most? Why?', qn: 'Ripples go past at half a metre a second. Which wavelength makes it bob most, and why?', m: 3,
              a: ['B1 resonance: $f$ of the ripples = its own', 'M1 $\\lambda = vT$', 'A1 $\\lambda = 0.32\\,\\text{m}$'],
              an: 'It bobs most at resonance, when the ripples arrive at its own frequency. The wavelength is the speed times the period, which is thirty two centimetres.' } ] },
        { k: 'sum', p: ['Move it by $x$, find the net force, divide by all the mass that moves', 'Gravity pulling back: $T = 2\\pi\\sqrt{\\text{length}/g}$', 'Cut springs: $k \\propto 1/\\text{length}$', 'Accelerating: use $\\vec g - \\vec a$', 'A loose body leaves where $\\omega^2x = g$'],
          n: "So the thread, the tube and the bent pipe agree because each has the same length hidden in it. Next time you see something wobble, a shop sign or a boat at its mooring, push it by x in your head. Ask what pulls it back. You'll have the period before it stops." } ] }
    ]
  });
})();
