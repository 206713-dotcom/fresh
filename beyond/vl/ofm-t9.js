// OFM Physics, topic 9 — Deformation of solids: one long lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: load and force rose, extension and strain gold, steel blue, copper orange, stiffness lime, energy violet.
(function () {
  const PI = Math.PI, CU = '#e39a6a';
  // 0 → 1 smoothly between the seconds a and b (the kit has no min or max)
  const ramp = (a, b, t) => `((abs(${t || 't'}-${a})-abs(${t || 't'}-${b})+${b - a})/${2 * (b - a)})`;
  const ease = (a, b) => { const r = ramp(a, b); return `(${r}^2*(3-2*${r}))`; };
  // a line whose ends may move, and a spring hanging from (x, y1) down to y2 (t)
  const bar = o => Object.assign({ t: 'arrow', hs: 0.01 }, o);
  const spring = (x, y1, y2, o) => { const n = 12, am = 15, P = i => [i === 0 || i === n ? x : x + (i % 2 ? am : -am), `${y1}+(${y2}-${y1})*${i}/${n}`]; return Array.from({ length: n }, (_, i) => bar(Object.assign({ x1: P(i)[0], y1: P(i)[1], x2: P(i + 1)[0], y2: P(i + 1)[1], w: 2.6, col: 'blue', dur: .5 }, o))); };
  const block = (x, y, o) => Object.assign({ t: 'art', x, y, paths: [{ d: 'M-34 0H34V34H-34Z', fill: '#7d4a3c', col: 'rose' }] }, o);
  const ceil = (x, y, w, o) => Object.assign({ t: 'art', x, y, paths: [{ d: `M0 0H${w}` + Array.from({ length: Math.floor(w / 20) }, (_, i) => `M${i * 20 + 4} 0l12 -11`).join(''), col: 'dim', w: 2.4 }] }, o);
  // the stress-strain graph of a metal, in pixels (origin 110, 470)
  const smooth = (P, n) => { const R = []; for (let i = 0; i < P.length - 1; i++) { const a = P[i - 1] || P[i], b = P[i], c = P[i + 1], d = P[i + 2] || c; for (let j = 0; j < n; j++) { const u = j / n; R.push([0, 1].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u * u * u))); } } R.push(P[P.length - 1]); return R; };
  const flow = smooth([[170, 290], [185, 245], [215, 218], [290, 196], [380, 172], [470, 160]], 10).slice(10), neck = smooth([[470, 160], [530, 168], [585, 196]], 10);
  // rubber: loading and unloading, u from 0 to 1 (origin 560, 440; 300 wide, 290 high)
  const Fl = u => .55 * (1 - Math.exp(-6 * u)) + .4514 * u ** 4, Fu = u => .25 * (1 - Math.exp(-6 * u)) + .7506 * u ** 4;
  const rub = f => Array.from({ length: 41 }, (_, i) => [560 + 300 * i / 40, 440 - 290 * f(i / 40)]);
  const M8 = '(t-8*floor(t/8))', UU = `(1-abs(${M8}/4-1))`, UP = `((1+sign(4-${M8}))/2)`;
  const rubY = `440-290*(${UP}*(0.55*(1-exp(-6*${UU}))+0.4514*${UU}^4)+(1-${UP})*(0.25*(1-exp(-6*${UU}))+0.7506*${UU}^4))`;
  // two atoms: force from U = U0(1/r^12 - 2/r^6), r0 = 1; graph box 110, 130, 560 × 350, r 0.9 … 1.7, F −4 … 5
  const RR = '(1.03+0.062*sin(1.3*t))', FR = `(12*(1/${RR}^13-1/${RR}^7))`, GX = r => 110 + (r - .9) * 700, GY = f => 130 + (5 - f) / 9 * 350;
  // the hanging rod: how far up the cut is, 0.06 … 1
  const CUT = '(0.53-0.45*cos(0.55*t))';
  // the load sliding along the bar held by two wires: p from 0.1 to 0.9, then resting at 3/8
  const PP = `(0.5+0.4*sin(0.9*t)*(1-${ramp(10, 12)})-0.125*${ramp(10, 12)})`;

  BVL.add('ofm-t9', {
    title: 'Deformation of solids',
    intro: 'Stress, strain and the Young modulus from one picture of wires side by side and end to end; what metal, glass and rubber do when you keep pulling; where the energy goes; and the atoms behind it all.',
    chapters: [
      { t: 'The wire that snaps itself', sub: 'And why a thicker one is no better', s: [
        { k: 'draw', h: 'Nothing is hanging on the end',
          n: "Hang a steel wire from something very high, and keep letting more out. One kilometre. Three. At about five point two kilometres it snaps, right at the top, with nothing on the end at all. Fine, use a thicker wire. That one snaps too, at the same length. So why doesn't thickness help?",
          items: [
            ceil(170, 130, 370, { at: 0 }),
            { t: 'art', x: 0, y: 0, paths: [{ d: 'M600 454L680 330L712 350L768 156L806 236L838 222L880 352L908 340L950 454Z', fill: 'rgba(159,179,164,.13)', col: 'dim', w: 2 }, { d: 'M744 240L768 156L806 236L790 228L776 246L762 226Z', fill: 'rgba(240,244,232,.6)', col: 'ink', w: 1.4 }], at: 0.3 },
            { t: 'text', x: 776, y: 480, s: 'Mont Blanc, 4.8 km, for scale', col: 'dim', al: 'c', px: 17, at: 0.5 },
            { t: 'brace', x1: 120, y1: 130, x2: 120, y2: 454, at: 3 },
            { t: 'text', x: 106, y: 292, s: '5.2 km', col: 'gold', al: 'r', at: 3 },
            bar({ x1: 260, y1: 131, x2: 260, y2: `132+322*${ramp(0.3, 8)}`, col: 'blue', w: 3, dur: .1, at: 0, until: 3.6, dim: true }),
            bar({ x1: 260, y1: '140+330*t^2', x2: 260, y2: '454+330*t^2', col: 'blue', w: 3, dur: .1, at: 3.6 }),
            { t: 'text', x: 274, y: 152, s: 'snap', col: 'red', at: 3.6 },
            bar({ x1: 430, y1: 131, x2: 430, y2: `132+322*${ramp(0.2, 2.6)}`, col: 'blue', w: 18, dur: .1, at: 4, until: 5.3, dim: true }),
            bar({ x1: 430, y1: '145+330*t^2', x2: 430, y2: '454+330*t^2', col: 'blue', w: 18, dur: .1, at: 5.3 }),
            { t: 'text', x: 452, y: 152, s: 'snap', col: 'red', at: 5.3 },
            { t: 'text', x: 260, y: 474, s: 'thin', col: 'blue', al: 'c', px: 18, at: 1 },
            { t: 'text', x: 430, y: 474, s: 'thick', col: 'blue', al: 'c', px: 18, at: 4.3 },
            { t: 'text', x: 345, y: 502, s: 'the same length, whatever the thickness', col: 'gold2', al: 'c', at: 5.6 } ] },
        { k: 'pts', h: 'By the end you can',
          p: ['Use stress, strain and the Young modulus', 'Say what every part of a stress–strain graph means', 'Find the energy in a stretched wire, and keep the half', 'Explain stiffness with two atoms', 'Say where a hanging wire breaks, and why'],
          n: "By the end you'll be able to answer that in one line." } ] },

      { t: 'Stress, strain and the Young modulus', sub: 'Taking the size out of it', s: [
        { k: 'draw', h: 'Side by side, or end to end',
          n: "Start with one wire and one load. It stretches by x. Now put two of those wires side by side. Each holds half the load, so they stretch half as far. That's all a thicker wire is. Join two end to end instead. Each one carries the whole load, each stretches by x, and the total is two x.",
          items: [
            ceil(90, 124, 160, { at: 0 }), ...spring(170, 124, `244+56*${ease(1.2, 2.4)}`, { at: 0 }), block(170, `244+56*${ease(1.2, 2.4)}`, { at: 0 }),
            { t: 'line', x1: 212, y1: 244, x2: 268, y2: 244, col: 'dim', dash: [5, 5], w: 1.6, at: 1 }, { t: 'brace', x1: 250, y1: 244, x2: 250, y2: 300, col: 'gold', at: 1 }, { t: 'text', x: 264, y: 273, s: '$x$', col: 'gold', at: 1 },
            { t: 'text', x: 170, y: 372, s: 'one wire', al: 'c', px: 18, col: 'dim', at: 0 },
            ceil(390, 124, 180, { at: 2 }), ...spring(445, 124, `244+28*${ease(1.2, 2.4)}`, { at: 2 }), ...spring(515, 124, `244+28*${ease(1.2, 2.4)}`, { at: 2 }),
            bar({ x1: 425, y1: `246+28*${ease(1.2, 2.4)}`, x2: 535, y2: `246+28*${ease(1.2, 2.4)}`, col: 'ink', w: 5, at: 2, dur: .4 }), block(480, `248+28*${ease(1.2, 2.4)}`, { at: 2 }),
            { t: 'line', x1: 540, y1: 244, x2: 600, y2: 244, col: 'dim', dash: [5, 5], w: 1.6, at: 3 }, { t: 'line', x1: 540, y1: 272, x2: 600, y2: 272, col: 'gold', dash: [5, 5], w: 1.6, at: 3 }, { t: 'text', x: 610, y: 259, s: '$\\dfrac{x}{2}$', col: 'gold', at: 3 },
            { t: 'text', x: 480, y: 372, s: 'twice the area', al: 'c', px: 18, col: 'dim', at: 4 },
            ceil(700, 124, 160, { at: 5 }), ...spring(780, 124, `244+56*${ease(1.2, 2.4)}`, { at: 5 }), { t: 'circle', x: 780, y: `244+56*${ease(1.2, 2.4)}`, r: 5, fill: 'ink', at: 5 }, ...spring(780, `(244+56*${ease(1.2, 2.4)})`, `364+112*${ease(1.2, 2.4)}`, { at: 5 }), block(780, `364+112*${ease(1.2, 2.4)}`, { at: 5 }),
            { t: 'line', x1: 822, y1: 364, x2: 880, y2: 364, col: 'dim', dash: [5, 5], w: 1.6, at: 6.5 }, { t: 'brace', x1: 862, y1: 364, x2: 862, y2: 476, col: 'gold', at: 6.5 }, { t: 'text', x: 876, y: 422, s: '$2x$', col: 'gold', at: 6.5 },
            { t: 'text', x: 752, y: 326, s: 'twice the length', al: 'r', px: 18, col: 'dim', at: 5.5 },
            { t: 'text', x: 330, y: 470, s: '$x \\propto \\dfrac{FL}{A}$', al: 'c', px: 30, col: 'gold2', at: 6.6 } ] },
        { k: 'def', term: 'Stress, strain, Young modulus',
          text: 'Tensile stress $\\sigma = F/A$: force per unit cross-sectional area, in $\\text{Pa}$. Tensile strain $\\varepsilon = x/L$: extension per unit original length, no unit. Young modulus $E = \\sigma/\\varepsilon$, in $\\text{Pa}$, up to the limit of proportionality. Steel: $2.0\\times10^{11}\\,\\text{Pa}$. Copper: $1.2\\times10^{11}\\,\\text{Pa}$.',
          n: "So share the force over the area, and call it stress. Share the extension over the length, and call it strain. Divide one by the other and the size has gone. What's left belongs to the steel, not to the wire: the Young modulus." },
        { k: 'eq', h: 'One wire, as a spring', lines: ['E = \\frac{F/A}{x/L} = \\frac{FL}{Ax}', 'F = \\frac{EA}{L}\\,x', 'k = \\frac{EA}{L}'], box: 2, note: "Hooke's law, $F = kx$, with the stiffness spelled out.",
          n: "Turn it round for the force and there's Hooke's law. The spring constant of a wire is E A over L: a stiff material, a fat wire, or a short one." },
        { k: 'calc', h: 'A copper wire', q: 'A copper wire $2.5\\,\\text{m}$ long and $0.80\\,\\text{mm}$ in diameter holds a load of $30\\,\\text{N}$. How far does it stretch? ($E = 1.2\\times10^{11}\\,\\text{Pa}$)',
          qn: 'A copper wire, two point five metres long and zero point eight millimetres across, holds thirty newtons. How far does it stretch?',
          fig: [ ceil(690, 130, 120), { t: 'line', x1: 750, y1: 130, x2: 750, y2: 390, col: CU, w: 5 }, block(750, 390), { t: 'text', x: 750, y: 450, s: '$30\\,\\text{N}$', col: 'rose', al: 'c' }, { t: 'brace', x1: 700, y1: 130, x2: 700, y2: 390 }, { t: 'text', x: 688, y: 260, s: '$2.5\\,\\text{m}$', al: 'r' },
            { t: 'circle', x: 850, y: 260, r: 44, col: CU, fill: 'rgba(227,154,106,.25)' }, { t: 'line', x1: 850, y1: 260, x2: 894, y2: 260, col: 'gold', step: 0 }, { t: 'text', x: 850, y: 330, s: '$r = 0.40\\,\\text{mm}$', col: 'gold', al: 'c', px: 18, step: 0 } ],
          steps: [
            { s: '$A = \\pi(4.0\\times10^{-4})^2 = 5.03\\times10^{-7}\\,\\text{m}^2$', why: 'the radius, in metres', n: 'Area first, and this is where marks vanish. Use the radius, in metres. Five point zero three times ten to the minus seven square metres.' },
            { s: '$\\sigma = \\dfrac{30}{5.03\\times10^{-7}} = 5.97\\times10^{7}\\,\\text{Pa}$', why: 'force over area', n: 'Stress is thirty newtons over that: about sixty million pascals.' },
            { s: '$\\varepsilon = \\dfrac{\\sigma}{E} = 4.97\\times10^{-4}$', why: 'half of a tenth of a percent', n: 'Divide by E for the strain. About five parts in ten thousand.' },
            { s: '$x = \\varepsilon L = 1.24\\times10^{-3}\\,\\text{m} = 1.24\\,\\text{mm}$', why: 'strain times length', n: "Times the length: one point two four millimetres. That's why labs use long wires." } ] },
        { k: 'q', q: 'Wire Q is made of the same metal as wire P, but is twice as long and twice as thick (twice the diameter). Under the same load, the extension of Q is',
          qn: 'Wire Q is the same metal as wire P, but twice as long, with twice the diameter. Same load. How does its extension compare?',
          o: ['the same as P', 'half that of P', 'a quarter of that of P', 'twice that of P'], c: 1, a: 'Half that of P',
          w: ['$x = \\dfrac{FL}{EA}$ and $A \\propto d^2$', 'Length: $\\times2$. Area: $\\times4$. Together $\\tfrac24 = \\tfrac12$', '"The same" treats diameter as if it were area; "a quarter" forgets the length; "twice" forgets the area'],
          an: "Half. Twice the length doubles it, but twice the diameter is four times the area. If you said the same, you treated diameter as area. A quarter forgets the length." } ] },

      { t: 'Keep pulling', sub: 'Metal, glass and rubber', s: [
        { k: 'draw', h: 'A metal, all the way to breaking',
          n: "Now pull a copper wire until it breaks, and plot stress against strain. First a straight line, and its gradient is the Young modulus. Here it starts to bend: the limit of proportionality. A hair further on is the elastic limit. Past that, it never comes all the way back. Now it flows, stretching a lot for very little extra stress. The highest point is the ultimate tensile stress. There the wire thins into a neck, and then it breaks.",
          items: [
            { t: 'arrow', x1: 110, y1: 470, x2: 660, y2: 470, col: 'axis', w: 2, at: 0, hs: 10 }, { t: 'arrow', x1: 110, y1: 470, x2: 110, y2: 118, col: 'axis', w: 2, at: 0, hs: 10 },
            { t: 'text', x: 122, y: 122, s: 'stress $\\sigma$', col: 'dim', px: 18, at: 0 }, { t: 'text', x: 655, y: 496, s: 'strain $\\varepsilon$', col: 'dim', px: 18, al: 'r', at: 0 },
            { t: 'line', x1: 110, y1: 470, x2: 176, y2: 272, col: 'lime', w: 4, at: 1, dur: 2 }, { t: 'text', x: 162, y: 400, s: 'gradient $E$', col: 'lime', px: 18, at: 1.5 },
            { t: 'circle', x: 176, y: 272, r: 5, fill: 'gold2', col: 'gold2', at: 2 }, { t: 'text', x: 196, y: 290, s: 'limit of proportionality', col: 'gold2', px: 18, at: 2 },
            { t: 'path', pts: [[176, 272], [180, 258], [185, 245]], col: 'lime', w: 4, at: 3, dur: .5 }, { t: 'circle', x: 185, y: 245, r: 5, fill: 'rose', col: 'rose', at: 3 }, { t: 'text', x: 206, y: 255, s: 'elastic limit', col: 'rose', px: 18, at: 3 },
            { t: 'path', pts: flow, col: 'gold', w: 4, at: 5, dur: 3.5 }, { t: 'text', x: 330, y: 228, s: 'plastic flow', col: 'gold', px: 18, at: 5.3 },
            { t: 'line', x1: 110, y1: 160, x2: 470, y2: 160, col: 'dim', dash: [5, 6], w: 1.6, at: 6 }, { t: 'circle', x: 470, y: 160, r: 5, fill: 'ink', col: 'ink', at: 6 }, { t: 'text', x: 470, y: 134, s: 'ultimate tensile stress', al: 'c', px: 18, at: 6 },
            { t: 'path', pts: neck, col: 'rose', w: 4, at: 7, dur: 1.6 }, { t: 'line', x1: 577, y1: 188, x2: 593, y2: 204, col: 'red', w: 4, at: 7.6 }, { t: 'line', x1: 593, y1: 188, x2: 577, y2: 204, col: 'red', w: 4, at: 7.6 }, { t: 'text', x: 602, y: 222, s: 'breaks', col: 'red', px: 18, al: 'c', at: 7.6 },
            bar({ x1: 820, y1: 166, x2: 820, y2: `358+6*${ramp(4, 14)}`, col: CU, w: 40, at: 0, until: 5, dur: .5 }),
            bar({ x1: 820, y1: 166, x2: 820, y2: `364+64*${ramp(0, 5)}`, col: CU, w: 35, at: 5, until: 7, dur: .1 }),
            { t: 'art', x: 820, y: 130, paths: [{ d: 'M-46 0H46V34H-46Z', fill: '#2a4a42', col: 'dim' }], at: 0 },
            { t: 'art', x: 820, y: `360+6*${ramp(4, 14)}`, paths: [{ d: 'M-46 0H46V34H-46Z', fill: '#2a4a42', col: 'dim' }], at: 0, until: 5 },
            { t: 'art', x: 820, y: `366+64*${ramp(0, 5)}`, paths: [{ d: 'M-46 0H46V34H-46Z', fill: '#2a4a42', col: 'dim' }], at: 5, until: 7.6, dur: .1 },
            { t: 'art', x: 820, y: 164, paths: [{ d: 'M-17.5 0H17.5V92C17.5 112 6 118 6 132C6 146 17.5 152 17.5 172V264H-17.5V172C-17.5 152 -6 146 -6 132C-6 118 -17.5 112 -17.5 92Z', fill: CU }], at: 7, until: 7.6, dur: .3 },
            { t: 'art', x: 820, y: 164, paths: [{ d: 'M-17.5 0H17.5V92C17.5 112 5 118 4 132L0 126L-4 132C-5 118 -17.5 112 -17.5 92Z', fill: CU }], at: 7.6, dur: .1 },
            { t: 'art', x: 820, y: `164+24*${ramp(0, .25)}`, paths: [{ d: 'M-17.5 264H17.5V172C17.5 152 5 146 4 136L0 130L-4 136C-5 146 -17.5 152 -17.5 172Z', fill: CU }, { d: 'M-46 266H46V300H-46Z', fill: '#2a4a42', col: 'dim' }], at: 7.6, dur: .1 },
            { t: 'text', x: 852, y: 296, s: 'neck', col: 'rose', px: 18, at: 7 } ] },
        { k: 'draw', h: 'Let go half way along',
          n: "What if you stop while it's flowing, and let go? It doesn't go back the way it came. The bonds relax, just as stiff as ever, so it comes down parallel to the first line. And it stops here, longer than it began. That leftover is the permanent set. Load it again and it climbs the same new line, and flows only when it gets back to the top.",
          items: [
            { t: 'arrow', x1: 120, y1: 470, x2: 850, y2: 470, col: 'axis', w: 2, at: 0, hs: 10 }, { t: 'arrow', x1: 120, y1: 470, x2: 120, y2: 118, col: 'axis', w: 2, at: 0, hs: 10 },
            { t: 'text', x: 134, y: 122, s: 'stress', col: 'dim', px: 18, at: 0 }, { t: 'text', x: 848, y: 498, s: 'strain', col: 'dim', px: 18, al: 'r', at: 0 },
            { t: 'path', pts: [[120, 470]].concat(smooth([[174, 326], [204, 246], [240, 216], [370, 190], [600, 166]], 10).slice(10)), col: 'lime', w: 4, at: 0, dur: 3 },
            { t: 'circle', x: 600, y: 166, r: 6, fill: 'gold2', col: 'gold2', at: 0.7, until: 1.6 }, { t: 'text', x: 600, y: 136, s: 'let go here', col: 'gold2', al: 'c', px: 18, at: 0.7 },
            { t: 'line', x1: 600, y1: 166, x2: 204, y2: 246, col: 'red', dash: [6, 7], w: 2, at: 1, until: 2, dim: false }, { t: 'text', x: 430, y: 236, s: 'not this way', col: 'red', px: 18, at: 1, until: 2 },
            { t: 'line', x1: 600, y1: 166, x2: 486, y2: 470, col: 'gold', w: 4, at: 2, dur: 2.4 },
            { t: 'mover', x: `600-114*${ramp(0, 2.4)}`, y: `166+304*${ramp(0, 2.4)}`, r: 8, at: 2, until: 5 },
            { t: 'text', x: 176, y: 372, s: 'same slope', col: 'lime', px: 18, at: 2.5 }, { t: 'text', x: 556, y: 330, s: 'same slope', col: 'gold', px: 18, at: 2.5 },
            { t: 'brace', x1: 120, y1: 498, x2: 486, y2: 498, col: 'rose', at: 3 }, { t: 'text', x: 303, y: 520, s: 'permanent set', col: 'rose', al: 'c', px: 19, at: 4 },
            { t: 'mover', x: `486+114*${ramp(.3, 3)}+110*${ramp(3, 5)}`, y: `470-304*${ramp(.3, 3)}-9*${ramp(3, 5)}`, r: 8, at: 5 },
            { t: 'path', pts: [[600, 166], [655, 160], [710, 157]], col: 'lime', w: 4, at: 5.6, dur: 2 } ] },
        { k: 'q', q: 'A copper wire $2.0\\,\\text{m}$ long is stretched until it is flowing. At an extension of $30\\,\\text{mm}$ the stress is $1.8\\times10^{8}\\,\\text{Pa}$. The load is then removed. The wire is left longer by ($E = 1.2\\times10^{11}\\,\\text{Pa}$)',
          qn: 'A two metre copper wire is stretched by thirty millimetres, well into the plastic region, where the stress is one point eight times ten to the eight pascals. You take the load off. How much longer is it left?',
          o: ['$0$', '$3.0\\,\\text{mm}$', '$27\\,\\text{mm}$', '$30\\,\\text{mm}$'], c: 2, a: '$27\\,\\text{mm}$',
          w: ['On unloading it gives back only the elastic strain: $\\dfrac{\\sigma}{E} = \\dfrac{1.8\\times10^{8}}{1.2\\times10^{11}} = 1.5\\times10^{-3}$', 'That is $1.5\\times10^{-3}\\times2.0\\,\\text{m} = 3.0\\,\\text{mm}$ recovered', 'So $30 - 3.0 = 27\\,\\text{mm}$ stays. B is the part that comes back'],
          an: "Twenty seven millimetres. It gives back a strain of stress over E, which is three millimetres here. The rest stays. Thirty forgets that the bonds relax at all." },
        { k: 'draw', h: 'Glass and rubber',
          n: "Glass is simpler. A straight line, then a crack runs through, and it's over, with no flowing at all. Rubber is odder. Its long tangled chains uncoil easily, then pull tight, so the curve turns steep. Let it back and it returns by a lower path. The area inside that loop is energy you don't get back. It warmed the rubber.",
          items: [
            { t: 'arrow', x1: 110, y1: 440, x2: 440, y2: 440, col: 'axis', w: 2, at: 0, hs: 10 }, { t: 'arrow', x1: 110, y1: 440, x2: 110, y2: 130, col: 'axis', w: 2, at: 0, hs: 10 },
            { t: 'text', x: 122, y: 130, s: 'force', col: 'dim', px: 18, at: 0 }, { t: 'text', x: 438, y: 464, s: 'extension', col: 'dim', px: 18, al: 'r', at: 0 },
            { t: 'line', x1: 110, y1: 440, x2: 196, y2: 190, col: 'blue', w: 4, at: 1, dur: 2 },
            ...[[-30, -12], [-16, -32], [10, -34], [32, -14], [30, 14], [6, 32], [-20, 24]].map(p => ({ t: 'line', x1: 196 + p[0] * .35, y1: 190 + p[1] * .35, x2: 196 + p[0], y2: 190 + p[1], col: 'red', w: 3, at: 1.5, dur: .3 })),
            { t: 'text', x: 238, y: 190, s: 'shatters', col: 'red', px: 19, at: 1.6 }, { t: 'text', x: 275, y: 500, s: 'glass', col: 'blue', al: 'c', px: 22, at: 0 },
            { t: 'arrow', x1: 560, y1: 440, x2: 890, y2: 440, col: 'axis', w: 2, at: 2, hs: 10 }, { t: 'arrow', x1: 560, y1: 440, x2: 560, y2: 130, col: 'axis', w: 2, at: 2, hs: 10 },
            { t: 'text', x: 572, y: 130, s: 'force', col: 'dim', px: 18, at: 2 }, { t: 'text', x: 888, y: 464, s: 'extension', col: 'dim', px: 18, al: 'r', at: 2 }, { t: 'text', x: 725, y: 500, s: 'rubber', col: 'gold', al: 'c', px: 22, at: 2 },
            { t: 'path', pts: rub(Fl).concat(rub(Fu).reverse()), close: true, fill: 'rgba(201,180,255,.28)', col: 'rgba(0,0,0,0)', w: 1, at: 5, dur: .6 },
            { t: 'path', pts: rub(Fl), col: 'gold', w: 4, at: 3, dur: 3.5 }, { t: 'text', x: 610, y: 236, s: 'loading', col: 'gold', px: 18, at: 3.5 },
            { t: 'path', pts: rub(Fu).reverse(), col: 'lime', w: 4, at: 4, dur: 2.4 }, { t: 'text', x: 742, y: 400, s: 'unloading', col: 'lime', px: 18, at: 4.3 },
            { t: 'mover', x: `560+300*${UU}`, y: rubY, r: 8, at: 5 },
            { t: 'text', x: 668, y: 322, s: 'heat', col: 'violet', px: 20, al: 'c', at: 5 } ] },
        { k: 'tip', h: 'Two limits, two questions',
          p: 'Limit of proportionality: the greatest stress for which extension is proportional to load. Elastic limit: the greatest stress from which the body still returns to its original length. One is about a straight line, the other about recovery.',
          n: "A word for the exam. The limit of proportionality asks, is the graph still straight? The elastic limit asks, will it come back? Rubber comes back every time, and its graph is hardly ever straight." } ] },

      { t: 'Where the energy goes', sub: 'Half F x, and the missing half', s: [
        { k: 'draw', h: 'Add up thin strips',
          n: "Stretching takes work, but the force isn't steady. It starts at nothing and grows. So slice it. For one tiny bit of stretch, the work is force times that bit: one thin strip. Add up all the strips, and you have the area under the graph. For a straight line that's a triangle, half F x. For rubber it's still the area.",
          items: [
            { t: 'arrow', x1: 120, y1: 460, x2: 620, y2: 460, col: 'axis', w: 2, at: 0, hs: 10 }, { t: 'arrow', x1: 120, y1: 460, x2: 120, y2: 125, col: 'axis', w: 2, at: 0, hs: 10 },
            { t: 'text', x: 134, y: 128, s: 'force', col: 'dim', px: 18, at: 0 }, { t: 'text', x: 575, y: 486, s: 'extension', col: 'dim', px: 18, at: 0 },
            ...Array.from({ length: 12 }, (_, i) => ({ t: 'rect', x: 120 + i * 35, y: 460 - 22.9 * (i + .5), w: 35, h: 22.9 * (i + .5), col: 'violet', lw: 1.6, fill: i === 7 ? 'rgba(201,180,255,.55)' : 'rgba(201,180,255,.2)', at: i === 7 ? 3 : 4 + i * .05, dur: .5 })),
            { t: 'line', x1: 120, y1: 460, x2: 540, y2: 185, col: 'lime', w: 4, at: 1, dur: 2.5 },
            { t: 'line', x1: 540, y1: 185, x2: 540, y2: 460, col: 'dim', dash: [5, 6], w: 1.6, at: 5 }, { t: 'line', x1: 120, y1: 185, x2: 540, y2: 185, col: 'dim', dash: [5, 6], w: 1.6, at: 5 },
            { t: 'text', x: 108, y: 185, s: '$F$', col: 'rose', al: 'r', at: 5 }, { t: 'text', x: 540, y: 486, s: '$x$', col: 'gold', al: 'c', at: 5 },
            { t: 'text', x: 555, y: 300, s: '$W = \\tfrac12Fx$', col: 'violet', px: 26, at: 5 },
            { t: 'mover', x: `120+420*(0.5-0.5*cos(0.9*t))`, y: `460-275*(0.5-0.5*cos(0.9*t))`, r: 8, at: 1 },
            ceil(760, 130, 120, { at: 0 }), ...spring(820, 130, '250+110*(0.5-0.5*cos(0.9*t))', { at: 1 }),
            { t: 'arrow', x1: 820, y1: '250+110*(0.5-0.5*cos(0.9*t))', x2: 820, y2: '252+205*(0.5-0.5*cos(0.9*t))', col: 'rose', w: 4, at: 1, dur: .3 } ] },
        { k: 'eq', h: 'Energy stored', lines: ['W = \\int_0^x ks\\,ds = \\tfrac12kx^2 = \\tfrac12Fx', '\\frac{W}{AL} = \\tfrac12\\cdot\\frac{F}{A}\\cdot\\frac{x}{L}', 'u = \\tfrac12\\sigma\\varepsilon = \\frac{\\sigma^2}{2E}'], box: 2, note: 'Energy per cubic metre: the area under the stress–strain graph.',
          n: "As an integral, that's a half k x squared. Divide by the volume, A times L, and each cubic metre holds a half stress times strain." },
        { k: 'draw', h: 'Lower it gently, or just let go',
          n: "Hang a load on a wire and lower it slowly by hand. It settles at x, and it has lost m g x. But the wire has stored only half of that. Your hand was holding it back, and took the rest. Now hold the same load in the same place, and simply let go. It sails past x, down to two x, and bounces.",
          items: [
            ceil(190, 130, 160, { at: 0 }), ...spring(270, 130, `240+90*${ease(.8, 5.5)}`, { at: 0 }), block(270, `240+90*${ease(.8, 5.5)}`, { at: 0 }),
            { t: 'art', x: 270, y: `278+90*${ease(.8, 5.5)}`, paths: [{ d: 'M-52 0C-20 8 20 8 52 0C56 14 40 24 24 26L-24 26C-40 24 -56 14 -52 0Z', fill: '#e6bd98', col: '#b98a63', w: 1.6 }], at: 0, until: 3.9 },
            { t: 'line', x1: 320, y1: 240, x2: 740, y2: 240, col: 'dim', dash: [5, 6], w: 1.6, at: 0 }, { t: 'text', x: 486, y: 226, s: 'unstretched', col: 'dim', al: 'c', px: 17, at: 0 },
            { t: 'line', x1: 320, y1: 330, x2: 740, y2: 330, col: 'gold', dash: [5, 6], w: 1.6, at: 1 }, { t: 'text', x: 486, y: 315, s: '$x$', col: 'gold', al: 'c', at: 1 },
            { t: 'text', x: 222, y: 210, s: 'lost: $mgx$', col: 'rose', al: 'r', px: 19, at: 1.5 }, { t: 'text', x: 222, y: 250, s: 'stored: $\\tfrac12mgx$', col: 'violet', al: 'r', px: 19, at: 2 }, { t: 'text', x: 222, y: 290, s: 'hand: $\\tfrac12mgx$', col: 'gold2', al: 'r', px: 19, at: 3 },
            { t: 'text', x: 270, y: 490, s: 'lowered', al: 'c', col: 'dim', px: 20, at: 0 },
            ceil(700, 130, 160, { at: 4 }), ...spring(780, 130, `330-90*cos(2.4*(t-1)*(1+sign(t-1))/2)`, { at: 4 }), block(780, `330-90*cos(2.4*(t-1)*(1+sign(t-1))/2)`, { at: 4 }),
            { t: 'line', x1: 320, y1: 420, x2: 740, y2: 420, col: 'gold', dash: [5, 6], w: 1.6, at: 5 }, { t: 'text', x: 486, y: 405, s: '$2x$', col: 'gold', al: 'c', at: 5 },
            { t: 'text', x: 780, y: 490, s: 'let go', al: 'c', col: 'dim', px: 20, at: 4 } ] },
        { k: 'tip', warn: true, h: 'The missing half', wrong: 'The wire stores all the energy the load lost: $mgx$.',
          p: 'At rest the wire stores $\\tfrac12Fx = \\tfrac12mgx$. Dropped: at the lowest point $mgX = \\tfrac12kX^2$, so $X = \\dfrac{2mg}{k} = 2x$.',
          n: "So never write that the energy stored is m g x. At rest it's half of that. Drop the load and there's no hand, so all of it goes in. Then m g X equals a half k X squared, and X comes out at twice the resting stretch.", strikeAt: 1 },
        { k: 'q', q: 'Two wires of the same metal and the same length hang side by side from a ceiling, each with the same load. Wire Q has twice the diameter of wire P. The ratio of the energy stored in Q to that in P is',
          qn: 'Two wires of the same metal and length each hold the same load. Q has twice the diameter of P. What is the energy in Q, divided by the energy in P?',
          o: ['$4$', '$\\tfrac12$', '$\\tfrac14$', '$\\tfrac1{16}$'], c: 2, a: '$\\tfrac14$',
          w: ['Same $F$, so $W = \\tfrac12Fx$ goes with the extension', '$x = \\dfrac{FL}{EA}$: four times the area, a quarter of the extension', '$\\tfrac1{16}$ is the energy per cubic metre ($\\sigma^2$); Q has four times the volume. $4$ counts only the volume'],
          an: "A quarter. The force is the same, so the energy follows the extension, and four times the area gives a quarter of that. One sixteenth is for each cubic metre, and Q has four times as many." } ] },

      { t: 'Sharing a load', sub: 'Two wires, one bar', s: [
        { k: 'draw', h: 'Where does the bar stay level?',
          n: "A light bar hangs from two wires of the same size, steel on the left, copper on the right. Slide a load along it. Near the steel, the steel stretches most. Near the copper, the copper does, and copper gives more easily. Somewhere in between the bar is level. There both wires have stretched the same, so the stiffer one is holding more. That's why the spot is nearer the steel.",
          items: [
            ceil(170, 125, 620, { at: 0 }),
            bar({ x1: 240, y1: 125, x2: 240, y2: `300+66*(1-${PP})`, col: 'blue', w: 4, at: 0, dur: .6 }), bar({ x1: 720, y1: 125, x2: 720, y2: `300+110*${PP}`, col: CU, w: 4, at: 0, dur: .6 }),
            bar({ x1: 240, y1: `300+66*(1-${PP})`, x2: 720, y2: `300+110*${PP}`, col: 'ink', w: 8, at: 0, dur: .6 }),
            { t: 'text', x: 224, y: 200, s: 'steel', col: 'blue', al: 'r', at: 0 }, { t: 'text', x: 738, y: 200, s: 'copper', col: CU, at: 0 },
            block(`240+480*${PP}`, `304+66*(1-${PP})^2+110*${PP}^2`, { at: 0 }),
            { t: 'line', x1: 130, y1: 300, x2: 830, y2: 300, col: 'dim', dash: [4, 7], w: 1.4, at: 1 }, { t: 'text', x: 840, y: 300, s: 'no load', col: 'dim', px: 17, at: 1 },
            { t: 'line', x1: 420, y1: 385, x2: 420, y2: 465, col: 'gold', dash: [5, 5], w: 1.8, at: 5 }, { t: 'line', x1: 240, y1: 350, x2: 240, y2: 465, col: 'dim', dash: [4, 6], w: 1.2, at: 5 }, { t: 'line', x1: 720, y1: 350, x2: 720, y2: 465, col: 'dim', dash: [4, 6], w: 1.2, at: 5 },
            { t: 'brace', x1: 240, y1: 455, x2: 420, y2: 455, col: 'blue', at: 5 }, { t: 'brace', x1: 420, y1: 455, x2: 720, y2: 455, col: CU, at: 5 },
            { t: 'text', x: 330, y: 482, s: '3 parts', col: 'blue', al: 'c', at: 5.3 }, { t: 'text', x: 570, y: 482, s: '5 parts', col: CU, al: 'c', at: 5.3 },
            { t: 'text', x: 480, y: 518, s: 'level: $T_s : T_c = E_s : E_c = 5 : 3$', col: 'gold2', al: 'c', at: 5.3 } ] },
        { k: 'calc', h: 'The thin steel wire', q: 'A light bar hangs from a steel wire of diameter $0.50\\,\\text{mm}$ and a copper wire of diameter $1.0\\,\\text{mm}$, $0.85\\,\\text{m}$ apart and equally long. Where must a load hang for the bar to stay level? ($E$: steel $2.0\\times10^{11}$, copper $1.2\\times10^{11}\\,\\text{Pa}$)',
          qn: 'A light bar hangs from two equally long wires, zero point eight five metres apart. The steel one is half a millimetre across, the copper one a whole millimetre. Where must the load hang to keep the bar level?',
          fig: [ ceil(590, 135, 330), { t: 'line', x1: 620, y1: 135, x2: 620, y2: 330, col: 'blue', w: 3 }, { t: 'line', x1: 890, y1: 135, x2: 890, y2: 330, col: CU, w: 7 }, { t: 'line', x1: 610, y1: 334, x2: 900, y2: 334, col: 'ink', w: 7 },
            { t: 'text', x: 636, y: 230, s: 'steel', col: 'blue' }, { t: 'text', x: 874, y: 230, s: 'copper', col: CU, al: 'r' },
            block(810.6, 338, { step: 3 }), { t: 'brace', x1: 620, y1: 410, x2: 810, y2: 410, step: 3 }, { t: 'text', x: 715, y: 434, s: '$0.60\\,\\text{m}$', col: 'gold', al: 'c', step: 3 }, { t: 'brace', x1: 812, y1: 410, x2: 890, y2: 410, step: 3 }, { t: 'text', x: 852, y: 434, s: '$0.25\\,\\text{m}$', col: 'gold', al: 'c', step: 3 } ],
          steps: [
            { s: 'Level: same $x$, same $L$, so $\\dfrac{T_s}{E_sA_s} = \\dfrac{T_c}{E_cA_c}$', why: 'equal strains', n: 'Level means equal extensions on equal lengths, so equal strains. Strain is tension over E A.' },
            { s: '$\\dfrac{T_s}{T_c} = \\dfrac{2.0}{1.2}\\times\\left(\\dfrac{0.50}{1.0}\\right)^2 = \\dfrac{5}{12}$', why: 'area goes as diameter squared', n: "So the tensions are in the ratio of E A. Steel wins on E by five to three. But it has half the diameter, so a quarter of the area. Five to twelve: here the steel holds less." },
            { s: '$T_sd_s = T_cd_c$, so $\\dfrac{d_s}{d_c} = \\dfrac{12}{5}$', why: 'moments about the load', n: 'Take moments about the load. Less tension needs more distance, so the distances are twelve to five.' },
            { s: '$d_s = \\dfrac{12}{17}\\times0.85 = 0.60\\,\\text{m}$ from the steel', why: 'twelve parts out of seventeen', n: "Twelve parts of seventeen: zero point six metres from the steel, closer to the copper. Steel is the stiffer metal. This copper is the stiffer wire." } ] },
        { k: 'q', q: 'A spring of spring constant $k$ is cut into two equal halves, and the halves are then used side by side to hold one load. Their combined spring constant is',
          qn: 'A spring with constant k is cut in half, and the two halves are used side by side. What is their combined spring constant?',
          o: ['$k$', '$2k$', '$4k$', '$\\tfrac{k}{2}$'], c: 2, a: '$4k$',
          w: ['Half the length: each half has spring constant $2k$', 'Side by side the constants add: $2k + 2k = 4k$', '$2k$ stops after one of the two steps; $k$ thinks nothing has changed. End to end: $\\dfrac1{2k} + \\dfrac1{2k} = \\dfrac1k$, the old spring'],
          an: "Four k. Each half is twice as stiff, because the same force has half the coils to stretch. Side by side, they add. End to end, the reciprocals add, and you get the old spring back." } ] },

      { t: 'Down to the atoms', sub: 'Why solids are springy, and why metals flow', s: [
        { k: 'draw', h: 'Two neighbouring atoms',
          n: "Why should steel behave like a spring at all? Look at two neighbouring atoms. A little too far apart, they attract. Too close, and they push apart, hard. In between, at r nought, the force is zero, and that's where they sit. Nudge them and they come back. Now look at the curve near r nought. It's almost a straight line, and that straight piece is Hooke's law.",
          items: [
            { t: 'arrow', x1: 110, y1: GY(0), x2: 676, y2: GY(0), col: 'axis', w: 2, hs: 10, at: 0.5 }, { t: 'arrow', x1: 110, y1: 480, x2: 110, y2: 118, col: 'axis', w: 2, hs: 10, at: 0.5 },
            { t: 'path', pts: Array.from({ length: 91 }, (_, i) => { const r = .966 + .734 * (i / 90) ** 1.5; return [GX(r), GY(12 * (r ** -13 - r ** -7))]; }), col: 'blue', w: 4, at: 1, dur: 2.5 },
            { t: 'text', x: 98, y: 134, s: 'force', col: 'dim', al: 'r', px: 18, at: 0.5 }, { t: 'text', x: 690, y: 325, s: 'separation $r$', col: 'dim', px: 18, at: 0.5 },
            { t: 'text', x: 360, y: 425, s: 'attract', col: 'rose', px: 19, at: 2 }, { t: 'text', x: 190, y: 190, s: 'repel', col: 'gold', px: 19, at: 3 },
            { t: 'circle', x: GX(1), y: GY(0), r: 5, fill: 'ink', col: 'ink', at: 4 }, { t: 'text', x: 198, y: 302, s: '$r_0$', at: 4, px: 22 },
            { t: 'circle', x: 560, y: 200, r: 36, fill: 'rgba(140,200,255,.35)', col: 'blue', at: 1 },
            { t: 'circle', x: `690+1000*(${RR}-1)`, y: 200, r: 36, fill: 'rgba(140,200,255,.35)', col: 'blue', at: 1 },
            { t: 'arrow', x1: `690+1000*(${RR}-1)`, y1: 200, x2: `690+1000*(${RR}-1)+28*${FR}`, y2: 200, col: 'rose', w: 4, at: 1, dur: .3 },
            { t: 'mover', x: `110+(${RR}-0.9)*700`, y: `130+(5-${FR})/9*350`, r: 8, at: 1 },
            { t: 'line', x1: GX(.957), y1: GY(72 * .043), x2: GX(1.05), y2: GY(-72 * .05), col: 'lime', w: 3, dash: [8, 6], at: 7 }, { t: 'text', x: 236, y: 255, s: "straight here: Hooke's law", col: 'lime', px: 19, at: 7 } ] },
        { k: 'eq', h: 'From one bond to a block of steel', lines: ['\\sigma = \\frac{k_a\\,\\Delta r}{r_0^2}, \\qquad \\varepsilon = \\frac{\\Delta r}{r_0}', 'E = \\frac{\\sigma}{\\varepsilon} = \\frac{k_a}{r_0}', 'k_a = Er_0 = (2.0\\times10^{11})(2.5\\times10^{-10}) = 50\\,\\text{N m}^{-1}'], box: 1, note: '$k_a$: stiffness of one bond, the steepness of the curve at $r_0$. Atoms on a cubic grid.',
          n: "Put atoms on a cubic grid. Each bond serves a square of side r nought. Stress over strain gives E as the bond's stiffness over the spacing. Put numbers in, and one bond comes out at fifty newtons per metre. That's a soft spring from the lab drawer. There are just a great many of them." },
        { k: 'draw', h: 'Why metals give way early',
          n: "From that curve, you'd expect a perfect metal to hold until the stress was about a tenth of E. Real ones give way near a thousandth. The culprit is a flaw in the stacking, called a dislocation. The top layer doesn't have to slide all at once. Atoms hop over one at a time, like moving a heavy rug by pushing a wrinkle along it. That's what was happening while the copper flowed.",
          items: [
            ...Array.from({ length: 10 }, (_, i) => [0, 1, 2].map(r => ({ t: 'circle', x: 150 + i * 62, y: 350 + r * 58, r: 23, fill: 'rgba(227,154,106,.28)', col: CU, w: 2, at: 0, dur: .6 }))).flat(),
            ...Array.from({ length: 10 }, (_, i) => { const T = '(t-10*floor(t/10))', a = .8 + (9 - i) * .7, r = ramp(a, +(a + .7).toFixed(2), T); return [0, 1].map(q => ({ t: 'circle', x: `150+${i * 62}+62*${r}`, y: 292 - q * 58, r: 23, fill: 'rgba(232,189,98,.5)', col: 'gold', w: 2, at: 2, dur: .5 })); }).flat(),
            ...Array.from({ length: 10 }, (_, i) => [0, 1].map(q => ({ t: 'circle', x: 150 + i * 62, y: 292 - q * 58, r: 23, fill: 'rgba(227,154,106,.28)', col: CU, w: 2, at: 0, until: 2, dur: .6 }))).flat(),
            { t: 'arrow', x1: 150, y1: 180, x2: 420, y2: 180, col: 'rose', w: 4, at: 3 }, { t: 'text', x: 150, y: 150, s: 'the pull slides this half along', col: 'rose', px: 18, at: 3 },
            { t: 'line', x1: 110, y1: 321, x2: 790, y2: 321, col: 'dim', dash: [6, 7], w: 1.6, at: 2 },
            { t: 'text', x: 850, y: 190, s: 'perfect', col: 'dim', al: 'c', px: 18, at: 0 }, { t: 'text', x: 850, y: 242, s: '$\\dfrac{E}{10}$', col: 'lime', al: 'c', px: 24, at: 0.5 }, { t: 'text', x: 850, y: 370, s: 'real', col: 'dim', al: 'c', px: 18, at: 1 }, { t: 'text', x: 850, y: 422, s: '$\\dfrac{E}{1000}$', col: 'rose', al: 'c', px: 24, at: 1 } ] } ] },

      { t: 'The wire that snaps itself, solved', sub: 'Olympiad corner and exam practice', s: [
        { k: 'draw', h: 'What each point has to hold',
          n: "Back to our wire. Pick a point at height y above the bottom end. All it has to hold is the wire below it. Near the bottom, that's almost nothing. At the top, it's everything. So the tension grows steadily, rho A g y. Divide by A for the stress, and the area cancels. Twice the steel, but twice the weight to hold.",
          items: [
            ceil(190, 128, 160, { at: 0 }), { t: 'rect', x: 245, y: 128, w: 50, h: 350, col: 'blue', at: 0 },
            ...[252, 259, 266, 273, 280, 287].map(x => bar({ x1: x, y1: 473, x2: x, y2: `482-350*${CUT}`, col: '#a8705f', w: 7.4, at: 1, dur: .2 })),
            bar({ x1: 235, y1: `478-350*${CUT}`, x2: 305, y2: `478-350*${CUT}`, col: 'gold', w: 4, at: 1, dur: .3 }),
            bar({ x1: 205, y1: 478, x2: 205, y2: `478-350*${CUT}`, col: 'gold', w: 2, at: 1, dur: .3 }), bar({ x1: 196, y1: 478, x2: 214, y2: 478, col: 'gold', w: 2, at: 1 }), bar({ x1: 196, y1: `478-350*${CUT}`, x2: 214, y2: `478-350*${CUT}`, col: 'gold', w: 2, at: 1, dur: .3 }),
            { t: 'text', x: 186, y: 440, s: '$y$', col: 'gold', al: 'r', at: 1, px: 24 }, { t: 'text', x: 320, y: 452, s: 'the weight below', col: 'rose', px: 19, at: 2 },
            { t: 'arrow', x1: 540, y1: 478, x2: 880, y2: 478, col: 'axis', w: 2, hs: 10, at: 3 }, { t: 'arrow', x1: 540, y1: 478, x2: 540, y2: 112, col: 'axis', w: 2, hs: 10, at: 3 },
            { t: 'text', x: 554, y: 116, s: 'height', col: 'dim', px: 18, at: 3 }, { t: 'text', x: 880, y: 503, s: 'tension', col: 'dim', px: 18, al: 'r', at: 3 },
            { t: 'line', x1: 540, y1: 478, x2: 840, y2: 128, col: 'rose', w: 4, at: 3, dur: 2.5 }, { t: 'mover', x: `540+300*${CUT}`, y: `478-350*${CUT}`, r: 8, at: 1, until: null },
            { t: 'text', x: 716, y: 330, s: '$T = \\rho Agy$', col: 'rose', px: 24, at: 5 }, { t: 'text', x: 716, y: 390, s: '$\\sigma = \\dfrac{T}{A} = \\rho gy$', col: 'gold2', px: 24, at: 6 } ] },
        { k: 'calc', h: 'How long, and how stretched?', q: 'A uniform steel wire hangs from its top end. Steel breaks at $4.0\\times10^{8}\\,\\text{Pa}$; $\\rho = 7800\\,\\text{kg m}^{-3}$, $E = 2.0\\times10^{11}\\,\\text{Pa}$, $g = 9.81\\,\\text{m s}^{-2}$. Find the greatest length it can have, and its extension then. (Take Hooke\'s law to hold throughout.)',
          qn: "A uniform steel wire hangs from its top end. It breaks at four times ten to the eight pascals. Find the greatest length it can have, and how far it has stretched by then.",
          fig: [ ceil(690, 130, 120), { t: 'rect', x: 730, y: 130, w: 40, h: 330, col: 'blue' }, { t: 'rect', x: 730, y: 290, w: 40, h: 18, col: 'gold', fill: 'rgba(232,189,98,.5)', step: 2 }, { t: 'text', x: 784, y: 299, s: '$dy$', col: 'gold', step: 2 }, { t: 'brace', x1: 706, y1: 300, x2: 706, y2: 460, step: 2 }, { t: 'text', x: 694, y: 380, s: '$y$', al: 'r', step: 2 }, { t: 'text', x: 784, y: 145, s: '$\\rho gL$', col: 'rose', step: 0 } ],
          steps: [
            { s: 'Breaks at the top first: $\\rho gL = \\sigma_{\\max}$', why: 'the top holds everything', n: 'The stress is greatest at the top, rho g L. Set that equal to the breaking stress.' },
            { s: '$L = \\dfrac{4.0\\times10^{8}}{(7800)(9.81)} = 5.23\\times10^{3}\\,\\text{m}$', why: 'no area in it', n: 'About five thousand two hundred and thirty metres. No area in it anywhere.' },
            { s: 'A slice $dy$ stretches by $\\dfrac{\\sigma}{E}\\,dy = \\dfrac{\\rho gy}{E}\\,dy$', why: 'strain differs all along the wire', n: "The strain changes along the wire, so you can't just use one. Take a thin slice at height y. It stretches by rho g y over E, times d y." },
            { s: '$\\Delta L = \\displaystyle\\int_0^L \\frac{\\rho gy}{E}\\,dy = \\dfrac{\\rho gL^2}{2E} = 5.23\\,\\text{m}$', why: 'half of what the full load at the bottom would do', n: 'Add the slices from zero to L: rho g L squared over two E. Five point two metres, on a five kilometre wire.' } ] },
        { k: 'draw', h: 'Heat a rod that cannot grow',
          n: "One more that Olympiads love. Heat a steel rod by forty kelvin, and left alone it would grow by alpha L theta. Put it between solid walls, and they squash it back by exactly that. So the strain is alpha theta, and the stress is E alpha theta. No length in it. No area either. That's about ninety six million pascals, and it's why bridges have gaps.",
          items: [
            { t: 'rect', x: 180, y: 150, w: 480, h: 56, col: 'blue', fill: 'rgba(140,200,255,.18)', at: 0 },
            { t: 'rect', x: 662, y: 150, w: 70, h: 56, col: 'gold', fill: 'rgba(232,189,98,.3)', at: 1, dur: 1.6 }, { t: 'text', x: 746, y: 178, s: '$\\alpha L\\theta$', col: 'gold', px: 24, at: 1.5 }, { t: 'text', x: 420, y: 178, s: 'free to grow', col: 'ink', al: 'c', px: 19, at: 0 },
            ...[0, 1].map(i => ({ t: 'art', x: i ? 662 : 178, y: 290, flip: !!i, paths: [{ d: 'M0 -40V110' + Array.from({ length: 8 }, (_, j) => `M0 ${-36 + j * 19}l-16 12`).join(''), col: 'ink', w: 3.4 }], at: 2 })),
            { t: 'rect', x: 180, y: 296, w: 480, h: 56, col: 'blue', fill: 'rgba(246,165,138,.3)', at: 2 }, { t: 'text', x: 420, y: 324, s: 'held: strain $\\alpha\\theta$', al: 'c', px: 20, at: 3 },
            { t: 'arrow', x1: '60+10*sin(3*t)', y1: 324, x2: '150+10*sin(3*t)', y2: 324, col: 'rose', w: 5, at: 2.5 }, { t: 'arrow', x1: '780-10*sin(3*t)', y1: 324, x2: '690-10*sin(3*t)', y2: 324, col: 'rose', w: 5, at: 2.5 },
            { t: 'text', x: 420, y: 446, s: '$\\sigma = E\\alpha\\theta$', col: 'gold2', al: 'c', px: 32, at: 3.5 }, { t: 'text', x: 440, y: 492, s: '$(2.0\\times10^{11})(1.2\\times10^{-5})(40) = 9.6\\times10^{7}\\,\\text{Pa}$', col: 'dim', al: 'c', px: 20, at: 6 } ] },
        { k: 'tip', oly: true, h: 'It gets thinner too',
          p: "Poisson's ratio $\\nu$: sideways shrink ÷ lengthways stretch. Two sideways directions, so $\\dfrac{\\Delta V}{V} = \\varepsilon(1 - 2\\nu)$. Most metals: $\\nu \\approx 0.3$, so the volume grows a little. Rubber: $\\nu \\approx 0.5$, and it hardly changes.",
          n: "A stretched wire also gets thinner. Sideways shrink over lengthways stretch is Poisson's ratio, nu. The volume grows by the strain times one minus two nu. For rubber nu is a half, so the volume stays put." },
        { k: 'q', q: 'Steel rods X and Y are each clamped between rigid walls and warmed by the same amount. Y is twice as long and has twice the cross-sectional area. Compared with X, rod Y has',
          qn: 'Two steel rods are clamped between walls and warmed by the same amount. Y has twice the length and twice the area of X. Compare the stress, and the force on the walls.',
          o: ['twice the stress, twice the force', 'the same stress, the same force', 'the same stress, twice the force', 'half the stress, the same force'], c: 2, a: 'The same stress, twice the force',
          w: ['$\\sigma = E\\alpha\\theta$: no $L$ and no $A$', 'Force $= \\sigma A$: twice the area, twice the force', '"Half the stress" keeps the force fixed, as if a load were hanging on it'],
          an: "The same stress, twice the force. E alpha theta has no length and no area in it. The force is stress times area, so it doubles. Half the stress is for a fixed load, and nobody fixed the force here." },
        { k: 'xq', ctx: "In an experiment, loads are hung from a long thin steel wire beside an identical wire carrying a fixed load. The test wire is $2.40\\,\\text{m}$ long and $0.60\\,\\text{mm}$ in diameter. A graph of load against extension is a straight line of gradient $2.33\\times10^{4}\\,\\text{N m}^{-1}$.",
          ctxn: 'Loads are hung from a steel wire, two point four metres long and zero point six millimetres across, beside an identical wire with a fixed load. The graph of load against extension is straight, with gradient two point three three times ten to the four newtons per metre.',
          parts: [
            { q: 'State two sources of error that the second wire removes.', qn: 'State two errors that the second wire removes.', m: 2, a: ['B1 The support sags, and both wires drop together', 'B1 The temperature changes, and both wires expand equally'], an: 'One for the support sagging: both wires drop together. One for a change of temperature: both lengthen equally.' },
            { q: 'Calculate the Young modulus of the steel.', qn: 'Calculate the Young modulus.', m: 3, a: ['M1 Gradient $= \\dfrac{EA}{L}$', 'M1 $A = \\pi(3.0\\times10^{-4})^2 = 2.83\\times10^{-7}\\,\\text{m}^2$', 'A1 $E = \\dfrac{(2.33\\times10^{4})(2.40)}{2.83\\times10^{-7}} = 1.98\\times10^{11}\\,\\text{Pa}$'], w: 'Using the diameter in the area loses the second M1 and the A1.', an: 'One mark for gradient equals E A over L, one for the area from the radius. Then E is one point nine eight times ten to the eleven pascals.' },
            { q: 'Find the energy stored when the extension is $2.0\\,\\text{mm}$.', qn: 'Find the energy stored at two millimetres.', m: 2, a: ['M1 $W = \\tfrac12kx^2 = \\tfrac12(2.33\\times10^{4})(2.0\\times10^{-3})^2$', 'A1 $W = 4.7\\times10^{-2}\\,\\text{J}$'], an: 'A half k x squared, with x in metres. Zero point zero four seven joules.' } ] },
        { k: 'sum', p: ['$\\sigma = \\dfrac FA$, $\\varepsilon = \\dfrac xL$, $E = \\dfrac\\sigma\\varepsilon$; a wire is a spring with $k = \\dfrac{EA}{L}$', 'Straight, then elastic, then flowing; unloading runs parallel to the first line', 'Stored: $\\tfrac12Fx$, or $\\tfrac12\\sigma\\varepsilon$ per cubic metre, never $mgx$', 'Stiffness is the slope at $r_0$; flow is dislocations moving', 'Tension changes along a wire? Slice it, and add the slices'],
          n: "Stress and strain take the size out, and E is what's left. A wire is a spring with constant E A over L. It stores half F x, and the other half went to your hand. Stiffness comes from the slope at r nought. And when the tension changes along the wire, cut it into slices and add them up." } ] },
    ],
  });
})();
