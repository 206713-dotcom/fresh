/* Fresh Practical · Biology: what is on the shelves.
   sol(shelf, id, name, formula, { substance: amount per cm³ }, hazard), jar(shelf, id, name, formula, solid, hazard),
   app(bay, row, places, id, name, kind, what it is for, size). 0.1 per cm³ is a 1% solution (see bio.js). */
window.ROOM_IS = { subject: 'biology', store: 'Biology store', door: 0xa8704a, wall: '#c6b9a2', back: 0xa9b39a };
window.STOCK = {
  bays: ['Food test reagents', 'Solutions and drinks', 'Starchy and sweet foods', 'Protein and fatty foods', 'Enzymes and yeast', 'Buffers and pH', 'Sucrose for osmosis', 'Gases and unknowns'],
  chem(sol, jar) {
    sol(0, 'iodine', 'Iodine solution', '', { I2: 0.01 }, '', { tag: 'tests for starch', amber: true });
    sol(0, 'ben', "Benedict's solution", '', { benedict: 0.1 }, '', { tag: 'tests for reducing sugar' });
    sol(0, 'biu', 'Biuret solution', '', { biuret: 0.1 }, 'Irritant', { tag: 'tests for protein' });
    sol(0, 'eth', 'Ethanol', '', { ethanol: 1 }, 'Flammable', { tag: 'tests for fats and oils' });
    sol(0, 'dcpip', 'DCPIP', '', { DCPIP: 0.0005 }, '', { tag: 'tests for vitamin C' });
    sol(0, 'water', 'Distilled water', '', {}, '');
    sol(1, 'starch', 'Starch suspension 1%', '', { starch: 0.1 }, '');
    sol(1, 'glu1', 'Glucose solution 1%', '', { glucose: 0.1 }, '');
    sol(1, 'glu01', 'Glucose solution 0.1%', '', { glucose: 0.01 }, '');
    sol(1, 'alb', 'Protein (albumen) solution', '', { protein: 0.1 }, '');
    sol(1, 'vitc', 'Vitamin C solution', '', { vitC: 0.006 }, '');
    sol(1, 'milk', 'Milk', '', { milk: 0.05, protein: 0.035, lipid: 0.04, glucose: 0.05 }, '');
    sol(1, 'oj', 'Orange juice', '', { milk: 0.004, glucose: 0.09, vitC: 0.004 }, '', { look: [0xf0a126, 'orange'] });
    sol(1, 'lemon', 'Lemon juice', '', { milk: 0.002, glucose: 0.02, vitC: 0.005, CH3COOH: 0.2 }, '', { look: [0xf1e48a, 'pale yellow'] });
    jar(2, 'bread', 'Bread', '', 'food:bread'); jar(2, 'potato', 'Mashed potato', '', 'food:potato'); jar(2, 'rice', 'Crushed rice', '', 'food:rice');
    jar(2, 'glu', 'Glucose powder', '', 'food:glu'); jar(2, 'honey', 'Honey', '', 'food:honey'); jar(2, 'sugar', 'Table sugar (sucrose)', '', 'food:sugar');
    jar(3, 'egg', 'Egg white', '', 'food:egg'); jar(3, 'cheese', 'Grated cheese', '', 'food:cheese'); jar(3, 'nuts', 'Crushed peanuts', '', 'food:nuts', 'Allergen'); jar(3, 'crisps', 'Crushed crisps', '', 'food:crisps');
    sol(3, 'oil', 'Cooking oil', '', { lipid: 0.9 }, '', { look: [0xf0c94a, 'yellow'] });
    sol(4, 'amylase', 'Amylase solution', '', { amylase: 0.1 }, 'Irritant');
    sol(4, 'h2o2', 'Hydrogen peroxide', 'H2O2', { H2O2: 1 }, 'Irritant');
    sol(4, 'yeast', 'Yeast suspension', '', { yeast: 0.1 }, '');
    jar(4, 'liver', 'Chopped liver', '', 'liverBits', '', { piece: 1, unit: 'cube' }); jar(4, 'bliver', 'Boiled liver', '', 'boiledLiver', '', { piece: 1, unit: 'cube' }); jar(4, 'pbits', 'Chopped potato', '', 'potatoBits', '', { piece: 1, unit: 'cube' });
    sol(5, 'ph4', 'pH 4 buffer', '', { buf4: 0.1 }, ''); sol(5, 'ph7', 'pH 7 buffer', '', { buf7: 0.1 }, ''); sol(5, 'ph9', 'pH 9 buffer', '', { buf9: 0.1 }, '');
    sol(5, 'ui', 'Universal indicator', '', {}, 'Flammable', { dye: 'ui', look: [0x3aa845, 'green'] });
    sol(5, 'hcl', 'Dilute hydrochloric acid', 'HCl', { 'H^+': 0.5, 'Cl^-': 0.5 }, 'Irritant'); sol(5, 'naoh', 'Dilute sodium hydroxide', 'NaOH', { 'Na^+': 0.4, 'OH^-': 0.4 }, 'Corrosive');
    [0.2, 0.4, 0.6, 0.8, 1].forEach(c => sol(6, 'suc' + Math.round(c * 10), `Sucrose ${c.toFixed(1)} mol/dm³`, '', { sucrose: c }, ''));
    sol(7, 'lime', 'Limewater', 'Ca(OH)2', { 'Ca^2+': 0.01, 'OH^-': 0.02 }, 'Irritant', { tag: 'tests for carbon dioxide' });
    // food X: a different one every visit
    const MY = [['starch', { starch: 0.1 }], ['reducing sugar', { glucose: 0.1 }], ['protein', { protein: 0.1 }], ['starch and protein', { starch: 0.1, protein: 0.1 }], ['starch and reducing sugar', { starch: 0.1, glucose: 0.1 }], ['protein and reducing sugar', { protein: 0.1, glucose: 0.1 }]], my = MY[Math.floor(Math.random() * MY.length)];
    sol('X', 'x', 'Food X', '', my[1], '', { tag: 'What is in it?', mystery: true, an: my[0], all: MY.map(m => m[0]) });
  },
  abays: ['Safety', 'Heating', 'Test tubes', 'Beakers and flasks', 'Measuring', 'Testing', 'Living things', 'Microscope'],
  app(app, M) {
    window.BIO_MODELS(M);
    app(0, 0, [-3, 0, 3], 'goggles', 'Safety goggles', 'goggles', 'Protects your eyes. Wear them for every practical.', { r: 0.9, h: 0.8 });
    app(1, 0, [-0.6], 'bath', 'Water bath', 'bath', 'Keeps tubes at one temperature. Put it on a bench, then set it.', { r: 3.5, h: 2.5, d: 1.5 });
    app(1, 0, [4.2], 'bunsen', 'Bunsen burner', 'bunsen', 'Heats things. Put it on a student bench, next to a gas tap.', { r: 1.1, h: 3.1 });
    app(1, 1, [0], 'tripod', 'Tripod and gauze', 'tripod', 'Stands over a Bunsen burner and holds a beaker.', { r: 1.45, h: 4.35 });
    app(2, 0, [0], 'rack', 'Test tube rack', 'rack', 'Holds six test tubes upright.', { r: 3.2, h: 1.95, d: 0.8 });
    app(2, 1, [-3.4, -2.4, -1.4], 'tube', 'Test tube', 'ves', 'For small-scale tests. Stand it in a rack.', { r: 0.42, h: 3 });
    app(2, 1, [1.4, 2.6, 3.8], 'btube', 'Boiling tube', 'ves', 'A wider tube, good for heating and for gases.', { r: 0.5, h: 3.5 });
    app(3, 0, [-3.6, -1.2], 'b100', 'Beaker (100 cm³)', 'ves', 'For mixing and holding liquids.', { r: 0.9, h: 2 });
    app(3, 0, [1.5, 4.2], 'b250', 'Beaker (250 cm³)', 'ves', 'For larger volumes.', { r: 1.2, h: 2.7 });
    app(3, 1, [-2.6, 2.6], 'flask', 'Conical flask', 'ves', 'For mixing without spilling.', { r: 1.25, h: 2.95 });
    app(4, 0, [-3.5], 'balance', 'Balance', 'balance', 'Put something on it to weigh it.', { r: 1.6, h: 0.85 });
    app(4, 0, [0], 'cyl', 'Measuring cylinder (50 cm³)', 'ves', 'Measures a volume of liquid.', { r: 0.7, h: 3.7 });
    app(4, 0, [3.4], 'clock', 'Stop-clock', 'clock', 'Click it to let time pass.', { r: 0.95, h: 1.9, d: 0.6 });
    app(4, 1, [-3], 'thermo', 'Thermometer', 'thermo', 'Point it at a liquid to read the temperature.', { r: 1.5, h: 0.4, d: 0.5, lie: true, tip: [1.55, 0.09, 0] });
    app(4, 1, [2.6], 'phm', 'pH meter', 'phm', 'Point it at a liquid to read its pH.', { r: 1.3, h: 0.5, d: 0.5, lie: true, tip: [1.5, 0.17, 0] });
    app(5, 0, [-2.8, 2.2], 'tile', 'White spotting tile', 'tile', 'Holds drops of iodine solution, or a leaf.', { r: 1.75, h: 0.3, d: 1.35 });
    app(5, 1, [-3.4], 'dropper', 'Dropping pipette', 'dropper', 'Takes a small sample of a liquid.', { r: 1.2, h: 0.4, d: 0.4, lie: true, tip: [1.2, 0.14, 0] });
    app(5, 1, [0], 'rod', 'Glass stirring rod', 'rod', 'Stirs a mixture.', { r: 1.5, h: 0.4, d: 0.5, lie: true, tip: [1.45, 0.08, 0] });
    app(5, 1, [3.6], 'splint', 'Wooden splints', 'splint', 'A glowing splint tests for oxygen.', { model: 'splints', live: 'splint', r: 0.7, h: 2.5, lie: true, tip: [1.3, 0.05, 0] });
    app(6, 0, [-3.4, -1.9, -0.4], 'spud', 'Potato cylinder', 'spud', 'A cylinder cut from a potato with a cork borer.', { r: 0.6, h: 0.42, d: 0.42 });
    app(6, 0, [2.6], 'weed', 'Pondweed in water', 'weed', 'Gives off bubbles of oxygen when it photosynthesises.', { r: 1.1, h: 3 });
    app(6, 1, [-3.2], 'leafv', 'Variegated leaf', 'leaf', 'Part green, part white. It has been in the light.', { r: 1, h: 0.4, d: 0.8, lie: true });
    app(6, 1, [0], 'leafc', 'Leaf with a covered strip', 'leaf', 'Black paper kept the light off its middle.', { r: 1, h: 0.4, d: 0.8, lie: true });
    app(6, 1, [3.2], 'onion', 'Piece of onion', 'onion', 'Peel a thin layer of cells from it.', { r: 0.8, h: 0.8 });
    app(7, 0, [-2.8], 'scope', 'Light microscope', 'scope', 'Put a slide on it and look.', { r: 1.35, h: 4.2, d: 1.35 });
    app(7, 0, [2.6], 'lamp', 'Lamp', 'lamp', 'Shines on the pondweed. You can change its distance.', { r: 1, h: 3.4 });
    app(7, 1, [-4.1], 'slide', 'Glass slide and cover slip', 'slide', 'For making your own slide.', { r: 1, h: 0.25, d: 0.45 });
    app(7, 1, [-1.4], 's_cheek', 'Slide: human cheek cells', 'slide', 'Prepared and stained with methylene blue.', { r: 1, h: 0.25, d: 0.45, model: 'slide' });
    app(7, 1, [1.4], 's_leaf', 'Slide: section of a leaf', 'slide', 'Prepared and stained.', { r: 1, h: 0.25, d: 0.45, model: 'slide' });
    app(7, 1, [4.1], 'delivery', 'Delivery tube and bung', 'delivery', 'Takes a gas from one tube into another liquid.', { r: 1.3, h: 1.5 });
  },
};
