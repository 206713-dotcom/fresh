// BPhO Round 2, 2.5: drag, chains and changing mass. Long video lesson (format: beyond/FORMAT.md section 7). Everything here is our own.
// Colours: chains gold, things at rest blue, speeds and moving parts rose, water blue, lengths violet, drag green.
(function () {
  const PI = Math.PI;
  const text = (x, y, s, col, at, o) => Object.assign({ t: 'text', x, y, s, col, at }, o), line = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, at }, o), arrow = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, at }, o);
  const both = (x1, y1, x2, y2, at, o) => Object.assign({ t: 'brace', x1, y1, x2, y2, col: 'violet', at }, o), art = (x, y, paths, at, o) => Object.assign({ t: 'art', x, y, paths, at }, o), dot = (x, y, r, col, at, o) => Object.assign({ t: 'circle', x, y, r, col, fill: col, at }, o), path = (pts, col, at, o) => Object.assign({ t: 'path', pts, col, at }, o);
  const O = r => `M${-r} 0A${r} ${r} 0 1 0 ${r} 0A${r} ${r} 0 1 0 ${-r} 0Z`, BLUE = 'rgba(140,200,255,.25)', ROSE = '#7a4a40', NOW = { dur: .2 };
  const mn = (a, b) => `(((${a})+(${b})-abs((${a})-(${b})))/2)`, L = n => `(t-${n}*floor(t/${n}))`, LINK = { w: 7, dash: [9, 7], dur: .2 };
  // the folded chain: length 360 px, hook at (x, 120); X is how far the free end has come, from 0 to 1
  const fold = (x, X, at, o, H = 360, top = 120) => { const B = `${top}+${H / 2}*(1+${X})`, q = Object.assign({}, LINK, o); return [line(x, top, x, B, 'gold', at, q), line(x + 50, `${top}+${H}*${X}`, x + 50, B, 'rose', at, q), art(x + 25, B, [{ d: 'M-25 0A25 25 0 0 0 25 0', col: 'gold', w: 7 }], at, Object.assign({ dur: .2 }, o)), dot(x + 50, `${top}+${H}*${X}`, 9, 'rose', at, Object.assign({ dur: .2 }, o))]; };
  // the fall, worked out step by step from the energy law and fitted (error under 2 percent); 2.8 s on the board, then a rest
  const Z = `${mn(`${L(4.6)}/2.8`, 1)}`, XC = `(0.7539*${Z}^2-0.3851*${Z}^4+1.8589*${Z}^6-2.7266*${Z}^8+1.4639*${Z}^10)`, XB = `(0.7162*${Z}^2)`;
  const truck = (x, y, hole) => [{ d: 'M-62 -44V16H62V-44', col: 'ink', w: 5 }].concat([-36, 36].map(c => ({ d: `M${c - 13} 29a13 13 0 1 0 26 0a13 13 0 1 0 -26 0Z`, fill: '#243c35', col: 'ink' })), hole ? [{ d: 'M-8 16H8', col: '#11302a', w: 8 }] : []);
  const rain = (y0, y1, at) => [150, 290, 430, 570, 710, 850].map(x => ({ t: 'flow', pts: [[x, y0], [x, y1]], speed: 190, n: 3, r: 4, col: 'blue', at }));
  const A_ = '(130+500*ln(1+0.1*t))', B_ = '(130+500*(1-exp(-0.1*t)))';
  const pile = (x, y, at, o) => art(x, y, [{ d: 'M-90 0C-80 -34 -50 -30 -40 -44C-20 -62 10 -58 26 -42C50 -44 70 -24 88 0Z', fill: 'rgba(232,189,98,.25)', col: 'gold' }, { d: 'M-60 -10q12 -16 24 0t24 0t24 0t24 0t24 0M-36 -28q12 -14 24 0t24 0t24 0', col: 'gold', w: 3 }], at, o);
  const boat = [{ d: 'M-44 -10H44L30 14H-32Z', fill: BLUE, col: 'blue' }, { d: 'M-14 -10V-30H12V-10', fill: BLUE, col: 'blue' }];
  const lander = [{ d: 'M-34 -24H34L26 16H-26Z', fill: BLUE, col: 'ink' }, { d: 'M-20 -24V-46H20V-24', fill: BLUE, col: 'ink' }, { d: 'M-26 16L-46 44M26 16L46 44M-56 44H-36M36 44H56', col: 'ink' }, { d: 'M-9 16L-14 28H14L9 16', fill: '#243c35', col: 'ink' }];
  const SX = `${mn(`(50*(exp(0.35*${L(10)})+exp(-0.35*${L(10)}))/2)`, 300)}`, FALLX = `(18*${L(5.2)}^2*0.55)`;

  BVL.add('b2-2-5', {
    title: 'Drag, chains and changing mass',
    intro: 'One end of a folded chain falls faster than a ball. A chain pulled out of a heap wastes part of your work. The difference is whether the links are moved gently or with a jerk, and it decides which law you may use on trucks in the rain, growing drops, boats and rockets.',
    chapters: [
      { t: 'Faster than falling', sub: 'A chain against a ball', s: [
        { k: 'draw', h: 'Which one gets down first?',
          n: "Hang a chain by both ends from one hook. Hold a ball beside one end. Now let go of both at the same moment: the ball, and that end of the chain. Galileo would call it a draw. Watch. The chain wins, and it isn't even close. It falls faster than free fall, with no engine, and no trick. So something must be pulling it down. What?",
          items: [
            line(160, 112, 560, 112, 'ink', 0, { w: 8 }), ...fold(260, '(0*t)', 0, { until: 4 }), dot(390, 120, 15, 'blue', 1, { until: 4 }), ...fold(260, XC, 4), ball(), text(640, 200, 'chain', 'rose', 2, { px: 26 }), text(640, 245, 'ball', 'blue', 2, { px: 26 }), text(640, 330, 'released together', 'ink', 2), text(640, 400, 'who pulls it?', 'gold', 8, { px: 24 }) ] },
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Say when energy is safe, and when it is not', 'Write one rule for anything that gains or loses mass', 'Find the speed of chains that fall, slide and unpile', 'Tell apart the two laws of drag by how they end', 'Say what hovering costs, and the best speed to climb'],
          n: "You'll find out today. And then you'll use it on trucks, raindrops, boats and rockets. " },
      ] },

      { t: 'Follow the energy', sub: 'The folded chain', s: [
        { k: 'draw', h: 'Less and less chain',
          n: "Stop the film halfway. The left side just hangs there. Only the right side moves. As it falls, link after link goes round the bend, and comes to rest. So the moving part gets shorter. But nothing rubs, and nothing bangs, so no energy is lost. All of it has to fit into less and less chain. Less mass, the same energy, more speed.",
          items: [
            line(120, 112, 440, 112, 'ink', 0, { w: 8 }), ...fold(230, '(0*t+0.5)', 0, { until: 3 }), ...fold(230, `(0.5+0.055*${mn('t', 7.5)})`, 3), both(180, 124, 180, 390, 1, { until: 3 }), text(164, 250, 'at rest', 'gold', 1, { al: 'r' }), arrow(310, 300, 310, 372, 'rose', 2, { w: 5, until: 3 }), arrow(310, `300+19.8*${mn('t', 7.5)}`, 310, `372+19.8*${mn('t', 7.5)}`, 'rose', 3, { w: 5, dur: .2 }), text(330, 340, '$v$', 'rose', 2, { until: 3 }), text(330, 484, '$v$', 'rose', 5),
            text(520, 190, 'moving: $\\tfrac12(L-x)$', 'rose', 2, { px: 24 }), text(520, 245, 'at rest: $\\tfrac12(L+x)$', 'gold', 3, { px: 24 }), text(520, 330, 'no energy is lost', 'green', 5), text(520, 400, 'less mass, same energy', 'ink', 6, { px: 24 }) ] },
        { k: 'eq', h: 'The energy, on one line', lines: ['\\tfrac12\\cdot\\tfrac12\\lambda(L-x)\\,v^2 = \\tfrac14\\lambda g\\,x(2L-x)', 'v^2 = \\dfrac{g\\,x(2L-x)}{L-x}', 'v^2 = 2gx\\times\\dfrac{2L-x}{2L-2x}'], box: 1, at: [0, 1, 2],
          note: '$x$: how far the free end has come. $\\lambda$: mass per metre.',
          n: "On the left, the energy of the moving side. On the right, what gravity has paid in. Lambda cancels. Compare with the ball's two g x. There's an extra factor, and it's more than one from the very start. Near the end, it runs away to infinity. A real chain can't get there, but it tries." },
        { k: 'calc', h: 'By how much does it win?', q: 'A folded chain is $2.0\\,\\text{m}$ long. How fast is its free end after falling $1.5\\,\\text{m}$? How fast is a ball there?',
          qn: 'A folded chain is two metres long. How fast is its free end, after falling one and a half metres? And how fast is a ball there?',
          fig: [ line(640, 130, 860, 130, 'ink', undefined, { w: 8 }), ...fold(690, '(0*t+0.75)', undefined, {}, 300, 136), both(770, 140, 770, 361), text(786, 250, '$1.5\\,\\text{m}$', 'violet') ],
          steps: [
            { s: '$v^2 = \\dfrac{(9.81)(1.5)(4.0-1.5)}{2.0-1.5}$', why: '$L = 2.0$, $x = 1.5$', n: 'Put the numbers in. L is two, and x is one point five.' },
            { s: '$v^2 = 73.6,\\quad v = 8.6\\,\\text{m s}^{-1}$', why: 'only half a metre still to go', n: 'v squared is seventy three point six. So eight point six metres per second.' },
            { s: 'Ball: $\\sqrt{2(9.81)(1.5)} = 5.4\\,\\text{m s}^{-1}$', why: 'two and a half times the energy per kilogram', n: 'The ball has five point four. Per kilogram, the chain end has two and a half times the energy. It took it from the links that have stopped.' } ] },
        { k: 'draw', h: 'So who pulls?',
          n: "Energy tells you that it wins. Now for the force. Ride down with the bend, at half of v. You see chain come up on one side, and go down on the other. It's a rope round a pulley, only without the pulley. Any rope that turns a corner at speed w needs a tension lambda w squared. Here, w is half of v. So the bend tugs the free end down with a quarter of lambda v squared. There's your answer.",
          items: [
            path([[200, 130], [200, 360]], 'gold', 1, { w: 3 }), path(Array.from({ length: 21 }, (_, i) => { const a = PI + i / 20 * PI; return [270 + 70 * Math.cos(a), 360 - 70 * Math.sin(a)]; }), 'gold', 1, { w: 3 }), path([[340, 360], [340, 130]], 'rose', 1, { w: 3 }),
            { t: 'flow', pts: [[340, 130], [340, 360], ...Array.from({ length: 21 }, (_, i) => { const a = 2 * PI - i / 20 * PI; return [270 + 70 * Math.cos(a), 360 - 70 * Math.sin(a)]; }), [200, 130]], speed: 90, n: 20, r: 6, col: 'gold2', at: 2 },
            arrow(380, 200, 380, 270, 'rose', 3, { w: 4 }), text(396, 236, '$\\tfrac12v$', 'rose', 3), arrow(160, 270, 160, 200, 'gold', 3, { w: 4 }), text(146, 236, '$\\tfrac12v$', 'gold', 3, { al: 'r' }), text(270, 480, 'seen from the bend', 'dim', 2, { al: 'c', px: 18 }),
            text(540, 200, 'rope round a corner: $T = \\lambda w^2$', 'ink', 5), text(540, 260, 'here $w = \\tfrac12v$', 'ink', 6), text(540, 350, '$T_{\\text{bend}} = \\tfrac14\\lambda v^2$', 'gold', 7, { px: 30 }), text(540, 430, 'down on both sides', 'dim', 7.5, { px: 18 }) ] },
        { k: 'q', q: 'The same chain has $0.30\\,\\text{kg}$ in each metre. At that moment $1.75\\,\\text{m}$ of it hangs at rest and $v^2 = 73.6$. The force on the hook is',
          qn: 'The same chain has zero point three kilograms in each metre. At that moment, one point seven five metres hang at rest, and v squared is seventy three point six. What is the force on the hook?',
          o: ['$5.2\\,\\text{N}$', '$5.9\\,\\text{N}$', '$10.7\\,\\text{N}$', '$27\\,\\text{N}$'], c: 2, a: '$5.2+5.5 = 10.7\\,\\text{N}$',
          fig: [ line(640, 130, 860, 130, 'ink', undefined, { w: 8 }), ...fold(690, '(0*t+0.75)', undefined, {}, 300, 136), both(666, 140, 666, 398), text(652, 270, '$1.75$', 'violet', undefined, { al: 'r' }) ],
          w: ['Weight at rest: $0.30\\times9.81\\times1.75 = 5.2\\,\\text{N}$', 'The bend: $\\tfrac14(0.30)(73.6) = 5.5\\,\\text{N}$', 'The whole chain weighs only $5.9\\,\\text{N}$'],
          an: 'Ten point seven. The part at rest weighs five point two. The bend pulls down on that side as well, with five point five. So the hook feels nearly twice the weight of the whole chain.' },
      ] },

      { t: 'Gently, or with a jerk?', sub: 'The price of joining', s: [
        { k: 'draw', h: 'A grain of sand gets a shock',
          n: "Now for the opposite case. Sand drops on a moving belt. A grain arrives with no speed along the belt, and it has to get up to v. Until then it slips, and it rubs. That's heat. The price is a half m u squared, where u is the jump in speed. In the folded chain there was no jump. So before you trust energy, ask one thing. Is each piece picked up gently, or with a jerk?",
          items: [
            art(190, 380, [{ d: O(40), fill: BLUE, col: 'blue' }, { d: 'M0 -40V40M-40 0H40', col: 'blue', w: 2 }], 0, { rot: '115*t', dur: .2 }), art(770, 380, [{ d: O(40), fill: BLUE, col: 'blue' }, { d: 'M0 -40V40M-40 0H40', col: 'blue', w: 2 }], 0, { rot: '115*t', dur: .2 }), { t: 'flow', close: true, pts: [[190, 338], [770, 338], ...Array.from({ length: 9 }, (_, i) => { const a = PI / 2 - i / 8 * PI; return [770 + 42 * Math.cos(a), 380 - 42 * Math.sin(a)]; }), [190, 422], ...Array.from({ length: 9 }, (_, i) => { const a = -PI / 2 - i / 8 * PI; return [190 + 42 * Math.cos(a), 380 - 42 * Math.sin(a)]; })], speed: 84, n: 46, r: 4, col: 'dim', at: 0 },
            art(300, 150, [{ d: 'M-46 -36H46L14 20H-14Z', fill: 'rgba(232,189,98,.3)', col: 'gold' }], 1), ...[0, 1, 2, 3, 4].map(i => { const u = `(t+${(i * 1.1).toFixed(1)}-5.5*floor((t+${(i * 1.1).toFixed(1)})/5.5))`, f = mn(`${u}/0.55`, 1), s = `((${u}-0.55+abs(${u}-0.55))/2)`; return { t: 'mover', x: `300+84*(${s}-1.1*(1-exp(-${s}/1.1)))`, y: `176+150*${f}^2`, r: 8, col: 'gold2', at: 1 }; }), arrow(560, 300, 660, 300, 'blue', 1, { w: 5 }), text(674, 300, 'belt: $v$', 'blue', 1),
            text(420, 150, 'slips, rubs, heats up', 'rose', 3), text(420, 205, 'lost: $\\tfrac12\\,dm\\,u^2$', 'rose', 5, { px: 26 }), text(480, 478, 'gently: use energy. With a jerk: use momentum.', 'gold', 8, { al: 'c', px: 23 }) ] },
        { k: 'eq', h: 'One rule for changing mass', lines: ['\\text{before:}\\quad mv+w\\,dm', '\\text{after:}\\quad (m+dm)(v+dv)', 'm\\,dv = F\\,dt-(v-w)\\,dm'], box: 2, at: [1, 2, 3],
          note: '$w$: the speed the new piece had before it joined.',
          n: "Here is the rule for the jerks. Take the body, and the little piece that's about to join. Write their momentum before, and after. The difference is the push from outside. So each new kilogram has to be brought from w up to v, and the body pays for it." },
        { k: 'draw', h: 'Two trucks in the rain',
          n: "Two open trucks roll through the rain, with no friction at all. The rain falls straight down, so it has no speed along the rails. Each truck has to give it some. Truck A keeps its water, and gets heavier. Truck B has a hole. Its water runs out as fast as it comes in. Which one slows down faster? Don't look at the trucks. Decide first.",
          items: [
            ...rain(110, 196, 1), ...rain(318, 402, 1), line(60, 284, 920, 284, 'dim', 0, { w: 3 }), line(60, 492, 920, 492, 'dim', 0, { w: 3 }), art(A_, 242, truck(0, 0, false), 0, { dur: .2 }), art(B_, 450, truck(0, 0, true), 0, { dur: .2 }), line(`${A_}-54`, '254-1.6*t', `${A_}+54`, '254-1.6*t', 'blue', 0, { w: 6, dur: .2 }), { t: 'mover', x: B_, y: `470+20*(2*t-floor(2*t))`, r: 4, col: 'blue', at: 4 }, text(40, 226, 'A', 'gold', 3, { px: 26 }), text(40, 434, 'B', 'gold', 4, { px: 26 }) ] },
        { k: 'q', q: 'Rain falls straight down on both trucks. A keeps the water. B lets it run out through a hole. There is no friction. Which slows down faster?',
          qn: 'So, which one slows down faster?',
          o: ['A, as it gets heavier', 'B, with the hole', 'both the same', 'B never slows down'], c: 1, a: 'B, with the hole',
          fig: [ line(580, 262, 920, 262, 'dim', undefined, { w: 3 }), line(580, 452, 920, 452, 'dim', undefined, { w: 3 }), art(740, 220, [{ d: 'M-58 -18H58V12H-58Z', fill: BLUE, col: 'blue' }].concat(truck(0, 0, false))), art(740, 410, truck(0, 0, true)), ...[690, 740, 790].flatMap(x => [arrow(x, 128, x, 160, 'blue', undefined, { w: 3 }), arrow(x, 322, x, 354, 'blue', undefined, { w: 3 })]), arrow(740, 428, 740, 448, 'blue', undefined, { w: 3 }), text(600, 216, 'A', 'gold', undefined, { px: 26 }), text(600, 406, 'B', 'gold', undefined, { px: 26 }) ],
          w: ['Same force on both at the same speed: $\\mu v$', 'B is lighter, so it is slowed more', 'A: $v = \\dfrac{mv_0}{m+\\mu t}$. B: $v = v_0e^{-\\mu t/m}$'],
          an: 'B! Both trucks pay the same for each litre that arrives. But A keeps its moving water, and water that moves is a flywheel. B throws that momentum away on the rails. Pulling the plug makes it worse.' },
        { k: 'tip', warn: true, h: 'What leaks does not push', wrong: '$F = \\dfrac{d(mv)}{dt}$: lose mass, so gain speed.',
          p: 'What leaks out has the speed of the truck. It takes its own momentum along and leaves $v$ alone. The short form works only if what **joins** was at rest.',
          n: "The trap is to write F as d by d t of m v, for everything. Then a leak would push the truck forwards. It doesn't. The water leaves at the speed of the truck, and takes its share with it.", strikeAt: 2 },
      ] },

      { t: 'A third of gravity', sub: 'Out of the heap', s: [
        { k: 'draw', h: 'Down the hole',
          n: "Here's a heap of fine chain, next to a hole in a table. One end goes through, and off it runs. Does it fall with g? No. Each link lies still in the heap, until the next one jerks it into motion. So energy is no use, and we take momentum. The hanging part is x long, and its weight is the only push. Look how lazily it goes: a steady third of g.",
          items: [
            line(70, 220, 262, 220, 'ink', 0, { w: 8 }), line(300, 220, 346, 220, 'ink', 0, { w: 8 }), pile(160, 214, 0), path([[230, 196], [262, 186], [278, 200]], 'gold', 1, { w: 7, dash: [9, 7] }), line(281, 205, 281, `225+${FALLX}`, 'gold', 1, LINK), dot(281, `225+${FALLX}`, 8, 'rose', 1, { dur: .2 }), dot(390, `225+3*${mn(FALLX, 95)}`, 11, 'blue', 2, { dur: .2 }), text(412, 232, 'a ball', 'blue', 2, { px: 18 }),
            text(560, 200, 'mass $\\lambda x$, speed $v$', 'rose', 5), text(560, 255, '$p = \\lambda x v$', 'ink', 5, { px: 24 }), text(560, 320, '$\\dfrac{dp}{dt} = \\lambda x g$', 'ink', 6, { px: 24 }), text(560, 410, '$a = \\tfrac13g$', 'gold', 7, { px: 30 }) ] },
        { k: 'eq', h: 'The trick: multiply by $p$', lines: ['\\dfrac{dp}{dt} = \\lambda gx,\\qquad p = \\lambda x\\dfrac{dx}{dt}', 'p\\,dp = \\lambda^2g\\,x^2\\,dx', '\\tfrac12\\lambda^2x^2v^2 = \\tfrac13\\lambda^2gx^3', 'v^2 = \\tfrac23gx\\quad\\Rightarrow\\quad a = \\tfrac13g'], box: 3, at: [0, 2, 3, 4],
          note: 'One third of the energy from gravity is lost in the jerks.',
          n: "Two things change at once, x and v. So here's a trick worth keeping. Multiply both sides by p. Now each side can be added up on its own. And v squared is two thirds of g x. That's a steady acceleration of g over three, and a third of the energy has gone into the jerks." },
        { k: 'q', q: 'A drop falls from rest through still mist and collects everything in its way. Its mass grows as $m = cx^3$. Its acceleration is',
          qn: 'A raindrop falls through still mist, and collects everything in its way. Its mass grows as the cube of the distance. What is its acceleration?',
          o: ['$\\tfrac13g$', '$\\tfrac14g$', '$\\tfrac16g$', '$\\tfrac17g$'], c: 3, a: '$a = \\tfrac17g$',
          fig: [ ...[[660, 190, 9], [740, 290, 20], [820, 420, 34]].map(([x, y, r]) => art(x, y, [{ d: `M0 ${-1.7 * r}C${.5 * r} ${-.8 * r} ${r} ${-.3 * r} ${r} ${.2 * r}A${r} ${r} 0 1 1 ${-r} ${.2 * r}C${-r} ${-.3 * r} ${-.5 * r} ${-.8 * r} 0 ${-1.7 * r}Z`, fill: BLUE, col: 'blue' }])), ...Array.from({ length: 26 }, (_, i) => dot(590 + (i * 97) % 330, 140 + (i * 61) % 320, 2.4, 'dim')) ],
          w: ['$p\\,dp = m^2g\\,dx = c^2g\\,x^6\\,dx$', '$\\tfrac12c^2x^6v^2 = \\tfrac17c^2gx^7$', '$v^2 = \\tfrac27gx$'],
          an: 'A seventh. The same trick: p d p is m squared g d x, and m squared goes as x to the six. Add it up, and you get a seventh. How thick the mist is makes no difference at all.' },
      ] },

      { t: 'Over the edge', sub: 'All the links together', s: [
        { k: 'draw', h: 'Slow, slow, then gone',
          n: "Lay the chain out straight on a smooth table, with a bit over the edge. Now all the links move together. No jerks, so energy is back. But look at the way it goes. The hanging part pulls. The more hangs, the harder it pulls. And the harder it pulls, the more hangs. For ages, hardly anything. And then, all at once.",
          items: [
            line(60, 220, 470, 220, 'ink', 0, { w: 8 }), line(466, 220, 466, 470, 'dim', 0, { w: 3 }), line(`180+${SX}`, 208, 480, 208, 'gold', 0, LINK), line(484, 212, 484, `212+${SX}`, 'gold', 0, LINK), dot(484, `212+${SX}`, 8, 'rose', 0, { dur: .2 }), 
            text(560, 180, 'pull: $\\lambda xg$', 'rose', 4, { px: 24 }), text(560, 230, 'mass: $\\lambda L$, all of it', 'gold', 4.5, { px: 24 }), text(560, 310, '$\\ddot x = \\dfrac gL\\,x$', 'ink', 5, { px: 28 }), text(560, 400, '$x = \\tfrac12x_0\\left(e^{qt}+e^{-qt}\\right)$', 'gold', 6, { px: 24 }), text(560, 450, '$q = \\sqrt{g/L}$', 'gold', 6.5) ] },
        { k: 'calc', h: 'The last link', q: 'A chain $1.6\\,\\text{m}$ long starts from rest on a smooth table with $0.40\\,\\text{m}$ over the edge. How fast is it when the last link leaves, and how long does that take?',
          qn: 'A chain, one point six metres long, starts from rest on a smooth table, with zero point four metres over the edge. How fast is it when the last link leaves? And how long does that take?',
          fig: [ line(590, 240, 800, 240, 'ink', undefined, { w: 8 }), line(620, 228, 808, 228, 'gold', undefined, LINK), line(812, 232, 812, 300, 'gold', undefined, LINK), both(620, 200, 806, 200), text(712, 176, '$1.2$', 'violet', undefined, { al: 'c' }), both(838, 236, 838, 300), text(854, 268, '$0.40$', 'violet') ],
          steps: [
            { s: '$\\tfrac12\\lambda Lv^2 = \\tfrac12\\lambda g\\left(L^2-x_0^2\\right)$', why: 'all links move together, so energy is safe', n: 'All the links move together, so energy is safe. Write it down.' },
            { s: '$v^2 = \\dfrac{9.81}{1.6}(2.56-0.16) = 14.7$', why: '$v = 3.8\\,\\text{m s}^{-1}$', n: 'v squared is fourteen point seven. So three point eight metres per second.' },
            { s: '$1.6 = 0.40\\times\\tfrac12\\left(e^{qt}+e^{-qt}\\right)$', why: '$q = \\sqrt{9.81/1.6} = 2.48\\,\\text{s}^{-1}$', n: 'For the time, x has to grow by a factor of four. So those two exponentials add up to eight.' },
            { s: '$e^{qt} = 7.87,\\quad t = 0.83\\,\\text{s}$', why: 'the other one is only $0.13$', n: 'One of them is nearly all of it: seven point eight seven. So q t is two point oh six, and it takes zero point eight three seconds.' } ] },
      ] },

      { t: 'Two kinds of drag', sub: 'And two kinds of ending', s: [
        { k: 'draw', h: 'Two boats cut their engines',
          n: "Two boats cut their engines, side by side. The top one feels a drag proportional to its speed. The bottom one, proportional to the speed squared. At first, the bottom one is held back more. But when it's slow, the square of its speed is next to nothing. And the top one? There's a line it will never cross. It creeps up to it, for ever. The bottom one has no line. Give it time, and it goes past.",
          items: [
            line(50, 232, 920, 232, 'blue', 0, { w: 3 }), line(50, 412, 920, 412, 'blue', 0, { w: 3 }), art('100+600*(1-exp(-0.35*t))', 222, boat, 0, { dur: .2 }), art('100+200*ln(1+1.05*t)', 402, boat, 0, { dur: .2 }), text(60, 150, 'drag $bv$', 'green', 1, { px: 24 }), text(60, 330, 'drag $kv^2$', 'green', 2, { px: 24 }), line(744, 140, 744, 440, 'rose', 6, { w: 3, dash: [8, 7] }), text(744, 468, '$d = \\dfrac{mv_0}{b}$', 'rose', 6, { al: 'c', px: 23 }) ] },
        { k: 'eq', h: 'Where does it stop?', lines: ['m\\,dv = -bv\\,dt = -b\\,dx', 'd = \\dfrac{mv_0}{b}', 'mv\\dfrac{dv}{dx} = -kv^2\\;\\Rightarrow\\; v = v_0e^{-kx/m}'], box: 1, at: [0, 2, 3],
          note: 'In practice the square law fails at low speeds, and the linear one takes over.',
          n: "Look at the momentum. v times d t is just d x. So the momentum lost is b times the distance, and when it has all gone, you've stopped. For the square law, speed falls exponentially with distance. So no distance is ever the last." },
        { k: 'q', q: 'With drag $bv$, a boat glides $16\\,\\text{m}$ after its engine is cut. A boat with the same hull is loaded to twice the mass and starts at the same speed. It glides',
          qn: 'With drag b v, a boat glides sixteen metres after its engine is cut. The same hull is now loaded to twice the mass, and starts at the same speed. How far does it glide?',
          o: ['$32\\,\\text{m}$', '$23\\,\\text{m}$', '$16\\,\\text{m}$', '$8\\,\\text{m}$'], c: 0, a: '$d = mv_0/b$: $32\\,\\text{m}$',
          fig: [ line(580, 250, 920, 250, 'blue', undefined, { w: 3 }), art(650, 240, boat), line(580, 420, 920, 420, 'blue', undefined, { w: 3 }), art(650, 410, boat.concat([{ d: 'M14 -10V-34H40V-10', fill: ROSE, col: 'rose' }])), both(650, 285, 750, 285), text(700, 308, '$16\\,\\text{m}$', 'violet', undefined, { al: 'c' }), both(650, 455, 850, 455), text(750, 480, '?', 'violet', undefined, { al: 'c' }) ],
          w: ['Twice the momentum to lose', 'The same loss for each metre', 'We took $b$ to be the same, though it sits deeper'],
          an: 'Thirty two metres. It has twice the momentum, and it loses the same amount in each metre.' },
      ] },

      { t: 'Rockets that hang about', sub: 'Gravity charges by the second', s: [
        { k: 'draw', h: 'Paying rent',
          n: "A lander hovers above the Moon. It burns fuel, and it goes nowhere. Look at the gauge. For a rocket going straight up, the speed is u log of the mass ratio, minus g t. The first part is what your fuel buys. The second part is gravity's bill, and it goes by the second. Hovering is the worst case. Every bit of fuel goes on rent.",
          items: [
            path(Array.from({ length: 45 }, (_, i) => [40 + i * 11, 470 + 8 * Math.sin(i * .5) + 5 * Math.sin(i * 1.3)]), 'dim', 0, { w: 5 }), art(260, '260+4*sin(1.7*t)', lander, 0, { s: 1.35, dur: .2 }), ...[-9, 0, 9].map((d, i) => line(260 + d, '298+4*sin(1.7*t)', `${260 + 2.2 * d}+3*sin(${17 + 3 * i}*t)`, `${372 + (i === 1 ? 26 : 0)}+9*sin(${23 + 4 * i}*t)`, 'gold', 0, { w: 7, dur: .2 })), { t: 'rect', x: 450, y: 180, w: 34, h: 220, col: 'ink', at: 2 }, line(467, 394, 467, '192+6.5*t', 'rose', 2, { w: 24, dur: .2 }), text(467, 430, 'fuel', 'rose', 2, { al: 'c' }),
            text(560, 200, '$v = u\\ln\\dfrac{m_0}{m}-gt$', 'ink', 3, { px: 28 }), text(560, 290, 'what you burn', 'green', 4), text(560, 330, 'how long you take', 'rose', 5), text(560, 410, 'hover: $u\\ln\\dfrac{m_0}{m} = gt$', 'gold', 6, { px: 24 }) ] },
        { k: 'calc', h: 'How long can it hang there?', q: 'The lander has a mass of $1500\\,\\text{kg}$, of which $600\\,\\text{kg}$ is fuel. $u = 3000\\,\\text{m s}^{-1}$ and $g = 1.62\\,\\text{m s}^{-2}$. How long can it hover?',
          qn: 'The lander has a mass of fifteen hundred kilograms, and six hundred of that is fuel. The gas leaves at three thousand metres per second. On the Moon, g is one point six two. For how long can it hover?',
          fig: [ line(580, 450, 920, 450, 'dim', undefined, { w: 4 }), art(750, 260, lander, undefined, { s: 1.5 }), line(750, 302, 750, 385, 'gold', undefined, { w: 9 }), line(738, 302, 728, 360, 'gold', undefined, { w: 6 }), line(762, 302, 772, 360, 'gold', undefined, { w: 6 }), text(750, 168, '$1500\\to900\\,\\text{kg}$', 'rose', undefined, { al: 'c' }) ],
          steps: [
            { s: '$0 = u\\ln\\dfrac{m_0}{m}-gt$', why: 'hovering: $v = 0$ all the time', n: 'Hovering means that v is zero the whole time.' },
            { s: '$t = \\dfrac ug\\ln\\dfrac{1500}{900}$', why: '$900\\,\\text{kg}$ is left at the end', n: 'So t is u over g, times the log of fifteen hundred over nine hundred.' },
            { s: '$t = 1852\\times0.511 = 946\\,\\text{s}$', why: 'about a quarter of an hour', n: 'That is nine hundred and forty six seconds. A quarter of an hour, and nothing to show for it but a view.' } ] },
        { k: 'q', q: 'Two equal rockets climb straight up from rest and burn the same fuel. One takes $60\\,\\text{s}$, the other $160\\,\\text{s}$. There is no air, and $g = 9.81\\,\\text{m s}^{-2}$. At burn-out the quick one is faster by',
          qn: 'Two equal rockets climb straight up, and burn the same fuel. One takes sixty seconds, the other a hundred and sixty. Leave out the air. How much faster is the quick one at the end?',
          o: ['nothing', '$490\\,\\text{m s}^{-1}$', '$981\\,\\text{m s}^{-1}$', 'it depends on $u$'], c: 2, a: '$g\\times100\\,\\text{s} = 981\\,\\text{m s}^{-1}$',
          fig: [ line(600, 460, 910, 460, 'dim', undefined, { w: 4 }), ...[[680, 230, '$60\\,\\text{s}$', 88], [830, 310, '$160\\,\\text{s}$', 34]].flatMap(([x, y, l, f]) => [art(x, y, [{ d: 'M0 -62C18 -40 20 -20 20 36H-20C-20 -20 -18 -40 0 -62Z', fill: BLUE, col: 'ink' }, { d: 'M-20 8L-36 40H-20M20 8L36 40H20', fill: ROSE, col: 'rose' }]), line(x, y + 44, x, y + 44 + f, 'gold', undefined, { w: 13 }), text(x, y - 92, l, 'rose', undefined, { al: 'c' })]) ],
          w: ['$u\\ln(m_0/m)$ is the same for both', 'Only $gt$ differs: $9.81\\times(160-60)$'],
          an: 'Nine hundred and eighty one. What they bought is the same, so u drops out. The slow one just paid gravity for a hundred seconds more.' },
        { k: 'draw', h: 'So go as fast as you can?',
          n: "Without air, yes. With air there's a second bill. Count the cost of each metre. Gravity's part is m g over v: it falls as you hurry. The air's part is k v: it grows. Add them up, and there's a lowest point, where the two bills are equal. There, the drag is m g. So climb at the speed at which you'd fall, your terminal speed.",
          items: [
            { t: 'graph', x: 110, y: 130, w: 430, h: 330, xr: [0, 3.2], yr: [0, 4.2], xt: [[1, '1'], [2, '2'], [3, '3']], fns: [{ f: '1/x', col: 'rose', a: .25, dash: [8, 6] }, { f: 'x', col: 'green', dash: [8, 6] }, { f: '1/x+x', col: 'gold', a: .26, w: 4 }], seq: true, at: 2, dur: 7, trace: { f: 2, x: '1+1.1*exp(-0.25*t)*cos(0.9*t)*0.6+0.2*exp(-0.25*t)' } },
            text(126, 116, 'cost of each metre', 'dim', 2, { px: 18 }), text(560, 500, 'speed / terminal speed', 'dim', 2, { px: 18, al: 'r' }), text(600, 190, 'gravity: $\\dfrac{mg}v$', 'rose', 3, { px: 24 }), text(600, 265, 'air: $kv$', 'green', 4, { px: 24 }), text(600, 345, 'least: $kv^2 = mg$', 'gold', 6, { px: 26 }), text(600, 405, 'thrust there: $2mg$', 'ink', 6.5, { px: 24 }) ] },
        { k: 'tip', oly: true, h: 'Why a whip cracks',
          p: 'Lay the folded chain on ice and throw one end at $v_0$. No gravity, no loss: $v = v_0\\sqrt{\\dfrac{L}{L-x}}$. Energy is kept, momentum goes into your hand. On a sand belt it is the other way round.',
          n: "Take the folded chain again, on ice, and throw one end. The energy stays in, while the moving part shrinks. A real whip gets thinner as well, and its tip goes through the sound barrier. That's the crack." },
      ] },

      { t: 'Round 2 practice', sub: 'Pulling a chain out of a heap', s: [
        { k: 'tip', h: 'Round 2: name your system',
          p: 'Write: "System: the moving part at time $t$, and the piece $dm$ that joins in $dt$." Then momentum before, momentum after, push from outside. If you use energy, say why none is lost.',
          n: "For Round Two, name your system before you write a symbol. The moving part, and the piece that joins it. Momentum before, momentum after. Examiners can't give marks for a system that only you know about." },
        { k: 'xq', ctx: 'A chain with $\\lambda = 0.40\\,\\text{kg m}^{-1}$ lies in a heap. Its end is pulled straight up by a steady force $F = 12\\,\\text{N}$. $y$ is the height of the end.',
          ctxn: 'In the style of Round Two. A chain has zero point four kilograms in each metre, and lies in a heap on the floor. Its end is pulled straight up, by a steady force of twelve newtons. The end is at a height y.',
          fig: [ line(600, 462, 900, 462, 'dim'), pile(720, 458), line(775, 420, 775, 260, 'gold', undefined, LINK), arrow(775, 250, 775, 170, 'rose', undefined, { w: 6 }), text(792, 194, '$F$', 'rose'), both(840, 262, 840, 460), text(856, 360, '$y$', 'violet') ],
          parts: [
            { q: 'Show that $v^2 = \\dfrac F\\lambda-\\tfrac23gy$.', qn: 'Show that v squared is F over lambda, minus two thirds of g y.', m: 4,
              a: ['B1 The links in the heap are at rest: $p = \\lambda yv$', 'M1 $\\dfrac{dp}{dt} = F-\\lambda yg$', 'M1 $p\\,dp = (F-\\lambda gy)\\,\\lambda y\\,dy$', 'A1 $\\tfrac12\\lambda^2y^2v^2 = \\tfrac12\\lambda Fy^2-\\tfrac13\\lambda^2gy^3$, and divide'],
              an: 'One mark for the momentum, lambda y v, with the heap at rest. One for the two forces. One for multiplying by p. Then add up each side, and divide.' },
            { q: 'How high does the end get?', m: 2,
              a: ['M1 $v = 0$: $y = \\dfrac{3F}{2\\lambda g}$', 'A1 $y = 4.6\\,\\text{m}$'],
              an: 'Put v equal to zero. y is three F, over two lambda g. Four point six metres. At three point one, the weight already equals the force. It overshoots by half.' },
            { q: 'What share of the work is lost by then?', qn: 'What share of the work has been lost by then?', m: 3,
              a: ['M1 Work done: $Fy$', 'M1 Energy gained: $\\tfrac12\\lambda gy^2 = \\tfrac34Fy$', 'A1 One quarter is lost'],
              an: 'The work is F y. The chain is at rest again, so it has only height: half lambda g y squared. That is three quarters of F y. One quarter went into the jerks.' } ] },
        { k: 'sum', p: ['Gentle: energy is safe. With a jerk: $\\tfrac12\\,dm\\,u^2$ is lost', '$m\\,dv = F\\,dt-(v-w)\\,dm$', 'Folded chain: faster than $g$, pulled by $\\tfrac14\\lambda v^2$', 'Growing bodies: multiply by $p$. $a = g/(2n+1)$', 'Drag $bv$: a last place, $mv_0/b$. Drag $kv^2$: none', 'Rockets: gravity charges by the second'],
          n: "Let's put it all together. When mass joins, ask how. Gently, and energy is safe. With a jerk, and you need momentum. What leaks out takes only its own share. Drag with v gives you a last place, drag with v squared doesn't. And next time somebody tells you that nothing falls faster than g, hand them a chain." },
      ] },
    ],
  });
  function ball() { return Object.assign(dot(390, `120+360*${XB}`, 15, 'blue', 4), NOW); }
})();
