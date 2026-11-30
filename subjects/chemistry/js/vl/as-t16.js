/* Quilio video lesson: Cambridge AS Chemistry 9701, Topic 16, Hydroxy compounds (alcohols). Original script. */
(function () {
  'use strict';
  // reflux vs distillation apparatus, side by side, simplified line drawing
  function apparatus(g, k, X, u) {
    const a = k.sg(u, 0, 0.3), b = k.sg(u, 0.4, 0.7);
    // reflux: flask with vertical condenser
    g.save(); g.globalAlpha = k.cl(a); g.strokeStyle = '#cfd6e6'; g.lineWidth = 3;
    g.beginPath(); g.arc(240, 360, 55, 0, Math.PI * 2); g.stroke();
    g.strokeRect(228, 120, 24, 190); g.strokeStyle = '#7ab8ff'; g.strokeRect(218, 150, 44, 140); g.restore();
    k.arrow(g, 290, 280, 262, 280, '#7ab8ff', a, 2); k.arrow(g, 262, 160, 290, 160, '#7ab8ff', a, 2);
    X.text(g, 'REFLUX', 240, 90, { px: 22, al: 'center', col: '#ffd84a', a });
    X.text(g, 'vapour condenses and drips back: heat for a long time, nothing escapes', 240, 445, { px: 15, al: 'center', col: '#9fb0cc', a, max: 300, lh: 19 });
    // distillation: flask, side-arm condenser sloping down, collecting flask
    g.save(); g.globalAlpha = k.cl(b); g.strokeStyle = '#cfd6e6'; g.lineWidth = 3;
    g.beginPath(); g.arc(620, 360, 55, 0, Math.PI * 2); g.stroke();
    g.beginPath(); g.moveTo(620, 305); g.lineTo(620, 240); g.lineTo(660, 240); g.lineTo(820, 320); g.stroke();
    g.strokeStyle = '#7ab8ff'; g.beginPath(); g.moveTo(680, 238); g.lineTo(800, 298); g.lineTo(790, 318); g.lineTo(670, 258); g.closePath(); g.stroke();
    g.strokeStyle = '#cfd6e6'; g.beginPath(); g.moveTo(800, 340); g.lineTo(800, 400); g.lineTo(860, 400); g.lineTo(860, 340); g.stroke(); g.restore();
    X.text(g, 'DISTILLATION', 700, 90, { px: 22, al: 'center', col: '#ffd84a', a: b });
    X.text(g, 'vapour leaves and condenses into a separate flask: remove a product as it forms', 700, 445, { px: 15, al: 'center', col: '#9fb0cc', a: b, max: 320, lh: 19 });
  }
  VL.add('as-t16', {
    title: 'AS Alcohols: the complete lesson',
    intro: 'Alcohols: naming, classification and physical properties with hydrogen bonding; making them by hydration, hydrolysis and reduction; combustion; reaction with sodium; substitution to halogenoalkanes; oxidation of primary, secondary and tertiary alcohols with dichromate including reflux and distillation; dehydration to alkenes; esterification; and the tri-iodomethane (iodoform) test.',
    chapters: [
      { t: 'Alcohols', sub: 'What you will master', s: [
        { k: 'pts', h: 'In this lesson', p: ['Naming and classifying alcohols', 'Hydrogen bonding: boiling points and solubility', 'Making alcohols', 'Combustion and reaction with sodium', 'Substitution: making halogenoalkanes', 'Oxidation of 1°, 2° and 3° alcohols; reflux vs distillation', 'Dehydration to alkenes', 'Esterification', 'The tri-iodomethane test'], n: 'Alcohols are compounds with an O H group bonded to a saturated carbon. They sit at the centre of organic synthesis: you can make them from alkenes and halogenoalkanes, and turn them into aldehydes, ketones, carboxylic acids, esters, alkenes and halogenoalkanes. If you know alcohols well, you can find your way around almost every synthesis question at AS.' },
      ] },
      { t: 'Structure and properties', sub: 'Hydrogen bonding', s: [
        { k: 'pts', h: 'Naming and classifying', p: ['General formula CₙH₂ₙ₊₁OH; suffix -ol with position', 'Primary: CH₃CH₂CH₂OH propan-1-ol', 'Secondary: CH₃CH(OH)CH₃ propan-2-ol', 'Tertiary: (CH₃)₃COH 2-methylpropan-2-ol', 'Diols: ethane-1,2-diol (antifreeze)'], n: 'Alcohols are named with the suffix ol and a position number. Classify them by counting the carbons attached to the carbon bearing the O H: one for primary, two for secondary, three for tertiary. This classification decides what happens on oxidation, the most examined reaction in this topic.' },
        { k: 'film', f: 'imf', s: 3, n: 'Alcohol molecules can form hydrogen bonds with each other: a lone pair on oxygen attracts the slightly positive hydrogen of another O H group.' },
        { k: 'pts', h: 'Consequences of hydrogen bonding', p: ['Much higher b.p. than alkanes of similar Mᵣ: ethanol 78 °C vs propane −42 °C', 'Short-chain alcohols mix completely with water (H-bonds to water)', 'Solubility falls as the chain grows: the non-polar chain cannot H-bond', 'Ethanol is a good solvent for both polar and non-polar substances'], n: 'Hydrogen bonds are much stronger than London forces, so alcohols have far higher boiling points than alkanes of similar mass. Ethanol boils at seventy eight degrees, propane at minus forty two. Short alcohols mix completely with water because they hydrogen bond to water molecules. As the carbon chain gets longer, the non polar part dominates and solubility falls: hexanol is only slightly soluble.' },
        { k: 'q', q: 'Explain why butan-1-ol has a higher boiling point than pentane (similar Mᵣ).', a: 'Butan-1-ol forms hydrogen bonds between molecules (O–H···O), which are stronger than the London forces that are the only intermolecular forces in pentane; more energy is needed to separate the molecules.' },
      ] },
      { t: 'Making alcohols', sub: 'Four routes', s: [
        { k: 'tbl', h: 'Routes to alcohols', rows: [['From', 'Reagent and conditions', 'Example'], ['alkene', 'steam, H₃PO₄ catalyst, 300 °C, 60–70 atm', 'C₂H₄ + H₂O → C₂H₅OH'], ['halogenoalkane', 'NaOH(aq), heat under reflux', 'C₂H₅Br + OH⁻ → C₂H₅OH + Br⁻'], ['aldehyde / ketone', 'NaBH₄ (reduction)', 'CH₃CHO + 2[H] → C₂H₅OH'], ['sugar', 'yeast, 35 °C, anaerobic (fermentation)', 'C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂']], c0: 0.16, n: 'There are four routes. Hydration of an alkene with steam and a phosphoric acid catalyst: fast and continuous, but from crude oil. Hydrolysis of a halogenoalkane with aqueous hydroxide. Reduction of an aldehyde or ketone with sodium tetrahydridoborate: aldehydes give primary alcohols, ketones give secondary. And fermentation of sugars by yeast, in the absence of air at about thirty five degrees: renewable, but slow, and the ethanol must be distilled from the mixture.' },
        { k: 'q', q: 'Which alcohol forms when propanone is reduced with NaBH₄?', a: 'Propan-2-ol (a secondary alcohol): CH₃COCH₃ + 2[H] → CH₃CH(OH)CH₃.' },
      ] },
      { t: 'Combustion and sodium', sub: 'The O–H bond', s: [
        { k: 'eq', h: 'Combustion', lines: ['C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O', 'clean, blue flame; used as a fuel (biofuel)'], px: 32, n: 'Alcohols burn completely in oxygen with a clean blue flame, giving carbon dioxide and water. Ethanol made by fermentation is used as a biofuel, mixed with petrol.' },
        { k: 'eq', h: 'With sodium', lines: ['2C₂H₅OH + 2Na → 2C₂H₅O⁻Na⁺ + H₂', 'product: sodium ethoxide', 'fizzing, Na dissolves: slower than with water'], px: 30, n: 'Sodium reacts with alcohols much as it does with water, but more gently. The O H hydrogen is replaced, giving hydrogen gas and sodium ethoxide, an ionic compound. The reaction is slower than with water because the ethyl group pushes electron density onto the oxygen, making the O H bond less polar and the hydrogen less readily released. Fizzing with sodium is a test for an O H group, though water and acids do it too.' },
        { k: 'q', q: 'Write the equation for propan-1-ol with sodium and name the organic product.', a: '2CH₃CH₂CH₂OH + 2Na → 2CH₃CH₂CH₂O⁻Na⁺ + H₂; sodium propoxide.' },
      ] },
      { t: 'Substitution: alcohol to halogenoalkane', sub: 'Replacing –OH', s: [
        { k: 'tbl', h: 'Reagents', rows: [['Target', 'Reagent', 'Equation (ethanol)'], ['chloroalkane', 'PCl₅ (room temp)', 'C₂H₅OH + PCl₅ → C₂H₅Cl + POCl₃ + HCl'], ['chloroalkane', 'SOCl₂', 'C₂H₅OH + SOCl₂ → C₂H₅Cl + SO₂ + HCl'], ['chloroalkane', 'HCl / ZnCl₂ (best for 3°)', 'C₂H₅OH + HCl → C₂H₅Cl + H₂O'], ['bromoalkane', 'KBr + conc. H₂SO₄ (makes HBr)', 'C₂H₅OH + HBr → C₂H₅Br + H₂O'], ['iodoalkane', 'red P + I₂ (makes PI₃), heat', '3C₂H₅OH + PI₃ → 3C₂H₅I + H₃PO₃']], c0: 0.16, n: 'The O H group can be replaced by a halogen. Phosphorus pentachloride reacts at room temperature, releasing steamy fumes of hydrogen chloride: that is also a test for an O H group. Thionyl chloride, S O C l two, gives gaseous by products, making separation easy. Hydrogen bromide, made in the flask from potassium bromide and concentrated sulfuric acid, gives bromoalkanes. Red phosphorus and iodine make phosphorus triiodide, which gives iodoalkanes.' },
        { k: 'q', q: 'What would you observe when PCl₅ is added to dry ethanol? Why must it be dry?', a: 'Steamy white fumes of HCl (which turn moist blue litmus red). Water would also react with PCl₅, giving HCl, so the test would be meaningless.' },
      ] },
      { t: 'Oxidation', sub: 'Primary, secondary, tertiary', s: [
        { k: 'pts', h: 'The oxidising agent', p: ['Acidified potassium dichromate(VI): K₂Cr₂O₇ / H₂SO₄', 'Colour change: ORANGE (Cr₂O₇²⁻) → GREEN (Cr³⁺)', 'Written as [O] in equations', 'Acidified KMnO₄ also works: purple → colourless'], n: 'The usual oxidising agent is acidified potassium dichromate six. As it oxidises the alcohol, it is itself reduced from orange dichromate to green chromium three ions. In organic equations, we write the oxygen it supplies as O in square brackets.' },
        { k: 'tbl', h: 'What forms', rows: [['Alcohol', 'Product', 'Colour', 'Example'], ['primary', 'aldehyde, then carboxylic acid', 'orange → green', 'ethanol → ethanal → ethanoic acid'], ['secondary', 'ketone (no further)', 'orange → green', 'propan-2-ol → propanone'], ['tertiary', 'no reaction', 'stays orange', '2-methylpropan-2-ol: no change']], c0: 0.14, n: 'Primary alcohols are oxidised first to aldehydes and then further to carboxylic acids. Secondary alcohols are oxidised to ketones, which go no further. Tertiary alcohols are not oxidised at all, because the carbon bearing the O H has no hydrogen to lose; the dichromate stays orange. That difference is a test to distinguish tertiary alcohols from the others.' },
        { k: 'fx', h: 'Distillation or reflux?', d2: (g, u, t, T, k, X) => apparatus(g, k, X, u), n: 'For primary alcohols, the apparatus decides the product. To get the aldehyde, use distillation: aldehydes have low boiling points because they cannot hydrogen bond to each other, so they distil off as soon as they form, before they are oxidised further. Use limited oxidising agent too. To get the carboxylic acid, heat under reflux with excess oxidising agent: the condenser sends any aldehyde vapour back into the flask, where it keeps being oxidised.' },
        { k: 'eq', h: 'Equations with [O]', lines: ['CH₃CH₂OH + [O] → CH₃CHO + H₂O   (distil)', 'CH₃CH₂OH + 2[O] → CH₃COOH + H₂O   (reflux)', 'CH₃CH(OH)CH₃ + [O] → CH₃COCH₃ + H₂O'], px: 30, n: 'The equations. Ethanol plus one O gives ethanal and water. Ethanol plus two O gives ethanoic acid and water. Propan two ol plus one O gives propanone and water. Balance them by counting: each oxidation step removes two hydrogens as water, and making the acid adds an oxygen.' },
        { k: 'q', q: 'Three unlabelled alcohols, C₄H₁₀O, are warmed with acidified K₂Cr₂O₇. Two turn green, one stays orange. Identify the one that stays orange.', a: '2-methylpropan-2-ol, (CH₃)₃COH: the tertiary alcohol, which has no H on the C–OH carbon.' },
        { k: 'q', q: 'Explain why distillation gives ethanal but reflux gives ethanoic acid from ethanol.', a: 'Ethanal (b.p. 21 °C) has no O–H so no H-bonding and a low b.p.; in distillation it boils off as soon as it forms, escaping further oxidation. Under reflux it is condensed back into the flask and oxidised further to ethanoic acid.' },
      ] },
      { t: 'Dehydration', sub: 'Making alkenes', s: [
        { k: 'eq', h: 'Elimination of water', lines: ['C₂H₅OH → CH₂=CH₂ + H₂O', 'conditions: heat with Al₂O₃ (vapour over hot catalyst)', 'or heat with excess concentrated H₂SO₄ / H₃PO₄ (≈ 170 °C)'], px: 30, n: 'Dehydration removes water from an alcohol, giving an alkene. Pass the alcohol vapour over hot aluminium oxide, or heat it with excess concentrated sulfuric or phosphoric acid. The O H and a hydrogen on the next carbon are lost. As with halogenoalkanes, unsymmetrical alcohols can give more than one alkene: butan two ol gives but one ene and both cis and trans but two ene.' },
        { k: 'q', q: 'Which alkenes form when pentan-3-ol is dehydrated?', a: 'Only pent-2-ene (H lost from C2 or C4 gives the same structure), as cis and trans isomers.' },
      ] },
      { t: 'Esterification', sub: 'Acid + alcohol', s: [
        { k: 'eq', h: 'Making an ester', lines: ['CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O', 'conditions: concentrated H₂SO₄ catalyst, heat (reflux)', 'product: ethyl ethanoate (fruity smell)', 'naming: alcohol part first (ethyl), acid part second (ethanoate)'], px: 28, n: 'A carboxylic acid and an alcohol heated with a few drops of concentrated sulfuric acid give an ester and water. The reaction is reversible, which is why the yield is limited. Esters smell fruity and are used in flavourings and perfumes. Name them with the alcohol part first, as an yl group, and the acid part second, as oate. Ethanol and ethanoic acid give ethyl ethanoate.' },
        { k: 'q', q: 'Name the ester formed from methanol and propanoic acid, and give its structural formula.', a: 'Methyl propanoate, CH₃CH₂COOCH₃.' },
      ] },
      { t: 'The tri-iodomethane test', sub: 'Spotting CH₃CH(OH)–', s: [
        { k: 'pts', h: 'The iodoform test', p: ['Reagent: alkaline aqueous iodine (I₂ + NaOH), warm', 'Positive: pale yellow precipitate of CHI₃ (antiseptic smell)', 'Given by alcohols with a CH₃CH(OH)– group', 'and by carbonyls with a CH₃C=O group (ethanal, methyl ketones)', 'Ethanol: positive (the only primary alcohol that is)'], n: 'This test identifies a particular structure. Warm the compound with iodine in sodium hydroxide. A pale yellow precipitate of tri iodomethane, C H I three, with an antiseptic smell, shows the compound contains a C H three C H O H group, or a C H three C O group. Ethanol is the only primary alcohol to give a positive result. Propan two ol and butan two ol do; propan one ol and pentan three ol do not.' },
        { k: 'q', q: 'Which give a positive iodoform test: (a) propan-1-ol (b) propan-2-ol (c) butan-2-ol (d) pentan-3-ol?', a: '(b) and (c) only: both contain CH₃CH(OH)–. (a) and (d) do not.' },
      ] },
      { t: 'Drill: alcohols quick-fire', sub: 'Lock it in', s: [
        { k: 'q', q: 'Reagent and conditions: ethanol → ethanoic acid.', a: 'Excess acidified K₂Cr₂O₇, heat under reflux.' },
        { k: 'q', q: 'Reagent and conditions: propan-2-ol → propene.', a: 'Heat with Al₂O₃ (or excess conc. H₂SO₄/H₃PO₄).' },
        { k: 'q', q: 'Reagent: butan-1-ol → 1-chlorobutane.', a: 'PCl₅ (or SOCl₂), room temperature.' },
        { k: 'q', q: 'Product of butan-2-ol with acidified dichromate?', a: 'Butanone, CH₃COCH₂CH₃.' },
        { k: 'q', q: 'Which C₄H₁₀O alcohol gives no colour change with dichromate and no iodoform precipitate?', a: '2-methylpropan-2-ol: tertiary (no oxidation) and no CH₃CH(OH)– group.' },
        { k: 'q', q: 'A C₃H₈O alcohol is oxidised to a compound that gives a positive iodoform test. Identify the alcohol.', a: 'Propan-2-ol (oxidised to propanone, which has CH₃CO–; propan-2-ol itself is also positive).' },
      ] },
      { t: 'Common mistakes', sub: 'Lose no marks here', s: [
        { k: 'pts', h: 'Check before you hand in', p: ['Dichromate: orange → GREEN (not "colourless")', 'Aldehyde: DISTIL; acid: REFLUX with excess', 'Tertiary: no oxidation (no H on the C–OH carbon)', 'Esterification is reversible: use ⇌ and conc. H₂SO₄', 'Name esters alcohol part first: ethyl ethanoate', 'Iodoform: CH₃CH(OH)– or CH₃CO–'], n: 'The checklist. Dichromate goes orange to green. Distil for aldehydes, reflux for acids. Tertiary alcohols are not oxidised. Esterification is reversible and acid catalysed. Name esters with the alcohol part first. And know which structures give the iodoform test.' },
      ] },
      { t: 'Exam practice and summary', sub: 'Pulling it together', s: [
        { k: 'q', q: 'Compound A, C₃H₈O, reacts with Na to give H₂. When distilled with acidified K₂Cr₂O₇ it gives B, which does not give the iodoform test. Identify A and B.', a: 'A: propan-1-ol (an alcohol, primary). B: propanal, CH₃CH₂CHO (an aldehyde without CH₃CO–). (Propan-2-ol would give propanone, which is iodoform positive.)' },
        { k: 'sum', h: 'Checklist', p: ['Hydrogen bonding → high b.p., water solubility (short chains)', 'Made by hydration, hydrolysis, reduction (NaBH₄), fermentation', 'Na → alkoxide + H₂; PCl₅/SOCl₂/HBr/PI₃ → halogenoalkanes', '1° → aldehyde (distil) → acid (reflux); 2° → ketone; 3° → none', 'Dehydration → alkene (Al₂O₃ or conc. acid)', 'Esterification with conc. H₂SO₄', 'Iodoform: CH₃CH(OH)–'], n: 'The checklist. Hydrogen bonding explains the physical properties. Know the four ways to make alcohols and the reactions with sodium and halogenating agents. Oxidation depends on primary, secondary or tertiary, and on reflux versus distillation. Dehydration gives alkenes, esterification gives esters, and the iodoform test spots C H three C H O H. Now try the AS practice sets for this topic.' },
      ] },
    ]
  });
})();
