/* Quilio: AS Level live figures, so every AS lecture has one (or two). Same kit as widgets.js. */
(function () {
  'use strict';
  const WG = window.Widgets; if (!WG || !WG.add || !WG.kit) return;
  const { cv, loop, frame, id, seg, ball, rr, TAU, INK, INK2, INK3, BLUE, SUN, LINE } = WG.kit;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const F = (n, w) => `${w || 400} ${n}px Jost, sans-serif`;
  const txt = (g, s, x, y, o = {}) => { g.font = o.f || F(12.5); g.fillStyle = o.c || INK2; g.textAlign = o.a || 'center'; g.textBaseline = o.b || 'alphabetic'; g.fillText(s, x, y); };
  const segHTML = (opts, on, cls) => `<div class="seg${cls ? ' ' + cls : ''}">${opts.map(([v, t]) => `<button type="button" data-v="${v}" class="${v === on ? 'is-on' : ''}">${t}</button>`).join('')}</div>`;
  const RED = '#c0392b', GRN = '#1f8a4c', PUR = '#8e44ad';
  const lerp = (a, b, t) => a + (b - a) * t, ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  const arrowHead = (g, x, y, ang, s, half, col) => { g.fillStyle = col; g.beginPath(); g.moveTo(x, y); g.lineTo(x - s * Math.cos(ang - 0.42), y - s * Math.sin(ang - 0.42)); if (!half) g.lineTo(x - s * Math.cos(ang + 0.42), y - s * Math.sin(ang + 0.42)); else g.lineTo(x - s * 0.7 * Math.cos(ang), y - s * 0.7 * Math.sin(ang)); g.closePath(); g.fill(); };

  /* ================= mechanism stepper (curly arrows) ================= */
  // frame: { a: {id: [label, x, y, colour?]}, b: [[i, j, order, 'dash'?]], lp: [[atom, angle°]], ch: [[atom, text, dx, dy]], ar: [[from, to, bend, half]], t: caption }
  // arrow ends: 'b:i-j' bond middle, 'b2:i-j' second line of a double bond, 'lp:i:angle' lone pair, 'a:i' an atom
  function drawMech(g, w, h, F0, k) {
    const sx = w / 560, sy = h / 230, s = Math.min(sx, sy), P = id => { const a = F0.a[id]; return [a[1] * sx, a[2] * sy]; };
    const off = (a, b, d) => { const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1; return [-dy / L * d, dx / L * d]; };
    g.lineCap = 'round';
    (F0.ring || []).forEach(([x, y, r, kind, gap]) => { const X = x * sx, Y = y * sy, R = r * s; g.strokeStyle = INK; g.lineWidth = 2.2 * s; g.beginPath(); for (let i = 0; i <= 6; i++) { const a = -Math.PI / 2 + i * Math.PI / 3; i ? g.lineTo(X + R * Math.cos(a), Y + R * Math.sin(a)) : g.moveTo(X + R * Math.cos(a), Y + R * Math.sin(a)); } g.stroke();
      g.beginPath(); if (kind === 'broken') { const a0 = (gap || -30) * Math.PI / 180; g.arc(X, Y, R * 0.6, a0 + 0.9, a0 + TAU - 0.9); g.stroke(); txt(g, '+', X, Y + 6 * s, { f: F(16 * s, 700), c: RED }); } else { g.arc(X, Y, R * 0.6, 0, TAU); g.stroke(); } });
    (F0.b || []).forEach(([i, j, o, st]) => { const A = P(i), B = P(j), L = Math.hypot(B[0] - A[0], B[1] - A[1]), ux = (B[0] - A[0]) / L, uy = (B[1] - A[1]) / L, cut = 14 * s;
      const a = [A[0] + ux * cut, A[1] + uy * cut], b = [B[0] - ux * cut, B[1] - uy * cut]; g.strokeStyle = INK; g.lineWidth = 2.2 * s; g.setLineDash(st === 'dash' ? [5 * s, 4 * s] : []);
      const lines = o === 3 ? [-5, 0, 5] : o === 2 ? [-3.5, 3.5] : [0]; lines.forEach(d => { const [ox, oy] = off(A, B, d * s); g.beginPath(); g.moveTo(a[0] + ox, a[1] + oy); g.lineTo(b[0] + ox, b[1] + oy); g.stroke(); }); g.setLineDash([]); });
    Object.entries(F0.a).forEach(([id, [lab, x, y, col]]) => { if (!lab) return; const X = x * sx, Y = y * sy; g.font = F(17 * s, 600); const tw = g.measureText(lab).width; g.fillStyle = '#fff'; g.fillRect(X - tw / 2 - 2, Y - 11 * s, tw + 4, 22 * s); txt(g, lab, X, Y + 6 * s, { f: F(17 * s, 600), c: col || INK }); });
    (F0.lp || []).forEach(([i, ang]) => { const [x, y] = P(i), r = 17 * s, a = ang * Math.PI / 180, px = -Math.sin(a) * 4 * s, py = Math.cos(a) * 4 * s; [1, -1].forEach(sg => ball(g, x + Math.cos(a) * r + px * sg, y + Math.sin(a) * r + py * sg, 2.3 * s, INK)); });
    (F0.ch || []).forEach(([i, t, dx, dy]) => { const [x, y] = P(i); txt(g, t, x + (dx || 13) * s, y + (dy || -12) * s, { f: F(13 * s, 700), c: t.includes('−') || t === '–' ? BLUE : t.includes('•') ? PUR : RED }); });
    const end = e => { const [kind, ref, ang] = e.split(':'); if (kind === 'a') return P(ref); if (kind === 'p') { const [px, py] = ref.split(',').map(Number); return [px * sx, py * sy]; } if (kind === 'lp') { const [x, y] = P(ref), a = (+ang) * Math.PI / 180; return [x + Math.cos(a) * 18 * s, y + Math.sin(a) * 18 * s]; }
      const [i, j] = ref.split('-'), A = P(i), B = P(j), m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]; if (kind === 'b2') { const [ox, oy] = off(A, B, -4 * s); return [m[0] + ox, m[1] + oy]; } return m; };
    (F0.ar || []).slice(0, k).forEach(([fr, to, bend, half]) => { const A = end(fr), B0 = end(to), dx = B0[0] - A[0], dy = B0[1] - A[1], L = Math.hypot(dx, dy) || 1, stop = to.startsWith('a:') ? 15 * s : 3 * s, B = [B0[0] - dx / L * stop, B0[1] - dy / L * stop];
      const cx = (A[0] + B[0]) / 2 - dy / L * (bend || 40) * s, cy = (A[1] + B[1]) / 2 + dx / L * (bend || 40) * s, col = half ? PUR : RED;
      g.strokeStyle = col; g.lineWidth = 2 * s; g.beginPath(); g.moveTo(A[0], A[1]); g.quadraticCurveTo(cx, cy, B[0], B[1]); g.stroke(); arrowHead(g, B[0], B[1], Math.atan2(B[1] - cy, B[0] - cx), 10 * s, half, col); });
  }
  const MECH = {
    radical: ['Free-radical substitution: methane + chlorine', 'UV light breaks Cl–Cl homolytically (each atom keeps one electron). Fish-hook arrows move one electron. Overall: CH₄ + Cl₂ → CH₃Cl + HCl.', [
      { t: 'Initiation: UV light splits Cl₂ into two chlorine radicals (homolytic fission).', a: { 1: ['Cl', 240, 115], 2: ['Cl', 320, 115] }, b: [[1, 2, 1]], ar: [['b:1-2', 'a:1', 40, 1], ['b:1-2', 'a:2', -40, 1]], ch: [] },
      { t: 'Cl₂ → 2Cl•', a: { 1: ['Cl', 200, 115], 2: ['Cl', 360, 115] }, b: [], ch: [[1, '•', 16, -6], [2, '•', 16, -6]] },
      { t: 'Propagation 1: Cl• + CH₄ → HCl + •CH₃', a: { r: ['Cl', 120, 115], h: ['H', 240, 115], c: ['C', 320, 115], h1: ['H', 320, 55], h2: ['H', 320, 175], h3: ['H', 400, 115] }, b: [['h', 'c', 1], ['c', 'h1', 1], ['c', 'h2', 1], ['c', 'h3', 1]], ch: [['r', '•', 16, -6]], ar: [['a:r', 'b:r-h', -40, 1], ['b:h-c', 'b:r-h', 40, 1], ['b:h-c', 'a:c', 30, 1]] },
      { t: 'Propagation 2: •CH₃ + Cl₂ → CH₃Cl + Cl•  (the Cl• goes round again: a chain reaction)', a: { c: ['C', 160, 115], h1: ['H', 160, 55], h2: ['H', 160, 175], h3: ['H', 90, 115], x: ['Cl', 280, 115], y: ['Cl', 360, 115] }, b: [['c', 'h1', 1], ['c', 'h2', 1], ['c', 'h3', 1], ['x', 'y', 1]], ch: [['c', '•', 16, -10]], ar: [['a:c', 'b:c-x', -40, 1], ['b:x-y', 'b:c-x', 40, 1], ['b:x-y', 'a:y', -30, 1]] },
      { t: 'Termination: two radicals join. Cl• + Cl• → Cl₂; •CH₃ + Cl• → CH₃Cl; •CH₃ + •CH₃ → C₂H₆ (traces of ethane prove radicals).', a: { c: ['CH₃', 200, 115], x: ['Cl', 330, 115] }, b: [['c', 'x', 1, 'dash']], ch: [['c', '•', 26, -10], ['x', '•', -16, -10]] }] ],
    elec: ['Electrophilic addition: ethene + bromine', 'The C=C π bond is electron-rich and induces a dipole in Br₂. Full curly arrows move a pair of electrons. Product: 1,2-dibromoethane.', [
      { t: 'The π electrons attack the δ+ Br; the Br–Br bond breaks heterolytically.', a: { c1: ['C', 200, 160], c2: ['C', 280, 160], b1: ['Br', 240, 95], b2: ['Br', 240, 25], h1: ['H', 155, 200], h2: ['H', 155, 120], h3: ['H', 325, 200], h4: ['H', 325, 120] }, b: [['c1', 'c2', 2], ['b1', 'b2', 1], ['c1', 'h1', 1], ['c1', 'h2', 1], ['c2', 'h3', 1], ['c2', 'h4', 1]], ch: [['b1', 'δ+', 22, 4], ['b2', 'δ−', 22, 4]], ar: [['b2:c1-c2', 'a:b1', -30], ['b:b1-b2', 'a:b2', -40]] },
      { t: 'A carbocation forms; the bromide ion uses a lone pair to attack the positive carbon.', a: { c1: ['C', 200, 150], c2: ['C', 280, 150], b1: ['Br', 200, 75], b2: ['Br', 400, 70], h1: ['H', 155, 190], h2: ['H', 150, 120], h3: ['H', 325, 190], h4: ['H', 320, 110] }, b: [['c1', 'c2', 1], ['c1', 'b1', 1], ['c1', 'h1', 1], ['c1', 'h2', 1], ['c2', 'h3', 1], ['c2', 'h4', 1]], ch: [['c2', '+', 16, -14], ['b2', '−', 18, -10]], lp: [['b2', 200]], ar: [['lp:b2:200', 'a:c2', 30]] },
      { t: 'Product: 1,2-dibromoethane, CH₂BrCH₂Br. (With HBr and propene the major product comes from the more stable, secondary, carbocation.)', a: { c1: ['C', 220, 120], c2: ['C', 300, 120], b1: ['Br', 220, 45], b2: ['Br', 300, 195], h1: ['H', 160, 120], h2: ['H', 220, 195], h3: ['H', 360, 120], h4: ['H', 300, 45] }, b: [['c1', 'c2', 1], ['c1', 'b1', 1], ['c2', 'b2', 1], ['c1', 'h1', 1], ['c1', 'h2', 1], ['c2', 'h3', 1], ['c2', 'h4', 1]] }] ],
    sn2: ['SN2: bromoethane + hydroxide', 'One step, for primary halogenoalkanes. The nucleophile attacks the δ+ carbon from the side opposite the halogen while the C–Br bond breaks. Rate = k[RBr][OH⁻].', [
      { t: 'The lone pair on OH⁻ attacks the δ+ carbon; C–Br breaks, the pair going to Br.', a: { o: ['HO', 90, 120], c: ['C', 240, 120], br: ['Br', 340, 120], m: ['CH₃', 240, 45], h1: ['H', 205, 185], h2: ['H', 275, 185] }, b: [['c', 'br', 1], ['c', 'm', 1], ['c', 'h1', 1], ['c', 'h2', 1]], ch: [['o', '−', -18, -12], ['c', 'δ+', 18, 24], ['br', 'δ−', 18, -12]], lp: [['o', 0]], ar: [['lp:o:0', 'a:c', -40], ['b:c-br', 'a:br', -40]] },
      { t: 'Transition state: O–C forming and C–Br breaking at the same time (dashed bonds).', a: { o: ['HO', 120, 120], c: ['C', 240, 120], br: ['Br', 360, 120], m: ['CH₃', 240, 45], h1: ['H', 205, 190], h2: ['H', 275, 190] }, b: [['o', 'c', 1, 'dash'], ['c', 'br', 1, 'dash'], ['c', 'm', 1], ['c', 'h1', 1], ['c', 'h2', 1]], ch: [['c', '[ ]⁻', 70, -60]] },
      { t: 'Products: ethanol and the bromide ion. The groups have flipped over, like an umbrella in the wind.', a: { o: ['HO', 140, 120], c: ['C', 240, 120], br: ['Br', 430, 120], m: ['CH₃', 240, 45], h1: ['H', 280, 180], h2: ['H', 300, 100] }, b: [['o', 'c', 1], ['c', 'm', 1], ['c', 'h1', 1], ['c', 'h2', 1]], ch: [['br', '−', 18, -12]] }] ],
    sn1: ['SN1: 2-bromo-2-methylpropane + hydroxide', 'Two steps, for tertiary halogenoalkanes. The slow first step makes a stable tertiary carbocation, so rate = k[RBr] only.', [
      { t: 'Slow step: the C–Br bond breaks heterolytically on its own.', a: { c: ['C', 240, 120], br: ['Br', 340, 120], m1: ['CH₃', 240, 40], m2: ['CH₃', 175, 180], m3: ['CH₃', 305, 180] }, b: [['c', 'br', 1], ['c', 'm1', 1], ['c', 'm2', 1], ['c', 'm3', 1]], ch: [['c', 'δ+', -22, -6], ['br', 'δ−', 18, -12]], ar: [['b:c-br', 'a:br', -40]] },
      { t: 'Fast step: OH⁻ attacks the flat (trigonal planar) carbocation, from either side.', a: { c: ['C', 240, 120], br: ['Br', 470, 60], o: ['HO', 420, 150], m1: ['CH₃', 240, 40], m2: ['CH₃', 170, 170], m3: ['CH₃', 310, 170] }, b: [['c', 'm1', 1], ['c', 'm2', 1], ['c', 'm3', 1]], ch: [['c', '+', 14, -14], ['br', '−', 18, -12], ['o', '−', -18, -12]], lp: [['o', 180]], ar: [['lp:o:180', 'a:c', 30]] },
      { t: 'Product: 2-methylpropan-2-ol.', a: { c: ['C', 240, 120], o: ['OH', 340, 120], m1: ['CH₃', 240, 40], m2: ['CH₃', 175, 180], m3: ['CH₃', 305, 180] }, b: [['c', 'o', 1], ['c', 'm1', 1], ['c', 'm2', 1], ['c', 'm3', 1]] }] ],
    nucadd: ['Nucleophilic addition: HCN + ethanal', 'The cyanide ion (from HCN with a little KCN) attacks the δ+ carbon of C=O. Product: 2-hydroxypropanenitrile; the chain gains a carbon. Attack from either side of the flat C=O gives a racemic mixture.', [
      { t: 'The lone pair on :CN⁻ attacks the δ+ carbon; the π bond of C=O moves onto the oxygen.', a: { n: ['NC', 90, 120], c: ['C', 240, 120], o: ['O', 340, 120], m: ['CH₃', 240, 45], h: ['H', 240, 195] }, b: [['c', 'o', 2], ['c', 'm', 1], ['c', 'h', 1]], ch: [['n', '−', -20, -12], ['c', 'δ+', 18, 24], ['o', 'δ−', 18, -12]], lp: [['n', 0]], ar: [['lp:n:0', 'a:c', -40], ['b2:c-o', 'a:o', -35]] },
      { t: 'The negative oxygen takes H⁺ from HCN, making CN⁻ again (so CN⁻ is a catalyst).', a: { n: ['NC', 140, 120], c: ['C', 240, 120], o: ['O', 340, 120], m: ['CH₃', 240, 45], h: ['H', 240, 195], hh: ['H', 450, 120], cn: ['CN', 520, 120] }, b: [['n', 'c', 1], ['c', 'o', 1], ['c', 'm', 1], ['c', 'h', 1], ['hh', 'cn', 1]], ch: [['o', '−', 16, -14]], lp: [['o', 0]], ar: [['lp:o:0', 'a:hh', -30], ['b:hh-cn', 'a:cn', -35]] },
      { t: 'Product: 2-hydroxypropanenitrile, CH₃CH(OH)CN. Hydrolysis (dilute acid, reflux) turns –CN into –COOH.', a: { n: ['NC', 140, 120], c: ['C', 240, 120], o: ['OH', 340, 120], m: ['CH₃', 240, 45], h: ['H', 240, 195] }, b: [['n', 'c', 1], ['c', 'o', 1], ['c', 'm', 1], ['c', 'h', 1]] }] ],
    fission: ['Breaking a bond: homolytic or heterolytic?', 'Homolytic fission: each atom takes one electron → two radicals (fish-hook arrows). Heterolytic fission: one atom takes both electrons → a cation and an anion (full curly arrow).', [
      { t: 'Homolytic: Cl–Cl → Cl• + Cl• (in UV light). Radicals have an unpaired electron.', a: { 1: ['Cl', 220, 115], 2: ['Cl', 320, 115] }, b: [[1, 2, 1]], ar: [['b:1-2', 'a:1', 40, 1], ['b:1-2', 'a:2', -40, 1]] },
      { t: 'Two chlorine radicals, Cl•.', a: { 1: ['Cl', 180, 115], 2: ['Cl', 360, 115] }, ch: [[1, '•', 16, -6], [2, '•', 16, -6]] },
      { t: 'Heterolytic: the more electronegative Br takes both electrons of the C–Br bond.', a: { c: ['(CH₃)₃C', 200, 115], b: ['Br', 330, 115] }, b: [['c', 'b', 1]], ch: [['c', 'δ+', 0, -24], ['b', 'δ−', 18, -12]], ar: [['b:c-b', 'a:b', -40]] },
      { t: 'A carbocation (an electrophile) and a bromide ion (a nucleophile).', a: { c: ['(CH₃)₃C', 180, 115], b: ['Br', 370, 115] }, ch: [['c', '+', 40, -12], ['b', '−', 18, -12]], lp: [['b', 0], ['b', 90], ['b', 270], ['b', 180]] }] ] };
  function mechWidget(key) { return function (root) {
    const M = MECH[key], body = frame(root, M[0], M[1]), Fs = M[2];
    body.innerHTML = `<canvas></canvas><div class="mech-bar"><button type="button" class="btn small ghost" data-m="prev">◀ Back</button><span class="mech-step"></span><button type="button" class="btn small" data-m="next">Next ▶</button></div><div class="read mech-cap"></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 240), cap = body.querySelector('.mech-cap'), stepEl = body.querySelector('.mech-step'); let i = 0, T = 0;
    function ui() { cap.innerHTML = `<span>${esc(Fs[i].t)}</span>`; stepEl.textContent = `Step ${i + 1} of ${Fs.length}`; }
    const lp = loop(c, dt => { T = Math.min(1, T + dt / 1.4); g.clearRect(0, 0, w, h); const F0 = Fs[i], n = (F0.ar || []).length; drawMech(g, w, h, F0, n ? Math.ceil(T * n + 0.001) : 0); });
    body.addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (!b) return; i = (i + (b.dataset.m === 'next' ? 1 : Fs.length - 1)) % Fs.length; T = 0; ui(); lp.poke(); }); ui(); }; }
  WG.add('mech-radical', mechWidget('radical'), ['Free-radical substitution', 'Organic mechanisms'], ['ca-14-1']);
  WG.add('mech-elec', mechWidget('elec'), ['Electrophilic addition', 'Organic mechanisms'], ['ca-14-2']);
  WG.add('mech-sn2', mechWidget('sn2'), ['SN2 nucleophilic substitution', 'Organic mechanisms'], ['ca-15-1']);
  WG.add('mech-sn1', mechWidget('sn1'), ['SN1 nucleophilic substitution', 'Organic mechanisms'], ['ca-15-1']);
  WG.add('mech-nucadd', mechWidget('nucadd'), ['Nucleophilic addition', 'Organic mechanisms'], ['ca-19-2']);
  WG.add('mech-fission', mechWidget('fission'), ['Homolytic and heterolytic fission', 'Organic mechanisms'], ['ca-13-2']);

  /* ================= organic reaction map and route finder ================= */
  const G = { alkane: 'Alkane', alkene: 'Alkene', halo: 'Halogenoalkane', dihalo: 'Dihalogenoalkane', alc1: 'Primary alcohol', alc2: 'Secondary alcohol', alc3: 'Tertiary alcohol', diol: 'Diol', ald: 'Aldehyde', ket: 'Ketone', acid: 'Carboxylic acid', salt: 'Carboxylate salt', ester: 'Ester', amine: 'Primary amine', nitrile: 'Nitrile', hnitrile: 'Hydroxynitrile', hacid: '2-Hydroxy acid', alkoxide: 'Alkoxide', chi3: 'Triiodomethane (yellow ppt)' };
  const EX = { alkane: 'ethane, CH₃CH₃', alkene: 'ethene, CH₂=CH₂', halo: 'bromoethane, CH₃CH₂Br', dihalo: '1,2-dibromoethane', alc1: 'ethanol, CH₃CH₂OH', alc2: 'propan-2-ol, CH₃CH(OH)CH₃', alc3: '2-methylpropan-2-ol', diol: 'ethane-1,2-diol', ald: 'ethanal, CH₃CHO', ket: 'propanone, CH₃COCH₃', acid: 'ethanoic acid, CH₃COOH', salt: 'sodium ethanoate', ester: 'ethyl ethanoate', amine: 'ethylamine, CH₃CH₂NH₂', nitrile: 'propanenitrile, CH₃CH₂CN', hnitrile: '2-hydroxypropanenitrile', hacid: '2-hydroxypropanoic acid', alkoxide: 'sodium ethoxide', chi3: 'CHI₃' };
  const E = [
    ['alkane', 'halo', 'Cl₂ or Br₂, UV light', 'free-radical substitution'],
    ['alkene', 'alkane', 'H₂, Ni (or Pt) catalyst, heat', 'addition (hydrogenation)'], ['alkene', 'halo', 'HBr(g), room temperature', 'electrophilic addition'], ['alkene', 'dihalo', 'Br₂ (or Br₂(aq)), room temperature', 'electrophilic addition'],
    ['alkene', 'alc1', 'steam, H₃PO₄ catalyst, 300 °C, 6 MPa', 'addition (hydration)'], ['alkene', 'diol', 'cold, dilute acidified KMnO₄', 'oxidation'], ['alkene', 'ket', 'hot, concentrated acidified KMnO₄ (C=C splits; CO₂ / acids / ketones form depending on the groups)', 'oxidative cleavage'],
    ['halo', 'alc1', 'NaOH(aq), heat under reflux', 'nucleophilic substitution'], ['halo', 'nitrile', 'KCN in ethanol, heat under reflux (adds one carbon)', 'nucleophilic substitution'], ['halo', 'amine', 'excess NH₃ in ethanol, heat in a sealed tube', 'nucleophilic substitution'], ['halo', 'alkene', 'NaOH in ethanol, heat', 'elimination'],
    ['alc1', 'halo', 'HBr (KBr + conc. H₂SO₄), or PCl₃/PCl₅/SOCl₂ for chloro', 'substitution'], ['alc1', 'alkene', 'conc. H₂SO₄ (or Al₂O₃), heat', 'dehydration (elimination)'], ['alc1', 'ald', 'K₂Cr₂O₇ / H₂SO₄, warm, distil off as it forms', 'oxidation'], ['alc1', 'acid', 'K₂Cr₂O₇ / H₂SO₄, heat under reflux', 'oxidation'],
    ['alc1', 'ester', 'a carboxylic acid + conc. H₂SO₄ catalyst, heat', 'esterification (condensation)'], ['alc1', 'alkoxide', 'sodium metal (H₂ fizzes)', 'redox'], ['alc1', 'chi3', 'I₂ + NaOH(aq), warm — only if CH₃CH(OH)– (ethanol is the only primary one)', 'oxidation + substitution (test)'],
    ['alc2', 'ket', 'K₂Cr₂O₇ / H₂SO₄, heat (orange → green)', 'oxidation'], ['alc2', 'alkene', 'conc. H₂SO₄ (or Al₂O₃), heat', 'dehydration'], ['alc2', 'chi3', 'I₂ + NaOH(aq) if it has CH₃CH(OH)–', 'test'], ['alc2', 'halo', 'HBr, or PCl₅/SOCl₂', 'substitution'],
    ['alc3', 'alkene', 'conc. H₂SO₄ (or Al₂O₃), heat', 'dehydration'], ['alc3', 'halo', 'HCl / HBr (fast, SN1)', 'substitution'],
    ['ald', 'acid', 'K₂Cr₂O₇ / H₂SO₄ heat; also Tollens’ (silver mirror) and Fehling’s (red ppt)', 'oxidation'], ['ald', 'alc1', 'NaBH₄ (or LiAlH₄)', 'reduction'], ['ald', 'hnitrile', 'HCN with a little KCN', 'nucleophilic addition'], ['ald', 'chi3', 'I₂ + NaOH(aq) — only ethanal', 'test'],
    ['ket', 'alc2', 'NaBH₄ (or LiAlH₄)', 'reduction'], ['ket', 'hnitrile', 'HCN with a little KCN', 'nucleophilic addition'], ['ket', 'chi3', 'I₂ + NaOH(aq) if it has CH₃CO–', 'test'],
    ['nitrile', 'acid', 'dilute HCl (or H₂SO₄), heat under reflux', 'hydrolysis'], ['hnitrile', 'hacid', 'dilute acid, heat under reflux', 'hydrolysis'],
    ['acid', 'salt', 'NaOH, Na₂CO₃ (CO₂ fizzes) or a reactive metal', 'acid–base / redox'], ['acid', 'ester', 'an alcohol + conc. H₂SO₄ catalyst, heat', 'esterification (condensation)'], ['acid', 'alc1', 'LiAlH₄ in dry ether', 'reduction'],
    ['ester', 'acid', 'dilute acid, heat under reflux (reversible): acid + alcohol', 'hydrolysis'], ['ester', 'salt', 'NaOH(aq), heat under reflux (goes to completion): salt + alcohol', 'hydrolysis']];
  const OM = { 'ca-16-1': ['alc1', 'alc2', 'alc3'], 'ca-17-1': ['ald', 'ket'], 'ca-18-1': ['acid'], 'ca-18-2': ['ester'], 'ca-19-1': ['amine', 'halo'], 'ca-19-2': ['nitrile', 'hnitrile'] };
  function orgmap(focusList, lvl) { return function (root) {
    const body = frame(root, 'Reaction map', 'Pick a compound type. Left: what it is made from; right: what it turns into. Click a reaction for the reagents, conditions and type.');
    body.innerHTML = `${segHTML(focusList.map(k => [k, G[k]]), focusList[0], 'om-pick')}<div class="om"><div class="om-col om-in"></div><div class="om-mid"></div><div class="om-col om-out"></div></div><div class="read om-read"></div>`;
    const inC = body.querySelector('.om-in'), outC = body.querySelector('.om-out'), mid = body.querySelector('.om-mid'), read = body.querySelector('.om-read'); let f = focusList[0];
    const card = (e, dir) => `<button type="button" class="om-card" data-e="${E.indexOf(e)}"><b>${dir === 'in' ? esc(G[e[0]]) + ' →' : '→ ' + esc(G[e[1]])}</b><span>${esc(e[2])}</span></button>`;
    function draw() { const ok = e => lvl === 'A' || e[4] !== 'A', ins = E.filter(e => e[1] === f && ok(e)), outs = E.filter(e => e[0] === f && ok(e));
      inC.innerHTML = `<h4>Made from</h4>${ins.map(e => card(e, 'in')).join('') || '<p class="sub">—</p>'}`; outC.innerHTML = `<h4>Turns into</h4>${outs.map(e => card(e, 'out')).join('') || '<p class="sub">—</p>'}`;
      mid.innerHTML = `<div class="om-focus"><b>${esc(G[f])}</b><span>e.g. ${esc(EX[f])}</span></div>`; read.innerHTML = '<span>Click a reaction.</span>'; }
    body.addEventListener('click', e => { const b = e.target.closest('.om-card'); if (!b) return; const r = E[+b.dataset.e]; $$('.om-card', body).forEach(x => x.classList.toggle('is-on', x === b));
      read.innerHTML = `<span>${esc(G[r[0]])} → <b>${esc(G[r[1]])}</b></span><span class="big" style="font-size:17px">${esc(r[3])}</span><span><b>Reagents and conditions:</b> ${esc(r[2])}</span><span>e.g. ${esc(EX[r[0]])} → ${esc(EX[r[1]])}</span>`; });
    seg(body.querySelector('.om-pick'), v => { f = v; draw(); }); draw(); }; }
  const $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  Object.entries(OM).forEach(([lec, list]) => WG.add('orgmap@' + lec, orgmap(list), null, [lec]));
  const routeW = lvl => function (root) {
    const body = frame(root, 'Plan a synthesis route', 'Choose a starting compound type and a target. The shortest route through the ' + (lvl === 'A' ? 'AS and A Level' : 'AS') + ' reactions is found, with the reagents and conditions for every step. Watch for steps that change the number of carbon atoms (KCN adds one).');
    const opts = Object.keys(G).filter(k => k !== 'chi3' && k !== 'alkoxide' && (lvl === 'A' || !(window.QAS && QAS.Aonly.has(k))));
    body.innerHTML = `<div class="ctl" style="grid-template-columns:1fr 1fr;margin-bottom:10px"><label><span>Start</span><select data-r="a">${opts.map(k => `<option value="${k}" ${k === (lvl === 'A' ? 'arene' : 'alkene') ? 'selected' : ''}>${G[k]}</option>`).join('')}</select></label><label><span>Target</span><select data-r="b">${opts.map(k => `<option value="${k}" ${k === (lvl === 'A' ? 'azo' : 'ester') ? 'selected' : ''}>${G[k]}</option>`).join('')}</select></label></div><div class="route-out"></div>`;
    const [sa, sb] = body.querySelectorAll('select'), out = body.querySelector('.route-out');
    function find(a, b) { const prev = { [a]: null }, Q = [a]; while (Q.length) { const x = Q.shift(); if (x === b) break; E.filter(e => e[0] === x && e[1] !== 'chi3' && (lvl === 'A' || e[4] !== 'A')).forEach(e => { if (!(e[1] in prev)) { prev[e[1]] = e; Q.push(e[1]); } }); }
      if (!(b in prev)) return null; const path = []; let x = b; while (prev[x]) { path.unshift(prev[x]); x = prev[x][0]; } return path; }
    function draw() { const a = sa.value, b = sb.value; if (a === b) { out.innerHTML = '<div class="read"><span>Pick two different compound types.</span></div>'; return; } const p = find(a, b);
      out.innerHTML = !p ? `<div class="read"><span>No route from <b>${G[a]}</b> to <b>${G[b]}</b> with the reactions here.</span></div>` : `<ol class="route">${p.map(e => `<li><div><b>${G[e[0]]}</b> → <b>${G[e[1]]}</b></div><span>${esc(e[2])}</span><em>${esc(e[3])}</em></li>`).join('')}</ol><p class="sub">${p.length} step${p.length > 1 ? 's' : ''}.${p.some(e => e[1] === 'nitrile') ? ' This route adds one carbon atom (the –CN group).' : ''}</p>`; }
    sa.addEventListener('change', draw); sb.addEventListener('change', draw); draw();
  };
  WG.add('route', routeW('AS'), ['Synthesis route finder', 'Organic mechanisms'], ['ca-21-1']);

  window.QAS = { MECH, mechWidget, G, EX, E, orgmap, routeW, Aonly: new Set() };

  /* ================= empirical and molecular formula ================= */
  const AR = { C: 12.0, H: 1.0, O: 16.0, N: 14.0, Cl: 35.5, S: 32.1 };
  WG.add('empirical', function (root) {
    const body = frame(root, 'Empirical and molecular formula', 'Divide each percentage (or mass) by Ar, divide by the smallest, and make whole numbers. Then (Mr ÷ empirical formula mass) tells you how many empirical units are in one molecule.');
    const ex = [['Glucose (C, H, O)', { C: 40.0, H: 6.7, O: 53.3 }, 180], ['Hydrocarbon', { C: 85.7, H: 14.3 }, 56], ['Ethanoic acid', { C: 40.0, H: 6.7, O: 53.3 }, 60], ['Urea', { C: 20.0, H: 6.7, O: 26.7, N: 46.6 }, 60], ['Chloroethane', { C: 37.2, H: 7.8, Cl: 55.0 }, 64.5]];
    body.innerHTML = `<div class="ctl" style="margin-bottom:10px"><label><span>Example</span><select>${ex.map((e, i) => `<option value="${i}">${e[0]}</option>`).join('')}</select></label></div><div class="emp-in"></div><div class="emp-out"></div>`;
    const sel = body.querySelector('select'), inp = body.querySelector('.emp-in'), out = body.querySelector('.emp-out'); let cur = {}, Mr = 0;
    function load(i) { cur = { ...ex[i][1] }; Mr = ex[i][2]; inp.innerHTML = `<div class="emp-row">${Object.keys(cur).map(el => `<label><span>% ${el}</span><input type="number" step="0.1" data-el="${el}" value="${cur[el]}"></label>`).join('')}<label><span>Mr</span><input type="number" step="0.5" data-el="Mr" value="${Mr}"></label></div>`; calc(); }
    function calc() { const els = Object.keys(cur), mol = els.map(e => cur[e] / AR[e]), mn = Math.min(...mol), r = mol.map(m => m / mn); let mult = 1; for (const k of [1, 2, 3, 4]) { if (r.every(x => Math.abs(x * k - Math.round(x * k)) < 0.12)) { mult = k; break; } }
      const n = r.map(x => Math.round(x * mult)), emp = els.map((e, i) => e + (n[i] > 1 ? n[i] : '')).join(''), efm = els.reduce((s, e, i) => s + AR[e] * n[i], 0), k = Mr ? Math.round(Mr / efm) : 1, mol2 = els.map((e, i) => e + (n[i] * k > 1 ? n[i] * k : '')).join('');
      const sub = s => s.replace(/(\d+)/g, m => [...m].map(d => '₀₁₂₃₄₅₆₇₈₉'[d]).join(''));
      out.innerHTML = `<table class="emp-t"><tr><th></th>${els.map(e => `<th>${e}</th>`).join('')}</tr><tr><td>% ÷ Ar</td>${els.map((e, i) => `<td>${cur[e]} ÷ ${AR[e]} = ${mol[i].toFixed(3)}</td>`).join('')}</tr><tr><td>÷ smallest</td>${r.map(x => `<td>${x.toFixed(2)}</td>`).join('')}</tr>${mult > 1 ? `<tr><td>× ${mult}</td>${r.map(x => `<td>${(x * mult).toFixed(2)}</td>`).join('')}</tr>` : ''}<tr><td>ratio</td>${n.map(x => `<td><b>${x}</b></td>`).join('')}</tr></table>
        <div class="read"><span>Empirical formula</span><span class="big">${sub(emp)}</span><span>Empirical formula mass = ${efm.toFixed(1)}${Mr ? ` · Mr ÷ ${efm.toFixed(1)} = ${(Mr / efm).toFixed(2)} → × ${k}` : ''}</span>${Mr ? `<span><b>Molecular formula: ${sub(mol2)}</b></span>` : ''}</div>`; }
    inp.addEventListener('input', e => { const t = e.target; if (!t.dataset.el) return; if (t.dataset.el === 'Mr') Mr = +t.value; else cur[t.dataset.el] = +t.value || 0.0001; calc(); });
    sel.addEventListener('change', () => load(+sel.value)); load(0);
  }, ['Empirical and molecular formulae', 'Quantities and energy'], ['ca-2-3']);

  /* ================= electronegativity ================= */
  const EN = { H: 2.20, Li: 0.98, Be: 1.57, B: 2.04, C: 2.55, N: 3.04, O: 3.44, F: 3.98, Na: 0.93, Mg: 1.31, Al: 1.61, Si: 1.90, P: 2.19, S: 2.58, Cl: 3.16, K: 0.82, Ca: 1.00, Br: 2.96, I: 2.66 };
  WG.add('electroneg', function (root) {
    const body = frame(root, 'Electronegativity and bond type', 'Electronegativity: the power of an atom to attract the bonding electrons in a covalent bond (Pauling scale). It increases across a period and up a group. The bigger the difference between two atoms, the more polar the bond, until it becomes ionic.');
    const opt = s => Object.keys(EN).map(k => `<option ${k === s ? 'selected' : ''}>${k}</option>`).join('');
    body.innerHTML = `<div class="ctl" style="grid-template-columns:1fr 1fr;margin-bottom:10px"><label><span>Atom A</span><select data-k="a">${opt('H')}</select></label><label><span>Atom B</span><select data-k="b">${opt('Cl')}</select></label></div><div class="fig-split"><canvas></canvas><div class="read"></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 230), [sa, sb] = body.querySelectorAll('select'), read = body.querySelector('.read');
    const lp = loop(c, (dt, t) => { const A = sa.value, B = sb.value, ea = EN[A], eb = EN[B], d = Math.abs(ea - eb), shift = Math.max(-1, Math.min(1, (eb - ea) / 2)); g.clearRect(0, 0, w, h);
      const ax = w * 0.3, bx = w * 0.7, y = 90; const cx = lerp(ax, bx, 0.5 + shift * 0.45);
      const grd = g.createRadialGradient(cx, y, 4, cx, y, 90); grd.addColorStop(0, 'rgba(11,95,202,.45)'); grd.addColorStop(1, 'rgba(11,95,202,0)'); g.fillStyle = grd; g.beginPath(); g.ellipse((ax + bx) / 2, y, (bx - ax) / 2 + 40, 50, 0, 0, TAU); g.fill();
      ball(g, ax, y, 24, '#fff', INK2); ball(g, bx, y, 24, '#fff', INK2); txt(g, A, ax, y + 6, { f: F(17, 700), c: INK }); txt(g, B, bx, y + 6, { f: F(17, 700), c: INK });
      if (d >= 0.4) { txt(g, ea < eb ? 'δ+' : 'δ−', ax, y - 32, { f: F(14, 700), c: ea < eb ? RED : BLUE }); txt(g, ea < eb ? 'δ−' : 'δ+', bx, y - 32, { f: F(14, 700), c: ea < eb ? BLUE : RED }); }
      for (let i = 0; i < 2; i++) ball(g, cx + (i ? 5 : -5) + Math.sin(t * 3 + i) * 2, y, 3.5, SUN);
      const bx0 = 30, bw = w - 60, by = 190; const zones = [[0, 0.4, '#dfeee6', 'non-polar covalent'], [0.4, 1.8, '#fff1d6', 'polar covalent'], [1.8, 3.3, '#fde0dc', 'ionic']];
      zones.forEach(([a, b, col, lab]) => { g.fillStyle = col; g.fillRect(bx0 + bw * a / 3.3, by - 12, bw * (b - a) / 3.3, 24); txt(g, lab, bx0 + bw * (a + b) / 6.6, by + 30, { f: F(11), c: INK3 }); });
      const px = bx0 + bw * Math.min(d, 3.3) / 3.3; g.fillStyle = INK; g.beginPath(); g.moveTo(px, by - 16); g.lineTo(px - 6, by - 26); g.lineTo(px + 6, by - 26); g.fill(); txt(g, 'Δ = ' + d.toFixed(2), px, by - 30, { f: F(12, 700), c: INK }); });
    function ui() { const A = sa.value, B = sb.value, d = Math.abs(EN[A] - EN[B]); read.innerHTML = `<span>${A} ${EN[A]} · ${B} ${EN[B]}</span><span class="big">${d < 0.4 ? 'non-polar covalent' : d < 1.8 ? 'polar covalent' : 'ionic'}</span><span>${d < 0.4 ? 'Electrons shared (almost) equally.' : d < 1.8 ? `The bonding pair is pulled towards ${EN[A] > EN[B] ? A : B}, which becomes δ−.` : 'The difference is so large that an electron is transferred: ions form.'}</span><span>These cut-offs are a rough guide: bonding changes gradually from covalent to ionic.</span>`; }
    sa.addEventListener('change', () => { ui(); lp.poke(); }); sb.addEventListener('change', () => { ui(); lp.poke(); }); ui();
  }, ['Electronegativity and bond polarity', 'Atoms and bonding'], ['ca-3-1']);

  /* ================= σ and π bonds, dative bonds ================= */
  WG.add('sigmapi', function (root) {
    const body = frame(root, 'σ bonds, π bonds and dative bonds', 'A σ bond forms by end-on (direct) overlap of orbitals, along the line between the nuclei. A π bond forms by sideways overlap of p orbitals, above and below that line; it is weaker. A double bond is one σ + one π. In a dative (coordinate) bond both electrons come from the same atom.');
    body.innerHTML = `${segHTML([['s', 'σ: s + s'], ['sp', 'σ: p + p end-on'], ['pi', 'π: p + p sideways'], ['dat', 'Dative bonds']], 's', 'sp-pick')}<div class="fig-split" style="margin-top:10px"><canvas></canvas><div class="read"></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 230), read = body.querySelector('.read'); let mode = 's', T = 0;
    const TXT = { s: 'Two s orbitals (as in H₂) overlap end-on: a σ bond.', sp: 'Two p orbitals pointing at each other overlap end-on: a σ bond (as in Cl₂).', pi: 'Two parallel p orbitals overlap sideways above and below the σ bond: a π bond (as in C=C). π electrons are more exposed, so alkenes react with electrophiles.', dat: 'NH₃ + H⁺ → NH₄⁺: the lone pair on N forms the new bond. Also H₃O⁺, CO (O→C) and Al₂Cl₆ (Cl→Al). Once formed, a dative bond is the same as any other covalent bond.' };
    const lobe = (x, y, ang, L, col, a) => { g.save(); g.translate(x, y); g.rotate(ang); g.globalAlpha = a; g.fillStyle = col; g.beginPath(); g.ellipse(L / 2, 0, L / 2, L / 3.2, 0, 0, TAU); g.fill(); g.restore(); };
    const lp = loop(c, dt => { T = Math.min(1, T + dt / 1.6); const t = ease(T); g.clearRect(0, 0, w, h); const cy = h / 2, d = lerp(150, 70, t), ax = w / 2 - d / 2, bx = w / 2 + d / 2;
      if (mode === 's') { [ax, bx].forEach(x => { g.fillStyle = 'rgba(11,95,202,.35)'; g.beginPath(); g.arc(x, cy, 44, 0, TAU); g.fill(); }); }
      else if (mode === 'sp') { lobe(ax, cy, 0, 70, 'rgba(11,95,202,.4)', 1); lobe(ax, cy, Math.PI, 40, 'rgba(11,95,202,.25)', 1); lobe(bx, cy, Math.PI, 70, 'rgba(192,57,43,.35)', 1); lobe(bx, cy, 0, 40, 'rgba(192,57,43,.22)', 1); }
      else if (mode === 'pi') { [[ax, 'rgba(11,95,202,.4)'], [bx, 'rgba(192,57,43,.35)']].forEach(([x, col]) => { lobe(x, cy, -Math.PI / 2, 70, col, 1); lobe(x, cy, Math.PI / 2, 70, col, 1); });
        if (t > 0.6) { g.fillStyle = `rgba(142,68,173,${(t - 0.6) * 0.8})`; g.beginPath(); g.ellipse(w / 2, cy - 48, d / 2 + 20, 18, 0, 0, TAU); g.ellipse(w / 2, cy + 48, d / 2 + 20, 18, 0, 0, TAU); g.fill(); txt(g, 'π', w / 2, cy - 44, { f: F(16, 700), c: PUR }); } g.strokeStyle = INK2; g.lineWidth = 2; g.beginPath(); g.moveTo(ax, cy); g.lineTo(bx, cy); g.stroke(); txt(g, 'σ', w / 2, cy + 16, { f: F(13, 700), c: INK2 }); }
      if (mode !== 'dat') { ball(g, ax, cy, 6, INK); ball(g, bx, cy, 6, INK); if (mode !== 'pi' && t > 0.6) txt(g, 'σ bond: overlap between the nuclei', w / 2, h - 14, { f: F(12, 600), c: BLUE }); return; }
      const nx = w * 0.42, ny = cy; txt(g, 'N', nx, ny + 7, { f: F(22, 700), c: INK }); [[nx - 60, ny], [nx + 20, ny + 55], [nx + 20, ny - 55]].forEach(([x, y]) => { g.strokeStyle = INK; g.lineWidth = 2.5; g.beginPath(); g.moveTo(nx + (x - nx) * 0.25, ny + (y - ny) * 0.25); g.lineTo(nx + (x - nx) * 0.8, ny + (y - ny) * 0.8); g.stroke(); txt(g, 'H', x, y + 6, { f: F(18, 600), c: INK }); });
      const hx = lerp(w * 0.85, nx + 90, t); txt(g, 'H⁺', hx, ny + 7, { f: F(18, 700), c: RED });
      if (t < 1) { ball(g, nx + 18, ny - 4, 3, INK); ball(g, nx + 18, ny + 4, 3, INK); g.strokeStyle = RED; g.lineWidth = 2; g.beginPath(); g.moveTo(nx + 24, ny - 8); g.quadraticCurveTo((nx + hx) / 2, ny - 50, hx - 14, ny - 6); g.stroke(); arrowHead(g, hx - 14, ny - 6, 0.5, 10, false, RED); }
      else { g.strokeStyle = RED; g.lineWidth = 2.5; g.beginPath(); g.moveTo(nx + 18, ny); g.lineTo(nx + 74, ny); g.stroke(); arrowHead(g, nx + 76, ny, 0, 11, false, RED); txt(g, '+', nx + 112, ny - 14, { f: F(16, 700), c: RED }); txt(g, 'NH₄⁺: the arrow shows the dative bond', w / 2, h - 12, { f: F(12, 600), c: RED }); } });
    seg(body.querySelector('.sp-pick'), v => { mode = v; T = 0; read.innerHTML = `<span>${TXT[v]}</span>`; lp.poke(); }); read.innerHTML = `<span>${TXT.s}</span>`;
  }, ['σ, π and dative bonds', 'Atoms and bonding'], ['ca-3-4']);

  /* ================= intermolecular forces ================= */
  const HYD = { 14: [['CH₄', -162], ['SiH₄', -112], ['GeH₄', -88], ['SnH₄', -52]], 15: [['NH₃', -33], ['PH₃', -88], ['AsH₃', -62], ['SbH₃', -17]], 16: [['H₂O', 100], ['H₂S', -60], ['H₂Se', -41], ['H₂Te', -2]], 17: [['HF', 20], ['HCl', -85], ['HBr', -67], ['HI', -35]] };
  const IMF = { 'CH₄': [0, 0, 'id-id only: non-polar, tetrahedral, small'], 'NH₃': [1, 1, 'hydrogen bonds (N–H…:N), plus pd-pd and id-id'], 'H₂O': [1, 1, 'hydrogen bonds (up to two per molecule, with two lone pairs and two H): unusually high b.p.'], 'HF': [1, 1, 'hydrogen bonds (F is the most electronegative element)'],
    'HCl': [1, 0, 'pd-pd and id-id (polar, but Cl is too large for hydrogen bonding)'], 'HBr': [1, 0, 'pd-pd and id-id; id-id grows with more electrons'], 'HI': [1, 0, 'mostly id-id: the most electrons, so the highest b.p. of HCl/HBr/HI'], 'H₂S': [1, 0, 'pd-pd and id-id'], 'PH₃': [1, 0, 'weak pd-pd and id-id'], 'SiH₄': [0, 0, 'id-id only'], 'GeH₄': [0, 0, 'id-id only'], 'SnH₄': [0, 0, 'id-id only'], 'AsH₃': [1, 0, 'pd-pd and id-id'], 'SbH₃': [1, 0, 'id-id dominates (many electrons)'], 'H₂Se': [1, 0, 'pd-pd and id-id'], 'H₂Te': [1, 0, 'id-id dominates (many electrons)'] };
  WG.add('imf', function (root) {
    const body = frame(root, 'Intermolecular forces and boiling points', 'Boiling points of the hydrides of Groups 14–17. Down each group, id-id (London) forces grow with the number of electrons. NH₃, H₂O and HF break the pattern: hydrogen bonding. Click a point.');
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="read"></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 280), read = body.querySelector('.read'); let pick = 'H₂O'; const pts = [];
    const COL = { 14: INK3, 15: BLUE, 16: RED, 17: GRN };
    function draw() { g.clearRect(0, 0, w, h); pts.length = 0; const x0 = 44, y0 = h - 30, gw = w - 96, gh = h - 50, X = p => x0 + (p - 2) / 3 * gw, Y = b => y0 - (b + 180) / 290 * gh;
      g.strokeStyle = LINE; g.lineWidth = 1; for (let b = -150; b <= 100; b += 50) { g.beginPath(); g.moveTo(x0, Y(b)); g.lineTo(x0 + gw, Y(b)); g.stroke(); txt(g, b, x0 - 6, Y(b) + 4, { a: 'right', f: F(10.5), c: INK3 }); }
      [2, 3, 4, 5].forEach(p => txt(g, 'Period ' + p, X(p), y0 + 18, { f: F(10.5), c: INK3 })); txt(g, 'b.p. / °C', x0, 12, { a: 'left', f: F(11), c: INK3 });
      Object.entries(HYD).forEach(([gp, list]) => { g.strokeStyle = COL[gp]; g.lineWidth = 2; g.beginPath(); list.forEach(([n, b], i) => { const x = X(2 + i), y = Y(b); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.stroke();
        list.forEach(([n, b], i) => { const x = X(2 + i), y = Y(b); pts.push([n, x, y]); ball(g, x, y, n === pick ? 7 : 4.5, COL[gp], n === pick ? INK : null); if (i === 0 || n === pick) txt(g, n, x + 8, y - 6, { a: 'left', f: F(11.5, 600), c: COL[gp] }); }); });
      txt(g, 'Group 14 ●  15 ●  16 ●  17 ●', w - 10, 12, { a: 'right', f: F(10.5), c: INK3 });
      const I = IMF[pick], b = Object.values(HYD).flat().find(x => x[0] === pick)[1];
      read.innerHTML = `<span>${pick} · b.p. ${b} °C</span><span class="big" style="font-size:18px">${I[1] ? 'hydrogen bonding' : I[0] ? 'permanent dipoles' : 'id-id forces only'}</span><span>${I[2]}</span><span><b>Strength:</b> hydrogen bond > pd-pd > id-id (for molecules of similar size).</span>`; }
    c.addEventListener('click', e => { const r = c.getBoundingClientRect(), k = c.offsetWidth / r.width, x = (e.clientX - r.left) * k, y = (e.clientY - r.top) * k; let best = null, bd = 30; pts.forEach(p => { const d = Math.hypot(p[1] - x, p[2] - y); if (d < bd) { bd = d; best = p[0]; } }); if (best) { pick = best; draw(); } });
    draw();
  }, ['Intermolecular forces', 'Atoms and bonding'], ['ca-3-6']);

  /* ================= dot-and-cross diagrams ================= */
  // ligands: [symbol, angle°, bond order, lone pairs on ligand, dative?]
  const DC = { 'H₂O': ['O', [['H', 225, 1, 0], ['H', 315, 1, 0]], [45, 135], 0, 'bent (non-linear), 104.5°', 'Two bonding pairs and two lone pairs on O.'],
    'NH₃': ['N', [['H', 150, 1, 0], ['H', 270, 1, 0], ['H', 30, 1, 0]], [90], 0, 'trigonal pyramidal, 107°', 'Three bonding pairs and one lone pair on N.'],
    'CH₄': ['C', [['H', 0, 1, 0], ['H', 90, 1, 0], ['H', 180, 1, 0], ['H', 270, 1, 0]], [], 0, 'tetrahedral, 109.5°', 'Four bonding pairs, no lone pairs.'],
    'CO₂': ['C', [['O', 180, 2, 2], ['O', 0, 2, 2]], [], 0, 'linear, 180°', 'Two double bonds (two shared pairs each).'],
    'N₂': ['N', [['N', 0, 3, 1]], [180], 0, 'linear', 'A triple bond: three shared pairs. Very strong, so N₂ is unreactive.'],
    'HCl': ['Cl', [['H', 180, 1, 0]], [0, 90, 270], 0, 'linear', 'One bonding pair; three lone pairs on Cl.'],
    'NH₄⁺': ['N', [['H', 45, 1, 0], ['H', 135, 1, 0], ['H', 225, 1, 0], ['H', 315, 1, 0, 1]], [], '+', 'tetrahedral, 109.5°', 'One N–H bond is dative: both electrons came from N (the lone pair of NH₃).'],
    'H₃O⁺': ['O', [['H', 210, 1, 0], ['H', 330, 1, 0], ['H', 90, 1, 0, 1]], [270], '+', 'trigonal pyramidal, 107°', 'One O–H bond is dative (from H₂O’s lone pair to H⁺).'],
    'BF₃': ['B', [['F', 90, 1, 3], ['F', 210, 1, 3], ['F', 330, 1, 3]], [], 0, 'trigonal planar, 120°', 'Only 6 electrons round B: an incomplete octet (it can accept a lone pair).'],
    'SF₆': ['S', [['F', 0, 1, 3], ['F', 60, 1, 3], ['F', 120, 1, 3], ['F', 180, 1, 3], ['F', 240, 1, 3], ['F', 300, 1, 3]], [], 0, 'octahedral, 90°', '12 electrons round S: an expanded octet (Period 3 elements can do this).'],
    'PCl₅': ['P', [['Cl', 90, 1, 3], ['Cl', 270, 1, 3], ['Cl', 0, 1, 3], ['Cl', 135, 1, 3], ['Cl', 225, 1, 3]], [], 0, 'trigonal bipyramidal, 90° and 120°', '10 electrons round P: an expanded octet.'],
    'CO': ['C', [['O', 0, 3, 1, 2]], [180], 0, 'linear', 'A triple bond, one of the pairs is dative from O to C.'] };
  WG.add('dotcross', function (root) {
    const body = frame(root, 'Dot-and-cross diagrams', 'Only outer-shell electrons are drawn. Crosses (×) belong to the central atom, dots (•) to the other atoms. Bonding pairs sit between the atoms; lone pairs sit on one atom.');
    body.innerHTML = `${segHTML(Object.keys(DC).map(k => [k, k]), 'H₂O', 'dc-pick')}<div class="fig-split" style="margin-top:10px"><canvas></canvas><div class="read"></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 280), read = body.querySelector('.read'); let k = 'H₂O';
    const mark = (x, y, cross, col) => { if (cross) { g.strokeStyle = col; g.lineWidth = 2; g.beginPath(); g.moveTo(x - 4, y - 4); g.lineTo(x + 4, y + 4); g.moveTo(x + 4, y - 4); g.lineTo(x - 4, y + 4); g.stroke(); } else ball(g, x, y, 3.4, col); };
    function draw() { const [cen, L, lps, chg, shape, note] = DC[k]; g.clearRect(0, 0, w, h); const cx = w / 2, cy = h / 2, R = 66;
      const cCol = BLUE, lCol = RED;
      L.forEach(([s, ang, o, lp, dat]) => { const a = ang * Math.PI / 180, ux = Math.cos(a), uy = -Math.sin(a), px = -uy, py = ux, lx = cx + ux * R, ly = cy + uy * R;
        g.strokeStyle = 'rgba(10,36,64,.18)'; g.lineWidth = 1.2; g.beginPath(); g.arc(lx, ly, 34, 0, TAU); g.stroke(); txt(g, s, lx, ly + 6, { f: F(18, 700), c: INK });
        for (let p = 0; p < o; p++) { const off = (p - (o - 1) / 2) * 14, mx = cx + ux * R * 0.5 + px * off, my = cy + uy * R * 0.5 + py * off, fromC = dat === 1, fromL = dat === 2 && p === o - 1;
          mark(mx - ux * 5, my - uy * 5, !fromL, fromL ? lCol : cCol); mark(mx + ux * 5, my + uy * 5, fromC, fromC ? cCol : lCol); }
        for (let q = 0; q < lp; q++) { const aa = a + ((q - (lp - 1) / 2) * 1.1), rx = lx + Math.cos(aa) * 22, ry = ly - Math.sin(aa) * 22, qx = -Math.sin(aa), qy = -Math.cos(aa); mark(rx + qx * 4, ry + qy * 4, false, lCol); mark(rx - qx * 4, ry - qy * 4, false, lCol); } });
      g.strokeStyle = 'rgba(10,36,64,.18)'; g.beginPath(); g.arc(cx, cy, 40, 0, TAU); g.stroke(); txt(g, cen, cx, cy + 7, { f: F(20, 700), c: INK });
      lps.forEach(ang => { const a = ang * Math.PI / 180, rx = cx + Math.cos(a) * 26, ry = cy - Math.sin(a) * 26, qx = Math.sin(a), qy = Math.cos(a); mark(rx + qx * 5, ry + qy * 5, true, cCol); mark(rx - qx * 5, ry - qy * 5, true, cCol); });
      if (chg) { g.strokeStyle = INK2; g.lineWidth = 2; g.beginPath(); g.moveTo(cx - R - 50, 20); g.lineTo(cx - R - 58, 20); g.lineTo(cx - R - 58, h - 20); g.lineTo(cx - R - 50, h - 20); g.moveTo(cx + R + 50, 20); g.lineTo(cx + R + 58, 20); g.lineTo(cx + R + 58, h - 20); g.lineTo(cx + R + 50, h - 20); g.stroke(); txt(g, chg, cx + R + 68, 30, { f: F(18, 700), c: INK }); }
      const bp = L.reduce((s, l) => s + l[2], 0); read.innerHTML = `<span>${k}</span><span class="big" style="font-size:19px">${shape}</span><span>${note}</span><span>Bonding pairs: <b>${bp}</b> · lone pairs on ${cen}: <b>${lps.length}</b></span><span><span style="color:${BLUE}">× ${cen} electrons</span> · <span style="color:${RED}">• other atoms</span></span>`; }
    seg(body.querySelector('.dc-pick'), v => { k = v; draw(); }); draw();
  }, ['Dot-and-cross diagrams', 'Atoms and bonding'], ['ca-3-7']);

  /* ================= Period 3: oxides and chlorides ================= */
  const P3 = [['Na', 'Na₂O', 'ionic lattice', 13, 'Na₂O + H₂O → 2NaOH', 'basic', 'NaCl', 'ionic lattice', 7, 'dissolves: NaCl(s) → Na⁺(aq) + Cl⁻(aq)', '2Na + ½O₂ → Na₂O (bright orange flame)'],
    ['Mg', 'MgO', 'ionic lattice', 9, 'MgO + H₂O → Mg(OH)₂ (slightly soluble)', 'basic', 'MgCl₂', 'ionic lattice', 6.5, 'dissolves; slight hydrolysis', '2Mg + O₂ → 2MgO (bright white flame)'],
    ['Al', 'Al₂O₃', 'ionic lattice (some covalent character)', 7, 'insoluble in water', 'amphoteric', 'AlCl₃ (Al₂Cl₆)', 'simple molecular (covalent)', 3, 'hydrolyses: [Al(H₂O)₆]³⁺ is acidic', '4Al + 3O₂ → 2Al₂O₃ (protective oxide layer)'],
    ['Si', 'SiO₂', 'giant covalent', 7, 'insoluble in water', 'acidic (reacts with hot conc. NaOH)', 'SiCl₄', 'simple molecular (covalent)', 2, 'SiCl₄ + 2H₂O → SiO₂ + 4HCl (white solid, misty fumes)', 'Si + O₂ → SiO₂'],
    ['P', 'P₄O₁₀', 'simple molecular (covalent)', 2, 'P₄O₁₀ + 6H₂O → 4H₃PO₄', 'acidic', 'PCl₅', 'simple molecular (covalent)', 2, 'PCl₅ + 4H₂O → H₃PO₄ + 5HCl', 'P₄ + 5O₂ → P₄O₁₀ (white smoke)'],
    ['S', 'SO₂ / SO₃', 'simple molecular (covalent)', 1, 'SO₂ + H₂O → H₂SO₃; SO₃ + H₂O → H₂SO₄', 'acidic', '—', '', null, 'not required', 'S + O₂ → SO₂ (blue flame)']];
  WG.add('period3', function (root) {
    const body = frame(root, 'Period 3 oxides and chlorides', 'Across Period 3 the bonding changes from ionic to covalent, so the oxides go from basic to amphoteric to acidic and the chlorides from simply dissolving to hydrolysing into acidic solutions.');
    body.innerHTML = `${segHTML(P3.map((p, i) => [String(i), p[0]]), '0', 'p3-pick')}<div class="fig-split" style="margin-top:10px"><canvas></canvas><div class="read"></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 240), read = body.querySelector('.read'); let k = 0;
    const phCol = p => p == null ? '#ddd' : `hsl(${Math.max(0, Math.min(270, (p - 1) * 21))},70%,55%)`;
    function draw() { const p = P3[k]; g.clearRect(0, 0, w, h);
      [[p[1], p[3], 'oxide + water', 0], [p[6], p[8], 'chloride + water', 1]].forEach(([f, ph, lab, j]) => { const x = w * (0.27 + j * 0.46), top = 40, bw = 110, bh = 120;
        g.fillStyle = ph == null ? 'rgba(200,200,200,.3)' : phCol(ph); g.globalAlpha = 0.75; g.fillRect(x - bw / 2, top + 30, bw, bh - 30); g.globalAlpha = 1; g.strokeStyle = INK2; g.lineWidth = 2; g.beginPath(); g.moveTo(x - bw / 2, top); g.lineTo(x - bw / 2, top + bh); g.lineTo(x + bw / 2, top + bh); g.lineTo(x + bw / 2, top); g.stroke();
        txt(g, f, x, top - 10, { f: F(15, 700), c: INK }); txt(g, lab, x, top + bh + 18, { f: F(11.5), c: INK3 }); txt(g, ph == null ? '' : 'pH ≈ ' + ph, x, top + bh / 2 + 24, { f: F(15, 700), c: '#fff' }); });
      for (let i = 0; i <= 14; i++) { g.fillStyle = phCol(i); g.fillRect(20 + i * (w - 40) / 15, h - 22, (w - 40) / 15, 10); } txt(g, 'pH 0', 20, h - 4, { a: 'left', f: F(10), c: INK3 }); txt(g, '14', w - 20, h - 4, { a: 'right', f: F(10), c: INK3 });
      read.innerHTML = `<span><b>${p[0]}</b> burns: ${p[10]}</span><span><b>Oxide ${p[1]}</b>: ${p[2]} · <b>${p[5]}</b><br>${p[4]}</span>${p[7] ? `<span><b>Chloride ${p[6]}</b>: ${p[7]}<br>${p[9]}</span>` : ''}<span><b>Hydroxides:</b> NaOH strong base, Mg(OH)₂ weak base, Al(OH)₃ amphoteric.</span>`; }
    seg(body.querySelector('.p3-pick'), v => { k = +v; draw(); }); draw();
  }, ['Period 3 oxides and chlorides', 'The Periodic Table'], ['ca-9-2']);

  /* ================= Group 2 trends ================= */
  const G2 = { names: ['Mg', 'Ca', 'Sr', 'Ba'], props: { radius: ['Atomic radius / pm', [160, 197, 215, 217], 'More shells, so bigger atoms.'], ie: ['First ionisation energy / kJ mol⁻¹', [738, 590, 550, 503], 'The outer electron is further away and more shielded, so it is easier to remove: reactivity increases.'],
    oh: ['Solubility of hydroxide / mol dm⁻³ (log)', [1.7e-4, 0.021, 0.07, 0.23], 'Hydroxides become MORE soluble down the group (Mg(OH)₂ milk of magnesia; Ca(OH)₂ limewater).', 1], so4: ['Solubility of sulfate / mol dm⁻³ (log)', [2.9, 0.015, 7e-4, 1e-5], 'Sulfates become LESS soluble down the group: BaSO₄ is insoluble (test for sulfate; barium meal).', 1],
    co3: ['Decomposition temperature of carbonate / °C', [350, 840, 1340, 1450], 'Carbonates become more thermally stable: the bigger cation polarises the carbonate ion less. Nitrates show the same trend.'] } };
  WG.add('group2', function (root) {
    const body = frame(root, 'Group 2 trends: Mg to Ba', 'Pick a property to see the trend down Group 2. The metals react with water (Mg only slowly; with steam it forms MgO), with oxygen, and with dilute acids; reactivity increases down the group.');
    body.innerHTML = `${segHTML(Object.entries(G2.props).map(([k, v]) => [k, { radius: 'Radius', ie: '1st IE', oh: 'OH⁻ solubility', so4: 'SO₄²⁻ solubility', co3: 'CO₃²⁻ stability' }[k]]), 'oh', 'g2-pick')}<div class="fig-split" style="margin-top:10px"><canvas></canvas><div class="read"></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 230), read = body.querySelector('.read'); let k = 'oh';
    function draw() { const [lab, v, note, log] = G2.props[k], f = x => log ? Math.log10(x) : x, lo = Math.min(...v.map(f)), hi = Math.max(...v.map(f)), base = log ? lo - 0.5 : 0; g.clearRect(0, 0, w, h); txt(g, lab, 10, 16, { a: 'left', f: F(12, 600), c: INK });
      const bw = (w - 40) / 4; v.forEach((x, i) => { const bh = (h - 70) * (f(x) - base) / (hi - base), X = 20 + i * bw + 12; g.fillStyle = [BLUE, GRN, SUN, PUR][i]; rr(g, X, h - 30 - bh, bw - 24, Math.max(3, bh), 6); g.fill();
        txt(g, G2.names[i], X + (bw - 24) / 2, h - 12, { f: F(13, 700), c: INK }); txt(g, x < 0.01 ? x.toExponential(1) : x, X + (bw - 24) / 2, h - 36 - bh, { f: F(11.5), c: INK2 }); });
      read.innerHTML = `<span>${lab}</span><span>${note}</span>`; }
    seg(body.querySelector('.g2-pick'), v => { k = v; draw(); }); draw();
  }, ['Group 2 trends', 'The Periodic Table'], ['ca-10-1']);

  /* ================= Group 17: physical properties ================= */
  const HAL = [['F₂', 'pale yellow gas', '#f2ef9a', -188, 'gas', '', ''], ['Cl₂', 'pale green-yellow gas', '#cfe46a', -34, 'gas', 'pale yellow-green', 'pale yellow-green'], ['Br₂', 'red-brown liquid (orange vapour)', '#a5342a', 59, 'liquid', 'yellow-orange', 'orange-red'], ['I₂', 'grey-black solid (purple vapour)', '#2b2235', 184, 'solid', 'brown', 'purple']];
  WG.add('halogens', function (root) {
    const body = frame(root, 'The halogens: colour and volatility', 'Down Group 17 the colour gets darker and the boiling point rises (volatility falls): molecules have more electrons, so the instantaneous dipole–induced dipole forces between them are stronger.');
    body.innerHTML = `<canvas></canvas><div class="read" style="margin-top:10px"><span>Colours in solution: Cl₂ pale yellow-green in water and in cyclohexane; Br₂ yellow-orange in water, orange-red in cyclohexane; I₂ brown in water, purple in cyclohexane.</span></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 240);
    const lp = loop(c, (dt, t) => { g.clearRect(0, 0, w, h); const cw = (w - 20) / 4;
      HAL.forEach(([f, d, col, bp, st], i) => { const x = 10 + i * cw + cw / 2, top = 30, bh = 120, bw = Math.min(70, cw - 20);
        g.strokeStyle = INK2; g.lineWidth = 2; rr(g, x - bw / 2, top, bw, bh, 8); g.stroke();
        if (st === 'gas') { g.fillStyle = col; g.globalAlpha = 0.55; rr(g, x - bw / 2 + 2, top + 2, bw - 4, bh - 4, 7); g.fill(); g.globalAlpha = 1; }
        else if (st === 'liquid') { g.fillStyle = col; g.fillRect(x - bw / 2 + 2, top + bh - 40, bw - 4, 38); g.fillStyle = 'rgba(214,110,40,.35)'; g.fillRect(x - bw / 2 + 2, top + 2, bw - 4, bh - 44); }
        else { g.fillStyle = 'rgba(140,60,180,.18)'; g.fillRect(x - bw / 2 + 2, top + 2, bw - 4, bh - 30); for (let j = 0; j < 6; j++) { g.fillStyle = col; g.fillRect(x - 24 + j * 8, top + bh - 16 - (j % 2) * 4, 7, 12); } }
        txt(g, f, x, top - 8, { f: F(15, 700), c: INK }); txt(g, 'b.p. ' + bp + ' °C', x, top + bh + 20, { f: F(11.5, 600), c: INK2 }); txt(g, d.split(' (')[0], x, top + bh + 38, { f: F(10.5), c: INK3 }); }); });
  }, ['The halogens', 'The Periodic Table'], ['ca-11-1']);
  WG.add('hx', function (root) {
    const body = frame(root, 'Hydrogen halides: thermal stability', 'Push a red-hot glass rod into each gas. H–X bonds get longer and weaker down the group, so the hydrogen halides become less stable: HI decomposes into purple iodine vapour. The halogens get weaker as oxidising agents down the group (Cl₂ displaces Br⁻ and I⁻; Br₂ displaces I⁻).');
    const D = [['HF', 562, 'no change'], ['HCl', 431, 'no change'], ['HBr', 366, 'slight orange-brown (some Br₂)'], ['HI', 299, 'purple fumes of I₂: 2HI → H₂ + I₂']];
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl"><button type="button" class="btn small" data-go>Insert a hot glass rod</button><div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 240), read = body.querySelector('.read'); let T = 0, run = false;
    const lp = loop(c, dt => { if (run) T = Math.min(1, T + dt / 2); g.clearRect(0, 0, w, h); const cw = w / 4;
      D.forEach(([f, be, res], i) => { const x = i * cw + cw / 2, bw = Math.min(56, cw - 16), top = 40, bh = 110; const k = i === 3 ? T : i === 2 ? T * 0.25 : 0;
        g.fillStyle = `rgba(${i === 3 ? '120,40,160' : '170,90,40'},${k * 0.6})`; g.fillRect(x - bw / 2, top, bw, bh); g.strokeStyle = INK2; g.lineWidth = 2; g.strokeRect(x - bw / 2, top, bw, bh);
        if (run || T > 0) { g.strokeStyle = '#ff5a2a'; g.lineWidth = 4; g.beginPath(); g.moveTo(x, top - 30); g.lineTo(x, top + 50 * Math.min(1, T * 3)); g.stroke(); }
        txt(g, f, x, top - 8 - (run ? 26 : 0), { f: F(14, 700), c: INK }); const bb = (be / 562) * (h - top - bh - 40); g.fillStyle = BLUE; g.fillRect(x - 10, h - 14 - bb, 20, bb); txt(g, be, x, h - 18 - bb, { f: F(10.5), c: INK2 }); });
      txt(g, 'H–X bond energy / kJ mol⁻¹', 8, h - 2, { a: 'left', f: F(10), c: INK3 }); });
    body.querySelector('[data-go]').addEventListener('click', () => { T = 0; run = true; read.innerHTML = D.map(d => `<span><b>${d[0]}</b>: ${d[2]}</span>`).join(''); lp.poke(); });
    read.innerHTML = '<span>The weaker the H–X bond, the more easily the hydrogen halide breaks up on heating.</span>';
  }, ['Thermal stability of hydrogen halides', 'The Periodic Table'], ['ca-11-2']);

  /* ================= disproportionation of chlorine ================= */
  const DIS = { cold: ['Cold dilute NaOH (about 15 °C)', 'Cl₂ + 2NaOH → NaCl + NaClO + H₂O', [[-1, 'Cl⁻'], [1, 'ClO⁻ (chlorate(I))']], 'Used to make bleach.'], hot: ['Hot concentrated NaOH (about 70 °C)', '3Cl₂ + 6NaOH → 5NaCl + NaClO₃ + 3H₂O', [[-1, 'Cl⁻'], [5, 'ClO₃⁻ (chlorate(V))']], ''], water: ['Water (water treatment)', 'Cl₂ + H₂O ⇌ HCl + HClO', [[-1, 'HCl'], [1, 'HClO (chloric(I) acid)']], 'HClO (and ClO⁻) kill bacteria, so chlorine is used to treat water.'] };
  WG.add('disprop', function (root) {
    const body = frame(root, 'Chlorine disproportionates', 'Disproportionation: the same element is oxidised and reduced in one reaction. Chlorine starts at oxidation number 0; some goes down to −1 and some goes up.');
    body.innerHTML = `${segHTML([['cold', 'Cold NaOH'], ['hot', 'Hot NaOH'], ['water', 'Water']], 'cold', 'ds-pick')}<div class="fig-split" style="margin-top:10px"><canvas></canvas><div class="read"></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 250), read = body.querySelector('.read'); let k = 'cold', T = 0;
    const lp = loop(c, dt => { T = Math.min(1, T + dt / 1.6); const D = DIS[k], x = 70, top = 20, bot = h - 20, Y = n => lerp(bot, top, (n + 1) / 8); g.clearRect(0, 0, w, h);
      g.strokeStyle = INK2; g.lineWidth = 2; g.beginPath(); g.moveTo(x, top); g.lineTo(x, bot); g.stroke(); for (let n = -1; n <= 7; n++) { g.beginPath(); g.moveTo(x - 6, Y(n)); g.lineTo(x + 6, Y(n)); g.stroke(); txt(g, (n > 0 ? '+' : '') + n, x - 12, Y(n) + 4, { a: 'right', f: F(11.5, 600), c: INK3 }); }
      txt(g, 'oxidation number of Cl', x - 40, top - 6, { a: 'left', f: F(10.5), c: INK3 });
      const sx = x + 40; ball(g, sx, Y(0), 9, '#cfe46a', INK2); txt(g, 'Cl₂', sx + 16, Y(0) + 5, { a: 'left', f: F(14, 700), c: INK });
      D[2].forEach(([n, lab], i) => { const ex = sx + Math.max(100, Math.min(150, w - sx - 110)), ey = lerp(Y(0), Y(n), ease(T)); g.strokeStyle = n < 0 ? BLUE : RED; g.lineWidth = 2.5; g.beginPath(); g.moveTo(sx + 50, Y(0)); g.quadraticCurveTo(sx + 110, Y(0), ex - 14, ey); g.stroke(); arrowHead(g, ex - 14, ey, Math.atan2(ey - Y(0), 60), 10, false, n < 0 ? BLUE : RED);
        ball(g, ex, ey, 8, n < 0 ? BLUE : RED); txt(g, lab.split(' (')[0], ex + 14, ey + 5, { a: 'left', f: F(13, 600), c: INK }); txt(g, (n < 0 ? 'reduced' : 'oxidised') + (lab.includes('(') ? ' · ' + lab.split('(')[1].replace(')', '') : ''), ex + 14, ey + 21, { a: 'left', f: F(11), c: n < 0 ? BLUE : RED }); }); });
    function ui() { const D = DIS[k]; read.innerHTML = `<span>${D[0]}</span><span class="big" style="font-size:17px">${D[1]}</span><span>Cl: 0 → ${D[2].map(x => (x[0] > 0 ? '+' : '') + x[0]).join(' and ')}</span>${D[3] ? `<span>${D[3]}</span>` : ''}`; }
    seg(body.querySelector('.ds-pick'), v => { k = v; T = 0; ui(); lp.poke(); }); ui();
  }, ['Disproportionation of chlorine', 'Acids and electrochemistry'], ['ca-11-4']);

  /* ================= nitrogen and sulfur ================= */
  WG.add('nitrogen', function (root) {
    const body = frame(root, 'Nitrogen, its oxides and acid rain', 'N₂ is unreactive: the N≡N triple bond is very strong (944 kJ mol⁻¹) and the molecule is non-polar. In hot car engines N₂ and O₂ do react, making NO, which is oxidised to NO₂. NO₂ then catalyses the oxidation of SO₂ in the air.');
    body.innerHTML = `${segHTML([['bond', 'Why N₂ is unreactive'], ['nh3', 'Ammonia and NH₄⁺'], ['cycle', 'NO₂ and acid rain']], 'bond', 'n-pick')}<div class="fig-split" style="margin-top:10px"><canvas></canvas><div class="read"></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 240), read = body.querySelector('.read'); let k = 'bond';
    const R = { bond: '<span>Bond energies: N≡N 944, O=O 498, C=O 805, Cl–Cl 242 kJ mol⁻¹. A huge activation energy is needed to break N≡N.</span><span>N₂ + O₂ → 2NO happens only at very high temperature (engines, lightning).</span>',
      nh3: '<span><b>NH₃</b> is a Brønsted–Lowry base: its lone pair accepts H⁺. NH₃ + H⁺ → NH₄⁺ (tetrahedral, dative bond).</span><span>NH₄⁺ + OH⁻ → NH₃ + H₂O on warming: the test for ammonium ions, and why fertilisers + lime lose NH₃.</span>',
      cycle: '<span>SO₂ + NO₂ → SO₃ + NO</span><span>NO + ½O₂ → NO₂ (regenerated: NO₂ acts as a catalyst)</span><span>SO₃ + H₂O → H₂SO₄: acid rain. NO₂ itself gives HNO₃. NOx also form photochemical smog with hydrocarbons (peroxyacetyl nitrate, PAN).</span><span>Catalytic converters: 2CO + 2NO → 2CO₂ + N₂.</span>' };
    const lp = loop(c, (dt, t) => { g.clearRect(0, 0, w, h);
      if (k === 'bond') { const B = [['N≡N', 944, BLUE], ['C=O', 805, INK3], ['O=O', 498, RED], ['Cl–Cl', 242, GRN]]; B.forEach(([n, v, col], i) => { const y = 30 + i * 48, bw = (w - 120) * v / 944; g.fillStyle = col; rr(g, 80, y, bw, 26, 6); g.fill(); txt(g, n, 70, y + 18, { a: 'right', f: F(14, 700), c: INK }); txt(g, v, 86 + bw, y + 18, { a: 'left', f: F(12), c: INK2 }); }); }
      else if (k === 'nh3') { const x = w * 0.4, y = h / 2; txt(g, 'N', x, y + 8, { f: F(24, 700), c: INK }); [[-60, 30], [10, 70], [55, 30], [0, -70]].forEach(([dx, dy], i) => { const on = i < 3 || (t % 4) > 2; if (!on) return; g.strokeStyle = i === 3 ? RED : INK; g.lineWidth = 2.5; g.beginPath(); g.moveTo(x + dx * 0.25, y + dy * 0.25); g.lineTo(x + dx * 0.75, y + dy * 0.75); g.stroke(); txt(g, 'H', x + dx, y + dy + 7, { f: F(18, 600), c: i === 3 ? RED : INK }); });
        if ((t % 4) <= 2) { ball(g, x - 4, y - 24, 3, INK); ball(g, x + 4, y - 24, 3, INK); txt(g, 'H⁺', x + 90, y - 60, { f: F(18, 700), c: RED }); txt(g, 'NH₃ (lone pair)', x, h - 10, { f: F(12, 600), c: INK3 }); } else { txt(g, '+', x + 40, y - 40, { f: F(18, 700), c: RED }); txt(g, 'NH₄⁺ (dative bond in red)', x, h - 10, { f: F(12, 600), c: RED }); } }
      else { const cx = w / 2, cy = h / 2, r = Math.min(80, h / 2 - 30); g.strokeStyle = INK3; g.lineWidth = 2; g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.stroke(); const a = t * 1.2; ball(g, cx + Math.cos(a) * r, cy + Math.sin(a) * r, 7, SUN);
        txt(g, 'NO₂', cx, cy - r - 10, { f: F(15, 700), c: '#a5501f' }); txt(g, 'NO', cx, cy + r + 22, { f: F(15, 700), c: INK2 }); txt(g, 'SO₂ →', cx + r + 10, cy - 10, { a: 'left', f: F(13, 600), c: INK }); txt(g, '→ SO₃ → H₂SO₄', cx + r + 10, cy + 12, { a: 'left', f: F(13, 600), c: RED }); txt(g, '½O₂ →', cx - r - 10, cy, { a: 'right', f: F(13, 600), c: BLUE }); } });
    seg(body.querySelector('.n-pick'), v => { k = v; read.innerHTML = R[v]; lp.poke(); }); read.innerHTML = R.bond;
  }, ['Nitrogen and sulfur', 'The Periodic Table'], ['ca-12-1']);

  /* ================= isomerism ================= */
  WG.add('isomers', function (root) {
    const body = frame(root, 'Isomers: structural, geometrical and optical', 'Stereoisomers have the same structural formula but a different arrangement in space. Geometrical (cis/trans) isomers need a C=C, which cannot rotate, with two different groups on each carbon. Optical isomers need a chiral centre: a carbon with four different groups; the two forms are non-superimposable mirror images.');
    body.innerHTML = `${segHTML([['opt', 'Optical (3D)'], ['geo', 'Geometrical'], ['str', 'Structural']], 'opt', 'is-pick')}<div class="fig-split" style="margin-top:10px"><canvas></canvas><div class="ctl"><button type="button" class="btn small" data-act>Rotate the right one</button><div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 260), read = body.querySelector('.read'), btn = body.querySelector('[data-act]'); let k = 'opt', rot = 0, spin = 0, geo = 'cis', drag = null, rotL = 0.6;
    const SUBS = [['H', '#fff', 7], ['CH₃', '#555', 11], ['OH', '#e0413a', 10], ['COOH', '#3a64d8', 12]];
    const tet = [[0, 1, 0], [0.94, -0.33, 0], [-0.47, -0.33, 0.82], [-0.47, -0.33, -0.82]], TILT = 0.38;
    function mol(cx, cy, ang, mirror) { const P = tet.map(([x, y, z]) => { if (mirror) x = -x; const X = x * Math.cos(ang) + z * Math.sin(ang), Z0 = -x * Math.sin(ang) + z * Math.cos(ang), Y = y * Math.cos(TILT) - Z0 * Math.sin(TILT), Z = y * Math.sin(TILT) + Z0 * Math.cos(TILT); return [cx + X * 60, cy - Y * 60, Z]; });
      const order = P.map((p, i) => i).sort((a, b) => P[a][2] - P[b][2]); order.forEach(i => { if (P[i][2] < 0) { g.strokeStyle = INK2; g.lineWidth = 3; g.beginPath(); g.moveTo(cx, cy); g.lineTo(P[i][0], P[i][1]); g.stroke(); const [lab, col, r] = SUBS[i]; ball(g, P[i][0], P[i][1], r * 1.6, col, INK2); txt(g, lab, P[i][0], P[i][1] + 4, { f: F(10.5, 700), c: i === 0 ? INK : '#fff' }); } });
      ball(g, cx, cy, 12, '#333', INK); txt(g, 'C', cx, cy + 4, { f: F(11, 700), c: '#fff' });
      order.forEach(i => { if (P[i][2] >= 0) { g.strokeStyle = INK2; g.lineWidth = 3; g.beginPath(); g.moveTo(cx, cy); g.lineTo(P[i][0], P[i][1]); g.stroke(); const [lab, col, r] = SUBS[i]; ball(g, P[i][0], P[i][1], r * 1.7, col, INK2); txt(g, lab, P[i][0], P[i][1] + 4, { f: F(11, 700), c: i === 0 ? INK : '#fff' }); } }); }
    function ui() { read.innerHTML = k === 'opt' ? '<span><b>2-hydroxypropanoic acid</b> (lactic acid): the central C has H, CH₃, OH and COOH — four different groups, so it is chiral.</span><span>Drag the left molecule or rotate the right one: you can never make them match. They rotate plane-polarised light in opposite directions; a 50:50 mixture (racemic) has no effect.</span>'
      : k === 'geo' ? `<span><b>${geo === 'cis' ? 'cis-but-2-ene (Z)' : 'trans-but-2-ene (E)'}</b>: ${geo === 'cis' ? 'both CH₃ groups on the same side of the C=C.' : 'the CH₃ groups on opposite sides.'}</span><span>The π bond stops rotation about C=C, so these are different compounds (different boiling points).</span>`
      : '<span><b>Chain isomers:</b> butane CH₃CH₂CH₂CH₃ and methylpropane CH₃CH(CH₃)CH₃ (C₄H₁₀).</span><span><b>Positional isomers:</b> propan-1-ol and propan-2-ol (C₃H₈O).</span><span><b>Functional group isomers:</b> propanal and propanone (C₃H₆O); ethanol and methoxymethane (C₂H₆O).</span>';
      btn.textContent = k === 'opt' ? 'Rotate the right one' : k === 'geo' ? 'Swap cis ⇄ trans' : '—'; btn.hidden = k === 'str'; }
    const lp = loop(c, dt => { g.clearRect(0, 0, w, h); if (spin > 0) { rot += dt * 3; spin -= dt; }
      if (k === 'opt') { mol(w * 0.27, h / 2 + 10, rotL, false); mol(w * 0.73, h / 2 + 10, rot, true); g.setLineDash([6, 5]); g.strokeStyle = INK3; g.beginPath(); g.moveTo(w / 2, 10); g.lineTo(w / 2, h - 10); g.stroke(); g.setLineDash([]); txt(g, 'mirror', w / 2 + 4, 20, { a: 'left', f: F(11), c: INK3 }); }
      else if (k === 'geo') { const cx = w / 2, cy = h / 2, a = [cx - 40, cy], b = [cx + 40, cy]; g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(a[0] + 12, cy - 4); g.lineTo(b[0] - 12, cy - 4); g.moveTo(a[0] + 12, cy + 4); g.lineTo(b[0] - 12, cy + 4); g.stroke();
        txt(g, 'C', a[0], cy + 6, { f: F(18, 700), c: INK }); txt(g, 'C', b[0], cy + 6, { f: F(18, 700), c: INK });
        const grp = (p, dx, dy, lab, col) => { g.lineWidth = 2.5; g.strokeStyle = INK; g.beginPath(); g.moveTo(p[0] + dx * 0.25, p[1] + dy * 0.25); g.lineTo(p[0] + dx * 0.7, p[1] + dy * 0.7); g.stroke(); txt(g, lab, p[0] + dx, p[1] + dy + 6, { f: F(16, 700), c: col }); };
        grp(a, -50, -55, 'CH₃', RED); grp(a, -50, 55, 'H', INK2); if (geo === 'cis') { grp(b, 50, -55, 'CH₃', RED); grp(b, 50, 55, 'H', INK2); } else { grp(b, 50, -55, 'H', INK2); grp(b, 50, 55, 'CH₃', RED); } txt(g, geo === 'cis' ? 'cis (Z)' : 'trans (E)', cx, h - 14, { f: F(14, 700), c: BLUE }); }
      else { txt(g, 'C₄H₁₀', w / 2, 30, { f: F(16, 700), c: INK }); txt(g, 'CH₃–CH₂–CH₂–CH₃', w * 0.28, 80, { f: F(14, 600), c: INK }); txt(g, 'butane', w * 0.28, 100, { f: F(11.5), c: INK3 }); txt(g, 'CH₃–CH–CH₃', w * 0.72, 80, { f: F(14, 600), c: INK }); txt(g, '|', w * 0.72, 98, { f: F(14), c: INK }); txt(g, 'CH₃', w * 0.72, 116, { f: F(14, 600), c: INK }); txt(g, 'methylpropane', w * 0.72, 136, { f: F(11.5), c: INK3 });
        txt(g, 'C₃H₈O', w / 2, 170, { f: F(16, 700), c: INK }); txt(g, 'CH₃CH₂CH₂OH', w * 0.28, 205, { f: F(14, 600), c: INK }); txt(g, 'CH₃CH(OH)CH₃', w * 0.72, 205, { f: F(14, 600), c: INK }); } });
    c.addEventListener('pointerdown', e => { drag = e.clientX; c.setPointerCapture(e.pointerId); }); c.addEventListener('pointermove', e => { if (drag == null || k !== 'opt') return; rotL += (e.clientX - drag) / 60; drag = e.clientX; lp.poke(); }); c.addEventListener('pointerup', () => { drag = null; });
    btn.addEventListener('click', () => { if (k === 'opt') spin = 1.05; else { geo = geo === 'cis' ? 'trans' : 'cis'; ui(); } lp.poke(); });
    seg(body.querySelector('.is-pick'), v => { k = v; ui(); lp.poke(); }); ui();
  }, ['Isomerism', 'Organic mechanisms'], ['ca-13-4']);

  /* ================= reuse IGCSE/AS figures where they fit ================= */
  [['moles', 'ca-2-2'], ['balance', 'ca-2-3'], ['ptable', 'ca-9-3'], ['periodicity', 'ca-9-3'], ['polymer', 'ca-20-1']].forEach(([n, l]) => WG.add(n, null, null, [l]));

  /* ================= Chem Lab cards for AS ================= */
  const LAB = {
    g2oh: ['Solubility of Group 2 hydroxides', 'NaOH added to Mg²⁺, Ca²⁺, Sr²⁺, Ba²⁺.', ['ca-10-1']], g2so4: ['Solubility of Group 2 sulfates', 'Dilute H₂SO₄ added to the same four ions.', ['ca-10-1']], g2co3: ['Thermal stability of Group 2 carbonates', 'Heat MgCO₃; the gas turns limewater milky.', ['ca-10-1']],
    agnh3: ['Silver halides and ammonia', 'AgCl, AgBr, AgI with dilute and concentrated NH₃.', ['ca-11-3']], conch: ['Solid halides + concentrated H₂SO₄', 'HCl only; Br₂ + SO₂; I₂ + H₂S.', ['ca-11-3']], halo: ['Halogen displacement reactions', 'Cl₂ and Br₂ as oxidising agents.', ['ca-11-2']],
    mno4fe: ['Titration: manganate(VII) with iron(II)', 'Self-indicating redox titration.', ['ca-6-1', 'ca-2-4']], iodo: ['Iodine–thiosulfate titration', 'Starch near the end point.', ['ca-6-1']],
    fescn: ['Le Chatelier: iron(III) thiocyanate', 'Add Fe³⁺ or SCN⁻ and the colour deepens.', ['ca-7-1']], cobalt: ['Le Chatelier: cobalt(II) chloride', 'Concentrated HCl, heat, then water.', ['ca-7-1']],
    titr: ['Acid–alkali titration', 'HCl and NaOH with phenolphthalein.', ['ca-2-4', 'ca-7-2']], phcurve: ['pH curve: weak acid + strong base', 'pH = pKa at half-neutralisation.', ['ca-7-2']],
    clock: ['Iodine clock reaction', 'Time to the sudden blue-black colour.', ['ca-8-1']], thio: ['Sodium thiosulfate and acid', 'Disappearing-cross rate experiment.', ['ca-8-1']], h2o2: ['Catalyst: MnO₂ and hydrogen peroxide', 'A heterogeneous catalyst.', ['ca-8-3']],
    neutT: ['Enthalpy of neutralisation', 'Temperature rise in a polystyrene cup.', ['ca-5-1']], alkmn: ['Alkenes with acidified KMnO₄', 'Cyclohexene vs hexane.', ['ca-14-2']], alkene: ['Bromine water test', 'Alkane vs alkene.', ['ca-14-2']],
    hydro: ['Rates of hydrolysis of halogenoalkanes', 'C–I, C–Br, C–Cl with AgNO₃ in ethanol.', ['ca-15-1']], oxal: ['Oxidising alcohols with dichromate(VI)', '1°, 2° and 3° alcohols.', ['ca-16-1']],
    tollens: ['Tollens’ reagent', 'Silver mirror with aldehydes only.', ['ca-17-1']], fehling: ['Fehling’s solution', 'Red-brown Cu₂O with aldehydes only.', ['ca-17-1']], dnph: ['2,4-DNPH', 'Orange precipitate with C=O.', ['ca-17-1']], iodo2: ['Triiodomethane test', 'CH₃CO– and CH₃CH(OH)– groups.', ['ca-17-1', 'ca-16-1']], ester: ['Making an ester', 'Acid + alcohol, conc. H₂SO₄ catalyst.', ['ca-18-2', 'ca-18-1']] };
  const byLec = {}; Object.entries(LAB).forEach(([k, L]) => L[2].forEach(l => (byLec[l] = byLec[l] || []).push(k)));
  Object.entries(byLec).forEach(([lec, ids]) => WG.add('lab@' + lec, function (root) {
    root.className = 'fig lab-fig';
    root.innerHTML = `<div class="fig-head"><h3 class="lab-h">Try it in Chem Lab</h3><span class="live-dot" style="background:none">${ids.length > 1 ? ids.length + ' experiments' : 'Experiment'}</span></div><div class="lab-list">${ids.map(id => `<div class="lab-card-in"><div><b>${esc(LAB[id][0])}</b><p>${esc(LAB[id][1])}</p></div><a class="btn small" href="lab/#exp=${id}" target="_blank" rel="noopener">Open ↗</a></div>`).join('')}</div><p class="fig-note">The apparatus is set up for you and the method runs by itself, with the equations shown as each reaction happens.</p>`;
  }, null, [lec]));

  const st = document.createElement('style');
  st.textContent = `.mech-bar{display:flex;align-items:center;justify-content:center;gap:12px;margin:8px 0}.mech-step{font-size:13px;color:var(--ink-3);min-width:90px;text-align:center}
.om{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.7fr) minmax(0,1fr);gap:10px;margin:12px 0;align-items:start}.om h4{margin:0 0 6px;font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:var(--ink-3)}
.om-card{display:grid;gap:2px;width:100%;text-align:left;border:1px solid var(--line-2);background:#fff;border-radius:12px;padding:8px 10px;margin-bottom:6px;cursor:pointer;font:inherit;color:inherit}.om-card b{font-size:13px}.om-card span{font-size:12px;color:var(--ink-3);line-height:1.35}.om-card.is-on{border-color:var(--accent,#0b5fca);box-shadow:0 0 0 2px rgba(11,95,202,.18)}
.om-focus{position:sticky;top:90px;display:grid;gap:4px;text-align:center;padding:16px 10px;border-radius:16px;background:var(--accent,#0b5fca);color:#fff}.om-focus b{font-size:17px}.om-focus span{font-size:12px;opacity:.85}
@media (max-width:720px){.om{grid-template-columns:minmax(0,1fr)}.om-focus{position:static}}
.route{list-style:none;counter-reset:r;margin:0;padding:0;display:grid;gap:8px}.route li{counter-increment:r;display:grid;gap:2px;padding:10px 12px 10px 44px;position:relative;border:1px solid var(--line-2);border-radius:12px;background:#fff}.route li::before{content:counter(r);position:absolute;left:12px;top:10px;width:22px;height:22px;border-radius:50%;background:var(--accent,#0b5fca);color:#fff;display:grid;place-items:center;font-size:12px;font-weight:700}.route span{font-size:13.5px}.route em{font-size:12px;color:var(--ink-3)}
.emp-row{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px}.emp-row label{display:grid;gap:3px;font-size:12.5px;color:var(--ink-2)}.emp-row input{width:90px;height:34px;border:1px solid var(--line);border-radius:9px;padding:0 8px;font:inherit}
.emp-t{border-collapse:collapse;margin-bottom:10px;font-size:13px;width:100%}.emp-t th,.emp-t td{border:1px solid var(--line-2);padding:5px 8px;text-align:center}.emp-t td:first-child{text-align:left;color:var(--ink-3)}
.dc-pick,.p3-pick{flex-wrap:wrap}`;
  document.head.appendChild(st);
})();
