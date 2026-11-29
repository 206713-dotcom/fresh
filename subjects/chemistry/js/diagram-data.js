/* Quilio diagram questions for Cambridge IGCSE Chemistry 0620, in the style of the diagram questions on the papers.
   Original questions. Format: see js/diagrams.js. Sort items: [text, group, picture]. Dot-and-cross atoms: [symbol, x%, y%]. */
window.QDiagrams = {
  'ci-1-1': [
    { t: 'sort', q: 'The boxes show the particles in three states of matter. Put each box in the right group.', k: 2, bins: ['Solid', 'Liquid', 'Gas'], items: [['Box A', 0, 'solid'], ['Box B', 2, 'gas'], ['Box C', 1, 'liquid']], y: 'Solid: regular, touching, fixed. Liquid: touching but irregular. Gas: far apart and random.' },
    { t: 'label', q: 'The graph shows a substance being heated from solid to gas. Label the parts of the heating curve.', k: 3, pic: 'heatcurve', spots: [[20, 73, 'solid heating up'], [37, 54, 'melting'], [54, 46, 'liquid heating up'], [70, 30, 'boiling'], [85, 22, 'gas heating up']], extra: ['freezing'], y: 'The flat parts are changes of state: energy breaks the forces between particles, so the temperature stays the same.' }
  ],
  'ci-1-2': [
    { t: 'order', q: 'Put these gases in order of their rate of diffusion at the same temperature, fastest first. ($M_r$: He 4, CH₄ 16, N₂ 28, Cl₂ 71)', k: 2, items: ['helium', 'methane', 'nitrogen', 'chlorine'], ends: ['fastest', 'slowest'], y: 'The lower the relative molecular mass, the faster the gas diffuses.' }
  ],
  'ci-2-1': [
    { t: 'sort', q: 'Each box shows particles of a substance. Sort the boxes into elements, compounds and mixtures.', k: 3, bins: ['Element', 'Compound', 'Mixture'], items: [['Box A', 0, 'el1'], ['Box B', 0, 'el2'], ['Box C', 1, 'cmp'], ['Box D', 2, 'mix'], ['Box E', 2, 'mixc']], y: 'An element has one kind of atom. A compound has two or more kinds of atom chemically joined. A mixture has more than one kind of particle not joined together.' }
  ],
  'ci-2-2': [
    { t: 'shells', q: 'Complete the diagram to show the electronic configuration of a carbon atom (proton number 6).', k: 1, sym: 'C', a: [2, 4], y: 'Carbon is 2,4.' },
    { t: 'shells', q: 'Complete the diagram to show the electronic configuration of a magnesium atom (proton number 12).', k: 2, sym: 'Mg', a: [2, 8, 2], y: 'Magnesium is 2,8,2.' },
    { t: 'shells', q: 'Complete the diagram to show the electronic configuration of a chlorine atom (proton number 17).', k: 2, sym: 'Cl', a: [2, 8, 7], y: 'Chlorine is 2,8,7.' },
    { t: 'shells', q: 'Complete the diagram to show the electronic configuration of a potassium atom (proton number 19).', k: 2, sym: 'K', a: [2, 8, 8, 1], y: 'Potassium is 2,8,8,1: the third shell holds 8 at IGCSE before the fourth shell starts.' },
    { t: 'label', q: 'The diagram shows an atom. Label the parts.', k: 3, pic: 'atom', spots: [[8, 44, 'electron'], [41, 41, 'proton'], [61, 59, 'neutron'], [50, 89, 'electron shell']], extra: ['ion', 'molecule'], y: 'Protons and neutrons are in the nucleus; electrons are in shells around it.' }
  ],
  'ci-2-4': [
    { t: 'shells', q: 'Complete the diagram to show the electrons in a sodium ion, Na⁺.', k: 1, sym: 'Na', ion: '+', a: [2, 8], y: 'Sodium (2,8,1) loses its outer electron: Na⁺ is 2,8.' },
    { t: 'shells', q: 'Complete the diagram to show the electrons in a chloride ion, Cl⁻.', k: 2, sym: 'Cl', ion: '−', a: [2, 8, 8], y: 'Chlorine (2,8,7) gains one electron: Cl⁻ is 2,8,8.' },
    { t: 'shells', q: 'Complete the diagram to show the electrons in an oxide ion, O²⁻.', k: 1, sym: 'O', ion: '2−', a: [2, 8], y: 'Oxygen (2,6) gains two electrons: O²⁻ is 2,8.' },
    { t: 'shells', q: 'Complete the diagram to show the electrons in a magnesium ion, Mg²⁺.', k: 1, sym: 'Mg', ion: '2+', a: [2, 8], y: 'Magnesium (2,8,2) loses two electrons: Mg²⁺ is 2,8.' },
    { t: 'sort', q: 'Sort these compounds by the type of bonding.', k: 2, bins: ['Ionic', 'Covalent'], items: [['sodium chloride', 0], ['magnesium oxide', 0], ['potassium bromide', 0], ['carbon dioxide', 1], ['water', 1], ['methane', 1]], y: 'A metal with a non-metal is ionic; non-metals together are covalent.' }
  ],
  'ci-2-5': [
    { t: 'dotcross', q: 'Complete the dot-and-cross diagram of a hydrogen molecule, H₂. Show the outer electrons only.', k: 1, h: 40, atoms: [['H', 32, 50], ['H', 68, 50]], bonds: [[0, 1, 1]], lone: [0, 0], y: 'One shared pair; no lone pairs.' },
    { t: 'dotcross', q: 'Complete the dot-and-cross diagram of a hydrogen chloride molecule, HCl. Show the outer electrons only.', k: 2, h: 40, atoms: [['H', 32, 50], ['Cl', 68, 50]], bonds: [[0, 1, 1]], lone: [0, 3], y: 'One shared pair. Chlorine has three lone pairs, giving it 8 outer electrons.' },
    { t: 'dotcross', q: 'Complete the dot-and-cross diagram of a chlorine molecule, Cl₂. Show the outer electrons only.', k: 2, h: 40, atoms: [['Cl', 32, 50], ['Cl', 68, 50]], bonds: [[0, 1, 1]], lone: [3, 3], y: 'One shared pair; each chlorine keeps three lone pairs.' },
    { t: 'dotcross', q: 'Complete the dot-and-cross diagram of a water molecule, H₂O. Show the outer electrons only.', k: 2, h: 60, atoms: [['O', 50, 32], ['H', 22, 74], ['H', 78, 74]], bonds: [[0, 1, 1], [0, 2, 1]], lone: [2, 0, 0], y: 'Two O–H shared pairs; oxygen keeps two lone pairs.' },
    { t: 'dotcross', q: 'Complete the dot-and-cross diagram of an ammonia molecule, NH₃. Show the outer electrons only.', k: 2, h: 66, atoms: [['N', 50, 34], ['H', 16, 66], ['H', 50, 86], ['H', 84, 66]], bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1]], lone: [1, 0, 0, 0], y: 'Three N–H shared pairs; nitrogen keeps one lone pair.' },
    { t: 'dotcross', q: 'Complete the dot-and-cross diagram of a methane molecule, CH₄. Show the outer electrons only.', k: 2, h: 70, atoms: [['C', 50, 50], ['H', 50, 12], ['H', 14, 50], ['H', 86, 50], ['H', 50, 88]], bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]], lone: [0, 0, 0, 0, 0], y: 'Four C–H shared pairs; no lone pairs.' },
    { t: 'dotcross', q: 'Complete the dot-and-cross diagram of an oxygen molecule, O₂. Show the outer electrons only.', k: 2, h: 40, atoms: [['O', 32, 50], ['O', 68, 50]], bonds: [[0, 1, 2]], lone: [2, 2], y: 'A double bond (two shared pairs); each oxygen keeps two lone pairs.' },
    { t: 'dotcross', q: 'Complete the dot-and-cross diagram of a nitrogen molecule, N₂. Show the outer electrons only.', k: 2, h: 40, atoms: [['N', 32, 50], ['N', 68, 50]], bonds: [[0, 1, 3]], lone: [1, 1], y: 'A triple bond (three shared pairs); each nitrogen keeps one lone pair.' },
    { t: 'dotcross', q: 'Complete the dot-and-cross diagram of a carbon dioxide molecule, CO₂. Show the outer electrons only.', k: 2, h: 40, atoms: [['O', 14, 50], ['C', 50, 50], ['O', 86, 50]], bonds: [[0, 1, 2], [1, 2, 2]], lone: [2, 0, 2], y: 'Two C=O double bonds; each oxygen keeps two lone pairs and carbon has none.' },
    { t: 'dotcross', q: 'Complete the dot-and-cross diagram of a methanol molecule, CH₃OH. Show the outer electrons only.', k: 2, h: 70, atoms: [['C', 36, 50], ['O', 66, 50], ['H', 36, 14], ['H', 8, 50], ['H', 36, 86], ['H', 92, 50]], bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1], [1, 5, 1]], lone: [0, 2, 0, 0, 0, 0], y: 'All single bonds; the oxygen keeps two lone pairs.' }
  ],
  'ci-2-6': [
    { t: 'sort', q: 'Sort these statements: do they describe diamond or graphite?', k: 3, bins: ['Diamond', 'Graphite'], items: [['each carbon is bonded to four others', 0], ['each carbon is bonded to three others', 1], ['layers that can slide', 1], ['conducts electricity', 1], ['used in drill tips', 0], ['used as a lubricant', 1], ['very hard', 0]], y: 'Graphite has layers with delocalised electrons; diamond has a rigid 3D lattice.' }
  ],
  'ci-2-7': [
    { t: 'label', q: 'The diagram shows the structure of a metal. Label it.', k: 2, pic: 'metal', spots: [[15, 27, 'positive ion'], [22, 38, 'delocalised electron']], extra: ['negative ion', 'molecule', 'proton'], y: 'A metal is a lattice of positive ions in a sea of delocalised electrons.' }
  ],
  'ci-4-1': [
    { t: 'label', q: 'The diagram shows apparatus for electrolysis. Label it.', k: 3, pic: 'elec', spots: [[50, 6, 'power supply'], [35, 52, 'anode'], [66, 52, 'cathode'], [50, 82, 'electrolyte']], extra: ['salt bridge', 'condenser'], y: 'The anode is joined to the positive terminal and the cathode to the negative terminal.' },
    { t: 'sort', q: 'Where is each product formed during electrolysis with inert electrodes?', k: 3, bins: ['At the cathode (−)', 'At the anode (+)'], items: [['lead, from molten lead(II) bromide', 0], ['bromine, from molten lead(II) bromide', 1], ['copper, from aqueous copper(II) chloride', 0], ['chlorine, from aqueous copper(II) chloride', 1], ['hydrogen, from dilute sulfuric acid', 0], ['oxygen, from dilute sulfuric acid', 1]], y: 'Metals and hydrogen form at the cathode; non-metals (except hydrogen) form at the anode.' }
  ],
  'ci-4-2': [
    { t: 'label', q: 'The diagram shows a hydrogen–oxygen fuel cell. Label what goes in and comes out.', k: 3, pic: 'fuelcell', spots: [[14, 30, 'hydrogen in'], [86, 30, 'oxygen in'], [86, 64, 'water out'], [50, 60, 'electrolyte']], extra: ['carbon dioxide out', 'chlorine in'], y: 'Hydrogen and oxygen react to make water; the only product is water.' }
  ],
  'ci-5-1': [
    { t: 'label', q: 'Label the reaction pathway diagram for an exothermic reaction.', k: 3, pic: 'profileExo', spots: [[22, 40, 'reactants'], [86, 62, 'products'], [37, 30, 'activation energy'], [82, 54, 'enthalpy change, ΔH']], extra: ['catalyst'], y: 'In an exothermic reaction the products are lower in energy than the reactants.' },
    { t: 'label', q: 'Label the reaction pathway diagram for an endothermic reaction.', k: 3, pic: 'profileEndo', spots: [[22, 66, 'reactants'], [86, 38, 'products'], [37, 44, 'activation energy'], [85, 56, 'enthalpy change, ΔH']], extra: ['catalyst'], y: 'In an endothermic reaction the products are higher in energy than the reactants.' },
    { t: 'sort', q: 'Is each change exothermic or endothermic?', k: 3, bins: ['Exothermic', 'Endothermic'], items: [['burning methane', 0], ['neutralising an acid with an alkali', 0], ['respiration', 0], ['photosynthesis', 1], ['thermal decomposition of calcium carbonate', 1], ['dissolving ammonium nitrate in water', 1]], y: 'Exothermic changes give out heat; endothermic changes take heat in.' }
  ],
  'ci-6-1': [
    { t: 'sort', q: 'Is each change physical or chemical?', k: 3, bins: ['Physical change', 'Chemical change'], items: [['ice melting', 0], ['salt dissolving in water', 0], ['iodine subliming', 0], ['iron rusting', 1], ['magnesium burning', 1], ['baking a cake', 1]], y: 'A chemical change makes a new substance; a physical change does not.' }
  ],
  'ci-6-2': [
    { t: 'label', q: 'The diagram shows apparatus to measure the rate of a reaction that gives off a gas. Label it.', k: 3, pic: 'syringe', spots: [[67, 20, 'gas syringe'], [36, 22, 'delivery tube'], [22, 58, 'conical flask'], [22, 80, 'reaction mixture']], extra: ['burette', 'condenser'], y: 'The gas syringe measures the volume of gas made over time.' },
    { t: 'sort', q: 'Does each change make the reaction of marble chips with hydrochloric acid faster or slower?', k: 3, bins: ['Faster', 'Slower'], items: [['using powdered marble', 0], ['heating the acid', 0], ['using more concentrated acid', 0], ['using larger chips', 1], ['cooling the acid', 1], ['diluting the acid with water', 1]], y: 'Higher temperature, concentration and surface area all make collisions more frequent.' }
  ],
  'ci-6-4': [
    { t: 'sort', q: 'Is each a description of oxidation or of reduction?', k: 3, bins: ['Oxidation', 'Reduction'], items: [['gain of oxygen', 0], ['loss of electrons', 0], ['increase in oxidation number', 0], ['loss of oxygen', 1], ['gain of electrons', 1], ['Cu²⁺ + 2e⁻ → Cu', 1]], y: 'OIL RIG: oxidation is loss of electrons, reduction is gain.' }
  ],
  'ci-7-1': [
    { t: 'sort', q: 'Put each solution in the right pH range.', k: 3, bins: ['pH below 7', 'pH 7', 'pH above 7'], items: [['dilute hydrochloric acid', 0], ['vinegar', 0], ['pure water', 1], ['sodium chloride solution', 1], ['sodium hydroxide solution', 2], ['ammonia solution', 2]], y: 'Acids are below 7, neutral is 7, alkalis are above 7.' }
  ],
  'ci-7-2': [
    { t: 'sort', q: 'Sort these oxides.', k: 3, bins: ['Acidic', 'Basic', 'Amphoteric'], items: [['sulfur dioxide', 0], ['carbon dioxide', 0], ['sodium oxide', 1], ['copper(II) oxide', 1], ['aluminium oxide', 2], ['zinc oxide', 2]], y: 'Non-metal oxides are acidic, metal oxides are basic, and Al₂O₃ and ZnO are amphoteric.' }
  ],
  'ci-7-3': [
    { t: 'order', q: 'Put the steps for making pure, dry crystals of copper(II) sulfate from copper(II) oxide in the right order.', k: 3, items: ['warm dilute sulfuric acid in a beaker', 'add copper(II) oxide until no more dissolves (excess)', 'filter to remove the excess copper(II) oxide', 'heat the filtrate to the crystallisation point', 'leave it to cool so crystals form', 'filter off the crystals and dry them'], y: 'Excess base makes sure all the acid reacts; filtering removes the leftover solid.' },
    { t: 'sort', q: 'Is each salt soluble or insoluble in water?', k: 3, bins: ['Soluble', 'Insoluble'], items: [['sodium carbonate', 0], ['copper(II) sulfate', 0], ['silver nitrate', 0], ['calcium carbonate', 1], ['silver chloride', 1], ['barium sulfate', 1]], y: 'All sodium, potassium, ammonium salts and nitrates are soluble; most carbonates are not.' }
  ],
  'ci-8-1': [
    { t: 'shells', q: 'Element X is in Group VII and Period 2. Complete the diagram of its electronic configuration.', k: 1, sym: 'X', a: [2, 7], y: 'Period 2 means two shells; Group VII means 7 outer electrons: 2,7 (fluorine).' },
    { t: 'shells', q: 'Element Y is in Group IV and Period 3. Complete the diagram of its electronic configuration.', k: 2, sym: 'Y', a: [2, 8, 4], y: 'Period 3 means three shells; Group IV means 4 outer electrons: 2,8,4 (silicon).' }
  ],
  'ci-8-2': [
    { t: 'order', q: 'Put these Group I metals in order of reactivity with water, most reactive first.', k: 1, items: ['potassium', 'sodium', 'lithium'], ends: ['most reactive', 'least reactive'], y: 'Reactivity increases down Group I.' }
  ],
  'ci-8-3': [
    { t: 'order', q: 'Put these halogens in order of reactivity, most reactive first.', k: 2, items: ['fluorine', 'chlorine', 'bromine', 'iodine'], ends: ['most reactive', 'least reactive'], y: 'Reactivity decreases down Group VII.' }
  ],
  'ci-9-4': [
    { t: 'order', q: 'Put these metals in order of reactivity, most reactive first.', k: 3, items: ['potassium', 'sodium', 'calcium', 'magnesium', 'zinc', 'iron', 'copper'], ends: ['most reactive', 'least reactive'], y: 'K, Na, Ca, Mg, (Al, C), Zn, Fe, (H), Cu.' }
  ],
  'ci-9-5': [
    { t: 'label', q: 'Three iron nails were set up as shown: in water open to the air, in boiled water under a layer of oil, and in dry air with a drying agent. The third tube is stoppered. Label what happens in each tube.', k: 3, pic: 'rust', spots: [[19, 12, 'iron rusts'], [50, 12, 'no rust: no oxygen'], [81, 12, 'no rust: no water']], extra: ['no rust: no iron'], y: 'Rusting needs both oxygen and water.' }
  ],
  'ci-9-6': [
    { t: 'label', q: 'The diagram shows a blast furnace. Label it.', k: 3, pic: 'furnace', spots: [[56, 4, 'iron ore, coke and limestone in'], [20, 70, 'hot air in'], [78, 75, 'slag out'], [24, 89, 'molten iron out']], extra: ['aluminium out', 'carbon dioxide in'], y: 'The raw materials go in at the top; hot air is blown in near the bottom; molten iron and slag are tapped off.' },
    { t: 'label', q: 'The diagram shows the extraction of aluminium by electrolysis. Label it.', k: 3, pic: 'alu', spots: [[35, 30, 'carbon anode'], [50, 54, 'aluminium oxide dissolved in molten cryolite'], [50, 80, 'molten aluminium'], [50, 92, 'carbon lining (cathode)']], extra: ['iron ore'], y: 'Aluminium collects at the cathode lining; oxygen forms at the carbon anodes, which burn away.' }
  ],
  'ci-10-1': [
    { t: 'order', q: 'Put the stages of treating river water for drinking in order.', k: 2, items: ['sedimentation: solids settle out', 'filtration through sand and gravel', 'carbon: removes tastes and odours', 'chlorination: kills microorganisms'], y: 'Remove solids first, then tastes and odours, then kill microbes before the water is piped out.' }
  ],
  'ci-10-3': [
    { t: 'sort', q: 'Match each air pollutant to its main source.', k: 3, bins: ['Burning fossil fuels containing sulfur', 'Car engines (high temperature)', 'Incomplete combustion', 'Decomposing vegetation and digestion in animals'], items: [['sulfur dioxide', 0], ['oxides of nitrogen', 1], ['carbon monoxide', 2], ['methane', 3]], y: 'Each pollutant comes from a different process.' }
  ],
  'ci-11-1': [
    { t: 'sort', q: 'Sort these compounds by homologous series.', k: 3, bins: ['Alkane', 'Alkene', 'Alcohol', 'Carboxylic acid'], items: [['C₃H₈', 0], ['C₂H₆', 0], ['C₂H₄', 1], ['C₄H₈', 1], ['CH₃OH', 2], ['C₂H₅OH', 2], ['CH₃COOH', 3], ['HCOOH', 3]], y: 'Alkanes CₙH₂ₙ₊₂, alkenes CₙH₂ₙ, alcohols –OH, carboxylic acids –COOH.' }
  ],
  'ci-11-3': [
    { t: 'order', q: 'Put the petroleum fractions in order, from the top of the fractionating column to the bottom.', k: 3, items: ['refinery gas', 'gasoline (petrol)', 'naphtha', 'kerosene (paraffin)', 'diesel oil (gas oil)', 'fuel oil', 'lubricating oil', 'bitumen'], ends: ['top: coolest, lowest boiling point', 'bottom: hottest, highest boiling point'], y: 'Small molecules with low boiling points rise to the top.' }
  ],
  'ci-11-5': [
    { t: 'dotcross', q: 'Complete the dot-and-cross diagram of an ethene molecule, C₂H₄. Show the outer electrons only.', k: 2, h: 66, atoms: [['C', 36, 50], ['C', 64, 50], ['H', 12, 18], ['H', 12, 82], ['H', 88, 18], ['H', 88, 82]], bonds: [[0, 1, 2], [0, 2, 1], [0, 3, 1], [1, 4, 1], [1, 5, 1]], lone: [0, 0, 0, 0, 0, 0], y: 'A C=C double bond (two shared pairs) and four C–H single bonds.' },
    { t: 'sort', q: 'Are these hydrocarbons saturated or unsaturated?', k: 2, bins: ['Saturated', 'Unsaturated'], items: [['ethane', 0], ['propane', 0], ['ethene', 1], ['but-1-ene', 1]], y: 'Unsaturated compounds contain a C=C double bond.' }
  ],
  'ci-12-1': [
    { t: 'sort', q: 'Which piece of apparatus would you use for each measurement?', k: 3, bins: ['Exactly 25.0 cm³ of a solution', 'The volume of gas made', 'Small volumes added drop by drop', 'Mass of a solid'], items: [['volumetric pipette', 0], ['gas syringe', 1], ['burette', 2], ['balance', 3]], y: 'Choose the apparatus that is accurate for that job.' }
  ],
  'ci-12-2': [
    { t: 'label', q: 'The diagram shows a titration. Label it.', k: 3, pic: 'titration', spots: [[50, 30, 'burette'], [50, 86, 'conical flask'], [15, 55, 'clamp stand'], [50, 75, 'tap']], extra: ['pipette', 'measuring cylinder'], y: 'The acid (or alkali) is added from the burette into the flask.' }
  ],
  'ci-12-3': [
    { t: 'label', q: 'The diagram shows paper chromatography of two dyes. Label it.', k: 3, pic: 'chrom', spots: [[67, 25, 'solvent front'], [67, 77, 'baseline (pencil)'], [50, 89, 'solvent'], [43, 54, 'separated spot']], extra: ['filter paper funnel'], y: 'The baseline is drawn in pencil above the solvent; the solvent front is where the solvent reached.' }
  ],
  'ci-12-4': [
    { t: 'label', q: 'The diagram shows simple distillation of salt water. Label it.', k: 3, pic: 'distil', spots: [[17, 26, 'thermometer'], [50, 38, 'condenser'], [17, 78, 'salt water'], [80, 85, 'pure water (distillate)']], extra: ['burette', 'filter paper'], y: 'Water evaporates, is cooled in the condenser and collects as pure water.' },
    { t: 'label', q: 'The diagram shows filtration. Label it.', k: 2, pic: 'filter', spots: [[50, 25, 'filter paper'], [50, 43, 'residue'], [50, 88, 'filtrate']], extra: ['solvent front'], y: 'The insoluble solid (residue) stays in the paper; the liquid that passes through is the filtrate.' },
    { t: 'label', q: 'The diagram shows fractional distillation of a mixture of ethanol and water. Label it.', k: 3, pic: 'fracdist', spots: [[20, 14, 'thermometer'], [20, 42, 'fractionating column'], [52, 39, 'condenser'], [80, 80, 'distillate']], extra: ['burette'], y: 'The liquid with the lower boiling point (ethanol) distils first.' }
  ],
  'ci-12-5': [
    { t: 'sort', q: 'Aqueous sodium hydroxide is added to solutions of these ions. Sort them by the precipitate formed.', k: 3, bins: ['Light blue', 'Green', 'Red-brown', 'White'], items: [['Cu²⁺', 0], ['Fe²⁺', 1], ['Fe³⁺', 2], ['Ca²⁺', 3], ['Zn²⁺', 3]], y: 'Cu(OH)₂ light blue, Fe(OH)₂ green, Fe(OH)₃ red-brown; Ca²⁺, Zn²⁺ and Al³⁺ give white precipitates.' },
    { t: 'sort', q: 'Match each gas to its test result.', k: 3, bins: ['Squeaky pop with a lighted splint', 'Relights a glowing splint', 'Turns limewater milky', 'Bleaches damp litmus paper', 'Turns damp red litmus blue'], items: [['hydrogen', 0], ['oxygen', 1], ['carbon dioxide', 2], ['chlorine', 3], ['ammonia', 4]], y: 'These are the standard gas tests.' }
  ]
};
