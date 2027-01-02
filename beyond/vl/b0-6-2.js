// BPhO Round 0, 6.2 — Real batteries and dividers. Video lesson script (format: beyond/FORMAT.md §7).
// Colours: current gold, internal resistance and lost volts rose, load blue, meters lime, EMF ink.
(function () {
  const P = (...a) => { const r = []; for (let i = 0; i < a.length; i += 2) r.push([a[i], a[i + 1]]); return r; };
  const T = (x, y, s, o) => Object.assign({ t: 'text', x, y, s, al: 'c', px: 19 }, o);
  const C = (parts, o) => Object.assign({ t: 'circuit', parts }, o);
  const w = (...a) => { const r = []; for (let i = 0; i < a.length - 2; i += 2) r.push({ t: 'wire', a: [a[i], a[i + 1]], b: [a[i + 2], a[i + 3]] }); return r; };
  const LAMP = '0.2621*(sqrt(x+0.3)-sqrt(0.3))';
  // a slow there-and-back from 0 to 1
  const S = '(0.5-0.5*cos(0.55*t))';

  BVL.add('b0-6-2', {
    title: 'Real batteries and dividers',
    intro: 'Why eight AA cells cannot start a car although they have the same voltage as its battery. Then everything that follows from one hidden resistor: lost volts, the best load, dividers, lying voltmeters and chargers.',
    chapters: [
      { t: 'Twelve volts is not always twelve volts', sub: 'Same voltmeter reading, very different battery', s: [
        { k: 'draw', h: 'Which one starts the car?',
          n: "Here's a car battery: twelve volts. And here are eight little double A cells in a row: also twelve volts. Join the car battery to a starter motor, and about two hundred amps rush round. The engine turns. Now try the eight cells. Under ten amps crawl round, and the motor doesn't even groan. Same twelve volts on the voltmeter. So what's different?",
          items: [
            { t: 'rect', x: 90, y: 240, w: 130, h: 90, col: 'ink', fill: 'rgba(232,189,98,.16)', at: 0 }, T(155, 275, 'car battery', { px: 18, at: 0 }), T(155, 303, '12 V', { col: 'gold', at: 0 }),
            ...Array.from({ length: 8 }, (_, i) => ({ t: 'rect', x: 520 + (i % 4) * 39, y: 250 + Math.floor(i / 4) * 40, w: 33, h: 30, col: 'ink', fill: 'rgba(140,200,255,.14)', at: 1 + i * .06 })),
            T(608, 365, 'eight AA: 12 V', { al: 'l', col: 'gold', px: 18, at: 1.4 }),
            ...[0, 1].flatMap(j => { const x = j ? 595 : 155, m = j ? 820 : 380, a = j ? 4 : 2, y = j ? 250 : 240, z = j ? 320 : 330; return [
              { t: 'path', pts: P(x, y, x, 150, m, 150, m, 245), col: 'dim', at: a }, { t: 'path', pts: P(m, 325, m, 420, x, 420, x, z + 0), col: 'dim', at: a },
              { t: 'circle', x: m, y: 285, r: 40, col: 'blue', at: a }, { t: 'line', x1: `${m}-36*cos(${j ? 0.05 : 5}*t)`, y1: `285-36*sin(${j ? 0.05 : 5}*t)`, x2: `${m}+36*cos(${j ? 0.05 : 5}*t)`, y2: `285+36*sin(${j ? 0.05 : 5}*t)`, col: 'blue', w: 5, at: a },
              { t: 'flow', pts: P(x, y, x, 150, m, 150, m, 245), speed: j ? 8 : 190, n: j ? 5 : 12, at: a }, { t: 'flow', pts: P(m, 325, m, 420, x, 420, x, z + 0), speed: j ? 8 : 190, n: j ? 4 : 11, at: a }]; }),
            T(268, 455, 'about 200 A', { col: 'gold', px: 24, at: 2.4 }), T(708, 455, 'under 10 A', { col: 'rose', px: 24, at: 5 }) ] },
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Find the hidden resistance of a battery from two readings', 'Pick the load that gets the most power', 'Split a voltage in your head, and spot when a meter spoils it', 'Read the curves of a lamp and a diode', 'Put two batteries in one circuit without losing a sign'],
          n: "The answer is one small resistor that nobody drew. Find it, and you get a whole set of Round Zero questions almost for free. Batteries, dividers, meters, chargers: it's the same two-resistor idea every time, and you won't need a calculator." },
      ] },

      { t: 'The resistor inside the battery', sub: 'EMF, lost volts and the one equation', s: [
        { k: 'draw', h: 'What is inside the case',
          n: "Picture a perfect cell. It gives every coulomb the same energy. That's the EMF: joules per coulomb, so volts. Now add a small resistor inside the same case. That's the internal resistance, little r. You can't reach the point between them. All you can touch are these two terminals. Put a load across them, and watch the charge go round. Each coulomb pays twice: once in the load, and once inside the battery.",
          items: [
            C([...w(250, 290, 250, 150), { t: 'cell', a: [250, 290], b: [250, 370] }, ...w(250, 370, 250, 450, 470, 450)], { at: 0 }), T(190, 330, '$\\mathcal{E}$', { px: 26, at: 1 }),
            T(160, 368, 'energy for', { px: 17, col: 'dim', at: 2 }), T(160, 390, 'each coulomb', { px: 17, col: 'dim', at: 2 }),
            C([{ t: 'res', a: [250, 150], b: [470, 150], col: 'rose' }], { at: 3 }), T(360, 185, '$r$', { col: 'rose', px: 24, at: 4 }),
            { t: 'rect', x: 60, y: 112, w: 410, h: 376, col: 'dim', dash: [8, 7], at: 3 }, T(152, 138, 'inside the case', { px: 17, col: 'dim', at: 3 }),
            { t: 'circle', x: 470, y: 150, r: 6, fill: 'ink', at: 6 }, { t: 'circle', x: 470, y: 450, r: 6, fill: 'ink', at: 6 }, T(548, 130, 'terminals', { px: 18, at: 6 }),
            C([...w(470, 150, 720, 150), { t: 'res', a: [720, 150], b: [720, 450], col: 'blue' }, ...w(720, 450, 470, 450)], { at: 7 }), T(760, 300, '$R$', { col: 'blue', px: 24, at: 7 }),
            { t: 'flow', pts: P(250, 300, 250, 150, 720, 150, 720, 450, 250, 450, 250, 360), close: false, speed: 75, n: 22, at: 7 },
            T(600, 180, '$I$', { col: 'gold', px: 24, at: 7 }), T(835, 300, 'pays $IR$', { col: 'blue', px: 18, at: 8 }), T(360, 222, 'pays $Ir$', { col: 'rose', px: 18, at: 8.4 }) ] },
        { k: 'eq', h: 'One loop, one equation', lines: ['\\mathcal{E} = IR + Ir', 'I = \\frac{\\mathcal{E}}{R+r}', 'V = \\mathcal{E} - Ir'], box: 2,
          note: 'No current: $V = \\mathcal{E}$. Short circuit: $V = 0$ and $I = \\mathcal{E}/r$.',
          n: "Energy in equals energy out. So the EMF is I R, plus I little r. Divide, and the current is the EMF over both resistances. What's left at the terminals is V equals the EMF minus I r. That missing I r is called the lost volts. With no current there's nothing lost, so a good voltmeter on its own reads the EMF." },
        { k: 'calc', h: 'Starting a car', q: 'A starter motor acts like $0.05\\,\\Omega$. Find the current from a car battery ($12\\,\\text{V}$, $0.01\\,\\Omega$) and from eight AA cells ($12\\,\\text{V}$, $1.2\\,\\Omega$ in all).',
          qn: 'A starter motor acts like a resistor of zero point zero five ohms. Find the current from a car battery with zero point zero one ohms inside, and from eight small cells with one point two ohms inside. Both are twelve volts.',
          steps: [
            { s: 'Car: $R + r = 0.05 + 0.01 = 0.06\\,\\Omega$', why: 'load and inside are in series', n: "Add the resistances first. For the car battery that's zero point zero six ohms." },
            { s: '$I = 12/0.06 = 200\\,\\text{A}$', why: '12 over 6 is 2, then move the point', n: 'Twelve over zero point zero six is two hundred amps.' },
            { s: 'AA: $R + r = 0.05 + 1.2 = 1.25\\,\\Omega$', why: 'now the inside is nearly all of it', n: "For the small cells it's one point two five ohms, and nearly all of that is inside the cells." },
            { s: '$I = 12/1.25 = 9.6\\,\\text{A}$', why: 'dividing by 1.25 is multiplying by 0.8', n: 'Dividing by one and a quarter is the same as multiplying by zero point eight. So nine point six amps.' },
            { s: 'Motor gets $9.6\\times0.05 = 0.48\\,\\text{V}$ of the 12 V', why: 'the rest heats the cells', n: 'The motor gets about half a volt. The other eleven and a half volts only warm up the cells. Puzzle solved.' } ],
          fig: [ C([...w(640, 250, 640, 160, 680, 160), { t: 'battery', a: [640, 250], b: [640, 350] }, ...w(640, 350, 640, 440, 850, 440), { t: 'res', a: [680, 160], b: [850, 160], col: 'rose' }, { t: 'res', a: [850, 160], b: [850, 440], col: 'blue' }]),
            T(765, 130, '$r$', { col: 'rose', px: 22 }), T(895, 300, '0.05 Ω', { col: 'blue', px: 18 }), T(592, 300, '12 V', { px: 18 }), { t: 'flow', pts: P(640, 275, 640, 160, 850, 160, 850, 440, 640, 440, 640, 325), speed: 60, n: 16 } ] },
        { k: 'draw', h: 'Why the headlights dim',
          n: "Same idea, real car. The headlight is on, and the battery is hardly working: twelve volts at the terminals. Now turn the key. The motor joins in parallel and grabs two hundred amps. All of it has to squeeze through little r, so two volts are lost. The terminals drop to ten volts, and the light goes dim. The lamp did nothing wrong. It shares a battery with something greedy.",
          items: [
            C([...w(200, 270, 200, 130, 220, 130), { t: 'battery', a: [200, 270], b: [200, 350] }, ...w(200, 350, 200, 480, 620, 480), { t: 'res', a: [220, 130], b: [340, 130], col: 'rose' }, ...w(340, 130, 620, 130), { t: 'lamp', a: [450, 130], b: [450, 480] }], { at: 0 }), T(135, 310, '12 V', { at: 0 }), T(280, 162, '$r$', { col: 'rose', px: 22, at: 0 }),
            { t: 'circle', x: 450, y: 305, r: '46+2*sin(3*t)', col: 'gold2', fill: 'rgba(245,220,162,.55)', w: 1, at: 1, until: 5 }, { t: 'circle', x: 450, y: 305, r: '23+2*sin(9*t)', col: 'gold2', fill: 'rgba(245,220,162,.22)', w: 1, at: 5 },
            C([...w(620, 130, 620, 150), { t: 'switch', a: [620, 150], b: [620, 240] }], { at: 0, until: 2 }), C([...w(620, 130, 620, 150), { t: 'switch', a: [620, 150], b: [620, 240], closed: true }], { at: 2 }),
            { t: 'circle', x: 620, y: 310, r: 40, col: 'blue', at: 0 }, C([...w(620, 240, 620, 270), ...w(620, 350, 620, 480)], { at: 0 }), T(706, 310, 'starter', { col: 'blue', at: 0 }),
            { t: 'line', x1: 584, y1: 310, x2: 656, y2: 310, col: 'blue', w: 5, at: 0, until: 3 }, { t: 'line', x1: '620-36*cos(5*t)', y1: '310-36*sin(5*t)', x2: '620+36*cos(5*t)', y2: '310+36*sin(5*t)', col: 'blue', w: 5, at: 3 },
            { t: 'flow', pts: P(200, 275, 200, 130, 450, 130, 450, 288), speed: 14, n: 7, at: 1, until: 3 }, { t: 'flow', pts: P(200, 275, 200, 130, 620, 130, 620, 268), speed: 190, n: 18, at: 3 }, { t: 'flow', pts: P(620, 352, 620, 480, 200, 480, 200, 345), speed: 190, n: 18, at: 3 },
            { t: 'line', x1: 830, y1: 480, x2: 830, y2: 180, col: 'gold', w: 24, at: 1, until: 5 }, { t: 'line', x1: 830, y1: 480, x2: 830, y2: 230, col: 'gold', w: 24, at: 5 }, { t: 'line', x1: 830, y1: 212, x2: 830, y2: 180, col: 'rose', w: 10, at: 4 },
            T(830, 140, 'terminals', { px: 18, at: 1 }), T(884, 180, '12 V', { at: 1 }), T(884, 232, '10 V', { col: 'gold', at: 5 }), T(325, 205, '$200\\times0.01 = 2$ V', { col: 'rose', px: 18, at: 4 }) ] },
        { k: 'q', q: 'A battery of EMF $6.0\\,\\text{V}$ and internal resistance $1.0\\,\\Omega$ feeds a $5.0\\,\\Omega$ resistor. A good voltmeter across its terminals reads', qn: 'A battery has an EMF of six volts and one ohm inside. It feeds a five ohm resistor. What does a good voltmeter across its terminals read?',
          o: ['$5.0\\,\\text{V}$', '$6.0\\,\\text{V}$', '$7.0\\,\\text{V}$', '$1.0\\,\\text{V}$'], c: 0, a: '$5.0\\,\\text{V}$',
          w: ['Six equal shares of $1.0\\,\\text{V}$: five outside, one inside', '$6.0\\,\\text{V}$ needs zero current', '$7.0\\,\\text{V}$ is above the EMF: impossible here'],
          an: 'Five volts. Six ohms share six volts, so one volt for each ohm: five outside and one lost inside. Seven is more than the EMF, so you can strike it out before you start.' },
      ] },

      { t: 'Two readings are enough', sub: 'The straight line of a battery', s: [
        { k: 'draw', h: 'Voltage against current',
          n: "Turn the load down, and plot what the voltmeter says against the current. At zero current we sit at the EMF. Now ask for more current. The voltage slides down a straight line. Watch the point. The steeper the line, the bigger r is, because the gradient is minus r. And where does it hit the bottom? That's the short circuit current: the most this battery can ever give.",
          items: [
            { t: 'graph', x: 150, y: 130, w: 640, h: 330, xr: [0, 7], yr: [0, 7], xt: [[2, '2'], [4, '4'], [6, '6']], yt: [[2, '2'], [4, '4'], [6, '6']], grid: true, fns: [{ f: '6-x', a: 0, b: 6, col: 'gold' }], trace: { f: 0, x: `5.6*${S}` }, at: 0 },
            T(840, 480, '$I$ / A', { at: 0 }), T(212, 118, '$V$ / V', { at: 0 }),
            T(330, 168, '$\\mathcal{E}$: nothing flowing', { px: 20, at: 1 }), T(560, 262, 'gradient $= -r$', { col: 'rose', px: 22, at: 5 }), T(788, 400, 'short circuit', { col: 'rose', px: 20, at: 7 }), { t: 'circle', x: 698.6, y: 460, r: 9, col: 'rose', at: 7 } ] },
        { k: 'calc', h: 'Read it backwards', q: 'A battery shows $5.5\\,\\text{V}$ when it supplies $0.5\\,\\text{A}$ and $4.0\\,\\text{V}$ when it supplies $2.0\\,\\text{A}$. Find $r$ and $\\mathcal{E}$.',
          qn: 'A battery shows five point five volts when it supplies half an amp, and four volts when it supplies two amps. Find its internal resistance and its EMF.',
          steps: [
            { s: 'Fall in $V$: $1.5\\,\\text{V}$. Rise in $I$: $1.5\\,\\text{A}$', why: 'differences first', n: "Don't write simultaneous equations. Take differences. The voltage fell by one and a half volts while the current rose by one and a half amps." },
            { s: '$r = 1.5/1.5 = 1.0\\,\\Omega$', why: 'extra lost volts per extra amp', n: 'So every extra amp costs one volt. That is one ohm.' },
            { s: '$\\mathcal{E} = 5.5 + 0.5\\times1.0 = 6.0\\,\\text{V}$', why: 'walk back to zero current', n: 'Now walk back to no current. Half an amp was costing half a volt, so put it back: six volts. Fifteen seconds of work.' } ],
          fig: [ { t: 'graph', x: 620, y: 160, w: 270, h: 250, xr: [0, 7], yr: [0, 7], xt: [[2, '2'], [6, '6']], yt: [[4, '4'], [6, '6']], fns: [{ f: '6-x', a: 0, b: 6, col: 'gold' }], pts: [{ x: 0.5, y: 5.5 }, { x: 2, y: 4 }] }, T(660, 138, '$V$ / V'), T(895, 440, '$I$ / A') ] },
        { k: 'q', q: 'A battery drives $3.0\\,\\text{A}$ through a $2.0\\,\\Omega$ resistor, or $1.5\\,\\text{A}$ through a $5.0\\,\\Omega$ resistor. Its EMF is', qn: 'A battery drives three amps through a two ohm resistor, or one and a half amps through a five ohm resistor. What is its EMF?',
          o: ['$6.0\\,\\text{V}$', '$7.5\\,\\text{V}$', '$9.0\\,\\text{V}$', '$12\\,\\text{V}$'], c: 2, a: '$9.0\\,\\text{V}$',
          w: ['Terminal voltages: $3.0\\times2.0 = 6.0\\,\\text{V}$ and $1.5\\times5.0 = 7.5\\,\\text{V}$', '$1.5\\,\\text{A}$ costs $1.5\\,\\text{V}$: $r = 1.0\\,\\Omega$', '$\\mathcal{E} = 6.0 + 3.0\\times1.0 = 9.0\\,\\text{V}$', 'A and B are terminal voltages, so they die at once'],
          an: "Nine volts. Current times load gives the terminal voltages: six, and seven and a half. So A and B can't be the EMF, because some volts were lost each time. The extra amp and a half cost a volt and a half, so r is one ohm. Three amps lose three volts. Six plus three is nine." },
      ] },

      { t: 'The best load', sub: 'Most power is not best efficiency', s: [
        { k: 'draw', h: 'Power in the load',
          n: "Which resistor gets the most power from a given battery? Try the ends first. A tiny load gets plenty of current but hardly any voltage: no power. A huge load gets the voltage, but hardly any current: no power again. So somewhere between there's a peak. Slide along this battery, twelve volts with two ohms inside. The top comes at two ohms. The best load equals r.",
          items: [
            { t: 'graph', x: 150, y: 140, w: 660, h: 320, xr: [0, 12], yr: [0, 20], xt: [[1, '1'], [2, '2'], [4, '4'], [8, '8'], [12, '12']], yt: [[8, '8'], [16, '16']], grid: true, fns: [{ f: '144*x/(x+2)^2', col: 'gold' }], trace: { f: 0, x: `0.05+10.5*${S}` }, at: 2 },
            T(862, 480, '$R$ / Ω', { at: 2 }), T(214, 124, '$P$ / W', { at: 2 }), T(325, 420, 'low $V$', { col: 'rose', px: 20, at: 2 }), T(720, 390, 'low $I$', { col: 'blue', px: 20, at: 3 }),
            { t: 'line', x1: 260, y1: 172, x2: 260, y2: 458, col: 'dim', dash: [5, 6], w: 1.8, at: 6 }, T(345, 148, '18 W at $R = r$', { col: 'gold', px: 21, at: 6 }) ] },
        { k: 'eq', h: 'Why $R = r$, with no calculus', lines: ['P = I^2R = \\frac{\\mathcal{E}^2R}{(R+r)^2}', '(R+r)^2 = (R-r)^2 + 4Rr', 'P = \\frac{\\mathcal{E}^2}{4r + (R-r)^2/R}', 'P_{\\max} = \\frac{\\mathcal{E}^2}{4r}'], box: 3,
          note: 'Two loads with the same power: $R_1R_2 = r^2$. Here $1\\,\\Omega$ and $4\\,\\Omega$ both get 16 W.',
          n: "Here's the trick without calculus. The power is I squared R. Rewrite the sum squared as the difference squared, plus four R r. Divide through by R. Now the bottom is smallest when that difference is zero, so R equals r. One more gift: any two loads that multiply to r squared get equal power. Here one ohm and four ohms both get sixteen watts." },
        { k: 'tip', warn: true, h: 'The efficiency trap', wrong: 'The load with the most power wastes the least energy.', strikeAt: 2,
          p: 'At $R = r$ the two resistances share the energy equally: 50% is wasted. Efficiency is $\\dfrac{R}{R+r}$, so a good supply has $r \\ll R$.',
          n: "Here's a trap. People think the load with the most power must waste the least energy. It doesn't. When R equals r they share the energy equally, so half of it heats the battery. Power stations would be very poor if they aimed for that." },
        { k: 'q', q: 'A battery of internal resistance $3\\,\\Omega$ gives the same power to a $1\\,\\Omega$ resistor as to another one. The other resistance is', qn: 'A battery with three ohms inside gives the same power to a one ohm resistor as to another resistor. How big is the other one?',
          o: ['$2\\,\\Omega$', '$9\\,\\Omega$', '$5\\,\\Omega$', '$3\\,\\Omega$'], c: 1, a: '$9\\,\\Omega$',
          w: ['$R_1R_2 = r^2 = 9$', 'Check: $\\dfrac{1}{4^2} = \\dfrac{9}{12^2} = \\dfrac1{16}$', '$5\\,\\Omega$ treats the peak as symmetrical, and it is not', '$3\\,\\Omega$ is the peak itself'],
          an: "Nine ohms. The two loads multiply to r squared, which is nine. Five looks fair, two below and two above, but this hill isn't symmetrical. And three ohms is the top of the hill, so nothing shares its power." },
      ] },

      { t: 'Sharing a voltage on purpose', sub: 'Dividers, sensors and meters that spoil things', s: [
        { k: 'draw', h: 'Think in shares',
          n: "Put two resistors in a row across nine volts. The same current goes through both, so the bigger one takes the bigger share. Now make the top one a light sensor, an L D R. Bright light makes its resistance small. So its share shrinks, and the lower resistor's share grows. Watch the join slide as the light comes and goes. No formula: count the shares.",
          items: [
            C([...w(200, 270, 200, 130, 420, 130), { t: 'battery', a: [200, 270], b: [200, 350] }, ...w(200, 350, 200, 480, 420, 480), { t: 'res', a: [420, 130], b: [420, 305], col: 'gold' }, { t: 'res', a: [420, 305], b: [420, 480], col: 'blue' }], { at: 0 }), T(140, 310, '9 V', { at: 0 }),
            T(480, 392, '2 kΩ', { col: 'blue', at: 1 }), { t: 'circle', x: 420, y: 217, r: 40, col: 'gold', at: 2 }, T(500, 217, 'LDR', { col: 'gold', at: 2 }),
            { t: 'circle', x: 300, y: 185, r: '6+17*(0.5+0.5*cos(0.7*t))', col: 'gold2', fill: 'gold2', at: 3 }, { t: 'arrow', x1: 330, y1: 194, x2: 374, y2: 207, col: 'gold2', w: 2.4, at: 3 },
            { t: 'line', x1: 700, y1: 130, x2: 700, y2: '305+(-58)*cos(0.7*t)', col: 'gold', w: 26, at: 4 }, { t: 'line', x1: 700, y1: '305+(-58)*cos(0.7*t)', x2: 700, y2: 480, col: 'blue', w: 26, at: 4 },
            { t: 'arrow', x1: 775, y1: '305+(-58)*cos(0.7*t)', x2: 725, y2: '305+(-58)*cos(0.7*t)', col: 'ink', w: 2.4, at: 5 }, T(840, 305, 'the join', { px: 19, at: 5 }),
            T(752, 130, '9 V', { px: 18, at: 4 }), T(700, 515, '0 V', { px: 18, at: 4 }), T(620, 150, 'LDR', { col: 'gold', px: 18, at: 4 }), T(615, 460, 'resistor', { col: 'blue', px: 18, at: 4 }) ] },
        { k: 'draw', h: 'The meter that spoils its own reading',
          n: "Two six kilohm resistors share twelve volts, six volts each. Fine. Now measure the lower one with a cheap meter, and say the meter itself is six kilohms. Look what happened. Current now takes both roads, so the lower part is only three kilohms. Six parts to three. The meter reads four volts, not six. It isn't broken. It's telling the truth about a circuit it has just changed.",
          items: [
            C([...w(180, 270, 180, 130, 400, 130), { t: 'battery', a: [180, 270], b: [180, 350] }, ...w(180, 350, 180, 480, 400, 480), { t: 'res', a: [400, 130], b: [400, 305], col: 'gold' }, { t: 'res', a: [400, 305], b: [400, 480], col: 'blue' }], { at: 0 }), T(118, 310, '12 V', { at: 0 }),
            T(464, 217, '6 kΩ', { col: 'gold', at: 0 }), T(340, 392, '6 kΩ', { col: 'blue', at: 0 }),
            { t: 'flow', pts: P(180, 130, 400, 130, 400, 480, 180, 480), speed: 40, n: 12, at: 0, until: 3 },
            C([...w(400, 305, 560, 305), { t: 'V', a: [560, 305], b: [560, 480], col: 'lime' }, ...w(560, 480, 400, 480)], { at: 2 }), T(620, 392, '6 kΩ', { col: 'lime', at: 2 }),
            { t: 'flow', pts: P(180, 130, 400, 130, 400, 480, 180, 480), speed: 55, n: 12, at: 4 }, { t: 'flow', pts: P(400, 305, 560, 305, 560, 480, 400, 480), speed: 55, n: 8, at: 4 },
            { t: 'hl', x: 300, y: 318, w: 362, h: 146, at: 4.5 }, T(790, 392, 'together 3 kΩ', { col: 'gold', px: 20, at: 4.5 }), T(790, 217, '6 parts to 3', { px: 22, at: 5 }), T(790, 300, 'reads 4 V', { col: 'rose', px: 26, at: 6 }) ] },
        { k: 'tip', h: 'Round 0: make ideal meters vanish first',
          p: 'Ideal voltmeter: a gap. Ideal ammeter: a wire. Redraw, then solve. In battery questions, strike out any terminal voltage above $\\mathcal{E}$ and any current above $\\mathcal{E}/r$.',
          n: 'Round Zero gives you about two minutes a question, so tidy the picture first. An ideal voltmeter is a gap. An ideal ammeter is a wire. Redraw it that way. Then cross out the impossible: with one battery, no terminal voltage is above the EMF, and no current beats the short circuit.' },
        { k: 'q', q: 'By mistake, an ideal voltmeter is put in series with a lamp and a $6\\,\\text{V}$ battery. What happens?', qn: 'By mistake, someone puts an ideal voltmeter in series with a lamp and a six volt battery. What happens?',
          o: ['lamp bright, meter reads 6 V', 'lamp dim, meter reads 3 V', 'lamp dark, meter reads 6 V', 'lamp dark, meter reads 0'], c: 2, a: 'Lamp dark, meter reads 6 V',
          w: ['The meter is a gap: no current', 'No current in the lamp: no voltage across the lamp', 'So all 6 V is across the gap'],
          an: 'C. The meter is a gap, so there is no current, and A and B die. With no current the lamp has no voltage across it. So both sides of the gap are joined straight to the battery, and the meter reads the full six volts. Most people pick zero. Now you will not.' },
      ] },

      { t: 'Things that are not straight lines', sub: 'Lamps, diodes and a crossing', s: [
        { k: 'draw', h: 'Two curves to know by sight',
          n: "A plain resistor gives a straight line through zero. A filament lamp starts the same way, then bends over, because the hot wire resists more. A diode does nothing backwards, and nothing much forwards, until about zero point seven volts. Then the current shoots up. To find a resistance, take a point and divide its voltage by its current. Never use the slope of the curve.",
          items: [
            { t: 'graph', x: 130, y: 120, w: 660, h: 390, xr: [-3, 6], yr: [-.35, .6], fns: [{ f: '0.055*x', col: 'ink' }], at: 0 }, T(825, 378, '$V$', { at: 0 }), T(382, 118, '$I$', { at: 0 }), T(640, 300, 'resistor', { at: 0 }),
            { t: 'graph', x: 130, y: 120, w: 660, h: 390, xr: [-3, 6], yr: [-.35, .6], fns: [{ f: `x/abs(x)*0.2621*(sqrt(abs(x)+0.3)-sqrt(0.3))`, a: -3, b: 5.9, col: 'gold' }], at: 1, dur: 2.5 }, T(600, 178, 'lamp', { col: 'gold', at: 1 }),
            { t: 'graph', x: 130, y: 120, w: 660, h: 390, xr: [-3, 6], yr: [-.35, .6], fns: [{ f: '0.02*(exp(8*(x-0.42))-exp(-3.36))/3', a: -3, b: 1.0, col: 'rose' }], at: 2, dur: 2.5 }, T(472, 150, 'diode', { col: 'rose', at: 2 }), T(430, 395, '0.7 V', { col: 'rose', px: 17, at: 2.6 }),
            T(660, 450, '$R = V/I$ at the point', { col: 'lime', px: 22, at: 4 }), { t: 'circle', x: 643, y: 200.9, r: 7, fill: 'lime', at: 4 }, { t: 'line', x1: 350, y1: 366, x2: 643, y2: 201, col: 'lime', dash: [6, 6], w: 2, at: 4 } ] },
        { k: 'calc', h: 'A lamp with a resistor', q: 'The lamp on the graph is in series with $5.0\\,\\Omega$ and an ideal $6.0\\,\\text{V}$ supply. What current flows?',
          qn: 'The lamp on this graph is in series with a five ohm resistor and a perfect six volt supply. What current flows?',
          steps: [
            { s: 'Lamp takes $V$, resistor takes $6.0 - V$', why: 'they share 6.0 V', n: "You can't use one resistance for the lamp, because it changes. So let the lamp take V. The resistor gets what's left: six minus V." },
            { s: '$I = (6.0 - V)/5.0$', why: 'a straight line on the same axes', n: 'So the current is six minus V, over five. On the same axes that is a straight line.' },
            { s: 'Ends: $1.2\\,\\text{A}$ at $V=0$, and $0$ at $6.0\\,\\text{V}$', why: 'two points draw a line', n: 'It starts at one point two amps, and comes down to zero at six volts. Draw it.' },
            { s: 'Crossing: $4.0\\,\\text{V}$, $0.40\\,\\text{A}$', why: 'the lamp obeys both', n: 'The lamp has to be on its own curve and on this line. So it sits where they cross: four volts, zero point four amps.' } ],
          fig: [ { t: 'graph', x: 620, y: 150, w: 280, h: 280, xr: [0, 6.5], yr: [0, 1.3], xt: [[2, '2'], [4, '4'], [6, '6']], yt: [[0.4, '0.4'], [0.8, '0.8'], [1.2, '1.2']], fns: [{ f: LAMP, col: 'gold' }] }, T(664, 126, '$I$ / A'), T(900, 478, '$V$ / V'), T(868, 302, 'lamp', { col: 'gold', px: 18 }),
            { t: 'line', x1: 620, y1: 171.5, x2: 878.5, y2: 430, col: 'blue', w: 3, step: 2 }, T(785, 215, 'the rest', { col: 'blue', px: 18, step: 2 }), { t: 'circle', x: 792.3, y: 343.8, r: 8, col: 'rose', w: 3, step: 3 } ] },
      ] },

      { t: 'Two batteries at once', sub: 'Chargers, and a question in exam style', s: [
        { k: 'draw', h: 'Pushing against each other',
          n: "Join a fourteen volt charger to a twelve volt battery, plus to plus. They push against each other. The charger wins, by two volts. With half an ohm inside each, that's two volts across one ohm: two amps. And look which way it goes through the battery: in at the plus. Backwards. So its lost volts add on. It shows twelve plus one: thirteen volts. A battery on charge shows more than its EMF.",
          items: [
            C([...w(250, 340, 250, 440, 700, 440, 700, 340), { t: 'cell', a: [250, 260], b: [250, 340] }, { t: 'cell', a: [700, 260], b: [700, 340] }, ...w(250, 260, 250, 150), ...w(700, 260, 700, 150), { t: 'res', a: [250, 150], b: [475, 150], col: 'rose' }, { t: 'res', a: [475, 150], b: [700, 150], col: 'rose' }], { at: 0 }),
            T(165, 290, 'charger', { px: 18, at: 0 }), T(165, 316, '14 V', { col: 'gold', px: 22, at: 0 }), T(790, 290, 'battery', { px: 18, at: 0 }), T(790, 316, '12 V', { col: 'gold', px: 22, at: 0 }),
            { t: 'arrow', x1: 220, y1: 250, x2: 220, y2: 185, col: 'gold', at: 1 }, { t: 'arrow', x1: 730, y1: 250, x2: 730, y2: 185, col: 'dim', at: 1 }, T(475, 270, '$14 - 12 = 2$ V left', { px: 22, at: 2 }),
            T(362, 184, '0.5 Ω', { col: 'rose', px: 18, at: 3 }), T(588, 184, '0.5 Ω', { col: 'rose', px: 18, at: 3 }), T(475, 315, '$I = 2/1.0 = 2$ A', { col: 'gold', px: 22, at: 3 }),
            { t: 'flow', pts: P(250, 280, 250, 150, 700, 150, 700, 280), speed: 70, n: 15, at: 4 }, { t: 'flow', pts: P(700, 320, 700, 440, 250, 440, 250, 320), speed: 70, n: 14, at: 4 },
            T(475, 362, '$V = 12 + 2\\times0.5 = 13$ V', { col: 'rose', px: 22, at: 7 }) ] },
        { k: 'q', q: 'Five cells, each $1.5\\,\\text{V}$ and $0.20\\,\\Omega$, are in series in a torch, but one is the wrong way round. The lamp is $3.5\\,\\Omega$. The current is', qn: 'Five cells, each one and a half volts with zero point two ohms inside, are in series in a torch. One is the wrong way round. The lamp is three and a half ohms. What is the current?',
          o: ['$1.3\\,\\text{A}$', '$1.0\\,\\text{A}$', '$1.7\\,\\text{A}$', '$1.1\\,\\text{A}$'], c: 1, a: '$1.0\\,\\text{A}$',
          w: ['EMFs: $4\\times1.5 - 1.5 = 4.5\\,\\text{V}$', 'Resistances never cancel: $5\\times0.20 + 3.5 = 4.5\\,\\Omega$', '$1.3\\,\\text{A}$ uses 6.0 V: it forgets that the wrong cell pushes back'],
          an: 'One amp. The backward cell cancels a good one, so three cells are left: four and a half volts. But all five still resist. One ohm inside, plus three and a half, is four and a half ohms. One point three forgets that the wrong cell pushes back.' },
        { k: 'tip', oly: true, h: 'A divider is a battery in disguise',
          p: 'Seen from its output, a divider acts like a battery: EMF $= V_{\\text{out}}$ with nothing connected, $r = R_1$ and $R_2$ in parallel. Our $6\\,\\text{k}\\Omega$ pair: $6\\,\\text{V}$ with $3\\,\\text{k}\\Omega$ inside. A $6\\,\\text{k}\\Omega$ meter gets $\\tfrac23$ of it: $4\\,\\text{V}$.',
          n: "Now an Olympiad idea that ties this together. Stand at the output of a divider and shut your eyes. You can't tell it from a battery. Its EMF is the unloaded voltage. Its internal resistance is the two resistors in parallel. Our spoiled divider was a six volt battery with three kilohms inside. A six kilohm meter gets two thirds: four volts. One line. This is Thévenin's idea, and Round One is full of places to use it." },
        { k: 'xq', ctx: 'In the style of Round 0, one circuit asked three ways. A battery has EMF $9.0\\,\\text{V}$ and internal resistance $1.0\\,\\Omega$. It feeds a $2.0\\,\\Omega$ heater.',
          ctxn: 'In the style of Round Zero: one circuit, asked three ways. A battery has an EMF of nine volts and one ohm inside. It feeds a two ohm heater.',
          parts: [
            { q: 'What is the terminal p.d.?', qn: 'What is the terminal voltage?', m: 2, a: ['M1 $I = 9.0/(2.0+1.0) = 3.0\\,\\text{A}$', 'A1 $V = 9.0 - 3.0 = 6.0\\,\\text{V}$'], an: 'The total is three ohms, so three amps flow. Three volts are lost inside, and six are left.' },
            { q: 'A second $2.0\\,\\Omega$ heater joins in parallel. New terminal p.d.?', qn: 'A second two ohm heater is added in parallel. What is the terminal voltage now?', m: 2, a: ['M1 Load $= 1.0\\,\\Omega$, so it equals $r$', 'A1 Equal shares: $V = 4.5\\,\\text{V}$'], w: 'Equal resistances, equal shares: no current needed.', an: 'Two twos in parallel make one ohm. That equals the internal resistance, so they share equally: four and a half volts.' },
            { q: 'And the power in the first heater?', qn: 'What has happened to the power in the first heater?', m: 2, a: ['M1 $P = V^2/R$ with the same $R$: $(4.5/6.0)^2$', 'A1 It falls to $\\tfrac{9}{16}$ of what it was'], an: 'Its resistance is the same, so power goes as voltage squared. Three quarters squared is nine sixteenths. That is why the kitchen lights dip when something big is switched on.' } ],
          fig: [ C([...w(610, 370, 610, 300, 630, 300), { t: 'cell', a: [610, 370], b: [610, 430] }, ...w(610, 430, 610, 500, 870, 500), { t: 'res', a: [630, 300], b: [750, 300], col: 'rose' }, ...w(750, 300, 870, 300), { t: 'res', a: [770, 300], b: [770, 500], col: 'blue' }, { t: 'res', a: [870, 300], b: [870, 500], col: 'dim' }]), T(690, 334, '1.0 Ω', { col: 'rose', px: 18 }), T(660, 402, '9.0 V', { px: 18 }), T(812, 402, '2.0 Ω', { col: 'blue', px: 18 }), T(912, 402, '2.0 Ω', { col: 'dim', px: 18 }) ] },
        { k: 'sum', p: ['$V = \\mathcal{E} - Ir$: differences give $r$, then walk back to $\\mathcal{E}$', 'Most power at $R = r$, with half the energy wasted; equal powers when $R_1R_2 = r^2$', 'Dividers: count shares. Anything across the output is a load', 'Lamp and diode: $R = V/I$ at the point, never the slope', 'Opposing batteries: subtract EMFs, add every resistance; on charge $V = \\mathcal{E} + Ir$'],
          n: "Let's pull it together. A battery is an EMF with a resistor you can't see, and the volts it loses grow with the current. Match that resistor for the most power, not for the least waste. A divider shares volts like resistances, until you load it. Curves give V over I at a point. And two batteries: subtract the pushes, add the resistances. Next time the headlights dim, you can explain it to the driver." },
      ] },
    ],
  });
})();
