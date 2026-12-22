/* Quilio: a picture for every topic, drawn in code. QArt.svg(name) gives one as inline SVG; P holds them all, named by the topic's
   address (igcse-t4) or by the page that uses it (simulations). They are chemistry, so they have to be right: ion sizes, angles, colours of
   indicators and precipitates, which electrode is which. Pictures are 320 × 200 with the light from the top left; a stage's own is 520 × 200.
   The second half of the file puts them on the pages: each page's header, a stage's topics, the practice set and video lists, a lecture's header. */
(function () {
  'use strict';
  const INK = '#0a2440', n = x => +(+x).toFixed(1);
  /* ---------- the kit ---------- */
  const EL = { H: ['#ffffff', '#e8eff7', '#a9bccf'], C: ['#8d9db0', '#4a5a6d', '#232f3e'], O: ['#ff9d90', '#e2493d', '#9c1f1a'], N: ['#8fb2ff', '#3c6be0', '#1c3c98'], Cl: ['#b2ecb4', '#4fb35f', '#23743a'], Na: ['#cdbcff', '#8d6be0', '#53369f'], Br: ['#e39a7d', '#a8452c', '#652012'], S: ['#ffeb9a', '#f0be26', '#a97a08'], F: ['#ddfbd8', '#93dc93', '#4a9b58'], B: ['#ffd9c9', '#f0a58a', '#b0654c'], I: ['#b99ad6', '#6c3f96', '#3c1c5c'], M: ['#eef4fa', '#a9bccd', '#5f7489'], Cu: ['#ffc9a1', '#d47b42', '#8b431a'], Fe: ['#cfd6de', '#7f8c9a', '#47525e'], blue: ['#a8d2ff', '#2f82e0', '#0d4a9b'], sun: ['#ffe0ad', '#f09a2e', '#b0610a'], teal: ['#a4ece2', '#17a898', '#0a665c'], e: ['#fff3c4', '#ffc83d', '#c98a00'] };
  const LIN = { glass: ['0 0 1 0', [['0', '#fff', .75], ['.18', '#fff', .25], ['.8', '#dcecfb', .3], ['1', '#9fc3e6', .55]]], metal: ['0 0 1 0', [['0', '#7d90a4', 1], ['.3', '#eef4f9', 1], ['.62', '#b4c3d1', 1], ['1', '#64788c', 1]]], copper: ['0 0 1 0', [['0', '#93461a', 1], ['.32', '#ffc596', 1], ['.65', '#d1743a', 1], ['1', '#7e3a12', 1]]], graphite: ['0 0 1 0', [['0', '#1f2a37', 1], ['.32', '#77879a', 1], ['.65', '#3c4a5a', 1], ['1', '#151d27', 1]]], cup: ['0 0 1 0', [['0', '#d5dfe9', 1], ['.3', '#ffffff', 1], ['.7', '#eef3f8', 1], ['1', '#b9c8d6', 1]]], brick: ['0 0 1 0', [['0', '#8c4a38', 1], ['.35', '#d98b72', 1], ['.7', '#b9634b', 1], ['1', '#743726', 1]]], hot: ['0 0 0 1', [['0', '#ffd36b', 1], ['.55', '#ff8a2b', 1], ['1', '#d63c16', 1]]], column: ['0 0 0 1', [['0', '#8fc7f5', 1], ['.45', '#ffe1a1', 1], ['1', '#f0713a', 1]]], paper: ['0 0 0 1', [['0', '#ffffff', 1], ['1', '#e9f2fb', 1]]] };
  const DEFS = `<svg id="qaDefs" width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>${Object.entries(EL).map(([k, c]) => `<radialGradient id="qa-${k}" cx=".36" cy=".3" r=".78"><stop offset="0" stop-color="${c[0]}"/><stop offset=".48" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></radialGradient>`).join('')}${Object.entries(LIN).map(([k, g]) => { const v = g[0].split(' '); return `<linearGradient id="qa-${k}" x1="${v[0]}" y1="${v[1]}" x2="${v[2]}" y2="${v[3]}">${g[1].map(s => `<stop offset="${s[0]}" stop-color="${s[1]}" stop-opacity="${s[2]}"/>`).join('')}</linearGradient>`; }).join('')}</defs></svg>`;
  const u = k => `url(#qa-${k})`;
  const b = (x, y, r, el, o) => `<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="${u(el)}"${o ? ` opacity="${o}"` : ''}/>`;
  const p = (d, a) => `<path d="${d}" ${a || ''}/>`;
  const st = (d, c, w, a) => p(d, `fill="none" stroke="${c || INK}" stroke-width="${w || 2}" stroke-linecap="round" stroke-linejoin="round" ${a || ''}`);
  const rc = (x, y, w, h, r, f, a) => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${r || 0}" fill="${f}" ${a || ''}/>`;
  const el = (x, y, rx, ry, f, a) => `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="${f}" ${a || ''}/>`;
  const tx = (x, y, s, px, c, a) => `<text x="${n(x)}" y="${n(y)}" font-size="${px || 20}" fill="${c || INK}" text-anchor="middle" font-family="Jost, sans-serif" font-weight="500" ${a || ''}>${s}</text>`;
  const g = (t, s) => `<g transform="${t}">${s}</g>`;
  const sh = (x, y, rx) => el(x, y, rx, Math.max(3, rx * .1), 'rgba(9,52,104,.16)');
  const HUE = 'var(--hue,#1673dc)';
  const arrow = (x1, y1, x2, y2, c, w) => { const a = Math.atan2(y2 - y1, x2 - x1), h = 9; return st(`M${n(x1)} ${n(y1)}L${n(x2)} ${n(y2)}M${n(x2 - h * Math.cos(a - .5))} ${n(y2 - h * Math.sin(a - .5))}L${n(x2)} ${n(y2)}L${n(x2 - h * Math.cos(a + .5))} ${n(y2 - h * Math.sin(a + .5))}`, c || INK, w || 2.4); };
  const eqm = (x, y, w) => st(`M${x} ${y - 4}h${w}l-9 -7M${x + w} ${y + 4}h-${w}l9 7`, INK, 2.4);
  // atoms [x, y, element, r], bonds [i, j, order]
  function mol(A, B, w) {
    w = w || 5; return (B || []).map(([i, j, o]) => { const a = A[i], c = A[j], dx = c[0] - a[0], dy = c[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, off = o === 2 ? [-4, 4] : o === 3 ? [-6.5, 0, 6.5] : [0], ww = o > 1 ? w * .7 : w;
      return off.map(k => st(`M${n(a[0] + nx * k)} ${n(a[1] + ny * k)}L${n(c[0] + nx * k)} ${n(c[1] + ny * k)}`, '#5d7288', ww) + st(`M${n(a[0] + nx * k - .8)} ${n(a[1] + ny * k - .8)}L${n(c[0] + nx * k - .8)} ${n(c[1] + ny * k - .8)}`, '#c6d4e1', ww * .35)).join(''); }).join('') + A.map(a => b(a[0], a[1], a[3] || { H: 7, C: 11, O: 11.5, N: 11.5, Cl: 14, Br: 16, S: 14 }[a[2]] || 11, a[2])).join('');
  }
  const D = Math.PI / 180, pol = (x, y, r, deg) => [x + r * Math.cos(deg * D), y + r * Math.sin(deg * D)];
  // a molecule built from a list, where 'hs' adds hydrogens to atom i at these angles
  function M(A, B, H, w) { A = A.slice(); B = B.slice(); (H || []).forEach(([i, angs, L]) => angs.forEach(d => { const q = pol(A[i][0], A[i][1], L || 23, d); A.push([q[0], q[1], 'H']); B.push([i, A.length - 1, 1]); })); return mol(A, B, w); }
  const water = (x, y, s, r) => g(`translate(${x} ${y}) rotate(${r || 0}) scale(${s || 1})`, b(-13, 10, 10, 'H') + b(13, 10, 10, 'H') + b(0, 0, 15, 'O'));
  const oxy = (x, y, s, r) => g(`translate(${x} ${y}) rotate(${r || 0}) scale(${s || 1})`, b(-9, 0, 14, 'O') + b(9, 0, 14, 'O'));
  const co2 = (x, y, s, r) => g(`translate(${x} ${y}) rotate(${r || 0}) scale(${s || 1})`, b(-20, 0, 13, 'O') + b(20, 0, 13, 'O') + b(0, 0, 14, 'C'));
  // glassware
  const lipBeaker = (x, y, w, h) => `M${x - 5} ${y}q5 1 5 7V${y + h - 9}q0 9 9 9H${x + w - 9}q9 0 9 -9V${y + 7}q0 -6 5 -7`;
  function beaker(x, y, w, h, c, lv, inside) {
    const ly = y + h * (1 - lv); return sh(x + w / 2, y + h + 2, w * .62) + p(`M${x} ${ly}V${y + h - 9}q0 9 9 9H${x + w - 9}q9 0 9 -9V${ly}z`, `fill="${c}" opacity=".72"`) + (inside || '') + el(x + w / 2, ly, w / 2, 5, c, 'opacity=".55"') + el(x + w / 2, ly, w / 2 - 1, 4, '#fff', 'opacity=".38"') + p(lipBeaker(x, y, w, h) + 'z', `fill="${u('glass')}"`) + st(lipBeaker(x, y, w, h), INK, 2.2) + st(`M${x + 8} ${y + 14}V${y + h - 16}`, '#fff', 3.4, 'opacity=".75"');
  }
  function tube(x, y, w, h, c, lv, o) {   // a test tube, x its left side
    o = o || {}; const r = w / 2, ly = y + h * (1 - lv), body = `M${x} ${ly}V${y + h - r}a${r} ${r} 0 0 0 ${w} 0V${ly}z`, sy = y + h - (o.solid || 0);
    return p(body, `fill="${c}" opacity="${o.o || .8}"`) + (o.solid ? p(`M${x} ${sy}V${y + h - r}a${r} ${r} 0 0 0 ${w} 0V${sy}q-${r} -5 -${w} 0z`, `fill="${o.sc}"`) : '') + (o.in || '') + el(x + r, ly, r, 3, '#fff', 'opacity=".4"') + p(`M${x} ${y}V${y + h - r}a${r} ${r} 0 0 0 ${w} 0V${y}z`, `fill="${u('glass')}"`) + st(`M${x - 3} ${y}h${w + 6}M${x} ${y}V${y + h - r}a${r} ${r} 0 0 0 ${w} 0V${y}`, INK, 2) + st(`M${x + 5} ${y + 10}v${h - r - 18}`, '#fff', 2.6, 'opacity=".75"');
  }
  function conical(x, y, w, h, c, lv, inside) {   // x is the centre
    const nk = w * .15, t = y + h * .34, lw = k => nk + (w / 2 - 6 - nk) * k, k = 1 - lv, ly = t + (h - h * .34 - 6) * k, ax = lw(k);
    const out = `M${x - nk} ${y}V${t}L${x - w / 2 + 3} ${y + h - 9}q-4 9 6 9H${x + w / 2 - 9}q10 0 6 -9L${x + nk} ${t}V${y}`;
    return sh(x, y + h + 2, w * .55) + p(`M${n(x - ax)} ${n(ly)}L${x - w / 2 + 3} ${y + h - 9}q-4 9 6 9H${x + w / 2 - 9}q10 0 6 -9L${n(x + ax)} ${n(ly)}z`, `fill="${c}" opacity=".75"`) + (inside || '') + el(x, ly, ax, 4, '#fff', 'opacity=".45"') + p(out + 'z', `fill="${u('glass')}"`) + st(out, INK, 2.2) + st(`M${x - nk - 4} ${y}h${nk * 2 + 8}`, INK, 2.6) + st(`M${n(x - nk + 2)} ${t + 8}L${n(x - w * .33)} ${y + h - 16}`, '#fff', 3, 'opacity=".8"');
  }
  const flame = (x, y, s, a, c) => g(`translate(${x} ${y}) scale(${s})`, p('M0 0C-17 -8 -15 -30 -5 -44C-4 -34 1 -34 2 -58C16 -40 20 -10 0 0z', `fill="${a}" opacity=".82"`) + p('M0 0C-8 -5 -7 -16 -1 -26C7 -17 9 -5 0 0z', `fill="${c}"`));
  const thermo = (x, y, h, lv, r) => g(`rotate(${r || 0} ${x} ${y + h})`, rc(x - 3.5, y, 7, h, 3.5, '#fff', `stroke="${INK}" stroke-width="1.6"`) + rc(x - 1.2, y + h * (1 - lv), 2.4, h * lv, 1.2, '#d8362c') + `<circle cx="${x}" cy="${y + h}" r="5.5" fill="#d8362c" stroke="${INK}" stroke-width="1.6"/>` + st(Array.from({ length: 5 }, (_, i) => `M${x + 3.5} ${y + 10 + i * h * .15}h4`).join(''), INK, 1.2));
  const stand = (x, y, h) => sh(x + 14, y + h + 2, 44) + rc(x - 22, y + h - 7, 74, 7, 2, '#41566d') + rc(x - 2.5, y, 5, h - 6, 2, u('metal'));
  const axes = (x, y, w, h) => st(`M${x} ${y}V${y + h}H${x + w}`, INK, 2.4) + st(`M${x - 5} ${y + 8}L${x} ${y}l5 8M${x + w - 8} ${y + h - 5}l8 5l-8 5`, INK, 2.2);
  const curve = (f, x0, x1, step) => { let d = ''; for (let x = x0; x <= x1 + .01; x += step || 4) d += (d ? 'L' : 'M') + n(x) + ' ' + n(f(x)); return d; };
  const hex = (x, y, r, a) => Array.from({ length: 6 }, (_, i) => pol(x, y, r, i * 60 + (a === undefined ? -90 : a)));
  const ring = (x, y, r, c, w) => { const H = hex(x, y, r); return p('M' + H.map(q => q.map(n).join(' ')).join('L') + 'z', `fill="#fff" fill-opacity=".55" stroke="${c || INK}" stroke-width="${w || 3}" stroke-linejoin="round"`) + `<circle cx="${x}" cy="${y}" r="${n(r * .58)}" fill="none" stroke="${c || INK}" stroke-width="${(w || 3) * .85}"/>`; };
  const gel = (a, c) => a.map(q => `<circle cx="${q[0]}" cy="${q[1]}" r="${q[2]}" fill="${c || '#fff'}" fill-opacity=".85" stroke="${INK}" stroke-opacity=".35"/>`).join('');
  function salt(ox, oy, a, N, k) {   // sodium chloride: every ion has six neighbours of the other kind; Cl⁻ is nearly twice the size of Na⁺
    const Q = [], X = (i, j, m) => [ox + (i * .9 - m * .52) * a, oy + (-j + i * .22 + m * .36) * a, i * .3 + m * .8 + j * .1]; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) for (let m = 0; m < N; m++) Q.push([i, j, m, ...X(i, j, m)]);
    const L = []; Q.forEach(q => [[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach(d => { const t = [q[0] + d[0], q[1] + d[1], q[2] + d[2]]; if (Math.max(...t) < N) { const e = X(...t); L.push(`M${n(q[3])} ${n(q[4])}L${n(e[0])} ${n(e[1])}`); } }));
    return st(L.join(''), '#6f8aa6', 1.5, 'opacity=".55"') + Q.sort((s, t) => s[5] - t[5]).map(q => (q[0] + q[1] + q[2]) % 2 ? b(q[3], q[4], n(a * .21 * (k || 1)), 'Na') : b(q[3], q[4], n(a * .36 * (k || 1)), 'Cl')).join('');
  }
  const lobe = (x, y, L, w, deg, el1, el2) => g(`translate(${x} ${y}) rotate(${deg})`, p(`M0 0C${L * .3} ${-w} ${L} ${-w} ${L} 0C${L} ${w} ${L * .3} ${w} 0 0z`, `fill="${u(el1)}" opacity=".88"`) + p(`M0 0C${-L * .3} ${-w} ${-L} ${-w} ${-L} 0C${-L} ${w} ${-L * .3} ${w} 0 0z`, `fill="${u(el2)}" opacity=".88"`));
  // the Periodic Table in small: f(period, group) gives a colour
  function table(f, x0, y0, c) {
    c = c || 15; let h = ''; const has = (r, k) => r === 1 ? k === 1 || k === 18 : r < 4 ? k < 3 || k > 12 : true;
    for (let r = 1; r < 8; r++) for (let k = 1; k < 19; k++) if (has(r, k)) h += rc(x0 + (k - 1) * c, y0 + (r - 1) * c, c - 2, c - 2, 2.4, f(r, k)); for (let r = 0; r < 2; r++) for (let k = 3; k < 17; k++) h += rc(x0 + (k - 1) * c, y0 + (7.5 + r) * c, c - 2, c - 2, 2.4, f(8 + r, k)); return h;
  }
  const NONMETAL = (r, k) => k === 18 || (r === 1 && k === 1) || (r === 2 && k > 13) || (r === 3 && k > 14) || (r === 4 && k > 15) || (r === 5 && k > 16) || (r === 6 && k > 16);
  const dish = (x, y, w, c) => p(`M${x} ${y}q2 14 14 14h${w - 28}q12 0 14 -14z`, `fill="${u('glass')}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"`) + (c ? p(`M${x + 12} ${y}q${(w - 24) / 2} -26 ${w - 24} 0z`, `fill="${c}"`) : '');
  const bunsen = (x, y, s) => g(`translate(${x} ${y}) scale(${s || 1})`, sh(0, 2, 34) + p('M-26 0q0 -9 14 -10h24q14 1 14 10z', 'fill="#41566d"') + rc(-6, -58, 12, 50, 2, u('metal')) + rc(-8, -26, 16, 11, 2, '#d1743a') + st('M-26 -3q-24 2 -34 -4', '#e08a2f', 4.5) + p('M0 -58C-15 -68 -14 -92 0 -118C14 -92 15 -68 0 -58z', 'fill="#3f8ff0" opacity=".55"') + p('M0 -58C-7 -64 -7 -76 0 -90C7 -76 7 -64 0 -58z', 'fill="#c8f0ff"'));

  /* ---------- the pictures ---------- */
  const P = {
    /* KS3 */
    'ks3-t1'() {   // solid, liquid, gas
      const box = (x, s) => rc(x, 44, 84, 112, 12, '#fff', 'fill-opacity=".72"') + s + rc(x, 44, 84, 112, 12, u('glass'), `stroke="${INK}" stroke-width="2.2"`); let a = '', c = '', d = '';
      for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) a += b(26 + 10 + k * 18.6 - 4, 146 - r * 18.6, 9.2, 'blue');
      [[126, 146], [145, 147], [164, 145], [183, 147], [193, 129], [134, 129], [154, 128], [174, 129], [144, 111], [166, 111], [187, 111], [126, 112], [158, 94]].forEach(q => { c += b(q[0], q[1], 9.2, 'blue'); });
      [[232, 66], [272, 84], [246, 112], [284, 138], [228, 142]].forEach(q => { d += st(`M${q[0] - 17} ${q[1] - 9}l9 5M${q[0] - 19} ${q[1] - 1}l8 3`, '#7fb4ea', 2); d += b(q[0], q[1], 9.2, 'blue'); });
      return sh(160, 162, 140) + box(18, a) + box(118, c) + box(218, d);
    },
    'ks3-t2': () => sh(160, 172, 120) + g('translate(92 96) scale(2)', b(-13, 12, 11, 'H') + b(14, 12, 11, 'H') + b(0, 0, 17, 'O')) + g('translate(222 62) rotate(-14) scale(1.35)', b(-22, 0, 14, 'O') + b(22, 0, 14, 'O') + b(0, 0, 15, 'C')) + g('translate(196 134) rotate(18) scale(1.25)', b(-9, 0, 14, 'O') + b(10, 0, 14, 'O')) + g('translate(268 140) rotate(-24) scale(1.2)', b(-7, 0, 10, 'H') + b(7, 0, 10, 'H')),
    'ks3-t3'() {   // filtration: the residue stays in the paper, the filtrate drips through
      const sand = [[92, 46, 4], [102, 50, 4.6], [113, 53, 4], [122, 49, 4.4], [108, 43, 4], [97, 54, 4], [116, 60, 4], [106, 62, 4.6]].map(q => `<circle cx="${q[0]}" cy="${q[1]}" r="${q[2]}" fill="#c08a4a"/>`).join('');
      return conical(108, 88, 92, 92, '#8ccbf5', .42) + p('M66 24L108 80L150 24z', 'fill="#fff" fill-opacity=".95"') + p('M80 40H136L108 76z', 'fill="#7fb7e4" opacity=".75"') + sand + st('M62 20L104 78V104l8 6V78L154 20', INK, 2.3) + st('M66 24H150', INK, 1.6) + `<path d="M108 116q-5 8 0 11q5 -3 0 -11z" fill="#4c9fe0"/>`
        + beaker(200, 70, 88, 110, '#d9b98a', .55, [[214, 170], [226, 173], [238, 169], [250, 173], [262, 170], [274, 172], [231, 164], [256, 164]].map(q => `<circle cx="${q[0]}" cy="${q[1]}" r="4.4" fill="#b27a3b"/>`).join('')) + st('M232 28L252 148', '#9fb6cb', 5) + st('M231 28L251 148', '#fff', 1.6);
    },
    'ks3-t4': () => g('translate(52 100)', M([[0, 0, 'C', 15]], [], [[0, [-90, 18, 162, 62], 27]])) + tx(96, 107, '+', 26) + oxy(130, 72, .95, -12) + oxy(134, 130, .95, 14) + arrow(166, 100, 196, 100, HUE, 3) + co2(248, 64, .95, 8) + water(224, 134, 1, 8) + water(282, 126, 1, -14),
    'ks3-t5'() {   // a spirit burner heating water in a can
      return stand(56, 16, 162) + rc(56, 78, 62, 6, 3, '#6d8298') + p('M112 62V112q0 6 6 6H184q6 0 6 -6V62z', `fill="${u('metal')}" stroke="${INK}" stroke-width="2.2"`) + el(151, 62, 39, 7, '#8ccbf5', `stroke="${INK}" stroke-width="2.2"`) + thermo(160, 2, 78, .62, 6) + flame(151, 156, .62, '#ffa62e', '#fff0b8') + sh(151, 180, 34) + p('M147 152h8v10h-8z', 'fill="#e9dcc0"') + p('M128 178V172q0 -10 14 -12h18q14 2 14 12v6z', `fill="${u('glass')}" stroke="${INK}" stroke-width="2"`) + p('M130 176v-6q8 -4 42 0v6z', 'fill="#b08ae8" opacity=".6"') + [214, 236, 258].map((x, i) => st(`M${x} ${104 - i * 6}q9 -9 0 -18t0 -18`, ['#ff9d42', '#ffb566', '#ffd09a'][i], 3.6)).join('');
    },
    'ks3-t6': () => table((r, k) => NONMETAL(r, k) ? '#f0a03c' : '#5fa3e8', 26, 24),
    'ks3-t7'() {   // iron in copper(II) sulfate: copper coats the nail and the blue fades
      const nail = (x, half) => rc(x - 11, 18, 22, 6, 2, u('metal')) + rc(x - 4, 24, 8, 118, 1, u('metal')) + p(`M${x - 4} 142h8l-4 12z`, 'fill="#7d8d9d"') + (half ? rc(x - 5.4, 72, 10.8, 72, 3, u('copper')) + [[-5, 84], [5, 96], [-6, 112], [6, 122], [-5, 136], [5, 80]].map(q => `<circle cx="${x + q[0]}" cy="${q[1]}" r="3.6" fill="#c96f39"/>`).join('') : '');
      return beaker(34, 50, 96, 126, '#2f86e6', .84, nail(82)) + arrow(146, 112, 174, 112, HUE, 3) + beaker(192, 50, 96, 126, '#a9d8e6', .84, nail(240, 1));
    },
    'ks3-t8'() {   // the Earth in section
      const c = [160, 100], sect = (r, f) => p(`M${c[0]} ${c[1]}L${pol(c[0], c[1], r, -62).map(n).join(' ')}A${r} ${r} 0 0 1 ${pol(c[0], c[1], r, 32).map(n).join(' ')}z`, `fill="${f}"`);
      return sh(160, 192, 70) + `<circle cx="160" cy="100" r="84" fill="${u('blue')}"/>` + p('M102 58q20 -26 46 -24q8 14 -8 22q6 14 -10 18q-6 18 -20 10q-14 -6 -8 -26zM92 118q18 -8 34 4q10 14 -2 26q-4 16 -14 14q-20 -16 -18 -44zM150 146q14 -6 22 4q-4 16 -16 14z', 'fill="#5cb878" opacity=".9"') + sect(84, '#7a4a2c') + sect(79, '#e2692c') + sect(46, '#ffae34') + sect(24, '#fff0b0') + st(`M160 100L${pol(160, 100, 84, -62).map(n).join(' ')}M160 100L${pol(160, 100, 84, 32).map(n).join(' ')}`, '#fff', 1.6, 'opacity=".7"') + p('M106 34A84 84 0 0 0 82 70', 'fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".45"');
    },
    /* IGCSE */
    'igcse-t1'() {   // a heating curve, flat while it melts and while it boils
      const dot = (x, y, a) => a.map(q => b(x + q[0], y + q[1], 5.4, 'blue')).join('');
      return axes(40, 18, 262, 158) + st('M42 160L86 128H134L196 66H254L286 34', HUE, 4.5) + dot(92, 158, [[0, 0], [11, 0], [22, 0], [0, -11], [11, -11], [22, -11]]) + dot(184, 142, [[0, 0], [11, 1], [21, -1], [6, -10], [17, -10], [30, 0], [28, -11]]) + dot(214, 34, [[0, 0], [24, -12], [34, 8], [14, 14]]);
    },
    'igcse-t2'() {   // sodium, 2,8,1
      const c = [160, 100], e = (r, a) => b(...pol(c[0], c[1], r, a), 6.5, 'e'), nu = [[0, 0], [9, -5], [-8, -7], [-9, 6], [4, 10], [11, 6], [1, -13], [-3, 14]];
      return [36, 62, 88].map(r => `<circle cx="160" cy="100" r="${r}" fill="#fff" fill-opacity=".22" stroke="${INK}" stroke-opacity=".55" stroke-width="1.8"/>`).join('') + nu.map((q, i) => b(160 + q[0], 100 + q[1], 7.4, i % 2 ? 'M' : 'O')).join('') + [-90, 90].map(a => e(36, a)).join('') + [-96, -84, -6, 6, 84, 96, 174, 186].map(a => e(62, a)).join('') + e(88, -35);
    },
    'igcse-t3': () => sh(160, 186, 96) + p('M70 184q-4 -44 10 -48H240q14 4 10 48z', `fill="${u('cup')}" stroke="${INK}" stroke-width="2.2"`) + rc(108, 148, 104, 28, 6, '#12324f') + tx(160, 169, '12.00 g', 20, '#a8f0d0') + rc(84, 120, 152, 9, 4.5, u('metal'), `stroke="${INK}" stroke-width="1.8"`) + rc(150, 128, 20, 9, 1, '#5b7086') + dish(104, 104, 112) + p('M118 104Q134 72 160 66Q186 72 202 104z', 'fill="#27333f"') + [[134, 95], [148, 84], [164, 78], [176, 90], [186, 98], [156, 96]].map(q => `<circle cx="${q[0]}" cy="${q[1]}" r="3.4" fill="#5d6f80"/>`).join('') + g('translate(248 52)', M([[0, 0, 'C', 15]], [])) + tx(268, 38, '12', 17),
    'igcse-t4'() {   // brine: chlorine at the anode (+), hydrogen at the cathode (−)
      const bub = (x, c) => gel([[x, 130, 3.6], [x + 9, 112, 4.6], [x - 3, 96, 4], [x + 6, 84, 5]], c), ion = (x, y, e, r, s) => b(x, y, r, e) + tx(x, y + 5.6, s, 17, '#fff');
      return st('M126 62V22H147M194 62V22H173', INK, 2.6) + st('M147 8V36M173 14V30', INK, 3.4) + tx(104, 40, '+', 26, '#c6382d') + tx(216, 40, '−', 26, '#0b5fca') + beaker(76, 58, 168, 122, '#a8dcf4', .8, rc(119, 50, 14, 110, 2, u('graphite')) + rc(187, 50, 14, 110, 2, u('graphite')) + bub(106, '#cfee9a') + bub(208) + ion(152, 118, 'Cl', 11, '−') + ion(172, 146, 'Cl', 11, '−') + ion(148, 152, 'Na', 8.5, '+') + b(168, 98, 8.5, 'H') + tx(168, 103.5, '+', 16) + ion(226, 138, 'Na', 8.5, '+'));
    },
    'igcse-t5': () => axes(38, 16, 262, 166) + p('M40 180V104H92C122 104 128 40 156 40C188 40 186 148 220 148H286V180z', `fill="${HUE}" opacity=".12"`) + st('M44 104H92C122 104 128 40 156 40C188 40 186 148 220 148H284', HUE, 4.6) + st('M92 104H156M156 40H214M156 104H262', INK, 1.6, 'stroke-dasharray="4 5" opacity=".6"') + arrow(262, 106, 262, 143, '#cf4338', 3) + arrow(204, 102, 204, 45, '#c77414', 3) + st('M204 100V104', '#c77414', 3) + flame(74, 88, .5, '#ffa62e', '#fff0b8'),
    'igcse-t6'() {   // marble chips and acid, the gas collected in a syringe
      const chips = [[62, 172], [76, 175], [90, 171], [104, 174], [83, 165]].map(q => p(`M${q[0] - 7} ${q[1] + 4}l2 -9l8 -2l5 6l-2 6z`, 'fill="#f4f6f8" stroke="#8aa0b5"')).join('');
      return conical(84, 62, 104, 122, '#d8ecfa', .44, chips + gel([[70, 152, 3], [82, 146, 4], [94, 154, 3], [88, 134, 3.4], [76, 138, 2.8]])) + rc(70, 54, 28, 13, 3, '#8a5a3a') + st('M84 58V30H152', '#5d7288', 6) + st('M84 58V30H152', '#e4eff9', 2.6) + rc(152, 14, 104, 32, 4, '#fff', 'fill-opacity=".6"') + rc(210, 15, 8, 30, 1, '#41566d') + rc(218, 27, 76, 6, 2, u('metal')) + rc(290, 14, 8, 32, 3, '#41566d') + rc(152, 14, 104, 32, 4, u('glass'), `stroke="${INK}" stroke-width="2.2"`) + st('M168 46v-9M182 46v-6M196 46v-9M224 46v-6M238 46v-9', INK, 1.6) + stand(222, 48, 132) + rc(206, 48, 34, 7, 2, '#6d8298');
    },
    'igcse-t7'() {   // universal indicator from acid to alkali
      const c = ['#e03a34', '#f0842b', '#f4d22f', '#53b356', '#2aa19a', '#2f6fd0', '#5b3f9e']; return sh(160, 184, 136) + rc(26, 164, 268, 18, 5, '#c99a63') + rc(26, 164, 268, 6, 3, '#e3bd8b') + c.map((k, i) => tube(38 + i * 36.4, 28, 25, 140, k, .62)).join('') + rc(26, 92, 268, 12, 5, '#d3a670') + rc(26, 92, 268, 4, 2, '#ecca9d');
    },
    'igcse-t8': () => table((r, k) => k === 18 ? '#8a78d6' : k === 17 ? '#54b26a' : k === 1 && r > 1 ? '#e2574c' : r < 8 && k > 2 && k < 13 ? '#f0a83e' : '#a9cdee', 26, 24),
    'igcse-t9'() {   // the blast furnace: charge in at the top, hot air low down, slag on top of the iron
      const shape = 'M128 36L108 128V176H212V128L192 36z', lay = [0, 1, 2, 3].map(i => p(`M${126 - i * 4} ${48 + i * 20}q34 -9 ${68 + i * 8} 0v10q-34 -8 -${68 + i * 8} 0z`, `fill="${i % 2 ? '#8c4a38' : '#2d3743'}"`)).join('');
      return sh(160, 188, 110) + p(shape, `fill="${u('hot')}"`) + lay + rc(110, 156, 100, 9, 0, '#c9a27c') + rc(110, 165, 100, 11, 0, '#ffe08a') + p('M128 36L108 128V176H96V126L118 32zM192 36L212 128V176H224V126L202 32z', `fill="${u('brick')}" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"`) + rc(92, 176, 136, 10, 3, '#41566d') + p('M132 32L146 14H174L188 32z', `fill="${u('metal')}" stroke="${INK}" stroke-width="1.8"`) + arrow(40, 142, 90, 142, '#2f82e0', 5) + arrow(280, 142, 230, 142, '#2f82e0', 5) + st('M224 170L262 180', '#ffb02e', 7) + st('M96 160L62 168', '#a9805c', 7) + p('M246 178h38l-5 14h-28z', `fill="${u('graphite')}"`) + el(265, 179, 18, 4, '#ffc95a') + st('M118 40q-20 -10 -34 -26', '#b9c6d3', 5);
    },
    'igcse-t10'() {
      const cloud = (x, y, s, c) => g(`translate(${x} ${y}) scale(${s})`, p('M-30 10a12 12 0 0 1 4 -23a18 18 0 0 1 34 -4a14 14 0 0 1 18 14a9 9 0 0 1 -3 13z', `fill="${c}"`)), tree = (x, y, s) => g(`translate(${x} ${y}) scale(${s})`, rc(-2.5, 0, 5, 16, 1, '#85603c') + p('M0 -34L18 4H-18z', 'fill="#2f9c69"') + p('M0 -34L0 4H-18z', 'fill="#4db983"'));
      return cloud(86, 40, 1.1, '#fff') + cloud(250, 34, .8, '#e6eef6') + p('M8 128Q90 92 172 122T312 112V188H8z', 'fill="#8dcf9d"') + p('M8 146Q100 118 200 144T312 138V188H8z', 'fill="#58b37d"') + p('M8 170Q80 150 156 168T312 162V188Q160 200 8 188z', 'fill="#4aa3e6"') + st('M30 178q14 -5 28 0M120 182q14 -5 28 0M214 177q14 -5 28 0', '#cfeaff', 2.4) + g('translate(228 74)', rc(0, 28, 62, 40, 2, '#6d8298') + p('M0 28l20 -14v14l20 -14v14l22 -14v14z', 'fill="#4f657c"') + rc(8, -14, 10, 42, 1, u('brick')) + [8, 26, 44].map(x => rc(x, 42, 10, 10, 1, '#ffd980')).join('')) + p('M238 58q-10 -14 2 -22q-6 -14 12 -18q18 -2 16 12q8 8 -4 14q-8 14 -26 14z', 'fill="#9fb0c2" opacity=".85"') + tree(56, 124, 1) + tree(84, 132, .8) + tree(34, 136, .72) + co2(150, 58, .62, 12) + co2(190, 78, .5, -18);
    },
    'igcse-t11'() {   // fractional distillation of petroleum: small molecules off at the cool top
      const out = ['#dff0fb', '#fbe9a8', '#f7cf6b', '#d99a43', '#7d5330'], y = [40, 66, 92, 118, 146]; return sh(150, 188, 90) + p('M112 34Q112 14 148 14T184 34V178H112z', `fill="${u('column')}" stroke="${INK}" stroke-width="2.4"`) + st('M148 14V6H212', '#5d7288', 7) + y.map((v, i) => rc(114, v + 8, 46, 4, 1, '#41566d') + rc(138, v + 8 + (i % 2 ? 0 : 0), 44, 4, 1, '#41566d') + rc(182, v, 58, 9, 3, u('metal')) + `<path d="M252 ${v - 2}q-7 11 0 15q7 -4 0 -15z" fill="${out[i]}" stroke="${INK}" stroke-width="1.6"/>`).join('') + [0, 1, 2, 3, 4].map(i => Array.from({ length: 1 + i }, (_, k) => `<circle cx="${270 + k * 9}" cy="${y[i] + 4 + (k % 2 ? 3 : -3)}" r="5" fill="${u('C')}"/>`).join('')).join('') + rc(118, 164, 60, 13, 2, '#2a1c14') + rc(28, 150, 60, 34, 4, u('brick'), `stroke="${INK}" stroke-width="1.8"`) + flame(58, 182, .48, '#ffa62e', '#fff0b8') + st('M88 162H112', '#2a1c14', 8) + st('M28 162H10', '#2a1c14', 8) + st('M120 26Q124 20 134 18', '#fff', 4, 'opacity=".6"');
    },
    'igcse-t12'() {   // a titration, and a chromatogram: the pure sample gives one spot
      const spot = (x, y, c) => el(x, y, 7, 5.4, c); return stand(60, 8, 172) + st('M60 36H116', '#6d8298', 6) + rc(106, 10, 15, 96, 2, '#fff', 'fill-opacity=".7"') + rc(107, 40, 13, 65, 1, '#b7e0f7') + rc(106, 10, 15, 96, 2, u('glass'), `stroke="${INK}" stroke-width="2"`) + st(Array.from({ length: 9 }, (_, i) => `M106 ${20 + i * 9}h${i % 2 ? 5 : 8}`).join(''), INK, 1.3) + p('M110 106h7l-1.6 18h-3.8z', `fill="${u('glass')}" stroke="${INK}" stroke-width="1.8"`) + rc(104, 111, 19, 6, 3, '#2f82e0') + conical(113.5, 118, 62, 62, '#f7a6c6', .5) + rc(74, 180, 80, 5, 2, '#fff', `stroke="${INK}" stroke-width="1.4"`)
        + rc(196, 22, 82, 134, 2, u('paper'), `stroke="${INK}" stroke-width="1.8"`) + st('M200 136H274', '#7b8ea2', 1.6) + st('M196 40Q236 36 278 40', '#8fbfe6', 2.4) + [214, 237, 260].map(x => `<circle cx="${x}" cy="136" r="2" fill="${INK}"/>`).join('') + spot(214, 108, '#e2574c') + spot(214, 76, '#3c6be0') + spot(214, 56, '#f0be26') + spot(237, 76, '#3c6be0') + spot(260, 108, '#e2574c') + spot(260, 56, '#f0be26') + beaker(184, 60, 106, 122, '#c9e8fb', .3);
    },
    /* AS Level */
    'as-t1': () => { const ax = (x, y) => st(`M${x} ${y - 66}V${y + 66}M${x - 58} ${y + 26}L${x + 58} ${y - 26}M${x - 58} ${y - 22}L${x + 58} ${y + 22}`, '#7d97b2', 1.5, 'opacity=".7"'); return ax(100, 100) + lobe(100, 100, 56, 26, -24, 'blue', 'sun') + lobe(100, 100, 56, 26, 21, 'blue', 'sun') + lobe(100, 100, 60, 27, -90, 'blue', 'sun') + `<circle cx="236" cy="72" r="38" fill="${u('blue')}" opacity=".9"/>` + st('M190 160H214M226 160H250M262 160H286', INK, 2.6) + st('M178 184H298', '#b7c9da', 1.6) + [202, 238, 274].map(x => arrow(x, 178, x, 142, HUE, 2.8)).join(''); },
    'as-t2'() {   // a standard solution, made up to the mark
      return sh(126, 188, 62) + p('M118 60V88C82 96 66 118 66 142Q66 186 126 186Q186 186 186 142C186 118 170 96 134 88V60z', 'fill="#8b3fb0" opacity=".78"') + p('M118 8V88C82 96 66 118 66 142Q66 186 126 186Q186 186 186 142C186 118 170 96 134 88V8z', `fill="${u('glass')}" stroke="${INK}" stroke-width="2.3" stroke-linejoin="round"`) + rc(116, 2, 20, 12, 3, '#d1743a') + st('M112 60H140', '#c6382d', 2.4) + p('M118 57Q126 64 134 57V62H118z', 'fill="#8b3fb0" opacity=".6"') + st('M82 126Q88 108 104 102', '#fff', 4, 'opacity=".75"') + sh(254, 188, 48) + p('M208 186q-3 -26 8 -30h76q11 4 8 30z', `fill="${u('cup')}" stroke="${INK}" stroke-width="2"`) + rc(228, 163, 52, 16, 4, '#12324f') + dish(216, 138, 76, '#5d2a78');
    },
    'as-t3': () => {   // trigonal planar, tetrahedral, octahedral
      const t = (x, y, c, r, L, e, er, an) => an.map(a => [a, ...pol(x, y, L * (a[1] || 1), a[0])]), at = (x, y, c, r, e, er, back, front) => mol([[x, y, c, r], ...back.map(q => [x + q[0], y + q[1], e, er * .92])], back.map((_, i) => [0, i + 1, 1])) + mol([[x, y, c, r], ...front.map(q => [x + q[0], y + q[1], e, er * 1.12])], front.map((_, i) => [0, i + 1, 1]), 6.5);
      return sh(160, 178, 130) + at(56, 104, 'B', 14, 'F', 11, [], [[0, -42], [36, 21], [-36, 21]]) + at(158, 104, 'C', 14, 'H', 10, [[-2, -42], [36, 6]], [[-32, 12], [6, 38]]) + at(262, 102, 'S', 16, 'F', 11, [[0, -48], [-34, -14], [32, -18]], [[34, 16], [-32, 20], [0, 48]]);
    },
    'as-t4': () => sh(160, 190, 96) + salt(122, 128, 57, 3, .92),
    'as-t5'() {   // a simple calorimeter
      return sh(150, 188, 74) + p('M96 62L108 176q1 8 10 8h64q9 0 10 -8L204 62z', `fill="${u('cup')}" stroke="${INK}" stroke-width="2.3"`) + p('M100 78H200L192 172q-1 6 -8 6H116q-7 0 -8 -6z', 'fill="#8ccbf5" opacity=".55"') + rc(86, 52, 128, 12, 6, u('cup'), `stroke="${INK}" stroke-width="2.2"`) + thermo(168, 4, 142, .5, 0) + st('M126 12V150M112 150H140', '#5d7288', 5) + el(126, 12, 8, 5, '#41566d') + gel([[120, 128, 3], [136, 116, 4], [146, 136, 3], [184, 122, 3]]);
    },
    'as-t6'() {   // manganese: +7 purple, +6 green, +4 a brown solid, +2 almost colourless
      return sh(160, 184, 130) + tube(42, 24, 36, 144, '#7c1f9c', .66, { o: .9 }) + tube(106, 24, 36, 144, '#1f8a55', .66, { o: .88 }) + tube(170, 24, 36, 144, '#e9dfd4', .66, { solid: 42, sc: '#5a3520' }) + tube(234, 24, 36, 144, '#fbe3ea', .66, { o: .85 }) + ['+7', '+6', '+4', '+2'].map((s, i) => tx(60 + i * 64, 190, s, 19)).join('');
    },
    'as-t7': () => axes(36, 16, 176, 162) + st(curve(x => 148 - 104 * Math.exp(-(x - 38) / 26), 38, 196), HUE, 4.4) + st(curve(x => 84 + 92 * Math.exp(-(x - 38) / 26), 38, 196), '#a8452c', 4.4) + g('translate(262 54)', b(-12, 0, 11, 'N') + b(12, 0, 11, 'N') + b(-26, -14, 10, 'O') + b(-26, 14, 10, 'O') + b(26, -14, 10, 'O') + b(26, 14, 10, 'O')) + g('translate(262 100) rotate(90)', eqm(-18, 0, 36)) + g('translate(238 144)', b(-13, 8, 10, 'O') + b(13, 8, 10, 'O') + b(0, 0, 11, 'N')) + g('translate(288 158)', b(-13, 8, 10, 'O') + b(13, 8, 10, 'O') + b(0, 0, 11, 'N')),
    'as-t8'() {   // the Boltzmann distribution at two temperatures; more molecules pass Ea when hot, and the peak is lower
      const f = (T, k) => x => { const e = (x - 40) / 26; return 178 - k * Math.sqrt(Math.max(0, e)) * Math.exp(-e / T) / Math.pow(T, 1.5); }, c = f(1.25, 440), h = f(2.1, 440), tail = q => p(curve(q, 208, 296) + 'L296 178H208z', `fill="${q === h ? '#e2574c' : '#2f82e0'}" opacity=".45"`);
      return axes(38, 16, 264, 162) + tail(h) + tail(c) + st(curve(c, 40, 296, 3), '#2f82e0', 4.2) + st(curve(h, 40, 296, 3), '#e2574c', 4.2) + st('M208 62V178', INK, 2, 'stroke-dasharray="5 5"') + tx(208, 52, 'E<tspan font-size="14" dy="5">a</tspan>', 21);
    },
    'as-t9'() {   // melting points across Period 3, in kelvin, to scale
      return axes(32, 12, 270, 168) + [371, 923, 933, 1687, 317, 388, 172, 84].map((k, i) => { const h = k / 1687 * 142, x = 44 + i * 31; return rc(x, 179 - h, 23, h, 3, i < 3 ? '#5fa3e8' : i === 3 ? '#0b5fca' : '#f0a03c') + rc(x, 179 - h, 7, h, 3, '#fff', 'opacity=".28"'); }).join('');
    },
    'as-t10'() {   // flame tests: calcium orange-red, strontium crimson, barium apple green
      return [['#f2662a', '#ffd9a0'], ['#d5173f', '#ffb3bd'], ['#7fcb3f', '#eeffc2']].map((c, i) => { const x = 66 + i * 94; return sh(x, 186, 34) + p(`M${x - 24} 184q0 -8 12 -9h24q12 1 12 9z`, 'fill="#41566d"') + rc(x - 6, 130, 12, 46, 2, u('metal')) + rc(x - 8, 160, 16, 9, 2, '#d1743a') + flame(x, 132, 1.75, c[0], c[1]) + st(`M${x + 44} 62L${x + 6} 88`, '#5d7288', 2.4) + `<circle cx="${x + 5}" cy="89" r="4" fill="none" stroke="#5d7288" stroke-width="2.2"/>`; }).join('');
    },
    'as-t11'() {   // chlorine, bromine, iodine at room temperature
      const jar = (x, s) => sh(x + 38, 184, 42) + s + p(`M${x + 8} 36V50Q${x} 54 ${x} 66V172q0 10 10 10h56q10 0 10 -10V66Q${x + 76} 54 ${x + 68} 50V36z`, `fill="${u('glass')}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"`) + rc(x + 4, 22, 68, 15, 4, u('metal'), `stroke="${INK}" stroke-width="1.8"`) + st(`M${x + 10} 74V160`, '#fff', 4, 'opacity=".7"'), fill = (x, c, o) => p(`M${x + 8} 37V50Q${x} 54 ${x} 66V172q0 10 10 10h56q10 0 10 -10V66Q${x + 76} 54 ${x + 68} 50V37z`, `fill="${c}" opacity="${o}"`);
      return jar(20, fill(20, '#c9dc58', .6)) + jar(122, fill(122, '#c4622c', .45) + p('M122 140H198V172q0 10 -10 10h-56q-10 0 -10 -10z', 'fill="#7c1f10" opacity=".95"') + el(160, 140, 38, 5, '#a8371c')) + jar(224, fill(224, '#9a5cc4', .26) + p('M226 172Q236 150 246 162L254 150L264 160L274 148L286 162Q298 154 298 174q-2 8 -10 8h-54q-8 0 -8 -10z', 'fill="#37304a"') + st('M240 168l8 -6M262 170l8 -8M280 172l6 -6', '#8f86a8', 2.4));
    },
    'as-t12': () => sh(160, 184, 120) + g('translate(74 74)', mol([[-24, 0, 'N', 19], [24, 0, 'N', 19]], [[0, 1, 3]])) + g('translate(224 66) scale(1.15)', M([[0, 0, 'N', 17]], [], [[0, [28, 90, 152], 36]]) + `<ellipse cx="0" cy="-26" rx="9" ry="13" fill="${u('e')}" opacity=".85"/><circle cx="-4" cy="-27" r="2.4" fill="${INK}"/><circle cx="4" cy="-27" r="2.4" fill="${INK}"/>`) + g('translate(110 142)', mol([[0, 0, 'S', 19], [-36, 21, 'O', 15], [36, 21, 'O', 15]], [[0, 1, 2], [0, 2, 2]])) + g('translate(214 150)', mol([[-16, 0, 'N', 15], [18, 0, 'O', 15]], [[0, 1, 2]])),
    'as-t13'() {   // cis and trans but-2-ene
      const me = 21; return M([[34, 62, 'C'], [62, 92, 'C'], [104, 92, 'C'], [132, 62, 'C']], [[0, 1, 1], [1, 2, 2], [2, 3, 1]], [[1, [130], 24], [2, [50], 24], [0, [-150, -90, 160], me], [3, [-30, -90, 20], me]]) + st('M160 34V166', '#7d97b2', 2, 'stroke-dasharray="5 6"') + M([[194, 62, 'C'], [222, 92, 'C'], [264, 108, 'C'], [292, 138, 'C']], [[0, 1, 1], [1, 2, 2], [2, 3, 1]], [[1, [130], 24], [2, [-50], 24], [0, [-150, -90, 160], me], [3, [30, 90, -20], me]]) + g('translate(83 156)', arrow(-22, 0, 22, 0, HUE, 0.01));
    },
    'as-t14': () => sh(160, 182, 90) + mol([[118, 100, 'C', 15], [202, 100, 'C', 15], [78, 74, 'H', 10], [66, 122, 'H', 11], [254, 78, 'H', 10], [242, 126, 'H', 11]], [[0, 1, 1], [0, 2, 1], [0, 3, 1], [1, 4, 1], [1, 5, 1]], 7) + p('M92 56C92 18 140 28 160 28S228 18 228 56C228 88 184 76 160 76S92 88 92 56z', `fill="${u('blue')}" opacity=".55"`) + p('M92 144C92 182 140 172 160 172S228 182 228 144C228 112 184 124 160 124S92 112 92 144z', `fill="${u('sun')}" opacity=".6"`),
    'as-t15'() {   // hydroxide attacks the carbon that holds the bromine
      return M([[176, 104, 'C', 15], [250, 104, 'Br', 23], [150, 146, 'C', 13]], [[0, 1, 1], [0, 2, 1]], [[0, [-122, -76], 30], [2, [40, 95, 160], 25]], 6) + M([[56, 104, 'O', 17]], [], [[0, [150], 28]], 6) + tx(74, 76, '−', 28) + arrow(80, 92, 156, 95, '#c6382d', 3).replace('M80 92L156 95', 'M80 92Q118 62 156 92') + st('M214 92Q232 54 252 74M243 73l9 1l0 -10', '#c6382d', 3);
    },
    'as-t16'() {   // heating under reflux
      return stand(56, 8, 172) + st('M56 34H150M56 112H146', '#6d8298', 6) + rc(120, 158, 66, 24, 4, '#41566d') + rc(128, 164, 20, 10, 2, '#ffb566') + `<circle cx="153" cy="134" r="33" fill="#fff" fill-opacity=".5"/>` + p('M121.5 142A33 33 0 0 0 184.5 142z', 'fill="#e8a24a" opacity=".8"') + `<circle cx="153" cy="134" r="33" fill="${u('glass')}" stroke="${INK}" stroke-width="2.3"/>` + gel([[142, 150, 3], [156, 154, 3.6], [166, 147, 3]]) + rc(146, 90, 14, 16, 1, '#e4eff9', `stroke="${INK}" stroke-width="2"`) + rc(148, 4, 10, 90, 1, '#fff', `stroke="${INK}" stroke-width="1.8"`) + rc(138, 14, 30, 68, 9, '#6fb8f0', 'opacity=".5"') + rc(138, 14, 30, 68, 9, u('glass'), `stroke="${INK}" stroke-width="2.2"`) + st('M168 72H196', '#5d7288', 7) + st('M138 24H112', '#5d7288', 7) + arrow(236, 72, 204, 72, '#0b5fca', 3.4) + st('M153 62v10M153 40v10', '#2f82e0', 3.4) + g('translate(250 134) scale(.9)', M([[-34, 8, 'C'], [0, -10, 'C'], [34, 8, 'O']], [[0, 1, 1], [1, 2, 1]], [[0, [150, 90, -120]], [1, [-115, -65]], [2, [20]]]));
    },
    'as-t17'() {   // 2,4-DNPH: orange solid; Tollens': silver mirror; Fehling's: brick-red solid
      return sh(160, 184, 122) + tube(56, 22, 42, 154, '#f7b04a', .64, { solid: 56, sc: '#ef7d1a', o: .7 }) + tube(139, 22, 42, 154, '#c9d6e2', .64, { o: .9, in: p('M139 78V155a21 21 0 0 0 42 0V78z', `fill="${u('metal')}"`) }) + tube(222, 22, 42, 154, '#8fb8de', .64, { solid: 44, sc: '#b23a1e', o: .7 });
    },
    'as-t18': () => sh(160, 180, 120) + st('M147 66H161M173 134H159', INK, 3, 'stroke-dasharray="1 6"') + M([[112, 100, 'C', 13], [132, 66, 'O', 14], [132, 134, 'O', 14], [66, 100, 'C', 13], [208, 100, 'C', 13], [188, 134, 'O', 14], [188, 66, 'O', 14], [254, 100, 'C', 13]], [[0, 1, 2], [0, 2, 1], [0, 3, 1], [4, 5, 2], [4, 6, 1], [4, 7, 1]], [[2, [0], 22], [6, [180], 22], [3, [-125, 180, 125], 25], [7, [-55, 0, 55], 25]], 6),
    'as-t19': () => sh(160, 180, 100) + M([[80, 116, 'C', 15], [148, 84, 'C', 15], [218, 112, 'N', 16]], [[0, 1, 1], [1, 2, 1]], [[0, [-110, 160, 80], 33], [1, [-120, -65], 33], [2, [35, 95], 33]], 7) + g('translate(238 76) rotate(32)', `<ellipse cx="0" cy="0" rx="13" ry="20" fill="${u('e')}" opacity=".85"/><circle cx="-5" cy="-3" r="3" fill="${INK}"/><circle cx="5" cy="-3" r="3" fill="${INK}"/>`),
    'as-t20'() {   // ethene joining a poly(ethene) chain
      const C = Array.from({ length: 9 }, (_, i) => [16 + i * 36, i % 2 ? 74 : 98, 'C', 11]), B = C.slice(1).map((_, i) => [i, i + 1, 1]), H = C.map((_, i) => [i, i % 2 ? [-118, -62] : [118, 62], 23]); return M(C, B, H) + M([[140, 160, 'C', 11], [184, 160, 'C', 11]], [[0, 1, 2]], [[0, [130, -130], 23], [1, [50, -50], 23]]) + arrow(218, 156, 250, 134, HUE, 3);
    },
    'as-t21'() {   // ethene, ethanol, ethanal, ethanoic acid
      const card = (x, y, s) => rc(x - 58, y - 34, 116, 68, 16, '#fff', 'fill-opacity=".82" stroke="#bcd6ee" stroke-width="1.6"') + g(`translate(${x} ${y}) scale(.78)`, s), c = 'C';
      return card(76, 50, M([[-22, 0, c], [22, 0, c]], [[0, 1, 2]], [[0, [130, -130]], [1, [50, -50]]])) + card(244, 50, M([[-36, 8, c], [0, -8, c], [36, 8, 'O']], [[0, 1, 1], [1, 2, 1]], [[0, [150, 90, -120]], [1, [-115, -65]], [2, [20]]])) + card(244, 150, M([[-24, 8, c], [14, -6, c], [46, -24, 'O']], [[0, 1, 1], [1, 2, 2]], [[0, [150, 90, -120]], [1, [60]]])) + card(76, 150, M([[-30, 4, c], [8, 0, c], [28, -26, 'O'], [32, 22, 'O']], [[0, 1, 1], [1, 2, 2], [1, 3, 1]], [[0, [150, 90, -120]], [3, [0], 21]])) + arrow(140, 50, 180, 50, HUE, 3.2) + arrow(244, 90, 244, 111, HUE, 3.2) + arrow(180, 150, 140, 150, HUE, 3.2);
    },
    'as-t22'() {   // the infrared spectrum of a carboxylic acid: a broad O–H dip and a sharp C=O one
      const G = (x, m, w, h) => h * Math.exp(-((x - m) ** 2) / (2 * w * w)), f = x => 34 + G(x, 100, 24, 78) + G(x, 96, 3, 14) + G(x, 192, 3.4, 118) + G(x, 222, 3, 52) + G(x, 236, 4, 84) + G(x, 252, 3, 60) + G(x, 272, 4, 46) + Math.sin(x * .9) * .8; return axes(34, 14, 268, 168) + p(curve(f, 36, 296, 1.6) + 'V22H36z', `fill="${HUE}" opacity=".1"`) + st(curve(f, 36, 296, 1.6), HUE, 3.4) + st('M80 182v-6M126 182v-6M172 182v-6M218 182v-6M264 182v-6', INK, 2);
    },
    /* A Level */
    'a-level-t23'() {   // a Born–Haber cycle: down the left to NaCl(s), up and over on the right
      const lv = (y, x1, x2) => st(`M${x1} ${y}H${x2}`, INK, 3.2); return st('M22 12V188M17 20l5 -8l5 8', INK, 2.2) + lv(126, 48, 176) + lv(112.6, 112, 176) + lv(97.5, 112, 176) + lv(35.5, 112, 236) + lv(79, 188, 288) + lv(177.4, 48, 288) + arrow(76, 128, 76, 173, '#cf4338', 3.4) + arrow(130, 125, 130, 114, HUE, 2.6) + arrow(146, 111, 146, 99, HUE, 2.6) + arrow(162, 96, 162, 39, HUE, 3.2) + arrow(212, 37, 212, 75, '#cf4338', 3.4) + arrow(262, 81, 262, 173, '#cf4338', 5) + g('translate(196 140) scale(1.05)', b(-9, 0, 8.5, 'Na') + b(11, 0, 14, 'Cl'));
    },
    'a-level-t24'() {   // the zinc–copper cell, 1.10 V; electrons leave the zinc
      return st('M76 74V26H136M244 74V26H184', INK, 2.6) + `<circle cx="160" cy="26" r="24" fill="${u('paper')}" stroke="${INK}" stroke-width="2.4"/>` + tx(160, 34, 'V', 23) + arrow(92, 14, 122, 14, '#c77414', 2.8) + beaker(28, 84, 104, 96, '#d5e8f4', .72, rc(69, 66, 15, 96, 2, u('metal'))) + beaker(188, 84, 104, 96, '#2f86e6', .72, rc(237, 66, 15, 96, 2, u('copper'))) + st('M108 150V80Q108 66 122 66H198Q212 66 212 80V150', '#8fa6bc', 15) + st('M108 150V80Q108 66 122 66H198Q212 66 212 80V150', '#f3f8fc', 10.5);
    },
    'a-level-t25'() {   // 0.1 mol dm⁻³ sodium hydroxide run into 25 cm³ of 0.1 mol dm⁻³ ethanoic acid
      const pH = v => v < .6 ? 2.88 + v * .45 : v < 24.9 ? 4.76 + Math.log10(v / (25 - v)) : v < 25.1 ? 8.72 : 14 + Math.log10(.1 * (v - 25) / (25 + v)), X = v => 40 + v * 5.1, Y = q => 178 - q * 11.6; let d = ''; for (let v = 0; v <= 50; v += v > 24 && v < 26 ? .1 : .5) d += (d ? 'L' : 'M') + n(X(v)) + ' ' + n(Y(pH(v)));
      return axes(38, 12, 266, 166) + rc(40, Y(10), 256, Y(8.2) - Y(10), 0, '#f58ab8', 'opacity=".42"') + p(`M40 ${Y(5.7)}H${X(22.5)}V${Y(3.8)}H40z`, `fill="${HUE}" opacity=".12"`) + st(d, HUE, 4.4) + st(`M${X(12.5)} 178V${n(Y(4.76))}H40`, INK, 1.8, 'stroke-dasharray="4 5"') + `<circle cx="${X(12.5)}" cy="${n(Y(4.76))}" r="5" fill="${INK}"/>`;
    },
    'a-level-t26'() {   // first order: every half-life is the same
      const f = x => 178 - 148 * Math.pow(.5, (x - 40) / 62); return axes(38, 14, 264, 164) + [1, 2, 3].map(k => { const x = 40 + 62 * k, y = f(x); return st(`M40 ${n(y)}H${x}V178`, '#7d97b2', 1.8, 'stroke-dasharray="4 5"'); }).join('') + [0, 1, 2].map(k => p(`M${40 + 62 * k} 178V${n(f(40 + 62 * k))}${curve(f, 40 + 62 * k, 102 + 62 * k).replace('M', 'L')}V178z`, `fill="${HUE}" opacity="${.24 - k * .07}"`)).join('') + st(curve(f, 40, 294), HUE, 4.6) + [1, 2, 3].map(k => `<circle cx="${40 + 62 * k}" cy="${n(f(40 + 62 * k))}" r="5" fill="${INK}"/>`).join('');
    },
    'a-level-t27'() {   // Group 2 hydroxides: less solid is left as solubility rises from magnesium to barium
      return sh(160, 182, 128) + ['Mg', 'Ca', 'Sr', 'Ba'].map((s, i) => tube(42 + i * 64, 14, 38, 144, '#d9edfa', .74, { solid: [70, 46, 26, 0][i], sc: '#fbfdff', o: .8 }) + tx(61 + i * 64, 184, s, 20)).join('');
    },
    'a-level-t28'() {   // a hexaaqua complex, and solutions of nickel(II), cobalt(II), copper(II) and iron(III)
      const w = (x, y, r) => g(`translate(${x} ${y}) rotate(${r}) scale(.82)`, b(-11, 13, 8, 'H') + b(11, 13, 8, 'H') + b(0, 0, 13, 'O')); return st('M92 96L92 34M92 96L92 158M92 96L40 74M92 96L146 72M92 96L40 122M92 96L146 120', '#5d7288', 4) + w(92, 32, 180) + w(38, 72, 112) + w(146, 70, -112) + b(92, 96, 21, 'blue') + w(38, 124, 68) + w(148, 122, -68) + w(92, 158, 0) + ['#3aa36b', '#ec7fa4', '#2f86e6', '#e2a63a'].map((c, i) => tube(186 + i * 31, 44, 22, 128, c, .68, { o: .85 })).join('') + sh(244, 180, 62);
    },
    'a-level-t29'() {   // two mirror images that do not fit on each other
      const half = s => g(`translate(${160 + s * 80} 104) scale(${s} 1)`, mol([[0, 0, 'C', 15], [0, -56, 'H', 11], [46, 20, 'Br', 19]], [[0, 1, 1], [0, 2, 1]], 6) + mol([[0, 0, 'C', 15], [-40, 8, 'F', 14], [-6, 52, 'Cl', 18]], [[0, 1, 1], [0, 2, 1]], 8)); return rc(156, 14, 8, 172, 4, u('glass'), 'stroke="#7d97b2" stroke-width="1.6"') + half(-1) + half(1);
    },
    'a-level-t30'() {   // benzene: the delocalised electrons lie above and below the ring
      const E = Array.from({ length: 6 }, (_, i) => [160 + 58 * Math.cos((i * 60 + 30) * D), 100 + 25 * Math.sin((i * 60 + 30) * D)]), H = Array.from({ length: 6 }, (_, i) => [160 + 96 * Math.cos((i * 60 + 30) * D), 100 + 41 * Math.sin((i * 60 + 30) * D)]), tor = (y, c) => `<ellipse cx="160" cy="${y}" rx="58" ry="20" fill="none" stroke="${c}" stroke-width="20" opacity=".55"/><ellipse cx="160" cy="${y - 4}" rx="58" ry="20" fill="none" stroke="#fff" stroke-width="3" opacity=".55"/>`;
      return sh(160, 186, 80) + tor(142, '#f0a03c') + mol(E.map(q => [...q, 'C', 13]).concat(H.map(q => [...q, 'H', 8.5])), E.map((_, i) => [i, (i + 1) % 6, 1]).concat(E.map((_, i) => [i, i + 6, 1]))) + tor(58, '#3f8ff0');
    },
    'a-level-t31'() { const R = hex(128, 104, 48, 0), H = hex(128, 104, 76, 0); return sh(150, 188, 96) + mol(R.map(q => [...q, 'C', 13]).concat(H.map((q, i) => i ? [...q, 'H', 9] : [240, 104, 'Cl', 25])), R.map((_, i) => [i, (i + 1) % 6, 1]).concat(R.map((_, i) => [i, i + 6, 1])), 6) + `<circle cx="128" cy="104" r="26" fill="none" stroke="${HUE}" stroke-width="4" stroke-dasharray="7 6"/>`; },
    'a-level-t32'() { const R = hex(92, 108, 40, -30), H = hex(92, 108, 64, -30); return sh(92, 188, 66) + mol(R.map(q => [...q, 'C', 12]).concat(H.map((q, i) => i === 0 ? [148, 76, 'O', 14] : [...q, 'H', 8])).concat([[172, 62, 'H', 8.5]]), R.map((_, i) => [i, (i + 1) % 6, 1]).concat(R.map((_, i) => [i, i + 6, 1])).concat([[6, 12, 1]])) + `<circle cx="92" cy="108" r="21" fill="none" stroke="${HUE}" stroke-width="3.6" stroke-dasharray="6 5"/>` + sh(246, 184, 34) + tube(222, 22, 48, 154, '#eef6fc', .66, { solid: 48, sc: '#fdfefe', o: .9 }) + [[236, 104], [252, 112], [244, 92], [258, 98], [238, 118]].map(q => `<circle cx="${q[0]}" cy="${q[1]}" r="3.6" fill="#fff" stroke="#b9cbdc"/>`).join(''); },
    'a-level-t33': () => sh(130, 178, 90) + M([[70, 112, 'C', 14], [134, 96, 'C', 14], [152, 40, 'O', 17], [190, 128, 'Cl', 23]], [[0, 1, 1], [1, 2, 2], [1, 3, 1]], [[0, [-110, 170, 85], 31]], 6.5) + [[250, 128, -20, 1], [268, 84, 14, .85], [248, 46, -34, .7]].map(q => g(`translate(${q[0]} ${q[1]}) rotate(${q[2]}) scale(${q[3]})`, b(15, -2, 9, 'H') + b(0, 0, 14, 'Cl'))).join('') + st('M222 160q12 -8 0 -18M286 116q12 -8 0 -18', '#b6c7d8', 3),
    'a-level-t34'() {   // an azo dye: two rings joined by N=N
      const c = '#d2571a'; return st('M100 63L128 78M160 70L192 54', c, 3.6) + ring(72, 48, 32, c, 3.6) + ring(220, 38, 32, c, 3.6) + st('M247 22L266 12', c, 3.6) + mol([[128, 78, 'N', 11], [160, 70, 'N', 11]], [[0, 1, 2]]) + b(270, 11, 10, 'O') + beaker(96, 108, 128, 76, '#f0801f', .66, p('M146 92V160q14 8 28 0V92q-14 6 -28 0z', 'fill="#ffb869" stroke="#d2571a" stroke-width="1.6"')) + st('M80 92H240', '#8fa6bc', 5);
    },
    'a-level-t35'() {   // nylon drawn from where two liquids meet
      return beaker(94, 74, 132, 108, '#e9f3e6', .72, p('M94 142H226V173q0 9 -9 9H103q-9 0 -9 -9z', 'fill="#a9c7f0" opacity=".9"') + el(160, 142, 65, 5, '#fff', 'opacity=".9"')) + st('M160 142C150 112 168 84 160 60S158 40 160 30', '#fff', 6) + st('M160 142C150 112 168 84 160 60S158 40 160 30', '#c9a9d6', 1.6) + rc(98, 14, 124, 13, 6.5, u('glass'), `stroke="${INK}" stroke-width="2"`) + [140, 147, 154, 161, 168, 175].map(x => st(`M${x} 11q5 9 0 19`, '#f7ecfb', 5.4) + st(`M${x + 2} 11q5 9 0 19`, '#c9a9d6', 1.2)).join('') + st('M236 12a14 14 0 1 1 -3 18M233 38l-1 -9l9 1', HUE, 3) + [0, 1, 2, 3].map(i => rc(8 + i * 20, 104 + (i % 2) * 12, 18, 10, 5, i % 2 ? '#3c6be0' : '#e2574c')).join('') + [0, 1, 2, 3].map(i => rc(240 + i * 19, 104 + (i % 2) * 12, 18, 10, 5, i % 2 ? '#3c6be0' : '#e2574c')).join('');
    },
    'a-level-t36'() {   // benzene, nitrobenzene, phenylamine, an azo dye
      const no2 = (x, y) => st(`M${x} ${y}L${x + 20} ${y - 11}`, INK, 3) + b(x + 32, y - 28, 7.5, 'O') + b(x + 38, y - 5, 7.5, 'O') + b(x + 23, y - 13, 9, 'N'); return ring(56, 56, 27) + arrow(98, 56, 132, 56, HUE, 3.2) + ring(182, 62, 27) + no2(205, 49) + arrow(200, 100, 200, 122, HUE, 3.2) + ring(184, 156, 25) + st('M205 144L222 134', INK, 3) + b(236, 124, 6, 'H') + b(243, 141, 6, 'H') + b(227, 131, 9, 'N') + arrow(148, 156, 116, 156, HUE, 3.2) + ring(32, 158, 19, '#d2571a') + ring(88, 144, 19, '#d2571a') + st('M49 149L70 153', '#d2571a', 3) + b(55, 152, 5.6, 'N') + b(64, 150, 5.6, 'N');
    },
    'a-level-t37'() {   // the proton NMR of ethyl ethanoate: quartet, singlet, triplet
      const X = d => 296 - d * 51, pk = (d, J, a) => a.map((h, i) => [X(d) + (i - (a.length - 1) / 2) * J, h]), S = [...pk(4.12, 6.4, [17, 51, 51, 17]), ...pk(2.04, 0, [118]), ...pk(1.26, 6.4, [44, 88, 44])], f = x => 172 - S.reduce((s, q) => s + q[1] / (1 + ((x - q[0]) / 1.15) ** 2), 0); return st('M24 180H304M29 175l-5 5l5 5', INK, 2.4) + st([0, 1, 2, 3, 4, 5].map(d => `M${X(d)} 180v7`).join(''), INK, 2) + st(curve(f, 28, 302, .7), HUE, 3) + st('M70 114C78 112 84 92 98 90M184 46C190 44 192 12 200 10M218 78C228 76 236 44 246 42', '#c77414', 2.4);
    },
    /* pages that are not about one topic */
    videos: () => sh(160, 178, 110) + rc(50, 22, 220, 142, 14, '#0c2747') + rc(58, 30, 204, 112, 8, '#12386a') + g('translate(104 86) scale(.95)', water(0, -4, 1.3, 0)) + st('M150 62H238M150 80H226M150 98H236', '#7fb4ea', 4.4) + `<circle cx="160" cy="86" r="24" fill="#fff" opacity=".95"/>` + p('M153 74L173 86L153 98z', `fill="${INK}"`) + rc(66, 150, 188, 5, 2.5, '#38608f') + rc(66, 150, 78, 5, 2.5, '#ffc83d') + `<circle cx="144" cy="152.5" r="6" fill="#ffc83d"/>`,
    'practice-sets': () => sh(150, 186, 86) + g('rotate(-5 140 100)', rc(74, 14, 132, 168, 8, u('paper'), `stroke="${INK}" stroke-width="2"`) + [0, 1, 2, 3].map(i => `<circle cx="98" cy="${48 + i * 34}" r="9" fill="${i === 1 ? '#16935a' : '#fff'}" stroke="${i === 1 ? '#16935a' : INK}" stroke-width="2"/>` + st(`M118 ${43 + i * 34}H${182 - i * 9}M118 ${54 + i * 34}H${160 + i * 6}`, i === 1 ? '#16935a' : '#a9c0d6', 4)).join('') + st('M93.5 82.5l3.600 3.800l6.400 -7.600', '#fff', 2.8)) + g('translate(238 116) rotate(28)', p('M-8 -74H8V44L0 64L-8 44z', 'fill="#f0a83e"') + rc(-8, -74, 5, 118, 0, '#ffd07f') + p('M-8 44H8L0 64z', 'fill="#f5dfc0"') + p('M-3 56.5H3L0 64z', `fill="${INK}"`) + rc(-8, -86, 16, 14, 4, '#e2574c')),
    guided: () => sh(160, 188, 100) + [78, 56, 34].map((r, i) => `<circle cx="160" cy="100" r="${r}" fill="${['#ffffff', '#cfe6fb', '#ffffff'][i]}" stroke="${INK}" stroke-width="2"/>`).join('') + `<circle cx="160" cy="100" r="14" fill="${u('O')}"/>` + st('M28 176C50 176 40 140 74 142S96 176 118 158S138 118 157 102', HUE, 3.6, 'stroke-dasharray="2 8"') + arrow(140, 118, 156, 103, HUE, 3.6) + b(28, 176, 9, 'blue') + b(74, 142, 7, 'e') + b(118, 158, 7, 'e') + g('translate(262 48)', water(0, 0, 1.1, -10)),
    simulations() { const pts = [[78, 60], [104, 88], [140, 54], [170, 92], [92, 118], [128, 108], [158, 126], [190, 62], [186, 112], [116, 132], [74, 90]]; return sh(160, 186, 124) + rc(54, 36, 212, 112, 8, '#fff', 'fill-opacity=".7"') + pts.map((q, i) => st(`M${q[0] - 14} ${q[1] - (i % 2 ? 7 : -7)}l8 ${i % 2 ? 4 : -4}`, '#8fbfe6', 2.4) + b(q[0], q[1], 7.6, i % 3 ? 'blue' : 'sun')).join('') + rc(208, 38, 13, 108, 2, u('metal'), `stroke="${INK}" stroke-width="1.6"`) + rc(221, 86, 82, 11, 3, u('metal')) + rc(296, 70, 10, 44, 4, '#41566d') + rc(54, 36, 212, 112, 8, u('glass'), `stroke="${INK}" stroke-width="2.4"`) + st('M54 172H266', '#a9c0d6', 6) + st('M54 172H176', HUE, 6) + `<circle cx="176" cy="172" r="10" fill="#fff" stroke="${INK}" stroke-width="2.4"/>`; },
    dictionary: () => sh(160, 184, 118) + p('M160 48Q112 24 44 34V164Q112 156 160 178z', `fill="${u('paper')}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"`) + p('M160 48Q208 24 276 34V164Q208 156 160 178z', `fill="${u('paper')}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"`) + st('M64 58Q104 54 142 66M64 78Q104 74 142 86M64 98Q104 94 142 106M64 118Q104 114 128 122', '#a9c0d6', 4) + g('translate(218 96) scale(1.35)', b(-13, 11, 9, 'H') + b(13, 11, 9, 'H') + b(0, 0, 14.5, 'O')) + st('M186 146Q216 138 254 140', '#a9c0d6', 4) + p('M232 32V74l9 -8l9 8V33z', 'fill="#e2574c"'),
    flashcards: () => { const card = (x, r, z, s, c, w) => g(`rotate(${r} ${x} 190)`, rc(x - 38, 42, 76, 106, 11, '#fff', `stroke="${INK}" stroke-width="2"`) + rc(x - 38, 42, 76, 40, 11, c) + rc(x - 38, 68, 76, 16, 0, c) + tx(x, 71, z, 19, '#fff') + tx(x, 124, s, 40, w)); return sh(160, 178, 110) + card(92, -14, 11, 'Na', '#e2574c', '#a82c22') + card(228, 14, 17, 'Cl', '#54b26a', '#287540') + card(160, 0, 8, 'O', '#2f82e0', '#0d4a9b'); },
    record: () => sh(160, 186, 126) + [['#8ccbf5', 38], ['#5fb0ee', 66], ['#2f82e0', 92], ['#16935a', 122]].map((c, i) => { const x = 44 + i * 62, h = c[1]; return rc(x, 176 - h, 34, h, 3, c[0], 'opacity=".82"') + el(x + 17, 176 - h, 17, 3.4, '#fff', 'opacity=".5"') + st(`M${x - 4} 32q4 0 4 5V176H${x + 34}V37q0 -5 4 -5`, INK, 2.1) + p(`M${x} 34h34v142h-34z`, `fill="${u('glass')}"`) + st(Array.from({ length: 7 }, (_, k) => `M${x + 34} ${60 + k * 16}h-${k % 2 ? 7 : 11}`).join(''), INK, 1.4) + rc(x - 9, 176, 52, 8, 3, '#41566d'); }).join(''),
    teach: () => sh(160, 188, 120) + rc(38, 18, 244, 134, 8, '#b98a55') + rc(46, 26, 228, 118, 4, '#17456f') + st('M66 62H122M66 82H108M66 102H118', '#bfe0ff', 4) + g('translate(202 84)', p('M' + hex(0, 0, 34).map(q => q.map(n).join(' ')).join('L') + 'z', 'fill="none" stroke="#fff" stroke-width="3.6" stroke-linejoin="round"') + '<circle r="20" fill="none" stroke="#ffd76a" stroke-width="3.4"/>' + st('M29 -17L50 -29', '#fff', 3.6)) + rc(30, 150, 260, 9, 3, '#d8ae78') + rc(76, 145, 24, 5, 2, '#fff') + rc(108, 145, 16, 5, 2, '#ffd76a') + st('M92 159L78 188M228 159L242 188', '#a57a48', 6),
    olympiad: () => sh(160, 188, 76) + p('M126 8H152L176 84H142zM194 8H168L144 84H178z', 'fill="#2f82e0"') + p('M152 8H168L144 84H132zM126 8H136L160 84H150z', 'fill="#cfe6fb"') + `<circle cx="160" cy="126" r="56" fill="${u('e')}" stroke="#a86f00" stroke-width="2.4"/><circle cx="160" cy="126" r="44" fill="none" stroke="#a86f00" stroke-opacity=".6" stroke-width="2"/>` + g('translate(160 126)', [0, 60, 120].map(a => `<ellipse rx="34" ry="13" fill="none" stroke="#7c5200" stroke-width="3" transform="rotate(${a})"/>`).join('') + b(0, 0, 7, 'sun')) + b(58, 146, 13, 'Cl') + b(82, 160, 8.5, 'Na') + b(252, 150, 15, 'blue') + b(276, 136, 9, 'H'),
    about: () => P['ks3-t2']()
  };
  P['periodic-table'] = P['igcse-t8']; P['level-test'] = P.record; P.mistakes = P['practice-sets']; P.definitions = P.dictionary;
  // a stage's own picture: 520 × 200
  const S = {
    ks3: () => sh(104, 192, 100) + bunsen(100, 188, .62) + st('M42 188L62 112H160L180 188', '#41566d', 5) + rc(54, 108, 112, 5, 2, u('metal')) + beaker(62, 14, 96, 94, '#8ccbf5', .66, gel([[84, 92, 4], [102, 82, 5], [122, 94, 4], [136, 78, 4.6], [96, 66, 4], [126, 62, 5]])) + thermo(138, -4, 86, .72, 12) + g('translate(196 0)', P['ks3-t1']()),
    igcse: () => g('translate(-20 0)', P['igcse-t12']()) + g('translate(262 26) scale(.86)', P['igcse-t7']()),
    as: () => g('translate(-40 0)', P['as-t4']()) + g('translate(224 -4) scale(.98)', P['as-t1']()),
    a2: () => g('translate(-4 0)', P['a-level-t28']()) + g('translate(286 6) scale(.8)', P['a-level-t30']()),
    chemistry: () => g('translate(-30 0)', P['igcse-t4']()) + g('translate(224 0) scale(.98)', P['as-t4']())
  };
  function svg(name, cls) {
    const f = P[name], w = S[name]; if (!f && !w) return ''; if (!document.getElementById('qaDefs')) document.body.insertAdjacentHTML('afterbegin', DEFS);
    return `<svg class="qa ${cls || ''}" viewBox="0 0 ${f ? 320 : 520} 200" aria-hidden="true" focusable="false">${(f || w)()}</svg>`;
  }

  /* ---------- on the pages ---------- */
  const view = document.getElementById('view');
  // which picture heads this address
  function nameFor(h) {
    const a = h.split('/'), t = a.find(x => P[x] && /-t\d+$/.test(x)); if (t) return t; const L = window.GC && GC.BY[a[0]]; if (L) return L.topic.hash;
    if (/^hw|^teach|^starter|^class|^do\b|^codes/.test(h)) return 'teach'; if (h.startsWith('olympiad')) return 'olympiad'; if (S[h]) return h; if (h === 'a-level') return 'a2'; if (/^about|^dev/.test(h)) return 'about';
    return P[a[0]] ? a[0] : P[a[0].replace(/s$/, '')] ? a[0].replace(/s$/, '') : 'chemistry';
  }
  const put = (el, name, cls) => { if (!el || el.querySelector(':scope > .qa')) return; const s = svg(name, cls); if (s) { el.insertAdjacentHTML('afterbegin', s); el.classList.add('has-qa'); } };
  function dress() {
    const h = decodeURIComponent(location.hash.slice(1)); if (!view.firstElementChild) return;
    view.querySelectorAll('.page-head, .lect-head').forEach(e => put(e, nameFor(h)));
    view.querySelectorAll('.topic').forEach(e => { const a = e.querySelector('h2 a'); if (a) put(e.querySelector('.topic-no'), a.getAttribute('href').slice(1)); });
    view.querySelectorAll('.ps-topic').forEach(e => { const m = /\/([\w-]+)$/.exec(e.getAttribute('href') || ''); if (m) put(e, m[1]); });
    view.querySelectorAll('.ps-cta-card').forEach(e => put(e, nameFor((e.getAttribute('href') || '#').slice(1))));
    view.querySelectorAll('.rq-head').forEach(e => put(e, 'flashcards')); view.querySelectorAll('.t-gate').forEach(e => put(e, 'teach'));
    view.querySelectorAll('.rq-ico').forEach((e, i) => { if (!e.querySelector('.qa')) { e.textContent = ''; put(e, ['record', 'igcse-t12', 'flashcards'][i]); } });
    view.querySelectorAll('.board .col').forEach((e, i) => put(e.querySelector('.col-head'), ['ks3', 'igcse', 'as', 'a2'][i]));
  }
  // the home page under the orbital: the stages and the Olympiad
  const home = document.getElementById('homeMore'), dressHome = () => { home.querySelectorAll('.hm-stage').forEach((e, i) => put(e, ['ks3', 'igcse', 'as', 'a2'][i])); home.querySelectorAll('.hm-olympiad').forEach(e => put(e, 'olympiad')); };
  if (home) { new MutationObserver(() => { dressHome(); const b = document.getElementById('hmStages'); if (b && !b._qa) { b._qa = 1; new MutationObserver(dressHome).observe(b, { childList: true }); } }).observe(home, { childList: true }); dressHome(); }
  if (view) {   // pages are drawn into #view, some of them again into their .page once their questions have loaded
    const seen = new WeakSet(), mo = new MutationObserver(() => { watch(); dress(); }), watch = () => { const p = view.firstElementChild; if (p && !seen.has(p)) { seen.add(p); mo.observe(p, { childList: true }); } };
    mo.observe(view, { childList: true }); watch(); dress();
  }
  window.QArt = { svg, names: Object.keys(P) };
})();
