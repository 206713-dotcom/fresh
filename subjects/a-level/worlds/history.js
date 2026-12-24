/* A Level History: another wing of the gallery at night. The site's own paintings hang under their lamps; two late visitors have the
   room to themselves. AS is the green wing, the second year the red one. */
(() => {
  'use strict';
  const { r, p, c, e, l, g, many, rnd, n, lin, rad, put } = AL_KIT;
  // a framed painting under a lamp
  const hang = (html, x, y, w, h, q = 14) => r(x - q + 5, y - q + 8, w + q * 2, h + q * 2, '#000', 3, 'opacity=".34"') + r(x - q, y - q, w + q * 2, h + q * 2, 'url(#hi-f)', 3) + r(x - q + 3.5, y - q + 3.5, w + q * 2 - 7, h + q * 2 - 7, 'none', 2, 'stroke="#ffe9ad" stroke-width="1.6"') + r(x - 4, y - 4, w + 8, h + 8, '#6b4312') + put(html, x, y, w, h, 'preserveAspectRatio="xMidYMid slice"')
    + many(4, i => c(x + (i % 2 ? w + q / 2 : -q / 2), y + (i > 1 ? h + q / 2 : -q / 2), q * .42, '#ffe19a')) + l(`M${x + w / 2} ${y - q - 4}v-12`, '#caa04a', 3) + r(x + w / 2 - w * .2, y - q - 20, w * .4, 7, '#e0b65c', 3) + p(`M${n(x + w * .32)} ${y - q - 13}H${n(x + w * .68)}L${n(x + w * 1.02)} ${y + h + q}H${n(x - w * .02)}Z`, 'url(#hi-l)')
    + r(x + w / 2 - 17, y + h + q + 8, 34, 9, '#d9b45a', 1.5);
  const visitor = (x, y, f, s, more) => g(x, y, s, p('M-10 0L-8 -40H8L10 0H3L0 -26L-3 0Z', '#17131c') + p('M-13 -34C-14 -62 -8 -70 0 -70S14 -62 13 -34Z', f) + c(0, -82, 9.5, '#c08a62') + p('M-10 -82a10 10 0 0 1 20 0c0 5 -2 8 -3 9c-4 2 -10 2 -14 0c-2 -2 -3 -5 -3 -9z', '#2a1a12') + (more || ''));
  window.AL_WORLD = {
    banner: (art, lv) => { const [a, b, d, f] = lv === 'A2' ? ['#5c1f22', '#3a1216', '#7a2c2c', '#24090c'] : ['#1f4f3d', '#12342a', '#2c6a52', '#0a211a'], X = lv === 'A2' ? ['cold-war', 'eastern-europe', 'containment', 'germany', 'compare'] : ['usa', 'revolutions', 'russia', 'civil-war', 'german-unification'];
      return `<defs>${lin('hi-w', [[0, f], [.42, b], [.8, a], [1, b]], '0 0 1 0')}${lin('hi-f', [[0, '#f6d98a'], [.3, '#c8923a'], [.6, '#eec568'], [1, '#8f5f1e']], '0 0 1 1')}${lin('hi-l', [[0, '#fff2c0', .3], [1, '#fff2c0', 0]])}${lin('hi-o', [[0, '#5a3218'], [1, '#2a150a']])}${rad('hi-g', [[0, '#ffe7a8', .34], [1, '#ffe7a8', 0]])}</defs>`
        + r(0, 0, 1600, 330, 'url(#hi-w)') + `<g opacity=".26">${many(28, i => many(5, j => { const x = 30 + i * 60 + (j % 2) * 30, y = 14 + j * 66; return p(`M${x} ${y - 24}C${x + 15} ${y - 10} ${x + 15} ${y + 8} ${x} ${y + 24}C${x - 15} ${y + 8} ${x - 15} ${y - 10} ${x} ${y - 24}Z`, d) + c(x, y, 4, a); }))}</g>` + r(0, 0, 1600, 10, '#d9b45a') + r(0, 10, 1600, 5, '#7d5a22')
        + e(1290, 170, 420, 250, 'url(#hi-g)')
        + hang(art(X[1]), 1130, 66, 316, 212, 19) + hang(art(X[0]), 912, 60, 140, 104, 12) + hang(art(X[2]), 912, 206, 140, 78, 10) + hang(art(X[3]), 1500, 62, 140, 104, 12) + hang(art(X[4]), 1500, 206, 140, 78, 10)
        // panelling, floor, rope, bench and visitors
        + r(0, 312, 1600, 58, '#3d2212') + r(0, 308, 1600, 7, '#8a5a30') + many(24, i => r(14 + i * 68, 322, 54, 38, 'none', 0, 'stroke="#6b4124" stroke-width="3"')) + r(0, 364, 1600, 8, '#24120a') + r(0, 370, 1600, 50, 'url(#hi-o)') + many(16, i => l(`M${i * 130 - 200} 420L${n(i * 100 + 60)} 371`, '#7a4826', 1.5, 'opacity=".5"')) + p('M1090 420L1150 372H1430L1500 420Z', '#ffe7a8', 'opacity=".14"')
        + many(4, i => { const x = 1112 + i * 118; return r(x - 2.5, 344, 5, 50, '#e0b65c') + c(x, 342, 6, '#ffe19a') + e(x, 395, 13, 4, '#b98a34') + (i < 3 ? l(`M${x} 350C${x + 34} 384 ${x + 84} 384 ${x + 118} 350`, '#b52f3a', 6) : ''); })
        + visitor(1236, 412, '#c9553a', 1.02) + visitor(1268, 412, '#e0b24a', .74) + visitor(1008, 410, '#5a6fa8', .95) + r(1488, 386, 96, 10, '#5e1f24', 4) + r(1498, 396, 6, 18, '#24120a') + r(1568, 396, 6, 18, '#24120a'); },
    back: () => r(0, 0, 1200, 300, 'var(--b2)') + `<g opacity=".32">${many(20, i => many(4, j => { const x = 30 + i * 62 + (j % 2) * 31, y = 20 + j * 66; return p(`M${x} ${y - 24}C${x + 15} ${y - 10} ${x + 15} ${y + 8} ${x} ${y + 24}C${x - 15} ${y + 8} ${x - 15} ${y - 10} ${x} ${y - 24}Z`, 'var(--b4)') + c(x, y, 4, 'var(--b2)'); }))}</g>` + c(960, 130, 230, 'var(--b4)', 'opacity=".28"') + r(0, 258, 1200, 42, '#3d2212') + r(0, 254, 1200, 6, '#a06c3a') + many(20, i => r(12 + i * 64, 268, 50, 26, 'none', 0, 'stroke="#6b4124" stroke-width="3"')),
  };
})();
