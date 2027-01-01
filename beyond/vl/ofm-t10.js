// OFM Physics, topic 10 — Kinetic theory of gases: one long lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: molecules gold, speed and temperature gold, pressure and force rose, volume and walls blue, energy violet, fractions of molecules lime.
(function () {
  const ramp = (a, b, t) => `((abs(${t || 't'}-${a})-abs(${t || 't'}-${b})+${b - a})/${2 * (b - a)})`;
  const ease = (a, b) => { const r = ramp(a, b); return `(${r}^2*(3-2*${r}))`; };
  const bar = o => Object.assign({ t: 'arrow', hs: 0.01 }, o);
  // back and forth between 0 and 1 (a molecule between two walls W px apart at v px/s)
  const tri = (v, W, p) => { const u = `((${v}*t)/(${W})+${p})`; return `abs(${u}-2*floor(${u}/2+0.5))`; };
  const axes = (x, y, x2, y2, xs, ys, at) => [{ t: 'arrow', x1: x, y1: y, x2, y2: y, col: 'axis', w: 2, hs: 10, at }, { t: 'arrow', x1: x, y1: y, x2: x, y2, col: 'axis', w: 2, hs: 10, at }, { t: 'text', x: x2, y: y + 27, s: xs, col: 'dim', px: 18, al: 'r', at }, { t: 'text', x: x + 13, y: y2 + 6, s: ys, col: 'dim', px: 18, at }];
  // a repeatable scatter of numbers 0 … 1
  const rnd = (i, k) => { const r = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return r - Math.floor(r); };
  // molecules bouncing in a box
  const gas = (n, x, y, W, H, v, r, o) => Array.from({ length: n }, (_, i) => { const a = .35 + 2.45 * rnd(i, 1), vx = +(v * Math.cos(a / 2.8 * Math.PI / 2)).toFixed(1), vy = +(v * Math.sin(a / 2.8 * Math.PI / 2)).toFixed(1); return Object.assign({ t: 'mover', r, x: `${x + r}+(${W}-${2 * r})*${tri(vx, `(${W}-${2 * r})`, (rnd(i, 2) * 2).toFixed(3))}`, y: `${y + r}+${H - 2 * r}*${tri(vy, H - 2 * r, (rnd(i, 3) * 2).toFixed(3))}` }, o); });
  // Maxwell's curve: s = speed ÷ most probable speed, peak height 1
  const mx = (x0, y0, sx, sy, a, b) => Array.from({ length: 81 }, (_, i) => { const s = a + (b - a) * i / 80; return [x0 + sx * s, y0 - sy * s * s * Math.exp(1 - s * s)]; });
  const TT = `(1+2*${ease(2, 10)})`, mxT = s => `470-300*(${(s * s).toFixed(4)}*${TT}^(-1.5)*exp(1-${(s * s).toFixed(4)}/${TT}))`;
  // a random walk: 420 hops of the same length, scaled to the board
  const walk = (() => { let x = 0, y = 0; const P = [[0, 0]]; for (let i = 0; i < 420; i++) { const a = 2 * Math.PI * rnd(i, 17); x += Math.cos(a) * 13; y += Math.sin(a) * 13; P.push([x, y]); } const X = P.map(p => p[0]), Y = P.map(p => p[1]), x0 = Math.min(...X), y0 = Math.min(...Y), z = Math.min(470 / (Math.max(...X) - x0), 360 / (Math.max(...Y) - y0)); return P.map(p => [80 + (p[0] - x0) * z, 130 + (p[1] - y0) * z]); })();
  const W0 = walk[0], W1 = walk[walk.length - 1];
  // the air, thinning with height (H = 8.47 km; 30 km over 360 px)
  const air = (() => { const P = []; for (let i = 0; i < 260; i++) { const h = -8.47 * Math.log(1 - rnd(i, 11) * (1 - Math.exp(-30 / 8.47))); P.push([150 + 200 * rnd(i, 13), 486 - 12 * h]); } return P; })();
  const HH = '(10-9*cos(0.45*t))';   // a slice of air going up and down, in km

  BVL.add('ofm-t10', {
    title: 'Kinetic theory of gases',
    intro: 'From one molecule bouncing in a box to the pressure of a gas, what temperature really measures, why speeds are spread out, how much energy a gas holds, and why a smell takes so long to cross a room.',
    chapters: [
      { t: 'Fast molecules, slow smell', sub: 'Something is in the way', s: [
        { k: 'draw', h: 'Who opened the perfume?',
          n: "Someone opens a bottle of perfume five metres away. Nitrogen molecules in that room are doing about five hundred metres a second, faster than sound. At that speed you cross the room in a hundredth of a second. Yet the smell takes a minute or more to get to you. So what are the molecules doing all that time?",
          items: [
            { t: 'line', x1: 90, y1: 450, x2: 880, y2: 450, col: 'dim', w: 3, at: 0 },
            { t: 'art', x: 170, y: 380, s: 1, paths: [{ d: 'M-26 70V20C-26 8 -12 6 -10 -4V-18H10V-4C12 6 26 8 26 20V70Z', fill: 'rgba(201,180,255,.35)', col: 'violet', w: 3 }, { d: 'M-15 -34H15V-20H-15Z', fill: '#e8bd62', col: 'gold' }], at: 0 },
            { t: 'person', x: 800, y: 388, s: 1, col: 'blue', face: 'flat', at: 0 },
            { t: 'brace', x1: 200, y1: 480, x2: 765, y2: 480, at: 0.5 }, { t: 'text', x: 480, y: 503, s: '$5\\,\\text{m}$', al: 'c', col: 'dim', at: 0.5 },
            { t: 'line', x1: 200, y1: 180, x2: 760, y2: 180, col: 'dim', dash: [5, 7], w: 1.6, at: 1 },
            { t: 'mover', x: '200+560*(t/0.9-floor(t/0.9))', y: 180, r: 9, trail: .12, at: 1 },
            { t: 'text', x: 480, y: 150, s: 'nitrogen: about $500\\,\\text{m s}^{-1}$', col: 'gold', al: 'c', px: 22, at: 1 }, { t: 'text', x: 480, y: 212, s: 'about $0.01\\,\\text{s}$ to cross', col: 'gold2', al: 'c', at: 2 },
            ...Array.from({ length: 26 }, (_, i) => ({ t: 'mover', r: 4 + 3 * rnd(i, 5), col: 'violet', x: `200+${(50 + 260 * rnd(i, 1)).toFixed(0)}*(1-exp(-0.12*t))+14*sin(${(1 + rnd(i, 2)).toFixed(2)}*t+${i})`, y: `350+${(150 * (rnd(i, 3) - .5)).toFixed(0)}*(1-exp(-0.2*t))+10*cos(${(1 + rnd(i, 4)).toFixed(2)}*t+${i})`, at: 0.4 })),
            { t: 'text', x: 700, y: 290, s: 'the smell: a minute or more', col: 'violet', al: 'c', px: 22, at: 3 } ] },
        { k: 'pts', h: 'By the end you can',
          p: ['Use $pV = nRT = NkT$', 'Get the pressure of a gas from one bouncing molecule', 'Say what temperature measures', 'Sketch the spread of speeds, hot and cold', 'Find the energy in a gas, and how far a molecule flies'],
          n: "We'll get there by following a single molecule. It gives us pressure, then temperature, then the energy in a gas, and at the end, the answer to that." } ] },

      { t: 'The ideal gas equation', sub: 'What a gauge and a thermometer see', s: [
        { k: 'draw', h: 'Squash it, then heat it',
          n: "First, what you can measure. Take gas in a cylinder and squash it to half its volume, keeping the temperature the same. The pressure doubles. The molecules haven't sped up. They just reach the piston twice as often. Now hold the piston still, and heat the gas instead. They fly faster, and the pressure climbs in step with the absolute temperature.",
          items: [
            { t: 'path', pts: [[640, 180], [120, 180], [120, 440], [640, 440]], col: 'blue', w: 4, at: 0 },
            ...gas(16, 122, 182, `(480-240*${ease(1.2, 3.4)})`, 256, 150, 7, { at: 1, until: 5 }), ...gas(16, 122, 182, '480', 256, 150, 7, { at: 0, until: 1 }), ...gas(16, 122, 182, '240', 256, 290, 7, { at: 5, col: 'rose' }),
            { t: 'art', x: 602, y: 310, paths: [{ d: 'M0 -127H18V127H0Z', fill: '#3d5d78', col: 'blue' }, { d: 'M18 -10H150V10H18Z', fill: '#2b4458', col: 'blue', w: 1.6 }], at: 0, until: 1 },
            { t: 'art', x: `602-240*${ease(1.2, 3.4)}`, y: 310, paths: [{ d: 'M0 -127H18V127H0Z', fill: '#3d5d78', col: 'blue' }, { d: 'M18 -10H150V10H18Z', fill: '#2b4458', col: 'blue', w: 1.6 }], at: 1 },
            { t: 'meter', x: 840, y: 250, r: 66, f: '-0.55', at: 0, until: 1 }, { t: 'meter', x: 840, y: 250, r: 66, f: `-0.55+0.5*${ease(1.2, 3.4)}`, at: 1, until: 5 }, { t: 'meter', x: 840, y: 250, r: 66, f: '-0.05+0.5*(1-exp(-t))', at: 5 },
            { t: 'text', x: 840, y: 282, s: 'pressure', col: 'rose', al: 'c', px: 19, at: 0 },
            { t: 'text', x: 840, y: 340, s: '$p \\propto \\dfrac1V$', col: 'blue', al: 'c', px: 24, at: 2 }, { t: 'text', x: 840, y: 420, s: '$p \\propto T$', col: 'rose', al: 'c', px: 24, at: 6 },
            { t: 'art', x: 240, y: 496, s: `1+0.06*sin(9*t)`, paths: [{ d: 'M-22 0C-30 -18 -8 -26 -6 -46C10 -34 6 -24 12 -18C16 -22 16 -28 14 -32C28 -20 28 -6 20 0Z', fill: '#f0a04a', col: 'gold' }], at: 5 } ] },
        { k: 'def', term: 'Ideal gas', text: 'A gas that obeys $pV = nRT = NkT$ at all pressures and temperatures. $n$: moles; $N$: molecules; $T$: in kelvin. $R = 8.31\\,\\text{J mol}^{-1}\\,\\text{K}^{-1}$, and $k = R/N_A = 1.38\\times10^{-23}\\,\\text{J K}^{-1}$.',
          n: "Put those together: p V equals n R T. Count molecules instead of moles, and it's N k T. R is the constant for a mole, little k for a single molecule. A gas that obeys this exactly is called ideal. Real ones come close when they're thin and warm." },
        { k: 'q', q: 'A sealed steel can of air is heated from $27^\\circ\\text{C}$ to $327^\\circ\\text{C}$. Its pressure is multiplied by',
          qn: 'A sealed can of air is heated from twenty seven to three hundred and twenty seven degrees Celsius. What is its pressure multiplied by?',
          o: ['$12$', '$2$', '$\\sqrt2$', '$1$'], c: 1, a: '$2$',
          w: ['$V$ and $n$ are fixed, so $p \\propto T$, in kelvin', '$\\dfrac{327 + 273}{27 + 273} = \\dfrac{600}{300} = 2$', '$12$ is $327 \\div 27$: Celsius. $\\sqrt2$ is what happens to the speeds'],
          an: "It doubles. In kelvin that's three hundred to six hundred. Twelve comes from dividing the Celsius numbers. Root two is what happens to the speeds, and we'll see why soon." },
        { k: 'calc', h: 'The bottle left open', q: 'An open $1.5\\,\\text{L}$ bottle of air at $27^\\circ\\text{C}$ and $1.01\\times10^{5}\\,\\text{Pa}$ is warmed to $102^\\circ\\text{C}$, then capped and cooled back to $27^\\circ\\text{C}$. What fraction of the air left, and what is the pressure now?',
          qn: 'An open bottle holds one and a half litres of air at twenty seven degrees and normal pressure. Warm it to a hundred and two degrees, put the cap on, and cool it back down. What fraction of the air left, and what is the pressure now?',
          fig: [ { t: 'art', x: 760, y: 190, paths: [{ d: 'M-26 -50V0C-26 30 -80 40 -80 90V240C-80 256 -70 262 -56 262H56C70 262 80 256 80 240V90C80 40 26 30 26 0V-50', col: 'blue', w: 4, fill: 'rgba(140,200,255,.08)' }] },
            ...gas(13, 688, 272, '144', 176, 70, 6, {}), { t: 'art', x: 760, y: 190, paths: [{ d: 'M-32 -66H32V-44H-32Z', fill: '#a8503c', col: 'rose' }], step: 2 } ],
          steps: [
            { s: 'Open: $p$, $V$ fixed, so $n = \\dfrac{pV}{RT} \\propto \\dfrac1T$', why: 'the pressure inside stays at that of the room', n: 'While it is open, the pressure stays at that of the room, and the volume is fixed. So the amount of gas goes as one over T.' },
            { s: '$\\dfrac{n_2}{n_1} = \\dfrac{300}{375} = 0.80$: one fifth has left', why: 'kelvin', n: 'Three hundred over three seventy five is zero point eight. A fifth of the air has gone out of the neck.' },
            { s: 'Capped: $n$, $V$ fixed, so $p \\propto T$', why: 'now a different pair is fixed', n: 'With the cap on, the amount is fixed instead, so pressure follows temperature.' },
            { s: '$p = 1.01\\times10^{5}\\times\\dfrac{300}{375} = 8.1\\times10^{4}\\,\\text{Pa}$', why: 'a fifth below the air outside', n: 'That gives eighty one thousand pascals, a fifth below the air outside. That is why the bottle crumples.' } ] } ] },

      { t: 'Where pressure comes from', sub: 'One molecule, then all of them', s: [
        { k: 'draw', h: 'One molecule in a box',
          n: "Now go inside. One molecule, mass m, in a cubic box of side L. Call its speed along the box u. It hits the right wall and bounces back, so its momentum changes by two m u. That's the kick the wall gets. Then it has to go there and back, two L, before it can kick again. Kick over time gives the average force: m u squared over L.",
          items: [
            { t: 'rect', x: 120, y: 140, w: 340, h: 340, col: 'blue', lw: 3.4, at: 0 }, { t: 'text', x: 290, y: 502, s: '$L$', col: 'blue', al: 'c', at: 1 }, { t: 'arrow', x1: 230, y1: 118, x2: 340, y2: 118, col: 'gold', w: 3.4, at: 2 }, { t: 'text', x: 352, y: 118, s: '$u$', col: 'gold', px: 24, at: 2 },
            { t: 'mover', x: `132+316*${tri(170, 316, 0)}`, y: `152+316*${tri(64, 316, .35)}`, r: 12, trail: .5, at: 1 },
            { t: 'line', x1: 460, y1: 140, x2: 460, y2: 480, col: 'rose', w: 7, at: 3 },
            { t: 'arrow', x1: 466, y1: 310, x2: `472+66*exp(-3*((170*t/316-1)/2-floor((170*t/316-1)/2))*3.72)*(1+sign(t-1.86))/2`, y2: 310, col: 'rose', w: 5, at: 1, dur: .1 },
            { t: 'text', x: 570, y: 180, s: 'kick: $\\;2mu$', col: 'rose', px: 24, at: 3 }, { t: 'text', x: 570, y: 262, s: 'one every $\\;\\dfrac{2L}{u}$', col: 'gold', px: 24, at: 5 },
            { t: 'line', x1: 570, y1: 316, x2: 880, y2: 316, col: 'dim', w: 1.6, at: 6 }, { t: 'text', x: 570, y: 384, s: '$F = \\dfrac{2mu}{2L/u} = \\dfrac{mu^2}{L}$', col: 'gold2', px: 28, at: 6 } ] },
        { k: 'draw', h: 'The one third',
          n: "That only used motion along x. We want the whole speed, c. By Pythagoras, c squared is the three parts, each squared, and added. For one molecule the parts can be anything. But a gas has no favourite direction. Average over them all and the three come out equal. So the x part is one third of c squared.",
          items: [
            { t: 'arrow', x1: 200, y1: 400, x2: 420, y2: 400, col: 'blue', w: 3, at: 0 }, { t: 'text', x: 430, y: 404, s: '$u_x$', col: 'blue', px: 22, at: 0 },
            { t: 'arrow', x1: 200, y1: 400, x2: 200, y2: 200, col: 'lime', w: 3, at: 2 }, { t: 'text', x: 188, y: 200, s: '$u_y$', col: 'lime', al: 'r', px: 22, at: 2 }, { t: 'arrow', x1: 200, y1: 400, x2: 110, y2: 480, col: 'violet', w: 3, at: 2 }, { t: 'text', x: 98, y: 470, s: '$u_z$', al: 'r', col: 'violet', px: 22, at: 2 },
            { t: 'path', pts: [[420, 400], [330, 480], [110, 480]], col: 'dim', dash: [5, 6], w: 1.5, at: 2 }, { t: 'path', pts: [[330, 480], [330, 280]], col: 'dim', dash: [5, 6], w: 1.5, at: 2 }, 
            { t: 'arrow', x1: 200, y1: 400, x2: 330, y2: 280, col: 'gold', w: 5, at: 1 }, { t: 'text', x: 338, y: 262, s: '$c$', col: 'gold', px: 26, at: 1 },
            { t: 'text', x: 290, y: 150, s: '$c^2 = u_x^2 + u_y^2 + u_z^2$', al: 'c', px: 24, at: 2 },
            { t: 'chart', x: 560, y: 190, w: 320, h: 240, vals: [7.4, 1.6, 3.9], to: [4.3, 4.3, 4.3], toAt: 5, max: 8, show: false, labels: ['along x', 'along y', 'along z'], cols: ['blue', 'lime', 'violet'], px: 18, at: 3 },
            { t: 'text', x: 720, y: 150, s: 'shares of $c^2$: one molecule', col: 'dim', al: 'c', at: 3, until: 5 }, { t: 'text', x: 720, y: 150, s: 'averaged over them all', col: 'gold2', al: 'c', at: 5.3 } ] },
        { k: 'eq', h: 'The pressure of a gas', lines: ['F = \\frac{m}{L}\\left(u_1^2 + u_2^2 + \\dots\\right) = \\frac{Nm\\langle u_x^2\\rangle}{L}', 'p = \\frac{F}{L^2} = \\frac{Nm\\langle u_x^2\\rangle}{V}', 'pV = \\tfrac13Nm\\langle c^2\\rangle, \\qquad p = \\tfrac13\\rho\\langle c^2\\rangle'], box: 2, note: '$\\langle c^2\\rangle$: the mean of the squared speeds.',
          n: "Now add up all N molecules. Divide by the area of the wall, L squared, and L cubed is the volume. Swap in the one third, and p V is a third of N m times the mean of c squared. A gauge reading on the left, molecules on the right." },
        { k: 'tip', h: 'What we quietly assumed',
          p: 'Many molecules, moving at random. Their own volume is negligible. No forces except in collisions. Collisions are perfectly elastic, and take negligible time compared with the time between them.',
          n: "Examiners like the small print, so learn it in order. Random motion gave us the third. Elastic bounces gave us the two in two m u. No forces in between, tiny molecules, and very short collisions: those gave us the clean trip there and back." },
        { k: 'q', q: 'In a sealed box, each molecule is swapped for two molecules of half the mass. Their rms speed is unchanged. The pressure',
          qn: 'In a sealed box, every molecule is swapped for two molecules of half the mass, at the same root mean square speed. What happens to the pressure?',
          o: ['doubles', 'halves', 'is unchanged', 'quadruples'], c: 2, a: 'It is unchanged',
          w: ['$p = \\dfrac{Nm\\langle c^2\\rangle}{3V}$, and $Nm$ is the total mass', 'Twice as many hits, each half as hard', '"Doubles" counts the hits and forgets the mass'],
          an: "Unchanged. Twice as many kicks, each half as hard. Only the total mass counts, N times m. If you said it doubles, you counted the kicks and forgot they got weaker." } ] },

      { t: 'What temperature is', sub: 'Three halves k T', s: [
        { k: 'eq', h: 'Two equations, one gas', lines: ['\\tfrac13Nm\\langle c^2\\rangle = pV = NkT', '\\tfrac12m\\langle c^2\\rangle = \\tfrac32kT', 'c_{\\text{rms}} = \\sqrt{\\langle c^2\\rangle} = \\sqrt{\\frac{3kT}{m}} = \\sqrt{\\frac{3RT}{M}}'], box: 1, note: 'rms: square every speed, take the mean, then the root.',
          n: "We have two expressions for p V, so set them equal. N cancels. Tidy up, and the mean kinetic energy of a molecule is three halves k T. That's what a thermometer is measuring. And the root mean square speed follows: root three k T over m." },
        { k: 'draw', h: 'Same temperature, different speeds',
          n: "Here's hydrogen on the left and oxygen on the right, at the same temperature. Same temperature means the same average kinetic energy. But an oxygen molecule is sixteen times heavier. So hydrogen has to go four times as fast to keep up. Mass goes up by sixteen, speed squared comes down by sixteen.",
          items: [
            { t: 'rect', x: 90, y: 130, w: 370, h: 236, col: 'blue', lw: 3, at: 0 }, { t: 'rect', x: 510, y: 130, w: 370, h: 236, col: 'blue', lw: 3, at: 0 },
            ...gas(9, 92, 132, '366', 232, 300, 6, { at: 0, col: 'gold' }), ...gas(9, 512, 132, '366', 232, 75, 15, { at: 0, col: 'rose' }),
            { t: 'text', x: 275, y: 394, s: 'hydrogen, $M = 0.002$', col: 'gold', al: 'c', at: 0 }, { t: 'text', x: 695, y: 394, s: 'oxygen, $M = 0.032$', col: 'rose', al: 'c', at: 0.5 },
            { t: 'text', x: 485, y: 438, s: 'same $T$, same $\\tfrac12m\\langle c^2\\rangle$', col: 'violet', al: 'c', px: 23, at: 1 },
            { t: 'text', x: 485, y: 488, s: 'hydrogen $\\sqrt{32/2} = 4$ times as fast', col: 'gold2', al: 'c', px: 22, at: 3 } ] },
        { k: 'calc', h: 'Oxygen as fast as hydrogen', q: 'Find the rms speed of hydrogen ($M = 2.0\\,\\text{g mol}^{-1}$) at $27^\\circ\\text{C}$. To what temperature must oxygen ($M = 32\\,\\text{g mol}^{-1}$) be heated to match it?',
          qn: 'Find the root mean square speed of hydrogen at twenty seven degrees Celsius. Then, how hot must oxygen be to match it?',
          fig: [ { t: 'rect', x: 600, y: 140, w: 310, h: 130, col: 'blue' }, { t: 'rect', x: 600, y: 320, w: 310, h: 130, col: 'blue' }, ...gas(5, 602, 142, '306', 126, 260, 6, { col: 'gold' }), ...gas(5, 602, 322, '306', 126, 260, 13, { col: 'rose' }), { t: 'text', x: 755, y: 292, s: 'hydrogen, $300\\,\\text{K}$', col: 'gold', al: 'c', px: 18 }, { t: 'text', x: 755, y: 474, s: 'oxygen, $T = {}$?', col: 'rose', al: 'c', px: 18 } ],
          steps: [
            { s: '$c_{\\text{rms}} = \\sqrt{\\dfrac{3(8.31)(300)}{0.0020}} = 1.93\\times10^{3}\\,\\text{m s}^{-1}$', why: 'molar mass in kilograms', n: 'Root three R T over M, with the molar mass in kilograms, not grams. That gives nineteen hundred and thirty metres per second.' },
            { s: 'Same speed: $\\dfrac{T_{\\text{O}}}{M_{\\text{O}}} = \\dfrac{T_{\\text{H}}}{M_{\\text{H}}}$', why: '$c_{\\text{rms}}$ depends only on $T/M$', n: 'The speed depends only on T over M. Match that and you match the speed.' },
            { s: '$T_{\\text{O}} = 16\\times300 = 4800\\,\\text{K}$', why: 'sixteen times the absolute temperature', n: 'Sixteen times the mass needs sixteen times the temperature: four thousand eight hundred kelvin. The surface of the Sun is only about a thousand hotter.' } ] },
        { k: 'tip', warn: true, h: 'Grams', wrong: 'For oxygen, put $M = 32$ into $\\sqrt{3RT/M}$.', p: '$M = 0.032\\,\\text{kg mol}^{-1}$. In grams the speed comes out $\\sqrt{1000} \\approx 32$ times too small: $15\\,\\text{m s}^{-1}$ instead of $480$.',
          n: "The most common slip here: thirty two for oxygen. That's grams. The speed comes out at fifteen metres per second, a gentle bike ride. If your molecules are slower than a car, check the kilograms.", strikeAt: 1 },
        { k: 'q', q: 'Three molecules have speeds $300$, $300$ and $900\\,\\text{m s}^{-1}$. Their rms speed is', qn: 'Three molecules have speeds of three hundred, three hundred and nine hundred metres per second. What is their root mean square speed?',
          o: ['$300\\,\\text{m s}^{-1}$', '$500\\,\\text{m s}^{-1}$', '$574\\,\\text{m s}^{-1}$', '$995\\,\\text{m s}^{-1}$'], c: 2, a: '$574\\,\\text{m s}^{-1}$',
          w: ['Mean of the squares: $\\dfrac{9 + 9 + 81}{3}\\times10^{4} = 3.3\\times10^{5}$', 'Root: $574\\,\\text{m s}^{-1}$, above the mean of $500$', '$995$ forgets to divide by $3$; $500$ never squares'],
          an: "Five hundred and seventy four. Square, average, then root. It's above the plain average, five hundred, because squaring favours the fast one. Nine hundred and ninety five forgets to divide by three." } ] },

      { t: 'Not all at the same speed', sub: "Maxwell's curve", s: [
        { k: 'draw', h: 'How the speeds are spread',
          n: "Molecules keep bumping, swapping energy, so their speeds are spread out. Plot how many have each speed. Almost none are nearly at rest. Then it rises to a peak, the most probable speed. After that, a long tail of very fast ones. The tail drags the mean a little to the right of the peak, and the root mean square further still.",
          items: [
            ...axes(110, 470, 880, 120, 'speed $c$', 'fraction of molecules', 1),
            { t: 'path', pts: mx(110, 470, 240, 270, 0, 3.05), col: 'lime', w: 4, at: 2, dur: 6 },
            { t: 'line', x1: 350, y1: 470, x2: 350, y2: 160, col: 'gold', w: 2.4, dash: [7, 6], at: 3 }, { t: 'text', x: 340, y: 168, s: 'most probable', col: 'gold', al: 'r', px: 19, at: 3 },
            { t: 'text', x: 690, y: 400, s: 'the long tail', col: 'lime', al: 'c', at: 4 },
            { t: 'line', x1: 380.7, y1: 470, x2: 380.7, y2: 146, col: 'blue', w: 2.4, dash: [7, 6], at: 5 }, { t: 'text', x: 390, y: 146, s: 'mean', col: 'blue', px: 19, at: 5 },
            { t: 'line', x1: 404, y1: 470, x2: 404, y2: 182, col: 'rose', w: 2.4, dash: [7, 6], at: 5.6 }, { t: 'text', x: 414, y: 182, s: 'rms', col: 'rose', px: 19, at: 5.6 },
            { t: 'text', x: 700, y: 210, s: '$\\sqrt{\\dfrac{2kT}{m}} : \\sqrt{\\dfrac{8kT}{\\pi m}} : \\sqrt{\\dfrac{3kT}{m}}$', al: 'c', px: 20, at: 5.6 }, { t: 'text', x: 700, y: 268, s: '$1 : 1.13 : 1.22$', col: 'gold2', al: 'c', px: 22, at: 5.7 } ] },
        { k: 'draw', h: 'Now heat it',
          n: "Now heat the gas to three times the absolute temperature. The peak slides to higher speeds, and it sinks. It has to sink, because the area under the curve is all the molecules, and you haven't added any. Now watch the tail. Hardly anyone was past this line before. Now plenty are. That tail is how puddles dry on a cold day, and how the Moon lost its air.",
          items: [
            ...axes(110, 470, 880, 120, 'speed', 'fraction of molecules', 0),
            { t: 'path', pts: mx(110, 470, 170, 300, 0, 4.3), col: 'blue', w: 2.6, dash: [7, 6], at: 0, dur: 1 }, { t: 'text', x: 232, y: 158, s: 'cold', col: 'blue', al: 'r', at: 0 },
            ...Array.from({ length: 34 }, (_, i) => { const s = 2.615 + i * .0475; return bar({ x1: +(110 + 170 * s).toFixed(1), y1: 465, x2: +(110 + 170 * s).toFixed(1), y2: mxT(s), col: '#8a5f52', w: 8.2, at: 0.5, dur: .1 }); }),
            ...Array.from({ length: 60 }, (_, i) => { const a = i / 60 * 4.3, b = (i + 1) / 60 * 4.3; return bar({ x1: +(110 + 170 * a).toFixed(1), y1: mxT(a), x2: +(110 + 170 * b).toFixed(1), y2: mxT(b), col: 'gold', w: 4, at: 0.5, dur: .1 }); }),
            { t: 'text', x: 470, y: 226, s: 'hot: peak lower, and further right', col: 'gold', at: 1.5 }, { t: 'text', x: 470, y: 260, s: 'same area', col: 'gold2', px: 19, at: 2 },
            { t: 'line', x1: 550, y1: 470, x2: 550, y2: 306, col: 'rose', w: 2.6, dash: [6, 6], at: 3 }, { t: 'text', x: 562, y: 312, s: 'fast enough to escape', col: 'rose', px: 19, at: 4 } ] },
        { k: 'q', q: 'A sealed gas is heated. Its Maxwell distribution curve has a peak that is', qn: 'A sealed gas is heated. What happens to the peak of its Maxwell curve?',
          o: ['at a higher speed, and taller', 'at a higher speed, and lower', 'at the same speed, and taller', 'at a lower speed, and taller'], c: 1, a: 'At a higher speed, and lower',
          w: ['Most probable speed $\\sqrt{2kT/m}$ goes up', 'The area stays at $1$, so a wider curve must be lower', '"Taller" mixes up more speed with more molecules'],
          an: "Higher speed, and lower. The curve spreads out, and the area can't change. Taller would mean extra molecules, and the can is sealed." } ] },

      { t: 'Where the energy goes', sub: 'Counting the ways to move', s: [
        { k: 'draw', h: 'Three ways, or five',
          n: "How much energy can one molecule hold? Helium is just a ball. It can move three ways, and that's it. Nitrogen is a dumbbell. It moves three ways too, but it can also tumble like this, and like this. Spinning about its own length doesn't count, since there's almost nothing to turn. It could shake along the bond as well, but that stays frozen until about a thousand kelvin.",
          items: [
            { t: 'circle', x: 170, y: 270, r: 30, fill: 'rgba(232,189,98,.55)', col: 'gold', at: 1 }, { t: 'arrow', x1: 206, y1: 270, x2: '256+8*sin(2*t)', y2: 270, col: 'lime', w: 3.4, at: 2 }, { t: 'arrow', x1: 170, y1: 234, x2: 170, y2: '184+8*sin(2*t)', col: 'lime', w: 3.4, at: 2 }, { t: 'arrow', x1: 146, y1: 294, x2: '108+6*sin(2*t)', y2: '332-6*sin(2*t)', col: 'lime', w: 3.4, at: 2 },
            { t: 'text', x: 170, y: 400, s: 'helium', col: 'gold', al: 'c', px: 22, at: 1 }, { t: 'text', x: 170, y: 440, s: '$f = 3$', al: 'c', px: 26, col: 'gold2', at: 2 },
            { t: 'art', x: 405, y: 250, rot: '80*t', paths: [{ d: 'M-44 0H44', col: 'ink', w: 7 }, { d: 'M-72 0a26 26 0 1 0 52 0a26 26 0 1 0 -52 0Z', fill: '#4f83ad', col: 'blue' }, { d: 'M20 0a26 26 0 1 0 52 0a26 26 0 1 0 -52 0Z', fill: '#4f83ad', col: 'blue' }], at: 3 },
            { t: 'line', x1: 600, y1: 165, x2: 600, y2: 335, col: 'dim', dash: [6, 6], w: 1.8, at: 4 }, bar({ x1: '600-46*cos(1.5*t)', y1: 250, x2: '600+46*cos(1.5*t)', y2: 250, col: 'ink', w: 7, at: 4, dur: .3 }),
            { t: 'circle', x: '600-46*cos(1.5*t)', y: 250, r: '26-5*sin(1.5*t)', fill: '#4f83ad', col: 'blue', at: 4 }, { t: 'circle', x: '600+46*cos(1.5*t)', y: 250, r: '26+5*sin(1.5*t)', fill: '#4f83ad', col: 'blue', at: 4 },
            { t: 'text', x: 500, y: 400, s: 'nitrogen', col: 'blue', al: 'c', px: 22, at: 3 }, { t: 'text', x: 500, y: 440, s: '$f = 3 + 2 = 5$', al: 'c', px: 26, col: 'gold2', at: 4 }, { t: 'text', x: 500, y: 484, s: 'about its own length: not counted', col: 'dim', al: 'c', px: 18, at: 5 },
            { t: 'circle', x: '770-9*sin(5*t)', y: 250, r: 24, col: 'dim', fill: 'rgba(159,179,164,.3)', at: 6 }, { t: 'circle', x: '870+9*sin(5*t)', y: 250, r: 24, col: 'dim', fill: 'rgba(159,179,164,.3)', at: 6 }, bar({ x1: '794-9*sin(5*t)', y1: 250, x2: '846+9*sin(5*t)', y2: 250, col: 'dim', w: 4, at: 6, dur: .3 }),
            { t: 'text', x: 820, y: 400, s: 'shaking', col: 'dim', al: 'c', px: 20, at: 6 }, { t: 'text', x: 820, y: 434, s: 'frozen below', col: 'dim', al: 'c', px: 18, at: 6 }, { t: 'text', x: 820, y: 460, s: 'about $1000\\,\\text{K}$', col: 'dim', al: 'c', px: 18, at: 6 } ] },
        { k: 'eq', h: 'Equipartition', lines: ['\\text{each way holds } \\tfrac12kT \\text{ on average}', 'U = \\tfrac f2NkT = \\tfrac f2nRT', '\\text{He}: \\tfrac32nRT, \\qquad \\text{N}_2, \\text{O}_2: \\tfrac52nRT'], box: 1, note: 'No forces between the molecules, so no potential energy: $U$ depends only on $T$.',
          n: "Here's the rule, called equipartition. On average, each of those ways holds a half k T. Count the ways, call it f, and the whole gas holds f over two, n R T. Notice what isn't in there: no pressure, no volume. Only the temperature." },
        { k: 'q', q: 'A tank holds $2.0\\,\\text{mol}$ of helium mixed with $3.0\\,\\text{mol}$ of nitrogen at $300\\,\\text{K}$. The internal energy is', qn: 'A tank holds two moles of helium mixed with three moles of nitrogen, at three hundred kelvin. What is the internal energy?',
          o: ['$18.7\\,\\text{kJ}$', '$26.2\\,\\text{kJ}$', '$31.2\\,\\text{kJ}$', '$12.5\\,\\text{kJ}$'], c: 1, a: '$26.2\\,\\text{kJ}$',
          w: ['$U = \\left(\\tfrac32\\times2.0 + \\tfrac52\\times3.0\\right)RT = 10.5\\,RT$', '$10.5\\times8.31\\times300 = 2.62\\times10^{4}\\,\\text{J}$', '$18.7$ gives every molecule three ways; $31.2$ gives every one five; $12.5$ is $nRT$'],
          an: "Twenty six point two kilojoules. Three halves for each mole of helium, five halves for each mole of nitrogen: ten and a half R T. Eighteen point seven treats the nitrogen as little balls, with no tumbling." } ] },

      { t: 'Back to the perfume', sub: 'Olympiad corner and exam practice', s: [
        { k: 'draw', h: 'How far before it hits something?',
          n: "So why is the smell so slow? Follow one molecule. It hits any other whose centre comes within one diameter of its path. So it sweeps out a tube, with area pi d squared. Go far enough that the tube holds one other molecule, and that's the average distance between hits. It's called the mean free path. The root two is there because the others are moving too.",
          items: [
            { t: 'rect', x: 120, y: 232, w: 640, h: 96, col: 'gold', fill: 'rgba(232,189,98,.1)', dash: [7, 6], at: 3 },
            ...[[200, 160], [300, 400], [390, 190], [470, 375], [560, 150], [640, 420], [820, 180], [860, 390], [700, 175]].map(p => ({ t: 'circle', x: p[0], y: p[1], r: 24, fill: 'rgba(140,200,255,.25)', col: 'blue', at: 1, w: 2 })),
            { t: 'circle', x: 742, y: 302, r: 24, fill: 'rgba(246,165,138,.45)', col: 'rose', at: 2 },
            { t: 'line', x1: 120, y1: 280, x2: 700, y2: 280, col: 'dim', dash: [5, 6], w: 1.5, at: 1 },
            { t: 'mover', x: `120+578*${ramp(.5, 4.5, '(t-7*floor(t/7))')}`, y: 280, r: 24, at: 1 },
            { t: 'brace', x1: 92, y1: 232, x2: 92, y2: 328, at: 3 }, { t: 'text', x: 80, y: 280, s: '$2d$', al: 'r', at: 3 },
            { t: 'text', x: 190, y: 354, s: 'area $\\pi d^2$', col: 'gold', px: 19, al: 'c', at: 3 },
            { t: 'text', x: 480, y: 490, s: '$\\lambda = \\dfrac{1}{\\sqrt2\\,\\pi d^2n_V}, \\qquad n_V = \\dfrac{p}{kT}$', col: 'gold2', al: 'c', px: 26, at: 5 } ] },
        { k: 'calc', h: 'In a room, and in a vacuum chamber', q: 'Nitrogen molecules have diameter $3.7\\times10^{-10}\\,\\text{m}$. Find the mean free path at $300\\,\\text{K}$ and $1.01\\times10^{5}\\,\\text{Pa}$, and again when the pressure is pumped down to $1.0\\,\\text{Pa}$.',
          qn: 'Nitrogen molecules are three point seven times ten to the minus ten metres across. Find the mean free path in a room at three hundred kelvin. Then pump the pressure down to one pascal, and find it again.',
          fig: [ { t: 'text', x: 750, y: 150, s: '$\\lambda = \\dfrac{1}{\\sqrt2\\,\\pi d^2n_V}$', al: 'c', col: 'gold2', px: 24 }, { t: 'circle', x: 750, y: 320, r: 92, col: 'blue', fill: 'rgba(140,200,255,.08)' }, ...[[690, 290], [760, 262], [800, 330], [716, 368], [770, 380]].map(p => ({ t: 'circle', x: p[0], y: p[1], r: 9, fill: 'rgba(232,189,98,.6)', col: 'gold', w: 2 })), { t: 'text', x: 750, y: 440, s: '$n_V$ molecules per m$^3$', al: 'c', col: 'dim', px: 18 } ],
          steps: [
            { s: '$n_V = \\dfrac{p}{kT} = 2.44\\times10^{25}\\,\\text{m}^{-3}$', why: '$1.01\\times10^{5} \\div (1.38\\times10^{-23}\\times300)$', n: 'First, how crowded is it? p over k T gives two point four four times ten to the twenty five molecules in each cubic metre.' },
            { s: '$\\lambda = \\dfrac{1}{\\sqrt2\\,\\pi d^2n_V} = 6.7\\times10^{-8}\\,\\text{m}$', why: 'about 180 molecular diameters', n: 'Into the formula, and lambda is sixty seven nanometres. That is about a hundred and eighty of its own diameters, then bang.' },
            { s: '$\\lambda \\propto \\dfrac1p$, so at $1.0\\,\\text{Pa}$: $\\lambda = 6.8\\times10^{-3}\\,\\text{m}$', why: '$1.01\\times10^{5}$ times longer', n: 'At one pascal there are about a hundred thousand times fewer, so it flies a hundred thousand times further: nearly seven millimetres.' } ] },
        { k: 'draw', h: 'One second in the life of a molecule',
          n: "In one second our molecule covers almost half a kilometre. But it does it in about seven billion tiny hops, each in a random new direction. After N random hops, you're only about root N hops from home. Root of seven billion is about eighty four thousand. And that many hops, at sixty seven nanometres each, is roughly a centimetre. So the perfume mostly reaches you by riding on draughts.",
          items: [
            { t: 'path', pts: walk, col: 'gold', w: 1.8, at: 1, dur: 13 },
            { t: 'circle', x: W0[0], y: W0[1], r: 7, fill: 'lime', col: 'lime', at: 0 },
            { t: 'circle', x: W1[0], y: W1[1], r: 7, fill: 'rose', col: 'rose', at: 4 },
            { t: 'arrow', x1: W0[0], y1: W0[1], x2: W1[0], y2: W1[1], col: 'rose', w: 4, at: 4 },
            { t: 'text', x: 610, y: 170, s: 'path: $476\\,\\text{m}$', col: 'gold', px: 23, at: 0 }, { t: 'text', x: 610, y: 225, s: '$N \\approx 7\\times10^{9}$ hops', col: 'gold2', px: 23, at: 1 },
            { t: 'text', x: 610, y: 300, s: 'from home: $\\;\\lambda\\sqrt N$', col: 'rose', px: 23, at: 2 }, { t: 'text', x: 610, y: 355, s: '$(67\\,\\text{nm})(8.4\\times10^{4})$', px: 21, at: 3 }, { t: 'text', x: 610, y: 410, s: '$\\approx$ a centimetre', col: 'rose', px: 25, at: 4 } ] },
        { k: 'draw', h: 'Why the sky thins out',
          n: "One more favourite: why does air thin out as you climb? Take a thin slice of it. The pressure below must be a little more than above, to hold up the slice. But the thicker the air, the heavier the slice. So every metre you climb takes off the same fraction. That's an exponential, and for our air, pressure halves about every six kilometres.",
          items: [
            ...air.map((p, i) => ({ t: 'circle', x: p[0], y: p[1], r: 2.4, fill: 'blue', col: 'blue', w: 1, at: i / 400, dur: .2 })),
            { t: 'path', pts: [[146, 130], [146, 488], [354, 488], [354, 130]], col: 'dim', w: 2, at: 0 },
            bar({ x1: 146, y1: `486-12*${HH}`, x2: 354, y2: `486-12*${HH}`, col: 'rgba(232,189,98,.55)', w: 12, at: 1, dur: .2 }),
            { t: 'arrow', x1: 200, y1: `530-12*${HH}`, x2: 200, y2: `496-12*${HH}`, col: 'rose', w: 4, at: 2, hs: 10, dur: .2 },
            ...axes(480, 486, 890, 122, '', 'height', 1).filter(q => q.s !== ''), { t: 'text', x: 905, y: 450, s: 'pressure', col: 'dim', al: 'r', px: 18, at: 1 }, { t: 'text', x: 840, y: 512, s: '$p_0$', al: 'c', px: 20, at: 4 },
            { t: 'path', pts: Array.from({ length: 61 }, (_, i) => { const h = 29 * i / 60; return [480 + 360 * Math.exp(-h / 8.47), 486 - 12 * h]; }), col: 'rose', w: 4, at: 4, dur: 2.5 },
            { t: 'line', x1: 480, y1: 415.6, x2: 660, y2: 415.6, col: 'dim', dash: [5, 6], w: 1.6, at: 5 }, { t: 'line', x1: 660, y1: 415.6, x2: 660, y2: 486, col: 'dim', dash: [5, 6], w: 1.6, at: 5 }, { t: 'text', x: 468, y: 415, s: '$5.9\\,\\text{km}$', al: 'r', px: 18, at: 5 }, { t: 'text', x: 660, y: 512, s: '$\\tfrac12p_0$', al: 'c', px: 20, at: 5 },
            { t: 'text', x: 720, y: 220, s: '$dp = -\\rho g\\,dh$', al: 'c', px: 23, at: 2 }, { t: 'text', x: 720, y: 285, s: '$p = p_0\\,e^{-Mgh/RT}$', al: 'c', col: 'gold2', px: 26, at: 4.5 } ] },
        { k: 'tip', oly: true, h: 'Leaks are a race', p: 'Gas escapes through a pinhole at a rate $\\propto \\bar c \\propto \\dfrac{1}{\\sqrt M}$. Hydrogen leaks $\\sqrt{32/2} = 4$ times as fast as oxygen. Uranium isotopes as $\\text{UF}_6$: only $\\sqrt{352/349} = 1.0043$, so thousands of stages.',
          n: "Through a pinhole, molecules leave one at a time, and the fast ones get there more often. So light gases leak faster, as one over root M. That's why a helium balloon goes limp in a day." },
        { k: 'xq', ctx: 'A rigid cylinder of volume $0.020\\,\\text{m}^3$ holds helium, an ideal gas ($M = 4.0\\,\\text{g mol}^{-1}$), at $27^\\circ\\text{C}$ and $3.0\\times10^{5}\\,\\text{Pa}$.', ctxn: 'A rigid cylinder of volume zero point zero two cubic metres holds helium at twenty seven degrees Celsius and three times ten to the five pascals.',
          parts: [
            { q: 'State two assumptions of the kinetic theory about collisions.', qn: 'State two assumptions about collisions.', m: 2, a: ['B1 Collisions are perfectly elastic', 'B1 Their duration is negligible compared with the time between them'], an: 'One mark for perfectly elastic. One for lasting a negligible time, compared with the time between collisions.' },
            { q: 'Find the number of atoms.', qn: 'Find the number of atoms.', m: 2, a: ['M1 $N = \\dfrac{pV}{kT}$ with $T = 300\\,\\text{K}$', 'A1 $N = \\dfrac{(3.0\\times10^{5})(0.020)}{(1.38\\times10^{-23})(300)} = 1.45\\times10^{24}$'], an: 'N is p V over k T, in kelvin: one point four five times ten to the twenty four.' },
            { q: 'Find the rms speed of the atoms.', qn: 'Find the root mean square speed.', m: 2, a: ['M1 $c_{\\text{rms}} = \\sqrt{\\dfrac{3RT}{M}}$ with $M = 0.0040$', 'A1 $c_{\\text{rms}} = 1.37\\times10^{3}\\,\\text{m s}^{-1}$'], w: 'With $M = 4.0$ the answer is $43\\,\\text{m s}^{-1}$, and the A1 is lost.', an: 'Root three R T over M, in kilograms: thirteen hundred and seventy metres per second.' },
            { q: 'Find the internal energy of the gas.', qn: 'Find the internal energy.', m: 2, a: ['M1 $U = \\tfrac32nRT = \\tfrac32pV$', 'A1 $U = \\tfrac32(3.0\\times10^{5})(0.020) = 9.0\\times10^{3}\\,\\text{J}$'], an: 'Three halves n R T, and n R T is just p V, which you were given. Nine thousand joules.' } ] },
        { k: 'sum', p: ['$pV = nRT = NkT$, always in kelvin', '$pV = \\tfrac13Nm\\langle c^2\\rangle$: kicks of $2mu$, every $2L/u$', '$\\tfrac12m\\langle c^2\\rangle = \\tfrac32kT$, so $c_{\\text{rms}} = \\sqrt{3RT/M}$', 'Hotter: peak further right and lower, same area', '$U = \\tfrac f2nRT$: three ways for helium, five for nitrogen', '$\\lambda = 1/(\\sqrt2\\,\\pi d^2n_V)$: many short hops'],
          n: "Pressure is a great many small kicks. Temperature is the average kinetic energy, three halves k T, whatever the gas. Heat it and the peak moves right and sinks. Count the ways to move, and a half k T each gives you the energy. And a molecule is fast, but it can't go anywhere in a straight line. That's why you smell dinner late." } ] },
    ],
  });
})();
