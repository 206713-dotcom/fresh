/* A Level Design & Technology: the drawing board at night. One bicycle, drawn, measured and made, with the parts it is built from laid
   out round it. The drawings are the site's own. */
(() => {
  'use strict';
  const { r, p, c, e, l, g, many, n, lin, rad, put } = AL_KIT;
  const W = '#bcd6ff';
  const grid = (x, y, w, h, s, o) => `<g opacity="${o}">${l(many(Math.floor(w / s) + 1, i => `M${x + i * s} ${y}V${y + h}`) + many(Math.floor(h / s) + 1, i => `M${x} ${y + i * s}H${x + w}`), W, 1)}</g>`;
  // a dimension: two ends, a line with arrows, its figure
  const dim = (x1, y1, x2, y2, t, dx = 0, dy = -7) => { const v = x1 === x2; return l(`M${x1} ${y1}L${x2} ${y2}` + (v ? `M${x1 - 7} ${y1}h14M${x2 - 7} ${y2}h14M${x1 - 4} ${y1 + 9}L${x1} ${y1}L${x1 + 4} ${y1 + 9}M${x2 - 4} ${y2 - 9}L${x2} ${y2}L${x2 + 4} ${y2 - 9}` : `M${x1} ${y1 - 7}v14M${x2} ${y2 - 7}v14M${x1 + 9} ${y1 - 4}L${x1} ${y1}L${x1 + 9} ${y1 + 4}M${x2 - 9} ${y2 - 4}L${x2} ${y2}L${x2 - 9} ${y2 + 4}`), W, 1.7) + `<text x="${(x1 + x2) / 2 + dx}" y="${(y1 + y2) / 2 + dy}" text-anchor="middle" font-family="'JetBrains Mono', ui-monospace, monospace" font-size="15" fill="#e6f0ff">${t}</text>`; };
  window.AL_WORLD = {
    banner: art => `<defs>${lin('dt-s', [[0, '#06123a'], [.5, '#0c2a78'], [1, '#1b49b4']], '0 0 1 .4')}${rad('dt-g', [[0, '#ffdf9a', .75], [.5, '#ffcf80', .22], [1, '#ffcf80', 0]])}${lin('dt-p', [[0, '#f3b63e'], [.5, '#ffd980'], [1, '#c98418']])}</defs>`
      + r(0, 0, 1600, 420, 'url(#dt-s)') + grid(0, 0, 1600, 420, 20, .09) + grid(0, 0, 1600, 420, 100, .2) + e(1240, 190, 470, 300, 'url(#dt-g)')
      // construction lines behind the bicycle
      + `<g opacity=".75">${c(1111, 252, 112, 'none', `stroke="${W}" stroke-width="1.5" stroke-dasharray="7 6"`)}${c(1376, 282, 112, 'none', `stroke="${W}" stroke-width="1.5" stroke-dasharray="7 6"`)}${l('M960 235L1530 299M1111 110V400M1376 140V410', W, 1.3, 'stroke-dasharray="22 5 4 5"')}</g>`
      + put(art('bike'), 936, 24, 600, 384) + dim(1111, 402, 1376, 402, '1020', 0, -8) + dim(948, 60, 948, 340, '935', -26, 4)
      // the parts round it
      + put(art('gears'), 1398, 6, 196, 126) + l('M1412 116L1310 236', W, 1.4, 'stroke-dasharray="5 5"') + c(1310, 236, 4, '#ffd980')
      // a pencil and the edge of a rule
      + g(1470, 372, 1, `<g transform="rotate(-24)">${r(-70, -8, 150, 16, 'url(#dt-p)')}${r(-70, -3, 150, 5, '#fff', 0, 'opacity=".3"')}${p('M80 -8L108 0L80 8Z', '#f3dcb4')}${p('M100 -2.3L108 0L100 2.3Z', '#1b2436')}${r(-84, -8, 15, 16, '#c9d2dc')}${r(-98, -8, 15, 16, '#e2574c', 4)}</g>`),
    back: () => r(0, 0, 1200, 300, 'var(--b2)') + `<g opacity=".17">${l(many(61, i => `M${i * 20} 0V300`) + many(16, i => `M0 ${i * 20}H1200`), '#fff', 1)}</g><g opacity=".3">${l(many(13, i => `M${i * 100} 0V300`) + many(4, i => `M0 ${i * 100}H1200`), '#fff', 1)}</g>` + e(955, 160, 300, 170, 'var(--b4)', 'opacity=".5"')
      + `<g opacity=".75">${l('M640 262H1180M640 254v16M1180 254v16M650 258L640 262L650 266M1170 258L1180 262L1170 266', '#fff', 1.6)}${l('M690 30V240M682 30h16M682 240h16', '#fff', 1.6)}${c(955, 150, 118, 'none', 'stroke="#fff" stroke-width="1.3" stroke-dasharray="7 6"')}${l('M780 150H1130M955 14V286', '#fff', 1.1, 'stroke-dasharray="20 5 4 5"')}</g>`,
  };
})();
