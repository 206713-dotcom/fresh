// Calculus 2, topic 5: Sequences and series. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: terms gold, where they settle green, what grows for ever or goes wrong rose, areas and the other side blue, tests and ratios violet.
(function () {
  const BLUE = 'rgba(140,200,255,.30)', ROSE = 'rgba(246,165,138,.34)', GOLD = 'rgba(232,189,98,.32)', GREEN = 'rgba(150,215,150,.26)', NONE = 'rgba(0,0,0,0)';
  const r1 = v => Math.round(v * 10) / 10, r4 = v => Math.round(v * 1e4) / 1e4;
  const T = (x, y, s, o) => Object.assign({ t: 'text', x: r1(x), y: r1(y), s, px: 19 }, o);
  const list = (n, f) => Array.from({ length: n }, (_, i) => f(i));
  const box = (x, y, w, h, xr, yr) => {
    const X = v => x + (v - xr[0]) / (xr[1] - xr[0]) * w, Y = v => y + h - (v - yr[0]) / (yr[1] - yr[0]) * h;
    return { X, Y, sx: w / (xr[1] - xr[0]), sy: h / (yr[1] - yr[0]),
      g: (fns, o) => Object.assign({ t: 'graph', x, y, w, h, xr, yr, fns }, o),
      ex: e => `${r1(X(0))}+${r4(w / (xr[1] - xr[0]))}*(${e})`, ey: e => `${r1(Y(0))}-${r4(h / (yr[1] - yr[0]))}*(${e})`,
      xt: (L, o) => L.map(([v, s]) => T(X(v), Y(Math.max(0, yr[0])) + 22, s, Object.assign({ al: 'c', px: 18, col: 'dim' }, o))),
      yt: (L, o) => L.map(([v, s]) => T(X(Math.max(0, xr[0])) - 10, Y(v), s, Object.assign({ al: 'r', px: 18, col: 'dim' }, o))),
      dot: (a, b, o) => ({ t: 'circle', x: r1(X(a)), y: r1(Y(b)), r: 5, col: 'gold', fill: 'gold', dur: .3, ...o }),
      bar: (a, b, v, o) => ({ t: 'rect', x: r1(X(a)), y: r1(Y(v)), w: r1(X(b) - X(a)), h: r1(Y(0) - Y(v)), lw: 1.4, ...o }) };
  };
  const go = (d, a = 0) => `((abs((t-${r4(a)})/${d})-abs((t-${r4(a)})/${d}-1)+1)/2)`;   // 0 until a, then 0 to 1 over d seconds, then stays at 1
  const ln = (x1, y1, x2, y2, o) => ({ t: 'line', x1: r1(x1), y1: r1(y1), x2: r1(x2), y2: r1(y2), w: 2, ...o });
  const H = n => { let s = 0; for (let k = 1; k <= n; k++) s += 1 / k; return s; };

  // 1. books of length 2: the k-th from the top reaches 1/k past the one below
  const INK = ['rose', 'gold', 'blue', 'green', 'violet', 'lime'], SHADE = [ROSE, GOLD, BLUE, GREEN, 'rgba(190,170,240,.30)', 'rgba(200,225,120,.28)'];
  const book = (k, n, u, h, top, edge, o) => { const d = (H(n) - H(k - 1)) * u; return { t: 'art', x: o.slide != null ? `${r1(edge - 2 * u)}+${r1(d)}*${go(1.4, o.slide)}` : r1(edge - 2 * u + d), y: r1(top - h * (n - k + 1)), dur: .4, ...o, slide: undefined, paths: [{ d: `M0 1H${r1(2 * u)}V${r1(h - 1)}H0Z`, fill: SHADE[k % 6], col: INK[k % 6], w: o.w || 2.4 }] }; };
  // 2. hopping round 2, and the machine "times 3, then root"
  const A = box(110, 140, 740, 330, [0, 22], [.5, 3]), an = n => 2 + (n % 2 ? -1 : 1) * 1.35 / n, eps = `(0.6-0.5*${go(13, 1)})`, Nn = `(floor(1.35/${eps})+1)`;
  const M = box(120, 134, 360, 340, [0, 3.7], [0, 3.7]), mac = (() => { const v = [1]; for (let i = 0; i < 9; i++) v.push(Math.sqrt(3 * v[i])); return v; })();
  const web = mac.slice(0, 7).flatMap((v, i) => [[r1(M.X(v)), r1(M.Y(i ? v : 0))], [r1(M.X(v)), r1(M.Y(mac[i + 1]))]]).concat([[r1(M.X(mac[7])), r1(M.Y(mac[7]))]]);
  // 3. halving a square, the ball (5 m, g = 10, each bounce up to 0.64 of the last: 1 s, then 1.6, 1.28, ... and all over at 9 s), and the gaps between 1/n
  const half = (() => { const L = []; let x = 90, y = 140, w = 330, h = 330; for (let i = 0; i < 9; i++) { if (i % 2) { L.push([x, y, w, h / 2]); y += h / 2; h /= 2; } else { L.push([x, y, w / 2, h]); x += w / 2; w /= 2; } } return L; })();
  const P = box(560, 140, 330, 330, [0, 8.6], [0, 1.08]);
  const left = v => `((abs(9-${v})+9-${v})/2+0.002)`, bn = v => `floor(ln(8/${left(v)})/0.2231436)`, hop = v => `((8*exp(-0.2231436*${bn(v)})-${left(v)})/(1.6*exp(-0.2231436*${bn(v)})))`, ball = v => `12.8*exp(-0.4462871*${bn(v)})*${hop(v)}*(1-${hop(v)})`;
  const C1 = box(620, 150, 280, 270, [0, 10.4], [0, 5.6]), lap = '(t-13*floor(t/13))';
  const gap = n => 90 + 780 / n;
  // 4. bars of height 1/n, in blocks that double
  const O = box(90, 150, 790, 300, [0, 16.5], [0, 1.06]), blocks = [[3, 4], [5, 8], [9, 16]];
  // 5. bars against a curve
  const S = box(90, 150, 780, 318, [0, 8.4], [0, 1.12]);
  const slab = n => ({ t: 'art', x: `${r1(S.X(n))}-${r1(S.sx)}*${go(1.6, 3.4 + .12 * n)}`, y: r1(S.Y(1 / n / n)), at: 6, dur: .5, paths: [{ d: `M0 0H${r1(S.sx)}V${r1(S.Y(0) - S.Y(1 / n / n))}H0Z`, fill: GOLD, col: 'gold', w: 2 }] });
  const C2 = box(620, 140, 280, 150, [2.6, 7.3], [0, .0155]), q2 = v => 620 + (v - 1.073) / .017 * 280;
  // 6. two staircases, a series with a ratio, and the twins
  const D = box(90, 150, 480, 320, [0, 12.4], [0, 1.95]), stairs = (f, N, B) => { let s = 0; const L = [[r1(B.X(0)), r1(B.Y(0))]]; for (let n = 1; n <= N; n++) { const o = s; s += f(n); L.push([r1(B.X(n - 1)), r1(B.Y(s))], [r1(B.X(n)), r1(B.Y(s))]); } return L; };
  const R = box(90, 150, 560, 318, [.3, 12.7], [0, 1.28]), rn = n => n * n / 2 ** n;
  const C3 = box(620, 150, 280, 290, [0, 8.6], [0, 11]), tw = (c, n) => list(n, i => (i + 1) * c / n).reduce((a, b) => a * b, 1);
  // 7. the walk to ln 2, and two reorderings of it
  const wx = s => 70 + 800 * s, walk = (() => { const v = [0]; for (let n = 1; n <= 12; n++) v.push(v[n - 1] + (n % 2 ? 1 : -1) / n); return v; })();
  const Q = box(110, 135, 600, 350, [0, 60], [-.62, 1.72]);
  const order = (target, N) => { let s = 0, p = 1, q = 2; const L = [[r1(Q.X(0)), r1(Q.Y(0))]]; for (let n = 1; n <= N; n++) { if (s <= target) { s += 1 / p; p += 2; } else { s -= 1 / q; q += 2; } L.push([r1(Q.X(n)), r1(Q.Y(s))]); } return L; };
  const plain = (() => { let s = 0; return [[r1(Q.X(0)), r1(Q.Y(0))]].concat(list(60, i => { s += (i % 2 ? -1 : 1) / (i + 1); return [r1(Q.X(i + 1)), r1(Q.Y(s))]; })); })();

  BVL.add('calc2-t5', {
    title: 'Sequences and series',
    intro: 'Four books can put the top one entirely past the edge of a table. How far could you get with more? Limits of sequences, sums that never end, the harmonic series, and the tests that tell you which infinite sums settle: integral, comparison, ratio, root and alternating.',
    chapters: [
      { t: 'Past the edge', sub: 'A stack of books with no glue', s: [
        { k: 'draw', h: 'How far can a stack of books lean?',
          n: "Four books, and a table. Slide each one out a little, and the top book ends up with nothing under it but air. No glue. It just balances. Use thirty one, and the top one is two whole books out. But look at the bottom of that stack. Each new book adds less than the one before. So surely it runs out of reach somewhere. Does it?",
          items: [{ t: 'rect', x: 50, y: 420, w: 350, h: 16, col: 'ink', fill: 'rgba(228,238,178,.18)', at: 0 }, ln(90, 436, 90, 502, { col: 'ink', w: 6, at: 0 }), ln(340, 436, 340, 502, { col: 'ink', w: 6, at: 0 }), ln(400, 136, 400, 502, { col: 'dim', dash: [6, 8], at: 0 }),
            ...list(4, i => book(4 - i, 4, 120, 40, 420, 400, { at: 0, until: 4, slide: 1.8 + .9 * (3 - i) })), T(672, 285, '$4$ books: the top', { px: 21, col: 'gold', at: 1.6, until: 4 }), T(672, 315, 'is past the edge', { px: 21, col: 'gold', at: 1.6, until: 4 }),
            ...list(31, i => book(31 - i, 31, 60, 8.8, 420, 400, { at: 4.1 + i * .025, w: 1.4, dur: .2 })), { t: 'brace', x1: 400, y1: 134, x2: 400 + 60 * H(31), y2: 134, at: 4.9 }, T(665, 165, '$31$ books: two whole', { px: 21, col: 'gold', at: 4.9 }), T(665, 195, 'book lengths out', { px: 21, col: 'gold', at: 4.9 }), { t: 'arrow', x1: 575, y1: 404, x2: 462, y2: 404, col: 'rose', w: 3, at: 5.3 }, T(590, 404, 'hardly any help down here', { px: 20, col: 'rose', at: 5.3 })] },
        { k: 'pts', h: 'By the end of this lesson you can', p: ['Say exactly what a limit and an infinite sum mean', 'Add up geometric and telescoping series', 'Look at any series and pick the test that settles it', 'Put a bound on the error when you stop early'],
          n: "That's an infinite sum, and by the end you'll be able to settle it. And most others you'll meet." },
      ] },

      { t: 'Where is a list heading?', sub: 'Limits of sequences', s: [
        { k: 'draw', h: 'A limit is a game you always win',
          n: "First, a list of numbers. This one hops round two, and the hops shrink. Does it get there? Never exactly. So we play a game. You pick a tolerance: a band round two, as thin as you like. I name a place in the list, and from there on every term stays inside. Squeeze the band, and I just move further out. If I can always answer you, the limit is two.",
          items: [A.g([], { at: 0 }), ln(A.X(0), A.Y(2), A.X(22), A.Y(2), { col: 'green', w: 2.2, at: 1 }), ...A.yt([[2, '$2$']], { at: 1, col: 'green' }), ...list(21, i => A.dot(i + 1, an(i + 1), { at: 1 + i * .07 })), T(A.X(21), A.Y(.5) + 22, '$n$', { al: 'c', col: 'dim', at: 1 }),
            ...[1, -1].map(s => ({ t: 'line', x1: r1(A.X(0)), x2: r1(A.X(22)), y1: A.ey(`2+${s}*${eps}`), y2: A.ey(`2+${s}*${eps}`), col: 'blue', w: 3, dash: [9, 7], at: 5 })), { t: 'line', x1: A.ex(Nn), x2: A.ex(Nn), y1: r1(A.Y(.5)), y2: r1(A.Y(2.75)), col: 'violet', w: 3, at: 6 },
            T(205, 150, 'your tolerance: $2\\pm\\varepsilon$', { px: 21, col: 'blue', at: 5 }), T(590, 150, 'my answer: $N$', { px: 21, col: 'violet', at: 6 }), T(480, 506, '$|a_n-2|<\\varepsilon$ for every $n\\ge N$', { al: 'c', px: 22, col: 'gold2', at: 8 })] },
        { k: 'pts', h: 'How to find most limits', p: ['Divide by the biggest power: $\\dfrac{3n^2-n}{5n^2+2}\\to\\dfrac35$', 'Know who wins: $\\ln n\\ll n^p\\ll b^n\\ll n!\\ll n^n$', 'Squeeze: $-\\dfrac1n\\le\\dfrac{\\cos n}n\\le\\dfrac1n$, so it goes to $0$', 'Treat $n$ as $x$, and use L’Hôpital'],
          n: "You rarely play it by hand. Divide by the biggest power. Know who wins: powers beat logs, exponentials beat powers, factorials beat both. Trap a wobbly term between two that agree. Or swap n for x, and use calculus." },
        { k: 'draw', h: 'Times three, then square root',
          n: "But what if you can't guess the limit? Take a calculator. Start at one. Times three, square root. And again. Up to the curve, across to the line, and up. Notice two things. Below three, every step goes up. And it can't pass three, because three times anything smaller is under nine. It climbs, and there's a roof. So it must settle. That's the monotone convergence theorem. And where it settles, L is root three L. So it's three.",
          items: [M.g([{ f: 'sqrt(3*x)', col: 'violet' }, { f: 'x', col: 'dim', w: 2 }], { at: 2 }), { t: 'path', pts: web, col: 'gold', w: 3.4, at: 5, dur: 8 }, ...M.xt([[1, '$1$'], [3, '$3$']], { at: 2 }), T(M.X(2.6), M.Y(3.25), '$y = \\sqrt{3x}$', { al: 'r', px: 20, col: 'violet', at: 4 }), T(M.X(3.3) + 6, M.Y(2.9), '$y = x$', { px: 18, col: 'dim', at: 4 }),
            T(560, 150, '$a_1 = 1,\\quad a_{n+1} = \\sqrt{3a_n}$', { px: 22, col: 'gold2', at: 2 }), ...list(6, i => T(560 + (i % 3) * 118, 200 + Math.floor(i / 3) * 36, `$${mac[i].toFixed(i ? 3 : 0)}$`, { px: 21, col: 'gold', at: 2 + [0, 1, 2, 3, 3.3, 3.6][i] })), T(560, 292, 'goes up every time', { px: 21, col: 'blue', at: 7 }), T(560, 326, 'never passes $3$', { px: 21, col: 'blue', at: 8 }), T(560, 372, 'up $+$ a roof: it converges', { px: 21, col: 'green', at: 10 }), T(560, 430, '$L = \\sqrt{3L}\\ \\Rightarrow\\ L = 3$', { px: 23, col: 'green', at: 12 })] },
        { k: 'q', q: '$a_1 = 2$ and $a_{n+1} = a_n^2$. Solving $L = L^2$ gives $L = 0$ or $L = 1$. What is the limit?', qn: 'Start at two, and keep squaring. Solving L equals L squared gives nought, or one. What is the limit?',
          o: ['$0$', '$1$', 'There is no limit', 'It depends on the start, so either'], c: 2, a: 'There is no limit',
          w: ['$2,\\ 4,\\ 16,\\ 256,\\dots\\to\\infty$', '$L = g(L)$ says where a limit could be, if there is one', 'First show it converges: monotone and bounded. Then solve for $L$'],
          an: "There isn't one. Two, four, sixteen, two hundred and fifty six. It's off. That equation only says where a limit could be, if there is one. So prove it settles first, and solve second." },
      ] },

      { t: 'Adding for ever', sub: 'What an infinite sum means', s: [
        { k: 'draw', h: 'Half, then half of what’s left',
          n: "Now add. A half, a quarter, an eighth. Nobody can press plus for ever. So stop after n terms, and write down the total. Do that for every n. The totals, called partial sums, make a list. And you know about lists. If that list has a limit, we call it the sum. Here it's one. Keep the two lists apart: the terms go to nought, the totals go to one.",
          items: [{ t: 'rect', x: 90, y: 140, w: 330, h: 330, col: 'ink', lw: 3, at: 0 }, ...half.map(([x, y, w, h], i) => ({ t: 'rect', x: r1(x), y: r1(y), w: r1(w), h: r1(h), col: 'gold', fill: GOLD, lw: 2, dur: .4, at: i < 3 ? 1 + .3 * i : 3 + .15 * i })), T(172, 305, '$\\frac12$', { al: 'c', px: 30, at: 1 }), T(337, 222, '$\\frac14$', { al: 'c', px: 26, at: 1.3 }), T(296, 387, '$\\frac18$', { al: 'c', px: 24, at: 1.6 }),
            P.g([], { at: 4 }), ln(P.X(0), P.Y(1), P.X(8.6), P.Y(1), { col: 'green', dash: [8, 7], at: 7 }), T(P.X(0) - 10, P.Y(1), '$1$', { al: 'r', col: 'green', at: 7 }), ...list(8, i => P.dot(i + 1, 1 - .5 ** (i + 1), { at: 5 + .15 * i })), ...list(8, i => P.dot(i + 1, .5 ** (i + 1), { col: 'dim', fill: 'dim', at: 9 })), T(P.X(3.1), P.Y(.74), 'totals $S_n$', { px: 20, col: 'gold', at: 5.5 }), T(P.X(2.6), P.Y(.27), 'terms $a_n$', { px: 20, col: 'dim', at: 9 }), T(P.X(8), P.Y(0) + 22, '$n$', { al: 'c', col: 'dim', at: 4 })] },
        { k: 'eq', h: 'The geometric series',
          lines: ['S_n = a+ar+ar^2+\\dots+ar^{n-1}', 'rS_n = \\phantom{a+{}}ar+ar^2+\\dots+ar^{n-1}+ar^n', 'S_n-rS_n = a-ar^n', '\\sum_{n=0}^{\\infty}ar^n = \\frac a{1-r}\\qquad\\text{only if }|r|<1'], box: 3,
          note: 'So $0.999\\ldots = \\dfrac{0.9}{1-0.1} = 1$, exactly.',
          n: "When each term is r times the last, there's a trick. Multiply the total by r, and everything shifts along. Subtract, and the middle goes. If r is between minus one and one, r to the n dies away. So the sum is the first term, over one minus r." },
        { k: 'q', q: '$\\displaystyle\\sum_{n=1}^{\\infty}3\\left(\\frac25\\right)^n = {?}$', qn: 'Add up three times two fifths to the n, starting from n equals one. What do you get?',
          o: ['$5$', '$2$', '$\\frac65$', '$\\frac{10}3$'], c: 1, a: '$2$',
          w: ['First term, at $n = 1$: $\\ 3\\times\\frac25 = \\frac65$. Ratio: $\\frac25$', 'Sum $= \\dfrac{6/5}{1-2/5} = \\dfrac{6/5}{3/5} = 2$', 'A starts from $n = 0$; C stops after one term; D takes $2$ as the first term'],
          an: "Two. Start at n equals one, so the first term is six fifths. Divide by three fifths. If you said five, you started from n equals nought. Write the first term down." },
        { k: 'calc', h: 'The ball that bounces for ever', q: 'A ball falls $5$ m. Every bounce reaches $0.64$ of the height before. In this model it bounces infinitely often. For how long? Take $g = 10$.',
          qn: 'A ball falls five metres. Each bounce reaches nought point six four of the height before. So this one bounces infinitely many times. For how long?',
          fig: [C1.g([{ f: ball('x'), b: 9.4, col: 'gold' }]), { t: 'mover', x: C1.ex(lap), y: C1.ey(ball(lap)), r: 9, trail: 0 }, ...C1.xt([[1, '$1$'], [9, '$9$']]), ...C1.yt([[5, '$5$']]), T(C1.X(5), C1.Y(0) + 24, 'seconds', { al: 'c', px: 17, col: 'dim' }), T(C1.X(0) + 12, 140, 'metres', { px: 17, col: 'dim' })],
          steps: [
            { s: 'First fall: $5 = \\frac12\\cdot10\\,t^2$, so $t = 1$ s', why: 'from rest', n: 'The first fall takes one second.' },
            { s: 'Heights $\\times0.64$, so times $\\times0.8$', why: '$t = \\sqrt{2h/g}$: time goes as the root of the height', n: 'Time goes as the root of the height. So each fall takes nought point eight of the one before.' },
            { s: '$T = 1+2\\,(0.8+0.8^2+0.8^3+\\cdots)$', why: 'each bounce goes up, then down', n: 'After that, every bounce goes up and comes down, so count each time twice.' },
            { s: '$T = 1+2\\cdot\\dfrac{0.8}{1-0.8} = 1+8 = 9$ s', why: 'first term $0.8$, ratio $0.8$', n: 'Nine seconds. Infinitely many bounces, and at nine seconds it lies still.' } ] },
        { k: 'draw', h: 'Sums that fold up',
          n: "One more kind you can add exactly. This fraction splits into one over n, minus one over n plus one. Now mark one, a half, a third, a quarter. Each term is the gap between two neighbours. And all the gaps fill the line from nought to one. So the sum is one. On paper, the middles cancel, and only the ends are left. It's called telescoping.",
          items: [T(480, 148, '$\\dfrac1{n(n+1)} = \\dfrac1n-\\dfrac1{n+1}$', { al: 'c', px: 24, col: 'gold2', at: 1 }), ln(90, 290, 870, 290, { col: 'ink', w: 3, at: 2 }), ...list(14, i => ln(gap(i + 1), 276, gap(i + 1), 304, { col: 'ink', w: i < 5 ? 2.6 : 1.4, at: 2 + .06 * i })), ...[[1, '$1$'], [2, '$\\frac12$'], [3, '$\\frac13$'], [4, '$\\frac14$'], [5, '$\\frac15$']].map(([n, s], i) => T(gap(n), 332, s, { al: 'c', px: 22, at: 2 + .15 * i })), T(90, 332, '$0$', { al: 'c', px: 20, at: 2 }),
            ...list(13, i => ({ t: 'rect', x: r1(gap(i + 2) + 1), y: 250, w: r1(gap(i + 1) - gap(i + 2) - 2), h: 24, col: i % 2 ? 'blue' : 'gold', fill: i % 2 ? BLUE : GOLD, lw: 1.5, dur: .3, at: 3 + .13 * i })), ...[['$\\frac1{1\\cdot2}$', 1], ['$\\frac1{2\\cdot3}$', 2], ['$\\frac1{3\\cdot4}$', 3]].map(([s, n]) => T((gap(n) + gap(n + 1)) / 2, 222, s, { al: 'c', px: 22, col: n % 2 ? 'gold' : 'blue', at: 3 + .15 * n })),
            ...[[120, '$1$', 'green'], [178, '$-\\frac12$'], [262, '$+\\frac12$'], [326, '$-\\frac13$'], [410, '$+\\frac13$'], [474, '$-\\frac14$'], [560, '$+\\;\\cdots$'], [645, '$+\\frac1N$'], [745, '$-\\frac1{N+1}$', 'green']].map(([x, s, c], i) => T(x, 412, s, { al: 'c', px: 24, col: c || 'ink', at: 6 + .07 * i })), ...[178, 262, 326, 410, 474, 645].map((x, i) => ({ t: 'strike', x1: x - 16, y1: 434, x2: x + 18, y2: 390, at: 6.7 + .1 * Math.floor(i / 2) })), T(480, 485, '$S_N = 1-\\dfrac1{N+1}\\ \\to\\ 1$', { al: 'c', px: 24, col: 'green', at: 7.2 })] },
      ] },

      { t: 'Shrinking is not enough', sub: 'The harmonic series', s: [
        { k: 'draw', h: 'Why the $n$th book gives you $1/n$',
          n: "Back to the books. Each is two long. Say the ones above already balance, right at the end of this one. Then their weight presses on its end. Its own weight sits at its middle, one back. Now find where the lot balances. Call it d from the end. On one side, n minus one books, times d. On the other, one book, times one minus d. So d is one over n. So they stick out by a half, a third, a quarter.",
          items: [{ t: 'rect', x: 130, y: 345, w: 360, h: 46, col: 'gold', fill: GOLD, lw: 3, at: 1 }, { t: 'brace', x1: 130, y1: 478, x2: 490, y2: 478, at: 1, until: 7 }, T(310, 504, '$2$', { al: 'c', px: 21, at: 1, until: 7 }), ...list(3, i => ({ t: 'rect', x: [460, 280, 190][i], y: 192 + 51 * i, w: 360, h: 48, col: 'dim', fill: 'rgba(159,179,164,.10)', lw: 1.6, at: 2, until: 5 })),
            { t: 'arrow', x1: 490, y1: 225, x2: 490, y2: 340, col: 'rose', w: 5, at: 3 }, T(490, 205, '$n-1$ books', { al: 'c', px: 21, col: 'rose', at: 5 }), { t: 'arrow', x1: 310, y1: 280, x2: 310, y2: 340, col: 'blue', w: 4, at: 4 }, T(310, 260, '$1$ book', { al: 'c', px: 21, col: 'blue', at: 5 }),
            { t: 'path', pts: [[445, 393], [423, 430], [467, 430]], close: true, col: 'green', fill: GREEN, at: 5.5 }, { t: 'brace', x1: 445, y1: 452, x2: 490, y2: 452, at: 6 }, T(467, 478, '$d$', { al: 'c', px: 22, at: 6 }), { t: 'brace', x1: 310, y1: 452, x2: 443, y2: 452, at: 8 }, T(376, 478, '$1-d$', { al: 'c', px: 22, at: 8 }),
            T(600, 250, '$(n-1)\\,d = 1\\cdot(1-d)$', { px: 24, at: 8 }), T(600, 310, '$d = \\dfrac1n$', { px: 26, col: 'gold2', at: 9 }), T(600, 385, 'total reach past the table:', { px: 20, col: 'dim', at: 10 }), T(600, 428, '$1+\\frac12+\\frac13+\\cdots+\\frac1n$', { px: 25, col: 'gold', at: 10.4 })] },
        { k: 'draw', h: 'The harmonic series',
          n: "So how far does it reach? One, plus a half, plus a third, for ever. Around thirteen fifty, Nicole Oresme settled it, with no calculus. Take a third and a quarter. Cut the third down to a quarter: that's a half. Take the next four. Cut each to an eighth: a half again. The next eight, cut to sixteenths: a half. There's always another block. So the total passes any number you name.",
          items: [O.g([], { at: 1 }), ...list(16, i => O.bar(i + .06, i + .94, 1 / (i + 1), { col: i < 2 ? 'gold' : 'rose', fill: i < 2 ? GOLD : ROSE, dur: .3, at: 1 + i * .05 })), ...[[0, '$1$'], [1, '$\\frac12$'], [2, '$\\frac13$'], [3, '$\\frac14$'], [7, '$\\frac18$'], [15, '$\\frac1{16}$']].map(([i, s]) => T(O.X(i + .5), O.Y(0) + 28, s, { al: 'c', px: 20, at: 1.3 })),
            ...blocks.flatMap(([a, b], k) => [...list(b - a + 1, i => O.bar(a - 1 + i + .06, a + i - .06, 1 / b, { col: 'gold', fill: GOLD, lw: 2.4, dur: .3, at: [4, 6, 7][k] + .06 * i })), { t: 'brace', x1: r1(O.X(a - 1) + 4), y1: r1(O.Y(1 / a) - 16), x2: r1(O.X(b) - 4), y2: r1(O.Y(1 / a) - 16), at: [4, 6, 7][k] + .6 }, T((O.X(a - 1) + O.X(b)) / 2, O.Y(1 / a) - 44, '$\\ge\\frac12$', { al: 'c', px: 23, col: 'gold2', at: [4, 6, 7][k] + .6 })]),
            T(560, 165, '$1+\\frac12+\\frac12+\\frac12+\\frac12+\\cdots\\ =\\ \\infty$', { al: 'c', px: 25, col: 'rose', at: 8.3 })] },
        { k: 'tip', warn: true, h: 'The most popular wrong answer', wrong: 'The terms go to $0$, so the series converges', p: 'If the terms do not go to $0$, the series diverges. That is the divergence test. If they do go to $0$, it says nothing: $\\sum\\frac1n$ diverges, $\\sum\\frac1{n^2}$ converges.',
          n: "So never say this. If the terms don't go to nought, the sum can't settle. That's the divergence test, and it only works that way round. If they do, you know nothing yet. And don't trust a calculator: after a million terms, the harmonic series has just passed fourteen.", strikeAt: 1 },
        { k: 'q', q: 'Which of these does the divergence test settle?', qn: 'Which of these can you settle with the divergence test alone?',
          o: ['$\\sum\\cos\\frac1n$', '$\\sum\\frac1{\\sqrt n}$', '$\\sum\\ln\\left(1+\\frac1n\\right)$', '$\\sum\\frac1{n^2}$'], c: 0, a: '$\\sum\\cos\\frac1n$: its terms go to $1$',
          w: ['$\\cos\\frac1n\\to\\cos0 = 1\\neq0$, so it diverges', 'In the other three the terms go to $0$: the test is silent', 'B and C do diverge, but you need another reason. C telescopes to $\\ln(N+1)$'],
          an: "The cosine. Its terms head for one, so every step adds nearly one. The others all go to nought, and there the test keeps quiet. Two of them do diverge, but for other reasons." },
      ] },

      { t: 'A sum against an area', sub: 'The integral test', s: [
        { k: 'draw', h: 'Bars and a curve',
          n: "Calculus can do the same job. Draw each term as a bar, one wide. Run one over x through their corners. Every bar sticks up above it, so the bars hold more than the area. And that area is a log, which grows for ever. So the bars do too. Now try one over n squared. Slide every bar one place left. They all tuck in under the curve, except the first. The area from one on is just one. So the total can't pass two. It climbs, and there's a roof.",
          items: [S.g([], { at: 0 }), ...S.xt([[1, '$1$'], [2, '$2$'], [3, '$3$'], [4, '$4$'], [5, '$5$'], [6, '$6$'], [7, '$7$']], { at: 1 }), ...list(7, i => S.bar(i + 1, i + 2, 1 / (i + 1), { col: 'rose', fill: ROSE, lw: 2, dur: .4, at: 1 + .1 * i, until: 6 })), S.g([{ f: '1/x', a: 1, b: 8, col: 'blue', w: 4, fill: BLUE }], { at: 2, until: 6, acol: NONE }), T(S.X(3), S.Y(.72), '$y = \\dfrac1x$', { px: 23, col: 'blue', at: 2, until: 6 }), T(S.X(4.6), S.Y(.72), 'bars $>\\displaystyle\\int_1^{n+1}\\frac{dx}x\\ \\to\\ \\infty$', { px: 22, col: 'rose', at: 4, until: 6, al: 'l' }),
            ...list(7, i => slab(i + 1)), S.g([{ f: '1/x^2', a: .95, b: 8.3, col: 'blue', w: 4 }], { at: 6.3, acol: NONE }), T(S.X(2), S.Y(.62), '$y = \\dfrac1{x^2}$', { px: 23, col: 'blue', at: 6.3 }), T(S.X(.5), S.Y(.5), '$1$', { al: 'c', px: 26, col: 'gold2', at: 8.3 }), T(S.X(3.5), S.Y(.84), '$\\displaystyle\\int_1^\\infty\\frac{dx}{x^2} = 1$', { px: 23, col: 'blue', at: 9 }), T(S.X(3.5), S.Y(.46), 'total $\\le1+1 = 2$', { px: 24, col: 'green', at: 10 })] },
        { k: 'eq', h: 'The integral test, and what’s left over',
          lines: ['\\sum f(n)\\ \\text{and}\\ \\int^{\\infty}f(x)\\,dx\\ \\text{settle together}', '\\sum_{n=1}^{\\infty}\\frac1{n^p}\\ \\text{converges}\\iff p>1', '\\int_{n+1}^{\\infty}f\\,dx\\ \\le\\ S-S_n\\ \\le\\ \\int_n^{\\infty}f\\,dx'], box: 1,
          note: 'Needs $f$ positive, continuous and decreasing (from some point on). $\\sum\\frac1{n^2} = \\frac{\\pi^2}6\\approx1.645$, not $1$.',
          n: "That's the integral test. For a positive, decreasing function, the sum and the area settle together, or neither does. They aren't equal, though. For powers, here's the fact to learn by heart: p must be more than one. And the same bars trap the part you leave off." },
        { k: 'calc', h: 'A trap, from three terms', q: 'Use only the first three terms of $\\displaystyle\\sum_{n=1}^{\\infty}\\frac1{n^4}$ to trap its value, then make the best guess you can.',
          qn: 'Add up one over n to the fourth, for ever. Using only three terms, trap the total, and make your best guess.',
          fig: [C2.g([{ f: '1/x^4', a: 2.95, b: 7.3, col: 'blue', w: 3.4 }]), ...list(4, i => C2.bar(i + 3, i + 4, 1 / (i + 4) ** 4, { col: 'gold', fill: GOLD })), ...C2.xt([[3, '$3$'], [4, '$4$'], [5, '$5$'], [6, '$6$']]), T(C2.X(4.6), C2.Y(.0095), 'terms $4,5,6,\\dots$', { px: 18, col: 'gold' }),
            { ...ln(620, 400, 900, 400, { col: 'ink', w: 2.6 }), step: 0 }, { t: 'circle', x: r1(q2(1.074846)), y: 400, r: 6, col: 'rose', fill: 'rose', step: 0 }, T(q2(1.074846) - 8, 370, '$1.0748$', { px: 18, col: 'rose', step: 0 }), { ...ln(q2(1.080054), 400, q2(1.087191), 400, { col: 'green', w: 9 }), step: 2 }, T(q2(1.080054), 430, '$1.0801$', { al: 'c', px: 18, col: 'green', step: 2 }), T(q2(1.087191), 430, '$1.0872$', { al: 'c', px: 18, col: 'green', step: 2 }), { t: 'circle', x: r1(q2(1.083623)), y: 400, r: 7, col: 'gold2', fill: 'gold2', step: 3 }, T(q2(1.083623), 370, '$1.0836$', { al: 'c', px: 18, col: 'gold2', step: 3 })],
          steps: [
            { s: '$S_3 = 1+\\frac1{16}+\\frac1{81} = 1.0748$', why: 'an underestimate: the rest is positive', n: 'Three terms give one point nought seven four eight. Too small, since everything you left off is positive.' },
            { s: '$\\displaystyle\\int_n^\\infty x^{-4}\\,dx = \\frac1{3n^3}$: $\\ \\frac1{81}$ from $3$, $\\ \\frac1{192}$ from $4$', why: 'upper bound from $n$, lower from $n+1$', n: 'The rest is at most the area from three, one over eighty one. And at least the area from four, one over a hundred and ninety two.' },
            { s: '$1.0801\\le S\\le1.0872$', why: 'add each bound to $S_3$', n: 'So the sum is trapped between those two.' },
            { s: 'Midpoint: $1.0836$', why: 'the true value is $1.0823$', n: 'Take the middle. From three terms, you are out by about one in the third decimal place. Not bad.' } ] },
      ] },

      { t: 'Judge it by its company', sub: 'Comparison and ratio', s: [
        { k: 'draw', h: 'Two staircases',
          n: "You know powers, and geometric series. Judge the rest against those. Each staircase is a running total. The top one is one over n squared, and it has a ceiling. Add three underneath, and every step is smaller. So that one is stuck below the same ceiling. But smaller than something infinite tells you nothing. And this one is a bit bigger than one over n squared. So divide the two. If that tends to any positive number, they share a fate.",
          items: [D.g([], { at: 2 }), ln(D.X(0), D.Y(Math.PI ** 2 / 6), D.X(12.4), D.Y(Math.PI ** 2 / 6), { col: 'green', dash: [8, 7], at: 3 }), { t: 'path', pts: stairs(n => 1 / n / n, 12, D), col: 'gold', w: 3.6, at: 3, dur: 2.5 }, { t: 'path', pts: stairs(n => 1 / (n * n + 3), 12, D), col: 'blue', w: 3.6, at: 4, dur: 2.5 }, T(D.X(12.4) + 10, D.Y(Math.PI ** 2 / 6), 'ceiling', { px: 20, col: 'green', at: 3.5 }), T(D.X(5), D.Y(1.17), '$\\sum\\dfrac1{n^2}$', { px: 21, col: 'gold', at: 3.5 }), T(D.X(5), D.Y(.33), '$\\sum\\dfrac1{n^2+3}$', { px: 21, col: 'blue', at: 4.5 }),
            T(615, 255, '$\\dfrac{n+4}{n^3+1}$ is above $\\dfrac1{n^2}$', { px: 22, col: 'rose', at: 7 }), T(615, 335, '$\\dfrac{n+4}{n^3+1}\\div\\dfrac1{n^2}\\ \\to\\ 1$', { px: 22, col: 'violet', at: 8 }), T(615, 405, 'so it converges too', { px: 22, col: 'green', at: 9 }), T(615, 448, '(limit comparison)', { px: 18, col: 'dim', at: 9.3 })] },
        { k: 'draw', h: 'Is it nearly geometric?',
          n: "Here, the terms are n squared, over two to the n. They go up, then down. Is there a pattern? Divide each term by the one before. Two, then one and an eighth, then less, heading for a half. Far out, each term is about half the last. From the fourth on, the ratio never beats nought point seven eight. So a geometric series covers it. That's the ratio test. Below one, it converges. Above one, it diverges. Exactly one, no answer. For a whole n-th power, take the n-th root instead.",
          items: [R.g([], { at: 0 }), ...list(12, i => R.bar(i + .62, i + 1.38, rn(i + 1), { col: 'gold', fill: GOLD, dur: .3, at: .5 + .06 * i })), ...[1, 2, 3, 4, 6, 8, 10, 12].map(n => T(R.X(n), R.Y(0) + 22, `$${n}$`, { al: 'c', px: 18, col: 'dim', at: .6 })), ...list(9, i => ({ t: 'rect', x: r1(R.X(i + 3.56)), y: r1(R.Y(.78125 ** i)), w: r1(R.X(1.88) - R.X(1)), h: r1(R.Y(0) - R.Y(.78125 ** i)), col: 'violet', lw: 2, dash: [5, 5], dur: .3, at: 7 + .08 * i })), T(R.X(7.1), R.Y(.66), 'geometric, $r = 0.78$', { px: 20, col: 'violet', at: 7.5 }),
            T(676, 165, '$\\frac{a_{n+1}}{a_n} = \\frac12\\left(1+\\frac1n\\right)^2$', { px: 23, col: 'gold2', at: 3 }), ...['2', '1.13', '0.89', '0.78', '0.72', '0.68'].map((s, i) => T(690 + (i % 3) * 78, 232 + Math.floor(i / 3) * 34, `$${s}$`, { px: 20, at: 4 + .13 * i })), T(690, 302, '$\\cdots\\to\\frac12$', { px: 21, col: 'green', at: 4.9 }), T(690, 362, '$L<1$: converges', { px: 20, col: 'green', at: 9 }), T(690, 396, '$L>1$: diverges', { px: 20, col: 'rose', at: 10 }), T(690, 430, '$L = 1$: no answer', { px: 20, col: 'dim', at: 11 }), T(690, 478, 'or $\\sqrt[n]{|a_n|}\\to L$', { px: 20, col: 'violet', at: 12 })] },
        { k: 'q', q: 'For $\\displaystyle\\sum\\frac{3n+1}{n^3+2}$ each ratio is below $1$, and the limit is $L = 1$. So the series…', qn: 'The terms are three n plus one, over n cubed plus two. Each ratio is below one, and the limit is one. So what can you say?',
          o: ['converges: every ratio is below $1$', 'diverges: $L$ is not below $1$', 'could do either: nobody can tell', 'converges, but not because of the ratio'], c: 3, a: 'Converges, but not because of the ratio',
          w: ['$L = 1$: the ratio test says nothing at all', 'Big $n$: $\\dfrac{3n}{n^3} = \\dfrac3{n^2}$. Limit comparison with $\\dfrac1{n^2}$ gives $3$, and $p = 2>1$', 'A would make $\\sum\\frac1n$ converge: its ratios $\\frac n{n+1}$ are all below $1$'],
          an: "It converges, but the ratio didn't tell you. For big n it's about three over n squared, so compare it with that. Every ratio below one proves nothing: the harmonic series has that too." },
        { k: 'calc', h: 'Two near twins', q: 'One of these converges and the other diverges. Which is which?  $\\displaystyle\\sum\\frac{2^n\\,n!}{n^n}$ and $\\displaystyle\\sum\\frac{3^n\\,n!}{n^n}$', qn: 'Two to the n, times n factorial, over n to the n. Then the same with a three. Only one converges. Which?',
          fig: [C3.g([], {}), ...list(8, i => C3.dot(i + 1, tw(2, i + 1), { col: 'green', fill: 'green', r: 6, step: 3 })), ...list(6, i => C3.dot(i + 1, tw(3, i + 1), { col: 'rose', fill: 'rose', r: 6, step: 3 })), T(C3.X(3.6), C3.Y(8.2), '$c = 3$', { al: 'r', px: 20, col: 'rose', step: 3 }), T(C3.X(6.1), C3.Y(2.3), '$c = 2$', { px: 20, col: 'green', step: 3 }), T(C3.X(4.3), C3.Y(0) + 24, '$n$', { al: 'c', px: 18, col: 'dim' }), T(C3.X(0) + 12, 142, 'size of the terms', { px: 17, col: 'dim' })],
          steps: [
            { s: '$a_n = \\dfrac{c^n\\,n!}{n^n}$: take the ratio', why: 'factorials: cancel with $(n+1)! = (n+1)\\,n!$', n: 'Do both at once, with c for the number. Factorials, so take the ratio.' },
            { s: '$\\dfrac{a_{n+1}}{a_n} = \\dfrac{c\\,(n+1)\\,n^n}{(n+1)^{n+1}} = \\dfrac c{\\left(1+\\frac1n\\right)^n}$', why: 'one $(n+1)$ cancels; turn $\\frac n{n+1}$ over', n: 'One n plus one cancels. What is left is c, over one plus one over n, all to the n.' },
            { s: '$\\left(1+\\frac1n\\right)^n\\to e$, so $L = \\dfrac ce$', why: 'it climbs, and stays under $3$: a limit exists, and we call it $e$', n: 'You know that bottom. It climbs, it stays under three, so it has a limit. We call it e.' },
            { s: '$\\frac2e = 0.74$: converges. $\\ \\frac3e = 1.10$: diverges', why: 'the border is at $e$', n: 'Two is less than e, so that one converges. Three is more, so that one blows up.' } ] },
      ] },

      { t: 'Left, right, left', sub: 'When the signs help', s: [
        { k: 'draw', h: 'Flip every second sign',
          n: "Take the harmonic series, and flip every second sign. So walk: one to the right, a half back, a third right, a quarter back. Each step turns round, and each is shorter than the last. So you never get past where you've been. The right hand ends march in, and so do the left. They meet at one point, and it's log two. That's the alternating series test: the sizes shrink, all the way to nought. And the error comes free. You're never further off than the next step.",
          items: [ln(wx(0), 148, wx(0), 478, { col: 'dim', w: 1.6, at: 1 }), T(wx(0), 500, '$0$', { al: 'c', px: 19, col: 'dim', at: 1 }), ln(wx(1), 148, wx(1), 478, { col: 'dim', w: 1.6, at: 1 }), T(wx(1), 500, '$1$', { al: 'c', px: 19, col: 'dim', at: 1 }), ...list(12, i => ({ t: 'arrow', x1: r1(wx(walk[i])), y1: 156 + 27 * i, x2: r1(wx(walk[i + 1])), y2: 156 + 27 * i, col: i % 2 ? 'blue' : 'gold', w: 4, dur: i < 4 ? .7 : .4, at: i < 4 ? 1 + .25 * i : 2 + .22 * (i - 4) })),
            ...['$1$', '$-\\frac12$', '$+\\frac13$', '$-\\frac14$'].map((s, i) => T([wx(.3), wx(.5) - 14, wx(.8333) + 14, wx(.5833) - 14][i], [178, 183, 210, 237][i], s, { al: ['c', 'r', 'l', 'r'][i], px: 21, col: i % 2 ? 'blue' : 'gold', at: 1.1 + .25 * i })), ln(wx(Math.LN2), 140, wx(Math.LN2), 478, { col: 'green', w: 3, dash: [8, 6], at: 5 }), T(wx(Math.LN2), 500, '$\\ln2 = 0.693$', { al: 'c', px: 21, col: 'green', at: 5 }),
            T(95, 330, '$b_n$ decreasing, $\\ b_n\\to0$', { px: 21, col: 'violet', at: 6 }), T(95, 366, '$\\Rightarrow\\ \\sum(-1)^{n-1}b_n$ converges', { px: 21, col: 'violet', at: 6.5 }), T(95, 432, '$|S-S_n|\\le b_{n+1}$', { px: 24, col: 'gold2', at: 8 })] },
        { k: 'q', q: '$S = 1-\\dfrac1{4}+\\dfrac1{9}-\\dfrac1{16}+\\cdots$ How many terms guarantee an error below $0.001$?', qn: 'One, minus a quarter, plus a ninth, and so on. How many terms guarantee an error below one thousandth?',
          o: ['$1000$', '$31$', '$32$'], c: 1, a: '$31$ terms',
          w: ['Need $b_{n+1} = \\dfrac1{(n+1)^2}<\\dfrac1{1000}$, so $n+1>31.6$', '$n+1 = 32$, so $n = 31$', 'C uses $b_n$: it counts the first term you leave out. A is what the integral bound $\\frac1n$ needs with no sign changes'],
          an: "Thirty one. The next step has to be below a thousandth, so its number squared is over a thousand. That's term thirty two, and it's the one you leave out." },
        { k: 'def', term: 'Absolute and conditional convergence',
          text: 'Absolutely convergent: $\\sum|a_n|$ converges. Then $\\sum a_n$ converges too, in any order. Conditionally convergent: $\\sum a_n$ converges, but $\\sum|a_n| = \\infty$. Then it needs its minus signs.',
          n: "So there are two kinds of safe. If the sizes alone add up, the order never matters, and we call it absolute. So test the sizes first. If only the cancelling saves you, it's conditional. And those are strange." },
        { k: 'draw', h: 'Same numbers, new order, new total',
          n: "How strange? Here's the walk to log two. Now keep every number, but change the order. I want one and a half. So take positive terms until I'm past it. Then negative ones until I'm below. Then positive again. I never run out, because each kind alone adds to infinity. And the steps shrink, so I home in. Want minus nought point three? Same numbers. Riemann proved you can have any total at all.",
          items: [Q.g([], { at: 0 }), ...Q.yt([[0, '$0$'], [1, '$1$']], { at: 1 }), T(Q.X(60) + 6, Q.Y(0) + 24, 'terms used', { al: 'r', px: 18, col: 'dim', at: 1 }), { t: 'path', pts: plain, col: 'green', w: 2, at: 1, dur: 2 }, T(725, Q.Y(Math.LN2), 'usual: $\\ln2$', { px: 20, col: 'green', at: 1.5 }),
            ln(Q.X(0), Q.Y(1.5), Q.X(60), Q.Y(1.5), { col: 'gold2', dash: [7, 7], at: 3 }), T(725, Q.Y(1.5), 'target $1.5$', { px: 20, col: 'gold', at: 3 }), { t: 'path', pts: order(1.5, 60), col: 'gold', w: 3, at: 4, dur: 12 }, ln(Q.X(0), Q.Y(-.3), Q.X(60), Q.Y(-.3), { col: 'blue', dash: [7, 7], at: 9 }), T(725, Q.Y(-.3), 'target $-0.3$', { px: 20, col: 'blue', at: 9 }), { t: 'path', pts: order(-.3, 60), col: 'blue', w: 3, at: 9.2, dur: 4 }] },
        { k: 'tip', more: true, h: 'Lose the nines', p: 'Cross out every term of $1+\\frac12+\\frac13+\\cdots$ whose denominator has a $9$ in it. What is left converges, to about $22.92$ (Kempner, 1914). With $k$ digits, only $\\frac89\\left(\\frac9{10}\\right)^{k-1}$ of the numbers have no $9$: geometric thinning.',
          n: "Going further. Cross out every term with a nine in its denominator, and the harmonic series converges, to about twenty three. Nearly every long number has a nine in it somewhere. The ones without thin out geometrically." },
      ] },

      { t: 'Exam practice', sub: 'Read the term, then pick the test', s: [
        { k: 'draw', h: 'Ask these in order',
          n: "So, a series, and no hint. Is it geometric, or does it telescope? Then you even get the sum. Do the terms miss nought? It diverges, and you're done. Any factorials, or a number to the n? Ratio. Does it look like a power of n when n is huge? Limit comparison. Can you integrate it? Integral test. Do the signs change? Try the sizes alone first, then the alternating test.",
          items: [{ t: 'boxes', px: 19, at: 1, list: [...['geometric or telescoping?', 'terms don’t go to 0?', 'factorials, or cⁿ?', 'like 1/nᵖ for huge n?', 'easy to integrate?', 'signs change?'].map((s, i) => ({ x: 255, y: 142 + 68 * i, w: 370, h: 50, s, col: 'gold', at: [1, 3, 5, 7, 9, 11][i] })), ...['you get the exact sum', 'diverges. Stop.', 'ratio test (or root)', 'limit comparison', 'integral test', 'sizes first, then alternating'].map((s, i) => ({ x: 705, y: 142 + 68 * i, w: 350, h: 50, s, col: ['green', 'rose', 'violet', 'violet', 'violet', 'blue'][i], at: [2, 4, 6, 8, 10, 12][i] }))], links: list(6, i => ({ a: i, b: i + 6, at: 2 + 2 * i })) }] },
        { k: 'tip', h: 'Where the marks are', p: 'Name the test. Check what it needs: positive terms to compare, decreasing for the integral and alternating tests, and the value of $L$ for a ratio. Then finish with a sentence. “Behaves like $\\frac1n$” picks the test. It proves nothing.',
          n: "Exam tip. The right verdict with no reason earns next to nothing. Name the test, check its conditions, and finish with a sentence." },
        { k: 'xq', ctx: 'Let $b_n = \\dfrac n{n^2+4}$ for $n\\ge1$.', ctxn: 'Let b n be n, over n squared plus four.',
          parts: [
            { q: 'Show that $\\sum b_n$ diverges.', qn: 'Show that the sum of b n diverges.', m: 3,
              a: ['M1 $\\dfrac{b_n}{1/n} = \\dfrac{n^2}{n^2+4}$', 'A1 $\\to1$, finite and positive', 'A1 $\\sum\\frac1n$ diverges, so $\\sum b_n$ does, by limit comparison'],
              an: 'Divide by one over n. The ratio tends to one. So this diverges, by limit comparison.' },
            { q: 'Show that $\\sum(-1)^{n-1}b_n$ converges. Is it absolute or conditional?', qn: 'Now alternate the signs. Show that it converges, and say which kind.', m: 4,
              a: ["M1 $f(x) = \\frac x{x^2+4}$: $\\ f'(x) = \\frac{4-x^2}{(x^2+4)^2}$", "A1 $f'(x)<0$ for $x>2$, so $b_n$ decreases from $n = 2$", 'A1 $b_n\\to0$, so it converges by the alternating series test', 'A1 Conditionally: $\\sum b_n$ diverges, by (a)'],
              w: '$b_1 = 0.2$ but $b_2 = 0.25$: it rises first. “From $n = 2$” is the point of the question.',
              an: 'Differentiate. The slope is negative past two, so the sizes fall from the second term on. Not from the first. They go to nought, so it converges. But only conditionally, because of part one.' },
            { q: 'How many terms guarantee an error below $0.05$?', qn: 'How many terms guarantee an error below nought point nought five?', m: 2,
              a: ['M1 $b_{n+1}<0.05$: with $N = n+1$, $\\ N^2-20N+4>0$', 'A1 $N>19.8$, so $N = 20$ and $n = 19$'],
              an: 'The next term must be below that. That makes a quadratic, and it first works at twenty. So nineteen terms are enough.' } ] },
        { k: 'sum', p: ['A series is the limit of its totals, not of its terms', 'Geometric: $\\dfrac{\\text{first term}}{1-r}$ if $|r|<1$. And $\\sum\\frac1{n^p}$ needs $p>1$', 'Terms miss $0$: diverges. Terms hit $0$: keep looking', 'Compare, or take a ratio: $L<1$ yes, $L>1$ no, $L = 1$ no answer', 'Alternating: error at most the next term'],
          n: "So, the books. Each one adds less than the last, and there's still no end to it. It's slow, mind you. Two lengths takes thirty one books. Ten takes about two hundred and seventy million. Small steps alone tell you nothing. It's how fast they shrink." },
      ] },
    ],
  });
})();
