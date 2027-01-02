// Stars and the Universe, topic 2. Stars. Video lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: cool stars and heat rose, the Sun gold, hot stars and gravity blue, distance violet, results lime.
(function () {
  const PI = Math.PI, NO = 'rgba(0,0,0,0)', RED = '#ff9460', YEL = '#ffe9b0', BLU = '#a9c8ff', DARK = '#050a08';
  const txt = (x, y, s, col, at, e) => ({ t: 'text', x, y, s, col, at, ...e });
  const line = (x1, y1, x2, y2, col, w, at, e) => ({ t: 'line', x1, y1, x2, y2, col, w, at, ...e });
  const arrow = (x1, y1, x2, y2, col, w, at, e) => ({ t: 'arrow', x1, y1, x2, y2, col, w, at, ...e });
  const ball = (x, y, r, col, at, e) => ({ t: 'circle', x, y, r, col, fill: col, w: 1, at, dur: 0.5, ...e });
  const ring = (x, y, r, col, w, at, e) => ({ t: 'circle', x, y, r, col, w, at, ...e });
  const disc = r => `M${-r} 0 A${r} ${r} 0 1 0 ${r} 0 A${r} ${r} 0 1 0 ${-r} 0 Z`;
  const upto = T => `((t+${T}-abs(t-${T}))/2)`;
  const LAND = 'M-14 -16 Q-4 -22 4 -17 Q8 -10 0 -7 Q-3 2 -9 -2 Q-18 -6 -14 -16 Z M4 2 Q14 -2 17 6 Q14 17 7 18 Q1 10 4 2 Z';
  const earth = (x, y, s, at, e) => ({ t: 'art', x, y, s, at, paths: [{ d: disc(26), fill: '#3f7fb8', col: 'blue', w: 2 }, { d: LAND, fill: 'green', col: 'green', w: 1 }], ...e });
  const rnd = (i, k) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };

  // Orion from its stars' places in the sky (degrees): right ascension to the left, declination up
  const OX = ra => 420 - 17.5 * (ra - 83.8), OY = dec => 305 - 17.5 * dec;
  const ORI = { bet: [88.8, 7.4], bel: [81.3, 6.3], ala: [85.2, -1.9], aln: [84.05, -1.2], min: [83, -0.3], sai: [86.9, -9.7], rig: [78.6, -8.2], mei: [83.8, 9.9] };
  const O = k => [OX(ORI[k][0]), OY(ORI[k][1])], join = (a, b, at) => line(...O(a), ...O(b), 'dim', 1.4, at, { dash: [4, 7] });

  // the colours of light by wavelength in nanometres
  const hue = l => { const S = [[400, 110, 60, 190], [440, 70, 80, 235], [490, 60, 200, 225], [520, 80, 215, 90], [580, 245, 225, 80], [610, 245, 150, 60], [660, 225, 60, 50], [700, 150, 30, 35]]; let i = 0; while (i < S.length - 2 && l > S[i + 1][0]) i++; const k = Math.max(0, Math.min(1, (l - S[i][0]) / (S[i + 1][0] - S[i][0]))); return `rgb(${[1, 2, 3].map(j => Math.round(S[i][j] + k * (S[i + 1][j] - S[i][j]))).join(',')})`; };
  // the light of a hot thing, drawn as 48 short lines so that it can slide: T is an expression in t, each curve scaled to the same height
  const LX = l => 110 + 0.4 * l, glowY = (l, T) => { const u = `(2900000/(${T})/${l})`; return `440-250*${u}^5*142.3/(exp(4.965*${u})-1)`; };
  const glow = (T, at, e) => Array.from({ length: 48 }, (_, i) => { const a = 80 + i * 29, b = a + 29; return line(LX(a), glowY(a, T), LX(b), glowY(b, T), 'ink', 3.4, at, { dur: 0.2, ...e }); });
  const strip = (x, y, w, h, a, b, n, at) => Array.from({ length: n }, (_, i) => ({ t: 'rect', x: x + i * w / n, y, w: w / n + 0.6, h, col: NO, fill: hue(a + (i + 0.5) * (b - a) / n), at, dur: 0.3 }));
  const SX = l => 130 + (l - 400) * 2.3, H = [410, 434, 486, 656];

  // a star racing round an unseen mass at (X, Y): a long ellipse, fast when near
  const race = (X, Y, a, e, rot, T, ph, col, at) => { const M = `(${(2 * PI / T).toFixed(4)}*t+${ph})`, E = `(${M}+${e}*sin(${M})+${(e * e / 2).toFixed(4)}*sin(2*${M}))`, b = a * Math.sqrt(1 - e * e), c = Math.cos(rot), s = Math.sin(rot), P = (u, v) => [X + u * c - v * s, Y + u * s + v * c];
    return [{ t: 'path', pts: Array.from({ length: 61 }, (_, i) => P(a * (Math.cos(i * PI / 30) - e), b * Math.sin(i * PI / 30))), col, w: 1.4, dash: [4, 6], at }, { t: 'mover', x: `${X}+${(a * c).toFixed(2)}*(cos(${E})-${e})-${(b * s).toFixed(2)}*sin(${E})`, y: `${Y}+${(a * s).toFixed(2)}*(cos(${E})-${e})+${(b * c).toFixed(2)}*sin(${E})`, r: 7, col, at, trail: 0.9 }]; };

  BVL.add('st-t2', {
    challenge: true,
    title: 'Stars: everything from one dot of light',
    intro: 'A star is a dot, even in a good telescope. From that dot we know how hot it is, how far, how big, what it is made of, when it will die and what it will leave behind. Here is how.',
    chapters: [
      { t: 'One dot of light', sub: 'And a star that would swallow us', s: [
        { k: 'draw', h: 'Two stars in Orion',
          n: "This is Orion. You've probably seen it. Look at the shoulder: a red star, Betelgeuse. And the foot is a blue one, Rigel. Nobody will ever bring you a piece of either. Through your telescope, both are still dots. And yet we know that the red one is a monster. Put it where the Sun is, and we'd be inside it. All that from a dot?",
          items: [
            ...Array.from({ length: 46 }, (_, i) => ball(60 + 840 * rnd(i, 1), 115 + 395 * rnd(i, 2), 1 + 1.1 * rnd(i, 3), 'rgba(240,244,232,.55)', 0)).filter(b => b.x < 640 && !(b.x > 480 && b.y > 410) && !(b.x < 330 && Math.abs(b.y - 176) < 24)),
            join('mei', 'bet', 0), join('mei', 'bel', 0), join('bet', 'ala', 0), join('bel', 'min', 0), join('ala', 'sai', 0), join('min', 'rig', 0), join('ala', 'min', 0), join('sai', 'rig', 0),
            ...['bel', 'ala', 'aln', 'min', 'sai', 'mei'].map(k => ball(...O(k), 5, 'ink', 0)),
            ball(...O('bet'), '9+1.4*sin(5*t)', RED, 0), ball(...O('rig'), '9+1.4*sin(6.1*t)', BLU, 0),
            txt(O('bet')[0] - 24, O('bet')[1], 'Betelgeuse', 'rose', 2, { al: 'r', px: 24 }), txt(O('rig')[0] + 24, O('rig')[1], 'Rigel', 'blue', 3, { px: 24 }),
            ball(770, 265, 105, RED, 6.5, { dur: 1.2 }), ball(770, 265, 3.5, YEL, 7), ring(770, 265, 29, 'blue', 2, 7, { dash: [4, 4] }), txt(770, 330, 'our path', '#10201a', 7, { al: 'c', px: 18 }), txt(770, 402, 'Betelgeuse in the Sun\'s place', 'rose', 7, { al: 'c', px: 20 }) ] },
        { k: 'pts', h: 'The file on a star', p: ['Its colour says how hot it is', 'A tiny jump says how far away', 'Then how big, and made of what', 'Then how long it lives, and what it leaves'], at: [1, 1.5, 2, 3],
          n: "We'll fill in a file on it, one line at a time. First how hot, then how far. Those two give us the size. And once you know how heavy a star is, you know how it dies, and whether it ends as a black hole." },
      ] },

      { t: 'How hot', sub: 'The bathroom tap is wrong', s: [
        { k: 'draw', h: 'Put iron in a fire',
          n: "Put a piece of iron in a fire. First it glows a dull red. Hotter, and it's orange. Hotter still, and it's almost white. If it didn't melt, it would go on to blue. So the tap in your bathroom has it backwards. Red is the coolest glow there is. And it doesn't matter what is glowing, iron or a star.",
          items: [
            ...[[1, 2, '#a8331f'], [2, 3, '#f08a35'], [3, 4, '#fff0cc'], [4, undefined, '#bcd4ff']].map(([at, until, c]) => ({ t: 'rect', x: 90, y: 180, w: 470, h: 46, col: c, fill: c, at, until, dur: 0.5 })), { t: 'rect', x: 90, y: 180, w: 470, h: 46, col: 'dim', fill: '#4a5450', at: 0, until: 1 },
            ...[0, 1, 2, 3, 4].map(i => ({ t: 'art', x: 140 + 95 * i, y: `278+5*sin(7*t+${i})`, s: 0.9, at: 0, paths: [{ d: 'M0 34 Q-26 32 -24 8 Q-22 -8 -8 -18 Q-10 -4 0 -2 Q-4 -26 12 -40 Q10 -22 20 -10 Q30 4 24 18 Q20 34 0 34 Z', fill: 'rose', col: 'gold2', w: 2 }] })),
            ...[['#c2452c', 'red: 1000 K', 1], ['#f08a35', 'orange: 2000 K', 2], ['#fff0cc', 'white: 6000 K', 3], ['#bcd4ff', 'blue: over 10,000 K', 4]].flatMap(([c, s, at], i) => [ball(660, 180 + 52 * i, 17, c, at), txt(692, 180 + 52 * i, s, 'ink', at, { px: 21 })]),
            ball(200, 425, 46, RED, 7), txt(200, 492, '3600 K', 'rose', 7, { al: 'c' }), ball(480, 425, 46, YEL, 7), txt(480, 492, 'the Sun: 5800 K', 'gold', 7, { al: 'c' }), ball(760, 425, 46, BLU, 7), txt(760, 492, '12,000 K', 'blue', 7, { al: 'c' }), txt(96, 138, 'K: degrees above the coldest cold there is', 'dim', 1, { px: 18 }) ] },
        { k: 'draw', h: 'The hump slides towards blue',
          n: "Here's why. A hot thing gives off every colour, but not equally. There's a hump, and it has a top. Now heat it up. The hump slides left, towards the blue. Twice as hot, half the wavelength. So find the top of the hump, and you have the temperature. Two million nine hundred thousand, divided by the top in nanometres. Our Sun peaks at five hundred, right in the middle of what we can see. Our eyes grew up with it.",
          items: [
            ...strip(LX(400), 441, 120, 20, 400, 700, 24, 0), arrow(110, 440, 700, 440, 'axis', 1.8, 0), txt(LX(550), 482, 'what we see', 'dim', 0, { al: 'c', px: 18 }), txt(700, 482, 'wavelength in nm', 'dim', 0, { al: 'r', px: 18 }), txt(112, 128, 'how much light (each drawn equally tall)', 'dim', 1, { px: 18 }),
            ...glow('3000', 1, { until: 3.1 }), ...glow(`3000+6000*${upto(5)}/5`, 3.1, { until: 7 }), ...glow('5800', 7),
            line(LX(967), 190, LX(967), 440, 'rose', 2, 2, { dash: [6, 6], until: 3.1 }), txt(LX(967) + 10, 170, 'top', 'rose', 2, { until: 3.1, px: 22 }), line(LX(500), 190, LX(500), 440, 'gold', 2, 8, { dash: [6, 6] }), txt(LX(500) + 30, 170, '$500\\,\\text{nm}$', 'gold', 8, { px: 22 }),
            txt(725, 200, 'temperature $=$', 'lime', 6, { px: 22 }), txt(725, 262, '$\\dfrac{2\\,900\\,000}{\\text{top in nm}}$', 'lime', 7, { px: 24 }), txt(725, 345, 'Sun: $5800\\,\\text{K}$', 'gold', 8, { px: 22 }) ] },
        { k: 'q', q: 'The light of a star is strongest at $1000\\,\\text{nm}$, just beyond red. How hot is its surface?', qn: 'The light of a star is strongest at one thousand nanometres, just beyond red. How hot is its surface?',
          o: ['$1000\\,\\text{K}$', '$2900\\,\\text{K}$', '$5800\\,\\text{K}$', '$11{,}600\\,\\text{K}$'], c: 1, a: '$2{,}900{,}000\\div1000=2900\\,\\text{K}$',
          w: ['Twice the wavelength of the Sun, so half as hot', '$11{,}600\\,\\text{K}$ is twice as hot: that turns it round', 'It looks red because only the edge of the hump reaches what we see'],
          an: "Two thousand nine hundred. The top sits at twice the wavelength of the Sun's, so the star is half as hot. If you said eleven thousand six hundred, you turned it round: longer waves mean cooler." },
      ] },

      { t: 'How far', sub: 'Your thumb knows', s: [
        { k: 'draw', h: 'Hold up your thumb and blink',
          n: "Line two: how far? You need your thumb. Hold it up, and close one eye. Now swap eyes. Your thumb jumps against the wall. Keep swapping. Now stretch your arm. It still jumps, but less. So the size of the jump tells you the distance. Your brain does that sum all day.",
          items: [
            line(90, 140, 870, 140, 'ink', 4, 0), txt(90, 116, 'the wall', 'dim', 0, { px: 18 }), ...[-80, 80].map(d => ({ t: 'art', x: 480 + d, y: 470, s: 0.75, at: 0, paths: [{ d: 'M-36 0 Q0 -34 36 0 Q0 34 -36 0 Z', fill: '#eef2e6', col: 'ink', w: 2 }, { d: disc(13), fill: 'blue', col: 'blue', w: 1 }] })), txt(600, 490, 'your eyes, from above', 'dim', 0, { px: 18 }),
            { t: 'art', x: 480, y: 330, at: 1, until: 6, paths: [{ d: 'M-13 22 L-13 -8 Q-13 -24 0 -24 Q13 -24 13 -8 L13 22 Z', fill: '#e6bd98', col: 'gold2', w: 2 }] }, line(400, 462, 594, 142, 'violet', 2.4, 2, { until: 3 }), ball(594, 140, 9, 'violet', 2, { until: 3 }),
            line('480-80*sign(sin(2.4*t+3.3))', 462, '480+114*sign(sin(2.4*t+3.3))', 142, 'violet', 2.4, 3, { until: 6, dur: 0.1 }), ball('480+114*sign(sin(2.4*t+3.3))', 140, 9, 'violet', 3, { until: 6, dur: 0.1 }), { t: 'brace', x1: 366, y1: 172, x2: 594, y2: 172, at: 4, until: 6 }, txt(640, 190, 'big jump', 'violet', 4, { until: 6, px: 22 }),
            { t: 'art', x: 480, y: 235, at: 6, paths: [{ d: 'M-13 22 L-13 -8 Q-13 -24 0 -24 Q13 -24 13 -8 L13 22 Z', fill: '#e6bd98', col: 'gold2', w: 2 }] }, line('480-80*sign(sin(2.4*t))', 462, '480+34*sign(sin(2.4*t))', 142, 'violet', 2.4, 6, { dur: 0.1 }), ball('480+34*sign(sin(2.4*t))', 140, 9, 'violet', 6, { dur: 0.1 }), txt(560, 190, 'small jump: further away', 'violet', 7, { px: 22 }) ] },
        { k: 'draw', h: 'The widest pair of eyes we have',
          n: "For a star, your eyes are far too close together. So look in January, and look again in July. The Earth has crossed to the other side of the Sun, three hundred million kilometres away. And a near star has moved a tiny bit against the far ones behind it. Half of that swing is called p. We measure it in arc seconds. One arc second is a coin, seen from five kilometres.",
          items: [
            ...Array.from({ length: 34 }, (_, i) => ball(110 + 740 * rnd(i, 4), 108 + 66 * rnd(i, 5), 1.4 + 1.4 * rnd(i, 6), 'dim', 0)), txt(850, 198, 'far stars', 'dim', 0, { al: 'r', px: 18 }),
            { t: 'path', pts: Array.from({ length: 61 }, (_, i) => [480 + 190 * Math.cos(i * PI / 30), 440 + 38 * Math.sin(i * PI / 30)]), col: 'dim', w: 1.6, dash: [5, 6], at: 1 }, ball(480, 440, 17, 'gold', 1), ball(480, 270, 10, RED, 0), txt(505, 282, 'near star', 'rose', 0, { px: 20 }),
            line('480-190*cos(0.9*t)', '440+38*sin(0.9*t)', '480+144*cos(0.9*t)', '141-29*sin(0.9*t)', 'violet', 2.2, 1, { dur: 0.3 }), earth('480-190*cos(0.9*t)', '440+38*sin(0.9*t)', 0.55, 1), ball('480+144*cos(0.9*t)', '141-29*sin(0.9*t)', 8, RED, 1),
            txt(262, 440, 'January', 'blue', 1, { al: 'r' }), txt(698, 440, 'July', 'blue', 1.5), { t: 'brace', x1: 290, y1: 500, x2: 670, y2: 500, at: 2 }, txt(480, 522, '300 million km', 'ink', 2, { al: 'c', px: 19 }),
            line(480, 270, 290, 440, 'dim', 1.5, 4, { dash: [4, 5] }), line(480, 270, 480, 420, 'dim', 1.5, 4, { dash: [4, 5] }), { t: 'angle', x: 480, y: 270, r: 56, a0: -PI / 2 - Math.atan(190 / 170), a1: -PI / 2, col: 'gold', at: 4 }, txt(437, 340, '$p$', 'gold', 4, { al: 'c', px: 26 }), txt(60, 300, '1 arc second:', 'gold', 6, { px: 20 }), txt(60, 328, 'a coin 5 km away', 'gold', 6, { px: 20 }) ] },
        { k: 'eq', h: 'Small jump, far star', lines: ['\\text{distance in light years}=\\dfrac{3.26}{p}'], box: 0,
          note: '$p$ is half of the whole swing, in arc seconds. Half the $p$, twice the distance.',
          n: "Divide three point two six by p, and there's your distance. The ancient Greeks looked for this jump, and saw nothing. So either the Earth stands still, they said, or the stars are absurdly far away. Most of them chose the first. It was the second. Nobody measured the jump until 1838." },
        { k: 'calc', h: 'The first star ever measured', q: 'Friedrich Bessel followed a faint star in the Swan. In half a year it swings by about $0.58$ arc seconds and back again in the next half. How far away is it?',
          qn: 'That was Friedrich Bessel, and he chose a faint star in the Swan. From one side to the other, it swings by nought point five eight arc seconds. How far away is it?',
          fig: [ line(580, 180, 930, 180, 'dim', 2), ball('755+90*cos(0.8*t)', 180, 9, RED), { t: 'brace', x1: 665, y1: 214, x2: 845, y2: 214 }, txt(755, 242, '0.58', 'rose', null, { al: 'c', px: 24 }), line(755, 130, 755, 200, 'gold', 2, null, { dash: [5, 5], step: 0 }), txt(800, 146, '0.29', 'gold', null, { al: 'c', px: 24, step: 0 }), { t: 'chart', x: 640, y: 320, w: 250, h: 110, vals: [4.2, 11], labels: ['next star', 'this one'], cols: ['dim', 'lime'], max: 12, px: 18, step: 2 } ],
          steps: [
            { s: '$p=0.58\\div2=0.29$', why: 'half of the whole swing', n: 'The rule wants half the swing. Nought point two nine. Forget that, and your star ends up at half its distance.' },
            { s: 'distance $=3.26\\div0.29\\approx11$', why: 'the smaller $p$, the further', n: 'Three point two six divided by nought point two nine. About eleven.' },
            { s: '11 light years', why: 'a near neighbour', n: "Eleven light years, and that's a neighbour. The space telescope Gaia did this for more than a billion stars. At best, its eyes could see a hair from a thousand kilometres away." } ] },
        { k: 'q', q: 'Star A swings three times as much as star B. What follows?',
          o: ['A is three times as far away', 'B is three times as far away', 'A is three times as bright', 'A moves three times as fast'], c: 1, a: 'B is three times as far away',
          w: ['Near things jump more, far things less', 'A third of the jump means three times the distance', 'The jump comes from our moving, not from the star\'s'],
          an: "B is three times as far away. Near things jump more. And no, star A isn't racing about. We are the ones who move. The jump is only our own trip round the Sun, seen in a mirror." },
      ] },

      { t: 'How big, and made of what', sub: 'Count the patches', s: [
        { k: 'draw', h: 'Patches of light',
          n: "Now that we know how far away it is, we know how much light it really gives. And that gives its size. Take the Sun as one. A star twice as wide has four times as much surface, so four times the light. But a star that's twice as hot? Every single patch gives sixteen times as much. Two times two times two times two. So heat counts for a lot. And if a star is cool, and bright all the same, it must have an awful lot of patches.",
          items: [
            ball(150, 280, 45, YEL, 2), txt(150, 420, 'the Sun', 'gold', 2, { al: 'c', px: 22 }), txt(150, 456, '1', 'gold', 2, { al: 'c', px: 30 }), ...Array.from({ length: 8 }, (_, i) => { const a = i * PI / 4, k = `(t-floor(t))`; return ball(`150+${Math.cos(a).toFixed(3)}*(52+34*${k})`, `280+${Math.sin(a).toFixed(3)}*(52+34*${k})`, 3, 'gold', 2); }),
            ball(440, 280, 90, YEL, 3), txt(440, 420, 'twice as wide', 'gold', 3, { al: 'c', px: 22 }), txt(440, 456, '4', 'gold', 3, { al: 'c', px: 30 }), ...Array.from({ length: 32 }, (_, i) => { const a = i * PI / 16, k = `(t+${(i % 2) / 2}-floor(t+${(i % 2) / 2}))`; return ball(`440+${Math.cos(a).toFixed(3)}*(97+34*${k})`, `280+${Math.sin(a).toFixed(3)}*(97+34*${k})`, 3, 'gold', 3); }),
            ball(770, 280, 45, BLU, 4), txt(770, 420, 'twice as hot', 'blue', 4, { al: 'c', px: 22 }), txt(770, 456, '$2\\times2\\times2\\times2=16$', 'blue', 5, { al: 'c', px: 26 }), ...Array.from({ length: 128 }, (_, i) => { const a = i * PI / 16 + (i >> 5) * 0.05, ph = ((i >> 5) / 4 + (i % 3) * 0.08).toFixed(2), k = `(t+${ph}-floor(t+${ph}))`; return ball(`770+${Math.cos(a).toFixed(3)}*(52+62*${k})`, `280+${Math.sin(a).toFixed(3)}*(52+62*${k})`, 3, 'blue', 5, { dur: 0.3 }); }),
            txt(480, 510, 'light $=$ width$^2\\times$ heat$^4$, all compared with the Sun', 'lime', 7, { al: 'c', px: 22 }) ] },
        { k: 'calc', h: 'How big is Betelgeuse?', q: 'Betelgeuse has a surface of about $3600\\,\\text{K}$; the Sun $5800\\,\\text{K}$. It gives roughly $100{,}000$ times as much light. How many times as wide is it?',
          qn: "Back to our red monster. Betelgeuse is at about three thousand six hundred kelvin, and the Sun at five thousand eight hundred. But it gives roughly a hundred thousand times as much light. How many times as wide is it?",
          fig: [ ball(750, 290, `121*${upto(4)}/4`, RED, null, { step: 2, dur: 0.1 }), ball(750, 290, 4, YEL), ...[[32, 'blue'], [48, 'ink'], [165, 'gold2']].map(([r, c]) => ring(750, 290, r, c, 2, null, { dash: [5, 5] })), txt(750, 236, 'Earth, Mars', 'ink', null, { al: 'c', px: 18 }), txt(750, 474, 'path of Jupiter', 'gold2', null, { al: 'c', px: 18 }) ],
          steps: [
            { s: 'Each patch: $\\left(\\tfrac{3600}{5800}\\right)^4\\approx0.15$', why: 'cooler, so each patch is dim', n: 'One patch first. It is cooler, so divide the temperatures, and multiply that by itself four times. Each patch gives only nought point one five of a patch on the Sun.' },
            { s: 'Patches: $100{,}000\\div0.15\\approx670{,}000$', why: 'dim patches, so it needs many', n: 'So to give all that light, it needs about six hundred and seventy thousand times as much surface as the Sun.' },
            { s: 'Width: $\\sqrt{670{,}000}\\approx820$', why: 'surface goes with width squared', n: 'Surface goes with the width squared, so take the square root. Eight hundred and twenty Suns, side by side.' },
            { s: 'From the Sun to us: 215 Sun radii', why: '820 is more, so we would be inside', n: 'And how far are we from the Sun? Two hundred and fifteen times its radius. So Betelgeuse would swallow us, and Mars too. It would stop short of Jupiter.' } ] },
        { k: 'q', q: 'Two stars are equally far away. One is blue and looks faint. The other is red and looks bright. Which is bigger?',
          fig: [ball(660, 290, '3+0.5*sin(7*t)', BLU), ball(840, 290, '13+1.2*sin(6*t)', RED), txt(660, 345, 'blue, faint', 'blue', null, { al: 'c', px: 21 }), txt(840, 345, 'red, bright', 'rose', null, { al: 'c', px: 21 }), txt(750, 400, 'same distance', 'dim', null, { al: 'c', px: 19 })],
          o: ['The blue one, because it is hotter', 'The red one', 'They are equally big', 'You cannot tell'], c: 1, a: 'The red one',
          w: ['Red: each patch is dim, yet the star is bright. So it has a great many patches', 'Blue: each patch is fierce, yet it is faint. So it is tiny, perhaps a white dwarf', 'You can tell, because the distance is the same'],
          an: "The red one. Its patches are dim, and it's bright all the same, so it must be huge: a red giant. The blue one has fierce patches, and it's still faint. So it's tiny, perhaps a white dwarf, no bigger than the Earth." },
        { k: 'draw', h: 'A fingerprint in the rainbow',
          n: "Now, what is it made of? Spread the starlight out into a rainbow, and look closely. Some colours are missing. Every element takes out its own set, like a fingerprint. These four belong to hydrogen. In 1925, Cecilia Payne worked out from such lines that stars are almost all hydrogen and helium. The experts said that was impossible, and talked her into writing that it was probably not real. It was.",
          items: [
            ...strip(130, 150, 690, 90, 400, 700, 60, 1), txt(130, 128, 'starlight, spread out', 'dim', 1, { px: 19 }), ...H.map(l => line(SX(l), 152, SX(l), 238, DARK, 5, 2)), ...[[517, 3], [527, 2.4], [589, 3.4], [431, 2.4]].map(([l, w]) => line(SX(l), 152, SX(l), 238, DARK, w, 2.3)), arrow(696, 288, SX(589) + 2, 248, 'ink', 2, 2.3), txt(735, 300, 'missing', 'ink', 2.3),
            { t: 'rect', x: 130, y: 340, w: 690, h: 60, col: 'dim', fill: DARK, at: 4 }, ...H.map(l => line(SX(l), 343, SX(l), 397, hue(l), 6, 4)), txt(130, 424, 'the light of glowing hydrogen', 'dim', 4, { px: 19 }), ...H.map(l => line(SX(l), 246, SX(l), 334, 'lime', 1.8, 4, { dash: [5, 6] })),
            txt(480, 480, 'Cecilia Payne, 1925: almost all hydrogen and helium', 'lime', 5, { al: 'c', px: 23 }) ] },
      ] },

      { t: 'How long it lives', sub: 'The big spender goes first', s: [
        { k: 'draw', h: 'A tug of war that lasts billions of years',
          n: "So why does a ball of hydrogen shine at all? Gravity pulls it together. That makes the middle so hot that hydrogen is squeezed into helium. A bit of mass is lost, and comes out as light. In the Sun, four million tonnes of it, every second. That heat pushes outwards. And as long as the push matches the pull, the star stays as it is.",
          items: [
            ball(320, 315, '128+4*sin(1.6*t)', 'rgba(255,233,176,.30)', 0, { col: 'gold', w: 3 }), ball(320, 315, '40+2*sin(1.6*t)', '#fff6dc', 2),
            ...Array.from({ length: 8 }, (_, i) => { const a = i * PI / 4, c = Math.cos(a).toFixed(4), s = Math.sin(a).toFixed(4); return arrow(`320+${c}*(200-4*sin(1.6*t))`, `315+${s}*(200-4*sin(1.6*t))`, `320+${c}*(142+4*sin(1.6*t))`, `315+${s}*(142+4*sin(1.6*t))`, 'blue', 4, 1); }),
            ...Array.from({ length: 8 }, (_, i) => { const a = i * PI / 4 + PI / 8, c = Math.cos(a).toFixed(4), s = Math.sin(a).toFixed(4); return arrow(`320+${c}*52`, `315+${s}*52`, `320+${c}*(112+4*sin(1.6*t))`, `315+${s}*(112+4*sin(1.6*t))`, 'rose', 4, 5); }),
            txt(600, 170, 'gravity pulls in', 'blue', 1, { px: 24 }), txt(600, 212, 'heat pushes out', 'rose', 5, { px: 24 }), txt(600, 300, '4 hydrogen $\\to$ 1 helium', 'ink', 2, { px: 22 }), txt(600, 336, '$+$ light', 'gold', 3, { px: 22 }), txt(600, 410, '4 million tonnes', 'gold', 4, { px: 22 }), txt(600, 438, 'every second', 'gold', 4, { px: 22 }) ] },
        { k: 'draw', h: 'More fuel, shorter life',
          n: "Now take a star with ten times the fuel of the Sun. Does it live ten times as long? No. It's squeezed so hard that it burns thousands of times faster. Watch the tanks. It's empty after thirty million years. The Sun has hardly begun, and will last ten billion. And a small red star sips so slowly that not one of them has died of old age since the universe began.",
          items: [
            { t: 'chart', x: 90, y: 150, w: 500, h: 290, vals: [0.5, 1, 10], to: [0.5, 1, 0], toAt: 4, labels: ['half a Sun', 'the Sun', '10 Suns'], cols: [RED, YEL, BLU], show: false, max: 10, px: 20, at: 0 }, { t: 'rect', x: 452, y: 150, w: 110, h: 289, col: 'dim', dash: [6, 6], lw: 1.6, at: 4 }, txt(507, 290, 'empty', 'dim', 5, { al: 'c', px: 22 }), txt(90, 124, 'fuel in the tank', 'dim', 0, { px: 19 }),
            ...[[173, 0.4], [340, 0.6], [507, 0.75]].map(([x, s], i) => ({ t: 'art', x, y: `${508 - 18 * s}+3*sin(${5 + 3 * i}*t)`, s, at: i === 2 ? 3 : 0.5, until: i === 2 ? 5 : undefined, paths: [{ d: 'M0 34 Q-26 32 -24 8 Q-22 -8 -8 -18 Q-10 -4 0 -2 Q-4 -26 12 -40 Q10 -22 20 -10 Q30 4 24 18 Q20 34 0 34 Z', fill: 'rose', col: 'gold2', w: 2 }] })),
            txt(622, 180, '10 Suns:', 'blue', 5, { px: 22 }), txt(622, 212, '30 million years', 'blue', 5, { px: 24 }), txt(622, 280, 'the Sun:', 'gold', 6, { px: 22 }), txt(622, 312, '10 billion years', 'gold', 6, { px: 24 }), txt(622, 380, 'half a Sun:', 'rose', 7, { px: 22 }), txt(622, 412, 'over 50 billion years', 'rose', 7, { px: 24 }) ] },
        { k: 'calc', h: 'How old is this family?', q: 'Stars in a cluster are all born together. In one cluster every star heavier than 2 Suns has died. How old is it? Rule of thumb: a star of $m$ Suns lives about $10\\div m^{2.5}$ billion years.',
          qn: "Here's what you can do with that. The stars in a cluster are all born together. In one cluster, every star heavier than two Suns is already dead. How old is the cluster? As a rule of thumb, divide ten billion years by the mass to the power two and a half.",
          fig: [ ...Array.from({ length: 26 }, (_, i) => { const a = i * 2.4, r = 24 * Math.sqrt(i + 0.5); return ball(750 + r * Math.cos(a), 275 + r * Math.sin(a), 5 + 3 * rnd(i, 8), i % 5 === 2 ? RED : i % 2 ? YEL : RED); }), ...[3, 8, 14, 21].map(i => { const a = i * 2.4 + 0.5, r = 24 * Math.sqrt(i + 1); return ring(750 + r * Math.cos(a), 275 + r * Math.sin(a), 12, 'blue', 2, null, { dash: [3, 4] }); }), txt(750, 440, 'rings: the heavy ones, gone', 'blue', null, { al: 'c', px: 19 }) ],
          steps: [
            { s: 'The 2-Sun stars are dying right now', why: 'heavier ones are gone, lighter ones still shine', n: 'The heaviest stars still shining are the clock. Two Suns are just about to go, so the cluster is as old as a two-Sun star can get.' },
            { s: '$2^{2.5}=2\\times2\\times\\sqrt2\\approx5.7$', why: 'twice two, and the root of two for the half', n: 'Two to the power two and a half is two times two times the square root of two. Five point seven.' },
            { s: '$10\\div5.7\\approx1.8$ billion years', why: 'and the small ones will shine on', n: "Ten divided by that is one point eight billion years. You've just dated something nobody could ever touch." } ] },
        { k: 'q', q: 'A star starts out with 4 times the fuel of the Sun. How long does it live, by the same rule?', qn: 'A star starts out with four times the fuel of the Sun. By the same rule, how long does it live?',
          o: ['4 times as long as the Sun', 'Just as long', 'A quarter as long', 'One 32nd as long'], c: 3, a: 'One 32nd as long',
          w: ['$4^{2.5}=4\\times4\\times2=32$', 'That is about 300 million years', 'A forgets how fast it burns; C forgets the power'],
          an: "One thirty second. Four times four times the root of four, which is two. Four times as long would be true if it burned no faster than the Sun. It has four times the money, and spends a hundred and twenty eight times as much." },
      ] },

      { t: 'What it leaves behind', sub: 'Dust, or a hole', s: [
        { k: 'draw', h: 'Three endings',
          n: "When the fuel is gone, gravity wins. What's left depends on how heavy the star was. Up to about eight Suns, it swells to a red giant, then shrinks to a white dwarf as small as the Earth. That's how our Sun ends. Heavier ones explode. The middle is crushed into a neutron star, as wide as a city. And the heaviest often leave a black hole. The rest flies off into space. The iron in your blood was made in stars like that.",
          items: [
            line(330, 120, 330, 470, 'dim', 1.2, 1), line(635, 120, 635, 470, 'dim', 1.2, 1), txt(180, 130, 'up to 8 Suns', 'gold', 2, { al: 'c', px: 23 }), txt(482, 130, '8 to about 20', 'blue', 4, { al: 'c', px: 23 }), txt(790, 130, 'more', 'violet', 6, { al: 'c', px: 23 }),
            ball(180, 235, `24+48*${upto(3)}/3`, RED, 2), arrow(180, 320, 180, 365, 'ink', 2.6, 2.6), ball(180, 390, 9, '#eef4ff', 2.6), txt(180, 430, 'white dwarf', 'ink', 2.6, { al: 'c', px: 21 }), txt(180, 458, 'as small as the Earth', 'dim', 2.6, { al: 'c', px: 18 }),
            ...[[482, 4], [790, 6]].flatMap(([x, at]) => [...Array.from({ length: 14 }, (_, i) => { const a = i * 2 * PI / 14, k = '(0.4*t-floor(0.4*t))'; return ball(`${x}+${Math.cos(a).toFixed(3)}*(20+66*${k})`, `235+${Math.sin(a).toFixed(3)}*(20+66*${k})`, `7-5*${k}`, i % 2 ? 'gold' : 'rose', at, { dur: 0.3 }); }), ball(x, 235, 17, '#fff6dc', at), arrow(x, 320, x, 365, 'ink', 2.6, at + (at === 4 ? 1 : 0.4))]),
            ball(482, 390, 5, 'blue', 5), txt(482, 430, 'neutron star', 'ink', 5, { al: 'c', px: 21 }), txt(482, 458, '20 km wide', 'dim', 5, { al: 'c', px: 18 }), ball(790, 390, 13, DARK, 6.4, { col: 'violet', w: 2.6 }), txt(790, 430, 'black hole', 'ink', 6.4, { al: 'c', px: 21 }), txt(790, 458, 'often', 'dim', 6.4, { al: 'c', px: 18 }),
            txt(480, 506, 'the carbon, oxygen and iron in you: from dead stars', 'lime', 8, { al: 'c', px: 22 }) ] },
        { k: 'draw', h: 'Squeeze until light is too slow',
          n: "What makes a hole black? To leave the Sun for good, you need six hundred and eighteen kilometres a second. Now squeeze the Sun to a quarter of its size. Same mass, but you stand closer to all of it. Now you need twice the speed. Keep squeezing. When the Sun is only three kilometres from middle to edge, you'd need the speed of light. Nothing is faster. So nothing gets out. It isn't the mass that does it. It's how small it is.",
          items: [
            ball(270, 310, 140, YEL, 0, { until: 2 }), ball(270, 310, `140-105*${upto(2.5)}/2.5`, YEL, 2, { until: 5, dur: 0.1 }), ball(270, 310, `35-27*${upto(2.5)}/2.5`, '#fff6dc', 5, { until: 6, dur: 0.1 }), ball(270, 310, 8, DARK, 6, { col: 'violet', w: 3 }),
            arrow(270, 166, 270, 118, 'rose', 4, 1, { until: 2 }), arrow(270, 270, 270, 174, 'rose', 4, 4, { until: 5 }), ...Array.from({ length: 12 }, (_, i) => { const a = i * PI / 6, k = '(0.5*t-floor(0.5*t))'; return ball(`270+${Math.cos(a).toFixed(3)}*(165-150*${k})`, `310+${Math.sin(a).toFixed(3)}*(165-150*${k})`, 3.4, 'gold', 8); }),
            { t: 'rect', x: 500, y: 128, w: 410, h: 296, col: 'dim', at: 1, lw: 1.6 }, txt(530, 155, 'radius', 'dim', 1, { px: 19 }), txt(880, 155, 'speed to get away', 'dim', 1, { al: 'r', px: 19 }), line(510, 180, 900, 180, 'dim', 1.2, 1),
            txt(530, 218, '696,000 km', 'gold', 1, { px: 22 }), txt(880, 218, '618 km/s', 'rose', 1, { al: 'r', px: 22 }), txt(530, 290, '174,000 km', 'gold', 2, { px: 22 }), txt(880, 290, '1236 km/s', 'rose', 4, { al: 'r', px: 22 }), txt(530, 374, '3 km', 'gold', 6, { px: 26 }), txt(880, 374, '300,000 km/s', 'violet', 6, { al: 'r', px: 22 }), txt(886, 448, 'the speed of light', 'violet', 6, { al: 'r', px: 20 }), { t: 'hl', x: 512, y: 344, w: 386, h: 62, at: 6 },
            txt(480, 496, 'not how heavy it is: how small it is', 'lime', 10, { al: 'c', px: 24 }) ] },
        { k: 'q', q: 'Tonight the Sun is swapped for a black hole with the same mass. What happens to the Earth?',
          o: ['It is sucked in', 'It goes on circling as before', 'It flies off into space', 'It spirals slowly inwards'], c: 1, a: 'It goes on circling as before',
          fig: [ ball(750, 285, 7, DARK, null, { col: 'violet', w: 3 }), ring(750, 285, 130, 'dim', 1.6, null, { dash: [5, 6] }), earth('750+130*cos(0.8*t)', '285-130*sin(0.8*t)', 0.7, null) ],
          w: ['Same mass, same distance: exactly the same pull', 'It would be dark and deadly cold, but we would not fall', 'The Sun is too light to do this by itself, so sleep well'],
          an: "It goes on circling as before. Same mass, same distance, same pull. It would be dark, and horribly cold, but we wouldn't fall in. And it won't happen: the Sun is far too light." },
        { k: 'tip', warn: true, h: 'Not a vacuum cleaner', wrong: 'A black hole sucks in everything around it.', strikeAt: 1,
          p: 'From far away it pulls like any star of the same mass. Only close by is it deadly: your feet are pulled harder than your head, and you are drawn out like a noodle.',
          n: "Films love the cosmic vacuum cleaner. It's wrong. From far away, a black hole pulls like any star with the same mass. Close by is another matter. Your feet are pulled harder than your head, and you're drawn out like a noodle. Scientists call it spaghettification, and they mean it." },
        { k: 'draw', h: 'How to see something black',
          n: "So how do you find something you can't see? Watch its neighbours. In the middle of our galaxy, stars race round a point where there's nothing at all. From how fast they go, you can work out what holds them. Four million Suns, and not a glimmer. Then, in 2019, astronomers took a picture of the shadow of an even bigger one, in the galaxy M 87. Our own followed in 2022.",
          items: [
            ...race(400, 320, 215, 0.72, 0.35, 7, 0, 'blue', 2), ...race(400, 320, 150, 0.5, 2.1, 4.6, 1.5, 'gold', 2), ...race(400, 320, 140, 0.6, 3.5, 6, 3, 'rose', 2), txt(660, 170, 'stars racing', 'ink', 2, { px: 23 }), txt(660, 200, 'round nothing', 'ink', 2, { px: 23 }),
            ring(400, 320, 15, 'violet', 3, 4), ball(400, 320, 5, DARK, 4), arrow(640, 306, 424, 318, 'violet', 2.4, 4), txt(660, 292, '4 million Suns', 'violet', 4, { px: 24 }), txt(660, 322, 'that nobody can see', 'violet', 4, { px: 20 }),
            { t: 'circle', x: 765, y: 430, r: 42, col: '#f08a35', w: 15, at: 5 }, ball(765, 430, 32, DARK, 5), txt(828, 430, '2019: M87', 'gold', 5, { px: 19 }) ] },
        { k: 'tip', more: true, h: 'When two of them meet',
          p: 'Two black holes that collide make space itself tremble. First measured in 2015: lengths changed by less than a thousandth of the width of a proton.',
          n: "And when two black holes crash into each other, space itself trembles. In 2015 we felt it for the first time. Every length on Earth changed, by less than a thousandth of the width of a proton." },
      ] },

      { t: 'Fill in a file yourself', sub: 'A star, from four numbers', s: [
        { k: 'xq', ctx: 'An unknown star. Its light is strongest at $290\\,\\text{nm}$. Over the year it swings by $0.2$ arc seconds from side to side. It gives 35 times as much light as the Sun, and weighs 2.5 Suns.',
          ctxn: 'An unknown star. Its light is strongest at two hundred and ninety nanometres. It swings by nought point two arc seconds from side to side. It gives thirty five times as much light as the Sun, and weighs two and a half Suns.',
          parts: [
            { q: 'How hot is it, and what colour?', m: 2, a: ['M1 $2{,}900{,}000\\div290=10{,}000\\,\\text{K}$', 'A1 Hotter than the Sun: blue-white'], an: 'Divide, and you get ten thousand kelvin. Much hotter than the Sun, so it looks blue-white.' },
            { q: 'How far away is it?', m: 2, a: ['M1 $p=0.2\\div2=0.1$', 'A1 $3.26\\div0.1\\approx33$ light years'], w: '16 light years means the whole swing was used.', an: 'Half the swing first: nought point one. So it is about thirty three light years away. Sixteen means you forgot the half.' },
            { q: 'How many times as wide as the Sun is it?', m: 3, a: ['M1 Each patch: $(10{,}000\\div5800)^4\\approx8.8$', 'M1 Surface: $35\\div8.8\\approx4$', 'A1 $\\sqrt4=2$ times as wide'], an: 'Each patch gives eight point eight times as much as on the Sun. Thirty five divided by that is about four Suns of surface. So it is twice as wide.' },
            { q: 'What will be left of it in the end?', m: 1, a: ['B1 A white dwarf: it is under 8 Suns'], an: 'A white dwarf. Two and a half Suns is well under eight, so there is no explosion and no black hole.' } ] },
        { k: 'sum', p: ['Colour: temperature. Blue is hot, red is cool', 'Jump: distance. $3.26\\div p$, with half the swing', 'Light and heat together: size', 'Dark lines: what it is made of', 'Mass: how long it lives and what it leaves', 'A black hole is about being small'], at: [1, 2, 3, 4, 5, 6],
          n: "So here's what one dot can tell you. Its colour says how hot it is. Its jump says how far. Put its light and its heat together, and you have its size. The missing colours say what it's made of. Its mass says how long it lives, and what it leaves. Sometimes that's a black hole, and it's black because it's small. Next clear night, find Orion, and look at the red shoulder. You know more about that dot than anyone did two hundred years ago." },
      ] },
    ],
  });
})();
