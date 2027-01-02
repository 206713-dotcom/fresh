// BPhO Round 0, 3.2 — Projectiles and relative motion. Colours: velocity gold, gravity and drops rose, distances blue, relative motion violet, times lime.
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
  // the same moving things started again at each sentence, so that all of them keep one clock: again([1, 5, null], (o, k) => [items])
  const again = (at, f) => at.slice(0, -1).flatMap((a, k) => f(at[k + 1] == null ? { at: a, dur: .3 } : { at: a, until: at[k + 1], dur: .3 }, k));
  const M = (x, y, r, col, o) => Object.assign({ t: 'mover', x, y, r, col }, o), DIM = 'rgba(159,179,164,.45)';
  // the burst: 80 px to 20 metres a second, seen at half speed
  const ANG = run(15, k => k * 15 / 16 * 2 * Math.PI), q1 = `(${lap(4.4, 1)}/2)`;
  const sparks = (o, k) => [...ANG.map(a => M(`480+${(80 * Math.cos(a)).toFixed(2)}*${q1}`, `250-${(80 * Math.sin(a)).toFixed(2)}*${q1}+20*${q1}^2`.replace('--', '+'), 6, 'gold2', o)), ...(k > 0 ? [Object.assign({ t: 'circle', x: 480, y: `250+20*${q1}^2`, r: `80*${q1}`, col: 'violet' }, o)] : []), ...(k > 1 ? [M(480, `250+20*${q1}^2`, 7, 'rose', o)] : [])];
  // a ball off a shelf, at half speed; three flights at 15 px to the metre
  const q2 = `(${lap(4, 1)}/2)`, flight = (ux, uy, col, at, mv) => { const T0 = uy / 5, q = min(lap(4, 1), T0); return [P(run(40, k => [110 + 15 * ux * T0 * k, 490 - 15 * (uy * T0 * k - 5 * (T0 * k) ** 2)]), col, at), M(`110+${(15 * ux).toFixed(2)}*${q}`, `490-15*(${uy}*${q}-5*${q}^2)`, 9, col, { at: mv })]; };
  const POT = [{ d: 'M-15 -14 L15 -14 L10 16 L-10 16 Z', fill: '#b5654a', col: '#d98a6c' }, { d: 'M-18 -21 L18 -21 L18 -13 L-18 -13 Z', fill: '#c9775a', col: '#d98a6c' }];
  const HAT = [{ d: 'M-22 4 L22 4', col: 'rose', w: 5 }, { d: 'M-12 3 L-12 -12 L12 -12 L12 3 Z', fill: 'rose', col: 'rose' }], BOAT = [{ d: 'M-28 -6 L28 -6 L18 9 L-18 9 Z', fill: 'rgba(232,189,98,.6)', col: 'gold' }];
  const art = (x, y, paths, o) => Object.assign({ t: 'art', x, y, paths }, o);
  const q6 = lap(8, 1.5), out = `(-80*${min(q6, 4)}+80*${pos(`(${q6}-4)`)})`;
  const water = (x, y, w, h, at) => F([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], 'blue', 'rgba(90,150,210,.16)', at, { w: 1.4 });
  const q7 = lap(5, 1), q8 = `(${lap(6, 1)}/5)`, q9 = `(${lap(6, 1)}/6)`, q9b = `(${lap(4, 2)}*.15)`;

  BVL.add('b0-3-2', {
    title: 'Projectiles and relative motion',
    intro: 'A firework throws sparks every way at one speed, and at every moment they lie on a perfect falling circle. The idea that explains it, choosing who stands still, also finds your lost hat, aims your arrow and keeps two ships apart.',
    chapters: [
      { t: 'The falling circle', sub: 'What a firework knows', s: [
        { k: 'draw', h: 'Where are all the sparks?',
          n: "A firework shell bursts. It throws sparks in every direction, all at the same speed. Some go up, some go sideways, some go straight down. Each one follows its own curve. So where are they all, one second later? On a perfect circle. In the real sky it's a sphere. And its centre falls exactly like a dropped stone.",
          items: [{ t: 'circle', x: 480, y: 250, r: 9, col: 'gold', fill: 'gold', at: 0, until: 1 }, ...ANG.map(a => P(run(24, k => { const t = 2.2 * k; return [480 + 80 * Math.cos(a) * t, 250 - 80 * Math.sin(a) * t + 20 * t * t]; }), DIM, 3, { w: 1.6 })), ...again([1, 5, 7, null], sparks),
            T(672, 130, 'circle: radius $ut$', 'violet', 5, { px: 24 }), T(672, 470, 'centre falls $\\tfrac12gt^2$', 'rose', 7, { px: 24 })] },
        { k: 'pts', h: 'By the end you can',
          p: ['Explain that circle in two sentences', 'Take any projectile apart with two numbers', 'Aim at something that is falling', 'Find a lost hat, and a river\'s speed, with no algebra', 'Say how near two ships will come'],
          n: "By the end you'll explain that circle in two sentences. You'll also find a lost hat, hit a falling flowerpot and keep two ships apart. It's one idea each time: choose who stands still. As before, g is ten." },
      ] },

      { t: 'Two motions, one clock', sub: 'Vertical finds the time', s: [
        { k: 'draw', h: 'Follow the shadows',
          n: "A ball rolls off a shelf. Shine a lamp from the right, and its shadow on the wall drops just like a stone. Now shine one from above. The shadow on the floor moves at a steady speed, because nothing pushes sideways. Neither shadow knows about the other. They share only the clock. So find the time from the vertical shadow, then give it to the other one.",
          items: [L(100, 110, 100, 505, 'dim', 3, 0), L(100, 505, 900, 505, 'dim', 3, 0), L(100, 172, 196, 172, 'ink', 4, 0),
            P(run(40, k => [190 + 660 * k, 160 + 320 * k * k]), DIM, 0, { w: 2 }), ...again([0, 1, 3, null], (o, k) => [M(`190+330*${q2}`, `160+80*${q2}^2`, 11, 'gold2', o), ...(k > 0 ? [M(122, `160+80*${q2}^2`, 8, 'rose', o)] : []), ...(k > 1 ? [M(`190+330*${q2}`, 488, 8, 'blue', o)] : [])]),
            ...[0, 1, 2, 3, 4].map(i => L(106, 160 + 20 * i * i, 116, 160 + 20 * i * i, 'rose', 3, 1.5)), ...[0, 1, 2, 3, 4].map(i => L(190 + 165 * i, 494, 190 + 165 * i, 504, 'blue', 3, 3)),
            T(140, 380, 'falls freely: $1:3:5:7$', 'rose', 1.5, { px: 21 }), T(440, 462, 'equal steps', 'blue', 3, { al: 'c', px: 21 }), T(620, 150, 'same clock $t$', 'lime', 5, { px: 26 })] },
        { k: 'calc', h: 'Off the wall', q: 'A skateboard rolls off a wall $1.8\\,\\text{m}$ high at $8\\,\\text{m s}^{-1}$. How far out does it land, and how fast is it moving then?',
          qn: 'A skateboard rolls off a wall one point eight metres high, at eight metres per second. How far out does it land, and how fast is it moving then?',
          fig: [L(570, 313, 612, 313, 'ink', 4, 0), L(612, 313, 612, 430, 'ink', 4, 0), L(612, 430, 940, 430, 'dim', 3, 0), P(run(30, k => [612 + 298 * k, 303 + 117 * k * k]), DIM, 0, { w: 2 }), M(`612+298*(${lap(3, 1)}/3)`, `303+117*(${lap(3, 1)}/3)^2`, 9, 'gold2', { at: 0 }), { t: 'brace', x1: 592, y1: 316, x2: 592, y2: 428, at: 0 }, T(624, 375, '$1.8\\ \\text{m}$', 'blue', 0, { px: 19 }),
            A(660, 270, 740, 270, 'gold', 0), T(750, 270, '$8\\ \\text{m s}^{-1}$', 'gold', 0, { px: 20 }), { t: 'brace', x1: 614, y1: 452, x2: 908, y2: 452, step: 1 }, T(760, 476, '$4.8\\ \\text{m}$', 'blue', null, { al: 'c', px: 22, step: 1 }),
            T(945, 315, '$8$ across, $6$ down', 'rose', null, { al: 'r', px: 18, step: 2 })],
          steps: [
            { s: 'Vertical: $1.8 = 5t^2$, so $t = 0.6\\,\\text{s}$', why: 'it starts with no vertical velocity', n: 'Vertical first. One point eight is five t squared, so t squared is nought point three six, and t is nought point six.' },
            { s: 'Across: $8\\times0.6 = 4.8\\,\\text{m}$', why: 'the sideways velocity never changes', n: 'Hand that time to the sideways motion. Eight times nought point six is four point eight metres.' },
            { s: 'Down at landing: $10\\times0.6 = 6\\,\\text{m s}^{-1}$', why: '$v = gt$', n: "By then it's moving down at six, and it's still going across at eight." },
            { s: 'Speed: $\\sqrt{8^2+6^2} = 10\\,\\text{m s}^{-1}$', why: 'the two parts are at right angles', n: "Six, eight, ten. When a triangle like that turns up in round zero, you're on the right road." } ] },
        { k: 'q', q: 'A ball rolls off a table at speed $u$ and lands $1\\,\\text{m}$ from its foot. It now rolls off a table **four times as high** at speed $2u$. Where does it land?'.replace(/\*\*/g, ''),
          qn: 'A ball rolls off a table at speed u, and lands one metre from its foot. Now it rolls off a table four times as high, at twice the speed. Where does it land?',
          o: ['$2\\,\\text{m}$ away', '$4\\,\\text{m}$ away', '$8\\,\\text{m}$ away', '$16\\,\\text{m}$ away'], c: 1, a: '$4\\,\\text{m}$ away',
          w: ['Height goes as $t^2$: four times the height takes twice the time', 'Twice the speed for twice the time: $2\\times2 = 4$', '$8\\,\\text{m}$ takes the time as four times longer'],
          an: 'Four metres. Four times the height takes only twice the time, because of the t squared. Twice the speed for twice the time is four times as far. Eight forgets the square root.' },
      ] },

      { t: 'Up, over and down', sub: 'Level ground in components', s: [
        { k: 'draw', h: 'Same speed, same place',
          n: "Three balls are thrown at the same speed. The steep one goes up at twenty and across at ten. The flat one swaps them: up at ten, across at twenty. And they land in the same place. Ten for four seconds, or twenty for two seconds, is forty metres either way. Steep means time, and flat means speed. The one at forty five degrees splits it evenly, and beats both.",
          items: [L(70, 490, 920, 490, 'dim', 3, 0), ...flight(10, 20, 'rose', 1, 0), ...flight(20, 10, 'blue', 2, 0), ...flight(15.81, 15.81, 'gold', 6, 0),
            T(300, 168, 'up $20$, across $10$: $4\\ \\text{s}$', 'rose', 1, { al: 'l', px: 21 }), T(410, 454, 'up $10$, across $20$: $2\\ \\text{s}$', 'blue', 2, { al: 'c', px: 21 }), T(710, 513, '$40\\ \\text{m}$', 'lime', 4, { al: 'c', px: 22 }), T(660, 300, '$45^\\circ$', 'gold', 6, { px: 24 }), T(860, 513, '$50\\ \\text{m}$', 'gold', 6, { al: 'c', px: 22 })] },
        { k: 'eq', h: 'Level ground, all of it', lines: ['T = \\frac{2u_y}{g} \\qquad H = \\frac{u_y^2}{2g}', 'R = u_x T = \\frac{2u_xu_y}{g}', 'R = \\frac{u^2\\sin2\\theta}{g}', '\\tan\\theta = \\frac{4H}{R}'], box: 1,
          note: 'Time and height care only about $u_y$. Landing must be at launch height.',
          n: "So the time and the height depend only on the upward part. Two balls that reach the same height are in the air for equally long, wherever they land. The range is the product of the two parts. Written with an angle, it's u squared sine two theta over g. And at forty five degrees, the height is a quarter of the range." },
        { k: 'q', q: 'On level ground your best throw goes $40\\,\\text{m}$. You throw again at the same speed, but at $75^\\circ$. How far does it go?',
          qn: 'On level ground, your best throw goes forty metres. You throw again at the same speed, but at seventy five degrees. How far does it go?',
          o: ['$10\\,\\text{m}$', '$35\\,\\text{m}$', '$20\\,\\text{m}$', '$40\\,\\text{m}$'], c: 2, a: '$20\\,\\text{m}$',
          w: ['The best throw is $u^2/g = 40\\,\\text{m}$', '$40\\sin150^\\circ = 40\\times\\tfrac12 = 20\\,\\text{m}$', '$75^\\circ$ and $15^\\circ$ are partners: they add to $90^\\circ$', '$10\\,\\text{m}$ comes from $\\sin15^\\circ \\approx \\tfrac14$, without doubling the angle'],
          an: 'Twenty metres. The best throw tells you u squared over g is forty. Sine of a hundred and fifty degrees is a half. Notice you never needed the speed. Fifteen degrees would give the same twenty, since the two add up to ninety.' },
        { k: 'calc', h: 'Over the fence?', q: 'A ball is kicked from level ground with $u_x = 12$ and $u_y = 25\\,\\text{m s}^{-1}$. A fence $14\\,\\text{m}$ high stands $48\\,\\text{m}$ away. Does the ball clear it?',
          qn: 'A ball is kicked from level ground, twelve metres per second across and twenty five up. A fence fourteen metres high stands forty eight metres away. Does the ball clear it?',
          fig: [L(575, 450, 940, 450, 'dim', 3, 0), P(run(40, k => [590 + 318 * k, 450 - 5.3 * (125 * k - 125 * k * k)]), DIM, 0, { w: 2 }), M(`590+63.6*${lap(5, 1)}`, `450-5.3*(25*${lap(5, 1)}-5*${lap(5, 1)}^2)`, 8, 'gold2', { at: 0 }), L(844.4, 450, 844.4, 375.8, 'green', 6, 0), T(852, 420, '$14$', 'green', 0, { px: 19 }), { t: 'brace', x1: 592, y1: 474, x2: 842, y2: 474, at: 0 }, T(717, 497, '$48\\ \\text{m}$', 'blue', 0, { al: 'c', px: 20 }),
            T(862, 330, '$4\\ \\text{s}$', 'lime', null, { al: 'l', px: 20, step: 0 }), Object.assign({ t: 'circle', x: 844.4, y: 344, r: 9, col: 'lime' }, { step: 1 }), T(826, 360, '$20\\ \\text{m}$', 'lime', null, { al: 'r', px: 20, step: 1 })],
          steps: [
            { s: 'At the fence: $t = 48/12 = 4\\,\\text{s}$', why: 'this time the sideways motion is the known one', n: 'This time we know the sideways distance, so that gives the clock. Forty eight at twelve is four seconds.' },
            { s: '$y = 25\\times4-5\\times4^2 = 20\\,\\text{m}$', why: 'straight line up, less the drop', n: 'Without gravity it would be a hundred metres up. It has dropped eighty. So it is at twenty.' },
            { s: 'Clears by $6\\,\\text{m}$, on the way down', why: 'the top was at $2.5\\,\\text{s}$', n: 'It clears by six metres, on its way down, because the top was at two and a half seconds.' } ] },
      ] },

      { t: 'A falling seat', sub: 'Where gravity disappears', s: [
        { k: 'draw', h: 'A straight line, and a drop',
          n: "Back to the firework. Take one spark. With no gravity it would fly in a straight line: here after one second, here after two, here after three. Now add the fall. It's five metres below the line, then twenty, then forty five. That's its curve. But every spark drops by those same amounts, whichever way it went. So fall along with them. The drop disappears, and everything flies straight.",
          items: [{ t: 'circle', x: 140, y: 420, r: 7, fill: 'gold', col: 'gold', at: 0 }, D(140, 420, 780, 100, 'gold', 2), ...[1, 2, 3].map(i => ({ t: 'circle', x: 140 + 190 * i, y: 420 - 95 * i, r: 7, fill: 'gold', col: 'gold', at: 2 + .25 * i })), ...[1, 2, 3].map(i => T(128 + 190 * i, 398 - 95 * i, `$${i}\\ \\text{s}$`, 'gold', 2 + .25 * i, { al: 'r', px: 20 })),
            ...[1, 2, 3].flatMap(i => [A(140 + 190 * i, 428 - 95 * i, 140 + 190 * i, 420 - 95 * i + 18 * i * i, 'rose', 4 + .25 * (i - 1), { w: 3 }), T(154 + 190 * i, 424 - 95 * i + 9 * i * i + (i === 1 ? 14 : 0), `$${5 * i * i}\\ \\text{m}$`, 'rose', 4 + .25 * (i - 1), { px: 21 })]),
            P(run(40, k => [140 + 570 * k, 420 - 285 * k + 162 * k * k]), 'blue', 5), M(`140+95*${lap(6, 1)}`, `420-47.5*${lap(6, 1)}+4.5*${lap(6, 1)}^2`, 9, 'gold2', { at: 5 }),
            T(440, 470, '$\\vec s = \\vec u\\,t\\; +$', 'ink', 6, { al: 'r', px: 28 }), T(452, 470, '$\\tfrac12\\vec g\\,t^2$', 'rose', 6, { px: 28 }), T(560, 470, 'the same for every spark', 'rose', 6, { px: 20 })] },
        { k: 'q', q: 'An arrow is shot at $50\\,\\text{m s}^{-1}$, straight at a flowerpot. At that instant the pot falls. What happens?',
          qn: 'A flowerpot sits on a sill, forty metres away and thirty metres up. An arrow is shot straight at it, at fifty metres per second. At that instant the pot falls. What happens?',
          o: ['Over it', 'Under it', 'Hit: $0.8\\,\\text{s}$', 'Hit: $1.0\\,\\text{s}$'], c: 3, a: 'It hits at $1.0\\,\\text{s}$',
          fig: [L(570, 440, 930, 440, 'dim', 3, 0), { t: 'circle', x: 600, y: 430, r: 7, fill: 'gold', col: 'gold', at: 0 }, D(600, 430, 880, 220, 'dim', 0), art(880, 204, POT, { at: 0 }), L(858, 222, 930, 222, 'ink', 4, 0), A(600, 430, 664, 382, 'gold', 0), T(672, 392, '$50\\ \\text{m s}^{-1}$', 'gold', 0, { px: 19 }), T(740, 462, '$40\\ \\text{m}$', 'blue', 0, { al: 'c', px: 20 }), { t: 'brace', x1: 884, y1: 228, x2: 884, y2: 436, at: 0 }, T(894, 340, '$30\\ \\text{m}$', 'blue', 0, { px: 20 })],
          w: ['From the falling seat, the pot is still and the arrow flies straight', 'Distance $50\\,\\text{m}$ at $50\\,\\text{m s}^{-1}$: $1.0\\,\\text{s}$', '$0.8\\,\\text{s}$ uses $40\\,\\text{m}$ with the whole speed', 'Over or under would need unequal drops'],
          an: 'It hits after one second. From the falling seat the pot just hangs there, and the arrow flies straight at it: fifty metres at fifty. Nought point eight takes the sideways distance with the full speed, and those don\'t belong together.' },
        { k: 'draw', h: 'Now with a slower arrow',
          n: "Watch it from the ground. In that one second the pot falls five metres, and the arrow sags five metres below its line. Now halve the speed of the arrow. It takes two seconds. Both fall twenty metres, and they still meet, just lower down. So aim straight at it, every time. The only way to miss is to be so slow that the pot lands first.",
          items: [L(90, 490, 860, 490, 'dim', 3, 0), { t: 'circle', x: 150, y: 470, r: 7, fill: 'gold', col: 'gold', at: 0 }, D(150, 470, 590, 140, 'dim', 0), L(568, 158, 680, 158, 'ink', 4, 0),
            ...again([0, 2], o => { const q = `(${lap(3.5, 1.5)}/3.5)`; return [art(590, `140+55*${q}^2`, POT, o), M(`150+440*${q}`, `470-330*${q}+55*${q}^2`, 8, 'gold', o)]; }), { t: 'brace', x1: 628, y1: 166, x2: 628, y2: 197, at: 1, until: 2 }, T(642, 182, '$5\\ \\text{m}$', 'rose', 1, { px: 22, until: 2 }),
            ...again([2, null], o => { const q = `(${lap(4, 1.5)}/2)`; return [art(590, `140+55*${q}^2`, POT, o), M(`150+220*${q}`, `470-165*${q}+55*${q}^2`, 8, 'gold', o)]; }), P(run(40, k => [150 + 440 * k, 470 - 330 * k + 220 * k * k]), DIM, 2, { w: 2 }), { t: 'brace', x1: 628, y1: 166, x2: 628, y2: 360, at: 4 }, T(642, 262, '$20\\ \\text{m}$', 'rose', 4, { px: 22 }),
            T(930, 420, 'aim straight at it', 'lime', 5, { al: 'r', px: 24 })] },
        { k: 'q', q: 'From the edge of a high cliff, two balls are thrown at the same instant at $10\\,\\text{m s}^{-1}$: one straight up, one horizontally. How far apart are they $1\\,\\text{s}$ later?',
          qn: 'From the edge of a high cliff, two balls are thrown at the same instant, both at ten metres per second. One goes straight up, the other goes horizontally. How far apart are they one second later?',
          o: ['$14\\,\\text{m}$', '$10\\,\\text{m}$', '$20\\,\\text{m}$', 'It depends on $g$'], c: 0, a: '$14\\,\\text{m}$',
          w: ['In the falling seat both fly straight: $10\\,\\text{m}$ up and $10\\,\\text{m}$ across', 'They are $\\sqrt{10^2+10^2} = 14\\,\\text{m}$ apart', 'Both drop $5\\,\\text{m}$, so $g$ cannot change the gap', '$20\\,\\text{m}$ adds distances that are at right angles'],
          an: 'Fourteen metres. Both drop by the same five metres, so gravity can\'t change the gap. That leaves ten up and ten across, at right angles, and root two hundred is about fourteen.' },
      ] },

      { t: 'Hats and rivers', sub: 'Who is standing still?', s: [
        { k: 'draw', h: 'The lost hat',
          n: "You're rowing upstream. Under a bridge, your hat falls in. You don't notice for ten minutes. Then you turn, row back just as hard, and catch it one kilometre below the bridge. How fast is the river? Most people start writing v plus w. Don't. Sit on the hat. From there the water is a still lake: you rowed ten minutes away, so it's ten minutes back. The hat floated for twenty minutes and went one kilometre. That's three kilometres per hour.",
          items: [water(70, 150, 820, 120, 0), T(70, 128, 'seen from the bridge', 'dim', 0, { px: 20 }), A(770, 250, 860, 250, 'blue', 0), T(760, 250, 'river', 'blue', 0, { al: 'r', px: 19 }), ...[545, 575].map(x => L(x, 140, x, 280, 'dim', 3, 0)),
            art(`760-50*t`, 205, BOAT, { at: 0, until: 1, dur: .3 }), ...again([1, 8, null], (o, k) => [art(`560+27.5*${q6}`, 225, HAT, o), art(`560+27.5*${q6}+${out}`, 195, BOAT, o), ...(k ? [art(560, 430, HAT, o), art(`560+${out}`, 400, BOAT, o)] : [])]),
            { t: 'brace', x1: 560, y1: 292, x2: 780, y2: 292, at: 3 }, T(670, 314, '$1\\ \\text{km}$', 'blue', 3, { al: 'c', px: 22 }),
            water(70, 358, 820, 100, 7), T(70, 336, 'seen from the hat', 'violet', 7, { px: 20 }), T(390, 498, '$10$ min away, $10$ min back', 'lime', 8, { al: 'c', px: 22 }), T(760, 498, '$\\dfrac{1\\ \\text{km}}{20\\ \\text{min}} = 3\\ \\text{km h}^{-1}$', 'gold', 10, { al: 'c', px: 20 })] },
        { k: 'draw', h: 'Two ways across',
          n: "Now cross a river, a hundred and twenty metres wide. It flows at three, and your boat does five. Point straight across, and all five goes into crossing: twenty four seconds. The current takes you seventy two metres downstream, but it can't change that time. To land exactly opposite, you must aim upstream and cancel the three. By Pythagoras, only four is left for crossing. That takes thirty seconds. A shorter path, and a longer trip.",
          items: [water(70, 130, 820, 350, 0), L(70, 130, 890, 130, 'green', 4, 0), L(70, 480, 890, 480, 'green', 4, 0), A(760, 450, 850, 450, 'blue', 1), T(750, 450, '$3$', 'blue', 1, { al: 'r', px: 22 }),
            ...again([2, 4, null], o => [M(`190+52.5*${min(q7, 4)}`, `480-87.5*${min(q7, 4)}`, 10, 'gold', o)]), D(190, 480, 400, 130, 'gold', 2), A(190, 470, 190, 330, 'gold2', 2), T(176, 390, '$5$', 'gold2', 2, { al: 'r', px: 22 }), T(240, 155, '$24\\ \\text{s}$', 'lime', 2, { al: 'c', px: 26 }), { t: 'brace', x1: 192, y1: 112, x2: 398, y2: 112, at: 3 }, T(415, 112, '$72\\ \\text{m}$', 'blue', 3, { px: 20 }),
            M(620, `480-70*${q7}`, 10, 'rose', { at: 4, dur: .3 }), D(620, 480, 620, 130, 'rose', 4), A(620, 470, 536, 358, 'gold2', 4), T(560, 425, '$5$', 'gold2', 4, { al: 'r', px: 22 }), A(536, 358, 616, 358, 'blue', 4.5), T(576, 340, '$3$', 'blue', 4.5, { al: 'c', px: 22 }), T(636, 410, '$4$', 'rose', 5, { px: 22 }), T(636, 155, '$30\\ \\text{s}$', 'lime', 6, { px: 26 })] },
        { k: 'tip', warn: true, h: 'Shortest is not fastest', wrong: 'To cross in the least time, aim upstream so that you go straight across.', strikeAt: 1,
          p: 'Least time: point straight across, whatever the current. Least distance: aim upstream. Read which one the question asks for.',
          n: "People mix these up all the time. Going straight to the far side is the shortest path, and it is not the fastest. For the least time, point the boat straight across and let the river do what it likes. Double the current, and the least time stays the same." },
        { k: 'q', q: 'Standing still on an airport walkway takes $60\\,\\text{s}$. Walking along it takes $20\\,\\text{s}$. How long does it take to walk the same length on the floor beside it?',
          qn: 'Standing still on an airport walkway takes sixty seconds. Walking along it takes twenty. How long does it take to walk the same length on the floor beside it?',
          o: ['$40\\,\\text{s}$', '$30\\,\\text{s}$', '$15\\,\\text{s}$', '$80\\,\\text{s}$'], c: 1, a: '$30\\,\\text{s}$',
          w: ['Speeds add, and times do not', 'Say it is $60\\,\\text{m}$ long: the belt does $1$, and you with the belt do $3\\,\\text{m s}^{-1}$', 'Your own speed is $2\\,\\text{m s}^{-1}$: $60/2 = 30\\,\\text{s}$', '$40\\,\\text{s}$ subtracts the times'],
          an: 'Thirty seconds. Call it sixty metres. The belt does one metre per second, and you plus the belt do three. So you do two, and sixty metres takes thirty seconds. Forty comes from subtracting times. Only speeds can be subtracted.' },
      ] },

      { t: 'How near do they come?', sub: 'Two ships, one seat', s: [
        { k: 'draw', h: 'Move to the other ship',
          n: "Two ships in fog. Ship A sails north at fifteen kilometres per hour. Ship B is twenty five kilometres to the east, sailing west at twenty. How near will they pass? From the sea it's hard to see, because both of them move. So stand on ship A. Take your fifteen north away from everything, and B comes at you west and south, along one straight line. The nearest point is where a perpendicular from you meets that line.",
          items: [T(260, 116, 'from the sea', 'dim', 0, { al: 'c', px: 20 }), D(90, 400, 440, 400, 'dim', 0), A(90, 380, 90, 320, 'gold', 1), A(425, 400, 360, 400, 'gold', 2), T(106, 335, '$15\\ \\text{km h}^{-1}$', 'gold', 1, { px: 20 }), T(372, 426, '$20\\ \\text{km h}^{-1}$', 'gold', 2, { al: 'c', px: 20 }), T(240, 376, '$25\\ \\text{km}$', 'blue', 2, { al: 'c', px: 20 }), T(74, 400, 'A', 'gold2', 0, R), T(456, 400, 'B', 'violet', 0),
            { t: 'circle', x: 90, y: 400, r: 9, fill: 'gold2', col: 'gold2', at: 0, until: 3 }, { t: 'circle', x: 440, y: 400, r: 9, fill: 'violet', col: 'violet', at: 0, until: 3 }, ...again([3, 6, null], (o, k) => [M(90, `400-210*${q8}`, 9, 'gold2', o), M(`440-280*${q8}`, 400, 9, 'violet', o), ...(k ? [M(`910-280*${q8}`, `160+210*${q8}`, 9, 'violet', o)] : [])]),
            L(500, 110, 500, 500, 'dim', 1.4, 5), T(735, 116, 'from ship A', 'violet', 5, { al: 'c', px: 20 }), { t: 'circle', x: 560, y: 160, r: 9, fill: 'gold2', col: 'gold2', at: 5 }, T(544, 160, 'A', 'gold2', 5, R), D(570, 160, 900, 160, 'dim', 5), T(926, 160, 'B', 'violet', 5), D(910, 160, 574, 412, 'violet', 6), L(560, 160, 686, 328, 'rose', 3.4, 7), P([[674, 312], [688, 301.5], [700, 317.5]], 'rose', 7, { w: 2 }), T(608, 265, '$d$', 'rose', 7, { al: 'r', px: 26 })] },
        { k: 'calc', h: 'The nearest point', q: 'Ship B is $25\\,\\text{km}$ east of ship A. A sails north at $15\\,\\text{km h}^{-1}$, B sails west at $20\\,\\text{km h}^{-1}$. Find the least distance between them, and when it happens.',
          qn: 'B is twenty five kilometres east of A. A sails north at fifteen, and B sails west at twenty. Find the least distance between them, and when it happens.',
          fig: [{ t: 'circle', x: 610, y: 190, r: 8, fill: 'gold2', col: 'gold2', at: 0 }, T(594, 190, 'A', 'gold2', 0, R), { t: 'circle', x: 910, y: 190, r: 8, fill: 'violet', col: 'violet', at: 0 }, T(922, 190, 'B', 'violet', 0), D(620, 190, 900, 190, 'dim', 0), T(760, 168, '$25\\ \\text{km}$', 'blue', 0, { al: 'c', px: 20 }),
            A(910, 190, 680, 362.5, 'violet', null, { step: 0 }), T(945, 292, '$25\\ \\text{km h}^{-1}$', 'violet', null, { al: 'r', px: 19, step: 0 }), Object.assign(L(610, 190, 718, 334, 'rose', 3.4, null), { step: 1 }), Object.assign(P([[707.2, 319.6], [721.6, 308.8], [732.4, 323.2]], 'rose', null, { w: 2 }), { step: 1 }), T(648, 275, '$15\\ \\text{km}$', 'rose', null, { al: 'r', px: 20, step: 1 }), T(945, 330, '$20\\ \\text{km}$ along', 'lime', null, { al: 'r', px: 19, step: 2 })],
          steps: [
            { s: 'Seen from A: $20$ west, $15$ south', why: 'speed $\\sqrt{20^2+15^2} = 25\\,\\text{km h}^{-1}$', n: 'From A, B moves twenty west and fifteen south. Three, four, five again: that is twenty five kilometres per hour.' },
            { s: '$d = 25\\times\\dfrac{15}{25} = 15\\,\\text{km}$', why: 'the sine of the angle at B is $15/25$', n: 'The line of motion dips at an angle whose sine is fifteen over twenty five. So the perpendicular is fifteen kilometres.' },
            { s: 'Along the line: $20\\,\\text{km}$', why: '$25\\times\\tfrac{20}{25}$', n: 'B has come twenty kilometres along the line to get there.' },
            { s: '$t = 20/25 = 0.8\\,\\text{h} = 48\\,\\text{min}$', why: 'relative distance over relative speed', n: 'At twenty five kilometres per hour, that is nought point eight of an hour, forty eight minutes. And if the line had pointed straight at you, it would be time to turn the wheel.' } ] },
      ] },

      { t: 'In the hour', sub: 'Tactics, a right angle, and an exam question', s: [
        { k: 'tip', h: 'Round 0: push it to the extreme',
          p: 'Range must be zero at $0^\\circ$ and $90^\\circ$. Crossing times must blow up as the useful speed goes to zero. Mass never appears. Two bodies in free fall: cross out $g$.',
          n: "In round zero, push a formula to its extremes before you trust it. A range must vanish at nought and at ninety degrees. A crossing time must blow up when the useful speed goes to zero. That usually leaves two options. And when two things are both in free fall, cross out g." },
        { k: 'draw', h: 'When do they turn a right angle?',
          n: "Two balls leave a tower in opposite directions, at four and nine metres per second. Put their velocity arrows tail to tail. At first they point opposite ways. Much later, both point almost straight down. So somewhere between, they must be at right angles. When? Each has the same downward part, g t. And a right angle needs g t squared to equal four times nine. So g t is six, and the time is nought point six seconds.",
          items: [L(380, 118, 420, 118, 'ink', 5, 0), L(400, 118, 400, 180, 'dim', 3, 0), ...again([0, 5], o => [M(`400-240*${q9}`, `110+300*${q9}^2`, 9, 'blue', o), M(`400+540*${q9}`, `110+300*${q9}^2`, 9, 'gold', o)]), ...again([5, null], o => [M(`400-240*${q9b}`, `110+300*${q9b}^2`, 9, 'blue', o), M(`400+540*${q9b}`, `110+300*${q9b}^2`, 9, 'gold', o)]),
            ...again([1, 5], o => [Object.assign({ t: 'arrow', x1: 400, y1: 300, x2: 320, y2: `300+200*${q9}`, col: 'blue', w: 4 }, o), Object.assign({ t: 'arrow', x1: 400, y1: 300, x2: 580, y2: `300+200*${q9}`, col: 'gold', w: 4 }, o)]),
            ...again([5, null], o => [Object.assign({ t: 'arrow', x1: 400, y1: 300, x2: 320, y2: `300+200*${q9b}`, col: 'blue', w: 4 }, o), Object.assign({ t: 'arrow', x1: 400, y1: 300, x2: 580, y2: `300+200*${q9b}`, col: 'gold', w: 4 }, o)]),
            D(300, 300, 600, 300, 'dim', 1), T(360, 280, '$4$', 'blue', 1, { al: 'c', px: 22 }), T(490, 280, '$9$', 'gold', 1, { al: 'c', px: 22 }), D(400, 300, 400, 420, 'rose', 6), D(320, 420, 580, 420, 'dim', 6), T(410, 375, '$gt$', 'rose', 6, { px: 22 }),
            T(660, 400, '$(gt)^2 = 4\\times9$', 'ink', 7, { px: 26 }), T(660, 450, '$gt = 6,\\ t = 0.6\\ \\text{s}$', 'lime', 8, { px: 26 })] },
        { k: 'tip', oly: true, h: 'Two seats in one question',
          p: 'Opposite throws at $v_1$ and $v_2$: perpendicular when $gt = \\sqrt{v_1v_2}$. How far apart then? In the falling seat they separate at $v_1+v_2$, so the gap is $13\\times0.6 = 7.8\\,\\text{m}$.',
          n: "In general, g t is the square root of the two speeds multiplied. That part needs the ground. But suppose they also ask how far apart the balls are. Change seats. Falling with them, you see them separate at a steady thirteen. In nought point six seconds, that's seven point eight metres. Use one seat for each question, and never mix them in one equation." },
        { k: 'xq', ctx: 'In the style of Round 0, no calculator. A drone flies level at $30\\,\\text{m s}^{-1}$, $80\\,\\text{m}$ above flat ground, and lets go of a parcel. Take $g = 10\\,\\text{m s}^{-2}$ and ignore the air.',
          ctxn: 'In the style of Round zero, so no calculator. A drone flies level at thirty metres per second, eighty metres above flat ground, and lets go of a parcel. Take g as ten and ignore the air.',
          fig: [L(660, 500, 940, 500, 'dim', 3, 0), P(run(30, k => [690 + 210 * k, 330 + 165 * k * k]), DIM, 0, { w: 2 }), M(`690+210*(${lap(4, 1)}/4)`, `330+165*(${lap(4, 1)}/4)^2`, 8, 'rose', { at: 0 }), art(`690+210*(${lap(4, 1)}/4)`, 316, [{ d: 'M-20 0 L20 0 M-20 -7 L-8 -7 M8 -7 L20 -7 M-14 0 L-14 -7 M14 0 L14 -7', col: 'gold', w: 3 }], { at: 0 }), T(676, 420, '$80$', 'blue', 0, { al: 'r', px: 19 }), { t: 'brace', x1: 688, y1: 342, x2: 688, y2: 498, at: 0 }],
          parts: [
            { q: 'How far ahead does it land?', qn: 'How far ahead of the release point does it land?', m: 2, a: ['M1 $80 = 5t^2$, so $t = 4\\,\\text{s}$', 'A1 $30\\times4 = 120\\,\\text{m}$'], an: 'Eighty is five t squared, so four seconds. Thirty times four is a hundred and twenty metres.' },
            { q: 'Landing speed?', qn: 'How fast is it moving as it lands?', m: 2, a: ['M1 Down: $10\\times4 = 40\\,\\text{m s}^{-1}$; across: still $30$', 'A1 $\\sqrt{30^2+40^2} = 50\\,\\text{m s}^{-1}$'], an: 'Down at forty, across at thirty, so fifty. It left the drone with the drone\'s own velocity, and it keeps the sideways part.' },
            { q: 'Where is the drone as it lands?', qn: 'The drone keeps flying. Where is it as the parcel lands?', m: 1, a: ['B1 Directly above: same sideways velocity'], w: 'From the drone, the parcel falls straight down.', an: 'Directly above the parcel. They have the same sideways velocity. From the drone, it just falls straight down.' },
            { q: 'Head start of a $10\\,\\text{m s}^{-1}$ truck that meets it?', qn: 'A truck drives the same way at ten metres per second, and catches the parcel. How far ahead of the drone was it at release?', m: 2, a: ['M1 Seen from the truck the parcel comes at $20\\,\\text{m s}^{-1}$', 'A1 $20\\times4 = 80\\,\\text{m}$ ahead'], an: 'Sit in the truck. The parcel comes at twenty, for four seconds. So the truck was eighty metres ahead.' } ] },
        { k: 'sum', p: ['Vertical motion finds the time; sideways velocity never changes', 'Level ground: $T = 2u_y/g$, $R = 2u_xu_y/g$; partners add to $90^\\circ$', 'Any throw: a straight line, then a drop of $\\tfrac12gt^2$', 'From a falling seat everything flies straight: aim at the target', 'Relative velocity: subtract the velocity of your seat', 'Nearest: the perpendicular to the relative path'],
          n: "OK, all together. The vertical motion finds the time. The sideways velocity never changes. The drop is the same for every spark, so fall with them. Then each has gone the same distance from you, and that's your circle. Two sentences, as promised. Next time you're stuck on a motion question, don't calculate yet. Ask where you'd rather be sitting." },
      ] },
    ],
  });
})();
