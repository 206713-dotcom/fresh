/* Fresh Sociology: the opening picture. A city at dusk: every lit window has a life in it (the rooms are rooms.js's), people walk
   home, the bus and the train go by. Tap any window and threads run from that life to the others until the whole street is lit:
   the society behind it. Untouched, a few lives join up by themselves now and then. Look: city.css; frame and words: ../wow.css.
   Everything is placed in units (S pixels each): y counts up from the bottom, so nothing is stretched or cut off at any size. */
(function () {
  'use strict';
  const { r, p, c, e, l, at, rep, man, dk, lt, mix, SK } = Rooms.art, f1 = n => Math.round(n * 10) / 10, INK = '#1d0f2b', GLOW = '#ffd08a';
  const STYLE = {
    wine: ['#8a344a', '#6a2540', '#f0bd95'], teal: ['#2b6470', '#1f4a5a', '#f1cf9f'], indigo: ['#54428c', '#3e2f70', '#e3bcd0'], clay: ['#ad5b3c', '#874130', '#f8d6a4'], plum: ['#713a70', '#562a5a', '#f0c3a8'], blue: ['#36588c', '#28426e', '#e9cdb0'],
  };
  const WW = 168, WH = 104, GAP = 16, FH = 132, GF = 142;   // a window, the space beside it, a floor, the ground floor
  const shade = g => g.replace(/(fill|stroke)="#[0-9a-f]{6}"/g, '$1="#57203f"');
  /* what can be seen against a blind or a curtain */
  const BLIND = {
    dance: () => '', read: () => shade(man(66, 112, { s: 96, sit: 1, L: 'table', R: 'table', hs: 'bun', x: p('M-9 -58L0 -54L9 -58V-70L0 -66L-9 -70z', '#57203f') })) + shade(l('M118 104V46', '#57203f', 4) + p('M102 52L110 26H126L134 52z', '#57203f')),
    hug: () => shade(man(74, 116, { s: 100, hs: 'short', L: 'down', R: 'out' }) + man(94, 116, { s: 94, hs: 'long', L: 'out', R: 'down', robe: 1 })), cook: () => shade(man(58, 116, { s: 98, hs: 'bun', R: 'point' }) + r(88, 76, 62, 40, '#57203f') + r(104, 62, 22, 12, '#57203f', 3)),
    cat: () => shade(p('M54 104q-4-22 8-34l-2-12 8 6h8l8-6-2 12q14 12 10 34z', '#57203f') + l('M88 100q18 2 16-18', '#57203f', 4) + p('M112 104v-16h24v16zM116 88q-8-22-18-24 16-2 24 16 0-26 12-32-2 14-6 32 10-12 18-10-12 6-20 18z', '#57203f')),
    baby: () => shade(man(84, 116, { s: 102, hs: 'tail', L: [14, -60, 4, -66], R: [16, -62, 6, -62], x: e(4, -70, 10, 6, '#57203f') + c(12, -75, 5, '#57203f') })),
  };
  let host, S, W, H, wins = [], timers = [], auto = 0, live = false, held = 0;

  /* one window: a room, someone behind a blind, or nobody up yet (o). x, y: its top left corner in the building */
  function win(x, y, w, h, kind, st, X, Y0, k) {
    const i = wins.length, [f, , tr] = st, dark = kind === 'o' || kind[0] === '.', kd = kind.replace('.', ''); wins.push({ x: X + (x + w / 2) * k, y: Y0 + (y + h / 2) * k,  w: w * k, h: h * k, dark, bar: dk(tr, .3) });
    const body = BLIND[kd] ? r(0, 0, 168, 120, '#ffbe6c') + r(0, 0, 168, 42, '#ffd696') + BLIND[kd]() + rep(9, q => r(0, 8 + q * 12, 168, 1.6, '#e08f4c')) : kd === 'o' ? r(0, 0, 168, 120, '#f3a85c') + r(0, 0, 168, 50, '#ffd08a') + p('M0 0H44Q40 60 12 120H0zM168 0H124Q128 60 156 120H168z', '#c4604e') + shade(p('M66 120V92H102V120zM84 94q-20-10-22-34 16 4 22 22 0-30 14-40 6 22-8 42 14-10 22-6-10 14-28 16z', '#57203f')) : '';
    const vb = body ? '0 0 168 120' : '30 12 300 192';
    return r(x - 6, y - 6, w + 12, h + 12, tr, 2) + `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${vb}" preserveAspectRatio="xMidYMid slice">${body || Rooms.rich(kd)}</svg>`
      + (body ? '' : r(x, y, w, h, 'url(#ctWarm)')) + r(x - 10, y + h + 6, w + 20, 6, tr, 1) + r(x - 10, y + h + 10, w + 20, 3, dk(tr, .35));
  }
  const awn = (x, y, w, a, b) => { const n = Math.round(w / 18), q = w / n; return rep(n, i => p(`M${f1(x + i * q)} ${y}h${f1(q)}l0 20q${f1(-q / 2)} 10 ${f1(-q)} 0z`, i % 2 ? b : a)) + r(x, y - 3, w, 5, dk(a, .25)); };
  const plant = (x, y, s = 1) => at(x, y, s, p('M-9 0L-7 -13H7L9 0z', '#c9603f') + p('M0 -12Q-16 -18 -15 -34Q-3 -30 0 -14Q-3 -38 6 -44Q12 -28 1 -13Q10 -28 19 -26Q16 -14 0 -12z', '#3f8f68'));
  /* the front of a building; its foot is at (X, Y0), k its scale. o: st, cols, up (rows of windows, from the top), shop [window, awning], top, bal (windows with a balcony) */
  function front(X, Y0, k, o) {
    const st = STYLE[o.st], [f, d, tr] = st, n = o.up[0].length, w = n * WW + (n + 1) * GAP + 12, h = o.up.length * FH + GF, x0 = GAP + 6;
    let g = r(0, -h, w, h, f) + p(rep(Math.floor(h / 11), i => i % 3 ? '' : rep(Math.ceil(w / 90), j => `M${f1((j * 90 + (i * 37) % 80) % (w - 26))} ${f1(-h + 6 + i * 11)}h22v4h-22z`)), dk(f, .1)) + r(0, -h, 6, h, lt(f, .22)) + r(w - 16, -h, 16, h, d);
    o.up.forEach((row, i) => { const y = -h + i * FH + 16; g += r(0, y + FH - 14, w, 4, d); row.forEach((q, j) => { const x = x0 + j * (WW + GAP); g += win(x, y, WW, WH, q, st, X, Y0, k); if ((o.bal || []).includes(q)) g += r(x - 12, y + WH + 5, WW + 24, 6, INK, 1) + rep(17, z => r(x - 9 + z * 11.4, y + WH - 24, 2, 30, INK)) + r(x - 12, y + WH - 27, WW + 24, 4, INK, 2) + plant(x + 14, y + WH + 5, .8) + plant(x + WW - 12, y + WH + 5, .95); }); });
    /* the ground floor: a shop window with its awning, and the door */
    g += r(0, -GF, w, GF, dk(f, .34)) + r(0, -GF, w, 7, tr) + r(0, -12, w, 12, d); const sw = n > 1 ? w - 96 : w - 74; g += win(16, -GF + 28, sw - 26, GF - 46, o.shop[0], st, X, Y0, k) + awn(8, -GF + 9, sw - 8, o.shop[1], '#fff0d8');
    g += r(sw + 8, -106, w - sw - 24, 106, tr, 2) + r(sw + 13, -101, w - sw - 34, 101, o.shop[2] || '#2c1638') + r(sw + 19, -94, w - sw - 46, 46, GLOW, 1) + c(sw + 20, -38, 2.6, GLOW);
    /* the roof */
    if (o.top === 'flat' || o.top === 'party') g += r(-8, -h - 14, w + 16, 16, tr, 2) + r(-8, -h - 2, w + 16, 5, dk(tr, .35)) + rep(Math.floor(w / 24), i => r(6 + i * 24, -h + 3, 8, 6, dk(tr, .35)));
    if (o.top === 'flat') g += o.bare ? '' : l(`M${w * .2} ${-h - 14}V${-h - 40}M${w * .2 + 40} ${-h - 14}V${-h - 40}M${w * .2} ${-h - 14}L${w * .2 + 40} ${-h - 40}`, INK, 3) + r(w * .2 - 6, -h - 84, 52, 46, '#8a4b3c', 2) + rep(3, i => r(w * .2 - 6, -h - 76 + i * 14, 52, 2.4, '#5d2c30')) + p(`M${w * .2 - 11} ${-h - 84}L${w * .2 + 20} ${-h - 106}L${w * .2 + 51} ${-h - 84}z`, '#5d2c30') + l(`M${w * .78} ${-h - 14}V${-h - 74}M${w * .78 - 16} ${-h - 66}h32M${w * .78 - 11} ${-h - 56}h22`, INK, 3);
    if (o.top === 'gable') { const m = w / 2, a = o.roof || '#3a2247'; g += p(`M-12 ${-h}L${m} ${-h - 88}L${w + 12} ${-h}z`, a) + p(`M${m} ${-h - 88}L${w + 12} ${-h}H${m + 24}z`, dk(a, .3)) + p(`M-12 ${-h}L${m} ${-h - 88}L${m + 6} ${-h - 84}L2 ${-h}z`, lt(a, .28)) + r(w * .74, -h - 86, 22, 56, d) + r(w * .74 - 4, -h - 90, 30, 7, tr) + c(m, -h - 34, 20, tr) + c(m, -h - 34, 15, GLOW) + r(m - 1.5, -h - 49, 3, 30, tr) + r(m - 15, -h - 35.5, 30, 3, tr) + r(-12, -h - 3, w + 24, 7, tr, 2); }
    if (o.top === 'mansard') { const a = o.roof || '#33295c'; g += p(`M-6 ${-h}L14 ${-h - 66}H${w - 14}L${w + 6} ${-h}z`, a) + p(`M${w - 44} ${-h}V${-h - 66}H${w - 14}L${w + 6} ${-h}z`, dk(a, .3)) + r(10, -h - 71, w - 20, 7, tr, 2) + rep(n, i => { const x = x0 + i * (WW + GAP) + WW / 2 - 24; return p(`M${x - 6} ${-h - 46}L${x + 24} ${-h - 76}L${x + 54} ${-h - 46}z`, tr) + r(x, -h - 47, 48, 47, tr) + r(x + 6, -h - 42, 36, 38, i % 2 ? '#ffbe6c' : GLOW) + r(x + 22.5, -h - 42, 3, 38, tr); }) + r(-10, -h - 3, w + 20, 7, tr, 2) + r(w * .5 - 13, -h - 110, 26, 44, d) + r(w * .5 - 17, -h - 113, 34, 7, tr) + rep(2, i => r(w * .5 - 9 + i * 11, -h - 125, 7, 13, '#c9603f')); }
    if (o.top === 'party') g += rep(Math.floor((w - 8) / 13), i => r(4 + i * 13, -h - 42, 2, 30, INK)) + r(0, -h - 44, w, 4, INK, 2) + plant(20, -h - 14, 1.2) + plant(w - 20, -h - 14, 1.35);
    return { g: at(f1(X), f1(Y0), +k.toFixed(4), g), w: w * k, h: h * k, lw: w, lh: h };
  }
  /* someone walking: man() with legs that swing */
  function walker(o) {
    const s = man(0, 0, { s: 100, ...o }), b = o.b || '#3b2a4a', mid = o.robe || o.skirt ? '' : null, leg = (q, m) => `<g class="leg${m}">${p('M-4.8 -56L-4.4 -3H3.6L5 -56z', q)}${p('M-4.8 0V-5H3Q8.4 -5 8.6 0z', '#1d0f2b')}</g>`;
    if (mid === '') return s; const i = s.indexOf('<path d="M-10 -54 L-10 -3'), j = s.indexOf('<g>', i); return s.slice(0, i) + leg(dk(b, .3), ' b') + leg(b, '') + s.slice(j);
  }
  const post = (x, y) => r(x - 2.5, y - 128, 5, 128, INK) + r(x - 8, y - 9, 16, 9, INK, 2) + l(`M${x} ${y - 126}Q${x} ${y - 142} ${x + 18} ${y - 142}`, INK, 5) + p(`M${x + 8} ${y - 142}h22l5 11h-32z`, INK) + r(x + 7, y - 132, 24, 5, '#fff0c4', 2);
  const tree = (x, y, s, f = '#2f6b58') => at(x, y, s, r(-4, -58, 8, 58, '#43233a') + c(0, -92, 38, f) + c(-24, -70, 25, dk(f, .12)) + c(24, -72, 26, dk(f, .22)) + c(-10, -102, 22, lt(f, .14)) + c(-22, -80, 12, lt(f, .2)));
  const bus = () => e(118, 1, 128, 6, '#150a20', .5) + r(0, -92, 236, 80, '#d8402f', 14) + r(0, -40, 236, 22, '#a92a2a', 4) + r(4, -90, 228, 5, '#f07a58', 3) + rep(5, i => r(12 + i * 37, -80, 32, 34, '#ffe2a0', 4) + (i === 3 ? '' : c(28 + i * 37, -62, 7.4, SK[(i * 2 + 1) % 5]) + p(`M${20.4 + i * 37} -65q0-9 7.6-9t7.6 9q-7-4-15.2 0z`, ['#2a1a22', '#5b3524', '#2a1a22', '', '#7a52c7'][i]) + p(`M${17 + i * 37} -46q0-9 11-9t11 9z`, ['#2f8577', '#f2c14e', '#5f8fc4', '', '#e88a55'][i]))) + r(199, -82, 30, 58, '#ffe2a0', 4) + r(213, -82, 2.6, 58, '#a92a2a') + [46, 176].map(x => c(x, -13, 17, '#1d0f2b') + c(x, -13, 7, '#cfc0d6')).join('') + r(228, -34, 8, 8, '#fff6d8', 2);
  const spokes = (x, y) => `<g class="ct-spin" style="transform-origin:${x}px ${y}px"><circle cx="${x}" cy="${y}" r="19" fill="none" stroke="#170b22" stroke-width="3.6"/>${l(`M${x - 18} ${y}H${x + 18}M${x} ${y - 18}V${y + 18}M${x - 13} ${y - 13}L${x + 13} ${y + 13}M${x - 13} ${y + 13}L${x + 13} ${y - 13}`, '#a98ab0', 1)}</g>`;
  const cyclist = () => spokes(20, -20) + spokes(88, -20) + l('M20 -20L40 -54H72L50 -20zM50 -20L36 -62M88 -20L70 -64l10 -4M28 -62h16', '#f2c14e', 4) + l('M40 -66L62 -44L52 -18', '#22304c', 8) + p('M52 -12h13v-6h-13z', INK) + p('M34 -64Q34 -98 54 -104L64 -98Q54 -84 52 -62z', '#2f9a86') + l('M58 -96L66 -78L78 -70', '#247a6c', 7) + c(79, -69, 4, SK[2]) + c(64, -114, 9.6, SK[2]) + p('M54 -116Q54 -128 66 -127Q77 -125 75 -116z', '#ffd37a') + r(26, -86, 17, 24, '#c2475a', 5);
  const train = () => rep(4, i => r(i * 118, -40, 114, 34, '#e9d3c0', i % 3 ? 4 : 9) + r(i * 118, -14, 114, 5, '#d8402f') + rep(6, j => r(i * 118 + 8 + j * 17, -34, 12, 14, '#ffdf94', 2) + ((i + j * 2) % 3 ? c(i * 118 + 14 + j * 17, -24, 3.6, '#6a2f4c') + r(i * 118 + 10 + j * 17, -21, 8, 3, '#6a2f4c', 1) : '')) + r(i * 118 + 14, -6, 24, 5, INK, 2) + r(i * 118 + 76, -6, 24, 5, INK, 2)) + r(464, -28, 5, 7, '#fff6d8', 2);

  function build() {
    if (!host || !host.isConnected) return; const cw = host.clientWidth, ch = host.clientHeight; if (!cw || !ch) return;
    stop(); wins = []; const tall = ch > cw * 1.12, box = host.getBoundingClientRect();
    S = tall ? Math.max(cw / 900, .6) : Math.max(ch / 800, cw / 1560, .7); W = cw / S; H = ch / S; const small = tall && W < 700, Y = b => H - b, px = v => f1(v * S);
    let words = 0; host.parentNode.querySelectorAll('h1, .wow-line, .wow-pick').forEach(q => { const g = document.createRange(); g.selectNodeContents(q); for (const b of g.getClientRects()) words = Math.max(words, (b.right - box.left) / S); });
    const last = host.parentNode.querySelector('.wow-copy > :last-child'), foot = (last.getBoundingClientRect().bottom - box.top) / S;   // where the words end
    const g0 = small ? 92 : 104, out = []; let open = false;
    const layer = d => { if (open) out.push('</div>'); open = true; out.push(`<div class="ct-l" data-depth="${d}">`); };
    const st = (x, y, w, h, body, cls = '') => out.push(`<svg class="ct-s ${cls}" style="left:${px(x)}px;top:${px(y)}px;width:${px(w)}px;height:${px(h)}px" viewBox="${f1(x)} ${f1(y)} ${f1(w)} ${f1(h)}">${body}</svg>`);
    const mv = (x, y, s, b, body, cls, css = '') => out.push(`<svg class="ct-s ${cls}" style="left:${px(x + b[0] * s)}px;top:${px(y + b[1] * s)}px;width:${px(b[2] * s)}px;height:${px(b[3] * s)}px;transform-origin:${px(-b[0] * s)}px ${px(-b[1] * s)}px;${css}" viewBox="${b.join(' ')}">${body}</svg>`);
    const free = H - foot - g0, bx = tall ? -26 : Math.max(words + 34, W * .44), k = tall ? (small ? .84 : 1.04) : Math.max(.74, Math.min(1.06, (W - bx) / 690));

    /* the sky */
    layer(0); out.push('<div class="ct-sky"></div>');
    st(0, 0, W, H * .6, rep(70, i => { const x = (i * 211.7) % W, y = (i * 83.3) % (H * .46); return x < words + 16 && y > 26 && y < foot && i % 5 ? '' : c(f1(x), f1(y), i % 6 ? 1.2 : 2, '#ffe9d2', i % 3 ? .45 : .85); }));
    layer(1);
    const gb = host.parentNode.querySelector('.wow-go').getBoundingClientRect(), mx = tall ? W - (small ? 90 : 170) : bx + 150 * k, my = tall ? (gb.top + gb.height / 2 - box.top) / S : 96, mr = small ? 46 : 62; if (!small || (gb.right - box.left) / S < W - 160) mv(mx, my, 1, [-mr * 2, -mr * 2, mr * 4, mr * 4], c(0, 0, mr * 1.9, '#ffcf9a', .07) + c(0, 0, mr * 1.4, '#ffcf9a', .1) + c(0, 0, mr, '#ffeccb') + c(mr * .3, -mr * .25, mr * .17, '#f2cf9f') + c(-mr * .4, mr * .2, mr * .24, '#f2cf9f') + c(mr * .2, mr * .5, mr * .1, '#f2cf9f'), '');
    mv(0, tall ? foot * .04 + 12 : 40, 1, [-6, -5, 14, 10], c(0, 0, 2.4, '#fff') + c(5, 0, 1.6, '#ff8f7a'), 'ct-plane', `--a:${px(-40)}px;--b:${px(W + 40)}px`);
    /* the far city, two rows of it; the windows in .ct-more light when everyone is joined */
    const line = (seed, f, lo, hi, w0, base) => { let o = '', x = -50, i = seed; const L = ['', '', '', '']; while (x < W + 40) { const w = w0 + (i * 37) % 46, h = base + lo + (i * 61) % (hi - lo), y = Y(g0 + h); o += r(f1(x), f1(y), w, h + 20, f) + r(f1(x), f1(y), 3, h + 20, lt(f, .16)) + (i % 4 === 0 ? r(f1(x + w * .2), f1(y - 16), f1(w * .6), 18, f) + l(`M${f1(x + w / 2)} ${f1(y - 16)}v-34`, f, 3) : i % 4 === 1 ? p(`M${f1(x)} ${f1(y)}l${w / 2}-26 ${w / 2} 26z`, f) : i % 4 === 2 ? r(f1(x + w * .55), f1(y - 22), 20, 24, f) : ''); rep(Math.floor(h / 24), a => rep(Math.floor((w - 12) / 17), b => { const q = (b * 7 + a * 5 + i * 3 + a * b) % 5, s = `M${f1(x + 9 + b * 17)} ${f1(y + 12 + a * 24)}h8v12h-8z`; if (q < 4) L[q] += s; return ''; })); x += w + (i % 3 ? 2 : 10); i++; } return [o + p(L[0], '#f7a968') + p(L[1], '#ffd592'), p(L[2], '#f7a968') + p(L[3], '#ffd592')]; };
    const A = line(3, '#7c3a6b', 90, tall ? Math.min(free * .75, 300) : 250, 62, tall ? 60 : 40), B = line(8, '#4f2560', 40, tall ? Math.min(free * .55, 210) : 170, 78, tall ? 40 : 30);
    st(-50, 0, W + 100, H, A[0]); st(-50, 0, W + 100, H, A[1], 'ct-more');
    layer(2); st(-50, 0, W + 100, H, B[0]); st(-50, 0, W + 100, H, B[1], 'ct-more');
    rep(7, i => { mv(((i * 263 + 90) % W), Y(g0 + 60 + (i * 47) % 90), 1, [0, 0, 8, 12], r(0, 0, 8, 12, '#ffd592', 1), 'ct-blink', `animation-delay:${-i * 3.7}s`); return ''; });
    /* the railway on its arches, and the train going home */
    const rail = tall ? Math.min(g0 + 190, H - foot - 60) : g0 + Math.min(150, free - 50);
    if (!tall) { st(-50, Y(rail + 6), Math.min(W, bx + 60) + 60, rail + 6, r(-50, Y(rail), W + 100, 14, '#3a1b4c') + r(-50, Y(rail), W + 100, 3, '#b0607a') + rep(Math.ceil((bx + 120) / 96), i => r(-40 + i * 96, Y(rail - 12), 16, rail, '#3a1b4c') + p(`M${-24 + i * 96} ${Y(rail - 13)}h80v34q0-32-40-32t-40 32z`, '#3a1b4c')));
      mv(0, Y(rail), 1, [0, -42, 472, 44], train(), 'ct-train', `--a:${px(-500)}px;--b:${px(bx + 80)}px;--at:${px(60)}px`); }

    /* the street of lit windows */
    layer(3); let g = '', x; const roofs = [];
    const add = (X, k, o) => { const q = front(X, Y(g0 - 3), k, o); g += q.g; roofs.push({ X, k, ...q, top: Y(g0 - 3) - q.h, o }); return X + q.w; };
    const ROWS = [
      { st: 'wine', up: [['family2'], ['media2'], ['hug'], ['identity']], shop: ['research', '#d8402f'], top: 'party', bal: ['media2'] },
      { st: 'teal', up: [['.education2', 'dance'], ['family', 'religion'], ['o', 'crime'], ['library', '.read'], ['education', 'globe2']], shop: ['theory', '#f2a23c'], top: 'flat', bal: ['family'] },
      { st: 'indigo', up: [['religion2'], ['baby'], ['.exam'], ['media'], ['cat']], shop: ['globe', '#2f9a86'], top: 'mansard', bal: ['media'] },
      { st: 'clay', up: [['cook', '.identity'], ['exam', 'read'], ['family2', '.o'], ['hug', 'research']], shop: ['inequality', '#7a52c7'], top: 'gable' },
    ];
    const fit = (o, k, room) => { const n = Math.max(1, Math.floor((room / k - GF) / FH)); return { ...o, up: o.up.slice(-n) }; };
    if (tall) { const F = [[ROWS[small ? 2 : 0], .62], [ROWS[1], small ? .9 : .86], [ROWS[small ? 0 : 2], .72], [ROWS[3], .6]]; x = small ? -78 : -34; F.forEach(([o, m]) => { if (x < W) x = add(x, k, fit({ ...o, bare: 1 }, k, (free - 40) * (small ? m + .1 : m + .12))) + 5; }); }
    else {
      /* under the words: a low row, a cafe, a house and a corner shop */
      const lk = Math.max(.5, Math.min(.8, (rail - g0 - 2) / (GF + FH))), low = [{ st: 'blue', up: [['cook']], shop: ['inequality', '#f2a23c'], top: 'none' }, { st: 'plum', up: [['read']], shop: ['family', '#2f9a86'], top: 'none' }, { st: 'clay', up: [['o', 'cat']], shop: ['media', '#7a52c7'], top: 'none' }, { st: 'teal', up: [['hug']], shop: ['education', '#d8402f'], top: 'none' }];
      x = -30; let i = 0; while (x < bx - 70) { const o = low[i++ % 4], w = (o.up[0].length * (WW + GAP) + GAP + 12) * lk; if (x + w > bx - 4 && x > bx - w * .6) break; x = add(x, lk, o) + 5; }
      x = bx; ROWS.concat({ ...ROWS[0], st: 'plum' }).forEach((o, i) => { if (x < W - 20) x = add(x, k, fit(o, k, H - g0 - (i ? 66 : 230) * k + (i === 1 ? 26 : 0))) + 6; });
    }
    const topY = Math.min(...roofs.map(q => q.top)) - 130;
    st(-90, topY, W + 180, H - topY, `<defs><linearGradient id="ctWarm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb45c" stop-opacity=".34"/><stop offset=".6" stop-color="#ffb45c" stop-opacity=".08"/><stop offset="1" stop-color="#5a1f4a" stop-opacity=".22"/></linearGradient></defs>` + g);
    /* over each window: the dark that lifts when it is lit, the light round it, and the place to tap. Their own small pieces, so the street is painted once */
    out.push(wins.map((v, i) => `<i class="ct-w${v.dark ? '' : ' was'}" data-i="${i}" style="left:${px(v.x - v.w / 2)}px;top:${px(v.y - v.h / 2)}px;width:${px(v.w)}px;height:${px(v.h)}px">${v.dark ? `<i class="off" style="--bar:${v.bar}"></i>` : ''}<i class="ring"></i></i>`).join(''));
    /* lives that move: a party on the roof, dancers behind a blind, a television */
    const roof = roofs.find(q => q.o.top === 'party');
    if (roof) { const y = roof.top - 14 * roof.k, w = roof.w, X = roof.X, s = .74 * roof.k; [[.24, { k: 3, t: '#f2c14e', b: '#22304c', hs: 'afro', L: 'hip', R: 'up' }], [.42, { k: 1, t: '#2f9a86', b: '#3b2a4a', hs: 'long', h: 'b', L: 'up', R: 'down', f: 1 }], [.62, { k: 4, t: '#e88a55', b: '#2b1a44', hs: 'short', L: 'fold', R: 'hold' }], [.78, { k: 2, t: '#c2475a', b: '#22304c', hs: 'hijab', hc: '#7ec4b4', L: 'down', R: 'up' }]].forEach(([u, o], i) => mv(X + w * u, y, s, [-24, -112, 48, 114], man(0, 0, { s: 100, ...o }), 'ct-bob', `animation-delay:${-i * .7}s`));
      const n = 9, a = X + 8, b = X + w - 8, up = 92 * roof.k; st(a - 6, y - up - 6, w, up + 8, l(`M${f1(a)} ${f1(y)}V${f1(y - up)}Q${f1((a + b) / 2)} ${f1(y - up * .52)} ${f1(b)} ${f1(y - up)}V${f1(y)}`, INK, 2)); rep(n, i => { const t = (i + .5) / n, qx = a + (b - a) * t, qy = y - up + 2 * t * (1 - t) * up * .48 + 4; mv(qx, qy, 1, [-9, -9, 18, 18], c(0, 0, 8, '#ffcf7a', .25) + c(0, 0, 3.8, ['#ffe7a8', '#ffb38a', '#ffe7a8', '#a8e6d6'][i % 4]), 'ct-bulb', `animation-delay:${-i * 1.3}s`); return ''; }); }
    const find = q => { let i = 0; for (const f of roofs) { const all = [...f.o.up.flat(), f.o.shop[0]], j = all.indexOf(q); if (j >= 0) return wins[i + j]; i += all.length; } };
    const clip = (v, body) => { out.push(`<div class="ct-clip" style="left:${px(v.x - v.w / 2)}px;top:${px(v.y - v.h / 2)}px;width:${px(v.w)}px;height:${px(v.h)}px">`); body(v.w / WW); out.push('</div>'); };
    const dv = find('dance'); if (dv) clip(dv, s => [[48, 'tail', 'up', 'hip'], [86, 'short', 'up', 'up'], [122, 'puffs', 'hip', 'up']].forEach(([a, hs, L, R], i) => mv(a * s, 112 * s, s * .9, [-26, -112, 52, 114], shade(man(0, 0, { s: 100, hs, L, R, robe: i === 0 })), 'ct-dance', `animation-delay:${-i * .37}s`)));
    const tv = find('family2'); if (tv) clip(tv, s => out.push(`<div class="ct-tv"></div>`));
    out.push(`<svg class="ct-s ct-web" style="left:0;top:0;width:100%;height:100%" viewBox="0 0 ${f1(W)} ${f1(H)}"></svg>`);

    /* the pavement and the road */
    layer(4); const lamps = tall ? (small ? [150, 520] : [250, 700]) : [bx - 40, 120, bx + 632 * k, bx + 1290 * k].filter(q => q < W - 30);
    st(-60, Y(g0 + 170), W + 120, g0 + 180, `<defs><linearGradient id="ctCone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe0a0" stop-opacity=".42"/><stop offset="1" stop-color="#ffe0a0" stop-opacity="0"/></linearGradient><linearGradient id="ctRoad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b2150"/><stop offset="1" stop-color="#23123a"/></linearGradient></defs>` + r(-60, Y(g0), W + 120, 34, '#c98a86') + r(-60, Y(g0), W + 120, 4, '#f3bf9f') + rep(Math.ceil((W + 120) / 58), i => r(-60 + i * 58, Y(g0 - 5), 2, 24, '#a86c78')) + r(-60, Y(g0 - 30), W + 120, 7, '#8a5068') + r(-60, Y(g0 - 37), W + 120, g0, 'url(#ctRoad)') + rep(Math.ceil((W + 120) / 104), i => r(-40 + i * 104, Y(g0 - 72), 50, 4.5, '#e6b48e', 2))
      + (tall ? [small ? 330 : 470].map(q => tree(q, Y(g0 - 14), .9)).join('') : [bx - 150, bx - 470, 30, bx + 212 * k, bx + 854 * k].filter(q => q > 0 && q < W).map((q, i) => tree(q, Y(g0 - 14), [.86, .72, .9, .94, .84, .9][i], ['#2f6b58', '#3d7a58', '#2f6b58'][i % 3])).join(''))
      + lamps.map(q => p(`M${f1(q + 7)} ${f1(Y(g0 + 112))}h24l42 128h-108z`, 'url(#ctCone)') + e(f1(q + 19), f1(Y(g0 - 16)), 58, 7, '#ffd592', .4) + post(f1(q), Y(g0 - 16))).join(''));
    const folk = [[{ k: 2, hs: 'hijab', hc: '#f2c14e', t: '#d9673f', b: '#3a1743', robe: 1, R: 'hold' }, 1, 84, -30], [{ k: 1, hs: 'short', t: '#5f8fc4', b: '#22304c', L: 'hip', R: 'hold' }, -1, 72, -44], [{ k: 4, hs: 'afro', t: '#f2c14e', b: '#2f6b7a', R: 'up' }, 1, 66, -7], [{ k: 0, h: 'g', hs: 'bald', t: '#2f9a86', b: '#4a3052' }, -1, 98, -12], [{ k: 3, hs: 'tail', t: '#c2475a', b: '#22304c', R: 'hold' }, 1, 76, -58], [{ k: 1, hs: 'turban', hc: '#e88a55', t: '#fff0dd', b: '#3b2a4a', beard: 1 }, -1, 80, -66], [{ k: 2, hs: 'cap', t: '#7a52c7', b: '#22304c', L: 'hip' }, 1, 70, -34]];
    folk.slice(0, tall ? 4 : 7).forEach(([o, dir, t, d], i) => { const a = `--a:${px(dir > 0 ? -60 : W + 60)}px;--b:${px(dir > 0 ? W + 60 : -60)}px;--f:${dir};--at:${px(W * [.31, .56, .9, .15, .72, .42, .8][i])}px;animation-duration:${t * (tall ? .7 : 1)}s;animation-delay:${d}s`; mv(0, Y(g0 - 18 - (i % 3) * 4), .9, [-22, -112, 44, 114], walker(o), 'ct-go', a); });
    mv(0, Y(g0 - 26), .9, [-30, -112, 80, 114], man(0, 0, { s: 100, k: 3, hs: 'bun', t: '#e88a55', b: '#2b3a62', R: 'out' }) + man(30, 0, { s: 58, k: 3, hs: 'puffs', t: '#7ec4b4', b: '#c2475a', skirt: 1, L: 'up' }), 'ct-go ct-hop', `--a:${px(W + 60)}px;--b:${px(-80)}px;--f:1;--at:${px(W * .64)}px;animation-duration:104s;animation-delay:-38s`);
    layer(5);
    [[bus(), 1, small ? 44 : 50, 34, -9, [-10, -94, 258, 104], small ? .8 : .98, .5], [cyclist(), -1, small ? 34 : 38, 44, -26, [-4, -130, 116, 134], .8, .2]].forEach(([b, dir, y, t, d, v, s, u]) => mv(0, Y(g0 - y), s, v, b, 'ct-go', `--a:${px(dir > 0 ? -280 : W + 280)}px;--b:${px(dir > 0 ? W + 280 : -280)}px;--f:${dir};--at:${px(W * u)}px;animation-duration:${t}s;animation-delay:${d}s;transform-origin:50% 50%`));
    out.push('</div>'); host.innerHTML = out.join(''); host.classList.remove('is-all');
    const go = host.parentNode.querySelector('.wow-go'); if (go) go.style.maxWidth = tall ? '' : Math.max(240, (bx - 40) * S + box.left - go.getBoundingClientRect().left) + 'px';
    wins.forEach((v, i) => { v.el = host.querySelector(`[data-i="${i}"]`); v.see = v.x > 24 && v.x < W - 24 && v.y > 30; });
    if (window.WOW) WOW.find(); if (live) wait(2600);
  }

  /* the threads: from one life to its nearest, and on from each of those */
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches, web = () => host.querySelector('.ct-web');
  function stop() { timers.forEach(clearTimeout); timers = []; clearTimeout(auto); }
  function clear() { const w = web(); if (w) w.innerHTML = ''; host.classList.remove('is-all'); wins.forEach(v => v.el && v.el.classList.remove('on', 'is-first')); }
  function join(first, most, step) {
    stop(); clear(); const at = { [first]: 0 }, edges = []; let end = 0;   // each time, the nearest life not yet joined
    while (edges.length < most - 1) { let best = null; for (const a in at) wins.forEach((v, i) => { if (i in at || !v.see) return; const d = Math.hypot(v.x - wins[a].x, v.y - wins[a].y), q = d * (1 + ((i * 7 + a * 3) % 5) * .08); if (!best || q < best[3]) best = [+a, i, d, q]; }); if (!best) break; const [a, i, d] = best, t = at[a] + (edges.some(q => q[0] === a) ? step * .35 : 0), t2 = t + step + d * .8; at[i] = t2; edges.push([a, i, t, t2]); end = Math.max(end, t2); }
    const none = still(), up = v => v.y - v.h / 2 - 2, dot = (v, t) => `<circle class="dot" cx="${f1(v.x)}" cy="${f1(up(v))}" r="5" style="animation-delay:${t}ms"/>`;
    web().innerHTML = edges.map(([a, b, t, t2], i) => { const A = wins[a], B = wins[b], dx = B.x - A.x, ay = up(A), dy = up(B) - ay, n = Math.hypot(dx, dy), v = (i % 2 ? 1 : -1) * Math.min(60, n * .26), d = `M${f1(A.x)} ${f1(ay)}Q${f1((A.x + B.x) / 2 - dy / n * v)} ${f1(ay + dy / 2 + dx / n * v)} ${f1(B.x)} ${f1(ay + dy)}`; return `<path class="halo" pathLength="1" d="${d}" style="animation-delay:${Math.round(t)}ms;animation-duration:${Math.round(t2 - t)}ms"/><path pathLength="1" d="${d}" style="animation-delay:${Math.round(t)}ms;animation-duration:${Math.round(t2 - t)}ms"/>`; }).join('') + dot(wins[first], 0) + edges.map(q => dot(wins[q[1]], Math.round(q[3]))).join('');
    wins[first].el.classList.add('on', 'is-first'); edges.forEach(q => { const f = () => wins[q[1]].el.classList.add('on'); none ? f() : timers.push(setTimeout(f, q[3])); });
    if (most >= wins.length) none ? host.classList.add('is-all') : timers.push(setTimeout(() => host.classList.add('is-all'), end * .8));
    return end;
  }
  function wait(ms) { clearTimeout(auto); if (!live || still()) return; auto = setTimeout(() => { const big = Math.max(...wins.filter(v => v.see).map(v => v.h)) * .85, near = wins.map((v, i) => i).filter(i => wins[i].see && !wins[i].dark && wins[i].h > big); if (!near.length) return; const t = join(near[held++ * 5 % near.length], 7, 900); timers.push(setTimeout(() => web().classList.add('is-gone'), t + 6000)); timers.push(setTimeout(() => { web().classList.remove('is-gone'); clear(); wait(7000); }, t + 7600)); }, ms); }
  let ro = null, t = 0;
  window.City = { mount(el) {
    if (host) return; host = el; build();
    host.addEventListener('click', q => { const g = q.target.closest('.ct-w'); if (!g) return; const w = web(); w.classList.remove('is-gone'); const end = join(+g.dataset.i, wins.length, 420); timers.push(setTimeout(() => web().classList.add('is-gone'), end + 22000)); timers.push(setTimeout(() => { web().classList.remove('is-gone'); clear(); wait(9000); }, end + 23600)); });
    ro = new ResizeObserver(() => { clearTimeout(t); t = setTimeout(build, 120); }); ro.observe(el); if (document.fonts) document.fonts.ready.then(build);
    if (window.WOW) WOW.on(v => { if (v === live) return; live = v; if (v) wait(2600); else { stop(); clear(); } });
  }, build };
})();
