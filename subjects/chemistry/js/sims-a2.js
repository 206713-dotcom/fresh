/* Quilio: A Level live figures, so every A Level lecture has one (or two). Builds on widgets.js and sims-as.js. */
(function () {
  'use strict';
  const WG = window.Widgets, Q = window.QAS; if (!WG || !WG.add || !WG.kit || !Q) return;
  const { cv, loop, frame, id, seg, ball, rr, TAU, INK, INK2, INK3, BLUE, SUN, LINE } = WG.kit;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const F = (n, w) => `${w || 400} ${n}px Jost, sans-serif`;
  const txt = (g, s, x, y, o = {}) => { g.font = o.f || F(12.5); g.fillStyle = o.c || INK2; g.textAlign = o.a || 'center'; g.textBaseline = o.b || 'alphabetic'; g.fillText(s, x, y); };
  const segHTML = (opts, on, cls) => `<div class="seg${cls ? ' ' + cls : ''}">${opts.map(([v, t]) => `<button type="button" data-v="${v}" class="${v === on ? 'is-on' : ''}">${t}</button>`).join('')}</div>`;
  const RED = '#c0392b', GRN = '#1f8a4c', PUR = '#8e44ad';
  const lerp = (a, b, t) => a + (b - a) * t, ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  const arrow = (g, x1, y1, x2, y2, col, w) => { g.strokeStyle = col; g.fillStyle = col; g.lineWidth = w || 2; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); const a = Math.atan2(y2 - y1, x2 - x1); g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - 9 * Math.cos(a - 0.4), y2 - 9 * Math.sin(a - 0.4)); g.lineTo(x2 - 9 * Math.cos(a + 0.4), y2 - 9 * Math.sin(a + 0.4)); g.closePath(); g.fill(); };

  /* ================= 23.1 Born–Haber cycle ================= */
  const BH = { NaCl: [['Na(s) → Na(g)', 'atomisation of Na', 107], ['½Cl₂(g) → Cl(g)', 'atomisation of Cl', 122], ['Na(g) → Na⁺(g) + e⁻', '1st ionisation energy', 496], ['Cl(g) + e⁻ → Cl⁻(g)', '1st electron affinity', -349], [-411, 'Na⁺', 'Cl⁻']],
    KCl: [['K(s) → K(g)', 'atomisation of K', 89], ['½Cl₂(g) → Cl(g)', 'atomisation of Cl', 122], ['K(g) → K⁺(g) + e⁻', '1st ionisation energy', 419], ['Cl(g) + e⁻ → Cl⁻(g)', '1st electron affinity', -349], [-437, 'K⁺', 'Cl⁻']],
    MgO: [['Mg(s) → Mg(g)', 'atomisation of Mg', 148], ['½O₂(g) → O(g)', 'atomisation of O', 249], ['Mg(g) → Mg²⁺(g) + 2e⁻', '1st + 2nd ionisation energies', 2189], ['O(g) + 2e⁻ → O²⁻(g)', '1st + 2nd electron affinities', 657], [-602, 'Mg²⁺', 'O²⁻']],
    MgCl2: [['Mg(s) → Mg(g)', 'atomisation of Mg', 148], ['Cl₂(g) → 2Cl(g)', '2 × atomisation of Cl', 244], ['Mg(g) → Mg²⁺(g) + 2e⁻', '1st + 2nd ionisation energies', 2189], ['2Cl(g) + 2e⁻ → 2Cl⁻(g)', '2 × 1st electron affinity', -698], [-641, 'Mg²⁺', 'Cl⁻']] };
  WG.add('bornhaber', function (root) {
    const body = frame(root, 'Born–Haber cycle', 'Lattice energy cannot be measured directly. Go round the cycle from the elements to gaseous ions (upwards = endothermic), then down to the solid: ΔHf = sum of the steps + lattice energy. Lattice energy is more exothermic for smaller ions with higher charges.');
    body.innerHTML = `${segHTML(Object.keys(BH).map(k => [k, k.replace('2', '₂')]), 'NaCl', 'bh-pick')}<div class="fig-split" style="margin-top:10px"><canvas></canvas><div class="ctl"><button type="button" class="btn small" data-go>▶ Build the cycle</button><div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 330), read = body.querySelector('.read'); let k = 'NaCl', T = 1;
    const lp = loop(c, dt => { T = Math.min(1, T + dt / 4); const S = BH[k], steps = S.slice(0, 4), [dHf] = S[4]; let lev = [0]; steps.forEach(st => lev.push(lev[lev.length - 1] + st[2])); const top = Math.max(...lev), bot = Math.min(dHf, 0), Y = v => 20 + (top - v) / (top - bot) * (h - 50), LE = dHf - lev[4];
      g.clearRect(0, 0, w, h); const x0 = 20, x1 = w * 0.62, shown = Math.floor(T * 6.01);
      const level = (v, lab, x, col) => { g.strokeStyle = col || INK; g.lineWidth = 2; g.beginPath(); g.moveTo(x0, Y(v)); g.lineTo(x1, Y(v)); g.stroke(); txt(g, lab, x0 + 4, Y(v) - 4, { a: 'left', f: F(11.5, 600), c: col || INK }); };
      level(0, 'elements (standard states) 0'); for (let i = 0; i < Math.min(4, shown); i++) { const v0 = lev[i], v1 = lev[i + 1], x = x1 - 20 - i * 36; arrow(g, x, Y(v0), x, Y(v1), v1 > v0 ? RED : BLUE); txt(g, (steps[i][2] > 0 ? '+' : '') + steps[i][2], x + 4, (Y(v0) + Y(v1)) / 2, { a: 'left', f: F(11, 700), c: v1 > v0 ? RED : BLUE }); level(v1, steps[i][0], 0, INK2); }
      if (shown >= 5) { level(dHf, `${k.replace('2', '₂')}(s)   ΔHf = ${dHf}`, 0, GRN); arrow(g, x1 + 14, Y(0), x1 + 14, Y(dHf), GRN); }
      if (shown >= 6) { arrow(g, x1 + 40, Y(lev[4]), x1 + 40, Y(dHf), PUR, 3); txt(g, 'lattice energy', x1 + 46, (Y(lev[4]) + Y(dHf)) / 2 - 6, { a: 'left', f: F(11.5, 700), c: PUR }); txt(g, LE + ' kJ mol⁻¹', x1 + 46, (Y(lev[4]) + Y(dHf)) / 2 + 10, { a: 'left', f: F(11.5, 700), c: PUR }); } });
    function ui() { const S = BH[k], sum = S.slice(0, 4).reduce((a, x) => a + x[2], 0), LE = S[4][0] - sum; read.innerHTML = `${S.slice(0, 4).map(x => `<span>${x[1]}: <b>${x[2] > 0 ? '+' : ''}${x[2]}</b></span>`).join('')}<span>ΔHf = <b>${S[4][0]}</b></span><span class="big" style="font-size:18px">ΔH latt = ${S[4][0]} − (${sum}) = ${LE} kJ mol⁻¹</span><span>Lattice energy: the enthalpy change when 1 mol of an ionic compound forms from its gaseous ions.</span>`; }
    seg(body.querySelector('.bh-pick'), v => { k = v; T = 0; ui(); lp.poke(); }); body.querySelector('[data-go]').addEventListener('click', () => { T = 0; lp.poke(); }); ui();
  }, ['Born–Haber cycles', 'Quantities and energy'], ['ca-23-1']);

  /* ================= 23.2 enthalpy of solution ================= */
  const SOL = { NaCl: [-787, -406, -364, 'Na⁺', 'Cl⁻'], LiF: [-1047, -519, -506, 'Li⁺', 'F⁻'], KCl: [-718, -322, -364, 'K⁺', 'Cl⁻'], NaOH: [-900, -406, -460, 'Na⁺', 'OH⁻'], MgCl2: [-2526, -1920, -728, 'Mg²⁺', '2Cl⁻'] };
  WG.add('solution', function (root) {
    const body = frame(root, 'Enthalpy of solution', 'ΔHsol = −ΔHlatt + ΣΔHhyd. Breaking up the lattice costs energy; hydrating the gaseous ions releases energy. Hydration is more exothermic for small, highly charged ions.');
    body.innerHTML = `${segHTML(Object.keys(SOL).map(k => [k, k.replace('2', '₂')]), 'NaCl', 'so-pick')}<div class="fig-split" style="margin-top:10px"><canvas></canvas><div class="read"></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 280), read = body.querySelector('.read'); let k = 'NaCl';
    function draw() { const [L, h1, h2, a, b] = SOL[k], gas = -L, sol = -L + h1 + h2, top = gas, bot = Math.min(0, sol), Y = v => 30 + (top - v) / (top - bot) * (h - 60); g.clearRect(0, 0, w, h);
      const lev = (v, lab, x0, x1, col) => { g.strokeStyle = col; g.lineWidth = 2.5; g.beginPath(); g.moveTo(x0, Y(v)); g.lineTo(x1, Y(v)); g.stroke(); txt(g, lab, x0, Y(v) - 5, { a: 'left', f: F(11.5, 600), c: col }); };
      lev(0, k.replace('2', '₂') + '(s)', 20, w * 0.4, INK); lev(gas, `${a}(g) + ${b}(g)`, 20, w - 20, INK); lev(gas + h1, `${a}(aq) + ${b}(g)`, w * 0.5, w - 20, INK2); lev(sol, `${a}(aq) + ${b}(aq)`, w * 0.3, w - 20, GRN);
      arrow(g, w * 0.12, Y(0), w * 0.12, Y(gas), RED); txt(g, '−ΔHlatt = +' + -L, w * 0.12 + 6, (Y(0) + Y(gas)) / 2, { a: 'left', f: F(11, 700), c: RED });
      arrow(g, w * 0.7, Y(gas), w * 0.7, Y(gas + h1), BLUE); txt(g, 'ΔHhyd ' + h1, w * 0.7 + 6, (Y(gas) + Y(gas + h1)) / 2, { a: 'left', f: F(11, 700), c: BLUE });
      arrow(g, w * 0.88, Y(gas + h1), w * 0.88, Y(sol), BLUE); txt(g, h2, w * 0.88 - 6, (Y(gas + h1) + Y(sol)) / 2, { a: 'right', f: F(11, 700), c: BLUE });
      arrow(g, w * 0.36, Y(0), w * 0.36, Y(sol), GRN, 3); txt(g, 'ΔHsol', w * 0.36 + 6, (Y(0) + Y(sol)) / 2 + 4, { a: 'left', f: F(11.5, 700), c: GRN });
      read.innerHTML = `<span>ΔHsol = −(${L}) + (${h1}) + (${h2})</span><span class="big">${sol > 0 ? '+' : ''}${sol} kJ mol⁻¹</span><span>${sol > 0 ? 'Endothermic: the solution gets colder. It can still dissolve because the entropy increases.' : 'Exothermic: the solution gets warmer.'}</span>`; }
    seg(body.querySelector('.so-pick'), v => { k = v; draw(); }); draw();
  }, ['Enthalpy of solution and hydration', 'Quantities and energy'], ['ca-23-2']);

  /* ================= 25.2 partition coefficient ================= */
  WG.add('partition', function (root) {
    const body = frame(root, 'Partition coefficient', 'Shake a solute with two immiscible solvents: at equilibrium the ratio of its concentrations in the two layers is constant. Kpc = [X]organic ÷ [X]aqueous. A non-polar solute favours the organic layer.');
    const kid = id('k'), nid = id('n');
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl"><label for="${kid}"><span>Kpc <b></b></span><input id="${kid}" type="range" min="0.2" max="20" step="0.1" value="4"></label><label for="${nid}"><span>Solute added / mol <b></b></span><input id="${nid}" type="range" min="0.01" max="0.2" step="0.01" value="0.10"></label><div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 270), [sk, sn] = body.querySelectorAll('input'), [ok, on] = body.querySelectorAll('label b'), read = body.querySelector('.read');
    const P = Array.from({ length: 60 }, () => ({ x: Math.random(), y: Math.random(), top: Math.random() < 0.5 }));
    const Vo = 50, Va = 100;
    function ui() { const K = +sk.value, n = +sn.value, ca = n / (Va / 1000 + K * Vo / 1000), co = K * ca; ok.textContent = K; on.textContent = n.toFixed(2);
      read.innerHTML = `<span>50 cm³ organic solvent over 100 cm³ water</span><span>[X]org = <b>${co.toFixed(3)}</b> mol dm⁻³ · [X]aq = <b>${ca.toFixed(3)}</b> mol dm⁻³</span><span>Ratio = ${(co / ca).toFixed(2)} = Kpc ✓</span><span>${((co * Vo / 1000) / n * 100).toFixed(0)}% of the solute is in the organic layer.</span>`; }
    const lp = loop(c, dt => { const K = +sk.value, n = +sn.value, fo = (K * Vo) / (K * Vo + Va), N = Math.round(20 + n * 200); g.clearRect(0, 0, w, h);
      const x = w * 0.3, bw = 110, top = 20, mid = 110, bot = 240; g.fillStyle = 'rgba(240,220,150,.5)'; g.fillRect(x - bw / 2, top + 20, bw, mid - top - 20); g.fillStyle = 'rgba(150,200,240,.5)'; g.fillRect(x - bw / 2, mid, bw, bot - mid);
      g.strokeStyle = INK2; g.lineWidth = 2; g.strokeRect(x - bw / 2, top + 20, bw, bot - top - 20); txt(g, 'organic (less dense)', x + bw / 2 + 8, (top + mid) / 2 + 10, { a: 'left', f: F(11), c: INK3 }); txt(g, 'water', x + bw / 2 + 8, (mid + bot) / 2, { a: 'left', f: F(11), c: INK3 });
      P.forEach((p, i) => { if (i >= N) return; const want = i < N * fo; if (p.top !== want && Math.random() < dt * 0.8) p.top = want; p.x = (p.x + (Math.random() - .5) * dt * 0.3 + 1) % 1; p.y = Math.min(0.95, Math.max(0.05, p.y + (Math.random() - .5) * dt * 0.3));
        ball(g, x - bw / 2 + 6 + p.x * (bw - 12), p.top ? top + 24 + p.y * (mid - top - 28) : mid + 4 + p.y * (bot - mid - 8), 3.5, PUR); });
      const bx = w * 0.72, bh = 180; [[fo, 'organic', '#d9b84a'], [1 - fo, 'water', BLUE]].forEach(([f, lab, col], j) => { g.fillStyle = col; rr(g, bx + j * 50, 40 + bh * (1 - f), 36, bh * f, 6); g.fill(); txt(g, lab, bx + j * 50 + 18, 236, { f: F(11), c: INK3 }); txt(g, Math.round(f * 100) + '%', bx + j * 50 + 18, 34 + bh * (1 - f), { f: F(11.5, 700), c: INK }); }); });
    sk.addEventListener('input', ui); sn.addEventListener('input', ui); ui();
  }, ['Partition coefficients', 'Rates and equilibrium'], ['ca-25-2']);

  /* ================= 26.2 catalysts ================= */
  WG.add('catalysis', function (root) {
    const body = frame(root, 'How catalysts work', 'Heterogeneous (a different phase): reactants adsorb onto the surface, bonds weaken, they react, products desorb (iron in the Haber process; Pt/Rh in catalytic converters). Homogeneous (same phase): the catalyst reacts and is regenerated, often by changing oxidation state (Fe²⁺/Fe³⁺ with S₂O₈²⁻ and I⁻; NO₂ with SO₂).');
    body.innerHTML = `${segHTML([['het', 'Heterogeneous: on a surface'], ['hom', 'Homogeneous: Fe²⁺/Fe³⁺']], 'het', 'ca-pick')}<div class="fig-split" style="margin-top:10px"><canvas></canvas><div class="read"></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 250), read = body.querySelector('.read'); let k = 'het';
    const R = { het: '<span>1. <b>Adsorption</b> onto active sites (not too weak, not too strong).</span><span>2. Bonds in the reactants <b>weaken</b>.</span><span>3. <b>Reaction</b> on the surface.</span><span>4. <b>Desorption</b> of the products frees the site.</span><span>Catalytic converter: 2CO + 2NO → 2CO₂ + N₂ on Pt/Rh. Lead in petrol poisons it.</span>',
      hom: '<span>S₂O₈²⁻ + 2I⁻ → 2SO₄²⁻ + I₂ is slow: two negative ions repel.</span><span>Step 1: S₂O₈²⁻ + 2Fe²⁺ → 2SO₄²⁻ + 2Fe³⁺</span><span>Step 2: 2Fe³⁺ + 2I⁻ → 2Fe²⁺ + I₂</span><span>Each step is between oppositely charged ions, so Ea is lower. Fe³⁺ works too: the steps just happen in the other order.</span>' };
    const lp = loop(c, (dt, t) => { g.clearRect(0, 0, w, h);
      if (k === 'het') { g.fillStyle = '#9aa4ad'; g.fillRect(10, h - 40, w - 20, 30); for (let i = 0; i < 12; i++) ball(g, 20 + i * (w - 40) / 11, h - 40, 9, '#b8c2cc', INK3); txt(g, 'metal catalyst surface', w / 2, h - 18, { f: F(11.5, 600), c: '#fff' });
        const ph = (t % 6) / 6, x = w / 2, yS = h - 58; let y, stretch, lab;
        if (ph < 0.25) { y = lerp(30, yS, ease(ph / 0.25)); stretch = 0; lab = '1 adsorption'; } else if (ph < 0.5) { y = yS; stretch = (ph - 0.25) / 0.25; lab = '2 bonds weaken'; } else if (ph < 0.75) { y = yS; stretch = 1; lab = '3 reaction'; } else { y = lerp(yS, 30, ease((ph - 0.75) / 0.25)); stretch = 2; lab = '4 desorption'; }
        if (stretch < 2) { const d = 14 + stretch * 10; ball(g, x - 70 - d / 2, y, 9, BLUE); ball(g, x - 70 + d / 2, y, 9, BLUE); ball(g, x + 70 - d / 2, y, 9, RED); ball(g, x + 70 + d / 2, y, 9, RED); if (ph > 0.5) { g.strokeStyle = INK; g.setLineDash([3, 3]); g.beginPath(); g.moveTo(x - 60, y); g.lineTo(x + 60, y); g.stroke(); g.setLineDash([]); } }
        else { ball(g, x - 40, y, 9, BLUE); ball(g, x - 22, y, 9, RED); ball(g, x + 22, y, 9, BLUE); ball(g, x + 40, y, 9, RED); }
        txt(g, lab, w / 2, 20, { f: F(14, 700), c: INK }); }
      else { const cx = w / 2, cy = h / 2, r = Math.min(80, h / 2 - 30); g.strokeStyle = INK3; g.lineWidth = 2; g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.stroke(); const a = t * 1.1; ball(g, cx + Math.cos(a) * r, cy + Math.sin(a) * r, 8, Math.sin(a) > 0 ? '#c9862a' : '#9fcf86');
        txt(g, 'Fe²⁺', cx - r - 12, cy + 5, { a: 'right', f: F(15, 700), c: '#5c9a46' }); txt(g, 'Fe³⁺', cx + r + 12, cy + 5, { a: 'left', f: F(15, 700), c: '#a5501f' }); txt(g, 'S₂O₈²⁻ → 2SO₄²⁻', cx, cy - r - 10, { f: F(12.5, 600), c: INK }); txt(g, '2I⁻ → I₂', cx, cy + r + 20, { f: F(12.5, 600), c: INK }); } });
    seg(body.querySelector('.ca-pick'), v => { k = v; read.innerHTML = R[v]; lp.poke(); }); read.innerHTML = R.het;
  }, ['Homogeneous and heterogeneous catalysis', 'Rates and equilibrium'], ['ca-26-2']);

  /* ================= 27.1 polarisation of the carbonate ion ================= */
  const CAT = [['Mg²⁺', 72], ['Ca²⁺', 100], ['Sr²⁺', 118], ['Ba²⁺', 135]];
  WG.add('polarise', function (root) {
    const body = frame(root, 'Why Group 2 carbonates get more stable', 'A small cation with a high charge density distorts (polarises) the electron cloud of the large carbonate ion, weakening a C–O bond so CO₂ breaks off more easily. Down the group the cations get bigger, polarise less, and the carbonates need higher temperatures to decompose.');
    body.innerHTML = `${segHTML(CAT.map((x, i) => [String(i), x[0]]), '0', 'po-pick')}<div class="fig-split" style="margin-top:10px"><canvas></canvas><div class="read"></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 230), read = body.querySelector('.read'); let k = 0;
    const T = [350, 840, 1340, 1450];
    const lp = loop(c, (dt, t) => { const [n, r] = CAT[k], pol = (135 / r - 1) * 1.6 + 0.15, cx = w * 0.55, cy = h / 2; g.clearRect(0, 0, w, h);
      const R = r / 135 * 34, mx = cx - 70 - R; ball(g, mx, cy, R, '#9fb7d6', INK2); txt(g, n, mx, cy + 5, { f: F(13, 700), c: INK });
      g.fillStyle = 'rgba(192,57,43,.18)'; g.beginPath(); for (let i = 0; i <= 60; i++) { const a = i / 60 * TAU, bulge = Math.max(0, -Math.cos(a)) * pol * 30, rr0 = 46 + bulge; const x = cx + Math.cos(a) * rr0 * (a > Math.PI / 2 && a < 3 * Math.PI / 2 ? 1 + pol * 0.25 : 1), y = cy + Math.sin(a) * 46; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.closePath(); g.fill();
      ball(g, cx, cy, 8, '#444'); [[0, -26], [-22, 14], [22, 14]].forEach(([dx, dy]) => { g.strokeStyle = INK2; g.lineWidth = 2; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + dx, cy + dy); g.stroke(); ball(g, cx + dx, cy + dy, 9, '#e0413a'); });
      txt(g, 'CO₃²⁻', cx, cy + 64, { f: F(13, 700), c: INK }); txt(g, 'electron cloud pulled towards the cation', cx, 16, { f: F(11.5), c: INK3 }); });
    function ui() { const [n, r] = CAT[k]; read.innerHTML = `<span>${n}: ionic radius ${r} pm</span><span class="big">decomposes at about ${T[k]} °C</span><span>${k === 0 ? 'Smallest ion, highest charge density: strongly polarising, least stable carbonate.' : k === 3 ? 'Largest ion: hardly polarises CO₃²⁻, most stable carbonate.' : 'In between.'}</span><span><b>Solubility:</b> hydroxides more soluble and sulfates less soluble down the group: lattice energy and hydration enthalpy both fall, but by different amounts.</span>`; }
    seg(body.querySelector('.po-pick'), v => { k = +v; ui(); lp.poke(); }); ui();
  }, ['Polarisation and thermal stability', 'The Periodic Table'], ['ca-27-1']);

  /* ================= 28.2 / 28.4 complexes in 3D ================= */
  const GEO = { oct: [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]], tet: [[1, 1, 1], [-1, -1, 1], [-1, 1, -1], [1, -1, -1]].map(v => v.map(x => x / 1.732)), sq: [[1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1]], lin: [[1, 0, 0], [-1, 0, 0]] };
  const CX = { 'Cu(H2O)6': ['[Cu(H₂O)₆]²⁺', 'oct', ['H₂O', 'H₂O', 'H₂O', 'H₂O', 'H₂O', 'H₂O'], 'Cu', '#3d8fd6', 'octahedral, 6-coordinate, 90°', 'pale blue'], 'CuCl4': ['[CuCl₄]²⁻', 'tet', ['Cl⁻', 'Cl⁻', 'Cl⁻', 'Cl⁻'], 'Cu', '#b9c80f', 'tetrahedral, 4-coordinate, 109.5° (Cl⁻ is large)', 'yellow-green'],
    'Cu(NH3)4': ['[Cu(NH₃)₄(H₂O)₂]²⁺', 'oct', ['NH₃', 'NH₃', 'H₂O', 'H₂O', 'NH₃', 'NH₃'], 'Cu', '#1f3fb8', 'octahedral (4 NH₃ in a square, 2 H₂O above and below)', 'deep blue'], 'Ag(NH3)2': ['[Ag(NH₃)₂]⁺', 'lin', ['NH₃', 'NH₃'], 'Ag', '#dddddd', 'linear, 2-coordinate, 180°', 'colourless (Tollens’)'],
    cisplatin: ['cisplatin, Pt(NH₃)₂Cl₂', 'sq', ['NH₃', 'Cl', 'NH₃', 'Cl'], 'Pt', '#f2e07a', 'square planar, 90°', 'pale yellow'], 'Co(H2O)6': ['[Co(H₂O)₆]²⁺', 'oct', ['H₂O', 'H₂O', 'H₂O', 'H₂O', 'H₂O', 'H₂O'], 'Co', '#e2577a', 'octahedral', 'pink'], CoCl4: ['[CoCl₄]²⁻', 'tet', ['Cl⁻', 'Cl⁻', 'Cl⁻', 'Cl⁻'], 'Co', '#1534c9', 'tetrahedral', 'blue'] };
  const LC = { 'H₂O': '#e0413a', 'NH₃': '#3a64d8', 'Cl⁻': '#41b04a', Cl: '#41b04a', en: '#8e44ad' };
  function draw3d(g, cx, cy, S, rot, geo, ligs, metal, mcol, mirror, bid) {
    const tilt = 0.45, P = GEO[geo].map(([x, y, z]) => { if (mirror) x = -x; const X = x * Math.cos(rot) + z * Math.sin(rot), Z0 = -x * Math.sin(rot) + z * Math.cos(rot), Y = y * Math.cos(tilt) - Z0 * Math.sin(tilt), Z = y * Math.sin(tilt) + Z0 * Math.cos(tilt); return [cx + X * S, cy - Y * S, Z]; });
    const ord = P.map((p, i) => i).sort((a, b) => P[a][2] - P[b][2]), back = ord.filter(i => P[i][2] < 0), front = ord.filter(i => P[i][2] >= 0);
    const lig = i => { g.strokeStyle = INK2; g.lineWidth = 3; g.beginPath(); g.moveTo(cx, cy); g.lineTo(P[i][0], P[i][1]); g.stroke(); const L = ligs[i], col = LC[L] || INK3; ball(g, P[i][0], P[i][1], 15 + P[i][2] * 3, col, INK2); txt(g, L, P[i][0], P[i][1] + 4, { f: F(10, 700), c: '#fff' }); };
    (bid || []).forEach(([a, b]) => { if (P[a][2] + P[b][2] < 0) { g.strokeStyle = PUR; g.lineWidth = 5; g.beginPath(); g.moveTo(P[a][0], P[a][1]); g.quadraticCurveTo((P[a][0] + P[b][0]) / 2 * 1.3 - cx * 0.3, (P[a][1] + P[b][1]) / 2 * 1.3 - cy * 0.3, P[b][0], P[b][1]); g.stroke(); } });
    back.forEach(lig); ball(g, cx, cy, 20, mcol, INK); txt(g, metal, cx, cy + 5, { f: F(13, 700), c: INK }); front.forEach(lig);
    (bid || []).forEach(([a, b]) => { if (P[a][2] + P[b][2] >= 0) { g.strokeStyle = PUR; g.lineWidth = 5; g.beginPath(); g.moveTo(P[a][0], P[a][1]); g.quadraticCurveTo((P[a][0] + P[b][0]) / 2 * 1.3 - cx * 0.3, (P[a][1] + P[b][1]) / 2 * 1.3 - cy * 0.3, P[b][0], P[b][1]); g.stroke(); } });
  }
  WG.add('complex3d', function (root) {
    const body = frame(root, 'Complex ions in 3D', 'A complex: a central metal ion with ligands joined by dative bonds. The number of dative bonds is the coordination number. Drag to turn it. Ligand exchange can change the shape and colour.');
    body.innerHTML = `${segHTML(Object.entries(CX).map(([k, v]) => [k, v[0]]), 'Cu(H2O)6', 'cx-pick')}<div class="fig-split" style="margin-top:10px"><canvas></canvas><div class="read"></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 270), read = body.querySelector('.read'); let k = 'Cu(H2O)6', rot = 0.5, drag = null, auto = true;
    const lp = loop(c, dt => { if (auto) rot += dt * 0.4; g.clearRect(0, 0, w, h); const C = CX[k]; draw3d(g, w / 2, h / 2, Math.min(95, h / 2 - 25), rot, C[1], C[2], C[3], C[4]); });
    function ui() { const C = CX[k]; read.innerHTML = `<span>${C[0]}</span><span class="big" style="font-size:17px">${C[5]}</span><span>Colour: <b>${C[6]}</b></span><span>Coordination number: <b>${C[2].length}</b></span>`; }
    c.addEventListener('pointerdown', e => { drag = e.clientX; auto = false; c.setPointerCapture(e.pointerId); }); c.addEventListener('pointermove', e => { if (drag == null) return; rot += (e.clientX - drag) / 70; drag = e.clientX; lp.poke(); }); c.addEventListener('pointerup', () => { drag = null; });
    seg(body.querySelector('.cx-pick'), v => { k = v; ui(); lp.poke(); }); ui();
  }, ['Complex ions in 3D', 'The Periodic Table'], ['ca-28-2']);
  WG.add('complexiso', function (root) {
    const body = frame(root, 'Isomers of complexes', 'Square planar Pt(NH₃)₂Cl₂ has cis and trans isomers; cisplatin (cis) is an anticancer drug. Octahedral complexes with three bidentate ligands, such as [Ni(en)₃]²⁺, have two optical isomers: non-superimposable mirror images.');
    body.innerHTML = `${segHTML([['cis', 'cis-platin'], ['trans', 'trans-platin'], ['opt', '[Ni(en)₃]²⁺ optical']], 'cis', 'ci-pick')}<div class="fig-split" style="margin-top:10px"><canvas></canvas><div class="read"></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 270), read = body.querySelector('.read'); let k = 'cis', rot = 0.6, drag = null;
    const R = { cis: '<span><b>cis</b>: the two Cl next to each other (90°).</span><span>Cisplatin binds to DNA (the two Cl are replaced by N atoms of guanine), stopping cancer cells dividing.</span>', trans: '<span><b>trans</b>: the two Cl opposite each other (180°). Not an effective drug.</span>', opt: '<span>en = 1,2-diaminoethane, H₂NCH₂CH₂NH₂: a <b>bidentate</b> ligand (two dative bonds).</span><span>The two forms are mirror images that cannot be superimposed: optical isomers. Drag to turn the left one.</span>' };
    const lp = loop(c, dt => { g.clearRect(0, 0, w, h); const S = Math.min(80, h / 2 - 30);
      if (k !== 'opt') draw3d(g, w / 2, h / 2, S + 10, rot, 'sq', k === 'cis' ? ['NH₃', 'Cl', 'Cl', 'NH₃'] : ['Cl', 'Cl', 'NH₃', 'NH₃'], 'Pt', '#f2e07a');
      else { const bid = [[0, 2], [1, 4], [3, 5]], ligs = ['en', 'en', 'en', 'en', 'en', 'en']; draw3d(g, w * 0.27, h / 2, S * 0.8, rot, 'oct', ligs, 'Ni', '#53b36b', false, bid); draw3d(g, w * 0.73, h / 2, S * 0.8, -rot, 'oct', ligs, 'Ni', '#53b36b', true, bid); g.setLineDash([5, 5]); g.strokeStyle = INK3; g.beginPath(); g.moveTo(w / 2, 10); g.lineTo(w / 2, h - 10); g.stroke(); g.setLineDash([]); txt(g, 'mirror', w / 2 + 4, 20, { a: 'left', f: F(11), c: INK3 }); } });
    c.addEventListener('pointerdown', e => { drag = e.clientX; c.setPointerCapture(e.pointerId); }); c.addEventListener('pointermove', e => { if (drag == null) return; rot += (e.clientX - drag) / 70; drag = e.clientX; lp.poke(); }); c.addEventListener('pointerup', () => { drag = null; });
    seg(body.querySelector('.ci-pick'), v => { k = v; read.innerHTML = R[v]; lp.poke(); }); read.innerHTML = R.cis;
  }, ['Stereoisomerism in complexes', 'The Periodic Table'], ['ca-28-4']);

  /* ================= 28.5 stability constants ================= */
  const KS = [['H₂O', '[Cu(H₂O)₆]²⁺', 0, '#7fb6e8', 'pale blue'], ['Cl⁻', '[CuCl₄]²⁻', 5.6, '#b9c80f', 'yellow-green'], ['NH₃', '[Cu(NH₃)₄(H₂O)₂]²⁺', 13.1, '#1f3fb8', 'deep blue'], ['EDTA⁴⁻', '[Cu(EDTA)]²⁻', 18.8, '#4a90d9', 'blue']];
  WG.add('kstab', function (root) {
    const body = frame(root, 'Stability constants and ligand exchange', 'Kstab is the equilibrium constant for forming a complex from the aqua ion. A ligand with a larger Kstab replaces one with a smaller Kstab. Polydentate ligands such as EDTA⁴⁻ form very stable complexes (the chelate effect: more particles, so ΔS is positive).');
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl"><label><span>Add ligand</span><select>${KS.slice(1).map((x, i) => `<option value="${i + 1}">${x[0]}</option>`).join('')}</select></label><button type="button" class="btn small" data-go>Add excess</button><div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 250), sel = body.querySelector('select'), read = body.querySelector('.read'); let cur = 0, T = 1, from = 0;
    const lp = loop(c, dt => { T = Math.min(1, T + dt / 1.5); g.clearRect(0, 0, w, h); const bx = 20, bw = (w - 110) / 4;
      KS.forEach((x, i) => { const bh = x[2] / 20 * (h - 110); g.fillStyle = i === cur ? x[3] : 'rgba(10,36,64,.15)'; rr(g, bx + i * bw + 10, h - 40 - bh, bw - 20, Math.max(3, bh), 6); g.fill(); txt(g, x[0], bx + i * bw + bw / 2, h - 22, { f: F(12, 700), c: INK }); txt(g, 'lg Kstab ' + x[2], bx + i * bw + bw / 2, h - 46 - bh, { f: F(10.5), c: INK2 }); });
      const col = T < 1 ? KS[from][3] : KS[cur][3]; g.globalAlpha = 1; const tx = w - 36; g.fillStyle = col; g.fillRect(tx - 20, 20, 40, 60); g.strokeStyle = INK2; g.strokeRect(tx - 20, 20, 40, 60); if (T < 1) { g.fillStyle = KS[cur][3]; g.globalAlpha = ease(T); g.fillRect(tx - 20, 20, 40, 60); g.globalAlpha = 1; } });
    body.querySelector('[data-go]').addEventListener('click', () => { const n = +sel.value; if (KS[n][2] > KS[cur][2]) { from = cur; cur = n; T = 0; read.innerHTML = `<span>${KS[from][1]} + ${KS[n][0]} → <b>${KS[n][1]}</b></span><span class="big" style="font-size:17px">${KS[from][4]} → ${KS[n][4]}</span><span>lg Kstab ${KS[n][2]} > ${KS[from][2]}: the new ligand wins.</span>`; } else read.innerHTML = `<span>No change: ${KS[n][0]} (lg Kstab ${KS[n][2]}) cannot replace the ligands of ${KS[cur][1]} (lg Kstab ${KS[cur][2]}).</span><span>Start again by choosing a ligand with a larger Kstab.</span>`; lp.poke(); });
    read.innerHTML = '<span>Start: [Cu(H₂O)₆]²⁺. Add a ligand.</span>';
  }, ['Stability constants', 'The Periodic Table'], ['ca-28-5']);

  /* ================= organic: new mechanisms ================= */
  Object.assign(Q.MECH, {
    nitration: ['Electrophilic substitution: nitration of benzene', 'Concentrated HNO₃ + concentrated H₂SO₄ make the electrophile NO₂⁺; keep below 55 °C to avoid further substitution. Benzene keeps its stable delocalised ring by substituting, not adding.', [
      { t: 'Making the electrophile: HNO₃ + 2H₂SO₄ → NO₂⁺ + H₃O⁺ + 2HSO₄⁻', a: { o1: ['O', 200, 115], n: ['N', 280, 115], o2: ['O', 360, 115] }, b: [['o1', 'n', 2], ['n', 'o2', 2]], ch: [['n', '+', 12, -16]] },
      { t: 'Two electrons from the delocalised ring attack the electrophile NO₂⁺.', ring: [[180, 125, 60, 'deloc']], a: { n: ['NO₂', 380, 50] }, ch: [['n', '+', 26, -10]], ar: [['p:215,85', 'a:n', -40]] },
      { t: 'An intermediate forms: the ring has lost its full delocalisation (horseshoe, +). The C–H bond breaks and its pair restores the ring.', ring: [[180, 125, 60, 'broken', -30]], a: { c: ['', 232, 95], h: ['H', 262, 45], n: ['NO₂', 300, 115] }, b: [['c', 'h', 1], ['c', 'n', 1]], ar: [['b:c-h', 'p:185,120', -40]] },
      { t: 'Product: nitrobenzene + H⁺ (H⁺ + HSO₄⁻ → H₂SO₄ regenerates the catalyst).', ring: [[180, 125, 60, 'deloc']], a: { c: ['', 232, 95], n: ['NO₂', 300, 60], hp: ['H⁺', 420, 150] }, b: [['c', 'n', 1]] }] ],
    addelim: ['Addition–elimination: ethanoyl chloride + water', 'The C of an acyl chloride is very δ+ (bonded to both O and Cl), so even weak nucleophiles attack it. With water → carboxylic acid; alcohol → ester; NH₃ → amide; amine → N-substituted amide. HCl is given off.', [
      { t: 'Addition: a lone pair on the water O attacks the δ+ carbon; the π electrons of C=O move onto O.', a: { m: ['CH₃', 140, 120], c: ['C', 240, 120], o: ['O', 240, 40], cl: ['Cl', 340, 120], w: ['H₂O', 240, 210] }, b: [['m', 'c', 1], ['c', 'o', 2], ['c', 'cl', 1]], ch: [['c', 'δ+', 20, -14], ['o', 'δ−', 20, -6], ['cl', 'δ−', 18, -12]], lp: [['w', 270]], ar: [['lp:w:270', 'a:c', -40], ['b2:c-o', 'a:o', -35]] },
      { t: 'Elimination: the O⁻ lone pair re-forms C=O and the C–Cl bond breaks, expelling Cl⁻.', a: { m: ['CH₃', 140, 120], c: ['C', 240, 120], o: ['O', 240, 40], cl: ['Cl', 340, 120], w: ['OH₂', 240, 200] }, b: [['m', 'c', 1], ['c', 'o', 1], ['c', 'cl', 1], ['c', 'w', 1]], ch: [['o', '−', 16, -12], ['w', '+', 26, -8]], lp: [['o', 0]], ar: [['lp:o:0', 'b:c-o', 40], ['b:c-cl', 'a:cl', -40]] },
      { t: 'Cl⁻ takes H⁺: products ethanoic acid + HCl (steamy fumes).', a: { m: ['CH₃', 140, 120], c: ['C', 240, 120], o: ['O', 240, 40], w: ['OH', 240, 200], h: ['H', 420, 120], cl: ['Cl', 480, 120] }, b: [['m', 'c', 1], ['c', 'o', 2], ['c', 'w', 1], ['h', 'cl', 1]] }] ] });
  WG.add('mech-nitration', Q.mechWidget('nitration'), ['Electrophilic substitution', 'Organic mechanisms'], ['ca-30-1', 'ca-29-2']);
  WG.add('mech-addelim', Q.mechWidget('addelim'), ['Addition–elimination', 'Organic mechanisms'], ['ca-33-3', 'ca-29-2']);

  /* ================= benzene: delocalisation ================= */
  WG.add('benzene', function (root) {
    const body = frame(root, 'The structure of benzene', 'Each carbon is sp² hybridised: three σ bonds in a flat hexagon (120°) and one p orbital. The six p orbitals overlap sideways into a ring of delocalised π electrons above and below the plane. All C–C bonds are the same length, between single and double.');
    body.innerHTML = `${segHTML([['kek', 'Kekulé model'], ['del', 'Delocalised model'], ['en', 'Hydrogenation evidence']], 'del', 'bz-pick')}<div class="fig-split" style="margin-top:10px"><canvas></canvas><div class="read"></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 260), read = body.querySelector('.read'); let k = 'del';
    const R = { kek: '<span>Kekulé: alternating C=C and C–C. It predicts two bond lengths and reactions like an alkene (decolourising bromine water) — neither is observed.</span>', del: '<span>The delocalised ring makes benzene unusually stable, so it reacts by <b>substitution</b> (keeping the ring), not addition.</span><span>All six C–C bonds: 0.139 nm (C–C 0.154, C=C 0.134).</span>', en: '<span>Cyclohexene + H₂: ΔH = −120 kJ mol⁻¹. Kekulé benzene with three C=C would give −360.</span><span>Real benzene: only −208 kJ mol⁻¹, so it is 152 kJ mol⁻¹ more stable: the delocalisation (resonance) energy.</span>' };
    const lp = loop(c, (dt, t) => { g.clearRect(0, 0, w, h); const cx = w / 2, cy = h / 2, r = Math.min(80, h / 2 - 30);
      if (k === 'en') { const bars = [['cyclohexene', -120, INK3], ['Kekulé benzene (predicted)', -360, RED], ['benzene (actual)', -208, GRN]], bw = (w - 60) / 3; bars.forEach(([n, v, col], i) => { const bh = -v / 360 * (h - 70); g.fillStyle = col; rr(g, 30 + i * bw + 10, 20, bw - 20, bh, 6); g.fill(); txt(g, v, 30 + i * bw + bw / 2, 36 + bh, { f: F(13, 700), c: INK }); txt(g, n, 30 + i * bw + bw / 2, h - 10, { f: F(11), c: INK3 }); }); txt(g, 'ΔH hydrogenation / kJ mol⁻¹ (downwards)', 10, 14, { a: 'left', f: F(10.5), c: INK3 }); return; }
      const V = Array.from({ length: 6 }, (_, i) => [cx + r * Math.cos(-Math.PI / 2 + i * Math.PI / 3), cy + r * Math.sin(-Math.PI / 2 + i * Math.PI / 3)]);
      if (k === 'del') { g.fillStyle = `rgba(142,68,173,${0.18 + 0.06 * Math.sin(t * 2)})`; g.beginPath(); g.arc(cx, cy, r + 14, 0, TAU); g.arc(cx, cy, r - 14, 0, TAU, true); g.fill(); }
      g.strokeStyle = INK; g.lineWidth = 3; V.forEach((p, i) => { const q = V[(i + 1) % 6]; g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); g.stroke(); if (k === 'kek' && i % 2 === 0) { const mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, ix = (cx - mx) * 0.15, iy = (cy - my) * 0.15; g.beginPath(); g.moveTo(p[0] + ix + (q[0] - p[0]) * 0.15, p[1] + iy + (q[1] - p[1]) * 0.15); g.lineTo(q[0] + ix - (q[0] - p[0]) * 0.15, q[1] + iy - (q[1] - p[1]) * 0.15); g.stroke(); } });
      if (k === 'del') { g.lineWidth = 2.5; g.beginPath(); g.arc(cx, cy, r * 0.62, 0, TAU); g.stroke(); }
      V.forEach(p => { ball(g, p[0], p[1], 10, '#444', INK); txt(g, 'C', p[0], p[1] + 4, { f: F(10, 700), c: '#fff' }); const hx = cx + (p[0] - cx) * 1.45, hy = cy + (p[1] - cy) * 1.45; g.strokeStyle = INK2; g.lineWidth = 1.5; g.beginPath(); g.moveTo(cx + (p[0] - cx) * 1.12, cy + (p[1] - cy) * 1.12); g.lineTo(cx + (p[0] - cx) * 1.35, cy + (p[1] - cy) * 1.35); g.stroke(); txt(g, 'H', hx, hy + 4, { f: F(11, 600), c: INK2 }); }); });
    seg(body.querySelector('.bz-pick'), v => { k = v; read.innerHTML = R[v]; lp.poke(); }); read.innerHTML = R.del;
  }, ['Structure of benzene', 'Organic mechanisms'], ['ca-29-3']);

  /* ================= A Level reaction graph ================= */
  Object.assign(Q.G, { arene: 'Arene (benzene)', alkylarene: 'Methylbenzene', nitroarene: 'Nitrobenzene', phenylamine: 'Phenylamine', diazonium: 'Diazonium salt', azo: 'Azo dye', haloarene: 'Halogenoarene', benzoic: 'Benzoic acid', phenol: 'Phenol', phenoxide: 'Sodium phenoxide', tbp: '2,4,6-tribromophenol', nitrophenol: '2- / 4-nitrophenol', acylcl: 'Acyl chloride', amide: 'Amide', amine2: 'Secondary amine', phenylket: 'Phenyl ketone', nsubamide: 'N-substituted amide' });
  Object.assign(Q.EX, { arene: 'benzene, C₆H₆', alkylarene: 'C₆H₅CH₃', nitroarene: 'C₆H₅NO₂', phenylamine: 'C₆H₅NH₂', diazonium: 'C₆H₅N₂⁺Cl⁻', azo: 'C₆H₅–N=N–C₆H₄OH', haloarene: 'chlorobenzene, C₆H₅Cl', benzoic: 'C₆H₅COOH', phenol: 'C₆H₅OH', phenoxide: 'C₆H₅O⁻Na⁺', tbp: 'C₆H₂Br₃OH', nitrophenol: 'O₂NC₆H₄OH', acylcl: 'ethanoyl chloride, CH₃COCl', amide: 'ethanamide, CH₃CONH₂', amine2: 'diethylamine', phenylket: 'phenylethanone, C₆H₅COCH₃', nsubamide: 'N-ethylethanamide' });
  ['arene', 'alkylarene', 'nitroarene', 'phenylamine', 'diazonium', 'azo', 'haloarene', 'benzoic', 'phenol', 'phenoxide', 'tbp', 'nitrophenol', 'acylcl', 'amide', 'amine2', 'phenylket', 'nsubamide'].forEach(k => Q.Aonly.add(k));
  [['arene', 'nitroarene', 'conc. HNO₃ + conc. H₂SO₄, below 55 °C', 'electrophilic substitution'], ['arene', 'haloarene', 'Cl₂ (or Br₂) with AlCl₃ (or FeBr₃) halogen carrier, room temperature', 'electrophilic substitution'],
   ['arene', 'alkylarene', 'CH₃Cl + AlCl₃, heat (Friedel–Crafts alkylation)', 'electrophilic substitution'], ['arene', 'phenylket', 'CH₃COCl + AlCl₃, heat (Friedel–Crafts acylation)', 'electrophilic substitution'],
   ['alkylarene', 'benzoic', 'hot alkaline KMnO₄, then dilute acid (side chain oxidised)', 'oxidation'], ['alkylarene', 'haloarene', 'Cl₂ + AlCl₃: ring substitution at 2- and 4- positions', 'electrophilic substitution'], ['alkylarene', 'halo', 'Cl₂ in UV light: substitution on the CH₃ side chain', 'free-radical substitution'],
   ['nitroarene', 'phenylamine', 'Sn + conc. HCl, heat under reflux, then NaOH(aq)', 'reduction'], ['phenylamine', 'diazonium', 'NaNO₂ + HCl (HNO₂), below 10 °C', 'diazotisation'], ['diazonium', 'azo', 'phenol in NaOH(aq), below 10 °C (coupling)', 'electrophilic substitution'], ['diazonium', 'phenol', 'warm with water above 10 °C (N₂ given off)', 'hydrolysis'],
   ['phenylamine', 'tbp', 'Br₂(aq), room temperature: white ppt of 2,4,6-tribromophenylamine', 'electrophilic substitution'], ['phenol', 'tbp', 'Br₂(aq), room temperature, no catalyst', 'electrophilic substitution'], ['phenol', 'nitrophenol', 'dilute HNO₃, room temperature', 'electrophilic substitution'],
   ['phenol', 'phenoxide', 'NaOH(aq) or Na (but not Na₂CO₃: phenol is too weak an acid)', 'acid–base / redox'], ['phenol', 'ester', 'an acyl chloride, room temperature (not a carboxylic acid)', 'addition–elimination'],
   ['acid', 'acylcl', 'SOCl₂, PCl₅ or PCl₃', 'substitution'], ['acylcl', 'acid', 'water, room temperature (steamy HCl fumes)', 'addition–elimination'], ['acylcl', 'ester', 'an alcohol or phenol, room temperature', 'addition–elimination'], ['acylcl', 'amide', 'concentrated NH₃', 'addition–elimination'], ['acylcl', 'nsubamide', 'a primary amine', 'addition–elimination'],
   ['alc1', 'ester', 'an acyl chloride, room temperature', 'addition–elimination'], ['amide', 'acid', 'dilute acid or alkali, heat under reflux', 'hydrolysis'], ['amide', 'amine', 'LiAlH₄ in dry ether', 'reduction'], ['nitrile', 'amine', 'H₂ with Ni catalyst, or LiAlH₄', 'reduction'],
   ['amine', 'amine2', 'a halogenoalkane, heat in ethanol', 'nucleophilic substitution'], ['amine', 'nsubamide', 'an acyl chloride', 'addition–elimination'], ['haloarene', 'phenol', 'no reaction under normal conditions: the C–Cl bond is strengthened by the delocalised ring', '(very unreactive)'],
   ['acid', 'salt', 'methanoic acid and ethanedioic acid are further oxidised to CO₂ by acidified KMnO₄', 'oxidation']].forEach(e => Q.E.push(e.concat('A')));
  const OMA = { 'ca-30-1': ['arene', 'alkylarene'], 'ca-31-1': ['haloarene', 'halo'], 'ca-32-1': ['alc1', 'phenol'], 'ca-32-2': ['phenol'], 'ca-33-1': ['acid'], 'ca-33-2': ['ester', 'acylcl'], 'ca-34-1': ['amine', 'amine2'], 'ca-34-3': ['amide'], 'ca-29-1': ['arene', 'phenol', 'acylcl', 'amide', 'amine'] };
  Object.entries(OMA).forEach(([lec, list]) => WG.add('orgmapA@' + lec, Q.orgmap(list, 'A'), null, [lec]));
  WG.add('routeA', Q.routeW('A'), ['Synthesis route finder (A Level)', 'Organic mechanisms'], ['ca-36-1']);

  /* ================= acidity and basicity ================= */
  WG.add('acidity', function (root) {
    const body = frame(root, 'Comparing acid strength', 'The more stable the anion left after losing H⁺, the stronger the acid. Delocalising the negative charge (phenoxide, carboxylate) or pulling electrons away (Cl atoms) stabilises it; alkyl groups push electrons in and destabilise it.');
    const SETS = { oh: [['ethanol', 16, 'CH₃CH₂O⁻: the ethyl group pushes electron density onto O⁻.'], ['water', 15.7, 'OH⁻'], ['phenol', 10, 'C₆H₅O⁻: the charge spreads into the ring (delocalised).'], ['ethanoic acid', 4.76, 'CH₃COO⁻: the charge is shared equally over two O atoms.']],
      cl: [['ethanoic acid', 4.76, 'CH₃COOH'], ['chloroethanoic acid', 2.86, 'one Cl pulls electron density away from COO⁻'], ['dichloroethanoic acid', 1.29, 'two Cl'], ['trichloroethanoic acid', 0.65, 'three Cl: the strongest']] };
    body.innerHTML = `${segHTML([['oh', 'Alcohol · water · phenol · acid'], ['cl', 'Chlorine-substituted acids']], 'oh', 'ac-pick')}<canvas style="margin-top:10px"></canvas><div class="read" style="margin-top:8px"></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 210), read = body.querySelector('.read'); let k = 'oh';
    function draw() { const S = SETS[k]; g.clearRect(0, 0, w, h); txt(g, 'pKa (smaller = stronger acid)', 10, 14, { a: 'left', f: F(11), c: INK3 }); const bw = (w - 20) / S.length;
      S.forEach(([n, p], i) => { const bh = (17 - p) / 17 * (h - 70); g.fillStyle = `hsl(${p * 14},70%,50%)`; rr(g, 10 + i * bw + 12, h - 30 - bh, bw - 24, bh, 6); g.fill(); txt(g, p, 10 + i * bw + bw / 2, h - 36 - bh, { f: F(12, 700), c: INK }); txt(g, n, 10 + i * bw + bw / 2, h - 12, { f: F(11, 600), c: INK2 }); });
      read.innerHTML = S.map(x => `<span><b>${x[0]}</b> (pKa ${x[1]}): ${x[2]}</span>`).join('') + (k === 'oh' ? '<span>Test: phenol reacts with NaOH but not Na₂CO₃; carboxylic acids fizz with Na₂CO₃.</span>' : ''); }
    seg(body.querySelector('.ac-pick'), v => { k = v; draw(); }); draw();
  }, ['Relative acidity', 'Acids and electrochemistry'], ['ca-32-1', 'ca-33-1']);
  WG.add('basicity', function (root) {
    const body = frame(root, 'Comparing base strength', 'A base accepts H⁺ with its nitrogen lone pair. The more available that lone pair, the stronger the base. Alkyl groups push electrons onto N; a benzene ring pulls the lone pair into its delocalised system; in amides the C=O pulls it away.');
    const B = [['ethylamine', 3.4, 'Ethyl group pushes electron density onto N: lone pair more available.'], ['ammonia', 4.8, 'The reference.'], ['phenylamine', 9.4, 'Lone pair delocalised into the ring: much less available.'], ['ethanamide', 14.5, 'Lone pair delocalised onto C=O: amides are neutral.']];
    body.innerHTML = `<canvas></canvas><div class="read" style="margin-top:8px">${B.map(x => `<span><b>${x[0]}</b> (pKb ${x[1]}): ${x[2]}</span>`).join('')}<span>Order of base strength: ethylamine > ammonia > phenylamine > amide.</span></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 200); const bw = (w - 20) / 4; txt(g, 'base strength (taller = stronger)', 10, 14, { a: 'left', f: F(11), c: INK3 });
    B.forEach(([n, p], i) => { const bh = (16 - p) / 16 * (h - 70); g.fillStyle = [BLUE, GRN, SUN, INK3][i]; rr(g, 10 + i * bw + 14, h - 30 - bh, bw - 28, bh, 6); g.fill(); txt(g, 'pKb ' + p, 10 + i * bw + bw / 2, h - 36 - bh, { f: F(11.5, 700), c: INK }); txt(g, n, 10 + i * bw + bw / 2, h - 12, { f: F(11, 600), c: INK2 }); });
  }, ['Relative basicity of amines', 'Acids and electrochemistry'], ['ca-34-1']);

  /* ================= azo dyes ================= */
  WG.add('azo', function (root) {
    const body = frame(root, 'Making an azo dye', 'Nitrobenzene → phenylamine → benzenediazonium chloride → azo dye. The diazonium salt must be kept below 10 °C or it decomposes to phenol and N₂. The –N=N– group joins two rings into one large delocalised system, which absorbs visible light: coloured.');
    const tid = id('t');
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl"><label for="${tid}"><span>Temperature <b></b></span><input id="${tid}" type="range" min="0" max="40" value="5"></label><div class="seg az-pick" style="flex-direction:column;align-items:stretch;border-radius:14px"><button type="button" data-v="0" class="is-on" style="text-align:left">1. Reduce nitrobenzene</button><button type="button" data-v="1" style="text-align:left">2. Diazotise (HNO₂)</button><button type="button" data-v="2" style="text-align:left">3. Couple with phenol</button></div><div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 250), sl = body.querySelector('input'), out = body.querySelector('label b'), read = body.querySelector('.read'); let k = 0;
    const ST = [['C₆H₅NO₂ → C₆H₅NH₂', 'Sn + concentrated HCl, heat under reflux; then NaOH(aq) to free the amine.', '#f2e7a0'], ['C₆H₅NH₂ + HNO₂ + HCl → C₆H₅N₂⁺Cl⁻ + 2H₂O', 'NaNO₂ + HCl made in situ, below 10 °C.', '#f4f4ee'], ['C₆H₅N₂⁺ + C₆H₅OH → C₆H₅N=NC₆H₄OH + H⁺', 'Phenol in NaOH(aq), cold: an orange-yellow precipitate (coupling at the 4-position).', '#f08a24']];
    const B = [];
    const lp = loop(c, dt => { const T = +sl.value, hot = k === 1 && T > 10; g.clearRect(0, 0, w, h); const x = w * 0.4, top = 40, bw = 120, bh = 160;
      g.fillStyle = hot ? '#e9e0d0' : ST[k][2]; g.fillRect(x - bw / 2, top + 50, bw, bh - 50); g.strokeStyle = INK2; g.lineWidth = 2; g.beginPath(); g.moveTo(x - bw / 2, top); g.lineTo(x - bw / 2, top + bh); g.lineTo(x + bw / 2, top + bh); g.lineTo(x + bw / 2, top); g.stroke();
      if (k === 2) for (let i = 0; i < 18; i++) ball(g, x - 50 + (i * 37) % 100, top + bh - 10 - (i * 13) % 40, 3, '#d4600f');
      if (hot && Math.random() < dt * 25) B.push({ x: x + (Math.random() - .5) * 90, y: top + bh - 8 }); for (let i = B.length - 1; i >= 0; i--) { const b = B[i]; b.y -= 60 * dt; if (b.y < top + 50) { B.splice(i, 1); continue; } ball(g, b.x, b.y, 2.5, '#fff', INK3); }
      const ix = w * 0.82; g.fillStyle = '#dfeeff'; g.fillRect(ix - 8, top, 16, bh); const ty = top + bh - (T / 40) * bh; g.fillStyle = T > 10 ? RED : BLUE; g.fillRect(ix - 4, ty, 8, top + bh - ty); txt(g, T + ' °C', ix, top - 8, { f: F(12, 700), c: T > 10 ? RED : INK }); g.strokeStyle = RED; g.setLineDash([3, 3]); const y10 = top + bh - 10 / 40 * bh; g.beginPath(); g.moveTo(ix - 16, y10); g.lineTo(ix + 16, y10); g.stroke(); g.setLineDash([]); txt(g, '10 °C', ix + 20, y10 + 4, { a: 'left', f: F(10.5), c: RED });
      if (hot) txt(g, 'N₂ fizzes: diazonium decomposing!', x, top + 30, { f: F(12, 700), c: RED }); });
    function ui() { out.textContent = sl.value + ' °C'; const hot = k === 1 && +sl.value > 10; read.innerHTML = `<span><b>${ST[k][0]}</b></span><span>${ST[k][1]}</span>${hot ? '<span style="color:#c0392b"><b>Too warm:</b> C₆H₅N₂⁺ + H₂O → C₆H₅OH + N₂ + H⁺. Cool it in ice.</span>' : ''}`; }
    seg(body.querySelector('.az-pick'), v => { k = +v; ui(); lp.poke(); }); sl.addEventListener('input', () => { ui(); lp.poke(); }); ui();
  }, ['Azo dyes', 'Organic mechanisms'], ['ca-34-2']);

  /* ================= amino acids: electrophoresis ================= */
  const AA = [['glycine', 6.0, '#3a64d8'], ['aspartic acid', 2.8, RED], ['lysine', 9.7, GRN]];
  WG.add('electrophoresis', function (root) {
    const body = frame(root, 'Amino acids and electrophoresis', 'An amino acid exists as a zwitterion, ⁺H₃N–CHR–COO⁻. Below its isoelectric point (pI) it is protonated (overall +) and moves to the cathode; above it, it is deprotonated (overall −) and moves to the anode; at pI it does not move. Peptides form when the –COOH of one joins the –NH₂ of the next (peptide bond, water lost).');
    const pid = id('p');
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl"><label for="${pid}"><span>Buffer pH <b></b></span><input id="${pid}" type="range" min="1" max="12" step="0.5" value="6"></label><button type="button" class="btn small" data-go>▶ Run (switch on)</button><div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 240), sl = body.querySelector('input'), out = body.querySelector('label b'), read = body.querySelector('.read'); let T = 0, run = false;
    const lp = loop(c, dt => { if (run) T = Math.min(1, T + dt / 4); g.clearRect(0, 0, w, h); const pH = +sl.value, x0 = 40, x1 = w - 40, mid = (x0 + x1) / 2;
      g.fillStyle = '#eef2f6'; g.fillRect(x0, 30, x1 - x0, h - 60); g.fillStyle = INK; g.fillRect(x0 - 16, 30, 12, h - 60); g.fillStyle = RED; g.fillRect(x1 + 4, 30, 12, h - 60); txt(g, '−', x0 - 10, 24, { f: F(16, 700), c: INK }); txt(g, '+', x1 + 10, 24, { f: F(16, 700), c: RED }); txt(g, 'cathode', x0, h - 10, { a: 'left', f: F(11), c: INK3 }); txt(g, 'anode', x1, h - 10, { a: 'right', f: F(11), c: INK3 });
      AA.forEach(([n, pI, col], i) => { const charge = Math.tanh((pI - pH) * 0.9), x = mid - charge * T * (mid - x0 - 20), y = 60 + i * 55; g.strokeStyle = LINE; g.setLineDash([3, 3]); g.beginPath(); g.moveTo(mid, y - 18); g.lineTo(mid, y + 18); g.stroke(); g.setLineDash([]); rr(g, x - 26, y - 9, 52, 18, 6); g.fillStyle = col; g.fill(); txt(g, n, x, y - 14, { f: F(11, 600), c: col }); txt(g, Math.abs(charge) < 0.15 ? '0' : charge > 0 ? '+' : '−', x, y + 5, { f: F(12, 700), c: '#fff' }); }); });
    function ui() { const pH = +sl.value; out.textContent = pH; read.innerHTML = AA.map(([n, pI]) => `<span><b>${n}</b> (pI ${pI}): ${Math.abs(pI - pH) < 0.25 ? 'at its pI, no overall charge: stays put' : pI > pH ? 'positive (⁺H₃N–…–COOH): moves to the cathode' : 'negative (H₂N–…–COO⁻): moves to the anode'}</span>`).join(''); }
    sl.addEventListener('input', () => { ui(); T = 0; run = false; lp.poke(); }); body.querySelector('[data-go]').addEventListener('click', () => { T = 0; run = true; lp.poke(); }); ui();
  }, ['Amino acids and electrophoresis', 'Organic mechanisms'], ['ca-34-4']);

  /* ================= polymer type and degradation ================= */
  const MONOS = [['CH₂=CHCl', 'add', 'C=C: addition polymer, PVC. Repeat unit –CH₂–CHCl–.'], ['HOOC–C₆H₄–COOH + HO–CH₂CH₂–OH', 'cond', 'dicarboxylic acid + diol: condensation polyester (PET); water lost.'], ['H₂N–(CH₂)₆–NH₂ + ClOC–(CH₂)₄–COCl', 'cond', 'diamine + diacyl chloride: polyamide (nylon 6,6); HCl lost.'],
    ['CH₂=CH–C₆H₅', 'add', 'C=C: addition polymer, poly(phenylethene) (polystyrene).'], ['H₂N–CH(CH₃)–COOH', 'cond', 'an amino acid has both groups: forms a polypeptide/protein; water lost.'], ['HO–CH(CH₃)–COOH', 'cond', 'a hydroxy acid has both groups: forms poly(lactic acid), a polyester; water lost.'], ['CF₂=CF₂', 'add', 'C=C: addition polymer, PTFE.']];
  WG.add('polytype', function (root) {
    const body = frame(root, 'Addition or condensation?', 'Look at the functional groups. A C=C means addition polymerisation (one product). Two reacting groups (–COOH with –OH or –NH₂, or one monomer with both) mean condensation polymerisation (a small molecule is lost).');
    body.innerHTML = `<div class="pt-q"></div><div style="display:flex;flex-wrap:wrap;gap:8px;margin:10px 0"><button type="button" class="btn small" data-a="add">Addition</button><button type="button" class="btn small" data-a="cond">Condensation</button><button type="button" class="btn small ghost" data-a="next">Next monomer</button></div><div class="read pt-r"><span>Which kind of polymer does this make?</span></div>`;
    let i = 0, score = 0, tries = 0; const q = body.querySelector('.pt-q'), r = body.querySelector('.pt-r');
    const show = () => { q.innerHTML = `<div class="panel" style="padding:16px 18px;font:600 20px var(--sans,inherit);text-align:center">${MONOS[i][0]}</div>`; r.innerHTML = `<span>Which kind of polymer does this make? (${score}/${tries} so far)</span>`; };
    body.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b) return; const a = b.dataset.a; if (a === 'next') { i = (i + 1) % MONOS.length; show(); return; } tries++; const ok = a === MONOS[i][1]; if (ok) score++;
      r.innerHTML = `<span class="big" style="color:${ok ? GRN : RED}">${ok ? 'Correct ✓' : 'Not quite'}</span><span>${MONOS[i][2]}</span><span>${score}/${tries} correct</span>`; }); show();
  }, ['Predicting the type of polymerisation', 'Organic mechanisms'], ['ca-35-2']);
  WG.add('degrade', function (root) {
    const body = frame(root, 'Which polymers break down?', 'Polyalkenes have non-polar C–C and C–H bonds: they are chemically inert and non-biodegradable. Polyesters and polyamides have polar ester/amide links that can be hydrolysed (by acids, alkalis or enzymes), so they are biodegradable. Polymers with C=O groups can be photodegradable.');
    const tid = id('y'); const P = [['poly(ethene)', 0.0005, 'non-biodegradable: C–C and C–H only'], ['PVC', 0.0004, 'non-biodegradable; burning gives toxic HCl'], ['PET (polyester)', 0.004, 'hydrolysed very slowly; can be recycled chemically'], ['poly(lactic acid)', 0.35, 'biodegradable polyester (made from plant sugars)'], ['nylon (polyamide)', 0.01, 'amide links can be hydrolysed (slowly)']];
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl"><label for="${tid}"><span>Years in compost <b></b></span><input id="${tid}" type="range" min="0" max="10" step="0.5" value="2"></label><div class="read">${P.map(p => `<span><b>${p[0]}</b>: ${p[2]}</span>`).join('')}</div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 230), sl = body.querySelector('input'), out = body.querySelector('label b');
    function draw() { const y = +sl.value; out.textContent = y; g.clearRect(0, 0, w, h); const bh = (h - 30) / P.length; P.forEach(([n, k], i) => { const left = Math.exp(-k * y * 3), yy = 10 + i * bh; txt(g, n, 8, yy + bh / 2, { a: 'left', f: F(11.5, 600), c: INK }); g.fillStyle = 'rgba(10,36,64,.08)'; rr(g, 120, yy + 4, w - 140, bh - 12, 5); g.fill(); g.fillStyle = left > 0.5 ? INK3 : GRN; rr(g, 120, yy + 4, (w - 140) * left, bh - 12, 5); g.fill(); txt(g, Math.round(left * 100) + '% left', left > 0.7 ? 114 + (w - 140) * left : 126 + (w - 140) * left, yy + bh / 2 + 2, { a: left > 0.7 ? 'right' : 'left', f: F(10.5, 600), c: left > 0.7 ? '#fff' : INK2 }); }); }
    sl.addEventListener('input', draw); draw();
  }, ['Degradable polymers', 'Organic mechanisms'], ['ca-35-3']);

  /* ================= gas–liquid chromatography ================= */
  const GLC = [['propan-1-ol', 97, 2.2, 0.3], ['ethanol', 78, 1.4, 0.5], ['butan-1-ol', 118, 3.4, 0.2]];
  WG.add('glc', function (root) {
    const body = frame(root, 'Gas–liquid chromatography', 'The carrier gas (mobile phase) carries the vaporised sample through a column coated with a liquid (stationary phase). Substances that are more volatile or less soluble in the liquid come out first (shorter retention time). Peak area is proportional to the amount.');
    const tid = id('t');
    body.innerHTML = `<div class="fig-split"><canvas></canvas><div class="ctl"><label for="${tid}"><span>Column temperature <b></b></span><input id="${tid}" type="range" min="60" max="140" value="90"></label><div class="read"></div></div></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 240), sl = body.querySelector('input'), out = body.querySelector('label b'), read = body.querySelector('.read');
    function draw() { const T = +sl.value, f = 90 / T; out.textContent = T + ' °C'; g.clearRect(0, 0, w, h); const x0 = 30, y0 = h - 30, gw = w - 50, gh = h - 60, tmax = 5; g.strokeStyle = INK2; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x0, 10); g.lineTo(x0, y0); g.lineTo(x0 + gw, y0); g.stroke(); txt(g, 'retention time / min →', x0 + gw, y0 + 20, { a: 'right', f: F(11), c: INK3 });
      g.strokeStyle = BLUE; g.lineWidth = 2; g.beginPath(); for (let px = 0; px <= gw; px++) { const t = px / gw * tmax; let y = 0; GLC.forEach(([n, bp, rt, amt]) => { const r = rt * f, s = 0.08 * r; y += amt / s * Math.exp(-((t - r) ** 2) / (2 * s * s)); }); const Y = y0 - Math.min(gh, y * gh * 0.1); px ? g.lineTo(x0 + px, Y) : g.moveTo(x0 + px, Y); } g.stroke();
      GLC.forEach(([n, bp, rt, amt]) => { const r = rt * f, s = 0.08 * r, pk = amt / s; txt(g, n, x0 + r / tmax * gw, y0 - Math.min(gh, pk * gh * 0.1) - 8, { f: F(11, 600), c: INK }); });
      const tot = GLC.reduce((a, x) => a + x[3], 0); read.innerHTML = GLC.slice().sort((a, b) => a[2] - b[2]).map(([n, bp, rt, amt]) => `<span><b>${n}</b> (b.p. ${bp} °C): ${(rt * f).toFixed(1)} min · area ${Math.round(amt / tot * 100)}%</span>`).join('') + '<span>A hotter column shortens every retention time.</span>'; }
    sl.addEventListener('input', draw); draw();
  }, ['Gas–liquid chromatography', 'Organic chemistry and analysis'], ['ca-37-2']);

  /* ================= carbon-13 NMR ================= */
  const C13 = { ethanol: [['CH₃–CH₂–OH', [['CH₃', 18], ['CH₂–O', 58]]]], 'propan-1-ol': [['CH₃–CH₂–CH₂–OH', [['CH₃', 10], ['CH₂', 26], ['CH₂–O', 64]]]], 'propan-2-ol': [['(CH₃)₂CH–OH', [['2 × CH₃ (equivalent)', 25], ['CH–O', 64]]]],
    propanone: [['CH₃–CO–CH₃', [['2 × CH₃ (equivalent)', 30], ['C=O ketone', 206]]]], butanone: [['CH₃–CO–CH₂–CH₃', [['CH₃ (end)', 8], ['CH₃–C=O', 29], ['CH₂', 37], ['C=O ketone', 209]]]], 'ethyl ethanoate': [['CH₃–COO–CH₂–CH₃', [['CH₃ (ethyl)', 14], ['CH₃–C=O', 21], ['O–CH₂', 60], ['C=O ester', 171]]]], methylbenzene: [['C₆H₅–CH₃', [['CH₃', 21], ['ring C (4 environments)', 125], ['', 128], ['', 129], ['ring C–CH₃', 138]]]] };
  WG.add('c13', function (root) {
    const body = frame(root, 'Carbon-13 NMR', 'Each peak is a different carbon environment; the chemical shift δ tells you the type (C–C 5–40, C–O 50–90, C=C and aromatic 110–160, C=O 160–220 ppm). Equivalent carbons (by symmetry) give one peak. Peak heights are not used.');
    body.innerHTML = `<div class="ctl" style="margin-bottom:8px"><label><span>Compound</span><select>${Object.keys(C13).map(k => `<option>${k}</option>`).join('')}</select></label></div><canvas></canvas><div class="read" style="margin-top:8px"></div>`;
    const c = body.querySelector('canvas'), { g, w, h } = cv(c, 210), sel = body.querySelector('select'), read = body.querySelector('.read');
    function draw() { const [f, pk] = C13[sel.value][0]; g.clearRect(0, 0, w, h); const x0 = 20, x1 = w - 20, y0 = h - 34, X = d => x1 - (d / 220) * (x1 - x0);
      [[5, 40, 'C–C'], [50, 90, 'C–O'], [110, 160, 'C=C / ring'], [160, 220, 'C=O']].forEach(([a, b, lab], i) => { g.fillStyle = ['rgba(11,95,202,.06)', 'rgba(192,57,43,.06)', 'rgba(142,68,173,.07)', 'rgba(31,138,76,.07)'][i]; g.fillRect(X(b), 10, X(a) - X(b), y0 - 10); txt(g, lab, (X(a) + X(b)) / 2, 22, { f: F(10.5), c: INK3 }); });
      g.strokeStyle = INK2; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y0); g.stroke(); for (let d = 0; d <= 220; d += 20) { txt(g, d, X(d), y0 + 16, { f: F(10), c: INK3 }); } txt(g, 'δ / ppm', x0, y0 + 30, { a: 'left', f: F(10.5), c: INK3 });
      pk.forEach(([lab, d], i) => { g.strokeStyle = BLUE; g.lineWidth = 3; g.beginPath(); g.moveTo(X(d), y0); g.lineTo(X(d), 50 + (i % 2) * 18); g.stroke(); txt(g, d, X(d), 44 + (i % 2) * 18, { f: F(11, 700), c: BLUE }); });
      read.innerHTML = `<span><b>${f}</b></span><span class="big" style="font-size:18px">${pk.length} peak${pk.length > 1 ? 's' : ''}</span>${pk.filter(p => p[0]).map(p => `<span>δ ≈ ${p[1]}: ${p[0]}</span>`).join('')}`; }
    sel.addEventListener('change', draw); draw();
  }, ['Carbon-13 NMR', 'Organic chemistry and analysis'], ['ca-37-3']);

  /* ================= reuse and Chem Lab ================= */
  [['isomers', 'ca-29-4'], ['polymer', 'ca-35-1'], ['chromatography', 'ca-37-1'], ['polarise', 'ca-27-1'], ['group2', 'ca-27-1']].forEach(([n, l]) => WG.add(n, null, null, [l]));
  const LAB = { daniell: ['Zinc–copper cell (Daniell cell)', '+1.10 V once the salt bridge is in.', ['ca-24-2']], cuag: ['Copper–silver cell', 'Silver is the positive electrode.', ['ca-24-2']], fecell: ['Fe³⁺/Fe²⁺ half-cell with platinum', 'An ion/ion half-cell against zinc.', ['ca-24-2']], nernst: ['Effect of concentration (Nernst)', 'Dilute the Cu²⁺ and watch E fall.', ['ca-24-2']],
    elcu: ['Electrolysis of copper(II) sulfate', 'Copper deposited at the cathode.', ['ca-24-1']], phcurve: ['pH curve: weak acid + strong base', 'pH = pKa at half-neutralisation.', ['ca-25-1']], clock: ['Iodine clock reaction', 'Initial rate from 1/t.', ['ca-26-1']],
    vanad: ['Oxidation states of vanadium', 'Zinc reduces V(+5) step by step: yellow → blue → green → violet.', ['ca-28-1']], cucl4: ['Ligand exchange: Cu²⁺ + Cl⁻', 'Blue → yellow-green, and back with water.', ['ca-28-2', 'ca-28-5']], cunh3: ['Ligand exchange: Cu²⁺ + NH₃', 'Deep blue [Cu(NH₃)₄(H₂O)₂]²⁺.', ['ca-28-2', 'ca-28-5']],
    cobaltA: ['Cobalt(II) complexes', 'Pink to blue with conc. HCl.', ['ca-28-2']], cui: ['Copper(II) and iodide: redox titration', 'CuI + I₂, then thiosulfate.', ['ca-28-2']], cr: ['Chromium(III) hydroxide', 'Amphoteric: dissolves in excess OH⁻.', ['ca-28-1']],
    phbr: ['Phenol + bromine water', 'White 2,4,6-tribromophenol.', ['ca-32-2']], phfe: ['Phenol + iron(III) chloride', 'Violet colour.', ['ca-32-2']], acylw: ['Ethanoyl chloride + water', 'Misty HCl fumes; AgCl with AgNO₃.', ['ca-33-3']], acyle: ['Ethanoyl chloride + ethanol', 'An ester, no catalyst needed.', ['ca-33-2', 'ca-32-1']], hydro: ['Hydrolysis of halogenoalkanes', 'Compare with halogenoarenes (no reaction).', ['ca-31-1']] };
  const byLec = {}; Object.entries(LAB).forEach(([k, L]) => L[2].forEach(l => (byLec[l] = byLec[l] || []).push(k)));
  Object.entries(byLec).forEach(([lec, ids]) => WG.add('lab@' + lec, function (root) {
    root.className = 'fig lab-fig';
    root.innerHTML = `<div class="fig-head"><h3 class="lab-h">Try it in Chem Lab</h3><span class="live-dot" style="background:none">${ids.length > 1 ? ids.length + ' experiments' : 'Experiment'}</span></div><div class="lab-list">${ids.map(id => `<div class="lab-card-in"><div><b>${esc(LAB[id][0])}</b><p>${esc(LAB[id][1])}</p></div><a class="btn small" href="lab/#exp=${id}" target="_blank" rel="noopener">Open ↗</a></div>`).join('')}</div><p class="fig-note">The apparatus is set up for you and the method runs by itself, with the equations shown as each reaction happens.</p>`;
  }, null, [lec]));
})();
