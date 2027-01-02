// BPhO Round 0, 6.3 — Capacitors. Video lesson script (format: beyond/FORMAT.md §7).
// Colours: charge blue, voltage rose, energy gold, heat red, resistors and the rest ink.
(function () {
  const P = (...a) => { const r = []; for (let i = 0; i < a.length; i += 2) r.push([a[i], a[i + 1]]); return r; };
  const T = (x, y, s, o) => Object.assign({ t: 'text', x, y, s, al: 'c', px: 19 }, o);
  const C = (parts, o) => Object.assign({ t: 'circuit', parts }, o);
  const w = (...a) => { const r = []; for (let i = 0; i < a.length - 2; i += 2) r.push({ t: 'wire', a: [a[i], a[i + 1]], b: [a[i + 2], a[i + 3]] }); return r; };
  // open buckets round the bars of a chart item {x, y, w, h} with n bars
  const buckets = (c, n, at) => Array.from({ length: n }, (_, i) => { const b = c.w / n, m = c.x + (i + .5) * b, d = b * .33 + 4; return { t: 'path', pts: P(m - d, c.y, m - d, c.y + c.h, m + d, c.y + c.h, m + d, c.y), col: 'ink', w: 3, at }; });
  const A = { x: 100, y: 150, w: 420, h: 270 }, B = { x: 90, y: 160, w: 480, h: 270 };
  // one discharge every 14 seconds, time constant 3.5 s
  const U = '(t-14*floor(t/14))', D = `exp(-${U}/3.5)`;
  // charges on a wire that slow down as the capacitor empties
  const slow = (x1, y1, x2, y2, n, at) => Array.from({ length: n }, (_, i) => { const f = `(${i / n}+2.6*(1-${D})-floor(${i / n}+2.6*(1-${D})))`; return { t: 'mover', x: `${x1}+(${x2 - x1})*${f}`, y: `${y1}+(${y2 - y1})*${f}`, r: 4, col: 'blue', at }; });

  BVL.add('b0-6-3', {
    title: 'Capacitors',
    intro: 'Join a charged capacitor to an empty twin and half the energy vanishes, every time. Think of a capacitor as a bucket of charge and that puzzle, series and parallel, and the halving curve all fall out, with no calculator.',
    chapters: [
      { t: 'Half a joule goes missing', sub: 'Nothing leaks, and still it is gone', s: [
        { k: 'draw', h: 'One full, one empty',
          n: "This capacitor holds one joule. This one is its twin, and it's empty. I join them with two short wires. The charge spreads out until both are level. Not one electron has escaped. So how much energy have they got now? A quarter of a joule here, a quarter there. Half a joule. The other half has gone. Use thicker wires, and it's still exactly half. That should bother you.",
          items: [
            Object.assign({ t: 'chart', vals: [1, 0], to: [.5, .5], toAt: 3, max: 1.2, cols: ['blue', 'blue'], show: false, at: 0 }, A), ...buckets(A, 2, 0),
            T(205, 448, 'capacitor', { px: 18, at: 0 }), T(415, 448, 'its twin', { px: 18, at: 1 }), { t: 'line', x1: 279, y1: 414, x2: 341, y2: 414, col: 'ink', w: 5, at: 2 }, T(310, 480, 'height = voltage, water = charge', { px: 17, col: 'dim', at: 3 }),
            { t: 'chart', x: 620, y: 170, w: 260, h: 250, vals: [1, 0], to: [.25, .25], toAt: 6, max: 1.2, cols: ['gold', 'gold'], show: false, at: 1 }, T(685, 448, 'here', { px: 18, at: 1 }), T(815, 448, 'there', { px: 18, at: 1 }), T(750, 135, 'energy', { col: 'gold', px: 22, at: 1 }),
            T(685, 190, '1 J', { col: 'gold', px: 22, at: 1, until: 6 }), T(685, 340, '¼ J', { col: 'gold', px: 22, at: 6.5 }), T(815, 340, '¼ J', { col: 'gold', px: 22, at: 6.5 }), T(750, 250, '½ J missing', { col: 'red', px: 26, at: 8 }) ] },
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['See $Q = CV$ as water in a bucket', 'Say where half the energy goes, and why resistance does not matter', 'Combine and share capacitors in your head', 'Count halvings in place of using a calculator', 'Solve a capacitor circuit by looking at its two ends'],
          n: "By the end you'll know where it went, and why the wires make no difference. You'll also have one picture, a bucket, that answers most capacitor questions in Round Zero. No calculator, and no electric fields: this round doesn't ask for them." },
      ] },

      { t: 'A bucket for charge', sub: 'Q = CV', s: [
        { k: 'draw', h: 'What a battery does to two plates',
          n: "Two metal plates, with a gap that nothing crosses. Connect a battery. It drags electrons off the top plate, and pushes the same number onto the bottom one, the long way round. So the top ends up plus Q, and the bottom minus Q. Add them together: zero. A capacitor isn't full of charge. It's full of separated charge, and that charge wants to come home. That wanting is the voltage.",
          items: [
            { t: 'line', x1: 560, y1: 255, x2: 800, y2: 255, col: 'ink', w: 7, at: 0 }, { t: 'line', x1: 560, y1: 375, x2: 800, y2: 375, col: 'ink', w: 7, at: 0 }, T(680, 315, 'gap: nothing crosses', { px: 18, col: 'dim', at: 0.5 }),
            C([...w(680, 250, 680, 150, 230, 150, 230, 270), { t: 'battery', a: [230, 270], b: [230, 360] }, ...w(230, 360, 230, 480, 680, 480, 680, 380)], { at: 1 }),
            { t: 'flow', pts: P(680, 245, 680, 150, 230, 150, 230, 285), speed: 70, n: 15, col: 'blue', at: 2, until: 5 }, { t: 'flow', pts: P(230, 345, 230, 480, 680, 480, 680, 385), speed: 70, n: 14, col: 'blue', at: 2, until: 5 },
            T(455, 180, 'electrons, the long way round', { col: 'blue', px: 18, at: 2 }),
            ...[590, 635, 725, 770].map((x, i) => ({ t: 'charge', x, y: 231, q: 1, r: 12, at: 3 + i * .15 })), ...[590, 635, 725, 770].map((x, i) => ({ t: 'charge', x, y: 399, q: -1, r: 12, at: 3 + i * .15 })),
            T(850, 240, '$+Q$', { col: 'rose', px: 24, at: 3 }), T(850, 392, '$-Q$', { col: 'blue', px: 24, at: 3 }), T(455, 315, 'total: zero', { col: 'gold', px: 24, at: 4 }) ] },
        { k: 'draw', h: 'Width, depth, water',
          n: "Here's the picture to keep. Think of a bucket with straight sides. The water is the charge. The depth is the voltage. And the width of the base is the capacitance. Now pour the same water into a bucket twice as wide. It only comes half way up. Same charge, double the capacitance, half the voltage. That's all Q equals C V is saying. The unit, a farad, is one coulomb for each volt.",
          items: [
            { t: 'rect', x: 150, y: 210, w: 120, h: 220, col: 'blue', fill: 'rgba(140,200,255,.35)', at: 2 }, { t: 'path', pts: P(150, 140, 150, 430, 270, 430, 270, 140), col: 'ink', w: 4, at: 1 }, T(210, 320, '$Q$', { col: 'ink', px: 28, at: 2 }),
            { t: 'brace', x1: 115, y1: 210, x2: 115, y2: 430, col: 'rose', at: 3 }, T(84, 320, '$V$', { col: 'rose', px: 26, at: 3 }), { t: 'brace', x1: 150, y1: 455, x2: 270, y2: 455, col: 'gold', at: 4 }, T(210, 482, '$C$', { col: 'gold', px: 26, at: 4 }),
            { t: 'arrow', x1: 310, y1: 250, x2: 400, y2: 250, col: 'dim', at: 5 }, { t: 'path', pts: P(440, 140, 440, 430, 680, 430, 680, 140), col: 'ink', w: 4, at: 5 }, { t: 'rect', x: 440, y: 320, w: 240, h: 110, col: 'blue', fill: 'rgba(140,200,255,.35)', at: 6 }, T(560, 375, '$Q$', { px: 28, at: 6 }),
            { t: 'brace', x1: 715, y1: 320, x2: 715, y2: 430, col: 'rose', at: 7 }, T(758, 375, '$\\tfrac12V$', { col: 'rose', px: 26, at: 7 }), { t: 'brace', x1: 440, y1: 455, x2: 680, y2: 455, col: 'gold', at: 7 }, T(560, 482, '$2C$', { col: 'gold', px: 26, at: 7 }), T(810, 200, '$Q = CV$', { col: 'gold', px: 30, at: 8 }) ] },
        { k: 'q', q: 'A $500\\,\\mu\\text{F}$ capacitor is charged to $12\\,\\text{V}$. The charge on its positive plate is', qn: 'A five hundred microfarad capacitor is charged to twelve volts. What is the charge on its positive plate?',
          o: ['$42\\,\\mu\\text{C}$', '$3.0\\,\\text{mC}$', '$6.0\\,\\text{mC}$', '$36\\,\\text{mC}$'], c: 2, a: '$6.0\\,\\text{mC}$',
          w: ['$500\\times12 = 6000\\,\\mu\\text{C} = 6.0\\,\\text{mC}$', '$42$ divides; $3.0$ puts in a half that belongs to energy', '$36$ is the energy in millijoules'],
          an: "Six millicoulombs. Five hundred times twelve is six thousand, in microcoulombs. A divides in place of multiplying. B has a half in it, and that half belongs to energy, not charge. D is the energy in millijoules, waiting for you under the wrong name." },
      ] },

      { t: 'Why there is a half', sub: 'The battery pays double', s: [
        { k: 'draw', h: 'Every coulomb climbs a different height',
          n: "Let's fill it. The first bit of charge moves across for free, because there's no voltage yet. The next bit has a small step to climb. The last bit climbs the whole voltage. Watch the point go up the line. Each strip is a little charge times its own voltage. Add all the strips, and you get a triangle. Half of Q times V. That's the energy stored.",
          items: [
            { t: 'graph', x: 150, y: 140, w: 560, h: 320, xr: [0, 1.15], yr: [0, 1.15], xt: [[1, 'Q']], yt: [[1, 'V']], fns: [{ f: 'x', a: 0, b: 1, col: 'rose' }], trace: { f: 0, x: '0.5-0.5*cos(0.5*t)' }, at: 0 },
            T(770, 480, 'charge moved', { px: 18, at: 0 }), T(228, 118, 'voltage', { px: 18, at: 0 }), T(215, 500, 'free', { col: 'blue', px: 18, at: 1 }),
            ...Array.from({ length: 12 }, (_, i) => { const u = (i + .5) / 12, b = 560 / 1.15, h = 320 / 1.15 * u; return { t: 'rect', x: 150 + i / 12 * b + 1.5, y: 460 - h, w: b / 12 - 3, h, col: 'gold', lw: 1.4, fill: 'rgba(232,189,98,.28)', at: 1 + i * .3 }; }),
            T(800, 250, '$E = \\tfrac12QV$', { col: 'gold', px: 30, at: 7 }), T(800, 310, '$= \\tfrac12CV^2$', { col: 'gold', px: 30, at: 8 }) ] },
        { k: 'eq', h: 'Where the other half goes', lines: ['\\text{battery gives } QV = CV^2', '\\text{capacitor keeps } \\tfrac12QV = \\tfrac12CV^2', '\\text{heat} = \\tfrac12CV^2'], box: 2,
          note: 'There is no $R$ in it. Small $R$: a big current for a short time. Large $R$: a small one for a long time.',
          n: "Now look at the battery. It pushes every coulomb through its full voltage, first bit and last bit alike. So it pays Q V. The capacitor only keeps half. The rest becomes heat in the wires. And there's no R in that sum. Thick wires mean a big current for a short time, thin wires a small one for longer. Same heat." },
        { k: 'calc', h: 'A camera flash', q: 'A $1000\\,\\mu\\text{F}$ capacitor is charged to $300\\,\\text{V}$ and emptied through a flash tube in $1\\,\\text{ms}$. Find the energy and the average power.',
          qn: 'A one thousand microfarad capacitor is charged to three hundred volts, and emptied through a flash tube in one millisecond. Find the energy, and the average power.',
          fig: [ C([...w(640, 260, 640, 170, 860, 170), { t: 'cap', a: [640, 260], b: [640, 360], col: 'blue' }, ...w(640, 360, 640, 450, 860, 450, 860, 350), ...w(860, 170, 860, 270)]), { t: 'circle', x: 860, y: 310, r: 40, col: 'gold' }, T(860, 310, 'flash', { px: 18, col: 'gold' }), T(715, 310, '300 V', { px: 18, col: 'rose' }),
            { t: 'circle', x: 860, y: 310, r: 50, col: 'gold', fill: 'rgba(245,220,162,.5)', step: 2 }, ...[0, 1, 2, 3, 4, 5].map(i => { const a = i * Math.PI / 3 + .5; return { t: 'line', x1: 860 + 58 * Math.cos(a), y1: 310 + 58 * Math.sin(a), x2: `${860 + 72 * Math.cos(a)}+${(8 * Math.cos(a)).toFixed(2)}*sin(6*t)`, y2: `${310 + 72 * Math.sin(a)}+${(8 * Math.sin(a)).toFixed(2)}*sin(6*t)`, col: 'gold2', step: 2 }; }) ],
          steps: [
            { s: '$Q = CV = 10^{-3}\\times300 = 0.3\\,\\text{C}$', why: '1000 µF is a thousandth of a farad', n: 'A thousand microfarads is a thousandth of a farad. Times three hundred volts, that is zero point three coulombs.' },
            { s: '$E = \\tfrac12QV = \\tfrac12\\times0.3\\times300 = 45\\,\\text{J}$', why: 'half of 90', n: 'Half Q V: half of ninety, so forty five joules. Not much: about what you need to lift a school bag onto a table.' },
            { s: '$P = 45/10^{-3} = 45\\,\\text{kW}$', why: 'the same energy in a thousandth of a second', n: 'But all in a thousandth of a second. That is forty five kilowatts, from something you can hold in one hand. A battery holds more energy. A capacitor lets go of it faster.' } ] },
        { k: 'q', q: 'Charging a capacitor from $0$ to $4\\,\\text{V}$ stores energy $E$. Going on from $4\\,\\text{V}$ to $8\\,\\text{V}$ stores an extra', qn: 'Charging a capacitor from zero to four volts stores energy E. How much extra goes in between four volts and eight volts?',
          o: ['$E$', '$2E$', '$3E$', '$4E$'], c: 2, a: '$3E$',
          w: ['At $8\\,\\text{V}$ the total is $2^2E = 4E$', 'Extra: $4E - E = 3E$', 'D is the total, not the extra', 'A treats energy as proportional to voltage'],
          an: "Three E. Double the voltage and the energy is four times as big, so four E in total. But E was in there already, so the extra is three. D is the trap for people who stop one line early. In the triangle, the second half of the charge climbs higher." },
      ] },

      { t: 'Side by side, or in a row', sub: 'Parallel and series', s: [
        { k: 'draw', h: 'The island in the middle',
          n: "Side by side is easy: two buckets make one wide bucket, so capacitances add. In a row is stranger. Look at the metal between the two gaps. It's joined to nothing else. It's an island. It began with no charge, so it still has none in total. If this end is minus Q, that end must be plus Q. So both capacitors hold the same charge, and the battery only ever gave Q.",
          items: [
            C([...w(90, 250, 130, 250, 130, 180), ...w(130, 250, 130, 320), { t: 'cap', a: [130, 180], b: [310, 180], col: 'blue' }, { t: 'cap', a: [130, 320], b: [310, 320], col: 'blue' }, ...w(310, 180, 310, 250, 350, 250), ...w(310, 250, 310, 320)], { at: 0 }), T(220, 390, '$C = C_1 + C_2$', { col: 'gold', px: 22, at: 0.6 }),
            C([...w(430, 250, 480, 250), { t: 'cap', a: [480, 250], b: [620, 250], col: 'blue' }, { t: 'cap', a: [700, 250], b: [840, 250], col: 'blue' }, ...w(620, 250, 700, 250), ...w(840, 250, 900, 250)], { at: 1 }),
            { t: 'rect', x: 550, y: 212, w: 220, h: 76, col: 'lime', dash: [7, 6], at: 2 }, T(660, 180, 'an island', { col: 'lime', px: 22, at: 4 }), T(660, 320, 'total: zero', { col: 'lime', px: 20, at: 5 }),
            T(590, 268, '$-Q$', { col: 'blue', px: 19, at: 6 }), T(724, 268, '$+Q$', { col: 'rose', px: 19, at: 6 }), T(508, 268, '$+Q$', { col: 'rose', px: 19, at: 7 }), T(810, 268, '$-Q$', { col: 'blue', px: 19, at: 7 }),
            T(660, 390, '$\\dfrac1C = \\dfrac1{C_1} + \\dfrac1{C_2}$', { col: 'gold', px: 22, at: 7 }), T(480, 470, 'the resistor rules, swapped', { px: 20, col: 'dim', at: 7.5 }) ] },
        { k: 'calc', h: 'Two in a row', q: '$6\\,\\mu\\text{F}$ and $3\\,\\mu\\text{F}$ are in series across $9\\,\\text{V}$. Find the charge on each and the voltage across each.',
          qn: 'Six microfarads and three microfarads are in series across nine volts. Find the charge on each, and the voltage across each.',
          fig: [ C([...w(620, 230, 620, 180), { t: 'cap', a: [620, 180], b: [750, 180], col: 'blue' }, { t: 'cap', a: [750, 180], b: [890, 180], col: 'blue' }, ...w(890, 180, 890, 420, 620, 420, 620, 330), { t: 'battery', a: [620, 230], b: [620, 330] }]), T(685, 136, '6 µF', { px: 18, col: 'blue' }), T(820, 136, '3 µF', { px: 18, col: 'blue' }), T(672, 282, '9 V', { px: 18 }),
            T(685, 222, '18 µC', { px: 18, col: 'blue', step: 1 }), T(820, 222, '18 µC', { px: 18, col: 'blue', step: 1 }), T(685, 250, '3 V', { px: 20, col: 'rose', step: 2 }), T(820, 250, '6 V', { px: 20, col: 'rose', step: 2 }) ],
          steps: [
            { s: '$C = \\dfrac{6\\times3}{6+3} = 2\\,\\mu\\text{F}$', why: 'product over sum; smaller than the smallest', n: 'Product over sum: eighteen over nine, two microfarads. Smaller than both, as it must be.' },
            { s: '$Q = 2\\times9 = 18\\,\\mu\\text{C}$ on each', why: 'the island: same charge, not shared', n: 'Two times nine is eighteen microcoulombs. And that is on each one. Do not split it.' },
            { s: '$18/6 = 3\\,\\text{V}$ and $18/3 = 6\\,\\text{V}$', why: 'check: they add to 9 V', n: 'Divide by each capacitance: three volts and six volts. They add to nine. The small capacitor got the big voltage: a narrow bucket fills higher.' } ] },
        { k: 'tip', warn: true, h: 'The bigger one takes more?', wrong: 'In series, the bigger capacitor has the bigger voltage.', strikeAt: 2,
          p: 'That is how resistors behave. Same $Q$ and $V = Q/C$: the smaller capacitor has the bigger voltage.',
          n: 'A warning. Your resistor habit says the bigger one takes more volts. For capacitors it is the other way round. Same charge in each bucket, so the narrow one stands higher.' },
        { k: 'q', q: 'Two capacitors $C$ are in parallel, and the pair is in series with a third capacitor $C$. The total is', qn: 'Two equal capacitors are side by side, and the pair is in series with a third one just like them. What is the total capacitance?',
          o: ['$\\tfrac23C$', '$\\tfrac32C$', '$\\tfrac13C$', '$3C$'], c: 0, a: '$\\tfrac23C$',
          w: ['The pair: $2C$', 'In series with $C$: $\\dfrac{2C\\times C}{3C} = \\tfrac23C$', '$\\tfrac32C$ is the answer for resistors', 'Any series answer above $C$ is dead: B and D'],
          fig: [ C([...w(570, 360, 590, 360, 590, 310, 610, 310), ...w(590, 360, 590, 410, 610, 410), { t: 'cap', a: [610, 310], b: [730, 310], col: 'blue' }, { t: 'cap', a: [610, 410], b: [730, 410], col: 'blue' }, ...w(730, 310, 750, 310, 750, 410, 730, 410), { t: 'cap', a: [750, 360], b: [890, 360], col: 'blue' }, ...w(890, 360, 920, 360)]), T(670, 272, '$C$', { col: 'blue' }), T(670, 448, '$C$', { col: 'blue' }), T(820, 322, '$C$', { col: 'blue' }) ],
          an: 'Two thirds of C. The pair makes two C. In series with one C, product over sum gives two thirds. And look how much you can kill first: a series answer must be smaller than the smallest part, which is C. So three halves and three are dead before you start.' },
      ] },

      { t: 'Joining two capacitors', sub: 'The puzzle, solved', s: [
        { k: 'draw', h: 'Water finds its level',
          n: "Back to the puzzle, with numbers. Three microfarads at ten volts, next to an empty two. Width three, depth ten: thirty units of water. Open the pipe. The water settles at one level. It's the same thirty units, now on a width of five. So the depth is six. That's the whole method: keep the charge, add the widths, divide.",
          items: [
            { t: 'rect', x: 130, y: 190, w: 180, h: 240, col: 'blue', fill: 'rgba(140,200,255,.35)', at: 1, until: 4 }, { t: 'path', pts: P(130, 140, 130, 430, 310, 430, 310, 140), col: 'ink', w: 4, at: 1 }, { t: 'path', pts: P(400, 140, 400, 430, 520, 430, 520, 140), col: 'ink', w: 4, at: 1 },
            T(220, 462, '3 µF', { col: 'gold', at: 1 }), T(460, 462, '2 µF', { col: 'gold', at: 1 }), T(92, 190, '10 V', { col: 'rose', at: 1, until: 4 }), T(220, 310, '30 µC', { px: 24, at: 2, until: 4 }),
            { t: 'line', x1: 312, y1: 424, x2: 398, y2: 424, col: 'ink', w: 7, at: 3 },
            { t: 'rect', x: 130, y: 286, w: 180, h: 144, col: 'blue', fill: 'rgba(140,200,255,.35)', at: 4 }, { t: 'rect', x: 400, y: 286, w: 120, h: 144, col: 'blue', fill: 'rgba(140,200,255,.35)', at: 4 }, T(220, 360, '18 µC', { px: 22, at: 5 }), T(460, 360, '12 µC', { px: 22, at: 5 }),
            ...[0, 1, 2].map(i => ({ t: 'mover', x: `312+(86*(t*0.5+${i / 3})-86*floor(t*0.5+${i / 3}))`, y: 424, r: 4, col: 'blue', at: 3, until: 5 })), { t: 'line', x1: 130, y1: 286, x2: 560, y2: 286, col: 'rose', dash: [7, 7], w: 2, at: 6 }, T(92, 286, '6 V', { col: 'rose', at: 6 }),
            T(740, 200, '$30 = (3+2)\\,V$', { px: 26, at: 5 }), T(740, 260, '$V = 6$ V', { col: 'rose', px: 28, at: 6 }), T(740, 360, 'charge: kept', { col: 'blue', px: 22, at: 7 }), T(740, 400, 'energy: not kept', { col: 'red', px: 22, at: 7.5 }) ] },
        { k: 'eq', h: 'The missing half joule', lines: ['V_{\\text{after}} = \\frac{CV}{2C} = \\tfrac12V', 'E_{\\text{after}} = \\tfrac12(2C)\\left(\\tfrac12V\\right)^2 = \\tfrac14CV^2', 'E_{\\text{before}} = \\tfrac12CV^2', '\\text{lost} = \\text{exactly half}'], box: 3,
          note: 'Use charge to find $V$. Never use "energy before = energy after" here.',
          n: "Now the twins. Same charge on double the width, so half the voltage. The energy has twice the capacitance but a quarter of the voltage squared. That's half of what we had. The rest went as the charge rushed across and warmed the wires. With water it's the sloshing. It doesn't matter how the pipe is made: to end up level and still, the sloshing has to die out." },
        { k: 'tip', oly: true, h: 'How to lose less',
          p: 'Charge in two steps: a battery of $\\tfrac12V$, then one of $V$. Each step loses $\\tfrac18CV^2$, so $\\tfrac14CV^2$ in all: half as much as one jump. With $n$ equal steps the loss is $\\dfrac{CV^2}{2n}$.',
          n: "Here's the Olympiad twist. Can you waste less? Yes: don't jump. Charge to half the voltage from a smaller battery first, then finish with the full one. Each step has half the charge, falling through half the gap. So each loses a quarter of what one big jump would, and two of them lose a half. Ten steps lose a tenth. The heat came from the jump, not from the capacitor." },
        { k: 'q', q: 'Two equal capacitors are each charged to $V$, then joined plus to minus and minus to plus. The energy left is', qn: 'Two equal capacitors are each charged to voltage V. Then they are joined the wrong way round: plus to minus, and minus to plus. How much energy is left?',
          o: ['$CV^2$', '$\\tfrac12CV^2$', '$\\tfrac14CV^2$', 'zero'], c: 3, a: 'Zero',
          w: ['Each joined pair of plates has $+CV$ and $-CV$: total zero', 'No charge, no voltage, no energy', 'All of $CV^2$ became heat', 'A is right for plus to plus: no charge moves'],
          an: 'None at all. Plus Q meets minus Q and they cancel. No charge means no voltage, and no energy. All of it turned into heat, with quite a spark. If plus were joined to plus, both are at the same level already, so nothing moves and nothing is lost: that is A.' },
      ] },

      { t: 'Emptying, by halves', sub: 'RC and the curve with no end', s: [
        { k: 'draw', h: 'The emptier it gets, the slower it goes',
          n: "Now let a capacitor empty through a resistor. The voltage pushes the current. The current carries charge away. So the voltage drops. So the current drops. So the charge leaves more slowly. Look at the dots on the wire: a rush at first, then a crawl. That's why the graph bends. It's steep while there's plenty of voltage, and it flattens as it runs out of push.",
          items: [
            C([...w(110, 250, 110, 150, 370, 150), { t: 'res', a: [370, 150], b: [370, 450] }, ...w(370, 450, 110, 450, 110, 350), { t: 'cap', a: [110, 250], b: [110, 350], col: 'blue' }], { at: 0 }), T(412, 300, '$R$', { px: 24, at: 0 }), T(62, 300, '$C$', { col: 'blue', px: 24, at: 0 }),
            { t: 'line', x1: 200, y1: 405, x2: 200, y2: `402-190*${D}`, col: 'rose', w: 20, at: 1 }, T(255, 390, '$V$', { col: 'rose', px: 24, at: 1 }),
            ...slow(110, 150, 370, 150, 8, 1), ...slow(370, 450, 110, 450, 8, 1),
            { t: 'graph', x: 520, y: 150, w: 360, h: 290, xr: [0, 14], yr: [0, 1.1], fns: [{ f: 'exp(-x/3.5)', col: 'rose' }], trace: { f: 0, x: U }, at: 1 }, T(560, 128, '$V$', { col: 'rose', px: 22, at: 1 }), T(880, 468, 'time', { px: 18, at: 1 }),
            T(660, 200, 'rush', { px: 20, at: 6 }), T(800, 370, 'crawl', { px: 20, at: 6.5 }) ] },
        { k: 'draw', h: 'Equal times, equal halves',
          n: "A thing that falls in proportion to itself has one beautiful habit. It halves in equal times. Sixteen volts to eight. The same time again: four. Again: two. Again: one. And the time for one halving? The only time you can make from R and C is R times C. Ohms times farads really are seconds. One halving takes zero point six nine R C. Call it zero point seven.",
          items: [
            { t: 'graph', x: 130, y: 130, w: 660, h: 320, xr: [0, 4.5], yr: [0, 17.5], xt: [[1, '1 halving'], [2, '2'], [3, '3'], [4, '4']], yt: [[2, '2'], [4, '4'], [8, '8'], [16, '16']], fns: [{ f: '16*2^(-x)', col: 'rose' }], trace: { f: 0, x: '4.4*(0.5-0.5*cos(0.35*t))' }, at: 1 }, T(190, 112, '$V$ / V', { col: 'rose', at: 1 }), T(850, 468, 'time', { px: 18, at: 1 }),
            ...[[1, 8, 2], [2, 4, 3], [3, 2, 4], [4, 1, 5]].flatMap(([x, y, a]) => { const X = 130 + x / 4.5 * 660, Y = 450 - y / 17.5 * 320; return [{ t: 'line', x1: X, y1: Y, x2: X, y2: 450, col: 'dim', dash: [5, 6], w: 1.8, at: a }, { t: 'circle', x: X, y: Y, r: 7, fill: 'gold', col: 'gold', at: a }, T(X + 34, Y - 20, `${y} V`, { col: 'gold', px: 20, at: a })]; }),
            T(640, 170, '$\\Omega\\times\\text{F} = \\dfrac{\\text{V}}{\\text{A}}\\times\\dfrac{\\text{C}}{\\text{V}} = \\text{s}$', { px: 22, at: 8 }), T(640, 250, '$t_{1/2} = 0.69\\,RC$', { col: 'lime', px: 28, at: 9 }) ] },
        { k: 'calc', h: 'Counting halvings', q: 'A $100\\,\\mu\\text{F}$ capacitor at $12\\,\\text{V}$ discharges through $20\\,\\text{k}\\Omega$. How long until it is at $1.5\\,\\text{V}$?',
          qn: 'A one hundred microfarad capacitor at twelve volts discharges through twenty kilohms. How long until it is at one and a half volts?',
          fig: [ C([...w(640, 170, 640, 130, 690, 130), { t: 'res', a: [690, 130], b: [810, 130] }, ...w(810, 130, 860, 130, 860, 230, 640, 230, 640, 210), { t: 'cap', a: [640, 160], b: [640, 220], col: 'blue' }]), T(750, 162, '20 kΩ', { px: 18 }), T(700, 200, '100 µF', { px: 18, col: 'blue' }), { t: 'chart', x: 590, y: 290, w: 320, h: 150, vals: [12, 6, 3, 1.5], labels: ['start', '1', '2', '3'], col: 'rose', max: 13, unit: ' V', show: true, step: 1 }, T(750, 484, 'halvings', { px: 18, step: 1 }) ],
          steps: [
            { s: '$RC = 20\\times10^3\\times100\\times10^{-6}$', why: 'kilo and micro make milli', n: 'First R C. Twenty times a hundred is two thousand, and kilo times micro is milli.' },
            { s: '$= 2\\,\\text{s}$; and $12\\to6\\to3\\to1.5$', why: 'count the halvings', n: 'So it is two seconds. Now count: twelve, six, three, one and a half. Three halvings.' },
            { s: 'One halving: $0.7\\times2 = 1.4\\,\\text{s}$', why: '0.69 is near enough', n: 'Each halving is zero point seven times two: one point four seconds.' },
            { s: 'Time: $3\\times1.4 = 4.2\\,\\text{s}$', why: 'no exponential, no calculator', n: 'Three of them make four point two seconds. No calculator needed.' } ] },
        { k: 'q', q: 'How long does a capacitor take to lose $\\tfrac{15}{16}$ of its energy through a resistor?', qn: 'How long does a capacitor take to lose fifteen sixteenths of its energy through a resistor?',
          o: ['$0.7RC$', '$1.4RC$', '$2.8RC$', '$4RC$'], c: 1, a: '$1.4RC$',
          w: ['$\\tfrac1{16}$ of the energy is left', '$E \\propto V^2$, so $V$ is $\\tfrac14$ of its first value', 'Two halvings: $2\\times0.7RC$', 'C halves the energy four times at the speed of the voltage'],
          an: 'One point four R C. One sixteenth of the energy is left, and energy goes as voltage squared, so the voltage is down to a quarter. That is two halvings. C is for people who halve the energy four times, and forget that energy falls twice as fast as voltage.' },
      ] },

      { t: 'The two ends of the story', sub: 'A wire at first, a gap later', s: [
        { k: 'draw', h: 'Look at the start, then at the finish',
          n: "Twelve volts, two resistors, and an empty capacitor beside the second one. Scary? Only look at the two ends. At the first moment the capacitor has no voltage, so it behaves like a wire. All the current takes that road, and only the two kilohms hold it back: six milliamps. A long time later the capacitor is full, and it's a gap. Now the current must go through both resistors: two milliamps. The capacitor has the same voltage as its neighbour. Eight volts.",
          items: [
            C([...w(130, 260, 130, 150, 190, 150), { t: 'battery', a: [130, 260], b: [130, 350] }, ...w(130, 350, 130, 460, 560, 460), { t: 'res', a: [190, 150], b: [330, 150] }, ...w(330, 150, 560, 150), { t: 'res', a: [410, 150], b: [410, 460] }, { t: 'cap', a: [560, 150], b: [560, 460], col: 'blue' }], { at: 0 }), T(75, 305, '12 V', { at: 0 }), T(260, 185, '2 kΩ', { at: 0 }), T(356, 305, '4 kΩ', { at: 0 }), T(615, 305, '$C$', { col: 'blue', px: 24, at: 0 }),
            { t: 'line', x1: 560, y1: 200, x2: 560, y2: 410, col: 'gold', w: 6, at: 3, until: 5 }, { t: 'flow', pts: P(130, 285, 130, 150, 560, 150, 560, 460, 130, 460, 130, 325), speed: 150, n: 26, at: 4, until: 5 },
            { t: 'flow', pts: P(130, 285, 130, 150, 410, 150, 410, 460, 130, 460, 130, 325), speed: 50, n: 20, at: 6 },
            T(790, 160, 'first moment: a wire', { col: 'gold', px: 21, at: 3 }), T(790, 205, '$I = 12/2 = 6$ mA', { px: 22, at: 4 }), T(790, 300, 'long after: a gap', { col: 'lime', px: 21, at: 5 }), T(790, 345, '$I = 12/6 = 2$ mA', { px: 22, at: 6 }), T(790, 410, '$V_C = 2\\times4 = 8$ V', { col: 'rose', px: 22, at: 7.5 }) ] },
        { k: 'tip', h: 'Round 0: ask what stays the same',
          p: 'Parallel: same $V$. Series, or cut off: same $Q$. Joined together: same total $Q$. Then kill options: a series answer above the smallest $C$; any energy that grows by joining.',
          n: 'In Round Zero, start every capacitor question by asking what stays the same. Side by side, the voltage. In a row, or disconnected, the charge. Joined together, the total charge. Then strike out the silly ones: a series answer bigger than the smallest capacitor, or energy that grows when you join two.' },
        { k: 'xq', ctx: 'In the style of Round 0, asked three ways. A $6\\,\\mu\\text{F}$ and a $3\\,\\mu\\text{F}$ capacitor, in series, are charged by $9\\,\\text{V}$, then disconnected.',
          ctxn: 'In the style of Round Zero, one set-up asked three ways. Six microfarads and three microfarads are charged in series by nine volts, then disconnected.',
          parts: [
            { q: 'What energy is stored?', qn: 'What energy is stored?', m: 2, a: ['M1 $C = 2\\,\\mu\\text{F}$', 'A1 $\\tfrac12\\times2\\times81 = 81\\,\\mu\\text{J}$'], an: 'Together they are two microfarads. Half of two is one, times nine squared: eighty one microjoules.' },
            { q: 'They are joined plus to plus. New p.d.?', qn: 'Now they are separated, and joined plus to plus. What is the new voltage?', m: 3, a: ['B1 Each holds $18\\,\\mu\\text{C}$', 'M1 Total $36\\,\\mu\\text{C}$ on $9\\,\\mu\\text{F}$', 'A1 $V = 4\\,\\text{V}$'], w: '$4.5\\,\\text{V}$, the average of 3 V and 6 V, is the trap.', an: 'Each one holds eighteen microcoulombs, so that is thirty six in total. In parallel they make nine microfarads. Thirty six over nine is four volts. Averaging three and six gives four and a half, and it is wrong, because the wide bucket counts for more.' },
            { q: 'How much energy became heat?', qn: 'How much energy became heat?', m: 2, a: ['M1 After: $\\tfrac12\\times9\\times16 = 72\\,\\mu\\text{J}$', 'A1 Heat: $81 - 72 = 9\\,\\mu\\text{J}$'], an: 'After joining, half of nine times sixteen is seventy two. So nine microjoules were lost. Not half this time, because both started partly full and the jump was small.' } ],
          fig: [ C([...w(610, 330, 650, 330), { t: 'cap', a: [650, 330], b: [760, 330], col: 'blue' }, { t: 'cap', a: [760, 330], b: [870, 330], col: 'blue' }, ...w(870, 330, 910, 330)]), T(705, 290, '6 µF', { px: 18, col: 'blue' }), T(815, 290, '3 µF', { px: 18, col: 'blue' }), { t: 'brace', x1: 610, y1: 385, x2: 910, y2: 385 }, T(760, 412, '9 V', { px: 20, col: 'rose' }) ] },
        { k: 'sum', p: ['$Q = CV$: water, width, depth. The two plates together hold zero', '$E = \\tfrac12CV^2$; charging from a battery turns an equal amount into heat, for any $R$', 'Parallel adds. In series the charge is the same and the smallest takes the most voltage', 'Joining: keep the charge, add the capacitances, divide. Energy is lost', 'Discharge halves every $0.69RC$. First moment: a wire. Long after: a gap'],
          n: "OK, let's put it together. A capacitor is a bucket: width C, depth V, water Q. Filling it from a battery costs double. Side by side, widths add. In a row, the charge is the same. Join two, and the water levels out while the energy drains into heat. Empty one, and it halves every zero point seven R C. And that missing half a joule? It was never lost. It's in the wires, as warmth." },
      ] },
    ],
  });
})();
