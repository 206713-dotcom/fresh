/* Fresh Practical · Biology: the guides. ../lab3d/guides.js runs them (see there for what a step can say).
   Wording follows the Cambridge IGCSE Biology 0610 practical skills. */
(function () {
  'use strict';
  const L = window.LAB; if (!L || !L.guideKit) return;
  const { guide, amt, ves, did, put, placed, PUT, rackUp, out } = L.guideKit, K = window.KIT;
  const T1 = 'Food tests', T2 = 'Enzymes', T3 = 'Cells and osmosis', T4 = 'Photosynthesis and respiration', T5 = 'Put it all together';
  const nm = id => K.by[id].n;
  const added = (id, n) => () => L.items.filter(i => i.ves && (i.added || []).includes(nm(id))).length >= (n || 1);
  const both = (a, b) => () => L.items.some(i => i.ves && (i.added || []).includes(nm(a)) && (i.added || []).includes(nm(b)));
  const quiz = (q, r, ...a) => ({ t: 'What does it show?', quiz: () => ({ q, a: [r, ...a].sort((x, y) => x.length - y.length || (x < y ? -1 : 1)), r }) });
  const bath = t => [{ t: 'Put the water bath on a bench', s: PUT, f: put('bath'), ok: placed('bath') }, { t: `Set the water bath to ${t} °C`, s: 'Click the water bath.', f: 'bath', ok: () => L.items.some(i => i.kind === 'bath' && i.set === t) }];
  const warmed = (id, t) => () => ves((v, i) => (i.added || []).includes(nm(id)) && i.parent && i.parent.kind === 'bath' && v.T > t);

  /* ---------------- food tests ---------------- */
  guide(T1, 'starch', 'Test for starch', 'Iodine solution: orange-brown to blue-black', ['goggles', 'rack', 'tube*2', 'bread', 'glu', 'water', 'iodine'], [
    ...rackUp(2), { t: 'Put a little bread in one tube', s: 'One spatula-full is enough.', f: 'bread', ok: added('bread') }, { t: 'Put a little glucose in the other tube', f: 'glu', ok: added('glu') }, { t: 'Add about 1 cm depth of water to each', f: 'water', ok: added('water', 2) },
    { t: 'Add a few drops of iodine solution to each', s: 'Compare the two tubes.', f: 'iodine', ok: added('iodine', 2) },
    quiz('The bread turned the iodine solution blue-black. What does that show?', 'Bread contains starch', 'Bread contains glucose', 'Bread contains protein')],
  ['Starch: iodine solution turns from orange-brown to blue-black', 'No starch: it stays orange-brown']);
  guide(T1, 'sugar', 'Test for reducing sugar', "Benedict's solution, heated in a water bath", ['goggles', 'rack', 'tube*2', 'glu1', 'glu01', 'ben', 'bath'], [
    ...rackUp(2), { t: 'Pour 1 cm depth of glucose 1% into one tube', f: 'glu1', ok: added('glu1') }, { t: 'Pour 1 cm depth of glucose 0.1% into the other', f: 'glu01', ok: added('glu01') }, { t: "Add 1 cm depth of Benedict's solution to each", f: 'ben', ok: added('ben', 2) },
    ...bath(80), { t: 'Stand both tubes in the water bath', s: 'Take each tube and click the bath. Then watch the colours for half a minute.', f: 'bath', ok: () => did(/brick-red/) && L.items.filter(i => i.ves && amt(i.v, 'redCu') > 1e-3).length >= 2 },
    quiz('One tube went green and the other brick-red. Which had more reducing sugar?', 'The brick-red one', 'The green one', 'They had the same')],
  ['Little reducing sugar: green, then yellow', 'More: orange, then brick-red', 'No reducing sugar: it stays blue']);
  guide(T1, 'protein', 'Test for protein', 'Biuret solution: blue to purple', ['goggles', 'rack', 'tube*2', 'egg', 'sugar', 'water', 'biu'], [
    ...rackUp(2), { t: 'Put a little egg white in one tube', f: 'egg', ok: added('egg') }, { t: 'Put a little table sugar in the other tube', f: 'sugar', ok: added('sugar') }, { t: 'Add about 1 cm depth of water to each', f: 'water', ok: added('water', 2) }, { t: 'Add 1 cm depth of biuret solution to each', s: 'No heating is needed.', f: 'biu', ok: added('biu', 2) },
    quiz('What colour shows that protein is present?', 'Purple', 'Blue', 'Brick-red', 'Blue-black')],
  ['Protein: biuret solution turns from blue to purple', 'No protein: it stays blue']);
  guide(T1, 'fat', 'Test for fats and oils', 'The ethanol emulsion test', ['goggles', 'rack', 'tube', 'crisps', 'eth', 'water'], [
    ...rackUp(1), { t: 'Put some crushed crisps in the tube', f: 'crisps', ok: added('crisps') }, { t: 'Add 1 cm depth of ethanol', s: 'Shake it. The fat dissolves in the ethanol. Keep ethanol away from flames.', f: 'eth', ok: both('crisps', 'eth') }, { t: 'Add 1 cm depth of water', s: 'Watch what forms.', f: 'water', ok: () => did(/emulsion/) },
    quiz('What did you see?', 'A cloudy white emulsion', 'A purple colour', 'A clear solution')],
  ['Fat or oil: a cloudy white emulsion forms', 'No fat: no white emulsion', 'In an exam, say: shake with ethanol, let the bits settle, then pour only the liquid into water']);
  guide(T1, 'vitaminc', 'Test for vitamin C', 'DCPIP loses its blue colour', ['goggles', 'rack', 'tube*2', 'dcpip', 'lemon', 'water'], [
    ...rackUp(2), { t: 'Pour 1 cm depth of DCPIP into both tubes', f: 'dcpip', ok: added('dcpip', 2) }, { t: 'Add a few drops of lemon juice to one', f: 'lemon', ok: () => did(/DCPIP turns colourless/) }, { t: 'Add a few drops of water to the other', s: 'This is the control.', f: 'water', ok: both('dcpip', 'water') },
    quiz('Why is water added to the second tube?', 'As a control, to compare with', 'To cool it down', 'To dissolve the DCPIP')],
  ['Vitamin C: DCPIP turns from blue to colourless', 'The fewer drops needed, the more vitamin C there is']);

  /* ---------------- enzymes ---------------- */
  guide(T2, 'amylase', 'Amylase and temperature', 'Time how long starch takes to disappear', ['goggles', 'rack', 'tube', 'starch', 'amylase', 'iodine', 'tile', 'dropper'], [
    out('Put the white tile on a bench', 'tile'), { t: 'Put a drop of iodine solution in each well', s: 'Hold the iodine solution and click the tile.', f: 'iodine', ok: () => L.items.some(i => i.kind === 'tile' && i.iodine) },
    ...rackUp(1), { t: 'Pour starch suspension into the tube', s: 'Fill about a third.', f: 'starch', ok: added('starch') },
    { t: 'Fetch the water bath and the stop-clock', s: 'Put them on the bench too.', f: () => (!L.has('bath') ? L.whereIs('bath') : !L.has('clock') ? L.whereIs('clock') : put('bath', 'clock')()), ok: placed('bath', 'clock') },
    { t: 'Set the bath to 40 °C and stand the tube in it', f: 'bath', ok: warmed('starch', 36) }, { t: 'Add about 1 cm depth of amylase', f: 'amylase', ok: both('starch', 'amylase') },
    { t: 'Take a drop and test it on the tile', s: 'Hold the dropping pipette, click the tube, then click the tile.', f: 'dropper', ok: () => (L.samples || []).length > 0 },
    { t: 'Wait 1 minute and test again, until it stays orange-brown', s: 'Click the stop-clock for each minute.', f: 'clock', ok: () => (L.samples || []).some(s => !s.y && s.age > 20) },
    quiz('The iodine solution now stays orange-brown. Why?', 'All the starch has been broken down', 'The amylase has been used up', 'The iodine has been denatured')],
  ['Amylase breaks starch down to maltose (a reducing sugar)', 'Try 20 °C: it takes about four times as long', 'Try 80 °C: the enzyme is denatured, so the starch does not disappear']);
  guide(T2, 'catalase', 'Catalase in living tissue', 'Hydrogen peroxide with fresh and boiled liver', ['goggles', 'rack', 'btube*2', 'h2o2', 'liver', 'bliver'], [
    ...rackUp(2, ['btube']), { t: 'Pour hydrogen peroxide into both tubes', s: 'About 1 cm depth is enough.', f: 'h2o2', ok: added('h2o2', 2) }, { t: 'Drop a cube of fresh liver into one', f: 'liver', ok: () => did(/effervescence/) }, { t: 'Drop a cube of boiled liver into the other', f: 'bliver', ok: both('h2o2', 'bliver') },
    quiz('Why does boiled liver not fizz?', 'Boiling denatured the catalase', 'Boiling used up the catalase', 'The boiled liver is too cold')],
  ['Catalase breaks hydrogen peroxide down to water and oxygen', 'The gas relights a glowing splint', 'High temperatures change the shape of the active site']);

  /* ---------------- cells and osmosis ---------------- */
  guide(T3, 'osmosis', 'Osmosis in potato', 'Weigh, soak, weigh again', ['balance', 'spud*2', 'b100*2', 'water', 'suc10', 'clock'], [
    { t: 'Put both beakers, the balance and the clock on a bench', s: PUT, f: () => put(L.all('b100').every(b => b.placed) ? 'balance' : 'b100', 'balance', 'clock')(), ok: () => L.out('balance') && L.out('clock') && L.all('b100').filter(b => b.placed).length >= 2 },
    { t: 'Pour 50 cm³ of water into one beaker', f: 'water', ok: () => ves((v, i) => i.id === 'b100' && v.vol > 40 && !amt(v, 'sucrose')) }, { t: 'Pour 50 cm³ of 1.0 mol/dm³ sucrose into the other', f: 'suc10', ok: () => ves((v, i) => i.id === 'b100' && v.vol > 40 && amt(v, 'sucrose') > 10) },
    { t: 'Weigh both potato cylinders', s: 'Put one on the balance, take it off, then weigh the other.', f: 'balance', ok: () => L.all('spud').filter(s => s.start).length >= 2 }, { t: 'Put one cylinder in each beaker', f: 'b100', ok: () => new Set(L.all('spud').filter(s => s.parent && s.parent.ves).map(s => s.parent)).size >= 2 },
    { t: 'Wait 30 minutes', s: 'Click the stop-clock.', f: 'clock', ok: () => L.all('spud').filter(s => s.t > 1500).length >= 2 }, { t: 'Take them out and weigh them again', s: 'They are blotted dry as you take them out.', f: 'balance', ok: () => L.all('spud').filter(s => s.t > 1500 && s.start && Math.abs(s.seen - s.start) > 0.05).length >= 2 },
    quiz('Why did the cylinder in 1.0 mol/dm³ sucrose lose mass?', 'Water left the cells by osmosis', 'Sucrose entered the cells', 'Starch left the cells')],
  ['% change = (final mass − initial mass) ÷ initial mass × 100', 'Percentages let you compare cylinders that did not start with the same mass', 'Where a graph of the results crosses zero, the water potentials are equal']);
  const onScope = (id) => () => L.all(id).some(s => s.parent && s.parent.kind === 'scope'), sharp = (w, ob) => () => !!L.scoped && L.scoped.what === w && L.scoped.sharp && (!ob || L.scoped.ob === ob);
  guide(T3, 'onion', 'Look at onion cells', 'Make a slide and use the microscope', ['slide', 'onion', 'iodine', 'scope'], [
    out('Put the microscope on a bench', 'scope'), out('Put the glass slide on the bench', 'slide'), { t: 'Lay a thin layer of onion on the slide', s: 'Hold the onion and click the slide.', f: 'onion', ok: () => L.all('slide').some(s => s.sl.what) }, { t: 'Stain it with a drop of iodine solution', f: 'iodine', ok: () => L.all('slide').some(s => s.sl.stained) },
    { t: 'Lower the cover slip', s: 'Choose an empty slot so that your hands are free, then click the slide.', f: 'slide', ok: () => L.all('slide').some(s => s.sl.cover) }, { t: 'Put the slide on the microscope', s: 'Take the slide, then click the microscope.', f: 'scope', ok: onScope('slide') },
    { t: 'Start with the ×4 lens and focus', s: 'Move the focus slider until it is sharp.', f: 'scope', ok: sharp('onion') }, { t: 'Now use the ×40 lens and focus again', f: 'scope', ok: sharp('onion', 40) },
    { t: 'One calculation', quiz: () => ({ q: 'An onion cell is 0.25 mm long. How long does it look at ×400?', a: ['10 mm', '100 mm', '1000 mm', '1600 mm'], r: '100 mm' }) }],
  ['Image size = actual size × magnification', 'Onion cells have a cell wall and a nucleus, but no chloroplasts: the bulb grows underground']);
  guide(T3, 'cheek', 'Look at cheek cells', 'Animal cells, to compare with onion', ['scope', 's_cheek'], [
    out('Put the microscope on a bench', 'scope'), { t: 'Put the cheek cell slide on it', s: 'Hold the slide and click the microscope.', f: 's_cheek', ok: onScope('s_cheek') }, { t: 'Focus with the ×4 lens, then with the ×40 lens', f: 'scope', ok: sharp('cheek', 40) },
    quiz('Which of these do cheek cells not have?', 'A cell wall', 'A nucleus', 'Cytoplasm', 'A cell membrane')],
  ['Cheek cells: cell membrane, cytoplasm and nucleus', 'No cell wall, no chloroplasts and no large vacuole']);

  /* ---------------- photosynthesis and respiration ---------------- */
  const leafTest = (id, t, d, q, end) => guide(T4, id, t, d, ['goggles', id, 'btube*2', 'rack', 'water', 'eth', 'bath', 'tile'], [
    ...bath(95), ...rackUp(2, ['btube']), { t: 'Pour water into one boiling tube', s: 'Fill about a third.', f: 'water', ok: added('water') }, { t: 'Pour ethanol into the other', s: 'Fill about a third. No Bunsen burner here: ethanol is flammable.', f: 'eth', ok: added('eth') },
    { t: 'Stand both tubes in the water bath', s: 'Wait until they are hot.', f: 'bath', ok: () => warmed('water', 85)() && warmed('eth', 65)() }, { t: 'Put the leaf in the hot water', s: 'A few seconds are enough to kill the cells.', f: id, ok: () => L.all(id).some(l => l.st.boiled) },
    { t: 'Take it out and put it in the hot ethanol', s: 'The ethanol dissolves the chlorophyll.', f: id, ok: () => L.all(id).some(l => l.st.white) }, { t: 'Dip it in the hot water again to soften it', f: id, ok: () => L.all(id).some(l => l.st.rinsed) },
    { t: 'Spread the leaf on the white tile', s: 'Put the tile on the bench first.', f: 'tile', ok: () => L.all(id).some(l => l.parent && l.parent.kind === 'tile') }, { t: 'Add iodine solution to the leaf', s: 'Fetch the iodine solution from the food test shelf.', f: 'iodine', ok: () => L.all(id).some(l => l.st.iodine) }, q], end);
  leafTest('leafv', 'Is chlorophyll needed?', 'Test a variegated leaf for starch', quiz('Only the green parts went blue-black. What does this show?', 'Chlorophyll is needed for photosynthesis', 'Light is needed for photosynthesis', 'Water is needed for photosynthesis'), ['Boil in water, boil in ethanol, rinse, then add iodine solution', 'Only the parts with chlorophyll made starch']);
  leafTest('leafc', 'Is light needed?', 'Test a partly covered leaf for starch', quiz('The covered strip stayed orange-brown. What does this show?', 'Light is needed for photosynthesis', 'Chlorophyll is needed for photosynthesis', 'Oxygen is needed for photosynthesis'), ['The plant is kept in the dark for 48 hours first, to use up its starch', 'Only the parts in the light made starch']);
  const counted = d => () => (L.counts || []).some(c => c[0] === d);
  guide(T4, 'pondweed', 'Light and photosynthesis', 'Count bubbles from pondweed', ['weed', 'lamp'], [
    out('Put the pondweed on a bench', 'weed'), { t: 'Put the lamp next to it', s: 'Hold the lamp and click the pondweed.', f: 'lamp', ok: () => L.items.some(i => i.kind === 'lamp' && i.weed) }, { t: 'Count the bubbles for 1 minute', s: 'Click the pondweed.', f: 'weed', ok: counted(10) },
    { t: 'Move the lamp to 20 cm and count again', s: 'Click the lamp to move it.', f: 'lamp', ok: counted(20) }, { t: 'Move the lamp to 40 cm and count again', f: 'lamp', ok: counted(40) },
    quiz('Which variable must be kept the same?', 'The temperature of the water', 'The distance of the lamp', 'The number of bubbles')],
  ['Closer lamp → higher light intensity → faster photosynthesis', 'The bubbles are oxygen', 'Keep the temperature and the carbon dioxide the same']);
  guide(T4, 'yeast', 'Respiration in yeast', 'Does it give off carbon dioxide?', ['rack', 'btube', 'tube', 'yeast', 'glu1', 'lime', 'delivery', 'bath'], [
    ...rackUp(1), { t: 'Pour limewater into the test tube', s: 'Fill about a third.', f: 'lime', ok: added('lime') }, ...bath(40), { t: 'Stand the boiling tube in the bath', f: 'bath', ok: () => L.all('btube').some(b => b.parent && b.parent.kind === 'bath') },
    { t: 'Add yeast suspension and glucose solution to it', s: 'Fill about a third with each.', f: () => L.whereIs(added('yeast')() ? 'glu1' : 'yeast'), ok: both('yeast', 'glu1') }, { t: 'Lead the gas into the limewater', s: 'Hold the delivery tube, click the boiling tube, then click the test tube.', f: 'delivery', ok: () => L.items.some(i => i.link && i.link.to) }, { t: 'Wait for the limewater to change', s: 'The yeast needs a little time.', f: 'tube', ok: () => did(/limewater turns milky/) },
    quiz('What does the milky limewater show?', 'Yeast gives off carbon dioxide', 'Yeast gives off oxygen', 'Yeast takes in carbon dioxide')],
  ['Without oxygen, yeast respires: glucose → alcohol + carbon dioxide', 'A layer of oil on top keeps the air out', 'Carbon dioxide turns limewater milky']);

  const X = K.by.x;
  guide(T5, 'mystery', 'What is in food X?', 'A different food every visit. Test it like a practical exam', ['goggles', 'x', 'rack', 'tube*3', 'iodine', 'biu', 'ben'], [
    ...rackUp(3), { t: 'Test food X with iodine solution', s: 'Use a fresh tube for each test.', f: 'x', ok: both('x', 'iodine') }, { t: 'Test it with biuret solution', f: 'x', ok: both('x', 'biu') }, { t: "Test it with Benedict's solution, heated", s: 'Fetch the water bath, set it to 80 °C and stand the tube in it for half a minute.', f: 'bath', ok: () => ves((v, i) => i.x && (i.added || []).includes(nm('ben')) && v.T > 74) },
    { t: 'What is in food X?', quiz: () => ({ q: 'Use your notebook. A tube that stays blue in the bath has no reducing sugar.', a: X.all, r: X.an }) }], ['Reload the page for a new food X']);

  L.open({ groups: [T1, T2, T3, T4, T5], first: 'starch', board: ['Fresh biology lab', ['Take what you need from the shelves.', 'Work at bench 1, 2 or 3.', '!No flames near ethanol.']] });
})();
