/* Quilio dictionary: A Level Chemistry (9701, A2) terms. Same row format as dict-igcse.js. */
(function () {
  'use strict';
  const D = window.QDICT = window.QDICT || [];
  const add = (stage, rows) => rows.forEach(r => D.push({ s: stage, t: r[0], l: r[1], d: r[2], c: r[3] || [], e: r[4] || '', see: r[5] || [] }));
  add('a2', [
  /* 23 Energetics */
  ['Lattice energy', ['ca-23-1', 'ca-23-2'], 'The enthalpy change when one mole of an ionic compound is formed from its gaseous ions under standard conditions.', ['Always exothermic', 'More exothermic for smaller ions and higher charges'], 'Na⁺(g) + Cl⁻(g) → NaCl(s)', ['Born–Haber cycle']],
  ['Born–Haber cycle', ['ca-23-1'], 'An energy cycle linking the enthalpy of formation of an ionic compound to the steps that form it from its elements via gaseous ions; used to find lattice energy.', [], '', ['Lattice energy', 'Electron affinity']],
  ['Enthalpy change of atomisation', ['ca-23-1'], 'The enthalpy change when one mole of gaseous atoms is formed from the element in its standard state.', ['Always endothermic'], '½Cl₂(g) → Cl(g)', []],
  ['Electron affinity', ['ca-23-1'], 'The enthalpy change when one mole of electrons is added to one mole of gaseous atoms (first EA) or gaseous 1− ions (second EA).', ['First EA usually exothermic', 'Second EA endothermic: an electron is added to a negative ion'], 'O(g) + e⁻ → O⁻(g)', ['Born–Haber cycle']],
  ['Enthalpy change of hydration', ['ca-23-2'], 'The enthalpy change when one mole of gaseous ions dissolves in water to give an infinitely dilute solution.', ['Exothermic; more so for small, highly charged ions'], 'Na⁺(g) → Na⁺(aq)', ['Enthalpy change of solution']],
  ['Enthalpy change of solution', ['ca-23-2'], 'The enthalpy change when one mole of an ionic solid dissolves in water to give an infinitely dilute solution.', ['ΔHsol = −ΔHlatt + ΣΔHhyd'], '', ['Enthalpy change of hydration']],
  ['Entropy', ['ca-23-3'], 'A measure of the number of ways particles and their energy can be arranged (disorder), S.', ['Gases > liquids > solids', 'Increases with temperature, more particles, dissolving'], '', ['Gibbs free energy']],
  ['Gibbs free energy', ['ca-23-4'], 'ΔG = ΔH − TΔS; a reaction is feasible when ΔG ≤ 0.', ['T in kelvin; ΔS in kJ K⁻¹ mol⁻¹ when ΔH is in kJ', 'Feasible ≠ fast: kinetics may be slow'], '', ['Entropy']],
  /* 24 Electrochemistry */
  ['Faraday constant', ['ca-24-1'], 'The charge on one mole of electrons: F = 96 500 C mol⁻¹ = L × e.', ['Q = It; moles of electrons = Q ÷ F'], '', []],
  ['Standard electrode potential', ['ca-24-2'], 'The e.m.f. of a half-cell compared with a standard hydrogen electrode, at 298 K, 1 mol dm⁻³ and 100 kPa (E⦵).', ['More positive E⦵: the oxidised form is a stronger oxidising agent', 'More negative E⦵: the reduced form is a stronger reducing agent'], '', ['Standard hydrogen electrode', 'Standard cell potential']],
  ['Standard hydrogen electrode', ['ca-24-2'], 'H₂ gas at 100 kPa bubbling over platinum in 1 mol dm⁻³ H⁺ at 298 K; defined as 0.00 V.', [], '', ['Standard electrode potential']],
  ['Standard cell potential', ['ca-24-2'], 'E⦵cell = E⦵(positive) − E⦵(negative); a positive value means the reaction is feasible.', [], 'Zn/Cu: 0.34 − (−0.76) = +1.10 V', ['Nernst equation']],
  ['Salt bridge', ['ca-24-2'], 'Filter paper soaked in saturated KNO₃ that completes the circuit by letting ions move, without mixing the solutions.', [], '', []],
  ['Nernst equation', ['ca-24-2'], 'E = E⦵ + (0.059/z) log([oxidised]/[reduced]) at 298 K.', ['Lower [oxidised] → less positive E'], '', ['Standard electrode potential']],
  /* 25 Equilibria */
  ['Ka', ['ca-25-1'], 'The acid dissociation constant: Ka = [H⁺][A⁻]/[HA]; pKa = −log Ka.', ['Weak acid: [H⁺] = √(Ka × [HA])'], '', ['Buffer solution']],
  ['Kw', ['ca-25-1'], 'The ionic product of water: Kw = [H⁺][OH⁻] = 1.00 × 10⁻¹⁴ mol² dm⁻⁶ at 298 K.', [], '', ['pH']],
  ['Buffer solution', ['ca-25-1'], 'A solution that resists changes in pH when small amounts of acid or base are added.', ['Weak acid + its conjugate base (e.g. CH₃COOH / CH₃COO⁻)', 'pH = pKa + log([A⁻]/[HA])', 'Blood: H₂CO₃ / HCO₃⁻'], '', ['Ka']],
  ['Solubility product', ['ca-25-1'], 'For a sparingly soluble salt, Ksp = product of the ion concentrations in a saturated solution, each raised to its coefficient.', ['Common ion effect: adding a shared ion lowers solubility'], 'Ksp(AgCl) = [Ag⁺][Cl⁻]', []],
  ['Indicator range', ['ca-25-1'], 'An indicator changes colour over about 2 pH units around its pKa; choose one whose range lies on the vertical part of the titration curve.', ['Methyl orange 3.1–4.4 (strong acid)', 'Phenolphthalein 8.3–10 (weak acid–strong base)'], '', []],
  ['Partition coefficient', ['ca-25-2'], 'The ratio of the concentrations of a solute in two immiscible solvents at equilibrium, Kpc.', [], 'Kpc = [X]organic / [X]aqueous', []],
  /* 26 Kinetics */
  ['Rate equation', ['ca-26-1'], 'rate = k[A]ᵐ[B]ⁿ, where m and n are the orders, found only by experiment.', [], '', ['Order of reaction', 'Rate constant']],
  ['Order of reaction', ['ca-26-1'], 'The power to which a concentration is raised in the rate equation.', ['Zero order: rate does not depend on that concentration', 'First order: constant half-life', 'Second order: doubling concentration quadruples rate'], '', ['Rate equation']],
  ['Rate constant', ['ca-26-1'], 'The proportionality constant k in the rate equation; it increases with temperature.', [], '', []],
  ['Half-life', ['ca-26-1'], 'The time taken for the concentration of a reactant to halve.', ['Constant for a first-order reaction: t½ = 0.693/k'], '', []],
  ['Rate-determining step', ['ca-26-1'], 'The slowest step in a mechanism; species in the rate equation take part in or before it.', [], '', []],
  /* 27 Group 2 */
  ['Charge density', ['ca-27-1'], 'The charge of an ion divided by its size; small, highly charged ions have high charge density and are strongly polarising.', [], '', []],
  /* 28 Transition elements */
  ['Transition element', ['ca-28-1'], 'A d-block element that forms one or more stable ions with an incomplete d subshell.', ['Sc and Zn are not transition elements', 'Variable oxidation states, coloured compounds, complexes, catalytic activity'], '', ['Complex ion']],
  ['Ligand', ['ca-28-2'], 'A molecule or ion with a lone pair that forms a dative bond to a central metal ion.', ['Monodentate (H₂O, NH₃, Cl⁻, CN⁻), bidentate (en, C₂O₄²⁻), polydentate (EDTA⁴⁻)'], '', ['Complex ion']],
  ['Complex ion', ['ca-28-2'], 'A central metal ion surrounded by ligands joined by dative bonds.', [], '[Cu(H₂O)₆]²⁺', ['Coordination number']],
  ['Coordination number', ['ca-28-2'], 'The number of dative bonds from ligands to the central metal ion.', ['6 → octahedral; 4 → tetrahedral or square planar; 2 → linear'], '', []],
  ['Ligand exchange', ['ca-28-2', 'ca-28-5'], 'The replacement of one ligand in a complex by another.', [], '[Cu(H₂O)₆]²⁺ + 4Cl⁻ ⇌ [CuCl₄]²⁻ + 6H₂O', ['Stability constant']],
  ['d-orbital splitting', ['ca-28-3'], 'Ligands split the five d orbitals into two energy levels (ΔE); electrons absorb visible light to jump across, and the complementary colour is seen.', ['Octahedral: 2 higher, 3 lower', 'ΔE depends on metal, oxidation state and ligand'], '', []],
  ['Stability constant', ['ca-28-5'], 'The equilibrium constant for the formation of a complex from the aqua ion, Kstab.', ['A larger Kstab means a more stable complex'], '', ['Ligand exchange']],
  ['Chelate effect', ['ca-28-5'], 'Polydentate ligands form more stable complexes than monodentate ones because more particles are released, so ΔS is positive.', [], 'EDTA⁴⁻', []],
  /* 29–35 Organic */
  ['Arene', ['ca-29-1', 'ca-30-1'], 'A hydrocarbon containing a benzene ring.', [], 'benzene, methylbenzene', ['Delocalisation']],
  ['Delocalisation', ['ca-29-3'], 'Electrons spread over more than two atoms, as in the π system of benzene.', ['Makes benzene more stable (152 kJ mol⁻¹)'], '', ['Arene']],
  ['Electrophilic substitution', ['ca-29-2', 'ca-30-1'], 'An electrophile replaces an H atom on an aromatic ring, keeping the delocalised system.', ['Nitration: conc. HNO₃/H₂SO₄', 'Halogenation: X₂ + AlX₃', 'Friedel–Crafts alkylation and acylation'], '', []],
  ['Addition–elimination', ['ca-29-2', 'ca-33-3'], 'A nucleophile adds to the C=O of an acyl chloride, then HCl is eliminated.', [], 'CH₃COCl + H₂O → CH₃COOH + HCl', []],
  ['Optical activity', ['ca-29-4'], 'The rotation of the plane of plane-polarised light by a chiral substance.', ['Enantiomers rotate it equally in opposite directions', 'Drugs: often only one enantiomer is active; the other may be harmful'], '', []],
  ['Halogenoarene', ['ca-31-1'], 'A halogen atom bonded directly to a benzene ring.', ['Very unreactive to nucleophiles: the C–X bond is strengthened by overlap with the ring'], 'chlorobenzene', []],
  ['Phenol', ['ca-32-2'], 'A compound with –OH bonded directly to a benzene ring.', ['Weak acid: reacts with NaOH, not Na₂CO₃', 'Ring activated: bromine water gives white 2,4,6-tribromophenol', 'Violet colour with neutral FeCl₃'], 'C₆H₅OH', []],
  ['Acyl chloride', ['ca-33-3'], 'A compound containing –COCl.', ['Made from carboxylic acid + SOCl₂/PCl₅', 'Reacts vigorously with water, alcohols, phenols, ammonia and amines'], 'CH₃COCl', ['Addition–elimination']],
  ['Phenylamine', ['ca-34-2'], 'C₆H₅NH₂, made by reducing nitrobenzene with Sn and conc. HCl.', ['Weaker base than ammonia', 'With bromine water: white 2,4,6-tribromophenylamine'], '', ['Diazonium salt']],
  ['Diazonium salt', ['ca-34-2'], 'C₆H₅N₂⁺Cl⁻, made from phenylamine and HNO₂ (NaNO₂ + HCl) below 10 °C.', ['Decomposes above 10 °C to phenol and N₂'], '', ['Azo dye']],
  ['Azo dye', ['ca-34-2'], 'A compound with –N=N– linking two aromatic rings, made by coupling a diazonium salt with phenol in alkali.', ['Extended delocalisation absorbs visible light: coloured'], '', ['Diazonium salt']],
  ['Amide', ['ca-34-3'], 'A compound containing –CONH₂ (or –CONHR).', ['Neutral (lone pair delocalised onto C=O)', 'Hydrolysed by acid or alkali; reduced by LiAlH₄ to an amine'], 'ethanamide', []],
  ['Zwitterion', ['ca-34-4'], 'An ion with both a positive and a negative charge but no overall charge.', [], '⁺H₃N–CH₂–COO⁻', ['Isoelectric point']],
  ['Isoelectric point', ['ca-34-4'], 'The pH at which an amino acid has no overall charge, so it does not move in electrophoresis.', [], '', ['Electrophoresis']],
  ['Electrophoresis', ['ca-34-4'], 'Separating charged molecules (amino acids, peptides) in an electric field on a gel or paper in a buffer.', ['Movement depends on charge and size'], '', ['Isoelectric point']],
  ['Peptide bond', ['ca-34-4'], 'The amide link –CONH– formed between amino acids with loss of water.', [], '', []],
  ['Condensation polymerisation', ['ca-35-1', 'ca-35-2'], 'Monomers with two functional groups join, losing a small molecule (H₂O or HCl) each time.', ['Polyesters (–COO–) and polyamides (–CONH–)'], 'nylon 6,6, PET', []],
  ['Biodegradable polymer', ['ca-35-3'], 'A polymer broken down by microorganisms or hydrolysis.', ['Polyesters/polyamides can be hydrolysed', 'Polyalkenes are inert (non-polar C–C, C–H)'], 'poly(lactic acid)', []],
  /* 37 Analysis */
  ['Thin-layer chromatography', ['ca-37-1'], 'Separation on a thin layer of silica or alumina (stationary phase) with a solvent (mobile phase); Rf = distance of spot ÷ distance of solvent front.', [], '', []],
  ['Retention time', ['ca-37-2'], 'In gas–liquid chromatography, the time between injection and a substance leaving the column.', ['Peak area ∝ amount'], '', []],
  ['Chemical shift', ['ca-37-3', 'ca-37-4'], 'The position of an NMR peak, δ in ppm, relative to TMS (0 ppm); it shows the chemical environment.', [], '', []],
  ['TMS', ['ca-37-4'], 'Tetramethylsilane, Si(CH₃)₄: the NMR reference at δ = 0; inert, volatile, one sharp peak.', [], '', []],
  ['n + 1 rule', ['ca-37-4'], 'A proton peak is split into n + 1 lines by n protons on adjacent carbon atoms.', ['Singlet, doublet, triplet, quartet'], '', []],
  ['D₂O shake', ['ca-37-4'], 'Adding D₂O exchanges O–H and N–H protons for D, so their peaks disappear from the ¹H NMR spectrum.', [], '', []]
  ]);
})();
