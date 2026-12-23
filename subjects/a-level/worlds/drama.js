/* A Level Drama: on the stage, looking out. The opening of the site is the view from the seats; here the student stands behind the actor in
   the follow spot, with the whole golden house watching. */
(() => {
  'use strict';
  const { r, p, c, e, l, g, many, rnd, n, lin, rad } = AL_KIT;
  const tier = (y, h, x0, x1, bow, i) => { const R = rnd(i), Y = x => y + bow * Math.pow((x - 1190) / 620, 2), N = Math.floor((x1 - x0) / 24);
    return p(`M${x0} ${n(Y(x0) - h)}Q1190 ${n(2 * (y - h) - Y(x0) + h)} ${x1} ${n(Y(x1) - h)}V${n(Y(x1))}Q1190 ${n(2 * y - Y(x0))} ${x0} ${n(Y(x0))}Z`, '#1e0a1c') + many(7, k => { const x = x0 + (k + .5) * (x1 - x0) / 7; return c(n(x), n(Y(x) - h * .62), 40, 'url(#dr-g)'); })
      + many(N, k => { const x = x0 + 10 + k * 24 + R() * 6; return p(`M${n(x - 10)} ${n(Y(x) + 6)}C${n(x - 10)} ${n(Y(x) - 12)} ${n(x + 10)} ${n(Y(x) - 12)} ${n(x + 10)} ${n(Y(x) + 6)}Z`, ['#4a1c38', '#5c2440', '#3a1a44'][k % 3]) + c(n(x), n(Y(x) - 15 - R() * 3), 6.6, ['#a06a48', '#7a4a34', '#c08a66', '#5c3826'][Math.floor(R() * 4)]); })
      + many(48, k => { const w = (x1 - x0) / 48, a = x0 + k * w, b = a + w; return p(`M${n(a)} ${n(Y(a))}L${n(b + .6)} ${n(Y(b))}V${n(Y(b) + 28)}L${n(a)} ${n(Y(a) + 28)}Z`, k % 4 < 2 ? '#8f2338' : '#7a1c30') + p(`M${n(a)} ${n(Y(a))}L${n(b + .6)} ${n(Y(b))}v5L${n(a)} ${n(Y(a) + 5)}Z M${n(a)} ${n(Y(a) + 24)}L${n(b + .6)} ${n(Y(b) + 24)}v4.5L${n(a)} ${n(Y(a) + 28.5)}Z`, '#e8b450') + (k % 4 === 1 ? c(n(b), n(Y(b) + 14.5), 6, '#e8b450') + c(n(b), n(Y(b) + 14.5), 2.8, '#8f5f1e') : ''); }); };
  window.AL_WORLD = {
    banner: () => `<defs>${lin('dr-s', [[0, '#14060f'], [.5, '#3a1026'], [1, '#5c1a30']], '0 0 1 0')}${rad('dr-g', [[0, '#ffcf7a', .62], [1, '#ffcf7a', 0]])}${rad('dr-h', [[0, '#fff1c8', .9], [.3, '#ffdf9a', .4], [1, '#ffcf7a', 0]])}${lin('dr-b', [[0, '#fff6dc', .9], [1, '#fff6dc', .1]])}${lin('dr-c', [[0, '#3f0713'], [.2, '#b01e30'], [.36, '#5c0c1c'], [.56, '#c42a3a'], [.74, '#6b1022'], [.9, '#b5243a'], [1, '#3f0713']], '0 0 1 0')}${lin('dr-f', [[0, '#7a4a2a'], [1, '#2c150c']])}${lin('dr-d', [[0, '#14060f'], [.7, '#14060f', 1], [1, '#14060f', 0]], '0 0 1 0')}</defs>`
      + r(0, 0, 1600, 420, 'url(#dr-s)') + p('M640 0H1600V90C1400 30 980 30 640 110Z', '#6b1f34') + p('M640 0H1600V70C1400 14 980 14 640 90Z', '#8a2b42', 'opacity=".5"')
      + tier(92, 58, 640, 1600, 30, 5) + tier(176, 54, 640, 1600, 22, 23) + tier(256, 50, 640, 1600, 14, 47)
      // the chandelier
      + c(1190, 44, 150, 'url(#dr-h)', 'class="tw2"') + l('M1190 -10V18', '#e8b450', 4) + p('M1140 30C1150 62 1230 62 1240 30Z', '#e8b450') + p('M1156 50C1166 74 1214 74 1224 50Z', '#c98a2c') + many(9, i => { const x = 1142 + i * 12, y = 28 + 10 * Math.sin(i / 8 * Math.PI); return r(x - 1.5, n(y - 14), 3, 12, '#fff8e4') + c(x, n(y - 17), 4, '#fff3b8') + (i % 2 ? l(`M${x} ${n(y + 26)}v9`, '#ffe9b0', 2) : ''); })
      // the stalls: rows of heads down in the dark
      + r(640, 284, 960, 90, '#1e0a1c') + many(3, k => many(34 - k * 5, i => { const s = 1 + k * .3, x = 660 + (i + (k % 2) * .5) * 29 * s, y = 312 + k * 22; return p(`M${n(x - 11 * s)} ${n(y + 16 * s)}C${n(x - 11 * s)} ${n(y - 4)} ${n(x + 11 * s)} ${n(y - 4)} ${n(x + 11 * s)} ${n(y + 16 * s)}Z`, ['#5c2238', '#471a33', '#32122a'][k]) + c(n(x), n(y - 6 * s), n(7 * s), ['#8a5a44', '#6b4236', '#4a2c2a'][k]); }))
      + r(0, 0, 960, 420, 'url(#dr-d)')
      // the edge of the stage, its lights and the boards
      + p('M560 420L650 352H1600V420Z', 'url(#dr-f)') + many(17, i => l(`M${n(690 + i * 58)} 354L${n(612 + i * 66)} 420`, '#1e0d08', 1.8, 'opacity=".55"')) + r(646, 348, 954, 7, '#c98a4c') + many(12, i => { const x = 700 + i * 78; return c(x, 344, 30, 'url(#dr-g)') + p(`M${x - 13} 352a13 13 0 0 1 26 0Z`, '#e8b450') + p(`M${x - 8} 352a8 8 0 0 1 16 0Z`, '#fff3c4'); })
      // the follow spot from the back of the house, and the actor with their back to us
      + `<g class="spot">${p('M1186 20L1078 398H1306L1194 20Z', 'url(#dr-b)', 'opacity=".42"')}</g>` + e(1192, 398, 116, 17, '#fff1c4', 'opacity=".85"') + e(1192, 398, 84, 11, '#fffbe6')
      + g(1192, 400, 1.18, p('M-34 0C-32 -40 -24 -70 -20 -98C-8 -108 8 -108 20 -98C24 -70 32 -40 34 0C18 6 -18 6 -34 0Z', '#3b2a78') + p('M4 4C8 -40 8 -80 6 -105C12 -104 17 -101 20 -98C24 -70 32 -40 34 0C26 3 14 4 4 4Z', '#281a58') + l('M-20 -6C-16 -40 -12 -70 -11 -96M-4 -2V-100', '#5a46a8', 2.4) + p('M-20 -98C-40 -104 -56 -124 -66 -146L-58 -151C-46 -132 -32 -120 -14 -114Z', '#3b2a78') + c(-64, -151, 6, '#8a5434') + p('M20 -98C40 -104 56 -120 68 -138L60 -144C48 -128 32 -118 14 -114Z', '#281a58') + c(66, -143, 6, '#8a5434') + r(-5, -116, 10, 12, '#8a5434') + c(0, -126, 14, '#1b1017') + p('M-14 -128C-16 -106 -10 -104 0 -104S16 -106 14 -128Z', '#1b1017') + p('M-16 -104C-6 -96 6 -96 16 -104L14 -96C6 -90 -6 -90 -14 -96Z', '#e8b450') + l('M-12 -136C-8 -141 4 -142 10 -137', '#ffe9b0', 2.4, 'opacity=".9"'))
      // the curtain, held back at the side
      + p('M1480 -10H1610V420H1524C1540 330 1476 270 1500 200S1500 60 1480 -10Z', 'url(#dr-c)') + p('M1494 210C1520 226 1570 226 1610 214V232C1570 244 1520 242 1496 226Z', '#e8b450') + l('M1512 236V268M1520 238V274M1528 239V266', '#e8b450', 4),
    back: () => r(0, 0, 1200, 300, 'var(--b2)') + many(16, i => p(`M${i * 76} 0C${i * 76 + 20} 90 ${i * 76 - 14} 170 ${i * 76 + 8} 262H${i * 76 + 42}C${i * 76 + 24} 170 ${i * 76 + 56} 90 ${i * 76 + 38} 0Z`, 'var(--b1)', 'opacity=".55"')) + p('M930 -10L800 268H1110L980 -10Z', 'var(--b6)', 'opacity=".22"') + r(0, 258, 1200, 42, '#4a2a1a') + r(0, 256, 1200, 5, '#b07a45') + e(955, 276, 170, 14, '#ffe9b8', 'opacity=".5"'),
  };
})();
