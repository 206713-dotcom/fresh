/* A Level Computer Science: the board with the lid off and the power on. Pulses run along the tracks from part to part. */
(() => {
  'use strict';
  const { r, p, c, e, l, g, many, rnd, n, lin, rad, put } = AL_KIT;
  // a track that runs in the two directions of the board: [x, y] then steps along one way (a) or the other (b)
  const track = (x, y, steps) => { let d = `M${x} ${y}`; for (const [k, v] of steps) { x += v * .866; y += (k === 'a' ? v : -v) * .5; d += `L${n(x)} ${n(y)}`; } return [d, x, y]; };
  const T = [[380, 60, [['a', 300], ['b', 200], ['a', 330]]], [420, 420, [['b', 340], ['a', 120], ['b', 240], ['a', 200]]], [620, -10, [['a', 260], ['b', 90], ['a', 420], ['b', 160]]], [640, 380, [['b', 190], ['a', 150], ['b', 520]]], [900, 440, [['b', 330], ['a', 120], ['b', 330]]], [980, -20, [['a', 210], ['b', 60], ['a', 420]]], [520, 210, [['a', 170], ['b', 330], ['a', 90], ['b', 200]]], [1130, 440, [['b', 560]]], [780, 40, [['a', 90], ['b', 110], ['a', 700]]]];
  const vias = (N, seed, x0, w, col) => { const R = rnd(seed); return many(N, () => { const X = n(x0 + R() * w), Y = n(R() * 420); return e(X, Y, 7, 4, col) + e(X, Y, 3, 1.7, '#04201c'); }); };
  const chip = (x, y, w, h, z, top, a, b) => p(`M${x} ${y - z}L${x + w * .866} ${y + w * .5 - z}L${n(x + (w - h) * .866)} ${n(y + (w + h) * .5 - z)}L${n(x - h * .866)} ${n(y + h * .5 - z)}Z`, top) + p(`M${n(x - h * .866)} ${n(y + h * .5 - z)}L${n(x + (w - h) * .866)} ${n(y + (w + h) * .5 - z)}v${z}L${n(x - h * .866)} ${n(y + h * .5)}Z`, a) + p(`M${n(x + w * .866)} ${n(y + w * .5 - z)}L${n(x + (w - h) * .866)} ${n(y + (w + h) * .5 - z)}v${z}L${n(x + w * .866)} ${n(y + w * .5)}Z`, b);
  window.AL_WORLD = {
    banner: art => `<defs>${lin('cs-d', [[0, '#04191a'], [.55, '#04191a', .82], [1, '#04191a', 0]], '0 0 1 0')}${lin('cs-b', [[0, '#04191a'], [.5, '#07302c'], [1, '#0d4a42']], '0 0 1 .3')}${rad('cs-g', [[0, '#35e0b4', .42], [1, '#35e0b4', 0]])}</defs>`
      + r(0, 0, 1600, 420, 'url(#cs-b)') + e(1290, 220, 460, 260, 'url(#cs-g)')
      // the grid of the board, and its tracks with a pulse in each
      + `<g opacity=".16">${many(38, i => l(`M${i * 60 - 400} 0L${i * 60 + 328} 420M${i * 60 - 400} 420L${i * 60 + 328} 0`, '#57d6b6', 1))}</g>`
      + T.map(([x, y, s], i) => { const [d, X, Y] = track(x, y, s); return l(d, i % 3 ? '#1b7565' : '#8a6a1e', 5) + l(d, i % 3 ? '#2fa58e' : '#c99a35', 1.6) + `<path d="${d}" class="pulse" style="animation-delay:${n(-i * 1.3)}s" fill="none" stroke="${i % 3 ? '#a9ffe4' : '#ffe39a'}" stroke-width="5" stroke-linecap="round" pathLength="100" stroke-dasharray="4 96"/>` + e(n(X), n(Y), 8, 4.6, '#c99a35'); }).join('')
      + vias(26, 21, 700, 880, '#2a8a78') + r(0, 0, 900, 420, 'url(#cs-d)')
      + chip(1010, 322, 60, 34, 12, '#223f46', '#152b31', '#0d1f24') + chip(1120, 372, 40, 26, 10, '#d9a63a', '#a8781c', '#7d5610') + chip(1186, 36, 44, 26, 10, '#223f46', '#152b31', '#0d1f24') + chip(886, 336, 34, 60, 14, '#8d3672', '#662352', '#4a173b') + chip(1560, 236, 40, 40, 14, '#4650ac', '#30388a', '#232a6c')
      + put(art('6'), 872, 4, 262, 190) + put(art('5'), 1352, -28, 260, 188) + put(art('9'), 912, 186, 220, 166)
      + `<g class="tw2">${e(1258, 216, 210, 116, 'url(#cs-g)')}</g>` + put(art('3'), 1068, 76, 364, 268) + put(art('8'), 1376, 186, 256, 196),
    back: () => r(0, 0, 1200, 300, 'var(--b2)') + `<g opacity=".3">${many(30, i => l(`M${i * 60 - 300} 0L${i * 60 + 220} 300M${i * 60 - 300} 300L${i * 60 + 220} 0`, 'var(--b5)', 1))}</g>` + e(950, 165, 330, 170, 'var(--b3)', 'opacity=".8"')
      + [[430, 30, [['a', 240], ['b', 160], ['a', 260], ['b', 200]]], [480, 300, [['b', 260], ['a', 120], ['b', 330]]], [640, -10, [['a', 420], ['b', 90], ['a', 200]]], [760, 310, [['b', 200], ['a', 90], ['b', 330]]], [900, -20, [['a', 330], ['b', 120]]]].map(([x, y, s], i) => { const [d, X, Y] = track(x, y, s); return l(d, 'var(--b1)', 6) + l(d, i % 2 ? '#ffd36e' : 'var(--b6)', 1.8) + e(n(X), n(Y), 8, 4.6, '#ffd36e'); }).join('')
      + many(12, i => { const R = rnd(50 + i), X = n(560 + R() * 620), Y = n(R() * 300); return e(X, Y, 7, 4, 'var(--b6)') + e(X, Y, 3, 1.7, 'var(--b1)'); }),
  };
})();
