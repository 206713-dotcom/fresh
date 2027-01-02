// OFM Physics topic 30 · Electromagnetism at IPhO level (one lesson for the whole topic)
// Colours: positive charge rose, negative and image charges blue, E field lime, B field violet, current and motion gold.
(function () {
  'use strict';
  const PI = Math.PI, METAL = 'rgba(159,179,164,.22)', BALL = 'rgba(246,165,138,.20)';
  const mod = (e, P) => `((${e})-${P}*floor((${e})/${P}))`;
  const A = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, at, w: 2.6 }, o);
  const S = (x1, y1, x2, y2, col, at, o) => A(x1, y1, x2, y2, col, at, Object.assign({ hs: 0.01 }, o));          // a line whose ends may move
  const T = (x, y, s, col, at, o) => Object.assign({ t: 'text', x, y, s, col, at, px: 20 }, o);
  const L = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, at, w: 2 }, o);
  const D = (x1, y1, x2, y2, col, at, o) => L(x1, y1, x2, y2, col, at, Object.assign({ dash: [6, 6], w: 1.8 }, o));
  const Ci = (x, y, r, col, at, o) => Object.assign({ t: 'circle', x, y, r, col, at }, o);
  const Q = (x, y, q, at, o) => Object.assign({ t: 'charge', x, y, q, at, r: 17 }, o);
  const st = o => { const { at, ...r } = o; return r; };                                                         // for figures: no sentence number

  // the plate at y = 320, the charge 130 px above it; minus signs where the metal's electrons really gather (equal shares of the charge)
  const PL = 320, QY = 190, signs = [-320, -215, -150, -104, -66, -32, 0, 32, 66, 104, 150, 215, 320].map(x => T(480 + x, PL + 16, '$-$', 'blue', 2, { al: 'c', px: 22 }));
  const pair = [{ x: 480, y: QY, q: 1 }, { x: 480, y: 2 * PL - QY, q: -1 }];

  // the ball and the growing sphere: r in units of the ball's radius
  const RR = '(1-0.86*cos(0.55*t))', IN = `((1+sign(1-${RR}))/2)`;

  // the ball with a hole: centre O, hole centre H, a point P wandering in the hole
  const O = [320, 325], H = [405, 270], PX = '(405+48*cos(0.8*t))', PY = '(270+48*sin(1.1*t))', a = [H[0] - O[0], H[1] - O[1]];

  // one patch of a conductor in three panels
  const panel = (x, at, up, down, col, name) => [
    { t: 'rect', x: x - 125, y: 320, w: 250, h: 120, col: 'rgba(0,0,0,0)', fill: METAL, at }, L(x - 125, 320, x + 125, 320, 'ink', at, { w: 3 }),
    ...(up ? [-60, 0, 60].map(d => A(x + d, 312, x + d, 312 - up, col, at + .25, { w: 3 })) : []), ...(down ? [-60, 0, 60].map(d => A(x + d, 328, x + d, 328 + down, col, at + .25, { w: 3 })) : []), T(x, 140, name, col, at, { al: 'c' })];

  // spring made of short lines between a wall at x = 90 and a moving mass
  const X = '(300+95*exp(-0.07*t)*cos(1.5*t))', spring = Array.from({ length: 10 }, (_, i) => { const p = k => `(90+(${X}-28-90)*${(k / 10).toFixed(1)})`, y = k => k === 0 || k === 10 ? 200 : k % 2 ? 186 : 214; return S(p(i), y(i), p(i + 1), y(i + 1), 'dim', 1, { w: 3 }); });
  const bar = (x, h, col, at) => Array.from({ length: 10 }, (_, i) => S(x - 27 + 6 * i, 455, x - 27 + 6 * i, `455-${h}`, col, at, { w: 7 }));
  const DEC = 'exp(-0.14*t)', EE = `(200*${DEC}*cos(1.5*t)^2+0.1)`, EB = `(200*${DEC}*sin(1.5*t)^2+0.1)`, EH = `(200*(1-${DEC})+0.1)`;

  // crossed fields, E up the board and B out of it: everything drifts to the right
  const W0 = 1.1, TP = (4 * PI / W0).toFixed(4), TT = mod('t', TP), cyc = (x0, y0, R, k, th) => Array.from({ length: 201 }, (_, i) => { const p = i / 200 * th; return [x0 + R * (p + k * Math.sin(p)), y0 + k * R * (1 - Math.cos(p))]; });
  const P3 = (22 * 1).toFixed(0), T3 = mod('t', '15.6'), PH = `(1.9*${T3})`, lane = (y, k, at, col) => [{ t: 'path', pts: cyc(150, y, P3 * 1, k, 1.9 * 15.6), col, w: 1.6, dash: [5, 6], at, dur: 2.4 }, { t: 'mover', x: `150+22*(${PH}+${k}*sin(${PH}))`, y: `${y}+${k * 22}*(1-cos(${PH}))`, q: 1, r: 10, at: 3.5 }];

  BVL.add('ofm-t30', {
    title: 'Electromagnetism at IPhO level',
    intro: 'Hard problems in electromagnetism fall to a swap: an easier problem with the same answer. Symmetry, charges that are not there, a capacitor that always wastes half, and a moving frame that makes an electric field disappear.',
    chapters: [
      { t: 'The charge that is not there', sub: 'A piece of metal nobody charged', s: [
        { k: 'draw', h: 'Neutral metal, and still a pull',
          n: "Hold a positive charge above a sheet of metal. Nobody has charged the metal. Yet the charge is pulled down, because electrons crowd in underneath. How hard is the pull? You need to know where every electron sits. But that depends on the field, and the field depends on where they sit. You're going round in circles.",
          items: [
            { t: 'rect', x: 60, y: PL, w: 840, h: 60, col: 'dim', fill: METAL, at: 0 }, T(880, PL + 82, 'metal, neutral', 'dim', 1, { al: 'r' }), Q(480, QY, 1, 0), T(506, QY - 22, '$+q$', 'rose', 0),
            ...signs, A(480, QY + 20, 480, QY + 92, 'gold', 2, { w: 5, hs: 15 }), T(496, QY + 66, '$F = {?}$', 'gold', 3),
            { t: 'boxes', px: 19, list: [{ x: 290, y: 468, w: 250, h: 58, s: 'where the electrons sit', col: 'blue', at: 4 }, { x: 670, y: 468, w: 250, h: 58, s: 'the field', col: 'lime', at: 5 }] },
            A(422, 455, 538, 455, 'ink', 5), A(538, 481, 422, 481, 'ink', 5.4) ] },
        { k: 'draw', h: 'Swap the metal for one charge',
          n: "Here's the real field above the plate, every line landing square on the metal. Now throw the metal away. Put a charge of minus q exactly as far below as plus q is above. Above the line, nothing has changed, not in any decimal place. So the pull is plain Coulomb, two d apart.",
          items: [
            { t: 'field', charges: pair, region: [60, 104, 900, PL], lines: 16, at: 0, dur: 2 }, Q(480, QY, 1, 0), T(550, QY + 2, '$+q$', 'rose', 0, { px: 19 }),
            { t: 'rect', x: 60, y: PL, w: 840, h: 60, col: 'dim', fill: METAL, at: 0, until: 1 }, ...signs.map(s => Object.assign({}, s, { at: 0, until: 1 })), D(60, PL, 900, PL, 'dim', 1.3),
            { t: 'field', charges: pair, region: [60, 104, 900, 536], lines: 16, at: 2, dur: 2.5, col: 'rgba(140,200,255,.55)', w: 1.5, ah: .93 }, Q(480, 2 * PL - QY, -1, 2), T(506, 2 * PL - QY + 24, '$-q$, the image', 'blue', 2),
            { t: 'brace', x1: 90, y1: QY, x2: 90, y2: PL, at: 2 }, T(104, 262, '$d$', 'ink', 2), { t: 'brace', x1: 90, y1: PL, x2: 90, y2: 2 * PL - QY, at: 2 }, T(104, 380, '$d$', 'ink', 2),
            T(884, 140, '$F = \\dfrac{q^2}{4\\pi\\varepsilon_0(2d)^2}$', 'gold', 4, { al: 'r', px: 24 }) ] },
        { k: 'pts', h: 'Four swaps, one habit', at: [1, 1.15, 1.3, 1.45],
          p: ['Symmetry: swap a field you cannot see for one number', 'Images: swap a sheet of metal for a charge', 'Energy: swap a differential equation for a balance', 'Frames: swap two fields for one'],
          n: "That's the habit for this whole topic: swap a hard problem for an easy one with the same answer. You'll do it with symmetry, images, energy, and a moving frame where an electric field simply disappears." },
      ] },

      { t: 'When one number is enough', sub: 'Gauss, Ampère and symmetry', s: [
        { k: 'draw', h: 'Symmetry does the work, Gauss collects',
          n: "Gauss's law gives you one number: the flux out of a closed surface. Take a ball, charged right through. Turn it any way you like and it looks the same. So the field points straight out, with one size all over a sphere. Now one number is enough. Inside, the charge you've caught grows as r cubed, the area only as r squared, so the field climbs. Outside, there's no more to catch, and it falls as one over r squared.",
          items: [
            Ci(240, 310, 80, 'rose', 1, { fill: BALL }), T(240, 125, 'ball of charge $Q$, radius $R$', 'rose', 1, { al: 'c' }),
            ...[0, 60, 120, 180, 240, 300].map(d => { const c = Math.cos(d * PI / 180), s = Math.sin(d * PI / 180); return A(240 + 90 * c, 310 - 90 * s, 240 + 140 * c, 310 - 140 * s, 'lime', 3, { until: 4 }); }),
            Ci(240, 310, `80*${RR}`, 'gold', 4, { w: 3, dash: [8, 6] }), T(240, 490, 'dashed: the sphere you choose', 'gold', 4, { al: 'c' }),
            { t: 'graph', x: 560, y: 150, w: 330, h: 290, xr: [0, 2.1], yr: [0, 1.15], xt: [[1, 'R'], [2, '2R']], fns: [{ f: '(1+sign(1-x))/2*x+(1+sign(x-1))/2/(x^2+0.000001)', col: 'lime' }], guides: [{ x: 1, y1: 1 }], trace: { f: 0, x: RR }, at: 4 },
            T(575, 128, '$E$', 'lime', 4), T(912, 440, '$r$', 'ink', 4), T(600, 205, '$E \\propto r$', 'lime', 5, { px: 21 }), T(790, 250, '$E \\propto \\dfrac{1}{r^2}$', 'lime', 6, { px: 21 }) ] },
        { k: 'tip', h: 'Say the symmetry before the integral', p: '"By spherical symmetry $\\vec E$ is radial and depends only on $r$. Take a concentric sphere of radius $r$." Then the flux, then $E$.',
          n: "On paper, write that symmetry sentence first, and name your surface. Each is usually worth a mark." },
        { k: 'q', q: 'A solid cube carries charge $Q$ spread evenly. A student wraps it in a slightly larger cube of side $L$ and writes $E\\cdot6L^2 = Q/\\varepsilon_0$. What is wrong?',
          qn: 'A solid cube carries charge Q, spread evenly. A student wraps it in a slightly larger cube of side L, and writes E times six L squared equals Q over epsilon nought. What is wrong?',
          o: ["Gauss's law does not hold for cubes", 'The flux is not $Q/\\varepsilon_0$', '$E$ is not the same all over a face', 'Nothing is wrong'], c: 2, a: '$E$ varies over each face, so it cannot come out of the integral',
          w: ["Gauss's law holds for every closed surface, and the flux is $Q/\\varepsilon_0$", 'But the corners are further from the middle than the face centres: $|\\vec E|$ and its direction change', 'You would only get the average of $E_\\perp$ over the faces'],
          an: "E isn't the same all over a face. The law is fine, and so is the flux. A corner is further out than the middle of a face, so E changes as you go. True law, no answer." },
        { k: 'draw', h: 'A hole is a ball of minus charge',
          n: "Now spoil the symmetry. Cut a round hole, off centre. Gauss alone is stuck, so swap. A ball with a hole is a full ball, plus a small ball of opposite charge sitting in the hole. Inside each, the field grows with distance from its own centre. Let the point wander. The rose arrow changes. The blue arrow changes. Their sum never moves. So the field in the hole is the same everywhere, along the line of centres.",
          items: [
            Ci(O[0], O[1], 195, 'rose', 0, { fill: BALL }), Ci(H[0], H[1], 86, 'ink', 1, { fill: '#12261f' }), Ci(O[0], O[1], 5, 'rose', 1, { fill: 'rose' }), T(O[0] - 12, O[1] + 20, '$O$', 'rose', 1, { al: 'r' }), Ci(H[0], H[1], 4, 'blue', 1, { fill: 'blue' }),
            T(580, 150, 'full ball: $\\vec E_1 = \\dfrac{\\rho\\,\\vec r}{3\\varepsilon_0}$', 'rose', 3, { px: 22 }), T(580, 225, 'ball of $-\\rho$: $\\vec E_2 = -\\dfrac{\\rho\\,{\\vec r}^{\\,\\prime}}{3\\varepsilon_0}$', 'blue', 3, { px: 22 }),
            A(PX, PY, `2*${PX}-${O[0]}`, `2*${PY}-${O[1]}`, 'rose', 5, { w: 3, until: 10 }), A(`2*${PX}-${O[0]}`, `2*${PY}-${O[1]}`, `${PX}+${a[0]}`, `${PY}+${a[1]}`, 'blue', 5, { w: 3, until: 10 }), A(PX, PY, `${PX}+${a[0]}`, `${PY}+${a[1]}`, 'lime', 5, { w: 5, hs: 15, until: 10 }), { t: 'mover', x: PX, y: PY, r: 6, col: 'ink', at: 5, until: 10 },
            ...[[-50, -12], [-14, -46], [38, -44], [48, 8], [14, 36]].map(([x, y]) => A(H[0] + x - 20, H[1] + y + 13, H[0] + x + 20, H[1] + y - 13, 'lime', 9.3, { w: 3 })),
            D(O[0], O[1], H[0], H[1], 'ink', 9), T(O[0] + 50, O[1] - 8, '$\\vec a$', 'ink', 9), T(580, 335, 'sum: $\\vec E = \\dfrac{\\rho\\,\\vec a}{3\\varepsilon_0}$', 'lime', 8, { px: 25 }), T(580, 400, 'no $\\vec r$ left: uniform', 'lime', 9) ].map(x => x.at > 9 ? Object.assign(x, { at: 9 }) : x.until ? Object.assign(x, { until: 9 }) : x) },
        { k: 'calc', h: 'A wire with a hole drilled in it', q: 'A long wire of radius $10\\,\\text{mm}$ has a round hole of radius $3.0\\,\\text{mm}$ drilled along it, its centre $5.0\\,\\text{mm}$ from the axis. The metal left carries $100\\,\\text{A}$, evenly spread. Find $B$ inside the hole.',
          qn: 'A long wire, ten millimetres in radius, has a hole of radius three millimetres drilled along it, five millimetres off the axis. The metal that is left carries a hundred amps, evenly spread. Find the magnetic field inside the hole.',
          fig: [
            Ci(755, 310, 150, 'gold', 0, { fill: 'rgba(232,189,98,.18)' }), Ci(830, 310, 45, 'ink', 0, { fill: '#12261f' }), Ci(755, 310, 4, 'gold', 0, { fill: 'gold' }), { t: 'sym', x: 680, y: 240, s: 'out', r: 12, col: 'gold' }, { t: 'sym', x: 690, y: 380, s: 'out', r: 12, col: 'gold' }, T(715, 222, '$J$', 'gold', 0),
            D(755, 310, 830, 310, 'ink', 0), T(770, 332, '$a$', 'ink', 0, { al: 'c' }), ...[806, 830, 854].map(x => Object.assign(A(x, 330, x, 288, 'violet', 0, { w: 3 }), { step: 3 })), Object.assign(T(830, 245, '$B$', 'violet', 0, { al: 'c' }), { step: 3 }) ].map(st),
          steps: [
            { s: 'Full wire of $J$, plus a thin wire of $-J$ filling the hole', why: 'the same swap, with currents', n: 'The same swap. A full wire carrying J, plus a thin one carrying minus J where the hole is.' },
            { s: 'Inside a full wire: $B\\cdot2\\pi s = \\mu_0J\\pi s^2$, so $B = \\tfrac12\\mu_0Js$', why: "Ampère's law on a circle of radius $s$", n: "Ampère's law on a circle inside a full wire: B times two pi s equals mu nought J pi s squared. So B is half mu nought J s, and grows with s." },
            { s: '$J = \\dfrac{100}{\\pi(10^2 - 3.0^2)\\times10^{-6}} = 3.50\\times10^5\\,\\text{A m}^{-2}$', why: 'only the metal that is left carries current', n: 'J is a hundred amps over the metal that is left. Three point five zero times ten to the five.' },
            { s: '$B = \\tfrac12\\mu_0Ja = 1.10\\times10^{-3}\\,\\text{T}$', why: 'the two distances subtract to leave $a$', n: 'The distances subtract, leaving only a, five millimetres. So B is one point one millitesla, the same all over the hole, at right angles to a.' } ] },
      ] },

      { t: 'A charge never pushes itself', sub: 'The missing factor of two', s: [
        { k: 'draw', h: 'Who pushes this patch of charge?',
          n: "How hard is the skin of charge on a conductor pushed outwards? The field just outside is sigma over epsilon nought. But a charge can't feel its own field. So take one patch on its own. It makes half of that, both ways. Inside the metal the total is zero, so all the other charge must cancel it there. So the others make half as well, on both sides. The patch feels only them. Half the field.",
          items: [
            ...panel(190, 3.3, 75, 75, 'blue', 'the patch alone'), T(190, 480, '$\\dfrac{\\sigma}{2\\varepsilon_0}$ both ways', 'blue', 4, { al: 'c' }), T(335, 320, '$+$', 'ink', 6, { al: 'c', px: 34 }),
            ...[0].flatMap(() => panel(480, 6, 75, 0, 'gold', 'all the others')), ...[-60, 0, 60].map(d => A(480 + d, 415, 480 + d, 335, 'gold', 6.3, { w: 3 })), T(480, 480, '$\\dfrac{\\sigma}{2\\varepsilon_0}$ outwards', 'gold', 6, { al: 'c' }), T(625, 320, '$=$', 'ink', 6, { al: 'c', px: 34 }),
            ...panel(770, 1, 150, 0, 'lime', 'what you measure'), T(770, 380, '$E = 0$', 'lime', 1, { al: 'c' }), T(770, 480, '$\\dfrac{\\sigma}{\\varepsilon_0}$ outside', 'lime', 1, { al: 'c' }),
            { t: 'hl', x: 345, y: 120, w: 270, h: 400, at: 7 } ] },
        { k: 'eq', h: 'The pressure on a charged surface', lines: ['p = \\sigma\\times\\frac{\\sigma}{2\\varepsilon_0} = \\frac{\\sigma^2}{2\\varepsilon_0}', 'p = \\tfrac12\\varepsilon_0E^2 = u', '\\text{half a sphere: } F = p\\,\\pi R^2'], box: 0, at: [0, 1, 3],
          note: 'Outwards for either sign of $\\sigma$. $u$: energy per cubic metre of field.',
          n: "So the pressure is sigma squared over two epsilon nought. Write it with E, and it's half epsilon nought E squared, exactly the energy in each cubic metre of field. Push the skin out, and that much field is gone. For half a sphere, multiply by the area of its shadow, pi R squared." },
        { k: 'q', q: 'The two halves of a charged metal sphere push each other apart with force $F$. The charge is doubled, and so is the radius. The force becomes',
          qn: 'The two halves of a charged metal sphere push apart with force F. Now double the charge, and double the radius too. What is the force?',
          o: ['$F/4$', '$F$', '$2F$', '$4F$'], c: 1, a: 'Still $F$: $F \\propto \\dfrac{Q^2}{R^2}$',
          w: ['$\\sigma = \\dfrac{Q}{4\\pi R^2}$ halves, so $p \\propto \\sigma^2$ falls to a quarter', 'The shadow $\\pi R^2$ is four times bigger: $\\tfrac14\\times4 = 1$', '$F/4$ stops at the pressure; $4F$ doubles $Q$ and forgets $R$'],
          an: "Still F. Twice the charge on four times the area halves sigma, so the pressure is a quarter. But the shadow is four times bigger. F over four stops at the pressure." },
      ] },

      { t: 'Why you may guess', sub: 'Images, and what they cost', s: [
        { k: 'draw', h: 'If two answers fit, they match',
          n: "The image was a guess. Why trust it? Suppose two potentials both fit: same charges, same voltage on every wall. Subtract one from the other. The charges cancel, and every wall is at nought. Could the difference rise to a hill in the middle? At the top of a hill, field arrows point out all round, and that takes a charge. There isn't one. So no hills and no holes. It's flat, and the two answers were one.",
          items: [
            { t: 'path', pts: [[90, 330], [110, 200], [230, 150], [360, 170], [420, 290], [390, 430], [250, 480], [130, 440]], close: true, col: 'dim', w: 6, fill: 'rgba(240,244,232,.04)', at: 1 },
            T(250, 125, 'walls of metal', 'dim', 1, { al: 'c' }), T(445, 180, 'difference $= 0$ on the walls', 'ink', 3, { al: 'l' }), T(250, 205, '$V_1 - V_2$', 'gold', 2, { al: 'c', px: 24 }),
            ...Array.from({ length: 8 }, (_, i) => { const c = Math.cos(i * PI / 4), s = Math.sin(i * PI / 4); return A(250 + 16 * c, 325 - 16 * s, 250 + 78 * c, 325 - 78 * s, 'lime', 5, { w: 3, until: 7 }); }), Ci(250, 325, 9, 'rose', 5, { fill: 'rose', until: 7 }), T(250, 440, 'no charge here', 'rose', 6, { al: 'c' }),
            { t: 'graph', x: 530, y: 260, w: 340, h: 190, xr: [0, 1], yr: [0, 1.2], fns: [{ f: 'sin(3.14159*x)^2', col: 'gold' }], at: 4, until: 7 }, T(700, 240, 'a hill?', 'gold', 4, { al: 'c', until: 7 }), { t: 'strike', x1: 590, y1: 280, x2: 810, y2: 440, at: 6, until: 7 },
            T(700, 478, 'from wall to wall', 'dim', 4, { al: 'c', px: 18 }), L(530, 450, 870, 450, 'lime', 8, { w: 5 }), T(700, 420, '$V_1 - V_2 = 0$ everywhere', 'lime', 8, { al: 'c', px: 24 }) ] },
        { k: 'draw', h: 'Pull, and the image runs too',
          n: "So guess freely, as long as every wall comes out right. Now a trap. How much work does it take to pull the charge right away? Watch the image. You go up, it goes down. At every height z the gap is two z, so the pull is this curve, and the work is the area under it.",
          items: [
            { t: 'rect', x: 60, y: 320, w: 340, h: 26, col: 'dim', fill: METAL, at: 0 }, { t: 'mover', x: 230, y: '260-50*(1-cos(0.7*t))', q: 1, r: 16, at: 2 }, { t: 'mover', x: 230, y: '380+50*(1-cos(0.7*t))', q: -1, r: 16, at: 2 }, T(262, 130, 'you pull this one', 'rose', 3), T(262, 505, 'this one follows', 'blue', 3),
            S(110, 320, 110, '260-50*(1-cos(0.7*t))', 'gold', 4, { w: 2 }), T(98, 272, '$z$', 'gold', 4, { al: 'r' }), S(110, 320, 110, '380+50*(1-cos(0.7*t))', 'gold', 4, { w: 2 }), T(98, 370, '$z$', 'gold', 4, { al: 'r' }),
            { t: 'graph', x: 530, y: 150, w: 350, h: 300, xr: [0, 5], yr: [0, 1.15], xt: [[1, 'd']], fns: [{ f: '1/x^2', a: 1, b: 5, col: 'gold', fill: 'rgba(232,189,98,.2)' }], guides: [{ x: 1, y1: 1 }], at: 4 },
            T(545, 128, 'pull', 'gold', 4), T(902, 450, '$z$', 'ink', 4), T(690, 250, '$F = \\dfrac{q^2}{16\\pi\\varepsilon_0z^2}$', 'gold', 4, { px: 22 }), T(745, 486, 'area $= W = \\dfrac{q^2}{16\\pi\\varepsilon_0d}$', 'lime', 4.7, { al: 'c', px: 21 }) ] },
        { k: 'tip', warn: true, h: 'The energy of a pair is the wrong energy', wrong: '$W = \\dfrac{q^2}{4\\pi\\varepsilon_0(2d)}$, the energy of $q$ and $-q$ at a distance $2d$.', strikeAt: 1,
          p: 'That is for a partner that stays put. The image moves, so the true work is half of it. Another way to see it: the real field fills only the space above the plate, half of the pair\'s.',
          n: "Most people write the energy of a pair. It's twice too big. That's for a partner who stays put, and this one runs. Or think of the field: below the plate there isn't any." },
        { k: 'calc', h: 'A charge outside a metal ball', q: 'A $20\\,\\text{nC}$ charge is $30\\,\\text{cm}$ from the centre of a grounded metal ball of radius $10\\,\\text{cm}$. Find the force on it. What is the force if the ball is isolated and neutral instead?',
          qn: 'A twenty nanocoulomb charge is thirty centimetres from the centre of a grounded metal ball, ten centimetres in radius. Find the force on it. Then find it again, for a ball that is isolated and neutral.',
          fig: [
            Ci(650, 290, 78, 'dim', 0, { fill: METAL, w: 3 }), Q(884, 290, 1, 0), T(884, 250, '$q$', 'rose', 0, { al: 'c' }), { t: 'brace', x1: 650, y1: 400, x2: 884, y2: 400 }, T(767, 424, '$d = 30\\,\\text{cm}$', 'ink', 0, { al: 'c', px: 18 }), T(650, 190, '$R = 10\\,\\text{cm}$', 'dim', 0, { al: 'c', px: 18 }),
            Object.assign(Q(676, 290, -1, 0, { r: 12 }), { step: 0 }), Object.assign(T(696, 316, "$q'$", 'blue', 0), { step: 0 }), Object.assign(Q(650, 290, 1, 0, { r: 12 }), { step: 2 }), Object.assign(T(636, 262, "$-q'$", 'rose', 0, { al: 'c' }), { step: 2 }) ].map(st),
          steps: [
            { s: "Image: $q' = -q\\dfrac Rd = -6.67\\,\\text{nC}$, at $\\dfrac{R^2}{d} = 3.33\\,\\text{cm}$ from the centre", why: 'then $V = 0$ all over the ball', n: "For a ball, the image is minus q R over d, sitting R squared over d from the centre. Minus six point six seven nanocoulombs, at three point three three centimetres." },
            { s: '$F = \\dfrac{(20)(6.67)\\times10^{-18}}{4\\pi\\varepsilon_0(0.267)^2} = 1.69\\times10^{-5}\\,\\text{N}$, pulling in', why: 'the gap is $30 - 3.33 = 26.7\\,\\text{cm}$, from the image', n: 'The gap runs from the image, so it is twenty six point seven. Coulomb gives one point six nine times ten to the minus five newtons, pulling in.' },
            { s: "Isolated: add $-q' = +6.67\\,\\text{nC}$ at the centre", why: 'total charge back to zero, surface still one voltage', n: 'An isolated ball stays neutral. So give back plus six point six seven, at the centre.' },
            { s: '$F = (1.69 - 1.33)\\times10^{-5} = 3.5\\times10^{-6}\\,\\text{N}$, still pulling in', why: 'the minus image is nearer', n: "That one pushes, with one point three three. That leaves three point five times ten to the minus six, still a pull, because the minus sits nearer." } ] },
        { k: 'draw', h: 'Images in a corner',
          n: "Two metal walls meet at a right angle. One image to the left fixes the upright wall. But now the floor is wrong. Another below fixes the floor, and spoils the wall. Add a plus in the far corner. Now every charge has an opposite partner across each wall. Add three Coulomb forces and you're done.",
          items: [
            { t: 'rect', x: 454, y: 110, w: 26, h: 236, col: 'rgba(0,0,0,0)', fill: METAL, at: 0 }, { t: 'rect', x: 454, y: 320, w: 440, h: 26, col: 'rgba(0,0,0,0)', fill: METAL, at: 0 }, L(480, 110, 480, 320, 'ink', 0, { w: 4 }), L(480, 320, 894, 320, 'ink', 0, { w: 4 }),
            Q(660, 200, 1, 0, { r: 20 }), T(726, 204, '$+q$, the real one', 'rose', 0), Q(300, 200, -1, 1, { r: 20 }), T(268, 184, '$-q$', 'blue', 1, { al: 'r' }), D(324, 200, 636, 200, 'dim', 1),
            Q(660, 440, -1, 3, { r: 20 }), T(692, 456, '$-q$', 'blue', 3), D(660, 224, 660, 416, 'dim', 3), Q(300, 440, 1, 4, { r: 20 }), T(268, 456, '$+q$', 'rose', 4, { al: 'r' }), D(324, 440, 636, 440, 'dim', 5), D(300, 224, 300, 416, 'dim', 5),
            A(636, 200, 556, 200, 'gold', 6, { w: 4 }), A(660, 224, 660, 290, 'gold', 6, { w: 4 }), A(676, 189, 712, 164, 'gold', 6, { w: 4 }), T(880, 262, 'two pulls, one push', 'gold', 6, { al: 'r' }) ] },
        { k: 'q', q: 'Two grounded metal half-planes meet at $60^\\circ$, with a charge between them. How many image charges are needed?',
          qn: 'Two grounded metal planes meet at sixty degrees, with a charge between them. How many image charges do you need?',
          o: ['$2$', '$3$', '$5$', '$6$'], c: 2, a: '$5$: the charge and its images make $6$ in all',
          w: ['Keep reflecting, as between two mirrors: each step turns by $120^\\circ$, and signs alternate', 'The wedge $\\dfrac{\\pi}{n}$ with $n = 3$ gives $2n$ charges, one of them real', '$6$ counts the real charge too; $3$ is the right-angle corner'],
          an: "Five. Keep reflecting, like a kaleidoscope, changing sign each time. A sixty degree wedge closes up with six charges, and one of those is real. Three was for the right angle." },
      ] },

      { t: 'Follow the energy', sub: 'Circuits without the differential equation', s: [
        { k: 'draw', h: 'Half is lost, whatever the resistor',
          n: "Now circuits. A battery charges a capacitor to V, and does C V squared of work. The capacitor ends with half of that. The other half went into the resistor. Fine, so use a smaller resistor? Then the current is bigger, but it's over sooner. Look at the power. Tall and thin, or low and long, the two areas are equal. Half is lost, whatever you choose.",
          items: [
            { t: 'circuit', parts: [{ t: 'cell', a: [110, 260], b: [110, 400] }, { t: 'wire', a: [110, 260], b: [110, 180] }, { t: 'res', a: [110, 180], b: [370, 180] }, { t: 'wire', a: [370, 180], b: [370, 230] }, { t: 'cap', a: [370, 230], b: [370, 400] }, { t: 'wire', a: [370, 400], b: [110, 400] }], at: 0 },
            T(82, 330, '$V$', 'ink', 0, { al: 'r' }), T(240, 150, '$R$', 'ink', 0, { al: 'c' }), T(398, 315, '$C$', 'ink', 0), { t: 'flow', pts: [[110, 300], [110, 180], [370, 180], [370, 300]], speed: 60, n: 8, at: 1 },
            T(240, 432, 'battery: $CV^2$', 'gold', 1, { al: 'c' }), T(240, 469, 'capacitor: $\\tfrac12CV^2$', 'blue', 2, { al: 'c' }), T(240, 506, 'heat: $\\tfrac12CV^2$', 'rose', 3, { al: 'c' }),
            { t: 'graph', x: 540, y: 140, w: 350, h: 320, xr: [0, 2.6], yr: [0, 2.7], fns: [{ f: '2.5*exp(-5*x)', col: 'rose', fill: 'rgba(246,165,138,.28)' }, { f: 'exp(-2*x)', col: 'gold', fill: 'rgba(232,189,98,.2)' }], seq: true, at: 5, dur: 4 },
            T(555, 118, 'power in $R$', 'ink', 5), T(890, 480, 'time', 'ink', 5, { al: 'r' }), T(600, 200, 'small $R$: tall, thin', 'rose', 7), T(660, 340, 'large $R$: low, long', 'gold', 7), T(660, 262, 'equal areas', 'lime', 7.6, { al: 'l', px: 21 }) ] },
        { k: 'q', q: 'A capacitor $C$ charged to $V$ is joined through a resistor to an uncharged capacitor of $3C$. What fraction of the energy turns to heat?',
          qn: 'A capacitor C, charged to V, is joined through a resistor to an empty capacitor three times as big. What fraction of the energy turns to heat?',
          o: ['$\\tfrac14$', '$\\tfrac12$', '$\\tfrac34$', 'It depends on $R$'], c: 2, a: '$\\tfrac34$',
          w: ['Charge is kept: $CV = (C + 3C)V_f$, so $V_f = V/4$', 'Energy left: $\\tfrac12(4C)\\left(\\tfrac V4\\right)^2 = \\tfrac14$ of the start, so $\\tfrac34$ is lost', '$\\tfrac12$ belongs to a battery, or to two equal capacitors'],
          an: "Three quarters. The same charge on four C sits at a quarter of the voltage, so a quarter of the energy is left. A half is for two equal capacitors. R only sets how long it takes." },
        { k: 'draw', h: 'A circuit that rings',
          n: "Put a coil in place of the battery, and the charge sloshes back and forth, like a mass on a spring. Charge is the stretch, and current is the speed. Inductance is the mass. One over C is the stiffness. Now watch the energy. Electric, magnetic, electric, magnetic, and on every swing the resistor takes its cut.",
          items: [
            L(90, 150, 90, 250, 'ink', 1, { w: 6 }), ...spring, L(80, 230, 430, 230, 'dim', 1, { w: 2 }), ...Array.from({ length: 9 }, (_, i) => S(`${X}-28`, 178 + 6 * i, `${X}+28`, 178 + 6 * i, 'gold', 1, { w: 7 })),
            T(80, 300, '$x \\leftrightarrow q$', 'ink', 1, { px: 22 }), T(80, 345, '$v \\leftrightarrow I$', 'ink', 1, { px: 22 }), T(80, 390, '$m \\leftrightarrow L$', 'ink', 2, { px: 22 }), T(80, 448, '$k \\leftrightarrow \\dfrac1C$', 'ink', 3, { px: 22 }), T(250, 390, '$\\omega_0 = \\dfrac{1}{\\sqrt{LC}}$', 'gold', 3.4, { px: 24 }),
            L(500, 455, 900, 455, 'dim', 4), ...bar(565, EE, 'blue', 4), ...bar(700, EB, 'violet', 4), ...bar(835, EH, 'rose', 4), T(565, 500, 'electric', 'blue', 4, { al: 'c' }), T(700, 500, 'magnetic', 'violet', 4, { al: 'c' }), T(835, 500, 'heat', 'rose', 4, { al: 'c' }),
            T(700, 145, '$\\dfrac{q^2}{2C} + \\tfrac12LI^2 + \\text{heat} = \\text{constant}$', 'lime', 5, { al: 'c', px: 21 }) ] },
        { k: 'eq', h: 'How fast it dies, without solving anything', lines: ['\\frac{dW}{dt} = -\\tfrac12I_0^2R = -\\frac RL\\,W', 'W = W_0e^{-Rt/L}', 'Q = \\frac{\\omega_0L}{R} = 2\\pi\\,\\frac{\\text{energy stored}}{\\text{energy lost per swing}}', '\\text{amplitude} \\propto e^{-\\pi N/Q}\\ \\text{after } N \\text{ swings}'], box: 2, at: [0, 2, 3, 4],
          note: 'Light damping only, $Q \\gg 1$. It stops swinging at all when $R \\ge 2\\sqrt{L/C}$.',
          n: "The stored energy is a half L I nought squared. The average loss is a half I nought squared R. So the energy dies as e to the minus R t over L. The quality factor, Q, compares what's stored with what's lost: omega L over R. Amplitude dies half as fast: after N swings it's e to the minus pi N over Q." },
        { k: 'calc', h: 'Find a resistance by counting', q: 'A coil of $10\\,\\text{mH}$ rings with a $0.10\\,\\mu\\text{F}$ capacitor. On the screen, the amplitude halves in $11$ swings. Find the resistance of the circuit.',
          qn: 'A ten millihenry coil rings with a zero point one microfarad capacitor. On the screen, the amplitude halves in eleven swings. Find the resistance of the circuit.',
          fig: [{ t: 'graph', x: 590, y: 170, w: 310, h: 260, xr: [0, 11.5], yr: [-1.1, 1.1], fns: [{ f: 'exp(-0.063013*x)*cos(6.28319*x)', col: 'blue', w: 2 }, { f: 'exp(-0.063013*x)', col: 'gold', dash: [6, 5], w: 2 }], yt: [[0.5, '½'], [1, '1']] }, T(905, 450, 'swings', 'ink', 0, { al: 'r', px: 18 }), T(745, 140, 'half the height after $11$', 'gold', 0, { al: 'c', px: 18 })].map(st),
          steps: [
            { s: '$e^{-11\\pi/Q} = \\tfrac12$, so $Q = \\dfrac{11\\pi}{\\ln2} = 49.9$', why: 'amplitude, so $\\pi N/Q$, not $2\\pi N/Q$', n: 'Amplitude halves, so eleven pi over Q is the log of two. Q is forty nine point nine.' },
            { s: '$\\omega_0 = \\dfrac{1}{\\sqrt{LC}} = \\dfrac{1}{\\sqrt{10^{-2}\\times10^{-7}}} = 3.16\\times10^4\\,\\text{rad s}^{-1}$', why: 'damping this light barely shifts it', n: 'Omega nought is one over root L C: three point one six times ten to the four.' },
            { s: '$R = \\dfrac{\\omega_0L}{Q} = \\dfrac{316}{49.9} = 6.3\\,\\Omega$', why: 'from $Q = \\omega_0L/R$', n: "So R is three hundred and sixteen over forty nine point nine: six point three ohms. You measured it by counting. Mix up energy and amplitude, and you'd say three point two." } ] },
      ] },

      { t: 'Make the electric field vanish', sub: 'Crossed fields from a moving frame', s: [
        { k: 'draw', h: 'Ride along at E over B',
          n: "Last swap. E points up, B comes out of the board, and a charge starts from rest. Now run alongside, to the right, at E over B. In your frame that motion through B makes a new field that cancels E completely. Only B is left. And a charge in a B field does one thing: it goes round. Step back into the lab, and the circle is carried along. That's the cycloid.",
          items: [
            { t: 'bfield', x: 60, y: 104, w: 840, h: 420, dir: 'out', step: 60, col: 'rgba(201,180,255,.45)', at: 1 }, Q(480, 300, 1, 1, { until: 2 }), A(84, 500, 84, 330, 'lime', 1, { w: 4, until: 3 }), T(100, 345, '$\\vec E$', 'lime', 1, { until: 3 }), T(884, 505, '$\\vec B$ out of the board', 'violet', 1, { al: 'r' }),
            T(480, 128, 'riding along at $u = \\dfrac EB$', 'gold', 2, { al: 'c' }), { t: 'particle', x: 480, y: 222, r: 58, q: 1, dir: 'out', w: W0, a0: -PI / 2, labels: true, at: 5 }, A(440, 250, 440, 172, 'lime', 3, { w: 4, until: 5 }), T(428, 190, '$\\vec E$', 'lime', 3, { al: 'r', until: 5 }), A(520, 172, 520, 250, 'violet', 3, { w: 4, until: 5 }), T(534, 235, '$\\vec u\\times\\vec B$', 'violet', 3, { until: 5 }), T(620, 205, 'only $\\vec B$: a circle', 'violet', 4),
            D(60, 318, 900, 318, 'dim', 6), T(480, 342, 'in the lab', 'gold', 6, { al: 'c' }), { t: 'path', pts: cyc(130, 480, 54, -1, 4 * PI), col: 'gold2', w: 2, dash: [6, 6], at: 6, dur: 3 }, { t: 'mover', x: `130+54*(${W0}*${TT}-sin(${W0}*${TT}))`, y: `480-54*(1-cos(${W0}*${TT}))`, q: 1, r: 11, at: 6 },
            A(590, 400, 700, 400, 'gold', 6.5, { w: 3 }), T(645, 424, '$u$', 'gold', 6.5, { al: 'c' }) ] },
        { k: 'eq', h: 'Which frame, and how big a circle?', lines: ["\\vec v = \\vec u + {\\vec v}^{\\,\\prime} \\;\\Rightarrow\\; \\vec F = q(\\vec E + \\vec u\\times\\vec B) + q\\,{\\vec v}^{\\,\\prime}\\times\\vec B", '\\vec u = \\frac{\\vec E\\times\\vec B}{B^2}, \\qquad u = \\frac EB', 'R = \\frac{mu}{qB} = \\frac{mE}{qB^2}'], box: 1, at: [0, 1, 3],
          note: 'From rest: highest point $2R$, top speed $2u$. Needs $E/B \\ll c$.',
          n: "Split the velocity into u, plus the rest. Choose u as E cross B over B squared, and the first bracket is zero. There's no charge in it, and no mass. Starting from rest, you see it moving backwards at u, so the circle has radius m u over q B. It never gets further than two R from where it began." },
        { k: 'draw', h: 'Three starts, one drift',
          n: "Throw it in differently, and only the circle changes. Start at exactly E over B, and there's no circle: a straight line, the velocity selector. Start at half that, and it ripples. Start at three times that, and it loops. Now watch the line, sliding along at E over B. They all keep up with it on average.",
          items: [
            T(40, 130, '$v_0 = u$', 'gold', 1), T(40, 232, '$v_0 = \\tfrac12u$', 'gold', 2), T(40, 375, '$v_0 = 3u$', 'gold', 3), ...lane(130, 0, 1, 'gold2'), ...lane(250, -.5, 2, 'blue'), ...lane(375, 2, 3, 'rose'),
            S(`150+22*${PH}`, 104, `150+22*${PH}`, 505, 'lime', 3.5, { w: 2 }), T(300, 502, 'the line moves at $u = \\dfrac EB$', 'lime', 4, { al: 'c' }) ] },
        { k: 'q', q: 'A proton and an electron are released from rest at the same place in the same crossed fields. Averaged over time, they drift',
          qn: 'A proton and an electron are let go from rest, in the same crossed fields. Averaged over time, how do they drift?',
          o: ['in opposite directions', 'the same way, the electron faster', 'the same way, at the same speed', 'the same way, the proton faster'], c: 2, a: 'The same way, at the same speed $E/B$',
          w: ['$\\vec u = \\vec E\\times\\vec B/B^2$ has no $q$ and no $m$', 'The circles differ: $R = mE/(qB^2)$ is $1836$ times bigger for the proton', 'Flip $q$ and the electric push flips, but so does the way it circles'],
          an: "The same way, at the same speed. The drift has no charge and no mass in it. Only the circles differ: the proton's is eighteen hundred times bigger. Opposite directions forgets that the turning flips too." },
        { k: 'tip', oly: true, h: 'Any steady push will do', p: 'Replace $q\\vec E$ by a force $\\vec F \\perp \\vec B$: the drift is $\\vec v_d = \\dfrac{\\vec F\\times\\vec B}{qB^2}$. For gravity, $F = mg$: now $q$ and $m$ stay in, so ions and electrons go opposite ways and a current flows.',
          n: "Put any steady force in place of q E, and the drift is F cross B over q B squared. Try gravity. Now the charge doesn't cancel. So ions and electrons drift opposite ways, and a current flows, out of nothing but weight." },
      ] },

      { t: 'Put it together', sub: 'One full question', s: [
        { k: 'xq', ctx: 'Electrons leave a flat cathode at rest. An anode $5.0\\,\\text{mm}$ away is at $+500\\,\\text{V}$, and a uniform field $B$ runs parallel to the plates. ($e = 1.60\\times10^{-19}\\,\\text{C}$, $m_e = 9.11\\times10^{-31}\\,\\text{kg}$)',
          ctxn: 'Electrons leave a flat cathode at rest. An anode five millimetres away is at plus five hundred volts. A uniform magnetic field runs parallel to the plates.',
          parts: [
            { q: 'For $B = 0.020\\,\\text{T}$, find the drift speed of the electrons, and check that it is small beside $c$.', qn: 'For a field of zero point zero two zero tesla, find the drift speed, and check that it is small beside c.', m: 2,
              a: ['M1 $E = \\dfrac Vd = 1.0\\times10^5\\,\\text{V m}^{-1}$ and $u = \\dfrac EB$', 'A1 $u = 5.0\\times10^6\\,\\text{m s}^{-1}$, under $2\\%$ of $c$'],
              an: 'V over d is ten to the five volts per metre. Over B, that gives five times ten to the six metres per second, under two percent of c.' },
            { q: 'Explain the path in a frame moving at $u$, and show that no electron reaches the anode.', qn: 'Explain the path, using a frame moving at u, and show that no electron reaches the anode.', m: 4,
              a: ['B1 In that frame $\\vec E + \\vec u\\times\\vec B = 0$, so only $\\vec B$ acts', 'B1 The electron starts at speed $u$, so it moves in a circle, carried along at $u$ in the lab', 'M1 Furthest distance $2R = \\dfrac{2m_eE}{eB^2}$', 'A1 $2R = 2.8\\,\\text{mm} < 5.0\\,\\text{mm}$: none arrive'],
              w: 'Compare $2R$, not $R$, with the gap.', an: 'One mark for no electric field in that frame, and one for the circle, at speed u. It gets two R away, two point eight millimetres. The gap is five, so none arrive.' },
            { q: 'Find the smallest $B$ that stops the current.', qn: 'Find the smallest B that stops the current.', m: 3,
              a: ['M1 Just touching: $\\dfrac{2m_eE}{eB^2} = d$ with $E = \\dfrac Vd$', 'M1 $B = \\dfrac1d\\sqrt{\\dfrac{2m_eV}{e}}$', 'A1 $B = 1.5\\times10^{-2}\\,\\text{T}$'],
              an: 'Now two R just equals d. With E as V over d, B is one over d, times the root of two m V over e. Fifteen millitesla.' } ] },
        { k: 'sum', p: ['Symmetry first, then Gauss or Ampère; a hole is an opposite charge or current', 'A charge never pushes itself: $p = \\dfrac{\\sigma^2}{2\\varepsilon_0}$', 'Images work because only one answer fits; the work is half the pair\'s energy', 'Charging from a battery loses $\\tfrac12CV^2$ for every $R$; $Q = \\dfrac{\\omega_0L}{R}$', 'Move at $\\vec E\\times\\vec B/B^2$ and $\\vec E$ is gone'],
          n: "So when a problem looks impossible, ask what you could swap it for. A hole becomes a minus charge. A sheet of metal becomes one charge. A nasty equation becomes an energy balance. Two fields become one, if you run at the right speed. The lectures add cables, solenoids, the Hall effect and mass spectrometers." },
      ] },
    ],
  });
})();
