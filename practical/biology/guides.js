/* Fresh Practical · Biology: the guides. ../lab3d/guides.js runs them (see there for what a step can say).
   A step: t title, h [hold, click, choose], s why or what to watch, ok() is it done?, or quiz() a question.
   Wording follows the Cambridge IGCSE Biology 0610 practical skills. */
(function () {
  'use strict';
  const L = window.LAB; if (!L || !L.guideKit) return;
  const { guide, amt, ves, did, rackUp, out, at, TUBE, BTUBE, FEW, CM, THIRD } = L.guideKit, K = window.KIT;
  const T1 = 'Food tests', T2 = 'Enzymes', T3 = 'Cells and osmosis', T4 = 'Photosynthesis and respiration', T5 = 'Put it all together';
  const nm = id => K.by[id].n, SPOON = 'One spatula-full', BATH = 'Stand it in the water bath';
  const got = (i, ...ids) => ids.every(id => (i.added || []).includes(nm(id)));
  const added = (id, n) => () => L.items.filter(i => i.ves && got(i, id)).length >= (n || 1);
  const both = (a, b) => () => L.items.some(i => i.ves && got(i, a, b));
  const quiz = (q, r, ...a) => ({ t: 'What does it show?', quiz: () => ({ q, a: [r, ...a].sort((x, y) => x.length - y.length || (x < y ? -1 : 1)), r }) });
  const inBath = i => !!i.parent && i.parent.kind === 'bath';
  // the tube that already has one thing in it, but not another
  const tube = (n, yes, no) => at(n, (v, i) => i.placed && i.ves && got(i, yes) && !(no && got(i, no)));
  const need = (n, no) => at(n, (v, i) => i.placed && i.ves && (i.added || []).length > 0 && !got(i, no));
  const bath = t => [out('Put the water bath on a bench', 'bath'), { t: `Set the water bath to ${t} °C`, h: ['', 'bath', `Set it to ${t} °C`], ok: () => L.items.some(i => i.kind === 'bath' && i.set === t) }];
  const warmed = (id, t) => () => ves((v, i) => got(i, id) && inBath(i) && v.T > t);

  /* ---------------- food tests ---------------- */
  guide(T1, 'starch', 'Test for starch', 'Iodine solution: orange-brown to blue-black', ['goggles', 'rack', 'tube*2', 'bread', 'glu', 'water', 'iodine'], [
    ...rackUp(2), { t: 'Put a little bread in one tube', h: ['bread', TUBE, SPOON], ok: added('bread') }, { t: 'Put a little glucose in the other tube', h: ['glu', TUBE, SPOON], ok: added('glu') },
    { t: 'Add water to both tubes', s: 'Do one tube, then the other.', h: ['water', need('a tube with no water in it', 'water'), CM], ok: added('water', 2) },
    { t: 'Add a few drops of iodine solution to both', s: 'Compare the two colours.', h: ['iodine', need('a tube with no iodine solution in it', 'iodine'), FEW], ok: added('iodine', 2) },
    quiz('The bread turned the iodine solution blue-black. What does that show?', 'Bread contains starch', 'Bread contains glucose', 'Bread contains protein')],
  ['Starch: iodine solution turns from orange-brown to blue-black', 'No starch: it stays orange-brown']);
  guide(T1, 'sugar', 'Test for reducing sugar', "Benedict's solution, heated in a water bath", ['goggles', 'rack', 'tube*2', 'glu1', 'glu01', 'ben', 'bath'], [
    ...rackUp(2), { t: 'Pour 1% glucose solution into one tube', h: ['glu1', TUBE, CM], ok: added('glu1') }, { t: 'Pour 0.1% glucose solution into the other', s: 'This one is ten times more dilute.', h: ['glu01', TUBE, CM], ok: added('glu01') },
    { t: "Add Benedict's solution to both tubes", s: 'It is blue. Nothing changes until you heat it.', h: ['ben', need("a tube with no Benedict's solution in it", 'ben'), CM], ok: added('ben', 2) },
    ...bath(80), { t: 'Stand both tubes in the water bath', s: 'Then watch the colours change for about half a minute.', h: () => { const t = at("a tube with Benedict's solution", (v, i) => i.ves && got(i, 'ben') && !inBath(i)); return t.get() ? [t, 'bath', BATH] : null; }, ok: () => did(/brick-red/) && L.items.filter(i => i.ves && amt(i.v, 'redCu') > 1e-3).length >= 2 },
    quiz('One tube went green and the other brick-red. Which had more reducing sugar?', 'The brick-red one', 'The green one', 'They had the same')],
  ['Little reducing sugar: green, then yellow', 'More: orange, then brick-red', 'No reducing sugar: it stays blue']);
  guide(T1, 'protein', 'Test for protein', 'Biuret solution: blue to purple', ['goggles', 'rack', 'tube*2', 'egg', 'sugar', 'water', 'biu'], [
    ...rackUp(2), { t: 'Put a little egg white in one tube', h: ['egg', TUBE, SPOON], ok: added('egg') }, { t: 'Put a little table sugar in the other tube', h: ['sugar', TUBE, SPOON], ok: added('sugar') },
    { t: 'Add water to both tubes', h: ['water', need('a tube with no water in it', 'water'), CM], ok: added('water', 2) },
    { t: 'Add biuret solution to both tubes', s: 'It needs no heating. Compare the two colours.', h: ['biu', need('a tube with no biuret solution in it', 'biu'), CM], ok: added('biu', 2) },
    quiz('What colour shows that protein is present?', 'Purple', 'Blue', 'Brick-red', 'Blue-black')],
  ['Protein: biuret solution turns from blue to purple', 'No protein: it stays blue']);
  const crisps = at('the tube with the crisps', (v, i) => i.ves && i.placed && got(i, 'crisps'));
  guide(T1, 'fat', 'Test for fats and oils', 'The ethanol emulsion test', ['goggles', 'rack', 'tube', 'crisps', 'eth', 'water'], [
    ...rackUp(1), { t: 'Put some crushed crisps in the tube', h: ['crisps', TUBE, SPOON], ok: added('crisps') },
    { t: 'Add ethanol', s: 'Ethanol is flammable: keep it away from flames.', h: ['eth', crisps, CM], ok: both('crisps', 'eth') },
    { t: 'Shake the tube', s: 'The fat dissolves in the ethanol.', h: ['', crisps, 'Shake it gently'], ok: () => did(/^Shook/) },
    { t: 'Add water', s: 'Watch what forms.', h: ['water', crisps, CM], ok: () => did(/emulsion/) },
    quiz('What did you see?', 'A cloudy white emulsion', 'A purple colour', 'A clear solution')],
  ['Fat or oil: a cloudy white emulsion forms', 'No fat: no white emulsion', 'In an exam, say: shake with ethanol, let the bits settle, then pour only the liquid into water']);
  guide(T1, 'vitaminc', 'Test for vitamin C', 'DCPIP loses its blue colour', ['goggles', 'rack', 'tube*2', 'dcpip', 'lemon', 'water'], [
    ...rackUp(2), { t: 'Pour DCPIP into both tubes', s: 'DCPIP is blue.', h: ['dcpip', TUBE, CM], ok: added('dcpip', 2) }, { t: 'Add a few drops of lemon juice to one tube', s: 'Watch the colour.', h: ['lemon', at('one of the tubes', (v, i) => i.ves && i.placed && got(i, 'dcpip')), FEW], ok: () => did(/DCPIP turns colourless/) },
    { t: 'Add a few drops of water to the other tube', s: 'This is the control.', h: ['water', tube('the tube that is still blue', 'dcpip', 'lemon'), FEW], ok: both('dcpip', 'water') },
    quiz('Why is water added to the second tube?', 'As a control, to compare with', 'To cool it down', 'To dissolve the DCPIP')],
  ['Vitamin C: DCPIP turns from blue to colourless', 'The fewer drops needed, the more vitamin C there is']);

  /* ---------------- enzymes ---------------- */
  const stTube = at('the tube with starch', (v, i) => i.ves && got(i, 'starch')), dropper = () => L.items.find(i => i.kind === 'dropper') || {};
  const sampleStep = () => (dropper().sample ? ['dropper', 'tile', 'Add the sample to the next well'] : ['dropper', stTube, 'Take a sample']);
  let tests = -1, since = 0;      // how many drops had been tested, and the time on the clock then
  const waitOrTest = () => { const n = (L.samples || []).length, c = L.clock || 0; if (tests !== n) { tests = n; since = c; } return c - since < 50 && !dropper().sample ? ['', 'clock', 'Wait 1 minute'] : sampleStep(); };
  guide(T2, 'amylase', 'Amylase and temperature', 'Time how long starch takes to disappear', ['goggles', 'rack', 'tube', 'starch', 'amylase', 'iodine', 'tile', 'dropper'], [
    out('Put the white tile on a bench', 'tile'), { t: 'Put a drop of iodine solution in each well', h: ['iodine', 'tile', 'Put a drop of iodine solution in each well'], ok: () => L.items.some(i => i.kind === 'tile' && i.iodine) },
    ...rackUp(1), { t: 'Pour starch suspension into the tube', h: ['starch', TUBE, THIRD], ok: added('starch') },
    { t: 'Fetch the water bath and the stop-clock', list: ['bath', 'clock'] }, out('Put the stop-clock on the bench', 'clock'), ...bath(40),
    { t: 'Stand the tube in the water bath', s: 'Wait a few seconds until the starch is at 40 °C too.', h: () => (inBath(stTube.get() || {}) ? null : [stTube, 'bath', BATH]), ok: warmed('starch', 36) },
    { t: 'Add amylase to the starch', s: 'Amylase is the enzyme that breaks down starch.', h: ['amylase', stTube, CM], ok: both('starch', 'amylase') },
    { t: 'Take a drop and test it on the tile', s: 'Blue-black means there is still starch.', h: sampleStep, ok: () => (L.samples || []).length > 0 },
    { t: 'Wait 1 minute, then test another drop', s: 'Repeat until a drop leaves the iodine solution orange-brown. Then all the starch has gone.', h: waitOrTest, ok: () => (L.samples || []).some(s => !s.y && s.age > 20) },
    quiz('The iodine solution now stays orange-brown. Why?', 'All the starch has been broken down', 'The amylase has been used up', 'The iodine has been denatured')],
  ['Amylase breaks starch down to maltose (a reducing sugar)', 'Try 20 °C: it takes about four times as long', 'Try 80 °C: the enzyme is denatured, so the starch does not disappear']);
  guide(T2, 'catalase', 'Catalase in living tissue', 'Hydrogen peroxide with fresh and boiled liver', ['goggles', 'rack', 'btube*2', 'h2o2', 'liver', 'bliver'], [
    ...rackUp(2, ['btube']), { t: 'Pour hydrogen peroxide into both tubes', h: ['h2o2', BTUBE, CM], ok: added('h2o2', 2) }, { t: 'Drop a cube of fresh liver into one tube', s: 'Watch it fizz.', h: ['liver', at('one of the tubes', (v, i) => i.ves && i.placed && got(i, 'h2o2')), '1 cube'], ok: () => did(/effervescence/) },
    { t: 'Drop a cube of boiled liver into the other tube', s: 'Compare the two tubes.', h: ['bliver', tube('the tube with no liver in it', 'h2o2', 'liver'), '1 cube'], ok: both('h2o2', 'bliver') },
    quiz('Why does boiled liver not fizz?', 'Boiling denatured the catalase', 'Boiling used up the catalase', 'The boiled liver is too cold')],
  ['Catalase breaks hydrogen peroxide down to water and oxygen', 'The gas relights a glowing splint', 'High temperatures change the shape of the active site']);

  /* ---------------- cells and osmosis ---------------- */
  const spud = (n, p) => at(n, (v, i) => i.kind === 'spud' && p(i)), full = () => (L.items.find(i => i.kind === 'balance') || {}).on;
  const weighed = s => s.t > 1500 && s.start && Math.abs(s.seen - s.start) > 0.05;
  guide(T3, 'osmosis', 'Osmosis in potato', 'Weigh, soak, weigh again', ['balance', 'spud*2', 'b100*2', 'water', 'suc10', 'clock'], [
    { t: 'Put both beakers on a bench', h: ['b100', 'bench'], ok: () => L.all('b100').filter(b => b.placed).length >= 2 }, out('Put the balance and the stop-clock on the bench', 'balance', 'clock'),
    { t: 'Pour 50 cm³ of water into one beaker', h: ['water', at('an empty beaker', (v, i) => i.id === 'b100' && i.placed && v.vol < 0.1), '50 cm³'], ok: () => ves((v, i) => i.id === 'b100' && v.vol > 40 && !amt(v, 'sucrose')) },
    { t: 'Pour 50 cm³ of 1.0 mol/dm³ sucrose into the other', h: ['suc10', at('the empty beaker', (v, i) => i.id === 'b100' && i.placed && v.vol < 0.1), '50 cm³'], ok: () => ves((v, i) => i.id === 'b100' && v.vol > 40 && amt(v, 'sucrose') > 10) },
    { t: 'Weigh both potato cylinders', s: 'One at a time. The mass is written in your notebook.', h: () => (full() ? ['', 'balance', null, 'to take the cylinder off'] : [spud('a cylinder you have not weighed', i => !i.start), 'balance', 'Weigh it']), ok: () => L.all('spud').filter(s => s.start).length >= 2 },
    { t: 'Put one cylinder in each beaker', h: [spud('a potato cylinder', i => !(i.parent && i.parent.ves)), at('a beaker with no potato in it', (v, i) => i.id === 'b100' && v.vol > 40 && !L.items.some(s => s.kind === 'spud' && s.parent === i)), 'Put it in'], ok: () => new Set(L.all('spud').filter(s => s.parent && s.parent.ves).map(s => s.parent)).size >= 2 },
    { t: 'Wait 30 minutes', s: 'The clock runs fast here: it takes a few seconds.', h: ['', 'clock', 'Wait 30 minutes'], ok: () => L.all('spud').filter(s => s.t > 1500).length >= 2 },
    { t: 'Take them out and weigh them again', s: 'You blot them dry as you take them out, so that water on the outside is not weighed.', h: () => (full() ? ['', 'balance', null, 'to take the cylinder off'] : [spud('a cylinder that has been soaking', i => i.t > 1500 && !weighed(i)), 'balance', 'Weigh it']), ok: () => L.all('spud').filter(weighed).length >= 2 },
    quiz('Why did the cylinder in 1.0 mol/dm³ sucrose lose mass?', 'Water left the cells by osmosis', 'Sucrose entered the cells', 'Starch left the cells')],
  ['% change = (final mass − initial mass) ÷ initial mass × 100', 'Percentages let you compare cylinders that did not start with the same mass', 'Where a graph of the results crosses zero, the water potentials are equal']);
  const onScope = (id) => () => L.all(id).some(s => s.parent && s.parent.kind === 'scope'), sharp = (w, ob) => () => !!L.scoped && L.scoped.what === w && L.scoped.sharp && (!ob || L.scoped.ob === ob);
  // the microscope card is open already? then there is nothing to click in the room
  const eye = () => { const e = document.querySelector('.scope'); return e && !e.hidden ? null : ['', 'scope', 'Look through the microscope']; };
  guide(T3, 'onion', 'Look at onion cells', 'Make a slide and use the microscope', ['slide', 'onion', 'iodine', 'scope'], [
    out('Put the microscope on a bench', 'scope'), out('Put the glass slide on the bench', 'slide'), { t: 'Lay a thin layer of onion on the slide', s: 'It must be one cell thick, so that light can pass through.', h: ['onion', 'slide', 'Lay a thin layer of onion cells on the slide'], ok: () => L.all('slide').some(s => s.sl.what) },
    { t: 'Stain it with iodine solution', s: 'The stain makes the cells easier to see.', h: ['iodine', 'slide', 'Add a drop of iodine solution'], ok: () => L.all('slide').some(s => s.sl.stained) },
    { t: 'Lower the cover slip', s: 'Lower it slowly, to keep air bubbles out.', h: ['', 'slide', 'Lower the cover slip gently'], ok: () => L.all('slide').some(s => s.sl.cover) }, { t: 'Put the slide on the microscope', h: ['slide', 'scope', 'Put it on the stage'], ok: onScope('slide') },
    { t: 'Focus with the ×4 lens', s: 'Always start with the lowest power. Move the Focus slider slowly until the cells are sharp.', h: eye, ok: sharp('onion') }, { t: 'Change to the ×40 lens and focus again', s: 'Press “×40 lens”, then move the Focus slider until the cells are sharp.', h: eye, ok: sharp('onion', 40) },
    { t: 'One calculation', quiz: () => ({ q: 'An onion cell is 0.25 mm long. How long does it look at ×400?', a: ['10 mm', '100 mm', '1000 mm', '1600 mm'], r: '100 mm' }) }],
  ['Image size = actual size × magnification', 'Onion cells have a cell wall and a nucleus, but no chloroplasts: the bulb grows underground']);
  guide(T3, 'cheek', 'Look at cheek cells', 'Animal cells, to compare with onion', ['scope', 's_cheek'], [
    out('Put the microscope on a bench', 'scope'), { t: 'Put the cheek cell slide on it', h: ['s_cheek', 'scope', 'Put it on the stage'], ok: onScope('s_cheek') }, { t: 'Focus with the ×4 lens', s: 'Always start with the lowest power. Move the Focus slider slowly until the cells are sharp.', h: eye, ok: sharp('cheek') },
    { t: 'Change to the ×40 lens and focus again', s: 'Press “×40 lens”, then move the Focus slider until the cells are sharp.', h: eye, ok: sharp('cheek', 40) },
    quiz('Which of these do cheek cells not have?', 'A cell wall', 'A nucleus', 'Cytoplasm', 'A cell membrane')],
  ['Cheek cells: cell membrane, cytoplasm and nucleus', 'No cell wall, no chloroplasts and no large vacuole']);

  /* ---------------- photosynthesis and respiration ---------------- */
  const hotW = at('the tube of hot water', (v, i) => i.id === 'btube' && v.vol > 2 && !amt(v, 'ethanol')), hotE = at('the tube of hot ethanol', (v, i) => i.id === 'btube' && amt(v, 'ethanol') > 1);
  const leafTest = (id, t, d, q, end) => {
    const leaf = () => L.all(id)[0] || {}, dip = to => () => (leaf().parent && leaf().parent === to.get() ? null : [id, to, 'Put it in']), IN = at('the leaf', (v, i) => i.id === id && !!i.parent && i.parent.kind === 'tile');
    guide(T4, id, t, d, ['goggles', id, 'btube*2', 'rack', 'water', 'eth', 'bath', 'tile'], [
      ...bath(95), ...rackUp(2, ['btube']), { t: 'Pour water into one boiling tube', h: ['water', BTUBE, THIRD], ok: added('water') }, { t: 'Pour ethanol into the other', s: 'Ethanol is flammable, so we heat it in a water bath, never over a flame.', h: ['eth', BTUBE, THIRD], ok: added('eth') },
      { t: 'Stand both tubes in the water bath', s: 'Then wait until they are hot.', h: () => { const b = at('a boiling tube', (v, i) => i.id === 'btube' && !inBath(i)); return b.get() ? [b, 'bath', BATH] : null; }, ok: () => warmed('water', 85)() && warmed('eth', 65)() },
      { t: 'Put the leaf in the hot water', s: 'This kills the cells and breaks their membranes. Wait a few seconds.', h: dip(hotW), ok: () => L.all(id).some(l => l.st.boiled) },
      { t: 'Move the leaf to the hot ethanol', s: 'The ethanol dissolves the chlorophyll. Wait until the leaf is pale.', h: dip(hotE), ok: () => L.all(id).some(l => l.st.white) }, { t: 'Dip the leaf in the hot water again', s: 'Ethanol makes it brittle. The water softens it.', h: dip(hotW), ok: () => L.all(id).some(l => l.st.rinsed) },
      out('Put the white tile on the bench', 'tile'), { t: 'Spread the leaf on the white tile', s: 'The colours are easier to see on white.', h: [id, 'tile', 'Spread it on the tile'], ok: () => L.all(id).some(l => l.parent && l.parent.kind === 'tile') },
      { t: 'Add iodine solution to the leaf', s: 'Blue-black shows where there is starch.', h: ['iodine', IN, 'Add iodine solution to the leaf'], ok: () => L.all(id).some(l => l.st.iodine) }, q], end);
  };
  leafTest('leafv', 'Is chlorophyll needed?', 'Test a variegated leaf for starch', quiz('Only the green parts went blue-black. What does this show?', 'Chlorophyll is needed for photosynthesis', 'Light is needed for photosynthesis', 'Water is needed for photosynthesis'), ['Boil in water, boil in ethanol, rinse, then add iodine solution', 'Only the parts with chlorophyll made starch']);
  leafTest('leafc', 'Is light needed?', 'Test a partly covered leaf for starch', quiz('The covered strip stayed orange-brown. What does this show?', 'Light is needed for photosynthesis', 'Chlorophyll is needed for photosynthesis', 'Oxygen is needed for photosynthesis'), ['The plant is kept in the dark for 48 hours first, to use up its starch', 'Only the parts in the light made starch']);
  const counted = d => () => (L.counts || []).some(c => c[0] === d), count = (d, s) => ({ t: 'Count the bubbles for 1 minute', s, h: ['', 'weed', 'Count the bubbles for 1 minute'], ok: counted(d) }), move = d => ({ t: `Move the lamp to ${d} cm`, h: ['', 'lamp', `Move it to ${d} cm from the pondweed`], ok: () => L.items.some(i => i.kind === 'lamp' && i.weed && i.dist === d) });
  guide(T4, 'pondweed', 'Light and photosynthesis', 'Count bubbles from pondweed', ['weed', 'lamp'], [
    out('Put the pondweed on a bench', 'weed'), { t: 'Put the lamp next to it', s: 'It starts 10 cm away.', h: ['lamp', 'weed', 'Put the lamp next to it'], ok: () => L.items.some(i => i.kind === 'lamp' && i.weed) },
    count(10, 'The bubbles are oxygen, made in photosynthesis. The number goes in your notebook.'), move(20), count(20, 'Are there more or fewer than at 10 cm?'), move(40), count(40, 'Compare all three numbers in your notebook.'),
    quiz('Which variable must be kept the same?', 'The temperature of the water', 'The distance of the lamp', 'The number of bubbles')],
  ['Closer lamp → higher light intensity → faster photosynthesis', 'The bubbles are oxygen', 'Keep the temperature and the carbon dioxide the same']);
  const yTube = at('the boiling tube', (v, i) => i.id === 'btube'), limeT = at('the tube with limewater', (v, i) => i.ves && got(i, 'lime'));
  guide(T4, 'yeast', 'Respiration in yeast', 'Does it give off carbon dioxide?', ['rack', 'btube', 'tube', 'yeast', 'glu1', 'lime', 'delivery', 'bath'], [
    ...rackUp(1), { t: 'Pour limewater into the test tube', h: ['lime', TUBE, THIRD], ok: added('lime') }, ...bath(40), { t: 'Stand the boiling tube in the water bath', s: 'Yeast works fastest when it is warm.', h: ['btube', 'bath', BATH], ok: () => L.all('btube').some(inBath) },
    { t: 'Add yeast suspension to the boiling tube', h: ['yeast', yTube, THIRD], ok: () => L.items.some(i => i.id === 'btube' && got(i, 'yeast')) }, { t: 'Add glucose solution to the yeast', s: 'The yeast uses the glucose for respiration.', h: ['glu1', yTube, THIRD], ok: both('yeast', 'glu1') },
    { t: 'Join the two tubes with the delivery tube', s: 'The bung goes in the boiling tube. The other end goes in the limewater.', h: () => { const d = L.items.find(i => i.kind === 'delivery') || {}; return d.link && !d.link.to ? [null, limeT] : ['delivery', yTube]; }, ok: () => L.items.some(i => i.link && i.link.to) },
    { t: 'Watch the limewater', s: 'The yeast needs a little time. Wait for the limewater to change.', ok: () => did(/limewater turns milky/) },
    quiz('What does the milky limewater show?', 'Yeast gives off carbon dioxide', 'Yeast gives off oxygen', 'Yeast takes in carbon dioxide')],
  ['Without oxygen, yeast respires: glucose → alcohol + carbon dioxide', 'A layer of oil on top keeps the air out', 'Carbon dioxide turns limewater milky']);

  const X = K.by.x, only = at('a tube with only food X in it', (v, i) => i.placed && i.ves && got(i, 'x') && i.added.length === 1), xb = at("the tube with Benedict's solution", (v, i) => i.ves && got(i, 'x', 'ben'));
  guide(T5, 'mystery', 'What is in food X?', 'A different food every visit. Test it like a practical exam', ['goggles', 'x', 'rack', 'tube*3', 'iodine', 'biu', 'ben'], [
    ...rackUp(3), { t: 'Pour food X into all three tubes', s: 'Use a fresh tube for every test.', h: ['x', TUBE, CM], ok: added('x', 3) }, { t: 'Test the first tube with iodine solution', s: 'Blue-black shows starch.', h: ['iodine', only, FEW], ok: both('x', 'iodine') }, { t: 'Test the second tube with biuret solution', s: 'Purple shows protein.', h: ['biu', only, CM], ok: both('x', 'biu') },
    { t: "Add Benedict's solution to the third tube", h: ['ben', only, CM], ok: both('x', 'ben') }, ...bath(80), { t: 'Stand the third tube in the water bath', s: 'Wait about half a minute. Green to brick-red shows reducing sugar. If it stays blue, there is none.', h: () => (inBath(xb.get() || {}) ? null : [xb, 'bath', BATH]), ok: () => ves((v, i) => i.x && got(i, 'ben') && v.T > 74) },
    { t: 'What is in food X?', quiz: () => ({ q: 'Use your notebook. A tube that stays blue in the bath has no reducing sugar.', a: X.all, r: X.an }) }], ['Reload the page for a new food X']);

  L.open({ groups: [T1, T2, T3, T4, T5], first: 'starch', board: ['Fresh biology lab', ['Take what you need from the shelves.', 'Work at bench 1, 2 or 3.', '!No flames near ethanol.']] });
})();
