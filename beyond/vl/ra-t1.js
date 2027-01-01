// Real Analysis, topic 1 — The real numbers. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: the set or the sequence gold, a lid (upper bound) and its supremum blue, the tolerance lime, what goes wrong red.
(function () {
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k, ease = k => { k = cl(k); return k * k * (3 - 2 * k); }, R2 = Math.SQRT2;
  const T = (x, y, s, at, col, px, al, o) => Object.assign({ t: 'text', x, y, s, at, col, px: px || 21, al }, o);
  const S = (o, step) => Object.assign(o, { step });
  const fx = (h, n, items, d2) => ({ k: 'fx', h, n, items, d2(g, u, t, TT, K) { const at = k => t - BVLCore.uAt(this, k) * this.d; d2(g, { t, at, K, on: (k, d) => ease(at(k) / (d || .9)), C: K.C, arrow: K.arrow, line: K.line, dot: K.dot, say: (s, x, y, c, px, al) => K.label(g, s, x, y, c, px || 20, al || 'center', '600') }); } });
  const fade = (g, a, f) => { if (a <= 0) return; g.save(); g.globalAlpha *= a; f(); g.restore(); };
  const box = (g, x, y, w, h, fill, stroke, lw, dash) => { g.save(); if (fill) { g.fillStyle = fill; g.fillRect(x, y, w, h); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw || 2.6; if (dash) g.setLineDash(dash); g.strokeRect(x, y, w, h); } g.restore(); };
  const clip = (g, x, y, w, h, f) => { g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); f(); g.restore(); };
  // a value that steps to v at sentence k: glide([[k, v], …]), moving for d seconds from the start of each sentence
  const glide = (at, L, d, log) => L.reduce((v, [k, w, dd]) => { const e = ease(at(k) / (dd || d || 1.2)); return log ? Math.exp(mix(Math.log(v), Math.log(w), e)) : mix(v, w, e); }, L[0][1]);
  const gcd = (a, b) => { while (b) [a, b] = [b, a % b]; return a; };
  // the fractions p/q in a window round c, hw wide to each side: small denominators are big dots, and new ones come in as the window shrinks
  function dust(g, K, c, hw, cx, half, y, colour, left) {
    const Q = Math.min(4000, 9 / Math.sqrt(hw));
    for (let q = 1; q <= Q; q++) for (let p = Math.ceil((c - hw) * q); p <= (c + hw) * q; p++) { if (gcd(Math.abs(p), q) !== 1) continue; const d = p / q - c; if (left && d > 0) continue; const z = q * Math.sqrt(hw), r = cl(6 / (z + .35), 1.9, 9); g.globalAlpha = cl((9 - z) / 3) * .95; K.dot(g, cx + d / hw * half, y, r, colour); }
    g.globalAlpha = 1;
  }
  const BL = 'rgba(140,200,255,.16)', GO = 'rgba(232,189,98,.26)', LI = 'rgba(228,238,178,.16)';
  const lids = [2, 3 / 2, 17 / 12, 577 / 408];
  const game = n => 1 + (n % 2 ? -1 : 1) * 1.5 / n;
  const climb = [0]; for (let i = 1; i <= 40; i++) climb.push(1 - .78 * Math.pow(.885, i - 1) * (1 + .1 * Math.sin(i * 2.3)) ); for (let i = 1; i <= 40; i++) climb[i] = Math.max(climb[i], climb[i - 1] + .0008);
  const web = [1]; for (let i = 0; i < 7; i++) web.push(Math.sqrt(2 + web[i]));
  // Bolzano and Weierstrass with sin n: the upper half each time, and one term from each strip, further along each time
  const BW = (() => { const out = []; let lo = -1, n = 0; for (let i = 0; i < 7; i++) { n++; while (Math.sin(n) < lo) n++; out.push([lo, n]); lo = (lo + 1) / 2; } return out; })();
  const LIST = [.62, .21, .39, .31, .348], NEST = [[.05, .5], [.25, .47], [.27, .37], [.32, .365], [.325, .339]];

  BVL.add('ra-t1', {
    title: 'The real numbers',
    intro: 'A curve that crosses the axis without touching it, if fractions are the only numbers you have. What it takes to fill every hole in the line, and how that one promise gives you limits you could never have guessed.',
    chapters: [
      { t: 'The curve that slips through', sub: 'What is missing from the fractions', s: [
        fx('Zoom in on the crossing',
          "Here's the curve y equals x squared minus two. It starts below the axis and ends above it, so it must cross somewhere. Now suppose that fractions are the only numbers there are, and zoom in on the crossing. Seven fifths: just too small. Seventeen twelfths: just too big. Forty one over twenty nine: too small again. And however far you zoom, every fraction misses. The curve gets from below to above, and there's no point on the line where it happens.",
          [T(80, 128, '$y = x^2-2$', 0, 'gold', 24), T(900, 488, 'no fraction has $x^2 = 2$', 6.4, 'rose', 23, 'r')],
          (g, q) => { const { at, on, C, K } = q, y0 = 312, cx = 480, half = 430, hw = glide(at, [[0, 1.55], [2.3, .032, 2.6], [4, .0062, 1.6], [5, .00105, 1.6], [6, 1.1e-5, 5]], 1, true), sx = half / hw, sy = sx / (2 + hw * .56);
            clip(g, 40, 100, 880, 430, () => { K.line(g, 50, y0, 910, y0, C.axis, 2); fade(g, on(2), () => dust(g, K, R2, hw, cx, half, y0, C.blue));
              const P = []; for (let i = -60; i <= 60; i++) { const d = i / 60 * hw; P.push([cx + d * sx, y0 - (2 * R2 * d + d * d) * sy]); } K.poly(g, P, cl(at(0) / 2.2), C.gold, 3.4);
              [[7, 5, 3], [17, 12, 4], [41, 29, 5]].forEach(([a, b, k]) => { const d = (a / b - R2) / hw; if (Math.abs(d) < .97) fade(g, on(k, .5) * cl((.97 - Math.abs(d)) * 12), () => { const x = cx + d * half; K.dot(g, x, y0, 8, C.gold2); q.say(a + '/' + b, x, y0 + (d < 0 ? 34 : -34), C.gold2, 24); }); });
              fade(g, on(6.4), () => { K.dot(g, cx, y0, 9, C.rose, true); }); });
            const z = 1.55 / hw; fade(g, on(2.3), () => q.say('zoom × ' + (z < 10 ? z.toFixed(1) : Math.round(z / (z > 2000 ? 1000 : z > 200 ? 100 : 1)) * (z > 2000 ? 1000 : z > 200 ? 100 : 1)).toLocaleString('en'), 900, 128, C.dim, 21, 'right')); }),
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Find a supremum, and prove it', 'Say what the real numbers have that fractions lack', 'Win the game called "limit"', 'Prove that a sequence has a limit before you know it', 'See why no list holds all the real numbers'],
          n: "The real numbers are what you get when you fill every hole like that one. It takes a single sentence, and today you'll see what it buys." },
      ] },

      { t: 'The lowest lid', sub: 'Upper bounds and the supremum', s: [
        fx('Push the lid down',
          "Take one half, two thirds, three quarters, and so on for ever. Now put a lid on them. One and a half is a lid: nothing pokes out. So is one point two. Push it down as far as it'll go, and it stops at exactly one. Push even a little lower, and look how many stick out. So one is the lowest lid. And notice that one isn't in the set: nothing ever touches it.",
          [T(905, 500, '$n$', 0, 'dim', 20, 'r')],
          (g, q) => { const { at, on, C, K } = q, X = n => 90 + n * 19.6, Y = v => 480 - (v - .4) * 320, L = glide(at, [[0, 1.5], [3, 1.2], [4, 1], [5, .93, .8], [6, 1, .8]], 1.2);
            K.line(g, 84, 480, 905, 480, C.axis, 2); K.line(g, 84, 480, 84, 112, C.axis, 2); [.5, 1, 1.5].forEach(v => { K.line(g, 78, Y(v), 90, Y(v), C.axis, 2); q.say(String(v), 66, Y(v), C.dim, 18, 'right'); });
            fade(g, on(1), () => { box(g, 90, 108, 815, Y(L) - 108, BL); K.line(g, 88, Y(L), 905, Y(L), C.blue, 4.5); q.say('lid: ' + L.toFixed(2), 880, Y(L) - 46, C.blue, 22, 'right'); });
            for (let n = 1; n <= 41; n++) { const a = cl(at(0) * 9 - n + 1), v = n / (n + 1), out = at(1) > 0 && v > L + 1e-9; fade(g, a, () => K.dot(g, X(n), Y(v), out ? 7 : 5.5, out ? C.red : C.gold)); if (n < 4) fade(g, a, () => q.say(n + '/' + (n + 1), X(n) + 12, Y(v) + 20, C.gold2, 17, 'left')); } }),
        { k: 'def', term: 'Supremum, $\\sup A$', text: '$M$ is an **upper bound** of $A$ if $a\\le M$ for every $a\\in A$. The **supremum** is the least upper bound. A maximum is a supremum that belongs to the set. The greatest lower bound is the **infimum**, $\\inf A$.'.replace(/\*\*/g, ''),
          n: "A lid is called an upper bound. The lowest one is the supremum, or sup for short. If it belongs to the set, it's also the maximum. Turn it all upside down, and the highest floor is the infimum." },
        { k: 'eq', h: 'Two jobs for $s = \\sup A$', lines: ['a\\le s\\quad\\text{for every }a\\in A', '\\forall\\varepsilon>0\\;\\;\\exists a\\in A:\\;\\;a>s-\\varepsilon'], box: 1, note: 'It is a lid. And nothing lower is.',
          n: "So there are always two jobs. Show that s is a lid. Then show that nothing lower is: take away any epsilon, however small, and some element sticks out." },
        { k: 'calc', h: 'Both jobs, done properly', q: 'Let $A=\\left\\{\\dfrac n{n+1}: n = 1,2,3,\\dots\\right\\}$. Prove that $\\sup A = 1$. Which is the first element above $0.99$?', qn: 'Prove that the supremum of our set, all the n over n plus one, is one. And which is the first element above nought point nine nine?',
          fig: [{ t: 'graph', x: 630, y: 130, w: 280, h: 320, xr: [90, 110], yr: [0.9885, 0.9915], fns: [{ f: 'x/(x+1)', col: 'gold' }], guides: [{ y: .99, col: 'blue' }], xt: [[90, '90'], [100, '100'], [110, '110']], yt: [[.989, '0.989'], [.99, '0.99'], [.991, '0.991']] }, S({ t: 'circle', x: 770, y: 279.4, r: 7, fill: 'gold2', col: 'gold2' }, 3), S(T(762, 255, '$n=100$', 0, 'gold2', 20, 'r'), 3), T(905, 492, '$n$', 0, 'dim', 18, 'r')],
          steps: [
            { s: '$\\dfrac n{n+1}<1$ for every $n$', why: 'so $1$ is a lid', n: 'First job. The top is smaller than the bottom, so every element is below one. One is a lid.' },
            { s: 'Let $\\varepsilon>0$. Want $1-\\dfrac1{n+1}>1-\\varepsilon$', why: 'rewrite the element', n: "Second job. You hand me an epsilon, and I want an element above one minus epsilon. So write it as one minus one over n plus one." },
            { s: 'True as soon as $n+1>\\dfrac1\\varepsilon$', why: 'such an $n$ exists: nothing lower is a lid', n: "That works as soon as n plus one is bigger than one over epsilon. There's always a number that big, so nothing lower is a lid." },
            { s: '$\\varepsilon = 0.01$: $n+1>100$, so $n = 100$', why: '$99/100$ is $0.99$, not above it', n: "For nought point nought one, n plus one has to beat a hundred. So n is a hundred. Ninety nine only ties." } ] },
        { k: 'q', q: 'Every element of $A$ is less than $7$. What do you know about $\\sup A$?', qn: 'Every element of A is less than seven. What do you know about its supremum?',
          o: ['$\\sup A\\le7$', '$\\sup A<7$', '$\\sup A=7$', '$A$ has no maximum'], c: 0, a: '$\\sup A\\le7$',
          w: ['$7$ is a lid, and the supremum is the lowest lid', 'It can be $7$ itself: take all numbers below $7$', 'It can be less, with a maximum: take $\\{1,2\\}$'],
          an: "At most seven. Seven's a lid, so the lowest lid can't be higher. But it can be seven itself, if A is all the numbers below seven: that rules out B. And the set one, two rules out C and D." },
      ] },

      { t: 'The promise', sub: 'Completeness', s: [
        fx('A set of fractions with no lowest lid',
          "Now look at the fractions whose square is under two. Find the lowest lid, using fractions only. Two will do. Three halves is lower. Seventeen twelfths, lower still. Then five hundred and seventy seven over four hundred and eight. And it never stops: for each fraction that's a lid, there's a lower one. So among the fractions, there is no lowest lid. There's just a hole.",
          [T(90, 372, '$2^2 = 4$', 2, 'blue', 23), T(90, 432, '$\\left(\\frac32\\right)^2 = 2.25$', 3, 'blue', 23), T(480, 372, '$\\left(\\frac{17}{12}\\right)^2 = 2.0069\\ldots$', 4, 'blue', 23), T(480, 432, '$\\left(\\frac{577}{408}\\right)^2 = 2.000006\\ldots$', 5, 'blue', 23), T(90, 490, 'always a lower one, never a lowest', 6, 'rose', 23)],
          (g, q) => { const { at, on, C, K } = q, y = 240, cx = 330, half = 600, hw = glide(at, [[0, .72], [4, .006, 2], [5, 5.2e-6, 2.4]], 1, true);
            clip(g, 50, 105, 860, 240, () => { K.line(g, 50, y, 910, y, C.axis, 2); fade(g, on(0), () => { box(g, 50, y - 26, 280, 52, GO); clip(g, 50, 105, 280, 240, () => dust(g, K, R2, hw, cx, half, y, C.gold, true)); q.say('the set', 180, y - 46, C.gold, 21); });
              lids.forEach((v, i) => { const x = cx + (v - R2) / hw * half; if (x < 930) fade(g, on(i + 2, .6), () => { K.line(g, x, y - 62, x, y + 62, C.blue, 4); q.say(['2', '3/2', '17/12', '577/408'][i], x, y - 80, C.blue, 23); }); });
              fade(g, on(7), () => { K.dot(g, cx, y, 12, C.rose, true); q.say('a hole', cx, y + 50, C.rose, 22); }); }); }),
        { k: 'def', term: 'Completeness', text: 'Every non-empty set of real numbers that has an upper bound has a supremum, and that supremum is a real number.',
          n: "So here's the promise that makes the real numbers real. Every non-empty set with a lid has a lowest lid, and it's on the line. One sentence. All of calculus stands on it." },
        fx('So root two exists',
          "Watch it work. Take the positive numbers whose square is under two. By the promise they've got a supremum: call it s. Suppose the square on s is too small, less than two. Then there's room to push s up a little, and still be under two. But then something in the set is above its own lid. Nonsense. So suppose it's too big. Then pull s down a little, and you've got a lower lid. Nonsense again. So s squared is exactly two.",
          [T(500, 140, '$s=\\sup\\{x>0: x^2<2\\}$', 2, 'gold', 23), T(500, 200, '$s^2<2$: push up by $h=\\frac{2-s^2}5$', 3, 'ink', 21), T(500, 242, '$(s+h)^2 < s^2+5h = 2$', 4, 'gold', 21), T(500, 282, 'in the set, above its lid', 5, 'red', 21), T(500, 344, '$s^2>2$: pull down by $h=\\frac{s^2-2}{2s}$', 7, 'ink', 21), T(500, 386, '$(s-h)^2 > s^2-2sh = 2$', 8, 'gold', 21), T(500, 426, 'a lower lid', 8.6, 'red', 21), T(500, 486, '$s^2 = 2$', 10, 'lime', 30)],
          (g, q) => { const { at, on, C, K } = q, U = 215, x0 = 90, y0 = 490, s = glide(at, [[0, 1.25], [4, 1.3375], [7, 1.55], [8, 1.42], [10, R2]], 1.1), big = R2 * U, ok = at(10) > .6;
            fade(g, on(2), () => { box(g, x0, y0 - s * U, s * U, s * U, ok ? 'rgba(228,238,178,.3)' : GO, ok ? C.lime : C.gold, 3.4); q.say('s', x0 + s * U / 2, y0 + 20, ok ? C.lime : C.gold2, 24); q.say('area ' + (s * s).toFixed(2), x0 + s * U / 2, y0 - s * U / 2, C.ink, 23); });
            fade(g, on(1), () => { box(g, x0, y0 - big, big, big, null, C.blue, 2.6, [8, 7]); q.say('area 2', s > 1.5 ? x0 + s * U + 8 : x0 + big + 8, y0 - 190, C.blue, 20, 'left'); }); }),
        { k: 'q', q: 'Find $\\sup\\{x\\in\\mathbb R: x^2+2x<8\\}$.', qn: 'Find the supremum of all real x for which x squared plus two x is less than eight.',
          o: ['$4$', '$2$', '$8$', 'There is none'], c: 1, a: '$2$',
          w: ['$x^2+2x-8=(x+4)(x-2)<0$, so $-4<x<2$', '$4$ is a sign slip: the roots are $-4$ and $2$', 'The set has no maximum, but it does have a supremum'],
          an: "Two. X plus four, times x minus two, is negative only between minus four and two. A has the signs the wrong way round. And D is thinking of a maximum: there isn't one, but there is a supremum." },
      ] },

      { t: 'Two gifts', sub: 'No number too big, no gap too small', s: [
        fx('No lid on the whole numbers',
          "Do the whole numbers pass every number you can name? Of course. But can you prove it? Suppose they did have a lowest lid, s. Then s minus one is too low to be a lid, so some n is above it. Now add one. That's a whole number, and it's above s. So there is no lid. Turn it upside down: one over n gets below any positive number you like, however small.",
          [T(905, 448, '$\\varepsilon$', 8, 'lime', 24, 'r'), T(545, 140, 'the size of $\\frac1n$', 8, 'gold', 21)],
          (g, q) => { const { at, on, C, K } = q, x = 150, w = 110, h = 52, y0 = 500, top = 6.25, Y = v => y0 - v * h; K.line(g, 80, y0, 420, y0, C.axis, 2);
            for (let i = 1; i <= 7; i++) { const a = i < 7 ? cl(at(0) * 5 - i) * .9 : on(5, .7); fade(g, a, () => { const dy = i < 7 ? 0 : (1 - on(5, .7)) * -40; box(g, x + 2, Y(i) + 2 + dy, w - 4, h - 4, i === 7 ? 'rgba(255,138,122,.3)' : GO, i === 7 ? C.red : C.gold, 2); q.say(i < 6 ? (i < 4 ? String(i) : '…') : i === 6 ? 'n' : 'n + 1', x + w / 2, Y(i) + (i > 5 ? 20 : h / 2) + dy, i === 7 ? C.red : C.gold2, 22); }); }
            fade(g, on(3), () => { K.line(g, 90, Y(top), 400, Y(top), C.blue, 4); q.say('s', 414, Y(top), C.blue, 25, 'left'); }); fade(g, on(4), () => { K.line(g, 90, Y(top - 1), 400, Y(top - 1), C.blue, 2.4, [7, 7]); q.say('s − 1', 414, Y(top - 1), C.blue, 21, 'left'); });
            fade(g, on(8), () => { K.line(g, 540, 500, 905, 500, C.axis, 2); const n = cl(at(8) * 5, 0, 24); for (let i = 1; i <= n; i++) { const v = 330 / i, low = v < 30; box(g, 545 + (i - 1) * 15, 500 - v, 11, v, low ? C.lime : C.gold); } K.line(g, 540, 470, 905, 470, C.lime, 2.4, [7, 7]); }); }),
        fx('Steps too short to jump the gap',
          "Second gift. Pick any two real numbers, as close as you like. There's always a fraction between them. Why? Take steps that are shorter than the gap. The gap's nought point nought three, so one thirty fourth will do. Now walk from nought. You can't jump over the gap, so one of your steps has to land inside. Here it's the forty ninth. Forty nine over thirty four.",
          [T(441, 232, '$\\sqrt2$', 1, 'blue', 22, 'c'), T(655, 232, '$\\sqrt2+0.03$', 1, 'blue', 22, 'c'), T(90, 140, 'steps of $\\frac1{34} = 0.0294$', 5, 'gold', 22), T(905, 140, '$\\sqrt2<\\frac{49}{34}<\\sqrt2+0.03$', 8.2, 'lime', 24, 'r')],
          (g, q) => { const { at, on, C, K } = q, X = v => 441 + (v - R2) * 6833, y = 390; K.line(g, 50, y, 910, y, C.axis, 2.4); fade(g, on(1), () => { box(g, X(R2), y - 130, .03 * 6833, 155, BL); K.line(g, X(R2), y - 130, X(R2), y + 25, C.blue, 3); K.line(g, X(R2 + .03), y - 130, X(R2 + .03), y + 25, C.blue, 3); });
            const k = cl(at(6) / 5.6, 0, 1) * 2, i = Math.floor(k), f = k - i, x = X((47 + i + ease(f * 1.25)) / 34), hop = f < .8 ? Math.sin(Math.PI * cl(f * 1.25)) * 95 : 0; fade(g, on(5), () => { for (let m = 47; m <= 50; m++) { const px = X(m / 34), in_ = m === 49 && at(8) > 0; K.line(g, px, y - 9, px, y + 9, C.gold, 3); q.say(m + '/34', px, y + 58, in_ ? C.lime : C.gold2, in_ ? 30 : 23); } });
            fade(g, on(6), () => K.dot(g, x, y - 12 - hop, 11, at(8) > 0 ? C.lime : C.gold2)); }),
        { k: 'q', q: 'In steps of $\\frac1{101}$, land between $\\pi$ and $\\pi+0.01$. Which numerator do you need? ($101\\pi = 317.30$)', qn: 'In steps of one over a hundred and one, land just past pi, by less than nought point nought one. A hundred and one times pi is three hundred and seventeen point three. Which numerator?',
          o: ['$314$', '$317$', '$318$', '$319$'], c: 2, a: '$\\dfrac{318}{101} = 3.1485$',
          w: ['The first step past $\\pi$: the smallest whole number above $317.30$', '$317/101 = 3.1386$ is still below $\\pi$', '$319/101 = 3.1584$ is past the gap. $314$ belongs to hundredths'],
          an: "Three hundred and eighteen. You want the first step past pi, so go up, not to the nearest. B stops short, and D has left the gap. A would be for steps of a hundredth." },
      ] },

      { t: 'A game for two', sub: 'What a limit really says', s: [
        fx('Closer and closer is not enough',
          "Nought point nine, nought point nine nine, and so on. It gets closer and closer to one. But it also gets closer and closer to five! So that can't be what a limit means.",
          [T(90, 140, '$0.9,\\;0.99,\\;0.999,\\;\\dots$', 0, 'gold', 26), T(480, 490, 'closer to both, so "closer" is not the point', 3, 'rose', 23, 'c')],
          (g, q) => { const { at, on, C, K } = q, X = v => 110 + v * 150, y = 320, n = 1 + cl(at(0) / 1.6, 0, 2) + cl(at(2) / 1.5, 0, 1), v = 1 - Math.pow(10, -n); K.line(g, 60, y, 910, y, C.axis, 2.4); for (let i = 0; i <= 5; i++) { K.line(g, X(i), y - 8, X(i), y + 8, C.axis, 2); q.say(String(i), X(i), y + 32, i === 1 ? C.blue : i === 5 ? C.rose : C.dim, i === 1 || i === 5 ? 26 : 19); }
            const w = X(v); K.dot(g, w, y, 9, C.gold2); fade(g, on(2), () => { K.arrow(g, w + 12, y - 50, X(5), y - 50, C.rose, 2.6); K.line(g, w, y - 12, w, y - 62, C.rose, 1.6, [4, 4]); q.say('distance to 5:  ' + (5 - v).toFixed(4), (w + X(5)) / 2, y - 74, C.rose, 23); }); fade(g, on(1), () => q.say('distance to 1:  ' + (1 - v).toFixed(4), X(1), y + 90, C.blue, 23)); }),
        fx('You name the band, I name the place',
          "Here's what we do mean. It's a game. You name a band round the limit, as thin as you like. I name a place, and from there on, every term has to be inside. You say nought point three? I say six. Nought point one? Sixteen. Nought point nought five? Thirty one. If I've got an answer for every band you can name, I win, and that's a limit.",
          [T(905, 502, '$n$', 0, 'dim', 20, 'r'), T(905, 130, '$1+\\tfrac{1.5(-1)^n}n$', 0, 'gold', 25, 'r')],
          (g, q) => { const { at, on, C, K } = q, X = n => 90 + n * 18, Y = v => 315 - (v - 1) * 230, e = glide(at, [[0, .5], [4, .3], [6, .1], [8, .05]], .8), N = Math.floor(1.5 / e + 1e-9) + 1, show = [5, 7, 9].some((k, i) => at(k) > 0 && at([6, 8, 99][i]) < 0);
            clip(g, 84, 100, 830, 385, () => { fade(g, on(2), () => { box(g, 90, Y(1 + e), 815, 2 * e * 230, LI); K.line(g, 90, Y(1 + e), 905, Y(1 + e), C.lime, 2); K.line(g, 90, Y(1 - e), 905, Y(1 - e), C.lime, 2); }); }); K.line(g, 90, 482, 905, 482, C.axis, 2); K.line(g, 90, 482, 90, 108, C.axis, 2); K.line(g, 90, Y(1), 905, Y(1), C.blue, 1.8, [7, 7]); q.say('1', 76, Y(1), C.blue, 22, 'right');
            for (let n = 2; n <= 44; n++) fade(g, cl(at(0) * 14 - n), () => K.dot(g, X(n), Y(game(n)), 5.5, at(3) > 0 && (at(5) > 0 || at(4) < 0) && Math.abs(game(n) - 1) < e - 1e-9 && n >= N ? C.lime : C.gold));
            if (show) { const k = N; K.line(g, X(k) - 9, 112, X(k) - 9, 482, C.blue, 3); q.say('N = ' + k, X(k) + 2, 455, C.blue, 24, 'left'); } fade(g, on(4), () => q.say('ε = ' + e.toFixed(2), 190, 126, C.lime, 24, 'left')); }),
        { k: 'def', term: '$a_n\\to L$', text: 'For every $\\varepsilon>0$ there is an $N$ such that $|a_n-L|<\\varepsilon$ for all $n\\ge N$.',
          n: "That's the famous definition, word for word. For every epsilon, there's an N, so that from N on, every term is within epsilon of L. Epsilon comes first, and N may depend on it." },
        { k: 'calc', h: 'Play it for real', q: 'Prove from the definition that $\\dfrac{3n+1}{n+2}\\to3$. Which $N$ would you name for $\\varepsilon = 0.01$?', qn: 'Prove from the definition that three n plus one, over n plus two, goes to three. And which N would you name for epsilon nought point nought one?',
          fig: [{ t: 'graph', x: 620, y: 130, w: 290, h: 320, xr: [0, 30], yr: [0, 3], fns: [{ f: '5/(x+2)', col: 'gold' }, { f: '5/x', col: 'dim', dash: [6, 6] }], guides: [{ y: .3, col: 'lime' }], xt: [[10, '10'], [20, '20'], [30, '30']], yt: [[1, '1'], [2, '2'], [3, '3']] }, T(905, 492, '$n$', 0, 'dim', 18, 'r'), S(T(720, 325, '$\\frac5{n+2}$', 0, 'gold', 21, 'r'), 0), S(T(745, 250, '$\\frac5n$: bigger, simpler', 0, 'dim', 19), 1), T(905, 402, '$\\varepsilon$', 0, 'lime', 22, 'r')],
          steps: [
            { s: '$\\left|\\dfrac{3n+1}{n+2}-3\\right| = \\dfrac5{n+2}$', why: 'rough work: how far off are we?', n: 'Rough work first. How far from three are we? Three n plus one, minus three n plus six, leaves five. So the distance is five over n plus two.' },
            { s: '$\\dfrac5{n+2}<\\dfrac5n$', why: 'a bigger number that is easier', n: "I don't need the best N, just one that works. So swap it for five over n: bigger, but simpler." },
            { s: 'Let $\\varepsilon>0$. Choose $N>\\dfrac5\\varepsilon$', why: 'now write it forwards', n: 'Now write it forwards. Let epsilon be positive, and choose N bigger than five over epsilon.' },
            { s: 'For $n\\ge N$: $|a_n-3|<\\dfrac5n\\le\\dfrac5N<\\varepsilon$', why: 'the band is never left again', n: 'From N on, the distance is under five over n, which is at most five over N, which is under epsilon. Done.' },
            { s: '$\\varepsilon=0.01$: $N=501$', why: '$5/0.01=500$', n: 'Five over nought point nought one is five hundred. So name five hundred and one, and you win.' } ] },
        { k: 'tip', h: 'Backwards on the side, forwards on the page', p: 'Find $N$ from the inequality on rough paper. Then start the proof with "Let $\\varepsilon>0$" and let the marker watch $N$ work.',
          n: 'Exam tip. Hunt for N backwards, on rough paper. Then write the proof forwards, from: let epsilon be positive.' },
        { k: 'q', q: 'Every band round $L$, however thin, contains infinitely many terms of the sequence. Does $a_n\\to L$?', qn: 'Every band round L, however thin, contains infinitely many terms of a sequence. Does the sequence go to L?',
          o: ['Yes, always', 'Not necessarily', 'Yes, if it is bounded', 'No, never'], c: 1, a: 'Not necessarily',
          w: ['$(-1)^n$: every band round $1$ holds all the even terms', 'The odd terms keep leaving, so there is no limit', 'It is bounded too, so C fails. And a sequence with limit $L$ fits, so D fails'],
          an: "Not necessarily. Take one, minus one, one, minus one. Every band round one holds infinitely many terms, but the others keep jumping out. That one's bounded, so C fails too. A limit needs all the terms, from some place on." },
      ] },

      { t: 'Limits you cannot see coming', sub: 'Rising, with a lid', s: [
        fx('Rising, with a lid on',
          "What if you've no idea what the limit is? Suppose a sequence only ever goes up, and there's a lid on it. Then it has to settle. Take its lowest lid, s. Go down by epsilon, and some term sticks out. The later ones are higher still, and nothing gets past s. So they're stuck in that strip. Completeness has just handed you a limit.",
          [T(905, 502, '$n$', 1, 'dim', 20, 'r'), T(560, 440, 'rising $+$ bounded $\\Rightarrow$ it converges, to its supremum', 7, 'lime', 23, 'c')],
          (g, q) => { const { at, on, C, K } = q, X = n => 90 + n * 20, Y = v => 480 - v * 330, e = .08; K.line(g, 90, 480, 905, 480, C.axis, 2); K.line(g, 90, 480, 90, 108, C.axis, 2);
            fade(g, on(4), () => { box(g, 90, Y(1), 815, e * 330, LI); K.line(g, 90, Y(1 - e), 905, Y(1 - e), C.lime, 2.2, [7, 7]); q.say('s − ε', 104, Y(1 - e) + 22, C.lime, 21, 'left'); }); const L = glide(at, [[0, 1.1], [3, 1]], 1); fade(g, on(1.5), () => { K.line(g, 90, Y(L), 905, Y(L), C.blue, 4); if (at(3) > 0) q.say('s', 104, Y(1) - 20, C.blue, 26, 'left'); });
            let first = 0; for (let n = 1; n <= 40; n++) { const v = climb[n]; if (!first && v > 1 - e) first = n; const a = cl(at(1) * 11 - n), hot = at(4) > .4 && n === first || at(5) > 0 && first && n > first && at(5) * 16 > n - first; fade(g, a, () => K.dot(g, X(n), Y(v), n === first && at(4) > .4 ? 8 : 5.5, hot ? C.lime : C.gold)); } }),
        fx('Roots inside roots',
          "Start with one. Add two and take the square root. Then do it again, and again. Where's it heading? The curve does the sum, and the straight line sends each answer back in. One point seven three. One point nine three. One point nine eight. It always rises, and it can't get past two, so it does have a limit. Now you're allowed to ask the equation: L squared equals two plus L. So L is two.",
          [T(600, 150, '$a_1=1$, $\\;a_{n+1}=\\sqrt{2+a_n}$', 0, 'gold', 21), T(600, 225, 'rising, and below $2$', 8, 'lime', 22), T(600, 275, 'so it has a limit $L$', 8.5, 'lime', 22), T(600, 345, '$L^2 = 2+L$', 9, 'ink', 25), T(600, 395, '$(L-2)(L+1)=0$', 9.6, 'ink', 25), T(600, 458, '$L=2$', 10, 'lime', 30), T(545, 505, '$a_n$', 0, 'dim', 20, 'r'), T(104, 118, '$a_{n+1}$', 0, 'dim', 20)],
          (g, q) => { const { at, on, C, K } = q, X = v => 95 + v * 175, Y = v => 480 - v * 155; K.line(g, 95, 480, 550, 480, C.axis, 2); K.line(g, 95, 480, 95, 108, C.axis, 2); [1, 2].forEach(v => { q.say(String(v), X(v), 500, C.dim, 18); q.say(String(v), 80, Y(v), C.dim, 18); });
            const P = [], D = [[X(0), Y(0)], [X(2.35), Y(2.35)]]; for (let i = 0; i <= 60; i++) { const v = i / 60 * 2.55; P.push([X(v), Y(Math.sqrt(2 + v))]); } K.poly(g, P, cl(at(4) / 1.5), C.blue, 3); K.poly(g, D, cl((at(4) - 1.2) / 1.2), C.dim, 2.4);
            const W = [[X(1), Y(0)], [X(1), Y(web[1])]]; for (let i = 1; i < 7; i++) W.push([X(web[i]), Y(web[i])], [X(web[i]), Y(web[i + 1])]); const seg = at(8) > 0 ? 6 + at(8) * 4 : at(5) < 0 ? cl(at(0) * 2) * 0 : [5, 6, 7].reduce((s, k) => s + cl(at(k) / 1.1) * 2, 0) - 1 + cl(at(5) * 3); const n = Math.min(W.length - 1, Math.max(0, Math.floor(seg))), f = cl(seg - n); g.save(); g.strokeStyle = C.gold; g.lineWidth = 3; g.beginPath(); g.moveTo(...W[0]); for (let i = 1; i <= n; i++) g.lineTo(...W[i]); let tip = W[n]; if (n < W.length - 1) { tip = [mix(W[n][0], W[n + 1][0], f), mix(W[n][1], W[n + 1][1], f)]; g.lineTo(...tip); } g.stroke(); g.restore(); K.dot(g, tip[0], tip[1], 7, C.gold2);
            fade(g, on(8), () => K.dot(g, X(2), Y(2), 11, C.lime, true)); [5, 6, 7].forEach((k, i) => fade(g, on(k + .1, .4) * (1 - on(i < 2 ? k + 1 : 8.3, .15)), () => q.say(web[i + 1].toFixed(3), 440, 420, C.gold2, 32))); }),
        { k: 'tip', warn: true, h: 'First a limit, then the algebra', wrong: '$a_1=1$, $a_{n+1}=2a_n+1$. Then $L=2L+1$, so the limit is $-1$.',
          p: 'The sequence is $1,3,7,15,\\dots$ It has no limit at all. $L$ may only be used once you have shown that it exists.',
          n: "Here's the trap. Start from one, then double and add one. Solve L equals two L plus one, and the limit is minus one. But it goes one, three, seven, fifteen! There's no limit, so the algebra was about nothing. Show that it exists first.", strikeAt: 3 },
        { k: 'calc', h: 'The falling lids land on root two', q: '$a_1=2$ and $a_{n+1}=\\dfrac12\\left(a_n+\\dfrac2{a_n}\\right)$. Prove that the sequence converges, and find its limit.', qn: 'Start at two. Each new term is the average of the old one, and two over the old one. Prove that it converges, and find the limit.',
          fig: [{ t: 'graph', x: 620, y: 140, w: 290, h: 300, xr: [0, 5.4], yr: [1.3, 2.1], fns: [], guides: [{ y: R2, col: 'blue' }], xt: [[1, '1'], [2, '2'], [3, '3'], [4, '4'], [5, '5']], yt: [[1.5, '1.5'], [2, '2']], pts: [{ x: 1, y: 2, label: '2' }, { x: 2, y: 1.5, label: '3/2' }, { x: 3, y: 17 / 12, label: '17/12' }, { x: 4, y: 577 / 408 }, { x: 5, y: R2 + 1e-9 }] }, T(905, 482, '$n$', 0, 'dim', 18, 'r'), T(640, 418, '$\\sqrt2$', 0, 'blue', 20)],
          steps: [
            { s: '$a_{n+1}^2-2=\\dfrac14\\left(a_n-\\dfrac2{a_n}\\right)^2\\ge0$', why: 'a floor: every term has $a_n^2\\ge2$', n: "Our old lids again. First, a floor. Square the new term, take away two, and you get a perfect square. So no term's square is ever below two." },
            { s: '$a_{n+1}-a_n=\\dfrac{2-a_n^2}{2a_n}\\le0$', why: 'so it never rises', n: 'Next, the direction. New minus old is two minus a n squared, over two a n. The top is never positive. So the sequence falls.' },
            { s: 'Falling, with a floor: it converges, to $L>0$', why: 'turn "rising with a lid" upside down', n: "Falling, with a floor: that's rising with a lid, upside down. So there is a limit, and the floor keeps it positive." },
            { s: '$L=\\dfrac12\\left(L+\\dfrac2L\\right)\\;\\Rightarrow\\;L^2=2$', why: 'now the algebra is allowed', n: 'And now we may use it. L is the average of L and two over L, so L squared is two.' },
            { s: '$L=\\sqrt2$', why: 'the hole, filled', n: "Root two. Every term is a fraction, and the limit isn't. That's the hole we started with, filled." } ] },
      ] },

      { t: 'Halving for ever', sub: 'Bolzano, Weierstrass and Cantor', s: [
        fx('Something always settles',
          "Here's the sine of one, two, three, and so on. It's bounded, but it bounces about for ever. Yet part of it must settle. Cut the strip in half. One of the halves has infinitely many terms in it, so keep that one. Cut again, and carry on. Take one term from each strip, further along each time. The strips shrink to nothing, so the terms you took are squeezed to a limit.",
          [T(905, 512, '$n$', 0, 'dim', 20, 'r'), T(480, 128, 'every bounded sequence has a part that converges', 7, 'lime', 22, 'c')],
          (g, q) => { const { at, on, C, K } = q, last = BW[6][1], X = n => 90 + n / (last + 6) * 815, Y = v => 325 - v * 160, k = at(3) < 0 ? 0 : at(5) < 0 ? cl(at(3) / 1.2) : 1 + cl(at(5) / .8, 0, 5), i = Math.min(5, Math.floor(k)), lo = mix(BW[i][0], BW[i + 1][0], ease(k - i));
            K.line(g, 90, Y(-1) + 12, 905, Y(-1) + 12, C.axis, 2); box(g, 90, Y(1) - 3, 815, Y(lo) - Y(1) + 6, LI, C.lime, 1.8); if (at(3) > 0 && at(4) < .5) K.line(g, 90, Y(0), 905, Y(0), C.lime, 2, [7, 7]); q.say('1', 74, Y(1), C.dim, 18); q.say('−1', 72, Y(-1), C.dim, 18);
            for (let n = 1; n <= last + 5; n++) { const v = Math.sin(n); fade(g, cl(at(0) * 45 - n), () => K.dot(g, X(n), Y(v), 4, v >= lo - 1e-9 ? C.gold : C.dim)); } BW.forEach(([l, n], j) => { const a = ease((at(6) - j * .45) / .5); fade(g, a, () => { K.dot(g, X(n), Y(Math.sin(n)), 9, C.blue); if (j) { const m = BW[j - 1][1]; K.line(g, X(m), Y(Math.sin(m)), X(n), Y(Math.sin(n)), C.blue, 2); } }); }); }),
        { k: 'q', q: 'Which of these sequences must converge?', qn: 'Which of these sequences must converge?',
          o: ['One that is bounded', 'One that rises', 'One whose steps go to $0$', 'One that rises and stays below $10$'], c: 3, a: 'One that rises and stays below $10$',
          w: ['$(-1)^n$ is bounded. $n$ rises', '$\\sqrt n$: the steps go to $0$, and it still goes to infinity', 'Rising with a lid is the theorem. The limit is at most $10$'],
          an: "The one that rises and stays below ten. Bounded alone can jump about. Rising alone can go off to infinity. And C catches a lot of people: the steps of root n go to nought, but root n still gets past everything." },
        fx('No list can hold them',
          "You can write all the fractions in one endless list. Now try that with the real numbers. Suppose somebody hands you such a list. Take a piece of the line that misses the first number. Inside it, a piece that misses the second. Then the third, and so on for ever. By completeness, some point is in all of the pieces. And it isn't on the list, because you dodged every number there. So the fractions have more holes than points.",
          [T(90, 128, 'on the list: $r_1, r_2, r_3, \\dots$', 2, 'red', 21), T(905, 512, 'in every piece, and not on the list', 7, 'lime', 22, 'r')],
          (g, q) => { const { at, on, C, K } = q, X = v => 80 + v * 820 * 1.2 - 20, rows = [170, 232, 294, 356, 418], go = [3, 4, 5, 5.35, 5.7]; rows.forEach((y, i) => { const a = on(go[i], .7), [l, r] = NEST[i]; fade(g, cl(a * 2), () => { K.line(g, 60, y, 905, y, C.axis, 1.6); K.line(g, X(l), y, mix(X(l), X(r), a), y, C.gold, 9); const x = X(LIST[i]); K.line(g, x - 8, y - 8, x + 8, y + 8, C.red, 3.4); K.line(g, x - 8, y + 8, x + 8, y - 8, C.red, 3.4); q.say('r' + '₁₂₃₄₅'[i], x + (i === 1 || i === 3 ? -14 : 20), y - 15, C.red, 20, i === 1 || i === 3 ? 'right' : 'left'); }); if (i) fade(g, a * .5, () => { const [l0, r0] = NEST[i - 1]; K.line(g, X(l0), rows[i - 1], X(l0), y, C.gold, 1.2, [4, 5]); K.line(g, X(r0), rows[i - 1], X(r0), y, C.gold, 1.2, [4, 5]); }); });
            fade(g, on(6), () => { const x = X(.333); K.line(g, x, 150, x, 470, C.lime, 2.4); K.dot(g, x, 478, 9, C.lime); }); }),
        { k: 'tip', more: true, h: 'Testing without the answer', p: 'A sequence is Cauchy if for every $\\varepsilon$ there is an $N$ with $|a_n-a_m|<\\varepsilon$ for all $n,m\\ge N$. In the real numbers, Cauchy and convergent are the same. Among the fractions they are not: $1,\\;1.4,\\;1.41,\\;1.414,\\dots$',
          n: "Going further. Cauchy's test never mentions the limit. It asks whether the terms get close to each other, and stay close. For real numbers, that's the same as having a limit. For fractions it isn't: they can huddle together round a hole." },
      ] },

      { t: 'Your turn to prove it', sub: 'Exam practice', s: [
        { k: 'xq', ctx: '$a_1=1$ and $a_{n+1}=\\sqrt{6+a_n}$.', ctxn: 'A sequence starts at one. Each new term is the square root of six plus the old one.',
          fig: [{ t: 'graph', x: 620, y: 150, w: 290, h: 280, xr: [0, 4], yr: [0, 4], fns: [{ f: 'sqrt(6+x)', col: 'blue' }, { f: 'x', col: 'dim' }], guides: [{ x: 1, y1: 2.6458, col: 'gold' }, { y: 2.6458, x1: 2.6458, col: 'gold' }], xt: [[1, '1']], yt: [] }, T(905, 462, '$a_n$', 0, 'dim', 19, 'r'), T(636, 140, '$a_{n+1}$', 0, 'dim', 19)],
          parts: [
            { q: 'Prove that $a_n<3$ for every $n$.', qn: 'Prove that every term is below three.', m: 2, a: ['B1 $a_1=1<3$', 'M1 if $a_n<3$, then $a_{n+1}<\\sqrt{6+3}=3$'], an: "One is. And if a term is below three, the next is below the root of nine, which is three. So by induction they all are." },
            { q: 'Prove that the sequence rises.', qn: 'Prove that it rises.', m: 2, a: ['M1 $a_{n+1}^2-a_n^2 = 6+a_n-a_n^2=(3-a_n)(2+a_n)$', 'A1 positive by (a), and all terms are positive'], an: 'Compare the squares. Six plus a minus a squared is three minus a, times two plus a. Both are positive, so each term beats the last.' },
            { q: 'Explain why it has a limit, and find it.', qn: 'Explain why it has a limit, and find it.', m: 3, a: ['B1 rising and bounded above, so it converges', 'M1 $L^2=6+L$', 'A1 $L=3$, since $L\\ge1$ rules out $-2$'], w: 'No mark for $L=3$ alone: the reason comes first.', an: "It rises and it's bounded, so it converges: that's a mark. Then L squared is six plus L, so L is three or minus two. Every term is at least one, so it's three." } ] },
        { k: 'sum', p: ['$\\sup A$: a lid, and nothing lower is', 'Completeness: a set with a lid has a lowest one', 'So $\\sqrt2$ exists, and fractions are everywhere', '$a_n\\to L$: for every $\\varepsilon$ an $N$, then all the terms', 'Rising with a lid: it converges. Only then find $L$', 'Bounded: some part converges'],
          n: "So, the supremum is the lowest lid. The real numbers promise that there is one, and that fills the holes. A limit is a game you win with an N for every epsilon. Rising with a lid means there is a limit, and only then may you solve for it. And if it's merely bounded, part of it settles." },
      ] },
    ],
  });
})();
