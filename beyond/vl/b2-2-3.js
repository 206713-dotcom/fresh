// BPhO Round 2, 2.3: ropes, arches and virtual work. Long video lesson (format: beyond/FORMAT.md section 7). Everything here is our own.
// Colours: structures blue, ropes and pulls gold, weights and loads rose, friction green, contact points red, lengths and angles violet.
(function () {
  const L = n => `(t-${n}*floor(t/${n}))`, mn = (a, b) => `(((${a})+(${b})-abs((${a})-(${b})))/2)`, mx = (a, b) => `(((${a})+(${b})+abs((${a})-(${b})))/2)`;
  const text = (x, y, s, col, at, o) => Object.assign({ t: 'text', x, y, s, col, at }, o), line = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, at }, o), arrow = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, at }, o);
  const both = (x1, y1, x2, y2, at, o) => Object.assign({ t: 'brace', x1, y1, x2, y2, col: 'violet', at }, o), art = (x, y, paths, at, o) => Object.assign({ t: 'art', x, y, paths, at }, o), dot = (x, y, r, col, at, o) => Object.assign({ t: 'circle', x, y, r, col, fill: col, at }, o), path = (pts, col, at, o) => Object.assign({ t: 'path', pts, col, at }, o);
  const O = r => `M${-r} 0A${r} ${r} 0 1 0 ${r} 0A${r} ${r} 0 1 0 ${-r} 0Z`, BLUE = 'rgba(140,200,255,.22)', ROSE = 'rgba(246,165,138,.35)', STONE = 'rgba(240,244,232,.14)';
  const box = (w, h, fill, col) => [{ d: `M${-w / 2} ${-h / 2}H${w / 2}V${h / 2}H${-w / 2}Z`, fill, col }], load = (x, y, s, at, o) => [art(x, y, [{ d: 'M0 -46V-22', col: 'ink' }, { d: 'M-20 -22H20L27 24H-27Z', fill: ROSE, col: 'rose' }], at, o)].concat(s ? [text(x, y + 2, s, 'rose', at, { al: 'c', px: 18 })] : []);
  // a catenary with c = 8/3: 10 long, sagging 3; V turns from 1 (hanging) to -1 (standing)
  const N = 14, CAT = Array.from({ length: N + 1 }, (_, i) => { const x = 3.697 * (-1 + 2 * i / N); return [300 + 55 * x, 3 - 8 / 3 * (Math.cosh(x * 3 / 8) - 1)]; });
  const flip = (V, at, o) => CAT.slice(1).map((p, i) => { const q = CAT[i], y = d => `${305}+(${V})*(${(55 * d - 125).toFixed(1)})`; return line(q[0], y(q[1]), p[0], y(p[1]), 'blue', at, Object.assign({ w: 7, dur: .2 }, o)); });
  // the scissor lift: arms 230 long, two crosses
  const TH = '(0.45-0.2*cos(0.9*t))', lift = (th, at, o) => { const X = `150+230*cos(${th})`, H = k => `462-${230 * k}*sin(${th})`; return [0, 1].flatMap(k => [line(150, H(k), X, H(k + 1), 'blue', at, Object.assign({ w: 6, dur: .2 }, o)), line(X, H(k), 150, H(k + 1), 'blue', at, Object.assign({ w: 6, dur: .2 }, o))]).concat([art(255, `452-460*sin(${th})`, box(250, 18, BLUE, 'blue'), at, Object.assign({ dur: .2 }, o)), art(255, `418-460*sin(${th})`, box(70, 50, ROSE, 'rose'), at, Object.assign({ dur: .2 }, o)), arrow(`${X}+90`, 462, `${X}+14`, 462, 'gold', at, Object.assign({ w: 6, dur: .2 }, o))]); };
  // the loop of chain on a cone
  const Z = '(190+35*sin(0.9*t))';
  // half a chain: c = 3, s = 4, y = 2, ninety pixels to a unit
  const half = Array.from({ length: 31 }, (_, i) => { const x = 3.2958 * i / 30; return [150 + 90 * x, 430 - 270 * (Math.cosh(x / 3) - 1)]; });
  const sag = (x0, w, y0, d, f) => Array.from({ length: 41 }, (_, i) => { const u = -1 + i / 20; return [x0 + w * u, y0 + d * (1 - f(u))]; }), par = u => u * u, catn = u => (Math.cosh(1.6 * u) - 1) / (Math.cosh(1.6) - 1);
  // a round bar (radius 50) between jaws hinged at (90, 310)
  const jaw = (b, at, o, fly) => { const c = `(90+50/sin(${b})${fly || ''})`, q = Object.assign({ dur: .2 }, o); return [line(90, 310, `90+390*cos(${b})`, `310-390*sin(${b})`, 'blue', at, Object.assign({}, q, { w: 7 })), line(90, 310, `90+390*cos(${b})`, `310+390*sin(${b})`, 'blue', at, Object.assign({}, q, { w: 7 })), art(c, 310, [{ d: O(50), fill: STONE, col: 'ink' }], at, q)].concat(fly ? [] : [line(c, 310, `${c}-50*sin(${b})`, `310-50*cos(${b})`, 'dim', at, Object.assign({}, q, { w: 2.4, dash: [5, 5] })), line(c, 310, `${c}-50*sin(${b})`, `310+50*cos(${b})`, 'dim', at, Object.assign({}, q, { w: 2.4, dash: [5, 5] })), line(`${c}-50*sin(${b})`, `310-50*cos(${b})`, `${c}-50*sin(${b})`, `310+50*cos(${b})`, 'gold', at, Object.assign({}, q, { w: 4 })), dot(`${c}-50*sin(${b})`, `310-50*cos(${b})`, 7, 'red', at, q), dot(`${c}-50*sin(${b})`, `310+50*cos(${b})`, 7, 'red', at, q)]); };
  // the bracket on a post; it slides while the load is near
  const SL = `(28*${mn(L(5), 4)})`, bracket = (x, dy, at, o) => [art(200, `230+${dy}`, [{ d: 'M-32 -60H32V-42H-32ZM-32 42H32V60H-32Z', fill: BLUE, col: 'blue' }, { d: 'M32 -10H330V8H32Z', fill: BLUE, col: 'blue' }, { d: 'M-26 -42V42M26 -42V42', col: 'blue' }], at, Object.assign({ dur: .2 }, o)), art(x, `284+${dy}`, [{ d: 'M0 -46V-22', col: 'ink' }, { d: 'M-20 -22H20L27 24H-27Z', fill: ROSE, col: 'rose' }], at, Object.assign({ dur: .2 }, o))];
  // three cylinders, radius 75
  const cyl = (at, o) => [art(200, 405, [{ d: O(75), fill: BLUE, col: 'blue' }], at, o), art(350, 405, [{ d: O(75), fill: BLUE, col: 'blue' }], at, o), art(275, 275.1, [{ d: O(75), fill: 'rgba(232,189,98,.2)', col: 'gold' }], at, o)];
  // the mast: hinge (300, 470), length 250, spring from a wall at x = 50; the energy curves on the right
  const mast = (q, col, at, o) => { const e = Object.assign({ dur: .2 }, o), X = `(300+250*sin(${q}))`, Y = `(470-250*cos(${q}))`, k = 9; return [line(300, 470, X, Y, 'blue', at, Object.assign({}, e, { w: 8 })), ...Array.from({ length: k }, (_, i) => { const p = j => `56+(${X}-76)*${(j / k).toFixed(3)}`, h = j => j === 0 || j === k ? 0 : j % 2 ? 11 : -11; return line(p(i), `${Y}+${h(i) + 11}-11`, p(i + 1), `${Y}+${h(i + 1) + 11}-11`, 'green', at, Object.assign({}, e, { w: 3 })); }), art(X, Y, [{ d: O(20), fill: ROSE, col: 'rose' }], at, e)]; };
  const UX = a => `(740+150*(${a})/1.1)`, UY = (a, b) => `(330-260*(cos(${a})+${b / 2}*sin(${a})^2-1))`, UC = b => Array.from({ length: 45 }, (_, i) => { const a = -1.1 + i * .05; return [740 + 150 * a / 1.1, 330 - 260 * (Math.cos(a) + b / 2 * Math.sin(a) ** 2 - 1)]; });
  const SW = '(0.3*cos(1.5*t))', FALL = mn(`0.03*exp(1.1*${L(5)})`, 1.05);

  BVL.add('b2-2-3', {
    title: 'Ropes, arches and virtual work',
    intro: 'Freeze a hanging chain, turn it over, and it stands. Statics at this level is about seeing why: nudge a structure and ask who does the work, draw the line a push must follow, and check whether you are in a valley or on a hilltop.',
    chapters: [
      { t: 'The chain that stands up', sub: 'Arches for free', s: [
        { k: 'draw', h: 'Hang it, freeze it, flip it',
          n: "Hang a chain from two nails. Every link is pulled by its neighbours, along the chain. Now freeze it, and turn it over. The weights still point down. But every pull has become a push. So it stands! No glue, no mortar. Stone hates being pulled, but you can squeeze it all day. So cut your stones to this curve.",
          items: [
            ...flip('1+0*t', 0, { until: 2 }), dot(96.7, 180, 7, 'ink', 0, { until: 2 }), dot(503.3, 180, 7, 'ink', 0, { until: 2 }), arrow(160, 275, 112, 208, 'gold', 1, { w: 5, until: 2 }), arrow(178, 292, 240, 332, 'gold', 1, { w: 5, until: 2 }),
            line(50, 432, 560, 432, 'dim', 2), ...flip(`cos(${mn('0.9*t', Math.PI)})`, 2, { until: 7 }), ...flip('0*t-1', 7, { w: 26, col: 'dim' }).map(i => Object.assign(i, { col: '#8d978c' })), path(CAT.map(p => [p[0], 430 - 55 * p[1]]), 'gold', 7, { w: 3, dash: [8, 6] }), arrow(128, 410, 166, 344, 'rose', 4, { w: 5, until: 7 }), arrow(262, 276, 200, 310, 'rose', 4, { w: 5, until: 7 }),
            text(620, 190, 'every link is pulled', 'gold', 1), text(620, 250, 'every link is pushed', 'rose', 4), text(620, 330, 'the same curve', 'ink', 5), text(620, 390, 'stone: only squeezed', 'ink', 7) ] },
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Find a force by nudging, without drawing the joints', 'Weigh the pull in a chain with a tape measure', 'Say whether a clamp will jam, whatever the load', 'Solve the pile of three cylinders with one line', 'Decide between stable and unstable from the energy'],
          n: "Nothing will move in this lesson, except in your head. You'll nudge things, flip things, and get forces out of a tape measure." },
      ] },

      { t: 'Nudge it', sub: 'Virtual work', s: [
        { k: 'draw', h: 'A lift full of pins',
          n: "Here's a scissor lift. Push the foot in, and the load goes up. How hard must you push? You could write down the forces on every arm and every pin. Please don't. Nudge it. The foot goes in by a little. The load goes up by a little. In equilibrium, the work of all the forces adds up to zero. The pins and arms cancel in pairs. So your force times this bit equals the weight times that bit.",
          items: [
            line(60, 474, 540, 474, 'dim', 0), ...lift('0.3+0*t', 0, { until: 1 }), ...lift(TH, 1), dot(150, 462, 8, 'red', 0),
            text(600, 170, 'foot goes in: $dx$', 'gold', 6), text(600, 220, 'load goes up: $dh$', 'rose', 7), text(600, 300, '$F\\,dx = W\\,dh$', 'ink', 10, { px: 30 }), text(600, 360, 'pins and arms: no total work', 'dim', 9, { px: 18 }) ] },
        { k: 'eq', h: 'One angle fixes everything', lines: ['h = n\\ell\\sin\\theta,\\qquad x = \\ell\\cos\\theta', 'dh = n\\ell\\cos\\theta\\,d\\theta,\\qquad dx = -\\ell\\sin\\theta\\,d\\theta', 'F\\,\\ell\\sin\\theta\\,d\\theta = W\\,n\\ell\\cos\\theta\\,d\\theta', 'F = \\dfrac{nW}{\\tan\\theta}'], box: 3, at: [0, 1, 2, 3],
          note: '$n$ crosses, arms of length $\\ell$ at $\\theta$ to the floor.',
          n: "Write the height and the base with one angle. Differentiate: that's the nudge. Make the two amounts of work equal. The arms cancel, and F is n W over tan theta. Flat on the floor, tan theta is nothing, and the force is huge. These lifts groan at the start." },
        { k: 'calc', h: 'Lifting a pallet', q: 'A light scissor lift with two crosses carries $5000\\,\\text{N}$. Find the force at the foot when the arms are at $25^\\circ$, and at $50^\\circ$.',
          qn: 'A light scissor lift with two crosses carries five thousand newtons. Find the force at the foot, with the arms at twenty five degrees, and then at fifty.',
          fig: [ line(570, 450, 930, 450, 'dim'), ...[0, 1].flatMap(k => [line(620, 440 - 84 * k, 800, 356 - 84 * k, 'blue', undefined, { w: 6 }), line(800, 440 - 84 * k, 620, 356 - 84 * k, 'blue', undefined, { w: 6 })]), art(710, 262, box(210, 16, BLUE, 'blue')), art(710, 229, box(70, 48, ROSE, 'rose')), text(710, 230, '$W$', 'rose', undefined, { al: 'c' }), arrow(895, 440, 814, 440, 'gold', undefined, { w: 6 }), text(890, 412, '$F$', 'gold', undefined, { al: 'c' }), { t: 'angle', x: 620, y: 440, r: 60, a0: 0, a1: .437, col: 'violet' }, text(692, 420, '$\\theta$', 'violet') ],
          steps: [
            { s: '$dh = 2\\ell\\cos\\theta\\,d\\theta,\\;\\; dx = \\ell\\sin\\theta\\,d\\theta$', why: 'two crosses, so twice the rise of one', n: 'The load goes up by two l cos theta, the foot goes in by l sin theta, each times d theta.' },
            { s: '$F = \\dfrac{2W}{\\tan\\theta}$', why: 'total work is zero', n: 'So F is two W over tan theta.' },
            { s: 'At $25^\\circ$: $F = \\dfrac{10\\,000}{0.466} = 21\\,\\text{kN}$', why: 'four times the load', n: 'At twenty five degrees that is twenty one kilonewtons. Four times the load!' },
            { s: 'At $50^\\circ$: $F = \\dfrac{10\\,000}{1.19} = 8.4\\,\\text{kN}$', why: 'it gets easier as it rises', n: 'At fifty degrees, eight point four. It gets easier on the way up.' } ] },
        { k: 'q', q: 'A machine you cannot see into lifts a $200\\,\\text{N}$ box by $10\\,\\text{mm}$ when you push its handle in by $4\\,\\text{mm}$. Without friction, you must push with',
          qn: 'Here is a machine you cannot see into. Push the handle in by four millimetres, and a two hundred newton box goes up by ten. There is no friction. How hard do you have to push?',
          o: ['$80\\,\\text{N}$', '$200\\,\\text{N}$', '$500\\,\\text{N}$', '$700\\,\\text{N}$'], c: 2, a: '$F = 200\\times\\dfrac{10}{4} = 500\\,\\text{N}$',
          fig: [ art(740, 360, [{ d: 'M-90 -70H90V80H-90Z', fill: STONE, col: 'ink' }]), text(740, 366, '?', 'ink', undefined, { al: 'c', px: 50 }), line(740, 290, 740, 236, 'blue', undefined, { w: 9 }), art(740, 208, box(76, 52, ROSE, 'rose')), arrow(815, 232, 815, 186, 'rose', undefined, { w: 4 }), text(832, 208, '10', 'rose'), arrow(915, 400, 838, 400, 'gold', undefined, { w: 6 }), text(880, 372, '4', 'gold', undefined, { al: 'c' }) ],
          w: ['$F\\times4 = 200\\times10$', 'What is inside does not matter', '$80\\,\\text{N}$ has the ratio upside down'],
          an: "Five hundred newtons. Four times the force equals ten times two hundred. Gears or a very small elephant in there, it makes no difference." },
      ] },

      { t: 'Forces you cannot draw', sub: 'A loop on a cone', s: [
        { k: 'draw', h: 'How tight is the chain?',
          n: "A loop of chain sits round a smooth cone. What's its tension? Try drawing that force. It goes round in a circle! So nudge it. Let the loop slip down by d z. It gets wider, by d z times tan alpha. So its length grows by two pi times that. The weight gives W d z, and the tension takes T times the extra length. And a sharper cone gives more tension.",
          items: [
            art(300, 130, [{ d: 'M0 0L196 340A196 26 0 0 1 -196 340Z', fill: STONE, col: 'ink' }], 0), art(300, `130+${Z}`, [{ d: 'M-100 0A100 17 0 1 0 100 0A100 17 0 1 0 -100 0Z', col: 'gold', w: 8 }], 0, { s: `${Z}*0.5774/100`, dur: .2 }), line(300, 130, 300, 300, 'dim', 6, { dash: [6, 6], w: 2 }), { t: 'angle', x: 300, y: 130, r: 74, a0: -Math.PI / 2, a1: -Math.PI / 3, col: 'violet', at: 6 }, text(316, 226, '$\\alpha$', 'violet', 6), arrow(70, `100+${Z}`, 70, `160+${Z}`, 'rose', 5, { w: 5, dur: .2 }),
            text(570, 170, 'down by $dz$', 'rose', 5), text(570, 220, 'longer by $2\\pi\\tan\\alpha\\,dz$', 'gold', 7), text(570, 290, '$W\\,dz = T\\cdot2\\pi\\tan\\alpha\\,dz$', 'ink', 8), text(570, 370, '$T = \\dfrac{W}{2\\pi\\tan\\alpha}$', 'gold', 8.6, { px: 28 }) ] },
        { k: 'eq', h: 'The same nudge, a spinning hoop', lines: ['\\dfrac{mv^2}{r}\\,dr = T\\cdot2\\pi\\,dr', 'T = \\dfrac{m}{2\\pi r}\\,v^2 = \\lambda v^2'], box: 1, at: [2, 3],
          note: '$\\lambda$: mass per metre. In the frame that turns with the hoop, each piece is pushed outwards.',
          n: "One more, for later. A hoop spins. Ride on it, and every piece is pushed outwards; let the radius grow a little, and balance the work. T is lambda v squared, and the radius has gone. So a bend in a moving rope costs the same tension, sharp or wide." },
      ] },

      { t: 'Chain or bridge?', sub: 'Shapes that hang', s: [
        { k: 'draw', h: 'Cut it at the lowest point',
          n: "Cut a hanging cable at its lowest point, and hold on to one half. At the bottom it pulls level, with H. At the hook it pulls along itself, with T. And then there's the weight of everything between. Three forces, so they make a triangle. So the slope is the weight below, divided by H. The whole shape depends on how the weight is spread.",
          items: [
            path(half, 'blue', 0, { w: 6 }), dot(446.6, 250, 7, 'ink', 0), arrow(150, 430, 50, 430, 'gold', 1, { w: 5 }), text(90, 402, '$H$', 'gold', 1, { al: 'c' }), arrow(446.6, 250, 506.6, 170, 'gold', 2, { w: 5 }), text(478, 168, '$T$', 'gold', 2, { al: 'r' }), arrow(320, 384, 320, 470, 'rose', 3, { w: 5 }), text(338, 462, 'weight', 'rose', 3),
            arrow(620, 420, 755, 420, 'gold', 4, { w: 4 }), arrow(755, 420, 755, 240, 'rose', 4, { w: 4 }), arrow(620, 420, 755, 240, 'gold', 4, { w: 4 }), text(688, 446, '$H$', 'gold', 4, { al: 'c' }), text(772, 330, 'weight', 'rose', 4), text(672, 315, '$T$', 'gold', 4, { al: 'r' }), text(700, 170, '$\\dfrac{dy}{dx} = \\dfrac{\\text{weight below}}{H}$', 'ink', 5, { al: 'c', px: 22 }) ] },
        { k: 'draw', h: 'Two ways to spread the weight',
          n: "On a bridge, the road does the weighing. Every metre along the road weighs the same. So the slope grows in step with x, and that's a parabola. A chain weighs the same for every metre along itself. Near the hooks it's steep, so there's more chain over each metre of ground. It hangs a little fuller. That's a catenary. Pull it tight, and nobody can tell them apart.",
          items: [
            line(70, 140, 70, 400, 'ink', 0, { w: 9 }), line(430, 140, 430, 400, 'ink', 0, { w: 9 }), line(40, 360, 460, 360, 'rose', 0, { w: 12 }), path(sag(250, 180, 145, 180, par), 'blue', 0, { w: 5 }), ...[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map(k => line(250 + 30 * k, 145 + 180 * (1 - k * k / 36), 250 + 30 * k, 354, 'dim', 1, { w: 2 })), text(250, 426, 'parabola: $y = \\dfrac{qx^2}{2H}$', 'rose', 2, { al: 'c' }), text(250, 492, '$H = \\dfrac{qs^2}{8d}$', 'rose', 2.5, { al: 'c' }),
            dot(530, 145, 7, 'ink', 3), dot(890, 145, 7, 'ink', 3), path(sag(710, 180, 145, 180, par), 'dim', 5, { w: 2.4, dash: [7, 6] }), path(sag(710, 180, 145, 180, catn), 'gold', 3, { w: 6 }), text(710, 368, 'catenary', 'gold', 6, { al: 'c' }), text(710, 424, '$c = \\dfrac{s^2-y^2}{2y}$', 'gold', 6.5, { al: 'c', px: 22 }), text(710, 498, '$s$: half the chain, $y$: its sag', 'dim', 6.5, { al: 'c', px: 18 }) ] },
        { k: 'calc', h: 'Forces from a tape measure', q: 'A chain $8.0\\,\\text{m}$ long, of $0.50\\,\\text{kg}$ per metre, hangs between two level hooks. Its middle is $2.0\\,\\text{m}$ below them. Find the tension at the bottom and at a hook, and the angle there.',
          qn: 'A chain is eight metres long, with half a kilogram in every metre. It hangs between two hooks at the same height, and its middle is two metres below them. Find the tension at the bottom, the tension at a hook, and the angle there.',
          fig: [ path(half.map(p => [590 + (p[0] - 150) * .72, 420 - (430 - p[1]) * .9]), 'blue', undefined, { w: 6 }), dot(803.5, 258, 7, 'ink'), line(590, 258, 803, 258, 'dim', undefined, { w: 2, dash: [6, 6] }), both(590, 264, 590, 416), text(606, 320, '$2.0$', 'violet'), text(806, 404, '$4.0$ along it', 'blue', undefined, { al: 'c' }), arrow(803.5, 258, 851.5, 194, 'gold', undefined, { step: 2, w: 5 }), text(864, 186, '$T$', 'gold', undefined, { step: 2 }), arrow(590, 420, 570, 420, 'gold', undefined, { step: 1, w: 5 }), text(590, 448, '$H$', 'gold', undefined, { step: 1, al: 'c' }) ],
          steps: [
            { s: '$T^2 = H^2+(\\lambda gs)^2,\\quad T = H+\\lambda gy$', why: 'the triangle, and a small shift along the chain', n: 'Two facts. The triangle of forces. And T minus H is lambda g y, because shifting the chain along itself lifts one short piece from the bottom to the hook.' },
            { s: '$c = \\dfrac{H}{\\lambda g} = \\dfrac{s^2-y^2}{2y} = \\dfrac{16-4}{4} = 3.0\\,\\text{m}$', why: '$s = 4.0$, $y = 2.0$: half of the chain', n: 'Put them together, and H over lambda g is a length, c. Sixteen minus four, over four. Three metres.' },
            { s: '$H = (0.50)(9.81)(3.0) = 14.7\\,\\text{N}$', why: 'the weight of three metres of chain', n: 'So at the bottom, the pull is the weight of three metres of this chain. Fourteen point seven newtons.' },
            { s: '$T = (0.50)(9.81)(3.0+2.0) = 24.5\\,\\text{N}$', why: 'the weight of five metres', n: 'At the hook, it is the weight of five metres. Twenty four and a half.' },
            { s: '$\\cos\\theta = \\tfrac35,\\quad \\theta = 53^\\circ$', why: 'three, four, five', n: 'Three, four, five. Cos theta is three fifths, so it leaves the hook at fifty three degrees. All from a tape measure.' } ] },
        { k: 'q', q: 'A new suspension bridge has twice the span of an old one, with the same sag and the same road. The tension at the lowest point is',
          qn: 'A new suspension bridge has twice the span of an old one, with the same sag and the same kind of road. What happens to the tension at the lowest point?',
          o: ['the same', '$\\sqrt2$ times', 'twice', 'four times'], c: 3, a: 'Four times as large',
          fig: [ line(688, 190, 852, 190, 'rose', undefined, { w: 9 }), line(692, 120, 692, 205, 'ink', undefined, { w: 6 }), line(848, 120, 848, 205, 'ink', undefined, { w: 6 }), path(sag(770, 78, 126, 50, par), 'blue', undefined, { w: 4 }), line(610, 400, 930, 400, 'rose', undefined, { w: 9 }), line(614, 330, 614, 415, 'ink', undefined, { w: 6 }), line(926, 330, 926, 415, 'ink', undefined, { w: 6 }), path(sag(770, 156, 336, 50, par), 'blue', undefined, { w: 4 }), text(770, 232, '$s$', 'violet', undefined, { al: 'c' }), text(770, 442, '$2s$', 'violet', undefined, { al: 'c' }) ],
          w: ['$H = \\dfrac{qs^2}{8d}$, and $s$ is squared', 'Half the road is twice as heavy, and twice as far out', 'Twice as large forgets the longer arm'],
          an: 'Four times. Half of the road is now twice as heavy, and it also sits twice as far out. So the moment is four times as big, and the sag is the same.' },
      ] },

      { t: 'Jams', sub: 'When pushing harder does not help', s: [
        { k: 'draw', h: 'Why does the nut shoot out?',
          n: "Put a round nut between two jaws, and squeeze. Only two forces act on it, one from each jaw. So they have to lie on one line, from contact to contact. That line leans away from each normal by beta, half the angle of the jaws. Now friction lets a push lean by lambda, and no more, where tan lambda is mu. Small angle? It's jammed. Open the jaws, and beta grows. Once it passes lambda, out it goes. However hard you squeeze.",
          items: [
            ...jaw('0.22+0*t', 0, { until: 7 }), ...jaw(`0.22+${mn('0.1*t', .23)}`, 7, { until: 8.5 }), ...jaw('0.45+0*t', 8.5, {}, `+100*${mx(`${L(4)}-0.6`, 0)}`),
            text(600, 180, 'gold: the line of both pushes', 'gold', 2, { px: 18 }), text(600, 225, 'dashed: the normals', 'dim', 3, { px: 18 }), text(600, 290, '$\\beta < \\lambda$: jammed', 'green', 6), text(600, 335, '$\\beta > \\lambda$: out it goes', 'rose', 8.5), text(600, 405, '$\\tan\\beta \\le \\mu$', 'ink', 9, { px: 28 }) ] },
        { k: 'q', q: 'Jaws at an angle of $30^\\circ$ grip a light round bar, with $\\mu = 0.25$. The bar',
          qn: 'Jaws at an angle of thirty degrees grip a light round bar. Mu is zero point two five. What happens?',
          o: ['stays, if squeezed hard', 'always shoots out', 'always stays', 'slips only if squeezed hard'], c: 1, a: 'It always shoots out',
          fig: [ line(590, 320, 915, 232.9, 'blue', undefined, { w: 7 }), line(590, 320, 915, 407.1, 'blue', undefined, { w: 7 }), art(802.5, 320, [{ d: O(55), fill: STONE, col: 'ink' }]), { t: 'angle', x: 590, y: 320, r: 80, a0: -.262, a1: .262, col: 'violet' }, text(682, 320, '$30^\\circ$', 'violet'), arrow(788, 180, 788, 256, 'gold', undefined, { w: 5 }), arrow(788, 460, 788, 384, 'gold', undefined, { w: 5 }) ],
          w: ['$\\beta = 15^\\circ$, and $\\tan15^\\circ = 0.27$', '$0.27 > 0.25$: the line leans too far', 'The size of the squeeze is not in the condition'],
          an: 'It shoots out. Beta is fifteen degrees, and its tangent is zero point two seven. That is just more than mu. Squeeze harder, and it only leaves faster.' },
        { k: 'draw', h: 'A bracket that holds itself',
          n: "Here's a loose bracket on a post. Hang a load close to the post, and it slides down. Hang the same load far out, and it holds. The load tips the bracket, so it bites at the top on one side, and at the bottom on the other. N times h balances W times x. Friction at the two bites can hold two mu N. So it holds, if x is more than h over two mu. And what's missing? The weight.",
          items: [
            art(200, 310, [{ d: 'M-20 -200H20V200H-20Z', fill: STONE, col: 'ink' }], 0), ...bracket(262, '0*t', 0, { until: 1 }), ...bracket(262, SL, 1, { until: 2 }), ...bracket(490, '0*t', 2), arrow(178, 180, 108, 180, 'gold', 3, { w: 5 }), text(98, 180, '$N$', 'gold', 3, { al: 'r' }), arrow(222, 282, 292, 282, 'gold', 3, { w: 5 }), text(302, 284, '$N$', 'gold', 3), both(60, 180, 60, 282, 4), text(44, 231, '$h$', 'violet', 4, { al: 'r' }), both(200, 400, 490, 400, 4), text(345, 424, '$x$', 'violet', 4, { al: 'c' }),
            text(600, 180, '$Nh = Wx$', 'gold', 4), text(600, 230, 'holds if $2\\mu N \\ge W$', 'green', 5), text(600, 310, '$x \\ge \\dfrac{h}{2\\mu}$', 'ink', 6, { px: 30 }), text(600, 390, 'no $W$ in it', 'rose', 8) ] },
        { k: 'tip', warn: true, h: 'The load is not the enemy', wrong: 'A heavy enough load will always make it slip.',
          p: 'In a jam, load and friction grow together. Compare an angle or a length with $\\mu$. The load drops out.',
          n: "So here's the trap. Put on enough weight, and it must slip in the end. No! In a jam, the friction grows along with the load.", strikeAt: 2 },
        { k: 'q', q: 'The bracket just holds with its load at $160\\,\\text{mm}$. Rain halves the coefficient of friction. Now the load must hang at least',
          qn: 'The bracket just holds, with its load at a hundred and sixty millimetres. Then it rains, and mu is halved. How far out must the load hang now?',
          o: ['at $320\\,\\text{mm}$', 'at $226\\,\\text{mm}$', 'at $160\\,\\text{mm}$', 'at $80\\,\\text{mm}$'], c: 0, a: '$320\\,\\text{mm}$: twice as far',
          fig: [ art(640, 320, [{ d: 'M-18 -170H18V150H-18Z', fill: STONE, col: 'ink' }]), art(640, 290, [{ d: 'M-30 -60H30V-44H-30ZM-30 44H30V60H-30Z', fill: BLUE, col: 'blue' }, { d: 'M30 -9H270V8H30Z', fill: BLUE, col: 'blue' }, { d: 'M-24 -44V44M24 -44V44', col: 'blue' }]), ...load(790, 344, '', undefined), both(640, 410, 790, 410), text(716, 436, '$160$', 'violet', undefined, { al: 'c' }) ],
          w: ['$x = h/2\\mu$', 'Half the $\\mu$, twice the distance', 'A lighter load would not help'],
          an: 'Twice as far, three hundred and twenty. The distance goes as one over mu. Taking load off would not help.' },
      ] },

      { t: 'Three cylinders', sub: 'One line solves the pile', s: [
        { k: 'draw', h: 'Two below, one on top',
          n: "Two cylinders on a floor, and a third one on top. What stops the lower ones from rolling apart? Look at the left one. Its weight passes through the point where it touches the floor. The push of the floor starts there too. So the third force, from the top cylinder, has to go through that same point. Draw it, from contact to contact. The line of centres is at thirty degrees. This chord is at half of that. Fifteen.",
          items: [
            line(60, 480, 500, 480, 'dim', 0), ...cyl(0), arrow(200, 405, 200, 455, 'rose', 3, { w: 5 }), dot(200, 480, 9, 'red', 3), arrow(200, 530, 200, 490, 'green', 4, { w: 5 }), dot(237.5, 340, 9, 'red', 5), line(200, 480, 237.5, 340, 'gold', 6, { w: 5 }), line(200, 405, 275, 275.1, 'dim', 7, { w: 2.4, dash: [6, 6] }), line(200, 405, 200, 300, 'dim', 7, { w: 2, dash: [3, 6] }), { t: 'angle', x: 200, y: 405, r: 92, a0: Math.PI / 3, a1: Math.PI / 2, col: 'violet', at: 7 }, text(196, 290, '$30^\\circ$', 'violet', 7, { al: 'r' }),
            text(570, 190, 'weight: through red', 'rose', 3), text(570, 235, 'floor: through red', 'green', 4), text(570, 280, 'so the third force too', 'gold', 5), text(570, 360, '$15^\\circ$ to the vertical', 'gold', 8), text(570, 400, '$15^\\circ$ to the normal', 'gold', 9) ] },
        { k: 'calc', h: 'How rough must it be?', q: 'Each cylinder weighs $50\\,\\text{N}$. Find the least $\\mu$ between the cylinders, the friction at the floor, and the least $\\mu$ there.',
          qn: 'Each cylinder weighs fifty newtons. Find the least mu between the cylinders, the friction at the floor, and the least mu there.',
          fig: [ line(570, 430, 930, 430, 'dim'), ...[[690, 365], [820, 365], [755, 252.4]].map(([x, y], i) => art(x, y, [{ d: O(65), fill: i === 2 ? 'rgba(232,189,98,.2)' : BLUE, col: i === 2 ? 'gold' : 'blue' }])), line(690, 430, 722.5, 308.7, 'gold', undefined, { w: 5 }), line(820, 430, 787.5, 308.7, 'gold', undefined, { w: 5 }), dot(690, 430, 7, 'red'), dot(820, 430, 7, 'red'), arrow(755, 252, 755, 306, 'rose', undefined, { w: 5 }), text(755, 228, '$50$', 'rose', undefined, { al: 'c' }), text(660, 352, '$Q$', 'gold', undefined, { al: 'c', step: 1 }) ],
          steps: [
            { s: 'Cylinders: $\\mu \\ge \\tan15^\\circ = 0.27$', why: 'the push leans $15^\\circ$ from the normal', n: 'The push leans fifteen degrees from the normal. So mu must be at least tan fifteen. Zero point two seven.' },
            { s: '$2Q\\cos15^\\circ = 50$, so $Q = 25.9\\,\\text{N}$', why: 'the two pushes hold up the top cylinder', n: 'Now the top cylinder. The two pushes hold up its weight. So each is twenty five point nine newtons.' },
            { s: '$f = Q\\sin15^\\circ = 6.7\\,\\text{N}$', why: 'level balance of a lower cylinder', n: 'The level part of that is six point seven. The floor has to hold it back.' },
            { s: '$N = 75\\,\\text{N}$, $\\;\\mu \\ge \\dfrac{6.7}{75} = 0.089$', why: 'the floor carries all three', n: 'The floor carries all three, on two contacts. Seventy five each. So it needs only zero point zero nine.' } ] },
      ] },

      { t: 'Valley or hilltop?', sub: 'Stability from energy', s: [
        { k: 'draw', h: 'A mast on a spring',
          n: "A mast is hinged at its foot, with a weight on top. A level spring holds it. Lean it, and two things happen. The weight comes down, so that energy falls. The spring stretches, so that energy rises. Which wins? With a stiff spring, upright is the bottom of a valley. Push it, and it comes back. With a weak one, upright is the top of a hill. It balances, perfectly, for about as long as a pencil on its tip.",
          items: [
            line(50, 140, 50, 490, 'dim', 0, { w: 6 }), line(200, 482, 400, 482, 'dim', 0), dot(300, 470, 8, 'red', 0), ...mast('0*t', 'blue', 0, { until: 2 }), ...mast(SW, 'blue', 2, { until: 8 }), ...mast(FALL, 'blue', 8),
            arrow(560, 470, 920, 470, 'axis', 5, { w: 2 }), arrow(570, 490, 570, 150, 'axis', 5, { w: 2 }), text(584, 158, 'energy', 'dim', 5, { px: 18 }), text(905, 492, 'tilt', 'dim', 5, { px: 18, al: 'r' }), path(UC(2.2), 'green', 6, { w: 4 }), { t: 'mover', x: UX(SW), y: `${UY(SW, 2.2)}-9`, r: 9, col: 'green', at: 6, until: 8 }, text(740, 190, 'stiff: a valley', 'green', 6, { al: 'c' }), path(UC(.5), 'rose', 8, { w: 4 }), { t: 'mover', x: UX(FALL), y: `${UY(FALL, .5)}-9`, r: 9, col: 'rose', at: 8 }, text(740, 440, 'weak: a hilltop', 'rose', 8, { al: 'c' }) ] },
        { k: 'eq', h: 'Look at the second derivative', lines: ['U = mgL\\cos\\theta+\\tfrac12k(L\\sin\\theta)^2', '\\approx mgL+\\tfrac12\\left(kL^2-mgL\\right)\\theta^2', '\\text{stable if}\\quad kL > mg'], box: 2, at: [0, 1, 3],
          note: 'Equilibrium: $dU/d\\theta = 0$. Stable: $d^2U/d\\theta^2 > 0$.',
          n: "Write the energy. For a small tilt, cos theta is one minus half theta squared, and sine theta is theta. So everything hangs on the sign of one bracket. Positive, and it's a valley: k L must beat m g." },
        { k: 'q', q: 'A mast is just on the edge: $kL = mg$. Now use a light mast twice as long, with the same spring and weight at the top. Upright is',
          qn: 'The mast is just on the edge: k L equals m g. Now you put in a light mast twice as long, with the same spring at the top, and the same weight. What is upright now?',
          o: ['still on the edge', 'unstable', 'stable', 'stable, if lighter'], c: 2, a: 'Stable: $kL$ has doubled',
          fig: [ line(580, 130, 580, 470, 'dim', undefined, { w: 5 }), line(640, 460, 900, 460, 'dim'), ...[[690, 290], [840, 130]].flatMap(([x, y]) => [line(x, 456, x, y, 'blue', undefined, { w: 7 }), path(Array.from({ length: 11 }, (_, i) => [584 + (x - 600) * i / 10, y + (i % 10 ? (i % 2 ? 9 : -9) : 0)]), 'green', undefined, { w: 2.6 }), art(x, y, [{ d: O(17), fill: '#6b4a42', col: 'rose' }])]), text(706, 375, '$L$', 'violet'), text(856, 300, '$2L$', 'violet') ],
          w: ['The weight\'s term grows as $L$', 'The spring\'s term grows as $L^2$', 'Taller is easier to hold, from the top'],
          an: "Stable! The weight's term grows with L, but the spring's grows with L squared. A taller mast is easier to hold, as long as you hold it at the top." },
      ] },

      { t: 'Round 2 practice', sub: 'Belts and a trestle', s: [
        { k: 'draw', h: 'How fast should a belt run?',
          n: "A belt drives a pulley. Its grip follows the rope law: tension times e to the mu phi. Power is the difference of the two pulls, times the speed. So run it faster? Not for ever. Going round the bend uses up lambda v squared of the tension. Remember the hoop. Only what's left presses on the pulley. Run it too fast, and it hardly touches.",
          items: [
            ...[[170, 300, 90], [450, 300, 90]].map(([x, y, r]) => art(x, y, [{ d: O(r), fill: BLUE, col: 'blue' }, { d: `M0 ${-r}V${r}M${-r} 0H${r}`, col: 'blue', w: 2 }, { d: O(6), fill: 'ink' }], 0, { rot: '76.4*t' })), path([[170, 203], [450, 203]], 'dim', 0, { w: 3 }), path([[170, 397], [450, 397]], 'dim', 0, { w: 3 }), { t: 'flow', close: true, pts: [...Array.from({ length: 13 }, (_, i) => { const a = Math.PI / 2 + i * Math.PI / 12; return [170 + 97 * Math.cos(a), 300 - 97 * Math.sin(a)]; }).reverse(), ...Array.from({ length: 13 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 12; return [450 + 97 * Math.cos(a), 300 - 97 * Math.sin(a)]; }).reverse()], speed: 129, n: 30, r: 5, col: 'gold', at: 0 },
            text(310, 178, '$T_2$', 'gold', 2, { al: 'c' }), text(310, 425, '$T_1$', 'gold', 2, { al: 'c' }),
            { t: 'graph', x: 620, y: 190, w: 270, h: 230, xr: [0, 1.08], yr: [0, .45], fns: [{ f: 'x*(1-x^2)', col: 'green' }], at: 4 }, text(634, 172, 'power', 'dim', 4, { px: 18 }), text(890, 444, 'speed', 'dim', 4, { px: 18, al: 'r' }), { t: 'mover', x: `620+250*(0.5+0.5*sin(0.8*t-1.57))`, y: `420-511.1*(0.5+0.5*sin(0.8*t-1.57))*(1-(0.5+0.5*sin(0.8*t-1.57))^2)`, r: 8, col: 'gold2', at: 4 }, text(755, 480, 'only $T-\\lambda v^2$ presses', 'rose', 7, { al: 'c' }) ] },
        { k: 'tip', oly: true, h: 'The best speed for a belt',
          p: '$P = (T_1-\\lambda v^2)(1-e^{-\\mu\\phi})\\,v$ is greatest when $T_1 = 3\\lambda v^2$: one third of the strength goes into bending the belt. At $T_1 = \\lambda v^2$ it floats round the pulley and passes on nothing.',
          n: "Put in the rope law, and differentiate. The best speed is where one third of the tension goes into bending the belt. At three times that, it floats round the pulley and does nothing whatever." },
        { k: 'tip', h: 'Round 2: say what does no work',
          p: 'Begin: "Let $\\theta$ grow by $d\\theta$. The hinges and the stiff rods do no total work." Then every missing force has a reason. Use plain forces when friction sits at several contacts.',
          n: "For Round Two, start a nudge with one sentence. Let theta grow by d theta; the hinges and the stiff rods do no total work. Then the marker sees why those forces never turn up." },
        { k: 'xq', ctx: 'Two uniform $400\\,\\text{N}$ beams are hinged at the top. Their feet, on a smooth floor, are joined by a level rope. Each beam is at $60^\\circ$ to the floor.',
          ctxn: 'In the style of Round Two. Two uniform beams, four hundred newtons each, are hinged together at the top. Their feet stand on a smooth floor, and a level rope joins them. Each beam is at sixty degrees to the floor.',
          fig: [ line(590, 450, 930, 450, 'dim'), line(760, 306, 680, 444.6, 'blue', undefined, { w: 9 }), line(760, 306, 840, 444.6, 'blue', undefined, { w: 9 }), line(684, 438, 836, 438, 'gold', undefined, { w: 4 }), dot(760, 306, 8, 'red'), arrow(720, 375, 720, 424, 'rose', undefined, { w: 4 }), arrow(800, 375, 800, 424, 'rose', undefined, { w: 4 }), { t: 'angle', x: 680, y: 444.6, r: 30, a0: 0, a1: Math.PI / 3, col: 'violet' }, text(652, 466, '$60^\\circ$', 'violet') ],
          parts: [
            { q: 'Use virtual work to find the tension in the rope.', m: 4,
              a: ['M1 Centres at $\\tfrac12L\\sin\\theta$, rope of length $2L\\cos\\theta$', 'M1 Weights: $-2W\\cdot\\tfrac12L\\cos\\theta\\,d\\theta$', 'M1 Rope: $+T\\cdot2L\\sin\\theta\\,d\\theta$', 'A1 $T = \\dfrac{W}{2\\tan\\theta} = 115\\,\\text{N}$'],
              an: 'One mark for the two lengths. One for the work of the weights, as their centres rise. One for the work of the rope, as the feet come in. They cancel, so T is W over two tan theta. A hundred and fifteen newtons.' },
            { q: 'An $800\\,\\text{N}$ person stands on the hinge. New tension?', qn: 'Now a person of eight hundred newtons stands on the hinge. Find the new tension.', m: 2,
              a: ['M1 Extra work $-PL\\cos\\theta\\,d\\theta$', 'A1 $T = \\dfrac{W+P}{2\\tan\\theta} = 346\\,\\text{N}$'],
              an: 'The hinge rises twice as far as the centres, so the person counts double. W plus P, over two tan theta. Three hundred and forty six.' },
            { q: 'Friction replaces the rope. Least $\\mu$ at the floor?', qn: 'The rope is cut, but the person stays up, thanks to friction. What is the least mu at the floor?', m: 3,
              a: ['B1 Friction takes the place of $T$: $f = 346\\,\\text{N}$', 'M1 $N = \\tfrac12(2\\times400+800) = 800\\,\\text{N}$', 'A1 $\\mu \\ge 346/800 = 0.43$'],
              an: 'Friction at each foot must do what the rope did. Three hundred and forty six. Each foot carries half of everything, eight hundred. So mu is at least zero point four three.' } ] },
        { k: 'sum', p: ['Arch: a frozen chain, turned over', 'Nudge: total work is zero, and hinges do none', 'Road: parabola, $H = qs^2/8d$. Chain: $c = (s^2-y^2)/2y$', 'Jam: compare an angle with $\\mu$, never the load', 'Three forces on a body meet in one point', 'Stable: the energy has a valley there'],
          n: "Let's put it all together. Flip a chain, and you have an arch. Nudge a machine, and it tells you its forces. In a jam, angles matter and loads don't. Three forces meet in one point. And being in equilibrium is easy. It's staying there that takes a valley." },
      ] },
    ],
  });
})();
