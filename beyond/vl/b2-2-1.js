// BPhO Round 2, 2.1: Spinning things. Video lesson script (format: beyond/FORMAT.md section 7).
// Colours: forces and torques rose, accelerations lime, motion and the thing we follow gold, distances blue, angles violet.
(function () {
  const PI = Math.PI, f1 = x => +x.toFixed(2), f4 = x => +x.toFixed(4);
  // a straight-line table as one expression in u
  const table = (ts, xs, u) => {
    const s = ts.slice(1).map((t, i) => (xs[i + 1] - xs[i]) / (t - ts[i])), n = s.length, c = s.slice(1).map((v, i) => (v - s[i]) / 2), b = (s[0] + s[n - 1]) / 2;
    const a = xs[0] - b * ts[0] - c.reduce((q, v, i) => q + v * Math.abs(ts[0] - ts[i + 1]), 0);
    return `(${f4(a)}+(${f4(b)})*${u}` + c.map((v, i) => `+(${f4(v)})*abs(${u}-${f4(ts[i + 1])})`).join('') + ')';
  };
  const thin = (L, n) => { const k = Math.max(1, Math.floor(L.length / n)), o = L.filter((_, i) => i % k === 0); if (o[o.length - 1] !== L[L.length - 1]) o.push(L[L.length - 1]); return o; };
  const loop = T => `(t-${f4(T)}*floor(t/${f4(T)}))`;

  // the chimney: a uniform rod falls about its foot, snaps a third of the way up at 48 degrees, and the top lags
  const CX = 250, CY = 500, CL = 370, CG = 330, CB = .84, CT = []; let CE; {
    let t = 0, a = .16, w = 0; const dt = .004, L = CL; while (a < CB) { w += 1.5 * CG / L * Math.sin(a) * dt; a += w * dt; t += dt; CT.push([t, a, a]); }
    let b = a; const wb = w; while (a < 1.5) { w += 1.5 * CG / (L / 3) * Math.sin(a) * dt; a += w * dt; b += wb * .55 * dt; t += dt; CT.push([t, a, b]); } CE = t;
  }
  const CQ = thin(CT, 40), CU = loop(CE + 1.6); CQ.unshift([0, .16, .16]); CQ.push([CE + 1.7, CQ[CQ.length - 1][1], CQ[CQ.length - 1][2]]);
  const pt = (f, k) => table(CQ.map(p => p[0]), CQ.map(p => f(p[1], p[2])), CU);
  const c1x = pt((a) => CX + CL / 3 * Math.sin(a)), c1y = pt((a) => CY - CL / 3 * Math.cos(a)), c2x = pt((a, b) => CX + CL / 3 * Math.sin(a) + CL * 2 / 3 * Math.sin(b)), c2y = pt((a, b) => CY - CL / 3 * Math.cos(a) - CL * 2 / 3 * Math.cos(b));

  // a stick hinged at the left with a coin near its end: released from 26 degrees above the table
  const SX = 110, SY = 446, SL = 560, SG = 300, SB = .454, SM = .93, ST = []; let SE, S1; {
    let t = 0, a = SB, w = 0, y = 0, v = 0; const dt = .004, H = SM * SL * Math.sin(SB); ST.push([0, a, 0]);
    while (y < H) { if (a > 0) { w += 1.5 * SG / SL * Math.cos(a) * dt; a = Math.max(0, a - w * dt); if (a === 0) S1 = t; } v += SG * dt; y = Math.min(H, y + v * dt); t += dt; ST.push([t, a, y]); } SE = t;
  }
  const SQ = thin(ST, 44), SU = loop(SE + 1.9), hold = .9, su = `((${SU}-${hold}+abs(${SU}-${hold}))/2)`; SQ.push([SE + 2, 0, SQ[SQ.length - 1][2]]);
  const sx = table(SQ.map(p => p[0]), SQ.map(p => SX + SL * Math.cos(p[1])), su), sy = table(SQ.map(p => p[0]), SQ.map(p => SY - SL * Math.sin(p[1])), su), coinX = f1(SX + SM * SL * Math.cos(SB)), coinY = table(SQ.map(p => p[0]), SQ.map(p => SY - 9 - SM * SL * Math.sin(SB) + p[2]), su);

  // a wheel with spokes turned through an angle written as an expression
  const wheel = (x, y, r, a, it = {}, n = 3) => [{ t: 'circle', x, y, r, col: 'ink', w: 4, ...it }, ...Array.from({ length: n }, (_, i) => ({ t: 'line', x1: `${x}-${r - 4}*cos(${a}+${f4(i * PI / n)})`, y1: `${y}+${r - 4}*sin(${a}+${f4(i * PI / n)})`, x2: `${x}+${r - 4}*cos(${a}+${f4(i * PI / n)})`, y2: `${y}-${r - 4}*sin(${a}+${f4(i * PI / n)})`, col: 'dim', w: 2, ...it }))];
  // the flywheel: a weight turns it for 5 s and drops off, then friction stops it (4 rad, then 10 rad)
  const FU = loop(19), FT = Array.from({ length: 36 }, (_, i) => i / 2).concat([19.1]), FA = table(FT, FT.map(t => t < 5 ? .16 * t * t : t < 17.5 ? 14 - .064 * (17.5 - t) ** 2 : 14), FU), FM = table([0, 1, 2, 3, 4, 5, 5.9, 19.1], [0, 1, 4, 9, 16, 25].map(q => 385 + 3.52 * q).concat([720, 720]), FU), FS = table([0, 5, 5.9, 19.1], [260, 260, 690, 690], FU);
  // a dumb-bell turned by a steady torque: two lumps at distance r
  const bar = (x, y, r, k, it = {}) => { const a = `(${k}*${loop(6)}^2)`; return [{ t: 'line', x1: `${x}-130*cos${a}`, y1: `${y}+130*sin${a}`, x2: `${x}+130*cos${a}`, y2: `${y}-130*sin${a}`, col: 'ink', w: 5, ...it }, ...[1, -1].map(s => ({ t: 'circle', x: `${x}+${s * r}*cos${a}`, y: `${y}-${s * r}*sin${a}`, r: 17, fill: 'gold', col: 'gold', ...it })), { t: 'circle', x, y, r: 6, fill: 'rose', col: 'rose', ...it }]; };
  // a stepped wheel and its two weights (released again every 4 s)
  const stepW = (x, y, R, r, it = {}) => { const a = `(0.1*${loop(3.6)}^2)`; return [...wheel(x, y, R, a, it), { t: 'circle', x, y, r, col: 'blue', w: 4, ...it }, { t: 'line', x1: x - R, y1: y, x2: x - R, y2: `${y + 130}+${R}*${a}`, col: 'gold2', w: 3, ...it }, { t: 'line', x1: x + r, y1: y, x2: x + r, y2: `${y + 200}-${r}*${a}`, col: 'gold2', w: 3, ...it }, { t: 'line', x1: x - R, y1: `${y + 130}+${R}*${a}`, x2: x - R, y2: `${y + 160}+${R}*${a}`, col: 'gold', w: 34, ...it }, { t: 'line', x1: x + r, y1: `${y + 200}-${r}*${a}`, x2: x + r, y2: `${y + 236}-${r}*${a}`, col: 'gold', w: 38, ...it }]; };
  // a ruler swinging from a pin: d from its centre, in units of its length
  const ruler = (x, y, d, T, it = {}, S = 250) => { const a = `(0.32*cos(${f4(2 * PI / T * .8)}*t))`, u = (.5 - d) * S, l = (.5 + d) * S; return [{ t: 'line', x1: `${x}-${f1(u)}*sin${a}`, y1: `${y}-${f1(u)}*cos${a}`, x2: `${x}+${f1(l)}*sin${a}`, y2: `${y}+${f1(l)}*cos${a}`, col: 'gold2', w: 14, ...it }, { t: 'circle', x: `${x}+${f1(d * S)}*sin${a}`, y: `${y}+${f1(d * S)}*cos${a}`, r: 4, fill: 'blue', col: 'blue', ...it }, { t: 'circle', x, y, r: 6, fill: 'rose', col: 'rose', ...it }]; };
  const tri = (x, y, a) => [[x - a / 2, y], [x + a / 2, y], [x, y - a * Math.sqrt(3) / 2]].map(p => p.map(f1)), cen = (x, y, a) => [f1(x), f1(y - a * Math.sqrt(3) / 6)];
  const TA = 300, TX = 745, TY = 440, TH = TA * Math.sqrt(3) / 2;

  BVL.add('b2-2-1', {
    title: 'Spinning things: torque and moment of inertia',
    intro: 'Why does a falling chimney snap before it lands? Torque, moments of inertia found without long integrals, wheels with weights, a stick that beats gravity, real pendulums, and then the chimney.',
    chapters: [
      { t: 'Snapped in mid-air', sub: 'Nothing touched it', s: [
        { k: 'draw', h: 'Why does it break on the way down?',
          n: "An old brick chimney is being knocked down. They cut away the foot, and over it goes, slowly at first. Then, in mid-air, it snaps. Nothing has hit it. So what broke it? Here's the strange part. The bottom was falling too slowly, the top was falling too fast, and we can work out the very place where it gives.",
          items: [
            { t: 'line', x1: 60, y1: 506, x2: 900, y2: 506, col: 'dim', w: 4, at: 0 },
            { t: 'line', x1: CX, y1: CY, x2: c1x, y2: c1y, col: 'rose', w: 26, at: 1, dur: .1 }, { t: 'line', x1: c1x, y1: c1y, x2: c2x, y2: c2y, col: 'rose', w: 20, at: 1, dur: .1 },
            { t: 'line', x1: CX, y1: CY, x2: CX, y2: CY - CL, col: 'rose', w: 22, at: 0, until: 1 },
            { t: 'text', x: 770, y: 190, s: 'nothing has hit it', al: 'c', px: 22, at: 3 }, { t: 'text', x: 770, y: 232, s: 'so what broke it?', al: 'c', px: 26, col: 'gold', at: 4 } ] },
        { k: 'pts', h: 'By the end of this lesson you can', at: [0, .4, .8, 1.2, 1.6],
          p: ['Use $\\tau = I\\alpha$ about a fixed axis', 'Find $I$ by cutting a shape into copies of itself', 'Handle wheels with weights, and friction', 'Find the force at a hinge', 'Time any swinging body, and snap a chimney'],
          n: "You need one law: Newton's second, for things that turn. We'll build it, then use it on wheels, sticks, pendulums and chimneys." } ] },

      { t: 'It matters where the mass is', sub: 'Torque and moment of inertia', s: [
        { k: 'draw', h: 'Same mass, same push',
          n: "Two bars on axles, with the same two lumps of lead on each. I give both the same twist. The one with its lumps near the middle whips round. The other one sulks. Same mass, so what's different? On the right, each lump has further to go in every turn, so it needs more push. And that push, so far out, takes more torque. Distance counts twice. That's why it comes in squared.",
          items: [
            ...bar(250, 310, 45, .16, { at: 1, dur: .1 }), ...bar(700, 310, 118, .032, { at: 1, dur: .1 }),
            { t: 'text', x: 250, y: 484, s: 'lumps near the axle', al: 'c', px: 20, at: 2 }, { t: 'text', x: 700, y: 484, s: 'lumps far out', al: 'c', px: 20, at: 3 },
            { t: 'text', x: 475, y: 150, s: 'same torque', al: 'c', px: 22, col: 'rose', at: 1 }, { t: 'text', x: 475, y: 318, s: '$m\\,r^2$', al: 'c', px: 34, col: 'lime', at: 7 } ] },
        { k: 'eq', h: 'Newton, for one piece, then for all', lines: ['F = m\\,(r\\alpha) \\quad\\text{for one piece at distance } r', 'Fr = mr^2\\alpha', '\\tau = \\left(\\sum mr^2\\right)\\alpha = I\\alpha'], box: 2, note: 'The pieces also pull on each other, but those torques cancel in pairs. $I$ belongs to a body and an axis together.',
          n: "Take one piece. It speeds up round its circle at r alpha, so it needs a force m r alpha. Multiply by r, and that's its torque. Now add up every piece. What's left is torque equals I alpha, where I is the sum of m r squared. Change the axis, and you change I." },
        { k: 'q', q: 'A flywheel is rebuilt in the same metal with every length doubled. Its moment of inertia becomes larger by a factor of',
          qn: 'A flywheel is rebuilt in the same metal, with every length doubled. By what factor does its moment of inertia grow?',
          o: ['$4$', '$8$', '$32$', '$16$'], c: 2, a: '$32$',
          fig: [ ...wheel(650, 360, 52, '(0.9*t)', { at: 0 }), ...wheel(820, 308, 104, '(0.9*t)', { at: 0 }), { t: 'line', x1: 580, y1: 414, x2: 940, y2: 414, col: 'dim', w: 3 } ],
          w: ['Mass goes as volume: $2^3 = 8$ times', 'Distance squared: $2^2 = 4$ times', '$8\\times4 = 32$. Stopping at $8$ or $4$ counts only half of it'],
          an: 'Thirty two. Eight times the mass, and four times the distance squared.' } ] },

      { t: 'Let the shape do the work', sub: 'Finding I without a long integral', s: [
        { k: 'draw', h: 'A square is made of squares',
          n: "You need I for a square plate about its centre. You could integrate. Or you could be clever. It must be some number, c, times the mass, times the side squared. Now cut the square into four. Each piece is also a square, so it has the same c, with a quarter of the mass, and half the side. Their centres aren't on the axis, though. They're a distance d away. So we need a rule for moving an axis.",
          items: [
            { t: 'rect', x: 190, y: 150, w: 330, h: 330, col: 'ink', at: 0 }, { t: 'circle', x: 355, y: 315, r: 8, fill: 'rose', col: 'rose', at: 0 }, { t: 'text', x: 340, y: 338, s: 'axis', col: 'rose', al: 'r', px: 18, at: 0 },
            { t: 'text', x: 720, y: 190, s: '$I = c\\,Ma^2$', al: 'c', px: 30, col: 'gold', at: 3 }, { t: 'brace', x1: 190, y1: 502, x2: 520, y2: 502, at: 3 }, { t: 'text', x: 355, y: 524, s: '$a$', al: 'c', at: 3 },
            { t: 'line', x1: 355, y1: 150, x2: 355, y2: 480, col: 'dim', w: 3, at: 4 }, { t: 'line', x1: 190, y1: 315, x2: 520, y2: 315, col: 'dim', w: 3, at: 4 },
            { t: 'rect', x: 357, y: 152, w: 161, h: 161, col: 'gold', at: 5 }, { t: 'text', x: 720, y: 270, s: 'each: $c\\cdot\\tfrac M4\\cdot\\left(\\tfrac a2\\right)^2$', al: 'c', px: 24, at: 5 },
            ...[[272, 232], [438, 232], [272, 398], [438, 398]].map(([x, y]) => ({ t: 'circle', x, y, r: 6, fill: 'blue', col: 'blue', at: 6 })), { t: 'line', x1: 355, y1: 315, x2: 438, y2: 232, col: 'blue', w: 3, at: 7 }, { t: 'text', x: 410, y: 288, s: '$d$', col: 'blue', at: 7 },
            { t: 'text', x: 720, y: 380, s: '$I = I_{\\text{cm}} + Md^2$', al: 'c', px: 28, col: 'lime', at: 8 } ] },
        { k: 'eq', h: 'The square tells us its own answer', lines: ['I = I_{\\text{cm}} + Md^2 \\qquad\\text{(parallel axes, from the centre of mass)}', 'cMa^2 = 4\\left[c\\,\\frac M4\\frac{a^2}4 + \\frac M4\\frac{a^2}8\\right]', 'c = \\tfrac14c + \\tfrac18', 'c = \\tfrac16'], box: 3, note: 'Flat plates have one more rule: $I_z = I_x + I_y$. So about an axis in its own plane the square has $\\tfrac1{12}Ma^2$.',
          n: "Move the axis a distance d from the centre of mass, and I grows by M d squared. Always from the centre of mass. Now the square. Four small ones, each with its own bit, plus a quarter M times d squared. The masses and the sides cancel. So c is a quarter c, plus an eighth. And c is a sixth. No integral." },
        { k: 'calc', h: 'Your turn to cut', q: 'A uniform equilateral triangle has side $a$ and mass $M$. Find $I$ about the axis through its centre, at right angles to it. (From centre to corner is $a/\\sqrt3$.)',
          qn: 'An equal sided triangle has side a and mass M. Find its moment of inertia about its centre, by cutting it up. From centre to corner is a over root three.',
          fig: [ { t: 'path', pts: tri(TX, TY, TA), close: true, col: 'ink', w: 4 }, { t: 'path', pts: [[f1(TX - TA / 4), f1(TY - TH / 2)], [f1(TX + TA / 4), f1(TY - TH / 2)], [TX, TY]], close: true, col: 'gold', w: 3, step: 0 }, { t: 'circle', x: TX, y: f1(TY - TH / 3), r: 7, fill: 'rose', col: 'rose' }, ...[[TX - TA / 4, TY], [TX + TA / 4, TY], [TX, TY - TH / 2]].map(([x, y]) => { const [a, b] = cen(x, y, TA / 2); return { t: 'circle', x: a, y: b, r: 6, fill: 'blue', col: 'blue', step: 1 }; }), { t: 'line', x1: TX, y1: f1(TY - TH / 3), x2: cen(TX + TA / 4, TY, TA / 2)[0], y2: cen(TX + TA / 4, TY, TA / 2)[1], col: 'blue', w: 3, step: 1 }, { t: 'text', x: TX + 54, y: TY - 76, s: '$d$', col: 'blue', step: 1 } ],
          steps: [
            { s: 'Four pieces, each $c\\cdot\\tfrac M4\\cdot\\tfrac{a^2}4$', why: 'side $\\tfrac12a$, mass $\\tfrac14M$, same shape', n: 'Four small triangles, each with half the side and a quarter of the mass.' },
            { s: 'Three are off the axis: $d = \\dfrac{a}{2\\sqrt3}$, $d^2 = \\dfrac{a^2}{12}$', why: 'half of centre to corner', n: 'The middle one sits on the axis. The other three are at d, half the distance to a corner. So d squared is a squared over twelve.' },
            { s: '$c = \\tfrac14c + 3\\cdot\\tfrac14\\cdot\\tfrac1{12} = \\tfrac14c + \\tfrac1{16}$', why: 'their own, plus moving three of them', n: "So c is a quarter c, for the pieces themselves, plus three quarters of a twelfth, for moving three of them. That's a sixteenth." },
            { s: '$c = \\tfrac1{12}$: $\\;I = \\tfrac1{12}Ma^2$', why: 'half of the square\'s: its corners are closer in', n: "And c is a twelfth. Half of the square's: the triangle keeps its mass closer in." } ] },
        { k: 'q', q: 'The same triangle now turns about an axis through one corner, at right angles to it. Its moment of inertia is',
          qn: 'Now hang the same triangle from one corner. What is its moment of inertia about that corner?',
          o: ['$\\tfrac1{12}Ma^2$', '$\\tfrac13Ma^2$', '$\\tfrac5{12}Ma^2$', '$\\tfrac7{12}Ma^2$'], c: 2, a: '$\\tfrac5{12}Ma^2$',
          fig: [ { t: 'path', pts: [[750, 170], [600, 430], [900, 430]].map(([x, y]) => [x, y]), close: true, col: 'ink', w: 4 }, { t: 'circle', x: 750, y: 170, r: 9, fill: 'rose', col: 'rose' }, { t: 'text', x: 768, y: 164, s: 'axis', px: 18, col: 'rose' }, { t: 'circle', x: 750, y: 343, r: 6, fill: 'blue', col: 'blue' }, { t: 'line', x1: 750, y1: 180, x2: 750, y2: 336, col: 'blue', w: 3 }, { t: 'text', x: 764, y: 286, s: '$\\dfrac a{\\sqrt3}$', col: 'blue', px: 20 } ],
          w: ['Move the axis by $d = a/\\sqrt3$: add $Md^2 = \\tfrac13Ma^2$', '$\\tfrac1{12} + \\tfrac13 = \\tfrac5{12}$', '$\\tfrac13$ forgets the triangle\'s own twelfth'],
          an: 'Five twelfths. Move the axis by a over root three, so add a third, and keep the twelfth it already had.' } ] },

      { t: 'Weights on a wheel', sub: 'One equation each', s: [
        { k: 'draw', h: 'The lighter one wins',
          n: "Two drums on one axle, fixed together. Three kilograms hangs from the big drum. Four kilograms hangs from the small one. Which way does it turn? The four is heavier. But the three pulls at twice the distance, so its torque is bigger, and down it goes, hauling the heavy one up. Careful with the strings, though. They don't pull with the full weights, because both masses are accelerating. So give each body its own equation.",
          items: [
            ...stepW(330, 210, 100, 50, { at: 0, dur: .1 }),
            { t: 'text', x: 200, y: 420, s: '$3\\,\\text{kg}$', al: 'r', px: 22, col: 'gold', at: 1 }, { t: 'text', x: 412, y: 400, s: '$4\\,\\text{kg}$', px: 22, col: 'gold', at: 2 },
            { t: 'text', x: 725, y: 170, s: 'torques at rest', al: 'c', px: 20, col: 'dim', at: 4 }, { t: 'text', x: 725, y: 212, s: '$3g\\times0.20 = 0.60g$', al: 'c', px: 23, col: 'rose', at: 5 }, { t: 'text', x: 725, y: 254, s: '$4g\\times0.10 = 0.40g$', al: 'c', px: 23, at: 5 },
            { t: 'text', x: 725, y: 346, s: 'moving: $T_1 < 3g$, $\\;T_2 > 4g$', al: 'c', px: 23, col: 'lime', at: 7 } ] },
        { k: 'calc', h: 'The stepped wheel', q: 'Drums of radius $0.20\\,\\text{m}$ and $0.10\\,\\text{m}$, wheel $I = 0.060\\,\\text{kg m}^2$, masses $3.0\\,\\text{kg}$ and $4.0\\,\\text{kg}$. Find the angular acceleration and the tension $T_1$.',
          qn: 'The drums have radii of twenty and ten centimetres. The wheel has a moment of inertia of nought point nought six. Find the angular acceleration, and the tension above the three kilogram mass.',
          fig: stepW(750, 170, 80, 40, { at: 0, dur: .1 }).concat([{ t: 'text', x: 645, y: 270, s: '$T_1$', al: 'r', col: 'rose' }, { t: 'text', x: 806, y: 300, s: '$T_2$', col: 'rose' }]),
          steps: [
            { s: '$3g - T_1 = 3(0.20\\alpha)$', why: 'the string does not slip: $a = r\\alpha$', n: 'The three falls. Weight minus tension is mass times acceleration, and that acceleration is nought point two alpha.' },
            { s: '$T_2 - 4g = 4(0.10\\alpha)$', why: 'same $\\alpha$, smaller radius', n: 'The four rises, at nought point one alpha. Same alpha, smaller drum.' },
            { s: '$0.20T_1 - 0.10T_2 = 0.060\\alpha$', why: '$\\tau = I\\alpha$ for the wheel', n: 'And the wheel: torque equals I alpha, with the torques coming from the strings.' },
            { s: '$0.20g = (0.060 + 0.12 + 0.04)\\,\\alpha$', why: 'multiply by the radii and add: tensions cancel', n: 'Multiply the first two by their radii, and add all three. The tensions vanish. Each hanging mass just counts as m r squared.' },
            { s: '$\\alpha = 8.9\\,\\text{rad s}^{-2}$, $\\;T_1 = 24\\,\\text{N}$', why: '$T_1 = 3(9.81 - 1.78)$', n: 'So alpha is eight point nine, and the tension is twenty four newtons.' } ] },
        { k: 'tip', warn: true, h: 'One string, one tension?', wrong: 'The same string goes over the pulley, so $T_1 = T_2$.',
          p: 'Only for a pulley with no mass, or one turning steadily. If $I\\alpha$ is not zero, something must turn the pulley: $(T_1 - T_2)r = I\\alpha$.', strikeAt: 1,
          n: "One string over a real pulley, so the tension's the same on both sides? No. If it were, nothing would turn the pulley. The difference in tension is exactly what spins it up." } ] },

      { t: 'Follow the energy', sub: 'A half I omega squared', s: [
        { k: 'draw', h: 'Weigh a flywheel with a falling weight',
          n: "How would you measure I for a real flywheel? Wrap a string round the axle, hang a mass on it, and let go. The mass falls, the wheel speeds up, and the string drops off. But some energy has gone into the bearings. How much? Keep watching. The wheel carries on, and slowly stops. All its energy went into friction, over turns you can count. So you know the cost of one turn.",
          items: [
            ...wheel(330, 260, 120, FA, { at: 1, dur: .1 }, 4), { t: 'circle', x: 330, y: 260, r: 22, col: 'blue', w: 4, at: 1 },
            { t: 'line', x1: 308, y1: FS, x2: 308, y2: FM, col: 'gold2', w: 3, at: 1, dur: .1 }, { t: 'line', x1: 308, y1: FM + '+4', x2: 308, y2: FM + '+26', col: 'gold', w: 30, at: 1, dur: .1 },
            { t: 'text', x: 715, y: 160, s: 'falling: $6$ turns', al: 'c', px: 22, col: 'gold', at: 2 }, { t: 'text', x: 715, y: 202, s: '$mgh = \\tfrac12mv^2 + \\tfrac12I\\omega^2 + 6w$', al: 'c', px: 22, at: 3 },
            { t: 'text', x: 715, y: 296, s: 'slowing: $15$ turns', al: 'c', px: 22, col: 'gold', at: 6 }, { t: 'text', x: 715, y: 338, s: '$\\tfrac12I\\omega^2 = 15w$', al: 'c', px: 22, at: 7 }, { t: 'text', x: 715, y: 420, s: '$w$: energy lost in one turn', al: 'c', px: 20, col: 'rose', at: 8 } ] },
        { k: 'calc', h: 'Put numbers in', q: 'A $0.50\\,\\text{kg}$ mass hangs from an axle of radius $2.0\\,\\text{cm}$. From rest it turns the wheel $6$ times in $6.0\\,\\text{s}$ and drops off. The wheel turns $15$ more times. Find $I$.',
          qn: 'Half a kilogram hangs from an axle of radius two centimetres. From rest it turns the wheel six times in six seconds, and drops off. The wheel turns fifteen more times. Find I.',
          fig: [ ...wheel(750, 260, 105, '(1.1*t)', { at: 0 }, 4), { t: 'circle', x: 750, y: 260, r: 20, col: 'blue', w: 4 }, { t: 'text', x: 750, y: 410, s: '$6$ turns, then $15$', al: 'c', px: 20, col: 'gold' } ],
          steps: [
            { s: '$h = 6\\times2\\pi(0.020) = 0.754\\,\\text{m}$', why: 'one turn lets out one circumference', n: 'Six turns let out six circumferences of string: nought point seven five metres.' },
            { s: '$v = \\dfrac{2h}t = 0.251\\,\\text{m s}^{-1}$, $\\;\\omega = \\dfrac vr = 12.6$', why: 'from rest, final speed is twice the average', n: 'It started from rest, so the final speed is twice the average. Divide by the radius, and omega is twelve point six radians per second.' },
            { s: '$mgh - \\tfrac12mv^2 = \\tfrac12I\\omega^2\\left(1 + \\tfrac6{15}\\right)$', why: 'friction while falling is $\\tfrac6{15}$ of the wheel\'s energy', n: "Fifteen turns of friction cost all of the wheel's energy. So six turns cost six fifteenths of it." },
            { s: '$I = 0.033\\,\\text{kg m}^2$', why: 'without friction: $0.047$, which is $40\\%$ too big', n: 'And I is nought point nought three three. Ignore the friction, and you would be forty per cent out.' } ] },
        { k: 'q', q: 'Two flywheels have the same mass and the same rim speed. One is a thin ring, the other a uniform disc ($I = \\tfrac12MR^2$). Compared with the disc, the ring stores',
          qn: 'Two flywheels have the same mass, and the same rim speed. One is a thin ring, the other a solid disc. Compared with the disc, how much energy does the ring hold?',
          o: ['twice as much', 'half as much', 'the same', 'four times as much'], c: 0, a: 'Twice as much',
          fig: [ { t: 'circle', x: 660, y: 330, r: 68, col: 'gold', w: 14, at: 0 }, { t: 'text', x: 660, y: 430, s: 'ring', al: 'c', px: 19 }, { t: 'circle', x: 845, y: 330, r: 75, col: 'gold', fill: 'gold', w: 2, at: 0 }, { t: 'text', x: 845, y: 430, s: 'disc', al: 'c', px: 19 } ],
          w: ['Ring: $\\tfrac12(MR^2)\\omega^2 = \\tfrac12Mv^2$', 'Disc: $\\tfrac12(\\tfrac12MR^2)\\omega^2 = \\tfrac14Mv^2$', 'The radius cancels, so it does not matter which is bigger'],
          an: 'Twice as much. All of the ring moves at the rim speed. Most of the disc is dawdling nearer the axle.' } ] },

      { t: 'Falling faster than gravity', sub: 'Sticks, coins and hinges', s: [
        { k: 'draw', h: 'The coin that gets left behind',
          n: "Hinge a stick to a table, lift the other end, and put a coin near the tip. Let go. Watch the coin. The stick gets there first! But nothing falls faster than free fall, surely? A loose thing doesn't. The stick isn't loose. About the hinge, its weight has torque M g times half L cos beta. Divide by I, a third M L squared. The tip wants one and a half g. The coin can only manage one.",
          items: [
            { t: 'line', x1: 60, y1: 458, x2: 740, y2: 458, col: 'dim', w: 4, at: 0 }, { t: 'line', x1: SX, y1: SY, x2: sx, y2: sy, col: 'gold2', w: 9, at: 2, dur: .1 }, { t: 'line', x1: SX, y1: SY, x2: f1(SX + SL * Math.cos(SB)), y2: f1(SY - SL * Math.sin(SB)), col: 'gold2', w: 9, at: 0, until: 2 },
            { t: 'circle', x: SX, y: SY, r: 8, fill: 'rose', col: 'rose', at: 0 }, { t: 'text', x: SX, y: 486, s: 'hinge', al: 'c', px: 18, col: 'rose', at: 0 },
            { t: 'line', x1: coinX - 15, y1: f1(SY - 14 - SM * SL * Math.sin(SB)), x2: coinX + 15, y2: f1(SY - 14 - SM * SL * Math.sin(SB)), col: 'lime', w: 8, at: 0, until: 2 }, { t: 'line', x1: coinX - 15, y1: coinY, x2: coinX + 15, y2: coinY, col: 'lime', w: 8, at: 2, dur: .1 },
            { t: 'angle', x: SX, y: SY, r: 90, a0: 0, a1: SB, col: 'violet', at: 7 }, { t: 'text', x: 212, y: 424, s: '$\\beta$', col: 'violet', at: 7 },
            { t: 'text', x: 715, y: 150, s: '$\\alpha = \\dfrac{Mg\\frac L2\\cos\\beta}{\\frac13ML^2} = \\dfrac{3g\\cos\\beta}{2L}$', al: 'c', px: 20, at: 8 }, { t: 'text', x: 830, y: 250, s: 'tip: $\\tfrac32g\\cos\\beta$', al: 'c', px: 23, col: 'gold', at: 9 }, { t: 'text', x: 830, y: 292, s: 'coin: $g$', al: 'c', px: 23, col: 'lime', at: 10 } ] },
        { k: 'eq', h: 'The inside of the stick drags the outside', lines: ['\\tfrac32g\\cos\\beta\\times\\cos\\beta > g \\;\\Rightarrow\\; \\beta < 35^\\circ', 'Mg\\tfrac L2 = \\tfrac12\\cdot\\tfrac13ML^2\\omega^2 \\;\\Rightarrow\\; \\omega^2 = \\frac{3g}L', 'v_{\\text{tip}} = \\sqrt{3gL} \\quad\\text{against}\\quad \\sqrt{2gL}'], box: 2, note: 'The last two lines: a pole falling from upright to flat, and a stone dropped from the height of its top.',
          n: "Take the downward part, and the coin is left behind from any angle below thirty five degrees. So who pulls the tip down? The rest of the stick. The inner part would love to fall faster, and can't, so it drags the outer part along. For a pole falling from upright, use energy. Its tip lands at root three g L. A dropped stone would do root two." },
        { k: 'q', q: 'A uniform rod of weight $W$ is hinged at one end and held level by a string at the other. The string is cut. Just after that, the upward force from the hinge is',
          qn: 'A rod of weight W is hinged at one end, and held level by a string at the other. Cut the string. Just after that, what is the force from the hinge?',
          o: ['$\\tfrac12W$', '$\\tfrac14W$', '$W$', 'zero'], c: 1, a: '$\\tfrac14W$',
          fig: [ { t: 'line', x1: 610, y1: 330, x2: 890, y2: 330, col: 'gold2', w: 12 }, { t: 'circle', x: 610, y: 330, r: 9, fill: 'rose', col: 'rose' }, { t: 'line', x1: 888, y1: 322, x2: 888, y2: 180, col: 'ink', w: 3 }, { t: 'line', x1: 866, y1: 262, x2: 910, y2: 242, col: 'red', w: 4 }, { t: 'arrow', x1: 750, y1: 338, x2: 750, y2: 410, col: 'rose' }, { t: 'text', x: 764, y: 400, s: '$W$', col: 'rose' }, { t: 'arrow', x1: 610, y1: 318, x2: 610, y2: 260, col: 'rose' }, { t: 'text', x: 624, y: 264, s: '$N$', col: 'rose' } ],
          w: ['$\\alpha = \\dfrac{3g}{2L}$, so the centre of mass starts down at $\\tfrac12L\\alpha = \\tfrac34g$', '$W - N = M\\cdot\\tfrac34g$, so $N = \\tfrac14W$', '$\\tfrac12W$ was right only until the cut'],
          an: 'A quarter of W. The centre starts down at three quarters of g, and only the missing quarter is held up. The force halves in an instant.' } ] },

      { t: 'Anything can be a pendulum', sub: 'Hang it up and time it', s: [
        { k: 'draw', h: 'Which pin swings fastest?',
          n: "Three metre rulers. One hangs from its end. One from just above its middle. One from somewhere in between. Which swings fastest? Pinned far from the centre, there's a strong pull back, but the ruler is hard to turn. Pinned close, it's easy to turn, but there's hardly any pull. The best is in between.",
          items: [
            ...ruler(190, 180, .5, 1.638, { at: 0, dur: .1 }), ...ruler(430, 240, .1, 1.938, { at: 0, dur: .1 }), ...ruler(670, 210, .2887, 1.524, { at: 0, dur: .1 }),
            { t: 'text', x: 190, y: 488, s: 'end', al: 'c', px: 20, at: 1 }, { t: 'text', x: 430, y: 488, s: 'near the middle', al: 'c', px: 20, at: 2 }, { t: 'text', x: 670, y: 488, s: 'in between', al: 'c', px: 20, col: 'gold', at: 3 },
            { t: 'text', x: 850, y: 170, s: '$\\tau = -Mgd\\,\\theta$', al: 'c', px: 22, col: 'rose', at: 5 }, { t: 'text', x: 838, y: 215, s: '$I = M(k^2+d^2)$', al: 'c', px: 19, at: 5.5 }, { t: 'text', x: 850, y: 290, s: '$d$: pin to centre', al: 'c', px: 19, col: 'blue', at: 6 } ] },
        { k: 'eq', h: 'The period of anything', lines: ['I\\alpha = -Mgd\\,\\theta', 'T = 2\\pi\\sqrt{\\frac I{Mgd}} = 2\\pi\\sqrt{\\frac{k^2+d^2}{gd}}', '\\text{shortest when } d = k'], box: 1, note: '$I_{\\text{cm}} = Mk^2$. For a metre ruler $k = \\dfrac L{\\sqrt{12}} = 0.29\\,\\text{m}$, and $T = 1.52\\,\\text{s}$.',
          n: "Tip it by a small angle, and the weight pulls back with M g d theta. That's minus a constant times theta, so it's simple harmonic, and the period drops out. Write I at the centre as M k squared. Then k squared over d, plus d, has to be as small as possible. Differentiate, and d equals k." },
        { k: 'draw', h: 'Two pins, one period',
          n: "Plot the period against d. It's huge near the middle, dips, then creeps up again. At the dip, the curve is flat, so a worn pin hardly changes the time. Clock makers like that. Now draw a level line. It cuts the curve twice: two different pins, one period. Multiply those distances, and you always get k squared. So two pins and a stopwatch give you g.",
          items: [
            { t: 'graph', x: 150, y: 140, w: 620, h: 320, xr: [0, .55], yr: [1.3, 2.5], fns: [{ f: '2*pi*sqrt((0.083333+x^2)/(9.81*x))', col: 'gold' }], xt: [[.1, '0.1'], [.2, '0.2'], [.3, '0.3'], [.4, '0.4'], [.5, '0.5']], yt: [[1.5, '1.5'], [2, '2.0']], at: 0, dur: 3 },
            { t: 'text', x: 146, y: 120, s: '$T$ / s', al: 'c', px: 19, at: 0 }, { t: 'text', x: 785, y: 480, s: '$d$ / m', px: 19, at: 0 },
            { t: 'circle', x: f1(150 + 620 * .2887 / .55), y: f1(460 - 320 * (.2243) / 1.2), r: 8, fill: 'lime', col: 'lime', at: 2 }, { t: 'text', x: f1(150 + 620 * .2887 / .55), y: 436, s: '$d = k$', al: 'c', px: 20, col: 'lime', at: 2 },
            { t: 'line', x1: 150, y1: f1(460 - 320 * .2753 / 1.2), x2: 740, y2: f1(460 - 320 * .2753 / 1.2), col: 'rose', w: 2.4, dash: [6, 6], at: 4 }, { t: 'circle', x: f1(150 + 620 * .2 / .55), y: f1(460 - 320 * .2753 / 1.2), r: 8, fill: 'rose', col: 'rose', at: 5 }, { t: 'circle', x: f1(150 + 620 * .4167 / .55), y: f1(460 - 320 * .2753 / 1.2), r: 8, fill: 'rose', col: 'rose', at: 5 },
            { t: 'text', x: 600, y: 220, s: '$d_1d_2 = k^2$', al: 'c', px: 26, at: 6 }, { t: 'text', x: 600, y: 290, s: '$T = 2\\pi\\sqrt{\\dfrac{d_1+d_2}g}$', al: 'c', px: 26, at: 6.5 } ] },
        { k: 'q', q: 'A uniform rod of length $L$ swings from one end. A small bob on a string would keep time with it if the string had length',
          qn: 'A uniform rod of length L swings from one end. How long a string would keep time with it?',
          o: ['$\\tfrac12L$', '$L$', '$\\tfrac34L$', '$\\tfrac23L$'], c: 3, a: '$\\tfrac23L$',
          fig: [ { t: 'line', x1: 590, y1: 170, x2: 900, y2: 170, col: 'dim', w: 4, at: 0 }, { t: 'line', x1: 680, y1: 172, x2: '680+240*sin(0.3*cos(2.2*t))', y2: '172+240*cos(0.3*cos(2.2*t))', col: 'gold2', w: 12, at: 0, dur: .1 }, { t: 'line', x1: 830, y1: 172, x2: '830+160*sin(0.3*cos(2.2*t))', y2: '172+160*cos(0.3*cos(2.2*t))', col: 'ink', w: 2.5, at: 0, dur: .1 }, { t: 'circle', x: '830+160*sin(0.3*cos(2.2*t))', y: '172+160*cos(0.3*cos(2.2*t))', r: 12, fill: 'lime', col: 'lime', at: 0 } ],
          w: ['$T = 2\\pi\\sqrt{\\dfrac{\\frac13ML^2}{Mg\\frac12L}} = 2\\pi\\sqrt{\\dfrac{2L}{3g}}$', 'Compare $2\\pi\\sqrt{\\ell/g}$: $\\ell = \\tfrac23L$', '$\\tfrac12L$ pretends all the mass is at the centre'],
          an: 'Two thirds of L. A third M L squared, over M g times half L. If you said a half, you put all the mass at the centre.' } ] },

      { t: 'Back to the chimney', sub: 'And how to collect the marks', s: [
        { k: 'draw', h: 'Too slow below, too fast above',
          n: "The chimney turns about its foot. A brick at distance r has to accelerate at r alpha, more and more the higher up it is. But gravity offers every brick the same. Low down, gravity offers too much, and those bricks are held back. High up, it offers too little, and they're dragged along. They cross over at two thirds of the height. So the lower part is always trying to hurry the upper part on, and only the brickwork passes the message up.",
          items: [
            { t: 'line', x1: 130, y1: 490, x2: 400, y2: 130, col: 'rose', w: 20, at: 0 }, { t: 'line', x1: 60, y1: 500, x2: 420, y2: 500, col: 'dim', w: 4, at: 0 }, { t: 'circle', x: 130, y: 490, r: 8, fill: 'ink', col: 'ink', at: 0 },
            { t: 'graph', x: 540, y: 150, w: 340, h: 300, xr: [0, 1.08], yr: [0, 1.7], fns: [{ f: '1.5*x', col: 'gold' }], xt: [[.6667, '2/3'], [1, 'top']], at: 1 }, { t: 'text', x: 850, y: 500, s: 'height $r/L$', al: 'c', px: 18, at: 1 }, { t: 'text', x: 785, y: 172, s: 'needed: $r\\alpha$', al: 'r', px: 20, col: 'gold', at: 1 },
            { t: 'line', x1: 540, y1: f1(450 - 300 / 1.7), x2: 872, y2: f1(450 - 300 / 1.7), col: 'blue', w: 3, at: 2 }, { t: 'text', x: 556, y: 250, s: 'gravity: $g\\sin\\theta$', px: 19, col: 'blue', at: 2 },
            ...[.15, .35].map(k => ({ t: 'arrow', x1: 130 + 270 * k, y1: 490 - 360 * k, x2: f1(130 + 270 * k - 70 * (1 - 1.5 * k)), y2: f1(490 - 360 * k - 52 * (1 - 1.5 * k)), col: 'lime', at: 3 })), { t: 'text', x: 64, y: 366, s: 'held back', px: 19, col: 'lime', at: 3 },
            ...[.85, 1].map(k => ({ t: 'arrow', x1: 130 + 270 * k, y1: 490 - 360 * k, x2: f1(130 + 270 * k + 110 * (1.5 * k - 1)), y2: f1(490 - 360 * k + 82 * (1.5 * k - 1)), col: 'gold', at: 4 })), { t: 'text', x: 430, y: 118, s: 'dragged on', px: 19, col: 'gold', at: 4 },
            { t: 'circle', x: f1(540 + 340 * .6667 / 1.08), y: f1(450 - 300 / 1.7), r: 7, fill: 'ink', col: 'ink', at: 5 } ] },
        { k: 'tip', oly: true, h: 'Where does it snap?', p: 'Cut it at distance $s$ from the top. Add up (missing force) $\\times$ (distance beyond the cut): $B = \\dfrac{Mg\\sin\\theta}{4L}\\,s^2\\left(1 - \\dfrac sL\\right)$. Largest at $s = \\tfrac23L$: one third of the way up, where $B = \\tfrac1{27}MgL\\sin\\theta$.',
          n: "How hard is it bent? Cut it in your mind, a distance s from the top, and add up the missing torques on everything above. You get s squared, times one minus s over L. That's biggest when s is two thirds of L: one third of the way up. Brick hates being bent, so that's where it goes. Real chimneys taper, so the place can shift, but that's the reason." },
        { k: 'tip', h: 'Round 2: name the axis, then find the hinge', p: '1. "Taking torques about the hinge:" and then the equation. 2. The hinge has no arm, so $\\tau = I\\alpha$ never shows its force. 3. For that, use $F = ma$ for the centre of mass. 4. Stuck on $I$? Carry on with the letter.',
          n: "In Round two, always name the axis, then write the equation. Want the force at the hinge? Torque can't see it, because it has no arm. Use F equals m a for the centre of mass. And if you can't find I, call it I, and carry on." },
        { k: 'xq', ctx: 'A uniform rod of mass $1.2\\,\\text{kg}$ and length $0.80\\,\\text{m}$ is hinged at one end. A small ball of mass $0.30\\,\\text{kg}$ is fixed to the other end. The rod is held level and released. Take $g = 9.81\\,\\text{m s}^{-2}$ and ignore friction.',
          ctxn: "In the style of Round two. A rod of mass one point two kilograms, nought point eight metres long, is hinged at one end. A small ball of nought point three kilograms is fixed to the other end. The rod is held level, and released.",
          fig: [ { t: 'line', x1: 620, y1: 425, x2: 850, y2: 425, col: 'gold2', w: 10, at: 0 }, { t: 'circle', x: 620, y: 425, r: 8, fill: 'rose', col: 'rose', at: 0 }, { t: 'circle', x: 860, y: 425, r: 15, fill: 'gold', col: 'gold', at: 0 }, { t: 'arrow', x1: 735, y1: 434, x2: 735, y2: 492, col: 'rose', at: 0 }, { t: 'text', x: 748, y: 486, s: '$1.2g$', col: 'rose', px: 19, at: 0 }, { t: 'arrow', x1: 860, y1: 442, x2: 860, y2: 486, col: 'rose', at: 0 }, { t: 'text', x: 872, y: 482, s: '$0.30g$', col: 'rose', px: 19, at: 0 } ],
          parts: [
            { q: 'Find the angular acceleration just after release.', qn: 'First, the angular acceleration just after release.', m: 4,
              a: ['M1 $I = \\tfrac13(1.2)(0.80)^2 + 0.30(0.80)^2$', 'A1 $I = 0.448\\,\\text{kg m}^2$', 'M1 About the hinge: $\\tau = 1.2g(0.40) + 0.30g(0.80) = 7.06\\,\\text{N m}$', 'A1 $\\alpha = 15.8\\,\\text{rad s}^{-2}$'],
              an: 'Add the two moments of inertia about the hinge. Add the two torques about the hinge. Divide, and alpha is fifteen point eight radians per second squared.' },
            { q: 'Find the force from the hinge at that moment.', qn: 'Next, the force from the hinge at that moment.', m: 3,
              a: ['M1 Down: $1.5g - N = 1.2(0.40\\alpha) + 0.30(0.80\\alpha)$', 'A1 Right side $= 0.72\\alpha = 11.35\\,\\text{N}$', 'A1 $N = 14.72 - 11.35 = 3.4\\,\\text{N}$, upwards'], w: 'Using $N = \\tfrac14W$ from the bare rod scores nothing: the ball changes it.',
              an: "Now F equals m a, downwards, for the two bodies together. Each has its own acceleration, r alpha. The hinge gives three point four newtons." },
            { q: 'Find the speed of the ball at the lowest point.', qn: 'Last, the speed of the ball at the lowest point.', m: 3,
              a: ['M1 $\\tfrac12I\\omega^2 = 1.2g(0.40) + 0.30g(0.80)$', 'A1 $\\omega = 5.62\\,\\text{rad s}^{-1}$', 'A1 $v = 0.80\\,\\omega = 4.5\\,\\text{m s}^{-1}$'],
              an: 'Energy. The rod drops by half its length, and the ball by all of it. Omega is five point six two, so the ball moves at four and a half metres per second.' } ] },
        { k: 'sum', p: ['$\\tau = I\\alpha$ about a named axis, with $I = \\sum mr^2$', 'Cut a shape into copies of itself; move axes with $+Md^2$', 'Each body its own equation; the tensions differ', 'Free end of a falling rod: up to $\\tfrac32g$', 'Hinge forces: $F = ma$ for the centre of mass', 'Pendulum: $T = 2\\pi\\sqrt{I/Mgd}$, shortest at $d = k$'],
          n: "So the chimney wasn't hit by anything. The top needed more than gravity could give it, the bottom had some to spare, and the bricks between them couldn't pass it on. One law did all of that, and the wheels, the coin and the pendulums. Torque equals I alpha. Just say which axis." } ] },
    ],
  });
})();
