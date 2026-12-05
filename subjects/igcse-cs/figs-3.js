// Lesson figures for topics 5 (The internet and its uses) and 6 (Automated and emerging technologies).
// One idea per picture; each goes under the note it explains (see figures.js). Drawn with fig-kit.js only.
import {fig, T, TL, box, circle, path, line, tag, step, arrow, curve, lead, fact, C, INK, MUTE, MONO, esc} from './fig-kit.js';

/* ---------- small parts shared by the figures below ---------- */
const G = (x, y, s, body) => `<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`;
const dot = (cx, cy, r, fill) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`;
const bar = (x1, y1, x2, y2, colour, sw = 4, dash = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${colour}" stroke-width="${sw}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const poly = (pts, fill, op = 1) => `<polygon points="${pts}" fill="${fill}" opacity="${op}"/>`;
// monospace text squeezed to an exact width, so coloured boxes can sit exactly behind it
const monoFit = (x, y, s, z, len, o = {}) => `<text x="${x}" y="${y}" font-size="${z}" font-weight="${o.w || 600}" fill="${o.c || INK}" font-family='${MONO}' textLength="${len}" lengthAdjust="spacingAndGlyphs">${esc(s)}</text>`;
const tick = (cx, cy, r = 12) => dot(cx, cy, r, C.green[1]) + `<path d="M${cx - r * .45} ${cy + r * .05}l${r * .32} ${r * .34}l${r * .6} ${-r * .68}" fill="none" stroke="#fff" stroke-width="${r * .24}" stroke-linecap="round" stroke-linejoin="round"/>`;
const cross = (cx, cy, r = 12) => dot(cx, cy, r, C.red[1]) + `<path d="M${cx - r * .4} ${cy - r * .4}l${r * .8} ${r * .8}M${cx + r * .4} ${cy - r * .4}l${-r * .8} ${r * .8}" fill="none" stroke="#fff" stroke-width="${r * .24}" stroke-linecap="round"/>`;

// devices: each is drawn once here and reused, so a laptop or a server looks the same in every figure
const laptop = (cx, cy, s = 1, o = {}) => { const sw = 2.5 / s;
  return G(cx, cy, s, box(-62, -50, 124, 86, 'grey', {r: 9, sw}) + box(-52, -41, 104, 66, o.c || 'teal', {r: 4, sw: sw * .8, fill: o.fill}) + (o.body || '')
    + path('M-84 36H84L96 50Q97 56 91 56H-91Q-97 56 -96 50Z', 'grey', {sw})); };
const server = (cx, cy, s = 1, o = {}) => { const sw = 2.5 / s; let b = box(-32, -56, 64, 112, o.c || 'grey', {r: 8, sw});
  for (let i = 0; i < 3; i++) b += box(-22, -44 + i * 26, 44, 18, 'grey', {r: 4, sw: sw * .8, fill: '#fff'}) + dot(-13, -35 + i * 26, 3.6, o.led || C.green[1]) + bar(-3, -35 + i * 26, 14, -35 + i * 26, C.grey[1], 3);
  return G(cx, cy, s, b + bar(-14, 40, 14, 40, C.grey[1], 3) + bar(-14, 47, 14, 47, C.grey[1], 3)); };
const router = (cx, cy) => bar(cx - 24, cy - 8, cx - 30, cy - 34, C.blue[1], 4) + bar(cx + 24, cy - 8, cx + 30, cy - 34, C.blue[1], 4)
  + box(cx - 38, cy - 8, 76, 28, 'blue', {r: 8}) + [-20, -6, 8].map(d => dot(cx + d, cy + 6, 3.6, C.blue[1])).join('');
const webpage = (x, y, w = 94, h = 96) => box(x, y, w, h, 'teal', {r: 7, fill: '#fff'})
  + `<path d="M${x} ${y + 20}V${y + 7}a7 7 0 0 1 7 -7H${x + w - 7}a7 7 0 0 1 7 7V${y + 20}z" fill="${C.teal[1]}"/>`
  + box(x + 10, y + 30, w * .32, 24, 'yellow', {r: 3, sw: 2})
  + bar(x + w * .32 + 20, y + 35, x + w - 10, y + 35, '#9fb3ad') + bar(x + w * .32 + 20, y + 48, x + w - 18, y + 48, '#9fb3ad')
  + bar(x + 10, y + 66, x + w - 10, y + 66, '#9fb3ad') + bar(x + 10, y + 80, x + w * .6, y + 80, C.blue[1]);
const person = (cx, cy, s = 1, c = 'grey') => { const sw = 2.5 / s; return G(cx, cy, s, path('M-30 36Q-30 0 0 0Q30 0 30 36Z', c, {sw}) + circle(0, -20, 17, c, {sw})); };
const cloud = (cx, cy, s = 1, c = 'blue') => G(cx, cy, s, path('M-58 28a28 28 0 0 1 -6 -55a36 36 0 0 1 66 -14a30 30 0 0 1 52 26a22 22 0 0 1 -4 43Z', c, {sw: 2.5 / s}));
const padlock = (cx, cy, s = 1, c = 'green') => G(cx, cy, s, `<path d="M-11 -4V-14a11 11 0 0 1 22 0V-4" fill="none" stroke="${C[c][1]}" stroke-width="5" stroke-linecap="round"/>`
  + box(-18, -5, 36, 28, c, {r: 6, sw: 2.5 / s}) + dot(0, 6, 4, C[c][1]) + bar(0, 7, 0, 15, C[c][1], 3));
const key = (cx, cy, s = 1, c = 'purple') => G(cx, cy, s, `<path d="M-3 0H26M18 0v9M25 0v7" fill="none" stroke="${C[c][1]}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`
  + circle(-14, 0, 11, c, {sw: 2.5 / s}) + dot(-14, 0, 4, '#fff'));
const cert = (cx, cy, s = 1) => G(cx, cy, s, box(-22, -16, 44, 32, 'purple', {r: 4, fill: '#fff', sw: 2.5 / s}) + bar(-14, -7, 8, -7, MUTE, 3) + bar(-14, 1, 0, 1, MUTE, 3) + circle(12, 6, 6, 'yellow', {sw: 2 / s}));
const envelope = (cx, cy, w = 90, h = 60, c = 'teal') => box(cx - w / 2, cy - h / 2, w, h, c, {r: 6})
  + path(`M${cx - w / 2 + 4} ${cy - h / 2 + 5}L${cx} ${cy + h * .12}L${cx + w / 2 - 4} ${cy - h / 2 + 5}`, c, {fill: 'none'});
