/* A Level Music: on the platform itself, behind the players. The hall is dark, the balconies are full, and a line of music runs off the
   stage into the air. The instruments are the site's own drawings. */
(() => {
  'use strict';
  const { r, p, c, e, l, g, many, rnd, n, lin, rad, put } = AL_KIT;
  const heads = (x, y, N, step, seed, f) => { const R = rnd(seed); return many(N, i => c(n(x + i * step + R() * 5), n(y - R() * 4), n(step * .3), f)); };
  const balcony = (x, y, w, i) => r(x, y - 52, w, 52, '#1a1030') + r(x, y - 52, w, 52, 'url(#mu-b)') + heads(x + 12, y - 6, Math.floor((w - 12) / 22), 22, i, '#3a2140') + heads(x + 22, y - 14, Math.floor((w - 24) / 22), 22, i + 9, '#54304a') + r(x - 4, y, w + 8, 26, '#8f2f3a') + r(x - 4, y, w + 8, 5, '#e6b656') + r(x - 4, y + 22, w + 8, 5, '#e6b656') + many(Math.floor(w / 40), k => p(`M${x + 8 + k * 40} ${y + 6}C${x + 14 + k * 40} ${y + 20} ${x + 32 + k * 40} ${y + 20} ${x + 38 + k * 40} ${y + 6}Z`, '#e6b656', 'opacity=".75"')) + many(Math.floor(w / 80), k => c(x + 40 + k * 80, y - 38, 20, 'url(#mu-g)') + c(x + 40 + k * 80, y - 38, 3.5, '#fff3c8'));
  const note = (x, y, s, f, k) => g(x, y, s, k ? e(0, 0, 8, 6, f, 'transform="rotate(-20)"') + e(26, -5, 8, 6, f, 'transform="rotate(-20 26 -5)"') + l('M7 -2V-34M33 -7V-39', f, 2.6) + p('M6 -36L34 -42V-33L6 -27Z', f) : e(0, 0, 8, 6, f, 'transform="rotate(-20)"') + l('M7 -2V-36', f, 2.6) + p('M7 -36C10 -26 22 -26 18 -12C18 -20 12 -22 7 -22Z', f));
  const wave = k => `M770 ${212 + k * 2}C840 ${230 + k * 5} 880 ${128 + k * 11} 980 ${110 + k * 11}S1240 ${200 + k * 9} 1420 ${70 + k * 9}S1580 ${40 + k * 8} 1640 ${50 + k * 8}`;
  window.AL_WORLD = {
    banner: art => `<defs>${lin('mu-s', [[0, '#0a0d2c'], [.55, '#151b52'], [1, '#2b2f7d']], '0 0 1 0')}${lin('mu-b', [[0, '#e0a04a', .1], [1, '#e0a04a', .5]])}${rad('mu-g', [[0, '#ffe2a0', .8], [1, '#ffe2a0', 0]])}${lin('mu-f', [[0, '#d99a55'], [1, '#8a5428']])}${lin('mu-l', [[0, '#fff2c8', .5], [1, '#fff2c8', 0]])}${lin('mu-c', [[0, '#5c1024'], [.3, '#a3243a'], [.5, '#6b142a'], [.75, '#b02c42'], [1, '#5c1024']], '0 0 1 0')}${lin('mu-d', [[0, '#0a0d2c'], [.62, '#0a0d2c', 1], [1, '#0a0d2c', 0]], '0 0 1 0')}</defs>`
      + r(0, 0, 1600, 420, 'url(#mu-s)')
      + balcony(600, 92, 1000, 3) + balcony(600, 184, 1000, 31) + balcony(600, 268, 1000, 57) + r(0, 0, 1000, 420, 'url(#mu-d)')
      // the lights over the platform
      + many(4, i => { const x = 1010 + i * 165; return p(`M${x - 12} 14L${x - 120} 372H${x + 120}L${x + 12} 14Z`, 'url(#mu-l)', 'class="tw2" opacity=".55" style="animation-delay:' + -i * 1.4 + 's"') + r(x - 17, -4, 34, 20, '#0a0d2c', 4) + e(x, 16, 13, 4, '#fff6d8'); })
      // the platform
      + p('M640 420L720 344H1600V420Z', 'url(#mu-f)') + many(14, i => l(`M${n(760 + i * 66)} 345L${n(690 + i * 74)} 420`, '#7a4722', 1.6, 'opacity=".5"')) + p('M720 344H1600V350H714Z', '#f0bd78')
      // the line of music
      + many(5, k => l(wave(k), '#ffe2a0', 2, `opacity="${.85 - k * .05}"`)) + `<g class="float">${note(1006, 124, 1.1, '#fff3cf', 1)}${note(1218, 176, 1.05, '#ffcf6b')}${note(1420, 92, 1.1, '#fff3cf', 1)}</g>${note(1120, 160, 1.05, '#ffcf6b')}${note(886, 184, .85, '#ffcf6b')}${note(1330, 134, .95, '#fff3cf')}`
      + e(1075, 384, 170, 11, '#4a2812', 'opacity=".5"') + e(1400, 384, 200, 11, '#4a2812', 'opacity=".5"') + put(art('harmony'), 916, 194, 330, 198) + put(art('orchestra'), 1204, 158, 390, 234),
    back: () => r(0, 0, 1200, 300, 'var(--b2)') + many(4, i => { const x = 690 + i * 165; return p(`M${x - 10} 0L${x - 100} 262H${x + 100}L${x + 10} 0Z`, 'var(--b5)', 'opacity=".2"'); }) + many(5, k => l(`M420 ${150 + k * 14}C560 ${230 + k * 13} 660 ${20 + k * 14} 800 ${46 + k * 13}S1010 ${150 + k * 11} 1200 ${40 + k * 12}`, 'var(--b6)', 2, 'opacity=".55"')) + note(640, 96, 1.1, 'var(--b6)', 1) + note(560, 176, 1, 'var(--b6)') + note(1130, 92, 1, 'var(--b6)')
      + r(0, 250, 1200, 50, '#c98d4e') + r(0, 250, 1200, 5, '#efbf80') + many(24, i => l(`M${i * 54} 256L${n(i * 60 - 80)} 300`, '#8a5a2c', 1.5, 'opacity=".5"')),
  };
})();
