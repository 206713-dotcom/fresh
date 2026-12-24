/* Quilio video lessons: slow, linked worked examples.
   Every worked calculation is taught one line at a time. Before the numbers, a "plan the route" scene names the
   ideas the calculation chains together. Then each line gets its own scene: the line on its own, WHY that move
   works, and WHICH earlier idea it comes from, so each step connects to something the student already knows.
   The original fast walkthrough follows as a recap. The ideas below are matched to each line of working. */
(function () {
  'use strict';
  // [name, test, why (spoken and shown), link back to where the idea comes from]
  const IDEAS = [
    ['Moles from a gas volume', /V\s*=.*×\s*24(\.0)?\b|(÷|\/)\s*24(\.0)?\b|24\s*dm³|24\s*000|\b22\.4\b/,
      'One mole of any gas takes up 24 cubic decimetres at room temperature and pressure. So dividing a gas volume in cubic decimetres by 24 gives the number of moles. It does not matter which gas it is, because equal volumes of gases contain equal numbers of particles.',
      'This is the molar volume, from the moles topic. It only works for gases.'],
    ['The rate-determining step', /\(slow\)|\(fast\)|\bRDS\b|rate-determining|\bSN[12]\b|unimolecular|bimolecular/,
      'A mechanism happens in steps, and the slowest step limits the overall rate, like the narrowest point of a road. So only the species that take part in the slow step, or before it, appear in the rate equation.',
      'This joins the rate equation from kinetics with the mechanism from organic chemistry.'],
    ['Orders of reaction', /\b(zero|first|second|1st|2nd|3rd|overall)[- ]order\b|\border (in|of|with)\b|rate\s*=\s*k|rate × \d/i,
      'To find an order, compare two experiments where only one concentration changes. If doubling the concentration doubles the rate, the order is one. If it quadruples the rate, the order is two. If the rate does not change, the order is zero.',
      'This is the collision idea made precise: more particles, more collisions, faster rate, but only for the species that take part in the slow step.'],
    ['Rate constant k', /\bk\s*=|units of k|dm³ mol⁻¹ s⁻¹/,
      'Rearrange the rate equation to make k the subject, then put in one experiment’s numbers. The units of k change with the overall order, so work them out by putting the units into the same rearrangement.',
      'It comes from the rate equation you have just built from the orders.'],
    ['Moles from concentration and volume', /c\s*[×x]\s*V|÷\s*1000|\/\s*1000|cm³\s*→\s*dm³|mol\/dm³\s*×|mol dm⁻³\s*×/,
      'Concentration tells us how many moles are in each cubic decimetre. So moles equals concentration times volume. The volume must be in cubic decimetres first: divide cubic centimetres by 1000, because 1000 cubic centimetres make one cubic decimetre.',
      'This comes from the solutions part of the moles topic, and it is the first line of almost every titration calculation.'],
    ['Moles from mass', /mol\s+[A-Z][\w₀-₉]*\s*=\s*[\d.]+\s*÷|n\([^)]*\)\s*=\s*[\d.]+\s*÷\s*[\d.]+|=\s*[\d.]+\s*g?\s*÷\s*[\d.]+\s*=\s*[\d.]+\s*mol|m\s*÷\s*M|mass\s*÷\s*M/,
      'To turn a mass into moles, divide by the molar mass. The molar mass is the mass of one mole, in grams. Mass divided by mass per mole gives the number of moles, just as total cost divided by cost per item gives the number of items.',
      'This is the bridge between grams and particles from the moles topic. Every calculation that starts with a mass starts here.'],
    ['Concentration from moles and volume', /c\s*=\s*[\d.]+\s*÷|concentration\s*=\s*n\s*÷|n\s*÷\s*V/,
      'Concentration is moles divided by volume, with the volume in cubic decimetres. It answers the question: how many moles are packed into each cubic decimetre?',
      'It is the moles from concentration idea, rearranged: if moles equals concentration times volume, then concentration equals moles divided by volume.'],
    ['Using the mole ratio', /\bratio\b|\b\d+\s?:\s?\d+\b(?!-)|\(1\s*:\s*\d\)|\(\d\s*:\s*1\)|per (molecule|mole)\b/i,
      'Now we use the balanced equation. The big numbers in front of each formula tell us how many moles react together. So the mole ratio converts moles of one substance into moles of another. Always take the ratio from the balanced equation, never from the masses.',
      'This links straight back to balancing equations: the equation is the recipe, and the ratio is how many scoops of each ingredient.'],
    ['Mass from moles', /mass(\s+\w+)?\s*=\s*[\d.]+(\s*×\s*10⁻?[⁰¹²³⁴⁵⁶⁷⁸⁹]+)?\s*×\s*[\d.]+|=\s*[\d.]+\s*×\s*[\d.]+\s*=\s*[\d.]+\s*g\b|m\([^)]*\)\s*=|mass\s*=\s*n\s*×|×\s*Mᵣ|× M\b/,
      'To go back from moles to grams, multiply by the molar mass. This is simply the first step done in reverse: moles times the mass of one mole gives the total mass.',
      'Same moles idea as before, used backwards. If you can do one direction you can do both.'],
    ['Lattice energy and Born–Haber cycle', /latt|Born|electron affinity|atomisation|ionisation energy/i,
      'In a Born–Haber cycle we build the ionic solid in small steps: make gaseous atoms, ionise them, then bring the ions together. Each step has its own energy, and by Hess’s law they must add up to the enthalpy of formation.',
      'It combines ionisation energies from atomic structure with Hess’s law from energetics.'],
    ['Adding up relative masses', /\bbracket (is|doubles)|after the bracket|Mᵣ\s*=|Mr\s*=|relative formula mass/,
      'The relative formula mass is found by adding up the relative atomic mass of every atom in the formula. Count the atoms carefully: a small number after a symbol multiplies that atom, and a number after a bracket multiplies everything inside it.',
      'The relative atomic masses come from the periodic table, from the atomic structure topic.'],
    ['Percentage yield', /%\s*yield|yield\s*=|theoretical/i,
      'Percentage yield compares what you actually made with the most you could possibly make. Actual mass divided by theoretical mass, times 100. It is always below 100 percent in real life, because some product is lost when filtering and transferring, the reaction may not finish, and side reactions happen.',
      'The theoretical mass is the answer to an ordinary reacting-mass calculation, so this builds directly on the mole steps.'],
    ['Percentage purity or percentage by mass', /%\s*[A-Z][a-z]?\s*=|%\s*(purity|by mass)|purity|percentage (composition|by mass)/i,
      'A percentage is always part divided by whole, times 100. Here the part is the mass of the substance we care about, and the whole is the total mass of the sample.',
      'The part usually comes from a moles calculation, so this is the final layer on top of the mole steps.'],
    ['Atom economy', /atom economy/i,
      'Atom economy asks: of all the atoms that go in, what fraction ends up in the product we want? Relative formula mass of the desired product divided by the total relative formula mass of all the products, times 100. It depends only on the equation, not on how well the experiment went.',
      'It uses relative formula masses, the same skill as calculating Mr.'],
    ['Limiting reactant', /limiting|runs out|in excess/i,
      'Compare the moles you have with the ratio the equation needs. The reactant that would run out first is the limiting reactant, and it decides how much product forms. The other reactant is in excess: some of it is left over.',
      'This puts together the moles from mass step and the mole ratio step.'],
    ['Empirical formula', /empirical|simplest|divide by (the )?smallest|÷\s*smallest/i,
      'For an empirical formula, find the moles of each element, then divide every one by the smallest. That gives the simplest whole-number ratio of atoms. If you get a number like 1.5, double everything.',
      'Each element’s moles come from mass divided by its relative atomic mass, the same idea as moles from mass.'],
    ['Molecular formula from empirical formula', /molecular formula|empirical mass/i,
      'The molecular formula is a whole-number multiple of the empirical formula. Divide the true relative molecular mass by the empirical formula mass to find that multiple, then multiply every subscript by it.',
      'This connects the empirical formula with the Mr from mass spectrometry or from the question.'],
    ['Bonds broken', /^\s*(bonds\s+)?broken\s*:/i,
      'Breaking a bond always takes energy in. Atoms held together must be pulled apart, so this part is endothermic. Count every bond in the reactants, using displayed formulae so you do not miss any, and multiply each bond energy by how many of that bond there are.',
      'This is the bond energy idea from the energetics topic: bonds are like springs, and pulling them apart costs energy.'],
    ['Bonds made', /^\s*(bonds\s+)?made\s*:/i,
      'Making a bond always releases energy. When atoms come together, energy is given out to the surroundings, so this part is exothermic. Count every bond in the products in the same careful way.',
      'It is the mirror image of bond breaking, from the energetics topic.'],
    ['Enthalpy change from bond energies', /ΔH\s*=\s*[\d.]+\s*[−-]\s*[\d.]+|broken\s*[−-]\s*made|in\s*[−-]\s*out/i,
      'Delta H equals the energy taken in to break bonds, minus the energy given out making bonds. If making the new bonds releases more energy than breaking the old ones cost, the answer is negative: the reaction is exothermic. If it costs more than it releases, the answer is positive: endothermic.',
      'This is exactly what the reaction pathway diagram shows: the gap between the reactants and the products.'],
    ['Charge and the Faraday constant', /Q\s*=\s*I\s*[×x]?\s*t|Q\s*=.*×\s*(3600|60)\b|96\s*500|Faraday|coulomb/i,
      'Charge in coulombs equals current in amps times time in seconds, so convert minutes into seconds first. One mole of electrons carries 96 500 coulombs, the Faraday constant, so charge divided by 96 500 gives moles of electrons. Then use the half-equation to find moles of product.',
      'It links electricity with the moles topic: electrons are counted in moles just like atoms.'],
    ['Energy transferred: Q = mcΔT', /mcΔT|4\.18|4\.2\s*×/,
      'Q equals m c delta T. Here m is the mass of the water being heated, not the mass of the fuel or the solid. c is the specific heat capacity of water, 4.18 joules per gram per degree: the energy needed to warm one gram of water by one degree. Delta T is the temperature change.',
      'This links the practical, a thermometer reading, to the energy change in the energetics topic.'],
    ['Enthalpy change per mole', /÷\s*n\b|per mole|ΔH\s*=\s*[−-]\s*q|−q|-q\s*÷/i,
      'To compare reactions fairly, we divide the energy by the number of moles that reacted, which gives kilojoules per mole. Then we add the sign: if the temperature went up, the reaction gave energy away, so delta H is negative.',
      'The moles come from the mole steps, and the sign comes from the exothermic and endothermic idea.'],
    ['Hess’s law', /Hess|cycle|ΔH[fc]\b|ΔH_[fc]|sum of steps/i,
      'Hess’s law says the total enthalpy change is the same whichever route you take from reactants to products, because energy is conserved. So we can go the long way round a cycle, using values we know, and add them up, taking care to reverse the sign of any arrow we travel backwards.',
      'This is conservation of energy, the same rule behind every energy calculation, applied to a cycle.'],
    ['Entropy and Gibbs free energy', /ΔG|TΔS|ΔS|feasible/i,
      'Delta G equals delta H minus T delta S. Delta S must be in kilojoules per kelvin to match delta H, so divide joules by 1000, and T must be in kelvin. If delta G is negative, the reaction is feasible.',
      'This combines the enthalpy change from energetics with entropy, the measure of disorder.'],
    ['Weak acid and Ka', /\bKa\b|K_a|pKa|√\s*\(.*Ka|\bweak acid\b/i,
      'A weak acid only partly ionises, so we use Ka. For a weak acid on its own we assume the hydrogen ion concentration equals the anion concentration, and that hardly any acid has ionised. Then Ka equals the hydrogen ion concentration squared, divided by the acid concentration.',
      'Ka is the equilibrium constant of the acid, so it is Kc again, applied to acids.'],
    ['Buffer pH', /buffer|\[HA\]\s*(\/|÷)\s*\[A⁻\]|Henderson/i,
      'In a buffer there is plenty of the weak acid and plenty of its salt. So the hydrogen ion concentration equals Ka times the acid concentration divided by the salt concentration. Adding a little acid or alkali barely changes that ratio, which is why the pH barely changes.',
      'It is the Ka expression again, rearranged.'],
    ['Ionic product of water Kw', /\bKw\b|10⁻¹⁴|\[OH⁻\]/,
      'In any water solution, the hydrogen ion concentration times the hydroxide ion concentration equals Kw, 1.00 times ten to the minus fourteen at 25 degrees. So for an alkali, find the hydroxide concentration, then divide Kw by it to get the hydrogen ion concentration, and then the pH.',
      'Kw is the equilibrium constant for water splitting into ions.'],
    ['Equilibrium constant Kc', /\bK[cₒ]?c\b|Kc\s*=|K_c|\[[^\]]+\]\s*[²³]?\s*[×÷/]\s*\[|equilibrium moles|at equilibrium/i,
      'Kc equals the concentrations of the products multiplied together, divided by the concentrations of the reactants multiplied together. Each concentration is raised to the power of its number in the balanced equation, and the concentrations must be the ones at equilibrium, not at the start.',
      'It builds on concentration, moles per cubic decimetre, and on the balanced equation for the powers.'],
    ['Kp and partial pressures', /\bKp\b|partial pressure|mole fraction/i,
      'For gases we use partial pressures. The mole fraction of a gas is its moles divided by the total moles, and its partial pressure is the mole fraction times the total pressure. Kp is then built just like Kc, using partial pressures instead of concentrations.',
      'This is the gas version of Kc, so the same pattern applies.'],
    ['Cell potential', /E_?°?cell|E⦵|E\s*=\s*[+−-]?\d\.\d+|E°/,
      'The cell potential is the more positive electrode potential minus the less positive one. The half-cell with the more positive value is reduced, so it is the positive electrode; the other is oxidised. A positive cell potential means the reaction is feasible.',
      'It builds on oxidation and reduction, OIL RIG, and on the reactivity series: more reactive metals have more negative potentials.'],
    ['pH from hydrogen ions', /pH\s*=|−\s*log|-\s*log|\blog\b|\[H⁺\]\s*=/,
      'pH is minus the logarithm, base ten, of the hydrogen ion concentration. Each step of one pH unit is a factor of ten in hydrogen ion concentration. For a strong acid, the hydrogen ion concentration comes straight from the acid concentration, times the number of hydrogen ions each acid releases.',
      'It builds on what strong and weak acids are, from the acids and bases topic.'],
    ['Solubility product Ksp', /Ksp|K_sp|\bs²|\bs\s*=/,
      'For a sparingly soluble salt, Ksp is the product of the ion concentrations in a saturated solution, each raised to the power of how many of that ion are in the formula. If the solubility is s, write each ion concentration in terms of s.',
      'Another equilibrium constant, built the same way as Kc but with no denominator, because the solid is not included.'],
    ['Rate from a graph', /gradient|Δy|Δx|tangent|initial rate/i,
      'The rate of reaction is the gradient of the graph: how much the amount changes divided by how much time passes. For a curve, draw a tangent at the time you want and find its gradient. The steeper the line, the faster the reaction.',
      'Gradient is the maths of change, and in chemistry it means rate.'],
    ['Half-life', /half-life|t½|t_½|ln\s*2|0\.693/i,
      'The half-life is the time for the concentration to fall to half. For a first-order reaction it is constant, whatever the starting concentration, and k equals 0.693 divided by the half-life.',
      'A constant half-life is the signature of first order, so this links back to orders.'],
    ['Dilution', /dilution|diluted|c₁V₁|c1V1|made up to/i,
      'When a solution is diluted, the number of moles of solute does not change, only the volume does. So concentration times volume before equals concentration times volume after.',
      'It is the moles from concentration idea, used twice.'],
    ['Titration', /titre|titration|burette|end point/i,
      'In a titration we know the concentration and volume of one solution exactly, so we know its moles. The balanced equation then tells us the moles of the other solution, and dividing by its volume gives its concentration. Only concordant titres, within 0.10 cubic centimetres of each other, are averaged.',
      'It chains three ideas: moles from concentration, the mole ratio, and concentration from moles.'],
    ['Ideal gas equation', /pV\s*=\s*nRT|8\.31|\bRT\b|(?<![dc])m³/,
      'p V equals n R T. Every value must be in SI units: pressure in pascals, volume in cubic metres, temperature in kelvin, and R is 8.31. Convert cubic centimetres to cubic metres by multiplying by ten to the minus six, and Celsius to kelvin by adding 273.',
      'This is the general form of the molar volume idea: 24 cubic decimetres is just what this equation gives at room conditions.'],
    ['Oxidation numbers', /\((up|down) \d\)|oxidation (number|state)|[+−-]\d\s*→\s*[+−-]?\d|→\s*(reduced|oxidised)\s*$/i,
      'Oxidation numbers track electrons. An increase in oxidation number is oxidation, a loss of electrons; a decrease is reduction, a gain. In a balanced redox equation, the total increase must equal the total decrease, because every electron lost by one species is gained by another.',
      'It is OIL RIG from the redox topic, turned into numbers.'],
    ['Isotopes and relative atomic mass', /abundance|isotop|protons|neutrons|\bA\s*[−-]\s*Z/i,
      'The relative atomic mass is a weighted average of the isotopes: multiply each isotope’s mass by its percentage abundance, add these up, and divide by 100. For a single atom, protons equal the atomic number and neutrons equal the mass number minus the atomic number.',
      'This comes from atomic structure, the very first building block of the course.'],
    ['Half-equations and electrons', /e⁻|half-equation|^(Reduction|Oxidation|Overall):/i,
      'A half-equation shows one side of a redox reaction, with the electrons written in. Balance the atoms first, then add electrons to balance the charge. To combine two half-equations, multiply them so the electrons lost equal the electrons gained, then add them and cancel the electrons.',
      'This is OIL RIG again: oxidation is loss of electrons, reduction is gain, written as equations.'],
    ['The Avogadro constant', /\bL\s*=|Avogadro|6\.02/i,
      'The Avogadro constant, 6.02 times ten to the twenty three, is the number of particles in one mole. To count particles, multiply moles by it; to count moles, divide the number of particles by it.',
      'A mole is just a chemist’s dozen, a very large counting number, from the moles topic.'],
    ['Exothermic or endothermic', /endothermic|exothermic|colder|warmer|hotter|temperature (rises|falls)/i,
      'Exothermic means energy is given out to the surroundings, so delta H is negative. Endothermic means energy is taken in from the surroundings, so delta H is positive. In an experiment the thermometer measures the surroundings: warmer means exothermic, colder means endothermic.',
      'The thermometer measures the surroundings, not the reacting chemicals, from the energetics topic.'],
    ['Reagents and conditions', /reflux|conc\.|catalyst|AlCl₃|FeBr₃|UV\b|warm|heat\b|distil|KCN|NaOH|KOH|H₂SO₄|HNO₃|PCl₅|NaBH₄|LiAlH₄|Tollens|Fehling|K₂Cr₂O₇|KMnO₄/,
      'For every organic step, write three things: the reagent, the conditions, and what happens to the functional group. Conditions such as heating under reflux, a catalyst, or ultraviolet light are part of the answer, and examiners mark them separately.',
      'Each reagent belongs to a functional group you have already met, so this step is recall plus a reason.'],
    ['Curly arrows and mechanisms', /lone pair|arrow|attacks|electrophile|nucleophile|radical|carbocation|intermediate|δ[+−]/i,
      'A curly arrow shows a pair of electrons moving. It starts at the electrons, a lone pair or a bond, and points to where they go. Electron-rich species, nucleophiles, attack electron-poor atoms; electron-poor species, electrophiles, are attacked by electron-rich regions such as a double bond or a benzene ring.',
      'Mechanisms are bonding again: who has the electrons, and who wants them.'],
    ['Working through a synthesis route', /^Step \d+:|←|route|target|starting material/i,
      'Plan a synthesis by working backwards from the target. Ask which functional group it has, and which reaction makes that group. Then ask what that starting material can be made from, until you reach what you were given. Watch the number of carbon atoms: changing it needs a carbon–carbon bond-forming step.',
      'It strings together the individual reactions of each functional group, like stations on a map.'],
    ['Balancing an equation', /^[A-Z][a-z]?:\s*\d|balanced|balance\b/i,
      'Balance one element at a time, changing only the big numbers in front of formulae, never the small ones inside them. Leave hydrogen and oxygen until last, then count every atom on both sides to check.',
      'Atoms are never created or destroyed, so both sides must have the same atoms: conservation of mass.'],
    ['Equilibrium amounts: I, C, E', /^[ICE]:\s.*\d|change in moles/i,
      'Set out three rows: Initial moles, Change, and Equilibrium moles. The changes must follow the mole ratio in the equation, and the equilibrium row is initial plus change. Only then convert to concentrations for the expression.',
      'It is the mole ratio again, used to track how the amounts shift as the reaction reaches equilibrium.'],
    ['Reading a spectrum', /singlet|doublet|triplet|quartet|ppm|cm⁻¹|\bIR\b|m\/z|\bM\+|molecular ion/i,
      'Read a spectrum one clue at a time. In infrared, each absorption range points to a bond, such as C=O near 1700. In proton NMR, the chemical shift says what environment a hydrogen is in, the area says how many hydrogens, and the splitting says how many hydrogens are on the next carbon, plus one.',
      'Each clue is a piece of the structure, so this links back to functional groups.'],
    ['Rf values in chromatography', /\bRf\b|R_f|solvent front/i,
      'The Rf value is the distance moved by the spot divided by the distance moved by the solvent front. It is always less than one, and the same substance gives the same Rf in the same solvent, so we can identify substances by comparing.',
      'This is a ratio, part divided by whole, from the separation techniques topic.'],
    ['Explaining with structure and bonding', /giant (covalent|ionic)|simple molecular|ionic bond|metallic|conducts|polaris|stronger|weaker|shorter|longer|attract|repel|delocalis|charge density|shielding|electronegativ/i,
      'When a question asks why, explain with particles: the size of the ions or atoms, their charges, how close the electrons are to the nucleus, and how strongly they are attracted. Compare the two cases side by side, and say which is bigger and why.',
      'This is structure and bonding, the foundation for explaining almost everything else in chemistry.'],
    ['States from melting and boiling points', /melting point|boiling point/i,
      'Compare the temperature with the melting and boiling points. Below the melting point the substance is solid, between the two it is liquid, and above the boiling point it is gas.',
      'This comes from the particle model: heating gives particles enough energy to overcome the forces between them.'],
    ['Reading a formula', /displayed|structural|repeat unit|peaks?|equivalent|environment/i,
      'Look carefully at the structure: which atoms are joined to which, and which atoms are in identical surroundings. Atoms in identical environments behave identically and give the same signal, so we group them.',
      'This builds on drawing displayed and structural formulae from the organic chemistry topics.'],
  ];
  const FIRST = 'First, write down what the question gives us, with units. Copy the numbers exactly: most lost marks come from copying errors, not from chemistry.';
  const MIDDLE = 'Now carry that result into the next line. Write every line out in full. In the exam, each correct line can earn a method mark, even if the final answer goes wrong.';
  const LAST = 'Last of all, check the answer. Does it have units? Is the sign right? Is it given to a sensible number of significant figures, usually the same as the data in the question?';
  const SAME = 'This uses the same idea as before:';
  const PAUSE = 'Pause the video here if you need to, and check this line yourself before we go on.';
  const ARITH = 'Now just the arithmetic. Do one operation at a time and write each answer down, rather than doing it all in one go on the calculator.';
  // the line of working, said the way a teacher reads it aloud
  const spoken = t => String(t).replace(/([A-Z][a-z]?)=([A-Z])/g, '$1 double bond $2').replace(/([A-Z][a-z]?)≡([A-Z])/g, '$1 triple bond $2')
    .replace(/\[([^\]–\-\s]{1,14})\]/g, ' the concentration of $1 ').replace(/\)²|²(?![⁺⁻])/g, m => m[0] === ')' ? ') squared' : ' squared').replace(/\)³|³(?![⁺⁻])/g, m => m[0] === ')' ? ') cubed' : ' cubed')
    .replace(/\s\+\s/g, ' plus ').replace(/\s\/\s|(?<=[\d)])\/(?=[\d(])/g, ' divided by ').replace(/\s+/g, ' ').trim();
  const find = t => { for (const d of IDEAS) if (d[1].test(t)) return d; return null; };
  // turn a calc into: plan, one scene per line, (then the caller keeps the original as a recap)
  function expand(x, ch) {
    const steps = x.steps || [], N = steps.length; if (N < 2) return [];
    const ideas = steps.map(st => find(st)), names = [];
    ideas.forEach(d => { if (d && !names.includes(d[0])) names.push(d[0]); });
    const out = [];
    const plan = ['Let’s slow right down and do this one line at a time.'];
    if (names.length) plan.push(`The route has ${N} steps, and it chains together ${names.length === 1 ? 'one idea' : names.length + ' ideas'}: ${names.join(', then ')}.`, 'Each idea is something you have met before, so notice how every step leans on the one before it.');
    else plan.push(`There are ${N} steps. Read the question again and ask yourself two things: what am I given, and what am I asked to find?`);
    out.push({ k: 'plan', ch, h: x.h, q: x.q, names, N, n: plan.join(' '), parts: plan, min: 6 });
    const used = new Set();
    steps.forEach((st, i) => {
      const d = ideas[i], line = spoken(st).replace(/^\s*=\s*/, 'which gives ').replace(/^(Step \d+|\d+)[:.]\s*/, ''), parts = [`Step ${i + 1} of ${N}.`, (i === N - 1 ? 'The answer: ' : '') + line + (/[.!?]$/.test(line) ? '' : '.')];
      let why = '', link = '', tag = '';
      if (d && !used.has(d[0])) { used.add(d[0]); parts.push(d[2], d[3]); why = d[2]; link = d[3]; tag = d[0]; }
      else if (d) { parts.push(`${SAME} ${d[0].toLowerCase()}.`); tag = d[0]; why = d[2].split('. ')[0] + '.'; }
      else if (/^\s*=/.test(st)) { parts.push(ARITH); why = ARITH; }
      else if (i === 0) { parts.push(FIRST); why = FIRST; }
      else if (i < N - 1) { parts.push(MIDDLE); why = MIDDLE; }
      if (i === N - 1) { parts.push(LAST); if (!why) why = LAST; }
      else parts.push(PAUSE);
      out.push({ k: 'step', ch, h: x.h, q: x.q, steps, i, N, why, link, tag, n: parts.join(' '), parts, min: 7 });
    });
    return out;
  }
  window.VLSteps = { expand, IDEAS };
})();
