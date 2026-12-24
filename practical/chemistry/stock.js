/* Fresh Practical · Chemistry: what is on the shelves.
   sol(shelf, id, name, formula, { ion: mol/dm³ }, hazard), jar(shelf, id, name, formula, solid, hazard),
   app(bay, row, places, id, name, kind, what it is for, size). Row 0 is the bench, row 1 the shelf above. */
window.ROOM_IS = { subject: 'chemistry', store: 'Chemical store', door: 0x2f5a48 };
window.STOCK = {
  bays: ['Acids and alkalis', 'Water and indicators', 'Test reagents', 'Solutions: cations', 'Solutions: anions', 'Solid salts', 'Oxides and carbonates', 'Metals'],
  chem(sol, jar, CHEM) {
    sol(0, 'hcl', 'Dilute hydrochloric acid', 'HCl', { 'H^+': 1, 'Cl^-': 1 }, 'Irritant');
    sol(0, 'h2so4', 'Dilute sulfuric acid', 'H2SO4', { 'H^+': 1, 'SO4^2-': 0.5 }, 'Irritant');
    sol(0, 'hno3', 'Dilute nitric acid', 'HNO3', { 'H^+': 1, 'NO3^-': 1 }, 'Corrosive');
    sol(0, 'eth', 'Ethanoic acid', 'CH3COOH', { CH3COOH: 1 }, '');
    sol(0, 'naoh', 'Aqueous sodium hydroxide', 'NaOH', { 'Na^+': 1, 'OH^-': 1 }, 'Corrosive');
    sol(0, 'nh3', 'Aqueous ammonia', 'NH3', { NH3: 1 }, 'Irritant');
    sol(0, 'koh', 'Aqueous potassium hydroxide', 'KOH', { 'K^+': 1, 'OH^-': 1 }, 'Corrosive');
    sol(0, 'lime', 'Limewater', 'Ca(OH)2', { 'Ca^2+': 0.01, 'OH^-': 0.02 }, 'Irritant');
    sol(0, 'hclt', 'Hydrochloric acid 0.100 mol/dm³', 'HCl', { 'H^+': 0.1, 'Cl^-': 0.1 }, '', { tag: 'for titration' });
    sol(0, 'naoht', 'Sodium hydroxide 0.100 mol/dm³', 'NaOH', { 'Na^+': 0.1, 'OH^-': 0.1 }, 'Irritant', { tag: 'for titration' });
    sol(1, 'water', 'Distilled water', 'H2O', {}, '');
    sol(1, 'ui', 'Universal indicator', '', {}, 'Flammable', { dye: 'ui', look: [0x3aa845, 'green'] });
    sol(1, 'litmus', 'Litmus solution', '', {}, '', { dye: 'litmus', look: [0x7a3a8a, 'purple'] });
    sol(1, 'mo', 'Methyl orange', '', {}, '', { dye: 'mo', look: [0xf27a1c, 'orange'] });
    sol(1, 'thy', 'Thymolphthalein', '', {}, 'Flammable', { dye: 'thy', look: [0xeaf3f8, 'colourless'] });
    sol(1, 'php', 'Phenolphthalein', '', {}, 'Flammable', { dye: 'php', look: [0xeaf3f8, 'colourless'] });
    sol(1, 'h2o2', 'Hydrogen peroxide', 'H2O2', { H2O2: 1 }, 'Irritant');
    sol(2, 'agno3', 'Aqueous silver nitrate', 'AgNO3', { 'Ag^+': 0.05, 'NO3^-': 0.05 }, 'Stains skin', { amber: true });
    sol(2, 'bano3', 'Aqueous barium nitrate', 'Ba(NO3)2', { 'Ba^2+': 0.1, 'NO3^-': 0.2 }, 'Harmful');
    sol(2, 'kmno4', 'Acidified potassium manganate(VII)', 'KMnO4', { 'K^+': 0.002, 'MnO4^-': 0.002, 'H^+': 0.5, 'SO4^2-': 0.25 }, 'Irritant');
    sol(2, 'iodine', 'Aqueous iodine', 'I2', { I2: 0.01 }, '');
    sol(2, 'ki2', 'Acidified potassium iodide', 'KI', { 'K^+': 0.2, 'I^-': 0.2, 'H^+': 0.2, 'SO4^2-': 0.1 }, 'Irritant');
    const S = 0.2;
    sol(3, 'cuso4', 'Copper(II) sulfate', 'CuSO4', { 'Cu^2+': 0.3, 'SO4^2-': 0.3 }, 'Irritant');
    sol(3, 'feso4', 'Iron(II) sulfate', 'FeSO4', { 'Fe^2+': S, 'SO4^2-': S }, '');
    sol(3, 'fecl3', 'Iron(III) chloride', 'FeCl3', { 'Fe^3+': 0.1, 'Cl^-': 0.3 }, 'Irritant');
    sol(3, 'crcl3', 'Chromium(III) chloride', 'CrCl3', { 'Cr^3+': 0.1, 'Cl^-': 0.3 }, 'Harmful');
    sol(3, 'znso4', 'Zinc sulfate', 'ZnSO4', { 'Zn^2+': S, 'SO4^2-': S }, 'Irritant');
    sol(3, 'al2so43', 'Aluminium sulfate', 'Al2(SO4)3', { 'Al^3+': S, 'SO4^2-': 0.3 }, 'Irritant');
    sol(3, 'cano32', 'Calcium nitrate', 'Ca(NO3)2', { 'Ca^2+': S, 'NO3^-': 0.4 }, '');
    sol(3, 'mgso4', 'Magnesium sulfate', 'MgSO4', { 'Mg^2+': S, 'SO4^2-': S }, '');
    sol(3, 'nh4cl', 'Ammonium chloride', 'NH4Cl', { 'NH4^+': S, 'Cl^-': S }, '');
    sol(4, 'nacl', 'Sodium chloride', 'NaCl', { 'Na^+': S, 'Cl^-': S }, '');
    sol(4, 'brine', 'Concentrated sodium chloride', 'NaCl', { 'Na^+': 4, 'Cl^-': 4 }, '');
    sol(4, 'kbr', 'Potassium bromide', 'KBr', { 'K^+': S, 'Br^-': S }, '');
    sol(4, 'ki', 'Potassium iodide', 'KI', { 'K^+': S, 'I^-': S }, '');
    sol(4, 'na2so4', 'Sodium sulfate', 'Na2SO4', { 'Na^+': S, 'SO4^2-': 0.1 }, '');
    sol(4, 'na2so3', 'Sodium sulfite', 'Na2SO3', { 'Na^+': S, 'SO3^2-': 0.1 }, '');
    sol(4, 'na2co3', 'Sodium carbonate', 'Na2CO3', { 'Na^+': 0.4, 'CO3^2-': 0.2 }, 'Irritant');
    sol(4, 'nano3', 'Sodium nitrate', 'NaNO3', { 'Na^+': S, 'NO3^-': S }, '');
    sol(4, 'kcl', 'Potassium chloride', 'KCl', { 'K^+': S, 'Cl^-': S }, '');
    jar(5, 's_licl', 'Lithium chloride', 'LiCl', 'LiCl', 'Harmful');
    jar(5, 's_nacl', 'Sodium chloride', 'NaCl', 'NaCl', '');
    jar(5, 's_kcl', 'Potassium chloride', 'KCl', 'KCl', '');
    jar(5, 's_cacl2', 'Calcium chloride', 'CaCl2', 'CaCl2', 'Irritant');
    jar(5, 's_bacl2', 'Barium chloride', 'BaCl2', 'BaCl2', 'Toxic');
    jar(5, 's_cucl2', 'Copper(II) chloride', 'CuCl2·2H2O', 'CuCl2·2H2O', 'Harmful');
    jar(5, 's_nh4cl', 'Ammonium chloride', 'NH4Cl', 'NH4Cl', 'Harmful');
    jar(5, 's_nh4no3', 'Ammonium nitrate', 'NH4NO3', 'NH4NO3', 'Oxidising');
    jar(5, 's_cuso4', 'Copper(II) sulfate crystals', 'CuSO4·5H2O', 'CuSO4·5H2O', 'Harmful');
    jar(5, 's_cuso4a', 'Anhydrous copper(II) sulfate', 'CuSO4', 'CuSO4', 'Harmful');
    jar(5, 's_kno3', 'Potassium nitrate', 'KNO3', 'KNO3', 'Oxidising');
    jar(5, 's_cocl2', 'Cobalt(II) chloride crystals', 'CoCl2·6H2O', 'CoCl2·6H2O', 'Toxic');
    jar(6, 's_cuo', 'Copper(II) oxide', 'CuO', 'CuO', 'Harmful');
    jar(6, 's_mgo', 'Magnesium oxide', 'MgO', 'MgO', '');
    jar(6, 's_zno', 'Zinc oxide', 'ZnO', 'ZnO', '');
    jar(6, 's_cao', 'Calcium oxide', 'CaO', 'CaO', 'Corrosive');
    jar(6, 's_fe2o3', 'Iron(III) oxide', 'Fe2O3', 'Fe2O3', '');
    jar(6, 's_mno2', 'Manganese(IV) oxide', 'MnO2', 'MnO2', 'Harmful');
    jar(6, 's_cuco3', 'Copper(II) carbonate', 'CuCO3', 'CuCO3', 'Harmful');
    jar(6, 's_znco3', 'Zinc carbonate', 'ZnCO3', 'ZnCO3', '');
    jar(6, 's_mgco3', 'Magnesium carbonate', 'MgCO3', 'MgCO3', '');
    jar(6, 's_chips', 'Marble chips', 'CaCO3', 'CaCO3 chips', '');
    jar(6, 's_caco3', 'Calcium carbonate powder', 'CaCO3', 'CaCO3', '');
    jar(6, 's_na2co3', 'Sodium carbonate', 'Na2CO3', 'Na2CO3', 'Irritant');
    jar(7, 'm_mg', 'Magnesium ribbon', 'Mg', 'Mg', 'Flammable', { piece: 1, unit: 'piece of ribbon' });
    jar(7, 'm_al', 'Aluminium foil', 'Al', 'Al', '', { piece: 1.5, unit: 'piece of foil' });
    jar(7, 'm_zn', 'Zinc granules', 'Zn', 'Zn', '', { piece: 2, unit: 'granule' });
    jar(7, 'm_fe', 'Iron filings', 'Fe', 'Fe', '', { piece: 2, unit: 'spatula of filings' });
    jar(7, 'm_cu', 'Copper turnings', 'Cu', 'Cu', '', { piece: 2, unit: 'piece of copper' });
    jar(7, 'm_ca', 'Calcium granules', 'Ca', 'Ca', 'Flammable', { piece: 0.8, unit: 'granule' });
    sol('F0', 'hclc', 'Concentrated hydrochloric acid', 'HCl', { 'H^+': 10, 'Cl^-': 10 }, 'Corrosive', { fume: 'It gives off choking acid fumes' });
    sol('F1', 'cl2', 'Aqueous chlorine', 'Cl2', { Cl2: 0.05 }, 'Toxic', { fume: 'Chlorine gas is toxic' });
    sol('F1', 'br2', 'Aqueous bromine', 'Br2', { Br2: 0.02 }, 'Toxic', { fume: 'Bromine vapour is toxic', amber: true });
    // solution X: a different one every visit, on the teacher's desk
    const MYS = [['cuso4', 'Cu²⁺', 'SO₄²⁻'], ['feso4', 'Fe²⁺', 'SO₄²⁻'], ['fecl3', 'Fe³⁺', 'Cl⁻'], ['znso4', 'Zn²⁺', 'SO₄²⁻'], ['al2so43', 'Al³⁺', 'SO₄²⁻'], ['cano32', 'Ca²⁺', 'NO₃⁻'], ['nh4cl', 'NH₄⁺', 'Cl⁻'],
      [{ 'Zn^2+': 0.2, 'Cl^-': 0.4 }, 'Zn²⁺', 'Cl⁻'], [{ 'Ca^2+': 0.2, 'Br^-': 0.4 }, 'Ca²⁺', 'Br⁻'], [{ 'NH4^+': 0.2, 'I^-': 0.2 }, 'NH₄⁺', 'I⁻'], [{ 'Cu^2+': 0.2, 'Cl^-': 0.4 }, 'Cu²⁺', 'Cl⁻'], [{ 'Al^3+': 0.2, 'NO3^-': 0.6 }, 'Al³⁺', 'NO₃⁻']];
    const my = MYS[Math.floor(Math.random() * MYS.length)];
    sol('X', 'x', 'Solution X', '', typeof my[0] === 'string' ? CHEM.find(c => c.id === my[0]).conc : my[0], '', { tag: 'What is it?', mystery: true, cat: my[1], an: my[2] });
    Object.assign(CHEM.find(c => c.id === 's_chips'), { piece: 2, unit: 'marble chip' });
  },
  abays: ['Safety and electricity', 'Heating', 'Flame tests', 'Test tubes', 'Beakers and flasks', 'Separating', 'Measuring', 'Gases and papers'],
  app(app, M) {
    window.CHEM_MODELS(M);
    app(0, 1, [0], 'power', 'Power pack and electrodes', 'power', 'For electrolysis. Connect its electrodes to a beaker of solution.', { r: 1.3, h: 2.1, d: 0.85 });
    app(0, 0, [-3, 0, 3], 'goggles', 'Safety goggles', 'goggles', 'Protects your eyes. Wear them for every practical.', { r: 0.9, h: 0.8 });
    app(1, 0, [-2.7, 2.7], 'bunsen', 'Bunsen burner', 'bunsen', 'Heats things. Put it on a student bench, next to a gas tap.', { r: 1.1, h: 3.1 });
    app(1, 1, [-2.8, 2.8], 'tripod', 'Tripod and gauze', 'tripod', 'Stands over a Bunsen burner and holds a beaker or basin.', { r: 1.45, h: 4.35 });
    app(2, 0, [-2.4, 2.4], 'loop', 'Wire loop', 'loop', 'For flame tests. Clean it, dip it in a salt, hold it in the flame.', { r: 1.2, d: 0.5, h: 0.5, lie: true, tip: [1.75, 0.1, 0] });
    app(2, 1, [-2.4, 2.4], 'splint', 'Wooden splints', 'splint', 'For testing hydrogen (lighted) and oxygen (glowing).', { model: 'splints', live: 'splint', r: 0.7, h: 2.5, lie: true, tip: [1.3, 0.05, 0] });
    app(3, 0, [0], 'rack', 'Test tube rack', 'rack', 'Holds six test tubes upright.', { r: 3.2, h: 1.95, d: 0.8 });
    app(3, 1, [-3.4, -2.4, -1.4], 'tube', 'Test tube', 'ves', 'For small-scale tests. Stand it in a rack.', { r: 0.42, h: 3 });
    app(3, 1, [1.4, 2.6, 3.8], 'btube', 'Boiling tube', 'ves', 'A wider tube, good for heating.', { r: 0.5, h: 3.5 });
    app(4, 0, [-3.6, -1.2], 'b100', 'Beaker (100 cm³)', 'ves', 'For mixing and holding liquids.', { r: 0.9, h: 2 });
    app(4, 0, [1.5, 4.2], 'b250', 'Beaker (250 cm³)', 'ves', 'For larger volumes.', { r: 1.2, h: 2.7 });
    app(4, 1, [-3.2, 0, 3.2], 'flask', 'Conical flask', 'ves', 'For titrations and collecting a filtrate.', { r: 1.25, h: 2.95 });
    app(5, 0, [2.8], 'cpaper', 'Chromatography paper', 'cpaper', 'Separates the dyes in a mixture. It has a pencil start line.', { live: 'cpaperL', r: 0.75, h: 0.3, d: 1.15 });
    app(5, 1, [3], 'dyes', 'Dyes and green colouring', 'dyes', 'Three dyes and a food colouring, to spot on chromatography paper.', { r: 1.3, h: 1.35, d: 0.5 });
    app(5, 0, [-3.3, -0.7], 'funnel', 'Filter funnel and paper', 'funnel', 'Put it on a flask, then pour a mixture through it.', { r: 1, h: 2 });
    app(5, 1, [-3.2, -0.4], 'basin', 'Evaporating basin', 'ves', 'For heating a solution to get crystals.', { r: 1.25, h: 0.75 });
    app(6, 0, [-3.5], 'balance', 'Balance', 'balance', 'Put something on it to weigh it.', { r: 1.6, h: 0.85 });
    app(6, 0, [0], 'burette', 'Burette and stand', 'burette', 'Adds a solution drop by drop and measures it to 0.05 cm³.', { r: 1.1, h: 9, d: 1.2, front: 1.6 });
    app(6, 0, [3.6], 'cyl', 'Measuring cylinder (50 cm³)', 'ves', 'Measures a volume of liquid.', { r: 0.7, h: 3.7 });
    app(6, 1, [-3.3], 'thermo', 'Thermometer', 'thermo', 'Point it at a liquid to read the temperature.', { r: 1.5, h: 0.4, d: 0.5, lie: true, tip: [1.55, 0.09, 0] });
    app(6, 1, [0.1], 'phm', 'pH meter', 'phm', 'Point it at a liquid to read its pH.', { r: 1.3, h: 0.5, d: 0.5, lie: true, tip: [1.5, 0.17, 0] });
    app(6, 1, [3.5], 'pipette', 'Pipette (25.0 cm³)', 'pipette', 'Measures exactly 25.0 cm³ for a titration.', { r: 1.8, h: 0.6, d: 0.5, lie: true, tip: [1.95, 0.24, 0] });
    app(7, 0, [-3], 'delivery', 'Delivery tube and bung', 'delivery', 'Takes a gas from one tube into another liquid.', { r: 1.3, h: 1.5 });
    app(7, 0, [3.1], 'syringe', 'Gas syringe (100 cm³)', 'syringe', 'Measures the volume of gas a reaction gives off, and draws the graph.', { live: 'syringeL', r: 1.7, h: 2.1, d: 0.6 });
    app(7, 0, [-0.3], 'rod', 'Glass stirring rod', 'rod', 'Stirs a mixture.', { r: 1.5, h: 0.4, d: 0.5, lie: true, tip: [1.45, 0.08, 0] });
    app(7, 1, [-4.1], 'redlit', 'Red litmus paper', 'paper', 'Turns blue in alkalis and ammonia gas.', { r: 0.8, h: 0.5 });
    app(7, 1, [-1.4], 'bluelit', 'Blue litmus paper', 'paper', 'Turns red in acids; bleached by chlorine.', { r: 0.8, h: 0.5 });
    app(7, 1, [1.4], 'uipaper', 'Universal indicator paper', 'paper', 'Its colour gives the pH.', { r: 0.8, h: 0.5 });
    app(7, 1, [4.1], 'copaper', 'Cobalt(II) chloride paper', 'paper', 'Blue; turns pink if water is present.', { r: 0.8, h: 0.5 });
  },
};
