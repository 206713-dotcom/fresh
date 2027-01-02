// BPhO Round 0, 3.1 — Motion and its graphs. Colours: velocity gold, acceleration rose, displacement and distance blue, times lime.
(function () {
  const T = (x, y, s, col, at, o) => Object.assign({ t: 'text', x, y, s, col, at }, o), C = { al: 'c' }, R = { al: 'r' };
  const L = (x1, y1, x2, y2, col, w, at, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col: col || 'dim', w: w || 2, at }, o);
  const D = (x1, y1, x2, y2, col, at, o) => L(x1, y1, x2, y2, col, 1.8, at, Object.assign({ dash: [6, 6] }, o));
  const A = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, at }, o);
  const P = (pts, col, at, o) => Object.assign({ t: 'path', pts, col, w: 3.4, at }, o);
  const F = (pts, col, fill, at, o) => P(pts, col, at, Object.assign({ close: true, fill, w: 1 }, o));
  const axes = (x, y, w, h, at, down) => [A(x, y, x + w, y, 'dim', at, { w: 2 }), A(x, y + (down || 0), x, y - h, 'dim', at, { w: 2 })];
  const run = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n));
  const BLUE = 'rgba(140,200,255,.25)', ROSE = 'rgba(246,165,138,.32)', GOLD = 'rgba(232,189,98,.22)';
  // expressions in t: the smaller of two, what is above zero, a value kept between 0 and k, and a clock that starts again
  const min = (a, b) => `((${a}+${b}-abs(${a}-${b}))/2)`, pos = a => `((${a}+abs(${a}))/2)`, cut = (a, k) => min(pos(a), k);
  const lap = (k, hold) => min(`(t-${k + hold}*floor(t/${k + hold}))`, k), step = a => `((1+sign(${a}))/2)`;
  // three throws at 10, 20 and 30 metres per second: 8 px to the metre, floor at 500
  const clk = lap(6, 1), ball = (x, u, at) => ({ t: 'mover', x, y: `500-8*(${u}*${min(clk, u / 5)}-5*${min(clk, u / 5)}^2)`, r: 10, at });
  const last = (x, h, at) => [F([[x - 42, 500 - 8 * h], [x + 42, 500 - 8 * h], [x + 42, 540 - 8 * h], [x - 42, 540 - 8 * h]], 'lime', 'rgba(190,225,120,.22)', at, { w: 2 })];
  // a ball dropped from 5 m that keeps 0.6 of its speed: height and velocity at time q
  const hB = q => `(5-5*${min(q, 1)}^2+6*${cut(`(${q}-1)`, 1.2)}-5*${cut(`(${q}-1)`, 1.2)}^2+3.6*${cut(`(${q}-2.2)`, .72)}-5*${cut(`(${q}-2.2)`, .72)}^2)`, vB = q => `(-10*${q}+16*${step(`(${q}-1)`)}+9.6*${step(`(${q}-2.2)`)})`;
  const qB = `(${lap(5.84, 1.5)}/2)`, bx = q => 330 + 180 * q, bv = v => 330 - 15 * v;
  // stopping: 8 px to the metre, 0.6 s to react, then 6.25 metres per second squared
  const car = (u, y, at) => { const q = lap(6, 1.5); return { t: 'mover', x: `170+8*(${u}*${min(q, .6)}+${u}*${cut(`(${q}-.6)`, u / 6.25)}-3.125*${cut(`(${q}-.6)`, u / 6.25)}^2)`, y, r: 9, at }; };
  // every bounce of the 0.6 ball against time: 190 px to the second, 62 px to the metre, floor at 480
  const hops = (() => { const o = run(20, k => [110 + 190 * k, 480 - 62 * 5 * (1 - k * k)]); let t = 1, v = 6; for (let i = 0; i < 14; i++) { const d = v / 5; run(16, k => o.push([110 + 190 * (t + d * k), 480 - 62 * (v * d * k - 5 * d * d * k * k)])); t += d; v *= .6; } return o; })();

  BVL.add('b0-3-1', {
    title: 'Motion and its graphs',
    intro: 'Whatever speed you throw a ball up at, it rises the same five metres in the last second of its climb. Why? One straight line on a graph answers that, and most of the motion questions in Round 0 with it.',
    chapters: [
      { t: 'The last second', sub: 'A strange true thing about every throw', s: [
        { k: 'draw', h: 'Three throws, one surprise',
          n: "Here are three throws. The gentle one climbs for one second. Twice as hard, and it climbs for two. Three times as hard, three seconds. Now look at only the last second of each climb. It's five metres here. It's five metres here too. And here. Fire it from a cannon, ignore the air, and the last second of the climb is still five metres.",
          items: [L(90, 510, 900, 510, 'dim', 3, 0), D(220, 500, 220, 460, 'dim', 1), D(480, 500, 480, 340, 'dim', 2), D(740, 500, 740, 140, 'dim', 3), ball(220, 10, 0), ball(480, 20, 0), ball(740, 30, 0),
            T(220, 528, '$10\\ \\text{m s}^{-1}$', 'gold', 1, { al: 'c', px: 18 }), T(480, 528, '$20\\ \\text{m s}^{-1}$', 'gold', 2, { al: 'c', px: 18 }), T(740, 528, '$30\\ \\text{m s}^{-1}$', 'gold', 3, { al: 'c', px: 18 }),
            ...last(220, 5, 5), T(272, 480, '$5\\ \\text{m}$', 'lime', 5, { px: 24 }), ...last(480, 20, 6), T(532, 360, '$5\\ \\text{m}$', 'lime', 6, { px: 24 }), ...last(740, 45, 7), T(792, 160, '$5\\ \\text{m}$', 'lime', 7, { px: 24 }),
            T(100, 180, 'the last second', 'lime', 4, { px: 22 }), T(100, 210, 'of each climb', 'lime', 4, { px: 22 })] },
        { k: 'pts', h: 'By the end you can',
          p: ['Explain those five metres in one sentence', 'Spot the average-speed trap', 'Turn a story into a velocity–time graph, and take the answer off it', 'Draw the bouncing ball that most people draw wrongly', 'Solve catching-up and meeting problems by changing seats'],
          n: "By the end you'll explain that in one sentence. You'll also handle average speeds, graphs, bounces, stopping and collisions, all without a calculator. We'll take g as ten, as you should in Round 0 unless they say otherwise." },
      ] },

      { t: 'The average trap', sub: 'Slow parts last longer', s: [
        { k: 'draw', h: 'Out at 3, back at 6',
          n: "You jog out along a path at three metres per second, and run back at six. What's your average speed? Everyone wants to say four and a half. Look at the clock instead. The path is a hundred and twenty metres. Going out takes forty seconds. Coming back takes only twenty. So that's two hundred and forty metres in sixty seconds, which is four. You spent twice as long being slow, so the average leans towards slow.",
          items: [L(150, 200, 790, 200, 'dim', 3, 0), (q => ({ t: 'mover', x: `150+120*${min(q, 5.333)}-240*${pos(`(${q}-5.333)`)}`, y: 186, r: 11, at: 0 }))(lap(8, 1)),
            T(470, 150, 'out at $3\\ \\text{m s}^{-1}$, back at $6\\ \\text{m s}^{-1}$', 'gold', 0, { al: 'c', px: 22 }), T(470, 232, '$120\\ \\text{m}$', 'blue', 4, { al: 'c', px: 22 }),
            T(150, 300, '$\\frac{3+6}{2} = 4.5$ ?', 'rose', 2, { px: 24 }), { t: 'strike', x1: 146, y1: 314, x2: 300, y2: 288, at: 3 },
            F([[150, 360], [550, 360], [550, 410], [150, 410]], 'gold', GOLD, 5, { w: 2 }), T(350, 385, 'out: $40\\ \\text{s}$', 'gold', 5, { al: 'c', px: 22 }),
            F([[550, 360], [750, 360], [750, 410], [550, 410]], 'lime', 'rgba(190,225,120,.22)', 6, { w: 2 }), T(650, 385, 'back: $20\\ \\text{s}$', 'lime', 6, { al: 'c', px: 22 }),
            T(450, 470, '$\\bar v = \\dfrac{240\\ \\text{m}}{60\\ \\text{s}} = 4\\ \\text{m s}^{-1}$', 'ink', 7, { al: 'c', px: 26 })] },
        { k: 'q', q: 'A cyclist climbs a hill at an average of $10\\,\\text{km h}^{-1}$. She comes down by the same road. How fast must she come down to average $20\\,\\text{km h}^{-1}$ over the whole trip?',
          qn: 'A cyclist climbs a hill at an average of ten kilometres per hour, and comes down the same road. How fast must she come down to average twenty for the whole trip?',
          o: ['$30\\,\\text{km h}^{-1}$', '$40\\,\\text{km h}^{-1}$', '$60\\,\\text{km h}^{-1}$', 'No speed is fast enough'], c: 3, a: 'No speed is fast enough',
          w: ['Say the hill is $10\\,\\text{km}$: the climb takes $1$ hour', 'The whole trip, $20\\,\\text{km}$ at $20\\,\\text{km h}^{-1}$, should also take $1$ hour', 'Nothing is left for the descent', '$30$ averages the two speeds as if the times were equal'],
          an: "No speed is fast enough. Make the hill ten kilometres, so the climb takes an hour. Twenty kilometres at twenty also takes an hour, and she's already used it. Thirty is the trap: it averages the speeds as though the times were equal." },
      ] },

      { t: 'Three graphs, two moves', sub: 'Gradient down, area up', s: [
        { k: 'draw', h: 'One throw, drawn three ways',
          n: "Throw a ball up at twenty metres per second. Plot its height, and you get a hump. The gradient of that hump is the velocity: steep and positive, then flat, then steep and negative. So velocity is one straight line, sloping down. And the gradient of that line is the acceleration, minus ten the whole way, even at the top. Gradients take you down this list. Areas take you back up.",
          items: [L(70, 500, 190, 500, 'dim', 3, 0), ...[[0, 1], [1, 3], [3, null]].map(([at, until]) => { const q = lap(4, 1), o = { t: 'mover', x: 130, y: `488-17*(20*${q}-5*${q}^2)`, r: 10, at, dur: .3 }; if (until != null) o.until = until; return o; }),
            ...axes(270, 225, 380, 105, 1), T(258, 135, '$s$', 'blue', 1, R), P(run(40, k => [270 + 340 * k, 225 - 4.5 * (80 * k - 80 * k * k)]), 'blue', 1), ...[[1, 3], [3, null]].map(([at, until]) => { const q = lap(4, 1), o = { t: 'mover', x: `270+85*${q}`, y: `225-4.5*(20*${q}-5*${q}^2)`, r: 7, at, dur: .3 }; if (until != null) o.until = until; return o; }),
            ...axes(270, 330, 380, 60, 3, 60), T(258, 285, '$v$', 'gold', 3, R), P([[270, 282], [610, 378]], 'gold', 3), (q => ({ t: 'mover', x: `270+85*${q}`, y: `282+24*${q}`, r: 7, at: 3 }))(lap(4, 1)),
            ...axes(270, 440, 380, 20, 4, 70), T(258, 450, '$a$', 'rose', 4, R), P([[270, 490], [610, 490]], 'rose', 4), T(624, 490, '$-10$', 'rose', 4, { px: 20 }), T(660, 440, '$t$', 'dim', 4),
            A(740, 170, 740, 470, 'lime', 5, { w: 4 }), T(756, 250, 'gradient', 'lime', 5, { px: 22 }), A(915, 470, 915, 170, 'blue', 6, { w: 4 }), T(900, 400, 'area', 'blue', 6, { al: 'r', px: 22 })] },
        { k: 'calc', h: 'One area', q: 'A lift starts from rest, speeds up evenly for $4\\,\\text{s}$, moves steadily for $8\\,\\text{s}$ and slows evenly to rest in $4\\,\\text{s}$. It rises $60\\,\\text{m}$. What was its top speed?',
          qn: 'A lift starts from rest. It speeds up evenly for four seconds, moves steadily for eight, and slows to rest in four. It rises sixty metres. What was its top speed?',
          fig: [...axes(600, 420, 320, 210, 0), T(926, 438, '$t$', 'dim', 0), T(590, 225, '$v$', 'gold', 0, R), P([[600, 420], [670, 260], [810, 260], [880, 420]], 'gold', 0), T(635, 440, '$4$', 'lime', 0, C), T(740, 440, '$8$', 'lime', 0, C), T(845, 440, '$4$', 'lime', 0, C),
            Object.assign(F([[600, 420], [670, 260], [810, 260], [880, 420]], 'blue', BLUE, null), { step: 0 }), T(740, 345, '$60\\ \\text{m}$', 'blue', null, { al: 'c', px: 26, step: 0 }), Object.assign(D(600, 260, 670, 260, 'dim', null), { step: 2 }), T(740, 236, '$5\\ \\text{m s}^{-1}$', 'gold', null, { al: 'c', px: 22, step: 2 })],
          steps: [
            { s: 'Area of the trapezium $= 60\\,\\text{m}$', why: 'area under $v$–$t$ is displacement', n: 'Sketch velocity against time. You get a trapezium, and its area is the sixty metres.' },
            { s: '$\\tfrac12(16+8)\\,v = 60$', why: 'long side: all the time. Short side: the steady part', n: 'Its long side is the whole time, sixteen seconds. Its short side is the steady part, eight. So twelve times v is sixty.' },
            { s: '$v = 5\\,\\text{m s}^{-1}$', why: 'one area, no equations of motion', n: 'Five metres per second. One area, and you never had to find an acceleration.' } ] },
        { k: 'q', q: 'Ana runs past Ben at a steady $6\\,\\text{m s}^{-1}$. At that instant Ben starts from rest and speeds up evenly. Their lines cross at $6\\,\\text{s}$. What is true at that moment?',
          qn: 'Ana runs past Ben at a steady six metres per second. At that instant he starts from rest and speeds up evenly. Their velocity lines cross at six seconds. What is true at that moment?',
          o: ['Ben overtakes Ana', 'Ben is $18\\,\\text{m}$ behind Ana', 'They have run equal distances', 'Ben is $36\\,\\text{m}$ behind Ana'], c: 1, a: 'Ben is $18\\,\\text{m}$ behind Ana',
          fig: [...axes(610, 420, 310, 260, 0), T(926, 438, '$t$', 'dim', 0), T(600, 170, '$v$', 'gold', 0, R), P([[610, 290], [890, 290]], 'blue', 0), T(840, 314, 'Ana', 'blue', 0, { px: 20 }), P([[610, 420], [880, 190]], 'gold', 0), T(850, 190, 'Ben', 'gold', 0, { al: 'r', px: 20 }), D(762.6, 290, 762.6, 420, 'dim', 0), T(763, 440, '$6\\ \\text{s}$', 'lime', 0, C), T(602, 290, '$6$', 'dim', 0, R)],
          w: ['Crossing lines mean equal **speeds**, not equal places'.replace(/\*\*/g, ''), 'The gap is the triangle between the lines: $\\tfrac12\\times6\\times6 = 18\\,\\text{m}$', 'This is the widest the gap ever gets; Ben draws level at $12\\,\\text{s}$', '$36\\,\\text{m}$ is how far Ana has run'],
          an: 'Ben is eighteen metres behind. Where velocity lines cross, the speeds match, and the places do not. The gap is the triangle between the lines, half of six times six. In fact that is when he is furthest behind. He draws level at twelve seconds.' },
      ] },

      { t: 'The middle of the time', sub: 'The fastest tool in the lesson', s: [
        { k: 'draw', h: 'Flatten the trapezium',
          n: "Now let the acceleration be constant. The velocity line is straight, from u up to v. The distance is the area underneath. Draw a level line through the middle. The corner that sticks out above it fits exactly into the gap below it. So the trapezium is really a rectangle, with the average velocity as its height. And look where the average happens: half way through the time.",
          items: [...axes(200, 460, 560, 320, 0), T(772, 460, '$t$', 'dim', 0), T(188, 150, '$v$', 'gold', 0, R),
            P([[200, 380], [680, 180]], 'gold', 1), T(188, 380, '$u$', 'gold', 1, R), T(692, 176, '$v$', 'gold', 1), D(680, 180, 680, 460, 'dim', 1),
            F([[200, 460], [200, 380], [680, 180], [680, 460]], 'blue', BLUE, 2, { until: 4 }),
            L(200, 280, 680, 280, 'lime', 3, 3), T(700, 280, '$\\frac{u+v}{2}$', 'lime', 3, { px: 26 }),
            F([[440, 280], [680, 180], [680, 280]], 'rose', ROSE, 4), F([[200, 280], [440, 280], [200, 380]], 'rose', ROSE, 4.5), F([[200, 460], [200, 280], [680, 280], [680, 460]], 'blue', BLUE, 5),
            T(440, 415, '$s = \\frac{u+v}{2}\\times t$', 'ink', 5, { al: 'c', px: 28 }), D(440, 280, 440, 388, 'lime', 6), D(440, 440, 440, 460, 'lime', 6), T(440, 484, 'half the time', 'lime', 6, { al: 'c', px: 20 }), { t: 'circle', x: 440, y: 280, r: 7, fill: 'lime', col: 'lime', at: 6 }] },
        { k: 'eq', h: 'The rest of the set', lines: ['s = \\frac{u+v}{2}\\,t', 'v = u + at', 's = ut + \\tfrac12at^2', 'v^2 = u^2 + 2as'], box: 0,
          note: 'Ask which quantity the question never mentions, and use the line without it. Constant acceleration only.',
          n: "Add the gradient, v equals u plus a t, and you can build the others. Which one should you pick? Ask what the question never mentions. No time? Use v squared. No final speed? Use u t plus a half a t squared. And if the acceleration changes, use none of them." },
        { k: 'draw', h: 'Falling by counting',
          n: "Drop a stone. After one second it's doing ten, so in that second it averaged five. It fell five metres. In the next second it goes from ten to twenty, and averages fifteen. Then twenty five. Then thirty five. One, three, five, seven: the odd numbers. Now play the film backwards. A climb is a fall in reverse, so the last second of any climb is the first second of a fall. That's your five metres.",
          items: [L(180, 105, 180, 500, 'dim', 2, 0), (q => ({ t: 'mover', x: 180, y: `115+4.7*5*${q}^2`, r: 10, at: 0 }))(lap(4, 1)),
            ...[[0, 5, 2], [1, 15, 3.5], [2, 25, 4], [3, 35, 5]].flatMap(([i, d, at]) => { const a = 115 + 23.5 * i * i, b = 115 + 23.5 * (i + 1) ** 2; return [L(205, a, 330, a, 'dim', 1.6, at), L(205, b, 330, b, 'dim', 1.6, at), A(268, a + 1, 268, b - 1, 'blue', at, { w: 2.6 }), T(345, (a + b) / 2, `$${d}\\ \\text{m}$`, 'blue', at, { px: 22 })]; }),
            T(520, 170, '$1:3:5:7$', 'gold', 6, { px: 34 }), T(520, 212, 'equal times, from rest', 'dim', 6, { px: 20 }),
            T(520, 300, 'climb = fall, film reversed', 'lime', 8, { px: 22 }), A(540, 440, 540, 340, 'gold', 8, { w: 4 }), A(640, 340, 640, 440, 'gold', 8, { w: 4 }), T(540, 462, 'up', 'gold', 8, C), T(640, 462, 'down', 'gold', 8, C), F([[515, 335], [665, 335], [665, 355], [515, 355]], 'lime', 'rgba(190,225,120,.25)', 9, { w: 2 }), T(680, 345, '$5\\ \\text{m}$ each', 'lime', 9, { px: 22 })] },
        { k: 'calc', h: 'The last second of a fall', q: 'A stone falls from rest off a cliff. It covers $55\\,\\text{m}$ in the last second before it lands. How high is the cliff?',
          qn: 'A stone falls from rest off a cliff. It covers fifty five metres in the last second before it lands. How high is the cliff?',
          fig: [L(620, 110, 740, 110, 'dim', 3, 0), L(740, 110, 740, 490, 'dim', 3, 0), L(740, 490, 930, 490, 'dim', 3, 0), (q => ({ t: 'mover', x: 790, y: `120+10*${q}^2`, r: 9, at: 0 }))(lap(6, 1)),
            A(830, 370, 830, 478, 'blue', 0, { w: 3 }), T(842, 425, '$55\\ \\text{m}$', 'blue', 0, { px: 22 }), L(800, 370, 850, 370, 'dim', 1.6, 0), Object.assign(L(775, 422.5, 805, 422.5, 'lime', 4, null), { step: 0 }), T(728, 422, '$55\\ \\text{m s}^{-1}$', 'lime', null, { al: 'r', px: 20, step: 0 }), T(728, 395, '$5.5\\ \\text{s}$', 'lime', null, { al: 'r', px: 20, step: 1 }), T(728, 470, '$6\\ \\text{s}$', 'gold', null, { al: 'r', px: 20, step: 2 })],
          steps: [
            { s: 'Average in that second: $55\\,\\text{m s}^{-1}$', why: 'and that is the speed half way through it', n: "Fifty five metres in one second is an average of fifty five metres per second. And the average happens at the middle of the second." },
            { s: 'Reached at $55/10 = 5.5\\,\\text{s}$', why: 'from rest, $10\\,\\text{m s}^{-1}$ more each second', n: "From rest, gaining ten each second, it's doing fifty five at five and a half seconds." },
            { s: 'Last second: $5\\,\\text{s}$ to $6\\,\\text{s}$', why: 'half a second each side of the middle', n: 'So the last second runs from five to six, and the fall takes six seconds.' },
            { s: '$h = 5\\times6^2 = 180\\,\\text{m}$', why: '$\\tfrac12gt^2$ with $g = 10$', n: 'Five times thirty six is a hundred and eighty metres. Check it with odd numbers: the sixth one is eleven, and eleven fives are fifty five.' } ] },
        { k: 'q', q: 'A ball thrown straight up from the ground is at the same height $2\\,\\text{s}$ and $4\\,\\text{s}$ after the throw. What is that height?',
          qn: 'A ball thrown straight up from the ground is at the same height two seconds and four seconds after the throw. What is that height?',
          o: ['$45\\,\\text{m}$', '$30\\,\\text{m}$', '$80\\,\\text{m}$', '$40\\,\\text{m}$'], c: 3, a: '$40\\,\\text{m}$',
          w: ['The top is half way between, at $3\\,\\text{s}$: a height of $5\\times9 = 45\\,\\text{m}$', 'From there it has fallen for $1\\,\\text{s}$, which is $5\\,\\text{m}$', '$45-5 = 40\\,\\text{m}$', '$45\\,\\text{m}$ is the top itself'],
          an: 'Forty metres. By symmetry the top is half way between, at three seconds, and that is forty five metres up. At four seconds it has been falling for one second, so take off five. Forty five on its own is the top, and it is there to catch you.' },
      ] },

      { t: 'The bouncing ball', sub: 'The graph most people draw wrongly', s: [
        { k: 'draw', h: 'Every line slopes the same way',
          n: "Drop a ball from five metres, with up as positive. Here it is, in slow motion. It falls, so its velocity is negative and growing: a line sloping down to minus ten. Then the floor hits it. In a few milliseconds the velocity jumps to plus six. Now it's rising, and slowing. The line slopes down again. It crosses zero at the top, and carries on down. Same slope every time, because the slope is gravity, and gravity never looks at which way you're going.",
          items: [L(60, 490, 200, 490, 'dim', 3, 0), { t: 'mover', x: 130, y: 180, r: 11, at: 0, until: 1 }, { t: 'mover', x: 130, y: `480-60*${hB(qB)}`, r: 11, at: 1, until: 8, dur: .3 }, { t: 'mover', x: 130, y: `480-60*${hB(qB)}`, r: 11, at: 8, dur: .3 },
            ...axes(330, 330, 580, 190, 0, 175), T(918, 348, '$t$', 'dim', 0), T(318, 150, '$v$', 'gold', 0, R), T(318, 240, '$6$', 'dim', 4, { al: 'r', px: 18 }), T(318, 480, '$-10$', 'dim', 2, { al: 'r', px: 18 }),
            P([[bx(0), bv(0)], [bx(1), bv(-10)]], 'gold', 2), P([[bx(1), bv(-10)], [bx(1), bv(6)]], 'dim', 4, { dash: [6, 6], w: 2 }), T(522, 455, 'bounce', 'dim', 3, { px: 19 }),
            P([[bx(1), bv(6)], [bx(2.2), bv(-6)]], 'gold', 6), { t: 'circle', x: bx(1.6), y: 330, r: 6, fill: 'lime', col: 'lime', at: 7 }, T(630, 312, 'top', 'lime', 7, { px: 20 }),
            P([[bx(2.2), bv(-6)], [bx(2.2), bv(3.6)]], 'dim', 8, { dash: [6, 6], w: 2 }), P([[bx(2.2), bv(3.6)], [bx(2.92), bv(-3.6)]], 'gold', 8), T(700, 200, 'every gradient: $-10\\ \\text{m s}^{-2}$', 'rose', 8, { al: 'c', px: 22 }),
            { t: 'mover', x: `330+180*${qB}`, y: `330-15*${vB(qB)}`, r: 7, at: 8, dur: .3 }] },
        { k: 'tip', warn: true, h: 'The zigzag', wrong: 'The $v$–$t$ graph of a bouncing ball is a zigzag: down while it falls, up while it rises.', strikeAt: 1,
          p: 'In the air the gradient is always $-g$. Parallel lines, joined by jumps. A zigzag would need gravity to point upwards while the ball rises.',
          n: "The mistake is a zigzag, down while it falls and up while it rises. That's wrong. An upward slope would mean gravity had turned round. Draw parallel lines, joined by jumps. In a multiple choice question, that kills two graphs in one look." },
        { k: 'q', q: 'A ball is dropped and takes a time $T$ to reach the floor. It bounces up to a quarter of its first height. How long is it in the air between the first and second bounce?',
          qn: 'A ball is dropped, and takes a time T to reach the floor. It bounces up to a quarter of its first height. How long is it in the air before it lands again?',
          o: ['$T/4$', '$T/2$', '$T$', '$2T$'], c: 2, a: '$T$',
          w: ['Height goes as time squared, so a quarter of the height takes half the time: $T/2$', 'Up **and** down: $2\\times T/2 = T$'.replace(/\*\*/g, ''), '$T/2$ counts only the fall', '$T/4$ forgets the square as well'],
          an: 'T. Height goes as time squared, so falling a quarter of the height takes half the time. But it goes up as well as down, so that is two halves. T over two counts only one way.' },
      ] },

      { t: 'Stopping and catching up', sub: 'Squares, and a change of seat', s: [
        { k: 'draw', h: 'Double the speed, four times the braking',
          n: "Three cars see the same red light. At ten metres per second, the driver covers six metres while thinking, then eight while braking. At twenty, the thinking doubles to twelve. But the braking goes up four times, to thirty two, because v squared equals two a s. At thirty it's eighteen, and then seventy two. So scale the two parts separately, and then add.",
          items: [L(170, 110, 170, 490, 'rose', 4, 0), ...[[10, 170, 1], [20, 300, 2], [30, 430, 4]].flatMap(([u, y, at]) => { const a = 170 + 8 * .6 * u, b = a + .64 * u * u; return [T(156, y, `$${u}$`, 'gold', 0, { al: 'r', px: 26 }), car(u, y, 0), F([[170, y + 22], [a, y + 22], [a, y + 48], [170, y + 48]], 'lime', 'rgba(190,225,120,.25)', at, { w: 2 }), T((170 + a) / 2, y + 66, `$${.6 * u}$`, 'lime', at, { al: 'c', px: 20 }), F([[a, y + 22], [b, y + 22], [b, y + 48], [a, y + 48]], 'rose', ROSE, at + .9, { w: 2 }), T((a + b) / 2, y + 66, `$${(.08 * u * u).toFixed(0)}$`, 'rose', at + .9, { al: 'c', px: 20 })]; }),
            T(600, 150, 'thinking $\\propto u$', 'lime', 2, { px: 24 }), T(600, 190, 'braking $\\propto u^2$', 'rose', 3, { px: 24 }), T(600, 230, 'distances in metres', 'dim', 0, { px: 18 })] },
        { k: 'calc', h: 'The tractor ahead', q: 'A car at $30\\,\\text{m s}^{-1}$ comes round a bend and finds a tractor $80\\,\\text{m}$ ahead, moving the same way at a steady $10\\,\\text{m s}^{-1}$. What is the least deceleration that avoids a crash?',
          qn: 'A car at thirty metres per second comes round a bend, and finds a tractor eighty metres ahead, moving the same way at a steady ten. What is the least deceleration that avoids a crash?',
          fig: [...axes(610, 430, 310, 290, 0), T(926, 448, '$t$', 'dim', 0), T(600, 150, '$v$', 'gold', 0, R), T(600, 200, '$30$', 'dim', 0, { al: 'r', px: 19 }), T(600, 353, '$10$', 'dim', 0, { al: 'r', px: 19 }), P([[610, 353], [900, 353]], 'blue', 0), T(826, 380, 'tractor', 'blue', 0, { px: 20 }), P([[610, 200], [810, 353]], 'gold', 0), T(715, 250, 'car', 'gold', 0, { px: 20 }),
            Object.assign(F([[610, 200], [610, 353], [810, 353]], 'rose', ROSE, null), { step: 1 }), T(668, 318, '$80\\ \\text{m}$', 'rose', null, { al: 'c', px: 22, step: 1 }), Object.assign(D(810, 353, 810, 430, 'dim', null), { step: 3 }), T(810, 450, '$8\\ \\text{s}$', 'lime', null, { al: 'c', step: 3 })],
          steps: [
            { s: 'Sit on the tractor: the car comes at $20\\,\\text{m s}^{-1}$', why: 'relative velocity $30-10$', n: 'Change seats. Sit on the tractor. From there the car comes at you at twenty, and the ground doesn\'t matter.' },
            { s: 'It must lose that in $80\\,\\text{m}$', why: 'the gap is the distance, seen from the tractor', n: 'It has eighty metres to lose all of that. On the graph, the eighty metres is the triangle between the lines.' },
            { s: '$a = \\dfrac{20^2}{2\\times80} = 2.5\\,\\text{m s}^{-2}$', why: '$v^2 = u^2+2as$, relative', n: 'So a is twenty squared over a hundred and sixty, which is two point five.' },
            { s: 'Check: $\\tfrac12\\times8\\times20 = 80\\,\\text{m}$', why: '$20\\div2.5 = 8\\,\\text{s}$', n: 'Check. Losing twenty at two point five takes eight seconds. Half of eight times twenty is eighty. If you used thirty squared, you made the car stop dead behind a tractor that had already gone.' } ] },
      ] },

      { t: 'Two things falling', sub: 'Gravity cancels', s: [
        { k: 'draw', h: 'Dropped and thrown',
          n: "One ball is dropped from sixty metres. At the same moment another is thrown up from below it, at twenty. When do they meet? You could write two equations. Or you could sit on the falling ball. Both of you are gaining ten metres per second downwards, every second. So from your seat, gravity has vanished. The other ball just comes at you, at a steady twenty. Sixty metres at twenty: three seconds. There's no g in it at all.",
          items: [T(230, 118, 'from the ground', 'dim', 0, { al: 'c', px: 20 }), L(110, 500, 350, 500, 'dim', 3, 0), { t: 'mover', x: 200, y: 140, r: 10, col: 'blue', at: 0, until: 1 },
            ...[[1, 7], [7, null]].flatMap(([at, until]) => { const q = lap(3, 1.5), o = until ? { at, until, dur: .3 } : { at, dur: .3 }; return [Object.assign({ t: 'mover', x: 200, y: `140+30*${q}^2`, r: 10, col: 'blue' }, o), Object.assign({ t: 'mover', x: 260, y: `500-6*(20*${q}-5*${q}^2)`, r: 10, col: 'gold' }, o)]; }),
            { t: 'brace', x1: 140, y1: 140, x2: 140, y2: 498, at: 0 }, T(126, 320, '$60\\ \\text{m}$', 'dim', 0, { al: 'r', px: 20 }), T(276, 480, '$20\\ \\text{m s}^{-1}$', 'gold', 1, { px: 20 }),
            L(480, 110, 480, 510, 'dim', 1.4, 4), T(770, 112, 'from the falling ball', 'dim', 4, { al: 'c', px: 20 }), { t: 'mover', x: 640, y: 140, r: 10, col: 'blue', at: 4 }, T(624, 140, 'you', 'blue', 4, { al: 'r', px: 20 }),
            (q => ({ t: 'mover', x: 640, y: `500-120*${q}`, r: 10, col: 'gold', at: 7, trail: 3, dur: .3 }))(lap(3, 1.5)), ...[0, 1, 2, 3].map(i => L(660, 500 - 120 * i, 690, 500 - 120 * i, 'dim', 1.8, 7)), ...[0, 1, 2].map(i => T(700, 440 - 120 * i, '$20\\ \\text{m}$ in $1\\ \\text{s}$', 'gold', 7, { px: 20 })),
            T(945, 260, '$t = \\frac{60}{20} = 3\\ \\text{s}$', 'lime', 8, { al: 'r', px: 22 })] },
        { k: 'q', q: 'A stone is dropped down a deep shaft. A second stone is dropped $1\\,\\text{s}$ later. How far apart are they when the second has been falling for $2\\,\\text{s}$?',
          qn: 'A stone is dropped down a deep shaft, and a second one is dropped one second later. How far apart are they when the second has been falling for two seconds?',
          o: ['$25\\,\\text{m}$', '$5\\,\\text{m}$', '$15\\,\\text{m}$', '$45\\,\\text{m}$'], c: 0, a: '$25\\,\\text{m}$',
          w: ['First stone: $3\\,\\text{s}$, so $45\\,\\text{m}$. Second: $2\\,\\text{s}$, so $20\\,\\text{m}$', 'The gap is $25\\,\\text{m}$', 'From the second stone: a start of $5\\,\\text{m}$, then a steady $10\\,\\text{m s}^{-1}$ for $2\\,\\text{s}$', '$5\\,\\text{m}$ assumes the gap stays fixed'],
          an: 'Twenty five metres. Forty five minus twenty. Or from the second stone: the first has a head start of five metres, and pulls away at a steady ten, for two seconds. Five metres assumes the gap never changes, and it does.' },
      ] },

      { t: 'In the hour', sub: 'Tactics, a limit, and an exam question', s: [
        { k: 'tip', h: 'Round 0: kill two options first',
          p: 'An average lies between the speeds, nearer the slower for equal distances. Mass never matters in free fall. Braking goes as $u^2$. Then sketch $v$ against $t$: a triangle beats an equation.',
          n: "Round zero gives you about two minutes a question, so kill options first. An average must lie between its two speeds. Mass never matters in free fall. Braking goes as speed squared. Then sketch velocity against time. And nothing comes off for a wrong answer, so never leave a blank." },
        { k: 'draw', h: 'Infinitely many bounces',
          n: "Here's our bouncing ball again, plotted against time. Each flight lasts nought point six of the one before. So there's always another bounce. Count them, and you never finish. But the times get shorter so quickly that they add up to four seconds. Then it's over.",
          items: [...axes(110, 480, 810, 360, 0), T(922, 498, '$t$', 'dim', 0), T(98, 130, '$h$', 'blue', 0, R), P(hops, 'blue', 0, { dur: 7 }), ...[1, 2.2, 2.92].map((q, i) => T(110 + 190 * q, 500, `$${q}$`, 'dim', 1, { al: 'c', px: 18 })), T(390, 330, '$1.2\\ \\text{s}$', 'gold', 1, { al: 'c', px: 20 }), T(600, 415, '$0.72$', 'gold', 1, { al: 'c', px: 20 }),
            D(870, 200, 870, 480, 'lime', 4), T(870, 500, '$4\\ \\text{s}$', 'lime', 4, { al: 'c', px: 22 }), T(870, 180, 'silence', 'lime', 5, { al: 'c', px: 22 })] },
        { k: 'tip', oly: true, h: 'Adding up for ever',
          p: 'First fall $t_0 = 1\\,\\text{s}$; flights $2e,\\ 2e^2,\\ 2e^3,\\dots$ seconds with $e = 0.6$. $T = 1+\\dfrac{2e}{1-e} = 1+\\dfrac{1.2}{0.4} = 4\\,\\text{s}$.',
          n: "That's a geometric series. The first term, one point two, over one minus nought point six, makes three. Add the first fall, and you get four. Real rubber gives up sooner. But drop a table tennis ball and listen: the clicks become a buzz, and the buzz just stops." },
        { k: 'xq', ctx: 'In the style of Round 0, no calculator. A model rocket starts from rest and rises straight up at a steady $8\\,\\text{m s}^{-2}$ for $5\\,\\text{s}$. Then the fuel runs out. Take $g = 10\\,\\text{m s}^{-2}$ and ignore the air.',
          ctxn: 'In the style of Round zero, so no calculator. A model rocket starts from rest and rises at a steady eight metres per second squared for five seconds. Then the fuel runs out. Take g as ten, and ignore the air.',
          fig: [...axes(690, 370, 235, 130, 0, 150), T(930, 388, '$t$', 'dim', 0), T(680, 250, '$v$', 'gold', 0, R), P([[690, 370], [757, 278]], 'gold', 0), P([[757, 278], [891, 508]], 'gold', 0), D(757, 278, 757, 370, 'dim', 0), T(752, 391, '$5\\ \\text{s}$', 'lime', 0, C), T(822, 350, '?', 'lime', 0, { px: 24 }), T(757, 258, '?', 'gold', 0, { al: 'c', px: 24 })],
          parts: [
            { q: 'Speed and height when the fuel runs out?', qn: 'How fast and how high is it when the fuel runs out?', m: 2, a: ['B1 $v = 8\\times5 = 40\\,\\text{m s}^{-1}$', 'B1 $h = \\tfrac12\\times5\\times40 = 100\\,\\text{m}$'], an: 'Forty metres per second. The height is a triangle, half of five times forty: a hundred metres.' },
            { q: 'Greatest height?', qn: 'What is its greatest height?', m: 2, a: ['M1 It coasts for $40/10 = 4\\,\\text{s}$: $\\tfrac12\\times4\\times40 = 80\\,\\text{m}$ more', 'A1 $100+80 = 180\\,\\text{m}$'], w: 'It is still rising when the fuel runs out. $100\\,\\text{m}$ is the trap.', an: "It's still going up at forty, so it coasts for four more seconds. That's another triangle, eighty metres. A hundred and eighty in all. Stopping at a hundred is the trap." },
            { q: 'Time from launch to landing?', qn: 'How long after launch does it hit the ground?', m: 2, a: ['M1 Fall from rest: $5t^2 = 180$, so $t = 6\\,\\text{s}$', 'A1 $5+4+6 = 15\\,\\text{s}$'], an: 'From the top, five t squared is a hundred and eighty, so it falls for six seconds. Five, four and six make fifteen.' } ] },
        { k: 'sum', p: ['Average speed: total distance over total time; slow parts weigh more', 'Gradient goes down the list $s, v, a$; area goes back up', 'Constant $a$: the average velocity is the velocity at half the time', 'From rest: $1:3:5:7$, and a climb is a fall reversed', 'Bouncing ball: parallel lines; braking $\\propto u^2$', 'Two bodies: change seats, and in free fall $g$ cancels'],
          n: "OK, let's put it together. Averages lean towards the slow part. Gradients go down the list, areas go up. With steady acceleration, the average is the velocity at half time. Falls go one, three, five, seven, and a climb is a fall reversed, so its last second is always five metres. And with two moving things, change seats. Next time you throw a ball, watch the last second." },
      ] },
    ],
  });
})();
