// Climate Science, topic 1: The balance of a planet. One long lesson for the whole topic (format: beyond/FORMAT.md section 7).
// Colours: sunlight gold, heat rose, greenhouse gas violet, sea and ice blue, where things settle lime.
(function () {
  const PI = Math.PI, NONE = 'rgba(0,0,0,0)', DARK = '#0b1d17';
  const box = (x, y, w, h, xr, yr) => { const kx = w / (xr[1] - xr[0]), ky = h / (yr[1] - yr[0]); return { kx, ky, X: v => x + (v - xr[0]) * kx, Y: v => y + h - (v - yr[0]) * ky, ax: o => Object.assign({ t: 'graph', x, y, w, h, xr, yr }, o) }; };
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
  const saw = (T, p) => `((t+${p || 0})/${T}-floor((t+${p || 0})/${T}))`;
  const up = (a, d) => `((abs((t-${a})/${d})-abs((t-${a})/${d}-1)+1)/2)`;                     // 0 to 1 between a and a + d seconds
  const rnd = i => { const v = Math.sin(i * 127.1 + 3.7) * 43758.5453; return v - Math.floor(v); };
  const range = (n, f) => Array.from({ length: n }, (_, i) => f(i));
  // the Earth, radius 100 at scale 1: sea, Africa and Europe, a piece of South America, the ice
  const earth = (x, y, r, o) => art(x, y, r / 100, [
    { d: 'M-100 0A100 100 0 1 1 100 0A100 100 0 1 1 -100 0Z', fill: 'rgba(86,150,205,.55)', col: 'blue', w: 2.6 },
    { d: 'M-8 -34C10 -44 44 -40 54 -24C60 -12 70 -8 66 2C56 10 50 24 46 40C40 58 26 66 20 52C14 36 16 20 6 10C-12 10 -24 -2 -22 -14C-20 -26 -14 -30 -8 -34Z', fill: 'rgba(159,224,182,.6)', col: 'green', w: 1.6 },
    { d: 'M-4 -42C-10 -56 6 -72 22 -76C38 -76 52 -64 50 -54C40 -50 30 -46 18 -48C10 -44 4 -40 -4 -42Z', fill: 'rgba(159,224,182,.6)', col: 'green', w: 1.6 },
    { d: 'M-84 -4C-70 -10 -54 2 -50 14C-54 28 -62 44 -70 54C-78 44 -86 20 -84 -4Z', fill: 'rgba(159,224,182,.6)', col: 'green', w: 1.6 },
    { d: 'M-48 88C-30 80 30 80 48 88C30 102 -30 102 -48 88Z', fill: 'rgba(240,244,232,.9)', col: 'ink', w: 1 } ], o);
  const sun = (x, y, r, o) => [dot(x, y, r, 'gold', o), ...range(10, i => seg(x + (r + 7) * Math.cos(i * PI / 5), y + (r + 7) * Math.sin(i * PI / 5), x + (r + 19) * Math.cos(i * PI / 5), y + (r + 19) * Math.sin(i * PI / 5), 'gold', Object.assign({ w: 3 }, o)))];
  // packets of light or heat running along a line, n at once
  const run = (x1, y1, x2, y2, col, n, T, o) => range(n, i => mov(`${x1}+${x2 - x1}*${saw(T, i * T / n)}`, `${y1}+${y2 - y1}*${saw(T, i * T / n)}`, 4.5, col, o));

  // the thermometer of the opening: 5.5 px for a degree
  const TY = T => 305 - 5.5 * T;
  // in and out against temperature
  const ib = box(110, 130, 480, 320, [200, 310], [0, 460]), SB = 5.67e-8, out = T => SB * T ** 4;
  const settle = (T0, d) => { const T = `(254.6+${d}*exp(-0.45*t))`; return [`${ib.X(200).toFixed(1)}+${ib.kx.toFixed(4)}*(${T}-200)`, `${ib.Y(0)}-${(ib.ky * SB).toExponential(5).replace(/e-0?(\d+)/, '*10^(-$1)')}*${T}^4`]; };
  // the height heat escapes from: 27.5 px for a kilometre, 6.5 degrees cooler for each
  const hb = box(110, 130, 360, 330, [205, 305], [0, 12]), gas = range(95, i => { const h = -3.1 * Math.log(1 - 0.97 * rnd(i + 11)); return [560 + 330 * rnd(i + 300), hb.Y(Math.min(h, 11.6))]; });
  const fb = box(110, 130, 620, 320, [200, 1200], [0, 9]), lag = box(110, 130, 700, 300, [0, 40], [0, 1.1]);
  // one sun, two Earths: blue T = 268 + 63.2 root(s - 0.9), white T = 252 s^(1/4)
  const tb = box(120, 130, 700, 320, [0.82, 1.36], [235, 320]), blueT = s => 268 + 63.2 * Math.sqrt(s - 0.9), whiteT = s => 252 * s ** 0.25;
  const curve = (f, a, b) => range(61, i => { const s = a + (b - a) * (i / 60) ** 2; return [tb.X(s), tb.Y(f(s))]; });
  const SX = e => `${tb.X(0).toFixed(2)}+${tb.kx.toFixed(3)}*${e}`, BY = e => `${tb.Y(268).toFixed(2)}-${(63.2 * tb.ky).toFixed(3)}*sqrt(abs(${e}-0.9))`, WY = e => `${tb.Y(0).toFixed(2)}-${(252 * tb.ky).toFixed(3)}*(${e})^0.25`;
  // Greenland: half width 330 px, 3 km high at 70 px for a kilometre; 0.5 km comes off
  const dome = range(83, i => { const u = (i - 41) / 41.6, h = 210 * Math.sqrt(Math.max(0, 1 - Math.abs(u) ** 2.4)); return [350 + u * 290, h]; });
  // carbon dioxide in old air, simplified: thousands of years before today, parts per million
  const CO = [[800, 190], [787, 248], [750, 192], [697, 240], [665, 180], [612, 252], [575, 248], [535, 205], [490, 246], [435, 196], [405, 280], [345, 192], [333, 299], [255, 200], [242, 274], [200, 250], [140, 190], [128, 285], [65, 205], [20, 186], [10, 264], [0.3, 280]], cb = box(110, 130, 720, 320, [800, 0], [150, 450]);
  const wavy = (x1, x2, y, a, n) => range(81, i => [x1 + (x2 - x1) * i / 80, y + a * Math.sin(i / 80 * n * 2 * PI)]);

  BVL.add('cl-t1', {
    challenge: true,
    title: 'The balance of a planet',
    intro: 'Seen from space the Earth is at minus eighteen degrees; at the ground it is plus fifteen. Work out the first number yourself, find the missing thirty three degrees in the air, and see why a little warming brings more, slowly, and not always with a way back.',
    chapters: [
      { t: 'Two thermometers, one planet', sub: 'They disagree by 33 degrees', s: [
        { k: 'draw', h: 'Both of them are right',
          n: 'Put a thermometer in every field, town and harbour on Earth, and average them over the year. You get plus fifteen degrees. Now point one at the same planet from space. It says minus eighteen. Both are right. And the cold one you can work out in two lines. The thirty three degrees in between are the reason there is anybody here to measure.',
          items: [
            earth(300, 335, 150, { at: 0 }), ...[[-64, 30], [22, -84], [60, 20], [-98, -40], [10, 105]].map(([a, b], i) => dot(300 + a, 335 + b, 6, 'gold2', { at: 0.1 + i * 0.12 })), say(60, 130, 'on the ground', { col: 'gold2', at: 1 }),
            { t: 'line', x1: '300+262*cos(0.75+0.3*sin(0.5*t))', y1: '335-262*sin(0.75+0.3*sin(0.5*t))', x2: '300+156*cos(0.75+0.3*sin(0.5*t))', y2: '335-156*sin(0.75+0.3*sin(0.5*t))', col: 'rose', w: 2, dash: [5, 6], at: 2 }, mov('300+262*cos(0.75+0.3*sin(0.5*t))', '335-262*sin(0.75+0.3*sin(0.5*t))', 10, 'blue', { at: 2 }), say(540, 128, 'from space', { al: 'r', col: 'blue', at: 2 }),
            rect(724, 128, 24, 360, 'dim', { at: 1 }), ...[-30, -20, -10, 0, 10, 20, 30].map(T => seg(748, TY(T), 758, TY(T), 'dim', { w: 1.6, at: 1 })), say(764, TY(0), '0', { px: 17, col: 'dim', at: 1 }),
            { t: 'line', x1: 736, y1: 486, x2: 736, y2: TY(15), col: 'gold2', w: 15, at: 1, dur: 1.6 }, seg(704, TY(15), 768, TY(15), 'gold2', { at: 1.4 }), say(776, TY(15), '+15 °C', { px: 28, col: 'gold2', at: 1.4 }),
            { t: 'line', x1: 736, y1: 486, x2: 736, y2: TY(-18), col: 'blue', w: 15, at: 3 }, seg(704, TY(-18), 768, TY(-18), 'blue', { at: 3 }), say(776, TY(-18), '−18 °C', { px: 28, col: 'blue', at: 3 }),
            { t: 'brace', x1: 690, y1: TY(15), x2: 690, y2: TY(-18), col: 'rose', at: 6 }, say(676, TY(-1.5), '33', { al: 'r', px: 40, col: 'rose', at: 6 }) ] },
        { k: 'pts', h: 'By the end you can', at: [0, 1, 2, 3], p: ['Work out the temperature of any bare planet', 'Say what greenhouse gases do, and why more still counts', 'Show how warming brings more warming, and put a number on it', 'Explain why a planet can have two climates under one Sun'],
          n: 'First, a bare planet. Then the missing degrees, in the air. Then a small warming that grows. And last, one Sun with two possible Earths.' },
      ] },

      { t: 'Sunlight in, heat out', sub: 'One law from 1884', s: [
        { k: 'draw', h: 'Caught by a disc, sent out by a ball',
          n: 'Each square metre facing the Sun gets one thousand three hundred and sixty one watts. A ball catches only what a flat disc of the same width would catch: pi R squared. But the ball turns, and it shines heat from its whole skin: four pi R squared. So share the sunlight over four times the area, and you have three hundred and forty. Clouds, ice and sand send thirty per cent straight back. Two hundred and thirty eight is left.',
          items: [
            ...[215, 250, 285, 320, 355, 390].map((y, i) => arr(50, y, 200, y, 'gold', { w: 2.4, at: 0.1 * i })), ...[215, 285, 355].flatMap(y => run(50, y, 200, y, 'gold2', 2, 2.4, { at: 0.6 })),
            earth(370, 302, 105, { at: 0 }), art(222, 302, 1, [{ d: 'M0 -105A24 105 0 1 1 0 105A24 105 0 1 1 0 -105Z', fill: 'rgba(232,189,98,.3)', col: 'gold', w: 3 }], { at: 1 }), mid(222, 438, '$\\pi R^2$', { px: 25, col: 'gold', at: 1 }), dash(222, 197, 370, 197, 'gold', { at: 1 }), dash(222, 407, 370, 407, 'gold', { at: 1 }),
            ...range(9, i => { const a = -1.95 + i * 0.49; return arr(370 + 114 * Math.cos(a), 302 + 114 * Math.sin(a), 370 + 158 * Math.cos(a), 302 + 158 * Math.sin(a), 'rose', { at: 2, w: 2.8 }); }), mid(390, 492, '$4\\pi R^2$', { px: 25, col: 'rose', at: 2 }),
            say(590, 150, '$1361$ W/m² face on', { px: 21, col: 'gold', at: 0 }), say(590, 235, '$\\dfrac{1361}{4}=340$ on average', { px: 22, at: 3 }), arr(300, 205, 244, 140, 'gold2', { at: 4, w: 3 }), mid(205, 118, '30 % back', { px: 20, col: 'gold2', at: 4 }), say(590, 325, '$340\\times0.70$', { px: 24, at: 4.6 }), say(590, 395, '$=238$ W/m²', { px: 30, col: 'gold', at: 5 }), say(590, 440, 'taken in, day and night', { px: 18, col: 'dim', at: 5 }) ] },
        { k: 'draw', h: 'Where in meets out',
          n: 'Every warm body shines, and its power grows as the fourth power of its temperature. So here is what goes out. And here is what comes in, which doesn\'t care how warm we are. Start too cold: more comes in than goes out, so the planet warms. Start too hot: it loses more than it gets, and cools. Both ways it ends at the crossing. Two hundred and fifty five kelvin. Minus eighteen degrees.',
          items: [
            ib.ax({ xt: [[220, '220'], [240, '240'], [260, '260'], [280, '280'], [300, '300']], yt: [[100, '100'], [200, '200'], [300, '300'], [400, '400']], at: 0 }), say(126, 122, 'W/m²', { px: 18, col: 'dim', at: 0 }), say(590, 496, 'temperature in kelvin', { al: 'r', px: 18, col: 'dim', at: 0 }),
            path(range(51, i => [ib.X(200 + 2 * i), ib.Y(out(200 + 2 * i))]), 'rose', { w: 3.6, at: 1, dur: 2 }), say(ib.X(287), ib.Y(out(287)) - 28, 'out', { px: 23, al: 'r', col: 'rose', at: 1 }), seg(ib.X(200), ib.Y(238), ib.X(310), ib.Y(238), 'gold', { w: 3.6, at: 2 }), say(ib.X(203), ib.Y(238) - 20, 'in: 238', { px: 21, col: 'gold', at: 2 }),
            mov(...settle(215, -40), 9, 'blue', { at: 3 }), say(ib.X(214), ib.Y(out(214)) + 34, 'warms', { px: 19, col: 'blue', at: 3 }), mov(...settle(298, 44), 9, 'red', { at: 4 }), say(ib.X(299), ib.Y(out(292)) + 4, 'cools', { px: 19, col: 'red', at: 4 }),
            dash(ib.X(254.6), ib.Y(238), ib.X(254.6), ib.Y(0), 'lime', { at: 5 }), ring(ib.X(254.6), ib.Y(238), 15, 'lime', { at: 5 }),
            mid(788, 185, '$\\dfrac S4(1-a)=\\sigma T_e^4$', { px: 24, at: 2 }), mid(788, 240, '$a$: share sent back', { px: 18, col: 'dim', at: 2 }), mid(788, 272, '$\\sigma=5.67\\times10^{-8}$', { px: 18, col: 'dim', at: 2 }), mid(775, 360, '$T_e=255$ K', { px: 32, col: 'lime', at: 6 }), mid(775, 410, '$=-18$ °C', { px: 28, col: 'lime', at: 7 }) ] },
        { k: 'calc', h: 'Venus, without her air', q: 'Venus gets $S=2600$ W/m², nearly twice our share. Her white clouds send back $a=0.76$. Find $T_e$.', qn: 'Venus gets two thousand six hundred watts per square metre, nearly twice our share. Her white clouds send back seventy six per cent. How warm should she be?',
          fig: [...sun(625, 300, 24), ...[250, 300, 350].map(y => arr(678, y, 720, y, 'gold', { hs: 10 })), dot(810, 300, 84, 'rgba(245,220,162,.75)'), ...[-42, -8, 28].map((d, i) => path(wavy(810 - Math.sqrt(84 * 84 - d * d) + 8, 810 + Math.sqrt(84 * 84 - d * d) - 8, 300 + d, 5, 2 + i), 'rgba(160,120,50,.75)', { w: 4 })), arr(752, 232, 702, 160, 'gold2', { step: 0, w: 5 }), say(690, 142, '76 %', { px: 24, al: 'c', col: 'gold2', step: 0 }), mid(810, 418, '$T_e=229$ K', { px: 25, col: 'lime', step: 1 })],
          steps: [
            { s: '$\\dfrac{2600}{4}\\times0.24=156$ W/m²', why: 'a quarter for the ball, then what the clouds let in', n: 'A quarter of that, and then only twenty four per cent of it: one hundred and fifty six. That is less than the Earth takes in.' },
            { s: '$T_e=\\left(\\dfrac{156}{5.67\\times10^{-8}}\\right)^{1/4}=229$ K', why: 'fourth root, in kelvin', n: 'Divide by sigma, and take the fourth root: two hundred and twenty nine kelvin. Minus forty four degrees.' },
            { s: 'Measured at the ground: $737$ K', why: 'so something is missing from the sum', n: 'So she should be colder than we are. Her ground is at seven hundred and thirty seven kelvin. Lead melts there. Whatever our sum leaves out, Venus has a lot of it.' } ] },
        { k: 'q', q: 'A planet with $T_e=255$ K moves to twice the distance from its star. Its albedo stays the same. What is $T_e$ now?', qn: 'A planet at two hundred and fifty five kelvin moves twice as far from its star. Nothing else changes. What is its temperature now?',
          o: ['64 K', '128 K', '180 K', '214 K'], c: 2, a: '180 K',
          w: ['Twice as far: a quarter of the light', '$T$ goes as the fourth root: $\\left(\\frac14\\right)^{1/4}=\\dfrac{1}{\\sqrt2}$, so $\\dfrac{255}{\\sqrt2}=180$ K', '64 K divides $T$ itself by four, 128 K by two; 214 K thinks the light only halves'],
          an: 'A hundred and eighty. The light falls to a quarter, and the fourth root of a quarter is one over root two. If you said sixty four, you forgot the fourth root.' },
      ] },

      { t: 'The missing 33 degrees', sub: 'A blanket you cannot see', s: [
        { k: 'draw', h: 'Two glass tubes in the sun',
          n: 'In eighteen fifty six Eunice Foote laid two glass cylinders in the sun, each with a thermometer. This one holds ordinary air. That one holds carbon dioxide. The second grew hotter by far. Then she took them out of the sun, and it was many times as long in cooling. Air made of that gas, she wrote, would give our Earth a high temperature. She was forgotten until twenty eleven.',
          items: [
            ...sun(480, 165, 32, { at: 0, until: 4, dim: true }), { t: 'person', x: 120, y: 300, s: 1.6, col: 'violet', s1: 'Eunice Foote', at: 0 },
            ...[[300, 'air', 'blue', 1], [620, 'carbon dioxide', 'violet', 2]].flatMap(([x, s, c, at]) => [art(x, 240, 1, [{ d: 'M0 230L0 30Q0 0 30 0L110 0Q140 0 140 30L140 230Z', fill: c === 'violet' ? 'rgba(201,180,255,.16)' : 'rgba(140,200,255,.08)', col: c, w: 3 }], { at: 0 }), rect(x + 60, 258, 20, 196, 'dim', { at: 0 }), mid(x + 70, 496, s, { px: 22, col: c, at })]),
            ...range(26, i => mov(`${632 + 46 * (i % 2 ? 1.75 : 0) + 24 * rnd(i)}+8*sin(${(1 + rnd(i + 9)).toFixed(2)}*t+${i})`, `${262 + 190 * rnd(i + 40)}+8*cos(${(1 + rnd(i + 5)).toFixed(2)}*t)`, 3, 'violet', { at: 2 })),
            { t: 'line', x1: 370, y1: 450, x2: 370, y2: '420-55*(1-exp(-0.5*t))', col: 'rose', w: 12, at: 1, until: 4, dur: 0.3 }, { t: 'line', x1: 690, y1: 450, x2: 690, y2: '420-140*(1-exp(-0.4*t))', col: 'rose', w: 12, at: 2, until: 4, dur: 0.3 },
            { t: 'line', x1: 370, y1: 450, x2: 370, y2: '365+55*(1-exp(-0.9*t))', col: 'rose', w: 12, at: 4, dur: 0.05 }, { t: 'line', x1: 690, y1: 450, x2: 690, y2: '280+140*(1-exp(-0.06*t))', col: 'rose', w: 12, at: 4, dur: 0.05 },
            say(790, 280, 'hotter', { px: 24, col: 'rose', at: 3 }), say(790, 325, 'slow to cool', { px: 18, col: 'rose', at: 4.4 }) ] },
        { k: 'draw', h: 'Which gases get a grip on heat',
          n: 'Sunlight comes in short waves, and air lets them through. The ground sends out long waves. To swallow one, a molecule needs charge that it can swing. Nitrogen is two atoms alike. Stretch it all you want: no charge moves, so the wave finds no grip. Carbon dioxide can bend, and then its charges swing. It swallows the wave. Soon one is shone out again, in any direction, down as well as up.',
          items: [
            path(wavy(60, 330, 140, 13, 9), 'gold', { at: 0, w: 2.6 }), say(350, 140, 'sunlight: short', { px: 18, col: 'gold', at: 0 }), path(wavy(560, 780, 140, 17, 2), 'rose', { at: 1, w: 2.6 }), say(795, 140, 'heat: long', { px: 18, col: 'rose', at: 1 }),
            { t: 'line', x1: '180-9*sin(5*t)', y1: 300, x2: '300+9*sin(5*t)', y2: 300, col: 'dim', w: 7, at: 3, dur: 0.3 }, mov('180-9*sin(5*t)', 300, 32, 'blue', { at: 3 }), mov('300+9*sin(5*t)', 300, 32, 'blue', { at: 3 }), mid(240, 385, 'nitrogen, N₂', { px: 22, col: 'blue', at: 3 }), mid(240, 420, 'no charge moves', { px: 19, col: 'dim', at: 4 }), arr(60, 245, 420, 245, 'rose', { at: 4.4, w: 2.4 }), mid(240, 222, 'heat passes', { px: 18, col: 'rose', at: 4.5 }),
            { t: 'line', x1: 575, y1: '308-17*sin(3*t)', x2: 690, y2: '292+20*sin(3*t)', col: 'dim', w: 7, at: 5, dur: 0.3 }, { t: 'line', x1: 805, y1: '308-17*sin(3*t)', x2: 690, y2: '292+20*sin(3*t)', col: 'dim', w: 7, at: 5, dur: 0.3 },
            { t: 'charge', x: 575, y: '308-17*sin(3*t)', q: -1, r: 32, at: 5 }, { t: 'charge', x: 805, y: '308-17*sin(3*t)', q: -1, r: 32, at: 5 }, { t: 'charge', x: 690, y: '292+20*sin(3*t)', q: 1, r: 28, at: 5 }, mid(690, 385, 'carbon dioxide, CO₂', { px: 22, col: 'violet', at: 5 }),
            ...[[-70, -52], [70, -52], [-76, 46], [76, 46]].map(([a, b]) => arr(690 + a * 0.55, 462 + b * 0.35, 690 + a * 1.5, 462 + b * 0.95, 'rose', { at: 7.2, w: 2.8 })), mid(690, 462, 'sent on every way', { px: 18, col: 'rose', at: 7 }), mid(240, 474, 'vapour, CO₂ and methane can', { px: 20, col: 'violet', at: 6 }) ] },
        { k: 'draw', h: 'One sheet of it',
          n: 'Put all that gas into one sheet that stops every bit of the heat. Sunlight comes through: two hundred and thirty eight. At the top the same must leave, or the planet warms. But a sheet has two sides. So it sends two hundred and thirty eight down as well. Now the ground gets two lots, and must give off two lots: four hundred and seventy six. Times the fourth root of two: three hundred and three kelvin. That is plus thirty. Too warm.',
          items: [
            rect(70, 455, 560, 30, 'green', { fill: 'rgba(159,224,182,.25)', at: 0 }), say(200, 470, 'ground', { px: 19, col: 'green', at: 0 }), rect(70, 235, 560, 36, 'violet', { fill: 'rgba(201,180,255,.3)', at: 0 }), say(640, 253, 'sheet of gas', { px: 20, col: 'violet', at: 0 }),
            arr(150, 125, 150, 450, 'gold', { w: 7, hs: 20, at: 1 }), ...run(150, 125, 150, 440, 'gold2', 3, 3, { at: 1.3 }), say(168, 180, '238', { px: 26, col: 'gold', at: 1 }),
            arr(490, 232, 490, 128, 'rose', { w: 7, hs: 20, at: 2 }), ...run(490, 228, 490, 140, 'rose', 2, 2, { at: 2.3 }), say(508, 180, '238', { px: 26, col: 'rose', at: 2 }),
            arr(560, 274, 560, 450, 'rose', { w: 7, hs: 20, at: 4 }), ...run(560, 274, 560, 440, 'rose', 2, 2.4, { at: 4.3 }), say(578, 360, '238', { px: 26, col: 'rose', at: 4 }),
            arr(330, 452, 330, 276, 'rose', { w: 14, hs: 28, at: 5 }), ...run(330, 446, 330, 285, 'gold2', 3, 2.2, { at: 5.3 }), say(354, 360, '476', { px: 30, col: 'rose', at: 5 }),
            say(690, 330, '$T=2^{1/4}\\times255$', { px: 25, at: 6 }), say(690, 385, '$=303$ K', { px: 30, col: 'lime', at: 6.5 }), say(690, 435, '$+30$ °C', { px: 28, col: 'lime', at: 7 }) ] },
        { k: 'calc', h: 'The real blanket leaks', q: 'Let the sheet swallow only a share $\\varepsilon$ of the heat. What $\\varepsilon$ gives the $288$ K we have?', qn: 'The real air leaks. Say it swallows only a share, epsilon, of the heat. What share gives the two hundred and eighty eight kelvin we have?',
          fig: [rect(585, 440, 330, 26, 'green', { fill: 'rgba(159,224,182,.25)' }), rect(585, 245, 330, 32, 'violet', { fill: 'rgba(201,180,255,.2)' }), mid(820, 261, 'swallows $\\varepsilon$', { px: 19, col: 'violet' }), arr(640, 437, 640, 130, 'rose', { w: 3, step: 0 }), say(654, 165, '$1-\\varepsilon$', { px: 22, col: 'rose', step: 0 }), say(652, 205, 'slips by', { px: 17, col: 'dim', step: 0 }), arr(770, 242, 770, 130, 'rose', { w: 5, step: 0 }), say(786, 165, '$\\varepsilon/2$', { px: 22, col: 'rose', step: 0 }), arr(770, 280, 770, 436, 'rose', { w: 5, step: 0 }), say(786, 360, '$\\varepsilon/2$', { px: 22, col: 'rose', step: 0 }), mid(750, 496, 'of what the ground sends', { px: 17, col: 'dim', step: 0 })],
          steps: [
            { s: 'Out at the top: $\\left(1-\\varepsilon+\\dfrac\\varepsilon2\\right)\\sigma T_s^4=238$', why: 'what slips through, and half of what is swallowed', n: 'Balance it at the top. One part slips through. Of the part that is swallowed, half goes up. Together they must make two hundred and thirty eight.' },
            { s: '$T_s=T_e\\left(\\dfrac{2}{2-\\varepsilon}\\right)^{1/4}$', why: '$238=\\sigma T_e^4$', n: 'So the ground is warmer than the bare planet by the fourth root of two over two minus epsilon.' },
            { s: '$\\left(\\dfrac{288}{255}\\right)^4=1.627=\\dfrac{2}{2-\\varepsilon}$', why: 'undo the fourth root', n: 'Two eight eight over two five five, to the fourth power, is one point six two seven.' },
            { s: '$\\varepsilon=2-\\dfrac{2}{1.627}=0.77$', why: 'a rough model, but it gets the size right', n: 'So epsilon is zero point seven seven. Swallow about three quarters, and you have your missing degrees.' } ] },
        { k: 'draw', h: 'Three sisters',
          n: 'Here are three planets without any help from the air. They are nearly alike. Now give them their air. Venus has ninety times as much as we have, almost all carbon dioxide. Mars has carbon dioxide too, but hardly any air. We have a little of the right gases: under half a per cent.',
          items: [{ t: 'chart', x: 130, y: 140, w: 620, h: 310, vals: [229, 255, 210], to: [737, 288, 210], toAt: 2, max: 740, labels: ['Venus', 'Earth', 'Mars'], cols: ['gold', 'blue', 'rose'], unit: ' K', px: 22, at: 0 }, dash(120, 450 - 600 / 740 * 310, 770, 450 - 600 / 740 * 310, 'dim', { at: 3.5 }), say(778, 450 - 600 / 740 * 310, 'lead melts', { px: 18, col: 'dim', at: 3.5 }), say(778, 160, '+508', { px: 26, col: 'gold', at: 3.6 }), say(778, 335, '+33', { px: 26, col: 'blue', at: 5 }), say(778, 420, 'about 0', { px: 24, col: 'rose', at: 4 })] },
        { k: 'q', q: 'Cloudy winter nights are milder than clear ones. What is the main reason?', qn: 'Cloudy winter nights are milder than clear ones. What is the main reason?',
          o: ['clouds bring warmth from the sunny side', 'they swallow the ground\'s heat and shine some of it down', 'they throw the heat back, like a mirror', 'they keep the day\'s sunlight'], c: 1, a: 'They swallow heat, and shine some down',
          w: ['Droplets and vapour swallow long waves, then shine by themselves, up and down', 'A mirror would stay cold; this blanket is warm, and glows', 'Sunlight is gone at dusk: nothing stores it'],
          an: 'They swallow the heat from the ground, and shine some of it back down. That is not a mirror. A mirror sends heat back and stays cold. A cloud is warm, and glows by itself.' },
      ] },

      { t: '“But it is full already”', sub: 'The best objection, and its answer', s: [
        { k: 'draw', h: 'The height that heat escapes from',
          n: 'Here is the best objection you will hear. In the middle of its band, carbon dioxide already swallows all the heat there is. So how can more of it matter? Well, heat does get away in the end, from the height where the gas above is thin enough. It is cold up there. Now add gas. The escape height moves up, where it is colder still, and cold air shines less. Less goes out than comes in. So everything below must warm.',
          items: [
            hb.ax({ xt: [[220, '220'], [255, '255'], [288, '288']], yt: [[4, '4'], [8, '8'], [12, '12']], at: 0 }), say(126, 122, 'height in km', { px: 18, col: 'dim', at: 0 }), say(480, 498, 'temperature in kelvin', { al: 'r', px: 18, col: 'dim', at: 0 }), path([[hb.X(288), hb.Y(0)], [hb.X(216.5), hb.Y(11)]], 'blue', { w: 3.4, at: 0.5 }),
            rect(550, 458, 350, 14, 'green', { fill: 'rgba(159,224,182,.25)', at: 0 }), ...gas.slice(0, 58).map(([x, y], i) => dot(x, y, 3, 'violet', { at: 1, dur: 0.3 + i * 0.015 })), ...gas.slice(58).map(([x, y], i) => dot(x, y, 3, 'gold2', { at: 5, dur: 0.3 + i * 0.02 })),
            dash(110, hb.Y(5.08), 900, hb.Y(5.08), 'rose', { at: 3, until: 6, dim: true }), dot(hb.X(255), hb.Y(5.08), 8, 'rose', { at: 4 }), ...[610, 725, 840].map(x => arr(x, hb.Y(5.08) - 6, x, hb.Y(5.08) - 95, 'rose', { w: 5, at: 3, until: 6 })),
            { t: 'line', x1: 110, y1: `320.3-38.5*${up(0.2, 1.8)}`, x2: 900, y2: `320.3-38.5*${up(0.2, 1.8)}`, col: 'gold2', w: 2.4, dash: [7, 6], at: 6, dur: 0.2 }, mov(`${hb.X(255)}-32.8*${up(0.2, 1.8)}`, `320.3-38.5*${up(0.2, 1.8)}`, 8, 'gold2', { at: 6, until: 8 }), ...[610, 725, 840].map(x => ({ t: 'arrow', x1: x, y1: `314-38.5*${up(0.2, 1.8)}`, x2: x, y2: `225+8*${up(0.2, 1.8)}`, col: 'rose', w: 3, at: 6, dur: 0.2 })),
            path([[hb.X(297.1), hb.Y(0)], [hb.X(225.6), hb.Y(11)]], 'red', { w: 3.4, at: 8 }), dot(hb.X(255), hb.Y(6.48), 8, 'red', { at: 8.4 }), arr(hb.X(288) + 3, hb.Y(0.45), hb.X(297.1) + 4, hb.Y(0.45), 'red', { at: 8.6, w: 2.4, hs: 9 }), say(725, 128, 'the step is drawn far too large', { al: 'c', px: 17, col: 'dim', at: 6 }) ] },
        { k: 'draw', h: 'Every doubling counts the same',
          n: 'So more always counts, but each extra part counts a little less. The missing heat, the forcing, grows like a logarithm. From two hundred and eighty parts in a million to five hundred and sixty: three point seven watts on each square metre. For the next three point seven you must double again. Today we stand here, at two point two. Over the whole Earth that is more than fifty times all the power people use.',
          items: [
            fb.ax({ xt: [[280, '280'], [560, '560'], [1120, '1120']], yt: [[3.7, '3.7'], [7.4, '7.4']], fns: [{ f: '5.35*ln(x/280)', a: 280, b: 1200, col: 'gold' }], trace: { f: 0, x: '740-440*cos(0.35*t)' }, at: 0 }), say(126, 122, 'forcing in W/m²', { px: 18, col: 'dim', at: 1 }), say(740, 498, 'CO₂ in parts per million', { al: 'r', px: 18, col: 'dim', at: 0 }),
            dash(fb.X(560), fb.Y(0), fb.X(560), fb.Y(3.71), 'violet', { at: 2 }), dash(fb.X(200), fb.Y(3.71), fb.X(560), fb.Y(3.71), 'violet', { at: 2 }), { t: 'brace', x1: fb.X(280), y1: 438, x2: fb.X(560), y2: 438, col: 'violet', at: 2 }, mid(fb.X(420), 418, '× 2', { px: 23, col: 'violet', at: 2 }),
            dash(fb.X(1120), fb.Y(0), fb.X(1120), fb.Y(7.42), 'rose', { at: 3 }), dash(fb.X(200), fb.Y(7.42), fb.X(1120), fb.Y(7.42), 'rose', { at: 3 }), { t: 'brace', x1: fb.X(560), y1: 438, x2: fb.X(1120), y2: 438, col: 'rose', at: 3 }, mid(fb.X(840), 418, '× 2', { px: 23, col: 'rose', at: 3 }), dot(fb.X(425), fb.Y(2.232), 8, 'red', { at: 4 }), say(fb.X(425) + 13, fb.Y(2.232) + 15, 'today', { px: 18, col: 'red', at: 4 }), mid(fb.X(880), fb.Y(3.7), '$F=5.35\\,\\ln\\dfrac{C}{C_0}$', { px: 27, col: 'gold', at: 1 }) ] },
        { k: 'q', q: 'CO₂ rises to four times what it was, from $280$ to $1120$ ppm. What is the forcing?', qn: 'Suppose carbon dioxide rises to four times what it was. One doubling gives three point seven. What does this give?',
          o: ['3.7 W/m²', '7.4 W/m²', '11.1 W/m²', '14.8 W/m²'], c: 1, a: '7.4 W/m²',
          w: ['Four times is two doublings: $2\\times3.7$', '14.8 multiplies by four, as if each part counted the same', '11.1 counts the 840 ppm extra as three lots of 280; 3.7 believes the band is full'],
          an: 'Seven point four. Four times is two doublings. Fourteen point eight would be right if every part counted the same. Three point seven is the person who says it is full.' },
      ] },

      { t: 'Warming that feeds itself', sub: 'From one degree to three', s: [
        { k: 'draw', h: 'Two loops',
          n: 'Now, how many degrees is that? A warmer Earth shines more, about three point two watts for each degree. So a doubling, by itself, gives one point one six degrees. But then the ice answers. Warmer means less ice, a darker sea, more sunlight swallowed, and so warmer again. The air answers too. It can hold seven per cent more vapour for each degree, and vapour swallows heat. So less gets out, and it is warmer again.',
          items: [
            mov('295+185*(4*abs((0.13*t)-floor((0.13*t))-0.5)-1)', '305-135*(4*abs((0.13*t+0.75)-floor((0.13*t+0.75))-0.5)-1)', 8, 'gold2', { at: 4 }), mov('665-185*(4*abs((0.13*t)-floor((0.13*t))-0.5)-1)', '305-135*(4*abs((0.13*t+0.75)-floor((0.13*t+0.75))-0.5)-1)', 8, 'rose', { at: 6 }),
            { t: 'boxes', at: 0, list: [{ x: 480, y: 305, w: 140, h: 70, s: 'warmer', col: 'rose', at: 2 }, { x: 295, y: 170, w: 160, s: 'less ice', col: 'blue', at: 3.6 }, { x: 125, y: 305, w: 160, s: 'darker sea', col: 'blue', at: 4 }, { x: 295, y: 440, w: 190, s: 'more sunlight swallowed', col: 'gold', at: 4.3 }, { x: 665, y: 170, w: 170, s: '7 % more vapour', col: 'violet', at: 6 }, { x: 840, y: 305, w: 160, s: 'swallows more heat', col: 'violet', at: 6.5 }, { x: 665, y: 440, w: 170, s: 'less gets out', col: 'rose', at: 7 }],
              links: [{ a: 0, b: 1, at: 3.8 }, { a: 1, b: 2, at: 4.1 }, { a: 2, b: 3, at: 4.4 }, { a: 3, b: 0, at: 4.7 }, { a: 0, b: 4, at: 6.2 }, { a: 4, b: 5, at: 6.6 }, { a: 5, b: 6, at: 7.1 }, { a: 6, b: 0, at: 7.4 }] },
            mid(480, 385, '$+1.16$ °C', { px: 22, col: 'rose', at: 2 }) ] },
        { k: 'draw', h: 'Why it does not run away',
          n: 'Say each degree brings back another zero point six four of a degree. Call that share f. The first round gives one point one six. That brings zero point seven four more. That brings zero point four eight. Then zero point three, and so on. Each step is smaller than the last, so the stairs never pass this line. All together it is one point one six, over one minus f: three point two degrees.',
          items: [
            ...range(9, i => { let b = 0; for (let j = 0; j < i; j++) b += 1.16 * 0.64 ** j; const h = 1.16 * 0.64 ** i, Y = v => 480 - 98 * v, at = i < 4 ? 2 + i : 5 + (i - 3) * 0.22; return [rect(110 + i * 72, Y(b + h), 66, 98 * h, i ? 'rose' : 'gold', { fill: i ? 'rgba(246,165,138,.4)' : 'rgba(232,189,98,.45)', at }), ...(i < 4 ? [mid(143 + i * 72, Y(b + h / 2), ['1.16', '0.74', '0.48', '0.30'][i], { px: 20, at })] : []), ...(i && i < 9 ? [dash(104 + i * 72, Y(b), 110 + i * 72, Y(b), 'dim', { at })] : [])]; }).flat(), seg(90, 480, 790, 480, 'dim', { at: 1 }),
            dash(90, 480 - 98 * 3.222, 800, 480 - 98 * 3.222, 'lime', { at: 6, w: 2.6 }), say(810, 480 - 98 * 3.222, '3.2 °C', { px: 30, col: 'lime', at: 7 }), say(100, 130, '$f=0.64$', { px: 24, col: 'rose', at: 1 }), say(480, 395, '$\\Delta T=\\dfrac{\\Delta T_0}{1-f}=\\dfrac{1.16}{1-0.64}$', { px: 28, at: 7 }) ] },
        { k: 'calc', h: 'The number everyone hunts', q: 'For each degree a warm Earth sheds $3.2$ W/m². Vapour takes $1.3$ of that back, ice $0.35$, clouds about $0.4$, but that could be anything from $0$ to $0.8$. Find the warming for a doubling.', qn: 'A warmer Earth sheds three point two watts for each degree. Vapour takes back one point three, ice zero point three five, and clouds about zero point four. But say the clouds could be anything from zero to zero point eight. How much does a doubling warm us?',
          fig: (() => { const g = box(620, 140, 270, 290, [0, 0.9], [0, 6]); return [g.ax({ xt: [[0.4, '0.4'], [0.8, '0.8']], yt: [[2, '2'], [4, '4'], [6, '6']], fns: [{ f: '3.7/(1.55-x)', a: 0, b: 0.9, col: 'rose' }], step: 1 }), say(632, 128, '°C for a doubling', { px: 17, col: 'dim', step: 1 }), say(895, 475, 'taken back by clouds', { al: 'r', px: 17, col: 'dim', step: 1 }), dot(g.X(0.4), g.Y(3.217), 7, 'lime', { step: 1 }), mid(g.X(0.4) - 4, g.Y(3.217) - 26, '3.2', { px: 21, col: 'lime', step: 1 }), dot(g.X(0), g.Y(2.387), 7, 'blue', { step: 2 }), say(g.X(0) + 14, g.Y(2.387) + 24, '2.4', { px: 21, col: 'blue', step: 2 }), dot(g.X(0.8), g.Y(4.933), 7, 'red', { step: 3 }), say(g.X(0.8) - 16, g.Y(4.933) - 10, '4.9', { px: 21, al: 'r', col: 'red', step: 3 })]; })(),
          steps: [
            { s: 'Left over: $3.2-1.3-0.35-0.4=1.15$', why: 'W/m² really shed for each degree', n: 'Take the three feedbacks away. Only one point one five watts are left for each degree.' },
            { s: '$\\Delta T=\\dfrac{3.7}{1.15}=3.2$ °C', why: 'forcing over what is left', n: 'Three point seven over that is three point two degrees. The stairs again.' },
            { s: 'Clouds $0$: $\\dfrac{3.7}{1.55}=2.4$ °C', why: '$0.8$ lower', n: 'With no help from the clouds, two point four: zero point eight lower.' },
            { s: 'Clouds $0.8$: $\\dfrac{3.7}{0.75}=4.9$ °C', why: '$1.7$ higher', n: 'With twice the help, four point nine: one point seven higher. The same doubt on both sides, and the bad side is twice as long.' } ] },
        { k: 'tip', warn: true, h: 'Positive is not good', wrong: 'A positive feedback is a welcome one.', strikeAt: 1, p: 'Positive means it strengthens the change, whichever way that goes. Write the chain and close it: warmer, less ice, darker, more sunlight swallowed, warmer. And vapour only follows: it rains out within days, so it cannot start a warming.',
          n: 'Positive sounds welcome. It isn\'t. It only means the change gets stronger. So name the whole loop, back to where you began. And vapour can\'t start one by itself: it rains out after about nine days.' },
        { k: 'tip', more: true, h: 'Where the 3.2 comes from', p: 'Take the slope of $\\sigma T^4$: that is $4\\sigma T_e^3=3.8$ W/m² per degree at $255$ K. The highest air does not warm along with the ground, and that brings it down to $3.2$.',
          n: 'Going further: that three point two is a slope. Differentiate sigma T to the fourth at two hundred and fifty five kelvin, and you get three point eight. The highest air doesn\'t warm along with us, and that brings it down a little.' },
        { k: 'q', q: 'In one model $f=0.50$, in another $f=0.75$. How much more warming does the second one give?', qn: 'One model says f is zero point five. Another says zero point seven five. How much more warming does the second one give?',
          o: ['a quarter more', 'one and a half times', 'twice as much', 'four times as much'], c: 2, a: 'Twice as much',
          w: ['$\\dfrac{1}{1-0.50}=2$, $\\;\\dfrac{1}{1-0.75}=4$', 'One and a half compares $0.75$ with $0.50$, a quarter more subtracts them', 'Four is the gain of the second model over no feedback at all'],
          an: 'Twice as much. One over one minus f goes from two to four. It is the gap up to one that counts, and that gap has halved.' },
      ] },

      { t: 'Slow, and not always back', sub: 'The sea, the snowball and the ice', s: [
        { k: 'draw', h: 'The sea takes its time',
          n: 'This takes time. The top seventy metres of the sea must warm first. Keep the air as it is today, and the warming comes in like this: fast, and then slower. After eight years about two thirds of it has come. Behind that lies the deep sea, which takes centuries. So part of the warming that belongs to today\'s air is still on its way.',
          items: [
            lag.ax({ xt: [[8, '8'], [16, '16'], [24, '24'], [32, '32'], [40, '40']], yt: [[0.63, '63 %'], [1, 'all']], fns: [{ f: '1-exp(-x/7.9)', col: 'rose' }], trace: { f: 0, x: `40*${saw(9)}` }, at: 2 }), say(126, 120, 'share of the warming that has come', { px: 18, col: 'dim', at: 2 }), say(820, 478, 'years', { al: 'r', px: 18, col: 'dim', at: 2 }), dash(lag.X(0), lag.Y(1), lag.X(40), lag.Y(1), 'lime', { at: 2.5 }),
            dash(lag.X(7.9), lag.Y(0), lag.X(7.9), lag.Y(0.632), 'gold', { at: 3 }), dash(lag.X(0), lag.Y(0.632), lag.X(7.9), lag.Y(0.632), 'gold', { at: 3 }), say(lag.X(9), lag.Y(0.48), '$\\tau=\\dfrac{C}{\\lambda}\\approx8$ years', { px: 24, col: 'gold', at: 3 }),
            rect(560, 310, 250, 26, 'blue', { fill: 'rgba(140,200,255,.45)', at: 1 }), mid(685, 323, 'top 70 m', { px: 18, at: 1 }), rect(560, 336, 250, 72, 'blue', { fill: 'rgba(60,110,160,.4)', at: 4 }), mid(685, 372, 'deep sea: centuries', { px: 19, col: 'blue', at: 4 }) ] },
        { k: 'draw', h: 'One Sun, two Earths',
          n: 'Turn the Sun down a little, and follow the blue Earth. It gets cooler, with more ice, and cooler again. Here it tips, and freezes right down to the equator. So turn the Sun back up to today. It stays white! A white planet sends back sixty two per cent, and sits at minus twenty one. Only out here does it thaw. One Sun, two Earths, and the past decides. Around seven hundred million years ago, ours was white.',
          items: [
            tb.ax({ xt: [[0.9, '0.9'], [1, 'today'], [1.1, '1.1'], [1.2, '1.2'], [1.3, '1.3']], yt: [[252, '−21 °C'], [273, '0 °C'], [288, '+15 °C']], at: 0 }), say(136, 120, 'at the ground', { px: 18, col: 'dim', at: 0 }), say(840, 498, 'strength of the Sun', { al: 'r', px: 18, col: 'dim', at: 0 }), dash(tb.X(1), tb.Y(235), tb.X(1), tb.Y(310), 'dim', { w: 1.5, at: 0 }),
            path(curve(blueT, 0.9, 1.34), 'blue', { w: 4, at: 0 }), say(tb.X(1.13), tb.Y(blueT(1.13)) - 26, 'blue Earth', { px: 22, al: 'r', col: 'blue', at: 0 }), path(curve(whiteT, 0.83, 1.27), 'ink', { w: 4, at: 2 }), say(tb.X(1.09), tb.Y(whiteT(1.09)) + 26, 'white Earth', { px: 22, col: 'ink', at: 2.5 }),
            mov(SX(`(1-0.1*${up(0.5, 6)})`), BY(`(1-0.1*${up(0.5, 6)})`), 11, 'gold2', { at: 0, until: 2 }), mov(tb.X(0.9), `${tb.Y(268)}+${(tb.Y(whiteT(0.9)) - tb.Y(268)).toFixed(1)}*${up(0.2, 1.6)}`, 11, 'gold2', { at: 2, until: 3 }), arr(tb.X(0.9), tb.Y(265), tb.X(0.9), tb.Y(248), 'red', { at: 2 }), say(tb.X(0.9) + 10, tb.Y(260), 'tips', { px: 21, col: 'red', at: 2 }),
            mov(SX(`(0.9+0.1*${up(0.2, 3)})`), WY(`(0.9+0.1*${up(0.2, 3)})`), 11, 'gold2', { at: 3, until: 6 }), mov(SX(`(1+0.27*${up(0, 1.6)})`), WY(`(1+0.27*${up(0, 1.6)})`), 11, 'gold2', { at: 6, until: 7 }), arr(tb.X(1.27), tb.Y(270), tb.X(1.27), tb.Y(blueT(1.27) - 3), 'red', { at: 6.6 }), say(tb.X(1.27) + 12, tb.Y(286), 'thaws', { px: 21, col: 'red', at: 6.6 }), mov(SX(`(1.27-0.27*${up(0.5, 4)})`), BY(`(1.27-0.27*${up(0.5, 4)})`), 11, 'gold2', { at: 7 }), say(840, 130, 'a sketch', { al: 'r', px: 17, col: 'dim', at: 0 }) ] },
        { k: 'draw', h: 'Ice that sinks into warmer air',
          n: 'How did it get out? Volcanoes went on puffing carbon dioxide for millions of years, with no rain to wash it out. Ice sheets can tip too. Greenland\'s is three kilometres thick, so its top is up in the cold. Melt half a kilometre off. Now the top lies in air more than three degrees warmer, and melts faster still. Past some point it goes on by itself.',
          items: [
            ...dome.map(([x, h], i) => ({ t: 'line', x1: x, y1: 450, x2: x, y2: `${(450 - h).toFixed(1)}+${(35 * h / 210).toFixed(1)}*${up(0.3, 3)}`, col: 'rgba(200,228,255,.75)', w: 7.6, at: 4, dur: 0.05 })), ...dome.map(([x, h]) => ({ t: 'line', x1: x, y1: 450, x2: x, y2: 450 - h, col: 'rgba(200,228,255,.75)', w: 7.6, at: 2, until: 4, dur: 0.9 })), path(dome.map(([x, h]) => [x, 450 - h]), 'blue', { dash: [7, 6], w: 2, at: 4 }), seg(40, 452, 662, 452, 'green', { w: 5, at: 2 }), mid(350, 482, 'Greenland', { px: 21, col: 'green', at: 2.5 }),
            earth(330, 315, 120, { at: 0, until: 2 }), dot(330, 315, 120, 'rgba(240,244,232,.78)', { at: 0, until: 2 }), mid(330, 470, 'the white Earth', { px: 21, at: 0, until: 2 }),
            art(855, 455, 1, [{ d: 'M-80 0L-22 -92L22 -92L80 0Z', fill: 'rgba(246,165,138,.3)', col: 'rose', w: 3 }], { at: 1, until: 2 }), ...range(6, i => mov(`855+14*sin(2*t+${i})+20*${saw(4, i * 0.67)}`, `360-190*${saw(4, i * 0.67)}`, 7, 'violet', { at: 1, until: 2 })), say(740, 490, 'volcano', { px: 20, col: 'rose', at: 1, until: 2 }),
            arr(692, 452, 692, 212, 'dim', { w: 2, at: 3 }), ...[[0, '0 km'], [1, '1'], [2, '2'], [3, '3 km']].map(([h, s]) => say(704, 450 - 70 * h, s, { px: 18, col: 'dim', at: 3 })), say(820, 240, '−6.5 °C', { px: 22, col: 'blue', at: 3.3 }), say(820, 266, 'for each km', { px: 18, col: 'blue', at: 3.3 }), arr(350, 190, 350, 236, 'red', { at: 4, w: 4 }), say(366, 176, '0.5 km lower', { px: 20, col: 'red', at: 4 }), say(775, 345, '$0.5\\times6.5$', { px: 23, at: 5 }), say(775, 388, '$=3.25$ °C', { px: 23, col: 'red', at: 5 }), say(775, 420, 'warmer', { px: 20, col: 'red', at: 5 }) ] },
        { k: 'draw', h: 'Eight hundred thousand years of old air',
          n: 'Bubbles in Antarctic ice still hold the air of long ago. Here is the carbon dioxide in them. Down in each ice age, up in each warm spell, in step with the temperature, and never above three hundred. The beat comes from small changes in the Earth\'s orbit. And this, at the right hand edge, is us: four hundred and twenty five.',
          items: [
            cb.ax({ xt: [[800, '800'], [600, '600'], [400, '400'], [200, '200'], [0, 'today']], yt: [[200, '200'], [300, '300'], [400, '400']], at: 0 }), say(840, 498, 'thousand years ago', { al: 'r', px: 18, col: 'dim', at: 0 }), path(CO.map(([a, c]) => [cb.X(a), cb.Y(c)]), 'violet', { w: 3.4, at: 1, dur: 7 }), dash(110, cb.Y(300), 840, cb.Y(300), 'dim', { at: 2 }), say(130, 120, 'CO₂ in parts per million', { px: 18, col: 'dim', at: 1 }), say(200, cb.Y(325), 'never above 300', { px: 21, at: 2.5 }), say(200, cb.Y(166), 'ice ages', { px: 20, col: 'blue', at: 2 }),
            arr(830, cb.Y(282), 830, cb.Y(425), 'red', { w: 4, at: 4 }), dot(830, cb.Y(425), 8, 'red', { at: 4.3 }), say(810, cb.Y(425), '425', { px: 32, al: 'r', col: 'red', at: 4.3 }), say(560, 130, 'simplified curve', { px: 17, col: 'dim', al: 'c', at: 1 }) ] },
        { k: 'q', q: 'At the end of the ice ages, CO₂ often rose a little after the temperature. What follows for today?', qn: 'At the end of the ice ages, carbon dioxide often rose a little after the temperature did. So what does that tell you about today?',
          o: ['CO₂ cannot cause warming', 'the same orbit is warming us now', 'then it amplified a push; now it is the push', 'the ice cores must be wrong'], c: 2, a: 'Then an amplifier, now the push',
          w: ['The orbit began it, the warming sea gave off CO₂, and that warmed the whole globe further', 'The orbit alone is far too weak for changes of that size', 'A molecule swallows heat whoever sent it up; today it goes up first'],
          an: 'Then it amplified a push. Now it is the push. The orbit began the warming, the sea gave off gas, and the gas made it large. Today the gas comes first.' },
      ] },

      { t: 'Run a planet yourself', sub: 'Everything in one sum', s: [
        { k: 'xq', ctx: 'A planet gets $S=2000$ W/m² and sends back $a=0.40$. Its ground is at $300$ K. Each degree of warming sheds $3.3$ W/m², and its feedbacks take $1.8$ of that back. ($\\sigma=5.67\\times10^{-8}$)', ctxn: 'A planet gets two thousand watts per square metre, and sends back forty per cent. Its ground is at three hundred kelvin. Each degree of warming sheds three point three watts, and its feedbacks take one point eight of those back.',
          fig: [...[345, 380, 415].map(y => arr(655, y, 720, y, 'gold', { hs: 10 })), ring(825, 380, 92, 'violet', { dash: [8, 7] }), earth(825, 380, 76), mid(825, 498, '$300$ K at the ground', { px: 18, col: 'rose' })],
          parts: [
            { q: 'Find $T_e$.', qn: 'Find its temperature as seen from space.', m: 2, a: ['M1 $\\dfrac{2000}{4}\\times0.60=300$ W/m²', 'A1 $T_e=\\left(\\dfrac{300}{\\sigma}\\right)^{1/4}=270$ K'], an: 'A quarter of two thousand, times zero point six, is three hundred watts. The fourth root gives two hundred and seventy kelvin.' },
            { q: 'What share $\\varepsilon$ of the heat does its air swallow?', qn: 'What share of the heat does its air swallow?', m: 2, a: ['M1 $\\left(1-\\dfrac\\varepsilon2\\right)\\sigma\\,300^4=300$', 'A1 $\\varepsilon=0.69$'], w: 'The ground sends out 459 W/m².', an: 'The ground sends out four hundred and fifty nine, and only three hundred gets away. So epsilon is zero point six nine.' },
            { q: 'Its CO₂ doubles twice. How much warmer in the end?', qn: 'Its carbon dioxide doubles twice. Find the warming in the long run.', m: 3, a: ['B1 $F=2\\times3.7=7.4$ W/m²', 'M1 $\\lambda=3.3-1.8=1.5$', 'A1 $\\Delta T=\\dfrac{7.4}{1.5}=4.9$ °C'], an: 'Two doublings give seven point four. One point five is left to shed for each degree. That makes four point nine degrees.' },
            { q: 'Why does it not come at once?', qn: 'Why does it not come at once?', m: 1, a: ['B1 The sea has to warm first, and the deep sea takes centuries'], an: 'The sea has to warm first, and its depths take centuries.' } ] },
        { k: 'sum', h: 'The balance of a planet', at: [0, 1, 2, 3, 4], p: ['Bare planet: $\\frac S4(1-a)=\\sigma T_e^4$, for us $-18$ °C', 'Gas swallows heat and shines both ways: $+33$ degrees', 'More gas, higher and colder escape height: $3.7$ W/m² a doubling', 'Feedbacks: $\\Delta T=\\dfrac{\\Delta T_0}{1-f}$, from $1.16$ to about $3$ °C', 'It comes slowly, and some steps do not go back'],
          n: 'Sunlight over four, less what bounces off, must equal the heat going out. Gas that swallows heat and shines both ways adds thirty three degrees. More gas lifts the escape height: three point seven watts each doubling. Ice and vapour turn one degree into about three. It comes slowly, and not all of it goes back. Next: how that heat drives the winds.' },
      ] },
    ],
  });
})();
