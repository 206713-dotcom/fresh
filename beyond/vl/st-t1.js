// Stars and the Universe, topic 1. Near us. Video lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: the Sun and its light gold, the Earth blue, the Moon ink (its night side dim), shadow violet, a mistake red.
(function () {
  const PI = Math.PI, GO = 'rgba(232,189,98,.22)', BL = 'rgba(140,200,255,.18)', VI = 'rgba(150,130,210,.30)', NIGHT = '#33453f', NO = 'rgba(0,0,0,0)';
  const txt = (x, y, s, col, at, e) => ({ t: 'text', x, y, s, col, at, ...e });
  const line = (x1, y1, x2, y2, col, w, at, e) => ({ t: 'line', x1, y1, x2, y2, col, w, at, ...e });
  const arrow = (x1, y1, x2, y2, col, w, at, e) => ({ t: 'arrow', x1, y1, x2, y2, col, w, at, ...e });
  const ball = (x, y, r, col, at, e) => ({ t: 'circle', x, y, r, col, fill: col, w: 1, at, dur: 0.5, ...e });
  const disc = r => `M${-r} 0 A${r} ${r} 0 1 0 ${r} 0 A${r} ${r} 0 1 0 ${-r} 0 Z`;
  // the smaller of t and T: something that moves, then stops
  const upto = T => `((t+${T}-abs(t-${T}))/2)`;
  const SUN = Array.from({ length: 12 }, (_, i) => { const a = i * PI / 6; return `M${(37 * Math.cos(a)).toFixed(1)} ${(37 * Math.sin(a)).toFixed(1)} L${(49 * Math.cos(a)).toFixed(1)} ${(49 * Math.sin(a)).toFixed(1)}`; }).join(' ');
  const sun = (x, y, s, at, e) => ({ t: 'art', x, y, s, at, paths: [{ d: disc(28), fill: 'gold', col: 'gold2', w: 2 }, { d: SUN, col: 'gold2', w: 3 }], ...e });
  const LAND = 'M-14 -16 Q-4 -22 4 -17 Q8 -10 0 -7 Q-3 2 -9 -2 Q-18 -6 -14 -16 Z M4 2 Q14 -2 17 6 Q14 17 7 18 Q1 10 4 2 Z';
  // the Earth with its axis, leaning by 23.4 degrees to the right (top towards the right)
  const earth = (x, y, s, at, e) => ({ t: 'art', x, y, s, rot: 23.4, at, paths: [{ d: 'M0 -44 L0 44', col: 'ink', w: 2.6 }, { d: disc(26), fill: '#3f7fb8', col: 'blue', w: 2 }, { d: LAND, fill: 'green', col: 'green', w: 1 }, { d: 'M-26 0 Q0 9 26 0', col: 'gold2', w: 1.6 }], ...e });
  const plain = (x, y, s, at, e) => ({ t: 'art', x, y, s, at, paths: [{ d: disc(26), fill: '#3f7fb8', col: 'blue', w: 2 }, { d: LAND, fill: 'green', col: 'green', w: 1 }], ...e });
  const FOOT = [{ d: disc(40), fill: '#eef2e6', col: 'ink', w: 2 }, { d: 'M0 -13 L12 -4 L8 11 L-8 11 L-12 -4 Z', fill: '#22312b', col: '#22312b', w: 1 }, { d: 'M0 -13 V-28 M12 -4 L27 -10 M8 11 L17 24 M-8 11 L-17 24 M-12 -4 L-27 -10', col: '#22312b', w: 2.4 }, { d: 'M-10 -38 L0 -28 L10 -38 M38 -13 L27 -10 L32 23 M26 30 L17 24 L8 39 M-8 39 L-17 24 L-26 30 M-32 23 L-27 -10 L-38 -13', col: '#22312b', w: 2.4 }];
  const foot = (x, y, s, at, e) => ({ t: 'art', x, y, s, at, paths: FOOT, ...e });
  // a ball lit from the left
  const halfLit = (x, y, r, at, e) => ({ t: 'art', x, y, at, dur: 0.3, paths: [{ d: disc(r), fill: NIGHT, col: 'dim', w: 1.6 }, { d: `M0 ${-r} A${r} ${r} 0 0 0 0 ${r} Z`, fill: 'ink', col: 'ink', w: 1 }], ...e });
  // what we see of the Moon: bright stripes from the edge of the night to the limb. ph: how far round it has gone since new moon
  const face = (X, Y, R, ph, at, e) => Array.from({ length: 84 }, (_, i) => { const y = -R + (i + 0.5) * 2 * R / 84, w = Math.sqrt(R * R - y * y).toFixed(2), s = `sign(sin(${ph})+0.00001)`; return line(`${X}+${w}*${s}*cos(${ph})`, (Y + y).toFixed(2), `${X}+${w}*${s}`, (Y + y).toFixed(2), 'ink', 4.4, at, { dur: 0.1, ...e }); });

  // once round, a stretch at a time: [from sentence, to sentence, how far round since new moon]
  const TURN = [[5, 6, '0.0001'], [6, 7, `(0.0001+1.5707*${upto(3)}/3)`], [7, 8, `(1.5708+1.5707*${upto(3)}/3)`], [8, undefined, `(3.1415+3.1415*${upto(6)}/6)`]];

  // the eight planets in the football model: metres from the ball, millimetres across
  const PX = m => 60 + 1.17 * m, MODEL = [['Mercury', 9.2, 0.8], ['Venus', 17.1, 1.9], ['Earth', 23.7, 2], ['Mars', 36.1, 1.1], ['Jupiter', 123, 22], ['Saturn', 227, 18], ['Uranus', 454, 8], ['Neptune', 711, 7.8]];
  // height of the Sun through a day: latitude and lean of the axis in radians
  const day = (lat, dec) => `57.2958*asin(${(Math.sin(lat) * Math.sin(dec)).toFixed(5)}+${(Math.cos(lat) * Math.cos(dec)).toFixed(5)}*cos(0.261799*(x-12)))`;
  const D = PI / 180, LON = 51.5 * D, KL = 3.1 * D, E = 23.4 * D, half = (lat, dec) => Math.acos(-Math.tan(lat) * Math.tan(dec)) / (PI / 12);
  const spiral = k => { let d = ''; for (let i = 0; i <= 40; i++) { const a = i / 40 * 2.6 * PI, r = 5 + 34 * i / 40; d += `${i ? 'L' : 'M'}${(k * r * Math.cos(a)).toFixed(1)} ${(k * 0.45 * r * Math.sin(a)).toFixed(1)} `; } return d; };

  BVL.add('st-t1', {
    challenge: true,
    title: 'Near us: the Sun, the Earth and the Moon',
    intro: 'The Earth is closest to the Sun in the first week of January. So why is London freezing? One question sorts out the seasons, the faces of the Moon and eclipses: where is the light coming from?',
    chapters: [
      { t: 'The coldest month', sub: 'And we are closest to the Sun', s: [
        { k: 'draw', h: 'Closest in January',
          n: "It's the first week of January, and London is freezing. It's also the week when the Earth comes closest to the Sun. Five million kilometres closer than in July. So whatever makes summer, it isn't that. Most people get this wrong. They get the Moon wrong as well. And every picture of the planets you've ever seen was wrong too.",
          items: [
            { t: 'circle', x: 385, y: 315, r: 160, col: 'dim', w: 1.6, dash: [5, 7], at: 0 }, sun(360, 315, 1.15, 0), plain('385-160*cos(0.45*t)', '315+160*sin(0.45*t)', 0.85, 0),
            line(360, 315, 225, 315, 'blue', 2, 1, { dash: [6, 6] }), txt(212, 272, 'early January', 'blue', 1, { al: 'r', px: 18 }), txt(212, 300, '147 million km', 'blue', 1, { al: 'r', px: 19 }),
            line(360, 315, 545, 315, 'rose', 2, 2, { dash: [6, 6] }), txt(555, 272, 'early July', 'rose', 2, { px: 19 }), txt(555, 300, '152 million km', 'rose', 2, { px: 19 }),
            txt(825, 130, 'London, °C', 'dim', 0.5, { al: 'c', px: 19 }), { t: 'chart', x: 735, y: 180, w: 180, h: 260, vals: [6, 19], labels: ['January', 'July'], cols: ['blue', 'rose'], max: 21, px: 20, at: 0.5 },
            txt(385, 512, 'the sizes are not to scale. They never are.', 'dim', 6, { al: 'c', px: 18 }) ] },
        { k: 'pts', h: 'Three things nearly everyone gets wrong', p: ['How empty space is', 'Why there is summer', 'Why the Moon changes its shape', 'And then: the date of the last total eclipse'], at: [1, 1.3, 1.7, 2],
          n: "One question sorts out all three: where is the light coming from? By the end you'll know where the planets go, why it's summer, and what the Moon is up to. And you'll work out the date of the last total eclipse, ever." },
      ] },

      { t: 'A football and a peppercorn', sub: 'How empty it is', s: [
        { k: 'draw', h: 'Where do you put the Earth?',
          n: "Put a football on the grass. That's the Sun. You hold the Earth, and it's a peppercorn, two millimetres wide. So where does it go? Most people put it down next to the ball. Now walk. Twenty four big steps, and there it is. I drew the ball far too big again. Here it is to scale, and the Earth would be too small to see.",
          items: [
            { t: 'rect', x: 40, y: 372, w: 880, h: 8, col: 'green', fill: 'green', at: 0 }, foot(110, 326, 1.1, 0), txt(110, 402, 'Sun: $22\\,\\text{cm}$', 'gold', 1, { al: 'c' }),
            { t: 'person', x: '230+640*' + upto(5.2) + '/5.2', y: 308, s: 0.95, col: 'blue', at: 5, until: 8.99 }, { t: 'person', x: 230, y: 308, s: 0.95, col: 'blue', at: 2, until: 4.98 }, ball('262+640*' + upto(5.2) + '/5.2', 306, 3.5, 'blue', 5), ball(262, 306, 3.5, 'blue', 2, { until: 4.98 }), txt(300, 240, 'Earth: $2\\,\\text{mm}$', 'blue', 2, { until: 4.98 }),
            { t: 'brace', x1: 110, y1: 200, x2: 902, y2: 200, at: 6 }, txt(506, 172, '24 steps, $24\\,\\text{m}$', 'ink', 6, { al: 'c', px: 24 }),
            { t: 'rect', x: 40, y: 428, w: 880, h: 70, col: 'dim', fill: 'rgba(10,25,20,.5)', at: 8 }, ball(110, 463, 3.6, 'gold', 8), txt(128, 463, 'the ball', 'gold', 8, { px: 18 }), { t: 'circle', x: 902, y: 463, r: 9, col: 'blue', w: 1.6, at: 8.5 }, txt(882, 463, 'somewhere in here: the Earth', 'blue', 8.5, { al: 'r', px: 18 }) ] },
        { k: 'draw', h: 'Keep walking',
          n: "Keep walking. The four small planets are all within forty steps. Then nothing, for a long time. Jupiter is a cherry, at a hundred and twenty metres. Saturn is another, at two hundred and thirty. Uranus is a pea, at four hundred and fifty. Neptune, one more pea, at seven hundred. You could carry all eight in one hand. That's the solar system: a football, a handful of fruit, and a circle of nothing more than a kilometre wide.",
          items: [
            line(60, 330, 915, 330, 'dim', 2, 0), foot(60, 330, 0.36, 0), txt(60, 372, 'Sun', 'gold', 0, { al: 'c', px: 18 }),
            { t: 'mover', x: '60+23*t', y: 312, r: 4, col: 'ink', at: 0, until: 8 }, ...MODEL.slice(0, 4).map(p => ball(PX(p[1]), 330, 3, 'blue', 1)), { t: 'path', pts: [[68, 350], [68, 358], [104, 358], [104, 350]], col: 'blue', w: 1.8, at: 1 }, line(90, 360, 128, 420, 'blue', 1.6, 1), txt(132, 432, 'Mercury, Venus, Earth, Mars', 'blue', 1, { px: 18 }),
            ...[[4, 3, 'Jupiter', '120 m', 'rose', 20, 1], [5, 4, 'Saturn', '230 m', 'gold2', 17, 1], [6, 5, 'Uranus', '450 m', 'green', 8, 0], [7, 6, 'Neptune', '700 m', 'blue', 8, 0]].flatMap(([i, at, name, m, c, r, stalk]) => { const X = PX(MODEL[i][1]); return [line(X, 322, X, 250, c, 1.4, at, { dash: [4, 5] }), ball(X, 330, 4, c, at), ...(stalk ? [{ t: 'art', x: X, y: 220, at, paths: [{ d: 'M0 -14 Q4 -38 18 -46', col: 'green', w: 3 }, { d: disc(r), fill: c, col: c, w: 1 }] }] : [ball(X, 226, r, c, at)]), txt(X, 148, name, c, at, { al: 'c', px: 20 }), txt(X, 372, m, c, at, { al: 'c', px: 19 })]; }),
            { t: 'brace', x1: 60, y1: 470, x2: 892, y2: 470, at: 8.4 }, txt(476, 500, 'and in between: nothing', 'ink', 8.4, { al: 'c', px: 22 }) ] },
        { k: 'calc', h: 'Where is the Moon?', q: 'In this model the Sun, $1{,}390{,}000\\,\\text{km}$ wide, is $22\\,\\text{cm}$. The Moon is $3475\\,\\text{km}$ wide and $384{,}000\\,\\text{km}$ from us. How big is it, and how far from the peppercorn?',
          qn: "The Sun is one million three hundred and ninety thousand kilometres wide, and here it's twenty two centimetres. The Moon is three thousand four hundred and seventy five kilometres wide, and three hundred and eighty four thousand from us. Where does it go in our model, and how big is it?",
          fig: [
            ball(610, 300, 4.4, 'blue'), txt(610, 340, 'Earth', 'blue', null, { al: 'c', px: 19 }), ball(876, 300, 1.4, 'ink', null, { step: 1 }), { t: 'circle', x: 876, y: 300, r: 11, col: 'ink', w: 1.4, step: 1 }, txt(876, 340, 'Moon', 'ink', null, { al: 'c', px: 19, step: 1 }),
            { t: 'brace', x1: 610, y1: 258, x2: 876, y2: 258, step: 2 }, txt(743, 228, '$6\\,\\text{cm}$', 'gold', null, { al: 'c', px: 24, step: 2 }), txt(743, 405, 'this picture is to scale', 'dim', null, { al: 'c', px: 19, step: 2 }) ],
          steps: [
            { s: '$1\\,\\text{cm}$ stands for $1{,}390{,}000\\div22$ $\\approx63{,}000\\,\\text{km}$', why: 'one scale for everything', n: 'First the scale. Share the Sun out over twenty two centimetres, and each centimetre stands for about sixty three thousand kilometres.' },
            { s: 'Width: $3475\\div63{,}000\\approx0.055\\,\\text{cm}$', why: 'half a millimetre: a grain of sand', n: "Divide the Moon's width by that. Half a millimetre. A grain of sand." },
            { s: 'Distance: $384{,}000\\div63{,}000\\approx6\\,\\text{cm}$', why: 'about the length of a finger', n: "And its distance: six centimetres. A finger's length from the peppercorn. That's as far as any human being has ever been from home." } ] },
        { k: 'q', q: 'A book draws the Sun as a ball $11\\,\\text{cm}$ wide, and $5\\,\\text{cm}$ away the Earth, $1\\,\\text{mm}$ wide. What is wrong?',
          qn: 'A book draws the Sun eleven centimetres wide. Five centimetres from it is the Earth, one millimetre wide. What is wrong with that?',
          fig: [{ t: 'rect', x: 600, y: 150, w: 320, h: 250, col: 'ink', fill: 'rgba(240,244,232,.10)' }, ball(715, 275, 88, 'gold'), ball(880, 275, 4, 'blue'), txt(635, 275, '$11\\,\\text{cm}$', '#22312b', null, { al: 'c', px: 24 }), txt(905, 310, '$1\\,\\text{mm}$', 'blue', null, { al: 'r', px: 20 }), { t: 'brace', x1: 803, y1: 240, x2: 878, y2: 240 }, txt(840, 215, '$5\\,\\text{cm}$', 'ink', null, { al: 'c', px: 20 })],
          o: ['Nothing', 'The Earth is drawn too small', 'The Earth belongs 50 cm away', 'The Earth belongs 12 m away'], c: 3, a: 'The Earth belongs $12\\,\\text{m}$ away',
          w: ['$11\\,\\text{cm}$ is half a football, so halve everything: $1\\,\\text{mm}$ and $12\\,\\text{m}$', 'The sizes are right, and so the distance cannot fit on the page', 'The Earth really is that small: 109 fit across the Sun'],
          an: "The Earth belongs twelve metres away. That Sun is half a football, so halve everything. One millimetre is right. But half of twenty four metres doesn't fit on any page. A book can get the sizes right, or the distances, never both." },
      ] },

      { t: 'Old light', sub: 'Looking is looking back', s: [
        { k: 'draw', h: 'Light, at the speed of a beetle',
          n: "Now switch the football on. How fast is light in our model? Not even five centimetres a second. Watch it crawl. It needs eight minutes to reach the peppercorn, and four hours to reach the last pea. And the next star? Put our football in Kuala Lumpur, and that star is a ball smaller than a ping pong ball, about as far away as Sydney. Light needs four years and a bit.",
          items: [
            { t: 'rect', x: 40, y: 262, w: 880, h: 6, col: 'green', fill: 'green', at: 0 }, foot(100, 219, 1, 0), { t: 'circle', x: 100, y: 219, r: 52, col: 'gold', w: 5, at: 0 },
            { t: 'flow', pts: [[150, 200], [880, 200]], speed: 26, n: 7, r: 5, col: 'gold', at: 1 }, txt(300, 160, '$4.7\\,\\text{cm}$ a second', 'gold', 2, { px: 24 }), ball(884, 200, 4, 'blue', 4), txt(884, 160, '8 minutes', 'blue', 4, { al: 'c', px: 22 }),
            { t: 'path', pts: Array.from({ length: 41 }, (_, i) => { const u = i / 40; return [180 + 560 * u, 440 - 90 * Math.sin(PI * u)]; }), col: 'gold', w: 2.4, dash: [7, 7], at: 6, dur: 3 },
            foot(180, 440, 0.45, 6), txt(180, 482, 'Kuala Lumpur', 'ink', 6, { al: 'c' }), ball(740, 440, 7, 'rose', 6.6), txt(740, 482, 'near Sydney', 'rose', 6.6, { al: 'c' }), txt(460, 384, 'over $6000\\,\\text{km}$ in the model', 'dim', 6.6, { al: 'c', px: 19 }), txt(460, 510, 'next star, Proxima Centauri: 4.2 years', 'gold', 7, { al: 'c', px: 21 }) ] },
        { k: 'def', term: 'Light year', text: 'The distance that light goes in one year: about 9.5 million million kilometres.',
          n: "That's why astronomers use the light year. It's how far light goes in a year: nine and a half million million kilometres. It sounds like a time. It's a distance." },
        { k: 'draw', h: 'You never see the sky as it is',
          n: "And here's the strange part. Light takes time, so everything you see is old. You see the Sun as it was eight minutes ago. The next star, as it was four years ago. And on a very dark night you can just make out a faint smudge, the Andromeda galaxy. That light is two and a half million years old. When it set out, our ancestors were learning to chip stones. Their light is out there too, still travelling.",
          items: [
            { t: 'art', x: 850, y: 315, s: 1.5, at: 0, paths: [{ d: 'M-36 0 Q0 -34 36 0 Q0 34 -36 0 Z', fill: '#eef2e6', col: 'ink', w: 2.4 }, { d: disc(13), fill: 'blue', col: 'blue', w: 1 }, { d: disc(6), fill: '#10201a', col: '#10201a', w: 1 }] },
            sun(110, 165, 0.75, 2), { t: 'flow', pts: [[165, 165], [620, 165], [785, 290]], speed: 110, n: 9, r: 4.5, col: 'gold', at: 2 }, txt(190, 135, 'the Sun: 8 minutes ago', 'gold', 2, { px: 22 }),
            ball(110, 315, 9, 'rose', 3), { t: 'flow', pts: [[165, 315], [780, 315]], speed: 80, n: 9, r: 4.5, col: 'rose', at: 3 }, txt(190, 285, 'the next star: 4.2 years ago', 'rose', 3, { px: 22 }),
            { t: 'art', x: 110, y: 465, at: 4, paths: [{ d: spiral(1.1), col: 'violet', w: 3 }, { d: spiral(-1.1), col: 'violet', w: 3 }, { d: disc(6), fill: 'ink', col: 'ink', w: 1 }] }, { t: 'flow', pts: [[165, 465], [620, 465], [785, 340]], speed: 50, n: 9, r: 4.5, col: 'violet', at: 4 }, txt(190, 435, 'Andromeda: 2.5 million years ago', 'violet', 5, { px: 22 }), txt(190, 496, 'first stone tools', 'dim', 6, { px: 19 }) ] },
        { k: 'q', q: 'A star is 400 light years away. It blew up 100 years ago. What do you see there tonight?',
          o: ['Nothing, it is gone', 'The explosion', 'The star, as if nothing had happened', 'A dim remnant'], c: 2, a: 'The star, as if nothing had happened',
          w: ['Tonight\'s light left 400 years ago, before the explosion', 'The news is still on its way: 300 more years', 'A light year is a distance, so the light needs 400 years'],
          an: "The star, as if nothing had happened. The light you catch tonight left four hundred years ago, long before the bang. The news has only come a quarter of the way. Look again in three hundred years." },
      ] },

      { t: 'The leaning Earth', sub: 'Why there is summer', s: [
        { k: 'draw', h: 'It leans, and it never nods',
          n: "Back to freezing London. The Earth spins round an axis, and the axis isn't upright. It leans, by twenty three point four degrees. Now watch it go round the Sun. It keeps leaning the same way, towards the same star. It never nods. So look at June. The north happens to lean towards the Sun. In December it's on the other side, leaning just as before, and now the north leans away. So summer in London is winter in Sydney, on the same day, at the same distance.",
          items: [
            { t: 'path', pts: Array.from({ length: 61 }, (_, i) => [480 + 310 * Math.cos(i * PI / 30), 320 + 115 * Math.sin(i * PI / 30)]), col: 'dim', w: 1.8, dash: [5, 7], at: 0 }, sun(480, 320, 1.1, 0),
            earth('480-310*cos(0.5*t)', '320+115*sin(0.5*t)', 1.2, 1, { until: 6 }),
            arrow(480, 190, 528, 112, 'violet', 2.4, 4), txt(542, 118, 'always this way', 'violet', 4, { px: 20 }),
            earth(170, 320, 1.5, 6), arrow(412, 320, 238, 320, 'gold', 4, 7), txt(170, 425, 'June', 'rose', 6, { al: 'c', px: 26 }), txt(170, 458, 'north leans in', 'rose', 7, { al: 'c' }),
            earth(790, 320, 1.5, 8), arrow(548, 320, 724, 320, 'gold', 4, 8), txt(790, 425, 'December', 'blue', 8, { al: 'c', px: 26 }), txt(790, 458, 'north leans away', 'blue', 8.5, { al: 'c' }),
            txt(480, 500, 'June: summer in London, winter in Sydney', 'ink', 9, { al: 'c', px: 22 }) ] },
        { k: 'draw', h: 'A low Sun is a weak Sun',
          n: "Why should leaning matter? Take a torch and point it straight down at a table. You get a small, bright patch. Now hold it low, thirty degrees above the table. It's the same torch and the same light. But it's smeared over twice the ground, so every spot gets half as much. That's all the sine does here. Sine of thirty degrees is a half.",
          items: [
            line(50, 420, 430, 420, 'ink', 3, 0), line(520, 420, 930, 420, 'ink', 3, 3),
            { t: 'path', pts: [[180, 150], [300, 150], [300, 418], [180, 418]], close: true, col: NO, fill: GO, at: 1, dur: 0.4 }, ...[0, 1, 2, 3, 4, 5].map(i => ({ t: 'flow', pts: [[190 + 20 * i, 152], [190 + 20 * i, 416]], speed: 90, n: 5, r: 3.4, col: 'gold', at: 1 })), line(180, 420, 300, 420, 'gold', 9, 2), txt(240, 452, '1 patch', 'gold', 2, { al: 'c', px: 22 }), txt(240, 130, 'straight down', 'dim', 1, { al: 'c' }),
            { t: 'path', pts: [[540, 418], [780, 418], [918, 338], [858, 234]], close: true, col: NO, fill: GO, at: 3, dur: 0.4 }, ...[0, 1, 2, 3, 4, 5].map(i => { const u = (i + 0.5) / 6, gx = 540 + 240 * u, sx = 858 + 60 * u, sy = 234 + 104 * u; return { t: 'flow', pts: [[sx, sy], [gx, 416]], speed: 90, n: Math.max(2, Math.round(Math.hypot(gx - sx, 416 - sy) / 53)), r: 3.4, col: 'gold', at: 3 }; }),
            line(540, 420, 780, 420, 'rose', 9, 5), txt(660, 452, '2 patches: half the light each', 'rose', 5, { al: 'c', px: 22 }), txt(720, 210, 'held low', 'dim', 3, { al: 'c', px: 22 }), { t: 'angle', x: 540, y: 420, r: 62, a0: 0, a1: PI / 6, col: 'ink', at: 3 }, txt(614, 398, '$30^\\circ$', 'ink', 3, { px: 19 }),
            txt(480, 508, '$\\sin90^\\circ=1\\qquad\\sin30^\\circ=\\tfrac12$', 'lime', 6, { al: 'c', px: 24 }) ] },
        { k: 'draw', h: 'One day in London',
          n: "Now follow the Sun through one whole day. In London in June, it's up for more than sixteen hours, and at noon it stands sixty two degrees high. In December it's up for less than eight, and barely climbs to fifteen. So summer gives you a longer day, and a higher Sun, both at once. And Kuala Lumpur? Twelve hours and a high Sun, all year round. No winter, no summer. Just rain, and less rain.",
          items: [
            { t: 'graph', x: 100, y: 135, w: 500, h: 330, xr: [0, 24], yr: [0, 90], grid: true, xt: [[6, '6 am'], [12, 'noon'], [18, '6 pm'], [24, '']], yt: [[30, '30°'], [60, '60°'], [90, '90°']], fns: [{ f: day(LON, E), col: 'rose', a: 12 - half(LON, E), b: 12 + half(LON, E), fill: 'rgba(246,165,138,.16)' }], trace: { x: '4+16*(0.06*t-floor(0.06*t))' }, at: 1, dur: 2.5 },
            { t: 'graph', x: 100, y: 135, w: 500, h: 330, xr: [0, 24], yr: [0, 90], fns: [{ f: day(LON, -E), col: 'blue', a: 12 - half(LON, -E), b: 12 + half(LON, -E), fill: 'rgba(140,200,255,.30)' }], trace: { x: '8.3+7.4*(0.06*t-floor(0.06*t))' }, at: 2, dur: 2 },
            { t: 'graph', x: 100, y: 135, w: 500, h: 330, xr: [0, 24], yr: [0, 90], fns: [{ f: day(KL, E), col: 'green', a: 12 - half(KL, E), b: 12 + half(KL, E), dash: [9, 7] }], at: 5, dur: 2 },
            txt(126, 118, 'height of the Sun', 'dim', 1, { px: 18 }), txt(350, 502, 'time of day', 'dim', 1, { al: 'c', px: 18 }),
            txt(635, 185, 'London, June', 'rose', 1, { px: 22 }), txt(635, 215, '$16\\tfrac12$ hours, up to $62^\\circ$', 'rose', 1.5, { px: 19 }), txt(635, 290, 'London, December', 'blue', 2, { px: 22 }), txt(635, 320, '$7\\tfrac34$ hours, up to $15^\\circ$', 'blue', 2.5, { px: 19 }), txt(635, 395, 'Kuala Lumpur', 'green', 5, { px: 22 }), txt(635, 425, '12 hours, up to $70^\\circ$', 'green', 5, { px: 19 }) ] },
        { k: 'calc', h: 'How much stronger is the June Sun?', q: 'London lies $51.5^\\circ$ north of the equator. At noon, how many times as much sunlight does a square metre of ground get in June as in December?',
          qn: 'London lies fifty one and a half degrees north of the equator. At noon, how many times as much light does a square metre of ground get in June as in December? Forget the clouds.',
          fig: [
            line(600, 400, 920, 400, 'ink', 3), txt(760, 430, 'the ground in London', 'dim', null, { al: 'c', px: 18 }), { t: 'circle', x: 640, y: 400, r: 5, col: 'ink', fill: 'ink' },
            { t: 'path', pts: [[640, 400], [640 + 270 * Math.cos(61.9 * D), 400 - 270 * Math.sin(61.9 * D)]], col: 'rose', w: 3, step: 1 }, sun(640 + 270 * Math.cos(61.9 * D), 400 - 270 * Math.sin(61.9 * D), 0.5, null, { step: 1 }), txt(800, 150, 'June $62^\\circ$', 'rose', null, { px: 20, step: 1 }),
            { t: 'path', pts: [[640, 400], [640 + 250 * Math.cos(15.1 * D), 400 - 250 * Math.sin(15.1 * D)]], col: 'blue', w: 3, step: 1 }, sun(640 + 250 * Math.cos(15.1 * D), 400 - 250 * Math.sin(15.1 * D), 0.5, null, { step: 1 }), txt(930, 288, 'December $15^\\circ$', 'blue', null, { px: 20, al: 'r', step: 1 }) ],
          steps: [
            { s: 'No lean: noon Sun at $90^\\circ-51.5^\\circ$ $=38.5^\\circ$', why: 'on the equator it is overhead; every degree north lowers it by one', n: 'Start with no lean. On the equator the noon Sun is straight up, and each degree north lowers it by one. So London gets thirty eight and a half.' },
            { s: 'June: $38.5^\\circ+23.4^\\circ=61.9^\\circ$; December: $38.5^\\circ-23.4^\\circ=15.1^\\circ$', why: 'the lean adds in June and takes away in December', n: 'In June, leaning in adds twenty three point four. In December, leaning out takes it away. Sixty two degrees, and fifteen.' },
            { s: '$\\sin61.9^\\circ=0.88$, $\\;\\sin15.1^\\circ=0.26$', why: 'the torch on the table', n: 'Now the torch. The sine of each gives the share of full light: nought point eight eight, and nought point two six.' },
            { s: '$0.88\\div0.26\\approx3.4$ times as much', why: 'and for twice as many hours', n: 'Divide. At noon in June, every square metre gets more than three times as much, and for twice as many hours. Being five million kilometres further away costs about six percent. Nobody notices.' } ] },
        { k: 'q', q: 'Suppose the Earth\'s axis stood upright. What would happen?',
          o: ['Summer everywhere, all year', 'No seasons, and 12 hours of day everywhere', 'No more day and night', 'The same seasons, but weaker'], c: 1, a: 'No seasons, and 12 hours of day everywhere',
          w: ['Seasons come from the lean, so no lean, no seasons', 'London would be stuck with its March Sun for ever', 'Day and night come from the spin, and it would still spin', 'D is what you get if you think distance does it'],
          an: "No seasons, and twelve hours of day everywhere. London would be stuck in March for ever. Day and night would carry on, because they come from the spin. And if you said the same seasons but weaker, you still have distance in your head." },
        { k: 'tip', more: true, h: 'A planet lying on its side',
          p: 'Uranus leans by $98^\\circ$. Each pole has 42 years of light, then 42 years of night.',
          n: "Want to see leaning taken too far? Uranus is tipped by ninety eight degrees. It rolls round the Sun on its side. So each pole gets forty two years of daylight, and then forty two years of night." },
      ] },

      { t: 'The faces of the Moon', sub: 'Half of it is always lit', s: [
        { k: 'draw', h: 'Walk round a lit ball',
          n: "Now the Moon. The Sun is far off on the left, so it lights the left half of everything. The Moon is a dark ball of rock, and half of it is lit. Always. Now look up from the Earth. When it's on the Sun's side, we face its night: new moon. A week later we see half of the bright half. One more week, and we see all of it: full moon. Then it all goes backwards. Nothing ever covers the Moon. We just see its day, or its night.",
          items: [
            ...[190, 320, 450].map(y => arrow(40, y, 130, y, 'gold', 4, 1)), txt(40, 152, 'sunlight', 'gold', 1, { px: 20 }),
            { t: 'circle', x: 370, y: 320, r: 150, col: 'dim', w: 1.6, dash: [5, 7], at: 2 }, plain(370, 320, 1.05, 0),
            halfLit(220, 320, 21, 2, { until: 5 }), ...TURN.flatMap(([at, until, ph]) => [halfLit(`370-150*cos(${ph})`, `320+150*sin(${ph})`, 21, at, { until }), line(370, 320, `370-126*cos(${ph})`, `320+126*sin(${ph})`, 'violet', 2, at, { dash: [5, 6], dur: 0.1, until })]),
            txt(740, 150, 'what we see', 'violet', 4, { al: 'c', px: 22 }), ball(740, 300, 100, NIGHT, 4), ...TURN.flatMap(([at, until, ph]) => face(740, 300, 98, ph, at, { until })), { t: 'circle', x: 740, y: 300, r: 100, col: 'dim', w: 2, at: 4 },
            txt(740, 440, 'new moon', 'ink', 5, { al: 'c', px: 24, until: 6.3 }), txt(740, 440, 'half moon', 'ink', 6.4, { al: 'c', px: 24, until: 7.4 }), txt(740, 440, 'full moon', 'ink', 7.5, { al: 'c', px: 24, until: 8 }), txt(740, 440, 'and back again', 'ink', 8, { al: 'c', px: 24, until: 9 }), txt(740, 440, 'its day, or its night', 'lime', 9, { al: 'c', px: 24 }), txt(740, 478, 'once round: about a month', 'dim', 5, { al: 'c', px: 18 }) ] },
        { k: 'q', q: 'A film ends with a full moon hanging right next to the setting Sun. What is wrong with it?',
          fig: [{ t: 'rect', x: 590, y: 150, w: 330, h: 190, col: NO, fill: 'rgba(200,110,90,.28)' }, sun(690, 318, 1, null), ball(805, 265, 27, '#f5ecd0'), { t: 'path', pts: [[591, 340], [919, 340], [919, 400], [591, 400]], close: true, col: '#14332a', fill: '#14332a', dur: 0.1 }, line(590, 340, 920, 340, 'green', 3), txt(755, 430, 'the film', 'dim', null, { al: 'c', px: 19 })],
          o: ['Nothing', 'The Moon is never up at sunset', 'A full moon stands opposite the Sun', 'The Moon should be much bigger'], c: 2, a: 'A full moon stands opposite the Sun',
          w: ['To show us its whole bright side, it must be on the far side of us from the Sun', 'Right next to the Sun we see almost only its night: a thin sliver', 'It is often up at sunset: a half moon stands highest then'],
          an: "A full moon stands opposite the Sun. That's the only place where we see all of its bright side. Next to the Sun, it turns its night to us, so you'd get the thinnest sliver, or nothing. Film people do this all the time. You can be unbearable about it from now on." },
        { k: 'draw', h: 'Test it at the next full moon',
          n: "You can test this. Wait for a full moon, and go outside at sunset. Watch the Sun go down. Now turn right round. There it comes, up over the other horizon. It has to, because it's opposite. A growing half moon is a quarter turn from the Sun, so at sunset it stands about as high as it gets.",
          items: [
            { t: 'rect', x: 40, y: 110, w: 880, h: 280, col: NO, fill: 'rgba(60,70,130,.28)', at: 0 }, sun(800, `290+14*${upto(11)}`, 0.95, 1), ball(160, `445-17*${upto(8)}`, 30, '#f5ecd0', 4, { dur: 0.3 }),
            { t: 'art', x: 480, y: 180, at: 6, paths: [{ d: disc(28), fill: NIGHT, col: 'dim', w: 1.4 }, { d: 'M0 -28 A28 28 0 0 1 0 28 Z', fill: 'ink', col: 'ink', w: 1 }] },
            { t: 'path', pts: [[41, 391], [919, 391], [919, 502], [41, 502]], close: true, col: '#14332a', fill: '#14332a', at: 0, dur: 0.1 }, line(40, 390, 920, 390, 'green', 3, 0), { t: 'person', x: 480, y: 372, s: 0.95, col: 'blue', at: 0 },
            txt(775, 420, 'west: the Sun sets', 'gold', 2, { al: 'c' }), txt(195, 420, 'east: full moon rises', 'ink', 4, { al: 'c' }), arrow(440, 470, 300, 470, 'ink', 2.6, 3), arrow(520, 470, 660, 470, 'gold', 2.6, 2), txt(560, 180, 'half moon', 'ink', 6.4, { px: 20 }) ] },
        { k: 'tip', warn: true, h: 'The shadow that isn\'t there', wrong: 'The Moon has phases because the Earth\'s shadow falls on it.', strikeAt: 2,
          p: 'A thin crescent stands close to the Sun in the sky. The Earth\'s shadow points away from the Sun, so it cannot be there.',
          n: "Here's the mistake nearly everybody makes. They say a crescent is the shadow of the Earth. It can't be. A crescent stands close to the Sun in the sky. Our shadow points away from the Sun. It never comes near a crescent." },
      ] },

      { t: 'When shadows do fall', sub: 'Eclipses, and a lucky fit', s: [
        { k: 'draw', h: 'Why not every month?',
          n: "But shadows do fall sometimes. At new moon, the Moon is on the Sun's side of us. So why doesn't its shadow hit us every month? Because the Moon's path leans too, by about five degrees. Most months it passes a little above the line, and its shadow misses us. Or it passes below. About twice a year, they line up. If they do it well, the shadow lands, and for a few minutes, somewhere on Earth, the day goes dark.",
          items: [
            sun(100, 320, 1.15, 0), plain(760, 320, 1.5, 0), line(160, 320, 720, 320, 'dim', 1.6, 1, { dash: [5, 7], until: 6 }),
            line(530, 260, 920, 362, 'ink', 1.8, 3, { dash: [6, 6], until: 5 }), { t: 'path', pts: [[540, 250], [540, 274], [920, 254], [920, 243]], close: true, col: NO, fill: VI, at: 4, dur: 0.3, until: 5 }, halfLit(540, 262, 13, 3, { until: 5 }), txt(540, 220, 'passes above', 'ink', 4, { al: 'c', until: 5 }), txt(880, 218, 'shadow misses', 'violet', 4, { al: 'c', px: 19, until: 5 }), txt(480, 490, 'path leans by $5^\\circ$ (drawn steeper here)', 'dim', 3, { al: 'c', px: 19, until: 6 }),
            line(530, 380, 920, 278, 'ink', 1.8, 5, { dash: [6, 6], until: 6 }), { t: 'path', pts: [[540, 366], [540, 390], [920, 397], [920, 386]], close: true, col: NO, fill: VI, at: 5, dur: 0.3, until: 6 }, halfLit(540, 378, 13, 5, { until: 6 }), txt(540, 420, 'or below', 'ink', 5, { al: 'c', until: 6 }),
            { t: 'path', pts: [[540, 306], [540, 334], [722, 323], [722, 317]], close: true, col: NO, fill: VI, at: 7, dur: 0.3 }, { t: 'path', pts: [[128, 292], [540, 306], [540, 334], [128, 348]], close: true, col: NO, fill: GO, at: 6, dur: 0.4 }, halfLit(540, 320, 14, 6), ball(722, 320, 5, '#0a1410', 7), txt(540, 275, 'in line', 'gold', 6, { al: 'c', px: 24 }), arrow(700, 440, 721, 334, 'violet', 2.4, 7), txt(690, 462, 'total eclipse, here', 'violet', 7, { al: 'c', px: 21 }) ] },
        { k: 'draw', h: 'The lucky fit',
          n: "And how can something so small hide the whole Sun? The Sun is four hundred times as wide as the Moon. But it's also about four hundred times as far away. So in our sky they look the same size. Slide one over the other, and it just fits. There's no reason for that. We got lucky.",
          items: [
            txt(60, 320, 'you', 'blue', 1, { al: 'r', px: 20 }), ball(76, 320, 5, 'blue', 1), line(76, 320, 480, 245, 'dim', 1.6, 1, { dash: [5, 6] }), line(76, 320, 480, 395, 'dim', 1.6, 1, { dash: [5, 6] }),
            ball(480, 320, 75, 'gold', 1), halfLit(184, 320, 20, 2, { flip: true }), { t: 'brace', x1: 76, y1: 425, x2: 184, y2: 425, at: 2 }, txt(130, 450, '1', 'ink', 2, { al: 'c', px: 22 }), { t: 'brace', x1: 76, y1: 480, x2: 480, y2: 480, at: 2 }, txt(278, 505, 'about 400', 'gold', 2, { al: 'c', px: 22 }), txt(480, 215, '400 times as wide', 'gold', 1, { al: 'c', px: 20 }),
            txt(760, 150, 'in our sky', 'violet', 3, { al: 'c', px: 22 }), { t: 'art', x: 760, y: 320, s: 2.3, at: 4, paths: [{ d: Array.from({ length: 10 }, (_, i) => { const a = i * PI / 5, b = a + 0.13; return `M${(39 * Math.cos(a - 0.2)).toFixed(1)} ${(39 * Math.sin(a - 0.2)).toFixed(1)} L${(62 * Math.cos(a)).toFixed(1)} ${(62 * Math.sin(a)).toFixed(1)} L${(39 * Math.cos(b)).toFixed(1)} ${(39 * Math.sin(b)).toFixed(1)} Z`; }).join(' '), fill: 'rgba(240,244,232,.20)', col: NO, w: 1 }] },
            ball(760, 320, 84, 'gold', 3), ball(`590+170*${upto(5.5)}/5.5`, 320, 85.5, '#1c2a25', 4, { col: 'dim', w: 1.6, dur: 0.3 }) ] },
        { k: 'calc', h: 'The last total eclipse', q: 'The Moon moves away from us by $3.8\\,\\text{cm}$ a year. At its nearest it is now about $356{,}000\\,\\text{km}$ away. The Sun, 400 times as wide, is at most $152$ million km away. When will the Moon be too far to cover it, ever?',
          qn: "That luck is running out. The Moon moves away from us, by three point eight centimetres a year. At its nearest it's now three hundred and fifty six thousand kilometres away. The Sun is at most a hundred and fifty two million. When is the last total eclipse?",
          fig: [
            { t: 'circle', x: 755, y: 290, r: 92, col: 'gold', fill: 'gold', w: 1 }, { t: 'circle', x: 755, y: 290, r: '96-24*(0.5-0.5*cos(0.6*t))', col: 'dim', fill: '#1c2a25', w: 1.6 }, txt(755, 425, 'a Moon further away', 'ink', null, { al: 'c', px: 19 }), txt(755, 451, 'leaves a ring of Sun', 'gold', null, { al: 'c', px: 19 }) ],
          steps: [
            { s: 'To fit: $152{,}000{,}000\\div400$ $=380{,}000\\,\\text{km}$', why: '400 times as wide, so at most 400 times nearer', n: 'To cover a Sun four hundred times as wide, the Moon may be at most one four hundredth as far. That gives three hundred and eighty thousand kilometres.' },
            { s: 'To spare: $380{,}000-356{,}000$ $=24{,}000\\,\\text{km}$', why: 'at its nearest it still fits easily', n: "At its nearest it's twenty four thousand kilometres inside that limit. That's what we have to spare." },
            { s: '$24{,}000\\,\\text{km}=2{,}400{,}000{,}000\\,\\text{cm}$', why: '100,000 cm in every km', n: 'In centimetres, that is two thousand four hundred million.' },
            { s: '$\\div\\,3.8\\approx630$ million years', why: 'if it goes on at this speed', n: 'Divide by three point eight. About six hundred million years, if the speed stays the same. So there is no rush, but there is a last one. After that, only rings.' } ] },
        { k: 'q', q: 'On the 1st of the month there was an eclipse of the Sun. When could there be an eclipse of the Moon?',
          o: ['The next night', 'About the 15th', 'A month later', 'Any night that month'], c: 1, a: 'About the 15th',
          w: ['Our shadow can only reach the Moon when it is opposite the Sun: at full moon', 'From new moon to full moon takes two weeks', 'A month later it is new moon again, on the wrong side'],
          an: "About the fifteenth. In an eclipse of the Moon, our shadow falls on it, so it has to be opposite the Sun. That's full moon, two weeks after new moon. A month later it's back on the Sun's side." },
      ] },

      { t: 'Look back from the Moon', sub: 'All of it at once', s: [
        { k: 'xq', ctx: 'You stand on the Moon, in the middle of the side that faces us. At home, people see a new moon.',
          parts: [
            { q: 'What does the Earth look like to you?', m: 2, a: ['B1 The Sun is behind the Moon, so you look at the lit side of the Earth', 'B1 Full Earth'],
              an: "The Sun is behind you, far behind the Moon. So you look straight at the day side of the Earth: a full Earth. It's always the opposite of what they see at home." },
            { q: 'You call home by radio, which goes at the speed of light, $300{,}000\\,\\text{km}$ a second. The Earth is $384{,}000\\,\\text{km}$ away. How long until you hear "hello" back?', qn: 'You call home by radio, which goes at the speed of light, three hundred thousand kilometres a second. The Earth is three hundred and eighty four thousand away. How long until you hear hello back?', m: 2, a: ['M1 There and back: $768{,}000\\,\\text{km}$', 'A1 $768{,}000\\div300{,}000\\approx2.6\\,\\text{s}$'], w: '1.3 s is only one way.',
              an: 'The call goes there and back, so double the distance. Two point six seconds. If you got one point three, you forgot that they have to answer.' },
            { q: 'You wait there for a month. Does the Sun rise and set? Does the Earth?', m: 2, a: ['B1 The Sun does: about two weeks of day, two weeks of night', 'B1 The Earth stays in the same place in the sky'], w: 'So the far side is not a dark side. It has day and night too.',
              an: "The Sun does, with two weeks of day and two weeks of night. The Earth doesn't. The Moon always turns the same side to us, so the Earth hangs in one place. And the far side gets just as much Sun as yours. There's no dark side." } ] },
        { k: 'sum', p: ['Sun a football: Earth a peppercorn, 24 m away', 'A light year is a distance, and everything you see is old', 'Summer: the lean gives a higher Sun and a longer day', 'The phase is how much of the lit half we see', 'An eclipse is a shadow, and mostly it misses'], at: [1, 2, 3, 5, 6],
          n: "So where is the light coming from? From a football, and it lands on a peppercorn twenty four metres away. It takes eight minutes, so you see everything late. In London it falls steeply in June and low in December. That's summer, and winter. It lights half of the Moon, always. And now and then one speck gets in the way of another. Tonight, find the Moon, and point to where the Sun must be." },
      ] },
    ],
  });
})();
