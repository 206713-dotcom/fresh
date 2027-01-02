// Complex numbers and symmetry, topic 2 — Round a loop. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: the path in gold, the running total blue, what f does lime, bad points rose.
(function () {
  const PI = Math.PI, TAU = PI * 2, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k, ease = k => { k = cl(k); return k * k * (3 - 2 * k); };
  const T = (x, y, s, at, col, px, al) => ({ t: 'text', x, y, s, at, col, px: px || 21, al }), S = (it, step) => Object.assign(it, { step });
  const fx = (h, n, items, d2) => ({ k: 'fx', h, n, items, d2(g, u, t, TT, K) { const at = k => t - BVLCore.uAt(this, k) * this.d; d2(g, { t, at, on: (k, d) => ease(at(k) / (d || .9)), C: K.C, K, say: (s, x, y, c, px, al) => K.label(g, s, x, y, c, px || 22, al || 'center', '600') }); } });
  const plane = (K, g, x, y, u, l, r, up, dn) => { K.line(g, x - l, y, x + r, y, K.C.axis, 1.3); K.line(g, x, y - up, x, y + dn, K.C.axis, 1.3); return z => [x + z[0] * u, y - z[1] * u]; };
  const ring = (g, x, y, r, c, w, dash) => { g.save(); g.strokeStyle = c; g.lineWidth = w || 2; if (dash) g.setLineDash(dash); g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke(); g.restore(); };
  const fade = (g, a, f) => { if (a <= 0) return; g.save(); g.globalAlpha *= cl(a); f(); g.restore(); };
  const fill = (g, P, c) => { g.beginPath(); P.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.fillStyle = c; g.fill(); };
  const hue = a => `rgb(${LA.cx.hue(a).map(Math.round)})`;
  // little arrowheads along a path, to show which way it is walked
  const heads = (g, K, P, n, c, s, o) => { for (let i = 0; i < n; i++) { const j = Math.floor((i + (o || .5)) * (P.length - 1) / n), a = P[Math.max(0, j - 1)], b = P[j + 1] || P[j]; K.head(g, a[0], a[1], b[0], b[1], c, s || 15); } };

  /* ---------- the area under cos x / (1 + x²) from −X to X, added up once ---------- */
  const WAVE = x => Math.cos(x) / (1 + x * x), ST = .02; let SUM = null; const area = X => { if (!SUM) { SUM = [0]; for (let i = 0; i < 10000; i++) { const a = i * ST; SUM.push(SUM[i] + 2 * ST / 6 * (WAVE(a) + 4 * WAVE(a + ST / 2) + WAVE(a + ST))); } } return SUM[Math.min(SUM.length - 1, Math.round(X / ST))]; };
  /* ---------- a metal plate: the temperature inside from the temperature on the edge ---------- */
  const TEMP = (x, y) => 50 + 24 * x + 20 * (x * x - y * y) + 10 * y, heat = v => { const k = cl(v / 100), A = [78, 140, 214], B = [236, 232, 205], D = [224, 104, 84], m = k < .5 ? [A, B, k * 2] : [B, D, k * 2 - 1]; return m[0].map((a, i) => Math.round(mix(a, m[1][i], m[2]))); };
  let PLATE = null; const plate = () => { if (PLATE || typeof document === 'undefined') return PLATE; const n = 300, c = document.createElement('canvas'); c.width = c.height = n; const q = c.getContext('2d'), M = q.createImageData(n, n); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const x = (i + .5) / n * 2 - 1, y = 1 - (j + .5) / n * 2, r = Math.hypot(x, y), o = (j * n + i) * 4, h = heat(TEMP(x, y)); M.data[o] = h[0]; M.data[o + 1] = h[1]; M.data[o + 2] = h[2]; M.data[o + 3] = 255 * cl((1 - r) * n / 2); } q.putImageData(M, 0, 0); return PLATE = c; };
  /* ---------- a loop that is pulled in until it catches on two poles: a big oval, and two small circles with a bridge ---------- */
  const PA = [270, 290], PB = [560, 272], catchLoop = k => {
    const P = [], r = 46, w = .13, oval = a => [425 + 260 * Math.cos(a), 285 - 165 * Math.sin(a) - 12 * Math.sin(3 * a)], tilt = Math.atan2(PA[1] - PB[1], PB[0] - PA[0]), c = (p, a) => [p[0] + r * Math.cos(a), p[1] - r * Math.sin(a)], put = (q, a) => { const o = oval(a); P.push([mix(o[0], q[0], k), mix(o[1], q[1], k)]); }, DG = PI / 180;
    const a1 = c(PA, tilt - w), b1 = c(PB, tilt + PI + w), b2 = c(PB, tilt + PI - w), a2 = c(PA, tilt + w);
    for (let i = 0; i <= 24; i++) put([mix(a1[0], b1[0], i / 24), mix(a1[1], b1[1], i / 24)], (-112 + 44 * i / 24) * DG); for (let i = 0; i <= 90; i++) put(c(PB, tilt + PI + w + (TAU - 2 * w) * i / 90), (-68 + 136 * i / 90) * DG);
    for (let i = 0; i <= 24; i++) put([mix(b2[0], a2[0], i / 24), mix(b2[1], a2[1], i / 24)], (68 + 44 * i / 24) * DG); for (let i = 0; i <= 90; i++) put(c(PA, tilt + w + (TAU - 2 * w) * i / 90), (112 + 136 * i / 90) * DG); return P;
  };
  const arc = (x, y, r, a, b, n) => Array.from({ length: (n || 40) + 1 }, (_, i) => { const w = a + (b - a) * i / (n || 40); return [x + r * Math.cos(w), y - r * Math.sin(w)]; });

  BVL.add('cx-t2', {
    title: 'Round a loop',
    intro: 'Add up a complex function round a closed loop and you nearly always get nothing. The one exception turns impossible-looking areas into a four-line sum, and a ball with a lamp on top puts infinity on the map.',
    chapters: [
      { t: 'An area with two famous numbers', sub: 'And no way in from school', s: [
        fx('What is the whole area?',
          "Here's a curve: cos x, divided by one plus x squared. It's a wave that dies away on both sides. What's the area under it, all the way out, if dips count as minus? Start in the middle, and add it up. It wobbles, then settles at one point one five five seven. And that's exactly pi divided by e. Neither of them was in the question! The tricks you learnt at school all get stuck here. We'll do it in four lines, by leaving the real line altogether.",
          [T(700, 160, '$y = \\dfrac{\\cos x}{1+x^2}$', 0, 'gold', 26), T(125, 470, '$\\displaystyle\\int_{-\\infty}^{\\infty}\\frac{\\cos x}{1+x^2}\\,dx = \\frac{\\pi}{e}$', 5, 'gold2', 27), T(915, 385, '$x$', 0, 'dim', 20)],
          (g, q) => {
            const { K, C, at, on, say } = q, X = 480, Y = 360, ux = 44, uy = 225, M = x => [X + ux * x, Y - uy * WAVE(x)]; K.line(g, 40, Y, 925, Y, C.axis, 1.6); K.line(g, X, 112, X, 420, C.axis, 1.6);
            const w = at(3) < 0 ? 0 : at(4) < 0 ? 2.2 * ease(at(3) / (at(3) - at(4))) : 2.2 + Math.expm1(cl(at(4) / 4.5, 0, 1.15) * 4.4), e = Math.min(w, 10), far = w > 30 ? Math.round(w / PI) * PI : w;
            if (w > .01) { const P = [[X - ux * e, Y]]; for (let i = 0; i <= 200; i++) P.push(M(-e + 2 * e * i / 200)); P.push([X + ux * e, Y]); g.save(); g.beginPath(); g.rect(0, 100, 960, Y - 100); g.clip(); fill(g, P, 'rgba(140,200,255,.42)'); g.restore(); g.save(); g.beginPath(); g.rect(0, Y, 960, 100); g.clip(); fill(g, P, 'rgba(246,165,138,.6)'); g.restore(); }
            K.poly(g, Array.from({ length: 301 }, (_, i) => M(-10 + i / 15)), on(0, 2), C.gold, 4); [-5, 5].forEach(v => { K.line(g, X + ux * v, Y - 5, X + ux * v, Y + 5, C.axis, 1.5); say(String(v).replace('-', '−'), X + ux * v, Y + 24, C.dim, 18); });
            if (w > .01) say('area ' + area(far).toFixed(4), 250, 190, C.blue, 31);
          }),
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Add up a function along a path', 'Say at once when a loop gives $0$', 'Find a value inside from values on the edge', 'Use residues on real integrals', 'Treat infinity as one more point'],
          n: "It all hangs on one surprise. Nearly everything you add up round a loop comes to nothing." },
      ] },

      { t: 'Adding up arrows', sub: 'What an integral along a path is', s: [
        fx('Step by step round a circle',
          "How do you add up along a path? Cut it into tiny steps, d z. Each step is a little arrow. Multiply it by f of z, which turns it and stretches it. Then lay the results end to end. Try one over z, round the unit circle. As you go round, your steps keep turning left. But one over z turns them right, by just as much. So every piece points the same way: straight up. By the end, you've climbed two pi i.",
          [T(250, 505, 'the steps $dz$', 1, 'gold', 22, 'c'), T(695, 505, 'the pieces $\\dfrac1z\\,dz$, end to end', 5, 'blue', 22, 'c')],
          (g, q) => {
            const { K, C, at, on, say } = q, N = 20, A = plane(K, g, 250, 300, 145, 185, 185, 178, 175), u = 50, B = plane(K, g, 695, 455, u, 150, 150, 345, 18), n = at(6) < 0 ? 0 : N * cl(at(6) / (at(6) - at(9.4))), m = Math.floor(n + 1e-6), pt = i => [Math.cos(i * TAU / N), Math.sin(i * TAU / N)];
            for (let i = 0; i < N; i++) { const p = A(pt(i)), r = A(pt(i + 1)), o = cl(on(1, 1.6) * N - i); if (o > 0) K.arrow(g, p[0], p[1], r[0], r[1], i < m || at(6) < 0 ? hue((i + .5) * TAU / N + PI / 2) : 'rgba(232,189,98,.45)', i < m ? 5 : 3.4, o, 12); }
            K.dot(g, 250, 300, 6, C.rose); if (m < N && at(6) > 0) { const p = A(pt(n)); K.dot(g, p[0], p[1], 8, C.ink); }
            for (let i = 0; i < m; i++) { const a = B([0, i * TAU / N]), b = B([0, (i + 1) * TAU / N]); K.arrow(g, a[0], a[1], b[0], b[1], hue((i + .5) * TAU / N + PI / 2), 5, 1, 11); } if (m) { const e = B([0, m * TAU / N]); K.dot(g, e[0], e[1], 6, C.blue); say(m < N ? (m * TAU / N).toFixed(2) + 'i' : '2πi', e[0] + 52, e[1] + 4, C.blue, 27); }
            if (at(3) > 0 && at(6) < 0) { const k = ease((at(3) - .5) / 2), p = A(pt(3)), r = A(pt(4)), L = Math.hypot(r[0] - p[0], r[1] - p[1]) * 2.4, a0 = (3.5 / N) * TAU + PI / 2, a = a0 - k * 3.5 / N * TAU, c = [695, 300]; ring(g, c[0], c[1], 110, 'rgba(228,238,178,.3)', 1.6); K.arrow(g, c[0], c[1], c[0] + L * Math.cos(a0), c[1] - L * Math.sin(a0), 'rgba(232,189,98,.6)', 4, 1, 14); K.arrow(g, c[0], c[1], c[0] + L * Math.cos(a), c[1] - L * Math.sin(a), C.lime, 5, on(3.1), 15); say('dz', c[0] + 1.3 * L * Math.cos(a0) - 6, c[1] - 1.3 * L * Math.sin(a0), C.gold, 24); if (k > .9) say('f(z) dz', c[0] + 58, c[1] - L + 10, C.lime, 24); }
          }),
        fx('Everything else comes home',
          "Now do it with z squared. Your steps turn once, and z squared turns twice more. So the pieces swing right round, and end up where they began. Nothing. It's the same for z, for the number one, and for one over z squared. They all go round a whole number of times, and cancel. Only one over z keeps climbing. Of all the powers there are, it's the only one that leaves anything behind.",
          [T(120, 484, '$z^2$', 0, 'gold2', 27, 'c'), T(295, 484, '$z$', 4, 'gold2', 27, 'c'), T(470, 484, '$1$', 4, 'gold2', 27, 'c'), T(645, 484, '$1/z^2$', 4, 'gold2', 27, 'c'), T(835, 497, '$1/z$', 6, 'blue', 27, 'c')],
          (g, q) => {
            const { K, C, at, on, say } = q; [[120, 2, 1, 4.6], [295, 1, 4, 4], [470, 0, 4, 4], [645, -2, 4, 4], [835, -1, 6, 4]].forEach(([x, n, k, d]) => {
              const e = ease(at(k) / d), u = 62, up = n === -1, Y = up ? 455 : 320, N = 36, m = Math.round(e * N), big = n === 2 ? 2.1 : n === 1 ? 1.5 : 1; const x0 = up ? x : x + (n === -2 ? -62 : 62 * big / (n + 1)); K.line(g, x - 78, Y, x + 78, Y, C.axis, 1.2); K.line(g, x0, up ? 115 : Y - 110, x0, up ? 470 : Y + 110, C.axis, 1.2); if (at(k) < 0) return;
              // the pieces i e^{i(n+1)s} ds, added from 0
              const F = s => up ? [0, s] : [(Math.cos((n + 1) * s) - 1) / (n + 1) * big, Math.sin((n + 1) * s) / (n + 1) * big], uu = up ? 52 : u, P = s => { const v = F(s); return [x0 + v[0] * uu, Y - v[1] * uu]; };
              for (let i = 0; i < m; i++) { const a = P(i * TAU / N), b = P((i + 1) * TAU / N); K.arrow(g, a[0], a[1], b[0], b[1], up ? C.blue : hue((n + 1) * (i + .5) * TAU / N + PI / 2), up ? 5 : 3.6, 1, 8); }
              const p = P(m * TAU / N); K.dot(g, p[0], p[1], 6, up ? C.blue : C.ink); if (m === N) fade(g, (at(k) - d) * 2, () => say(up ? '2πi' : '0', up ? x + 44 : x, up ? p[1] + 4 : Y + (x0 === x ? 0 : 1), up ? C.blue : C.rose, 30));
            });
          }),
        { k: 'eq', h: 'The same thing on paper', lines: ['z = e^{it},\\qquad dz = i\\,e^{it}\\,dt', '\\oint z^n\\,dz = i\\int_0^{2\\pi}e^{i(n+1)t}\\,dt', '\\oint z^n\\,dz = 0\\;\\;(n\\ne-1),\\qquad \\oint\\frac{dz}z = 2\\pi i'], box: 2, at: [0, 1, 2],
          note: 'The circle on $\\oint$ means: a closed loop, walked anticlockwise.',
          n: "On paper, a circle is e to the i t, so d z is i times e to the i t, d t. Put that in, and you're adding an arrow that turns n plus one times. That's nought, unless n is minus one. Then it doesn't turn at all, and you get two pi i." },
        { k: 'q', q: '$\\displaystyle\\oint\\frac{dz}z$ once round the circle $|z| = 5$, anticlockwise, is', qn: 'What is the integral of one over z, once round the circle of radius five?',
          o: ['$10\\pi i$', '$2\\pi i$', '$\\tfrac25\\pi i$', '$0$'], c: 1, a: 'Still $2\\pi i$',
          w: ['The steps $dz$ are $5$ times as long', '$\\dfrac1z$ is $5$ times as small, so the size cancels', '$0$ would need a loop that does not go round $0$'],
          an: "Still two pi i. The steps are five times as long, but one over z is five times as small. So the size of the circle drops out. If you said ten pi i, you stretched the steps and forgot the function." },
      ] },

      { t: 'Nothing inside, nothing out', sub: 'Cauchy’s theorem', s: [
        fx('Fill the loop with tiny squares',
          "Why is it nought so often? Fill the loop with tiny squares, and walk round each of them, always to the left. Look at an edge in the middle. One neighbour goes up it, and the other comes down. They cancel. All the inside edges cancel, and only the big loop is left. Now, in a tiny square, a function with a derivative is almost a constant plus a straight line. Those give exactly nought, and the error shrinks faster than the squares do. So the whole loop gives nought.",
          [T(650, 205, '$f$ analytic on', 7, 'ink', 22), T(650, 250, 'and inside the loop:', 7, 'ink', 22), T(650, 330, '$\\displaystyle\\oint f(z)\\,dz = 0$', 7.3, 'gold', 28)],
          (g, q) => {
            const { K, C, t, at, on } = q, s = 92, X = 55, Y = 122, nx = 6, ny = 4, gone = ease(at(5) / 1.6);
            for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
              const o = cl(on(1, 2.2) * 24 - (i + j * nx) * .9); if (o <= 0) continue; const x = X + i * s, y = Y + j * s, d = 9, c = [[x + d, y + s - d], [x + s - d, y + s - d], [x + s - d, y + d], [x + d, y + d]], out = [j === ny - 1, i === nx - 1, j === 0, i === 0], mid = (i === 2 || i === 3) && j === 1;
              for (let e = 0; e < 4; e++) { const a = c[e], b = c[(e + 1) % 4], hot = mid && (i === 2 ? e === 1 : e === 3) && at(2) > 0 && at(5) < 1; fade(g, o * (out[e] ? 1 : 1 - gone), () => K.arrow(g, a[0], a[1], b[0], b[1], hot ? C.rose : out[e] && gone > 0 ? C.gold : 'rgba(228,238,178,.75)', hot ? 6 : 2.6 + (out[e] ? 2 * gone : 0), 1, hot ? 18 : 12)); }
              if (gone < 1) fade(g, o * (1 - gone), () => { const k = ((t * .28 + (i * 3 + j) * .07) % 1) * 4, e = Math.floor(k), a = c[e], b = c[(e + 1) % 4], f = k - e; K.dot(g, mix(a[0], b[0], f), mix(a[1], b[1], f), 4.5, C.gold2); });
            }
            if (gone > .5) { const k = ((at(5) * .11) % 1) * (2 * nx + 2 * ny), W = nx, H = ny, p = k < W ? [k, H] : k < W + H ? [W, H - (k - W)] : k < 2 * W + H ? [W - (k - W - H), 0] : [0, k - 2 * W - H]; K.dot(g, X + p[0] * s, Y + p[1] * s, 10, C.gold2); }
            if (at(7.5) > 0) fade(g, on(7.5), () => K.label(g, '0', X + nx * s / 2, Y + ny * s / 2, C.gold2, 90, 'center', '600'));
          }),
        fx('You may bend the path',
          "So you can bend a path. Take a square round nought. Between it and a circle, one over z is perfectly well behaved, so the gap adds nothing. Pull the square in, like a rubber band, and the answer doesn't move. Two pi i. There's only one rule: never cross a bad point. Now this other loop doesn't go round anything bad. It can shrink away to a dot, so it was nought all along.",
          [T(270, 492, '$2\\pi i$, whatever its shape', 4, 'gold', 24, 'c'), T(725, 492, 'shrinks away: $0$', 7, 'blue', 24, 'c')],
          (g, q) => {
            const { K, C, t, at, on, say } = q, k = ease((at(3) - .2) / 2.6), e = .5 + .5 * Math.sin(1.1 * (at(3) - 3)), wob = at(3) > 3 ? .13 * Math.sin(1.1 * (at(3) - 3)) : 0, c = [270, 300]; K.line(g, 50, 300, 910, 300, C.axis, 1.3); K.line(g, 270, 112, 270, 468, C.axis, 1.3);
            const P = Array.from({ length: 161 }, (_, i) => { const a = i / 160 * TAU, sq = 155 / Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a))), r = mix(sq, 100 * (1 + wob * Math.cos(3 * a)), k); return [c[0] + r * Math.cos(a), c[1] - r * Math.sin(a)]; });
            if (at(1) > 0) { if (at(2) > 0 && k < 1) { fade(g, on(2) * .8, () => { g.fillStyle = 'rgba(228,238,178,.16)'; g.beginPath(); P.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.arc(c[0], c[1], 100, 0, TAU, true); g.fill('evenodd'); ring(g, c[0], c[1], 100, C.lime, 2.2, [8, 8]); }); } K.poly(g, P, on(1, 1.6), C.gold, 5); if (on(1, 1.6) >= 1) heads(g, K, P, 4, C.gold, 18, .12); }
            K.dot(g, c[0], c[1], 9, C.rose); say('0', c[0] + 20, c[1] + 24, C.rose, 25);
            if (at(6) > 0) { const z = 1 - ease(at(7) / 3.6), L = Array.from({ length: 121 }, (_, i) => { const a = i / 120 * TAU, r = 105 * (1 + .25 * Math.cos(2 * a + 1) + .12 * Math.sin(3 * a)) * Math.max(z, .03); return [725 + 1.15 * r * Math.cos(a), 300 - r * Math.sin(a)]; }); K.poly(g, L, on(6, 1.3), C.blue, 5); if (z > .3 && on(6, 1.3) >= 1) heads(g, K, L, 3, C.blue, 17); }
          }),
        { k: 'tip', warn: true, h: 'Closed is not enough', wrong: 'The path comes back to its start, so the integral is $0$',
          p: '$\\oint\\dfrac{dz}z = 2\\pi i$: a pole inside. And $\\oint\\bar z\\,dz = 2i\\times$ area: no pole at all, but $\\bar z$ is not analytic. Ask first what is inside.',
          n: "People see a closed loop and write down nought. Careful. The function has to be analytic everywhere inside. One over z isn't, because of one single point. And z bar has no poles at all, but it isn't analytic either. Its loop gives two i times the area.", strikeAt: 1 },
        { k: 'q', q: 'Two paths run from $-1$ to $1$, one above $0$ and one below. For $\\dfrac1z$, their integrals', qn: 'Two paths go from minus one to one. One passes above nought, and one below. What can you say about the integral of one over z?',
          o: ['are equal: same ends', 'are both $0$', 'differ by $2\\pi i$', 'differ by $\\pi i$'], c: 2, a: 'They differ by $2\\pi i$',
          fig: [{ t: 'line', x1: 580, y1: 290, x2: 930, y2: 290, col: 'dim', w: 1.4 }, { t: 'path', pts: arc(755, 290, 120, PI, 0), col: 'gold', w: 4.4 }, { t: 'path', pts: arc(755, 290, 120, PI, TAU), col: 'blue', w: 4.4 }, { t: 'circle', x: 755, y: 290, r: 8, fill: 'rose', col: 'rose' }, { t: 'text', x: 618, y: 320, s: '$-1$', al: 'r' }, { t: 'text', x: 888, y: 320, s: '$1$' }, { t: 'text', x: 772, y: 314, s: '$0$', col: 'rose' }],
          w: ['Out below, and back above, is one loop round $0$', 'So below minus above is $2\\pi i$', 'Below gives $\\pi i$, above gives $-\\pi i$'],
          an: "They differ by two pi i. Go out along the lower one, and come back along the upper one. That's a loop, once round nought. Same ends only means same answer if there's nothing bad in between." },
      ] },

      { t: 'The edge knows everything', sub: 'Cauchy’s integral formula', s: [
        { k: 'eq', h: 'Shrink the loop onto one point', lines: ['\\oint\\frac{f(z)}{z-a}\\,dz \\;=\\; f(a)\\oint\\frac{dz}{z-a} \\;=\\; 2\\pi i\\,f(a)', 'f(a) = \\frac1{2\\pi i}\\oint\\frac{f(z)}{z-a}\\,dz', "f^{(n)}(a) = \\frac{n!}{2\\pi i}\\oint\\frac{f(z)}{(z-a)^{n+1}}\\,dz"], box: 1, at: [1, 3, 5],
          note: 'Liouville: if $f$ is analytic and bounded on the whole plane, it is constant.',
          n: "Take a function that behaves, and divide it by z minus a. Now shrink the loop until it hugs the point. In there f is as good as constant, so out it comes, times two pi i. Turn that round. If you know f on the edge, you know it at every point inside. Even its derivatives." },
        fx('The middle is the average',
          "Think of the real part of f as the temperature of a metal plate. Somebody holds the edge at these temperatures. Walk round, and write them down. The middle has no choice: it has to be the average of the edge. So where's the hottest spot? It can't be inside, or it would be hotter than everything round it, and that's no average. It's always on the edge.",
          [T(930, 455, 'round the edge', 2, 'dim', 20, 'r'), T(600, 455, 'heat', 2, 'dim', 20), T(930, 125, 'average $= 50$', 3, 'lime', 22, 'r')],
          (g, q) => {
            const { K, C, at, on, say } = q, X = 285, Y = 312, R = 175, p = plate(); if (p) fade(g, on(0, 1.4), () => g.drawImage(p, X - R, Y - R, 2 * R, 2 * R)); const h = v => `rgb(${heat(v)})`; fade(g, on(1), () => { for (let i = 0; i < 90; i++) { const a = i * TAU / 90; g.strokeStyle = h(TEMP(Math.cos(a), Math.sin(a))); g.lineWidth = 15; g.beginPath(); g.arc(X, Y, R + 11, -a - TAU / 90 - .01, -a); g.stroke(); } });
            const k = at(2) < 0 ? 0 : cl(at(2) / (at(2) - at(3))), a = k * TAU, v = TEMP(Math.cos(a), Math.sin(a)), gx = 600, gy = 430, gw = 325, gh = 260, V = v => gy - gh * v / 110; K.line(g, gx, gy, gx + gw, gy, C.axis, 1.6); K.line(g, gx, gy, gx, gy - gh - 15, C.axis, 1.6);
            if (at(2) > 0) { for (let i = 0; i < 80 * k; i++) { const b = (i + .5) / 80 * TAU, w = TEMP(Math.cos(b), Math.sin(b)); g.fillStyle = h(w); g.globalAlpha = .8; g.fillRect(gx + gw * i / 80, V(w), gw / 80 - .6, gy - V(w)); g.globalAlpha = 1; } const e = [X + (R + 11) * Math.cos(a), Y - (R + 11) * Math.sin(a)]; if (k < 1) { K.dot(g, e[0], e[1], 11, '#0a1914'); K.dot(g, e[0], e[1], 8, C.ink); } }
            if (at(3) > 0) { K.line(g, gx, V(50), gx + gw * on(3, 1.4), V(50), C.lime, 4, [11, 8]); fade(g, on(3.4), () => { K.dot(g, X, Y, 9, '#0a1914'); say('50', X, Y - 27, '#0a1914', 30); }); }
            if (at(6) > 0) { let b = 0; for (let i = 0; i < 720; i++) if (TEMP(Math.cos(i * TAU / 720), Math.sin(i * TAU / 720)) > TEMP(Math.cos(b), Math.sin(b))) b = i * TAU / 720; fade(g, on(6), () => ring(g, X + (R + 11) * Math.cos(b), Y - (R + 11) * Math.sin(b), 19, C.gold2, 4)); }
          }),
        { k: 'calc', h: 'Two circles, one function', q: 'Find $\\displaystyle\\oint\\frac{e^z}{z-1}\\,dz$ round $|z| = 2$, and then round $|z| = \\tfrac12$.',
          qn: 'Find the integral of e to the z, over z minus one, first round the circle of radius two, and then round the circle of radius one half.',
          fig: [{ t: 'line', x1: 585, y1: 290, x2: 930, y2: 290, col: 'dim', w: 1.4 }, { t: 'line', x1: 755, y1: 125, x2: 755, y2: 455, col: 'dim', w: 1.4 }, { t: 'circle', x: 755, y: 290, r: 150, col: 'gold', w: 4 }, { t: 'circle', x: 755, y: 290, r: 37.5, col: 'blue', w: 4 }, { t: 'circle', x: 830, y: 290, r: 8, fill: 'rose', col: 'rose' }, { t: 'text', x: 830, y: 318, s: '$1$', col: 'rose', al: 'c' }],
          steps: [
            { s: 'The only bad point is $z = 1$', why: '$e^z$ is analytic everywhere', n: 'Always start with the bad points. Here there is one, at z equals one.' },
            { s: '$|z| = 2$: it is inside, so $2\\pi i\\,f(1)$ with $f(z) = e^z$', why: "Cauchy's formula with $a = 1$", n: 'The big circle goes round it. So use the formula, with f equal to e to the z, and the point one.' },
            { s: '$= 2\\pi e\\,i \\approx 17.1\\,i$', why: '$f(1) = e$', n: 'That gives two pi i times e, about seventeen point one i.' },
            { s: '$|z| = \\tfrac12$: nothing inside, so $0$', why: "Cauchy's theorem", n: 'And the small circle misses it. Nothing bad inside, so nought. No work at all.' } ] },
      ] },

      { t: 'What is left over', sub: 'Residues', s: [
        fx('Pull the loop until it catches',
          "Most functions have several bad points. So pull the loop in until it catches on them. You get a tiny circle round each, with a bridge between. You walk the bridge there and back, so it cancels. Now look at just one circle. Close to the pole, write f as a series, with negative powers too. And you know what a circle does to powers. It kills them all, except one over z minus a. The number in front of that one is the residue: what's left over.",
          [T(700, 145, '$\\cdots+\\dfrac{c_{-2}}{(z-a)^2}$', 5, 'dim', 21), T(700, 235, '$+\\;\\dfrac{c_{-1}}{z-a}$', 5.2, 'gold', 23), T(700, 325, '$+\\;c_0+\\cdots$', 5.4, 'dim', 21), T(480, 470, '$\\displaystyle\\oint f(z)\\,dz = 2\\pi i\\times(\\text{the residues inside})$', 8, 'gold', 24, 'c'), { t: 'strike', x1: 700, y1: 163, x2: 865, y2: 125, at: 7, w: 3 }, { t: 'strike', x1: 700, y1: 341, x2: 815, y2: 313, at: 7, w: 3 }, { t: 'hl', x: 690, y: 198, w: 130, h: 76, at: 7.5 }],
          (g, q) => {
            const { K, C, at, on, say } = q, k = ease((at(1) - .2) / 3), P = catchLoop(k); fill(g, P, 'rgba(232,189,98,.07)'); K.poly(g, P, on(0, 1.6), C.gold, 4.6); if (on(0, 1.6) >= 1) { if (k < .5) heads(g, K, P, 5, C.gold, 17); else [[14, 0], [70, 0], [128, 0], [185, 0]].forEach(([i]) => K.head(g, ...P[i - 1], ...P[i + 1], C.gold, 15)); }
            [PA, PB, [95, 400]].forEach((p, i) => fade(g, on(.3 + i * .15), () => { K.dot(g, p[0], p[1], 8, i < 2 ? C.rose : C.dim); })); fade(g, on(.8), () => say('outside: ignored', 118, 372, C.dim, 18));
            if (at(4) > 0) fade(g, on(4) * (at(8) > 0 ? 1 : 1), () => { ring(g, PB[0], PB[1], 64, C.blue, 3, [7, 6]); say('a', PB[0] + 2, PB[1] - 22, C.rose, 23); });
          }),
        { k: 'tbl', h: 'Three ways to get a residue', rows: [['At the point $a$', 'Do this', 'Example'], ['simple pole of $\\dfrac gh$', "$\\dfrac{g(a)}{h'(a)}$", '$\\dfrac z{z^2-1}$ at $1$: $\\;\\dfrac12$'], ['double pole', "$\\big((z-a)^2f(z)\\big)'$ at $a$", '$\\dfrac1{z^2(z-2)}$ at $0$: $\\;-\\dfrac14$'], ['anything else', 'write the series', '$\\dfrac{e^z}{z^3}$ at $0$: $\\;\\dfrac12$']], at: [0, 1, 2, 3],
          n: "How do you find it? For a simple pole, take the top, over the derivative of the bottom. For a double pole, multiply the pole away, then differentiate, then put in the point. And if all else fails, write out the series, and look for the one over z." },
        { k: 'q', q: '$f(z) = \\dfrac5{z^2}+\\dfrac3z+e^z$. Round $|z| = 1$, $\\displaystyle\\oint f(z)\\,dz$ is', qn: 'Five over z squared, plus three over z, plus e to the z. What does that give, round the unit circle?',
          o: ['$6\\pi i$', '$10\\pi i$', '$16\\pi i$', '$0$'], c: 0, a: '$2\\pi i\\times3 = 6\\pi i$',
          w: ['$\\dfrac5{z^2}$ goes round and cancels, however big the $5$ is', '$e^z$ is analytic: $0$', 'Only the $3$ in front of $\\dfrac1z$ is left'],
          an: "Six pi i. Only the three in front of one over z survives. Five over z squared looks worse, because it blows up faster. But its pieces go round and cancel. If you got sixteen pi i, you added the five as well." },
        { k: 'calc', h: 'A double pole', q: 'Find $\\displaystyle\\oint\\frac{z+1}{z^2(z-3)}\\,dz$ round $|z| = 2$.',
          qn: 'Find the integral of z plus one, over z squared times z minus three, round the circle of radius two.',
          fig: [{ t: 'line', x1: 585, y1: 290, x2: 935, y2: 290, col: 'dim', w: 1.4 }, { t: 'circle', x: 725, y: 290, r: 116, col: 'gold', w: 4 }, { t: 'circle', x: 725, y: 290, r: 8, fill: 'rose', col: 'rose', step: 0 }, { t: 'circle', x: 725, y: 290, r: 17, col: 'rose', w: 2.6, step: 0 }, { t: 'circle', x: 899, y: 290, r: 8, fill: 'dim', col: 'dim', step: 0 }, { t: 'text', x: 725, y: 325, s: '$0$, double', col: 'rose', al: 'c', px: 20, step: 0 }, { t: 'text', x: 899, y: 320, s: '$3$', col: 'dim', al: 'c', step: 0 }],
          steps: [
            { s: '$0$ is a double pole, inside. $\\;3$ is outside', why: 'so $3$ plays no part', n: 'Bad points: nought, twice over, and three. Three is outside, so forget it.' },
            { s: '$z^2f(z) = \\dfrac{z+1}{z-3}$', why: 'multiply the pole away', n: 'Nought is a double pole, so multiply by z squared. That leaves z plus one, over z minus three.' },
            { s: '$\\left(\\dfrac{z+1}{z-3}\\right)\' = \\dfrac{-4}{(z-3)^2}$', why: 'quotient rule: $(z-3)-(z+1) = -4$', n: "Don't put in nought yet. Differentiate first. The top comes to minus four." },
            { s: 'At $0$: $\\;\\text{Res} = -\\dfrac49$', why: '$(0-3)^2 = 9$', n: 'Now put in nought, and the residue is minus four ninths.' },
            { s: '$2\\pi i\\times\\left(-\\dfrac49\\right) = -\\dfrac{8\\pi i}9$', why: 'residue theorem', n: 'Times two pi i: minus eight pi i over nine. If you got minus a third somewhere, you put in nought without differentiating.' } ] },
      ] },

      { t: 'Back to the area', sub: 'A real integral, by a walk through the plane', s: [
        fx('Out along the line, home by the sky',
          "Back to our area. Walk along the real line, from minus R to R. Then come home on a big half circle. Now it's a loop! Don't use cos z: it blows up as you climb. Use e to the i z. Its size is e to the minus y, so it dies away, dark at the top. On the half circle, the function is at most about one over R squared, and the walk is pi R long. So as R grows, that part fades to nothing. And inside is one bad point: i.",
          [{ t: 'colour', cx: 480, cy: 290, w: 860, hh: 356, span: 12, c: [0, 1.9], f: 'eip', at: 0 }, T(600, 496, '$e^{iz}/(1+z^2)$', 5, 'gold2', 24, 'c'), T(250, 496, 'dark: nearly $0$', 6, 'dim', 22)],
          (g, q) => {
            const { K, C, at, on, say } = q, u = 860 / 12, M = z => [480 + u * z[0], 290 - u * (z[1] - 1.9)], R = at(8) < 0 ? 2.4 : mix(2.4, 5.8, ease(at(8) / 3.5)), o = M([0, 0]); g.save(); g.beginPath(); g.rect(50, 112, 860, 356); g.clip();
            const a = M([-R, 0]), b = M([R, 0]), k1 = on(1, 1.8), A = arc(o[0], o[1], R * u, 0, PI, 80); K.line(g, a[0], a[1], mix(a[0], b[0], k1), b[1], '#0a1914', 10); K.line(g, a[0], a[1], mix(a[0], b[0], k1), b[1], C.ink, 5.5); if (at(2) > 0) { K.poly(g, A, on(2, 2), '#0a1914', 10); K.poly(g, A, on(2, 2), C.ink, 5.5); if (on(2, 2) >= 1) { heads(g, K, A, 2, C.ink, 22); K.head(g, o[0] + 40, o[1], o[0] + 72, o[1], C.ink, 22); } }
            fade(g, on(1.5), () => [[a, '−R', -4], [b, 'R', 4]].forEach(([p, s, d]) => { if (p[0] < 70 || p[0] > 890) return; K.dot(g, p[0], p[1], 7, C.ink); say(s, p[0] + d, p[1] + 26, '#0a1914', 24); }));
            if (at(9) > 0) { const p = M([0, 1]); ring(g, p[0], p[1], 20 + 3 * Math.sin(3 * at(9)), '#0a1914', 5); K.dot(g, p[0], p[1], 8, '#0a1914'); say('i', p[0] + 36, p[1], '#0a1914', 29); } g.restore();
          }),
        { k: 'calc', h: 'The area, in four lines', q: 'Find $\\displaystyle\\int_{-\\infty}^{\\infty}\\frac{\\cos x}{1+x^2}\\,dx$.',
          qn: 'So, find the whole area under cos x, over one plus x squared.',
          fig: [{ t: 'line', x1: 585, y1: 400, x2: 930, y2: 400, col: 'dim', w: 1.4 }, { t: 'line', x1: 755, y1: 180, x2: 755, y2: 470, col: 'dim', w: 1.4 }, { t: 'line', x1: 605, y1: 400, x2: 905, y2: 400, col: 'gold', w: 5 }, { t: 'path', pts: arc(755, 400, 150, 0, PI), col: 'blue', w: 4 }, { t: 'circle', x: 755, y: 335, r: 8, fill: 'rose', col: 'rose', step: 0 }, { t: 'text', x: 772, y: 335, s: '$i$', col: 'rose', px: 24, step: 0 }, { t: 'circle', x: 755, y: 465, r: 7, fill: 'dim', col: 'dim', step: 0 }, { t: 'text', x: 772, y: 465, s: '$-i$', col: 'dim', px: 22, step: 0 }, { t: 'text', x: 880, y: 270, s: '$\\to0$', col: 'blue', px: 23, step: 2 }],
          steps: [
            { s: '$\\dfrac{e^{iz}}{1+z^2}$: inside is only $z = i$', why: '$-i$ lies below', n: 'Take e to the i z, over one plus z squared. The bottom is nought at i and at minus i, and only i is inside.' },
            { s: '$\\text{Res}_{\\,i} = \\dfrac{e^{i\\cdot i}}{2i} = \\dfrac{e^{-1}}{2i}$', why: "top, over the derivative $2z$", n: "Top over the derivative of the bottom. i times i is minus one, so there's your e." },
            { s: 'Loop $= 2\\pi i\\cdot\\dfrac{e^{-1}}{2i} = \\dfrac{\\pi}e$', why: 'the half circle gives nothing', n: "Times two pi i, and there's your pi. The i's cancel: pi over e. None of it came from the half circle, so it all came from the line." },
            { s: '$\\displaystyle\\int_{-\\infty}^{\\infty}\\frac{\\cos x}{1+x^2}\\,dx = \\frac{\\pi}e \\approx 1.1557$', why: 'on the line, $\\cos x$ is the real part of $e^{ix}$', n: "And on the line, the real part of e to the i x is cos x. So that's the area. Four lines." } ] },
        { k: 'q', q: '$\\displaystyle\\int_{-\\infty}^{\\infty}\\frac{dx}{x^2+4}$ equals', qn: 'Your turn to walk. What is the integral of one over x squared plus four, along the whole line?',
          o: ['$0$', '$\\pi$', '$\\dfrac{\\pi}2$', '$\\dfrac{\\pi}4$'], c: 2, a: '$2\\pi i\\cdot\\dfrac1{4i} = \\dfrac{\\pi}2$',
          w: ['Poles at $\\pm2i$, and only $2i$ is above', 'Residue $\\dfrac1{2z} = \\dfrac1{4i}$', '$0$ comes from adding both poles: they cancel'],
          an: "Pi over two. The bad points are two i and minus two i, and only two i is in the loop. Its residue is one over four i. If you got nought, you added both of them. And a positive curve can't have no area." },
        { k: 'tip', oly: true, h: 'An infinite sum from one loop',
          p: '$f(z) = \\dfrac{\\pi\\cot\\pi z}{z^2}$ has residue $\\dfrac1{n^2}$ at every whole $n\\ne0$, and $-\\dfrac{\\pi^2}3$ at $0$. Round huge squares the loop goes to $0$. So $2\\left(1+\\dfrac14+\\dfrac19+\\cdots\\right) = \\dfrac{\\pi^2}3$.',
          n: "You can add up infinite sums like this. This function has a pole at every whole number, and the residue at n is one over n squared. On bigger and bigger squares, the loop goes to nought. So all the residues together are nought. And out drops a famous one: one, plus a quarter, plus a ninth, and so on, is pi squared over six." },
      ] },

      { t: 'Infinity is a place', sub: 'Möbius maps and the sphere', s: [
        fx('A ball with a lamp on top',
          "We keep sending things off to infinity. So let's put it on the map. Stand a glass ball on the plane, with a lamp at the very top. Every point on the ball throws a shadow, and every number is the shadow of exactly one point. Climb towards the top, and the shadow races away. At the top itself, there's no shadow at all. Call that point infinity. Whichever way you run off the table, it's the same single point.",
          [{ t: 'riem', cx: 480, cy: 312, s: 92, RR: 4.3, rays: 0, at: 1.5 }],
          (g, q) => {
            const { K, C, at, on, say } = q, s = 92, pr = (x, y, z) => [480 + s * (x * .96 + y * .26), 372 + s * (.4 * y - x * .11 - z * .94)], N = pr(0, 0, 2); if (at(2) < 0) return; fade(g, on(2), () => { for (let i = 0; i < 10; i++) { const a = i * TAU / 10; K.line(g, N[0] + 15 * Math.cos(a), N[1] + 15 * Math.sin(a), N[0] + 25 * Math.cos(a), N[1] + 25 * Math.sin(a), C.gold2, 2.6); } K.dot(g, N[0], N[1], 9, C.gold2); });
            if (at(3) > 0) { const th = at(4) < 0 ? 1.9 : mix(1.9, .92, ease(at(4) / 3)), ph = at(4) < 0 ? -.4 + 1.1 * Math.sin(.6 * at(3)) : -.4 + 1.1 * Math.sin(.6 * (at(3) - at(4))) * (1 - ease(at(4) / 2)), p = [Math.sin(th) * Math.cos(ph), Math.sin(th) * Math.sin(ph), 1 + Math.cos(th)], r = 2 / (2 - p[2]), a = pr(...p), b = pr(p[0] * r, p[1] * r, 0); K.line(g, N[0], N[1], b[0], b[1], C.gold2, 3.4); K.dot(g, a[0], a[1], 9, C.rose); K.dot(g, b[0], b[1], 9, C.rose); if (at(5) < 0) { say('shadow', b[0] + 6, b[1] + 27, C.rose, 22); } }
            if (at(6) > 0) fade(g, on(6), () => say('∞', N[0] - 52, N[1] - 6, C.gold2, 44));
          }),
        fx('Turn the ball',
          "Now give the ball a quarter turn, and watch the shadows. They move by a formula: a z plus b, over c z plus d. That's a Möbius map. Follow the red circle. It gets wider and wider, and then it's a straight line! So a line is only a circle that goes through infinity. Möbius maps keep every angle. And they send circles and lines to circles and lines, always.",
          [{ t: 'riem', cx: 480, cy: 318, s: 88, RR: 4.5, rays: 0, seq: [{ a: 0 }, { a: PI / 2, at: 1.5, dur: 7.5 }], at: 0 }, T(715, 150, '$f(z) = \\dfrac{az+b}{cz+d}$', 1, 'gold', 22), T(60, 150, 'circle or line', 6, 'rose', 22), T(60, 185, '$\\to$ circle or line', 6, 'rose', 22)],
          () => { }),
        fx('Half a plane in a disc',
          "Here's one worth knowing: z minus i, over z plus i. It compares how far you are from i, and from minus i. On the real line those are equal, so the answer has length one. Above the line, you're nearer to i, so it's less than one. So the whole upper half plane, all of it, fits in a disc. And not one angle gets hurt.",
          [T(715, 190, '$w = \\dfrac{z-i}{z+i}$', 0, 'gold', 26), T(715, 290, 'line: $|w| = 1$', 2, 'blue', 20), T(715, 335, 'above: $|w| < 1$', 3, 'blue', 20), T(715, 380, '$i \\to 0$, $\\;\\infty \\to 1$', 4.3, 'rose', 20)],
          (g, q) => {
            const { K, C, at, on, say } = q, u = 128, X = 365, Y = 345, e = ease((at(4) - .1) / 4.2), M = z => [X + u * z[0], Y - u * z[1]], co = Math.cos(-PI / 2 * e), si = Math.sin(-PI / 2 * e), P = ([x, y]) => { const a = x, b = y - e, c = 1 + e * y, d = -e * x, m = c * c + d * d, p = (a * c + b * d) / m, r = (b * c - a * d) / m; return M([p * co - r * si, p * si + r * co]); };   // e^(−iπe/2)(z − ie)/(1 − iez): a Möbius map all the way, and (z − i)/(z + i) at e = 1
            g.save(); g.beginPath(); g.rect(40, 112, 650, 412); g.clip(); g.fillStyle = 'rgba(10,25,20,.5)'; g.fillRect(40, 112, 650, 412); K.line(g, X, 112, X, 524, C.axis, 1.2); K.line(g, 40, Y, 690, Y, C.axis, 1.2); fade(g, on(0, 1.4), () => { const N = 64, c = s => Math.tan(s * 1.5607); const far = [8, 9.5, 11.5, 14.5, 19, 28, 55], V = Array.from({ length: 20 }, (_, i) => i * .4).concat(far); V.concat(V.slice(1).map(v => -v)).forEach(v => K.poly(g, Array.from({ length: N + 1 }, (_, i) => P([v, c(i / N)])), 1, 'rgba(232,189,98,.7)', 1.7)); V.slice().reverse().forEach(v => K.poly(g, Array.from({ length: 2 * N + 1 }, (_, i) => P([c(i / N - 1), v])), 1, v ? 'rgba(140,200,255,.7)' : C.blue, v ? 1.7 : 5)); });
            if (at(1) > 0) { const a = [0, 1], b = [0, -1], w = at(2) < 0 ? [1.1 + .5 * Math.sin(1.3 * at(1)), .7] : at(3) < 0 ? [1.1 + .9 * Math.sin(.9 * at(2)), mix(.7, 0, ease(at(2) / .7))] : [1.5, mix(0, 1.2, ease(at(3) / 2))], A = M(a), B = M(b), Z = M(w), o = on(1) * (1 - cl(at(4) / .8)); fade(g, o, () => { K.line(g, ...Z, ...A, C.lime, 4.4); K.line(g, ...Z, ...B, C.rose, 4.4); K.dot(g, ...Z, 9, C.ink); K.dot(g, ...B, 8, C.rose); say('−i', B[0] - 28, B[1], C.rose, 25); say(Math.hypot(w[0], w[1] - 1).toFixed(2), (A[0] + Z[0]) / 2 + 32, (A[1] + Z[1]) / 2 - 14, C.lime, 23); say(Math.hypot(w[0], w[1] + 1).toFixed(2), (B[0] + Z[0]) / 2 + 34, (B[1] + Z[1]) / 2 + 16, C.rose, 23); }); const I = P(a); K.dot(g, ...I, 9, C.gold2); fade(g, 1 - e, () => say('i', I[0] - 20, I[1] - 6, C.gold2, 27)); }
            g.restore();
          }),
        { k: 'q', q: 'Where does $\\dfrac1z$ take the line $\\text{Re}\\,z = \\tfrac12$?', qn: 'Where does one over z take the vertical line through one half?',
          o: ['to the line $\\text{Re}\\,w = 2$', 'to the circle with centre $1$, radius $1$', 'to the circle with centre $2$, radius $2$', 'to the circle with centre $0$, radius $2$'], c: 1, a: 'The circle with centre $1$ and radius $1$',
          w: ['$\\tfrac12 \\to 2$, and $\\infty \\to 0$, so it runs through $0$ and $2$', 'The line has a mirror image in the real axis, and so does its picture: $0$ and $2$ are opposite ends', 'Check: $\\dfrac1{(1+i)/2} = 1-i$, which is $1$ away from $1$'],
          an: "The circle with centre one and radius one. One half goes to two. And the line also goes through infinity, which goes to nought. The picture's the same above and below the real line, so nought and two are opposite ends. If you said a line, you forgot about infinity." },
        { k: 'xq', ctx: '$I = \\displaystyle\\int_{-\\infty}^{\\infty}\\frac{dx}{(x^2+1)(x^2+9)}$, found with a half circle of radius $R$ above the real line.', ctxn: 'I is the integral of one over x squared plus one, times x squared plus nine, along the whole line. Use a half circle above it.',
          parts: [
            { q: 'Explain why the half circle gives nothing as $R\\to\\infty$.', qn: 'Explain why the half circle gives nothing.', m: 2,
              a: ['M1 There the function is about $\\dfrac1{R^4}$, and the path is $\\pi R$ long', 'A1 At most about $\\dfrac{\\pi R}{R^4} = \\dfrac{\\pi}{R^3} \\to 0$'], w: 'You need the size and the length. "It is small" is not enough.',
              an: 'Size times length. The function is about one over R to the fourth, and the path is pi R. That is pi over R cubed, and it goes to nought.' },
            { q: 'Find the residues at the poles above the line.', qn: 'Find the residues at the poles above the line.', m: 3,
              a: ['B1 Poles at $i$ and $3i$', 'M1 At $i$: $\\;\\dfrac1{2i\\,(i^2+9)} = \\dfrac1{16i}$', 'A1 At $3i$: $\\;\\dfrac1{(9i^2+1)\\cdot6i} = -\\dfrac1{48i}$'],
              an: "The poles are i and three i. At i, you get one over two i times eight, so one over sixteen i. At three i, the other bracket is minus eight. So it's minus one over forty eight i. Watch that sign." },
            { q: 'Find $I$.', qn: 'Find I.', m: 2, a: ['M1 Sum: $\\dfrac3{48i}-\\dfrac1{48i} = \\dfrac1{24i}$', 'A1 $I = 2\\pi i\\cdot\\dfrac1{24i} = \\dfrac{\\pi}{12}$'],
              an: "Add them: one over twenty four i. Times two pi i, and it's pi over twelve. It's real and positive, as it has to be." } ] },
        { k: 'sum', h: 'Take this with you', p: ['$\\oint z^n\\,dz = 0$, except $\\oint\\dfrac{dz}z = 2\\pi i$', 'Nothing bad inside: the loop gives $0$', 'The edge decides every value inside', '$\\oint f\\,dz = 2\\pi i\\times$ the residues inside', 'Real integrals: close the path, and say why the arc goes to $0$', 'A line is a circle through $\\infty$'], at: [0, 1, 2, 3, 4, 5],
          n: "Round a loop, only one over z leaves anything. Nothing bad inside, and you get nought. The edge decides everything inside it. Add up the residues, and multiply by two pi i. For a real integral, close the path, and check the way home. And a line is a circle through infinity. So that's how pi and e got into an area under a wave." },
      ] },
    ] });
})();
