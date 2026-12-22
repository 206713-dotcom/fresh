/* Fresh Practical · Chemistry: the guides.
   guide(group, id, title, what it is for, things to fetch, steps, what to remember).
   A step: t title, s help, f what to point at, ok() is it done?, or quiz() a question. */
(function () {
  'use strict';
  const L = window.LAB; if (!L) return;
  const { guide, amt, conc, ves, did, bun, V, spot, put, placed, PUT, setBunsen, rackUp, out, K, C, W } = L.guideKit;
  const GROUPS = ['Identify ions and gases', 'Reactions', 'Make a substance', 'Challenge'];
  /* ---------------- identifying ions and gases ---------------- */
  const [T1, T2, T3, T4] = GROUPS;
  const loop = () => L.items.find(i => i.kind === 'loop') || {};
  const flameQ = () => { const f = L.flameLast; return { q: 'Which ion gives this colour?', a: ['Li⁺', 'Na⁺', 'K⁺', 'Ca²⁺', 'Ba²⁺', 'Cu²⁺'], r: f ? f.ion.replace('^2+', '²⁺').replace('^+', '⁺') : 'Li⁺' }; };
  const clean = [
    { t: 'Dip the wire loop in the acid', s: 'Hold the loop and click the concentrated hydrochloric acid. It is corrosive: in a real lab, use a few drops on a watch glass.', f: 'hclc', ok: () => loop().acid },
    { t: 'Burn it clean in the blue flame', s: 'Hold it in the flame until no more colour comes off.', f: 'bunsen', ok: () => loop().clean }];
  guide(T1, 'flame', 'Flame tests', 'Find out which metal ion is in a salt from the colour of the flame', ['goggles', 'bunsen', 'loop', 'hclc', 's_licl', 's_cucl2'], [
    ...setBunsen, out('Put the acid and both salts on the bench, away from the flame', 'hclc', 's_licl', 's_cucl2'), ...clean,
    { t: 'Pick up a little lithium chloride', s: 'Dip the clean loop in the acid again to make it damp if you like, then click the lithium chloride jar.', f: 's_licl', ok: () => did(/lithium chloride \|/) },
    { t: 'Hold it in the edge of the blue flame', s: `Watch the colour. ${W.coarse ? 'Help has a light switch: with the lights off you see it better.' : 'Press L to switch the lights off and see it better.'}`, f: 'bunsen', ok: () => did(/lithium chloride in the blue flame/) },
    { t: 'What did you see?', quiz: flameQ },
    { t: 'Clean the loop, then test copper(II) chloride', s: 'Acid, flame, salt, flame. If you skip the cleaning, the colours mix.', f: () => { const l = loop(); return L.whereIs(l.acid || (l.sample && !l.cleanAsk) ? 'bunsen' : l.clean && !l.cleanAsk ? 's_cucl2' : 'hclc'); }, ok: () => did(/copper\(ii\) chloride in the blue flame/i) },
  ], ['Li⁺ red', 'Na⁺ yellow', 'K⁺ lilac', 'Ca²⁺ orange-red', 'Ba²⁺ light green', 'Cu²⁺ blue-green']);

  guide(T1, 'cations', 'Tests for cations', 'Sodium hydroxide and ammonia: a few drops, then excess', ['goggles', 'rack', 'tube*2', 'naoh', 'nh3', 'cuso4', 'znso4'], [
    ...rackUp(2), 
    { t: 'Pour 1 cm depth of copper(II) sulfate into a tube', s: 'Hold the bottle and click the tube.', f: 'cuso4', ok: () => ves(v => amt(v, 'Cu^2+') + amt(v, 'Cu(OH)2') > 0.05) },
    { t: 'Add a few drops of sodium hydroxide', s: 'Watch the colour of the precipitate.', f: 'naoh', ok: () => ves(v => amt(v, 'Cu(OH)2') > 0.01) },
    { t: 'Now add it in excess', s: 'Add 1 cm depth or more to the same tube. Does the precipitate dissolve?', f: 'naoh', ok: () => ves(v => amt(v, 'Cu(OH)2') > 0.05 && conc(v, 'OH^-') > 0.03) },
    { t: 'What happened?', quiz: () => ({ q: 'Cu²⁺ with aqueous sodium hydroxide gives…', a: ['a light blue precipitate, insoluble in excess', 'a light blue precipitate, soluble in excess', 'a green precipitate, insoluble in excess', 'a dark blue solution at once'], r: 'a light blue precipitate, insoluble in excess' }) },
    { t: 'Pour 1 cm depth of zinc sulfate into the other tube', f: 'znso4', ok: () => ves(v => amt(v, 'Zn^2+') + amt(v, 'Zn(OH)2') > 0.05) },
    { t: 'Add a few drops of aqueous ammonia', f: 'nh3', ok: () => ves(v => amt(v, 'Zn(OH)2') > 0.005) },
    { t: 'Now add ammonia in excess', s: 'Keep adding 1 cm depth at a time until you see a change.', f: 'nh3', ok: () => ves(v => amt(v, '[Zn(NH3)4]^2+') > 0.05 && amt(v, 'Zn(OH)2') < 0.002) },
    { t: 'What happened?', quiz: () => ({ q: 'Zn²⁺ with aqueous ammonia gives…', a: ['a white precipitate, soluble in excess, giving a colourless solution', 'a white precipitate, insoluble in excess', 'no precipitate', 'a red-brown precipitate'], r: 'a white precipitate, soluble in excess, giving a colourless solution' }) },
  ], ['Al³⁺ white, soluble in excess NaOH only', 'Ca²⁺ white with NaOH, insoluble', 'Cr³⁺ green, soluble in excess NaOH', 'Cu²⁺ light blue; dark blue solution in excess NH₃', 'Fe²⁺ green, insoluble', 'Fe³⁺ red-brown, insoluble', 'Zn²⁺ white, soluble in both']);

  guide(T1, 'anions', 'Tests for anions', 'Chloride with silver nitrate, sulfate with barium nitrate', ['goggles', 'rack', 'tube*2', 'hno3', 'agno3', 'bano3', 'nacl', 'na2so4'], [
    ...rackUp(2), 
    { t: 'Pour 1 cm depth of sodium chloride into a tube', f: 'nacl', ok: () => ves(v => amt(v, 'Cl^-') > 0.2) },
    { t: 'Acidify it with a few drops of dilute nitric acid', s: 'This removes carbonate ions, which would also give a precipitate.', f: 'hno3', ok: () => ves(v => amt(v, 'Cl^-') > 0.2 && amt(v, 'H^+') > 0.1) },
    { t: 'Add aqueous silver nitrate', f: 'agno3', ok: () => ves(v => amt(v, 'AgCl') > 0.004) },
    { t: 'What did you see?', quiz: () => ({ q: 'Chloride ions give…', a: ['a white precipitate', 'a cream precipitate', 'a yellow precipitate', 'effervescence'], r: 'a white precipitate' }) },
    { t: 'Pour 1 cm depth of sodium sulfate into the other tube', f: 'na2so4', ok: () => ves(v => amt(v, 'SO4^2-') > 0.1 && amt(v, 'Na^+') > 0.2) },
    { t: 'Acidify it with dilute nitric acid', f: 'hno3', ok: () => ves(v => amt(v, 'SO4^2-') > 0.05 && amt(v, 'H^+') > 0.1) },
    { t: 'Add aqueous barium nitrate', f: 'bano3', ok: () => ves(v => amt(v, 'BaSO4') > 0.004) },
    { t: 'One question', quiz: () => ({ q: 'Why is nitric acid added, not sulfuric acid?', a: ['Sulfuric acid contains sulfate ions, so it would give a precipitate itself', 'Sulfuric acid is too weak', 'Nitric acid makes the test faster', 'Sulfuric acid is coloured'], r: 'Sulfuric acid contains sulfate ions, so it would give a precipitate itself' }) },
  ], ['Cl⁻ white', 'Br⁻ cream', 'I⁻ yellow', 'SO₄²⁻ white with Ba²⁺', 'CO₃²⁻ effervescence with acid', 'SO₃²⁻ decolourises acidified KMnO₄', 'NO₃⁻ ammonia with NaOH + Al, warmed']);

  guide(T1, 'co2', 'Test for carbon dioxide', 'Make the gas, then bubble it into limewater', ['goggles', 'rack', 'btube', 'tube', 'delivery', 's_chips', 'hcl', 'lime'], [
    ...rackUp(2, ['tube', 'btube']), 
    { t: 'Pour limewater into the test tube', s: '1 cm depth or more.', f: 'lime', ok: () => ves((v, i) => i.id === 'tube' && amt(v, 'Ca^2+') > 0.01) },
    { t: 'Put marble chips in the boiling tube', f: 's_chips', ok: () => ves(v => amt(v, 'CaCO3 chips') > 0.5) },
    { t: 'Fit the bung in the boiling tube', s: 'Hold the delivery tube and click the boiling tube. Then click the limewater: the other end goes in there.', f: 'btube', ok: () => L.items.some(i => i.link && i.link.to) },
    { t: 'Add dilute hydrochloric acid to the marble chips', f: 'hcl', ok: () => did(/limewater turns milky/) },
    { t: 'What did you see?', quiz: () => ({ q: 'The white precipitate in the limewater is…', a: ['calcium carbonate', 'calcium chloride', 'calcium hydroxide', 'carbon'], r: 'calcium carbonate' }) }], ['CO₂ turns limewater milky']);
  guide(T1, 'h2', 'Test for hydrogen', 'The squeaky pop', ['goggles', 'rack', 'tube', 'bunsen', 'splint', 'hcl', 'm_mg'], [
    ...setBunsen, ...rackUp(1), 
    { t: 'Pour dilute hydrochloric acid into the tube', s: 'Fill about a third.', f: 'hcl', ok: () => ves(v => amt(v, 'H^+') > 1) }, { t: 'Light a splint at the burner', s: 'Do this first: the reaction is quick.', f: 'bunsen', ok: () => L.items.some(i => i.state === 'lit') },
    { t: 'Drop in magnesium ribbon', s: 'Three pieces.', f: 'm_mg', ok: () => did(/magnesium ribbon|piece of ribbon/i) }, { t: 'Hold the lighted splint at the mouth', f: 'tube', ok: () => did(/squeaky pop/) },
  ], ['H₂ burns with a squeaky pop']);
  guide(T1, 'o2', 'Test for oxygen', 'Relight a glowing splint', ['goggles', 'rack', 'btube', 'bunsen', 'splint', 'h2o2', 's_mno2'], [
    ...setBunsen, ...rackUp(1, ['btube']),  { t: 'Pour hydrogen peroxide into the boiling tube', f: 'h2o2', ok: () => ves(v => amt(v, 'H2O2') > 1) },
    { t: 'Light a splint at the burner', f: 'bunsen', ok: () => L.items.some(i => i.state === 'lit') }, { t: 'Add a little manganese(IV) oxide', s: 'It is the catalyst.', f: 's_mno2', ok: () => ves(v => amt(v, 'MnO2') > 0.1) },
    { t: 'Blow the splint out and put the glowing end in', f: 'btube', ok: () => did(/relights/) }], ['O₂ relights a glowing splint']);
  guide(T1, 'nh3', 'Test for ammonia and ammonium ions', 'Warm with sodium hydroxide, test with damp red litmus', ['goggles', 'rack', 'btube', 'bunsen', 'nh4cl', 'naoh', 'redlit'], [
    ...setBunsen, ...rackUp(1, ['btube']),  { t: 'Pour ammonium chloride into the boiling tube', f: 'nh4cl', ok: () => ves(v => amt(v, 'NH4^+') > 0.4) }, { t: 'Add the same amount of sodium hydroxide', f: 'naoh', ok: () => ves(v => amt(v, 'NH3') > 0.2) },
    { t: 'Warm the tube gently in the flame', s: 'Pick up the tube and click the burner. After a few seconds click again to take it out.', f: 'btube', ok: () => ves(v => amt(v, 'NH3') + (v.gas.NH3 || 0) > 0.1 && v.T > 55) }, { t: 'Stand the tube in the rack and hold damp red litmus at its mouth', f: 'btube', ok: () => did(/turns from red to blue/) }], ['NH₃ turns damp red litmus blue']);

  /* ---------------- reactions ---------------- */
  guide(T2, 'titration', 'Acid–alkali titration', 'Find the volume that exactly neutralises 25.0 cm³', ['goggles', 'burette', 'flask', 'pipette', 'naoht', 'hclt', 'mo'], [
    { t: 'Stand the burette on a bench', s: PUT, f: put('burette'), ok: placed('burette') }, out('Put the conical flask beside it', 'flask'), { t: 'Fill the burette with the 0.100 mol/dm³ hydrochloric acid', f: 'hclt', ok: () => L.items.some(i => i.kind === 'burette' && i.reading != null) },
    { t: 'Draw 25.0 cm³ of sodium hydroxide into the pipette', f: 'naoht', ok: () => L.items.some(i => i.kind === 'pipette' && i.v.vol > 24) || ves((v, i) => i.id === 'flask' && v.vol > 24) }, { t: 'Run it into the conical flask', f: 'flask', ok: () => ves((v, i) => i.id === 'flask' && v.vol > 24) },
    { t: 'Add a few drops of methyl orange', s: 'It is yellow in alkali.', f: 'mo', ok: () => ves(v => v.dye.mo && v.vol > 24) }, { t: 'Stand the flask under the burette', f: 'burette', ok: () => L.items.some(i => i.kind === 'burette' && i.on) },
    { t: 'Run in the acid until the colour just changes', s: '5 cm³ at a time, then 1 cm³, then one drop at a time from about 24 cm³. Red means you have gone past the end-point: rinse the flask and start again.', f: null, ok: () => did(/methyl orange turns from yellow to orange/) }, { t: 'Record your titre', s: 'Press “Record the titre” on the burette card.', f: null, ok: () => L.titres.length > 0 },
    { t: 'Work it out', quiz: () => ({ q: 'The acid and the alkali are both 0.100 mol/dm³ and react 1 : 1. The titre should be about…', a: ['25.0 cm³', '12.5 cm³', '50.0 cm³', '2.5 cm³'], r: '25.0 cm³' }) }], ['Rinse the burette with the acid and the pipette with the alkali before you fill them', 'Stand the flask on a white tile and swirl it', 'Repeat until two titres agree to within 0.10 cm³, then take their mean']);
  guide(T2, 'metals', 'Displacing a metal', 'A more reactive metal takes the place of a less reactive one', ['goggles', 'rack', 'tube*2', 'cuso4', 'znso4', 'm_zn', 'm_cu'], [
    ...rackUp(2),  { t: 'Pour copper(II) sulfate into a tube', f: 'cuso4', ok: () => ves(v => amt(v, 'Cu^2+') > 0.3) }, { t: 'Drop in zinc granules', s: 'Three granules. Wait and watch.', f: 'm_zn', ok: () => did(/brown solid forms/) },
    { t: 'Pour zinc sulfate into the other tube', f: 'znso4', ok: () => ves(v => amt(v, 'Zn^2+') > 0.3 && !amt(v, 'Zn')) }, { t: 'Drop in copper', f: 'm_cu', ok: () => ves(v => amt(v, 'Cu') > 0.5 && !amt(v, 'Zn') && amt(v, 'Zn^2+') > 0.2) }, { t: 'What does this show?', quiz: () => ({ q: 'Copper does not react with zinc sulfate because…', a: ['copper is less reactive than zinc', 'copper is more reactive than zinc', 'zinc sulfate is insoluble', 'the solution is too cold'], r: 'copper is less reactive than zinc' }) }], ['Zn + Cu²⁺ → Zn²⁺ + Cu']);
  guide(T2, 'halogens', 'Displacing a halogen', 'Chlorine with bromide and iodide', ['goggles', 'rack', 'tube*2', 'cl2', 'kbr', 'ki'], [
    ...rackUp(2),  { t: 'Pour potassium bromide into one tube', f: 'kbr', ok: () => ves(v => amt(v, 'Br^-') + amt(v, 'Br2') > 0.1) }, { t: 'Pour potassium iodide into the other', f: 'ki', ok: () => ves(v => amt(v, 'I^-') + amt(v, 'I2') > 0.1) }, { t: 'Add aqueous chlorine to the bromide', s: 'Chlorine is toxic. Work in a fume cupboard and add only a little.', f: 'cl2', ok: () => ves(v => amt(v, 'Br2') > 0.002) }, { t: 'Add aqueous chlorine to the iodide', f: 'cl2', ok: () => ves(v => amt(v, 'I2') > 0.002) },
    { t: 'What does this show?', quiz: () => ({ q: 'Chlorine displaces bromine and iodine because chlorine is…', a: ['more reactive', 'less reactive', 'a gas', 'coloured'], r: 'more reactive' }) }], ['Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂ (orange)', 'Cl₂ + 2I⁻ → 2Cl⁻ + I₂ (brown)']);
  guide(T2, 'ph', 'Indicators and pH', 'Acid, neutral and alkaline with universal indicator', ['goggles', 'rack', 'tube*3', 'ui', 'hcl', 'naoh'], [
    ...rackUp(3),  { t: 'Pour hydrochloric acid into a tube and add a few drops of universal indicator', f: 'ui', ok: () => ves(v => v.dye.ui && C.pH(v) < 3) }, { t: 'Do the same with sodium hydroxide in another tube', f: 'naoh', ok: () => ves(v => v.dye.ui && C.pH(v) > 12) },
    { t: 'Now pour some of the acid into the alkali, a few drops at a time', s: 'Try to make it green.', f: 'tube', ok: () => ves(v => v.dye.ui && v.vol > 2.2 && amt(v, 'Na^+') > 0.1 && amt(v, 'Cl^-') > 0.1) }], ['red pH 0–2', 'orange 3–4', 'yellow 5–6', 'green 7', 'blue 8–10', 'purple 11–14']);
  guide(T2, 'energy', 'Exothermic or endothermic?', 'Measure the temperature change when a solid dissolves', ['goggles', 'b100', 'thermo', 'water', 's_nh4no3', 's_cacl2'], [
    out('Put the beaker on a bench', 'b100'), { t: 'Pour 25 cm³ of distilled water into the beaker', f: 'water', ok: () => ves(v => v.vol >= 24) }, { t: 'Read the temperature', s: 'Hold the thermometer and click the beaker.', f: 'b100', ok: () => did(/temperature/) }, { t: 'Add three heaped spatulas of ammonium nitrate', s: 'Give it a few seconds to dissolve.', f: 's_nh4no3', ok: () => ves(v => amt(v, 'NH4^+') + amt(v, 'NH4NO3') > 15) }, { t: 'Read the temperature again', f: 'b100', ok: () => did(/temperature/) },
    { t: 'What kind of change is it?', quiz: () => ({ q: 'The temperature falls, so the change is…', a: ['endothermic: it takes in thermal energy', 'exothermic: it gives out thermal energy', 'neutral', 'a combustion'], r: 'endothermic: it takes in thermal energy' }) }], ['Try calcium chloride in fresh water: the temperature rises, so it is exothermic', 'A polystyrene cup is better than a beaker: it is an insulator, so the temperature change is more accurate']);
  guide(T2, 'redox', 'Oxidising and reducing agents', 'The two redox colour changes to know', ['goggles', 'rack', 'tube*2', 'kmno4', 'na2so3', 'ki2', 'h2o2'], [
    ...rackUp(2),  { t: 'Pour sodium sulfite into a tube', s: 'It is a reducing agent.', f: 'na2so3', ok: () => ves(v => amt(v, 'SO3^2-') > 0.1) }, { t: 'Add acidified potassium manganate(VII) to it', f: 'kmno4', ok: () => ves(v => amt(v, 'Mn^2+') > 1e-4) }, { t: 'Pour acidified potassium iodide into the other tube', f: 'ki2', ok: () => ves(v => amt(v, 'I^-') > 0.2) }, { t: 'Add hydrogen peroxide to it', s: 'It is an oxidising agent.', f: 'h2o2', ok: () => ves(v => amt(v, 'I2') > 0.01) }],
  ['A reducing agent turns acidified KMnO₄ purple → colourless', 'An oxidising agent turns acidified KI colourless → brown']);
  guide(T2, 'water', 'Tests for water', 'Two solids that change colour with water', ['goggles', 'basin', 'b100', 's_cuso4a', 'water', 'copaper'], [out('Put the evaporating basin and the beaker on a bench', 'basin', 'b100'), { t: 'Put a spatula-full of anhydrous copper(II) sulfate in the basin', f: 's_cuso4a', ok: () => ves(v => amt(v, 'CuSO4') > 1) }, { t: 'Add a few drops of water', f: 'water', ok: () => ves(v => amt(v, 'CuSO4·5H2O') > 0.1 || amt(v, 'Cu^2+') > 0.1) }, { t: 'Pour a little distilled water into the beaker', s: 'Never dip anything in a stock bottle.', f: 'water', ok: () => ves((v, i) => i.id === 'b100' && v.vol > 0.5) }, { t: 'Dip cobalt(II) chloride paper in it', f: 'b100', ok: () => did(/from blue to pink/) }], ['Anhydrous copper(II) sulfate: white → blue', 'Anhydrous cobalt(II) chloride: blue → pink']);

  /* ---------------- making salts ---------------- */
  const N = id => K.by[id].n.toLowerCase().replace(/\(ii\)/g, '(II)').replace(/\(iii\)/g, '(III)');
  // soluble salt: acid + an excess of an insoluble solid, filter, evaporate, crystallise
  const soluble = (id, name, f, acid, solid, ion, an, why) => guide(T3, id, name, `${f} from ${N(acid)} and ${N(solid)}`, ['goggles', 'bunsen', 'tripod', 'b100', 'flask', 'funnel', 'basin', acid, solid], [
    ...setBunsen, { t: 'Stand the tripod over the burner', s: 'Hold the tripod and click the burner.', f: 'bunsen', ok: () => L.items.some(i => i.kind === 'tripod' && i.placed && L.under(i)) }, out('Put the beaker, flask and basin on the bench', 'b100', 'flask', 'basin'), { t: `Pour 25 cm³ of ${N(acid)} into the beaker`, f: acid, ok: () => ves(v => v.vol > 20 && amt(v, 'H^+') > 10) },
    { t: 'Stand the beaker on the gauze to warm it', f: 'tripod', ok: () => ves((v, i) => i.parent && i.parent.kind === 'tripod' && v.T > 40) }, { t: `Add ${N(solid)} until some is left over`, s: 'An excess makes sure all the acid is used up.', f: solid, ok: () => ves(v => amt(v, ion) > 10 && amt(v, 'H^+') < 1 && C.solidsIn(v).length) },
    { t: 'Take the beaker off, put the funnel on the flask and filter', s: 'Put the funnel on the conical flask first, then pour the beaker into it.', f: 'flask', ok: () => ves((v, i) => i.id === 'flask' && amt(v, ion) > 5 && !C.solidsIn(v).length) }, { t: 'Take the funnel off and pour the filtrate into the basin', f: 'basin', ok: () => ves((v, i) => i.id === 'basin' && amt(v, ion) > 4 && !C.solidsIn(v).length) },
    { t: 'Heat the basin until crystals start to form', s: 'Stand the basin on the gauze. Do not boil it dry.', f: 'tripod', ok: () => ves((v, i) => i.id === 'basin' && C.solidsIn(v).length > 0) }, { t: 'Turn the gas off and leave it to cool', s: 'More crystals grow as it cools.', f: 'bunsen', ok: () => !bun() && ves((v, i) => i.id === 'basin' && C.solidsIn(v).length > 0) },
    { t: 'One question', quiz: () => ({ q: `Why is an excess of ${N(solid)} used?`, a: ['So that all the acid reacts', 'So that the crystals are bigger', 'So that it dissolves faster', 'To make the solution alkaline'], r: 'So that all the acid reacts' }) }], why);
  soluble('cuso4', 'Copper(II) sulfate crystals', 'CuSO₄·5H₂O', 'h2so4', 's_cuo', 'Cu^2+', 'SO4^2-', ['CuO + H₂SO₄ → CuSO₄ + H₂O', 'Dry the blue crystals between filter papers']);
  soluble('mgso4', 'Magnesium sulfate crystals', 'MgSO₄·7H₂O', 'h2so4', 's_mgco3', 'Mg^2+', 'SO4^2-', ['MgCO₃ + H₂SO₄ → MgSO₄ + H₂O + CO₂']);
  soluble('cucl2', 'Copper(II) chloride crystals', 'CuCl₂·2H₂O', 'hcl', 's_cuco3', 'Cu^2+', 'Cl^-', ['CuCO₃ + 2HCl → CuCl₂ + H₂O + CO₂']);
  soluble('znso4', 'Zinc sulfate crystals', 'ZnSO₄·7H₂O', 'h2so4', 's_zno', 'Zn^2+', 'SO4^2-', ['ZnO + H₂SO₄ → ZnSO₄ + H₂O']);
  // insoluble salt: mix two solutions, filter, wash, dry
  const insoluble = (id, name, a, b, k, eq, dry) => guide(T3, id, name, `Precipitation: ${N(a)} with ${N(b)}`, ['goggles', 'b100', 'flask', 'funnel', a, b, 'water'], [
    out('Put the beaker and the flask on a bench', 'b100', 'flask'), { t: `Pour 25 cm³ of ${N(a)} into the beaker`, f: a, ok: () => ves((v, i) => i.id === 'b100' && v.vol > 20) }, { t: `Add 25 cm³ of ${N(b)}`, s: 'A precipitate forms at once.', f: b, ok: () => ves(v => amt(v, k) > 0.3) },
    { t: 'Put the funnel on the flask and filter the mixture', f: 'flask', ok: () => L.items.some(i => i.kind === 'funnel' && amt(i.v, k) > 0.3) }, { t: 'Wash the solid with distilled water', s: 'Pour a little water through the funnel to wash away the other ions.', f: 'water', ok: () => did(/Filtered .*water/) }], [eq, dry || `Leave the ${name.toLowerCase().replace(/\(ii\)/, '(II)')} in the filter paper in a warm oven to dry`]);
  insoluble('baso4', 'Barium sulfate', 'bano3', 'na2so4', 'BaSO4', 'Ba²⁺ + SO₄²⁻ → BaSO₄');
  insoluble('caco3', 'Calcium carbonate', 'cano32', 'na2co3', 'CaCO3', 'Ca²⁺ + CO₃²⁻ → CaCO₃');
  insoluble('agbr', 'Silver bromide', 'agno3', 'kbr', 'AgBr', 'Ag⁺ + Br⁻ → AgBr', 'Dry it in the dark: light turns silver bromide grey');
  insoluble('cuoh', 'Copper(II) hydroxide', 'cuso4', 'naoh', 'Cu(OH)2', 'Cu²⁺ + 2OH⁻ → Cu(OH)₂', 'Dry it between sheets of filter paper. Do not heat it: it breaks down to black copper(II) oxide');

  /* ---------------- the mystery solution ---------------- */
  const X = K.by.x; if (X) guide(T4, 'mystery', 'What is solution X?', 'A different solution every visit. Test it like a practical exam', ['goggles', 'x', 'rack', 'tube*4', 'naoh', 'nh3'], [
    ...rackUp(4), { t: 'Test it with sodium hydroxide and with ammonia', s: 'Use a fresh tube for each test: a few drops, then excess. No precipitate with either? Warm X with sodium hydroxide in a boiling tube and hold damp red litmus paper at the mouth.', f: 'x', ok: () => did(/sodium hydroxide/) && did(/ammonia/) },
    { t: 'Which cation is in X?', quiz: () => ({ q: 'Use your notebook.', a: ['Al³⁺', 'Ca²⁺', 'Cu²⁺', 'Fe²⁺', 'Fe³⁺', 'Zn²⁺', 'NH₄⁺'], r: X.cat }) },
    { t: 'Now find the anion', s: 'Fetch dilute nitric acid, silver nitrate and barium nitrate, and use fresh tubes: acidify, then add one of them. No precipitate with either? Add sodium hydroxide and aluminium foil to X, warm it, and test the gas with damp red litmus paper.', f: () => L.whereIs(!L.has('hno3') ? 'hno3' : !L.has('agno3') ? 'agno3' : 'bano3'), ok: () => did(/silver nitrate/) && did(/barium nitrate/) },
    { t: 'Which anion is in X?', quiz: () => ({ q: 'Use your notebook.', a: ['Cl⁻', 'Br⁻', 'I⁻', 'SO₄²⁻', 'NO₃⁻'], r: X.an }) }], ['Reload the page for a new solution X']);

  L.open({ groups: GROUPS, first: 'flame', alias: { gases: 'co2', indicators: 'ph', displacement: 'metals' }, board: ['Fresh chemistry lab', ['Take what you need from the shelves.', 'Work at bench 1, 2 or 3.', '!Wear your goggles.']] });
})();
