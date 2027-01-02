// OFM Physics topic 21 — Wave motion: one lesson for the whole topic (beyond/FORMAT.md §7).
// Colours: the wave gold, a second wave blue, the medium's own pieces lime, forces rose, paths and distances violet.
(function () {
  const R = String.raw, PI = Math.PI, f1 = v => +v.toFixed(2);
  // a moving line, made of short pieces whose ends are expressions in t: pts is a list of [x, y], numbers or strings
  const chain = (pts, o) => pts.slice(1).map((p, i) => Object.assign({ t: 'arrow', x1: pts[i][0], y1: pts[i][1], x2: p[0], y2: p[1], hs: .01, dur: .01, w: 3, col: 'dim' }, o));
  const ball = (x, y, r, col, o) => Object.assign({ t: 'mover', x, y, r, col }, o);
  const range = (n, f) => Array.from({ length: n }, (_, i) => f(i));
  // a string drawn from x0 to x1, its height at each x given by an expression in t
  const rope = (x0, x1, n, f, o) => chain(range(n + 1, i => { const x = f1(x0 + (x1 - x0) * i / n); return [x, f(x)]; }), o);
  const bump = (x, X, w) => `exp(-((${x}-(${X}))/${w})^2)`;           // a hump centred on X
  const loop = T => `(t-${T}*floor(t/${T}))`;

  // the sea: a hump that crosses it, and boats that only go up and down
  const SEA = `(1020-105*${loop(10.5)})`, seaY = x => `250-52*${bump(x, SEA, 44)}`;
  const boat = (x, o) => Object.assign({ t: 'art', x, y: seaY(x), dur: .6, paths: [{ d: 'M-26 -10H26L17 6H-17Z', fill: '#6b4a34', col: 'gold2', w: 2 }, { d: 'M0 -10V-46L20 -16H0', fill: '#dfe7d2', col: 'ink', w: 2 }] }, o);

  // a steady wave along a rope: wavelength 260, one cycle in 2.86 s
  const K = f1(2 * PI / 260 * 1000) / 1000, run = x => `290-70*sin(2.2*t-${f1(K * (x - 120))})`;
  const CR = '(2.2*t-1.5708-18.85*floor((2.2*t-1.5708)/18.85))';

  // ride with a pulse: the rope streams backwards through a shape that stands still
  const still = range(81, i => { const x = 90 + 780 * i / 80; return [f1(x), f1(360 - 150 * Math.exp(-(((x - 480) / 168) ** 2)))]; }), top = range(17, i => { const a = -.36 + .72 * i / 16; return [f1(480 + 94 * Math.sin(a)), f1(304 - 94 * Math.cos(a))]; });

  // a square of side s standing in the path of a wave, seen at an angle
  const pane = (x, y, s) => [[x - s * .2, y - s / 2 + s * .14], [x + s * .2, y - s / 2 - s * .14], [x + s * .2, y + s / 2 - s * .14], [x - s * .2, y + s / 2 + s * .14]];
  // crests that spread from a point between two directions (degrees, up is positive)
  const arcs = (x, y, lam, n, up, down, col, sp, o) => range(n, i => Object.assign({ t: 'art', x, y, s: `${lam}*(${i}+${sp}*t-floor(${sp}*t))+1`, dur: .01, paths: [{ d: `M${f1(Math.cos(up * PI / 180) * 1000) / 1000} ${f1(-Math.sin(up * PI / 180) * 1000) / 1000}A1 1 0 0 1 ${f1(Math.cos(down * PI / 180) * 1000) / 1000} ${f1(Math.sin(down * PI / 180) * 1000) / 1000}`, col, w: 2 }] }, o));

  // two pulses meeting
  const P1 = `(120+115*${loop(6.3)})`, P2 = `(840-115*${loop(6.3)})`;
  // two waves on a string fixed at the right-hand end (x = 860), wavelength 253.3: the inward one, its reflection, and the sum
  const Kw = 2 * PI / 253.333, inn = x => `sin(1.9*t+${f1(Kw * (860 - x))})`, back = x => `-sin(1.9*t-${f1(Kw * (860 - x))})`, sum = x => `${f1(2 * Math.sin(Kw * (860 - x)))}*cos(1.9*t)`;
  // a light string joined to a heavier one (four times the mass per length) at x = 480
  const J = loop(6.5), junc = x => x <= 480 ? `300-90*${bump(x, `120+150*${J}`, 42)}+30*${bump(f1(960 - x), `120+150*${J}`, 42)}` : `300-60*${bump(f1(480 + 2 * (x - 480)), `120+150*${J}`, 42)}`;
  // the hanging rope: from the top a pulse is at height L(1 - t/T)^2
  const HR = `(480-360*(1-${loop(4)}/4)^2)`;
  // a wave coming into shallow water on the left: it slows, bunches up and grows
  const SH = `(60+800*(1-exp(-0.3*${loop(8)})))`, shY = x0 => { const x = f1(960 - x0); return `230-(13+52*((${SH}-60)/800)^3)*exp(-((${x}-${SH})/(74-50*((${SH}-60)/800)^2))^2)`; };

  BVL.add('ofm-t21', {
    title: 'Wave motion: how a shape travels when nothing else does',
    intro: 'From y = A sin(ωt − kx) to the speed of a pulse, energy that spreads, two loudspeakers that cancel, and waves that stand still. The whole topic, with the harder questions worked out.',
    chapters: [
      { t: 'The wave from Chile', sub: 'What actually crossed the Pacific', s: [
        { k: 'draw', h: 'Ten thousand kilometres',
          n: "In May nineteen sixty, a huge earthquake shook the coast of Chile. About fifteen hours later, a wave struck Hawaii, ten thousand kilometres away. But not one drop of that water came from Chile. Watch the boats as it passes. Up, down, and back where they were. So something crossed an ocean, and it wasn't the ocean.",
          items: [
            { t: 'path', pts: [[40, 250], [920, 250]], col: 'blue', w: 3.4, at: 0, until: 1 },
            { t: 'path', pts: [[40, 200], [62, 205], [84, 236], [96, 300], [120, 440], [180, 470], [480, 480], [780, 470], [840, 440], [864, 300], [876, 236], [898, 205], [920, 200]], col: 'dim', w: 3, at: 0 },
            { t: 'text', x: 905, y: 172, s: 'Chile', al: 'r', px: 18, col: 'dim', at: 0 }, { t: 'text', x: 60, y: 172, s: 'Hawaii', al: 'l', px: 18, col: 'dim', at: 1 },
            ...rope(92, 868, 64, seaY, { col: 'blue', w: 3.4, at: 1 }), ...[270, 480, 690].map(x => boat(x, { at: 1 })),
            { t: 'brace', x1: 92, y1: 400, x2: 868, y2: 400, col: 'violet', at: 1.5 }, { t: 'text', x: 480, y: 428, s: R`$10\,000\,\text{km}$ in about $15$ hours`, al: 'c', px: 18, col: 'violet', at: 1.5 }, { t: 'text', x: 480, y: 502, s: 'height and length of the wave not to scale', al: 'c', px: 17, col: 'dim', at: 1 },
            ...[270, 480, 690].map(x => ({ t: 'line', x1: x, y1: 268, x2: x, y2: 330, col: 'lime', dash: [5, 6], w: 1.6, at: 4 })), { t: 'text', x: 480, y: 350, s: 'each boat ends up where it began', al: 'c', px: 18, col: 'lime', at: 4 } ] },
        { k: 'pts', h: 'By the end you can', p: [R`Take $y = A\sin(\omega t - kx)$ apart`, 'Say what sets the speed of a wave', 'Follow its energy as it spreads', 'Add waves: interference and stationary waves', 'Time that crossing of the Pacific'], at: [0.3, 1, 1.3, 1.6, 2],
          n: "What travels is a pattern, and the energy in it. Today you'll write that pattern down, find what sets its speed, and add two of them together. Then we'll time that crossing ourselves." },
      ] },

      { t: 'One formula for the whole wave', sub: 'Everybody does the same thing, later', s: [
        { k: 'draw', h: 'Shake one end',
          n: "Hold one end of a rope and shake it up and down, steadily. Every bit of the rope copies your hand, but later, the further away it is. Follow the green bead. It only goes up and down. Now follow a crest, marked in gold. That slides along at a steady speed. Two different motions. Most mistakes in this topic come from mixing them up.",
          items: [
            { t: 'line', x1: 120, y1: 290, x2: 900, y2: 290, col: 'gold', w: 3, at: 0, until: 1 }, { t: 'line', x1: 120, y1: 290, x2: 910, y2: 290, col: 'dim', dash: [4, 7], w: 1.4, at: 1 },
            ...rope(120, 900, 78, run, { col: 'dim', w: 3, at: 1 }), ball(120, run(120), 12, 'ink', { at: 1 }), { t: 'text', x: 102, y: 400, s: 'your hand', al: 'c', px: 18, at: 0.5 },
            { t: 'line', x1: 575, y1: 205, x2: 575, y2: 375, col: 'lime', dash: [5, 6], w: 1.6, at: 2 }, ball(575, run(575), 10, 'lime', { at: 1 }), { t: 'text', x: 575, y: 402, s: 'the bead: up and down', al: 'c', px: 18, col: 'lime', at: 2 },
            ball(`120+41.38*${CR}`, 220, 9, 'gold', { at: 1 }), { t: 'text', x: 480, y: 150, s: 'the crest: along, at speed $v$', al: 'c', px: 18, col: 'gold', at: 4 },
            { t: 'brace', x1: 250, y1: 450, x2: 510, y2: 450, col: 'violet', at: 5 }, { t: 'text', x: 380, y: 478, s: R`one wavelength $\lambda$`, al: 'c', px: 18, col: 'violet', at: 5 } ] },
        { k: 'eq', h: 'Build the formula', lines: [R`y(0, t) = A\sin\omega t`, R`y(x, t) = A\sin\omega\!\left(t - \frac xv\right)`, R`y = A\sin(\omega t - kx), \qquad k = \frac{\omega}{v} = \frac{2\pi}{\lambda}`, R`v = \frac{\omega}{k} = f\lambda`], at: [0, 1, 2, 4], box: 2, note: R`Minus: it moves towards $+x$. Plus: towards $-x$. Phase difference along the wave: $\Delta\phi = \dfrac{2\pi}{\lambda}\Delta x$.`, noteAt: 4.6,
          n: "Your hand does A sine omega t. A point at x does the same, but late by x over v. Multiply out, and call omega over v by the name k. One wavelength is two pi of phase, so k is two pi over lambda. Divide them, and v is omega over k, the same as f lambda. A minus sign means it travels towards plus x." },
        { k: 'draw', h: 'Two ways to shake a medium',
          n: "On a rope, the pieces move across the direction of travel. That's a transverse wave, and light is one too. In sound, the air moves back and forth along the direction of travel, so the pattern is bunched up here, spread out there. That's longitudinal. Same formula for both. Only a transverse wave has a choice of sideways direction, so only it can be polarised.",
          items: [
            ...range(27, i => { const x = 150 + 26 * i; return ball(x, `200-46*sin(2*t-${f1(2 * PI * i * 26 / 234)})`, i === 11 ? 9 : 5.5, i === 11 ? 'lime' : 'gold', { at: 0 }); }), { t: 'text', x: 150, y: 128, s: 'transverse', px: 18, col: 'gold', at: 1 },
            { t: 'line', x1: 436, y1: 140, x2: 436, y2: 262, col: 'lime', dash: [4, 6], w: 1.5, at: 1 },
            ...range(40, i => { const x = f1(150 + 17.5 * i), X = `${x}+19*sin(2*t-${f1(2 * PI * i * 17.5 / 234)})`; return { t: 'arrow', x1: X, y1: 360, x2: X, y2: 440, hs: .01, dur: .01, w: i === 16 ? 5 : 2.4, col: i === 16 ? 'lime' : 'blue', at: 2 }; }), { t: 'text', x: 150, y: 330, s: 'longitudinal', px: 18, col: 'blue', at: 3 },
            { t: 'brace', x1: 405, y1: 458, x2: 455, y2: 458, col: 'lime', at: 3 },
            { t: 'arrow', x1: 640, y1: 300, x2: 800, y2: 300, col: 'ink', at: 0.5 }, { t: 'text', x: 628, y: 300, s: 'both travel this way', al: 'r', px: 18, at: 0.5 },
            { t: 'text', x: 480, y: 500, s: 'green: one piece of the medium', al: 'c', px: 18, col: 'lime', at: 4 } ] },
        { k: 'calc', h: 'Reading a wave', q: R`A wave on a rope is $y = 0.030\sin(50\pi t + 0.40\pi x)$, in metres and seconds. Find its frequency, wavelength, speed and direction, the greatest speed of the rope, and the phase difference between points $2.0\,\text{m}$ apart.`,
          qn: "A wave on a rope is y equals zero point zero three sine of fifty pi t plus zero point four pi x, in metres and seconds. Find its frequency, wavelength, speed and direction, the greatest speed of the rope itself, and the phase difference between points two metres apart.",
          steps: [
            { s: R`$\omega = 50\pi \Rightarrow f = 25\,\text{Hz}$; $\quad k = 0.40\pi \Rightarrow \lambda = \dfrac{2\pi}{k} = 5.0\,\text{m}$`, why: 'match it with omega t and k x', n: "Match the terms. Omega is fifty pi, so f is twenty five hertz. And k is zero point four pi, so the wavelength is five metres." },
            { s: R`$v = f\lambda = 125\,\text{m s}^{-1}$, towards $-x$`, why: 'the sign is plus', n: "Speed is f lambda, a hundred and twenty five metres per second. And look at the sign. It's plus, so it travels towards minus x." },
            { s: R`Rope: $v_{\max} = \omega A = (50\pi)(0.030) = 4.7\,\text{m s}^{-1}$`, why: 'each piece is in SHM', n: "The rope itself is in simple harmonic motion, so its greatest speed is omega A. Four point seven metres per second: nothing like the wave's." },
            { s: R`$\Delta\phi = \dfrac{2\pi}{5.0}(2.0) = 0.80\pi = 144^\circ$`, why: 'one wavelength is a full cycle', n: "And two metres is two fifths of a wavelength, so two fifths of a full turn. A hundred and forty four degrees." } ] },
        { k: 'q', q: 'The picture shows a wave on a string at one instant. It is travelling to the right. At that instant, the point P is moving', qn: "Here's a snapshot of a wave travelling to the right. At this instant, which way is the point P moving?",
          fig: [
            { t: 'path', pts: range(121, i => { const x = 580 + 340 * i / 120; return [f1(x), f1(290 - 80 * Math.sin(2 * PI * (x - 580) / 226))]; }), col: 'gold', w: 3.4, dur: 1.6 }, { t: 'line', x1: 575, y1: 290, x2: 930, y2: 290, col: 'dim', dash: [5, 6], w: 1.5 },
            { t: 'circle', x: 806, y: 290, r: 7, col: 'lime', fill: 'lime' }, { t: 'text', x: 822, y: 312, s: 'P', col: 'lime' },
            { t: 'arrow', x1: 680, y1: 430, x2: 820, y2: 430, col: 'ink' }, { t: 'text', x: 750, y: 458, s: 'wave travels', al: 'c', px: 18 } ],
          o: ['up', 'down', 'to the right', 'not at all'], c: 1, a: 'Down',
          w: ['Slide the whole curve a little to the right: the part that reaches P is lower', R`In symbols: $\dfrac{\partial y}{\partial t} = -v\,\dfrac{\partial y}{\partial x}$, and the slope at P is positive`, '"Up" follows the line of the curve with a pen, left to right', 'The string never moves along. At $y = 0$ it is moving fastest'],
          an: "Down. Slide the whole curve slightly to the right, and look at what arrives at P. It's lower. Up is what you get by following the line with a pen. And at the middle line, it moves fastest." },
      ] },

      { t: 'What sets the speed', sub: 'Ride along with a pulse', s: [
        { k: 'draw', h: 'Ride along with it',
          n: "Here's a trick. Run beside the pulse at its own speed. Now the shape stands still, and the rope streams backwards through it. At the top, a little piece is going round a curve, like a car on a bend. So something must pull it inwards. The tension does, at both ends of the piece, each pulling slightly down. Balance those two, and the speed falls out.",
          items: [
            { t: 'path', pts: still, col: 'dim', w: 3, at: 1 }, { t: 'flow', pts: still, speed: -130, n: 22, r: 4.6, col: 'lime', at: 2 }, { t: 'arrow', x1: 860, y1: 452, x2: 740, y2: 452, col: 'lime', at: 2 }, { t: 'text', x: 800, y: 480, s: 'rope, at speed $v$', al: 'c', px: 18, col: 'lime', at: 2 },
            { t: 'path', pts: top, col: 'gold', w: 8, at: 3 }, { t: 'text', x: 480, y: 178, s: R`length $\Delta l$`, al: 'c', px: 18, col: 'gold', at: 3 },
            { t: 'circle', x: 480, y: 304, r: 94, col: 'dim', dash: [5, 7], w: 1.6, at: 3 }, { t: 'line', x1: 480, y1: 304, x2: 405, y2: 247, col: 'dim', w: 1.6, at: 3 }, { t: 'text', x: 448, y: 262, s: '$R$', al: 'c', col: 'dim', at: 3 },
            { t: 'arrow', x1: 480, y1: 222, x2: 480, y2: 290, col: 'rose', w: 4, at: 4 }, { t: 'text', x: 585, y: 388, s: R`needs $\dfrac{\mu\,\Delta l\,v^2}{R}$`, px: 18, col: 'rose', at: 4 },
            { t: 'arrow', x1: 514, y1: 216, x2: 640, y2: 264, col: 'rose', at: 5 }, { t: 'arrow', x1: 446, y1: 216, x2: 320, y2: 264, col: 'rose', at: 5 }, { t: 'text', x: 652, y: 262, s: '$T$', col: 'rose', at: 5 }, { t: 'text', x: 308, y: 262, s: '$T$', al: 'r', col: 'rose', at: 5 } ] },
        { k: 'eq', h: 'The speed of a pulse on a string', lines: [R`T\,\frac{\Delta l}{R} = \frac{\mu\,\Delta l\,v^2}{R}`, R`v = \sqrt{\frac{T}{\mu}}`, R`\frac{\partial^2y}{\partial x^2} = \frac{1}{v^2}\,\frac{\partial^2y}{\partial t^2}`], at: [0, 1, 3], box: 1, note: R`$\mu$: mass per unit length. Any shape $f(x - vt)$ travels like this, if the slopes are small.`, noteAt: 3.4,
          n: "The inward pull is T times delta l over R. Length and radius both cancel, and v is root T over mu: tension over mass per length. Stiffness over inertia, the same pattern as the spring. The lecture gets it again from Newton's law on a tiny element, which gives the wave equation." },
        { k: 'draw', h: 'A race between three ropes',
          n: "Three ropes, one flick each, at the same instant. The middle one has four times the tension, so its pulse goes twice as fast. The bottom one is four times as heavy, so it goes at half the speed. Notice what isn't in the formula: nothing about your hand. Shake faster, and the waves get shorter. They don't get there sooner.",
          items: [
            ...[[190, 95, 'gold', 3, '$T$, $\\mu$', '$v$', 0], [310, 190, 'rose', 3, '$4T$, $\\mu$', '$2v$', 1], [430, 47.5, 'blue', 7, '$T$, $4\\mu$', R`$\tfrac12v$`, 2]].flatMap(([y, V, c, w, s, r, at]) => [...rope(170, 850, 62, x => `${y}-50*${bump(x, `110+${V}*${loop(8)}`, 30)}`, { col: c, w, at: 0 }), { t: 'text', x: 150, y, s, al: 'r', col: c, at }, { t: 'text', x: 868, y, s: r, col: c, at }]),
            { t: 'text', x: 510, y: 500, s: R`$\lambda = v/f$: you choose $f$, the rope chooses $v$`, al: 'c', px: 18, col: 'ink', at: 4 } ] },
        { k: 'q', q: 'A string is shaken at a fixed frequency. Its tension is made $4$ times larger. The speed of the waves and their wavelength become', qn: "A string is shaken at a fixed frequency, and its tension is made four times larger. What happens to the speed and the wavelength?",
          o: [R`$2v$ and $2\lambda$`, R`$2v$ and $\lambda$`, R`$4v$ and $4\lambda$`, R`$2v$ and $\tfrac12\lambda$`], c: 0, a: R`$2v$ and $2\lambda$`,
          w: [R`$v \propto \sqrt T$, so $\sqrt4 = 2$`, R`$f$ is fixed by the hand, so $\lambda = v/f$ doubles too`, R`$4v$ forgets the root; $\lambda$ alone unchanged would need a higher $f$`],
          an: "Both double. Speed goes as the root of the tension, and root four is two. The hand fixes the frequency, so the wavelength has to double as well." },
      ] },

      { t: 'Energy on the move', sub: 'Spreading out, thinning out', s: [
        { k: 'draw', h: 'Twice as far, a quarter as bright',
          n: "Waves carry energy. A source sends out power P, evenly in all directions. At a distance r, some of it goes through this square. Go twice as far, and the same rays cover four squares. So each one gets a quarter. Intensity, the power per square metre, falls as one over r squared. But intensity goes as amplitude squared, so the amplitude only halves.",
          items: [
            { t: 'circle', x: 150, y: 310, r: 12, col: 'gold', fill: 'gold', at: 1 }, { t: 'text', x: 150, y: 350, s: 'power $P$', al: 'c', px: 18, col: 'gold', at: 1 },
            ...arcs(150, 310, 60, 11, 10.5, 10.5, 'gold', .8, { at: 1 }),
            ...[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => ({ t: 'line', x1: 150, y1: 310, x2: 750 + a * 44, y2: 310 + b * 110 - a * 30.8, col: 'dim', w: 1.4, at: 2 })),
            { t: 'path', pts: pane(450, 310, 110), close: true, col: 'blue', fill: 'rgba(140,200,255,.25)', w: 3, at: 2 },
            { t: 'path', pts: pane(750, 310, 220), close: true, col: 'rose', fill: 'rgba(246,165,138,.2)', w: 3, at: 3 }, { t: 'line', x1: 706, y1: 340.8, x2: 794, y2: 279.2, col: 'rose', w: 2, at: 3 }, { t: 'line', x1: 750, y1: 200, x2: 750, y2: 420, col: 'rose', w: 2, at: 3 },
            { t: 'text', x: 450, y: 410, s: '$r$', al: 'c', col: 'blue', at: 2 }, { t: 'text', x: 750, y: 462, s: '$2r$', al: 'c', col: 'rose', at: 3 },
            { t: 'text', x: 450, y: 215, s: '$I$, $A$', al: 'c', col: 'blue', at: 4 }, { t: 'text', x: 750, y: 145, s: R`$\tfrac14I$, $\tfrac12A$`, al: 'c', col: 'rose', at: 6 },
            { t: 'text', x: 240, y: 480, s: R`$I = \dfrac{P}{4\pi r^2} \propto A^2f^2$`, al: 'c', px: 22, col: 'gold', at: 5 } ] },
        { k: 'q', q: 'Sound spreads evenly from a small source. At distance $r$ its amplitude is $a$. At distance $3r$ it is', qn: "Sound spreads evenly from a small source. At a distance r, its amplitude is a. What is it at three r?",
          o: ['$a/9$', '$a/3$', R`$a/\sqrt3$`, '$a$'], c: 1, a: '$a/3$',
          w: [R`$I \propto 1/r^2$: the intensity is $I/9$`, R`$I \propto A^2$, so the amplitude is $a/\sqrt9 = a/3$`, '$a/9$ is the answer for intensity', R`$a/\sqrt3$ has the intensity falling as $1/r$`],
          an: "A third. The intensity falls to a ninth, and amplitude is the square root of that. A over nine is the trap: that's what happens to the intensity." },
      ] },

      { t: 'When waves meet', sub: 'Add the displacements', s: [
        { k: 'draw', h: 'Straight through each other',
          n: "What happens when two waves meet? They add. At every point, at every moment, add the displacements. On the top rope, two humps make one of double height, and then walk on as if nothing had happened. Underneath, a hump meets a dip. For an instant the rope is perfectly flat. So where's the energy? In the motion. That flat rope is moving fast.",
          items: [
            ...rope(110, 850, 74, x => `230-55*(${bump(x, P1, 36)}+${bump(x, P2, 36)})`, { col: 'gold', at: 1 }), ...rope(110, 850, 74, x => `410-60*(${bump(x, P1, 36)}-${bump(x, P2, 36)})`, { col: 'blue', at: 1 }),
            { t: 'text', x: 110, y: 275, s: 'hump meets hump', px: 18, col: 'gold', at: 3 }, { t: 'text', x: 110, y: 500, s: 'hump meets dip', px: 18, col: 'blue', at: 4 },
            { t: 'text', x: 850, y: 275, s: '$y = y_1 + y_2$', al: 'r', col: 'ink', at: 2 }, { t: 'text', x: 850, y: 500, s: 'flat, but not still', al: 'r', px: 18, col: 'rose', at: 7 } ] },
        { k: 'draw', h: 'Two sources in step',
          n: "Now two loudspeakers, driven in step. Anywhere on the middle line, both waves have come equally far. Crest meets crest: loud. Move up, until one path is half a wavelength longer. Now crest meets trough: quiet. Up again, to a whole wavelength: loud once more. So it all hangs on one number, the path difference.",
          items: [
            ...arcs(150, 210, 60, 6, 17, 42, 'blue', .7, { at: 0 }), ...arcs(150, 390, 60, 6, 42, 17, 'gold', .7, { at: 0 }),
            { t: 'circle', x: 150, y: 210, r: 11, col: 'blue', fill: 'blue', at: 0 }, { t: 'circle', x: 150, y: 390, r: 11, col: 'gold', fill: 'gold', at: 0 },
            { t: 'line', x1: 150, y1: 300, x2: 680, y2: 300, col: 'dim', dash: [5, 7], w: 1.5, at: 1 },
            { t: 'line', x1: 150, y1: 210, x2: 680, y2: 300, col: 'blue', w: 2, at: 1, until: 3 }, { t: 'line', x1: 150, y1: 390, x2: 680, y2: 300, col: 'gold', w: 2, at: 1, until: 3 }, { t: 'circle', x: 680, y: 300, r: 8, col: 'lime', fill: 'lime', at: 1 }, { t: 'text', x: 700, y: 300, s: R`$\Delta = 0$: loud`, px: 18, col: 'lime', at: 2 },
            { t: 'line', x1: 150, y1: 210, x2: 680, y2: 209.2, col: 'blue', w: 2, at: 3, until: 5 }, { t: 'line', x1: 150, y1: 390, x2: 680, y2: 209.2, col: 'gold', w: 2, at: 3, until: 5 }, { t: 'circle', x: 680, y: 209.2, r: 8, col: 'rose', fill: 'rose', at: 3 }, { t: 'text', x: 700, y: 209, s: R`$\Delta = \tfrac12\lambda$: quiet`, px: 18, col: 'rose', at: 4 },
            { t: 'line', x1: 150, y1: 210, x2: 680, y2: 110.2, col: 'blue', w: 2, at: 5 }, { t: 'line', x1: 150, y1: 390, x2: 680, y2: 110.2, col: 'gold', w: 2, at: 5 }, { t: 'circle', x: 680, y: 110.2, r: 8, col: 'lime', fill: 'lime', at: 5 }, { t: 'text', x: 700, y: 118, s: R`$\Delta = \lambda$: loud`, px: 18, col: 'lime', at: 5 },
            { t: 'text', x: 580, y: 425, s: R`loud: $\Delta = n\lambda$`, px: 20, col: 'lime', at: 6 }, { t: 'text', x: 580, y: 465, s: R`quiet: $\Delta = (n + \tfrac12)\lambda$`, px: 20, col: 'rose', at: 6 } ] },
        { k: 'calc', h: 'The quiet spot', q: R`Two loudspeakers $1.6\,\text{m}$ apart are driven in phase. You stand $3.0\,\text{m}$ straight in front of one of them. The pitch rises slowly from $100\,\text{Hz}$. At which frequency do you first hear it go quiet, and at which is it first loud again? Sound: $340\,\text{m s}^{-1}$.`,
          qn: "Two loudspeakers, one point six metres apart, are driven in phase. You stand three metres straight in front of one of them, and the pitch rises slowly from a hundred hertz. At what frequency does it first go quiet, and when is it loud again? Sound travels at three hundred and forty metres per second.",
          fig: [
            { t: 'rect', x: 590, y: 150, w: 34, h: 50, col: 'blue' }, { t: 'rect', x: 590, y: 320, w: 34, h: 50, col: 'gold' }, { t: 'circle', x: 900, y: 345, r: 9, col: 'lime', fill: 'lime' }, { t: 'text', x: 900, y: 375, s: 'you', al: 'c', px: 18, col: 'lime' },
            { t: 'line', x1: 626, y1: 345, x2: 890, y2: 345, col: 'gold', w: 2.4 }, { t: 'line', x1: 626, y1: 178, x2: 892, y2: 340, col: 'blue', w: 2.4 },
            { t: 'brace', x1: 572, y1: 175, x2: 572, y2: 345 }, { t: 'text', x: 612, y: 260, s: R`$1.6$`, al: 'c', px: 18, col: 'dim' }, { t: 'text', x: 750, y: 370, s: R`$3.0$`, al: 'c', px: 18, col: 'gold' }, { t: 'text', x: 785, y: 240, s: R`$3.4$`, al: 'c', px: 18, col: 'blue', step: 0 } ],
          steps: [
            { s: R`$\sqrt{3.0^2 + 1.6^2} = 3.4\,\text{m}$, so $\Delta = 0.40\,\text{m}$`, why: 'the path difference never changes; the wavelength does', n: "Pythagoras: the longer path is three point four metres, so the path difference is zero point four. That's fixed. The wavelength changes." },
            { s: R`Quiet: $\Delta = \tfrac12\lambda \Rightarrow \lambda = 0.80\,\text{m}$`, why: 'the first time: n = 0', n: "As the pitch rises, the wavelength shrinks. It first goes quiet when zero point four metres is half of it. So lambda is zero point eight." },
            { s: R`$f = \dfrac v\lambda = \dfrac{340}{0.80} = 425\,\text{Hz}$`, why: 'v is fixed by the air', n: "And the frequency is three forty over zero point eight: four hundred and twenty five hertz." },
            { s: R`Loud: $\Delta = \lambda = 0.40\,\text{m} \Rightarrow f = 850\,\text{Hz}$`, why: 'then quiet again at 1275 Hz', n: "Loud again when zero point four is a whole wavelength: eight hundred and fifty hertz. It never goes quite silent, since the nearer speaker is a little louder." } ] },
        { k: 'tip', h: 'The words that score', p: '"The path difference is an odd number of half wavelengths, so the waves arrive in antiphase and interfere destructively." Path difference, then phase, then result. "They cancel out" on its own is not enough.',
          n: "Path difference, then phase, then result. An odd number of half wavelengths, so they arrive in antiphase, so they interfere destructively. They cancel out, on its own, isn't enough." },
        { k: 'q', q: R`Two waves of equal amplitude $A$ arrive at a point with a phase difference of $120^\circ$. The amplitude there is`, qn: "Two waves of equal amplitude A arrive at a point with a phase difference of a hundred and twenty degrees. What is the amplitude there?",
          o: ['$0$', R`$\tfrac12A$`, '$A$', R`$\sqrt3\,A$`], c: 2, a: '$A$',
          w: [R`Add the two sines: $2A\left|\cos\tfrac12\phi\right|$`, R`$2A\cos60^\circ = A$`, '$0$ needs $180^\\circ$', R`$\sqrt3\,A$ uses sine for cosine; it is the answer for $60^\circ$`],
          an: "A. Two equal sines add up to two A cos half phi, and cos sixty is a half. Zero needs a hundred and eighty degrees. Root three A belongs to sixty degrees." },
      ] },

      { t: 'Waves that stand still', sub: 'A wave and its own reflection', s: [
        { k: 'draw', h: 'What happens at a join',
          n: "Send a pulse down a light string tied to a heavier one. Part goes through, slower. Part comes back, and it comes back upside down. The heavier the second string, the more comes back. Tie the end to a wall, and all of it does, still inverted. Leave the end free, and it comes back the right way up.",
          items: [
            ...rope(90, 480, 52, junc, { col: 'gold', w: 3, at: 0 }), ...rope(480, 880, 60, junc, { col: 'blue', w: 7, at: 0 }), ball(480, junc(480), 6, 'ink', { at: 0 }),
            { t: 'text', x: 285, y: 170, s: R`light: $\mu$`, al: 'c', px: 18, col: 'gold', at: 0 }, { t: 'text', x: 680, y: 170, s: R`heavy: $4\mu$`, al: 'c', px: 18, col: 'blue', at: 0 },
            { t: 'text', x: 680, y: 380, s: R`through: $+\tfrac23$`, al: 'c', px: 20, col: 'blue', at: 1 }, { t: 'text', x: 285, y: 380, s: R`back: $-\tfrac13$`, al: 'c', px: 20, col: 'gold', at: 2 },
            { t: 'text', x: 480, y: 460, s: 'wall: all back, inverted   ·   free end: all back, upright', al: 'c', px: 18, at: 4 } ] },
        { k: 'draw', h: 'Add the reflection',
          n: "Now keep shaking a string whose far end is fixed. In blue, the wave going in. In rose, its reflection coming back, inverted. In gold, what you actually see: the sum. It doesn't travel at all. Some points never move: the nodes, half a wavelength apart. Halfway between them are the antinodes, where the swing is twice A. This is a stationary wave.",
          items: [
            ...rope(100, 860, 76, x => `158-28*(${inn(x)})`, { col: 'blue', w: 2.6, at: 0 }), ...rope(100, 860, 76, x => `248-28*(${back(x)})`, { col: 'rose', w: 2.6, at: 0 }), ...rope(100, 860, 76, x => `390-42*(${sum(x)})`, { col: 'gold', w: 4, at: 0 }),
            { t: 'line', x1: 862, y1: 120, x2: 862, y2: 485, col: 'dim', w: 6, at: 0 },
            { t: 'arrow', x1: 30, y1: 158, x2: 85, y2: 158, col: 'blue', at: 1 }, { t: 'arrow', x1: 85, y1: 248, x2: 30, y2: 248, col: 'rose', at: 2 }, { t: 'text', x: 58, y: 390, s: 'sum', al: 'c', px: 18, col: 'gold', at: 3 },
            ...range(7, i => ({ t: 'circle', x: f1(100 + 126.667 * i), y: 390, r: 6, col: 'lime', fill: 'lime', at: 5 })), { t: 'brace', x1: 353.3, y1: 500, x2: 480, y2: 500, col: 'lime', at: 5 }, { t: 'text', x: 340, y: 500, s: R`nodes $\tfrac12\lambda$ apart`, al: 'r', px: 18, col: 'lime', at: 5 }, { t: 'text', x: 543, y: 500, s: 'antinode: $2A$', px: 18, col: 'gold', at: 6 } ] },
        { k: 'eq', h: 'Time and place come apart', lines: [R`y = A\sin(kx - \omega t) + A\sin(kx + \omega t)`, R`y = 2A\sin kx\,\cos\omega t`, R`\text{nodes: } x = 0,\ \tfrac\lambda2,\ \lambda,\dots \qquad \text{antinodes: } x = \tfrac\lambda4,\ \tfrac{3\lambda}4,\dots`], at: [0, 1, 3], box: 1, note: 'Progressive: same amplitude, phase changes along it, energy travels. Stationary: amplitude changes, phase the same within a loop, energy trapped.', noteAt: 3.5,
          n: "Add the two with the sum of two sines. Out comes two A sine k x, times cos omega t. The place and the time are in separate factors. So every point in a loop moves in step, just by different amounts, and the next loop does the opposite." },
        { k: 'tip', warn: true, h: 'The distance between nodes', wrong: 'Neighbouring nodes are one wavelength apart.', strikeAt: 1, p: R`They are $\tfrac12\lambda$ apart. One loop is half a wavelength, and a node to the next antinode is $\tfrac14\lambda$. Measure across two loops to get $\lambda$.`,
          n: "You measure twenty centimetres between nodes, and write lambda is twenty. Wrong, and very common. One loop is only half a wave. Lambda is forty." },
        { k: 'q', q: 'Two points lie in the same loop of a stationary wave, at different distances from the node. They oscillate with', qn: "Two points lie in the same loop of a stationary wave, at different distances from the node. Compare their motion.",
          o: ['the same phase and the same amplitude', 'the same phase and different amplitudes', 'different phases and the same amplitude', 'different phases and different amplitudes'], c: 1, a: 'The same phase, different amplitudes',
          w: [R`$y = (2A\sin kx)\cos\omega t$: everyone in the loop shares $\cos\omega t$`, R`The amplitude $2A\sin kx$ depends on $x$`, 'C describes a progressive wave'],
          an: "The same phase, and different amplitudes. They all share cos omega t, so they reach the top together. How high the top is depends on where you are. C describes a progressive wave." },
      ] },

      { t: 'Olympiad corner and exam practice', sub: 'A hanging rope, and the Pacific', s: [
        { k: 'calc', h: 'A pulse on a hanging rope', q: R`A uniform rope $5.0\,\text{m}$ long hangs from a ceiling. You flick the top. How long does the pulse take to reach the bottom, and how long does it spend in the lower half? Take $g = 9.81\,\text{m s}^{-2}$.`,
          qn: "A uniform rope, five metres long, hangs from a ceiling. You flick the top. How long does the pulse take to reach the bottom, and how much of that does it spend in the lower half?",
          fig: [
            { t: 'line', x1: 660, y1: 118, x2: 860, y2: 118, col: 'dim', w: 6 }, ...chain(range(61, i => { const y = 120 + 6 * i; return [`760+46*${bump(y, HR, 15)}`, y]; }), { col: 'gold', w: 4, at: 0 }),
            { t: 'brace', x1: 700, y1: 300, x2: 700, y2: 480, col: 'violet', step: 0 }, { t: 'text', x: 685, y: 390, s: '$y$', al: 'r', col: 'violet', step: 0 }, { t: 'line', x1: 712, y1: 300, x2: 750, y2: 300, col: 'violet', w: 2, step: 0 }, { t: 'text', x: 830, y: 390, s: R`weight $\mu gy$`, px: 18, col: 'rose', step: 0 } ],
          steps: [
            { s: R`At height $y$ above the bottom: $T = \mu gy$`, why: 'the rope there holds up only what hangs below it', n: "The tension isn't the same all the way along. At height y, the rope holds up only the piece below it, so T is mu g y." },
            { s: R`$v = \sqrt{\dfrac T\mu} = \sqrt{gy}$`, why: 'the mass per length cancels', n: "So v is root g y. Mu cancels. Dental floss or ship's cable, it's all the same. Fast at the top, and slow near the bottom." },
            { s: R`$t = \displaystyle\int_0^L\!\dfrac{dy}{\sqrt{gy}} = 2\sqrt{\dfrac Lg} = 1.43\,\text{s}$`, why: 'a changing speed: add up dy over v', n: "The speed changes, so add up the little times, d y over v. That gives two root L over g: one point four three seconds." },
            { s: R`Lower half: $2\sqrt{\dfrac{2.5}{9.81}} = 1.01\,\text{s}$`, why: 'half the length, but 71% of the time', n: "The lower half is the same formula with half the length: one point zero one seconds. Half the rope, seventy one percent of the time." } ] },
        { k: 'draw', h: 'Back to the Pacific',
          n: "Now our wave from Chile. In water of depth d, a wave as long as a tsunami travels at root g d. The same shape of answer. The Pacific is about four kilometres deep, so that's two hundred metres per second: an airliner. Ten thousand kilometres takes fourteen hours. Near the shore, the water gets shallow, and the wave slows down. Its energy is squeezed into less water, so it grows.",
          items: [
            { t: 'path', pts: [[900, 470], [490, 465], [340, 430], [200, 340], [100, 262], [45, 205]], col: 'dim', w: 4, at: 1 }, { t: 'line', x1: 80, y1: 230, x2: 900, y2: 230, col: 'blue', w: 3, at: 0, until: 1 },
            ...rope(72, 900, 84, shY, { col: 'blue', w: 3.4, at: 1 }),
            { t: 'brace', x1: 850, y1: 240, x2: 850, y2: 462, at: 1 }, { t: 'text', x: 866, y: 350, s: '$d$', at: 1 }, { t: 'text', x: 420, y: 282, s: R`$v = \sqrt{gd}$`, px: 24, col: 'gold', at: 1.5 },
            { t: 'text', x: 420, y: 342, s: R`$\sqrt{9.81 \times 4000} \approx 200\,\text{m s}^{-1}$`, px: 18, col: 'gold', at: 3 }, { t: 'text', x: 420, y: 408, s: R`$\dfrac{1.0\times10^7\,\text{m}}{200\,\text{m s}^{-1}} = 5.0\times10^4\,\text{s} \approx 14\,\text{h}$`, px: 18, col: 'lime', at: 4 },
            { t: 'text', x: 80, y: 130, s: 'shallow: slower, steeper, taller', al: 'l', px: 18, col: 'rose', at: 5 } ] },
        { k: 'tip', oly: true, h: 'Every end is a join', p: R`With $Z = \sqrt{T\mu}$, the reflected fraction is $r = \dfrac{Z_1 - Z_2}{Z_1 + Z_2}$. Wall: $Z_2 \to \infty$, $r = -1$. Free end: $Z_2 = 0$, $r = +1$. Equal $Z$: no reflection at all.`,
          n: "One formula covers every end. Call root T mu the impedance. The reflected fraction is the difference of the two over their sum. A wall is infinite: minus one. A free end is zero: plus one. And if the two match, nothing comes back." },
        { k: 'xq', ctx: R`A wire $0.80\,\text{m}$ long, fixed at both ends, has mass per unit length $2.0\times10^{-3}\,\text{kg m}^{-1}$ and tension $80\,\text{N}$. It vibrates as a stationary wave with four loops. Each antinode has amplitude $3.0\,\text{mm}$.`,
          ctxn: "A wire, eighty centimetres long and fixed at both ends, has a mass of two grams per metre and a tension of eighty newtons. It vibrates in four loops, and each antinode has an amplitude of three millimetres.",
          parts: [
            { q: 'Explain how the stationary wave is formed.', m: 3,
              a: ['B1 Waves travel along the wire and are reflected at the fixed ends', 'B1 Two waves of the same frequency, speed and amplitude travel in opposite directions', 'B1 They superpose: nodes where they always cancel, antinodes where they reinforce'],
              an: "One mark for reflection at the ends. One for two waves of the same frequency and amplitude in opposite directions. And one for superposition, with nodes where they always cancel." },
            { q: 'Find the wave speed and the frequency.', m: 3,
              a: [R`M1 $v = \sqrt{\dfrac T\mu} = \sqrt{\dfrac{80}{2.0\times10^{-3}}} = 200\,\text{m s}^{-1}$`, R`M1 Four loops: $4\times\tfrac12\lambda = 0.80\,\text{m}$, so $\lambda = 0.40\,\text{m}$`, R`A1 $f = \dfrac v\lambda = 500\,\text{Hz}$`],
              an: "Root T over mu gives two hundred metres per second. Four loops is two wavelengths, so lambda is forty centimetres. And the frequency is five hundred hertz." },
            { q: R`Find the amplitude $5.0\,\text{cm}$ from a node, and the greatest speed of an antinode.`, qn: "Find the amplitude five centimetres from a node, and the greatest speed of an antinode.", m: 3,
              a: [R`M1 Amplitude $= 3.0\sin\dfrac{2\pi(0.050)}{0.40} = 3.0\sin45^\circ$`, R`A1 $= 2.1\,\text{mm}$`, R`A1 $\omega A = 2\pi(500)(3.0\times10^{-3}) = 9.4\,\text{m s}^{-1}$`],
              w: R`Not $200\,\text{m s}^{-1}$: that is the speed of the travelling waves.`, an: "Five centimetres is an eighth of a wavelength, forty five degrees, so the amplitude is two point one millimetres. The antinode's greatest speed is omega A, nine point four metres per second. Not two hundred: that's the wave." } ] },
        { k: 'sum', p: [R`$y = A\sin(\omega t - kx)$, $v = \omega/k = f\lambda$; the medium moves at most at $\omega A$`, R`String: $v = \sqrt{T/\mu}$. The medium sets $v$, the source sets $f$`, R`$I = P/4\pi r^2$ and $I \propto A^2$`, R`Path difference $n\lambda$: loud. $(n+\tfrac12)\lambda$: quiet`, R`Stationary: $2A\sin kx\cos\omega t$, nodes $\tfrac12\lambda$ apart`],
          n: "So: a wave is one motion, copied later and later along the line. The medium sets the speed, and the source sets the frequency. Energy thins out as one over r squared. Waves simply add, which gives you loud and quiet places, and waves that stand still. And nobody had to carry any water from Chile." },
      ] },
    ],
  });
})();
