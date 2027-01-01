// Calculus 3, topic 1: Vectors and the geometry of space. One long lesson for the whole topic (format: beyond/FORMAT.md section 7).
// Colours: the first vector gold, the second blue, a shadow lime, a perpendicular (normal) violet, something wrong or missing red.
(function () {
  const PI = Math.PI;
  const seg = (x1, y1, x2, y2, col, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, w: 2.4 }, o);
  const arr = (x1, y1, x2, y2, col, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, w: 3.6 }, o);
  const dash = (x1, y1, x2, y2, col, o) => seg(x1, y1, x2, y2, col, Object.assign({ w: 1.8, dash: [7, 6] }, o));
  const say = (x, y, s, o) => Object.assign({ t: 'text', x, y, s, px: 20 }, o);
  const dot = (x, y, col, o) => Object.assign({ t: 'circle', x, y, r: 7, fill: col, col }, o);
  const L = { dur: 0.01 };   // things that move are there at once
  // a smooth 0 to 1 between a and a + d seconds
  const go = (a, d) => { const u = `((t-${a})/${d})`, s = `((abs(${u})-abs(${u}-1)+1)/2)`; return `(${s}^2*(3-2*${s}))`; };
  // space seen from a fixed place, as in the space3 pictures: a point (numbers, or expressions in t) to the board
  const eye = (ox, oy, S, yaw, pit) => {
    const c = Math.cos(yaw), s = Math.sin(yaw), cp = Math.cos(pit), sp = Math.sin(pit), f = v => +v.toFixed(5);
    const P = p => p.every(v => typeof v === 'number') ? [ox + (p[0] * c - p[1] * s) * S, oy - (p[2] * cp + (p[0] * s + p[1] * c) * sp) * S]
      : [`(${ox}+${f(S * c)}*(${p[0]})-${f(S * s)}*(${p[1]}))`, `(${oy}-${f(S * cp)}*(${p[2]})-${f(S * s * sp)}*(${p[0]})-${f(S * c * sp)}*(${p[1]}))`];
    return { P, seg: (p, q, col, o) => seg(...P(p), ...P(q), col, o), arr: (p, q, col, o) => arr(...P(p), ...P(q), col, o), dash: (p, q, col, o) => dash(...P(p), ...P(q), col, o),
      dot: (p, col, o) => dot(...P(p), col, o), mover: (p, col, o) => { const [x, y] = P(p); return Object.assign({ t: 'mover', x, y, r: 8, col }, o); }, say: (p, s, o, dx, dy) => { const [x, y] = P(p); return say(x + (dx || 0), y + (dy || 0), s, o); },
      poly: (pts, fill, o) => Object.assign({ t: 'path', pts: pts.map(P), close: true, fill, col: 'dim', w: 1.4 }, o), ring: (r, z, col, o) => Object.assign({ t: 'path', pts: Array.from({ length: 73 }, (_, i) => P([r * Math.cos(i / 72 * 2 * PI), r * Math.sin(i / 72 * 2 * PI), z])), col, w: 3 }, o),
      axes: (n, o) => [[[n, 0, 0], '$x$'], [[0, n, 0], '$y$'], [[0, 0, n], '$z$']].flatMap(([p, s]) => [arr(...P([0, 0, 0]), ...P(p), 'dim', Object.assign({ w: 1.6 }, o)), say(...P(p.map(v => v * 1.09)), s, Object.assign({ al: 'c', col: 'dim' }, o))]) };
  };
  const GOLD = 'rgba(245,205,110,.22)', BLUE = 'rgba(120,190,255,.20)', VIO = 'rgba(190,160,255,.18)', LIME = 'rgba(200,235,120,.18)';
  const N = Array.from({ length: 28 }, (_, i) => i / 28 * 2 * PI);

  // the two hoops and their strings
  const tw = eye(330, 320, 150, -0.4, 0.3), TWIST = `(1.75*${go(0.3, 5)})`, string = (a, f) => [[Math.cos(a), Math.sin(a), -1.12], [`cos(${a.toFixed(4)}+${f})`, `sin(${a.toFixed(4)}+${f})`, 1.12]];
  const bx = eye(210, 430, 46, -0.5, 0.35), B = [2, 3, 6];
  const SL = `(150-150*cos(0.7*t))`, SLY = `(-60*sin(0.7*t))`;
  // the shadow of v on the line of u
  const OX = 330, OY = 340, AN = '(1.5708-1.35*cos(0.5*t))', VX = `(${OX}+210*cos(${AN}))`, VY = `(${OY}-210*sin(${AN}))`;
  // the cross product: v turns in the floor, the third vector grows, shrinks and turns over
  const cr = eye(270, 310, 104, -1.1, 0.5), CA = '(0.6+0.35*t)', vt = [`(1.55*cos(${CA}))`, `(1.55*sin(${CA}))`, 0], U = [1.7, 0, 0], up = k => [`(${(1.7 * k).toFixed(3)}+1.55*cos(${CA}))`, `(1.55*sin(${CA}))`, 0];
  const ln = eye(235, 330, 74, -0.62, 0.42), pn = eye(690, 318, 74, -0.62, 0.42);
  const e1 = [0.8660, 0, -0.5], e2 = [0, 1, 0], nn = [0.5, 0, 0.8660], on = (a, r) => [0, 1, 2].map(i => `(${(r * e1[i]).toFixed(4)}*cos(${a})+${(r * e2[i]).toFixed(4)}*sin(${a}))`), pl = (a, b) => [0, 1, 2].map(i => a * e1[i] + b * e2[i]);
  // two lines seen from above, then from the side: p is how far we look down
  const SKX = Math.cos(0.3), SKY = Math.sin(0.3), skew = (col, z, [a, b], p, o) => { const X = 92 * 2.1 * (a * SKX - b * SKY), Y = 2.1 * (a * SKY + b * SKX), y = k => `(325-92*(${z}*cos(${p})+${(k * Y).toFixed(4)}*sin(${p})))`; return seg(330 - X, y(-1), 330 + X, y(1), col, Object.assign({}, o, typeof p === 'number' ? {} : L)); };
  const skewDot = (col, z, p, o) => Object.assign({ t: 'mover', x: 330, y: `(325-92*${z}*cos(${p}))`, r: 6, col }, o);
  const tri = eye(725, 410, 88, -0.62, 0.42), A3 = [0, 0, 0], B3 = [2, -1, 1], C3 = [1, 2, 2];
  const pr = eye(770, 385, 40, -2.4, 0.35);
  // the unit cube carried to a leaning box
  const mb = eye(150, 410, 112, -0.62, 0.42), K = go(0.4, 4), COL = [[1.6, 0, 0], [0.5, 1.5, 0], [0.4, 0.3, 1.5]], mix = c => [0, 1, 2].map(i => { const a = c[i], b = c[0] * COL[0][i] + c[1] * COL[1][i] + c[2] * COL[2][i]; return `(${a}+${(b - a).toFixed(4)}*${K})`; });
  const CUBE = []; [[0, 0], [0, 1], [1, 0], [1, 1]].forEach(([p, q]) => CUBE.push([[0, p, q], [1, p, q]], [[p, 0, q], [p, 1, q]], [[p, q, 0], [p, q, 1]]));
  // x squared + y squared - z squared = k, with k sliding from 1 to -1
  const hy = eye(300, 318, 74, -0.5, 0.3), Q = Array.from({ length: 29 }, (_, i) => i / 28 * 2 * PI), LEV = [-2.15, -1.65, -1.2, -0.6, 0, 0.6, 1.2, 1.65, 2.15], rad = (z, k) => `sqrt((${k}+${(z * z).toFixed(4)}+abs(${k}+${(z * z).toFixed(4)}))/2)`;
  const KS = [[`(1-${go(0.2, 3)})`, 5, 7], [`(0-${go(0.2, 3)})`, 7, undefined]];
  const fam = KS.flatMap(([k, at, until]) => LEV.flatMap(z => Q.slice(0, 28).map((a, i) => { const q = Q[i + 1], r = rad(z, k); return hy.seg([`(${r}*${Math.cos(a).toFixed(4)})`, `(${r}*${Math.sin(a).toFixed(4)})`, z], [`(${r}*${Math.cos(q).toFixed(4)})`, `(${r}*${Math.sin(q).toFixed(4)})`, z], 'gold', { w: 2, at, until, dur: 0.01 }); })));
  const ru = eye(300, 318, 86, -0.5, 0.3), TR = '(1.75*sin(0.7*t))', rule = (a, s, h) => [[Math.cos(a) + h * Math.sin(a), Math.sin(a) - h * Math.cos(a), -s * h], [Math.cos(a) - h * Math.sin(a), Math.sin(a) + h * Math.cos(a), s * h]];

  BVL.add('calc3-t1', {
    title: 'Vectors and the geometry of space',
    intro: 'A cooling tower curves like a vase, yet it can be built from perfectly straight beams. This lesson gives you the two products that answer almost every question about space, and ends by proving that in one line.',
    chapters: [
      { t: 'Straight lines, curved tower', sub: 'Twist two hoops', s: [
        { k: 'draw', h: 'Nothing here is bent',
          n: 'Two hoops, one above the other, joined by straight strings. It is a pipe. Now hold the bottom hoop, and twist the top one. Watch the waist. It curves in like a vase, but every string is still dead straight. Cooling towers have this shape, so you can build one out of straight beams. But how can a surface be curved, and be made of nothing but lines? By the end you can prove it, in one line.',
          items: [
            tw.ring(1, -1.12, 'blue', { at: 0 }), tw.ring(1, 1.12, 'blue', { at: 0.3 }), ...N.map((a, i) => tw.seg(...string(a, '0*t'), 'gold', { w: 2, at: 0.6 + i * 0.01, until: 2 })), ...N.map(a => tw.seg(...string(a, TWIST), 'gold', { w: 2, at: 2, dur: 0.01 })),
            say(620, 200, 'a pipe', { px: 24, at: 1, until: 2 }), say(620, 200, 'twist the top', { px: 24, col: 'blue', at: 2 }), say(620, 265, 'the waist pulls in', { px: 24, at: 3.3 }), say(620, 330, 'every string straight', { px: 22, col: 'gold', at: 4.4 }), say(620, 420, 'How?', { px: 34, col: 'lime', at: 6 }) ] },
        { k: 'pts', h: 'By the end you can', at: [0, 1, 2, 3],
          p: ['Measure any length, angle or area in space', 'Write down any line or plane, and say how far apart they are', 'Tell when three planes meet in a point', 'Name a curved surface by slicing it'],
          n: 'Lengths and angles first. Then lines and planes. Then three planes at once. Then curved surfaces. And nearly all of it comes from two ways to multiply arrows.' },
      ] },

      { t: 'Points and arrows', sub: 'Coordinates, distance, vectors', s: [
        { k: 'draw', h: 'Pythagoras, twice',
          n: 'Name a point in space with three numbers. Two along x, three along y, six up. How far is that from the start? Go across the floor first. Pythagoras: two squared plus three squared is thirteen. Now stand that diagonal up against the height. It is another right angle. So Pythagoras again: thirteen plus thirty six is forty nine. The distance is seven. Square each difference, add, take the root.',
          items: [
            ...bx.axes(7.2, { at: 0 }).slice(0, 4), arr(...bx.P([0, 0, 0]), ...bx.P([0, 0, 7.2]), 'dim', { w: 1.6, at: 0 }), bx.say([0, 0, 7.2], '$z$', { col: 'dim', at: 0 }, 12, 4),
            bx.seg([0, 0, 0], [2, 0, 0], 'gold', { w: 5, at: 1 }), bx.say([1, 0, 0], '$2$', { al: 'c', px: 24, col: 'gold', at: 1 }, -12, 22), bx.seg([2, 0, 0], [2, 3, 0], 'gold', { w: 5, at: 1.3 }), bx.say([2, 1.5, 0], '$3$', { al: 'c', px: 24, col: 'gold', at: 1.3 }, 16, 20), bx.seg([2, 3, 0], B, 'gold', { w: 5, at: 1.6 }), bx.say([2, 3, 3], '$6$', { px: 24, col: 'gold', at: 1.6 }, 14, 0),
            ...[[[0, 3, 0], [2, 3, 0]], [[0, 0, 0], [0, 3, 0]], [[0, 3, 0], [0, 3, 6]], [[0, 3, 6], B], [[2, 0, 0], [2, 0, 6]], [[2, 0, 6], B], [[0, 0, 6], [2, 0, 6]], [[0, 0, 6], [0, 3, 6]]].map(([p, q]) => bx.dash(p, q, 'dim', { w: 1.3, at: 1.8 })), bx.dot(B, 'violet', { r: 8, at: 2 }), bx.say(B, '$(2,3,6)$', { px: 22, col: 'violet', at: 2 }, 14, -12),
            bx.seg([0, 0, 0], [2, 3, 0], 'blue', { w: 4, at: 3 }), say(570, 210, '$2^2+3^2=13$', { px: 25, col: 'blue', at: 4 }), bx.seg([0, 0, 0], B, 'violet', { w: 4, at: 5 }), bx.mover([`(2*(0.5-0.5*cos(0.8*t)))`, `(3*(0.5-0.5*cos(0.8*t)))`, `(6*(0.5-0.5*cos(0.8*t)))`], 'violet', { at: 6 }), say(570, 275, '$13+6^2=49$', { px: 25, col: 'violet', at: 7 }), say(570, 340, 'distance $7$', { px: 27, col: 'lime', at: 8 }), say(560, 430, '$\\sqrt{(\\Delta x)^2+(\\Delta y)^2+(\\Delta z)^2}$', { px: 20, at: 9 }) ] },
        { k: 'draw', h: 'A vector is a move, not a place',
          n: 'Now arrows. To get from P to Q, take the numbers of Q and subtract the numbers of P. Head minus tail. Slide that arrow wherever you like. Its numbers do not change, because it says how to move, not where you are. To add two arrows, do one move, then the other. So the numbers add. Three times an arrow goes three times as far. Divide an arrow by its own length, and only the direction is left.',
          items: [
            dot(110, 300, 'dim', { at: 1 }), say(100, 326, '$P\\,(1,2)$', { at: 1 }), dot(260, 200, 'dim', { at: 1 }), say(275, 196, '$Q\\,(4,4)$', { at: 1 }), arr(110, 300, 260, 200, 'gold', { at: 1.4 }), say(110, 138, '$\\overrightarrow{PQ}=\\langle4-1,\\;4-2\\rangle=\\langle3,2\\rangle$', { px: 22, col: 'gold', at: 2 }),
            arr(`130+${SL}`, `450+${SLY}`, `280+${SL}`, `350+${SLY}`, 'gold2', Object.assign({ at: 3 }, L)), say(290, 505, 'still $\\langle3,2\\rangle$', { al: 'c', px: 22, col: 'gold2', at: 4 }),
            arr(600, 430, 750, 330, 'gold', { at: 5 }), say(705, 396, '$\\mathbf u$', { px: 25, al: 'l', col: 'gold', at: 5 }), arr(750, 330, 800, 180, 'blue', { at: 5.5 }), say(795, 265, '$\\mathbf v$', { px: 25, col: 'blue', at: 5.5 }), arr(600, 430, 800, 180, 'lime', { at: 6 }), say(672, 270, '$\\mathbf u+\\mathbf v$', { px: 24, al: 'r', col: 'lime', at: 6 }),
            say(740, 448, '$|3\\mathbf u|=3|\\mathbf u|$', { al: 'c', px: 23, at: 7 }), say(740, 498, 'direction: $\\hat{\\mathbf u}=\\dfrac{\\mathbf u}{|\\mathbf u|}$', { al: 'c', px: 23, at: 8 }) ] },
        { k: 'q', q: 'The radius of the sphere $x^2+y^2+z^2-4x+6y-8z+4=0$ is', qn: 'A sphere has the equation x squared plus y squared plus z squared, minus four x, plus six y, minus eight z, plus four, equals nought. What is its radius?',
          o: ['$2$', '$5$', '$25$', '$\\sqrt{33}$'], c: 1, a: '$(x-2)^2+(y+3)^2+(z-4)^2=25$, so $r=5$',
          w: ['Complete three squares: $4+9+16-4=25=r^2$', 'C forgot the root; D moved the $4$ across with the wrong sign', 'The centre is $(2,-3,4)$: the signs turn over'],
          an: 'Five. A sphere is just every point at one distance from the centre, so complete the square three times. Four plus nine plus sixteen, minus four, is twenty five. And that is the radius squared. Root thirty three added the four instead of taking it away.' },
      ] },

      { t: 'How much do they agree?', sub: 'The dot product is a shadow', s: [
        { k: 'draw', h: 'The shadow of one arrow on another',
          n: 'Here is the first way to multiply. Shine a light straight down on the line of u. The arrow v casts a shadow there. Turn v, and the shadow shrinks. At a right angle it is nought. Past that, it points backwards. Now multiply the shadow by the length of u. That number is u dot v. Positive, they agree. Negative, they pull against each other. Nought means perpendicular, and that is the best test you will ever have for a right angle.',
          items: [
            seg(80, OY, 600, OY, 'dim', { w: 1.6, at: 1 }), arr(OX, OY, OX + 150, OY, 'gold', { at: 1, w: 4.5 }), say(OX + 165, OY - 24, '$\\mathbf u$', { px: 26, col: 'gold', at: 1 }), ...[150, 210, 270, 330, 390, 450, 510].map(x => arr(x, 112, x, 138, 'dim', { w: 1.6, at: 1.4 })), say(84, 158, 'light', { col: 'dim', at: 1.4 }),
            arr(OX, OY, VX, VY, 'blue', Object.assign({ at: 2, w: 4.5 }, L)), dash(VX, VY, VX, OY, 'dim', Object.assign({ at: 2 }, L)), seg(OX, OY + 12, VX, OY + 12, 'lime', Object.assign({ at: 2, w: 8 }, L)), { t: 'mover', x: VX, y: VY, r: 6, col: 'blue', at: 2 },
            say(OX, OY + 50, 'shadow $=|\\mathbf v|\\cos\\theta$', { al: 'c', px: 23, col: 'lime', at: 3 }), say(OX, OY + 105, '$\\mathbf v$ turns', { al: 'c', px: 22, col: 'blue', at: 3 }),
            say(610, 180, '$\\mathbf u\\cdot\\mathbf v=|\\mathbf u|\\times$ shadow', { px: 22, at: 7 }), say(650, 250, '$+$: they agree', { px: 22, col: 'lime', at: 8 }), say(650, 300, '$-$: they pull apart', { px: 22, col: 'red', at: 9 }), say(650, 350, '$0$: a right angle', { px: 22, col: 'violet', at: 10 }) ] },
        { k: 'eq', h: 'One number, two ways', at: [1, 2, 4],
          lines: ['\\mathbf u\\cdot\\mathbf v=u_1v_1+u_2v_2+u_3v_3', '\\mathbf u\\cdot\\mathbf v=|\\mathbf u|\\,|\\mathbf v|\\cos\\theta', '\\cos\\theta=\\frac{\\mathbf u\\cdot\\mathbf v}{|\\mathbf u|\\,|\\mathbf v|}'], box: 2,
          note: 'Why equal? Expand $|\\mathbf u-\\mathbf v|^2$, and compare it with the cosine rule.',
          n: 'And it is absurdly easy to work out. Multiply matching numbers, and add. The cosine rule says that is the same as length, times length, times cosine. So you can find an angle in space without drawing it. Divide by both lengths, and there is the cosine.' },
        { k: 'calc', h: 'Along, and across', q: 'Split $\\mathbf v=\\langle3,4,5\\rangle$ into a part along $\\mathbf u=\\langle1,2,2\\rangle$ and a part across it.', qn: 'Split the vector three, four, five into a part along one, two, two, and a part across it.',
          fig: [arr(600, 430, 860, 250, 'gold', { w: 3 }), say(872, 240, '$\\mathbf u$', { px: 24, col: 'gold' }), arr(600, 430, 720, 210, 'blue'), say(700, 195, '$\\mathbf v$', { px: 24, col: 'blue' }), arr(600, 430, 765.2, 315.6, 'lime', { step: 1, w: 5 }), say(715, 385, '$7$', { px: 26, col: 'lime', step: 0 }), arr(765.2, 315.6, 720, 210, 'violet', { step: 2, w: 4 }), say(758, 255, 'across', { px: 21, col: 'violet', step: 2 })],
          steps: [
            { s: 'Shadow $=\\dfrac{\\mathbf u\\cdot\\mathbf v}{|\\mathbf u|}=\\dfrac{3+8+10}{3}=7$', why: '$|\\mathbf u|=\\sqrt{1+4+4}=3$', n: 'The shadow first. u dot v is three, plus eight, plus ten: twenty one. u has length three. So the shadow is seven long.' },
            { s: 'Along: $\\;7\\cdot\\dfrac{\\mathbf u}3=\\left\\langle\\frac73,\\frac{14}3,\\frac{14}3\\right\\rangle$', why: 'length times pure direction', n: 'Make it an arrow: seven, times the pure direction of u.' },
            { s: 'Across: $\\;\\mathbf v-\\text{along}=\\left\\langle\\frac23,-\\frac23,\\frac13\\right\\rangle$', why: 'whatever is left over', n: 'Whatever is left over goes across. Its length is one.' },
            { s: 'Check: $\\;\\frac23-\\frac43+\\frac23=0$, and $7^2+1^2=50=|\\mathbf v|^2$', why: 'the dot product tests the right angle', n: 'Dot it with u, and you get nought. So it really is at right angles. And forty nine plus one is fifty, which is the length of v squared.' } ] },
        { k: 'tip', more: true, h: 'A shadow is never longer than the arrow', p: '$|\\mathbf u\\cdot\\mathbf v|\\le|\\mathbf u|\\,|\\mathbf v|$: the Cauchy–Schwarz inequality. It holds for lists of any length, so lists have angles too. The correlation of two sets of data is the cosine of an angle.',
          n: 'Going further: a shadow is never longer than its arrow. That is the Cauchy Schwarz inequality, and it holds for lists of a thousand numbers. So lists have angles too. In statistics, correlation is one of those cosines.' },
      ] },

      { t: 'A third direction', sub: 'The cross product', s: [
        { k: 'draw', h: 'Out of the floor',
          n: 'The second way to multiply gives an arrow back. Lay u and v on the floor. They span a parallelogram. Their cross product stands straight up from it, at right angles to both. Its length is the area. So turn v. The area grows, and the arrow grows. When v lines up with u, the area is nought, and the arrow is gone. Keep turning, and it points down. Curl your right hand from u to v: your thumb shows which way.',
          items: [
            cr.poly([[-1.65, -1.65, 0], [3.35, -1.65, 0], [3.35, 1.65, 0], [-1.65, 1.65, 0]], 'rgba(160,190,170,.06)', { at: 1 }), cr.arr([0, 0, 0], U, 'gold', { at: 1, w: 4.5 }), cr.say(U, '$\\mathbf u$', { px: 26, col: 'gold', at: 1 }, -14, 24), cr.say([1.55 * Math.cos(0.6), 1.55 * Math.sin(0.6), 0], '$\\mathbf v$', { px: 26, col: 'blue', at: 1, until: 5 }, 14, -14),
            ...[[1, 5], [5, undefined]].flatMap(([at, until]) => { const z = at < 5, V = z ? [1.55 * Math.cos(0.6), 1.55 * Math.sin(0.6), 0] : vt, W = k => z ? [1.7 * k + V[0], V[1], 0] : up(k); return [cr.arr([0, 0, 0], V, 'blue', Object.assign({ at, until, w: 4.5 }, z ? {} : L)), ...[0.2, 0.4, 0.6, 0.8].map(k => cr.seg([1.7 * k, 0, 0], W(k), 'lime', Object.assign({ at: z ? 2 : at, until, w: 1.4 }, L))), cr.seg(U, W(1), 'lime', Object.assign({ at: z ? 2 : at, until }, L)), cr.seg(V, W(1), 'lime', Object.assign({ at: z ? 2 : at, until }, L)), z ? cr.arr([0, 0, 0], [0, 0, 1.6 * Math.sin(0.6)], 'violet', { at: 3, until, w: 5 }) : cr.arr([0, 0, 0], [0, 0, `(1.6*sin(${CA}))`], 'violet', Object.assign({ at, w: 5 }, L))]; }),
            say(600, 180, '$\\mathbf u\\times\\mathbf v$', { px: 30, col: 'violet', at: 3 }), say(600, 240, 'at right angles to both', { px: 22, at: 3.5 }), say(600, 300, 'length $=$ area', { px: 24, col: 'lime', at: 4 }), say(600, 345, '$=|\\mathbf u|\\,|\\mathbf v|\\sin\\theta$', { px: 24, col: 'lime', at: 4.5 }), say(600, 425, '$\\mathbf v\\times\\mathbf u=-\\,\\mathbf u\\times\\mathbf v$', { px: 23, col: 'red', at: 8 }) ] },
        { k: 'eq', h: 'How to work it out', at: [0, 2],
          lines: ['\\mathbf u\\times\\mathbf v=\\begin{vmatrix}\\mathbf i&\\mathbf j&\\mathbf k\\\\u_1&u_2&u_3\\\\v_1&v_2&v_3\\end{vmatrix}', '=\\left\\langle u_2v_3-u_3v_2,\\;\\;u_3v_1-u_1v_3,\\;\\;u_1v_2-u_2v_1\\right\\rangle'], box: 1,
          note: 'Order matters in the middle: $u_3v_1$ comes first.',
          n: 'To work it out, write the two arrows as rows. For each answer, cover that column, and cross multiply what is left. First times last, minus the other pair. But the middle one goes the other way round. That flip is where most people slip. So always dot your answer with both arrows. You must get nought, twice.' },
        { k: 'calc', h: 'Three points, one plane', q: 'Find the area of the triangle $A(1,2,0)$, $B(3,1,1)$, $C(2,4,2)$, and the plane it lies in.', qn: 'A is at one, two, nought. B is at three, one, one. C is at two, four, two. Find the area of the triangle, and the plane it lies in.',
          fig: [tri.poly([A3, B3, C3], GOLD), ...[[A3, '$A$', -22, 6], [B3, '$B$', 8, 20], [C3, '$C$', -30, -14]].flatMap(([p, s, dx, dy]) => [tri.dot(p, 'ink', { r: 5 }), tri.say(p, s, { px: 22 }, dx, dy)]), tri.arr(A3, B3, 'gold', { step: 0 }), tri.arr(A3, C3, 'blue', { step: 0 }), tri.arr(A3, [A3[0] - 4 * 0.33, A3[1] - 3 * 0.33, 5 * 0.33], 'violet', { step: 1 }), tri.say([A3[0] - 4 * 0.33, A3[1] - 3 * 0.33, 5 * 0.33], '$\\mathbf n$', { px: 25, col: 'violet', step: 1 }, 2, -22)],
          steps: [
            { s: '$\\overrightarrow{AB}=\\langle2,-1,1\\rangle$, $\\;\\overrightarrow{AC}=\\langle1,2,2\\rangle$', why: 'head minus tail, both from $A$', n: 'Two sides, both starting at A. Two, minus one, one. And one, two, two.' },
            { s: '$\\mathbf n=\\langle-2-2,\\;1-4,\\;4+1\\rangle=\\langle-4,-3,5\\rangle$', why: 'check: $-8+3+5=0$, $\\;-4-6+10=0$', n: 'Cross them. Minus four, minus three, five. Dot it with each side: nought, and nought. Good.' },
            { s: 'Area $=\\frac12|\\mathbf n|=\\frac12\\sqrt{50}\\approx3.54$', why: 'a triangle is half the parallelogram', n: 'Its length is root fifty, and that is the whole parallelogram. The triangle is half: three point five four.' },
            { s: 'Plane: $\\;4x+3y-5z=10$', why: '$\\mathbf n$ gives the coefficients; put in $A$ for the $10$', n: 'And the same arrow gives the plane. Its numbers are the coefficients. Flip the signs, put A in, and you get ten. B and C give ten as well.' } ] },
        { k: 'q', q: '$|\\mathbf u|=3$, $|\\mathbf v|=4$ and $\\mathbf u\\cdot\\mathbf v=6$. Then $|\\mathbf u\\times\\mathbf v|$ is', qn: 'u has length three, v has length four, and u dot v is six. How long is u cross v?',
          o: ['$6$', '$6\\sqrt3$', '$12$', '$0$'], c: 1, a: '$3\\cdot4\\cdot\\sin60^\\circ=6\\sqrt3\\approx10.4$',
          w: ['$\\cos\\theta=\\frac6{12}=\\frac12$, so $\\theta=60^\\circ$ and $\\sin\\theta=\\frac{\\sqrt3}2$', 'C would need a right angle, and then the dot product would be $0$', 'D would need parallel arrows, and then the dot product would be $12$'],
          an: 'Six root three. Six over twelve is a half, so the angle is sixty degrees, and you need its sine. Twelve would need a right angle. Dot and cross share it out: what one loses, the other gains.' },
      ] },

      { t: 'Lines and planes', sub: 'And how far apart they are', s: [
        { k: 'draw', h: 'One point and one arrow',
          n: 'Now build things. For a line, take one point and one direction. Start at the point, and walk t steps along the arrow. For a plane, you could use two directions. But it is neater to use the one arrow that sticks straight out. That is the normal. Stand at a point of the plane, and point at any other point of it. Your arm is always at right angles to the normal. So n dot your arm is nought, and that is the whole equation.',
          items: [
            ln.seg([-2, -1.4, -0.9], [2.2, 1.54, 1.55], 'gold', { w: 3, at: 1 }), ln.dot([-1, -0.7, -0.317], 'ink', { at: 1, r: 8 }), ln.say([-1, -0.7, -0.317], '$\\mathbf r_0$', { px: 23, at: 1 }, -6, -26), ln.arr([-1, -0.7, -0.317], [0, 0, 0.267], 'blue', { w: 5, at: 1.5 }), ln.say([-0.5, -0.35, 0], '$\\mathbf v$', { px: 24, col: 'blue', at: 1.5 }, 2, 24), ln.mover([`(-1+1.45-1.45*cos(0.6*t))`, `(-0.7+1.015-1.015*cos(0.6*t))`, `(-0.317+0.8468-0.8468*cos(0.6*t))`], 'lime', { at: 2, r: 10 }), say(225, 500, '$\\mathbf r=\\mathbf r_0+t\\,\\mathbf v$', { al: 'c', px: 26, col: 'gold', at: 2 }),
            pn.poly([pl(-1.7, -1.7), pl(1.7, -1.7), pl(1.7, 1.7), pl(-1.7, 1.7)], BLUE, { at: 3 }), pn.arr([0, 0, 0], nn.map(x => 2 * x), 'violet', { w: 5, at: 5 }), pn.say(nn.map(x => 2 * x), '$\\mathbf n$', { px: 26, col: 'violet', at: 5 }, 12, 4), pn.dot([0, 0, 0], 'ink', { at: 5, r: 7 }),
            pn.arr([0, 0, 0], on('0.8*t', 1.4), 'lime', Object.assign({ at: 6 }, L)), pn.mover(on('0.8*t', 1.4), 'lime', { at: 6, r: 7 }), say(700, 500, '$\\mathbf n\\cdot(\\mathbf r-\\mathbf r_0)=0$', { al: 'c', px: 26, col: 'violet', at: 8 }), say(700, 122, '$ax+by+cz=d$: $\\;\\mathbf n=\\langle a,b,c\\rangle$', { al: 'c', px: 22, at: 8.4 }) ] },
        { k: 'draw', h: 'Two lines that miss',
          n: 'On paper, two lines either meet or run parallel. Space has a third way. These two seem to cross. But that is from above. Look from the side. One passes over the other, like a road over a railway. Lines like that are called skew. The gap is the one short arrow at right angles to both. And you know a machine that makes an arrow at right angles to both. So cross the directions, and you have the direction of the gap.',
          items: [
            ...[['gold', -1, [1, 0]], ['blue', 1, [0.7, 0.714]]].flatMap(([col, z, d]) => [[1.35, 2, 3], [`(1.35-1.13*${go(0.2, 2.6)})`, 3, undefined]].flatMap(([p, at, until]) => [skew(col, z, d, p, { at, until, w: 5 }), skewDot(col, z, p, { at, until })])), { t: 'arrow', x1: 330, y1: 325 + 92 * Math.cos(0.22) - 8, x2: 330, y2: 325 - 92 * Math.cos(0.22) + 8, col: 'violet', w: 5, at: 6 },
            say(650, 170, 'road', { px: 24, col: 'blue', at: 4 }), say(650, 210, 'railway', { px: 24, col: 'gold', at: 4 }), say(650, 280, 'skew: no meeting', { px: 22, at: 5 }), say(650, 350, 'the gap', { px: 24, col: 'violet', at: 6 }), say(650, 410, '$\\mathbf n=\\mathbf v_1\\times\\mathbf v_2$', { px: 26, col: 'violet', at: 8 }) ] },
        { k: 'calc', h: 'The gap between two lines', q: 'How far apart are the lines $(1,0,1)+t\\langle2,1,0\\rangle$ and $(3,-2,4)+s\\langle0,1,1\\rangle$?', qn: 'One line starts at one, nought, one, in direction two, one, nought. The other starts at three, minus two, four, in direction nought, one, one. How far apart are they?',
          fig: [seg(590, 440, 900, 360, 'gold', { w: 4 }), seg(620, 180, 900, 290, 'blue', { w: 4 }), dot(660, 421.9, 'gold2', {}), dot(700, 211.4, 'blue', {}), say(640, 450, '$(1,0,1)$', { px: 18 }), say(690, 180, '$(3,-2,4)$', { px: 18 }), arr(660, 421.9, 700, 211.4, 'ink', { step: 2, w: 2.6 }), arr(806, 384.3, 806, 255, 'violet', { step: 1, w: 5 }), say(820, 330, '$\\mathbf n$', { px: 24, col: 'violet', step: 1 }), say(772, 330, '$4$', { px: 27, al: 'r', col: 'lime', step: 3 })],
          steps: [
            { s: '$\\langle2,1,0\\rangle$ and $\\langle0,1,1\\rangle$ are not parallel', why: 'neither is a multiple of the other', n: 'First, are they parallel? Neither is a multiple of the other, so no.' },
            { s: '$\\mathbf n=\\langle2,1,0\\rangle\\times\\langle0,1,1\\rangle=\\langle1,-2,2\\rangle$, $\\;|\\mathbf n|=3$', why: 'at right angles to both lines', n: 'Cross the directions: one, minus two, two. Its length is three.' },
            { s: 'Join them: $\\;\\mathbf w=\\langle2,-2,3\\rangle$', why: 'any arrow from one line to the other', n: 'Now take any arrow from one line to the other. Use the points you were given: two, minus two, three.' },
            { s: 'Gap $=\\dfrac{|\\mathbf w\\cdot\\mathbf n|}{|\\mathbf n|}=\\dfrac{2+4+6}3=4$', why: 'the shadow of $\\mathbf w$ on $\\mathbf n$', n: 'It is slanted, so it is too long. But its shadow on n is exactly the gap. Twelve over three is four.' } ] },
        { k: 'tip', warn: true, h: 'Two lines, two letters', wrong: 'Set $\\mathbf r_1+t\\mathbf v_1=\\mathbf r_2+t\\mathbf v_2$ to see if the lines meet.', strikeAt: 2, p: 'Use $t$ on one line and $s$ on the other. With one letter you ask whether two walkers arrive at the same moment. The paths can cross even when the walkers never meet.',
          n: 'To see whether two lines meet, people use the same letter t for both. It looks harmless. But that asks whether two walkers reach the crossing at the same moment. The paths may cross anyway. So use t for one, and s for the other.' },
        { k: 'q', q: 'How far is $(1,2,3)$ from the plane $2x-y+2z=15$?', qn: 'How far is the point one, two, three from the plane two x, minus y, plus two z, equals fifteen?',
          o: ['$1$', '$2$', '$3$', '$9$'], c: 2, a: '$\\dfrac{|2-2+6-15|}{\\sqrt{4+1+4}}=\\dfrac93=3$',
          w: ['The same trick: the shadow, on $\\mathbf n$, of an arrow from the plane to the point', 'D forgot to divide by $|\\mathbf n|$; A divided by $|\\mathbf n|^2$', 'B forgot the $15$: that is the distance to the parallel plane through $O$'],
          an: 'Three. Put the point in, and you get six, which misses fifteen by nine. Divide by the length of the normal, which is three. Nine forgets to divide, and two forgets the fifteen.' },
      ] },

      { t: 'One number for a whole box', sub: 'Determinants, and three planes', s: [
        { k: 'draw', h: 'Where does the cube go?',
          n: 'A matrix moves space. Its columns tell you where the three unit arrows land. So the unit cube becomes a leaning box. How big is the box? The base is a parallelogram: cross two edges to get its area. The height is the shadow of the third edge on that cross product. Multiply, and you have u dot, v cross w. That is the determinant. This one is three point six, so every volume grows three point six times. If it is nought, the box is flat.',
          items: [
            ...CUBE.map(([p, q]) => mb.dash(p, q, 'dim', { w: 1.4, at: 0 })), ...CUBE.map(([p, q]) => mb.seg(mix(p), mix(q), 'lime', { w: 2.4, at: 1, dur: 0.01 })), ...[['gold', [1, 0, 0]], ['blue', [0, 1, 0]], ['rose', [0, 0, 1]]].map(([col, p]) => mb.arr([0, 0, 0], mix(p), col, { at: 1, w: 5, dur: 0.01 })),
            say(600, 175, '$A=\\begin{pmatrix}1.6&0.5&0.4\\\\0&1.5&0.3\\\\0&0&1.5\\end{pmatrix}$', { px: 23, at: 1 }), say(600, 285, 'volume $=\\mathbf u\\cdot(\\mathbf v\\times\\mathbf w)$', { px: 24, col: 'lime', at: 6 }), say(600, 340, '$=\\det A=3.6$', { px: 26, col: 'lime', at: 7 }), say(600, 430, '$\\det A=0$: flat', { px: 24, col: 'red', at: 9 }) ] },
        { k: 'draw', h: 'Three planes at once',
          n: 'Here is where that pays. Three equations in x, y and z are three planes. The rows are their normals. If the determinant is not nought, those normals point in truly different directions, and the planes meet in one point. One solution. If it is nought, the normals lie flat. Then the planes may stand like the sides of a tent, and never all meet. Or they share a whole line. So with nought you get none, or infinitely many. Never exactly one.',
          items: [
            { t: 'space3', x: 245, y: 310, u: 78, R: 1.6, yaw: -1.15, pit: 0.42, spin: 0.02, axes: false, floor: false, at: 1, planes: [{ n: [0, 0, 1], d: 0, col: 'gold', at: 1, op: 0.24 }, { n: [1, 0.3, 0], d: 0, col: 'blue', at: 1.3, op: 0.24 }, { n: [-0.3, 1, 0.3], d: 0, col: 'rose', at: 1.6, op: 0.24 }], dots: [{ p: [0, 0, 0], col: 'lime', r: 9, at: 3.6 }] },
            say(245, 490, '$\\det A\\ne0$: one point', { al: 'c', px: 24, col: 'lime', at: 4 }),
            { t: 'space3', x: 715, y: 310, u: 78, R: 1.6, yaw: -1.42, pit: 0.3, spin: 0.025, axes: false, floor: false, at: 5, planes: [{ n: [0, 0, 1], d: -0.7, col: 'gold', at: 5.5, op: 0.24 }, { n: [0, 0.866, 0.5], d: 0.45, col: 'blue', at: 5.7, op: 0.24 }, { n: [0, -0.866, 0.5], d: 0.45, col: 'rose', at: 5.9, op: 0.24 }] },
            say(705, 490, '$\\det A=0$: none, or endless', { al: 'c', px: 22, col: 'red', at: 8 }) ] },
        { k: 'q', q: '$x+y+z=1$, $\\;x+y+2z=3$, $\\;2x+2y+3z=5$. How many solutions?', qn: 'x plus y plus z is one. x plus y plus two z is three. Two x plus two y plus three z is five. How many solutions are there?',
          o: ['none', 'exactly one', 'a whole line of them', 'a whole plane of them'], c: 0, a: 'None',
          w: ['The third left side is the first two added: $\\det A=0$, so never exactly one', 'Adding the first two gives $2x+2y+3z=4$, and the third says $5$', 'C would be right if the third equation ended in $4$'],
          an: 'None. Add the first two left sides, and you get the third. So the determinant is nought. But the right sides add to four, and the third says five. Had it said four, you would have a whole line.' },
      ] },

      { t: 'Curved, and made of lines', sub: 'Slicing surfaces', s: [
        { k: 'draw', h: 'Change one number, watch it snap',
          n: 'How do you picture a curved surface? Slice it. Take x squared plus y squared minus z squared equals k. Slice at any height, and you get a circle, with radius root of k plus z squared. When k is one, there is a circle at every height: one sheet, with a waist. Bring k down to nought, and the waist closes to a point. That is a cone. Go below nought, and near the middle there is no circle at all. It has snapped into two.',
          items: [
            hy.dash([0, 0, -2.6], [0, 0, 2.6], 'dim', { at: 1, w: 1.2 }), ...LEV.map((z, i) => hy.ring(Math.sqrt(1 + z * z), z, 'gold', { w: 2, at: 2 + i * 0.1, until: 5 })), ...fam, ...[['1', 2, 5], ...KS].map(([k, at, until]) => ({ t: 'mover', x: `(765+120*${k})`, y: 440, r: 10, col: 'violet', at, until, dur: 0.01 })), seg(645, 440, 885, 440, 'dim', { at: 1 }), ...[[-1, '$-1$'], [0, '$0$'], [1, '$1$']].map(([v, s]) => say(765 + 120 * v, 475, s, { al: 'c', px: 21, at: 1 })), say(615, 440, '$k$', { al: 'c', px: 25, col: 'violet', at: 1 }),
            say(590, 150, '$x^2+y^2-z^2=k$', { px: 27, col: 'gold', at: 2 }), say(590, 205, 'slice: $\\;x^2+y^2=k+z^2$', { px: 23, at: 3 }), say(590, 265, '$k>0$: one sheet', { px: 22, at: 4 }), say(590, 305, '$k=0$: a cone', { px: 22, at: 5.5 }), say(590, 345, '$k<0$: two sheets', { px: 22, at: 7 }) ] },
        { k: 'tbl', h: 'Name it by its slices', rows: [['Equation', 'Level slices', 'Surface'], ['$x^2+y^2=1$ ($z$ missing)', 'the same circle', 'a cylinder'], ['$\\frac{x^2}4+\\frac{y^2}9+z^2=1$', 'ellipses, then nothing', 'an ellipsoid'], ['$z=x^2+y^2$', 'circles, growing', 'a bowl (paraboloid)'], ['$z=x^2-y^2$', 'hyperbolas', 'a saddle']], at: [0, 1, 2, 3, 4],
          n: 'The same trick names them all. If a letter is missing, nothing changes along that axis, so it is a cylinder. Three pluses make an ellipsoid. If z has no square, you get a bowl when the signs agree. And you get a saddle when they fight: up one way, down the other. ' },
        { k: 'q', q: '$4x^2-y^2+2z^2+4=0$ is', qn: 'What surface is four x squared, minus y squared, plus two z squared, plus four, equals nought?',
          o: ['one sheet, round the $y$ axis', 'two sheets, along the $y$ axis', 'two sheets, along the $z$ axis', 'an ellipsoid'], c: 1, a: '$\\dfrac{y^2}4-x^2-\\dfrac{z^2}2=1$: two sheets',
          w: ['Get $1$ on the right first: divide by $-4$ and every sign turns over', 'Slices $y=k$: $\\;4x^2+2z^2=k^2-4$, nothing when $|k|<2$', 'A counted the minus signs before getting the $1$ on the right'],
          an: 'Two sheets, along y. Slice at y equals k. You need k squared to be more than four, so between minus two and two there is nothing at all. Count the minus signs too early, and you get one sheet.' },
        { k: 'draw', h: 'The tower, in one line',
          n: 'Now the tower. Take x squared plus y squared minus z squared equals one. Stand at one, nought, nought, on the waist. Walk in the direction nought, one, one. After t steps you are at one, t, t. Put that in. One, plus t squared, minus t squared. That is one, whatever t is. A whole straight line lies inside a curved wall. The tower is round, so spin that line, and it covers the lot. Lean the other way, and there is a second set.',
          items: [
            ...[-1.7, -1.1, -0.55, 0, 0.55, 1.1, 1.7].map((z, i) => ru.ring(Math.sqrt(1 + z * z), z, i === 3 ? 'blue' : 'dim', { w: i === 3 ? 3 : 1.4, at: 1 })), ru.dot([1, 0, 0], 'violet', { r: 9, at: 2 }), ru.seg([1, -1.75, -1.75], [1, 1.75, 1.75], 'violet', { w: 5, at: 3 }), ru.mover([1, TR, TR], 'violet', { r: 10, at: 4 }),
            say(620, 160, '$x^2+y^2-z^2=1$', { px: 26, col: 'gold', at: 1 }), say(620, 220, '$(1,\\,t,\\,t)$', { px: 26, col: 'violet', at: 4 }), say(620, 285, '$1+t^2-t^2=1$', { px: 29, col: 'lime', at: 6 }), say(620, 335, 'for every $t$', { px: 22, col: 'lime', at: 7 }),
            ...Array.from({ length: 23 }, (_, i) => (i + 1) / 24 * 2 * PI).map((a, i) => ru.seg(...rule(a, 1, 1.75), 'gold', { w: 1.8, at: 9.3 + i * 0.03 })), ...Array.from({ length: 24 }, (_, i) => i / 24 * 2 * PI).map((a, i) => ru.seg(...rule(a, -1, 1.75), 'rose', { w: 1.3, at: 10.2 + i * 0.02 })) ] },
      ] },

      { t: 'Put it all together', sub: 'An exam question, then the whole topic on one board', s: [
        { k: 'xq', ctx: '$A(2,0,0)$, $B(0,3,0)$, $C(0,0,6)$, and $O$ is the origin.', ctxn: 'A is two along the x axis, B is three along the y axis, and C is six up the z axis. O is the origin.',
          fig: [...[[[3.3, 0, 0], '$x$'], [[0, 4.2, 0], '$y$'], [[0, 0, 7], '$z$']].flatMap(([p, t]) => [pr.arr([0, 0, 0], p, 'dim', { w: 1.6 }), pr.say(p.map(v => v * 1.08), t, { al: 'c', col: 'dim' })]), pr.poly([[2, 0, 0], [0, 3, 0], [0, 0, 6]], GOLD, { col: 'gold', w: 2.6 }), pr.say([2, 0, 0], '$A$', { px: 22 }, -2, 24), pr.say([0, 3, 0], '$B$', { px: 22 }, -8, 24), pr.say([0, 0, 6], '$C$', { px: 22 }, -28, 0)],
          parts: [
            { q: 'Find $\\overrightarrow{AB}\\times\\overrightarrow{AC}$.', qn: 'Find the cross product of A B and A C.', m: 2, a: ['M1 $\\overrightarrow{AB}=\\langle-2,3,0\\rangle$, $\\overrightarrow{AC}=\\langle-2,0,6\\rangle$', 'A1 $\\langle18,12,6\\rangle$'], an: 'Head minus tail, twice. Then cross them: eighteen, twelve, six.' },
            { q: 'Find the plane $ABC$.', qn: 'Find the plane A B C.', m: 2, a: ['M1 Normal $\\langle3,2,1\\rangle$', 'A1 $3x+2y+z=6$'], an: 'Divide the normal by six. Only its direction matters. Put A in: three x plus two y plus z is six.' },
            { q: 'Find the area of triangle $ABC$.', qn: 'Find the area of the triangle.', m: 2, a: ['M1 $\\frac12\\sqrt{18^2+12^2+6^2}$', 'A1 $3\\sqrt{14}\\approx11.2$'], w: 'Use $\\langle18,12,6\\rangle$, not $\\langle3,2,1\\rangle$.', an: 'Half the length of the cross product. But use the full one, not the one you made smaller. Three root fourteen.' },
            { q: 'How far is $O$ from $ABC$? Find the volume.', qn: 'Find the distance from O to the plane, and so the volume of the solid O A B C.', m: 3, a: ['B1 $\\frac6{\\sqrt{14}}\\approx1.60$', 'M1 $\\frac13\\times3\\sqrt{14}\\times\\frac6{\\sqrt{14}}$', 'A1 $6$'], an: 'Six over root fourteen. A third of base times height, and the roots cancel: six. Check: a sixth of two times three times six. Six again.' } ] },
        { k: 'sum', h: 'The whole topic', at: [0, 1, 2, 3, 4],
          p: ['$\\mathbf u\\cdot\\mathbf v$: a shadow. Lengths, angles, and $0$ for a right angle', '$\\mathbf u\\times\\mathbf v$: at right angles to both, as long as the area', 'Line: a point and a direction. Plane: a point and a normal', 'Any gap: join them, then take the shadow on the normal', '$\\det A\\ne0$: three planes, one point. Surfaces: slice them'],
          n: 'Dot is a shadow. Cross is an arrow standing on an area. A line needs a direction, and a plane needs a normal. For any gap, join the two things, and take the shadow on the normal. Determinant not nought, one meeting point, and for anything curved, slice it. And next time you pass a cooling tower, look for the straight lines.' },
      ] },
    ],
  });
})();
