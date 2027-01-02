// BPhO Round 0, 4.2 Momentum and collisions. Video lesson script (format: beyond/FORMAT.md section 7).
// Colours: the heavy or first body gold, the light or second body rose, forces red, water blue, results lime.
(function () {
  const mn = (a, b) => `((${a}+${b}-abs(${a}-${b}))/2)`, mx = (a, b) => `((${a}+${b}+abs(${a}-${b}))/2)`, loop = T => `(t-${T}*floor(t/${T}))`, aft = (u, c) => mx(`(${u}-${c})`, 0);
  // a body at x0 moving at v0 until the time c, and at v1 after it, over and over with period T
  const hit = (x0, v0, c, v1, T) => `${x0}+${v0}*${mn(loop(T), c)}+${v1}*${aft(loop(T), c)}`;
  const FILL = 'rgba(232,189,98,.22)', ROSE = 'rgba(240,130,130,.22)';
  const cart = (w, h, c, x, y, at, o) => Object.assign({ t: 'art', x, y, paths: [{ d: `M${-w / 2} -14H${w / 2}V${-14 - h}H${-w / 2}Z`, fill: c }, { d: `M${-w / 2 + 6} -7a7 7 0 1 0 14 0a7 7 0 1 0 -14 0M${w / 2 - 20} -7a7 7 0 1 0 14 0a7 7 0 1 0 -14 0`, fill: 'ink' }], at, dur: .5 }, o);
  const ball = (x, y, r, col, at, o) => Object.assign({ t: 'circle', x, y, r, col, fill: col, at }, o), txt = (x, y, s, col, at, o) => Object.assign({ t: 'text', x, y, s, col, at, al: 'c' }, o);
  const floor = (x1, x2, y, at) => ({ t: 'line', x1, y1: y, x2, y2: y, col: 'dim', w: 3, at });
  // the two balls: a drop of 30 px with g = 100 px/s^2 lands at 77.5 px/s after 0.775 s; the small one leaves at 232.4 px/s and rises 270 px
  const B = loop(6.2), big = `405+50*${mn(B, .775)}^2-77.5*${mn(aft(B, .775), 1.55)}+50*${mn(aft(B, .775), 1.55)}^2`, top = `348+50*${mn(B, .775)}^2-232.4*${mn(aft(B, .775), 4.648)}+50*${mn(aft(B, .775), 4.648)}^2`, alone = `423+50*${mn(loop(3.1), .775)}^2-77.5*${mn(aft(loop(3.1), .775), 1.55)}+50*${mn(aft(loop(3.1), .775), 1.55)}^2-50*${aft(loop(3.1), 2.325)}*(1.55-${aft(loop(3.1), 2.325)})`;
  // the bullet and the block: in at 500 px/s, then a swing of 0.6 rad on strings of 250 px
  const S = loop(4.96), TH = `(0.6*sin(1.5*${aft(S, .77)}))`, bx = `(500+250*sin(${TH}))`, by = `(130+250*cos(${TH}))`;

  BVL.add('b0-4-2', {
    title: 'Momentum and collisions',
    intro: 'Things crash, stick, bounce and blow apart, and one total never changes. Learn to see which kind of collision it is, use the relative speed rule instead of a quadratic, and catch the options that come from a lost minus sign.',
    chapters: [
      { t: 'The ball that beats the drop', sub: 'Nine times as high', s: [
        { k: 'draw', h: 'Two balls dropped together',
          n: "Drop a tennis ball and it bounces back to where you let go, at the very best. Now rest the same ball on top of a basketball, and drop the two together. Watch the small one. It goes up like a cork. In the perfect version it reaches nine times the height it fell from, which indoors means the ceiling light. Nobody added any energy. So where did it come from, and why nine?",
          items: [
            floor(80, 880, 482, 0), ball(300, alone, 11, 'rose', 0), txt(300, 512, 'on its own', 'dim', 0),
            { t: 'line', x1: 210, y1: 423, x2: 390, y2: 423, col: 'dim', w: 1.6, dash: [6, 7], at: 0 },
            ball(620, big, 45, 'gold', 1), ball(620, top, 11, 'rose', 1), txt(620, 512, 'on a basketball', 'dim', 1),
            { t: 'line', x1: 510, y1: 348, x2: 760, y2: 348, col: 'dim', w: 1.6, dash: [6, 7], at: 2 }, txt(770, 348, 'start', 'dim', 2, { al: 'l' }),
            { t: 'line', x1: 510, y1: 108, x2: 760, y2: 108, col: 'lime', w: 1.6, dash: [6, 7], at: 4 }, txt(770, 112, '$9h$', 'lime', 4, { al: 'l', px: 24 }) ] },
        { k: 'pts', h: 'By the end you can', p: ['Turn a force–time graph into a speed', 'Use momentum for anything that sticks, bounces or bursts', 'Replace the energy equation by one line about speeds', 'Cut a bullet-and-block question into two stages', 'Explain the nine'],
          n: "By the end you'll do that in your head, in four short lines. We'll take g as ten all the way, as you can in Round 0. First, what does a push really change?" } ] },

      { t: 'What a push changes', sub: 'Impulse is force times time', s: [
        { k: 'draw', h: 'The same catch, twice',
          n: "Momentum is mass times velocity. To change it you need a force, and the force has to last. Force times time equals the change of momentum, and we call it the impulse. Catch a cricket ball with stiff hands, and the force is huge but soon over. Pull your hands back, and the force is small but lasts longer. The two areas are equal, because the ball loses the same momentum both times. Your fingers can tell the difference.",
          items: [
            { t: 'text', x: 610, y: 150, s: '$F\\,\\Delta t = \\Delta p$', px: 27, col: 'lime', at: 2 },
            { t: 'graph', x: 110, y: 160, w: 740, h: 290, xr: [0, 11], yr: [0, 11], fns: [{ f: '10-10*abs(x-2)', a: 1, b: 3, col: 'rose', fill: ROSE }], at: 3, dur: 1.6 }, txt(282, 200, 'stiff hands', 'rose', 3, { al: 'l' }),
            { t: 'graph', x: 110, y: 160, w: 740, h: 290, xr: [0, 11], yr: [0, 11], fns: [{ f: '2.222-0.4938*abs(x-5.5)', a: 1, b: 10, col: 'gold', fill: FILL }], at: 4, dur: 1.6 }, txt(560, 372, 'hands pulled back', 'gold', 4, { al: 'l' }),
            txt(124, 138, 'force', 'dim', 3, { al: 'l', px: 17 }), txt(860, 480, 'time', 'dim', 3, { al: 'r', px: 17 }),
            { t: 'text', x: 610, y: 215, s: 'same area', px: 22, col: 'lime', at: 5 } ] },
        { k: 'draw', h: 'Coming back adds the speeds',
          n: "Here's where most marks leak away. A ball arrives at fifteen metres a second and leaves at ten the other way. What's its change of velocity? Five is the tempting answer. But look at the velocities on a line. Going right is plus fifteen, and going left is minus ten. From one to the other is twenty five. First the wall has to take away the fifteen, and then it has to give ten back.",
          items: [
            { t: 'rect', x: 802, y: 120, w: 26, h: 150, col: 'ink', fill: 'rgba(240,244,232,.25)', at: 0 }, floor(120, 802, 262, 0),
            ball(hit(250, 150, 3.587, -100, 8.2), 246, 14, 'gold', 1),
            { t: 'arrow', x1: 300, y1: 150, x2: 450, y2: 150, col: 'gold', at: 1 }, txt(462, 150, '$15$ in', 'gold', 1, { al: 'l' }), { t: 'arrow', x1: 400, y1: 195, x2: 300, y2: 195, col: 'rose', at: 1.6 }, txt(462, 195, '$10$ out', 'rose', 1.6, { al: 'l' }),
            { t: 'arrow', x1: 180, y1: 400, x2: 800, y2: 400, col: 'dim', w: 2, at: 4 }, ...[[-10, 280], [0, 480], [15, 780]].map(([v, x]) => ({ t: 'line', x1: x, y1: 391, x2: x, y2: 409, col: 'ink', w: 2, at: 4 })),
            txt(480, 432, '$0$', 'dim', 4), txt(780, 432, '$+15$', 'gold', 5), ball(780, 400, 8, 'gold', 5), txt(280, 432, '$-10$', 'rose', 5.5), ball(280, 400, 8, 'rose', 5.5),
            { t: 'arrow', x1: 770, y1: 360, x2: 284, y2: 360, col: 'lime', w: 4, at: 6 }, txt(530, 335, 'change: $25\\,\\text{m s}^{-1}$', 'lime', 6, { px: 22 }), txt(480, 480, 'velocity', 'dim', 4, { px: 17 }) ] },
        { k: 'calc', h: 'The peak of a kick', q: 'A $0.40\\,\\text{kg}$ football arrives at $10\\,\\text{m s}^{-1}$ and is kicked straight back at $20\\,\\text{m s}^{-1}$. Contact lasts $0.020\\,\\text{s}$, and the force rises steadily, then falls steadily. Find the peak force.',
          qn: 'A football of nought point four kilograms arrives at ten metres per second, and is kicked straight back at twenty. Contact lasts nought point nought two seconds. The force rises steadily and then falls steadily. What is its peak?',
          fig: [ { t: 'graph', x: 620, y: 190, w: 280, h: 220, xr: [0, 2.3], yr: [0, 1.25], fns: [{ f: '1-abs(x-1)', a: 0, b: 2, col: 'rose', fill: ROSE }], xt: [[2, '0.020']], yt: [[1, 'peak']] }, { t: 'text', x: 634, y: 168, s: 'force', px: 17, col: 'dim' }, { t: 'text', x: 912, y: 452, s: 'time / s', al: 'r', px: 17, col: 'dim' }, txt(742, 350, '$12\\,\\text{N s}$', 'lime', undefined, { step: 1 }) ],
          steps: [
            { s: 'Change of velocity: $10 + 20 = 30\\,\\text{m s}^{-1}$', why: 'it comes back, so add', n: 'It comes back, so add the speeds. Thirty metres per second.' },
            { s: '$\\Delta p = 0.40\\times30 = 12\\,\\text{N s}$', why: 'this is the area of the graph', n: 'Times the mass: twelve newton seconds. That is the area under the graph.' },
            { s: '$\\tfrac12\\times0.020\\times F = 12$', why: 'a triangle: half base times height', n: 'The area is a triangle, so a half times nought point nought two times the peak is twelve.' },
            { s: '$F = 1200\\,\\text{N}$', why: 'twice the average force', n: 'The peak is twelve hundred newtons, about the weight of two students. Forget the half and you get six hundred, which is the average.' } ] },
        { k: 'q', q: 'A $0.20\\,\\text{kg}$ ball hits a wall at $8\\,\\text{m s}^{-1}$ and bounces straight back at $6\\,\\text{m s}^{-1}$. Contact lasts $0.010\\,\\text{s}$. The average force is',
          qn: 'A ball of nought point two kilograms hits a wall at eight metres per second, and bounces straight back at six. Contact lasts a hundredth of a second. What is the average force?',
          o: ['$40\\,\\text{N}$', '$160\\,\\text{N}$', '$280\\,\\text{N}$', '$560\\,\\text{N}$'], c: 2, a: '$F = \\dfrac{0.20\\times14}{0.010} = 280\\,\\text{N}$',
          w: ['It reverses: the change of velocity is $8 + 6 = 14$', '$\\Delta p = 2.8\\,\\text{N s}$ in a hundredth of a second', '$40$ subtracts the speeds; $160$ only stops the ball; $560$ is a peak'],
          an: 'Two hundred and eighty newtons. Eight and six add to fourteen. Times nought point two is two point eight, and dividing by a hundredth gives two hundred and eighty. Forty subtracts the speeds, and a hundred and sixty forgets that the ball came back.' } ] },

      { t: 'The total that never changes', sub: 'Conservation, and things that stick', s: [
        { k: 'draw', h: 'Equal pushes for equal times',
          n: "Now let two trolleys collide. While they touch, each one pushes the other. Newton's third law says the pushes are equal and opposite. And they last for exactly the same time. So the two impulses cancel: whatever momentum one loses, the other gains. The bar at the bottom is the total. It changes hands, and it never changes length. All it asks is that nothing outside gives a push.",
          items: [
            floor(60, 900, 262, 0), cart(90, 44, 'gold', hit(130, 90, 2.889, 45, 7), 260, 0), cart(60, 30, 'rose', hit(465, 0, 2.889, 90, 7), 260, 0), txt(70, 130, '$2m$', 'gold', 0), txt(70, 165, '$m$', 'rose', 0),
            { t: 'arrow', x1: 420, y1: 140, x2: 330, y2: 140, col: 'red', w: 4, at: 2 }, txt(375, 166, 'on gold', 'gold', 2, { px: 17 }), { t: 'arrow', x1: 480, y1: 140, x2: 570, y2: 140, col: 'red', w: 4, at: 2 }, txt(525, 166, 'on pink', 'rose', 2, { px: 17 }), txt(600, 140, 'same size, same time', 'dim', 3, { al: 'l' }),
            txt(150, 350, 'before', 'dim', 5, { al: 'r' }), { t: 'rect', x: 170, y: 330, w: 480, h: 40, col: 'gold', fill: FILL, at: 5 }, txt(150, 430, 'after', 'dim', 5.5, { al: 'r' }), { t: 'rect', x: 170, y: 410, w: 240, h: 40, col: 'gold', fill: FILL, at: 5.5 }, { t: 'rect', x: 410, y: 410, w: 240, h: 40, col: 'rose', fill: ROSE, at: 5.5 }, txt(680, 390, 'same total', 'lime', 6, { al: 'l', px: 22 }) ] },
        { k: 'eq', h: 'How much energy survives if they stick?', lines: ['E_k = \\tfrac12mv^2 = \\frac{p^2}{2m}', '\\text{before: }\\frac{p^2}{2m}\\qquad \\text{after: }\\frac{p^2}{2(m+M)}', '\\frac{\\text{after}}{\\text{before}} = \\frac{m}{m+M}'], box: 2, at: [0, 2, 4], note: '$m$ moving, $M$ at rest, and they stick.',
          n: "Kinetic energy can be written with momentum: p squared over two m. That's worth learning. Now let m hit M at rest, and stick. The momentum is the same number before and after, and only the mass has grown. So the fraction left is m over m plus M. Hit a cliff, and nothing survives." },
        { k: 'q', q: 'A $2\\,\\text{kg}$ trolley at $5\\,\\text{m s}^{-1}$ hits a $3\\,\\text{kg}$ trolley at rest and sticks. What fraction of the kinetic energy is lost?',
          qn: 'A two kilogram trolley at five metres per second hits a three kilogram trolley at rest, and they stick. What fraction of the kinetic energy is lost?',
          o: ['$\\tfrac25$', '$\\tfrac35$', '$0$', '$\\tfrac{21}{25}$'], c: 1, a: 'Lost: $1 - \\tfrac25 = \\tfrac35$',
          w: ['Left: $\\dfrac{m}{m+M} = \\tfrac25$', 'Check: $25\\,\\text{J}$ before; $V = 2$, so $10\\,\\text{J}$ after', '$\\tfrac25$ answers the wrong question; $\\tfrac{21}{25}$ forgets that the moving mass has grown'],
          an: 'Three fifths. The fraction left is two over five, so three fifths is gone. Two fifths is sitting there for anyone who stops one line early and answers a question nobody asked.' },
        { k: 'tip', warn: true, h: 'Sticking means energy is lost', wrong: '$\\tfrac12mu^2 = \\tfrac12(m+M)V^2$', strikeAt: 1, p: 'If things stick, couple, crumple or get embedded, use momentum only. Kinetic energy is conserved in elastic collisions, and in no others.',
          n: "So here's the classic mistake. Somebody sees a crash, and sets the kinetic energies equal. That only works for elastic collisions. If things stick, couple or get embedded, the energy goes into heat and bent metal, and momentum is your only friend." } ] },

      { t: 'Bounces without squares', sub: 'The relative speed rule', s: [
        { k: 'eq', h: 'Elastic: divide energy by momentum',
          lines: ['m_1(u_1 - v_1) = m_2(v_2 - u_2)', 'm_1(u_1^2 - v_1^2) = m_2(v_2^2 - u_2^2)', 'u_1 + v_1 = u_2 + v_2', 'u_1 - u_2 = v_2 - v_1'], box: 3, at: [0, 1, 3, 4], note: 'Speed of approach = speed of separation.',
          n: "For an elastic collision, put each body on its own side. Here's the momentum line, and here's the energy line, with the halves cancelled. The energy line is made of differences of squares. Divide it by the momentum line, and the masses and the squares all vanish. Shuffle it, and you get the best rule in this lesson: they separate as fast as they approached." },
        { k: 'draw', h: 'Three kilograms hits one',
          n: "Try it. A three kilogram ball at four metres a second hits a one kilogram ball at rest. They approach at four, so they must separate at four. The momentum is twelve, and it has to stay twelve. Two and six does both: six minus two is four, and three twos plus six is twelve. No quadratic. You could do that on a bus.",
          items: [
            floor(60, 900, 292, 0), ball(hit(110, 88, 3.58, 44, 6.7), 258, 32, 'gold', 1), ball(hit(479, 0, 3.58, 132, 6.7), 268, 22, 'rose', 1),
            txt(110, 150, '$3\\,\\text{kg}$ at $4$', 'gold', 1, { al: 'l' }), txt(479, 150, '$1\\,\\text{kg}$ at rest', 'rose', 1),
            txt(120, 360, 'separate at 4:', 'dim', 2, { al: 'l' }), txt(330, 360, '$v_2 - v_1 = 4$', 'ink', 2, { al: 'l' }), txt(120, 410, 'momentum:', 'dim', 3, { al: 'l' }), txt(330, 410, '$3v_1 + v_2 = 12$', 'ink', 3, { al: 'l' }),
            txt(620, 385, '$v_1 = 2,\\quad v_2 = 6$', 'lime', 4, { al: 'l', px: 26 }) ] },
        { k: 'draw', h: 'Three collisions to know by heart',
          n: "Learn these three by sight. Equal masses, one at rest: the mover stops dead, and the other leaves with its speed. Equal masses, both moving: they simply swap velocities. And a light ball against something enormous comes straight back at the same speed. In all three, check the gap between the speeds. It is the same after as before.",
          items: [
            txt(50, 128, 'equal: stop and go', 'dim', 1, { al: 'l', px: 18 }), floor(60, 900, 202, 1), ball(hit(120, 110, 2.873, 0, 7), 180, 21, 'gold', 1), ball(hit(479, 0, 2.873, 110, 7), 180, 21, 'rose', 1),
            txt(50, 250, 'equal: swap', 'dim', 2, { al: 'l', px: 18 }), floor(60, 900, 332, 2), ball(hit(120, 100, 4.2375, -60, 7), 310, 21, 'gold', 2), ball(hit(840, -60, 4.2375, 100, 7), 310, 21, 'rose', 2),
            txt(50, 380, 'light against very heavy', 'dim', 3, { al: 'l', px: 18 }), floor(60, 900, 492, 3), ball(hit(120, 110, 3.445, -110, 7), 479, 12, 'rose', 3), ball(560, 441, 50, 'gold', 3) ] },
        { k: 'q', q: 'A ball at $8\\,\\text{m s}^{-1}$ meets a lorry coming towards it at $12\\,\\text{m s}^{-1}$, and bounces off elastically. How fast does it leave, measured from the road?',
          qn: 'A ball at eight metres per second meets a lorry coming towards it at twelve. It bounces off elastically. How fast does the ball leave, measured from the road?',
          o: ['$20\\,\\text{m s}^{-1}$', '$8\\,\\text{m s}^{-1}$', '$24\\,\\text{m s}^{-1}$', '$32\\,\\text{m s}^{-1}$'], c: 3, a: '$12 + 20 = 32\\,\\text{m s}^{-1}$',
          w: ['Approach: $8 + 12 = 20$, so they separate at $20$', 'The lorry still does $12$, so the ball does $12 + 20$', '$20$ is only the speed relative to the lorry'],
          an: 'Thirty two metres per second. They approach at twenty, so they separate at twenty. The lorry carries on at twelve without noticing, so the ball has to be doing thirty two. Twenty is the speed seen by the driver.' },
        { k: 'calc', h: 'Explain the nine', q: 'A light ball sits on a very heavy one. Both fall from a height $h$, and every bounce is elastic. How high does the light ball go?',
          qn: 'Back to the two balls. A light ball sits on a very heavy one. Both fall from a height h, and every bounce is elastic. How high does the light ball go?',
          fig: [
            floor(590, 930, 462), ball(660, 412, 42, 'gold'), ball(660, 300, 12, 'rose'), { t: 'arrow', x1: 720, y1: 440, x2: 720, y2: 380, col: 'gold', step: 0 }, { t: 'text', x: 730, y: 410, s: '$v$', col: 'gold', step: 0 }, { t: 'arrow', x1: 660, y1: 222, x2: 660, y2: 280, col: 'rose', step: 0 }, { t: 'text', x: 674, y: 236, s: '$v$', col: 'rose', step: 0 },
            ball(850, 412, 42, 'gold', undefined, { step: 2 }), ball(850, 344, 12, 'rose', undefined, { step: 2 }), { t: 'arrow', x1: 850, y1: 322, x2: 850, y2: 172, col: 'rose', step: 2 }, { t: 'text', x: 864, y: 200, s: '$3v$', col: 'rose', px: 24, step: 2 }, { t: 'arrow', x1: 908, y1: 440, x2: 908, y2: 380, col: 'gold', step: 2 }, { t: 'text', x: 918, y: 410, s: '$v$', col: 'gold', step: 2 } ],
          steps: [
            { s: 'Both land at speed $v$; the heavy ball turns round first', why: 'it reaches the floor first', n: 'Both reach the floor at the same speed, v. The heavy ball hits first and turns round, so it goes up at v, while the light one is still coming down at v.' },
            { s: 'They approach at $2v$, so they separate at $2v$', why: 'elastic', n: 'They approach at two v. So they separate at two v.' },
            { s: 'Light ball: $v + 2v = 3v$', why: 'the heavy one still goes up at about $v$', n: 'The heavy one still goes up at about v. The light one has to be two v faster, so it leaves at three v.' },
            { s: 'Height $\\propto v^2$: it rises $3^2h = 9h$', why: 'from $v^2 = 2gh$', n: "And height goes as speed squared. Three squared is nine. The energy comes out of the basketball, which bounces a little lower than it would have. It doesn't complain." } ] } ] },

      { t: 'Flying apart', sub: 'Who gets the energy?', s: [
        { k: 'draw', h: 'One push, two trolleys',
          n: "Run a collision backwards and you have an explosion. Two trolleys stand still, with a squeezed spring between them. Let go. The total momentum was zero, so it stays zero: equal amounts, in opposite directions. The one with a third of the mass gets three times the speed. And with equal momenta, p squared over two m says it gets three times the energy as well. The small one is always the dangerous one.",
          items: [
            floor(40, 920, 302, 0), cart(64, 30, 'rose', 418, 300, 1, { until: 2 }), cart(110, 54, 'gold', 542, 300, 1, { until: 2 }), { t: 'path', pts: [[450, 270], [453, 260], [459, 280], [465, 260], [471, 280], [477, 260], [483, 280], [487, 270]], col: 'ink', w: 2.4, at: 1, until: 2, dur: .4 },
            cart(64, 30, 'rose', hit(418, 0, .4, -165, 2.5), 300, 2), cart(110, 54, 'gold', hit(542, 0, .4, 55, 2.5), 300, 2),
            txt(160, 150, '$m$', 'rose', 1), txt(760, 150, '$3m$', 'gold', 1),
            { t: 'arrow', x1: 440, y1: 370, x2: 290, y2: 370, col: 'rose', w: 4, at: 3 }, { t: 'arrow', x1: 480, y1: 370, x2: 630, y2: 370, col: 'gold', w: 4, at: 3 }, txt(460, 402, 'equal and opposite momenta', 'dim', 3, { px: 18 }),
            txt(160, 192, 'speed $3v$', 'rose', 4), txt(760, 192, 'speed $v$', 'gold', 4), txt(160, 448, '$3E$', 'rose', 5, { px: 26 }), txt(760, 448, '$E$', 'gold', 5, { px: 26 }), txt(460, 470, '$\\dfrac{E_1}{E_2} = \\dfrac{m_2}{m_1}$', 'lime', 5, { px: 22 }) ] },
        { k: 'q', q: 'A shell at rest bursts into pieces of $2\\,\\text{kg}$ and $8\\,\\text{kg}$, which share $50\\,\\text{J}$ of kinetic energy. The $2\\,\\text{kg}$ piece gets',
          qn: 'A shell at rest bursts into pieces of two and eight kilograms, which share fifty joules of kinetic energy. How much does the two kilogram piece get?',
          o: ['$40\\,\\text{J}$', '$25\\,\\text{J}$', '$10\\,\\text{J}$', '$12.5\\,\\text{J}$'], c: 0, a: '$\\tfrac{8}{10}\\times50 = 40\\,\\text{J}$',
          w: ['Same size of momentum: energy goes as $1/\\text{mass}$', 'Masses $2 : 8$, so energies $8 : 2$', '$10$ gives the big share to the big piece; $25$ shares equally'],
          an: 'Forty joules. The masses are two to eight, so the energies are eight to two, and the light piece takes eight tenths. Ten joules hands the big share to the big piece, which feels fair, and is wrong.' } ] },

      { t: 'A bullet and a block', sub: 'Two stages, two laws', s: [
        { k: 'draw', h: 'Crash first, then swing',
          n: "A bullet flies into a block hanging on strings, and the block swings up. This is two questions in one coat. The crash is over in an instant. In the crash, momentum is kept and most of the kinetic energy is lost. After that comes the swing. In the swing, energy is kept, and momentum isn't, because gravity and the strings are pulling all the time. Crash: momentum. Swing: energy.",
          items: [
            { t: 'line', x1: 400, y1: 130, x2: 600, y2: 130, col: 'ink', w: 4, at: 0 },
            { t: 'line', x1: 472, y1: 130, x2: `${bx}-28`, y2: by, col: 'dim', w: 2, at: 0, dur: .3 }, { t: 'line', x1: 528, y1: 130, x2: `${bx}+28`, y2: by, col: 'dim', w: 2, at: 0, dur: .3 },
            { t: 'circle', x: `60+500*${mn(S, .88)}+${bx}-500`, y: `${by}+28`, r: 7, col: 'rose', fill: 'rose', at: 0, dur: .3 },
            { t: 'art', x: bx, y: by, paths: [{ d: 'M-45 0H45V56H-45Z', fill: 'gold' }], at: 0, dur: .3 },
            { t: 'line', x1: 420, y1: 436, x2: 760, y2: 436, col: 'dim', w: 1.6, dash: [6, 7], at: 3 }, { t: 'line', x1: 660, y1: 392.3, x2: 760, y2: 392.3, col: 'dim', w: 1.6, dash: [6, 7], at: 5 }, { t: 'brace', x1: 744, y1: 392.3, x2: 744, y2: 436, at: 5 }, txt(758, 414, '$h$', 'ink', 5, { al: 'l' }),
            txt(70, 180, '1  Crash', 'rose', 2, { al: 'l', px: 24 }), txt(70, 222, '$mv = (m+M)V$', 'ink', 3, { al: 'l' }), txt(70, 258, 'energy is lost', 'dim', 3.5, { al: 'l', px: 18 }),
            txt(690, 180, '2  Swing', 'gold', 4, { al: 'l', px: 24 }), txt(690, 222, '$\\tfrac12V^2 = gh$', 'ink', 5, { al: 'l' }), txt(690, 258, 'energy is kept', 'dim', 5.5, { al: 'l', px: 18 }) ] },
        { k: 'calc', h: 'How fast was the bullet?', q: 'A $5.0\\,\\text{g}$ bullet stops in a $0.995\\,\\text{kg}$ block on strings, and the block rises $0.45\\,\\text{m}$. Find the speed of the bullet. Take $g = 10\\,\\text{m s}^{-2}$.',
          qn: 'A five gram bullet stops inside a block of nought point nine nine five kilograms, hanging on strings. The block rises by nought point four five metres. How fast was the bullet?',
          fig: [
            { t: 'line', x1: 640, y1: 130, x2: 780, y2: 130, col: 'ink', w: 4 }, { t: 'line', x1: 680, y1: 130, x2: 680, y2: 380, col: 'dim', w: 2 }, { t: 'line', x1: 730, y1: 130, x2: 730, y2: 380, col: 'dim', w: 2 }, { t: 'rect', x: 665, y: 380, w: 80, h: 50, col: 'gold', fill: FILL },
            { t: 'line', x1: 680, y1: 130, x2: 821, y2: 336, col: 'dim', w: 1.6, dash: [5, 6] }, { t: 'line', x1: 730, y1: 130, x2: 871, y2: 336, col: 'dim', w: 1.6, dash: [5, 6] }, { t: 'rect', x: 806, y: 336, w: 80, h: 50, col: 'gold' },
            { t: 'line', x1: 745, y1: 430, x2: 925, y2: 430, col: 'dim', w: 1.4, dash: [4, 5] }, { t: 'brace', x1: 905, y1: 386, x2: 905, y2: 430 }, { t: 'text', x: 850, y: 452, s: '$0.45\\,\\text{m}$', al: 'c', px: 18 },
            { t: 'arrow', x1: 590, y1: 405, x2: 655, y2: 405, col: 'rose' }, { t: 'text', x: 620, y: 380, s: '$v$', al: 'c', col: 'rose' } ],
          steps: [
            { s: 'Swing: $V = \\sqrt{2\\times10\\times0.45} = 3.0\\,\\text{m s}^{-1}$', why: 'start from the end you know', n: 'Start from the end you know, which is the swing. V squared is two g h, which is nine. So the block set off at three.' },
            { s: 'Crash: $0.0050\\,v = 1.00\\times3.0$', why: 'block and bullet make exactly $1\\,\\text{kg}$', n: 'Now the crash. Block and bullet together make one kilogram, so the momentum is three.' },
            { s: '$v = 600\\,\\text{m s}^{-1}$', why: 'divide by five thousandths', n: 'Divide by five thousandths of a kilogram. Six hundred metres per second.' },
            { s: 'Check: $900\\,\\text{J}$ in, $4.5\\,\\text{J}$ left', why: '$\\dfrac{m}{m+M} = 0.5\\%$', n: 'And check the energy. Nine hundred joules went in, and four and a half came out as motion. Half a percent, just as m over m plus M says. The rest warmed the block.' } ] } ] },

      { t: 'Jets, a puzzle and the exam', sub: 'One more use, then a full question', s: [
        { k: 'draw', h: 'A hose against a wall',
          n: "Water keeps coming, so count what arrives each second. In one second, a length v of the jet reaches the wall. Its mass is density times area times v. It loses its forward velocity, v, and runs off sideways. So the momentum lost each second, which is the force, is rho A v squared. Twice the speed: twice as much water, each bit with twice the momentum.",
          items: [
            { t: 'rect', x: 90, y: 250, w: 110, h: 80, col: 'ink', fill: 'rgba(240,244,232,.15)', at: 0 }, { t: 'rect', x: 640, y: 140, w: 28, h: 310, col: 'ink', fill: 'rgba(240,244,232,.25)', at: 0 }, txt(145, 290, 'hose', 'ink', 0), txt(654, 474, 'wall', 'dim', 0),
            { t: 'line', x1: 200, y1: 272, x2: 610, y2: 272, col: 'blue', w: 2, at: 0 }, { t: 'line', x1: 200, y1: 308, x2: 610, y2: 308, col: 'blue', w: 2, at: 0 },
            { t: 'flow', pts: [[204, 282], [618, 282], [628, 272], [630, 150]], speed: 110, n: 16, col: 'blue', at: 0 }, { t: 'flow', pts: [[204, 298], [618, 298], [628, 308], [630, 440]], speed: 110, n: 16, col: 'blue', at: 0 },
            { t: 'brace', x1: 200, y1: 345, x2: 610, y2: 345, at: 1 }, txt(405, 372, 'length $v$ each second', 'dim', 1), txt(405, 240, 'area $A$, density $\\rho$', 'blue', 2), txt(300, 440, 'mass each second: $\\rho Av$', 'ink', 2),
            { t: 'arrow', x1: 672, y1: 290, x2: 740, y2: 290, col: 'red', w: 4, at: 4 }, txt(752, 290, '$F = \\rho Av^2$', 'lime', 4, { al: 'l', px: 23 }), txt(752, 350, '$2v \\rightarrow 4F$', 'gold', 5, { al: 'l', px: 22 }) ] },
        { k: 'q', q: 'Each second $3.0\\,\\text{kg}$ of water hits a plate at $10\\,\\text{m s}^{-1}$ and bounces straight back at $10\\,\\text{m s}^{-1}$. The force on the plate is',
          qn: 'Each second three kilograms of water hit a plate at ten metres per second, and bounce straight back at ten. What is the force on the plate?',
          o: ['$30\\,\\text{N}$', '$60\\,\\text{N}$', '$0$', '$300\\,\\text{N}$'], c: 1, a: '$F = 3.0\\times20 = 60\\,\\text{N}$',
          w: ['Each kilogram changes its velocity by $10 + 10 = 20$', 'Three of them every second: $60\\,\\text{N}$', '$30$ is for water that stops and runs off sideways'],
          an: 'Sixty newtons. It comes back, so each kilogram changes by twenty, and there are three of them every second. Thirty would be right for water that stops and runs down the plate.' },
        { k: 'tip', h: 'Round 0: underline one word', p: 'Stick, couple, embedded: momentum only. Elastic: the speed rule as well. At rest: speeds and energies go inversely as the masses. Then test the options: equal masses, a huge target, a tiny target.',
          n: "In Round 0, hunt for one word. Stick, couple or embedded: momentum only. Elastic: use the speed rule too. And if the options are formulas, test them before you derive anything. Put the masses equal. Then make the target huge. Usually only one option is still standing." },
        { k: 'draw', h: 'Can a passenger speed things up?',
          n: "A puzzle for the train home. A ball of mass four hits a ball of mass one. The light one leaves at one point six times the speed. Now put a ball of mass two between them. One more body to push, so surely the last ball is slower? It leaves faster: one point seven eight.",
          items: [
            floor(60, 900, 252, 1), ball(hit(100, 90, 2.967, 54, 5), 216, 36, 'gold', 1), ball(hit(421, 0, 2.967, 144, 5), 234, 18, 'rose', 1), txt(100, 150, '$4$', 'gold', 1), txt(421, 150, '$1$', 'rose', 1), txt(900, 165, '$1.6\\,u$', 'rose', 2, { al: 'r', px: 24 }),
            floor(60, 900, 452, 3), ball(`100+90*${mn(loop(5), 1.544)}+30*${aft(loop(5), 1.544)}`, 416, 36, 'gold', 3), ball(`301+120*${mn(aft(loop(5), 1.544), .633)}+40*${aft(loop(5), 2.177)}`, 426, 26, 'violet', 3), ball(hit(421, 0, 2.177, 160, 5), 434, 18, 'rose', 3), txt(100, 350, '$4$', 'gold', 3), txt(301, 350, '$2$', 'violet', 3), txt(421, 350, '$1$', 'rose', 3), txt(900, 365, '$1.78\\,u$', 'rose', 5, { al: 'r', px: 24 }) ] },
        { k: 'tip', oly: true, h: 'The best ball for the middle', p: 'Each hit passes on $\\dfrac{2m_1}{m_1+m_2}$ of the speed. One step, $4$ to $1$: $\\tfrac85$. Two steps, $4$ to $2$ to $1$: $\\tfrac43\\times\\tfrac43 = \\tfrac{16}{9}$. The best middle mass is $\\sqrt{Mm}$.',
          n: "Each hit passes on two m one over the sum of the masses. In one step that's eight fifths. In two steps it's four thirds times four thirds, which is sixteen ninths, and that's more. The best middle mass is the square root of the product, so that both steps are the same ratio. The matching layer on the front of an ultrasound probe does the same job for sound." },
        { k: 'xq', ctx: 'In the style of Round 0, with working. A $0.10\\,\\text{kg}$ ball at $12\\,\\text{m s}^{-1}$ hits a $0.50\\,\\text{kg}$ block at rest on a rough floor ($\\mu = 0.40$) and bounces straight back at $8.0\\,\\text{m s}^{-1}$. Take $g = 10\\,\\text{m s}^{-2}$.',
          ctxn: 'A ball of nought point one kilograms, moving at twelve metres per second, hits a block of nought point five kilograms at rest on a rough floor. The ball bounces straight back at eight. The coefficient of friction is nought point four.',
          fig: [ floor(590, 935, 506), { t: 'rect', x: 748, y: 448, w: 98, h: 56, col: 'gold', fill: FILL }, txt(797, 476, '$0.50\\,\\text{kg}$', 'gold', undefined, { px: 17 }), ball(620, 476, 11, 'rose'), { t: 'arrow', x1: 638, y1: 476, x2: 725, y2: 476, col: 'rose' }, txt(680, 448, '$12\\,\\text{m s}^{-1}$', 'rose', undefined, { px: 17 }) ],
          parts: [
            { q: 'Find the speed of the block just after the hit.', qn: 'How fast is the block moving just after the hit?', m: 2, a: ['M1 $0.10\\times12 = -0.10\\times8.0 + 0.50V$', 'A1 $V = \\dfrac{2.0}{0.50} = 4.0\\,\\text{m s}^{-1}$'], w: 'The minus sign is the mark.', an: 'The method mark is for the momentum line with a minus sign on the ball that came back. One point two plus nought point eight is two, over nought point five: four metres per second.' },
            { q: 'Is the collision elastic?', qn: 'Is the collision elastic?', m: 2, a: ['M1 Approach at $12$; separate at $8.0 + 4.0 = 12$', 'A1 Equal, so it is elastic'], an: 'Use the speed rule. They approach at twelve, and they separate at eight plus four, which is twelve. So yes, it is elastic.' },
            { q: 'How far does the block slide?', qn: 'How far does the block slide?', m: 2, a: ['M1 $\\mu mgd = \\tfrac12mV^2$', 'A1 $d = \\dfrac{16}{2\\times0.40\\times10} = 2.0\\,\\text{m}$'], an: 'The crash is over, so now use energy. Friction times distance is a half m V squared, and the mass cancels. Sixteen over eight is two metres.' } ] },
        { k: 'sum', h: 'Momentum and collisions', p: ['$F\\,\\Delta t = \\Delta p$: the area under force against time; a reversal adds the speeds', 'Total momentum is kept in every collision', 'Sticking: the fraction of energy left is $\\dfrac{m}{m+M}$', 'Elastic: separation speed = approach speed', 'Bursting from rest: the light piece gets more energy', 'Crash: momentum. Swing or slide: energy'], at: [0, 1, 2, 3, 4, 5],
          n: "One board to finish. Force times time is the change of momentum, and a reversal adds the speeds. The total momentum is kept, whatever breaks. If they stick, m over m plus M of the energy is left. If it's elastic, they separate as fast as they approached. If they burst apart, the light piece gets the energy. And when there are two stages, momentum for the crash, energy for the rest. Now go and find two balls. Outdoors, please." } ] } ] });
})();
