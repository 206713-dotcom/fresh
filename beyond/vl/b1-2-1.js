// BPhO Round 1, 2.1 — Motion that keeps changing. Colours: speed and the drive gold, drag and braking rose, distance blue, time and results lime, acceleration violet.
(function () {
  const T = (x, y, s, col, at, o) => Object.assign({ t: 'text', x, y, s, col, at }, o), C = { al: 'c' };
  const L = (x1, y1, x2, y2, col, w, at, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col: col || 'dim', w: w || 2, at }, o);
  const D = (x1, y1, x2, y2, col, at, o) => L(x1, y1, x2, y2, col, 1.8, at, Object.assign({ dash: [6, 6] }, o));
  const A = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, at }, o);
  const F = (pts, col, fill, at, o) => Object.assign({ t: 'path', pts, col, w: 2, close: true, fill, at }, o);
  const box = (x, y, w, h, col, fill, at, o) => F([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], col, fill, at, o);
  const min = (a, b) => `((${a}+${b}-abs(${a}-${b}))/2)`, pos = a => `((${a}+abs(${a}))/2)`, cut = (a, k) => min(pos(a), k), lap = (k, hold) => min(`(t-${k + hold}*floor(t/${k + hold}))`, k);
  const now = a => a.map(i => i.at == null && i.step == null ? Object.assign(i, { at: 0 }) : i);
  const GOLD = 'rgba(232,189,98,.24)', ROSE = 'rgba(246,165,138,.34)', BLUE = 'rgba(140,200,255,.2)', LIME = 'rgba(190,225,120,.24)';
  // a car seen from the side, nose to the right, its front bumper at x and its wheels on y
  const CAR = 'M0 -6L-2 -13L-14 -16L-24 -27L-46 -27L-56 -15L-64 -13L-64 -5L0 -5Z', WHEELS = 'M-12 -6A7 7 0 1 0 -11.9 -6ZM-44 -6A7 7 0 1 0 -43.9 -6Z';
  const car = (x, y, col, at, s) => ({ t: 'art', x, y, s: s || 1, paths: [{ d: CAR, fill: col, col }, { d: WHEELS, fill: 'ink', col: 'ink' }], at });
  // a lane in real time, 5 px to the metre: cars every s metres at v metres per second
  const lane = (y, v, s, n, col, at) => Array.from({ length: n }, (_, i) => { const W = +(5 * s * n).toFixed(1), q = `(${(5 * s * i).toFixed(1)}+${(5 * v).toFixed(2)}*t)`, x = `(${q}-${W}*floor(${q}/${W})-60)`; return { t: 'line', x1: x, y1: y, x2: `${x}+20`, y2: y, col, w: 13, at, dur: .1 }; });
  // falling with a terminal speed of 50: the fraction of it reached, at twice real speed
  const u = '(0.3924*' + lap(9, 2) + ')', TH = `((1-exp(-2*${u}))/(1+exp(-2*${u})))`;
  // the launcher: 60 m in a quarter of a swing, at a third of real speed
  const qL = lap(6.66, 1.5), xL = `(60*(1-cos(0.2357*${qL})))`;
  // the engine: a start at one second, then constant power
  const qP = '(1+' + lap(5, 1.2) + ')';
  // two cars, half speed, 14 px to the metre
  const q2 = '(' + lap(8, 1.5) + '/2)', slow = `(20*${min(q2, .8)}+20*${cut(`(${q2}-.8)`, 2.5)}-4*${cut(`(${q2}-.8)`, 2.5)}^2)`, fast = `(25*${min(q2, .8)}+25*${cut(`(${q2}-.8)`, 1)}-4*${cut(`(${q2}-.8)`, 1)}^2)`;
  const vv = '(15-12*cos(0.6*t))';

  BVL.add('b1-2-1', {
    title: 'Motion that keeps changing',
    intro: 'Which carries more cars in an hour: a fast road or a slow one? To answer it you need motion where the acceleration will not sit still: engines at full power, air resistance, real braking, and the jam that runs backwards.',
    chapters: [
      { t: 'The slow road wins', sub: 'Count the cars', s: [
        { k: 'draw', h: 'Three lanes, in real time',
          n: "Here's a lane at jogging pace. Here's one doing twenty eight kilometres per hour. And here's one at motorway speed. Every driver is careful, and leaves a full stopping distance in front. Now stand by the post, and count the cars going past. Which lane carries the most? Look at the bars. The motorway comes last! The middle lane wins. Stranger still, that best speed doesn't depend on how quickly the drivers react.",
          items: [L(0, 172, 960, 172, 'dim', 2, 0), L(0, 242, 960, 242, 'dim', 2, 1), L(0, 312, 960, 312, 'dim', 2, 2), ...lane(160, 3, 8.19, 27, 'blue', 0), ...lane(230, 7.65, 16.65, 13, 'lime', 1), ...lane(300, 30, 103.73, 3, 'rose', 2),
            T(30, 134, '$11\\ \\text{km h}^{-1}$', 'blue', 0, { px: 20 }), T(30, 204, '$28\\ \\text{km h}^{-1}$', 'lime', 1, { px: 20 }), T(30, 274, '$108\\ \\text{km h}^{-1}$', 'rose', 2, { px: 20 }),
            L(560, 120, 560, 330, 'gold', 4, 4), T(560, 352, 'the post', 'gold', 4, { al: 'c', px: 18 }), T(30, 440, 'cars counted', 'ink', 4, { px: 18 }),
            L(220, 400, '220+13.2*t', 400, 'blue', 18, 4, { dur: .1 }), L(220, 440, '220+16.5*t', 440, 'lime', 18, 4, { dur: .1 }), L(220, 480, '220+10.4*t', 480, 'rose', 18, 4, { dur: .1 }), T(640, 440, 'the winner', 'lime', 8, { px: 24 })] },
        { k: 'pts', h: 'By the end you can',
          p: ['Use $a = v\\,\\dfrac{dv}{dx}$ when distance matters', 'Read times and speeds as areas', 'Handle an engine at constant power', 'Find top speeds and terminal speeds', 'Solve stopping and traffic questions'],
          n: "To see why, you need motion where the acceleration keeps changing. So the old constant-acceleration equations are out. You'll get one new form of the acceleration, then engines, air resistance, braking, and the traffic." },
      ] },

      { t: 'One new acceleration', sub: 'When distance is what you know', s: [
        { k: 'draw', h: 'A push that fades',
          n: "Here's a trolley, pushed along by magnets. At the start, its acceleration is thirty metres per second squared. But the push fades steadily with distance, and after sixty metres it's gone. How fast is it going then? You can't use v equals u plus a t. The acceleration never sits still, and nobody told you the time.",
          items: [{ t: 'graph', x: 130, y: 130, w: 640, h: 240, xr: [0, 64], yr: [0, 34], xt: [[20, '20'], [40, '40'], [60, '60']], yt: [[10, '10'], [20, '20'], [30, '30']], fns: [{ f: '30-x/2', col: 'violet', b: 60 }], trace: { f: 0, x: xL }, at: 1 },
            T(800, 388, '$x\\,/\\,\\text{m}$', 'ink', 1), T(150, 122, '$a\\,/\\,\\text{m s}^{-2}$', 'ink', 1), L(110, 480, 860, 480, 'dim', 3, 0), { t: 'art', x: `130+10*${xL}`, y: 478, s: 1, paths: [{ d: 'M-32 -8L32 -8L32 -30L-32 -30Z', fill: 'gold', col: 'gold' }, { d: 'M-16 0A6 6 0 1 0 -15.9 0ZM20 0A6 6 0 1 0 20.1 0Z', fill: 'ink', col: 'ink' }], at: 1 }, L(730, 440, 730, 490, 'lime', 3, 2), T(746, 440, '$v = $ ?', 'lime', 3, { px: 26 })] },
        { k: 'eq', h: 'Trade the time for a distance',
          lines: ['a = \\frac{dv}{dt} = \\frac{dv}{dx}\\times\\frac{dx}{dt} = v\\,\\frac{dv}{dx}', 'a\\,dx = v\\,dv', '\\text{area under }a\\text{ against }x = \\tfrac12v^2', '\\tfrac12v^2 = \\tfrac12\\times60\\times30 = 900 \\;\\Rightarrow\\; v = 42\\ \\text{m s}^{-1}'], box: 0,
          note: 'From rest. In general the area is the change in $\\tfrac12v^2$.',
          n: "So trade the time away. Acceleration is d v by d t. Write that as d v by d x, times d x by d t. But d x by d t is just v. So a equals v, d v by d x. Now add it up over the whole track. On one side you get the area under the graph. On the other you get a half v squared. The area's a triangle, nine hundred, so v is forty two metres per second." },
        { k: 'q', q: 'A body starts from rest. Its acceleration falls steadily with distance, from $12\\ \\text{m s}^{-2}$ to zero, over $24\\ \\text{m}$. Its speed is then', qn: 'A body starts from rest. Its acceleration falls steadily with distance, from twelve metres per second squared to zero, over twenty four metres. How fast is it going then?',
          o: ['$12\\ \\text{m s}^{-1}$', '$17\\ \\text{m s}^{-1}$', '$24\\ \\text{m s}^{-1}$', '$144\\ \\text{m s}^{-1}$'], c: 1, a: '$17\\ \\text{m s}^{-1}$',
          w: ['Area: $\\tfrac12\\times24\\times12 = 144 = \\tfrac12v^2$', '$v = \\sqrt{288} = 17$', '$12$ takes the area as $v^2$; $24$ keeps the acceleration at $12$ all the way'],
          an: "Seventeen. The triangle has an area of a hundred and forty four, and that's a half v squared. Twelve forgets the half. Twenty four is what you'd get if the push never faded." },
      ] },

      { t: 'Flat out', sub: 'Constant power is not constant force', s: [
        { k: 'draw', h: 'The push gets weaker',
          n: "Put your foot to the floor. The engine now gives a constant power. Power is force times speed. So as the speed grows, the force has to shrink. Watch the two arrows. Double the speed, and you've halved the push. That's why a car leaps away from the lights, and then takes an age over the last bit.",
          items: [L(40, 400, 920, 400, 'dim', 3, 0), car(`90+46*${qP}^1.5`, 400, 'blue', 0, 1.1), A(`100+46*${qP}^1.5`, 374, `100+46*${qP}^1.5+150/sqrt(${qP})`, 374, 'rose', 0, { w: 5, dur: .3 }), A(`20+46*${qP}^1.5`, 335, `20+46*${qP}^1.5+46*sqrt(${qP})`, 335, 'gold', 0, { w: 5, dur: .3 }),
            T(300, 150, '$P = Fv$', 'ink', 2, { px: 34, al: 'c' }), T(620, 150, '$F = \\dfrac Pv$', 'rose', 3, { px: 34, al: 'c' }), T(50, 460, 'rose: the push', 'rose', 4, { px: 22 }), T(300, 460, 'gold: the speed', 'gold', 4, { px: 22 }), T(620, 460, 'speed $\\times2$, push $\\div2$', 'lime', 5, { px: 24 })] },
        { k: 'eq', h: 'Constant power from rest',
          lines: ['Pt = \\tfrac12mv^2 \\;\\Rightarrow\\; v = \\sqrt{\\frac{2Pt}{m}}', '\\frac{P}{mv} = v\\,\\frac{dv}{dx} \\;\\Rightarrow\\; v^2\\,dv = \\frac Pm\\,dx', 'x = \\frac{mv^3}{3P}'], box: 2,
          note: 'No drag. Twice the speed: $4$ times the time, $8$ times the distance.',
          n: "With no drag, all the energy goes into motion. So P t is a half m v squared, and the speed goes as the square root of the time. For the distance, use our new form, and you get v cubed. So twice the speed takes four times as long, and eight times the road." },
        { k: 'calc', h: 'Grip, then power', q: 'A $1200\\ \\text{kg}$ car has $90\\ \\text{kW}$. Its tyres allow at most $6.0\\ \\text{m s}^{-2}$. Ignore drag. What is its least time from rest to $25\\ \\text{m s}^{-1}$?',
          qn: 'A car of twelve hundred kilograms has an engine of ninety kilowatts. Its tyres can only manage six metres per second squared. Ignore drag. What is the least time from rest to twenty five metres per second?',
          fig: now([{ t: 'graph', x: 640, y: 150, w: 270, h: 250, xr: [0, 27], yr: [0, 9], xt: [[12.5, '12.5'], [25, '25']], yt: [[3.6, '3.6'], [7.2, '7.2']], fns: [{ f: '7.2', col: 'rose', b: 12.5 }, { f: '90/x', col: 'gold', a: 12.5, b: 26 }], seq: true }, T(660, 136, 'force $/\\ \\text{kN}$', 'ink'), T(905, 440, '$v\\,/\\,\\text{m s}^{-1}$', 'ink', undefined, { al: 'r' }), T(706, 222, 'grip', 'rose', undefined, { al: 'c' }), T(850, 222, 'power', 'gold', undefined, { al: 'c' })]),
          steps: [
            { s: 'Most force from the tyres: $1200\\times6.0 = 7200\\ \\text{N}$', why: '$P/v$ would be infinite at $v = 0$', n: "P over v is infinite at the start, and no tyre can do that. So at first the grip sets the force: seven thousand two hundred newtons." },
            { s: 'Power takes over at $v_1 = \\dfrac{90\\,000}{7200} = 12.5\\ \\text{m s}^{-1}$', why: '$P = Fv$', n: 'The engine runs out of power when P over v has dropped to that. That happens at twelve and a half metres per second.' },
            { s: '$t_1 = \\dfrac{12.5}{6.0} = 2.1\\ \\text{s}$', why: 'constant acceleration so far', n: 'Up to there the acceleration is constant, so it takes two point one seconds.' },
            { s: '$t_2 = \\dfrac{\\frac12\\times1200\\,(25^2-12.5^2)}{90\\,000} = 3.1\\ \\text{s}$', why: 'energy gained ÷ power', n: 'After that, use energy. The kinetic energy gained, over the power, is three point one seconds.' },
            { s: 'Total: $5.2\\ \\text{s}$', why: 'add the two stages', n: 'Five point two seconds in all.' } ] },
        { k: 'draw', h: 'The same answer, as an area',
          n: "Let's check that with an area. Plot one over the acceleration, against speed. While the tyres are the limit, it's flat. Then it climbs, because the acceleration is fading. Multiply the units of the axes and you get seconds, so the area is the time. First a rectangle, two point one. Then a slice with a sloping top, three point one. Same answer, and it works from a table when there's no formula at all.",
          items: [{ t: 'graph', x: 140, y: 140, w: 520, h: 320, xr: [0, 27], yr: [0, .4], xt: [[12.5, '12.5'], [25, '25']], yt: [[.167, '0.17'], [.333, '0.33']], fns: [{ f: '1/6', col: 'rose', b: 12.5 }, { f: 'x/75', col: 'gold', a: 12.5, b: 25 }], seq: true, at: 1 },
            T(685, 462, '$v\\,/\\,\\text{m s}^{-1}$', 'ink', 1), T(160, 126, '$\\frac1a\\,/\\,\\text{s}^2\\,\\text{m}^{-1}$', 'ink', 1),
            box(141, 327, 240, 132, 'rose', ROSE, 5), T(261, 394, '$2.1\\ \\text{s}$', 'rose', 5, { al: 'c', px: 26 }), F([[382, 459], [621, 459], [621, 194], [382, 326]], 'gold', GOLD, 6), T(510, 380, '$3.1\\ \\text{s}$', 'gold', 6, { al: 'c', px: 26 }),
            T(700, 240, 'area $=$ time', 'lime', 4, { px: 28 }), T(690, 300, '$2.1+3.1 = 5.2\\ \\text{s}$', 'lime', 7, { px: 21 })] },
        { k: 'tip', warn: true, h: 'Do not average the accelerations', wrong: '$t = \\dfrac{\\text{change in speed}}{\\text{average of the accelerations}}$', strikeAt: 1,
          p: 'Average $\\dfrac1a$ over the speeds instead: that is the area. Here $a$ falls from $6.0$ to $3.0$. Its average over the speeds is $5.1$, which gives $4.9\\ \\text{s}$: too short.',
          n: "Don't be tempted to average the accelerations and divide. That gives a time that's too short. Where the acceleration is small, you're stuck there for longer, and the average doesn't know that. Average one over a instead." },
        { k: 'q', q: 'A train at constant power, with no drag, takes $2$ minutes to go from rest to $10\\ \\text{m s}^{-1}$. How much longer does it need to reach $20\\ \\text{m s}^{-1}$?', qn: 'A train runs at constant power, with no drag. It takes two minutes to get from rest to ten metres per second. How much longer does it need to get to twenty?',
          o: ['$2$ minutes', '$4$ minutes', '$6$ minutes', '$8$ minutes'], c: 2, a: '$6$ minutes more',
          w: ['$Pt = \\tfrac12mv^2$: four times the energy, so $8$ minutes from rest', '$2$ of them have gone: $6$ more', '$2$ minutes would need a constant force'],
          an: "Six more minutes. Twice the speed is four times the energy, so eight minutes from rest. Two of those are gone. If you picked eight, you answered a different question." },
      ] },

      { t: 'The air pushes back', sub: 'Terminal speed and top speed', s: [
        { k: 'draw', h: 'Falling through air',
          n: "Here's a skydiver. Gravity pulls with the same force all the way. The air pushes back, and that push goes as the square of the speed. So it starts at nothing, and grows. The more speed, the more drag, and the less is left to speed you up. The curve bends over. When the two arrows match, the speed stops changing. That's the terminal speed, big V.",
          items: [{ t: 'art', x: 220, y: 300, s: 1.5, paths: [{ d: 'M-9 -14A9 9 0 1 0 9 -14A9 9 0 1 0 -9 -14Z', fill: 'ink', col: 'ink' }, { d: 'M-34 -8L-10 2L-12 20L-26 34M34 -8L10 2L12 20L26 34M-10 2L10 2L12 20L-12 20Z', col: 'ink', w: 4 }], at: 0 },
            ...[0, 1, 2, 3].map(i => { const y = `(130+((${i * 100}-60*t)-400*floor((${i * 100}-60*t)/400)))`, x = i % 2 ? 330 : 100; return L(x, y, x, `${y}+40`, 'blue', 3, 2); }),
            A(220, 352, 220, 470, 'gold', 1, { w: 5 }), T(236, 460, '$mg$', 'gold', 1, { px: 24 }), A(220, 262, 220, `261-118*${TH}^2`, 'rose', 2, { w: 5 }), T(238, 170, '$kv^2$', 'rose', 2, { px: 24 }),
            { t: 'graph', x: 480, y: 160, w: 380, h: 280, xr: [0, 19], yr: [0, 58], xt: [[5, '5'], [10, '10'], [15, '15']], yt: [[25, '25'], [50, '50']], fns: [{ f: '50*(1-exp(-0.3924*x))/(1+exp(-0.3924*x))', col: 'lime', b: 18.5 }], guides: [{ y: 50, col: 'gold' }], trace: { f: 0, x: `(2*${lap(9, 2)})` }, at: 2 },
            T(870, 474, '$t\\,/\\,\\text{s}$', 'ink', 2, { al: 'r' }), T(500, 144, '$v\\,/\\,\\text{m s}^{-1}$', 'ink', 2), T(760, 180, '$V$', 'gold', 7, { px: 26, al: 'c' })] },
        { k: 'eq', h: 'Write it with $V$, not $k$',
          lines: ['kV^2 = mg', 'ma = mg-kv^2', 'a = g\\left(1-\\frac{v^2}{V^2}\\right)', 'v = \\tfrac12V:\\quad a = \\tfrac34g'], box: 2,
          n: "At the terminal speed, k V squared is m g. Use that to get rid of k, which nobody ever tells you. Now a is g, times one minus v squared over V squared. At rest that's g, and at V it's zero. Good. At half the terminal speed, the drag is only a quarter of the weight, so you still have three quarters of g." },
        { k: 'draw', h: 'Why top speed is so expensive',
          n: "Now a car at full power. Its push falls as the speed rises. Its drag climbs as the square of the speed. Where they cross, that's the top speed: forty five metres per second here. Now give it double the power. The crossing has only moved to fifty seven! Push equals drag means the power goes as V cubed. Twice the engine buys you a quarter more speed.",
          items: [{ t: 'graph', x: 120, y: 140, w: 500, h: 320, xr: [0, 75], yr: [0, 3], xt: [[20, '20'], [45, '45'], [57, '57']], yt: [[1, '1'], [2, '2']], fns: [{ f: '45/x', col: 'gold', a: 18 }], at: 1 }, T(630, 490, '$v\\,/\\,\\text{m s}^{-1}$', 'ink', 1, { al: 'r' }), T(140, 126, 'force $/\\ \\text{kN}$', 'ink', 1), T(636, 398, 'push, $P$', 'gold', 1, { px: 22 }),
            { t: 'graph', x: 120, y: 140, w: 500, h: 320, xr: [0, 75], yr: [0, 3], fns: [{ f: '0.000494*x*x', col: 'rose' }], at: 2 }, T(636, 180, 'drag, $kv^2$', 'rose', 2, { px: 22 }), { t: 'mover', x: 420, y: 353.3, r: 8, col: 'ink', at: 3 }, D(420, 353, 420, 460, 'ink', 3),
            { t: 'graph', x: 120, y: 140, w: 500, h: 320, xr: [0, 75], yr: [0, 3], fns: [{ f: '90/x', col: 'lime', a: 30 }], at: 4 }, T(636, 332, 'push, $2P$', 'lime', 4, { px: 22 }), { t: 'mover', x: 498, y: 290.6, r: 8, col: 'lime', at: 5 }, D(498, 291, 498, 460, 'lime', 5),
            T(790, 250, '$P = kV^3$', 'ink', 6, { px: 30, al: 'c' })] },
        { k: 'q', q: 'A cyclist wants to raise her top speed on a level road by $10\\%$. Her drag goes as $v^2$. She must raise her power by about', qn: 'A cyclist wants ten per cent more top speed on a level road. Her drag goes as the square of the speed. How much more power does she need?',
          o: ['$10\\%$', '$21\\%$', '$46\\%$', '$33\\%$'], c: 3, a: '$33\\%$',
          w: ['$P = kV^3$ and $1.1^3 = 1.33$', '$21\\%$ is the extra drag force, $1.1^2$', 'The third factor comes from moving that force along faster'],
          an: "Thirty three per cent, because one point one cubed is one point three three. Twenty one per cent is the extra drag. But she also has to push against that drag at a higher speed, and that's the third factor." },
      ] },

      { t: 'Stopping', sub: 'Two cars and a tree', s: [
        { k: 'draw', h: 'Only five metres per second faster',
          n: "Two cars, side by side. There's a tree across the road, and both drivers see it at the same moment. Both take nought point eight seconds to react, then brake at eight metres per second squared. The top car was doing twenty. It stops with its bumper touching the tree. The bottom car was doing twenty five. So how fast is it going when it hits?",
          items: [L(60, 250, 900, 250, 'dim', 3, 0), L(60, 420, 900, 420, 'dim', 3, 0), { t: 'art', x: 744, y: 334, paths: [{ d: 'M-12 -190L12 -190L12 90L-12 90Z', fill: 'rgb(122,88,56)', col: 'gold' }], at: 1 }, T(772, 334, 'tree', 'gold', 1, { px: 20 }),
            car(`156+14*${slow}`, 250, 'blue', 2), car(`156+14*${fast}`, 420, 'rose', 2), T(90, 180, '$20\\ \\text{m s}^{-1}$', 'blue', 3, { px: 26 }), T(90, 350, '$25\\ \\text{m s}^{-1}$', 'rose', 5, { px: 26 }),
            T(480, 480, 'react $0.8\\ \\text{s}$, then brake at $8\\ \\text{m s}^{-2}$ (slow motion)', 'ink', 2, { al: 'c', px: 22 }), T(560, 150, 'just stops', 'blue', 4, { px: 22 }), T(560, 340, 'hits at ?', 'rose', 6, { px: 24 })] },
        { k: 'calc', h: 'How hard does it hit?', q: 'Both react in $0.80\\ \\text{s}$ and brake at $8.0\\ \\text{m s}^{-2}$. From $20\\ \\text{m s}^{-1}$ a car just stops at the tree. How fast is a car from $25\\ \\text{m s}^{-1}$ going when it gets there?',
          qn: 'Work it out. From twenty metres per second, the first car just stops at the tree. How fast is the second car, from twenty five, going when it gets there?',
          fig: now([T(580, 176, 'from $20$', 'blue'), box(580, 200, 128, 44, 'blue', BLUE), T(644, 223, '$16$', 'blue', undefined, { al: 'c' }), box(708, 200, 200, 44, 'rose', ROSE), T(808, 223, '$25$', 'rose', undefined, { al: 'c' }), T(580, 316, 'from $25$', 'blue'), box(580, 340, 160, 44, 'blue', BLUE, undefined, { step: 1 }), T(660, 363, '$20$', 'blue', undefined, { al: 'c', step: 1 }), box(740, 340, 168, 44, 'rose', ROSE, undefined, { step: 2 }), T(824, 363, '$21$', 'rose', undefined, { al: 'c', step: 2 }), L(908, 170, 908, 410, 'gold', 5), T(908, 434, 'tree', 'gold', undefined, { al: 'c' }), T(580, 470, 'reacting', 'blue'), T(720, 470, 'braking (metres)', 'rose')]),
          steps: [
            { s: '$20\\times0.80+\\dfrac{20^2}{2\\times8.0} = 41\\ \\text{m}$ to the tree', why: '$16$ reacting, $25$ braking', n: 'The first car tells you where the tree is. Sixteen metres reacting, twenty five braking. Forty one metres.' },
            { s: 'Second car reacts for $25\\times0.80 = 20\\ \\text{m}$', why: 'faster car, longer reaction distance', n: "The second driver covers twenty metres before he even touches the brake." },
            { s: 'Left to brake in: $41-20 = 21\\ \\text{m}$', why: 'less than the slow car had', n: "So he's only got twenty one metres to brake in." },
            { s: '$v^2 = 25^2-2\\times8.0\\times21 = 289$', why: 'constant braking, so $v^2 = u^2+2as$ is allowed', n: 'The braking is constant, so the old equation is allowed here. V squared comes to two hundred and eighty nine.' },
            { s: '$v = 17\\ \\text{m s}^{-1}$', why: 'the other car is standing still', n: 'Seventeen metres per second. One car stands still, and the other hits at sixty kilometres per hour.' } ] },
        { k: 'q', q: 'Two identical cars follow each other at $30\\ \\text{m s}^{-1}$. The first brakes as hard as it can. The second driver reacts in $0.70\\ \\text{s}$ and brakes just as hard, at $7.0\\ \\text{m s}^{-2}$. The smallest safe gap is about', qn: 'Two identical cars follow each other at thirty metres per second. The first brakes as hard as it can. The second driver reacts in nought point seven seconds, and then brakes just as hard. What is the smallest safe gap?',
          o: ['$21\\ \\text{m}$', '$43\\ \\text{m}$', '$64\\ \\text{m}$', '$85\\ \\text{m}$'], c: 0, a: '$21\\ \\text{m}$',
          w: ['The braking distances are equal, so they cancel', 'Only the reaction distance is left: $30\\times0.70 = 21\\ \\text{m}$', '$85\\ \\text{m}$ is the gap you need if the car in front stops dead'],
          an: "Twenty one metres. Both cars need the same braking distance, so that cancels, and only the reaction distance is left. You'd need all eighty five if the car in front hit a wall and stopped dead." },
      ] },

      { t: 'The best speed for a road', sub: 'And the jam that runs backwards', s: [
        { k: 'draw', h: 'How much road does one car use?',
          n: "Back to our road. Each car takes up its own length. Then there's the distance it covers while the driver reacts, which goes as v. And there's the braking distance, which goes as v squared. Watch the speed go up and down. Slow, and the car itself is most of it. Fast, and the braking part swallows everything.",
          items: [L(60, 330, 900, 330, 'dim', 3, 0), car(128, 330, 'blue', 0, .63), { t: 'brace', x1: 87, y1: 366, x2: 128, y2: 366, col: 'blue', at: 1 }, T(107, 396, '$L$', 'blue', 1, { al: 'c', px: 26 }),
            L(130, 318, `132+9*${vv}`, 318, 'gold', 20, 2, { dur: .1 }), L(`132+9*${vv}`, 318, `132+9*${vv}+0.692*${vv}^2`, 318, 'rose', 20, 2, { dur: .1, at: 2 }),
            T(200, 200, '$vT$', 'gold', 2, { px: 32 }), T(265, 200, 'reacting', 'gold', 2, { px: 20 }), T(500, 200, '$\\dfrac{v^2}{2a}$', 'rose', 3, { px: 30 }), T(570, 200, 'braking', 'rose', 3, { px: 20 }),
            T(480, 450, '$s = L+vT+\\dfrac{v^2}{2a}$', 'lime', 4, { al: 'c', px: 32 })] },
        { k: 'calc', h: 'The speed that wins', q: 'Cars pass at a rate $q = v/s$. For $L = 4.5\\ \\text{m}$, $T = 1.0\\ \\text{s}$ and $a = 6.5\\ \\text{m s}^{-2}$, find the speed that gives the greatest flow.',
          qn: 'The flow is the speed divided by the road each car uses. For a car of four and a half metres, a reaction time of one second, and braking at six and a half metres per second squared, find the best speed.',
          fig: now([{ t: 'graph', x: 640, y: 150, w: 270, h: 250, xr: [0, 32], yr: [0, 2000], xt: [[10, '10'], [20, '20'], [30, '30']], yt: [[1000, '1000']], fns: [{ f: '3600*x/(4.5+x+x*x/13)', col: 'lime' }], trace: { f: 0, x: '16-15*cos(0.5*t)' } }, T(660, 136, 'cars per hour', 'ink'), T(905, 440, '$v\\,/\\,\\text{m s}^{-1}$', 'ink', undefined, { al: 'r' })]),
          steps: [
            { s: '$\\dfrac1q = \\dfrac sv = \\dfrac Lv+T+\\dfrac v{2a}$', why: 'the time between two cars', n: 'Turn it upside down. One over the flow is the time between cars, and it splits into three simple pieces. We want it as small as possible.' },
            { s: '$-\\dfrac L{v^2}+\\dfrac1{2a} = 0$', why: '$T$ is a constant, so it vanishes', n: "Differentiate. And look what happens to T. It's a constant, so it's gone." },
            { s: '$v = \\sqrt{2aL} = \\sqrt{2\\times6.5\\times4.5}$', why: 'at this speed the braking distance is one car length', n: 'So v is the root of two a L. Braking, and the length of a car. Nothing about the driver at all.' },
            { s: '$= 7.6\\ \\text{m s}^{-1} \\approx 28\\ \\text{km h}^{-1}$', why: 'the middle lane', n: "Seven point six metres per second. Twenty eight kilometres per hour. That's our middle lane." } ] },
        { k: 'q', q: 'Every driver on this road starts to react twice as fast. What happens to the best speed, and to the greatest flow?', qn: 'Suppose every driver starts reacting twice as fast. What happens to the best speed, and what happens to the greatest flow?',
          o: ['Both go up', 'The speed goes up, the flow stays', 'Neither changes', 'The speed stays, the flow goes up'], c: 3, a: 'The speed stays, the flow goes up',
          w: ['$v = \\sqrt{2aL}$ has no $T$ in it', '$1/q$ is less by the same $\\tfrac12T$ at every speed', 'So the whole curve of flow rises, and its peak stays where it was'],
          an: "The best speed stays, and the flow goes up. Less T means less time between cars, by the same amount at every speed." },
        { k: 'tip', h: 'Round 1: say what you assumed', p: 'Traffic, drag and braking questions reward one clear line of assumptions: "level dry road, equal brakes, drivers keep the full stopping distance". Then say which way the answer moves if that is wrong.',
          n: "A Round 1 habit for questions like this: write down what your model assumes, in one line. Here, drivers keep the full stopping distance. Real ones don't, so a real road carries more cars. Saying which way the answer moves shows that you understand it." },
        { k: 'draw', h: 'The jam that runs backwards',
          n: "Cars come along at thirty metres per second, one every sixty metres. Somebody stops. The next one stops behind, and the next. Keep your eye on the back of the queue. It's moving to the left! Every car here is going right, or standing still. But the jam goes backwards.",
          items: [L(0, 330, 960, 330, 'dim', 3, 0), ...Array.from({ length: 16 }, (_, i) => { const x = `${min(`(${860 - 180 * i}+90*t)`, 860 - 22.5 * i)}`; return { t: 'line', x1: `${x}-11`, y1: 318, x2: x, y2: 318, col: i % 2 ? 'gold' : 'blue', w: 10, at: 1, dur: .1 }; }),
            L('840-12.857*t', 250, '840-12.857*t', 330, 'rose', 3, 1, { dur: .1 }), A('840-12.857*t', 250, '770-12.857*t', 250, 'rose', 4, { w: 4, dur: .3 }), T(480, 190, 'back of the queue: this way', 'rose', 5, { px: 24, al: 'c' }), T(480, 400, 'cars: this way', 'gold', 6, { px: 24, al: 'c' }), A(610, 400, 700, 400, 'gold', 6, { w: 4 })] },
        { k: 'tip', oly: true, h: 'How fast does the edge move?', p: 'In one second $\\dfrac{v+w}{60}$ cars join, each filling $7.5\\ \\text{m}$: $w = 7.5\\times\\dfrac{30+w}{60}$, so $w = 4.3\\ \\text{m s}^{-1}$, backwards. In general $w = \\dfrac{\\text{change in flow}}{\\text{change in cars per metre}}$.',
          n: "How fast? Say the back edge moves at w. It meets cars coming at thirty plus w, sixty metres apart. Each one that joins fills seven and a half metres of queue. That gives w equal to four point three metres per second. It's a shock wave, made of cars." },
      ] },

      { t: 'One in the style of Round 1', sub: 'A cyclist, a wind and a summary', s: [
        { k: 'xq', ctx: 'A cyclist and her bicycle have a mass of $80\\ \\text{kg}$. She gives a steady $300\\ \\text{W}$ on a level road. The drag is $ku^2$, where $u$ is her speed **through the air** and $k = 0.25\\ \\text{kg m}^{-1}$.'.replace(/\*\*/g, ''),
          ctxn: 'A cyclist and her bicycle have a mass of eighty kilograms. She gives a steady three hundred watts on a level road. The drag is k u squared, where u is her speed through the air, and k is nought point two five.',
          fig: now([L(600, 505, 930, 505, 'dim', 3), ...[670, 730].map(x => ({ t: 'circle', x, y: 484, r: 20, col: 'ink', w: 3 })), { t: 'art', x: 700, y: 484, s: .6, paths: [{ d: 'M-50 0L-22 -42L30 -42L-4 0L-50 0M-4 0L-22 -42L-26 -54M50 0L28 -54L40 -58', col: 'gold', w: 5 }, { d: 'M-26 -58L6 -98L32 -62M6 -98L12 -104M-26 -58L2 -34L-4 2', col: 'blue', w: 7 }, { d: 'M8 -114A11 11 0 1 0 30 -114A11 11 0 1 0 8 -114Z', fill: 'blue', col: 'blue' }] },
            A(750, 442, 800, 442, 'gold', undefined, { w: 4 }), T(808, 442, '$v$', 'gold', undefined, { px: 22 }), A(930, 462, 870, 462, 'rose', undefined, { w: 3 }), A(930, 484, 870, 484, 'rose', undefined, { w: 3 }), T(898, 436, 'wind in (c)', 'rose', undefined, { px: 17, al: 'c' })]),
          parts: [
            { q: 'Find her top speed in still air.', qn: 'Part a. Find her top speed in still air.', m: 2,
              a: ['M1 $\\dfrac Pv = kv^2$, so $v = \\left(\\dfrac Pk\\right)^{1/3}$', 'A1 $= 1200^{1/3} = 10.6\\ \\text{m s}^{-1}$'],
              an: 'Push equals drag, so v cubed is P over k, which is twelve hundred. That makes ten point six metres per second.' },
            { q: 'Find her acceleration in still air at $5.0\\ \\text{m s}^{-1}$.', qn: 'Part b. Find her acceleration in still air, at five metres per second.', m: 3,
              a: ['M1 Push: $\\dfrac{300}{5.0} = 60\\ \\text{N}$', 'M1 Drag: $0.25\\times5.0^2 = 6.25\\ \\text{N}$', 'A1 $a = \\dfrac{60-6.25}{80} = 0.67\\ \\text{m s}^{-2}$'],
              an: 'The push is three hundred over five, sixty newtons. The drag is only six and a quarter. The difference over eighty gives nought point six seven metres per second squared.' },
            { q: 'Show that, riding into a steady wind of $5.0\\ \\text{m s}^{-1}$, her top speed along the road is about $7.6\\ \\text{m s}^{-1}$.', qn: 'Part c. Show that, riding into a wind of five metres per second, her top speed along the road is about seven point six.', m: 3,
              a: ['B1 Through the air she moves at $v+5.0$', 'M1 Drag $\\times$ road speed: $k(v+5.0)^2\\,v = 300$', 'A1 $0.25\\times12.6^2\\times7.6 = 302\\ \\text{W}$, which is $300\\ \\text{W}$ to 2 s.f.'],
              w: 'Two different speeds: drag uses the air speed, power uses the road speed. That is the whole point of the part.',
              an: "Here's the trap. The drag depends on her speed through the air, v plus five. But her power is that drag, times her speed along the road, v. Put in seven point six, and it comes to three hundred and two watts. In a show that, you may check the answer instead of solving the cubic." } ] },
        { k: 'sum', p: ['$a = v\\,\\dfrac{dv}{dx}$: area under $a$ against $x$ is the change in $\\tfrac12v^2$', 'Area under $\\dfrac1a$ against $v$ is time', 'Constant power: $F = \\dfrac Pv$, and top speed needs $P = kV^3$', 'Falling: $a = g\\left(1-\\dfrac{v^2}{V^2}\\right)$', 'Flow is speed over spacing, and the best speed is $\\sqrt{2aL}$'],
          n: "Let's put it all together. If you know distances, use v, d v by d x. Time is the area under one over a. Full power means a fading push, and top speed costs the cube. Falling, compare v with V. And on the road, a little faster is a lot more to stop. So next time you're in a slow lane, be kind. It may be getting everyone home sooner." },
      ] },
    ],
  });
})();
