// Electricity and Magnetism, topic 3: Fields in matter, and light from charges. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: plus charge and forces rose, minus charge and electron clouds blue, electric field lime, magnetism violet, light gold.
(function () {
  const PI = Math.PI, f1 = v => +v.toFixed(1), f3 = v => +v.toFixed(3), NO = 'rgba(0,0,0,0)', CLOUD = 'rgba(140,200,255,.2)';
  const cyc = (T, a = 't') => `(${a}-${T}*floor((${a})/${T}))`;
  const seg = (d, a, b) => `((abs(${d}-${a})-abs(${d}-${b})+${f1(b - a)})/2)`;
  const upTo = T => `((t+${T}-abs(t-${T}))/2)`;
  const PLUS = [{ d: 'M-8 0L8 0M0 -8L0 8', col: 'rose', w: 3 }];
  // an atom: a nucleus that stays, and a cloud of electrons that leans by `s`
  const atom = (x, y, r, s, o) => [{ t: 'circle', x: `${x}+${s}`, y, r, col: 'blue', fill: CLOUD, w: 1.8, ...o }, { t: 'art', x, y, paths: PLUS, ...o }];
  const plus = (x, y, n, d, o) => Array.from({ length: n }, (_, i) => ({ t: 'text', x, y: y + i * d, s: '$+$', al: 'c', col: 'rose', px: 24, ...o })), minus = (x, y, n, d, o) => Array.from({ length: n }, (_, i) => ({ t: 'text', x, y: y + i * d, s: '$-$', al: 'c', col: 'blue', px: 24, ...o }));
  const WALL = [[612, 15], [712, 8], [812, 5]].flatMap(([x, a]) => [160, 262, 364, 466].map(y => [x, y, a]));
  const BALLOON = [{ d: 'M0 -86C58 -86 74 -34 66 6C58 48 24 76 0 84C-24 76 -58 48 -66 6C-74 -34 -58 -86 0 -86Z', fill: 'rgba(224,110,110,.75)', col: '#f0a0a0', w: 2.4 }, { d: 'M-8 94L0 84L8 94Z', fill: '#e07a7a', col: '#f0a0a0', w: 2 }, { d: 'M0 94C10 120 -12 140 4 168', col: 'dim', w: 2 }, { d: 'M30 -50L46 -50M40 -18L56 -18M40 14L56 14M24 44L40 44', col: '#bfe0ff', w: 4 }];
  // the plastic between the plates
  const SLAB = [352, 416, 480, 544, 608].flatMap(x => [180, 300, 420].map(y => [x, y]));
  const six = (x1, x2, at) => [140, 202, 264, 326, 388, 450].map(y => ({ t: 'arrow', x1, y1: y, x2, y2: y, col: 'lime', w: 2.6, hs: 10, at }));
  // the patches in iron: an arrow each, its angle at the start
  const DOM = Array.from({ length: 24 }, (_, i) => { const a = [2.1, -2.6, .7, 2.9, -1.2, 1.5, -2.2, -.5, 2.6, -1.7, 3.0, -.9, 1.1, -2.9, 1.9, -1.4, 2.4, .3, -2.4, 1.3, -.7, 2.7, -1.9, 1.7][i]; return [95 + (i % 6) * 88, 180 + Math.floor(i / 6) * 84, a]; });
  const dom = (k, o) => DOM.map(([x, y, a]) => ({ t: 'arrow', x1: `${x}-29*cos(${a}*${k})`, y1: `${y}+29*sin(${a}*${k})`, x2: `${x}+29*cos(${a}*${k})`, y2: `${y}-29*sin(${a}*${k})`, col: 'violet', w: 4, dur: .1, ...o }));
  // a charge that has just stopped: inside the news (radius r) the lines start at it, outside at the place where it would be
  const BE = .3, KX = 322, KY = 318, R = `(8+46*${cyc(4.2)})`, TH = Array.from({ length: 12 }, (_, i) => (i + .5) * PI / 6);
  const out = th => Math.min(205 / (Math.abs(Math.sin(th)) + 1e-9), 280);
  const spokes = (X, o) => TH.map(th => ({ t: 'line', x1: `${X}+14*${f3(Math.cos(th))}`, y1: f1(KY + 14 * Math.sin(th)), x2: `${X}+${f1(out(th) * Math.cos(th))}`, y2: f1(KY + out(th) * Math.sin(th)), col: 'lime', w: 2.4, dur: .6, ...o }));
  const kink = o => TH.flatMap(th => {
    const c = Math.cos(th), s = Math.sin(th), k = -BE * c + Math.sqrt(1 - BE * BE * s * s), L = out(th), ix = f3(.9 * c), iy = f3(.9 * s), ox = f3(BE + k * c), oy = f3(k * s);
    return [{ t: 'line', x1: f1(KX + 13 * c), y1: f1(KY + 13 * s), x2: `${KX}+${ix}*${R}`, y2: `${KY}+${iy}*${R}`, col: 'lime', w: 2.4, dur: .1, ...o },
      { t: 'line', x1: `${KX}+${ix}*${R}`, y1: `${KY}+${iy}*${R}`, x2: `${KX}+${ox}*${R}`, y2: `${KY}+${oy}*${R}`, col: 'gold', w: 5, dur: .1, ...o },
      { t: 'line', x1: `${KX}+${ox}*${R}`, y1: `${KY}+${oy}*${R}`, x2: `${KX}+${BE}*${R}+${f1(L * c)}`, y2: f1(KY + L * s), col: 'lime', w: 2.4, dur: .1, ...o }];
  });
  // an electron that loses its energy and falls in
  const SR = `(120*sqrt(sqrt(1-${cyc(6)}/6.3)))`, SA = `(2.2*${cyc(6)}+0.16*${cyc(6)}^3)`;
  // waves from an antenna: an arc to each side, nothing up and down
  const ARC = [-1, 1].map(k => ({ d: `M${f1(k * 50)} -86.6A100 100 0 0 ${k > 0 ? 1 : 0} ${f1(k * 50)} 86.6`, col: 'gold', w: 3.4 }));
  const waves = (x, y, n, sp, top, o) => Array.from({ length: n }, (_, i) => ({ t: 'art', x, y, s: `0.12+${top}*(${sp}*t+${f3(i / n)}-floor(${sp}*t+${f3(i / n)}))`, paths: ARC, dur: .2, ...o }));
  // sunlight in the air: red goes on, blue is thrown aside by a molecule
  const go = i => cyc(1, `(0.16*t+${f3(i * .2)})`);
  const red = [150, 190, 232, 268, 310].map((y, i) => ({ t: 'mover', x: `150+780*${go(i)}`, y, r: 6, col: '#ff7a5c', trail: .25 }));
  const MOL = [[380, 170], [520, 212], [660, 150], [450, 290], [610, 282], [760, 232]];
  const blue = MOL.flatMap(([mx, my], i) => [0, 1, 2].map(j => { const u = `(1020*${cyc(1, `(0.22*t+${f3((i * .17 + j / 3 + .05) % 1)})`)})`, a = mx - 150, e = (492 - my) / .8, d = [.35, -.25, -.3, .55, -.24, -.75][i]; return { t: 'circle', x: `150+${seg(u, 0, a)}+${d}*${seg(u, a, a + e)}`, y: `${my}+0.8*${seg(u, a, a + e)}`, r: `3*(1-sign(${u}-${f1(a + e)}))+0.01`, col: '#6fb4ff', fill: '#6fb4ff', w: .5, dur: .1 }; }));
  const ring = (cx, cy, r, a0, a1, n = 60) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [f1(cx + r * Math.cos(a)), f1(cy - r * Math.sin(a))]; });

  BVL.add('em-t3', {
    title: 'Fields in matter, and light from charges', challenge: true,
    intro: 'A balloon on a wall, the strongest magnet iron can make, a mobile phone and the blue of the sky: all of them are electrons that get pushed. First we lean on them gently. Then we shake them.',
    chapters: [
      { t: 'A wall that pulls', sub: 'The balloon trick', s: [
        { k: 'draw', h: 'Why does it stick?',
          n: "Rub a balloon on your hair and hold it to a wall. It sticks. The balloon is charged, but the wall isn't. So what's pulling? Look inside the wall. In every atom the electrons lean away from the balloon, and the plus side ends up a touch closer. Closer wins. Now shake one of those electrons instead, and you get radio, X-rays, and the blue of the sky.",
          items: [
            { t: 'art', x: '-80+547*(1-exp(-1.6*t))', y: 300, s: 1.25, paths: BALLOON, dur: .2, at: 0 }, { t: 'line', x1: 556, y1: 112, x2: 556, y2: 520, col: 'ink', w: 5, at: 0.3 }, { t: 'text', x: 712, y: 314, s: 'wall: no charge', al: 'c', col: 'dim', px: 24, at: 2, until: 4 },
            ...WALL.flatMap(([x, y]) => atom(x, y, 38, '0', { at: 4, until: 5 })), ...WALL.flatMap(([x, y, a]) => atom(x, y, 38, `${a}*(1-exp(-1.4*t))`, { at: 5, until: 7, dur: .1 })),
            { t: 'text', x: 60, y: 190, s: 'pull from the plus', col: 'rose', px: 23, at: 5.6 }, { t: 'arrow', x1: 62, y1: 228, x2: 262, y2: 228, col: 'rose', w: 7, hs: 16, at: 5.6 }, { t: 'text', x: 60, y: 300, s: 'push from the minus', col: 'blue', px: 23, at: 6 }, { t: 'arrow', x1: 202, y1: 338, x2: 62, y2: 338, col: 'blue', w: 7, hs: 16, at: 6 }, { t: 'text', x: 60, y: 410, s: 'closer wins', col: 'gold2', px: 23, at: 6.4 },
            ...WALL.flatMap(([x, y, a], i) => atom(x, y, 38, i === 5 ? '14*sin(5*t)' : `${a}`, { at: 7, dur: .1 })), ...[0, 1, 2].map(i => ({ t: 'circle', x: 712, y: 262, r: `40+190*${cyc(1, `(0.4*t+${f3(i / 3)})`)}`, col: 'gold', w: 3, dur: .1, at: 7 })) ] },
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Say how far an electron leans, and what that does to a capacitor', 'Find the field in an iron ring with a gap', 'Put a charge in a mirror', 'Show where light comes from, and how much', 'Explain a blue sky and a red evening with one power law'],
          n: "So that's the plan. First we lean on electrons, gently. Then we shake them. It's the same electron both times." },
      ] },

      { t: 'Matter leans over', sub: 'Plastic between two plates', s: [
        { k: 'draw', h: 'What plastic does to a field',
          n: "Take two charged plates, and slide in a block of plastic. Nothing in it can flow. But each electron cloud leans towards the plus plate. In the middle, every plus has a minus next door, and they cancel. Only the two faces are left over: a skin of minus here, a skin of plus there. Those skins stop field lines. With this plastic, two out of every three never get in.",
          items: [
            { t: 'rect', x: 140, y: 112, w: 18, h: 368, fill: 'rgba(246,165,138,.6)', col: 'rose', at: 0 }, { t: 'rect', x: 802, y: 112, w: 18, h: 368, fill: 'rgba(140,200,255,.6)', col: 'blue', at: 0 }, ...plus(112, 140, 6, 62, { at: 0 }), ...minus(848, 140, 6, 62, { at: 0 }),
            { t: 'rect', x: 280, y: 112, w: 400, h: 368, fill: 'rgba(232,189,98,.1)', col: 'gold', at: 0.5 },
            ...SLAB.flatMap(([x, y]) => atom(x, y, 26, '0', { at: 1, until: 2 })), ...SLAB.flatMap(([x, y]) => atom(x, y, 26, '-10*(1-exp(-1.2*t))', { at: 2, dur: .1 })),
            ...minus(298, 140, 6, 62, { at: 4, px: 26 }), ...plus(662, 140, 6, 62, { at: 4.5, px: 26 }), ...six(164, 272, 0.6), ...six(690, 796, 5), ...[240, 360].map(y => ({ t: 'arrow', x1: 322, y1: y, x2: 640, y2: y, col: 'lime', w: 3.4, at: 6 })),
            { t: 'text', x: 218, y: 508, s: '$E_0$', al: 'c', col: 'lime', px: 25, at: 1 }, { t: 'text', x: 480, y: 508, s: '$E=\\tfrac13E_0$', al: 'c', col: 'lime', px: 25, at: 6 }, { t: 'text', x: 744, y: 508, s: '$E_0$', al: 'c', col: 'lime', px: 25, at: 5 } ] },
        { k: 'eq', h: 'How much weaker?', lines: ['P=\\varepsilon_0\\chi E', 'E=E_0-\\frac{P}{\\varepsilon_0}=E_0-\\chi E', 'E=\\frac{E_0}{1+\\chi}=\\frac{E_0}{\\varepsilon_r}', 'C=\\varepsilon_rC_0'], box: 2, at: [0, 2, 3, 4], note: 'Plastic: $\\varepsilon_r\\approx3$. Water: about $80$, which is why it pulls salt apart.',
          n: "The stronger the field, the more they lean: call the lean P, in proportion to E. That P is also the charge on each square metre of skin. So it takes P over epsilon nought away from the field. Solve, and E drops by a factor epsilon r. Less voltage for the same charge means a bigger capacitance, by that same factor." },
        { k: 'calc', h: 'How far does the cloud move?', q: 'In a field of $10^6$ V m$^{-1}$, glass ($\\chi=4$) has about $10^{30}$ electrons per m$^3$ that take part. How far does each one shift?', qn: 'Glass, with chi equal to four, sits in a field of a million volts per metre. About ten to the thirty electrons in each cubic metre take part. How far does each one shift?',
          fig: [{ t: 'arrow', x1: 590, y1: 150, x2: 910, y2: 150, col: 'lime', w: 4 }, { t: 'text', x: 750, y: 180, s: '$E$', al: 'c', col: 'lime', px: 24 }, { t: 'circle', x: '750-26*(0.5-0.5*cos(1.2*t))', y: 330, r: 104, col: 'blue', fill: CLOUD }, { t: 'art', x: 750, y: 330, s: 1.5, paths: PLUS }, { t: 'text', x: 750, y: 462, s: 'lean not to scale', al: 'c', col: 'dim', px: 19 }],
          steps: [
            { s: '$P=\\varepsilon_0\\chi E=3.5\\times10^{-5}$ C m$^{-2}$', why: 'the lean, per volume', n: 'First the lean per volume: epsilon nought chi E, three point five times ten to the minus five.' },
            { s: '$P=Nex\\;\\Rightarrow\\;x=\\dfrac{P}{Ne}$', why: '$N$ electrons, each moved by $x$', n: 'That is the number of electrons, times the charge of one, times how far it moved.' },
            { s: '$x=\\dfrac{3.5\\times10^{-5}}{(10^{30})(1.60\\times10^{-19})}=2.2\\times10^{-16}$ m', why: 'a nucleus is more than ten times wider', n: 'So x is two point two times ten to the minus sixteen metres. A nucleus is more than ten times wider than that. And this tiny lean bends light in every pair of glasses.' } ] },
        { k: 'q', q: 'A capacitor is charged and taken off its battery. Then you bring up a slab of plastic with $\\varepsilon_r=3$. What happens?', qn: 'A capacitor is charged, and taken off its battery. Then you bring up a slab of plastic with epsilon r equal to three. What happens?',
          o: ['The energy triples; you push the slab in', 'The energy falls to a third; the slab is pulled in', 'The energy falls to a third; the slab is pushed out', 'Nothing: plastic does not conduct'], c: 1, a: '$\\dfrac{Q^2}{2C}$ falls to a third: pulled in',
          w: ['No battery, so $Q$ cannot change, while $C$ becomes $3C$', 'The lost energy went into pulling the slab: the balloon again', 'A is right about the energy only if the battery stays on. C has the energy right and the force backwards'],
          an: "B. With no battery the charge is stuck, and Q squared over two C falls to a third. The field spent that energy pulling the slab in. It's the balloon and the wall again. Triple is what you get with the battery still joined." },
      ] },

      { t: 'A charge in the mirror', sub: 'What metal does', s: [
        { k: 'draw', h: 'Metal goes all the way',
          n: "In metal, electrons don't lean. They run. Hang a plus charge over a metal plate, and they crowd in underneath it. They stop when every field line meets the surface square on. Now the trick. That's exactly the field you'd have with no metal at all, and a minus charge as far behind the surface as yours is in front. A mirror. So the pull is Coulomb's law, with a distance of two h.",
          items: [
            { t: 'rect', x: 80, y: 362, w: 800, h: 150, fill: 'rgba(170,185,195,.16)', col: NO, at: 0 }, { t: 'line', x1: 80, y1: 360, x2: 880, y2: 360, col: 'ink', w: 5, at: 0 },
            ...Array.from({ length: 15 }, (_, i) => { const k = i - 7, e = k * (19 + 1.6 * Math.abs(k)); return { t: 'mover', x: `${f1(480 + e)}+${f1(k * 54 - e)}*exp(-0.9*t)`, y: 376, q: -1, r: 9, at: 2 }; }),
            { t: 'charge', x: 480, y: 235, q: 1, r: 19, at: 2 }, { t: 'field', charges: [{ x: 480, y: 235, q: 1 }, { x: 480, y: 485, q: -1 }], lines: 18, region: [80, 108, 880, 360], col: 'lime', w: 2.2, ah: .5, at: 3, dur: 2 },
            { t: 'circle', x: 480, y: 485, r: 19, col: 'blue', dash: [5, 5], at: 5 }, { t: 'line', x1: 472, y1: 485, x2: 488, y2: 485, col: 'blue', w: 3, at: 5 }, { t: 'text', x: 448, y: 487, s: 'the mirror charge', al: 'r', col: 'blue', px: 22, at: 5.4 },
            { t: 'line', x1: 510, y1: 235, x2: 840, y2: 235, col: 'dim', w: 1.4, dash: [4, 7], at: 7 }, { t: 'line', x1: 510, y1: 485, x2: 840, y2: 485, col: 'dim', w: 1.4, dash: [4, 7], at: 7 }, { t: 'brace', x1: 850, y1: 237, x2: 850, y2: 357, col: 'ink', at: 7 }, { t: 'brace', x1: 850, y1: 364, x2: 850, y2: 485, col: 'ink', at: 7 }, { t: 'text', x: 866, y: 297, s: '$h$', col: 'ink', px: 24, at: 7 }, { t: 'text', x: 866, y: 425, s: '$h$', col: 'ink', px: 24, at: 7 },
            { t: 'arrow', x1: 480, y1: 258, x2: 480, y2: '325+5*sin(4*t)', col: 'rose', w: 6, at: 7 }, { t: 'text', x: 590, y: 436, s: '$F=\\dfrac{Q^2}{4\\pi\\varepsilon_0(2h)^2}$', col: 'gold2', px: 25, at: 7 } ] },
        { k: 'q', q: 'A charge $Q$ hangs above a large metal plate. You double $Q$ and keep the height. The pull becomes', qn: 'A charge hangs above a large metal plate. You double the charge, at the same height. How does the pull change?',
          o: ['the same', 'twice as large', 'four times as large', 'half as large'], c: 2, a: 'Four times',
          w: ['The charge in the mirror doubles too', '$F\\propto Q\\times Q$: $2\\times2=4$', 'B treats the mirror charge as something fixed. It is only your own charge, answered by the metal'],
          an: "Four times. Double your charge, and the one in the mirror doubles as well. Two times two. If you said twice, you were treating the metal as if it had a charge of its own." },
      ] },

      { t: 'Iron', sub: 'Patches, and a very expensive millimetre', s: [
        { k: 'draw', h: 'Patches that turn together',
          n: "Magnets next. Iron is special: every atom is a tiny magnet, and neighbours line up in patches called domains. Left alone, the patches point all ways and cancel. Switch on a field, and they swing round with it. Now the iron adds its own field, hundreds or thousands of times larger than yours. But once they all point one way, there's nothing more to give. That's about two point two tesla. Switch off, and some of the order stays. You've made a permanent magnet.",
          items: [
            { t: 'rect', x: 45, y: 128, w: 540, h: 356, fill: 'rgba(150,160,175,.12)', col: 'dim', at: 0.5 }, { t: 'text', x: 315, y: 510, s: 'each arrow: one patch', al: 'c', col: 'violet', px: 21, at: 1, until: 3 }, ...dom('1', { at: 1, until: 3, dur: .8 }), ...dom('exp(-0.55*t)', { at: 3, until: 7 }), ...dom('0.3*(1-exp(-0.9*t))', { at: 7 }),
            { t: 'arrow', x1: 120, y1: 510, x2: 510, y2: 510, col: 'gold', w: 5, at: 3, until: 7 }, { t: 'text', x: 524, y: 510, s: 'your field', col: 'gold', px: 21, at: 3, until: 7 },
            { t: 'line', x1: 700, y1: 484, x2: 860, y2: 484, col: 'dim', w: 2, at: 3 }, { t: 'line', x1: 780, y1: 466, x2: 780, y2: '466-282*(1-exp(-0.55*t))', col: 'violet', w: 34, dur: .1, at: 3, until: 7 }, { t: 'line', x1: 780, y1: 466, x2: 780, y2: '184+70*(1-exp(-0.9*t))', col: 'violet', w: 34, dur: .1, at: 7 },
            { t: 'line', x1: 690, y1: 164, x2: 870, y2: 164, col: 'rose', w: 3, dash: [8, 7], at: 5 }, { t: 'text', x: 780, y: 135, s: '$\\mu_0M=2.2$ T: the ceiling', al: 'c', col: 'rose', px: 20, at: 6 }, { t: 'text', x: 780, y: 510, s: 'from the iron', al: 'c', col: 'violet', px: 21, at: 4 } ] },
        { k: 'calc', h: 'One millimetre of air', q: 'An iron ring ($\\mu_r=5000$) is $0.50$ m round and has a gap of $1.0$ mm. A coil of $1000$ turns carries $1.0$ A. Find $B$ in the gap. What would the same sum give with no gap?', qn: 'An iron ring, half a metre round, with mu r of five thousand, has a gap of one millimetre. A coil of a thousand turns carries one amp. What is the field in the gap? And what does the same sum give with no gap?',
          fig: [
            { t: 'path', pts: ring(750, 300, 150, .07, 2 * PI - .07).concat(ring(750, 300, 102, 2 * PI - .095, .095)), close: true, fill: 'rgba(160,170,190,.28)', col: 'dim', w: 2.4 }, ...Array.from({ length: 9 }, (_, i) => { const a = PI - .62 + i * .155, c = Math.cos(a), s = -Math.sin(a); return { t: 'line', x1: f1(750 + 92 * c), y1: f1(300 + 92 * s), x2: f1(750 + 160 * c), y2: f1(300 + 160 * s), col: 'gold', w: 5 }; }),
            ...Array.from({ length: 8 }, (_, i) => ({ t: 'mover', x: `750+126*cos(0.6*t+${f3(i * PI / 4)})`, y: `300-126*sin(0.6*t+${f3(i * PI / 4)})`, r: 5, col: 'violet' })), { t: 'text', x: 750, y: 300, s: '$NI=1000$ A', al: 'c', col: 'gold', px: 21 }, { t: 'text', x: 872, y: 482, s: 'gap $1$ mm', al: 'c', col: 'rose', px: 21 }, { t: 'arrow', x1: 880, y1: 462, x2: 880, y2: 322, col: 'rose', w: 3 } ],
          steps: [
            { s: '$\\dfrac{B}{\\mu_0}\\left(\\dfrac{\\ell}{\\mu_r}+d\\right)=NI$', why: 'Ampère, once round: iron, then air', n: 'Walk once round the ring with Ampère. In the iron each step costs five thousand times less than in air.' },
            { s: '$\\dfrac{\\ell}{\\mu_r}+d=0.10\\ \\text{mm}+1.0\\ \\text{mm}=1.1$ mm', why: 'half a metre of iron counts as $0.1$ mm', n: 'So half a metre of iron counts as a tenth of a millimetre. The gap counts as a whole one. It costs ten times as much as all the iron!' },
            { s: '$B=\\dfrac{(4\\pi\\times10^{-7})(1000)}{1.1\\times10^{-3}}=1.1$ T', why: 'the gap decides', n: 'That gives one point one tesla in the gap.' },
            { s: 'No gap: $\\dfrac{(4\\pi\\times10^{-7})(1000)}{1.0\\times10^{-4}}=12.6$ T, impossible', why: 'the iron is full at about $2.2$ T', n: 'Without the gap the sum says twelve point six. And that is nonsense: iron runs out at about two.' } ] },
        { k: 'tip', warn: true, h: 'Iron is not a multiplier', wrong: 'Iron makes any field 5000 times stronger.', p: 'Only while there are patches left to turn. Near $2$ T they all point one way, and $\\mu_r$ collapses. That is why motors stop near $2$ T, and why a $3$ T hospital scanner needs superconducting coils.', strikeAt: 1,
          n: "That's the trap. Iron doesn't multiply everything by five thousand. It only helps while there are patches left to turn. That's why motors stop near two tesla, and why a three tesla hospital scanner runs on superconducting coils instead." },
        { k: 'draw', h: 'The frog that floated',
          n: "And everything else? Almost everything is magnetic, just very feebly. Aluminium and oxygen are pulled into a field. Water, copper and you are pushed out. In 1997 a team in Nijmegen put a small frog, which is mostly water, into sixteen tesla. Each atom pushed back a tiny bit, and the frog floated. It was fine. One of the team, Andre Geim, won a joke prize for it, and ten years later a real Nobel prize, for graphene.",
          items: [
            ...[170, 222, 274, 326, 378, 430, 482].flatMap(y => [{ t: 'sym', x: 130, y, s: 'out', r: 17, col: 'gold', at: 4 }, { t: 'sym', x: 470, y, s: 'in', r: 17, col: 'gold', at: 4 }]), ...[-2, -1, 1, 2].map(k => ({ t: 'path', pts: Array.from({ length: 21 }, (_, i) => { const y = 510 - i * 20, w = 50 + 26 * Math.pow(Math.max(0, (300 - y) / 190), 2); return [f1(300 + k * w), y]; }), col: 'rgba(190,160,240,.75)', w: 2.4, at: 4 })),
            { t: 'art', x: 300, y: '420-170*(1-exp(-0.9*t))+6*sin(2*t)', s: 1.05, rot: '7*sin(1.3*t)', paths: [{ d: 'M-46 14C-74 10 -78 34 -58 40L-30 38M46 14C74 10 78 34 58 40L30 38', fill: '#5f9a4c', col: '#a8d88a', w: 3 }, { d: 'M0 -34C36 -34 54 -8 50 16C46 38 24 44 0 44C-24 44 -46 38 -50 16C-54 -8 -36 -34 0 -34Z', fill: '#76b85c', col: '#a8d88a', w: 3 }, { d: 'M-34 -28A13 13 0 1 0 -8 -34A13 13 0 1 0 -34 -28ZM34 -28A13 13 0 1 1 8 -34A13 13 0 1 1 34 -28Z', fill: '#8fd072', col: '#a8d88a', w: 2 }, { d: 'M-21 -36A4 4 0 1 0 -20 -28A4 4 0 1 0 -21 -36ZM21 -36A4 4 0 1 1 20 -28A4 4 0 1 1 21 -36Z', fill: '#14211b', col: '#14211b', w: 2 }, { d: 'M-22 2Q0 16 22 2', col: '#2c4a24', w: 3 }], dur: .5, at: 5 },
            { t: 'text', x: 560, y: 170, s: 'pulled in:', col: 'rose', px: 23, at: 2 }, { t: 'text', x: 560, y: 204, s: 'aluminium, oxygen', col: 'ink', px: 22, at: 2 }, { t: 'text', x: 560, y: 270, s: 'pushed out:', col: 'blue', px: 23, at: 3 }, { t: 'text', x: 560, y: 304, s: 'water, copper, you', col: 'ink', px: 22, at: 3 }, { t: 'text', x: 560, y: 372, s: '$\\chi_m\\approx-10^{-5}$', col: 'blue', px: 24, at: 3.5 }, { t: 'text', x: 560, y: 446, s: '$16$ T, and it floats', col: 'violet', px: 25, at: 5 } ] },
      ] },

      { t: 'The kink', sub: 'Where light comes from', s: [
        { k: 'draw', h: 'Stop a charge, and watch its field',
          n: "Now the shaking. A charge at rest has a field that points straight out. Move it steadily, and the field just comes along. No light yet. Now stop it dead. Close in, the field knows. Further out, the news hasn't arrived, so it still points to where the charge would have been. In between, every line has to jump sideways. That kink runs outwards at the speed of light. It is light.",
          items: [
            ...spokes('205', { at: 1, until: 2 }), { t: 'charge', x: 205, y: KY, q: 1, r: 14, at: 1, until: 2 }, ...spokes(`(205+17*${upTo(6.8)})`, { at: 2, until: 4, dur: .1 }), { t: 'charge', x: `205+17*${upTo(6.8)}`, y: KY, q: 1, r: 14, at: 2, until: 4 }, { t: 'arrow', x1: `225+17*${upTo(6.8)}`, y1: KY, x2: `290+17*${upTo(6.8)}`, y2: KY, col: 'ink', w: 4, at: 2, until: 4 },
            ...kink({ at: 4 }), { t: 'circle', x: KX, y: KY, r: `0.95*${R}`, col: 'rgba(232,189,98,.35)', w: 1.6, dash: [5, 7], dur: .1, at: 4 }, { t: 'charge', x: KX, y: KY, q: 1, r: 14, at: 4 }, { t: 'circle', x: `${KX}+${BE}*${R}`, y: KY, r: 8, col: 'dim', w: 2, dash: [3, 4], dur: .1, at: 6 },
            { t: 'text', x: 795, y: 170, s: 'inside: it has stopped', al: 'c', col: 'lime', px: 21, at: 5 }, { t: 'text', x: 795, y: 215, s: 'outside: no news yet', al: 'c', col: 'lime', px: 21, at: 6 }, { t: 'text', x: 795, y: 420, s: 'the kink, at $c$:', al: 'c', col: 'gold', px: 23, at: 8 }, { t: 'text', x: 795, y: 456, s: 'light', al: 'c', col: 'gold2', px: 32, at: 9 } ] },
        { k: 'eq', h: 'Why it gets away', lines: ['E_{\\text{rest}}=\\frac{q}{4\\pi\\varepsilon_0r^2}', 'E_{\\text{kink}}=\\frac{q\\,a\\sin\\theta}{4\\pi\\varepsilon_0c^2\\,r}', 'P=\\frac{q^2a^2}{6\\pi\\varepsilon_0c^3}'], box: 2, at: [0, 1, 5], note: '$a$: the acceleration. $\\theta$: the angle between $\\vec a$ and your line of sight.',
          n: "The field at rest fades as one over r squared. The kink fades only as one over r. Twice as far, half the field, a quarter of the power on each square metre, but four times the sphere. So none of it gets lost. It has left for good. Add up the sphere, and you have Larmor's formula. Notice what's in there: not speed, only acceleration, squared." },
        { k: 'q', q: 'Which of these electrons gives off light?', qn: 'Which of these electrons gives off light?',
          o: ['One at rest in a strong field of a magnet', 'One flying straight at a steady speed', 'One going round a circle at a steady speed', 'None: an electron must change its speed'], c: 2, a: 'The one on the circle',
          w: ['Turning is accelerating: $a=\\dfrac{v^2}{r}$, towards the centre', 'A: at rest, no magnetic force, no acceleration. B: $a=0$', 'D mixes up speed and velocity'],
          an: "The one on the circle. Its speed is steady, but its direction isn't, so it's accelerating all the time. Moving isn't enough, and being near a magnet isn't either. You have to be pushed off your line." },
        { k: 'calc', h: 'The atom that should not exist', q: 'Picture a hydrogen atom as an electron circling a proton at $r=5.3\\times10^{-11}$ m. Its energy to lose is about $13.6$ eV. How long until it falls in?', qn: 'Picture hydrogen as an electron that circles a proton, at five point three times ten to the minus eleven metres. It has about thirteen point six electron volts to lose. Roughly how long until it falls in?',
          fig: [
            { t: 'circle', x: 750, y: 310, r: 120, col: 'dim', w: 1.6, dash: [5, 7] }, { t: 'charge', x: 750, y: 310, q: 1, r: 15 }, { t: 'mover', x: `750+${SR}*cos(${SA})`, y: `310-${SR}*sin(${SA})`, q: -1, r: 10, trail: .35, col: 'blue' }, ...[0, 1, 2].map(i => ({ t: 'circle', x: 750, y: 310, r: `125+55*${cyc(1, `(0.5*t+${f3(i / 3)})`)}`, col: 'rgba(232,189,98,.5)', w: 2 })) ],
          steps: [
            { s: '$a=\\dfrac{e^2}{4\\pi\\varepsilon_0m_er^2}=9.0\\times10^{22}$ m s$^{-2}$', why: 'the pull of the proton, over the mass', n: 'The pull of the proton gives an acceleration of nine times ten to the twenty two. Nothing you know accelerates like that.' },
            { s: '$P=\\dfrac{e^2a^2}{6\\pi\\varepsilon_0c^3}=4.6\\times10^{-8}$ W', why: 'Larmor', n: 'Larmor turns that into four point six times ten to the minus eight watts. Small? Not for one electron.' },
            { s: '$t\\approx\\dfrac{(13.6)(1.60\\times10^{-19})}{4.6\\times10^{-8}}\\approx5\\times10^{-11}$ s', why: 'energy over power', n: 'It has two times ten to the minus eighteen joules to lose, so it would last about five times ten to the minus eleven seconds.' },
            { s: 'But atoms last. So the picture is wrong.', why: 'one of the cracks that let quantum physics in', n: 'Every atom in you should have collapsed before you could blink. It hasn\'t, so the picture of a tiny planet has to go. This is one of the cracks that let quantum physics in.' } ] },
      ] },

      { t: 'Shaking on purpose', sub: 'Antennas', s: [
        { k: 'draw', h: 'A wire that lets go',
          n: "To send a signal, run charge up and down a wire. From the side, you'd see it go up and down, so that's where the waves go. From straight above, it only comes towards you, and you get nothing. And it has to be fast. A one metre cable at fifty hertz sends out about ten million millionths of a watt. That's why your charger isn't a radio. At a hundred megahertz, just thirty centimetres gives nearly four watts.",
          items: [
            ...waves(330, 310, 5, .22, 1.95, { at: 1 }), { t: 'line', x1: 330, y1: 232, x2: 330, y2: 388, col: 'ink', w: 7, at: 0 }, ...[-45, 0, 45].map(d => ({ t: 'mover', x: 330, y: `${310 + d}+26*sin(3.4*t)`, q: -1, r: 10, at: 0 })),
            { t: 'text', x: 330, y: 138, s: 'nothing this way', al: 'c', col: 'rose', px: 21, at: 2 }, { t: 'text', x: 330, y: 492, s: 'nor this way', al: 'c', col: 'rose', px: 21, at: 2.5 },
            { t: 'text', x: 610, y: 165, s: '$P=\\dfrac{\\pi}{3}Z_0\\left(\\dfrac{\\ell}{\\lambda}\\right)^{2}I_0^2$', col: 'gold2', px: 26, at: 3 }, { t: 'text', x: 610, y: 232, s: '$Z_0=377\\ \\Omega$, $I_0=1$ A', col: 'dim', px: 21, at: 3.5 }, { t: 'text', x: 610, y: 310, s: '$50$ Hz, $1$ m:', col: 'ink', px: 22, at: 4 }, { t: 'text', x: 610, y: 346, s: '$1.1\\times10^{-11}$ W', col: 'rose', px: 25, at: 4.3 }, { t: 'text', x: 610, y: 410, s: '$100$ MHz, $0.3$ m:', col: 'ink', px: 22, at: 6 }, { t: 'text', x: 610, y: 446, s: '$3.9$ W', col: 'lime', px: 25, at: 6.4 } ] },
        { k: 'q', q: 'A short antenna keeps its length and its current, but you double the frequency. Its power becomes', qn: 'A short antenna keeps its length and its current, but you double the frequency. How does its power change?',
          o: ['twice as large', 'four times as large', 'sixteen times as large', 'the same'], c: 1, a: 'Four times',
          w: ['Half the wavelength doubles $\\dfrac{\\ell}{\\lambda}$, and it is squared', 'Same current, twice the frequency: twice the acceleration, so four times the power', 'C is for a charge that swings equally **far**. Here the current is fixed, so the swing gets shorter'.replace(/\*\*/g, '')],
          an: "Four times. Same current at twice the frequency means twice the acceleration, and power goes as its square. Sixteen would be right if the charge swung just as far each time. That one's coming up." },
      ] },

      { t: 'Why the sky is blue', sub: 'Lean and shake, together', s: [
        { k: 'draw', h: 'Every molecule is an antenna',
          n: "Now put the two halves together. Sunlight comes into the air, and its field shakes the electrons in every molecule. They lean over and back, just as far for blue as for red. But blue shakes them faster. Swing equally far, and the acceleration goes as frequency squared, so the power goes as frequency to the fourth. Blue gets thrown aside more than four times as much as red. Look away from the Sun, and that is what you see.",
          items: [
            { t: 'circle', x: 90, y: 225, r: 52, col: 'gold2', fill: 'gold', at: 1 }, ...MOL.map(([x, y]) => ({ t: 'circle', x, y, r: 11, col: 'dim', fill: 'rgba(200,215,225,.35)', w: 2, at: 1 })), ...red.map(x => ({ ...x, at: 1 })), ...blue.map(x => ({ ...x, at: 1 })),
            { t: 'line', x1: 60, y1: 500, x2: 900, y2: 500, col: 'green', w: 4, at: 0 }, { t: 'person', x: 560, y: 452, s: .72, col: 'lime', at: 6 },
            { t: 'text', x: 110, y: 376, s: '$a\\propto\\omega^2$', col: 'ink', px: 24, at: 4 }, { t: 'text', x: 110, y: 440, s: '$P\\propto\\omega^4\\propto\\dfrac{1}{\\lambda^4}$', col: 'gold2', px: 25, at: 4.5 }, { t: 'text', x: 690, y: 420, s: '$\\left(\\dfrac{650}{450}\\right)^{4}=4.4$', col: '#8cc4ff', px: 25, at: 5 } ] },
        { k: 'draw', h: 'Your sunset is somebody else\'s blue sky',
          n: "So why is the evening Sun red? At noon, light drops straight through the air. In the evening it comes in low, and crosses about forty times more of it. All along that way, blue is being thrown out, over the heads of people further west. By the time it reaches you, only red is left. Your sunset is made from somebody else's blue sky.",
          items: [
            { t: 'path', pts: ring(480, 1290, 830, 1.05, 2.09), col: 'green', w: 5, at: 1 }, { t: 'path', pts: ring(480, 1290, 930, 1.05, 2.09), col: 'rgba(140,200,255,.6)', w: 2, dash: [7, 7], at: 1 }, { t: 'text', x: 128, y: 480, s: 'air', col: 'blue', px: 22, at: 1 },
            { t: 'circle', x: 610, y: 145, r: 24, col: 'gold2', fill: 'gold', at: 1, until: 2, dim: true }, { t: 'line', x1: 610, y1: 176, x2: 610, y2: 460, col: 'gold2', w: 5, at: 1, until: 2, dim: true }, { t: 'text', x: 648, y: 150, s: 'noon', col: 'gold2', px: 22, at: 1 }, { t: 'person', x: 610, y: 421, s: .6, col: 'lime', at: 1 },
            { t: 'circle', x: 70, y: 408, r: 27, col: '#ff8a5c', fill: '#ff8a5c', at: 2 }, ...['#ffe9a8', '#ffdc8c', '#ffc974', '#ffb060', '#ff9650', '#ff7c44', '#ff633c'].map((col, i) => ({ t: 'line', x1: 102 + i * 68, y1: 408, x2: 170 + i * 68, y2: 408, col, w: 6, dur: .5, at: 2 + i * .12 })),
            ...Array.from({ length: 10 }, (_, i) => ({ t: 'mover', x: `${180 + i * 36}+${(i % 3 - 1) * 26}*${cyc(1, `(0.5*t+${f3(i * .37 % 1)})`)}`, y: `408${i % 2 ? '-' : '+'}${i % 2 ? 190 : 75}*${cyc(1, `(0.5*t+${f3(i * .37 % 1)})`)}`, r: 5, col: '#6fb4ff', at: 3 })), { t: 'text', x: 250, y: 190, s: 'blue, thrown out on the way', al: 'c', col: '#8cc4ff', px: 22, at: 3.4 }, { t: 'text', x: 672, y: 436, s: 'what is left: red', col: '#ff8a6a', px: 23, at: 4 } ] },
        { k: 'q', q: 'Then why are clouds white?', qn: 'So why are clouds white?',
          o: ['Water is white', 'Their drops are larger than the wavelength and scatter all colours alike', 'They are cold', 'They reflect the ground'], c: 1, a: 'The drops are too large for $1/\\lambda^4$',
          w: ['The law holds for things much smaller than the wavelength, such as molecules', 'A cloud drop is many wavelengths wide, and throws every colour aside about equally', 'All colours together look white'],
          an: "Because of the size of the drops. One over lambda to the fourth is for things far smaller than the wavelength, like molecules. A cloud drop is much larger, so it throws every colour aside alike. All colours together are white." },
        { k: 'draw', h: 'Turn your sunglasses',
          n: "Look at the sky at right angles to the Sun, through polarising sunglasses, and turn them. It goes dark, then bright again. Sunlight only shakes an electron across its own path: up and down, or towards you and away. The second kind sends you nothing. So what you see has all been shaken one way, and a filter can stop it. Bees see this without a filter, and steer by it.",
          items: [
            { t: 'circle', x: 75, y: 300, r: 34, col: 'gold2', fill: 'gold', at: 0 }, { t: 'flow', pts: [[120, 300], [292, 300]], speed: 90, n: 6, col: 'gold2', r: 5, at: 2 }, { t: 'line', x1: 340, y1: 205, x2: 340, y2: 395, col: 'rgba(140,200,255,.5)', w: 2, dash: [6, 6], at: 3 }, { t: 'line', x1: 290, y1: 350, x2: 390, y2: 250, col: 'rgba(246,165,138,.6)', w: 2, dash: [6, 6], at: 3 },
            { t: 'mover', x: 340, y: '300+78*sin(3*t)', q: -1, r: 13, at: 3 }, { t: 'mover', x: '340-38*sin(3*t)', y: '300+38*sin(3*t)', r: 7, col: 'rose', at: 3 }, { t: 'text', x: 340, y: 178, s: 'up and down: you see it', al: 'c', col: 'blue', px: 21, at: 3.5 }, { t: 'text', x: 270, y: 425, s: 'towards you: you do not', al: 'c', col: 'rose', px: 21, at: 4 },
            { t: 'circle', x: 740, y: 300, r: 108, col: 'ink', w: 5, at: 1 }, ...[-80, -48, -16, 16, 48, 80].map(d => { const h = f1(Math.sqrt(104 * 104 - d * d)); return { t: 'line', x1: `740+${d}*cos(0.6*t)-${h}*sin(0.6*t)`, y1: `300+${d}*sin(0.6*t)+${h}*cos(0.6*t)`, x2: `740+${d}*cos(0.6*t)+${h}*sin(0.6*t)`, y2: `300+${d}*sin(0.6*t)-${h}*cos(0.6*t)`, col: 'rgba(240,244,232,.4)', w: 3, dur: .2, at: 1 }; }),
            ...[-1, 1].map(k => ({ t: 'line', x1: 740, y1: 300, x2: `740+${k * 84}*abs(cos(0.6*t))*sin(0.6*t)`, y2: `300+${-k * 84}*abs(cos(0.6*t))*cos(0.6*t)`, col: '#6fb4ff', w: 13, dur: .2, at: 1 })), { t: 'text', x: 740, y: 150, s: 'the filter, turning', al: 'c', col: 'ink', px: 21, at: 1 }, { t: 'text', x: 740, y: 452, s: 'what gets through', al: 'c', col: '#8cc4ff', px: 22, at: 1.5 } ] },
        { k: 'tip', more: true, h: 'The same push, everywhere', p: 'Stop an electron hard in tungsten and the kink is an X-ray: at $60$ kV, $\\lambda_{\\min}=\\dfrac{hc}{eU}=21$ pm. Bend one round a ring near the speed of light and it shines like a car lamp. That light has read scrolls that Vesuvius burned in the year 79, without unrolling them.',
          n: "Once you know it, you see it everywhere. Stop electrons hard in a block of tungsten, and the kink is an X-ray. Bend them round a ring at nearly the speed of light, and they shine like headlamps. That light has been used to look inside scrolls burned by Vesuvius, without unrolling them." },
      ] },

      { t: 'Put it together', sub: 'A mast and your phone', s: [
        { k: 'xq', ctx: 'A phone mast sends out $20$ W, bundled so that you get $10$ times more than if it went out evenly. You stand $1.0$ km away. ($Z_0=377\\ \\Omega$, and $S=\\dfrac{E_0^2}{2Z_0}$)', ctxn: 'A phone mast sends out twenty watts, bundled so that you get ten times more than if it went out evenly. You stand one kilometre away.',
          fig: [{ t: 'line', x1: 650, y1: 482, x2: 650, y2: 422, col: 'ink', w: 6 }, { t: 'line', x1: 630, y1: 482, x2: 650, y2: 440, col: 'ink', w: 3 }, { t: 'line', x1: 670, y1: 482, x2: 650, y2: 440, col: 'ink', w: 3 }, { t: 'line', x1: 600, y1: 484, x2: 930, y2: 484, col: 'green', w: 3 }, ...[0, 1, 2, 3].map(i => ({ t: 'art', x: 650, y: 428, s: `0.1+1.95*${cyc(1, `(0.25*t+${i / 4})`)}`, paths: [{ d: 'M97 -24.3A100 100 0 0 1 97 24.3', col: 'gold', w: 3 }] })), { t: 'rect', x: 890, y: 430, w: 24, h: 42, col: 'lime', fill: 'rgba(160,220,120,.25)' }],
          parts: [
            { q: 'Find the intensity $S$ and the field $E_0$ at your phone.', qn: 'Find the intensity, and the electric field at your phone.', m: 3, a: ['M1 $S=\\dfrac{10\\times20}{4\\pi(1000)^2}$', 'A1 $S=1.6\\times10^{-5}$ W m$^{-2}$', 'A1 $E_0=\\sqrt{2Z_0S}=0.11$ V m$^{-1}$'], an: 'Spread the power over a sphere, times ten: one point six times ten to the minus five watts on each square metre. So the field is zero point one one volts per metre.' },
            { q: 'You walk away to $3.0$ km. What are $S$ and $E_0$ now?', qn: 'You move to three kilometres. What are they now?', m: 2, a: ['B1 $S$ falls by $3^2$: $1.8\\times10^{-6}$ W m$^{-2}$', 'B1 $E_0$ falls only by $3$: $0.037$ V m$^{-1}$'], w: 'Dividing $E_0$ by $9$ is the usual slip: that is the law for a charge at rest.', an: 'The intensity falls by nine, but the field only by three: zero point zero three seven volts per metre. Nine for the field is the usual slip. That one belongs to a charge at rest.' },
            { q: 'The antenna is an upright rod. Why does a drone right above it get almost no signal?', qn: 'The antenna is an upright rod. Why does a drone straight above it get almost no signal?', m: 2, a: ['B1 The charge moves along the line of sight, so $\\sin\\theta=0$', 'B1 Seen from there nothing moves sideways, so there is no kink to see'], an: 'From up there, the charge only moves towards you and away, never sideways. Sine theta is zero, so there is no kink to see.' } ] },
        { k: 'sum', h: 'Keep these', p: ['A field makes matter lean: $E=\\dfrac{E_0}{\\varepsilon_r}$, $C=\\varepsilon_rC_0$', 'Metal acts as a mirror: a charge $-Q$ at the distance $2h$', 'Iron helps up to about $2.2$ T, and a small gap costs more than all the iron', 'Accelerate a charge and it shines: $P\\propto a^2$, and $E\\propto\\dfrac1r$, never along the line of the shaking', 'Small things scatter light as $\\dfrac{1}{\\lambda^4}$: blue sky, red evening'],
          n: "So, one electron, pushed in different ways. Lean on it, and plastic weakens a field, and balloons stick. Let it run, and metal becomes a mirror. Line its magnets up, and iron helps, up to a point. Shake it, and it lets go of light, with the square of the acceleration. And when sunlight does the shaking, you get the sky." },
      ] },
    ],
  });
})();
