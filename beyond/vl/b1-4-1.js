// BPhO Round 1, 4.1 Fluids, bubbles and flow. Video lesson script (format: beyond/FORMAT.md section 7).
// Colours: water and air blue, speed and acceleration gold, forces and pressure rose, results lime.
(function () {
  const mn = (a, b) => `((${a}+${b}-abs(${a}-${b}))/2)`, mx = (a, b) => `((${a}+${b}+abs(${a}-${b}))/2)`, loop = (T, o) => `(t+${o || 0}-${T}*floor((t+${o || 0})/${T}))`;
  const LEAN = '15*(1-exp(-1.6*t))', WATER = 'rgba(120,180,240,.34)', AIR = a => `rgba(120,180,240,${a})`;
  const BALL = [{ d: 'M0 0L0 -132', col: 'ink', w: 2 }, { d: 'M0 -132C-44 -150 -42 -214 0 -214C42 -214 44 -150 0 -132Z', fill: 'rose' }], LEAD = [{ d: 'M0 0L0 118', col: 'ink', w: 2 }, { d: 'M-13 130a13 13 0 1 0 26 0a13 13 0 1 0 -26 0', fill: 'dim' }];
  // road marks that run back faster and faster
  const marks = (y, at) => [0, 1, 2, 3, 4, 5].map(i => { const u = `(${i * 160}+1600000-12*t^2)`, m = `(${u}-960*floor(${u}/960))`; return { t: 'line', x1: m, y1: y, x2: `${m}+50`, y2: y, col: 'dim', w: 4, at }; });
  // water drawn as thin columns, so its surface can tilt: x0 to x1, base y, level y0, tilt k (pixels up at the back per pixel of length)
  const cols = (x0, x1, base, y0, k, o) => Array.from({ length: Math.round((x1 - x0) / 8) }, (_, i) => { const x = x0 + 4 + 8 * i, d = (k * ((x0 + x1) / 2 - x)).toFixed(1); return Object.assign({ t: 'line', x1: x, x2: x, y1: k ? `${y0}-(${d})*(1-exp(-1.6*t))` : y0, y2: base, col: WATER, w: 8, dur: .2 }, o); });
  // a drop in a pipe that narrows: 40 px/s, then 160 px/s from x = 465
  const T1 = 10.125, T2 = T1 + 2.9, pipe = (o, s) => { const u = loop(T2.toFixed(3), s), x = `(60+40*${mn(u, T1)}+160*${mx(`(${u}-${T1})`, 0)})`, f = mn(mx(`((${x}-430)/70)`, 0), 1); return { x, y: `400+${o}*(1-0.5*${f})` }; };
  // jets from a can 300 px tall: y = x^2/(4h) below the hole
  const jet = (h, x0, top) => Array.from({ length: 31 }, (_, i) => { const R = 2 * Math.sqrt(h * (300 - h)), x = R * i / 30; return [x0 + x, top + h + x * x / (4 * h)]; });
  const arc = (x, y, r, a, b) => Array.from({ length: 41 }, (_, i) => { const q = (a + (b - a) * i / 40) * Math.PI / 180; return [x + r * Math.cos(q), y - r * Math.sin(q)]; });
  // the ball in syrup: speed 46(1 - e^-t), 7 s a run
  const U7 = loop(7), FALL = `46*(${U7}-1+exp(-${U7}))`;
  const SM = '(56-24*(1-exp(-0.3*t)))', BIG = `cbrt(${100 ** 3 + 56 ** 3}-${SM}^3)`;

  BVL.add('b1-4-1', {
    title: 'Fluids, bubbles and flow',
    intro: 'Why a helium balloon leans forwards in a car, what a siphon really does, why small bubbles lose to large ones, and why clouds stay up. All of it from one habit: compare the pressure at two places.',
    chapters: [
      { t: 'The balloon that leans the wrong way', sub: 'A puzzle you can check on the way home', s: [
        { k: 'draw', h: 'The lights go green',
          n: "There's a helium balloon on a string, tied to the floor of a car. From the roof hangs a lead weight on a thread. The lights go green, and the driver puts a foot down. The weight swings back, as you'd expect. And the balloon? It leans forwards, into the acceleration. You can check this one on the way home.",
          items: [
            { t: 'art', x: 480, y: 440, paths: [{ d: 'M-330 0L-330 -70Q-325 -100 -270 -106L-215 -240Q-205 -262 -180 -262L150 -262Q180 -262 196 -240L262 -110Q330 -104 335 -60L335 0Z', col: 'ink', w: 3 }, { d: 'M-240 0a44 44 0 1 0 88 0a44 44 0 1 0 -88 0M150 0a44 44 0 1 0 88 0a44 44 0 1 0 -88 0', fill: '#10261f', col: 'ink', w: 3 }], at: 0 },
            { t: 'line', x1: 20, y1: 487, x2: 940, y2: 487, col: 'dim', w: 2, at: 0 },
            { t: 'line', x1: 290, y1: 412, x2: 690, y2: 412, col: 'dim', w: 2, at: 0 },
            { t: 'art', x: 560, y: 412, paths: BALL, at: 0, until: 5 }, { t: 'art', x: 400, y: 180, paths: LEAD, at: 1, until: 3 },
            ...marks(503, 2),
            { t: 'arrow', x1: 690, y1: 140, x2: 830, y2: 140, col: 'gold', w: 4, at: 2 }, { t: 'text', x: 842, y: 140, s: '$a$', col: 'gold', px: 24, at: 2 },
            { t: 'art', x: 400, y: 180, rot: LEAN, paths: LEAD, at: 3, dur: .2 }, { t: 'text', x: 330, y: 345, s: 'lead: back', al: 'c', col: 'dim', at: 3.4 },
            { t: 'art', x: 560, y: 412, rot: LEAN, paths: BALL, at: 5, dur: .2 }, { t: 'text', x: 548, y: 388, s: 'helium: forwards', col: 'rose', al: 'r', at: 5.4 } ] },
        { k: 'pts', h: 'By the end you can',
          p: ['Explain the balloon with pressure, in two sentences', 'Use $p+\\tfrac12\\rho v^2+\\rho gh$ for pipes, taps and siphons', 'Find the push of a jet on its tank', 'Work out the pressure and energy of bubbles and drops', 'Say how fast fog falls'],
          n: "It all comes down to one habit. Pick two places in the fluid, and ask why the pressures there are different." } ] },

      { t: 'Pressure differences push things', sub: 'The sky, a lorry and the balloon', s: [
        { k: 'draw', h: 'Why the sky does not fall down',
          n: "Here's a slab of air, with nothing under it except more air. It has weight, and it stays up. So the air below must push harder than the air above. The difference is rho g times the thickness. Add up all the slabs, and you get ten tonnes of air over every square metre of ground. Higher up the air is thinner, so each slab weighs less. The pressure halves every five point eight kilometres.",
          items: [
            { t: 'line', x1: 110, y1: 120, x2: 110, y2: 500, col: 'dim', w: 2, at: 0 }, { t: 'line', x1: 330, y1: 120, x2: 330, y2: 500, col: 'dim', w: 2, at: 0 },
            { t: 'rect', x: 110, y: 270, w: 220, h: 80, col: 'blue', fill: AIR(.22), at: 0 }, { t: 'text', x: 150, y: 310, s: 'air', col: 'blue', al: 'c', at: 0 },
            { t: 'arrow', x1: 285, y1: 310, x2: 285, y2: 420, col: 'ink', at: 1 }, { t: 'text', x: 285, y: 440, s: '$mg$', al: 'c', at: 1 },
            { t: 'arrow', x1: 220, y1: 490, x2: 220, y2: 354, col: 'rose', w: 5, at: 2 }, { t: 'arrow', x1: 220, y1: 190, x2: 220, y2: 266, col: 'rose', w: 3, at: 2 },
            { t: 'brace', x1: 350, y1: 270, x2: 350, y2: 350, at: 3 }, { t: 'text', x: 364, y: 310, s: '$\\Delta h$', col: 'dim', at: 3 },
            { t: 'text', x: 220, y: 150, s: '$\\Delta p = \\rho g\\,\\Delta h$', al: 'c', col: 'lime', px: 22, at: 3 },
            { t: 'graph', x: 530, y: 170, w: 350, h: 270, xr: [0, 20], yr: [0, 110], fns: [{ f: '101*exp(-x/8.4)', col: 'blue' }], xt: [[5.8, '5.8'], [11.6, '11.6'], [17.4, '17.4']], yt: [[101, '101'], [50.5, '50'], [25.2, '25']], trace: { f: 0, x: '10-9.5*cos(0.6*t)' }, guides: [{ x: 5.8, y1: 50.5 }, { x: 11.6, y1: 25.2 }, { x: 17.4, y1: 12.6 }], at: 5, dur: 2 },
            { t: 'text', x: 545, y: 142, s: 'pressure / kPa', px: 17, col: 'dim', at: 5 }, { t: 'text', x: 895, y: 482, s: 'height / km', px: 17, al: 'r', col: 'dim', at: 5 } ] },
        { k: 'draw', h: 'A tank on a lorry',
          n: "Now make it move. This tank of water sits on a lorry, and the lorry speeds up to the right. The water must speed up too. Look at one thin rod of water, lying along the lorry. Something has to push it, and all that touches its ends is water. So the pressure at the back must be higher. Higher pressure means deeper water. So the surface tilts, with a slope of a over g.",
          items: [
            { t: 'path', pts: [[70, 150], [70, 430], [550, 430], [550, 150]], col: 'ink', w: 4, at: 0 },
            ...cols(72, 548, 428, 290, 0, { at: 0, until: 7 }), ...cols(72, 548, 428, 290, .3, { at: 7 }),
            { t: 'line', x1: 72, y1: 290, x2: 548, y2: 290, col: 'dim', w: 2, dash: [7, 7], at: 7 },
            { t: 'line', x1: 35, y1: 440, x2: 585, y2: 440, col: 'dim', w: 7, at: 1 }, { t: 'circle', x: 130, y: 466, r: 22, col: 'dim', fill: '#10261f', at: 1 }, { t: 'circle', x: 490, y: 466, r: 22, col: 'dim', fill: '#10261f', at: 1 }, ...marks(504, 1),
            { t: 'arrow', x1: 240, y1: 130, x2: 380, y2: 130, col: 'gold', w: 4, at: 1 }, { t: 'text', x: 392, y: 130, s: '$a$', col: 'gold', px: 24, at: 1 },
            { t: 'rect', x: 160, y: 378, w: 300, h: 16, col: 'gold2', fill: 'rgba(245,220,162,.25)', at: 3 },
            { t: 'arrow', x1: 88, y1: 386, x2: 156, y2: 386, col: 'rose', w: 5, at: 5 }, { t: 'arrow', x1: 504, y1: 386, x2: 464, y2: 386, col: 'rose', w: 3, at: 5 },
            { t: 'text', x: 620, y: 240, s: '$(p_1-p_2)A = \\rho AL\\,a$', col: 'rose', at: 5 }, { t: 'text', x: 620, y: 300, s: '$p_1-p_2 = \\rho g\\,(h_1-h_2)$', col: 'blue', at: 6 },
            { t: 'text', x: 620, y: 380, s: '$\\dfrac{h_1-h_2}{L} = \\dfrac ag$', col: 'lime', px: 22, at: 7 } ] },
        { k: 'draw', h: 'So who pushes the balloon?',
          n: "Back to the balloon. The air in the car is a fluid as well, and it speeds up with the car. So the air pressure is a touch higher at the back. That difference gives each lump of air exactly the push it needs. Swap one lump of air for helium. Same push, less mass. So it gains on the car, until its string holds it back. Lead gets the same push, with far too much mass. It isn't thrown backwards. It's late.",
          items: [
            ...[.5, .42, .35, .28, .21, .14, .08].map((a, i) => ({ t: 'rect', x: 130 + 100 * i, y: 150, w: 100, h: 290, col: 'rgba(0,0,0,0)', fill: AIR(a), at: 2 })),
            { t: 'rect', x: 130, y: 150, w: 700, h: 290, col: 'ink', at: 0 }, { t: 'arrow', x1: 400, y1: 122, x2: 540, y2: 122, col: 'gold', w: 4, at: 1 }, { t: 'text', x: 552, y: 122, s: '$a$', col: 'gold', px: 24, at: 1 },
            { t: 'text', x: 145, y: 175, s: 'higher pressure', col: 'rose', at: 2 }, { t: 'text', x: 815, y: 175, s: 'lower', al: 'r', col: 'rose', at: 2 },
            { t: 'circle', x: 300, y: 300, r: 40, col: 'blue', dash: [6, 6], at: 3 }, { t: 'text', x: 300, y: 300, s: 'air', al: 'c', at: 3 }, { t: 'arrow', x1: 342, y1: 300, x2: 402, y2: 300, col: 'rose', w: 4, at: 3 }, { t: 'text', x: 300, y: 364, s: 'keeps up', al: 'c', col: 'dim', at: 3.5 },
            { t: 'art', x: 510, y: 440, paths: [{ d: 'M0 0L0 -100', col: 'ink', w: 2 }, { d: 'M-40 -140a40 40 0 1 0 80 0a40 40 0 1 0 -80 0', fill: 'rose' }], rot: LEAN, at: 4 }, { t: 'text', x: 546, y: 305, s: 'He', al: 'c', at: 5 }, { t: 'arrow', x1: 590, y1: 305, x2: 650, y2: 305, col: 'rose', w: 4, at: 5 }, { t: 'text', x: 560, y: 364, s: 'gains', col: 'dim', at: 6 },
            { t: 'circle', x: 720, y: 300, r: 40, col: 'dim', fill: 'dim', at: 7 }, { t: 'text', x: 720, y: 300, s: 'lead', al: 'c', at: 7 }, { t: 'arrow', x1: 762, y1: 300, x2: 822, y2: 300, col: 'rose', w: 4, at: 7 }, { t: 'text', x: 720, y: 364, s: 'is late', al: 'c', col: 'dim', at: 8 },
            { t: 'text', x: 480, y: 482, s: 'the same push on each: only the mass is different', al: 'c', col: 'lime', at: 7 } ] },
        { k: 'q', q: 'A cork floats in a bucket of water on the floor of a lift. The lift starts to accelerate upwards. Once things settle, the cork floats',
          qn: 'A cork floats in a bucket of water on the floor of a lift. The lift starts to accelerate upwards. Once things settle, how does the cork float?',
          o: ['higher in the water', 'lower in the water', 'not at all: it sinks', 'at the same depth'], c: 3, a: 'At the same depth',
          fig: [{ t: 'rect', x: 590, y: 120, w: 320, h: 340, col: 'dim' }, { t: 'path', pts: [[660, 250], [675, 440], [825, 440], [840, 250]], col: 'ink', w: 4 }, { t: 'path', pts: [[663, 290], [675, 438], [825, 438], [837, 290]], col: 'blue', fill: WATER, close: true }, { t: 'rect', x: 722, y: 276, w: 56, h: 30, col: 'gold', fill: '#8a6a34' }, { t: 'arrow', x1: 880, y1: 230, x2: 880, y2: 150, col: 'gold', w: 4 }, { t: 'text', x: 862, y: 190, s: '$a$', al: 'r', col: 'gold' }],
          w: ['In the lift $g$ becomes $g+a$ for everything', 'The cork seems heavier, and so does the water it displaces', 'Both grow by the same factor, so the same volume is displaced'],
          an: 'At the same depth. In the lift, g turns into g plus a for everything. The cork seems heavier, but so does the water it pushes aside, by exactly the same factor.' } ] },

      { t: 'Flow', sub: 'Continuity and Bernoulli', s: [
        { k: 'draw', h: 'Narrow pipe, fast water, low pressure',
          n: "Water runs through a pipe that gets narrower. What goes in must come out, so area times speed stays the same. Half the diameter means a quarter of the area, and four times the speed. Watch the drops. They speed up at the neck, so something pushed them forwards. That can only be higher pressure behind. So the fast water is at the lower pressure. Put an open tube on each part, and you can see it.",
          items: [
            { t: 'path', pts: [[60, 340], [205, 340]], col: 'ink', w: 4, at: 0 }, { t: 'path', pts: [[235, 340], [430, 340], [500, 370], [695, 370]], col: 'ink', w: 4, at: 0 }, { t: 'path', pts: [[725, 370], [920, 370]], col: 'ink', w: 4, at: 0 }, { t: 'line', x1: 205, y1: 340, x2: 235, y2: 340, col: 'ink', w: 4, at: 0, until: 6.9 }, { t: 'line', x1: 695, y1: 370, x2: 725, y2: 370, col: 'ink', w: 4, at: 0, until: 6.9 }, { t: 'path', pts: [[60, 460], [430, 460], [500, 430], [920, 430]], col: 'ink', w: 4, at: 0 },
            { t: 'path', pts: [[60, 342], [430, 342], [500, 372], [920, 372], [920, 428], [500, 428], [430, 458], [60, 458]], col: 'rgba(0,0,0,0)', fill: 'rgba(120,180,240,.16)', close: true, at: 0 },
            ...[[-42, 0], [18, 1.6], [-14, 3.3], [44, 5], [-34, 6.6], [6, 8.3], [30, 10], [-22, 11.6]].map(([o, s]) => Object.assign({ t: 'mover', r: 6, trail: 0, col: 'blue', at: 0 }, pipe(o, s))),
            { t: 'text', x: 480, y: 500, s: '$A_1v_1 = A_2v_2$', al: 'c', col: 'lime', px: 24, at: 1 },
            { t: 'text', x: 130, y: 490, s: '$v$', al: 'c', col: 'gold', px: 24, at: 2 }, { t: 'text', x: 830, y: 462, s: '$4v$', al: 'c', col: 'gold', px: 24, at: 2 },
            { t: 'arrow', x1: 400, y1: 310, x2: 500, y2: 310, col: 'rose', w: 4, at: 5 }, { t: 'text', x: 450, y: 284, s: 'pushed', al: 'c', col: 'rose', at: 5 },
            { t: 'path', pts: [[205, 340], [205, 120]], col: 'ink', w: 3, at: 7 }, { t: 'path', pts: [[235, 340], [235, 120]], col: 'ink', w: 3, at: 7 }, { t: 'path', pts: [[695, 370], [695, 120]], col: 'ink', w: 3, at: 7 }, { t: 'path', pts: [[725, 370], [725, 120]], col: 'ink', w: 3, at: 7 },
            { t: 'line', x1: 220, y1: 340, x2: 220, y2: 165, col: 'rgba(120,180,240,.6)', w: 24, at: 7.3 }, { t: 'line', x1: 710, y1: 370, x2: 710, y2: 310, col: 'rgba(120,180,240,.6)', w: 24, at: 7.3 },
            { t: 'text', x: 255, y: 170, s: 'high $p$', col: 'rose', at: 7.5 }, { t: 'text', x: 745, y: 310, s: 'low $p$', col: 'rose', at: 7.5 } ] },
        { k: 'eq', h: 'An energy account for a lump of water of volume $V$',
          lines: ['p_1V - p_2V = \\text{work done on the lump}', 'p_1V - p_2V = \\tfrac12\\rho V(v_2^2 - v_1^2) + \\rho Vg(h_2 - h_1)', 'p + \\tfrac12\\rho v^2 + \\rho gh = \\text{constant}'], box: 2, at: [1, 2, 3],
          note: 'Steady flow, constant density, no friction, along one streamline.',
          n: "How much lower? Do the energy accounts. The water behind does work p one V on a lump, and the lump does p two V on the water ahead. What's left becomes kinetic energy and height. Divide by the volume, and you have Bernoulli's equation: p plus a half rho v squared plus rho g h is the same all along the stream. It needs steady flow and no friction, so say so." },
        { k: 'tip', warn: true, h: 'Square first, then subtract', wrong: '$\\Delta p = \\tfrac12\\rho\\,(v_2 - v_1)^2$', strikeAt: 2,
          p: '$\\Delta p = \\tfrac12\\rho\\,(v_2^2 - v_1^2)$. From $2$ to $4\\,\\text{m s}^{-1}$: $16 - 4 = 12$, not $2^2 = 4$.',
          n: "Here's a slip that costs marks. You take the change in speed, and square that. No. Square each speed first, and then subtract. From two to four, the squares go from four to sixteen. The difference is twelve, and not four." },
        { k: 'calc', h: 'A siphon', q: 'A tube empties a wide tank. Its highest point is $0.50\\,\\text{m}$ above the water surface and its open end is $1.2\\,\\text{m}$ below the surface. Find the speed of the water and the pressure at the top of the tube. ($p_0 = 1.01\\times10^5\\,\\text{Pa}$)',
          qn: 'A tube empties a wide tank. Its highest point is nought point five metres above the water surface, and its open end is one point two metres below the surface. How fast does the water come out, and what is the pressure at the top of the tube?',
          fig: [
            { t: 'path', pts: [[590, 220], [590, 370], [730, 370], [730, 220]], col: 'ink', w: 4 }, { t: 'path', pts: [[592, 250], [592, 368], [728, 368], [728, 250]], col: 'rgba(0,0,0,0)', fill: WATER, close: true },
            { t: 'path', pts: [[690, 345], [690, 190], [770, 190], [770, 394]], col: 'blue', w: 9 }, { t: 'flow', pts: [[690, 345], [690, 190], [770, 190], [770, 394]], speed: 90, n: 9, col: 'gold2', r: 3 }, { t: 'flow', pts: [[770, 394], [770, 480]], speed: 90, n: 3, col: 'gold2', r: 3 },
            { t: 'line', x1: 732, y1: 250, x2: 880, y2: 250, col: 'dim', w: 1.6, dash: [6, 6] }, { t: 'line', x1: 780, y1: 190, x2: 880, y2: 190, col: 'dim', w: 1.6, dash: [6, 6] }, { t: 'line', x1: 782, y1: 394, x2: 880, y2: 394, col: 'dim', w: 1.6, dash: [6, 6] },
            { t: 'brace', x1: 850, y1: 190, x2: 850, y2: 250 }, { t: 'text', x: 864, y: 220, s: '$0.50\\,\\text{m}$', px: 18 }, { t: 'brace', x1: 850, y1: 250, x2: 850, y2: 394 }, { t: 'text', x: 864, y: 322, s: '$1.2\\,\\text{m}$', px: 18 },
            { t: 'text', x: 630, y: 236, s: '1', al: 'c', col: 'rose', px: 22, step: 0 }, { t: 'text', x: 796, y: 412, s: '3', al: 'c', col: 'rose', px: 22, step: 0 }, { t: 'text', x: 730, y: 168, s: '2', al: 'c', col: 'rose', px: 22, step: 2 } ],
          steps: [
            { s: 'Compare 1 with 3: both at $p_0$, and the surface is at rest', why: 'the pressures cancel', n: 'Compare the surface with the open end. Both are at atmospheric pressure. And the tank is wide, so the surface is as good as still.' },
            { s: '$\\rho g(1.2) = \\tfrac12\\rho v^2 \\;\\Rightarrow\\; v = 4.85\\,\\text{m s}^{-1}$', why: 'the hump makes no difference', n: 'So height turns into speed. Two times nine point eight one times one point two, and the square root is four point eight five metres per second. The hump never came into it.' },
            { s: 'Compare 2 with 3: same tube, same speed', why: 'so $\\tfrac12\\rho v^2$ cancels', n: 'For the pressure at the top, compare it with the open end. The tube has one width, so the speed is the same, and that term cancels.' },
            { s: '$p_2 = p_0 - \\rho g(0.50 + 1.2) = 8.4\\times10^4\\,\\text{Pa}$', why: 'the full height, top to open end', n: "The top is one point seven metres above the end, so the pressure there is lower by rho g times one point seven. Eighty four thousand pascals, below atmospheric. That's why the water climbs." } ] },
        { k: 'q', q: 'Water in a level pipe moves at $1.0\\,\\text{m s}^{-1}$, then enters a part with one third of the area. By how much does its pressure fall?',
          qn: 'Water in a level pipe moves at one metre per second. Then it enters a part with one third of the area. By how much does its pressure fall?',
          o: ['$2000\\,\\text{Pa}$', '$4000\\,\\text{Pa}$', '$4500\\,\\text{Pa}$', '$8000\\,\\text{Pa}$'], c: 1, a: '$\\tfrac12(1000)(3.0^2 - 1.0^2) = 4000\\,\\text{Pa}$',
          fig: [{ t: 'path', pts: [[590, 230], [730, 230], [770, 263], [920, 263]], col: 'ink', w: 4 }, { t: 'path', pts: [[590, 330], [730, 330], [770, 297], [920, 297]], col: 'ink', w: 4 }, { t: 'arrow', x1: 620, y1: 280, x2: 660, y2: 280, col: 'gold' }, { t: 'arrow', x1: 790, y1: 280, x2: 900, y2: 280, col: 'gold' }, { t: 'text', x: 650, y: 360, s: '$1.0\\,\\text{m s}^{-1}$', al: 'c', col: 'gold' }, { t: 'text', x: 845, y: 330, s: '$v_2$', al: 'c', col: 'gold' }],
          w: ['A third of the area: three times the speed, $3.0\\,\\text{m s}^{-1}$', '$2000$ squares the change of speed', '$4500$ forgets that the water was moving already; $8000$ drops the half'],
          an: 'Four thousand pascals. A third of the area means three times the speed. Nine minus one is eight, times half of a thousand is four thousand. Two thousand squares the change of speed.' } ] },

      { t: 'Holes and jets', sub: 'The jet pushes back, and harder than you think', s: [
        { k: 'draw', h: 'Three holes in a can',
          n: "Punch three holes in a tall can, and keep it full. The deepest jet comes out fastest. Surface and jet are both at atmospheric pressure, so height turns into speed, like a stone falling: root two g h. Now feel the can. It's trying to slide backwards. Each second a mass rho A v leaves at speed v, so the push is rho A v squared. Put v in, and that's two rho g h A. A cork in that hole would feel only half as much.",
          items: [
            { t: 'path', pts: [[110, 130], [110, 450], [250, 450], [250, 130]], col: 'ink', w: 4, at: 0 }, { t: 'path', pts: [[112, 150], [248, 150], [248, 448], [112, 448]], col: 'rgba(0,0,0,0)', fill: WATER, close: true, at: 0 }, { t: 'line', x1: 30, y1: 452, x2: 620, y2: 452, col: 'dim', w: 2, at: 0 },
            ...[75, 150, 225].map(h => ({ t: 'path', pts: jet(h, 252, 150), col: 'blue', w: 4, at: .5 })), ...[75, 150, 225].map(h => ({ t: 'flow', pts: jet(h, 252, 150), speed: 60 + h * .7, n: 9, col: 'gold2', r: 3.2, at: 1 })),
            { t: 'brace', x1: 180, y1: 150, x2: 180, y2: 375, at: 2 }, { t: 'text', x: 168, y: 260, s: '$h$', al: 'r', at: 2 },
            { t: 'text', x: 650, y: 170, s: '$\\rho gh = \\tfrac12\\rho v^2$', at: 2 }, { t: 'text', x: 650, y: 215, s: '$v = \\sqrt{2gh}$', col: 'gold', px: 24, at: 2.5 },
            { t: 'arrow', x1: 106, y1: 375, x2: 40, y2: 375, col: 'rose', w: 5, at: 4 }, { t: 'text', x: 72, y: 348, s: '$F$', al: 'c', col: 'rose', px: 22, at: 4 },
            { t: 'text', x: 650, y: 290, s: '$F = (\\rho Av)\\,v$', col: 'rose', at: 5 }, { t: 'text', x: 650, y: 340, s: '$F = 2\\rho gh\\,A$', col: 'lime', px: 24, at: 6 }, { t: 'text', x: 650, y: 395, s: 'cork: only $\\rho gh\\,A$', col: 'dim', at: 7 } ] },
        { k: 'q', q: 'The water above a small hole in a tank is made four times as deep. The push of the jet on the tank becomes',
          qn: 'The water above a small hole in a tank is made four times as deep. What happens to the push of the jet on the tank?',
          o: ['4 times as large', '2 times as large', '8 times as large', '16 times as large'], c: 0, a: '4 times as large',
          fig: [{ t: 'path', pts: [[620, 110], [620, 440], [710, 440], [710, 110]], col: 'ink', w: 4 }, { t: 'path', pts: [[622, 140], [708, 140], [708, 438], [622, 438]], col: 'rgba(0,0,0,0)', fill: WATER, close: true }, { t: 'line', x1: 622, y1: 335, x2: 708, y2: 335, col: 'ink', w: 2, dash: [6, 6] }, { t: 'text', x: 608, y: 335, s: '$h$', al: 'r', px: 18 }, { t: 'text', x: 608, y: 140, s: '$4h$', al: 'r', px: 18 }, { t: 'path', pts: Array.from({ length: 21 }, (_, i) => [712 + i * 9, 400 + (i * 9) ** 2 / 1040]), col: 'blue', w: 4 }, { t: 'arrow', x1: 616, y1: 400, x2: 566, y2: 400, col: 'rose', w: 4 }, { t: 'text', x: 590, y: 424, s: '$F$', al: 'c', col: 'rose' }],
          w: ['$F = \\rho Av^2$ and $v^2 = 2gh$, so $F \\propto h$', '$2$ is what happens to the speed of the jet', '$16$ squares a depth that was never squared'],
          an: 'Four times. The force has v squared in it, and v squared is two g h, so the force goes simply as the depth. The jet is twice as fast and carries twice the mass each second, and two twos are four.' } ] },

      { t: 'The skin of a liquid', sub: 'Bubbles and drops', s: [
        { k: 'draw', h: 'Cut a bubble in half',
          n: "A soap bubble is a skin that's trying to shrink. Gamma, the surface tension, is its pull per metre of edge. Cut the bubble in half in your mind. The air inside pushes this half away, with the extra pressure times pi r squared. The rest of the film pulls it back, along an edge two pi r long. A film has two sides, so count that twice. Balance them, and the extra pressure is four gamma over r. A raindrop has one surface, so it's two gamma over r.",
          items: [
            { t: 'path', pts: arc(300, 310, 150, 90, 270), col: 'blue', w: 4, at: 0 }, { t: 'path', pts: arc(300, 310, 138, 90, 270), col: 'blue', w: 4, at: 0 }, { t: 'path', pts: arc(300, 310, 150, 90, -90), col: 'blue', w: 4, at: 0, until: 2 }, { t: 'path', pts: arc(300, 310, 138, 90, -90), col: 'blue', w: 4, at: 0, until: 2 },
            { t: 'line', x1: 300, y1: 166, x2: 300, y2: 454, col: 'dim', w: 2, dash: [7, 7], at: 2 },
            ...[225, 282, 338, 395].map(y => ({ t: 'arrow', x1: 288, y1: y, x2: 212, y2: y, col: 'rose', w: 3.4, at: 3 })), { t: 'text', x: 130, y: 310, s: '$\\Delta p$', al: 'r', col: 'rose', px: 24, at: 3 },
            { t: 'arrow', x1: 302, y1: 166, x2: 400, y2: 166, col: 'gold', w: 4, at: 4 }, { t: 'arrow', x1: 302, y1: 454, x2: 400, y2: 454, col: 'gold', w: 4, at: 4 }, { t: 'text', x: 412, y: 166, s: '$\\gamma$ on each metre', col: 'gold', at: 4 },
            { t: 'brace', x1: 330, y1: 310, x2: 330, y2: 448, at: 3 }, { t: 'text', x: 344, y: 378, s: '$r$', at: 3 },
            { t: 'text', x: 600, y: 230, s: 'push: $\\Delta p\\times\\pi r^2$', col: 'rose', at: 3.4 }, { t: 'text', x: 600, y: 275, s: 'pull: $2\\times\\gamma\\times2\\pi r$', col: 'gold', at: 5 },
            { t: 'text', x: 600, y: 345, s: 'bubble: $\\Delta p = \\dfrac{4\\gamma}{r}$', col: 'lime', px: 23, at: 6 }, { t: 'text', x: 600, y: 420, s: 'drop: $\\Delta p = \\dfrac{2\\gamma}{r}$', col: 'lime', px: 23, at: 7 } ] },
        { k: 'draw', h: 'Open the tap between them',
          n: "Two bubbles, one large and one small, on the two ends of a pipe. There's a closed tap in the middle. Open it. Most people say they'll even out. But small r means high pressure. So the small one empties itself into the large one. With bubbles, the rich get richer.",
          items: [
            { t: 'line', x1: 380, y1: 290, x2: 640, y2: 290, col: 'ink', w: 3, at: 0 }, { t: 'line', x1: 380, y1: 310, x2: 640, y2: 310, col: 'ink', w: 3, at: 0 },
            { t: 'circle', x: 282, y: 300, r: 100, col: 'blue', fill: AIR(.14), at: 0, until: 2 }, { t: 'circle', x: 694, y: 300, r: 56, col: 'rose', fill: 'rgba(240,130,130,.16)', at: 0, until: 2 },
            { t: 'line', x1: 510, y1: 276, x2: 510, y2: 324, col: 'gold', w: 7, at: 1, until: 2 }, { t: 'text', x: 510, y: 250, s: 'tap closed', al: 'c', col: 'gold', at: 1, until: 2 },
            { t: 'circle', x: `382-${BIG}`, y: 300, r: BIG, col: 'blue', fill: AIR(.14), at: 2 }, { t: 'circle', x: `638+${SM}`, y: 300, r: SM, col: 'rose', fill: 'rgba(240,130,130,.16)', at: 2 },
            { t: 'flow', pts: [[640, 300], [380, 300]], speed: 90, n: 7, col: 'gold2', r: 3, at: 2 }, { t: 'text', x: 510, y: 250, s: 'tap open', al: 'c', col: 'gold', at: 2.5 },
            { t: 'text', x: 770, y: 210, s: 'high: $\\dfrac{4\\gamma}{r}$', al: 'c', col: 'rose', px: 22, at: 4 }, { t: 'text', x: 282, y: 440, s: 'low: $\\dfrac{4\\gamma}{R}$', al: 'c', col: 'blue', px: 22, at: 4 }, { t: 'text', x: 640, y: 440, s: 'air goes from small to large', al: 'c', col: 'lime', px: 22, at: 5 } ] },
        { k: 'calc', h: 'Twenty seven drops become one', q: '$27$ water drops of radius $1.0\\,\\text{mm}$ merge into one. Take $\\gamma = 0.072\\,\\text{J m}^{-2}$. How much surface energy is set free?',
          qn: 'Twenty seven water drops, each one millimetre in radius, merge into one. How much surface energy is set free? Gamma is nought point nought seven two joules per square metre.',
          fig: [
            ...Array.from({ length: 27 }, (_, i) => ({ t: 'circle', x: 600 + 34 * (i % 9), y: 190 + 34 * Math.floor(i / 9), r: 12, col: 'blue', fill: AIR(.3) })), { t: 'arrow', x1: 736, y1: 288, x2: 736, y2: 330, col: 'gold', step: 0 }, { t: 'circle', x: 736, y: 384, r: 36, col: 'blue', fill: AIR(.3), step: 0 }, { t: 'text', x: 786, y: 384, s: '$3r$', step: 0 } ],
          steps: [
            { s: '$R^3 = 27r^3$, so $R = 3r$', why: 'the volume is kept', n: "The volume doesn't change. Twenty seven times the volume is three times the radius." },
            { s: 'Area: $27\\times4\\pi r^2$ before, $9\\times4\\pi r^2$ after', why: '$R^2 = 9r^2$', n: 'In units of one small drop, the area is twenty seven before, and three squared, or nine, afterwards.' },
            { s: '$E = \\gamma\\times18\\times4\\pi r^2 = 1.6\\times10^{-5}\\,\\text{J}$', why: '18 small surfaces have gone', n: 'So eighteen small surfaces have gone. Gamma times eighteen times four pi r squared is one point six times ten to the minus five joules. Go the other way, and that is what a spray can has to pay.' }
          ] },
        { k: 'q', q: 'It takes work $W$ to make the surface of a soap bubble of radius $r$. How much **more** work takes it on to radius $2r$?'.replace(/\*\*/g, ''),
          qn: 'It takes work W to make the surface of a soap bubble of radius r. How much more work takes it on to twice that radius?',
          o: ['$W$', '$2W$', '$3W$', '$4W$'], c: 2, a: '$4W - W = 3W$',
          w: ['Energy $\\propto$ area $\\propto r^2$, so the big bubble holds $4W$', 'You had paid $W$ already, so $3W$ more', '$4W$ is the total; $2W$ grows with the radius'],
          an: 'Three W. The energy goes with the area, so twice the radius holds four W in all. But one W was paid already, so three more. Four is the total.' } ] },

      { t: 'Falling slowly', sub: 'Syrup, fog and Stokes', s: [
        { k: 'draw', h: 'A steel ball in syrup',
          n: "Drop a steel ball into syrup. Three forces act on it: the weight, the upthrust, and a drag. For a small, slow sphere the drag is six pi eta r v, where eta is the viscosity. At first the ball speeds up. Then the drag grows until the forces balance, and the speed stays put. Weight goes as r cubed, but drag only as r. So the terminal speed goes as r squared, and tiny things hardly fall at all.",
          items: [
            { t: 'path', pts: [[110, 120], [110, 510], [290, 510], [290, 120]], col: 'ink', w: 4, at: 0 }, { t: 'path', pts: [[112, 140], [288, 140], [288, 508], [112, 508]], col: 'rgba(0,0,0,0)', fill: 'rgba(232,189,98,.16)', close: true, at: 0 },
            { t: 'circle', x: 200, y: 170, r: 15, col: 'ink', fill: 'ink', at: 0, until: 1 }, { t: 'circle', x: 200, y: `170+${FALL}`, r: 15, col: 'ink', fill: 'ink', at: 1, dur: .2 },
            { t: 'arrow', x1: 200, y1: `186+${FALL}`, x2: 200, y2: `236+${FALL}`, col: 'gold', w: 4, at: 1 }, { t: 'text', x: 306, y: 190, s: 'weight', col: 'gold', at: 1 },
            { t: 'arrow', x1: 190, y1: `156+${FALL}`, x2: 190, y2: `142+${FALL}`, col: 'blue', w: 3, at: 1, hs: 7 }, { t: 'text', x: 306, y: 224, s: 'upthrust', col: 'blue', at: 1 },
            { t: 'arrow', x1: 208, y1: `155+${FALL}`, x2: 208, y2: `151-32*(1-exp(-${U7}))+${FALL}`, col: 'rose', w: 4, at: 1, hs: 8 }, { t: 'text', x: 306, y: 258, s: 'drag', col: 'rose', at: 1 },
            { t: 'text', x: 430, y: 130, s: 'drag $= 6\\pi\\eta rv$', col: 'rose', px: 22, at: 2 },
            { t: 'graph', x: 470, y: 220, w: 400, h: 190, xr: [0, 7], yr: [0, 1.25], fns: [{ f: '1-exp(-x)', col: 'gold' }], guides: [{ y: 1, x1: 7 }], trace: { f: 0, x: U7 }, at: 1, dur: 1.4 }, { t: 'text', x: 458, y: 258, s: '$v_t$', al: 'r', col: 'dim', at: 1 }, { t: 'text', x: 484, y: 194, s: 'speed', px: 17, col: 'dim', at: 1 }, { t: 'text', x: 885, y: 440, s: 'time', al: 'r', px: 17, col: 'dim', at: 1 },
            { t: 'text', x: 500, y: 486, s: '$v_t = \\dfrac{2r^2(\\rho_s-\\rho_f)g}{9\\eta}$', col: 'lime', px: 22, at: 6 } ] },
        { k: 'calc', h: 'How fast does fog fall?', q: 'A fog droplet has radius $5.0\\,\\mu\\text{m}$. For air $\\eta = 1.8\\times10^{-5}\\,\\text{Pa s}$. Find its terminal speed, and the time to fall $100\\,\\text{m}$.',
          qn: 'A fog droplet is five micrometres in radius. The viscosity of air is one point eight times ten to the minus five pascal seconds. How fast does it fall, and how long does it take to come down a hundred metres?',
          fig: [ { t: 'circle', x: 750, y: 300, r: 52, col: 'blue', fill: AIR(.25) }, { t: 'arrow', x1: 750, y1: 354, x2: 750, y2: 440, col: 'gold', w: 4 }, { t: 'text', x: 764, y: 432, s: '$\\tfrac43\\pi r^3\\rho g$', col: 'gold', step: 0 }, { t: 'arrow', x1: 750, y1: 246, x2: 750, y2: 160, col: 'rose', w: 4 }, { t: 'text', x: 764, y: 168, s: '$6\\pi\\eta rv$', col: 'rose', step: 0 }, { t: 'text', x: 750, y: 300, s: 'water', al: 'c' } ],
          steps: [
            { s: '$\\tfrac43\\pi r^3\\rho g = 6\\pi\\eta rv$', why: 'steady speed; air\'s upthrust is tiny', n: 'At a steady speed the weight equals the drag. Leave out the upthrust of the air, a thousandth of the weight.' },
            { s: '$v = \\dfrac{2r^2\\rho g}{9\\eta} = 3.0\\times10^{-3}\\,\\text{m s}^{-1}$', why: '$r$ in metres, then squared', n: 'Cancel pi and one r. Two r squared rho g, over nine eta, comes to three millimetres per second.' },
            { s: '$t = \\dfrac{100}{3.0\\times10^{-3}} = 3.3\\times10^4\\,\\text{s}$', why: 'about 9 hours', n: 'A hundred metres takes thirty three thousand seconds. That is nine hours.' },
            { s: 'Any rising air over $3\\,\\text{mm s}^{-1}$ holds it up', why: 'so clouds and fog hang there', n: "So clouds do fall, politely. Any air rising faster than that carries them up instead." } ] },
        { k: 'q', q: 'Two steel balls sink at terminal speed in the same jar of syrup. One has $3$ times the radius of the other. Its time to sink the same distance is',
          qn: 'Two steel balls sink at terminal speed in the same jar of syrup. One has three times the radius of the other. How does its time to sink the same distance compare?',
          o: ['$\\tfrac1{27}$ as long', '$\\tfrac19$ as long', '$\\tfrac13$ as long', 'the same'], c: 1, a: '$\\tfrac19$ as long',
          fig: [{ t: 'path', pts: [[620, 120], [620, 440], [890, 440], [890, 120]], col: 'ink', w: 4 }, { t: 'path', pts: [[622, 140], [888, 140], [888, 438], [622, 438]], col: 'rgba(0,0,0,0)', fill: 'rgba(232,189,98,.16)', close: true }, { t: 'circle', x: 690, y: 300, r: 30, col: 'ink', fill: 'dim' }, { t: 'circle', x: 810, y: 189, r: 10, col: 'ink', fill: 'dim' }, { t: 'text', x: 690, y: 462, s: '$3r$', al: 'c' }, { t: 'text', x: 810, y: 462, s: '$r$', al: 'c' }],
          w: ['$v_t \\propto r^2$: nine times the speed', 'So one ninth of the time', '$\\tfrac1{27}$ counts only the weight; "the same" is free fall with no drag'],
          an: 'One ninth. The speed goes as r squared, so it is nine times as fast. One twenty seventh counts the extra weight, but forgets the extra drag.' } ] },

      { t: 'Olympiad corner and exam practice', sub: 'A bubble, a fountain and nine marks', s: [
        { k: 'draw', h: 'The bubble that should be a bullet',
          n: "Let go of an air bubble deep under water. The upthrust is eight hundred times its weight. So Newton seems to say it sets off at eight hundred g, like a bullet. Real bubbles set off at about two g. What have we missed? The bubble can't go up unless water comes down past it. And that water has to be speeded up as well.",
          items: [
            { t: 'rect', x: 120, y: 110, w: 420, h: 390, col: 'dim', fill: 'rgba(120,180,240,.10)', at: 0 },
            { t: 'circle', x: 330, y: 320, r: 46, col: 'ink', fill: 'rgba(240,244,232,.16)', at: 0 }, { t: 'text', x: 330, y: 320, s: 'air', al: 'c', at: 0 },
            { t: 'arrow', x1: 330, y1: 272, x2: 330, y2: 140, col: 'rose', w: 6, at: 1 }, { t: 'text', x: 346, y: 150, s: '$\\rho Vg$', col: 'rose', px: 22, at: 1 },
            { t: 'text', x: 600, y: 190, s: 'mass of the air only:', at: 2 }, { t: 'text', x: 600, y: 230, s: '$a \\approx 800g$', col: 'rose', px: 26, at: 2 }, { t: 'strike', x1: 590, y1: 232, x2: 740, y2: 228, at: 3 },
            { t: 'text', x: 600, y: 300, s: 'what is seen: $a \\approx 2g$', col: 'lime', px: 22, at: 3 },
            ...[[-1, 70], [-1, 110], [1, 70], [1, 110]].map(([s, d]) => ({ t: 'flow', pts: Array.from({ length: 21 }, (_, i) => { const a = (80 - 8 * i) * Math.PI / 180; return [330 + s * d * Math.cos(a), 320 - d * 1.15 * Math.sin(a)]; }), speed: 60, n: d > 80 ? 7 : 5, col: 'blue', r: 4.5, at: 5 })),
            { t: 'text', x: 600, y: 370, s: 'water must move down', col: 'blue', at: 5 }, { t: 'text', x: 600, y: 400, s: 'as the bubble moves up', col: 'blue', at: 5 }, { t: 'text', x: 600, y: 450, s: 'that is extra mass to move', col: 'gold', at: 6 } ] },
        { k: 'tip', oly: true, h: 'Added mass',
          p: 'Round a sphere, the moving water counts as an extra mass $\\tfrac12\\rho V$ (half the water displaced). So $\\rho Vg = \\tfrac12\\rho V\\,a$, and $a = 2g$.',
          n: "The moving water counts as extra mass. For a sphere it's half the mass of the water displaced, and a question would give you that half. So an upthrust of rho V g has to move a half rho V. Divide, and a is two g. Most of what moves isn't the thing you let go of." },
        { k: 'tip', h: 'Round 1: name your two points',
          p: 'Write: "Compare the surface with the jet. Both are at atmospheric pressure, and the surface is at rest." Then the equation, then the numbers.',
          n: "In Round 1, write down which two points you're comparing, and why something cancels. Then the equation, then the numbers. Working has to be shown. A bare answer earns nothing, however right it is." },
        { k: 'xq', ctx: 'A fountain throws water straight up to a height of $5.0\\,\\text{m}$. The nozzle is at the level of the pond and has an area of $3.0\\,\\text{cm}^2$. Leave out air resistance. ($\\rho = 1000\\,\\text{kg m}^{-3}$, $g = 9.81\\,\\text{m s}^{-2}$)',
          ctxn: 'Here is one in the style of Round 1. A fountain throws water straight up, five metres high. The nozzle is level with the pond, and its area is three square centimetres. Leave out air resistance.',
          fig: [ { t: 'line', x1: 620, y1: 450, x2: 860, y2: 450, col: 'blue', w: 4 }, { t: 'rect', x: 748, y: 438, w: 24, h: 26, col: 'ink', fill: 'dim' }, ...[-1, 1].flatMap(s => [{ t: 'path', pts: Array.from({ length: 31 }, (_, i) => { const q = .97 * i / 30; return [760 + s * 5 * Math.pow(1 - q, -.25), 438 - 135 * q]; }), col: 'blue', w: 3 }, { t: 'path', pts: Array.from({ length: 31 }, (_, i) => { const q = i / 30; return [760 + s * (4 + 76 * q), 301 + 147 * q * q]; }), col: 'blue', w: 2.4, dash: [3, 7] }]), { t: 'flow', pts: [[760, 436], [760, 305]], speed: 90, n: 6, col: 'gold2', r: 3 }, { t: 'brace', x1: 880, y1: 301, x2: 880, y2: 450 }, { t: 'text', x: 892, y: 376, s: '$5.0\\,\\text{m}$', px: 18 } ],
          parts: [
            { q: 'Find the speed at the nozzle and the volume leaving each second.', m: 3, a: ['M1 $\\tfrac12\\rho v^2 = \\rho gh$ (nozzle and top, both at $p_0$)', 'A1 $v = 9.9\\,\\text{m s}^{-1}$', 'A1 $Av = 2.97\\times10^{-3}\\,\\text{m}^3\\text{s}^{-1}$'],
              an: 'One mark for comparing the nozzle with the top, where the water stops. That gives nine point nine metres per second. Times the area, just under three litres every second.' },
            { q: 'Find the least power of the pump.', m: 2, a: ['M1 energy each second $= \\rho(Av)gh$', 'A1 $146\\,\\text{W}$'],
              an: 'The pump lifts about three kilograms by five metres, every second. A hundred and forty six watts.' },
            { q: 'Find the force of the water on the nozzle.', m: 2, a: ['M1 momentum each second $= \\rho Av^2$', 'A1 $29.4\\,\\text{N}$, downwards'],
              an: 'Momentum per second is rho A v squared. That is twenty nine point four newtons, and it pushes the nozzle down. The mark needs the direction.' },
            { q: 'At what height has the stream doubled in area?', m: 2, a: ['M1 continuity: the speed is $\\tfrac12v$, so $\\tfrac14$ of the kinetic energy is left', 'A1 height $= \\tfrac34\\times5.0 = 3.75\\,\\text{m}$'],
              an: 'Twice the area means half the speed, so a quarter of the kinetic energy is left. Three quarters has turned into height: three point seven five metres.' } ] },
        { k: 'sum', p: ['A pressure difference is what pushes a fluid, still or moving', 'Accelerating tank: slope $= a/g$, and light things lean forwards', '$p+\\tfrac12\\rho v^2+\\rho gh$ is constant: steady flow, no friction', 'Jet: $F = \\rho Av^2$. Bubble: $\\Delta p = 4\\gamma/r$', 'Slow sphere: $v_t \\propto r^2$'],
          n: "So, two sentences for the car. The air at the back is at slightly higher pressure, because the air has to be pushed along too. Helium gets the same push with less mass, so it goes ahead. The rest was the same habit: two places, two pressures, and a reason for the difference." } ] }
    ]
  });
})();
