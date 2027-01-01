// Electricity and Magnetism, topic 2: Currents and magnets. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: magnetic field blue, electric field lime, current, velocity and moving charge gold, force rose, flux and areas violet.
(function () {
  const PI = Math.PI, f1 = v => +v.toFixed(1), NO = 'rgba(0,0,0,0)';
  const cyc = (T, a) => `(t-${T}*floor(t/${T}))`;                                  // time that starts again every T seconds
  const seg = (d, a, b) => `((abs(${d}-${a})-abs(${d}-${b})+${f1(b - a)})/2)`;      // the part of d between a and b
  const upTo = T => `((t+${T}-abs(t-${T}))/2)`;                                     // time that stops at T
  // a bar magnet standing up, north pole at the top
  const BAR = [{ d: 'M-21 -40L21 -40L21 0L-21 0Z', fill: '#a8503c', col: 'ink', w: 1.6 }, { d: 'M-21 0L21 0L21 40L-21 40Z', fill: '#335f8a', col: 'ink', w: 1.6 }, { d: 'M-6 -12L-6 -28L6 -12L6 -28', col: 'ink', w: 2.6 }, { d: 'M6 13Q0 8 -5 13Q-7 19 0 20.5Q8 22 5.5 28Q0 33 -6 28', col: 'ink', w: 2.6 }];
  const pipe = (x, at) => [{ t: 'rect', x: x - 62, y: 118, w: 24, h: 380, fill: 'rgba(214,128,78,.75)', col: '#e0a070', at }, { t: 'rect', x: x + 38, y: 118, w: 24, h: 380, fill: 'rgba(214,128,78,.75)', col: '#e0a070', at }];
  // a charge that flies into a field, turns through half a circle and flies out again (one run: 7 s)
  const S = `(150*${cyc(7)})`, TH = `(${seg(S, 320, 728.4)}/130)`, PX = `(100+${seg(S, 0, 320)}+130*sin(${TH})-${seg(S, 728.4, 1048.4)})`, PY = `(300+130*cos(${TH}))`, ON = `((sign(${S}-320)-sign(${S}-728.4))/2)`;
  // neon ions: half a turn, the radii 150 and 165 px (40 and 44 cm), the same speed
  const ion = (r, col) => { const a = `(${seg(`(1.1*${cyc(5.9)}*150/${r})`, 0, 3.1416)})`; return { t: 'mover', x: `${910 - r}+${r}*cos(${a})`, y: `440-${r}*sin(${a})`, q: 1, r: 10, col }; };
  const arc = (r, n = 40) => Array.from({ length: n + 1 }, (_, i) => [f1(910 - r + r * Math.cos(PI * i / n)), f1(440 - r * Math.sin(PI * i / n))]);
  // a walk round a wire, on a path of any shape
  const RA = a => 108 + 32 * Math.sin(2 * a) + 14 * Math.cos(3 * a), WA = `(0.7*${cyc(8.976)})`, WR = `(108+32*sin(2*${WA})+14*cos(3*${WA}))`;
  const walk = Array.from({ length: 121 }, (_, i) => { const a = i / 120 * 2 * PI, r = RA(a); return [f1(270 + r * Math.cos(a)), f1(315 - r * Math.sin(a))]; });
  const WX = `(270+${WR}*cos(${WA}))`, WY = `(315-${WR}*sin(${WA}))`;
  // the charge coming along a wire ever more slowly
  const slow = (x0, L, n, y, dir, o) => Array.from({ length: n }, (_, i) => { const p = `(${f1(i * L / n)}+430*(1-exp(-t/2.6)))`, q = `(${p}-${L}*floor(${p}/${L}))`; return Object.assign({ t: 'mover', x: dir > 0 ? `${x0}+${q}` : `${x0 + L}-${q}`, y, r: 4.2, col: 'gold' }, o); });
  // crosses for a field into the board in a figure (bfield's own `step` is taken there)
  const X = (x, y, w, h, d) => Array.from({ length: Math.floor(w / d) * Math.floor(h / d) }, (_, i) => { const c = Math.floor(w / d); return { t: 'sym', x: f1(x + (i % c + .5) * w / c), y: f1(y + (Math.floor(i / c) + .5) * h / Math.floor(h / d)), s: 'in', r: 7, bare: 1, col: 'blue' }; });
  // the rod on rails (two runs): the area behind it, and the current round the loop
  const ROD = `(230+46*${upTo(12)})`;
  const sweep = Array.from({ length: 50 }, (_, i) => { const x = 146 + i * 12; return { t: 'line', x1: `${x}+2000*(1-sign(${ROD}-${x}-4))`, y1: 196, x2: `${x}+2000*(1-sign(${ROD}-${x}-4))`, y2: 424, col: 'rgba(190,160,240,.2)', w: 12, dur: .1 }; });
  const rod = (o, more) => [...sweep.map(x => ({ ...x, ...o })), { t: 'line', x1: ROD, y1: 172, x2: ROD, y2: 448, col: 'gold2', w: 9, dur: .1, ...o }, { t: 'arrow', x1: ROD, y1: 250, x2: `${ROD}+90`, y2: 250, col: 'gold', w: 4, dur: .2, ...o }, ...(more || []).map(x => ({ ...x, ...o }))];
  const fr = i => `(0.35*t+${i / 6}-floor(0.35*t+${i / 6}))`;
  // the wave: E up, B towards you (down and to the left), moving to the right
  const WV = x => `sin(${(0.0171 * (x - 100)).toFixed(3)}-1.7*t)`, xs = Array.from({ length: 25 }, (_, i) => 110 + i * 28);
  const env = (f, col, at) => Array.from({ length: 58 }, (_, i) => { const a = 100 + i * 12, b = a + 12, p = f(a), q = f(b); return { t: 'line', x1: p[0], y1: p[1], x2: q[0], y2: q[1], col, w: 2.4, dur: .1, at }; });
  const Ew = x => [x, `300-120*${WV(x)}`], Bw = x => [`${x}-62*${WV(x)}`, `300+74*${WV(x)}`];

  BVL.add('em-t2', {
    title: 'Currents and magnets', challenge: true,
    intro: 'A magnet that falls slowly through a copper pipe, a field that steers but never pushes forward, and four short laws with light hidden inside. One thread runs through it: moving charge makes magnetism, and change makes the rest.',
    chapters: [
      { t: 'The magnet that will not fall', sub: 'One metre, several seconds', s: [
        { k: 'draw', h: 'Two identical magnets, one metre',
          n: "Drop a strong magnet down a thick copper pipe. Copper isn't magnetic, so the magnet won't stick to it. Beside the pipe, its twin falls a metre in under half a second. The one inside sinks as if the pipe were full of honey. It can take several seconds to come out. So what is holding it up?",
          items: [
            ...pipe(620, 0), { t: 'text', x: 700, y: 140, s: 'copper pipe', col: '#e0a070', px: 21, at: 0 },
            { t: 'line', x1: 120, y1: 118, x2: 120, y2: 498, col: 'dim', w: 2, at: 2 }, { t: 'line', x1: 108, y1: 118, x2: 132, y2: 118, col: 'dim', w: 2, at: 2 }, { t: 'line', x1: 108, y1: 498, x2: 132, y2: 498, col: 'dim', w: 2, at: 2 }, { t: 'text', x: 100, y: 308, s: '$1$ m', al: 'r', col: 'dim', px: 22, at: 2 },
            { t: 'art', x: 260, y: 158, paths: BAR, at: 0, until: 2 },
            { t: 'art', x: 260, y: `158+300*${seg(`(4.9*${cyc(4)}^2)`, 0, 1)}`, paths: BAR, dur: .1, at: 2 }, { t: 'text', x: 320, y: 440, s: 'in air: $0.45$ s', col: 'gold2', px: 24, at: 2 },
            { t: 'art', x: 620, y: 158, paths: BAR, at: 0, until: 3 },
            { t: 'art', x: 620, y: `158+40*${upTo(7.5)}`, paths: BAR, dur: .1, at: 3 }, { t: 'text', x: 700, y: 440, s: 'in copper: slow', col: 'gold2', px: 24, at: 4 },
            { t: 'arrow', x1: 540, y1: 380, x2: 540, y2: 250, col: 'rose', w: 5, at: 5 }, { t: 'text', x: 524, y: 315, s: '?', al: 'r', col: 'rose', px: 40, at: 5 } ] },
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Say how fast a current starts, and a capacitor fills', 'Bend charges into circles, and sort atoms with them', 'Find the field of a wire and a coil', 'Work out the speed of that magnet\'s cousin, a falling loop', 'Get the speed of light from two numbers on a bench'],
          n: "First currents, then magnets, then what happens when a magnet moves. And one step further on, light falls out." },
      ] },

      { t: 'Charge takes its time', sub: 'Creeping electrons and filling plates', s: [
        { k: 'draw', h: 'What a current really looks like',
          n: "A current is charge on the move. Copper is packed with free electrons, so no single one has to hurry. In a thin wire carrying five amps, they creep along at zero point three seven millimetres a second. One metre takes three quarters of an hour. The lamp still lights at once, because the electric field races down the wire and starts them all together.",
          items: [
            { t: 'drift', x: 110, y: 180, w: 620, h: 150, n: 30, v: 16, at: 0 },
            { t: 'circuit', parts: [{ t: 'wire', a: [730, 255], b: [800, 255] }, { t: 'lamp', a: [800, 255], b: [870, 255] }], at: 0 }, { t: 'text', x: 420, y: 150, s: '$8.5\\times10^{28}$ free electrons in every m$^3$', al: 'c', col: 'dim', px: 21, at: 1 },
            { t: 'arrow', x1: 330, y1: 362, x2: 500, y2: 362, col: 'gold', w: 3, at: 2 }, { t: 'text', x: 420, y: 395, s: '$v=\\dfrac{I}{nAe}=0.37$ mm s$^{-1}$ ($5$ A, $1$ mm$^2$)', al: 'c', col: 'gold', px: 25, at: 2 },
            { t: 'text', x: 420, y: 452, s: 'one metre: $45$ minutes', al: 'c', col: 'gold2', px: 22, at: 3 },
            { t: 'circuit', parts: [{ t: 'lamp', a: [800, 255], b: [870, 255], on: true }], col: 'gold2', at: 4 }, { t: 'circle', x: 835, y: 255, r: 30, col: 'gold2', w: 2, dash: [4, 9], at: 4 },
            { t: 'mover', x: `110+620*(2*t-floor(2*t))`, y: 498, r: 7, col: 'lime', trail: .2, at: 4 }, { t: 'line', x1: 110, y1: 498, x2: 730, y2: 498, col: 'rgba(160,220,120,.3)', w: 2, at: 4 }, { t: 'text', x: 748, y: 498, s: 'the field', col: 'lime', px: 21, at: 4 } ] },
        { k: 'draw', h: 'Filling a capacitor',
          n: "Some circuits really do take time. A battery, a resistor, and two bare plates: a capacitor. Close the switch. The empty plates don't push back yet, so the current starts at its largest, V over R. But every charge that lands makes it harder for the next. The charge climbs, the current dies away, and both keep the same clock: R times C.",
          items: [
            { t: 'circuit', parts: [{ t: 'wire', a: [90, 180], b: [90, 260] }, { t: 'cell', a: [90, 260], b: [90, 340] }, { t: 'wire', a: [90, 340], b: [90, 430] }, { t: 'res', a: [190, 180], b: [290, 180] }, { t: 'wire', a: [90, 180], b: [190, 180] }, { t: 'wire', a: [290, 180], b: [410, 180] }, { t: 'wire', a: [410, 180], b: [410, 283] }, { t: 'wire', a: [410, 327], b: [410, 430] }, { t: 'wire', a: [410, 430], b: [90, 430] }], at: 0.5, dur: 2 },
            { t: 'text', x: 124, y: 300, s: '$V$', col: 'ink', px: 24, at: 1 }, { t: 'text', x: 240, y: 145, s: '$R$', al: 'c', col: 'ink', px: 24, at: 1 },
            { t: 'line', x1: 345, y1: 285, x2: 475, y2: 285, col: 'ink', w: 6, at: 1 }, { t: 'line', x1: 345, y1: 325, x2: 475, y2: 325, col: 'ink', w: 6, at: 1 }, { t: 'text', x: 330, y: 306, s: '$C$', al: 'r', col: 'ink', px: 24, at: 1 },
            ...slow(100, 80, 3, 180, 1, { at: 3 }), ...slow(300, 104, 4, 180, 1, { at: 3 }), ...slow(100, 300, 11, 430, -1, { at: 3 }),
            { t: 'arrow', x1: 320, y1: 156, x2: 390, y2: 156, col: 'gold', w: 3, at: 3 }, { t: 'text', x: 400, y: 148, s: '$I$', col: 'gold', px: 24, at: 3 },
            ...[3.3, 3.5, 3.8, 4.2, 4.7, 5.4].map((at, i) => ({ t: 'text', x: 360 + i * 20, y: 268, s: '$+$', al: 'c', col: 'rose', px: 20, at })), ...[3.3, 3.5, 3.8, 4.2, 4.7, 5.4].map((at, i) => ({ t: 'text', x: 360 + i * 20, y: 344, s: '$-$', al: 'c', col: 'blue', px: 20, at })),
            { t: 'graph', x: 570, y: 160, w: 320, h: 270, xr: [0, 5], yr: [0, 1.15], fns: [{ f: 'exp(-x)', col: 'gold' }], guides: [{ x: 1, y1: 0.632 }], at: 3, dur: 3 },
            { t: 'graph', x: 570, y: 160, w: 320, h: 270, xr: [0, 5], yr: [0, 1.15], fns: [{ f: '1-exp(-x)', col: 'violet' }], trace: { x: '2.5-2.5*cos(0.5*t)' }, at: 5, dur: 2 },
            { t: 'text', x: 556, y: 196, s: '$\\frac{V}{R}$', al: 'r', col: 'gold', px: 26, at: 3 }, { t: 'text', x: 700, y: 372, s: 'current', col: 'gold', px: 21, at: 3.6 }, { t: 'text', x: 745, y: 168, s: 'charge', col: 'violet', px: 21, at: 5 }, { t: 'text', x: 634, y: 456, s: '$RC$', al: 'c', col: 'gold2', px: 23, at: 5.6 }, { t: 'text', x: 890, y: 456, s: 'time', al: 'r', col: 'dim', px: 20, at: 3 } ] },
        { k: 'eq', h: 'Once round the loop', lines: ['V-IR-\\frac{Q}{C}=0', '\\frac{dQ}{dt}=\\frac{CV-Q}{RC}', 'Q=CV\\left(1-e^{-t/RC}\\right)'], box: 2, at: [0, 2, 3], note: 'After one $RC$: $63\\%$ full. After five: over $99\\%$.',
          n: "Go once round the loop, and the voltages add to zero. That's Kirchhoff's law: energy is conserved. Rearrange it, and the charge grows at a rate set by how much is still missing. Anything like that is an exponential. You'll meet it again today." },
        { k: 'q', q: 'A battery fills a capacitor through a resistor. You do it again with a resistor ten times smaller. The total heat made in the resistor is', qn: 'A battery fills a capacitor through a resistor. Now use a resistor ten times smaller. What happens to the total heat made in it?',
          o: ['ten times larger', 'ten times smaller', 'exactly the same', 'a hundred times larger'], c: 2, a: 'The same: $\\tfrac12CV^2$ every time',
          w: ['The battery moves a charge $CV$ through a voltage $V$: it gives $CV^2$', 'The capacitor keeps $\\tfrac12CV^2$, so the other half is heat, whatever $R$ is', 'Small $R$: a bigger current, but over sooner. A and D look only at $I^2R$ and forget the time'],
          an: "Exactly the same. The battery gives C V squared. The capacitor keeps half, so the other half is heat, whatever R is. A smaller resistor carries more current, but for less time. Your phone's chip pays this at every flip of a switch." },
      ] },

      { t: 'A force that only steers', sub: 'Circles, and sorting atoms', s: [
        { k: 'draw', h: 'Into the field and out again',
          n: "Now a single charge flies into a magnetic field, pointing into the board. The push is always at right angles to the motion. So the path bends into part of a circle. A sideways push does no work, so it comes out exactly as fast as it went in. Set q v B equal to m v squared over r, and out come the radius and the time for a turn. Look: the time has no speed in it.",
          items: [
            { t: 'bfield', x: 420, y: 125, w: 220, h: 360, dir: 'in', step: 44, col: 'blue', at: 0 }, { t: 'text', x: 530, y: 508, s: '$\\vec B$, into the board', al: 'c', col: 'blue', px: 21, at: 0 },
            { t: 'path', pts: [[100, 430], [420, 430], ...Array.from({ length: 31 }, (_, i) => [f1(420 + 130 * Math.sin(PI * i / 30)), f1(300 + 130 * Math.cos(PI * i / 30))]), [100, 170]], col: 'rgba(245,220,162,.4)', w: 2, dash: [6, 7], at: 2, dur: 3 },
            { t: 'arrow', x1: PX, y1: PY, x2: `${PX}+72*cos(${TH})`, y2: `${PY}-72*sin(${TH})`, col: 'gold', w: 3.4, dur: .2, at: 1 }, { t: 'arrow', x1: PX, y1: PY, x2: `${PX}-66*${ON}*sin(${TH})`, y2: `${PY}-66*${ON}*cos(${TH})`, col: 'rose', w: 3.4, dur: .2, at: 1 }, { t: 'mover', x: PX, y: PY, q: 1, r: 13, at: 1 }, { t: 'arrow', x1: PX, y1: PY, x2: `${PX}+72*cos(${TH})`, y2: `${PY}-72*sin(${TH})`, col: 'gold', w: 3.4, dur: .2, at: 0, until: 1 }, { t: 'mover', x: PX, y: PY, q: 1, r: 13, at: 0, until: 1 },
            { t: 'text', x: 110, y: 470, s: 'in, at speed $v$', col: 'gold', px: 21, at: 0.5 }, { t: 'text', x: 110, y: 135, s: 'out, at speed $v$', col: 'gold', px: 21, at: 3 }, { t: 'text', x: 110, y: 300, s: '$F=qvB$, sideways', col: 'rose', px: 23, at: 1 },
            { t: 'text', x: 690, y: 190, s: '$qvB=\\dfrac{mv^2}{r}$', col: 'ink', px: 25, at: 4 }, { t: 'text', x: 690, y: 290, s: '$r=\\dfrac{mv}{qB}$', col: 'gold2', px: 27, at: 4.5 }, { t: 'text', x: 690, y: 395, s: '$T=\\dfrac{2\\pi m}{qB}$', col: 'gold2', px: 27, at: 4.8 }, { t: 'hl', x: 676, y: 345, w: 170, h: 98, at: 5 } ] },
        { k: 'calc', h: 'Two kinds of neon', q: 'Singly charged ions of neon-20 and neon-22 enter a field together at $2.0\\times10^{5}$ m s$^{-1}$. The neon-20 goes round on a radius of $40$ cm. Find $B$, and how far apart the two kinds land after half a turn. ($u=1.66\\times10^{-27}$ kg)',
          qn: 'Ions of neon twenty and neon twenty two, each missing one electron, enter a field at the same speed. Neon twenty turns on a radius of forty centimetres. What is the field, and how far apart do they land after half a turn?',
          fig: [
            ...X(566, 120, 372, 318, 53), { t: 'line', x1: 566, y1: 440, x2: 938, y2: 440, col: 'dim', w: 3 },
            { t: 'path', pts: arc(150), col: 'rgba(245,220,162,.55)', w: 2, dash: [6, 6] }, { t: 'path', pts: arc(165), col: 'rgba(200,170,240,.65)', w: 2, dash: [6, 6], step: 2 }, ion(150), { ...ion(165), step: 2 },
            { t: 'text', x: 910, y: 466, s: 'in', al: 'c', col: 'gold', px: 19 }, { t: 'text', x: 618, y: 466, s: '$20$', al: 'c', col: 'gold2', px: 19 }, { t: 'text', x: 576, y: 466, s: '$22$', al: 'c', col: 'violet', px: 19, step: 2 } ],
          steps: [
            { s: '$qvB=\\dfrac{mv^2}{r}\\;\\Rightarrow\\; B=\\dfrac{mv}{qr}$', why: 'the sideways push is what bends the path', n: 'The push bends the path, so B is m v over q r.' },
            { s: '$B=\\dfrac{(20u)(2.0\\times10^{5})}{(1.60\\times10^{-19})(0.40)}=0.104$ T', why: 'one electron missing: $q=e$', n: 'Twenty mass units, one electron charge: zero point one zero four tesla.' },
            { s: '$r\\propto m$: $\\;r_{22}=40\\times\\dfrac{22}{20}=44$ cm', why: 'same $v$, $q$ and $B$', n: 'All else is equal, so radius goes with mass: forty four centimetres.' },
            { s: 'Gap $=2(44-40)=8$ cm', why: 'they land a diameter away, not a radius', n: 'They land a whole diameter away, so the gap is twice four: eight centimetres. Writing four is the usual slip. Atoms, sorted by mass.' } ] },
        { k: 'q', q: 'An electron circles in a uniform field. You double its speed. The time for one turn', qn: 'An electron circles in a field. You double its speed. What happens to the time for one turn?',
          o: ['halves', 'stays the same', 'doubles', 'becomes four times longer'], c: 1, a: 'It stays the same',
          w: ['$r=\\dfrac{mv}{qB}$: twice the speed, twice the circle', 'Twice as far at twice the speed: the same time', 'A forgets that the circle grows. C forgets that the electron is faster'],
          an: "The same. Twice the speed means twice the circle, covered twice as fast. Halves forgets that the circle grew. Doubles forgets that the electron sped up." },
      ] },

      { t: 'Currents make the field', sub: 'A walk round a wire', s: [
        { k: 'draw', h: 'Walk round it and add up',
          n: "So where does a magnetic field come from? Moving charge again. Round a wire it runs in circles, weaker further out. Now walk round the wire, on any path you like, adding up the field along each step. Close in, the field is strong. Far out it's weak, but the steps are longer. One full round always gives mu nought times the current inside. That's Ampère's law.",
          items: [
            { t: 'wirefield', x: 270, y: 315, dir: 'out', n: 4, r0: 48, dr: 40, col: 'rgba(140,200,255,.5)', at: 1 }, { t: 'text', x: 84, y: 128, s: 'current $I$, towards you', col: 'gold', px: 21, at: 1 },
            { t: 'path', pts: walk, close: true, col: 'violet', w: 3, at: 3, dur: 2.5 },
            { t: 'arrow', x1: WX, y1: WY, x2: `${WX}-7600/${WR}*sin(${WA})`, y2: `${WY}-7600/${WR}*cos(${WA})`, col: 'blue', w: 4, dur: .2, at: 3.8 }, { t: 'mover', x: WX, y: WY, r: 8, col: 'gold2', at: 3.8 },
            { t: 'graph', x: 590, y: 170, w: 290, h: 260, xr: [0, 6.2832], yr: [0, 7.3], fns: [{ f: 'x', col: 'violet' }], guides: [{ y: 6.2832 }], trace: { x: WA }, at: 3.8, dur: .5 },
            { t: 'text', x: 890, y: 454, s: 'once round', al: 'r', col: 'dim', px: 20, at: 3.8 }, { t: 'text', x: 604, y: 140, s: 'field added up so far', col: 'violet', px: 20, at: 3.8 }, { t: 'text', x: 576, y: 206, s: '$\\mu_0I$', al: 'r', col: 'gold2', px: 24, at: 6 },
            { t: 'text', x: 670, y: 500, s: '$\\oint\\vec B\\cdot d\\vec\\ell=\\mu_0I$', al: 'c', col: 'gold2', px: 24, at: 7 } ] },
        { k: 'eq', h: 'Choose the walk well and $B$ drops out', lines: ['\\text{wire:}\\quad B\\cdot2\\pi r=\\mu_0I\\;\\Rightarrow\\;B=\\frac{\\mu_0I}{2\\pi r}', '\\text{coil, }n\\text{ turns a metre:}\\quad B\\ell=\\mu_0\\,n\\ell I\\;\\Rightarrow\\;B=\\mu_0nI', '(4\\pi\\times10^{-7})(1000)(2)=2.5\\ \\text{mT}'], at: [0, 1, 3], note: 'For a piece of wire of any shape, add up the small pieces instead: the law of Biot and Savart.',
          n: "Walk in a circle round a wire, and B is mu nought I over two pi r. In a long coil, walk along the inside, and come back outside, where there's hardly any field. That gives mu nought n I. A thousand turns a metre and two amps make two and a half millitesla, about fifty times the field of the Earth." },
        { k: 'draw', h: 'Two wires feel each other',
          n: "Put a second wire into that field. Say its current runs the same way, towards you. Here the field of the first points straight up. So the moving charge is pushed sideways, towards the first wire. And the first is pulled back just as hard. Turn one current round, and they push apart. Wind such wires on an axle, and you've built a motor.",
          items: [
            { t: 'wirefield', x: 300, y: 310, dir: 'out', n: 4, r0: 60, dr: 42, col: 'rgba(140,200,255,.55)', at: 0 }, { t: 'text', x: 300, y: 352, s: '$I_1$', al: 'c', col: 'gold', px: 23, at: 0 },
            { t: 'sym', x: 600, y: 310, s: 'out', r: 16, col: 'gold', at: 1, until: 5 }, { t: 'text', x: 600, y: 352, s: '$I_2$', al: 'c', col: 'gold', px: 23, at: 1 },
            { t: 'arrow', x1: 600, y1: 288, x2: 600, y2: 175, col: 'blue', w: 4, at: 2 }, { t: 'text', x: 616, y: 185, s: '$\\vec B$ of wire 1', col: 'blue', px: 22, at: 2 },
            { t: 'arrow', x1: 578, y1: 310, x2: '500+8*sin(3*t)', y2: 310, col: 'rose', w: 5, at: 3, until: 5 }, { t: 'arrow', x1: 322, y1: 310, x2: '400-8*sin(3*t)', y2: 310, col: 'rose', w: 5, at: 4, until: 5 },
            { t: 'text', x: 650, y: 385, s: 'same way: they pull', col: 'rose', px: 22, at: 4, until: 5, dim: true },
            { t: 'sym', x: 600, y: 310, s: 'in', r: 16, col: 'gold', at: 5 }, { t: 'arrow', x1: 622, y1: 310, x2: '682+6*sin(3*t)', y2: 310, col: 'rose', w: 5, at: 5 }, { t: 'arrow', x1: 278, y1: 310, x2: '200-8*sin(3*t)', y2: 310, col: 'rose', w: 5, at: 5 }, { t: 'text', x: 650, y: 425, s: 'opposite: they push', col: 'rose', px: 22, at: 5 },
            { t: 'text', x: 650, y: 490, s: '$\\dfrac{F}{\\ell}=\\dfrac{\\mu_0I_1I_2}{2\\pi d}$', col: 'gold2', px: 25, at: 4.5 } ] },
        { k: 'q', q: 'Two long wires $10$ cm apart carry $20$ A each, in **opposite** directions. Halfway between them the field is'.replace(/\*\*/g, ''), qn: 'Two long wires, ten centimetres apart, carry twenty amps each, in opposite directions. What is the field halfway between them?',
          o: ['$0$', '$40\\ \\mu$T', '$80\\ \\mu$T', '$160\\ \\mu$T'], c: 3, a: '$2\\times\\dfrac{\\mu_0(20)}{2\\pi(0.050)}=160\\ \\mu$T',
          fig: [{ t: 'sym', x: 620, y: 300, s: 'out', r: 15, col: 'gold' }, { t: 'sym', x: 880, y: 300, s: 'in', r: 15, col: 'gold' }, { t: 'brace', x1: 620, y1: 350, x2: 880, y2: 350 }, { t: 'text', x: 750, y: 376, s: '$10$ cm', al: 'c', col: 'dim', px: 21 }, { t: 'circle', x: 750, y: 300, r: 5, fill: 'gold2', col: 'gold2' }, { t: 'text', x: 750, y: 272, s: '$B=\\,?$', al: 'c', col: 'blue', px: 22 }],
          w: ['Halfway is $5$ cm from each wire: $80\\ \\mu$T from each', 'One circles left, one circles right, so between the wires both point the same way: they add', '$0$ is for currents that run the same way. $80$ forgets a wire. $40$ measures the whole $10$ cm'],
          an: "D, a hundred and sixty microtesla. Each wire gives eighty at five centimetres. Between opposite currents the two fields point the same way, so they add. Zero is for currents that run the same way." },
      ] },

      { t: 'Change is what counts', sub: 'Faraday, and the answer to the pipe', s: [
        { k: 'draw', h: 'The needle that only twitches',
          n: "In 1831 Michael Faraday had a coil, a magnet and a needle. A magnet resting by the coil: nothing. Push it in: the needle jumps. Leave it inside: nothing again. Pull it out: it jumps the other way. So it isn't the magnetism through the loop that counts. It's how fast it changes.",
          items: [
            { t: 'coil', x: 470, y: 240, w: 210, h: 150, turns: 9, at: 0 }, { t: 'line', x1: 482, y1: 315, x2: 482, y2: 420, col: 'gold', w: 2.4, at: 0 }, { t: 'line', x1: 668, y1: 315, x2: 668, y2: 420, col: 'gold', w: 2.4, at: 0 }, { t: 'line', x1: 482, y1: 420, x2: 520, y2: 420, col: 'gold', w: 2.4, at: 0 }, { t: 'line', x1: 668, y1: 420, x2: 630, y2: 420, col: 'gold', w: 2.4, at: 0 },
            { t: 'magnet', x: 240, y: 240, w: 190, h: 56, n: 'right', at: 0.5, until: 2 }, { t: 'magnet', x: `240+330*${upTo(1.1)}/1.1`, y: 240, w: 190, h: 56, n: 'right', dur: .1, at: 2, until: 4 }, { t: 'magnet', x: `570-330*${upTo(1.1)}/1.1`, y: 240, w: 190, h: 56, n: 'right', dur: .1, at: 4 },
            { t: 'meter', x: 575, y: 440, r: 58, f: 0, at: 0, until: 2 }, { t: 'meter', x: 575, y: 440, r: 58, f: '0.95*exp(-9*(t-0.65)^2)', dur: .1, at: 2, until: 4 }, { t: 'meter', x: 575, y: 440, r: 58, f: '-0.95*exp(-9*(t-0.45)^2)', dur: .1, at: 4 },
            { t: 'text', x: 110, y: 400, s: 'push it in: a jump', col: 'rose', px: 22, at: 2 }, { t: 'text', x: 110, y: 436, s: 'leave it: nothing', col: 'dim', px: 22, at: 3 }, { t: 'text', x: 110, y: 472, s: 'pull it out: a jump back', col: 'rose', px: 22, at: 4 },
            { t: 'text', x: 720, y: 400, s: 'flux $\\Phi=BA$', col: 'violet', px: 24, at: 5 }, { t: 'text', x: 720, y: 458, s: '$\\mathcal E=-\\dfrac{d\\Phi}{dt}$', col: 'gold2', px: 28, at: 6 } ] },
        { k: 'draw', h: 'A rod on rails',
          n: "Or keep the field, and change the loop. Slide a rod along two rails, and the loop behind it grows. Each second it sweeps an area l times v, so the voltage is B l v. That drives a current. But now the rod is a current in a field, so it gets pushed: backwards. To keep it moving you have to work. And that work is exactly the heat in the resistor.",
          items: [
            { t: 'bfield', x: 150, y: 190, w: 750, h: 240, dir: 'in', step: 62, col: 'blue', at: 0 },
            ...rod({ at: 1, until: 4 }), ...rod({ at: 4 }, [{ t: 'arrow', x1: ROD, y1: 350, x2: `${ROD}-100`, y2: 350, col: 'rose', w: 5 }, ...[0, 1, 2, 3, 4, 5].flatMap(i => [{ t: 'mover', x: `140+(${ROD}-140)*${fr(i)}`, y: 435, r: 5, col: 'gold' }, { t: 'mover', x: `${ROD}-(${ROD}-140)*${fr(i)}`, y: 185, r: 5, col: 'gold' }]), ...[0, 2, 4].map(i => ({ t: 'mover', x: ROD, y: `435-250*${fr(i)}`, r: 5, col: '#8a6a2a' }))]),
            { t: 'line', x1: 140, y1: 185, x2: 900, y2: 185, col: 'ink', w: 4, at: 0 }, { t: 'line', x1: 140, y1: 435, x2: 900, y2: 435, col: 'ink', w: 4, at: 0 }, { t: 'circuit', parts: [{ t: 'res', a: [140, 435], b: [140, 185] }], at: 0 }, { t: 'text', x: 108, y: 310, s: '$R$', al: 'r', col: 'ink', px: 24, at: 0 },
            { t: 'text', x: 520, y: 135, s: '$\\mathcal E=B\\ell v$', al: 'c', col: 'gold2', px: 27, at: 2 }, { t: 'text', x: 150, y: 466, s: '$I$ runs anticlockwise', col: 'gold', px: 21, at: 3 },
            { t: 'text', x: 480, y: 505, s: 'push back $F=BI\\ell$; your work $Fv=I^2R$', al: 'c', col: 'rose', px: 23, at: 6 } ] },
        { k: 'tip', warn: true, h: "Lenz's law", wrong: 'The induced field always points against the field that is there.',
          p: 'It fights the **change**. If the flux is growing, the current works against it. If the flux is shrinking, the current props it up. Otherwise a nudge would grow by itself, and you would get energy for nothing.'.replace(/\*\*/g, ''), strikeAt: 2,
          n: "That push back is Lenz's law, and people get it wrong. They say the new field always opposes the old one. No: it opposes the change. If the flux is shrinking, the current props it up. Otherwise a small nudge would grow by itself, and you'd have free energy." },
        { k: 'calc', h: 'A loop that falls at a steady speed', q: 'A square wire loop, side $0.20$ m, mass $30$ g, resistance $0.50\\ \\Omega$, falls out of a level field of $1.2$ T. Its lower side is already outside. At what speed does it stop speeding up? ($g=9.8$ m s$^{-2}$)',
          qn: 'A square loop of wire falls out of a field of one point two tesla. The numbers are on the board, and the lower side is already outside. At what speed does it stop speeding up?',
          fig: [
            ...X(590, 110, 320, 180, 45), { t: 'line', x1: 590, y1: 294, x2: 910, y2: 294, col: 'blue', w: 1.6, dash: [7, 7] },
            { t: 'rect', x: 665, y: 210, w: 170, h: 170, col: 'rgba(240,244,232,.55)', lw: 5 }, { t: 'arrow', x1: 750, y1: 300, x2: 750, y2: 360, col: 'ink', w: 4 }, { t: 'text', x: 764, y: 345, s: '$mg$', col: 'ink', px: 22 },
            { t: 'flow', pts: [[665, 210], [835, 210], [835, 380], [665, 380]], close: true, speed: 60, n: 14, col: 'gold', step: 1 }, { t: 'text', x: 850, y: 335, s: '$I$', col: 'gold', px: 23, step: 1 },
            { t: 'arrow', x1: 750, y1: 205, x2: 750, y2: 135, col: 'rose', w: 5, step: 2 }, { t: 'text', x: 764, y: 145, s: '$BI\\ell$', col: 'rose', px: 23, step: 2 }, { t: 'arrow', x1: 635, y1: 290, x2: 635, y2: 360, col: 'gold', w: 3.4, step: 0 }, { t: 'text', x: 622, y: 330, s: '$v$', al: 'r', col: 'gold', px: 23, step: 0 } ],
          steps: [
            { s: '$\\mathcal E=B\\ell v$', why: 'only the top side cuts through the field', n: 'Only the top side cuts through the field: B l v, like the rod.' },
            { s: '$I=\\dfrac{B\\ell v}{R}$, clockwise', why: 'flux into the board shrinks, so the current props it up', n: 'The flux into the board is shrinking, so the current props it up: clockwise, of size B l v over R.' },
            { s: '$F=BI\\ell=\\dfrac{B^2\\ell^2v}{R}$, upwards', why: 'only the top side is pushed', n: 'The field pushes the top side up, with B squared l squared v over R. The faster it falls, the harder the push.' },
            { s: '$\\dfrac{B^2\\ell^2v}{R}=mg\\;\\Rightarrow\\;v=\\dfrac{mgR}{B^2\\ell^2}$', why: 'steady speed: the forces balance', n: 'It stops speeding up when that push equals the weight.' },
            { s: '$v=\\dfrac{(0.030)(9.8)(0.50)}{(1.2)^2(0.20)^2}=2.6$ m s$^{-1}$', why: 'mass in kilograms', n: "Two point six metres per second. It falls, and it doesn't speed up." } ] },
        { k: 'draw', h: 'Back to the pipe',
          n: "Now you can solve the pipe. Copper isn't magnetic, but it's full of charge that can move. Below the magnet the flux is growing, so a current runs round the wall and pushes back. Above it, the flux is shrinking, so a current runs the other way, and pulls. The faster it falls, the stronger both get, until they carry its weight.",
          items: [
            ...pipe(360, 0).map(x => ({ ...x, x: x.x + (x.x < 360 ? -50 : 50), w: 24 })), { t: 'art', x: 360, y: 200, s: 1.15, paths: BAR, dur: .1, at: 0, until: 2 },
            { t: 'art', x: 360, y: `200+17*${upTo(12)}`, s: 1.15, paths: [...BAR, { d: 'M-71 78A71 18 0 1 0 71 78A71 18 0 1 0 -71 78', col: 'gold', w: 4 }, { d: 'M7 88L-7 96L7 104', col: 'gold', w: 4 }, { d: 'M-71 -74A71 18 0 1 0 71 -74A71 18 0 1 0 -71 -74', col: 'violet', w: 4, at: 3 }, { d: 'M-7 -64L7 -56L-7 -48', col: 'violet', w: 4, at: 3 }], dur: .1, at: 2 },
            { t: 'text', x: 520, y: 400, s: 'below, the flux grows:', col: 'gold', px: 23, at: 2 }, { t: 'text', x: 520, y: 436, s: 'this ring pushes up', col: 'gold', px: 23, at: 2.5 }, { t: 'text', x: 520, y: 190, s: 'above, the flux shrinks:', col: 'violet', px: 23, at: 3 }, { t: 'text', x: 520, y: 226, s: 'this ring pulls up', col: 'violet', px: 23, at: 3.5 },
            { t: 'arrow', x1: 190, y1: 300, x2: 190, y2: `285-15*${upTo(6)}`, col: 'rose', w: 6, at: 4 }, { t: 'text', x: 172, y: 240, s: 'up', al: 'r', col: 'rose', px: 23, at: 4 }, { t: 'arrow', x1: 190, y1: 330, x2: 190, y2: 435, col: 'ink', w: 6, at: 4 }, { t: 'text', x: 172, y: 385, s: '$mg$', al: 'r', col: 'ink', px: 23, at: 4 }, { t: 'text', x: 520, y: 313, s: 'falls faster: both get stronger', col: 'gold2', px: 22, at: 4 } ] },
        { k: 'draw', h: 'An electric swing',
          n: "A coil feels its own changing flux. So it fights any change in its current, as a mass fights a change in speed. Join one to a charged capacitor. The charge rushes out, can't stop, and fills the plates the other way round. Energy swings between the two fields, over and over. Change C, and you've tuned a radio.",
          items: [
            { t: 'circuit', parts: [{ t: 'wire', a: [110, 170], b: [430, 170] }, { t: 'ind', a: [430, 170], b: [430, 430] }, { t: 'wire', a: [430, 430], b: [110, 430] }, { t: 'wire', a: [110, 170], b: [110, 278] }, { t: 'wire', a: [110, 322], b: [110, 430] }], at: 0, dur: 1.5 }, { t: 'line', x1: 60, y1: 280, x2: 160, y2: 280, col: 'ink', w: 6, at: 2 }, { t: 'line', x1: 60, y1: 320, x2: 160, y2: 320, col: 'ink', w: 6, at: 2 },
            { t: 'text', x: 178, y: 300, s: '$C$', col: 'ink', px: 24, at: 2 }, { t: 'text', x: 462, y: 300, s: '$L$', col: 'ink', px: 24, at: 0 },
            ...Array.from({ length: 8 }, (_, i) => ({ t: 'mover', x: `${132 + i * 36}+20*cos(1.3*t)`, y: 170, r: 4.4, col: 'gold', at: 3 })), ...Array.from({ length: 8 }, (_, i) => ({ t: 'mover', x: `${132 + i * 36}-20*cos(1.3*t)`, y: 430, r: 4.4, col: 'gold', at: 3 })),
            { t: 'line', x1: 600, y1: 420, x2: 600, y2: '419-230*cos(1.3*t)^2', col: 'lime', w: 26, dur: .2, at: 3 }, { t: 'line', x1: 740, y1: 420, x2: 740, y2: '419-230*sin(1.3*t)^2', col: 'blue', w: 26, dur: .2, at: 3 }, { t: 'text', x: 600, y: 464, s: 'electric', al: 'c', col: 'lime', px: 22, at: 3 }, { t: 'text', x: 740, y: 464, s: 'magnetic', al: 'c', col: 'blue', px: 22, at: 3 }, { t: 'text', x: 670, y: 132, s: 'energy', al: 'c', col: 'dim', px: 21, at: 3 },
            ...[75, 110, 145].flatMap(x => [[1, 262, '', 340], ['-1', 340, '-', 262]].flatMap(([k, yp, m, ym]) => { const s = `0.01+0.5*(${k}*cos(1.3*t)+abs(cos(1.3*t)))`; return [{ t: 'art', x, y: yp, s, paths: [{ d: 'M-7 0L7 0M0 -7L0 7', col: 'rose', w: 2.6 }], dur: .2, at: 3 }, { t: 'art', x, y: ym, s, paths: [{ d: 'M-7 0L7 0', col: 'blue', w: 2.6 }], dur: .2, at: 3 }]; })),
            { t: 'text', x: 866, y: 300, s: '$\\omega=\\dfrac{1}{\\sqrt{LC}}$', al: 'c', col: 'gold2', px: 26, at: 5 } ] },
      ] },

      { t: 'The missing term', sub: 'Maxwell and the gap in the wire', s: [
        { k: 'draw', h: 'One loop, two answers',
          n: "A changing magnetic field makes an electric one. Does it work the other way? Here's a capacitor filling up. Walk round the wire, and ask how much current goes through your loop. Stretch a flat skin across it: the current goes through. Now pull the skin into a bag that passes between the plates. No current goes through that. Same loop, two answers. But something does cross the gap: an electric field, and it's growing.",
          items: [
            { t: 'line', x1: 60, y1: 310, x2: 500, y2: 310, col: 'ink', w: 4, at: 2 }, { t: 'line', x1: 680, y1: 310, x2: 920, y2: 310, col: 'ink', w: 4, at: 2 }, { t: 'line', x1: 500, y1: 190, x2: 500, y2: 430, col: 'rose', w: 7, at: 2 }, { t: 'line', x1: 680, y1: 190, x2: 680, y2: 430, col: 'blue', w: 7, at: 2 },
            { t: 'flow', pts: [[60, 310], [494, 310]], speed: 70, n: 11, col: 'gold', r: 5, at: 2 }, { t: 'flow', pts: [[686, 310], [920, 310]], speed: 70, n: 6, col: 'gold', r: 5, at: 2 }, { t: 'text', x: 80, y: 280, s: '$I$', col: 'gold', px: 25, at: 2 },
            { t: 'art', x: 260, y: 310, paths: [{ d: 'M0 -130A44 130 0 1 0 0 130A44 130 0 1 0 0 -130', col: 'gold2', w: 4 }], at: 3 }, { t: 'text', x: 260, y: 150, s: 'your loop', al: 'c', col: 'gold2', px: 22, at: 3 },
            { t: 'art', x: 260, y: 310, paths: [{ d: 'M0 -130A44 130 0 1 0 0 130A44 130 0 1 0 0 -130', fill: 'rgba(190,160,240,.38)', col: NO }], at: 4, until: 5 }, { t: 'text', x: 210, y: 466, s: 'flat skin: $I$ goes through', al: 'c', col: 'violet', px: 22, at: 4 },
            { t: 'art', x: 260, y: 310, paths: [{ d: 'M0 -130C160 -165 330 -160 330 0C330 160 160 165 0 130', fill: 'rgba(190,160,240,.2)', col: 'violet', w: 3 }], at: 5, dur: 1.8 }, { t: 'text', x: 610, y: 508, s: 'bag through the gap: no current at all', al: 'c', col: 'violet', px: 22, at: 6 },
            ...[215, 255, 355, 395].map((y, i) => ({ t: 'arrow', x1: 514, y1: y, x2: 664, y2: y, col: 'lime', w: '1', at: 8 + i * .15 })).map(x => ({ ...x, w: 3.4 })), { t: 'arrow', x1: 514, y1: 305, x2: 664, y2: 305, col: 'lime', w: 3.4, at: 8 }, { t: 'text', x: 590, y: 155, s: '$\\vec E$, growing', al: 'c', col: 'lime', px: 23, at: 8 } ] },
        { k: 'eq', h: 'What crosses the gap', lines: ['\\Phi_E=EA=\\frac{Q}{\\varepsilon_0}', '\\varepsilon_0\\frac{d\\Phi_E}{dt}=\\frac{dQ}{dt}=I', '\\oint\\vec B\\cdot d\\vec\\ell=\\mu_0I+\\mu_0\\varepsilon_0\\frac{d\\Phi_E}{dt}'], box: 2, at: [0, 1, 3],
          n: "By Gauss, the electric flux in the gap is Q over epsilon nought. So epsilon nought times its rate of change is d Q by d t, and that's I. Exactly the amount that was missing! So Maxwell wrote it in. A changing electric field makes a magnetic field." },
        { k: 'tbl', h: 'All of electricity and magnetism', rows: [['Law', 'What it says', 'At a point'], ['Gauss', 'Charges are where $\\vec E$ begins and ends', '$\\nabla\\cdot\\vec E=\\rho/\\varepsilon_0$'], ['Gauss, for magnets', 'No single poles, ever', '$\\nabla\\cdot\\vec B=0$'], ['Faraday', 'A changing $\\vec B$ makes a circling $\\vec E$', '$\\nabla\\times\\vec E=-\\dfrac{\\partial\\vec B}{\\partial t}$'], ['Ampère and Maxwell', 'Currents and a changing $\\vec E$ make a circling $\\vec B$', '$\\nabla\\times\\vec B=\\mu_0\\vec J+\\mu_0\\varepsilon_0\\dfrac{\\partial\\vec E}{\\partial t}$']], at: [0, 1, 2, 3, 4],
          n: "That's the full set. Electric field begins and ends on charges. Magnetic field never begins or ends, so there's no north pole alone. A changing magnetic field makes an electric one. And currents, or a changing electric field, make a magnetic one." },
        { k: 'q', q: 'A capacitor is being charged with $0.50$ A. You measure $B$ at $20$ cm from the axis, first around the wire, then around the gap between the plates (radius $5$ cm). In the gap it is', qn: 'A capacitor is charged with half an amp. You measure the magnetic field twenty centimetres out, first beside the wire, then beside the gap between its small plates. What do you find at the gap?',
          o: ['zero: there is no current there', 'the same as around the wire', 'weaker, because air conducts badly', 'the same, but pointing the other way'], c: 1, a: 'The same',
          w: ['All of the electric flux is inside your loop, and $\\varepsilon_0\\dfrac{d\\Phi_E}{dt}=I=0.50$ A', 'So $B\\cdot2\\pi r=\\mu_0(0.50)$ in both places', 'A is the old law, without Maxwell\'s term. C: nothing is conducted at all. D: the field grows in the direction of $I$'],
          an: "The same. The loop takes in the whole growing field, and that counts for exactly half an amp. Zero is the old law, before Maxwell." },
      ] },

      { t: 'A wave falls out', sub: 'Two numbers from a bench', s: [
        { k: 'draw', h: 'They keep each other going',
          n: "Now empty space. No charges, no wires. Let an electric field change: that makes a magnetic field beside it. That one changes too, and makes an electric field a bit further on. And so on, for ever. The pattern runs. Both are largest together, at right angles to the way it travels.",
          items: [
            { t: 'arrow', x1: 90, y1: 300, x2: 900, y2: 300, col: 'dim', w: 2, at: 0 }, ...xs.map(x => ({ t: 'arrow', x1: x, y1: 300, x2: Ew(x)[0], y2: Ew(x)[1], col: 'lime', w: 2.4, hs: 9, dur: .3, at: 2 })), ...env(Ew, 'lime', 2),
            ...xs.map(x => ({ t: 'arrow', x1: x, y1: 300, x2: Bw(x)[0], y2: Bw(x)[1], col: 'blue', w: 2.2, hs: 9, dur: .3, at: 2 })), ...env(Bw, 'blue', 2),
            { t: 'text', x: 60, y: 150, s: '$\\vec E$', col: 'lime', px: 28, at: 2 }, { t: 'text', x: 40, y: 410, s: '$\\vec B$', col: 'blue', px: 28, at: 2 }, { t: 'text', x: 880, y: 334, s: 'this way', al: 'c', col: 'gold2', px: 22, at: 5 }, { t: 'text', x: 480, y: 480, s: 'largest together, and at right angles', al: 'c', col: 'gold2', px: 23, at: 6 } ] },
        { k: 'eq', h: 'How fast?', lines: ['\\frac{\\partial E}{\\partial x}=-\\frac{\\partial B}{\\partial t},\\qquad \\frac{\\partial B}{\\partial x}=-\\mu_0\\varepsilon_0\\frac{\\partial E}{\\partial t}', '\\frac{\\partial^2E}{\\partial x^2}=\\mu_0\\varepsilon_0\\frac{\\partial^2E}{\\partial t^2}', 'c=\\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}}=\\frac{1}{\\sqrt{(1.257\\times10^{-6})(8.854\\times10^{-12})}}', 'c=3.00\\times10^{8}\\ \\text{m s}^{-1}'], box: 3, at: [1, 2, 3, 5],
          n: "How fast does it run? Along one line, the last two laws shrink to these. Differentiate one by x, the other by t, and join them: a wave equation. Its speed is one over root mu nought epsilon nought. One number comes from coils, the other from charged plates. Together they make three times ten to the eight metres per second. Nobody had put light in. It came out." },
        { k: 'calc', h: 'A sail made of mirror', q: 'Near the Earth, sunlight brings $1361$ W to each square metre. Find the peak electric field $E_0$ and magnetic field $B_0$ of such a wave, and the push on a mirror of $1$ km$^2$.', qn: 'Near the Earth, sunlight brings one thousand three hundred and sixty one watts to each square metre. Find its peak fields, and the push on a mirror of one square kilometre.',
          fig: [
            { t: 'line', x1: 840, y1: 150, x2: 840, y2: 450, col: 'ink', w: 9 }, ...[190, 250, 350, 410].map((y, i) => ({ t: 'mover', x: `580+250*${seg(`(0.6*t+${i * .27}-floor(0.6*t+${i * .27}))*2`, 0, 1)}-250*${seg(`(0.6*t+${i * .27}-floor(0.6*t+${i * .27}))*2`, 1, 2)}`, y, r: 7, col: 'gold2', trail: .2 })),
            { t: 'text', x: 590, y: 300, s: 'sunlight', col: 'gold2', px: 21 }, { t: 'arrow', x1: 852, y1: 300, x2: 930, y2: 300, col: 'rose', w: 5, step: 2 }, { t: 'text', x: 890, y: 268, s: '$F$', al: 'c', col: 'rose', px: 25, step: 2 }, { t: 'text', x: 840, y: 480, s: 'mirror', al: 'c', col: 'ink', px: 20 } ],
          steps: [
            { s: '$I=\\tfrac12c\\varepsilon_0E_0^2\\;\\Rightarrow\\;E_0=\\sqrt{\\dfrac{2I}{c\\varepsilon_0}}=1010$ V m$^{-1}$', why: 'the half is the mean of $\\cos^2$', n: "Intensity is a half c epsilon nought E nought squared. The half is there because the wave isn't always at its peak. So, about one thousand and ten volts per metre." },
            { s: '$B_0=\\dfrac{E_0}{c}=3.4\\ \\mu$T', why: 'Faraday fixes the ratio', n: "The magnetic part is E nought over c: three point four microtesla, weaker than the Earth's." },
            { s: 'Pressure on a mirror: $\\dfrac{2I}{c}=9.1\\times10^{-6}$ Pa', why: 'light carries momentum, and here it is turned round', n: 'Light carries momentum, energy over c. A mirror turns it round, so the push counts twice.' },
            { s: '$F=\\dfrac{2I}{c}A=(9.1\\times10^{-6})(10^6)=9.1$ N', why: '$1$ km$^2=10^6$ m$^2$', n: "On a square kilometre, that's nine point one newtons: a bag of sugar. Tiny, but free. A Japanese probe sailed on it in 2010." } ] },
        { k: 'q', q: 'A light wave travels to the right, and at one moment $\\vec E$ points up the board. Then $\\vec B$ points', qn: 'A light wave travels to the right. At one moment its electric field points up the board. Which way does its magnetic field point?',
          o: ['down the board', 'out of the board, towards you', 'into the board', 'to the right'], c: 1, a: 'Towards you',
          w: ['$\\vec E\\times\\vec B$ gives the direction of travel', 'Fingers up, curl them towards you: the thumb points right', 'C would send the wave to the left. A and D are not at right angles to both'],
          an: "Towards you. E cross B points the way the light goes. Fingers up, curl them towards yourself, and the thumb points right. Into the board would send the wave left." },
        { k: 'tip', more: true, h: 'Whose speed is it?',
          p: 'The equations give one speed, $c$, and never say relative to what. Michelson and Morley looked for an "ether" in 1887 and found none. In 1905 Einstein took the equations at their word: $c$ is the same for everybody, and time and length must give way. Even the pull between two wires turns out to be electricity, seen from a moving frame.',
          n: "One thing should bother you. The equations give a speed, and never say: relative to what? People searched for something that light moves in, and found nothing. Einstein took the equations at their word: one speed for everybody, and time and length have to give. Newton needed changing. Maxwell didn't." },
      ] },

      { t: 'Put it together', sub: 'The rod, left alone', s: [
        { k: 'xq', ctx: 'A rod of mass $90$ g lies across two smooth rails $1.5$ m apart, joined by a resistor of $2.0\\ \\Omega$, in a field of $0.50$ T at right angles to the rails. It is given a push and let go at $v_0=4.0$ m s$^{-1}$.', ctxn: 'A rod of ninety grams lies across two smooth rails, joined by two ohms, in a field of half a tesla. It is let go at four metres per second.',
          fig: [...X(630, 348, 290, 135, 45), { t: 'line', x1: 620, y1: 345, x2: 920, y2: 345, col: 'ink', w: 4 }, { t: 'line', x1: 620, y1: 485, x2: 920, y2: 485, col: 'ink', w: 4 }, { t: 'circuit', parts: [{ t: 'res', a: [620, 485], b: [620, 345] }] }, { t: 'line', x1: `680+150*(1-exp(-0.7*${cyc(7)}))`, y1: 332, x2: `680+150*(1-exp(-0.7*${cyc(7)}))`, y2: 498, col: 'gold2', w: 8 }],
          parts: [
            { q: 'Find the current at the start, and the force on the rod.', qn: 'Find the current and the force at the start.', m: 3, a: ['M1 $\\mathcal E=B\\ell v_0=(0.50)(1.5)(4.0)=3.0$ V', 'A1 $I=\\dfrac{3.0}{2.0}=1.5$ A', 'A1 $F=BI\\ell=(0.50)(1.5)(1.5)=1.1$ N, against the motion'], an: 'B l v is three volts, so one and a half amps. The force is B I l: one point one newtons, against the motion.' },
            { q: 'Show that its speed dies away as $e^{-t/\\tau}$, and find $\\tau$.', qn: 'Show that the speed dies away exponentially, and find the time constant.', m: 3, a: ['M1 $m\\dfrac{dv}{dt}=-\\dfrac{B^2\\ell^2}{R}v$', 'A1 $v=v_0e^{-t/\\tau}$ with $\\tau=\\dfrac{mR}{B^2\\ell^2}$', 'A1 $\\tau=\\dfrac{(0.090)(2.0)}{(0.50)^2(1.5)^2}=0.32$ s'], w: 'The same equation as the capacitor: a rate in proportion to what is left.', an: "The force grows with the speed, and it slows the rod. That's the capacitor equation again! So the speed dies away exponentially, with tau equal to m R over B squared l squared: zero point three two seconds." },
            { q: 'How far does it get, and where has its energy gone?', qn: 'How far does it get, and where has the energy gone?', m: 2, a: ['A1 $x=\\displaystyle\\int_0^\\infty v\\,dt=v_0\\tau=1.3$ m', 'B1 Into heat in the resistor: $\\tfrac12mv_0^2=0.72$ J'], an: "Add up the speed for all time: v nought times tau, one point three metres. It never quite stops, yet that's as far as it gets. Its energy is heat in the resistor." } ] },
        { k: 'sum', h: 'Keep these', p: ['A rate set by what is left gives $e^{-t/\\tau}$: the capacitor ($\\tau=RC$) and the rod on rails', 'Magnetic force is sideways: $r=\\dfrac{mv}{qB}$, no work, and the same time for every turn', 'Walk round a current: $\\oint\\vec B\\cdot d\\vec\\ell=\\mu_0I$, so $B=\\dfrac{\\mu_0I}{2\\pi r}$, and $\\mu_0nI$ in a coil', '$\\mathcal E=-\\dfrac{d\\Phi}{dt}$, and the current fights the change', 'A changing $\\vec E$ makes $\\vec B$ too. Together they run at $c=\\dfrac{1}{\\sqrt{\\mu_0\\varepsilon_0}}$'],
          n: "When a rate depends on what's left, expect an exponential. A magnetic force steers, and does no work. Currents make magnetic fields. Changing flux makes a current that fights the change: that's your slow magnet. And when each field makes the other, they run off together, as light." },
      ] },
    ],
  });
})();
