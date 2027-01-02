// BPhO Round 2, 7.2: Quantum atoms and uncertainty. Video lesson script (format: beyond/FORMAT.md section 7).
// Colours: electrons and their waves gold, pull and nuclei rose, kinetic cost lime, sizes blue, photons violet.
(function () {
  const PI = Math.PI, f1 = x => +x.toFixed(1), f3 = x => +x.toFixed(4);
  const loop = T => `(t-${T}*floor(t/${T}))`;
  // the classical electron: r falls as (1 - s)^(1/3) and it turns faster and faster, then it is gone
  const spiral = (cx, cy, R, turns, T, hold) => { const u = `(${loop(T + hold)}/${T})`, s = `((1+${u}-abs(${u}-1))/2)`, r = `(${R}*(1.0001-${s})^0.3333)`, a = `(${f3(turns * 2 * PI)}*(1-sqrt(1.0001-${s})))`; return { x: `${cx}+${r}*cos${a}`, y: `${cy}-${r}*sin${a}` }; };
  const SP = spiral(300, 310, 165, 5, 6, 1.6);
  // a wave drawn round a ring: n wavelengths in one turn
  const ring = (cx, cy, R, n, a, end = 360, N = 220) => Array.from({ length: N + 1 }, (_, i) => { const d = end * i / N * PI / 180, r = R + a * Math.sin(n * d); return [f1(cx + r * Math.cos(d)), f1(cy - r * Math.sin(d))]; });
  const runner = (cx, cy, R, n, a, w) => ({ t: 'mover', x: `${cx}+(${R}+${a}*sin(${n}*${w}*t))*cos(${w}*t)`, y: `${cy}-(${R}+${a}*sin(${n}*${w}*t))*sin(${w}*t)`, r: 8, col: 'ink' });
  // the lowest state of a neutron above a mirror, from Airy's equation: height in micrometres, chance
  const AIRY = (() => { const P = []; let y = 0, v = 1, x = 0; const h = .002; while (x < 6.2) { v += (x + h / 2 - 2.338107) * (y + v * h / 2) * h; y += v * h; x += h; P.push([x * 5.87, y * y]); } const m = Math.max(...P.map(p => p[1])); return P.filter((_, i) => i % 50 === 0).map(p => [p[0], p[1] / m]); })();
  // an X-ray spectrum from a molybdenum target: smooth part from l0 (pm), with or without the two lines
  const spec = (l0, A, lines, X, Y) => { const xs = []; for (let i = 0; i <= 90; i++) xs.push(l0 + (190 - l0) * (i / 90) ** 1.5); let q = xs; if (lines) q = xs.filter(x => !(x > 61.8 && x < 64.6) && !(x > 69.6 && x < 72.4)).concat([61.9, 63.2, 64.5, 69.7, 71, 72.3]).sort((a, b) => a - b); return q.map(x => [f1(X(x)), f1(Y(lines && x === 63.2 ? 1.6 : lines && x === 71 ? 2.6 : A * (x - l0) / x ** 3))]); };
  const SX = x => 110 + x * 3.4, SY = y => 460 - y * 118;
  // the needle of a tunnelling microscope, sweeping over a row of atoms
  const sw = `(150+620*(${loop(9)}/9))`, amp = `exp(1.6*(cos(${f3(2 * PI / 124)}*(${sw}-212))-1))`;

  BVL.add('b2-7-2', {
    title: 'Quantum atoms: what a small space costs',
    intro: 'Why has your body not collapsed in a flash of light? One idea, that a small space costs energy, gives the size of atoms, the colour of a dye, a neutron that floats above a mirror and an X-ray that counts protons.',
    chapters: [
      { t: 'You should be gone by now', sub: 'The atom that cannot exist', s: [
        { k: 'draw', h: 'Sixteen million-millionths of a second',
          n: "Here's an electron going round a proton, held in by the pull, like a planet. Except that an electron has charge, and a charge going round in a circle gives off light. Light costs energy. So it drops inwards, goes faster, gives off more, and drops again. Do the sum, and it hits the proton after sixteen million-millionths of a second. Every atom in you should have gone, in one flash. You seem fine. So what's holding the electron out?",
          items: [
            { t: 'circle', x: 300, y: 310, r: 13, fill: 'rose', col: 'rose', at: 0 }, { t: 'text', x: 322, y: 342, s: 'proton', col: 'rose', px: 18, at: 0 },
            { t: 'circle', x: 300, y: 310, r: 165, col: 'dim', dash: [6, 8], at: 0 }, { t: 'mover', x: '300+165*cos(1.6*t)', y: '310-165*sin(1.6*t)', r: 9, col: 'gold', at: 0, until: 3 },
            { t: 'mover', ...SP, r: 9, trail: 1.6, col: 'gold', at: 3 },
            { t: 'text', x: 730, y: 190, s: 'it goes in a circle', al: 'c', px: 22, at: 1 }, { t: 'arrow', x1: 730, y1: 212, x2: 730, y2: 246, col: 'dim', at: 1 }, { t: 'text', x: 730, y: 270, s: 'so it gives off light', al: 'c', px: 22, col: 'violet', at: 1.5 }, { t: 'arrow', x1: 730, y1: 292, x2: 730, y2: 326, col: 'dim', at: 3 }, { t: 'text', x: 730, y: 350, s: 'so it falls in', al: 'c', px: 22, at: 3 },
            { t: 'text', x: 730, y: 430, s: '$1.6\\times10^{-11}\\,\\text{s}$', al: 'c', px: 32, col: 'gold', at: 4 } ] },
        { k: 'pts', h: 'By the end of this lesson you can', at: [1, 1.3, 1.6, 2, 2.4],
          p: ['Find the wavelength of anything, fast or slow', 'Scale Bohr\'s atom to strange atoms', 'Use a box for real electrons', 'Estimate a ground state from $\\Delta x\\,\\Delta p$', 'Name a metal from one X-ray line'],
          n: "Nothing pushes it out. The answer's stranger: being in a small place costs energy. By the end you'll turn that one sentence into the size of an atom, the colour of a dye, and a neutron that floats on nothing." } ] },

      { t: 'Everything is a wave', sub: 'And it has to fit', s: [
        { k: 'eq', h: 'One wavelength rule, three energy rules', lines: ['\\lambda = \\frac hp', '\\text{slow: } p = \\sqrt{2mK} \\qquad \\text{photon: } p = \\frac Ec', '\\text{anything: } (pc)^2 = K\\,(K+2mc^2)'], box: 0, at: [0, 1, 3], note: 'Slow electrons through $V$ volts: $\\lambda = \\dfrac{1.23\\,\\text{nm}}{\\sqrt V}$',
          n: "Wavelength is h over p, for everything. What changes is how p goes with energy. For slow things, root two m K. For photons, E over c. And the last line works for anything at any speed. Use it once K isn't tiny next to m c squared." },
        { k: 'q', q: 'An electron, a neutron and a photon all have $\\lambda = 0.10\\,\\text{nm}$, the gap between atoms. Which needs the least kinetic energy?',
          qn: 'An electron, a neutron and a photon all have the same wavelength: a tenth of a nanometre, the gap between atoms. Which has the least energy?',
          o: ['the photon', 'the electron', 'the neutron', 'all the same'], c: 2, a: 'The neutron: $0.08\\,\\text{eV}$',
          fig: [ ...[['photon', 'violet', 200], ['electron', 'gold', 300], ['neutron', 'blue', 400]].flatMap(([n, c, y]) => [{ t: 'graph', x: 715, y: y - 30, w: 190, h: 60, xr: [0, 4], yr: [-1, 1], acol: 'grid', fns: [{ f: 'sin(6.2832*x)', col: c }] }, { t: 'text', x: 704, y, s: n, al: 'r', px: 20, col: c }]), { t: 'brace', x1: 715, y1: 452, x2: 762.5, y2: 452 }, { t: 'text', x: 776, y: 454, s: 'same $\\lambda$', px: 19 } ],
          w: ['Same $\\lambda$, so the same $p$', '$K = \\dfrac{p^2}{2m}$: the heavy one needs least', 'Photon $12\\,400\\,\\text{eV}$, electron $151\\,\\text{eV}$, neutron $0.08\\,\\text{eV}$'],
          an: "The neutron, by far. Same wavelength, same momentum, and p squared over two m is smallest for the heavy one. It's about the energy of warm water. So neutrons from a reactor, cooled in water, are just right for looking at crystals." },
        { k: 'draw', h: 'Bend the wave round the nucleus',
          n: "Now send an electron wave round a nucleus. On the left, exactly four wavelengths fit, so it meets itself in step, and it lasts. On the right, three point six. It comes back out of step, and after a few turns it has wiped itself out. So two pi r must be a whole number of wavelengths. That's Bohr's rule: m v r is n h bar.",
          items: [
            { t: 'circle', x: 250, y: 290, r: 10, fill: 'rose', col: 'rose', at: 0 }, { t: 'circle', x: 250, y: 290, r: 120, col: 'dim', dash: [5, 7], at: 0 }, { t: 'path', pts: ring(250, 290, 120, 4, 24), col: 'gold', w: 3.4, at: 1, dur: 2 }, { ...runner(250, 290, 120, 4, 24, .9), at: 1.5 }, { t: 'text', x: 250, y: 462, s: '$4\\lambda$: in step', al: 'c', px: 22, col: 'gold', at: 1 },
            { t: 'circle', x: 620, y: 290, r: 10, fill: 'rose', col: 'rose', at: 2 }, { t: 'circle', x: 620, y: 290, r: 120, col: 'dim', dash: [5, 7], at: 2 }, { t: 'path', pts: ring(620, 290, 120, 3.6, 24), col: 'red', w: 3.4, at: 2, dur: 2 }, { t: 'path', pts: ring(620, 290, 120, 3.6, 24, 720, 360).slice(180), col: 'red', w: 1.6, at: 3, dur: 2 }, { t: 'text', x: 620, y: 462, s: '$3.6\\lambda$: cancels', al: 'c', px: 22, col: 'red', at: 2.5 },
            { t: 'text', x: 862, y: 230, s: '$2\\pi r = n\\lambda$', al: 'c', px: 24, at: 4 }, { t: 'text', x: 862, y: 300, s: '$mvr = n\\hbar$', al: 'c', px: 26, col: 'gold', at: 5 } ] } ] },

      { t: 'Strange atoms in ten seconds', sub: 'Scale, do not derive', s: [
        { k: 'eq', h: 'Bohr, as scalings', lines: ['r_n = 0.0529\\,\\text{nm}\\times\\frac{n^2}{Z}\\times\\frac{m_e}{m}', 'E_n = -13.6\\,\\text{eV}\\times\\frac{Z^2}{n^2}\\times\\frac{m}{m_e}'], at: [1, 2], note: 'For one particle of mass $m$ going round. With two or more electrons it fails: they push on each other.',
          n: "You can derive these, so here's how to use them. More charge in the nucleus pulls the orbit in. A heavier particle has a shorter wave, so its orbit is smaller too, and its energy is bigger by the same factor. Now any strange atom takes ten seconds." },
        { k: 'calc', h: 'A muon goes to gold', q: 'A muon has an electron\'s charge and $207$ times its mass. Find its smallest orbit round a gold nucleus ($Z = 79$, $A = 197$). Is the answer sensible?',
          qn: 'A muon is like an electron, but two hundred and seven times heavier. A gold nucleus catches one. How big is its smallest orbit, by Bohr? And can you believe it?',
          fig: [ { t: 'circle', x: 750, y: 300, r: 140, col: 'rose', fill: 'rgba(246,165,138,.16)', w: 3, step: 1 }, { t: 'text', x: 750, y: 464, s: 'gold nucleus, $7.0\\,\\text{fm}$', al: 'c', px: 20, col: 'rose', step: 1 }, { t: 'circle', x: 750, y: 300, r: 65, col: 'gold', dash: [6, 6], step: 0 }, { t: 'mover', x: '750+65*cos(2*t)', y: '300-65*sin(2*t)', r: 9, col: 'gold', step: 0 }, { t: 'text', x: 750, y: 302, s: '$3.2\\,\\text{fm}$', al: 'c', px: 20, col: 'gold', step: 0 } ],
          steps: [
            { s: '$r = \\dfrac{0.0529\\,\\text{nm}}{79\\times207} = 3.2\\,\\text{fm}$', why: 'divide by the charge and by the mass', n: 'Divide the hydrogen radius by seventy nine, and again by two hundred and seven. That makes three point two femtometres.' },
            { s: '$R = 1.2\\times197^{1/3} = 7.0\\,\\text{fm}$', why: 'size of the nucleus', n: 'But the gold nucleus itself has a radius of seven femtometres.' },
            { s: 'The orbit is inside the nucleus', why: 'the pull is no longer $\\propto 1/r^2$', n: "So the orbit is inside the nucleus, where the pull isn't one over r squared any more. Bohr's formula has no business there." },
            { s: 'Measured photon energies fall well below Bohr\'s', why: 'the gap tells you the size of the nucleus', n: "And that's useful. The real photons have much less energy than Bohr says, and the difference tells you how big the nucleus is. A wrong answer became a ruler." } ] },
        { k: 'q', q: 'A $\\text{He}^+$ ion has one electron and $Z = 2$. Compared with hydrogen, its ground state has',
          qn: 'A helium ion has just one electron, and Z is two. Compared with hydrogen, what are its radius and its binding energy?',
          o: ['$\\tfrac12$ the radius, $2\\times$ the energy', '$\\tfrac14$ the radius, $2\\times$ the energy', '$2\\times$ the radius, $4\\times$ the energy', '$\\tfrac12$ the radius, $4\\times$ the energy'], c: 3, a: 'Half the radius, four times the energy',
          fig: [ { t: 'circle', x: 680, y: 300, r: 90, col: 'gold', dash: [5, 6] }, { t: 'circle', x: 680, y: 300, r: 7, fill: 'rose', col: 'rose' }, { t: 'mover', x: '680+90*cos(1.2*t)', y: '300-90*sin(1.2*t)', r: 8, col: 'gold' }, { t: 'text', x: 680, y: 420, s: 'H', al: 'c', px: 22 }, { t: 'circle', x: 870, y: 300, r: 45, col: 'gold', dash: [5, 6] }, { t: 'circle', x: 870, y: 300, r: 11, fill: 'rose', col: 'rose' }, { t: 'mover', x: '870+45*cos(4.8*t)', y: '300-45*sin(4.8*t)', r: 8, col: 'gold' }, { t: 'text', x: 870, y: 420, s: '$\\text{He}^+$', al: 'c', px: 22 } ],
          w: ['$r \\propto 1/Z$: half', '$E \\propto Z^2$: twice the charge at half the distance, so $4\\times$', '$54.4\\,\\text{eV}$ to remove it'],
          an: 'Half the radius, four times the energy. Twice the charge, at half the distance. Each gives you a factor of two.' } ] },

      { t: 'The particle in a box', sub: 'Waves between walls', s: [
        { k: 'draw', h: 'Only these waves fit',
          n: "Forget the nucleus. Put an electron between two hard walls. The wave must be zero at each wall, like a guitar string. So one half wave fits, or two, or three, or four. Each level's drawn at the height of its energy. Notice what isn't there: a level at zero. No wave means no electron. A trapped particle can never sit still.",
          items: [
            { t: 'qbox', cx: 300, cy: 315, w: 380, hh: 350, lev: 4, speed: 2.2, at: 1 },
            { t: 'text', x: 735, y: 160, s: '$L = n\\,\\dfrac\\lambda2$', al: 'c', px: 26, at: 3 }, { t: 'text', x: 735, y: 262, s: '$p = \\dfrac{nh}{2L}$', al: 'c', px: 26, at: 4 }, { t: 'text', x: 735, y: 372, s: '$E_n = \\dfrac{n^2h^2}{8mL^2}$', al: 'c', px: 30, col: 'gold', at: 4.5 }, { t: 'text', x: 735, y: 476, s: 'no $n = 0$', al: 'c', px: 24, col: 'rose', at: 5.5 } ] },
        { k: 'calc', h: 'Why is a dye coloured?', q: 'Six electrons run freely along a dye molecule that acts as a box of length $1.10\\,\\text{nm}$. Each level holds two. Which wavelength does it absorb? Take $hc = 1240\\,\\text{eV nm}$.',
          qn: 'Six electrons run freely along a dye molecule. Treat it as a box one point one nanometres long. Each level holds two electrons. Which wavelength does it absorb?',
          fig: [ ...[1, 2, 3, 4].map(n => ({ t: 'line', x1: 640, y1: 450 - 17 * n * n, x2: 830, y2: 450 - 17 * n * n, col: n < 4 ? 'ink' : 'dim', w: 3, step: 0 })), ...[1, 2, 3, 4].map(n => ({ t: 'text', x: 850, y: 450 - 17 * n * n, s: `$n = ${n}$`, px: 19, step: 0 })), ...[1, 2, 3].flatMap(n => [700, 770].map(x => ({ t: 'circle', x, y: 450 - 17 * n * n, r: 8, fill: 'gold', col: 'gold', step: 0 }))), { t: 'arrow', x1: 735, y1: 292, x2: 735, y2: 184, col: 'violet', w: 4, step: 1 }, { t: 'text', x: 750, y: 240, s: '$7$ units', px: 20, col: 'violet', step: 1 } ],
          steps: [
            { s: 'Full: $n = 1, 2, 3$. First empty: $n = 4$', why: 'two in each level, from the bottom', n: 'Fill from the bottom, two in each. So three levels are full, and the fourth is empty.' },
            { s: '$\\Delta E = (4^2-3^2)\\dfrac{h^2}{8mL^2}$', why: 'the cheapest jump is the smallest', n: 'The cheapest jump is from three to four. Sixteen minus nine makes seven units.' },
            { s: '$\\dfrac{h^2}{8mL^2} = 0.312\\,\\text{eV}$', why: 'with the electron mass, in eV', n: 'One unit, h squared over eight m L squared, is nought point three one two electronvolts.' },
            { s: '$\\Delta E = 2.18\\,\\text{eV},\\quad\\lambda = 569\\,\\text{nm}$', why: '$1240/2.18$', n: 'Seven of those is two point one eight electronvolts. That is five hundred and sixty nine nanometres, yellow green. Take that out of white light, and the dye looks purple.' } ] },
        { k: 'q', q: 'The molecule is made longer, with the same six electrons. The light it absorbs moves',
          qn: 'Now make that molecule longer, with the same six electrons. Which way does the colour it absorbs move?',
          o: ['towards the red', 'towards the blue', 'nowhere', 'it depends on the brightness'], c: 0, a: 'Towards the red',
          fig: [ { t: 'qbox', cx: 745, cy: 320, w: 240, hh: 220, mix: [[3, 1]], show: 're', speed: .3, at: 0 }, { t: 'text', x: 745, y: 460, s: 'longer box', al: 'c', px: 20 } ],
          w: ['$E \\propto 1/L^2$: a longer box has lower, closer levels', 'A smaller jump is a longer wavelength', 'Specks of semiconductor do the same: bigger ones glow redder'],
          an: 'Towards the red. A bigger box makes every level cheaper, so the jump is smaller, and the wavelength is longer.' } ] },

      { t: 'What a small space costs', sub: 'The best estimate in physics', s: [
        { k: 'draw', h: 'Squeeze it and it gets faster',
          n: "Here's the same idea without walls. Squeeze the cloud that an electron is in, and its momentum spreads out. Let it grow, and the momentum calms down. The two are tied together: delta x times delta p is at least h over four pi. For an estimate, take the momentum as h bar over r. Then squeezing something into a space r costs h bar squared over two m r squared.",
          items: [
            { t: 'circle', x: 270, y: 310, r: '85+50*sin(1.1*t)', col: 'gold', fill: 'rgba(232,189,98,.2)', w: 3, at: 1, dur: .1 }, { t: 'text', x: 270, y: 484, s: 'where it is: $r$', al: 'c', px: 20, col: 'blue', at: 1 },
            ...[0, 1, 2, 3].map(i => ({ t: 'arrow', x1: f1(270 + 12 * Math.cos(i * PI / 2 + .78)), y1: f1(310 - 12 * Math.sin(i * PI / 2 + .78)), x2: `270+${f3(Math.cos(i * PI / 2 + .78))}*(5200/(85+50*sin(1.1*t)))`, y2: `310-${f3(Math.sin(i * PI / 2 + .78))}*(5200/(85+50*sin(1.1*t)))`, col: 'lime', w: 3, at: 1, dur: .1 })),
            { t: 'text', x: 270, y: 128, s: 'how fast: $p \\approx \\hbar/r$', al: 'c', px: 20, col: 'lime', at: 1.6 },
            { t: 'text', x: 710, y: 170, s: '$\\Delta x\\,\\Delta p \\ge \\dfrac h{4\\pi}$', al: 'c', px: 28, at: 3 }, { t: 'text', x: 710, y: 290, s: '$p \\approx \\dfrac\\hbar r$', al: 'c', px: 28, col: 'lime', at: 4 }, { t: 'text', x: 710, y: 420, s: '$K \\approx \\dfrac{\\hbar^2}{2mr^2}$', al: 'c', px: 32, col: 'gold', at: 5 } ] },
        { k: 'draw', h: 'Why the atom does not fall in',
          n: "Back to hydrogen. The pull gives you minus C over r: the nearer, the better. But the space costs one over r squared. Add them up. Far out, the pull wins, so it's worth going in. Very near, the cost wins, so it's worth backing off. In between there's a lowest point. Differentiate, and it's at nought point nought five three nanometres, with minus thirteen point six electronvolts. That's the atom.",
          items: [
            { t: 'graph', x: 110, y: 130, w: 560, h: 360, xr: [0, 5], yr: [-2.2, 1.8], fns: [{ f: '-2/x', col: 'blue', a: .9 }], yt: [[-1, '−13.6 eV']].map(q => [q[0], '']), at: 1, dur: 1.6 },
            { t: 'text', x: 270, y: 452, s: 'pull: $-\\dfrac Cr$', col: 'blue', px: 20, at: 1 }, { t: 'text', x: 98, y: 122, al: 'r', s: 'energy', px: 18, col: 'dim', at: 1 }, { t: 'text', x: 690, y: 292, s: '$r$', px: 20, col: 'dim', at: 1 },
            { t: 'graph', x: 110, y: 130, w: 560, h: 360, xr: [0, 5], yr: [-2.2, 1.8], fns: [{ f: '1/x^2', col: 'lime', a: .75 }], at: 2, dur: 1.6 }, { t: 'text', x: 246, y: 196, s: 'cost: $\\dfrac{\\hbar^2}{2mr^2}$', col: 'lime', px: 20, at: 2 },
            { t: 'graph', x: 110, y: 130, w: 560, h: 360, xr: [0, 5], yr: [-2.2, 1.8], fns: [{ f: '1/x^2-2/x', col: 'gold', a: .37, w: 4 }], trace: { x: '1+0.9*exp(-0.35*t)*cos(2.4*t)*(1+0.6*cos(2.4*t))' }, at: 3, dur: 1.8 }, { t: 'text', x: 330, y: 322, s: 'total', col: 'gold', px: 22, at: 3 },
            { t: 'text', x: 815, y: 190, s: '$r = \\dfrac{\\hbar^2}{mC}$', al: 'c', px: 26, at: 7 }, { t: 'text', x: 815, y: 262, s: '$= 0.053\\,\\text{nm}$', al: 'c', px: 24, col: 'gold', at: 7 }, { t: 'text', x: 815, y: 360, s: '$E = -13.6\\,\\text{eV}$', al: 'c', px: 24, col: 'gold', at: 7.6 }, { t: 'text', x: 815, y: 430, s: '$C = e^2/4\\pi\\varepsilon_0$', al: 'c', px: 19, col: 'dim', at: 1 } ] },
        { k: 'draw', h: 'A neutron that will not land',
          n: "Drop a rubber ball and it bounces, then lies on the floor. Now drop a very slow neutron onto a perfect mirror. Lying on the mirror would mean no space at all, and that costs too much. So it hovers. This curve shows where you'd find it, with nothing holding it up. People have really measured this, in Grenoble. Can you find the height?",
          items: [
            { t: 'line', x1: 60, y1: 480, x2: 900, y2: 480, col: 'blue', w: 6, at: 0 }, { t: 'text', x: 865, y: 506, s: 'mirror', al: 'c', px: 18, col: 'blue', at: 1 },
            { t: 'mover', x: 210, y: `464-250*exp(-0.5*${loop(9)})*abs(cos(2.6*${loop(9)}))`, r: 15, col: 'rose', at: 0 }, { t: 'text', x: 210, y: 130, s: 'ball', al: 'c', px: 20, col: 'rose', at: 0 },
            { t: 'line', x1: 480, y1: 480, x2: 480, y2: 140, col: 'axis', w: 2, at: 4 }, ...[10, 20, 30].map(z => ({ t: 'text', x: 470, y: 480 - z * 10.6, s: `$${z}$`, al: 'r', px: 18, col: 'dim', at: 4 })), { t: 'text', x: 480, y: 116, s: 'height / $\\mu$m', al: 'c', px: 18, col: 'dim', at: 4 },
            { t: 'path', pts: AIRY.filter(q => q[0] < 31).map(([z, p]) => [f1(480 + 190 * p), f1(480 - z * 10.6)]), col: 'gold', fill: 'rgba(232,189,98,.22)', w: 4, at: 4, dur: 2 }, { t: 'text', x: 690, y: 390, s: 'most likely here', px: 20, col: 'gold', at: 4.5 } ] },
        { k: 'calc', h: 'How high does it hover?', q: 'Estimate the height $z$ and the energy of the lowest state of a neutron above a mirror. For a neutron $\\hbar/m = 6.30\\times10^{-8}\\,\\text{m}^2\\,\\text{s}^{-1}$ and $mg = 1.03\\times10^{-7}\\,\\text{eV m}^{-1}$.',
          qn: 'Estimate how high the neutron hovers, and its energy. You have h bar over m, and the weight, on the board.',
          fig: [ { t: 'line', x1: 590, y1: 450, x2: 920, y2: 450, col: 'blue', w: 6 }, { t: 'circle', x: 750, y: 350, r: 46, col: 'gold', fill: 'rgba(232,189,98,.2)' }, { t: 'brace', x1: 630, y1: 446, x2: 630, y2: 304 }, { t: 'text', x: 612, y: 376, s: '$z$', al: 'r', px: 24, col: 'blue' }, { t: 'arrow', x1: 750, y1: 350, x2: 750, y2: 422, col: 'rose' }, { t: 'text', x: 766, y: 420, s: '$mg$', px: 20, col: 'rose' } ],
          steps: [
            { s: '$E \\approx \\dfrac{\\hbar^2}{2mz^2}+mgz$', why: 'cost of the space, plus the height', n: 'Two terms again. The cost of keeping it within z, plus m g z for the height.' },
            { s: '$-\\dfrac{\\hbar^2}{mz^3}+mg = 0$', why: '$dE/dz = 0$ at the lowest point', n: 'Differentiate, and set it to zero.' },
            { s: '$z = \\left(\\dfrac{(\\hbar/m)^2}g\\right)^{1/3} = 7.4\\,\\mu\\text{m}$', why: '$\\sqrt[3]{(6.30\\times10^{-8})^2/9.81}$', n: 'So z cubed is h bar over m, squared, divided by g. Seven point four micrometres. About the width of a blood cell.' },
            { s: '$E = \\tfrac32mgz \\approx 1.1\\times10^{-12}\\,\\text{eV}$', why: 'the first term is half of the second', n: 'And the energy is one and a half m g z: about a million-millionth of an electronvolt. The full theory gives one point four. Not bad for one line of calculus.' } ] },
        { k: 'tip', warn: true, h: 'It is not a clumsy instrument', wrong: 'With a better microscope we could beat the uncertainty principle.',
          p: 'A wave packed into a small space has no single wavelength, so it has no single momentum. Nothing to do with the instrument.', strikeAt: 1,
          n: "Could a better microscope get round all this? No. It isn't about instruments. A short burst of wave simply doesn't have one wavelength, so there isn't one momentum to find." } ] },

      { t: 'Through the wall', sub: 'Tunnelling, in words', s: [
        { k: 'draw', h: 'Not enough energy, and it gets out anyway',
          n: "Here comes an electron, towards a wall that's higher than its energy. A ball would bounce back, every time. But a wave doesn't stop dead at the edge. It dies away inside, and if the wall is thin, there's a bit left on the other side. Watch. Most of it goes back. But some has gone through. That's tunnelling. It's how alpha particles get out of a nucleus.",
          items: [ { t: 'packet', cx: 480, cy: 300, w: 820, hh: 330, E: 2, V: 3, a: 1.2, cnt: 1, secs: 9, at: 1, dur: .6 } ] },
        { k: 'draw', h: 'Feeling atoms with a needle',
          n: "Now use it. Hang a sharp needle just above a metal. Electrons tunnel across the gap. Inside the gap the wave shrinks by the same factor for every step, so the current is fantastically touchy: one atom's width further, and it's hundreds of times smaller. Sweep the needle along, and watch the current jump at each atom. That's a microscope that feels single atoms, with no lens at all.",
          items: [
            ...Array.from({ length: 6 }, (_, i) => ({ t: 'circle', x: 212 + i * 124, y: 300, r: 58, col: 'blue', fill: 'rgba(143,184,222,.22)', at: 0 })).slice(0, 5), { t: 'text', x: 130, y: 300, s: 'metal', al: 'r', px: 19, col: 'blue', at: 0 },
            { t: 'line', x1: `${sw}-22`, y1: 130, x2: sw, y2: 226, col: 'ink', w: 4, at: 0, dur: .1 }, { t: 'line', x1: `${sw}+22`, y1: 130, x2: sw, y2: 226, col: 'ink', w: 4, at: 0, dur: .1 },
            { t: 'line', x1: 140, y1: 500, x2: 800, y2: 500, col: 'axis', w: 2, at: 0 }, { t: 'text', x: 820, y: 440, s: 'current', px: 20, col: 'gold', at: 0 }, { t: 'path', pts: Array.from({ length: 311 }, (_, i) => [150 + i * 2, f1(496 - 100 * Math.exp(1.6 * (Math.cos(2 * PI / 124 * (i * 2 - 62)) - 1)))]), col: 'gold', w: 2.6, at: 4, dur: 2 }, { t: 'mover', x: sw, y: `496-100*${amp}`, r: 7, col: 'gold', at: 0 } ] },
        { k: 'q', q: 'The current falls $9$ times for each extra $0.1\\,\\text{nm}$ of gap. The gap grows by $0.3\\,\\text{nm}$. The current falls',
          qn: 'The current falls nine times for every extra tenth of a nanometre. Now the gap grows by three tenths. How many times smaller is the current?',
          o: ['$27$ times', '$729$ times', '$81$ times', '$3$ times'], c: 1, a: '$9^3 = 729$ times',
          fig: [ { t: 'graph', x: 620, y: 180, w: 290, h: 240, xr: [0, 3.4], yr: [0, 1.1], fns: [{ f: 'exp(-2.197*x)', col: 'gold' }], xt: [[1, '0.1'], [2, '0.2'], [3, '0.3']], yt: [[1, '1']] }, { t: 'text', x: 600, y: 148, s: 'current', px: 18, col: 'dim' }, { t: 'text', x: 912, y: 462, s: 'extra gap / nm', al: 'r', px: 18, col: 'dim' } ],
          w: ['Each step divides by $9$: $9\\times9\\times9$', '$27 = 9\\times3$ treats it as a straight line'],
          an: 'Seven hundred and twenty nine. Three steps, each dividing by nine. If you said twenty seven, you multiplied where you should have used a power.' } ] },

      { t: 'Counting protons', sub: 'The line that names a metal', s: [
        { k: 'draw', h: 'Two kinds of X-ray from one tube',
          n: "Fire electrons at a metal, and plot the X-rays that come out. Most of it is smooth. That's electrons braking. It has a sharp end, where one electron hands all its energy to one photon, so the end depends only on the voltage. And then these two spikes. They belong to the metal. An electron's been knocked out from the bottom level, and another one drops in. Turn the voltage down, and the end moves. Turn it down enough, and the spikes are gone.",
          items: [
            { t: 'arrow', x1: 110, y1: 460, x2: 800, y2: 460, col: 'axis', w: 2, at: 0 }, { t: 'arrow', x1: 110, y1: 460, x2: 110, y2: 120, col: 'axis', w: 2, at: 0 }, { t: 'text', x: 124, y: 122, s: 'intensity', px: 18, col: 'dim', at: 0 }, { t: 'text', x: 800, y: 492, s: 'wavelength', al: 'r', px: 18, col: 'dim', at: 0 },
            { t: 'path', pts: spec(1240 / 35, 9600, false, SX, SY), col: 'lime', w: 3.4, at: 1, dur: 2, until: 4 }, { t: 'path', pts: spec(1240 / 35, 9600, true, SX, SY), col: 'lime', w: 3.4, at: 4, dur: 1.6 }, { t: 'text', x: 520, y: 342, s: '$35\\,\\text{kV}$', px: 20, col: 'lime', at: 1 },
            { t: 'text', x: f1(SX(35.4)), y: 490, s: '$\\dfrac{hc}{eV}$', al: 'c', px: 20, at: 3 }, { t: 'text', x: f1(SX(71) + 14), y: 156, s: '$K_\\alpha$', px: 22, col: 'gold', at: 5 }, { t: 'text', x: f1(SX(63.2) - 10), y: 262, s: '$K_\\beta$', al: 'r', px: 20, col: 'gold', at: 5 },
            { t: 'circle', x: 780, y: 200, r: 7, fill: 'rose', col: 'rose', at: 6 }, { t: 'circle', x: 780, y: 200, r: 36, col: 'dim', at: 6 }, { t: 'circle', x: 780, y: 200, r: 82, col: 'dim', at: 6 }, { t: 'circle', x: `780+(82-46*(1-exp(-3*${loop(3)})))*cos(0.9*${loop(3)})`, y: `200-(82-46*(1-exp(-3*${loop(3)})))*sin(0.9*${loop(3)})`, r: 7, fill: 'gold', col: 'gold', at: 6.4, dur: .2 }, { t: 'circle', x: 744, y: 200, r: 7, fill: 'gold', col: 'gold', at: 6 },
            { t: 'path', pts: spec(62, 10000, false, SX, SY), col: 'violet', w: 3, dash: [8, 7], at: 7.4, dur: 1.4 }, { t: 'text', x: 500, y: 436, s: '$20\\,\\text{kV}$', px: 20, col: 'violet', at: 7.6 } ] },
        { k: 'eq', h: 'Moseley\'s law', lines: ['E_{K\\alpha} = 13.6\\,(Z-1)^2\\left(1-\\tfrac14\\right)\\,\\text{eV}', '= 10.2\\,(Z-1)^2\\,\\text{eV}'], box: 1, at: [0, 2], note: 'Plot $\\sqrt E$ against $Z$: a straight line. In 1913 it turned the atomic number from a place in a list into a count of protons.',
          n: "It's Bohr again, from level two to level one. But why Z minus one? The electron that drops sees one other electron still down there, hiding one proton. So the root of E goes up in equal steps, from one element to the next. Henry Moseley saw that line in nineteen thirteen. And gaps in it were elements nobody had found yet." },
        { k: 'calc', h: 'Name the metal', q: 'A target gives its strongest line at $0.0709\\,\\text{nm}$. What is $Z$? Take $hc = 1240\\,\\text{eV nm}$.',
          qn: "An unknown target gives its strongest line at nought point nought seven nought nine nanometres. What's Z?",
          fig: [ { t: 'graph', x: 620, y: 170, w: 290, h: 260, xr: [20, 50], yr: [50, 160], fns: [{ f: '3.194*(x-1)', col: 'lime' }], xt: [[20, '20'], [30, '30'], [40, '40'], [50, '50']], yt: [[100, '100'], [150, '150']], guides: [{ x: 42.4, y1: 132.3 }, { y: 132.3, x1: 42.4 }] }, { t: 'text', x: 640, y: 146, s: '$\\sqrt{E/\\text{eV}}$', px: 18, col: 'dim' }, { t: 'text', x: 912, y: 474, s: '$Z$', al: 'r', px: 20, col: 'dim' } ],
          steps: [
            { s: '$E = \\dfrac{1240}{0.0709} = 17\\,500\\,\\text{eV}$', why: '$E = hc/\\lambda$', n: 'First the energy of the photon. Seventeen and a half thousand electronvolts.' },
            { s: '$Z-1 = \\sqrt{\\dfrac{17\\,500}{10.2}} = 41.4$', why: 'Moseley, turned round', n: 'Divide by ten point two, and take the root. Forty one point four.' },
            { s: '$Z = 42$: molybdenum', why: 'it must be a whole number', n: "Add one, and round. You can't have four tenths of a proton. Forty two: molybdenum." } ] },
        { k: 'q', q: 'The $K_\\alpha$ photons of element $21$ have energy $E$. Which element gives photons of energy $4E$?',
          qn: 'Element twenty one gives a line of energy E. Which element gives four times that?',
          o: ['$Z = 42$', '$Z = 84$', '$Z = 81$', '$Z = 41$'], c: 3, a: '$Z = 41$',
          w: ['$E \\propto (Z-1)^2$, so $Z-1$ doubles: $20\\to40$', '$42$ forgets the electron that hides one proton'],
          an: 'Forty one. Z minus one has to double, from twenty to forty.' } ] },

      { t: 'A star made of this', sub: 'And how to collect the marks', s: [
        { k: 'tip', oly: true, h: 'The same minimum, the size of the Earth', p: '$N$ electrons in a burnt-out star get $r \\approx R/N^{1/3}$ each. Cost: $\\dfrac{\\hbar^2N^{5/3}}{2m_eR^2}$. Gravity: about $-\\dfrac{GM^2}R$. Again $1/R^2$ against $1/R$. For the Sun\'s mass the lowest point is at thousands of kilometres, and $R \\propto M^{-1/3}$: a heavier one is smaller.',
          n: "Going further, and not required. A burnt-out star has no heat to hold it up. But no two electrons can share a state, so each has its own little box, and small boxes cost. One over R squared against one over R: it's hydrogen again. Put in the Sun's mass, and you get a star about as big as the Earth. Add more mass, and it gets smaller." },
        { k: 'tip', h: 'Round 2: say what you chose', p: '1. Write the choice: "take $p \\approx \\hbar/r$". 2. Compare $K$ with $mc^2$ before you use $\\tfrac12mv^2$. 3. Scale from $13.6\\,\\text{eV}$ and $0.0529\\,\\text{nm}$; do not derive Bohr again unless asked. 4. An estimate has one or two figures.',
          n: "In Round two, when it says estimate, write down your choice, then go. Nobody takes marks for a factor of two you've owned up to. Check the energy against m c squared. And scale from hydrogen, unless they ask for a derivation." },
        { k: 'xq', ctx: 'X-rays turn clear table salt yellow-brown. Each missing ion leaves a hole with one electron trapped in it. Treat the hole as a one-dimensional box of length $L$ with hard walls. Take $hc = 1240\\,\\text{eV nm}$ and $h^2/8m_e = 0.377\\,\\text{eV nm}^2$.',
          ctxn: "In the style of Round two. X-rays turn clear table salt yellow brown. Here's why. Where an ion is missing, one electron gets trapped in the hole. Treat the hole as a box of length L, with hard walls.",
          fig: [ ...[0, 1, 2].flatMap(r => [0, 1, 2, 3, 4].map(c => ({ t: 'circle', x: 620 + c * 66, y: 402 + r * 46, r: (r + c) % 2 ? 18 : 11, col: (r + c) % 2 ? 'lime' : 'dim', w: 2, at: 0 }))).filter(q => !(q.x === 752 && q.y === 448)).filter(q => !(q.x === 752 && q.y === 426 && q.r === 20)), { t: 'circle', x: 752, y: 448, r: '13+2*sin(3*t)', fill: 'gold', col: 'gold', at: 0, dur: .2 } ],
          parts: [
            { q: 'Derive the energy levels of the electron.', qn: 'First, derive the energy levels.', m: 3,
              a: ['M1 Zero at both walls: $L = n\\lambda/2$', 'M1 $p = h/\\lambda = nh/2L$', 'A1 $E_n = p^2/2m = n^2h^2/8mL^2$'],
              an: 'A whole number of half waves fits. That gives the wavelength, then the momentum, then p squared over two m. One mark for each.' },
            { q: 'The salt absorbs best at $460\\,\\text{nm}$. Find $L$.', qn: 'It absorbs best at four hundred and sixty nanometres. Find L.', m: 3,
              a: ['M1 Jump $n = 1\\to2$: $\\Delta E = \\dfrac{3h^2}{8mL^2}$', 'M1 $\\Delta E = 1240/460 = 2.70\\,\\text{eV}$', 'A1 $L = \\sqrt{\\dfrac{3(0.377)}{2.70}} = 0.65\\,\\text{nm}$'], w: 'The spacing of the salt crystal is $0.56\\,\\text{nm}$: the model is not silly.',
              an: 'One electron, so the jump is from one to two: three units. The photon has two point seven electronvolts. So L is nought point six five nanometres, just about the repeat distance of a salt crystal.' },
            { q: 'In potassium chloride the holes are $12\\%$ longer. Predict its wavelength.', qn: 'In potassium chloride, the holes are twelve per cent longer. Predict the wavelength.', m: 2,
              a: ['M1 $\\lambda \\propto 1/\\Delta E \\propto L^2$', 'A1 $460\\times1.12^2 = 580\\,\\text{nm}$ (2 s.f.)'],
              an: 'Wavelength goes as L squared. So multiply by one point one two squared: about five hundred and eighty nanometres. Real potassium chloride turns violet, because it takes out the yellow.' } ] },
        { k: 'sum', p: ['$\\lambda = h/p$, and choose the right energy rule', 'Bohr by scaling: $r \\propto n^2/Zm$, $E \\propto Z^2m/n^2$', 'Box: $E_n = n^2h^2/8mL^2$, never zero', 'Keep it within $r$: pay $\\hbar^2/2mr^2$, find the minimum', 'Tunnelling falls by the same factor for each step', '$E_{K\\alpha} = 10.2(Z-1)^2\\,\\text{eV}$'],
          n: "So why are you still here? Because an electron can't be near the proton for free. Halve the distance, and the pull doubles, but the cost goes up four times. That's why atoms have a size, why tables are hard, and why some dead stars don't collapse. Ask two questions. What space is it kept in? And what does that cost?" } ] },
    ],
  });
})();
