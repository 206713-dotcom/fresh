// Machine Learning, topic 3: Machines that find their own way. Long board lesson (format: beyond/FORMAT.md §7).
// Colours: values going forwards gold, blame coming back rose, weights violet, hidden neurons blue and lime; the three families rose, green, blue.
(function () {
  const box = (x, y, w, h, xr, yr) => ({ x, y, w, h, xr, yr, X: u => x + (u - xr[0]) / (xr[1] - xr[0]) * w, Y: v => y + h - (v - yr[0]) / (yr[1] - yr[0]) * h });
  const plot = (B, o) => Object.assign({ t: 'graph', x: B.x, y: B.y, w: B.w, h: B.h, xr: B.xr, yr: B.yr, fns: [] }, o);
  const txt = (x, y, s, col, at, o) => Object.assign({ t: 'text', x, y, s, col, at, al: 'c' }, o);
  const disc = (x, y, r, col, at, o) => Object.assign({ t: 'circle', x, y, r, col, fill: col, at }, o);
  const line = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, at, w: 2.4 }, o);
  const arr = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, at }, o);
  const node = (x, y, s, col, at, r, o) => [Object.assign({ t: 'circle', x, y, r: r || 36, col, fill: '#14352c', w: 3, at }, o), txt(x, y, s, col, at, Object.assign({ px: 24 }, o))];

  // the hat made of two bent lines
  const H = box(470, 140, 410, 300, [0, 2.3], [-0.15, 2.3]);
  // hats added up: straight pieces that follow a curve
  const W = box(120, 130, 740, 330, [0, 10], [0, 4]), cur = x => 2 + 1.3 * Math.sin(0.9 * x) + 0.45 * Math.cos(2.1 * x);
  const bits = n => Array.from({ length: n + 1 }, (_, i) => [W.X(10 * i / n), W.Y(cur(10 * i / n))]);
  // the loss as the first weight is moved: (6w - 1)^2
  const V = box(120, 130, 480, 350, [0.1, 0.66], [0, 9]), LO = w => (6 * w - 1) ** 2;
  const DW = '(0.14*exp(-0.22*t))', wx = s => `${V.X(0.5)}${s}${V.w / 0.56}*${DW}`, wy = s => `${V.y + V.h}-${V.h / 9}*(6*(0.5${s}${DW})-1)^2`;
  // three families of points, and k-means run on them
  let sd = 11; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647, blob = (x, y, n, r) => Array.from({ length: n }, () => { const a = 6.283 * rnd(), q = r * Math.sqrt(rnd()); return [x + q * Math.cos(a) * 1.25, y + q * Math.sin(a)]; });
  const PTS = [...blob(230, 220, 13, 75), ...blob(520, 410, 13, 75), ...blob(730, 210, 13, 75)], FAM = ['rose', 'green', 'blue'];
  const near = (p, c) => c.map(q => (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2).reduce((b, v, i, a) => v < a[b] ? i : b, 0);
  const RUN = (() => { let c = [[330, 480], [430, 450], [600, 330]]; const out = [{ c }]; for (let i = 0; i < 8; i++) { const g = PTS.map(p => near(p, c)); c = c.map((q, k) => { const m = PTS.filter((_, j) => g[j] === k); return m.length ? [0, 1].map(d => m.reduce((s, p) => s + p[d], 0) / m.length) : q; }); out.push({ g, c }); if (i && g.join() === out[i].g.join()) break; } return out; })();
  const star = 'M0 -19 L5 -6 L18 -6 L8 3 L12 17 L0 9 L-12 17 L-8 3 L-18 -6 L-5 -6 Z';
  const centre = (k, r, at, until) => { const a = RUN[Math.max(0, r - 1)].c[k], b = RUN[r].c[k]; return { t: 'art', x: `${b[0]}+(${(a[0] - b[0]).toFixed(1)})*exp(-2.2*t)`, y: `${b[1]}+(${(a[1] - b[1]).toFixed(1)})*exp(-2.2*t)`, s: 1.25, at, until, dur: 0.3, paths: [{ d: star, fill: FAM[k], col: 'ink', w: 2.4 }] }; };
  const groups = (r, at, until) => PTS.map((p, i) => disc(p[0], p[1], 9, FAM[RUN[r].g[i]], at, { until, dur: 0.4 }));
  // four points, a turning line and their shadows on it (one unit is 62 px)
  const P4 = [[2, 1], [-2, -1], [1, 2], [-1, -2]], cx = 260, cy = 315, U = 78, TH = '(0.45*t)';
  const sh = p => `(${p[0]}*cos${TH}+(${p[1]})*sin${TH})`;
  const G = box(560, 150, 340, 290, [0, 180], [0, 5]);
  // the same four points beside the worked example
  const ex = 750, ey = 290, eu = 62, E = p => [ex + eu * p[0], ey - eu * p[1]];
  // signals going back through ten layers
  const T = '(1.1*t-10.6*floor(1.1*t/10.6))', LX = i => 130 + 74 * i;

  BVL.add('ml-t3', {
    title: 'Machines that find their own way',
    intro: 'How a network finds out which of its weights to blame, in one sweep back. Then no teacher at all: points that sort themselves into families, and the direction in which data differ most.',
    chapters: [
      { t: 'Whose fault is it?', sub: 'One mistake, many weights', s: [
        { k: 'draw', h: 'The smallest network there is',
          n: 'A number goes in: two. The first weight, a half, turns it into one. The second weight, three, turns that into three. But the right answer was one. So both weights should change. Which one is more to blame, the large one or the small one? Keep your guess. A real network has to ask that about a million weights, after every mistake.',
          items: [
            ...node(150, 290, '$x$', 'gold', 0, 46), txt(150, 215, '2', 'gold2', 0.2, { px: 30 }),
            arr(200, 290, 412, 290, 'violet', 1, { w: 4 }), txt(305, 255, '$w_1 = 0.5$', 'violet', 1, { px: 22 }),
            ...node(465, 290, '$h$', 'blue', 1.3, 46), txt(465, 215, '1', 'gold2', 1.6, { px: 30 }),
            arr(515, 290, 727, 290, 'violet', 2, { w: 7 }), txt(620, 252, '$w_2 = 3$', 'violet', 2, { px: 22 }),
            ...node(780, 290, '$\\hat y$', 'lime', 2.3, 46), txt(780, 215, '3', 'gold2', 2.6, { px: 30 }),
            txt(780, 375, 'should be 1', 'rose', 3, { px: 22 }),
            arr(305, 400, 305, 315, 'rose', 4), arr(620, 400, 620, 315, 'rose', 4), txt(305, 428, 'you?', 'rose', 5, { px: 26 }), txt(620, 428, 'or you?', 'rose', 5, { px: 26 }),
            disc('150+630*(t/4-floor(t/4))', 290, 9, 'gold2', 6), txt(465, 500, 'a large network: a million weights, one question', 'dim', 7, { px: 20 })] },
        { k: 'pts', h: 'What you can do by the end', p: ['Build a network that does what one straight line cannot', 'Find every gradient in one sweep back', 'Say why the first layers stop learning, and cure it', 'Group points and find their main direction, with no labels'],
          n: "You'll settle that by hand. Then we take the teacher away altogether, and see what a machine can find when nobody tells it the answers." },
      ] },

      { t: 'The bend', sub: 'What a hidden layer is for', s: [
        { k: 'draw', h: 'Add up, then bend',
          n: 'One neuron does two things. It adds up its inputs, each times a weight, and a shift b. Then it bends the result. The usual bend is called ReLU: below zero, nothing comes out, and above zero, the number passes through unchanged. Such a small kink. Take it away, though, and the whole network falls flat.',
          items: [
            ...node(110, 200, '$x_1$', 'gold', 0, 34), ...node(110, 400, '$x_2$', 'gold', 0, 34), arr(146, 212, 262, 280, 'violet', 1, { w: 3.4 }), arr(146, 388, 262, 320, 'violet', 1, { w: 3.4 }), txt(215, 222, '$w_1$', 'violet', 1, { px: 20 }), txt(215, 380, '$w_2$', 'violet', 1, { px: 20 }),
            ...node(305, 300, '$z$', 'ink', 1.4, 40), txt(305, 240, '$+\\,b$', 'violet', 1.6, { px: 20 }), txt(250, 475, '$z = w_1x_1 + w_2x_2 + b$', 'ink', 1.6, { px: 22 }),
            arr(349, 300, 500, 300, 'ink', 2, { w: 3 }), txt(425, 278, 'bend', 'blue', 2, { px: 20 }),
            plot({ x: 540, y: 150, w: 340, h: 300, xr: [-4, 4], yr: [-0.6, 4.2] }, { fns: [{ f: '(x+abs(x))/2', col: 'blue', w: 4.5 }], trace: { x: '-3.8*cos(0.8*t)' }, at: 3, dur: 1.4 }),
            txt(890, 440, '$z$', 'dim', 3, { px: 20 }), txt(620, 180, '$\\max(0, z)$', 'blue', 3.3, { px: 22 }), txt(620, 385, 'off', 'dim', 3.5, { px: 20 }), txt(770, 345, 'on: slope 1', 'dim', 3.9, { px: 20, al: 'l' })] },
        { k: 'eq', h: 'Two layers without a bend', lines: ['W_2(W_1\\mathbf x + \\mathbf b_1) + \\mathbf b_2', '= (W_2W_1)\\,\\mathbf x + (W_2\\mathbf b_1 + \\mathbf b_2)', '= W\\mathbf x + \\mathbf b'], box: 2, at: [0, 1, 2], note: 'One matrix and one shift: a single layer.',
          n: 'Put two layers in a row without the bend. Multiply out the brackets. What you get is one matrix times x, plus one shift: a single layer. A hundred straight layers still make one straight cut.' },
        { k: 'draw', h: 'The hat that parts four corners',
          n: 'With the bend, try the four corners that no straight line can part. Yes at two opposite corners, no at the others. Add the two inputs and call it s: it is zero, one or two. So we need a hat: zero, then one, then zero. The first hidden neuron passes s on. The second wakes up only after one. Take the first, minus twice the second. It climbs to one, turns, and comes straight back down.',
          items: [
            { t: 'rect', x: 110, y: 200, w: 190, h: 190, col: 'dim', lw: 1.6, at: 0 }, disc(110, 200, 12, 'rose', 1), disc(300, 390, 12, 'rose', 1), disc(110, 390, 12, 'green', 1.4), disc(300, 200, 12, 'green', 1.4),
            txt(100, 425, '$s = 0$', 'green', 2.4, { px: 20 }), txt(312, 425, '$s = 1$', 'rose', 2.4, { px: 20 }), txt(100, 165, '$s = 1$', 'rose', 2.4, { px: 20 }), txt(312, 165, '$s = 2$', 'green', 2.4, { px: 20 }), txt(205, 480, '$s = x_1 + x_2$', 'ink', 2, { px: 22 }),
            plot(H, { xt: [1, 2], yt: [1, 2], at: 2.5, dur: 0.8 }), txt(895, 450, '$s$', 'dim', 2.5, { px: 20 }),
            disc(H.X(0), H.Y(0), 9, 'green', 3), disc(H.X(1), H.Y(1), 9, 'rose', 3.3), disc(H.X(2), H.Y(0), 9, 'green', 3.6),
            plot(H, { fns: [{ f: 'x', a: 0, b: 2.2, col: 'blue', w: 3 }], at: 4, dur: 1.2 }), txt(H.X(1.55), H.Y(1.9), '$h_1$', 'blue', 4.4, { px: 22 }),
            plot(H, { fns: [{ f: '(x-1+abs(x-1))/2', a: 0, b: 2.3, col: 'violet', w: 3 }], at: 5, dur: 1.2 }), txt(H.X(2.2), H.Y(0.86), '$h_2$', 'violet', 5.4, { px: 22 }),
            plot(H, { fns: [{ f: '(x+abs(x))/2-(x-1+abs(x-1))', a: 0, b: 2, col: 'gold', w: 5 }], trace: { x: '1-cos(0.9*t)' }, at: 6.5, dur: 1.2 }), txt(675, 492, '$y = h_1 - 2h_2$', 'gold', 6, { px: 24 })] },
        { k: 'draw', h: 'Enough hats follow any curve',
          n: 'One hat is a start. Add a few together, and straight pieces begin to follow a curve. Add more, and they hug it. It has been proved that one wide hidden layer can come as close as you like to any continuous curve. The proof says that good weights exist. It says nothing about how to find them.',
          items: [
            plot(W, { fns: [{ f: '2+1.3*sin(0.9*x)+0.45*cos(2.1*x)', a: 0, b: 10, col: 'dim', w: 6 }], at: 0, dur: 1.4 }), txt(876, 478, '$x$', 'dim', 0, { px: 20 }),
            { t: 'path', pts: bits(4), col: 'rose', w: 3.4, at: 1, until: 2, dim: true, dur: 1.4 }, { t: 'path', pts: bits(16), col: 'gold', w: 3.6, at: 2, dur: 2 },
            txt(300, 505, '4 pieces', 'rose', 1.3, { px: 21 }), txt(480, 505, '16 pieces', 'gold', 2.3, { px: 21 }), txt(720, 505, 'the curve we want', 'dim', 0.3, { px: 21 })] },
        { k: 'q', q: 'Pictures of $28\\times28$ points go into 100 hidden neurons, then 10 outputs. How many numbers must the network learn?', qn: 'Pictures of twenty eight by twenty eight points go into a hundred hidden neurons, then ten outputs. How many numbers must the network learn?',
          o: ['894', '79 400', '79 510', '784 000'], c: 2, a: '$784\\cdot100 + 100 + 100\\cdot10 + 10 = 79\\,510$', w: ['First layer: $78\\,400$ weights and 100 shifts. Second: $1000$ and 10', '79 400 forgets the shifts; 894 counts the neurons', '784 000 multiplies all three layers together'],
          an: 'C. The first layer has seven hundred and eighty four times a hundred weights, plus a hundred shifts. The second adds a thousand weights and ten shifts. B forgets the shifts, and A counts neurons. Nearly eighty thousand numbers, and that is a small one.' },
      ] },

      { t: 'The sweep back', sub: 'Backpropagation', s: [
        { k: 'draw', h: 'Every step knows its own slope',
          n: 'Think of the calculation as a chain of small steps. Each step knows one thing: how much its output moves when you nudge its input. So run forwards once, and store every value. Then start at the loss and go back, multiplying by the slope of each step you cross. Was a value used in two places? Then the blame comes home on two roads, and you add them. One sweep, and every weight has its answer. It is only the chain rule, in the right order.',
          items: [
            line(160, 300, 440, 190, 'dim', 0, { w: 3 }), line(160, 300, 440, 410, 'dim', 0, { w: 3 }), line(440, 190, 740, 300, 'dim', 0, { w: 3 }), line(440, 410, 740, 300, 'dim', 0, { w: 3 }),
            { t: 'flow', pts: [[160, 300], [440, 190], [740, 300]], speed: 130, n: 6, r: 6, col: 'gold', at: 2, until: 3 }, { t: 'flow', pts: [[160, 300], [440, 410], [740, 300]], speed: 130, n: 6, r: 6, col: 'gold', at: 2, until: 3 },
            { t: 'flow', pts: [[740, 300], [440, 190], [160, 300]], speed: 130, n: 6, r: 6, col: 'rose', at: 3 }, { t: 'flow', pts: [[740, 300], [440, 410], [160, 300]], speed: 130, n: 6, r: 6, col: 'rose', at: 3 },
            ...node(160, 300, '$v$', 'gold', 0, 40), ...node(440, 190, '$u_1$', 'blue', 0.2, 40), ...node(440, 410, '$u_2$', 'blue', 0.2, 40), ...node(740, 300, '$L$', 'lime', 0.4, 40),
            txt(270, 205, '$\\dfrac{\\partial u_1}{\\partial v}$', 'violet', 1, { px: 21 }), txt(270, 405, '$\\dfrac{\\partial u_2}{\\partial v}$', 'violet', 1, { px: 21 }), txt(630, 205, '$\\dfrac{\\partial L}{\\partial u_1}$', 'violet', 1.3, { px: 21 }), txt(630, 405, '$\\dfrac{\\partial L}{\\partial u_2}$', 'violet', 1.3, { px: 21 }),
            txt(440, 300, 'forwards: store', 'gold', 2, { px: 20, until: 3 }), txt(440, 300, 'backwards: multiply', 'rose', 3.2, { px: 20 }),
            txt(500, 500, '$\\dfrac{\\partial L}{\\partial v} = \\dfrac{\\partial L}{\\partial u_1}\\dfrac{\\partial u_1}{\\partial v} + \\dfrac{\\partial L}{\\partial u_2}\\dfrac{\\partial u_2}{\\partial v}$', 'rose', 5, { px: 23 })] },
        { k: 'calc', h: 'Large weight or small?', q: 'In the opening network $h = \\operatorname{ReLU}(w_1x)$, $\\hat y = w_2h$ and $L = (\\hat y - y)^2$, with $x = 2$, $w_1 = 0.5$, $w_2 = 3$, $y = 1$. Find both gradients, then step with $\\eta = 0.01$.',
          qn: 'Back to the network from the start: x is two, the weights are a half and three, and the answer should be one. The loss is the error squared. Find both gradients, then take a step with eta one hundredth.',
          fig: [
            arr(634, 250, 712, 250, 'violet', undefined, { w: 3 }), arr(782, 250, 860, 250, 'violet', undefined, { w: 5 }), ...node(604, 250, '$x$', 'gold', undefined, 28), ...node(748, 250, '$h$', 'blue', undefined, 32), ...node(896, 250, '$\\hat y$', 'lime', undefined, 32),
            txt(673, 222, '0.5', 'violet', undefined, { px: 18 }), txt(820, 222, '3', 'violet', undefined, { px: 18 }), txt(604, 185, '2', 'gold2', undefined, { px: 24 }),
            txt(748, 185, '1', 'gold2', undefined, { px: 24, step: 0 }), txt(896, 185, '3', 'gold2', undefined, { px: 24, step: 0 }), txt(570, 140, 'forwards', 'gold', undefined, { px: 18, al: 'l', step: 0 }),
            txt(896, 320, '4', 'rose', undefined, { px: 24, step: 1 }), txt(570, 412, 'backwards', 'rose', undefined, { px: 18, al: 'l', step: 1 }), txt(748, 320, '12', 'rose', undefined, { px: 24, step: 2 }),
            arr(820, 345, 820, 275, 'rose', undefined, { w: 2.4, step: 2 }), txt(820, 370, '4', 'rose', undefined, { px: 26, step: 2 }), arr(673, 345, 673, 275, 'rose', undefined, { w: 2.4, step: 3 }), txt(673, 370, '24', 'rose', undefined, { px: 30, step: 3 })],
          steps: [
            { s: 'Forwards: $h = 1$, $\\hat y = 3$, $L = (3-1)^2 = 4$', why: 'store every value', n: 'Forwards first: h is one, the answer is three, the loss is four.' },
            { s: '$\\dfrac{\\partial L}{\\partial\\hat y} = 2(3-1) = 4$', why: 'slope of the square', n: 'Backwards. The slope of a square is twice the error: four.' },
            { s: '$\\dfrac{\\partial L}{\\partial w_2} = 4h = 4$ and $\\dfrac{\\partial L}{\\partial h} = 4w_2 = 12$', why: 'a product: each factor gets the other one', n: 'In a product, each factor gets the other as its slope. So the second weight gets four times one, and h gets four times three, twelve.' },
            { s: '$\\dfrac{\\partial L}{\\partial w_1} = 12\\cdot1\\cdot x = 24$', why: 'ReLU is on: slope 1', n: 'ReLU is on, slope one. So the first weight gets twelve times two: twenty four. The small one, six times over, because all it does is tripled afterwards.' },
            { s: '$w_1 = 0.26$, $w_2 = 2.96$: $\\hat y = 1.54$, $L = 0.29$', why: 'both gradients from the old weights', n: 'Step against both, and the answer drops from three to one point five four. The loss falls from four to zero point two nine.' }] },
        { k: 'draw', h: 'Check it by wiggling',
          n: "Don't trust the twenty four? Wiggle the weight. At zero point five zero one, the loss is four point zero two four. At zero point four nine nine, three point nine seven six. Divide the difference by two thousandths, and you get twenty four. So why not always wiggle? Because every weight would need two runs of its own. A million weights, two million runs, for one step. The sweep back gets them all for the price of a few.",
          items: [
            plot(V, { xt: [[0.3, '0.3'], [0.5, '0.5']], yt: [[4, '4'], [8, '8']], fns: [{ f: '(6*x-1)^2', col: 'gold', w: 4 }], at: 0, dur: 1.2 }), txt(600, 512, 'the weight $w_1$', 'dim', 0.3, { al: 'r', px: 19 }), txt(150, 122, 'loss $L$', 'gold', 0.3, { al: 'l', px: 20 }),
            disc(V.X(0.5), V.Y(4), 8, 'gold2', 0.5), { t: 'line', x1: wx('-'), y1: wy('-'), x2: wx('+'), y2: wy('+'), col: 'blue', w: 3.4, at: 1, dur: 0.3 }, disc(wx('-'), wy('-'), 7, 'blue', 1), disc(wx('+'), wy('+'), 7, 'blue', 1),
            line(V.X(0.36), V.Y(4 - 24 * 0.14), V.X(0.65), V.Y(4 + 24 * 0.15), 'rose', 4, { w: 3 }),
            txt(660, 170, '$L(0.501) = 4.024$', 'blue', 2, { al: 'l', px: 22 }), txt(660, 212, '$L(0.499) = 3.976$', 'blue', 3, { al: 'l', px: 22 }), txt(660, 275, '$\\dfrac{0.048}{0.002} = 24$', 'rose', 4, { al: 'l', px: 24 }),
            txt(650, 375, 'wiggling: 2 million runs', 'dim', 6, { al: 'l', px: 19 }), txt(650, 410, 'one sweep: a few', 'lime', 8, { al: 'l', px: 21 })] },
        { k: 'q', q: '$L = (ab + a)^2$ with $a = 2$ and $b = 1$. What is $\\dfrac{\\partial L}{\\partial a}$?', qn: 'L is a b plus a, all squared. With a equal to two and b equal to one, what is the slope of L in a?',
          o: ['$4$', '$8$', '$16$', '$32$'], c: 2, a: '$2(ab+a)\\,(b + 1) = 8\\cdot2 = 16$', w: ['The bracket is 4, so its slope is 8', '$a$ is used twice: $b = 1$ along one road, $1$ along the other. Add them', '$8$ takes one road only; $4$ is the bracket itself; $32$ multiplies by $a$ again'],
          an: 'Sixteen. The bracket is four, so the square has slope eight. Now a is used twice: once in the product, with slope b, and once alone, with slope one. Add the roads: two, times eight. If you said eight, you forgot a road.' },
        { k: 'tip', warn: true, h: 'A tidy start that never learns', wrong: 'Start with every weight at 0', p: 'Equal neurons get equal blame, so they stay twins for ever. Small random numbers break the tie.', strikeAt: 1,
          n: 'It looks tidy to start every weight at zero. Never do it. Neurons that start equal get equal blame, and take equal steps. They stay twins for ever, and a hundred neurons do the work of one. Start with small random numbers.' },
      ] },

      { t: 'When the signal fades', sub: 'Deep networks', s: [
        { k: 'draw', h: 'Ten layers back',
          n: "Now go deep. On its way back, the blame is multiplied once in every layer. The old S-curve has a slope of a quarter at most. With weights near one, after ten layers about a millionth is left, and the first layers hear nothing. That is the vanishing gradient. ReLU has slope one when it's on, so the signal arrives. And a shortcut adds a layer's input straight to its output. Its slope is one plus a bit, so one road home always stays open.",
          items: [
            ...[170, 290, 400].flatMap(y => Array.from({ length: 11 }, (_, i) => line(LX(i), y - 32, LX(i), y + 32, 'dim', 0.05 * i, { w: 2 }))), txt(LX(10), 498, 'the loss', 'lime', 0.5, { px: 19 }), txt(LX(0) + 14, 498, 'first layer', 'gold', 0.5, { px: 19 }),
            arr(600, 498, 380, 498, 'rose', 1, { w: 2.6 }),
            disc(`${LX(10)}-74*${T}`, 170, `1.2+23*exp(-1.386*${T})`, 'rose', 2), txt(620, 228, 'S-curve: $\\times\\frac14$ or less', 'rose', 2, { px: 20 }), txt(255, 228, '$0.25^{10} \\approx 10^{-6}$', 'rose', 3, { px: 21 }),
            disc(`${LX(10)}-74*${T}`, 290, 22, 'blue', 5), txt(620, 346, 'ReLU, when on: $\\times\\,1$', 'blue', 5, { px: 20 }),
            ...Array.from({ length: 10 }, (_, i) => ({ t: 'path', pts: Array.from({ length: 13 }, (_, j) => [LX(i) + 74 * j / 12, 412 - 30 * Math.sin(Math.PI * j / 12)]), col: 'lime', w: 2.6, at: 6 + 0.04 * i })),
            disc(`${LX(10)}-74*${T}`, `412-30*abs(sin(3.14159*${T}))`, 15, 'lime', 7), txt(620, 455, 'shortcut $a + F(a)$: $\\times\\,(1 + F\')$', 'lime', 7, { px: 20 })] },
        { k: 'q', q: 'In each of 10 layers, $F$ has slope $0.1$. Going back through all ten with shortcuts $a + F(a)$, the gradient is multiplied by about', qn: 'In each of ten layers, F has slope one tenth. Going back through all ten with shortcuts, the gradient is multiplied by about what?',
          o: ['$10^{-10}$', '$1$', '$2.6$', '$11$'], c: 2, a: '$(1 + 0.1)^{10} = 2.6$', w: ['Each layer has slope $1 + 0.1 = 1.1$, and the slopes multiply', '$10^{-10}$ is the same network without shortcuts', '$11$ multiplies $1.1$ by ten; $1$ forgets $F$'],
          an: 'Two point six. Each layer has slope one point one, and slopes multiply: one point one to the power ten. Without the shortcuts, it would be one tenth to the power ten, a ten-billionth. The same ten layers, and a signal you can use.' },
      ] },

      { t: 'Nobody tells it', sub: 'k-means', s: [
        { k: 'draw', h: 'Three stars looking for a home',
          n: "So far somebody always knew the right answer. Now take the labels away. All we have is points. Drop three centres anywhere. Give each point to its nearest centre. Move each centre to the mean of its points. Some points are now nearer to another centre, so give them out again. Then move again, and go on until nothing changes. Three families, and nobody ever said what a family is.",
          items: [
            ...PTS.map((p, i) => disc(p[0], p[1], 9, 'dim', 1.5 + i * 0.015, { until: 4 })),
            ...groups(1, 4, 6), ...groups(2, 6),
            ...[0, 1, 2].flatMap(k => [centre(k, 0, 3, 5), centre(k, 1, 5, 7), centre(k, 2, 7)]),
            txt(480, 128, '1. Give each point to its nearest centre', 'gold', 4, { px: 21, until: 5 }), txt(480, 128, '2. Move each centre to the mean of its points', 'gold', 5, { px: 21, until: 6 }), txt(480, 128, '1. Give them out again', 'gold', 6, { px: 21, until: 7 }), txt(480, 128, '2. Move, and repeat until nothing changes', 'gold', 7, { px: 21 })] },
        { k: 'calc', h: 'Two rounds by hand', q: 'The points $1, 2, 3, 8, 9, 13$ lie on a line. Group them with two centres that start at 1 and 3.', qn: 'Six points lie on a line: one, two, three, eight, nine and thirteen. Run k-means with two centres that start at one and three.',
          fig: (() => { const X = v => 590 + 24 * v, row = (y, a, b, st) => [line(X(0), y, X(14), y, 'dim', undefined, { w: 1.8, step: st }), ...[1, 2, 3, 8, 9, 13].map((v, i) => disc(X(v), y, 8, st == null ? 'ink' : i < a ? 'rose' : 'blue', undefined, { step: st })), ...b.map((c, k) => ({ t: 'art', x: X(c), y: y - 32, s: 0.8, step: st, paths: [{ d: star, fill: FAM[k ? 2 : 0], col: 'ink', w: 1.6 }] }))];
            return [...row(165, 0, [1, 3]), ...[1, 2, 3, 8, 9, 13].map(v => txt(X(v), 190, String(v), 'dim', undefined, { px: 17 })), ...row(275, 2, [1.5, 8.25], 0), ...row(375, 3, [2, 10], 1), line(X(6), 345, X(6), 405, 'gold', undefined, { dash: [5, 5], step: 2 })]; })(),
          steps: [
            { s: '$\\{1, 2\\}$ and $\\{3, 8, 9, 13\\}$: new centres $1.5$ and $8.25$', why: '2 is a tie: take the first', n: 'Two is a tie, so give it to the first. The groups are one and two, and all the others. Their means are one and a half, and eight and a quarter.' },
            { s: 'Halfway is $4.9$: $\\{1, 2, 3\\}$ and $\\{8, 9, 13\\}$, centres $2$ and $10$', why: 'now 3 changes sides', n: 'Halfway between them is just under five, so three changes sides. The new means are two and ten.' },
            { s: 'Halfway is $6$: nobody moves. $J = 2 + 14 = 16$', why: '$J$: all squared distances to the centres', n: "Halfway is now six, and nobody moves, so we're done. The squared distances add up to sixteen. That sum, J, never goes up in any step, so the machine has to stop." }] },
        { k: 'q', q: 'For $k = 1, 2, 3, 4, 5$ centres, the best $J$ is as shown. Which $k$ would you choose?', qn: 'Here is the best J for one, two, three, four and five centres. How many centres would you choose?',
          o: ['5', '3', '2', '1'], c: 1, a: '3: after that, a new centre hardly pays', w: ['The gains: 580, 270, then only 20 and 12', '5 has the smallest $J$, but $J$ always falls; one centre per point gives 0', 'The bend is a rule of thumb, not a proof'],
          fig: [{ t: 'chart', x: 580, y: 170, w: 330, h: 230, vals: [1000, 420, 150, 130, 118], labels: ['1', '2', '3', '4', '5'], cols: ['dim', 'dim', 'gold', 'dim', 'dim'], max: 1100 }, txt(745, 445, 'number of centres $k$', 'dim', undefined, { px: 18 }), txt(600, 130, '$J$', 'gold', undefined, { px: 22 })],
          an: 'Three. Going from two to three saves two hundred and seventy. The next one saves twenty. Five has the smallest J, but J always falls, all the way to zero with a centre on every point. And be careful: k-means gives you k groups even when there are none, and a bad start can trap it.' },
      ] },

      { t: 'The long direction', sub: 'Principal components', s: [
        { k: 'draw', h: 'Turn the line, watch the shadows',
          n: 'A second question with no teacher: in which direction do the points differ most? Here are four points, with their mean at zero. Put a line through the middle, and drop each point onto it. Now turn the line, and watch the shadows. They spread out, then crowd together. Plot their variance against the angle. It peaks at forty five degrees, at four point five. A quarter turn further on, it is only a half.',
          items: [
            line(cx - 205, cy, cx + 205, cy, 'dim', 1, { w: 1.4 }), line(cx, cy - 195, cx, cy + 200, 'dim', 1, { w: 1.4 }),
            { t: 'line', x1: `${cx}-205*cos${TH}`, y1: `${cy}+205*sin${TH}`, x2: `${cx}+205*cos${TH}`, y2: `${cy}-205*sin${TH}`, col: 'gold', w: 3.4, at: 2, dur: 0.3 },
            ...P4.map(p => ({ t: 'line', x1: cx + U * p[0], y1: cy - U * p[1], x2: `${cx}+${U}*${sh(p)}*cos${TH}`, y2: `${cy}-${U}*${sh(p)}*sin${TH}`, col: 'rose', w: 1.8, dash: [5, 5], at: 2, dur: 0.3 })),
            ...P4.map(p => disc(cx + U * p[0], cy - U * p[1], 9, 'ink', 1)), ...P4.map(p => disc(`${cx}+${U}*${sh(p)}*cos${TH}`, `${cy}-${U}*${sh(p)}*sin${TH}`, 7, 'rose', 2)),
            plot(G, { at: 2, dur: 0.8 }), plot(G, { xt: [[45, '45°'], [90, '90°'], [135, '135°']], yt: [[2.5, '2.5'], [4.5, '4.5']], fns: [{ f: '2.5+2*sin(0.0349066*x)', col: 'rose', w: 3.6 }], at: 5, dur: 1.5 }),
            disc(`${G.x}+${G.w / 180}*(25.783*t-180*floor(25.783*t/180))`, `${G.y + G.h}-${G.h / 5}*(2.5+2*sin(0.9*t))`, 9, 'gold', 2),
            txt(575, 128, 'variance of the shadows', 'rose', 2.3, { al: 'l', px: 20 }), txt(900, 485, 'angle of the line', 'dim', 2.3, { al: 'r', px: 19 }), txt(G.X(45) + 16, G.Y(4.5) - 16, '4.5', 'gold', 6, { al: 'l', px: 22 }), txt(G.X(135), G.Y(0.5) - 22, '0.5', 'gold', 7, { px: 22 })] },
        { k: 'eq', h: 'No turning needed', lines: ['S = \\tfrac1n X^{\\mathsf T}X', '\\text{variance along } \\mathbf u \\;=\\; \\mathbf u^{\\mathsf T}S\\,\\mathbf u', 'S\\mathbf v_1 = \\lambda_1\\mathbf v_1, \\qquad \\mathbf v_1^{\\mathsf T}S\\,\\mathbf v_1 = \\lambda_1'], box: 2, at: [0, 1, 2], note: '$S$: the covariance matrix of centred data. The best direction is called the first principal component.',
          n: 'You can do that without turning anything. Put the variances and the covariance into one matrix, S. Along a unit direction u, the variance is u transpose, S, u. It is largest for the eigenvector with the largest eigenvalue, and that eigenvalue is the variance itself.' },
        { k: 'calc', h: 'Two numbers into one', q: 'Centred data: $(2,1)$, $(-2,-1)$, $(1,2)$, $(-1,-2)$. Find the main direction and its share of the variance. Then store $(2,1)$ as one number and bring it back.',
          qn: 'Take those four points. Find the main direction, and its share of the variance. Then store the point two, one as a single number, and bring it back.',
          fig: [
            line(ex - 165, ey, ex + 165, ey, 'dim', undefined, { w: 1.4 }), line(ex, ey - 165, ex, ey + 165, 'dim', undefined, { w: 1.4 }), ...P4.map(p => disc(...E(p), 8, 'ink')), txt(E([2, 1])[0] + 4, E([2, 1])[1] - 24, '(2, 1)', 'ink', undefined, { px: 18 }),
            arr(ex, ey, ex + eu * 2.5, ey - eu * 2.5, 'gold', undefined, { w: 4, step: 1 }), arr(ex, ey, ex + 40, ey + 40, 'blue', undefined, { w: 4, step: 1 }), txt(ex + 110, ey - 160, '4.5', 'gold', undefined, { px: 21, step: 1 }), txt(ex + 62, ey + 48, '0.5', 'blue', undefined, { px: 21, step: 1 }),
            line(...E([2, 1]), ...E([1.5, 1.5]), 'rose', undefined, { w: 3.4, step: 3 }), disc(...E([1.5, 1.5]), 8, 'rose', undefined, { step: 3 }), txt(ex + 84, ey - 96, '(1.5, 1.5)', 'rose', undefined, { px: 18, al: 'r', step: 3 })],
          steps: [
            { s: '$\\sum x^2 = \\sum y^2 = 10$, $\\sum xy = 8$: $S = \\begin{pmatrix}2.5 & 2\\\\2 & 2.5\\end{pmatrix}$', why: 'divide by the 4 points', n: 'The squares add to ten each way, and the products to eight. Divide by four, and there is S.' },
            { s: '$(2.5-\\lambda)^2 = 4$: $\\lambda = 4.5$ along $(1,1)$, and $0.5$ along $(1,-1)$', why: 'the peak and the dip of the curve', n: 'The eigenvalues are four and a half, along one, one, and a half, along one, minus one. Exactly the peak and the dip.' },
            { s: 'Share: $\\dfrac{4.5}{4.5 + 0.5} = 90\\%$', why: 'the variances add up', n: 'So one direction holds nine tenths of all the variance.' },
            { s: 'Store $t = \\dfrac{3}{\\sqrt2}$. Back: $(1.5, 1.5)$. Squared error $0.5$: that is $\\lambda_2$', why: 'you lose what you threw away', n: 'Store the shadow, three over root two. Bring it back, and you get one point five, one point five. The squared error is a half: exactly the eigenvalue you threw away.' }] },
        { k: 'q', q: 'The eigenvalues of $S$ are $6,\\ 2.5,\\ 1,\\ 0.3,\\ 0.2$. How many components keep at least 90% of the variance?', qn: 'The eigenvalues are six, two point five, one, zero point three and zero point two. How many components keep at least ninety percent of the variance?',
          o: ['1', '2', '3', '4'], c: 2, a: '3 components: $\\dfrac{6 + 2.5 + 1}{10} = 95\\%$', w: ['One keeps 60%, two keep 85%, three keep 95%', 'The mean squared error is what you drop: $0.3 + 0.2 = 0.5$'],
          an: 'Three. The total is ten. One component keeps sixty percent, two keep eighty five, and three keep ninety five. Two is close, but close is not at least. And what you lose, on average, is the sum of the rest: a half.' },
      ] },

      { t: 'What the machine cannot tell you', sub: 'Names, and a last question', s: [
        { k: 'tip', h: 'Centre first, then scale', p: 'Subtract the mean before you build $S$, or the first “component” only points at the mean. With mixed units, also divide each input by its standard deviation: in millimetres, height would rule everything.',
          n: 'For exams: subtract the mean first. Forget it, and your first component only points from zero to the middle of the data. And if the units differ, scale as well. Measure height in millimetres, and it rules everything.' },
        { k: 'tip', more: true, h: 'A map of Europe in the genes', p: 'Novembre and others, 2008: over a thousand Europeans, about 500 000 places in the DNA of each. The first two components drew a map of Europe. In other data, the first component was just the day of measurement.',
          n: 'In two thousand and eight, John Novembre and others took DNA from more than a thousand Europeans, half a million places in each. They kept two components, two numbers a person, and plotted them. It looked like a map of Europe. Nobody had told the computer where anyone came from. But it gives no names. In other data, the first component was only the day a sample was measured.' },
        { k: 'xq', ctx: 'A network: $z = w_1x + b$, $h = \\operatorname{ReLU}(z)$, $\\hat y = w_2h$, $L = (\\hat y - y)^2$. Now $x = 3$, $y = 5$, $w_1 = 1$, $b = -1$, $w_2 = 2$.',
          ctxn: 'A network has one hidden ReLU neuron. Its score z is w one times x, plus b, and its answer is w two times h. The input is three, and the answer should be five. The weights are one and two, and b is minus one.',
          parts: [
            { q: 'Find $\\hat y$ and $L$.', qn: 'Find the answer and the loss.', m: 2, a: ['M1 $z = 3 - 1 = 2$, $h = 2$', 'A1 $\\hat y = 4$, $L = (4-5)^2 = 1$'], an: 'z is two, and so is h. The answer is four, one too small, so the loss is one.' },
            { q: 'Find the gradients for $w_2$, $w_1$ and $b$.', qn: 'Find all three gradients.', m: 3, a: ['M1 $\\dfrac{\\partial L}{\\partial\\hat y} = 2(4-5) = -2$', 'A1 $\\dfrac{\\partial L}{\\partial w_2} = -2h = -4$', 'A1 $\\dfrac{\\partial L}{\\partial h} = -4$, so $-12$ for $w_1$ and $-4$ for $b$'], w: 'Keep the signs: all three should go up.', an: 'Twice the error is minus two. Times h, that is minus four for the second weight. Times two, it is minus four for h. ReLU is on, so the first weight gets minus four times three, minus twelve, and b gets minus four.' },
            { q: 'A student steps with $\\eta = 0.05$. Find the new loss, and explain it.', qn: 'A student takes a step with eta one twentieth. Find the new loss, and explain it.', m: 3, a: ['M1 $w_1 = 1.6$, $b = -0.8$, $w_2 = 2.2$', 'A1 $h = 4$, $\\hat y = 8.8$, $L = 3.8^2 = 14.4$', 'B1 the step was too long: it jumped over the valley'], w: 'With $\\eta = 0.01$ the loss falls to $0.011$.', an: 'The new weights are one point six and two point two, and b is minus zero point eight. So h is four, the answer is eight point eight, and the loss jumps from one to fourteen point four. Every gradient was right. The step was too long. With one hundredth, the loss falls to about one hundredth.' }] },
        { k: 'sum', p: ['No bend, no depth: straight layers melt into one', 'Forwards: store. Backwards: multiply by slopes, add the roads', 'Small slopes kill the signal; ReLU and shortcuts keep it', 'k-means: nearest centre, then the mean, until nothing moves', 'PCA: top eigenvectors of $S$; you lose the eigenvalues you drop', 'The machine finds the pattern. You say what it means'],
          n: 'So: the bend makes depth worth having. Blame flows back through the slopes, and roads add. Shortcuts keep it alive. Without a teacher, centres settle where points gather, and eigenvectors point where they differ. And at the start, was it the large weight? No. The small one carried six times the blame.' },
      ] },
    ],
  });
})();
