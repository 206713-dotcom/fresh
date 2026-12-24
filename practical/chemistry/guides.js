/* Fresh Practical · Chemistry: the guides.
   guide(group, id, title, what it is for, things to fetch, steps, what to remember).
   A step: t title, h [hold, click, choose], s why or what to watch, ok() is it done?, or quiz() a question.
   See ../lab3d/guides.js. Wording follows the Cambridge IGCSE 0620 mark schemes. */
(function () {
  'use strict';
  const L = window.LAB; if (!L) return;
  const { guide, amt, conc, ves, did, bun, setBunsen, rackUp, out, at, has, TUBE, BTUBE, FEW, CM, THIRD, K, C, W } = L.guideKit;
  const GROUPS = ['Identify ions and gases', 'Reactions', 'Make a substance', 'Challenge'], [T1, T2, T3, T4] = GROUPS;
  const ask = (t, q, r, ...a) => ({ t, quiz: () => ({ q, a: [r, ...a].sort((x, y) => x.length - y.length || (x < y ? -1 : 1)), r }) });
  const thing = id => L.items.find(i => i.id === id) || {}, BT = at('the boiling tube', (v, i) => i.id === 'btube'), used = id => (v, i) => (i.added || []).includes(K.by[id].n);

  /* ---------------- identifying ions and gases ---------------- */
  const loop = () => L.items.find(i => i.kind === 'loop') || {}, IONS = ['Li⁺', 'Na⁺', 'K⁺', 'Ca²⁺', 'Ba²⁺', 'Cu²⁺'];
  const cleanLoop = [
    { t: 'Dip the wire loop in the acid', s: 'The acid loosens anything left on the wire. It is corrosive.', h: ['loop', 'hclc', 'Dip the loop in it'], ok: () => loop().acid || loop().clean },
    { t: 'Burn the loop clean', s: 'You see a flash of colour from the dirt, then nothing. Now the loop is clean.', h: ['loop', 'bunsen', 'Hold the loop in the flame'], ok: () => loop().clean }];
  const flameOf = (id, name, ion, w) => [
    { t: `Pick up a little ${name}`, h: ['loop', id, 'Dip the loop in it'], ok: () => loop().sample === K.by[id].n && !loop().cleanAsk },
    { t: 'Hold it in the edge of the blue flame', s: `Watch the colour. ${W.coarse ? 'To see it better, switch the lights off in Help.' : 'To see it better, press L to switch the lights off.'}`, h: ['loop', 'bunsen', 'Hold the loop in the flame'], ok: () => did(/in the blue flame/) && !!L.flameLast && L.flameLast.w === w },
    { t: 'What did you see?', quiz: () => ({ q: `The flame was ${w}. Which ion gives this colour?`, a: IONS, r: ion }) }];
  guide(T1, 'flame', 'Flame tests', 'Find out which metal ion is in a salt from the colour of the flame', ['goggles', 'bunsen', 'loop', 'hclc', 's_licl', 's_cucl2'], [
    ...setBunsen, out('Put the acid and both salts on the bench', 'hclc', 's_licl', 's_cucl2'),
    ...cleanLoop, ...flameOf('s_licl', 'lithium chloride', 'Li⁺', 'red'),
    { t: 'Clean the loop again: acid', s: 'Always clean it between two salts, so that the colours do not mix.', h: ['loop', 'hclc', 'Dip the loop in it'], ok: () => loop().acid || loop().clean },
    { t: 'Clean the loop again: flame', s: 'The last of the red burns off.', h: ['loop', 'bunsen', 'Hold the loop in the flame'], ok: () => loop().clean },
    ...flameOf('s_cucl2', 'copper(II) chloride', 'Cu²⁺', 'blue-green'),
  ], ['Li⁺ red', 'Na⁺ yellow', 'K⁺ lilac', 'Ca²⁺ orange-red', 'Ba²⁺ light green', 'Cu²⁺ blue-green', 'Now try the other salts from the Solid salts shelf']);

  const cuT = has('the tube with copper(II) sulfate', ['Cu^2+', 'Cu(OH)2'], 0.05), znT = has('the tube with zinc sulfate', ['Zn^2+', 'Zn(OH)2', '[Zn(NH3)4]^2+'], 0.05);
  guide(T1, 'cations', 'Tests for cations', 'Sodium hydroxide and ammonia: a few drops, then excess', ['goggles', 'rack', 'tube*2', 'naoh', 'nh3', 'cuso4', 'znso4'], [
    ...rackUp(2),
    { t: 'Pour copper(II) sulfate into one tube', h: ['cuso4', TUBE, CM], ok: () => !!cuT.get() },
    { t: 'Add a few drops of sodium hydroxide', s: 'Watch for a precipitate. What colour is it?', h: ['naoh', cuT, FEW], ok: () => ves(v => amt(v, 'Cu(OH)2') > 0.01) },
    { t: 'Now add an excess of sodium hydroxide', s: 'Excess means more than enough. Does the precipitate dissolve? Repeat if the guide does not move on.', h: ['naoh', cuT, CM], ok: () => ves(v => amt(v, 'Cu(OH)2') > 0.05 && conc(v, 'OH^-') > 0.03) },
    ask('What happened?', 'Cu²⁺ with aqueous sodium hydroxide gives…', 'a light blue precipitate, insoluble in excess', 'a light blue precipitate, soluble in excess', 'a green precipitate, insoluble in excess', 'a white precipitate, soluble in excess'),
    { t: 'Pour zinc sulfate into the other tube', h: ['znso4', TUBE, CM], ok: () => !!znT.get() },
    { t: 'Add a few drops of aqueous ammonia', s: 'Watch for a precipitate.', h: ['nh3', znT, FEW], ok: () => ves(v => amt(v, 'Zn(OH)2') > 0.005) },
    { t: 'Now add an excess of ammonia', s: 'Keep adding 1 cm depth until the precipitate has gone.', h: ['nh3', znT, CM], ok: () => ves(v => amt(v, '[Zn(NH3)4]^2+') > 0.05 && amt(v, 'Zn(OH)2') < 0.002) },
    ask('What happened?', 'Zn²⁺ with aqueous ammonia gives…', 'a white precipitate, soluble in excess, giving a colourless solution', 'a white precipitate, insoluble in excess', 'no precipitate', 'a red-brown precipitate, insoluble in excess'),
  ], ['Al³⁺ white, soluble in excess NaOH; insoluble in excess NH₃', 'Ca²⁺ white, insoluble in excess NaOH; no precipitate (or very slight) with NH₃', 'Cr³⁺ green, soluble in excess NaOH; insoluble in excess NH₃', 'Cu²⁺ light blue, insoluble in excess NaOH; dark blue solution in excess NH₃', 'Fe²⁺ green, insoluble in excess of both', 'Fe³⁺ red-brown, insoluble in excess of both', 'Zn²⁺ white, soluble in excess of both']);

  const clT = has('the tube with sodium chloride', ['Cl^-', 'AgCl'], 0.2), soT = has('the tube with sodium sulfate', ['SO4^2-', 'BaSO4'], 0.05);
  guide(T1, 'anions', 'Tests for anions', 'Chloride with silver nitrate, sulfate with barium nitrate', ['goggles', 'rack', 'tube*2', 'hno3', 'agno3', 'bano3', 'nacl', 'na2so4'], [
    ...rackUp(2),
    { t: 'Pour sodium chloride into one tube', h: ['nacl', TUBE, CM], ok: () => !!clT.get() },
    { t: 'Acidify it with dilute nitric acid', s: 'The acid removes carbonate ions, which would also give a precipitate.', h: ['hno3', clT, FEW], ok: () => ves(v => amt(v, 'Cl^-') > 0.2 && amt(v, 'H^+') > 0.1) },
    { t: 'Add aqueous silver nitrate', s: 'Watch for a precipitate. What colour is it?', h: ['agno3', clT, FEW], ok: () => ves(v => amt(v, 'AgCl') > 0.004) },
    ask('What did you see?', 'Chloride ions with acidified silver nitrate give…', 'a white precipitate', 'a cream precipitate', 'a yellow precipitate', 'effervescence'),
    { t: 'Pour sodium sulfate into the other tube', h: ['na2so4', TUBE, CM], ok: () => !!soT.get() },
    { t: 'Acidify it with dilute nitric acid', h: ['hno3', soT, FEW], ok: () => ves(v => amt(v, 'SO4^2-') > 0.05 && amt(v, 'H^+') > 0.1) },
    { t: 'Add aqueous barium nitrate', s: 'Watch for a precipitate.', h: ['bano3', soT, FEW], ok: () => ves(v => amt(v, 'BaSO4') > 0.004) },
    ask('One question', 'Why is nitric acid added, not sulfuric acid?', 'Sulfuric acid contains sulfate ions, so it would give a precipitate itself', 'Sulfuric acid is too weak', 'Nitric acid makes the test faster', 'Sulfuric acid is coloured'),
  ], ['Cl⁻ white precipitate with Ag⁺', 'Br⁻ cream precipitate with Ag⁺', 'I⁻ yellow precipitate with Ag⁺', 'SO₄²⁻ white precipitate with Ba²⁺', 'CO₃²⁻ effervescence with acid: the gas turns limewater milky', 'SO₃²⁻ turns acidified KMnO₄ from purple to colourless', 'NO₃⁻ gives ammonia when warmed with NaOH and aluminium foil']);

  const limeT = at('the tube with limewater', (v, i) => i.placed && i.id === 'tube' && amt(v, 'Ca^2+') > 0.01);
  guide(T1, 'co2', 'Test for carbon dioxide', 'Make the gas, then bubble it into limewater', ['goggles', 'rack', 'btube', 'tube', 'delivery', 's_chips', 'hcl', 'lime'], [
    ...rackUp(2, ['tube', 'btube']),
    { t: 'Pour limewater into the test tube', h: ['lime', TUBE, THIRD], ok: () => !!limeT.get() },
    { t: 'Put marble chips in the boiling tube', s: 'Marble is calcium carbonate.', h: ['s_chips', BT, '3 marble chips'], ok: () => ves(v => amt(v, 'CaCO3 chips') > 0.5) },
    { t: 'Join the two tubes with the delivery tube', s: 'The bung goes in the boiling tube. The other end goes in the limewater.', h: () => { const d = thing('delivery'); return d.link && !d.link.to ? [null, limeT] : ['delivery', BT]; }, ok: () => L.items.some(i => i.link && i.link.to) },
    { t: 'Add dilute hydrochloric acid to the marble chips', s: 'It fizzes: carbon dioxide is given off.', h: ['hcl', BT, THIRD], ok: () => did(/hydrochloric acid to Boiling tube|limewater turns milky/) },
    { t: 'Wait and watch the limewater', s: 'The gas bubbles through it.', ok: () => did(/limewater turns milky/) || ves((v, i) => i.id === 'tube' && amt(v, 'CaCO3') > 0.02) },
    ask('What did you see?', 'The limewater went milky because of a white precipitate of…', 'calcium carbonate', 'calcium chloride', 'calcium hydroxide', 'carbon')], ['Carbon dioxide turns limewater milky', 'CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂', 'CO₂ + Ca(OH)₂ → CaCO₃ + H₂O']);
  const splint = () => L.items.some(i => i.state === 'lit'), lightIt = s => ({ t: 'Light a splint at the burner', s, h: ['splint', 'bunsen', 'Light the splint'], ok: splint });
  const acidT = at('the test tube', (v, i) => i.id === 'tube');
  guide(T1, 'h2', 'Test for hydrogen', 'The squeaky pop', ['goggles', 'rack', 'tube', 'bunsen', 'splint', 'hcl', 'm_mg'], [
    ...setBunsen, ...rackUp(1),
    { t: 'Pour dilute hydrochloric acid into the tube', h: ['hcl', TUBE, THIRD], ok: () => ves(v => amt(v, 'H^+') > 1) },
    lightIt('Do this before you add the magnesium: the reaction is quick.'),
    { t: 'Drop in magnesium ribbon', s: 'It fizzes: hydrogen gas is given off.', h: ['m_mg', acidT, '3 pieces of ribbon'], ok: () => did(/magnesium ribbon|pieces? of ribbon/i) },
    { t: 'Hold the lighted splint at the mouth of the tube', s: 'Listen.', h: () => (splint() ? ['splint', acidT, 'Hold the lighted splint at the mouth'] : ['splint', 'bunsen', 'Light the splint']), ok: () => did(/squeaky pop/) },
    ask('What did you hear?', 'Which test and result show that a gas is hydrogen?', 'A lighted splint gives a squeaky pop', 'A glowing splint relights', 'Limewater turns milky', 'Damp red litmus paper turns blue'),
  ], ['Hydrogen: a lighted splint gives a squeaky pop', 'Mg + 2HCl → MgCl₂ + H₂']);
  guide(T1, 'o2', 'Test for oxygen', 'Relight a glowing splint', ['goggles', 'rack', 'btube', 'bunsen', 'splint', 'h2o2', 's_mno2'], [
    ...setBunsen, ...rackUp(1, ['btube']),
    { t: 'Pour hydrogen peroxide into the boiling tube', h: ['h2o2', BTUBE, THIRD], ok: () => ves(v => amt(v, 'H2O2') > 1) },
    lightIt('Do this before you add the catalyst.'),
    { t: 'Add a little manganese(IV) oxide', s: 'It is the catalyst: it speeds the reaction up but is not used up.', h: ['s_mno2', BT, 'A little on a spatula'], ok: () => ves(v => amt(v, 'MnO2') > 0.1) },
    { t: 'Blow the splint out and put the glowing end in', h: () => (splint() ? ['splint', BT, 'Blow it out and put the glowing end in'] : ['splint', 'bunsen', 'Light the splint']), ok: () => did(/relights/) },
    ask('What did you see?', 'Which test and result show that a gas is oxygen?', 'A glowing splint relights', 'A lighted splint gives a squeaky pop', 'A lighted splint goes out', 'Limewater turns milky')], ['Oxygen relights a glowing splint', '2H₂O₂ → 2H₂O + O₂']);
  guide(T1, 'nh3', 'Test for ammonia and ammonium ions', 'Warm with sodium hydroxide, test with damp red litmus', ['goggles', 'rack', 'btube', 'bunsen', 'nh4cl', 'naoh', 'redlit'], [
    ...setBunsen, ...rackUp(1, ['btube']),
    { t: 'Pour ammonium chloride into the boiling tube', h: ['nh4cl', BTUBE, CM], ok: () => ves(v => amt(v, 'NH4^+') > 0.4) },
    { t: 'Add sodium hydroxide', h: ['naoh', BT, CM], ok: () => ves(v => amt(v, 'NH3') > 0.2) },
    { t: 'Warm the tube gently', s: 'Heating drives the ammonia out of the solution. Wait a few seconds for it to get hot.', h: [BT, 'bunsen', 'Warm it gently'], ok: () => ves(v => amt(v, 'NH3') + (v.gas.NH3 || 0) > 0.1 && v.T > 55) },
    { t: 'Put the tube back in the rack', s: `${W.coarse ? 'Tap' : 'Click'} once to take it out of the flame first.`, h: [BT, 'rack'], ok: () => ves((v, i) => i.id === 'btube' && i.parent && i.parent.kind === 'rack') },
    { t: 'Hold damp red litmus paper at the mouth of the tube', s: 'Do not let it touch the liquid: sodium hydroxide would turn it blue too.', h: ['redlit', BT, 'Hold it damp at the mouth (tests the gas)'], ok: () => did(/turns from red to blue/) },
    ask('What does it show?', 'The damp red litmus paper turned blue. Which gas was given off?', 'Ammonia', 'Chlorine', 'Hydrogen', 'Carbon dioxide')], ['Ammonia turns damp red litmus paper blue', 'NH₄⁺ + OH⁻ → NH₃ + H₂O']);

  /* ---------------- reactions ---------------- */
  const flask = at('the conical flask', (v, i) => i.id === 'flask');
  const card = () => (document.querySelector('#burette').hidden ? ['', 'burette', 'Use the burette'] : null);      // nothing to click while its card is open
  guide(T2, 'titration', 'Acid–alkali titration', 'Find the volume that exactly neutralises 25.0 cm³', ['goggles', 'burette', 'flask', 'pipette', 'naoht', 'hclt', 'mo'], [
    out('Put the burette on a bench', 'burette'), out('Put the conical flask beside it', 'flask'), out('Put the sodium hydroxide bottle on the bench', 'naoht'),
    { t: 'Fill the burette with the acid', s: 'This is the 0.100 mol/dm³ hydrochloric acid.', h: ['hclt', 'burette', 'Fill the burette'], ok: () => L.items.some(i => i.kind === 'burette' && i.reading != null) },
    { t: 'Fill the pipette with sodium hydroxide', s: 'A pipette measures exactly 25.0 cm³.', h: ['pipette', 'naoht', 'Draw up 25.0 cm³'], ok: () => L.items.some(i => i.kind === 'pipette' && i.v.vol > 24) || ves((v, i) => i.id === 'flask' && v.vol > 24) },
    { t: 'Empty the pipette into the flask', h: ['pipette', 'flask', 'Run in the 25.0 cm³'], ok: () => ves((v, i) => i.id === 'flask' && v.vol > 24) },
    { t: 'Add a few drops of methyl orange', s: 'It is yellow in alkali and red in acid.', h: ['mo', 'flask', FEW], ok: () => ves(v => v.dye.mo && v.vol > 24) },
    { t: 'Stand the flask under the burette', h: [flask, 'burette', 'Stand it under the burette'], ok: () => L.items.some(i => i.kind === 'burette' && i.on) },
    { t: 'Run in the acid until the yellow just turns orange', s: 'Use the burette card. Add 5 cm³ at a time up to 20 cm³, 1 cm³ at a time up to 24 cm³, then one drop at a time. Red means you added too much: rinse the flask at a sink and start again.', h: card, ok: () => did(/methyl orange turns from yellow to orange/) },
    { t: 'Record your titre', s: 'Press “Record the titre” on the burette card. The titre is the final reading minus the initial reading.', h: card, ok: () => L.titres.length > 0 },
    ask('Work it out', 'The acid and the alkali are both 0.100 mol/dm³ and react 1 : 1. The titre should be about…', '25.0 cm³', '12.5 cm³', '50.0 cm³', '2.5 cm³')],
  ['Rinse the burette with the acid and the pipette with the alkali before you fill them', 'Stand the flask on a white tile and swirl it', 'Repeat until two titres agree to within 0.10 cm³, then take their mean']);
  guide(T2, 'metals', 'Displacing a metal', 'A more reactive metal takes the place of a less reactive one', ['goggles', 'rack', 'tube*2', 'cuso4', 'znso4', 'm_zn', 'm_cu'], [
    ...rackUp(2),
    { t: 'Pour copper(II) sulfate into one tube', h: ['cuso4', TUBE, THIRD], ok: () => ves(v => amt(v, 'Cu^2+') > 0.3) },
    { t: 'Drop in zinc granules', h: ['m_zn', has('the tube with copper(II) sulfate', 'Cu^2+', 0.1), '3 granules'], ok: () => did(/zinc granule|brown solid forms/i) },
    { t: 'Wait and watch the zinc', s: 'Then look at the colour of the solution.', ok: () => did(/brown solid forms/) || ves(v => amt(v, 'Cu') > 0.15 && amt(v, 'Zn^2+') > 0.1) },
    { t: 'Pour zinc sulfate into the other tube', h: ['znso4', TUBE, THIRD], ok: () => ves(v => amt(v, 'Zn^2+') > 0.3 && !amt(v, 'Zn') && amt(v, 'Cu^2+') < 0.01) },
    { t: 'Drop in copper', s: 'Watch. Does anything change?', h: ['m_cu', at('the tube with zinc sulfate', v => amt(v, 'Zn^2+') > 0.3 && !amt(v, 'Zn') && amt(v, 'Cu^2+') < 0.01), '3 pieces of copper'], ok: () => ves(v => amt(v, 'Cu') > 0.5 && !amt(v, 'Zn') && amt(v, 'Zn^2+') > 0.2) },
    ask('What does this show?', 'Copper does not react with zinc sulfate because…', 'copper is less reactive than zinc', 'copper is more reactive than zinc', 'zinc sulfate is insoluble', 'the solution is too cold')],
  ['Zinc displaces copper: a brown solid forms and the blue colour fades', 'Zn + CuSO₄ → ZnSO₄ + Cu', 'Zn + Cu²⁺ → Zn²⁺ + Cu']);
  const brT = has('the tube with potassium bromide', ['Br^-', 'Br2'], 0.1), iT = has('the tube with potassium iodide', ['I^-', 'I2'], 0.1);
  guide(T2, 'halogens', 'Displacing a halogen', 'Chlorine with bromide and iodide', ['goggles', 'rack', 'tube*2', 'cl2', 'kbr', 'ki'], [
    ...rackUp(2),
    { t: 'Pour potassium bromide into one tube', h: ['kbr', TUBE, CM], ok: () => !!brT.get() }, { t: 'Pour potassium iodide into the other tube', h: ['ki', TUBE, CM], ok: () => !!iT.get() },
    { t: 'Add aqueous chlorine to the potassium bromide', s: 'Chlorine is toxic, so a real lab uses a fume cupboard. Watch the colour.', h: ['cl2', brT, CM], ok: () => ves(v => amt(v, 'Br2') > 0.002) },
    { t: 'Add aqueous chlorine to the potassium iodide', s: 'Watch the colour.', h: ['cl2', iT, CM], ok: () => ves(v => amt(v, 'I2') > 0.002) },
    ask('What does this show?', 'Chlorine displaces bromine and iodine because chlorine is…', 'more reactive', 'less reactive', 'a gas', 'coloured')],
  ['Bromine forms: the solution turns orange. Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂', 'Iodine forms: the solution turns brown. Cl₂ + 2I⁻ → 2Cl⁻ + I₂', 'Reactivity decreases down Group VII']);
  const acT = at('the tube with acid', v => amt(v, 'Cl^-') > 0.1 && !amt(v, 'Na^+')), alT = at('the tube with alkali', v => amt(v, 'Na^+') > 0.1);
  /* ---------------- measuring: rate, electrolysis, chromatography ---------------- */
  const vol = (v, a, b) => v.vol > a && v.vol < b, BK = at('an empty beaker', (v, i) => i.ves && /^b\d/.test(i.id) && i.placed && v.vol < 0.05), FL = at('an empty flask', (v, i) => i.id === 'flask' && i.placed && v.vol < 0.05);
  const two = (id, t) => ({ t, h: [id, 'bench'], ok: () => L.all(id).filter(i => i.placed).length > 1 }), RIB = '3 pieces of ribbon', run = k => (L.runs || [])[k] || {}, syr = () => thing('syringe').fit, pack = () => thing('power');
  const strongF = at('the flask with only acid', (v, i) => i.id === 'flask' && conc(v, 'H^+') > 0.8), weakF = at('the flask with acid and water', (v, i) => i.id === 'flask' && conc(v, 'Cl^-') > 0.3 && conc(v, 'Cl^-') < 0.7), halfF = at('the flask with 25 cm³ of acid', (v, i) => i.id === 'flask' && vol(v, 20, 30));
  guide(T2, 'rate', 'Speed of a reaction', 'Collect a gas in a syringe and see how concentration changes the graph', ['goggles', 'flask*2', 'syringe', 'hcl', 'water', 'm_mg'], [
    two('flask', 'Put both flasks on a bench'),
    { t: 'Pour 50 cm³ of hydrochloric acid into one flask', h: ['hcl', FL, '50 cm³'], ok: () => ves((v, i) => i.id === 'flask' && vol(v, 45, 55) && conc(v, 'H^+') > 0.8) },
    { t: 'Fit the gas syringe', s: 'All the gas now goes into the syringe.', h: ['syringe', strongF, 'Fit the bung in it'], ok: () => !!syr() },
    { t: 'Drop in the magnesium', s: 'The timer starts by itself. Watch how steep the line is at the start.', h: ['m_mg', strongF, RIB], ok: () => !!run(0).n },
    { t: 'Wait until the line is flat', s: 'A flat line means that no more gas is given off.', ok: () => !!run(0).done },
    ask('Look at the graph', 'When was the reaction fastest?', 'at the start, where the line is steepest', 'in the middle', 'at the end, where the line is flat'),
    { t: 'Pour 25 cm³ of acid into the other flask', h: ['hcl', FL, '25 cm³'], ok: () => !!halfF.get() || !!weakF.get() },
    { t: 'Add 25 cm³ of distilled water', s: 'The volume is the same as before, but the acid is half as concentrated.', h: ['water', halfF, '25 cm³'], ok: () => !!weakF.get() },
    { t: 'Move the gas syringe to this flask', h: ['syringe', weakF, 'Fit the bung in it'], ok: () => !!syr() && syr() === weakF.get() },
    { t: 'Drop in the same amount of magnesium', s: 'Change only one thing at a time, so that it is a fair test.', h: ['m_mg', weakF, RIB], ok: () => !!run(1).n },
    { t: 'Wait until this line is flat too', s: 'Compare the two lines.', ok: () => !!run(1).done },
    ask('Compare the lines', 'With the less concentrated acid, the line is…', 'less steep, and it levels off at the same volume', 'less steep, and it levels off at half the volume', 'steeper, and it levels off at the same volume'),
    ask('Explain it', 'Why is the reaction slower?', 'there are fewer acid particles in each cm³, so they collide with the magnesium less often', 'the acid particles have less energy, so they move more slowly', 'there is less magnesium to react'),
  ], ['Rate = change in volume ÷ change in time', 'More concentrated: more particles in the same volume, so more frequent collisions', 'The magnesium is the same and the acid is in excess, so the final volume is the same', 'Try it with warm acid, or with marble chips']);

  const cuB = has('the beaker with copper(II) sulfate', 'SO4^2-', 1), brB = has('the beaker with sodium chloride', 'Na^+', 10), on = t => () => { const p = pack(); return !!(p.cell && p.on && p.cell.t === t.get()); }, joined = t => () => { const p = pack(); return !!p.cell && p.cell.t === t.get(); };
  guide(T2, 'electro', 'Electrolysis', 'Pass a current through two solutions and see what forms at each electrode', ['goggles', 'b100*2', 'power', 'cuso4', 'brine', 'bluelit'], [
    two('b100', 'Put both beakers on a bench'),
    { t: 'Pour copper(II) sulfate into one beaker', h: ['cuso4', BK, '50 cm³'], ok: () => ves(v => amt(v, 'Cu^2+') > 5) },
    { t: 'Connect the carbon electrodes', s: 'Carbon conducts electricity and does not react.', h: ['power', cuB, 'Connect the carbon electrodes'], ok: joined(cuB) },
    { t: 'Switch on the power pack', s: 'Watch both electrodes. The black one (−) is the cathode, the red one (+) is the anode.', h: () => (pack().on ? null : ['', 'power', 'Switch it on']), ok: () => on(cuB)() && did(/Passed a current/) },
    ask('What did you see?', 'What forms at the cathode (−)?', 'copper, a pink-brown solid', 'oxygen, a colourless gas', 'hydrogen, a colourless gas'),
    { t: 'Switch it off', s: 'If you leave it on, the blue colour fades as the copper ions are used up.', h: ['', 'power', 'Switch it off'], ok: () => !pack().on },
    { t: 'Pour concentrated sodium chloride into the other beaker', h: ['brine', BK, '50 cm³'], ok: () => !!brB.get() },
    { t: 'Connect the electrodes to this beaker', h: ['power', brB, 'Connect the carbon electrodes'], ok: joined(brB) },
    { t: 'Switch on the power pack', s: 'Now there are bubbles at both electrodes.', h: () => (pack().on ? null : ['', 'power', 'Switch it on']), ok: () => on(brB)() && did(/Passed a current/) },
    { t: 'Test the gas with damp blue litmus paper', s: 'Chlorine is toxic, so a real class does this in a fume cupboard.', h: ['bluelit', brB, 'Hold it damp at the mouth (tests the gas)'], ok: () => did(/bleached/) },
    ask('Which gas is it?', 'The damp litmus paper was bleached. Which gas forms at the anode (+)?', 'chlorine', 'oxygen', 'hydrogen'),
    { t: 'Switch it off', h: ['', 'power', 'Switch it off'], ok: () => !pack().on },
    ask('And the cathode?', 'Which gas forms at the cathode (−) in concentrated sodium chloride?', 'hydrogen, because sodium is more reactive than hydrogen', 'chlorine, because the solution is concentrated', 'none: sodium metal forms there'),
  ], ['Cathode (−): copper or silver if their ions are there; if not, hydrogen', 'Anode (+): a halogen if the solution is a concentrated halide; if not, oxygen', 'Concentrated NaCl gives H₂, Cl₂ and a solution of NaOH', 'Try copper electrodes in copper(II) sulfate: the blue colour stays the same']);

  const sheetOf = () => thing('cpaper').st || {}, wetB = at('the beaker of water', (v, i) => /^b\d/.test(i.id) && i.placed && v.vol > 5);
  guide(T2, 'chroma', 'Chromatography', 'Find out which dyes are in a green food colouring', ['goggles', 'b250', 'water', 'cpaper', 'dyes'], [
    out('Put the beaker and the paper on a bench', 'b250', 'cpaper'),
    { t: 'Pour 25 cm³ of distilled water into the beaker', s: 'Only a little: the water must stay below the pencil line.', h: ['water', BK, '25 cm³'], ok: () => !!wetB.get() },
    { t: 'Put a spot of each dye on the pencil line', s: 'Use small spots, so that they do not run into each other.', h: ['dyes', 'cpaper', 'Put a small spot of each on the pencil line'], ok: () => !!sheetOf().spots },
    ask('Think', 'Why is the start line drawn in pencil?', 'pencil does not dissolve in the solvent', 'pencil is easier to rub out', 'pencil makes the dyes move faster'),
    { t: 'Stand the paper in the water', h: ['cpaper', wetB, 'Stand the paper in it'], ok: () => { const p = thing('cpaper'); return !!(p.parent && p.parent.ves); } },
    { t: 'Wait for the water to rise', s: 'Watch the green spot. Take the paper out before the water reaches the top.', ok: () => !!sheetOf().end },
    { t: 'Take the paper out', h: ['', wetB, 'Take the paper out'], ok: () => { const p = thing('cpaper'); return !!p.st && !p.parent; } },
    { t: 'Lay it on the bench', h: ['cpaper', 'bench'], ok: () => { const p = thing('cpaper'); return !!p.placed && !p.parent; } },
    { t: 'Measure the spots', s: 'Measure from the pencil line to the centre of each spot.', h: ['', 'cpaper', 'Measure the spots'], ok: () => !!sheetOf().read },
    ask('What is in the green colouring?', 'The green colouring (G) contains…', 'dyes A and B', 'dye C only', 'dyes A, B and C', 'dyes B and C'),
    ask('Work out an Rf value', 'Dye A moved 6.4 cm and the solvent moved 8.0 cm. The Rf value of dye A is…', '0.80', '1.25', '1.60', '6.40'),
  ], ['Rf = distance moved by the dye ÷ distance moved by the solvent', 'Two spots at the same height as A and B: the green colouring is a mixture of A and B', 'A pure substance gives only one spot', 'Colourless substances need a locating agent']);

  guide(T2, 'ph', 'Indicators and pH', 'Acid, neutral and alkaline with universal indicator', ['goggles', 'rack', 'tube*3', 'ui', 'hcl', 'naoh', 'water'], [
    ...rackUp(3),
    { t: 'Pour hydrochloric acid into the first tube', h: ['hcl', TUBE, CM], ok: () => !!acT.get() }, { t: 'Pour distilled water into the second tube', h: ['water', TUBE, CM], ok: () => ves((v, i) => used('water')(v, i) && v.vol > 1) }, { t: 'Pour sodium hydroxide into the third tube', h: ['naoh', TUBE, CM], ok: () => !!alT.get() },
    { t: 'Add a few drops of universal indicator to all three', s: 'Compare the colours with the pH chart.', h: ['ui', at('a tube with no indicator yet', (v, i) => i.placed && v.vol > 1 && !v.dye.ui), FEW], ok: () => L.items.filter(i => i.ves && i.v.dye.ui).length >= 3 },
    { t: 'Pour a little of the acid into the alkali', s: 'The acid neutralises the alkali, so the pH falls. Add a few drops at a time and watch.', h: [acT, alT, 'Add a few drops'], ok: () => ves(v => v.dye.ui && v.vol > 2.2 && amt(v, 'Na^+') > 0.1 && amt(v, 'Cl^-') > 0.1) },
    ask('What does it show?', 'Universal indicator turns green. The solution is…', 'neutral (pH 7)', 'strongly acidic (pH 1)', 'weakly acidic (pH 5)', 'strongly alkaline (pH 14)')], ['red: pH 0–2, strongly acidic', 'orange: pH 3–4 · yellow: pH 5–6, weakly acidic', 'green: pH 7, neutral', 'blue: pH 8–10, weakly alkaline', 'purple: pH 11–14, strongly alkaline']);
  guide(T2, 'energy', 'Exothermic or endothermic?', 'Measure the temperature change when a solid dissolves', ['goggles', 'b100', 'thermo', 'water', 's_nh4no3', 's_cacl2'], [
    out('Put the beaker on a bench', 'b100'), { t: 'Pour 25 cm³ of distilled water into the beaker', h: ['water', 'b100', '25 cm³'], ok: () => ves(v => v.vol >= 24) },
    { t: 'Measure the temperature of the water', s: 'This is the initial temperature.', h: ['thermo', 'b100', 'Read the temperature'], ok: () => did(/temperature/) },
    { t: 'Add ammonium nitrate', s: 'Give it a few seconds to dissolve.', h: ['s_nh4no3', 'b100', 'Three heaped spatulas'], ok: () => ves(v => amt(v, 'NH4^+') > 15) },
    { t: 'Measure the temperature again', h: ['thermo', 'b100', 'Read the temperature'], ok: () => did(/temperature/) },
    ask('What kind of change is it?', 'The temperature falls, so the change is…', 'endothermic: it takes in thermal energy from the surroundings', 'exothermic: it transfers thermal energy to the surroundings', 'a neutralisation reaction', 'a combustion reaction')], ['Temperature falls: endothermic. Temperature rises: exothermic', 'Now rinse the beaker and try calcium chloride in fresh water: the temperature rises', 'A polystyrene cup is better than a beaker because it is an insulator, so less thermal energy is transferred']);
  const soT3 = has('the tube with sodium sulfite', 'SO3^2-', 0.05), kiT = at('the tube with potassium iodide', v => amt(v, 'I^-') > 0.2);
  guide(T2, 'redox', 'Oxidising and reducing agents', 'The two redox colour changes to know', ['goggles', 'rack', 'tube*2', 'kmno4', 'na2so3', 'ki2', 'h2o2'], [
    ...rackUp(2),
    { t: 'Pour sodium sulfite into one tube', s: 'Sodium sulfite is a reducing agent.', h: ['na2so3', TUBE, CM], ok: () => ves(v => amt(v, 'SO3^2-') > 0.1) },
    { t: 'Add acidified potassium manganate(VII) to it', s: 'It is purple in the bottle. What colour is it in the tube?', h: ['kmno4', soT3, FEW], ok: () => ves(v => amt(v, 'Mn^2+') > 1e-4) },
    { t: 'Pour acidified potassium iodide into the other tube', h: ['ki2', TUBE, CM], ok: () => !!kiT.get() },
    { t: 'Add hydrogen peroxide to it', s: 'Hydrogen peroxide is an oxidising agent. Watch the colour.', h: ['h2o2', kiT, CM], ok: () => ves(v => amt(v, 'I2') > 0.01) },
    ask('What does it show?', 'A substance turns acidified KMnO₄ from purple to colourless. The substance is…', 'a reducing agent', 'an oxidising agent', 'a catalyst', 'an indicator')],
  ['A reducing agent turns acidified KMnO₄ from purple to colourless', 'An oxidising agent turns aqueous KI from colourless to brown']);
  guide(T2, 'water', 'Tests for water', 'Two solids that change colour with water', ['goggles', 'basin', 'b100', 's_cuso4a', 'water', 'copaper'], [
    out('Put the evaporating basin and the beaker on a bench', 'basin', 'b100'),
    { t: 'Put anhydrous copper(II) sulfate in the basin', s: 'Anhydrous means it has no water in it. It is white.', h: ['s_cuso4a', 'basin', 'One spatula-full'], ok: () => ves(v => amt(v, 'CuSO4') > 1) },
    { t: 'Add a few drops of water', s: 'Watch the colour.', h: ['water', 'basin', FEW], ok: () => ves(v => amt(v, 'CuSO4·5H2O') > 0.1 || amt(v, 'Cu^2+') > 0.1) },
    { t: 'Pour a little distilled water into the beaker', s: 'Never dip anything in a stock bottle: you would contaminate it.', h: ['water', 'b100', '10 cm³'], ok: () => ves((v, i) => i.id === 'b100' && v.vol > 0.5) },
    { t: 'Dip cobalt(II) chloride paper in the water', s: 'Watch the colour.', h: ['copaper', 'b100', 'Dip it in the liquid'], ok: () => did(/from blue to pink/) },
    ask('One question', 'These tests show that water is present. How do you show that the water is pure?', 'Check that it boils at exactly 100 °C', 'Check that it is colourless', 'Test it with litmus paper', 'Add anhydrous copper(II) sulfate')], ['Anhydrous copper(II) sulfate turns from white to blue', 'Anhydrous cobalt(II) chloride turns from blue to pink']);

  /* ---------------- making salts ---------------- */
  const N = id => K.by[id].n.toLowerCase().replace(/\(ii\)/g, '(II)').replace(/\(iii\)/g, '(III)');
  const beaker = at('the beaker', (v, i) => i.id === 'b100'), basin = at('the evaporating basin', (v, i) => i.id === 'basin'), tripod = at('the tripod', (v, i) => i.kind === 'tripod'), funnelOn = () => !!(flask.get() || {}).funnel;
  const filterStep = (t, ok) => ({ t, s: 'The solid stays in the filter paper: it is the residue. The liquid that runs through is the filtrate.', h: () => (funnelOn() ? [beaker, 'flask', 'Filter it all'] : ['funnel', 'flask', 'Put the funnel on top']), ok });
  // what to do to get the basin over the flame
  const heatBasin = () => { const on = thing('tripod').on; return !on ? [basin, 'tripod', 'Stand it on the gauze'] : on.id !== 'basin' ? ['', tripod, null, 'to take the beaker off'] : bun() ? null : ['', 'bunsen', 'Light it (air hole closed)']; };
  // soluble salt: acid + an excess of an insoluble solid, filter, evaporate, crystallise. A carbonate fizzes and needs no warming
  const soluble = (id, name, f, acid, solid, ion, why) => {
    const carb = /co3/.test(solid);
    guide(T3, id, name, `${f} from ${N(acid)} and ${N(solid)}`, ['goggles', 'bunsen', 'tripod', 'b100', 'flask', 'funnel', 'basin', acid, solid], [
      ...setBunsen, { t: 'Stand the tripod and gauze over the burner', h: ['tripod', 'bunsen', 'Stand it over the burner'], ok: () => L.items.some(i => i.kind === 'tripod' && i.placed && L.under(i)) }, out('Put the beaker, flask and basin on the bench', 'b100', 'flask', 'basin'),
      { t: `Pour 25 cm³ of ${N(acid)} into the beaker`, h: [acid, beaker, '25 cm³'], ok: () => ves(v => v.vol > 20 && amt(v, 'H^+') > 10) },
      ...(carb ? [] : [{ t: 'Warm the acid', s: 'Warm acid reacts faster. Wait a few seconds for it to heat up.', h: [beaker, 'tripod', 'Stand it on the gauze'], ok: () => ves((v, i) => i.parent && i.parent.kind === 'tripod' && v.T > 40) }]),
      { t: `Add ${N(solid)} in excess`, s: carb ? 'Add it until the fizzing stops and some solid is left at the bottom. Then all the acid has reacted.' : 'Add it until some solid is left at the bottom and no more dissolves. Then all the acid has reacted.', h: [solid, beaker, 'Three heaped spatulas'], ok: () => ves(v => amt(v, ion) > 10 && amt(v, 'H^+') < 1 && C.solidsIn(v).length) },
      filterStep('Filter off the excess solid', () => ves((v, i) => i.id === 'flask' && amt(v, ion) > 5 && !C.solidsIn(v).length)),
      { t: 'Pour the filtrate into the evaporating basin', h: () => (funnelOn() ? ['', 'flask', 'Take the funnel off', 'to take the funnel off'] : [flask, basin, 'Pour it all in']), ok: () => ves((v, i) => i.id === 'basin' && amt(v, ion) > 4 && !C.solidsIn(v).length) },
      { t: 'Heat the basin until crystals start to form', s: 'It takes about 20 seconds. Crystals mean that the solution is saturated. Do not boil it dry: that would spoil them.', h: heatBasin, ok: () => ves((v, i) => i.id === 'basin' && C.solidsIn(v).length > 0) },
      { t: 'Turn the gas off and let it cool', s: 'More crystals grow as the solution cools. Then filter them off and dry them between filter papers.', h: ['', 'bunsen', 'Turn the gas off'], ok: () => !bun() && ves((v, i) => i.id === 'basin' && C.solidsIn(v).length > 0) },
      ask('One question', `Why is an excess of ${N(solid)} used?`, 'So that all the acid reacts', 'So that the crystals are bigger', 'So that it dissolves faster', 'To make the solution alkaline')], why.concat('Method: excess solid, filter, heat to the point of crystallisation, cool, filter, dry'));
  };
  soluble('cuso4', 'Copper(II) sulfate crystals', 'CuSO₄·5H₂O', 'h2so4', 's_cuo', 'Cu^2+', ['CuO + H₂SO₄ → CuSO₄ + H₂O']);
  soluble('mgso4', 'Magnesium sulfate crystals', 'MgSO₄·7H₂O', 'h2so4', 's_mgco3', 'Mg^2+', ['MgCO₃ + H₂SO₄ → MgSO₄ + H₂O + CO₂']);
  soluble('cucl2', 'Copper(II) chloride crystals', 'CuCl₂·2H₂O', 'hcl', 's_cuco3', 'Cu^2+', ['CuCO₃ + 2HCl → CuCl₂ + H₂O + CO₂']);
  soluble('znso4', 'Zinc sulfate crystals', 'ZnSO₄·7H₂O', 'h2so4', 's_zno', 'Zn^2+', ['ZnO + H₂SO₄ → ZnSO₄ + H₂O']);
  // insoluble salt: mix two solutions, filter, wash, dry
  const insoluble = (id, name, a, b, k, eq, dry) => guide(T3, id, name, `Precipitation: ${N(a)} with ${N(b)}`, ['goggles', 'b100', 'flask', 'funnel', a, b, 'water'], [
    out('Put the beaker and the flask on a bench', 'b100', 'flask'), { t: `Pour 25 cm³ of ${N(a)} into the beaker`, h: [a, beaker, '25 cm³'], ok: () => ves((v, i) => i.id === 'b100' && v.vol > 20) },
    { t: `Add 25 cm³ of ${N(b)}`, s: 'Watch: the two solutions react and an insoluble solid forms. This is a precipitate.', h: [b, beaker, '25 cm³'], ok: () => ves(v => amt(v, k) > 0.3) },
    filterStep('Filter the mixture', () => L.items.some(i => i.kind === 'funnel' && amt(i.v, k) > 0.3)),
    { t: 'Wash the solid with distilled water', s: 'Pour it through the filter paper. It washes away the soluble ions that are left on the solid.', h: ['water', 'flask', '10 cm³'], ok: () => did(/Washed the residue with distilled water/) },
    ask('One question', 'Why is the residue washed with distilled water?', 'To remove soluble impurities', 'To dissolve the residue', 'To make it dry faster', 'To cool it down')], [eq, dry || `Leave the ${name.toLowerCase()} in the filter paper in a warm oven to dry`]);
  insoluble('baso4', 'Barium sulfate', 'bano3', 'na2so4', 'BaSO4', 'Ba²⁺ + SO₄²⁻ → BaSO₄');
  insoluble('caco3', 'Calcium carbonate', 'cano32', 'na2co3', 'CaCO3', 'Ca²⁺ + CO₃²⁻ → CaCO₃');
  insoluble('agbr', 'Silver bromide', 'agno3', 'kbr', 'AgBr', 'Ag⁺ + Br⁻ → AgBr', 'Dry it in the dark: light turns silver bromide grey');
  insoluble('cuoh', 'Copper(II) hydroxide', 'cuso4', 'naoh', 'Cu(OH)2', 'Cu²⁺ + 2OH⁻ → Cu(OH)₂', 'Dry it between sheets of filter paper. Do not heat it: it breaks down to black copper(II) oxide');

  /* ---------------- the mystery solution ---------------- */
  const X = K.by.x, NAOH = K.by.naoh.n, NH3 = K.by.nh3.n, HNO3 = K.by.hno3.n, xT = (n, p) => at(n, (v, i) => i.placed && i.ves && i.x && p(i.added || [], v)), xs = n => L.items.filter(i => i.ves && i.x).length >= n;
  const only = xT('a tube with only X in it', a => a.length < 2), naT = xT('the tube with X and sodium hydroxide', a => a.includes(NAOH)), amT = xT('the tube with X and ammonia', a => a.includes(NH3)), acidX = xT('a tube with X and nitric acid', a => a.length === 2 && a.includes(HNO3));
  // if a tube was used up by mistake, the card says how to get another one ready
  const inX = n => L.items.some(i => i.ves && i.x && (i.added || []).includes(n)), fresh = h => () => (only.get() ? h : ['x', TUBE, CM]), acidic = h => () => (acidX.get() ? h : only.get() ? ['hno3', only, FEW] : ['x', TUBE, CM]);
  if (X) guide(T4, 'mystery', 'What is solution X?', 'A different solution every visit. Test it like a practical exam', ['goggles', 'x', 'rack', 'tube*4', 'naoh', 'nh3'], [
    ...rackUp(4), { t: 'Pour solution X into two tubes', s: 'Use a fresh tube for every test.', h: ['x', TUBE, CM], ok: () => xs(2) },
    { t: 'Add a few drops of sodium hydroxide to one', s: 'Is there a precipitate? What colour?', h: fresh(['naoh', only, FEW]), ok: () => inX(NAOH) },
    { t: 'Add an excess of sodium hydroxide to the same tube', s: 'Does the precipitate dissolve?', h: ['naoh', naT, CM], ok: () => did(/Added aqueous sodium hydroxide/) },
    { t: 'Add a few drops of ammonia to the other tube', s: 'Is there a precipitate? What colour?', h: fresh(['nh3', only, FEW]), ok: () => inX(NH3) },
    { t: 'Add an excess of ammonia to the same tube', s: 'Does the precipitate dissolve?', h: ['nh3', amT, CM], ok: () => did(/Added aqueous ammonia/) },
    { t: 'Which cation is in X?', quiz: () => ({ q: 'Use your notebook. If there was no precipitate with either, warm X with sodium hydroxide in a boiling tube and hold damp red litmus paper at the mouth.', a: ['Al³⁺', 'Ca²⁺', 'Cu²⁺', 'Fe²⁺', 'Fe³⁺', 'Zn²⁺', 'NH₄⁺'], r: X.cat }) },
    { t: 'Now find the anion: fetch three more reagents', list: ['hno3', 'agno3', 'bano3'] },
    { t: 'Pour solution X into the other two tubes', h: ['x', TUBE, CM], ok: () => xs(4) },
    { t: 'Acidify both with dilute nitric acid', h: fresh(['hno3', only, FEW]), ok: () => L.items.filter(i => i.ves && i.x && (i.added || []).includes(HNO3)).length >= 2 },
    { t: 'Add silver nitrate to one of them', s: 'White, cream or yellow precipitate? Or none?', h: acidic(['agno3', acidX, FEW]), ok: () => inX(K.by.agno3.n) },
    { t: 'Add barium nitrate to the other', s: 'Is there a white precipitate?', h: acidic(['bano3', acidX, FEW]), ok: () => inX(K.by.bano3.n) },
    { t: 'Which anion is in X?', quiz: () => ({ q: 'Use your notebook. If there was no precipitate with either, warm X with sodium hydroxide and aluminium foil, and test the gas with damp red litmus paper.', a: ['Cl⁻', 'Br⁻', 'I⁻', 'SO₄²⁻', 'NO₃⁻'], r: X.an }) }], ['Reload the page for a new solution X']);

  L.open({ groups: GROUPS, first: 'flame', alias: { gases: 'co2', indicators: 'ph', displacement: 'metals' }, board: ['Fresh chemistry lab', ['Take what you need from the shelves.', 'Work at bench 1, 2 or 3.', '!Wear your goggles.']] });
})();
