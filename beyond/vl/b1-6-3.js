// BPhO Round 1, 6.3: capacitors charging and sharing. Long video lesson (format: beyond/FORMAT.md section 7). Everything here is our own.
// Colours: positive plate rose, negative plate blue, fields lime, voltage gold, energy violet, pulls green.
(function () {
  const L = n => `(t-${n}*floor(t/${n}))`, mn = (a, b) => `(((${a})+(${b})-abs((${a})-(${b})))/2)`, mx = (a, b) => `(((${a})+(${b})+abs((${a})-(${b})))/2)`;
  const text = (x, y, s, col, at, o) => Object.assign({ t: 'text', x, y, s, col, at }, o), line = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, at }, o), arrow = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, at }, o);
  const both = (x1, y1, x2, y2, at, o) => Object.assign({ t: 'brace', x1, y1, x2, y2, col: 'violet', at }, o), plus = (x, y, r, at, o) => Object.assign({ t: 'charge', x, y, q: 1, r, at }, o), minus = (x, y, r, at, o) => Object.assign({ t: 'charge', x, y, q: -1, r, at }, o);
  const art = (x, y, paths, at, o) => Object.assign({ t: 'art', x, y, paths, at }, o), circ = (parts, at, o) => Object.assign({ t: 'circuit', parts, at }, o), dot = (x, y, col, at, o) => Object.assign({ t: 'circle', x, y, r: 7, col, fill: col, at }, o), C = { al: 'c' }, S = { px: 18 }, CS = { al: 'c', px: 18 };
  const XS = [145, 195, 245, 295, 345, 395];
  // the top plate rises from a narrow gap to a wide one
  const UP = '(430-220*(1-exp(-0.35*t)))', UB = '(400-90*(1-exp(-0.5*t)))';
  // two trucks that stick: 2 at 80 px a second, 1 at 20, together 60
  const TT = L(6), X1 = `(130+80*${mn(TT, 3)}+60*${mx(TT + '-3', 0)})`, X2 = `(400+20*${mn(TT, 3)}+60*${mx(TT + '-3', 0)})`;
  const truck = (x, y, col, at) => art(x, y, [{ d: 'M-43 0V-44H43V0Z', fill: col === 'rose' ? 'rgba(246,165,138,.22)' : 'rgba(140,200,255,.2)', col }, { d: 'M-34 8a8 8 0 1 0 16 0a8 8 0 1 0 -16 0M18 8a8 8 0 1 0 16 0a8 8 0 1 0 -16 0', fill: '#f0f4e8' }], at);
  // the flashing lamp: 3 px a volt, 130 px a flash, one and a half seconds each; heading for 100, strikes at 80, goes out at 60
  const TS = L(6), PH = `(${TS}/1.5-floor(${TS}/1.5))`, sawX = `(340+${TS}*86.67)`, sawY = `(470-3*(100-40*exp(-0.6931*${PH})))`;
  const saw = Array.from({ length: 4 }, (_, k) => Array.from({ length: 16 }, (_, i) => [340 + 130 * (k + i / 15), 470 - 3 * (100 - 40 * Math.exp(-0.6931 * i / 15))])).flat().concat([[860, 290]]);
  const QM = o => `(${o}+700*(1-exp(-4.2*(1-exp(-0.1*t)))))`;   // charge that has gone by, in step with the graph
  const V = [[200, 430], [200, 270], [360, 270], [360, 430], [285, 365], [285, 205], [445, 205], [445, 365]];   // the cube: A is 0, B is 6
  const edge = (i, j, col, at, w) => line(...V[i], ...V[j], col, at, { w: w || 4 });
  const cap = (x, y, at, o) => circ([{ t: 'cap', a: [x - 30, y], b: [x + 30, y] }], at, o);

  BVL.add('b1-6-3', {
    title: 'Capacitors: charging and sharing',
    intro: 'Twelve volts turns into twelve hundred with no battery in sight. Keep the energy accounts for plates that move, capacitors that share, charge that leaks and a lamp that flashes.',
    chapters: [
      { t: 'Twelve volts to twelve hundred', sub: 'With nothing plugged in', s: [
        { k: 'draw', h: 'Pull the plates apart',
          n: "Two metal plates, a tenth of a millimetre apart. Touch them to a twelve volt battery, just for a moment. Now take the battery away. The plates are alone. Get hold of the top one, by a plastic handle, and lift. Watch the voltage. By ten millimetres it reads twelve hundred volts! Nothing was plugged in, and no charge was added. So who paid for that?",
          items: [
            line(130, 470, 410, 470, 'blue', 0, { w: 7 }), ...XS.map(x => minus(x, 488, 9, 1)), line(130, 430, 410, 430, 'rose', 0, { w: 7, until: 4.6 }), ...XS.map(x => plus(x, 412, 9, 1, { until: 4.6 })),
            circ([{ t: 'wire', a: [130, 430], b: [70, 430] }, { t: 'battery', a: [70, 430], b: [70, 470] }, { t: 'wire', a: [70, 470], b: [130, 470] }], 1, { until: 2 }), text(50, 395, '$12\\,\\text{V}$', 'gold', 1, { px: 20, until: 2 }),
            line(130, UP, 410, UP, 'rose', 4.6, { w: 7, dur: .1 }), ...XS.map(x => plus(x, UP + '-18', 9, 4.6, { dur: .1 })), line(270, UP + '-30', 270, UP + '-84', 'ink', 4.6, { w: 9, dur: .1 }), text(300, 130, 'plastic handle', 'dim', 4.6, S),
            line(560, 470, 860, 470, 'dim', 2, { w: 2 }), { t: 'path', pts: [[680, 470], [740, 470], [740, 466], [680, 466]], close: true, fill: 'gold', col: 'gold', w: 1, at: 2 }, ...Array.from({ length: 15 }, (_, i) => line(682 + 4 * i, 466, 682 + 4 * i, '466-290*(1-exp(-0.35*t))', 'gold', 4.6, { w: 5, dur: .1 })),
            text(710, 440, '$12\\,\\text{V}$', 'gold', 2, { al: 'c', px: 22, until: 4.6 }), text(770, 180, '$1200\\,\\text{V}$', 'gold', 6, { px: 26 }), text(710, 498, 'voltmeter', 'dim', 2, CS) ] },
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Say who pays when plates move', 'Find what is lost when capacitors share', 'Spot the island in a network', 'Time any charge, leak or flash with one line'],
          n: "You did. Your arm did work, and it's all in there. This lesson is about keeping the accounts. Who pushed, who paid, and where did the rest go?" },
      ] },

      { t: 'The pull between the plates', sub: 'Half of Q E', s: [
        { k: 'draw', h: 'A plate does not pull itself',
          n: "Take one plate on its own, charged plus. Its field points away, on both sides. A minus plate has its field pointing in. Now put them side by side. In the gap the two agree, and they add up to E. Outside they cancel. So how hard is the pull? Not Q times E. Half of that E belongs to the plate itself, and nobody lifts themselves by their own hair. Each plate feels only the other one's half.",
          items: [
            line(180, 150, 180, 390, 'rose', 0, { w: 7 }), ...[190, 270, 350].flatMap(y => [arrow(192, y, 262, y, 'lime', 1, { w: 2.4 }), arrow(168, y, 98, y, 'lime', 1, { w: 2.4 })]), text(180, 420, '$\\tfrac12E$ each side', 'lime', 1, CS),
            line(450, 150, 450, 390, 'blue', 2, { w: 7 }), ...[190, 270, 350].flatMap(y => [arrow(368, y, 438, y, 'lime', 2, { w: 2.4 }), arrow(532, y, 462, y, 'lime', 2, { w: 2.4 })]), text(450, 420, '$\\tfrac12E$ each side', 'lime', 2, CS),
            line(670, 150, 670, 390, 'rose', 3, { w: 7 }), line(820, 150, 820, 390, 'blue', 3, { w: 7 }), ...[180, 225, 270, 315, 360].map(y => arrow(682, y, 808, y, 'lime', 4, { w: 3 })), text(745, 420, '$E$', 'lime', 4, { al: 'c', px: 24 }), text(630, 270, '$0$', 'dim', 5, C), text(860, 270, '$0$', 'dim', 5, C),
            text(450, 485, '$F = \\tfrac12QE$', 'gold2', 9, { al: 'c', px: 27 }) ] },
        { k: 'eq', h: 'Alone: the force never changes', lines: ['E = \\frac{Q}{\\varepsilon_0A}', 'V = Ed', 'F = \\tfrac12QE = \\frac{Q^2}{2\\varepsilon_0A}'], box: 2, note: 'Isolated plates: no $d$ in $E$, and no $d$ in $F$ (while the gap is small).',
          n: "E is Q over epsilon nought A. There's no d in it. Pull the plates apart, and the field stays the same, so the voltage, E times d, has to climb. That is our twelve hundred volts. And there's no d in the force either. So the work is force times distance. That's all." },
        { k: 'calc', h: 'Check the arm\'s bill', q: 'The plates have area $0.020\\,\\text{m}^2$. They were charged to $12\\,\\text{V}$ at $0.10\\,\\text{mm}$, then pulled, isolated, to $10\\,\\text{mm}$. Find the work done by the arm. ($\\varepsilon_0 = 8.85\\times10^{-12}\\,\\text{F m}^{-1}$)',
          qn: 'The plates have an area of zero point zero two square metres. They were charged to twelve volts at a tenth of a millimetre, then pulled to ten millimetres. How much work did the arm do?',
          fig: [ line(620, 400, 880, 400, 'blue', null, { w: 7 }), line(620, 200, 880, 200, 'rose', null, { w: 7 }), arrow(750, 210, 750, 262, 'green', null, { w: 4 }), text(765, 240, '$F$', 'green'), arrow(750, 190, 750, 138, 'ink', null, { w: 4 }), text(765, 150, 'arm', 'ink', null, S), both(900, 204, 900, 396), text(885, 300, '$10\\,\\text{mm}$', 'violet', null, { al: 'r', px: 18 }) ],
          steps: [
            { s: '$C = \\dfrac{\\varepsilon_0A}{d} = 1.77\\times10^{-9}\\,\\text{F}$', why: 'at the start, $d = 1.0\\times10^{-4}\\,\\text{m}$', n: 'Start with C. Epsilon nought A over d is one point seven seven nanofarads.' },
            { s: '$Q = CV = 2.12\\times10^{-8}\\,\\text{C}$', why: 'fixed from now on', n: 'Times twelve, the charge is twenty one nanocoulombs. Write next to it, fixed. That one word is the key to the question.' },
            { s: '$F = \\dfrac{Q^2}{2\\varepsilon_0A} = 1.27\\times10^{-3}\\,\\text{N}$', why: 'steady all the way', n: 'The pull is Q squared over two epsilon nought A. About one point three millinewtons, the weight of a few grains of rice.' },
            { s: '$W = F \\times 9.9\\,\\text{mm} = 1.26\\times10^{-5}\\,\\text{J}$', why: 'and $\\tfrac12QV$ rises by $1.26\\times10^{-5}\\,\\text{J}$', n: 'Over nine point nine millimetres, that is twelve point six microjoules. And a half Q V goes up by exactly that. The bill matches.' } ] },
        { k: 'q', q: 'Two charged plates are isolated. Their gap is doubled. The pull between them', qn: 'Two charged plates are isolated, and the gap is doubled. What happens to the pull between them?',
          o: ['falls to a quarter', 'halves', 'stays the same', 'doubles'], c: 2, a: 'It stays the same',
          w: ['$Q$ fixed, so $F = Q^2/(2\\varepsilon_0A)$ has no $d$ in it', 'A quarter comes from thinking of point charges', 'Wide plates are not points: the field does not spread out'],
          an: 'It stays the same. Q is fixed, and there is no d in the force. A quarter is what two point charges would do. These are wide sheets, so the field cannot spread.' },
      ] },

      { t: 'Leave the battery on', sub: 'Three accounts, not two', s: [
        { k: 'draw', h: 'The store goes down. Why?',
          n: "Same plates, but now the battery stays on. V is fixed. Pull to twice the gap, and C halves. So the charge halves, and it has to go somewhere. Back into the battery! Now the accounts, in units of C V squared. The store drops by a quarter. The battery gets half a C V, at V volts, so it gains a half. And the books must balance. So your hand put in a quarter. You did work, and you charged the battery.",
          items: [
            circ([{ t: 'battery', a: [110, 300], b: [110, 380] }, { t: 'wire', a: [110, 380], b: [110, 460] }, { t: 'wire', a: [110, 460], b: [290, 460] }], 0), line(110, 300, 110, 170, 'ink', 0), line(110, 170, 290, 170, 'ink', 0), line(290, 170, 290, 400, 'ink', 0, { until: 2, w: 2.6 }), line(290, 170, 290, UB, 'ink', 2, { dur: .1 }),
            line(190, 435, 390, 435, 'blue', 0, { w: 7 }), line(290, 435, 290, 460, 'ink', 0), line(190, 400, 390, 400, 'rose', 0, { w: 7, until: 2 }), line(190, UB, 390, UB, 'rose', 2, { w: 7, dur: .1 }), text(70, 340, '$V$', 'gold', 1, C), { t: 'flow', pts: [[290, 300], [290, 170], [110, 170], [110, 315]], speed: 60, n: 7, r: 5, col: 'rose', at: 4 }, text(200, 145, 'charge goes back', 'rose', 4, CS),
            line(520, 340, 900, 340, 'dim', 5, { w: 2 }), { t: 'path', pts: [[555, 340], [625, 340], [625, 420], [555, 420]], close: true, col: 'rose', fill: 'rgba(246,165,138,.3)', at: 6 }, text(590, 318, 'store', 'rose', 6, CS), text(590, 445, '$-\\tfrac14$', 'rose', 6, { al: 'c', px: 22 }),
            { t: 'path', pts: [[675, 340], [745, 340], [745, 180], [675, 180]], close: true, col: 'gold', fill: 'rgba(232,189,98,.3)', at: 7 }, text(710, 365, 'battery', 'gold', 7, CS), text(710, 155, '$+\\tfrac12$', 'gold', 7, { al: 'c', px: 22 }), { t: 'path', pts: [[795, 340], [865, 340], [865, 260], [795, 260]], close: true, col: 'violet', fill: 'rgba(190,170,250,.3)', at: 9 }, text(830, 365, 'hand', 'violet', 9, CS), text(830, 235, '$\\tfrac14$ in', 'violet', 9, { al: 'c', px: 22 }), text(710, 490, 'in units of $CV^2$', 'dim', 5, CS) ] },
        { k: 'tip', warn: true, h: 'Ask what is fixed', wrong: 'The capacitance halves, so the energy halves.',
          p: 'Only if the battery is still on. Isolated: $Q$ fixed, $U = Q^2/2C$ doubles. Battery on: $V$ fixed, $U = \\tfrac12CV^2$ halves.',
          n: "So don't write this. The capacitance halves, so the energy halves. Sometimes it does, and sometimes it doubles! Ask one thing first. What is fixed, the charge or the voltage?", strikeAt: 1 },
        { k: 'q', q: 'A capacitor stays joined to a battery while its gap is halved. The pull between the plates becomes', qn: 'A capacitor stays joined to a battery, and its gap is halved. What happens to the pull between the plates?',
          o: ['four times as big', 'twice as big', 'the same', 'half as big'], c: 0, a: 'Four times as big',
          w: ['$V$ fixed: $E = V/d$ doubles', '$Q$ doubles as well, so $F = \\tfrac12QE$ is four times as big', '"The same" is the isolated answer'],
          an: 'Four times. V is fixed, so the field doubles. The charge doubles too. Two times two.' },
      ] },

      { t: 'Sharing always costs', sub: 'Capacitors that crash', s: [
        { k: 'draw', h: 'Two trucks that stick together',
          n: "Join two charged capacitors, and charge runs until the voltages agree. Charge is kept. Energy isn't. And you've seen this before. Two trucks hit, and stick. Momentum is kept. Energy isn't. Now swap the words. Charge for momentum, capacitance for mass, voltage for velocity. It's the same equation, so it's the same loss. Here are the voltages, meeting in the middle. Thinner wires, and they meet later. But they meet at the same place, so the loss is the same.",
          items: [
            line(80, 196, 800, 196, 'dim', 4, { w: 2 }), truck(X1, 180, 'rose', 4), truck(X2, 180, 'blue', 4),
            { t: 'graph', x: 110, y: 270, w: 330, h: 200, xr: [0, 5], yr: [0, 5], fns: [{ f: '3+1.5*exp(-1.6*x)', col: 'rose' }, { f: '3-2.25*exp(-1.6*x)', col: 'blue' }], at: 9 }, { t: 'graph', x: 110, y: 270, w: 330, h: 200, xr: [0, 5], yr: [0, 5], fns: [{ f: '3+1.5*exp(-0.55*x)', col: 'rose', dash: [6, 6] }, { f: '3-2.25*exp(-0.55*x)', col: 'blue', dash: [6, 6] }], at: 10 }, text(128, 262, 'voltage', 'dim', 9, S), text(420, 495, 'time', 'dim', 9, CS), text(215, 445, 'dashed: thin wire', 'dim', 10, S),
            text(530, 270, 'charge  ↔  momentum', 'ink', 7, { px: 20 }), text(530, 305, 'capacitance  ↔  mass', 'ink', 7, { px: 20 }), text(530, 340, 'voltage  ↔  velocity', 'ink', 7, { px: 20 }), text(530, 425, '$\\tfrac12\\,\\dfrac{C_1C_2}{C_1+C_2}\\,(V_1-V_2)^2$', 'gold2', 8, { px: 26 }), text(530, 485, 'energy lost', 'gold2', 8, S) ] },
        { k: 'calc', h: 'The wrong way round', q: '$5.0\\,\\mu\\text{F}$ at $60\\,\\text{V}$ is joined to $10\\,\\mu\\text{F}$ at $24\\,\\text{V}$, with the plus of each to the minus of the other. Find the final voltage and the energy lost.',
          qn: 'Five microfarads at sixty volts is joined to ten microfarads at twenty four volts, plus to minus. What is the final voltage, and how much energy is lost?',
          fig: [ circ([{ t: 'wire', a: [640, 180], b: [860, 180] }, { t: 'cap', a: [640, 180], b: [640, 400] }, { t: 'wire', a: [640, 400], b: [860, 400] }, { t: 'cap', a: [860, 180], b: [860, 400] }]), text(606, 262, '$+$', 'rose', null, C), text(606, 318, '$-$', 'blue', null, C), text(894, 262, '$-$', 'blue', null, C), text(894, 318, '$+$', 'rose', null, C), text(672, 290, '$5.0\\,\\mu\\text{F}$', 'ink', null, S), text(828, 290, '$10\\,\\mu\\text{F}$', 'ink', null, { al: 'r', px: 18 }) ],
          steps: [
            { s: 'Top plates: $+300 - 240 = +60\\,\\mu\\text{C}$', why: 'signs on the plates that touch', n: 'Look at the two plates that touch. One has plus three hundred microcoulombs, the other minus two hundred and forty. So sixty is left.' },
            { s: '$V = \\dfrac{60}{5.0 + 10} = 4.0\\,\\text{V}$', why: 'in parallel, they add', n: 'Side by side they make fifteen microfarads. Sixty over fifteen is four volts.' },
            { s: 'Before: $9000 + 2880 = 11\\,880\\,\\mu\\text{J}$', why: '$\\tfrac12CV^2$ for each', n: 'The energy before is a half C V squared for each. Eleven thousand, eight hundred and eighty microjoules.' },
            { s: 'After: $120\\,\\mu\\text{J}$. Lost: $11.8\\,\\text{mJ}$', why: '$99\\%$: a head-on crash', n: 'After, just a hundred and twenty. Ninety nine per cent has gone, in one blue spark. That was a head on crash.' } ] },
        { k: 'q', q: 'Two equal capacitors, one at $V$ and one at $3V$, are joined plus to plus. The fraction of the energy lost is', qn: 'Two equal capacitors, one at V and one at three V, are joined plus to plus. What fraction of the energy is lost?',
          o: ['$1/2$', '$1/5$', '$1/4$', '$4/5$'], c: 1, a: '$1/5$',
          w: ['Before, in units of $\\tfrac12CV^2$: $1 + 9 = 10$', 'After: both at $2V$, so $4 + 4 = 8$', 'A half is right only when one starts empty'],
          an: 'One fifth. Before, one plus nine makes ten. After, both sit at two V, so four plus four makes eight. The famous half is only for an empty partner.' },
      ] },

      { t: 'Find the island', sub: 'Networks', s: [
        { k: 'draw', h: 'The one in the middle does nothing',
          n: "Here's a network that looks nasty. Five capacitors, and it's neither series nor parallel. But the four outside are equal. So the top point and the bottom point are both half way. Same potential, so nothing sits on the middle one. Rub it out! Two in series is half of C, twice over. The answer is C. And there's a second tool. This piece touches the rest only through capacitors. It's an island. No charge can land, so its total stays zero.",
          items: [
            circ([{ t: 'wire', a: [90, 310], b: [150, 310] }, { t: 'cap', a: [150, 310], b: [320, 180] }, { t: 'cap', a: [320, 180], b: [490, 310] }, { t: 'cap', a: [150, 310], b: [320, 440] }, { t: 'cap', a: [320, 440], b: [490, 310] }, { t: 'wire', a: [490, 310], b: [550, 310] }], 1), circ([{ t: 'cap', a: [320, 180], b: [320, 440] }], 1, { until: 5, dim: true }),
            ...[[215, 215], [425, 215], [215, 410], [425, 410]].map(([x, y]) => text(x, y, '$C$', 'ink', 2, C)), dot(320, 180, 'gold', 3), dot(320, 440, 'gold', 3), text(320, 148, '$\\tfrac12V$', 'gold', 3, C), text(320, 474, '$\\tfrac12V$', 'gold', 3, C),
            text(620, 190, 'two branches of $\\tfrac12C$', 'ink', 6, { px: 21 }), text(620, 240, 'together: $C$', 'gold2', 7, { px: 24 }), { t: 'path', pts: Array.from({ length: 49 }, (_, i) => [320 + 90 * Math.cos(i * Math.PI / 24), 215 + 95 * Math.sin(i * Math.PI / 24)]), col: 'lime', dash: [7, 6], at: 9 }, text(620, 340, 'island:', 'lime', 10, { px: 22 }), text(620, 375, 'its total charge stays $0$', 'lime', 11, { px: 20 }) ] },
        { k: 'draw', h: 'A cube of twelve',
          n: "Try those two tools on a cube. Twelve equal capacitors, one on each edge. Push in a charge Q at this corner. Three edges leave it, and they're all alike, so each takes a third. At the next corner, an island, a third comes in and two alike edges go on. So, a sixth each. Then a third again into the far corner. Walk along any path and add up the voltages. A third, a sixth, a third. Five sixths of Q over C. So the cube is six fifths of C.",
          items: [
            edge(5, 6, 'dim', 0, 2), ...[[0, 1], [0, 3], [0, 4]].map(e => edge(...e, 'gold', 3, 5)), ...[[1, 2], [1, 5], [3, 2], [3, 7], [4, 5], [4, 7]].map(e => edge(...e, 'dim', 0, 2)), ...[[1, 2], [1, 5], [3, 2], [3, 7], [4, 5], [4, 7]].map(e => edge(...e, 'lime', 5, 5)), ...[[2, 6], [7, 6]].map(e => edge(...e, 'dim', 0, 2)), ...[[2, 6], [5, 6], [7, 6]].map(e => edge(...e, 'rose', 6, 5)),
            dot(200, 430, 'ink', 2), dot(445, 205, 'ink', 6), arrow(120, 480, 190, 437, 'gold', 2), text(110, 490, '$Q$', 'gold', 2, { al: 'r' }), arrow(455, 198, 525, 155, 'rose', 6), dot(200, 270, 'lime', 4, { r: 5 }), text(165, 350, '$\\tfrac13Q$', 'gold', 3, C), text(328, 244, '$\\tfrac16Q$', 'lime', 5, C), text(475, 290, '$\\tfrac13Q$', 'rose', 6, C),
            text(580, 230, '$V = \\dfrac{Q}{3C} + \\dfrac{Q}{6C} + \\dfrac{Q}{3C}$', 'ink', 8, { px: 23 }), text(580, 315, '$V = \\dfrac{5Q}{6C}$', 'ink', 9, { px: 23 }), text(580, 400, '$C_{\\text{cube}} = \\tfrac65C$', 'gold2', 10, { px: 26 }) ] },
        { k: 'q', q: 'Six equal capacitors $C$ join four points in every possible way. From A to B they make', qn: 'Four points, joined in every possible way by six equal capacitors. What is the capacitance between two of them?',
          o: ['$C$', '$\\tfrac32C$', '$2C$', '$3C$'], c: 2, a: '$2C$',
          fig: [ circ([{ t: 'cap', a: [610, 300], b: [750, 150] }, { t: 'cap', a: [750, 150], b: [890, 300] }, { t: 'cap', a: [610, 300], b: [750, 450] }, { t: 'cap', a: [750, 450], b: [890, 300] }]), circ([{ t: 'cap', a: [750, 150], b: [750, 450] }], null, { col: 'dim' }), { t: 'path', pts: [[610, 300], [590, 300], [590, 486], [735, 486]], col: 'ink' }, { t: 'path', pts: [[765, 486], [910, 486], [910, 300], [890, 300]], col: 'ink' }, line(743, 468, 743, 504, 'ink', null, { w: 3 }), line(757, 468, 757, 504, 'ink', null, { w: 3 }), line(735, 486, 743, 486, 'ink'), line(757, 486, 765, 486, 'ink'), text(590, 272, 'A', 'gold', null, C), text(910, 272, 'B', 'gold', null, C) ],
          w: ['The other two points are level, so the one between them does nothing', 'Left: $C$ straight across, and two branches of $\\tfrac12C$', '$C + \\tfrac12C + \\tfrac12C = 2C$'],
          an: 'Two C. The other two points are level, so rub out the capacitor between them. That leaves one straight across, and two branches of half. One, and a half, and a half.' },
      ] },

      { t: 'One line for every exponential', sub: 'Charging through a resistor', s: [
        { k: 'draw', h: 'Chasing the final value',
          n: "A battery, a resistor and an empty capacitor. Close the switch. At first the current is large, because the whole battery voltage sits on the resistor. As the capacitor fills, less is left for the resistor, and the current fades. So the speed depends on the gap that is left. And that's an exponential. Don't think about how much it has gained. Think about the gap. In zero point six nine R C, the gap halves. Then it halves again. And again. It never quite gets there.",
          items: [
            circ([{ t: 'battery', a: [90, 250], b: [90, 400] }, { t: 'wire', a: [90, 250], b: [90, 180] }, { t: 'res', a: [200, 180], b: [330, 180] }, { t: 'wire', a: [330, 180], b: [330, 230] }, { t: 'cap', a: [330, 230], b: [330, 420] }, { t: 'wire', a: [330, 420], b: [330, 460] }, { t: 'wire', a: [330, 460], b: [90, 460] }, { t: 'wire', a: [90, 460], b: [90, 400] }], 0), circ([{ t: 'switch', a: [90, 180], b: [200, 180] }], 0, { until: 1 }), circ([{ t: 'switch', a: [90, 180], b: [200, 180], closed: true }], 1), text(265, 150, '$R$', 'ink', 0, C), text(365, 325, '$C$', 'ink', 0), text(52, 325, '$\\mathcal{E}$', 'ink', 0, C), ...[0, 80, 160].map(o => ({ t: 'mover', x: `90+${QM(o)}-240*floor(${QM(o)}/240)`, y: 180, r: 6, col: 'gold2', at: 2 })),
            { t: 'graph', x: 480, y: 160, w: 390, h: 290, xr: [0, 4.2], yr: [0, 1.15], xt: [[0.693, '0.69'], [1.386, '1.39'], [2.079, '2.08']], yt: [[0.5, '½'], [0.75, '¾'], [1, '1']], fns: [{ f: '1-exp(-x)', col: 'gold' }, { f: '1', col: 'dim', dash: [6, 6] }], trace: { f: 0, x: '4.2*(1-exp(-0.1*t))' }, at: 2 }, text(820, 488, 'time in $RC$', 'dim', 2, CS), text(495, 140, 'voltage $/\\,\\mathcal{E}$', 'dim', 2, S),
            ...[[0.693, 0.5], [1.386, 0.25], [2.079, 0.125]].map(([x, g], i) => line(480 + x * 92.857, 450 - 252.17, 480 + x * 92.857, 450 - 252.17 * (1 - g), 'violet', 8 + i, { w: 6 })), text(600, 178, 'the gap', 'violet', 7, S) ] },
        { k: 'eq', h: 'Write the gap, not the gain', lines: ['\\mathcal{E} - V = (\\mathcal{E} - V_0)\\,e^{-t/RC}', 't = RC\\,\\ln\\frac{\\mathcal{E} - V_1}{\\mathcal{E} - V_2}'], box: 1, note: 'Discharging is the same line with $\\mathcal{E} = 0$.',
          n: "So write it as the gap. The gap now is the gap at the start, times e to the minus t over R C. Turn it round, and the time is R C, times the log of the old gap over the new gap. Charging, discharging, starting half way. One line does them all." },
        { k: 'draw', h: 'Turn the curve into a line',
          n: "Round one loves data. Here is a capacitor losing its charge. On the left, volts against time. Is that an exponential, or just some curve? You can't tell by eye. So take logs. On the right, the log of V against time. A straight line! That is the proof. And the gradient is minus one over R C. Use the longest triangle you can.",
          items: [
            { t: 'graph', x: 110, y: 170, w: 300, h: 270, xr: [0, 90], yr: [0, 10], xt: [[40, '40'], [80, '80']], yt: [[5, '5'], [9, '9']], fns: [{ f: '9*exp(-x/66)', col: 'rose' }], pts: [[0, 9], [20, 6.65], [40, 4.91], [60, 3.63], [80, 2.68]].map(([x, y]) => ({ x, y })), at: 1 }, text(128, 150, '$V$ / V', 'dim', 2, S), text(380, 480, 'time / s', 'dim', 2, CS),
            { t: 'graph', x: 540, y: 170, w: 320, h: 270, xr: [0, 90], yr: [0, 2.5], xt: [[40, '40'], [80, '80']], yt: [[1, '1'], [2, '2']], fns: [{ f: '2.197-0.01514*x', col: 'gold' }], pts: [[0, 2.197], [20, 1.895], [40, 1.591], [60, 1.289], [80, 0.986]].map(([x, y]) => ({ x, y })), at: 6 }, text(558, 150, '$\\ln V$', 'dim', 6, S), text(830, 480, 'time / s', 'dim', 6, CS),
            line(540, 202.7, 824.4, 202.7, 'violet', 9, { w: 2.4, dash: [6, 5] }), line(824.4, 202.7, 824.4, 333.5, 'violet', 9, { w: 2.4, dash: [6, 5] }), text(690, 385, 'gradient $= -\\dfrac{1}{RC}$', 'gold2', 8, { al: 'c', px: 22 }) ] },
        { k: 'q', q: 'A discharging capacitor falls from $8\\,\\text{V}$ to $4\\,\\text{V}$ in a time $T$. From the start, when does it reach $1\\,\\text{V}$?', qn: 'A discharging capacitor falls from eight volts to four in a time T. From the start, when does it reach one volt?',
          o: ['$2T$', '$4T$', '$1\\tfrac34T$', '$3T$'], c: 3, a: '$3T$',
          w: ['$8 \\to 4 \\to 2 \\to 1$: three halvings', 'Each halving takes the same time $T$', '$1\\tfrac34T$ would be a steady fall of $4\\,\\text{V}$ in each $T$'],
          an: 'Three T. Eight, four, two, one. Three halvings, and each takes the same time. No logs, no calculator.' },
      ] },

      { t: 'Slow up, sudden down', sub: 'A lamp that flashes', s: [
        { k: 'draw', h: 'The teeth of a saw',
          n: "Put a neon lamp across the capacitor. Below eighty volts, the lamp is dead. At eighty it strikes, and empties the capacitor in an instant. At sixty it goes out, and the climb starts again. Up slowly, down suddenly. Flash. Flash. Notice where the curve is heading. Not for eighty, but for a hundred, the supply. It just never gets there. So use the gap. It goes from forty to twenty, and that's one halving.",
          items: [
            circ([{ t: 'res', a: [70, 210], b: [170, 210] }, { t: 'wire', a: [170, 210], b: [260, 210] }, { t: 'cap', a: [170, 210], b: [170, 430] }, { t: 'wire', a: [260, 210], b: [260, 302] }, { t: 'wire', a: [260, 338], b: [260, 430] }, { t: 'wire', a: [70, 430], b: [260, 430] }], 0),
            dot(70, 210, 'ink', 0, { r: 4 }), dot(70, 430, 'ink', 0, { r: 4 }), text(60, 320, '$100\\,\\text{V}$', 'ink', 0, Object.assign({}, CS)), { t: 'circle', x: 260, y: 320, r: 18, col: 'ink', at: 0 }, { t: 'circle', x: 260, y: 320, r: `4+24*exp(-9*${PH})`, col: 'gold2', fill: 'gold2', w: 1, at: 2 }, text(215, 180, 'neon', 'dim', 0, CS),
            arrow(340, 470, 890, 470, 'dim', 1, { w: 2 }), arrow(340, 470, 340, 130, 'dim', 1, { w: 2 }), text(860, 496, 'time', 'dim', 1, CS), line(340, 230, 870, 230, 'rose', 1, { dash: [5, 6], w: 1.6 }), line(340, 290, 870, 290, 'blue', 3, { dash: [5, 6], w: 1.6 }), line(340, 170, 870, 170, 'gold', 7, { dash: [8, 6], w: 2.4 }), text(328, 230, '$80$', 'rose', 1, { al: 'r', px: 18 }), text(328, 290, '$60$', 'blue', 3, { al: 'r', px: 18 }), text(328, 170, '$100$', 'gold', 7, { al: 'r', px: 18 }),
            { t: 'path', pts: saw, col: 'gold', w: 3, at: 2, dur: 5 }, { t: 'mover', x: sawX, y: sawY, r: 8, col: 'gold2', at: 4 }, { t: 'path', pts: Array.from({ length: 31 }, (_, i) => [470 + 390 * i / 30, 470 - 3 * (100 - 20 * Math.exp(-0.6931 * i / 10))]), col: 'dim', w: 2, dash: [5, 6], at: 7 },
            both(352, 174, 352, 286, 10), both(461, 174, 461, 226, 10), text(395, 385, 'gap: $40 \\to 20$', 'violet', 10, { px: 22 }), text(395, 430, '$T = RC\\ln2$', 'gold2', 10, { px: 24 }) ] },
        { k: 'calc', h: 'How often does it flash?', q: 'The supply is $100\\,\\text{V}$, $R = 2.2\\,\\text{M}\\Omega$, $C = 0.33\\,\\mu\\text{F}$. The lamp strikes at $80\\,\\text{V}$ and goes out at $60\\,\\text{V}$. Find the time between flashes and the energy of one.',
          qn: 'The supply is a hundred volts, the resistor two point two megohms, the capacitor zero point three three microfarads. The lamp strikes at eighty volts and goes out at sixty. Find the time between flashes, and the energy of one flash.',
          fig: [ arrow(620, 420, 920, 420, 'dim', null, { w: 2 }), arrow(620, 420, 620, 130, 'dim', null, { w: 2 }), line(620, 180, 910, 180, 'gold', null, { dash: [8, 6], w: 2 }), text(608, 180, '$100$', 'gold', null, { al: 'r', px: 18 }), text(608, 240, '$80$', 'rose', null, { al: 'r', px: 18 }), text(608, 300, '$60$', 'blue', null, { al: 'r', px: 18 }), { t: 'path', pts: [0, 1].flatMap(k => Array.from({ length: 16 }, (_, i) => [620 + 130 * (k + i / 15), 480 - 3 * (100 - 40 * Math.exp(-0.6931 * i / 15))])).concat([[880, 300]]), col: 'gold2', w: 3 }, both(620, 345, 750, 345), text(685, 370, '$T$', 'violet', null, C) ],
          steps: [
            { s: '$RC = (2.2\\times10^6)(0.33\\times10^{-6}) = 0.726\\,\\text{s}$', why: 'megohms times microfarads: seconds', n: 'R C first. Megohms times microfarads gives seconds. Zero point seven two six.' },
            { s: '$T = RC\\ln\\dfrac{100-60}{100-80} = 0.50\\,\\text{s}$', why: 'old gap over new gap', n: 'The old gap is forty, the new gap is twenty. The log of two is zero point six nine three. So half a second. Two flashes every second.' },
            { s: '$\\tfrac12C(80^2-60^2) = 4.6\\times10^{-4}\\,\\text{J}$', why: 'the difference of squares', n: 'For the energy, take eighty squared minus sixty squared. Not twenty squared! That gives about half a millijoule for each flash.' } ] },
      ] },

      { t: 'Round 1 practice', sub: 'A bus stop that runs on sunshine', s: [
        { k: 'tip', h: 'Round 1: write the fixed thing first', p: 'Begin with "isolated, so $Q$ constant" or "battery on, so $V$ constant". Show every line: a bare final answer earns no credit. For a log graph, say what you plot and what its gradient means.',
          n: "A Round one habit. Before any formula, write four words. Isolated, so Q constant. Or, battery on, so V constant. It's often a mark. And show your lines, because a bare answer earns nothing." },
        { k: 'tip', oly: true, h: 'A leak that ignores size', p: 'A slightly conducting filling is a resistor $\\dfrac{\\rho d}{A}$ across a capacitor $\\dfrac{\\varepsilon_r\\varepsilon_0A}{d}$. So $RC = \\rho\\,\\varepsilon_r\\varepsilon_0$: no area and no thickness.',
          n: "Here's one to keep. Real insulators leak. So the filling is a resistor as well, rho d over A, sitting across its own capacitor. Multiply R by C. The area goes. The thickness goes. A thumbnail and a football pitch of the same plastic lose half their charge in the same time. And air does it too, which is why thunderclouds have to hurry." },
        { k: 'xq', ctx: 'A bus stop light stores energy in a $50\\,\\text{F}$ capacitor. A solar cell charges it with a steady $0.25\\,\\text{A}$, from $1.0\\,\\text{V}$ up to $2.5\\,\\text{V}$. At night the lamp takes a constant $0.50\\,\\text{W}$ until the voltage is back at $1.0\\,\\text{V}$.',
          ctxn: 'A bus stop light stores its energy in a fifty farad capacitor. A solar cell charges it with a steady zero point two five amps, from one volt up to two and a half volts. At night the lamp takes a constant half a watt, until the voltage is back at one volt.',
          fig: [ arrow(610, 440, 910, 440, 'dim', null, { w: 2 }), arrow(610, 440, 610, 205, 'dim', null, { w: 2 }), text(622, 200, 'voltage', 'dim', null, S), text(880, 466, 'time', 'dim', null, CS), line(610, 360, 750, 240, 'gold', null, { w: 4 }), { t: 'path', pts: Array.from({ length: 31 }, (_, i) => [750 + 122.5 * i / 30, 440 - 80 * Math.sqrt(6.25 - 5.25 * i / 30)]), col: 'rose', w: 4 }, line(610, 360, 880, 360, 'dim', null, { dash: [5, 6], w: 1.5 }), text(598, 360, '$1.0$', 'dim', null, { al: 'r', px: 17 }), text(598, 240, '$2.5$', 'dim', null, { al: 'r', px: 17 }), text(650, 400, 'sun', 'gold', null, CS), text(810, 400, 'lamp', 'rose', null, CS) ],
          parts: [
            { q: 'How long does charging take?', qn: 'How long does charging take?', m: 2,
              a: ['M1 steady current: $It = C\\,\\Delta V$', 'A1 $t = \\dfrac{50\\times1.5}{0.25} = 300\\,\\text{s}$'], w: 'No exponential: the current is steady.',
              an: 'The current is steady, so the voltage climbs in a straight line. Fifty times one and a half, over a quarter. Three hundred seconds.' },
            { q: 'How long does the lamp stay on?', qn: 'How long does the lamp stay on?', m: 3,
              a: ['M1 use energy: $\\tfrac12C(V_1^2 - V_2^2)$', 'A1 $\\tfrac12(50)(6.25 - 1.00) = 131\\,\\text{J}$', 'A1 $131/0.50 = 262\\,\\text{s}$'],
              an: 'The power is steady, so use energy. A half times fifty, times six and a quarter minus one, is a hundred and thirty one joules. At half a watt, that is two hundred and sixty two seconds. They need a bigger one.' },
            { q: 'Why does its current rise?', qn: 'Why does the current to the lamp rise as time goes on?', m: 1,
              a: ['B1 $I = P/V$: $P$ is fixed and $V$ falls'],
              an: 'One mark. I is P over V. The power is fixed and the voltage falls, so the current must rise.' },
            { q: 'Full, it leaks to $2.30\\,\\text{V}$ in $12\\,\\text{h}$. $R$?', qn: 'Left unused, it falls from two point five to two point three volts in twelve hours. Find the resistance of the leak.', m: 3,
              a: ['M1 $t = RC\\ln(V_1/V_2)$', 'M1 $R = \\dfrac{43\\,200}{50\\times0.0834}$', 'A1 $R = 1.0\\times10^4\\,\\Omega$'],
              an: 'The gap to zero falls from two point five to two point three. The log of that ratio is zero point zero eight three. Put the twelve hours in seconds, and R comes out at ten thousand ohms.' } ] },
        { k: 'sum', p: ['Isolated: $Q$ fixed. Battery on: $V$ fixed. Write it first', 'Pull between plates: $\\tfrac12QE$, the same at any gap if isolated', 'Battery on: count three accounts', 'Sharing loses $\\tfrac12\\dfrac{C_1C_2}{C_1+C_2}(V_1-V_2)^2$', 'Equal potentials and islands undo networks', 'The gap halves every $0.69RC$'],
          n: "OK, let's put it all together. First say what is fixed. The pull is half of Q E. With a battery on, keep three accounts. Sharing is a crash, and it always costs. In a network, hunt for equal potentials and islands. And for anything that charges, leaks or flashes, follow the gap. Twelve volts to twelve hundred, and your arm paid for every joule." },
      ] },
    ],
  });
})();
