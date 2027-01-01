// The Proof Toolkit, topic 1 — What a proof is. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: what you are given gold, what it gives you blue, the one left over rose, what has been proved lime, what has died red.
(function () {
  const PI = Math.PI, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k, ease = k => { k = cl(k); return k * k * (3 - 2 * k); };
  const T = (x, y, s, at, col, px, al, o) => Object.assign({ t: 'text', x, y, s, at, col, px: px || 21, al }, o);
  const S = (o, step) => Object.assign(o, { step });
  const fx = (h, n, items, d2) => ({ k: 'fx', h, n, items, d2(g, u, t, TT, K) { const at = k => t - BVLCore.uAt(this, k) * this.d; d2(g, { t, at, K, on: (k, d) => ease(at(k) / (d || .9)), C: K.C, arrow: K.arrow, line: K.line, dot: K.dot, say: (s, x, y, c, px, al) => K.label(g, s, x, y, c, px || 22, al || 'center', '600') }); } });
  const fade = (g, a, f) => { if (a <= 0) return; g.save(); g.globalAlpha *= a; f(); g.restore(); };
  const poly = (g, P, fill, stroke, w) => { g.beginPath(); P.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = w || 3; g.lineJoin = 'round'; g.stroke(); } };
  const box = (g, x, y, w, h, fill, stroke, lw) => { if (fill) { g.fillStyle = fill; g.fillRect(x, y, w, h); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw || 2.6; g.strokeRect(x, y, w, h); } };
  const BL = 'rgba(140,200,255,.3)', GO = 'rgba(232,189,98,.3)', RS = 'rgba(246,165,138,.45)', GN = 'rgba(159,224,182,.28)';

  /* Polya's walk: a step up for a number with an even number of prime factors, a step down for an odd number of them (L(1) = 1) */
  const NW = 3000, WALK = (() => { const f = new Uint8Array(NW + 1), m = Array.from({ length: NW + 1 }, (_, i) => i), L = [0]; for (let p = 2; p <= NW; p++) if (m[p] === p && !f[p]) for (let q = p; q <= NW; q += p) while (m[q] % p === 0) { m[q] /= p; f[q]++; } for (let n = 1; n <= NW; n++) L.push(L[n - 1] + (f[n] % 2 ? -1 : 1)); return L; })();
  // a parallelogram with sides s and s × r, leaning by the angle a (0: upright), about its centre
  const para = (x, y, s, r, a) => { const w = s * r, h = s * Math.cos(a), d = s * Math.sin(a); return [[x - w / 2 - d / 2, y + h / 2], [x + w / 2 - d / 2, y + h / 2], [x + w / 2 + d / 2, y - h / 2], [x - w / 2 + d / 2, y - h / 2]]; };
  function rings(g, q, lean, m, f, e) {
    const { C } = q, x = mix(mix(250, 455, m), 520, f), y = mix(mix(325, 305, m), 482, f), ring = (cx, cy, rx, ry, c, fill, k) => fade(g, k, () => { g.beginPath(); g.ellipse(cx, cy, rx, ry, 0, 0, 2 * PI * k); g.fillStyle = fill; g.fill(); g.strokeStyle = c; g.lineWidth = 3; g.stroke(); });
    ring(320, 310, 255, 160, C.blue, 'rgba(140,200,255,.1)', e[0]); ring(250, 310, 128, 112, C.gold, 'rgba(232,189,98,.12)', e[1]); fade(g, e[2], () => poly(g, para(x, y, 74, mix(1, 1.9, f), .62 * lean), m > .4 ? f > .5 ? 'rgba(159,179,164,.4)' : BL : GO, m > .4 ? f > .5 ? C.dim : C.blue : C.gold, 4));
  }
  // root two: one a-square against two b-squares; then the quarters of the first against one of the second
  function roots(g, q, e3, e5, go) {
    const { C } = q, A = 190, B = A / Math.SQRT2, c = A / 2, x0 = 60, y0 = 118, xb = 330, yb = 360, e = ease(go / 1.5);
    fade(g, e3, () => { box(g, x0, y0, A, A, GO, C.gold, 3); q.say('=', 290, y0 + A / 2, C.ink, 34); [0, 1].forEach(i => { box(g, xb + i * (B + 16), y0 + A - B, B, B, BL, C.blue, 3); q.say('b', xb + i * (B + 16) + B / 2, y0 + A - B / 2, C.blue, 27); }); fade(g, 1 - e5, () => q.say('a', x0 + A / 2, y0 + A / 2, C.gold2, 30)); });
    fade(g, e5, () => [0, 1, 2, 3].forEach(i => { const x = x0 + (i % 2) * c, y = y0 + (i > 1 ? c : 0); box(g, x + 3, y + 3, c - 6, c - 6, GN, C.green, 2.4); q.say('c', x + c / 2, y + c / 2, C.green, 24); }));
    if (go > 0) { const bx = mix(xb, x0 + 28, e), by = mix(y0 + A - B, yb, e); box(g, bx, by, B, B, BL, C.blue, 3); q.say('b', bx + B / 2, by + B / 2, C.blue, 27); fade(g, e, () => q.say('=', 290, yb + B / 2, C.ink, 34)); [0, 1].forEach(i => { const x = mix(x0 + i * c, xb + i * (c + 16), e), y = mix(y0, yb + B - c, e); box(g, x + 3, y + 3, c - 6, c - 6, GN, C.green, 2.4); q.say('c', x + c / 2, y + c / 2, C.green, 24); }); }
  }
  const CX = 600, CS = 42, CY0 = 120, PIN = [[0, 0, 4, 3, GO, 'gold'], [4, 0, 3, 4, BL, 'blue'], [3, 4, 4, 3, GN, 'green'], [0, 3, 3, 4, 'rgba(201,180,255,.3)', 'violet']];
  const card = (x, y, s) => [{ t: 'rect', x, y, w: 120, h: 150, col: 'ink', fill: 'rgba(240,244,232,.1)' }, T(x + 60, y + 76, s, null, 'gold2', 46, 'c')];

  BVL.add('oly-proof-t1', {
    title: 'What a proof is',
    intro: 'A rule that makes forty primes in a row, and then breaks. Examples can tell you what to believe, but not why it is true. Direct proof, contradiction, counterexamples and cases: how to settle every number at once.',
    chapters: [
      { t: 'Forty in a row', sub: 'Why checking is never enough', s: [
        fx('A machine that makes primes',
          "Here's a machine that makes primes. Take a number, square it, add the number, and add forty one. Nought gives forty one, which is prime. One gives forty three: prime. Keep going, and every single one's prime, forty times in a row. Would you bet on the next? Here's what happens at forty. Forty rows of forty one, and then another forty one. That's a perfect square: forty one by forty one. So much for the pattern.",
          [T(650, 150, '$n^2+n+41$', 1, 'gold', 29), T(650, 210, '$40\\times41+41$', 7, 'ink', 23), T(790, 513, '$41\\times41$', 8, 'red', 22, 'c')],
          (g, q) => { const { at, on, C } = q, w = 67, h = 62, k = at(2) < 0 ? 0 : at(3) < 0 ? 1 : at(4) < 0 ? 2 : Math.min(40, 2 + Math.floor(at(4) / .1));
            fade(g, on(0), () => { for (let i = 0; i < 40; i++) { const x = 60 + (i % 8) * w, y = 106 + Math.floor(i / 8) * h, lit = i < k; box(g, x + 2, y + 2, w - 4, h - 4, lit ? 'rgba(159,224,182,.2)' : 'rgba(240,244,232,.05)', lit ? 'rgba(159,224,182,.6)' : 'rgba(228,238,178,.18)', 1.4); q.say(String(i), x + 9, y + 14, C.dim, 14, 'left'); if (lit) q.say(String(i * i + i + 41), x + w / 2, y + 37, C.ink, 20); } });
            fade(g, on(6), () => { box(g, 62, 424, 130, 74, 'rgba(255,138,122,.2)', C.red, 2.6); q.say('40', 74, 441, C.dim, 16, 'left'); q.say('1681', 127, 467, C.ink, 27); });
            const s = 6, x0 = 667, y0 = 248; fade(g, on(7), () => { const r = cl(at(7) / 1.4) * 40, e = ease((at(7) - 1.6) / .9); box(g, x0, y0, 41 * s, r * s, BL); g.strokeStyle = 'rgba(10,25,20,.55)'; g.lineWidth = .8; g.beginPath(); for (let i = 0; i <= 41; i++) { g.moveTo(x0 + i * s, y0); g.lineTo(x0 + i * s, y0 + r * s); if (i <= r) { g.moveTo(x0, y0 + i * s); g.lineTo(x0 + 41 * s, y0 + i * s); } } g.stroke(); if (e > 0) fade(g, e, () => box(g, x0 + (1 - e) * 40, y0 + 40 * s, 41 * s, s, C.rose)); fade(g, on(8), () => box(g, x0 - 2, y0 - 2, 41 * s + 4, 41 * s + 4, null, C.red, 3)); }); }),
        fx("Polya's walk",
          "It gets worse. In nineteen nineteen, George Polya took a walk along the whole numbers, on paper. Ten is two times five, two prime factors, an even count: step up. Eight is two times two times two, an odd count: step down. And he noticed that after the first step, the walk never climbs above nought. Every number that anybody could try agreed with him. The first one that doesn't is over nine hundred million. So examples tell you what to believe. A proof tells you why it's true.",
          [T(90, 125, 'height of the walk', 1, 'dim', 18), T(905, 190, 'steps', 1, 'dim', 18, 'r'), T(300, 420, '$10 = 2\\cdot5$: up', 2, 'green', 21), T(300, 460, '$8 = 2\\cdot2\\cdot2$: down', 3, 'rose', 21), T(905, 440, 'first above $0$:', 6, 'dim', 19, 'r'), T(905, 480, '$906\\,150\\,257$', 6, 'red', 28, 'r')],
          (g, q) => { const { at, on, C, K } = q, Y0 = 168, n = at(1) < 0 ? 0 : 2 + cl(at(1) / 22) * (NW - 2), X = i => 90 + i / NW * 810, lo = Math.min(...WALK), Y = v => Y0 + v / lo * 210; fade(g, on(.5), () => { K.line(g, 90, Y0, 905, Y0, C.lime, 2.4); K.line(g, 90, Y0 - 25, 90, 400, C.axis, 1.8); q.say('0', 74, Y0, C.dim, 18); });
            if (n > 1) { g.strokeStyle = C.gold; g.lineWidth = 1.8; g.lineJoin = 'round'; g.beginPath(); for (let i = 1; i <= n; i++) i > 1 ? g.lineTo(X(i), Y(WALK[i])) : g.moveTo(X(1), Y(WALK[1])); g.stroke(); const e = Math.floor(n); K.dot(g, X(e), Y(WALK[e]), 6, C.gold2); } }),
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Say what a claim promises, and how to kill it', 'Write a direct proof', 'Assume the opposite and make it collapse', 'Sort every number into a few cases', 'Turn rough work into a proof that stands'],
          n: "So today you'll learn to settle every number at once. Four ways of doing it will take you a very long way." },
      ] },

      { t: 'What a claim promises', sub: 'Arrows, and how to break them', s: [
        fx('Two rings',
          "Most theorems are a promise: if P, then Q. If it's a square, then it has four equal sides. So put everything with four equal sides in one ring, and the squares in a smaller ring inside it. Does it work the other way round? Lean the square over. Still four equal sides, but it isn't a square. That's a counterexample, and one's enough to kill a claim.",
          [T(320, 128, 'four equal sides', 2, 'blue', 20, 'c'), T(250, 222, 'squares', 2, 'gold', 20, 'c'), T(655, 190, '$P \\Rightarrow Q$', 0, 'ink', 29), T(655, 232, 'the promise: true', 1, 'lime', 20), T(655, 340, '$Q \\Rightarrow P$', 3, 'ink', 29), T(655, 382, 'the converse: false', 5, 'red', 20)],
          (g, q) => rings(g, q, ease((q.at(4) - .1) / 1.4), ease((q.at(4) - .5) / 1.6), 0, [q.on(2), q.on(2.6), q.on(1)])),
        fx('Now look outside',
          "Here's the leaning one again. Stretch it, till it drops out of the big ring. No longer four equal sides, so it can't be a square. That way round always works. It's called the contrapositive, and it's the same promise, seen from the outside. So if one of them's hard to prove, prove the other.",
          [T(320, 128, 'four equal sides', 0, 'blue', 20, 'c'), T(250, 222, 'squares', 0, 'gold', 20, 'c'), T(655, 190, '$P \\Rightarrow Q$', 0, 'ink', 29), T(655, 300, 'not $Q \\Rightarrow$ not $P$', 3, 'lime', 29), T(655, 342, 'the contrapositive', 4, 'lime', 20), T(655, 405, 'both true or both false', 4.5, 'dim', 19)],
          (g, q) => rings(g, q, 1, 1, ease((q.at(1) - .2) / 2.2), [1, 1, 1])),
        { k: 'q', q: 'Letter on one side, number on the other. Claim: behind every vowel is an even number. Which cards must you turn?', qn: "Four cards, each with a letter on one side and a number on the other. The claim is: if there's a vowel on one side, there's an even number on the other. Which cards must you turn over?",
          o: ['E only', 'E and 4', 'E and 7', 'All four'], c: 2, a: 'E and 7',
          fig: [...card(610, 120, '$\\text{E}$'), ...card(770, 120, '$\\text{K}$'), ...card(610, 300, '$4$'), ...card(770, 300, '$7$')],
          w: ['E is a vowel: an odd number behind it would kill the claim', '7 is odd: a vowel behind it would kill the claim too', 'The claim promises nothing about K, and nothing about what is behind a 4'],
          an: "E and seven. Seven isn't even, so there mustn't be a vowel behind it: that's the contrapositive. Most people say four. But whatever's behind the four, the claim survives, because it never said that even numbers need vowels." },
      ] },

      { t: 'Walk straight there', sub: 'Direct proof', s: [
        fx('Every odd number at once',
          "So how do you prove something about every number at once? Start by saying what the words mean. An odd number is some pairs, and one left over: two a plus one. Here's another: two b plus one, with a new letter, because nobody said they were equal. Now push them together. The two left over make a pair of their own. So it's all pairs: twice a plus b plus one, and that's even. And I never said how many pairs there were. So that's every odd number there is, done.",
          [T(95, 150, '$2a+1$', 2, 'gold', 25), T(95, 290, '$2b+1$', 3, 'blue', 25), T(95, 430, '$(2a+1)+(2b+1)$', 4, 'ink', 21), T(95, 485, '$= 2(a+b+1)$', 6, 'lime', 27)],
          (g, q) => { const { at, on, C, K } = q, k = ease((at(4) - .2) / 1.6), j = ease((at(5) - .1) / .9), s = 46, dots = (n, x0, y0, c, e, lone) => { for (let i = 0; i < n; i++) for (let r = 0; r < 2; r++) { const a = cl(e * (n + 2) - i); fade(g, a, () => K.dot(g, x0 + i * s, y0 + r * s, 15, c)); } fade(g, cl(e * 2 - 1), () => K.dot(g, lone[0], lone[1], 15, C.rose)); };
            const yA = mix(128, 410, k), yB = mix(268, 410, k), xA = mix(320, 450, k), xB = mix(320, 450 + 6 * s, k), e1 = cl(at(2) / 1.2), e2 = cl(at(3) / 1.2); dots(5, xA, yA, C.gold, e1, [xA + 5 * s, yA]); dots(3, xB, yB, C.blue, e2, [xB + 3 * s * (1 - j) + (-1 * s) * j, mix(yB, yB + s, j)]); fade(g, j, () => box(g, 450 + 5 * s - 23, 410 - 23, 46, 92, null, C.rose, 2.6)); }),
        { k: 'draw', h: 'A picture is not a proof, but a sentence is',
          n: "Add up the odd numbers from one, and you keep getting squares. Four. Nine. Sixteen. Why? Because each new one wraps round the square you've got: another row, another column, and one in the corner. Now, the picture isn't the proof, because it stops at six. The sentence is. It works for a square of any size.",
          items: [{ t: 'gnomon', n: 6, per: 1.1, cx: 250, cy: 300, s: 58, at: 0 }, T(450, 180, '$1+3+5+\\cdots+(2n-1) = n^2$', 1, 'lime', 23), T(450, 275, 'the new layer:', 5, 'dim', 20), T(450, 325, '$(n-1)+(n-1)+1 = 2n-1$', 5, 'gold', 23), T(450, 410, 'true for every $n$', 8, 'ink', 22)] },
        { k: 'calc', h: 'Odd squares', q: 'Prove that the square of an odd number always leaves remainder $1$ when you divide it by $8$.', qn: 'Prove that the square of an odd number always leaves one over, when you divide it by eight.',
          fig: [{ t: 'board', n: 7, m: 7, s: CS, cx: CX + 3.5 * CS, cy: CY0 + 3.5 * CS }, ...PIN.map(([x, y, w, h, f, c]) => S({ t: 'rect', x: CX + x * CS + 3, y: CY0 + y * CS + 3, w: w * CS - 6, h: h * CS - 6, col: c, fill: f, lw: 3 }, 1)), S({ t: 'circle', x: CX + 3.5 * CS, y: CY0 + 3.5 * CS, r: 13, fill: 'rose', col: 'rose' }, 1), S(T(CX + 2 * CS, 445, '$k = 3$: four blocks, $3$ by $4$', null, 'dim', 18), 1)].map(o => o.s && o.s[0] === '$' && o.t === 'text' ? Object.assign(o, { x: CX + 3.5 * CS, al: 'c' }) : o),
          steps: [
            { s: 'Let $n = 2k+1$, with $k$ a whole number', why: 'say what odd means', n: 'Say what odd means. Two k plus one.' },
            { s: '$n^2 = 4k^2+4k+1 = 4k(k+1)+1$', why: 'four blocks, $k$ by $k+1$, and the middle', n: 'Square it, and take out four k. You can see it on the right: four blocks, each k by k plus one, going round one in the middle.' },
            { s: '$k(k+1)$ is even', why: 'of two neighbours, one is even', n: 'Now, k and k plus one are neighbours. One of them is even, so each block is an even number.' },
            { s: '$n^2 = 8m+1$', why: 'four times an even number is a multiple of $8$', n: 'Four times an even number is a multiple of eight, and there is the one left over. Every odd square there will ever be.' } ] },
        { k: 'q', q: 'What is the largest whole number that divides $n(n+1)(n+2)(n+3)$ for every whole number $n$?', qn: "Multiply any four whole numbers in a row. What's the largest number that's certain to divide the answer?",
          o: ['$6$', '$12$', '$24$', '$48$'], c: 2, a: '$24$',
          w: ['Two of the four are even, and one of those is a multiple of $4$: that gives $8$', 'One of any three in a row is a multiple of $3$, and $8\\cdot3 = 24$', 'Nothing bigger works: $1\\cdot2\\cdot3\\cdot4 = 24$'],
          an: "Twenty four. Two of them are even, and one of those is a multiple of four, which makes eight. One's a multiple of three. So twenty four always works. And nothing bigger can, because one, two, three, four only gives you twenty four. Twelve forgets that second even number." },
      ] },

      { t: 'Assume the opposite', sub: 'Contradiction', s: [
        fx('Suppose root two is a fraction',
          "How do you prove that something can't exist? Suppose it does, and watch it break. Say root two is a fraction, a over b, in lowest terms. Square it: one big square has the area of two smaller ones. So a squared is even. Then a has to be even too, because odd numbers have odd squares. That's the contrapositive, earning its keep.",
          [T(690, 160, '$\\sqrt2 = \\dfrac ab$', 2, 'ink', 26), T(690, 215, 'lowest terms', 2.6, 'rose', 20), T(690, 285, '$a^2 = 2b^2$', 3, 'gold', 26), T(690, 350, '$a$ is even', 5, 'gold', 24)],
          (g, q) => roots(g, q, q.on(3), 0, 0)),
        fx('Root two breaks',
          "So cut the big square into four, each with a whole number side, c. Four of these match two of those. So two of these match one of those. But that's the picture we started with, one size down. So now b has to be even as well. Both even? We said lowest terms. So there never was such a fraction.",
          [T(690, 150, '$a = 2c$', 0, 'green', 26), T(690, 215, '$4c^2 = 2b^2$', 1, 'ink', 26), T(690, 280, '$b^2 = 2c^2$', 2, 'blue', 26), T(690, 345, '$b$ is even', 4, 'blue', 24), T(690, 425, 'not lowest!', 6, 'red', 24)],
          (g, q) => roots(g, q, 1, q.on(0.3), q.at(2) - .2)),
        { k: 'calc', h: 'Test the proof on something false', q: 'Prove that $\\sqrt3$ is not a fraction. Then find where the same proof breaks for $\\sqrt4$.', qn: 'Prove that root three is not a fraction. Then find the exact line where the same proof breaks for root four, which is two.',
          steps: [
            { s: 'Suppose $\\sqrt3 = \\dfrac ab$ in lowest terms', why: 'say it out loud: this is what will die', n: 'Write the assumption down in full, with the words lowest terms. Without them, there is nothing to contradict.' },
            { s: '$a^2 = 3b^2$, so $3$ divides $a^2$, so $3$ divides $a$', why: '$3$ is prime', n: 'Three divides a squared. And three is prime, so if it divides a times a, it divides a.' },
            { s: '$a = 3c$ gives $b^2 = 3c^2$, so $3$ divides $b$', why: 'the same step again', n: 'Put a equal to three c, and you get b squared is three c squared. So three divides b as well. That contradicts lowest terms.' },
            { s: 'For $\\sqrt4$: $4$ divides $a^2$ does not give $4$ divides $a$', why: '$a = 2$: $4$ divides $4$, but not $2$', n: 'And root four? Four divides two squared, but it does not divide two. So it breaks right there, and it should. If your proof also proves something false, it has a hole in it.' } ] },
        fx('The list is never complete',
          "Do the primes ever run out? Suppose they do, and here's your whole list: two, three, five. Multiply them together, and add one. That's thirty one. Share it out in twos, and there's one left over. In threes, one left over. In fives, one left over. Of course there is: you added it. So whatever prime divides thirty one, it isn't on your list. And you can do that to any list, however long.",
          [T(60, 130, '$2\\cdot3\\cdot5+1 = 31$', 2, 'gold', 26), T(60, 480, '$p_1\\,p_2\\cdots p_k+1$: one left over, for every $p$ on the list', 9, 'lime', 23)],
          (g, q) => { const { at, on, C } = q, s = 26.5; [[2, 4, C.blue, BL], [3, 5, C.green, GN], [5, 6, C.gold, GO]].forEach(([p, a, c, f], r) => { const y = 180 + r * 92, e = cl((at(a) - .1) / 1.8), b = r ? on(a) : on(3); fade(g, b, () => { for (let i = 0; i < 31; i++) { const gr = Math.floor(i / p), done = i < e * 32, gap = ease(e * 1.2) * (gr * 52 / Math.ceil(30 / p)), x = 64 + i * s + gap * .96; box(g, x + 1.5, y, s - 3, 42, i === 30 && done ? RS : done ? f : 'rgba(240,244,232,.07)', i === 30 && done ? C.rose : done ? c : 'rgba(228,238,178,.3)', 1.8); } }); if (on(a) > 0) fade(g, on(a), () => q.say(`in ${p}s: ${30 / p} lots, and 1`, 64, y + 61, c, 18, 'left')); }); }),
        { k: 'tip', warn: true, h: "Don't say it's prime", wrong: 'Multiply the primes, add one, and you get a new prime.', p: '$2\\cdot3\\cdot5\\cdot7\\cdot11\\cdot13+1 = 30031 = 59\\cdot509$. Not prime, but $59$ and $509$ are not on the list. Its factors are new. That is all the proof says.',
          n: "Careful, though. People love to say that the new number is a prime. Not always. Use the first six primes, and you get fifty nine times five hundred and nine. Those factors are new, and that's all you need.", strikeAt: 2 },
        { k: 'q', q: 'You want to prove by contradiction: "every student passed at least one exam". What do you assume?', qn: 'You want to prove, by contradiction, that every student passed at least one exam. What do you assume?',
          o: ['No student passed any exam', 'Every student failed some exam', 'Some student failed every exam', 'Some student failed some exam'], c: 2, a: 'Some student failed every exam',
          w: ['"Every" turns into "some", and "at least one" turns into "none"', 'One student like that is enough to break the claim', 'D is too weak: failing one exam and passing another is allowed. A is too strong'],
          an: "Some student failed every exam. To break an every, you only need one. But that one has to have passed nothing. D doesn't break the claim at all, and A assumes far too much." },
        { k: 'tip', oly: true, h: 'A proof that keeps a secret', p: 'Can an irrational number to an irrational power be a fraction? Let $x = \\sqrt2^{\\sqrt2}$. If $x$ is a fraction, yes. If it is not, then $x^{\\sqrt2} = \\sqrt2^{\\,2} = 2$, so yes.',
          n: "Here's a famous one. Can an irrational number, to an irrational power, come out as a fraction? Try root two to the root two. If that's a fraction, you're done. If it isn't, raise it to the root two again, and out comes two. So it's yes either way. And the proof never tells you which way it was." },
      ] },

      { t: 'A few boxes for every number', sub: 'Cases and remainders', s: [
        fx('Four columns hold everything',
          "There are infinitely many numbers, but you can choose to see only a few kinds. Divide by four, and every number lands in one of four columns. Now light up the squares. Two columns are empty. Always? Well, take an even number, two k. Its square's four k squared, so nothing's left. And an odd one leaves one, as you've just proved. Those are all the cases there are. So no square ever leaves two or three.",
          [T(590, 170, 'remainders of squares:', 2, 'dim', 20), T(590, 245, '$(2k)^2 = 4k^2$', 6, 'gold', 25), T(855, 245, '$0$', 6, 'lime', 27), T(590, 305, '$(2k+1)^2$', 7, 'gold', 25), T(855, 305, '$1$', 7, 'lime', 27), T(590, 400, 'never $2$, never $3$', 9, 'red', 25)],
          (g, q) => { const { at, on, C, K } = q, w = 112, h = 50, x0 = 70, y0 = 148; ['0', '1', '2', '3'].forEach((s, c) => fade(g, on(1), () => { q.say('left: ' + s, x0 + (c + .5) * w, 124, c < 2 ? C.lime : C.dim, 19); box(g, x0 + c * w + 3, y0 - 4, w - 6, h * 7 + 4, c > 1 && at(9) > 0 ? 'rgba(255,138,122,.13)' : 'rgba(240,244,232,.05)', c > 1 && at(9) > 0 ? C.red : 'rgba(228,238,178,.25)', 1.8); }));
            for (let i = 0; i < 28; i++) { const e = ease((at(1) - .5 - i * .09) / .5); if (e <= 0) continue; const X = x0 + (i % 4 + .5) * w, Y = y0 + (Math.floor(i / 4) + .5) * h - 2, r = Math.round(Math.sqrt(i)), sq = r * r === i, l = sq ? cl((at(2) - .2 - r * .35) / .4) : 0; fade(g, e, () => { if (l > 0) fade(g, l, () => K.dot(g, X, Y, 23, C.gold)); q.say(String(i), X, mix(Y - 60, Y, e) + 1, l > .5 ? '#13251f' : C.ink, 21); }); } }),
        { k: 'draw', h: 'An equation with no solution',
          n: "So can two squares add up to four thousand and three? You could search all night. Or just add the remainders. Nought or one, plus nought or one, makes nought, one or two. But four thousand and three leaves three. So no, never. And nobody had to search for anything.",
          items: [T(100, 145, '$x^2+y^2 = 4003$', 0, 'gold', 31), T(250, 245, '$x^2$ leaves', 2, 'dim', 20, 'c'), T(205, 285, '$0$', 2, 'ink', 24, 'c'), T(295, 285, '$1$', 2, 'ink', 24, 'c'), T(140, 400, '$y^2$', 2, 'dim', 20, 'r'), T(140, 428, 'leaves', 2, 'dim', 20, 'r', { y: 432 }), { t: 'cells', x: 160, y: 310, cell: 90, rows: [[0, 1], [1, 2]], cols: [['green', 'gold'], ['gold', 'blue']], px: 34, at: 3 }, T(520, 270, 'two squares leave $0$, $1$ or $2$', 3, 'ink', 23), T(520, 340, '$4003 = 4\\cdot1000+3$', 4, 'ink', 25), T(520, 420, 'no whole numbers work', 5, 'red', 25)] },
        { k: 'q', q: '$3$, $5$ and $7$ are all prime. How many more times does $p,\\ p+2,\\ p+4$ give three primes?', qn: 'Three, five and seven are all prime. How many more times do you get three primes, each two more than the last?',
          o: ['Never', 'Once more', 'Infinitely often', 'Nobody knows'], c: 0, a: 'Never',
          w: ['Divide $p$ by $3$. Remainder $1$: then $3$ divides $p+2$', 'Remainder $2$: then $3$ divides $p+4$. So $p$ itself must be a multiple of $3$', 'The only prime like that is $3$. For pairs $p,\\ p+2$ it is true that nobody knows'],
          an: "Never. Look at remainders by three. If p leaves one, then p plus two's a multiple of three. If it leaves two, p plus four is. So p has to be a multiple of three, and only three itself is prime. With just two primes, nobody knows, so that was a good trap." },
        { k: 'calc', h: 'Pick the right boxes', q: 'Prove that $x^2+y^2+z^2 = 8007$ has no solution in whole numbers.', qn: 'Prove that three squares can never add up to eight thousand and seven.',
          steps: [
            { s: 'By $4$: $8007$ leaves $3$, and $1+1+1 = 3$', why: 'no contradiction, so $4$ is the wrong tool', n: 'Try four first. It leaves three, and three odd squares leave three as well. So nothing breaks. That is not a proof of anything. It just means change the boxes.' },
            { s: 'By $8$: squares leave only $0$, $1$ or $4$', why: 'odd: $1$. Even: $4k^2$, so $0$ or $4$', n: 'Try eight. Odd squares leave one, you proved that. Even squares are four k squared, so they leave nought or four.' },
            { s: '$8007 = 8\\cdot1000+7$', why: 'so the three must make $7$', n: 'And our number leaves seven.' },
            { s: 'No $4$: $0$ to $3$. One $4$: $4, 5, 6$. Two: $0, 1$. Three: $4$', why: 'count the fours: these are all the cases', n: 'Now count the fours. None: at most three. One: four, five or six. Two make eight, so nought or one. Three make twelve, which leaves four.' },
            { s: '$7$ never comes up, so there is no solution', why: 'every case is closed', n: 'Seven never turns up. So it cannot be done.' } ] },
      ] },

      { t: 'Think backwards, write forwards', sub: 'Making it stand', s: [
        fx('Turn your scrap paper round',
          "One more habit. Show that the average of a and b is never below the root of their product. In a half circle on a plus b, the average's the radius, and the root's this height. So you can see it's true. To prove it, go backwards on scrap paper, till you hit something nobody can argue with: a square is never negative. Then turn round, and write it out forwards, starting there. If you hand in the scrap, you've started from the thing you were meant to prove.",
          [T(590, 150, '$\\dfrac{a+b}2 \\ge \\sqrt{ab}$', 1, 'gold', 26), T(590, 248, '$a-2\\sqrt{ab}+b \\ge 0$', 4.3, 'ink', 24), T(590, 340, '$(\\sqrt a-\\sqrt b)^2 \\ge 0$', 4.6, 'lime', 25), T(590, 420, 'down: scrap paper', 4.3, 'dim', 19), T(590, 455, 'up: the proof', 5, 'lime', 20), T(590, 490, 'equal only when $a = b$', 6, 'dim', 19)],
          (g, q) => { const { t, at, on, C, K } = q, X = 290, Y = 410, R = 205, a = R * (1 + .5 * Math.cos(.55 * Math.max(0, at(2)) + .8)), b = 2 * R - a, h = Math.sqrt(a * b), x = X - R + a; fade(g, on(1.5), () => { g.strokeStyle = C.ink; g.lineWidth = 3; g.beginPath(); g.arc(X, Y, R, PI, 2 * PI); g.stroke(); K.line(g, X - R, Y, x, Y, C.violet, 6); K.line(g, x, Y, X + R, Y, C.green, 6); q.say('a', X - R + a / 2, Y + 28, C.violet, 25); q.say('b', x + b / 2, Y + 28, C.green, 25); });
            fade(g, on(2), () => { K.line(g, X, Y, X, Y - R, C.gold, 4.5); q.say('average', X - 10, Y - R - 20, C.gold, 20); K.line(g, x, Y, x, Y - h, C.blue, 4.5); K.dot(g, x, Y - h, 7, C.blue); });
            fade(g, on(2.5), () => q.say('root', x + (x > X ? 40 : -40), Y - h / 2, C.blue, 20)); if (at(4.2) > 0) K.arrow(g, 560, 150, 560, 335, C.dim, 3, ease(at(4.2) / 1.6), 13); if (at(5) > 0) K.arrow(g, 905, 340, 905, 155, C.lime, 5, ease(at(5) / 1.6), 17); }),
        { k: 'q', q: 'A student writes: "$-1 = 1$. Square both sides: $1 = 1$. That is true, so $-1 = 1$." What went wrong?', qn: 'A student writes: minus one equals one. Square both sides, and one equals one. That is true, so minus one equals one. What went wrong?',
          o: ['You may not square both sides', 'It starts from what it wants to prove', '$1 = 1$ is not a real result', 'It needs letters, not numbers'], c: 1, a: 'It starts from what it wants to prove',
          w: ['The arrow runs from $-1 = 1$ to $1 = 1$, and never back', 'False things can lead to true ones: $P \\Rightarrow Q$ says nothing when $P$ is false', 'Squaring is allowed, but it cannot be undone: that is why the way back fails'],
          an: "It starts from what it wants to prove. Squaring's allowed, and every step is true. But the arrow only goes one way, and a false start can still end somewhere true. So finishing at one equals one proves nothing." },
        { k: 'tip', h: 'Two sentences carry the marks', p: 'First: "Let $n$ be odd, so $n = 2k+1$ for some whole number $k$." Last: what you have shown. In a contradiction, name exactly what was contradicted.',
          n: "When you write one up, two sentences earn the most. The first says what you're given, in symbols. The last says what you've shown. And in a contradiction, name the thing that broke." },
        { k: 'xq', ctx: 'In (a) and (b), $25$ whole numbers add up to $2024$.', ctxn: 'In the first two parts, twenty five whole numbers add up to two thousand and twenty four.',
          parts: [
            { q: 'Prove that they are not all odd.', m: 2, a: ['M1 suppose they are: $25$ odd numbers have an odd sum', 'A1 $2024$ is even: contradiction'], an: 'Suppose they are all odd. Pair up twenty four of them: every pair is even, and there is one odd number left. So the sum is odd. But two thousand and twenty four is even.' },
            { q: 'Prove that one of them is at least $81$.', qn: 'Prove that one of them is at least eighty one.', m: 2, a: ['M1 suppose every one is at most $80$', 'A1 the sum is at most $25\\cdot80 = 2000 < 2024$: contradiction'], an: 'Suppose not. Then every one is at most eighty, and twenty five eighties only make two thousand. That is not enough.' },
            { q: 'Prove that $\\sqrt2+\\sqrt3$ is irrational. You may use that $\\sqrt6$ is.', qn: 'Prove that root two plus root three is irrational. You may use that root six is.', m: 3, a: ['M1 suppose $\\sqrt2+\\sqrt3 = q$, a fraction, and square', 'M1 $5+2\\sqrt6 = q^2$, so $\\sqrt6 = \\dfrac{q^2-5}2$', 'A1 so $\\sqrt6$ is a fraction: contradiction'], an: 'Suppose it is a fraction, q. Square it: five plus two root six is q squared. So root six is q squared minus five, over two. That is a fraction, and root six is not.' } ] },
        { k: 'sum', p: ['Examples say what to believe; one counterexample kills', '$P \\Rightarrow Q$ is the same as: not $Q \\Rightarrow$ not $P$. The converse is not', 'Direct: write what the words mean, then walk', 'Contradiction: assume the opposite, and name what breaks', 'Cases: a few remainders cover every number'],
          n: "So, forty examples prove nothing, and one counterexample ends it. Write down what the words mean, and walk. If that's stuck, turn the arrow round, or assume the opposite and wait for the crack. If there are too many numbers, sort them into boxes, and check every box. Then write it forwards, so that someone who doubts you has nowhere to go." },
      ] },
    ] });
})();
