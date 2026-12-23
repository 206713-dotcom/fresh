/* Quilio: more live figures, so every IGCSE lecture has one (or two).
   Each is added with Widgets.add(name, fn, [title, group], [lecture ids]) and uses the same kit as widgets.js.
   Lectures with a matching practical also get a card that opens the experiment, already set up, in Chem Lab. */
(function () {
  'use strict';
  const WG = window.Widgets; if (!WG || !WG.add || !WG.kit) return;
  const { cv, loop, frame, id, seg, ball, rr, TAU, INK, INK2, INK3, BLUE, SUN, LINE } = WG.kit;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const F = (n, w) => `${w || 400} ${n}px Jost, sans-serif`;
  const sub = s => String(s).replace(/(\d+)/g, m => [...m].map(d => '₀₁₂₃₄₅₆₇₈₉'[d]).join(''));
  const txt = (g, s, x, y, o = {}) => { g.font = o.f || F(12.5); g.fillStyle = o.c || INK2; g.textAlign = o.a || 'center'; g.textBaseline = o.b || 'alphabetic'; g.fillText(s, x, y); };
  const segHTML = (opts, on) => `<div class="seg">${opts.map(([v, t]) => `<button type="button" data-v="${v}" class="${v === on ? 'is-on' : ''}">${t}</button>`).join('')}</div>`;
  const ATOM = { H: ['#ffffff', 6], C: ['#3b3b3b', 8], O: ['#e0413a', 8], N: ['#3a64d8', 8], Cl: ['#41b04a', 9], Na: ['#8e5bd6', 9], Mg: ['#9aa4ad', 9], Fe: ['#b5643a', 9], Cu: ['#c8743b', 9], Zn: ['#8c9fb2', 9], Br: ['#a5342a', 9], S: ['#e3c21c', 9], Ca: ['#6fa8dc', 9], Al: ['#b8c2cc', 9], K: ['#b06ad6', 9], F: ['#9fd36a', 7] };
  const atom = (g, el, x, y, s = 1, label = true) => { const [c, r] = ATOM[el] || ['#999', 8]; ball(g, x, y, r * s, c, 'rgba(10,36,64,.45)'); if (label && r * s >= 6) txt(g, el, x, y + 0.5, { f: F(Math.max(8, r * s * 1.05), 600), c: (el === 'H' || el === 'S' || el === 'F') ? INK : '#fff', b: 'middle' }); };
  const lerp = (a, b, t) => a + (b - a) * t, ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

  /* ============ 3.1 balancing equations ============ */
  const EQS = [
    ['H2 + O2 → H2O', [['H2', { H: 2 }], ['O2', { O: 2 }]], [['H2O', { H: 2, O: 1 }]], [2, 1, 2]],
    ['Mg + O2 → MgO', [['Mg', { Mg: 1 }], ['O2', { O: 2 }]], [['MgO', { Mg: 1, O: 1 }]], [2, 1, 2]],
    ['CH4 + O2 → CO2 + H2O', [['CH4', { C: 1, H: 4 }], ['O2', { O: 2 }]], [['CO2', { C: 1, O: 2 }], ['H2O', { H: 2, O: 1 }]], [1, 2, 1, 2]],
    ['Na + H2O → NaOH + H2', [['Na', { Na: 1 }], ['H2O', { H: 2, O: 1 }]], [['NaOH', { Na: 1, O: 1, H: 1 }], ['H2', { H: 2 }]], [2, 2, 2, 1]],
    ['Al + O2 → Al2O3', [['Al', { Al: 1 }], ['O2', { O: 2 }]], [['Al2O3', { Al: 2, O: 3 }]], [4, 3, 2]],
    ['Fe2O3 + CO → Fe + CO2', [['Fe2O3', { Fe: 2, O: 3 }], ['CO', { C: 1, O: 1 }]], [['Fe', { Fe: 1 }], ['CO2', { C: 1, O: 2 }]], [1, 3, 2, 3]],
    ['CaCO3 + HCl → CaCl2 + H2O + CO2', [['CaCO3', { Ca: 1, C: 1, O: 3 }], ['HCl', { H: 1, Cl: 1 }]], [['CaCl2', { Ca: 1, Cl: 2 }], ['H2O', { H: 2, O: 1 }], ['CO2', { C: 1, O: 2 }]], [1, 2, 1, 1, 1]]];
  WG.add('balance', function (root) {
    const body = frame(root, 'Balance the equation', 'Atoms are not made or destroyed in a reaction, so each element needs the same number of atoms on both sides. Change only the big numbers in front (coefficients), never the small numbers in a formula.');
    body.innerHTML = `<div class="ctl" style="margin-bottom:12px"><label><span>Reaction</span><select>${EQS.map((e, i) => `<option value="${i}">${sub(e[0])}</option>`).join('')}</select></label></div><div class="bal-eq"></div><canvas></canvas><div class="read" style="margin-top:10px"></div>`;
    const sel = body.querySelector('select'), eqEl = body.querySelector('.bal-eq'), c = body.querySelector('canvas'), read = body.querySelector('.read'); let g, w, h;
    let E, k;
    function counts(side, off) { const o = {}; side.forEach((sp, i) => { for (const el in sp[1]) o[el] = (o[el] || 0) + sp[1][el] * k[off + i]; }); return o; }
    function draw() {
      const nL = E[1].length, L = counts(E[1], 0), R = counts(E[2], nL), els = [...new Set([...Object.keys(L), ...Object.keys(R)])], ok = els.every(e => L[e] === R[e]);
      const spH = (sp, i) => `<span class="bal-sp"><span class="bal-k"><button type="button" data-d="-1" data-i="${i}" aria-label="less">−</button><b>${k[i]}</b><button type="button" data-d="1" data-i="${i}" aria-label="more">+</button></span><span class="bal-f">${sub(sp[0])}</span></span>`;
      eqEl.innerHTML = E[1].map((sp, i) => spH(sp, i)).join('<span class="bal-plus">+</span>') + '<span class="bal-arrow">→</span>' + E[2].map((sp, i) => spH(sp, nL + i)).join('<span class="bal-plus">+</span>');
      g.clearRect(0, 0, w, h); const rowH = Math.min(46, (h - 30) / els.length);
      txt(g, 'Reactants', w * 0.25, 16, { f: F(12.5, 600), c: INK }); txt(g, 'Products', w * 0.75, 16, { f: F(12.5, 600), c: INK });
      g.strokeStyle = LINE; g.beginPath(); g.moveTo(w / 2, 24); g.lineTo(w / 2, h - 4); g.stroke();
      els.forEach((el, r) => { const y = 34 + r * rowH + rowH / 2, a = L[el] || 0, b = R[el] || 0, good = a === b;
        txt(g, el, 14, y + 4, { f: F(13, 600), c: good ? '#1f8a4c' : '#c0392b', a: 'left' });
        const draw1 = (n, x0, x1) => { const step = Math.min(18, (x1 - x0) / Math.max(1, n)); for (let i = 0; i < n; i++) atom(g, el, x0 + step / 2 + i * step, y, Math.min(1, step / 18), false); };
        draw1(a, 40, w / 2 - 34); draw1(b, w / 2 + 14, w - 40);
        txt(g, a, w / 2 - 18, y + 4, { f: F(13, 600), c: good ? '#1f8a4c' : '#c0392b' }); txt(g, b, w - 18, y + 4, { f: F(13, 600), c: good ? '#1f8a4c' : '#c0392b' }); });
      const best = E[3].every((v, i) => v === k[i]);
      read.innerHTML = ok ? `<span class="big" style="color:#1f8a4c">Balanced ✓</span><span>${sub(eqText())}</span>${best ? '' : '<span>Balanced, but every number can be divided further: use the smallest whole numbers.</span>'}`
        : `<span class="big">Not balanced yet</span><span>${els.filter(e => L[e] !== R[e]).map(e => `<b>${e}</b>: ${L[e] || 0} on the left, ${R[e] || 0} on the right`).join('<br>')}</span><span>Tip: balance the element that appears in only one substance on each side first, and leave O or H until last.</span>`;
    }
    const eqText = () => [...E[1], ...E[2]].map((sp, i) => (k[i] > 1 ? k[i] : '') + sp[0]).reduce((s, t, i) => s + (i === 0 ? '' : i === E[1].length ? ' → ' : ' + ') + t, '');
    function pick(i) { E = EQS[i]; k = E[3].map(() => 1); const n = new Set([...E[1], ...E[2]].flatMap(sp => Object.keys(sp[1]))).size; ({ g, w, h } = cv(c, 40 + n * 44)); draw(); }
    eqEl.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const i = +b.dataset.i; k[i] = Math.max(1, Math.min(9, k[i] + +b.dataset.d)); draw(); });
    sel.addEventListener('change', () => pick(+sel.value)); pick(0);
  }, ['Balance an equation', 'Quantities and energy'], ['ci-3-1']);

  /* ============ 4.2 hydrogen–oxygen fuel cell ============ */
  WG.add('fuelcell', function (root) {
    const body = frame(root, 'Inside a hydrogen–oxygen fuel cell', 'Hydrogen is fed to one electrode and oxygen (air) to the other. Electrons flow round the outside circuit and do work; the only product is water. Overall: 2H₂ + O₂ → 2H₂O.');
    const sid = id('h');
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl"><label for="${sid}"><span>Hydrogen supply <b></b></span><input id="${sid}" type="range" min="0" max="100" value="60"></label><div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 300), sl = body.querySelector('input'), out = body.querySelector('label b'), read = body.querySelector('.read');
    const P = [], E = []; let acc = 0, made = 0;
    const L = { x: w * 0.18, y: 92, w: w * 0.64, h: 170 }, aX = L.x + L.w * 0.22, cX = L.x + L.w * 0.78, mX = L.x + L.w / 2;
    function ui() { const v = +sl.value; out.textContent = v + '%'; read.innerHTML = `<span>Current</span><span class="big">${(v * 0.03).toFixed(2)} A</span><span><b>(−) electrode:</b> H₂ → 2H⁺ + 2e⁻</span><span><b>(+) electrode:</b> O₂ + 4H⁺ + 4e⁻ → 2H₂O</span><span><b>Overall:</b> 2H₂ + O₂ → 2H₂O</span><span>Water made: <b>${made}</b> molecules</span><span><b>vs petrol engine:</b> no CO₂, CO or NOx at the point of use, and more efficient; but hydrogen is hard to store and is usually made using fossil fuels.</span>`; }
    const lp = loop(c, dt => {
      const v = +sl.value / 100; acc += dt * v * 3;
      while (acc > 1) { acc--; P.push({ k: 'H2', x: L.x + 8, y: L.y + 30 + Math.random() * (L.h - 60), t: 0 }); if (Math.random() < 0.5) P.push({ k: 'O2', x: L.x + L.w - 8, y: L.y + 30 + Math.random() * (L.h - 60), t: 0 }); }
      g.clearRect(0, 0, w, h);
      rr(g, L.x, L.y, L.w, L.h, 10); g.fillStyle = '#f3f8ff'; g.fill(); g.strokeStyle = INK2; g.lineWidth = 2; g.stroke();
      g.fillStyle = '#e9e1c8'; g.fillRect(mX - 8, L.y + 6, 16, L.h - 12); txt(g, 'membrane', mX, L.y + L.h + 16, { f: F(11), c: INK3 });
      g.fillStyle = '#5b6672'; g.fillRect(aX - 6, L.y + 6, 12, L.h - 12); g.fillRect(cX - 6, L.y + 6, 12, L.h - 12);
      txt(g, '(−)', aX - 16, L.y - 8, { f: F(12, 600), c: INK }); txt(g, '(+)', cX + 16, L.y - 8, { f: F(12, 600), c: '#c0392b' });
      txt(g, 'H₂ in →', L.x - 4, L.y + L.h / 2, { a: 'right', f: F(12, 600), c: INK }); txt(g, '← O₂ (air) in', L.x + L.w + 4, L.y + L.h / 2, { a: 'left', f: F(12, 600), c: INK }); txt(g, 'water out ↓', cX + 40, L.y + L.h + 16, { f: F(11.5, 600), c: BLUE });
      // outside circuit and bulb
      const top = 30, bx = w / 2, bright = v;
      g.strokeStyle = INK2; g.lineWidth = 2.5; g.beginPath(); g.moveTo(aX, L.y + 6); g.lineTo(aX, top); g.lineTo(bx - 14, top); g.moveTo(bx + 14, top); g.lineTo(cX, top); g.lineTo(cX, L.y + 6); g.stroke();
      const grd = g.createRadialGradient(bx, top, 2, bx, top, 34); grd.addColorStop(0, `rgba(255,214,80,${0.9 * bright})`); grd.addColorStop(1, 'rgba(255,214,80,0)'); g.fillStyle = grd; g.beginPath(); g.arc(bx, top, 34, 0, TAU); g.fill();
      ball(g, bx, top, 13, bright > 0.05 ? '#ffe38a' : '#eee', INK2);
      for (let i = P.length - 1; i >= 0; i--) { const p = P[i]; p.t += dt;
        if (p.k === 'H2') { p.x += (aX - 10 - p.x) * dt * 2; if (p.x > aX - 14) { P.splice(i, 1); P.push({ k: 'H', x: aX + 8, y: p.y - 5, t: 0 }, { k: 'H', x: aX + 8, y: p.y + 5, t: 0 }); E.push({ s: 0 }, { s: 0 }); continue; } atom(g, 'H', p.x - 5, p.y, .9, false); atom(g, 'H', p.x + 5, p.y, .9, false); }
        else if (p.k === 'O2') { p.x += (cX + 10 - p.x) * dt * 2; if (p.x < cX + 14) { P.splice(i, 1); P.push({ k: 'O', x: cX - 10, y: p.y - 6, t: 0, need: 2 }, { k: 'O', x: cX - 10, y: p.y + 6, t: 0, need: 2 }); continue; } atom(g, 'O', p.x - 6, p.y, .85, false); atom(g, 'O', p.x + 6, p.y, .85, false); }
        else if (p.k === 'H') { p.x += 70 * dt; p.y += Math.sin(p.t * 6 + i) * .4; ball(g, p.x, p.y, 4.5, '#fff', '#c0392b'); txt(g, '+', p.x, p.y + 3.5, { f: F(9, 700), c: '#c0392b' });
          if (p.x > cX - 14) { const o = P.find(q => q.k === 'O' && q.need > 0); if (o) { o.need--; P.splice(i, 1); if (o.need === 0) { made++; o.k = 'W'; o.t = 0; } } else p.x = cX - 14; } }
        else if (p.k === 'O') atom(g, 'O', p.x, p.y, .85, false);
        else if (p.k === 'W') { p.y += 50 * dt; atom(g, 'O', p.x, p.y, .8, false); atom(g, 'H', p.x - 7, p.y + 5, .7, false); atom(g, 'H', p.x + 7, p.y + 5, .7, false); if (p.y > L.y + L.h + 20) P.splice(i, 1); } }
      for (let i = E.length - 1; i >= 0; i--) { const e = E[i]; e.s += dt * 0.55; if (e.s >= 1) { E.splice(i, 1); continue; }
        const path = [[aX, L.y + 6], [aX, top], [cX, top], [cX, L.y + 6]], seg2 = [Math.abs(top - L.y), cX - aX, Math.abs(top - L.y)], tot = seg2[0] + seg2[1] + seg2[2]; let d = e.s * tot, k = 0; while (k < 2 && d > seg2[k]) { d -= seg2[k]; k++; }
        const a = path[k], b = path[k + 1], f = d / seg2[k]; ball(g, lerp(a[0], b[0], f), lerp(a[1], b[1], f), 3.5, SUN); }
      txt(g, 'e⁻ →', w / 2 + 50, top - 8, { f: F(11.5, 600), c: SUN });
      if (Math.random() < dt * 2) ui();
    });
    sl.addEventListener('input', () => { ui(); lp.poke(); }); ui();
  }, ['Hydrogen–oxygen fuel cell', 'Acids and electrochemistry'], ['ci-4-2']);

  /* ============ 6.1 physical and chemical changes ============ */
  const grid = (n, cols, x0, y0, dx, dy) => Array.from({ length: n }, (_, i) => [x0 + (i % cols) * dx, y0 + Math.floor(i / cols) * dy]);
  const scatter = (n, seed) => { let s = seed; const r = () => (s = (s * 9301 + 49297) % 233280) / 233280; return Array.from({ length: n }, () => [0.1 + r() * 0.8, 0.15 + r() * 0.75]); };
  const CH = {
    melt: { t: 'Melting ice', kind: 'physical', eq: 'H₂O(s) → H₂O(l)', why: 'The water molecules stay the same; they only move further apart and start to slide past each other. Easily reversed by cooling.',
      mol: 'water', before: () => grid(12, 4, 0.2, 0.3, 0.2, 0.2), after: () => scatter(12, 7).map(([x, y]) => [x, 0.45 + y * 0.5]) },
    boil: { t: 'Boiling water', kind: 'physical', eq: 'H₂O(l) → H₂O(g)', why: 'Still H₂O molecules, now far apart and moving fast. Condensing the steam gives back water.',
      mol: 'water', before: () => scatter(12, 3).map(([x, y]) => [x, 0.5 + y * 0.45]), after: () => scatter(12, 11) },
    dissolve: { t: 'Dissolving salt in water', kind: 'physical', eq: 'NaCl(s) → Na⁺(aq) + Cl⁻(aq)', why: 'The ions separate and spread through the water, but no new substance forms: evaporate the water and the salt comes back.',
      ions: true, before: () => grid(12, 4, 0.3, 0.55, 0.12, 0.12), after: () => scatter(12, 5) },
    mg: { t: 'Burning magnesium', kind: 'chemical', eq: '2Mg(s) + O₂(g) → 2MgO(s)', why: 'The atoms rearrange into a new substance, magnesium oxide, with a bright white flame and lots of heat. Hard to reverse.' },
    h2: { t: 'Hydrogen burning in oxygen', kind: 'chemical', eq: '2H₂(g) + O₂(g) → 2H₂O(l)', why: 'Bonds in H₂ and O₂ break and new O–H bonds form: a new substance, water. Energy is given out.' } };
  WG.add('changes', function (root) {
    const body = frame(root, 'Physical or chemical change?', 'Watch the particles. In a physical change the same particles are just rearranged (new state, or mixed). In a chemical change the atoms regroup into new substances.');
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl"><label><span>Change</span><select>${Object.entries(CH).map(([k, v]) => `<option value="${k}">${v.t}</option>`).join('')}</select></label><button type="button" class="btn small" data-go>▶ Play it again</button><div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 260), sel = body.querySelector('select'), read = body.querySelector('.read');
    let key = 'melt', T = 0;
    function atomsFor(k) { const X = CH[k];
      if (X.mol === 'water') { const A = X.before(), B = X.after(); return A.map((p, i) => ({ a: p, b: B[i], parts: [['O', 0, 0], ['H', -8, 6], ['H', 8, 6]] })); }
      if (X.ions) { const A = X.before(), B = X.after(), out = A.map((p, i) => ({ a: p, b: B[i], parts: [[(Math.floor(i / 4) + i) % 2 ? 'Cl' : 'Na', 0, 0]] }));
        scatter(8, 21).forEach(([x, y], i) => out.push({ a: [x, y * 0.45 + 0.1], b: [(x + 0.37 * i) % 0.8 + 0.1, ((y + 0.53 * i) % 0.75) + 0.15], parts: [['O', 0, 0], ['H', -8, 6], ['H', 8, 6]] })); return out; }
      if (k === 'mg') { const out = []; for (let i = 0; i < 6; i++) out.push({ a: [0.25 + (i % 3) * 0.2, 0.62 + Math.floor(i / 3) * 0.17], b: [0.2 + (i % 3) * 0.24, 0.45 + Math.floor(i / 3) * 0.3], parts: [['Mg', 0, 0]] });
        for (let m = 0; m < 3; m++) for (let s = 0; s < 2; s++) { const i = m * 2 + s; out.push({ a: [0.25 + m * 0.22 + s * 0.07, 0.22], b: [0.32 + (i % 3) * 0.24, 0.45 + Math.floor(i / 3) * 0.3], parts: [['O', 0, 0]] }); } return out; }
      const out = []; for (let m = 0; m < 2; m++) for (let s = 0; s < 2; s++) out.push({ a: [0.2 + m * 0.3 + s * 0.08, 0.35], b: [0.28 + m * 0.4 + (s ? 0.07 : -0.07), 0.66], parts: [['H', 0, 0]] });
      out.push({ a: [0.4, 0.72], b: [0.28, 0.58], parts: [['O', 0, 0]] }, { a: [0.49, 0.72], b: [0.68, 0.58], parts: [['O', 0, 0]] }); return out; }
    let A = atomsFor(key);
    function ui() { const X = CH[key]; read.innerHTML = `<span>This is a</span><span class="big" style="color:${X.kind === 'physical' ? BLUE : '#c0392b'}">${X.kind} change</span><span><b>${X.eq}</b></span><span>${X.why}</span><span><b>New substance?</b> ${X.kind === 'physical' ? 'No' : 'Yes'} · <b>Easily reversed?</b> ${X.kind === 'physical' ? 'Usually yes' : 'Usually no'}</span>`; }
    const lp = loop(c, dt => { T = Math.min(1, T + dt / 2.6); const t = ease(Math.max(0, (T - 0.2) / 0.8)), hw = w / 2;
      g.clearRect(0, 0, w, h); txt(g, 'before', hw * 0.5, 16, { f: F(12, 600), c: INK3 }); txt(g, T < 1 ? 'changing…' : 'after', hw * 1.5, 16, { f: F(12, 600), c: INK3 });
      g.strokeStyle = LINE; g.setLineDash([4, 4]); g.beginPath(); g.moveTo(hw, 24); g.lineTo(hw, h - 6); g.stroke(); g.setLineDash([]);
      if (key === 'mg' && T > 0.25 && T < 0.85) { const gl = g.createRadialGradient(hw * 1.5, h * 0.5, 4, hw * 1.5, h * 0.5, 110); gl.addColorStop(0, 'rgba(255,255,255,.95)'); gl.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gl; g.fillRect(hw, 0, hw, h); }
      const P = (u, side) => [side * hw + 10 + u[0] * (hw - 20), 24 + u[1] * (h - 40)];
      A.forEach(o => { const [x0, y0] = P(o.a, 0); o.parts.forEach(([el, dx, dy]) => atom(g, el, x0 + dx * 0.9, y0 + dy * 0.9, 0.9, true)); });
      A.forEach(o => { const [ax, ay] = P(o.a, 1), [bx, by] = P(o.b, 1), x = lerp(ax, bx, t), y = lerp(ay, by, t); o.parts.forEach(([el, dx, dy]) => atom(g, el, x + dx * 0.9, y + dy * 0.9, 0.9, true)); });
    });
    sel.addEventListener('change', () => { key = sel.value; A = atomsFor(key); T = 0; ui(); lp.poke(); });
    body.querySelector('[data-go]').addEventListener('click', () => { T = 0; lp.poke(); }); ui();
  }, ['Physical and chemical changes', 'Particles'], ['ci-6-1']);

  /* ============ 6.4 redox: electron transfer ============ */
  const RX = [
    { t: 'Magnesium + copper(II) ions', a: ['Mg', 0, 'Mg²⁺', 2], b: ['Cu²⁺', 2, 'Cu', 0], n: 2, eq: 'Mg(s) + Cu²⁺(aq) → Mg²⁺(aq) + Cu(s)', ox: 'Mg', red: 'Cu²⁺' },
    { t: 'Zinc + copper(II) ions', a: ['Zn', 0, 'Zn²⁺', 2], b: ['Cu²⁺', 2, 'Cu', 0], n: 2, eq: 'Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s)', ox: 'Zn', red: 'Cu²⁺' },
    { t: 'Chlorine + bromide ions', a: ['2Br⁻', -1, 'Br₂', 0], b: ['Cl₂', 0, '2Cl⁻', -1], n: 2, eq: 'Cl₂(aq) + 2Br⁻(aq) → 2Cl⁻(aq) + Br₂(aq)', ox: 'Br⁻', red: 'Cl₂' },
    { t: 'Iron(II) → iron(III) with chlorine', a: ['2Fe²⁺', 2, '2Fe³⁺', 3], b: ['Cl₂', 0, '2Cl⁻', -1], n: 2, eq: '2Fe²⁺(aq) + Cl₂(aq) → 2Fe³⁺(aq) + 2Cl⁻(aq)', ox: 'Fe²⁺', red: 'Cl₂' }];
  WG.add('redox', function (root) {
    const body = frame(root, 'Redox: follow the electrons', 'OIL RIG: Oxidation Is Loss of electrons, Reduction Is Gain. The substance that loses electrons is oxidised and is the reducing agent; the one that gains them is reduced and is the oxidising agent.');
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl"><label><span>Reaction</span><select>${RX.map((r, i) => `<option value="${i}">${r.t}</option>`).join('')}</select></label><button type="button" class="btn small" data-go>Transfer the electrons</button><div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 250), sel = body.querySelector('select'), read = body.querySelector('.read'); let R = RX[0], T = 0, run = false;
    const on = n => (n > 0 ? '+' : '') + n;
    function ui() { const done = T >= 1; read.innerHTML = `<span><b>${R.eq}</b></span><span><b>${R.ox}</b> loses ${R.n} electron${R.n > 1 ? 's' : ''}: oxidised (oxidation number ${on(R.a[1])} → ${on(R.a[3])}). It is the <b>reducing agent</b>.</span><span><b>${R.red}</b> gains them: reduced (${on(R.b[1])} → ${on(R.b[3])}). It is the <b>oxidising agent</b>.</span>${done ? '<span class="big" style="color:#1f8a4c">Electrons moved ✓</span>' : '<span>Press the button to move the electrons.</span>'}`; }
    const lp = loop(c, dt => { if (run) T = Math.min(1, T + dt / 2); if (T >= 1 && run) { run = false; ui(); }
      g.clearRect(0, 0, w, h); const ax = w * 0.25, bx = w * 0.75, y = h * 0.52, t = ease(T);
      const blob = (x, lab, col, n) => { ball(g, x, y, 36, col, INK2); txt(g, lab, x, y + 6, { f: F(18, 600), c: '#fff' }); txt(g, 'oxidation number ' + on(n), x, y + 58, { f: F(11.5), c: INK3 }); };
      blob(ax, T < 0.5 ? R.a[0] : R.a[2], T < 0.5 ? '#7a8794' : '#4b7bd1', T < 0.5 ? R.a[1] : R.a[3]); blob(bx, T < 0.5 ? R.b[0] : R.b[2], T < 0.5 ? '#c8743b' : '#7d5a3a', T < 0.5 ? R.b[1] : R.b[3]);
      for (let i = 0; i < R.n; i++) { const x = lerp(ax + 40, bx - 40, t), yy = y - 50 + i * 16 - Math.sin(t * Math.PI) * 30; ball(g, T === 0 ? ax + 30 + i * 8 : x, T === 0 ? y - 40 + i * 12 : yy, 6, SUN, '#b07000'); txt(g, 'e⁻', T === 0 ? ax + 30 + i * 8 : x, (T === 0 ? y - 40 + i * 12 : yy) + 3.5, { f: F(8.5, 700), c: INK }); }
      txt(g, 'OXIDISED (loses e⁻)', ax, 24, { f: F(12, 600), c: '#4b7bd1' }); txt(g, 'REDUCED (gains e⁻)', bx, 24, { f: F(12, 600), c: '#c0392b' });
      g.strokeStyle = SUN; g.lineWidth = 2; g.beginPath(); g.moveTo(ax + 44, y - 4); g.lineTo(bx - 50, y - 4); g.stroke(); g.beginPath(); g.moveTo(bx - 50, y - 4); g.lineTo(bx - 58, y - 10); g.lineTo(bx - 58, y + 2); g.closePath(); g.fillStyle = SUN; g.fill(); });
    sel.addEventListener('change', () => { R = RX[+sel.value]; T = 0; run = false; ui(); lp.poke(); });
    body.querySelector('[data-go]').addEventListener('click', () => { T = 0; run = true; ui(); }); ui();
  }, ['Redox and electron transfer', 'Acids and electrochemistry'], ['ci-6-4']);

  /* ============ 7.2 oxides ============ */
  const OX = [['Na₂O', 'basic', 'metal', 'Na₂O + 2HCl → 2NaCl + H₂O'], ['MgO', 'basic', 'metal', 'MgO + 2HCl → MgCl₂ + H₂O'], ['CaO', 'basic', 'metal', 'CaO + 2HCl → CaCl₂ + H₂O'], ['CuO', 'basic', 'metal', 'CuO + 2HCl → CuCl₂ + H₂O'],
    ['CO₂', 'acidic', 'non-metal', 'CO₂ + 2NaOH → Na₂CO₃ + H₂O'], ['SO₂', 'acidic', 'non-metal', 'SO₂ + 2NaOH → Na₂SO₃ + H₂O'], ['P₄O₁₀', 'acidic', 'non-metal', 'P₄O₁₀ + 12NaOH → 4Na₃PO₄ + 6H₂O'],
    ['Al₂O₃', 'amphoteric', 'metal', 'Al₂O₃ + 6HCl → 2AlCl₃ + 3H₂O  and  Al₂O₃ + 2NaOH + 3H₂O → 2NaAl(OH)₄'], ['ZnO', 'amphoteric', 'metal', 'ZnO + 2HCl → ZnCl₂ + H₂O  and  ZnO + 2NaOH + H₂O → Na₂Zn(OH)₄'],
    ['CO', 'neutral', 'non-metal', 'no reaction with acid or alkali'], ['NO', 'neutral', 'non-metal', 'no reaction with acid or alkali'], ['N₂O', 'neutral', 'non-metal', 'no reaction with acid or alkali']];
  WG.add('oxides', function (root) {
    const body = frame(root, 'Acid, base or amphoteric?', 'Add the oxide to dilute acid and to dilute alkali. Basic oxides (metals) react with acids; acidic oxides (non-metals) react with alkalis; amphoteric oxides react with both; neutral oxides with neither.');
    body.innerHTML = `<div class="ox-pick seg" style="margin-bottom:10px">${OX.map((o, i) => `<button type="button" data-v="${i}" class="${i ? '' : 'is-on'}">${o[0]}</button>`).join('')}</div><div class="fig-split"><canvas></canvas><div class="read"></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 230), read = body.querySelector('.read'); let O = OX[0], T = 0;
    const COL = { basic: BLUE, acidic: '#c0392b', amphoteric: '#8e44ad', neutral: INK3 };
    function ui() { read.innerHTML = `<span>${O[0]} is a</span><span class="big" style="color:${COL[O[1]]}">${O[1]} oxide</span><span>Oxide of a <b>${O[2]}</b></span><span>${{ basic: 'Reacts with acids (to give a salt and water).', acidic: 'Reacts with alkalis (to give a salt and water).', amphoteric: 'Reacts with acids <i>and</i> alkalis.', neutral: 'Reacts with neither.' }[O[1]]}</span><span><b>${O[3]}</b></span>`; }
    const lp = loop(c, dt => { T = Math.min(1, T + dt / 2.5); g.clearRect(0, 0, w, h);
      [['dilute HCl (acid)', ['basic', 'amphoteric']], ['dilute NaOH (alkali)', ['acidic', 'amphoteric']]].forEach(([lab, ok], k) => { const x = w * (0.27 + k * 0.46), top = 50, bw = 120, bh = 130, rx = ok.includes(O[1]);
        g.fillStyle = 'rgba(160,200,240,.35)'; g.fillRect(x - bw / 2, top + 40, bw, bh - 40); g.strokeStyle = INK2; g.lineWidth = 2; g.beginPath(); g.moveTo(x - bw / 2, top); g.lineTo(x - bw / 2, top + bh); g.lineTo(x + bw / 2, top + bh); g.lineTo(x + bw / 2, top); g.stroke();
        const s = rx ? Math.max(0, 1 - T * 1.05) : 1, sy = top + 40 + T * (bh - 60); g.fillStyle = O[0] === 'CuO' ? '#222' : '#c9ccd2'; g.strokeStyle = INK3; g.lineWidth = 1;
        if (/O₂|O$|P₄/.test(O[0]) && O[2] === 'non-metal') { for (let i = 0; i < 6 * s; i++) ball(g, x - 30 + i * 12, top + 70 + Math.sin(i + T * 9) * 20 + (1 - s) * 40, 4, 'rgba(120,120,120,.7)'); }
        else { g.beginPath(); g.arc(x, Math.min(sy, top + bh - 12), 12 * s + 0.01, 0, TAU); g.fill(); g.stroke(); }
        if (rx && T > 0.2) for (let i = 0; i < 5; i++) ball(g, x - 30 + i * 15, top + bh - 20 - ((T * 80 + i * 17) % 80), 2.2, 'rgba(255,255,255,.9)', 'rgba(10,36,64,.25)');
        txt(g, lab, x, top + bh + 22, { f: F(12.5, 600), c: INK }); txt(g, T > 0.5 ? (rx ? 'reacts ✓' : 'no reaction ✗') : '', x, top + bh + 40, { f: F(12.5, 600), c: rx ? '#1f8a4c' : INK3 }); }); });
    seg(body.querySelector('.ox-pick'), v => { O = OX[+v]; T = 0; ui(); lp.poke(); }); ui();
  }, ['Acidic, basic and amphoteric oxides', 'Acids and electrochemistry'], ['ci-7-2']);

  /* ============ 7.3 which method makes this salt? ============ */
  const SALTS = [['Sodium chloride, NaCl', 1, 1, 'HCl(aq) + NaOH(aq)', 'NaOH + HCl → NaCl + H₂O'], ['Potassium nitrate, KNO₃', 1, 1, 'HNO₃(aq) + KOH(aq)', 'KOH + HNO₃ → KNO₃ + H₂O'], ['Ammonium sulfate, (NH₄)₂SO₄', 1, 1, 'H₂SO₄(aq) + NH₃(aq)', '2NH₃ + H₂SO₄ → (NH₄)₂SO₄'],
    ['Copper(II) sulfate, CuSO₄', 1, 0, 'excess CuO (or CuCO₃) + warm dilute H₂SO₄', 'CuO + H₂SO₄ → CuSO₄ + H₂O'], ['Zinc chloride, ZnCl₂', 1, 0, 'excess zinc (or ZnO, ZnCO₃) + dilute HCl', 'Zn + 2HCl → ZnCl₂ + H₂'], ['Magnesium sulfate, MgSO₄', 1, 0, 'excess MgCO₃ (or Mg, MgO) + dilute H₂SO₄', 'MgCO₃ + H₂SO₄ → MgSO₄ + H₂O + CO₂'],
    ['Barium sulfate, BaSO₄', 0, 0, 'BaCl₂(aq) + Na₂SO₄(aq) (or dilute H₂SO₄)', 'BaCl₂ + Na₂SO₄ → BaSO₄(s) + 2NaCl'], ['Silver chloride, AgCl', 0, 0, 'AgNO₃(aq) + NaCl(aq)', 'AgNO₃ + NaCl → AgCl(s) + NaNO₃'], ['Lead(II) iodide, PbI₂', 0, 0, 'Pb(NO₃)₂(aq) + KI(aq)', 'Pb(NO₃)₂ + 2KI → PbI₂(s) + 2KNO₃']];
  WG.add('saltmethod', function (root) {
    const body = frame(root, 'Which method makes this salt?', 'Two questions decide the method: is the salt soluble in water, and is it a sodium, potassium or ammonium salt? (Solubility rules: all Na⁺, K⁺, NH₄⁺ and nitrate salts are soluble; chlorides except AgCl and PbCl₂; sulfates except BaSO₄, CaSO₄ and PbSO₄; carbonates only of Na⁺, K⁺, NH₄⁺.)');
    body.innerHTML = `<div class="ctl" style="margin-bottom:10px"><label><span>Salt to make</span><select>${SALTS.map((s, i) => `<option value="${i}">${s[0]}</option>`).join('')}</select></label></div><canvas></canvas><div class="read" style="margin-top:10px"></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 250), sel = body.querySelector('select'), read = body.querySelector('.read'); let S = SALTS[0];
    function draw() { g.clearRect(0, 0, w, h); const sol = S[1], gp1 = S[2];
      const box = (x, y, bw, t, on, col) => { rr(g, x - bw / 2, y - 18, bw, 36, 10); g.fillStyle = on ? (col || '#e8f1ff') : '#f6f7f9'; g.fill(); g.strokeStyle = on ? (col ? INK : BLUE) : LINE; g.lineWidth = on ? 2.2 : 1; g.stroke(); txt(g, t, x, y + 4.5, { f: F(12.2, on ? 600 : 400), c: on ? INK : INK3 }); };
      const line = (x1, y1, x2, y2, on, lab) => { g.strokeStyle = on ? BLUE : LINE; g.lineWidth = on ? 2.5 : 1.2; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); if (lab) txt(g, lab, (x1 + x2) / 2 + (x2 > x1 ? 10 : -10), (y1 + y2) / 2, { f: F(11.5, 600), c: on ? BLUE : INK3 }); };
      const r1 = 28, r2 = 110, r3 = 205, cx = w / 2, L = w * 0.2, Rr = w * 0.74, R2a = w * 0.52, R2b = w * 0.86;
      line(cx, r1 + 18, L, r3 - 18, !sol, 'no'); line(cx, r1 + 18, Rr, r2 - 18, !!sol, 'yes'); line(Rr, r2 + 18, R2a, r3 - 18, sol && gp1, 'yes'); line(Rr, r2 + 18, R2b, r3 - 18, sol && !gp1, 'no');
      box(cx, r1, Math.min(250, w * 0.6), 'Is the salt soluble in water?', true); box(Rr, r2, Math.min(230, w * 0.48), 'Na⁺, K⁺ or NH₄⁺ salt?', !!sol);
      box(L, r3, Math.min(170, w * 0.36), 'Precipitation', !sol, !sol && '#ffe9d6'); box(R2a, r3, Math.min(150, w * 0.3), 'Titration', sol && gp1, sol && gp1 && '#ffe9d6'); box(R2b, r3, Math.min(170, w * 0.27), 'Excess solid + filter', sol && !gp1, sol && !gp1 && '#ffe9d6');
      const how = !sol ? ['Mix two solutions that each give one of the ions.', 'Filter off the precipitate (the salt).', 'Wash it with distilled water and dry it.'] : gp1 ? ['Titrate the acid with the alkali (indicator) to find the exact volumes.', 'Mix those volumes again without indicator.', 'Heat to the point of crystallisation, cool, filter off crystals, dry.'] : ['Add the insoluble base, carbonate or metal to warm acid until some is left over (excess).', 'Filter off the excess solid.', 'Heat the filtrate to the point of crystallisation, cool, filter, dry.'];
      read.innerHTML = `<span>Method</span><span class="big">${!sol ? 'Precipitation' : gp1 ? 'Titration' : 'Excess insoluble solid, then filter'}</span><span><b>React:</b> ${S[3]}</span><span><b>${S[4]}</b></span><span>${how.map((x, i) => `${i + 1}. ${x}`).join('<br>')}</span>`; }
    sel.addEventListener('change', () => { S = SALTS[+sel.value]; draw(); }); draw();
  }, ['Choosing a method to make a salt', 'Acids and electrochemistry'], ['ci-7-3']);

  /* ============ 8.4 transition elements vs Group I ============ */
  const MET = { Na: ['Sodium', 'Group I', 98, 0.97, 0.5, [], 'only +1'], K: ['Potassium', 'Group I', 63, 0.89, 0.4, [], 'only +1'], Fe: ['Iron', 'transition', 1538, 7.87, 4, [['Fe²⁺', '#9fcf86'], ['Fe³⁺', '#c9862a']], '+2 and +3'],
    Cu: ['Copper', 'transition', 1085, 8.96, 3, [['Cu²⁺', '#3d8fd6']], '+1 and +2'], Ni: ['Nickel', 'transition', 1455, 8.91, 4, [['Ni²⁺', '#53b36b']], '+2 (and others)'], Cr: ['Chromium', 'transition', 1907, 7.19, 8.5, [['Cr³⁺', '#4f8f5a'], ['Cr₂O₇²⁻', '#f08a24']], '+3 and +6'] };
  WG.add('transition', function (root) {
    const body = frame(root, 'Transition elements vs Group I metals', 'Pick two metals to compare. Transition elements have high melting points and densities, form coloured compounds, have ions with different charges, and are often catalysts (iron in the Haber process).');
    body.innerHTML = `<div class="ctl" style="grid-template-columns:1fr 1fr;margin-bottom:10px"><label><span>Metal A</span><select data-k="a">${Object.keys(MET).map(k => `<option ${k === 'Na' ? 'selected' : ''}>${k}</option>`).join('')}</select></label><label><span>Metal B</span><select data-k="b">${Object.keys(MET).map(k => `<option ${k === 'Fe' ? 'selected' : ''}>${k}</option>`).join('')}</select></label></div><canvas></canvas><div class="read" style="margin-top:10px"></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 230), read = body.querySelector('.read'), [sa, sb] = body.querySelectorAll('select');
    function draw() { const A = MET[sa.value], B = MET[sb.value]; g.clearRect(0, 0, w, h);
      const rows = [['Melting point / °C', 2, 2000], ['Density / g cm⁻³', 3, 10], ['Hardness (Mohs)', 4, 10]], x0 = 140, bw = w - x0 - 60;
      rows.forEach(([lab, i, max], r) => { const y = 26 + r * 52; txt(g, lab, 8, y + 12, { a: 'left', f: F(12.5, 600), c: INK });
        [[A, BLUE, sa.value], [B, SUN, sb.value]].forEach(([M, col, k], j) => { const v = M[i], ww = Math.max(3, bw * Math.min(1, v / max)); g.fillStyle = col; rr(g, x0, y + j * 18, ww, 14, 4); g.fill(); txt(g, `${k} ${v}`, x0 + ww + 6, y + j * 18 + 11, { a: 'left', f: F(11.5), c: INK2 }); }); });
      const y = 190; txt(g, 'Coloured ions', 8, y + 4, { a: 'left', f: F(12.5, 600), c: INK });
      [[A, sa.value], [B, sb.value]].forEach(([M, k], j) => { let x = x0 + j * (bw / 2 + 20); txt(g, k + ':', x, y + 4, { a: 'left', f: F(12, 600), c: INK2 }); x += 30;
        if (!M[5].length) txt(g, 'white / colourless', x, y + 4, { a: 'left', f: F(11.5), c: INK3 }); M[5].forEach(([n, col]) => { ball(g, x + 9, y, 9, col, INK3); txt(g, n, x + 22, y + 4, { a: 'left', f: F(11.5), c: INK2 }); x += 70; }); });
      const line = M => `<b>${M[0]}</b> (${M[1]}): ions ${M[6]}; ${M[1] === 'transition' ? 'coloured compounds, catalytic' : 'white compounds, very reactive, soft'}`;
      read.innerHTML = `<span>${line(A)}</span><span>${line(B)}</span><span><b>Catalysts:</b> iron (Haber process), and transition-metal compounds such as V₂O₅ (Contact process).</span>`; }
    sa.addEventListener('change', draw); sb.addEventListener('change', draw); draw();
  }, ['Transition elements', 'The Periodic Table'], ['ci-8-4']);

  /* ============ 8.5 noble gases ============ */
  const NG = [['He', 'Helium', [2], -269, 0.18, 'balloons and airships: very low density and unreactive (not flammable like hydrogen)'], ['Ne', 'Neon', [2, 8], -246, 0.90, 'advertising signs: glows red-orange when a current passes'],
    ['Ar', 'Argon', [2, 8, 8], -186, 1.78, 'filament light bulbs and welding: an unreactive atmosphere stops the hot metal reacting with oxygen'], ['Kr', 'Krypton', [2, 8, 18, 8], -153, 3.75, 'some lasers and lamps'], ['Xe', 'Xenon', [2, 8, 18, 18, 8], -108, 5.89, 'car headlamps and camera flashes']];
  WG.add('noble', function (root) {
    const body = frame(root, 'Why noble gases do not react', 'Every noble gas atom has a full outer shell (8 electrons, or 2 for helium), so it has no tendency to lose, gain or share electrons. They are monatomic gases. Boiling point and density increase down the group.');
    body.innerHTML = `<div class="seg ng-pick" style="margin-bottom:10px">${NG.map((n, i) => `<button type="button" data-v="${i}" class="${i === 2 ? 'is-on' : ''}">${n[0]}</button>`).join('')}</div><div class="fig-split"><canvas></canvas><div class="read"></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 260), read = body.querySelector('.read'); let N = NG[2];
    const lp = loop(c, (dt, t) => { g.clearRect(0, 0, w, h); const cx = w * 0.36, cy = h / 2, sh = N[2], R0 = Math.min(105, h / 2 - 14, w * 0.3) / sh.length;
      ball(g, cx, cy, 12, '#e0413a', INK2); txt(g, N[0], cx, cy + 4, { f: F(11, 700), c: '#fff' });
      sh.forEach((n, k) => { const r = R0 * (k + 1) + 4, outer = k === sh.length - 1; g.strokeStyle = outer ? '#1f8a4c' : 'rgba(10,36,64,.3)'; g.lineWidth = outer ? 2.5 : 1.2; g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.stroke();
        const show = Math.min(n, 18); for (let i = 0; i < show; i++) { const a = i / show * TAU + t * (0.4 / (k + 1)); ball(g, cx + r * Math.cos(a), cy + r * Math.sin(a), 3.8, outer ? '#1f8a4c' : SUN); } });
      txt(g, 'full outer shell', cx, h - 8, { f: F(12, 600), c: '#1f8a4c' });
      const bx = w * 0.86, by0 = h - 30; txt(g, 'b.p. / °C', bx, 18, { f: F(11.5, 600), c: INK3 });
      NG.forEach((n, i) => { const y = by0 - (n[3] + 280) / 190 * (h - 70), x = bx - 40 + i * 20; ball(g, x, y, n === N ? 6 : 4, n === N ? BLUE : INK3); txt(g, n[0], x, by0 + 16, { f: F(10.5), c: INK3 }); });
    });
    function ui() { read.innerHTML = `<span>${N[1]}</span><span class="big">${N[2].join(',')}</span><span>Outer shell full → <b>unreactive</b>, exists as single atoms</span><span>Boiling point ${N[3]} °C · density ${N[4]} g dm⁻³</span><span><b>Use:</b> ${N[5]}</span>`; }
    seg(body.querySelector('.ng-pick'), v => { N = NG[+v]; ui(); lp.poke(); }); ui();
  }, ['Noble gases', 'The Periodic Table'], ['ci-8-5']);

  /* ============ 9.1 properties of metals and non-metals ============ */
  const MAT = [['Copper', 'metal', 1, 1, 1085, 'basic'], ['Aluminium', 'metal', 1, 1, 660, 'amphoteric'], ['Iron', 'metal', 1, 1, 1538, 'basic'], ['Magnesium', 'metal', 1, 1, 650, 'basic'],
    ['Sulfur', 'non-metal', 0, 0, 115, 'acidic'], ['Iodine', 'non-metal', 0, 0, 114, 'acidic'], ['Graphite (carbon)', 'non-metal', 1, 0, 3600, 'acidic']];
  WG.add('metprops', function (root) {
    const body = frame(root, 'Test it: metal or non-metal?', 'Put each element in the circuit, then hit it with a hammer. Metals conduct and bend (malleable); non-metals usually do not conduct and are brittle. Graphite is the exception: a non-metal that conducts.');
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl"><label><span>Element</span><select>${MAT.map((m, i) => `<option value="${i}">${m[0]}</option>`).join('')}</select></label><button type="button" class="btn small" data-hit>🔨 Hit it with a hammer</button><div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 250), sel = body.querySelector('select'), read = body.querySelector('.read'); let M = MAT[0], hit = 0;
    function ui() { read.innerHTML = `<span>${M[0]}</span><span class="big">${M[1]}</span><span><b>Conducts electricity?</b> ${M[2] ? 'Yes – the bulb lights' : 'No'}</span><span><b>Hammer:</b> ${hit ? (M[3] ? 'it flattens (malleable)' : 'it shatters (brittle)') : 'not tested yet'}</span><span>Melting point ${M[4]} °C · its oxide is <b>${M[5]}</b></span>`; }
    const lp = loop(c, (dt, t) => { if (hit && hit < 1) hit = Math.min(1, hit + dt * 1.5); g.clearRect(0, 0, w, h);
      const y = 70, x1 = w * 0.18, x2 = w * 0.82, bx = w / 2; g.strokeStyle = INK2; g.lineWidth = 2.5; g.beginPath(); g.moveTo(x1, y + 90); g.lineTo(x1, y); g.lineTo(bx - 14, y); g.moveTo(bx + 14, y); g.lineTo(x2, y); g.lineTo(x2, y + 90); g.stroke();
      g.fillStyle = INK2; g.fillRect(x1 - 16, y + 90, 32, 8); txt(g, 'cell', x1, y + 116, { f: F(11), c: INK3 });
      if (M[2]) { const gl = g.createRadialGradient(bx, y, 2, bx, y, 40); gl.addColorStop(0, 'rgba(255,214,80,.95)'); gl.addColorStop(1, 'rgba(255,214,80,0)'); g.fillStyle = gl; g.beginPath(); g.arc(bx, y, 40, 0, TAU); g.fill(); }
      ball(g, bx, y, 13, M[2] ? '#ffe38a' : '#eee', INK2);
      const sx = x2 - 50, sy = y + 90, sw = 80; g.strokeStyle = INK2; g.beginPath(); g.moveTo(x2, sy); g.lineTo(sx + sw / 2, sy); g.stroke(); g.beginPath(); g.moveTo(x1, sy); g.lineTo(sx - sw / 2, sy); g.stroke();
      const col = M[1] === 'metal' ? '#b8bec4' : M[0].startsWith('Sulfur') ? '#e3c21c' : M[0].startsWith('Iodine') ? '#3b2a4a' : '#444';
      if (!hit || M[3]) { const f = M[3] ? 1 + hit * 0.6 : 1, th = M[3] ? 14 / (1 + hit * 0.6) : 14; g.fillStyle = col; rr(g, sx - sw * f / 2, sy - th / 2, sw * f, th, 4); g.fill(); }
      else for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; g.fillStyle = col; g.save(); g.translate(sx + Math.cos(a) * hit * 40, sy + Math.sin(a) * hit * 18); g.rotate(a); g.fillRect(-7, -5, 14, 10); g.restore(); }
      if (hit && hit < 0.6) { g.fillStyle = '#6b4a2a'; g.fillRect(sx - 6, sy - 70 + hit * 60, 12, 40); g.fillStyle = INK2; g.fillRect(sx - 22, sy - 78 + hit * 60, 44, 16); }
    });
    sel.addEventListener('change', () => { M = MAT[+sel.value]; hit = 0; ui(); lp.poke(); });
    body.querySelector('[data-hit]').addEventListener('click', () => { hit = 0.01; setTimeout(ui, 600); lp.poke(); }); ui();
  }, ['Metals and non-metals', 'Metals'], ['ci-9-1']);

  /* ============ 9.2 uses of metals ============ */
  const USES = [['Overhead power cables', 'Aluminium', 'Low density (light, so fewer pylons) and a good conductor; resists corrosion. (Steel core for strength.)'],
    ['Aircraft bodies', 'Aluminium', 'Low density and strong (as alloys), and resists corrosion thanks to its oxide layer.'], ['Food and drink cans', 'Aluminium', 'Resists corrosion (oxide layer), low density, non-toxic.'],
    ['Electrical wiring in houses', 'Copper', 'Very good electrical conductor and ductile (can be drawn into wires).'], ['Cooking pans', 'Copper', 'Very good thermal conductor and unreactive. (Aluminium and stainless steel are also used.)']];
  const MP = { Aluminium: [2.7, 0.61, 0.9, 0.4], Copper: [8.96, 1.0, 0.7, 0.5], Iron: [7.87, 0.17, 0.2, 0.6], Gold: [19.3, 0.73, 1.0, 0.2] };
  WG.add('metaluses', function (root) {
    const body = frame(root, 'Match the metal to the job', 'A use needs certain properties. Bars show density, electrical conductivity (copper = 1), resistance to corrosion and cost (higher = dearer).');
    body.innerHTML = `<div class="ctl" style="margin-bottom:10px"><label><span>Use</span><select>${USES.map((u, i) => `<option value="${i}">${u[0]}</option>`).join('')}</select></label></div><canvas></canvas><div class="read" style="margin-top:10px"></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 210), sel = body.querySelector('select'), read = body.querySelector('.read');
    function draw() { const U = USES[+sel.value]; g.clearRect(0, 0, w, h); const props = [['density', 0, 20], ['conductivity', 1, 1], ['corrosion resistance', 2, 1], ['cost', 3, 1]], cw = (w - 20) / Object.keys(MP).length;
      Object.entries(MP).forEach(([m, v], i) => { const x = 10 + i * cw, best = m === U[1]; if (best) { rr(g, x + 2, 4, cw - 4, h - 8, 10); g.fillStyle = 'rgba(31,138,76,.08)'; g.fill(); g.strokeStyle = '#1f8a4c'; g.lineWidth = 2; g.stroke(); }
        txt(g, m + (best ? ' ✓' : ''), x + cw / 2, 24, { f: F(13, 600), c: best ? '#1f8a4c' : INK });
        props.forEach(([p, k, max], j) => { const y = 44 + j * 40, bw = (cw - 24) * Math.min(1, v[k] / max); txt(g, p, x + 12, y, { a: 'left', f: F(10.5), c: INK3 }); g.fillStyle = [BLUE, SUN, '#1f8a4c', '#8e44ad'][j]; rr(g, x + 12, y + 5, Math.max(3, bw), 10, 3); g.fill(); txt(g, k ? '' : v[k] + ' g/cm³', x + 16 + bw, y + 14, { a: 'left', f: F(10), c: INK3 }); }); });
      read.innerHTML = `<span>${U[0]}</span><span class="big">${U[1]}</span><span>${U[2]}</span>`; }
    sel.addEventListener('change', draw); draw();
  }, ['Uses of metals', 'Metals'], ['ci-9-2']);

  /* ============ 9.3 alloys ============ */
  const ALLOYS = { pure: ['Pure metal (e.g. copper)', 0, ''], brass: ['Brass (copper + zinc)', 0.25, 'musical instruments, door fittings: harder than copper, does not corrode'], steel: ['Steel (iron + carbon)', 0.12, 'buildings, car bodies: much stronger than pure iron'], stainless: ['Stainless steel (iron + chromium + nickel)', 0.2, 'cutlery, sinks, chemical plant: hard and resists rusting'] };
  WG.add('alloy', function (root) {
    const body = frame(root, 'Why alloys are harder', 'Push on the top of the metal. In a pure metal the layers of identical atoms slide over each other easily. In an alloy, atoms of a different size distort the layers so they cannot slide as easily.');
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl"><label><span>Material</span><select>${Object.entries(ALLOYS).map(([k, v]) => `<option value="${k}">${v[0]}</option>`).join('')}</select></label><button type="button" class="btn small" data-push>Push → apply a force</button><div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 250), sel = body.querySelector('select'), read = body.querySelector('.read'); let key = 'pure', push = 0, A = [];
    function build() { A = []; const r = 13, cols = Math.floor((w - 60) / (2 * r)), rows = 6, frac = ALLOYS[key][1]; let s = 3;
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { s = (s * 9301 + 49297) % 233280; const odd = frac && s / 233280 < frac; A.push({ x: 30 + r + i * 2 * r, y: h - 30 - r - j * 2 * r, j, odd, big: key === 'steel' ? 0.55 : key === 'brass' ? 1.18 : 1.25 }); } }
    function ui() { const a = ALLOYS[key]; read.innerHTML = `<span>${a[0]}</span><span class="big">${key === 'pure' ? 'Layers slide: soft' : 'Layers blocked: harder'}</span>${a[2] ? `<span><b>Used for:</b> ${a[2]}</span>` : '<span>Pure metals are malleable because their layers slide easily.</span>'}<span>An alloy is a mixture of a metal with other elements.</span>`; }
    const lp = loop(c, dt => { if (push > 0 && push < 1) push = Math.min(1, push + dt * 0.8); g.clearRect(0, 0, w, h); const r = 13, slide = key === 'pure' ? ease(push) * 2 * r * 2 : Math.sin(push * Math.PI) * 4;
      A.forEach(a => { const dx = a.j >= 3 ? slide : 0, rad = a.odd ? r * a.big : r; ball(g, a.x + dx, a.y + (a.odd && a.big < 1 ? 0 : 0), rad - 0.5, a.odd ? (key === 'steel' ? '#333' : key === 'brass' ? '#d7b24a' : '#7aa6c8') : '#c88a52', 'rgba(10,36,64,.35)'); });
      g.strokeStyle = '#c0392b'; g.lineWidth = 3; const ay = h - 30 - r * 2 * 4.5; g.beginPath(); g.moveTo(8, ay); g.lineTo(26, ay); g.stroke(); g.beginPath(); g.moveTo(26, ay); g.lineTo(18, ay - 6); g.lineTo(18, ay + 6); g.closePath(); g.fillStyle = '#c0392b'; g.fill(); txt(g, 'force', 16, ay - 12, { f: F(11, 600), c: '#c0392b' });
      g.setLineDash([5, 4]); g.strokeStyle = 'rgba(192,57,43,.5)'; g.lineWidth = 1.3; g.beginPath(); g.moveTo(20, h - 30 - r * 2 * 3 + r); g.lineTo(w - 10, h - 30 - r * 2 * 3 + r); g.stroke(); g.setLineDash([]); });
    sel.addEventListener('change', () => { key = sel.value; push = 0; build(); ui(); lp.poke(); });
    body.querySelector('[data-push]').addEventListener('click', () => { push = 0.001; lp.poke(); }); build(); ui();
  }, ['Alloys', 'Metals'], ['ci-9-3']);

  /* ============ 9.5 rusting ============ */
  const PROT = { none: ['No protection', 1, ''], paint: ['Paint', 0, 'Barrier: keeps out water and oxygen (fails if scratched).'], oil: ['Oil or grease', 0, 'Barrier, for moving parts.'],
    galv: ['Galvanised (zinc coating)', 0, 'Barrier, and even when scratched zinc is more reactive, so it corrodes instead of iron (sacrificial protection).'], mg: ['Block of magnesium attached', 0, 'Sacrificial protection: Mg is more reactive than Fe, so it loses electrons and corrodes instead (ship hulls, pipelines).'] };
  WG.add('rust', function (root) {
    const body = frame(root, 'What makes iron rust?', 'Rusting needs both water and oxygen: iron + oxygen + water → hydrated iron(III) oxide. Watch three nails over ten days, then try ways of protecting a nail kept in air and water.');
    const did = id('d');
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl"><label for="${did}"><span>Days <b></b></span><input id="${did}" type="range" min="0" max="10" value="0" step="0.1"></label><label><span>Protect tube A</span><select>${Object.entries(PROT).map(([k, v]) => `<option value="${k}">${v[0]}</option>`).join('')}</select></label><div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 270), sl = body.querySelector('input'), out = body.querySelector('label b'), sel = body.querySelector('select'), read = body.querySelector('.read');
    function draw() { const d = +sl.value, P = PROT[sel.value]; out.textContent = d.toFixed(0); g.clearRect(0, 0, w, h);
      const tubes = [['A', 'air + water', 1 * P[1], '#bcdcf5', 0], ['B', 'dry air only', 0, null, 1], ['C', 'water, no air', 0, '#bcdcf5', 2]];
      tubes.forEach(([lab, cond, rust, water, k]) => { const x = w * (0.18 + k * 0.32), top = 30, bh = 170, tw = 44;
        g.strokeStyle = INK2; g.lineWidth = 2; g.beginPath(); g.moveTo(x - tw / 2, top); g.lineTo(x - tw / 2, top + bh - 20); g.arc(x, top + bh - 20, tw / 2, Math.PI, 0, true); g.lineTo(x + tw / 2, top); g.stroke();
        if (water) { g.fillStyle = 'rgba(160,205,240,.55)'; g.fillRect(x - tw / 2 + 2, top + 70, tw - 4, bh - 90); g.beginPath(); g.arc(x, top + bh - 20, tw / 2 - 2, 0, Math.PI); g.fill(); }
        if (k === 2) { g.fillStyle = 'rgba(230,200,90,.8)'; g.fillRect(x - tw / 2 + 2, top + 62, tw - 4, 10); }
        if (k === 1) { g.fillStyle = '#eee'; g.fillRect(x - tw / 2 + 2, top + bh - 40, tw - 4, 22); for (let i = 0; i < 6; i++) ball(g, x - 14 + i * 6, top + bh - 30, 3, '#ddd', '#bbb'); }
        const amt = Math.min(1, rust * d / 6), nx = x, ny0 = top + 24, ny1 = top + bh - 30;
        g.lineWidth = 6; g.strokeStyle = sel.value === 'galv' && k === 0 ? '#aab4bd' : sel.value === 'paint' && k === 0 ? '#2e6fb5' : '#6d6f72'; g.beginPath(); g.moveTo(nx, ny0); g.lineTo(nx, ny1); g.stroke();
        if (sel.value === 'mg' && k === 0) { g.fillStyle = '#c9ccd0'; g.fillRect(nx + 4, ny1 - 30, 10, 18); }
        for (let i = 0; i < 40 * amt; i++) { const yy = ny0 + 10 + ((i * 37) % (ny1 - ny0 - 10)); ball(g, nx + ((i * 13) % 7) - 3, yy, 2.6, `rgba(170,80,30,${0.6 + 0.4 * amt})`); }
        txt(g, lab, x, top - 10, { f: F(14, 700), c: INK }); txt(g, cond, x, top + bh + 18, { f: F(11), c: INK3 }); txt(g, amt > 0.15 ? 'rusts' : 'no rust', x, top + bh + 34, { f: F(12, 600), c: amt > 0.15 ? '#a5501f' : '#1f8a4c' }); });
      read.innerHTML = `<span>Only <b>A</b> can rust: it has water <i>and</i> oxygen.</span><span>B has no water; C has no oxygen.</span>${P[2] ? `<span><b>${P[0]}:</b> ${P[2]}</span>` : '<span>Choose a protection method for tube A.</span>'}`; }
    sl.addEventListener('input', draw); sel.addEventListener('change', draw); draw();
  }, ['Rusting and its prevention', 'Metals'], ['ci-9-5']);

  /* ============ 9.6 blast furnace ============ */
  const BF = [['Bottom: hot air blown in', 0.82, 'C + O₂ → CO₂', 'Coke burns in the hot air: very exothermic, heats the furnace to about 1500 °C.'],
    ['Middle', 0.55, 'CO₂ + C → 2CO', 'Carbon dioxide reacts with more coke to make carbon monoxide, the reducing agent.'],
    ['Upper middle', 0.38, 'Fe₂O₃ + 3CO → 2Fe + 3CO₂', 'Carbon monoxide reduces iron(III) oxide (haematite) to iron, which melts and runs to the bottom.'],
    ['Limestone', 0.65, 'CaCO₃ → CaO + CO₂', 'The heat decomposes limestone into calcium oxide (thermal decomposition).'],
    ['Slag forms', 0.72, 'CaO + SiO₂ → CaSiO₃', 'Basic calcium oxide removes the acidic impurity silicon dioxide (sand) as slag, which floats on the molten iron.']];
  WG.add('furnace', function (root) {
    const body = frame(root, 'The blast furnace', 'Iron ore (haematite, Fe₂O₃), coke (carbon) and limestone go in at the top; hot air is blown in near the bottom. Click a reaction to see where it happens.');
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl"><div class="seg bf-pick" style="flex-direction:column;align-items:stretch;border-radius:14px">${BF.map((b, i) => `<button type="button" data-v="${i}" class="${i ? '' : 'is-on'}" style="text-align:left;height:auto;padding:6px 10px">${b[2]}</button>`).join('')}</div><div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 330), read = body.querySelector('.read'); let k = 0; const D = [], U = [];
    function ui() { const b = BF[k]; read.innerHTML = `<span>${b[0]}</span><span class="big" style="font-size:18px">${b[2]}</span><span>${b[3]}</span>`; }
    const lp = loop(c, (dt, t) => { g.clearRect(0, 0, w, h); const cx = w * 0.45, top = 34, bot = h - 40, wt = 60, wb = 120, wm = 150, my = top + (bot - top) * 0.62;
      const shape = () => { g.beginPath(); g.moveTo(cx - wt / 2, top); g.lineTo(cx - wm / 2, my); g.lineTo(cx - wb / 2, bot); g.lineTo(cx + wb / 2, bot); g.lineTo(cx + wm / 2, my); g.lineTo(cx + wt / 2, top); g.closePath(); };
      const grd = g.createLinearGradient(0, top, 0, bot); grd.addColorStop(0, '#ffe0b8'); grd.addColorStop(1, '#ff7a3a'); shape(); g.fillStyle = grd; g.fill(); g.strokeStyle = INK2; g.lineWidth = 3; g.stroke();
      g.fillStyle = '#c96f2a'; g.fillRect(cx - wb / 2 + 3, bot - 16, wb - 6, 14); g.fillStyle = '#a7a090'; g.fillRect(cx - wb / 2 + 3, bot - 28, wb - 6, 12);
      txt(g, 'molten iron →', cx + wb / 2 + 6, bot - 6, { a: 'left', f: F(11.5, 600), c: '#c96f2a' }); txt(g, 'slag →', cx + wb / 2 + 6, bot - 22, { a: 'left', f: F(11.5, 600), c: '#7d7768' });
      txt(g, '↓ iron ore, coke, limestone', cx, top - 18, { f: F(11.5, 600), c: INK }); txt(g, 'waste gases ↗', cx + wt / 2 + 6, top + 12, { a: 'left', f: F(11), c: INK3 });
      txt(g, 'hot air →', cx - wb / 2 - 4, bot - 38, { a: 'right', f: F(11.5, 600), c: BLUE });
      if (Math.random() < dt * 8) D.push({ x: cx + (Math.random() - .5) * wt * 0.7, y: top + 4, c: ['#333', '#8b3a2a', '#ddd'][Math.random() * 3 | 0] });
      if (Math.random() < dt * 6) U.push({ x: cx + (Math.random() - .5) * 60, y: bot - 40 });
      for (let i = D.length - 1; i >= 0; i--) { const d = D[i]; d.y += 30 * dt; if (d.y > bot - 30) { D.splice(i, 1); continue; } ball(g, d.x, d.y, 3, d.c); }
      for (let i = U.length - 1; i >= 0; i--) { const u = U[i]; u.y -= 45 * dt; u.x += Math.sin(u.y * .05) * .3; if (u.y < top + 6) { U.splice(i, 1); continue; } ball(g, u.x, u.y, 2.2, 'rgba(255,255,255,.8)'); }
      const zy = top + (bot - top) * BF[k][1]; g.strokeStyle = BLUE; g.lineWidth = 2.5; g.setLineDash([6, 4]); g.beginPath(); g.ellipse(cx, zy, 70, 16, 0, 0, TAU); g.stroke(); g.setLineDash([]);
      const lx = w - 8, ly = top + 40; g.font = F(12.5, 600); const tw = g.measureText(BF[k][2]).width + 16; rr(g, lx - tw, ly - 16, tw, 24, 8); g.fillStyle = '#fff'; g.fill(); g.strokeStyle = BLUE; g.lineWidth = 1.5; g.stroke(); txt(g, BF[k][2], lx - 8, ly + 1, { a: 'right', f: F(12.5, 600), c: BLUE }); g.beginPath(); g.moveTo(cx + 70, zy); g.lineTo(lx - tw / 2, ly + 8); g.stroke(); });
    seg(body.querySelector('.bf-pick'), v => { k = +v; ui(); lp.poke(); }); ui();
  }, ['The blast furnace', 'Metals'], ['ci-9-6']);

  /* ============ 10.1 water treatment and the test for water ============ */
  const WT = [['River water', 'Contains twigs and rubbish, sand and soil, tiny clay particles, dissolved salts and microbes.'], ['Screening', 'A mesh removes large objects such as twigs and plastic.'], ['Sedimentation', 'In settling tanks, sand and soil sink to the bottom.'], ['Filtration', 'Beds of sand and gravel trap small insoluble particles.'], ['Chlorination', 'Chlorine kills harmful microbes (bacteria) so the water is safe to drink.'], ['Carbon (optional)', 'Activated carbon removes tastes and smells.']];
  WG.add('watertreat', function (root) {
    const body = frame(root, 'Treating the water supply', 'Step through the stages and watch which particles each one removes. Dissolved salts stay in, which is why tap water is not pure water. Test for water: white anhydrous copper(II) sulfate turns blue; blue cobalt(II) chloride paper turns pink. Pure water boils at 100 °C and melts at 0 °C.');
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl"><div class="seg wt-pick" style="flex-direction:column;align-items:stretch;border-radius:14px">${WT.map((s, i) => `<button type="button" data-v="${i}" class="${i ? '' : 'is-on'}" style="text-align:left">${i}. ${s[0]}</button>`).join('')}</div><div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 260), read = body.querySelector('.read'); let k = 0;
    const kinds = [['twig', 1, '#7a5230', 7], ['sand', 2, '#c9a56a', 4], ['clay', 3, '#9b7b5a', 2.2], ['microbe', 4, '#35a853', 3], ['smell', 5, '#b07ad6', 2.6], ['salt ions', 99, '#3a64d8', 1.8]];
    const P = []; let s = 5; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280; kinds.forEach((kd, j) => { for (let i = 0; i < (j === 0 ? 5 : 16); i++) P.push({ k: j, x: rnd(), y: rnd(), v: rnd() }); });
    function ui() { read.innerHTML = `<span>Stage ${k}</span><span class="big">${WT[k][0]}</span><span>${WT[k][1]}</span>`; }
    const lp = loop(c, (dt, t) => { g.clearRect(0, 0, w, h); rr(g, 10, 16, w - 20, h - 60, 16); g.fillStyle = `rgba(150,200,240,${0.7 - k * 0.08})`; g.fill(); g.strokeStyle = INK2; g.lineWidth = 2; g.stroke();
      P.forEach(p => { const kd = kinds[p.k]; if (kd[1] <= k) return; const x = 24 + p.x * (w - 48) + Math.sin(t * (0.6 + p.v) + p.v * 9) * 6, y = 30 + p.y * (h - 90) + Math.cos(t * 0.8 + p.v * 7) * 4;
        if (p.k === 0) { g.strokeStyle = kd[2]; g.lineWidth = 4; g.beginPath(); g.moveTo(x - 10, y); g.lineTo(x + 10, y + 4); g.stroke(); } else ball(g, x, y, kd[3], kd[2]); });
      let lx = 14; kinds.forEach(kd => { const gone = kd[1] <= k; ball(g, lx + 6, h - 24, 5, gone ? '#ddd' : kd[2]); txt(g, kd[0] + (gone ? ' ✓' : ''), lx + 15, h - 20, { a: 'left', f: F(11, gone ? 400 : 600), c: gone ? INK3 : INK }); lx += Math.min(110, (w - 20) / 6); }); });
    seg(body.querySelector('.wt-pick'), v => { k = +v; ui(); lp.poke(); }); ui();
  }, ['Water treatment', 'Organic chemistry and analysis'], ['ci-10-1']);

  /* ============ 10.2 NPK fertilisers ============ */
  const FERT = [['Ammonium nitrate', 'NH₄NO₃', 80, { N: 28 }], ['Ammonium sulfate', '(NH₄)₂SO₄', 132, { N: 28 }], ['Ammonium phosphate', '(NH₄)₃PO₄', 149, { N: 42, P: 31 }], ['Potassium nitrate', 'KNO₃', 101, { N: 14, K: 39 }], ['Potassium chloride', 'KCl', 74.5, { K: 39 }], ['Urea', 'CO(NH₂)₂', 60, { N: 28 }]];
  WG.add('npk', function (root) {
    const body = frame(root, 'Make an NPK fertiliser', 'Plants need nitrogen (N) for leaves and growth, phosphorus (P) for roots, and potassium (K) for flowers, fruit and resisting disease. Tick compounds to put in the mix; the percentage of each element by mass is worked out from the formula.');
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl"><div class="npk-list" style="display:grid;gap:6px">${FERT.map((f, i) => `<label style="display:flex;gap:8px;align-items:center;font-size:13.5px"><input type="checkbox" value="${i}" ${i === 0 ? 'checked' : ''}> <span>${f[0]}, <b>${f[1]}</b></span></label>`).join('')}</div><div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 260), read = body.querySelector('.read'), boxes = body.querySelectorAll('input');
    let mix = { N: 0, P: 0, K: 0 }, grow = { N: 0, P: 0, K: 0 };
    function calc() { const on = [...boxes].filter(b => b.checked).map(b => FERT[+b.value]); mix = { N: 0, P: 0, K: 0 }; on.forEach(f => { for (const e in f[3]) mix[e] = Math.max(mix[e], 100 * f[3][e] / f[2]); });
      read.innerHTML = on.length ? on.map(f => `<span><b>${f[1]}</b>: ${Object.entries(f[3]).map(([e, m]) => `% ${e} = ${m}/${f[2]} × 100 = <b>${(100 * m / f[2]).toFixed(1)}%</b>`).join('; ')}</span>`).join('') + `<span>${['N', 'P', 'K'].every(e => mix[e] > 0) ? '✓ This mix supplies N, P and K.' : 'Missing: ' + ['N', 'P', 'K'].filter(e => !mix[e]).join(', ')}</span>` : '<span>Tick at least one compound.</span>'; }
    const lp = loop(c, (dt, t) => { for (const e in grow) grow[e] += ((mix[e] > 0 ? 1 : 0) - grow[e]) * dt * 2; g.clearRect(0, 0, w, h);
      const gx = w * 0.32, ground = h - 60; g.fillStyle = '#8a6a4a'; g.fillRect(0, ground, w * 0.64, 60);
      const ht = 60 + grow.N * 100; g.strokeStyle = '#3f8f3a'; g.lineWidth = 5; g.beginPath(); g.moveTo(gx, ground); g.lineTo(gx, ground - ht); g.stroke();
      for (let i = 0; i < 2 + grow.N * 4; i++) { const y = ground - 20 - i * ht / 6, s = i % 2 ? 1 : -1; g.fillStyle = `rgb(${90 - grow.N * 40},${160 + grow.N * 40},70)`; g.beginPath(); g.ellipse(gx + s * 18, y, 18, 7, s * 0.5, 0, TAU); g.fill(); }
      g.strokeStyle = '#e8d9b8'; g.lineWidth = 2; for (let i = 0; i < 3 + grow.P * 7; i++) { g.beginPath(); g.moveTo(gx, ground); g.quadraticCurveTo(gx + (i - 4) * 8, ground + 20, gx + (i - 4) * 12, ground + 16 + grow.P * 34 * ((i % 3) + 1) / 3); g.stroke(); }
      if (grow.K > 0.1) for (let i = 0; i < 3; i++) ball(g, gx + (i - 1) * 16, ground - ht - 6 + Math.abs(i - 1) * 8, 7 * grow.K, '#e84a5f', '#a3283a');
      const bx = w * 0.72, bw = (w - bx - 16) / 3; ['N', 'P', 'K'].forEach((e, i) => { const v = mix[e], bh = (h - 70) * Math.min(1, v / 50), x = bx + i * bw; g.fillStyle = [BLUE, '#e0a72a', '#8e44ad'][i]; rr(g, x + 4, h - 30 - bh, bw - 8, Math.max(2, bh), 4); g.fill(); txt(g, e, x + bw / 2, h - 12, { f: F(13, 700), c: INK }); txt(g, v ? v.toFixed(0) + '%' : '0', x + bw / 2, h - 36 - bh, { f: F(11), c: INK2 }); }); });
    boxes.forEach(b => b.addEventListener('change', () => { calc(); lp.poke(); })); calc();
  }, ['NPK fertilisers', 'Quantities and energy'], ['ci-10-2']);

  /* ============ 10.3 greenhouse effect and pollutants ============ */
  const POL = [['Carbon monoxide, CO', 'incomplete combustion of carbon-containing fuels', 'toxic: stops blood carrying oxygen'], ['Sulfur dioxide, SO₂', 'burning fossil fuels that contain sulfur', 'acid rain'], ['Oxides of nitrogen, NOx', 'car engines (N₂ + O₂ react at high temperature)', 'acid rain, photochemical smog, breathing problems'], ['Particulates (soot)', 'incomplete combustion (diesel engines)', 'breathing problems, cancer'], ['Methane, CH₄', 'decomposition of vegetation, cattle digestion, landfill', 'greenhouse gas: climate change'], ['Carbon dioxide, CO₂', 'complete combustion of fuels', 'greenhouse gas: climate change']];
  WG.add('greenhouse', function (root) {
    const body = frame(root, 'Greenhouse gases and pollutants', 'Sunlight (mostly short-wavelength) passes through the air and warms the Earth. The Earth gives off infrared; greenhouse gases (CO₂, CH₄) absorb some and re-emit it back down, warming the surface. More greenhouse gas → more warming.');
    const cid = id('c'), mid = id('m');
    body.innerHTML = `<div class="ctl" style="margin-bottom:8px">${segHTML([['gh', 'Greenhouse effect'], ['pol', 'Air pollutants']], 'gh')}</div><div class="gh-a fig-split"><canvas></canvas><div class="ctl"><label for="${cid}"><span>CO₂ <b></b></span><input id="${cid}" type="range" min="280" max="1000" value="420"></label><label for="${mid}"><span>CH₄ <b></b></span><input id="${mid}" type="range" min="0.7" max="4" step="0.1" value="1.9"></label><div class="read"></div></div></div><div class="gh-b" hidden></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 260), [sc, sm] = body.querySelectorAll('input[type=range]'), [oc, om] = body.querySelectorAll('.gh-a label b'), read = body.querySelector('.gh-a .read'), A = body.querySelector('.gh-a'), Bx = body.querySelector('.gh-b');
    Bx.innerHTML = `<div class="dl">${POL.map(p => `<div><dt><b>${p[0]}</b></dt><dd>Source: ${p[1]}. Effect: ${p[2]}.</dd></div>`).join('')}</div><p class="sub" style="margin-top:8px">Clean, dry air: about 78% nitrogen, 21% oxygen, and small amounts of argon, carbon dioxide and other gases. Catalytic converters change CO and NOx into CO₂ and N₂: 2CO + 2NO → 2CO₂ + N₂.</p>`;
    seg(body.querySelector('.seg'), v => { A.hidden = v !== 'gh'; Bx.hidden = v === 'gh'; });
    const R = []; const temp = () => 14 + 3 * Math.log2(+sc.value / 280) * 1.1 + (+sm.value - 0.7) * 0.25;
    function ui() { oc.textContent = sc.value + ' ppm'; om.textContent = (+sm.value).toFixed(1) + ' ppm'; read.innerHTML = `<span>Average surface temperature</span><span class="big">${temp().toFixed(1)} °C</span><span>Pre-industrial CO₂ was about 280 ppm; today it is above 420 ppm.</span><span><b>Reduce it:</b> less fossil fuel, renewable energy, planting trees, less meat and landfill (methane).</span>`; }
    const lp = loop(c, dt => { const gh = (+sc.value - 280) / 720 * 0.5 + (+sm.value - 0.7) / 3.3 * 0.25 + 0.25; g.clearRect(0, 0, w, h);
      const sky = g.createLinearGradient(0, 0, 0, h); sky.addColorStop(0, '#0d1b33'); sky.addColorStop(1, '#4a78b5'); g.fillStyle = sky; g.fillRect(0, 0, w, h);
      g.fillStyle = `rgba(200,220,255,${0.08 + gh * 0.3})`; g.fillRect(0, 60, w, 50); txt(g, 'greenhouse gases', w - 8, 76, { a: 'right', f: F(11), c: '#dfe8ff' });
      const tC = temp(); g.fillStyle = `rgb(${60 + (tC - 14) * 40},${150 - (tC - 14) * 15},90)`; g.fillRect(0, h - 40, w, 40);
      ball(g, 30, 22, 14, '#ffd34d');
      if (Math.random() < dt * 5) R.push({ k: 's', x: 40 + Math.random() * (w - 80), y: 20, vy: 160 });
      for (let i = R.length - 1; i >= 0; i--) { const r = R[i]; r.y += r.vy * dt;
        if (r.k === 's') { g.strokeStyle = '#ffd34d'; g.lineWidth = 2; g.beginPath(); g.moveTo(r.x, r.y - 14); g.lineTo(r.x, r.y); g.stroke(); if (r.y > h - 40) { r.k = 'ir'; r.vy = -90; } }
        else { g.strokeStyle = '#ff6b5a'; g.lineWidth = 2; g.beginPath(); for (let j = 0; j < 14; j++) g.lineTo(r.x + Math.sin((r.y + j) * 0.6) * 4, r.y + j); g.stroke();
          if (r.vy < 0 && r.y < 110 && r.y > 60 && !r.tried) { r.tried = 1; if (Math.random() < gh) { r.vy = 90; r.back = 1; } }
          if (r.y > h - 40 && r.back) R.splice(i, 1); else if (r.y < -20) R.splice(i, 1); } }
      txt(g, 'sunlight ↓', 60, h - 50, { a: 'left', f: F(11, 600), c: '#ffd34d' }); txt(g, 'infrared ↑ (some re-emitted ↓)', w - 8, h - 50, { a: 'right', f: F(11, 600), c: '#ff8b7d' }); });
    sc.addEventListener('input', ui); sm.addEventListener('input', ui); ui();
  }, ['Greenhouse gases and pollutants', 'Organic chemistry and analysis'], ['ci-10-3']);

  /* ============ 11.4 alkanes: substitution with chlorine ============ */
  WG.add('substitution', function (root) {
    const body = frame(root, 'Methane + chlorine: substitution', 'Alkanes are generally unreactive, but in ultraviolet light chlorine replaces the hydrogen atoms one at a time. Each step also makes hydrogen chloride. Methane also burns: CH₄ + 2O₂ → CO₂ + 2H₂O.');
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl">${segHTML([['dark', 'In the dark'], ['uv', 'UV light on']], 'dark')}<button type="button" class="btn small" data-add>Add Cl₂</button><button type="button" class="btn small ghost" data-reset>Start again</button><div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 240), read = body.querySelector('.read'); let uv = false, n = 0, flash = 0, msg = '';
    const NAMES2 = ['methane, CH₄', 'chloromethane, CH₃Cl', 'dichloromethane, CH₂Cl₂', 'trichloromethane, CHCl₃', 'tetrachloromethane, CCl₄'];
    const F2 = ['CH4', 'CH3Cl', 'CH2Cl2', 'CHCl3', 'CCl4'];
    function ui() { read.innerHTML = `<span>Now in the flask</span><span class="big" style="font-size:18px">${NAMES2[n]}</span>${msg ? `<span><b>${msg}</b></span>` : ''}<span>${uv ? 'UV light provides the energy to start the reaction.' : 'Without UV light there is no reaction.'}</span>`; }
    const lp = loop(c, (dt, t) => { flash = Math.max(0, flash - dt); g.clearRect(0, 0, w, h); if (uv) { g.fillStyle = 'rgba(150,90,255,.1)'; g.fillRect(0, 0, w, h); txt(g, 'UV', 20, 24, { f: F(14, 700), c: '#7c4dff' }); }
      const cx = w * 0.4, cy = h / 2, L = 56, pos = [[0, -L], [L, 0], [0, L], [-L, 0]];
      pos.forEach(([dx, dy], i) => { g.strokeStyle = INK2; g.lineWidth = 3; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + dx * 0.8, cy + dy * 0.8); g.stroke(); atom(g, i < n ? 'Cl' : 'H', cx + dx, cy + dy, i < n ? 1.6 : 1.8); });
      atom(g, 'C', cx, cy, 1.8);
      for (let i = 0; i < n; i++) { const x = w * 0.78, y = 40 + i * 44; atom(g, 'H', x - 9, y, 1.3); atom(g, 'Cl', x + 9, y, 1.3); }
      if (n) txt(g, 'HCl made', w * 0.78, h - 12, { f: F(11.5, 600), c: INK3 });
      if (flash > 0) { g.fillStyle = `rgba(255,255,255,${flash})`; g.fillRect(0, 0, w, h); } });
    seg(body.querySelector('.seg'), v => { uv = v === 'uv'; msg = ''; ui(); lp.poke(); });
    body.querySelector('[data-add]').addEventListener('click', () => { if (!uv) msg = 'No reaction: switch on the UV light.'; else if (n >= 4) msg = 'All four H atoms have been replaced.'; else { msg = `${F2[n].replace(/(\d)/g, d => '₀₁₂₃₄₅₆₇₈₉'[d])} + Cl₂ → ${F2[n + 1].replace(/(\d)/g, d => '₀₁₂₃₄₅₆₇₈₉'[d])} + HCl`; n++; flash = 0.6; } ui(); lp.poke(); });
    body.querySelector('[data-reset]').addEventListener('click', () => { n = 0; msg = ''; ui(); lp.poke(); }); ui();
  }, ['Substitution of alkanes', 'Organic chemistry and analysis'], ['ci-11-4']);

  /* ============ 11.6 two ways to make ethanol ============ */
  WG.add('ethanol', function (root) {
    const body = frame(root, 'Making ethanol: fermentation or hydration?', 'Fermentation: yeast turns glucose into ethanol and carbon dioxide, at 25–35 °C with yeast and no oxygen. Hydration: ethene + steam at 300 °C and 6000 kPa (60 atm), with an acid catalyst.');
    const tid = id('t');
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl"><label for="${tid}"><span>Fermentation temperature <b></b></span><input id="${tid}" type="range" min="5" max="60" value="32"></label><label style="display:flex;gap:8px;align-items:center"><input type="checkbox" data-air> <span>Let air (oxygen) in</span></label><div class="read"></div></div></div>
      <div class="dl" style="margin-top:12px"><div><dt><b>Fermentation</b></dt><dd>C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂ · slow, batch process · impure (about 15%), needs distilling · renewable raw material (sugar)</dd></div><div><dt><b>Hydration of ethene</b></dt><dd>C₂H₄ + H₂O → C₂H₅OH · fast, continuous · pure product · raw material from crude oil (non-renewable)</dd></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 230), sl = body.querySelector('input[type=range]'), out = body.querySelector('label b'), air = body.querySelector('[data-air]'), read = body.querySelector('.read');
    const rate = T => T > 45 ? 0 : Math.max(0, Math.exp(-Math.pow((T - 34) / 9, 2)) * (T > 40 ? (45 - T) / 5 : 1));
    const B = [];
    function ui() { const T = +sl.value, r = rate(T), a = air.checked; out.textContent = T + ' °C'; read.innerHTML = `<span>Rate of fermentation</span><span class="big">${a ? 'stops' : r < 0.05 ? (T > 40 ? 'stops' : 'very slow') : r > 0.8 ? 'fast' : 'moderate'}</span><span>${a ? 'With oxygen, yeast respires aerobically: it makes CO₂ and water, not ethanol.' : T > 40 ? 'Above about 40 °C the enzymes in yeast are denatured.' : T < 20 ? 'Too cold: the enzymes work slowly.' : 'Near the best temperature for yeast enzymes.'}</span>`; }
    const lp = loop(c, dt => { const T = +sl.value, r = air.checked ? 0 : rate(T); g.clearRect(0, 0, w, h);
      const fx = w * 0.25, fy = h * 0.62; g.fillStyle = 'rgba(240,210,140,.6)'; g.beginPath(); g.ellipse(fx, fy, 60, 50, 0, 0, Math.PI); g.lineTo(fx - 60, fy - 20); g.lineTo(fx + 60, fy - 20); g.closePath(); g.fill();
      g.strokeStyle = INK2; g.lineWidth = 2; g.beginPath(); g.moveTo(fx - 14, fy - 90); g.lineTo(fx - 14, fy - 46); g.quadraticCurveTo(fx - 70, fy - 30, fx - 60, fy + 10); g.quadraticCurveTo(fx, fy + 70, fx + 60, fy + 10); g.quadraticCurveTo(fx + 70, fy - 30, fx + 14, fy - 46); g.lineTo(fx + 14, fy - 90); g.stroke();
      txt(g, 'glucose + yeast', fx, fy + 66, { f: F(11), c: INK3 }); if (Math.random() < dt * 30 * r) B.push({ x: fx + (Math.random() - .5) * 80, y: fy + 20 });
      for (let i = B.length - 1; i >= 0; i--) { const b = B[i]; b.y -= 50 * dt; if (b.y < fy - 85) { B.splice(i, 1); continue; } ball(g, b.x * 0.4 + fx * 0.6 + (b.y < fy - 40 ? 0 : 0), b.y, 2.5, 'rgba(255,255,255,.9)', 'rgba(10,36,64,.3)'); }
      const gx = w * 0.55, gw = w * 0.4, gy = 20, gh = h - 50; g.strokeStyle = LINE; g.strokeRect(gx, gy, gw, gh); g.beginPath(); g.strokeStyle = '#1f8a4c'; g.lineWidth = 2.5;
      for (let T2 = 5; T2 <= 60; T2++) { const x = gx + (T2 - 5) / 55 * gw, y = gy + gh - rate(T2) * (gh - 10); T2 === 5 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke();
      const mx = gx + (T - 5) / 55 * gw, my = gy + gh - r * (gh - 10); ball(g, mx, my, 5, '#c0392b'); txt(g, 'rate', gx + 4, gy + 12, { a: 'left', f: F(11), c: INK3 }); txt(g, 'temperature', gx + gw, gy + gh + 14, { a: 'right', f: F(11), c: INK3 }); });
    sl.addEventListener('input', ui); air.addEventListener('change', ui); ui();
  }, ['Making ethanol', 'Organic chemistry and analysis'], ['ci-11-6']);

  /* ============ 11.8 polymers ============ */
  const MONO = { ethene: ['ethene', 'poly(ethene)', ['H', 'H', 'H', 'H'], 'plastic bags, bottles'], propene: ['propene', 'poly(propene)', ['H', 'CH₃', 'H', 'H'], 'crates, ropes'], chloroethene: ['chloroethene', 'poly(chloroethene), PVC', ['H', 'Cl', 'H', 'H'], 'window frames, pipes, cable insulation'], tfe: ['tetrafluoroethene', 'PTFE', ['F', 'F', 'F', 'F'], 'non-stick pans'] };
  WG.add('polymer', function (root) {
    const body = frame(root, 'Building polymers', 'Addition polymerisation: the C=C double bond in each monomer opens and the monomers join into a long chain; nothing else is made. Condensation polymerisation: monomers with two functional groups join and a small molecule (water) is given off each time, as in nylon (a polyamide), PET (a polyester) and proteins (from amino acids).');
    body.innerHTML = `<div class="ctl" style="margin-bottom:8px">${segHTML([['add', 'Addition'], ['cond', 'Condensation']], 'add')}</div><div class="fig-split"><canvas></canvas><div class="ctl"><label class="mono"><span>Monomer</span><select>${Object.entries(MONO).map(([k, v]) => `<option value="${k}">${v[0]}</option>`).join('')}</select></label><label class="cond" hidden><span>Polymer</span><select><option value="nylon">Nylon (polyamide)</option><option value="pet">PET (polyester)</option><option value="protein">Protein (from amino acids)</option></select></label><button type="button" class="btn small" data-go>▶ Polymerise</button><div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 240), [sm, scnd] = body.querySelectorAll('select'), read = body.querySelector('.read'); let mode = 'add', T = 0;
    function ui() { if (mode === 'add') { const M = MONO[sm.value]; read.innerHTML = `<span>${M[0]} → <b>${M[1]}</b></span><span>n monomers → 1 long chain; the repeat unit is shown in brackets with n.</span><span><b>Used for:</b> ${M[3]}</span><span>Non-biodegradable: plastic waste lasts for centuries in landfill and the oceans; burning can release toxic gases.</span>`; }
      else { const k = scnd.value; read.innerHTML = { nylon: '<span><b>Nylon</b>: a dicarboxylic acid + a diamine → polyamide + water. Link: amide, –CONH–.</span>', pet: '<span><b>PET</b>: a dicarboxylic acid + a diol → polyester + water. Link: ester, –COO–. PET can be hydrolysed back to monomers and recycled.</span>', protein: '<span><b>Proteins</b> are natural polyamides made from amino acids, joined by amide (peptide) links; water is given off.</span>' }[k]; } }
    const lp = loop(c, dt => { T = Math.min(1, T + dt / 3); g.clearRect(0, 0, w, h); const t = ease(T);
      if (mode === 'add') { const M = MONO[sm.value], n = w < 420 ? 3 : 4, cc = 34, gap = lerp(cc + 70, cc + 34, t), x0 = w / 2 - (gap * (n - 1)) / 2 - cc / 2, y = h / 2 - 6;
        const lab = (v, x, yy) => { if (v === 'CH₃') txt(g, 'CH₃', x, yy + 4, { f: F(12, 600), c: INK }); else atom(g, v, x, yy, 1.1); };
        for (let i = 0; i < n; i++) { const a = x0 + i * gap, b = a + cc; g.strokeStyle = INK; g.lineWidth = 2.5;
          g.beginPath(); g.moveTo(a, y - (t < 0.5 ? 4 : 0)); g.lineTo(b, y - (t < 0.5 ? 4 : 0)); g.stroke();
          if (t < 0.5) { g.globalAlpha = 1 - t * 2; g.beginPath(); g.moveTo(a, y + 4); g.lineTo(b, y + 4); g.stroke(); g.globalAlpha = 1; }
          if (i < n - 1) { g.globalAlpha = Math.min(1, t * 1.6); g.setLineDash(t < 1 ? [4, 3] : []); g.beginPath(); g.moveTo(b, y); g.lineTo(x0 + (i + 1) * gap, y); g.stroke(); g.setLineDash([]); g.globalAlpha = 1; }
          [a, b].forEach((x, j) => { g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y - 28); g.moveTo(x, y); g.lineTo(x, y + 28); g.stroke(); lab(M[2][j * 2], x, y - 36); lab(M[2][j * 2 + 1], x, y + 36); atom(g, 'C', x, y, 1.25); }); }
        if (t < 1) txt(g, 'n monomers: the C=C double bonds open…', w / 2, h - 12, { f: F(12, 600), c: INK3 });
        else { const L = x0 - 14, R = x0 + cc + 14, xe = x0 + (n - 1) * gap + cc; g.strokeStyle = INK; g.lineWidth = 2.5; g.beginPath(); g.moveTo(x0 - 26, y); g.lineTo(x0, y); g.moveTo(xe, y); g.lineTo(xe + 22, y); g.stroke(); g.setLineDash([3, 4]); g.beginPath(); g.moveTo(xe + 22, y); g.lineTo(xe + 40, y); g.stroke(); g.setLineDash([]); g.strokeStyle = BLUE; g.lineWidth = 2; [[L, 1], [R, -1]].forEach(([x, d]) => { g.beginPath(); g.moveTo(x + 7 * d, y - 52); g.lineTo(x, y - 52); g.lineTo(x, y + 52); g.lineTo(x + 7 * d, y + 52); g.stroke(); });
          txt(g, 'n', R + 6, y + 58, { a: 'left', f: F(14, 700), c: BLUE }); txt(g, 'repeat unit', (L + R) / 2, h - 12, { f: F(12, 600), c: BLUE }); txt(g, '…a long chain, nothing else made', x0 + gap * (n - 1) / 2 + 30, h - 12, { a: 'left', f: F(11.5), c: INK3 }); } }
      else { const n = 4, gap = lerp(100, 66, t), x0 = w / 2 - gap * (n - 1) / 2, y = h / 2 - 10, k = scnd.value;
        for (let i = 0; i < n; i++) { const x = x0 + i * gap, A = i % 2 === 0 || k === 'protein'; rr(g, x - 22, y - 14, 44, 28, 8); g.fillStyle = A ? '#cfe0ff' : '#ffe2c4'; g.fill(); g.strokeStyle = INK2; g.lineWidth = 1.5; g.stroke();
          txt(g, k === 'protein' ? 'amino acid' : A ? 'acid' : k === 'nylon' ? 'diamine' : 'diol', x, y + 4, { f: F(10.5, 600), c: INK }); if (i < n - 1) { g.globalAlpha = t; txt(g, k === 'pet' ? '–COO–' : '–CONH–', x + gap / 2, y - 20, { f: F(10.5, 600), c: BLUE }); g.strokeStyle = BLUE; g.beginPath(); g.moveTo(x + 22, y); g.lineTo(x + gap - 22, y); g.stroke(); g.globalAlpha = 1;
            const wy = y + 30 + t * 50; if (t > 0.1) { atom(g, 'O', x + gap / 2, wy, 1); atom(g, 'H', x + gap / 2 - 9, wy + 6, 0.8); atom(g, 'H', x + gap / 2 + 9, wy + 6, 0.8); } } }
        if (t > 0.3) txt(g, 'H₂O given off at every link', w / 2, h - 10, { f: F(12, 600), c: '#e0413a' }); } });
    seg(body.querySelector('.seg'), v => { mode = v; body.querySelector('.mono').hidden = v !== 'add'; body.querySelector('.cond').hidden = v === 'add'; T = 0; ui(); lp.poke(); });
    sm.addEventListener('change', () => { T = 0; ui(); lp.poke(); }); scnd.addEventListener('change', () => { T = 0; ui(); lp.poke(); });
    body.querySelector('[data-go]').addEventListener('click', () => { T = 0; lp.poke(); }); ui();
  }, ['Addition and condensation polymers', 'Organic chemistry and analysis'], ['ci-11-8']);

  /* ============ 12.1 reading apparatus ============ */
  const APP = { cyl: ['Measuring cylinder (100 cm³)', 0, 100, 1, 0.5, 'cm³'], bur: ['Burette', 0, 50, 0.1, 0.05, 'cm³'], syr: ['Gas syringe (100 cm³)', 0, 100, 1, 0.5, 'cm³'], th: ['Thermometer', -10, 110, 1, 0.5, '°C'] };
  WG.add('measure', function (root) {
    const body = frame(root, 'Read the scale', 'Read liquids at eye level from the bottom of the meniscus. A burette is read from the top down and recorded to the nearest 0.05 cm³. Pick the apparatus with the right precision: a burette or pipette for accurate volumes of liquid, a gas syringe for gas, a measuring cylinder for rough volumes.');
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl"><label><span>Apparatus</span><select>${Object.entries(APP).map(([k, v]) => `<option value="${k}">${v[0]}</option>`).join('')}</select></label><label><span>Your reading</span><input type="text" inputmode="decimal" placeholder="e.g. 23.45"></label><div style="display:flex;gap:6px"><button type="button" class="btn small" data-chk>Check</button><button type="button" class="btn small ghost" data-new>New reading</button></div><div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 280), sel = body.querySelector('select'), inp = body.querySelector('input'), read = body.querySelector('.read'); let A, val;
    function fresh() { A = APP[sel.value]; const steps = Math.round((A[2] - A[1]) / A[4]); val = A[1] + A[4] * Math.round((0.15 + Math.random() * 0.7) * steps); inp.value = ''; read.innerHTML = `<span>Read the ${A[0].toLowerCase()} to the nearest ${A[4]} ${A[5]}.</span>`; draw(); }
    function draw() { g.clearRect(0, 0, w, h); const span = A[0].startsWith('Burette') ? 3 : 20, lo = Math.max(A[1], val - span / 2), hi = lo + span, x = w * 0.45, top = 20, bot = h - 20, bw = 70, yOf = v => A[0].startsWith('Burette') ? top + (v - lo) / span * (bot - top) : bot - (v - lo) / span * (bot - top);
      if (sel.value === 'th') { g.fillStyle = '#fff'; rr(g, x - 14, top, 28, bot - top, 14); g.fill(); g.strokeStyle = INK2; g.stroke(); g.fillStyle = '#d23b3b'; g.fillRect(x - 4, yOf(val), 8, bot - yOf(val)); }
      else { g.fillStyle = 'rgba(150,200,240,.6)'; const ly = yOf(val); if (A[0].startsWith('Burette')) g.fillRect(x - bw / 2, ly, bw, bot - ly); else if (sel.value === 'syr') { g.fillStyle = 'rgba(220,220,220,.6)'; g.fillRect(x - bw / 2, ly, bw, bot - ly); } else g.fillRect(x - bw / 2, ly, bw, bot - ly);
        g.strokeStyle = 'rgba(60,110,170,.9)'; g.lineWidth = 2; g.beginPath(); g.moveTo(x - bw / 2, ly - 7); g.quadraticCurveTo(x, ly + 7, x + bw / 2, ly - 7); g.stroke(); g.strokeStyle = INK2; g.lineWidth = 2; g.strokeRect(x - bw / 2, top - 10, bw, bot - top + 20); }
      const minor = A[3] / (A[0].startsWith('Burette') ? 1 : 1); for (let v = Math.ceil(lo / minor) * minor; v <= hi + 1e-9; v += minor) { const y = yOf(v), major = Math.abs(v / (minor * 10) - Math.round(v / (minor * 10))) < 1e-6, mid = Math.abs(v / (minor * 5) - Math.round(v / (minor * 5))) < 1e-6;
        g.strokeStyle = INK; g.lineWidth = 1; g.beginPath(); g.moveTo(x + bw / 2, y); g.lineTo(x + bw / 2 + (major ? 24 : mid ? 16 : 9), y); g.stroke(); if (major) txt(g, +v.toFixed(2), x + bw / 2 + 28, y + 4, { a: 'left', f: F(12, 600), c: INK }); }
      txt(g, 'eye level →', x - bw / 2 - 8, yOf(val) + 4, { a: 'right', f: F(11), c: INK3 }); }
    body.querySelector('[data-chk]').addEventListener('click', () => { const v = parseFloat(inp.value); if (isNaN(v)) { read.innerHTML = '<span>Type a number first.</span>'; return; } const ok = Math.abs(v - val) < A[4] / 2 + 1e-9;
      read.innerHTML = ok ? `<span class="big" style="color:#1f8a4c">Correct ✓</span><span>${val.toFixed(A[4] < 0.1 ? 2 : 1)} ${A[5]}</span>` : `<span class="big" style="color:#c0392b">Not quite</span><span>The reading is <b>${val.toFixed(A[4] < 0.1 ? 2 : 1)} ${A[5]}</b>.${A[0].startsWith('Burette') ? ' Remember: burette numbers increase downwards.' : ''}</span>`; });
    body.querySelector('[data-new]').addEventListener('click', fresh); sel.addEventListener('change', fresh); fresh();
  }, ['Reading measuring apparatus', 'Organic chemistry and analysis'], ['ci-12-1']);

  /* ============ 12.4 separation and purity ============ */
  const SEP = [['Sand + salt', 'Dissolve, filter, then evaporate/crystallise', 'Salt dissolves in water, sand does not: filtering leaves sand as the residue and salt in the filtrate.'],
    ['Salt water → pure water', 'Simple distillation', 'Water boils off, is condensed in a Liebig condenser and collected; the salt stays behind.'], ['Ethanol + water', 'Fractional distillation', 'The liquids have different boiling points (78 °C and 100 °C) and mix completely, so a fractionating column is needed.'],
    ['Dyes in ink', 'Paper chromatography', 'The dyes have different solubilities in the solvent and different attraction to the paper, so they move different distances.'], ['Copper(II) sulfate from its solution', 'Crystallisation', 'Heat to the point of crystallisation, then cool: crystals form; filter and dry them.'], ['Iron filings + sulfur', 'Magnet', 'Iron is magnetic, sulfur is not. (Once heated to iron sulfide, a magnet no longer works: it is a compound.)']];
  WG.add('separate', function (root) {
    const body = frame(root, 'Separation and purity', 'Choose a mixture to see the method and why it works. In the purity tab, compare melting: a pure substance melts at one sharp temperature; an impure one melts lower and over a range.');
    body.innerHTML = `<div class="ctl" style="margin-bottom:8px">${segHTML([['sep', 'Which method?'], ['pur', 'Is it pure?']], 'sep')}</div><div class="sp-a"><div class="ctl" style="margin-bottom:8px"><label><span>Mixture</span><select>${SEP.map((s, i) => `<option value="${i}">${s[0]}</option>`).join('')}</select></label></div><div class="read"></div></div><div class="sp-b" hidden><canvas></canvas><p class="sub">Pure: water melts at exactly 0 °C and boils at 100 °C. Impurities (such as salt) lower the melting point and raise the boiling point.</p></div>`;
    const a = body.querySelector('.sp-a'), b = body.querySelector('.sp-b'), sel = body.querySelector('select'), read = a.querySelector('.read'); let lp = null;
    const ui = () => { const S = SEP[+sel.value]; read.innerHTML = `<span>${S[0]}</span><span class="big">${S[1]}</span><span>${S[2]}</span>`; };
    sel.addEventListener('change', ui); ui();
    seg(body.querySelector('.seg'), v => { a.hidden = v !== 'sep'; b.hidden = v === 'sep'; if (v === 'pur' && !lp) { const c = b.querySelector('canvas'), { g, w, h } = cv(c, 230); lp = loop(c, () => { g.clearRect(0, 0, w, h); const x0 = 46, y0 = h - 30, gw = w - 70, gh = h - 50;
      g.strokeStyle = INK2; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x0, 10); g.lineTo(x0, y0); g.lineTo(x0 + gw, y0); g.stroke(); txt(g, 'time (heating) →', x0 + gw, y0 + 20, { a: 'right', f: F(11), c: INK3 }); txt(g, 'T / °C', x0 - 6, 14, { a: 'right', f: F(11), c: INK3 });
      const Y = T => y0 - (T + 20) / 60 * gh; g.setLineDash([3, 3]); g.strokeStyle = LINE; [0].forEach(T => { g.beginPath(); g.moveTo(x0, Y(T)); g.lineTo(x0 + gw, Y(T)); g.stroke(); txt(g, T + ' °C', x0 - 6, Y(T) + 4, { a: 'right', f: F(11), c: INK3 }); }); g.setLineDash([]);
      g.strokeStyle = BLUE; g.lineWidth = 2.5; g.beginPath(); g.moveTo(x0, Y(-18)); g.lineTo(x0 + gw * 0.3, Y(0)); g.lineTo(x0 + gw * 0.6, Y(0)); g.lineTo(x0 + gw, Y(30)); g.stroke(); txt(g, 'pure: sharp, at 0 °C', x0 + gw * 0.45, Y(0) - 8, { f: F(11.5, 600), c: BLUE });
      g.strokeStyle = '#c0392b'; g.beginPath(); g.moveTo(x0, Y(-20)); g.lineTo(x0 + gw * 0.3, Y(-6)); g.lineTo(x0 + gw * 0.62, Y(-2)); g.lineTo(x0 + gw, Y(26)); g.stroke(); txt(g, 'impure: lower, over a range', x0 + gw * 0.47, Y(-4) + 18, { f: F(11.5, 600), c: '#c0392b' }); }); } });
  }, ['Separation and purity', 'Organic chemistry and analysis'], ['ci-12-4']);

  /* ============ Chem Lab experiment cards ============ */
  const LAB = {
    titr: ['Acid–alkali titration (HCl and NaOH)', 'The burette, flask and phenolphthalein are set up; the NaOH is run in to the end point.', ['ci-12-2', 'ci-7-3', 'ci-7-1']],
    salt: ['Making copper(II) sulfate from copper(II) oxide', 'Excess CuO added to warm dilute sulfuric acid: the solution turns blue.', ['ci-7-3']],
    co2: ['Acid + carbonate: testing for carbon dioxide', 'Marble chips and hydrochloric acid; the gas turns limewater milky.', ['ci-7-1', 'ci-12-5']],
    thio: ['Rate: sodium thiosulfate and acid', 'The “disappearing cross”: sulfur makes the solution cloudy.', ['ci-6-2']],
    mgsyr: ['Rate: magnesium + acid into a gas syringe', 'Collect the hydrogen and read the gas syringe over time.', ['ci-6-2']],
    h2o2: ['Catalyst: decomposition of hydrogen peroxide', 'MnO₂ makes oxygen quickly; a glowing splint relights.', ['ci-6-2']],
    cuco3: ['Thermal decomposition of copper(II) carbonate', 'Green → black, and the gas turns limewater milky.', ['ci-6-1']],
    neutT: ['Temperature rise in neutralisation', 'HCl + NaOH in a polystyrene cup with a thermometer.', ['ci-5-1']],
    elcu: ['Electrolysis of copper(II) sulfate', 'Copper on the cathode, oxygen at the anode.', ['ci-4-1']],
    brine: ['Electrolysis of concentrated sodium chloride', 'Hydrogen and chlorine; chlorine bleaches damp litmus.', ['ci-4-1']],
    pbbr: ['Electrolysis of molten lead(II) bromide', 'Only conducts once molten: lead and bromine form.', ['ci-4-1', 'ci-2-4']],
    react: ['Metals in dilute acid', 'Mg, Zn, Fe and Cu side by side.', ['ci-9-4', 'ci-9-1']],
    disp: ['Displacement: zinc and magnesium in copper(II) sulfate', 'A more reactive metal displaces copper.', ['ci-9-4', 'ci-6-4']],
    g1: ['Group I metals with water', 'Lithium, sodium and potassium in water with universal indicator.', ['ci-8-2']],
    halo: ['Halogen displacement reactions', 'Chlorine and bromine water added to bromide and iodide solutions.', ['ci-8-3', 'ci-6-4']],
    cat: ['Testing for cations with sodium hydroxide', 'Coloured precipitates for Cu²⁺, Fe²⁺, Fe³⁺; Zn²⁺ and Al³⁺ dissolve in excess.', ['ci-12-5', 'ci-8-4']],
    catnh3: ['Testing for cations with aqueous ammonia', 'Deep blue with Cu²⁺; Zn²⁺ dissolves, Al³⁺ does not.', ['ci-12-5']],
    hal: ['Testing for halide ions', 'Nitric acid then silver nitrate: white, cream, yellow.', ['ci-12-5']],
    sulf: ['Testing for sulfate and carbonate ions', 'Barium nitrate gives white BaSO₄; carbonates fizz with acid.', ['ci-12-5']],
    flame: ['Flame tests', 'Na⁺, K⁺, Ca²⁺, Cu²⁺ and Ba²⁺ in a blue Bunsen flame.', ['ci-12-5']],
    nh4: ['Testing for ammonium ions', 'Warm with NaOH: ammonia turns damp red litmus blue.', ['ci-12-5', 'ci-10-2']],
    alkene: ['Bromine water: alkane vs alkene', 'Hexene decolourises bromine water; hexane does not.', ['ci-11-5', 'ci-11-4']],
    ester: ['Making an ester', 'Ethanoic acid + ethanol with a concentrated sulfuric acid catalyst.', ['ci-11-7']],
    crystal: ['Crystallisation of copper(II) sulfate', 'Evaporate to the point of crystallisation in an evaporating basin.', ['ci-12-4']] };
  /* one card per lecture, listing every matching experiment */
  const byLec = {}; Object.entries(LAB).forEach(([k, L]) => L[2].forEach(l => (byLec[l] = byLec[l] || []).push(k)));
  Object.entries(byLec).forEach(([lec, ids]) => WG.add('lab@' + lec, function (root) {
    root.className = 'fig lab-fig';
    root.innerHTML = `<div class="fig-head"><h3 class="lab-h">Try it in Chem Lab</h3><span class="live-dot" style="background:none">${ids.length > 1 ? ids.length + ' experiments' : 'Experiment'}</span></div><div class="lab-list">${ids.map(id => `<div class="lab-card-in"><div><b>${esc(LAB[id][0])}</b><p>${esc(LAB[id][1])}</p></div><a class="btn small" href="lab/#exp=${id}" target="_blank" rel="noopener">Open ↗</a></div>`).join('')}</div><p class="fig-note">The apparatus is set up for you and the method runs by itself, with the equations shown as each reaction happens.</p>`;
  }, null, [lec]));

  const st = document.createElement('style');
  st.textContent = `.bal-eq{display:flex;flex-wrap:wrap;align-items:center;gap:6px 8px;justify-content:center;margin:4px 0 10px;font-size:18px}
.bal-sp{display:inline-flex;align-items:center;gap:4px}.bal-k{display:inline-flex;align-items:center;border:1px solid var(--line);border-radius:999px;overflow:hidden}
.bal-k button{border:0;background:rgba(10,36,64,.06);width:26px;height:28px;font:600 16px var(--sans,inherit);cursor:pointer;color:inherit}.bal-k b{min-width:22px;text-align:center;font-variant-numeric:tabular-nums}
.bal-f{font-weight:600}.bal-plus,.bal-arrow{color:var(--ink-3);font-weight:600}
.lab-fig .lab-card-in{display:flex;gap:14px;align-items:center;justify-content:space-between;padding:12px 16px;flex-wrap:wrap;border-top:1px solid var(--line-2)}.lab-fig .lab-card-in:first-child{border-top:0}.lab-fig .lab-card-in p{margin:4px 0 0;font-size:13.5px;color:var(--ink-2);max-width:560px}
.lab-fig{border-style:dashed}`;
  document.head.appendChild(st);
})();
