/* =====================================================================
   STEP DETAILS for every experiment: exactly how to do the step, what you
   should see, why it happens, and the safety point that goes with it.
   Merged into LabExp.EXP as step.d and shown under each step.
   ===================================================================== */
(function(){
const D={
crystal:[
 'Stand the evaporating basin on a gauze on a tripod and use a blue (air hole open) flame. Heat gently so the solution simmers rather than spits; wear eye protection because hot copper(II) sulfate can spatter.',
 'Test for saturation by dipping in a cold glass rod: if small crystals form on it as it cools, stop heating. Leave the basin somewhere warm to cool slowly; slow cooling gives larger crystals. Filter, wash with a little cold water and dry between filter papers. Never heat to dryness: you would lose the water of crystallisation (blue → white).'],
titr:[
 'Use a dropping pipette and add exactly 3 drops: too much indicator is itself a weak acid and shifts the end point. The 25.0 cm³ of acid was measured with a volumetric pipette; stand the flask on a white tile so the colour change is easy to see.',
 'This is the rough (trial) titration: it tells you roughly where the end point is. Open the tap fully, swirl the flask continuously, and read the burette from the bottom of the meniscus at eye level.',
 'Now slow down: add the alkali in 0.5 cm³ portions, swirling after each. The pink colour starts to linger longer where the drops land because you are close to neutral.',
 'Add one drop at a time, swirl, wait a moment. Rinse the inside of the flask with a little distilled water from a wash bottle so no drops are stuck on the walls (this does not change the moles).',
 'Record the reading to 2 decimal places (ending in 0 or 5). Titre = final − initial. Repeat until two titres agree within 0.10 cm³ (concordant) and take their mean; never include the rough titre.'],
salt:[
 'Use a water bath or a low Bunsen flame; do not boil. Warming increases the rate so the base reacts faster. Eye protection: hot acid.',
 'Add with a spatula and stir with a glass rod. Excess base guarantees that all the acid is used up, so the final salt is not contaminated with acid. You know it is in excess when black solid stays undissolved.',
 'CuO + H₂SO₄ → CuSO₄ + H₂O. The blue colour is the hydrated copper(II) ion. Keep adding until no more dissolves.',
 'Filter through a funnel with fluted filter paper: the residue is the unreacted black CuO, the filtrate is blue CuSO₄(aq). Then heat the filtrate to saturation (glass-rod test), cool to crystallise, filter, wash with cold water and dry.'],
co2:[
 'Use about 2–3 g of marble chips (calcium carbonate) in a boiling tube held in a clamp. Have the delivery tube ready, already dipping into the limewater.',
 'Add about 10 cm³ of dilute HCl and fit the bung at once, otherwise the first CO₂ escapes. CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂. Fizzing (effervescence) is the first observation.',
 'Ca(OH)₂ + CO₂ → CaCO₃ (white precipitate) + H₂O, so the limewater goes milky. With lots of CO₂ it clears again because soluble calcium hydrogencarbonate forms. This is the test for carbon dioxide.'],
thio:[
 'Draw a dark cross on paper under the flask. Measure the sodium thiosulfate with a measuring cylinder, then add the acid and start the stop clock at the same moment. Swirl once. Work in a ventilated room: sulfur dioxide is made.',
 'Na₂S₂O₃ + 2HCl → 2NaCl + SO₂ + S + H₂O. The sulfur precipitate makes the mixture cloudy until you can no longer see the cross from above. Repeat at different temperatures or concentrations, keeping the total volume the same; rate is proportional to 1/time.'],
h2o2:[
 'Add a small spatula of black manganese(IV) oxide powder to about 5 cm³ of hydrogen peroxide. Vigorous fizzing starts at once. MnO₂ is a catalyst: it is not used up, and you could filter it off, dry it and find the same mass.',
 'Light a wooden splint, blow it out so it is just glowing, and hold it in the mouth of the tube (not in the liquid). It relights: the gas is oxygen. 2H₂O₂ → 2H₂O + O₂.'],
mgsyr:[
 'Use a measured length of clean magnesium ribbon (rub off the oxide layer with emery paper). Push the bung in firmly and start the stop clock as soon as the ribbon touches the acid. Mg + 2HCl → MgCl₂ + H₂.',
 'Record the volume every 10 s in a table until it stops changing. Plot volume against time: the gradient is the rate; it is steepest at the start and falls to zero when the magnesium is used up. To test the gas, a lighted splint at the mouth gives a squeaky pop.'],
cuco3:[
 'Heat the green powder in a boiling tube clamped at an angle, with the delivery tube dipping in limewater. Start gently then heat strongly. CuCO₃ → CuO + CO₂.',
 'The colour change green → black shows a new substance (copper(II) oxide). Always remove the delivery tube from the limewater before you stop heating; otherwise, as the tube cools, the gas contracts and cold limewater is sucked back into the hot tube, which can crack it.'],
neutT:[
 'Put 25 cm³ of acid in a polystyrene cup (an insulator, so less heat is lost) standing in a beaker for stability. Read the thermometer to 0.5 °C at eye level.',
 'Add the alkali all at once, stir with the thermometer, and record the highest temperature reached. Temperature rise = highest − start. Neutralisation is exothermic: H⁺ + OH⁻ → H₂O, ΔH ≈ −57 kJ mol⁻¹. Energy = mcΔT with m = total mass of solution.'],
elcu:[
 'Check the circuit: the electrode joined to the negative terminal is the cathode. Graphite electrodes are inert, so they do not react. Use 4–6 V DC only.',
 'Cathode: Cu²⁺ + 2e⁻ → Cu (pink-brown coating). Anode: 4OH⁻ → O₂ + 2H₂O + 4e⁻ (bubbles; relights a glowing splint). Cu²⁺ ions are removed, so the blue fades and the solution becomes acidic (H⁺ and SO₄²⁻ are left).'],
brine:[
 'Concentrated sodium chloride solution with graphite or platinum electrodes. Do this in a well-ventilated room: chlorine is toxic.',
 'Damp litmus is needed because a gas must dissolve to act on it. Chlorine first turns it red (acidic) then bleaches it white. At the cathode, hydrogen forms (squeaky pop), not sodium, because sodium is more reactive than hydrogen. Sodium hydroxide is left in solution.'],
pbbr:[
 'Lead(II) bromide is ionic, but in the solid the ions are fixed in the lattice and cannot move, so no current flows (bulb off). Heat strongly in a crucible in a fume cupboard; lead compounds and bromine are toxic.',
 'Once molten the ions are free to move and the bulb lights. Cathode: Pb²⁺ + 2e⁻ → Pb (grey molten bead at the bottom). Anode: 2Br⁻ → Br₂ + 2e⁻ (red-brown vapour). It is the ions that carry the current through the melt, not electrons.'],
react:[
 'Use the same mass and size of each metal in the same volume and concentration of acid, at the same temperature, so the comparison is fair. Clean the metals with emery paper first.',
 'The faster the bubbles of hydrogen, the more reactive the metal. Magnesium may also make the tube warm. Copper shows no reaction because it is below hydrogen in the reactivity series. Metal + acid → salt + hydrogen.'],
disp:[
 'Add a spatula of each metal powder to about 5 cm³ of blue copper(II) sulfate solution and stir. Feel the outside of the tube or use a thermometer.',
 'Zn + CuSO₄ → ZnSO₄ + Cu. The more reactive metal gives electrons to Cu²⁺ ions, so copper metal appears (pink-brown) and the blue colour fades. Magnesium, more reactive than zinc, gives the bigger temperature rise. Displacement reactions are exothermic and are redox reactions.'],
g1:[
 'Use tweezers (never fingers), cut a rice-grain-sized piece, and use a large trough of water with a safety screen and eye protection. Add universal indicator to the water first.',
 'Lithium fizzes steadily; sodium melts into a ball and whizzes around; potassium burns with a lilac flame. 2M + 2H₂O → 2MOH + H₂. The indicator turns purple because a strongly alkaline hydroxide forms. Reactivity increases down the group because the outer electron is further from the nucleus and more easily lost.'],
halo:[
 'Add a few drops of chlorine water to potassium bromide solution and shake. Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂: chlorine is more reactive, so it takes the electrons from bromide ions.',
 'Cl₂ + 2I⁻ → 2Cl⁻ + I₂. The brown colour is iodine in solution. Adding a little hexane and shaking would show purple iodine in the top layer.',
 'Br₂ + 2I⁻ → 2Br⁻ + I₂. Iodine cannot displace either chlorine or bromine. The halogen is reduced (gains electrons); the halide ion is oxidised.'],
cat:[
 'Use about 2 cm³ of each solution and add the NaOH a drop at a time. Look at the colour of the precipitate against a white background. Cu²⁺ light blue, Fe²⁺ green, Fe³⁺ red-brown, Ca²⁺/Zn²⁺/Al³⁺ white.',
 'Now add NaOH until the tube is about half full and shake. Zinc and aluminium hydroxides are amphoteric and dissolve in excess to give colourless solutions; calcium hydroxide does not. Use aqueous ammonia next to tell Zn²⁺ from Al³⁺.'],
catnh3:[
 'Add aqueous ammonia drop by drop. It gives the same hydroxide precipitates, because ammonia solution contains OH⁻ ions: Cu²⁺ light blue, Zn²⁺ white, Al³⁺ white. (Calcium gives little or no precipitate.)',
 'In excess: Cu(OH)₂ dissolves to a deep (royal) blue solution, [Cu(NH₃)₄]²⁺; Zn(OH)₂ dissolves to a colourless solution; Al(OH)₃ stays as a white precipitate. This is how Zn²⁺ and Al³⁺ are told apart.'],
hal:[
 'Add a few drops of dilute nitric acid first. It removes carbonate ions, which would also give a precipitate with silver ions. Never use hydrochloric acid: it would add chloride ions itself.',
 'Add a few drops of silver nitrate solution. Chloride: white AgCl; bromide: cream AgBr; iodide: yellow AgI. Ag⁺(aq) + X⁻(aq) → AgX(s). Shade the precipitates from light: they slowly darken.'],
sulf:[
 'Add dilute hydrochloric acid. Carbonate ions fizz (CO₃²⁻ + 2H⁺ → CO₂ + H₂O; test the gas with limewater) and acidifying also removes carbonate before the sulfate test.',
 'Add barium nitrate (or barium chloride) solution. A white precipitate of barium sulfate means sulfate ions: Ba²⁺ + SO₄²⁻ → BaSO₄. Without acidifying, barium carbonate would also precipitate and give a false positive.'],
flame:[
 'Clean the nichrome wire loop by dipping it in concentrated hydrochloric acid and holding it in the blue flame until it gives no colour. Then dip it in the sample and hold it at the edge of a roaring blue flame. Sodium: strong yellow.',
 'Clean the loop again before each new sample, or colours mix. Potassium: lilac (a faint colour; sodium contamination can hide it).',
 'Calcium: orange-red.',
 'Copper(II): blue-green.',
 'Barium: light (apple) green. Lithium (not shown) is red. The colours come from electrons that were excited by the heat falling back to lower energy levels and emitting light of particular wavelengths.'],
nh4:[
 'Add about 2 cm³ of sodium hydroxide solution to the solution or solid being tested.',
 'Warm gently with a small flame or a water bath; do not boil, or the alkaline spray would turn the litmus blue by itself. NH₄⁺ + OH⁻ → NH₃ + H₂O.',
 'Use damp red litmus held at the mouth of the tube without touching the glass. It turns blue because ammonia is an alkaline gas. You may also notice a sharp smell. This is the test for the ammonium ion.'],
alkene:[
 'Add about 1 cm³ of hexane to orange bromine water, put a bung in and shake. The orange colour stays (it moves into the hexane layer): alkanes are saturated and do not react with bromine water in the dark.',
 'Hexene is unsaturated: bromine adds across the C=C double bond, C₆H₁₂ + Br₂ → C₆H₁₂Br₂, so the orange colour disappears. This is the test for unsaturation (an addition reaction). Wear gloves: bromine water is harmful.'],
g2oh:[
 'Use equal volumes and concentrations of the four Group 2 solutions and add the same volume of sodium hydroxide to each, so the comparison is fair.',
 'The more precipitate, the less soluble the hydroxide. Mg(OH)₂ is almost insoluble; Ba(OH)₂ is soluble enough that no precipitate forms. So solubility of Group 2 hydroxides increases down the group, and so does the pH of their saturated solutions.'],
g2so4:[
 'Add the same volume of dilute sulfuric acid to each Group 2 solution and shake.',
 'MgSO₄ is soluble (no precipitate); CaSO₄ is slightly soluble; SrSO₄ and BaSO₄ are insoluble. Solubility of the sulfates decreases down the group, the opposite trend to the hydroxides. Barium sulfate is so insoluble that it is safe in a barium meal.'],
g2co3:[
 'Use the same mass of each carbonate, the same Bunsen flame and the same volume of limewater. Start the stop clock when you start heating.',
 'Always remove the delivery tube before stopping heating (suck-back). Thermal stability increases down Group 2: the larger cations have a lower charge density, so they polarise (distort) the carbonate ion less and its C–O bonds are weakened less. MCO₃ → MO + CO₂.'],
agnh3:[
 'Acidify with dilute nitric acid, then add silver nitrate: AgCl white, AgBr cream, AgI yellow.',
 'Add dilute ammonia and shake: only AgCl dissolves, forming the soluble complex [Ag(NH₃)₂]⁺. The solubility of the silver halides falls from chloride to iodide.',
 'Concentrated ammonia also dissolves AgBr. AgI is so insoluble that it never dissolves. Together with the colours, this confirms which halide is present.'],
conch:[
 'Work in a fume cupboard with gloves and eye protection: concentrated sulfuric acid is corrosive and the gases are toxic. Add only a few drops to a little solid.',
 'NaCl: steamy (misty) fumes of HCl only, an acid–base reaction, because Cl⁻ is too weak a reducing agent. NaBr: HBr forms, then reduces the acid to SO₂ (S +6 → +4) and is oxidised to orange-brown Br₂. NaI: I⁻ is the strongest reducing agent; it reduces sulfur to S (0) and H₂S (−2, bad-egg smell) and gives purple iodine vapour and black solid iodine.'],
mno4fe:[
 'The flask contains acidified iron(II) solution. Add the manganate(VII) from the burette while swirling. No indicator is needed: MnO₄⁻ is purple but Mn²⁺ is almost colourless, so the purple vanishes while Fe²⁺ remains.',
 'MnO₄⁻ + 8H⁺ + 5Fe²⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O. Read the burette from the top of the meniscus, because the purple solution is too dark to see the bottom.',
 'Slow down to drops when the purple takes longer to disappear.',
 'The first permanent pale pink shows a tiny excess of MnO₄⁻: the end point. Moles of Fe²⁺ = 5 × moles of MnO₄⁻ used. Without enough acid, brown MnO₂ forms instead and the result is wrong.'],
iodo:[
 'Iodine has been released (for example from an oxidising agent and excess potassium iodide). The brown colour is iodine (as I₃⁻) in solution.',
 'I₂ + 2S₂O₃²⁻ → 2I⁻ + S₄O₆²⁻. As iodine is used up the colour fades from brown to pale straw yellow.',
 'Add starch only now, near the end point. Starch forms an intense blue-black complex with iodine; added too early, iodine stays bound to it and the end point is less sharp.',
 'Add thiosulfate one drop at a time, swirling after each.',
 'The end point is when the blue-black colour just disappears and the solution is colourless. Moles of I₂ = ½ × moles of thiosulfate.'],
clock:[
 'Add the hydrogen peroxide last and start the clock at once. While thiosulfate is present, any iodine made is turned straight back into iodide, so no colour appears.',
 'H₂O₂ + 2I⁻ + 2H⁺ → I₂ + 2H₂O. When all the thiosulfate is used, iodine builds up and turns the starch blue-black suddenly. Because the same small amount of iodine is made each time, 1/t is proportional to the initial rate. Repeat with different concentrations to find the order.'],
fescn:[
 'Fe³⁺ + SCN⁻ ⇌ [Fe(SCN)]²⁺. The pale yellow Fe³⁺ and colourless SCN⁻ make the blood-red complex. Keep tube 1 as the control for comparison.',
 'Adding more of either reactant increases its concentration, so by Le Chatelier’s principle the position of equilibrium shifts right to oppose the change, making more blood-red complex. Kc does not change; only temperature changes Kc.'],
cobalt:[
 '[Co(H₂O)₆]²⁺ (pink) + 4Cl⁻ ⇌ [CoCl₄]²⁻ (blue) + 6H₂O. Adding Cl⁻ from concentrated HCl shifts the equilibrium right; a mixture of pink and blue looks violet. Fume cupboard: concentrated HCl.',
 'The forward reaction is endothermic, so raising the temperature shifts the equilibrium right (blue). Cooling it in ice would turn it pink again.',
 'Adding water increases the concentration of H₂O, a product, so the equilibrium shifts left and the pink hexaaqua ion forms again.'],
oxal:[
 'Add 5 drops of each alcohol to acidified potassium dichromate(VI) and warm in a hot water bath (alcohols are flammable: no naked flame).',
 'Dichromate(VI) Cr₂O₇²⁻ (orange) is reduced to Cr³⁺ (green) when it oxidises the alcohol. Primary alcohol → aldehyde (then carboxylic acid with excess oxidant under reflux); secondary → ketone; tertiary alcohols are not oxidised because the C bearing the –OH has no hydrogen atom.'],
alkmn:[
 'Add a few drops of hexane to dilute acidified potassium manganate(VII) and shake: it stays purple because alkanes are saturated.',
 'Cyclohexene reduces the manganate(VII): the purple colour disappears. With cold dilute manganate the C=C becomes a diol (two –OH groups). This is another test for an alkene.'],
tollens:[
 'Tollens’ reagent ([Ag(NH₃)₂]⁺) must be freshly made in a very clean tube. Add a few drops of each carbonyl compound and warm in a water bath at about 60 °C (no flame: they are flammable).',
 'Aldehydes are oxidised to carboxylate ions and reduce Ag⁺ to silver metal, which coats the glass as a mirror. Ketones cannot easily be oxidised, so there is no change. Wash the tube out with dilute nitric acid afterwards (old Tollens’ reagent can become explosive).'],
fehling:[
 'Mix equal volumes of Fehling’s A and B to get the deep blue solution, add a few drops of the compound and heat in a boiling water bath for a few minutes.',
 'The aldehyde reduces Cu²⁺ (blue) to copper(I) oxide, Cu₂O, a brick-red precipitate, and is itself oxidised. The ketone gives no change. Fehling’s and Tollens’ both distinguish aldehydes from ketones.'],
dnph:[
 'Add a few drops of each compound to 2,4-dinitrophenylhydrazine (Brady’s reagent). Wear gloves: it is harmful.',
 'An orange (yellow-orange) precipitate forms with any compound containing C=O in an aldehyde or ketone: it is a 2,4-dinitrophenylhydrazone. Recrystallising it and measuring its melting point identifies the exact compound.'],
iodo2:[
 'Add iodine solution, then sodium hydroxide until the brown colour just goes, and warm gently.',
 'A pale yellow precipitate of triiodomethane (CHI₃) with an antiseptic smell shows a CH₃CO– group, or a CH₃CH(OH)– group that the reagent oxidises to it. Ethanol and propanone are positive; propan-1-ol is not.'],
hydro:[
 'Put silver nitrate in ethanol in each tube in a 50 °C water bath, then add the same number of drops of each halogenoalkane at the same moment. Ethanol is the common solvent; water from the silver nitrate does the hydrolysis.',
 'R–X + H₂O → R–OH + H⁺ + X⁻; the halide ions then form a silver halide precipitate. Iodobutane is fastest because the C–I bond is the weakest (lowest bond enthalpy), even though it is the least polar: bond strength, not polarity, controls the rate.'],
ester:[
 'Mix ethanoic acid and ethanol in a tube, add a few drops of concentrated sulfuric acid (catalyst; corrosive) and warm in a water bath for a few minutes. CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O.',
 'Pouring into sodium carbonate solution neutralises the leftover acids (fizzing) so the sweet, fruity smell of the ester is not hidden. Waft the smell towards you with your hand; never sniff directly.'],
daniell:[
 'Each metal stands in a 1.00 mol dm⁻³ solution of its own ions. Use a high-resistance voltmeter so almost no current flows. Without a salt bridge the circuit is not complete, so the reading is zero.',
 'The salt bridge (filter paper soaked in KNO₃) lets ions flow and completes the circuit without mixing the solutions. E°cell = E°(Cu²⁺/Cu) − E°(Zn²⁺/Zn) = 0.34 − (−0.76) = +1.10 V. Copper is positive (reduction); zinc is negative (oxidation).'],
cuag:[
 'Copper in CuSO₄(aq), silver in AgNO₃(aq), joined by a KNO₃ salt bridge (not KCl, which would precipitate AgCl).',
 'E°cell = 0.80 − 0.34 = +0.46 V. The more positive half-cell (Ag⁺/Ag) is the positive electrode where reduction happens: Ag⁺ + e⁻ → Ag. Electrons flow in the external circuit from copper to silver.'],
fecell:[
 'For a half-cell where both species are ions (Fe³⁺ and Fe²⁺, equal concentrations), an inert platinum electrode provides the surface for electron transfer.',
 'E°(Fe³⁺/Fe²⁺) = +0.77 V is more positive than Zn²⁺/Zn (−0.76 V), so Fe³⁺ + e⁻ → Fe²⁺ at the platinum (positive) and Zn → Zn²⁺ + 2e⁻ at the zinc. E°cell = +1.53 V.'],
nernst:[
 'Standard conditions: 1.00 mol dm⁻³ solutions at 298 K. The reading is the standard cell potential.',
 'Diluting Cu²⁺ ten times makes E(Cu²⁺/Cu) less positive: E = E° + (0.059/2) log[Cu²⁺], a drop of about 0.03 V. Le Chatelier: less Cu²⁺ pulls Cu²⁺ + 2e⁻ ⇌ Cu to the left, so the electrode accepts electrons less readily.'],
cucl4:[
 'Work in a fume cupboard. Chloride ions replace the six water ligands: [Cu(H₂O)₆]²⁺ + 4Cl⁻ ⇌ [CuCl₄]²⁻ + 6H₂O. The mixture of blue and yellow looks green.',
 'With more Cl⁻ the equilibrium shifts further right to yellow. The shape changes from octahedral to tetrahedral because Cl⁻ is larger than H₂O, so only four fit; the coordination number falls from 6 to 4.',
 'Water shifts the equilibrium back to the left, so the blue hexaaqua ion returns. Ligand substitution is reversible.'],
cunh3:[
 'A little ammonia acts as a base: [Cu(H₂O)₆]²⁺ + 2OH⁻ → Cu(OH)₂(H₂O)₄, a pale blue precipitate.',
 'Excess ammonia replaces four water ligands: [Cu(NH₃)₄(H₂O)₂]²⁺, a deep blue solution. The colour changes because a different ligand changes the energy gap between the split d orbitals, so a different colour of light is absorbed.'],
cobaltA:[
 'Hydroxide ions deprotonate the aqua ion: a blue precipitate of cobalt(II) hydroxide forms (it slowly turns brown as air oxidises it to cobalt(III)).',
 'Concentrated HCl dissolves it and chloride ligands form the blue tetrahedral [CoCl₄]²⁻. The change in colour comes from the change in ligand and in coordination number (6 → 4).'],
vanad:[
 'Ammonium vanadate(V) in acid is yellow (VO₂⁺, +5). Zinc and acid are a strong reducing agent. The colours go yellow (+5) → green (a mixture of +5 and +4) → blue (VO²⁺, +4) → green (V³⁺, +3) → violet (V²⁺, +2).',
 'Loosely plug the flask with cotton wool so hydrogen can escape but air cannot get in: oxygen would quickly re-oxidise violet V²⁺ back to green V³⁺.'],
cui:[
 'Excess iodide reduces Cu²⁺ to copper(I): 2Cu²⁺ + 4I⁻ → 2CuI + I₂. The off-white CuI precipitate looks brown because of the iodine around it.',
 'Titrate the iodine with sodium thiosulfate until the brown has faded to pale straw.',
 'Add starch now: blue-black with the remaining iodine.',
 'Add thiosulfate drop by drop, swirling.',
 'At the end point the blue-black disappears, leaving the off-white precipitate. Moles of Cu²⁺ = moles of S₂O₃²⁻ (2Cu²⁺ ≡ I₂ ≡ 2S₂O₃²⁻).'],
cr:[
 'A few drops of NaOH give a grey-green precipitate of chromium(III) hydroxide, Cr(OH)₃.',
 'Excess NaOH dissolves it to a dark green solution of [Cr(OH)₆]³⁻: chromium(III) hydroxide is amphoteric (it also dissolves in acid). Adding hydrogen peroxide would then oxidise it to yellow chromate(VI).'],
phcurve:[
 'Calibrate the pH meter with buffers first. Ethanoic acid is weak, so its starting pH (about 2.9 for 0.1 mol dm⁻³) is higher than a strong acid of the same concentration.',
 'At half-neutralisation [CH₃COOH] = [CH₃COO⁻], so pH = pKa (about 4.76). This buffer region is where the curve is flattest.',
 'The pH rises slowly through the buffer region, then starts to climb steeply near equivalence. Add smaller volumes here so you capture the steep part.',
 'The equivalence point is about pH 8.7, above 7, because ethanoate ions are basic. Choose an indicator whose range lies on the steep part: phenolphthalein (8.2–10), not methyl orange.',
 'Beyond equivalence the pH levels off near that of the excess NaOH (around 12–13).'],
phbr:[
 'Phenol’s ring is activated: a lone pair on the oxygen is delocalised into the ring, making it more electron-rich than benzene. So bromine reacts at room temperature without a catalyst, giving 2,4,6-tribromophenol (white precipitate) and HBr. Wear gloves: phenol is corrosive.'],
phfe:[
 'Neutral iron(III) chloride gives a violet (purple) colour with phenols. Ethanol and other alcohols give no colour, so this test tells phenols from alcohols.'],
acylw:[
 'Fume cupboard: ethanoyl chloride reacts violently with water. CH₃COCl + H₂O → CH₃COOH + HCl. You see steamy fumes of HCl and the tube gets warm.',
 'The chloride ions released give a white precipitate of silver chloride with silver nitrate. Acyl chlorides hydrolyse instantly, unlike chloroalkanes (slow) or chlorobenzene (not at all).'],
acyle:[
 'Add ethanoyl chloride to dry ethanol in a fume cupboard. CH₃COCl + C₂H₅OH → CH₃COOC₂H₅ + HCl. Unlike esterification with ethanoic acid, this needs no catalyst and is not reversible.',
 'The sweet, fruity smell is the ester ethyl ethanoate; the misty fumes are hydrogen chloride. This is a nucleophilic addition–elimination reaction.']
};
function apply(){const X=window.LabExp;if(!X||!X.EXP)return false;
  X.EXP.forEach(e=>{const d=D[e.id];if(!d)return;e.steps.forEach((s,i)=>{if(d[i]&&!s.d)s.d=d[i];});});return true;}
if(!apply())window.addEventListener('DOMContentLoaded',apply);
window.LabExpDetail=D;
})();