const chip = (cx, cy, s = 1) => { const sw = 2.5 / s; let b = '';
  for (let i = 0; i < 4; i++) { const p = -24 + i * 16; b += bar(p, -44, p, -34, '#8a9a95', 5) + bar(p, 34, p, 44, '#8a9a95', 5) + bar(-44, p, -34, p, '#8a9a95', 5) + bar(34, p, 44, p, '#8a9a95', 5); }
  return G(cx, cy, s, b + `<rect x="-34" y="-34" width="68" height="68" rx="8" fill="#2f8f6b" stroke="#0f3d30" stroke-width="${sw}"/><rect x="-19" y="-19" width="38" height="38" rx="4" fill="#cfd8d5" stroke="#4d6660" stroke-width="${sw}"/>` + dot(-25, -25, 3, '#cfd8d5')); };
const gear = (cx, cy, r, c = 'purple', n = 8) => { const st = 2 * Math.PI / n, ri = r * .78, P = [];
  for (let i = 0; i < n; i++) [[-.32, ri], [-.2, r], [.2, r], [.32, ri]].forEach(([k, rr]) => P.push(`${(cx + Math.cos((i + k) * st) * rr).toFixed(1)},${(cy + Math.sin((i + k) * st) * rr).toFixed(1)}`));
  return `<polygon points="${P.join(' ')}" fill="${C[c][0]}" stroke="${C[c][1]}" stroke-width="2.5" stroke-linejoin="round"/>` + circle(cx, cy, r * .34, c, {fill: '#fff'}); };
const cyl = (cx, cy, w, h, c = 'teal') => { const x = cx - w / 2, y = cy - h / 2, e = 12, ring = yy => `<path d="M${x} ${yy}A${w / 2} ${e} 0 0 0 ${x + w} ${yy}" fill="none" stroke="${C[c][1]}" stroke-width="2.5"/>`;
  return path(`M${x} ${y + e}V${y + h - e}A${w / 2} ${e} 0 0 0 ${x + w} ${y + h - e}V${y + e}`, c) + ring(y + e + (h - 2 * e) / 3) + ring(y + e + (h - 2 * e) * 2 / 3)
    + `<ellipse cx="${cx}" cy="${y + e}" rx="${w / 2}" ry="${e}" fill="${C[c][0]}" stroke="${C[c][1]}" stroke-width="2.5"/>`; };
const thermo = (cx, cy, s = 1) => { const sw = 2.5 / s; return G(cx, cy, s, `<rect x="-8" y="-42" width="16" height="70" rx="8" fill="#fff" stroke="${C.grey[1]}" stroke-width="${sw}"/>`
  + circle(0, 30, 14, 'red', {sw, edge: C.grey[1]}) + `<rect x="-3.5" y="-16" width="7" height="40" rx="3.5" fill="${C.red[1]}"/>` + dot(0, 30, 8.5, C.red[1])
  + [-30, -20, -10, 0].map(y => bar(11, y, 17, y, C.grey[1], 2 / s)).join('')); };
const motor = (cx, cy, c = 'green') => box(cx - 30, cy + 18, 42, 9, 'grey', {r: 3}) + box(cx + 18, cy - 13, 11, 26, 'grey', {r: 3}) + bar(cx + 30, cy, cx + 46, cy, C.grey[1], 6)
  + box(cx - 36, cy - 20, 54, 40, c, {r: 9}) + [-22, -9, 4].map(d => bar(cx + d, cy - 11, cx + d, cy + 11, C[c][1], 2.5)).join('');
const monitor = (x, y, w, h, c = 'grey') => path(`M${x + w / 2 - 18} ${y + h}h36l8 22h-52z`, 'grey') + bar(x + w / 2 - 44, y + h + 23, x + w / 2 + 44, y + h + 23, C.grey[1], 5)
  + box(x, y, w, h, c, {r: 10}) + box(x + 10, y + 10, w - 20, h - 20, 'grey', {r: 4, fill: '#fff', sw: 2});
// a thick robot limb between two joints, and the joint (a motor) itself
const limb = (x1, y1, x2, y2, w, c = 'teal') => bar(x1, y1, x2, y2, C[c][1], w + 5) + bar(x1, y1, x2, y2, C[c][0], w);
const joint = (x, y, r = 15, c = 'blue') => circle(x, y, r, c) + dot(x, y, r * .34, C[c][1]);
const robotArm = (bx, by, j1, j2, j3) => limb(bx, by - 50, j1[0], j1[1], 30, 'grey') + path(`M${bx - 58} ${by}L${bx - 42} ${by - 54}H${bx + 42}L${bx + 58} ${by}Z`, 'grey')
  + limb(j1[0], j1[1], j2[0], j2[1], 28) + limb(j2[0], j2[1], j3[0], j3[1], 22) + joint(j1[0], j1[1]) + joint(j2[0], j2[1]) + joint(j3[0], j3[1], 12);
// one block of a blockchain: rows = [label, value, pill colour or '', old value shown crossed out]
const block = (x, y, n, rows, o = {}) => { const w = o.w || 196, rh = o.rh || 40, hh = 38, c = o.c || 'teal', pw = o.pw || 70;
  let s = box(x, y, w, hh + rows.length * rh + 8, c, {r: 12, fill: '#fff'}) + `<path d="M${x} ${y + hh}V${y + 12}a12 12 0 0 1 12 -12H${x + w - 12}a12 12 0 0 1 12 12V${y + hh}z" fill="${C[c][1]}"/>`
    + T(x + w / 2, y + 26, 'Block ' + n, {z: 18, w: 700, a: 'middle', c: '#fff'});
  rows.forEach((r, i) => { const ry = y + hh + 4 + i * rh, cy = ry + rh / 2;
    if (i) s += bar(x + 10, ry, x + w - 10, ry, C.grey[0], 1.5);
    s += T(x + 14, cy + 5, r[0], {z: 15, c: MUTE});
    if (r[2]) { const p = r[4] || pw; s += box(x + w - 12 - p, cy - rh / 2 + 6, p, rh - 12, r[2], {r: 8}) + T(x + w - 12 - p / 2, cy + 5.5, r[1], {z: 16, w: 700, a: 'middle', m: true});
      if (r[3]) s += T(x + w - 22 - p, cy + 5, r[3], {z: 15, a: 'end', m: true, c: MUTE}) + bar(x + w - 64 - p, cy, x + w - 18 - p, cy, C.red[1], 2.5); }
    else s += T(x + w - 14, cy + 5, r[1], {z: 14, a: 'end', m: true}); });
  return s; };
const plant = (x, y) => bar(x, y, x, y - 44, C.green[1], 4) + path(`M${x} ${y - 12}q-24 -4 -28 -24q24 0 28 24z`, 'green', {sw: 2}) + path(`M${x} ${y - 22}q24 -4 28 -24q-24 0 -28 24z`, 'green', {sw: 2})
  + path(`M${x} ${y - 40}q-10 -12 0 -24q10 12 0 24z`, 'green', {sw: 2});
