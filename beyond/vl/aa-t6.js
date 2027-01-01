// Abstract algebra, topic 6 — Modules, and one theorem that explains two. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: what we study gold, its partner blue, the chain that drops green, what dies or fails rose, answers lime.
(function () {
  const TAU = Math.PI * 2, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k, ease = k => { k = cl(k); return k * k * (3 - 2 * k); };
  const T = (x, y, s, at, col, px, al) => ({ t: 'text', x, y, s, at, col, px: px || 21, al }), S = (it, step) => Object.assign(it, { step });
  const fx = (h, n, items, d2) => ({ k: 'fx', h, n, items, d2(g, u, t, TT, K) { const at = k => t - BVLCore.uAt(this, k) * this.d; d2(g, { t, at, on: (k, d) => ease(at(k) / (d || .9)), C: K.C, K, say: (s, x, y, c, px, al) => K.label(g, s, x, y, c, px || 22, al || 'center', '600') }); } });
  const fade = (g, a, f) => { if (a <= 0) return; g.save(); g.globalAlpha *= cl(a); f(); g.restore(); };
  const num = v => (v < 0 ? '−' : '') + Math.abs(v), INK = '#0a1914', DISC = '#17392f';
  const ring = (n, X, Y, R) => i => [X + R * Math.sin(TAU * i / n), Y - R * Math.cos(TAU * i / n)];
  const rr = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
  function box(g, x, y, s, fill, a = 1) { g.save(); g.globalAlpha *= a; rr(g, x - s / 2, y - s / 2, s, s, s * .16); g.fillStyle = fill; g.fill(); g.restore(); }
  function clock(g, q, n, X, Y, R, u, c, r = 17) {   // a clock with n hours, its hand on hour u
    const { K, C } = q, p = ring(n, X, Y, R), h = Math.round(u) % n; g.save(); g.strokeStyle = C.axis; g.lineWidth = 2; g.beginPath(); g.arc(X, Y, R, 0, TAU); g.stroke(); g.restore(); K.arrow(g, X, Y, ...p(u).map((v, i) => mix([X, Y][i], v, .66)), K.col(c), 5, 1, 14); for (let i = 0; i < n; i++) { const on = i === h; K.dot(g, ...p(i), r, on ? K.col(c) : DISC); q.say(String(i), p(i)[0], p(i)[1] + 1, on ? INK : C.dim, r * 1.15); }
  }
  function brackets(g, q, x, y, w, h) { [-1, 1].forEach(s => { g.save(); g.strokeStyle = q.C.dim; g.lineWidth = 2.6; g.beginPath(); g.moveTo(x + s * (w - 11), y - h); g.lineTo(x + s * w, y - h); g.lineTo(x + s * w, y + h); g.lineTo(x + s * (w - 11), y + h); g.stroke(); g.restore(); }); }
  const inL = (x, y) => x % 2 === 0 && y % 4 === 0, m = (a, n) => ((a % n) + n) % n, COLS = ['gold', 'blue', 'rose', 'green', 'violet', 'lime', 'red', 'ink'];

  // a floor of dots as one drawing, the reached ones gold
  const floor = (X, Y, u, w, y0, y1, hit) => { const d = ['', '']; for (let x = 0; x < w; x++) for (let y = y0; y <= y1; y++) { const h = hit && hit(x, y) ? 1 : 0, r = h ? 7 : 2.2; d[h] += `M${u * x - r},${-u * y}a${r},${r} 0 1,0 ${2 * r},0a${r},${r} 0 1,0 ${-2 * r},0Z`; } return { t: 'art', x: X, y: Y, paths: [{ d: d[0], fill: 'dim' }].concat(hit ? [{ d: d[1], fill: 'gold' }] : []) }; };

  BVL.add('aa-t6', {
    title: 'Modules, and one theorem that explains two',
    intro: 'Eight grasshoppers on an endless floor, and two moves that tidy any set of jumps. Read over the whole numbers, the recipe lists every finite abelian group. Read over polynomials, word for word, it sorts every square matrix.',
    chapters: [
      { t: 'Eight grasshoppers', sub: 'An endless floor and two jumps', s: [
        fx('Where can it land?',
          "Here's a floor of dots that never ends. On one of them sits a grasshopper, and it only knows two jumps. Two across and four up. Or six across and eight up. Forwards or backwards, as often as it likes. Which dots can it reach? These, and no others. So put a second grasshopper on a free dot. A third. Keep going, until every dot is taken. You need exactly eight. And the two-line sum that gives you eight also sorts every square matrix there is. Sounds like a joke. It's one theorem.",
          [T(930, 128, '$(2, 4)$', 2, 'gold', 24, 'r'), T(930, 164, '$(6, 8)$', 3, 'blue', 24, 'r'), T(930, 458, '$8$', 10, 'lime', 54, 'r'), T(930, 520, 'grasshoppers', 10, 'lime', 19, 'r')],
          (g, q) => {
            const { K, C, at, on } = q, u = 44, X = 415, Y = 316, P = (x, y) => [X + u * x, Y - u * y], order = [[0, 0], [1, 1], [0, 2], [1, 3], [1, 0], [0, 1], [1, 2], [0, 3]], t0 = [6, 7, 8, 9, 9.2, 9.4, 9.6, 9.8];
            for (let x = -8; x <= 8; x++) for (let y = -4; y <= 4; y++) { const i = order.findIndex(([a, b]) => a === m(x, 2) && b === m(y, 4)), k = on(t0[i], .6); K.dot(g, ...P(x, y), 4.5, C.dim); if (k > 0) K.dot(g, ...P(x, y), 4.5 + 8 * k, K.col(COLS[i])); }
            const path = [[0, 0], [2, 4], [-4, -4], [-2, 0], [0, 4], [-6, -4], [-4, 0], [2, 4]], go = [at(2), at(3), at(4), at(4) - 1.1, at(4) - 2.2, at(5), at(5) - 1.1]; let i = 0, f = 0; go.forEach((z, j) => { if (z > 0) { i = j; f = ease(z / .95); } });
            fade(g, 1 - on(7), () => { go.forEach((z, j) => { if (z > 0) { const a = P(...path[j]), b = P(...path[j + 1]), k = ease(z / .95); K.arrow(g, ...a, mix(a[0], b[0], k), mix(a[1], b[1], k), (j === 1 || j === 4) ? C.blue : C.gold, 2.6, 1, 11); } }); const a = P(...path[i]), b = P(...path[i + 1]), x = mix(a[0], b[0], f), y = mix(a[1], b[1], f) - 50 * Math.sin(Math.PI * f);
              g.save(); g.translate(x, y - 8); g.fillStyle = C.green; g.strokeStyle = C.green; g.lineWidth = 3; g.lineCap = 'round'; g.beginPath(); g.ellipse(0, 0, 18, 7.5, -.16, 0, TAU); g.fill(); g.beginPath(); g.arc(18, -5, 7, 0, TAU); g.fill(); g.beginPath(); g.moveTo(-3, 2); g.lineTo(-15, -15); g.lineTo(-21, 10); g.moveTo(7, 4); g.lineTo(9, 11); g.moveTo(21, -10); g.lineTo(30, -21); g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(20, -6, 2, 0, TAU); g.fill(); g.restore(); });
          }),
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Say what a module is, and why it may have no basis', 'Tidy any integer matrix into its Smith form', 'List every abelian group of a given size', 'Turn a matrix into a module over polynomials', 'Find Jordan blocks by counting ranks'],
          n: "Most people learn the groups in one term, and the matrices in another. Nobody tells them it's the same page. Let's read it once, and use it twice." },
      ] },

      { t: 'Scalars you cannot divide by', sub: 'Modules', s: [
        { k: 'def', term: 'Module',
          text: 'The rules of a vector space, word for word, but the scalars come from a **ring** $R$: $r(x+y) = rx+ry$, $(r+s)x = rx+sx$, $(rs)x = r(sx)$, $1x = x$. The catch: a scalar may have no inverse.',
          n: "A module is a vector space with one word changed. You can add, and you can multiply by scalars, by the same rules. But the scalars only come from a ring, like the whole numbers. So you can't always divide. That's all. And every abelian group is one of these: three times x just means x plus x plus x." },
        fx('One element, and no basis',
          "Here's what goes wrong. A clock with six hours. Start from one, and keep adding it. You reach every hour. So one element makes the lot. Is it a basis? Then only nought times it should give nought. But six steps bring you home, and six isn't nought. Try two instead. Six times two is home as well. Everything here is killed by six. Dividing by six would save you, but in the whole numbers you can't. Elements that some number kills are called torsion.",
          [T(560, 185, '$1, 2, 3, 4, 5, 0$', 2.5, 'gold', 26), T(560, 260, '$6\\cdot1 = 0$, but $6 \\ne 0$', 6, 'rose', 26), T(560, 320, '$6\\cdot2 = 0$', 8, 'rose', 26), T(560, 405, 'no basis: $\\mathbb Z/6$ is not free', 9, 'lime', 24), T(560, 465, 'killed by $6$: **torsion**', 12, 'ink', 22)],
          (g, q) => {
            const { K, C, at, on } = q, X = 265, Y = 320, R = 150, p = ring(6, X, Y, R), two = at(7) > 0, a = two ? at(8) : at(2), n = 6, per = two ? .75 : .8, s = a < 0 ? 0 : Math.min(n, a / per), i = Math.min(n - 1, Math.floor(s)), u = s >= n ? n : i + ease((s - i) * 1.25), st = two ? 2 : 1;
            g.save(); g.strokeStyle = C.axis; g.lineWidth = 2; g.beginPath(); g.arc(X, Y, R, 0, TAU); g.stroke(); g.restore(); const c = two ? C.blue : C.gold; for (let j = 0; j < i + (s >= n ? 1 : 0); j++) K.line(g, ...p(j * st), ...p((j + 1) * st), c, 3.6); if (s > 0 && s < n) { const A = p(i * st), B = p((i + 1) * st); K.line(g, ...A, mix(A[0], B[0], u - i), mix(A[1], B[1], u - i), c, 3.6); }
            const seen = new Set([0]); for (let j = 1; j <= u + .02; j++) seen.add(j * st % 6); for (let h = 0; h < 6; h++) { const on2 = seen.has(h) && s > 0; K.dot(g, ...p(h), 26, on2 ? c : DISC); q.say(String(h), p(h)[0], p(h)[1] + 1, on2 ? INK : C.ink, 27); }
            if (s > 0) { q.say(`${Math.round(u)} × ${st}`, X, Y - 12, c, 32); if (s >= n) q.say('home', X, Y + 26, C.rose, 23); }
          }),
        { k: 'q', q: 'Inside $\\mathbb Z^2$, take all the dots the grasshopper reaches. As a module over $\\mathbb Z$, this set', qn: 'Take all the dots our grasshopper can reach. As a module over the whole numbers, does that set have a basis?',
          o: ['has no basis, like $\\mathbb Z/6$', 'has a basis of two jumps', 'has a basis of one jump', 'needs all eight dots as a basis'], c: 1, a: 'A basis of two jumps',
          w: ['No number except $0$ sends $(2, 4)$ to $(0, 0)$: nothing in here is torsion', 'Over $\\mathbb Z$, whatever sits inside $\\mathbb Z^n$ and is closed is free again, with at most $n$ in its basis', 'One jump only gives a line. Eight is what is left **outside**, in the quotient'],
          an: "It has a basis of two jumps. Nothing in there is killed by a number, so nothing goes wrong. In fact, anything like this inside a grid is a grid again. What isn't free is what's left over when you treat all those dots as nought. That's the eight." },
      ] },

      { t: 'Tidy the jumps', sub: 'The Smith normal form', s: [
        fx('Same dots, better jumps',
          "How do you get eight without colouring a floor? Tidy the jumps. Take one jump away from another, and you reach the same dots, because you can always put it back. So take the first off the second, three times. Six, eight turns into nought, minus four. Add that to the first. Two, nought. And flip the sign. The gold dots never moved. But now it's plain. What's left over is a block, two wide and four high. Two times four: eight. A clock of two, beside a clock of four.",
          [T(740, 400, '$2\\times4 = 8$', 11, 'lime', 30, 'c'), T(740, 455, '$\\mathbb Z/2\\oplus\\mathbb Z/4$', 12, 'lime', 30, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, u = 32, X = 150, Y = 375, P = (x, y) => [X + u * x, Y - u * y]; fade(g, on(10), () => { g.save(); g.fillStyle = 'rgba(228,238,178,.16)'; g.strokeStyle = C.lime; g.lineWidth = 2.6; rr(g, X - 15, Y - 3 * u - 15, u + 30, 3 * u + 30, 10); g.fill(); g.stroke(); g.restore(); });
            for (let x = -2; x <= 9; x++) for (let y = -4; y <= 8; y++) { const l = inL(x, y), b = at(10) > 0 && x >= 0 && x < 2 && y >= 0 && y < 4; K.dot(g, ...P(x, y), l ? 8 : b ? 6 : 3.4, l ? C.gold : b ? C.lime : C.dim); }
            const k = 3 * cl((at(3) - .2) / 2.6), kk = Math.floor(k) + ease(k - Math.floor(k)), ad = on(5, 1), fl = on(7, 1), B = [6 - 2 * kk, 8 - 4 * kk].map((v, i) => i ? v * (1 - 2 * fl) : v), A = [2, 4 - 4 * ad]; K.arrow(g, X, Y, ...P(...A), C.gold2, 5.5, 1, 15); K.arrow(g, X, Y, ...P(...B), C.blue, 5.5, 1, 15);
            brackets(g, q, 740, 235, 95, 70); const r = [[num(Math.round(A[0])), num(4 - 4 * Math.round(ad))], [num(6 - 2 * Math.round(kk)), num((8 - 4 * Math.round(kk)) * (fl > .5 ? -1 : 1))]]; [[0, C.gold2], [1, C.blue]].forEach(([i, c]) => r[i].forEach((v, j) => q.say(v, 695 + 90 * j, 203 + 66 * i, c, 38))); const note = at(7) > 0 ? 'flip the sign' : at(5) > 0 ? 'first + second' : at(3) > 0 ? 'second − 3 × first' : 'one jump in each row'; if (at(11) < 0) q.say(at(8) > 0 ? 'the same dots' : note, 740, 345, C.dim, 21);
          }),
        { k: 'eq', h: 'The Smith normal form', lines: ['U A V = \\begin{pmatrix} d_1 & & \\\\ & d_2 & \\\\ & & \\ddots \\end{pmatrix}', 'd_1 \\mid d_2 \\mid d_3 \\mid \\cdots', 'd_1 = \\gcd(\\text{all entries}), \\qquad d_1d_2\\cdots d_n = |\\det A|'], box: 1, at: [1, 3, 4], note: 'For a square matrix. Between the two: $d_1\\cdots d_k$ is the gcd of all $k\\times k$ minors.',
          n: "You can do the same to the columns. That just rules the floor with a different grid. And with row moves and column moves together, any matrix of whole numbers becomes diagonal. You can even make each number divide the next, and then the list is unique. There's a shortcut, too. The first is the biggest number that divides every entry, and all of them multiply to the determinant. Henry Smith wrote this down in Oxford in eighteen sixty one. He'd never heard of a module. He was solving equations in whole numbers." },
        { k: 'calc', h: 'Another grasshopper', q: 'This one jumps $(6, 4)$ and $(4, 6)$. How many grasshoppers fill the floor, and which group do they form?',
          qn: 'This grasshopper jumps six, four, and four, six. How many grasshoppers fill the floor? And which group do they form?',
          fig: [floor(615, 430, 23, 14, -3, 11, (x, y) => x % 2 === 0 && m(y, 2) === 0 && m(x + y, 10) === 0), { t: 'arrow', x1: 615, y1: 430, x2: 753, y2: 338, col: 'gold2' }, { t: 'arrow', x1: 615, y1: 430, x2: 707, y2: 292, col: 'blue' }, S({ t: 'arrow', x1: 615, y1: 430, x2: 661, y2: 476, col: 'rose', w: 5 }, 0), S({ t: 'arrow', x1: 615, y1: 430, x2: 615, y2: 200, col: 'lime', w: 5 }, 1)],
          steps: [
            { s: 'Row 1 $-$ row 2: $\\begin{pmatrix}2&-2\\\\4&6\\end{pmatrix}$', why: 'make a small number in the corner', n: 'Take the second jump off the first. Two, minus two. That gives you a small number in the corner.' },
            { s: 'Row 2 $-\\;2\\,\\cdot$ row 1: $\\begin{pmatrix}2&-2\\\\0&10\\end{pmatrix}$', why: 'clear below it', n: 'Use it to clear what\'s below. Take the new jump off twice, and the second row is nought, ten.' },
            { s: 'Column 2 $+$ column 1: $\\begin{pmatrix}2&0\\\\0&10\\end{pmatrix}$', why: 'clear beside it', n: 'Then clear beside it, with a column. Two, and ten. And two divides ten, so we\'re done.' },
            { s: '$20$ of them: $\\;\\mathbb Z/2\\oplus\\mathbb Z/10$', why: 'check: $\\gcd = 2$, $\\;|\\det| = 36-16 = 20$', n: 'So you need twenty. A clock of two beside a clock of ten. Check it: two is the biggest number that divides every entry, and the determinant is thirty six minus sixteen, which is twenty.' } ] },
        { k: 'q', q: 'A grasshopper jumps $(4, 0)$ and $(0, 6)$. The Smith form is', qn: 'A grasshopper jumps four, nought, and nought, six. What is the Smith form?',
          o: ['$\\mathrm{diag}(4, 6)$: done', '$\\mathrm{diag}(1, 24)$', '$\\mathrm{diag}(2, 12)$', '$\\mathrm{diag}(3, 8)$'], c: 2, a: '$\\mathrm{diag}(2, 12)$',
          w: ['$d_1 = \\gcd(4, 0, 0, 6) = 2$, and $d_1d_2 = 24$', '$\\mathrm{diag}(4, 6)$ is diagonal, but $4$ does not divide $6$: not finished', '$\\mathrm{diag}(1, 24)$ has the right size and is a different group: no element here needs $24$ steps'],
          an: "Two and twelve. It looks finished, as it's already diagonal. But four doesn't divide six. The biggest number that divides every entry is two, and the product is twenty four. One and twenty four has the right size, but it's another group." },
      ] },

      { t: 'Every abelian group', sub: 'The theorem, read over whole numbers', s: [
        { k: 'def', term: 'The structure theorem',
          text: 'Let $M$ be a module over $\\mathbb Z$, or over any ring where every ideal has one generator, and let finitely many elements generate it. Then $M \\cong R^r\\oplus R/(d_1)\\oplus\\cdots\\oplus R/(d_k)$, with $d_1 \\mid d_2 \\mid \\cdots \\mid d_k$, and there is only one such list.',
          n: "And here's the theorem. Give me any module with finitely many generators. Write down how they're related, one row for each relation. Find the Smith form, and read the answer off the diagonal. So every finite abelian group is a row of clocks, each one dividing the next. And there's only one such row." },
        fx('When two clocks make one',
          "Clocks can hide in each other. Let a clock of four and a clock of three tick together. They're only both home after twelve ticks. So the pair is a clock of twelve, in disguise. Now a four and a six. Both are home after twelve again, not twenty four, because they share a factor of two. So that pair isn't one big clock. It's a twelve, with a two beside it. Cut everything down to powers of primes, and nothing can hide.",
          [T(240, 455, '$\\mathbb Z/4\\oplus\\mathbb Z/3 \\cong \\mathbb Z/12$', 3, 'lime', 23, 'c'), T(720, 455, '$\\mathbb Z/4\\oplus\\mathbb Z/6 \\cong \\mathbb Z/2\\oplus\\mathbb Z/12$', 7, 'lime', 23, 'c'), T(480, 508, 'powers of different primes join up: $4\\cdot3 = 12$', 8, 'dim', 19, 'c')],
          (g, q) => {
            const { K, C, at, on } = q; [[240, 4, 3, 1, 'gold', 'blue', 2.2], [720, 4, 6, 4, 'gold', 'rose', 5.3]].forEach(([X, a, b, k, c1, c2, kb]) => fade(g, k > 1 ? on(k, .7) : 1, () => { const s = cl((at(k) - .3) / .5, 0, 12), n = Math.floor(s), u = n >= 12 ? 12 : n + ease((s - n) / .55); clock(g, q, a, X - 108, 255, 78, u, c1); clock(g, q, b, X + 108, 255, 78, u, c2); const h = Math.round(u); q.say(h >= 12 ? '12 ticks: both home' : `${h} ticks`, X, 395, h >= 12 ? C.lime : C.ink, 26); }));
          }),
        { k: 'calc', h: 'From prime powers to the list', q: 'A group is made of clocks of $2, 2, 4$ and $3, 9$. Write it as a list where each number divides the next.',
          qn: 'A group is made of clocks of two, two, four, three, and nine. Write it as a list where each number divides the next.',
          fig: [...[[600, '$2$', 'gold'], [666, '$2$', 'gold'], [732, '$4$', 'gold'], [808, '$3$', 'blue'], [874, '$9$', 'blue']].flatMap(([x, s, c]) => [{ t: 'circle', x, y: 145, r: 27, col: c }, T(x, 145, s, null, c, 24, 'c')]), ...[[610, '$2$', 'gold', 0], [730, '$2$', 'gold', 0], [850, '$4$', 'gold', 0], [610, '$1$', 'dim', 1], [730, '$3$', 'blue', 0], [850, '$9$', 'blue', 0]].map(([x, s, c, st], i) => { const o = T(x, i < 3 ? 250 : 335, s, null, c, 38, 'c'); return S(o, st); }), ...[610, 730, 850].map((x, i) => S({ t: 'hl', x: x - 42, y: 210, w: 84, h: 165 }, 2)), ...[[610, '$2$'], [730, '$6$'], [850, '$36$']].map(([x, s]) => S(T(x, 432, s, null, 'lime', 42, 'c'), 2)), ...[670, 790].map(x => S(T(x, 432, '$\\mid$', null, 'dim', 34, 'c'), 2))],
          steps: [
            { s: 'Two rows: $2, 2, 4$ and $3, 9$', why: 'one row for each prime, lined up on the **right**', n: 'Write one row for each prime, smallest first. And line them up on the right.' },
            { s: 'Pad on the left: $1, 3, 9$', why: 'a clock of $1$ is nothing', n: 'The second row is short, so put a one in front. A clock with one hour is nothing at all.' },
            { s: 'Multiply down: $2,\\; 6,\\; 36$', why: 'different primes join up', n: 'Now multiply down each column. Two, six, thirty six. Each one divides the next.' },
            { s: '$\\mathbb Z/2\\oplus\\mathbb Z/6\\oplus\\mathbb Z/36$', why: 'size: $2\\cdot6\\cdot36 = 432 = 2\\cdot2\\cdot4\\cdot3\\cdot9$', n: 'So that\'s the group, and its size is four hundred and thirty two either way.' } ] },
        { k: 'tip', warn: true, h: 'Right, not left', wrong: '$2\\cdot3,\\; 2\\cdot9,\\; 4\\cdot1 \\;=\\; 6,\\; 18,\\; 4$', strikeAt: 1,
          p: '$6 \\mid 18$, but $18 \\nmid 4$. The biggest powers must end up together, in the last number. So line the rows up on the right.',
          n: "Line them up on the left, and you get six, eighteen, four. Eighteen doesn't divide four, so it can't be the list. The big powers belong together, at the end." },
        fx('How many groups of order a thousand?',
          "Now you can count. A thousand is two cubed times five cubed. For the twos, share out three factors. One clock of eight. A four and a two. Or three twos. Three ways, and it's just how you can split the number three. The fives do the same. Any choice here goes with any choice there. Three times three is nine. So there are exactly nine abelian groups of order one thousand. And the primes don't matter: only the powers do.",
          [T(140, 118, 'the $2$s: $2^3$', 1, 'gold', 21), T(930, 118, 'the $5$s: $5^3$', 7, 'blue', 21, 'r'), T(150, 510, '$3 \\;=\\; 2+1 \\;=\\; 1+1+1$', 6, 'dim', 19)],
          (g, q) => {
            const { K, C, at, on } = q, PT = [[3], [2, 1], [1, 1, 1]], k2 = [3, 4, 5], X = i => 370 + 200 * i, Y = j => 240 + 92 * j, s = 17, draw = (p, x, y, c) => { let o = x - (p.length - 1) * (s + 5) / 2; p.forEach((h, i) => { for (let j = 0; j < h; j++) box(g, o + i * (s + 5), y + 21 - j * (s + 2), s, c); }); };
            PT.forEach((p, j) => fade(g, on(k2[j]), () => { draw(p, 90, Y(j), C.gold); q.say(['8', '4, 2', '2, 2, 2'][j], 138, Y(j), C.gold, 21, 'left'); })); PT.forEach((p, i) => fade(g, on(7 + i * .2), () => { draw(p, X(i) - 42, 168, C.blue); q.say(['125', '25, 5', '5, 5, 5'][i], X(i) + 2, 168, C.blue, 20, 'left'); }));
            PT.forEach((a, j) => PT.forEach((b, i) => fade(g, on(8 + (j * 3 + i) * .1, .6), () => { g.save(); rr(g, X(i) - 84, Y(j) - 36, 168, 72, 10); g.fillStyle = DISC; g.fill(); g.strokeStyle = C.dim; g.lineWidth = 1.6; g.stroke(); g.restore(); draw(a, X(i) - 38, Y(j), C.gold); draw(b, X(i) + 38, Y(j), C.blue); }))); fade(g, on(9), () => q.say('9', 905, 332, C.lime, 64));
          }),
        { k: 'q', q: 'How many abelian groups have $72$ elements?', qn: 'How many abelian groups have seventy two elements?',
          o: ['$3$', '$5$', '$6$', '$12$'], c: 2, a: '$72 = 2^3\\cdot3^2$: $\\;3\\cdot2 = 6$',
          w: ['The exponent $3$ splits in $3$ ways, the exponent $2$ in $2$ ways', '$5$ adds the choices; but any choice for $2$ goes with any for $3$, so multiply', '$12$ is the number of divisors of $72$, which is another question'],
          an: "Six. Seventy two is two cubed times three squared. Three ways to split a three, times two ways to split a two. Five comes from adding them. And twelve is how many divisors it has." },
      ] },

      { t: 'Let x do something', sub: 'The theorem, read over polynomials', s: [
        fx('A map makes a module',
          "Now the second reading, with polynomials as scalars. Take a plane, and one map T: here, a quarter turn. What should x times an arrow be? Let x mean: do T. So x v is v, turned. X squared v is turned twice. That's minus v. Add v, and you're back at nought. X squared plus one kills v. And every arrow in the plane, just as six killed the whole clock. So this plane is a clock too. It's polynomials, and what's left when you divide by x squared plus one.",
          [T(560, 170, '$x\\cdot v = T(v)$', 3, 'blue', 28), T(560, 240, '$x^2\\cdot v = T(T(v)) = -v$', 5, 'rose', 26), T(560, 315, '$(x^2+1)\\cdot v = 0$', 8, 'lime', 28), T(560, 400, '$6\\cdot h = 0$ on the clock', 9, 'dim', 23), T(560, 465, 'plane $\\cong \\mathbb R[x]/(x^2+1)$', 11, 'gold', 25)],
          (g, q) => {
            const { K, C, at, on } = q, X = 265, Y = 318, R = 155, sp = at(9) > 0 ? .5 * at(9) : 0, A = .5 + sp, P = (a, r = R) => [X + r * Math.cos(a), Y - r * Math.sin(a)]; K.line(g, X - 195, Y, X + 195, Y, C.axis, 1.5); K.line(g, X, Y - 190, X, Y + 190, C.axis, 1.5);
            const Arr = (a, c, s, k, f) => fade(g, k, () => { const b = a - Math.PI / 2 * (1 - f); K.arrow(g, X, Y, ...P(b), c, 6, 1, 17); if (f > .6) q.say(s, ...P(b, R + 27), c, 25); });
            fade(g, on(6), () => { const k = at(9) > 0 ? 0 : 1; if (k) { const a = P(A + Math.PI), b = [mix(a[0], X, on(7)), mix(a[1], Y, on(7))]; K.arrow(g, ...a, ...[a[0] + (P(A)[0] - X) * on(7), a[1] + (P(A)[1] - Y) * on(7)], C.gold, 4, 1, 14); } });
            Arr(A, C.gold, 'v', 1, 1); Arr(A + Math.PI / 2, C.blue, 'xv', on(4, .3), on(4, 1)); Arr(A + Math.PI, C.rose, 'x²v', on(5, .3), on(5, 1)); if (at(7) > 0) K.dot(g, X, Y, 10, C.lime);
          }),
        { k: 'tbl', h: 'The same page, read twice', rows: [['', 'whole numbers', 'polynomials'], ['the thing', 'an abelian group', 'a space with a map $T$'], ['a prime', '$p$', '$x-\\lambda$'], ['one piece', 'a clock $\\mathbb Z/p^k$', 'a Jordan block of size $k$'], ['all $d_i$ multiplied', 'its size', 'characteristic polynomial'], ['the last $d_i$', 'steps until all are home', 'minimal polynomial']],
          n: "So here's the dictionary. An abelian group becomes a space with a map. A prime becomes x minus lambda, where lambda is an eigenvalue. A clock of prime power size becomes a Jordan block. The size becomes the characteristic polynomial. And the last number on the list becomes the minimal polynomial. These sat in different chapters for about fifty years. Then Emmy Noether taught people to look at the module, and not at the matrix." },
        fx('One goes at once, one takes two',
          "Here are two small matrices, with the same characteristic polynomial. Are they one map, in different axes? Ask what x minus two does. In the first, it sends blue to gold, and gold to nought. So it takes two goes to kill everything. In the second, it kills everything at once. The Smith form of x minus A says just that. One piece, x minus two squared. Or two pieces, x minus two each. So they're different maps.",
          [T(240, 148, '$A = \\begin{pmatrix}2&1\\\\0&2\\end{pmatrix}$', 0, 'ink', 24, 'c'), T(720, 148, '$A = \\begin{pmatrix}2&0\\\\0&2\\end{pmatrix}$', 0, 'ink', 24, 'c'), T(240, 462, '$xI-A \\to \\mathrm{diag}(1, (x-2)^2)$', 7, 'lime', 22, 'c'), T(720, 462, '$xI-A \\to \\mathrm{diag}(x-2, x-2)$', 8, 'lime', 22, 'c'), T(240, 417, 'blue $\\to$ gold $\\to 0$', 4, 'ink', 21, 'c'), T(720, 417, 'both $\\to 0$', 5, 'ink', 21, 'c'), T(240, 505, 'one block of size $2$', 7.4, 'dim', 20, 'c'), T(720, 505, 'two blocks of size $1$', 8.4, 'dim', 20, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, L = 150, Y = 385; [[240, 0], [720, 1]].forEach(([X, r]) => { const O = [X - 65, Y - 5], o = O; K.dot(g, ...O, 5, C.dim); [[1, 0, C.gold, 0], [0, 1, C.blue, 1]].forEach(([x, y, c, i]) => { const go = (a, b, k, cc) => K.arrow(g, ...o, o[0] + L * a, o[1] - L * b, cc, 6 * Math.min(1, .3 + k), 1, 16 * Math.min(1, k * 2)); fade(g, .28, () => go(x, y, 1, c)); let a = x, b = y, k = 1; if (!r) { if (i) { const u = on(3, 1.3), v = on(4, 1.2); a = Math.sin(u * Math.PI / 2) * (1 - v); b = Math.cos(u * Math.PI / 2) * (1 - v); k = 1 - v; } else { const u = on(3.5, 1); a = 1 - u; k = 1 - u; } } else { const u = on(5, 1.3); a = x * (1 - u); b = y * (1 - u); k = 1 - u; } if (k > .02) go(a, b, k, c); }); if (at(4) > 1.2 && !r || at(5) > 1.3 && r) K.dot(g, ...O, 10, C.rose); });
            fade(g, on(2), () => { q.say('do x − 2', 480, 190, C.dim, 22); }); fade(g, on(3, .4), () => q.say(at(4) > 0 ? 'gone in 2 goes' : '1 go', 320, 245, C.rose, 23)); fade(g, on(5, .4), () => q.say('gone in 1 go', 800, 245, C.rose, 23));
          }),
        { k: 'q', q: 'A $4\\times4$ matrix has characteristic polynomial $(x-1)^4$ and minimal polynomial $(x-1)^2$. How many different maps could it be?', qn: 'A four by four matrix has characteristic polynomial x minus one to the four, and minimal polynomial x minus one squared. How many different maps could it be?',
          o: ['$1$: two polynomials settle it', '$2$', '$4$', '$5$'], c: 1, a: '$2$: blocks $2, 2$ or blocks $2, 1, 1$',
          w: ['The list ends in $(x-1)^2$ and multiplies to $(x-1)^4$', 'So $(x-1)^2, (x-1)^2$ or $(x-1), (x-1), (x-1)^2$', '$5$ counts every way to split $4$, and ignores the minimal polynomial'],
          an: "Two. The largest block has size two, and the sizes add up to four. So it's two and two, or two, one and one. Those two polynomials only give you the product and the last entry. The whole list tells you everything." },
      ] },

      { t: 'Count the blocks', sub: 'Nothing but ranks', s: [
        fx('Let everything drop',
          "Last trick: how do you find the blocks of an actual matrix? Here's a seven by seven one, whose powers die out. Stack each block as a tower of boxes. Multiply by N, and every box drops by one. The bottom row falls out. Three gone, and four are left: that's the rank of N. Again. Two gone. Again, one. And once more, one. Each time, you lose one box from every tower that's still standing. So the drops in rank tell you how many towers are that tall.",
          [T(600, 150, 'boxes left = rank', 5, 'dim', 21), T(545, 480, 'drops $3, 2, 1, 1$: blocks $4, 2, 1$', 10, 'lime', 21)],
          (g, q) => {
            const { K, C, at, on } = q, H = [4, 2, 1], s = 72, X = i => 180 + 112 * i, B = 405, k = [3, 6, 8, 9].map(z => on(z, 1)), d = k.reduce((a, b) => a + b, 0), cc = [C.gold, C.blue, C.green]; fade(g, on(2), () => { K.line(g, 110, B + 4, 480, B + 4, C.axis, 3);
              g.save(); g.beginPath(); g.rect(0, 0, 960, 540); g.clip(); H.forEach((h, i) => { for (let j = 0; j < h; j++) { const y = j - d, a = y < -.02 ? cl(1 + y * 1.0) : 1; if (a > 0) box(g, X(i), B - 36 - y * s * .97, s * .9, y < -.02 ? C.rose : cc[i], a * .9); } g.save(); g.strokeStyle = 'rgba(228,238,178,.3)'; g.setLineDash([5, 6]); g.lineWidth = 1.8; g.strokeRect(X(i) - s * .47, B - h * s * .97, s * .94, h * s * .97); g.restore(); }); g.restore(); });
            const L = [[7, 2, 'I'], [4, 5, 'N'], [2, 7, 'N²'], [1, 8, 'N³'], [0, 9, 'N⁴']], t2 = [1, 5, 6.8, 8.6, 9.6]; L.forEach(([n, , nm], i) => fade(g, on(t2[i], .5), () => { const y = 205 + 52 * i; q.say(nm, 625, y, C.ink, 25, 'left'); for (let j = 0; j < n; j++) box(g, 712 + 27 * j, y, 21, C.lime); q.say(String(n), 712 + 27 * n + 4, y + 1, C.lime, 25); }));
          }),
        { k: 'calc', h: 'Blocks from three ranks', q: '$N$ is $8\\times8$ with $\\operatorname{rank}N = 4$, $\\operatorname{rank}N^2 = 1$ and $N^3 = 0$. Find its Jordan blocks.',
          qn: 'N is an eight by eight matrix. Its rank is four, its square has rank one, and its cube is nought. Find the Jordan blocks.',
          fig: [...[['$I$', '$8$'], ['$N$', '$4$'], ['$N^2$', '$1$'], ['$N^3$', '$0$']].flatMap(([a, b], i) => [T(620 + 75 * i, 130, a, null, 'dim', 21, 'c'), T(620 + 75 * i, 172, b, null, 'ink', 30, 'c')]), T(890, 172, 'rank', null, 'dim', 19), ...[[3, 620], [2, 695], [2, 770], [1, 845]].flatMap(([h, x]) => Array.from({ length: h }, (_, j) => S({ t: 'rect', x: x - 27, y: 420 - 62 * j - 54, w: 54, h: 54, col: 'gold', fill: ['rgba(232,189,98,.4)', 'rgba(140,200,255,.4)', 'rgba(159,224,182,.4)'][j] }, j))), S(T(890, 393, '$4$', null, 'gold', 26), 0), S(T(890, 331, '$3$', null, 'blue', 26), 1), S(T(890, 269, '$1$', null, 'green', 26), 2), ...[['$3$', 620], ['$2$', 695], ['$2$', 770], ['$1$', 845]].map(([s, x]) => S(T(x, 452, s, null, 'lime', 28, 'c'), 3))],
          steps: [
            { s: '$8-4 = 4$ blocks', why: 'the first drop: every tower loses one', n: 'From eight to four, so four boxes fell. That\'s one from each tower: four blocks.' },
            { s: '$4-1 = 3$ of them have size $2$ or more', why: 'the second drop', n: 'From four to one. Three towers still had a box to lose. So three have size two or more.' },
            { s: '$1-0 = 1$ has size $3$ or more', why: 'the third drop', n: 'And from one to nought. Only one tower is three high.' },
            { s: 'Blocks $3, 2, 2, 1$', why: 'check: $3+2+2+1 = 8$', n: 'So the blocks are three, two, two, one, and they add up to eight. The rows gave you the columns.' } ] },
        { k: 'q', q: 'How many kinds of $5\\times5$ matrix are there with $N^5 = 0$? (Two are the same kind if they are one map in different axes.)', qn: 'How many kinds of five by five matrix have a fifth power of nought? Count two as the same if they\'re one map in different axes.',
          o: ['$1$', '$5$', '$7$', '$9$'], c: 2, a: '$7$: the ways to split $5$',
          w: ['$5,\\; 4+1,\\; 3+2,\\; 3+1+1,\\; 2+2+1,\\; 2+1+1+1,\\; 1+1+1+1+1$', '$5$ counts only the size of the largest block, and misses that $3+2$ differs from $3+1+1$', '$9$ was for groups of order $1000$: two primes, three ways each'],
          an: "Seven. A kind is a list of block sizes, so it's a way to split five. Five comes from counting only the largest block. And nine was for groups of order one thousand." },
        fx('The same seven pictures',
          "Here are all seven, as towers of boxes. Call each tower a Jordan block, and you have the seven kinds of matrix. Now call each box a factor of two. A tower of three becomes a clock of eight. And these are the seven abelian groups with thirty two elements. Nothing moved. It's the same picture, because it's the same theorem.",
          [T(480, 455, 'towers are blocks: $N^5 = 0$', 1, 'gold', 24, 'c'), T(480, 500, 'towers are clocks: $32 = 2^5$ elements', 4, 'blue', 24, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, P = [[5], [4, 1], [3, 2], [3, 1, 1], [2, 2, 1], [2, 1, 1, 1], [1, 1, 1, 1, 1]], s = 26, XC = [78, 165, 272, 395, 528, 674, 845]; K.line(g, 40, 332, 926, 332, C.axis, 2);
            P.forEach((p, i) => { const X = XC[i], k = on(.1 * i, .6), b = on(2.2 + .1 * i, .5); fade(g, k, () => { p.forEach((h, c) => { for (let j = 0; j < h; j++) { const x = X + (c - (p.length - 1) / 2) * (s + 3), y = 316 - j * (s + 10); g.save(); g.translate(x, y - 3); g.scale(1, 1.28); box(g, 0, 0, s, C.gold, 1 - b); box(g, 0, 0, s, C.blue, b); g.restore(); } }); }); fade(g, on(1, .6) * (1 - on(3 + .08 * i, .3)), () => q.say(p.join(', '), X, 362, C.gold, 19)); fade(g, on(3.4 + .08 * i, .4), () => q.say(p.map(h => 2 ** h).join(', '), X, 362, C.blue, 19)); });
          }),
        { k: 'tip', more: true, h: 'Where it stops working',
          p: 'The recipe needs a ring where every ideal has one generator, such as $\\mathbb Z$ or $F[x]$. In $\\mathbb Z[x]$ the ideal $(2, x)$ needs two, so even the matrix $(2\\;\\;x)$ has no Smith form. And over $\\mathbb R$, the quarter turn\'s $x^2+1$ does not split: no eigenvalue, no Jordan form.',
          n: "It can fail, and it's worth knowing where. The ring must let you boil any two scalars down to one. Mix whole numbers with polynomials, and two and x can't be boiled down. So there's no Smith form, and nobody has a list of those modules. And our quarter turn has no Jordan form over the real numbers. Its piece is still there. It just won't split." },
      ] },

      { t: 'Your turn', sub: 'Jumps, groups and blocks', s: [
        { k: 'xq', ctx: 'One recipe, used three times. Give a reason for every number.', ctxn: 'One recipe, used three times. Give a reason for every number.',
          fig: [floor(640, 500, 26, 11, 0, 5), { t: 'arrow', x1: 640, y1: 500, x2: 744, y2: 448, col: 'gold' }, { t: 'arrow', x1: 640, y1: 500, x2: 848, y2: 448, col: 'blue' }],
          parts: [
            { q: 'A grasshopper jumps $(4, 2)$ and $(8, 2)$. How many fill the floor, and which group do they form?', qn: 'A grasshopper jumps four, two, and eight, two. How many fill the floor, and which group do they form?', m: 3,
              a: ['M1 $d_1 = \\gcd(4, 2, 8, 2) = 2$', 'M1 $|\\det| = |8-16| = 8$, so $d_2 = 4$', 'A1 $8$: $\\;\\mathbb Z/2\\oplus\\mathbb Z/4$'],
              an: 'The biggest number that divides every entry is two. The determinant is eight minus sixteen, so the size is eight, and the second number is four. Eight of them: a clock of two beside a clock of four. The same group as at the start.' },
            { q: 'How many abelian groups have $200$ elements?', qn: 'How many abelian groups have two hundred elements?', m: 2,
              a: ['M1 $200 = 2^3\\cdot5^2$', 'A1 $3\\cdot2 = 6$'],
              an: 'Two hundred is two cubed times five squared. Three ways, times two ways: six.' },
            { q: '$N$ is $6\\times6$, with ranks $3$, $1$, $0$ for $N$, $N^2$, $N^3$. Find its blocks.', qn: 'N is six by six, and N, N squared and N cubed have ranks three, one, and nought. Find the blocks.', m: 3,
              a: ['M1 Drops: $3, 2, 1$', 'A1 $3$ blocks, $2$ of size $\\ge 2$, $1$ of size $\\ge 3$', 'A1 Blocks $3, 2, 1$'], w: 'Start from $6$, the rank of $N^0 = I$. Leaving it out loses the first drop.',
              an: 'Start from six. The drops are three, two, one. So there are three blocks, two of them at least two high, and one three high. Three, two, one. They add up to six.' } ] },
        { k: 'sum', h: 'Take this with you',
          p: ['Module: a vector space whose scalars may not divide', 'Generators can have relations, so there may be no basis', 'Smith: $d_1 \\mid d_2 \\mid \\cdots$, with $d_1$ the gcd and the product $|\\det|$', 'Over $\\mathbb Z$: every finite abelian group is a row of clocks', 'Over $F[x]$: every matrix is a row of blocks', 'Drops in rank count the blocks'],
          at: [0, 1, 2, 3, 4, 5],
          n: "A module is a vector space where you can't always divide. So generators can have relations, and there may be no basis. Tidy the relations, and you get a list where each number divides the next. With whole numbers, the list is a group. With polynomials, it's a matrix. And the drops in rank count its blocks. All that from a grasshopper." },
      ] },
    ] });
})();
