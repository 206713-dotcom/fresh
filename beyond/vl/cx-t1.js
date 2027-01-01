// Complex numbers and symmetry, topic 1 — Complex functions. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: the number going in gold, the answer blue, the thing that multiplies lime, zeros rose, poles violet.
(function () {
  const PI = Math.PI, TAU = PI * 2, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k, ease = k => { k = cl(k); return k * k * (3 - 2 * k); };
  const T = (x, y, s, at, col, px, al) => ({ t: 'text', x, y, s, at, col, px: px || 21, al }), S = (it, step) => Object.assign(it, { step });
  const fx = (h, n, items, d2) => ({ k: 'fx', h, n, items, d2(g, u, t, TT, K) { const at = k => t - BVLCore.uAt(this, k) * this.d; d2(g, { t, at, on: (k, d) => ease(at(k) / (d || .9)), C: K.C, K, say: (s, x, y, c, px, al) => K.label(g, s, x, y, c, px || 22, al || 'center', '600') }); } });
  const mul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]], add = (a, b) => [a[0] + b[0], a[1] + b[1]], sub = (a, b) => [a[0] - b[0], a[1] - b[1]], pol = (r, w) => [r * Math.cos(w), r * Math.sin(w)], inv = z => { const d = z[0] * z[0] + z[1] * z[1]; return [z[0] / d, -z[1] / d]; }, pw = (z, n) => { let r = [1, 0]; for (let i = 0; i < n; i++) r = mul(r, z); return r; };
  // a plane on the board: where a number goes, and its axes
  const plane = (K, g, x, y, u, rx, ry) => { K.line(g, x - rx, y, x + rx, y, K.C.axis, 1.3); K.line(g, x, y - ry, x, y + ry, K.C.axis, 1.3); return z => [x + z[0] * u, y - z[1] * u]; };
  const ring = (g, x, y, r, c, w, dash) => { g.save(); g.strokeStyle = c; g.lineWidth = w || 2; if (dash) g.setLineDash(dash); g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke(); g.restore(); };
  const fade = (g, a, f) => { if (a <= 0) return; g.save(); g.globalAlpha *= cl(a); f(); g.restore(); };
  const shape = (g, P, fill, stroke, w) => { g.beginPath(); P.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = w || 3; g.lineJoin = 'round'; g.stroke(); } };

  /* ---------- the wing: a circle through 1, the exact flow of air round it, and z + s/z ---------- */
  const CC = [-.1, .12], CR = Math.hypot(1.1, .12), AL = .1, BE = Math.atan2(.12, 1.1), jou = (z, s) => add(z, mul([s, 0], inv(z)));
  let FLOW = null; const flow = () => {   // stream lines followed by Runge–Kutta; the air leaves the circle at z = 1
    if (FLOW) return FLOW; const v = z => { const q = inv(sub(z, CC)), a = pol(1, -AL), b = mul(mul([CR * CR, 0], pol(1, AL)), mul(q, q)), c = mul([0, 2 * CR * Math.sin(AL + BE)], q), f = add(sub(a, b), c), m = Math.hypot(...f) + 1e-9; return [f[0] / m, -f[1] / m]; };
    FLOW = []; for (let i = -7; i <= 7; i++) { let z = [-4.7, i * .27 - .55]; const L = [z]; for (let n = 0; n < 700 && z[0] < 4.7; n++) { const h = .05, a = v(z), b = v(add(z, mul([h / 2, 0], a))), c = v(add(z, mul([h / 2, 0], b))), d = v(add(z, mul([h, 0], c))); z = [z[0] + h / 6 * (a[0] + 2 * b[0] + 2 * c[0] + d[0]), z[1] + h / 6 * (a[1] + 2 * b[1] + 2 * c[1] + d[1])]; if (n % 2) L.push(z); } FLOW.push(L); } return FLOW;
  };
  const wing = s => Array.from({ length: 181 }, (_, i) => jou(add(CC, pol(CR, i / 180 * TAU)), s));

  /* ---------- the sphere unrolled: real longitudes and latitudes, and small round discs on the ground ---------- */
  const merc = f => Math.log(Math.tan(PI / 4 + f / 2)), DEG = PI / 180;

  const R5 = [[-.331989, 0], [1.005067, .937259], [1.005067, -.937259], [-.839072, .943852], [-.839072, -.943852]];   // the zeros of z⁵ + 3z + 1
  const quart = z => add(add(pw(z, 4), mul([5, 0], z)), [1, 0]);

  BVL.add('cx-t1', {
    title: 'Complex functions',
    intro: 'Multiplying by a complex number is a turn and a stretch. That one picture explains Euler’s formula, cube roots, a way to count solutions without finding them, and how a circle becomes the wing of an aeroplane.',
    chapters: [
      { t: 'A wing made from a circle', sub: 'One line of algebra', s: [
        fx('Watch the back edge',
          "Here's a circle, with air streaming past it. That flow is known exactly. Now treat every point as a number, call it z, and add one over z. Keep your eye on the right-hand end. That's a wing, and the air still fits round it. Nobody drew that shape. And it went sharp at one single point. By the end, you'll know why.",
          [T(480, 500, 'every point $z$ moves to $\\;z+\\dfrac1z$', 2, 'gold2', 24, 'c')],
          (g, q) => {
            const { K, C, t, at, on } = q, s = ease((at(2) - 1.8) / 5), M = z => [470 + 104 * z[0], 292 - 104 * z[1]]; g.save(); g.beginPath(); g.rect(30, 100, 900, 360); g.clip();
            g.strokeStyle = 'rgba(140,200,255,.75)'; g.lineWidth = 2.2; g.setLineDash([22, 13]); g.lineDashOffset = -t * 62; g.globalAlpha *= on(0, 1.4); flow().forEach(L => { g.beginPath(); L.forEach((z, i) => { const p = M(jou(z, s)); i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); }); g.stroke(); }); g.setLineDash([]);
            shape(g, wing(s).map(M), '#2c3a2a', C.gold, 4); if (at(6) > 0) { const p = M([2, 0]); fade(g, on(6), () => ring(g, p[0], p[1], 15 + 4 * Math.sin(3 * at(6)), C.rose, 3)); } g.restore();
          }),
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Multiply and take roots by turning arrows', 'See a whole function in one coloured picture', 'Count solutions without solving anything', 'Test which functions keep angles', 'Say why the wing is sharp at the back'],
          n: "And it all comes from one idea: multiplying is turning." },
      ] },

      { t: 'i is a quarter turn', sub: 'What multiplying really does', s: [
        fx('Half of a half turn',
          "Start with the number one: an arrow, one step to the right. Multiply it by minus one, and it points left. That's a half turn. So what could you do twice, to make a half turn? A quarter turn. Call it i. One becomes i, straight up. Do it again, and you land on minus one. That's all i squared equals minus one ever meant.",
          [T(640, 190, '$\\times(-1)$: half a turn', 1, 'rose', 25), T(640, 270, '$\\times\\, i$: a quarter turn', 4, 'lime', 25), T(640, 350, '$i\\times i = -1$', 7, 'gold', 29)],
          (g, q) => {
            const { K, C, at, on } = q, X = 320, Y = 315, R = 165, M = plane(K, g, X, Y, R, 235, 212); ring(g, X, Y, R, 'rgba(228,238,178,.35)', 1.8);
            const w = at(3) < 0 ? PI * ease(at(1) / 1.6) : at(6) < 0 ? PI * (1 - ease(at(3) / 1)) : at(7) < 0 ? PI / 2 * ease(at(6) / 1.3) : PI / 2 * (1 + ease(at(7) / 1.3)), quarter = at(6) > 0;
            [[[1, 0], '1', 24, 24, 0], [[0, 1], 'i', 24, -8, 6.6], [[-1, 0], '−1', -28, 24, 1.6]].forEach(([z, s, dx, dy, k]) => fade(g, on(k), () => { const p = M(z); K.dot(g, p[0], p[1], 7, C.gold2); q.say(s, p[0] + dx, p[1] + dy, C.ink, 27); }));
            if (w > .02) { g.save(); g.strokeStyle = quarter ? C.lime : C.rose; g.lineWidth = 4; g.beginPath(); g.arc(X, Y, 62, 0, -w, true); g.stroke(); g.restore(); }
            if (quarter && at(7) > 0) { const p = M([0, 1]); K.arrow(g, X, Y, p[0], p[1], 'rgba(232,189,98,.4)', 4, 1, 14); } const p = M(pol(1, w)); K.arrow(g, X, Y, p[0], p[1], C.gold, 6, on(0), 18);
          }),
        { k: 'draw', h: 'Turn and stretch',
          n: "Every complex number is an arrow like that, with a length and an angle. Here's w: length one point two, angle thirty degrees. Now multiply every point of this letter F by w. The whole F turns by thirty degrees, and gets one point two times bigger. So lengths multiply, and angles add. That's the only rule you need today.",
          items: [
            { t: 'cplane', cx: 300, cy: 318, w: 500, hh: 405, R: 2.1, c: [.1, .8], mul: { by: [1.0392, .6] }, go: 2.4, dur: 2.6, at: 0 },
            T(595, 190, '$|w| = 1.2$', 1, 'blue', 25), T(595, 236, '$\\arg w = 30^\\circ$', 1.5, 'blue', 25), T(595, 340, '$|zw| = |z|\\,|w|$', 4, 'gold', 27), T(580, 394, '$\\arg zw = \\arg z+\\arg w$', 4.5, 'gold', 22)] },
        { k: 'eq', h: 'Why the angles add', lines: ['(\\cos\\alpha+i\\sin\\alpha)(\\cos\\beta+i\\sin\\beta)', '= (\\cos\\alpha\\cos\\beta-\\sin\\alpha\\sin\\beta)+i\\,(\\sin\\alpha\\cos\\beta+\\cos\\alpha\\sin\\beta)', '= \\cos(\\alpha+\\beta)+i\\sin(\\alpha+\\beta)'], box: 2, at: [0, 1, 3],
          n: "Take two arrows of length one, and multiply out the brackets. i squared is minus one, so you get cos cos, minus sine sine. But that's the cos of a sum, and the other bit is the sine of a sum. Two formulas you once learnt by heart, and they're one fact: turns add up." },
        { k: 'q', q: '$(1+i)^{20}$ equals', qn: 'What is one plus i, to the power twenty?',
          o: ['$1024$', '$-1024$', '$1+i^{20} = 2$', '$-2^{20}$'], c: 1, a: '$(1+i)^{20} = -1024$',
          fig: [{ t: 'cplane', cx: 745, cy: 300, w: 330, hh: 330, R: 1.7, c: [.45, .45], pts: [{ z: [1, 1], arrow: 1, lab: '1 + i', dx: 8 }] }],
          w: ['Length $\\sqrt2$, so $(\\sqrt2)^{20} = 2^{10} = 1024$', 'Angle $20\\times45^\\circ = 900^\\circ$: two full turns and a half', 'A forgets the last half turn; D forgets the root in $\\sqrt2$'],
          an: "Minus one thousand and twenty four. The length is root two, and that to the twentieth is two to the tenth. The angle is twenty times forty five: nine hundred degrees. That's two full turns and a half, so it points left." },
      ] },

      { t: 'Round the circle', sub: 'Euler’s formula, and roots', s: [
        fx('A point that always turns left',
          "Here's a point with one rule: move at right angles to your own arrow. So at z, its velocity is i times z. It never gets closer to the middle, and never further away. So it goes round, at speed one. After time theta, it's turned by the angle theta. But a thing that grows at i times itself is e to the i theta. So that must be the same point! And after half a turn, e to the i pi is minus one.",
          [T(585, 175, "$z' = i\\,z$", 1, 'lime', 29), T(585, 285, '$e^{i\\theta} = \\cos\\theta+i\\sin\\theta$', 6, 'gold', 23), T(585, 385, '$e^{i\\pi} = -1$', 7, 'gold2', 31)],
          (g, q) => {
            const { K, C, at, on } = q, X = 290, Y = 315, R = 150, M = plane(K, g, X, Y, R, 235, 212), w = at(2) < 0 ? 0 : at(4) < 0 ? TAU * at(2) / (at(2) - at(4)) : at(7) < 0 ? 1.1 * (1 - (1 - cl(at(4) / 2.2)) ** 2) : mix(1.1, PI, ease(at(7) / 2)), p = M(pol(1, w)), v = mul([0, .62], pol(1, w));
            g.save(); g.strokeStyle = C.gold2; g.lineWidth = 3; g.beginPath(); g.arc(X, Y, R, 0, -w, true); g.stroke(); g.restore(); ring(g, X, Y, R, 'rgba(228,238,178,.25)', 1.6);
            K.arrow(g, X, Y, p[0], p[1], C.gold, 5, on(0), 16); if (at(.6) > 0) K.arrow(g, p[0], p[1], p[0] + v[0] * R, p[1] - v[1] * R, C.lime, 4.5, on(.6), 15); K.dot(g, p[0], p[1], 8, C.gold2);
            if (at(4) > .6) { const a = w; g.save(); g.strokeStyle = C.ink; g.lineWidth = 2.5; g.beginPath(); g.arc(X, Y, 44, 0, -a, true); g.stroke(); g.restore(); q.say('θ', X + 66 * Math.cos(a / 2), Y - 66 * Math.sin(a / 2), C.ink, 24); }
          }),
        fx('Three cube roots',
          "Angles add, so cubing a number triples its angle. Let z walk once round its circle. Its cube goes round three times. So it passes every spot three times. Say you want the cube roots of eight i, straight up. There's one. There's two. And there's three. So a cube root isn't a number. It's a triangle.",
          [T(250, 505, '$z$, with $|z| = 2$', 1, 'gold', 22, 'c'), T(700, 505, '$z^3$, with $|z^3| = 8$', 2, 'blue', 22, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, R = 150, A = plane(K, g, 250, 300, R, 185, 180), B = plane(K, g, 700, 300, R, 185, 180), hit = [30, 150, 270].map(a => a * DEG); ring(g, 250, 300, R, 'rgba(232,189,98,.5)', 2); ring(g, 700, 300, R, 'rgba(140,200,255,.5)', 2);
            const len = Math.max(1, at(1) - at(4) - .4); let w = TAU * ease(at(1) / len); if (at(5) > 0) w = at(6) < 0 ? mix(0, hit[0], ease(at(5) / .9)) : at(7) < 0 ? mix(hit[0], hit[1], ease(at(6) / .95)) : mix(hit[1], hit[2], ease(at(7) / 1));
            fade(g, on(4), () => { const p = B([0, 1]); ring(g, p[0], p[1], 15, C.rose, 3.4); q.say('8i', p[0] + 36, p[1] - 8, C.rose, 26); }); if (at(9) > 0) fade(g, on(9), () => shape(g, hit.map(a => A(pol(1, a))), 'rgba(232,189,98,.16)', C.gold2, 3));
            hit.forEach((a, i) => fade(g, on(5.7 + i), () => { const p = A(pol(1, a)); K.dot(g, p[0], p[1], 10, C.rose); q.say(['30°', '150°', '270°'][i], p[0] + [38, -40, 42][i], p[1] + [-14, -14, 8][i], C.rose, 23); }));
            const p = A(pol(1, w)), r = B(pol(1, 3 * w)); K.arrow(g, 250, 300, p[0], p[1], C.gold, 5, on(0), 16); K.arrow(g, 700, 300, r[0], r[1], C.blue, 5, on(.6), 16); [[250, w, C.gold], [700, 3 * w, C.blue]].forEach(([x, a, c]) => { if (a < .03) return; g.save(); g.strokeStyle = c; g.lineWidth = 3; g.beginPath(); for (let i = 0; i <= 90; i++) { const v = a * i / 90, rr = 30 + 3.2 * v; i ? g.lineTo(x + rr * Math.cos(v), 300 - rr * Math.sin(v)) : g.moveTo(x + rr, 300); } g.stroke(); g.restore(); });
          }),
        { k: 'calc', h: 'Four fourth roots', q: 'Solve $z^4 = -16$. Then write $z^4+16$ as a product of two real quadratics.',
          qn: 'Solve z to the fourth equals minus sixteen. Then write z to the fourth plus sixteen as a product of two real quadratics.',
          fig: [{ t: 'cplane', cx: 760, cy: 290, w: 330, hh: 330, R: 2.9, ticks: 0, pts: [] }, S({ t: 'circle', x: 760, y: 290, r: 2 * 165 / 2.9, col: 'dim' }, 0), ...[45, 135, 225, 315].map((a, i) => S({ t: 'arrow', x1: 760, y1: 290, x2: 760 + 113.8 * Math.cos(a * DEG), y2: 290 - 113.8 * Math.sin(a * DEG), col: i % 3 ? 'blue' : 'gold', w: 4.4 }, i ? 2 : 1)), S(T(858, 196, '$45^\\circ$', null, 'gold', 21), 1)],
          steps: [
            { s: '$|z|^4 = 16$, so $|z| = 2$', why: 'lengths multiply', n: 'The length first. Something to the fourth is sixteen, so the length is two.' },
            { s: '$4\\theta = 180^\\circ+360^\\circ k$', why: '$-16$ points left, and full turns are free', n: 'Minus sixteen points left. So four times the angle is a hundred and eighty, plus any number of full turns.' },
            { s: '$\\theta = 45^\\circ,\\;135^\\circ,\\;225^\\circ,\\;315^\\circ$', why: 'after four, they repeat', n: 'Divide by four. Forty five degrees, then steps of ninety: the corners of a square.' },
            { s: '$z = \\sqrt2\\,(\\pm1\\pm i)$', why: '$2\\cos45^\\circ = \\sqrt2$', n: 'In ordinary form: root two, times plus or minus one, plus or minus i.' },
            { s: '$(z^2-2\\sqrt2\\,z+4)(z^2+2\\sqrt2\\,z+4)$', why: 'sum $\\pm2\\sqrt2$, product $|z|^2 = 4$', n: "Now pair each root with its mirror image. Each pair adds up to something real, and multiplies to four. So it factors, even though it has no real zeros." } ] },
        { k: 'tip', warn: true, h: 'Roots come in sets', wrong: '$\\sqrt{-1}\\,\\sqrt{-1} = \\sqrt{(-1)(-1)} = \\sqrt1 = 1$',
          p: 'The left side is $i\\times i = -1$. Every number except $0$ has two square roots, and the rule $\\sqrt a\\sqrt b = \\sqrt{ab}$ swaps one for the other half way.',
          n: "Here's a proof that minus one equals one. So something's broken. It's the rule for multiplying roots. With negative numbers, it can quietly swap one square root for the other.", strikeAt: 2 },
        { k: 'q', q: 'The five solutions of $z^5 = 1$ add up to', qn: 'What do the five solutions of z to the fifth equals one add up to?',
          o: ['$1$', '$5$', '$0$', '$i$'], c: 2, a: 'They add up to $0$',
          fig: [{ t: 'cplane', cx: 750, cy: 290, w: 330, hh: 330, R: 1.45, nth: 5, dur: 4 }],
          w: ['They are the corners of a regular pentagon', 'Turn it by $72^\\circ$: same five points, so the same sum', 'Only $0$ stays put when you turn it'],
          an: "Nought. They're the corners of a regular pentagon. Turn it by a fifth of a turn, and you get the same five points, so the same sum. And only nought doesn't move when you turn it. If you said one, you forgot the other four." },
      ] },

      { t: 'Painting a function', sub: 'Four dimensions on a flat screen', s: [
        { k: 'draw', h: 'Colour each point by its answer',
          n: "How do you draw the graph of one of these? A point goes in and a point comes out, so you'd need four dimensions. We're a bit short. So paint instead. Give every point the colour of its answer. The colour tells you the angle: gold for positive, green near i, blue for negative, violet near minus i. The rings tell you the size: at each edge it doubles. This one's just f of z equals z. And at nought, every colour meets.",
          items: [{ t: 'colour', cx: 320, cy: 312, w: 540, hh: 400, f: 'id', span: 4, key: 1, at: 2.5 }, T(610, 165, '$f(z) = z$', 7, 'gold2', 29), T(610, 425, 'colour: the angle', 5, 'ink', 21), T(610, 468, 'rings: the size', 6, 'ink', 21)] },
        fx('Zeros and poles',
          "Now z cubed, minus one. There are three places where all the colours meet. Those are its zeros, in a triangle again. Next, this fraction. It has two zeros, at one and minus one. Walk round a zero, and the arrow of the answer turns once, the same way as you. Now walk round i, where the bottom is nought. The arrow turns backwards! That's a pole, where the answer runs off to infinity.",
          [{ t: 'colour', cx: 320, cy: 300, w: 540, hh: 390, span: 5, seq: [{ f: 'unity', p: 3 }, { f: 'rat', p: { z: [[1, 0], [-1, 0]], p: [[0, 1], [0, -1]] }, at: 3 }], at: 0 }, Object.assign(T(625, 150, '$z^3-1$', 0, 'gold2', 28), { until: 3 }), T(625, 150, '$\\dfrac{z^2-1}{z^2+1}$', 3.3, 'gold2', 27)],
          (g, q) => {
            const { K, C, at, on } = q, M = z => [320 + 108 * z[0], 300 - 108 * z[1]], f = z => mul(sub(mul(z, z), [1, 0]), inv(add(mul(z, z), [1, 0])));
            if (at(5) < 0) return; const pole = at(6) > 0, c = pole ? [0, 1] : [1, 0], a = pole ? TAU * ease((at(6) - .8) / 4.2) : TAU * ease(at(5) / 3.9), z = add(c, pol(.38, a)), p = M(z), m = M(c), v = f(z), w = Math.atan2(v[1], v[0]);
            ring(g, m[0], m[1], 41, '#0a1914', 5); ring(g, m[0], m[1], 41, C.ink, 2.4); K.dot(g, p[0], p[1], 10, '#0a1914'); K.dot(g, p[0], p[1], 7, C.ink);
            const X = 765, Y = 335, R = 88; ring(g, X, Y, R, C.dim, 2); let s = 0; const H = LA.cx.hue; for (let i = 0; i < 72; i++) { const h = H(i * TAU / 72); g.strokeStyle = `rgb(${h.map(Math.round)})`; g.lineWidth = 13; g.beginPath(); g.arc(X, Y, R, -(i + 1.1) * TAU / 72, -i * TAU / 72); g.stroke(); } K.arrow(g, X, Y, X + 70 * Math.cos(w), Y - 70 * Math.sin(w), C.ink, 5, 1, 16);
            q.say('the answer’s arrow', X, 218, C.ink, 20); q.say(pole ? 'pole: backwards' : 'zero: forwards', X, 462, pole ? C.violet : C.rose, 23);
          }),
        { k: 'q', q: 'What sits at the point on the left?', qn: 'Look at the two points where all the colours meet. What is the one on the left?',
          o: ['a simple zero', 'a double zero', 'a simple pole', 'a double pole'], c: 3, a: 'A double pole: every colour twice, backwards',
          fig: [{ t: 'colour', cx: 700, cy: 290, w: 270, hh: 340, span: 3.6, key: 1, f: 'rat', p: { z: [[1, 0]], p: [[-1, 0], [-1, 0]] } }],
          w: ['Go once round it: each colour comes by twice', 'The order is the other way round from the wheel, so it is a pole', 'The picture is $\\dfrac{z-1}{(z+1)^2}$'],
          an: "A double pole. Go once round it, and each colour comes by twice, so it's double. Then check the order against the little wheel. It runs the other way, so it's a pole, not a zero." },
      ] },

      { t: 'Counting without solving', sub: 'The argument principle', s: [
        fx('Follow the arrows',
          "Walk z once round a loop. There are three zeros here, two inside and one outside. From each one, draw an arrow to z. The two from inside make a full turn. The one from outside just swings out, and comes back. Now multiply the three together: that's f of z, on the right. Angles add, so it goes round nought exactly twice. So the turns count the zeros inside. Poles count minus one.",
          [T(475, 503, 'turns of $f(z)$ round $0$ $\\;=\\;$ zeros inside $-$ poles inside', 7, 'gold', 24, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, Z = [[.5, .35], [-.55, -.3], [1.95, .5]], cs = [C.rose, C.green, C.dim], u = 104, A = plane(K, g, 235, 290, u, 205, 172), B = plane(K, g, 700, 290, 1, 200, 172), R = 1.2, f = z => Z.reduce((s, a) => mul(s, sub(z, a)), [1, 0]), mx = 6.3, h = v => B([v[0] / mx * 160, v[1] / mx * 160]);
            const a = at(5) < 0 ? TAU * ease(at(2.3) / (at(2.3) - at(5))) : TAU * ease((at(5) - 1) / 6.5), z = pol(R, a), p = A(z); ring(g, 235, 290, R * u, 'rgba(232,189,98,.55)', 2.4);
            q.say('z', 408, 130, C.gold, 24); q.say('f(z)', 875, 130, C.blue, 24);
            Z.forEach((c, i) => fade(g, on(1 + i * .25), () => { const r = A(c); if (at(2) > 0) K.arrow(g, r[0], r[1], p[0], p[1], cs[i], 3.4, on(2), 13); K.dot(g, r[0], r[1], 8, cs[i]); })); K.dot(g, p[0], p[1], 9, C.gold);
            if (at(5) > 0) { K.poly(g, Array.from({ length: 200 }, (_, i) => h(f(pol(R, a * i / 199)))), 1, C.blue, 3.4); const v = h(f(z)); K.arrow(g, 700, 290, v[0], v[1], C.gold2, 4, 1, 14); let n = 0, pr = f([R, 0]); for (let i = 1; i <= 120; i++) { const c = f(pol(R, a * i / 120)), d = mul(c, [pr[0], -pr[1]]); n += Math.atan2(d[1], d[0]); pr = c; } q.say((n / TAU).toFixed(1) + ' turns', 612, 442, C.blue, 24); }
          }),
        fx('The dog and the tree',
          "To use that, you need a dog. You walk once round a tree, three metres away. Your dog's on a leash, two metres long, and it runs where it likes. Can it go round the tree a different number of times from you? No. The leash can't reach the tree. So it goes round once as well. Now, you're the largest part of a function. The dog is the whole function.",
          [T(630, 185, 'you: $3z$', 7, 'gold', 23), T(630, 240, 'dog: $z^5+3z+1$', 8, 'blue', 23), T(630, 295, 'leash: $|z^5+1| \\le 2$', 8.4, 'dim', 22)],
          (g, q) => {
            const { K, C, t, at, on } = q, X = 320, Y = 318, u = 50, a = .1 + TAU * ease(at(1) / (at(1) - at(6))) * .999 + Math.max(0, at(6)) * .22, z = pol(1, a), me = [X + 3 * u * z[0], Y - 3 * u * z[1]], d = add(add(pw(z, 5), mul([3, 0], z)), [1, 0]), dog = [X + u * d[0], Y - u * d[1]];
            [[46, '#2f6b46'], [34, '#3f8457'], [20, '#57a06f']].forEach(([r, c], i) => { g.fillStyle = c; g.beginPath(); for (let j = 0; j <= 60; j++) { const w = j / 60 * TAU, rr = r + 3.5 * Math.sin(7 * w + i * 2); g.lineTo(X + rr * Math.cos(w), Y + rr * Math.sin(w)); } g.fill(); }); ring(g, X, Y, 3 * u, 'rgba(232,189,98,.5)', 2.2, [8, 8]);
            if (at(2) > 0) { const L = Array.from({ length: 160 }, (_, i) => { const b = .1 + (a - .1) * i / 159, y = pol(1, b), e = add(add(pw(y, 5), mul([3, 0], y)), [1, 0]); return [X + u * e[0], Y - u * e[1]]; }); fade(g, on(2) * .75, () => K.poly(g, L, 1, C.blue, 2.4)); fade(g, on(2), () => { K.line(g, me[0], me[1], dog[0], dog[1], C.ink, 2.4); const s = [dog[0] - me[0], dog[1] - me[1]], w = Math.atan2(s[1], s[0]); g.save(); g.translate(dog[0], dog[1]); g.rotate(w + .6 * Math.sin(5 * t)); g.fillStyle = '#c98f5a'; g.beginPath(); g.ellipse(0, 0, 15, 8, 0, 0, TAU); g.fill(); g.beginPath(); g.arc(15, 0, 7.5, 0, TAU); g.fill(); g.strokeStyle = '#c98f5a'; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.moveTo(-14, 0); g.lineTo(-23, 5 * Math.sin(14 * t)); g.stroke(); g.restore(); }); }
            fade(g, on(1), () => { g.save(); g.translate(me[0], me[1]); g.rotate(-a); g.fillStyle = C.gold; g.beginPath(); g.ellipse(0, 0, 10, 17, 0, 0, TAU); g.fill(); g.fillStyle = '#3a2a20'; g.beginPath(); g.arc(0, 0, 8.5, 0, TAU); g.fill(); g.restore(); });
          }),
        { k: 'calc', h: 'Where are the five solutions?', q: 'How many solutions of $z^5+3z+1 = 0$ have $|z|<1$? How many have $1<|z|<2$?',
          qn: 'How many solutions of z to the fifth, plus three z, plus one, equals nought, have length less than one? And how many lie between one and two?',
          fig: [{ t: 'cplane', cx: 755, cy: 292, w: 350, hh: 350, R: 2.35, ticks: 0, pts: [] }, S({ t: 'circle', x: 755, y: 292, r: 175 / 2.35, col: 'gold', w: 3 }, 0), S({ t: 'circle', x: 755, y: 292, r: 350 / 2.35, col: 'blue', w: 3 }, 2), S(T(755, 384, '$|z| = 1$', null, 'gold', 19, 'c'), 0), S(T(852, 148, '$|z| = 2$', null, 'blue', 19), 2), ...R5.map(z => S({ t: 'circle', x: 755 + z[0] * 175 / 2.35, y: 292 - z[1] * 175 / 2.35, r: 7, fill: 'rose', col: 'rose' }, z[1] ? 3 : 1))],
          steps: [
            { s: 'On $|z| = 1$: $\\;|3z| = 3 > 2 \\ge |z^5+1|$', why: 'pick the largest part', n: 'On the circle of radius one, three z has length three, and the rest at most two. So the leash is short enough.' },
            { s: '$3z$ turns once, so one solution inside', why: 'same turns, no poles', n: 'Three z goes round once. So the whole function does too: exactly one solution inside.' },
            { s: 'On $|z| = 2$: $\\;|z^5| = 32 > 7 \\ge |3z+1|$', why: 'a new circle, a new largest part', n: "On radius two, z to the fifth has length thirty two, and the rest is at most seven." },
            { s: '$z^5$ turns $5$ times: five inside, so $5-1 = 4$ between', why: 'none sits on $|z| = 1$ itself', n: "That goes round five times, so all five are inside radius two. Take away the first one. Four in between." } ] },
        { k: 'def', term: 'The fundamental theorem of algebra', text: 'A polynomial of degree $n \\ge 1$ has exactly $n$ complex zeros, counted with their order.',
          n: "You can do that with any polynomial. On a big enough circle, the highest power beats all the rest. So degree n means n turns, and n zeros, if you count a double one twice. That's the fundamental theorem of algebra, proved with a dog." },
        { k: 'q', q: '$f(z) = \\dfrac{(z-1)^2}{z^3}$, and $z$ walks once round $|z| = 2$. How often does $f(z)$ go round $0$?', qn: 'Take z minus one, squared, over z cubed. Now z walks once round the circle of radius two. How often does f of z go round nought?',
          o: ['$2$ times', '$5$ times', '$1$ time', '$-1$ time'], c: 3, a: '$2-3 = -1$: once, backwards',
          w: ['Inside: a double zero at $1$ and a triple pole at $0$', 'Turns $=$ zeros $-$ poles $= 2-3$', 'A forgets the pole, B adds it, C loses the direction'],
          an: "Minus one: once, backwards. There's a double zero at one and a triple pole at nought, both inside. Two minus three. Five adds what you should take away." },
      ] },

      { t: 'One derivative, every direction', sub: 'Maps that keep angles', s: [
        fx('A tiny square stays a square',
          "Now zoom in on one point. The derivative is the limit you know from school, but the little step h is complex now. It can come from any side, and every side has to agree. So near the point, f just multiplies each h by one number, f dash. And multiplying turns and stretches. Here's z squared, near one plus i. F dash is two plus two i. So the square turns by forty five degrees, and gets two point eight times longer.",
          [T(235, 503, 'steps $h$ from $1+i$', 1, 'gold', 22, 'c'), T(690, 503, '$f(a+h)-f(a) \\approx f\'(a)\\,h$', 3, 'blue', 22, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, a = [1, 1], eps = .055, k = 46 / eps, f = z => mul(z, z), e = ease((at(7) - .2) / 2.6), dirs = Array.from({ length: 8 }, (_, i) => mul([eps, 0], [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]][i])), hue = i => `rgb(${LA.cx.hue(i * TAU / 8).map(Math.round)})`;
            const A = plane(K, g, 235, 300, k, 170, 170), B = plane(K, g, 690, 300, k, 225, 185), im = h => { const d = sub(f(add(a, h)), f(a)), m = pol(Math.pow(Math.hypot(...d) / Math.hypot(...h), e), (Math.atan2(d[1], d[0]) - Math.atan2(h[1], h[0]) + TAU) % TAU * e); return mul(h, m); }, edge = F => Array.from({ length: 80 }, (_, i) => { const s = Math.floor(i / 20), v = (i % 20) / 20, c = [[1, -1], [1, 1], [-1, 1], [-1, -1], [1, -1]]; return F([eps * mix(c[s][0], c[s + 1][0], v), eps * mix(c[s][1], c[s + 1][1], v)]); });
            fade(g, on(.5), () => shape(g, edge(A), 'rgba(232,189,98,.13)', C.gold, 3.4)); dirs.forEach((h, i) => { const o = on(1.2 + i * .1, .5); if (o > 0) { const p = A(h); K.arrow(g, 235, 300, p[0], p[1], hue(i), 3.6, o, 12); } });
            K.arrow(g, 412, 215, 470, 215, C.lime, 4, on(3)); if (on(3) > .5) q.say('f', 440, 192, C.lime, 26);
            fade(g, on(3.4), () => { shape(g, edge(h => B(im(h))), 'rgba(140,200,255,.14)', C.blue, 3.4); dirs.forEach((h, i) => { const p = B(im(h)); K.arrow(g, 690, 300, p[0], p[1], hue(i), 3.6, 1, 12); }); }); K.dot(g, 235, 300, 6, C.ink); if (on(3.4) > .5) K.dot(g, 690, 300, 6, C.ink);
            if (e > .9) fade(g, (e - .9) * 10, () => { q.say('45°', 874, 262, C.ink, 23); g.strokeStyle = C.ink; g.lineWidth = 2.4; g.beginPath(); g.arc(690, 300, 160, 0, -PI / 4, true); g.stroke(); });
          }),
        { k: 'draw', h: 'A whole grid, carried by $z^2$',
          n: "Do that everywhere at once. Here's a grid, and here's where z squared takes it. The lines bend, but every crossing is still a right angle. Maps like this are called conformal. There's one exception, in the corner, at nought. There f dash is nought, and the right angle has opened into a straight line. Angles double. Remember that.",
          items: [{ t: 'cmap', cx: 480, cy: 305, w: 860, hh: 380, f: 'sq', x: [0, 1.7], y: [0, 1.7], st: .17, R: 4.1, c: [0, 1.5], go: 1, dur: 3.6, at: 0 }, { t: 'circle', x: 480, y: 462, r: 17, col: 'rose', w: 3.4, at: 4 }, T(510, 512, '$f\'(0) = 0$: angles double', 5, 'rose', 22)] },
        { k: 'eq', h: 'The test', lines: ["f = u+iv,\\qquad z = x+iy", "h \\to 0 \\text{ from the right: } f' = u_x+i\\,v_x", "h \\to 0 \\text{ from above: } f' = v_y-i\\,u_y", 'u_x = v_y,\\qquad u_y = -v_x'], box: 3, at: [0, 1, 2, 3],
          note: '$\\bar z = x-iy$: $\\;u_x = 1$ but $v_y = -1$. No derivative, anywhere.',
          n: "How do you test for it? Split f into a real part u and an imaginary part v. Come in from the right, and you get one answer. Come in from above, and you get another. They have to agree: those are the Cauchy Riemann equations. A function that passes everywhere in a region is called analytic. Z bar, the mirror image of z, fails everywhere. A flip isn't a turn." },
        { k: 'calc', h: 'Find the other half', q: 'The real part of an analytic function is $u = x^2-y^2+3x$. Find $v$ with $v(0,0) = 0$, then $f(z)$, and the point where $f$ does not keep angles.',
          qn: 'The real part of an analytic function is x squared, minus y squared, plus three x. Find the imaginary part v, then the function itself, and the one point where it does not keep angles.',
          fig: [{ t: 'cmap', cx: 755, cy: 290, w: 350, hh: 340, f: 'rat', p: { z: [[0, 0], [-3, 0]] }, x: [-2.5, -.5], y: [-1, 1], st: .2, R: 2.5, c: [-2, 0], ticks: 0, to: 0 }, S({ t: 'cmap', cx: 755, cy: 290, w: 350, hh: 340, f: 'rat', p: { z: [[0, 0], [-3, 0]] }, x: [-2.5, -.5], y: [-1, 1], st: .2, R: 2.5, c: [-2.25, 0], ticks: 0, to: 1 }, 3), S({ t: 'circle', x: 755, y: 290, r: 11, col: 'rose', w: 3.4 }, 3), S(T(755, 484, 'round $f(-\\tfrac32)$ angles double', null, 'rose', 21, 'c'), 3)],
          steps: [
            { s: '$v_y = u_x = 2x+3$, so $v = 2xy+3y+g(x)$', why: 'integrate in $y$, and keep a function of $x$', n: 'First equation: v y equals u x, and that is two x plus three. Integrate in y. The constant may still depend on x.' },
            { s: '$v_x = -u_y = 2y$, so $g\' = 0$', why: '$v_x = 2y+g\'(x)$', n: "Second equation: v x must be two y. It already is, so the leftover is just a constant, nought." },
            { s: '$f(z) = z^2+3z$', why: 'on the real line, $y = 0$: $\\;f = x^2+3x$', n: "To spot f, put y equal to nought. You see x squared plus three x. So it's z squared plus three z." },
            { s: '$f\'(z) = 2z+3 = 0$ at $z = -\\tfrac32$', why: 'the usual rules still work', n: 'The usual rules still work. F dash is two z plus three, and that is nought at minus three halves.' } ] },
        { k: 'q', q: '$f(z) = z^2$. Near $z = 1+i$, the area of a tiny square is multiplied by', qn: 'Once more, z squared, near one plus i. What happens to the area of a tiny square?',
          o: ['$2\\sqrt2$', '$4$', '$8$', 'nothing, angles are kept'], c: 2, a: 'The area is multiplied by $|f\'(a)|^2 = 8$',
          w: ['$f\'(a) = 2+2i$, of length $2\\sqrt2$', 'Both sides stretch, so the area takes the square: $8$', 'A is the length. D mixes up angles and sizes'],
          an: "Eight. Lengths get multiplied by two root two. But a square has two sides to stretch, so the area takes the square of that." },
      ] },

      { t: 'The sharp edge, and a sailor’s map', sub: 'Back to the wing', s: [
        fx('What happens at z = 1',
          "Back to the wing. The derivative of z plus one over z is one minus one over z squared. At one, that's nought. And we chose a circle that runs exactly through one. Zoom in there. Outside a smooth curve, you can sweep through half a turn. But at this point, angles double. So on the other side, half a turn becomes a full turn. There's no room left for the wing. That's the sharp edge.",
          [T(235, 503, 'the circle, near $z = 1$', 3, 'gold', 22, 'c'), T(705, 503, 'the wing, near $z+\\frac1z = 2$', 7, 'blue', 22, 'c'), T(480, 128, "$J(z) = z+\\dfrac1z,\\qquad J'(z) = 1-\\dfrac1{z^2},\\qquad J'(1) = 0$", .5, 'ink', 22, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, n0 = -BE, lo = n0 - PI / 2, k1 = cl(at(5) / 4), k2 = cl((at(7) - .2) / 4.5), N = 13, hue = i => `rgb(${LA.cx.hue(i * TAU / 26).map(Math.round)})`;
            [[235, 1, z => sub(z, [1, 0]), on(3, .8)], [705, 2, z => sub(jou(z, 1), [2, 0]), on(7, .8)]].forEach(([X, id, f, o]) => fade(g, o, () => {
              const s = id === 1 ? 230 : 265, M = z => { const v = f(z); return [X + s * v[0], 325 - s * v[1]]; }; g.save(); g.beginPath(); g.rect(X - 195, 172, 390, 305); g.clip(); g.fillStyle = 'rgba(10,25,20,.45)'; g.fillRect(X - 195, 172, 390, 305);
              shape(g, Array.from({ length: 1441 }, (_, i) => M(add(CC, pol(CR, -BE + i / 1440 * TAU)))), id === 1 ? 'rgba(232,189,98,.22)' : 'rgba(232,189,98,.3)', C.gold, 4);
              const kk = id === 1 ? k1 : k2; for (let i = 0; i < N; i++) if (kk * (N - 1) >= i - .02 && kk > 0) K.poly(g, Array.from({ length: 20 }, (_, j) => M(add([1, 0], pol((id === 1 ? .62 : .8) * j / 19, lo + PI * i / (N - 1))))), 1, hue(i), 3); if (kk > 0 && kk < 1) K.poly(g, Array.from({ length: 20 }, (_, j) => M(add([1, 0], pol((id === 1 ? .62 : .8) * j / 19, lo + PI * kk)))), 1, C.ink, 4); K.dot(g, X, 325, 7, C.rose); g.restore();
              if (kk > 0) q.say(Math.round(kk * (id === 1 ? 180 : 360)) + '°', X + 145, 205, C.ink, 30);
            }));
          }),
        fx('The map with right angles',
          "Sailors needed the same trick. If a map keeps angles, a steady compass course is a straight line. So unroll the globe. Away from the equator, each circle of latitude is too short, and has to be pulled out to full width. Now the round discs are squashed. So stretch north and south by just as much. That's Mercator's map, from fifteen sixty nine. At sixty degrees, areas are four times too big. So Greenland looks as big as Africa, which is really fourteen times larger.",
          [T(112, 128, '$\\times\\,1/\\cos\\varphi$ both ways', 5, 'gold', 23), T(700, 128, 'at $60^\\circ$: area $\\times4$', 7, 'rose', 23)],
          (g, q) => {
            const { K, C, at, on } = q, e1 = ease((at(3) - .8) / 3), e2 = ease((at(5) - .2) / 3), s = 112, X = 470, Y = 336, P = (l, f) => [X + s * l * mix(Math.cos(f), 1, e1), Y - s * mix(f, merc(f), e2)], top = 66 * DEG;
            fade(g, on(0, 1.2), () => { for (let i = -6; i <= 6; i++) K.poly(g, Array.from({ length: 41 }, (_, j) => P(i * PI / 6, -top + 2 * top * j / 40)), 1, 'rgba(232,189,98,.55)', i % 6 ? 1.6 : 2.8); for (let f = -60; f <= 60; f += 20) { const a = P(-PI, f * DEG), b = P(PI, f * DEG); K.line(g, a[0], a[1], b[0], b[1], f ? 'rgba(140,200,255,.55)' : C.blue, f ? 1.6 : 2.8); }
              for (let i = -2; i <= 2; i++) [-60, -30, 0, 30, 60].forEach(d => { const f = d * DEG, r = .11, l = i * PI / 3 + 0; shape(g, Array.from({ length: 40 }, (_, j) => { const w = j / 40 * TAU; return P(l + r * Math.cos(w) / Math.cos(f), f + r * Math.sin(w)); }), d === 60 && at(7) > 0 ? 'rgba(246,165,138,.75)' : 'rgba(228,238,178,.5)', C.lime, 1.6); });
              [-60, 0, 60].forEach(d => { const p = P(PI, d * DEG); q.say((d < 0 ? '−60' : d) + '°', p[0] + 32, p[1], C.dim, 19); }); });
            if (e2 > .98) { const a = P(-PI * .8, -40 * DEG), b = P(PI * .45, 58 * DEG); K.line(g, a[0], a[1], mix(a[0], b[0], on(6, 1.8)), mix(a[1], b[1], on(6, 1.8)), C.rose, 4, [12, 8]); }
          }),
        { k: 'tip', oly: true, h: 'Worse than a pole',
          p: 'Look at $e^{1/z}$ near $0$. From the right it goes to $\\infty$, from the left to $0$. In any disc round $0$, however small, it takes every value infinitely often, except one: $0$. For example $e^{1/z} = i$ at $z = \\dfrac{-i}{\\pi/2+2\\pi k}$.',
          n: "A pole at least makes up its mind. Now look at e to the one over z, near nought. From the right, it explodes. From the left, it dies away. And however small a disc you draw, every value turns up in it, infinitely often, except nought. Picard proved that points like this always miss one value at most." },
        { k: 'xq', ctx: '$p(z) = z^4+5z+1$.', ctxn: 'Take p of z equals z to the fourth, plus five z, plus one.',
          fig: [{ t: 'colour', cx: 745, cy: 385, w: 300, hh: 270, span: 4.6, f: quart }, { t: 'circle', x: 745, y: 385, r: 300 / 4.6, col: 'bg0', w: 3.4 }],
          parts: [
            { q: 'Show that exactly one zero of $p$ has $|z|<1$.', qn: 'Show that exactly one zero has length less than one.', m: 3,
              a: ['M1 On $|z| = 1$: $\\;|5z| = 5$', 'A1 $|z^4+1| \\le 2 < 5$', 'A1 $5z$ has one zero inside, so $p$ has one'],
              an: 'On the unit circle, five z is five long, and the rest at most two. So p turns as often as five z: once. One zero.' },
            { q: 'Explain why that zero is a real number.', qn: 'Explain why that zero has to be real.', m: 2,
              a: ['M1 Real coefficients: if $p(z) = 0$, then $p(\\bar z) = 0$', 'A1 $|\\bar z| = |z| < 1$, and there is only one, so $\\bar z = z$'], w: 'It is near $-0.2$: there $5z+1 = 0$, and $z^4$ is tiny.',
              an: "The coefficients are real, so the mirror image of a zero is a zero too, just as far from nought. But there's only one in there. So it's its own mirror image: real." },
            { q: 'A tiny square at $z = i$: how much larger is its area, and how far is it turned?', qn: 'A tiny square sits at i. How much does p enlarge its area, and how far does it turn?', m: 3,
              a: ["M1 $p'(i) = 4i^3+5 = 5-4i$", 'A1 area $\\times\\,(5^2+4^2) = \\times\\,41$', 'A1 turned by $38.7^\\circ$ clockwise'],
              an: "Differentiate, and put in i. You get five minus four i. The length squared is twenty five plus sixteen: forty one times the area. And it points below the real line, so that's clockwise, by nearly thirty nine degrees." } ] },
        { k: 'sum', h: 'Take this with you', p: ['$|zw| = |z||w|$ and angles add: multiplying is turning', '$e^{i\\theta} = \\cos\\theta+i\\sin\\theta$; $n$-th roots sit on a regular $n$-gon', 'Turns round $0$ $=$ zeros $-$ poles inside', 'The largest part on the circle decides the count', "$f'$ turns and stretches: $u_x = v_y$, $u_y = -v_x$", "Where $f' = 0$, angles do not stay"], at: [0, 1, 2, 3, 4, 5],
          n: "Multiplying turns and stretches. Roots sit on a regular polygon. Count the turns, and you've counted the zeros. The biggest part wins. A derivative is a turn too, so small squares stay square. And where it's nought, they don't. That's how a circle gets a sharp edge." },
      ] },
    ] });
})();