const wall = (x, y, w, h) => { const rh = 18; let s = box(x, y, w, h, 'yellow', {r: 3});
  for (let r = 0; r * rh < h - 1; r++) { const yy = y + r * rh; if (r) s += bar(x, yy, x + w, yy, C.yellow[1], 2);
    (r % 2 ? [w / 4, w * 3 / 4] : [w / 2]).forEach(d => { s += bar(x + d, yy + 2, x + d, Math.min(yy + rh, y + h) - 2, C.yellow[1], 2); }); }
  return s; };
const pill = (cx, cy, s, c, w, z = 15) => box(cx - w / 2, cy - z * .9, w, z * 1.8, c, {r: z * .9, sw: 2}) + T(cx, cy + z * .36, s, {z, w: 600, a: 'middle'});

const ledger = bar(-40, -26, 4, -26, MUTE, 5) + bar(-40, -9, -6, -9, MUTE, 5) + bar(-40, 8, 8, 8, MUTE, 5) + tick(28, -9, 14);

export const FIGS = {
  /* ================= 5.1 The internet and the World Wide Web ================= */
  '5.1': [
    {at: 0, title: 'The web runs on the internet', caption: 'The internet is the global infrastructure of connected networks. The World Wide Web is the collection of web pages that is accessed using the internet; email and video calls use the internet too.',
      svg: fig(436, [
        tag(260, 50, 'WORLD WIDE WEB', 'teal', {z: 19, w: 300, sub: 'web pages, linked by hyperlinks'}),
        webpage(64, 94), webpage(214, 94), webpage(364, 94),
        arrow(164, 142, 208, 142, 'teal'), arrow(314, 142, 358, 142, 'teal'),
        T(596, 70, 'other services', {z: 15, c: MUTE, a: 'middle'}),
        tag(596, 96, 'Email', 'grey', {z: 15, w: 150}), tag(596, 130, 'Video calls', 'grey', {z: 15, w: 150}), tag(596, 164, 'Online gaming', 'grey', {z: 15, w: 150}),
        arrow(260, 198, 260, 242, 'teal', {sw: 8}), T(282, 226, 'accessed using the internet', {z: 15, c: MUTE}),
        arrow(596, 196, 596, 240, 'grey', {sw: 8}),
        bar(84, 296, 200, 290, C.blue[1], 5), bar(200, 290, 512, 290, C.blue[1], 5), bar(200, 290, 360, 328, C.blue[1], 5), bar(360, 328, 512, 290, C.blue[1], 5), bar(512, 290, 644, 290, C.blue[1], 5),
        laptop(84, 290, .55), router(200, 286), router(512, 286), router(360, 324), server(644, 286, .7),
        tag(360, 390, 'THE INTERNET', 'blue', {z: 19, w: 460, sub: 'the global infrastructure: networks, cables and routers'}),
      ].join(''), 'Web pages linked by hyperlinks sit above a network of a laptop, routers and a server. Arrows show that the World Wide Web and other services such as email all use the internet.')},
    {at: 1, title: 'The three parts of a URL', caption: 'A URL is made of the protocol, the domain name (which identifies the web server) and the file name or path of the web page.',
      svg: fig(322, [
        T(34, 42, 'browser address bar', {z: 15, c: MUTE}),
        box(30, 54, 660, 72, 'grey', {r: 36, fill: '#fff'}), padlock(66, 88, .9, 'green'),
        box(96, 70, 107, 40, 'purple', {r: 7}), monoFit(104, 97, 'https://', 19, 91),
        box(207, 70, 187, 40, 'blue', {r: 7}), monoFit(215, 97, 'www.example.org', 19, 171),
        box(398, 70, 255, 40, 'teal', {r: 7}), monoFit(406, 97, '/courses/science.html', 19, 239),
        arrow(149.5, 134, 149.5, 180, 'purple'), arrow(300.5, 134, 300.5, 180, 'blue'), arrow(525.5, 134, 525.5, 180, 'teal'),
        tag(125, 210, 'protocol', 'purple', {z: 18, w: 190, sub: 'rules used to send it'}),
        tag(331, 210, 'domain name', 'blue', {z: 18, w: 206, sub: 'identifies the web server'}),
        tag(567, 210, 'file name / path', 'teal', {z: 18, w: 250, sub: 'the web page on that server'}),
        fact(360, 262, 'https = HTTP made secure: SSL/TLS encrypts the data'),
      ].join(''), 'A browser address bar showing https://www.example.org/courses/science.html split into three coloured parts labelled protocol, domain name and file name or path.')},
    {at: 3, title: 'How DNS finds a web page', caption: 'The browser sends the domain name to a DNS server, which returns the matching IP address. The browser then uses that IP address to request the page from the web server and renders the HTML it receives.',
      svg: fig(430, [
        box(24, 60, 232, 340, 'grey', {fill: '#fff', r: 12}),
        `<path d="M24 98V72a12 12 0 0 1 12 -12H244a12 12 0 0 1 12 12V98z" fill="${C.grey[0]}" stroke="${C.grey[1]}" stroke-width="2.5"/>`,
        dot(44, 79, 5, C.grey[1]) + dot(60, 79, 5, C.grey[1]),
        box(76, 68, 170, 22, 'grey', {r: 11, fill: '#fff', sw: 2}), T(161, 84, 'www.example.org', {z: 14, m: true, a: 'middle'}),
        step(50, 126, 1), T(74, 132, 'user types the URL', {z: 15}),
        step(50, 186, 7), T(74, 192, 'renders the HTML', {z: 15}),
        webpage(44, 212, 192, 172), box(54, 312, 76, 56, 'blue', {r: 3, sw: 2}) + bar(142, 318, 226, 318, '#9fb3ad') + bar(142, 334, 226, 334, '#9fb3ad') + bar(142, 350, 204, 350, '#9fb3ad') + bar(142, 366, 190, 366, C.blue[1]),
        tag(612, 52, 'DNS server', 'blue', {z: 18, w: 176, sub: 'finds the IP address'}), step(502, 52, 3),
        server(612, 142, .9, {c: 'blue'}),
        step(286, 96, 2), T(308, 102, 'domain name', {z: 15}), T(410, 102, 'www.example.org', {z: 14, m: true, w: 600}),
        arrow(264, 122, 574, 122, 'blue', {sw: 6}),
        step(286, 156, 4), T(308, 162, 'IP address', {z: 15}), T(394, 162, '203.0.113.25', {z: 14, m: true, w: 600}),
        arrow(574, 182, 264, 182, 'blue', {sw: 6}),
        tag(612, 262, 'Web server', 'teal', {z: 18, w: 176, sub: 'stores the web page'}),
        server(612, 350, .9, {c: 'teal'}),
        step(286, 304, 5), T(308, 310, 'request sent to', {z: 15}), T(428, 310, '203.0.113.25', {z: 14, m: true, w: 600}),
        arrow(264, 330, 574, 330, 'blue', {sw: 6}),
        step(286, 362, 6), T(308, 368, 'web page files (HTML)', {z: 15}),
        arrow(574, 388, 264, 388, 'teal', {sw: 6}),
      ].join(''), 'A browser window on the left exchanges numbered arrows with a DNS server (domain name out, IP address back) and then with a web server (request out, web page files back).')},
  ],

  /* ================= 5.2 Digital currency ================= */
  '5.2': [
    {at: 0, title: 'A decentralised digital currency', caption: 'A cryptocurrency has no central bank in control. Every computer (node) on the network keeps a copy of the record of all transactions, and payments go directly from one person to another.',
      svg: fig(404, [
        ...[[0, 1], [0, 2], [0, 3], [0, 4], [1, 2], [1, 3], [1, 4], [2, 4], [3, 4]].map(([a, b]) => { const N = [[360, 80], [584, 168], [498, 300], [222, 300], [136, 168]]; return bar(N[a][0], N[a][1], N[b][0], N[b][1], '#a9bfd6', 2.5); }),
        dot(360, 196, 50, '#fff'), circle(360, 196, 40, 'yellow'), circle(360, 196, 30, 'yellow', {sw: 2}), T(360, 202, '0101', {z: 17, w: 700, a: 'middle', m: true, c: C.yellow[1]}),
        ...[[360, 80], [584, 168], [498, 300], [222, 300], [136, 168]].map(([x, y]) => laptop(x, y, .58, {fill: '#fff', body: ledger})),
        arrow(290, 308, 430, 308, 'blue', {sw: 6}), T(360, 292, 'payment', {z: 15, w: 600, a: 'middle', c: C.blue[1]}),
        tag(566, 52, 'copy of the ledger', 'teal', {z: 16, w: 196}), lead(468, 56, 394, 72),
        tag(140, 52, 'node (a computer)', 'grey', {z: 16, w: 190}), lead(140, 68, 136, 136),
        fact(360, 352, 'no central bank: every node holds the same record'),
      ].join(''), 'Five laptops joined in a mesh around a digital coin. Each laptop screen shows a copy of the ledger, and a payment arrow goes directly from one laptop to another.')},
    {at: 1, title: 'Blocks linked into a chain', caption: 'Each block stores its own hash and the hash of the block before it. The matching hash values link the blocks together into a chain.',
      svg: fig(352, [
        block(20, 34, 1, [['data', 'Ali → Ben: 5'], ['time', '09:15'], ['prev hash', 'none'], ['hash', 'A71F', 'yellow']]),
        block(262, 74, 2, [['data', 'Ben → Cara: 2'], ['time', '09:20'], ['prev hash', 'A71F', 'yellow'], ['hash', '9C02', 'purple']]),
        block(504, 114, 3, [['data', 'Cara → Dev: 7'], ['time', '09:25'], ['prev hash', '9C02', 'purple'], ['hash', '3E5B', 'blue']]),
        arrow(258, 216, 220, 216, 'blue', {sw: 6}), arrow(500, 256, 462, 256, 'blue', {sw: 6}),
        tag(64, 300, 'hash', 'grey', {z: 16, w: 80}), TL(116, 296, ['a unique code calculated', 'from the block’s contents'], {z: 16}),
        tag(590, 44, 'prev hash', 'grey', {z: 16, w: 120}), T(590, 88, 'hash of the block before', {z: 16, a: 'middle'}),
      ].join(''), 'Three blocks drawn as a staircase. Each lists data, time, previous hash and hash. Block 2 stores A71F, the hash of block 1; block 3 stores 9C02, the hash of block 2.')},
    {at: 2, title: 'Why a changed block is spotted', caption: 'Changing the data in a block changes its hash. The next block still stores the old hash as its previous hash, so the chain no longer matches and other nodes reject it.',
      svg: fig(392, [
        block(62, 40, 1, [['data', 'Ali → Ben: 500', 'red', '', 146], ['time', '09:15'], ['prev hash', 'none'], ['hash', 'D4E8', 'red', 'A71F']], {w: 236, rh: 44, c: 'red'}),
        block(444, 84, 2, [['data', 'Ben → Cara: 2'], ['time', '09:20'], ['prev hash', 'A71F', 'yellow'], ['hash', '9C02', 'purple']], {w: 236, rh: 44}),
        bar(306, 236, 338, 236, C.red[1], 5, '1 10'), bar(404, 236, 436, 236, C.red[1], 5, '1 10'),
        circle(371, 236, 26, 'red'), T(371, 247, '≠', {z: 32, w: 700, a: 'middle', c: C.red[1]}),
        step(38, 104, 1), step(38, 236, 2), step(371, 190, 3),
        step(35, 346, 1), TL(58, 344, ['the amount in an old', 'block is changed'], {z: 15}),
        step(255, 346, 2), TL(278, 344, ['so that block’s', 'hash changes'], {z: 15}),
        step(455, 346, 3), TL(478, 344, ['the next block still stores', 'the old hash: no match'], {z: 15}),
      ].join(''), 'Block 1 has had its data changed, so its hash has changed from A71F to D4E8. Block 2 still stores A71F as the previous hash, shown with a not-equal sign between the two blocks.')},
  ],

  /* ================= 5.3 Cyber security ================= */
  '5.3': [
    {at: 0, title: 'A DDoS attack', caption: 'The attacker uses malware to control many computers (a botnet) and makes them all flood a web server with requests. The server is overwhelmed and cannot respond to genuine users.',
      svg: fig(416, [
        person(78, 200, 1.05, 'red'), tag(78, 264, 'attacker', 'red', {z: 16, w: 104}),
        TL(175, 176, ['takes control', 'using malware'], {z: 15, a: 'middle', c: MUTE, lh: 19}), arrow(126, 212, 224, 212, 'purple', {sw: 6}),
        box(232, 46, 136, 348, 'red', {fill: '#fff8f6', dash: '8 7', r: 14}),
        ...[104, 180, 256, 332].map((y, i) => arrow(352, y, 560, 163 + i * 19, 'red', {sw: 5})),
        ...[104, 180, 256, 332].map(y => laptop(300, y, .5, {c: 'red'})),
        tag(300, 46, 'botnet', 'red', {z: 16, w: 92}),
        T(452, 84, 'flood of requests', {z: 16, w: 600, a: 'middle', c: C.red[1]}),
        tag(604, 100, 'web server', 'grey', {z: 16, w: 124}), server(604, 192, 1, {c: 'red', led: C.red[1]}),
        bar(604, 312, 604, 256, C.green[1], 5, '7 9'), cross(604, 284, 13),
        laptop(604, 346, .55, {c: 'green'}), T(604, 400, 'genuine user: no response', {z: 15, a: 'middle'}),
      ].join(''), 'An attacker controls a botnet of four infected laptops. Each sends a red arrow of requests to one web server, while a genuine user below gets no response.')},
    {at: 2, title: 'How phishing works', caption: 'A fake email that looks genuine contains a link to a fake website. When the user enters their details there, they are sent to the attacker. Pharming needs no click: the user is redirected even when the correct URL is typed.',
      svg: fig(366, [
        step(40, 44, 1), T(64, 50, 'fake email arrives', {z: 16}),
        step(298, 44, 2), T(322, 50, 'link opens a fake site', {z: 16}),
        step(550, 44, 3), T(574, 50, 'details stolen', {z: 16}),
        box(24, 76, 208, 222, 'grey', {fill: '#fff', r: 12}),
        `<path d="M24 114V88a12 12 0 0 1 12 -12H220a12 12 0 0 1 12 12V114z" fill="${C.grey[0]}" stroke="${C.grey[1]}" stroke-width="2.5"/>`,
        envelope(54, 95, 30, 20, 'teal'), T(80, 101, 'New message', {z: 15, w: 600}),
        T(38, 140, 'From: “Your Bank”', {z: 15, w: 600}),
        TL(38, 168, ['Your account will be', 'closed today! Log in', 'to keep it open:'], {z: 15, lh: 20}),
        box(38, 242, 180, 36, 'blue', {r: 8}), T(128, 265, 'Click here to log in', {z: 15, w: 600, a: 'middle', c: C.blue[1]}),
        arrow(238, 260, 280, 260, 'blue', {sw: 6}),
        box(286, 76, 226, 222, 'grey', {fill: '#fff', r: 12}),
        `<path d="M286 114V88a12 12 0 0 1 12 -12H500a12 12 0 0 1 12 12V114z" fill="${C.grey[0]}" stroke="${C.grey[1]}" stroke-width="2.5"/>`,
        box(298, 84, 202, 22, 'red', {r: 11, fill: '#fff', sw: 2}), T(399, 100, 'paypa1.com/login', {z: 14, m: true, a: 'middle', c: C.red[1], w: 700}),
        T(302, 138, 'Username', {z: 14, c: MUTE}), box(302, 146, 194, 30, 'grey', {r: 6, fill: '#fff', sw: 2}), T(312, 166, 'sam_lee', {z: 14, m: true}),
        T(302, 198, 'Password', {z: 14, c: MUTE}), box(302, 206, 194, 30, 'grey', {r: 6, fill: '#fff', sw: 2}), ...[0, 1, 2, 3, 4, 5].map(i => dot(316 + i * 14, 221, 4, INK)),
        box(302, 250, 194, 32, 'teal', {r: 8}), T(399, 271, 'Log in', {z: 15, w: 600, a: 'middle'}),
        arrow(518, 196, 572, 196, 'red', {sw: 6}),
        person(630, 186, 1.2, 'red'), tag(630, 256, 'attacker', 'red', {z: 16, w: 104}),
        tag(128, 334, 'fake email', 'red', {z: 17, w: 130}), tag(399, 334, 'fake website', 'red', {z: 17, w: 150}),
      ].join(''), 'Three steps left to right: a fake bank email with a log-in link, a fake website at paypa1.com asking for a username and password, and an attacker who receives the details.')},
    {at: 4, title: 'What a firewall does', caption: 'A firewall sits between a computer or network and the internet. It checks incoming and outgoing traffic against a set of rules and blocks any traffic that breaks them.',
      svg: fig(398, [
        tag(360, 52, 'FIREWALL', 'yellow', {z: 19, w: 300, sub: 'checks all traffic against its rules'}),
        wall(318, 96, 84, 54), wall(318, 196, 84, 180),
        cloud(118, 222, 1.1, 'blue'), T(110, 222, 'internet', {z: 17, w: 600, a: 'middle'}),
        arrow(200, 173, 498, 173, 'green', {sw: 8, both: true}),
        T(256, 152, 'follows the rules', {z: 15, w: 600, a: 'middle', c: C.green[1]}), tick(452, 173, 14),
        arrow(200, 250, 308, 250, 'red', {sw: 7}), cross(318, 250, 14),
        T(254, 232, 'breaks the rules', {z: 15, w: 600, a: 'middle', c: C.red[1]}),
        curve('M124 258Q124 322 190 322H296', 308, 322, 0, 'red', {sw: 7}), cross(318, 322, 14),
        T(250, 304, 'blocked', {z: 15, w: 600, a: 'middle', c: C.red[1]}),
        laptop(556, 186, .8), server(668, 176, .72), tag(590, 264, 'your network', 'teal', {z: 17, w: 150}),
        lead(436, 332, 404, 306),
        box(436, 298, 264, 80, 'yellow', {r: 10}), T(452, 320, 'firewall rules', {z: 14, c: MUTE}),
        tick(460, 337, 9), T(478, 342, 'allow trusted websites', {z: 15}), cross(460, 360, 9), T(478, 365, 'block listed IP addresses', {z: 15}),
      ].join(''), 'A brick wall labelled firewall stands between the internet cloud and a laptop. A green two-way arrow passes through a gap in the wall; two red arrows stop at the wall with crosses. A card lists the firewall rules.')},
    {at: 5, title: 'Setting up a secure connection with SSL/TLS', caption: 'The server proves who it is with a digital certificate. Once the browser has checked it, both sides agree a session key and all data sent in either direction is encrypted.',
      svg: fig(440, [
        laptop(100, 72, .62), tag(212, 72, 'Browser', 'grey', {z: 17, w: 100}),
        server(620, 72, .62), tag(514, 72, 'Web server', 'grey', {z: 17, w: 128}),
        bar(100, 116, 100, 424, C.grey[1], 2.5, '6 7'), bar(620, 116, 620, 424, C.grey[1], 2.5, '6 7'),
        step(150, 146, 1), T(174, 152, 'asks for a secure connection', {z: 16}), arrow(112, 172, 608, 172, 'blue', {sw: 6}),
        step(150, 204, 2), T(174, 210, 'sends its digital certificate with its public key', {z: 16}), cert(574, 203), arrow(608, 230, 112, 230, 'purple', {sw: 6}),
        box(116, 256, 420, 44, 'yellow', {r: 10}), step(144, 278, 3), T(168, 284, 'browser checks the certificate is valid', {z: 16}), tick(508, 278, 13),
        step(150, 332, 4), T(174, 338, 'public key is used to agree a session key', {z: 16}), key(568, 331, .9), arrow(112, 356, 608, 356, 'purple', {sw: 6, both: true}),
        step(150, 388, 5), T(174, 394, 'encrypted session: all data is encrypted', {z: 16}), padlock(574, 384, .8), arrow(112, 414, 608, 414, 'green', {sw: 8, both: true}),
      ].join(''), 'A sequence of five numbered arrows between a browser and a web server: request for a secure connection, certificate sent, certificate checked, session key agreed, encrypted session.')},
  ],

  /* ================= 6.1 Automated systems ================= */
  '6.1': [
    {at: 0, title: 'The loop in every automated system', caption: 'Sensors take readings, an ADC converts them to digital, the microprocessor compares them with stored values and signals an actuator. The action changes the next reading, so the loop gives feedback.',
      svg: fig(410, [
        thermo(140, 96), tag(140, 176, 'Sensor', 'teal', {z: 19, w: 240, sub: 'measures a physical quantity'}),
        arrow(166, 100, 238, 100, 'teal', {sw: 6}), T(200, 82, 'analogue', {z: 15, c: MUTE, a: 'middle'}),
        tag(330, 100, 'ADC', 'yellow', {z: 19, w: 170, sub: 'analogue to digital'}),
        arrow(423, 100, 526, 100, 'teal', {sw: 6}), T(472, 82, 'digital', {z: 15, c: MUTE, a: 'middle'}),
        chip(580, 100), tag(580, 190, 'Microprocessor', 'purple', {z: 19, w: 236, sub: 'compares with stored values'}),
        arrow(580, 224, 580, 264, 'purple', {sw: 6}), T(598, 248, 'signal', {z: 15, c: MUTE}),
        motor(576, 294), tag(580, 364, 'Actuator', 'green', {z: 19, w: 220, sub: 'motor, valve, pump, switch'}),
        arrow(524, 296, 286, 296, 'green', {sw: 6}), T(405, 278, 'action changes the conditions', {z: 15, c: MUTE, a: 'middle'}),
        tag(150, 296, 'Surroundings', 'grey', {z: 19, w: 250, sub: 'temperature, light, pressure'}),
        arrow(140, 262, 140, 212, 'blue', {sw: 6}), T(160, 244, 'new reading: feedback', {z: 15, c: MUTE}),
        fact(166, 350, 'the loop repeats continuously', {z: 15, w: 270}),
      ].join(''), 'A loop: a sensor sends an analogue reading to an ADC, digital data goes to the microprocessor, a signal goes to an actuator, the action changes the surroundings and the sensor takes a new reading.')},
    {at: 1, title: 'The smart greenhouse', caption: 'Sensors send readings to the microprocessor, which compares them with the stored range of 20 °C to 26 °C and the minimum moisture level, then signals the actuators: heater, window motor and water valve.',
      svg: fig(436, [
        `<path d="M30 366V170L213 76L396 170V366Z" fill="#eef8fb"/>`,
        bar(152, 109, 152, 326, '#b9cdd6', 2), bar(274, 109, 274, 326, '#b9cdd6', 2), bar(30, 170, 396, 170, '#b9cdd6', 2),
        `<rect x="30" y="326" width="366" height="40" fill="#e6d3b3"/>` + bar(30, 326, 396, 326, '#8c6a3a', 2.5),
        bar(31, 196, 262, 196, '#7f98a3', 7),
        ...[120, 185, 250].map(x => path(`M${x - 8} 199H${x + 8}L${x} 211Z`, 'grey', {sw: 2}) + dot(x - 10, 226, 3.2, C.blue[1]) + dot(x, 236, 3.2, C.blue[1]) + dot(x + 10, 226, 3.2, C.blue[1]) + plant(x, 326)),
        path('M54 185L78 207V185L54 207Z', 'green') + bar(66, 196, 66, 178, C.green[1], 3) + bar(57, 178, 75, 178, C.green[1], 4),
        thermo(66, 268, .8),
        bar(295, 318, 295, 350, C.teal[1], 3.5) + bar(305, 318, 305, 350, C.teal[1], 3.5) + box(288, 298, 24, 22, 'teal', {r: 5}),
        box(326, 276, 58, 50, 'yellow', {r: 7}) + [338, 349, 361, 372].map(x => bar(x, 285, x, 317, C.yellow[1], 3)).join(''),
        path('M270 105.3L213 76L30 170V366H396V170L350 146.4', 'grey', {fill: 'none', sw: 3}),
        bar(350, 146, 355, 102, C.green[1], 4) + bar(270, 105.3, 362, 97, C.grey[1], 9) + bar(270, 105.3, 362, 97, '#dff1f8', 4) + circle(350, 146, 9, 'green'),
        tag(86, 50, 'water valve', 'green', {z: 15, w: 128}), lead(62, 65, 64, 182),
        tag(336, 50, 'window motor', 'green', {z: 15, w: 140}), lead(346, 65, 350, 134),
        tag(112, 402, 'temperature sensor', 'teal', {z: 15, w: 184}), lead(68, 388, 66, 304),
        tag(292, 402, 'moisture sensor', 'teal', {z: 15, w: 160}), lead(300, 388, 300, 352),
        tag(424, 402, 'heater', 'green', {z: 15, w: 84}), lead(412, 388, 376, 322),
        tag(590, 44, 'Microprocessor', 'purple', {z: 18, w: 200}),
        bar(590, 160, 590, 190, C.yellow[1], 4),
        box(480, 76, 220, 86, 'yellow', {r: 10}), T(590, 100, 'stored (pre-set) values', {z: 14, c: MUTE, a: 'middle'}), T(590, 126, '20 °C to 26 °C', {z: 19, w: 700, a: 'middle'}), T(590, 149, 'minimum moisture level', {z: 14, a: 'middle'}),
        chip(590, 228, .9),
        arrow(404, 214, 542, 214, 'blue', {sw: 6}), T(473, 198, 'readings (via ADC)', {z: 15, a: 'middle', c: MUTE}),
        arrow(542, 246, 404, 246, 'purple', {sw: 6}), T(473, 272, 'signals', {z: 15, a: 'middle', c: MUTE}),
        T(480, 302, 'below 20 °C', {z: 15, w: 700}), T(480, 321, 'heater on, close windows', {z: 15, c: MUTE}),
        T(480, 350, 'above 26 °C', {z: 15, w: 700}), T(480, 369, 'heater off, open windows', {z: 15, c: MUTE}),
        T(480, 398, 'soil too dry', {z: 15, w: 700}), T(480, 417, 'open the water valve', {z: 15, c: MUTE}),
      ].join(''), 'A greenhouse with a temperature sensor, a moisture sensor in the soil, a heater, a motorised roof window and a water valve. Readings go to a microprocessor holding the stored range 20 to 26 degrees, and signals come back to the actuators.')},
    {at: 2, title: 'The same pattern: an automatic street light', caption: 'A light sensor sends its reading to the microprocessor. If the light level is below the stored value, the microprocessor sends a signal to switch the lamp on.',
      svg: fig(396, [
        path('M62 38a27 27 0 1 0 26 40a22 22 0 0 1 -26 -40Z', 'yellow', {sw: 2}), dot(120, 44, 2.5, C.yellow[1]), dot(34, 108, 2.5, C.yellow[1]), dot(142, 84, 2, C.yellow[1]),
        poly('272,126 316,126 392,340 196,340', C.yellow[0], .8),
        bar(24, 340, 440, 340, C.grey[1], 4),
        bar(200, 338, 200, 110, C.grey[1], 9), bar(200, 110, 292, 110, C.grey[1], 9),
        path('M262 110H326L316 126H272Z', 'yellow'),
        path('M187 104a13 13 0 0 1 26 0Z', 'teal'),
        tag(98, 150, 'light sensor', 'teal', {z: 16, w: 144}), lead(128, 134, 192, 98),
        curve('M214 94C300 20 510 24 566 136', 568, 142, 64, 'blue', {sw: 6}),
        step(304, 78, 1), T(326, 84, 'light level reading', {z: 15}),
        chip(574, 190), step(650, 190, 2),
        tag(574, 288, 'Microprocessor', 'purple', {z: 18, w: 246, sub: 'darker than the stored value?'}),
        arrow(526, 200, 334, 124, 'purple', {sw: 6}),
        step(374, 234, 3), TL(396, 232, ['signal switches', 'the lamp on'], {z: 15, lh: 19}),
        tag(294, 368, 'lamp switches on', 'green', {z: 16, w: 182}),
        box(452, 330, 244, 54, 'yellow', {r: 10}), T(466, 352, 'IF light < stored value', {z: 14, m: true}), T(466, 372, 'THEN lamp ON', {z: 14, m: true, w: 700}),
      ].join(''), 'A street lamp at night with a light sensor on top. A blue arrow carries the light level reading to a microprocessor, and a purple arrow carries the signal back to switch the lamp on.')},
  ],

  /* ================= 6.2 Robotics ================= */
  '6.2': [
    {at: 0, title: 'The three characteristics of a robot', caption: 'A robot has a mechanical structure, electrical components (sensors, a microprocessor and actuators) and is programmable, so it can be given different tasks.',
      svg: fig(412, [
        bar(236, 372, 404, 372, C.grey[1], 4),
        box(384, 180, 24, 20, 'yellow', {r: 3}),
        robotArm(320, 372, [320, 262], [262, 146], [396, 118]),
        bar(396, 124, 396, 138, C.grey[1], 8) + box(380, 136, 32, 13, 'grey', {r: 4}) + path('M385 149v22l7 11', 'grey', {fill: 'none', sw: 5}) + path('M407 149v22l-7 11', 'grey', {fill: 'none', sw: 5}),
        box(311, 99, 28, 19, 'blue', {r: 4}) + dot(331, 108, 4.5, C.blue[1]),
        chip(320, 346, .42),
        T(300, 88, 'sensor', {z: 15, w: 600, c: C.blue[1], a: 'middle'}),
        T(346, 268, 'motor (actuator)', {z: 15, w: 600, c: C.blue[1]}),
        T(320, 398, 'microprocessor', {z: 15, w: 600, c: C.blue[1], a: 'middle'}),
        tag(130, 60, 'Mechanical structure', 'teal', {z: 18, w: 216, sub: 'arm, joints and gripper'}), lead(186, 88, 280, 184),
        tag(562, 58, 'Electrical components', 'blue', {z: 18, w: 270, sub: 'sensors, microprocessor, actuators'}), lead(440, 86, 342, 104),
        tag(580, 232, 'Programmable', 'purple', {z: 18, w: 220, sub: 'its program can be changed'}),
        box(476, 280, 208, 104, 'purple', {fill: '#fff', r: 10}),
        ...['pick up part', 'move to belt', 'release part', 'repeat'].map((s, i) => T(492, 305 + i * 22, s, {z: 14, m: true, w: i === 3 ? 700 : 500})),
        arrow(470, 346, 386, 346, 'purple', {sw: 6}),
      ].join(''), 'A robot arm with its arm and gripper labelled mechanical structure, its camera sensor, joint motors and microprocessor labelled electrical components, and a program listing labelled programmable.')},
    {at: 1, title: 'Why industry uses robots: welding car bodies', caption: 'Robots suit tasks that are repetitive, need great precision or are dangerous for people, such as welding car bodies on a production line.',
      svg: fig(396, [
        tag(128, 52, 'Repetitive', 'teal', {z: 18, w: 216, sub: 'same task, 24 hours a day'}),
        tag(360, 52, 'Precise', 'green', {z: 18, w: 216, sub: 'every weld is identical'}),
        tag(592, 52, 'Dangerous', 'red', {z: 18, w: 216, sub: 'heat, sparks and fumes'}),
        bar(30, 358, 250, 358, C.grey[1], 4),
        box(372, 330, 328, 18, 'grey', {r: 9}) + [392, 440, 488, 536, 584, 632, 680].map(x => dot(x, 339, 4, C.grey[1])).join('') + bar(400, 350, 400, 372, C.grey[1], 6) + bar(672, 350, 672, 372, C.grey[1], 6),
        G(404, 330, 1, path('M6 -22Q4 -52 30 -56L70 -62Q98 -100 140 -102H196Q232 -100 256 -66L276 -60Q288 -56 288 -40V-22Z', 'grey')
          + path('M86 -62Q106 -90 140 -92H150V-62Z', 'blue', {sw: 2}) + path('M160 -92H194Q220 -90 238 -62H160Z', 'blue', {sw: 2})
          + circle(62, -20, 20, 'dark', {fill: '#3a4d48'}) + dot(62, -20, 7, C.grey[0]) + circle(228, -20, 20, 'dark', {fill: '#3a4d48'}) + dot(228, -20, 7, C.grey[0])),
        limb(396, 152, 492, 214, 9, 'grey'),
        robotArm(120, 358, [120, 248], [206, 128], [396, 152]),
        poly('508,196 514,214 532,208 522,224 540,234 521,238 526,256 510,245 498,260 497,241 478,240 493,228 484,212 501,216', C.yellow[0]) + `<polygon points="508,196 514,214 532,208 522,224 540,234 521,238 526,256 510,245 498,260 497,241 478,240 493,228 484,212 501,216" fill="none" stroke="${C.yellow[1]}" stroke-width="2.5" stroke-linejoin="round"/>`,
        bar(548, 208, 560, 200, C.yellow[1], 3) + bar(552, 232, 566, 234, C.yellow[1], 3) + bar(470, 198, 462, 188, C.yellow[1], 3),
      ].join(''), 'A robot arm welding the roof of a car body on a conveyor, with sparks at the weld. Three labels give the reasons: repetitive, precise and dangerous.')},
  ],

  /* ================= 6.3 Artificial intelligence ================= */
  '6.3': [
    {at: 1, title: 'The four parts of an expert system', caption: 'The user answers questions through the interface. The inference engine applies the rules in the rule base to the facts in the knowledge base to reach a conclusion.',
      svg: fig(404, [
        person(62, 200, 1, 'grey'), tag(62, 264, 'User', 'grey', {z: 16, w: 72}),
        arrow(100, 200, 144, 200, 'blue', {both: true}),
        tag(225, 96, 'Interface', 'blue', {z: 18, w: 240, sub: 'asks questions, shows answers'}),
        monitor(150, 146, 150, 104, 'blue'), T(225, 190, 'Engine starts?', {z: 14, w: 600, a: 'middle'}), pill(200, 216, 'Yes', 'grey', 44, 14), pill(250, 216, 'No', 'yellow', 44, 14),
        arrow(306, 200, 352, 200, 'blue', {both: true}),
        gear(410, 200, 50, 'purple'),
        tag(410, 300, 'Inference engine', 'purple', {z: 18, w: 224, sub: 'applies the rules to the facts'}),
        tag(610, 54, 'Knowledge base', 'teal', {z: 18, w: 180, sub: 'facts from experts'}),
        cyl(612, 140, 110, 84, 'teal'),
        arrow(458, 174, 550, 146, 'purple', {both: true}),
        box(557, 222, 110, 86, 'yellow', {r: 8}), T(571, 248, 'IF …', {z: 14, m: true, w: 600}), T(571, 270, 'AND …', {z: 14, m: true, w: 600}), T(571, 292, 'THEN …', {z: 14, m: true, w: 600}),
        arrow(458, 226, 550, 256, 'purple', {both: true}),
        tag(612, 358, 'Rule base', 'yellow', {z: 18, w: 170, sub: 'IF … THEN … rules'}),
      ].join(''), 'A user talks to the interface on a screen. The interface is linked to the inference engine, drawn as a gear, which is linked to the knowledge base (a database) and the rule base (a list of IF THEN rules).')},
    {at: 2, title: 'Using an expert system: a car fault', caption: 'The interface asks questions and passes each answer to the inference engine, which uses the rule base to search the knowledge base until it can display a conclusion, often with a probability.',
      svg: fig(376, [
        monitor(24, 40, 292, 276),
        T(170, 80, 'Car fault finder', {z: 17, w: 700, a: 'middle'}), bar(48, 92, 292, 92, C.grey[0], 2),
        step(60, 122, 1), T(82, 128, 'Will the engine start?', {z: 15}), pill(272, 122, 'No', 'yellow', 44),
        step(60, 168, 4), T(82, 174, 'Do the lights work?', {z: 15}), pill(272, 168, 'No', 'yellow', 44),
        box(46, 200, 248, 90, 'green', {r: 10}), step(70, 228, 5), T(92, 234, 'Battery is flat', {z: 18, w: 700}), T(92, 258, 'probability: 90%', {z: 15}), T(92, 278, 'reasoning shown', {z: 14, c: MUTE}),
        tag(540, 52, 'Inference engine', 'purple', {z: 17, w: 196}), gear(520, 130, 44, 'purple'),
        step(344, 94, 2), T(366, 100, 'answers', {z: 15}), arrow(324, 116, 468, 116, 'blue', {sw: 6}),
        curve('M484 162C440 252 400 268 334 268', 322, 268, 180, 'green', {sw: 6}), T(392, 298, 'conclusion', {z: 15, a: 'middle'}),
        arrow(540, 176, 540, 222, 'purple', {both: true}), step(572, 198, 3), T(594, 204, 'uses the rules', {z: 15}),
        box(470, 228, 230, 112, 'yellow', {r: 10}), T(484, 250, 'matching rule in the rule base', {z: 14, c: MUTE}),
        T(484, 274, 'IF engine will not start', {z: 14, m: true}), T(484, 296, 'AND lights do not work', {z: 14, m: true}), T(484, 318, 'THEN battery is flat', {z: 14, m: true, w: 700}),
      ].join(''), 'A screen asks whether the engine will start and whether the lights work; both answers are no. The answers go to the inference engine, which uses the rule IF engine will not start AND lights do not work THEN battery is flat, and the conclusion is shown on the screen with a probability.')},
    {at: 3, title: 'How machine learning improves a spam filter', caption: 'The program finds patterns in training data and uses them to make predictions about new data. Feedback on whether it was right makes it adjust its own rules, without being reprogrammed.',
      svg: fig(402, [
        step(86, 46, 1), step(365, 46, 2), step(612, 46, 3),
        envelope(86, 100, 84, 54, 'teal'), tag(136, 122, 'not spam', 'green', {z: 14, w: 86, h: 26}),
        envelope(86, 172, 84, 54, 'teal'), tag(136, 194, 'spam', 'red', {z: 14, w: 60, h: 26}),
        arrow(198, 140, 282, 140, 'teal', {sw: 8}),
        box(290, 88, 150, 104, 'purple', {r: 12, fill: '#fff'}), gear(334, 140, 30, 'purple'),
        bar(378, 114, 426, 114, MUTE, 4) + bar(378, 132, 416, 132, MUTE, 4) + box(373, 143, 58, 16, 'yellow', {r: 5, sw: 2}) + bar(378, 170, 422, 170, MUTE, 4),
        arrow(448, 140, 540, 140, 'green', {sw: 8}),
        envelope(606, 132, 104, 66, 'teal'), tag(650, 168, 'spam', 'red', {z: 14, w: 60, h: 26}),
        tag(118, 250, 'Training data', 'teal', {z: 18, w: 196, sub: 'emails already labelled'}),
        tag(365, 250, 'Program', 'purple', {z: 18, w: 226, sub: 'finds patterns in the data'}),
        tag(601, 250, 'New email', 'green', {z: 18, w: 198, sub: 'predicts: spam or not'}),
        curve('M601 284C601 340 365 340 365 296', 365, 284, -90, 'yellow', {sw: 8}),
        step(424, 300, 4), T(446, 306, 'right or wrong?', {z: 15}),
        fact(483, 346, 'feedback: the program adjusts its own rules'),
      ].join(''), 'Emails already labelled spam or not spam go into a program that finds patterns. The program predicts whether a new email is spam, and a feedback arrow returns to the program so it can adjust its own rules.')},
  ],
};
