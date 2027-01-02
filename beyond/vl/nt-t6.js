// Number theory, topic 6: Points on curves, and the view from one prime. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: the curve blue, the points you start with gold, the line rose, sums and answers lime; for one prime, the digits gold and the near ones lime.
(function () {
  const TAU = Math.PI * 2, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k, ease = k => { k = cl(k); return k * k * (3 - 2 * k); };
  const T = (x, y, s, at, col, px, al) => ({ t: 'text', x, y, s, at, col, px: px || 21, al }), S = (it, step) => Object.assign(it, { step });
  const fx = (h, n, items, d2) => ({ k: 'fx', h, n, items, d2(g, u, t, TT, K) { const at = k => t - BVLCore.uAt(this, k) * this.d; d2(g, { t, at, on: (k, d) => ease(at(k) / (d || .9)), C: K.C, K, say: (s, x, y, c, px, al) => K.label(g, s, x, y, c, px || 22, al || 'center', '600') }); } });
  const INK = '#0a1914', DISC = '#17392f';
  const fade = (g, a, f) => { if (a <= 0) return; g.save(); g.globalAlpha *= a; f(); g.restore(); };
  const circ = (g, x, y, r, c, w, dash) => { g.save(); if (dash) g.setLineDash(dash); g.strokeStyle = c; g.lineWidth = w || 2; g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke(); g.restore(); };
  const box = (g, x, y, w, h, fill, edge, lw) => { g.fillStyle = fill; g.fillRect(x, y, w, h); if (edge) { g.strokeStyle = edge; g.lineWidth = lw || 2.4; g.strokeRect(x, y, w, h); } };
  const tri = (g, x, y, w, h, c, dash) => { g.save(); if (dash) g.setLineDash(dash); g.strokeStyle = c; g.lineWidth = 3.4; g.lineJoin = 'round'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + w, y); g.lineTo(x, y - h); g.closePath(); g.stroke(); if (!dash) { g.globalAlpha *= .16; g.fillStyle = c; g.fill(); g.setLineDash([]); g.globalAlpha /= .16; g.lineWidth = 1.8; g.strokeRect(x, y - 14, 14, 14); } g.restore(); };
  // the curve y^2 = x^3 + 17 in the window of chapter 2
  const X2 = x => 232 + 58 * x, Y2 = y => 314 - 19 * y, f17 = x => Math.sqrt(Math.max(0, x * x * x + 17)), C17 = (() => { const up = []; for (let i = 0; i <= 120; i++) { const x = -Math.cbrt(17) + (4.72 + Math.cbrt(17)) * (i / 120) ** 2; up.push([x, f17(x)]); } return up.slice().reverse().map(([x, y]) => [X2(x), Y2(y)]).concat(up.map(([x, y]) => [X2(x), Y2(-y)])); })();
  // y^2 = x^3 + 3x + 7 modulo 37: a group of 43 points, and the multiples of (0, 9)
  const mod = (a, p) => ((a % p) + p) % p, inv = (a, p) => { for (let i = 1; i < p; i++) if (mod(a * i, p) === 1) return i; }, PP = 37, HOP = (() => { const L = [[0, 9]]; for (let k = 0; k < 41; k++) { const [x, y] = L[L.length - 1], [u, v] = L[0], m = x === u ? mod((3 * x * x + 3) * inv(mod(2 * y, PP), PP), PP) : mod((y - v) * inv(mod(x - u, PP), PP), PP), z = mod(m * m - x - u, PP); L.push([z, mod(m * (u - z) - v, PP)]); } return L; })();
  const C7 = []; for (let x = 0; x < 7; x++) for (let y = 0; y < 7; y++) if (mod(y * y - x * x * x - 1, 7) === 0) C7.push([x, y]);
  const CONG = new Set([5, 6, 7, 13, 14, 15, 20, 21, 22, 23, 24]);
  const DIR = [[0, -1], [.866, .5], [-.866, .5]], POS = n => { const d = [n % 3, Math.floor(n / 3) % 3, Math.floor(n / 9)], R = [106, 46, 20]; return d.reduce((p, k, i) => [p[0] + R[i] * DIR[k][0], p[1] + R[i] * DIR[k][1]], [290, 326]); };
  const RAT = []; for (let q = 1; q <= 8; q++) for (let a = -2 * q; a <= 2 * q; a++) for (let b = -2 * q; b <= 2 * q; b++) { let u = Math.abs(a), v = Math.abs(b), w = q; const gc = (m, n) => n ? gc(n, m % n) : m; if (gc(gc(u, v), w) === 1) RAT.push([a / q, b / q, q, a * a + b * b === 2 * q * q]); }
  const xr = (x, w, a, b) => v => x + (v - a) / (b - a) * w, GX = xr(600, 310, -1.6, 3.2), GY = v => 470 - (v + 5.6) / 11.2 * 340, PT = (X, Y, x, y, c, step, lab, dx, dy, al) => [S({ t: 'circle', x: +X(x).toFixed(1), y: +Y(y).toFixed(1), r: 7, fill: c, col: INK }, step), S(T(+X(x).toFixed(1) + dx, +Y(y).toFixed(1) + dy, lab, null, c, 21, al || 'l'), step)];
  const HX = xr(590, 330, -8, 12), HY = v => 430 - (v + 36) / 72 * 300;
  const row = (y, L, hit, step) => [S({ t: 'cells', x: 596, y, cell: 47, rows: [L], px: 20 }, step), S({ t: 'rect', x: 596 + 47 * hit + 2, y: y + 2, w: 43, h: 43, col: 'lime' }, step)];

  BVL.add('nt-t6', {
    title: 'Points on curves, and the view from one prime',
    intro: 'Which areas can a right triangle have, if its sides must be fractions? The answer sits on a curve whose points you can add. Then a second way to say how big a number is, one for each prime, and what a single prime can forbid.',
    chapters: [
      { t: 'A question about triangles', sub: 'Which areas are possible?', s: [
        fx('Right triangles made of fractions',
          "Three, four, five. A right triangle, and its area is six. Now I want one with area five. Fractions are allowed. It exists: three halves, twenty thirds, and forty one sixths. What about area one? You can search as long as you like. Fermat proved there isn't one. And for area a hundred and fifty seven there is, but the simplest one has sides with more than twenty digits above and below the line. So which areas work? The answer is on a curve.",
          [T(176, 400, 'area $6$', 1, 'lime', 29, 'c'), T(510, 400, 'area $5$', 4, 'lime', 29, 'c'), T(810, 400, 'area $1$', 5, 'rose', 29, 'c'), T(810, 444, 'impossible', 7, 'rose', 25, 'c'), T(405, 488, 'area $157$: sides of more than $20$ digits', 8, 'gold', 25, 'c')],
          (g, q) => {
            const { K, C, at, on } = q; fade(g, on(0), () => { tri(g, 84, 320, 184, 138, C.gold); q.say('4', 176, 346, C.gold, 30); q.say('3', 62, 251, C.gold, 30); q.say('5', 194, 232, C.gold, 30); });
            fade(g, on(4), () => { tri(g, 358, 320, 307, 69, C.blue); q.say('20/3', 510, 346, C.blue, 30); q.say('3/2', 324, 285, C.blue, 30); q.say('41/6', 525, 256, C.blue, 30); });
            fade(g, on(5), () => { const w = 1 + .28 * Math.sin(1.7 * Math.max(0, at(5))), s = at(7) > 0 ? 1 : w; tri(g, 745, 320, 138 * s, 112 / s, C.rose, [9, 8]); q.say('?', 784, 286, C.rose, 36); if (at(7) > 0) { const k = on(7); K.line(g, 738, 336, mix(738, 892, k), mix(336, 196, k), C.rose, 6); } });
          }),
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Add two points of a curve with a ruler', 'Turn one right triangle into another', 'Say why your phone trusts a curve', 'Measure size with a prime', 'Show that an equation has no solution with one prime'],
          n: "So first we learn to add points. Then we look at numbers through a single prime, where five hundred is tiny. Both ideas are behind the proof of Fermat's last theorem." },
      ] },

      { t: 'The chord and the tangent', sub: 'Adding points', s: [
        fx('Two points, one line',
          "Here's the curve y squared equals x cubed plus seventeen. An elliptic curve. It isn't an ellipse: the name is an accident. Take two points, P and Q. Draw the line through them. It meets the curve once more. Now reflect that point in the x axis. This is what we call P plus Q. Watch what happens when Q slides along the curve. The line turns, and the sum moves with it. And if Q runs into P, the line becomes the tangent, and you get two P.",
          [T(740, 150, '$y^2 = x^3+17$', 0, 'blue', 31, 'c'), T(740, 235, 'line through $P$ and $Q$', 4, 'rose', 24, 'c'), T(740, 285, 'third point, then mirror it', 6, 'dim', 24, 'c'), T(740, 365, '$P+Q$', 7, 'lime', 38, 'c'), T(740, 440, '$Q = P$: the tangent, $2P$', 10, 'gold', 24, 'c')],
          (g, q) => {
            const { K, C, at, on } = q; K.arrow(g, 50, Y2(0), 540, Y2(0), C.axis, 2); K.arrow(g, X2(0), 512, X2(0), 104, C.axis, 2); q.say('x', 550, Y2(0) + 20, C.dim, 22); q.say('y', X2(0) + 20, 116, C.dim, 22);
            g.save(); g.beginPath(); g.rect(48, 102, 512, 416); g.clip(); K.poly(g, C17, cl(at(0) / 2.4), C.blue, 4);
            const px = 4, py = 9, m = cl(at(8) / 6.5), back = ease(at(10) / 2), qx = mix(-1 + 3.4 * ease(m), 4, back), qy = f17(qx), L = Math.abs(qx - px) < 1e-3 ? 3 * px * px / (2 * py) : (qy - py) / (qx - px), x3 = L * L - px - qx, y3 = py + L * (x3 - px), k = on(4, 1.1);
            if (k > 0) K.line(g, X2(-3.1), Y2(py + L * (-7.1)), X2(mix(-3.1, 5.3, k)), Y2(py + L * (mix(-3.1, 5.3, k) - 4)), C.rose, 3); const inb = Math.abs(y3) < 11;
            fade(g, on(6), () => { if (inb) K.line(g, X2(x3), Y2(y3), X2(x3), Y2(mix(y3, -y3, on(6, 1.2))), C.dim, 2, [6, 6]); }); g.restore();
            fade(g, on(3), () => { [[px, py, 'P', -24, -16, 1], [qx, qy, 'Q', -8, -26, 1 - back]].forEach(([x, y, s, dx, dy, a]) => { K.dot(g, X2(x), Y2(y), 8.5, C.gold); fade(g, a, () => q.say(s, X2(x) + dx, Y2(y) + dy, C.gold, 29)); }); });
            fade(g, on(5), () => inb && K.dot(g, X2(x3), Y2(y3), 7.5, C.ink)); fade(g, on(7), () => { if (!inb) return; K.dot(g, X2(x3), Y2(-y3), 10, C.lime); q.say(back > .9 ? '2P' : 'P + Q', X2(x3) + 18, Y2(-y3) + (y3 > 0 ? -21 : 21), C.lime, 27, 'left'); });
          }),
        { k: 'eq', h: 'The rule in numbers',
          lines: ['\\lambda = \\frac{y_2-y_1}{x_2-x_1} \\quad\\text{or}\\quad \\lambda = \\frac{3x_1^2+a}{2y_1}', 'x^3-\\lambda^2x^2+\\dots = 0 \\;\\Rightarrow\\; x_1+x_2+x_3 = \\lambda^2', 'x_3 = \\lambda^2-x_1-x_2', 'y_3 = \\lambda(x_1-x_3)-y_1'], box: 2, at: [0, 2, 3, 5],
          note: 'For $y^2 = x^3+ax+b$. With a point $O$ far up the $y$-axis as nought, the points form a group.',
          n: "First the slope: lambda. For a chord, rise over run. For a tangent, three x squared plus a, over two y. Put the line into the curve, and you get a cubic whose three roots add up to lambda squared. You know two of them, so the third costs one subtraction. Then y, already reflected. Three points on a line always add up to O, the nought of this arithmetic. And here's the best part: if P and Q are fractions, so is the sum." },
        { k: 'calc', h: 'Round in six steps', q: 'On $y^2 = x^3+1$ take $P = (2, 3)$. Find $2P$ and $3P$. What is $6P$?', qn: 'On the curve y squared equals x cubed plus one, take P, the point two, three. Find two P and three P. What is six P?',
          fig: [{ t: 'graph', x: 600, y: 130, w: 310, h: 340, xr: [-1.6, 3.2], yr: [-5.6, 5.6], fns: [{ f: 'sqrt(x^3+1)', a: -1, b: 3.05, col: 'blue' }, { f: '-sqrt(x^3+1)', a: -1, b: 3.05, col: 'blue' }], xt: [[1, '1'], [2, '2']] }, ...PT(GX, GY, 2, 3, 'gold', undefined, '$P$', 12, 8).map(o => { delete o.step; return o; }), S({ t: 'line', x1: GX(-1.2), y1: GY(-3.4), x2: GX(3), y2: GY(5), col: 'rose' }, 0), ...PT(GX, GY, 0, 1, 'lime', 1, '$2P$', -12, -18, 'r'), S({ t: 'line', x1: GX(-1.5), y1: GY(-.5), x2: GX(3), y2: GY(4), col: 'violet' }, 2), ...PT(GX, GY, -1, 0, 'lime', 2, '$3P$', -4, 26, 'c')],
          steps: [
            { s: '$\\lambda = \\dfrac{3\\cdot4}{2\\cdot3} = 2$', why: 'same point twice: the tangent', n: 'Doubling needs the tangent. Three times four, over two times three. The slope is two.' },
            { s: '$x = 4-2-2 = 0$, $\\;y = 2(2-0)-3 = 1$', why: '$2P = (0, 1)$', n: 'Then x is four minus two minus two: nought. And y is one. So two P is nought, one.' },
            { s: '$\\lambda = \\dfrac{3-1}{2-0} = 1$: $\\;3P = (-1, 0)$', why: '$x = 1-2-0$, $\\;y = 1\\cdot(2+1)-3$', n: 'Now add P again, with a chord of slope one. Three P is minus one, nought.' },
            { s: '$3P = -3P$, so $6P = O$', why: 'on the $x$-axis, a point is its own mirror image', n: 'That point is on the x axis, so it is its own mirror image. Twice three P is O. After six steps, P is back.' } ] },
        { k: 'tip', warn: true, h: 'Do not stop at the line', wrong: 'The third point on the line is $P+Q$.',
          p: 'The third point is $-(P+Q)$. Reflect it. Then check the result in the equation: it takes ten seconds.',
          n: "The common slip is to stop at the third point and call it the sum. It isn't. It's minus the sum, so reflect it. And put your answer back into the equation. One wrong slope, and you're nowhere near the curve.", strikeAt: 1 },
        { k: 'q', q: 'On $y^2 = x^3+17$, what is $(2, 5)+(4, 9)$?', qn: 'On y squared equals x cubed plus seventeen, add the points two, five and four, nine.',
          o: ['$(6, 14)$', '$(-2, -3)$', '$(-2, 3)$', '$(3, 7)$'], c: 2, a: '$\\lambda = 2$, $\\;x = 4-2-4 = -2$, $\\;y = 2(2+2)-5 = 3$',
          w: ['$(6, 14)$ adds coordinates and is not on the curve', '$(-2, -3)$ is the third point, before the mirror', '$(3, 7)$ is halfway: also off the curve'],
          an: "Minus two, three. The slope is two, so x is four minus two minus four. Minus two, minus three is the third point on the line, before the mirror. The others aren't on the curve at all." },
      ] },

      { t: 'Back to the triangles', sub: 'Congruent numbers', s: [
        { k: 'eq', h: 'A triangle is a point',
          lines: ['a^2+b^2 = c^2, \\qquad \\tfrac12ab = n', 'x = \\frac{n(a+c)}b, \\qquad y = \\frac{2n^2(a+c)}{b^2}', 'y^2 = x^3-n^2x', '\\frac{x^2-n^2}y,\\quad \\frac{2nx}y,\\quad \\frac{x^2+n^2}y'], box: 2, at: [0, 1, 1.5, 2],
          note: 'The last line goes back: from a point with $y \\ne 0$ to the sides $a, b, c$.',
          n: "Take a right triangle with sides a, b and c, and area n. Mix the sides like this, and you land on the curve y squared equals x cubed minus n squared x. It also works backwards: each fraction point that isn't on the x axis gives you three sides." },
        { k: 'calc', h: 'A second triangle with area 6', q: 'On $y^2 = x^3-36x$, the point $P = (-3, 9)$ gives the sides $3, 4, 5$. Use $2P$ to find another right triangle with area $6$.', qn: 'For area six, the curve is y squared equals x cubed minus thirty six x. The point minus three, nine gives the three, four, five triangle. Double it, and find another right triangle with area six.',
          fig: [{ t: 'graph', x: 590, y: 130, w: 330, h: 300, xr: [-8, 12], yr: [-36, 36], fns: [{ f: 'sqrt(x^3-36*x)', a: -6, b: 0, col: 'blue' }, { f: '-sqrt(x^3-36*x)', a: -6, b: 0, col: 'blue' }, { f: 'sqrt(x^3-36*x)', a: 6, b: 12, col: 'blue' }, { f: '-sqrt(x^3-36*x)', a: 6, b: 12, col: 'blue' }] }, ...PT(HX, HY, -3, 9, 'gold', undefined, '$P$', 2, -24).map(o => { delete o.step; return o; }), S({ t: 'line', x1: HX(-8), y1: HY(11.5), x2: HX(11), y2: HY(2), col: 'rose' }, 0), ...PT(HX, HY, 6.25, -4.375, 'lime', 1, '$2P$', -14, 20, 'r')],
          steps: [
            { s: '$\\lambda = \\dfrac{3\\cdot9-36}{2\\cdot9} = -\\dfrac12$', why: '$a = -36$', n: 'The tangent first. Twenty seven minus thirty six, over eighteen. That is minus one half.' },
            { s: '$x = \\dfrac14+6 = \\dfrac{25}4$, $\\;y = -\\dfrac{35}8$', why: '$y = -\\frac12\\left(-3-\\frac{25}4\\right)-9$', n: 'So x is a quarter plus six, twenty five quarters. And y is minus thirty five eighths.' },
            { s: '$\\dfrac{x^2-36}y = -\\dfrac7{10}$, $\\;\\dfrac{12x}y = -\\dfrac{120}7$', why: 'the sign only says which side of the axis', n: 'Now go back to sides. Seven tenths, and a hundred and twenty sevenths. The minus signs do no harm: take the lengths.' },
            { s: '$\\dfrac12\\cdot\\dfrac7{10}\\cdot\\dfrac{120}7 = 6$, $\\;c = \\dfrac{1201}{70}$', why: '$49^2+1200^2 = 1201^2$, over $70^2$', n: 'Half their product is six. And the long side is one thousand two hundred and one seventieths. Nobody finds that by guessing. And you can double again.' } ] },
        { k: 'q', q: 'On $y^2 = x^3-36x$ let $P = (6, 0)$. What is $2P$?', qn: 'On the same curve, P is the point six, nought. What is two P?',
          o: ['$(12, 0)$', '$(6, 0)$', '$(0, 0)$', '$O$'], c: 3, a: '$2P = O$',
          w: ['The tangent at $(6, 0)$ is vertical, and meets the curve again only at $O$', '$(12, 0)$ adds coordinates and is off the curve', '$y = 0$ means $P = -P$', 'So this point gives no triangle'],
          an: "It's O. The tangent there stands straight up, so there's no third point down here. And nought, nought is on the curve, but that's a different point, not the nought of the arithmetic." },
        fx('Which areas work?',
          "Here are the areas from one to twenty four. The lit ones have a triangle. For them the curve has a point you can go on adding forever, without coming back. The others only have O and the three points on the x axis. How many such points do you need to build the rest? That's the rank. Mordell proved that it's finite. But nobody knows a method that is sure to find it. Birch and Swinnerton-Dyer guessed, with an early computer, that you can see it by counting points modulo primes. A proof is worth a million dollars.",
          [T(745, 180, '$E(\\mathbb Q) \\cong \\mathbb Z^r\\oplus T$', 5, 'blue', 29, 'c'), T(745, 225, '$r$: the rank', 5, 'dim', 21, 'c'), T(745, 258, '$T$: points that return', 5.3, 'dim', 21, 'c'), T(745, 332, 'no sure method for $r$', 7, 'rose', 23, 'c'), T(745, 410, 'Birch, Swinnerton-Dyer', 8, 'gold', 24, 'c'), T(745, 450, '$1\\,000\\,000$ dollars', 9, 'gold', 24, 'c')],
          (g, q) => { const { C, at } = q, s = 80; for (let n = 1; n <= 24; n++) { const i = n - 1, x = 50 + i % 6 * s, y = 128 + Math.floor(i / 6) * s, k = cl(at(0) / .5 - i * .08), hit = CONG.has(n) && at(1) > i * .05; fade(g, k, () => { box(g, x, y, s - 8, s - 8, hit ? C.lime : DISC, 'rgba(228,238,178,.3)', 1.5); q.say(String(n), x + s / 2 - 4, y + s / 2 - 3, hit ? INK : C.ink, 30); }); } }),
      ] },

      { t: 'The same curve on a clock', sub: 'Counting, secrets and factors', s: [
        fx('Twelve points',
          "The formulas only add, multiply and divide. So they also work on a clock with a prime number of hours. Take seven, and y squared equals x cubed plus one. At nought we need y squared to be one, so y is one or six. At one, two: three or four. Go through every column. Eleven points, and O makes twelve. Hasse proved that you're never far from p plus one: at most two root p away. And the six points from before are still there. They form a group inside the twelve, and six divides twelve.",
          [T(730, 165, '$11+O = 12$ points', 6, 'lime', 29, 'c'), T(730, 265, '$|N_p-(p+1)| \\le 2\\sqrt p$', 7, 'blue', 29, 'c'), T(730, 310, '$|12-8| \\le 5.29$', 7.5, 'dim', 24, 'c'), T(730, 410, '$P, 2P, \\dots, 6P = O$', 8, 'gold', 28, 'c')],
          (g, q) => { const { K, C, at, on } = q, s = 52, X0 = 110, Y0 = 472, SIX = new Set(['2,3', '2,4', '0,1', '0,6', '6,0']); for (let i = 0; i < 7; i++) { q.say(String(i), X0 + (i + .5) * s, Y0 + 20, C.dim, 22); q.say(String(i), X0 - 20, Y0 - (i + .5) * s, C.dim, 22); for (let j = 0; j < 7; j++) { g.strokeStyle = 'rgba(228,238,178,.26)'; g.lineWidth = 1.4; g.strokeRect(X0 + i * s, Y0 - (j + 1) * s, s, s); } } C7.forEach(([x, y]) => fade(g, cl(x === 0 ? at(3.5) / .5 : x === 1 ? at(4.3) / .5 : at(5) / .4 - (x - 2) * .5), () => { const six = at(8) > 0 && SIX.has(x + ',' + y); K.dot(g, X0 + (x + .5) * s, Y0 - (y + .5) * s, 15, six ? C.gold : C.blue); if (six) circ(g, X0 + (x + .5) * s, Y0 - (y + .5) * s, 20, C.gold, 3); })); q.say('x', X0 + 7 * s + 18, Y0 + 18, C.dim, 23); q.say('y', X0 - 22, Y0 - 7 * s - 6, C.dim, 23); }),
        fx('A secret made of jumps',
          "Here's another curve, on a clock with thirty seven hours. Start at P, and keep adding P. Look at it jump. There's no pattern you could follow. If I tell you k, you get to k times P quickly, by doubling. But if I only show you the last point, how many jumps was it? That's hard. And that's the lock on your messages. With a prime of two hundred and fifty six bits, the best attack known needs about two to the hundred and twenty eight steps.",
          [T(735, 165, '$k \\to kP$: fast', 4, 'lime', 29, 'c'), T(735, 215, '$kP \\to k$: hard', 6, 'rose', 29, 'c'), T(735, 330, '$256$ bits', 8, 'gold', 29, 'c'), T(735, 380, '$\\sqrt{2^{256}} = 2^{128}$ steps', 8.5, 'gold', 29, 'c'), T(735, 425, '$\\approx 3.4\\times10^{38}$', 8.7, 'dim', 24, 'c')],
          (g, q) => { const { K, C, at } = q, u = 10.6, X = x => 76 + u * (x + .5), Y = y => 508 - u * (y + .5), v = Math.max(0, at(1)) / .62, n = Math.min(HOP.length - 1, Math.floor(v)), f = ease((v - n) * 1.5); g.strokeStyle = C.axis; g.lineWidth = 2; g.strokeRect(76, 508 - 37 * u, 37 * u, 37 * u); const pts = HOP.slice(0, n + 1).map(([x, y]) => [X(x), Y(y)]), nx = HOP[n + 1]; pts.forEach((p, i) => { if (i && i > n - 5) fade(g, 1 - (n - i) / 5, () => K.line(g, ...pts[i - 1], ...p, C.rose, 2)); K.dot(g, ...p, 5.5, C.blue); }); let p = pts[n]; if (nx && v > n) { p = [mix(p[0], X(nx[0]), f), mix(p[1], Y(nx[1]), f)]; if (f > 0) K.line(g, ...pts[n], ...p, C.rose, 2.4); } K.dot(g, ...pts[0], 9, C.gold); q.say('P', pts[0][0] + 20, pts[0][1] - 14, C.gold, 27); K.dot(g, ...p, 9, C.lime); }),
        { k: 'eq', h: 'A slope that fails',
          lines: ['n = 1591, \\qquad y^2 = x^3+x-1, \\qquad P = (1, 1)', '4P \\equiv (752, 37) \\pmod{1591}', '\\lambda \\;\\text{ needs }\\; \\frac1{74} \\pmod{1591}', '\\gcd(74, 1591) = 37 \\;\\Rightarrow\\; 1591 = 37\\cdot43'], box: 3, at: [1, 2, 3, 5],
          note: 'Hendrik Lenstra, 1987. No luck? Take another curve.',
          n: "What if the clock isn't prime? Take one thousand five hundred and ninety one hours, and pretend. Double P, and double again: no trouble. For the next doubling you must divide by seventy four. You can't. Seventy four shares a factor with the clock, thirty seven, and there's your answer. The sum broke down, and the number fell apart. That's Lenstra's way to factorise." },
        { k: 'q', q: 'Modulo $101$, how many points can an elliptic curve have?', qn: 'Modulo one hundred and one, how many points could an elliptic curve have?',
          o: ['$72$', '$89$', '$125$', '$202$'], c: 1, a: '$102\\pm20$, so $89$ is possible',
          w: ['$p+1 = 102$ and $2\\sqrt{101} = 20.1$: from $82$ to $122$', '$72$ and $125$ are outside', '$202$ would be two for every $x$: only about half the $x$ give a square'],
          an: "Eighty nine. Hasse says a hundred and two, give or take twenty. Seventy two and a hundred and twenty five are outside. Two hundred and two would need two points above every x, and about half of them give no square." },
      ] },

      { t: 'Deep means small', sub: 'Size, as a prime sees it', s: [
        fx('Close, for the prime three',
          "Here are the numbers from nought to twenty six. Sort them by what's left when you divide by three. Three circles. Now by nine: every circle splits into three. And so on, forever. Look at one and ten. They're nine apart, and they share the smallest circle. One and two are as far apart as can be. So near means that the difference has many threes in it. Then twenty seven lies right beside nought, and eighty one lies closer still. Deep in the powers of three means small.",
          [T(740, 180, '$10-1 = 3^2$: close', 5, 'lime', 27, 'c'), T(740, 235, '$2-1 = 1$: far', 7, 'rose', 27, 'c'), T(740, 340, '$|27|_3 = \\frac1{27}$', 9, 'gold', 31, 'c'), T(740, 405, '$|81|_3 = \\frac1{81}$', 9.6, 'gold', 31, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, a = on(1, 1.6), b = on(3, 1.6); circ(g, 290, 326, 198, C.axis, 2); fade(g, on(2), () => [0, 1, 2].forEach(i => circ(g, 290 + 106 * DIR[i][0], 326 + 106 * DIR[i][1], 88, C.blue, 2.4))); fade(g, b, () => { for (let i = 0; i < 9; i++) { const d = i % 3, e = Math.floor(i / 3); circ(g, 290 + 106 * DIR[d][0] + 46 * DIR[e][0], 326 + 106 * DIR[d][1] + 46 * DIR[e][1], 38, i === 1 && at(6) > 0 ? C.lime : C.axis, i === 1 && at(6) > 0 ? 5 : 1.6); } });
            for (let n = 0; n < 27; n++) { const s = [290 + 54 * (n % 6 - 2.5) + (n >= 24 ? 81 : 0), 200 + 56 * Math.floor(n / 6)], m = [290 + 106 * DIR[n % 3][0] + 25 * (Math.floor(n / 3) % 3 - 1), 326 + 106 * DIR[n % 3][1] + 27 * (Math.floor(n / 9) - 1)], p = POS(n), x = mix(mix(s[0], m[0], a), p[0], b), y = mix(mix(s[1], m[1], a), p[1], b), hot = ((n === 1 || n === 10) && at(4) > 0) ? 'lime' : n === 2 && at(7) > 0 ? 'rose' : null; q.say(String(n), x, y, hot ? K.col(hot) : C.ink, mix(mix(25, 21, a), hot ? 23 : 18, b)); }
          }),
        { k: 'def', term: 'The $p$-adic size',
          text: 'Let $p^v$ be the power of $p$ in $x$. Then $|x|_p = p^{-v}$, and $|0|_p = 0$. So $|500|_5 = |4\\cdot5^3|_5 = \\frac1{125}$, and $|\\frac15|_5 = 5$. Two rules: $|x+y|_p \\le \\max(|x|_p, |y|_p)$, and $|x|\\cdot|x|_2\\cdot|x|_3\\cdot|x|_5\\cdots = 1$.',
          n: "To get the p-adic size, take the power of p in the number, and turn it upside down. Five hundred is four times five cubed, so for the prime five it's one over a hundred and twenty five. One fifth has size five. A sum is never bigger than its larger part. And multiply the ordinary size by all the prime sizes, and you always get one. Ostrowski proved that there are no other ways to measure." },
        { k: 'q', q: 'Which number is smallest for the prime $5$?', qn: 'Which of these numbers is smallest, seen from the prime five?',
          o: ['$\\frac1{25}$', '$7$', '$250$', '$1001$'], c: 2, a: '$|250|_5 = |2\\cdot5^3|_5 = \\frac1{125}$',
          w: ['$\\frac1{25}$ has size $25$: the largest here', '$7$ and $1001$ contain no five: size $1$', 'How large a number looks says nothing'],
          an: "Two hundred and fifty, which is two times five cubed. One over twenty five looks small, but here its size is twenty five. Seven and a thousand and one have no five in them, so they both have size one." },
      ] },

      { t: 'Digits without end', sub: 'Numbers that grow to the left', s: [
        fx('All fours, plus one',
          "Write a number in base five, with nothing but fours, going left forever. Now add one. Four plus one is five: write nought, carry one. Again nought, carry one. The carry runs off to the left and never comes back. What's left is nought. So this endless number is minus one! Divide it by four, and you get all ones: one plus five plus twenty five, and so on. So that sum is minus one quarter. Nonsense? Not here. The terms shrink, because powers of five are small.",
          [T(480, 372, '$\\dots444_5 = -1$', 6, 'lime', 33, 'c'), T(480, 432, '$1+5+25+125+\\dots = -\\frac14$', 8, 'gold', 33, 'c'), T(480, 488, '$|5^k|_5 \\to 0$', 10, 'blue', 25, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, N = 10, s = 72, X = i => 840 - i * s, pos = at(2) < 0 ? -1 : Math.min(N + 1, at(3) < 0 ? at(2) / Math.max(1, at(2) - at(3) + 1e-6) : 1 + (at(4) < 0 ? at(3) / 1.6 : Math.max(at(3) / 1.6, 1 + at(4) * 3.4)));
            for (let i = 0; i < N; i++) { const z = pos > i + .45, k = cl(at(0) / .3 - i * .5); fade(g, k * (i > 7 ? 1 - (i - 7) * .3 : 1), () => { box(g, X(i) - 31, 205, 62, 82, z ? 'rgba(200,220,120,.2)' : DISC, z ? C.lime : C.gold, 2.4); q.say(z ? '0' : '4', X(i), 247, z ? C.lime : C.gold, 44); }); } q.say('…', 128, 247, C.gold, 44);
            if (at(1) > 0 && pos < N) { const c = Math.max(0, pos), i = Math.floor(c), f = ease(cl((c - i - .45) / .55)), x = X(i) - f * s; fade(g, cl(at(1) / .5), () => { K.dot(g, x, 158 - 14 * Math.sin(Math.PI * f), 23, C.rose); q.say('+1', x, 159 - 14 * Math.sin(Math.PI * f), INK, 23); }); }
          }),
        { k: 'calc', h: 'A square root of two, digit by digit', q: 'Solve $x^2 \\equiv 2$ modulo $7$, then $49$, then $343$, starting from $x \\equiv 3$.', qn: 'Solve x squared is two, modulo seven. Then modulo forty nine, then modulo three hundred and forty three. Start from three.',
          fig: [S(T(596, 118, 'mod $7$', null, 'dim', 19), 0), ...row(136, [0, 1, 2, 3, 4, 5, 6], 3, 0), S({ t: 'line', x1: 760, y1: 186, x2: 690, y2: 252, col: 'lime' }, 1), S(T(596, 232, 'mod $49$', null, 'dim', 19), 1), ...row(252, [3, 10, 17, 24, 31, 38, 45], 1, 1), S({ t: 'line', x1: 672, y1: 302, x2: 708, y2: 368, col: 'lime' }, 2), S(T(596, 350, 'mod $343$', null, 'dim', 19), 2), ...row(368, [10, 59, 108, 157, 206, 255, 304], 2, 2)],
          steps: [
            { s: '$3^2 = 9 \\equiv 2 \\pmod 7$', why: '$7-3 = 4$ works too', n: 'Three squared is nine, which is two modulo seven.' },
            { s: '$(3+7t)^2 \\equiv 9+42t \\equiv 2 \\pmod{49}$, $\\;t = 1$: $x = 10$', why: '$7+42t \\equiv 0$, so $1+6t \\equiv 0 \\pmod 7$', n: 'There are seven numbers above three. Try three plus seven t. The square of seven t is gone modulo forty nine, so t has a plain linear equation. One solution: ten.' },
            { s: '$(10+49u)^2 \\equiv 2 \\pmod{343}$, $\\;u = 2$: $x = 108$', why: '$108^2 = 11664 = 2+34\\cdot343$', n: 'The same trick again. Ten plus forty nine u, and u is two. A hundred and eight.' },
            { s: 'Hensel: it goes on forever, in one way', why: "$f'(3) = 6 \\not\\equiv 0 \\pmod 7$", n: "It never gets stuck, because the slope of the function at three is six, not nought modulo seven. That's Hensel's lemma. So the seven-adic numbers contain a true square root of two." } ] },
        { k: 'q', q: 'How many zeros are at the end of $200!$ ?', qn: 'How many noughts stand at the end of two hundred factorial?',
          o: ['$40$', '$48$', '$49$', '$197$'], c: 2, a: '$40+8+1 = 49$',
          w: ['Multiples of $5$, of $25$, of $125$', '$40$ counts $25$ only once', '$48$ forgets $125 = 5^3$', '$197$ counts the twos: there are plenty'],
          an: "Forty nine. Each nought needs a five and a two, and the fives run out first. Forty multiples of five, eight of twenty five, which bring a second five, and a hundred and twenty five brings a third." },
      ] },

      { t: 'One prime says no', sub: 'Local and global', s: [
        fx('A circle that misses every fraction',
          "Every dot here has fractions for both coordinates. Halves. Thirds. Up to eighths. The blue circle has radius root two, and it catches some, like the point one, one. The rose circle has radius root three. It slips between all of them, however fine you go. Why? A dot on it would give x squared plus y squared equal to three z squared. Squares leave nought or one when you divide by three. So x and y are both multiples of three, and then so is z. Divide by three, and you can start again, forever. Impossible.",
          [T(735, 145, '$x^2+y^2 = 2z^2$', 4, 'blue', 29, 'c'), T(735, 188, 'many solutions', 4, 'dim', 21, 'c'), T(735, 275, '$x^2+y^2 = 3z^2$', 8, 'rose', 29, 'c'), T(735, 345, '$3\\mid x,\\; 3\\mid y,\\; 3\\mid z$', 10, 'ink', 27, 'c'), T(735, 430, 'only $0, 0, 0$', 11.5, 'rose', 27, 'c')],
          (g, q) => { const { K, C, at, on } = q, u = 97, X = x => 285 + u * x, Y = y => 315 - u * y, n = at(0) < 0 ? 0 : at(1) < 0 ? 1 : at(2) < 0 ? 2 : at(3) < 0 ? 3 : 3 + at(3) / .45; g.fillStyle = C.dim; RAT.forEach(([x, y, d, hit]) => { const k = cl(n - d + 1); if (k <= 0) return; const r = (d === 1 ? 4.4 : d === 2 ? 3.4 : 2) * k; if (hit && at(4.4) > 0) return; g.fillStyle = C.dim; g.fillRect(X(x) - r / 2, Y(y) - r / 2, r, r); }); fade(g, on(4), () => circ(g, X(0), Y(0), u * Math.SQRT2, C.blue, 3)); fade(g, on(4.4), () => RAT.forEach(([x, y, d, hit]) => hit && K.dot(g, X(x), Y(y), 8, C.lime))); fade(g, on(5), () => circ(g, X(0), Y(0), u * Math.sqrt(3), C.rose, 4)); }),
        { k: 'draw', h: 'Ask every prime',
          n: "Look for a solution in ordinary decimals, and for each prime in its own numbers. That's called local. A solution in fractions is called global, and it works everywhere. So a single no is enough to rule it out. But if they all say yes? If the equation is made of squares, Hasse and Minkowski proved that a solution in fractions exists. For cubes it can go wrong. Selmer found one that every prime accepts, and the decimals too, and it still has no solution in fractions except nought.",
          items: [{ t: 'boxes', px: 23, list: [{ x: 110, y: 160, w: 120, h: 66, s: 'decimals', col: 'blue', at: 0, px: 21 }, { x: 260, y: 160, w: 90, h: 66, s: '2', col: 'gold', at: .5 }, { x: 380, y: 160, w: 90, h: 66, s: '3', col: 'gold', at: .6 }, { x: 500, y: 160, w: 90, h: 66, s: '5', col: 'gold', at: .7 }, { x: 620, y: 160, w: 90, h: 66, s: '7', col: 'gold', at: .8 }, { x: 800, y: 160, w: 170, h: 66, s: 'and so on', col: 'gold', at: .9 }, { x: 480, y: 290, w: 420, h: 66, s: 'a solution in fractions', col: 'lime', at: 2 }], links: [0, 1, 2, 3, 4, 5].map(i => ({ a: 6, b: i, at: 2.3 + i * .08 })) },
            T(270, 400, 'squares: all yes $\\Rightarrow$ yes', 5, 'lime', 27, 'c'), T(700, 400, 'cubes: not always', 6, 'rose', 27, 'c'), T(700, 455, '$3x^3+4y^3+5z^3 = 0$', 7, 'rose', 29, 'c'), T(270, 455, 'Hasse, Minkowski', 5.4, 'dim', 22, 'c')] },
        { k: 'tip', oly: true, h: 'Hunt for the prime that refuses',
          p: 'Does $x^2-5y^2 = 2$ have whole solutions? Modulo $5$ it says $x^2 \\equiv 2$. But squares leave $0$, $1$ or $4$. So no, and that is the whole proof. Look first at the primes you can see in the equation.',
          n: "This wins olympiad marks. Does x squared minus five y squared equal two have a whole solution? Don't search. Look from the prime five. The second term is gone, so x squared would leave two. But squares only leave nought, one or four. Done. Try the primes you can see in the equation first." },
        { k: 'xq', ctx: 'The curve $y^2 = x^3-25x$ contains $P = (-4, 6)$.', ctxn: 'The curve y squared equals x cubed minus twenty five x contains P, the point minus four, six.',
          fig: [{ t: 'line', x1: 640, y1: 340, x2: 920, y2: 340, col: 'blue' }, { t: 'line', x1: 640, y1: 340, x2: 640, y2: 277, col: 'blue' }, { t: 'line', x1: 640, y1: 277, x2: 920, y2: 340, col: 'blue' }, T(780, 370, '$b$', null, 'blue', 29, 'c'), T(618, 308, '$a$', null, 'blue', 29, 'c'), T(790, 286, '$c$', null, 'blue', 29, 'c'), T(780, 425, 'area $5$', null, 'lime', 25, 'c')],
          parts: [
            { q: 'Find the sides of the right triangle that $P$ gives, and check its area.', qn: 'Find the sides of the right triangle that P gives, and check its area.', m: 3,
              a: ['M1 $\\frac{x^2-25}y,\\; \\frac{10x}y,\\; \\frac{x^2+25}y$', 'A1 $\\frac32,\\; \\frac{20}3,\\; \\frac{41}6$', 'B1 $\\frac12\\cdot\\frac32\\cdot\\frac{20}3 = 5$'],
              an: 'Minus nine sixths, minus forty sixths, and forty one sixths. Take the lengths, and there is our triangle from the start, with area five.' },
            { q: 'Find the $x$-coordinate of $2P$.', qn: 'Find the x coordinate of two P.', m: 3,
              a: ['M1 $\\lambda = \\frac{3\\cdot16-25}{12} = \\frac{23}{12}$', 'M1 $x = \\lambda^2+8$', 'A1 $x = \\frac{1681}{144}$'],
              an: 'The slope is twenty three twelfths. Square it and add eight: one thousand six hundred and eighty one, over a hundred and forty four.' },
            { q: 'What is the $2$-adic size of that number?', qn: 'What is the two-adic size of that number?', m: 2,
              a: ['M1 $144 = 2^4\\cdot9$, and $1681$ is odd', 'A1 $|x|_2 = 2^4 = 16$'],
              w: 'A factor below the line makes the number large.',
              an: 'The top is odd, and the bottom has two to the four. That is below the line, so the size is sixteen: large, not small.' } ] },
        { k: 'sum', h: 'Take this with you',
          p: ['Line, third point, mirror: that is $P+Q$', '$x_3 = \\lambda^2-x_1-x_2$, $\\;y_3 = \\lambda(x_1-x_3)-y_1$', 'Area $n$ works when $y^2 = x^3-n^2x$ has a point that never comes back', 'Modulo $p$: about $p+1$ points, and a good lock', '$|x|_p = p^{-v}$: many factors of $p$ means small', 'One prime that refuses is a proof'],
          at: [0, 1, 2, 3, 4, 5],
          n: "Draw the line, take the third point, reflect it. One slope gives you the sum. Triangles with area n are points on a curve. On a clock, the same curve keeps secrets. Seen from a prime, deep is small. And one prime that says no is enough. So the next time somebody says five hundred is a big number, ask them: for which prime?" },
      ] },
    ] });
})();
