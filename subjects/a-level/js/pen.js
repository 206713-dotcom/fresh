/* Fresh A Level: the pens every subject's drawings (figs/<subject>.js) share. A drawing is a function that returns SVG, 460 wide so its
   words stay readable on a phone. Classes: f0 card, f1 tint, f2 stronger tint, f3 subject colour, g1 second colour (pale), g3 second
   colour, nof no fill; ln thin ink line, la and lb thick lines in the two colours, dash; ld a label's line.
   t text (\n for a new line), p path, o ellipse, r box, lab a label with its line, arrow, rep repeats; text classes: s small, b bold,
   hot second colour, w white. A drawing with an arrow starts with TIP. */
(() => {
  'use strict';
  let no = 0;   // each drawing has its own arrow tip: a tip inside a hidden drawing is not drawn in the others
  const svg = (h, name, body) => `<svg viewBox="0 0 460 ${h}" role="img" aria-label="${name}">${body.replace(/al-tip/g, 'al-tip-' + ++no)}</svg>`;
  const t = (x, y, s, a = 'start', c = '') => String(s).split('\n').map((l, i) => `<text x="${x}" y="${y + i * 16}" text-anchor="${a}"${c ? ` class="${c}"` : ''}>${l}</text>`).join('');
  const p = (d, c) => `<path d="${d}" class="${c}"/>`;
  const o = (x, y, rx, ry, c) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" class="${c}"/>`;
  const r = (x, y, w, h, c, rx = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" class="${c}"/>`;
  // a label and its line: beside the line's end, or ('middle') above or below it, whichever is further from the thing
  const lab = (x1, y1, x2, y2, s, a = 'start') => p(`M${x1} ${y1}L${x2} ${y2}`, 'ld') + (a === 'middle' ? t(x2, y2 < y1 ? y2 - 5 - 16 * (s.split('\n').length - 1) : y2 + 15, s, a) : t(x2 + (a === 'end' ? -4 : 4), y2 + 5, s, a));
  const arrow = (d, c = 'ar') => `<path d="${d}" class="${c}" marker-end="url(#al-tip)"/>`;
  const TIP = '<defs><marker id="al-tip" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path class="tip" d="M0 0L10 5L0 10z"/></marker></defs>';
  const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  window.AL_PEN = { svg, t, p, o, r, lab, arrow, TIP, rep };
})();
