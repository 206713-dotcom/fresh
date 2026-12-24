/* OFM 16.1 · EMF, internal resistance and Kirchhoff's laws (video lesson). Colours: E lime, r and lost volts rose,
   load R and terminal p.d. blue, current gold, power violet. */
(function () {
  'use strict';
  // the amount of d that lies in [a, b] (0 … b − a), written with abs so the kit's expressions can use it
  const seg = (d, a, b) => `(abs(${d}-${a})-abs(${d}-${b})+${b - a})/2`;

  // one coulomb's potential, round the loop: position u (0…10) → potential (0…6)
  const U = '(t-10*floor(t/10))';
  const Vu = `(6*${seg(U, 1, 2)}-${seg(U, 2, 3)}-2.5*${seg(U, 6, 8)})`;

  // a test charge walking clockwise round a 400 × 250 loop, corner (200, 420), once every 13 s
  const D = '(100*t-1300*floor(t/13))';
  const loopX = `200+${seg(D, 250, 650)}-${seg(D, 900, 1300)}`;
  const loopY = `420-${seg(D, 0, 250)}+${seg(D, 650, 900)}`;

  // the cube: front face A B C D, back face E F G H (A to G is the body diagonal)
  const P = { A: [300, 430], B: [500, 430], C: [500, 230], D: [300, 230], E: [430, 340], F: [630, 340], G: [630, 140], H: [430, 140] };
  const HIDDEN = ['AE', 'EF', 'EH'];
  const edge = (e, o) => Object.assign({ t: 'line', x1: P[e[0]][0], y1: P[e[0]][1], x2: P[e[1]][0], y2: P[e[1]][1], col: 'dim', w: 2, dash: HIDDEN.includes(e) ? [6, 6] : null }, o || {});
  const cube = (at, dur) => ['AB', 'BC', 'CD', 'DA', 'EF', 'FG', 'GH', 'HE', 'AE', 'BF', 'CG', 'DH'].map(e => edge(e, { at, dur }));
  const cubeLabels = at => [
    { t: 'text', x: 285, y: 452, s: '$A$', al: 'r', at }, { t: 'text', x: 645, y: 128, s: '$G$', at },
    { t: 'arrow', x1: 230, y1: 500, x2: 292, y2: 438, col: 'gold', w: 2.4, at }, { t: 'text', x: 222, y: 500, s: '$I$', col: 'gold', al: 'r', at },
    { t: 'arrow', x1: 638, y1: 134, x2: 700, y2: 104, col: 'gold', w: 2.4, at }, { t: 'text', x: 708, y: 104, s: '$I$', col: 'gold', at }];
  const node = (x, y) => ({ t: 'node', a: [x, y], b: [x, y] });

  BVL.add('ofm-16-1', {
    title: "EMF, internal resistance and Kirchhoff's laws",
    intro: "Why a battery's voltage sags under load, how to measure its emf and internal resistance, which load takes the most power, and how Kirchhoff's two laws (and a little symmetry) solve any circuit.",
    chapters: [
      { t: 'Where did three volts go?', sub: 'A battery that sags under load', s: [
        { k: 'draw', h: 'Turn the key and the lights dim', n: "A car battery has an E M F of twelve point six volts, and a tiny internal resistance, two hundredths of an ohm. With the headlamps on, its terminals read twelve point four volts. Now turn the key. The starter motor pulls a hundred and fifty amps, the lamps dim, and the voltmeter falls below ten. Same E M F, so where did three volts go?",
          items: [
            { t: 'circuit', parts: [{ t: 'wire', a: [200, 150], b: [200, 190] }, { t: 'cell', a: [200, 190], b: [200, 240] }, { t: 'wire', a: [200, 240], b: [200, 280] }, { t: 'res', a: [200, 280], b: [200, 360], col: 'rose' }, { t: 'wire', a: [200, 360], b: [200, 430] },
              { t: 'wire', a: [200, 150], b: [440, 150] }, { t: 'lamp', a: [440, 150], b: [440, 430], on: true }, { t: 'wire', a: [440, 430], b: [200, 430] }], at: 0, dur: 2.5 },
            { t: 'rect', x: 165, y: 172, w: 70, h: 208, col: 'dim', dash: [6, 5], at: 0.2 },
            { t: 'text', x: 150, y: 215, s: '$E = 12.6\\,\\text{V}$', col: 'lime', al: 'r', at: 0.3 },
            { t: 'text', x: 150, y: 320, s: '$r = 0.020\\,\\Omega$', col: 'rose', al: 'r', at: 0.6 },
            { t: 'text', x: 462, y: 290, s: 'headlamps', col: 'dim', px: 16, at: 1 },
            { t: 'flow', pts: [[200, 430], [200, 150], [440, 150], [440, 430]], close: true, speed: 35, at: 1 },
            { t: 'meter', x: 820, y: 250, r: 60, f: '0.77', label: 'V', at: 1.2, until: 3.5 },
            { t: 'text', x: 820, y: 290, s: '$12.4\\,\\text{V}$', col: 'blue', al: 'c', at: 1.4, until: 3.5 },
            { t: 'circuit', parts: [{ t: 'wire', a: [440, 150], b: [640, 150] }, { t: 'switch', a: [640, 150], b: [640, 230], closed: true }, { t: 'wire', a: [640, 230], b: [640, 250] }, { t: 'res', a: [640, 250], b: [640, 390], col: 'violet' }, { t: 'wire', a: [640, 390], b: [640, 430] }, { t: 'wire', a: [640, 430], b: [440, 430] }], at: 2, dur: 1.5 },
            { t: 'text', x: 658, y: 330, s: 'starter', col: 'violet', px: 16, at: 3 },
            { t: 'flow', pts: [[200, 430], [200, 150], [640, 150], [640, 430]], close: true, speed: 150, n: 30, at: 3 },
            { t: 'meter', x: 820, y: 250, r: 60, f: '0.77-0.42*(1-exp(-2.5*t))', label: 'V', at: 3.5 },
            { t: 'text', x: 820, y: 290, s: '$< 10\\,\\text{V}$', col: 'blue', al: 'c', at: 3.6 },
            { t: 'text', x: 820, y: 360, s: 'same $E$, less $V$?', col: 'gold2', al: 'c', at: 4 }] },
        { k: 'pts', h: 'By the end you can use', p: ['$V = E - Ir$ and the $V$–$I$ graph', 'The load that takes the most power', "Kirchhoff's two laws", 'Symmetry shortcuts for networks'], at: [1, 1.3, 1.6, 1.9],
          n: "By the end, you'll answer that. You'll use the terminal voltage equation and its graph, find the load that takes the most power, and solve circuits with Kirchhoff's laws and symmetry." }] },

      { t: 'Emf and lost volts', sub: 'Following one coulomb round the loop', s: [
        { k: 'def', term: 'Emf and p.d.', text: 'Emf $E$: energy converted from other forms into electrical energy, per unit charge passing through a source. P.d. $V$: electrical energy converted into other forms, per unit charge, between two points. Both in volts, $\\text{J C}^{-1}$.',
          n: "Learn these word for word. E M F is energy converted from other forms into electrical energy, per unit charge passing through a source. Potential difference is the reverse conversion, per unit charge." },
        { k: 'draw', h: "One coulomb's journey", n: "Follow one coulomb round a circuit, and plot its potential. Inside the cell, chemical energy lifts it by the E M F. But the cell resists the current, so the charge loses I times little r before it leaves. These are the lost volts. The wires change almost nothing. Then the load takes I R, back to the start.",
          items: [
            { t: 'graph', x: 120, y: 150, w: 720, h: 280, xr: [0, 10], yr: [0, 7], fns: [], at: 0, dur: 1.2 },
            { t: 'text', x: 130, y: 132, s: 'potential', col: 'dim', px: 16, at: 0.2 },
            { t: 'text', x: 858, y: 405, s: 'position', col: 'dim', px: 16, at: 0.2 },
            { t: 'path', pts: [[120, 430], [192, 430]], col: 'dim', w: 3.4, at: 0.5, dur: 0.6 },
            { t: 'mover', x: `120+72*${U}`, y: `430-40*${Vu}`, r: 7, trail: 1.2, at: 1 },
            { t: 'path', pts: [[192, 430], [264, 190]], col: 'lime', w: 3.4, at: 1 },
            { t: 'text', x: 205, y: 320, s: '$+E$', col: 'lime', al: 'r', at: 1.3 },
            { t: 'path', pts: [[264, 190], [336, 230]], col: 'rose', w: 3.4, at: 2 },
            { t: 'text', x: 350, y: 196, s: '$-Ir$, the lost volts', col: 'rose', at: 2.5 },
            { t: 'brace', x1: 192, y1: 468, x2: 336, y2: 468, at: 3 },
            { t: 'text', x: 264, y: 494, s: 'inside the cell', col: 'dim', px: 16, al: 'c', at: 3.2 },
            { t: 'path', pts: [[336, 230], [552, 230]], col: 'dim', w: 3.4, at: 4 },
            { t: 'path', pts: [[552, 230], [696, 430]], col: 'blue', w: 3.4, at: 5 },
            { t: 'text', x: 632, y: 310, s: '$-IR = -V$', col: 'blue', at: 5.2 },
            { t: 'brace', x1: 552, y1: 468, x2: 696, y2: 468, at: 5.4 },
            { t: 'text', x: 624, y: 494, s: 'the load', col: 'dim', px: 16, al: 'c', at: 5.5 },
            { t: 'path', pts: [[696, 430], [840, 430]], col: 'dim', w: 3.4, at: 5.6, dur: 0.6 }] },
        { k: 'eq', h: 'Energy for each coulomb', lines: ['EQ = VQ + IrQ', 'E = V + Ir', 'V = E - Ir', 'I = \\dfrac{E}{R + r}'], box: 2, at: [0.3, 1, 2, 3], note: 'On open circuit, $I = 0$ and $V = E$.',
          n: "A charge Q gains energy E Q in the source, gives V Q to the load, and I r Q to the cell itself. Divide by Q: E equals V plus I r. So the terminal potential difference is E minus I r. And since V is I R, the current is E over R plus r. With no current, V equals E." },
        { k: 'tip', warn: true, h: 'A cell being charged', wrong: '$V = E - Ir$ for every cell', p: 'Current forced into the $+$ terminal: $V = E + Ir$. The charger beats $E$ and also pushes $I$ through $r$.', strikeAt: 1,
          n: "A classic mistake: using E minus I r for every cell. When a charger forces current into the positive terminal, it must beat the E M F and push current through r. So V equals E plus I r." },
        { k: 'q', q: 'A $12.0\\,\\text{V}$ battery of internal resistance $0.40\\,\\Omega$ is being charged with a current of $2.5\\,\\text{A}$. The p.d. across its terminals is', qn: 'A twelve volt battery with internal resistance zero point four ohms is charged with a current of two point five amps. What is its terminal potential difference?',
          o: ['$11.0\\,\\text{V}$', '$12.0\\,\\text{V}$', '$13.0\\,\\text{V}$', '$1.0\\,\\text{V}$'], c: 2, a: '$V = E + Ir = 12.0 + (2.5)(0.40) = 13.0\\,\\text{V}$',
          w: ['Current enters the $+$ terminal, so $Ir$ is added.', '$11.0\\,\\text{V}$ uses $E - Ir$, for a cell delivering current.', '$12.0\\,\\text{V}$ forgets $r$; $1.0\\,\\text{V}$ is the p.d. across $r$ alone.'],
          an: "C, thirteen volts. Current enters the positive terminal, so the lost volts add: twelve plus one. Eleven volts is for a cell delivering current. Twelve ignores r, and one volt is the drop across r alone." }] },

      { t: 'Measuring E and r', sub: 'One straight line tells you both', s: [
        { k: 'draw', h: 'The $V$–$I$ graph of a cell', n: "To measure E and r, put the cell in series with an ammeter and a variable resistor, with a voltmeter across it. Change R, and record pairs of I and V. Since V equals E minus r I, the graph is a straight line. The intercept is E, the gradient is minus r, and the I intercept is the short circuit current, E over r.",
          items: [
            { t: 'circuit', parts: [{ t: 'wire', a: [100, 170], b: [100, 215] }, { t: 'cell', a: [100, 215], b: [100, 265] }, { t: 'wire', a: [100, 265], b: [100, 295] }, { t: 'res', a: [100, 295], b: [100, 365], col: 'rose' }, { t: 'wire', a: [100, 365], b: [100, 420] },
              { t: 'wire', a: [100, 420], b: [400, 420] }, { t: 'var', a: [400, 420], b: [400, 170], col: 'blue' }, { t: 'wire', a: [400, 170], b: [300, 170] }, { t: 'A', a: [300, 170], b: [200, 170] }, { t: 'wire', a: [200, 170], b: [100, 170] }], at: 0, dur: 2.2 },
            { t: 'rect', x: 72, y: 200, w: 56, h: 180, col: 'dim', dash: [5, 5], at: 0.2 },
            { t: 'text', x: 140, y: 240, s: '$E$', col: 'lime', at: 0.3 }, { t: 'text', x: 140, y: 330, s: '$r$', col: 'rose', at: 0.3 },
            { t: 'text', x: 425, y: 295, s: '$R$', col: 'blue', at: 0.5 },
            { t: 'circuit', parts: [node(100, 190), { t: 'wire', a: [100, 190], b: [40, 190] }, { t: 'V', a: [40, 190], b: [40, 395] }, { t: 'wire', a: [40, 395], b: [100, 395] }, node(100, 395)], at: 0.6, dur: 1.2 },
            { t: 'flow', pts: [[100, 420], [100, 170], [400, 170], [400, 420]], close: true, speed: 45, at: 1 },
            { t: 'graph', x: 540, y: 150, w: 340, h: 260, xr: [0, 3], yr: [0, 1.8], fns: [{ f: '1.5-0.6*x', col: 'blue' }], yt: [[1.5, 'E']], xt: [[2.5, 'E/r']], trace: { x: '1.2+0.9*sin(0.7*t)' }, at: 2, dur: 2 },
            { t: 'text', x: 528, y: 135, s: '$V$', col: 'dim', al: 'r', at: 2.1 }, { t: 'text', x: 902, y: 410, s: '$I$', col: 'dim', at: 2.1 },
            { t: 'hl', x: 526, y: 178, w: 34, h: 30, at: 3 },
            { t: 'text', x: 700, y: 250, s: 'gradient $= -r$', col: 'rose', at: 3.3 }] },
        { k: 'calc', h: 'Two readings are enough', q: 'A voltmeter across a cell reads $1.38\\,\\text{V}$ when the current is $0.20\\,\\text{A}$, and $1.08\\,\\text{V}$ when it is $0.80\\,\\text{A}$. Find $E$, $r$ and the short-circuit current.',
          qn: 'A voltmeter across a cell reads one point three eight volts at zero point two amps, and one point zero eight volts at zero point eight amps. Find E, r, and the short circuit current.',
          fig: [
            { t: 'graph', x: 620, y: 170, w: 290, h: 220, xr: [0, 3.2], yr: [0, 1.7], fns: [], pts: [{ x: 0.2, y: 1.38 }, { x: 0.8, y: 1.08 }] },
            { t: 'text', x: 624, y: 152, s: '$V$ / V', col: 'dim', px: 16 },
            { t: 'text', x: 905, y: 368, s: '$I$ / A', col: 'dim', px: 16, al: 'r' },
            { t: 'line', x1: 620, y1: 198.5, x2: 888.3, y2: 390, col: 'blue', w: 2.2, dash: [7, 5], step: 0 },
            { t: 'text', x: 614, y: 199, s: '$1.48$', col: 'lime', px: 16, al: 'r', step: 1 },
            { t: 'text', x: 888, y: 412, s: '$2.96$', col: 'gold', px: 16, al: 'c', step: 2 }],
          steps: [
            { s: '$r = -\\dfrac{\\Delta V}{\\Delta I} = \\dfrac{1.38 - 1.08}{0.80 - 0.20} = 0.50\\,\\Omega$', why: 'both points lie on $V = E - Ir$', n: "Both readings lie on V equals E minus I r, so r is minus the gradient: zero point three volts lost for zero point six amps more. That's zero point five zero ohms." },
            { s: '$E = 1.38 + (0.20)(0.50) = 1.48\\,\\text{V}$', why: 'add back the lost volts', n: "Add the lost volts, zero point one volts, back onto the first reading: E is one point four eight volts." },
            { s: '$I_{\\text{sc}} = \\dfrac{E}{r} = \\dfrac{1.48}{0.50} = 2.96\\,\\text{A}$', why: 'short circuit: $V = 0$', n: "On short circuit V is zero, so the current is E over r, two point nine six amps, the most this cell can give." }] },
        { k: 'q', q: 'A cell reads $9.0\\,\\text{V}$ on open circuit and $7.5\\,\\text{V}$ when it delivers $3.0\\,\\text{A}$. Its internal resistance is', qn: 'A cell reads nine volts on open circuit, and seven point five volts when it delivers three amps. What is its internal resistance?',
          o: ['$0.50\\,\\Omega$', '$2.5\\,\\Omega$', '$3.0\\,\\Omega$', '$2.0\\,\\Omega$'], c: 0, a: '$r = \\dfrac{9.0 - 7.5}{3.0} = 0.50\\,\\Omega$',
          w: ['Open circuit: $E = 9.0\\,\\text{V}$, so the lost volts are $1.5\\,\\text{V}$.', '$2.5\\,\\Omega$ is $V/I$, the load; $3.0\\,\\Omega$ is $E/I$, the whole circuit.', '$2.0\\,\\Omega$ divides the wrong way round.'],
          an: "A, half an ohm. The open circuit reading is the E M F, so one point five volts are lost, and one point five over three is zero point five. Two point five ohms is the load, and three ohms the whole circuit." }] },

      { t: 'The most power', sub: 'Matching the load to the source', s: [
        { k: 'draw', h: 'Power in the load against $R$', n: "Now connect a twelve volt battery, with three ohms inside, to a variable load. A short circuit gives the load no voltage, and a huge load takes no current: no power either way. In between is a peak, exactly where R equals r, at twelve watts. Any smaller power is reached twice, by a small load and a large one.",
          items: [
            { t: 'text', x: 560, y: 160, s: '$E = 12\\,\\text{V},\\ r = 3.0\\,\\Omega$', col: 'dim', at: 0 },
            { t: 'graph', x: 140, y: 150, w: 640, h: 280, xr: [0, 20], yr: [0, 14], fns: [{ f: '144*x/(x+3)^2', col: 'violet' }], xt: [[3, 'r'], [10, '10'], [20, '20']], yt: [[6, '6'], [12, '12']], trace: { x: '10+9*sin(0.45*t)' }, at: 0.5, dur: 2.5 },
            { t: 'text', x: 150, y: 132, s: 'load power $P$ / W', col: 'violet', px: 16, at: 0.6 },
            { t: 'text', x: 805, y: 430, s: '$R$ / $\\Omega$', col: 'blue', px: 16, at: 0.6 },
            { t: 'circle', x: 236, y: 190, r: 9, col: 'gold2', at: 2.3 },
            { t: 'text', x: 254, y: 164, s: 'maximum at $R = r$', col: 'gold2', at: 2.5 },
            { t: 'line', x1: 140, y1: 250, x2: 760, y2: 250, col: 'dim', w: 1.6, dash: [6, 6], at: 3 },
            { t: 'circle', x: 172, y: 250, r: 7, col: 'gold2', at: 3.3 }, { t: 'circle', x: 428, y: 250, r: 7, col: 'gold2', at: 3.5 }] },
        { k: 'eq', h: 'Why the peak is at $R = r$', lines: ['P = I^2R = \\dfrac{E^2R}{(R + r)^2}', '\\dfrac{dP}{dR} = E^2\\,\\dfrac{(R + r) - 2R}{(R + r)^3} = E^2\\,\\dfrac{r - R}{(R + r)^3}', 'R = r', 'P_{\\max} = \\dfrac{E^2}{4r}', '\\eta = \\dfrac{R}{R + r} = 50\\%'], box: 3, at: [1, 2, 2.7, 3, 4],
          n: "Why there? The load's power is E squared R over R plus r, all squared. Its derivative is E squared times r minus R, over R plus r cubed: zero only at R equals r. So the maximum is E squared over four r. But the efficiency is then only fifty percent." },
        { k: 'q', q: 'A battery of emf $6.0\\,\\text{V}$ and internal resistance $0.50\\,\\Omega$ is connected to a variable resistor. The greatest power the resistor can take is', qn: 'A six volt battery with internal resistance zero point five ohms drives a variable resistor. What is the greatest power the resistor can take?',
          o: ['$72\\,\\text{W}$', '$36\\,\\text{W}$', '$18\\,\\text{W}$', '$9.0\\,\\text{W}$'], c: 2, a: '$P_{\\max} = \\dfrac{E^2}{4r} = \\dfrac{36}{2.0} = 18\\,\\text{W}$',
          w: ['At $R = r$: $I = 6.0\\,\\text{A}$ and $P = I^2R = 18\\,\\text{W}$.', '$72\\,\\text{W}$ is $E^2/r$: a short circuit, all wasted inside.', '$36\\,\\text{W}$ is $EI$, the total; half heats the battery. $9.0\\,\\text{W}$ halves twice.'],
          an: "C, eighteen watts. The best load is half an ohm, so six amps flow, and the load takes thirty six times a half. Seventy two watts is the short circuit power. Thirty six watts is the total converted, half of which heats the battery." }] },

      { t: "Kirchhoff's two laws", sub: 'Charge at junctions, energy round loops', s: [
        { k: 'draw', h: 'The first law: junctions', n: "Kirchhoff's first law is about junctions. Three amps and two amps flow in, and one point five flows out here. What leaves along the last wire? Charge can't pile up, so five in means five out: three point five amps. This is conservation of charge.",
          items: [
            { t: 'line', x1: 160, y1: 170, x2: 420, y2: 300, col: 'ink', w: 2.4, at: 0 }, { t: 'line', x1: 160, y1: 430, x2: 420, y2: 300, col: 'ink', w: 2.4, at: 0 },
            { t: 'line', x1: 420, y1: 300, x2: 700, y2: 170, col: 'ink', w: 2.4, at: 0 }, { t: 'line', x1: 420, y1: 300, x2: 700, y2: 430, col: 'ink', w: 2.4, at: 0 },
            { t: 'circle', x: 420, y: 300, r: 7, col: 'ink', fill: 'ink', at: 0.2 },
            { t: 'flow', pts: [[160, 170], [420, 300]], speed: 75, n: 8, at: 1 }, { t: 'flow', pts: [[160, 430], [420, 300]], speed: 50, n: 6, at: 1 },
            { t: 'arrow', x1: 220, y1: 200, x2: 290, y2: 235, col: 'gold', at: 1 }, { t: 'text', x: 236, y: 176, s: '$3.0\\,\\text{A}$', col: 'gold', al: 'c', at: 1 },
            { t: 'arrow', x1: 220, y1: 400, x2: 290, y2: 365, col: 'gold', at: 1.2 }, { t: 'text', x: 236, y: 426, s: '$2.0\\,\\text{A}$', col: 'gold', al: 'c', at: 1.2 },
            { t: 'arrow', x1: 550, y1: 240, x2: 620, y2: 207, col: 'gold', at: 1.5 }, { t: 'text', x: 600, y: 184, s: '$1.5\\,\\text{A}$', col: 'gold', al: 'c', at: 1.5 },
            { t: 'flow', pts: [[420, 300], [700, 170]], speed: 38, n: 6, at: 1.5 },
            { t: 'arrow', x1: 550, y1: 360, x2: 620, y2: 393, col: 'gold', at: 2 }, { t: 'text', x: 600, y: 418, s: '?', col: 'gold2', al: 'c', px: 24, at: 2, until: 3.5 },
            { t: 'flow', pts: [[420, 300], [700, 430]], speed: 88, n: 9, at: 3 },
            { t: 'text', x: 430, y: 490, s: '$3.0 + 2.0 = 1.5 + I \\;\\Rightarrow\\; I = 3.5\\,\\text{A}$', al: 'c', at: 3.2 },
            { t: 'text', x: 600, y: 418, s: '$3.5\\,\\text{A}$', col: 'gold2', al: 'c', at: 3.5 },
            { t: 'text', x: 830, y: 300, s: '$\\sum I_{\\text{in}} = \\sum I_{\\text{out}}$', al: 'c', at: 4 },
            { t: 'text', x: 830, y: 345, s: 'charge is conserved', col: 'dim', px: 16, al: 'c', at: 4.2 }] },
        { k: 'draw', h: 'The second law: loops', n: "The second law is about loops. The twelve volt cell wins, and drives one amp clockwise. Walk round with a test charge, keeping a tally. Up through twelve volts: plus twelve. Two ohms: minus two. Down through four volts: minus four. Six ohms: minus six. Back at the start, the tally is zero.",
          items: [
            { t: 'circuit', parts: [{ t: 'wire', a: [200, 420], b: [200, 330] }, { t: 'cell', a: [200, 270], b: [200, 330] }, { t: 'wire', a: [200, 270], b: [200, 170] },
              { t: 'wire', a: [200, 170], b: [330, 170] }, { t: 'res', a: [330, 170], b: [470, 170], col: 'blue' }, { t: 'wire', a: [470, 170], b: [600, 170] },
              { t: 'wire', a: [600, 170], b: [600, 265] }, { t: 'cell', a: [600, 265], b: [600, 325] }, { t: 'wire', a: [600, 325], b: [600, 420] },
              { t: 'wire', a: [600, 420], b: [470, 420] }, { t: 'res', a: [470, 420], b: [330, 420], col: 'blue' }, { t: 'wire', a: [330, 420], b: [200, 420] }], at: 0.3, dur: 2.5 },
            { t: 'text', x: 178, y: 300, s: '$12\\,\\text{V}$', col: 'lime', al: 'r', at: 0.6 }, { t: 'text', x: 622, y: 295, s: '$4.0\\,\\text{V}$', col: 'lime', at: 0.7 },
            { t: 'text', x: 400, y: 140, s: '$2.0\\,\\Omega$', col: 'blue', al: 'c', at: 0.8 }, { t: 'text', x: 400, y: 455, s: '$6.0\\,\\Omega$', col: 'blue', al: 'c', at: 0.9 },
            { t: 'flow', pts: [[200, 420], [200, 170], [600, 170], [600, 420]], close: true, speed: 40, at: 1 },
            { t: 'text', x: 400, y: 295, s: '$I = 1.0\\,\\text{A}$', col: 'gold', al: 'c', at: 1.2 },
            { t: 'mover', x: loopX, y: loopY, q: 1, r: 9, at: 2 },
            { t: 'text', x: 700, y: 180, s: '$+12$', col: 'lime', at: 3 },
            { t: 'text', x: 700, y: 230, s: '$-2.0$', col: 'blue', at: 4 },
            { t: 'text', x: 700, y: 280, s: '$-4.0$', col: 'lime', at: 5 },
            { t: 'text', x: 700, y: 330, s: '$-6.0$', col: 'blue', at: 6 },
            { t: 'text', x: 700, y: 390, s: '$= 0$', col: 'gold2', at: 7 },
            { t: 'hl', x: 685, y: 370, w: 90, h: 40, at: 7.3 }] },
        { k: 'eq', h: "Kirchhoff's laws", lines: ['\\sum I_{\\text{in}} = \\sum I_{\\text{out}}', '\\sum E = \\sum IR'], at: [1, 2], note: 'Signs: $+IR$ along your current arrow, $-IR$ against it; $+E$ crossing a cell from $-$ to $+$.',
          n: "So, the two laws. At a junction, currents in equal currents out. Round a loop, E M Fs add up to I R drops, with I R plus along your arrow, and E plus from minus to plus." },
        { k: 'tip', h: 'What the mark scheme wants', p: 'Name the law and what it conserves: "By Kirchhoff\'s first law (conservation of charge)…", "By Kirchhoff\'s second law (conservation of energy)…".',
          n: "Here's one for the exam. In STPM, name the law and what it conserves: charge for the first, energy for the second. That sentence often earns a mark." },
        { k: 'calc', h: 'Two cells, three branches', q: 'Left branch: $9.0\\,\\text{V}$ and $3.0\\,\\Omega$. Middle: $6.0\\,\\Omega$. Right: $3.0\\,\\text{V}$ and $2.0\\,\\Omega$. Both cells have $+$ towards junction A and no internal resistance. Find all three currents.',
          qn: 'Left: a nine volt cell and three ohms. Middle: six ohms. Right: a three volt cell and two ohms. Both cells face junction A and have no internal resistance. Find all three currents.',
          fig: [
            { t: 'circuit', parts: [{ t: 'wire', a: [600, 170], b: [880, 170] }, { t: 'wire', a: [600, 430], b: [880, 430] },
              { t: 'wire', a: [600, 170], b: [600, 190] }, { t: 'res', a: [600, 190], b: [600, 280], col: 'blue' }, { t: 'wire', a: [600, 280], b: [600, 320] }, { t: 'cell', a: [600, 320], b: [600, 370] }, { t: 'wire', a: [600, 370], b: [600, 430] },
              { t: 'wire', a: [740, 170], b: [740, 230] }, { t: 'res', a: [740, 230], b: [740, 370], col: 'blue' }, { t: 'wire', a: [740, 370], b: [740, 430] },
              { t: 'wire', a: [880, 170], b: [880, 190] }, { t: 'res', a: [880, 190], b: [880, 280], col: 'blue' }, { t: 'wire', a: [880, 280], b: [880, 320] }, { t: 'cell', a: [880, 320], b: [880, 370] }, { t: 'wire', a: [880, 370], b: [880, 430] },
              node(740, 170), node(740, 430)] },
            { t: 'text', x: 740, y: 150, s: '$A$', al: 'c' }, { t: 'text', x: 740, y: 452, s: '$B$', al: 'c' },
            { t: 'text', x: 620, y: 235, s: '$3.0\\,\\Omega$', col: 'blue', px: 16 }, { t: 'text', x: 620, y: 352, s: '$9.0\\,\\text{V}$', col: 'lime', px: 16 },
            { t: 'text', x: 760, y: 300, s: '$6.0\\,\\Omega$', col: 'blue', px: 16 },
            { t: 'text', x: 900, y: 235, s: '$2.0\\,\\Omega$', col: 'blue', px: 16 }, { t: 'text', x: 900, y: 352, s: '$3.0\\,\\text{V}$', col: 'lime', px: 16 },
            { t: 'arrow', x1: 578, y1: 330, x2: 578, y2: 260, col: 'gold', w: 2.4, step: 0 }, { t: 'text', x: 620, y: 295, s: '$I_1$', col: 'gold', step: 0 },
            { t: 'arrow', x1: 858, y1: 330, x2: 858, y2: 260, col: 'gold', w: 2.4, step: 0 }, { t: 'text', x: 900, y: 295, s: '$I_2$', col: 'gold', step: 0 },
            { t: 'arrow', x1: 718, y1: 250, x2: 718, y2: 340, col: 'gold', w: 2.4, step: 0 }, { t: 'text', x: 712, y: 205, s: '$I_1 + I_2$', col: 'gold', al: 'r', px: 16, step: 0 }],
          steps: [
            { s: 'At A: the $6.0\\,\\Omega$ branch carries $I_1 + I_2$', why: 'first law: charge is conserved', n: "Mark I one and I two flowing up into A. By the first law, I one plus I two flows down the middle." },
            { s: 'Left: $9.0 = 3.0I_1 + 6.0(I_1 + I_2)$; right: $3.0 = 2.0I_2 + 6.0(I_1 + I_2)$', why: 'second law: energy is conserved', n: "Second law, left loop: nine volts equals three I one, plus six times I one plus I two. The right loop is the same, with three volts and two ohms." },
            { s: '$I_2 = -0.75\\,\\text{A}$, $I_1 = 1.5\\,\\text{A}$', why: 'tidy: $3I_1 + 2I_2 = 3$ and $6I_1 + 8I_2 = 3$', n: "Tidy them up and solve together. I two is minus zero point seven five amps, and I one is one point five amps." },
            { s: '$I_1 + I_2 = 0.75\\,\\text{A}$; the $3.0\\,\\text{V}$ cell is being charged', why: 'a minus sign reverses the arrow', n: "So the middle carries zero point seven five amps. The minus sign means current flows down into the three volt cell's positive terminal: the nine volt cell is charging it." }] },
        { k: 'q', q: 'Cells of emf $9.0\\,\\text{V}$ and $3.0\\,\\text{V}$, each of internal resistance $0.50\\,\\Omega$, are joined in a loop with a $5.0\\,\\Omega$ resistor so that their emfs oppose. The current is', qn: 'Cells of nine volts and three volts, each with internal resistance zero point five ohms, oppose each other in a loop with a five ohm resistor. What is the current?',
          o: ['$2.0\\,\\text{A}$', '$1.2\\,\\text{A}$', '$1.0\\,\\text{A}$', '$1.1\\,\\text{A}$'], c: 2, a: '$I = \\dfrac{9.0 - 3.0}{5.0 + 0.50 + 0.50} = 1.0\\,\\text{A}$',
          w: ['Opposing emfs subtract: $6.0\\,\\text{V}$ net; all resistances add: $6.0\\,\\Omega$.', '$2.0\\,\\text{A}$ adds the emfs; $1.2\\,\\text{A}$ ignores both $r$.', '$1.1\\,\\text{A}$ counts only one internal resistance.'],
          an: "C, one amp. Opposing E M Fs subtract to six volts, and the resistances add to six ohms. Two amps adds the E M Fs. One point two amps ignores both internal resistances, and one point one counts only one." }] },

      { t: 'Symmetry beats algebra', sub: 'The Olympiad way to see a network', s: [
        { k: 'draw', h: 'Twelve resistors on a cube', n: "An Olympiad favourite: twelve equal resistors R on the edges of a cube. What's the resistance from corner A to the opposite corner, G? Turn the cube a third of a turn about A G, and it looks the same. So the three edges from A carry I over three each, and their far ends share one potential. So do the three corners next to G.",
          items: [
            ...cube(0, 1.5), ...cubeLabels(1),
            { t: 'line', x1: 300, y1: 430, x2: 630, y2: 140, col: 'dim', w: 1.4, dash: [3, 7], at: 2 },
            edge('AB', { col: 'gold', w: 3.4, at: 3 }), edge('DA', { col: 'gold', w: 3.4, at: 3 }), edge('AE', { col: 'gold', w: 3.4, at: 3 }),
            { t: 'text', x: 400, y: 456, s: '$I/3$', col: 'gold', al: 'c', at: 3.2 }, { t: 'text', x: 286, y: 330, s: '$I/3$', col: 'gold', al: 'r', at: 3.2 }, { t: 'text', x: 382, y: 404, s: '$I/3$', col: 'gold', at: 3.2 },
            { t: 'circle', x: 500, y: 430, r: 13, col: 'rose', dash: [4, 4], at: 3.5 }, { t: 'circle', x: 300, y: 230, r: 13, col: 'rose', dash: [4, 4], at: 3.5 }, { t: 'circle', x: 430, y: 340, r: 13, col: 'rose', dash: [4, 4], at: 3.5 },
            { t: 'circle', x: 500, y: 230, r: 13, col: 'blue', dash: [4, 4], at: 4 }, { t: 'circle', x: 630, y: 340, r: 13, col: 'blue', dash: [4, 4], at: 4 }, { t: 'circle', x: 430, y: 140, r: 13, col: 'blue', dash: [4, 4], at: 4 },
            { t: 'text', x: 810, y: 260, s: 'one potential', col: 'rose', al: 'c', at: 3.6 }, { t: 'text', x: 810, y: 300, s: 'one potential', col: 'blue', al: 'c', at: 4.2 }] },
        { k: 'draw', h: 'Adding up the drops', n: "Six middle edges share the current, I over six each, and the last three carry I over three. Along any path, the drops are I R over three, I R over six and I R over three. That makes five sixths of I R, so the resistance is five sixths of R.",
          items: [
            ...cube(0, 0.6), ...cubeLabels(0),
            edge('AB', { col: 'gold', w: 3.4, at: 0, dur: 0.6 }), edge('DA', { col: 'gold', w: 3.4, at: 0, dur: 0.6 }), edge('AE', { col: 'gold', w: 3.4, at: 0, dur: 0.6 }),
            ...['BC', 'BF', 'CD', 'DH', 'EF', 'HE'].map(e => edge(e, { col: 'violet', w: 3, at: 0.2 })),
            { t: 'text', x: 518, y: 330, s: '$I/6$', col: 'violet', at: 0.4 }, { t: 'text', x: 400, y: 212, s: '$I/6$', col: 'violet', al: 'c', at: 0.4 },
            edge('CG', { col: 'gold', w: 3.4, at: 0.7 }), edge('FG', { col: 'gold', w: 3.4, at: 0.7 }), edge('GH', { col: 'gold', w: 3.4, at: 0.7 }),
            { t: 'text', x: 540, y: 168, s: '$I/3$', col: 'gold', at: 0.8 },
            { t: 'path', pts: [P.A, P.B, P.C, P.G], col: 'gold2', w: 5, at: 1 },
            { t: 'text', x: 810, y: 250, s: '$V = \\frac{IR}{3} + \\frac{IR}{6} + \\frac{IR}{3}$', al: 'c', at: 1.3 },
            { t: 'text', x: 810, y: 310, s: '$= \\frac{5}{6}\\,IR$', al: 'c', at: 2 },
            { t: 'text', x: 810, y: 390, s: '$R_{AG} = \\frac{5}{6}R$', col: 'gold2', al: 'c', px: 24, at: 2.4 },
            { t: 'hl', x: 735, y: 365, w: 150, h: 50, at: 2.6 }] },
        { k: 'q', q: 'Twelve $6.0\\,\\Omega$ resistors form the edges of a cube. The resistance between opposite corners of the cube is', qn: 'Twelve six ohm resistors form the edges of a cube. What is the resistance between opposite corners?',
          o: ['$6.0\\,\\Omega$', '$5.0\\,\\Omega$', '$4.5\\,\\Omega$', '$3.5\\,\\Omega$'], c: 1, a: '$R = \\tfrac56 \\times 6.0 = 5.0\\,\\Omega$',
          w: ['Currents $I/3$, $I/6$, $I/3$ along any path: $\\tfrac56 IR$.', '$6.0\\,\\Omega$ treats the middle stage as three in parallel, not six.', '$4.5\\,\\Omega$ is $\\tfrac34R$ (a face diagonal); $3.5\\,\\Omega$ is $\\tfrac{7}{12}R$ (one edge).'],
          an: "B, five ohms, five sixths of six. Six ohms treats the middle stage as three resistors in parallel, not six. Four point five ohms is across a face, and three point five ohms is one edge." },
        { k: 'calc', h: 'An infinite ladder', q: 'A ladder goes on for ever. Each section has $R$ in the top rail and a rung $2R$; the bottom rail has no resistance. Find the resistance $x$ between the input terminals.',
          qn: 'An infinite ladder has R in the top rail of each section, a rung of two R, and a bottom rail with no resistance. Find its input resistance, x.',
          fig: [
            { t: 'circuit', parts: [node(580, 200), node(580, 360),
              { t: 'wire', a: [580, 200], b: [595, 200] }, { t: 'res', a: [595, 200], b: [665, 200] }, { t: 'wire', a: [665, 200], b: [695, 200] }, { t: 'res', a: [680, 200], b: [680, 360] },
              { t: 'res', a: [695, 200], b: [765, 200] }, { t: 'wire', a: [765, 200], b: [795, 200] }, { t: 'res', a: [780, 200], b: [780, 360] },
              { t: 'res', a: [795, 200], b: [865, 200] }, { t: 'wire', a: [865, 200], b: [905, 200] }, { t: 'res', a: [880, 200], b: [880, 360] },
              { t: 'wire', a: [580, 360], b: [905, 360] }] },
            { t: 'text', x: 630, y: 174, s: '$R$', al: 'c' }, { t: 'text', x: 730, y: 174, s: '$R$', al: 'c' }, { t: 'text', x: 830, y: 174, s: '$R$', al: 'c' },
            { t: 'text', x: 693, y: 300, s: '$2R$', px: 16 }, { t: 'text', x: 793, y: 300, s: '$2R$', px: 16 }, { t: 'text', x: 893, y: 300, s: '$2R$', px: 16 },
            { t: 'text', x: 935, y: 280, s: '$\\cdots$', al: 'c' }, { t: 'text', x: 566, y: 280, s: '$x$', col: 'gold2', al: 'r' },
            { t: 'rect', x: 688, y: 182, w: 260, h: 196, col: 'gold2', dash: [6, 5], step: 0 }, { t: 'text', x: 818, y: 400, s: 'still $x$', col: 'gold2', al: 'c', step: 0 }],
          steps: [
            { s: 'Without its first section, the ladder is still $x$', why: 'one section changes nothing in an infinite ladder', n: "The key idea: remove the first section, and what remains is still an infinite ladder, with resistance x." },
            { s: '$x = R + \\dfrac{2R\\,x}{2R + x}$', why: 'rung parallel to the rest, then $R$ in series', n: "So the first rung, two R, is in parallel with x, and the top R is in series with that pair." },
            { s: '$x^2 - Rx - 2R^2 = 0$', why: 'multiply by $2R + x$ and collect', n: "Multiply by two R plus x and collect terms: x squared minus R x minus two R squared equals zero." },
            { s: '$(x - 2R)(x + R) = 0 \\;\\Rightarrow\\; x = 2R$', why: 'check: $R + (2R \\parallel 2R) = 2R$', n: "It factorises, and the positive root is x equals two R. Check: two R in parallel with two R is R, plus the top R makes two R." }] },
        { k: 'tip', oly: true, h: 'Look for symmetry first', p: 'Points swapped by a symmetry are at one potential: join them, or remove a resistor between them. Infinite square grid: feed $I$ in at $A$, take $I$ out at $B$, superpose: $\\tfrac I4 + \\tfrac I4 = \\tfrac I2$ in $AB$, so $R_{AB} = R/2$.',
          n: "The Olympiad habit: look for symmetry first. Points a symmetry swaps share one potential, so join them, or drop a resistor between them. In an infinite square grid, feed current in at A, take it out at B, and add: a quarter of I twice flows along A B, so the resistance is R over two." }] },

      { t: 'Exam practice', sub: 'An STPM-style question', s: [
        { k: 'xq', ctx: 'A battery of emf $E$ and internal resistance $r$ is connected to a resistor. With a $4.0\\,\\Omega$ resistor the terminal p.d. is $4.8\\,\\text{V}$; with a $9.0\\,\\Omega$ resistor it is $5.4\\,\\text{V}$.',
          ctxn: "With a four ohm load, a battery's terminal potential difference is four point eight volts. With nine ohms, it is five point four volts.",
          parts: [
            { q: 'Find $E$ and $r$.', qn: 'Find E and r.', m: 4, a: ['M1 $I = V/R$: $1.2\\,\\text{A}$ and $0.60\\,\\text{A}$', 'M1 $E = 4.8 + 1.2r$ and $E = 5.4 + 0.60r$', 'A1 $r = 1.0\\,\\Omega$', 'A1 $E = 6.0\\,\\text{V}$'], w: 'Taking $E$ as either p.d. scores nothing.',
              an: "A method mark for the currents from V over R: one point two and zero point six amps. Another for E equals V plus I r, written twice. Solving gives r equals one ohm and E equals six volts." },
            { q: 'Find the greatest power the battery can deliver to an external resistor, and the efficiency then.', m: 3, a: ['M1 greatest when $R = r = 1.0\\,\\Omega$', 'A1 $P_{\\max} = \\dfrac{E^2}{4r} = 9.0\\,\\text{W}$', 'B1 efficiency $= 50\\%$'],
              an: "Method mark for R equals r. Then E squared over four r is nine watts, and the efficiency is fifty percent." }] },
        { k: 'sum', p: ['Emf: energy per unit charge from a source', '$V = E - Ir$ delivering; $V = E + Ir$ charging', '$V$–$I$ graph: intercept $E$, gradient $-r$', 'Most power at $R = r$: $E^2/4r$, 50% efficient', 'Kirchhoff: charge at junctions, energy round loops', 'Look for symmetry before equations'], at: [1, 2, 3, 4, 5, 6],
          n: "OK, let's put it all together. E M F is energy per unit charge from a source. Delivering, V is E minus I r; charging, E plus I r. The V I graph gives E and minus r. A load equal to r takes the most power, at half efficiency. Kirchhoff's laws conserve charge and energy. And look for symmetry first." }] }]
  });
})();
