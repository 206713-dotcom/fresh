/* Fresh Practical · Biology: what food, enzymes and living things do.
   It adds to ../lab3d/chem.js, which keeps the amounts, temperatures and time steps.
   Amounts of food substances are in units where 0.1 per cm³ is a 1% solution.
   The words follow the Cambridge IGCSE Biology 0610 food tests. It also runs in node (module.exports). */
(function (root) {
  'use strict';
  const C = root.CHEM || require('../lab3d/chem.js'), AQ = C.AQ, SO = C.SO, BIO = {};
  const amt = C.amt, conc = C.conc, clamp = (x, a, b) => Math.max(a, Math.min(b, x));

  Object.assign(AQ, {
    starch: { z: 0, n: 'starch' }, glucose: { z: 0, n: 'glucose' }, maltose: { z: 0, n: 'maltose' }, sucrose: { z: 0, n: 'sucrose' },
    protein: { z: 0, n: 'protein' }, lipid: { z: 0, n: 'fat or oil' }, vitC: { z: 0, n: 'vitamin C' }, milk: { z: 0, n: 'milk' },
    benedict: { z: 0, n: "Benedict's solution" }, redCu: { z: 0, n: 'copper(I) oxide' }, biuret: { z: 0, n: 'biuret reagent' }, DCPIP: { z: 0, n: 'DCPIP' },
    ethanol: { z: 0, n: 'ethanol' }, chloro: { z: 0, n: 'chlorophyll' }, HCO3ind: { z: 0, n: 'hydrogencarbonate indicator' },
    amylase: { z: 0, n: 'amylase' }, catalase: { z: 0, n: 'catalase' }, dead: { z: 0, n: 'denatured enzyme' }, yeast: { z: 0, n: 'yeast' }, deadYeast: { z: 0, n: 'dead yeast' },
  });
  AQ.I2.w = 'orange-brown'; AQ.I2.col = 0xa8520c;
  Object.assign(SO, {
    potatoBits: { n: 'chopped potato', col: 0xf0e3b0, w: 'pale yellow', piece: 'chips', M: 100, live: { catalase: 0.12 } },
    liverBits: { n: 'chopped liver', col: 0x6e2320, w: 'dark red', piece: 'chips', M: 100, live: { catalase: 0.4 } },
    boiledLiver: { n: 'boiled liver', col: 0x8a6a58, w: 'brown', piece: 'chips', M: 100, live: {} },
    MnO2: SO.MnO2,
  });
  // what one gram of each food puts into the water (units), and how it looks
  const FOOD = BIO.FOOD = {
    bread: { n: 'bread', col: 0xe3c68f, w: 'pale brown', starch: 0.42, protein: 0.09 },
    potato: { n: 'mashed potato', col: 0xf0e3b0, w: 'pale yellow', starch: 0.3, vitC: 0.004 },
    rice: { n: 'crushed rice', col: 0xf6f3e6, w: 'white', starch: 0.7, protein: 0.07 },
    egg: { n: 'egg white', col: 0xf6f2de, w: 'white', protein: 0.4 },
    cheese: { n: 'grated cheese', col: 0xf0bd4c, w: 'yellow', protein: 0.35, lipid: 0.35 },
    glu: { n: 'glucose powder', col: 0xfbfbf8, w: 'white', glucose: 1 },
    honey: { n: 'honey', col: 0xd9962a, w: 'golden', glucose: 0.8 },
    sugar: { n: 'table sugar (sucrose)', col: 0xfdfdfb, w: 'white', sucrose: 1 },
    crisps: { n: 'crushed crisps', col: 0xe8b94a, w: 'yellow', starch: 0.5, lipid: 0.34, protein: 0.06 },
    nuts: { n: 'crushed peanuts', col: 0xcaa06a, w: 'pale brown', lipid: 0.5, protein: 0.26 },
  };
  for (const k in FOOD) { const f = FOOD[k]; SO['food:' + k] = { n: f.n, col: f.col, w: f.w, M: 1000, food: f, suspend: true }; }
  const KEEP = ['starch', 'glucose', 'maltose', 'sucrose', 'protein', 'lipid', 'vitC'];

  // buffers hold the pH steady
  [4, 7, 9].forEach(p => { AQ['buf' + p] = { z: 0, n: `pH ${p} buffer` }; });
  const pH0 = C.pH; C.pH = v => { if (v.vol > 0.01) for (const p of [4, 7, 9]) if (conc(v, 'buf' + p) > 0.005) return p; return pH0(v); };

  /* ---------------- how fast an enzyme works ---------------- */
  // the rate doubles about every 10 °C up to 40 °C; above that the enzyme is denatured
  BIO.tempRate = T => (T <= 40 ? Math.pow(2, (T - 40) / 10) : Math.max(0, 1 - (T - 40) / 22));
  BIO.pHRate = (p, best) => Math.exp(-Math.pow((p - best) / 1.6, 2));
  const denature = (v, k, dt) => { if (v.T > 48 && amt(v, k) > 1e-7) { const n = amt(v, k) * (1 - Math.exp(-dt * (v.T - 48) / 90)); v.m[k] -= n; v.m.dead = (v.m.dead || 0) + n; } };

  // move one vessel on by dt seconds of lab time
  BIO.step = function (v, dt) {
    const recs = [], take = (k, n) => { v.m[k] = (v.m[k] || 0) - n; if (v.m[k] < 1e-9) delete v.m[k]; }, give = (k, n) => { v.m[k] = (v.m[k] || 0) + n; };
    if (v.vol < 0.05) return recs; const pH = C.pH(v);
    // food breaks up in the water (or its fat dissolves in ethanol)
    for (const k of Object.keys(v.m)) { const s = SO[k]; if (!s || !s.food) continue; const n = v.m[k], e = Math.min(n, n * (1 - Math.exp(-dt / 1.2)) + 0.02), wet = v.vol - amt(v, 'ethanol') > 0.05; KEEP.forEach(q => { if (s.food[q] && (wet || q === 'lipid')) give(q, s.food[q] * e); }); if (wet) { take(k, e); give('milk', e * (s.food.glucose || s.food.sucrose ? 0 : 0.03)); } else if (s.food.lipid) { v.fatOut = true; } recs.push({ eq: '', why: '', ext: e, key: 'quiet' }); if (!wet) { take(k, 0); v.m[k] = n; KEEP.forEach(q => { if (q === 'lipid' && s.food[q]) { const cap = s.food[q] * n; if (v.m.lipid > cap) v.m.lipid = cap; } }); if ((v.m.lipid || 0) >= (s.food.lipid || 0) * n * 0.98) recs.pop(); } }
    // Benedict's solution with a reducing sugar, when hot
    const red = amt(v, 'glucose') + amt(v, 'maltose');
    if (v.T >= 60 && amt(v, 'benedict') > 1e-6 && red > 1e-6) { const e = Math.min(amt(v, 'benedict'), red, Math.max(0.0004, Math.min(amt(v, 'benedict'), red) * (1 - Math.exp(-dt * (v.T - 45) / 260)))); let left = e; ['glucose', 'maltose'].forEach(k => { const q = Math.min(left, amt(v, k)); if (q > 0) { take(k, q); left -= q; } }); take('benedict', e); give('redCu', e); recs.push({ eq: '', why: 'a reducing sugar is present', ext: e, key: 'benedict' }); }
    // amylase: starch → maltose, best at pH 7 and 37–40 °C
    denature(v, 'amylase', dt); denature(v, 'catalase', dt);
    if (amt(v, 'amylase') > 1e-7 && amt(v, 'starch') > 1e-7) { const e = Math.min(amt(v, 'starch'), dt * conc(v, 'amylase') * v.vol * 0.04 * BIO.tempRate(v.T) * BIO.pHRate(pH, 7)); if (e > 0) { take('starch', e); give('maltose', e); recs.push({ eq: '', why: 'amylase breaks down starch to maltose', ext: e, key: 'amylase' }); } }
    // catalase in tissue (or in solution): hydrogen peroxide → water + oxygen
    let cat = amt(v, 'catalase') * 0.5; for (const k in v.m) { const s = SO[k]; if (s && s.live && s.live.catalase) cat += s.live.catalase * v.m[k] / 10; }
    if (cat > 0 && amt(v, 'H2O2') > 1e-6) { const e = Math.min(amt(v, 'H2O2'), dt * cat * 0.35 * Math.min(1.4, conc(v, 'H2O2') * 1.6) * BIO.tempRate(v.T) * BIO.pHRate(pH, 7)); if (e > 1e-7) { take('H2O2', e); v.gas.O2 = (v.gas.O2 || 0) + e / 2; recs.push({ eq: '2H2O2 → 2H2O + O2', why: 'catalase speeds up the breakdown of hydrogen peroxide', ext: e, rate: cat > 0.3 ? 'vigorous' : 'fast', key: 'catalase' }); } }
    // yeast respires glucose without oxygen
    if (v.T > 50 && amt(v, 'yeast') > 0) { const n = amt(v, 'yeast') * (1 - Math.exp(-dt * (v.T - 50) / 60)); take('yeast', n); give('deadYeast', n); }
    if (amt(v, 'yeast') > 1e-7 && amt(v, 'glucose') > 1e-7) { const e = Math.min(amt(v, 'glucose'), dt * amt(v, 'yeast') * 0.03 * BIO.tempRate(v.T)); if (e > 1e-7) { take('glucose', e); v.gas.CO2 = (v.gas.CO2 || 0) + e * 2; recs.push({ eq: '', why: 'yeast respires: glucose → alcohol + carbon dioxide', ext: e, rate: 'slow', key: 'yeast' }); } }
    return recs;
  };
  C.boils = v => (v.m.ethanol > v.vol * 0.5 ? 78 : 100);      // ethanol boils at 78 °C
  const step0 = C.step; C.step = function (v, dt) { const a = BIO.step(v, dt); const r = step0(v, dt); v.T = Math.min(v.T, C.boils(v)); return a.concat(r, instant(v)); };
  // DCPIP loses its colour at once
  const instant = v => { const e = Math.min(amt(v, 'DCPIP'), amt(v, 'vitC')); if (e > 1e-8) { v.m.DCPIP -= e; v.m.vitC -= e; ['DCPIP', 'vitC'].forEach(k => { if (v.m[k] < 1e-8) delete v.m[k]; }); return [{ eq: '', why: 'vitamin C is present', ext: e, key: 'dcpip' }]; } return []; };
  ['transfer'].forEach(f => { const g = C[f]; C[f] = function (s, d, k, o) { const r = g(s, d, k, o); return r.concat(instant(d)); }; });
  const add0 = C.addStock; C.addStock = function (d, s, n) { const r = add0(d, s, n); return r.concat(instant(d)); };

  /* ---------------- what it looks like ---------------- */
  const BEN = [[0.02, 0x2f86e0, 'blue'], [0.2, 0x4f9a4a, 'green'], [0.42, 0xd9c23a, 'yellow'], [0.7, 0xe07f22, 'orange'], [2, 0xb23a1e, 'brick-red']];
  const look0 = C.look;
  // the test result showing in a vessel: { id, col, w, op (cloudy) }
  BIO.shows = function (v) {
    if (v.vol < 0.02) return null; const c = k => conc(v, k), r = [];
    if (c('I2') > 2e-4) r.push(c('starch') > 0.0015 ? { id: 'starch', col: c('starch') > 0.02 ? 0x14142e : 0x2a2750, w: 'blue-black', op: 0.95 } : { id: 'iodine', col: 0xb8651a, w: 'orange-brown', op: 0.55 });
    const b = c('benedict'), u = c('redCu'); if (b + u > 0.002) { const f = u / (b + u); const s = BEN.find(q => f <= q[0]); r.push({ id: 'benedict', col: s[1], w: s[2], op: s[2] === 'blue' ? 0.62 : 0.92 }); }
    if (c('biuret') > 0.002) r.push(c('protein') > 0.006 ? { id: 'biuret', col: 0x7d49a8, w: 'purple', op: 0.82 } : { id: 'biuret', col: 0x5aa2e6, w: 'blue', op: 0.55 });
    if (c('DCPIP') > 1e-5) r.push({ id: 'dcpip', col: 0x1c3fa8, w: 'blue', op: 0.88 });
    if (c('ethanol') > 0.02 && c('lipid') > 0.004 && 1 - c('ethanol') - c('lipid') > 0.3) r.push({ id: 'emulsion', col: 0xf7f7f3, w: 'cloudy white', op: 0.94 });
    if (c('chloro') > 0.0005) r.push({ id: 'chloro', col: 0x4e9a35, w: 'green', op: 0.75 });
    if (c('HCO3ind') > 0.002) r.push({ id: 'hco3', col: 0xc0392b, w: 'red', op: 0.6 });
    if (!r.length && c('yeast') + c('deadYeast') > 0.002) r.push({ id: 'yeast', col: 0xd9c8a0, w: 'cloudy pale brown', op: 0.85 });
    if (!r.length && c('milk') > 0.0006) r.push({ id: 'food', col: 0xefe6cc, w: 'cloudy', op: Math.min(0.88, 0.35 + c('milk') * 30) });
    return r[0] || null;
  };
  C.look = function (v) { const l = look0(v), s = BIO.shows(v); if (s) { l.col = s.col; l.a = s.op; l.w = s.w; } for (const p of l.pieces) void p; return l; };
  const snap0 = C.snap; C.snap = v => { const s = snap0(v), q = BIO.shows(v); s.id = q && q.id; s.w = v.vol > 0.01 ? (q ? q.w : 'colourless') : null; s.cloud = conc(v, 'starch') + conc(v, 'protein') > 0.0005; s.food = Object.keys(v.m).some(k => SO[k] && SO[k].food); s.oil = v.vol > 0.05 && conc(v, 'lipid') > 0.004 && conc(v, 'milk') < 0.002 && conc(v, 'ethanol') < 0.02; return s; };

  const MEAN = { starch: 'starch is present', iodine: 'there is no starch', purple: 'protein is present', emulsion: 'fat or oil is present', dcpip: 'vitamin C is present' };
  const desc0 = C.describe;
  C.describe = function (a, b, recs, o) {
    o = o || {}; const see = [], why = [], has = k => recs.some(r => r.key === k), W = (w, eq) => why.push({ eq: eq || '', w });
    if (has('catalase')) { const r = recs.find(q => q.key === 'catalase'); see.push(r.rate === 'vigorous' ? 'vigorous effervescence (fizzing) and a tall white foam' : 'effervescence (fizzing): bubbles of gas are given off'); W(r.why, r.eq); }
    else if (has('yeast')) { see.push('bubbles of gas are given off'); W('yeast respires: glucose → alcohol + carbon dioxide'); }
    else if (Object.keys(b.gas).some(g => g !== 'H2O' && (b.gas[g] || 0) > (a.gas[g] || 0) + 1e-5) || Object.keys(b.s).some(k => SO[k].ppt)) return desc0(a, b, recs, o);
    if (has('dcpip') && b.id !== 'dcpip') { see.push('the blue DCPIP turns colourless'); W(MEAN.dcpip); }
    else if (b.id && (b.w !== a.w || b.id !== a.id)) {
      if (b.id === 'emulsion') { see.push('a cloudy white emulsion forms'); W(MEAN.emulsion); }
      else if (b.id === 'food' || b.id === 'yeast') see.push(`a ${b.w} mixture`);
      else if (a.w && a.id === b.id) { see.push(`the mixture turns from ${a.w} to ${b.w}`); if (b.id === 'benedict') W('reducing sugar is present'); if (b.id === 'biuret' && b.w === 'purple') W(MEAN.purple); }
      else if (b.id === 'starch') { see.push(`the iodine solution turns from orange-brown to blue-black`); W(MEAN.starch); }
      else if (b.id === 'iodine') { see.push(a.id === 'starch' ? 'the blue-black colour fades to orange-brown' : 'the iodine solution stays orange-brown'); if (a.w) W(MEAN.iodine); }
      else if (b.id === 'biuret') { see.push(b.w === 'purple' ? 'the mixture turns from blue to purple' : 'the mixture is blue'); if (a.w) W(b.w === 'purple' ? MEAN.purple : 'there is no protein'); }
      else if (b.id === 'benedict') see.push('the mixture is blue: now it must be heated');
      else see.push(a.w && a.w !== 'colourless' ? `the liquid turns from ${a.w} to ${b.w}` : `the liquid is ${b.w}`);
    } else if (has('dcpip')) { see.push('the blue DCPIP turns colourless'); W(MEAN.dcpip); }
    else if (a.id && !b.id) see.push(`the liquid turns from ${a.w} to colourless`);
    if (b.oil && !a.oil && b.id !== 'emulsion') see.push('oil floats in a layer on top');
    if (a.food && !b.food && !see.length) see.push((b.cloud ? 'the food breaks up in the water' : 'the solid dissolves'));
    const dT = b.T - a.T; if (o.temp !== false && Math.abs(dT) >= 6) see.push(`the ${b.id || a.id || b.cloud || has('yeast') ? 'mixture' : 'liquid'} ${dT > 0 ? 'warms' : 'cools'} to ${Math.abs(b.T - 78) < 1.5 ? 78 : Math.round(b.T / 5) * 5} °C`);
    if (!see.length) see.push('no visible change');
    return { see: see.join('; '), why, gases: [], formed: [], gone: [] };
  };
  const NAME = [['HCl', 'H^+']]; void NAME;
  const HIDE = ['milk', 'dead', 'redCu', 'deadYeast'], sol0 = C.solutes;
  C.solutes = v => { if (v.vol < 0.01) return []; const l = Object.keys(v.m).filter(k => AQ[k] && AQ[k].z === 0 && !HIDE.includes(k) && v.m[k] > 1e-6 && conc(v, k) > 1e-5).sort((p, q) => v.m[q] - v.m[p]).map(k => AQ[k].n); return [...new Set(sol0(v).filter(n => n !== 'iodine').concat(l))]; };

  /* ---------------- osmosis ---------------- */
  // potato cells have the same water potential as about 0.3 mol/dm³ sucrose. Returns the mass (g) after dt seconds
  BIO.osmosis = function (m0, m, sucrose, dt) { const x = clamp(0.21 * (1 - sucrose / 0.3) * (sucrose > 0.3 ? 0.42 : 1), -0.24, 0.21), end = m0 * (1 + x); return end + (m - end) * Math.exp(-dt / 700); };
  // bubbles in one minute from pondweed with the lamp d cm away
  BIO.bubbles = d => Math.round(46 / (1 + Math.pow(d / 17, 2)) * 1.15);
  if (typeof module !== 'undefined' && module.exports) module.exports = BIO; root.BIO = BIO;
})(typeof window !== 'undefined' ? window : globalThis);
