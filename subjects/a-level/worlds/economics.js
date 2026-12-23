/* A Level Economics: the harbour town after dark. The bank is lit, the exchange shows its rising line, the market trades by lantern
   light, a ship lies at the quay and the lighthouse sweeps the bay. */
(() => {
  'use strict';
  const { r, p, c, e, l, g, many, rnd, n, lin, rad, stars } = AL_KIT;
  const GOLD = '#ffd36e', LIT = '#ffe3a0', RED = '#e2492b', STONE = '#f4dfb4', S2 = '#d2ad78', S3 = '#9c7550';
  // a dark block with lit windows
  const block = (x, y, w, h, f, f2, cols, rows, seed) => { const R = rnd(seed), dx = (w - 12) / cols, dy = (h - 16) / rows; return r(x, y, w, h, f) + r(x + w * .76, y, w * .24, h, f2) + many(rows, j => many(cols, i => R() < .56 ? r(n(x + 8 + i * dx), n(y + 10 + j * dy), n(dx * .55), n(dy * .5), R() < .3 ? '#8fe0d0' : LIT, 1, `opacity="${n(.55 + R() * .45)}"`) : r(n(x + 8 + i * dx), n(y + 10 + j * dy), n(dx * .55), n(dy * .5), '#0a2f36', 1))); };
  const BOX = [RED, '#f4b731', '#3489b4', '#2f9c83', '#e9efe6', '#7a5fc0'];
  const box = (x, y, w, i) => r(x, y, w, 17, BOX[i % 6]) + r(x + w * .8, y, w * .2, 17, '#04161b', 0, 'opacity=".28"') + many(5, k => r(n(x + 5 + k * (w - 8) / 5), y + 3, 1.6, 11, '#04161b', 0, 'opacity=".25"'));
  const person = (x, y, f, s = 1) => g(x, y, s, p('M-8 0v-21a8 8 0 0 1 16 0V0z', f) + c(0, -36, 7, '#c98a5e') + p('M-7-37a7 7 0 0 1 14 0c-5-3-9-3-14 0z', '#0a1f22'));
  const stall = (x, y, a, b, goods) => r(x + 4, y - 46, 74, 46, '#7a3f1d') + r(x + 6, y - 44, 70, 26, '#ffcf7d') + person(x + 41, y - 14, '#20555c', .82) + r(x, y - 20, 82, 20, '#a2602c') + r(x, y - 20, 82, 4, '#c98544') + many(8, i => c(n(x + 7 + i * 9.7), y - 23, 5, goods[i % goods.length]))
    + many(6, i => p(`M${n(x - 3 + i * 14.7)} ${y - 66}h14.7v19a7.3 7.3 0 0 1 -14.7 0z`, i % 2 ? '#fff4dc' : a)) + p(`M${x - 3} ${y - 66}l8 -12h72l8 12z`, b);
  const bank = (x, y) => {   // 214 wide, standing on y
    const cols = [16, 52, 88, 126, 162, 198];
    return g(x, y, 1, r(-52, -96, 58, 96, '#c9a672') + r(208, -96, 58, 96, '#a98457') + many(2, k => many(2, j => many(3, i => r((k ? 216 : -44) + i * 16, -86 + j * 42, 9, 24, k ? '#ffd98c' : LIT, 4))))
      + r(0, -112, 214, 112, '#8f5f34') + r(0, -112, 214, 112, 'url(#ec-in)') + r(92, -62, 30, 62, '#4a2a16', 2) + r(95, -59, 11, 59, '#7a4a26') + r(108, -59, 11, 59, '#6a3e1e')
      + many(6, i => { const X = cols[i]; return r(X - 9, -108, 18, 108, STONE) + r(X + 2, -108, 7, 108, S2) + r(X - 6, -108, 3, 108, '#fff6dc') + r(X - 12, -114, 24, 8, '#fbeac6') + r(X - 12, -8, 24, 8, S2); })
      + r(-8, -128, 230, 16, STONE) + r(-8, -116, 230, 4, S2) + p('M-14 -128L107 -176L228 -128Z', '#f8e6bf') + p('M12 -132L107 -169L202 -132Z', S2) + c(107, -146, 12, GOLD) + `<text x="107" y="-140.5" text-anchor="middle" font-size="17" font-weight="600" font-family="Jost, sans-serif" fill="#7a4d0c">$</text>`
      + r(62, -204, 90, 34, '#e9cd98') + many(5, i => r(68 + i * 17, -199, 10, 25, LIT, 4)) + p('M56 -204C58 -248 86 -264 107 -264S156 -248 158 -204Z', '#1f8a6b') + p('M107 -264C128 -264 156 -248 158 -204H124C126 -236 118 -256 107 -264Z', '#125c48') + l('M84 -206C84 -236 94 -254 107 -264', '#5fd0ab', 3, 'opacity=".7"') + r(100, -280, 14, 18, '#e9cd98') + l('M107 -280V-316', '#d9c394', 3) + p('M108 -315C120 -320 128 -308 142 -314V-297C128 -292 120 -304 108 -299Z', RED)
      + r(-14, -6, 242, 6, '#fbeac6') + r(-22, 0, 258, 7, S2));
  };
  window.AL_WORLD = {
    banner: () => [
      `<defs>${lin('ec-s', [[0, '#04222b'], [.38, '#0b4550'], [.62, '#2c7a78'], [.8, '#e2a067'], [1, '#ffcf8a']])}${lin('ec-w', [[0, '#b9865c'], [.18, '#1f6a6c'], [1, '#052a33']])}${rad('ec-m', [[0, '#fff3cf', .8], [.3, '#ffe9b0', .3], [1, '#ffe9b0', 0]])}${lin('ec-in', [[0, '#ffd98a', .1], [1, '#ffd98a', .75]])}${lin('ec-b', [[0, '#fff0b8', .8], [1, '#fff0b8', 0]], '1 0 0 0')}${lin('ec-l', [[0, '#04222b', .9], [.6, '#04222b', .55], [1, '#04222b', 0]], '0 0 1 0')}</defs>`
      + r(0, 0, 1600, 340, 'url(#ec-s)') + stars(60, 0, 0, 1600, 170, 5) + c(960, 92, 130, 'url(#ec-m)') + c(960, 92, 34, '#fff3d2') + c(950, 84, 6, '#ecd9a6') + c(970, 102, 4, '#ecd9a6')
      + p('M0 340V292C140 262 260 284 400 262S700 236 860 268S1180 246 1600 262V340Z', '#17545a') + p('M0 340V312C220 296 420 306 640 296S1000 300 1600 292V340Z', '#0f434b')
      + many(11, i => { const R = rnd(40 + i), h = 60 + R() * 96, w = 40 + R() * 26; return block(n(1050 + i * 52), n(336 - h), n(w), n(h), '#11464f', '#0c363e', 3, Math.round(h / 20), 60 + i); })
      + r(0, 0, 900, 420, 'url(#ec-l)')
      // the exchange, with its line
      + block(1448, 96, 92, 244, '#14505a', '#0d3b44', 4, 12, 4) + r(1440, 116, 108, 74, '#06212a', 5) + r(1445, 121, 98, 64, '#0a3540', 3) + l('M1454 172L1470 160L1484 165L1500 146L1514 150L1534 130', GOLD, 4) + many(4, i => r(1454 + i * 22, 176 - i * 3, 12, 5 + i * 3, '#3fb79a', 1)) + r(1488, 74, 12, 24, '#0d3b44') + c(1494, 72, 4, RED, 'class="tw"')
      + bank(1190, 334)
      // the water, with the light on it
      + r(0, 334, 1600, 86, 'url(#ec-w)') + many(34, i => { const R = rnd(90 + i); return r(n(700 + R() * 880), n(346 + R() * 66), n(18 + R() * 46), 2.4, i % 3 ? '#ffd896' : '#7fd0c4', 1.2, `opacity="${n(.2 + R() * .45)}"`); }) + many(7, i => r(n(944 - i * 3), 342 + i * 10, 32 + i * 6, 3, '#fff0c4', 1.5, `opacity="${n(.75 - i * .09)}"`)),
      // the lighthouse and its beam
      { move: 'beam', svg: p('M794 192L34 112V242Z', 'url(#ec-b)', 'opacity=".5"') + p('M794 192L1274 132V224Z', 'url(#ec-b)', 'opacity=".16"') },
      `<g transform="translate(108 34) scale(.98 .9)">${      p('M640 352C652 320 676 312 700 312S756 322 766 352Z', '#0b3239') + p('M684 314L689 196H711L716 314Z', '#f7ead0') + p('M700 196H711L716 314H700Z', '#d3bd97') + p('M687 246L688.4 222H711.8L713.2 246Z M685.2 290L686.4 268H714L715 290Z', RED) + r(682, 190, 36, 7, '#0d2f36', 2) + r(688, 164, 24, 27, '#fff0b8') + r(698, 164, 3, 27, '#0d2f36') + p('M684 165L700 146L716 165Z', RED)}</g>`
      // the ship
      + `<g class="bob" transform="translate(0 0)">${many(3, j => many(8 - j, i => box(872 + i * 33 + j * 16, 320 - j * 18, 31, i * 5 + j * 2)))}${r(838, 268, 30, 70, '#eef3e8')}${r(858, 268, 10, 70, '#c3cdc4')}${many(3, j => r(842, 274 + j * 14, 13, 6, LIT, 1))}${r(846, 250, 9, 20, RED)}${p('M822 338H1164L1144 378H846Z', '#0a2c35')}${p('M822 338H1164L1160 346H827Z', '#e2492b')}${many(9, i => c(872 + i * 30, 358, 2.6, '#ffd896'))}</g>`
      // the quay with the market
      + p('M1148 350H1600V384H1162Z', '#3b2a20') + r(1148, 344, 452, 9, '#6a4c36') + many(12, i => r(1170 + i * 38, 356, 26, 5, '#5a4030', 2)) + many(5, i => r(1186 + i * 96, 384, 12, 36, '#241a16'))
      + stall(1196, 346, RED, '#b5341b', ['#f0603a', '#f4b731']) + stall(1296, 346, '#1f8a6b', '#125640', ['#7ac74f', '#f4b731', '#e2492b']) + stall(1396, 346, '#3489b4', '#1f6488', ['#ffd36e', '#9fd6e8'])
      + l('M1180 268C1230 292 1262 290 1290 274S1370 292 1392 274S1470 292 1496 268', '#20343a', 2) + many(13, i => { const t = i / 12, X = 1184 + t * 308, Y = 270 + [4, 13, 19, 19, 12, 5, 11, 17, 14, 5, 11, 17, 6][i]; return c(n(X), Y + 4, 5, i % 3 ? GOLD : '#ff9d5c', i % 4 ? '' : 'class="tw"'); })
      + person(1284, 346, '#c94f3a') + person(1388, 346, '#e0a92e', .9) + person(1502, 346, '#7a5fc0') + person(1518, 346, '#2f9c83', .72)
      + l('M1552 346V262', '#142e34', 5) + c(1552, 256, 9, LIT) + c(1552, 256, 26, 'url(#ec-m)'),
    ],
    back: () => r(0, 0, 1200, 300, 'var(--b2)') + c(960, 118, 170, 'var(--b3)') + c(960, 118, 118, 'var(--b4)', 'opacity=".5"')
      + many(20, i => { const R = rnd(20 + i), h = 40 + R() * 84, w = 36 + R() * 24, x = n(560 + i * 34); return r(x, n(246 - h), n(w), n(h), i % 2 ? 'var(--b3)' : 'var(--b1)', 0, 'opacity=".75"') + many(Math.floor(h / 18), j => many(3, k => R() < .5 ? r(n(x + 6 + k * w / 3.4), n(254 - h + j * 17), 6, 8, '#ffe3a0', 1, 'opacity=".8"') : '')); })
      + r(0, 244, 1200, 56, 'var(--b1)') + many(16, i => { const R = rnd(70 + i); return r(n(560 + R() * 620), n(256 + R() * 36), n(20 + R() * 50), 2.4, '#ffe3a0', 1.2, 'opacity=".35"'); }),
  };
})();
