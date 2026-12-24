// Cambridge IGCSE Co-ordinated Sciences (Double Award) 0654, syllabus for 2025–2027: Biology B1–B19
// Original study content. Core outcomes in objectives, Supplement (Extended) outcomes in supplement; sup: true marks Supplement notes and questions.

export const BIO = [
  {
    id: 'B1', strand: 'bio', emoji: '🌱',
    title: 'Characteristics of living organisms',
    subtitle: 'The seven life processes: MRS GREN',
    summary: 'Every living thing carries out the same seven processes: movement, respiration, sensitivity, growth, reproduction, excretion and nutrition. Cambridge expects you to define each one in exact wording, and to use the definitions to decide whether something is alive.',
    subtopics: [
      {
        id: 'B1.1', title: 'Characteristics of living organisms',
        objectives: [
          'Describe the characteristics of living organisms by defining movement as an action by an organism or part of an organism causing a change of position or place',
          'Define respiration as the chemical reactions in cells that break down nutrient molecules and release energy for metabolism',
          'Define sensitivity as the ability to detect and respond to changes in the internal or external environment',
          'Define growth as a permanent increase in size and dry mass',
          'Define reproduction as the processes that make more of the same kind of organism',
          'Define excretion as the removal of waste products of metabolism and substances in excess of requirements',
          'Define nutrition as the taking in of materials for energy, growth and development'
        ],
        supplement: [],
        notes: [
          {
            h: 'Seven processes, one memory aid',
            body: 'All living organisms, from bacteria to blue whales, carry out **seven characteristic processes**. A quick way to remember them is **MRS GREN**: Movement, Respiration, Sensitivity, Growth, Reproduction, Excretion, Nutrition.\n\nA thing is only classed as living if it shows **all seven** at some point in its life. A car moves, "takes in" fuel and gives out waste gases, but it does not grow or reproduce, so it is not alive. A seed can sit for years doing very little, but when it germinates it shows every process, so it is alive.\n\nIn the exam you must use the **exact Cambridge definitions** below. Marks are often lost for vague wording such as "growth is getting bigger".',
            table: { head: ['Process', 'Cambridge definition'], rows: [
              ['Movement', 'An action by an organism or part of an organism causing a change of position or place'],
              ['Respiration', 'The chemical reactions in cells that break down nutrient molecules and release energy for metabolism'],
              ['Sensitivity', 'The ability to detect and respond to changes in the internal or external environment'],
              ['Growth', 'A permanent increase in size and dry mass'],
              ['Reproduction', 'The processes that make more of the same kind of organism'],
              ['Excretion', 'The removal of waste products of metabolism and substances in excess of requirements'],
              ['Nutrition', 'The taking in of materials for energy, growth and development']
            ] }
          },
          {
            h: 'Movement and sensitivity',
            body: '**Movement** does not have to mean walking or swimming. The definition says "an organism **or part of an organism**". A plant is not able to walk, but its leaves turn towards light, its flowers open and close, and its roots grow down. Inside cells, cytoplasm streams around. All of these count as movement.\n\n**Sensitivity** has two parts: **detecting** a change and **responding** to it. The change (a **stimulus**) can be outside the body (external), such as light, sound or temperature, or inside it (internal), such as blood glucose concentration. A sunflower turning to face the Sun and you pulling your hand away from a hot pan are both sensitivity.'
          },
          {
            h: 'Respiration is not breathing',
            body: '**Respiration** is a set of **chemical reactions inside cells**. It breaks down nutrient molecules (mainly glucose) and **releases energy** for metabolism. Every living cell respires all the time, including plant cells, day and night.\n\n**Breathing** (ventilation) is just the movement of air into and out of the lungs. It supplies oxygen for respiration and removes carbon dioxide, but it is not respiration. Plants respire but do not breathe.\n\nNote the word **release**. Energy is never "made" or "produced" in respiration. It is released from the chemical energy stored in glucose.'
          },
          {
            h: 'Growth, reproduction, excretion and nutrition',
            body: '- **Growth** is a **permanent** increase in size and **dry mass**. A plant that takes up water and swells has gained mass, but if it dries out it loses it again, so water uptake alone is not growth. Measuring **dry mass** (after removing all water) shows real growth: more cells and more cell material.\n- **Reproduction** makes more of the same kind of organism. It can be **sexual** (two parents, gametes) or **asexual** (one parent).\n- **Excretion** removes **waste products of metabolism** (made by chemical reactions in cells), such as carbon dioxide from respiration and urea from breaking down excess amino acids. It also removes **substances in excess** of requirements, such as extra water and salts.\n- **Nutrition** is taking in materials for energy, growth and development. Plants make their own organic food by photosynthesis; animals take in food that other organisms made.'
          },
          {
            h: 'Excretion versus egestion',
            body: 'This is the most common trap in the topic.\n\n- **Excretion** = removal of substances that were **made inside cells** by metabolism (CO₂, urea) or are in excess.\n- **Egestion** = removal of **undigested food** as faeces. That food never entered the body’s cells; it only passed through the gut.\n\nSo producing faeces is egestion, not excretion. Breathing out carbon dioxide and passing urea in urine are excretion.'
          }
        ],
        keyTerms: [
          ['Movement', 'An action by an organism or part of an organism causing a change of position or place.'],
          ['Respiration', 'The chemical reactions in cells that break down nutrient molecules and release energy for metabolism.'],
          ['Sensitivity', 'The ability to detect and respond to changes in the internal or external environment.'],
          ['Growth', 'A permanent increase in size and dry mass.'],
          ['Reproduction', 'The processes that make more of the same kind of organism.'],
          ['Excretion', 'The removal of waste products of metabolism and substances in excess of requirements.'],
          ['Nutrition', 'The taking in of materials for energy, growth and development.'],
          ['Metabolism', 'All the chemical reactions that take place in a living organism.']
        ],
        worked: [
          {
            q: 'A car moves, takes in fuel and oxygen, gives out carbon dioxide and responds to the driver. Use the characteristics of living organisms to explain why it is not alive. (3 marks)',
            steps: [
              'Start from the rule: a living organism shows all seven characteristics (MRS GREN).',
              'Find the ones the car does not show: it does not grow (no permanent increase in dry mass) and it does not reproduce.',
              'Check the ones it seems to show: the fuel burns in an engine, not in cells, so this is not respiration; it does not detect changes itself, so it does not show sensitivity.',
              'Write each point as "it does not ... because ..." so every missing characteristic earns its mark.'
            ],
            answer: 'It is not alive because it does not grow (no permanent increase in size and dry mass), it does not reproduce, and the reactions that release energy happen in an engine, not in cells, so it does not respire.'
          }
        ],
        mistakes: [
          'Writing "growth is getting bigger". Cambridge wants "a permanent increase in size and dry mass": the words permanent and dry mass both earn credit.',
          'Calling the removal of faeces excretion. Faeces are undigested food, so that is egestion.',
          'Saying respiration "produces" or "makes" energy. Energy is released, never made.',
          'Thinking plants cannot move or are not sensitive. Plant parts move (e.g. leaves turning to light) and plants respond to stimuli.'
        ],
        examTips: [
          'Learn the seven definitions word for word. They are short and often worth one mark each.',
          'If asked whether something is living, check it against all seven processes, and name a process that is missing for a non-living thing.',
          'For sensitivity, include both halves: "detect" and "respond to changes" in the environment.'
        ]
      }
    ],
    questions: [
      { sub: 'B1.1', q: 'Which statement is the Cambridge definition of growth?', options: ['An increase in the number of cells', 'A permanent increase in size and dry mass', 'An increase in height over time', 'An increase in fresh mass caused by water uptake'], correct: 1, hint: 'The definition has to rule out swelling with water.', why: 'Growth is a permanent increase in size and dry mass. Cell number can rise without the organism getting bigger (for example in early embryo cleavage), height is only one dimension, and water uptake can be reversed, so it is not permanent.' },
      { sub: 'B1.1', q: 'A student says "a mushroom cannot be alive because it does not move." Which response is the best correction?', options: ['Movement is not one of the characteristics of life, so a living organism does not need to move at all', 'Mushrooms are not organisms, so the characteristics of living things do not apply to them', 'Living things only need to show five of the seven characteristics, so a mushroom can skip movement', 'Movement includes parts of an organism changing position, such as growing hyphae and releasing spores'], correct: 3, hint: 'Read the movement definition carefully: who or what has to move?', why: 'Movement is "an action by an organism or part of an organism causing a change of position or place". Fungal hyphae grow through their food and spores are released. Movement is one of the seven characteristics, and living things show all seven, not five.' },
      { sub: 'B1.1', q: 'Which of these is an example of excretion?', options: ['Breathing out carbon dioxide', 'Passing faeces', 'Sweating out a splinter', 'Releasing pollen from an anther'], correct: 0, hint: 'Excretion removes waste made by reactions inside cells.', why: 'Carbon dioxide is a waste product of respiration, a metabolic reaction, so removing it is excretion. Faeces are undigested food (egestion), a splinter is a foreign object and was never made by metabolism, and releasing pollen is part of reproduction.' },
      { sub: 'B1.1', q: 'Which process is described as "the chemical reactions in cells that break down nutrient molecules and release energy for metabolism"?', options: ['Nutrition', 'Breathing', 'Respiration', 'Digestion'], correct: 2, hint: 'It happens inside every cell, all the time.', why: 'This is the definition of respiration. Breathing only moves air in and out of lungs; digestion breaks down food in the gut but does not release energy for metabolism; nutrition is taking in materials.' },
      { sub: 'B1.1', q: 'A potato chip is placed in water and its mass increases by 8%. Why is this NOT growth?', options: ['Potatoes are not alive once they are cut, so their cells cannot grow at all', 'The mass increase is due to water and is not a permanent increase in dry mass', 'Growth can only happen in animals, as plant tissues cannot increase in size', 'The chip got bigger only in length, and growth must be an increase in all directions'], correct: 1, hint: 'Which two words in the growth definition are missing here?', why: 'The extra mass is water taken in by osmosis. If the chip dried out it would lose this mass, so it is not a permanent increase in dry mass. Potato cells are living, and plants do grow, so the other options are false.' },
      { sub: 'B1.1', q: 'Which is an example of sensitivity?', options: ['A plant shoot bending towards a window', 'A seed taking in water from damp soil', 'A cell dividing into two identical cells', 'A leaf losing water vapour on a hot day'], correct: 0, hint: 'Sensitivity needs a stimulus and a response.', why: 'The shoot detects light from one side (stimulus) and responds by growing towards it, which is sensitivity. Water uptake and water loss are physical processes, not responses to a detected change, and cell division is part of growth.' },
      { sub: 'B1.1', q: 'Urea is made in the liver from excess amino acids and removed in urine. Which characteristic does removing urea show?', options: ['Egestion', 'Nutrition', 'Respiration', 'Excretion'], correct: 3, hint: 'Urea is a waste product made by a chemical reaction in cells.', why: 'Urea is a waste product of metabolism, so its removal is excretion. Egestion is the removal of undigested food; it is not even one of the seven characteristics. Nutrition and respiration do not remove waste.' },
      { sub: 'B1.1', q: 'A scientist wants to show that a seedling has grown over 2 weeks. Which measurement is most valid?', options: ['Fresh mass of one seedling at the start and end', 'Number of leaves', 'Dry mass of samples of seedlings at the start and end', 'Volume of water the seedling absorbed'], correct: 2, hint: 'Water content can change from hour to hour.', why: 'Dry mass removes the varying water content, so it measures the permanent increase in cell material. Fresh mass changes with how much water the plant holds. Leaf number ignores leaf size, and water absorbed is not growth at all.' },
      { sub: 'B1.1', q: 'Which characteristic is carried out by every living cell all of the time?', options: ['Reproduction', 'Respiration', 'Movement', 'Growth'], correct: 1, hint: 'Which process releases the energy every cell needs?', why: 'Every living cell respires continuously, day and night, to release energy for metabolism. Cells only reproduce (divide) and grow at certain times, and not every cell moves.' },
      { sub: 'B1.1', q: 'A fire can spread (move), use oxygen, release carbon dioxide and get bigger. Which characteristic shows most clearly that it is NOT alive?', options: ['It has no cells, so it cannot carry out respiration (chemical reactions in cells)', 'It uses oxygen from the air as it burns and spreads', 'It releases carbon dioxide and water vapour into the air as it burns', 'It gets bigger as it spreads, using up more and more fuel'], correct: 0, hint: 'Look for the characteristic it only seems to show.', why: 'Respiration is defined as chemical reactions in cells, and a fire has no cells, so it has no metabolism at all. Using oxygen, releasing CO₂ and getting bigger are features it seems to share with living things, so they cannot show it is non-living. (Its "growth" is not a permanent increase in dry mass of cells either.)' },
      { sub: 'B1.1', q: 'Which definition of nutrition is correct?', options: ['Breaking down food into small soluble molecules', 'Absorbing digested food into the blood', 'Making glucose from carbon dioxide and water', 'The taking in of materials for energy, growth and development'], correct: 3, hint: 'It must work for both plants and animals.', why: 'Nutrition is the taking in of materials for energy, growth and development. Breaking down food is digestion and absorbing food is absorption, which only apply to animals. Making glucose is photosynthesis, which only plants do.' },
      { sub: 'B1.1', q: 'A plant shoot bends towards a window. Which two characteristics of living organisms does this show?', options: ['Sensitivity and movement', 'Excretion and growth', 'Nutrition and reproduction', 'Respiration and excretion'], correct: 0, hint: 'It detects something, and part of it changes position.', why: 'The shoot detects the direction of light (sensitivity) and part of the plant changes position (movement). The bending itself is not excretion, nutrition or reproduction.' },
      { sub: 'B1.1', q: 'Which of these is NOT excretion?', options: ['Removing carbon dioxide made in respiration', 'Removing urea made from excess amino acids', 'Removing undigested fibre from the gut', 'Removing excess water and salts in urine'], correct: 2, hint: 'Excretion removes what metabolism made, or what is in excess.', why: 'Undigested fibre was never inside body cells or made by metabolism; removing it is egestion. Carbon dioxide and urea are waste products of metabolism, and excess water and salts are substances in excess of requirements.' },
      { sub: 'B1.1', q: 'Why is dry mass used rather than fresh mass to measure growth?', options: ['Dry mass is easier to measure on a balance', 'Fresh mass includes water, which can rise and fall from day to day', 'Dry mass includes the water stored in vacuoles', 'Fresh mass cannot be measured for plants'], correct: 1, hint: 'Which part of fresh mass is not permanent?', why: 'Water content changes with the conditions (a plant can wilt and recover), so a rise in fresh mass may not be permanent. Dry mass only rises when new cell material is made. Dry mass is the mass with the water removed.' },
      { sub: 'B1.1', q: 'Which statement about respiration is correct?', options: ['It is the same as breathing', 'It only happens in animals', 'It only happens when an organism is moving', 'It happens in all living cells and releases energy'], correct: 3, hint: 'Think of the definition: chemical reactions in cells.', why: 'Respiration is the chemical reactions in cells that break down nutrient molecules and release energy for metabolism. It goes on in every living cell, plant or animal, all the time. Breathing is just the movement of air in and out of the lungs.' },
      { sub: 'B1.1', q: 'A crystal in a salt solution gets bigger over several days. Why is it not alive?', options: ['It gets bigger only by adding material to its outside', 'It does not need light', 'It is too small to be seen', 'It grows too slowly'], correct: 0, hint: 'Getting bigger is only one of the seven characteristics.', why: 'The crystal shows none of the other characteristics: it does not respire, respond to its surroundings, reproduce, excrete or take in nutrients. Its size increase comes from more salt being added to its surface, not from the organism making new material. Light and speed of growth are not tests of life.' },
      { sub: 'B1.1', q: 'Which is an example of nutrition in a plant?', options: ['Losing water vapour from the leaves', 'Absorbing nitrate ions from the soil to make proteins', 'Opening a flower in the morning', 'Releasing oxygen made in photosynthesis'], correct: 1, hint: 'Nutrition is taking in materials for energy, growth and development.', why: 'Nitrate ions are taken in and used to make amino acids and proteins for growth, so this is nutrition. Losing water vapour is transpiration, opening a flower is a response (sensitivity and movement), and releasing oxygen removes a waste product of photosynthesis.' }
    ],
    written: [
      { sub: 'B1.1', q: 'State the meaning of the terms (a) excretion and (b) sensitivity.', marks: 4, markScheme: ['Excretion: removal (from the organism)', 'of waste products of metabolism / toxic materials made by cells', 'and substances in excess of requirements', 'Sensitivity: ability to detect / sense changes in the (internal or external) environment', 'and respond to them'], model: '(a) Excretion is the removal of waste products of metabolism and substances in excess of requirements. (b) Sensitivity is the ability to detect and respond to changes in the internal or external environment.' },
      { sub: 'B1.1', q: 'A pea seed is soaked in water for 24 hours. Its mass increases from 0.20 g to 0.38 g. A student claims the seed has grown. Explain why the student is not correct.', marks: 3, markScheme: ['Growth is a permanent increase in size and dry mass', 'Increase is due to (absorption of) water / imbibition / osmosis', 'Not permanent / water could be lost again', 'Dry mass has not increased / no new cell material or cells made'] },
      { sub: 'B1.1', q: 'Robots can move, detect light and use electrical energy. Using the characteristics of living organisms, explain why a robot is not a living organism.', marks: 3, markScheme: ['Does not respire / does not carry out chemical reactions in cells to release energy', 'Does not grow (permanent increase in dry mass)', 'Does not reproduce / make more of the same kind of organism', 'Does not excrete waste products of metabolism', 'Living organisms must show all seven characteristics'] },
      { sub: 'B1.1', q: 'A student says that respiration and breathing are the same thing. Explain why the student is wrong.', marks: 3, markScheme: ['Respiration is chemical reactions in (all living) cells', 'that break down nutrient molecules / glucose and release energy (for metabolism)', 'Breathing is the movement of air into and out of the lungs / ventilation', 'Breathing supplies oxygen for (aerobic) respiration and removes carbon dioxide'], model: 'Respiration is the chemical reactions in cells that break down nutrient molecules such as glucose and release energy for metabolism. Breathing is only the movement of air into and out of the lungs; it supplies the oxygen that aerobic respiration uses and removes the carbon dioxide it makes.' },
      { sub: 'B1.1', q: 'Describe how a flowering plant shows (a) excretion and (b) reproduction.', marks: 4, markScheme: ['(a) Removes carbon dioxide made in respiration (at night) / oxygen made in photosynthesis', 'through the stomata / by diffusion', '(b) Makes seeds / new plants by sexual reproduction (pollination and fertilisation)', 'or by asexual reproduction, e.g. runners / tubers / bulbs, making more of the same kind of organism'] }
    ]
  },
  {
    id: 'B2', strand: 'bio', emoji: '🔬',
    title: 'Cells',
    subtitle: 'Plant, animal and bacterial cells, specialised cells, magnification',
    summary: 'All organisms are made of cells. This topic compares plant, animal and bacterial cells, shows how specialised cells are adapted to their jobs, and teaches the magnification formula used to work out the real size of cells you see under a microscope.',
    subtopics: [
      {
        id: 'B2.1', title: 'Cell structure',
        objectives: [
          'Describe and compare the structure of a plant cell with an animal cell: cell wall, cell membrane, nucleus, cytoplasm, chloroplasts, ribosomes, mitochondria, vacuoles',
          'Describe the structure of a bacterial cell: cell wall, cell membrane, cytoplasm, ribosomes, circular DNA, plasmids',
          'Identify these cell structures in diagrams and images of plant, animal and bacterial cells',
          'Describe the functions of these structures in plant, animal and bacterial cells',
          'State that new cells are produced by division of existing cells',
          'State the functions of specialised cells: ciliated cells, root hair cells, palisade mesophyll cells, neurones, red blood cells, sperm and egg cells',
          'Describe the meaning of the terms cell, tissue, organ, organ system and organism, using examples'
        ],
        supplement: [],
        notes: [
          {
            h: 'Animal and plant cells',
            body: 'Animal and plant cells share several structures, but plant cells have three extra ones.\n\n**Found in both:** cell membrane, nucleus, cytoplasm, mitochondria and ribosomes.\n\n**Only in plant cells:** a **cellulose cell wall**, **chloroplasts** (in green parts only, not in root cells) and a **large permanent vacuole** containing **cell sap**. Animal cells may have small temporary vacuoles, but never a large permanent one.\n\nPlant cells usually look regular and box-shaped because the cell wall holds their shape. Animal cells are irregular because only a flexible membrane surrounds them.',
            table: { head: ['Structure', 'Plant cell', 'Animal cell', 'Bacterial cell'], rows: [
              ['Cell wall', 'Yes (cellulose)', 'No', 'Yes (not cellulose)'],
              ['Cell membrane', 'Yes', 'Yes', 'Yes'],
              ['Nucleus', 'Yes', 'Yes', 'No: circular DNA loose in cytoplasm'],
              ['Cytoplasm', 'Yes', 'Yes', 'Yes'],
              ['Mitochondria', 'Yes', 'Yes', 'No'],
              ['Ribosomes', 'Yes', 'Yes', 'Yes'],
              ['Chloroplasts', 'Yes (green parts)', 'No', 'No'],
              ['Large permanent vacuole', 'Yes', 'No', 'No'],
              ['Plasmids', 'No', 'No', 'Yes']
            ] }
          },
          {
            h: 'What each structure does',
            body: '- **Cell membrane**: controls what enters and leaves the cell; it is **partially permeable**.\n- **Nucleus**: contains the genetic material (chromosomes made of DNA) and **controls the activities of the cell**.\n- **Cytoplasm**: jelly-like fluid where most **chemical reactions** happen.\n- **Mitochondria**: site of **aerobic respiration**, releasing energy.\n- **Ribosomes**: site of **protein synthesis**.\n- **Cell wall**: made of **cellulose** in plants; it is fully permeable, **strengthens** the cell, gives it **shape** and stops it bursting when it takes in water.\n- **Chloroplasts**: contain **chlorophyll**, which absorbs light for **photosynthesis**.\n- **Large permanent vacuole**: stores **cell sap** (water, sugars, salts) and keeps the cell **turgid**, which supports the plant.'
          },
          {
            h: 'Bacterial cells',
            body: 'Bacteria are single-celled and much smaller than plant or animal cells. Their structure is simpler:\n\n- **No nucleus.** Their main DNA is a single **circular DNA** loop lying free in the cytoplasm. It carries the genes that control the cell.\n- **Plasmids**: small extra rings of DNA. They often carry useful genes, for example for **antibiotic resistance**, and can be passed between bacteria.\n- **Cell wall**: present, but it is **not made of cellulose**.\n- **Cell membrane, cytoplasm and ribosomes**: same functions as in other cells. Bacterial ribosomes are smaller.\n- **No mitochondria and no chloroplasts.** Respiration happens in the cytoplasm and on the membrane.\n\nAll cells, including bacteria, are made only by the **division of existing cells**.'
          },
          {
            h: 'Specialised cells',
            body: 'In a multicellular organism, cells **specialise**: their shape and contents are adapted to one main job. You must know these six.',
            table: { head: ['Cell', 'Function', 'Key adaptation'], rows: [
              ['Ciliated cell', 'Moves mucus in the trachea and bronchi', 'Cilia (tiny hairs) beat to sweep mucus with trapped dust and pathogens up to the throat'],
              ['Root hair cell', 'Absorption of water and mineral ions', 'Long extension gives a large surface area'],
              ['Palisade mesophyll cell', 'Photosynthesis', 'Packed with chloroplasts; tall shape, near the upper surface of the leaf'],
              ['Neurone', 'Conducts electrical impulses', 'Very long fibre (axon) to carry impulses over long distances'],
              ['Red blood cell', 'Transport of oxygen', 'Contains haemoglobin; no nucleus; biconcave disc shape for large surface area'],
              ['Sperm and egg cells (gametes)', 'Reproduction', 'Sperm: flagellum to swim; egg: food store for the embryo']
            ] }
          },
          {
            h: 'Levels of organisation',
            body: 'Cells are organised into larger and larger units:\n\n- **Cell**: the basic unit of life, e.g. a palisade mesophyll cell or a muscle cell.\n- **Tissue**: a group of **similar cells** working together to perform a shared function, e.g. palisade mesophyll tissue, muscle tissue, xylem.\n- **Organ**: a structure made of **several different tissues** working together for a specific function, e.g. leaf, heart, stomach.\n- **Organ system**: a group of **organs** with related functions working together, e.g. the digestive system, the circulatory system.\n- **Organism**: a living thing made of several organ systems (or, for single-celled organisms, one cell).\n\nThe order is: cell → tissue → organ → organ system → organism.'
          }
        ],
        keyTerms: [
          ['Cell membrane', 'A partially permeable layer around a cell that controls the movement of substances in and out.'],
          ['Nucleus', 'Structure containing the genetic material (chromosomes) that controls the activities of the cell.'],
          ['Mitochondrion', 'Organelle where aerobic respiration takes place, releasing energy.'],
          ['Ribosome', 'Small structure in the cytoplasm where proteins are made (protein synthesis).'],
          ['Chloroplast', 'Organelle containing chlorophyll, where photosynthesis takes place.'],
          ['Plasmid', 'A small, circular loop of DNA found in bacteria in addition to the main circular DNA.'],
          ['Tissue', 'A group of cells with similar structures, working together to perform a shared function.'],
          ['Organ', 'A structure made of a group of tissues, working together to perform specific functions.'],
          ['Organ system', 'A group of organs with related functions, working together to perform body functions.']
        ],
        worked: [
          {
            q: 'Compare the structure of a plant palisade cell and a bacterial cell. (4 marks)',
            steps: [
              '"Compare" needs similarities and differences, each one naming both cells.',
              'Similarities: both have a cell wall, a cell membrane, cytoplasm and ribosomes.',
              'Differences: the palisade cell has a nucleus, the bacterium has circular DNA free in the cytoplasm and may have plasmids.',
              'More differences: the palisade cell has chloroplasts, mitochondria and a large vacuole; the bacterium has none of these.'
            ],
            answer: 'Both have a cell wall, cell membrane, cytoplasm and ribosomes. The palisade cell has a nucleus, but the bacterium has circular DNA and plasmids in its cytoplasm. Only the palisade cell has chloroplasts, mitochondria and a large vacuole.'
          }
        ],
        mistakes: [
          'Saying plant cells have a cell wall "instead of" a cell membrane. Plant cells have both: the membrane lies just inside the wall.',
          'Saying all plant cells have chloroplasts. Root cells have none because they get no light.',
          'Saying bacteria have a nucleus, or that their cell wall is made of cellulose. Bacteria have circular DNA free in the cytoplasm, and a non-cellulose wall.',
          'Saying mitochondria "make energy". They are the site of aerobic respiration, which releases energy.'
        ],
        examTips: [
          'When comparing cells, use a pair of sentences or a table, e.g. "plant cells have a cellulose cell wall; animal cells do not". One-sided lists rarely score.',
          'For "function" questions give the action: the nucleus "controls the activities of the cell", not just "is the brain of the cell".',
          'For specialised cells, link the feature to the function: "a long extension gives a large surface area for absorbing water".'
        ]
      },
      {
        id: 'B2.2', title: 'Size of specimens',
        objectives: [
          'State and use the formula: magnification = image size ÷ actual size',
          'Calculate magnification and size of biological specimens using millimetres as units'
        ],
        supplement: [
          'Convert measurements between millimetres (mm) and micrometres (µm)'
        ],
        notes: [
          {
            h: 'The magnification formula',
            body: 'A drawing or photograph of a specimen is usually bigger than the real thing. **Magnification** tells you how many times bigger the image is.\n\n**magnification = image size ÷ actual size**\n\nRearranged:\n\n- **actual size = image size ÷ magnification**\n- **image size = magnification × actual size**\n\nA formula triangle helps: I at the top, M and A at the bottom (I = M × A).\n\nMagnification has **no units**. Write it as, for example, **×400**. The image size and actual size must be in the **same units** before you divide.'
          },
          {
            h: 'Measuring the image',
            body: 'In the exam you usually measure the image yourself with a ruler, in **millimetres**.\n\n- Measure along the line or between the points given in the question (e.g. "line AB").\n- Measure to the nearest millimetre and write it down: this is often a mark on its own.\n- Convert to the units you need **before** you calculate.\n\nIf a scale bar is given, measure the bar. The magnification is then the bar’s measured length divided by the length written on it.'
          },
          {
            h: 'Millimetres and micrometres',
            body: 'Cells are tiny, so their sizes are often given in **micrometres (µm)**.\n\n**1 mm = 1000 µm**\n\n- To change **mm to µm**, **multiply by 1000**. 0.05 mm = 50 µm.\n- To change **µm to mm**, **divide by 1000**. 25 µm = 0.025 mm.\n\nTypical sizes: a human red blood cell is about 7–8 µm across, a typical animal cell 10–30 µm, a plant cell 40–100 µm, and a bacterium only about 1–5 µm long.',
            sup: true
          }
        ],
        keyTerms: [
          ['Magnification', 'How many times larger an image is than the real object: image size ÷ actual size.'],
          ['Image size', 'The size of the object as it appears in a drawing, photograph or microscope image.'],
          ['Actual size', 'The real size of the specimen.'],
          ['Micrometre (µm)', 'One thousandth of a millimetre: 1 mm = 1000 µm.']
        ],
        worked: [
          {
            q: 'A drawing of a leaf cell is 60 mm long. The actual cell is 0.12 mm long. Calculate the magnification of the drawing.',
            steps: [
              'Write the formula: magnification = image size ÷ actual size.',
              'Both sizes are already in mm, so substitute: 60 ÷ 0.12.',
              '60 ÷ 0.12 = 500.'
            ],
            answer: '×500'
          },
          {
            sup: true, q: 'A photomicrograph of a red blood cell has a magnification of ×2500. The diameter of the cell in the photo is 18 mm. Calculate the actual diameter in µm.',
            steps: [
              'actual size = image size ÷ magnification.',
              '18 mm ÷ 2500 = 0.0072 mm.',
              'Convert to µm: 0.0072 × 1000 = 7.2 µm.'
            ],
            answer: '7.2 µm'
          },
          {
            sup: true, q: 'A bacterium is 3 µm long. It is drawn at ×8000. How long is the drawing, in mm?',
            steps: [
              'Convert the actual size to mm: 3 ÷ 1000 = 0.003 mm.',
              'image size = magnification × actual size = 8000 × 0.003.',
              '8000 × 0.003 = 24 mm.'
            ],
            answer: '24 mm'
          }
        ],
        mistakes: [
          'Dividing the wrong way round (actual ÷ image). The image is almost always bigger, so magnification should be bigger than 1.',
          'Mixing units: dividing a measurement in mm by one in µm. Convert first.',
          'Giving magnification units such as "mm" or "×400 mm". Magnification has no units.',
          'Multiplying by 100 or 10 instead of 1000 when converting mm to µm.'
        ],
        examTips: [
          'Write the formula, show the measured image size, then the substitution. Each step can earn a mark.',
          'Check your answer is sensible: a plant cell should come out at tens of micrometres, not metres.',
          'Give answers to the number of significant figures used in the question, or as instructed.'
        ]
      }
    ],
    questions: [
      { sub: 'B2.1', q: 'Which structure is found in plant cells, animal cells and bacterial cells?', options: ['Nucleus', 'Mitochondrion', 'Ribosome', 'Chloroplast'], correct: 2, hint: 'Bacteria lack membrane-bound organelles.', why: 'All three cell types make proteins, so all have ribosomes. Bacteria have no nucleus and no mitochondria, and animal cells and bacteria have no chloroplasts.' },
      { sub: 'B2.1', q: 'A cell has a cell wall, cell membrane, ribosomes and circular DNA, but no nucleus. What type of cell is it?', options: ['Bacterial cell', 'Root hair cell', 'Red blood cell', 'Palisade mesophyll cell'], correct: 0, hint: 'Which cell type keeps its DNA as a loop in the cytoplasm?', why: 'Circular DNA with no nucleus, plus a cell wall, is a bacterium. A root hair and palisade cell have a nucleus. A red blood cell has no nucleus but also has no cell wall and no DNA.' },
      { sub: 'B2.1', q: 'Which statement about root hair cells is correct?', options: ['They contain many chloroplasts to make glucose by photosynthesis for the root', 'They have no cell membrane, so water and mineral ions can enter the cell freely', 'They have no nucleus, to make more room inside the cell for absorbing water', 'Their long extension increases the surface area for absorbing water and mineral ions'], correct: 3, hint: 'Think about where root hair cells are and what they take in.', why: 'The root hair extension gives a large surface area for absorption. Roots are underground with no light, so they have no chloroplasts. Root hair cells have a membrane (needed for osmosis and active transport) and a nucleus.' },
      { sub: 'B2.1', q: 'What is the function of plasmids in bacteria?', options: ['They carry extra genes, such as genes for antibiotic resistance', 'They release energy for the cell by aerobic respiration', 'They make proteins by joining amino acids together', 'They strengthen the cell and stop it bursting in water'], correct: 0, hint: 'Plasmids are made of DNA.', why: 'Plasmids are small loops of DNA carrying extra genes, often for antibiotic resistance. Energy release happens in the cytoplasm (bacteria have no mitochondria), proteins are made on ribosomes, and the cell wall gives strength.' },
      { sub: 'B2.1', q: 'The heart is made of muscle tissue, nervous tissue and connective tissue. What is the heart?', options: ['A tissue', 'An organ system', 'An organ', 'A specialised cell'], correct: 2, hint: 'Several different tissues working together form...', why: 'An organ is a structure made of several different tissues working together for a specific function. A tissue is one type of similar cells; an organ system is several organs (e.g. heart plus blood vessels forms the circulatory system).' },
      { sub: 'B2.1', q: 'Which feature of a red blood cell is an adaptation for carrying oxygen?', options: ['A large nucleus in the centre of the cell', 'Many mitochondria to release energy', 'Cilia on its surface that move it along', 'It contains haemoglobin and has no nucleus'], correct: 3, hint: 'Which molecule binds oxygen?', why: 'Haemoglobin binds oxygen, and having no nucleus leaves more room for haemoglobin. Red blood cells lack a nucleus. Cilia are found on cells lining the airways, not blood cells.' },
      { sub: 'B2.1', q: 'Which of these is a tissue?', options: ['Palisade mesophyll', 'Leaf', 'Digestive system', 'Neurone'], correct: 0, hint: 'A tissue is a group of similar cells.', why: 'Palisade mesophyll is a layer of similar cells doing photosynthesis, so it is a tissue. A leaf is an organ, the digestive system is an organ system and a single neurone is a cell.' },
      { sub: 'B2.1', q: 'A cell from an onion bulb is viewed under a microscope. It has a cell wall, a large vacuole and a nucleus, but no chloroplasts. The best explanation is that', options: ['it is an animal cell', 'onion bulb cells grow underground and receive no light', 'chloroplasts are too small to be seen with any microscope', 'the chloroplasts have been digested by the nucleus'], correct: 1, hint: 'Chloroplasts are found only in parts of a plant that photosynthesise.', why: 'The bulb is underground and does not photosynthesise, so its cells have no chloroplasts. The cell wall and large vacuole show it is a plant cell. Chloroplasts are easily seen with a light microscope in leaf cells.' },
      { sub: 'B2.1', q: 'Where are most chemical reactions in a cell carried out?', options: ['Cell membrane', 'Cell wall', 'Cytoplasm', 'Vacuole'], correct: 2, hint: 'It fills the cell around the organelles.', why: 'Most of the cell’s chemical reactions happen in the cytoplasm. The membrane controls movement in and out, the wall gives strength, and the vacuole stores cell sap.' },
      { sub: 'B2.2', q: 'An image of a cell is 45 mm long. The real cell is 0.09 mm long. What is the magnification?', options: ['×5', '×50', '×4.05', '×500'], correct: 3, hint: 'Image size ÷ actual size.', why: '45 ÷ 0.09 = 500, so ×500. ×50 is a slip of one decimal place. ×4.05 comes from multiplying 45 × 0.09 instead of dividing.' },
      { sub: 'B2.2', q: 'A drawing of a pollen grain at ×400 is 14 mm across. What is the actual diameter of the pollen grain?', options: ['35 µm', '5600 mm', '0.35 mm', '3.5 µm'], correct: 0, hint: 'Find actual size in mm first, then convert to µm.', why: '14 ÷ 400 = 0.035 mm, and 0.035 × 1000 = 35 µm. 5600 mm comes from multiplying instead of dividing. 0.35 mm and 3.5 µm are both out by a factor of ten.', sup: true },
      { sub: 'B2.2', q: 'How many micrometres are there in 0.6 mm?', options: ['6 µm', '600 µm', '60 µm', '6000 µm'], correct: 1, hint: '1 mm = 1000 µm.', why: '0.6 × 1000 = 600 µm. The other answers come from multiplying by 10, 100 or 10 000 instead of 1000.', sup: true },
      { sub: 'B2.1', q: 'Which structure controls what enters and leaves a cell?', options: ['Cell wall', 'Cytoplasm', 'Vacuole', 'Cell membrane'], correct: 3, hint: 'It is partially permeable.', why: 'The cell membrane is partially permeable and controls the movement of substances into and out of the cell. The cell wall is fully permeable and gives support; the cytoplasm is where reactions happen; the vacuole stores cell sap.' },
      { sub: 'B2.1', q: 'Where is aerobic respiration carried out in a cell?', options: ['Ribosomes', 'Mitochondria', 'Chloroplasts', 'Nucleus'], correct: 1, hint: 'This organelle is the site of most energy release.', why: 'Mitochondria are where aerobic respiration releases energy. Ribosomes make proteins, chloroplasts carry out photosynthesis and the nucleus holds the genetic material.' },
      { sub: 'B2.1', q: 'Which cell is NOT matched to its function?', options: ['Root hair cell: absorbs water and mineral ions', 'Palisade mesophyll cell: photosynthesis', 'Ciliated cell: movement of mucus in the trachea', 'Red blood cell: fighting pathogens'], correct: 3, hint: 'Which cell carries oxygen?', why: 'Red blood cells transport oxygen; white blood cells fight pathogens. The other three are matched correctly.' },
      { sub: 'B2.1', q: 'What is the correct order of the levels of organisation, from smallest to largest?', options: ['Tissue, cell, organ, organ system', 'Cell, organ, tissue, organ system', 'Cell, tissue, organ, organ system', 'Organ, tissue, cell, organ system'], correct: 2, hint: 'Similar cells form the next level up.', why: 'Similar cells working together form a tissue, several tissues form an organ, and organs working together form an organ system.' },
      { sub: 'B2.2', q: 'A cell is 25 µm long. In a photograph it is 50 mm long. What is the magnification?', options: ['×2', '×200', '×2000', '×20 000'], correct: 2, hint: 'Convert 50 mm into µm first.', why: '50 mm = 50 000 µm. Magnification = image size ÷ actual size = 50 000 ÷ 25 = ×2000. Forgetting to convert gives ×2.', sup: true },
      { sub: 'B2.2', q: 'A chloroplast is shown at ×5000 and measures 25 mm in the image. What is its actual length?', options: ['5 µm', '0.5 µm', '125 µm', '50 µm'], correct: 0, hint: 'actual size = image size ÷ magnification, then mm to µm.', why: '25 mm ÷ 5000 = 0.005 mm. 0.005 × 1000 = 5 µm. A chloroplast a few micrometres long is sensible.' },
      { sub: 'B2.2', q: 'A photograph of a leaf shows a stoma that is 9 mm long. The magnification is ×300. What is the actual length of the stoma?', options: ['0.03 mm', '0.3 mm', '33 mm', '2700 mm'], correct: 0, hint: 'Actual size is always much smaller than the image.', why: 'Actual size = image size ÷ magnification = 9 ÷ 300 = 0.03 mm.' },
      { sub: 'B2.2', q: 'An insect wing is 4.0 mm long. A student draws it at a magnification of ×25. How long is the drawing?', options: ['0.16 mm', '6.25 mm', '29 mm', '100 mm'], correct: 3, hint: 'Rearrange the formula: image size = ?', why: 'Image size = magnification × actual size = 25 × 4.0 = 100 mm.' }
    ],
    written: [
      { sub: 'B2.1', q: 'Describe three ways in which the structure of a palisade mesophyll cell differs from the structure of a human cheek cell.', marks: 3, markScheme: ['Palisade cell has a cell wall; cheek cell does not', 'Palisade cell has chloroplasts; cheek cell does not', 'Palisade cell has a large (permanent) vacuole (containing cell sap); cheek cell has none / only small vacuoles', 'Palisade cell has a regular / elongated shape; cheek cell irregular (accept as one point if linked to cell wall)'] },
      { sub: 'B2.1', q: 'Bacteria and yeast are both single-celled. Yeast is a fungus with a nucleus and mitochondria. State three structures found in a bacterial cell that are also found in a yeast cell, and two ways the bacterial cell differs.', marks: 5, markScheme: ['Any three shared: cell wall / cell membrane / cytoplasm / ribosomes', '(second shared structure)', '(third shared structure)', 'Bacterium has no nucleus / DNA is circular and free in the cytoplasm', 'Bacterium has plasmids', 'Bacterium has no mitochondria'] },
      { sub: 'B2.2', q: 'A student draws a cheek cell. The drawing is 52 mm wide. The actual width of the cell is 65 µm. Calculate the magnification of the drawing. Show your working.', marks: 3, markScheme: ['Convert 65 µm to mm: 0.065 mm (or 52 mm to 52 000 µm)', 'magnification = image size ÷ actual size = 52 ÷ 0.065', '= ×800'], model: '65 µm = 0.065 mm. Magnification = 52 ÷ 0.065 = ×800.', sup: true },
      { sub: 'B2.1', q: 'Explain how the structure of a ciliated cell in the trachea is related to its function.', marks: 3, markScheme: ['Cilia are hair-like projections on the cell surface', 'Cilia beat / move (in a wave-like motion)', 'to move mucus (up the trachea / towards the throat)', 'Mucus traps dust / pathogens, so these are removed from the airways'] },
      { sub: 'B2.1', q: 'Explain how a palisade mesophyll cell and a root hair cell are each adapted to their function.', marks: 4, markScheme: ['Palisade cell: contains many chloroplasts', 'to absorb (more) light for photosynthesis', 'Root hair cell: long extension / large surface area', 'to absorb (more) water and mineral ions (from the soil)'] },
      { sub: 'B2.2', q: 'A student measures the image of a cheek cell as 36 mm across in a photograph taken at ×600. Calculate the actual diameter of the cell in µm. Show your working.', marks: 3, markScheme: ['actual size = image size ÷ magnification', '36 ÷ 600 = 0.06 mm', '0.06 × 1000 = 60 µm'], model: 'Actual size = image size ÷ magnification = 36 ÷ 600 = 0.06 mm. 0.06 × 1000 = 60 µm.', sup: true }
    ]
  },
  {
    id: 'B3', strand: 'bio', emoji: '💧',
    title: 'Movement into and out of cells',
    subtitle: 'Diffusion, osmosis, water potential and active transport',
    summary: 'Cells must take in useful substances and get rid of waste through their membranes. Diffusion and osmosis are passive and need no energy from the cell; active transport uses energy from respiration to move particles against a concentration gradient.',
    subtopics: [
      {
        id: 'B3.1', title: 'Diffusion',
        objectives: [
          'Describe diffusion as the net movement of particles from a region of their higher concentration to a region of their lower concentration (down a concentration gradient), as a result of their random movement',
          'State that some substances move into and out of cells by diffusion through the cell membrane',
          'Describe the importance of diffusion of gases and solutes in living organisms'
        ],
        supplement: [
          'Investigate the factors that influence diffusion: surface area, temperature, concentration gradient and distance'
        ],
        notes: [
          {
            h: 'What diffusion is',
            body: 'Particles in liquids and gases are always moving **randomly**. If there are more particles in one place than another, more of them will happen to move from the crowded region to the less crowded region than the other way. The result is a **net movement** from high to low concentration.\n\nCambridge definition: **diffusion is the net movement of particles from a region of their higher concentration to a region of their lower concentration (down a concentration gradient), as a result of their random movement.**\n\nThe **concentration gradient** is the difference in concentration between two regions. Diffusion is **passive**: the energy comes from the kinetic energy of the particles, not from respiration. Diffusion continues until the concentrations are equal; particles still move after that, but there is no net movement.'
          },
          {
            h: 'Why diffusion matters in organisms',
            body: 'Small molecules such as oxygen, carbon dioxide, water and glucose can cross the cell membrane by diffusion. Examples:\n\n- **Gas exchange in the lungs**: oxygen diffuses from the alveoli into the blood; carbon dioxide diffuses from the blood into the alveoli.\n- **Gas exchange in leaves**: carbon dioxide diffuses into the leaf through the stomata for photosynthesis; oxygen and water vapour diffuse out.\n- **Absorption in the small intestine**: some digested food (e.g. glucose) diffuses from the ileum into the blood.\n- **Respiring cells**: oxygen diffuses from capillaries into cells, and carbon dioxide diffuses out.\n- **Placenta**: oxygen and nutrients diffuse from mother’s blood to the fetus.\n- **Kidney and liver**: waste such as urea diffuses into and out of blood.'
          },
          {
            h: 'Factors affecting the rate of diffusion',
            body: 'Four factors change how fast diffusion happens:\n\n- **Surface area**: a larger surface area allows more particles to cross at the same time, so the rate is faster. This is why alveoli, villi and root hairs give huge surface areas.\n- **Temperature**: a higher temperature gives particles more **kinetic energy**, so they move faster and diffuse faster.\n- **Concentration gradient**: a steeper gradient (bigger difference) gives a faster net rate. Breathing and blood flow keep gradients steep in the lungs.\n- **Distance**: a shorter diffusion distance gives a faster rate. Alveolus and capillary walls are one cell thick.\n\nA classic practical uses agar cubes containing a pH indicator, placed in acid. Smaller cubes (larger **surface area to volume ratio**) change colour all the way through faster than larger ones.',
            sup: true
          }
        ],
        keyTerms: [
          ['Diffusion', 'The net movement of particles from a region of their higher concentration to a region of their lower concentration (down a concentration gradient), as a result of their random movement.'],
          ['Concentration gradient', 'The difference in concentration of a substance between two regions.'],
          ['Passive process', 'A process that does not need energy from respiration, such as diffusion and osmosis.'],
          ['Surface area to volume ratio', 'The surface area of an object divided by its volume; smaller objects have a larger ratio.']
        ],
        worked: [
          {
            sup: true, q: 'Agar cubes of side 1 cm, 2 cm and 3 cm are placed in dye. Calculate the surface area to volume ratio of the 1 cm and 3 cm cubes, and explain which is fully coloured first.',
            steps: [
              '1 cm cube: surface area = 6 × 1 × 1 = 6 cm²; volume = 1 cm³; ratio = 6 : 1.',
              '3 cm cube: surface area = 6 × 3 × 3 = 54 cm²; volume = 27 cm³; ratio = 54 ÷ 27 = 2 : 1.',
              'The 1 cm cube has three times more surface per unit volume, and the dye has a shorter distance to travel to reach its centre.'
            ],
            answer: 'The 1 cm cube (ratio 6:1) is coloured first, because it has the larger surface area to volume ratio and the shortest diffusion distance to its centre.'
          }
        ],
        mistakes: [
          'Leaving out "net". Particles move both ways; diffusion is the overall (net) movement.',
          'Saying diffusion is "along" a concentration gradient. Cambridge wants "down a concentration gradient" or "from higher to lower concentration".',
          'Saying particles "want to spread out". Diffusion happens because of random movement, not intention.',
          'Thinking diffusion needs energy from respiration. It is passive.'
        ],
        examTips: [
          'Always use "net movement", "higher concentration to lower concentration" and "random movement" in a diffusion definition.',
          'When explaining a temperature effect, mention kinetic energy and faster movement of particles.',
          'In surface area experiments, compare the surface area to volume ratio, not just the surface area.'
        ]
      },
      {
        id: 'B3.2', title: 'Osmosis',
        objectives: [
          'State that water diffuses through partially permeable membranes by osmosis',
          'State that water moves into and out of cells by osmosis through the cell membrane',
          'Investigate and describe the effects on plant tissues of immersing them in solutions of different concentrations'
        ],
        supplement: [
          'Describe osmosis as the net movement of water molecules from a region of higher water potential (dilute solution) to a region of lower water potential (concentrated solution), through a partially permeable membrane',
          'Explain the effects on plant cells of immersing them in solutions of different concentrations, using the terms turgid, turgor pressure, plasmolysis and flaccid',
          'Explain the importance of water potential and osmosis in the uptake and loss of water by organisms'
        ],
        notes: [
          {
            h: 'Osmosis is a special kind of diffusion',
            body: 'The cell membrane is **partially permeable**: it lets small molecules such as water through, but stops larger solute molecules such as sucrose. **Osmosis** is the diffusion of **water** through a partially permeable membrane.\n\nWater moves into and out of cells by osmosis through the cell membrane. It needs no energy from respiration.\n\nThink of it this way: a **dilute** solution has lots of free water molecules; a **concentrated** solution has fewer, because many water molecules are held around the solute particles. Water moves from the dilute side to the concentrated side.'
          },
          {
            h: 'Water potential',
            body: '**Water potential** describes how much tendency water has to move out of a solution.\n\n- **Pure water** has the **highest** water potential.\n- Adding solute **lowers** the water potential. A concentrated solution has a **low** water potential.\n\nSupplement definition: **osmosis is the net movement of water molecules from a region of higher water potential (dilute solution) to a region of lower water potential (concentrated solution), through a partially permeable membrane.**\n\nWater always moves **down a water potential gradient**: from high to low water potential.',
            sup: true
          },
          {
            h: 'Plant tissue in different solutions',
            body: 'A standard practical: cut equal cylinders of potato, record their mass and length, leave them in sucrose solutions of different concentrations for a set time, then blot dry and re-measure. Calculate **percentage change in mass** so you can compare pieces of different starting mass.\n\n- In **water or a dilute solution**: water enters the cells by osmosis; the potato gains mass and becomes **firm**.\n- In a **concentrated solution**: water leaves the cells; the potato loses mass and becomes **soft and bendy**.\n- At **one particular concentration** there is no net change: the solution has the same water potential as the cells. You can find it where the graph of % change crosses zero.',
            table: { head: ['Sucrose / mol dm⁻³', 'Start mass / g', 'End mass / g', '% change'], rows: [['0.0', '2.50', '2.80', '+12.0'], ['0.2', '2.50', '2.60', '+4.0'], ['0.4', '2.50', '2.45', '−2.0'], ['0.6', '2.50', '2.25', '−10.0']] }
          },
          {
            h: 'Turgid, flaccid and plasmolysed cells',
            body: '- **Turgid**: in a dilute solution, water enters the vacuole by osmosis. The cytoplasm and vacuole push outward against the cell wall. This outward pressure is **turgor pressure**. The **cell wall stops the cell bursting**. Turgid cells press against each other and **support** the plant.\n- **Flaccid**: when the cell loses some water, turgor pressure falls and the cell becomes soft. A plant with flaccid cells **wilts**.\n- **Plasmolysed**: in a concentrated solution, so much water leaves that the cytoplasm and membrane **pull away from the cell wall**. This is **plasmolysis**. The gap fills with the external solution, because the cell wall is fully permeable.\n\nAnimal cells have **no cell wall**. In water they swell and may **burst** (red blood cells burst = lysis). In a concentrated solution they shrink and become crenated.',
            sup: true
          },
          {
            h: 'Why water potential matters for organisms',
            body: '- **Root hair cells** take up water from the soil by osmosis, because the cell sap has a lower water potential than the soil water.\n- Water then moves from cell to cell across the root down a water potential gradient towards the xylem.\n- **Turgor** keeps leaves and young stems upright; losing it causes wilting.\n- If soil water has a **lower** water potential than the root (e.g. after adding too much fertiliser, or in salty soil), water moves **out** of roots and the plant wilts.\n- In animals, the water potential of blood plasma must be kept constant (by the kidneys). If it became too high or too low, red blood cells would swell and burst, or shrink.',
            sup: true
          }
        ],
        keyTerms: [
          ['Osmosis', 'The net movement of water molecules from a region of higher water potential (dilute solution) to a region of lower water potential (concentrated solution), through a partially permeable membrane.'],
          ['Partially permeable membrane', 'A membrane that allows some molecules (such as water) to pass through but not others (such as sucrose).'],
          ['Water potential', 'A measure of the tendency of water to move out of a solution; pure water has the highest water potential.'],
          ['Turgor pressure', 'The pressure of the cell contents pushing outwards against the cell wall when a plant cell has taken in water.'],
          ['Turgid', 'Describes a plant cell that is swollen and firm because it has taken in water by osmosis.'],
          ['Flaccid', 'Describes a plant cell that has lost water and turgor pressure, so it is soft.'],
          ['Plasmolysis', 'When a plant cell loses so much water that the cell membrane and cytoplasm pull away from the cell wall.']
        ],
        worked: [
          {
            q: 'A potato cylinder has a mass of 3.20 g. After 30 minutes in a sucrose solution its mass is 2.88 g. Calculate the percentage change in mass and explain the result.',
            steps: [
              'Change in mass = 2.88 − 3.20 = −0.32 g.',
              'Percentage change = (change ÷ original mass) × 100 = (−0.32 ÷ 3.20) × 100.',
              '= −10%.',
              'Loss of mass means water left the cells.'
            ],
            answer: '−10%. The solution had a lower water potential than the potato cells, so water moved out of the cells by osmosis.'
          }
        ],
        mistakes: [
          'Saying "sugar moves by osmosis". Only water moves by osmosis; the solute cannot cross the membrane.',
          'Saying water moves from low to high concentration "of water" in the supplement definition without water potential. Use "higher water potential to lower water potential".',
          'Saying plant cells "burst" in water. The cell wall prevents bursting; they become turgid.',
          'Saying the cell wall shrinks in plasmolysis. The wall stays put; the membrane and cytoplasm pull away from it.'
        ],
        examTips: [
          'Use percentage change, not absolute change, when comparing tissue pieces of different starting mass.',
          'Name the partially permeable membrane in every osmosis answer.',
          'For a graph of % change against concentration, the point where the line crosses 0% gives the concentration equal in water potential to the cell contents.'
        ]
      },
      {
        id: 'B3.3', title: 'Active transport',
        objectives: [
          'Describe active transport as the movement of particles through a cell membrane from a region of lower concentration to a region of higher concentration (against a concentration gradient), using energy from respiration'
        ],
        supplement: [
          'Explain the importance of active transport as a process for movement of molecules or ions across membranes, including ion uptake by root hairs'
        ],
        notes: [
          {
            h: 'What active transport is',
            body: 'Sometimes a cell needs to take in a substance that is **already more concentrated inside** the cell than outside. Diffusion would move it the wrong way. The cell must therefore use **energy**.\n\nCambridge definition: **active transport is the movement of particles through a cell membrane from a region of lower concentration to a region of higher concentration (against a concentration gradient), using energy from respiration.**\n\nActive transport uses **carrier proteins** in the membrane. The carrier binds the particle, changes shape using energy from respiration, and releases the particle on the other side.'
          },
          {
            h: 'Why active transport is important',
            body: '- **Root hair cells** absorb **mineral ions** such as nitrate and magnesium from the soil. The concentration of these ions in soil water is usually **lower** than inside the root hair, so they must be taken up by active transport.\n- In the **small intestine**, glucose and amino acids are absorbed into the blood partly by active transport, so that almost none is wasted in the faeces even when gut concentrations are low.\n- In the **kidneys**, useful substances such as glucose are taken back into the blood by active transport.\n\nBecause energy comes from **aerobic respiration**, cells that carry out a lot of active transport (such as root hair cells and cells lining the small intestine) contain **many mitochondria**. Anything that stops respiration, such as lack of oxygen or a respiratory poison, also stops active transport.',
            sup: true
          },
          {
            h: 'Comparing the three processes',
            body: 'Use this table to decide which process is being described in a question.',
            table: { head: ['Feature', 'Diffusion', 'Osmosis', 'Active transport'], rows: [
              ['What moves', 'Any particles (gases, solutes)', 'Water only', 'Particles, e.g. ions, glucose'],
              ['Direction', 'Down concentration gradient', 'Higher to lower water potential', 'Against concentration gradient'],
              ['Energy from respiration?', 'No', 'No', 'Yes'],
              ['Needs a membrane?', 'No', 'Yes, partially permeable', 'Yes, with carrier proteins'],
              ['Stopped by lack of oxygen?', 'No', 'No', 'Yes']
            ] }
          }
        ],
        keyTerms: [
          ['Active transport', 'The movement of particles through a cell membrane from a region of lower concentration to a region of higher concentration (against a concentration gradient), using energy from respiration.'],
          ['Carrier protein', 'A protein in the cell membrane that moves specific particles across the membrane in active transport.'],
          ['Mineral ion', 'A charged particle, such as nitrate or magnesium, that plants absorb from the soil.']
        ],
        worked: [
          {
            q: 'Root tissue is kept in a solution of potassium ions. With oxygen bubbled through, potassium uptake is 30 units per hour; with nitrogen instead of oxygen, it is 3 units per hour. Explain the difference.',
            steps: [
              'Without oxygen, root cells cannot carry out aerobic respiration.',
              'So little energy is released.',
              'Active transport needs energy from respiration, so uptake against the gradient almost stops.',
              'The small uptake left may be diffusion, or energy from anaerobic respiration.'
            ],
            answer: 'Uptake is ten times faster with oxygen because potassium ions are taken up by active transport, which needs energy from aerobic respiration.'
          }
        ],
        mistakes: [
          'Saying active transport moves particles "down" or "along" a gradient. It moves them against the gradient, from lower to higher concentration.',
          'Saying active transport "uses energy" without saying where it comes from. Say "energy from respiration".',
          'Saying root hairs take up water by active transport. Water enters by osmosis; mineral ions enter by active transport.'
        ],
        examTips: [
          'Key phrase for full marks: "against a concentration gradient, using energy from respiration".',
          'If data show that uptake falls when oxygen is removed, cyanide is added or temperature is very low, link this to reduced respiration and less energy for active transport.'
        ]
      }
    ],
    questions: [
      { sub: 'B3.1', q: 'Which phrase is part of the Cambridge definition of diffusion?', options: ['Using energy from respiration', 'Through a partially permeable membrane only', 'As a result of their random movement', 'From a region of lower concentration to higher concentration'], correct: 2, hint: 'Diffusion is passive and works in any liquid or gas.', why: 'Diffusion is the net movement of particles from higher to lower concentration as a result of their random movement. It needs no energy from respiration, can happen without a membrane, and goes from higher to lower concentration.' },
      { sub: 'B3.1', q: 'Which change would increase the rate of diffusion of oxygen into the blood in the lungs?', options: ['A thicker alveolus wall', 'A steeper oxygen concentration gradient', 'A smaller total surface area of alveoli', 'Slower blood flow through the capillaries'], correct: 1, hint: 'Rate depends on gradient, surface area and distance.', why: 'A steeper concentration gradient increases the net rate. A thicker wall increases the diffusion distance, a smaller surface area reduces the rate, and slower blood flow lets oxygen build up in the blood, which reduces the gradient.' },
      { sub: 'B3.1', q: 'Agar cubes containing indicator are placed in acid. Which cube becomes completely coloured fastest?', options: ['4 cm × 4 cm × 4 cm', '2 cm × 2 cm × 2 cm', '3 cm × 3 cm × 3 cm', '1 cm × 1 cm × 1 cm'], correct: 3, hint: 'Which has the largest surface area to volume ratio?', why: 'The 1 cm cube has a surface area to volume ratio of 6:1 and the shortest distance to its centre, so acid reaches the middle first. Larger cubes have smaller ratios (3:1, 2:1, 1.5:1) and longer distances.', sup: true },
      { sub: 'B3.1', q: 'The temperature of a solution is raised from 15 °C to 35 °C. Why does diffusion get faster?', options: ['Particles have more kinetic energy and move faster', 'The concentration gradient is reversed', 'The particles become smaller', 'The membrane becomes active and uses energy'], correct: 0, hint: 'Think about particle movement.', why: 'Higher temperature gives particles more kinetic energy, so they move faster and diffuse faster. Temperature does not reverse the gradient, shrink particles or make diffusion an active process.', sup: true },
      { sub: 'B3.2', q: 'Which statement describes osmosis?', options: ['Net movement of sucrose molecules from a dilute solution to a concentrated solution through a partially permeable membrane', 'Net movement of water molecules from lower water potential to higher water potential through a partially permeable membrane', 'Net movement of water molecules from higher water potential to lower water potential through a partially permeable membrane', 'Movement of water molecules against a concentration gradient through a membrane, using energy from respiration'], correct: 2, hint: 'Only one substance moves by osmosis.', why: 'Osmosis is the net movement of water from higher to lower water potential through a partially permeable membrane. Sucrose does not move by osmosis, water moves down (not up) a water potential gradient, and osmosis needs no energy.', sup: true },
      { sub: 'B3.2', q: 'Red onion cells are placed in a concentrated salt solution. Under the microscope the cell membranes have pulled away from the cell walls. What has happened?', options: ['The cells have gained water by osmosis and become turgid', 'The cells have taken in too much water and burst', 'The cell walls have shrunk in the concentrated salt solution', 'The cells have lost water by osmosis and are plasmolysed'], correct: 3, hint: 'Which direction does water move when outside is more concentrated?', why: 'The salt solution has a lower water potential, so water leaves the cells by osmosis and the membrane pulls away from the wall: plasmolysis. Turgid cells gained water; plant cells cannot burst because of the wall, and the wall itself does not shrink.', sup: true },
      { sub: 'B3.2', q: 'Potato cylinders were left in sucrose solutions. Percentage change in mass: 0.1 mol dm⁻³ = +6%, 0.3 mol dm⁻³ = +1%, 0.5 mol dm⁻³ = −5%. Which is the best estimate of the concentration with the same water potential as the potato cells?', options: ['0.1 mol dm⁻³', '0.33 mol dm⁻³', '0.5 mol dm⁻³', '0.0 mol dm⁻³'], correct: 1, hint: 'Where would the percentage change be zero?', why: 'The change goes from +1% at 0.3 to −5% at 0.5, so zero is about one sixth of the way from 0.3 to 0.5: about 0.33 mol dm⁻³. At 0.1 and 0.0 the potato would still gain mass; at 0.5 it loses mass.' },
      { sub: 'B3.2', q: 'Why does a plant cell placed in pure water not burst?', options: ['The cell wall resists the outward turgor pressure', 'The cell membrane is fully permeable', 'Water cannot enter plant cells', 'The vacuole pumps water out using active transport'], correct: 0, hint: 'Which structure do plant cells have that animal cells lack?', why: 'The strong cellulose cell wall pushes back against the turgor pressure, so the cell becomes turgid but does not burst. The membrane is partially permeable, water does enter, and vacuoles do not pump water out.', sup: true },
      { sub: 'B3.2', q: 'A gardener adds a large amount of fertiliser to dry soil and the plants wilt. What is the best explanation?', options: ['The fertiliser blocked the stomata, so the leaves could not take in carbon dioxide', 'The soil water had a higher water potential than the root cells, so water entered the roots by osmosis', 'The soil water had a lower water potential than the root cells, so water left the roots by osmosis', 'The roots took up too much water by active transport, so the root cells became damaged'], correct: 2, hint: 'Dissolved fertiliser makes the soil solution more concentrated.', why: 'Dissolved fertiliser lowers the water potential of the soil water below that of the root cells, so water moves out of the roots by osmosis and the cells become flaccid. Water is never taken up by active transport.', sup: true },
      { sub: 'B3.3', q: 'Root hair cells take up nitrate ions from soil where the nitrate concentration is lower than in the cells. Which process is used?', options: ['Osmosis', 'Active transport', 'Diffusion', 'Transpiration'], correct: 1, hint: 'The ions are moving against the gradient.', why: 'Moving ions from lower to higher concentration requires active transport, using energy from respiration. Diffusion would move nitrate out of the root, osmosis only moves water, and transpiration is water loss from leaves.' },
      { sub: 'B3.3', q: 'Which treatment would most reduce the uptake of mineral ions by roots?', options: ['Bubbling air through the soil water', 'Raising the temperature from 10 °C to 20 °C', 'Adding more mineral ions to the soil water', 'Replacing the oxygen around the roots with nitrogen'], correct: 3, hint: 'What does active transport need, and where does it come from?', why: 'Without oxygen, aerobic respiration stops and little energy is available for active transport. Bubbling air supplies oxygen, warming (within this range) speeds respiration, and more ions in the soil would not reduce uptake.', sup: true },
      { sub: 'B3.3', q: 'Cells lining the small intestine contain many mitochondria. What is the most likely reason?', options: ['To release energy for active transport of glucose into the cells', 'To digest proteins into amino acids in the gut', 'To produce bile for emulsifying fats in the small intestine', 'To store glycogen as an energy reserve for the cells'], correct: 0, hint: 'Mitochondria are the site of aerobic respiration.', why: 'Many mitochondria release lots of energy by aerobic respiration, which is needed to absorb glucose and amino acids by active transport. Digestion is done by enzymes, bile is made by the liver, and mitochondria do not store glycogen.', sup: true },
      { sub: 'B3.1', q: 'Where does the energy for diffusion come from?', options: ['Respiration in mitochondria', 'Light absorbed by chlorophyll', 'The kinetic energy of the random movement of particles', 'ATP made by the cell membrane'], correct: 2, hint: 'Diffusion is passive.', why: 'Diffusion needs no energy from respiration: it happens because particles move randomly, using their own kinetic energy. More particles move from high to low concentration than the other way.' },
      { sub: 'B3.1', q: 'Which change would make carbon dioxide diffuse into a leaf faster?', options: ['Closing the stomata', 'A higher concentration of carbon dioxide outside the leaf', 'A lower temperature', 'A thicker leaf'], correct: 1, hint: 'Think about the concentration gradient.', why: 'A higher concentration outside makes the concentration gradient steeper, so diffusion is faster. Closing stomata, cooling and a longer diffusion distance all slow it.' },
      { sub: 'B3.2', q: 'In osmosis, water moves through a partially permeable membrane from…', options: ['a dilute solution to a concentrated solution', 'a concentrated solution to a dilute solution', 'a low water potential to a high water potential', 'a region of low water concentration to high water concentration'], correct: 0, hint: 'A dilute solution has more water molecules.', why: 'Water moves from a dilute solution (high water potential) to a concentrated solution (low water potential). The other options give the movement the wrong way round.' },
      { sub: 'B3.2', q: 'Red blood cells are put into pure water. What happens?', options: ['They shrink because water leaves', 'They stay the same because they have a cell wall', 'They swell and burst because water enters by osmosis', 'They become plasmolysed'], correct: 2, hint: 'Animal cells have no cell wall.', why: 'Pure water has a higher water potential than the cytoplasm, so water enters by osmosis. With no cell wall to resist, the cells swell and burst. Plasmolysis only happens to plant cells that lose water.' },
      { sub: 'B3.2', q: 'A potato cylinder gains no mass in a 0.3 mol dm⁻³ sucrose solution. What does this tell you?', options: ['The potato cells are dead', 'There is no net movement of water: the solution has the same water potential as the cells', 'Sucrose has entered the cells', 'Water moved in and out by active transport'], correct: 1, hint: 'Zero change in mass means equal movement each way.', why: 'When the water potentials are equal, water molecules still move both ways, but there is no net movement, so the mass stays the same. The cells need not be dead, and osmosis is passive.', sup: true },
      { sub: 'B3.3', q: 'Which statement about active transport is correct?', options: ['It moves particles down a concentration gradient', 'It needs no energy', 'It only happens in plants', 'It uses protein carriers in the membrane and energy from respiration'], correct: 3, hint: 'Against the gradient, and it needs something from the mitochondria.', why: 'Active transport moves particles against a concentration gradient through protein carriers in the cell membrane, using energy from respiration. It happens in plant and animal cells, for example in root hairs and in the small intestine.' },
      { sub: 'B3.3', q: 'What is the source of the energy used in active transport?', options: ['The random movement of particles', 'The concentration gradient', 'Respiration in the cell', 'Light absorbed by the cell membrane'], correct: 2, hint: 'Which process in cells releases energy?', why: 'Active transport uses energy released by respiration, because particles are being moved against their concentration gradient.' },
      { sub: 'B3.3', q: 'The concentration of an ion is 5 units outside a cell and 80 units inside it. The cell keeps taking the ion in. Which process is being used?', options: ['Active transport', 'Diffusion', 'Transpiration', 'Osmosis'], correct: 0, hint: 'Is the ion moving from high to low, or from low to high?', why: 'The ion moves from a lower concentration (5) to a higher concentration (80), against the gradient. Only active transport can do this.' },
      { sub: 'B3.3', q: 'Some roots are treated with a poison that stops respiration. What happens to the uptake of water and of nitrate ions?', options: ['Both stop completely', 'Water uptake stops, but nitrate uptake does not change', 'Neither is affected', 'Nitrate uptake falls sharply, but water can still enter by osmosis'], correct: 3, hint: 'Which of the two needs energy from respiration?', why: 'Nitrate ions are taken up mainly by active transport, which needs energy from respiration. Osmosis does not need energy from respiration.', sup: true }
    ],
    written: [
      { sub: 'B3.2', q: 'Strips of potato were placed in pure water and in 1.0 mol dm⁻³ sucrose solution for one hour. The strip in water became stiff; the strip in sucrose became floppy. Explain these results in terms of water potential and the state of the potato cells.', marks: 6, markScheme: ['Pure water has a higher water potential than the potato cells', 'Water enters the cells by osmosis', 'through the partially permeable (cell) membrane', 'Cells become turgid / turgor pressure increases, pushing against the cell wall, so the strip is stiff', 'Sucrose solution has a lower water potential than the cells, so water leaves by osmosis', 'Cells become flaccid / plasmolysed, so the strip is floppy'], sup: true },
      { sub: 'B3.1', q: 'Describe how three features of the alveoli increase the rate of diffusion of oxygen into the blood.', marks: 3, markScheme: ['Large (total) surface area, so more oxygen diffuses at the same time', 'Thin walls (one cell thick) / short diffusion distance', 'Good blood supply / many capillaries, which keeps a steep concentration gradient', 'Ventilation brings fresh air, maintaining a steep concentration gradient'] },
      { sub: 'B3.3', q: 'Compare active transport with diffusion.', marks: 4, markScheme: ['Active transport moves particles against a concentration gradient / from lower to higher concentration', 'Diffusion moves particles down a concentration gradient / from higher to lower concentration', 'Active transport uses energy from respiration; diffusion does not / is passive', 'Active transport needs (carrier proteins in) a membrane; diffusion can happen without a membrane', 'Both result in net movement of particles / both can occur through cell membranes'] },
      { sub: 'B3.3', q: 'Explain why root hair cells need many mitochondria.', marks: 3, markScheme: ['Mitochondria are the site of aerobic respiration', 'which releases energy', 'needed for active transport', 'of mineral ions (e.g. nitrate / magnesium) from soil against a concentration gradient'], sup: true },
      { sub: 'B3.2', q: 'A slice of fresh beetroot is placed in a concentrated salt solution for 30 minutes. Predict and explain what happens to its cells.', marks: 4, markScheme: ['Salt solution has a lower water potential / is more concentrated than the cell sap', 'Water leaves the cells by osmosis', 'through the partially permeable (cell) membrane', 'Cells become flaccid / the cytoplasm pulls away from the cell wall / plasmolysed'], sup: true },
      { sub: 'B3.1', q: 'Explain why a single-celled organism can rely on diffusion alone for its oxygen, but a large animal cannot.', marks: 3, markScheme: ['Single cell has a large surface area to volume ratio', 'short diffusion distance to all parts of the cell', 'Large animal has a small surface area to volume ratio / long diffusion distances to inner cells', 'so needs a gas exchange surface and a transport system'] }
    ]
  },
  {
    id: 'B4', strand: 'bio', emoji: '🧪',
    title: 'Biological molecules',
    subtitle: 'Carbohydrates, fats, proteins and the food tests',
    summary: 'Living things are built mainly from carbohydrates, fats and proteins. Each is a large molecule made from smaller building blocks. Four simple chemical tests show which of these molecules a food contains.',
    subtopics: [
      {
        id: 'B4.1', title: 'Biological molecules',
        objectives: [
          'List the chemical elements that make up carbohydrates, fats and proteins',
          'State that large molecules are made from smaller molecules: starch, glycogen and cellulose from glucose; proteins from amino acids; fats and oils from fatty acids and glycerol',
          'Describe the use of the iodine solution test for starch',
          'Describe the use of the Benedict’s solution test for reducing sugars',
          'Describe the use of the biuret test for proteins',
          'Describe the use of the ethanol emulsion test for fats and oils'
        ],
        supplement: [],
        notes: [
          {
            h: 'The elements in biological molecules',
            body: 'The three main groups of nutrients are built from a small number of chemical elements.',
            table: { head: ['Molecule', 'Elements'], rows: [
              ['Carbohydrates', 'Carbon (C), hydrogen (H), oxygen (O)'],
              ['Fats and oils', 'Carbon (C), hydrogen (H), oxygen (O); much less oxygen than carbohydrates'],
              ['Proteins', 'Carbon (C), hydrogen (H), oxygen (O), nitrogen (N); some also contain sulfur (S)']
            ] }
          },
          {
            h: 'Large molecules from small ones',
            body: 'Large biological molecules are made by joining many smaller molecules together, like beads on a string.\n\n- **Starch**, **glycogen** and **cellulose** are all made from many **glucose** molecules joined together. Starch is the energy store in plants, glycogen is the energy store in animals and fungi (in the liver and muscles), and cellulose makes plant cell walls.\n- **Proteins** are made from **amino acids**. There are about 20 different amino acids; their order decides the shape and job of each protein (enzymes, antibodies, haemoglobin, muscle).\n- **Fats and oils** are made from **fatty acids and glycerol**. A typical fat molecule is one glycerol joined to three fatty acids. Fats are solid at room temperature; oils are liquid.\n\nDigestion breaks these large molecules back into the small ones so they can be absorbed.'
          },
          {
            h: 'Food tests: starch and reducing sugars',
            body: '**Iodine test for starch**\n- Add a few drops of **iodine solution** to the food (solid or solution).\n- Positive: colour changes from **orange-brown to blue-black**.\n- Negative: stays orange-brown.\n\n**Benedict’s test for reducing sugars** (such as glucose)\n- Add an equal volume of **Benedict’s solution** to a solution of the food.\n- **Heat in a water bath** at about 80 °C for a few minutes. (Use a water bath, not a Bunsen flame directly, for safety.)\n- Positive: colour changes from **blue** to **green, yellow, orange or brick-red**, depending on how much reducing sugar is present. Brick-red means the most.\n- Negative: stays blue.\n\nSucrose (table sugar) is **not** a reducing sugar, so it gives a negative Benedict’s result.'
          },
          {
            h: 'Food tests: proteins and fats',
            body: '**Biuret test for proteins**\n- Add **biuret solution** (or sodium hydroxide followed by dilute copper sulfate) to a solution of the food. No heating is needed.\n- Positive: colour changes from **blue to purple** (violet / lilac).\n- Negative: stays blue.\n\n**Ethanol emulsion test for fats and oils**\n- Shake the food with **ethanol** so that any fat dissolves.\n- Pour the ethanol into a test tube of **water**.\n- Positive: a **cloudy white emulsion** forms, because the fat comes out of solution as tiny droplets.\n- Negative: the mixture stays clear.\n\nFor all tests, use a **control** (e.g. water instead of food) to compare colours, and keep volumes the same for a fair comparison.',
            table: { head: ['Test', 'Reagent', 'Positive result'], rows: [
              ['Starch', 'Iodine solution', 'Orange-brown → blue-black'],
              ['Reducing sugar', 'Benedict’s solution + heat', 'Blue → green / yellow / orange / brick-red'],
              ['Protein', 'Biuret solution', 'Blue → purple'],
              ['Fat / oil', 'Ethanol, then water', 'Cloudy white emulsion']
            ] }
          }
        ],
        keyTerms: [
          ['Carbohydrate', 'A biological molecule made of carbon, hydrogen and oxygen, such as glucose, starch, glycogen and cellulose.'],
          ['Protein', 'A large molecule made of amino acids, containing carbon, hydrogen, oxygen and nitrogen.'],
          ['Fat', 'A molecule made from fatty acids and glycerol, containing carbon, hydrogen and oxygen.'],
          ['Reducing sugar', 'A sugar, such as glucose, that gives a positive result with Benedict’s solution.'],
          ['Glycogen', 'A storage carbohydrate made of glucose, found in the liver and muscles of animals.'],
          ['Emulsion', 'A mixture of tiny droplets of one liquid (e.g. fat) spread through another (e.g. water); appears cloudy white.']
        ],
        worked: [
          {
            q: 'Three unlabelled solutions are glucose, starch and egg-white protein. Plan how to identify each one using food tests. (4 marks)',
            steps: [
              'Pick one test for each molecule: iodine for starch, Benedict’s for reducing sugar, biuret for protein.',
              'Take a separate small sample of each solution for every test, so one test does not interfere with another.',
              'Iodine: the starch sample turns blue-black; the others stay orange-brown.',
              'Benedict’s (add, then heat in a water bath at about 80 °C): glucose goes from blue to brick-red. Biuret: egg white turns purple.'
            ],
            answer: 'The one that turns iodine blue-black is starch; the one that turns Benedict’s brick-red on heating is glucose; the one that turns biuret purple is the protein.'
          }
        ],
        mistakes: [
          'Forgetting to heat in the Benedict’s test. Without heating there is no colour change.',
          'Writing "iodine turns black". Say "orange-brown to blue-black" and give both the starting and the final colour.',
          'Saying "red" for a weak positive Benedict’s result. The colour depends on the amount: green means a little, brick-red means a lot.',
          'Saying proteins contain only C, H and O. They also contain nitrogen.',
          'Saying starch is made of amino acids or fats of glucose. Match each large molecule to the correct building block.'
        ],
        examTips: [
          'In a food test answer, give three things: the reagent, the method (e.g. heat for Benedict’s), and the colour change from start to end.',
          'Benedict’s is semi-quantitative: you can compare sugar content between samples by colour if volumes are equal.',
          'If a question gives results, work through each test separately and list what the food contains.'
        ]
      }
    ],
    questions: [
      { sub: 'B4.1', q: 'Which element is found in proteins but not in carbohydrates?', options: ['Carbon', 'Hydrogen', 'Nitrogen', 'Oxygen'], correct: 2, hint: 'Amino acids contain an amine group.', why: 'Proteins contain nitrogen (and sometimes sulfur). Carbon, hydrogen and oxygen are found in both carbohydrates and proteins.' },
      { sub: 'B4.1', q: 'Which molecule is made from fatty acids and glycerol?', options: ['Oil', 'Glycogen', 'Cellulose', 'Protein'], correct: 0, hint: 'Fats and ... are made the same way.', why: 'Fats and oils are made from fatty acids and glycerol. Glycogen and cellulose are made from glucose, and proteins from amino acids.' },
      { sub: 'B4.1', q: 'A solution is tested with Benedict’s solution and heated. It turns orange. A second sample is tested with biuret solution and stays blue. What does the food contain?', options: ['Protein only', 'Starch and reducing sugar', 'Protein and reducing sugar', 'Reducing sugar but no protein'], correct: 3, hint: 'Which test was positive and which negative?', why: 'Orange with Benedict’s shows reducing sugar is present. Biuret staying blue shows no protein. Starch was not tested, so we cannot say it is present.' },
      { sub: 'B4.1', q: 'Which large molecules are both made only from glucose?', options: ['Starch and protein', 'Glycogen and cellulose', 'Cellulose and fat', 'Fat and glycogen'], correct: 1, hint: 'Three polysaccharides are made of glucose.', why: 'Starch, glycogen and cellulose are all made of glucose. Proteins are made of amino acids and fats of fatty acids and glycerol.' },
      { sub: 'B4.1', q: 'A student shakes crushed peanut with ethanol, then pours the liquid into water. What result shows fat is present?', options: ['A purple colour', 'A blue-black colour', 'A brick-red precipitate', 'A cloudy white emulsion'], correct: 3, hint: 'Fat does not dissolve in water.', why: 'Fat dissolved in ethanol comes out as tiny droplets in water, forming a cloudy white emulsion. Purple is a positive biuret test, blue-black a positive iodine test and brick-red a positive Benedict’s test.' },
      { sub: 'B4.1', q: 'Which food test requires heating?', options: ['Benedict’s test', 'Iodine test', 'Biuret test', 'Ethanol emulsion test'], correct: 0, hint: 'Only one of the four tests uses a water bath.', why: 'Benedict’s solution must be heated in a water bath for a colour change. The iodine, biuret and emulsion tests work at room temperature.' },
      { sub: 'B4.1', q: 'Table sugar (sucrose) is tested with Benedict’s solution and heated. It stays blue. Why?', options: ['Sucrose is a protein', 'The water bath was too hot', 'Sucrose is not a reducing sugar', 'Sucrose contains no carbon'], correct: 2, hint: 'Benedict’s only detects one type of sugar.', why: 'Benedict’s detects reducing sugars such as glucose. Sucrose is not a reducing sugar, so it gives a negative result. Sucrose is a carbohydrate (it contains C, H and O), and a hot water bath is correct.' },
      { sub: 'B4.1', q: 'Four samples are tested with Benedict’s solution using equal volumes. Which colour shows the highest concentration of reducing sugar?', options: ['Green', 'Brick-red', 'Bright yellow', 'Clear blue'], correct: 1, hint: 'The colour sequence runs blue → green → yellow → orange → red.', why: 'The more reducing sugar, the further along the sequence: brick-red shows the most. Blue means none; green and yellow mean small amounts.' },
      { sub: 'B4.1', q: 'Biuret solution is added to egg white. What colour change is seen?', options: ['Orange-brown to blue-black', 'Clear to cloudy white', 'Blue to brick-red', 'Blue to purple'], correct: 3, hint: 'Egg white is mostly protein.', why: 'Protein turns biuret solution from blue to purple. Orange-brown to blue-black is starch, clear to cloudy is fat, and blue to brick-red is reducing sugar.' },
      { sub: 'B4.1', q: 'Which molecule is the main energy store in the liver and muscles of humans?', options: ['Starch', 'Cellulose', 'Glycogen', 'Amino acids'], correct: 2, hint: 'Animals store glucose in a form similar to starch.', why: 'Animals store glucose as glycogen in the liver and muscles. Starch is the plant store, cellulose forms plant cell walls, and amino acids are not stored in the body.' },
      { sub: 'B4.1', q: 'A food sample turns iodine blue-black and stays clear in the emulsion test. What can you conclude?', options: ['It contains starch but no fat', 'It contains fat but no starch', 'It contains protein and starch', 'It contains neither starch nor fat'], correct: 0, hint: 'Interpret each test separately.', why: 'Blue-black with iodine shows starch; a clear (non-cloudy) emulsion test shows no fat. Protein was not tested, so we cannot conclude anything about it.' },
      { sub: 'B4.1', q: 'Which elements are found in fats?', options: ['Carbon, hydrogen and oxygen', 'Carbon, hydrogen, oxygen and nitrogen', 'Carbon and hydrogen only', 'Carbon, oxygen and nitrogen'], correct: 0, hint: 'Fats and carbohydrates have the same elements.', why: 'Fats and oils contain carbon, hydrogen and oxygen only. Proteins also contain nitrogen (and sometimes sulfur).' },
      { sub: 'B4.1', q: 'Which large molecule is made by joining amino acids?', options: ['Starch', 'Glycogen', 'Protein', 'Cellulose'], correct: 2, hint: 'Amino acids are the units of one kind of molecule.', why: 'Proteins are chains of amino acids. Starch, glycogen and cellulose are all made from glucose.' },
      { sub: 'B4.1', q: 'What colour does iodine solution turn when starch is present?', options: ['Purple', 'Brick-red', 'Cloudy white', 'Blue-black'], correct: 3, hint: 'Iodine starts orange-brown.', why: 'Iodine solution turns from orange-brown to blue-black with starch. Purple is a positive biuret test, brick-red a positive Benedict’s test and a cloudy white emulsion a positive ethanol test for fats.' },
      { sub: 'B4.1', q: 'Which smaller molecule is cellulose made from?', options: ['Amino acids', 'Glucose', 'Fatty acids', 'Glycerol'], correct: 1, hint: 'Starch, glycogen and cellulose share the same building block.', why: 'Cellulose, like starch and glycogen, is made from glucose. Proteins are made from amino acids, and fats from fatty acids and glycerol.' },
      { sub: 'B4.1', q: 'Which polysaccharide makes up plant cell walls?', options: ['Glycogen', 'Starch', 'Cellulose', 'Sucrose'], correct: 2, hint: 'It is made of glucose and is very strong.', why: 'Cellulose is made of glucose and forms cell walls. Starch is the plant storage carbohydrate, glycogen the animal storage carbohydrate and sucrose a sugar, not a polysaccharide.' },
      { sub: 'B4.1', q: 'A food is tested with Benedict’s solution and stays blue, then with biuret solution and turns purple. Which food could it be?', options: ['Glucose solution', 'Olive oil', 'Potato starch', 'Egg white'], correct: 3, hint: 'Which one is mostly protein?', why: 'A purple biuret result shows protein and the blue Benedict’s result shows no reducing sugar: egg white fits. Glucose would turn Benedict’s brick-red; oil and starch would not give purple.' }
    ],
    written: [
      { sub: 'B4.1', q: 'Describe how you would test a sample of orange juice for reducing sugars. Include the result you would expect if reducing sugar is present.', marks: 4, markScheme: ['Add (equal volume of) Benedict’s solution to the juice', 'Heat in a water bath / at about 80 °C', 'for a few minutes', 'Positive: colour changes from blue', 'to green / yellow / orange / brick-red'] },
      { sub: 'B4.1', q: 'State the smaller molecules that make up (a) starch, (b) proteins and (c) fats.', marks: 3, markScheme: ['(a) glucose', '(b) amino acids', '(c) fatty acids and glycerol (both needed)'] },
      { sub: 'B4.1', q: 'A student has a white powder that may contain protein, starch or both. Describe how she could find out which are present, giving the results for each.', marks: 5, markScheme: ['Make a solution / suspension of the powder in water', 'Add iodine solution', 'Blue-black shows starch; stays orange-brown if no starch', 'Add biuret solution (to a fresh sample)', 'Purple shows protein; stays blue if no protein', 'Use a control (e.g. water) for comparison'] },
      { sub: 'B4.1', q: 'Describe how you would test a sample of milk to show that it contains fat. Give the result for a positive test.', marks: 3, markScheme: ['Mix / shake the sample with ethanol', 'Pour the ethanol into (an equal volume of) water / add water', 'A cloudy white emulsion forms if fat is present'] },
      { sub: 'B4.1', q: 'Starch, glycogen and cellulose are all made from glucose. State where each is found and what it is used for.', marks: 3, markScheme: ['Starch: (energy) store in plants', 'Glycogen: (energy) store in animals / liver and muscles', 'Cellulose: plant cell walls / strength / support'] }
    ]
  },
  {
    id: 'B5', strand: 'bio', emoji: '⚙️',
    title: 'Enzymes',
    subtitle: 'Biological catalysts, active site, temperature and pH',
    summary: 'Enzymes are proteins that speed up every chemical reaction in living things. Each enzyme has an active site with a shape that only fits its own substrate. Temperature and pH change the shape, so they change how fast the enzyme works.',
    subtopics: [
      {
        id: 'B5.1', title: 'Enzymes',
        objectives: [
          'Describe enzymes as proteins that are involved in all metabolic reactions, where they function as biological catalysts',
          'Investigate and describe the effect of changes in temperature and pH on enzyme activity'
        ],
        supplement: [
          'Describe and explain enzyme action with reference to the active site, enzyme–substrate complex, substrate and product',
          'Describe and explain the specificity of enzymes in terms of the complementary shape and fit of the active site with the substrate',
          'Explain the effect of changes in temperature on enzyme activity in terms of kinetic energy, shape and fit, frequency of effective collisions and denaturation',
          'Explain the effect of changes in pH on enzyme activity in terms of shape and fit and denaturation'
        ],
        notes: [
          {
            h: 'Enzymes are biological catalysts',
            body: 'A **catalyst** is a substance that **increases the rate of a chemical reaction and is not changed by the reaction**. **Enzymes** are **proteins** that act as **biological catalysts**.\n\nEnzymes are involved in **all metabolic reactions**: building large molecules (e.g. joining glucose into starch), breaking them down (e.g. digestion), respiration and photosynthesis. Without enzymes, these reactions would be far too slow at body temperature to keep an organism alive.\n\nBecause enzymes are not used up, a small amount can be used again and again.'
          },
          {
            h: 'How an enzyme works',
            body: 'Each enzyme has a region called the **active site** with a particular shape. The molecule the enzyme acts on is the **substrate**.\n\n1. The substrate collides with the enzyme and fits into the active site.\n2. An **enzyme–substrate complex** forms.\n3. The reaction happens and the **products** form.\n4. The products leave the active site; the enzyme is unchanged and can be used again.\n\n**Specificity**: the active site has a shape that is **complementary** to the substrate, so each enzyme catalyses only **one type of reaction**. Amylase’s active site fits starch, but not protein. This is often called the lock-and-key model.',
            sup: true
          },
          {
            h: 'Effect of temperature',
            body: 'As temperature rises from low values, enzyme activity **increases** up to an **optimum temperature** (about **37 °C** for most human enzymes). Above the optimum, activity **falls quickly** and eventually stops.\n\n**Explanation (Supplement):**\n- Up to the optimum, enzyme and substrate molecules gain **kinetic energy**, move faster and collide more often. There are more **effective collisions** per second, so more enzyme–substrate complexes form.\n- Above the optimum, bonds holding the enzyme in shape break. The **active site changes shape**, so the substrate no longer **fits**. The enzyme is **denatured**. Denaturation is **permanent**.\n- At low temperatures the enzyme is **inactive but not denatured**; it works again when warmed.',
            table: { head: ['Temperature / °C', '10', '20', '30', '40', '50', '60'], rows: [['Rate / arbitrary units', '8', '17', '33', '46', '20', '2']] }
          },
          {
            h: 'Effect of pH',
            body: 'Each enzyme has an **optimum pH** at which it works fastest. Most enzymes in the body work best near **pH 7**, but **protease in the stomach** (pepsin) works best at about **pH 2**, because the stomach contains hydrochloric acid. Pancreatic enzymes work best at about pH 8 in the small intestine.\n\n**Explanation (Supplement):** a pH far from the optimum changes the **shape of the active site**, so the substrate no longer fits and fewer enzyme–substrate complexes form. At extreme pH the enzyme is **denatured**.\n\nNote: kinetic energy is **not** relevant to pH. Do not mention it in pH answers.'
          },
          {
            h: 'Investigating enzyme activity',
            body: 'A common practical uses **amylase** and **starch**:\n\n- Mix amylase and starch in a test tube in a water bath at a set temperature (or with a buffer at a set pH).\n- Every 30 seconds, take a drop of the mixture and add it to iodine on a spotting tile.\n- Record the time when the iodine **stays orange-brown**: all the starch has been broken down.\n- Rate can be calculated as **1 ÷ time**.\n\nControl variables: volumes and concentrations of enzyme and substrate, pH (when changing temperature) and temperature (when changing pH). Let the solutions reach the bath temperature before mixing.\n\nAnother method uses **catalase** (in potato or liver) breaking down hydrogen peroxide; the rate is measured by counting oxygen bubbles or collecting gas in a syringe.'
          }
        ],
        keyTerms: [
          ['Catalyst', 'A substance that increases the rate of a chemical reaction and is not changed by the reaction.'],
          ['Enzyme', 'A protein that functions as a biological catalyst.'],
          ['Active site', 'The region of an enzyme where the substrate binds; its shape is complementary to the substrate.'],
          ['Substrate', 'The molecule that an enzyme acts on.'],
          ['Enzyme–substrate complex', 'The temporary structure formed when the substrate is bound in the active site.'],
          ['Denaturation', 'A permanent change in the shape of an enzyme’s active site, so the substrate can no longer fit.'],
          ['Optimum', 'The temperature or pH at which an enzyme works fastest.']
        ],
        worked: [
          {
            q: 'Amylase digests all the starch in 40 s at 35 °C and in 160 s at 15 °C. Calculate the rate at each temperature (rate = 1000 ÷ time) and explain the difference.',
            steps: [
              'Rate at 35 °C = 1000 ÷ 40 = 25 s⁻¹ (arbitrary units).',
              'Rate at 15 °C = 1000 ÷ 160 = 6.25 s⁻¹.',
              'The rate at 35 °C is 4 times faster.',
              'At 35 °C molecules have more kinetic energy, so more frequent effective collisions and more enzyme–substrate complexes form.'
            ],
            answer: '25 and 6.25 (arbitrary units). Higher kinetic energy at 35 °C gives more effective collisions between amylase and starch per second.'
          }
        ],
        mistakes: [
          'Saying enzymes are "killed" at high temperature. Enzymes are not alive; they are denatured.',
          'Saying the enzyme is denatured at low temperature. It is just less active; activity returns when warmed.',
          'Saying "the enzyme changes shape" without naming the active site. Say "the active site changes shape so the substrate no longer fits".',
          'Saying the substrate and active site are "the same shape". They are complementary in shape.'
        ],
        examTips: [
          'For temperature graphs, describe in sections: rate increases to an optimum at X °C, then decreases sharply to zero at Y °C. Quote values from the graph.',
          'Temperature explanation keywords: kinetic energy, effective collisions, enzyme–substrate complexes, active site shape, denatured.',
          'pH explanation keywords: active site shape changes, substrate no longer fits / complementary, denatured. No kinetic energy.'
        ]
      }
    ],
    questions: [
      { sub: 'B5.1', q: 'What are enzymes?', options: ['Carbohydrates that act as biological catalysts', 'Proteins that act as biological catalysts', 'Fats that store energy', 'Proteins that are used up in reactions'], correct: 1, hint: 'Two words: what they are made of and what they do.', why: 'Enzymes are proteins that function as biological catalysts. They are not carbohydrates or fats, and as catalysts they are not used up.' },
      { sub: 'B5.1', q: 'Why does an enzyme only catalyse one type of reaction?', options: ['Each enzyme contains a different element that only one substrate reacts with', 'Enzymes only work at one temperature, which suits only one reaction', 'The active site has a shape complementary to only one substrate', 'The substrate changes the enzyme permanently after the first reaction'], correct: 2, hint: 'Think about shape and fit.', why: 'Specificity comes from the complementary shape of the active site and the substrate. Enzymes work over a range of temperatures, and they are unchanged by the reaction.', sup: true },
      { sub: 'B5.1', q: 'Using the table (10 °C: 8, 20 °C: 17, 30 °C: 33, 40 °C: 46, 50 °C: 20, 60 °C: 2), between which temperatures is the optimum most likely to be?', options: ['30–50 °C', '10–20 °C', '50–60 °C', '0–10 °C'], correct: 0, hint: 'The highest rate recorded is at 40 °C, but the true peak could be either side.', why: 'The highest measured rate is at 40 °C, and the rate is lower at both 30 °C and 50 °C, so the true optimum lies somewhere between 30 and 50 °C. The other ranges are where the rate is clearly lower.' },
      { sub: 'B5.1', q: 'An enzyme is kept at 5 °C and shows almost no activity. It is then warmed to 37 °C and works normally. Why?', options: ['It was denatured at 5 °C, then its active site was rebuilt when it was warmed', 'Its active site was a different shape at 5 °C, so the substrate could not fit until it warmed up', 'New enzyme molecules were made in the test tube once it reached 37 °C', 'At 5 °C molecules had little kinetic energy, so few effective collisions; the enzyme was not denatured'], correct: 3, hint: 'Denaturation is permanent.', why: 'Low temperature only slows molecules down, so there are few effective collisions; the active site shape is unchanged, so activity returns on warming. Denaturation cannot be reversed, and no new enzyme is made in a test tube.', sup: true },
      { sub: 'B5.1', q: 'Which description of denaturation is correct?', options: ['The active site changes shape permanently and the substrate no longer fits', 'The enzyme is used up in the reaction, so no more product can be made', 'The enzyme molecules move too fast to bind to the substrate at high temperature', 'The substrate changes shape to fit the active site of the enzyme'], correct: 0, hint: 'It is about the enzyme’s own shape.', why: 'Denaturation is a permanent change in the shape of the active site, so the substrate is no longer complementary. Enzymes are never used up, and fast movement alone does not prevent binding.', sup: true },
      { sub: 'B5.1', q: 'Pepsin, a protease in the stomach, has an optimum pH of about 2. What happens to its activity when it enters the small intestine, at pH 8?', options: ['It increases, because pH 8 is closer to neutral', 'It stays the same, because pH does not affect enzymes', 'It decreases, because the active site shape changes', 'It decreases, because the molecules lose kinetic energy'], correct: 2, hint: 'pH 8 is far from pH 2.', why: 'pH far from the optimum changes the active site shape, so protein no longer fits and activity falls (pepsin is denatured). pH does affect enzymes, and kinetic energy depends on temperature, not pH.', sup: true },
      { sub: 'B5.1', q: 'In an amylase experiment, a drop of mixture is added to iodine every 30 s. What shows that all the starch has been digested?', options: ['The iodine turns blue-black', 'The iodine stays orange-brown', 'The mixture turns brick-red', 'The mixture turns purple'], correct: 1, hint: 'Iodine detects starch.', why: 'When no starch is left, iodine stays orange-brown. Blue-black shows starch is still present. Brick-red and purple are results of the Benedict’s and biuret tests, which are not used here.' },
      { sub: 'B5.1', q: 'Which statement explains why the rate of an enzyme reaction increases from 20 °C to 35 °C?', options: ['The enzyme becomes denatured, so its active site changes shape', 'The active site gets larger, so more substrate molecules can fit in', 'The substrate becomes a catalyst and speeds up its own breakdown', 'More frequent effective collisions between enzyme and substrate'], correct: 3, hint: 'Below the optimum, think about particle movement.', why: 'Higher temperature gives molecules more kinetic energy, so effective collisions are more frequent and more enzyme–substrate complexes form. Denaturation would reduce the rate, the active site does not grow, and the substrate is not a catalyst.', sup: true },
      { sub: 'B5.1', q: 'What is formed when a substrate binds to the active site of an enzyme?', options: ['An enzyme–substrate complex', 'A denatured enzyme molecule', 'A new, larger enzyme', 'An antibody–antigen complex'], correct: 0, hint: 'It is a temporary combination of the two.', why: 'The substrate in the active site forms an enzyme–substrate complex, which then forms products. The enzyme is not denatured or made new, and antibodies are part of the immune system.', sup: true },
      { sub: 'B5.1', q: 'A student investigates the effect of pH on catalase activity. Which variable must she keep the same?', options: ['pH', 'Volume of oxygen produced', 'Temperature', 'Time for 10 cm³ of oxygen to collect'], correct: 2, hint: 'pH is the independent variable; oxygen is what is measured.', why: 'Temperature affects enzyme activity, so it must be controlled. pH is the variable being changed, and oxygen volume or the time taken is the dependent variable being measured.' },
      { sub: 'B5.1', q: 'Which statement about enzymes is NOT true?', options: ['They are involved in all metabolic reactions in living cells', 'They are made of protein molecules with a specific shape', 'They speed up reactions as biological catalysts', 'They are permanently changed by the reaction they catalyse'], correct: 3, hint: 'Look again at the definition of a catalyst.', why: 'As catalysts, enzymes are not changed by the reaction and can be reused. The other three statements are true.' },
      { sub: 'B5.1', q: 'Why are enzymes important in living organisms?', options: ['They speed up reactions so that they happen fast enough to sustain life', 'They provide energy for reactions', 'They are used up in reactions to make products', 'They only work outside cells'], correct: 0, hint: 'They are catalysts.', why: 'Without enzymes, the reactions of metabolism would be far too slow at body temperature. Enzymes are not an energy source, are not used up, and most work inside cells.' },
      { sub: 'B5.1', q: 'What is the substrate of amylase?', options: ['Maltose', 'Starch', 'Protein', 'Fat'], correct: 1, hint: 'Amylase breaks it down.', why: 'Amylase breaks down starch (its substrate) to maltose (its product). Proteases act on proteins and lipases on fats.' },
      { sub: 'B5.1', q: 'An enzyme is boiled and then cooled to 37 °C. What happens to its activity?', options: ['It returns to normal', 'It doubles', 'It stays at zero because the enzyme is denatured', 'It increases slowly over time'], correct: 2, hint: 'Is denaturation reversible?', why: 'Boiling changes the shape of the active site permanently. Cooling does not restore the shape, so the enzyme remains denatured and inactive.' },
      { sub: 'B5.1', q: 'A protease from the small intestine works best at pH 8. In a solution of pH 3 its activity is very low. Why?', options: ['The low pH gives the molecules less kinetic energy', 'The substrate is destroyed by acid', 'The enzyme is used up at low pH', 'The low pH changes the shape of the active site so the substrate fits less well'], correct: 3, hint: 'pH does not change kinetic energy.', why: 'A pH far from the optimum changes the shape of the active site, so fewer enzyme–substrate complexes form; at extremes the enzyme is denatured. pH has no effect on kinetic energy, and enzymes are not used up.', sup: true },
      { sub: 'B5.1', q: 'Which change to an amylase experiment would NOT make it a fair test of temperature?', options: ['Using the same volume of starch at each temperature', 'Using a different concentration of amylase at each temperature', 'Using buffer of the same pH', 'Leaving the tubes in the water bath for the same time before mixing'], correct: 1, hint: 'Only one variable should change.', why: 'Changing the amylase concentration as well as the temperature means you cannot tell which caused any change in rate. Volume, pH and time in the bath should all be kept the same.' },
      { sub: 'B5.1', q: 'Above the optimum temperature, why does the rate of an enzyme reaction fall?', options: ['Molecules move more slowly', 'The substrate runs out faster', 'Bonds holding the enzyme’s shape break, so the active site changes shape', 'The enzyme starts to reproduce'], correct: 2, hint: 'Think about the shape of the active site.', why: 'Above the optimum, bonds holding the protein in shape break, the active site changes shape and the substrate no longer fits: the enzyme is denatured. Molecules move faster, not slower.', sup: true }
    ],
    written: [
      { sub: 'B5.1', q: 'The graph of rate against temperature for a human enzyme rises from 10 °C to a peak at 40 °C and falls to zero at 60 °C. Explain the shape of this graph.', marks: 6, markScheme: ['From 10 °C to 40 °C rate increases as temperature increases', 'Molecules gain kinetic energy / move faster', 'More (frequent) effective collisions between enzyme and substrate / more enzyme–substrate complexes form', 'Optimum (temperature) at 40 °C', 'Above 40 °C the active site changes shape / bonds break', 'Substrate no longer fits / not complementary', 'Enzyme denatured; at 60 °C all enzyme denatured so rate is zero'], sup: true },
      { sub: 'B5.1', q: 'Describe how you could investigate the effect of pH on the rate at which amylase breaks down starch.', marks: 5, markScheme: ['Use buffer solutions to give a range of pH values (at least 3, e.g. pH 4, 6, 7, 8, 10)', 'Mix fixed volumes of amylase, starch and buffer', 'Keep temperature constant using a water bath', 'Take samples at regular intervals (e.g. every 30 s) and add to iodine on a spotting tile', 'Record time when iodine no longer turns blue-black / stays orange-brown', 'Calculate rate as 1 ÷ time / repeat and calculate a mean'] },
      { sub: 'B5.1', q: 'Explain why each enzyme only catalyses one particular reaction.', marks: 3, markScheme: ['Enzyme has an active site with a specific shape', 'Active site is complementary to the shape of (only) one substrate', 'Only that substrate fits / can form an enzyme–substrate complex'], sup: true },
      { sub: 'B5.1', q: 'Describe how an enzyme catalyses the breakdown of its substrate. Use the terms active site and enzyme–substrate complex.', marks: 4, markScheme: ['Substrate collides with / fits into the active site (of the enzyme)', 'Active site has a shape complementary to the substrate', 'An enzyme–substrate complex forms', 'Substrate is broken down into products, which leave the active site', 'Enzyme is unchanged / can be used again'], sup: true },
      { sub: 'B5.1', q: 'Amylase is mixed with starch at 20 °C, 35 °C and 70 °C. Predict the time taken for the starch to disappear at each temperature, compared with the others, and explain your predictions.', marks: 5, markScheme: ['Fastest / shortest time at 35 °C (near the optimum)', 'Slower at 20 °C because molecules have less kinetic energy', 'so fewer (effective) collisions / fewer enzyme–substrate complexes', 'At 70 °C the starch does not disappear / reaction stops', 'because the amylase is denatured / active site changes shape'] },
      { sub: 'B5.1', q: 'A student measures how long amylase takes to break down starch at different pH values. The temperature is kept at 35 °C.\n(a) State the optimum pH shown by these results.\n(b) Calculate the rate of reaction at pH 7, using rate = 1000 ÷ time.\n(c) Explain why the reaction is very slow at pH 3.', marks: 5, markScheme: ['(a) pH 7', '(b) 1000 ÷ 50 = 20', '(c) The enzyme is denatured', 'The shape of the active site changes', 'so the substrate / starch no longer fits (into) the active site'], model: 'The optimum pH is 7, because the starch is broken down in the shortest time. The rate at pH 7 is 1000 ÷ 50 = 20. At pH 3 the enzyme is denatured. The shape of the active site has changed, so starch no longer fits into it.', table: { head: ['pH', 'Time for starch to disappear / s'], rows: [['3', 'more than 1200'], ['5', '250'], ['6', '80'], ['7', '50'], ['8', '110']] }, sup: true }
    ]
  },
  {
    id: 'B6', strand: 'bio', emoji: '🌿',
    title: 'Plant nutrition',
    subtitle: 'Photosynthesis, limiting factors, mineral ions and leaf structure',
    summary: 'Plants make their own carbohydrates by photosynthesis, using light energy, carbon dioxide and water. This topic covers the equations, how plants use the glucose they make, the factors that limit the rate, and how a leaf is built to do the job well.',
    subtopics: [
      {
        id: 'B6.1', title: 'Photosynthesis',
        objectives: [
          'Describe photosynthesis as the process by which plants synthesise carbohydrates from raw materials using energy from light',
          'State the word equation for photosynthesis: carbon dioxide + water → glucose + oxygen, in the presence of light and chlorophyll',
          'State that chlorophyll is a green pigment that is found in chloroplasts',
          'Investigate and understand the need for chlorophyll, light and carbon dioxide for photosynthesis'
        ],
        supplement: [
          'State the balanced symbol equation for photosynthesis: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂',
          'State that chlorophyll transfers energy from light into energy in chemicals, for the synthesis of carbohydrates',
          'Outline the subsequent use and storage of the carbohydrates made in photosynthesis: starch, cellulose, glucose for respiration, sucrose for transport, nectar',
          'Explain the importance of nitrate ions for making amino acids and magnesium ions for making chlorophyll',
          'Understand and describe the effects of varying light intensity, carbon dioxide concentration and temperature on the rate of photosynthesis',
          'Understand and describe the effect of light and dark conditions on gas exchange in an aquatic plant using hydrogencarbonate indicator solution'
        ],
        notes: [
          {
            h: 'What photosynthesis is',
            body: '**Photosynthesis is the process by which plants synthesise carbohydrates from raw materials using energy from light.**\n\nThe raw materials are **carbon dioxide** (from the air, through stomata) and **water** (from the soil, through roots and xylem).\n\n**Word equation:** carbon dioxide + water → glucose + oxygen (in the presence of **light** and **chlorophyll**)\n\n**Balanced symbol equation (Supplement):** 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂\n\n**Chlorophyll** is a **green pigment** found in **chloroplasts**. It absorbs light, and **transfers energy from light into energy in chemicals** (glucose) for the synthesis of carbohydrates.'
          },
          {
            h: 'Proving what photosynthesis needs',
            body: 'Glucose made in photosynthesis is quickly turned into **starch**, so testing a leaf for starch shows whether it has photosynthesised.\n\n**Testing a leaf for starch:**\n1. **Destarch** the plant first by keeping it in the dark for 48 hours, so any starch already present is used up.\n2. Boil the leaf in water for about 30 s to kill it and break down cell membranes, so iodine can get in.\n3. Put the leaf in hot **ethanol** (heated in a water bath, never over a flame: ethanol is flammable) to remove the chlorophyll.\n4. Dip in water to soften it, spread on a tile and add **iodine solution**. Blue-black = starch present.\n\n**Experiments:**\n- **Chlorophyll**: use a **variegated** leaf (green and white). Only the green parts go blue-black.\n- **Light**: cover part of a leaf with black paper or foil. Only the uncovered part goes blue-black.\n- **Carbon dioxide**: enclose a leaf in a flask with **soda lime** or sodium hydroxide, which absorbs CO₂. That leaf stays orange-brown; a control leaf without soda lime goes blue-black.'
          },
          {
            h: 'What the plant does with the carbohydrate',
            body: 'The glucose made in photosynthesis has several uses:\n\n- **Starch** as an **energy store** (insoluble, so it does not affect osmosis), e.g. in leaves, potatoes and seeds.\n- **Cellulose** to build **cell walls**.\n- **Glucose** used in **respiration** to provide energy.\n- **Sucrose** for **transport in the phloem** to other parts of the plant.\n- **Nectar** (sugary liquid) to **attract insects for pollination**.\n\nPlants also use sugars with **mineral ions** to make other molecules:\n- **Nitrate ions** are needed to make **amino acids** (and so proteins). Shortage causes poor, stunted growth and yellowing older leaves.\n- **Magnesium ions** are needed to make **chlorophyll**. Shortage causes yellowing between the veins (chlorosis), so less light is absorbed and less photosynthesis happens.',
            sup: true
          },
          {
            h: 'Limiting factors',
            body: 'The rate of photosynthesis depends on **light intensity**, **carbon dioxide concentration** and **temperature**. Whichever is in shortest supply **limits** the rate.\n\n- **Light intensity**: as it increases, rate increases, then levels off. On the level part, something else (CO₂ or temperature) is limiting.\n- **Carbon dioxide concentration**: same shape: rate increases then levels off.\n- **Temperature**: photosynthesis is controlled by **enzymes**. Rate rises to an optimum, then falls as enzymes are **denatured**.\n\nIf raising one factor does not raise the rate, that factor is **not** the limiting one. Growers use this in greenhouses: they add heaters, lamps and extra CO₂ (e.g. from paraffin burners) to increase crop yield, but only up to the point where it pays.\n\n**Measuring the rate:** count bubbles of oxygen from pondweed (e.g. *Elodea*) per minute, or collect the gas in a syringe or measuring cylinder. Change light intensity by moving a lamp; keep temperature constant (use an LED or a heat filter) and add sodium hydrogencarbonate to supply CO₂.',
            sup: true
          },
          {
            h: 'Hydrogencarbonate indicator and gas exchange',
            body: '**Hydrogencarbonate indicator** changes colour with the carbon dioxide concentration:\n\n- **Yellow**: high CO₂ (more than in air).\n- **Orange-red**: CO₂ the same as air (starting colour).\n- **Purple / magenta**: low CO₂ (less than in air).\n\nAn aquatic plant in sealed tubes of indicator:\n- **Bright light**: photosynthesis is faster than respiration, so the plant takes in more CO₂ than it gives out. CO₂ falls; indicator turns **purple**.\n- **Dim light**: photosynthesis rate equals respiration rate (compensation point). No net change; stays **orange-red**.\n- **Dark**: only respiration happens, so CO₂ is released. Indicator turns **yellow**.\n\nA control tube with **no plant** (or a glass rod) shows that the plant is causing the change.',
            sup: true,
            table: { head: ['Condition', 'Processes', 'Net CO₂', 'Indicator colour'], rows: [['Dark', 'Respiration only', 'Increases', 'Yellow'], ['Dim light', 'Photosynthesis = respiration', 'No change', 'Orange-red'], ['Bright light', 'Photosynthesis > respiration', 'Decreases', 'Purple']] }
          }
        ],
        keyTerms: [
          ['Photosynthesis', 'The process by which plants synthesise carbohydrates from raw materials using energy from light.'],
          ['Chlorophyll', 'A green pigment found in chloroplasts that transfers energy from light into energy in chemicals.'],
          ['Limiting factor', 'Something present in short supply that stops the rate of a process from increasing.'],
          ['Destarching', 'Keeping a plant in the dark for about 48 hours so that it uses up its stored starch.'],
          ['Variegated leaf', 'A leaf with green areas (with chlorophyll) and white areas (without chlorophyll).'],
          ['Hydrogencarbonate indicator', 'An indicator that is yellow at high CO₂, orange-red at atmospheric CO₂ and purple at low CO₂.']
        ],
        worked: [
          {
            sup: true, q: 'A pondweed gives 12 bubbles per minute with a lamp at 40 cm and 45 bubbles per minute at 10 cm. Moving it to 5 cm gives 46 bubbles per minute. Explain these results.',
            steps: [
              'Moving the lamp closer increases light intensity.',
              'From 40 cm to 10 cm the rate rises from 12 to 45 bubbles per minute, so light intensity was the limiting factor.',
              'From 10 cm to 5 cm the rate barely changes (45 to 46).',
              'So light is no longer limiting; another factor, such as carbon dioxide concentration or temperature, is now limiting.'
            ],
            answer: 'Light intensity limits the rate at low intensities; at high intensities CO₂ concentration or temperature becomes the limiting factor.'
          }
        ],
        mistakes: [
          'Saying plants get their food from the soil. They make carbohydrates from CO₂ and water; the soil only supplies water and mineral ions.',
          'Writing that chlorophyll "makes" or "absorbs" energy into glucose loosely. Say "chlorophyll transfers energy from light into energy in chemicals".',
          'Forgetting that plants respire all the time, in light and dark. In the dark they only respire.',
          'Heating ethanol over a Bunsen flame. Ethanol is flammable; use a water bath.'
        ],
        examTips: [
          'In limiting factor graphs, say which factor is limiting on the rising part (the one on the x-axis) and that another factor is limiting on the plateau.',
          'For each step of the starch test, give a reason: boiling breaks membranes, ethanol removes chlorophyll so the colour change is visible.',
          'In hydrogencarbonate questions, always compare the rates of photosynthesis and respiration.'
        ]
      },
      {
        id: 'B6.2', title: 'Leaf structure',
        objectives: [
          'State that most leaves have a large surface area and are thin, and explain how these features are adaptations for photosynthesis',
          'Identify in diagrams and images the structures in the leaf of a dicotyledonous plant: chloroplasts, cuticle, guard cells and stomata, upper and lower epidermis, palisade mesophyll, spongy mesophyll, air spaces, vascular bundles, xylem and phloem'
        ],
        supplement: [
          'Explain how these leaf structures adapt leaves for photosynthesis'
        ],
        notes: [
          {
            h: 'The shape of a leaf',
            body: 'Most leaves are **broad** and **thin**.\n\n- A **large surface area** absorbs more **light** and allows more **carbon dioxide** to diffuse in.\n- Being **thin** gives a **short diffusion distance** for CO₂ to reach the mesophyll cells, and lets light reach all the cells.\n\nLeaves are held out on stalks (petioles) and arranged so they shade each other as little as possible.'
          },
          {
            h: 'Layers in a cross-section',
            body: 'From top to bottom, a dicotyledonous leaf contains:\n\n1. **Waxy cuticle**: thin, waterproof, transparent layer.\n2. **Upper epidermis**: one layer of transparent cells with no chloroplasts.\n3. **Palisade mesophyll**: tall, tightly packed cells with **many chloroplasts**.\n4. **Spongy mesophyll**: rounded, loosely packed cells with fewer chloroplasts and large **air spaces** between them.\n5. **Vascular bundle** (vein): **xylem** (towards the upper side) and **phloem** (towards the lower side).\n6. **Lower epidermis** with many **stomata**, each surrounded by two **guard cells**.\n\nYou must be able to identify all of these on diagrams and photomicrographs.'
          },
          {
            h: 'How each structure helps photosynthesis',
            body: 'Link every structure to a job.',
            sup: true,
            table: { head: ['Structure', 'Adaptation for photosynthesis'], rows: [
              ['Waxy cuticle', 'Transparent so light passes through; waterproof to reduce water loss'],
              ['Upper epidermis', 'Transparent (no chloroplasts) so light reaches the palisade layer'],
              ['Palisade mesophyll', 'Many chloroplasts, near the upper surface to absorb most light; main site of photosynthesis'],
              ['Chloroplasts', 'Contain chlorophyll to absorb light; can move within cells towards light'],
              ['Spongy mesophyll and air spaces', 'Air spaces allow CO₂ to diffuse to all mesophyll cells; large surface area of cells for gas exchange'],
              ['Stomata', 'Allow CO₂ to diffuse in and O₂ to diffuse out'],
              ['Guard cells', 'Open and close the stomata, controlling gas exchange and water loss'],
              ['Xylem', 'Brings water (a raw material) to the leaf; supports the leaf'],
              ['Phloem', 'Carries sucrose made in photosynthesis away to other parts of the plant']
            ] }
          }
        ],
        keyTerms: [
          ['Cuticle', 'A waxy, waterproof, transparent layer on the surface of the leaf that reduces water loss.'],
          ['Stoma (plural stomata)', 'A pore, mainly in the lower epidermis, through which gases diffuse into and out of the leaf.'],
          ['Guard cells', 'A pair of cells around each stoma that open and close it.'],
          ['Palisade mesophyll', 'Layer of tall, tightly packed leaf cells containing many chloroplasts; the main site of photosynthesis.'],
          ['Spongy mesophyll', 'Layer of loosely packed leaf cells with air spaces between them for gas exchange.'],
          ['Vascular bundle', 'A group of xylem and phloem tissues; a leaf vein.']
        ],
        worked: [
          {
            sup: true, q: 'Explain how the palisade mesophyll layer is adapted for photosynthesis. (3 marks)',
            steps: [
              'Name the feature, then say what it does for photosynthesis: each pair earns marks.',
              'Feature 1: the cells contain many chloroplasts, so they absorb a lot of light.',
              'Feature 2: the layer is near the upper surface, under a transparent epidermis, so it gets the most light.',
              'Feature 3: the cells are tall and closely packed, so many chloroplasts fit into the light-facing layer.'
            ],
            answer: 'The palisade cells contain many chloroplasts to absorb light, they are near the top of the leaf under a transparent epidermis so they receive the most light, and they are tightly packed so many fit in the layer.'
          }
        ],
        mistakes: [
          'Saying the cuticle is there to "protect the leaf". Give the reason: waterproof to reduce water loss, and transparent to let light through.',
          'Saying stomata let "air" in. Name the gases: carbon dioxide in, oxygen and water vapour out.',
          'Mixing up the positions of xylem and phloem in a leaf vein. Xylem is towards the upper surface.'
        ],
        examTips: [
          'For "explain how the leaf is adapted" questions, pair each feature with its effect: "air spaces allow carbon dioxide to diffuse to the mesophyll cells".',
          'Remember the palisade layer is near the top because that is where most light falls.'
        ]
      }
    ],
    questions: [
      { sub: 'B6.1', q: 'Which is the balanced symbol equation for photosynthesis?', options: ['C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O', '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂', '6CO₂ + 12H₂O → C₆H₁₂O₆ + 6O₂', 'CO₂ + H₂O → C₆H₁₂O₆ + O₂'], correct: 1, hint: 'Reactants are carbon dioxide and water.', why: '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ is balanced (6 C, 12 H, 18 O on each side). The first option is aerobic respiration, the third has too much hydrogen and oxygen on the left, and the last is not balanced.', sup: true },
      { sub: 'B6.1', q: 'A variegated leaf from a destarched plant is left in light for 6 hours and tested with iodine. Which result is expected?', options: ['The whole leaf turns blue-black', 'The white parts turn blue-black and the green parts stay orange-brown', 'Only the green parts turn blue-black', 'The whole leaf stays orange-brown'], correct: 2, hint: 'Which parts contain chlorophyll?', why: 'Only the green parts contain chlorophyll, so only they photosynthesise and make starch. The white parts have no chlorophyll and stay orange-brown. The whole leaf staying orange-brown would mean no photosynthesis at all.' },
      { sub: 'B6.1', q: 'Why is a plant kept in the dark for 48 hours before a starch test experiment?', options: ['To use up the starch already in its leaves', 'To make its leaves absorb more iodine', 'To kill the leaf cells', 'To increase the amount of chlorophyll'], correct: 0, hint: 'You want any starch found to be made during the experiment.', why: 'Destarching removes existing starch, so any starch found afterwards must have been made during the experiment. Killing cells is done by boiling, and darkness does not increase chlorophyll.' },
      { sub: 'B6.1', q: 'Which mineral ion is needed to make chlorophyll?', options: ['Nitrate', 'Calcium', 'Iron', 'Magnesium'], correct: 3, hint: 'Lack of it causes yellow leaves.', why: 'Magnesium ions are needed to make chlorophyll. Nitrate is needed for amino acids. Calcium and iron are minerals in the human diet section, not the plant ones on this syllabus.', sup: true },
      { sub: 'B6.1', q: 'In a greenhouse at 15 °C, increasing light intensity no longer increases the rate of photosynthesis. Which change is most likely to increase the rate?', options: ['Increasing light intensity further with extra lamps', 'Increasing the carbon dioxide concentration or temperature', 'Removing some leaves so more light reaches the rest', 'Adding more water to the soil around the roots'], correct: 1, hint: 'If light is not limiting, something else is.', why: 'Once the rate stops rising with light, another factor such as CO₂ concentration or temperature is limiting, so increasing one of these raises the rate. More light has no effect, removing leaves reduces photosynthesis, and water is rarely limiting.', sup: true },
      { sub: 'B6.1', q: 'Tubes of hydrogencarbonate indicator contain pondweed. One is kept in bright light, one in the dark. What colours are expected after 2 hours?', options: ['Light: yellow; dark: purple', 'Both stay orange-red', 'Light: purple; dark: yellow', 'Both turn purple'], correct: 2, hint: 'Which process increases CO₂ and which decreases it?', why: 'In bright light, photosynthesis is faster than respiration, so CO₂ falls and the indicator turns purple. In the dark, only respiration occurs, CO₂ rises and it turns yellow. The first option has the colours reversed.', sup: true },
      { sub: 'B6.1', q: 'Which use of carbohydrate in a plant is matched correctly?', options: ['Starch: transport in the phloem to the roots', 'Sucrose: building cell walls in new cells', 'Cellulose: energy store in seeds and roots', 'Nectar: attracting insects for pollination'], correct: 3, hint: 'Check each pair carefully.', why: 'Nectar is a sugary liquid that attracts insects for pollination. Sucrose is transported in the phloem, cellulose builds cell walls and starch is the energy store.', sup: true },
      { sub: 'B6.1', q: 'What is the role of chlorophyll in photosynthesis?', options: ['It transfers energy from light into energy in chemicals', 'It absorbs carbon dioxide from the air in the leaf', 'It stores starch made in the chloroplasts', 'It makes water as a product of the reaction'], correct: 0, hint: 'It is a pigment.', why: 'Chlorophyll is a green pigment that transfers energy from light into energy in chemicals for making carbohydrates. CO₂ diffuses in through stomata, starch is stored in chloroplasts and other organelles, and water is a reactant, not a product.', sup: true },
      { sub: 'B6.1', q: 'A plant grown in a solution lacking nitrate ions shows poor growth. Why?', options: ['It cannot make chlorophyll for photosynthesis', 'It cannot make amino acids and so cannot make proteins', 'It cannot absorb water through its root hair cells', 'It cannot make glucose by photosynthesis'], correct: 1, hint: 'Which elements do proteins contain that sugars do not?', why: 'Nitrate supplies nitrogen to make amino acids, and so proteins for growth. Magnesium is needed for chlorophyll, water uptake is by osmosis, and glucose can still be made by photosynthesis.', sup: true },
      { sub: 'B6.2', q: 'Which leaf tissue contains the most chloroplasts?', options: ['Spongy mesophyll', 'Upper epidermis', 'Palisade mesophyll', 'Xylem'], correct: 2, hint: 'It lies just below the upper epidermis.', why: 'Palisade mesophyll cells are packed with chloroplasts and are the main site of photosynthesis. Spongy mesophyll has fewer, the upper epidermis has none (so light passes through), and xylem cells are dead and have none.' },
      { sub: 'B6.2', q: 'What is the function of the air spaces in the spongy mesophyll?', options: ['To store water for use in photosynthesis', 'To store starch made in the palisade layer', 'To absorb light that passes through the upper layers', 'To allow carbon dioxide to diffuse to the mesophyll cells'], correct: 3, hint: 'Gases need a route through the leaf.', why: 'Air spaces let CO₂ diffuse from the stomata to all the mesophyll cells (and O₂ out). They do not store water or starch or absorb light.', sup: true },
      { sub: 'B6.2', q: 'Why are most leaves thin?', options: ['To give a short diffusion distance for carbon dioxide', 'To reduce the number of chloroplasts', 'To make them lighter for falling in autumn', 'To increase water loss'], correct: 0, hint: 'Think about gases moving into cells.', why: 'Being thin gives a short diffusion distance for CO₂ to reach photosynthesising cells, and lets light reach them. It is not about having fewer chloroplasts, and increased water loss would be a disadvantage.' },
      { sub: 'B6.1', q: 'What is the word equation for photosynthesis?', options: ['glucose + oxygen → carbon dioxide + water', 'carbon dioxide + water → glucose + oxygen', 'carbon dioxide + oxygen → glucose + water', 'water + oxygen → glucose + carbon dioxide'], correct: 1, hint: 'Light energy and chlorophyll are needed.', why: 'Photosynthesis makes glucose and oxygen from carbon dioxide and water, using light energy absorbed by chlorophyll. The first option is the equation for aerobic respiration.' },
      { sub: 'B6.1', q: 'Which factor is limiting the rate of photosynthesis of a plant in a sunny greenhouse on a very cold morning?', options: ['Light intensity', 'Water', 'Temperature', 'Chlorophyll'], correct: 2, hint: 'Which factor is in short supply?', why: 'In bright light the light intensity is not limiting; a low temperature slows the enzymes that control photosynthesis, so temperature limits the rate.', sup: true },
      { sub: 'B6.1', q: 'Pondweed is moved closer to a lamp and gives off more bubbles per minute. What gas is in the bubbles, and why does the number rise?', options: ['Oxygen; light intensity is higher', 'Carbon dioxide; respiration is faster', 'Oxygen; the temperature of the water falls', 'Nitrogen; the plant takes in more air'], correct: 0, hint: 'Which gas does photosynthesis release?', why: 'Photosynthesis releases oxygen. Nearer the lamp the light intensity is higher, so (while light is limiting) the rate of photosynthesis rises. Respiration gives out carbon dioxide but does not depend on light.' },
      { sub: 'B6.1', q: 'Why do plants need nitrate ions?', options: ['To make chlorophyll', 'To make starch', 'To make cellulose', 'To make amino acids and proteins'], correct: 3, hint: 'Which molecules contain nitrogen?', why: 'Nitrate ions supply the nitrogen needed to make amino acids and so proteins. Magnesium ions are needed for chlorophyll; starch and cellulose contain no nitrogen.', sup: true },
      { sub: 'B6.2', q: 'What is the function of the guard cells?', options: ['To absorb light for photosynthesis', 'To open and close the stomata', 'To transport water to the leaf', 'To protect the leaf from insects'], correct: 1, hint: 'They are found in pairs on the lower surface.', why: 'Guard cells change shape to open and close the stomata, controlling gas exchange and water loss.' },
      { sub: 'B6.2', q: 'Why is the upper epidermis of a leaf transparent?', options: ['To let carbon dioxide through', 'To reduce water loss', 'To let light reach the palisade mesophyll', 'To store starch'], correct: 2, hint: 'The cells below it photosynthesise.', why: 'A transparent epidermis lets light pass through to the palisade cells, which contain the most chloroplasts. The waxy cuticle, not transparency, reduces water loss.' },
      { sub: 'B6.2', q: 'What is the function of the waxy cuticle on the upper surface of a leaf?', options: ['To absorb most of the light for photosynthesis', 'To reduce the loss of water from the leaf', 'To let carbon dioxide into the leaf', 'To carry sucrose away from the leaf'], correct: 1, hint: 'Wax is waterproof.', why: 'The cuticle is a waterproof, transparent layer. It reduces water loss but still lets light through to the cells below.', sup: true },
      { sub: 'B6.2', q: 'In which order does light pass through these layers when it shines on the top of a leaf?', options: ['Lower epidermis, spongy mesophyll, cuticle, palisade mesophyll', 'Cuticle, palisade mesophyll, upper epidermis, spongy mesophyll', 'Cuticle, upper epidermis, palisade mesophyll, spongy mesophyll', 'Upper epidermis, cuticle, spongy mesophyll, palisade mesophyll'], correct: 2, hint: 'The wax is on the outside, and the cells with most chloroplasts are near the top.', why: 'From the top: cuticle, upper epidermis, palisade mesophyll, spongy mesophyll, lower epidermis.' },
      { sub: 'B6.2', q: 'Through which structures does carbon dioxide enter a leaf?', options: ['Stomata', 'Palisade cells', 'Root hairs', 'Xylem vessels'], correct: 0, hint: 'They are small pores, mostly on the lower surface.', why: 'Carbon dioxide diffuses in through the stomata, then through the air spaces to the mesophyll cells.' }
    ],
    written: [
      { sub: 'B6.1', q: 'Describe how you would show that light is needed for photosynthesis, using a potted plant, black paper and iodine solution.', marks: 6, markScheme: ['Destarch the plant by keeping it in the dark for 48 hours', 'Cover part of a leaf (both sides) with black paper / foil', 'Place the plant in light for several hours', 'Remove leaf; boil in water (to break membranes / kill it)', 'Place in hot ethanol (in a water bath) to remove chlorophyll', 'Add iodine solution', 'Covered part stays orange-brown / uncovered part turns blue-black'] },
      { sub: 'B6.1', q: 'A student measures the rate of photosynthesis of pondweed at different light intensities. The rate increases as light intensity increases, then stays constant. (a) Explain the shape of the graph. (b) Suggest how the student could increase the rate on the level part.', marks: 4, markScheme: ['(a) Rising part: light intensity is the limiting factor', 'More light gives more energy for photosynthesis, so rate increases', 'Level part: light is no longer limiting / another factor is limiting (CO₂ concentration or temperature)', '(b) Increase CO₂ concentration (e.g. add sodium hydrogencarbonate)', 'or increase the temperature (towards the optimum)'], sup: true },
      { sub: 'B6.2', q: 'Explain how three features of the internal structure of a leaf adapt it for photosynthesis.', marks: 6, markScheme: ['Palisade mesophyll near upper surface', 'with many chloroplasts to absorb (more) light', 'Air spaces in spongy mesophyll', 'allow CO₂ to diffuse to (all) mesophyll cells', 'Stomata (in lower epidermis)', 'let CO₂ diffuse in / O₂ out', 'Xylem (in vascular bundle) brings water', 'Transparent epidermis / cuticle lets light through to mesophyll'], sup: true },
      { sub: 'B6.1', q: 'Explain why a plant with yellow leaves growing in soil lacking magnesium ions grows less than a plant in soil with magnesium ions.', marks: 3, markScheme: ['Magnesium is needed to make chlorophyll', 'Less chlorophyll so less light absorbed', 'Less photosynthesis / less glucose made, so less energy or materials for growth'], sup: true },
      { sub: 'B6.1', q: 'Describe how hydrogencarbonate indicator could be used to show that a leaf takes in carbon dioxide in the light. Include a control.', marks: 5, markScheme: ['Place a leaf in a tube of hydrogencarbonate indicator (sealed with a bung)', 'Put the tube in bright light (for a few hours)', 'Control: identical tube with no leaf / tube covered with foil', 'Indicator turns from orange / red to purple in the light', 'because carbon dioxide is removed / used in photosynthesis', 'Control stays orange / red (or turns yellow if covered, as respiration adds CO₂)'] },
      { sub: 'B6.2', q: 'Explain how the structure of the spongy mesophyll and the stomata help a leaf to obtain carbon dioxide.', marks: 4, markScheme: ['Stomata (open) let carbon dioxide diffuse into the leaf', 'Spongy mesophyll has large air spaces', 'so carbon dioxide can diffuse quickly to the mesophyll cells', 'Cells have a large (moist) surface area for gas exchange'] },
      { sub: 'B6.1', q: 'The table shows the rate of photosynthesis of a pondweed at different concentrations of carbon dioxide. The light intensity and temperature are constant.\n(a) Describe the effect of increasing the carbon dioxide concentration.\n(b) State the factor that limits the rate between 0.02% and 0.08%.\n(c) Suggest what limits the rate above 0.12% and how the student could test this idea.', marks: 5, markScheme: ['(a) The rate increases as carbon dioxide concentration increases', 'and then stays constant / stays the same / levels off (above 0.12%)', '(b) Carbon dioxide concentration', '(c) Light intensity / temperature is limiting', 'Repeat with a higher light intensity / temperature and see if the rate increases'], model: 'The rate of photosynthesis increases as the carbon dioxide concentration increases, and then it levels off and stays constant above 0.12%. Between 0.02% and 0.08% the limiting factor is the carbon dioxide concentration. Above 0.12% another factor such as light intensity is limiting. She could repeat the experiment with a higher light intensity and see if the rate increases.', table: { head: ['Carbon dioxide concentration / %', 'Rate / bubbles per minute'], rows: [['0.02', '6'], ['0.04', '12'], ['0.08', '22'], ['0.12', '27'], ['0.16', '27']] }, sup: true }
    ]
  },
  {
    id: 'B7', strand: 'bio', emoji: '🍎',
    title: 'Human nutrition',
    subtitle: 'Balanced diet, the digestive system, enzymes, acid and bile',
    summary: 'Humans must eat a balanced diet containing seven groups of nutrients. The digestive system breaks food down physically and chemically so that small soluble molecules can be absorbed into the blood and used by cells.',
    subtopics: [
      {
        id: 'B7.1', title: 'Diet',
        objectives: [
          'Describe what is meant by a balanced diet',
          'State the principal dietary sources and describe the importance of carbohydrates, fats and oils, proteins, vitamins C and D, mineral ions calcium and iron, fibre (roughage) and water',
          'State the causes of scurvy and rickets'
        ],
        supplement: [],
        notes: [
          {
            h: 'A balanced diet',
            body: 'A **balanced diet** contains **all the nutrients** the body needs, in the **correct proportions**, and provides the **right amount of energy** for the person’s needs.\n\nEnergy needs vary with **age**, **sex**, **activity level** and **pregnancy**. A teenager who plays a lot of sport needs more energy than an office worker. Taking in more energy than you use leads to weight gain; taking in less leads to weight loss.'
          },
          {
            h: 'Nutrients, sources and uses',
            body: 'You need to know a good source of each nutrient and why the body needs it.',
            table: { head: ['Nutrient', 'Good sources', 'Importance'], rows: [
              ['Carbohydrates', 'Rice, bread, pasta, potatoes', 'Main source of energy (released in respiration)'],
              ['Fats and oils', 'Butter, oil, nuts, cheese', 'Energy store (more energy per gram than carbohydrate); insulation; cell membranes'],
              ['Proteins', 'Meat, fish, eggs, beans, lentils', 'Growth and repair; making enzymes, antibodies, haemoglobin and muscle'],
              ['Vitamin C', 'Citrus fruit, peppers, fresh vegetables', 'Keeps skin, gums and blood vessels healthy; helps wounds heal'],
              ['Vitamin D', 'Oily fish, eggs, butter; made in skin in sunlight', 'Helps absorb calcium for strong bones and teeth'],
              ['Calcium', 'Milk, cheese, yoghurt', 'Strong bones and teeth; blood clotting'],
              ['Iron', 'Red meat, liver, spinach, beans', 'Making haemoglobin in red blood cells to carry oxygen'],
              ['Fibre (roughage)', 'Wholemeal bread, fruit, vegetables', 'Adds bulk so food moves through the gut by peristalsis; prevents constipation'],
              ['Water', 'Drinks and food', 'Solvent for reactions and transport; temperature control (sweat); removing waste']
            ] }
          },
          {
            h: 'Deficiency diseases',
            body: 'If a nutrient is missing from the diet for a long time, a **deficiency disease** can develop.\n\n- **Scurvy** is caused by a lack of **vitamin C**. Symptoms: bleeding gums, poor wound healing, tiredness. Sailors on long voyages used to get scurvy until they were given citrus fruit.\n- **Rickets** is caused by a lack of **vitamin D** (or calcium). Bones are soft and weak, and leg bones may bend under the body’s weight. Vitamin D is needed to absorb calcium from food.\n\nA lack of **iron** leads to fewer red blood cells / less haemoglobin (anaemia), causing tiredness and shortness of breath.'
          }
        ],
        keyTerms: [
          ['Balanced diet', 'A diet that contains all the nutrients in the correct proportions and provides the right amount of energy.'],
          ['Scurvy', 'A deficiency disease caused by a lack of vitamin C.'],
          ['Rickets', 'A deficiency disease caused by a lack of vitamin D (or calcium), leading to soft, weak bones.'],
          ['Fibre (roughage)', 'Indigestible plant material (mainly cellulose) that adds bulk to food so it moves through the gut easily.']
        ],
        worked: [
          {
            q: 'Orange juice contains 50 mg of vitamin C per 100 cm³. An adult needs 40 mg per day. What volume of juice provides the daily need?',
            steps: [
              '50 mg is in 100 cm³, so 1 mg is in 100 ÷ 50 = 2 cm³.',
              '40 mg is in 40 × 2 = 80 cm³.'
            ],
            answer: '80 cm³'
          }
        ],
        mistakes: [
          'Saying a balanced diet means "eating healthy food". Include all nutrients, correct proportions and right energy.',
          'Saying fibre is digested and gives energy. Humans cannot digest fibre; its job is to add bulk.',
          'Mixing up scurvy (vitamin C) and rickets (vitamin D).'
        ],
        examTips: [
          'When asked "why is iron needed", link it all the way: iron → haemoglobin → carrying oxygen.',
          'Use the correct linking wording: "lack of vitamin C causes scurvy".'
        ]
      },
      {
        id: 'B7.2', title: 'Digestive system',
        objectives: [
          'Identify in diagrams and images the organs of the alimentary canal: mouth, oesophagus, stomach, small intestine (duodenum and ileum) and large intestine (colon, rectum and anus)',
          'Identify the associated organs: salivary glands, pancreas, liver and gall bladder',
          'Describe the functions of these organs in relation to ingestion, digestion, absorption, assimilation and egestion'
        ],
        supplement: [],
        notes: [
          {
            h: 'Five stages of nutrition',
            body: '- **Ingestion**: the taking of substances, e.g. food and drink, into the body (through the mouth).\n- **Digestion**: the breakdown of food.\n- **Absorption**: the movement of nutrients from the intestines into the blood.\n- **Assimilation**: uptake and use of nutrients by cells.\n- **Egestion**: the removal of undigested food from the body as faeces.\n\nThe order is always ingestion → digestion → absorption → assimilation, with egestion removing what was not digested.'
          },
          {
            h: 'Organs of the alimentary canal',
            body: 'The **alimentary canal** is the tube that runs from mouth to anus.',
            table: { head: ['Organ', 'Function'], rows: [
              ['Mouth', 'Ingestion; teeth chew food (physical digestion); saliva starts starch digestion'],
              ['Oesophagus', 'Muscular tube that carries food from mouth to stomach by peristalsis'],
              ['Stomach', 'Churns food (physical digestion); gastric juice with protease and hydrochloric acid digests protein'],
              ['Duodenum (first part of small intestine)', 'Receives pancreatic juice and bile; digestion continues'],
              ['Ileum (rest of small intestine)', 'Main site of absorption of digested food and water into the blood'],
              ['Colon', 'Absorbs most of the remaining water'],
              ['Rectum', 'Stores faeces'],
              ['Anus', 'Egestion of faeces']
            ] }
          },
          {
            h: 'Associated organs',
            body: 'Food does **not** pass through these organs, but they help digestion:\n\n- **Salivary glands**: make **saliva**, containing **amylase**, which goes into the mouth. Saliva also moistens food for swallowing.\n- **Pancreas**: makes **pancreatic juice** containing **amylase, protease and lipase**, which flows into the **duodenum**.\n- **Liver**: makes **bile**. (The liver also stores glycogen and breaks down excess amino acids; this is assimilation.)\n- **Gall bladder**: **stores bile** and releases it into the duodenum through the bile duct.\n\nAfter absorption, nutrients travel in the blood to the **liver** first, and then to body cells, where they are **assimilated**: e.g. glucose used in respiration, amino acids built into proteins.'
          }
        ],
        keyTerms: [
          ['Ingestion', 'The taking of substances, e.g. food and drink, into the body.'],
          ['Digestion', 'The breakdown of food.'],
          ['Absorption', 'The movement of nutrients from the intestines into the blood.'],
          ['Assimilation', 'Uptake and use of nutrients by cells.'],
          ['Egestion', 'The removal of undigested food from the body as faeces.'],
          ['Peristalsis', 'Waves of muscle contraction that push food along the alimentary canal.']
        ],
        worked: [
          {
            q: 'Name the five stages of nutrition in order and say where each happens for a piece of food. (5 marks)',
            steps: [
              'Ingestion: food and drink are taken into the body through the mouth.',
              'Digestion: large insoluble molecules are broken down into small soluble ones, physically by the teeth and stomach, chemically by enzymes in the mouth, stomach and small intestine.',
              'Absorption: small food molecules and ions move into the blood, mainly through the villi of the small intestine.',
              'Assimilation: the absorbed molecules move into cells, where they are used or become part of the cells.',
              'Egestion: undigested food passes out of the anus as faeces.'
            ],
            answer: 'Ingestion (mouth), digestion (mouth, stomach, small intestine), absorption (small intestine), assimilation (body cells), egestion (anus).'
          }
        ],
        mistakes: [
          'Saying the liver or pancreas is part of the alimentary canal. Food never passes through them; they are associated organs.',
          'Saying the gall bladder makes bile. The liver makes it; the gall bladder only stores it.',
          'Saying the large intestine is where food is absorbed. Most nutrients are absorbed in the small intestine (ileum); the colon absorbs water.'
        ],
        examTips: [
          'Use the precise words ingestion, digestion, absorption, assimilation and egestion; each has a set definition.',
          'Be able to label a diagram: the duodenum is the first, U-shaped part just after the stomach; the pancreas sits in its curve.'
        ]
      },
      {
        id: 'B7.3', title: 'Digestion',
        objectives: [
          'Describe physical digestion as the breakdown of food into smaller pieces without chemical change to the food molecules',
          'State that physical digestion increases the surface area of food for the action of enzymes in chemical digestion',
          'Describe chemical digestion as the breakdown of large insoluble molecules into small soluble molecules',
          'State the role of chemical digestion in producing small soluble molecules that can be absorbed'
        ],
        supplement: [
          'Describe the functions of enzymes: amylase breaks down starch to simple reducing sugars; proteases break down protein to amino acids; lipase breaks down fats and oils to fatty acids and glycerol',
          'State where in the digestive system amylase, protease and lipase are secreted and where they act',
          'Describe the functions of hydrochloric acid in gastric juice: killing harmful microorganisms in food and providing an acidic pH for optimum activity of proteases in the stomach',
          'Explain that bile is an alkaline mixture that neutralises the acidic mixture of food and gastric juices entering the duodenum from the stomach, to provide a suitable pH for enzyme action in the small intestine',
          'Outline the role of bile in emulsifying fats and oils to increase the surface area for chemical digestion'
        ],
        notes: [
          {
            h: 'Physical and chemical digestion',
            body: '**Physical digestion** is the breakdown of food into **smaller pieces without chemical change** to the food molecules. It happens through chewing by the teeth and churning by the stomach muscles. Physical digestion **increases the surface area** of food, so enzymes can act on it faster.\n\n**Chemical digestion** is the breakdown of **large insoluble molecules into small soluble molecules**, using **enzymes**. This is essential because only **small, soluble** molecules can be **absorbed** through the wall of the small intestine into the blood.\n\nExample: a piece of bread is chewed into crumbs (physical); amylase then breaks the starch in the crumbs into reducing sugars (chemical).'
          },
          {
            h: 'The digestive enzymes',
            body: 'Three groups of enzymes break down the three large nutrients.',
            sup: true,
            table: { head: ['Enzyme', 'Substrate → products', 'Secreted by', 'Acts in'], rows: [
              ['Amylase', 'Starch → simple reducing sugars', 'Salivary glands and pancreas', 'Mouth and small intestine (duodenum)'],
              ['Protease', 'Protein → amino acids', 'Stomach (gastric glands) and pancreas', 'Stomach and small intestine (duodenum)'],
              ['Lipase', 'Fats and oils → fatty acids and glycerol', 'Pancreas', 'Small intestine (duodenum)']
            ] }
          },
          {
            h: 'Hydrochloric acid in the stomach',
            body: 'Glands in the stomach wall make **gastric juice**, which contains **protease** and **hydrochloric acid**. The acid has two jobs:\n\n- It **kills harmful microorganisms** (pathogens) in food, helping to prevent food poisoning.\n- It provides an **acidic pH** (about pH 2), which is the **optimum pH for the proteases in the stomach**.\n\nThe stomach wall is protected from the acid and protease by a layer of mucus.',
            sup: true
          },
          {
            h: 'Bile: neutralising and emulsifying',
            body: '**Bile** is made in the **liver**, stored in the **gall bladder** and released into the **duodenum**. Bile is **not an enzyme**. It does two things:\n\n- **Neutralises acid**: bile is **alkaline**. It neutralises the acidic mixture of food and gastric juice arriving from the stomach. This gives a **suitable (slightly alkaline) pH** for the enzymes in the small intestine, which would otherwise be denatured or work slowly in acid.\n- **Emulsifies fats**: bile breaks large drops of fat and oil into many **tiny droplets**. This is a physical change, not chemical digestion. It **increases the surface area** for **lipase** to act on, so fats are digested faster.',
            sup: true
          }
        ],
        keyTerms: [
          ['Physical digestion', 'The breakdown of food into smaller pieces without chemical change to the food molecules.'],
          ['Chemical digestion', 'The breakdown of large insoluble molecules into small soluble molecules.'],
          ['Amylase', 'An enzyme that breaks down starch to simple reducing sugars.'],
          ['Protease', 'An enzyme that breaks down protein to amino acids.'],
          ['Lipase', 'An enzyme that breaks down fats and oils to fatty acids and glycerol.'],
          ['Bile', 'An alkaline liquid made by the liver that neutralises stomach acid and emulsifies fats.'],
          ['Emulsification', 'Breaking large fat drops into many small droplets, increasing the surface area for lipase.']
        ],
        worked: [
          {
            sup: true, q: 'A student says bile is an enzyme that digests fat. Correct the student. (3 marks)',
            steps: [
              'Bile is not an enzyme: it contains no catalyst and does not break chemical bonds.',
              'Bile emulsifies fats: it breaks large fat droplets into many small droplets, giving a larger surface area for lipase.',
              'Bile is alkaline: it neutralises the acid from the stomach, giving a suitable pH for enzymes in the small intestine.'
            ],
            answer: 'Bile is not an enzyme. It emulsifies fats into small droplets, increasing the surface area for lipase to act on, and it neutralises stomach acid so the intestinal enzymes work at their best pH.'
          }
        ],
        mistakes: [
          'Saying bile is an enzyme or that it digests fat. Bile emulsifies fat (physical); lipase digests it (chemical).',
          'Saying amylase makes glucose. Cambridge says amylase breaks starch down to simple reducing sugars (mainly maltose).',
          'Saying stomach acid digests food. The acid kills microorganisms and gives the optimum pH for protease; the protease digests the protein.',
          'Forgetting the pancreas secretes all three enzymes.'
        ],
        examTips: [
          'For "why is food digested" give: large insoluble molecules → small soluble molecules → can be absorbed into the blood.',
          'For bile questions, give both roles and link each to an effect: neutralising gives the right pH for enzymes; emulsifying increases surface area for lipase.'
        ]
      }
    ],
    questions: [
      { sub: 'B7.1', q: 'Which nutrient is needed to make haemoglobin?', options: ['Calcium', 'Iron', 'Vitamin C', 'Fibre'], correct: 1, hint: 'Lack of it causes anaemia.', why: 'Iron is part of haemoglobin, which carries oxygen in red blood cells. Calcium is for bones and teeth, vitamin C for healthy skin and gums, and fibre for moving food through the gut.' },
      { sub: 'B7.1', q: 'A child has soft, bent leg bones. Which deficiency is the most likely cause?', options: ['Vitamin C', 'Iron', 'Vitamin D', 'Protein'], correct: 2, hint: 'Which vitamin helps absorb calcium?', why: 'Lack of vitamin D causes rickets: calcium is poorly absorbed, so bones are soft and bend. Lack of vitamin C causes scurvy, lack of iron causes anaemia, and protein deficiency causes poor growth rather than soft bones.' },
      { sub: 'B7.1', q: 'What is the main function of fibre in the diet?', options: ['To provide energy that is released slowly', 'To make enzymes for digesting food in the gut', 'To keep bones and teeth strong and healthy', 'To add bulk so food moves easily through the gut'], correct: 3, hint: 'Humans cannot digest it.', why: 'Fibre is indigestible; it adds bulk so the gut muscles can push food along by peristalsis, preventing constipation. It provides no energy to humans, and enzymes are made from protein.' },
      { sub: 'B7.1', q: 'Which best describes a balanced diet?', options: ['All nutrients in the correct proportions, providing the right amount of energy', 'Eating only fruit and vegetables, with plenty of vitamins and fibre', 'Eating equal masses of all foods, so every nutrient is included', 'A diet high in protein and low in fat, for growth and repair'], correct: 0, hint: 'It covers nutrients, proportions and energy.', why: 'A balanced diet contains all the nutrients in the correct proportions and provides the right amount of energy for the person. Only fruit and vegetables lacks enough protein and fat, and equal masses ignore different needs.' },
      { sub: 'B7.2', q: 'Which organ makes bile?', options: ['Gall bladder', 'Liver', 'Pancreas', 'Stomach'], correct: 1, hint: 'It is not the organ that stores bile.', why: 'Bile is made in the liver and stored in the gall bladder. The pancreas makes pancreatic juice and the stomach makes gastric juice.' },
      { sub: 'B7.2', q: 'Glucose enters a muscle cell and is used in respiration. Which stage of nutrition is this?', options: ['Absorption', 'Egestion', 'Assimilation', 'Ingestion'], correct: 2, hint: 'Nutrients are being used by cells.', why: 'Assimilation is the uptake and use of nutrients by cells. Absorption is movement from the intestine into the blood, ingestion is taking food into the body, and egestion is removing faeces.' },
      { sub: 'B7.2', q: 'In which part of the alimentary canal is most water absorbed after digested food has been absorbed?', options: ['Stomach', 'Oesophagus', 'Duodenum', 'Colon'], correct: 3, hint: 'It is in the large intestine.', why: 'The colon absorbs most of the water remaining after the small intestine has absorbed the digested food. The stomach and oesophagus absorb little, and the duodenum is mainly for digestion.' },
      { sub: 'B7.3', q: 'Which statement describes physical digestion?', options: ['Breakdown of food into smaller pieces without chemical change to the food molecules', 'Breakdown of starch by amylase', 'Absorption of food into the blood', 'Breakdown of large insoluble molecules into small soluble molecules'], correct: 0, hint: 'No enzymes are needed.', why: 'Physical digestion (chewing, churning) makes smaller pieces without changing the molecules. Breakdown by amylase and breaking large insoluble molecules into small soluble ones are chemical digestion.' },
      { sub: 'B7.3', q: 'Where is lipase secreted, and where does it act?', options: ['Secreted by the stomach; acts in the stomach', 'Secreted by the liver; acts in the duodenum', 'Secreted by the pancreas; acts in the small intestine', 'Secreted by the salivary glands; acts in the mouth'], correct: 2, hint: 'Only one organ makes all three enzymes.', why: 'Lipase is made by the pancreas and acts in the small intestine (duodenum). The stomach makes protease, the liver makes bile (not an enzyme), and salivary glands make amylase.', sup: true },
      { sub: 'B7.3', q: 'What are the two functions of hydrochloric acid in the stomach?', options: ['Emulsifying fats into droplets and neutralising alkaline bile', 'Killing harmful microorganisms and giving the optimum pH for stomach protease', 'Digesting starch into maltose and absorbing water into the blood', 'Digesting protein and making amino acids for absorption'], correct: 1, hint: 'The acid itself is not an enzyme.', why: 'HCl kills microorganisms in food and gives an acidic pH, the optimum for the stomach protease. Emulsifying fats is done by bile, and the protease (not the acid) digests protein.', sup: true },
      { sub: 'B7.3', q: 'How does bile help the digestion of fats?', options: ['It contains lipase, which digests fats in the duodenum', 'It breaks fats chemically into fatty acids and glycerol for absorption', 'It makes the duodenum acidic, the optimum pH for lipase', 'It emulsifies fats into small droplets, increasing surface area for lipase'], correct: 3, hint: 'Bile is not an enzyme.', why: 'Bile emulsifies fats into tiny droplets, increasing the surface area for lipase to act. Bile contains no enzymes, does not chemically break fats down, and is alkaline, so it neutralises acid.', sup: true },
      { sub: 'B7.3', q: 'What are the products when amylase acts on starch?', options: ['Amino acids', 'Fatty acids and glycerol', 'Simple reducing sugars', 'Glycogen'], correct: 2, hint: 'Products would give a positive Benedict’s test.', why: 'Amylase breaks starch down to simple reducing sugars (mainly maltose). Amino acids come from proteins, fatty acids and glycerol from fats, and glycogen is a storage molecule made in the liver.', sup: true },
      { sub: 'B7.1', q: 'Which food is the best source of calcium?', options: ['Milk', 'Citrus fruit', 'Rice', 'Cooking oil'], correct: 0, hint: 'Think of foods for teeth and bones.', why: 'Milk and dairy products are good sources of calcium, needed for bones and teeth. Citrus fruits supply vitamin C, rice mainly starch and oil mainly fat.' },
      { sub: 'B7.1', q: 'What is the deficiency disease caused by a lack of vitamin C?', options: ['Rickets', 'Anaemia', 'Scurvy', 'Kwashiorkor'], correct: 2, hint: 'Sailors suffered from it on long voyages.', why: 'Lack of vitamin C causes scurvy. Rickets is linked to vitamin D (and calcium), and anaemia to a lack of iron.' },
      { sub: 'B7.2', q: 'What is the function of the small intestine?', options: ['To store faeces', 'To make bile', 'To absorb water only', 'To complete digestion and absorb the products of digestion'], correct: 3, hint: 'It is long and has villi.', why: 'Digestion is completed in the small intestine and its products are absorbed there. Faeces are stored in the rectum, bile is made in the liver, and most water is absorbed in the small intestine but some in the colon.' },
      { sub: 'B7.2', q: 'What is egestion?', options: ['Taking food into the mouth', 'Passing out food that has not been digested or absorbed, as faeces, through the anus', 'Removing urea from the body', 'Moving digested food into the blood'], correct: 1, hint: 'It is the last stage of nutrition.', why: 'Egestion is the passing out of undigested food as faeces. Removing urea is excretion; taking food in is ingestion; moving digested food into the blood is absorption.' },
      { sub: 'B7.3', q: 'Which enzyme digests proteins in the stomach?', options: ['Amylase', 'Lipase', 'Pepsin', 'Maltase'], correct: 2, hint: 'It is a protease that works at low pH.', why: 'Pepsin is the protease made in the stomach; it works best in acid conditions. Amylase digests starch and lipase digests fats.', sup: true },
      { sub: 'B7.3', q: 'Why do teeth help chemical digestion?', options: ['They release enzymes', 'They neutralise acid', 'They absorb nutrients', 'They break food into smaller pieces, increasing the surface area for enzymes'], correct: 3, hint: 'Teeth carry out physical digestion.', why: 'Chewing is physical digestion: it breaks food into smaller pieces with a larger surface area, so enzymes can act faster. Teeth do not make enzymes or absorb nutrients.' },
      { sub: 'B7.2', q: 'Which organ makes enzymes that act in the small intestine and also makes insulin?', options: ['Gall bladder', 'Liver', 'Stomach', 'Pancreas'], correct: 3, hint: 'It is a gland that releases a digestive juice and hormones.', why: 'The pancreas makes pancreatic juice, which contains amylase, protease and lipase. It also secretes the hormone insulin.' },
      { sub: 'B7.2', q: 'Which list gives the organs in the order that food passes through them?', options: ['Stomach, pancreas, large intestine, small intestine', 'Oesophagus, stomach, small intestine, large intestine', 'Stomach, oesophagus, large intestine, small intestine', 'Oesophagus, liver, small intestine, large intestine'], correct: 1, hint: 'Food does not pass through the liver or the pancreas.', why: 'Food goes from the mouth to the oesophagus, stomach, small intestine (duodenum then ileum) and large intestine. The liver and pancreas are associated organs: food never goes through them.' },
      { sub: 'B7.2', q: 'What is meant by absorption?', options: ['The taking in of food and drink through the mouth', 'The use of nutrients by body cells', 'The movement of nutrients from the intestines into the blood', 'The breakdown of food into smaller pieces'], correct: 2, hint: 'It comes after digestion and before assimilation.', why: 'Absorption is the movement of small food molecules and ions through the wall of the intestine into the blood.' }
    ],
    written: [
      { sub: 'B7.3', q: 'Explain why bile is important for the digestion of fats in the small intestine.', marks: 5, markScheme: ['Bile is alkaline', 'Neutralises (stomach) acid / acidic mixture entering duodenum', 'Gives a suitable / optimum pH for enzymes (e.g. lipase) in the small intestine', 'Emulsifies fats / breaks fats into small droplets', 'Increases surface area', 'for lipase to act on / faster digestion of fats'], sup: true },
      { sub: 'B7.3', q: 'Explain why starch must be digested before it can be used by body cells.', marks: 3, markScheme: ['Starch is a large / insoluble molecule', 'Cannot be absorbed (through the wall of the small intestine) into the blood', 'Digested to small soluble molecules (reducing sugars) that can be absorbed (and carried to cells)'] },
      { sub: 'B7.1', q: 'A diet lacking vitamin C and iron was eaten for several months. State the condition caused by the lack of vitamin C, and explain why lack of iron makes a person tired.', marks: 4, markScheme: ['Scurvy', 'Iron is needed to make haemoglobin', 'Less haemoglobin / fewer red blood cells so less oxygen carried', 'Less aerobic respiration / less energy released in cells'] },
      { sub: 'B7.2', q: 'Describe the functions of the stomach and the pancreas in digestion.', marks: 4, markScheme: ['Stomach churns food / physical digestion', 'Stomach secretes protease and hydrochloric acid / gastric juice', 'Pancreas secretes amylase, protease and lipase / pancreatic juice', 'Pancreatic juice is released into the duodenum / small intestine'] },
      { sub: 'B7.3', q: 'Describe what happens to a piece of bread (mainly starch) from when it enters the mouth to when glucose is absorbed.', marks: 5, markScheme: ['Teeth / chewing break it into smaller pieces / increase surface area (physical digestion)', 'Amylase in saliva begins to digest starch', 'to (simple reducing) sugars', 'Amylase from the pancreas continues starch digestion in the small intestine / duodenum', 'Sugars are absorbed into the blood in the small intestine'], sup: true },
      { sub: 'B7.1', q: 'Explain why a growing teenager needs protein, iron and calcium in the diet.', marks: 3, markScheme: ['Protein: for growth / repair / making new cells and enzymes', 'Iron: to make haemoglobin (in red blood cells) to carry oxygen', 'Calcium: for (growth of) bones and teeth'] },
      { sub: 'B7.2', q: 'The liver and the gall bladder are organs associated with the alimentary canal.\n(a) State why they are called associated organs, not part of the alimentary canal.\n(b) Describe the job of the liver and the job of the gall bladder in digestion.', marks: 4, markScheme: ['(a) Food does not pass through them', '(b) The liver makes / produces bile', 'The gall bladder stores bile', 'Bile is released into the duodenum / small intestine'], model: 'Food does not pass through the liver or the gall bladder. The liver makes bile. The gall bladder stores the bile until it is released into the duodenum.' }
    ]
  },
  {
    id: 'B8', strand: 'bio', emoji: '🌳',
    title: 'Transport in plants',
    subtitle: 'Xylem, phloem, water uptake, transpiration and translocation',
    summary: 'Plants move water and mineral ions up from the roots in xylem, and move sugars and amino acids around in phloem. Water is pulled up the plant mainly because it evaporates from the leaves, a process called transpiration.',
    subtopics: [
      {
        id: 'B8.1', title: 'Xylem and phloem',
        objectives: [
          'State the functions of xylem (transport of water and mineral ions, and support) and phloem (transport of sucrose and amino acids)',
          'Identify in diagrams and images the position of xylem and phloem in sections of roots, stems and leaves of non-woody dicotyledonous plants'
        ],
        supplement: [],
        notes: [
          {
            h: 'Two transport tissues',
            body: 'Plants have two transport tissues, found together in **vascular bundles**.\n\n- **Xylem** transports **water and mineral ions** from the roots **up** to the stem and leaves. Its walls are thickened and strengthened with **lignin**, so xylem also gives **support**. Mature xylem vessels are **dead, hollow tubes** with no end walls, forming a continuous pipe.\n- **Phloem** transports **sucrose and amino acids** from where they are made or stored to where they are needed. Phloem can carry substances **up or down** the plant. Phloem cells are **living**.\n\nMemory aid: **x**ylem for **w**ater goes **up**; **ph**loem carries **f**ood (sugars) both ways.'
          },
          {
            h: 'Where xylem and phloem are found',
            body: 'The arrangement differs in each organ of a non-woody dicotyledonous plant.',
            table: { head: ['Organ', 'Arrangement'], rows: [
              ['Root', 'Xylem in the centre, often in an X or star shape; phloem in patches between the arms of the xylem'],
              ['Stem', 'Vascular bundles arranged in a ring near the outside; in each bundle, xylem is on the inside (towards the centre) and phloem on the outside'],
              ['Leaf', 'In the veins (vascular bundles); xylem towards the upper surface, phloem towards the lower surface']
            ] }
          },
          {
            h: 'Why the arrangement makes sense',
            body: '- In the **root**, a central core of xylem helps the root resist **pulling forces** as the plant sways, like a rope anchoring the plant in the soil.\n- In the **stem**, a ring of vascular bundles near the outside resists **bending** forces from wind, like the outside of a hollow tube.\n- In the **leaf**, the network of veins brings water close to every mesophyll cell and removes sugars, and also supports the thin leaf blade.\n\nIn diagrams, xylem vessels are drawn as larger, empty-looking cells; phloem cells are smaller.'
          }
        ],
        keyTerms: [
          ['Xylem', 'Plant tissue that transports water and mineral ions from roots to leaves, and provides support.'],
          ['Phloem', 'Plant tissue that transports sucrose and amino acids around the plant.'],
          ['Vascular bundle', 'A group of xylem and phloem tissue running together, e.g. a vein in a leaf.'],
          ['Lignin', 'A strong, waterproof substance in xylem walls that gives support.']
        ],
        worked: [
          { q: 'A cut stem is stood in water containing red dye for two hours. A student cuts across the stem and sees a ring of small red dots. Explain what this shows. (3 marks)', steps: ['Think about what the dye is carried by: the dye moves with the water.', 'Water is transported in the xylem, so only the xylem is stained red.', 'The dots form a ring, so in a stem the xylem is inside vascular bundles arranged in a ring near the edge.'], answer: 'The red dots are xylem. The dye moves with the water, water travels in the xylem, and in a stem the xylem is in vascular bundles arranged in a ring.' }
        ],
        mistakes: [
          'Saying phloem carries glucose. Sugar is carried in phloem as sucrose.',
          'Saying xylem carries water "and food". Xylem carries water and mineral ions only.',
          'Swapping the positions in the stem: xylem is on the inner side of the bundle, phloem on the outer side.'
        ],
        examTips: [
          'State both functions of xylem for full marks: transport of water and mineral ions, and support.',
          'In labelling questions, find the centre of the root first: that is xylem.'
        ]
      },
      {
        id: 'B8.2', title: 'Water uptake',
        objectives: [
          'Identify in diagrams and images root hair cells and state their functions',
          'State that the large surface area of root hairs increases the uptake of water and mineral ions',
          'Outline the pathway taken by water through root, stem and leaf: root hair cells, root cortex cells, xylem, mesophyll cells'
        ],
        supplement: [],
        notes: [
          {
            h: 'Root hair cells',
            body: '**Root hair cells** are cells in the outer layer (epidermis) of the root, just behind the root tip. Each one has a long, thin extension (the root hair) that grows out between soil particles.\n\nFunctions:\n- **Absorb water** from the soil, by **osmosis**.\n- **Absorb mineral ions** such as nitrate and magnesium, mainly by **active transport**.\n- Help anchor the root.\n\nThousands of root hairs give the root a **very large surface area**, which **increases the uptake of water and mineral ions**. Root hairs have **no chloroplasts** because they are underground.'
          },
          {
            h: 'The pathway of water',
            body: 'Water takes this route through the plant:\n\n**soil → root hair cells → root cortex cells → xylem → (stem) → xylem in leaf → mesophyll cells**\n\n- Water enters root hair cells by osmosis, because the cell sap has a lower water potential than the soil water.\n- It passes from cell to cell across the **root cortex** towards the centre of the root.\n- It enters the **xylem** and travels up the stem in the xylem vessels.\n- In the leaf, water leaves the xylem and enters the **mesophyll cells**.\n- Some is used in photosynthesis; most evaporates and leaves the plant in transpiration.\n\nA simple demonstration: stand a celery stalk in water containing dye. After a few hours, cut it across: the dye is seen only in the xylem.'
          },
          {
            h: 'Root hairs in practice',
            body: 'Root hairs are very delicate. When a seedling is **transplanted**, many root hairs are torn off, so the surface area for absorbing water falls sharply. The plant may **wilt** for a few days until new root hairs grow. Gardeners move plants with a ball of soil around the roots and water them well to reduce this damage.\n\nRoot hairs form just behind the growing root tip, so a plant keeps making new ones as its roots grow into fresh soil. Waterlogged soil is harmful: it contains little **oxygen**, so root cells cannot respire aerobically and cannot carry out **active transport** of mineral ions.'
          }
        ],
        keyTerms: [
          ['Root hair cell', 'An epidermal root cell with a long extension that absorbs water and mineral ions from the soil.'],
          ['Root cortex', 'The layer of cells between the root epidermis and the central xylem and phloem.'],
          ['Mesophyll', 'The middle layers of a leaf (palisade and spongy) where photosynthesis happens.']
        ],
        worked: [
          { q: 'Put these in the order that water passes through them: mesophyll cells, xylem, root hair cell, root cortex cells. Then say how the water finally leaves the leaf. (3 marks)', steps: ['Start in the soil: water enters the root through a root hair cell.', 'It crosses the root through the root cortex cells and enters the xylem, which carries it up the stem to the leaf.', 'It leaves the xylem and enters the mesophyll cells. It evaporates from their surfaces into the air spaces and diffuses out through the stomata as water vapour.'], answer: 'Root hair cell, root cortex cells, xylem, mesophyll cells. It leaves as water vapour through the stomata.' }
        ],
        mistakes: [
          'Writing the pathway in the wrong order or leaving out the cortex. Learn: root hair, cortex, xylem, mesophyll.',
          'Saying root hairs take in water by active transport. Water enters by osmosis; ions mainly by active transport.',
          'Calling a root hair a separate cell. It is an extension of a single root hair cell.'
        ],
        examTips: [
          'If asked how root hairs are adapted, say "large surface area for absorption of water and mineral ions". Adding "thin wall / short distance" can earn an extra mark.'
        ]
      },
      {
        id: 'B8.3', title: 'Transpiration',
        objectives: [
          'Describe transpiration as the loss of water vapour from leaves',
          'State that water evaporates from the surfaces of the mesophyll cells into the air spaces and then diffuses out of the leaves through the stomata as water vapour',
          'Investigate and describe the effects of variation of temperature and wind speed on transpiration rate'
        ],
        supplement: [
          'Explain the effects on the rate of transpiration of varying temperature, wind speed and humidity',
          'Explain how and why wilting occurs'
        ],
        notes: [
          {
            h: 'What transpiration is',
            body: '**Transpiration is the loss of water vapour from leaves.**\n\nInside the leaf, the mesophyll cells are coated with a thin film of water. Water **evaporates from the surfaces of the mesophyll cells into the air spaces**, then **diffuses out of the leaf through the stomata as water vapour**.\n\nAs water leaves, more water is drawn from the xylem in the leaf, which pulls a continuous column of water up the xylem from the roots. This is the **transpiration stream**. It also carries **mineral ions** up the plant, and the evaporation helps **cool** the leaves.'
          },
          {
            h: 'Measuring transpiration with a potometer',
            body: 'A **potometer** measures the **rate of water uptake** by a leafy shoot. Almost all the water taken up is lost by transpiration, so it is used to estimate the transpiration rate.\n\n- Cut the shoot **under water** so no air enters the xylem, and seal all joints with petroleum jelly.\n- Introduce an air bubble into the capillary tube.\n- Measure the **distance the bubble moves** in a set time, e.g. 5 minutes.\n- Rate = distance ÷ time (or convert to volume using the cross-sectional area of the tube).\n\nTo test **wind speed**, use a fan at different distances. To test **temperature**, use a heater or compare rooms at different temperatures. Keep everything else the same: same shoot, light intensity and humidity.'
          },
          {
            h: 'Factors affecting the rate of transpiration',
            body: '- **Temperature**: higher temperature → **faster**. Water molecules have more **kinetic energy**, so evaporation from mesophyll cells and diffusion of water vapour are both faster.\n- **Wind speed**: higher wind speed → **faster**. Wind **removes water vapour** from around the stomata, keeping a **steep concentration gradient** of water vapour between the air spaces and the air outside.\n- **Humidity**: higher humidity → **slower**. Humid air already contains a lot of water vapour, so the **concentration gradient** between inside and outside the leaf is **smaller** and diffusion is slower.\n\nLight intensity also matters, because stomata open in the light.',
            sup: true,
            table: { head: ['Factor increased', 'Effect on rate', 'Reason'], rows: [['Temperature', 'Increases', 'More kinetic energy: faster evaporation and diffusion'], ['Wind speed', 'Increases', 'Water vapour blown away: steeper concentration gradient'], ['Humidity', 'Decreases', 'More water vapour outside: shallower concentration gradient']] }
          },
          {
            h: 'Wilting',
            body: '**Wilting** happens when a plant **loses more water by transpiration than it takes up** from the soil, for example on a hot, dry, windy day or when the soil is dry.\n\n- Cells lose water by osmosis and become **flaccid**.\n- **Turgor pressure falls**, so cells no longer press against each other.\n- Non-woody stems and leaves lose their support and **droop**.\n\nWilting has a benefit: the drooping leaves expose **less surface area** to the Sun, and stomata close, which **reduces further water loss**. However, with stomata closed, less CO₂ enters, so photosynthesis slows down.',
            sup: true
          }
        ],
        keyTerms: [
          ['Transpiration', 'The loss of water vapour from leaves.'],
          ['Potometer', 'Apparatus that measures the rate of water uptake by a leafy shoot.'],
          ['Humidity', 'The amount of water vapour in the air.'],
          ['Wilting', 'Drooping of leaves and stems when cells lose water and become flaccid.']
        ],
        worked: [
          {
            q: 'In a potometer, the air bubble moves 36 mm in 4 minutes in still air, and 90 mm in 4 minutes with a fan. Calculate both rates and the percentage increase caused by the fan.',
            steps: [
              'Still air: 36 ÷ 4 = 9 mm per minute.',
              'With fan: 90 ÷ 4 = 22.5 mm per minute.',
              'Increase = 22.5 − 9 = 13.5 mm per minute.',
              'Percentage increase = (13.5 ÷ 9) × 100 = 150%.'
            ],
            answer: '9 mm/min and 22.5 mm/min; an increase of 150%'
          }
        ],
        mistakes: [
          'Saying water "evaporates out of the stomata". Water evaporates from mesophyll cell surfaces into air spaces, then water vapour diffuses out through the stomata.',
          'Saying a potometer measures transpiration directly. It measures water uptake.',
          'Saying wind increases transpiration "because it is cold". Explain it with the concentration gradient of water vapour.'
        ],
        examTips: [
          'Always use "water vapour", "evaporates" and "diffuses" in the right places.',
          'For humidity and wind, the key phrase is "concentration gradient (of water vapour)".',
          'In potometer questions, mention cutting the shoot under water and sealing joints to stop air getting in.'
        ]
      },
      {
        id: 'B8.4', title: 'Translocation',
        objectives: [
          'Extended (Supplement) only: Core candidates do not need this subtopic'
        ],
        supplement: [
          'Describe translocation as the movement of sucrose and amino acids in phloem from sources to sinks',
          'Describe sources as the parts of plants that release sucrose or amino acids',
          'Describe sinks as the parts of plants that use or store sucrose or amino acids'
        ],
        notes: [
          {
            h: 'Translocation, sources and sinks',
            body: '**Translocation is the movement of sucrose and amino acids in phloem from sources to sinks.**\n\n- A **source** is a part of the plant that **releases** sucrose or amino acids into the phloem.\n- A **sink** is a part of the plant that **uses or stores** sucrose or amino acids.\n\nExamples:\n- Sources: **photosynthesising leaves**; a **storage organ** (e.g. potato tuber) when it is being used up in spring to grow new shoots.\n- Sinks: **roots**, **growing shoots and buds**, **developing fruits and seeds**, and **storage organs** while they are being filled.',
            sup: true
          },
          {
            h: 'Why phloem flows both ways',
            body: 'Because sources and sinks can be anywhere, phloem carries substances **up and down** the plant. In summer, leaves (sources) send sucrose **down** to the roots and **up** to young leaves and fruits (sinks).\n\nThe same organ can switch roles. A potato tuber is a **sink** in summer while starch is stored in it, and a **source** in spring when the starch is converted back to sucrose and sent to the new shoots, before their leaves can photosynthesise.\n\nCompare with xylem, which only carries water and ions **upwards** from roots to leaves.',
            sup: true,
            table: { head: ['Feature', 'Xylem', 'Phloem'], rows: [['Substances', 'Water and mineral ions', 'Sucrose and amino acids'], ['Direction', 'Upwards only', 'Up and down (source to sink)'], ['Cells', 'Dead, hollow vessels', 'Living cells']] }
          },
          {
            h: 'Evidence that phloem carries sugars',
            body: '- **Ringing experiment**: if a ring of bark (which contains the phloem) is removed from a tree trunk, the bark just **above** the ring swells, because sucrose travelling down from the leaves builds up there. The xylem in the wood is untouched, so the leaves above do not wilt.\n- **Aphids**: these insects push their mouthparts into a stem to feed. Their mouthparts are always found inside **phloem** cells, and the liquid that flows out is rich in **sucrose and amino acids**.\n\nBoth observations show that the products of photosynthesis are carried in the phloem, not the xylem.',
            sup: true
          }
        ],
        keyTerms: [
          ['Translocation', 'The movement of sucrose and amino acids in phloem from sources to sinks.'],
          ['Source', 'A part of a plant that releases sucrose or amino acids.'],
          ['Sink', 'A part of a plant that uses or stores sucrose or amino acids.']
        ],
        worked: [
          {
            sup: true, q: 'Explain why a potato plant’s tuber is a sink in summer but a source in spring. (3 marks)',
            steps: [
              'A sink is where sucrose is used or stored; a source is where it is made or released into the phloem.',
              'In summer the leaves photosynthesise and sucrose is translocated to the tuber, where it is stored as starch: the tuber is a sink.',
              'In spring there are no leaves yet; the stored starch is broken down to sucrose and translocated to the growing shoots: the tuber is a source.'
            ],
            answer: 'In summer sucrose from the leaves is sent to the tuber and stored as starch, so it is a sink. In spring the starch is turned back into sucrose and sent to the new shoots, so the tuber is a source.'
          }
        ],
        mistakes: [
          'Saying translocation happens in xylem. It happens in phloem.',
          'Saying a storage organ is always a sink. It can be a source when its stores are being used.',
          'Saying translocation moves glucose. It moves sucrose (and amino acids).'
        ],
        examTips: [
          'When asked to identify a source or sink, give the reason: "the fruit is a sink because it uses / stores sucrose".'
        ]
      }
    ],
    questions: [
      { sub: 'B8.1', q: 'Which substances are transported in phloem?', options: ['Water and mineral ions', 'Sucrose and amino acids', 'Oxygen and carbon dioxide', 'Glucose and starch'], correct: 1, hint: 'Phloem carries products made in the leaves.', why: 'Phloem carries sucrose and amino acids. Xylem carries water and mineral ions, gases diffuse through air spaces, and sugar is transported as sucrose, not glucose or starch.' },
      { sub: 'B8.1', q: 'In a cross-section of a young root, where is the xylem?', options: ['In a ring of bundles near the outside', 'Just below the root hairs, near the surface', 'In the centre, in an X or star shape', 'Towards the upper surface, above the phloem'], correct: 2, hint: 'Root xylem acts like a central rope.', why: 'In a root, the xylem is central in an X or star shape, with phloem between the arms. A ring of bundles near the outside is the stem arrangement, and "upper surface" applies to a leaf.' },
      { sub: 'B8.1', q: 'Besides transporting water, what is the other function of xylem?', options: ['Support', 'Photosynthesis', 'Transporting sucrose', 'Storing starch'], correct: 0, hint: 'Its walls contain lignin.', why: 'Lignified xylem walls give support. Photosynthesis happens in mesophyll, sucrose is carried in phloem, and starch is stored in cells such as those in tubers.' },
      { sub: 'B8.2', q: 'Which is the correct pathway of water through a plant?', options: ['Root cortex → root hair → xylem → mesophyll', 'Root hair → xylem → root cortex → mesophyll', 'Root hair → phloem → xylem → mesophyll', 'Root hair → root cortex → xylem → mesophyll'], correct: 3, hint: 'Water enters from the soil first.', why: 'Water enters the root hair cells, crosses the root cortex, enters the xylem and travels to the mesophyll cells. Phloem does not carry water up the plant, and the cortex lies between the root hairs and xylem.' },
      { sub: 'B8.2', q: 'How do root hairs increase the uptake of water?', options: ['They contain chloroplasts', 'They give a large surface area', 'They have thick cell walls', 'They are dead cells'], correct: 1, hint: 'Think about the shape of the cell.', why: 'Root hairs greatly increase the surface area for absorbing water and mineral ions. They have no chloroplasts, have thin walls and are living cells.' },
      { sub: 'B8.3', q: 'Which statement correctly describes how water leaves a leaf?', options: ['Water evaporates from mesophyll cell surfaces into air spaces, then water vapour diffuses out through the stomata', 'Liquid water flows out of the xylem and leaves the leaf through the open stomata', 'Water is pumped out of the guard cells by active transport, then passes out of the leaf through the stomata', 'Water vapour diffuses out of the air spaces through the waxy cuticle of the upper epidermis'], correct: 0, hint: 'Two processes happen: one is a change of state.', why: 'Water evaporates from mesophyll cell surfaces into the air spaces, then diffuses out through the stomata as water vapour. Liquid water does not flow out, no active transport is involved, and the waxy cuticle is waterproof.' },
      { sub: 'B8.3', q: 'Which conditions give the highest rate of transpiration?', options: ['Cool, still and humid', 'Warm, still and humid', 'Cool, windy and dry', 'Warm, windy and dry'], correct: 3, hint: 'Which conditions keep the concentration gradient steep and molecules moving fast?', why: 'High temperature gives more kinetic energy; wind removes water vapour and low humidity keeps a steep concentration gradient. Every other option has at least one condition that slows transpiration.' },
      { sub: 'B8.3', q: 'Why does an increase in humidity decrease the rate of transpiration?', options: ['Stomata close when air is humid, so no water vapour can escape', 'The concentration gradient of water vapour between leaf and air is reduced', 'Water molecules gain kinetic energy from the moist air around the leaf', 'Humid air contains more carbon dioxide, so the stomata open less'], correct: 1, hint: 'Compare the water vapour inside and outside the leaf.', why: 'Humid air already contains much water vapour, so the gradient from the air spaces to the air outside is shallower and diffusion is slower. Humidity does not directly close stomata, add kinetic energy or change CO₂.', sup: true },
      { sub: 'B8.3', q: 'What happens to the cells of a plant that wilts?', options: ['They lose water, become flaccid and lose turgor pressure', 'They take in water by osmosis and become turgid', 'They burst after taking in too much water', 'Their cell walls dissolve and the cells collapse'], correct: 0, hint: 'A wilting plant has lost more water than it took up.', why: 'When water loss exceeds uptake, cells lose water by osmosis, become flaccid and lose turgor pressure, so leaves droop. Turgid cells support the plant, plant cells do not burst, and walls do not dissolve.', sup: true },
      { sub: 'B8.3', q: 'A potometer bubble moves 30 mm in 5 minutes. What is the rate of water uptake?', options: ['150 mm per minute', '0.17 mm per minute', '6 mm per minute', '35 mm per minute'], correct: 2, hint: 'Rate = distance ÷ time.', why: '30 ÷ 5 = 6 mm per minute. 150 comes from multiplying, 0.17 from dividing time by distance, and 35 from adding.' },
      { sub: 'B8.4', q: 'Which part of a plant is a sink in summer?', options: ['A mature leaf in bright light', 'A developing fruit', 'A potato tuber in early spring', 'A photosynthesising leaf'], correct: 1, hint: 'A sink uses or stores sucrose.', why: 'A developing fruit uses and stores sucrose and amino acids, so it is a sink. Photosynthesising leaves are sources, and a tuber in early spring releases sucrose for new shoots, so it is a source.', sup: true },
      { sub: 'B8.4', q: 'What is translocation?', options: ['Movement of water and mineral ions in xylem from roots to leaves', 'Loss of water vapour from leaves through the stomata', 'Uptake of mineral ions from the soil by root hair cells by active transport', 'Movement of sucrose and amino acids in phloem from sources to sinks'], correct: 3, hint: 'It happens in phloem.', why: 'Translocation is the movement of sucrose and amino acids in phloem from sources to sinks. Water movement in xylem is part of the transpiration stream, water vapour loss is transpiration, and ion uptake is active transport.', sup: true },
      { sub: 'B8.1', q: 'Which statement about xylem vessels is correct?', options: ['They carry sucrose up and down the plant', 'They are living cells with a nucleus', 'They carry water and mineral ions upwards and help support the plant', 'They are only found in the roots'], correct: 2, hint: 'Think of what xylem carries and its other job.', why: 'Xylem carries water and mineral ions from the roots up to the leaves and its thick walls help support the plant. Phloem carries sucrose; mature xylem vessels are dead and hollow.' },
      { sub: 'B8.1', q: 'In a vascular bundle in a leaf, where is the xylem?', options: ['Towards the upper surface', 'Towards the lower surface', 'In the epidermis', 'In the guard cells'], correct: 0, hint: 'In stems, xylem is on the inside; in leaves, it is on top.', why: 'In a leaf vascular bundle the xylem is towards the upper surface and the phloem towards the lower surface.' },
      { sub: 'B8.2', q: 'How does water move from the soil into a root hair cell?', options: ['By active transport', 'By diffusion of water vapour', 'By osmosis, because the soil water has a higher water potential than the cell', 'By translocation'], correct: 2, hint: 'Water crosses a partially permeable membrane.', why: 'Soil water is usually more dilute than the cell sap, so water enters the root hair cell by osmosis. Mineral ions may be taken up by active transport, but water moves by osmosis.' },
      { sub: 'B8.3', q: 'What is transpiration?', options: ['The movement of sucrose in the phloem', 'The loss of water vapour from leaves', 'The absorption of water by roots', 'The release of oxygen from leaves'], correct: 1, hint: 'It happens mainly through the stomata.', why: 'Transpiration is the loss of water vapour from plant leaves by evaporation of water from the surfaces of mesophyll cells, followed by diffusion of water vapour through the stomata.' },
      { sub: 'B8.3', q: 'Why does wind increase the rate of transpiration?', options: ['It opens the stomata wider', 'It cools the leaf', 'It brings more water to the roots', 'It removes water vapour near the leaf, keeping a steep concentration gradient'], correct: 3, hint: 'Think about the air just outside the stomata.', why: 'Moving air carries away water vapour from around the leaf, so the concentration gradient between the air spaces and the air outside stays steep and diffusion is faster.', sup: true },
      { sub: 'B8.4', q: 'Which part of a plant is usually a source in summer?', options: ['A leaf that is photosynthesising', 'A growing fruit', 'A root tip', 'A developing seed'], correct: 0, hint: 'A source is where sucrose is made or released.', why: 'A photosynthesising leaf makes sucrose and loads it into the phloem, so it is a source. Fruits, root tips and seeds use or store sucrose, so they are sinks.', sup: true },
      { sub: 'B8.1', q: 'A thin section of a stem is stained so that xylem looks red. Where are the red areas?', options: ['On the inner side of each vascular bundle, arranged in a ring', 'In a star shape in the centre of the stem', 'Spread evenly through every part of the stem', 'Only in the outer layer of cells'], correct: 0, hint: 'The star shape in the centre is found in a root.', why: 'In a stem the vascular bundles form a ring near the edge. Xylem is on the inner side of each bundle and phloem is on the outer side.' },
      { sub: 'B8.1', q: 'Greenfly push their mouthparts into a plant to feed on a sugary liquid. Which tissue do they feed from?', options: ['Epidermis', 'Xylem', 'Root cortex', 'Phloem'], correct: 3, hint: 'Which tissue carries sucrose?', why: 'Phloem carries sucrose and amino acids. Xylem carries only water and mineral ions.' },
      { sub: 'B8.2', q: 'Which cells does water pass through after it leaves a root hair cell and before it enters the xylem?', options: ['Phloem cells', 'Root cortex cells', 'Mesophyll cells', 'Guard cells'], correct: 1, hint: 'They lie between the outside of the root and its centre.', why: 'The pathway is root hair cells, root cortex cells, xylem, then mesophyll cells in the leaf.' },
      { sub: 'B8.2', q: 'Two seedlings are the same size. Seedling P has many root hairs. The root hairs of seedling Q have been damaged. Which statement is correct?', options: ['Both take up water at the same rate', 'P takes up water faster because root hairs carry out photosynthesis', 'P takes up water faster because its roots have a larger surface area', 'Q takes up water faster because water has less far to travel'], correct: 2, hint: 'What do root hairs do to the surface area?', why: 'Root hairs increase the surface area of the root, so more water and mineral ions can be taken up each second.' },
      { sub: 'B8.2', q: 'Why do root hair cells have no chloroplasts?', options: ['They are underground, where there is no light for photosynthesis', 'Chloroplasts would stop water moving through the cell wall', 'They get energy from mineral ions instead of respiration', 'They are too small to contain any organelles'], correct: 0, hint: 'What do chloroplasts need to do their job?', why: 'Chloroplasts absorb light for photosynthesis. There is no light in the soil, so root hair cells do not have them.' },
      { sub: 'B8.2', q: 'In a leaf, where does water go when it leaves the xylem?', options: ['Straight into the air outside the leaf as a liquid', 'Into the root cortex cells', 'Into the phloem, to be carried to the roots', 'Into the mesophyll cells'], correct: 3, hint: 'These cells use water for photosynthesis.', why: 'Water moves from the xylem into the mesophyll cells. Some is used in photosynthesis, and the rest evaporates from the cell surfaces into the air spaces.' },
      { sub: 'B8.4', q: 'A ring of bark, which contains the phloem, is removed from the trunk of a young tree. After some weeks the trunk swells just above the ring. Why?', options: ['Water moving up from the roots collects above the ring', 'Sucrose moving down from the leaves collects above the ring', 'The xylem makes extra cells to heal the cut', 'Mineral ions can no longer reach the roots'], correct: 1, hint: 'Which way does sucrose from the leaves travel to reach the roots?', why: 'The phloem has been cut, so sucrose from the leaves (the source) cannot pass to the roots (a sink). It collects above the ring. The xylem is not in the bark, so water still rises.', sup: true },
      { sub: 'B8.4', q: 'Which statement describes a developing apple fruit in summer?', options: ['It is a source because it makes amino acids for the leaves', 'It is a source because it releases sucrose to the roots', 'It is a sink because it stores sucrose made in the leaves', 'It is a sink because it takes in water vapour from the air'], correct: 2, hint: 'Does the fruit use and store sucrose, or release it?', why: 'Sinks are the parts of a plant that use or store sucrose or amino acids. A growing fruit receives them from the leaves.', sup: true },
      { sub: 'B8.4', q: 'How is transport in the phloem different from transport in the xylem?', options: ['Phloem can carry substances up or down the plant, but xylem carries water only upwards', 'Phloem carries water, but xylem carries sucrose', 'Phloem is found only in leaves, but xylem is found only in roots', 'Phloem can carry substances only downwards, but xylem can carry water up or down'], correct: 0, hint: 'Think about a potato plant in spring and in summer.', why: 'Sucrose moves from sources to sinks, and a sink may be above or below the source. Water in the xylem moves from the roots up to the leaves.', sup: true }
    ],
    written: [
      { sub: 'B8.3', q: 'Explain why the rate of transpiration increases when (a) temperature increases and (b) wind speed increases.', marks: 4, markScheme: ['(a) Water molecules have more kinetic energy', 'Faster evaporation (from mesophyll cell surfaces) / faster diffusion of water vapour', '(b) Wind removes water vapour from around the leaf / stomata', 'Maintains a steep concentration gradient (of water vapour) between inside and outside the leaf'], sup: true },
      { sub: 'B8.3', q: 'Describe how a potometer could be used to compare the rate of water uptake by a leafy shoot in still air and in moving air.', marks: 5, markScheme: ['Cut shoot under water and fit into potometer / seal joints (with petroleum jelly) so no air enters', 'Introduce an air bubble and measure the distance it moves in a set time', 'Repeat with a fan to create moving air', 'Keep other variables constant: temperature, light intensity, same shoot / humidity', 'Reset bubble with reservoir / repeat readings and calculate mean', 'Rate = distance ÷ time'] },
      { sub: 'B8.4', q: 'In spring, a potato tuber supplies sucrose to new shoots. In late summer, sucrose is sent from the leaves to the tuber. Use the terms source and sink to explain these observations.', marks: 4, markScheme: ['Translocation is movement of sucrose in phloem from source to sink', 'In spring the tuber is a source (releases sucrose from its starch store)', 'and the new shoots are a sink (use sucrose for growth / respiration)', 'In summer the leaves are a source (photosynthesis) and the tuber is a sink (stores sucrose as starch)'], sup: true },
      { sub: 'B8.2', q: 'Outline the pathway taken by water from the soil to the cells of a leaf.', marks: 3, markScheme: ['Enters root hair cells (by osmosis)', 'Moves through root cortex cells', 'Into xylem and up the stem', 'Into (the) mesophyll cells of the leaf'] },
      { sub: 'B8.3', q: 'Explain how and why a plant wilts on a hot, dry day.', marks: 4, markScheme: ['Rate of transpiration / water loss is high (high temperature)', 'More water is lost from the leaves than is taken up by the roots', 'Cells lose water and become flaccid / lose turgor pressure', 'Cells no longer press against each other, so leaves and stems lose support and droop'], sup: true },
      { sub: 'B8.1', q: 'Describe how to show the pathway of water in a celery stalk, and state what you would see.', marks: 3, markScheme: ['Place the (cut) celery stalk in water containing a dye / food colouring / ink', 'Leave for some hours, then cut thin sections / slices across the stalk', 'Stained spots / vascular bundles (xylem) show the dye; the leaves may become coloured'] },
      { sub: 'B8.1', q: 'Xylem and phloem are both transport tissues.\n(a) State what each tissue transports.\n(b) Describe how the position of the xylem in a root differs from its position in a stem.', marks: 4, markScheme: ['(a) Xylem transports water and mineral ions', 'Phloem transports sucrose and amino acids', '(b) In a root the xylem is in the centre', 'In a stem the xylem is in vascular bundles arranged in a ring (near the edge)'], model: 'Xylem transports water and mineral ions. Phloem transports sucrose and amino acids. In a root the xylem is in the centre, often in a star shape. In a stem the xylem is in vascular bundles arranged in a ring near the outside.' },
      { sub: 'B8.2', q: '(a) Describe how a root hair cell is adapted to take up water and mineral ions.\n(b) A seedling is pulled up roughly and planted in a new place. It wilts, even though the soil is wet. Suggest why.', marks: 4, markScheme: ['(a) Has a long thin extension / hair that grows out into the soil', 'This gives a large surface area for the uptake of water and mineral ions', '(b) Root hairs are torn off / damaged when the seedling is pulled up', 'So less water is absorbed than is lost (in transpiration) / it loses more water than it takes in'], model: 'A root hair cell has a long, thin extension that grows into the soil between the particles. This gives it a large surface area for the uptake of water and mineral ions. When the seedling is pulled up, many of the root hairs are torn off, so the roots absorb less water than the leaves lose by transpiration and the plant wilts.' },
      { sub: 'B8.4', q: 'An apple tree has leaves, roots and growing fruits in summer.\n(a) State what is meant by translocation.\n(b) Identify one source and one sink in the tree in summer. Explain your choices.', marks: 4, markScheme: ['(a) Movement of sucrose and amino acids in phloem', 'from source to sink', '(b) Leaves are a source because they release / make sucrose (in photosynthesis)', 'Fruits / roots are a sink because they use or store sucrose'], model: 'Translocation is the movement of sucrose and amino acids in the phloem, from sources to sinks. The leaves are a source because they make sugars in photosynthesis and release sucrose into the phloem. The growing fruits are a sink because they use and store the sucrose.', sup: true }
    ]
  },
  {
    id: 'B9', strand: 'bio', emoji: '❤️',
    title: 'Transport in animals',
    subtitle: 'Circulation, the heart, blood vessels and blood',
    summary: 'Mammals pump blood around a double circulation using a four-chambered heart. Arteries, veins and capillaries are each built for their own job, and blood carries oxygen, nutrients, waste and the cells that fight infection.',
    subtopics: [
      {
        id: 'B9.1', title: 'Circulatory systems',
        objectives: [
          'Describe the circulatory system as a system of blood vessels with a pump and valves to ensure one-way flow of blood'
        ],
        supplement: [
          'Describe the single circulation of a fish',
          'Describe the double circulation of a mammal',
          'Explain the advantages of a double circulation'
        ],
        notes: [
          {
            h: 'The circulatory system',
            body: 'Large animals cannot rely on diffusion alone to supply every cell, because the distances are too great. They have a **circulatory system**: a **system of blood vessels with a pump (the heart) and valves to ensure one-way flow of blood**.\n\nThe blood carries oxygen and nutrients to cells, and carries carbon dioxide and other wastes away.'
          },
          {
            h: 'Single circulation in fish',
            body: 'In a fish, blood passes through the heart **once** for each complete circuit of the body:\n\n**heart → gills → body → heart**\n\nThe heart pumps blood to the gills, where it picks up oxygen. It then flows straight on to the rest of the body. Passing through the tiny gill capillaries makes the blood lose a lot of **pressure**, so it flows to the body organs quite slowly.',
            sup: true
          },
          {
            h: 'Double circulation in mammals',
            body: 'In a mammal, blood passes through the heart **twice** for each complete circuit:\n\n- **Pulmonary circulation**: right side of heart → lungs → left side of heart. Blood picks up oxygen in the lungs.\n- **Systemic circulation**: left side of heart → body organs → right side of heart. Blood delivers oxygen to the tissues.\n\n**Advantages of a double circulation:**\n- Blood returning from the lungs goes back to the heart to be **pumped again**, so it reaches the body at **high pressure** and flows **quickly**.\n- Oxygen and glucose are delivered to respiring tissues **faster**, which supports a high metabolic rate (needed to keep a constant body temperature).\n- Blood can go to the lungs at **lower pressure**, which avoids damaging the delicate lung capillaries.\n- **Oxygenated and deoxygenated blood are kept separate** by the septum, so blood sent to the body is fully oxygenated.',
            sup: true
          }
        ],
        keyTerms: [
          ['Circulatory system', 'A system of blood vessels with a pump and valves to ensure one-way flow of blood.'],
          ['Single circulation', 'A circulation in which blood passes through the heart once in each complete circuit of the body (e.g. fish).'],
          ['Double circulation', 'A circulation in which blood passes through the heart twice in each complete circuit of the body (e.g. mammals).'],
          ['Pulmonary circulation', 'The part of the double circulation that carries blood between the heart and the lungs.']
        ],
        worked: [
          {
            sup: true, q: 'Explain why a mammal needs a double circulation. (3 marks)',
            steps: [
              'Say what happens in the lungs: blood loses pressure as it passes through the lung capillaries.',
              'In a double circulation the blood returns to the heart after the lungs and is pumped again.',
              'This gives a high pressure in the systemic circulation, so oxygenated blood reaches the body tissues quickly; mammals need this because they are active and keep a constant body temperature.'
            ],
            answer: 'Blood loses pressure in the lungs, so returning it to the heart to be pumped again gives high pressure and fast flow to the body, supplying the oxygen an active mammal needs.'
          }
        ],
        mistakes: [
          'Saying a fish heart pumps blood to the body and then the gills. The order is heart, gills, body.',
          'Saying "blood goes through the heart twice" without explaining why that is an advantage (higher pressure, faster delivery).'
        ],
        examTips: [
          'For "explain the advantage of a double circulation", link: blood is re-pumped after the lungs → higher pressure → faster flow → more oxygen delivered to tissues per second.'
        ]
      },
      {
        id: 'B9.2', title: 'Heart',
        objectives: [
          'Identify in diagrams and images the structures of the mammalian heart: muscular wall, septum, left and right ventricles, left and right atria, one-way valves and coronary arteries',
          'State that blood is pumped away from the heart in arteries and returns to the heart in veins',
          'State that the activity of the heart may be monitored by ECG, pulse rate and listening to sounds of valves closing',
          'Investigate and describe the effect of physical activity on the heart rate',
          'Describe coronary heart disease in terms of the blockage of coronary arteries and state the possible risk factors: diet, lack of exercise, stress, smoking, genetic predisposition, age and sex',
          'Discuss the roles of diet and exercise in reducing the risk of coronary heart disease'
        ],
        supplement: [
          'Describe the functioning of the heart in terms of the contraction of muscles of the atria and ventricles and the action of the valves',
          'Explain the effect of physical activity on the heart rate'
        ],
        notes: [
          {
            h: 'Structure of the heart',
            body: 'The mammalian heart is a **muscular** pump with **four chambers**:\n\n- Two **atria** (singular atrium) at the top receive blood from veins. They have thin walls.\n- Two **ventricles** below pump blood out into arteries. They have thick muscular walls.\n- The **septum** is a wall of muscle that separates the left and right sides, keeping oxygenated and deoxygenated blood apart.\n- **One-way valves** prevent backflow: valves between each atrium and ventricle, and valves at the bases of the two arteries leaving the heart.\n- **Coronary arteries** run over the surface of the heart and supply the heart muscle itself with oxygen and glucose.\n\nThe **left ventricle wall is thicker** than the right, because it pumps blood all round the body at high pressure; the right ventricle only pumps to the nearby lungs.\n\nNote: in diagrams, the heart is drawn as if you are facing the person, so the left side of the heart appears on the right of the page.'
          },
          {
            h: 'How the heart pumps',
            body: 'Blood is pumped **away from the heart in arteries** and **returns to the heart in veins**.\n\nOne heartbeat:\n1. Blood flows into both **atria** from the veins.\n2. The **atria contract**, pushing blood through the open atrioventricular valves into the **ventricles**.\n3. The **ventricles contract**. Pressure rises and **closes the atrioventricular valves** (preventing backflow into the atria). This makes the first heart sound.\n4. The high pressure **opens the valves** at the base of the aorta and pulmonary artery, and blood is forced out.\n5. The ventricles relax; the valves at the bases of the arteries **close** to stop blood flowing back into the ventricles. This makes the second heart sound.\n\nBoth sides contract at the same time.',
            sup: true
          },
          {
            h: 'Monitoring the heart and the effect of exercise',
            body: 'Heart activity can be monitored by:\n- an **ECG** (electrocardiogram), which records electrical activity of the heart;\n- measuring **pulse rate** at the wrist or neck (beats per minute);\n- **listening** with a stethoscope to the **sounds of the valves closing**.\n\nDuring **physical activity** the **heart rate increases**; afterwards it gradually returns to the resting rate. A fitter person usually has a lower resting rate and recovers faster.\n\n**Explanation (Supplement):** working muscles contract more, so they **respire faster**. They need more **oxygen and glucose**, and produce more **carbon dioxide**. A faster heart rate pumps blood more quickly, delivering more oxygen and glucose and removing CO₂ faster. Heart rate stays high after exercise to remove **lactic acid** and repay the oxygen debt.'
          },
          {
            h: 'Coronary heart disease',
            body: '**Coronary heart disease (CHD)** happens when the **coronary arteries become blocked**, usually by fatty deposits (cholesterol) building up in their walls, sometimes with a blood clot on top.\n\nThe heart muscle beyond the blockage gets **less oxygen and glucose**, so it cannot **respire** aerobically and may die. This can cause chest pain or a **heart attack**.\n\n**Risk factors:** diet (high in saturated fat or salt), lack of exercise, stress, smoking, genetic predisposition (family history), age (risk rises with age) and sex (men are at higher risk at younger ages).\n\n**Reducing the risk:**\n- **Diet**: eat less saturated fat and salt and more fibre, fruit and vegetables; avoid obesity. This reduces fatty deposits and blood pressure.\n- **Exercise**: regular exercise strengthens the heart, lowers blood pressure, helps control body mass and can improve the balance of blood fats.\n\nAge, sex and genes cannot be changed, but diet, exercise, smoking and stress can.'
          }
        ],
        keyTerms: [
          ['Atrium', 'Upper chamber of the heart that receives blood from veins.'],
          ['Ventricle', 'Lower chamber of the heart with thick muscular walls that pumps blood into arteries.'],
          ['Septum', 'The wall of muscle that separates the left and right sides of the heart.'],
          ['Coronary arteries', 'Arteries on the surface of the heart that supply the heart muscle with oxygenated blood.'],
          ['ECG', 'Electrocardiogram: a recording of the electrical activity of the heart.'],
          ['Coronary heart disease', 'Disease caused by blockage of the coronary arteries, reducing the supply of oxygen to heart muscle.']
        ],
        worked: [
          {
            q: 'A student counts 18 pulse beats in 15 seconds at rest and 33 beats in 15 seconds just after exercise. Calculate both heart rates and the percentage increase.',
            steps: [
              'Resting: 18 × 4 = 72 beats per minute.',
              'After exercise: 33 × 4 = 132 beats per minute.',
              'Increase = 132 − 72 = 60 beats per minute.',
              'Percentage increase = (60 ÷ 72) × 100 = 83.3%.'
            ],
            answer: '72 and 132 beats per minute; an 83% increase'
          }
        ],
        mistakes: [
          'Saying the heart muscle gets oxygen from the blood inside its chambers. It is supplied by the coronary arteries.',
          'Saying the right ventricle has the thicker wall. The left is thicker because it pumps blood around the whole body.',
          'Saying valves "open and close to pump blood". Muscles pump; valves only prevent backflow.'
        ],
        examTips: [
          'When explaining heart rate and exercise, always mention respiration in muscles, more oxygen and glucose needed and more CO₂ removed.',
          'In "discuss" questions about CHD, give both diet and exercise and say how each lowers risk.'
        ]
      },
      {
        id: 'B9.3', title: 'Blood vessels',
        objectives: [
          'Describe the structure of arteries, veins and capillaries: relative thickness of wall, diameter of the lumen and the presence of valves in veins',
          'State the functions of capillaries'
        ],
        supplement: [
          'Explain how the structure of arteries and veins is related to the pressure of the blood that they transport',
          'Explain how the structure of capillaries is related to their functions',
          'Identify in diagrams and images the main blood vessels to and from the heart (vena cava, aorta, pulmonary artery and pulmonary vein) and lungs (pulmonary artery and pulmonary vein)'
        ],
        notes: [
          {
            h: 'Three types of blood vessel',
            body: 'Arteries carry blood away from the heart; veins carry it back; capillaries connect them inside the organs.',
            table: { head: ['Feature', 'Artery', 'Vein', 'Capillary'], rows: [
              ['Wall', 'Thick, with muscle and elastic tissue', 'Thin, with little muscle', 'One cell thick'],
              ['Lumen', 'Narrow', 'Wide', 'Very narrow (about one red blood cell wide)'],
              ['Valves', 'No (except at the base of aorta and pulmonary artery)', 'Yes', 'No'],
              ['Blood pressure', 'High', 'Low', 'Falling']
            ] }
          },
          {
            h: 'Structure linked to pressure',
            body: '**Arteries** carry blood at **high pressure** that surges with each heartbeat.\n- **Thick, muscular walls** withstand the high pressure without bursting.\n- **Elastic tissue** stretches as the pulse passes and then recoils, smoothing the flow and keeping pressure up.\n- A **narrow lumen** helps maintain high pressure.\n\n**Veins** carry blood at **low pressure**.\n- **Thin walls** are enough, because pressure is low.\n- A **wide lumen** reduces resistance to flow.\n- **Valves** prevent blood flowing backwards. Contracting skeletal muscles squeeze veins and push blood towards the heart.',
            sup: true
          },
          {
            h: 'Capillaries',
            body: '**Functions:** capillaries **exchange substances** between the blood and the tissues. Oxygen and glucose diffuse out to cells; carbon dioxide and urea diffuse in.\n\n**Structure related to function (Supplement):**\n- **Walls one cell thick**: a **short diffusion distance**.\n- **Walls are leaky**: some plasma passes out to form tissue fluid that bathes cells.\n- **Very narrow**: red blood cells pass in single file, close to the wall.\n- **Huge number, highly branched**: a **large surface area** for exchange, and every cell is close to a capillary.\n- Blood flows **slowly**, allowing more time for exchange.'
          },
          {
            h: 'Main blood vessels of the heart and lungs',
            body: '- **Vena cava**: brings deoxygenated blood from the body into the **right atrium**.\n- **Pulmonary artery**: carries deoxygenated blood from the **right ventricle** to the **lungs**.\n- **Pulmonary vein**: carries oxygenated blood from the lungs to the **left atrium**.\n- **Aorta**: carries oxygenated blood from the **left ventricle** to the body.\n\nThe **pulmonary artery** is the only artery carrying deoxygenated blood, and the **pulmonary vein** is the only vein carrying oxygenated blood. Arteries and veins are defined by direction (away from / towards the heart), not by oxygen content.\n\nFull route: vena cava → right atrium → right ventricle → pulmonary artery → lungs → pulmonary vein → left atrium → left ventricle → aorta → body.',
            sup: true
          }
        ],
        keyTerms: [
          ['Artery', 'A blood vessel that carries blood away from the heart at high pressure.'],
          ['Vein', 'A blood vessel that carries blood back to the heart at low pressure; contains valves.'],
          ['Capillary', 'A tiny blood vessel with walls one cell thick where substances are exchanged with tissues.'],
          ['Lumen', 'The space inside a blood vessel through which blood flows.'],
          ['Aorta', 'The main artery, carrying oxygenated blood from the left ventricle to the body.'],
          ['Vena cava', 'The main vein, returning deoxygenated blood from the body to the right atrium.']
        ],
        worked: [
          {
            q: 'Compare the structure of an artery and a vein. (4 marks)',
            steps: [
              'Each point must name both vessels.',
              'Wall: an artery has a thick muscular, elastic wall; a vein has a thin wall with little muscle.',
              'Lumen: an artery has a narrow lumen; a vein has a wide lumen.',
              'Valves: veins have valves; arteries do not (except where they leave the heart).'
            ],
            answer: 'Arteries have thicker, more muscular and elastic walls than veins, a narrower lumen, and no valves, while veins have valves to stop backflow of the low-pressure blood.'
          }
        ],
        mistakes: [
          'Saying "arteries carry oxygenated blood and veins carry deoxygenated blood". The pulmonary vessels are the exceptions; define by direction.',
          'Saying capillary walls are "thin". Say "one cell thick" for full credit.',
          'Saying veins have thick walls to stop backflow. Valves stop backflow; walls are thin.'
        ],
        examTips: [
          'Use comparative words: "thicker wall", "narrower lumen". One-sided statements often fail to score in a comparison.',
          'Link capillary features to diffusion: short distance, large surface area.'
        ]
      },
      {
        id: 'B9.4', title: 'Blood',
        objectives: [
          'List the components of blood as red blood cells, white blood cells, platelets and plasma',
          'Identify red and white blood cells in photomicrographs and diagrams',
          'State the functions of red blood cells (oxygen transport, including the role of haemoglobin), white blood cells (phagocytosis and antibody production), platelets (clotting) and plasma (transport of blood cells, ions, nutrients, urea, hormones and carbon dioxide)'
        ],
        supplement: [
          'Identify lymphocytes and phagocytes in photomicrographs and diagrams',
          'State the functions of lymphocytes (antibody production) and phagocytes (engulfing pathogens by phagocytosis)',
          'State the roles of blood clotting as preventing blood loss and the entry of pathogens'
        ],
        notes: [
          {
            h: 'Components of blood',
            body: 'Blood is made of cells and cell fragments carried in a liquid called plasma.',
            table: { head: ['Component', 'Appearance', 'Function'], rows: [
              ['Red blood cells', 'Biconcave discs, no nucleus, most numerous', 'Transport oxygen, using haemoglobin'],
              ['White blood cells', 'Larger, have a nucleus, fewer', 'Phagocytosis and antibody production'],
              ['Platelets', 'Small cell fragments, no nucleus', 'Clotting (details not required)'],
              ['Plasma', 'Pale yellow liquid, mostly water', 'Transports blood cells, ions, nutrients (e.g. glucose), urea, hormones and carbon dioxide']
            ] }
          },
          {
            h: 'Red blood cells and haemoglobin',
            body: 'Red blood cells contain **haemoglobin**, a red protein containing **iron**. In the lungs, where oxygen concentration is high, haemoglobin **combines with oxygen** to form oxyhaemoglobin. In respiring tissues, where oxygen concentration is low, it **releases the oxygen**.\n\nRed blood cells have **no nucleus**, leaving more room for haemoglobin, and a **biconcave shape**, which gives a large surface area for oxygen to diffuse in and out. Most carbon dioxide is carried in the **plasma** (mainly as hydrogencarbonate ions), not by haemoglobin.'
          },
          {
            h: 'Two kinds of white blood cell',
            body: '**Phagocytes**\n- Have a **lobed** (multi-lobed) nucleus and granular cytoplasm.\n- **Engulf pathogens by phagocytosis**: they surround the pathogen, take it into a vacuole and digest it with enzymes.\n\n**Lymphocytes**\n- Have a **large, round nucleus** that fills most of the cell, with only a thin rim of cytoplasm.\n- **Produce antibodies**, which help destroy pathogens.\n\nIn a blood smear photomicrograph, red cells are pale discs with no nucleus; white cells are the few cells with a stained (usually purple) nucleus.',
            sup: true
          },
          {
            h: 'Blood clotting',
            body: 'When a blood vessel is damaged, **platelets** help form a **clot** that seals the wound. (Details of how are not needed.)\n\nRoles of clotting:\n- **Prevents blood loss**.\n- **Prevents the entry of pathogens** into the body through the wound.\n\nThe clot dries to form a scab, which protects the area while new skin grows underneath.',
            sup: true
          }
        ],
        keyTerms: [
          ['Haemoglobin', 'A red, iron-containing protein in red blood cells that combines with oxygen.'],
          ['Plasma', 'The liquid part of blood that transports cells, ions, nutrients, urea, hormones and carbon dioxide.'],
          ['Platelets', 'Cell fragments in the blood involved in clotting.'],
          ['Phagocyte', 'A white blood cell with a lobed nucleus that engulfs and digests pathogens (phagocytosis).'],
          ['Lymphocyte', 'A white blood cell with a large round nucleus that produces antibodies.'],
          ['Phagocytosis', 'The process by which a phagocyte engulfs and digests a pathogen.']
        ],
        worked: [
          {
            q: 'State the four components of blood and the job of each. (4 marks)',
            steps: [
              'Red blood cells: transport oxygen, using haemoglobin.',
              'White blood cells: phagocytes engulf pathogens; lymphocytes make antibodies.',
              'Platelets: help the blood clot, sealing wounds and stopping pathogens getting in.',
              'Plasma: transports blood cells, ions, nutrients (such as glucose), urea, hormones and carbon dioxide.'
            ],
            answer: 'Red cells carry oxygen, white cells defend against pathogens, platelets help clotting and plasma transports dissolved substances and the cells.'
          }
        ],
        mistakes: [
          'Saying red blood cells carry carbon dioxide as their main job. Their job is oxygen transport; plasma carries most CO₂.',
          'Saying lymphocytes engulf pathogens. Phagocytes engulf; lymphocytes make antibodies.',
          'Calling platelets cells. They are cell fragments.'
        ],
        examTips: [
          'To identify white cells: lobed nucleus = phagocyte; large round nucleus filling the cell = lymphocyte.',
          'For plasma, list several transported substances. Cambridge often wants at least three.'
        ]
      }
    ],
    questions: [
      { sub: 'B9.1', q: 'What is the route of blood in the single circulation of a fish?', options: ['Heart → body → gills → heart', 'Heart → gills → heart → body → heart', 'Heart → gills → body → heart', 'Gills → heart → body → gills'], correct: 2, hint: 'Blood passes through the heart only once per circuit.', why: 'In a fish, the heart pumps blood to the gills, then directly to the body and back to the heart. Going back through the heart between gills and body would be a double circulation.', sup: true },
      { sub: 'B9.1', q: 'What is the main advantage of a double circulation?', options: ['Blood is pumped again after the lungs, so it reaches the body at high pressure', 'Blood passes through the gills twice, collecting more oxygen each time', 'The heart has to do less work, as each side pumps blood a shorter distance', 'Oxygenated and deoxygenated blood are mixed in the heart before going to the body'], correct: 0, hint: 'Think about what happens to pressure in the lung capillaries.', why: 'Blood loses pressure in the lungs; returning to the heart lets it be re-pumped at high pressure, so oxygen reaches tissues quickly. Mammals have no gills, the heart does more work, and the septum keeps the two types of blood separate.', sup: true },
      { sub: 'B9.2', q: 'Which chamber of the heart has the thickest muscular wall?', options: ['Right atrium', 'Left atrium', 'Right ventricle', 'Left ventricle'], correct: 3, hint: 'Which chamber pumps blood the furthest?', why: 'The left ventricle pumps blood all around the body at high pressure, so it has the thickest wall. The right ventricle pumps only to the lungs, and the atria only push blood into the ventricles.' },
      { sub: 'B9.2', q: 'What is the function of the coronary arteries?', options: ['To carry blood from the heart to the lungs', 'To supply the heart muscle with oxygen and glucose', 'To carry blood back to the heart from the body', 'To separate the left and right sides of the heart'], correct: 1, hint: 'Heart muscle also respires.', why: 'Coronary arteries supply the heart muscle itself with oxygenated blood. The pulmonary artery goes to the lungs, the vena cava returns blood from the body, and the septum separates the two sides.' },
      { sub: 'B9.2', q: 'Which is NOT a risk factor for coronary heart disease?', options: ['Smoking', 'A diet high in saturated fat', 'Regular aerobic exercise', 'Genetic predisposition'], correct: 2, hint: 'One of these lowers the risk.', why: 'Regular exercise reduces the risk of CHD. Smoking, a high saturated-fat diet and a family history all increase the risk.' },
      { sub: 'B9.2', q: 'When the ventricles contract, what happens to the valves between the atria and ventricles?', options: ['They close, preventing backflow into the atria', 'They open, letting blood into the atria', 'They stay open throughout', 'They push blood into the arteries'], correct: 0, hint: 'Pressure in the ventricles rises above that in the atria.', why: 'Ventricle contraction raises pressure and shuts the atrioventricular valves, stopping blood flowing back into the atria. Valves do not pump blood; muscle does.', sup: true },
      { sub: 'B9.2', q: 'Why does heart rate increase during exercise?', options: ['To cool the blood as it passes through the working muscles', 'Because the heart muscle is denatured by the rise in body temperature', 'To deliver more oxygen and glucose to respiring muscles and remove more CO₂', 'To slow down the flow of blood to the muscles so they have more time to absorb oxygen'], correct: 2, hint: 'Muscles are respiring faster.', why: 'Working muscles respire faster, needing more oxygen and glucose and making more CO₂; a faster heart rate supplies these and removes waste. The other options are incorrect: faster heart rate speeds blood flow, and heat is lost mainly through the skin.', sup: true },
      { sub: 'B9.3', q: 'Which feature is found in veins but not in arteries?', options: ['Thick muscular walls', 'Valves along their length', 'Elastic tissue', 'Narrow lumen'], correct: 1, hint: 'Blood in veins is at low pressure and may flow back.', why: 'Veins have valves along their length to prevent backflow at low pressure. Arteries have the thick muscular walls, more elastic tissue and narrower lumen.' },
      { sub: 'B9.3', q: 'How is the structure of a capillary related to its function?', options: ['Its wall is one cell thick, giving a short diffusion distance', 'It has thick walls to withstand high pressure', 'It has valves to stop backflow', 'It has a wide lumen to carry a lot of blood quickly'], correct: 0, hint: 'Capillaries exchange substances with tissues.', why: 'A wall one cell thick gives a short diffusion distance for exchange. Thick walls describe arteries, valves describe veins, and capillaries have a very narrow lumen.', sup: true },
      { sub: 'B9.3', q: 'Which blood vessel carries oxygenated blood from the lungs to the heart?', options: ['Pulmonary artery', 'Aorta', 'Vena cava', 'Pulmonary vein'], correct: 3, hint: 'It flows towards the heart, so it is a vein.', why: 'The pulmonary vein brings oxygenated blood from the lungs to the left atrium. The pulmonary artery takes deoxygenated blood to the lungs, the aorta leaves the left ventricle, and the vena cava brings deoxygenated blood from the body.', sup: true },
      { sub: 'B9.4', q: 'A white blood cell in a blood smear has a large round nucleus that fills most of the cell. What is it and what does it do?', options: ['Phagocyte; engulfs pathogens', 'Lymphocyte; produces antibodies', 'Red blood cell; carries oxygen', 'Platelet; helps clotting'], correct: 1, hint: 'Phagocytes have lobed nuclei.', why: 'A large round nucleus with little cytoplasm identifies a lymphocyte, which produces antibodies. Phagocytes have lobed nuclei, and red blood cells and platelets have no nucleus.', sup: true },
      { sub: 'B9.4', q: 'Which substance is NOT normally transported dissolved in plasma?', options: ['Urea', 'Hormones', 'Haemoglobin', 'Carbon dioxide'], correct: 2, hint: 'One of these is inside cells.', why: 'Haemoglobin is inside red blood cells, not dissolved in plasma. Plasma transports urea, hormones, carbon dioxide, ions and nutrients.' },
      { sub: 'B9.4', q: 'What are the two roles of blood clotting?', options: ['Preventing blood loss and preventing entry of pathogens', 'Carrying oxygen and making antibodies', 'Engulfing bacteria and making scabs', 'Lowering blood pressure and cooling the body'], correct: 0, hint: 'Think about an open wound.', why: 'Clotting seals a wound, preventing blood loss and stopping pathogens getting in. Oxygen transport and antibodies are functions of red and white cells, and phagocytes engulf bacteria.', sup: true },
      { sub: 'B9.1', q: 'In the double circulation of a mammal, where does blood go straight after leaving the right ventricle?', options: ['To the body', 'To the left atrium', 'To the lungs', 'To the right atrium'], correct: 2, hint: 'The right side deals with deoxygenated blood.', why: 'The right ventricle pumps deoxygenated blood through the pulmonary artery to the lungs. It returns to the left atrium in the pulmonary vein.', sup: true },
      { sub: 'B9.2', q: 'What is the function of the valves in the heart?', options: ['To prevent backflow of blood', 'To pump blood', 'To make red blood cells', 'To add oxygen to blood'], correct: 0, hint: 'They keep blood flowing one way.', why: 'Valves close to stop blood flowing backwards, so blood flows in one direction. The muscular walls of the chambers pump the blood.' },
      { sub: 'B9.2', q: 'Which change helps reduce the risk of coronary heart disease?', options: ['Eating more saturated fat', 'Taking regular exercise', 'Smoking fewer than ten cigarettes a day', 'Eating more salt'], correct: 1, hint: 'Which is a healthy change?', why: 'Regular exercise lowers the risk. A diet high in saturated fat and salt raises it, and any smoking raises it.' },
      { sub: 'B9.3', q: 'Why do arteries have thick, muscular and elastic walls?', options: ['To allow diffusion into tissues', 'To prevent backflow with valves', 'To carry blood at low pressure', 'To withstand and maintain the high pressure of blood from the heart'], correct: 3, hint: 'Blood leaves the heart in pulses.', why: 'Arteries carry blood away from the heart at high pressure; thick walls withstand it and the elastic tissue stretches and recoils to keep it flowing. Capillaries allow diffusion and veins have valves.', sup: true },
      { sub: 'B9.3', q: 'Which blood vessel carries deoxygenated blood from the heart to the lungs?', options: ['Pulmonary vein', 'Aorta', 'Pulmonary artery', 'Vena cava'], correct: 2, hint: 'Arteries carry blood away from the heart.', why: 'The pulmonary artery carries deoxygenated blood from the right ventricle to the lungs. The pulmonary vein brings oxygenated blood back, the aorta takes oxygenated blood to the body and the vena cava returns deoxygenated blood from the body.', sup: true },
      { sub: 'B9.4', q: 'What is the function of lymphocytes?', options: ['To make antibodies', 'To carry oxygen', 'To clot the blood', 'To carry carbon dioxide'], correct: 0, hint: 'They are one of the two kinds of white blood cell.', why: 'Lymphocytes make antibodies. Phagocytes engulf pathogens, red blood cells carry oxygen and platelets help blood clot.', sup: true },
      { sub: 'B9.1', q: 'What is a circulatory system?', options: ['A system of glands that release hormones into the air', 'A system of nerves that carries impulses to muscles', 'A system of tubes that carries air to the lungs', 'A system of blood vessels with a pump and valves that keep blood flowing one way'], correct: 3, hint: 'It needs vessels, a pump and valves.', why: 'The circulatory system is made of blood vessels, a pump (the heart) and valves that make sure blood flows in one direction.' },
      { sub: 'B9.1', q: 'What would happen if the valves in the circulatory system did not close properly?', options: ['Blood would turn into plasma', 'Some blood would flow backwards', 'The heart would pump twice as much blood', 'Blood would stop carrying oxygen'], correct: 1, hint: 'What is the job of a valve?', why: 'Valves keep the blood flowing in one direction. If they leak, some blood flows back, so less blood is pumped forwards with each beat.' },
      { sub: 'B9.1', q: 'How many times does blood pass through the heart in one complete circuit of a fish and of a mammal?', options: ['Fish twice, mammal twice', 'Fish twice, mammal once', 'Fish once, mammal twice', 'Fish once, mammal once'], correct: 2, hint: 'Single or double?', why: 'A fish has a single circulation: heart, gills, body, heart. A mammal has a double circulation: blood goes through the heart on the way to the lungs and again on the way to the body.', sup: true },
      { sub: 'B9.1', q: 'Blood leaving the gills of a fish goes straight to the rest of the body. Why is this a disadvantage?', options: ['The blood has lost pressure in the gills, so it flows slowly to the body', 'The blood must return to the heart before it can carry oxygen', 'The blood has lost its oxygen in the gills', 'The gills add too much pressure, which damages body cells'], correct: 0, hint: 'What happens to the pressure of blood when it passes through tiny capillaries?', why: 'Blood loses pressure as it passes through the narrow capillaries of the gills. In a mammal, blood goes back to the heart and is pumped again at high pressure.', sup: true },
      { sub: 'B9.3', q: 'A blood vessel has a wall one cell thick. What is it, and what happens there?', options: ['An artery, where blood flows at high pressure', 'A vein, where valves stop blood flowing backwards', 'A capillary, where blood is pumped faster', 'A capillary, where substances are exchanged between the blood and the cells'], correct: 3, hint: 'Thin walls are good for diffusion.', why: 'Capillaries have walls one cell thick, so oxygen, glucose and carbon dioxide have only a short distance to diffuse.' },
      { sub: 'B9.3', q: 'Under a microscope, vessel M has a thick wall and a narrow lumen. Vessel N has a thin wall and a wide lumen. What are they?', options: ['M is a capillary and N is an artery', 'M is an artery and N is a vein', 'M is a vein and N is a capillary', 'M is a vein and N is an artery'], correct: 1, hint: 'Which vessel must withstand high pressure?', why: 'Arteries have thick walls and a narrow lumen because the blood in them is at high pressure. Veins have thinner walls and a wider lumen.' },
      { sub: 'B9.4', q: 'A person has a low number of platelets in the blood. What is the most likely effect?', options: ['The heart beats more slowly', 'The person cannot fight off infections', 'A small cut bleeds for longer than normal', 'The blood carries less oxygen'], correct: 2, hint: 'What do platelets do at a wound?', why: 'Platelets help the blood to clot. With few platelets, clots form slowly, so cuts bleed for longer.' },
      { sub: 'B9.4', q: 'Which part of the blood contains haemoglobin, and what does haemoglobin do?', options: ['Red blood cells; it carries oxygen', 'Platelets; it helps blood to clot', 'Plasma; it carries urea', 'White blood cells; it kills pathogens'], correct: 0, hint: 'It gives blood its colour.', why: 'Haemoglobin is in red blood cells. It combines with oxygen in the lungs and releases it in the tissues.' },
      { sub: 'B9.4', q: 'A photograph of blood shows a cell surrounding a bacterium and taking it in. What is the cell?', options: ['A red blood cell', 'A lymphocyte', 'A platelet', 'A phagocyte'], correct: 3, hint: 'The process is called phagocytosis.', why: 'Phagocytes engulf pathogens and digest them. Lymphocytes make antibodies.', sup: true }
    ],
    written: [
      { sub: 'B9.3', q: 'Explain how the structures of arteries and veins are related to the pressure of the blood they carry.', marks: 5, markScheme: ['Arteries carry blood at high pressure', 'Arteries have thick (muscular) walls to withstand high pressure', 'Elastic tissue stretches and recoils (to maintain pressure / smooth flow)', 'Veins carry blood at low pressure so have thin walls', 'Veins have a wide lumen to reduce resistance to flow', 'Veins have valves to prevent backflow (because pressure is low)'], sup: true },
      { sub: 'B9.2', q: 'Describe coronary heart disease and discuss how diet and exercise can reduce the risk of developing it.', marks: 6, markScheme: ['Coronary arteries become blocked / narrowed', 'by fatty deposits / cholesterol (or blood clot)', 'Heart muscle receives less oxygen / glucose, so cannot respire (and may die / heart attack)', 'Diet: reduce saturated fat / cholesterol intake', 'Diet: reduce salt / avoid obesity, lowering blood pressure', 'Exercise: strengthens heart / lowers blood pressure', 'Exercise: helps reduce body mass / fatty deposits'] },
      { sub: 'B9.1', q: 'Describe the double circulation of a mammal and explain one advantage it has over the single circulation of a fish.', marks: 4, markScheme: ['Blood passes through the heart twice in one complete circuit', 'Pulmonary circulation: heart to lungs and back to heart', 'Systemic circulation: heart to body and back to heart', 'Advantage: blood returning from lungs is pumped again / at higher pressure', 'So blood flows faster / oxygen delivered to tissues more quickly'], sup: true },
      { sub: 'B9.4', q: 'State the functions of red blood cells, platelets and plasma.', marks: 3, markScheme: ['Red blood cells: transport oxygen (using haemoglobin)', 'Platelets: (blood) clotting', 'Plasma: transport of blood cells / ions / nutrients / urea / hormones / carbon dioxide (any two)'] },
      { sub: 'B9.2', q: 'Describe how blood is moved through the heart in one heartbeat, starting when blood enters the right atrium.', marks: 5, markScheme: ['Blood enters the right atrium from the vena cava', 'Atria contract, pushing blood into the ventricles through the (atrioventricular) valves', 'Ventricles contract', 'Valves between atria and ventricles close to prevent backflow', 'Blood leaves the right ventricle through the pulmonary artery (to the lungs) and the left ventricle through the aorta (to the body)', 'Valves at the bases of the pulmonary artery and aorta stop blood flowing back into the ventricles'], sup: true },
      { sub: 'B9.4', q: 'Explain how phagocytes and lymphocytes protect the body from pathogens.', marks: 4, markScheme: ['Phagocytes engulf / ingest pathogens', 'and digest them (phagocytosis)', 'Lymphocytes produce antibodies', 'Antibodies attach to pathogens / mark them for destruction / clump them together'] },
      { sub: 'B9.1', q: 'State the three main parts of the circulatory system of a mammal and describe the function of each part.', marks: 3, markScheme: ['Heart: a pump that pushes blood around the body / pumps the blood', 'Blood vessels / arteries, veins and capillaries: carry the blood', 'Valves: make sure blood flows in one direction / prevent backflow / stop blood flowing backwards'], model: 'The heart is a pump that pushes blood around the body. The blood vessels (arteries, veins and capillaries) carry the blood to and from the organs. Valves make sure that the blood flows in one direction.' },
      { sub: 'B9.1', q: 'The blood pressure leaving the heart of a fish is 5 kPa and the pressure of blood reaching its body muscles is 2 kPa. In a mammal the pressure of blood leaving the left side of the heart is 16 kPa.\n(a) Explain why the pressure of the blood falls before it reaches the muscles of the fish.\n(b) Explain how a double circulation gives the mammal a higher blood pressure to its body, and state one advantage of this.', marks: 4, markScheme: ['(a) The blood passes through the capillaries of the gills first, where it loses pressure', '(b) In a mammal the blood returns to the heart after the lungs', 'and is pumped again (at high pressure) to the body / is pumped a second time', 'Oxygen / glucose is delivered to the cells faster (for respiration)'], model: 'In a fish the blood passes through the narrow capillaries of the gills before it reaches the muscles, so it loses pressure. In a mammal the blood returns to the heart from the lungs and is pumped a second time at high pressure to the body. This means oxygen and glucose are delivered to the cells faster for respiration.', sup: true },
      { sub: 'B9.3', q: 'Capillaries link arteries to veins.\n(a) State two substances that pass from the blood in a capillary into body cells.\n(b) Explain how two features of capillaries help this exchange.', marks: 4, markScheme: ['(a) Oxygen and glucose / amino acids / other nutrients', '(b) Walls are one cell thick / very thin', 'so there is a short distance for diffusion', 'Capillaries are narrow and branch many times, giving a large surface area / so blood is close to all cells / there are very many capillaries'], model: 'Oxygen and glucose pass from the blood into body cells. The walls of capillaries are only one cell thick, so there is a short distance for diffusion. There are many narrow, branched capillaries, which gives a large surface area and keeps the blood close to every cell.', sup: true }
    ]
  },
  {
    id: 'B10', strand: 'bio', emoji: '🦠',
    title: 'Diseases and immunity',
    subtitle: 'Pathogens, transmission, body defences, antibodies and vaccination',
    summary: 'Pathogens are organisms that cause disease. The body keeps most of them out with barriers, and destroys those that get in with white blood cells. Public health measures and vaccination stop diseases from spreading through a population.',
    subtopics: [
      {
        id: 'B10.1', title: 'Diseases and immunity',
        objectives: [
          'Describe a pathogen as a disease-causing organism',
          'Describe a transmissible disease as a disease in which the pathogen can be passed from one host to another',
          'State that a pathogen is transmitted by direct contact (including through blood and other body fluids) or indirectly (including from contaminated surfaces, food, animals and air)',
          'Describe the body defences against pathogens: skin, hairs in the nose, mucus, stomach acid and white blood cells',
          'Explain the importance of a clean water supply, hygienic food preparation, good personal hygiene, waste disposal and sewage treatment in controlling the spread of disease',
          'State that vaccinations are available for some pathogens to help control the spread of diseases'
        ],
        supplement: [
          'State the features of viruses: a protein coat and genetic material',
          'Describe active immunity as defence against a pathogen by antibody production in the body',
          'State that each pathogen has its own antigens, which have specific shapes',
          'Describe antibodies as proteins that bind to antigens leading to direct destruction of pathogens or marking of pathogens for destruction by phagocytes',
          'State that specific antibodies have complementary shapes which fit specific antigens',
          'Explain that active immunity is gained after an infection by a pathogen or by vaccination',
          'Outline the process of vaccination: weakened pathogens or their antigens are put into the body; the antigens stimulate an immune response by lymphocytes which produce antibodies; memory cells are produced that give long-term immunity',
          'Explain the role of vaccination in controlling the spread of diseases'
        ],
        notes: [
          {
            h: 'Pathogens and how they spread',
            body: 'A **pathogen** is a **disease-causing organism**. Pathogens include bacteria, viruses, fungi and protoctists.\n\nA **transmissible disease** is a disease in which the pathogen **can be passed from one host to another**. (A host is the organism the pathogen lives in.)\n\nPathogens are transmitted:\n- **By direct contact**, including through **blood** and other **body fluids** (e.g. HIV through sexual contact or shared needles; skin-to-skin contact).\n- **Indirectly**, including from **contaminated surfaces** (door handles), **food** (Salmonella in undercooked chicken), **water** (cholera), **animals** (mosquitoes carrying malaria) and **air** (droplets from coughs and sneezes carrying flu or COVID-19).\n\nNon-transmissible diseases, such as coronary heart disease or rickets, cannot be passed on.'
          },
          {
            h: 'The body’s defences',
            body: '**Barriers that keep pathogens out:**\n- **Skin**: a tough outer layer that pathogens cannot easily cross. Cuts are sealed by blood clotting.\n- **Hairs in the nose**: filter out larger particles from inhaled air.\n- **Mucus**: sticky mucus in the airways **traps** pathogens and dust; cilia sweep it up to the throat to be swallowed.\n- **Stomach acid**: hydrochloric acid **kills** most pathogens in food and drink.\n\n**If pathogens get in: white blood cells**\n- **Phagocytes** engulf and digest pathogens (phagocytosis).\n- **Lymphocytes** produce antibodies.'
          },
          {
            h: 'Stopping disease spreading',
            body: 'Many diseases are controlled not by medicine but by good public health:\n\n- **Clean water supply**: treating drinking water (filtering, chlorination) kills pathogens such as those causing cholera and typhoid.\n- **Hygienic food preparation**: washing hands, cooking food thoroughly, keeping raw and cooked food apart and storing food cold stops pathogens growing and spreading.\n- **Good personal hygiene**: washing hands after using the toilet and before eating removes pathogens; covering coughs reduces airborne spread.\n- **Waste disposal**: collecting rubbish stops flies and rats, which carry pathogens, from breeding.\n- **Sewage treatment**: treating human waste before it enters rivers stops faeces contaminating drinking water.\n\n**Vaccinations** are available for some pathogens (e.g. measles, polio, tetanus) and help control the spread of disease.'
          },
          {
            h: 'Viruses, antigens and antibodies',
            body: '**Viruses** are much smaller than bacteria and are not cells. A virus is just **genetic material** inside a **protein coat**. Viruses can only reproduce inside living host cells.\n\nEvery pathogen has molecules called **antigens** on its surface. **Each pathogen has its own antigens, with specific shapes.**\n\n**Antibodies** are **proteins** made by **lymphocytes**. Each type of antibody has a shape that is **complementary** to one specific antigen, so it fits that antigen only. Antibodies bind to antigens, which leads to:\n- **direct destruction** of the pathogen (e.g. making bacteria burst or clumping them together), or\n- **marking** the pathogen so that **phagocytes** recognise and destroy it.',
            sup: true
          },
          {
            h: 'Active immunity and vaccination',
            body: '**Active immunity** is defence against a pathogen by **antibody production in the body**. It is gained in two ways:\n- **after an infection** by the pathogen, or\n- **by vaccination**.\n\n**Vaccination:**\n1. **Weakened** (or dead) pathogens, or their **antigens**, are put into the body, usually by injection.\n2. The antigens **stimulate an immune response** by **lymphocytes**, which **produce antibodies** against them.\n3. **Memory cells** are produced that give **long-term immunity**.\n\nIf the real pathogen later enters, the memory cells cause antibodies to be produced **faster and in larger amounts**, so the pathogen is destroyed **before symptoms develop**.\n\n**Controlling spread:** if a large proportion of a population is vaccinated, there are too few people the pathogen can infect, so transmission is broken. This also protects people who cannot be vaccinated (**herd immunity**). Smallpox was eradicated worldwide this way.',
            sup: true,
            table: { head: ['Exposure', 'Speed of antibody production', 'Amount of antibody', 'Illness?'], rows: [['First (no memory cells)', 'Slow', 'Low', 'Usually yes'], ['Second (memory cells present)', 'Fast', 'High', 'Usually no']] }
          }
        ],
        keyTerms: [
          ['Pathogen', 'A disease-causing organism.'],
          ['Transmissible disease', 'A disease in which the pathogen can be passed from one host to another.'],
          ['Antigen', 'A molecule on the surface of a pathogen with a specific shape that triggers antibody production.'],
          ['Antibody', 'A protein that binds to a specific antigen, leading to direct destruction of the pathogen or marking it for destruction by phagocytes.'],
          ['Active immunity', 'Defence against a pathogen by antibody production in the body.'],
          ['Memory cells', 'Lymphocytes produced in an immune response that remain in the body and give long-term immunity.'],
          ['Vaccination', 'Putting weakened pathogens or their antigens into the body to stimulate the production of antibodies and memory cells.']
        ],
        worked: [
          {
            q: 'In a town of 40 000 people, 34 000 are vaccinated against measles. Calculate the percentage vaccinated, and explain why unvaccinated people are also less likely to catch measles.',
            steps: [
              'Percentage = (34 000 ÷ 40 000) × 100 = 85%.',
              'Most people the virus could pass to are immune.',
              'So an infected person is unlikely to meet and infect a susceptible person; chains of transmission are broken.'
            ],
            answer: '85%; high vaccination coverage reduces transmission, which protects the unvaccinated (herd immunity).'
          },
          {
            sup: true, q: 'Explain how a vaccine protects a child from measles. (4 marks)',
            steps: [
              'Say what the vaccine contains: weakened or harmless measles pathogens, or their antigens.',
              'The antigens are recognised and lymphocytes make specific antibodies against them.',
              'Memory cells are made, which stay in the body.',
              'If the real measles virus enters later, the memory cells make antibodies so quickly that the virus is destroyed before the child becomes ill.'
            ],
            answer: 'The vaccine contains harmless measles antigens. Lymphocytes make antibodies and memory cells; on a later infection the memory cells give a fast, large antibody response, so the child does not become ill.'
          }
        ],
        mistakes: [
          'Saying antibodies "kill" pathogens on their own every time. They bind to antigens, which leads to direct destruction or marks pathogens for phagocytes.',
          'Saying a vaccine contains antibodies. It contains weakened pathogens or antigens; the body makes the antibodies.',
          'Saying phagocytes make antibodies. Lymphocytes do.',
          'Saying viruses are cells or can be killed by antibiotics.'
        ],
        examTips: [
          'Use "complementary shape" when explaining why each antibody fits only one antigen.',
          'For vaccination, give the three steps in order and mention memory cells; that is usually where the final mark is.',
          'For public health measures, explain how each one stops transmission, not just name it.'
        ]
      }
    ],
    questions: [
      { sub: 'B10.1', q: 'What is a pathogen?', options: ['Any microorganism', 'A disease-causing organism', 'A chemical that causes disease', 'A white blood cell'], correct: 1, hint: 'Not all microorganisms are harmful.', why: 'A pathogen is a disease-causing organism. Many microorganisms are harmless or useful, a chemical is not an organism, and white blood cells fight pathogens.' },
      { sub: 'B10.1', q: 'Which is an example of indirect transmission of a pathogen?', options: ['Through blood in a shared needle', 'Through sexual contact', 'From a contaminated door handle', 'From mother to baby across the placenta'], correct: 2, hint: 'Indirect means there is something in between the two people.', why: 'A contaminated surface is indirect transmission. Shared needles, sexual contact and the placenta all involve direct contact with body fluids.' },
      { sub: 'B10.1', q: 'How does mucus in the airways defend against pathogens?', options: ['It traps pathogens so they can be removed', 'It produces antibodies that destroy pathogens', 'It kills pathogens with acid as they are breathed in', 'It engulfs pathogens and digests them'], correct: 0, hint: 'Mucus is sticky.', why: 'Sticky mucus traps pathogens and dust, and cilia move it out of the airways. Antibodies come from lymphocytes, acid is in the stomach, and engulfing is done by phagocytes.' },
      { sub: 'B10.1', q: 'Why does treating sewage reduce the spread of cholera?', options: ['It adds vaccine to the water so that people become immune to cholera', 'It kills the mosquitoes that carry cholera bacteria between people', 'It increases stomach acid in people who drink the treated water', 'It stops faeces containing pathogens from contaminating drinking water'], correct: 3, hint: 'Cholera is spread in water contaminated with human waste.', why: 'Cholera bacteria are in the faeces of infected people; treating sewage stops them reaching water that people drink. It does not vaccinate people, kill mosquitoes or change stomach acid.' },
      { sub: 'B10.1', q: 'What are the features of a virus?', options: ['Cell wall and circular DNA', 'Nucleus and cytoplasm', 'Protein coat and genetic material', 'Cell membrane and ribosomes'], correct: 2, hint: 'Viruses are not cells.', why: 'A virus is genetic material inside a protein coat. Cell walls, nuclei, cytoplasm, membranes and ribosomes are cell structures that viruses lack.', sup: true },
      { sub: 'B10.1', q: 'Why does an antibody against measles not protect against chickenpox?', options: ['Antibodies only last a few days, so they are gone before chickenpox infects', 'The antibody’s shape is complementary only to measles antigens', 'Chickenpox is caused by bacteria, which antibodies cannot bind to', 'Chickenpox has no antigens on its surface for antibodies to bind to'], correct: 1, hint: 'Think about shape and fit.', why: 'Each antibody has a shape complementary to one specific antigen; chickenpox antigens have a different shape. Chickenpox is a virus with its own antigens, and memory can last for years.', sup: true },
      { sub: 'B10.1', q: 'What does a vaccine contain?', options: ['Weakened pathogens or their antigens', 'Ready-made antibodies against the pathogen', 'Antibiotics that kill the pathogen', 'Memory cells from a person who has recovered'], correct: 0, hint: 'The vaccine must trigger the body to respond.', why: 'Vaccines contain weakened (or dead) pathogens or their antigens, which stimulate lymphocytes. The body makes its own antibodies and memory cells; antibiotics treat bacterial infections.', sup: true },
      { sub: 'B10.1', q: 'Why does a vaccinated person not usually become ill when infected with the real pathogen?', options: ['The vaccine stays in the blood and kills the pathogen directly', 'Memory cells cause antibodies to be made quickly and in large amounts', 'Phagocytes cannot detect the pathogen, so it passes through the body harmlessly', 'The pathogen’s antigens have changed shape after meeting the vaccine'], correct: 1, hint: 'What was produced during vaccination that lasts a long time?', why: 'Memory cells give a fast, large antibody response, destroying the pathogen before symptoms develop. The vaccine itself does not kill pathogens, phagocytes still detect them, and if antigens changed shape the vaccine would not work.', sup: true },
      { sub: 'B10.1', q: 'Which statement describes active immunity?', options: ['Receiving antibodies from breast milk or across the placenta', 'Defence against a pathogen by antibody production in the body', 'Being given antibiotics to kill a bacterial pathogen', 'Having intact skin that stops pathogens entering'], correct: 1, hint: 'The key word is "production".', why: 'Active immunity means the body makes its own antibodies, after infection or vaccination. Antibodies from breast milk are made by someone else; antibiotics and skin are not immunity.', sup: true },
      { sub: 'B10.1', q: 'How do antibodies help phagocytes destroy bacteria?', options: ['They mark the bacteria by binding to their antigens', 'They produce acid that breaks down the bacteria', 'They make the phagocytes divide to form more phagocytes', 'They carry oxygen to the phagocytes for respiration'], correct: 0, hint: 'Antibodies bind to antigens.', why: 'Antibodies bind to antigens, marking pathogens so phagocytes recognise and engulf them. They do not produce acid, make phagocytes divide or carry oxygen.', sup: true },
      { sub: 'B10.1', q: 'In which situation is a person most likely to catch a food-borne disease?', options: ['Eating cooked food that has been covered and stored in a fridge', 'Eating thoroughly cooked chicken straight after it has been cooked', 'Washing hands with soap and water before cooking and eating', 'Using the same chopping board for raw chicken and salad without washing it'], correct: 3, hint: 'Look for cross-contamination.', why: 'Raw chicken may carry pathogens like Salmonella, which transfer to salad that is not cooked. The other three are good food hygiene that reduce the risk.' },
      { sub: 'B10.1', q: 'Why does vaccinating most of a population protect the few people who are not vaccinated?', options: ['The vaccine spreads from person to person, so everyone becomes immune', 'Unvaccinated people make antibodies from the air around vaccinated people', 'The pathogen has few susceptible people to pass to, so transmission is reduced', 'Vaccination kills all pathogens in the area, so none are left to infect anyone'], correct: 2, hint: 'Think about chains of transmission.', why: 'With most people immune, the pathogen rarely finds a new host, so it cannot spread far (herd immunity). Vaccines do not spread between people, antibodies are not taken from air, and vaccination does not kill all pathogens.', sup: true },
      { sub: 'B10.1', q: 'What is a transmissible disease?', options: ['A disease caused by a lack of a nutrient', 'A disease that is inherited', 'A disease caused by smoking', 'A disease in which the pathogen can be passed from one host to another'], correct: 3, hint: 'Transmissible means it can be transmitted.', why: 'A transmissible disease is one in which the pathogen can be passed from one host to another. Deficiency and inherited diseases cannot be caught.' },
      { sub: 'B10.1', q: 'Which is an example of direct contact transmission?', options: ['Drinking contaminated water', 'Blood from an infected person entering a cut', 'Eating undercooked chicken', 'Being bitten by a mosquito'], correct: 1, hint: 'Body fluids from one person reaching another.', why: 'Direct contact includes transfer through blood and other body fluids. Water, food and animal vectors are indirect routes.' },
      { sub: 'B10.1', q: 'What is an antigen?', options: ['A protein made by lymphocytes', 'A type of white blood cell', 'A molecule on the surface of a pathogen that triggers antibody production', 'A drug that kills bacteria'], correct: 2, hint: 'Antibodies bind to it.', why: 'Antigens are molecules, often proteins, on the surface of pathogens; antibodies have shapes complementary to specific antigens. Antibodies are made by lymphocytes; antibiotics kill bacteria.', sup: true },
      { sub: 'B10.1', q: 'Which body defence acts by engulfing and digesting pathogens?', options: ['Phagocytes (white blood cells)', 'Hairs in the nose', 'Mucus', 'The skin'], correct: 0, hint: 'The others are barriers or traps.', why: 'Phagocytes, a type of white blood cell, engulf pathogens and digest them. The skin is a barrier, and hairs in the nose and mucus trap particles and pathogens.' },
      { sub: 'B10.1', q: 'Why does the stomach acid help defend the body?', options: ['It makes antibodies', 'It traps dust', 'It kills many pathogens in food and drink', 'It clots the blood'], correct: 2, hint: 'It is a chemical barrier.', why: 'Hydrochloric acid in the stomach kills many pathogens swallowed in food and drink. Mucus traps dust, lymphocytes make antibodies and platelets help clotting.' },
      { sub: 'B10.1', q: 'Which explains why a second infection by the same pathogen is usually fought off before symptoms appear?', options: ['The pathogen is weaker the second time', 'Memory cells make antibodies quickly and in large numbers', 'Antibodies from the first infection last for life in the blood', 'Phagocytes remember the pathogen'], correct: 1, hint: 'Which cells remain after the first infection?', why: 'Memory cells made during the first infection respond rapidly, producing many antibodies before the pathogen can multiply enough to cause illness.', sup: true }
    ],
    written: [
      { sub: 'B10.1', q: 'Outline how vaccination gives long-term protection against a disease.', marks: 4, markScheme: ['Weakened / dead pathogens or their antigens are put into the body', 'Antigens stimulate lymphocytes / immune response', 'Lymphocytes produce (specific) antibodies', 'Memory cells are produced', 'On later infection, antibodies are made faster / in greater amounts, so pathogen destroyed before symptoms'], sup: true },
      { sub: 'B10.1', q: 'Describe four ways the human body defends itself against pathogens before they reach the blood.', marks: 4, markScheme: ['Skin acts as a barrier', 'Hairs in the nose filter / trap particles', 'Mucus traps pathogens (cilia move it away)', 'Stomach acid kills pathogens (in food)', 'Blood clotting seals wounds'] },
      { sub: 'B10.1', q: 'Explain why each antibody can only protect against one type of pathogen.', marks: 3, markScheme: ['Each pathogen has its own antigens with specific shapes', 'Antibody has a shape complementary to one specific antigen', 'So it can only bind to / fit that antigen (not antigens of other pathogens)'], sup: true },
      { sub: 'B10.1', q: 'Explain how a clean water supply and good waste disposal help to control the spread of disease.', marks: 4, markScheme: ['Clean water: water treated / filtered / chlorinated', 'kills or removes pathogens, so they are not drunk (e.g. cholera)', 'Waste disposal: prevents breeding of animals that carry pathogens (flies / rats)', 'reduces contamination of food / water / surfaces'] },
      { sub: 'B10.1', q: 'Explain how antibodies help to destroy a pathogen. Use the terms antigen and complementary in your answer.', marks: 4, markScheme: ['Each pathogen has its own antigens with specific shapes', 'Lymphocytes produce antibodies', 'The antibody has a shape complementary to the antigen / fits only that antigen', 'Antibodies bind to the antigens', 'leading to direct destruction of the pathogen or marking it for phagocytes to engulf'], sup: true },
      { sub: 'B10.1', q: 'Food handlers are told to wash their hands and to keep raw meat away from cooked food. Explain how each of these reduces the spread of disease.', marks: 4, markScheme: ['Washing hands removes / kills pathogens (on the hands)', 'so they are not transferred to food (and then eaten)', 'Raw meat may carry pathogens (e.g. bacteria)', 'keeping it apart prevents (cross-)contamination of food that will not be cooked again'] }
    ]
  },
  {
    id: 'B11', strand: 'bio', emoji: '🫁',
    title: 'Gas exchange in humans',
    subtitle: 'Breathing system, alveoli, inspired and expired air, exercise',
    summary: 'The lungs take oxygen into the blood and remove carbon dioxide. Alveoli are built for fast diffusion. Exercise makes us breathe faster and deeper because the brain detects more carbon dioxide in the blood.',
    subtopics: [
      {
        id: 'B11.1', title: 'Gas exchange in humans',
        objectives: [
          'Identify in diagrams and images the parts of the breathing system: lungs, diaphragm, ribs, intercostal muscles, larynx, trachea, bronchi, bronchioles, alveoli and associated capillaries',
          'Investigate the differences in composition between inspired and expired air using limewater as a test for carbon dioxide',
          'Describe the differences in composition between inspired and expired air: oxygen, carbon dioxide and water vapour',
          'Investigate and describe the effects of physical activity on the rate and depth of breathing'
        ],
        supplement: [
          'Describe the features of gas exchange surfaces in humans: large surface area, thin surface, good blood supply and good ventilation with air',
          'Explain the differences in composition between inspired and expired air',
          'Explain the link between physical activity and the rate and depth of breathing in terms of increased carbon dioxide concentration in the blood, detected by the brain, leading to an increased rate and greater depth of breathing'
        ],
        notes: [
          {
            h: 'The breathing system',
            body: 'Air travels this route into the lungs:\n\n**nose / mouth → larynx → trachea → bronchi → bronchioles → alveoli**\n\n- **Larynx**: the voice box at the top of the trachea.\n- **Trachea**: the windpipe, held open by C-shaped rings of cartilage.\n- **Bronchi** (singular bronchus): two branches of the trachea, one to each **lung**.\n- **Bronchioles**: smaller and smaller tubes branching inside the lungs.\n- **Alveoli**: tiny air sacs at the ends of bronchioles, where **gas exchange** happens. Each is covered with **capillaries**.\n\nThe lungs sit inside the chest, protected by the **ribs**. **Intercostal muscles** lie between the ribs, and the dome-shaped **diaphragm** (a sheet of muscle) lies below the lungs. Their contraction and relaxation change the volume of the chest, moving air in and out.'
          },
          {
            h: 'Features of the gas exchange surface',
            body: 'The alveoli have four features that make diffusion fast:\n\n- **Large surface area**: about 700 million alveoli give a total area of roughly 70 m², so lots of gas can diffuse at once.\n- **Thin surface**: alveolus and capillary walls are each **one cell thick**, giving a **short diffusion distance**.\n- **Good blood supply**: a dense network of capillaries carries oxygenated blood away and brings in more CO₂, keeping a **steep concentration gradient**.\n- **Good ventilation with air**: breathing replaces the air in the alveoli, keeping oxygen concentration high and CO₂ low there, which also maintains steep gradients.\n\nThe alveolus surface is also **moist**, so gases dissolve before diffusing across.',
            sup: true
          },
          {
            h: 'Inspired and expired air',
            body: 'Inspired air is the air we breathe in; expired air is the air we breathe out.',
            table: { head: ['Gas', 'Inspired air', 'Expired air', 'Reason (Supplement)'], rows: [
              ['Oxygen', 'About 21%', 'About 16%', 'Oxygen diffuses into the blood and is used in aerobic respiration'],
              ['Carbon dioxide', 'About 0.04%', 'About 4%', 'Carbon dioxide is produced in respiration and diffuses from blood into alveoli'],
              ['Water vapour', 'Variable, lower', 'Saturated, higher', 'Water evaporates from the moist alveolar surfaces (and is made in respiration)'],
              ['Nitrogen', 'About 78%', 'About 78%', 'Nitrogen is not used by the body']
            ] }
          },
          {
            h: 'Testing with limewater',
            body: '**Limewater** turns from **clear to milky (cloudy)** when carbon dioxide bubbles through it.\n\nIn the classic practical, two boiling tubes of limewater are connected with tubes so that breathing **in** draws air through one tube, and breathing **out** blows air through the other. The limewater that expired air passes through turns milky **much faster**, showing that expired air contains **more carbon dioxide**.\n\nWater vapour in expired air can be shown by breathing onto a cold mirror (it mists up) or onto dry cobalt chloride paper (blue to pink).'
          },
          {
            h: 'Exercise and breathing',
            body: 'During physical activity, the **rate** (breaths per minute) and **depth** (volume per breath) of breathing both **increase**. They stay high for a while after exercise, then return to normal.\n\nYou can investigate this by counting breaths per minute at rest and after exercise, and by using a spirometer to measure depth.\n\n**Explanation (Supplement):**\n- Muscles **respire faster** during exercise, producing more **carbon dioxide**.\n- The **carbon dioxide concentration in the blood increases**.\n- This is **detected by the brain**.\n- The brain sends impulses to the intercostal muscles and diaphragm, causing an **increased rate and greater depth of breathing**.\n- This removes the extra CO₂ faster and brings in more oxygen for aerobic respiration.\n\nNote: it is the rise in **CO₂**, not the fall in oxygen, that the brain mainly responds to.'
          }
        ],
        keyTerms: [
          ['Alveoli', 'Tiny air sacs in the lungs where gas exchange takes place.'],
          ['Gas exchange', 'The diffusion of oxygen into the blood and carbon dioxide out of it at a respiratory surface.'],
          ['Ventilation', 'The movement of air into and out of the lungs (breathing).'],
          ['Intercostal muscles', 'Muscles between the ribs that move the rib cage during breathing.'],
          ['Diaphragm', 'A sheet of muscle below the lungs that helps change the volume of the chest during breathing.'],
          ['Limewater', 'A solution that turns from clear to milky (cloudy) in the presence of carbon dioxide.']
        ],
        worked: [
          {
            q: 'A person breathes 12 times per minute at rest, with 0.5 dm³ per breath. After exercise they breathe 30 times per minute, with 2.0 dm³ per breath. Calculate the volume of air breathed per minute in each case.',
            steps: [
              'Volume per minute = rate × depth.',
              'At rest: 12 × 0.5 = 6.0 dm³ per minute.',
              'After exercise: 30 × 2.0 = 60 dm³ per minute.',
              'This is 10 times more air per minute.'
            ],
            answer: '6.0 dm³ per minute at rest; 60 dm³ per minute after exercise'
          }
        ],
        mistakes: [
          'Saying expired air contains no oxygen. It still contains about 16%.',
          'Saying "we breathe in oxygen and breathe out carbon dioxide". We breathe in and out a mixture of gases; it is the percentages that change.',
          'Saying the brain detects low oxygen as the main trigger. Cambridge wants increased carbon dioxide concentration in the blood.',
          'Saying limewater turns "white". Say "turns milky / cloudy".'
        ],
        examTips: [
          'For "explain the differences", link each gas to a process: O₂ used in respiration; CO₂ produced in respiration; water evaporates from alveolar surfaces.',
          'Learn the chain for exercise: more respiration → more CO₂ in blood → detected by brain → faster, deeper breathing.'
        ]
      }
    ],
    questions: [
      { sub: 'B11.1', q: 'Which is the correct order of structures that air passes through on the way to the alveoli?', options: ['Trachea → larynx → bronchi → bronchioles', 'Larynx → trachea → bronchioles → bronchi', 'Larynx → bronchi → trachea → bronchioles', 'Larynx → trachea → bronchi → bronchioles'], correct: 3, hint: 'The tubes get smaller as you go deeper.', why: 'Air passes the larynx, then the trachea, which divides into bronchi, which branch into bronchioles. The other orders swap pairs of structures.' },
      { sub: 'B11.1', q: 'Approximately what percentage of expired air is carbon dioxide?', options: ['0.04%', '4%', '16%', '21%'], correct: 1, hint: 'It is about 100 times more than in inspired air.', why: 'Expired air is about 4% CO₂. 0.04% is inspired air, 16% is the oxygen in expired air, and 21% is the oxygen in inspired air.' },
      { sub: 'B11.1', q: 'Which feature of the alveoli gives a short diffusion distance?', options: ['Walls one cell thick', 'A large number of alveoli', 'Good ventilation', 'A good blood supply'], correct: 0, hint: 'Distance depends on how thick the barrier is.', why: 'Thin walls (one cell thick) give a short diffusion distance. Large number gives surface area, and ventilation and blood supply maintain a steep concentration gradient.', sup: true },
      { sub: 'B11.1', q: 'Why does expired air contain more water vapour than inspired air?', options: ['Water is made by the diaphragm as it contracts and relaxes', 'Water evaporates from the moist surfaces of the alveoli', 'Water vapour is absorbed into the blood from the alveoli', 'Limewater adds water to the air as it is breathed out'], correct: 1, hint: 'The lining of the alveoli is wet.', why: 'Water evaporates from the moist alveolar lining into the air before it is breathed out (respiration also makes some water). The diaphragm makes no water and water vapour is not absorbed in the lungs.', sup: true },
      { sub: 'B11.1', q: 'What causes the rate and depth of breathing to increase during exercise?', options: ['The brain detects a decrease in carbon dioxide in the blood', 'The lungs detect an increase in oxygen', 'The brain detects an increase in carbon dioxide concentration in the blood', 'The heart detects lactic acid in the lungs'], correct: 2, hint: 'Respiring muscles make more of one gas.', why: 'More respiration in muscles raises blood CO₂; the brain detects this and increases breathing rate and depth. CO₂ increases, not decreases, during exercise, and the lungs and heart are not the detectors.', sup: true },
      { sub: 'B11.1', q: 'Air from breathing out is bubbled through limewater. What is observed?', options: ['The limewater turns milky', 'The limewater turns blue-black', 'The limewater turns pink', 'There is no change'], correct: 0, hint: 'Limewater tests for carbon dioxide.', why: 'CO₂ turns limewater from clear to milky, and expired air contains about 4% CO₂. Blue-black is the iodine test, and pink is cobalt chloride paper with water.' },
      { sub: 'B11.1', q: 'Which feature keeps a steep concentration gradient of oxygen between the alveolus and the blood?', options: ['Cartilage rings in the trachea that keep the airway open', 'A moist alveolar lining that gases dissolve in', 'Thin walls giving a short diffusion distance', 'A good blood supply that carries oxygenated blood away'], correct: 3, hint: 'Something has to keep removing the oxygen that diffuses in.', why: 'Blood flowing through the capillaries constantly carries oxygen away, keeping blood oxygen low next to the alveolus. Thin walls shorten distance, a moist lining dissolves gases, and cartilage keeps the trachea open.', sup: true },
      { sub: 'B11.1', q: 'A student measures breathing rate before and after running. Which variable should be controlled?', options: ['Breathing rate after running', 'Duration and intensity of the run', 'Number of breaths counted', 'Depth of breathing'], correct: 1, hint: 'The dependent variable is breathing rate.', why: 'The amount of exercise (duration and intensity) must be kept the same for a fair comparison. Breathing rate and depth are measured results, not controlled variables.' },
      { sub: 'B11.1', q: 'Which part of the breathing system is labelled when a label points to a muscle between two ribs?', options: ['Diaphragm muscle', 'Bronchiole', 'Intercostal muscle', 'Larynx (voice box)'], correct: 2, hint: '"Inter" means between, "costal" means ribs.', why: 'Intercostal muscles lie between the ribs. The diaphragm is below the lungs, bronchioles are inside the lungs and the larynx is at the top of the trachea.' },
      { sub: 'B11.1', q: 'Which gas has about the same percentage in inspired and expired air?', options: ['Oxygen', 'Carbon dioxide', 'Water vapour', 'Nitrogen'], correct: 3, hint: 'Which gas is not used or made by the body?', why: 'Nitrogen stays at about 78% because the body does not use it. Oxygen falls (used in respiration), carbon dioxide rises (made in respiration) and water vapour rises (evaporation).' },
      { sub: 'B11.1', q: 'Where does gas exchange happen in the human lungs?', options: ['Trachea', 'Bronchi', 'Alveoli', 'Larynx'], correct: 2, hint: 'Tiny air sacs.', why: 'Gas exchange takes place across the walls of the alveoli. The trachea and bronchi carry air; the larynx contains the vocal cords.' },
      { sub: 'B11.1', q: 'Which part of the breathing system is the dome-shaped sheet of muscle below the lungs?', options: ['Diaphragm', 'Larynx', 'Intercostal muscle', 'Bronchiole'], correct: 0, hint: 'It separates the chest from the abdomen.', why: 'The diaphragm is the sheet of muscle below the lungs. Intercostal muscles lie between the ribs, the larynx is at the top of the trachea and bronchioles are small airways in the lungs.' },
      { sub: 'B11.1', q: 'How is the rise in carbon dioxide during exercise linked to breathing?', options: ['The lungs detect it and stop working', 'The brain detects more carbon dioxide in the blood and increases the rate and depth of breathing', 'Carbon dioxide makes the heart beat more slowly', 'Carbon dioxide is turned into oxygen in the alveoli'], correct: 1, hint: 'Which organ detects it?', why: 'More respiration in exercising muscles raises the carbon dioxide concentration in the blood. The brain detects this and sends impulses to the intercostal muscles and diaphragm, increasing the rate and depth of breathing.', sup: true },
      { sub: 'B11.1', q: 'Why is the concentration of oxygen in the alveoli kept higher than in the blood?', options: ['The alveolus wall pumps oxygen in', 'Oxygen is made in the alveoli', 'The blood carries carbon dioxide', 'Breathing brings in fresh air and blood carries oxygen away'], correct: 3, hint: 'Two things keep the gradient steep.', why: 'Ventilation keeps replacing the air in the alveoli and the blood flow carries oxygenated blood away, so the concentration gradient for diffusion stays steep. No oxygen is pumped or made there.' },
      { sub: 'B11.1', q: 'Inspired air has about 21% oxygen. About how much does expired air have?', options: ['0%', '4%', '16%', '21%'], correct: 2, hint: 'Some, but not all, is absorbed.', why: 'Expired air contains about 16% oxygen: only some of the oxygen is absorbed in the alveoli. Carbon dioxide rises from about 0.04% to about 4%.' },
      { sub: 'B11.1', q: 'Which gas has a higher percentage in expired air than in inspired air?', options: ['Oxygen', 'Nitrogen', 'Carbon dioxide', 'None: they are the same'], correct: 2, hint: 'Which gas does respiration add?', why: 'Expired air has about 4% carbon dioxide compared with about 0.04% in inspired air, because cells release it in respiration. Oxygen falls, and nitrogen stays about the same. Expired air also has more water vapour.' }
    ],
    written: [
      { sub: 'B11.1', q: 'Explain the differences in the percentages of oxygen and carbon dioxide in inspired and expired air.', marks: 4, markScheme: ['Expired air contains less oxygen (21% to 16%)', 'Oxygen diffuses into the blood / is used in (aerobic) respiration', 'Expired air contains more carbon dioxide (0.04% to 4%)', 'Carbon dioxide is produced in respiration and diffuses from the blood into the alveoli'], sup: true },
      { sub: 'B11.1', q: 'Explain why a person breathes faster and more deeply during a race.', marks: 4, markScheme: ['Muscles respire faster / more respiration', 'More carbon dioxide produced / CO₂ concentration in blood increases', 'Detected by the brain', 'Brain sends impulses to (intercostal) muscles / diaphragm, increasing rate and depth of breathing', 'To remove CO₂ faster / supply more oxygen'], sup: true },
      { sub: 'B11.1', q: 'Describe how the alveoli are adapted for efficient gas exchange.', marks: 4, markScheme: ['Large surface area (many alveoli)', 'Thin walls / one cell thick / short diffusion distance', 'Good blood supply / many capillaries', 'Good ventilation / air constantly refreshed', 'Steep concentration gradient maintained', 'Moist surface so gases dissolve'], sup: true },
      { sub: 'B11.1', q: 'Describe how you could investigate the effect of physical activity on the rate of breathing.', marks: 4, markScheme: ['Sit still / rest first, then count breaths in one minute', 'Do a set exercise for a fixed time (e.g. step-ups for 2 minutes)', 'Count breaths per minute immediately after the exercise', 'Repeat (or use several people) and calculate a mean', 'Keep other variables the same, e.g. same person, same type of exercise'] },
      { sub: 'B11.1', q: 'Explain how the cilia and mucus in the trachea protect the gas exchange surface.', marks: 3, markScheme: ['Mucus (made by goblet cells) traps pathogens / dust / particles', 'Cilia beat / move (in a wave)', 'moving mucus up to the throat / away from the alveoli, where it is swallowed'] },
      { sub: 'B11.1', q: 'The table shows the composition of inspired and expired air.\n(a) Calculate how many times greater the percentage of carbon dioxide is in expired air than in inspired air.\n(b) State the name of gas X and explain why its percentage does not change.\n(c) Name one other substance that increases in expired air.', marks: 4, markScheme: ['(a) 4 ÷ 0.04 = 100 times', '(b) Nitrogen', 'It is not used or made by the body / not used in respiration', '(c) Water vapour'], model: '4 ÷ 0.04 = 100 times greater. Gas X is nitrogen. Its percentage does not change because it is not used in respiration and is not made by the body. Water vapour also increases in expired air.', table: { head: ['Gas', 'Inspired air / %', 'Expired air / %'], rows: [['Oxygen', '21', '16'], ['Carbon dioxide', '0.04', '4'], ['Gas X', '78', '78']] }, sup: true }
    ]
  },
  {
    id: 'B12', strand: 'bio', emoji: '🏃',
    title: 'Respiration',
    subtitle: 'Uses of energy, aerobic and anaerobic respiration, oxygen debt',
    summary: 'Respiration releases energy from glucose in every living cell. Aerobic respiration uses oxygen and releases a lot of energy; anaerobic respiration does not use oxygen and releases much less. Hard exercise builds up lactic acid and an oxygen debt.',
    subtopics: [
      {
        id: 'B12.1', title: 'Respiration',
        objectives: [
          'State the uses of energy in living organisms: muscle contraction, protein synthesis, cell division, growth, the passage of nerve impulses and the maintenance of a constant body temperature',
          'Describe aerobic respiration as the chemical reactions in cells that use oxygen to break down nutrient molecules to release energy',
          'State the word equation for aerobic respiration: glucose + oxygen → carbon dioxide + water'
        ],
        supplement: [
          'State the balanced symbol equation for aerobic respiration: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O',
          'Describe anaerobic respiration as the chemical reactions in cells that break down nutrient molecules to release energy without using oxygen',
          'State that anaerobic respiration releases much less energy per glucose molecule than aerobic respiration',
          'State the word equation for anaerobic respiration in muscles during vigorous exercise: glucose → lactic acid',
          'State that lactic acid builds up in muscles and blood during vigorous exercise causing an oxygen debt',
          'Outline how the oxygen debt is removed after exercise: continued fast heart rate to transport lactic acid to the liver; continued deeper and faster breathing to supply oxygen; aerobic respiration of lactic acid in the liver'
        ],
        notes: [
          {
            h: 'Why organisms need energy',
            body: 'Energy released by respiration is used for:\n\n- **Muscle contraction** (movement, heartbeat, breathing).\n- **Protein synthesis** (joining amino acids together).\n- **Cell division**.\n- **Growth**.\n- **The passage of nerve impulses**.\n- **Maintenance of a constant body temperature** (in mammals and birds).\n\nActive transport also uses energy from respiration.'
          },
          {
            h: 'Aerobic respiration',
            body: '**Aerobic respiration is the chemical reactions in cells that use oxygen to break down nutrient molecules to release energy.**\n\n**Word equation:** glucose + oxygen → carbon dioxide + water\n\n**Balanced symbol equation (Supplement):** C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O\n\nAerobic respiration happens mainly in the **mitochondria**. It is controlled by **enzymes**, so its rate is affected by temperature. It releases a **large amount of energy** per glucose molecule.\n\nNotice that this is the reverse of the photosynthesis equation.'
          },
          {
            h: 'Anaerobic respiration',
            body: '**Anaerobic respiration is the chemical reactions in cells that break down nutrient molecules to release energy without using oxygen.**\n\nIn **muscles during vigorous exercise**, the heart and lungs cannot supply oxygen fast enough, so muscle cells also respire anaerobically:\n\n**glucose → lactic acid**\n\nAnaerobic respiration releases **much less energy per glucose molecule** than aerobic respiration, because the glucose is only partly broken down: lactic acid still contains a lot of chemical energy.',
            sup: true,
            table: { head: ['Feature', 'Aerobic', 'Anaerobic (in muscles)'], rows: [['Oxygen needed?', 'Yes', 'No'], ['Products', 'Carbon dioxide and water', 'Lactic acid'], ['Energy released per glucose', 'Much more', 'Much less'], ['Where in cell', 'Mainly mitochondria', 'Cytoplasm']] }
          },
          {
            h: 'Oxygen debt',
            body: 'During vigorous exercise, **lactic acid builds up in muscles and blood**. This causes an **oxygen debt**: extra oxygen is needed after exercise to break down the lactic acid. Lactic acid also contributes to muscle fatigue.\n\nAfter exercise the oxygen debt is removed by:\n- **Continued fast heart rate**, to **transport lactic acid in the blood from the muscles to the liver**.\n- **Continued deeper and faster breathing**, to **supply oxygen for the aerobic respiration of lactic acid**.\n- **Aerobic respiration of lactic acid in the liver**.\n\nThat is why you keep panting and your pulse stays high for several minutes after a sprint has ended.',
            sup: true
          },
          {
            h: 'Investigating respiration',
            body: 'Respiration can be studied by measuring:\n\n- **Oxygen uptake** using a **respirometer**: small organisms (e.g. germinating seeds or woodlice) are sealed in a tube with **soda lime**, which absorbs the CO₂ they produce. As they use oxygen, the volume of gas falls and a coloured liquid in a capillary tube moves towards them.\n- **Carbon dioxide production** using **limewater** or **hydrogencarbonate indicator** (turns yellow).\n- **Heat release**, using germinating seeds in a vacuum flask with a thermometer; a control flask contains boiled (dead) seeds.\n\nTemperature affects the rate because respiration is controlled by **enzymes**.'
          }
        ],
        keyTerms: [
          ['Aerobic respiration', 'The chemical reactions in cells that use oxygen to break down nutrient molecules to release energy.'],
          ['Anaerobic respiration', 'The chemical reactions in cells that break down nutrient molecules to release energy without using oxygen.'],
          ['Lactic acid', 'The product of anaerobic respiration in muscles.'],
          ['Oxygen debt', 'The extra oxygen needed after vigorous exercise to break down the lactic acid that has built up.'],
          ['Respirometer', 'Apparatus used to measure the rate of oxygen uptake by respiring organisms.']
        ],
        worked: [
          {
            q: 'In a respirometer containing germinating peas, the liquid moves 24 mm in 8 minutes at 20 °C and 54 mm in 6 minutes at 30 °C. Calculate both rates and explain the difference.',
            steps: [
              'At 20 °C: 24 ÷ 8 = 3 mm per minute.',
              'At 30 °C: 54 ÷ 6 = 9 mm per minute.',
              'The rate at 30 °C is three times higher.',
              'Respiration is controlled by enzymes; at 30 °C molecules have more kinetic energy, so there are more effective collisions.'
            ],
            answer: '3 mm/min and 9 mm/min; respiration is faster at 30 °C because enzyme-controlled reactions speed up with temperature (below the optimum).'
          },
          {
            sup: true, q: 'Show that the balanced symbol equation for aerobic respiration, C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O, is balanced. (3 marks)',
            steps: [
              'Count carbon: 6 in C₆H₁₂O₆ on the left; 6 × 1 = 6 in 6CO₂ on the right.',
              'Count hydrogen: 12 in C₆H₁₂O₆; 6 × 2 = 12 in 6H₂O.',
              'Count oxygen: 6 in glucose + 6 × 2 = 12 in 6O₂, total 18; on the right 6 × 2 = 12 in 6CO₂ + 6 × 1 = 6 in 6H₂O, total 18.'
            ],
            answer: 'Each side has 6 C, 12 H and 18 O atoms, so the equation is balanced.'
          }
        ],
        mistakes: [
          'Saying respiration "produces" or "creates" energy. It releases energy.',
          'Confusing respiration with breathing. Respiration is a chemical process in cells.',
          'Writing "glucose → lactic acid + carbon dioxide" for muscles. Anaerobic respiration in human muscles produces only lactic acid.',
          'Saying anaerobic respiration releases "no energy". It releases much less energy than aerobic respiration.'
        ],
        examTips: [
          'Learn both equations exactly. Check the symbol equation is balanced: 6 C, 12 H, 18 O on each side.',
          'For oxygen debt, give all three parts: heart rate (transport lactic acid to liver), breathing (supply oxygen), liver (aerobic respiration of lactic acid).'
        ]
      }
    ],
    questions: [
      { sub: 'B12.1', q: 'What is the word equation for aerobic respiration?', options: ['Carbon dioxide + water → glucose + oxygen', 'Glucose → lactic acid', 'Glucose + oxygen → carbon dioxide + water', 'Glucose + carbon dioxide → oxygen + water'], correct: 2, hint: 'It is the reverse of photosynthesis.', why: 'Aerobic respiration: glucose + oxygen → carbon dioxide + water. The first is photosynthesis, the second is anaerobic respiration in muscles, and the last is not a real reaction.' },
      { sub: 'B12.1', q: 'Which is NOT a use of energy released by respiration?', options: ['Muscle contraction', 'Diffusion of oxygen into cells', 'Protein synthesis', 'Passage of nerve impulses'], correct: 1, hint: 'One of these processes is passive.', why: 'Diffusion is passive and uses the kinetic energy of particles, not energy from respiration. Muscle contraction, protein synthesis and nerve impulses all need energy from respiration.' },
      { sub: 'B12.1', q: 'What is the product of anaerobic respiration in human muscles?', options: ['Lactic acid', 'Ethanol and carbon dioxide', 'Carbon dioxide and water', 'Glucose'], correct: 0, hint: 'It causes an oxygen debt.', why: 'Human muscles produce lactic acid in anaerobic respiration. Ethanol and CO₂ come from anaerobic respiration in yeast, CO₂ and water from aerobic respiration, and glucose is the reactant.', sup: true },
      { sub: 'B12.1', q: 'Why does anaerobic respiration release much less energy per glucose molecule than aerobic respiration?', options: ['Anaerobic respiration uses more glucose, so less energy is released from each molecule', 'It happens in mitochondria, which release less energy without oxygen', 'Lactic acid has no energy, so all of the energy is lost as heat', 'Glucose is only partly broken down; lactic acid still contains much chemical energy'], correct: 3, hint: 'Compare the products.', why: 'In anaerobic respiration glucose is only partly broken down, so much energy is left in lactic acid. Aerobic respiration breaks glucose all the way to CO₂ and water. Anaerobic respiration happens in the cytoplasm, not mitochondria.', sup: true },
      { sub: 'B12.1', q: 'After a race, a runner keeps breathing deeply. What is the main reason?', options: ['To supply oxygen for the aerobic respiration of lactic acid', 'To remove lactic acid from the body through the lungs', 'To cool the lungs and the body after the race', 'To make more glucose to replace what was used'], correct: 0, hint: 'Think about oxygen debt.', why: 'Deep breathing supplies oxygen to break down lactic acid by aerobic respiration (repaying the oxygen debt). Lactic acid is broken down in the liver, not removed through the lungs.', sup: true },
      { sub: 'B12.1', q: 'Where is lactic acid broken down after exercise?', options: ['In the lungs', 'In the stomach', 'In the liver', 'In the heart chambers'], correct: 2, hint: 'The fast heart rate carries it there.', why: 'Blood carries lactic acid to the liver, where it is respired aerobically. The lungs only supply the oxygen, and the stomach and heart chambers do not break it down.', sup: true },
      { sub: 'B12.1', q: 'Which is the balanced symbol equation for aerobic respiration?', options: ['C₆H₁₂O₆ + O₂ → CO₂ + H₂O', 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O', '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂', 'C₆H₁₂O₆ → 2C₃H₆O₃'], correct: 1, hint: 'Count the atoms on each side.', why: 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O has 6 C, 12 H and 18 O on each side. The first is unbalanced, the third is photosynthesis, and the last is lactic acid formation (anaerobic).', sup: true },
      { sub: 'B12.1', q: 'Germinating seeds in a respirometer with soda lime cause the coloured liquid to move towards them. Why?', options: ['The seeds release carbon dioxide, increasing the gas volume', 'The seeds absorb water from the liquid', 'Oxygen is used up and the CO₂ produced is absorbed, so gas volume falls', 'The seeds produce oxygen by photosynthesis'], correct: 2, hint: 'What does soda lime absorb?', why: 'Seeds take in oxygen; the CO₂ they release is absorbed by soda lime, so the total gas volume falls and the liquid moves towards the seeds. Germinating seeds in the dark do not photosynthesise.' },
      { sub: 'B12.1', q: 'Which statement about aerobic respiration is correct?', options: ['It only happens in animal cells, not plant cells', 'It only happens during the day, when there is light', 'It produces oxygen as a waste product', 'It happens in plant and animal cells all the time'], correct: 3, hint: 'Every living cell needs energy constantly.', why: 'All living cells, plant and animal, respire all the time, day and night. Plants respire as well as photosynthesise, and respiration uses oxygen rather than producing it.' },
      { sub: 'B12.1', q: 'What causes the oxygen debt?', options: ['Lactic acid building up in muscles and blood during vigorous exercise', 'Too much oxygen in the blood after breathing quickly during exercise', 'Carbon dioxide being used up by the muscles during exercise', 'Breathing too slowly at rest, so the muscles run short of oxygen'], correct: 0, hint: 'What extra substance needs oxygen to remove it?', why: 'During vigorous exercise lactic acid builds up; extra oxygen is needed afterwards to break it down. This is the oxygen debt. The other options do not describe it.', sup: true },
      { sub: 'B12.1', q: 'Which process in the body uses energy released by respiration?', options: ['Diffusion of oxygen into the blood', 'Osmosis into cells', 'The passage of nerve impulses', 'Evaporation of sweat'], correct: 2, hint: 'Diffusion and osmosis are passive.', why: 'The passage of nerve impulses uses energy from respiration, as do muscle contraction, protein synthesis, cell division, growth and keeping a constant body temperature. Diffusion and osmosis are passive, and sweat evaporates using heat from the skin.' },
      { sub: 'B12.1', q: 'What is anaerobic respiration?', options: ['Breathing without using the lungs', 'Chemical reactions in cells that break down nutrient molecules to release energy without using oxygen', 'Chemical reactions that use oxygen to make glucose', 'The removal of lactic acid in the liver'], correct: 1, hint: 'An- means without.', why: 'Anaerobic respiration is the chemical reactions in cells that break down nutrient molecules to release energy without using oxygen. It is not breathing, and it releases much less energy per glucose molecule than aerobic respiration.', sup: true },
      { sub: 'B12.1', q: 'Which statement compares aerobic and anaerobic respiration correctly?', options: ['Anaerobic respiration releases more energy per glucose molecule', 'Both use oxygen', 'Both happen only in muscles', 'Aerobic respiration releases more energy per glucose molecule'], correct: 3, hint: 'Which one breaks glucose down completely?', why: 'Aerobic respiration breaks glucose down completely to carbon dioxide and water and releases much more energy per glucose molecule. Anaerobic respiration needs no oxygen.', sup: true },
      { sub: 'B12.1', q: 'Which pair are both uses of energy from respiration?', options: ['Muscle contraction and protein synthesis', 'Diffusion and osmosis', 'Photosynthesis and transpiration', 'Egestion and absorption of water'], correct: 0, hint: 'Both are active processes in cells.', why: 'Muscle contraction and protein synthesis both need energy released by respiration. Diffusion, osmosis and transpiration are passive, and photosynthesis uses light energy.' },
      { sub: 'B12.1', q: 'Which is the balanced symbol equation for aerobic respiration?', options: ['6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂', 'C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂', 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O', 'C₆H₁₂O₆ + O₂ → CO₂ + H₂O'], correct: 2, hint: 'Glucose and oxygen are the reactants, and it must balance.', why: 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O. The first is photosynthesis, the second anaerobic respiration in yeast and the last is not balanced.', sup: true },
      { sub: 'B12.1', q: 'During a sprint, lactic acid builds up in the leg muscles. What is the immediate cause?', options: ['Not enough glucose reaches the muscles', 'Too much carbon dioxide in the blood', 'The muscles become too cold', 'Not enough oxygen reaches the muscles, so they respire anaerobically'], correct: 3, hint: 'Lactic acid is made when there is no oxygen.', why: 'During vigorous exercise oxygen cannot be supplied fast enough, so the muscles respire anaerobically and lactic acid builds up.', sup: true },
      { sub: 'B12.1', q: 'Which substances are used up in aerobic respiration?', options: ['Water and oxygen', 'Carbon dioxide and water', 'Glucose and oxygen', 'Glucose and carbon dioxide'], correct: 2, hint: 'They are on the left of the word equation.', why: 'glucose + oxygen → carbon dioxide + water. Glucose and oxygen are used, and carbon dioxide and water are made.' },
      { sub: 'B12.1', q: 'Soaked, living peas are put in vacuum flask 1. Boiled, dead peas are put in flask 2. After two days flask 1 is warmer. Why?', options: ['The living peas respire and release energy, some of it as thermal energy', 'The living peas photosynthesise in the dark flask', 'The living peas are heavier', 'The dead peas absorb thermal energy from the air'], correct: 0, hint: 'What process do living cells carry out all the time?', why: 'Respiration in the living peas releases energy, and some of it heats the flask. Boiling kills the peas, so their cells no longer respire.' },
      { sub: 'B12.1', q: 'Why does a mouse need energy from respiration even when it is asleep?', options: ['To take in light for photosynthesis', 'To make oxygen for its cells', 'To turn water into glucose', 'To keep its body temperature constant and for growth and cell division'], correct: 3, hint: 'Which uses of energy never stop?', why: 'Energy is always needed to maintain a constant body temperature, for protein synthesis, growth and cell division, and for nerve impulses.' }
    ],
    written: [
      { sub: 'B12.1', q: 'Compare aerobic respiration with anaerobic respiration in human muscles.', marks: 4, markScheme: ['Aerobic uses oxygen; anaerobic does not', 'Aerobic produces carbon dioxide and water; anaerobic produces lactic acid', 'Aerobic releases much more energy per glucose (molecule)', 'Aerobic mainly in mitochondria; anaerobic in cytoplasm', 'Both break down glucose / release energy / are controlled by enzymes'], sup: true },
      { sub: 'B12.1', q: 'Outline how the oxygen debt is removed after exercise.', marks: 3, markScheme: ['Heart rate stays high to transport lactic acid (in blood) from muscles to the liver', 'Breathing stays deeper and faster to supply oxygen', 'Lactic acid is broken down by aerobic respiration in the liver'], sup: true },
      { sub: 'B12.1', q: 'State four uses of the energy released by respiration in the human body.', marks: 4, markScheme: ['Muscle contraction', 'Protein synthesis', 'Cell division', 'Growth', 'Passage of nerve impulses', 'Maintaining a constant body temperature', 'Active transport'] },
      { sub: 'B12.1', q: 'Explain why muscle cells contain many mitochondria and need a good blood supply during exercise.', marks: 4, markScheme: ['Mitochondria are where aerobic respiration happens', 'Respiration releases energy (for muscle contraction)', 'Blood supplies oxygen and glucose for (aerobic) respiration', 'Blood removes carbon dioxide (and lactic acid)'] },
      { sub: 'B12.1', q: 'Explain why a runner’s breathing rate and heart rate remain high for some minutes after a sprint.', marks: 4, markScheme: ['During the sprint muscles respired anaerobically', 'lactic acid built up / an oxygen debt formed', 'Extra oxygen is needed to break down lactic acid (in the liver)', 'High heart rate carries lactic acid to the liver / oxygen to tissues; high breathing rate takes in extra oxygen'], sup: true },
      { sub: 'B12.1', q: 'Germinating seeds are placed in a sealed tube with limewater. A second sealed tube contains boiled seeds with limewater. After one day the limewater in the first tube is cloudy.\n(a) Name the gas that made the limewater cloudy and the process that produced it.\n(b) Explain why the second tube was set up.\n(c) State the word equation for this process.', marks: 4, markScheme: ['(a) Carbon dioxide', 'from respiration', '(b) A control: to show that living seeds are needed / dead seeds do not respire', '(c) glucose + oxygen → carbon dioxide + water'], model: 'The gas is carbon dioxide, produced by respiration. The second tube is a control, to show that the change happens only with living seeds. The word equation is glucose + oxygen → carbon dioxide + water.' }
    ]
  },
  {
    id: 'B13', strand: 'bio', emoji: '🧠',
    title: 'Coordination and response',
    subtitle: 'Nervous system, reflexes, hormones, homeostasis',
    summary: 'Animals respond to changes using two systems: fast electrical impulses in nerves and slower chemical hormones in the blood. Homeostasis uses negative feedback to keep conditions inside the body, such as blood glucose and temperature, close to a set point.',
    subtopics: [
      {
        id: 'B13.1', title: 'Coordination and response',
        objectives: [
          'State that electrical impulses travel along neurones',
          'Describe the mammalian nervous system in terms of the central nervous system (brain and spinal cord) and the peripheral nervous system (nerves outside the brain and spinal cord)',
          'Describe the role of the nervous system as coordination and regulation of body functions',
          'Identify in diagrams and images sensory, relay and motor neurones',
          'Describe a simple reflex arc in terms of receptor, sensory neurone, relay neurone, motor neurone and effector',
          'Describe a reflex action as a means of automatically and rapidly integrating and coordinating stimuli with the responses of effectors (muscles and glands)',
          'Describe sense organs as groups of receptor cells responding to specific stimuli: light, sound, touch, temperature and chemicals'
        ],
        supplement: [],
        notes: [
          {
            h: 'The nervous system',
            body: '**Electrical impulses travel along neurones** (nerve cells).\n\nThe mammalian nervous system has two parts:\n- **Central nervous system (CNS)**: the **brain and spinal cord**.\n- **Peripheral nervous system (PNS)**: the **nerves outside the brain and spinal cord**, connecting the CNS to all parts of the body.\n\nThe role of the nervous system is the **coordination and regulation of body functions**: it detects changes, processes the information, and makes muscles and glands respond. It works **fast** and its effects are usually **short-lived**.'
          },
          {
            h: 'Three types of neurone',
            body: '- **Sensory neurones** carry impulses **from receptors to the CNS**. They have a long fibre on each side of the cell body, which sits to one side of the fibre.\n- **Relay neurones** are found **inside the CNS**. They carry impulses from sensory to motor neurones. They are short and have many branches.\n- **Motor neurones** carry impulses **from the CNS to effectors**. The cell body is at one end, inside the CNS, with a long fibre (axon) running to the muscle or gland.\n\nIn diagrams, look at where the cell body is: at the end for motor, to the side for sensory, and the short many-branched cell in the middle is the relay neurone.'
          },
          {
            h: 'Reflex arcs and reflex actions',
            body: 'A **reflex action** is a means of **automatically and rapidly integrating and coordinating stimuli with the responses of effectors** (muscles and glands). You do not have to think about it, so it is very fast. Reflexes protect the body, e.g. pulling your hand from a hot object, blinking, or the pupil shrinking in bright light.\n\nThe pathway is a **reflex arc**:\n\n**stimulus → receptor → sensory neurone → relay neurone (in CNS) → motor neurone → effector → response**\n\nExample: you touch a hot plate. Temperature receptors in the skin detect the heat; an impulse travels along a sensory neurone to the spinal cord, through a relay neurone, then along a motor neurone to a muscle in the arm, which contracts and pulls the hand away.'
          },
          {
            h: 'Sense organs',
            body: '**Sense organs** are **groups of receptor cells responding to specific stimuli**.',
            table: { head: ['Sense organ', 'Stimulus'], rows: [['Eye', 'Light'], ['Ear', 'Sound (and also balance)'], ['Skin', 'Touch, pressure, temperature (and pain)'], ['Tongue', 'Chemicals (taste)'], ['Nose', 'Chemicals (smell)']] }
          }
        ],
        keyTerms: [
          ['Neurone', 'A nerve cell that carries electrical impulses.'],
          ['Central nervous system (CNS)', 'The brain and spinal cord.'],
          ['Peripheral nervous system (PNS)', 'The nerves outside the brain and spinal cord.'],
          ['Receptor', 'A cell or group of cells that detects a stimulus.'],
          ['Effector', 'A muscle or gland that carries out a response.'],
          ['Reflex action', 'A means of automatically and rapidly integrating and coordinating stimuli with the responses of effectors (muscles and glands).'],
          ['Sense organ', 'A group of receptor cells responding to specific stimuli.']
        ],
        worked: [
          {
            q: 'You step on a drawing pin and lift your foot before you feel the pain. Describe the reflex arc. (5 marks)',
            steps: [
              'Stimulus: the pin. Receptor: pain and touch receptors in the skin of the foot.',
              'An impulse travels along a sensory neurone to the spinal cord (part of the CNS).',
              'In the spinal cord a relay neurone passes the impulse to a motor neurone.',
              'The motor neurone carries the impulse to the effector: muscles in the leg.',
              'Response: the muscles contract and lift the foot. It is fast and automatic because the impulse does not have to go to the conscious brain first.'
            ],
            answer: 'Receptor in the skin → sensory neurone → relay neurone in the spinal cord → motor neurone → leg muscles (effector) contract → foot lifted.'
          }
        ],
        mistakes: [
          'Saying "messages" or "signals" travel along neurones. Say "electrical impulses".',
          'Saying a reflex goes through the brain for thinking. Many reflexes are processed in the spinal cord and are automatic.',
          'Missing out the relay neurone or putting it outside the CNS.',
          'Calling a muscle a receptor. Muscles and glands are effectors.'
        ],
        examTips: [
          'Write the reflex arc in full, in order, every time: receptor, sensory neurone, relay neurone, motor neurone, effector.',
          'Name the effector specifically in context, e.g. "muscle in the arm (biceps)".'
        ]
      },
      {
        id: 'B13.2', title: 'Hormones',
        objectives: [
          'Describe a hormone as a chemical substance, produced by a gland and carried by the blood, which alters the activity of one or more specific target organs',
          'Identify specific endocrine glands and state the hormones they secrete: adrenal glands (adrenaline), pancreas (insulin), testes (testosterone), ovaries (oestrogen)',
          'Describe adrenaline as the hormone secreted in fight or flight situations and its effects: increased breathing rate, increased heart rate and increased pupil diameter'
        ],
        supplement: [
          'State that glucagon is secreted by the pancreas'
        ],
        notes: [
          {
            h: 'What hormones are',
            body: 'A **hormone** is a **chemical substance, produced by a gland and carried by the blood, which alters the activity of one or more specific target organs**.\n\nGlands that release hormones directly into the blood are **endocrine glands**. Because hormones travel in the blood, they reach every part of the body, but only **target organs** with the right receptors respond.',
            table: { head: ['Endocrine gland', 'Hormone'], rows: [['Adrenal glands (on top of the kidneys)', 'Adrenaline'], ['Pancreas', 'Insulin (and glucagon, Supplement)'], ['Testes', 'Testosterone'], ['Ovaries', 'Oestrogen']] }
          },
          {
            h: 'Adrenaline: fight or flight',
            body: '**Adrenaline** is secreted by the **adrenal glands** in **"fight or flight"** situations: when you are frightened, excited or under stress.\n\nIts effects prepare the body for action:\n- **Increased breathing rate**: more oxygen taken in.\n- **Increased heart rate**: oxygen and glucose delivered to muscles faster.\n- **Increased pupil diameter**: more light enters the eye, improving vision.\n\n(Adrenaline also raises blood glucose concentration, providing more glucose for muscle respiration.)'
          },
          {
            h: 'Nervous and hormonal control compared',
            body: 'Both systems coordinate the body, but they work differently.',
            table: { head: ['Feature', 'Nervous', 'Hormonal'], rows: [['Signal', 'Electrical impulses', 'Chemicals (hormones)'], ['Carried by', 'Neurones', 'Blood'], ['Speed', 'Very fast', 'Slower'], ['Duration of effect', 'Short', 'Usually longer'], ['Area affected', 'Very specific (one muscle or gland)', 'Can be widespread (all target organs)']] }
          }
        ],
        keyTerms: [
          ['Hormone', 'A chemical substance, produced by a gland and carried by the blood, which alters the activity of one or more specific target organs.'],
          ['Endocrine gland', 'A gland that secretes hormones directly into the blood.'],
          ['Target organ', 'An organ whose activity is changed by a particular hormone.'],
          ['Adrenaline', 'Hormone secreted by the adrenal glands in fight or flight situations.'],
          ['Glucagon', 'A hormone secreted by the pancreas that raises blood glucose concentration.']
        ],
        worked: [
          {
            q: 'A student is frightened by a loud noise. Describe the role of adrenaline. (4 marks)',
            steps: [
              'Adrenaline is a hormone secreted by the adrenal glands into the blood in a fight-or-flight situation.',
              'It travels in the blood to target organs.',
              'Effects: heart rate and breathing rate increase, and pupils dilate.',
              'Purpose: more oxygen and glucose reach the muscles for respiration, ready for action.'
            ],
            answer: 'The adrenal glands secrete adrenaline into the blood. It increases heart rate and breathing rate and widens the pupils, supplying the muscles with more oxygen and glucose for action.'
          }
        ],
        mistakes: [
          'Saying hormones travel along nerves. They are carried by the blood.',
          'Saying adrenaline makes pupils smaller. It increases pupil diameter.',
          'Saying the adrenal glands are on the brain. They are on top of the kidneys.'
        ],
        examTips: [
          'The definition of a hormone has three parts for three marks: chemical substance, produced by a gland and carried in the blood, alters activity of target organs.'
        ]
      },
      {
        id: 'B13.3', title: 'Homeostasis',
        objectives: [
          'Extended (Supplement) only: Core candidates do not need this subtopic'
        ],
        supplement: [
          'Describe homeostasis as the maintenance of a constant internal environment',
          'Explain the concept of homeostatic control by negative feedback with reference to a set point',
          'Describe the control of blood glucose concentration by the liver and the roles of insulin and glucagon',
          'Identify in diagrams and images of the skin: hairs, hair erector muscles, sweat glands, receptors, sensory neurones, blood vessels and fatty tissue',
          'Describe the maintenance of a constant internal body temperature in mammals in terms of insulation, sweating, shivering, the role of the brain, and vasodilation and vasoconstriction of arterioles supplying skin surface capillaries'
        ],
        notes: [
          {
            h: 'Homeostasis and negative feedback',
            body: '**Homeostasis is the maintenance of a constant internal environment.** Cells only work properly if conditions around them, such as temperature, blood glucose and water content, stay within narrow limits.\n\nEach condition has a **set point**: the ideal value (e.g. 37 °C for human body temperature).\n\n**Negative feedback**:\n1. A **receptor** detects that the condition has moved away from the set point.\n2. A **control centre** (often the brain) compares it with the set point.\n3. **Effectors** act to **reverse the change**, bringing the condition back towards the set point.\n4. When it is back to normal, the corrective action stops.\n\nIt is called negative feedback because the response is **opposite** to the change: if the value goes up, the response brings it down, and vice versa.',
            sup: true
          },
          {
            h: 'Controlling blood glucose',
            body: 'Blood glucose concentration is controlled by two hormones from the **pancreas**, acting mainly on the **liver**.\n\n**Blood glucose too high** (e.g. after a meal):\n- The pancreas secretes **insulin**.\n- Insulin causes the **liver** (and muscles) to take in glucose and **convert it to glycogen**, which is stored.\n- Blood glucose falls back to the set point.\n\n**Blood glucose too low** (e.g. after fasting or exercise):\n- The pancreas secretes **glucagon**.\n- Glucagon causes the **liver** to **break down glycogen into glucose**, which is released into the blood.\n- Blood glucose rises back to the set point.\n\nMemory aid: gluca**gon** = glucose is **gone** (too low), so release it.',
            sup: true,
            table: { head: ['Change', 'Hormone secreted', 'Effect on liver', 'Result'], rows: [['Glucose rises', 'Insulin', 'Glucose → glycogen', 'Blood glucose falls'], ['Glucose falls', 'Glucagon', 'Glycogen → glucose', 'Blood glucose rises']] }
          },
          {
            h: 'Structure of the skin',
            body: 'You need to identify these structures in diagrams of the skin:\n\n- **Hairs**, growing from hair follicles.\n- **Hair erector muscles**, attached to each hair; contracting makes the hair stand up.\n- **Sweat glands**, coiled tubes that make sweat, with ducts opening at pores on the surface.\n- **Receptors**, which detect temperature, touch and pressure.\n- **Sensory neurones**, carrying impulses from the receptors to the CNS.\n- **Blood vessels**, including arterioles and the capillaries near the surface.\n- **Fatty tissue**, a layer under the skin that **insulates** the body.',
            sup: true
          },
          {
            h: 'Controlling body temperature',
            body: 'Mammals keep their core temperature close to a set point (about 37 °C in humans). **Temperature receptors** in the skin and in the **brain** detect changes; the **brain** acts as the control centre and coordinates the responses.\n\n**If the body is too hot:**\n- **Sweating**: sweat glands release more sweat; water **evaporates** from the skin, transferring heat energy away.\n- **Vasodilation**: **arterioles supplying the skin surface capillaries widen**, so more blood flows near the surface and more heat is lost by radiation.\n- Hair erector muscles relax, so hairs lie flat and trap less air.\n\n**If the body is too cold:**\n- **Shivering**: muscles contract rapidly; this increases **respiration**, which releases heat.\n- **Vasoconstriction**: **arterioles supplying the skin surface capillaries narrow**, so less blood flows near the surface and less heat is lost.\n- Hair erector muscles contract; hairs stand up and trap a layer of air for **insulation**.\n- **Fatty tissue** under the skin insulates all the time.',
            sup: true
          }
        ],
        keyTerms: [
          ['Homeostasis', 'The maintenance of a constant internal environment.'],
          ['Negative feedback', 'A control mechanism in which a change from the set point causes responses that reverse the change.'],
          ['Set point', 'The ideal value of a condition that homeostasis maintains (e.g. 37 °C).'],
          ['Insulin', 'Hormone from the pancreas that lowers blood glucose by causing the liver to convert glucose to glycogen.'],
          ['Vasodilation', 'Widening of arterioles supplying skin surface capillaries, increasing blood flow near the skin surface.'],
          ['Vasoconstriction', 'Narrowing of arterioles supplying skin surface capillaries, reducing blood flow near the skin surface.']
        ],
        worked: [
          {
            sup: true, q: 'Explain how the body responds when its temperature falls below normal. (4 marks)',
            steps: [
              'The brain detects the fall below the set point; responses act to bring the temperature back up: negative feedback.',
              'Shivering: muscles contract rapidly and respiration releases heat.',
              'Vasoconstriction: arterioles supplying skin capillaries narrow, so less blood flows near the surface and less heat is lost.',
              'Sweating stops, and hairs are raised to trap a layer of insulating air.'
            ],
            answer: 'Shivering releases heat from respiration, arterioles to the skin constrict to reduce heat loss, sweating stops and hairs stand up to trap insulating air, so body temperature rises back to normal.'
          }
        ],
        mistakes: [
          'Saying capillaries "move up" or "move closer to the skin" in vasodilation. Blood vessels do not move; arterioles widen so more blood flows through the surface capillaries.',
          'Saying insulin "turns glucose into glycogen" itself. Insulin is a signal; the liver cells do the conversion.',
          'Confusing glucagon (hormone) with glycogen (storage carbohydrate).',
          'Saying sweat cools the body by itself. Heat energy is transferred away when the water in sweat evaporates.'
        ],
        examTips: [
          'Spell glucagon and glycogen carefully: examiners may not credit a misspelling that could be either word.',
          'Name the vessels as "arterioles supplying skin surface capillaries" for vasodilation and vasoconstriction answers.',
          'In negative feedback answers, mention the set point, detection by receptors and a response that reverses the change.'
        ]
      }
    ],
    questions: [
      { sub: 'B13.1', q: 'What makes up the central nervous system?', options: ['Brain and spinal cord', 'Brain and nerves', 'Spinal cord and sense organs', 'All the nerves in the body'], correct: 0, hint: 'It is "central": in the middle of the body.', why: 'The CNS is the brain and spinal cord. Nerves outside these form the peripheral nervous system, and sense organs contain receptors.' },
      { sub: 'B13.1', q: 'What is the correct order of a reflex arc?', options: ['Receptor → motor neurone → relay neurone → sensory neurone → effector', 'Effector → sensory neurone → relay neurone → motor neurone → receptor', 'Receptor → sensory neurone → relay neurone → motor neurone → effector', 'Receptor → relay neurone → sensory neurone → effector → motor neurone'], correct: 2, hint: 'Sensory comes before motor.', why: 'Impulses travel from the receptor along a sensory neurone, through a relay neurone in the CNS, along a motor neurone to the effector. The other orders reverse or mix up the steps.' },
      { sub: 'B13.1', q: 'Which neurone is found only inside the central nervous system?', options: ['Sensory neurone', 'Motor neurone', 'Receptor cell', 'Relay neurone'], correct: 3, hint: 'It links the other two.', why: 'Relay neurones are inside the CNS, connecting sensory and motor neurones. Sensory and motor neurones extend out into the body, and receptors are in sense organs.' },
      { sub: 'B13.1', q: 'Which of these is an effector?', options: ['A muscle in the arm', 'A temperature receptor in the skin', 'The spinal cord', 'A sensory neurone'], correct: 0, hint: 'Effectors carry out the response.', why: 'Effectors are muscles and glands. A temperature receptor detects stimuli, the spinal cord is part of the CNS, and a sensory neurone carries impulses to the CNS.' },
      { sub: 'B13.2', q: 'Which gland secretes adrenaline?', options: ['The pancreas', 'Adrenal gland', 'Testis', 'Ovary'], correct: 1, hint: 'The name gives it away.', why: 'Adrenal glands secrete adrenaline. The pancreas secretes insulin and glucagon, the testes testosterone and the ovaries oestrogen.' },
      { sub: 'B13.2', q: 'Which is an effect of adrenaline?', options: ['Decreased heart rate', 'Decreased breathing rate', 'Decreased pupil diameter', 'Increased pupil diameter'], correct: 3, hint: 'Adrenaline prepares the body for action.', why: 'Adrenaline increases pupil diameter, heart rate and breathing rate. All the other options describe decreases.' },
      { sub: 'B13.2', q: 'How do hormones reach their target organs?', options: ['Along neurones', 'Carried in the blood', 'Through the spinal cord', 'By diffusion through the air spaces'], correct: 1, hint: 'Endocrine glands secrete into the...', why: 'Hormones are carried by the blood. Neurones and the spinal cord carry electrical impulses, and air spaces are in lungs and leaves.' },
      { sub: 'B13.3', q: 'After a meal, blood glucose concentration rises. What happens next?', options: ['Glucagon is secreted and the liver breaks down glycogen', 'Insulin is secreted and the liver converts glucose to glycogen', 'Adrenaline is secreted and the liver releases glucose', 'Insulin is secreted and the liver breaks down glycogen to glucose'], correct: 1, hint: 'The response must bring glucose back down.', why: 'High glucose triggers insulin; the liver converts glucose to glycogen, lowering blood glucose. Glucagon and glycogen breakdown raise glucose, which would make things worse.', sup: true },
      { sub: 'B13.3', q: 'What happens to arterioles supplying the skin surface capillaries when the body is too hot?', options: ['They widen (vasodilation), so more blood flows near the surface', 'They narrow (vasoconstriction), so less blood flows near the surface', 'They move closer to the skin surface', 'They close completely'], correct: 0, hint: 'The body needs to lose heat.', why: 'Vasodilation widens these arterioles so more blood flows near the surface and more heat is lost by radiation. Vasoconstriction happens in the cold, and blood vessels do not move.', sup: true },
      { sub: 'B13.3', q: 'Which is the best description of negative feedback?', options: ['A response that increases a change further, away from the set point', 'A response that only happens when the body is ill or has a fever', 'A response that reverses a change, returning a condition towards the set point', 'A response controlled only by nerves, never by hormones'], correct: 2, hint: 'Negative means opposite to the change.', why: 'Negative feedback reverses a change so the condition returns to the set point. Increasing a change is positive feedback, and negative feedback works constantly using both nerves and hormones.', sup: true },
      { sub: 'B13.3', q: 'How does shivering help warm the body?', options: ['It makes the skin thicker, so less heat is lost', 'It increases sweating from the sweat glands in the skin', 'It widens the arterioles to the skin so more warm blood flows near the surface', 'Rapid muscle contractions increase respiration, which releases heat'], correct: 3, hint: 'What do muscles do when they contract?', why: 'Shivering is rapid muscle contraction; the extra respiration releases heat. It does not thicken skin, and sweating and vasodilation would cool the body.', sup: true },
      { sub: 'B13.3', q: 'Which hormone causes the liver to break down glycogen into glucose?', options: ['Insulin', 'Glucagon', 'Oestrogen', 'Testosterone'], correct: 1, hint: 'It is released when glucose is "gone".', why: 'Glucagon, from the pancreas, causes glycogen to be broken down to glucose, raising blood glucose. Insulin has the opposite effect, and the sex hormones are not involved.', sup: true },
      { sub: 'B13.1', q: 'What is a reflex action?', options: ['A learned response to a stimulus', 'A fast, automatic response to a stimulus', 'A slow response controlled by hormones', 'A conscious decision to move'], correct: 1, hint: 'You do not think about it.', why: 'A reflex action is a means of automatically and rapidly integrating and coordinating stimuli with responses of effectors (muscles and glands). It is not learned or conscious, and it is controlled by nerves.' },
      { sub: 'B13.1', q: 'What is the function of a sensory neurone?', options: ['To carry impulses from a receptor to the central nervous system', 'To carry impulses from the CNS to a muscle', 'To connect neurones only inside the brain', 'To secrete hormones'], correct: 0, hint: 'Sensory: from the senses.', why: 'Sensory neurones carry impulses from receptors to the CNS. Motor neurones carry impulses from the CNS to effectors; relay neurones connect them within the CNS.' },
      { sub: 'B13.1', q: 'Which sense organ contains receptors for chemicals?', options: ['Ear', 'Skin', 'Eye', 'Tongue'], correct: 3, hint: 'Taste depends on chemicals.', why: 'The tongue and nose have chemical receptors. The ear detects sound, the eye light, and the skin touch, pressure, pain and temperature.' },
      { sub: 'B13.2', q: 'Which is a difference between hormonal and nervous control?', options: ['Hormones act faster', 'Nerve impulses travel in the blood', 'Hormonal effects usually last longer', 'Hormones act only on one cell'], correct: 2, hint: 'Think about speed and duration.', why: 'Hormones travel in the blood, act more slowly and their effects usually last longer. Nerve impulses are fast and short-lived and travel along neurones.' },
      { sub: 'B13.3', q: 'Which organ monitors and controls blood glucose concentration?', options: ['Liver', 'Kidney', 'Skin', 'Pancreas'], correct: 3, hint: 'It secretes insulin.', why: 'The pancreas monitors blood glucose and secretes insulin (and glucagon). The liver responds by storing or releasing glucose.', sup: true },
      { sub: 'B13.3', q: 'How does sweating cool the body?', options: ['Sweat is cold when it leaves the glands', 'Water in sweat evaporates, transferring heat energy from the skin', 'Sweat reflects sunlight', 'Sweat blocks the blood vessels'], correct: 1, hint: 'Evaporation needs energy.', why: 'Water in sweat evaporates from the skin; evaporation takes heat energy from the skin, cooling it. Sweat leaves the body at body temperature.', sup: true },
      { sub: 'B13.2', q: 'Which hormone is secreted by the ovaries?', options: ['Testosterone', 'Oestrogen', 'Adrenaline', 'Insulin'], correct: 1, hint: 'It controls the development of female secondary sexual characteristics.', why: 'The ovaries secrete oestrogen. The testes secrete testosterone, the adrenal glands secrete adrenaline and the pancreas secretes insulin.' },
      { sub: 'B13.2', q: 'Why does a hormone affect only some organs, even though it travels in blood to the whole body?', options: ['It is used up before it reaches other organs', 'It travels along neurones to its target organs', 'Only its target organs respond to it', 'Only its target organs have a blood supply'], correct: 2, hint: 'What name is given to the organs that a hormone acts on?', why: 'Hormones are carried everywhere in the blood, but only specific target organs respond to each one.' },
      { sub: 'B13.2', q: 'During an exciting film, a person’s pupils become wider and the heart beats faster. Which gland caused this?', options: ['Adrenal gland', 'Testis', 'Salivary gland', 'Pancreas'], correct: 0, hint: 'The hormone is the "fight or flight" hormone.', why: 'The adrenal glands secrete adrenaline, which increases breathing rate, heart rate and pupil diameter.' }
    ],
    written: [
      { sub: 'B13.1', q: 'A person touches a hot pan and pulls their hand away. Describe the reflex arc involved.', marks: 5, markScheme: ['(Temperature / pain) receptor in skin detects heat (stimulus)', 'Impulse travels along sensory neurone', 'to relay neurone in CNS / spinal cord', 'Impulse travels along motor neurone', 'to effector: muscle (in the arm)', 'Muscle contracts, pulling hand away (response)'] },
      { sub: 'B13.3', q: 'Describe how the body responds when its core temperature rises above the set point.', marks: 5, markScheme: ['Temperature receptors detect the increase / brain detects increase', 'Brain coordinates the response / acts as control centre', 'Sweat glands produce more sweat', 'Water in sweat evaporates, transferring heat energy away from skin', 'Vasodilation: arterioles supplying skin surface capillaries widen', 'More blood flows near skin surface, more heat lost by radiation', 'Hair erector muscles relax / hairs lie flat, less air trapped'], sup: true },
      { sub: 'B13.3', q: 'Explain how blood glucose concentration is returned to normal when it falls too low.', marks: 4, markScheme: ['Fall detected (by pancreas)', 'Pancreas secretes glucagon', 'Glucagon causes the liver to break down glycogen to glucose', 'Glucose released into blood, concentration rises to set point (negative feedback)'], sup: true },
      { sub: 'B13.2', q: 'Describe what is meant by a hormone and describe the effects of adrenaline.', marks: 5, markScheme: ['Chemical substance', 'produced by a gland / endocrine gland and carried by the blood', 'alters the activity of (specific) target organs', 'Adrenaline increases breathing rate', 'Adrenaline increases heart rate', 'Adrenaline increases pupil diameter'] },
      { sub: 'B13.3', q: 'Explain how insulin returns blood glucose concentration to normal after a meal rich in carbohydrate.', marks: 4, markScheme: ['Blood glucose concentration rises (above normal / set point)', 'Pancreas detects this and secretes insulin', 'Insulin travels in the blood to the liver (and muscles)', 'Liver converts glucose to glycogen (and stores it) / cells take up more glucose', 'Blood glucose falls back to normal (negative feedback)'], sup: true },
      { sub: 'B13.1', q: 'Compare the roles of sensory, relay and motor neurones in a reflex arc.', marks: 3, markScheme: ['Sensory neurone carries impulse from the receptor to the CNS / spinal cord', 'Relay neurone (in the CNS) passes the impulse from the sensory to the motor neurone', 'Motor neurone carries the impulse from the CNS to the effector (muscle or gland)'] },
      { sub: 'B13.2', q: 'A cyclist sees a car pull out in front of her.\n(a) Name the hormone that is secreted quickly in this situation and the gland that secretes it.\n(b) State two effects of this hormone, and explain how one of them helps her to react.', marks: 4, markScheme: ['(a) Adrenaline', 'from the adrenal glands', '(b) Any two effects: increased heart rate / increased breathing rate / wider pupils', 'More oxygen (and glucose) reaches the muscles for respiration / more light enters the eyes so she sees better'], model: 'The hormone is adrenaline, which is secreted by the adrenal glands. It increases her heart rate and her breathing rate. This means that more oxygen and glucose reach her muscles for respiration, so more energy is released for muscle contraction.' }
    ]
  },
  {
    id: 'B14', strand: 'bio', emoji: '💊',
    title: 'Drugs',
    subtitle: 'What a drug is, antibiotics and antibiotic resistance',
    summary: 'A drug is any substance that changes chemical reactions in the body. Antibiotics are drugs that kill bacteria but have no effect on viruses. Overusing antibiotics has led to resistant bacteria such as MRSA.',
    subtopics: [
      {
        id: 'B14.1', title: 'Drugs',
        objectives: [
          'Describe a drug as any substance taken into the body that modifies or affects chemical reactions in the body',
          'Describe the use of antibiotics for the treatment of bacterial infections',
          'State that some bacteria are resistant to antibiotics which reduces the effectiveness of antibiotics',
          'State that antibiotics kill bacteria but do not affect viruses'
        ],
        supplement: [
          'Explain how using antibiotics only when essential can limit the development of resistant bacteria such as MRSA'
        ],
        notes: [
          {
            h: 'What is a drug?',
            body: 'A **drug** is **any substance taken into the body that modifies or affects chemical reactions in the body**.\n\nDrugs include **medicines** (e.g. antibiotics, painkillers, insulin) and **recreational drugs** (e.g. caffeine, alcohol, nicotine). Medicinal drugs are used to treat disease or relieve symptoms.'
          },
          {
            h: 'Antibiotics',
            body: '**Antibiotics** are drugs used to **treat bacterial infections**. They **kill bacteria** (or stop them growing) by interfering with processes that bacteria need but human cells do not have, such as building a bacterial cell wall or using bacterial ribosomes. Penicillin was the first antibiotic, discovered from a mould.\n\n**Antibiotics do not affect viruses.** Viruses have no cell wall, no ribosomes of their own and no metabolism of their own: they reproduce inside the host’s cells, so antibiotics have nothing to act on. That is why antibiotics are useless against colds and flu.\n\nA doctor should not prescribe antibiotics for a viral infection; doing so cannot help the patient and increases the risk of resistance.'
          },
          {
            h: 'Antibiotic resistance',
            body: '**Some bacteria are resistant to antibiotics**, which **reduces the effectiveness of antibiotics**. Infections caused by resistant bacteria are harder to treat and can be deadly. **MRSA** (methicillin-resistant *Staphylococcus aureus*) is a well-known example, often spread in hospitals.\n\n**How resistance spreads (natural selection):** random **mutation** can give a bacterium resistance. When an antibiotic is used, non-resistant bacteria are killed but resistant ones **survive and reproduce**, passing on the resistance allele. Soon most of the population is resistant.\n\n**Using antibiotics only when essential** limits this:\n- Each use of an antibiotic is a chance to **select** resistant bacteria; fewer uses means fewer chances.\n- Not using antibiotics for viral infections or minor illnesses that the body can clear on its own.\n- **Finishing the full course** so all the bacteria are killed and none are left to develop or select resistance.\n- Not using antibiotics routinely in farm animals.',
            sup: true
          }
        ],
        keyTerms: [
          ['Drug', 'Any substance taken into the body that modifies or affects chemical reactions in the body.'],
          ['Antibiotic', 'A drug that kills bacteria or stops their growth, used to treat bacterial infections.'],
          ['Antibiotic resistance', 'When bacteria are not killed by an antibiotic that used to kill them.'],
          ['MRSA', 'Methicillin-resistant Staphylococcus aureus: a bacterium resistant to many antibiotics.']
        ],
        worked: [
          {
            q: 'Explain why a doctor will not give antibiotics for a sore throat caused by a virus. (3 marks)',
            steps: [
              'State the fact: antibiotics kill bacteria (or stop them growing) but have no effect on viruses.',
              'So the antibiotic would not cure the sore throat.',
              'Using it would also kill harmless bacteria and make it more likely that resistant bacteria are selected, so antibiotics should be used only when essential.'
            ],
            answer: 'Antibiotics have no effect on viruses, so they would not help. Using them anyway increases the chance of antibiotic-resistant bacteria developing.'
          }
        ],
        mistakes: [
          'Saying antibiotics can treat viral infections such as flu. They only affect bacteria.',
          'Saying people become resistant to antibiotics. It is the bacteria that become resistant.',
          'Saying antibiotics cause the mutation. Mutations happen randomly; the antibiotic selects bacteria that already have resistance.'
        ],
        examTips: [
          'For resistance questions, use the natural selection sequence: mutation → resistant bacteria survive → reproduce → pass on the allele → population becomes resistant.',
          'Use the word "bacteria" not "germs" in written answers.'
        ]
      }
    ],
    questions: [
      { sub: 'B14.1', q: 'Which is the best description of a drug?', options: ['Any illegal substance that is taken into the body to change how a person feels', 'Any substance taken into the body that modifies or affects chemical reactions in the body', 'Any substance made by a pharmacy and given to patients as a medicine', 'Any substance taken into the body that kills pathogens such as bacteria'], correct: 1, hint: 'Caffeine counts as a drug.', why: 'A drug is any substance taken into the body that modifies or affects chemical reactions in the body. Many drugs are legal (caffeine, medicines), and many do not kill pathogens.' },
      { sub: 'B14.1', q: 'A patient has influenza, caused by a virus. Why will antibiotics not cure it?', options: ['The virus is too large', 'Antibiotics only work in the stomach', 'Antibiotics kill bacteria but do not affect viruses', 'Influenza is not a transmissible disease'], correct: 2, hint: 'What do antibiotics act on?', why: 'Antibiotics target bacterial structures and processes; viruses lack these, so they are unaffected. Viruses are smaller than bacteria, antibiotics work throughout the body, and flu is transmissible.' },
      { sub: 'B14.1', q: 'MRSA is an example of which of these?', options: ['A virus that causes skin infections', 'A vaccine against bacterial infections', 'An antibiotic used in hospitals', 'A bacterium resistant to antibiotics'], correct: 3, hint: 'The R stands for resistant.', why: 'MRSA is a strain of Staphylococcus aureus bacteria that is resistant to many antibiotics. It is not a virus, vaccine or antibiotic.' },
      { sub: 'B14.1', q: 'Why does using antibiotics only when essential limit the development of resistant bacteria?', options: ['Fewer chances for resistant bacteria to be selected and to become common', 'It makes bacteria mutate less', 'It makes the antibiotics stronger', 'It increases the number of non-resistant bacteria that die'], correct: 0, hint: 'Think about natural selection.', why: 'Each use kills non-resistant bacteria and leaves resistant ones to multiply; fewer uses means less selection for resistance. Mutation rate is random and unaffected, antibiotic strength does not change, and fewer uses kill fewer bacteria, not more.', sup: true },
      { sub: 'B14.1', q: 'Which statement about antibiotic resistance is correct?', options: ['The patient’s body becomes resistant to the antibiotic after taking it many times', 'Some bacteria are resistant, which reduces the effectiveness of antibiotics', 'Antibiotics cause bacteria to become resistant on purpose', 'Resistance to antibiotics only happens in viruses, not in bacteria'], correct: 1, hint: 'Who or what is resistant?', why: 'Some bacteria are resistant, so antibiotics are less effective. The patient is not resistant, bacteria do not choose to change, and antibiotics do not affect viruses at all.' },
      { sub: 'B14.1', q: 'Why should patients finish the full course of antibiotics?', options: ['To make sure all the bacteria are killed, so none survive to multiply', 'To build up antibodies against the bacteria in the blood', 'To kill any viruses present in the body as well as the bacteria', 'To make the bacteria mutate so they become harmless'], correct: 0, hint: 'Which bacteria survive longest?', why: 'Stopping early can leave the most resistant bacteria alive to multiply. Antibiotics do not make antibodies or kill viruses, and nobody wants bacteria to mutate.', sup: true },
      { sub: 'B14.1', q: 'Which of these is used to treat a bacterial infection?', options: ['Insulin', 'Adrenaline', 'Vaccine', 'Penicillin'], correct: 3, hint: 'It was the first antibiotic.', why: 'Penicillin is an antibiotic that kills bacteria. Insulin and adrenaline are hormones, and a vaccine prevents infection rather than treating it.' },
      { sub: 'B14.1', q: 'In a hospital, MRSA infections fall after doctors stop prescribing antibiotics for minor infections. What is the best explanation?', options: ['MRSA bacteria died of old age, so there were fewer to spread', 'Less use of antibiotics reduced selection for resistant bacteria', 'Patients became immune to MRSA because they took fewer antibiotics', 'Viruses in the hospital killed the MRSA bacteria'], correct: 1, hint: 'What advantage do resistant bacteria have when antibiotics are used?', why: 'Fewer antibiotics means non-resistant bacteria are not killed off, so resistant MRSA no longer has a big survival advantage. Bacteria do not die of old age as a population, and patients do not develop immunity to it this way.', sup: true },
      { sub: 'B14.1', q: 'Many antibiotics work by damaging the bacterial cell wall. Why are human cells not damaged by these antibiotics?', options: ['Human cells are too large for the antibiotic to enter them', 'Human cells contain antibodies that destroy the antibiotic', 'Human cells do not have a bacterial cell wall for the antibiotic to act on', 'Human cells are protected by a layer of mucus that the antibiotic cannot cross'], correct: 2, hint: 'Compare the structure of animal and bacterial cells.', why: 'Animal cells have no cell wall, so an antibiotic that targets the bacterial cell wall has nothing to act on in human cells. Size, antibodies and mucus are not why human cells are unharmed.' },
      { sub: 'B14.1', q: 'Which infection could be treated with an antibiotic?', options: ['A measles infection with a rash', 'HIV infection', 'An influenza infection', 'A bacterial throat infection'], correct: 3, hint: 'Three of these are caused by viruses.', why: 'Antibiotics kill bacteria, so only the bacterial throat infection can be treated with them. Measles, HIV and influenza are caused by viruses, which antibiotics do not affect.' },
      { sub: 'B14.1', q: 'What are antibiotics used to treat?', options: ['Viral infections', 'Bacterial infections', 'Inherited diseases', 'Vitamin deficiencies'], correct: 1, hint: 'They kill or stop the growth of one kind of pathogen.', why: 'Antibiotics are used to treat bacterial infections. They do not affect viruses, and they cannot treat inherited or deficiency diseases.' },
      { sub: 'B14.1', q: 'Why are antibiotics not effective against viruses?', options: ['Viruses are too large', 'Viruses are not living cells and do not have the structures antibiotics target, such as a bacterial cell wall', 'Viruses are destroyed by stomach acid', 'Viruses live only outside the body'], correct: 1, hint: 'Antibiotics target features of bacterial cells.', why: 'Antibiotics work on structures and processes found in bacteria, such as the cell wall. Viruses are not cells, have no cell wall and reproduce inside host cells, so antibiotics do not affect them.', sup: true },
      { sub: 'B14.1', q: 'What is the best definition of a drug?', options: ['Any substance that kills bacteria', 'Any illegal substance', 'Any substance taken into the body that modifies or affects chemical reactions in the body', 'Any medicine prescribed by a doctor'], correct: 2, hint: 'It is broader than medicines.', why: 'A drug is any substance taken into the body that modifies or affects chemical reactions in the body. It includes medicines, legal and illegal substances.' },
      { sub: 'B14.1', q: 'A farmer adds antibiotics to animal feed to make the animals grow faster. Why are scientists concerned?', options: ['It increases the chance of resistant bacteria being selected', 'The animals become immune to viruses', 'Antibiotics make meat taste different', 'The animals cannot digest the antibiotics'], correct: 0, hint: 'Using antibiotics when not essential…', why: 'Using antibiotics widely kills susceptible bacteria and leaves resistant ones to survive and reproduce, so resistant strains become more common.' },
      { sub: 'B14.1', q: 'Why does a resistant bacterium survive a course of antibiotic?', options: ['It has learned to avoid the antibiotic', 'It is a virus', 'It has a mutation that means the antibiotic does not kill it', 'It is protected by the patient’s antibodies'], correct: 2, hint: 'Resistance arises from a random change in DNA.', why: 'Resistance comes from a random mutation; bacteria with it are not killed, survive and reproduce. Bacteria do not learn, and resistance is not caused by the patient.' },
      { sub: 'B14.1', q: 'Which action by a patient helps to limit antibiotic resistance?', options: ['Sharing leftover antibiotics with friends', 'Stopping the course as soon as they feel better', 'Asking for antibiotics for a cold', 'Taking the antibiotic exactly as prescribed and finishing the course'], correct: 3, hint: 'Make sure every bacterium is killed.', why: 'Finishing the course kills as many bacteria as possible, so fewer survive to reproduce. Stopping early, sharing and using antibiotics for viral colds all help resistance spread.' }
    ],
    written: [
      { sub: 'B14.1', q: 'Explain how a population of bacteria can become resistant to an antibiotic.', marks: 5, markScheme: ['Mutation (random) produces a resistant bacterium / allele for resistance', 'Antibiotic kills non-resistant bacteria', 'Resistant bacteria survive', 'and reproduce', 'passing on the allele / gene for resistance', 'Over many generations most of the population is resistant (natural selection)'], sup: true },
      { sub: 'B14.1', q: 'State two reasons why a doctor should not prescribe antibiotics for a common cold.', marks: 2, markScheme: ['A cold is caused by a virus', 'Antibiotics do not affect viruses / will not cure it', 'Using antibiotics unnecessarily increases the risk of resistant bacteria developing'] },
      { sub: 'B14.1', q: 'Explain how using antibiotics only when essential can help limit the development of resistant bacteria such as MRSA.', marks: 3, markScheme: ['Each use of an antibiotic kills non-resistant bacteria but not resistant ones', 'So resistant bacteria are selected / survive and reproduce', 'Fewer uses means less selection pressure / fewer chances for resistant bacteria to increase', 'Finishing the course kills all bacteria so none survive to multiply'], sup: true },
      { sub: 'B14.1', q: 'Explain why doctors are worried about bacteria such as MRSA, and describe two ways hospitals can reduce their spread.', marks: 4, markScheme: ['MRSA is resistant to (many / commonly used) antibiotics', 'so infections are hard to treat / can be fatal', 'Ways: hand washing / hand gel for staff and visitors', 'isolating infected patients / cleaning wards and equipment / using antibiotics only when essential'], sup: true },
      { sub: 'B14.1', q: 'Explain why the same antibiotic may stop working after it has been used for many years.', marks: 3, markScheme: ['Random mutation makes some bacteria resistant', 'Antibiotic kills susceptible / non-resistant bacteria; resistant ones survive', 'Resistant bacteria reproduce and pass on resistance, so the population becomes resistant'] }
    ]
  },
  {
    id: 'B15', strand: 'bio', emoji: '🌸',
    title: 'Reproduction',
    subtitle: 'Asexual and sexual reproduction, flowers, human reproduction, STIs',
    summary: 'Organisms reproduce asexually to make identical copies, or sexually to make varied offspring. This topic covers how flowering plants are pollinated and fertilised, how seeds germinate, the human reproductive systems and menstrual cycle, and how sexually transmitted infections such as HIV spread.',
    subtopics: [
      {
        id: 'B15.1', title: 'Asexual reproduction',
        objectives: [
          'Describe asexual reproduction as a process resulting in the production of genetically identical offspring from one parent',
          'Identify examples of asexual reproduction in diagrams, images and information provided'
        ],
        supplement: [
          'Discuss the advantages and disadvantages of asexual reproduction to a population of a species in the wild'
        ],
        notes: [
          {
            h: 'What asexual reproduction is',
            body: '**Asexual reproduction is a process resulting in the production of genetically identical offspring from one parent.**\n\nThere are no gametes and no fertilisation. The offspring are made by **mitosis**, so they are genetically identical to the parent and to each other. A group of genetically identical organisms is called a **clone**.\n\n**Examples you might be shown:**\n- **Bacteria** splitting into two (binary fission).\n- **Yeast** budding off small new cells.\n- **Potato tubers**: each tuber can grow into a new plant.\n- **Strawberry runners**: side shoots that grow along the ground and root to form new plants.\n- **Bulbs** such as onions and daffodils, which form new bulbs.\n- **Fungi** producing spores by mitosis.'
          },
          {
            h: 'Advantages and disadvantages in the wild',
            body: 'For a **population of a species in the wild**:',
            sup: true,
            table: { head: ['Advantages', 'Disadvantages'], rows: [
              ['Only one parent needed: no need to find a mate', 'No genetic variation in the population'],
              ['Fast: large numbers produced quickly, so a good habitat can be colonised rapidly', 'If the environment changes (new disease, climate), all individuals may be equally vulnerable and the whole population could die'],
              ['Offspring are identical to a parent that is well adapted to the current environment', 'Offspring growing close to the parent compete with it and each other for resources'],
              ['No energy wasted on making flowers, gametes or attracting mates', 'Harmful alleles are passed to all offspring']
            ] }
          },
          {
            h: 'Asexual reproduction used by people',
            body: 'Growers use asexual reproduction because every new plant is identical to a parent with known, desirable features.\n\n- **Cuttings**: a short piece of stem with leaves is planted in damp compost and grows roots; used for geraniums and many house plants.\n- **Planting tubers**: farmers plant small potatoes (seed potatoes) rather than true seeds, so the crop is uniform.\n- **Runners and bulbs**: strawberry runners and daffodil bulbs are separated and replanted.\n\nThe drawback is the same as in the wild: a whole field of identical plants can be wiped out by one new disease.'
          }
        ],
        keyTerms: [
          ['Asexual reproduction', 'A process resulting in the production of genetically identical offspring from one parent.'],
          ['Clone', 'A group of genetically identical organisms.'],
          ['Runner', 'A side shoot that grows along the ground and forms a new plant (e.g. strawberry).'],
          ['Tuber', 'A swollen underground stem that stores food and can grow into a new plant (e.g. potato).']
        ],
        worked: [
          {
            sup: true, q: 'A farmer grows a new field of banana plants from cuttings of one plant. Explain one advantage and one disadvantage. (4 marks)',
            steps: [
              'Recognise the process: cuttings are asexual reproduction, so all the plants are genetically identical to the parent.',
              'Advantage: if the parent has useful features, such as high yield, every plant has them; it is also quick and needs no pollination.',
              'Disadvantage: there is no variation, so if a disease attacks one plant, all the plants are likely to be affected.',
              'Each point needs the reason, not just the word "clones".'
            ],
            answer: 'Advantage: all the plants are clones of a good parent, so they all have its high yield, and it is fast. Disadvantage: with no variation, one disease could wipe out the whole crop.'
          }
        ],
        mistakes: [
          'Saying asexual reproduction happens only in plants or only in bacteria. Many organisms, including some animals, reproduce asexually.',
          'Giving only advantages in a "discuss" question. You need both advantages and disadvantages.'
        ],
        examTips: [
          'In "discuss" questions, link every point to the population: e.g. "lack of variation means a new disease could kill the whole population".',
          'To identify asexual reproduction in unfamiliar information, look for one parent and identical offspring.'
        ]
      },
      {
        id: 'B15.2', title: 'Sexual reproduction',
        objectives: [
          'Describe sexual reproduction as a process involving the fusion of the nuclei of two gametes to form a zygote and the production of offspring that are genetically different from each other',
          'Describe a species as a group of organisms that can reproduce to produce fertile offspring'
        ],
        supplement: [
          'State that nuclei of gametes are haploid and that the nucleus of a zygote is diploid',
          'Discuss the advantages and disadvantages of sexual reproduction to a population of a species in the wild'
        ],
        notes: [
          {
            h: 'Gametes, fertilisation and zygotes',
            body: '**Sexual reproduction is a process involving the fusion of the nuclei of two gametes to form a zygote and the production of offspring that are genetically different from each other.**\n\n- **Gametes** are sex cells: sperm and egg cells in animals; pollen nuclei and egg cells (in ovules) in plants.\n- **Fertilisation** is the fusion of the gamete nuclei.\n- The **zygote** is the first cell of the new organism. It divides by mitosis to form an embryo.\n\n**Haploid and diploid (Supplement):** the nucleus of a gamete is **haploid**: it has a single set of chromosomes (23 in humans). When two gametes fuse, the nucleus of the zygote is **diploid**: it has two sets (46 in humans). This keeps the chromosome number constant from one generation to the next.\n\nA **species** is a group of organisms that can reproduce to produce **fertile offspring**. A horse and a donkey can breed, but the mule they produce is infertile, so horses and donkeys are separate species.'
          },
          {
            h: 'Advantages and disadvantages in the wild',
            body: 'For a **population of a species in the wild**:',
            sup: true,
            table: { head: ['Advantages', 'Disadvantages'], rows: [
              ['Genetic variation among offspring', 'Usually needs two parents: time and energy spent finding a mate'],
              ['Some individuals may survive a change in the environment or a new disease, so the population survives', 'Slower: fewer offspring, produced less often'],
              ['Allows natural selection and adaptation over time (evolution)', 'Well-adapted combinations of alleles may be split up in offspring'],
              ['Seeds may be dispersed widely, reducing competition with the parent', 'Plants may depend on pollinators; animals use energy on courtship and gametes']
            ] }
          },
          {
            h: 'Sexual and asexual reproduction compared',
            body: 'Use this table to check which type of reproduction a question describes.',
            table: { head: ['Feature', 'Asexual', 'Sexual'], rows: [['Number of parents', 'One', 'Usually two'], ['Gametes involved?', 'No', 'Yes'], ['Fertilisation?', 'No', 'Yes: fusion of gamete nuclei'], ['Offspring', 'Genetically identical to parent and each other', 'Genetically different from each other'], ['Type of cell division to make offspring', 'Mitosis', 'Meiosis to make gametes, then mitosis after fertilisation']] }
          }
        ],
        keyTerms: [
          ['Sexual reproduction', 'A process involving the fusion of the nuclei of two gametes to form a zygote and the production of offspring that are genetically different from each other.'],
          ['Gamete', 'A sex cell, such as a sperm or egg cell, with a haploid nucleus.'],
          ['Zygote', 'The diploid cell formed when the nuclei of two gametes fuse.'],
          ['Fertilisation', 'The fusion of the nuclei of two gametes.'],
          ['Species', 'A group of organisms that can reproduce to produce fertile offspring.'],
          ['Haploid nucleus', 'A nucleus containing a single set of chromosomes.'],
          ['Diploid nucleus', 'A nucleus containing two sets of chromosomes.']
        ],
        mistakes: [
          'Saying fertilisation is "when the sperm meets the egg". It is the fusion of the nuclei.',
          'Defining a species as organisms that "look alike". The test is producing fertile offspring.',
          'Saying gametes have 46 chromosomes. Human gametes have 23 (haploid).'
        ],
        examTips: [
          'Key word in the sexual reproduction definition: fusion of nuclei, zygote, genetically different.',
          'When a question mentions infertile hybrids (e.g. mules), use the species definition.'
        ]
      },
      {
        id: 'B15.3', title: 'Sexual reproduction in plants',
        objectives: [
          'Identify in diagrams and images and draw the parts of an insect-pollinated flower: sepals, petals, stamens, filaments, anthers, carpels, style, stigma, ovary and ovules',
          'State the functions of these flower parts',
          'Describe pollination as the transfer of pollen grains from an anther to a stigma',
          'State that fertilisation occurs when a pollen nucleus fuses with a nucleus in an ovule',
          'Describe the structural adaptations of insect-pollinated and wind-pollinated flowers',
          'Investigate and describe the environmental conditions that affect germination of seeds: water, oxygen and a suitable temperature'
        ],
        supplement: [
          'Identify in diagrams and images and describe the anthers and stigmas of a wind-pollinated flower'
        ],
        notes: [
          {
            h: 'Parts of an insect-pollinated flower',
            body: 'The **stamen** is the male part: an **anther** on a **filament**. The **carpel** is the female part: **stigma**, **style** and **ovary** containing **ovules**.',
            table: { head: ['Part', 'Function'], rows: [
              ['Sepal', 'Protects the flower while it is a bud'],
              ['Petal', 'Brightly coloured (often scented) to attract insects'],
              ['Anther', 'Produces and releases pollen grains (male gametes)'],
              ['Filament', 'Stalk that holds up the anther'],
              ['Stigma', 'Sticky surface that receives pollen grains'],
              ['Style', 'Connects stigma to ovary; pollen tube grows down it'],
              ['Ovary', 'Contains the ovules; becomes the fruit'],
              ['Ovule', 'Contains the female gamete (egg cell nucleus); becomes the seed']
            ] }
          },
          {
            h: 'Pollination and fertilisation',
            body: '**Pollination** is the **transfer of pollen grains from an anther to a stigma**. It is carried out by insects or by wind.\n\nAfter pollination, a **pollen tube** grows from the pollen grain down through the style to an ovule. The pollen nucleus travels down the tube.\n\n**Fertilisation** occurs **when a pollen nucleus fuses with a nucleus in an ovule**.\n\nAfter fertilisation, the ovule develops into a **seed** and the ovary develops into a **fruit**.\n\nDo not mix these up: pollination is the **transfer** of pollen; fertilisation is the **fusion** of nuclei.'
          },
          {
            h: 'Insect-pollinated versus wind-pollinated flowers',
            body: 'Each type of flower is adapted to its pollinator.',
            table: { head: ['Feature', 'Insect-pollinated', 'Wind-pollinated'], rows: [
              ['Petals', 'Large, brightly coloured', 'Small, dull (often green) or absent'],
              ['Scent and nectar', 'Usually present', 'Absent'],
              ['Anthers', 'Inside the flower, firmly attached so insects brush against them', 'Hang outside the flower on long filaments, loosely attached, so wind shakes pollen out'],
              ['Stigmas', 'Inside the flower, sticky', 'Large and feathery, hanging outside the flower to catch pollen from the air'],
              ['Pollen', 'Smaller amounts; larger, sticky or spiky grains that stick to insects', 'Huge amounts; small, light, smooth grains carried by wind']
            ] }
          },
          {
            h: 'Wind-pollinated flowers in detail',
            body: 'In grasses and cereal crops, the flowers are small and green. Look for:\n\n- **Anthers** that are **large**, dangle **outside** the flower on long, thin **filaments**, and are only loosely attached, so the slightest wind shakes them and releases pollen.\n- **Stigmas** that are **large and feathery**, with a big surface area, and stick **outside** the flower to trap pollen grains floating in the air.\n\nThese features make up for the fact that wind pollination is random: most pollen never reaches a stigma, so a lot is produced.',
            sup: true
          },
          {
            h: 'Germination',
            body: '**Germination** is when a seed starts to grow into a seedling. Seeds need three environmental conditions:\n\n- **Water**: to activate enzymes and make tissues swell, splitting the seed coat; enzymes break down the food store for growth.\n- **Oxygen**: for **aerobic respiration**, which releases the energy needed for growth.\n- **A suitable temperature**: enzymes work best at a suitable warm temperature; too cold and they are too slow, too hot and they are denatured.\n\nLight is **not** needed for germination (seeds normally germinate underground).\n\n**Investigation:** set up tubes of cress seeds on cotton wool: one with all three conditions (control), one dry, one at 4 °C in a fridge, and one with no oxygen (e.g. covered in boiled, cooled water, or sealed with a chemical that absorbs oxygen). Only the control germinates well.'
          }
        ],
        keyTerms: [
          ['Pollination', 'The transfer of pollen grains from an anther to a stigma.'],
          ['Fertilisation (in plants)', 'When a pollen nucleus fuses with a nucleus in an ovule.'],
          ['Stamen', 'The male part of a flower, made of an anther and a filament.'],
          ['Carpel', 'The female part of a flower, made of a stigma, style and ovary.'],
          ['Germination', 'The start of growth of a seed into a seedling.'],
          ['Ovule', 'Structure in the ovary containing the female gamete; it becomes a seed after fertilisation.']
        ],
        worked: [
          {
            q: 'Seeds are put on wet cotton wool at 20 °C, on dry cotton wool at 20 °C, on wet cotton wool at 2 °C, and on wet cotton wool in a flask with no oxygen. Which germinate, and why? (4 marks)',
            steps: [
              'List what seeds need to germinate: water, oxygen and a suitable temperature.',
              'Wet, 20 °C, with air: has all three, so it germinates.',
              'Dry: no water, so no germination. 2 °C: too cold for the enzymes, so no (or very slow) germination.',
              'No oxygen: the seeds cannot respire aerobically, so they do not germinate.'
            ],
            answer: 'Only the seeds on wet cotton wool at 20 °C with air germinate; the others each lack water, a suitable temperature or oxygen.'
          }
        ],
        mistakes: [
          'Saying pollination and fertilisation are the same thing.',
          'Saying seeds need light to germinate. They need water, oxygen and a suitable temperature.',
          'Saying wind-pollinated flowers have sticky stigmas inside the flower. Their stigmas are feathery and outside.'
        ],
        examTips: [
          'For each germination condition, give a reason linked to enzymes or respiration.',
          'In comparison questions, describe the same feature for both types of flower in one sentence.'
        ]
      },
      {
        id: 'B15.4', title: 'Sexual reproduction in humans',
        objectives: [
          'Identify on diagrams and state the functions of the male reproductive system: testes, scrotum, sperm ducts, prostate gland, urethra and penis',
          'Identify on diagrams and state the functions of the female reproductive system: ovaries, oviducts, uterus, cervix and vagina',
          'Describe fertilisation as the fusion of the nuclei from a male gamete (sperm) and a female gamete (egg cell)',
          'Describe the roles of testosterone and oestrogen in the development and regulation of secondary sexual characteristics during puberty',
          'Describe the menstrual cycle in terms of changes in the ovaries and in the lining of the uterus'
        ],
        supplement: [
          'Explain the adaptive features of sperm: flagellum, mitochondria and the presence of enzymes in the acrosome',
          'Explain the adaptive features of egg cells: energy stores and the jelly coat that changes at fertilisation',
          'Compare male and female gametes in terms of size, structure, motility and numbers'
        ],
        notes: [
          {
            h: 'Male reproductive system',
            body: 'Know where each part is on a diagram and what it does.',
            table: { head: ['Part', 'Function'], rows: [
              ['Testes', 'Produce sperm and the hormone testosterone'],
              ['Scrotum', 'Sac that holds the testes outside the body, keeping them slightly cooler than body temperature for sperm production'],
              ['Sperm ducts', 'Carry sperm from the testes towards the urethra'],
              ['Prostate gland', 'Adds fluid to the sperm, making semen; the fluid provides nutrients and helps sperm swim'],
              ['Urethra', 'Tube that carries semen (and, at other times, urine) out through the penis'],
              ['Penis', 'Becomes erect to place semen into the vagina during intercourse']
            ] }
          },
          {
            h: 'Female reproductive system and fertilisation',
            body: 'The female system produces eggs and provides a place for a baby to develop.',
            table: { head: ['Part', 'Function'], rows: [
              ['Ovaries', 'Produce egg cells and the hormone oestrogen; release one egg about once a month (ovulation)'],
              ['Oviducts (fallopian tubes)', 'Carry the egg from the ovary to the uterus; site of fertilisation'],
              ['Uterus', 'Muscular organ where the embryo implants and the fetus develops'],
              ['Cervix', 'Ring of muscle at the lower end of the uterus; holds the fetus in place during pregnancy'],
              ['Vagina', 'Receives the penis and sperm during intercourse; the birth canal']
            ] }
          },
          {
            h: 'Puberty and the menstrual cycle',
            body: '**Fertilisation** is the **fusion of the nuclei** from a male gamete (sperm) and a female gamete (egg cell). It happens in the **oviduct**.\n\nAt **puberty**, sex hormones cause **secondary sexual characteristics** to develop and then regulate them:\n- **Testosterone** (from testes): voice deepens, facial and body hair grows, muscles and penis develop, sperm production starts.\n- **Oestrogen** (from ovaries): breasts develop, hips widen, body hair grows, menstrual cycle starts.\n\n**The menstrual cycle** lasts about 28 days:\n- **Days 1–5**: the thickened **uterus lining breaks down** and is lost through the vagina (**menstruation**, a period).\n- **Days 6–14**: the **uterus lining is repaired and thickens**; meanwhile an egg matures in the **ovary**.\n- **About day 14**: **ovulation**: the ovary **releases an egg** into the oviduct.\n- **Days 15–28**: the lining stays **thick** with a good blood supply, ready for an embryo to implant. If the egg is not fertilised, the lining breaks down and the cycle starts again.'
          },
          {
            h: 'Sperm and egg cells: adaptations and comparison',
            body: '**Sperm adaptations:**\n- **Flagellum** (tail): lashes to make the sperm **swim** towards the egg.\n- **Many mitochondria** in the middle piece: release **energy by aerobic respiration** for swimming.\n- **Acrosome**: contains **enzymes** that **digest the jelly coat** of the egg so the sperm can get in.\n\n**Egg cell adaptations:**\n- **Energy stores** in the cytoplasm: provide energy and nutrients for the early embryo as it divides.\n- **Jelly coat**: **changes at fertilisation** so that **only one sperm** can enter, preventing more sperm from fertilising the egg.',
            sup: true,
            table: { head: ['Feature', 'Sperm', 'Egg cell'], rows: [['Size', 'Very small (head about 5 µm)', 'Much larger (about 100 µm, 0.1 mm)'], ['Structure', 'Head, middle piece with mitochondria, flagellum, acrosome', 'Large cytoplasm with energy stores, jelly coat, no flagellum'], ['Motility', 'Motile: swims using flagellum', 'Not motile: moved along oviduct by cilia and muscle'], ['Numbers', 'Millions produced every day', 'Usually one released per month']] }
          }
        ],
        keyTerms: [
          ['Fertilisation', 'The fusion of the nuclei from a male gamete (sperm) and a female gamete (egg cell).'],
          ['Ovulation', 'The release of an egg cell from an ovary.'],
          ['Menstruation', 'The breakdown and loss of the uterus lining through the vagina.'],
          ['Secondary sexual characteristics', 'Features that develop at puberty under the control of sex hormones, such as breasts or facial hair.'],
          ['Acrosome', 'A structure in the head of a sperm containing enzymes that digest the jelly coat of the egg.'],
          ['Oviduct', 'Tube that carries the egg from the ovary to the uterus; where fertilisation happens.']
        ],
        worked: [
          {
            q: 'Describe the path a sperm cell takes from where it is made to where fertilisation happens. (4 marks)',
            steps: [
              'Sperm are made in the testes.',
              'They travel along the sperm duct, where fluids from the glands (such as the prostate gland) are added to make semen, and out through the urethra.',
              'Semen is placed in the vagina; sperm swim through the cervix and the uterus.',
              'Fertilisation happens in the oviduct, if an egg is there.'
            ],
            answer: 'Testis → sperm duct (glands add fluid) → urethra → vagina → cervix → uterus → oviduct, where fertilisation takes place.'
          }
        ],
        mistakes: [
          'Saying fertilisation happens in the uterus. It happens in the oviduct.',
          'Saying the sperm duct makes sperm. The testes make sperm; the sperm duct carries it.',
          'Saying mitochondria "make energy for the sperm". They release energy by aerobic respiration.'
        ],
        examTips: [
          'For gamete adaptations, always give the feature and explain how it helps: "many mitochondria release energy by respiration for swimming".',
          'For the menstrual cycle, describe changes in both the ovary (egg matures, ovulation) and the uterus lining (breaks down, thickens, maintained).'
        ]
      },
      {
        id: 'B15.5', title: 'Sexually transmitted infections',
        objectives: [
          'Describe a sexually transmitted infection (STI) as an infection that is transmitted through sexual contact',
          'State that human immunodeficiency virus (HIV) is a pathogen that causes an STI',
          'State that HIV infection may lead to AIDS',
          'Describe the methods of transmission of HIV',
          'Explain how the spread of STIs is controlled'
        ],
        supplement: [],
        notes: [
          {
            h: 'STIs and HIV',
            body: 'A **sexually transmitted infection (STI)** is an **infection that is transmitted through sexual contact**.\n\n**HIV** (human immunodeficiency virus) is a **pathogen** that causes an STI. HIV attacks a type of **lymphocyte**, so over time the immune system is weakened.\n\n**HIV infection may lead to AIDS** (acquired immune deficiency syndrome). A person with AIDS has so few working lymphocytes that they can die from infections and cancers that a healthy immune system would control. Antiretroviral drugs can slow down HIV and stop it developing into AIDS, but there is no cure.'
          },
          {
            h: 'How HIV is transmitted',
            body: 'HIV is transmitted in **body fluids**, mainly blood, semen and vaginal fluids:\n\n- **Unprotected sexual intercourse** (vaginal, anal or oral) with an infected person.\n- **Sharing needles** with an infected person, e.g. drug users injecting.\n- **Transfusion of infected blood** (very rare now that blood is screened).\n- **From mother to baby** across the placenta, during birth, or in breast milk.\n\nHIV is **not** passed on by touching, kissing, sharing cups or by insects.'
          },
          {
            h: 'Controlling the spread of STIs',
            body: '- **Using condoms**: a barrier that stops body fluids passing between partners.\n- **Limiting the number of sexual partners** and avoiding sex with people whose infection status is unknown.\n- **Testing and treatment**: people who know they are infected can avoid passing it on; treatment (e.g. antiretrovirals for HIV, antibiotics for bacterial STIs such as gonorrhoea) reduces the chance of transmission.\n- **Contact tracing**: telling partners of an infected person so that they can be tested.\n- **Not sharing needles**; needle exchange schemes.\n- **Screening donated blood**.\n- **Education** about how STIs spread.'
          }
        ],
        keyTerms: [
          ['Sexually transmitted infection (STI)', 'An infection that is transmitted through sexual contact.'],
          ['HIV', 'Human immunodeficiency virus: a pathogen that causes an STI and attacks lymphocytes.'],
          ['AIDS', 'Acquired immune deficiency syndrome: the condition that HIV infection may lead to, in which the immune system fails.']
        ],
        mistakes: [
          'Saying HIV and AIDS are the same. HIV is the virus; AIDS is the condition it may lead to.',
          'Saying antibiotics cure HIV. HIV is a virus; antibiotics do not affect viruses.',
          'Saying condoms prevent STIs by killing the pathogen. They are a physical barrier to body fluids.'
        ],
        examTips: [
          'In "explain how the spread is controlled" answers, say how each method stops transmission, e.g. "condoms act as a barrier, preventing contact with body fluids".'
        ]
      }
    ],
    questions: [
      { sub: 'B15.1', q: 'A gardener grows 50 new strawberry plants from the runners of one plant. Which statement is correct?', options: ['The new plants are genetically identical to the parent', 'The new plants show a lot of genetic variation', 'The new plants were formed by fertilisation', 'The new plants are haploid'], correct: 0, hint: 'Runners are a form of asexual reproduction.', why: 'Runners are asexual reproduction, so all the offspring are genetically identical clones of one parent. No gametes or fertilisation are involved, and the plants have normal diploid cells.' },
      { sub: 'B15.1', q: 'What is a major disadvantage of asexual reproduction for a population in the wild?', options: ['It needs two parents, so it is hard to find a mate', 'It is very slow, so numbers increase only gradually', 'No genetic variation, so a new disease could affect all individuals', 'It wastes energy on producing flowers and attracting pollinators'], correct: 2, hint: 'What happens if all individuals are the same?', why: 'Without variation, if one individual is vulnerable to a disease or change, they all are. Asexual reproduction needs only one parent, is fast, and does not need flowers.', sup: true },
      { sub: 'B15.2', q: 'In humans, how many chromosomes are in the nucleus of a sperm cell and a zygote?', options: ['Sperm 46, zygote 46', 'Sperm 23, zygote 46', 'Sperm 23, zygote 23', 'Sperm 46, zygote 92'], correct: 1, hint: 'Gametes are haploid; the zygote is diploid.', why: 'Gametes are haploid (23 chromosomes); two fuse to give a diploid zygote (46). If gametes had 46, the number would double every generation.', sup: true },
      { sub: 'B15.2', q: 'Lions and tigers can breed in zoos to produce "ligers", which are usually infertile. What does this suggest?', options: ['Lions and tigers are the same species', 'Ligers are a new species', 'Lions and tigers reproduce asexually', 'Lions and tigers are different species'], correct: 3, hint: 'Use the definition of a species.', why: 'A species is a group that can reproduce to produce fertile offspring. Because ligers are infertile, lions and tigers are different species. Ligers cannot form a species if they cannot reproduce.' },
      { sub: 'B15.3', q: 'Which part of a flower receives pollen?', options: ['Anther', 'Ovary', 'Stigma', 'Filament'], correct: 2, hint: 'It is at the top of the carpel.', why: 'The stigma receives pollen. The anther produces pollen, the filament holds up the anther, and the ovary contains ovules.' },
      { sub: 'B15.3', q: 'What is pollination?', options: ['Transfer of pollen grains from an anther to a stigma', 'Fusion of a pollen nucleus with a nucleus in an ovule', 'Growth of a pollen tube down the style', 'Development of an ovule into a seed'], correct: 0, hint: 'It is a transfer, not a fusion.', why: 'Pollination is the transfer of pollen from anther to stigma. Fusion of nuclei is fertilisation, which happens after the pollen tube grows; ovule to seed happens after fertilisation.' },
      { sub: 'B15.3', q: 'Which features are typical of a wind-pollinated flower?', options: ['Large coloured petals and nectar inside the flower', 'Sticky stigmas and anthers held inside the flower', 'Heavy, spiky pollen grains made in small amounts', 'Feathery stigmas and anthers hanging outside the flower'], correct: 3, hint: 'The wind must be able to carry pollen in and out.', why: 'Wind-pollinated flowers have feathery stigmas and dangling anthers outside the flower. Petals, nectar, sticky stigmas and spiky pollen are adaptations for insect pollination.' },
      { sub: 'B15.3', q: 'Seeds are kept in four conditions. Which seeds will germinate?', options: ['Moist, 20 °C, no oxygen, in the light', 'Dry, 20 °C, with oxygen, in the light', 'Moist, 20 °C, with oxygen, in the dark', 'Moist, 2 °C, with oxygen, in the dark'], correct: 2, hint: 'Germination needs water, oxygen and a suitable temperature; light is not required.', why: 'Only this tube has water, oxygen and a suitable temperature; darkness does not stop germination. The others lack oxygen, water or a suitable temperature.' },
      { sub: 'B15.4', q: 'Where does fertilisation normally take place in humans?', options: ['Ovary', 'Uterus', 'Vagina', 'Oviduct'], correct: 3, hint: 'The egg meets sperm on its way to the uterus.', why: 'Fertilisation happens in the oviduct. The ovary releases the egg, the uterus is where the embryo implants, and the vagina receives sperm.' },
      { sub: 'B15.4', q: 'What is the function of the prostate gland?', options: ['To produce millions of sperm cells', 'To add fluid to sperm, making semen', 'To store urine before it is released', 'To produce the hormone testosterone'], correct: 1, hint: 'Semen is more than just sperm.', why: 'The prostate gland adds fluid containing nutrients to sperm to form semen. Testes make sperm and testosterone, and urine is stored in the bladder.' },
      { sub: 'B15.4', q: 'During days 1–5 of the menstrual cycle, what happens?', options: ['The uterus lining breaks down and is lost', 'An egg is released from the ovary', 'The uterus lining thickens', 'The egg is fertilised'], correct: 0, hint: 'This is menstruation.', why: 'Days 1–5 are menstruation: the lining breaks down and is lost. Ovulation is around day 14, the lining thickens on about days 6–14, and fertilisation is not part of the normal cycle timing.' },
      { sub: 'B15.4', q: 'What is the function of the enzymes in the acrosome of a sperm?', options: ['To release energy for swimming', 'To digest the jelly coat of the egg', 'To protect the sperm from acid', 'To form the flagellum'], correct: 1, hint: 'The acrosome is at the tip of the head.', why: 'Acrosome enzymes digest the egg’s jelly coat so the sperm can enter. Energy release is the job of mitochondria; the flagellum is a separate structure.', sup: true },
      { sub: 'B15.4', q: 'Which comparison of human gametes is correct?', options: ['Egg cells are motile and swim to the sperm; sperm are not', 'Sperm are larger than egg cells and contain more cytoplasm', 'Sperm are produced in far greater numbers than egg cells', 'Both have a flagellum that lets them swim'], correct: 2, hint: 'Think about how many are released at a time.', why: 'Millions of sperm are produced daily, while usually one egg is released a month. Eggs are much larger, are not motile, and have no flagellum.', sup: true },
      { sub: 'B15.5', q: 'Which is NOT a way that HIV is transmitted?', options: ['Unprotected sexual intercourse', 'Sharing needles', 'From mother to baby in breast milk', 'Shaking hands'], correct: 3, hint: 'HIV is passed in body fluids.', why: 'HIV is not passed by casual contact such as shaking hands. It is transmitted through sexual fluids, blood (shared needles) and from mother to baby, including breast milk.' },
      { sub: 'B15.5', q: 'How do condoms reduce the spread of STIs?', options: ['They kill viruses such as HIV on contact', 'They act as a barrier preventing contact with body fluids', 'They contain antibiotics that kill the pathogens', 'They make the person immune to the pathogens that cause STIs'], correct: 1, hint: 'Condoms work physically.', why: 'Condoms are a physical barrier that stops body fluids passing between partners. They do not kill viruses, contain antibiotics or give immunity.' },
      { sub: 'B15.1', q: 'What is asexual reproduction?', options: ['Reproduction by fusion of gametes', 'Reproduction involving pollen', 'A process resulting in genetically identical offspring from one parent', 'A process in which two parents are needed'], correct: 2, hint: 'One parent, no gametes.', why: 'Asexual reproduction is a process resulting in the production of genetically identical offspring from one parent. Sexual reproduction involves the fusion of gametes.' },
      { sub: 'B15.2', q: 'What is fertilisation?', options: ['The fusion of the nuclei of a male and a female gamete', 'The transfer of pollen to the stigma', 'The growth of a fetus', 'The release of an egg from the ovary'], correct: 0, hint: 'It makes a zygote.', why: 'Fertilisation is the fusion of the nuclei of two gametes to form a zygote. Transfer of pollen is pollination; release of an egg is ovulation.' },
      { sub: 'B15.3', q: 'What is the function of the anther?', options: ['To receive pollen', 'To attract insects', 'To produce pollen', 'To protect the flower bud'], correct: 2, hint: 'It is part of the stamen.', why: 'The anther produces pollen. The stigma receives pollen, the petals attract insects and the sepals protect the bud.' },
      { sub: 'B15.3', q: 'Which statement about insect-pollinated flowers is correct?', options: ['They have small, dull petals', 'They make large amounts of light, smooth pollen', 'They have feathery stigmas hanging outside the flower', 'They often have large, brightly coloured petals and nectar'], correct: 3, hint: 'They need to attract insects.', why: 'Insect-pollinated flowers have large, brightly coloured, often scented petals and nectar to attract insects. The other features belong to wind-pollinated flowers.' },
      { sub: 'B15.4', q: 'What is the function of the oviduct?', options: ['To make egg cells', 'To carry the egg cell from the ovary towards the uterus; fertilisation happens here', 'To hold the fetus as it grows', 'To make testosterone'], correct: 1, hint: 'It is also called the egg tube.', why: 'The oviduct carries the egg cell from the ovary to the uterus, and it is where fertilisation takes place. Ovaries make eggs and the fetus develops in the uterus.' },
      { sub: 'B15.5', q: 'What causes AIDS?', options: ['HIV, a virus', 'A bacterium', 'A fungus', 'A lack of vitamins'], correct: 0, hint: 'HIV stands for human immunodeficiency virus.', why: 'HIV is a virus; infection may lead to AIDS. It is not caused by bacteria, fungi or poor diet.' },
      { sub: 'B15.1', q: 'Bacteria can divide into two every 20 minutes. What can be said about the new bacteria?', options: ['They are all different, because two parents are involved', 'They are a new species', 'They are gametes, because each has half the DNA', 'They are genetically identical to each other, because this is asexual reproduction'], correct: 3, hint: 'How many parents are there?', why: 'One parent divides to give genetically identical offspring. This is asexual reproduction.' },
      { sub: 'B15.1', q: 'Which of these is an example of asexual reproduction?', options: ['A kitten born from two parents', 'A new potato plant growing from a tuber', 'A bean seed forming after pollination', 'A chick hatching from a fertilised egg'], correct: 1, hint: 'Look for the one with no gametes.', why: 'A potato tuber can grow into a new plant with no gametes and no fertilisation, so the new plant is genetically identical to its parent.' },
      { sub: 'B15.1', q: 'A wild plant grows alone on a small island. Why is asexual reproduction an advantage to it?', options: ['It makes more gametes', 'Its offspring will be different from each other', 'It can reproduce without another plant or a pollinator', 'Its offspring will be better adapted to a new disease'], correct: 2, hint: 'What would the plant need for sexual reproduction?', why: 'Only one parent is needed, so an isolated plant can still produce offspring. The disadvantage is that there is no variation.', sup: true },
      { sub: 'B15.2', q: 'What is a zygote?', options: ['The cell formed when the nuclei of two gametes fuse', 'A male gamete', 'An egg cell that has not been fertilised', 'A ball of cells made by asexual reproduction'], correct: 0, hint: 'It is the first cell of a new organism.', why: 'In fertilisation the nuclei of two gametes fuse. The cell that forms is a zygote.' },
      { sub: 'B15.2', q: 'Why are the offspring of sexual reproduction genetically different from each other?', options: ['Each one receives all the genes of both parents', 'They are made by one parent that divides in two', 'They each grow in a different environment', 'Each one is formed from a different combination of gametes from two parents'], correct: 3, hint: 'Where do the alleles come from?', why: 'Each gamete carries a different mixture of alleles, and two gametes fuse, so each offspring has its own combination.' },
      { sub: 'B15.2', q: 'A horse and a donkey can breed to produce a mule. Mules are infertile. What does this show?', options: ['Horses and donkeys are the same species', 'Horses and donkeys are different species', 'Mules are a new species', 'Mules reproduce asexually'], correct: 1, hint: 'A species can reproduce to produce offspring that are… what?', why: 'Members of the same species can reproduce to produce fertile offspring. Mules are infertile, so horses and donkeys are different species.' },
      { sub: 'B15.2', q: 'A plant species lives where the climate changes from year to year. Why is sexual reproduction an advantage?', options: ['It needs only one parent', 'It is faster than asexual reproduction', 'It produces variation, so some offspring may survive the new conditions', 'All the offspring are adapted to the old conditions'], correct: 2, hint: 'Think about natural selection.', why: 'Sexual reproduction gives genetic variation. If conditions change, some of the offspring are more likely to be adapted and to survive.', sup: true },
      { sub: 'B15.5', q: 'What is the difference between HIV and AIDS?', options: ['HIV is the virus; AIDS is a condition that HIV infection may lead to', 'HIV is caused by a bacterium and AIDS by a virus', 'AIDS is the virus; HIV is the disease', 'They are two names for the same virus'], correct: 0, hint: 'Which one is a pathogen?', why: 'HIV stands for human immunodeficiency virus, a pathogen. If it is not treated, HIV infection may lead to AIDS.' },
      { sub: 'B15.5', q: 'Which method of transmission of HIV does NOT involve sexual contact?', options: ['Shaking hands with an infected person', 'Being bitten by a mosquito', 'Drinking from the same cup', 'Sharing a needle used to inject drugs'], correct: 3, hint: 'HIV is carried in some body fluids, including blood.', why: 'HIV can pass in infected blood, for example on a shared needle. It is not passed by shaking hands, sharing cups or mosquito bites.' },
      { sub: 'B15.5', q: 'Why can antibiotics not be used to cure HIV?', options: ['Antibiotics work only on the skin', 'HIV is a virus, and antibiotics do not affect viruses', 'HIV has a cell wall that antibiotics cannot cross', 'HIV is resistant because it is a bacterium'], correct: 1, hint: 'Link this to the topic on drugs.', why: 'Antibiotics kill bacteria but do not affect viruses.' },
      { sub: 'B15.5', q: 'A mother has HIV. How could it be passed to her baby?', options: ['By sharing the same bed sheets', 'By talking to the baby', 'During pregnancy, birth or breastfeeding', 'In the air when she coughs'], correct: 2, hint: 'Think of contact with the mother’s body fluids.', why: 'HIV can pass from mother to baby in body fluids before or during birth, or in breast milk. Medicines can greatly reduce this risk.' }
    ],
    written: [
      { sub: 'B15.3', q: 'Compare the structure of an insect-pollinated flower with a wind-pollinated flower.', marks: 5, markScheme: ['Insect: large, brightly coloured petals; wind: small / dull / no petals', 'Insect: scent / nectar present; wind: no scent / nectar', 'Insect: anthers inside flower; wind: anthers hang outside on long filaments / loosely attached', 'Insect: sticky stigma inside flower; wind: large feathery stigma outside flower', 'Insect: less pollen / large sticky or spiky grains; wind: large amounts of small, light, smooth pollen'] },
      { sub: 'B15.4', q: 'Explain how a sperm cell is adapted for its function.', marks: 3, markScheme: ['Flagellum (tail) to swim (towards the egg)', 'Many mitochondria to release energy by (aerobic) respiration for swimming', 'Acrosome contains enzymes to digest the jelly coat of the egg (so sperm can enter)'], sup: true },
      { sub: 'B15.3', q: 'Describe an investigation to show that seeds need oxygen to germinate.', marks: 4, markScheme: ['Set up two (or more) tubes with equal numbers of the same seeds on moist cotton wool', 'One tube with no oxygen, e.g. sealed with a chemical that absorbs oxygen / seeds in boiled, cooled water', 'Control with oxygen (air) available', 'Keep both at the same suitable temperature (and same water)', 'Count / compare the number that germinate after a few days: only seeds with oxygen germinate'] },
      { sub: 'B15.1', q: 'Discuss the advantages and disadvantages to a wild plant population of reproducing asexually.', marks: 4, markScheme: ['Advantage: only one parent needed / no pollinator needed', 'Advantage: rapid / many offspring quickly / can colonise an area', 'Advantage: offspring identical to a parent that is well adapted', 'Disadvantage: no genetic variation', 'Disadvantage: whole population may die if environment changes / a disease appears', 'Disadvantage: competition between offspring growing close to parent'], sup: true },
      { sub: 'B15.5', q: 'Describe the methods of transmission of HIV and explain two ways its spread can be controlled.', marks: 5, markScheme: ['Unprotected sexual intercourse', 'Sharing needles / contact with infected blood', 'Mother to baby (across placenta / at birth / in breast milk)', 'Using condoms, which form a barrier to body fluids', 'Not sharing needles / needle exchange / screening blood', 'Testing (and treatment) so infected people know their status / contact tracing'] },
      { sub: 'B15.3', q: 'Describe the events from pollination to the formation of a seed in a flowering plant.', marks: 5, markScheme: ['Pollen is transferred from the anther to the stigma (pollination)', 'A pollen tube grows down the style', 'to the ovule (in the ovary)', 'The male nucleus fuses with the female nucleus in the ovule (fertilisation)', 'The fertilised ovule develops into a seed (and the ovary into a fruit)'] },
      { sub: 'B15.4', q: 'Describe the changes in the ovaries and in the lining of the uterus during one menstrual cycle.', marks: 4, markScheme: ['Days 1–5: the lining of the uterus breaks down and is lost (menstruation)', 'The lining then repairs and thickens', 'An egg cell matures in an ovary', 'Ovulation: the egg is released from the ovary (about day 14)', 'If the egg is not fertilised, the lining breaks down again (at about day 28)'] },
      { sub: 'B15.1', q: 'A plant called Bryophyllum makes tiny new plants along the edges of its leaves. They fall off and grow in the soil.\n(a) Explain why this is asexual reproduction.\n(b) A disease reaches a field that contains only plants grown in this way from one parent. Suggest what may happen and explain why.', marks: 4, markScheme: ['(a) Only one parent / no gametes / no fertilisation', 'Offspring are genetically identical to the parent', '(b) All the plants may be killed by the disease', 'because there is no variation / none has resistance (if one is not resistant, none is)'], model: 'This is asexual reproduction because there is only one parent, with no gametes and no fertilisation, and the new plants are genetically identical to the parent. The disease may kill all of the plants, because there is no genetic variation between them, so if one plant is not resistant then none of them is.', sup: true },
      { sub: 'B15.2', q: '(a) Describe what happens at fertilisation.\n(b) Give two ways in which sexual reproduction differs from asexual reproduction.', marks: 4, markScheme: ['(a) The nuclei of two gametes fuse / the nucleus of a sperm joins with the nucleus of an egg cell', 'to form a zygote', '(b) Sexual reproduction (usually) involves two parents; asexual has one parent', 'Offspring of sexual reproduction are genetically different; asexual offspring are genetically identical'], model: 'At fertilisation the nuclei of two gametes, for example a sperm and an egg cell, fuse to form a zygote. Sexual reproduction usually involves two parents, but asexual reproduction needs only one parent. The offspring of sexual reproduction are genetically different from each other, but the offspring of asexual reproduction are genetically identical.' },
      { sub: 'B15.2', q: 'A body cell of a fruit fly has 8 chromosomes.\n(a) State the number of chromosomes in a gamete of the fruit fly and in a zygote.\n(b) Use the terms haploid and diploid to explain why it is important that gametes have this number.', marks: 4, markScheme: ['(a) Gamete 4 and zygote 8', '(b) Gametes are haploid / have one set of chromosomes', 'When two gametes fuse the zygote is diploid / has two sets', 'so the chromosome number stays the same from generation to generation'], model: 'A gamete has 4 chromosomes and a zygote has 8. Gametes are haploid, so they have a single set of chromosomes. When two gametes fuse at fertilisation, the zygote is diploid with two sets, so the chromosome number stays the same from one generation to the next.', sup: true },
      { sub: 'B15.5', q: 'The table shows the number of new HIV infections each year in a region before and after a health campaign.\n(a) Calculate the percentage decrease in new infections between 2015 and 2023.\n(b) Suggest two things that the campaign could have told people to do to reduce the spread of HIV.', marks: 4, markScheme: ['(a) Decrease = 2000 − 1300 = 700', '700 ÷ 2000 × 100 = 35%', '(b) Use condoms (during sexual intercourse)', 'Do not share needles / get tested / have fewer sexual partners'], model: 'The decrease is 2000 − 1300 = 700. As a percentage, 700 ÷ 2000 × 100 = 35%. The campaign could have told people to use condoms during sexual intercourse, and not to share needles.', table: { head: ['Year', 'New HIV infections'], rows: [['2015', '2000'], ['2019', '1650'], ['2023', '1300']] } }
    ]
  },
  {
    id: 'B16', strand: 'bio', emoji: '🧬',
    title: 'Inheritance',
    subtitle: 'Chromosomes, genes, alleles, mitosis, meiosis and genetic crosses',
    summary: 'Genetic information is carried as genes on chromosomes made of DNA. Cells divide by mitosis for growth and by meiosis to make gametes. Genetic diagrams and Punnett squares let you predict the chances of offspring inheriting a characteristic.',
    subtopics: [
      {
        id: 'B16.1', title: 'Chromosomes and genes',
        objectives: [
          'State that chromosomes are made of DNA, which contains genetic information in the form of genes',
          'Define a gene as a length of DNA that codes for a protein',
          'Define an allele as an alternative form of a gene',
          'Describe the inheritance of sex in humans with reference to XX and XY chromosomes'
        ],
        supplement: [
          'Describe a haploid nucleus as a nucleus containing a single set of chromosomes',
          'Describe a diploid nucleus as a nucleus containing two sets of chromosomes',
          'State that in a diploid cell there is a pair of each type of chromosome and in a human diploid cell there are 23 pairs'
        ],
        notes: [
          {
            h: 'DNA, chromosomes and genes',
            body: 'The nucleus contains thread-like **chromosomes**. **Chromosomes are made of DNA, which contains genetic information in the form of genes.**\n\n- A **gene** is a **length of DNA that codes for a protein**. The protein then affects a characteristic, e.g. an enzyme that makes a pigment.\n- An **allele** is an **alternative form of a gene**. For example, the gene for eye colour has a brown allele and a blue allele.\n\nThink of it as: DNA → chromosome (a long DNA molecule) → gene (a section of it) → allele (a version of that gene).'
          },
          {
            h: 'Inheritance of sex',
            body: 'Humans have one pair of **sex chromosomes**: **XX in females** and **XY in males**.\n\n- Every **egg** carries an **X** chromosome.\n- Half of all **sperm** carry an **X**, and half carry a **Y**.\n- If an X sperm fertilises the egg → **XX (girl)**. If a Y sperm fertilises it → **XY (boy)**.\n\nSo the **father’s sperm determines the sex**, and there is a **50% chance** (1:1 ratio) of a boy or girl at each fertilisation.',
            table: { head: ['Gametes', 'X (sperm)', 'Y (sperm)'], rows: [['X (egg)', 'XX: female', 'XY: male'], ['X (egg)', 'XX: female', 'XY: male']] }
          },
          {
            h: 'Haploid, diploid and chromosome pairs',
            body: '- A **haploid** nucleus contains a **single set of chromosomes**. Human gametes are haploid: **23 chromosomes**.\n- A **diploid** nucleus contains **two sets of chromosomes**: one set from each parent. Human body cells are diploid: **46 chromosomes**.\n- In a diploid cell there is a **pair of each type of chromosome**. In a human diploid cell there are **23 pairs** (22 pairs of non-sex chromosomes plus 1 pair of sex chromosomes).\n\nThe two chromosomes of a pair carry the **same genes** in the same positions, but may carry **different alleles** of those genes.',
            sup: true
          }
        ],
        keyTerms: [
          ['Chromosome', 'A thread-like structure made of DNA, containing genetic information in the form of genes.'],
          ['Gene', 'A length of DNA that codes for a protein.'],
          ['Allele', 'An alternative form of a gene.'],
          ['Haploid nucleus', 'A nucleus containing a single set of chromosomes.'],
          ['Diploid nucleus', 'A nucleus containing two sets of chromosomes.']
        ],
        worked: [
          {
            sup: true, q: 'Explain what is meant by haploid and diploid nuclei, using human cells as examples. (4 marks)',
            steps: [
              'Diploid: a nucleus with two sets of chromosomes. Human body cells have 46 chromosomes in 23 pairs.',
              'Haploid: a nucleus with one set of chromosomes. Human gametes have 23 chromosomes.',
              'At fertilisation two haploid gametes fuse to make a diploid zygote (23 + 23 = 46).'
            ],
            answer: 'A diploid nucleus has two sets of chromosomes (46 in human body cells); a haploid nucleus has one set (23 in human sperm and eggs). Fusion of two haploid gametes restores the diploid number.'
          }
        ],
        mistakes: [
          'Mixing up gene and allele: the gene is for a characteristic (e.g. eye colour); an allele is one version (e.g. blue).',
          'Saying the mother decides the sex of the baby. All eggs carry X; the sperm decides.',
          'Saying human body cells have 23 chromosomes. They have 23 pairs (46).'
        ],
        examTips: [
          'Learn the definitions of gene and allele word for word: they come up in almost every inheritance question.',
          'Show the inheritance of sex as a genetic diagram with parents, gametes and offspring.'
        ]
      },
      {
        id: 'B16.2', title: 'Cell division',
        objectives: [
          'Extended (Supplement) only: Core candidates do not need this subtopic'
        ],
        supplement: [
          'Describe mitosis as nuclear division giving rise to genetically identical cells (details of the stages are not required)',
          'State the role of mitosis in growth, repair of damaged tissues, replacement of cells and asexual reproduction',
          'State that the exact replication of chromosomes occurs before mitosis',
          'State that during mitosis the copies of chromosomes separate, maintaining the chromosome number in each daughter cell',
          'State that meiosis is involved in the production of gametes',
          'Describe meiosis as reduction division in which the chromosome number is halved from diploid to haploid, resulting in genetically different cells (details of the stages are not required)'
        ],
        notes: [
          {
            h: 'Mitosis',
            body: '**Mitosis is nuclear division giving rise to genetically identical cells.**\n\n1. Before mitosis, each chromosome is **copied exactly** (exact replication).\n2. During mitosis, the **copies separate**, one copy going to each new nucleus.\n3. The cell divides into two **daughter cells**, each with the **same number of chromosomes** as the parent cell and **genetically identical** to it.\n\nIn humans, a diploid cell (46) divides by mitosis to give two diploid cells (46 each).\n\n**Roles of mitosis:**\n- **Growth** (more cells).\n- **Repair of damaged tissues** (e.g. healing a cut).\n- **Replacement of cells** (e.g. skin cells, red blood cells).\n- **Asexual reproduction**.',
            sup: true
          },
          {
            h: 'Meiosis',
            body: '**Meiosis is involved in the production of gametes.**\n\nMeiosis is a **reduction division**: the chromosome number is **halved from diploid to haploid**. In humans, a cell with 46 chromosomes produces gametes with 23.\n\nThe cells produced are **genetically different** from each other and from the parent cell, because chromosomes from each pair are shared out in different combinations. This is a source of **genetic variation**.\n\nMeiosis happens in the **testes and ovaries** in humans, and in the **anthers and ovules** of flowering plants.',
            sup: true
          },
          {
            h: 'Mitosis and meiosis compared',
            body: 'Use this table to avoid mixing them up.',
            sup: true,
            table: { head: ['Feature', 'Mitosis', 'Meiosis'], rows: [['Purpose', 'Growth, repair, replacement, asexual reproduction', 'Production of gametes'], ['Chromosome number in new cells', 'Same as parent (diploid → diploid)', 'Halved (diploid → haploid)'], ['Genetically identical?', 'Yes', 'No: genetically different'], ['Human example', '46 → 46', '46 → 23'], ['Where in humans', 'All over the body', 'Testes and ovaries only']] }
          }
        ],
        keyTerms: [
          ['Mitosis', 'Nuclear division giving rise to genetically identical cells.'],
          ['Meiosis', 'Reduction division in which the chromosome number is halved from diploid to haploid, resulting in genetically different cells.'],
          ['Replication', 'The exact copying of chromosomes (DNA) before cell division.'],
          ['Daughter cells', 'The new cells produced when a cell divides.']
        ],
        worked: [
          {
            sup: true, q: 'A cell from a dog’s skin has 78 chromosomes. How many chromosomes are in (a) a cell made by mitosis from it and (b) a dog sperm cell? Explain. (3 marks)',
            steps: [
              'Mitosis produces genetically identical cells with the same number of chromosomes: 78.',
              'Sperm are made by meiosis, which halves the chromosome number: 78 ÷ 2 = 39.',
              'This is so that fertilisation (39 + 39) restores 78.'
            ],
            answer: '(a) 78, because mitosis keeps the chromosome number; (b) 39, because meiosis halves it.'
          }
        ],
        mistakes: [
          'Writing "meitosis" or mixing up the names: miTosis makes Two identical cells; meiosis makes gametes.',
          'Saying meiosis produces identical cells. It produces genetically different cells.',
          'Saying chromosomes are copied during mitosis. They are copied before mitosis; during mitosis the copies separate.'
        ],
        examTips: [
          'When asked to explain why gametes must be haploid, say that fertilisation joins two gametes, so the zygote is diploid and the chromosome number stays constant each generation.'
        ]
      },
      {
        id: 'B16.3', title: 'Monohybrid inheritance',
        objectives: [
          'Describe inheritance as the transmission of genetic information from generation to generation',
          'Describe genotype as the genetic make-up of an organism in terms of the alleles present, and phenotype as the observable features of an organism',
          'Describe homozygous as having two identical alleles of a particular gene, and state that two identical homozygous individuals that breed together will be pure-breeding',
          'Describe heterozygous as having two different alleles of a particular gene, and state that a heterozygous individual will not be pure-breeding',
          'Describe a dominant allele as an allele that is expressed if it is present in the genotype, and a recessive allele as one only expressed when there is no dominant allele present',
          'Interpret pedigree diagrams for the inheritance of a given characteristic',
          'Use genetic diagrams to predict the results of monohybrid crosses and calculate phenotypic ratios (1:1 and 3:1)',
          'Use Punnett squares in crosses which result in more than one genotype to work out and show the possible different genotypes'
        ],
        supplement: [],
        notes: [
          {
            h: 'The language of genetics',
            body: '**Inheritance** is the transmission of genetic information from generation to generation.\n\n- **Genotype**: the genetic make-up of an organism in terms of the alleles present, e.g. **Tt**.\n- **Phenotype**: the observable features of an organism, e.g. **tall**.\n- **Homozygous**: two **identical** alleles of a gene, e.g. **TT** or **tt**. Two identical homozygous individuals that breed together are **pure-breeding**: all offspring have the same genotype and phenotype as the parents.\n- **Heterozygous**: two **different** alleles of a gene, e.g. **Tt**. A heterozygous individual is **not pure-breeding**.\n- **Dominant allele**: expressed if it is present in the genotype. Written as a capital letter (T).\n- **Recessive allele**: only expressed when there is **no dominant allele** present. Written as the lower-case letter (t). A recessive phenotype must be homozygous recessive (tt).',
            table: { head: ['Genotype', 'Description', 'Phenotype (T = tall, t = short)'], rows: [['TT', 'Homozygous dominant', 'Tall'], ['Tt', 'Heterozygous', 'Tall'], ['tt', 'Homozygous recessive', 'Short']] }
          },
          {
            h: 'Setting out a genetic diagram',
            body: 'Always use the same layout:\n\n1. **Key**: state what each letter means, e.g. B = black fur (dominant), b = white fur.\n2. **Parental phenotypes**: black × white.\n3. **Parental genotypes**: Bb × bb.\n4. **Gametes**: circle them: (B) (b) × (b) (b).\n5. **Punnett square** showing fertilisation.\n6. **Offspring genotypes**: Bb, bb.\n7. **Offspring phenotypes** and **ratio**: 1 black : 1 white.\n\nA **Punnett square** shows all the possible combinations of gametes. Each box has an equal chance.',
            table: { head: ['Gametes', 'b', 'b'], rows: [['B', 'Bb (black)', 'Bb (black)'], ['b', 'bb (white)', 'bb (white)']] }
          },
          {
            h: 'The two key ratios',
            body: '- **Tt × Tt** (two heterozygotes) gives genotypes **TT : Tt : tt in a 1 : 2 : 1 ratio**, and phenotypes **3 dominant : 1 recessive** (**3:1**). The probability of a recessive offspring is 1 in 4 (25%).\n- **Tt × tt** (heterozygote × homozygous recessive) gives **1 Tt : 1 tt**, so **1 dominant : 1 recessive** (**1:1**). Probability of recessive = 50%.\n\nOther crosses: TT × tt gives all Tt (all dominant); TT × anything gives all dominant phenotypes.\n\nRatios are **predictions** (probabilities). With small numbers of offspring, actual results often differ because fertilisation is random.'
          },
          {
            h: 'Pedigree diagrams',
            body: 'A **pedigree diagram** (family tree) shows how a characteristic is inherited in a family. Usually squares are males, circles are females, and shaded symbols show people with the characteristic.\n\nHow to work out genotypes:\n- If **two parents without** the characteristic have a **child with** it, the characteristic is **recessive**, and **both parents must be heterozygous** (carriers).\n- Anyone showing the **recessive** phenotype must be **homozygous recessive** (e.g. tt).\n- If a person with the dominant phenotype has a child with the recessive phenotype, that person must be **heterozygous**.\n- If you cannot tell between TT and Tt, write **TT or Tt**.'
          }
        ],
        keyTerms: [
          ['Inheritance', 'The transmission of genetic information from generation to generation.'],
          ['Genotype', 'The genetic make-up of an organism in terms of the alleles present.'],
          ['Phenotype', 'The observable features of an organism.'],
          ['Homozygous', 'Having two identical alleles of a particular gene.'],
          ['Heterozygous', 'Having two different alleles of a particular gene.'],
          ['Dominant allele', 'An allele that is expressed if it is present in the genotype.'],
          ['Recessive allele', 'An allele that is only expressed when there is no dominant allele of the gene present in the genotype.'],
          ['Pure-breeding', 'Producing offspring with the same genotype and phenotype as the parents when bred with an identical homozygous individual.']
        ],
        worked: [
          {
            q: 'In pea plants, purple flowers (P) are dominant to white (p). Two heterozygous plants are crossed and produce 240 seeds. Predict how many will grow into white-flowered plants.',
            steps: [
              'Parental genotypes: Pp × Pp.',
              'Gametes: (P) (p) from each parent.',
              'Punnett square offspring: PP, Pp, Pp, pp.',
              'Phenotypes: 3 purple : 1 white, so 1/4 are white.',
              '240 × 1/4 = 60.'
            ],
            answer: 'About 60 white-flowered plants (3:1 ratio)'
          },
          {
            q: 'A black rabbit could be BB or Bb. Black (B) is dominant to white (b). Explain how a test cross could find its genotype.',
            steps: [
              'Cross the black rabbit with a white rabbit (bb), which can only give b gametes.',
              'If the black rabbit is BB: all gametes are B, so all offspring are Bb (black).',
              'If the black rabbit is Bb: half the gametes are b, so about half the offspring are bb (white).',
              'So if any white offspring appear, the black parent must be Bb.'
            ],
            answer: 'Cross with a white (bb) rabbit: all black offspring suggests BB; a 1:1 ratio of black to white shows Bb.'
          },
          { q: 'In a family tree, two parents without a disorder have three children. One child has the disorder. Let D be the normal allele and d the allele for the disorder. Find the genotypes of both parents and the probability that their next child has the disorder.', steps: ['The parents do not have the disorder but their child does, so the allele for the disorder is recessive and was hidden in both parents.', 'The affected child must be dd, with one d from each parent. So both parents are Dd.', 'Cross Dd × Dd: the offspring are DD, Dd, Dd and dd.', 'One out of four is dd.'], answer: 'Both parents are Dd. The probability is 1 in 4 (0.25 or 25%).' }
        ],
        mistakes: [
          'Using different letters for the two alleles (e.g. B and w). Use one letter: capital for dominant, lower case for recessive.',
          'Forgetting to show gametes separately in a genetic diagram; this step often carries a mark.',
          'Saying a 3:1 ratio means exactly 3 of 4 children will have the dominant phenotype. It is a probability for each child.',
          'Saying dominant alleles are "stronger" or more common. Dominant just means expressed when present.'
        ],
        examTips: [
          'Choose letters whose capital and lower case look different (e.g. B/b, not S/s or C/c), and always give a key.',
          'For pedigrees, explain your reasoning with evidence from named individuals, e.g. "3 and 4 are unaffected but their child 8 is affected, so the allele is recessive".'
        ]
      }
    ],
    questions: [
      { sub: 'B16.1', q: 'What is a gene?', options: ['An alternative form of an allele', 'A length of DNA that codes for a protein', 'A whole chromosome', 'A pair of chromosomes'], correct: 1, hint: 'Genes are sections of DNA.', why: 'A gene is a length of DNA that codes for a protein. An allele is an alternative form of a gene (not the other way round), and a chromosome contains many genes.' },
      { sub: 'B16.1', q: 'What is the probability that a couple’s next child will be a boy?', options: ['25%', '75%', '50%', '100%'], correct: 2, hint: 'Half the sperm carry X and half carry Y.', why: 'All eggs carry X; half of sperm carry Y, so there is a 50% chance of XY (boy) at each fertilisation, regardless of earlier children.' },
      { sub: 'B16.1', q: 'How many chromosomes are in a human diploid body cell?', options: ['46 in 23 pairs', '23 in 23 pairs', '23', '92'], correct: 0, hint: 'Diploid means two sets.', why: 'Human diploid cells have 23 pairs, so 46 chromosomes. 23 is the haploid number in gametes, and 92 would be four sets.', sup: true },
      { sub: 'B16.1', q: 'Which term describes an alternative form of a gene?', options: ['Chromosome', 'Genotype', 'Phenotype', 'Allele'], correct: 3, hint: 'For example, the blue form of the eye colour gene.', why: 'An allele is an alternative form of a gene. A chromosome is a structure of DNA, genotype is the alleles an organism has, and phenotype is its observable features.' },
      { sub: 'B16.2', q: 'Which is a role of mitosis?', options: ['Producing gametes', 'Halving the chromosome number', 'Repair of damaged tissues', 'Producing genetic variation'], correct: 2, hint: 'Mitosis makes identical cells.', why: 'Mitosis produces identical cells for growth, repair, replacement and asexual reproduction. Producing gametes, halving the chromosome number and generating variation are features of meiosis.', sup: true },
      { sub: 'B16.2', q: 'A cell with 24 chromosomes divides by meiosis. How many chromosomes will each daughter cell have?', options: ['48', '24', '6', '12'], correct: 3, hint: 'Meiosis is a reduction division.', why: 'Meiosis halves the chromosome number, so 24 → 12. Mitosis would keep 24, and 48 or 6 come from doubling or quartering.', sup: true },
      { sub: 'B16.2', q: 'What happens to chromosomes just before mitosis?', options: ['They are copied exactly', 'Their number is halved', 'They swap alleles with other cells', 'They are broken down'], correct: 0, hint: 'Each daughter cell needs a complete set.', why: 'Chromosomes are replicated exactly before mitosis so that, when the copies separate, each daughter cell gets a full identical set. Halving happens in meiosis.', sup: true },
      { sub: 'B16.3', q: 'Two heterozygous tall plants (Tt) are crossed. What is the expected ratio of tall to short offspring?', options: ['1 : 1', '3 : 1', '1 : 2 : 1', 'All tall'], correct: 1, hint: 'Draw a Punnett square: TT, Tt, Tt, tt.', why: 'Tt × Tt gives TT, Tt, Tt, tt: three tall and one short, 3:1. 1:2:1 is the genotype ratio, not the phenotype ratio. 1:1 comes from Tt × tt.' },
      { sub: 'B16.3', q: 'What is meant by phenotype?', options: ['The genetic make-up of an organism', 'An alternative form of a gene', 'The observable features of an organism', 'Having two identical alleles'], correct: 2, hint: 'What can you see?', why: 'Phenotype is the observable features. Genetic make-up is genotype, an alternative form of a gene is an allele, and two identical alleles is homozygous.' },
      { sub: 'B16.3', q: 'A heterozygous black mouse (Bb) is crossed with a white mouse (bb). What percentage of offspring are expected to be white?', options: ['0%', '25%', '75%', '50%'], correct: 3, hint: 'One parent can only give b.', why: 'Bb × bb gives Bb and bb in equal numbers: 50% white. 25% is the recessive proportion from Bb × Bb, and 0% would come from BB × bb.' },
      { sub: 'B16.3', q: 'Two parents without a disorder have a child with the disorder. What does this show?', options: ['The disorder is caused by a recessive allele and both parents are heterozygous', 'The disorder is caused by a dominant allele', 'Both parents are homozygous recessive', 'The child has a different genotype from both parents because of meiosis only'], correct: 0, hint: 'The child must have received an allele from each parent.', why: 'The child must be homozygous recessive, so each parent carried one recessive allele while showing the dominant phenotype: both heterozygous. A dominant allele would show in at least one parent, and homozygous recessive parents would have the disorder.' },
      { sub: 'B16.3', q: 'Why is a heterozygous individual not pure-breeding?', options: ['It has two identical alleles of the gene, so all its gametes are the same', 'It can pass on either of two different alleles, so offspring can differ', 'It cannot reproduce, so it produces no offspring at all', 'Its alleles are always recessive, so the dominant phenotype never shows'], correct: 1, hint: 'Think about its gametes.', why: 'A heterozygote (e.g. Tt) produces gametes with T or t, so its offspring can have different genotypes and phenotypes. Having two identical alleles is homozygous; heterozygotes can reproduce normally.' },
      { sub: 'B16.1', q: 'What is a chromosome made of?', options: ['DNA containing genes', 'Protein only', 'Glucose molecules', 'Fatty acids'], correct: 0, hint: 'It carries genetic information.', why: 'A chromosome is a thread-like structure of DNA, carrying genetic information in the form of genes.' },
      { sub: 'B16.1', q: 'Which pair of sex chromosomes does a human male have?', options: ['XX', 'XY', 'YY', 'XO'], correct: 1, hint: 'The Y chromosome determines maleness.', why: 'Males are XY and females are XX. Sperm carry either X or Y; eggs always carry X.' },
      { sub: 'B16.2', q: 'Which type of cell division produces gametes?', options: ['Mitosis', 'Binary fission', 'Meiosis', 'Fertilisation'], correct: 2, hint: 'Gametes have half the chromosome number.', why: 'Meiosis is a reduction division that produces genetically different haploid gametes. Mitosis gives genetically identical diploid cells.', sup: true },
      { sub: 'B16.2', q: 'Which process uses mitosis?', options: ['Making sperm', 'Making eggs', 'Making pollen', 'Repairing damaged skin'], correct: 3, hint: 'Identical cells are needed.', why: 'Mitosis produces genetically identical cells for growth, repair of damaged tissues, replacement of cells and asexual reproduction. Gametes are made by meiosis.', sup: true },
      { sub: 'B16.3', q: 'Two plants with genotypes RR and rr are crossed. What are the genotypes of the offspring?', options: ['All homozygous dominant (RR)', 'All homozygous recessive (rr)', 'Half RR and half rr', 'All heterozygous (Rr)'], correct: 3, hint: 'Each parent gives one allele.', why: 'All gametes from RR carry R and all from rr carry r, so every offspring is Rr.' },
      { sub: 'B16.3', q: 'A test cross is used to find out whether a black guinea pig is BB or Bb. Which guinea pig should it be crossed with?', options: ['A white guinea pig (bb)', 'A homozygous black guinea pig (BB)', 'A heterozygous black guinea pig (Bb)', 'Any black guinea pig'], correct: 0, hint: 'Use the homozygous recessive.', why: 'Crossing with a homozygous recessive (bb) shows the alleles of the unknown parent: if any offspring are white (bb), the black parent must be Bb.', sup: true },
      { sub: 'B16.2', q: 'A skin cell of an animal has 40 chromosomes. It divides once by mitosis. What is produced?', options: ['Two cells, each with 40 chromosomes', 'Four cells, each with 40 chromosomes', 'Four cells, each with 20 chromosomes', 'Two cells, each with 20 chromosomes'], correct: 0, hint: 'Mitosis keeps the chromosome number the same.', why: 'Chromosomes are copied before mitosis and the copies separate, so each of the two new cells has the full 40 chromosomes.', sup: true },
      { sub: 'B16.2', q: 'Why is meiosis called a reduction division?', options: ['Some genes are lost for ever', 'The cells become smaller each time', 'Fewer cells are made than in mitosis', 'The chromosome number is halved'], correct: 3, hint: 'Diploid to… what?', why: 'In meiosis the chromosome number is halved, from diploid to haploid.', sup: true }
    ],
    written: [
      { sub: 'B16.3', q: 'In cats, the allele for short hair (H) is dominant to the allele for long hair (h). A heterozygous short-haired cat is crossed with a long-haired cat. Draw a genetic diagram to show the expected genotypes and phenotypes of the kittens, and state the ratio.', marks: 5, markScheme: ['Parental genotypes Hh × hh', 'Gametes (H) (h) and (h) (h)', 'Correct Punnett square / offspring genotypes Hh and hh', 'Phenotypes: Hh short hair; hh long hair', 'Ratio 1 short : 1 long (accept 50% / 1:1)'] },
      { sub: 'B16.2', q: 'Compare mitosis and meiosis.', marks: 4, markScheme: ['Mitosis gives genetically identical cells; meiosis gives genetically different cells', 'Mitosis keeps the chromosome number the same (diploid to diploid); meiosis halves it (diploid to haploid)', 'Mitosis for growth / repair / replacement / asexual reproduction; meiosis for producing gametes', 'Both are types of nuclear / cell division / both involve replication of chromosomes first'], sup: true },
      { sub: 'B16.1', q: 'Use a genetic diagram to explain why the numbers of boys and girls born are approximately equal.', marks: 4, markScheme: ['Mother XX, father XY', 'All eggs carry X; sperm carry X or Y (in equal numbers)', 'Diagram showing offspring XX, XX, XY, XY', 'So 50% chance of XX (female) and 50% XY (male) / 1:1 ratio'] },
      { sub: 'B16.3', q: 'Explain what is meant by the terms homozygous and recessive allele, using the example of an allele t for short stem in pea plants.', marks: 3, markScheme: ['Homozygous: two identical alleles of a (particular) gene', 'e.g. TT or tt', 'Recessive allele: only expressed when no dominant allele is present / in tt only short phenotype appears'] },
      { sub: 'B16.3', q: 'In pea plants the allele for round seeds (R) is dominant to the allele for wrinkled seeds (r). Two heterozygous plants are crossed. Use a genetic diagram to show the expected ratio of offspring.', marks: 4, markScheme: ['Parental genotypes Rr × Rr', 'Gametes R and r from each parent', 'Offspring genotypes RR, Rr, Rr, rr (shown in a Punnett square)', 'Ratio 3 round : 1 wrinkled'] },
      { sub: 'B16.2', q: 'Explain why mitosis is used for growth but meiosis is used to produce gametes.', marks: 4, markScheme: ['Mitosis produces genetically identical cells', 'with the same / diploid chromosome number, needed for body cells to work the same way', 'Meiosis halves the chromosome number / produces haploid cells', 'so fertilisation restores the diploid number / gametes are genetically different, giving variation'], sup: true },
      { sub: 'B16.1', q: 'Chromosomes, genes and alleles are all found in the nucleus of a cell.\n(a) Explain the difference between a gene and an allele.\n(b) State the number of chromosomes in a human sperm cell and in a human skin cell.\n(c) Use the terms haploid and diploid to describe these two cells.', marks: 5, markScheme: ['(a) A gene is a length of DNA that codes for a protein', 'An allele is an alternative form of a gene / a different version of a gene', '(b) Sperm cell 23 chromosomes', 'Skin cell 46 chromosomes / 23 pairs', '(c) The sperm cell is haploid and the skin cell is diploid'], model: 'A gene is a length of DNA that codes for a protein. An allele is an alternative form of a gene. A sperm cell has 23 chromosomes and a skin cell has 46 chromosomes. The sperm cell is haploid because it has one set of chromosomes, and the skin cell is diploid because it has two sets.', sup: true },
      { sub: 'B16.3', q: 'In humans, the allele for having freckles (F) is dominant to the allele for having no freckles (f). A man with freckles and a woman without freckles have a child without freckles.\n(a) State the genotype of the man and explain how you know.\n(b) Use a genetic diagram to find the probability that their next child will have freckles.', marks: 5, markScheme: ['(a) The man is Ff', 'because the child is ff and must have received an f allele from him', '(b) Gametes: F and f from the man, f from the woman', 'Offspring genotypes Ff and ff (1:1)', 'Probability of freckles is 0.5 / 50% / 1 in 2'], model: 'The man is Ff. The child has no freckles so is ff, and must have received one f allele from the man. The man’s gametes are F and f, and all of the woman’s gametes are f. The offspring genotypes are Ff and ff in a 1:1 ratio, so the probability that the next child has freckles is 0.5 (50%).' }
    ]
  },
  {
    id: 'B17', strand: 'bio', emoji: '🦋',
    title: 'Variation and selection',
    subtitle: 'Continuous and discontinuous variation, mutation, natural and artificial selection',
    summary: 'Individuals of the same species differ from each other. Some of these differences come from new alleles made by mutation. Nature selects the individuals best suited to their environment, and humans select the plants and animals with the features they want.',
    subtopics: [
      {
        id: 'B17.1', title: 'Variation',
        objectives: [
          'Describe variation as differences between individuals of the same species',
          'State that continuous variation results in a range of phenotypes between two extremes, e.g. body length',
          'State that discontinuous variation results in a limited number of phenotypes with no intermediates, e.g. ABO blood groups',
          'Describe mutation as a genetic change',
          'State that mutation is the way in which new alleles are formed'
        ],
        supplement: [],
        notes: [
          {
            h: 'Two kinds of variation',
            body: '**Variation** is the **differences between individuals of the same species**.\n\n**Continuous variation** results in a **range of phenotypes between two extremes**. Examples: **body length**, height, body mass, leaf length. Any value within the range is possible. It is usually caused by **many genes** together with the **environment** (e.g. diet affects height).\n\n**Discontinuous variation** results in a **limited number of phenotypes with no intermediates**. Examples: **ABO blood groups** (A, B, AB or O), the ability to roll your tongue, flower colour in some plants. It is usually caused by **genes alone**, often a single gene.',
            table: { head: ['Feature', 'Continuous', 'Discontinuous'], rows: [['Phenotypes', 'Range between two extremes', 'Limited number, no intermediates'], ['Example', 'Body length, height, mass', 'ABO blood group'], ['Usual cause', 'Many genes + environment', 'Genes only (often one gene)'], ['Graph', 'Histogram; often a bell-shaped curve', 'Bar chart with separate bars']] }
          },
          {
            h: 'Plotting variation',
            body: '- For **continuous** data, group the values into **classes** (e.g. 150–154 cm, 155–159 cm) and draw a **histogram** with touching bars. Many characteristics give a **bell-shaped** (normal) distribution: most individuals are near the middle, few at the extremes.\n- For **discontinuous** data, draw a **bar chart** with **gaps** between the bars, one bar per category.\n\nIn an exam, if a question asks you to classify variation, look at whether the data can take any value in a range (continuous) or fall into separate categories (discontinuous).'
          },
          {
            h: 'Mutation',
            body: 'A **mutation** is a **genetic change**: a change in the DNA of a gene or in the structure or number of chromosomes.\n\n**Mutation is the way in which new alleles are formed.** Without mutation there would be no new alleles, and all variation would come from reshuffling existing alleles.\n\nMost mutations have no effect or are harmful, but very occasionally a mutation gives an advantage, e.g. antibiotic resistance in bacteria. Mutations happen at random, but their rate is increased by **ionising radiation** (e.g. X-rays, gamma rays, UV) and some **chemicals** (e.g. chemicals in tobacco smoke).'
          }
        ],
        keyTerms: [
          ['Variation', 'Differences between individuals of the same species.'],
          ['Continuous variation', 'Variation resulting in a range of phenotypes between two extremes, e.g. body length.'],
          ['Discontinuous variation', 'Variation resulting in a limited number of phenotypes with no intermediates, e.g. ABO blood groups.'],
          ['Mutation', 'A genetic change.']
        ],
        worked: [
          {
            q: 'Explain why identical twins raised apart may have different body masses but always have the same blood group. (3 marks)',
            steps: [
              'Identical twins have the same genes (they come from one zygote).',
              'Blood group is controlled by genes only, so it is the same.',
              'Body mass is affected by genes and by the environment, such as diet and exercise, which differ when the twins are raised apart.'
            ],
            answer: 'The twins have identical genes. Blood group depends only on genes so it is the same; body mass also depends on the environment (diet, exercise), so it can differ.'
          }
        ],
        mistakes: [
          'Describing differences between species (e.g. a cat and a dog) as variation. Variation is within one species.',
          'Calling height discontinuous because measurements are rounded. Height can take any value in a range, so it is continuous.',
          'Saying all mutations are harmful. Most are neutral, some harmful, a few beneficial.'
        ],
        examTips: [
          'Give the exact example the syllabus uses: body length for continuous, ABO blood groups for discontinuous.',
          'Say "mutation is the way in which new alleles are formed" word for word when asked about the source of new alleles.'
        ]
      },
      {
        id: 'B17.2', title: 'Selection',
        objectives: [
          'Describe natural selection with reference to genetic variation within populations, production of many offspring, struggle for survival including competition for resources, a greater chance of reproduction by individuals better adapted to the environment, and these individuals passing on their alleles to the next generation',
          'Describe selective breeding with reference to selection by humans of individuals with desirable features, crossing these individuals to produce the next generation, and selection of offspring showing the desirable features',
          'Outline how selective breeding by artificial selection is carried out over many generations to improve crop plants and domesticated animals, and apply this to given contexts'
        ],
        supplement: [
          'Describe the development of strains of antibiotic-resistant bacteria as an example of natural selection'
        ],
        notes: [
          {
            h: 'Natural selection step by step',
            body: 'Natural selection explains how populations change over time. Learn the five points in order:\n\n1. **Genetic variation within populations**: individuals have different alleles, so they differ in features.\n2. **Production of many offspring**: organisms produce more offspring than the environment can support.\n3. **Struggle for survival**, including **competition for resources** such as food, water, mates and space; there are also predators and diseases.\n4. **A greater chance of reproduction by individuals that are better adapted** to the environment than others. They are more likely to survive long enough to breed.\n5. **These individuals pass on their alleles to the next generation**.\n\nOver many generations, the alleles for the advantageous features become **more common** in the population.\n\nExample: in a snowy habitat, hares with paler fur are less visible to predators, so they survive and breed more; alleles for pale fur become more common.'
          },
          {
            h: 'Antibiotic-resistant bacteria',
            body: 'Antibiotic resistance is natural selection happening fast enough to watch, because bacteria reproduce very quickly.\n\n1. In a population of bacteria, a random **mutation** produces a bacterium with an allele for **resistance** to an antibiotic (variation).\n2. When the antibiotic is used, **non-resistant bacteria are killed**.\n3. The **resistant bacteria survive** (they are better adapted to an environment containing the antibiotic) and have no competition.\n4. They **reproduce**, passing on the **resistance allele**.\n5. The population becomes mostly **resistant**: a resistant **strain** has developed (e.g. MRSA).\n\nThis is why antibiotics should only be used when essential.',
            sup: true
          },
          {
            h: 'Selective breeding (artificial selection)',
            body: 'In **selective breeding**, **humans** choose which individuals breed, instead of the environment:\n\n1. **Select** individuals with the **desirable features** (e.g. cows with high milk yield).\n2. **Cross** these individuals to produce the next generation.\n3. **Select offspring** showing the desirable features, and breed those.\n4. **Repeat over many generations** until the feature is reliably present.\n\n**Examples:**\n- **Crop plants**: higher yield, disease resistance, drought tolerance, shorter stems, better taste.\n- **Domesticated animals**: more milk or meat, wool quality, calm temperament, faster racehorses.\n\nAll the varieties of cabbage, broccoli, cauliflower and kale were bred from one wild cabbage plant this way.',
            table: { head: ['Feature', 'Natural selection', 'Selective breeding'], rows: [['Who selects?', 'The environment', 'Humans'], ['Features selected', 'Those that help survival and reproduction', 'Those useful or desirable to humans'], ['Speed', 'Usually slow', 'Faster'], ['Effect on variation', 'Maintains some variation', 'Often reduces variation in the breed']] }
          }
        ],
        keyTerms: [
          ['Natural selection', 'The process by which individuals better adapted to their environment are more likely to survive and reproduce, passing on their alleles.'],
          ['Selective breeding', 'Humans selecting individuals with desirable features to breed, over many generations.'],
          ['Adaptation', 'A feature that helps an organism to survive and reproduce in its environment.'],
          ['Competition', 'A struggle between organisms for the same limited resources, such as food, water or space.']
        ],
        worked: [
          {
            q: 'Explain how natural selection could make the average fur of a population of mice in a cold area thicker over many generations. (5 marks)',
            steps: [
              'Variation: mice in the population have fur of different thickness, because of different alleles.',
              'More offspring are produced than can survive, so there is a struggle for survival (competition, cold).',
              'Mice with thicker fur lose less heat, so they are more likely to survive.',
              'The survivors reproduce and pass on the alleles for thick fur to their offspring.',
              'Over many generations, the alleles for thick fur become more common in the population.'
            ],
            answer: 'Variation in fur thickness → struggle to survive the cold → thick-furred mice survive and reproduce → pass on their alleles → over many generations thicker fur becomes common.'
          }
        ],
        mistakes: [
          'Saying organisms change "because they need to" or "to adapt". Variation already exists; the environment selects it.',
          'Saying individuals evolve during their lifetime. Populations change over generations.',
          'Saying bacteria become resistant because they "get used to" the antibiotic. Resistance comes from mutation and selection.'
        ],
        examTips: [
          'Natural selection answers score by including the key words: variation, competition, survive, reproduce, pass on alleles, over many generations.',
          'In selective breeding context questions, name the actual desirable feature from the question and say "repeat over many generations".'
        ]
      }
    ],
    questions: [
      { sub: 'B17.1', q: 'Which is an example of discontinuous variation?', options: ['Human height', 'ABO blood group', 'Body mass', 'Leaf length'], correct: 1, hint: 'Look for a limited number of categories with no in-betweens.', why: 'ABO blood group has four categories with no intermediates. Height, mass and leaf length can take any value in a range, so they are continuous.' },
      { sub: 'B17.1', q: 'What is the way in which new alleles are formed?', options: ['Mutation', 'Meiosis', 'Fertilisation', 'Selective breeding'], correct: 0, hint: 'It is a genetic change.', why: 'Mutation is the way new alleles are formed. Meiosis and fertilisation reshuffle existing alleles, and selective breeding chooses among existing alleles.' },
      { sub: 'B17.1', q: 'Which graph is best for showing the lengths of 100 fish?', options: ['A pie chart', 'A bar chart with gaps between bars', 'A histogram with touching bars', 'A line graph against time'], correct: 2, hint: 'Length is continuous data.', why: 'Length is continuous, so it is grouped into classes and shown as a histogram with touching bars. Bar charts with gaps are for discontinuous categories.' },
      { sub: 'B17.1', q: 'What is variation?', options: ['Differences between different species', 'Changes in an organism during its lifetime', 'A change in DNA', 'Differences between individuals of the same species'], correct: 3, hint: 'The definition refers to one species.', why: 'Variation is differences between individuals of the same species. Differences between species are not variation, a change in DNA is a mutation, and changes in one lifetime are not what the term means.' },
      { sub: 'B17.2', q: 'In natural selection, which individuals are most likely to pass on their alleles?', options: ['The largest individuals', 'Those better adapted to their environment', 'The oldest individuals', 'Those that produce the fewest offspring'], correct: 1, hint: 'Survival depends on the environment.', why: 'Individuals better adapted to their environment are more likely to survive and reproduce. Being largest or oldest only helps if it is an adaptation to that environment.' },
      { sub: 'B17.2', q: 'Which statement explains why there is a struggle for survival?', options: ['Organisms produce more offspring than the environment can support', 'All individuals are identical, so they need exactly the same resources', 'Organisms only produce one offspring each, so every one must survive', 'Mutations always happen when organisms reproduce'], correct: 0, hint: 'Think about the number of offspring compared with resources.', why: 'Organisms produce many offspring, but resources are limited, so they compete and not all survive. Individuals are not identical, many organisms produce lots of offspring, and mutation is not the cause of competition.' },
      { sub: 'B17.2', q: 'A farmer wants a herd of cows that produce more milk. What should she do?', options: ['Breed cows at random and hope that milk yield increases over many generations', 'Give the cows antibiotics so that their offspring inherit a higher milk yield', 'Select the highest-yielding cows, breed them, select the best offspring, and repeat for many generations', 'Breed only from the oldest cows in the herd, and repeat this for many generations'], correct: 2, hint: 'Selective breeding takes many generations.', why: 'Selective breeding means repeatedly choosing and crossing the individuals with the desired feature over many generations. Random breeding, antibiotics or age do not select for milk yield.' },
      { sub: 'B17.2', q: 'Why does an antibiotic-resistant strain of bacteria become common after an antibiotic is used often?', options: ['The antibiotic causes all bacteria to mutate into a resistant form', 'Non-resistant bacteria are killed; resistant ones survive and reproduce', 'Bacteria learn to avoid the antibiotic and pass this on to their offspring', 'The patient’s body makes resistant bacteria in response to the antibiotic'], correct: 1, hint: 'This is natural selection.', why: 'The antibiotic kills non-resistant bacteria, leaving resistant ones to reproduce and pass on the resistance allele. Mutations are random, not caused by the antibiotic, and bacteria do not learn.', sup: true },
      { sub: 'B17.2', q: 'Which is a key difference between natural selection and selective breeding?', options: ['Natural selection only happens in plants, not in animals', 'Selective breeding does not involve variation within a species', 'Natural selection needs humans to choose which organisms survive', 'In selective breeding, humans choose which individuals reproduce'], correct: 3, hint: 'Who does the selecting?', why: 'In selective breeding humans choose; in natural selection, the environment does. Both depend on variation, and natural selection happens in all organisms without humans.' },
      { sub: 'B17.2', q: 'Peppered moths are pale or dark. In polluted areas with soot-covered trees, dark moths became more common. Why?', options: ['Dark moths were better camouflaged, so fewer were eaten and more survived to breed', 'Soot made pale moths turn dark, and they passed this on to their offspring', 'Pale moths moved away to cleaner areas where the trees were not covered in soot', 'Dark moths produced more offspring for no reason linked to their colour'], correct: 0, hint: 'Which colour would a predator see more easily on dark bark?', why: 'On dark trees, dark moths were harder for birds to see, so more survived to reproduce and pass on the alleles for dark colour. Soot does not change a moth’s alleles, and the other options ignore selection.' },
      { sub: 'B17.1', q: 'Which feature is most likely to be affected by both genes and the environment?', options: ['ABO blood group', 'Body mass', 'Eye colour', 'Biological sex'], correct: 1, hint: 'Continuous variation is usually affected by diet and lifestyle too.', why: 'Body mass shows continuous variation and depends on genes plus diet and exercise. Blood group, eye colour and sex are determined by genes.' },
      { sub: 'B17.1', q: 'Which is an example of continuous variation?', options: ['Blood group', 'Human height', 'Tongue rolling', 'Sex'], correct: 1, hint: 'It has a range of values with no gaps.', why: 'Height varies continuously across a range and gives a normal distribution. Blood group, tongue rolling and sex fall into distinct categories.' },
      { sub: 'B17.1', q: 'What type of graph is used to show discontinuous variation?', options: ['A line graph', 'A scatter graph', 'A bar chart with gaps between the bars', 'A histogram with no gaps'], correct: 2, hint: 'The categories are separate.', why: 'Discontinuous data fall into separate categories, so a bar chart with gaps is used. Continuous data are shown on a histogram.' },
      { sub: 'B17.1', q: 'Which factor increases the rate of mutation?', options: ['Ionising radiation', 'Eating more protein', 'Regular exercise', 'Drinking water'], correct: 0, hint: 'It can damage DNA.', why: 'Ionising radiation and some chemicals increase the rate of mutation by damaging DNA.' },
      { sub: 'B17.1', q: 'What is a mutation?', options: ['A change caused by diet', 'A new species', 'A change in the environment', 'A genetic change'], correct: 3, hint: 'It is how new alleles form.', why: 'A mutation is a genetic change, and it is the way in which new alleles are formed. Changes caused by diet or the environment are not inherited.' },
      { sub: 'B17.2', q: 'In natural selection, what makes a population change over many generations?', options: ['Individuals change their genes to suit the environment', 'Better-adapted individuals survive, reproduce and pass on their alleles', 'The environment stays the same', 'All individuals have the same chance of survival'], correct: 1, hint: 'Who passes on their alleles?', why: 'Individuals with useful variations are more likely to survive and reproduce, so their alleles become more common. Individuals cannot change their genes to suit the environment.' },
      { sub: 'B17.2', q: 'Which is an example of selective breeding?', options: ['Bacteria becoming resistant to an antibiotic', 'Dark peppered moths becoming common in a polluted area', 'Breeding cows that give the most milk over many generations', 'Giraffes evolving long necks'], correct: 2, hint: 'Humans choose the parents.', why: 'In selective breeding humans choose individuals with desirable features to breed. The other examples are natural selection.' }
    ],
    written: [
      { sub: 'B17.2', q: 'Rabbits in a cold, snowy area show variation in fur thickness. Explain how natural selection could lead to most rabbits in the population having thick fur.', marks: 5, markScheme: ['Variation in fur thickness exists / caused by different alleles (from mutation)', 'Many offspring produced / more than can survive', 'Competition / struggle for survival (e.g. in cold conditions)', 'Rabbits with thick fur are better adapted / lose less heat, so more likely to survive', 'and reproduce', 'passing on alleles for thick fur', 'Over many generations, thick fur becomes more common'] },
      { sub: 'B17.2', q: 'Outline how a plant breeder could produce a variety of wheat that is resistant to a fungal disease.', marks: 4, markScheme: ['Select (parent) plants that show the most resistance to the disease', 'Cross / breed these plants together', 'Grow the offspring, expose to disease and select the most resistant', 'Breed these and repeat over many generations'] },
      { sub: 'B17.1', q: 'State the difference between continuous and discontinuous variation, giving one example of each.', marks: 4, markScheme: ['Continuous: range of phenotypes between two extremes', 'Example: body length / height / mass', 'Discontinuous: limited number of phenotypes, no intermediates', 'Example: ABO blood group'] },
      { sub: 'B17.2', q: 'Describe how a strain of antibiotic-resistant bacteria develops.', marks: 4, markScheme: ['Mutation gives some bacteria resistance', 'Antibiotic kills non-resistant bacteria', 'Resistant bacteria survive and reproduce', 'Pass on resistance allele / resistant strain becomes common'], sup: true },
      { sub: 'B17.1', q: 'A student measures the mass of 50 apples from one tree. Describe how she should present the data and explain what type of variation it shows.', marks: 4, markScheme: ['Group masses into classes / ranges (of equal width)', 'Draw a histogram (no gaps between bars)', 'Continuous variation', 'because mass can take any value in a range (no distinct categories) / influenced by genes and environment'] },
      { sub: 'B17.2', q: 'Describe two ways that selective breeding differs from natural selection.', marks: 4, markScheme: ['Selective breeding: humans choose the parents; natural selection: the environment determines which survive', 'Selective breeding produces features useful to humans; natural selection produces features that help survival', 'Selective breeding is faster / takes fewer generations', 'Natural selection happens in the wild without human control'] }
    ]
  },
  {
    id: 'B18', strand: 'bio', emoji: '🔄',
    title: 'Organisms and their environment',
    subtitle: 'Energy flow, food chains and webs, trophic levels, the carbon cycle',
    summary: 'Energy enters ecosystems from the Sun and passes along food chains, with much of it lost at each step. Carbon, unlike energy, is recycled between the air, living things and fossil fuels by photosynthesis, respiration, decomposition and combustion.',
    subtopics: [
      {
        id: 'B18.1', title: 'Energy flow',
        objectives: [
          'State that the Sun is the principal source of energy input to biological systems',
          'Describe the flow of energy through living organisms, including light energy from the Sun and chemical energy in organisms, and its eventual transfer to the environment'
        ],
        supplement: [],
        notes: [
          {
            h: 'Energy from the Sun',
            body: 'The **Sun is the principal source of energy input to biological systems**.\n\n1. **Light energy** from the Sun is absorbed by chlorophyll in **producers** (plants and algae).\n2. Photosynthesis transfers it into **chemical energy** stored in carbohydrates and other organic molecules.\n3. When animals eat plants (or other animals), the chemical energy passes to them.\n4. At every stage, organisms **respire**, and energy is **transferred to the environment** as **heat**. Decomposers also release energy as they respire dead material.\n\nSo energy **flows** through an ecosystem in one direction and is eventually lost as heat. It is **not recycled**: an ecosystem needs a constant input of light energy from the Sun.'
          },
          {
            h: 'Energy flow versus nutrient cycling',
            body: 'Compare what happens to energy and to matter (such as carbon):\n\n- **Energy flows**: Sun → producers → consumers → environment (heat). It cannot be used again by living things.\n- **Nutrients cycle**: carbon, nitrogen and water are used again and again, moving between living organisms and the environment.\n\nIn an exam, never say energy is "recycled" or "made". Say it is **transferred**.'
          },
          {
            h: 'How much energy is captured',
            body: 'Only a tiny fraction of the light reaching the Earth ends up in food chains:\n\n- Much light misses leaves altogether, or is reflected, or passes straight through them.\n- Some light is the wrong wavelength for chlorophyll to absorb.\n- Of the light that is absorbed, only a small part (often quoted as about 1–3% of what falls on a crop) is transferred into chemical energy in new plant material.\n\nThe plant then uses some of this chemical energy for its own respiration, which is lost as heat. Only the energy stored in the plant’s tissues is available to the animals that eat it.'
          }
        ],
        keyTerms: [
          ['Producer', 'An organism that makes its own organic nutrients, usually using energy from sunlight, through photosynthesis.'],
          ['Energy flow', 'The one-way transfer of energy from the Sun, through organisms, to the environment as heat.'],
          ['Chemical energy', 'Energy stored in the bonds of organic molecules such as glucose.']
        ],
        worked: [
          {
            q: 'A cow eats grass containing 10 000 kJ of energy. Only 400 kJ ends up in new cow tissue. Calculate the efficiency and give two reasons why so much energy is not passed on. (4 marks)',
            steps: [
              'Efficiency = useful energy out ÷ energy in × 100 = 400 ÷ 10 000 × 100.',
              '= 4%.',
              'Reason 1: energy is released in respiration and lost to the surroundings as heat (for movement and keeping warm).',
              'Reason 2: not all the grass is digested; energy remains in faeces (and in urine).'
            ],
            answer: '4%. Most energy is lost as heat from respiration, and some is in undigested food passed out in faeces.'
          }
        ],
        mistakes: [
          'Saying plants get energy from the soil. Their energy comes from light.',
          'Saying energy is recycled. It flows through and is lost as heat; only matter is recycled.',
          'Saying energy is "used up". Energy is transferred to the environment, mostly as heat.'
        ],
        examTips: [
          'Name the forms of energy: light energy from the Sun, chemical energy in organisms, heat (thermal) energy to the environment.'
        ]
      },
      {
        id: 'B18.2', title: 'Food chains and food webs',
        objectives: [
          'Describe a food chain as showing the transfer of energy from one organism to the next, beginning with a producer',
          'Construct and interpret simple food chains',
          'Describe a food web as a network of interconnected food chains and interpret food webs',
          'Describe a producer, consumer, herbivore, carnivore and decomposer',
          'State that consumers may be classed as primary, secondary and tertiary according to their position in a food chain',
          'Use food chains and food webs to describe the impact humans have through overharvesting of food species and through introducing foreign species to a habitat'
        ],
        supplement: [
          'Describe a trophic level as the position of an organism in a food chain and food web',
          'Identify producers, primary, secondary, tertiary and quaternary consumers as trophic levels in food webs and food chains',
          'Explain why the transfer of energy from one trophic level to another is often not efficient',
          'Explain, in terms of energy loss, why food chains usually have fewer than five trophic levels',
          'Explain why it is more energy efficient for humans to eat crop plants than to eat livestock that have been fed on crop plants'
        ],
        notes: [
          {
            h: 'Food chains and the organisms in them',
            body: 'A **food chain** shows the **transfer of energy from one organism to the next, beginning with a producer**. The **arrows point in the direction energy flows**: from the organism eaten to the organism that eats it.\n\n**grass → rabbit → fox**\n\n- **Producer**: an organism that **makes its own organic nutrients**, usually using energy from sunlight, through **photosynthesis** (e.g. grass, algae).\n- **Consumer**: an organism that **gets its energy by feeding on other organisms**.\n- **Herbivore**: an animal that gets its energy by **eating plants**.\n- **Carnivore**: an animal that gets its energy by **eating other animals**.\n- **Decomposer**: an organism that gets its energy from **dead or waste organic material** (e.g. bacteria and fungi).\n\nConsumers are classed as **primary** (eat producers), **secondary** (eat primary consumers) and **tertiary** (eat secondary consumers).'
          },
          {
            h: 'Food webs and human impacts',
            body: 'A **food web** is a **network of interconnected food chains**. Most animals eat more than one type of food, and are eaten by more than one predator, so a web is more realistic than a single chain.\n\nWhen one population changes, the effect spreads through the web:\n- **Overharvesting** of a food species (e.g. overfishing cod): its predators lose a food source and may decline or switch prey; its own prey may increase in number because fewer are being eaten.\n- **Introducing a foreign species**: e.g. cane toads introduced into Australia or rabbits introduced into New Zealand. With no natural predators, they increase rapidly, **compete** with native species for food, or **eat** native species, reducing their numbers.\n\nIn an exam, follow every arrow into and out of the organism that changed, and explain each effect step by step.'
          },
          {
            h: 'Trophic levels',
            body: 'A **trophic level** is the **position of an organism in a food chain and food web**.',
            sup: true,
            table: { head: ['Trophic level', 'Name', 'Example (seaweed → limpet → crab → seal → shark)'], rows: [['1', 'Producer', 'Seaweed'], ['2', 'Primary consumer', 'Limpet'], ['3', 'Secondary consumer', 'Crab'], ['4', 'Tertiary consumer', 'Seal'], ['5', 'Quaternary consumer', 'Shark']] }
          },
          {
            h: 'Why energy transfer is inefficient',
            body: 'Only a small fraction of the energy at one trophic level (often about **10%**) is passed to the next. Energy is lost because:\n\n- Much is **released by respiration** and lost to the environment as **heat**.\n- Energy is used for **movement** and keeping a constant body temperature, and so is not stored as body tissue.\n- Not all of an organism is **eaten** (bones, roots, wood, fur).\n- Not everything eaten is **digested**: some is **egested** as faeces.\n- Some is lost in **excretion** (e.g. urea).\n\n**Why food chains usually have fewer than five trophic levels:** so much energy is lost at each level that, after four or five levels, there is **not enough energy left** to support another population of organisms.\n\n**Why eating crops is more efficient for humans:** in crop → human there is **only one transfer**, so humans receive about 10% of the crop’s energy. In crop → livestock → human there are **two transfers**, so humans receive only about 10% of 10% = **1%**. Much of the energy in the crop is lost in the livestock’s respiration, movement and heat. So the same area of land can **feed more people** if they eat the crops directly.',
            sup: true
          }
        ],
        keyTerms: [
          ['Food chain', 'A diagram showing the transfer of energy from one organism to the next, beginning with a producer.'],
          ['Food web', 'A network of interconnected food chains.'],
          ['Consumer', 'An organism that gets its energy by feeding on other organisms.'],
          ['Herbivore', 'An animal that gets its energy by eating plants.'],
          ['Carnivore', 'An animal that gets its energy by eating other animals.'],
          ['Decomposer', 'An organism that gets its energy from dead or waste organic material.'],
          ['Trophic level', 'The position of an organism in a food chain and food web.']
        ],
        worked: [
          {
            sup: true, q: 'Grass in a field receives 20 000 kJ of usable energy per m² per year. Rabbits get 2000 kJ of it and foxes get 100 kJ. Calculate the efficiency of energy transfer from rabbits to foxes.',
            steps: [
              'Efficiency = (energy at next level ÷ energy at previous level) × 100.',
              'Rabbits → foxes: (100 ÷ 2000) × 100.',
              '= 5%.',
              'For comparison, grass → rabbits: (2000 ÷ 20 000) × 100 = 10%.'
            ],
            answer: '5%'
          }
        ],
        mistakes: [
          'Drawing arrows from the eater to the eaten. Arrows show energy flow: from the organism eaten to the eater.',
          'Saying energy is "lost" without saying how: name respiration (heat), movement, egestion, excretion or uneaten parts.',
          'Starting a food chain with the Sun. Cambridge food chains begin with a producer.'
        ],
        examTips: [
          'For food web questions, say which organisms are affected and why, using "because there is less food" or "because fewer are being eaten".',
          'For the "eat crops" question, use numbers: one transfer (about 10%) versus two transfers (about 1%).'
        ]
      },
      {
        id: 'B18.3', title: 'Carbon cycle',
        objectives: [
          'Describe the carbon cycle: photosynthesis, respiration, feeding, decomposition, formation of fossil fuels and combustion'
        ],
        supplement: [],
        notes: [
          {
            h: 'How carbon moves',
            body: 'Carbon is recycled between the atmosphere (as CO₂), living organisms (in carbohydrates, fats and proteins) and fossil fuels.\n\n- **Photosynthesis**: plants **remove CO₂** from the air and turn it into carbohydrates. This is the main way carbon enters living things.\n- **Feeding**: carbon compounds pass from plants to animals, and from animals to other animals, along food chains.\n- **Respiration**: all organisms (plants, animals and decomposers) **release CO₂** into the air.\n- **Decomposition**: **decomposers** (bacteria and fungi) feed on dead organisms and waste and **respire**, releasing CO₂.\n- **Formation of fossil fuels**: when dead organisms do not decompose fully (e.g. buried in waterlogged, airless conditions), over millions of years they form **coal, oil and natural gas**, locking up carbon.\n- **Combustion**: burning fossil fuels and wood **releases CO₂** into the air.',
            table: { head: ['Process', 'Effect on CO₂ in the air'], rows: [['Photosynthesis', 'Removes'], ['Respiration (all organisms)', 'Adds'], ['Decomposition (decomposers respire)', 'Adds'], ['Combustion', 'Adds'], ['Feeding', 'No direct effect: moves carbon between organisms'], ['Fossil fuel formation', 'Locks carbon away for millions of years']] }
          },
          {
            h: 'Humans and the carbon cycle',
            body: 'For thousands of years, the processes adding and removing CO₂ were roughly balanced. Today, **combustion of fossil fuels** releases carbon that was locked away for millions of years, and **deforestation** removes trees that would have taken in CO₂ by photosynthesis (and burning them adds more CO₂).\n\nAs a result, the concentration of carbon dioxide in the atmosphere is rising, which contributes to **climate change**. Planting trees and using less fossil fuel help restore the balance.'
          },
          {
            h: 'Following one carbon atom',
            body: 'A story helps to remember the cycle:\n\n1. A carbon atom in CO₂ in the air enters a grass leaf through a stoma and is built into glucose by **photosynthesis**.\n2. A cow eats the grass (**feeding**); the atom becomes part of a protein in the cow’s muscle.\n3. Some of the cow’s glucose is **respired**, and another carbon atom returns straight to the air as CO₂.\n4. When the cow dies, **decomposers** feed on the body and **respire**, releasing the carbon as CO₂.\n5. In a swamp, a plant dies but does not fully decompose because there is no oxygen. Over millions of years it becomes coal (**fossil fuel formation**).\n6. The coal is burned in a power station (**combustion**) and the carbon returns to the air as CO₂.'
          }
        ],
        keyTerms: [
          ['Carbon cycle', 'The continuous movement of carbon between the atmosphere, living organisms and fossil fuels.'],
          ['Decomposition', 'The breakdown of dead organic material by decomposers, which release carbon dioxide by respiration.'],
          ['Combustion', 'Burning, which releases carbon dioxide into the atmosphere.'],
          ['Fossil fuels', 'Coal, oil and natural gas, formed over millions of years from organisms that did not decompose.']
        ],
        worked: [
          {
            q: 'Follow a carbon atom from carbon dioxide in the air back to the air, through a plant and a rabbit. (4 marks)',
            steps: [
              'Photosynthesis: the plant takes in CO₂ and uses the carbon to make glucose and other organic compounds.',
              'Feeding: a rabbit eats the plant; the carbon compounds become part of the rabbit.',
              'Respiration: the rabbit (or plant) breaks down glucose and releases CO₂ back to the air.',
              'Or: when the rabbit dies, decomposers feed on it and release the CO₂ by respiration.'
            ],
            answer: 'CO₂ → (photosynthesis) plant glucose → (feeding) rabbit → (respiration by the rabbit or by decomposers after death) → CO₂ in the air.'
          }
        ],
        mistakes: [
          'Saying only animals respire. Plants and decomposers respire too and release CO₂.',
          'Saying decomposers "break down CO₂". They break down dead material and release CO₂ by respiration.',
          'Leaving out fossil fuel formation or combustion from a carbon cycle description.'
        ],
        examTips: [
          'Name the process for each arrow on a carbon cycle diagram; marks are given per correctly named process.',
          'When asked how decomposers return carbon to the air, the answer is respiration.'
        ]
      }
    ],
    questions: [
      { sub: 'B18.1', q: 'What is the principal source of energy for most biological systems?', options: ['The Sun', 'The soil', 'Water', 'Decomposers'], correct: 0, hint: 'Producers need it for photosynthesis.', why: 'The Sun provides light energy, which producers transfer into chemical energy. Soil and water provide materials, not energy, and decomposers release energy from dead matter that came originally from the Sun.' },
      { sub: 'B18.1', q: 'Which statement about energy in an ecosystem is correct?', options: ['Energy is recycled by decomposers and passed back to the producers', 'Energy flows through organisms and is eventually transferred to the environment as heat', 'Energy is made by producers and passed along the food chain to consumers', 'Energy stays in the top consumer at the end of each food chain'], correct: 1, hint: 'Energy flows; matter cycles.', why: 'Energy flows from the Sun through organisms and is lost to the environment as heat. It is not recycled or made; producers transfer light energy into chemical energy.' },
      { sub: 'B18.2', q: 'In the food chain grass → grasshopper → frog → snake, which organism is the secondary consumer?', options: ['Grass', 'Grasshopper', 'Snake', 'Frog'], correct: 3, hint: 'Primary consumers eat producers.', why: 'Grass is the producer, the grasshopper the primary consumer, the frog the secondary consumer and the snake the tertiary consumer.' },
      { sub: 'B18.2', q: 'What do the arrows in a food chain show?', options: ['Which animal is the biggest', 'Where each organism lives', 'The direction of energy transfer', 'The direction the predator moves'], correct: 2, hint: 'They point from food to feeder.', why: 'Arrows show the direction of energy transfer, from the organism eaten to the organism that eats it. They do not show size, habitat or movement.' },
      { sub: 'B18.2', q: 'Which organism is a decomposer?', options: ['A mushroom feeding on a dead log', 'A cow eating grass in a field', 'An owl eating mice it has caught', 'A tree growing in a forest'], correct: 0, hint: 'Decomposers feed on dead or waste material.', why: 'A fungus feeding on dead wood gets its energy from dead organic material, so it is a decomposer. The cow is a herbivore, the owl a carnivore and the tree a producer.' },
      { sub: 'B18.2', q: 'Why do food chains usually have fewer than five trophic levels?', options: ['Top predators are too big to be eaten, so nothing can feed on them', 'So much energy is lost at each level that too little is left to support further levels', 'Producers cannot make enough oxygen to support more than four levels of consumers', 'Decomposers eat the top consumers before they can be eaten by another animal'], correct: 1, hint: 'Think about the 10% rule.', why: 'Only about 10% of energy passes to each level, so after four or five levels there is too little to support another population. Size, oxygen and decomposers are not the reason.', sup: true },
      { sub: 'B18.2', q: 'A rabbit population receives 3000 kJ and foxes that eat them receive 150 kJ. What is the efficiency of energy transfer?', options: ['20%', '0.05%', '50%', '5%'], correct: 3, hint: '(150 ÷ 3000) × 100', why: '(150 ÷ 3000) × 100 = 5%. 0.05% forgets to multiply by 100; 20% is 3000 ÷ 150; 50% has no basis in the numbers.', sup: true },
      { sub: 'B18.2', q: 'Why is it more energy efficient for humans to eat crops than meat from animals fed on crops?', options: ['Crops contain more protein than meat, so they provide more energy', 'Meat is harder to digest, so less of its energy is absorbed by humans', 'There is one fewer trophic level, so less energy is lost before it reaches humans', 'Animals photosynthesise less, so they store less energy than crops'], correct: 2, hint: 'Count the energy transfers.', why: 'Eating crops directly involves one transfer instead of two, so far less energy is lost in respiration and heat by livestock. Protein content and digestion are not the reason, and animals do not photosynthesise at all.', sup: true },
      { sub: 'B18.2', q: 'In a pond, fishermen remove most of the large fish that eat small fish. What is the most likely short-term effect on the small fish?', options: ['They increase, because fewer are eaten', 'They decrease, because they have less food', 'They become producers', 'They stay exactly the same'], correct: 0, hint: 'Follow the arrow from small fish to large fish.', why: 'With fewer predators, fewer small fish are eaten, so their numbers rise. Their food supply has not changed, and consumers cannot become producers.' },
      { sub: 'B18.2', q: 'Which is NOT a reason why energy is lost between trophic levels?', options: ['Energy released in respiration is lost as heat', 'Some material is egested as faeces', 'Producers absorb light energy from the Sun', 'Not all parts of an organism are eaten'], correct: 2, hint: 'One option describes energy entering, not being lost.', why: 'Absorbing light is how energy enters a food chain, not how it is lost. Heat from respiration, egestion and uneaten parts are all reasons for energy loss between levels.', sup: true },
      { sub: 'B18.3', q: 'Which process removes carbon dioxide from the atmosphere?', options: ['Respiration', 'Combustion', 'Decomposition', 'Photosynthesis'], correct: 3, hint: 'Plants take in CO₂.', why: 'Photosynthesis takes in CO₂ to make carbohydrates. Respiration, combustion and decomposition (decomposers respiring) all release CO₂.' },
      { sub: 'B18.3', q: 'How do decomposers return carbon to the atmosphere?', options: ['By photosynthesis', 'By respiration', 'By forming fossil fuels', 'By combustion'], correct: 1, hint: 'They break down dead material and release energy from it.', why: 'Decomposers respire, releasing CO₂. They do not photosynthesise or burn anything, and fossil fuels form when decomposition does not happen.' },
      { sub: 'B18.1', q: 'How do producers obtain energy?', options: ['By eating other organisms', 'By decomposing dead material', 'By photosynthesis, using light energy', 'By absorbing it from the soil'], correct: 2, hint: 'Producers are plants.', why: 'Producers make their own organic nutrients by photosynthesis using light energy. Consumers eat other organisms and decomposers feed on dead material.' },
      { sub: 'B18.2', q: 'What is a herbivore?', options: ['An animal that gets its energy by eating plants', 'An animal that eats only meat', 'An organism that makes its own food', 'An organism that breaks down dead material'], correct: 0, hint: 'Herb means plant.', why: 'A herbivore gets energy by eating plants. Carnivores eat other animals, producers make their own food and decomposers break down dead material.' },
      { sub: 'B18.2', q: 'In a food web, rabbits and insects both eat grass. Foxes eat rabbits. If the rabbits die out, what happens to the insects first?', options: ['They die out too', 'They have fewer predators', 'Nothing can happen to them', 'They have more grass to eat, so their numbers may rise'], correct: 3, hint: 'The rabbits competed with the insects.', why: 'Removing the rabbits removes a competitor for grass, so the insect population may increase. (The foxes may then eat more of other prey.)' },
      { sub: 'B18.2', q: 'What is a trophic level?', options: ['The number of organisms in a habitat', 'The position of an organism in a food chain or food web', 'The amount of energy in a plant', 'The size of a population'], correct: 1, hint: 'Producers are the first.', why: 'A trophic level is the position of an organism in a food chain, food web or pyramid: producer, primary consumer, secondary consumer and so on.', sup: true },
      { sub: 'B18.3', q: 'Which process adds carbon dioxide to the atmosphere?', options: ['Photosynthesis', 'Combustion of fossil fuels', 'Feeding', 'Fossilisation'], correct: 1, hint: 'Burning releases it.', why: 'Combustion of fossil fuels releases carbon dioxide, as do respiration and decomposition. Photosynthesis removes it from the air.' },
      { sub: 'B18.3', q: 'How does carbon pass from plants to animals?', options: ['By respiration', 'By decomposition', 'By feeding: animals eat plants and digest and assimilate the carbon compounds', 'By photosynthesis'], correct: 2, hint: 'Food chains carry carbon too.', why: 'Animals eat plants; the carbon compounds in the plants are digested and become part of the animals. Respiration releases carbon to the air; photosynthesis takes it in.' },
      { sub: 'B18.1', q: 'In which form is energy passed from a plant to the animal that eats it?', options: ['Light energy', 'Chemical energy in food molecules', 'Electrical energy', 'Thermal energy in the leaves'], correct: 1, hint: 'Think of starch, proteins and fats.', why: 'Plants transfer light energy into chemical energy in food molecules. Animals take in this chemical energy when they feed.' },
      { sub: 'B18.1', q: 'Energy flows through an ecosystem but is not recycled. What finally happens to it?', options: ['It is absorbed again by the producers', 'It is destroyed when organisms die', 'It is transferred to the environment as thermal energy', 'It returns to the Sun'], correct: 2, hint: 'Animals warm the air around them.', why: 'Respiration transfers energy to the environment by heating. Producers cannot use this thermal energy, so new light energy is always needed from the Sun.' },
      { sub: 'B18.1', q: 'Which energy transfer happens in a green leaf in sunlight?', options: ['Light energy to chemical energy', 'Thermal energy to light energy', 'Chemical energy to light energy', 'Chemical energy to electrical energy'], correct: 0, hint: 'What does photosynthesis do?', why: 'In photosynthesis, light energy from the Sun is transferred to chemical energy in carbohydrates.' },
      { sub: 'B18.1', q: 'A cave has no light, but some animals live in it by eating the droppings of bats that feed outside. What is the original source of energy for these animals?', options: ['Thermal energy from the bats', 'The rock of the cave', 'The air in the cave', 'The Sun'], correct: 3, hint: 'Follow the food back: what do the bats eat, and what did that eat?', why: 'Bats eat insects, insects eat plants, and plants use light. So the energy still came from the Sun.' },
      { sub: 'B18.3', q: 'How were fossil fuels formed?', options: ['From rocks that reacted with carbon dioxide in the air', 'From the remains of organisms that did not fully decay, over millions of years', 'From trees that were burned by volcanoes', 'From carbon dioxide that froze under the sea'], correct: 1, hint: 'They contain carbon that was once in living things.', why: 'Dead organisms were buried where decomposers could not break them down fully. Over millions of years they became coal, oil and natural gas.' },
      { sub: 'B18.3', q: 'Which two processes return carbon dioxide to the atmosphere?', options: ['Feeding and the formation of fossil fuels', 'Photosynthesis and respiration', 'Respiration and combustion', 'Photosynthesis and feeding'], correct: 2, hint: 'Cross out any process that takes in carbon dioxide.', why: 'Respiration (including by decomposers) and combustion release carbon dioxide. Photosynthesis removes it.' },
      { sub: 'B18.3', q: 'Dead leaves decay more slowly in cold, waterlogged soil with little oxygen. What effect does this have on the carbon cycle?', options: ['Carbon stays in the dead leaves for longer', 'Plants stop needing carbon dioxide', 'More carbon dioxide is released each day', 'Carbon is destroyed in the soil'], correct: 0, hint: 'Decomposers need warmth and oxygen to respire.', why: 'Decomposers respire more slowly in cold soil without oxygen, so less carbon dioxide is returned to the air and the carbon stays in the dead material.' }
    ],
    written: [
      { sub: 'B18.2', q: 'Explain why the transfer of energy from one trophic level to the next is not efficient.', marks: 4, markScheme: ['Energy released by respiration / lost as heat', 'Energy used for movement / keeping warm, so not stored in tissues', 'Not all parts of organisms are eaten (e.g. bones, roots)', 'Not all food is digested / some egested as faeces', 'Some energy lost in excretion (e.g. urea)'], sup: true },
      { sub: 'B18.3', q: 'Describe the carbon cycle, including the processes of photosynthesis, respiration, decomposition and combustion.', marks: 6, markScheme: ['Photosynthesis removes CO₂ from the air / converts it to carbohydrates in plants', 'Feeding passes carbon compounds from plants to animals (along food chains)', 'Respiration by plants and animals releases CO₂', 'Decomposers feed on dead organisms / waste', 'and release CO₂ by respiration', 'Some organisms do not decompose and form fossil fuels', 'Combustion of fossil fuels / wood releases CO₂'] },
      { sub: 'B18.2', q: 'In a food web, a farmer introduces a new species of beetle that eats the same plant as native caterpillars. Suggest and explain the effects on the caterpillars and on the birds that eat the caterpillars.', marks: 4, markScheme: ['Beetles compete with caterpillars for the plant / food', 'Caterpillar population decreases (less food)', 'Birds have less food / fewer caterpillars to eat', 'Bird population may decrease, or birds may switch to eating beetles / other prey'] },
      { sub: 'B18.2', q: 'Explain why more people can be fed from a field of wheat if they eat the wheat than if the wheat is fed to cattle and people eat the beef.', marks: 3, markScheme: ['Eating wheat: one energy transfer / shorter food chain', 'Feeding cattle adds another trophic level / another transfer', 'Energy lost by cattle in respiration / heat / movement / faeces', 'So less energy reaches humans (about 1% instead of 10%)'], sup: true },
      { sub: 'B18.2', q: 'In the sea, cod eat sand eels, and seabirds also eat sand eels. Fishing boats remove most of the cod. Suggest and explain the effects on the sand eels and on the seabirds.', marks: 4, markScheme: ['Fewer cod, so fewer sand eels are eaten', 'Sand eel population increases', 'More food for seabirds, so the seabird population may increase', 'Later, more sand eels may eat more of their own food, so their numbers could fall again (any sensible longer-term effect)'] },
      { sub: 'B18.3', q: 'Explain how cutting down and burning a forest affects the amount of carbon dioxide in the atmosphere.', marks: 4, markScheme: ['Fewer trees, so less photosynthesis', 'so less carbon dioxide removed from the atmosphere', 'Burning (combustion) of the wood releases carbon dioxide', 'Decomposition of remaining material by decomposers releases carbon dioxide (by respiration)'] },
      { sub: 'B18.1', q: 'Describe how energy from the Sun reaches the cells of a lion that eats zebra, and what finally happens to this energy.', marks: 4, markScheme: ['Light energy is absorbed by plants / grass / producers in photosynthesis', 'and transferred to chemical energy (in glucose / food molecules)', 'passed along the food chain when the zebra eats grass and the lion eats the zebra', 'Energy is finally transferred to the environment as thermal energy / heat (from respiration)'], model: 'Grass absorbs light energy from the Sun in photosynthesis. It is transferred to chemical energy in food molecules such as glucose. The zebra eats the grass and the lion eats the zebra, so chemical energy is passed along the food chain. In the end the energy is transferred to the environment as heat from respiration.' },
      { sub: 'B18.1', q: 'A field receives 1 000 000 kJ of light energy in a day. The grass transfers 12 000 kJ of this into chemical energy.\n(a) Calculate the percentage of the light energy that is transferred into chemical energy.\n(b) Suggest two reasons why most of the light is not used by the grass.', marks: 3, markScheme: ['(a) 12 000 ÷ 1 000 000 × 100 = 1.2%', '(b) Some light is reflected (by the leaves)', 'Some light passes through the leaves / misses the leaves and hits the soil / is the wrong wavelength'], model: '12 000 ÷ 1 000 000 × 100 = 1.2%. Some of the light is reflected by the leaves, and some light misses the leaves and hits the soil.' }
    ]
  },
  {
    id: 'B19', strand: 'bio', emoji: '🌍',
    title: 'Human influences on ecosystems',
    subtitle: 'Ecosystems, biodiversity, habitat destruction, deforestation, conservation',
    summary: 'Humans change ecosystems by clearing land, extracting resources and polluting water. Deforestation reduces biodiversity and causes soil loss, flooding and rising carbon dioxide. Conservation methods aim to protect endangered species and their habitats.',
    subtopics: [
      {
        id: 'B19.1', title: 'Habitat destruction',
        objectives: [
          'Describe an ecosystem as a unit containing the community of organisms and their environment, interacting together',
          'Describe biodiversity as the number of different species that live in an area',
          'Describe the reasons for habitat destruction: increased area for housing, crop plant production and livestock production; extraction of natural resources; freshwater and marine pollution',
          'State the undesirable effects of deforestation as an example of habitat destruction: reducing biodiversity, extinction, loss of soil, flooding and increase of carbon dioxide in the atmosphere'
        ],
        supplement: [
          'Explain the undesirable effects of deforestation: reducing biodiversity, extinction, loss of soil, flooding and increase of carbon dioxide in the atmosphere'
        ],
        notes: [
          {
            h: 'Ecosystems and biodiversity',
            body: 'An **ecosystem** is **a unit containing the community of organisms and their environment, interacting together**. A pond, a coral reef and a rainforest are all ecosystems. The **community** is all the populations of different species living there; the **environment** includes non-living factors such as water, light, temperature and soil.\n\n**Biodiversity** is **the number of different species that live in an area**. Tropical rainforests and coral reefs have very high biodiversity; a wheat field has very low biodiversity.\n\nHigh biodiversity matters: food webs are more stable, and wild species provide food, medicines, materials and genetic resources for breeding crops.'
          },
          {
            h: 'Why habitats are destroyed',
            body: 'Habitat destruction is the main cause of loss of biodiversity. Reasons include:\n\n- **Increased area for housing, crop plant production and livestock production**: as the human population grows, forests, grasslands and wetlands are cleared for homes, farms and grazing.\n- **Extraction of natural resources**: mining for metals and coal, quarrying, drilling for oil, and logging for timber destroy habitats directly.\n- **Freshwater and marine pollution**: untreated sewage, fertiliser run-off, industrial waste, oil spills and plastics make water unsuitable for many species. (Details of eutrophication are not required.)'
          },
          {
            h: 'Effects of deforestation',
            body: '**Deforestation** is the large-scale removal of forests. Its undesirable effects:\n\n- **Reducing biodiversity**: many species lose their habitat and food sources, so the number of species in the area falls.\n- **Extinction**: species found only in that forest may die out completely.\n- **Loss of soil**: tree roots no longer hold the soil together, and there are no leaves to break the fall of rain, so heavy rain and wind wash or blow away the fertile topsoil (soil erosion). The remaining soil is soon infertile.\n- **Flooding**: trees normally absorb water through their roots and release it by transpiration, and leaf litter soaks up rain. Without them, rain runs straight off the surface into rivers, and eroded soil fills river beds, so flooding is more likely.\n- **Increase of carbon dioxide in the atmosphere**: fewer trees means **less photosynthesis** removing CO₂; trees that are **burned** or left to **decompose** release CO₂. This contributes to climate change.',
            table: { head: ['Effect', 'Explanation (Supplement)'], rows: [['Reduced biodiversity', 'Habitats and food sources lost, so many species decline'], ['Extinction', 'Species found only in that forest die out'], ['Loss of soil', 'No roots to hold soil; rain and wind cause erosion'], ['Flooding', 'Less water absorbed and transpired; more run-off into rivers'], ['More CO₂ in air', 'Less photosynthesis; burning and decomposition release CO₂']] }
          }
        ],
        keyTerms: [
          ['Ecosystem', 'A unit containing the community of organisms and their environment, interacting together.'],
          ['Biodiversity', 'The number of different species that live in an area.'],
          ['Community', 'All the populations of different species living in an ecosystem.'],
          ['Deforestation', 'The large-scale removal of forests.'],
          ['Extinction', 'When no individuals of a species remain alive anywhere.'],
          ['Soil erosion', 'The removal of topsoil by wind and rain, often after vegetation is removed.']
        ],
        worked: [
          {
            q: 'Explain three undesirable effects of clearing rainforest to grow a crop. (6 marks)',
            steps: [
              'Each effect needs a reason: say what happens and why.',
              'Loss of biodiversity: the habitats and food of many species are destroyed, so species die out locally.',
              'More carbon dioxide in the air: fewer trees photosynthesise, and burning or decay of the trees releases carbon dioxide, adding to climate change.',
              'Soil erosion and flooding: without roots and leaves, rain washes soil away and runs off quickly into rivers.'
            ],
            answer: 'Clearing rainforest destroys habitats (loss of species), increases atmospheric carbon dioxide (less photosynthesis, more combustion and decay) and causes soil erosion and flooding (no roots or leaves to hold soil and water).'
          }
        ],
        mistakes: [
          'Defining biodiversity as "the number of organisms". It is the number of different species.',
          'Saying deforestation increases CO₂ "because trees release CO₂" only. The main point is less photosynthesis, plus burning and decomposition.',
          'Leaving out the explanation for flooding. Link it to less water absorbed by roots and less transpiration, and more run-off.'
        ],
        examTips: [
          'When asked to explain an effect, use "because" and give the mechanism, not just the effect.',
          'For the ecosystem definition, include both the community of organisms and the environment interacting.'
        ]
      },
      {
        id: 'B19.2', title: 'Conservation',
        objectives: [
          'Explain why organisms become endangered or extinct, including climate change, habitat destruction, hunting, overharvesting, pollution and introduced species',
          'Describe how endangered species can be conserved: monitoring and protecting species and habitats, education, captive breeding programmes and seed banks'
        ],
        supplement: [],
        notes: [
          {
            h: 'Why species become endangered',
            body: 'A species is **endangered** when it is at risk of **extinction**. Reasons include:\n\n- **Climate change**: habitats become too warm or dry, sea ice melts (polar bears), coral reefs bleach. Species that cannot move or adapt quickly enough decline.\n- **Habitat destruction**: species lose food, shelter and breeding sites (orangutans and rainforest clearance).\n- **Hunting**: for meat, skins, horns or the pet trade (rhinos, tigers).\n- **Overharvesting**: taking more individuals than can be replaced by reproduction (overfishing of cod or bluefin tuna).\n- **Pollution**: e.g. pesticides, oil spills, plastics in the sea, polluted rivers.\n- **Introduced species**: foreign species that compete with, prey on or spread disease to native species (rats on islands eating seabird eggs).\n\nSmall populations are especially at risk because they have **little genetic variation**, so a single disease or change could wipe them out.'
          },
          {
            h: 'How species can be conserved',
            body: '- **Monitoring and protecting species and habitats**: counting populations to spot declines; creating national parks and nature reserves; laws against hunting and trade; fishing quotas; patrols against poachers.\n- **Education**: teaching people why species matter and how to avoid harming them (e.g. not buying products from endangered animals, not dropping litter), and working with local communities.\n- **Captive breeding programmes**: breeding endangered animals in zoos or sanctuaries to increase numbers, then **releasing** them into protected habitats. Zoos share animals to keep genetic variation.\n- **Seed banks**: storing seeds of many plant species in cold, dry conditions so they stay alive for decades. Seeds can be used to grow plants if a species becomes rare or extinct in the wild, and they keep genetic diversity for crop breeding.',
            table: { head: ['Method', 'How it helps'], rows: [['Monitoring and protection', 'Finds declines early; protects habitats and stops hunting'], ['Education', 'Changes behaviour that harms species'], ['Captive breeding', 'Increases numbers of animals for release into the wild'], ['Seed banks', 'Stores plant genetic material for future regrowth']] }
          },
          {
            h: 'Conservation success stories',
            body: '- **Arabian oryx**: hunted to extinction in the wild by the early 1970s. Animals bred in zoos were **released** into protected areas in Oman from 1982, and later in other countries of the Arabian Peninsula. This shows captive breeding working together with **habitat protection** and **laws against hunting**.\n- **Seed banks**: the Millennium Seed Bank in the UK stores seeds from tens of thousands of wild plant species from around the world, kept dry and frozen. Seeds have already been used to restore rare plants to their habitats.\n- **Giant panda**: protecting bamboo forest reserves and monitoring populations helped wild numbers rise, and its status was improved from endangered to vulnerable in 2016.'
          }
        ],
        keyTerms: [
          ['Endangered species', 'A species at risk of becoming extinct.'],
          ['Conservation', 'Protecting species and their habitats to prevent extinction.'],
          ['Captive breeding programme', 'Breeding endangered animals in zoos or sanctuaries to increase numbers, often for release into the wild.'],
          ['Seed bank', 'A store of seeds kept in cold, dry conditions to conserve plant species and their genetic variation.'],
          ['Overharvesting', 'Removing so many individuals of a species that the population cannot recover by reproduction.']
        ],
        worked: [
          {
            q: 'A species of bird has fallen to 40 individuals because rats were introduced to its island. Suggest three ways to conserve it. (3 marks)',
            steps: [
              'Tackle the cause: remove or control the rats (the introduced species).',
              'Protect the population: make the island, or part of it, a protected area, and monitor the birds.',
              'Increase numbers safely: a captive breeding programme, then release birds back once the rats are gone. Education helps people understand why the island is protected.'
            ],
            answer: 'Remove the rats, protect the island’s habitat and breed birds in captivity to release later.'
          }
        ],
        mistakes: [
          'Saying captive breeding alone saves a species. Animals must have a protected habitat to be released into.',
          'Giving only "pollution" as a reason without explaining how it harms the species.'
        ],
        examTips: [
          'For "explain why endangered" questions, pick the threats mentioned in the context and link each to a decline in numbers or breeding.',
          'Name a conservation method and say how it increases numbers or reduces deaths.'
        ]
      }
    ],
    questions: [
      { sub: 'B19.1', q: 'What is biodiversity?', options: ['The total number of organisms in an area', 'The number of different species that live in an area', 'The mass of all the plants in an area', 'The number of food chains in an area'], correct: 1, hint: 'It counts kinds, not individuals.', why: 'Biodiversity is the number of different species in an area. A large number of individuals of one species would still be low biodiversity.' },
      { sub: 'B19.1', q: 'Which is the best description of an ecosystem?', options: ['A unit containing the community of organisms and their environment, interacting together', 'All the animals in an area, such as all the animals living in a pond', 'A group of the same species living and breeding together in one area', 'The place where an organism lives, including the soil, water and air there'], correct: 0, hint: 'It includes living and non-living parts.', why: 'An ecosystem is the community of organisms plus their environment, interacting together. All the animals alone is part of the community, one species is a population, and where an organism lives is its habitat.' },
      { sub: 'B19.1', q: 'Why does deforestation increase the risk of flooding?', options: ['Trees produce water, which is released into rivers when they are cut down', 'Less water is absorbed by roots and transpired, so more runs off into rivers', 'Deforestation increases rainfall over the area, so more water reaches the ground', 'Soil becomes more absorbent once the trees are removed'], correct: 1, hint: 'Think about what trees do with rainwater.', why: 'Without trees, less water is absorbed and released by transpiration, and rain runs off into rivers; eroded soil also blocks rivers. Trees do not make water, and bare soil absorbs less, not more.', sup: true },
      { sub: 'B19.1', q: 'Which explains why deforestation increases carbon dioxide in the atmosphere?', options: ['Fewer trees photosynthesise, and burning or decomposing trees releases CO₂', 'Trees release more CO₂ when cut, as their cells respire faster', 'Bare soil absorbs more oxygen from the atmosphere', 'Animals respire less when their habitat is destroyed'], correct: 0, hint: 'There are two parts: less removed and more added.', why: 'Fewer trees means less CO₂ removed by photosynthesis, and burning or decomposition of the wood releases CO₂. The other options are not correct explanations.', sup: true },
      { sub: 'B19.1', q: 'Which is NOT a reason for habitat destruction given in the syllabus?', options: ['Building housing', 'Extraction of natural resources', 'Marine pollution', 'Captive breeding programmes'], correct: 3, hint: 'One of these is a conservation method.', why: 'Captive breeding is a way of conserving species. Housing, resource extraction and pollution all destroy habitats.' },
      { sub: 'B19.1', q: 'How does removing trees lead to loss of soil?', options: ['Trees make soil, so without them no new soil forms', 'Animals eat the soil once the trees are gone', 'Roots no longer hold the soil, so rain and wind erode it', 'The soil turns into rock when it is exposed to the sun'], correct: 2, hint: 'What holds soil in place?', why: 'Tree roots bind soil and leaves shelter it; without them, rain and wind wash or blow away topsoil. Trees do not make soil, and the other options are not real effects.', sup: true },
      { sub: 'B19.2', q: 'What is the purpose of a seed bank?', options: ['To store seeds so plant species can be regrown if they become rare or extinct', 'To sell seeds to farmers so they can grow more food crops', 'To grow plants in a greenhouse so they are protected from pests and weather', 'To destroy invasive plant species so that native species can grow'], correct: 0, hint: 'It is a conservation method.', why: 'Seed banks store seeds in cold, dry conditions to conserve species and their genetic variation for the future. They are not mainly for selling seeds or destroying plants.' },
      { sub: 'B19.2', q: 'Rats introduced to an island eat the eggs of a ground-nesting seabird. Which threat to the seabird does this show?', options: ['Climate change', 'Overharvesting', 'Introduced species', 'Habitat destruction'], correct: 2, hint: 'The rats did not live there originally.', why: 'Rats are an introduced species preying on native birds. Overharvesting is removal by humans, and the habitat and climate have not changed in this example.' },
      { sub: 'B19.2', q: 'Why are captive breeding programmes used?', options: ['To breed animals for food, so wild animals do not need to be hunted', 'To increase the numbers of endangered species, often for release into the wild', 'To reduce genetic variation, so that all the offspring are identical', 'To introduce species to new habitats where they have never lived before'], correct: 1, hint: 'They are used for endangered animals.', why: 'Captive breeding increases the numbers of endangered animals so they can be released into protected habitats. It aims to keep genetic variation, not reduce it, and is not for food or introducing species.' },
      { sub: 'B19.2', q: 'Which conservation method directly reduces overfishing of a fish species?', options: ['Storing seeds in seed banks', 'Captive breeding of plants in botanic gardens', 'Planting trees along rivers and coasts', 'Fishing quotas that limit the numbers caught'], correct: 3, hint: 'Overharvesting means too many are taken.', why: 'Quotas limit how many fish are caught, so the population can be replaced by reproduction. Seed banks and planting trees conserve plants, not fish.' },
      { sub: 'B19.2', q: 'Why is a very small population of an endangered species at extra risk?', options: ['It has little genetic variation, so a disease or change could wipe it out', 'It has too much food, so individuals overeat and become ill', 'It reproduces too quickly and soon runs out of space and food', 'It has no predators, so it never learns to escape from danger'], correct: 0, hint: 'Think about variation and survival.', why: 'Small populations have little genetic variation, so there may be no individuals able to survive a new disease or environmental change. Plenty of food, fast reproduction and lack of predators would not increase risk.' },
      { sub: 'B19.1', q: 'Which human activity destroys habitats?', options: ['Planting hedgerows', 'Setting up nature reserves', 'Building houses and roads on farmland and forest', 'Replanting forests'], correct: 2, hint: 'Land is taken over for people.', why: 'Building, agriculture, extraction of natural resources and freshwater and marine pollution all destroy habitats. The other options help conserve them.' },
      { sub: 'B19.1', q: 'Why does deforestation reduce biodiversity?', options: ['Habitats and food sources are lost, so many species cannot survive there', 'More light reaches the ground', 'Soil becomes richer in nutrients', 'Trees release more oxygen'], correct: 0, hint: 'Where do animals live and feed?', why: 'Removing the forest removes the habitats and food of many species, so they die or leave, and the number of species falls.' },
      { sub: 'B19.1', q: 'Which is an effect of deforestation on the atmosphere?', options: ['Oxygen increases', 'Carbon dioxide decreases', 'Nitrogen decreases', 'Carbon dioxide increases'], correct: 3, hint: 'Fewer trees photosynthesise.', why: 'With fewer trees less carbon dioxide is removed by photosynthesis, and burning or decay of the wood releases more.' },
      { sub: 'B19.1', q: 'Which human activity destroys habitats through freshwater pollution?', options: ['Monitoring species', 'Captive breeding', 'Fertiliser and untreated sewage running into rivers', 'Setting up seed banks'], correct: 2, hint: 'Which one adds harmful substances to water?', why: 'Fertiliser run-off and untreated sewage pollute rivers and lakes and destroy aquatic habitats. The other three are conservation methods.' },
      { sub: 'B19.2', q: 'How do fishing quotas help to conserve fish stocks?', options: ['They ban all fishing', 'They limit the mass of fish that can be caught, so enough fish remain to breed', 'They make nets with smaller holes', 'They add more fish to the sea'], correct: 1, hint: 'Quota means a fixed amount.', why: 'Quotas limit how many fish can be caught, so enough adults survive to reproduce and the population is maintained.' },
      { sub: 'B19.2', q: 'Which explains why conserving forests is important for people?', options: ['Forests provide medicines, timber and other resources, and keep the water cycle working', 'Forests stop all floods', 'Forests produce coal', 'Forests remove nitrogen from the air'], correct: 0, hint: 'Think about what forests supply.', why: 'Forests supply timber, medicines and food, protect soil, and help regulate the water cycle and climate. They reduce, but do not stop, flooding.' }
    ],
    written: [
      { sub: 'B19.1', q: 'Explain three undesirable effects of deforestation.', marks: 6, markScheme: ['Reduced biodiversity / extinction', 'because habitats / food sources are lost', 'Loss of soil / soil erosion', 'because roots no longer hold soil / rain washes soil away', 'Flooding', 'because less water absorbed by roots / transpired, more run-off', 'Increase in CO₂ in atmosphere', 'because less photosynthesis / trees burned or decompose releasing CO₂'], sup: true },
      { sub: 'B19.2', q: 'The number of a species of tortoise on an island has fallen to 200. Describe three ways this species could be conserved.', marks: 3, markScheme: ['Monitor numbers / protect habitat (e.g. nature reserve / national park)', 'Laws against hunting / patrols against poaching', 'Captive breeding and release into the wild', 'Remove introduced predators / species', 'Education of local people / tourists'] },
      { sub: 'B19.2', q: 'Explain why organisms become endangered, using three examples of human activities.', marks: 6, markScheme: ['Habitat destruction (e.g. clearing land for farming / housing)', 'removes food / shelter / breeding sites, so populations fall', 'Hunting / overharvesting', 'more individuals removed than can be replaced by reproduction', 'Pollution / introduced species / climate change', 'kills organisms / competition or predation / habitat becomes unsuitable'] },
      { sub: 'B19.2', q: 'Explain how a captive breeding programme and a seed bank help to conserve endangered species.', marks: 4, markScheme: ['Captive breeding: animals are bred in zoos / protected areas', 'to increase numbers, then released into the wild / to keep a population if the wild one is lost', 'Seed bank: seeds of (endangered) plants are stored (dried and frozen)', 'so the species can be grown again if lost in the wild / keeps genetic variety'] },
      { sub: 'B19.1', q: 'Explain how removing trees from a hillside can lead to flooding and loss of soil.', marks: 4, markScheme: ['Fewer roots to hold the soil together', 'so rain washes soil away (soil erosion)', 'Less water taken up by roots / less transpiration / less interception by leaves', 'so more water runs off quickly into rivers, causing flooding'] },
      { sub: 'B19.2', q: 'The number of nesting turtles on a beach was counted each year.\n(a) Calculate the percentage decrease between 2000 and 2010.\n(b) From 2010 the beach was protected. Suggest two ways the turtles could have been protected.', marks: 4, markScheme: ['(a) Decrease = 400 − 100 = 300', '300 ÷ 400 × 100 = 75%', '(b) Stop hunting / collecting eggs / laws with wardens', 'Protect the habitat / keep people, lights and dogs off the beach / hatch eggs in captivity and release the young / educate local people'], model: 'The decrease is 400 − 100 = 300, and 300 ÷ 400 × 100 = 75%. A law could stop people from hunting the turtles and collecting their eggs. The nesting habitat could be protected by keeping people and dogs off the beach.', table: { head: ['Year', 'Nesting turtles'], rows: [['2000', '400'], ['2005', '220'], ['2010', '100'], ['2015', '160'], ['2020', '250']] } }
    ]
  }

];
