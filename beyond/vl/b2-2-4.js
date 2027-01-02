// BPhO Round 2, 2.4: oscillations from energy. Long video lesson (format: beyond/FORMAT.md section 7). Everything here is our own.
// Colours: energy curves and structures blue, pushes and springs gold or green, weights and bobs rose, lengths and angles violet.
(function () {
  const PI = Math.PI;
  const text = (x, y, s, col, at, o) => Object.assign({ t: 'text', x, y, s, col, at }, o), line = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, at }, o), arrow = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, at }, o);
  const both = (x1, y1, x2, y2, at, o) => Object.assign({ t: 'brace', x1, y1, x2, y2, col: 'violet', at }, o), art = (x, y, paths, at, o) => Object.assign({ t: 'art', x, y, paths, at }, o), dot = (x, y, r, col, at, o) => Object.assign({ t: 'circle', x, y, r, col, fill: col, at }, o), path = (pts, col, at, o) => Object.assign({ t: 'path', pts, col, at }, o);
  const O = r => `M${-r} 0A${r} ${r} 0 1 0 ${r} 0A${r} ${r} 0 1 0 ${-r} 0Z`, BLUE = 'rgba(140,200,255,.25)', ROSE = '#7a4a40', STONE = 'rgba(240,244,232,.14)', NOW = { dur: .2 };
  const mn = (a, b) => `(((${a})+(${b})-abs((${a})-(${b})))/2)`;
  const ball = (x, y, r, fill, col, at, o) => art(x, y, [{ d: O(r), fill, col }], at, Object.assign({}, NOW, o));
  // a level spring from (a, y) to (b, y); the ends may move
  const spring = (a, b, y, at, o, n = 12) => Array.from({ length: n }, (_, i) => { const p = j => `(${a})+((${b})-(${a}))*${(j / n).toFixed(4)}`, h = j => j === 0 || j === n ? 0 : j % 2 ? 11 : -11; return line(p(i), `${y}+${h(i) + 11}-11`, p(i + 1), `${y}+${h(i + 1) + 11}-11`, 'green', at, Object.assign({ w: 3 }, NOW, o)); });
  // a pendulum of length L hung at (px, py), its bob d to the right
  const pend = (px, py, L, d, at, o, r = 20) => { const Y = `${py}+${L}-(${d})^2/${2 * L}`; return [line(px, py, `${px}+${d}`, Y, 'ink', at, Object.assign({ w: 2.6 }, NOW, o)), ball(`${px}+${d}`, Y, r, ROSE, 'rose', at, o)]; };
  const ring = (x, y, fill, col, at, o) => art(x, y, [{ d: 'M-62 -18H62V18H-62Z', fill, col }], at, Object.assign({}, NOW, o));
  // the energy of a pair of atoms, steep inside and lazy outside
  const morse = s => (1 - Math.exp(-1.25 * s)) ** 2, MY = s => `(440-250*(1-exp(-1.25*(${s})))^2)`, curve = (x0, k, y0, h, a, b) => Array.from({ length: 81 }, (_, i) => { const s = a + (b - a) * i / 80; return [x0 + k * s, y0 - h * morse(s)]; });
  const zoom = Array.from({ length: 41 }, (_, i) => { const u = -1 + i / 20; return [760 + 120 * u, 400 - 190 * u * u * (1 - .1 * u)]; }), para = Array.from({ length: 41 }, (_, i) => { const u = -1 + i / 20; return [760 + 120 * u, 400 - 190 * u * u]; });
  // hoop and arc hung on a nail at their top
  const hoop = 'M0 0A100 100 0 1 1 0 200A100 100 0 1 1 0 0Z', arc = (A, R) => { const x = R * Math.sin(A), y = R * (1 - Math.cos(A)); return `M${-x} ${y}A${R} ${R} 0 0 1 ${x} ${y}`; };
  const ghost = 'M0 0A120 120 0 1 1 0 240A120 120 0 1 1 0 0Z';
  const S1 = '(85*cos(0.11*t)*cos(3*t))', S2 = '(85*sin(0.11*t)*sin(3*t))';
  const beam = (b, h) => `M${-b / 2} ${-h / 2}H${b / 2}V${h / 2}H${-b / 2}Z`;
  const DEC = '(150*exp(-0.09*t)*cos(2.2*t))';

  BVL.add('b2-2-4', {
    title: 'Oscillations from energy',
    intro: 'Two ring magnets, a ruler and a stopwatch are enough to find a law of force. Near a place of rest every smooth energy curve is a parabola, and that makes springs out of molecules, broken bangles, linked pendulums and floating timber.',
    chapters: [
      { t: 'A force law for the price of a pencil', sub: 'Hovering magnets', s: [
        { k: 'draw', h: 'How does the push fall with distance?',
          n: "Two ring magnets sit on a pencil. They repel, so the top one hovers. Tap it, and it bobs. You count ten bobs in two seconds. You measure the gap: forty millimetres. That's all you get. A ruler, a stopwatch, and nothing that measures force. Now, if the gap were doubled, how much weaker would the push be? You already have the answer. It's hiding in those two numbers.",
          items: [
            line(90, 470, 430, 470, 'dim', 0), line(260, 450, 260, 130, 'dim', 0, { w: 9 }), ring(260, 444, BLUE, 'blue', 0), text(345, 445, 'fixed', 'blue', 0), ring(260, '290+0*t', ROSE, 'rose', 0, { until: 2 }), ring(260, '290-42*sin(4.5*t)', ROSE, 'rose', 2), arrow(222, 264, 222, 190, 'gold', 1, { w: 5, until: 2 }), text(206, 200, 'push', 'gold', 1, { al: 'r', until: 2 }),
            text(560, 190, '10 bobs in $2.0\\,\\text{s}$', 'gold', 3, { px: 26 }), both(140, 290, 140, 444, 4), text(126, 367, '$40\\,\\text{mm}$', 'violet', 4, { al: 'r' }), text(560, 250, 'gap $h = 40\\,\\text{mm}$', 'violet', 4, { px: 26 }), text(560, 340, 'push $= \\dfrac{C}{y^{\\,n}}$', 'ink', 7, { px: 26 }), text(560, 420, 'which $n$?', 'rose', 8, { px: 26 }) ] },
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Get a period from an energy curve', 'Weigh a chemical bond with a colour', 'Solve two linked pendulums without simultaneous equations', 'Turn a fading swing into a number, $Q$', 'Say why square timber floats crooked'],
          n: "One idea does all of this. You'll use it on magnets, on molecules, on a broken bangle, and on a plank in a pond." },
      ] },

      { t: 'Every valley is a parabola', sub: 'Springs where there is no spring', s: [
        { k: 'draw', h: 'Look closely at the bottom',
          n: "Take a valley of energy. This one is steep on the left and lazy on the right. At the bottom there's no slope, so there's no force. That's the place of rest. Nudge the marble, and it rolls back and forth. Now magnify the bottom. It looks like a parabola. Any smooth valley does, if you look closely enough. And a parabola of energy is what a spring has. So for a small nudge, everything is on a spring.",
          items: [
            arrow(70, 470, 540, 470, 'axis', 0, { w: 2 }), arrow(80, 485, 80, 130, 'axis', 0, { w: 2 }), text(94, 134, 'energy', 'dim', 0, { px: 18 }), text(535, 496, 'position', 'dim', 0, { px: 18, al: 'r' }), path(curve(210, 120, 452, 250, -.56, 2.6), 'blue', 0, { w: 5 }), { t: 'mover', x: 210, y: 440, r: 11, col: 'gold2', at: 2, until: 4 }, { t: 'mover', x: '210+120*(0.3*sin(2.4*t))', y: MY('0.3*sin(2.4*t)'), r: 11, col: 'gold2', at: 4 },
            { t: 'circle', x: 210, y: 440, r: 34, col: 'violet', at: 5 }, line(244, 434, 606, 330, 'violet', 5, { w: 1.6, dash: [6, 6] }), { t: 'circle', x: 760, y: 320, r: 155, col: 'violet', at: 5 }, path(zoom, 'blue', 5, { w: 6 }), path(para, 'rose', 6, { w: 3, dash: [9, 8] }), text(760, 440, 'dashed: $\\tfrac12ks^2$', 'rose', 8, { al: 'c' }) ] },
        { k: 'eq', h: 'The spring constant of a valley', lines: ['U \\approx U_0+\\tfrac12U^{\\prime\\prime}(x_0)\\,s^2', 'k = U^{\\prime\\prime}(x_0)', '\\omega^2 = \\dfrac{k}{M}'], box: 2, at: [0, 1, 2],
          note: '$M$: whatever stands in $\\tfrac12M\\dot s^2$. A mass for a length, a moment of inertia for an angle.',
          n: "Here it is in symbols. The energy is a constant, plus half the second derivative times s squared. So the second derivative plays the part of k. And omega squared is k over the inertia, as ever." },
        { k: 'eq', h: 'The hovering magnet', lines: ['\\text{rest:}\\quad \\dfrac{C}{h^n} = mg', '\\text{steepness of the push:}\\quad \\dfrac{nC}{h^{n+1}} = \\dfrac{n\\,mg}{h}', '\\omega^2 = \\dfrac{ng}{h}'], box: 2, at: [0, 2, 4],
          note: 'The mass has gone, and so has the strength $C$.',
          n: "Now the magnet. At rest, the push equals the weight. Lower it a little, and the push grows. Differentiate, and the steepness is n times m g over h. That's our k. Divide by m, and omega squared is n g over h. We never needed to know how strong the magnets are." },
        { k: 'calc', h: 'So what is $n$?', q: 'The magnet hovers at $h = 40\\,\\text{mm}$ and makes $10$ bobs in $2.0\\,\\text{s}$. Find $n$.',
          qn: 'The magnet hovers at forty millimetres, and makes ten bobs in two seconds. Find n.',
          fig: [ line(600, 450, 880, 450, 'dim'), line(740, 430, 740, 150, 'dim', undefined, { w: 9 }), ring(740, 424, BLUE, 'blue'), ring(740, '290-30*sin(4.5*t)', ROSE, 'rose'), both(630, 290, 630, 424), text(616, 357, '$h$', 'violet', undefined, { al: 'r' }) ],
          steps: [
            { s: '$\\omega = \\dfrac{2\\pi}{0.20} = 31.4\\,\\text{rad s}^{-1}$', why: 'one bob takes $0.20\\,\\text{s}$', n: 'One bob takes a fifth of a second. So omega is thirty one point four.' },
            { s: '$n = \\dfrac{\\omega^2h}{g} = \\dfrac{987\\times0.040}{9.81}$', why: '$\\omega^2 = ng/h$, turned round', n: 'Turn the result round. n is omega squared times h, over g.' },
            { s: '$n = 4.0$', why: 'double the gap: $\\tfrac1{16}$ of the push', n: "Four. Double the gap, and the push falls to one sixteenth. That's how small magnets behave, and you found it with a pencil." } ] },
        { k: 'tip', warn: true, h: 'Deep is not fast', wrong: 'A deeper valley gives a faster oscillation.',
          p: 'Depth says how hard it is to escape. The curvature at the bottom says how fast it swings.',
          n: "A trap. Deeper valley, faster swing? No. Depth tells you how hard it is to get out. Only the curvature at the bottom sets the frequency.", strikeAt: 2 },
        { k: 'q', q: 'A charged bead hovers at $h$ above a small fixed charge. The fixed charge is increased until the bead hovers at $4h$. The period of small bobs is now',
          qn: 'A charged bead hovers above a small fixed charge. You make the fixed charge bigger, until the bead hovers four times as high. What happens to the period of its bobs?',
          o: ['it halves', 'it stays the same', 'it doubles', 'it is quadrupled'], c: 2, a: 'It doubles: $T\\propto\\sqrt h$',
          fig: [ line(590, 460, 910, 460, 'dim'), ...[[665, 385], [835, 180]].flatMap(([x, y], i) => [{ t: 'charge', x, y: 440, q: 1, r: i ? 22 : 15 }, { t: 'charge', x, y, q: 1, r: 13 }, both(x + 34, y, x + 34, 440), text(x + 48, (y + 440) / 2, i ? '$4h$' : '$h$', 'violet')]) ],
          w: ['$\\omega^2 = 2g/h$, with $n = 2$', 'Four times the height, a quarter of $\\omega^2$', 'The size of the charge only sets $h$'],
          an: 'It doubles. Omega squared is two g over h. Four times the height gives half the omega. A bigger charge pushes harder, but at that height it is also a softer spring.' },
      ] },

      { t: 'Nobody holds the other end', sub: 'Two masses on one spring', s: [
        { k: 'draw', h: 'Where is the wall?',
          n: "A molecule is two atoms on a spring. Here's a light one and a heavy one. Neither is fixed. But no outside force acts, so the centre of mass stays still. Look at that point: it never moves. So each atom behaves as if tied to a wall there, by its own piece of the spring. The light atom does most of the moving. The heavy one barely shrugs.",
          items: [
            ...spring('190-80*sin(2.2*t)+24', '610+16*sin(2.2*t)-46', 300, 0, {}, 16), ball('190-80*sin(2.2*t)', 300, 26, BLUE, 'blue', 0), ball('610+16*sin(2.2*t)', 300, 50, ROSE, 'rose', 1), text(190, 215, '$m_1$', 'blue', 1, { al: 'c' }), text(610, 215, '$m_2$', 'rose', 1, { al: 'c' }),
            line(540, 190, 540, 400, 'violet', 3, { w: 2.4, dash: [7, 7] }), text(540, 424, 'centre of mass: still', 'violet', 3, { al: 'c' }), text(60, 480, '$m_1A_1 = m_2A_2$', 'ink', 6, { px: 24 }), text(900, 480, 'here $m_2 = 5m_1$', 'dim', 7, { al: 'r', px: 18 }) ] },
        { k: 'eq', h: 'One number for both masses', lines: ['\\ddot s = -ks\\left(\\dfrac1{m_1}+\\dfrac1{m_2}\\right)', '\\omega^2 = \\dfrac{k}{\\mu},\\qquad \\mu = \\dfrac{m_1m_2}{m_1+m_2}'], box: 1, at: [1, 2],
          note: '$s$: the stretch. $\\mu$: the reduced mass, smaller than either.',
          n: "Let s be the stretch. Both atoms feel k s, in opposite directions, so their accelerations add up in s. The result is a single oscillator, with the reduced mass: the product over the sum." },
        { k: 'calc', h: 'Weigh a bond with a colour', q: 'Hydrogen chloride absorbs infrared at $3.46\\,\\mu\\text{m}$, the frequency of its vibration. Find $k$ for the bond. Then predict the wavelength for DCl. ($\\text{H} = 1u$, $\\text{D} = 2u$, $\\text{Cl} = 35u$)',
          qn: 'Hydrogen chloride absorbs infrared light of three point four six micrometres. That is the frequency at which it vibrates. Find the spring constant of its bond. Then swap the hydrogen for deuterium, twice as heavy, and predict the new wavelength.',
          fig: [ ...spring('640-26*sin(3*t)+18', '826', 290, undefined, {}, 10), ball('640-26*sin(3*t)', 290, 22, BLUE, 'blue'), ball('860+0.74*sin(3*t)', 290, 46, ROSE, 'rose'), text(640, 232, 'H', 'blue', undefined, { al: 'c' }), text(860, 220, 'Cl', 'rose', undefined, { al: 'c' }), path(Array.from({ length: 90 }, (_, i) => [600 + i * 3.4, 420 + 20 * Math.sin(i / 90 * 6 * PI)]), 'red', undefined, { w: 3 }), text(752, 466, '$3.46\\,\\mu\\text{m}$', 'red', undefined, { al: 'c' }) ],
          steps: [
            { s: '$f = \\dfrac c\\lambda = 8.67\\times10^{13}\\,\\text{Hz}$', why: 'frequency of the light', n: 'First the frequency. c over lambda: eight point six seven times ten to the thirteen hertz.' },
            { s: '$\\mu = \\dfrac{35}{36}u = 1.61\\times10^{-27}\\,\\text{kg}$', why: 'nearly all hydrogen', n: 'The reduced mass is thirty five over thirty six. Almost just the hydrogen.' },
            { s: '$k = \\mu(2\\pi f)^2 = 480\\,\\text{N m}^{-1}$', why: '$\\omega^2 = k/\\mu$', n: 'So k is mu times omega squared. Four hundred and eighty newtons per metre. You could buy a spring like that.' },
            { s: 'DCl: $\\mu = \\dfrac{70}{37}u$, same $k$', why: 'the same electrons make the bond', n: 'Deuterium has the same electrons, so the bond is the same. Only mu changes.' },
            { s: '$\\lambda = 3.46\\sqrt{\\dfrac{70/37}{35/36}} = 4.83\\,\\mu\\text{m}$', why: '$\\lambda\\propto\\sqrt\\mu$', n: 'Wavelength goes as root mu. Four point eight three micrometres. Real gas comes within about one percent of that.' } ] },
        { k: 'q', q: 'A trolley on a spring fixed to a wall has frequency $f$. The same spring now joins two such trolleys on a smooth track. Their frequency is',
          qn: 'A trolley on a spring, fixed to a wall, has frequency f. Now the same spring joins two such trolleys on a smooth track. What is their frequency?',
          o: ['$f\\sqrt2$', '$f$', '$f/\\sqrt2$', '$2f$'], c: 0, a: '$f\\sqrt2$: the reduced mass is $\\tfrac12m$',
          fig: [ line(590, 250, 920, 250, 'dim'), line(600, 170, 600, 250, 'ink', undefined, { w: 7 }), ...spring('604', '770', 215, undefined, {}, 10), art(805, 215, [{ d: beam(70, 46), fill: ROSE, col: 'rose' }]), line(590, 420, 920, 420, 'dim'), art(640, 385, [{ d: beam(70, 46), fill: ROSE, col: 'rose' }]), ...spring('675', '835', 385, undefined, {}, 10), art(870, 385, [{ d: beam(70, 46), fill: ROSE, col: 'rose' }]) ],
          w: ['The middle of the spring stays still', 'Half a spring is twice as stiff', 'Two trolleys are not twice the mass here'],
          an: "Root two times f. By symmetry the middle of the spring stays still. So each trolley has half a spring, and half a spring is twice as stiff. More mass, and yet it's faster." },
      ] },

      { t: 'The broken bangle', sub: 'One angle for a whole body', s: [
        { k: 'draw', h: 'A hoop on a nail',
          n: "Hang a bangle on a nail, and let it swing. Every bit of it moves at its own speed. But one angle tells you where all of it is. So the inertia is I, about the nail, and the spring constant is m g d. Here, d is the radius. And I is two m R squared. The period is that of a simple pendulum, as long as the diameter.",
          items: [
            dot(260, 160, 8, 'ink', 0), art(260, 160, [{ d: hoop, col: 'gold', w: 12 }], 0, { s: 1.35, rot: '13*cos(1.9*t)', dur: .2 }), line(260, 160, 260, 470, 'dim', 2, { w: 1.8, dash: [6, 7] }), both(260, 168, 260, 295, 5), text(246, 236, '$d = R$', 'violet', 5, { al: 'r' }), text(560, 180, '$K = \\tfrac12I\\dot\\theta^2$', 'ink', 3, { px: 24 }), text(560, 240, '$U \\approx \\tfrac12mgd\\,\\theta^2$', 'ink', 3.5, { px: 24 }), text(560, 320, '$\\omega^2 = \\dfrac{mgd}{I} = \\dfrac{mgR}{2mR^2}$', 'ink', 4.5, { px: 24 }), text(560, 415, '$\\omega^2 = \\dfrac{g}{2R}$', 'gold', 6, { px: 30 }) ] },
        { k: 'q', q: 'The bangle snaps. You keep a short piece, one quarter of it, and hang it on the nail at its middle. Compared with the whole bangle, its period is',
          qn: 'The bangle snaps. You keep a short piece, a quarter of it, and hang that on the nail by its middle. How does its period compare with the whole bangle?',
          o: ['shorter', 'longer', 'four times shorter', 'exactly the same'], c: 3, a: 'Exactly the same',
          fig: [ dot(750, 250, 7, 'ink'), art(750, 250, [{ d: arc(PI / 4, 190), col: 'gold', w: 13 }]), text(750, 170, 'nail', 'dim', undefined, { al: 'c', px: 18 }) ],
          w: ['The mass centre is closer to the nail: smaller pull back', '$I$ is smaller too, in the same proportion: $I = 2mRd$', '$\\omega^2 = \\dfrac{mgd}{2mRd} = \\dfrac g{2R}$'],
          an: "Exactly the same. Shifting the axis twice gives I as two m R d, for any arc. Then d cancels. I didn't believe it either, so let's watch." },
        { k: 'draw', h: 'Any piece keeps time',
          n: "The whole hoop, a half, and a small bit, all from one bangle. Let them go together. They stay together. The short piece has a weak pull back, but it has little inertia to match. Only the curve matters, so the swing remembers a circle that's no longer there.",
          items: [
            ...[[190, hoop, 1.2], [480, arc(PI / 2, 120), 1], [760, arc(PI / 6, 120), 1]].flatMap(([x, d, s]) => [dot(x, 190, 7, 'ink', 0), art(x, 190, [{ d, col: 'gold', w: 12 }], 0, { s, rot: '0*t+14', until: 1, dur: .2 }), art(x, 190, [{ d, col: 'gold', w: 12 }], 1, { s, rot: '14*cos(2*t)', dur: .2 })]), ...[480, 760].map(x => art(x, 190, [{ d: ghost, col: 'dim', w: 1.6 }], 1, { rot: '14*cos(2*t)', dur: .2 })), text(480, 492, '$T = 2\\pi\\sqrt{2R/g}$ for all three', 'gold', 2, { al: 'c', px: 24 }) ] },
      ] },

      { t: 'The pendulum that stops itself', sub: 'Two songs at once', s: [
        { k: 'draw', h: 'Start one, and watch',
          n: "Two equal pendulums, and a weak spring between the bobs. I pull only the left one, and let go. Keep an eye on it. Each swing is a little smaller than the one before. The right one has woken up. And now the left one stands still! All of its energy has gone across. And then it comes back. Nobody told them to take turns.",
          items: [
            line(160, 120, 800, 120, 'ink', 0, { w: 6 }), ...pend(320, 120, 300, '0*t-85', 0, { until: 1 }), ...pend(640, 120, 300, '0*t', 0, { until: 1 }), ...spring('235+18', '640-18', 408, 0, { until: 1 }, 14), ...pend(320, 120, 300, `0-${S1}`, 1), ...pend(640, 120, 300, `0-${S2}`, 1), ...spring(`320-${S1}+18`, `640-${S2}-18`, 412, 1, {}, 14) ] },
        { k: 'draw', h: 'Two ways that stay simple',
          n: "That looks hard. So find a start that stays simple. Pull both the same way. The spring never stretches, so it does nothing at all. Omega squared is g over L. Now pull them opposite ways. The middle of the spring stays still, so each bob has half a spring, of twice the stiffness. That one's a bit faster. Any other motion is just these two, added.",
          items: [
            line(60, 120, 420, 120, 'ink', 1, { w: 5 }), ...pend(150, 120, 240, '48*cos(2.4*t)', 2), ...pend(330, 120, 240, '48*cos(2.4*t)', 2), ...spring('150+48*cos(2.4*t)+18', '330+48*cos(2.4*t)-18', 358, 2, {}, 10), text(240, 430, 'together', 'ink', 2, { al: 'c' }), text(240, 485, '$\\omega_1^2 = \\dfrac gL$', 'gold', 4, { al: 'c', px: 23 }),
            line(540, 120, 900, 120, 'ink', 5, { w: 5 }), ...pend(630, 120, 240, '0-36*cos(2.75*t)', 5), ...pend(810, 120, 240, '36*cos(2.75*t)', 5), ...spring('630-36*cos(2.75*t)+18', '810+36*cos(2.75*t)-18', 358, 5, {}, 10), line(720, 300, 720, 392, 'violet', 6, { w: 2.4, dash: [6, 6] }), text(720, 280, 'still', 'violet', 6, { al: 'c', px: 18 }), text(720, 430, 'opposite', 'ink', 5, { al: 'c' }), text(720, 485, '$\\omega_2^2 = \\dfrac gL+\\dfrac{2\\kappa}m$', 'gold', 7, { al: 'c', px: 23 }) ] },
        { k: 'calc', h: 'When does it stop?', q: 'Together, the pendulums take $2.00\\,\\text{s}$ for a swing. Opposite, they take $1.90\\,\\text{s}$. One is released alone. When does it first stand still?',
          qn: 'Together, the pendulums take two point zero zero seconds for a swing. Opposite, they take one point nine zero. Now you let go of one alone. When does it first stand still?',
          fig: [ text(600, 130, 'left bob', 'rose', undefined, { px: 18 }), { t: 'graph', x: 600, y: 150, w: 310, h: 120, xr: [0, 40], yr: [-1.1, 1.1], xt: [[19, '19 s']], fns: [{ f: 'cos(0.0827*x)*cos(3.2243*x)', col: 'rose', w: 2 }] }, text(600, 325, 'right bob', 'blue', undefined, { px: 18 }), { t: 'graph', x: 600, y: 345, w: 310, h: 120, xr: [0, 40], yr: [-1.1, 1.1], fns: [{ f: 'sin(0.0827*x)*sin(3.2243*x)', col: 'blue', w: 2 }] } ],
          steps: [
            { s: 'One bob alone $=$ half of each mode', why: 'they add on the left, cancel on the right', n: 'One bob alone is half of each. At the start they add up on the left, and cancel on the right.' },
            { s: '$f_2-f_1 = \\dfrac1{1.90}-\\dfrac1{2.00} = 0.0263\\,\\text{Hz}$', why: 'the opposite mode gains', n: 'The opposite mode runs faster, by zero point zero two six three cycles every second.' },
            { s: 'Swap when it has gained half a cycle', why: 'now they cancel on the left', n: "When it's half a cycle ahead, everything is reversed. They cancel on the left, and add on the right." },
            { s: '$t = \\dfrac{0.5}{0.0263} = 19\\,\\text{s}$', why: 'back again after $38\\,\\text{s}$', n: 'Half a cycle over that difference: nineteen seconds. After thirty eight, the left one has it all back.' } ] },
        { k: 'q', q: 'The spring between the pendulums is replaced by a much weaker one. One bob is released alone, with no friction. Now',
          qn: 'You put in a much weaker spring, and release one bob alone. There is no friction. What happens now?',
          o: ['only a little energy goes across', 'all of it goes across, but more slowly', 'all of it goes across, and faster', 'nothing goes across'], c: 1, a: 'All of it, but more slowly',
          fig: [ line(590, 150, 910, 150, 'ink', undefined, { w: 6 }), ...pend(660, 150, 220, '0*t-50', undefined), ...pend(840, 150, 220, '0*t', undefined), path(Array.from({ length: 49 }, (_, i) => [630 + i * 3.96, 367 + 7 * Math.sin(i * PI / 4)]), 'green', undefined, { w: 1.6 }), text(740, 412, 'a very weak spring', 'green', undefined, { al: 'c', px: 18 }) ],
          w: ['The two modes are closer in frequency: it takes longer to gain half a cycle', 'Each push is tiny, but always in time', 'In practice, friction may get there first'],
          an: 'All of it, only slower. The pushes are tiny, but each one comes at the right moment, and they add up. Like somebody who asks politely, every two seconds, for an hour.' },
      ] },

      { t: 'What each swing costs', sub: 'Damping, Q and resonance', s: [
        { k: 'draw', h: 'The same share, every time',
          n: "Real swings die away. Watch the height of each one. Usually the loss in every cycle is the same share of what's left. So the energy falls like a radioactive sample. To say how good an oscillator is, count: two pi times the energy, over the energy lost in one cycle. That's Q. Ten for something in treacle, a few hundred for a pendulum, thousands for a tuning fork.",
          items: [
            line(120, 120, 340, 120, 'ink', 0, { w: 6 }), ...pend(230, 120, 290, `${DEC}*0.8`, 0), { t: 'graph', x: 500, y: 150, w: 390, h: 210, xr: [0, 24], yr: [-1.1, 1.1], fns: [{ f: 'exp(-0.09*x)*cos(2.2*x)', col: 'gold', w: 2.4 }, { f: 'exp(-0.09*x)', col: 'rose', dash: [7, 6], w: 2 }], at: 1 }, text(516, 134, 'swing', 'dim', 1, { px: 18 }), text(890, 280, 'time', 'dim', 1, { px: 18, al: 'r' }), text(695, 440, '$Q = 2\\pi\\,\\dfrac{\\text{energy stored}}{\\text{energy lost in a cycle}}$', 'gold', 4, { al: 'c', px: 24 }) ] },
        { k: 'q', q: 'The amplitude of a pendulum halves in $50$ swings. In each swing it loses about what share of its energy?',
          qn: 'The amplitude of a pendulum halves in fifty swings. About what share of its energy does it lose in each swing?',
          o: ['$1.0\\%$', '$1.4\\%$', '$2.8\\%$', '$5.5\\%$'], c: 2, a: '$2.8\\%$, so $Q = 227$',
          fig: [ line(650, 130, 850, 130, 'ink', undefined, { w: 6 }), line(750, 130, 640, 390, 'ink', undefined, { w: 2.6 }), ball(640, 390, 20, ROSE, 'rose'), line(750, 130, 696, 408, 'dim', undefined, { w: 2, dash: [6, 6] }), ball(696, 408, 20, STONE, 'dim'), line(750, 130, 750, 420, 'dim', undefined, { w: 1.6, dash: [4, 7] }), text(620, 436, 'start', 'rose', undefined, { al: 'c', px: 18 }), text(706, 452, 'after 50', 'dim', undefined, { al: 'c', px: 18 }) ],
          w: ['Half the amplitude: a quarter of the energy', '$\\dfrac{\\ln4}{50} = 0.0277$, and $Q = \\dfrac{2\\pi}{0.0277} = 227$', '$1.4\\%$ is the loss of amplitude, $\\ln2/50$'],
          an: 'Two point eight percent. Half the amplitude is a quarter of the energy, and log four over fifty is that share. Two pi over it gives Q, two hundred and twenty seven. One point four is the share of the amplitude.' },
        { k: 'draw', h: 'Three ways to shake a pendulum',
          n: "Now drive it. Three equal pendulums, and your hand shakes each support. Shake slowly, and the bob just follows. Shake fast, and it goes the other way, and hardly moves. Shake at its own frequency, and every push is in time. The swing grows, until it loses in each cycle as much as you put in. It ends up Q times as large as a steady push would make it. So a high Q is a tall peak, and a narrow one.",
          items: [
            ...[[170, '16*sin(0.9*t)', '(23*sin(0.9*t))', 'slow', 2], [480, '16*sin(2.1*t)', '(0-(110*(1-exp(-0.15*t)))*cos(2.1*t))', 'just right', 4], [790, '16*sin(6*t)', '(0-3*sin(6*t))', 'fast', 3]].flatMap(([x, h, d, w, at]) => [arrow(x - 42, 128, x + 42, 128, 'gold', 1, { w: 2 }), arrow(x + 42, 128, x - 42, 128, 'gold', 1, { w: 2 }), line(`${x}+${h}-26`, 150, `${x}+${h}+26`, 150, 'gold', at, { w: 9, dur: .2 }), line(`${x}+${h}`, 150, `${x}+${d}`, `410-(${d})^2/520`, 'ink', at, { w: 2.6, dur: .2 }), ball(`${x}+${d}`, `410-(${d})^2/520`, 20, ROSE, 'rose', at), text(x, 474, w, x === 480 ? 'gold' : 'ink', at, { al: 'c', px: 23 })]) ] },
      ] },

      { t: 'Why timber floats crooked', sub: 'The spring made of water', s: [
        { k: 'draw', h: 'Two beams in a pond',
          n: "Here's a wide plank, and here's a square beam of the same wood. Push the plank down on one side, and it rocks back. Put the square one in level, and it rolls over, and stays like that. Tilting dips a wedge on one side, and lifts one on the other. That's the spring, and it grows with the width squared, against the height. But the weight sits high, and tips it. For the square beam, the weight wins.",
          items: [
            { t: 'rect', x: 40, y: 320, w: 880, h: 170, col: 'rgba(140,200,255,.10)', fill: 'rgba(140,200,255,.10)', at: 0 }, line(40, 320, 920, 320, 'blue', 0, { w: 3 }), art(260, 320, [{ d: beam(300, 80), fill: 'rgba(232,189,98,.35)', col: 'gold' }], 0, { rot: '0*t', until: 1, dur: .2 }), art(700, 320, [{ d: beam(150, 150), fill: 'rgba(232,189,98,.35)', col: 'gold' }], 0, { rot: '0*t', until: 2, dur: .2 }),
            art(260, 320, [{ d: beam(300, 80), fill: 'rgba(232,189,98,.35)', col: 'gold' }], 1, { rot: '12*exp(-0.06*t)*cos(2*t)', dur: .2 }), art(700, 320, [{ d: beam(150, 150), fill: 'rgba(232,189,98,.35)', col: 'gold' }], 2, { rot: '45/(1+20*exp(-1.6*t))', dur: .2 }),
            text(260, 190, 'wide: comes back', 'green', 1, { al: 'c' }), text(700, 190, 'square: rolls to a corner', 'rose', 2, { al: 'c' }), text(480, 446, 'level if $\\dfrac{b^2}{12sh} > \\dfrac{h(1-s)}2$', 'ink', 4, { al: 'c', px: 24 }) ] },
        { k: 'tip', oly: true, h: 'The square beam, in one line',
          p: 'Width $b$, height $h$, relative density $s$. For $b = h$ the condition is $6s(1-s) < 1$. It fails from $s = 0.21$ to $0.79$: most kinds of wood. For a ship: wide and low wins.',
          n: "Put b equal to h, and it's six s, times one minus s, less than one. With s at a half, that's one point five. It fails. Only very light or very heavy wood floats square. The derivation is in the notes, and it's two triangles." },
      ] },

      { t: 'Round 2 practice', sub: 'Two argon atoms', s: [
        { k: 'tip', h: 'Round 2: one sentence, then algebra',
          p: 'Write: "For a small displacement $s$, the energy is a constant plus $\\tfrac12ks^2$." Read off $k$, read off $M$, then check the units of $\\omega^2$: $\\text{s}^{-2}$.',
          n: "For Round Two, start with one sentence: for a small displacement, the energy is a constant plus a half k s squared. Then the marker knows where you're going, even if your algebra takes a detour." },
        { k: 'xq', ctx: 'Two argon atoms, each of mass $40u$, have energy $U = D\\left[\\left(\\dfrac ar\\right)^{12}-2\\left(\\dfrac ar\\right)^6\\right]$. $D = 1.65\\times10^{-21}\\,\\text{J}$, $a = 0.382\\,\\text{nm}$.',
          ctxn: 'In the style of Round Two. Two argon atoms have an energy D times, a over r to the twelve, minus twice a over r to the six. D is one point six five times ten to the minus twenty one joules, and a is zero point three eight two nanometres. Each atom has a mass of forty u.',
          fig: [ { t: 'graph', x: 650, y: 262, w: 250, h: 190, xr: [.9, 2.1], yr: [-1.15, 1], xt: [[1, 'a'], [2, '2a']], fns: [{ f: 'x^-12-2*x^-6', col: 'blue', a: .935 }], pts: [{ x: 1, y: -1, col: 'gold' }] }, text(664, 246, '$U$', 'dim'), text(906, 330, '$r$', 'dim', undefined, { al: 'c' }), text(716, 462, '$-D$', 'gold', undefined, { al: 'c' }) ],
          parts: [
            { q: 'Show that they rest at $r = a$. Find $U$ there.', qn: 'Show that they rest at r equals a, and give the energy there.', m: 2,
              a: ['M1 $\\dfrac{dU}{dr} = \\dfrac{12D}r\\left[\\left(\\dfrac ar\\right)^6-\\left(\\dfrac ar\\right)^{12}\\right]$', 'A1 Zero at $r = a$, where $U = -D$'],
              an: 'Differentiate once, for the method. It vanishes when the two powers are equal, so at r equals a. There, the energy is minus D.' },
            { q: 'Find $k$ for small vibrations.', qn: 'Find the spring constant for small vibrations.', m: 3,
              a: ['M1 Differentiates again, or expands to $s^2$', 'A1 $k = \\dfrac{(156-84)D}{a^2} = \\dfrac{72D}{a^2}$', 'A1 $k = 0.81\\,\\text{N m}^{-1}$'],
              an: 'Differentiate again, and put r equal to a. A hundred and fifty six minus eighty four is seventy two. So k is seventy two D over a squared, zero point eight one newtons per metre. Six hundred times softer than hydrogen chloride.' },
            { q: 'Find the frequency.', m: 3,
              a: ['B1 $\\mu = 20u = 3.32\\times10^{-26}\\,\\text{kg}$', 'M1 $\\omega = \\sqrt{k/\\mu} = 4.95\\times10^{12}\\,\\text{rad s}^{-1}$', 'A1 $f = 7.9\\times10^{11}\\,\\text{Hz}$'],
              an: 'One mark for the reduced mass, twenty u, and not forty. Root k over mu is four point nine five times ten to the twelve. Divide by two pi, and f is seven point nine times ten to the eleven hertz.' },
            { q: 'At $300\\,\\text{K}$, why is argon a gas?', qn: 'At three hundred kelvin, why is argon a gas?', m: 1,
              a: ['B1 $k_BT = 4.1\\times10^{-21}\\,\\text{J} > D$: the valley is too shallow'],
              an: 'Because Boltzmann\'s constant times T is more than twice D. The valley is too shallow to hold them. There, depth does matter.' } ] },
        { k: 'sum', p: ['Near rest, energy is $U_0+\\tfrac12ks^2$ with $k = U^{\\prime\\prime}$', '$\\omega^2 = k/M$, for lengths, angles and molecules', 'Two free masses: use $\\mu = m_1m_2/(m_1+m_2)$', 'Linked pendulums: find the two simple modes, then add', '$Q = 2\\pi E/\\Delta E$: long ring, narrow peak', 'Floating: the width squared is the spring'],
          n: "Let's put it all together. Find where it rests. Look closely, and the valley is a parabola. Its curvature is your spring, and whatever moves is your inertia. For two bodies, look for what stays still. And next time something hovers, wobbles or hums, time it. It's telling you its law of force." },
      ] },
    ],
  });
})();
