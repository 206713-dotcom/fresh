/* Fresh Practical: the chemistry itself.
   Every vessel holds real amounts (mmol) of real species. When things meet, the reactions below run
   in order of priority until nothing more can happen, then the change is described in the words
   of the Cambridge IGCSE 0620 "Notes for use in qualitative analysis".
   No 3D here: this file also runs in node for checks (module.exports). */
(function (root) {
  'use strict';
  const EPS = 1e-6, ROOM_T = 20;
  let DT = 0;   // seconds in this time step (0 while instant reactions settle)

  /* ---------------- species ---------------- */
  // dissolved. z = charge, col = colour in solution (none = colourless), e = how strongly it colours (per mol/dm³)
  const AQ = {
    'H^+': { z: 1, n: 'hydrogen ions' }, 'OH^-': { z: -1, n: 'hydroxide ions' },
    'Li^+': { z: 1, m: 'lithium', sym: 'Li' }, 'Na^+': { z: 1, m: 'sodium', sym: 'Na' }, 'K^+': { z: 1, m: 'potassium', sym: 'K' },
    'NH4^+': { z: 1, m: 'ammonium', sym: 'NH4', poly: true }, 'Mg^2+': { z: 2, m: 'magnesium', sym: 'Mg' }, 'Ca^2+': { z: 2, m: 'calcium', sym: 'Ca' },
    'Ba^2+': { z: 2, m: 'barium', sym: 'Ba' }, 'Al^3+': { z: 3, m: 'aluminium', sym: 'Al' },
    'Cr^3+': { z: 3, m: 'chromium(III)', sym: 'Cr', col: 0x3f7f4c, e: 7, w: 'green' },
    'Fe^2+': { z: 2, m: 'iron(II)', sym: 'Fe', col: 0xa9d18e, e: 3, w: 'pale green' },
    'Fe^3+': { z: 3, m: 'iron(III)', sym: 'Fe', col: 0xd08a1c, e: 9, w: 'yellow-brown' },
    'Cu^2+': { z: 2, m: 'copper(II)', sym: 'Cu', col: 0x2f86e0, e: 6, w: 'blue' },
    'Zn^2+': { z: 2, m: 'zinc', sym: 'Zn' }, 'Ag^+': { z: 1, m: 'silver', sym: 'Ag' },
    'Mn^2+': { z: 2, m: 'manganese(II)', sym: 'Mn' }, 'Co^2+': { z: 2, m: 'cobalt(II)', sym: 'Co', col: 0xe07a9a, e: 5, w: 'pink' },
    'Cl^-': { z: -1, a: 'chloride', sym: 'Cl', acid: 'hydrochloric acid' }, 'Br^-': { z: -1, a: 'bromide', sym: 'Br', acid: 'hydrobromic acid' },
    'I^-': { z: -1, a: 'iodide', sym: 'I', acid: 'hydriodic acid' }, 'NO3^-': { z: -1, a: 'nitrate', sym: 'NO3', poly: true, acid: 'nitric acid' },
    'SO4^2-': { z: -2, a: 'sulfate', sym: 'SO4', poly: true, acid: 'sulfuric acid' }, 'SO3^2-': { z: -2, a: 'sulfite', sym: 'SO3', poly: true },
    'CO3^2-': { z: -2, a: 'carbonate', sym: 'CO3', poly: true }, 'CH3COO^-': { z: -1, a: 'ethanoate', sym: 'CH3COO', poly: true },
    'MnO4^-': { z: -1, a: 'manganate(VII)', sym: 'MnO4', poly: true, col: 0x5c1068, e: 450, w: 'purple' },
    'ClO^-': { z: -1, a: 'chlorate(I)', sym: 'ClO', poly: true }, 'BrO^-': { z: -1, a: 'bromate(I)', sym: 'BrO', poly: true }, 'IO^-': { z: -1, a: 'iodate(I)', sym: 'IO', poly: true },
    '[Cu(NH3)4]^2+': { z: 2, col: 0x1b2fa6, e: 40, w: 'dark blue', n: 'tetraamminecopper(II) ions' },
    '[Zn(NH3)4]^2+': { z: 2, n: 'tetraamminezinc ions' }, '[Ag(NH3)2]^+': { z: 1, n: 'diamminesilver(I) ions' },
    '[Al(OH)4]^-': { z: -1, n: 'aluminate ions' }, '[Zn(OH)4]^2-': { z: -2, n: 'zincate ions' },
    '[Cr(OH)6]^3-': { z: -3, col: 0x2e6a3a, e: 9, w: 'green', n: 'chromate(III) ions' },
    NH3: { z: 0, n: 'ammonia' }, CH3COOH: { z: 0, n: 'ethanoic acid' }, H2O2: { z: 0, n: 'hydrogen peroxide' },
    Cl2: { z: 0, n: 'chlorine', col: 0xc9dc82, e: 7, w: 'pale yellow-green' },
    Br2: { z: 0, n: 'bromine', col: 0xe0841a, e: 30, w: 'orange' },
    I2: { z: 0, n: 'iodine', col: 0x6f330b, e: 70, w: 'brown' },
    SO2: { z: 0, n: 'sulfur dioxide' }, CO2: { z: 0, n: 'carbon dioxide' },
  };
  // solids. ppt: forms as a precipitate. piece: a lump you can see. ions: what it dissolves into. base: how acids dissolve it
  const SO = {
    Mg: { n: 'magnesium', col: 0xd5dade, metal: 'Mg', piece: 'ribbon', M: 24 },
    Al: { n: 'aluminium', col: 0xd3d7db, metal: 'Al', piece: 'foil', M: 27 },
    Zn: { n: 'zinc', col: 0x9fa7ae, metal: 'Zn', piece: 'granule', M: 65, dep: 'grey' },
    Fe: { n: 'iron', col: 0x55595e, metal: 'Fe', piece: 'filings', M: 56, dep: 'grey' },
    Cu: { n: 'copper', col: 0xb06a35, metal: 'Cu', piece: 'turnings', M: 64, dep: 'brown' },
    Ca: { n: 'calcium', col: 0xc8c6ba, metal: 'Ca', piece: 'granule', M: 40 },
    Ag: { n: 'silver', col: 0xb2b6bb, metal: 'Ag', piece: 'crystals', M: 108, dep: 'grey' },
    'Cu(OH)2': { n: 'copper(II) hydroxide', col: 0x79b8ef, w: 'light blue', ppt: true, base: { h: 2, ion: 'Cu^2+' }, dec: ['CuO'], M: 98 },
    'Fe(OH)2': { n: 'iron(II) hydroxide', col: 0x56713c, w: 'green', ppt: true, base: { h: 2, ion: 'Fe^2+' }, M: 90 },
    'Fe(OH)3': { n: 'iron(III) hydroxide', col: 0x7a2d0e, w: 'red-brown', ppt: true, base: { h: 3, ion: 'Fe^3+' }, dec: ['Fe2O3'], M: 107 },
    'Zn(OH)2': { n: 'zinc hydroxide', col: 0xf7f7f3, w: 'white', ppt: true, base: { h: 2, ion: 'Zn^2+' }, dec: ['ZnO'], M: 99 },
    'Al(OH)3': { n: 'aluminium hydroxide', col: 0xf7f7f3, w: 'white', ppt: true, base: { h: 3, ion: 'Al^3+' }, M: 78 },
    'Cr(OH)3': { n: 'chromium(III) hydroxide', col: 0x69905a, w: 'green', ppt: true, base: { h: 3, ion: 'Cr^3+' }, M: 103 },
    'Ca(OH)2': { n: 'calcium hydroxide', col: 0xf7f7f3, w: 'white', ppt: true, base: { h: 2, ion: 'Ca^2+' }, M: 74 },
    'Mg(OH)2': { n: 'magnesium hydroxide', col: 0xf7f7f3, w: 'white', ppt: true, base: { h: 2, ion: 'Mg^2+' }, M: 58 },
    'Mn(OH)2': { n: 'manganese(II) hydroxide', col: 0xeee6d6, w: 'off-white', ppt: true, base: { h: 2, ion: 'Mn^2+' }, M: 89 },
    'Co(OH)2': { n: 'cobalt(II) hydroxide', col: 0x7a8fc8, w: 'blue', ppt: true, base: { h: 2, ion: 'Co^2+' }, M: 93 },
    Ag2O: { n: 'silver oxide', col: 0x5b3b22, w: 'brown', ppt: true, base: { h: 2, ion: 'Ag^+', k: 2 }, M: 232 },
    'CaSO4·2H2O': { n: 'calcium sulfate', col: 0xf7f7f3, w: 'white', ppt: true, ions: { 'Ca^2+': 1, 'SO4^2-': 1 }, sat: 0.015, M: 172 },
    AgCl: { n: 'silver chloride', col: 0xf7f7f3, w: 'white', ppt: true, M: 143.5 },
    AgBr: { n: 'silver bromide', col: 0xf0e2ae, w: 'cream', ppt: true, M: 188 },
    AgI: { n: 'silver iodide', col: 0xf0d24a, w: 'yellow', ppt: true, M: 235 },
    BaSO4: { n: 'barium sulfate', col: 0xf7f7f3, w: 'white', ppt: true, M: 233 },
    BaSO3: { n: 'barium sulfite', col: 0xf7f7f3, w: 'white', ppt: true, base: { h: 2, ion: 'Ba^2+', gas: 'SO2' }, M: 217 },
    BaCO3: { n: 'barium carbonate', col: 0xf7f7f3, w: 'white', ppt: true, base: { h: 2, ion: 'Ba^2+', gas: 'CO2' }, M: 197 },
    Ag2CO3: { n: 'silver carbonate', col: 0xf4ecc4, w: 'pale yellow', ppt: true, base: { h: 2, ion: 'Ag^+', k: 2, gas: 'CO2' }, M: 276 },
    CaCO3: { n: 'calcium carbonate', col: 0xf2f1ea, w: 'white', ppt: true, base: { h: 2, ion: 'Ca^2+', gas: 'CO2' }, M: 100 },
    'CaCO3 chips': { n: 'marble chips (calcium carbonate)', col: 0xeeede6, w: 'white', piece: 'chips', base: { h: 2, ion: 'Ca^2+', gas: 'CO2', r: 0.07 }, M: 100 },
    CuCO3: { n: 'copper(II) carbonate', col: 0x4f9e86, w: 'green', ppt: true, base: { h: 2, ion: 'Cu^2+', gas: 'CO2' }, dec: ['CuO', 'CO2'], M: 124 },
    ZnCO3: { n: 'zinc carbonate', col: 0xf7f7f3, w: 'white', ppt: true, base: { h: 2, ion: 'Zn^2+', gas: 'CO2' }, dec: ['ZnO', 'CO2'], M: 125 },
    MgCO3: { n: 'magnesium carbonate', col: 0xf7f7f3, w: 'white', ppt: true, base: { h: 2, ion: 'Mg^2+', gas: 'CO2' }, dec: ['MgO', 'CO2'], M: 84 },
    FeCO3: { n: 'iron(II) carbonate', col: 0x8a9a74, w: 'green', ppt: true, base: { h: 2, ion: 'Fe^2+', gas: 'CO2' }, M: 116 },
    CuO: { n: 'copper(II) oxide', col: 0x1d1b1a, w: 'black', base: { h: 2, ion: 'Cu^2+', warm: true, r: 0.12 }, M: 79.5 },
    MgO: { n: 'magnesium oxide', col: 0xf7f7f3, w: 'white', base: { h: 2, ion: 'Mg^2+', r: 0.8 }, M: 40 },
    ZnO: { n: 'zinc oxide', col: 0xf7f7f3, w: 'white', hot: 0xf0de6a, base: { h: 2, ion: 'Zn^2+', r: 0.6 }, M: 81 },
    CaO: { n: 'calcium oxide', col: 0xf4f3ee, w: 'white', base: { h: 2, ion: 'Ca^2+' }, M: 56 },
    Fe2O3: { n: 'iron(III) oxide', col: 0x8a2f17, w: 'red-brown', base: { h: 6, ion: 'Fe^3+', k: 2, warm: true, r: 0.02 }, M: 160 },
    MnO2: { n: 'manganese(IV) oxide', col: 0x231f1d, w: 'black', M: 87 },
    NaCl: { n: 'sodium chloride', ions: { 'Na^+': 1, 'Cl^-': 1 }, M: 58.5, sat: 5.4, flat: true },
    KCl: { n: 'potassium chloride', ions: { 'K^+': 1, 'Cl^-': 1 }, M: 74.5, sat: 4.2 },
    LiCl: { n: 'lithium chloride', ions: { 'Li^+': 1, 'Cl^-': 1 }, M: 42.4, sat: 12 },
    CaCl2: { n: 'calcium chloride', ions: { 'Ca^2+': 1, 'Cl^-': 2 }, M: 111, sat: 5, dH: -82 },
    BaCl2: { n: 'barium chloride', ions: { 'Ba^2+': 1, 'Cl^-': 2 }, M: 208, sat: 1.7 },
    'CuCl2·2H2O': { n: 'copper(II) chloride', ions: { 'Cu^2+': 1, 'Cl^-': 2 }, col: 0x4fa89a, w: 'blue-green', M: 170.5, sat: 4 },
    KBr: { n: 'potassium bromide', ions: { 'K^+': 1, 'Br^-': 1 }, M: 119, sat: 4.6 },
    KI: { n: 'potassium iodide', ions: { 'K^+': 1, 'I^-': 1 }, M: 166, sat: 8 },
    NaNO3: { n: 'sodium nitrate', ions: { 'Na^+': 1, 'NO3^-': 1 }, M: 85, sat: 7.5, dec: ['NaNO2', 'O2'] },
    KNO3: { n: 'potassium nitrate', ions: { 'K^+': 1, 'NO3^-': 1 }, M: 101, sat: 2.5, dec: ['KNO2', 'O2'] },
    NaNO2: { n: 'sodium nitrite', M: 69 }, KNO2: { n: 'potassium nitrite', M: 85 },
    NH4Cl: { n: 'ammonium chloride', ions: { 'NH4^+': 1, 'Cl^-': 1 }, M: 53.5, sat: 5.5, dH: 15, sub: true },
    NH4NO3: { n: 'ammonium nitrate', ions: { 'NH4^+': 1, 'NO3^-': 1 }, M: 80, sat: 12, dH: 26 },
    Na2CO3: { n: 'sodium carbonate', ions: { 'Na^+': 2, 'CO3^2-': 1 }, M: 106, sat: 2, dH: -27 },
    Na2SO4: { n: 'sodium sulfate', ions: { 'Na^+': 2, 'SO4^2-': 1 }, M: 142, sat: 1.4 },
    Na2SO3: { n: 'sodium sulfite', ions: { 'Na^+': 2, 'SO3^2-': 1 }, M: 126, sat: 2 },
    'CuSO4·5H2O': { n: 'copper(II) sulfate crystals', ions: { 'Cu^2+': 1, 'SO4^2-': 1 }, hyd: 5, anh: 'CuSO4', col: 0x2a7fd8, w: 'blue', M: 250, sat: 1.4 },
    CuSO4: { n: 'anhydrous copper(II) sulfate', ions: { 'Cu^2+': 1, 'SO4^2-': 1 }, hydr: 'CuSO4·5H2O', hyd: 5, col: 0xf1f0ea, w: 'white', M: 160, sat: 1.4 },
    'CoCl2·6H2O': { n: 'cobalt(II) chloride crystals', ions: { 'Co^2+': 1, 'Cl^-': 2 }, hyd: 6, anh: 'CoCl2', col: 0xc8506e, w: 'pink', M: 238, sat: 3 },
    CoCl2: { n: 'anhydrous cobalt(II) chloride', ions: { 'Co^2+': 1, 'Cl^-': 2 }, hydr: 'CoCl2·6H2O', hyd: 6, col: 0x2a50c8, w: 'blue', M: 130, sat: 3 },
    'FeSO4·7H2O': { n: 'iron(II) sulfate crystals', ions: { 'Fe^2+': 1, 'SO4^2-': 1 }, hyd: 7, col: 0x9ccf86, w: 'pale green', M: 278, sat: 1.5 },
    'ZnSO4·7H2O': { n: 'zinc sulfate crystals', ions: { 'Zn^2+': 1, 'SO4^2-': 1 }, hyd: 7, w: 'white', M: 287, sat: 3 },
    'MgSO4·7H2O': { n: 'magnesium sulfate crystals', ions: { 'Mg^2+': 1, 'SO4^2-': 1 }, hyd: 7, w: 'white', M: 246, sat: 2.7 },
    'Al2(SO4)3': { n: 'aluminium sulfate', ions: { 'Al^3+': 2, 'SO4^2-': 3 }, M: 342, sat: 1 },
    FeCl3: { n: 'iron(III) chloride', ions: { 'Fe^3+': 1, 'Cl^-': 3 }, col: 0xb86a1e, w: 'yellow-brown', M: 162, sat: 5 },
    'Ca(NO3)2': { n: 'calcium nitrate', ions: { 'Ca^2+': 1, 'NO3^-': 2 }, M: 164, sat: 7 },
    'Ba(NO3)2': { n: 'barium nitrate', ions: { 'Ba^2+': 1, 'NO3^-': 2 }, M: 261, sat: 0.35 },
    AgNO3: { n: 'silver nitrate', ions: { 'Ag^+': 1, 'NO3^-': 1 }, M: 170, sat: 12 },
    KMnO4: { n: 'potassium manganate(VII)', ions: { 'K^+': 1, 'MnO4^-': 1 }, col: 0x4a1450, w: 'purple-black', M: 158, sat: 0.4, dec: ['K2MnO4', 'MnO2', 'O2'] },
    K2MnO4: { n: 'potassium manganate(VI)', col: 0x234a2a, w: 'dark green', M: 197 },
    'Cr2(SO4)3': { n: 'chromium(III) sulfate', ions: { 'Cr^3+': 2, 'SO4^2-': 3 }, col: 0x4b7a50, w: 'green', M: 392, sat: 1 },
  };
  // what you see when a dry solid is heated strongly
  const DEC_WORDS = {
    CuCO3: 'the green solid turns black', ZnCO3: 'the white solid turns yellow while hot (white again when cold)', MgCO3: 'no visible change to the white solid',
    'Cu(OH)2': 'the light blue solid turns black', 'CuSO4·5H2O': 'the blue crystals turn to a white powder; a colourless liquid condenses near the top of the tube',
    'CoCl2·6H2O': 'the pink crystals turn blue; a colourless liquid condenses near the top of the tube', 'FeSO4·7H2O': 'the pale green crystals turn white; a colourless liquid condenses',
    'ZnSO4·7H2O': 'the crystals turn to a white powder; a colourless liquid condenses', 'MgSO4·7H2O': 'the crystals turn to a white powder; a colourless liquid condenses',
    NaNO3: 'the white solid melts', KNO3: 'the white solid melts', KMnO4: 'the purple-black crystals crackle and turn to a black powder',
    NH4Cl: 'the white solid disappears from the bottom and a white solid forms near the cool top of the tube',
    'Zn(OH)2': 'the white solid turns yellow while hot', 'Fe(OH)3': 'the red-brown solid turns darker',
  };

  const DEC_EQ = { NaNO3: '2NaNO3 → 2NaNO2 + O2', KNO3: '2KNO3 → 2KNO2 + O2', KMnO4: '2KMnO4 → K2MnO4 + MnO2 + O2', 'Fe(OH)3': '2Fe(OH)3 → Fe2O3 + 3H2O' };

  const C = {};
  const nameOf = k => (AQ[k] ? AQ[k].n || (AQ[k].m ? AQ[k].m + ' ions' : AQ[k].a + ' ions') : SO[k] ? SO[k].n : k);

  /* ---------------- a vessel's contents ---------------- */
  // vol: cm³ of liquid; m: { species: mmol }; T: °C; dye: { ui | litmus | mo | thy | php }; gas: { gas: mmol given off so far }
  C.empty = () => ({ vol: 0, m: {}, T: ROOM_T, dye: {}, gas: {}, bleached: false });
  C.clone = v => JSON.parse(JSON.stringify(v));
  const amt = (v, k) => v.m[k] || 0;
  const conc = (v, k) => (v.vol > 0.01 ? amt(v, k) / v.vol : 0);     // mmol/cm³ = mol/dm³
  function add(v, k, n) { v.m[k] = (v.m[k] || 0) + n; if (v.m[k] < 1e-9) delete v.m[k]; }

  /* ---------------- reactions ---------------- */
  const out = { recs: [] };
  // run a reaction once, as far as it can go. re/pr {species: coefficient}; 'g:X' = a gas given off; dH kJ per mol
  function rx(v, re, pr, o) {
    o = o || {};
    let e = o.max ?? Infinity;
    if (o.k) e = Math.min(e, o.k * DT * Math.min(20, Math.pow(2, (v.T - ROOM_T) / 10)));
    for (const k in re) e = Math.min(e, amt(v, k) / re[k]);
    if (!(e > EPS)) return 0;
    for (const k in re) add(v, k, -re[k] * e);
    for (const k in pr) {
      if (k === 'H2O') continue;
      if (k.startsWith('g:')) { const g = k.slice(2); v.gas[g] = (v.gas[g] || 0) + pr[k] * e; }
      else add(v, k, pr[k] * e);
    }
    if (o.dH && v.vol > 0.05) v.T += Math.max(-25, Math.min(60, (-o.dH * e) / (Math.max(v.vol, 1) * 4.18)));
    out.recs.push({ eq: o.eq || eqn(re, pr), why: o.why || '', ext: e, rate: o.rate, key: o.key });
    return e;
  }
  // how many of each atom a formula holds: atoms('Ca(OH)2') = { Ca: 1, O: 2, H: 2 }
  const atomsOf = {};
  function atoms(f) {
    if (atomsOf[f]) return atomsOf[f];
    const [main, hyd] = f.replace(/^g:/, '').replace(/ chips$/, '').replace(/\^.*$/, '').replace(/\[/g, '(').replace(/\]/g, ')').split('·'), st = [{}], re = /([A-Z][a-z]?)(\d*)|(\()|\)(\d*)/g;
    const put = (t, k, n) => { t[k] = (t[k] || 0) + n; };
    for (let m; (m = re.exec(main));) if (m[1]) put(st[st.length - 1], m[1], +m[2] || 1); else if (m[3]) st.push({}); else { const t = st.pop(); for (const k in t) put(st[st.length - 1], k, t[k] * (+m[4] || 1)); }
    if (hyd) { const n = parseInt(hyd, 10) || 1; put(st[0], 'H', 2 * n); put(st[0], 'O', n); }
    return (atomsOf[f] = st[0]);
  }
  // the water that balances an equation goes in by itself
  function water(re, pr) {
    re = Object.assign({}, re); pr = Object.assign({}, pr); delete re.H2O; delete pr.H2O;
    let O = 0, H = 0; for (const [m, z] of [[re, 1], [pr, -1]]) for (const k in m) { const a = atoms(k); O += z * m[k] * (a.O || 0); H += z * m[k] * (a.H || 0); }
    if (Math.abs(H - 2 * O) < 1e-6 && Math.abs(O) > 1e-6) (O > 0 ? pr : re).H2O = Math.abs(O);
    return [re, pr];
  }
  function eqn(re, pr) {
    [re, pr] = water(re, pr);
    const f = k => k.replace(/^g:/, '').replace(/ chips$/, '').replace(/^CaSO4·2H2O$/, 'CaSO4');
    const all = [...Object.values(re), ...Object.values(pr)], q = [1, 2, 3, 4, 6].find(i => all.every(n => Math.abs(n * i - Math.round(n * i)) < 1e-6)) || 1; // whole numbers only
    const side = m => Object.keys(m).sort((a, b) => (SO[b] ? 1 : 0) - (SO[a] ? 1 : 0)).map(k => { const n = +(m[k] * q).toFixed(2); return (n !== 1 ? n : '') + f(k); }).join(' + ');
    return side(re) + ' → ' + side(pr);
  }
  // acids: hydrogen ions first, then ethanoic acid (a weak acid, so slower)
  function acidRx(v, nH, re, pr, o) {
    if (amt(v, 'H^+') > EPS) return rx(v, Object.assign({ 'H^+': nH }, re), pr, o);
    if (amt(v, 'CH3COOH') > EPS) return rx(v, Object.assign({ CH3COOH: nH }, re), Object.assign({ 'CH3COO^-': nH }, pr), Object.assign({}, o, { rate: 'slow', k: o && o.k ? o.k * 0.15 : 0 }));
    return 0;
  }
  const wet = v => v.vol > 0.05;
  const warm = v => v.T >= 45;
  // most reactive first: [metal, its ion, charge, E° / V]
  const SERIES = [['Ca', 'Ca^2+', 2, -2.87], ['Mg', 'Mg^2+', 2, -2.37], ['Al', 'Al^3+', 3, -1.66], ['Zn', 'Zn^2+', 2, -0.76], ['Fe', 'Fe^2+', 2, -0.44], ['Cu', 'Cu^2+', 2, 0.34], ['Ag', 'Ag^+', 1, 0.80]];
  const HYDROX = { 'Cu^2+': ['Cu(OH)2', 2], 'Fe^2+': ['Fe(OH)2', 2], 'Fe^3+': ['Fe(OH)3', 3], 'Zn^2+': ['Zn(OH)2', 2], 'Al^3+': ['Al(OH)3', 3], 'Cr^3+': ['Cr(OH)3', 3], 'Mg^2+': ['Mg(OH)2', 2], 'Mn^2+': ['Mn(OH)2', 2], 'Co^2+': ['Co(OH)2', 2] };
  const CARB = { 'Ca^2+': 'CaCO3', 'Ba^2+': 'BaCO3', 'Cu^2+': 'CuCO3', 'Zn^2+': 'ZnCO3', 'Mg^2+': 'MgCO3', 'Fe^2+': 'FeCO3' };
  const lcm = (a, b) => { const g = (x, y) => (y ? g(y, x % y) : x); return a * b / g(a, b); };
  const sat = (s, T) => (s.sat || 3) * (s.flat ? 1.05 : 1 + Math.max(0, T - ROOM_T) / 60);
  const halide = X => X.replace('2', '') + '^-';

  const RULES = [
    // acids and alkalis
    v => rx(v, { 'H^+': 1, 'OH^-': 1 }, { H2O: 1 }, { dH: -57, why: 'neutralisation' }),
    v => rx(v, { 'H^+': 1, NH3: 1 }, { 'NH4^+': 1 }, { dH: -52, why: 'neutralisation' }),
    v => rx(v, { CH3COOH: 1, 'OH^-': 1 }, { 'CH3COO^-': 1, H2O: 1 }, { dH: -56, why: 'neutralisation' }),
    v => rx(v, { CH3COOH: 1, NH3: 1 }, { 'NH4^+': 1, 'CH3COO^-': 1 }, { dH: -50, why: 'neutralisation' }),
    v => rx(v, { 'H^+': 1, 'CH3COO^-': 1 }, { CH3COOH: 1 }, { key: 'quiet' }),
    v => rx(v, { SO2: 1, 'OH^-': 2 }, { 'SO3^2-': 1, H2O: 1 }),
    v => rx(v, { CO2: 1, 'OH^-': 2 }, { 'CO3^2-': 1, H2O: 1 }),
    // acid breaks up the complex ions (the hydroxide comes back first, then dissolves)
    v => acidRx(v, 4, { '[Cu(NH3)4]^2+': 1 }, { 'Cu^2+': 1, 'NH4^+': 4 }),
    v => acidRx(v, 4, { '[Zn(NH3)4]^2+': 1 }, { 'Zn^2+': 1, 'NH4^+': 4 }),
    v => acidRx(v, 2, { '[Ag(NH3)2]^+': 1 }, { 'Ag^+': 1, 'NH4^+': 2 }),
    v => acidRx(v, 1, { '[Al(OH)4]^-': 1 }, { 'Al(OH)3': 1, H2O: 1 }, { why: 'aluminium hydroxide forms again', key: 'ppt:Al(OH)3' }),
    v => acidRx(v, 2, { '[Zn(OH)4]^2-': 1 }, { 'Zn(OH)2': 1, H2O: 2 }, { why: 'zinc hydroxide forms again', key: 'ppt:Zn(OH)2' }),
    v => acidRx(v, 3, { '[Cr(OH)6]^3-': 1 }, { 'Cr(OH)3': 1, H2O: 3 }),
    // acid + carbonate or sulfite ions
    v => acidRx(v, 2, { 'CO3^2-': 1 }, { 'g:CO2': 1, H2O: 1 }, { why: 'acid + carbonate → salt + water + carbon dioxide', rate: 'fast' }),
    v => acidRx(v, 2, { 'SO3^2-': 1 }, { SO2: 1, H2O: 1 }, { why: 'acid + sulfite → sulfur dioxide (given off when warmed)' }),
    v => rx(v, { 'NH4^+': 1, 'OH^-': 1 }, { NH3: 1, H2O: 1 }, { why: 'ammonium ions + hydroxide ions → ammonia + water', key: 'nh3' }),
    // halogens: a more reactive halogen displaces a less reactive one
    v => rx(v, { Cl2: 1, 'Br^-': 2 }, { 'Cl^-': 2, Br2: 1 }, { why: 'chlorine is more reactive than bromine, so it displaces bromine', key: 'hal' }),
    v => rx(v, { Cl2: 1, 'I^-': 2 }, { 'Cl^-': 2, I2: 1 }, { why: 'chlorine is more reactive than iodine, so it displaces iodine', key: 'hal' }),
    v => rx(v, { Br2: 1, 'I^-': 2 }, { 'Br^-': 2, I2: 1 }, { why: 'bromine is more reactive than iodine, so it displaces iodine', key: 'hal' }),
    v => rx(v, { Cl2: 1, 'Fe^2+': 2 }, { 'Cl^-': 2, 'Fe^3+': 2 }, { why: 'chlorine oxidises iron(II) ions to iron(III) ions' }),
    v => rx(v, { Br2: 1, 'Fe^2+': 2 }, { 'Br^-': 2, 'Fe^3+': 2 }, { why: 'bromine oxidises iron(II) ions to iron(III) ions' }),
    v => rx(v, { 'Fe^3+': 2, 'I^-': 2 }, { 'Fe^2+': 2, I2: 1 }, { why: 'iron(III) ions oxidise iodide ions to iodine' }),
    // sulfite and sulfur dioxide reduce the halogens
    ...['Cl2', 'Br2', 'I2'].map(X => v => rx(v, { [X]: 1, 'SO3^2-': 1 }, { [halide(X)]: 2, 'SO4^2-': 1, 'H^+': 2 }, { why: `sulfite is a reducing agent: it turns ${AQ[X].n} into ${AQ[halide(X)].a} ions` })),
    ...['Cl2', 'Br2', 'I2'].map(X => v => rx(v, { [X]: 1, SO2: 1 }, { [halide(X)]: 2, 'SO4^2-': 1, 'H^+': 4 }, { why: `sulfur dioxide is a reducing agent: it turns ${AQ[X].n} into ${AQ[halide(X)].a} ions` })),
    // acidified potassium manganate(VII) is an oxidising agent: reducing agents turn it from purple to colourless
    v => rx(v, { 'MnO4^-': 1, 'Fe^2+': 5, 'H^+': 8 }, { 'Mn^2+': 1, 'Fe^3+': 5, H2O: 4 }, { why: 'iron(II) ions are a reducing agent: they reduce manganate(VII), so the purple colour goes', key: 'mno4' }),
    v => rx(v, { 'MnO4^-': 2, 'SO3^2-': 5, 'H^+': 6 }, { 'Mn^2+': 2, 'SO4^2-': 5, H2O: 3 }, { why: 'sulfite ions are a reducing agent: they reduce manganate(VII), so the purple colour goes', key: 'mno4' }),
    v => rx(v, { 'MnO4^-': 2, SO2: 5 }, { 'Mn^2+': 2, 'SO4^2-': 5, 'H^+': 4 }, { why: 'sulfur dioxide is a reducing agent: it reduces manganate(VII), so the purple colour goes', key: 'mno4' }),
    v => rx(v, { 'MnO4^-': 2, 'I^-': 10, 'H^+': 16 }, { 'Mn^2+': 2, I2: 5, H2O: 8 }, { why: 'iodide ions are a reducing agent: manganate(VII) oxidises them to iodine', key: 'mno4' }),
    v => rx(v, { 'MnO4^-': 2, H2O2: 5, 'H^+': 6 }, { 'Mn^2+': 2, 'g:O2': 5, H2O: 8 }, { why: 'hydrogen peroxide reduces manganate(VII); oxygen is given off', rate: 'fast', key: 'mno4' }),
    // with no acid, manganate(VII) only goes to brown manganese(IV) oxide
    v => amt(v, 'H^+') < EPS ? rx(v, { 'MnO4^-': 2, 'SO3^2-': 3 }, { MnO2: 2, 'SO4^2-': 3, 'OH^-': 2 }, { why: 'with no acid, manganate(VII) is reduced only to brown manganese(IV) oxide' }) : 0,
    // hydrogen peroxide
    v => rx(v, { H2O2: 1, 'I^-': 2, 'H^+': 2 }, { I2: 1, H2O: 2 }, { why: 'hydrogen peroxide is an oxidising agent: it oxidises iodide ions to iodine' }),
    v => rx(v, { H2O2: 1, 'Fe^2+': 2, 'H^+': 2 }, { 'Fe^3+': 2, H2O: 2 }, { why: 'hydrogen peroxide oxidises iron(II) ions to iron(III) ions' }),
    // alkali takes the colour out of the halogens
    ...['Cl2', 'Br2', 'I2'].map(X => v => rx(v, { [X]: 1, 'OH^-': 2 }, { [halide(X)]: 1, [X.replace('2', '') + 'O^-']: 1, H2O: 1 }, { why: `alkali reacts with ${AQ[X].n}` })),
    // precipitates with sodium hydroxide (hydroxide ions)
    v => {
      for (const ion in HYDROX) { const [s, n] = HYDROX[ion]; if (rx(v, { [ion]: 1, 'OH^-': n }, { [s]: 1 }, { why: `${SO[s].n} precipitate`, key: 'ppt:' + s })) return 1; }
      if (rx(v, { 'Ag^+': 2, 'OH^-': 2 }, { Ag2O: 1, H2O: 1 }, { why: 'silver oxide precipitate', key: 'ppt:Ag2O' })) return 1;
      // calcium hydroxide is only slightly soluble: it comes out only if there is enough hydroxide
      const K = 6e-6, ca = conc(v, 'Ca^2+'), oh = conc(v, 'OH^-');
      if (ca * oh * oh > K) {
        let lo = 0, hi = Math.min(amt(v, 'Ca^2+'), amt(v, 'OH^-') / 2);
        for (let i = 0; i < 40; i++) { const x = (lo + hi) / 2, c1 = (amt(v, 'Ca^2+') - x) / v.vol, c2 = (amt(v, 'OH^-') - 2 * x) / v.vol; if (c1 * c2 * c2 > K) lo = x; else hi = x; }
        if (lo > EPS && rx(v, { 'Ca^2+': 1, 'OH^-': 2 }, { 'Ca(OH)2': 1 }, { max: lo, why: 'calcium hydroxide precipitate (it is only slightly soluble)', key: 'ppt:Ca(OH)2' })) return 1;
      }
      return 0;
    },
    // aqueous ammonia gives the same hydroxides (not calcium's: it gives too few hydroxide ions)
    v => {
      for (const ion in HYDROX) { const [s, n] = HYDROX[ion]; if (rx(v, { [ion]: 1, NH3: n }, { [s]: 1, 'NH4^+': n }, { why: `${SO[s].n} precipitate`, key: 'ppt:' + s })) return 1; }
      return rx(v, { 'Ag^+': 2, NH3: 2 }, { Ag2O: 1, 'NH4^+': 2 }, { why: 'silver oxide precipitate', key: 'ppt:Ag2O' });
    },
    // amphoteric hydroxides dissolve in excess sodium hydroxide
    v => rx(v, { 'Al(OH)3': 1, 'OH^-': 1 }, { '[Al(OH)4]^-': 1 }, { why: 'aluminium hydroxide is amphoteric: it dissolves in excess alkali', key: 'dis' }),
    v => rx(v, { 'Zn(OH)2': 1, 'OH^-': 2 }, { '[Zn(OH)4]^2-': 1 }, { why: 'zinc hydroxide is amphoteric: it dissolves in excess alkali', key: 'dis' }),
    v => rx(v, { 'Cr(OH)3': 1, 'OH^-': 3 }, { '[Cr(OH)6]^3-': 1 }, { why: 'chromium(III) hydroxide dissolves in excess alkali', key: 'dis' }),
    // excess ammonia: copper(II), zinc and silver form soluble complex ions
    v => conc(v, 'NH3') > 0.02 ? rx(v, { 'Cu(OH)2': 1, NH3: 4 }, { '[Cu(NH3)4]^2+': 1, 'OH^-': 2 }, { why: 'in excess ammonia, copper(II) forms a dark blue complex ion', key: 'dis' }) : 0,
    v => conc(v, 'NH3') > 0.02 ? rx(v, { 'Zn(OH)2': 1, NH3: 4 }, { '[Zn(NH3)4]^2+': 1, 'OH^-': 2 }, { why: 'in excess ammonia, zinc forms a colourless complex ion', key: 'dis' }) : 0,
    v => conc(v, 'NH3') > 0.02 ? rx(v, { Ag2O: 1, NH3: 4 }, { '[Ag(NH3)2]^+': 2, 'OH^-': 2 }, { why: 'silver oxide dissolves in excess ammonia', key: 'dis' }) : 0,
    v => conc(v, 'NH3') > 0.3 ? rx(v, { AgCl: 1, NH3: 2 }, { '[Ag(NH3)2]^+': 1, 'Cl^-': 1 }, { why: 'silver chloride dissolves in excess dilute ammonia (silver bromide and silver iodide do not)', key: 'dis' }) : 0,
    // insoluble salts
    v => rx(v, { 'Ag^+': 1, 'Cl^-': 1 }, { AgCl: 1 }, { why: 'silver chloride precipitate', key: 'ppt:AgCl' }),
    v => rx(v, { 'Ag^+': 1, 'Br^-': 1 }, { AgBr: 1 }, { why: 'silver bromide precipitate', key: 'ppt:AgBr' }),
    v => rx(v, { 'Ag^+': 1, 'I^-': 1 }, { AgI: 1 }, { why: 'silver iodide precipitate', key: 'ppt:AgI' }),
    v => rx(v, { '[Ag(NH3)2]^+': 1, 'I^-': 1 }, { AgI: 1, NH3: 2 }, { why: 'silver iodide precipitate', key: 'ppt:AgI' }),
    v => rx(v, { '[Ag(NH3)2]^+': 1, 'Br^-': 1 }, { AgBr: 1, NH3: 2 }, { why: 'silver bromide precipitate', key: 'ppt:AgBr' }),
    v => rx(v, { 'Ba^2+': 1, 'SO4^2-': 1 }, { BaSO4: 1 }, { why: 'barium sulfate precipitate', key: 'ppt:BaSO4' }),
    v => {   // calcium sulfate is slightly soluble
      const a = amt(v, 'Ca^2+'), b = amt(v, 'SO4^2-'), K = 4e-4 * v.vol * v.vol; if (a * b <= K * 1.02) return 0;
      const x = ((a + b) - Math.sqrt((a - b) * (a - b) + 4 * K)) / 2;
      return x > EPS ? rx(v, { 'Ca^2+': 1, 'SO4^2-': 1 }, { 'CaSO4·2H2O': 1 }, { max: x, eq: 'Ca^2+ + SO4^2- → CaSO4', why: 'calcium sulfate precipitate (it is only slightly soluble)', key: 'ppt:CaSO4' }) : 0;
    },
    v => rx(v, { 'Ba^2+': 1, 'SO3^2-': 1 }, { BaSO3: 1 }, { why: 'barium sulfite precipitate', key: 'ppt:BaSO3' }),
    v => rx(v, { 'Ag^+': 2, 'CO3^2-': 1 }, { Ag2CO3: 1 }, { why: 'silver carbonate precipitate', key: 'ppt:Ag2CO3' }),
    v => { for (const ion in CARB) if (rx(v, { [ion]: 1, 'CO3^2-': 1 }, { [CARB[ion]]: 1 }, { why: `${SO[CARB[ion]].n} precipitate`, key: 'ppt:' + CARB[ion] })) return 1; return 0; },
    ...['Fe^3+', 'Al^3+', 'Cr^3+'].map(ion => v => rx(v, { [ion]: 2, 'CO3^2-': 3 }, { [HYDROX[ion][0]]: 2, 'g:CO2': 3 }, { why: `${SO[HYDROX[ion][0]].n} precipitate and carbon dioxide`, rate: 'fast', key: 'ppt:' + HYDROX[ion][0] })),
    // solids meeting water: anhydrous salts take up water first; soluble solids dissolve (up to saturation)
    v => {
      if (!wet(v)) return 0;
      for (const k in v.m) {
        const s = SO[k]; if (!s || !s.hydr || v.m[k] < EPS) continue;
        const w = v.vol / (s.hyd * 0.018 * 1.2);
        if (rx(v, { [k]: 1 }, { [s.hydr]: 1 }, { max: w, dH: -60, eq: `${k} + ${s.hyd}H2O → ${s.hydr}`, why: `water turns ${s.n} into the hydrated salt`, key: 'hydrate:' + k })) { v.vol = Math.max(0, v.vol - Math.min(w, out.recs[out.recs.length - 1].ext) * s.hyd * 0.018); return 1; }
      }
      return 0;
    },
  ];

  // reactions that take time: k is the speed in mmol per second (doubling every 10 °C)
  // lumps shrink as they react, so the reaction slows down smoothly. one: mmol in one piece
  const surface = (v, k, one) => Math.pow(amt(v, k) / one, 2 / 3);
  const strength = v => Math.min(3, conc(v, 'H^+') || conc(v, 'CH3COOH'));
  const SLOW = [
    // acid + insoluble bases, carbonates and hydroxides
    v => {
      for (const k of Object.keys(v.m)) {
        const s = SO[k]; if (!s || !s.base) continue;
        const b = s.base, pr = { [b.ion]: b.k || 1, H2O: b.h / 2 };
        if (b.gas) pr['g:' + b.gas] = 1;
        const ox = !b.gas && !/OH/.test(k);
        let sp = b.r || (b.gas ? 1.2 : 3);
        if (b.warm && !warm(v)) continue;
        if (s.piece && amt(v, 'CaSO4·2H2O') > 0.02) sp *= 0.03;   // a layer of calcium sulfate stops the marble reacting
        acidRx(v, b.h, { [k]: 1 }, pr, { k: sp * (k === 'CaCO3 chips' ? 1.5 * surface(v, k, 2) : 1) * Math.max(0.15, strength(v)), dH: ox ? -60 : -30, why: `acid + ${s.n} → salt + water${b.gas ? ' + ' + nameOf(b.gas) : ''}`, rate: b.gas ? 'fast' : undefined, key: 'dissolve:' + k });
      }
    },
    // acid + metals above hydrogen in the reactivity series
    v => {
      const K = { Mg: 0.28, Al: 0.012, Zn: 0.03, Fe: 0.018 };
      for (const [M, ion, z, E] of SERIES) {
        if (E >= 0 || M === 'Ca' || amt(v, M) < EPS) continue;
        // copper on the zinc speeds it up
        const cat = M !== 'Mg' && amt(v, 'Cu') > 0.01 ? 2.5 : 1;
        acidRx(v, z, { [M]: 1 }, { [ion]: 1, 'g:H2': z / 2 }, { k: K[M] * cat * (M === 'Mg' ? 0.46 * surface(v, M, 1) : 1) * Math.max(0.1, strength(v)), dH: 96.5 * z * E * 0.9, why: `acid + ${SO[M].n} → salt + hydrogen`, rate: M === 'Mg' ? 'vigorous' : 'slow' });
      }
    },
    v => wet(v) && rx(v, { Ca: 1 }, { 'Ca^2+': 1, 'OH^-': 2, 'g:H2': 1 }, { k: 0.2, dH: -415, eq: 'Ca + 2H2O → Ca(OH)2 + H2', why: 'calcium + water → calcium hydroxide + hydrogen', rate: 'fast' }),
    v => wet(v) && rx(v, { CaO: 1 }, { 'Ca^2+': 1, 'OH^-': 2 }, { k: 1, dH: -65, eq: 'CaO + H2O → Ca(OH)2', why: 'calcium oxide + water → calcium hydroxide' }),
    // aluminium in hot alkali: reduces nitrate ions to ammonia; with no nitrate it gives hydrogen
    v => warm(v) && rx(v, { 'NO3^-': 3, Al: 8, 'OH^-': 5 }, { NH3: 3, '[Al(OH)4]^-': 8 }, { k: 0.004, eq: '3NO3^- + 8Al + 5OH^- + 18H2O → 3NH3 + 8[Al(OH)4]^-', why: 'aluminium reduces nitrate ions to ammonia', rate: 'slow', key: 'nitrate' }),
    v => warm(v) && rx(v, { Al: 2, 'OH^-': 2 }, { '[Al(OH)4]^-': 2, 'g:H2': 3 }, { k: 0.003, eq: '2Al + 2OH^- + 6H2O → 2[Al(OH)4]^- + 3H2', why: 'aluminium + hot alkali → hydrogen', rate: 'slow' }),
    // zinc oxide is amphoteric: it also dissolves in warm alkali
    v => warm(v) && rx(v, { ZnO: 1, 'OH^-': 2 }, { '[Zn(OH)4]^2-': 1 }, { k: 0.08, why: 'zinc oxide is amphoteric: it reacts with alkalis as well as acids' }),
    v => amt(v, 'MnO2') > EPS && rx(v, { H2O2: 2 }, { 'g:O2': 1, H2O: 2 }, { k: 0.35 * Math.min(1.5, conc(v, 'H2O2')), dH: -196, why: 'manganese(IV) oxide is a catalyst: hydrogen peroxide breaks down into water and oxygen', rate: 'vigorous' }),
    // displacement: a more reactive metal pushes a less reactive one out of its salt solution
    v => {
      for (let i = 0; i < SERIES.length; i++) {
        const [M, ion, z, E1] = SERIES[i]; if (M === 'Ca' || amt(v, M) < EPS) continue;
        for (let j = SERIES.length - 1; j > i; j--) {
          const [N, nion, nz, E2] = SERIES[j]; if (amt(v, nion) < EPS) continue;
          const l = lcm(z, nz), k = (M === 'Al' ? 0.004 : M === 'Mg' ? 0.09 : M === 'Zn' ? 0.05 : 0.025) / (l / nz) * Math.min(3, 0.35 + conc(v, nion) * 6);
          rx(v, { [M]: l / z, [nion]: l / nz }, { [ion]: l / z, [N]: l / nz }, { k, dH: -96.5 * l * (E2 - E1) * 0.9, why: `${SO[M].n} is more reactive than ${SO[N].n}, so it displaces ${SO[N].n} from its salt`, key: 'displace:' + M + ':' + N });
        }
        if (E1 < 0.77 && amt(v, 'Fe^3+') > EPS) rx(v, { [M]: 2 / z, 'Fe^3+': 2 }, M === 'Fe' ? { 'Fe^2+': 3 } : { [ion]: 2 / z, 'Fe^2+': 2 }, { k: 0.03, why: `${SO[M].n} reduces iron(III) ions to iron(II) ions` });
      }
    },
    // soluble solids dissolve until the solution is saturated
    v => {
      if (!wet(v)) return;
      for (const k of Object.keys(v.m)) {
        const s = SO[k]; if (!s || !s.ions || s.hydr) continue;
        const main = Object.keys(s.ions)[0], room = sat(s, v.T) * v.vol - amt(v, main) / s.ions[main];
        if (room > EPS) rx(v, { [k]: 1 }, Object.assign({}, s.ions), { max: room, k: s.sat < 0.1 ? 0.05 : 2.5, dH: s.dH || 0, why: `${s.n} dissolves in the water`, key: 'sol:' + k });
      }
    },
    // iron(II) hydroxide is slowly oxidised by the air
    v => { const n = amt(v, 'Fe(OH)2'); if (n > EPS && wet(v)) rx(v, { 'Fe(OH)2': 1 }, { 'Fe(OH)3': 1 }, { max: n * 0.004 * DT, eq: '4Fe(OH)2 + O2 + 2H2O → 4Fe(OH)3', why: 'oxygen in the air oxidises iron(II) hydroxide to iron(III) hydroxide', key: 'rust' }); },
  ];

  // let everything that can react at once, react. Returns what happened.
  C.settle = function (v) { out.recs = []; settle(v); return out.recs.slice(); };
  function settle(v) {
    for (let i = 0; i < 200; i++) {
      let fired = false;
      for (const r of RULES) if (r(v)) { fired = true; break; }
      if (!fired) break;
    }
    if (!v.bleached && (conc(v, 'Cl2') > 2e-4 || conc(v, 'ClO^-') > 2e-3) && Object.keys(v.dye).length) { v.bleached = true; out.recs.push({ eq: '', why: 'chlorine bleaches the indicator' }); }
    if (v.vol > 0.05) v.T = Math.max(-5, Math.min(100, v.T));
  }
  // one time step of dt seconds: the slow reactions move on, then everything settles
  C.step = function (v, dt) {
    out.recs = []; DT = dt;
    for (const r of SLOW) r(v);
    DT = 0; settle(v);
    return out.recs.slice();
  };

  /* ---------------- pH and colour ---------------- */
  C.pH = function (v) {
    if (v.vol < 0.01) return null;
    const c = k => conc(v, k), lg = Math.log10;
    if (c('H^+') > 1e-7) return Math.max(-0.5, -lg(c('H^+')));
    if (c('OH^-') > 1e-7) return Math.min(14.5, 14 + lg(c('OH^-')));
    if (c('CH3COOH') > 1e-6) return c('CH3COO^-') > 1e-6 ? 4.76 + lg(c('CH3COO^-') / c('CH3COOH')) : 0.5 * (4.76 - lg(c('CH3COOH')));
    if (c('SO2') > 1e-6) return 0.5 * (1.8 - lg(c('SO2')));
    if (c('NH3') > 1e-6) return c('NH4^+') > 1e-6 ? 9.25 + lg(c('NH3') / c('NH4^+')) : 14 - 0.5 * (4.75 - lg(c('NH3')));
    if (c('CO3^2-') > 1e-6) return Math.min(12, 7 + 0.5 * (10.33 + lg(c('CO3^2-'))));
    if (c('SO3^2-') > 1e-6) return Math.min(11, 7 + 0.5 * (7.2 + lg(c('SO3^2-'))));
    if (c('[Al(OH)4]^-') > 1e-6 || c('[Zn(OH)4]^2-') > 1e-6) return 11;
    if (c('ClO^-') > 1e-6) return 10.5;
    if (c('CO2') > 1e-6) return 0.5 * (6.35 - lg(c('CO2')));
    if (c('Cl2') > 1e-6) return 0.5 * (3.3 - lg(c('Cl2'))) + 0.6;
    let p = 7;
    [['Fe^3+', 2.2], ['Cr^3+', 4], ['Al^3+', 5], ['Cu^2+', 7.5], ['Zn^2+', 9], ['NH4^+', 9.25], ['Fe^2+', 9.5]].forEach(([k, pK]) => { if (c(k) > 1e-6) p = Math.min(p, 0.5 * (pK - lg(c(k)))); });
    return Math.max(1, Math.min(7, p));
  };
  // indicator colours and the words a mark scheme uses
  const UIC = [[0, 0xd81e1e, 'red'], [3, 0xf2731c, 'orange'], [5, 0xe8cc1a, 'yellow'], [6.5, 0x3aa845, 'green'], [8, 0x1f6fb8, 'blue'], [10.5, 0x5b2a8e, 'purple']];
  C.dyeColour = function (d, p) {
    if (p == null) return null;
    if (d === 'ui') { let r = UIC[0]; for (const u of UIC) if (p >= u[0]) r = u; return { col: r[1], w: r[2] }; }
    if (d === 'litmus') return p < 5 ? { col: 0xc62a2a, w: 'red' } : p > 8 ? { col: 0x2a4fb8, w: 'blue' } : { col: 0x7a3a8a, w: 'purple' };
    if (d === 'mo') return p < 3.1 ? { col: 0xd8261c, w: 'red' } : p > 4.4 ? { col: 0xf2c21c, w: 'yellow' } : { col: 0xf27a1c, w: 'orange' };
    if (d === 'thy') return p < 9.3 ? null : p > 10.5 ? { col: 0x1f50c8, w: 'blue' } : { col: 0x7a9ae0, w: 'pale blue' };
    if (d === 'php') return p < 8.2 ? null : p > 10 ? { col: 0xd8208a, w: 'pink' } : { col: 0xf0a0c8, w: 'pale pink' };
    return null;
  };
  C.DYE = { ui: 'universal indicator', litmus: 'litmus', mo: 'methyl orange', thy: 'thymolphthalein', php: 'phenolphthalein' };
  // the look of a vessel: solution {col, a, w}, cloudiness {ppt, pcol, pw}, lumps [{k, n}]
  C.look = function (v) {
    let r = 0, g = 0, b = 0, A = 0, best = null, bestA = 0;
    const mix = (col, a, w) => { if (a <= 0) return; r += ((col >> 16) & 255) * a; g += ((col >> 8) & 255) * a; b += (col & 255) * a; A += a; if (a > bestA) { bestA = a; best = w; } };
    if (v.vol > 0.01) {
      for (const k in v.m) { const s = AQ[k]; if (s && s.col) mix(s.col, conc(v, k) * s.e, s.w); }
      if (!v.bleached) { const p = C.pH(v); for (const d in v.dye) { const c = C.dyeColour(d, p); if (c) mix(c.col, 1.6, c.w); } }
    }
    const a = 1 - Math.exp(-A);
    const col = A ? (Math.round(r / A) << 16) | (Math.round(g / A) << 8) | Math.round(b / A) : 0xeaf3f8;
    let pr = 0, pg = 0, pb = 0, pw = 0, pName = null, pBest = 0; const pieces = [];
    for (const k in v.m) {
      const s = SO[k]; if (!s || v.m[k] < 1e-5) continue;
      if (s.piece) { pieces.push({ k, n: v.m[k] }); continue; }
      const w = v.m[k], c = (v.T > 150 && s.hot) ? s.hot : (s.col ?? 0xf7f7f3);
      pr += ((c >> 16) & 255) * w; pg += ((c >> 8) & 255) * w; pb += (c & 255) * w; pw += w;
      if (w > pBest) { pBest = w; pName = s.w || 'white'; }
    }
    const ppt = pw ? (v.vol > 0.05 ? Math.min(0.92, 0.3 + Math.sqrt(pw / v.vol) * 1.5) : 1) : 0;
    return { col, a: Math.min(0.97, a), w: a < 0.06 ? 'colourless' : best, ppt, pcol: pw ? (Math.round(pr / pw) << 16) | (Math.round(pg / pw) << 8) | Math.round(pb / pw) : 0xffffff, pw: pName, solidAmt: pw, pieces };
  };

  /* ---------------- adding, mixing, heating ---------------- */
  // pour a fraction of src into dst. Lumps (metal, chips) stay behind unless everything is poured. Returns what reacted.
  C.transfer = function (src, dst, frac, o) {
    frac = Math.max(0, Math.min(1, frac));
    const T0 = dst.T, V0 = dst.vol, dv = src.vol * frac;
    for (const k of Object.keys(src.m)) {
      if (SO[k] && SO[k].piece && frac < 0.999) continue;
      if (o && o.liquidOnly && SO[k]) continue;
      const n = src.m[k] * frac; add(dst, k, n); add(src, k, -n);
    }
    dst.vol += dv; src.vol -= dv; if (src.vol < 0.005) src.vol = 0;
    if (dv > 0 || frac >= 1) for (const d in src.dye) dst.dye[d] = true;
    if (src.bleached && dv > 0 && Object.keys(src.dye).length) dst.bleached = true;
    dst.T = V0 + dv > 0.01 ? (T0 * V0 + src.T * dv) / (V0 + dv) : dst.T;
    if (src.vol === 0 && !Object.keys(src.m).length) { src.dye = {}; src.bleached = false; src.T = ROOM_T; }
    return C.settle(dst);
  };
  // add from a stock: { conc: {species: mol/dm³}, solid: {species: mmol}, dye }; vol in cm³
  C.addStock = function (dst, stock, vol) {
    const s = C.empty(); s.vol = vol || 0;
    for (const k in stock.conc || {}) s.m[k] = stock.conc[k] * (vol || 0);
    for (const k in stock.solid || {}) s.m[k] = stock.solid[k];
    if (stock.dye) s.dye[stock.dye] = true;
    if (stock.T != null) s.T = stock.T;
    return C.transfer(s, dst, 1);
  };
  // tip a solid in without letting it react yet
  C.put = function (dst, solid) { for (const k in solid) add(dst, k, solid[k]); };
  // gases bubbled into a solution (delivery tube)
  C.bubbleIn = function (dst, gas, n) {
    if (['CO2', 'SO2', 'NH3', 'Cl2'].includes(gas) && dst.vol > 0.05) add(dst, gas, n);
    return C.settle(dst);
  };
  // heat for dt seconds. Returns { recs, ev }: ev lists things to mention (boil, crystals, dry, dec:X)
  C.heat = function (v, dt, strong) {
    const ev = [], before = v.T, recs = [];
    if (v.vol > 0.05) {
      v.T = Math.min(100, v.T + dt * (strong ? 22 : 14) / Math.max(1, Math.sqrt(v.vol / 2)));
      if (v.T >= 99.5) { const dv = Math.min(v.vol, dt * (strong ? 1.2 : 0.6) * (v.vol > 8 ? 0.6 : 0.35)); v.vol -= dv; if (v.vol < 0.05) v.vol = 0; if (before < 99.5) ev.push('boil'); }
    } else v.T = Math.min(650, v.T + dt * (strong ? 140 : 70));
    if (v.T >= 45) {
      const leave = (k, g, f) => { const n = amt(v, k) * f; if (n > 1e-7) { add(v, k, -n); v.gas[g] = (v.gas[g] || 0) + n; } };
      leave('NH3', 'NH3', Math.min(1, dt * 0.3)); leave('SO2', 'SO2', Math.min(1, dt * 0.25)); leave('CO2', 'CO2', Math.min(1, dt * 0.4)); leave('Cl2', 'Cl2', Math.min(1, dt * 0.1));
      if (amt(v, 'H2O2') > EPS) { const n = amt(v, 'H2O2') * Math.min(1, dt * 0.04); add(v, 'H2O2', -n); v.gas.O2 = (v.gas.O2 || 0) + n / 2; }
    }
    recs.push(...C.settle(v));
    if (v.vol <= 0.05 || v.T >= 99.5) crystallise(v, v.vol <= 0.05, ev);
    if (v.vol <= 0.05 && v.T >= 480 && amt(v, 'Mg') > EPS) { const n = amt(v, 'Mg'); add(v, 'Mg', -n); add(v, 'MgO', n); ev.push('burn:Mg'); recs.push({ eq: '2Mg + O2 → 2MgO', why: 'magnesium burns in air to form magnesium oxide' }); }
    if (v.vol <= 0.05 && v.T >= 200) {
      for (const k of Object.keys(v.m)) {
        const s = SO[k]; if (!s || amt(v, k) < EPS) continue;
        const n = amt(v, k);
        if (s.anh) { add(v, k, -n); add(v, s.anh, n); v.gas.H2O = (v.gas.H2O || 0) + n * s.hyd; ev.push('dec:' + k); recs.push({ eq: `${k} → ${s.anh} + ${s.hyd}H2O`, why: 'heating drives off the water of crystallisation' }); continue; }
        if (s.sub) { add(v, k, -n); ev.push('dec:' + k); recs.push({ eq: 'NH4Cl ⇌ NH3 + HCl', why: 'ammonium chloride splits up when hot and forms again where the tube is cool' }); continue; }
        if (s.dec && !(k === 'MgCO3' && v.T < 400)) {
          add(v, k, -n);
          const solid = s.dec.filter(x => SO[x]), gas = s.dec.find(x => !SO[x]);
          solid.forEach(x => add(v, x, n * (k === 'KMnO4' || k === 'Fe(OH)3' ? 0.5 : 1)));
          if (gas) v.gas[gas] = (v.gas[gas] || 0) + n * (gas === 'O2' ? 0.5 : 1);
          if (/OH/.test(k)) v.gas.H2O = (v.gas.H2O || 0) + n;
          ev.push('dec:' + k); recs.push({ eq: DEC_EQ[k] || `${k} → ${s.dec.join(' + ')}${/OH/.test(k) ? ' + H2O' : ''}`, why: 'thermal decomposition' });
        }
      }
      if (amt(v, 'Cu') > EPS && v.T > 300 && !v.cuOx) { v.cuOx = true; ev.push('cuox'); }
    }
    return { recs, ev };
  };
  C.DEC_WORDS = DEC_WORDS;
  // cool towards room temperature; crystals come out of a hot, saturated solution
  C.cool = function (v, dt) {
    const T0 = v.T, ev = [];
    v.T = ROOM_T + (v.T - ROOM_T) * Math.exp(-dt / 60);
    if (Math.abs(v.T - ROOM_T) < 0.05) v.T = ROOM_T;
    if (v.vol > 0.05 && T0 > v.T + 0.01) crystallise(v, false, ev);
    return ev;
  };
  // ions → solid salts
  const CAT = ['Li^+', 'Na^+', 'K^+', 'NH4^+', 'Mg^2+', 'Ca^2+', 'Ba^2+', 'Al^3+', 'Cr^3+', 'Fe^2+', 'Fe^3+', 'Cu^2+', 'Zn^2+', 'Ag^+', 'Mn^2+', 'Co^2+'];
  const AN = ['Cl^-', 'Br^-', 'I^-', 'NO3^-', 'SO4^2-', 'SO3^2-', 'CO3^2-', 'CH3COO^-', 'MnO4^-'];
  function formula(c, a) {
    const C1 = AQ[c], A1 = AQ[a], l = lcm(C1.z, -A1.z), nc = l / C1.z, na = l / -A1.z;
    const part = (s, n, poly) => (n === 1 ? s : poly ? `(${s})${n}` : s + n);
    return part(C1.sym, nc, C1.poly) + part(A1.sym, na, A1.poly);
  }
  const saltName = (c, a) => `${AQ[c].m} ${AQ[a].a}`;
  // the solid these ions crystallise as (hydrated from water, anhydrous when baked dry)
  function crystalOf(c, a, dry) {
    const f = formula(c, a);
    const all = Object.keys(SO).filter(k => SO[k].ions && k.split('·')[0] === f);
    let hit = dry ? (all.find(k => SO[k].hydr) || all[0]) : (all.find(k => !SO[k].hydr) || all[0]);
    if (hit) return hit;
    const ions = {}, l = lcm(AQ[c].z, -AQ[a].z); ions[c] = l / AQ[c].z; ions[a] = l / -AQ[a].z;
    SO[f] = { n: saltName(c, a), ions, col: AQ[c].col, w: AQ[c].w || 'white', sat: 3, M: 150 };
    return f;
  }
  function crystallise(v, dry, ev) {
    const cats = CAT.filter(k => amt(v, k) > EPS), ans = AN.filter(k => amt(v, k) > EPS);
    let made = false;
    for (const c of cats) for (const a of ans) {
      if (amt(v, c) < EPS || amt(v, a) < EPS) continue;
      const k = crystalOf(c, a, dry && v.T > 150), s = SO[k], nc = s.ions[c], na = s.ions[a];
      const n = Math.min(amt(v, c) / nc, amt(v, a) / na);
      const x = n - (dry ? 0 : sat(s, v.T) * v.vol);
      if (x > EPS) { add(v, c, -x * nc); add(v, a, -x * na); add(v, k, x); made = true; }
    }
    if (dry) for (const k of Object.keys(v.m)) if (AQ[k]) delete v.m[k];
    if (made) ev.push(dry ? 'dry' : 'crystals');
  }
  C.crystalOf = crystalOf;

  /* ---------------- what you see ---------------- */
  C.snap = function (v) {
    const lk = C.look(v), s = {};
    for (const k in v.m) if (SO[k] && v.m[k] > 1e-5) s[k] = v.m[k];
    const dyes = {};
    if (v.vol > 0.01) { const p = C.pH(v); for (const d in v.dye) { const c = v.bleached ? null : C.dyeColour(d, p); dyes[d] = c ? c.w : 'colourless'; } }
    return { w: v.vol > 0.01 ? lk.w : null, s, T: v.T, vol: v.vol, dyes, bleached: v.bleached, gas: Object.assign({}, v.gas), free: conc(v, 'OH^-') + conc(v, 'NH3') };
  };
  const joinAnd = a => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]);
  const uniq = a => [...new Set(a)];
  // what changed between two snapshots, in the words of the mark scheme
  C.describe = function (a, b, recs, o) {
    o = o || {};
    const rust = recs.some(r => r.key === 'rust');
    const see = [], why = [];
    const formed = [], gone = [], less = [], grew = [], shrank = [], solGone = [], solLess = [];
    for (const k of new Set([...Object.keys(a.s), ...Object.keys(b.s)])) {
      const x = a.s[k] || 0, y = b.s[k] || 0, S = SO[k];
      if (rust && (k === 'Fe(OH)3' ? !recs.some(r => /^Fe\^3\+/.test(r.eq)) : k === 'Fe(OH)2' && x >= 1e-4)) continue;
      if (S.ppt) { if (x < 1e-4 && y >= 1e-4) formed.push(k); else if (x >= 1e-4 && y < 1e-4) gone.push(k); else if (y < x * 0.6) less.push(k); }
      else if (S.metal) { if (y > x + 1e-4) grew.push(k); else if (y < x - 1e-4) shrank.push(k); }
      else if (!recs.some(r => r.key === 'hydrate:' + k)) { if (x >= 1e-4 && y < 1e-4) solGone.push(k); else if (y < x * 0.85) solLess.push(k); }
    }
    const gasNew = Object.keys(b.gas).filter(g => g !== 'H2O' && (b.gas[g] || 0) > (a.gas[g] || 0) + 1e-5 && recs.some(r => r.eq.includes(g)));
    const rate = recs.some(r => r.rate === 'vigorous') ? 'vigorous effervescence (fizzing)' : recs.some(r => r.rate === 'fast') ? 'effervescence (fizzing)' : 'slow effervescence (a few bubbles)';
    // a dry solid cannot dissolve or fizz: the lab adds its own words for what heating does to it
    const dry = b.vol <= 0.01, partly = recs.some(r => r.key === 'dis'), madeP = recs.filter(r => r.eq && / precipitate/.test(r.why || '')), more = Object.keys(b.s).some(k => SO[k].ppt && b.s[k] > (a.s[k] || 0) * (madeP.length ? 1 : 1.05) + (madeP.length ? 1e-3 : 1e-4));
    if (gasNew.length && !dry) see.push(rate);
    if (formed.length) see.push(joinAnd(uniq(formed.map(k => (SO[k].w || 'white') + ' precipitate'))));
    const isDry = o.solid || a.vol <= 0.01, theSolid = ks => (isDry ? `the ${joinAnd(uniq(ks.map(k => SO[k].w || 'white')))} solid` : 'the precipitate');
    const solW = b.w && b.w !== 'colourless' ? `a ${b.w} solution` : 'a colourless solution';
    if (dry) { /* nothing to dissolve in */ }
    else if (gone.length && !formed.length) see.push(`${theSolid(gone)} dissolves${o.excess && !isDry ? ' in excess' : ''}, giving ${solW}`);
    else if (less.length && !formed.length) see.push(isDry ? `${theSolid(less)} gets smaller` : 'some of the precipitate dissolves');
    if (rust) { const n = (b.s['Fe(OH)3'] || 0), f = n / ((b.s['Fe(OH)2'] || 0) + n); if (f > 0.1) see.push('the green precipitate turns brown near the surface on standing'); }
    const cloudy = [...Object.keys(a.s), ...Object.keys(b.s)].some(k => SO[k].ppt);
    if (grew.length) see.push(joinAnd(grew.map(k => `${SO[k].dep || 'grey'} solid`)) + ` forms on the ${shrank.length ? joinAnd(shrank.map(k => SO[k].n)) : 'metal'}`);
    else if (shrank.length && gasNew.length) see.push(`the ${joinAnd(shrank.map(k => SO[k].n))} ${shrank.every(k => !(b.s[k] > 1e-3)) ? 'disappears' : 'gets smaller'}`);
    if (!dry) solGone.forEach(k => see.push(`the ${SO[k].w || 'white'} solid dissolves${b.w && b.w !== 'colourless' ? `, giving ${solW}` : ''}`));
    if (!dry) solLess.forEach(k => see.push(SO[k].piece ? 'the solid gets smaller' : `some of the ${SO[k].w || 'white'} solid dissolves`));
    recs.filter(r => r.key && r.key.startsWith('hydrate:')).forEach(r => { const s = SO[r.key.slice(8)]; see.push(`the ${s.w} solid turns ${SO[s.hydr].w}`); });
    const dyeCh = Object.keys(b.dyes).filter(d => a.dyes[d] !== b.dyes[d]);
    if (b.bleached && !a.bleached && Object.keys(b.dyes).length) see.push('the indicator is bleached (it loses its colour)');
    else if (dyeCh.length) dyeCh.forEach(d => see.push(a.dyes[d] ? `the ${C.DYE[d]} turns from ${a.dyes[d]} to ${b.dyes[d]}` : `the ${C.DYE[d]} is ${b.dyes[d]}`));
    else if (a.vol > 0.01 && b.vol > 0.01 && a.w && b.w && a.w !== b.w && (!cloudy || !Object.keys(b.s).some(k => SO[k].ppt)) && !(gone.length && !formed.length) && !solGone.length) see.push(`the solution turns from ${a.w} to ${b.w}`);
    else if (o.addedW && o.addedW !== 'colourless' && b.w === 'colourless' && recs.some(r => r.eq && r.key !== 'quiet') && !formed.length) see.push(`the ${o.addedW} colour disappears as it is added: ${o.addedW} to colourless`);
    else if (o.addedW === 'purple' && b.w !== 'purple' && recs.some(r => r.key === 'mno4')) see.push('the purple colour disappears as it is added');
    else if (o.stays && cloudy && !formed.length && !gone.length && !less.length && (partly || more || b.free > 0.02 && !madeP.length)) see.push(partly ? `some of the precipitate dissolves${b.w && b.w !== 'colourless' ? `, giving ${solW}` : ''}` : more ? 'more of the precipitate forms' : 'the precipitate does not dissolve: it is insoluble in excess');
    else if (a.vol <= 0.01 && b.vol > 0.01 && b.w && b.w !== 'colourless' && !solGone.length && !formed.length && !Object.keys(b.dyes).length && o.mixed) see.push(`${solW} forms`);
    const dT = b.T - a.T;
    if (o.temp !== false && !dry && Math.abs(dT) >= 3) see.push(dT > 0 ? (dT > 15 ? 'the mixture gets hot' : 'the mixture gets warm') : 'the mixture gets colder');
    // words and equations must agree: say so when a precipitate only grows, or forms and dissolves again straight away
    if (!see.length && !dry && madeP.length) {
      const back = Object.keys(SO).find(k => SO[k].ppt && !(b.s[k] >= 1e-4) && madeP.some(r => (r.eq.split('→')[1] || '').split(' + ').some(p => p.trim() === k)) && recs.some(r => (r.eq || '').split('→')[0].split(' + ').some(p => p.trim().replace(/^\d+/, '') === k)));
      if (more) see.push('more of the precipitate forms'); else if (back) see.push(`a ${SO[back].w || 'white'} precipitate forms where it lands, then dissolves at once`);
    }
    const none = !see.length;
    if (!see.length) see.push('no visible change');
    const seen = new Set();
    for (const r of recs) { if (!r.eq || none && madeP.includes(r) || r.key === 'quiet' || r.key === 'sol:CaSO4·2H2O' || seen.has(r.eq)) continue; seen.add(r.eq); why.push({ eq: r.eq, w: r.why }); }
    return { see: see.join('; '), why: why.slice(0, 4), gases: gasNew, formed, gone };
  };

  /* ---------------- names ---------------- */
  // what a solution is, in words: acids, alkalis, salts
  C.solutes = function (v) {
    if (v.vol < 0.01) return [];
    const m = {}; for (const k in v.m) if (AQ[k]) m[k] = v.m[k];
    const list = [], eq = k => (m[k] || 0) * Math.abs(AQ[k].z || 1), take = (k, n) => { m[k] = (m[k] || 0) - n; };
    for (const a of AN) if ((m['H^+'] || 0) > EPS && (m[a] || 0) > EPS && AQ[a].acid) { const n = Math.min(m['H^+'], eq(a)); list.push([AQ[a].acid, n]); take('H^+', n); take(a, n / -AQ[a].z); }
    for (const c of ['Na^+', 'K^+', 'Ca^2+', 'Ba^2+', 'Li^+']) if ((m['OH^-'] || 0) > EPS && (m[c] || 0) > EPS) { const n = Math.min(m['OH^-'], eq(c)); list.push([`${AQ[c].m} hydroxide`, n]); take('OH^-', n); take(c, n / AQ[c].z); }
    for (const c of CAT) for (const a of AN) if ((m[c] || 0) > EPS && (m[a] || 0) > EPS) { const n = Math.min(eq(c), eq(a)); list.push([saltName(c, a), n]); take(c, n / AQ[c].z); take(a, n / -AQ[a].z); }
    for (const k of ['NH3', 'CH3COOH', 'Cl2', 'Br2', 'I2', 'H2O2', 'SO2', 'CO2', '[Cu(NH3)4]^2+', '[Zn(OH)4]^2-', '[Al(OH)4]^-', '[Cr(OH)6]^3-', '[Zn(NH3)4]^2+', '[Ag(NH3)2]^+'])
      if ((m[k] || 0) > EPS) list.push([nameOf(k), m[k]]);
    return uniq(list.filter(x => x[1] > 1e-4).sort((p, q) => q[1] - p[1]).map(x => x[0]));
  };
  C.solidsIn = v => Object.keys(v.m).filter(k => SO[k] && v.m[k] > 1e-4);
  // the metal ions a flame test would pick up from this
  C.flameIons = function (v) {
    const ions = new Set();
    for (const k in v.m) {
      if (v.m[k] < 1e-5) continue;
      if (AQ[k] && AQ[k].z > 0 && AQ[k].m) ions.add(k);
      const s = SO[k]; if (!s) continue;
      if (s.ions) Object.keys(s.ions).forEach(i => AQ[i].z > 0 && ions.add(i));
      if (s.base) ions.add(s.base.ion);
      if (s.metal) { const r = SERIES.find(x => x[0] === s.metal); if (r) ions.add(r[1]); }
      if (/^Ba/.test(k)) ions.add('Ba^2+'); if (/^Ag/.test(k)) ions.add('Ag^+');
    }
    if (amt(v, '[Cu(NH3)4]^2+')) ions.add('Cu^2+');
    return [...ions];
  };
  const FLAME = { 'Li^+': [0xe8102e, 'red', 0.85], 'Na^+': [0xffd21c, 'yellow', 0.95], 'K^+': [0xcf86ea, 'lilac', 0.7], 'Ca^2+': [0xff4d14, 'orange-red', 0.9], 'Ba^2+': [0x9be35a, 'light green', 0.8], 'Cu^2+': [0x17c9a0, 'blue-green', 0.85] };
  // the flame colour from the ions on a wire loop. Sodium's bright yellow hides the others.
  C.flame = function (ions) {
    const f = ions.filter(i => FLAME[i]);
    if (!f.length) return null;
    const pick = f.includes('Na^+') ? 'Na^+' : f[0];
    return { ion: pick, col: FLAME[pick][0], w: FLAME[pick][1], op: FLAME[pick][2], masked: f.length > 1 && pick === 'Na^+', all: f };
  };
  // gases in the air at the mouth of a vessel; recent: gases given off in the last few seconds
  C.gasesAt = function (v, recent) {
    const g = new Set(Object.keys(recent || {}).filter(k => recent[k] > 1e-5 && k !== 'H2O'));
    if (conc(v, 'Cl2') > 1e-3) g.add('Cl2');
    if (conc(v, 'NH3') > 0.5 || (amt(v, 'NH3') > 1e-4 && v.T >= 45)) g.add('NH3');
    if (amt(v, 'SO2') > 1e-4 && v.T >= 45) g.add('SO2');
    return [...g];
  };

  C.AQ = AQ; C.SO = SO; C.nameOf = nameOf; C.formula = formula; C.saltName = saltName; C.EPS = EPS; C.ROOM_T = ROOM_T; C.amt = amt; C.conc = conc;
  if (typeof module !== 'undefined' && module.exports) module.exports = C; else root.CHEM = C;
})(this);
