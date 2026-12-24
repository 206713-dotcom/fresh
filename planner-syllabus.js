/* Fresh Planner · the syllabus behind each subject's topic list (revision-data.js), for the "What is in your mocks?"
   setup question (planner-start.js). Topics are numbered as in revision-data.js. A subject can have:
     groups   [[first topic number, 'Syllabus section'], ...]   headings over the topic list
     subs     { topic number: ['Part of the topic', ...] }      the parts of a topic, from the Cambridge syllabus
     off      what is NOT in the GIS Year 11 mocks (January 2027): a topic number, or 'topic.part' for one part.
              Everything else starts ticked. Students check the list and change it themselves.
     papersOff  paper numbers not sat in the GIS mocks
   Saved with the Revision schedule's topic ratings: a part left out is 'subject:topic.part' rated 4 (not in my mocks). */
(function () {
  'use strict';
  const PRACTICAL = 'Practical work';
  // the five topic areas of the Cambridge foreign language syllabuses (French, Spanish, Mandarin, Malay)
  const language = { groups: [[0, 'Topic areas'], [5, 'Language'], [7, 'Skills']], subs: {
    0: ['Time expressions', 'Food and drink', 'The human body and health', 'Travel and transport'],
    1: ['Self, family and friends', 'In the home', 'Colours, clothes and accessories', 'Leisure time'],
    2: ['People and places', 'The natural world, the environment and the weather', 'Communications and technology', 'The built environment', 'Measurements and materials'],
    3: ['Education', 'Work'],
    4: ['Countries, nationalities and languages', 'Culture, customs, faiths and celebrations'] } };
  const S = {
    maths: { groups: [[0, 'Number'], [8, 'Algebra and graphs'], [20, 'Coordinate geometry'], [21, 'Geometry'], [25, 'Mensuration'], [27, 'Trigonometry'], [31, 'Transformations and vectors'], [33, 'Probability'], [35, 'Statistics']] },
    addmaths: { off: [10, 13, 16] },
    english: { groups: [[0, 'Paper 1: reading'], [4, 'Paper 2: writing']] },
    // Literature: each set poem (Volume 1) and each Hullabaloo chapter is a part, so a student can leave out the ones not
    // studied yet; the Planner's sessions then go round only those left in (planner-links.js `part`, planner-go.js)
    literature: { groups: [[0, 'Poetry'], [2, 'Prose'], [4, 'Drama'], [6, 'Skills']], off: [4, 5, 7], papersOff: [1], subs: {
      0: ['Song: Love Armed', 'A Different History', 'The Chimney-Sweeper', 'Where I Come From', 'Report to Wordsworth', 'Lament', 'The Cockroach', 'Follower', 'Storyteller', 'Before the Sun', 'A Married State', 'from An Essay on Man', 'Carpet-weavers, Morocco', 'Sonnet 18', 'Hunting Snake'],
      2: Array.from({ length: 25 }, (_, i) => `Chapter ${i + 1}`),
    } },
    biology: { groups: [[21, PRACTICAL]], off: ['3.2', '15.2', '15.3', '15.4', 16, 17], subs: {
      0: ['Characteristics of living organisms', 'Classification and binomial names', 'Dichotomous keys', 'Features of the kingdoms, vertebrates and arthropods', 'Viruses'],
      1: ['Animal, plant and bacterial cells', 'Specialised cells', 'Tissues, organs and organ systems', 'Size of specimens and magnification'],
      2: ['Diffusion', 'Osmosis', 'Active transport'],
      3: ['Carbohydrates, fats and proteins', 'Food tests', 'DNA structure'],
      4: ['Enzyme action: active site and specificity', 'Effect of temperature', 'Effect of pH'],
      5: ['Photosynthesis', 'Limiting factors', 'Leaf structure', 'Mineral ions'],
      6: ['Balanced diet and deficiency diseases', 'The digestive system', 'Physical digestion: teeth, stomach and bile', 'Chemical digestion: enzymes', 'Absorption and villi'],
      7: ['Xylem and phloem', 'Water uptake', 'Transpiration', 'Translocation'],
      8: ['Circulatory systems', 'The heart and heart disease', 'Blood vessels', 'Blood'],
      9: ['Pathogens and how diseases spread', 'Body defences', 'Antibodies and active immunity', 'Vaccination', 'Passive immunity', 'Cholera'],
      10: ['Gas exchange surfaces', 'The breathing system', 'Ventilation: ribs and diaphragm', 'Effects of exercise on breathing'],
      11: ['Uses of energy', 'Aerobic respiration', 'Anaerobic respiration and oxygen debt'],
      12: ['Excretory products and organs', 'The kidney and the nephron', 'The liver: urea and deamination'],
      13: ['Nervous system and neurones', 'Reflex arcs and synapses', 'The eye', 'Hormones', 'Homeostasis: temperature and blood glucose', 'Tropic responses and auxin'],
      14: ['Drugs and medicines', 'Antibiotics and resistance'],
      15: ['Asexual and sexual reproduction', 'Sexual reproduction in plants', 'Sexual reproduction in humans: cells, organs and fertilisation', 'Pregnancy and birth', 'Puberty, sex hormones and the menstrual cycle', 'Sexually transmitted infections'],
      16: ['Chromosomes, genes and proteins', 'DNA and protein synthesis', 'Mitosis', 'Meiosis', 'Monohybrid inheritance and genetic diagrams', 'Codominance and sex linkage'],
      17: ['Continuous and discontinuous variation', 'Mutations', 'Adaptive features', 'Natural selection and evolution', 'Selective breeding'],
      18: ['Energy flow', 'Food chains, food webs and pyramids', 'Nutrient cycles: carbon and nitrogen', 'Populations'],
      19: ['Food supply and farming', 'Habitat destruction and deforestation', 'Pollution and eutrophication', 'Conservation and sustainability'],
      20: ['Biotechnology with bacteria and yeast', 'Enzymes in industry', 'Fermenters and penicillin', 'Genetic modification'],
      21: ['Food tests', 'Microscopes, drawings and magnification', 'Diffusion and osmosis investigations', 'Enzyme investigations', 'Photosynthesis and respiration investigations', 'Planning: variables, method and safety', 'Tables, graphs and evaluating results'] } },
    chemistry: { groups: [[17, PRACTICAL]], off: ['7.2', '7.3', '7.5', '11.4', '12.1', 13, '14.2'], subs: {
      0: ['Solids, liquids and gases', 'Changes of state and heating curves', 'Diffusion'],
      1: ['Elements, compounds and mixtures', 'Atomic structure and the Periodic Table', 'Isotopes', 'Ions and ionic bonds', 'Simple molecules and covalent bonds', 'Giant covalent structures', 'Metallic bonding'],
      2: ['Formulae', 'Word, symbol and ionic equations', 'Relative atomic and molecular mass'],
      3: ['The mole and the Avogadro constant', 'Reacting masses and limiting reactants', 'Gas volumes', 'Concentration and titration calculations', 'Empirical and molecular formulae', 'Percentage yield and purity'],
      4: ['Electrolysis of molten and aqueous compounds', 'Half-equations', 'Electroplating', 'Hydrogen–oxygen fuel cells'],
      5: ['Exothermic and endothermic reactions', 'Reaction pathway diagrams and activation energy', 'Bond energy calculations'],
      6: ['Physical and chemical changes', 'Factors that change the rate', 'Collision theory', 'Measuring rates: experiments and graphs', 'Catalysts'],
      7: ['Reversible reactions and hydrated salts', 'Equilibrium and changing conditions', 'The Haber process', 'The Contact process', 'Redox: oxygen and electron transfer', 'Redox part 2: oxidation numbers, oxidising and reducing agents'],
      8: ['Acids and alkalis: properties and pH', 'Strong and weak acids', 'Reactions of acids', 'Oxides: acidic, basic and amphoteric'],
      9: ['Soluble salts from an excess of base or carbonate', 'Soluble salts by titration', 'Insoluble salts by precipitation', 'Solubility rules and water of crystallisation'],
      10: ['Arrangement of elements and trends', 'Group I: alkali metals', 'Group VII: halogens', 'Transition elements', 'Noble gases'],
      11: ['Properties of metals', 'Uses of metals', 'Alloys', 'The reactivity series', 'Corrosion: rusting, barrier methods and sacrificial protection'],
      12: ['Extraction and the reactivity series', 'Iron: the blast furnace', 'Aluminium: electrolysis of bauxite'],
      13: ['Water: tests, purity and treatment', 'Fertilisers', 'Air quality: pollutants and their sources', 'Climate change: greenhouse gases'],
      14: ['Formulae, functional groups and naming', 'Homologous series and isomers', 'Fuels: fossil fuels and fractional distillation of petroleum', 'Alkanes', 'Alkenes and cracking'],
      15: ['Alcohols', 'Carboxylic acids and esters', 'Addition polymers and plastics', 'Condensation polymers and proteins'],
      16: ['Apparatus and experimental design', 'Acid–base titrations', 'Chromatography', 'Separation and purification', 'Tests for ions and gases'],
      17: ['Titrations', 'Rates of reaction experiments', 'Energy change experiments', 'Preparing and testing salts', 'Planning an investigation', 'Tables, graphs and sources of error'] } },
    physics: { groups: [[0, '1 Motion, forces and energy'], [7, '2 Thermal physics'], [10, '3 Waves'], [14, '4 Electricity and magnetism'], [19, '5 Nuclear physics'], [21, '6 Space physics'], [23, PRACTICAL]], off: [7, 8, 9, 19, 20, 21, 22], subs: {
      0: ['Measuring length, volume and time', 'Scalars and vectors'],
      1: ['Speed, velocity and acceleration', 'Distance–time and speed–time graphs', 'Free fall and terminal velocity'],
      2: ['Mass and weight', 'Density'],
      3: ['Resultant forces and Newton’s laws', 'Friction and circular motion', 'Springs and Hooke’s law', 'Moments and equilibrium', 'Centre of gravity'],
      4: ['Momentum and impulse', 'Conservation of momentum'],
      5: ['Energy stores and transfers', 'Kinetic and gravitational potential energy', 'Work and power', 'Efficiency', 'Energy resources'],
      6: ['Pressure on surfaces', 'Pressure in liquids'],
      7: ['States of matter', 'Particle model and Brownian motion', 'Gases and absolute temperature', 'Pressure and volume of a gas'],
      8: ['Thermal expansion', 'Specific heat capacity', 'Melting, boiling and evaporation'],
      9: ['Conduction', 'Convection', 'Radiation', 'Uses and consequences'],
      10: ['Transverse and longitudinal waves', 'The wave equation', 'Reflection, refraction and diffraction'],
      11: ['Reflection', 'Refraction and refractive index', 'Total internal reflection', 'Lenses', 'Dispersion'],
      12: ['Regions, uses and dangers', 'Communication: analogue and digital signals'],
      13: ['Making and measuring sound', 'Pitch, loudness and echoes', 'Ultrasound'],
      14: ['Magnets and magnetic fields', 'Electromagnets'],
      15: ['Charge and electric fields', 'Current', 'Voltage: e.m.f. and potential difference', 'Resistance', 'Electrical energy and power'],
      16: ['Circuit diagrams and components', 'Series and parallel circuits', 'Potential dividers, thermistors and LDRs'],
      17: ['Hazards, fuses and circuit breakers', 'Earthing and double insulation'],
      18: ['Electromagnetic induction', 'The a.c. generator', 'Magnetic effect of a current', 'Force on a current-carrying conductor', 'The d.c. motor', 'Transformers'],
      19: ['The atom and the nucleus', 'Isotopes, fission and fusion'],
      20: ['Detecting radiation and background radiation', 'Alpha, beta and gamma', 'Radioactive decay and half-life', 'Safety'],
      21: ['The Earth, the Moon and the seasons', 'The Solar System and orbits'],
      22: ['The Sun as a star', 'The life cycle of stars', 'The Universe, redshift and the Big Bang'],
      23: ['Measuring length, time, mass and volume', 'Springs, pendulums and moments', 'Cooling and specific heat capacity', 'Light: reflection, refraction and lenses', 'Circuits: current, voltage and resistance', 'Planning, tables, graphs and evaluation'] } },
    cs: { groups: [[0, 'Paper 1: computer systems'], [8, 'Paper 2: algorithms, programming and logic']] },
    dt: { groups: [[0, 'Product design'], [10, 'Resistant materials'], [24, PRACTICAL], [25, 'Resistant materials: properties']] },
    // Geography: topics 0–22 are the old syllabus (gone in revision-data.js); their GIS list is kept for saved plans.
    // 2027–2029 topics: the January 2027 mocks leave out ecosystems, economies and resource provision (Linze, December 2026).
    geography: { groups: [[23, 'Paper 1: physical geography'], [28, 'Paper 2: human geography'], [33, 'Paper 4 and skills']], off: [10, 11, 13, 14, 15, 16, 17, 18, 25, 31, 32], subs: {
      23: ['Rivers and drainage basins', 'River landforms', 'Flooding and pollution'],
      24: ['Coastal processes', 'Coastal landforms', 'Erosion, storms, reefs and mangroves'],
      25: ['The Antarctic ecosystem', 'Threats to the Antarctic', 'The tropical rainforest ecosystem', 'Threats to tropical rainforests'],
      26: ['Where earthquakes and volcanoes happen', 'Processes and features', 'Impacts of tectonic hazards', 'Managing the impacts'],
      27: ['Natural and human causes', 'Impacts', 'Responses'],
      28: ['Population growth and decline', 'Population structures', 'International migration'],
      29: ['Where people live', 'Opportunities and challenges of urbanisation', 'Managing urban growth'],
      30: ['Measuring development', 'Uneven development', 'Achieving sustainable development'],
      31: ['Changing employment structures', 'Globalisation and transnational corporations', 'Tourism'],
      32: ['How food is produced', 'Global food supply and demand', 'The challenges of food supply', 'How energy is produced', 'Global energy supply and demand', 'The impacts of energy production'],
      33: ['The route to enquiry', 'Collecting data', 'Presenting, analysing and concluding'],
      34: ['Maps', 'Graphs and numbers', 'Images, texts and GIS', 'Command words'],
      0: ['Population growth, over-population and under-population', 'Birth rate, death rate and natural change', 'Population policies'],
      1: ['Types and causes of migration', 'Impacts of migration'],
      2: ['Population pyramids', 'Ageing and youthful populations'],
      4: ['Settlement patterns, sites and growth', 'Settlement hierarchy and services'],
      5: ['Land use zones', 'Urban problems and solutions'],
      6: ['Rapid urban growth and squatter settlements', 'Managing urban growth'],
      7: ['Plate boundaries', 'Earthquakes: causes, effects and responses', 'Volcanoes: hazards and opportunities'],
      8: ['Drainage basins and river processes', 'River landforms', 'Flooding and river management'],
      9: ['Waves and coastal processes', 'Coastal landforms', 'Coral reefs and mangroves', 'Coastal hazards and management'],
      10: ['Measuring the weather', 'Weather data and graphs'],
      11: ['Equatorial climate and tropical rainforest', 'Hot desert climate and ecosystems', 'Deforestation'],
      12: ['Indicators of development and the HDI', 'Inequalities between and within countries', 'Globalisation and transnational companies'],
      22: ['Causes: natural and human', 'Effects on people and the environment', 'Responses: mitigation and adaptation'] } },
    history: { groups: [[0, 'Core content: the 20th century'], [6, 'Depth study: Germany, 1918–45'], [10, 'Skills']] },
    economics: { groups: [[0, '1 The basic economic problem'], [1, '2 The allocation of resources'], [4, '3 Microeconomic decision makers'], [8, '4 Government and the macroeconomy'], [12, '5 Economic development'], [13, '6 International trade and globalisation']], off: [12, 14], subs: {
      12: ['Living standards', 'Poverty', 'Population', 'Differences in development between countries'],
      13: ['Specialisation and free trade', 'Globalisation and trade restrictions'],
      14: ['Foreign exchange rates', 'Current account of the balance of payments'] } },
    business: { groups: [[0, '1 Understanding business activity'], [3, '2 People in business'], [7, '3 Marketing'], [10, '4 Operations management'], [13, '5 Financial information and decisions'], [17, '6 External influences on business activity']], off: [17, 18, 19], subs: {
      5: ['Recruitment: the stages, internal and external', 'Selection, interviews and employment contracts', 'Legal controls over employment', 'Induction, on-the-job and off-the-job training'] } },   // the HR lesson on the Business site (2.1)
    sociology: { groups: [[0, 'Paper 1'], [3, 'Paper 2'], [6, 'Extension']], off: [6] },   // Media is not examined at IGCSE (the Fresh site says so)
    pe: { groups: [[0, 'Paper 1'], [7, 'Paper 2'], [11, 'Both papers'], [12, PRACTICAL]], subs: {   // AQA 8582, the topics of the Fresh PE site
      0: ['The skeletal system', 'Joints and movement'],
      2: ['The cardiovascular system', 'The respiratory system'],
      3: ['Aerobic and anaerobic exercise', 'Short- and long-term effects of exercise'],
      4: ['Lever systems', 'Planes and axes of movement'],
      5: ['Health, fitness and the components of fitness', 'Fitness testing'],
      6: ['Principles and methods of training', 'Optimising training, injury, warm up and cool down'],
      7: ['Skill classification', 'Goal setting and SMART targets', 'Information processing, guidance and feedback'],
      9: ['Engagement patterns of social groups', 'Commercialisation of sport', 'Ethical and socio-cultural issues'],
      10: ['Physical, emotional and social health', 'Diet, nutrition and hydration'] } },
    music: { groups: [[0, 'Listening'], [7, PRACTICAL]] },
    coordsci: { groups: [[0, 'Biology'], [19, 'Chemistry'], [31, 'Physics'], [37, PRACTICAL]], subs: {   // the topics and parts of the Fresh Co-ordinated Sciences site
      1: ['Cell structure', 'Size of specimens'],
      2: ['Diffusion', 'Osmosis', 'Active transport'],
      5: ['Photosynthesis', 'Leaf structure'],
      6: ['Diet', 'Digestive system', 'Digestion'],
      7: ['Xylem and phloem', 'Water uptake', 'Transpiration', 'Translocation'],
      8: ['Circulatory systems', 'Heart', 'Blood vessels', 'Blood'],
      12: ['Coordination and response', 'Hormones', 'Homeostasis'],
      14: ['Asexual reproduction', 'Sexual reproduction', 'Sexual reproduction in plants', 'Sexual reproduction in humans', 'Sexually transmitted infections'],
      15: ['Chromosomes and genes', 'Cell division', 'Monohybrid inheritance'],
      16: ['Variation', 'Selection'],
      17: ['Energy flow', 'Food chains and food webs', 'Carbon cycle'],
      18: ['Habitat destruction', 'Conservation'],
      19: ['Solids, liquids and gases', 'Diffusion'],
      20: ['Elements, compounds and mixtures', 'Atomic structure and the Periodic Table', 'Isotopes', 'Ions and ionic bonds', 'Simple molecules and covalent bonds', 'Giant covalent structures', 'Metallic bonding'],
      21: ['Formulas and equations', 'Relative masses of atoms and molecules', 'The mole and the Avogadro constant'],
      22: ['Electrolysis', 'Hydrogen–oxygen fuel cells'],
      24: ['Physical and chemical changes', 'Rate of reaction', 'Redox'],
      25: ['The characteristic properties of acids and bases', 'Oxides', 'Preparation of salts'],
      26: ['Arrangement of elements', 'Group I properties', 'Group VII properties', 'Transition elements', 'Noble gases'],
      27: ['Properties of metals', 'Uses of metals', 'Alloys and their properties', 'Reactivity series', 'Corrosion of metals', 'Extraction of metals'],
      28: ['Water', 'Air quality and climate'],
      29: ['Formulas and terminology', 'Naming organic compounds', 'Fuels', 'Alkanes', 'Alkenes', 'Alcohols', 'Polymers'],
      30: ['Experimental design', 'Acid–base titrations', 'Chromatography', 'Separation and purification', 'Identification of ions and gases'],
      31: ['Physical quantities and measurement techniques', 'Motion', 'Mass and weight', 'Density', 'Forces', 'Energy, work and power', 'Pressure'],
      32: ['Kinetic particle model of matter', 'Thermal properties and temperature', 'Transfer of thermal energy'],
      33: ['General properties of waves', 'Light', 'Electromagnetic spectrum', 'Sound'],
      34: ['Simple phenomena of magnetism', 'Electrical quantities', 'Electrical circuits', 'Electrical safety', 'Electromagnetic effects'],
      35: ['The nucleus', 'Radioactivity'],
      36: ['The Solar System', 'Stars and the Universe'],
      37: ['Biology practicals', 'Chemistry practicals', 'Physics practicals', 'Planning, tables, graphs and evaluation'] } },
    esl: { groups: [[0, 'Reading and writing'], [4, 'Listening and speaking'], [7, 'Language']] },
    french: language, spanish: language, mandarin: language, malay: language,
    chinese2: { groups: [[0, 'Topic areas'], [4, 'Reading and writing'], [8, 'Listening and speaking'], [10, 'Language']] },
    drama: { groups: [[0, 'Written exam'], [7, PRACTICAL]] },
    art: { groups: [[0, 'Skills'], [6, PRACTICAL]] },
    photography: { groups: [[0, 'Skills'], [7, PRACTICAL]] },
    ict: { groups: [[0, 'Paper 1: theory'], [10, 'Papers 2 and 3: practical tests']] },
    gp: { groups: [[0, 'Written exam'], [6, 'Coursework']] },
  };

  const subs = (sid, i) => ((S[sid] || {}).subs || {})[i] || [];
  // what the GIS mock list leaves out of a subject: ids of whole topics ('biology:16') and of parts ('biology:15.2')
  function off(sid) {
    const out = new Set(), byTopic = {};
    ((S[sid] || {}).off || []).forEach((x) => {
      if (typeof x === 'number') { out.add(`${sid}:${x}`); subs(sid, x).forEach((_, j) => out.add(`${sid}:${x}.${j}`)); }
      else { out.add(`${sid}:${x}`); const i = x.split('.')[0]; byTopic[i] = (byTopic[i] || 0) + 1; }
    });
    Object.entries(byTopic).forEach(([i, n]) => { if (n >= subs(sid, i).length) out.add(`${sid}:${i}`); });   // every part left out: the whole topic is
    return [...out];
  }
  // the parts of a topic a student left out (map: the saved ratings of the subject, 4 is "not in my mocks")
  function left(map, tid) {
    const [sid, i] = String(tid).split(':'), m = map && typeof map === 'object' ? map : {};
    return subs(sid, i).filter((_, j) => +m[`${tid}.${j}`] === 4);
  }
  const api = { data: S, list: 'GIS Year 11 mock list', subs, off, left };
  if (typeof module !== 'undefined') module.exports = api; else window.FreshSyllabus = api;
})();
