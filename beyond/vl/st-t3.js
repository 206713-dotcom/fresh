// Stars and the Universe, topic 3: Other worlds. One long lesson for the whole topic (format: beyond/FORMAT.md section 7).
// Colours: star and starlight gold, the planet blue, heat and bad news rose, water and results lime, guesses violet.
(function () {
  const PI = Math.PI, DARK = '#0b1d17', NONE = 'rgba(0,0,0,0)';
  const seg = (x1, y1, x2, y2, col, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, w: 2.6 }, o);
  const dash = (x1, y1, x2, y2, col, o) => seg(x1, y1, x2, y2, col, Object.assign({ w: 2, dash: [7, 6] }, o));
  const arr = (x1, y1, x2, y2, col, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, w: 3.2 }, o);
  const say = (x, y, s, o) => Object.assign({ t: 'text', x, y, s, px: 20 }, o), mid = (x, y, s, o) => say(x, y, s, Object.assign({ al: 'c' }, o));
  const dot = (x, y, r, col, o) => Object.assign({ t: 'circle', x, y, r, fill: col, col }, o);
  const ring = (x, y, r, col, o) => Object.assign({ t: 'circle', x, y, r, col, w: 2.2 }, o);
  const path = (pts, col, o) => Object.assign({ t: 'path', pts, col, w: 3 }, o);
  const mov = (x, y, r, col, o) => Object.assign({ t: 'mover', x, y, r, col }, o);
  const rect = (x, y, w, h, col, o) => Object.assign({ t: 'rect', x, y, w, h, col }, o);
  const art = (x, y, s, paths, o) => Object.assign({ t: 'art', x, y, s, paths }, o);
  const brace = (x1, y1, x2, y2, o) => Object.assign({ t: 'brace', x1, y1, x2, y2 }, o);
  const range = (n, f) => Array.from({ length: n }, (_, i) => f(i));
  const saw = (T, p) => `((t+${p || 0})/${T}-floor((t+${p || 0})/${T}))`;
  const ramp = (e, a, d) => `((abs((${e}-${a})/${d})-abs((${e}-${a})/${d}-1)+1)/2)`;          // 0 to 1 while e goes from a to a + d
  const run = (x1, y1, x2, y2, col, n, T, o) => range(n, i => mov(`${x1}+(${x2 - x1})*${saw(T, i * T / n)}`, `${y1}+(${y2 - y1})*${saw(T, i * T / n)}`, 4.5, col, o));

  // light curves: dips = [[centre px, half width px, depth px], …], slope 5 px
  const curve = (x0, x1, y, dips, s = 5) => [[x0, y], ...dips.flatMap(([c, h, d]) => [[c - h, y], [c - h + s, y + d], [c + h - s, y + d], [c + h, y]]), [x1, y]];
  const curveY = (X, y, dips, s = 5) => `${y}` + dips.map(([c, h, d]) => `+${d}*(${ramp(X, c - h, s)}-${ramp(X, c + h - s, s)})`).join('');
  // a strip of colours from blue to red and on into the infrared, `vis` of it visible
  const strip = (x, y, w, h, vis, o) => range(40, i => { const u = (i + 0.5) / 40, v = Math.min(1, u / vis), hue = 255 * (1 - v); return { t: 'line', x1: x + w * u, y1: y, x2: x + w * u, y2: y + h, col: u < vis ? `hsl(${hue.toFixed(0)},62%,60%)` : `hsl(0,35%,${(44 - 22 * (u - vis) / (1 - vis)).toFixed(0)}%)`, w: w / 40 + 0.8, dur: 0.1, ...o }; });

  // one planet crossing: the graph lies right under the star, so the dot stays under the planet
  const TX = `(230+500*${saw(7)})`, TD = [[480, 98, 72]];
  // the fan of orbits seen from the side
  const ORB = [-62, -46, -31, -17, 17, 31, 46, 62], oc = d => Math.cos(d * PI / 180), os = d => Math.sin(d * PI / 180);
  // a sloping window of the light, h half its height, n cells a side
  const pane = (x, h, n, col, o) => { const P = (u, v) => [x + (u - 0.5) * 0.7 * h, 300 - h + 2 * h * v - (u - 0.5) * 0.4 * h]; return [path([P(0, 0), P(1, 0), P(1, 1), P(0, 1)], col, { close: true, fill: 'rgba(232,189,98,.16)', ...o }), ...range(n - 1, i => [path([P((i + 1) / n, 0), P((i + 1) / n, 1)], col, { w: 1.6, ...o }), path([P(0, (i + 1) / n), P(1, (i + 1) / n)], col, { w: 1.6, ...o })]).flat()]; };
  const TQ = '(1-exp(-t/2.2))', KX = v => 150 + (v + 200);          // the thermometer, and the line of temperatures
  const spiral = a0 => range(60, i => { const a = i / 59 * 1.75 * PI, r = 16 * Math.exp(0.41 * a); return [270 + r * Math.cos(a + a0), 315 + r * Math.sin(a + a0)]; });
  const SHORT = range(12, i => [120 + 60 * i, 60]), LONG = range(19, i => [120 + 60 * (i - 7), 480, i % 8]);

  BVL.add('st-t3', {
    challenge: true,
    title: 'Other worlds',
    intro: 'Follow one planet nobody has ever seen, from a tiny dip in the light of its star to the question whether anybody could be there.',
    chapters: [
      { t: 'A firefly beside a lighthouse', sub: 'Thousands of worlds, hardly one of them seen', s: [
        { k: 'draw', h: 'Worlds nobody has seen',
          n: "Here's a lighthouse, a long way off. Right beside the lamp, there's a firefly. Can you see it? That's a planet next to its star. Before nineteen ninety five, nobody knew of a single planet round another star like the Sun. Today we know more than six thousand planets, and hardly any has ever been seen. So how do you get to know a world you can't see?",
          items: [
            art(300, 330, 1, [{ d: 'M0 -150L-300 -215L-300 -85Z', fill: 'rgba(245,220,162,.22)', col: NONE }, { d: 'M0 -150L270 -205L270 -95Z', fill: 'rgba(245,220,162,.22)', col: NONE }], { at: 0 }),
            art(300, 330, 1, [{ d: 'M-36 170L-22 -118L22 -118L36 170Z', fill: 'rgba(240,244,232,.85)', col: 'ink', w: 2 }, { d: 'M-25 -60L25 -60L28 0L-28 0Z', fill: '#b8553f', col: NONE }, { d: 'M-31 60L31 60L34 120L-34 120Z', fill: '#b8553f', col: NONE }, { d: 'M-24 -178L0 -204L24 -178Z', fill: '#b8553f', col: 'ink', w: 2 }, { d: 'M-20 -178H20V-118H-20Z', fill: '#3a4a40', col: 'ink', w: 2 }, { d: 'M-110 190C-70 160 80 160 120 190Z', fill: '#2f4a3c', col: 'green', w: 2 }], { at: 0 }),
            dot(300, 180, 26, 'gold2', { at: 0 }), ring(300, 180, '40+5*sin(2*t)', 'gold2', { w: 1.6, at: 0 }),
            mov('366+9*sin(1.3*t)+4*sin(3.1*t)', '176+10*cos(1.7*t)', 3, 'lime', { at: 1 }), arr(440, 262, 384, 198, 'lime', { at: 1, w: 2.4 }), say(446, 276, 'firefly', { col: 'lime', at: 1 }),
            say(610, 168, 'planets of stars like the Sun', { px: 17, col: 'dim', at: 4 }),
            say(610, 222, '1994', { col: 'dim', px: 24, at: 4 }), say(740, 222, '0', { col: 'rose', px: 40, at: 4 }),
            say(610, 300, 'today, round all stars', { px: 18, col: 'dim', at: 5 }), say(610, 348, 'over 6,000', { col: 'gold', px: 40, at: 5 }),
            say(610, 420, 'photos: fewer than 1 in 50', { col: 'rose', px: 18, at: 5.5 }) ] },
        { k: 'pts', h: 'One planet, five questions', at: [1, 1.4, 2, 2.5, 3],
          p: ['How big is it, and how long is its year?', 'What is it made of?', 'How warm is it?', 'Could there be an ocean?', 'Could somebody live there?'],
          n: "We'll pick one planet and squeeze everything out of it. How big? How heavy? How warm? And at the end, the big one: could anybody be there?" },
      ] },

      { t: 'A dip in the light', sub: 'How big, and how long is its year', s: [
        { k: 'draw', h: 'Watch the star, not the planet',
          n: "So don't look for the firefly. Watch the lamp. Here's a star, and under it a graph of how much of its light reaches us. Now the planet passes in front. It covers a little of the star, and the light drops. It moves off, and the light comes back. That dip is all we get, and it's plenty.",
          items: [
            dot(480, 200, 82, 'gold2', { at: 2 }), say(590, 130, 'star', { col: 'gold2', at: 2 }),
            arr(210, 510, 210, 360, 'dim', { w: 2, at: 2 }), arr(210, 510, 780, 510, 'dim', { w: 2, at: 2 }), say(196, 376, 'light', { al: 'r', col: 'dim', px: 18, at: 2 }), say(790, 512, 'time', { col: 'dim', px: 18, at: 2 }),
            path(curve(230, 750, 400, TD, 32), 'gold', { at: 2.4, w: 3.4 }),
            { t: 'circle', x: TX, y: 214, r: 16, fill: DARK, col: 'blue', w: 2.6, at: 3, dur: 0.1 }, mov(TX, curveY(TX, 400, TD, 32), 8, 'blue', { at: 3 }), { t: 'line', x1: TX, y1: 236, x2: TX, y2: 388, col: 'rgba(140,200,255,.4)', w: 1.6, dash: [4, 6], at: 3, dur: 0.1 },
            say(250, 176, 'planet', { col: 'blue', at: 3 }),
            mid(480, 440, 'the drop', { col: 'rose', at: 4 }) ] },
        { k: 'draw', h: 'How deep is the drop?',
          n: "How much light goes missing? Take a planet a tenth as wide as its star. Ten of them fit across. But the star shines with its whole disc, not just along one line. It's like this square: one little tile in a hundred. So the planet hides one percent, not ten. That's Jupiter in front of the Sun. An Earth hides less than a hundredth of one percent.",
          items: [
            dot(250, 275, 140, 'gold2', { at: 1 }), ...range(10, i => ({ t: 'circle', x: 124 + 28 * i, y: 275, r: 14, fill: i ? NONE : DARK, col: 'blue', w: 2, at: i ? 2 : 1, dur: 0.5 })),
            mid(250, 116, '10 across', { col: 'blue', at: 2 }),
            { t: 'cells', x: 560, y: 135, cell: 28, rows: range(10, () => range(10, () => '')), cols: range(10, r => range(10, c => r === 4 && c === 3 ? '#0b1d17' : 'rgba(245,220,162,.75)')), marks: [{ r: 4, c: 3, col: 'blue', at: 4.5 }], at: 3.6 },
            say(858, 275, '1 in 100', { col: 'blue', at: 4.5, px: 19, al: 'l' }),
            say(70, 478, '$\\text{drop}=\\left(\\dfrac{\\text{width of the planet}}{\\text{width of the star}}\\right)^2$', { col: 'gold', px: 21, at: 5 }),
            say(560, 458, 'Jupiter, Sun: $0.1^2=1\\%$', { px: 21, at: 6 }), say(560, 500, 'Earth, Sun: $\\left(\\frac{1}{109}\\right)^2=0.008\\%$', { px: 21, at: 7 }) ] },
        { k: 'calc', h: 'Meet our planet', q: 'A faint red star, half as wide as the Sun, gets $0.09\\%$ fainter each time a planet crosses it. The Sun is $109$ Earths wide. How wide is the planet?',
          qn: 'This is our planet. A faint red star, half as wide as the Sun, gets zero point zero nine percent fainter each time it crosses. The Sun is a hundred and nine Earths wide. How many Earths wide is the planet?',
          fig: [dot(750, 240, 120, '#e07a55', {}), dot(720, 262, 3.6, DARK, {}), mid(750, 106, 'the star', { px: 18, col: 'rose' }), arr(640, 372, 712, 272, 'blue', { w: 2.2, step: 0 }), mid(690, 390, '3% of its width', { px: 18, col: 'blue', step: 0 }),
            dot(690, 458, 15, 'green', { step: 2 }), mid(690, 502, 'Earth', { px: 18, col: 'green', step: 2 }), dot(810, 458, 24, 'blue', { step: 2 }), mid(810, 502, 'our planet', { px: 18, col: 'blue', step: 2 })],
          steps: [
            { s: '$\\dfrac{\\text{planet}}{\\text{star}}=\\sqrt{0.0009}=0.03$', why: 'undo the square first', n: 'The drop is the square, so take the root. Zero point zero zero zero nine has the root zero point zero three.' },
            { s: 'star: $0.5\\times109=54.5$ Earths', why: 'half the Sun', n: 'Half a Sun is fifty four and a half Earths wide.' },
            { s: '$0.03\\times54.5=1.6$ Earths', why: 'three percent of the star', n: 'Three percent of that is one point six. A world a bit bigger than ours, found from a dip you could never see by eye.' } ] },
        { k: 'q', q: 'The same planet crosses a star twice as wide. What happens to the drop?', qn: 'Now let the same planet cross a star that is twice as wide. What happens to the drop?',
          o: ['it stays the same', 'half as deep', 'a quarter as deep', 'twice as deep'], c: 2, a: 'A quarter as deep',
          w: ['Twice as wide is $2^2=4$ times the disc', 'The planet hides the same patch of a star four times as large', 'Half as deep forgets the square', 'That is why people like to search round small red stars'],
          an: "A quarter. The star's disc is four times as large, and the planet still hides the same small patch. Half forgets the square. And that's why planet hunters love small stars." },
        { k: 'draw', h: 'Three dips make a planet',
          n: "One dip could be a dark spot on the star. Two dips give you a time between them. If a third comes right on time, something is circling. Here that's every ten days: the planet's year. From the year you get how far out it is. But beware of this one: deep, shallow, deep, shallow. Those are two stars, taking turns to hide each other.",
          items: [
            arr(110, 290, 110, 130, 'dim', { w: 2, at: 0 }), arr(110, 290, 890, 290, 'dim', { w: 2, at: 0 }), say(122, 128, 'light', { px: 18, col: 'dim', at: 0 }), say(890, 314, 'days', { px: 18, col: 'dim', al: 'r', at: 0 }),
            path(curve(110, 360, 170, [[192, 12, 60]]), 'gold', { at: 0, dur: 1 }), path(curve(360, 620, 170, [[442, 12, 60]]), 'gold', { at: 1, dur: 1 }), path(curve(620, 880, 170, [[692, 12, 60]]), 'gold', { at: 2, dur: 1 }),
            mid(192, 312, '3', { px: 18, at: 0.5 }), mid(442, 312, '13', { px: 18, at: 1.4 }), mid(692, 312, '23', { px: 18, at: 2.4 }),
            brace(194, 256, 440, 256, { at: 3 }), mid(317, 234, '10 days', { col: 'lime', at: 3 }), brace(444, 256, 690, 256, { at: 3 }), mid(567, 234, '10 days', { col: 'lime', at: 3 }),
            mov(`(110+770*${saw(8)})`, curveY(`(110+770*${saw(8)})`, 170, [[192, 12, 60], [442, 12, 60], [692, 12, 60]]), 8, 'blue', { at: 3 }),
            arr(110, 510, 110, 360, 'dim', { w: 2, at: 5 }), arr(110, 510, 890, 510, 'dim', { w: 2, at: 5 }),
            path(curve(110, 880, 380, [[200, 15, 95], [360, 15, 34], [520, 15, 95], [680, 15, 34], [840, 15, 95]]), 'rose', { at: 5, dur: 2.4 }),
            mid(200, 494, 'deep', { col: 'rose', px: 18, at: 5.3 }), mid(360, 436, 'shallow', { col: 'rose', px: 18, at: 5.5 }), mid(680, 462, 'two stars!', { col: 'rose', px: 21, at: 6 }) ] },
        { k: 'draw', h: 'Most planets never cross',
          n: "There's a catch. Seen from the side, a planet's path is a line. Most of these lines are tilted, so the planet passes above or below, and we see no dip at all. Only this one runs straight through. For an Earth round a Sun, the chance is about one in two hundred. So the telescope Kepler stared at a hundred and fifty thousand stars for four years, and found more than two thousand six hundred planets. Far more slipped past.",
          items: [
            dot(270, 315, 24, 'gold2', { at: 0 }), dash(296, 315, 800, 315, 'dim', { at: 1 }),
            art(850, 315, 1, [{ d: 'M-46 -14L26 -22L26 22L-46 14Z', fill: 'rgba(240,244,232,.75)', col: 'ink', w: 2 }, { d: 'M26 -10H44V10H26Z', fill: '#5d7a6a', col: 'ink', w: 2 }, { d: 'M-4 20L-26 66M4 20L26 66', col: 'ink', w: 3 }], { at: 1 }), mid(850, 404, 'us', { at: 1 }),
            ...ORB.flatMap((d, i) => [seg(270 - 195 * oc(d), 315 + 195 * os(d), 270 + 195 * oc(d), 315 - 195 * os(d), 'rgba(246,165,138,.45)', { w: 2, at: 2 }), mov(`270+${(195 * oc(d)).toFixed(1)}*cos(0.9*t+${i * 1.3})`, `315-${(195 * os(d)).toFixed(1)}*cos(0.9*t+${i * 1.3})`, 7, 'rose', { at: 2 })]),
            seg(75, 315, 465, 315, 'lime', { w: 3, at: 3 }), mov('270+195*cos(0.9*t)', 315, 9, 'lime', { at: 3 }), say(484, 290, 'this one makes a dip', { col: 'lime', at: 3 }),
            say(920, 140, 'an Earth round a Sun: 1 in 200', { al: 'r', col: 'gold', px: 20, at: 4 }),
            say(520, 478, 'Kepler: 150,000 stars, 4 years,', { px: 20, at: 5 }), say(520, 508, 'over 2,600 planets', { px: 20, col: 'gold', at: 5.6 }) ] },
      ] },

      { t: 'The star wobbles', sub: 'Put a planet on the scales', s: [
        { k: 'draw', h: 'A tug you can see',
          n: "You know the size. To weigh it, watch the star again. A planet doesn't circle a star that sits still. Both swing round one common point, the heavy star in a tiny circle. When the star comes towards us, its light gets a trace bluer. When it goes away, a trace redder. The heavier the planet, the bigger the wobble. That's how the first planet round a star like the Sun was found, in nineteen ninety five, by Michel Mayor and Didier Queloz.",
          items: [
            ring(270, 315, 180, 'rgba(140,200,255,.4)', { dash: [6, 7], at: 2 }), ring(270, 315, 24, 'rgba(245,220,162,.6)', { dash: [4, 5], at: 3 }),
            mov('270+24*cos(0.9*t)', '315-24*sin(0.9*t)', 40, 'gold2', { at: 0 }), mov('270-180*cos(0.9*t)', '315+180*sin(0.9*t)', 13, 'blue', { at: 0 }),
            { t: 'text', x: 270, y: 315, s: '$\\times$', col: '#7a4b12', al: 'c', px: 24, at: 3 }, say(560, 384, '$\\times$ the common point', { px: 18, col: 'dim', at: 3 }),
            arr(500, 430, 620, 430, 'dim', { at: 4 }), say(632, 430, 'to us', { col: 'dim', at: 4 }),
            ...strip(560, 200, 340, 70, 1, { at: 4 }), { t: 'line', x1: '730+44*sin(0.9*t)', y1: 192, x2: '730+44*sin(0.9*t)', y2: 278, col: DARK, w: 7, at: 0, dur: 0.1 }, dash(730, 176, 730, 294, 'ink', { w: 1.6, at: 4 }),
            mid(620, 306, 'coming: bluer', { col: 'blue', px: 19, at: 4 }), mid(840, 306, 'going: redder', { col: 'rose', px: 19, at: 5 }), mid(730, 158, 'a dark line (shift far too large)', { px: 17, col: 'dim', at: 4 }),
            say(920, 486, 'bigger wobble, heavier planet', { al: 'r', col: 'lime', px: 20, at: 6 }) ] },
        { k: 'draw', h: 'Size and weight together',
          n: "Here are two planets, both one point six Earths wide. Put them on the scales. This one weighs as much as four point four Earths. That fits rock and iron, packed like the Earth. The other weighs only one and a half. It's far too light for rock, so it must be wrapped in gas, or hold a great deal of water. Ours is the heavy one. So we have solid ground.",
          items: [
            path([[480, 190], [430, 470], [530, 470]], 'ink', { close: true, fill: 'rgba(240,244,232,.12)', at: 0.6, w: 2.4 }),
            ...[[-1, '#8d6246', 'rose'], [1, 'rgba(140,200,255,.4)', 'blue']].flatMap(([s, f, c]) => { const X = `(480+${s * 230}*cos(0.2*(1-exp(-t/0.8))))`, Y = `(190-${s * 230}*sin(0.2*(1-exp(-t/0.8))))`; return [{ t: 'line', x1: 480, y1: 190, x2: X, y2: Y, col: 'gold', w: 6, at: 1, dur: 0.1 }, { t: 'line', x1: X, y1: Y, x2: X, y2: Y + '+56', col: 'dim', w: 2, at: 1, dur: 0.1 }, { t: 'circle', x: X, y: Y + '+112', r: 56, fill: f, col: c, w: 3, at: 1, dur: 0.1 }]; }),
            dot(480, 190, 8, 'gold2', { at: 1 }), mid(480, 124, 'both 1.6 Earths wide', { at: 0 }),
            mid(250, 438, '4.4 Earths', { col: 'rose', px: 26, at: 2 }), mid(250, 474, 'rock and iron', { at: 3 }),
            mid(710, 378, '1.5 Earths', { col: 'blue', px: 26, at: 4 }), mid(710, 414, 'gas, or a lot of water', { at: 5 }),
            mid(250, 512, 'this is ours', { col: 'lime', at: 6 }) ] },
        { k: 'q', q: 'A planet is twice as wide as the Earth and twice as heavy. How dense is it, compared with the Earth?', qn: 'A planet is twice as wide as the Earth, and twice as heavy. How dense is it, compared with the Earth?',
          o: ['just as dense', 'half as dense', 'a quarter as dense', 'twice as dense'], c: 2, a: 'A quarter as dense',
          w: ['Twice as wide, twice as deep, twice as high: $2^3=8$ times the room', 'Twice the mass in $8$ times the room: $2\\div8=\\dfrac14$', '"Just as dense" treats width as if it were volume', 'So it is no ball of rock'],
          an: "A quarter. Twice as wide means eight times the room inside, and there's only twice the stuff in it. Just as dense mixes up width and volume. This one is no ball of rock." },
      ] },

      { t: 'How warm is it?', sub: 'Distance first, then the air', s: [
        { k: 'draw', h: 'Twice as far, a quarter of the light',
          n: "Now, is it warm enough for water? Start with the starlight. Say this much light goes through one window. Twice as far away it has spread over two windows across and two down: four. So each gets a quarter. Three times as far, nine windows, and a ninth each. Move out a little, and it gets cold quickly.",
          items: [
            dot(110, 300, 34, 'gold2', { at: 1 }), dash(140, 300 - 7, 730, 165, 'gold', { at: 2, w: 1.6 }), dash(140, 307, 730, 435, 'gold', { at: 2, w: 1.6 }),
            ...pane(320, 46, 1, 'gold', { at: 2 }), ...pane(530, 92, 2, 'gold', { at: 3 }), ...pane(740, 138, 3, 'gold', { at: 5 }),
            ...[-0.17, -0.1, -0.03, 0.04, 0.11, 0.18].map((m, i) => mov(`140+620*${saw(3.6, i * 0.9)}`, `300+${(620 * m).toFixed(1)}*${saw(3.6, i * 0.9)}`, 4.5, 'gold2', { at: 1 })),
            mid(320, 384, 'distance 1', { px: 18, col: 'dim', at: 2 }), mid(320, 414, 'all of it', { col: 'gold', at: 2 }),
            mid(530, 438, 'distance 2', { px: 18, col: 'dim', at: 3 }), mid(530, 472, '$\\frac14$ each', { col: 'gold', px: 24, at: 4 }),
            say(806, 284, 'distance 3', { px: 18, col: 'dim', at: 5 }), say(806, 322, '$\\frac19$ each', { col: 'gold', px: 24, at: 5.5 }) ] },
        { k: 'draw', h: 'Warm in, warm out',
          n: "Light comes in, and the planet warms up. But the warmer it gets, the more heat it sends back to space. At some point, as much goes out as comes in, and it stops warming. For the Earth you can work out where: at minus eighteen degrees. A ball of ice! Yet the real average is about plus fifteen. Those thirty three degrees are a present from the air.",
          items: [
            dot(330, 320, 76, '#3f7f95', { at: 0, col: 'blue' }), art(330, 320, 1, [{ d: 'M-50 -30C-30 -60 0 -50 4 -26C0 -6 -24 -8 -30 14C-46 8 -58 -8 -50 -30Z', fill: '#6f9a5e', col: NONE }, { d: 'M14 4C36 -8 58 4 52 26C44 46 22 56 14 36Z', fill: '#6f9a5e', col: NONE }], { at: 0 }),
            ...[-46, 0, 46].flatMap(d => [arr(60, 320 + d, 236 + Math.abs(d) * 0.5, 320 + d, 'gold', { at: 0 }), ...run(60, 320 + d, 228, 320 + d, 'gold2', 2, 1.8, { at: 0 })]), mid(130, 226, 'light in', { col: 'gold', at: 0 }),
            ...[-100, -60, -20, 20, 60, 100].map(d => { const c = oc(d), s = os(d); return arr(330 + 88 * c, 320 + 88 * s, `${(330 + 88 * c).toFixed(1)}+${(74 * c).toFixed(1)}*${TQ}`, `${(320 + 88 * s).toFixed(1)}+${(74 * s).toFixed(1)}*${TQ}`, 'rose', { at: 1, w: 3.4 }); }), mid(470, 470, 'heat out', { col: 'rose', at: 1 }),
            rect(640, 130, 34, 350, 'ink', { at: 0, fill: 'rgba(240,244,232,.08)' }), { t: 'line', x1: 657, y1: 476, x2: 657, y2: `476-190*${TQ}`, col: 'rose', w: 24, at: 0, dur: 0.1 },
            dash(630, 286, 700, 286, 'blue', { at: 3 }), say(710, 286, '−18 °C', { col: 'blue', px: 26, at: 3.5 }), say(710, 320, 'without air', { px: 18, col: 'dim', at: 3.5 }),
            { t: 'line', x1: 657, y1: 287, x2: 657, y2: `286-66*(1-exp(-t))`, col: 'gold', w: 24, at: 5, dur: 0.1 }, dash(630, 220, 700, 220, 'gold', { at: 5 }), say(710, 220, '15 °C', { col: 'gold', px: 26, at: 5 }), say(710, 186, 'really', { px: 18, col: 'dim', at: 5 }),
            brace(850, 220, 850, 286, { at: 6 }), say(866, 253, '33', { col: 'lime', px: 26, at: 6 }) ] },
        { k: 'draw', h: 'How air keeps you warm',
          n: "Here's how. Sunlight falls straight through the air and warms the ground. The ground sends heat back up. But gases such as carbon dioxide and water vapour catch part of it, and send some back down. That's the greenhouse effect. Without it we'd freeze. Too much is a problem too: since seventeen fifty we've added half as much carbon dioxide again, and it's more than one point two degrees warmer.",
          items: [
            rect(60, 480, 840, 44, NONE, { fill: '#3c6a4a', at: 0 }), mid(480, 503, 'ground', { px: 18, at: 1 }),
            dash(60, 190, 900, 190, 'dim', { at: 0, w: 1.6 }), say(70, 170, 'space', { col: 'dim', px: 18, at: 0 }), say(70, 212, 'air', { col: 'dim', px: 18, at: 0 }),
            arr(170, 112, 250, 470, 'gold', { at: 1, w: 3 }), ...run(170, 112, 250, 470, 'gold2', 4, 2.4, { at: 1 }), say(240, 128, 'sunlight: straight in', { col: 'gold', at: 1 }),
            ...range(3, i => mov(470, `476-366*${saw(3, i)}`, 5, 'rose', { at: 2 })), arr(470, 470, 470, 116, 'rose', { at: 2, w: 2.4 }), say(484, 440, 'heat', { col: 'rose', at: 2 }),
            ...[[610, 282], [745, 276], [535, 310], [675, 350], [826, 330], [410, 330], [330, 262]].map(([x, y]) => art(x, y, 1, [{ d: 'M-22 0A8 8 0 1 0 -6 0A8 8 0 1 0 -22 0Z', fill: 'violet', col: NONE }, { d: 'M6 0A8 8 0 1 0 22 0A8 8 0 1 0 6 0Z', fill: 'violet', col: NONE }, { d: 'M-9 0A9 9 0 1 0 9 0A9 9 0 1 0 -9 0Z', fill: '#4a5a52', col: 'violet', w: 2 }], { at: 3 })),
            ...[[560, 660, 282], [690, 800, 276]].flatMap(([a, b, y], j) => [path([[a, 474], [(a + b) / 2, y], [b, 474]], 'rgba(246,165,138,.55)', { dash: [6, 7], w: 2, at: 3 }), ...range(2, i => mov(`${a}+${b - a}*${saw(3.4, i * 1.7 + j)}`, `${y}+${474 - y}*abs(2*${saw(3.4, i * 1.7 + j)}-1)`, 5, 'rose', { at: 3 }))]),
            say(910, 222, 'caught, sent back down', { al: 'r', col: 'violet', at: 3.5 }), say(560, 128, 'since 1750: $\\text{CO}_2$ up by half', { col: 'lime', at: 6 }), say(560, 158, 'over 1.2 °C warmer', { col: 'lime', at: 6.6 }) ] },
        { k: 'draw', h: 'What air is worth',
          n: "Now our neighbours. Mercury is the closest to the Sun, and has practically no air. It bakes by day and freezes by night. Venus has bright clouds that throw back three quarters of the sunlight. Without its air, it'd be at about minus forty five. But that thick carbon dioxide lifts it to four hundred and sixty five, hot enough to melt lead. Mars has a hundredth of our air, and it's worth almost nothing.",
          items: [
            arr(140, 478, 880, 478, 'dim', { at: 0, w: 2 }), ...[-200, -100, 0, 100, 200, 300, 400, 500].flatMap(v => [seg(KX(v), 472, KX(v), 484, 'dim', { w: 1.6, at: 0 }), mid(KX(v), 504, String(v).replace('-', '−'), { px: 17, col: 'dim', at: 0 })]), say(880, 454, '°C', { col: 'dim', at: 0 }), dash(KX(0), 130, KX(0), 390, 'rgba(140,200,255,.5)', { at: 0, w: 1.6 }), dash(KX(0), 434, KX(0), 470, 'rgba(140,200,255,.5)', { at: 0, w: 1.6 }), mid(KX(0), 116, 'water freezes', { px: 17, col: 'blue', at: 0 }),
            say(30, 165, 'Mercury', { at: 1 }), seg(KX(-170), 165, KX(430), 165, 'rgba(240,244,232,.35)', { w: 8, at: 2 }), mov(`${KX(130)}+300*cos(0.9*t)`, 165, 11, 'rose', { at: 2 }), mid(KX(-170), 194, 'night', { px: 17, col: 'dim', at: 2 }), mid(KX(430), 194, 'day', { px: 17, col: 'dim', at: 2 }),
            say(30, 250, 'Venus', { at: 3 }), ring(KX(-45), 250, 11, 'blue', { at: 4 }), mid(KX(-45), 280, '−45', { px: 18, col: 'blue', at: 4 }), dash(KX(-32), 250, KX(450), 250, 'rose', { at: 5 }), mov(`${KX(-45)}+510*${ramp('t', 0, 2.5)}`, 250, 11, 'rose', { at: 5 }), say(KX(465) + 20, 250, '465', { col: 'rose', px: 24, at: 5.6 }),
            say(30, 330, 'Earth', { at: 3 }), ring(KX(-18), 330, 11, 'blue', { at: 4 }), mid(KX(-18) - 8, 360, '−18', { px: 18, col: 'blue', at: 4 }), mov(`${KX(-18)}+33*${ramp('t', 0, 2)}`, 330, 11, 'lime', { at: 5 }), say(KX(15) + 20, 330, '15', { col: 'lime', px: 22, at: 5 }),
            say(30, 410, 'Mars', { at: 6 }), ring(KX(-63), 410, 11, 'blue', { at: 6 }), dot(KX(-63), 410, 6, 'rose', { at: 6 }), say(KX(-63) + 24, 412, 'about −63 either way', { px: 18, col: 'dim', at: 6 }),
            say(620, 330, 'ring: without the air', { px: 18, col: 'blue', at: 4 }), say(620, 360, 'dot: as it is', { px: 18, col: 'rose', at: 5 }) ] },
        { k: 'tip', warn: true, h: 'Closest is not hottest', wrong: 'The planet closest to its star is the hottest.', strikeAt: 1, p: 'Venus is almost twice as far from the Sun as Mercury, and hotter, day and night. Distance sets how much light arrives. The air decides how much warmth stays.',
          n: "So here's the trap: the closest planet must be the hottest. It isn't. Venus is almost twice as far out as Mercury, and beats it day and night. Distance sets what comes in. The air decides what stays." },
        { k: 'q', q: 'At night Mercury drops to $-170$ °C. Venus stays as hot as by day. Why?', qn: 'At night, Mercury drops to minus one hundred and seventy. Venus stays as hot as by day. Why?',
          o: ['Venus is closer to the Sun', 'Venus has no night', 'its thick air holds the heat and spreads it', 'Venus is made of hotter rock'], c: 2, a: 'Its thick air holds the heat and spreads it',
          w: ['The air works like a blanket, and carries warmth round to the night side', 'Venus is the further one, and its nights are very long', 'Bare rock lets its heat go as soon as the Sun sets, as on Mercury'],
          an: "Its thick air holds the heat, and carries it round to the night side. Venus does have nights, and very long ones. But bare rock, like Mercury's, loses its warmth as soon as the Sun is down." },
      ] },

      { t: 'The green belt', sub: 'Where water could be liquid', s: [
        { k: 'draw', h: 'Sit closer to a small fire',
          n: "Round every star there's a belt where water could be liquid. For the Sun, it runs from just inside our path to somewhere near Mars. Venus is too far in. Now our red star, at the same scale. It's a small fire, so you have to sit close. Let me make that four times larger. There's our planet, in the belt, racing round in forty six days.",
          items: [
            dot(240, 320, 12, 'gold2', { at: 0 }), ring(240, 320, 126, 'rgba(159,224,182,.38)', { w: 62, at: 0 }), ring(240, 320, 72, 'dim', { w: 1.4, at: 2 }), mov('240+72*cos(0.8*t)', '320-72*sin(0.8*t)', 6, 'rose', { at: 2 }), ring(240, 320, 100, 'dim', { w: 1.4, at: 1 }), mov('240+100*cos(0.5*t)', '320-100*sin(0.5*t)', 7, 'blue', { at: 1 }), ring(240, 320, 152, 'dim', { w: 1.4, at: 1 }), mov('240+152*cos(0.27*t+2)', '320-152*sin(0.27*t+2)', 6, 'violet', { at: 1 }),
            mid(240, 130, 'the Sun', { col: 'gold2', at: 0 }), say(40, 496, 'Venus', { col: 'rose', px: 18, at: 2 }), say(130, 496, 'Earth', { col: 'blue', px: 18, at: 1 }), say(214, 496, 'Mars', { col: 'violet', px: 18, at: 1 }),
            dot(500, 320, 4, '#e07a55', { at: 3 }), ring(500, 320, 25, 'rgba(159,224,182,.45)', { w: 12, at: 3 }), mid(500, 376, 'red star,', { col: 'rose', px: 18, at: 3 }), mid(500, 400, 'same scale', { col: 'rose', px: 18, at: 3 }),
            dash(510, 288, 690, 184, 'dim', { at: 5, w: 1.4 }), dash(510, 352, 690, 452, 'dim', { at: 5, w: 1.4 }),
            dot(760, 320, 15, '#e07a55', { at: 5 }), ring(760, 320, 101, 'rgba(159,224,182,.38)', { w: 50, at: 5 }), ring(760, 320, 80, 'dim', { w: 1.4, at: 5 }), mov('760+80*cos(3.95*t)', '320-80*sin(3.95*t)', 9, 'blue', { at: 6, trail: 0.35 }),
            mid(760, 160, '4 times larger', { col: 'dim', px: 18, at: 5 }), mid(760, 486, 'our planet: 46 days', { col: 'blue', at: 6 }) ] },
        { k: 'calc', h: 'Is it really in the belt?', q: 'The red star gives only $0.04$ of the Sun\'s light. Our planet is at $0.2$ of the Earth\'s distance. How much light does it get, compared with the Earth?',
          qn: "Let's check it. The red star gives only zero point zero four of the Sun's light. Our planet sits at zero point two of the Earth's distance. How much light does it get, compared with us?",
          fig: [dot(620, 250, 22, '#e07a55', {}), dash(650, 250, 770, 250, 'dim', {}), dot(790, 250, 13, 'blue', {}), mid(710, 222, '0.2', { px: 20 }), mid(620, 300, '0.04 Suns', { px: 18, col: 'rose' }), ...run(646, 250, 770, 250, 'gold2', 3, 1.6, {}),
            { t: 'chart', x: 620, y: 360, w: 260, h: 90, vals: [1, 1], labels: ['Earth', 'our planet'], cols: ['green', 'blue'], max: 1, dp: 1, step: 2 }],
          steps: [
            { s: '$\\dfrac{1}{0.2}=5$ times closer', why: 'how many times closer than we are', n: "Zero point two of the distance means five times closer." },
            { s: '$5^2=25$ times as strong', why: 'the square works inwards too', n: 'Coming closer, the square works the other way: twenty five times as strong.' },
            { s: '$0.04\\times25=1$: the same as the Earth', why: 'faint star, close planet', n: 'Zero point zero four times twenty five is exactly one. It gets as much light as you do. A faint fire, but a front seat.' } ] },
        { k: 'q', q: 'So our planet is rock, and it lies in the green belt. What do we know now?', qn: 'So our planet is rock, and it lies in the green belt. What do we know now?',
          o: ['it has an ocean', 'it has life', 'water could be liquid, if it has water and air', 'it is as warm as the Earth'], c: 2, a: 'Water could be liquid, if it has water and air',
          w: ['The belt says what is possible, not what is there', 'Our Moon lies in the Sun\'s green belt too, and is bone dry', 'How warm it is depends on the air, and we have not seen that yet'],
          an: "Only that water could be liquid, if there is any, and if there's air. Look at our Moon: it's in the Sun's green belt as well, and it's bone dry." },
        { k: 'tip', more: true, h: 'Oceans outside the belt', p: 'Europa, a moon of Jupiter, is far too cold on top. But Jupiter\'s pull kneads it, and that keeps it warm inside. Under the ice there may be more water than in all the seas on Earth.',
          n: "And the belt isn't everything. Europa, a moon of Jupiter, is far outside it. But the planet's pull kneads it, like dough, and keeps it warm inside. Under its ice there may be more water than in all our seas." },
        { k: 'draw', h: 'Tasting the air from here',
          n: "Can you find out about the air without going there? Yes, with the same dip. While the planet crosses, a little starlight slips through the rim of air. Every gas swallows its own colours, so they're missing when the light gets here. Oxygen and methane together would make everybody sit up. They destroy each other, so something must keep making them. On Earth, that's mostly living things.",
          items: [
            dot(60, 320, 190, '#e07a55', { at: 1 }), ring(330, 320, 104, 'rgba(140,200,255,.45)', { w: 22, at: 2 }), dot(330, 320, 92, '#4a3a30', { at: 1, col: 'blue' }), mid(330, 320, 'planet', { at: 1 }), mid(330, 458, 'air', { col: 'blue', at: 2 }),
            arr(230, 215, 540, 215, 'gold', { at: 2, w: 2.6 }), ...run(230, 215, 530, 215, 'gold2', 4, 2.4, { at: 2 }), arr(460, 470, 540, 470, 'dim', { at: 2 }), say(552, 470, 'to us', { col: 'dim', at: 2 }),
            ...strip(570, 180, 340, 70, 0.62, { at: 3 }), ...[760, 766, 855, 866, 877].map((x, i) => seg(x, 180, x, 250, DARK, { w: 6, at: i < 2 ? 3.6 : 3.8, dur: 0.3 })),
            mid(738, 278, 'oxygen', { col: 'lime', at: 4 }), mid(866, 278, 'methane', { col: 'lime', at: 4 }), mid(660, 158, 'colours you see', { px: 17, col: 'dim', at: 3 }), mid(846, 158, 'infrared', { px: 17, col: 'dim', at: 3 }),
            say(570, 340, 'they destroy each other:', { px: 20, at: 5 }), say(570, 372, 'something makes more', { px: 20, col: 'gold', at: 5.5 }), say(570, 418, 'found nowhere else so far', { px: 18, col: 'dim', at: 6 }) ] },
      ] },

      { t: 'Is anybody there?', sub: 'An honest way to ask', s: [
        { k: 'draw', h: 'Cut the big question up',
          n: "How many others could we hear right now? Nobody knows. So in nineteen sixty one, Frank Drake cut the question into small ones, and multiplied. How many stars are born each year? That's measured. How many have a good planet? We're getting there. But does life begin? Does it get clever? Does it send signals, and for how long? There we've got one single example: ourselves.",
          items: [
            { t: 'boxes', px: 19, list: [{ x: 170, y: 180, w: 230, h: 84, s: 'stars born each year', col: 'lime', at: 3 }, { x: 480, y: 180, w: 230, h: 84, s: 'share with a good planet', col: 'gold', at: 5 }, { x: 790, y: 180, w: 230, h: 84, s: 'share where life begins', col: 'rose', at: 7 }, { x: 790, y: 360, w: 230, h: 84, s: 'share that gets clever', col: 'rose', at: 8 }, { x: 480, y: 360, w: 230, h: 84, s: 'share that sends signals', col: 'rose', at: 9 }, { x: 170, y: 360, w: 230, h: 84, s: 'years they keep sending', col: 'rose', at: 9.6 }],
              links: [[0, 1, 5], [1, 2, 7], [2, 3, 8], [3, 4, 9], [4, 5, 9.6]].map(([a, b, at]) => ({ a, b, at })), at: 2 },
            ...[[325, 152, 5], [635, 152, 7], [770, 270, 8], [635, 332, 9], [325, 332, 9.6]].map(([x, y, at]) => mid(x, y, '$\\times$', { px: 26, col: 'dim', at })),
            say(70, 466, 'measured', { col: 'lime', at: 4 }), say(260, 466, 'becoming known', { col: 'gold', at: 6 }), say(560, 466, 'one example only: us', { col: 'rose', at: 10 }) ] },
        { k: 'calc', h: 'Try some numbers', q: '$2$ stars a year, $0.5$ with a good planet, life on $0.1$ of those, clever in $0.1$, sending in $0.5$. They send for $10\\,000$ years. How many can we hear now? And if they send for only $200$ years?',
          qn: 'Say two stars are born a year. Half have a good planet. Life begins on a tenth of those, gets clever on a tenth, and half of these send signals, for ten thousand years. How many can we hear now? And if they last only two hundred years?',
          fig: [{ t: 'chart', x: 610, y: 150, w: 290, h: 280, vals: [50, 1], labels: ['10,000 years', '200 years'], cols: ['gold', 'rose'], max: 50, dp: 0, px: 17, step: 1 }, mid(755, 490, 'how many at the same time', { px: 18, col: 'dim', step: 1 })],
          steps: [
            { s: '$2\\times0.5\\times0.1\\times0.1\\times0.5=0.005$ a year', why: 'one new one every $200$ years', n: 'Multiply all but the last. Zero point zero zero five a year: one new voice every two hundred years.' },
            { s: '$0.005\\times10\\,000=50$', why: 'each stays for $10\\,000$ years', n: 'If each one keeps going for ten thousand years, there are fifty at the same time.' },
            { s: '$0.005\\times200=1$', why: 'each falls silent as the next begins', n: "If each lasts two hundred years, there's one. That could be us. Remember, three of these numbers are pure guesses." } ] },
        { k: 'draw', h: 'They have to overlap',
          n: "Here's why lasting matters so much. Each bar is somebody sending. Above, they keep it up for two hundred years. Let now move along: you meet one at a time. Below, just as many begin, but each lasts eight times as long. Now you meet eight at once. So it's not enough that somebody was there. They have to be there at the same time as you.",
          items: [
            ...SHORT.map(([x, w], i) => seg(x + 10, i % 2 ? 190 : 165, x + w - 10, i % 2 ? 190 : 165, 'rose', { w: 14, at: 2, dur: 0.6 })), say(120, 130, 'each sends for 200 years', { col: 'rose', at: 2 }),
            ...LONG.map(([x, w, r]) => { const a = Math.max(126, x + 10), b = Math.min(834, x + w - 10); return b > a + 4 ? seg(a, 280 + r * 22, b, 280 + r * 22, 'gold', { w: 13, at: 4, dur: 0.8 }) : null; }).filter(Boolean), say(120, 246, 'each sends for 1,600 years', { col: 'gold', at: 4 }),
            arr(110, 480, 870, 480, 'dim', { w: 2, at: 1 }), say(870, 504, 'time', { al: 'r', px: 18, col: 'dim', at: 1 }), brace(120, 498, 180, 498, { at: 1 }), say(192, 506, '200 years', { px: 17, col: 'dim', at: 1 }),
            { t: 'line', x1: `125+710*${saw(9)}`, y1: 146, x2: `125+710*${saw(9)}`, y2: 476, col: 'ink', w: 4, at: 3, dur: 0.1 }, say(864, 168, '1', { col: 'rose', px: 30, at: 3.5 }), say(864, 200, 'at once', { col: 'rose', px: 17, at: 3.5 }), say(864, 340, '8', { col: 'gold', px: 30, at: 5 }), say(864, 372, 'at once', { col: 'gold', px: 17, at: 5 }) ] },
        { k: 'draw', h: 'So where is everybody?',
          n: "In nineteen fifty, Enrico Fermi asked a nasty question. Even with slow ships, you could spread across the whole galaxy in some tens of millions of years. But it's more than ten billion years old. On this line, the trip is a hair at the very end. There was time enough, many times over. So where are they? Maybe life is rare. Maybe nobody lasts. Maybe it's simply too far, or we haven't noticed. Beware of anyone who's sure.",
          items: [
            dot(270, 315, 172, 'rgba(245,220,162,.12)', { at: 0 }), path(spiral(PI / 2), 'rgba(245,220,162,.4)', { w: 14, at: 0 }), path(spiral(3 * PI / 2), 'rgba(245,220,162,.4)', { w: 14, at: 0 }), path(spiral(0), 'gold2', { w: 9, at: 0 }), path(spiral(PI), 'gold2', { w: 9, at: 0 }), dot(270, 315, 24, 'gold2', { at: 0 }),
            dot(312, 268, 6, 'lime', { at: 1 }), ...[0, 2.3, 4.6].map(p => ring(312, 268, `190*${saw(7, p)}`, 'lime', { at: 1, w: 2.6 })), mid(310, 516, 'some tens of millions of years', { col: 'lime', at: 1 }),
            say(540, 140, 'over 10 billion years old', { col: 'gold', px: 19, at: 2 }), seg(540, 172, 900, 172, 'gold', { w: 16, at: 2 }), seg(899, 156, 899, 188, 'lime', { w: 3, at: 3 }), say(900, 210, 'the trip', { al: 'r', col: 'lime', px: 18, at: 3 }),
            say(540, 290, 'Life is rare.', { at: 6 }), say(540, 330, 'Nobody lasts.', { at: 7 }), say(540, 370, 'It is too far.', { at: 8 }), say(540, 410, 'We have not noticed.', { at: 8.5 }), say(540, 464, 'Nobody knows which.', { col: 'rose', at: 9 }) ] },
        { k: 'q', q: '"There are billions of planets, so there must be life out there." What is wrong with this argument?', qn: "There are billions of planets, so there must be life out there. What's wrong with this argument?",
          o: ['there are not that many planets', 'we do not know how likely life is to begin', 'the planets are too far away', 'nothing, it is a proof'], c: 1, a: 'We do not know how likely life is to begin',
          w: ['If the chance is one in many billions, even billions of planets are not enough', 'Our own existence does not help: wherever life began, even once, somebody would ask this', 'On average every star has at least one planet, so planets are not the problem'],
          an: "We don't know how likely it is that life begins. If the chance is tiny enough, even billions of planets won't do. And our being here is no proof: even if it happened only once, that's where somebody would be asking." },
      ] },

      { t: 'Your turn', sub: 'From one dip to an honest answer', s: [
        { k: 'xq', ctx: 'A star $0.3$ times as wide as the Sun gives $0.01$ of its light. It gets $0.25\\%$ fainter on days $4$, $24$ and $44$. (The Sun is $109$ Earths wide.)', ctxn: "A star zero point three times as wide as the Sun gives one hundredth of its light. It gets zero point two five percent fainter on day four, day twenty four and day forty four. The Sun is a hundred and nine Earths wide.",
          fig: [arr(610, 420, 610, 180, 'dim', { w: 2 }), arr(610, 420, 925, 420, 'dim', { w: 2 }), path(curve(610, 915, 230, [[634, 9, 110], [754, 9, 110], [874, 9, 110]], 4), 'gold', {}), ...[[634, '4'], [754, '24'], [874, '44']].map(([x, s]) => mid(x, 442, s, { px: 18 })), mid(765, 468, 'day', { px: 18, col: 'dim' }), mid(695, 342, '0.25%', { px: 19, col: 'rose' }), say(622, 180, 'light', { px: 18, col: 'dim' }), mov(`(610+305*${saw(8)})`, curveY(`(610+305*${saw(8)})`, 230, [[634, 9, 110], [754, 9, 110], [874, 9, 110]], 4), 7, 'blue', {})],
          parts: [
            { q: 'How long is the planet\'s year?', qn: "How long is the planet's year?", m: 1, a: ['B1 $24-4=20$ days'], an: 'Twenty days, from one dip to the next.' },
            { q: 'How many Earths wide is the planet?', qn: 'How many Earths wide is the planet?', m: 3, a: ['M1 $\\sqrt{0.0025}=0.05$', 'M1 star: $0.3\\times109=32.7$ Earths', 'A1 $0.05\\times32.7=1.6$ Earths'], w: '$0.0025\\times32.7$ forgets the root.', an: 'The root of zero point zero zero two five is zero point zero five. The star is about thirty three Earths wide. So the planet is one point six Earths wide.' },
            { q: 'At $0.1$ of our distance: how much light?', qn: "It circles at a tenth of our distance. How much light does it get, compared with us?", m: 2, a: ['M1 $10^2=100$ times as strong', 'A1 $0.01\\times100=1$: as much as we do'], an: 'Ten times closer is a hundred times as strong. A hundredth times a hundred is one: as much as we get.' },
            { q: 'Headline: "Ocean found!" Your reply?', qn: 'A headline says: ocean found! What do you reply?', m: 2, a: ['B1 In the belt water could be liquid, if there is any', 'B1 We know nothing yet about its air (or its mass)'], an: "Water could be liquid there, if it has any. But nobody has checked its air, or even weighed it. Nice planet, bad headline." } ] },
        { k: 'sum', h: 'Other worlds', at: [0, 1, 2, 3, 4], p: ['Dip: $\\left(\\dfrac{\\text{planet}}{\\text{star}}\\right)^2$ gives the size, the time between dips the year', 'Wobble gives the mass: size and mass tell rock from gas', 'Twice as far, a quarter of the light: then the air decides', 'In the green belt, water could be liquid. No more than that', 'Is anybody there? Three unknown numbers, one example'],
          n: "The dip gives the size and the year. The wobble gives the mass, and then you know if it's rock. Light falls with the square of the distance, and the air does the rest. In the green belt, water could be liquid, and that's all it says. And whether anybody's there, nobody knows. Yet. Next: the whole galaxy has something in it that no one can see." },
      ] },
    ],
  });
})();
