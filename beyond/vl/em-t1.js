// Electricity and Magnetism, topic 1 — Charges at rest: one long lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: plus rose, minus blue, field lime, the closed surface we choose gold, potential and energy violet.
(function () {
  const PI = Math.PI, cos = Math.cos, sin = Math.sin;
  // 0 → 1 between the seconds a and b: evenly, and smoothly (the kit has no min or max)
  const ramp = (a, b, t) => `((abs(${t || 't'}-${a})-abs(${t || 't'}-${b})+${b - a})/${2 * (b - a)})`;
  const ease = (a, b, t) => { const r = ramp(a, b, t); return `(${r}^2*(3-2*${r}))`; };
  const arc = (n, X, Y) => Array.from({ length: n + 1 }, (_, i) => [X(i / n), Y(i / n)]);
  const T = (x, y, s, o) => Object.assign({ t: 'text', x, y, s, px: 18 }, o);
  const ln = (x1, y1, x2, y2, o) => Object.assign({ t: 'line', x1, y1, x2, y2 }, o);
  const ar = (x1, y1, x2, y2, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col: 'lime', w: 2.4, hs: 10 }, o);
  const circ = (x, y, r, o) => Object.assign({ t: 'circle', x, y, r }, o);
  const ball = (x, y, r) => `M${x - r} ${y}A${r} ${r} 0 1 1 ${x + r} ${y}A${r} ${r} 0 1 1 ${x - r} ${y}Z`;
  const plus = (x, y, o) => T(x, y, '$+$', { col: 'rose', al: 'c', px: 20, ...o }), minus = (x, y, o) => T(x, y, '$-$', { col: 'blue', al: 'c', px: 20, ...o });

  // a small test charge wandering round a charge at (300, 312)
  const pa = '(0.5*t+0.4)', pr = '(150+62*cos(0.9*t))', px = `300+${pr}*cos(${pa})`, py = `312-${pr}*sin(${pa})`, pl = `(${pr}+12+70*(112/${pr})^2)`;
  // a point moving along the axis of a ring, radius 120 at (170, 312)
  const d = '(155-138*cos(0.6*t))', S2 = `(${d}^2+14400)`, al = `(95*14400/${S2})`, ax = `${al}*${d}/sqrt(${S2})`, ay = `${al}*120/sqrt(${S2})`;
  // field lines of a charge outside a round surface: where they go in and come out
  const QX = 130, QY = 312, KX = 420, KR = 112, cross = [-22.5, -13.5, -4.5, 4.5, 13.5, 22.5].map(a => { const c = cos(a * PI / 180), s = sin(a * PI / 180), D = KX - QX, b = D * c, q = Math.sqrt(KR * KR - D * D * s * s); return [b - q, b + q].map(r => [QX + r * c, QY + r * s]); });
  // the charged ball: our sphere breathes in and out, r/R from 0.15 to 1.95
  const rho = '(1.05-0.9*cos(0.55*t))', inBall = [[0, 0], [45, 30], [-45, 30], [45, -30], [-45, -30], [0, 62], [0, -62], [82, 0], [-82, 0], [70, 62], [-70, 62], [70, -62], [-70, -62], [0, -92], [0, 92]];
  // electrons crossing the metal
  const el0 = [[420, 185], [500, 230], [590, 205], [450, 280], [560, 300], [610, 345], [400, 350], [520, 385], [585, 430], [440, 440]];
  // height map along the line from + to −
  const hill = x => 330 - 165 * (1 / Math.sqrt(((x - 240) / 70) ** 2 + 1) - 1 / Math.sqrt(((x - 720) / 70) ** 2 + 1));
  const hy = X => `330-165*(1/sqrt(((${X}-240)/70)^2+1)-1/sqrt(((${X}-720)/70)^2+1))`;
  const run = '(t-5*floor(t/5))', dn = `(275+410*${ramp(0, 3.6, run)}^2)`, up = `(685-410*${ramp(0, 3.6, run)}^2)`;
  // molecules in a capacitor
  const mol = []; [0, 1, 2].forEach(c => [0, 1, 2, 3].forEach(r => mol.push([232 + c * 78, 165 + r * 88, [140, -70, 200, 60, -130, 100, 250, -40, 20, 170, -100, 80][c * 4 + r]])));

  BVL.add('em-t1', {
    title: 'Charges at rest',
    intro: 'Why you are safe in a car in a thunderstorm, proved in two lines. Count the field that comes out and you know the charge inside; then turn the field into a height map, store charge on it, and find where the energy sits.',
    chapters: [
      { t: 'Lightning hits your car', sub: 'And nothing happens to you', s: [
        { k: 'draw', h: 'It is not the tyres',
          n: "Lightning strikes your car, and you're fine. People will tell you it's the rubber tyres. But that spark has just crossed a kilometre of air. A hand's width of rubber won't stop it. What saves you is the metal box, all round you. Inside it the electric field is zero, however wild it gets outside. Why exactly zero?",
          items: [
            { t: 'art', x: 480, y: 120, paths: [{ d: 'M-250 46C-300 40 -290 0 -235 6C-225 -26 -150 -30 -130 -4C-100 -34 -10 -34 10 -6C40 -30 130 -28 140 2C190 -14 260 0 236 34C230 50 180 48 150 46Z', fill: 'rgba(159,179,164,.25)', col: 'dim' }], at: 0 },
            ln(60, 486, 900, 486, { col: 'dim', at: 0 }),
            { t: 'art', x: 480, y: 420, paths: [{ d: 'M-210 42L-206 4C-200 -18 -170 -22 -130 -26L-76 -84C-68 -92 -58 -94 -46 -94H60C76 -94 84 -90 94 -80L142 -28C190 -24 208 -14 212 8L214 42Z', fill: 'rgba(140,200,255,.14)', col: 'blue', w: 5 }, { d: 'M-104 -30L-62 -76H-4V-30Z', col: 'blue', w: 2.4 }, { d: 'M12 -30V-76H58L102 -30Z', col: 'blue', w: 2.4 }, { d: ball(-128, 42, 27), fill: '#0a1914', col: 'ink', w: 5 }, { d: ball(132, 42, 27), fill: '#0a1914', col: 'ink', w: 5 }], at: 0 },
            { t: 'person', x: 452, y: 372, s: .55, col: 'gold', at: 0.5 },
            { t: 'path', pts: [[520, 168], [492, 206], [528, 222], [488, 262], [520, 280], [500, 324]], col: 'gold2', w: 5, dur: .25, at: 0 },
            { t: 'strike', x1: 585, y1: 436, x2: 640, y2: 486, at: 3 }, { t: 'strike', x1: 640, y1: 436, x2: 585, y2: 486, at: 3 }, T(715, 460, 'not the tyres', { col: 'red', at: 3 }),
            ar(440, 306, 280, 388, { col: 'gold', w: 3, at: 4 }), ar(560, 306, 690, 388, { col: 'gold', w: 3, at: 4 }), T(720, 330, 'the metal', { col: 'gold', px: 20, at: 4 }),
            T(105, 250, '$E=0$ inside', { col: 'lime', px: 26, at: 5 }), ar(240, 266, 430, 372, { at: 5 }) ] },
        { k: 'pts', h: 'By the end you can',
          p: ['Say what a field is, and add up fields', 'Use Gauss\'s law on a ball, a wire and a sheet', 'Prove the car is safe', 'Use potential as a height map', 'Find the charge and energy in a capacitor'],
          n: "By the end you'll prove that in two lines. The tool is a way of counting." } ] },

      { t: 'A field you can count', sub: 'Force for each coulomb', s: [
        { k: 'draw', h: 'Carry a small charge around',
          n: "Here's a charge, big Q, and a small test charge we carry around it. Watch the push. Twice as far, a quarter of the force. Divide the force by the test charge, and what's left belongs to Q alone: the electric field, in newtons per coulomb. Draw it everywhere, and you get lines. Where they crowd together, the field is strong.",
          items: [
            { t: 'field', charges: [{ x: 300, y: 312, q: 1 }], lines: 16, region: [60, 105, 560, 518], col: 'rgba(228,238,178,.45)', at: 4 },
            { t: 'charge', x: 300, y: 312, q: 1, r: 24, at: 0 }, T(334, 282, '$Q$', { al: 'c', col: 'rose', at: 0 }),
            { t: 'charge', x: px, y: py, q: 1, r: 9, at: 0.5, dur: .3 }, ar(px, py, `300+${pl}*cos(${pa})`, `312-${pl}*sin(${pa})`, { col: 'gold', w: 4, hs: 12, dur: .3, at: 0.5 }),
            T(600, 170, '$F=\\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{Qq}{r^2}$', { px: 25, at: 2 }), T(600, 265, '$\\vec E=\\vec F/q$', { px: 25, col: 'lime', at: 3 }), T(600, 350, '$E=\\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{Q}{r^2}$', { px: 25, col: 'lime', at: 3.4 }),
            T(600, 445, '$\\dfrac{1}{4\\pi\\varepsilon_0}=8.99\\times10^{9}$ in SI', { px: 19, col: 'dim', at: 3.5 }) ] },
        { k: 'draw', h: 'Fields add as arrows',
          n: "Spread the charge round a ring, and stand on its axis. The top piece pushes you out and down. The bottom one, out and up. Sideways cancels, and only the part along the axis survives. Now move. At the centre, nothing. Far away, it fades like a single point. In between there's a peak. Adding like this always works, but it's slow.",
          items: [
            { t: 'art', x: 170, y: 312, paths: [{ d: 'M26 0A26 120 0 1 1 -26 0A26 120 0 1 1 26 0Z', col: 'rose', w: 6 }], at: 0 }, ln(60, 312, 560, 312, { col: 'dim', dash: [6, 7], w: 1.6, at: 0 }), plus(170, 172, { at: 0 }), plus(170, 454, { at: 0 }),
            ln(170, 192, `170+${d}`, 312, { col: 'dim', w: 1.5, dash: [3, 6], dur: .2, at: 1 }), ln(170, 432, `170+${d}`, 312, { col: 'dim', w: 1.5, dash: [3, 6], dur: .2, at: 1 }),
            ar(`170+${d}`, 312, `170+${d}+${ax}`, `312+${ay}`, { col: 'gold', at: 1 }), ar(`170+${d}`, 312, `170+${d}+${ax}`, `312-${ay}`, { col: 'gold', at: 1 }),
            ar(`170+${d}`, 312, `170+${d}+2*${ax}`, 312, { w: 5, hs: 13, at: 1 }), circ(`170+${d}`, 312, 7, { fill: 'ink', col: 'ink', dur: .2, at: 1 }),
            { t: 'graph', x: 650, y: 190, w: 250, h: 230, xr: [0, 2.6], yr: [0, .45], xt: [[1, 'R'], [2, '2R']], fns: [{ f: 'x/(x^2+1)^1.5', col: 'lime' }], trace: { f: 0, x: `${d}/120` }, at: 1 },
            T(665, 160, '$E$ on the axis', { col: 'lime', at: 4 }), T(900, 470, '$x$', { al: 'c', at: 4 }), ln(718, 420, 718, 226, { col: 'gold', dash: [4, 5], w: 1.6, at: 7 }), T(732, 205, '$R/\\sqrt2$', { col: 'gold', at: 7 }),
            T(320, 498, '$E=\\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{Qx}{(x^2+R^2)^{3/2}}$', { al: 'c', px: 21, at: 3.5 }) ] } ] },

      { t: 'Gauss\'s law', sub: 'What comes out tells you what is inside', s: [
        { k: 'draw', h: 'Blow up a balloon round a charge',
          n: "Put an imaginary sphere round a charge, and blow it up. Double the radius. The field is now four times weaker, but the area is four times larger. Field times area hasn't moved. That product is called flux, and it's the same for every sphere. Dent the balloon, and it still holds: the same lines have to get out somewhere.",
          items: [
            { t: 'field', charges: [{ x: 290, y: 312, q: 1 }], lines: 20, region: [60, 108, 530, 518], at: 0 }, { t: 'charge', x: 290, y: 312, q: 1, r: 18, at: 0 },
            circ(290, 312, `92+92*${ease(3, 6)}`, { col: 'gold', w: 4, dur: .4, at: 0, until: 4 }),
            { t: 'path', close: true, pts: arc(90, u => 290 + (150 + 30 * sin(3 * 2 * PI * u) + 16 * cos(5 * 2 * PI * u)) * cos(2 * PI * u), u => 312 + (150 + 30 * sin(3 * 2 * PI * u) + 16 * cos(5 * 2 * PI * u)) * sin(2 * PI * u)), col: 'gold', w: 4, at: 4 },
            T(590, 190, 'field: $\\div\\,4$', { px: 24, col: 'lime', at: 2 }), T(590, 240, 'area: $\\times\\,4$', { px: 24, col: 'gold', at: 2.5 }), T(590, 320, 'flux $=E\\times$ area', { px: 24, at: 3 }), T(590, 365, 'the same for every sphere', { col: 'dim', at: 3.6 }), T(590, 440, 'any closed shape', { px: 22, col: 'gold', at: 4 }) ] },
        { k: 'eq', h: 'How much comes out?',
          lines: ['\\Phi=E\\times\\text{area}=\\frac{Q}{4\\pi\\varepsilon_0r^2}\\times4\\pi r^2=\\frac{Q}{\\varepsilon_0}', '\\oint\\vec E\\cdot d\\vec A=\\frac{Q_{\\text{inside}}}{\\varepsilon_0}'], box: 1, at: [0, 2],
          note: '$\\varepsilon_0=8.85\\times10^{-12}\\,\\text{C}^2\\,\\text{N}^{-1}\\,\\text{m}^{-2}$',
          n: "Put in the numbers, and r squared cancels. The flux is just Q over epsilon nought. That's Gauss's law: for any closed surface, the flux out is the charge inside, over epsilon nought. It works only because the force is exactly an inverse square." },
        { k: 'draw', h: 'And a charge outside?',
          n: "Now leave the surface empty, and put the charge outside. Six lines go in on this side. The same six come out on the other. In counts as minus, out counts as plus, so the total is zero. Zero flux. But look: there's plenty of field on that surface. Zero flux doesn't mean zero field. It means zero charge inside.",
          items: [
            { t: 'field', charges: [{ x: QX, y: QY, q: 1 }], lines: 40, region: [60, 108, 640, 518], col: 'rgba(228,238,178,.6)', at: 0 }, { t: 'charge', x: QX, y: QY, q: 1, r: 18, at: 0 }, circ(KX, QY, KR, { col: 'gold', w: 4, at: 0 }),
            ...cross.map(c => circ(c[0][0], c[0][1], 8, { fill: 'blue', col: 'blue', dur: .4, at: 1 })), ...cross.map(c => circ(c[1][0], c[1][1], 8, { fill: 'rose', col: 'rose', dur: .4, at: 2 })),
            T(690, 200, 'in: $-6$', { col: 'blue', px: 24, at: 3 }), T(690, 245, 'out: $+6$', { col: 'rose', px: 24, at: 3 }), T(690, 300, 'flux $=0$', { px: 24, at: 3.6 }), T(690, 390, 'field on it: not zero', { col: 'lime', at: 5 }), T(690, 425, 'charge inside: zero', { col: 'gold', at: 7 }) ] },
        { k: 'q', q: 'A closed box holds charges of $+7\\,\\text{nC}$ and $-4\\,\\text{nC}$. A $+5\\,\\text{nC}$ charge sits just outside. The flux out of the box, in $\\text{N m}^2\\,\\text{C}^{-1}$, is',
          qn: 'A closed box holds plus seven and minus four nanocoulombs. Another plus five sits just outside. What is the flux out of the box?',
          o: ['$339$', '$904$', '$1240$', 'it depends on the shape of the box'], c: 0, a: '$\\dfrac{3\\times10^{-9}}{8.85\\times10^{-12}}=339$',
          w: ['Only what is inside counts, with its sign: $+7-4=+3\\,\\text{nC}$', 'B lets in the charge outside ($8\\,\\text{nC}$)', 'C drops the minus sign ($11\\,\\text{nC}$)', 'D: the law holds for any closed shape'],
          an: 'Three hundred and thirty nine. Seven minus four leaves three nanocoulombs, over epsilon nought. B counts the charge outside, C forgets the minus sign, and the shape never matters.' } ] },

      { t: 'Two-line answers', sub: 'Ball, wire, sheet', s: [
        { k: 'draw', h: 'Inside a charged ball',
          n: "Gauss's law is always true. It hands you E only when symmetry makes E the same all over your surface. So for a round ball, charged right through, use a sphere, and let it grow. Inside, it catches charge as r cubed, over an area that goes as r squared. So E climbs in a straight line. Outside there's nothing more to catch, and it falls as one over r squared.",
          items: [
            circ(250, 315, 110, { col: 'rose', fill: 'rgba(246,165,138,.13)', w: 2.4, at: 0 }), ...inBall.map(([x, y]) => plus(250 + x, 315 + y, { px: 17, at: 0.3 })),
            circ(250, 315, `110*${rho}`, { col: 'gold', w: 4, dur: .4, at: 2 }),
            { t: 'graph', x: 590, y: 180, w: 310, h: 250, xr: [0, 3], yr: [0, 1.15], xt: [[1, 'R'], [2, '2R'], [3, '3R']], fns: [{ f: '(x+1/x^2-abs(x-1/x^2))/2', col: 'lime' }], trace: { f: 0, x: rho }, at: 2 },
            T(604, 150, '$E$', { col: 'lime', at: 2 }), T(900, 478, '$r$', { al: 'c', at: 2 }), T(574, 300, '$E\\propto r$', { al: 'r', col: 'lime', at: 4 }), T(770, 250, '$E=\\dfrac{Q}{4\\pi\\varepsilon_0r^2}$', { col: 'lime', at: 5 }) ] },
        { k: 'q', q: 'A ball of radius $10\\,\\text{cm}$ is charged evenly right through. At its surface $E=600\\,\\text{N C}^{-1}$. What is $E$ at $4\\,\\text{cm}$ from its centre?',
          qn: 'A ball of radius ten centimetres is charged evenly right through. At its surface the field is six hundred newtons per coulomb. What is it four centimetres from the centre?',
          o: ['$96\\,\\text{N C}^{-1}$', '$240\\,\\text{N C}^{-1}$', '$600\\,\\text{N C}^{-1}$', '$3750\\,\\text{N C}^{-1}$'], c: 1, a: '$600\\times\\dfrac{4}{10}=240\\,\\text{N C}^{-1}$',
          w: ['Inside, $E\\propto r$: charge as $r^3$, area as $r^2$', 'A uses $r^2$: it forgets one of the two', 'D uses the inverse square inside the ball, as if all the charge were at the centre'],
          an: "Two hundred and forty. Inside, the field goes as r, and four tenths of six hundred is two forty. The tempting one is D, the inverse square. That treats all the charge as if it sat at the centre, and most of it is further out than you are." },
        { k: 'draw', h: 'A wire and a sheet',
          n: "For a long wire, use a can. Field comes out through the curved side only, whose area grows with r. So E falls as one over r. For a wide sheet, use a box through it. Field leaves by the two lids, and those don't grow at all. So E doesn't fall. Walk away from a wide charged sheet, and the push stays the same.",
          items: [
            ln(480, 115, 480, 520, { col: 'rgba(159,179,164,.3)', w: 1.4, at: 0 }),
            ln(200, 120, 200, 440, { col: 'rose', w: 6, at: 0 }), ...[150, 210, 350, 410].map(y => plus(184, y, { px: 17, at: 0 })),
            { t: 'art', x: 200, y: 280, paths: [{ d: 'M-70 -75V75M70 -75V75', col: 'gold', w: 3 }, { d: 'M70 -75A70 18 0 1 1 -70 -75A70 18 0 1 1 70 -75Z', col: 'gold', w: 3 }, { d: 'M70 75A70 18 0 1 1 -70 75A70 18 0 1 1 70 75Z', col: 'gold', w: 3 }], at: 0.3 },
            { t: 'charge', x: '310-38*cos(0.9*t)', y: 280, q: 1, r: 9, at: 2 }, ar('310-38*cos(0.9*t)', 280, '322-38*cos(0.9*t)+5500/(110-38*cos(0.9*t))', 280, { w: 4, hs: 12, at: 2 }), T(240, 490, '$E=\\dfrac{\\lambda}{2\\pi\\varepsilon_0r}$', { al: 'c', px: 24, col: 'lime', at: 2 }),
            ln(660, 120, 660, 440, { col: 'rose', w: 8, at: 3 }), ...[150, 200, 360, 410].map(y => plus(642, y, { px: 17, at: 3 })),
            { t: 'rect', x: 605, y: 240, w: 110, h: 80, col: 'gold', lw: 3, at: 3.3 }, ar(604, 262, 552, 262, { at: 4 }), ar(604, 298, 552, 298, { at: 4 }), ar(716, 262, 768, 262, { at: 4 }), ar(716, 298, 768, 298, { at: 4 }),
            { t: 'charge', x: '770-70*cos(0.9*t)', y: 380, q: 1, r: 9, at: 5 }, ar('770-70*cos(0.9*t)', 380, '832-70*cos(0.9*t)', 380, { w: 4, hs: 12, at: 5 }), T(720, 490, '$E=\\dfrac{\\sigma}{2\\varepsilon_0}$', { al: 'c', px: 24, col: 'lime', at: 5 }) ] },
        { k: 'q', q: 'Two wide sheets face each other, with $+\\sigma$ and $-\\sigma$ per square metre. What is the field between them, and outside?',
          qn: 'Two wide sheets face each other, one charged plus sigma, the other minus sigma. What is the field between them, and outside?',
          o: ['$\\sigma/\\varepsilon_0$ between, $0$ outside', '$\\sigma/2\\varepsilon_0$ everywhere', '$0$ between, $\\sigma/\\varepsilon_0$ outside', '$\\sigma/\\varepsilon_0$ between, $\\sigma/2\\varepsilon_0$ outside'], c: 0, a: '$\\dfrac{\\sigma}{\\varepsilon_0}$ between, $0$ outside',
          fig: [ ln(690, 150, 690, 440, { col: 'rose', w: 7 }), ln(820, 150, 820, 440, { col: 'blue', w: 7 }), plus(690, 128), minus(820, 128) ],
          w: ['Each sheet alone gives $\\dfrac{\\sigma}{2\\varepsilon_0}$, at any distance', 'Between: both point from $+$ to $-$, so they add', 'Outside: they point opposite ways and cancel', 'C would be right for two equal plus sheets'],
          an: 'A. Each sheet gives sigma over two epsilon nought, at any distance. Between them both arrows point from plus to minus, so they add. Outside, they are equal and opposite, so nothing is left. All the field is trapped in the gap. Keep that: it is a capacitor.' },
        { k: 'tip', h: 'The sentence that earns the mark',
          p: '"By symmetry $\\vec E$ is at right angles to this surface and has the same size all over it." Name the surface, say that, then write $EA=Q_{\\text{in}}/\\varepsilon_0$. No such surface for a short stick: Gauss is true there, and useless.',
          n: "In an exam, name your surface, and say why E is the same all over it. That sentence carries a mark. For a short charged stick no such surface exists. The law still holds, but it won't find E for you." } ] },

      { t: 'Why the car is safe', sub: 'Charges that are free to move', s: [
        { k: 'draw', h: 'Metal kills the field inside it',
          n: "Put a block of metal in a field. Some of its electrons are free, so they're pushed to the left. They pile up there, and leave plus charge on the right. Those two layers make a field of their own, backwards. Electrons keep moving until the total inside is exactly zero. Anything left over would move more of them.",
          items: [
            { t: 'rect', x: 330, y: 150, w: 320, h: 330, col: 'ink', fill: 'rgba(159,179,164,.1)', lw: 3, at: 0 },
            ...[190, 260, 330, 400, 450].flatMap(y => [ar(90, y, 318, y, { at: 0 }), ar(664, y, 890, y, { at: 0 })]), ...[190, 260, 330, 400, 450].map(y => ar(340, y, 640, y, { at: 0, until: 3.4, col: 'rgba(228,238,178,.5)' })),
            ...el0.map(([x, y], i) => ({ t: 'charge', x: `${x}-${x - 346}*${ease(.3 + i * .5, 4 + i * .65)}`, y: 168 + i * 32.5, q: -1, r: 9, at: 1 })),
            ...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => plus(634, 168 + i * 32.5, { at: 2 })),
            ar(600, 232, 390, 232, { col: 'gold', w: 3, at: 3, until: 4 }), ar(600, 385, 390, 385, { col: 'gold', w: 3, at: 3, until: 4 }), T(495, 208, 'their own field', { al: 'c', col: 'gold', px: 17, at: 3, until: 4 }),
            T(495, 312, '$E=0$', { al: 'c', px: 34, col: 'lime', at: 4 }), T(150, 145, 'field outside', { col: 'lime', px: 17, at: 0 }) ] },
        { k: 'draw', h: 'Two lines, as promised',
          n: "Now hollow it out, and get in. Line one: in the metal, E is zero, so a surface drawn there has no flux, and no charge in total within it. Line two: could a field line still cross the hollow, from wall to wall? Carry a charge along it, then back through the metal for free, and you'd gain energy every lap. Nobody gets that. There's no field in there. The charge all sits on the outside. That's a Faraday cage, and that's your car.",
          items: [
            { t: 'art', x: 330, y: 315, paths: [{ d: 'M-230 -170H230V170H-230ZM-160 -105V105H160V-105Z', fill: 'rgba(140,200,255,.2)' }, { d: 'M-230 -170H230V170H-230Z', col: 'blue', w: 4 }, { d: 'M-160 -105H160V105H-160Z', col: 'blue', w: 4 }], at: 0 },
            { t: 'person', x: 330, y: 320, s: 1, col: 'gold', at: 0.5 },
            { t: 'rect', x: 120, y: 166, w: 420, h: 298, col: 'gold', lw: 4, dash: [10, 7], at: 1.3 },
            ar(174, 244, 486, 244, { col: 'lime', w: 3, hs: 13, at: 2, until: 5 }), { t: 'path', pts: [[488, 244], [508, 244], [508, 190], [152, 190], [152, 244], [172, 244]], col: 'violet', w: 2.4, dash: [5, 6], at: 3, until: 5 },
            { t: 'charge', x: `174+314*${ramp(0, 3, '(t-5*floor(t/5))')}-314*${ramp(3.3, 4.8, '(t-5*floor(t/5))')}`, y: `244-54*${ramp(3, 3.3, '(t-5*floor(t/5))')}+54*${ramp(4.8, 5, '(t-5*floor(t/5))')}`, q: 1, r: 10, at: 3, until: 5 },
            { t: 'strike', x1: 290, y1: 225, x2: 370, y2: 263, at: 4, until: 5.5 }, { t: 'strike', x1: 370, y1: 225, x2: 290, y2: 263, at: 4, until: 5.5 },
            ...[120, 190, 260, 330, 400, 470, 540].flatMap(x => [plus(x, 128, { at: 6 }), plus(x, 502, { at: 6 })]), ...[170, 240, 310, 380, 450].flatMap(y => [plus(84, y, { at: 6 }), plus(576, y, { at: 6 })]),
            T(614, 190, '1. In the metal $E=0$, so', { px: 20, at: 1 }), T(614, 225, 'flux $=0$ and $Q_{\\text{inside}}=0$', { px: 20, col: 'gold', at: 1.5 }), T(614, 300, '2. A line in the hollow', { px: 20, at: 2 }), T(614, 335, 'is free energy. No.', { px: 20, col: 'red', at: 3.5 }), T(614, 375, '$E=0$ in there too', { px: 20, col: 'lime', at: 5 }), T(614, 450, 'Faraday cage', { px: 26, at: 7 }) ] },
        { k: 'calc', h: 'A charge in a shell', q: 'A $+2.0\\,\\text{nC}$ charge is held at the centre of a neutral metal shell, inner radius $5.0\\,\\text{cm}$, outer radius $8.0\\,\\text{cm}$. Find the charge on each wall, and $E$ at $3.0$, $6.0$ and $10.0\\,\\text{cm}$.',
          qn: 'A charge of plus two nanocoulombs is held at the centre of a neutral metal shell, from five to eight centimetres in radius. Find the charge on each wall, and the field at three, six and ten centimetres.',
          fig: [ { t: 'art', x: 755, y: 300, paths: [{ d: ball(0, 0, 150) + ball(0, 0, 94).replace(/0 1 1/g, '0 1 0'), fill: 'rgba(140,200,255,.2)' }, { d: ball(0, 0, 150), col: 'blue', w: 3 }, { d: ball(0, 0, 94), col: 'blue', w: 3 }] }, { t: 'charge', x: 755, y: 300, q: 1, r: 14 },
            circ(755, 300, 113, { col: 'gold', w: 3, dash: [8, 6], step: 1 }), ...Array.from({ length: 10 }, (_, i) => minus(755 + 80 * cos(i * PI / 5 + .3), 300 + 80 * sin(i * PI / 5 + .3), { step: 1 })), ...Array.from({ length: 12 }, (_, i) => plus(755 + 165 * cos(i * PI / 6), 300 + 165 * sin(i * PI / 6), { step: 2 })) ],
          steps: [
            { s: 'At $3.0\\,\\text{cm}$: $E=\\dfrac{(8.99\\times10^9)(2.0\\times10^{-9})}{0.030^2}=2.0\\times10^{4}\\,\\text{N C}^{-1}$', why: 'our sphere holds only the point charge', n: "At three centimetres our sphere holds just the point charge. The usual formula gives two times ten to the four newtons per coulomb." },
            { s: 'At $6.0\\,\\text{cm}$: $E=0$, so the inner wall has $-2.0\\,\\text{nC}$', why: 'zero field, zero flux, zero total charge', n: 'At six we are inside the metal, so the field is zero. Then the total within is zero, and the inner wall must carry minus two.' },
            { s: 'Outer wall: $+2.0\\,\\text{nC}$', why: 'the shell is neutral', n: 'The shell is neutral overall, so plus two is left on the outside.' },
            { s: 'At $10.0\\,\\text{cm}$: $E=\\dfrac{(8.99\\times10^9)(2.0\\times10^{-9})}{0.100^2}=1.8\\times10^{3}\\,\\text{N C}^{-1}$', why: 'total inside: $2-2+2$', n: "At ten centimetres the total is plus two again: one point eight times ten to the three. From out here, you can't tell the shell is there." } ] } ] },

      { t: 'The height map', sub: 'One number instead of three', s: [
        { k: 'draw', h: 'Voltage is height',
          n: "A field is an arrow at every point. Here's a simpler map: one number at every point, the energy per coulomb. Call it potential, in volts. A plus charge is a hill, and a minus charge is a pit. Let go of a positive charge, and it rolls down. An electron is awkward: it rolls up. And the field is just the slope, pointing downhill.",
          items: [
            ln(70, 330, 900, 330, { col: 'dim', dash: [5, 7], w: 1.5, at: 1 }), T(905, 350, '0 V', { al: 'r', col: 'dim', px: 17, at: 2 }), ar(70, 500, 70, 125, { col: 'axis', w: 1.8, at: 2 }), T(84, 128, '$V$', { col: 'violet', px: 22, at: 2 }),
            { t: 'path', pts: arc(160, u => 80 + 810 * u, u => hill(80 + 810 * u)), col: 'violet', w: 5, at: 3 },
            { t: 'charge', x: 240, y: 512, q: 1, r: 17, at: 3 }, { t: 'charge', x: 720, y: 512, q: -1, r: 17, at: 3.5 },
            { t: 'charge', x: dn, y: `${hy(dn)}-14`, q: 1, r: 12, at: 4, until: 5 }, { t: 'charge', x: up, y: `${hy(up)}-14`, q: -1, r: 12, at: 5, until: 6 },
            ar(400, 280, 560, 280, { w: 4, hs: 13, at: 6 }), T(480, 255, '$\\vec E$ points downhill', { al: 'c', col: 'lime', at: 6 }), T(480, 430, '$\\vec E=-\\nabla V$', { al: 'c', px: 26, col: 'lime', at: 6.5 }) ] },
        { k: 'draw', h: 'Contour lines',
          n: "Seen from above, it's a contour map. Each dashed curve is an equipotential, all at one voltage. Field lines cross them at right angles, straight down the slope. Walk along a contour, and you do no work. This middle one is at zero volts all the way, yet the field on it isn't zero. You're on the side of a hill, at sea level.",
          items: [
            { t: 'equip', charges: [{ x: 300, y: 312, q: 1 }, { x: 660, y: 312, q: -1 }], levels: [-.05, -.022, -.0115, -.006, -.0025, .0025, .006, .0115, .022, .05], region: [60, 105, 900, 530], col: 'violet', at: 1 },
            { t: 'field', charges: [{ x: 300, y: 312, q: 1 }, { x: 660, y: 312, q: -1 }], lines: 14, region: [60, 105, 900, 530], col: 'rgba(228,238,178,.6)', at: 2 },
            { t: 'charge', x: 300, y: 312, q: 1, r: 18, at: 0 }, { t: 'charge', x: 660, y: 312, q: -1, r: 18, at: 0.3 },
            ln(480, 108, 480, 526, { col: 'violet', w: 4, at: 3 }), T(492, 508, '$V=0$', { col: 'violet', px: 22, at: 4 }), circ(480, '312+150*sin(0.9*t)', 9, { fill: 'gold', col: 'gold', dur: .2, at: 3 }), ar(480, 312, 575, 312, { w: 5, hs: 14, at: 4.5 }), T(530, 288, '$\\vec E$', { al: 'c', col: 'lime', px: 22, at: 4.5 }) ] },
        { k: 'calc', h: 'The ring again, the easy way', q: 'A point charge gives $V=\\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac Qr$, and potentials add as plain numbers. Find $V$ on the axis of a ring (charge $Q$, radius $R$), and from it $E$.',
          qn: 'A point charge gives Q over r, and potentials add as plain numbers, not arrows. Find V on the axis of our ring, and from it the field.',
          fig: [ { t: 'art', x: 640, y: 300, paths: [{ d: 'M26 0A26 120 0 1 1 -26 0A26 120 0 1 1 26 0Z', col: 'rose', w: 6 }] }, ln(600, 300, 920, 300, { col: 'dim', dash: [6, 7], w: 1.6 }), circ(860, 300, 7, { fill: 'ink', col: 'ink' }), T(744, 325, '$x$', { al: 'c', px: 22 }), T(590, 240, '$R$', { al: 'c', px: 22 }), { t: 'brace', x1: 606, y1: 182, x2: 606, y2: 298 }, ln(640, 300, 640, 184, { col: 'dim', w: 1.6 }),
            ln(640, 180, 860, 300, { col: 'violet', w: 3, step: 0 }), ln(640, 420, 860, 300, { col: 'violet', w: 3, step: 0 }), T(770, 212, '$\\sqrt{x^2+R^2}$', { al: 'c', col: 'violet', px: 21, step: 0 }), ar(868, 300, 930, 300, { w: 5, hs: 13, step: 1 }), T(900, 272, '$E$', { al: 'c', col: 'lime', px: 22, step: 1 }) ],
          steps: [
            { s: '$V=\\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{Q}{\\sqrt{x^2+R^2}}$', why: 'every piece is the same distance away', n: 'Every piece of the ring is the same distance from you. So V takes one line: no arrows, no cosines.' },
            { s: '$E=-\\dfrac{dV}{dx}=\\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{Qx}{(x^2+R^2)^{3/2}}$', why: 'the chain rule brings down $x$', n: 'Take minus the slope, and there is the field we worked so hard for.' },
            { s: 'Check: $x\\gg R$ gives $\\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{Q}{x^2}$, and $x=0$ gives $0$', why: 'test it where you know the answer', n: 'And check it where you already know. Far off it is a point charge, and at the centre it is zero.' } ] },
        { k: 'tip', warn: true, h: 'Two zeros that are not the same', wrong: '$V=0$ here, so $E=0$ here.', strikeAt: 1,
          p: '$E$ is the slope of $V$, not its value. Halfway between $+q$ and $-q$: $V=0$ and $E$ is large. Inside charged metal: $E=0$ and $V$ may be thousands of volts.',
          n: "So never say: V is zero, so E is zero. E is the slope, not the height. It fails the other way too: inside charged metal the field is zero, at perhaps thousands of volts. It's a flat hilltop." } ] },

      { t: 'Storing charge', sub: 'Capacitors, and where the energy sits', s: [
        { k: 'draw', h: 'Filling a capacitor',
          n: "Two plates, and we carry charge across, a little at a time. The first bit costs nothing. But every bit pushes back on the next, so voltage climbs in step with the charge. Charge over voltage is fixed: the capacitance. The work is the area under this line, half Q V. Half, because on average you only fought half the final voltage.",
          items: [
            ln(130, 160, 130, 460, { col: 'rose', w: 8, at: 0 }), ln(400, 160, 400, 460, { col: 'blue', w: 8, at: 0 }),
            ...[0, 1, 2].map(i => ({ t: 'charge', x: `385-240*(0.35*t+${i / 3}-floor(0.35*t+${(i / 3).toFixed(4)}))`, y: 200 + i * 110, q: 1, r: 11, at: 0.5 })),
            ...[0, 1, 2, 3, 4, 5, 6].flatMap(i => [plus(104, 180 + i * 43, { at: .8 + i * .33 }), minus(426, 180 + i * 43, { at: .8 + i * .33 })]),
            { t: 'graph', x: 590, y: 190, w: 300, h: 240, xr: [0, 1.15], yr: [0, 1.15], fns: [{ f: 'x', a: 0, b: 1, col: 'violet', fill: 'rgba(201,180,255,.16)' }], trace: { f: 0, x: ramp(0, 12) }, at: 1 },
            T(604, 158, 'voltage', { col: 'violet', at: 2 }), T(890, 458, 'charge moved', { al: 'r', at: 2 }), T(640, 232, '$C=\\dfrac{Q}{V}$', { px: 24, at: 3 }), T(790, 385, '$\\tfrac12QV$', { px: 24, al: 'c', col: 'violet', at: 4 }) ] },
        { k: 'eq', h: 'Two flat plates',
          lines: ['E=\\frac{\\sigma}{\\varepsilon_0}=\\frac{Q}{\\varepsilon_0A},\\qquad V=Ed', 'C=\\frac{Q}{V}=\\frac{\\varepsilon_0A}{d}', 'U=\\tfrac12CV^2=\\tfrac12\\,\\varepsilon_0E^2\\times(Ad)', 'u=\\tfrac12\\,\\varepsilon_0E^2\\ \\text{ in every cubic metre}'], box: 3, at: [0, 2, 3, 5.5],
          note: 'One farad at a gap of $0.1\\,\\text{mm}$: plates of about $11\\,\\text{km}^2$.',
          n: "Between plates, E is sigma over epsilon nought; you just showed that. Times the gap, that's the voltage. So C is epsilon nought A over d: big plates, small gap. Now put V equals E d into the energy. What's left is A times d, the volume of the gap. So the energy isn't on the plates. It's in the field, so much in every cubic metre." },
        { k: 'calc', h: 'Pull the plates apart', q: 'Plates of area $0.020\\,\\text{m}^2$ are $0.50\\,\\text{mm}$ apart. They are charged to $100\\,\\text{V}$, then cut off from the supply. You pull them to twice the gap. Find the new voltage, your work, and the force you pull with.',
          qn: 'Plates of nought point nought two square metres are half a millimetre apart. They are charged to one hundred volts, then cut off from the supply. You pull them to twice the gap. Find the new voltage, your work, and the force.',
          fig: [ ln(650, 160, 650, 440, { col: 'rose', w: 7 }), ln(725, 160, 725, 440, { col: 'dim', w: 3, dash: [8, 8] }), ln(`725+75*${ease(0, 1.5)}`, 160, `725+75*${ease(0, 1.5)}`, 440, { col: 'blue', w: 7, dur: .2, step: 1 }), ...[190, 245, 300, 355, 410].map(y => ar(662, y, `712+75*${ease(0, 1.5)}`, y, { dur: .2, step: 1 })),
            { t: 'brace', x1: 652, y1: 470, x2: 798, y2: 470, step: 1 }, T(735, 496, '$2d$', { al: 'c', step: 1 }), T(735, 130, '$E$ the same', { al: 'c', col: 'lime', step: 1 }), ar(806, 300, 880, 300, { col: 'gold', w: 5, hs: 14, step: 3 }), T(845, 270, '$F$', { al: 'c', col: 'gold', px: 22, step: 3 }) ],
          steps: [
            { s: '$C=\\dfrac{\\varepsilon_0A}{d}=354\\,\\text{pF}$, $\\;Q=CV=3.54\\times10^{-8}\\,\\text{C}$', why: 'cut off, so $Q$ is fixed', n: "First question, always: what is fixed? They're cut off, so the charge is. C is three hundred and fifty four picofarads, and Q is C V." },
            { s: 'Same $Q$, same $E$. Twice the gap: $V=200\\,\\text{V}$', why: '$E=Q/\\varepsilon_0A$ has no $d$ in it', n: "The field depends on the charge, not the gap, so it stays. Twice the gap gives twice the voltage: two hundred." },
            { s: '$U=\\tfrac12QV$: from $1.77$ to $3.54\\,\\mu\\text{J}$. Work $=1.77\\,\\mu\\text{J}$', why: 'twice the volume of field', n: "So the energy doubles, from one point seven seven microjoules. You paid for that, by pulling. You made more field." },
            { s: '$F=\\dfrac{1.77\\times10^{-6}}{0.50\\times10^{-3}}=3.5\\times10^{-3}\\,\\text{N}$', why: 'work $=F\\times$ distance, $F$ constant', n: "Divide by the distance, and the pull is three point five millinewtons. No formula for that force needed." } ] },
        { k: 'q', q: 'The same plates, pulled to twice the gap, but with the battery left connected. What happens?',
          qn: 'Same plates, same pull, but now the battery stays connected. What happens?',
          o: ['$V$ doubles, $U$ doubles', '$Q$ halves, $U$ halves', '$Q$ stays, $U$ stays', '$Q$ halves, $U$ doubles'], c: 1, a: '$Q$ halves, $U$ halves',
          w: ['Now $V$ is fixed. $C$ halves', '$Q=CV$ halves, and $U=\\tfrac12CV^2$ halves', 'A is the answer for plates that are cut off'],
          an: "Both halve. This time V is fixed. C halves, so the charge halves, and so does a half C V squared. The missing charge went back into the battery. A is the last example again." },
        { k: 'q', q: 'A $2\\,\\mu\\text{F}$ capacitor at $12\\,\\text{V}$ is joined to an empty $4\\,\\mu\\text{F}$ one. What is the voltage after, and what happens to the energy?',
          qn: 'A two microfarad capacitor at twelve volts is joined to an empty four microfarad one. What is the voltage after, and what happens to the energy?',
          o: ['$6\\,\\text{V}$, half is lost', '$4\\,\\text{V}$, two thirds is lost', '$4\\,\\text{V}$, none is lost', '$6.9\\,\\text{V}$, none is lost'], c: 1, a: '$4\\,\\text{V}$; from $144$ to $48\\,\\mu\\text{J}$',
          w: ['Charge is kept: $2\\times12=24\\,\\mu\\text{C}$, now on $6\\,\\mu\\text{F}$: $4\\,\\text{V}$', 'Energy: $\\tfrac12(2)(12^2)=144\\,\\mu\\text{J}$, then $\\tfrac12(6)(4^2)=48\\,\\mu\\text{J}$', 'The rest heats the wires, or leaves as a spark', 'D keeps the energy instead of the charge'],
          an: 'B. Charge is what is kept: twenty four microcoulombs, spread over six microfarads, is four volts. The energy drops from one hundred and forty four to forty eight. The rest warms the wires, or leaves as a spark. D assumes the energy is kept.' },
        { k: 'draw', h: 'Fill the gap with something',
          n: "Slide an insulator into the gap. Its molecules can't leave, but they can turn. Each minus end swings towards the plus plate. Together they make a small field backwards, and the total gets weaker by a factor kappa. So the capacitance goes up by kappa. For paper that's three or four. For water, about eighty.",
          items: [
            ln(150, 130, 150, 480, { col: 'rose', w: 8, at: 0 }), ln(470, 130, 470, 480, { col: 'blue', w: 8, at: 0 }), ...[0, 1, 2, 3, 4, 5, 6].flatMap(i => [plus(124, 155 + i * 50, { at: 0 }), minus(496, 155 + i * 50, { at: 0 })]),
            { t: 'rect', x: 180, y: 122, w: 260, h: 366, col: 'dim', fill: 'rgba(159,179,164,.1)', lw: 1.6, at: 0 },
            ...mol.map(([x, y, a], i) => ({ t: 'art', x, y, rot: `${a}*(1-${ease(.5 + (i % 4) * .2, 4)})+7*sin(2*t+${i})`, paths: [{ d: 'M-16 0H16', col: 'dim', w: 5 }, { d: ball(-16, 0, 12), fill: '#0f2b26', col: 'blue', w: 2.4 }, { d: ball(16, 0, 12), fill: '#0f2b26', col: 'rose', w: 2.4 }, { d: 'M-22 0H-10', col: 'blue', w: 2.6 }, { d: 'M10 0H22M16 -6V6', col: 'rose', w: 2.6 }], at: 1 })),
            ...[209, 297, 385].map(y => ar(425, y, 195, y, { col: 'gold', w: 2.6, at: 3 })), T(310, 515, 'their field, backwards', { al: 'c', col: 'gold', px: 17, at: 3 }),
            T(570, 190, '$E\\to E/\\kappa$', { px: 26, col: 'lime', at: 3.5 }), T(570, 250, '$C\\to\\kappa C$', { px: 26, at: 4 }), T(570, 340, 'paper: $\\kappa\\approx3$ to $4$', { px: 20, at: 5 }), T(570, 380, 'water: $\\kappa\\approx80$', { px: 20, at: 6 }) ] },
        { k: 'tip', more: true, h: 'How big is an electron?',
          p: 'Field energy round a charged ball of radius $a$: $\\displaystyle\\int_a^\\infty\\tfrac12\\varepsilon_0E^2\\,4\\pi r^2\\,dr=\\frac{e^2}{8\\pi\\varepsilon_0a}$. For a point it is infinite. To stay below $m_ec^2$ needs $a\\gtrsim10^{-15}\\,\\text{m}$, and experiments say it is far smaller.',
          n: "One loose end. Add up the field energy round an electron, and the smaller you make it, the more you get. For a point, it's infinite. To stay below m c squared, it must be about ten to the minus fifteen metres across. Experiments say it's far smaller. Classical physics has no answer." } ] },

      { t: 'Sparks', sub: 'All of it, in one metal ball', s: [
        { k: 'xq', ctx: 'A metal ball of radius $15\\,\\text{cm}$ stands on an insulating rod in air. Air breaks down and sparks at $3.0\\times10^{6}\\,\\text{V m}^{-1}$.',
          ctxn: 'A metal ball of radius fifteen centimetres stands on an insulating rod. Air sparks at three times ten to the six volts per metre.',
          fig: [ ln(760, 470, 760, 532, { col: 'dim', w: 9 }), circ(760, 420, 50, { col: 'blue', fill: 'rgba(140,200,255,.16)', w: 3 }), ...Array.from({ length: 10 }, (_, i) => plus(760 + 38 * cos(i * PI / 5), 420 + 38 * sin(i * PI / 5), { px: 17 })), ...Array.from({ length: 10 }, (_, i) => { const a = i * PI / 5 + PI / 10; return ar(760 + 58 * cos(a), 420 + 58 * sin(a), 760 + 90 * cos(a), 420 + 90 * sin(a)); }).filter((_, i) => i !== 2) ],
          parts: [
            { q: 'Find the greatest charge it can hold.', qn: 'Find the greatest charge it can hold.', m: 2,
              a: ['M1 $E=\\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{Q}{R^2}$ at the surface', 'A1 $Q=\\dfrac{(3.0\\times10^6)(0.15)^2}{8.99\\times10^9}=7.5\\times10^{-6}\\,\\text{C}$'],
              an: "Outside, it acts like a point charge. So Q is E R squared over the constant: seven point five microcoulombs. That's all a ball this size can hold." },
            { q: 'Find its potential then, and the energy of its field.', qn: 'Find its potential then, and the energy of its field.', m: 3,
              a: ['M1 $V=\\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{Q}{R}=ER$', 'A1 $V=(3.0\\times10^6)(0.15)=450\\,\\text{kV}$', 'A1 $U=\\tfrac12QV=1.7\\,\\text{J}$'],
              w: '$QV$ without the half loses the last mark.',
              an: "V is just E times R: four hundred and fifty thousand volts. The energy, half Q V, is one point seven joules. A frightening voltage, with the energy of an apple falling two metres." },
            { q: 'A wire joins it to a small ball, radius $3.0\\,\\text{cm}$, far away. Which sparks first, and why?', qn: 'A wire now joins it to a small ball, of radius three centimetres, far away. Where does air spark first, and why?', m: 3,
              a: ['B1 Joined metal: both at the same $V$', 'M1 $E=V/R$ at each surface', 'A1 Five times stronger at the small ball, so it sparks there first'],
              an: "Joined by metal, they share one potential. The field at a surface is V over R, and the small ball has a fifth of the radius. So its field is five times stronger, and it sparks first. That's why charge leaks from sharp points." } ] },
        { k: 'sum', p: ['$E$: force per coulomb. Fields add as arrows', 'Flux out of any closed surface $=Q_{\\text{inside}}/\\varepsilon_0$', 'Ball $1/r^2$, wire $1/r$, sheet constant', 'Metal at rest: $E=0$ inside, charge on the outside', '$V$ is height, $\\vec E$ is the slope downhill', '$C=\\varepsilon_0A/d$, $U=\\tfrac12CV^2$, and it sits in the field: $\\tfrac12\\varepsilon_0E^2$'], at: [1, 2, 3, 4, 5, 6],
          n: "Put it together. The field is force per coulomb. Count what comes out of a closed surface, and you know the charge inside. Match the surface to the shape, and it takes two lines. In metal at rest the field is zero. Potential is height, and the field is its slope. Energy sits in the field itself. So next time you're in a storm, stay in the car, and don't credit the tyres." } ] },
    ],
  });
})();
