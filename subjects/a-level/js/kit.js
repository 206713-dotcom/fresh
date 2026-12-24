/* Fresh A Level: what the pictures of each subject's world (worlds/<id>.js) are drawn with, and the frame they stand in.
   A world is window.AL_WORLD = { banner(art, level), back() }.
     banner  the wide picture at the top of the course page: 1600 by 420, words on the calm left half, the main thing at x 1080 to 1560
             (a phone shows only x 950 to 1600). A string of SVG, or [svg, { move, svg }, svg …]: layers, those in objects in a class of their own.
     back    the ground behind a topic's picture: 1200 by 300, painted in var(--b1) (deep) to var(--b6) (light), the topic's own colour.
   art(name) gives the site's own drawings (js/subjects.js); put() stands one in a scene. Everything is still for reduced motion. */
(() => {
  'use strict';
  const at = o => o ? ` ${o}` : '';
  const r = (x, y, w, h, f, rx = 0, o) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"${rx ? ` rx="${rx}"` : ''}${at(o)}/>`;
  const p = (d, f, o) => `<path d="${d}" fill="${f}"${at(o)}/>`;
  const c = (x, y, q, f, o) => `<circle cx="${x}" cy="${y}" r="${q}" fill="${f}"${at(o)}/>`;
  const e = (x, y, a, b, f, o) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"${at(o)}/>`;
  const l = (d, s, w = 3, o) => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${at(o)}/>`;
  const g = (x, y, s, body, o) => `<g transform="translate(${x} ${y})${s === 1 ? '' : ` scale(${Array.isArray(s) ? s.join(' ') : s})`}"${at(o)}>${body}</g>`;
  const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  // the same "random" numbers every time
  const rnd = seed => { const next = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; seed = (seed * 7919 + 101) % 2147483647; next(); next(); return next; };
  const n = v => +v.toFixed(1);
  const lin = (id, stops, d = '0 0 0 1') => { const [a, b, x, y] = d.split(' '); return `<linearGradient id="${id}" x1="${a}" y1="${b}" x2="${x}" y2="${y}">${stops.map(([o, f, q]) => `<stop offset="${o}" stop-color="${f}"${q == null ? '' : ` stop-opacity="${q}"`}/>`).join('')}</linearGradient>`; };
  const rad = (id, stops, d = '.5 .5 .5') => { const [a, b, q] = d.split(' '); return `<radialGradient id="${id}" cx="${a}" cy="${b}" r="${q}">${stops.map(([o, f, k]) => `<stop offset="${o}" stop-color="${f}"${k == null ? '' : ` stop-opacity="${k}"`}/>`).join('')}</radialGradient>`; };
  // one of the site's drawings, standing in a scene
  const put = (html, x, y, w, h, o = '') => { const s = String(html || ''), i = s.indexOf('<svg'); return i < 0 ? '' : s.slice(i, s.lastIndexOf('</svg>') + 6).replace(/^<svg([^>]*)>/, (_, a) => `<svg${a.replace(/\s(x|y|width|height|class|style|role|aria-[a-z]+|preserveAspectRatio)="[^"]*"/g, '')} x="${x}" y="${y}" width="${w}" height="${h}" ${o}>`); };
  const stars = (N, x, y, w, h, seed = 7, f = '#fff') => { const R = rnd(seed); return many(N, i => c(n(x + R() * w), n(y + R() * h), n(.7 + R() * 1.3), f, `class="${i % 4 ? '' : 'tw'}" opacity="${n(.3 + R() * .6)}" style="animation-delay:${n(-R() * 5)}s"`)); };
  const scene = (vb, body, fit = 'xMaxYMax slice') => `<svg viewBox="${vb}" preserveAspectRatio="${fit}" focusable="false" stroke-linejoin="round">${body}</svg>`;
  const banner = (w, art, lv) => [].concat(w.banner(art, lv)).map(x => typeof x === 'string' ? `<div>${scene('0 0 1600 420', x)}</div>` : `<div class="${x.move || ""}">${scene('0 0 1600 420', x.svg)}</div>`).join('');
  const back = (w, fit) => scene('0 0 1200 300', w.back(), fit || 'xMaxYMax slice');
  window.AL_KIT = { r, p, c, e, l, g, many, rnd, n, lin, rad, put, stars, banner, back };
})();
