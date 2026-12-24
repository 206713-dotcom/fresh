// Cambridge IGCSE Co-ordinated Sciences (Double Award) 0654, syllabus for 2025, 2026 and 2027: Chemistry C1–C12
// Original study content. Topic and subtopic numbering, Core outcomes (objectives) and Supplement outcomes (supplement) follow the syllabus.
// Schema: topics → subtopics (objectives, supplement, notes, keyTerms, worked, mistakes, examTips), questions (MCQ), written (structured).

export const CHEM = [
  {
    id: 'C1', strand: 'chem', emoji: '🧊',
    title: 'States of matter',
    subtitle: 'Solids, liquids and gases, changes of state, gas volume and diffusion',
    summary: 'All matter is made of tiny particles that are always moving. How close together they are and how fast they move decides whether a substance is a solid, a liquid or a gas. This topic uses the kinetic particle theory to explain changes of state, heating and cooling curves, gas volume and diffusion.',
    subtopics: [
      {
        id: 'C1.1', title: 'Solids, liquids and gases',
        objectives: [
          'State the distinguishing properties of solids, liquids and gases',
          'Describe the structure of solids, liquids and gases in terms of particle separation, arrangement and motion',
          'Describe changes of state in terms of melting, boiling, evaporating, freezing and condensing',
          'Describe the effects of temperature and pressure on the volume of a gas'
        ],
        supplement: [
          'Explain changes of state in terms of kinetic particle theory, including the interpretation of heating and cooling curves',
          'Explain, in terms of kinetic particle theory, the effects of temperature and pressure on the volume of a gas'
        ],
        notes: [
          {
            h: 'Properties of the three states',
            body: 'You can tell the three states apart by their **shape**, their **volume** and whether they can be **compressed** (squashed) or can **flow**.\n\n- A **solid** has a fixed shape and a fixed volume. It cannot flow and cannot be compressed.\n- A **liquid** has a fixed volume but no fixed shape: it takes the shape of the bottom of its container. It can flow but is almost impossible to compress.\n- A **gas** has no fixed shape and no fixed volume: it spreads out to fill the whole container. It flows easily and is easy to compress.',
            table: { head: ['Property', 'Solid', 'Liquid', 'Gas'], rows: [['Shape', 'Fixed', 'Takes shape of container', 'Fills container'], ['Volume', 'Fixed', 'Fixed', 'Not fixed'], ['Can it flow?', 'No', 'Yes', 'Yes'], ['Can it be compressed?', 'No (almost none)', 'No (almost none)', 'Yes, easily']] }
          },
          {
            h: 'Particle arrangement and motion',
            body: 'The **kinetic particle theory** says that all matter is made of tiny particles (atoms, molecules or ions) that are always moving. The three states differ in how far apart the particles are, how they are arranged and how they move.\n\n- **Solid**: particles are very close together (touching), in a **regular arrangement** (a lattice). They only **vibrate** about fixed positions.\n- **Liquid**: particles are still close together (mostly touching) but in an **irregular arrangement**. They **move around / slide past each other**.\n- **Gas**: particles are **far apart**, in a **random arrangement**. They move **quickly in all directions** (randomly) and in straight lines between collisions.\n\nThis explains the properties. A gas can be compressed because there is lots of empty space between its particles. A liquid flows because its particles can slide past one another, but it cannot be compressed because the particles are already touching.',
            table: { head: ['State', 'Separation', 'Arrangement', 'Motion'], rows: [['Solid', 'Very close', 'Regular', 'Vibrate about fixed positions'], ['Liquid', 'Close', 'Irregular / random', 'Move around each other'], ['Gas', 'Far apart', 'Random', 'Move quickly in all directions']] }
          },
          {
            h: 'Changes of state',
            body: 'Five changes of state are named in the syllabus:\n\n- **Melting**: solid → liquid, at the melting point.\n- **Freezing**: liquid → solid, at the same temperature as the melting point.\n- **Boiling**: liquid → gas, happening throughout the liquid (bubbles form inside it) at the boiling point.\n- **Evaporating**: liquid → gas, happening only at the **surface** of the liquid and at temperatures **below** the boiling point.\n- **Condensing**: gas → liquid.\n\nMelting, boiling and evaporating need energy to be taken in (they are endothermic). Freezing and condensing give energy out (they are exothermic).\n\nA pure substance melts and boils at **sharp, fixed** temperatures. An impure substance melts over a range of temperatures and usually at a lower temperature (and boils at a higher temperature). This is used to test purity (see C12.4).'
          },
          {
            h: 'Explaining changes of state with particles',
            sup: true,
            body: 'When a solid is heated, its particles gain kinetic energy and **vibrate more**. At the melting point, the particles have enough energy to **overcome some of the forces of attraction** holding them in fixed positions, so they can move around each other: the solid melts.\n\nWhen a liquid is heated, its particles move faster. At the boiling point, particles have enough energy to **overcome the forces of attraction** between them completely and escape as a gas.\n\nIn **evaporation**, only the particles at the surface with the **most energy** escape. This is why evaporation happens below the boiling point and why it cools the liquid left behind (the average kinetic energy of the remaining particles falls).\n\nCondensing and freezing are the reverse: particles lose energy, slow down and the forces of attraction pull them closer together.'
          },
          {
            h: 'Heating and cooling curves',
            sup: true,
            body: 'A **heating curve** is a graph of temperature against time as a substance is heated steadily.\n\n- On the **sloping** parts, the energy supplied increases the kinetic energy of the particles, so the **temperature rises**.\n- On the **flat** parts (plateaus), the substance is changing state. The energy supplied is used to **overcome the forces of attraction** between particles, not to make them move faster, so the **temperature stays constant**. Both states are present at the same time.\n\nThe first flat part is at the **melting point**, the second at the **boiling point**. The boiling plateau is usually longer, because separating the particles completely needs more energy than loosening them.\n\nA **cooling curve** is the reverse. On the flat parts, the substance is condensing or freezing. The temperature stays constant because **energy is released as forces of attraction form**, and this balances the energy lost to the surroundings.'
          },
          {
            h: 'Gas volume, temperature and pressure',
            body: 'For a fixed mass of gas:\n\n- **Increasing the temperature** (at constant pressure) **increases the volume**: the gas expands.\n- **Increasing the pressure** (at constant temperature) **decreases the volume**: the gas is compressed.\n\n**Particle explanation (Supplement):**\n\n- When the temperature rises, the particles gain kinetic energy and move **faster**. They hit the container walls **more often and harder**. If the pressure is to stay the same, the gas must expand so the particles spread out and the collisions with each area of wall become less frequent again.\n- When the pressure is increased, the particles are pushed **closer together** into a smaller space. There is plenty of empty space between gas particles, so the volume can decrease a lot.'
          }
        ],
        keyTerms: [
          ['Kinetic particle theory', 'The idea that all matter is made of tiny particles that are in constant motion; the amount of motion depends on the temperature.'],
          ['Melting point', 'The temperature at which a solid turns into a liquid; it is the same temperature as the freezing point of the liquid.'],
          ['Boiling point', 'The temperature at which a liquid turns into a gas throughout the liquid.'],
          ['Evaporation', 'A change from liquid to gas that happens only at the surface of a liquid, at temperatures below the boiling point.'],
          ['Condensation', 'The change of state from gas to liquid.'],
          ['Heating curve', 'A graph of temperature against time for a substance being heated; flat sections show changes of state.']
        ],
        worked: [
          {
            q: 'A substance melts at −39 °C and boils at 357 °C. State its physical state at (a) −50 °C, (b) 25 °C and (c) 400 °C. (3 marks)',
            steps: [
              'Below the melting point the substance is a solid.',
              'Between the melting point and the boiling point it is a liquid.',
              'Above the boiling point it is a gas.',
              'Compare each temperature: −50 °C is below −39 °C; 25 °C is between −39 °C and 357 °C; 400 °C is above 357 °C.'
            ],
            answer: '(a) solid, (b) liquid, (c) gas.'
          }
        ],
        mistakes: [
          'Saying particles in a solid “do not move”. They vibrate about fixed positions.',
          'Saying particles in a liquid are “far apart”. They are close together, almost as close as in a solid; it is the arrangement (irregular) and motion that differ.',
          'Saying the particles themselves expand when a gas is heated. The particles do not get bigger; they move faster and further apart.',
          'Explaining a plateau on a heating curve by saying “the particles stop gaining energy”. Energy is still being taken in; it is used to overcome forces of attraction instead of raising the temperature.'
        ],
        examTips: [
          'For particle descriptions, always cover all three things the syllabus lists: separation, arrangement and motion. Use the words “regular”, “irregular/random”, “vibrate” and “move around”.',
          'Use the phrase “overcome the forces of attraction between particles” in change-of-state answers. Avoid saying “bonds break” for a simple molecular substance melting.',
          'Evaporation versus boiling: evaporation happens only at the surface and below the boiling point; boiling happens throughout the liquid at the boiling point.'
        ]
      },
      {
        id: 'C1.2', title: 'Diffusion',
        objectives: [
          'Describe and explain diffusion in terms of kinetic particle theory'
        ],
        supplement: [
          'Describe and explain the effect of relative molecular mass on the rate of diffusion of gases'
        ],
        notes: [
          {
            h: 'What diffusion is',
            body: '**Diffusion** is the net movement of particles from a region of **higher concentration** to a region of **lower concentration**, as a result of their **random motion**.\n\nNobody has to stir or blow the particles. They move by themselves because they are always moving randomly and colliding. Over time, more particles move from the crowded region into the less crowded region than the other way, until they are **evenly spread out**.\n\nExamples:\n\n- The smell of perfume spreading across a room.\n- A purple crystal of potassium manganate(VII) in water: the colour slowly spreads through all the water.\n- Bromine vapour (brown) spreading to fill a gas jar of air.'
          },
          {
            h: 'Why gases diffuse faster than liquids',
            body: 'Diffusion is fast in **gases**, slower in **liquids** and almost zero in **solids**.\n\n- Gas particles move fast and have lots of space between them, so they spread out quickly.\n- Liquid particles move more slowly and keep bumping into the particles around them, so diffusion takes much longer.\n- Solid particles only vibrate about fixed positions, so they cannot spread out.\n\n**Higher temperature** makes diffusion faster in both gases and liquids, because the particles have more kinetic energy and move faster.'
          },
          {
            h: 'Relative molecular mass and rate of diffusion',
            sup: true,
            body: 'At the same temperature, all gas particles have the same **average kinetic energy**. Lighter particles must therefore be moving **faster** than heavier ones.\n\nSo: **the lower the relative molecular mass (Mr), the faster a gas diffuses.**\n\nThe classic experiment: cotton wool soaked in concentrated **ammonia** solution is put in one end of a long glass tube, and cotton wool soaked in concentrated **hydrochloric acid** in the other end at the same time. The two gases diffuse along the tube and react where they meet to form a **white ring** (a white solid) of ammonium chloride:\n\nNH3(g) + HCl(g) → NH4Cl(s)\n\nThe ring forms **closer to the hydrochloric acid end**. Ammonia (Mr = 17) is lighter than hydrogen chloride (Mr = 36.5), so ammonia molecules move faster and travel further along the tube in the same time.',
            table: { head: ['Gas', 'Mr', 'Rate of diffusion'], rows: [['Hydrogen, H2', '2', 'Fastest'], ['Ammonia, NH3', '17', 'Fast'], ['Hydrogen chloride, HCl', '36.5', 'Slower'], ['Chlorine, Cl2', '71', 'Slowest of these']] }
          }
        ],
        keyTerms: [
          ['Diffusion', 'The net movement of particles from a region of higher concentration to a region of lower concentration, as a result of their random motion.'],
          ['Relative molecular mass (Mr)', 'The sum of the relative atomic masses of all the atoms in one molecule.'],
          ['Random motion', 'Movement of particles in all directions with no pattern, caused by collisions with other particles.']
        ],
        worked: [
          {
            q: 'Explain why bromine vapour spreads through a gas jar of air faster at 40 °C than at 20 °C. (3 marks)',
            steps: [
              'Name the process: diffusion, caused by the random movement of particles.',
              'At a higher temperature the particles have more kinetic energy, so they move faster.',
              'Faster-moving particles mix more quickly, so the bromine spreads in less time.'
            ],
            answer: 'At 40 °C the particles have more kinetic energy and move faster, so they diffuse and mix more quickly.'
          }
        ],
        mistakes: [
          'Saying “heavier gases diffuse faster because they have more energy”. At the same temperature all gases have the same average kinetic energy; lighter molecules move faster.',
          'Putting the white ring in the middle of the tube. It forms nearer the end with the heavier gas (HCl).',
          'Forgetting the word “net” or “random”. Diffusion is the net movement caused by random motion.'
        ],
        examTips: [
          'In a diffusion experiment question, link three steps: lower Mr → molecules move faster → travel further in the same time.',
          'Quote the Mr values when you compare gases. Examiners reward the comparison, e.g. “NH3 has Mr 17, lower than HCl, 36.5”.',
          'If a question asks why diffusion is faster at a higher temperature, say the particles have more kinetic energy so they move faster.'
        ]
      }
    ],
    questions: [
      { sub: 'C1.1', q: 'Which statement describes the particles in a liquid?', options: ['Close together, irregular arrangement, moving around each other', 'Far apart, random arrangement, moving quickly in all directions', 'Close together, regular arrangement, vibrating about fixed positions', 'Far apart, regular arrangement, moving around each other'], correct: 0, hint: 'A liquid cannot be squashed, but it can flow.', why: 'Liquid particles are close together (so liquids cannot be compressed) but irregularly arranged and able to slide past each other (so liquids flow). Option B describes a gas and option C a solid. Option D is impossible: far apart particles would make the liquid easy to compress.' },
      { sub: 'C1.1', q: 'Which change of state happens only at the surface of a liquid and at a temperature below its boiling point?', options: ['Boiling', 'Condensing', 'Evaporating', 'Melting'], correct: 2, hint: 'A puddle dries up on a warm day without boiling.', why: 'Evaporation happens at the surface, below the boiling point, as the most energetic particles escape. Boiling happens throughout the liquid at the boiling point. Condensing is gas to liquid, and melting is solid to liquid.' },
      { sub: 'C1.1', q: 'A sample of a pure solid is heated at a steady rate. Its temperature stays constant at 80 °C for four minutes. What is happening during this time?', options: ['The particles are losing kinetic energy, so they slow down and move closer together', 'The energy supplied is overcoming forces of attraction between particles', 'No energy is being taken in by the substance until it has completely melted', 'The particles are getting bigger as they absorb the energy supplied'], correct: 1, hint: 'The heater is still on. Where is the energy going?', why: 'On a plateau the substance is melting. Energy is still taken in, but it is used to overcome the forces of attraction between particles instead of increasing their kinetic energy, so the temperature does not rise. Particles never get bigger, and they do not lose energy while being heated.', sup: true },
      { sub: 'C1.1', q: 'A balloon of gas is taken from a warm room into a cold freezer. The pressure stays the same. What happens to the balloon and why?', options: ['It gets bigger because the particles move faster', 'It gets bigger because the particles get larger', 'It gets smaller because the particles get smaller', 'It gets smaller because the particles move more slowly'], correct: 3, hint: 'Think about what temperature does to particle speed, not particle size.', why: 'Cooling lowers the kinetic energy of the gas particles, so they move more slowly and hit the walls less often and less hard, and the gas contracts. Particles never change size, so options B and C are wrong. Option A describes heating, not cooling.', sup: true },
      { sub: 'C1.1', q: 'Which property is shared by liquids and gases but NOT by solids?', options: ['They have a fixed volume', 'They can flow', 'They are easily compressed', 'They have a fixed shape'], correct: 1, hint: 'You can pour both water and air from one container to another.', why: 'Both liquids and gases can flow because their particles can move past each other. Only solids and liquids have a fixed volume, only gases are easily compressed, and only solids have a fixed shape.' },
      { sub: 'C1.1', q: 'The cooling curve of a liquid has a flat section at 63 °C. What is the best explanation of the flat section?', options: ['Energy released as forces of attraction form balances the energy lost to the surroundings', 'The liquid has stopped losing energy to the surroundings until all of it is solid', 'The particles stop moving completely at 63 °C, so their kinetic energy stays the same', 'The substance is boiling at 63 °C as it cools, changing from a liquid into a gas'], correct: 0, hint: 'The surroundings are still colder than the substance.', why: 'At the freezing point, forces of attraction form as the particles settle into a lattice, which releases energy. This balances the energy lost to the surroundings, so the temperature stays constant. Energy is still being lost (B is wrong), particles in a solid still vibrate (C is wrong), and a cooling liquid freezes, it does not boil (D).', sup: true },
      { sub: 'C1.1', q: 'A gas syringe contains 50 cm3 of air at room temperature. The plunger is pushed in while the temperature is kept constant. Which statement is correct?', options: ['The volume decreases because the particles are pushed closer together', 'The volume decreases because the particles get smaller', 'The volume stays the same because gases cannot be compressed', 'The volume increases because the particles move faster'], correct: 0, hint: 'There is a lot of empty space between gas particles.', why: 'Increasing the pressure on a gas at constant temperature pushes the particles closer together, reducing the volume. Gases are easily compressed because their particles are far apart. The particles do not change size, and at constant temperature their speed does not change.' },
      { sub: 'C1.1', q: 'Substance X melts at −7 °C and boils at 59 °C. What is the state of X at 25 °C?', options: ['Solid', 'Gas', 'A mixture of solid and gas', 'Liquid'], correct: 3, hint: 'Is 25 °C above or below each of the two values?', why: '25 °C is above the melting point (−7 °C), so X has melted, but below the boiling point (59 °C), so it has not boiled. X is therefore a liquid. (These are the values for bromine, which is a liquid at room temperature.)' },
      { sub: 'C1.2', q: 'A crystal of purple potassium manganate(VII) is placed at the bottom of a beaker of still water. After a day, all the water is pale purple. What causes this?', options: ['Convection currents caused by heating', 'Random motion of particles leading to diffusion', 'The crystal reacting with the water', 'Evaporation of the water'], correct: 1, hint: 'No one stirred the beaker.', why: 'The manganate(VII) ions and the water molecules move randomly and collide, so there is a net movement of the coloured particles from high to low concentration: diffusion. The water was not heated, and dissolving is not a reaction that makes a new substance.' },
      { sub: 'C1.2', q: 'Cotton wool soaked in concentrated aqueous ammonia is placed at one end of a 100 cm glass tube, and cotton wool soaked in concentrated hydrochloric acid at the other end. Where does the white ring of ammonium chloride form?', options: ['Exactly in the middle of the tube', 'Nearer the ammonia end', 'Nearer the hydrochloric acid end', 'At both ends at the same time'], correct: 2, hint: 'Compare Mr of NH3 and HCl.', why: 'NH3 (Mr 17) is lighter than HCl (Mr 36.5), so ammonia molecules move faster and travel further in the same time. The gases meet nearer the HCl end. Choosing “nearer the ammonia end” assumes the heavier gas moves faster, which is the wrong way round.', sup: true },
      { sub: 'C1.2', q: 'Which of these gases diffuses the fastest at room temperature? (Ar: H = 1, C = 12, N = 14, O = 16, Cl = 35.5)', options: ['Carbon dioxide, CO2', 'Methane, CH4', 'Oxygen, O2', 'Chlorine, Cl2'], correct: 1, hint: 'Work out each Mr. The lightest one wins.', why: 'Mr values: CO2 = 44, CH4 = 16, O2 = 32, Cl2 = 71. Methane has the lowest Mr, so its molecules move fastest at the same temperature and it diffuses fastest. Chlorine is the slowest.', sup: true },
      { sub: 'C1.2', q: 'Why does diffusion happen faster in a gas than in a liquid at the same temperature?', options: ['Gas particles are larger than liquid particles', 'Gas particles have forces of attraction pulling them along', 'Liquid particles cannot move at all', 'Gas particles are far apart and move fast, so they collide less often'], correct: 3, hint: 'Think about the space between particles.', why: 'Gas particles have lots of space between them and move quickly, so they spread out with fewer collisions slowing them down. Liquid particles do move (C is wrong), but they keep bumping into their close neighbours. Gas particles are not larger, and attraction does not drive diffusion.' },
      { sub: 'C1.1', q: 'Which statement describes the particles in a solid?', options: ['Far apart, moving quickly in random directions', 'Close together, sliding past each other', 'Close together in a regular arrangement, vibrating about fixed positions', 'Far apart in a regular arrangement'], correct: 2, hint: 'Solids keep their shape.', why: 'In a solid the particles are close together in a regular lattice and only vibrate about fixed positions. Particles that slide past each other describe a liquid; far apart and fast describes a gas.' },
      { sub: 'C1.1', q: 'What is the name of the change of state from gas to liquid?', options: ['Condensing', 'Evaporating', 'Freezing', 'Melting'], correct: 0, hint: 'Steam on a cold window.', why: 'A gas turning into a liquid is condensing. Evaporating and boiling are liquid to gas, freezing is liquid to solid and melting is solid to liquid.' },
      { sub: 'C1.1', q: 'Why can a gas be compressed easily but a liquid cannot?', options: ['Gas particles are smaller', 'There are large spaces between gas particles', 'Gas particles do not move', 'Liquid particles are lighter'], correct: 1, hint: 'Think about the spacing.', why: 'Gas particles are far apart, so pushing them closer is easy. Liquid particles are already touching. Particle size and mass do not explain this.' },
      { sub: 'C1.1', q: 'The temperature of a gas in a sealed container of fixed volume is raised. What happens to its pressure, and why?', options: ['It falls, because particles move more slowly', 'It stays the same, because the volume is fixed', 'It falls, because particles stick together', 'It rises, because particles move faster and hit the walls harder and more often'], correct: 3, hint: 'Faster particles collide more often.', why: 'At a higher temperature the particles have more kinetic energy, so they collide with the walls more often and with more force, raising the pressure.', sup: true },
      { sub: 'C1.2', q: 'Which pair of gases would diffuse at the same rate at the same temperature? (Ar: H = 1, C = 12, N = 14, O = 16)', options: ['N₂ and O₂', 'H₂ and O₂', 'CO and N₂', 'CO₂ and CH₄'], correct: 2, hint: 'Work out each Mr.', why: 'CO (12 + 16 = 28) and N₂ (2 × 14 = 28) have the same Mr, so their particles move at the same average speed at the same temperature. The other pairs have different Mr values.', sup: true },
      { sub: 'C1.2', q: 'Why does a drop of ink spread through still water even if it is not stirred?', options: ['The ink particles are attracted to the bottom', 'The water particles move randomly and collide with the ink particles, which spread out', 'The ink reacts with the water', 'The water evaporates'], correct: 1, hint: 'Random motion of particles.', why: 'Diffusion: the particles of ink and water move randomly and collide, so the ink spreads from where it is concentrated to where it is less concentrated.' }
    ],
    written: [
      { sub: 'C1.1', q: 'Describe the arrangement, separation and motion of particles in (a) a solid and (b) a gas.', marks: 4, markScheme: ['Solid: particles close together / touching', 'Solid: regular arrangement / lattice', 'Solid: particles vibrate about fixed positions', 'Gas: particles far apart', 'Gas: random arrangement and move quickly in all directions / randomly'], model: 'In a solid the particles are close together in a regular arrangement and only vibrate about fixed positions. In a gas the particles are far apart, randomly arranged and move quickly in all directions.' },
      { sub: 'C1.1', q: 'Solid stearic acid is heated from 20 °C to 90 °C at a steady rate. It melts at 69 °C. Sketch the shape of the heating curve in words and explain, using the kinetic particle theory, why the temperature stays constant while the stearic acid melts.', marks: 4, markScheme: ['Temperature rises, then a flat section / plateau at 69 °C, then rises again', 'During the flat section energy is still being supplied / absorbed', 'The energy is used to overcome forces of attraction between particles', 'So the kinetic energy (speed) of the particles does not increase / temperature stays constant', 'Solid and liquid are both present during the flat section'], sup: true, model: 'The temperature rises steadily, levels off at 69 °C while the solid melts, then rises again once all of it is liquid. During the flat part energy is still absorbed, but it is used to overcome the forces of attraction between the particles rather than to increase their kinetic energy, so the temperature stays constant.' },
      { sub: 'C1.1', q: 'A sealed syringe of gas is placed in a beaker of hot water. The plunger moves outwards. Explain this observation using the kinetic particle theory.', marks: 3, markScheme: ['Gas particles gain (kinetic) energy / move faster', 'Particles hit the walls/plunger more often and with more force', 'Gas expands / volume increases to keep the pressure constant / plunger pushed out'], sup: true },
      { sub: 'C1.2', q: 'A student places cotton wool soaked in concentrated aqueous ammonia at one end of a long glass tube and cotton wool soaked in concentrated hydrochloric acid at the other end. A white solid forms inside the tube after a few minutes.\n(a) Name the white solid.\n(b) State and explain where in the tube the white solid forms.', marks: 4, markScheme: ['(a) Ammonium chloride (NH4Cl)', '(b) Nearer the hydrochloric acid end', 'Ammonia has a lower Mr (17) than hydrogen chloride (36.5)', 'Ammonia molecules move faster / diffuse faster so travel further in the same time'], sup: true },
      { sub: 'C1.2', q: 'Describe and explain why the smell of perfume can be detected across a room a few minutes after the bottle is opened.', marks: 3, markScheme: ['Perfume evaporates / particles escape into the air as a gas', 'Particles move randomly / collide with air particles', 'Net movement from high concentration (near bottle) to low concentration (rest of room) / diffusion'] },
      { sub: 'C1.1', q: 'A beaker of water at room temperature slowly loses volume over several days. Name the process and explain it in terms of particles.', marks: 3, markScheme: ['Evaporation', 'Some particles at the surface have enough (kinetic) energy', 'to overcome the forces of attraction and escape into the air as a gas'] },
      { sub: 'C1.2', q: 'Hydrogen chloride (Mr 36.5) and ammonia (Mr 17) are released at opposite ends of a long glass tube. A white ring of ammonium chloride forms. State and explain where the ring forms.', marks: 3, markScheme: ['Nearer the hydrogen chloride end', 'Ammonia has a lower Mr / lighter molecules', 'so ammonia molecules move faster / diffuse faster and travel further in the same time'], sup: true }
    ]
  },
  {
    id: 'C2', strand: 'chem', emoji: '⚛️',
    title: 'Atoms, elements and compounds',
    subtitle: 'Elements, compounds and mixtures, atomic structure, isotopes, ionic, covalent and metallic bonding',
    summary: 'Everything is built from about 100 kinds of atom. This topic looks inside the atom (protons, neutrons and electrons), shows how electron arrangement links to the Periodic Table, and explains the three ways atoms join together: ionic, covalent and metallic bonding. The type of bonding explains the properties of a substance.',
    subtopics: [
      {
        id: 'C2.1', title: 'Elements, compounds and mixtures',
        objectives: [
          'Describe the differences between elements, compounds and mixtures'
        ],
        notes: [
          {
            h: 'Element, compound or mixture?',
            body: 'An **element** is a substance made of only **one type of atom**. It cannot be split into anything simpler by chemical means. Examples: iron, Fe; oxygen, O2; sulfur, S.\n\nA **compound** is a substance made of **two or more different elements chemically bonded together** in a **fixed ratio**. Examples: water, H2O; sodium chloride, NaCl; carbon dioxide, CO2.\n\nA **mixture** contains **two or more substances that are not chemically joined**. The amounts can vary. Examples: air, sea water, petroleum, brass.'
          },
          {
            h: 'How compounds differ from mixtures',
            body: '- A compound has a **fixed composition** (water is always H2O); a mixture can have any proportions.\n- A compound has **different properties** from the elements in it (sodium is a reactive metal and chlorine a toxic gas, but sodium chloride is table salt). A mixture keeps the properties of the substances in it.\n- A compound can only be separated by a **chemical reaction**. A mixture can be separated by **physical methods** such as filtration, distillation or chromatography.\n- Making a compound usually involves an **energy change** (heat given out or taken in). Making a mixture usually does not.\n\nExample: iron filings mixed with sulfur powder form a mixture. A magnet can pull the iron out. If the mixture is heated, the iron and sulfur react to form the compound **iron(II) sulfide**, FeS, which is not magnetic and cannot be separated with a magnet.',
            table: { head: ['', 'Element', 'Compound', 'Mixture'], rows: [['Types of atom', 'One', 'Two or more, bonded', 'Two or more substances, not bonded'], ['Composition', 'Fixed', 'Fixed ratio', 'Can vary'], ['Separated by', 'Cannot be split', 'Chemical reaction only', 'Physical methods']] }
          }
        ],
        keyTerms: [
          ['Element', 'A substance made of only one type of atom, which cannot be broken down into simpler substances by chemical means.'],
          ['Compound', 'A substance containing two or more different elements chemically bonded together in a fixed ratio.'],
          ['Mixture', 'Two or more substances that are not chemically combined and can be separated by physical methods.']
        ],
        worked: [
          { q: 'Classify each substance as an element, a compound or a mixture: (a) brass, (b) copper, (c) copper(II) oxide. (3 marks)', steps: ['(a) Brass is copper and zinc mixed together. They are not chemically combined in a fixed ratio, so it is a mixture.', '(b) Copper contains only copper atoms, so it is an element.', '(c) Copper(II) oxide, CuO, contains copper and oxygen chemically combined in a fixed ratio, so it is a compound.'], answer: '(a) mixture, (b) element, (c) compound' }
        ],
        mistakes: [
          'Calling O2 a compound because it has two atoms. Both atoms are oxygen, so O2 is an element (it is a molecule of an element).',
          'Calling air a compound. Air is a mixture of gases; its composition can vary.'
        ],
        examTips: [
          'When asked to classify particle diagrams: one type of atom → element; different atoms joined together → compound; different particles not joined → mixture.',
          'Give two differences when comparing a compound and a mixture, e.g. fixed ratio and separation by chemical means only.'
        ]
      },
      {
        id: 'C2.2', title: 'Atomic structure and the Periodic Table',
        objectives: [
          'Describe the structure of the atom as a central nucleus containing neutrons and protons, surrounded by electrons in shells',
          'State the relative charges and relative masses of a proton, a neutron and an electron',
          'Define proton number/atomic number as the number of protons in the nucleus of an atom',
          'Define mass number/nucleon number as the total number of protons and neutrons in the nucleus of an atom',
          'Determine the electronic configuration of elements with proton number 1 to 20, e.g. 2,8,3',
          'State that Group VIII noble gases have a full outer shell, that the number of outer-shell electrons equals the group number in Groups I to VII, and that the number of occupied shells equals the period number'
        ],
        notes: [
          {
            h: 'Inside the atom',
            body: 'An atom has a tiny, dense **nucleus** in the centre, which contains **protons** and **neutrons**. Around the nucleus are **electrons**, arranged in **shells** (energy levels).\n\nAlmost all the mass of an atom is in the nucleus. An atom has **no overall charge** because it has the same number of protons (positive) as electrons (negative).',
            table: { head: ['Particle', 'Relative mass', 'Relative charge', 'Where found'], rows: [['Proton', '1', '+1', 'Nucleus'], ['Neutron', '1', '0', 'Nucleus'], ['Electron', '1/1840 (almost 0)', '−1', 'Shells around the nucleus']] }
          },
          {
            h: 'Proton number and mass number',
            body: 'The **proton number** (atomic number), Z, is the **number of protons** in the nucleus of an atom. Every atom of the same element has the same proton number. It decides which element the atom is.\n\nThe **mass number** (nucleon number), A, is the **total number of protons and neutrons** in the nucleus.\n\nSo: **number of neutrons = mass number − proton number**.\n\nIn a neutral atom, number of electrons = number of protons.\n\nExample: an aluminium atom has proton number 13 and mass number 27. It has 13 protons, 13 electrons and 27 − 13 = 14 neutrons.'
          },
          {
            h: 'Electronic configuration',
            body: 'Electrons fill shells from the **inside out**. For the first 20 elements:\n\n- the **first** shell holds up to **2** electrons\n- the **second** shell holds up to **8**\n- the **third** shell holds **8** (for the elements up to calcium)\n- the remaining electrons go into the fourth shell.\n\nWrite the configuration as numbers separated by commas, e.g. sodium (11 electrons) is **2,8,1**; chlorine (17) is **2,8,7**; calcium (20) is **2,8,8,2**.',
            table: { head: ['Element', 'Proton number', 'Configuration'], rows: [['Hydrogen', '1', '1'], ['Carbon', '6', '2,4'], ['Oxygen', '8', '2,6'], ['Neon', '10', '2,8'], ['Magnesium', '12', '2,8,2'], ['Aluminium', '13', '2,8,3'], ['Sulfur', '16', '2,8,6'], ['Argon', '18', '2,8,8'], ['Potassium', '19', '2,8,8,1']] }
          },
          {
            h: 'Linking configuration to the Periodic Table',
            body: 'The electronic configuration tells you where an element sits in the Periodic Table:\n\n- **Number of occupied shells = period number.** Magnesium (2,8,2) has three shells, so it is in Period 3.\n- **Number of outer-shell electrons = group number** for Groups I to VII. Magnesium has 2 outer electrons, so it is in Group II.\n- **Group VIII noble gases have a full outer shell** (helium 2; neon 2,8; argon 2,8,8). This is why they are so unreactive.\n\nElements in the same group have the same number of outer electrons, which is why they have similar chemical properties (see C8).'
          }
        ],
        keyTerms: [
          ['Proton number (atomic number)', 'The number of protons in the nucleus of an atom.'],
          ['Mass number (nucleon number)', 'The total number of protons and neutrons in the nucleus of an atom.'],
          ['Electron shell', 'An energy level around the nucleus that can hold a fixed maximum number of electrons.'],
          ['Electronic configuration', 'The arrangement of electrons in the shells of an atom, e.g. 2,8,3.']
        ],
        worked: [
          {
            q: 'Magnesium has proton number 12 and mass number 24. Give the number of each particle and its electronic configuration, and say where it is in the Periodic Table. (4 marks)',
            steps: [
              'Protons = proton number = 12. Electrons = protons in a neutral atom = 12.',
              'Neutrons = mass number − proton number = 24 − 12 = 12.',
              'Fill shells in order: 2, then 8, then the rest: 12 = 2 + 8 + 2, so 2,8,2.',
              'Three occupied shells: Period 3. Two outer electrons: Group II.'
            ],
            answer: '12 protons, 12 neutrons, 12 electrons; configuration 2,8,2; Period 3, Group II.'
          }
        ],
        mistakes: [
          'Saying the electron has a relative mass of 0. It is very small (1/1840) but not zero; “negligible” is accepted.',
          'Mixing up mass number and proton number. The bigger number in the nuclear symbol is the mass number.',
          'Putting 8 electrons in the first shell. The first shell holds only 2.'
        ],
        examTips: [
          'Define mass number as the total number of protons AND neutrons. “Number of particles in the nucleus” alone may lose the mark.',
          'Check your configuration adds up to the proton number before moving on.'
        ]
      },
      {
        id: 'C2.3', title: 'Isotopes',
        objectives: [
          'Define isotopes as different atoms of the same element that have the same number of protons but different numbers of neutrons',
          'Interpret and use symbols for atoms, e.g. ¹²₆C, and ions, e.g. ³⁵₁₇Cl⁻'
        ],
        supplement: [
          'State that isotopes of the same element have the same chemical properties because they have the same number of electrons and therefore the same electronic configuration'
        ],
        notes: [
          {
            h: 'What isotopes are',
            body: '**Isotopes** are different atoms of the same element that have the **same number of protons** but **different numbers of neutrons**. So they have the same proton number but different mass numbers.\n\nExample: chlorine has two common isotopes, chlorine-35 and chlorine-37.\n\n- Chlorine-35: 17 protons, 18 neutrons, 17 electrons.\n- Chlorine-37: 17 protons, 20 neutrons, 17 electrons.\n\nCarbon-12 and carbon-14 are also isotopes: both have 6 protons, but carbon-12 has 6 neutrons and carbon-14 has 8.'
          },
          {
            h: 'Reading nuclear symbols for atoms and ions',
            body: 'A nuclear symbol shows the **mass number at the top left** and the **proton number at the bottom left** of the element symbol, e.g. ²⁷₁₃Al.\n\nFor an **ion**, the charge is shown at the top right. To find the number of electrons:\n\n- **positive ion**: electrons = protons − charge. ²⁴₁₂Mg²⁺ has 12 protons, 12 neutrons and 10 electrons.\n- **negative ion**: electrons = protons + charge. ³⁵₁₇Cl⁻ has 17 protons, 18 neutrons and 18 electrons.\n\nThe number of protons and neutrons never changes when an atom becomes an ion; only the number of electrons changes.',
            table: { head: ['Symbol', 'Protons', 'Neutrons', 'Electrons'], rows: [['¹²₆C', '6', '6', '6'], ['¹⁴₆C', '6', '8', '6'], ['²³₁₁Na⁺', '11', '12', '10'], ['³⁷₁₇Cl⁻', '17', '20', '18'], ['¹⁶₈O²⁻', '8', '8', '10']] }
          },
          {
            h: 'Why isotopes react in the same way',
            sup: true,
            body: 'Chemical reactions involve **electrons**, especially the outer-shell electrons. Isotopes of the same element have the **same number of protons**, so in a neutral atom they also have the **same number of electrons** and therefore the **same electronic configuration**.\n\nSo isotopes have the **same chemical properties**. For example, ³⁵Cl and ³⁷Cl both form Cl⁻ ions and both react with sodium to make sodium chloride.\n\nIsotopes do have slightly different **physical** properties (such as density) because their masses are different.'
          }
        ],
        keyTerms: [
          ['Isotopes', 'Different atoms of the same element that have the same number of protons but different numbers of neutrons.'],
          ['Ion', 'An atom or group of atoms that has gained or lost one or more electrons, so it carries an electrical charge.'],
          ['Nuclear symbol', 'An element symbol written with its mass number (top left) and proton number (bottom left).']
        ],
        worked: [
          {
            q: 'How many protons, neutrons and electrons are there in the ion ²⁷₁₃Al³⁺? (3 marks)',
            steps: [
              'The bottom number is the proton number: 13 protons.',
              'Neutrons = top number − bottom number = 27 − 13 = 14.',
              'The 3+ charge means 3 electrons have been lost: 13 − 3 = 10 electrons.'
            ],
            answer: '13 protons, 14 neutrons, 10 electrons.'
          }
        ],
        mistakes: [
          'Defining isotopes as “atoms with different numbers of neutrons”. You must also say same number of protons / same element.',
          'Saying isotopes have different chemical properties because their masses differ. Mass does not affect chemistry at this level; electron configuration does.',
          'Changing the number of protons when forming an ion. Only electrons are gained or lost.'
        ],
        examTips: [
          'For the Supplement point, give the full chain: same number of electrons → same electronic configuration (same outer electrons) → same chemical properties.',
          'In “complete the table” questions, work out protons from the bottom number first, then neutrons, then electrons using the charge.'
        ]
      },
      {
        id: 'C2.4', title: 'Ions and ionic bonds',
        objectives: [
          'Describe the formation of positive ions, known as cations, and negative ions, known as anions',
          'State that an ionic bond is a strong electrostatic attraction between oppositely charged ions',
          'Describe the formation of ionic bonds between elements from Group I and Group VII, including the use of dot-and-cross diagrams',
          'Describe the properties of ionic compounds: high melting and boiling points; good electrical conductivity when aqueous or molten and poor when solid; generally soluble in water'
        ],
        supplement: [
          'Describe the formation of ionic bonds between ions of metallic and non-metallic elements, including the use of dot-and-cross diagrams',
          'Explain in terms of structure and bonding the properties of ionic compounds: high melting and boiling points; good electrical conductivity when aqueous or molten and poor when solid',
          'Describe the giant lattice structure of ionic compounds as a regular arrangement of alternating positive and negative ions, exemplified by sodium chloride'
        ],
        notes: [
          {
            h: 'Forming ions',
            body: 'Atoms gain or lose electrons to get a **full outer shell** (a noble gas configuration).\n\n- **Metal atoms lose electrons** to form **positive ions**, called **cations**. Sodium, 2,8,1, loses one electron to form Na⁺, 2,8.\n- **Non-metal atoms gain electrons** to form **negative ions**, called **anions**. Chlorine, 2,8,7, gains one electron to form Cl⁻, 2,8,8.\n\nThe charge on the ion links to the group:',
            table: { head: ['Group', 'I', 'II', 'III', 'V', 'VI', 'VII'], rows: [['Electrons lost/gained', 'lose 1', 'lose 2', 'lose 3', 'gain 3', 'gain 2', 'gain 1'], ['Ion charge', '+1', '+2', '+3', '−3', '−2', '−1'], ['Example', 'Na⁺', 'Mg²⁺', 'Al³⁺', 'N³⁻', 'O²⁻', 'Cl⁻']] }
          },
          {
            h: 'The ionic bond and dot-and-cross diagrams',
            body: 'An **ionic bond** is a **strong electrostatic attraction between oppositely charged ions**.\n\nWhen sodium reacts with chlorine, **each sodium atom transfers one electron to a chlorine atom**. Both end up with a full outer shell.\n\nIn a **dot-and-cross diagram**, the electrons of one atom are drawn as dots and the other as crosses. For an ionic compound you draw the **ions**, not the atoms:\n\n- Na⁺ is drawn in square brackets with the charge outside, [Na]⁺, showing its full second shell (2,8) or no outer electrons.\n- Cl⁻ is drawn with 8 outer electrons (7 dots and 1 cross, the transferred electron) in square brackets, with the charge outside: [Cl]⁻.\n\nOther Group I / Group VII examples work the same way, e.g. LiF and KBr.'
          },
          {
            h: 'Ionic bonding beyond Groups I and VII',
            sup: true,
            body: 'Any metal can form ionic bonds with a non-metal. The numbers of ions must make the compound **neutral overall**.\n\n- **Magnesium oxide, MgO**: one Mg atom (2,8,2) transfers **two** electrons to one O atom (2,6), giving Mg²⁺ (2,8) and O²⁻ (2,8).\n- **Calcium chloride, CaCl2**: one Ca atom (2,8,8,2) transfers one electron to **each of two** Cl atoms, giving Ca²⁺ and 2Cl⁻.\n- **Sodium oxide, Na2O**: **two** Na atoms each give one electron to one O atom, giving 2Na⁺ and O²⁻.\n\nIn the dot-and-cross diagram, show every ion in brackets with its charge, the correct number of each ion, and the full outer shell of each ion.'
          },
          {
            h: 'Giant ionic lattices and their properties',
            body: 'Ionic compounds form a **giant ionic lattice**: a **regular arrangement of alternating positive and negative ions** in three dimensions. In **sodium chloride** each Na⁺ is surrounded by six Cl⁻ ions and each Cl⁻ by six Na⁺ ions.\n\n**Properties (Core):** high melting and boiling points; conduct electricity when **molten or aqueous** but not when **solid**; generally **soluble in water**.\n\n**Explanations (Supplement):**\n\n- **High melting/boiling points**: there are **many strong electrostatic attractions** between oppositely charged ions throughout the giant lattice, so **a lot of energy** is needed to overcome them.\n- **Conductivity**: to conduct, a substance needs **charged particles that can move**. In the solid the ions are held in fixed positions, so it does not conduct. When **molten or dissolved**, the lattice breaks up and the **ions are free to move**, so it conducts.\n\nNote: ionic compounds conduct because of moving **ions**, not moving electrons.'
          }
        ],
        keyTerms: [
          ['Cation', 'A positive ion, formed when an atom loses one or more electrons.'],
          ['Anion', 'A negative ion, formed when an atom gains one or more electrons.'],
          ['Ionic bond', 'A strong electrostatic attraction between oppositely charged ions.'],
          ['Giant ionic lattice', 'A regular three-dimensional arrangement of alternating positive and negative ions.']
        ],
        worked: [
          {
            q: 'Describe, in terms of electrons, how potassium (2,8,8,1) and chlorine (2,8,7) form potassium chloride. (3 marks)',
            steps: [
              'Potassium has one outer electron; it loses it to become K⁺ with configuration 2,8,8.',
              'Chlorine has seven outer electrons; it gains one to become Cl⁻ with configuration 2,8,8.',
              'The electron is transferred from potassium to chlorine, and the oppositely charged ions attract: this strong electrostatic attraction is the ionic bond.'
            ],
            answer: 'One electron transfers from K to Cl, giving K⁺ and Cl⁻ ions (both with full outer shells), which are held together by strong electrostatic attraction.'
          }
        ],
        mistakes: [
          'Saying molten sodium chloride conducts because “electrons move”. In ionic compounds it is the ions that move.',
          'Drawing a shared pair of electrons between Na and Cl. Ionic bonding is a transfer, not sharing.',
          'Forgetting the square brackets and charges in an ionic dot-and-cross diagram.',
          'Describing the ionic bond as “the transfer of electrons”. The transfer forms the ions; the bond is the attraction between them.'
        ],
        examTips: [
          'For melting point explanations use: “giant lattice”, “strong electrostatic attraction between oppositely charged ions”, “lots of energy needed to overcome”.',
          'For conductivity: “ions are in fixed positions in the solid” versus “ions are free to move when molten or in aqueous solution”.'
        ]
      },
      {
        id: 'C2.5', title: 'Simple molecules and covalent bonds',
        objectives: [
          'State that a covalent bond is formed when a pair of electrons is shared between two atoms leading to noble gas electronic configurations',
          'Describe the formation of covalent bonds in simple molecules, including H2, Cl2, H2O, CH4, NH3 and HCl, using dot-and-cross diagrams',
          'Describe in terms of structure and bonding the properties of simple molecular compounds: low melting and boiling points; poor electrical conductivity'
        ],
        supplement: [
          'Describe the formation of covalent bonds in simple molecules, including CH3OH, C2H4, O2, CO2 and N2, using dot-and-cross diagrams',
          'Explain in terms of structure and bonding the properties of simple molecular compounds: low melting and boiling points in terms of weak intermolecular forces; poor electrical conductivity'
        ],
        notes: [
          {
            h: 'Covalent bonds',
            body: 'A **covalent bond** forms when **a pair of electrons is shared between two atoms**. Sharing lets each atom reach a **noble gas electronic configuration** (a full outer shell). Covalent bonds form between **non-metal atoms**.\n\nThe shared pair is attracted to both nuclei, which holds the two atoms together. A covalent bond is **strong**.\n\nA group of atoms held together by covalent bonds is a **molecule**.'
          },
          {
            h: 'Dot-and-cross diagrams: single bonds (Core)',
            body: 'Draw the outer shells of the atoms overlapping, with each shared pair (one dot and one cross) in the overlap. Non-bonding pairs (lone pairs) stay on their own atom.',
            table: { head: ['Molecule', 'Shared pairs', 'What the diagram shows'], rows: [['H2', '1', 'One shared pair; each H has 2 electrons'], ['Cl2', '1', 'One shared pair; each Cl also has 3 lone pairs'], ['HCl', '1', 'One shared pair; Cl has 3 lone pairs'], ['H2O', '2', 'O shares one pair with each H; O has 2 lone pairs'], ['NH3', '3', 'N shares one pair with each H; N has 1 lone pair'], ['CH4', '4', 'C shares one pair with each of 4 H; no lone pairs']] }
          },
          {
            h: 'Double and triple bonds (Supplement)',
            sup: true,
            body: 'Some atoms share more than one pair:\n\n- **O2**: two pairs shared, a **double bond** (O=O). Each O also has 2 lone pairs.\n- **CO2**: carbon forms a **double bond with each oxygen** (O=C=O). C has no lone pairs; each O has 2 lone pairs.\n- **N2**: three pairs shared, a **triple bond** (N≡N). Each N has 1 lone pair.\n- **C2H4** (ethene): a **C=C double bond**, and each C forms single bonds to two H atoms.\n- **CH3OH** (methanol): C has three single bonds to H and one to O; O has a single bond to C, one to H, and 2 lone pairs.\n\nCheck your diagram: every atom except H should have 8 electrons in its outer shell; H has 2.'
          },
          {
            h: 'Properties of simple molecular substances',
            body: '**Simple molecular** substances, such as water, carbon dioxide and methane, are made of small separate molecules.\n\n- They have **low melting and boiling points**: many are gases or liquids at room temperature.\n- They have **poor electrical conductivity**.\n\n**Explanation (Supplement):**\n\n- The covalent bonds **inside** each molecule are strong, but the **intermolecular forces** (the forces of attraction **between** molecules) are **weak**. Melting or boiling only needs to overcome these weak forces, which takes **little energy**. The covalent bonds do **not** break.\n- They conduct poorly because the molecules are **uncharged**: there are **no ions or delocalised electrons** free to move.'
          }
        ],
        keyTerms: [
          ['Covalent bond', 'A bond formed when a pair of electrons is shared between two atoms, leading to noble gas electronic configurations.'],
          ['Molecule', 'A group of two or more atoms held together by covalent bonds.'],
          ['Intermolecular forces', 'Weak forces of attraction between separate molecules.'],
          ['Lone pair', 'A pair of outer-shell electrons that is not involved in bonding.']
        ],
        worked: [
          {
            q: 'Draw, in words, the dot-and-cross diagram of a water molecule and count its pairs of electrons. (3 marks)',
            steps: [
              'Oxygen (2,6) needs two more electrons; each hydrogen (1) needs one more.',
              'Oxygen shares one pair with each hydrogen: two single covalent bonds (each a dot and a cross).',
              'Oxygen’s other four outer electrons are two lone pairs, giving it eight outer electrons; each hydrogen has two.'
            ],
            answer: 'H–O–H with two bonding pairs and two lone pairs on oxygen; oxygen has 8 outer electrons and each hydrogen 2.'
          }
        ],
        mistakes: [
          'Saying covalent bonds break when water boils. Boiling overcomes the weak intermolecular forces; the O–H bonds stay intact.',
          'Saying simple molecular substances have low melting points because covalent bonds are weak. Covalent bonds are strong; it is the forces between molecules that are weak.',
          'Forgetting lone pairs on N, O or Cl in dot-and-cross diagrams.'
        ],
        examTips: [
          'Always say “weak forces between molecules” (or “intermolecular forces”) in melting point answers. That phrase is often the mark.',
          'For conductivity of simple molecules: “no ions / no free electrons / molecules have no overall charge”.'
        ]
      },
      {
        id: 'C2.6', title: 'Giant covalent structures',
        objectives: [
          'Describe the giant covalent structures of graphite and diamond'
        ],
        supplement: [
          'Relate the structures and bonding of graphite and diamond to their uses, limited to graphite as a lubricant and as an electrode, and diamond in cutting tools'
        ],
        notes: [
          {
            h: 'Diamond',
            body: 'Diamond is pure **carbon**. Each carbon atom forms **four strong covalent bonds** to four other carbon atoms, arranged in a **tetrahedral** shape. This makes a rigid **three-dimensional giant covalent structure** (a macromolecule).\n\nProperties:\n\n- **Very hard** and very high melting point, because a huge number of strong covalent bonds must be broken.\n- **Does not conduct electricity**: all four outer electrons of each carbon are used in bonding, so there are **no free (delocalised) electrons** and no ions.'
          },
          {
            h: 'Graphite',
            body: 'Graphite is also pure **carbon**, but with a different structure. Each carbon atom forms **three strong covalent bonds** to three other carbon atoms, making flat **layers of hexagonal rings**.\n\n- The fourth outer electron of each carbon is **delocalised**: it is free to move along the layers.\n- The layers are held together only by **weak forces** between the layers.\n\nProperties:\n\n- **Conducts electricity** because the delocalised electrons can move.\n- **Soft and slippery**, because the layers can slide over each other.\n- Very high melting point, because the strong covalent bonds within the layers must be broken to melt it.',
            table: { head: ['', 'Diamond', 'Graphite'], rows: [['Bonds per C atom', '4', '3'], ['Structure', '3D tetrahedral network', 'Layers of hexagons'], ['Free electrons?', 'No', 'Yes, one per C (delocalised)'], ['Hardness', 'Very hard', 'Soft, slippery'], ['Conducts electricity?', 'No', 'Yes']] }
          },
          {
            h: 'Linking structure to uses',
            sup: true,
            body: '- **Diamond in cutting tools** (drill tips, saws for stone): diamond is extremely hard because every atom is held by **four strong covalent bonds** in a rigid 3D network.\n- **Graphite as a lubricant**: the **layers slide over each other easily** because only weak forces hold the layers together.\n- **Graphite as an electrode** (e.g. in electrolysis): it **conducts electricity** because of its **delocalised electrons**, it has a **very high melting point**, and it is fairly **unreactive**.'
          }
        ],
        keyTerms: [
          ['Giant covalent structure', 'A structure in which a very large number of atoms are joined by strong covalent bonds in a continuous network.'],
          ['Delocalised electrons', 'Electrons that are not attached to one atom or bond and are free to move through a structure.'],
          ['Allotropes', 'Different structural forms of the same element, such as diamond and graphite.']
        ],
        worked: [
          { q: 'Graphite feels slippery and leaves a mark on paper. Use its structure to explain why. (3 marks)', steps: ['Describe the structure: the carbon atoms are in layers, with each atom bonded to three others.', 'State the forces: there are only weak forces between the layers.', 'Link to the property: the layers slide over each other and rub off onto the paper.'], answer: 'Graphite has layers of carbon atoms with weak forces between them, so the layers slide over each other and rub off.', sup: true }
        ],
        mistakes: [
          'Saying graphite is slippery because the covalent bonds are weak. The bonds within layers are strong; the forces between layers are weak.',
          'Saying diamond does not conduct “because it is covalent”. Give the reason: no delocalised electrons or ions.',
          'Saying graphite conducts because of ions. It is delocalised electrons.'
        ],
        examTips: [
          'Use the number of bonds per carbon in every answer: diamond 4, graphite 3.',
          'For a use question, always state the property and then explain it with structure, e.g. “lubricant: layers slide because weak forces between layers”.'
        ]
      },
      {
        id: 'C2.7', title: 'Metallic bonding',
        objectives: [
          'There are no Core learning outcomes in this subtopic; Core students should know the physical properties of metals from C9.1 (good conductors, malleable, ductile)'
        ],
        supplement: [
          'Describe metallic bonding as the electrostatic attraction between the positive ions in a giant metallic lattice and a “sea” of delocalised electrons',
          'Explain in terms of structure and bonding the properties of metals: good electrical conductivity and malleability'
        ],
        notes: [
          {
            h: 'The metallic bond',
            sup: true,
            body: 'In a metal, the atoms are packed closely in a regular **giant metallic lattice**. Each atom loses its outer-shell electrons, which become **delocalised**: they are free to move through the whole structure. This leaves **positive ions** in the lattice.\n\n**Metallic bonding** is the **electrostatic attraction between the positive ions in a giant metallic lattice and a “sea” of delocalised electrons**.\n\nThe attraction is strong, so most metals have high melting points.'
          },
          {
            h: 'Explaining the properties of metals',
            sup: true,
            body: '- **Good electrical conductivity**: the **delocalised electrons can move** through the lattice and carry charge when a potential difference is applied. (They also carry thermal energy, so metals are good thermal conductors.)\n- **Malleability** (can be hammered into shape) and **ductility** (can be drawn into wires): the positive ions are arranged in **layers**. When a force is applied, the **layers can slide over each other**. The sea of delocalised electrons moves with them and keeps holding the ions together, so the metal changes shape instead of shattering.\n\nCompare ionic compounds: if layers of ions are pushed, ions of the same charge line up and repel, so ionic crystals are brittle.'
          }
        ],
        keyTerms: [
          ['Metallic bonding', 'The electrostatic attraction between the positive ions in a giant metallic lattice and a sea of delocalised electrons.'],
          ['Malleable', 'Able to be hammered or pressed into shape without breaking.'],
          ['Ductile', 'Able to be drawn out into thin wires.']
        ],
        worked: [
          { q: 'Magnesium conducts electricity when solid and is malleable. Explain both properties using its structure. (4 marks)', steps: ['Structure: a giant lattice of positive magnesium ions in a sea of delocalised electrons.', 'Conducts: the delocalised electrons are free to move through the lattice, so they carry the current.', 'Malleable: the ions are in layers, and the layers can slide over each other when a force is applied.', 'The delocalised electrons keep holding the ions together, so the metal bends and does not shatter.'], answer: 'The delocalised electrons can move, so magnesium conducts. The layers of ions can slide over each other, so it is malleable.', sup: true }
        ],
        mistakes: [
          'Calling the particles in the lattice “atoms”. They are positive ions surrounded by delocalised electrons.',
          'Saying metals conduct because ions move. In a solid metal, only the electrons move.',
          'Saying metal layers slide because “bonds are weak”. The bonding is strong but non-directional; the layers slide and the electron sea keeps them bonded.'
        ],
        examTips: [
          'Two key phrases earn most marks: “positive ions” and “sea of delocalised electrons”.',
          'Malleability answer: “layers of ions slide over each other”.'
        ]
      }
    ],
    questions: [
      { sub: 'C2.1', q: 'Which of these is a compound?', options: ['Oxygen, O2', 'Air', 'Brass', 'Water, H2O'], correct: 3, hint: 'Look for different elements chemically joined in a fixed ratio.', why: 'Water contains hydrogen and oxygen chemically bonded in a fixed 2:1 ratio. O2 is an element (only oxygen atoms). Air and brass are mixtures: their components are not chemically joined and the proportions can vary.' },
      { sub: 'C2.1', q: 'Iron filings and sulfur powder are mixed. Which observation shows that a compound has formed after heating?', options: ['The product is no longer attracted to a magnet', 'The product is a mixture of grey and yellow', 'The iron can still be removed with a magnet', 'The mass of the solid is unchanged'], correct: 0, hint: 'A compound has different properties from its elements.', why: 'Iron(II) sulfide is a new substance with different properties: it is not magnetic. If iron could still be pulled out, or yellow and grey particles were still visible, it would still be a mixture. Mass is conserved in both cases, so it proves nothing.' },
      { sub: 'C2.2', q: 'An atom has 19 protons and a mass number of 39. How many neutrons and electrons does it have?', options: ['19 neutrons, 20 electrons', '20 neutrons, 19 electrons', '39 neutrons, 19 electrons', '20 neutrons, 20 electrons'], correct: 1, hint: 'Neutrons = mass number − proton number.', why: 'Neutrons = 39 − 19 = 20. A neutral atom has the same number of electrons as protons, so 19 electrons. This is potassium.' },
      { sub: 'C2.2', q: 'Element X has the electronic configuration 2,8,6. In which group and period of the Periodic Table is X?', options: ['Group VI, Period 3', 'Group III, Period 6', 'Group VI, Period 2', 'Group VIII, Period 3'], correct: 0, hint: 'Count the shells for the period and the outer electrons for the group.', why: 'Three occupied shells means Period 3. Six outer electrons means Group VI. X is sulfur. Option B swaps the two rules; option D adds the electrons in the last two shells.' },
      { sub: 'C2.2', q: 'What is the electronic configuration of a calcium atom (proton number 20)?', options: ['2,8,10', '2,8,9,1', '2,8,8,2', '2,10,8'], correct: 2, hint: 'For the first 20 elements: 2, then 8, then 8.', why: 'Calcium has 20 electrons: 2 in the first shell, 8 in the second, 8 in the third and 2 in the fourth. This matches Group II (2 outer electrons) and Period 4 (4 shells).' },
      { sub: 'C2.3', q: 'Which pair of atoms are isotopes of the same element?', options: ['¹⁴₆C and ¹⁴₇N', '⁴⁰₁₈Ar and ⁴⁰₂₀Ca', '²³₁₁Na and ²⁴₁₂Mg', '¹⁶₈O and ¹⁸₈O'], correct: 3, hint: 'Isotopes have the same bottom number.', why: 'Both oxygen atoms have 8 protons but different mass numbers (8 and 10 neutrons), so they are isotopes. The other pairs have different proton numbers, so they are different elements, even where the mass numbers are equal.' },
      { sub: 'C2.3', q: 'How many protons, neutrons and electrons are in the ion ³²₁₆S²⁻?', options: ['16 protons, 16 neutrons, 14 electrons', '16 protons, 16 neutrons, 18 electrons', '16 protons, 18 neutrons, 16 electrons', '18 protons, 16 neutrons, 18 electrons'], correct: 1, hint: 'A 2− charge means two extra electrons.', why: 'Protons = 16; neutrons = 32 − 16 = 16; the 2− charge means 2 electrons were gained, so 16 + 2 = 18 electrons. Option A subtracts electrons, which is what happens for a positive ion.' },
      { sub: 'C2.3', q: 'Why do chlorine-35 and chlorine-37 have the same chemical properties?', options: ['They have the same number of neutrons', 'They have the same mass number', 'They have the same electronic configuration', 'They have the same density'], correct: 2, hint: 'Which particles take part in reactions?', why: 'Both have 17 protons and therefore 17 electrons arranged 2,8,7. Reactions depend on electrons, so the chemistry is the same. They differ in neutrons and mass number, and density is a physical property.', sup: true },
      { sub: 'C2.4', q: 'Which statement best describes an ionic bond?', options: ['A shared pair of electrons between two atoms', 'A strong electrostatic attraction between oppositely charged ions', 'An attraction between positive ions and delocalised electrons', 'A weak force between molecules'], correct: 1, hint: 'Think “opposite charges attract”.', why: 'An ionic bond is the strong electrostatic attraction between oppositely charged ions. A is a covalent bond, C is metallic bonding, and D describes intermolecular forces.' },
      { sub: 'C2.4', q: 'Solid potassium iodide does not conduct electricity, but molten potassium iodide does. Why?', options: ['Electrons are free to move only in the molten state', 'The covalent bonds break when it melts', 'The ions are free to move only in the molten state', 'Molten potassium iodide contains free potassium atoms'], correct: 2, hint: 'Ionic compounds conduct using charged particles that can move.', why: 'In the solid, K⁺ and I⁻ ions are held in fixed positions in the lattice. When molten, the ions are free to move and carry charge. Ionic compounds do not conduct by electron movement and have no covalent bonds.', sup: true },
      { sub: 'C2.4', q: 'When magnesium reacts with oxygen to form magnesium oxide, what happens to the electrons?', options: ['Each magnesium atom transfers two electrons to an oxygen atom', 'Each oxygen atom transfers two electrons to a magnesium atom', 'Magnesium and oxygen share two pairs of electrons', 'Each magnesium atom transfers one electron to an oxygen atom'], correct: 0, hint: 'Mg is in Group II; O is in Group VI.', why: 'Mg (2,8,2) loses two electrons to become Mg²⁺ (2,8); O (2,6) gains two to become O²⁻ (2,8). Metals lose electrons, so B is backwards. Sharing (C) is covalent bonding. Transferring one electron (D) would not give either a full outer shell.', sup: true },
      { sub: 'C2.5', q: 'How many shared pairs of electrons and lone pairs are there in a molecule of ammonia, NH3?', options: ['3 shared pairs, 0 lone pairs', '3 shared pairs, 2 lone pairs', '4 shared pairs, 1 lone pair', '3 shared pairs, 1 lone pair'], correct: 3, hint: 'N has 5 outer electrons; three are used in bonds.', why: 'Nitrogen (2,5) shares one pair with each of the three H atoms, using 3 of its 5 outer electrons. The remaining 2 electrons form one lone pair, giving N a total of 8 outer electrons.' },
      { sub: 'C2.5', q: 'Which molecule contains a triple covalent bond?', options: ['O2', 'CO2', 'N2', 'C2H4'], correct: 2, hint: 'Which atom needs three more electrons to fill its outer shell?', why: 'Each N atom (2,5) needs three more electrons, so the two N atoms share three pairs: N≡N. O2 has a double bond, CO2 has two double bonds and C2H4 has one C=C double bond.', sup: true },
      { sub: 'C2.5', q: 'Why does methane, CH4, have a very low boiling point (−162 °C)?', options: ['The covalent bonds between C and H are weak', 'The intermolecular forces between methane molecules are weak', 'Methane is made of ions that are easily separated', 'Methane has a giant covalent structure'], correct: 1, hint: 'Boiling separates molecules from each other.', why: 'Boiling only overcomes the weak forces between methane molecules, which needs little energy. The C–H covalent bonds are strong and are not broken. Methane is simple molecular, not ionic or giant covalent.', sup: true },
      { sub: 'C2.6', q: 'Why is graphite used as a lubricant?', options: ['Each carbon atom forms four strong covalent bonds in a giant structure', 'It has a very high melting point because of its strong covalent bonds', 'It contains delocalised electrons that are free to move through its structure', 'Its layers can slide over each other because of weak forces between layers'], correct: 3, hint: 'Think about what makes it feel slippery.', why: 'Weak forces between the layers let them slide easily. Four bonds per atom describes diamond. The high melting point and delocalised electrons are true of graphite but explain its use as an electrode, not as a lubricant.', sup: true },
      { sub: 'C2.6', q: 'Which statement about diamond is correct?', options: ['Each carbon atom is covalently bonded to four others and there are no free electrons', 'Each carbon atom is covalently bonded to three others in flat layers', 'It conducts electricity because it has delocalised electrons', 'It is made of small separate molecules'], correct: 0, hint: 'Diamond is used for cutting and does not conduct.', why: 'In diamond every carbon uses all four outer electrons to bond to four other carbons in a 3D network, leaving no free electrons, so it does not conduct. B and C describe graphite. D is wrong: diamond is a giant covalent structure.' },
      { sub: 'C2.7', q: 'Which diagram description best represents metallic bonding?', options: ['Positive and negative ions in alternating positions', 'Positive ions surrounded by a sea of delocalised electrons', 'Separate molecules with weak forces between them', 'Atoms sharing pairs of electrons in a 3D network'], correct: 1, hint: 'Metal atoms lose their outer electrons.', why: 'In a metal, the outer electrons are delocalised and the remaining positive ions are held in a lattice by attraction to the electron sea. A is ionic, C is simple molecular and D is giant covalent.', sup: true },
      { sub: 'C2.7', q: 'Why can copper be drawn into wires?', options: ['Its electrons are fixed between pairs of atoms', 'Its ions repel each other strongly', 'Its layers of positive ions can slide over each other', 'It has a low melting point'], correct: 2, hint: 'Ductility means the shape can change without breaking.', why: 'Layers of positive ions can slide over each other while the delocalised electrons keep holding them together, so copper is ductile. Its electrons are not fixed (that would describe covalent bonds), and copper has a high melting point.', sup: true },
      { sub: 'C2.1', q: 'Which is a mixture?', options: ['Sodium chloride', 'Water', 'Oxygen', 'Air'], correct: 3, hint: 'Its parts are not chemically joined.', why: 'Air is a mixture of gases (mainly nitrogen and oxygen) that are not chemically combined. Sodium chloride and water are compounds; oxygen is an element.' },
      { sub: 'C2.2', q: 'What are the relative charge and relative mass of a neutron?', options: ['Charge +1, mass 1', 'Charge 0, mass 1', 'Charge −1, mass 1/1840', 'Charge 0, mass 1/1840'], correct: 1, hint: 'Neutral, about the same mass as a proton.', why: 'A neutron has no charge and a relative mass of 1. A proton is +1 with mass 1; an electron is −1 with a mass of about 1/1840.' },
      { sub: 'C2.2', q: 'An atom of an element has 3 occupied shells and 5 electrons in its outer shell. Which element is it?', options: ['Nitrogen', 'Phosphorus', 'Arsenic', 'Sulfur'], correct: 1, hint: 'Period 3, Group V.', why: 'Three shells means Period 3; five outer electrons means Group V. Its configuration is 2,8,5, so it has 15 protons: phosphorus.' },
      { sub: 'C2.4', q: 'What is the charge on an ion formed by a Group II atom?', options: ['2+', '2−', '1+', '6−'], correct: 0, hint: 'It loses its outer electrons.', why: 'A Group II atom has two outer electrons, which it loses to reach a noble gas configuration, forming a 2+ ion (for example Mg²⁺).' },
      { sub: 'C2.5', q: 'How many electrons are shared in a single covalent bond?', options: ['One', 'Two', 'Three', 'Four'], correct: 1, hint: 'A shared pair.', why: 'A single covalent bond is one shared pair of electrons, that is two electrons. A double bond shares two pairs (four electrons).' },
      { sub: 'C2.5', q: 'Why does hydrogen chloride gas have a low boiling point?', options: ['The covalent bonds in the molecules are weak', 'It is a giant structure', 'The forces between the molecules are weak, so little energy is needed to separate them', 'It contains ions'], correct: 2, hint: 'Boiling separates molecules, not atoms.', why: 'Boiling only overcomes the weak intermolecular forces between molecules; the covalent bonds inside the molecules are strong and do not break.', sup: true },
      { sub: 'C2.6', q: 'Why does graphite conduct electricity?', options: ['It has free ions', 'Each carbon forms four bonds', 'It is a metal', 'Each carbon atom has one delocalised electron that can move between the layers'], correct: 3, hint: 'Each carbon uses only three electrons in bonds.', why: 'In graphite each carbon atom bonds to three others, leaving one delocalised electron free to move and carry charge. This is why graphite is used as an electrode.', sup: true },
      { sub: 'C2.1', q: 'Which statement about a compound is correct?', options: ['It can be separated into its elements by filtration', 'It contains two or more elements that are not chemically joined', 'It contains two or more elements chemically combined in fixed proportions', 'It contains only one type of atom'], correct: 2, hint: 'Think about how the atoms are joined and in what ratio.', why: 'In a compound the elements are chemically combined, always in the same proportions. They can be separated only by a chemical reaction.' },
      { sub: 'C2.1', q: 'A box contains these four gases: neon, oxygen, methane and carbon dioxide. How many of them are elements?', options: ['1', '2', '3', '4'], correct: 1, hint: 'An element has only one type of atom.', why: 'Neon (Ne) and oxygen (O₂) contain only one type of atom, so they are elements. Methane (CH₄) and carbon dioxide (CO₂) are compounds.' },
      { sub: 'C2.1', q: 'Why is salt water a mixture and not a compound?', options: ['The salt and the water can be mixed in any proportion and separated by a physical method', 'The salt and the water have reacted to make a new substance', 'It always contains the same mass of salt', 'It contains more than one element'], correct: 0, hint: 'What happens when salt water is left in the sun?', why: 'The parts of a mixture are not chemically combined, can be in any proportion and can be separated physically, for example by evaporation or distillation.' },
      { sub: 'C2.1', q: 'A diagram shows particles that are all identical. Each particle is made of two atoms of different elements joined together. What does it show?', options: ['A pure element', 'A mixture of two elements', 'A mixture of two compounds', 'A pure compound'], correct: 3, hint: 'All the particles are the same, so is it pure or a mixture?', why: 'Identical particles mean a pure substance. Each one has two different elements joined together, so it is a compound, for example hydrogen chloride.' },
      { sub: 'C2.2', q: 'An atom has the electronic configuration 2,8,1. What is its proton number?', options: ['1', '3', '8', '11'], correct: 3, hint: 'In a neutral atom, protons = electrons.', why: '2 + 8 + 1 = 11 electrons. A neutral atom has equal numbers of protons and electrons, so the proton number is 11 (sodium).' },
      { sub: 'C2.2', q: 'Where is almost all of the mass of an atom found?', options: ['In the outer shell', 'In the nucleus', 'Spread evenly through the atom', 'In the electrons'], correct: 1, hint: 'Which particles have a relative mass of 1?', why: 'Protons and neutrons each have a relative mass of 1 and are in the nucleus. Electrons have almost no mass.' },
      { sub: 'C2.2', q: 'Elements P, Q and R have the configurations 2,1, 2,8,1 and 2,8,2. Which are in the same group of the Periodic Table?', options: ['P, Q and R', 'P and R', 'P and Q', 'Q and R'], correct: 2, hint: 'Look at the number of outer electrons.', why: 'P and Q both have one electron in the outer shell, so both are in Group I. Q and R are in the same period because both have three shells.' },
      { sub: 'C2.3', q: 'Which statement about the isotopes ¹²₆C and ¹⁴₆C is correct?', options: ['They have the same number of protons but different numbers of neutrons', 'They have different numbers of electrons', 'They are different elements', 'They have the same number of neutrons but different numbers of protons'], correct: 0, hint: 'The lower number is the proton number.', why: 'Both have 6 protons. Carbon-12 has 6 neutrons and carbon-14 has 8.' },
      { sub: 'C2.3', q: 'How many electrons are there in the ion ⁴⁰₂₀Ca²⁺?', options: ['18', '20', '22', '38'], correct: 0, hint: 'A 2+ ion has lost two electrons.', why: 'A calcium atom has 20 electrons. The Ca²⁺ ion has lost two, so it has 18.' },
      { sub: 'C2.3', q: 'An ion has 17 protons, 18 neutrons and 18 electrons. What is its symbol?', options: ['³⁵₁₈Ar', '³⁵₁₇Cl⁺', '³⁶₁₇Cl⁻', '³⁵₁₇Cl⁻'], correct: 3, hint: 'Compare the numbers of protons and electrons to find the charge.', why: 'The proton number 17 is chlorine. The mass number is 17 + 18 = 35. There is one more electron than protons, so the charge is 1−.' },
      { sub: 'C2.4', q: 'Element Y is in Group VII. What ion does it form when it reacts with sodium?', options: ['Y⁷⁻, by gaining seven electrons', 'Y⁻, by gaining one electron', 'Y⁺, by losing one electron', 'Y⁷⁺, by losing seven electrons'], correct: 1, hint: 'It has seven outer electrons. How many more fill the shell?', why: 'A Group VII atom has 7 outer electrons. It gains one electron to fill its outer shell and becomes an ion with a 1− charge.' },
      { sub: 'C2.4', q: 'A solid melts at 801 °C. It does not conduct electricity as a solid, but it does when dissolved in water. What type of bonding does it have?', options: ['Covalent, in a giant structure', 'Covalent, in simple molecules', 'Ionic', 'Metallic'], correct: 2, hint: 'What is free to move in the solution but not in the solid?', why: 'High melting point, and conducting only when molten or dissolved, are the properties of an ionic compound. Its ions are free to move only in the liquid or solution.' },
      { sub: 'C2.4', q: 'What is the charge on the ion that forms when an atom loses two electrons?', options: ['2+', '2−', '1+', '0'], correct: 0, hint: 'Electrons are negative. What is left when two are taken away?', why: 'The atom now has two more protons than electrons, so the ion is positive with a charge of 2+. Positive ions are called cations.' },
      { sub: 'C2.5', q: 'How many shared pairs of electrons are there in a molecule of methane, CH₄?', options: ['1', '2', '4', '8'], correct: 2, hint: 'Count the lines in its displayed formula.', why: 'Carbon shares one pair of electrons with each of four hydrogen atoms, so there are 4 shared pairs (8 electrons in all).' },
      { sub: 'C2.5', q: 'Substance Z is a liquid at room temperature, boils at 56 °C and never conducts electricity. What is its structure?', options: ['Giant covalent', 'Giant ionic', 'Giant metallic', 'Simple molecular'], correct: 3, hint: 'Low boiling point and no conduction.', why: 'Simple molecular substances have low melting and boiling points. They have no ions or free electrons, so they do not conduct electricity.' },
      { sub: 'C2.6', q: 'How many other carbon atoms is each carbon atom bonded to in graphite?', options: ['2', '3', '4', '6'], correct: 1, hint: 'Graphite has flat layers of hexagons.', why: 'In graphite each carbon atom forms three covalent bonds, which gives layers of hexagons. In diamond each carbon atom forms four.' },
      { sub: 'C2.6', q: 'Why does diamond have a very high melting point?', options: ['It has delocalised electrons that hold the layers together', 'Many strong covalent bonds must be broken', 'It has strong forces between its small molecules', 'It has ions with large charges'], correct: 1, hint: 'It is a giant structure. What holds the atoms together?', why: 'Diamond is a giant covalent structure. A lot of energy is needed to break its many strong covalent bonds.' },
      { sub: 'C2.6', q: 'Diamond does not conduct electricity but graphite does. What is the reason?', options: ['Diamond has layers that slide', 'Diamond has ions that cannot move', 'In diamond, all four outer electrons of each carbon atom are used in bonds', 'Diamond contains no electrons'], correct: 2, hint: 'What is free to move in graphite?', why: 'In diamond every outer electron is held in a covalent bond, so none is free to move. In graphite one electron from each atom is delocalised.', sup: true },
      { sub: 'C2.7', q: 'Which particles carry the electric current through a piece of solid copper?', options: ['Delocalised electrons', 'Copper atoms', 'Negative copper ions', 'Positive copper ions'], correct: 0, hint: 'They form the "sea" in the metallic structure.', why: 'The delocalised electrons move through the lattice when a voltage is applied. The positive ions stay in their places.', sup: true },
      { sub: 'C2.7', q: 'What holds the particles together in a metal?', options: ['Shared pairs of electrons between atoms', 'Weak forces between molecules', 'Attraction between positive and negative ions', 'Attraction between positive ions and delocalised electrons'], correct: 3, hint: 'Positive attracts negative. Which negative particles are in a metal?', why: 'Metallic bonding is the electrostatic attraction between the positive ions in the lattice and the sea of delocalised electrons.', sup: true },
      { sub: 'C2.7', q: 'Why can a sheet of aluminium be bent without breaking?', options: ['The ions move apart and the bonds break', 'Layers of ions can slide over each other and the bonding is kept', 'The electrons are fixed between two ions', 'The metal melts a little where it is bent'], correct: 1, hint: 'This property is called malleability.', why: 'When a force is applied, the layers slide, and the delocalised electrons still hold the ions together. So the metal changes shape without shattering.', sup: true },
      { sub: 'C2.7', q: 'A solid conducts electricity both when solid and when liquid. What type of substance is it?', options: ['An ionic compound', 'A simple molecular compound', 'A metal', 'Diamond'], correct: 2, hint: 'Ionic compounds conduct only when molten or dissolved.', why: 'Metals have delocalised electrons that can move in the solid and in the liquid, so they conduct in both states.', sup: true }
    ],
    written: [
      { sub: 'C2.2', q: 'Complete the description of an atom of fluorine, ¹⁹₉F.\n(a) State the number of protons, neutrons and electrons.\n(b) Give its electronic configuration.\n(c) Explain how the configuration shows the group and period of fluorine.', marks: 5, markScheme: ['9 protons', '10 neutrons', '9 electrons', 'Configuration 2,7', '7 outer electrons → Group VII and 2 shells → Period 2'] },
      { sub: 'C2.4', q: 'Lithium reacts with fluorine to form lithium fluoride, LiF.\n(a) Describe, in terms of electrons, how the ions in lithium fluoride form.\n(b) Explain why lithium fluoride has a high melting point.', marks: 5, markScheme: ['Lithium atom loses one electron to form Li⁺', 'Fluorine atom gains one electron to form F⁻', 'Electron transferred from lithium to fluorine / both ions have full outer shells / noble gas configuration', 'Giant ionic lattice with strong electrostatic attraction between oppositely charged ions', 'Large amount of energy needed to overcome these (many) attractions'], sup: true },
      { sub: 'C2.5', q: 'Carbon dioxide is a gas at room temperature and does not conduct electricity.\n(a) Describe the bonding in a molecule of carbon dioxide. You may describe a dot-and-cross diagram in words.\n(b) Explain why carbon dioxide has a low boiling point.', marks: 5, markScheme: ['Covalent bonding / shared pairs of electrons', 'Two double bonds / two shared pairs between C and each O', 'Each O has two lone pairs; C has no lone pairs / all atoms have 8 outer electrons', 'Simple molecules with weak intermolecular forces', 'Little energy needed to overcome the forces between molecules (covalent bonds do not break)'], sup: true },
      { sub: 'C2.6', q: 'Diamond and graphite are both forms of pure carbon. Use their structures to explain why diamond is used in cutting tools and graphite is used as an electrode.', marks: 4, markScheme: ['Diamond: each carbon atom covalently bonded to four other carbon atoms', 'Rigid 3D network of strong covalent bonds so very hard', 'Graphite: each carbon bonded to three others / one electron per carbon is delocalised', 'Delocalised electrons can move so graphite conducts electricity'], sup: true },
      { sub: 'C2.7', q: 'Describe metallic bonding and use it to explain why aluminium conducts electricity.', marks: 3, markScheme: ['Lattice of positive ions', 'In a sea of delocalised electrons, with electrostatic attraction between them', 'Delocalised electrons are free to move through the structure and carry charge'], sup: true },
      { sub: 'C2.4', q: 'Explain why sodium chloride has a high melting point and conducts electricity when molten but not when solid.', marks: 4, markScheme: ['Giant (ionic) lattice', 'strong electrostatic attraction between oppositely charged ions / many strong bonds to overcome, needing a lot of energy', 'In the solid the ions cannot move / are held in fixed positions', 'When molten the ions can move (and carry the current)'], sup: true },
      { sub: 'C2.3', q: 'Chlorine has two isotopes, ³⁵Cl and ³⁷Cl. State the numbers of protons, neutrons and electrons in an atom of ³⁷Cl (proton number 17), and explain why both isotopes react in the same way.', marks: 4, markScheme: ['17 protons', '20 neutrons', '17 electrons', 'Same number of electrons / same electronic configuration (2,8,7), so same chemical properties'], sup: true },
      { sub: 'C2.1', q: 'Iron filings and sulfur powder are mixed together. Some of the mixture is then heated strongly and iron(II) sulfide is formed.\n(a) Describe how the iron could be removed from the mixture before it is heated.\n(b) Explain why the iron cannot be removed in this way after heating.\n(c) Give one other difference between the mixture and the compound.', marks: 4, markScheme: ['(a) Use a magnet to attract the iron', '(b) Iron and sulfur have reacted / are chemically combined / have formed a compound', 'so the iron has lost its own properties / iron(II) sulfide is not magnetic (like iron)', '(c) The compound has fixed proportions; the mixture can have any proportions / the mixture still shows grey and yellow parts; the compound looks the same all through / the mixture can be separated physically; the compound cannot'], model: 'A magnet will attract the iron and leave the sulfur behind. After heating, the iron and sulfur are chemically combined in a compound, so the iron has lost its own properties and is not attracted to the magnet. The compound has fixed proportions of iron and sulfur, but the mixture can have any proportions.' },
      { sub: 'C2.1', q: 'Air, oxygen and carbon dioxide are gases. State whether each one is an element, a compound or a mixture, and give a reason for each answer.', marks: 3, markScheme: ['Air is a mixture: different gases / substances not chemically combined', 'Oxygen is an element: only one type of atom', 'Carbon dioxide is a compound: carbon and oxygen chemically combined / joined'], model: 'Air is a mixture because it contains different gases that are not chemically combined. Oxygen is an element because it contains only one type of atom. Carbon dioxide is a compound because it contains carbon and oxygen atoms chemically joined together.' },
      { sub: 'C2.2', q: 'An atom of element X has 15 protons and 16 neutrons.\n(a) State its mass number.\n(b) Give its electronic configuration.\n(c) State the group and period of X in the Periodic Table, and explain each answer.', marks: 5, markScheme: ['(a) 31', '(b) 2,8,5', '(c) Group V because it has 5 outer electrons / 5 electrons in the outer shell', 'Period 3', 'because it has 3 occupied electron shells'], model: 'The mass number is 15 + 16 = 31. The electronic configuration is 2,8,5. X is in Group V because it has 5 electrons in its outer shell, and it is in Period 3 because it has 3 occupied electron shells.' },
      { sub: 'C2.3', q: 'The table shows some information about three particles.\n(a) State which two particles are isotopes of the same element and explain your answer.\n(b) Particle 3 is an ion. Work out its charge.', marks: 4, markScheme: ['(a) Particles 1 and 2', 'They have the same number of protons (12)', 'but different numbers of neutrons', '(b) 2+ / it has two more protons than electrons'], model: 'Particles 1 and 2 are isotopes of the same element. They have the same number of protons, 12, but different numbers of neutrons. Particle 3 has 12 protons and 10 electrons, so it has two more protons than electrons and its charge is 2+.', table: { head: ['Particle', 'Protons', 'Neutrons', 'Electrons'], rows: [['1', '12', '12', '12'], ['2', '12', '14', '12'], ['3', '12', '12', '10']] } },
      { sub: 'C2.5', q: 'Ammonia, NH₃, is a covalent compound.\n(a) State what is meant by a covalent bond.\n(b) Describe the arrangement of outer-shell electrons in a molecule of ammonia. (Electronic configurations: N 2,5; H 1.)', marks: 4, markScheme: ['(a) A pair of electrons shared between two atoms', '(b) Three shared pairs / nitrogen shares one pair with each of three hydrogen atoms', 'One lone pair / two electrons not shared / one non-bonding pair on the nitrogen', 'Nitrogen has 8 outer electrons and each hydrogen has 2 / noble gas configurations'], model: 'A covalent bond is a pair of electrons shared between two atoms. In ammonia, nitrogen shares one pair of electrons with each of the three hydrogen atoms, which makes three shared pairs. Nitrogen also has one lone pair that is not shared. This gives nitrogen 8 outer electrons and each hydrogen 2, like a noble gas.' },
      { sub: 'C2.6', q: 'Compare the structures of diamond and graphite.', marks: 4, markScheme: ['Both are giant covalent structures / both contain only carbon atoms', 'Diamond: each carbon atom is bonded to four others; graphite: each is bonded to three others', 'Graphite has layers (of hexagons); diamond is a rigid three-dimensional network', 'In graphite there are weak forces between the layers'], model: 'Both are giant covalent structures made only of carbon atoms. In diamond each carbon atom is bonded to four others, but in graphite each carbon atom is bonded to three others. Graphite has layers of hexagons, while diamond is a rigid three-dimensional network. There are only weak forces between the layers in graphite.' },
      { sub: 'C2.7', q: 'Solid sodium metal conducts electricity. Solid sodium chloride does not, but molten sodium chloride does.\nExplain these three observations in terms of the particles present.', marks: 4, markScheme: ['Sodium metal has delocalised electrons that can move', 'In solid sodium chloride the ions are in fixed positions / cannot move', 'In molten sodium chloride the ions are free to move', 'Moving charged particles carry the current / charge'], model: 'Sodium metal has delocalised electrons that can move through the lattice. In solid sodium chloride the ions are held in fixed positions and cannot move. In molten sodium chloride the ions are free to move. A substance conducts only when it has moving charged particles to carry the current.', sup: true }
    ]
  },
  {
    id: 'C3', strand: 'chem', emoji: '⚖️',
    title: 'Stoichiometry',
    subtitle: 'Formulas, equations, relative masses, the mole, gas volumes and reacting masses',
    summary: 'Stoichiometry is the maths of chemistry. You learn to write formulas and balanced equations, work out relative masses, and use the mole to predict how much product a reaction makes or how much reactant it needs. These skills appear in almost every chemistry paper.',
    subtopics: [
      {
        id: 'C3.1', title: 'Formulas and equations',
        objectives: [
          'State the formulas of the elements and compounds named in the subject content',
          'Define the molecular formula of a compound as the number and type of atoms in one molecule',
          'Deduce the formula of a simple molecular compound from the relative numbers of atoms present in a model or a diagrammatic representation',
          'Construct word equations to show how reactants form products',
          'Balance and interpret simple symbol equations, including state symbols'
        ],
        supplement: [
          'Deduce the formula of an ionic compound from the relative numbers of the ions present in a model or a diagrammatic representation or from the charges on the ions',
          'Construct symbol equations with state symbols, including ionic equations',
          'Deduce the symbol equation with state symbols for a chemical reaction, given relevant information'
        ],
        notes: [
          {
            h: 'Molecular formulas',
            body: 'The **molecular formula** of a compound shows the **number and type of atoms in one molecule**. For example, ethanol is C2H6O (often written C2H5OH): each molecule has 2 carbon, 6 hydrogen and 1 oxygen atom.\n\nTo deduce a formula from a model or diagram, **count each type of atom in one molecule**. Write carbon first, then hydrogen, then other elements in most organic compounds; in simple inorganic compounds the more metallic or less electronegative element usually comes first (e.g. CO2, NH3, HCl).\n\nSome elements exist as **diatomic molecules**: H2, N2, O2, F2, Cl2, Br2, I2. Metals and noble gases are written as single atoms: Fe, Na, He.'
          },
          {
            h: 'Formulas of ionic compounds from charges',
            sup: true,
            body: 'An ionic compound has **no overall charge**, so the total positive charge must equal the total negative charge. Swap-and-drop is a quick method: the size of each charge becomes the number of the other ion, then simplify.\n\n- Al³⁺ and O²⁻ → Al2O3 (2 × +3 = +6; 3 × −2 = −6).\n- Ca²⁺ and Cl⁻ → CaCl2.\n- Mg²⁺ and O²⁻ → Mg2O2 → simplify to **MgO**.\n\nUse brackets when more than one of a **compound ion** is needed: Ca(OH)2, (NH4)2SO4, Fe(NO3)3.\n\nFrom a diagram of a lattice, count the ratio of the two ions and write the simplest whole-number ratio.',
            table: { head: ['Positive ions', 'Charge', 'Negative ions', 'Charge'], rows: [['Na⁺, K⁺, Ag⁺, NH4⁺', '+1', 'Cl⁻, Br⁻, I⁻, OH⁻, NO3⁻', '−1'], ['Mg²⁺, Ca²⁺, Cu²⁺, Zn²⁺, Fe²⁺, Pb²⁺', '+2', 'O²⁻, SO4²⁻, CO3²⁻', '−2'], ['Al³⁺, Fe³⁺', '+3', 'N³⁻', '−3']] }
          },
          {
            h: 'Word and symbol equations',
            body: 'A **word equation** names the reactants and products: magnesium + oxygen → magnesium oxide.\n\nA **symbol equation** uses formulas and must be **balanced**: the same number of each type of atom on both sides, because atoms are not created or destroyed.\n\nTo balance: write the correct formulas first and **never change them**. Then put numbers (coefficients) **in front** of formulas until each element balances.\n\nExample: Mg + O2 → MgO has 2 O on the left and 1 on the right. Put 2 in front of MgO, then 2 in front of Mg: **2Mg + O2 → 2MgO**.\n\n**State symbols**: (s) solid, (l) liquid, (g) gas, (aq) aqueous (dissolved in water).\n\nExample: CaCO3(s) + 2HCl(aq) → CaCl2(aq) + H2O(l) + CO2(g)'
          },
          {
            h: 'Ionic equations',
            sup: true,
            body: 'An **ionic equation** shows only the ions (and other particles) that actually **change** in a reaction. Ions that are in solution before and after, unchanged, are **spectator ions** and are left out.\n\nMethod:\n\n- Write the balanced symbol equation with state symbols.\n- Split every **aqueous** ionic compound into its ions. Do not split solids, liquids, gases or water.\n- Cross out ions that appear unchanged on both sides.\n\nExample: AgNO3(aq) + NaCl(aq) → AgCl(s) + NaNO3(aq)\n\nIons: Ag⁺ + NO3⁻ + Na⁺ + Cl⁻ → AgCl(s) + Na⁺ + NO3⁻\n\nIonic equation: **Ag⁺(aq) + Cl⁻(aq) → AgCl(s)**\n\nAnother example (displacement): Mg(s) + Cu²⁺(aq) → Mg²⁺(aq) + Cu(s). The charges must balance as well as the atoms.'
          }
        ],
        keyTerms: [
          ['Molecular formula', 'The number and type of atoms in one molecule of a compound.'],
          ['Balanced equation', 'A symbol equation with the same number of each type of atom on both sides.'],
          ['State symbols', 'Letters in brackets showing the physical state: (s), (l), (g) or (aq).'],
          ['Spectator ions', 'Ions present in a reaction mixture that do not change during the reaction.'],
          ['Ionic equation', 'An equation showing only the particles that take part in a reaction, with spectator ions left out.']
        ],
        worked: [
          {
            q: 'Balance the equation for the complete combustion of propane: C3H8 + O2 → CO2 + H2O',
            steps: [
              'Balance carbon first: 3 C on the left, so 3CO2.',
              'Balance hydrogen: 8 H on the left, so 4H2O.',
              'Count oxygen on the right: 3 × 2 + 4 × 1 = 10 O atoms.',
              '10 O atoms = 5 O2 molecules.'
            ],
            answer: 'C3H8 + 5O2 → 3CO2 + 4H2O'
          },
          {
            sup: true, q: 'Aqueous barium chloride is added to aqueous sodium sulfate and a white precipitate of barium sulfate forms. Write the ionic equation with state symbols.',
            steps: [
              'Full equation: BaCl2(aq) + Na2SO4(aq) → BaSO4(s) + 2NaCl(aq).',
              'Split aqueous compounds: Ba²⁺ + 2Cl⁻ + 2Na⁺ + SO4²⁻ → BaSO4(s) + 2Na⁺ + 2Cl⁻.',
              'Na⁺ and Cl⁻ are unchanged: they are spectator ions, so remove them.'
            ],
            answer: 'Ba²⁺(aq) + SO4²⁻(aq) → BaSO4(s)'
          }
        ],
        mistakes: [
          'Balancing by changing a formula, e.g. writing H2O2 instead of 2H2O. Only change the big numbers in front.',
          'Writing MgCl instead of MgCl2. Check the charges: Mg²⁺ needs two Cl⁻.',
          'Writing CaOH2 instead of Ca(OH)2. Brackets are needed for more than one compound ion.',
          'Splitting a precipitate or water into ions in an ionic equation.'
        ],
        examTips: [
          'If a question asks for state symbols, every species needs one; missing one usually loses the mark.',
          'Check an ionic equation: atoms balance AND total charge on each side is the same.'
        ]
      },
      {
        id: 'C3.2', title: 'Relative masses of atoms and molecules',
        objectives: [
          'Describe relative atomic mass, Ar, as the average mass of the isotopes of an element compared to 1/12th of the mass of an atom of carbon-12',
          'Define relative molecular mass, Mr, as the sum of the relative atomic masses; relative formula mass, Mr, is used for ionic compounds',
          'Calculate reacting masses in simple proportions (calculations will not involve the mole concept)'
        ],
        notes: [
          {
            h: 'Relative atomic mass, Ar',
            body: 'Atoms are far too light to weigh in grams, so chemists compare them with a standard: the **carbon-12** atom, which is given a mass of exactly 12.\n\n**Relative atomic mass, Ar**, is the **average mass of the isotopes of an element compared to 1/12th of the mass of an atom of carbon-12**.\n\nIt is an **average** because most elements are a mixture of isotopes. This is why some Ar values are not whole numbers. Chlorine is about 75% chlorine-35 and 25% chlorine-37, so its Ar is 35.5. Ar has **no units**.\n\nAr values are given on the Periodic Table in the exam.'
          },
          {
            h: 'Relative molecular mass and relative formula mass, Mr',
            body: '**Relative molecular mass, Mr**, is the **sum of the relative atomic masses** of all the atoms in a molecule. For **ionic** compounds, which are not made of molecules, the same sum is called the **relative formula mass** (also Mr).\n\nMultiply each Ar by the number of that atom in the formula; numbers outside brackets multiply everything inside.',
            table: { head: ['Substance', 'Working', 'Mr'], rows: [['H2O', '2(1) + 16', '18'], ['CO2', '12 + 2(16)', '44'], ['NaCl', '23 + 35.5', '58.5'], ['CaCO3', '40 + 12 + 3(16)', '100'], ['H2SO4', '2(1) + 32 + 4(16)', '98'], ['Ca(OH)2', '40 + 2(16 + 1)', '74'], ['(NH4)2SO4', '2(14 + 4) + 32 + 4(16)', '132']] }
          },
          {
            h: 'Reacting masses in simple proportion',
            body: 'Mass is **conserved** in a reaction: total mass of reactants = total mass of products. A balanced equation also tells you that reactants always react in **fixed proportions by mass**.\n\nIf you know one pair of masses, you can **scale** it. For example, 24 g of magnesium burns to make 40 g of magnesium oxide. So:\n\n- 12 g of magnesium makes 20 g (half as much),\n- 6 g makes 10 g,\n- 72 g makes 120 g (three times as much).\n\nThe same ratio method works from an equation using Mr values (see the worked example).'
          },
          {
            h: 'Concentration in g/dm³',
            body: 'The **concentration** of a solution tells you how much solute is dissolved in a fixed volume of solution. It can be measured in **g/dm³**:\n\nconcentration (g/dm³) = mass of solute (g) ÷ volume of solution (dm³)\n\nRemember **1 dm³ = 1000 cm³**, so divide a volume in cm³ by 1000 to get dm³.\n\nExample: 5.0 g of sodium chloride dissolved to make 250 cm³ of solution. Volume = 0.250 dm³. Concentration = 5.0 ÷ 0.250 = **20 g/dm³**.\n\n(This outcome is listed under C3.3 in the syllabus.)'
          }
        ],
        keyTerms: [
          ['Relative atomic mass (Ar)', 'The average mass of the isotopes of an element compared to 1/12th of the mass of an atom of carbon-12.'],
          ['Relative molecular mass (Mr)', 'The sum of the relative atomic masses of all the atoms in a molecule.'],
          ['Relative formula mass (Mr)', 'The sum of the relative atomic masses of all the atoms in the formula of an ionic compound.'],
          ['Conservation of mass', 'In a chemical reaction the total mass of the products equals the total mass of the reactants.']
        ],
        worked: [
          {
            q: 'Chlorine is 75% chlorine-35 and 25% chlorine-37. Show that its relative atomic mass is 35.5.',
            steps: [
              'Take 100 atoms: 75 have mass 35 and 25 have mass 37.',
              'Total mass = 75 × 35 + 25 × 37 = 2625 + 925 = 3550.',
              'Average = 3550 ÷ 100 = 35.5.'
            ],
            answer: 'Ar(Cl) = 35.5'
          },
          {
            q: 'Calcium carbonate decomposes: CaCO3 → CaO + CO2. What mass of calcium oxide is made from 50 g of calcium carbonate? (Ar: Ca = 40, C = 12, O = 16)',
            steps: [
              'Mr(CaCO3) = 40 + 12 + 48 = 100; Mr(CaO) = 40 + 16 = 56.',
              'From the equation, 1 CaCO3 gives 1 CaO, so 100 g of CaCO3 gives 56 g of CaO.',
              '50 g is half of 100 g, so the mass of CaO is half of 56 g.'
            ],
            answer: '28 g of calcium oxide'
          },
          { q: 'Calculate the relative formula mass of aluminium sulfate, Al₂(SO₄)₃. (Ar: Al = 27, S = 32, O = 16)', steps: ['Count the atoms. The 3 outside the bracket multiplies everything inside it: 2 Al, 3 S and 12 O.', 'Al: 2 × 27 = 54. S: 3 × 32 = 96. O: 12 × 16 = 192.', 'Add them: 54 + 96 + 192 = 342.'], answer: '342' },
          { q: '4.0 g of sodium hydroxide is dissolved in water to make 250 cm³ of solution. Calculate the concentration in g/dm³.', steps: ['Convert the volume: 250 cm³ ÷ 1000 = 0.250 dm³.', 'Concentration = mass ÷ volume.', 'Concentration = 4.0 ÷ 0.250 = 16 g/dm³.'], answer: '16 g/dm³' }
        ],
        mistakes: [
          'Forgetting to multiply the whole bracket, e.g. Ca(OH)2 = 40 + 16 + 1 = 57 (wrong) instead of 74.',
          'Giving Ar or Mr in grams. They are ratios and have no units.',
          'Forgetting to convert cm³ to dm³ before working out a concentration in g/dm³.'
        ],
        examTips: [
          'Show the Mr working, not just the answer: method marks are available.',
          'For simple proportion questions, write the known pair of masses first, then the scale factor.'
        ]
      },
      {
        id: 'C3.3', title: 'The mole and the Avogadro constant',
        objectives: [
          'State that concentration can be measured in g/dm³'
        ],
        supplement: [
          'State that the mole, mol, is the unit of amount of substance and that one mole contains 6.02 × 10²³ particles, e.g. atoms, ions, molecules; this number is the Avogadro constant',
          'Use the relationship amount of substance (mol) = mass (g) ÷ molar mass (g/mol) to calculate amount of substance, mass, molar mass, and relative atomic mass or relative molecular/formula mass',
          'Use the molar gas volume, taken as 24 dm³ at room temperature and pressure, r.t.p., in calculations involving gases',
          'Calculate stoichiometric reacting masses, limiting reactants and volumes of gases at r.t.p., including conversion between cm³ and dm³'
        ],
        notes: [
          {
            h: 'The mole',
            sup: true,
            body: 'The **mole** (symbol **mol**) is the unit of **amount of substance**. One mole of any substance contains **6.02 × 10²³ particles** (atoms, ions or molecules). This number is the **Avogadro constant**.\n\nThe mass of one mole of a substance is its **molar mass**, in **g/mol**. It is numerically equal to Ar or Mr:\n\n- 1 mol of carbon atoms has a mass of 12 g.\n- 1 mol of water molecules, H2O, has a mass of 18 g.\n\nBe clear which particles you mean: 1 mol of CO2 molecules contains 3 mol of atoms (1 mol C + 2 mol O).'
          },
          {
            h: 'The key equation',
            sup: true,
            body: '**amount of substance (mol) = mass (g) ÷ molar mass (g/mol)**\n\nRearranged:\n\n- mass (g) = amount (mol) × molar mass (g/mol)\n- molar mass (g/mol) = mass (g) ÷ amount (mol)\n\nIf you work out a molar mass, the Ar or Mr is the same number without units. You can then identify an unknown element from the Periodic Table.\n\nExample: 0.20 mol of an element has a mass of 13 g. Molar mass = 13 ÷ 0.20 = 65 g/mol, so Ar = 65: the element is **zinc**.',
            table: { head: ['Find', 'Use'], rows: [['Moles', 'mass ÷ molar mass'], ['Mass', 'moles × molar mass'], ['Molar mass', 'mass ÷ moles'], ['Number of particles', 'moles × 6.02 × 10²³'], ['Gas volume at r.t.p. (dm³)', 'moles × 24'], ['Moles of gas at r.t.p.', 'volume (dm³) ÷ 24']] }
          },
          {
            h: 'Molar gas volume',
            sup: true,
            body: 'One mole of **any gas** occupies **24 dm³** at **room temperature and pressure (r.t.p.)**. This is the **molar gas volume**. It is the same for every gas because gas particles are so far apart that their own size does not matter.\n\n- volume of gas (dm³) = moles × 24\n- moles of gas = volume (dm³) ÷ 24\n- In cm³: 1 mol = **24 000 cm³**. Divide cm³ by 1000 to get dm³.\n\nExample: 96 cm³ of oxygen = 0.096 dm³ = 0.096 ÷ 24 = **0.004 mol**.'
          },
          {
            h: 'Reacting masses and limiting reactants',
            sup: true,
            body: 'To work out the mass or volume of a product from an equation, use a three-step **mole method**:\n\n- **Step 1**: convert what you know into **moles**.\n- **Step 2**: use the **mole ratio** from the balanced equation.\n- **Step 3**: convert the moles you want into **mass** (× molar mass) or **gas volume** (× 24).\n\nA **limiting reactant** is the reactant that is **completely used up first**. It decides how much product forms. The other reactant is **in excess** (some is left over).\n\nTo find the limiting reactant: work out the moles of each reactant, divide each by its number in the balanced equation, and the **smaller** answer is the limiting reactant. Then do the product calculation from the limiting reactant only.'
          }
        ],
        keyTerms: [
          ['Mole', 'The unit of amount of substance; one mole contains 6.02 × 10²³ particles.'],
          ['Avogadro constant', 'The number of particles in one mole of a substance, 6.02 × 10²³.'],
          ['Molar mass', 'The mass of one mole of a substance, in g/mol; numerically equal to Ar or Mr.'],
          ['Molar gas volume', 'The volume occupied by one mole of any gas, 24 dm³ at room temperature and pressure.'],
          ['Limiting reactant', 'The reactant that is completely used up in a reaction and so limits the amount of product formed.']
        ],
        worked: [
          {
            sup: true, q: '25.0 g of calcium carbonate is heated until it has fully decomposed: CaCO3(s) → CaO(s) + CO2(g). Calculate (a) the mass of calcium oxide formed and (b) the volume of carbon dioxide at r.t.p. (Mr: CaCO3 = 100, CaO = 56)',
            steps: [
              'Moles of CaCO3 = 25.0 ÷ 100 = 0.250 mol.',
              'Mole ratio CaCO3 : CaO : CO2 = 1 : 1 : 1, so 0.250 mol CaO and 0.250 mol CO2.',
              '(a) Mass of CaO = 0.250 × 56 = 14.0 g.',
              '(b) Volume of CO2 = 0.250 × 24 = 6.00 dm³ (6000 cm³).'
            ],
            answer: '(a) 14.0 g of CaO; (b) 6.00 dm³ of CO2'
          },
          {
            sup: true, q: '0.48 g of magnesium reacts with excess hydrochloric acid: Mg(s) + 2HCl(aq) → MgCl2(aq) + H2(g). Calculate the volume of hydrogen made at r.t.p., in cm³. (Ar: Mg = 24)',
            steps: [
              'Moles of Mg = 0.48 ÷ 24 = 0.020 mol.',
              'Mole ratio Mg : H2 = 1 : 1, so 0.020 mol H2.',
              'Volume = 0.020 × 24 = 0.48 dm³.',
              'Convert: 0.48 × 1000 = 480 cm³.'
            ],
            answer: '480 cm³ of hydrogen'
          },
          {
            sup: true, q: '6.0 g of magnesium is heated in 2.4 dm³ of oxygen at r.t.p.: 2Mg(s) + O2(g) → 2MgO(s). Which reactant is limiting, and what mass of magnesium oxide forms? (Ar: Mg = 24, O = 16)',
            steps: [
              'Moles of Mg = 6.0 ÷ 24 = 0.25 mol. Moles of O2 = 2.4 ÷ 24 = 0.10 mol.',
              'Divide by the equation numbers: Mg 0.25 ÷ 2 = 0.125; O2 0.10 ÷ 1 = 0.10. Oxygen gives the smaller value, so O2 is limiting.',
              'Check: 0.25 mol Mg would need 0.125 mol O2, but only 0.10 mol is available.',
              'Mole ratio O2 : MgO = 1 : 2, so moles of MgO = 0.10 × 2 = 0.20 mol.',
              'Mr(MgO) = 24 + 16 = 40. Mass = 0.20 × 40 = 8.0 g.'
            ],
            answer: 'Oxygen is the limiting reactant; 8.0 g of MgO forms (0.05 mol, 1.2 g, of Mg is left over)'
          },
          {
            sup: true, q: 'How many atoms are there in 11 g of carbon dioxide? (Mr CO2 = 44; Avogadro constant = 6.02 × 10²³ /mol)',
            steps: [
              'Moles of CO2 = 11 ÷ 44 = 0.25 mol of molecules.',
              'Each CO2 molecule has 3 atoms, so moles of atoms = 0.25 × 3 = 0.75 mol.',
              'Number of atoms = 0.75 × 6.02 × 10²³ = 4.515 × 10²³.'
            ],
            answer: '4.52 × 10²³ atoms (to 3 significant figures)'
          },
          { q: '0.020 mol of a compound has a mass of 3.2 g. The compound is an oxide of iron. Calculate its molar mass and decide whether it is FeO or Fe₂O₃. (Ar: Fe = 56, O = 16)', steps: ['Rearrange: molar mass = mass ÷ amount.', 'Molar mass = 3.2 ÷ 0.020 = 160 g/mol.', 'Check each formula: FeO = 56 + 16 = 72. Fe₂O₃ = (2 × 56) + (3 × 16) = 112 + 48 = 160.'], answer: '160 g/mol, so it is Fe₂O₃', sup: true }
        ],
        mistakes: [
          'Using the equation numbers as masses, e.g. thinking 2Mg + O2 means 2 g of Mg reacts with 1 g of O2. The numbers are mole ratios.',
          'Forgetting the mole ratio step, so always assuming 1 : 1.',
          'Using 24 cm³ instead of 24 dm³ (24 000 cm³) for one mole of gas.',
          'Using 24 dm³ for a solid or liquid. The molar gas volume only works for gases.',
          'Doing the product calculation from the reactant in excess instead of the limiting reactant.'
        ],
        examTips: [
          'Lay out every mole calculation in the same three steps (moles → ratio → answer). Each step can earn a mark even if the final answer is wrong.',
          'Give the final answer to the same number of significant figures as the data (usually 2 or 3) and include units.',
          'If the question says “excess” for one reactant, the other one is limiting: base your calculation on that one.'
        ]
      }
    ],
    questions: [
      { sub: 'C3.1', q: 'What is the formula of aluminium sulfate? (Ions: Al³⁺, SO4²⁻)', options: ['AlSO4', 'Al2(SO4)3', 'Al3(SO4)2', 'Al2SO4'], correct: 1, hint: 'Find the lowest number of each ion that makes the total charge zero.', why: '2 × (+3) = +6 and 3 × (−2) = −6, so two Al³⁺ and three SO4²⁻: Al2(SO4)3. Al3(SO4)2 swaps the numbers the wrong way round (charge +9 and −4), and the others are not neutral.', sup: true },
      { sub: 'C3.1', q: 'Which equation is correctly balanced?', options: ['Fe2O3 + 3CO → 2Fe + 3CO2', 'Fe2O3 + CO → 2Fe + CO2', 'Fe2O3 + 2CO → 2Fe + 2CO2', 'Fe2O3 + 3CO → Fe + 3CO2'], correct: 0, hint: 'Count the oxygen atoms on each side.', why: 'Left: 2 Fe, 3 C, 3 + 3 = 6 O. Right: 2 Fe, 3 C, 6 O. Balanced. In B and C the oxygen does not balance, and in D the iron does not balance.' },
      { sub: 'C3.1', q: 'A model of a molecule shows 2 carbon atoms, 4 hydrogen atoms and 2 oxygen atoms. What is its molecular formula?', options: ['CH2O', 'C2H2O4', 'C4H2O2', 'C2H4O2'], correct: 3, hint: 'The molecular formula gives the actual number of each atom in one molecule.', why: 'Counting each atom gives C2H4O2 (ethanoic acid). CH2O is the simplest ratio, not the molecular formula; the other two have the numbers in the wrong places.' },
      { sub: 'C3.1', q: 'Which is the correct ionic equation for the reaction of zinc with aqueous copper(II) sulfate?', options: ['Zn(s) + SO4²⁻(aq) → ZnSO4(aq)', 'Zn²⁺(aq) + Cu(s) → Zn(s) + Cu²⁺(aq)', 'Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s)', 'Zn(s) + CuSO4(aq) → ZnSO4(aq) + Cu(s)'], correct: 2, hint: 'Sulfate ions are unchanged: they are spectators.', why: 'Zinc atoms give electrons to copper(II) ions; sulfate is a spectator so it is left out. Option D is the full equation, not the ionic one. Option B is the reverse reaction, which does not happen because zinc is more reactive. Option A wrongly shows sulfate taking part.', sup: true },
      { sub: 'C3.2', q: 'What is the relative formula mass of magnesium nitrate, Mg(NO3)2? (Ar: Mg = 24, N = 14, O = 16)', options: ['86', '148', '134', '110'], correct: 1, hint: 'The 2 outside the bracket multiplies both N and O.', why: '24 + 2 × (14 + 3 × 16) = 24 + 2 × 62 = 24 + 124 = 148. 86 forgets the 2 outside the bracket.' },
      { sub: 'C3.2', q: 'Why is the relative atomic mass of copper 63.5 and not a whole number?', options: ['Copper atoms each contain half a neutron in the nucleus', 'Copper is a mixture of isotopes, and Ar is an average', 'The electrons in each atom add 0.5 to the mass', 'It is measured relative to the mass of a hydrogen atom'], correct: 1, hint: 'Ar is defined as an average.', why: 'Natural copper is a mixture of copper-63 and copper-65, and Ar is the weighted average mass of the isotopes. There is no such thing as half a neutron, electrons add very little mass, and the standard is carbon-12, not hydrogen.' },
      { sub: 'C3.2', q: '32 g of sulfur reacts completely with 56 g of iron to form iron(II) sulfide. What mass of iron(II) sulfide is made when 8 g of sulfur reacts completely with iron?', options: ['22 g', '14 g', '88 g', '44 g'], correct: 0, hint: '8 g is a quarter of 32 g.', why: '32 g S + 56 g Fe → 88 g FeS (mass is conserved). 8 g is one quarter of 32 g, so 88 ÷ 4 = 22 g of FeS. 14 g is the mass of iron needed, not the product.' },
      { sub: 'C3.2', q: '3.0 g of potassium hydroxide is dissolved in water to make 200 cm³ of solution. What is the concentration?', options: ['0.6 g/dm³', '1.5 g/dm³', '600 g/dm³', '15 g/dm³'], correct: 3, hint: 'Convert 200 cm³ to dm³ first.', why: '200 cm³ = 0.200 dm³. Concentration = 3.0 ÷ 0.200 = 15 g/dm³. Dividing 3.0 by 200 without converting gives 0.015, and multiplying gives 600.' },
      { sub: 'C3.3', q: 'How many moles are in 9.0 g of water, H2O? (Ar: H = 1, O = 16)', options: ['2.0 mol', '0.50 mol', '162 mol', '0.90 mol'], correct: 1, hint: 'moles = mass ÷ molar mass', why: 'Mr(H2O) = 18, so moles = 9.0 ÷ 18 = 0.50 mol. 2.0 comes from dividing the wrong way (18 ÷ 9), and 162 from multiplying.', sup: true },
      { sub: 'C3.3', q: 'What volume does 0.15 mol of nitrogen gas occupy at r.t.p.?', options: ['0.15 dm³', '160 cm³', '3.6 dm³', '36 dm³'], correct: 2, hint: 'One mole of any gas occupies 24 dm³ at r.t.p.', why: 'Volume = 0.15 × 24 = 3.6 dm³ (3600 cm³). 160 cm³ comes from dividing 24 by 0.15 and confusing units; 36 dm³ is a decimal-place error.', sup: true },
      { sub: 'C3.3', q: '0.050 mol of an element has a mass of 3.2 g. What is the element? (Ar: Cu = 64, S = 32, O = 16, Zn = 65)', options: ['Oxygen', 'Sulfur', 'Zinc', 'Copper'], correct: 3, hint: 'molar mass = mass ÷ moles', why: 'Molar mass = 3.2 ÷ 0.050 = 64 g/mol, so Ar = 64: copper. Sulfur would need a mass of 1.6 g, and zinc 3.25 g.', sup: true },
      { sub: 'C3.3', q: '4.6 g of sodium reacts with excess water: 2Na + 2H2O → 2NaOH + H2. What volume of hydrogen forms at r.t.p.? (Ar: Na = 23)', options: ['4.8 dm³', '1.2 dm³', '2.4 dm³', '0.10 dm³'], correct: 2, hint: 'Two moles of Na give only one mole of H2.', why: 'Moles of Na = 4.6 ÷ 23 = 0.20 mol. Ratio Na : H2 = 2 : 1, so 0.10 mol H2. Volume = 0.10 × 24 = 2.4 dm³. 4.8 dm³ ignores the 2 : 1 ratio; 0.10 is moles, not volume.', sup: true },
      { sub: 'C3.3', q: 'How many molecules are in 0.25 mol of methane, CH4? (Avogadro constant = 6.02 × 10²³ /mol)', options: ['1.505 × 10²³', '6.02 × 10²³', '7.525 × 10²³', '2.408 × 10²⁴'], correct: 0, hint: 'Number of particles = moles × Avogadro constant.', why: '0.25 × 6.02 × 10²³ = 1.505 × 10²³ molecules. 7.525 × 10²³ is the number of atoms (5 atoms per molecule), not molecules. 2.408 × 10²⁴ comes from dividing by 0.25 instead of multiplying.', sup: true },
      { sub: 'C3.3', q: '2.4 g of magnesium is added to 0.40 g of oxygen gas: 2Mg + O2 → 2MgO. Which statement is correct? (Ar: Mg = 24, O = 16)', options: ['Magnesium is the limiting reactant', 'Neither reactant is in excess', 'Oxygen is in excess', 'Oxygen is the limiting reactant'], correct: 3, hint: 'Compare moles of each, divided by the number in the equation.', why: 'Mg = 2.4 ÷ 24 = 0.10 mol; O2 = 0.40 ÷ 32 = 0.0125 mol. 0.10 mol Mg would need 0.050 mol O2, but only 0.0125 mol is there, so oxygen runs out first and is limiting; magnesium is in excess.', sup: true },
      { sub: 'C3.1', q: 'What is the formula of calcium chloride? (Ions: Ca²⁺, Cl⁻)', options: ['CaCl', 'CaCl₂', 'Ca₂Cl', 'Ca₂Cl₃'], correct: 1, hint: 'The charges must cancel.', why: 'One Ca²⁺ needs two Cl⁻ ions to balance the charge, so the formula is CaCl₂.', sup: true },
      { sub: 'C3.1', q: 'Which state symbol is used for a substance dissolved in water?', options: ['(s)', '(l)', '(g)', '(aq)'], correct: 3, hint: 'Aqueous.', why: '(aq) means aqueous: dissolved in water. (s) solid, (l) liquid, (g) gas.' },
      { sub: 'C3.1', q: 'What number is needed in front of HCl to balance: Mg + __HCl → MgCl₂ + H₂?', options: ['1', '2', '3', '4'], correct: 1, hint: 'Count chlorine atoms on the right.', why: 'MgCl₂ has two chlorine atoms and H₂ two hydrogen atoms, so 2HCl balances both.' },
      { sub: 'C3.2', q: 'What is the relative formula mass of calcium carbonate, CaCO₃? (Ar: Ca = 40, C = 12, O = 16)', options: ['68', '84', '100', '116'], correct: 2, hint: '40 + 12 + 3 × 16.', why: 'Mr = 40 + 12 + (3 × 16) = 100.' },
      { sub: 'C3.2', q: '12 g of carbon burns to make 44 g of carbon dioxide. What mass of carbon dioxide is made from 3 g of carbon?', options: ['11 g', '22 g', '33 g', '176 g'], correct: 0, hint: 'Simple proportion.', why: '3 g is a quarter of 12 g, so a quarter of 44 g is made: 11 g.' },
      { sub: 'C3.3', q: 'What is the mass of 0.25 mol of sodium hydroxide, NaOH? (Ar: Na = 23, O = 16, H = 1)', options: ['4 g', '10 g', '40 g', '160 g'], correct: 1, hint: 'mass = moles × molar mass.', why: 'Mr of NaOH = 23 + 16 + 1 = 40 g/mol. Mass = 0.25 × 40 = 10 g.', sup: true },
      { sub: 'C3.3', q: 'How many moles of carbon dioxide are in 480 cm³ of the gas at r.t.p.?', options: ['0.02 mol', '0.2 mol', '20 mol', '11.5 mol'], correct: 0, hint: 'Convert to dm³ first; 1 mol = 24 dm³.', why: '480 cm³ = 0.480 dm³. 0.480 ÷ 24 = 0.02 mol.', sup: true }
    ],
    written: [
      { sub: 'C3.1', q: 'When aqueous lead(II) nitrate is added to aqueous potassium iodide, a yellow precipitate of lead(II) iodide forms. The other product stays in solution.\n(a) Write the balanced symbol equation with state symbols.\n(b) Write the ionic equation with state symbols.', marks: 4, markScheme: ['Correct formulas: Pb(NO3)2, KI, PbI2, KNO3', 'Balanced: Pb(NO3)2 + 2KI → PbI2 + 2KNO3', 'State symbols (aq), (aq), (s), (aq)', 'Ionic: Pb²⁺(aq) + 2I⁻(aq) → PbI2(s)'], sup: true },
      { sub: 'C3.2', q: 'A student heats 4.8 g of magnesium ribbon in a crucible. The mass of magnesium oxide formed is 8.0 g.\n(a) Calculate the mass of oxygen that reacted.\n(b) Predict the mass of magnesium oxide that would form from 1.2 g of magnesium. Show your working.\n(c) Calculate the relative formula mass of magnesium oxide. (Ar: Mg = 24, O = 16)', marks: 4, markScheme: ['(a) 8.0 − 4.8 = 3.2 g', '(b) 1.2 g is a quarter of 4.8 g', '8.0 ÷ 4 = 2.0 g', '(c) 24 + 16 = 40'] },
      { sub: 'C3.3', q: 'Iron is made in the blast furnace: Fe2O3 + 3CO → 2Fe + 3CO2.\nCalculate the mass of iron that can be made from 80 tonnes of iron(III) oxide. (Ar: Fe = 56, O = 16; 1 tonne = 1 000 000 g)', marks: 4, markScheme: ['Mr(Fe2O3) = 160', 'Moles of Fe2O3 = 80 000 000 ÷ 160 = 500 000 mol (or ratio method: 160 t gives 112 t)', 'Moles of Fe = 2 × 500 000 = 1 000 000 mol', 'Mass of Fe = 1 000 000 × 56 = 56 000 000 g = 56 tonnes'], sup: true, model: 'Mr(Fe2O3) = 2 × 56 + 3 × 16 = 160. Moles of Fe2O3 = 80 000 000 ÷ 160 = 500 000 mol. Moles of Fe = 2 × 500 000 = 1 000 000 mol. Mass of Fe = 1 000 000 × 56 = 56 000 000 g = 56 tonnes. A quicker way: 160 t of Fe2O3 gives 2 × 56 = 112 t of Fe, so 80 t gives 56 t of iron.' },
      { sub: 'C3.3', q: '1.30 g of zinc is added to 50 cm³ of dilute hydrochloric acid containing 0.0500 mol of HCl.\nZn(s) + 2HCl(aq) → ZnCl2(aq) + H2(g)\n(a) Show that zinc is the limiting reactant. (Ar: Zn = 65)\n(b) Calculate the volume of hydrogen formed at r.t.p., in cm³.', marks: 5, markScheme: ['Moles of Zn = 1.30 ÷ 65 = 0.0200 mol', '0.0200 mol Zn needs 0.0400 mol HCl', '0.0500 mol HCl is available, which is more than needed, so HCl is in excess / zinc is limiting', 'Moles of H2 = 0.0200 mol', 'Volume = 0.0200 × 24 000 = 480 cm³'], sup: true },
      { sub: 'C3.3', q: 'Calcium carbonate decomposes on heating: CaCO₃ → CaO + CO₂. Calculate the mass of calcium oxide and the volume of carbon dioxide at r.t.p. made from 25 g of calcium carbonate. (Ar: Ca = 40, C = 12, O = 16)', marks: 4, markScheme: ['Mr CaCO₃ = 100, so moles = 25 ÷ 100 = 0.25 mol', '1 : 1 ratio, so 0.25 mol CaO and 0.25 mol CO₂', 'Mass of CaO = 0.25 × 56 = 14 g', 'Volume of CO₂ = 0.25 × 24 = 6 dm³ (6000 cm³)'], model: 'n(CaCO₃) = 25 ÷ 100 = 0.25 mol. Mass CaO = 0.25 × 56 = 14 g. Volume CO₂ = 0.25 × 24 = 6.0 dm³.', sup: true },
      { sub: 'C3.1', q: 'Write a balanced symbol equation, with state symbols, for the reaction of solid magnesium with dilute hydrochloric acid to form aqueous magnesium chloride and hydrogen gas.', marks: 3, markScheme: ['Correct formulas: Mg, HCl, MgCl₂, H₂', 'Balanced: Mg + 2HCl → MgCl₂ + H₂', 'State symbols: Mg(s) + 2HCl(aq) → MgCl₂(aq) + H₂(g)'] },
      { sub: 'C3.2', q: 'Limestone is mostly calcium carbonate, CaCO₃. When it is heated strongly, it forms calcium oxide and carbon dioxide. (Ar: Ca = 40, C = 12, O = 16)\n(a) Calculate the relative formula mass of calcium carbonate.\n(b) 100 g of calcium carbonate makes 56 g of calcium oxide. Calculate the mass of calcium oxide made from 40 g of calcium carbonate.\n(c) Calculate the mass of carbon dioxide made at the same time.', marks: 5, markScheme: ['(a) 40 + 12 + (3 × 16) = 100', '(b) 40 ÷ 100 = 0.4', '0.4 × 56 = 22.4 g', '(c) Mass is conserved / total mass of products = mass of reactant / 100 g makes 44 g of carbon dioxide', '40 − 22.4 = 17.6 g / 0.4 × 44 = 17.6 g'], model: 'The relative formula mass is 40 + 12 + (3 × 16) = 100. 40 ÷ 100 = 0.4, so the mass of calcium oxide is 0.4 × 56 = 22.4 g. The total mass of the products equals the mass of the reactant, so the mass of carbon dioxide is 40 − 22.4 = 17.6 g.' },
      { sub: 'C3.3', q: 'A student heats 8.40 g of sodium hydrogencarbonate until it has fully decomposed.\n2NaHCO₃(s) → Na₂CO₃(s) + H₂O(g) + CO₂(g)\n(Ar: Na = 23, H = 1, C = 12, O = 16; 1 mol of gas has a volume of 24 dm³ at r.t.p.)\n(a) Calculate the amount, in mol, of sodium hydrogencarbonate used.\n(b) Calculate the mass of sodium carbonate made.\n(c) Calculate the volume of carbon dioxide made, in cm³ at r.t.p.', marks: 6, markScheme: ['(a) Mr of NaHCO₃ = 84', '8.40 ÷ 84 = 0.100 mol', '(b) Moles of Na₂CO₃ = 0.100 ÷ 2 = 0.0500 mol', '0.0500 × 106 = 5.30 g', '(c) 0.0500 × 24 = 1.2 dm³', '1.2 × 1000 = 1200 cm³'], model: 'The Mr of NaHCO₃ is 23 + 1 + 12 + 48 = 84. The amount is 8.40 ÷ 84 = 0.100 mol. The ratio is 2 : 1, so moles of Na₂CO₃ = 0.100 ÷ 2 = 0.0500 mol. The Mr of Na₂CO₃ is 106, so the mass is 0.0500 × 106 = 5.30 g. The volume of CO₂ is 0.0500 × 24 = 1.2 dm³. This is 1.2 × 1000 = 1200 cm³.', sup: true }
    ]
  },
  {
    id: 'C4', strand: 'chem', emoji: '🔋',
    title: 'Electrochemistry',
    subtitle: 'Electrolysis of molten and aqueous compounds, half-equations and hydrogen–oxygen fuel cells',
    summary: 'Electricity can break ionic compounds apart (electrolysis), and chemical reactions can make electricity (fuel cells). This topic shows what forms at each electrode, how charge moves around the circuit, and why hydrogen fuel cells are being used in some vehicles.',
    subtopics: [
      {
        id: 'C4.1', title: 'Electrolysis',
        objectives: [
          'Define electrolysis as the decomposition of an ionic compound, when molten or in aqueous solution, by the passage of an electric current',
          'Identify in simple electrolytic cells the anode as the positive electrode, the cathode as the negative electrode, and the electrolyte as the molten or aqueous substance that undergoes electrolysis',
          'Identify the products formed at the electrodes and describe the observations made during the electrolysis of molten lead(II) bromide, concentrated aqueous sodium chloride and dilute sulfuric acid, using inert electrodes made of platinum or carbon/graphite'
        ],
        supplement: [
          'Describe the transfer of charge during electrolysis: the movement of electrons in the external circuit, the loss or gain of electrons at the electrodes, and the movement of ions in the electrolyte',
          'Identify the products formed at the electrodes and describe the observations made during the electrolysis of aqueous copper(II) sulfate using carbon/graphite electrodes and when using copper electrodes',
          'State that metals or hydrogen are formed at the cathode and that non-metals (other than hydrogen) are formed at the anode',
          'Predict the identity of the products at each electrode for the electrolysis of a binary compound in the molten state',
          'Construct ionic half-equations for reactions at the cathode (showing gain of electrons as a reduction reaction)'
        ],
        notes: [
          {
            h: 'What electrolysis is',
            body: '**Electrolysis** is the **decomposition of an ionic compound, when molten or in aqueous solution, by the passage of an electric current**.\n\nAn electrolytic cell has:\n\n- an **electrolyte**: the molten or aqueous ionic substance that is broken down;\n- two **electrodes**, connected to a d.c. power supply. The **anode** is the **positive** electrode; the **cathode** is the **negative** electrode.\n\n**Inert electrodes** (platinum or carbon/graphite) do not react; they just carry the current.\n\nThe compound must be molten or dissolved because the **ions must be free to move**. A solid ionic compound cannot be electrolysed.\n\nMemory aid: **PANiC**: Positive Anode, Negative is Cathode. Positive ions (**cations**) move to the **cathode**; negative ions (**anions**) move to the **anode**.'
          },
          {
            h: 'Three Core examples (inert electrodes)',
            body: 'Learn the products and what you would **see** for each.',
            table: { head: ['Electrolyte', 'Cathode (−) product', 'Anode (+) product', 'Observations'], rows: [['Molten lead(II) bromide, PbBr2', 'Lead', 'Bromine', 'Silvery/grey liquid metal forms at the cathode; red-brown (orange-brown) fumes at the anode'], ['Concentrated aqueous sodium chloride', 'Hydrogen', 'Chlorine', 'Bubbles at both electrodes; pale yellow-green gas at the anode that bleaches damp litmus paper; solution becomes alkaline (sodium hydroxide)'], ['Dilute sulfuric acid', 'Hydrogen', 'Oxygen', 'Bubbles at both electrodes; about twice the volume of gas at the cathode as at the anode']] }
          },
          {
            h: 'Which product forms where?',
            sup: true,
            body: 'General rule: **metals or hydrogen form at the cathode**; **non-metals (other than hydrogen) form at the anode**.\n\n**Molten binary compounds** (two elements only) are simple: the only ions present are the metal ion and the non-metal ion. The **metal** forms at the cathode and the **non-metal** at the anode.\n\n- Molten potassium chloride → potassium (cathode) and chlorine (anode).\n- Molten zinc iodide → zinc (cathode) and iodine (anode).\n- Molten aluminium oxide → aluminium (cathode) and oxygen (anode).\n\n**Aqueous solutions** also contain H⁺ and OH⁻ ions from water, so hydrogen may form instead of a reactive metal (as with sodium chloride solution), and oxygen may form at the anode (as with dilute sulfuric acid or copper(II) sulfate).'
          },
          {
            h: 'Aqueous copper(II) sulfate',
            sup: true,
            body: '**With carbon/graphite (inert) electrodes:**\n\n- Cathode: **copper** is deposited as a **pink-brown coating**.\n- Anode: **bubbles of oxygen**.\n- The **blue colour of the solution fades**, because Cu²⁺ ions are removed. The solution becomes acidic.\n\n**With copper electrodes:**\n\n- Cathode: **copper is deposited**, so the cathode **gains mass**.\n- Anode: the copper anode **dissolves** (forms Cu²⁺ ions), so it **loses mass**. No gas forms.\n- The **blue colour stays the same**, because Cu²⁺ ions are added at the anode as fast as they are removed at the cathode. The mass gained by the cathode equals the mass lost by the anode.\n\nThis second set-up is used to **purify copper** and in **electroplating**.'
          },
          {
            h: 'How charge moves, and half-equations',
            sup: true,
            body: 'Charge is carried in **two different ways** in the circuit:\n\n- In the **external circuit** (wires), **electrons** flow from the anode, through the power supply, to the cathode.\n- In the **electrolyte**, **ions** move: cations to the cathode and anions to the anode.\n- At the **cathode**, positive ions **gain electrons** (this is **reduction**).\n- At the **anode**, negative ions **lose electrons** (this is oxidation).\n\nA **half-equation** shows what happens at one electrode. Cathode half-equations show **gain of electrons**:\n\n- Pb²⁺(l) + 2e⁻ → Pb(l)\n- Cu²⁺(aq) + 2e⁻ → Cu(s)\n- 2H⁺(aq) + 2e⁻ → H2(g)\n- Al³⁺ + 3e⁻ → Al\n\nCheck: the number of electrons equals the charge on the ion, and the charges balance on both sides.'
          }
        ],
        keyTerms: [
          ['Electrolysis', 'The decomposition of an ionic compound, when molten or in aqueous solution, by the passage of an electric current.'],
          ['Electrolyte', 'The molten or aqueous substance that undergoes electrolysis.'],
          ['Anode', 'The positive electrode.'],
          ['Cathode', 'The negative electrode.'],
          ['Inert electrode', 'An electrode, such as platinum or graphite, that does not react during electrolysis.'],
          ['Reduction', 'Gain of electrons (or loss of oxygen); happens at the cathode in electrolysis.']
        ],
        worked: [
          {
            sup: true, q: 'Predict the products at each electrode when molten calcium bromide, CaBr2, is electrolysed with inert electrodes, and write the cathode half-equation.',
            steps: [
              'The ions present are Ca²⁺ and Br⁻ (a molten binary compound, so no other ions).',
              'Ca²⁺ is attracted to the cathode, where metals form: calcium.',
              'Br⁻ is attracted to the anode, where non-metals form: bromine.',
              'At the cathode each Ca²⁺ gains two electrons.'
            ],
            answer: 'Cathode: calcium; anode: bromine. Ca²⁺ + 2e⁻ → Ca'
          },
          {
            sup: true, q: 'During the electrolysis of aqueous copper(II) sulfate with copper electrodes, the cathode gains 0.64 g. What happens to the mass of the anode and to the colour of the solution?',
            steps: [
              'At the cathode: Cu²⁺(aq) + 2e⁻ → Cu(s), so copper is deposited.',
              'At the copper anode, copper atoms lose electrons and go into solution as Cu²⁺ ions.',
              'The same number of electrons flows to the cathode as leaves the anode, so the same amount of copper is involved at each.',
              'Cu²⁺ removed at the cathode is replaced at the anode, so the concentration of Cu²⁺ is unchanged.'
            ],
            answer: 'The anode loses 0.64 g; the blue colour of the solution stays the same.'
          }
        ],
        mistakes: [
          'Saying electrons flow through the electrolyte. In the electrolyte, ions move; electrons only flow in the wires.',
          'Saying sodium forms at the cathode in aqueous sodium chloride. Hydrogen forms instead (sodium is too reactive).',
          'Writing half-equations with electrons on the wrong side: at the cathode, electrons are on the left (gained).',
          'Writing Cl instead of Cl2 or H instead of H2 for the gas products.'
        ],
        examTips: [
          'For “observations” questions, describe what you would see (bubbles, colour, solid forming), not just the name of the product.',
          'Use the terms “molten” or “aqueous” in the definition of electrolysis, and “decomposition” and “electric current”.',
          'When asked why a solid ionic compound cannot be electrolysed: “ions cannot move in the solid; they are in fixed positions”.'
        ]
      },
      {
        id: 'C4.2', title: 'Hydrogen–oxygen fuel cells',
        objectives: [
          'State that a hydrogen–oxygen fuel cell uses hydrogen and oxygen to produce electricity with water as the only chemical product'
        ],
        supplement: [
          'Describe the advantages and disadvantages of using hydrogen–oxygen fuel cells in comparison with gasoline/petrol engines in vehicles'
        ],
        notes: [
          {
            h: 'How a fuel cell works (overview)',
            body: 'A **fuel cell** produces electricity directly from a chemical reaction, without burning the fuel.\n\nIn a **hydrogen–oxygen fuel cell**, hydrogen is fed to one electrode and oxygen (from air) to the other. They react to produce **electricity**, with **water as the only chemical product**:\n\n2H2(g) + O2(g) → 2H2O(l)\n\nThe overall reaction is the same as burning hydrogen, but the energy is released as **electrical energy** rather than mostly as heat. A fuel cell keeps working as long as hydrogen and oxygen are supplied.'
          },
          {
            h: 'Fuel cells versus petrol engines',
            sup: true,
            body: 'Petrol (gasoline) engines burn hydrocarbons and release **carbon dioxide** (a greenhouse gas), and also **carbon monoxide**, **oxides of nitrogen** and unburnt hydrocarbons.',
            table: { head: ['Advantages of hydrogen fuel cells', 'Disadvantages of hydrogen fuel cells'], rows: [['Only product is water: no CO2 from the vehicle, so less contribution to climate change', 'Hydrogen is a gas, so it is difficult to store; it needs large, heavy, high-pressure tanks'], ['No carbon monoxide, oxides of nitrogen or particulates from the vehicle', 'Hydrogen is very flammable / explosive, so leaks are dangerous'], ['More efficient: more of the chemical energy becomes useful energy', 'Most hydrogen is made from fossil fuels (e.g. methane) or by electrolysis using electricity that may come from fossil fuels, which releases CO2'], ['Quiet, with fewer moving parts', 'Few hydrogen filling stations; fuel cells are expensive (they use catalysts such as platinum)']] }
          }
        ],
        keyTerms: [
          ['Fuel cell', 'A device that converts the chemical energy of a fuel and oxygen directly into electrical energy.'],
          ['Hydrogen–oxygen fuel cell', 'A fuel cell that uses hydrogen and oxygen to produce electricity, with water as the only chemical product.']
        ],
        worked: [
          {
            sup: true, q: 'Give one advantage and one disadvantage of using a hydrogen–oxygen fuel cell instead of a petrol engine in a car. (2 marks)',
            steps: [
              'Advantage: the only chemical product is water, so the car releases no carbon dioxide, carbon monoxide or oxides of nitrogen.',
              'Disadvantage: hydrogen is a gas that is hard to store safely in large amounts, and there are few refuelling stations.',
              'Another point to know: much hydrogen is made using fossil fuels, so it is not automatically carbon-free.'
            ],
            answer: 'Advantage: water is the only product, so no polluting gases from the car. Disadvantage: hydrogen is difficult to store and to refuel.'
          }
        ],
        mistakes: [
          'Saying hydrogen fuel cells are “completely pollution free”. The vehicle only emits water, but making the hydrogen may release CO2.',
          'Saying fuel cells burn hydrogen. They react hydrogen and oxygen without combustion.',
          'Saying the product is “hydrogen oxide” or “steam and CO2”. The only chemical product is water.'
        ],
        examTips: [
          'Give balanced answers: if asked for an advantage and a disadvantage, one of each, with a reason for each.',
          'A strong disadvantage answer links to the source of the hydrogen, e.g. “hydrogen is often made from methane, which releases carbon dioxide”.'
        ]
      }
    ],
    questions: [
      { sub: 'C4.1', q: 'Which statement about the electrodes in electrolysis is correct?', options: ['The anode is positive and attracts cations', 'The cathode is positive and attracts anions', 'The cathode is negative and attracts cations', 'The anode is negative and attracts anions'], correct: 2, hint: 'Opposite charges attract.', why: 'The cathode is the negative electrode, so it attracts positive ions (cations). The anode is positive and attracts negative ions (anions). Each wrong option gets either the charge or the type of ion wrong.' },
      { sub: 'C4.1', q: 'Why must lead(II) bromide be molten before it can be electrolysed?', options: ['So that electrons can flow through it', 'So that its ions are free to move', 'So that the bromine can evaporate', 'So that the covalent bonds can break'], correct: 1, hint: 'What carries the charge through an ionic compound?', why: 'In the solid, Pb²⁺ and Br⁻ ions are held in fixed positions. When molten, the ions can move to the electrodes and carry charge. Electrons do not flow through the electrolyte, and lead(II) bromide is ionic, not covalent.' },
      { sub: 'C4.1', q: 'Concentrated aqueous sodium chloride is electrolysed with inert electrodes. What forms at each electrode?', options: ['Cathode: hydrogen; anode: chlorine', 'Cathode: sodium; anode: chlorine', 'Cathode: hydrogen; anode: oxygen', 'Cathode: chlorine; anode: hydrogen'], correct: 0, hint: 'Sodium is too reactive to be produced from a solution.', why: 'Hydrogen forms at the cathode (from H⁺ in water) instead of sodium, and chlorine forms at the anode from the concentrated Cl⁻ ions. Sodium only forms when molten sodium chloride is electrolysed. Non-metals other than hydrogen never form at the cathode.' },
      { sub: 'C4.1', q: 'Dilute sulfuric acid is electrolysed with platinum electrodes. 30 cm³ of gas collects at the cathode. What gas collects at the anode, and roughly what volume?', options: ['Hydrogen, 15 cm³', 'Oxygen, 30 cm³', 'Oxygen, 60 cm³', 'Oxygen, 15 cm³'], correct: 3, hint: 'Water is H2O: twice as much hydrogen as oxygen.', why: 'Hydrogen forms at the cathode and oxygen at the anode, in a 2 : 1 volume ratio, so about 15 cm³ of oxygen. 60 cm³ gets the ratio the wrong way round.' },
      { sub: 'C4.1', q: 'Aqueous copper(II) sulfate is electrolysed with graphite electrodes. What is observed?', options: ['Pink-brown solid on the cathode, bubbles at the anode, blue colour fades', 'Bubbles at both electrodes, blue colour stays the same', 'Pink-brown solid on the anode, bubbles at the cathode, blue colour fades', 'Anode dissolves, cathode gains mass, blue colour stays the same'], correct: 0, hint: 'With inert electrodes, nothing replaces the Cu²⁺ removed from solution.', why: 'Copper is deposited on the cathode and oxygen bubbles off at the anode, so Cu²⁺ is removed and the blue fades. Option D describes copper electrodes, where the anode dissolves and keeps the colour constant. Metals never form at the anode.', sup: true },
      { sub: 'C4.1', q: 'Which is the correct half-equation for the reaction at the cathode when molten aluminium oxide is electrolysed?', options: ['Al → Al³⁺ + 3e⁻', 'Al³⁺ + 3e⁻ → Al', 'Al³⁺ → Al + 3e⁻', 'Al³⁺ + e⁻ → Al'], correct: 1, hint: 'At the cathode, positive ions gain electrons equal to their charge.', why: 'Each Al³⁺ ion gains three electrons to become an Al atom; this gain of electrons is reduction. Option A is oxidation (the reverse). Option C puts electrons on the wrong side, and D does not balance the charge.', sup: true },
      { sub: 'C4.1', q: 'Molten zinc chloride is electrolysed. How is charge carried through the molten zinc chloride?', options: ['By electrons moving through the liquid from the cathode to the anode', 'By zinc atoms moving to the cathode and chlorine atoms moving to the anode', 'By delocalised electrons moving freely through the liquid', 'By Zn²⁺ ions moving to the cathode and Cl⁻ ions moving to the anode'], correct: 3, hint: 'Electrons only travel through the wires.', why: 'In the electrolyte, charge is carried by moving ions: cations to the cathode and anions to the anode. Electrons flow only in the external circuit. Molten zinc chloride has no delocalised electrons and contains ions, not atoms.', sup: true },
      { sub: 'C4.1', q: 'Which molten compound would produce a gas at the anode and a metal at the cathode when electrolysed?', options: ['Potassium chloride', 'Glucose (C₆H₁₂O₆)', 'Sulfur', 'Pure copper metal'], correct: 0, hint: 'It must be an ionic compound of a metal and a non-metal.', why: 'Molten potassium chloride gives potassium at the cathode and chlorine gas at the anode. Glucose is a covalent compound and does not conduct. Sulfur and copper are elements, not ionic compounds, so they do not decompose.', sup: true },
      { sub: 'C4.2', q: 'What is the only chemical product of a hydrogen–oxygen fuel cell?', options: ['Carbon dioxide', 'Hydrogen peroxide', 'Water', 'Water and carbon dioxide'], correct: 2, hint: 'The reactants contain only H and O atoms.', why: 'Hydrogen and oxygen combine to make water: 2H2 + O2 → 2H2O. There is no carbon in the reactants, so no carbon dioxide can form.' },
      { sub: 'C4.2', q: 'Which is a disadvantage of hydrogen fuel cell cars compared with petrol cars?', options: ['They release carbon dioxide from the exhaust', 'They release oxides of nitrogen', 'They are less efficient than petrol engines', 'Hydrogen is difficult to store and transport safely'], correct: 3, hint: 'Think about hydrogen as a gas fuel.', why: 'Hydrogen is a flammable gas that needs large high-pressure tanks, so storage is difficult. Fuel cell cars do not release CO2 or NOx from the exhaust, and fuel cells are more efficient than petrol engines, so A, B and C are advantages turned upside down.', sup: true },
      { sub: 'C4.2', q: 'A company claims its hydrogen fuel cell buses cause “zero carbon emissions”. Which fact most weakens this claim?', options: ['Fuel cells produce water vapour as their only waste product', 'Most hydrogen is produced from methane, releasing carbon dioxide', 'Fuel cells produce electricity directly, without any combustion', 'Buses need regular servicing, like any other type of vehicle'], correct: 1, hint: 'Think about where the hydrogen comes from.', why: 'Making hydrogen from methane (or by electrolysis using fossil-fuel electricity) releases CO2, so the overall process is not carbon-free. Water vapour does not contain carbon, and producing electricity directly is an advantage.', sup: true },
      { sub: 'C4.1', q: 'What is the electrolyte in electrolysis?', options: ['The positive electrode', 'The wire in the external circuit', 'The molten or aqueous substance that undergoes electrolysis', 'The power supply'], correct: 2, hint: 'It contains ions that can move.', why: 'The electrolyte is the molten or aqueous ionic substance that is decomposed. The anode is the positive electrode and the cathode the negative one.' },
      { sub: 'C4.1', q: 'Molten lead(II) bromide is electrolysed. What is seen at the anode?', options: ['Red-brown bromine vapour', 'A silvery metal', 'Colourless bubbles of hydrogen', 'Nothing'], correct: 0, hint: 'Non-metals form at the anode.', why: 'Bromide ions lose electrons at the anode to form bromine, seen as a red-brown vapour. Lead forms at the cathode.' },
      { sub: 'C4.1', q: 'In the electrolysis of concentrated aqueous sodium chloride, what is made at the cathode?', options: ['Sodium', 'Chlorine', 'Oxygen', 'Hydrogen'], correct: 3, hint: 'Sodium is too reactive to be discharged from water.', why: 'Hydrogen is given off at the cathode because sodium is more reactive than hydrogen. Chlorine forms at the anode.' },
      { sub: 'C4.1', q: 'Which half-equation shows the reaction at the cathode in the electrolysis of aqueous copper(II) sulfate with carbon electrodes?', options: ['Cu → Cu²⁺ + 2e⁻', 'Cu²⁺ + 2e⁻ → Cu', '2H⁺ + 2e⁻ → H₂', 'Cu²⁺ → Cu + 2e⁻'], correct: 1, hint: 'Reduction is gain of electrons.', why: 'Copper ions gain two electrons at the cathode to form copper metal (reduction). The first option happens at a copper anode.', sup: true },
      { sub: 'C4.2', q: 'Which is an advantage of a hydrogen–oxygen fuel cell over a petrol engine?', options: ['Hydrogen is easy to store', 'Water is the only chemical product', 'Hydrogen is always made from renewable sources', 'Fuel cells never wear out'], correct: 1, hint: 'Look at the product.', why: 'The only chemical product is water, so no carbon dioxide or other pollutants come from the vehicle. Hydrogen is hard to store, is often made using fossil fuels, and fuel cells have a limited life.', sup: true },
      { sub: 'C4.1', q: 'Dilute sulfuric acid is electrolysed with inert electrodes. What are the products?', options: ['Hydrogen at the cathode, oxygen at the anode', 'Sulfur at the cathode, hydrogen at the anode', 'Oxygen at the cathode, hydrogen at the anode', 'Hydrogen at both electrodes'], correct: 0, hint: 'The water is decomposed.', why: 'Hydrogen is released at the cathode and oxygen at the anode, in a 2 : 1 ratio by volume.' },
      { sub: 'C4.2', q: 'What must be supplied to a hydrogen–oxygen fuel cell to keep it producing electricity?', options: ['Hydrogen and oxygen', 'Water and electricity', 'Petrol and air', 'Hydrogen and carbon dioxide'], correct: 0, hint: 'Look at the name.', why: 'A fuel cell keeps working for as long as hydrogen and oxygen are supplied. They react to form water, and electricity is produced.' },
      { sub: 'C4.2', q: 'Which equation shows the overall reaction in a hydrogen–oxygen fuel cell?', options: ['H₂ + O₂ → H₂O₂', 'C + O₂ → CO₂', '2H₂O → 2H₂ + O₂', '2H₂ + O₂ → 2H₂O'], correct: 3, hint: 'Water is the only product.', why: 'Hydrogen and oxygen combine to form water. The reverse equation, splitting water, is electrolysis.' }
    ],
    written: [
      { sub: 'C4.1', q: 'Molten lead(II) bromide is electrolysed using graphite electrodes.\n(a) Name the product at the cathode and at the anode.\n(b) Describe what would be observed at the anode.\n(c) Write the half-equation for the reaction at the cathode.\n(d) Explain why the electrolysis does not work when the lead(II) bromide is solid.', marks: 6, markScheme: ['(a) Cathode: lead', 'Anode: bromine', '(b) Red-brown / orange-brown fumes / gas / vapour', '(c) Pb²⁺ + 2e⁻ → Pb (correct species)', 'Balanced with 2e⁻', '(d) In the solid the ions are in fixed positions / cannot move (so cannot carry charge)'], sup: true },
      { sub: 'C4.1', q: 'Describe how charge is transferred around the circuit during the electrolysis of concentrated aqueous sodium chloride with inert electrodes. Include what happens at each electrode.', marks: 5, markScheme: ['Electrons move through the external circuit / wires', 'From the anode to the cathode (through the power supply)', 'Ions move through the electrolyte: positive ions to the cathode, negative ions to the anode', 'At the cathode H⁺ ions gain electrons / reduction / hydrogen gas forms', 'At the anode Cl⁻ ions lose electrons / chlorine gas forms'], sup: true },
      { sub: 'C4.1', q: 'A student electrolyses aqueous copper(II) sulfate using two copper electrodes. Describe and explain what happens to (a) the mass of each electrode and (b) the colour of the solution.', marks: 4, markScheme: ['Cathode gains mass because copper is deposited / Cu²⁺ + 2e⁻ → Cu', 'Anode loses mass because copper dissolves / forms Cu²⁺ ions', 'Blue colour stays the same', 'Because Cu²⁺ ions removed at the cathode are replaced at the anode at the same rate / concentration of Cu²⁺ unchanged'], sup: true },
      { sub: 'C4.2', q: 'Some buses use hydrogen–oxygen fuel cells instead of diesel engines. Discuss the advantages and disadvantages of using hydrogen–oxygen fuel cells in vehicles.', marks: 4, markScheme: ['Advantage: only product is water / no CO2 from the vehicle', 'Advantage: no CO / NOx / particulates, so less air pollution', 'Advantage: more efficient', 'Disadvantage: hydrogen difficult to store / needs high-pressure tanks / flammable or explosive', 'Disadvantage: hydrogen production may use fossil fuels / release CO2', 'Disadvantage: few refuelling stations / expensive'], sup: true },
      { sub: 'C4.1', q: 'Predict the products at each electrode when molten potassium iodide is electrolysed, and write the half-equation at the cathode.', marks: 3, markScheme: ['Cathode: potassium', 'Anode: iodine', 'K⁺ + e⁻ → K (potassium ions gain electrons)'], sup: true },
      { sub: 'C4.1', q: 'Concentrated aqueous sodium chloride is electrolysed with carbon electrodes. Name the product at each electrode and describe a test for each gas.', marks: 4, markScheme: ['Anode: chlorine', 'Test: bleaches damp (blue) litmus paper (turns red then white)', 'Cathode: hydrogen', 'Test: lighted splint gives a (squeaky) pop'] },
      { sub: 'C4.2', q: 'A hydrogen–oxygen fuel cell is used to power a forklift truck inside a warehouse.\n(a) Name the only chemical product of the fuel cell.\n(b) Explain why this truck is safer for the workers than a truck with a petrol engine.', marks: 3, markScheme: ['(a) Water', '(b) A petrol engine releases carbon monoxide / oxides of nitrogen', 'which is toxic / harmful to breathe (in a closed building)'], model: 'The only product is water. A petrol engine releases carbon monoxide, which is toxic to breathe, and the warehouse is a closed building.', sup: true },
      { sub: 'C4.1', q: 'Molten lead(II) bromide is electrolysed with carbon electrodes.\n(a) State what is meant by the electrolyte, and name it in this experiment.\n(b) Name the product at the cathode and the product at the anode.\n(c) Explain why the electrodes are made of carbon.', marks: 5, markScheme: ['(a) The molten or aqueous substance that is broken down by the current / undergoes electrolysis / the liquid or solution that is electrolysed', 'It is lead(II) bromide', '(b) Cathode: lead', 'Anode: bromine', '(c) Carbon conducts electricity and is inert / unreactive'], model: 'The electrolyte is the molten substance that undergoes electrolysis, which here is lead(II) bromide. Lead forms at the cathode and bromine forms at the anode. Carbon is used because it conducts electricity and is inert, so it does not react.' }
    ]
  },
  {
    id: 'C5', strand: 'chem', emoji: '🔥',
    title: 'Chemical energetics',
    subtitle: 'Exothermic and endothermic reactions, enthalpy change, activation energy and reaction pathway diagrams',
    summary: 'Every chemical reaction involves an energy change. Some reactions give out thermal energy and warm their surroundings; others take it in and feel cold. This topic explains why, using bond breaking and bond making, and shows how to draw and read reaction pathway diagrams.',
    subtopics: [
      {
        id: 'C5.1', title: 'Exothermic and endothermic reactions',
        objectives: [
          'State that an exothermic reaction transfers thermal energy to the surroundings leading to an increase in the temperature of the surroundings',
          'State that an endothermic reaction takes in thermal energy from the surroundings leading to a decrease in the temperature of the surroundings'
        ],
        supplement: [
          'Interpret reaction pathway diagrams showing exothermic and endothermic reactions',
          'State that the transfer of thermal energy during a reaction is called the enthalpy change, ΔH, of the reaction; ΔH is negative for exothermic reactions and positive for endothermic reactions',
          'Define activation energy, Ea, as the minimum energy that colliding particles must have to react',
          'Draw and label reaction pathway diagrams for exothermic and endothermic reactions using information provided, to include reactants, products, overall energy change of the reaction, ΔH, and activation energy, Ea',
          'State that bond breaking is an endothermic process and bond making is an exothermic process'
        ],
        notes: [
          {
            h: 'Exothermic reactions',
            body: 'An **exothermic** reaction **transfers thermal energy to the surroundings**, so the **temperature of the surroundings increases**. A thermometer in the reaction mixture shows a rise.\n\nExamples:\n\n- **combustion** of fuels (e.g. methane burning);\n- **neutralisation** (acid + alkali);\n- reactions of metals with acids (e.g. magnesium with hydrochloric acid);\n- respiration in cells;\n- the reaction in a hydrogen–oxygen fuel cell.\n\nUses: hand warmers, self-heating cans, burning fuels for heating.'
          },
          {
            h: 'Endothermic reactions',
            body: 'An **endothermic** reaction **takes in thermal energy from the surroundings**, so the **temperature of the surroundings decreases**. The reaction mixture feels cold.\n\nExamples:\n\n- **thermal decomposition** (e.g. CaCO3 → CaO + CO2, which needs continuous heating);\n- dissolving ammonium nitrate or ammonium chloride in water;\n- the reaction of citric acid with sodium hydrogencarbonate;\n- photosynthesis (takes in energy from light).\n\nUse: instant cold packs for sports injuries.\n\nTo decide which type a reaction is in an experiment, **measure the temperature** of the mixture before and after: a rise means exothermic; a fall means endothermic.'
          },
          {
            h: 'Enthalpy change, ΔH',
            sup: true,
            body: 'The transfer of thermal energy during a reaction is called the **enthalpy change**, **ΔH**, of the reaction. It is measured in **kJ/mol**.\n\n- For an **exothermic** reaction, energy leaves the chemicals, so **ΔH is negative**. Example: CH4 + 2O2 → CO2 + 2H2O, ΔH = −890 kJ/mol.\n- For an **endothermic** reaction, the chemicals gain energy, so **ΔH is positive**. Example: CaCO3 → CaO + CO2, ΔH = +178 kJ/mol.\n\nThe sign describes the chemicals, not the surroundings: when the surroundings get hotter, the chemicals have lost energy, so ΔH is negative.'
          },
          {
            h: 'Activation energy and reaction pathway diagrams',
            sup: true,
            body: '**Activation energy, Ea**, is the **minimum energy that colliding particles must have to react**. It is why most fuels need a spark or flame to start burning.\n\nA **reaction pathway diagram** (energy level diagram) shows energy on the vertical axis and the progress of the reaction on the horizontal axis. To draw one:\n\n- Draw a horizontal line for the **reactants** and one for the **products**, labelled with names or formulas.\n- **Exothermic**: products **lower** than reactants. **Endothermic**: products **higher** than reactants.\n- Draw a **curve (hump)** from the reactants rising above both levels and falling to the products.\n- **Ea**: an arrow from the reactant level **up to the top of the hump**.\n- **ΔH**: an arrow from the reactant level to the product level (pointing **down** for exothermic, **up** for endothermic).',
            table: { head: ['', 'Exothermic', 'Endothermic'], rows: [['Products compared with reactants', 'Lower energy', 'Higher energy'], ['Sign of ΔH', 'Negative (−)', 'Positive (+)'], ['ΔH arrow', 'Points down', 'Points up'], ['Temperature of surroundings', 'Rises', 'Falls']] }
          },
          {
            h: 'Bond breaking and bond making',
            sup: true,
            body: 'In any reaction, bonds in the reactants are broken and new bonds in the products are made.\n\n- **Bond breaking** needs energy to be taken in: it is **endothermic**.\n- **Bond making** releases energy: it is **exothermic**.\n\nWhether the overall reaction is exothermic or endothermic depends on which is bigger:\n\n- If **more energy is released making bonds** than is taken in breaking bonds, the reaction is **exothermic** (ΔH negative).\n- If **more energy is taken in breaking bonds** than is released making bonds, the reaction is **endothermic** (ΔH positive).\n\nThe activation energy is linked to the energy needed to start breaking bonds in the reactants.'
          }
        ],
        keyTerms: [
          ['Exothermic reaction', 'A reaction that transfers thermal energy to the surroundings, so the temperature of the surroundings increases.'],
          ['Endothermic reaction', 'A reaction that takes in thermal energy from the surroundings, so the temperature of the surroundings decreases.'],
          ['Enthalpy change (ΔH)', 'The transfer of thermal energy during a reaction; negative for exothermic and positive for endothermic reactions.'],
          ['Activation energy (Ea)', 'The minimum energy that colliding particles must have to react.'],
          ['Reaction pathway diagram', 'A diagram showing the energy of the reactants and products and the energy change as a reaction proceeds.']
        ],
        worked: [
          {
            sup: true, q: 'On a reaction pathway diagram, the reactants are at 120 kJ/mol, the top of the hump is at 300 kJ/mol and the products are at 40 kJ/mol. Find Ea and ΔH, and state whether the reaction is exothermic or endothermic.',
            steps: [
              'Ea = top of hump − reactants = 300 − 120 = 180 kJ/mol.',
              'ΔH = products − reactants = 40 − 120 = −80 kJ/mol.',
              'ΔH is negative / the products are lower than the reactants.'
            ],
            answer: 'Ea = 180 kJ/mol; ΔH = −80 kJ/mol; the reaction is exothermic.'
          },
          {
            sup: true, q: 'For the reaction H2 + Cl2 → 2HCl, breaking the bonds in the reactants takes in 679 kJ and making the bonds in the products releases 862 kJ. Is the reaction exothermic or endothermic? Give ΔH.',
            steps: [
              'Energy taken in (bond breaking, endothermic) = 679 kJ.',
              'Energy released (bond making, exothermic) = 862 kJ.',
              'More energy is released than taken in, so overall energy is given out.',
              'ΔH = energy in − energy out = 679 − 862 = −183 kJ.'
            ],
            answer: 'Exothermic; ΔH = −183 kJ/mol'
          },
          {
            q: 'A student adds 2.0 g of ammonium nitrate to 25 cm³ of water at 21.0 °C. The lowest temperature reached is 15.5 °C. State the temperature change and the type of process.',
            steps: [
              'Temperature change = final − initial = 15.5 − 21.0 = −5.5 °C.',
              'The temperature of the surroundings (the water) has fallen.',
              'Thermal energy has been taken in from the surroundings.'
            ],
            answer: 'The temperature falls by 5.5 °C, so dissolving ammonium nitrate is endothermic (ΔH positive).'
          }
        ],
        mistakes: [
          'Saying an endothermic reaction “gives out cold”. It takes in thermal energy from the surroundings.',
          'Getting the sign of ΔH backwards. Exothermic = negative, because the chemicals lose energy.',
          'Drawing the Ea arrow from the products, or to the top of the diagram rather than the top of the hump. It goes from the reactants to the peak.',
          'Saying “bond breaking releases energy”. Breaking bonds always needs energy.'
        ],
        examTips: [
          'Always label both axes (energy; progress of reaction), both levels (reactants, products) and both arrows (Ea, ΔH) on a pathway diagram. Each label is often a mark.',
          'When explaining whether a reaction is exothermic using bonds, compare the two amounts: “more energy is released making bonds than is needed to break bonds”.',
          'In temperature-change questions, quote the actual readings to support your answer.'
        ]
      }
    ],
    questions: [
      { sub: 'C5.1', q: 'When dilute hydrochloric acid is added to sodium hydroxide solution, the temperature rises from 20 °C to 27 °C. Which statement is correct?', options: ['The reaction is endothermic and takes in thermal energy from the surroundings', 'The reaction is exothermic and transfers thermal energy to the surroundings', 'The reaction is exothermic and takes in thermal energy from the surroundings', 'No energy change happens, because a salt and water form'], correct: 1, hint: 'The surroundings got hotter.', why: 'A temperature rise of the surroundings means the reaction transferred thermal energy to them: exothermic. Neutralisation is always exothermic. Option C mixes the two definitions.' },
      { sub: 'C5.1', q: 'Which process is endothermic?', options: ['Burning natural gas', 'Neutralising an acid with an alkali', 'Magnesium reacting with dilute acid', 'Thermal decomposition of calcium carbonate'], correct: 3, hint: 'Which reaction needs to be heated all the time to keep going?', why: 'Thermal decomposition of calcium carbonate needs a continuous supply of heat: it is endothermic (ΔH positive). Combustion, neutralisation and metal–acid reactions all release thermal energy.' },
      { sub: 'C5.1', q: 'An instant cold pack contains water and a solid in separate compartments. When mixed, the pack gets cold. Why?', options: ['The process takes in thermal energy from the surroundings', 'The process gives out thermal energy to the surroundings', 'The process gives out cold energy', 'The solid has a lower melting point than water'], correct: 0, hint: 'Your hand is part of the surroundings.', why: 'The dissolving is endothermic, so it takes in thermal energy from the surroundings (including your hand), lowering their temperature. There is no such thing as “cold energy”.' },
      { sub: 'C5.1', q: 'For a reaction, ΔH = +60 kJ/mol. What does this tell you?', options: ['The reaction is exothermic', 'The activation energy is 60 kJ/mol', 'The products have more energy than the reactants', 'The temperature of the surroundings rises'], correct: 2, hint: 'A positive ΔH means the chemicals gained energy.', why: 'A positive ΔH means the reaction is endothermic: the products are 60 kJ/mol higher in energy than the reactants, and the surroundings cool down. ΔH is not the same as the activation energy.', sup: true },
      { sub: 'C5.1', q: 'What is the definition of activation energy?', options: ['The energy released when new bonds are formed in the products', 'The minimum energy that colliding particles must have to react', 'The total energy change between the reactants and the products', 'The energy needed to melt the reactants before they can react'], correct: 1, hint: 'It is about collisions and a minimum.', why: 'Activation energy, Ea, is the minimum energy colliding particles need for a successful reaction. The total energy change is ΔH. Bond formation releases energy but is not the definition of Ea.', sup: true },
      { sub: 'C5.1', q: 'On a reaction pathway diagram, the reactants are at 50 kJ, the peak is at 210 kJ and the products are at 130 kJ. What are Ea and ΔH?', options: ['Ea = 160 kJ, ΔH = +80 kJ', 'Ea = 80 kJ, ΔH = +160 kJ', 'Ea = 210 kJ, ΔH = +130 kJ', 'Ea = 160 kJ, ΔH = −80 kJ'], correct: 0, hint: 'Measure both from the reactant level.', why: 'Ea = 210 − 50 = 160 kJ. ΔH = 130 − 50 = +80 kJ (products higher, so endothermic). Option D has the wrong sign, and C reads the levels from zero instead of from the reactants.', sup: true },
      { sub: 'C5.1', q: 'Which statement explains why a reaction is exothermic?', options: ['Less energy is released making bonds than is taken in breaking bonds', 'Bond breaking releases energy', 'More energy is released making new bonds than is taken in breaking bonds', 'The activation energy is very high'], correct: 2, hint: 'Compare the energy out with the energy in.', why: 'If bond making (exothermic) releases more energy than bond breaking (endothermic) takes in, the overall result is energy given out. Option A describes an endothermic reaction; B is false; a high Ea does not decide the sign of ΔH.', sup: true },
      { sub: 'C5.1', q: 'In which reaction pathway diagram description would the ΔH arrow point upwards?', options: ['Combustion of ethanol', 'Respiration', 'Reaction of sodium with water', 'Photosynthesis'], correct: 3, hint: 'Upwards means the products have more energy.', why: 'An upward ΔH arrow shows an endothermic reaction. Photosynthesis takes in energy from light to make glucose. Combustion, respiration and sodium with water are all exothermic, so their arrows point down.', sup: true },
      { sub: 'C5.1', q: 'Which statement about bond breaking and bond making is correct?', options: ['Both are exothermic', 'Bond breaking is endothermic; bond making is exothermic', 'Bond breaking is exothermic; bond making is endothermic', 'Both are endothermic'], correct: 1, hint: 'You must put energy in to pull two atoms apart.', why: 'Breaking a bond needs energy to overcome the attraction between atoms (endothermic). Forming a bond releases the same amount of energy (exothermic).', sup: true },
      { sub: 'C5.1', q: 'A catalyst is added to an exothermic reaction. Which quantity on the reaction pathway diagram changes?', options: ['The activation energy', 'The energy of the reactants', 'The energy of the products', 'The value of ΔH'], correct: 0, hint: 'A catalyst provides an easier route.', why: 'A catalyst lowers the activation energy, so the hump is lower. The reactants and products are the same substances, so their energies, and therefore ΔH, do not change.', sup: true },
      { sub: 'C5.1', q: 'Breaking the bonds in the reactants of a reaction needs 2650 kJ and forming the bonds in the products releases 3460 kJ. What is ΔH?', options: ['+810 kJ', '+6110 kJ', '−6110 kJ', '−810 kJ'], correct: 3, hint: 'ΔH = energy in − energy out.', why: 'ΔH = 2650 − 3460 = −810 kJ. More energy is released than taken in, so the reaction is exothermic and ΔH is negative. Adding the two values (6110) is a common mistake.', sup: true },
      { sub: 'C5.1', q: 'Which change would show that a reaction in a test tube is exothermic?', options: ['A gas is given off as bubbles', 'The colour of the solution changes', 'A thermometer reading increases', 'A precipitate forms in the solution'], correct: 2, hint: 'Exothermic is about thermal energy.', why: 'An exothermic reaction raises the temperature of the surroundings, so the thermometer reading goes up. Gas, colour change and precipitates show a reaction has happened but say nothing about the energy change.' },
      { sub: 'C5.1', q: 'What happens to the temperature of the surroundings during an endothermic reaction?', options: ['It rises', 'It falls', 'It stays the same', 'It rises and then falls'], correct: 1, hint: 'Thermal energy is taken in.', why: 'An endothermic reaction takes in thermal energy from the surroundings, so their temperature decreases.' },
      { sub: 'C5.1', q: 'Which reaction is exothermic?', options: ['Thermal decomposition of calcium carbonate', 'Photosynthesis', 'Combustion of methane', 'Dissolving ammonium nitrate in water'], correct: 2, hint: 'Fuels release energy.', why: 'Combustion transfers thermal energy to the surroundings, so it is exothermic. Thermal decomposition and photosynthesis take in energy, and dissolving ammonium nitrate makes the water colder.' },
      { sub: 'C5.1', q: 'What is the sign of ΔH for an exothermic reaction?', options: ['Positive', 'Zero', 'It depends on the temperature', 'Negative'], correct: 3, hint: 'The chemicals lose energy.', why: 'In an exothermic reaction energy is transferred from the chemicals to the surroundings, so ΔH is negative.', sup: true },
      { sub: 'C5.1', q: 'On a reaction pathway diagram for an exothermic reaction, where are the products?', options: ['Lower than the reactants', 'Higher than the reactants', 'At the same level as the reactants', 'At the top of the curve'], correct: 0, hint: 'Energy has been given out.', why: 'The products have less energy than the reactants because energy was released; the difference is ΔH. The top of the curve is reached by the activation energy.', sup: true },
      { sub: 'C5.1', q: 'For a reaction, bond breaking needs 1000 kJ and bond making releases 1200 kJ. What is ΔH?', options: ['+2200 kJ', '+200 kJ', '−200 kJ', '−2200 kJ'], correct: 2, hint: 'ΔH = energy in − energy out.', why: 'ΔH = 1000 − 1200 = −200 kJ. More energy is released making bonds than is used breaking them, so the reaction is exothermic.', sup: true },
      { sub: 'C5.1', q: 'Why is bond breaking endothermic?', options: ['Energy is released when atoms separate', 'Energy must be taken in to overcome the attraction holding the atoms together', 'Bonds contain heat', 'Breaking bonds makes new substances'], correct: 1, hint: 'Pulling things apart needs energy.', why: 'Energy has to be supplied to overcome the attraction between bonded atoms, so breaking bonds takes in energy. Making bonds releases energy.', sup: true },
      { sub: 'C5.1', q: 'Two solutions, both at 20 °C, are mixed. The temperature of the mixture falls to 16 °C. What type of change is this?', options: ['Exothermic, because the mixture is colder', 'Exothermic, because thermal energy is given out', 'Endothermic, because thermal energy is taken in from the surroundings', 'Endothermic, because thermal energy is given out'], correct: 2, hint: 'The surroundings get colder.', why: 'The temperature of the surroundings (the solution) decreases, so thermal energy has been taken in. This is endothermic.' },
      { sub: 'C5.1', q: 'Which of these is a useful exothermic reaction?', options: ['Burning natural gas in a cooker', 'Melting ice in a drink', 'Dissolving a salt in a cold pack', 'Heating limestone to decompose it'], correct: 0, hint: 'Exo- means out.', why: 'Burning a fuel transfers thermal energy to the surroundings, so it is exothermic. The other three take in thermal energy.' },
      { sub: 'C5.1', q: 'A student adds acid to an alkali in a polystyrene cup and records the highest temperature. Why is a polystyrene cup better than a glass beaker?', options: ['It makes the reaction faster', 'It takes part in the reaction', 'It is easier to see through', 'Less thermal energy is lost to the surroundings'], correct: 3, hint: 'Polystyrene is a good insulator.', why: 'Polystyrene is a poor conductor, so less thermal energy is lost and the temperature rise measured is closer to the true value.' }
    ],
    written: [
      { sub: 'C5.1', q: 'Methane burns in oxygen: CH4 + 2O2 → CO2 + 2H2O, ΔH = −890 kJ/mol. The reaction has a large activation energy. Draw (describe) a labelled reaction pathway diagram for this reaction.', marks: 5, markScheme: ['Axes labelled energy (vertical) and progress of reaction (horizontal)', 'Reactants (CH4 + 2O2) level above products (CO2 + 2H2O) level', 'Curve/hump rising from reactants above both levels and falling to products', 'Ea arrow from reactant level up to the top of the hump', 'ΔH arrow from reactants down to products, labelled ΔH = −890 kJ/mol'], sup: true },
      { sub: 'C5.1', q: 'Hydrogen burns in oxygen: 2H2 + O2 → 2H2O. Explain, in terms of bond breaking and bond making, why this reaction is exothermic.', marks: 3, markScheme: ['Bond breaking (H–H and O=O) is endothermic / takes in energy', 'Bond making (O–H) is exothermic / releases energy', 'More energy is released making bonds than is taken in breaking bonds (so ΔH is negative)'], sup: true },
      { sub: 'C5.1', q: 'A student mixes four pairs of solutions and records the temperatures.\nA: 19 °C → 31 °C\nB: 20 °C → 14 °C\nC: 21 °C → 21 °C\nD: 20 °C → 26 °C\n(a) Which mixtures show an exothermic change? Explain.\n(b) State the sign of ΔH for mixture B.\n(c) Which mixture has the largest temperature change?', marks: 4, markScheme: ['(a) A and D', 'Temperature of the surroundings / mixture increases / thermal energy transferred to surroundings', '(b) Positive (+)', '(c) A (rise of 12 °C)'], sup: true },
      { sub: 'C5.1', q: 'State what is meant by an endothermic reaction and give one example.', marks: 2, markScheme: ['Takes in thermal energy from the surroundings, so the temperature of the surroundings decreases', 'Example: thermal decomposition (e.g. of calcium carbonate) / photosynthesis / dissolving ammonium nitrate'] },
      { sub: 'C5.1', q: 'Draw and label (in words) a reaction pathway diagram for an endothermic reaction, showing the reactants, products, ΔH and Ea.', marks: 4, markScheme: ['Products drawn higher than reactants', 'Curve rising to a peak between them', 'Ea shown as arrow from reactants up to the peak', 'ΔH shown as arrow from reactants up to products (positive)'], sup: true },
      { sub: 'C5.1', q: 'A student adds 5 g of a solid to 50 cm³ of water at 21 °C. The temperature falls to 14 °C. State whether the process is exothermic or endothermic, and explain your answer.', marks: 3, markScheme: ['Endothermic', 'Temperature (of the surroundings / water) decreases by 7 °C', 'because thermal energy is taken in from the surroundings'] },
      { sub: 'C5.1', q: 'A student adds 25 cm³ of dilute acid to each of three substances in a plastic cup and records the temperatures.\n(a) Calculate the temperature change for each experiment.\n(b) State which experiment is endothermic and explain how you know.\n(c) Give two things that the student must keep the same so that the results can be compared.', marks: 5, markScheme: ['(a) 1: rise of 14 °C and 2: rise of 7 °C', '3: fall of 4 °C', '(b) Experiment 3 because the temperature decreases / falls', '(c) Volume of acid / concentration of acid', 'Mass of each substance / same type of cup / same starting temperature'], model: 'In experiment 1 the temperature rises by 14 °C, in experiment 2 it rises by 7 °C, and in experiment 3 it falls by 4 °C. Experiment 3 is endothermic, because the temperature decreases as thermal energy is taken in from the surroundings. She must keep the concentration of the acid the same and use the same mass of each substance.', table: { head: ['Experiment', 'Temperature at start / °C', 'Temperature at end / °C'], rows: [['1', '21', '35'], ['2', '21', '28'], ['3', '21', '17']] } }
    ]
  },
  {
    id: 'C6', strand: 'chem', emoji: '⏱️',
    title: 'Chemical reactions',
    subtitle: 'Physical and chemical changes, rate of reaction, collision theory and redox',
    summary: 'This topic is about what happens during a reaction and how fast it goes. You learn to tell chemical changes from physical ones, how concentration, pressure, surface area, temperature and catalysts change the rate (explained by collision theory), and how to spot oxidation and reduction.',
    subtopics: [
      {
        id: 'C6.1', title: 'Physical and chemical changes',
        objectives: [
          'Identify physical and chemical changes, and understand the differences between them'
        ],
        notes: [
          {
            h: 'Two kinds of change',
            body: 'In a **physical change**, **no new substance is formed**. The substance may change state or shape, or dissolve, but it is still the same chemical. Physical changes are usually **easy to reverse**.\n\nExamples: melting ice, boiling water, dissolving sugar, crushing a rock, condensing steam.\n\nIn a **chemical change** (a chemical reaction), **one or more new substances are formed**. Chemical changes are usually **difficult to reverse** and often come with an **energy change**.\n\nExamples: burning magnesium, rusting iron, cooking an egg, neutralising an acid, decomposing calcium carbonate.',
            table: { head: ['', 'Physical change', 'Chemical change'], rows: [['New substance formed?', 'No', 'Yes'], ['Easy to reverse?', 'Usually yes', 'Usually no'], ['Energy change', 'Usually small', 'Often large (heat, light, sound)'], ['Mass', 'Conserved', 'Conserved (atoms are rearranged)']] }
          },
          {
            h: 'Signs that a chemical change has happened',
            body: 'Look for evidence that a **new substance** has formed:\n\n- a **gas** is given off (fizzing / effervescence) when no boiling is taking place;\n- a **colour change** that is not just dilution;\n- a **precipitate** (insoluble solid) forms when two solutions are mixed;\n- a **temperature change**, or light or sound is given out;\n- a solid **disappears** as it reacts (e.g. magnesium in acid).\n\nBe careful: some signs can also happen in physical changes. Boiling water bubbles, but no new substance forms, so boiling is physical. Dissolving salt makes the solid disappear, but you can get the salt back by evaporation, so it is physical.'
          }
        ],
        keyTerms: [
          ['Physical change', 'A change in which no new substance is formed, such as a change of state or dissolving; usually easy to reverse.'],
          ['Chemical change', 'A change in which one or more new substances are formed; usually difficult to reverse.'],
          ['Precipitate', 'An insoluble solid formed when two solutions are mixed.']
        ],
        worked: [
          { q: 'Magnesium ribbon burns with a bright white flame and leaves a white powder. Decide whether this is a physical or a chemical change and give two pieces of evidence. (3 marks)', steps: ['Ask: is there a new substance? Magnesium is a shiny grey metal and the product is a white powder, magnesium oxide. So yes.', 'Look for an energy change: a lot of light and heat is given out.', 'A new substance has formed, so the change is chemical.'], answer: 'A chemical change: a new white substance forms, and light and heat are given out.' }
        ],
        mistakes: [
          'Calling dissolving a chemical change because the solid “disappears”. The solute can be recovered by evaporation, so it is physical.',
          'Thinking mass is lost in a chemical change when a gas escapes. The total mass is conserved; the gas has simply left the container.'
        ],
        examTips: [
          'The key test for a chemical change is “a new substance is formed”. Use these exact words.',
          'If asked how you know a reaction happened, give an observable sign (fizzing, colour change, precipitate, temperature change).'
        ]
      },
      {
        id: 'C6.2', title: 'Rate of reaction',
        objectives: [
          'Describe the effect on the rate of reaction of changing the concentration of solutions, the pressure of gases, the surface area of solids and the temperature, and of adding or removing a catalyst',
          'State that a catalyst increases the rate of a reaction and is unchanged at the end of a reaction',
          'Describe practical methods for investigating the rate of a reaction including change in mass of a reactant or product and the formation of a gas',
          'Interpret data, including graphs, from rate of reaction experiments'
        ],
        supplement: [
          'Explain the effect on the rate of reaction of changing concentration, pressure, surface area and temperature, and of adding or removing a catalyst, using collision theory',
          'State that a catalyst decreases the activation energy, Ea, of a reaction',
          'Describe collision theory in terms of number of particles per unit volume, frequency of collisions between particles, kinetic energy of particles and activation energy, Ea'
        ],
        notes: [
          {
            h: 'Factors that change the rate',
            body: 'The **rate of reaction** is how fast reactants are used up or products are formed.\n\nThe rate **increases** when you:\n\n- **increase the concentration** of a solution;\n- **increase the pressure** of a gas (reacting gases);\n- **increase the surface area** of a solid (use smaller pieces or a powder);\n- **increase the temperature**;\n- **add a catalyst**.\n\nA **catalyst** is a substance that **increases the rate of a reaction and is unchanged (chemically and in mass) at the end of the reaction**. Examples: manganese(IV) oxide for the decomposition of hydrogen peroxide; iron in making ammonia; enzymes in living cells.\n\nThe effect of surface area also explains why fine powders (flour, coal dust) in the air can explode in factories and mines: a huge surface area means an extremely fast reaction.'
          },
          {
            h: 'Collision theory',
            sup: true,
            body: 'For particles to react they must **collide**, and the collision must have **at least the activation energy, Ea**. A collision with enough energy is a **successful collision**.\n\nThe rate depends on the **frequency of successful collisions** (number per second).\n\n- **Concentration / pressure**: more **particles per unit volume**, so **more frequent collisions**.\n- **Surface area**: more particles of the solid are **exposed** to the other reactant, so **more frequent collisions**.\n- **Temperature**: particles have **more kinetic energy** and move faster, so they collide **more frequently**, AND a **greater proportion of collisions have energy equal to or greater than Ea**. The second effect is the bigger one.\n- **Catalyst**: provides an alternative pathway with a **lower activation energy**, so a **greater proportion of collisions are successful**. The catalyst does not give particles more energy.',
            table: { head: ['Change', 'What changes for the particles', 'Result'], rows: [['Higher concentration / pressure', 'More particles per unit volume', 'More frequent collisions'], ['Larger surface area', 'More particles exposed', 'More frequent collisions'], ['Higher temperature', 'More kinetic energy; more particles with energy ≥ Ea', 'More frequent and more successful collisions'], ['Catalyst', 'Lower Ea', 'Greater proportion of collisions successful']] }
          },
          {
            h: 'Measuring the rate in the lab',
            body: '**Method 1: volume of gas.** Collect the gas in a **gas syringe** (or an upturned measuring cylinder over water) and record the volume at regular time intervals with a **stop-watch**. Example: marble chips (calcium carbonate) with hydrochloric acid, collecting carbon dioxide.\n\n**Method 2: change in mass.** Put the flask on a **balance** and record the mass every 30 s. The mass falls as the gas escapes. A loose **cotton wool plug** lets gas out but stops acid spray escaping.\n\n**Method 3: precipitate (extra).** Time how long a precipitate takes to hide a cross drawn under the flask, e.g. sodium thiosulfate with hydrochloric acid. A shorter time means a faster rate.\n\nFor a **fair test**, change only one variable (e.g. temperature) and keep the others the same (amounts, concentration, particle size, volume).'
          },
          {
            h: 'Interpreting rate graphs',
            body: 'For a graph of **volume of gas (or loss of mass) against time**:\n\n- The **steeper** the line, the **faster** the rate.\n- The graph is **steepest at the start**, when the concentration of reactants is highest.\n- The line becomes **less steep** as reactants are used up.\n- The line becomes **flat** (horizontal) when the reaction has **stopped** because one reactant (the limiting reactant) is used up.\n\nComparing two curves:\n\n- A faster reaction has a steeper initial curve and levels off **sooner**.\n- If the **same amounts** of limiting reactant are used, both curves level off at the **same final volume**.\n- If the amount of limiting reactant is **halved**, the final volume is **halved**.\n\n**Average rate** = change in amount (e.g. volume of gas) ÷ time taken, e.g. cm³/s.'
          }
        ],
        keyTerms: [
          ['Rate of reaction', 'How fast reactants are used up or products are formed, e.g. volume of gas produced per second.'],
          ['Catalyst', 'A substance that increases the rate of a reaction and is unchanged at the end of the reaction.'],
          ['Collision theory', 'Particles react only when they collide with energy equal to or greater than the activation energy.'],
          ['Activation energy (Ea)', 'The minimum energy that colliding particles must have to react.'],
          ['Successful collision', 'A collision between reactant particles with enough energy to react.']
        ],
        worked: [
          {
            q: 'Marble chips react with excess hydrochloric acid. 72 cm³ of carbon dioxide is collected in the first 40 s, and 96 cm³ in total after 80 s. Calculate the average rate (a) over the first 40 s and (b) between 40 s and 80 s. Explain the difference.',
            steps: [
              '(a) Average rate = 72 ÷ 40 = 1.8 cm³/s.',
              '(b) Gas produced between 40 s and 80 s = 96 − 72 = 24 cm³. Time = 40 s. Rate = 24 ÷ 40 = 0.60 cm³/s.',
              'The rate falls because the calcium carbonate is being used up, so there are fewer particles to collide and collisions are less frequent.'
            ],
            answer: '(a) 1.8 cm³/s; (b) 0.60 cm³/s; the rate decreases as the limiting reactant is used up.'
          },
          {
            q: 'Experiment 1: 1.0 g of magnesium ribbon with 50 cm³ of excess hydrochloric acid at 20 °C. Experiment 2: the same, but at 40 °C. Sketch how the curve for experiment 2 compares with experiment 1 on a graph of volume of hydrogen against time.',
            steps: [
              'Higher temperature → faster rate, so the curve for experiment 2 is steeper at the start.',
              'It levels off sooner, because the magnesium is used up faster.',
              'Magnesium is the limiting reactant and the same mass is used, so the same volume of hydrogen is made in total.'
            ],
            answer: 'Experiment 2: steeper initial gradient, flattens earlier, same final volume.'
          }
        ],
        mistakes: [
          'Saying a higher temperature means “more collisions”. Say “more frequent collisions” (collisions per second) and that more collisions have energy ≥ Ea.',
          'Saying a catalyst “gives the particles more energy”. It lowers the activation energy.',
          'Thinking a faster reaction makes more product. A faster reaction only reaches the same amount sooner, unless the amount of limiting reactant changes.',
          'Saying “bigger pieces have a bigger surface area”. Smaller pieces (or powder) have a larger total surface area for the same mass.'
        ],
        examTips: [
          'Collision theory answers must include the word “frequency” (or “more often / per second”). “More collisions” alone usually scores 0.',
          'For temperature, give both reasons: particles move faster (more frequent collisions) AND more collisions have energy ≥ Ea.',
          'When sketching a second curve, check three things: initial gradient, where it levels off, and the final height.'
        ]
      },
      {
        id: 'C6.3', title: 'Redox',
        objectives: [
          'Define redox reactions as involving simultaneous oxidation and reduction',
          'Define oxidation as gain of oxygen and reduction as loss of oxygen',
          'Identify redox reactions as reactions involving gain and loss of oxygen',
          'Identify oxidation and reduction in redox reactions (oxidation number limited to its use to name ions, e.g. iron(II), iron(III), copper(II))'
        ],
        supplement: [
          'Define oxidation in terms of loss of electrons and an increase in oxidation number (determination of oxidation numbers is not required)',
          'Define reduction in terms of gain of electrons and a decrease in oxidation number (determination of oxidation numbers is not required)'
        ],
        notes: [
          {
            h: 'Oxidation and reduction with oxygen',
            body: '**Oxidation** is the **gain of oxygen**. **Reduction** is the **loss of oxygen**.\n\nA **redox reaction** involves **simultaneous oxidation and reduction**: one substance gains oxygen while another loses it.\n\nExample: copper(II) oxide heated in hydrogen:\n\nCuO + H2 → Cu + H2O\n\n- Copper(II) oxide **loses oxygen**: it is **reduced** to copper.\n- Hydrogen **gains oxygen**: it is **oxidised** to water.\n\nAnother example, from the blast furnace:\n\nFe2O3 + 3CO → 2Fe + 3CO2\n\nIron(III) oxide is reduced; carbon monoxide is oxidised.\n\nThe substance that removes oxygen (here CO or H2) is called the **reducing agent**. The substance that gives oxygen is the **oxidising agent**.'
          },
          {
            h: 'Roman numerals in names',
            body: 'Some metals, especially transition elements, can form ions with **different charges**. A Roman numeral in the name gives the **oxidation number**, which for a simple ion is the same as its charge:\n\n- **iron(II)** = Fe²⁺, e.g. iron(II) sulfate, FeSO4;\n- **iron(III)** = Fe³⁺, e.g. iron(III) oxide, Fe2O3;\n- **copper(II)** = Cu²⁺, e.g. copper(II) oxide, CuO;\n- **lead(II)** = Pb²⁺, e.g. lead(II) bromide, PbBr2.\n\nYou are not asked to work out oxidation numbers, only to use them to name ions.'
          },
          {
            h: 'Oxidation and reduction with electrons',
            sup: true,
            body: 'Many redox reactions do not involve oxygen at all. A more general definition uses **electrons**:\n\n- **Oxidation** is **loss of electrons** (and an **increase** in oxidation number).\n- **Reduction** is **gain of electrons** (and a **decrease** in oxidation number).\n\nMemory aid: **OIL RIG**: Oxidation Is Loss, Reduction Is Gain (of electrons).\n\nExample: Mg(s) + Cu²⁺(aq) → Mg²⁺(aq) + Cu(s)\n\n- Mg → Mg²⁺ + 2e⁻: magnesium **loses** electrons, so it is **oxidised** (oxidation number 0 → +2).\n- Cu²⁺ + 2e⁻ → Cu: copper(II) ions **gain** electrons, so they are **reduced** (+2 → 0).\n\nExample: Fe²⁺ → Fe³⁺ + e⁻ is oxidation: iron(II) is oxidised to iron(III).\n\nIn electrolysis, reduction happens at the cathode (ions gain electrons) and oxidation at the anode.'
          }
        ],
        keyTerms: [
          ['Redox reaction', 'A reaction involving simultaneous oxidation and reduction.'],
          ['Oxidation', 'Gain of oxygen; (Supplement) loss of electrons or an increase in oxidation number.'],
          ['Reduction', 'Loss of oxygen; (Supplement) gain of electrons or a decrease in oxidation number.'],
          ['Oxidation number', 'A number showing the charge of an ion, written in Roman numerals in names such as iron(III).']
        ],
        worked: [
          {
            sup: true, q: 'In the reaction Mg + Cu²⁺ → Mg²⁺ + Cu, identify what is oxidised and what is reduced, in terms of electrons. (3 marks)',
            steps: [
              'Magnesium atoms become Mg²⁺: each loses two electrons. Loss of electrons is oxidation.',
              'Cu²⁺ ions become Cu atoms: each gains two electrons. Gain of electrons is reduction.',
              'Both happen at once, so it is a redox reaction (OIL RIG: oxidation is loss, reduction is gain).'
            ],
            answer: 'Magnesium is oxidised (loses electrons); copper(II) ions are reduced (gain electrons).'
          }
        ],
        mistakes: [
          'Saying only one thing happens: if something is oxidised, something else must be reduced at the same time.',
          'Getting electron gain and loss the wrong way round. Use OIL RIG.',
          'Naming Fe2O3 as iron(II) oxide. The ion is Fe³⁺, so it is iron(III) oxide.'
        ],
        examTips: [
          'When asked to identify oxidation or reduction, name the substance AND give the reason, e.g. “magnesium is oxidised because it loses electrons”.',
          'Write out half-equations for each species if you are unsure which is oxidised; the side with the electrons tells you.'
        ]
      }
    ],
    questions: [
      { sub: 'C6.1', q: 'Which of these is a chemical change?', options: ['Melting chocolate', 'Dissolving salt in water', 'Burning a candle wick', 'Condensing steam on a window'], correct: 2, hint: 'Which one makes a new substance?', why: 'Burning makes new substances (carbon dioxide and water). Melting, dissolving and condensing are physical changes: no new substance forms and they are easy to reverse.' },
      { sub: 'C6.1', q: 'Which observation is the best evidence that a new substance has formed when two colourless solutions are mixed?', options: ['The mixture is colourless', 'A white precipitate forms', 'The volume of liquid increases', 'The mixture is clear'], correct: 1, hint: 'Look for something that was not there before.', why: 'A precipitate is a new insoluble solid, so a chemical change has happened. A colourless or clear mixture and an increase in volume happen when liquids are simply mixed.' },
      { sub: 'C6.2', q: 'Which change would NOT increase the rate of reaction between zinc granules and dilute sulfuric acid?', options: ['Using zinc powder instead of granules', 'Using more concentrated acid', 'Heating the acid', 'Using a larger volume of the same acid'], correct: 3, hint: 'Which change does not alter how often particles collide?', why: 'A larger volume of acid at the same concentration has the same number of acid particles per unit volume, so the collision frequency is the same. Powder (surface area), concentration and temperature all increase the rate.' },
      { sub: 'C6.2', q: 'Why does increasing the concentration of an acid increase the rate of its reaction with marble chips?', options: ['The acid particles have more kinetic energy, so they collide harder', 'There are more acid particles per unit volume, so collisions are more frequent', 'The activation energy is lowered, so more collisions are successful', 'The marble chips have a larger surface area exposed to the acid'], correct: 1, hint: 'Concentration is about how crowded the particles are.', why: 'Higher concentration means more particles per unit volume, so they collide with the marble more often. Concentration does not change particle energy (temperature does) or Ea (a catalyst does).', sup: true },
      { sub: 'C6.2', q: 'Increasing the temperature increases the rate of a reaction. Which explanation is most complete?', options: ['Particles move faster so collide more frequently, and a greater proportion of collisions have energy ≥ Ea', 'Particles get bigger so they collide more often, and more of the collisions are successful', 'The activation energy decreases, so a greater proportion of collisions have energy ≥ Ea', 'More particles are present in the same volume, so collisions happen more frequently'], correct: 0, hint: 'There are two effects of raising the temperature.', why: 'Higher temperature gives particles more kinetic energy: they collide more often AND more of the collisions have at least the activation energy. Particles do not get bigger, Ea does not change (only a catalyst lowers it), and the number of particles per unit volume is unchanged.', sup: true },
      { sub: 'C6.2', q: 'How does a catalyst increase the rate of a reaction?', options: ['It increases the kinetic energy of the particles', 'It increases the concentration of the reactants', 'It provides a pathway with a lower activation energy', 'It is used up in the reaction, releasing energy'], correct: 2, hint: 'Look at the hump on the pathway diagram.', why: 'A catalyst provides an alternative route with a lower Ea, so a greater proportion of collisions are successful. It does not change the energy of the particles or the concentration, and it is unchanged at the end of the reaction.', sup: true },
      { sub: 'C6.2', q: 'In a mass-loss experiment, calcium carbonate reacts with hydrochloric acid in a flask on a balance. Why does the mass of the flask and contents decrease?', options: ['Carbon dioxide gas escapes from the flask', 'The calcium carbonate is destroyed', 'The acid evaporates quickly', 'Mass is lost because the reaction is exothermic'], correct: 0, hint: 'What is one of the products?', why: 'Carbon dioxide gas is produced and leaves the flask (through the cotton wool), so the recorded mass falls. Mass is conserved overall; atoms are not destroyed. A small amount of evaporation is not the main cause.' },
      { sub: 'C6.2', q: 'Two experiments use the same mass of magnesium ribbon with excess acid. Experiment Y uses acid of higher concentration than experiment X. How does the graph of volume of hydrogen against time for Y compare with X?', options: ['Steeper at the start and finishes at a higher final volume', 'Less steep at the start and finishes at the same final volume', 'Steeper at the start and finishes at the same final volume', 'The same gradient but a higher final volume'], correct: 2, hint: 'Which reactant is limiting? Has its amount changed?', why: 'Higher concentration makes Y faster, so the curve is steeper at the start and levels off sooner. Magnesium is limiting and the same mass is used, so the final volume of hydrogen is the same.' },
      { sub: 'C6.2', q: 'In a reaction, 45 cm³ of gas is collected in the first 30 seconds. What is the average rate of reaction over this time?', options: ['0.67 cm³/s', '1350 cm³/s', '15 cm³/s', '1.5 cm³/s'], correct: 3, hint: 'Rate = amount ÷ time.', why: 'Average rate = 45 ÷ 30 = 1.5 cm³/s. 0.67 comes from dividing the wrong way (30 ÷ 45), and 1350 from multiplying.' },
      { sub: 'C6.3', q: 'In the reaction PbO + C → Pb + CO, which substance is reduced?', options: ['Carbon', 'Lead(II) oxide', 'Lead', 'Carbon monoxide'], correct: 1, hint: 'Reduction is loss of oxygen.', why: 'Lead(II) oxide loses oxygen to become lead, so it is reduced. Carbon gains oxygen to form CO, so carbon is oxidised. Lead and carbon monoxide are products, not the substances that change.' },
      { sub: 'C6.3', q: 'Which half-equation shows oxidation?', options: ['Cu²⁺ + 2e⁻ → Cu', 'Cl2 + 2e⁻ → 2Cl⁻', '2H⁺ + 2e⁻ → H2', 'Fe²⁺ → Fe³⁺ + e⁻'], correct: 3, hint: 'Oxidation Is Loss of electrons.', why: 'Fe²⁺ loses an electron to become Fe³⁺: loss of electrons is oxidation. The other three show electrons being gained, which is reduction.', sup: true },
      { sub: 'C6.3', q: 'Zinc reacts with aqueous silver nitrate: Zn + 2Ag⁺ → Zn²⁺ + 2Ag. Which statement is correct?', options: ['Zinc is reduced because it gains electrons', 'Silver ions are oxidised because they lose electrons', 'Zinc is oxidised because it loses electrons', 'This is not a redox reaction because there is no oxygen'], correct: 2, hint: 'Write a half-equation for zinc.', why: 'Zn → Zn²⁺ + 2e⁻: zinc loses electrons, so it is oxidised. Each Ag⁺ gains an electron and is reduced. Redox reactions do not need oxygen when you use the electron definition.', sup: true },
      { sub: 'C6.3', q: 'What is the formula of iron(III) chloride?', options: ['FeCl', 'FeCl2', 'Fe3Cl', 'FeCl3'], correct: 3, hint: 'The Roman numeral gives the charge on the iron ion.', why: 'Iron(III) is Fe³⁺, so three Cl⁻ ions are needed: FeCl3. FeCl2 is iron(II) chloride. Fe3Cl puts the numeral in the wrong place.' },
      { sub: 'C6.3', q: 'Which reaction is NOT a redox reaction?', options: ['2Mg + O2 → 2MgO', 'CuO + H2 → Cu + H2O', 'NaOH + HCl → NaCl + H2O', 'Fe2O3 + 3CO → 2Fe + 3CO2'], correct: 2, hint: 'Look for a substance gaining or losing oxygen or electrons.', why: 'Neutralisation is not redox: Na⁺, Cl⁻, H⁺ and OH⁻ keep their charges and nothing gains or loses oxygen. In the other three, one substance gains oxygen while another loses it.' },
      { sub: 'C6.1', q: 'Which is a physical change?', options: ['Burning magnesium', 'Rusting iron', 'Melting ice', 'Frying an egg'], correct: 2, hint: 'No new substance is made.', why: 'Melting ice changes only the state; it is reversed by freezing and no new substance forms. The others make new substances.' },
      { sub: 'C6.2', q: 'Why does powdered calcium carbonate react faster with acid than lumps of the same mass?', options: ['Powder has a larger surface area, so more particles are exposed for collisions', 'Powder is more concentrated', 'Powder has a higher temperature', 'Powder is a catalyst'], correct: 0, hint: 'More particles at the surface.', why: 'Breaking the solid into a powder exposes more particles, so collisions with acid particles happen more often.' },
      { sub: 'C6.2', q: 'Which method can follow the rate of reaction between magnesium and hydrochloric acid?', options: ['Measuring the pH once at the start', 'Weighing the magnesium only at the start', 'Measuring the colour of the acid', 'Collecting the hydrogen in a gas syringe and recording the volume at regular times'], correct: 3, hint: 'A gas is made.', why: 'Measuring the volume of hydrogen at regular intervals shows how fast the reaction is going. A single reading cannot give a rate.' },
      { sub: 'C6.2', q: 'Why does increasing the pressure of a gas increase the rate of a gas reaction?', options: ['The particles gain kinetic energy', 'The activation energy is lowered', 'There are more particles per unit volume, so collisions are more frequent', 'The particles become bigger'], correct: 2, hint: 'Same idea as concentration.', why: 'Higher pressure packs more particles into the same volume, so they collide more often. Kinetic energy and activation energy are unchanged.', sup: true },
      { sub: 'C6.3', q: 'In the reaction CuO + H₂ → Cu + H₂O, which substance is oxidised?', options: ['Copper(II) oxide', 'Copper', 'Water', 'Hydrogen'], correct: 3, hint: 'Which one gains oxygen?', why: 'Hydrogen gains oxygen to form water, so it is oxidised. Copper(II) oxide loses oxygen, so it is reduced.' },
      { sub: 'C6.3', q: 'What is reduction in terms of electrons?', options: ['Loss of electrons', 'Gain of electrons', 'Loss of protons', 'Gain of neutrons'], correct: 1, hint: 'OIL RIG.', why: 'Reduction is gain of electrons (and a decrease in oxidation number). Oxidation is loss of electrons: OIL RIG.', sup: true },
      { sub: 'C6.1', q: 'Ice melts, and then the water boils. What type of changes are these?', options: ['Melting is chemical and boiling is physical', 'Both are physical changes', 'Melting is physical and boiling is chemical', 'Both are chemical changes'], correct: 1, hint: 'Is it still water after each change?', why: 'No new substance is formed. Ice, water and steam are all H₂O, so both changes are physical.' },
      { sub: 'C6.1', q: 'A white powder is heated. It gives off a gas that turns limewater milky, and the powder that is left has a lower mass. What has happened?', options: ['No change, because nothing was added', 'A physical change, because it is still a white powder', 'A chemical change, because new substances have formed', 'A physical change, because the powder has dried'], correct: 2, hint: 'What is the gas, and was it there at the start?', why: 'The gas is carbon dioxide, a new substance. The powder was a carbonate that has decomposed, which is a chemical change.' },
      { sub: 'C6.1', q: 'Which change is the hardest to reverse?', options: ['Baking a cake', 'Dissolving sugar in water', 'Freezing water', 'Condensing steam'], correct: 0, hint: 'Which one makes new substances?', why: 'Baking is a chemical change: new substances form and it cannot easily be reversed. The other three are physical changes.' },
      { sub: 'C6.1', q: 'Candle wax melts near the flame and burns in the flame. Which statement is correct?', options: ['Melting is a chemical change and burning is a physical change', 'Both are physical changes', 'Both are chemical changes', 'Melting is a physical change and burning is a chemical change'], correct: 3, hint: 'Decide for each one whether a new substance forms.', why: 'Melted wax is still wax, so melting is physical. Burning wax makes carbon dioxide and water, so burning is chemical.' }
    ],
    written: [
      { sub: 'C6.2', q: 'A student investigates how the size of marble chips affects the rate of reaction with dilute hydrochloric acid.\n(a) Describe how the student could measure the rate using a gas syringe.\n(b) State two variables that must be kept the same.\n(c) Explain, using collision theory, why small chips react faster than large chips of the same total mass.', marks: 6, markScheme: ['(a) Measure the volume of gas (CO2) in the gas syringe', 'At regular time intervals using a stop-watch', '(b) Any two: mass of marble; volume of acid; concentration of acid; temperature', '(c) Small chips have a larger surface area', 'More particles exposed to the acid', 'More frequent collisions (per second)'], sup: true },
      { sub: 'C6.2', q: 'Hydrogen peroxide decomposes slowly: 2H2O2 → 2H2O + O2. Adding manganese(IV) oxide makes it decompose quickly, and the manganese(IV) oxide can be filtered off and reused.\n(a) What is the role of manganese(IV) oxide?\n(b) Explain how it increases the rate.\n(c) How could you show it is unchanged at the end?', marks: 4, markScheme: ['(a) Catalyst', '(b) Provides an alternative pathway with a lower activation energy', 'A greater proportion of collisions have energy ≥ Ea / more successful collisions', '(c) Filter, wash and dry it, then weigh: the mass is the same as at the start'], sup: true },
      { sub: 'C6.2', q: 'A gas is collected from a reaction. Volumes at different times: 0 s: 0 cm³; 20 s: 30 cm³; 40 s: 50 cm³; 60 s: 60 cm³; 80 s: 64 cm³; 100 s: 64 cm³; 120 s: 64 cm³.\n(a) Calculate the average rate during the first 20 s.\n(b) At what time did the reaction stop? Explain how you know.\n(c) Explain why the rate decreases as the reaction goes on.', marks: 4, markScheme: ['(a) 30 ÷ 20 = 1.5 cm³/s', '(b) 80 s / between 60 s and 80 s (accept 80 s)', 'Volume no longer increases / stays at 64 cm³', '(c) Reactant(s) being used up so concentration decreases / fewer particles per unit volume so collisions less frequent'], sup: true },
      { sub: 'C6.3', q: 'Copper(II) oxide is heated with carbon: 2CuO + C → 2Cu + CO2.\n(a) Identify the substance that is oxidised and the substance that is reduced. Explain your answers in terms of oxygen.\n(b) Explain why this is described as a redox reaction.', marks: 3, markScheme: ['Carbon is oxidised because it gains oxygen', 'Copper(II) oxide is reduced because it loses oxygen', 'Oxidation and reduction happen at the same time / simultaneously'] },
      { sub: 'C6.2', q: 'Use collision theory to explain why increasing the temperature increases the rate of a reaction.', marks: 4, markScheme: ['Particles have more kinetic energy / move faster', 'so collide more frequently', 'and a greater proportion of collisions have energy equal to or greater than the activation energy', 'so more successful / effective collisions per second'], sup: true },
      { sub: 'C6.3', q: 'Iron(III) oxide is reduced by carbon monoxide: Fe₂O₃ + 3CO → 2Fe + 3CO₂. Explain why this is a redox reaction.', marks: 3, markScheme: ['Iron(III) oxide loses oxygen, so it is reduced', 'Carbon monoxide gains oxygen, so it is oxidised', 'Oxidation and reduction happen at the same time / simultaneously'] },
      { sub: 'C6.1', q: 'A student does two experiments with copper(II) sulfate.\nExperiment 1: blue crystals are dissolved in water to make a blue solution.\nExperiment 2: iron filings are added to the blue solution. The solution becomes paler and a brown solid forms.\n(a) State which experiment shows a chemical change. Give two reasons.\n(b) Explain how the student could get the copper(II) sulfate back from the solution in Experiment 1.', marks: 4, markScheme: ['(a) Experiment 2', 'A new substance is formed: the brown solid / copper', 'There is a colour change: the solution becomes paler', '(b) Evaporate the water / leave it to crystallise'], model: 'Experiment 2 is the chemical change. A new substance is formed, which is the brown solid, copper. There is also a colour change, because the blue solution becomes paler. In Experiment 1 she could evaporate the water to leave the copper(II) sulfate crystals behind.' },
      { sub: 'C6.1', q: 'Two test tubes each contain a colourless liquid that gives off bubbles.\nIn tube P, water is being boiled.\nIn tube Q, dilute hydrochloric acid is reacting with calcium carbonate.\nExplain why the change in P is physical but the change in Q is chemical.', marks: 3, markScheme: ['P: the bubbles are steam / water vapour, so it is still water / no new substance', 'Q: new substances are formed / carbon dioxide is formed', 'P is easily reversed by cooling / condensing; Q is not easily reversed'], model: 'In P the bubbles are steam, which is still water, so no new substance is formed. In Q new substances are formed, such as carbon dioxide gas. P can easily be reversed by cooling and condensing the steam, but Q cannot easily be reversed.' },
      { sub: 'C6.2', q: 'A student adds excess marble chips to dilute hydrochloric acid in a flask on a balance and records the mass every 2 minutes.\n(a) Explain why the mass decreases.\n(b) Calculate the average rate of loss of mass in the first 2 minutes.\n(c) State how the table shows that the reaction slows down, and give the time by which it has stopped.', marks: 5, markScheme: ['(a) Carbon dioxide / gas escapes from the flask', '(b) Loss = 150.00 − 148.80 = 1.20 g', '1.20 ÷ 2 = 0.60 g per minute', '(c) Less mass is lost in each (two-minute) interval', 'It has stopped by 6 minutes / mass is constant from 6 minutes'], model: 'The mass decreases because carbon dioxide gas escapes from the flask. In the first 2 minutes the loss is 150.00 − 148.80 = 1.20 g, so the rate is 1.20 ÷ 2 = 0.60 g per minute. Less mass is lost in each interval, so the reaction is slowing down. It has stopped by 6 minutes, when the mass becomes constant.', table: { head: ['Time / min', 'Mass of flask and contents / g'], rows: [['0', '150.00'], ['2', '148.80'], ['4', '148.30'], ['6', '148.15'], ['8', '148.15']] } }
    ]
  },
  {
    id: 'C7', strand: 'chem', emoji: '🧪',
    title: 'Acids, bases and salts',
    subtitle: 'Reactions of acids, indicators and pH, acidic, basic and amphoteric oxides, making salts',
    summary: 'Acids and bases react in predictable ways, and their reactions make salts. This topic covers the typical reactions of acids, how indicators and pH show acidity, how oxides are classified, and the practical methods for making pure, dry samples of soluble and insoluble salts.',
    subtopics: [
      {
        id: 'C7.1', title: 'The characteristic properties of acids and bases',
        objectives: [
          'Describe the characteristic properties of acids in terms of their reactions with metals, bases and carbonates',
          'Describe acids in terms of their effect on litmus and methyl orange',
          'State that bases are oxides or hydroxides of metals and that alkalis are soluble bases',
          'Describe the characteristic properties of bases in terms of their reactions with acids',
          'Describe alkalis in terms of their effect on litmus and methyl orange',
          'Describe how to compare neutrality, relative acidity and relative alkalinity in terms of colour and pH using universal indicator',
          'Describe the neutralisation reaction between an acid and an alkali to produce a salt and water (the ionic equation is not required)'
        ],
        notes: [
          {
            h: 'Three reactions of acids',
            body: 'Common laboratory acids: **hydrochloric acid** (HCl), **sulfuric acid** (H2SO4), **nitric acid** (HNO3).\n\n**1. Acid + metal → salt + hydrogen**\n\nMg(s) + 2HCl(aq) → MgCl2(aq) + H2(g). You see fizzing and the metal disappears. Only metals above hydrogen in the reactivity series react (copper, silver and gold do not).\n\n**2. Acid + base → salt + water**\n\nCuO(s) + H2SO4(aq) → CuSO4(aq) + H2O(l). The black solid dissolves to give a blue solution.\n\n**3. Acid + carbonate → salt + water + carbon dioxide**\n\nCaCO3(s) + 2HCl(aq) → CaCl2(aq) + H2O(l) + CO2(g). You see fizzing; the gas turns limewater milky.\n\nThe acid decides the salt: hydrochloric acid → **chlorides**, sulfuric acid → **sulfates**, nitric acid → **nitrates**.'
          },
          {
            h: 'Bases and alkalis',
            body: 'A **base** is an **oxide or hydroxide of a metal**, e.g. copper(II) oxide, CuO; magnesium oxide, MgO; iron(III) hydroxide.\n\nAn **alkali** is a **soluble base**, e.g. sodium hydroxide, NaOH; potassium hydroxide, KOH; calcium hydroxide, Ca(OH)2. (Aqueous ammonia is also an alkali.)\n\nSo all alkalis are bases, but not all bases are alkalis: copper(II) oxide is a base, but it is insoluble, so it is not an alkali.\n\nBases react with acids to form a **salt and water**. This is **neutralisation**:\n\nacid + alkali → salt + water, e.g. NaOH(aq) + HCl(aq) → NaCl(aq) + H2O(l)\n\nUseful background: acids form **H⁺ ions** in water, and alkalis form **OH⁻ ions**. In neutralisation these combine to form water.'
          },
          {
            h: 'Indicators and pH',
            body: 'The **pH scale** runs from 0 to 14. **pH 7 is neutral**; **below 7 is acidic** (the lower, the more acidic); **above 7 is alkaline** (the higher, the more alkaline).\n\n**Universal indicator** has a range of colours, so it shows **how** acidic or alkaline a solution is. Litmus and methyl orange only show **whether** a solution is acidic or alkaline.',
            table: { head: ['Indicator', 'In acid', 'In alkali'], rows: [['Litmus', 'Red', 'Blue'], ['Methyl orange', 'Red', 'Yellow'], ['Universal indicator', 'Red (pH 0–2), orange/yellow (pH 3–6)', 'Blue (pH 8–11), purple/violet (pH 12–14)']] }
          },
          {
            h: 'Using universal indicator to compare solutions',
            body: 'To compare solutions, add a few drops of universal indicator (or dip universal indicator paper) and **match the colour to the pH colour chart**.\n\n- Green, **pH 7**: neutral (e.g. pure water, sodium chloride solution).\n- Red, **pH 1**: strongly acidic (e.g. dilute hydrochloric acid).\n- Orange/yellow, **pH 4–6**: weakly acidic (e.g. vinegar, ethanoic acid).\n- Blue, **pH 8–10**: weakly alkaline (e.g. aqueous ammonia, soap).\n- Purple, **pH 13–14**: strongly alkaline (e.g. sodium hydroxide).\n\nDuring neutralisation of an acid by an alkali, the pH rises steadily towards 7 and then above 7 if excess alkali is added. A pH meter gives a more precise value than universal indicator.'
          }
        ],
        keyTerms: [
          ['Acid', 'A substance that reacts with metals, bases and carbonates to form salts, and turns litmus red; it has a pH below 7.'],
          ['Base', 'An oxide or hydroxide of a metal that reacts with an acid to form a salt and water.'],
          ['Alkali', 'A soluble base; it turns litmus blue and has a pH above 7.'],
          ['Neutralisation', 'The reaction between an acid and a base (or alkali) to produce a salt and water.'],
          ['pH scale', 'A scale from 0 to 14 that shows how acidic or alkaline a solution is; pH 7 is neutral.']
        ],
        worked: [
          {
            q: 'Predict the products and write a word equation for the reaction of calcium carbonate with dilute nitric acid. State two observations. (4 marks)',
            steps: [
              'Use the pattern: carbonate + acid → salt + water + carbon dioxide.',
              'The salt is named from the metal (calcium) and the acid (nitric acid gives nitrates): calcium nitrate.',
              'Word equation: calcium carbonate + nitric acid → calcium nitrate + water + carbon dioxide.',
              'Observations: fizzing (bubbles of carbon dioxide) and the solid disappears.'
            ],
            answer: 'calcium carbonate + nitric acid → calcium nitrate + water + carbon dioxide; you see fizzing and the solid dissolving.'
          }
        ],
        mistakes: [
          'Saying methyl orange turns blue or orange in alkali. It turns yellow in alkali (and red in acid).',
          'Forgetting carbon dioxide as a product of acid + carbonate.',
          'Saying copper reacts with dilute acid to give hydrogen. Copper is below hydrogen in the reactivity series, so there is no reaction.',
          'Calling all bases alkalis. Only soluble bases are alkalis.'
        ],
        examTips: [
          'For “describe what you would see”, give observations: fizzing/effervescence, solid dissolves, colour of solution, not just the product names.',
          'Learn the three general word equations by heart; most salt questions build on them.'
        ]
      },
      {
        id: 'C7.2', title: 'Oxides',
        objectives: [
          'Classify oxides as either acidic, including SO2 and CO2, or basic, including CuO and CaO, related to metallic and non-metallic character'
        ],
        supplement: [
          'Describe amphoteric oxides as oxides that react with acids and with bases to produce a salt and water',
          'Classify Al2O3 and ZnO as amphoteric oxides'
        ],
        notes: [
          {
            h: 'Acidic and basic oxides',
            body: 'Whether an oxide is acidic or basic depends on the element it comes from:\n\n- **Non-metal oxides** are usually **acidic**, e.g. **sulfur dioxide, SO2**, and **carbon dioxide, CO2**. They react with bases/alkalis to form a salt and water, and many dissolve in water to give acidic solutions (SO2 is a cause of acid rain).\n- **Metal oxides** are usually **basic**, e.g. **copper(II) oxide, CuO**, and **calcium oxide, CaO**. They react with acids to form a salt and water.\n\nExamples:\n\n- CO2(g) + 2NaOH(aq) → Na2CO3(aq) + H2O(l) (acidic oxide + alkali)\n- CaO(s) + 2HCl(aq) → CaCl2(aq) + H2O(l) (basic oxide + acid)\n\nThis links to the Periodic Table: going across a period, elements change from metals to non-metals, so their oxides change from basic to acidic.'
          },
          {
            h: 'Amphoteric oxides',
            sup: true,
            body: 'An **amphoteric oxide** reacts with **both acids and bases** to produce a **salt and water**. The two you need to know are **aluminium oxide, Al2O3**, and **zinc oxide, ZnO**.\n\n- ZnO + 2HCl → ZnCl2 + H2O (acting as a base)\n- ZnO also reacts with sodium hydroxide solution to form a salt (sodium zincate) and water (acting as an acid).\n\nAluminium and zinc sit near the metal/non-metal boundary in their behaviour, which is why their oxides show both kinds of behaviour.\n\n**Neutral oxides** (e.g. carbon monoxide, CO) react with neither acids nor bases.',
            table: { head: ['Type', 'Examples', 'Reacts with acids?', 'Reacts with bases?'], rows: [['Acidic', 'SO2, CO2', 'No', 'Yes'], ['Basic', 'CuO, CaO, MgO', 'Yes', 'No'], ['Amphoteric', 'Al2O3, ZnO', 'Yes', 'Yes'], ['Neutral', 'CO', 'No', 'No']] }
          }
        ],
        keyTerms: [
          ['Acidic oxide', 'An oxide, usually of a non-metal, that reacts with bases to form a salt and water.'],
          ['Basic oxide', 'An oxide of a metal that reacts with acids to form a salt and water.'],
          ['Amphoteric oxide', 'An oxide that reacts with both acids and bases to produce a salt and water, e.g. Al2O3 and ZnO.']
        ],
        worked: [
          {
            sup: true, q: 'Classify sulfur dioxide, copper(II) oxide and zinc oxide as acidic, basic or amphoteric, and explain each. (3 marks)',
            steps: [
              'Sulfur is a non-metal, so sulfur dioxide is an acidic oxide: it reacts with bases.',
              'Copper is a metal, so copper(II) oxide is a basic oxide: it reacts with acids.',
              'Zinc oxide reacts with both acids and bases to give a salt and water: it is amphoteric (as is aluminium oxide).'
            ],
            answer: 'SO₂ acidic (non-metal oxide), CuO basic (metal oxide), ZnO amphoteric (reacts with acids and bases).'
          }
        ],
        mistakes: [
          'Calling CuO acidic because it is in “copper sulfate” reactions. Metal oxides are basic.',
          'Saying amphoteric oxides are “neutral”. Neutral oxides react with neither; amphoteric oxides react with both.'
        ],
        examTips: [
          'To show an oxide is amphoteric, you must describe a reaction with an acid AND with a base/alkali.',
          'Link acidic/basic character to the element: non-metal → acidic; metal → basic.'
        ]
      },
      {
        id: 'C7.3', title: 'Preparation of salts',
        objectives: [
          'Describe the preparation, separation and purification of soluble salts by reaction of an acid with an alkali by titration, excess metal, excess insoluble base and excess insoluble carbonate (the general solubility rules for salts are not required)',
          'Define a hydrated substance as a substance that is chemically combined with water and an anhydrous substance as a substance containing no water'
        ],
        supplement: [
          'Describe the preparation of insoluble salts by precipitation (the general solubility rules for salts are not required)'
        ],
        notes: [
          {
            h: 'Soluble salt from an excess of an insoluble solid',
            body: 'Use this method when the other reactant is an **insoluble base**, an **insoluble carbonate** or a **metal**. Example: copper(II) sulfate from copper(II) oxide and dilute sulfuric acid.\n\n- Warm the dilute acid in a beaker.\n- Add the solid a little at a time, stirring, until **no more dissolves** (some solid is left over). The solid is in **excess**, so all the acid has reacted. (With a carbonate or metal, also wait until fizzing stops.)\n- **Filter** to remove the excess solid. The **filtrate** is the salt solution.\n- **Heat the filtrate** in an evaporating basin to evaporate some water until the solution is **saturated** (crystals form on a cold glass rod dipped in it).\n- Leave it to **cool and crystallise**.\n- **Filter** off the crystals, **wash** them with a little cold distilled water and **dry** them between filter papers (or in a warm place).\n\nWhy use excess solid? It makes sure all the acid is used up, and the excess is easy to remove by filtration, so the salt is not contaminated with acid.'
          },
          {
            h: 'Soluble salt by titration (acid + alkali)',
            body: 'When both reactants are **soluble** (an acid and an **alkali**, e.g. sodium hydroxide), you cannot add an excess and filter it off. Instead you add exactly the right amount, found by **titration**.\n\n- Use a **volumetric pipette** to put a fixed volume (e.g. 25.0 cm³) of alkali into a conical flask.\n- Add a few drops of indicator (e.g. methyl orange).\n- Add acid from a **burette** until the indicator **just changes colour** (the end-point). Record the volume of acid used.\n- **Repeat the titration with the same volumes but without the indicator**, so the salt is not contaminated by the indicator. (Alternatively, add activated charcoal to remove the indicator, then filter.)\n- Evaporate some water, crystallise, filter, wash and dry as before.\n\nExample: sodium chloride from sodium hydroxide and hydrochloric acid; potassium nitrate from potassium hydroxide and nitric acid.'
          },
          {
            h: 'Insoluble salts by precipitation',
            sup: true,
            body: 'An **insoluble** salt is made by mixing **two solutions** that contain its ions. The salt forms as a **precipitate**.\n\nExample: barium sulfate from aqueous barium chloride and aqueous sodium sulfate.\n\nBaCl2(aq) + Na2SO4(aq) → BaSO4(s) + 2NaCl(aq)\n\nIonic equation: Ba²⁺(aq) + SO4²⁻(aq) → BaSO4(s)\n\nMethod:\n\n- Mix the two solutions in a beaker; a white precipitate forms.\n- **Filter** the mixture. The insoluble salt is the **residue** on the filter paper.\n- **Wash** the residue with distilled water to remove the soluble impurities (here sodium chloride solution).\n- **Dry** the solid, e.g. in a warm oven or between filter papers.\n\nOther examples: silver chloride (silver nitrate + sodium chloride), lead(II) iodide (lead(II) nitrate + potassium iodide).'
          },
          {
            h: 'Hydrated and anhydrous substances',
            body: 'A **hydrated** substance is **chemically combined with water**. The water is called **water of crystallisation**. An **anhydrous** substance **contains no water**.\n\n- Hydrated copper(II) sulfate, CuSO4·5H2O, is **blue**. Heating it drives off the water and leaves anhydrous copper(II) sulfate, CuSO4, which is **white**.\n- Hydrated cobalt(II) chloride is **pink**; anhydrous cobalt(II) chloride is **blue**.\n\nAdding water to the anhydrous salts reverses the change, which is why they are used as **tests for water** (see C10.1).\n\nWhen crystallising a salt, do not evaporate all the water to dryness: you would lose the water of crystallisation and may decompose the salt.'
          }
        ],
        keyTerms: [
          ['Salt', 'A compound formed when the hydrogen of an acid is replaced by a metal (or ammonium) ion, e.g. in neutralisation.'],
          ['Hydrated substance', 'A substance that is chemically combined with water.'],
          ['Anhydrous substance', 'A substance containing no water.'],
          ['Water of crystallisation', 'Water molecules chemically combined within the crystals of a hydrated salt.'],
          ['Precipitation', 'The formation of an insoluble solid when two solutions are mixed.'],
          ['Titration', 'A method using a burette and pipette to find the exact volumes of acid and alkali that react together.']
        ],
        worked: [
          {
            q: 'Choose a method and reagents to make a pure, dry sample of zinc chloride.',
            steps: [
              'Zinc chloride is a chloride, so use hydrochloric acid.',
              'Zinc oxide (an insoluble base) or zinc carbonate (an insoluble carbonate) or zinc metal can be used. Choose zinc oxide.',
              'Add excess zinc oxide to warm dilute hydrochloric acid until no more dissolves.',
              'Filter off the excess zinc oxide; heat the filtrate to the point of crystallisation; cool; filter, wash with a little cold water and dry the crystals.'
            ],
            answer: 'Excess zinc oxide + dilute hydrochloric acid, then filter, crystallise, wash and dry: ZnO + 2HCl → ZnCl2 + H2O'
          },
          {
            sup: true, q: 'Choose reagents to make insoluble lead(II) sulfate.',
            steps: [
              'An insoluble salt is made by precipitation from two solutions.',
              'One solution must provide Pb²⁺: lead(II) nitrate (nitrates are soluble).',
              'The other must provide SO4²⁻: sodium sulfate or dilute sulfuric acid.',
              'Mix, filter, wash the residue with distilled water and dry.'
            ],
            answer: 'Pb(NO3)2(aq) + Na2SO4(aq) → PbSO4(s) + 2NaNO3(aq); Pb²⁺(aq) + SO4²⁻(aq) → PbSO4(s)'
          }
        ],
        mistakes: [
          'Saying “add excess acid”. In the insoluble-solid method, the SOLID is in excess, so all the acid reacts.',
          'Evaporating the salt solution to dryness. Heat only until crystals start to form, then let it cool.',
          'Using the titration method for an insoluble base like copper(II) oxide. Titration is for an acid and an alkali (both soluble).',
          'Keeping the filtrate when making an insoluble salt. The salt is the residue; the filtrate is thrown away.'
        ],
        examTips: [
          'Write method steps in order, each with its purpose, e.g. “filter to remove excess copper(II) oxide”.',
          'For the titration method, remember the step “repeat without indicator”. It is a favourite mark.',
          'Salt preparation questions often carry 4–6 marks; aim for one clear point per mark.'
        ]
      }
    ],
    questions: [
      { sub: 'C7.1', q: 'What are the products when zinc carbonate reacts with dilute nitric acid?', options: ['Zinc nitrate, water and carbon dioxide', 'Zinc nitrate and hydrogen', 'Zinc nitrate and water only', 'Zinc oxide, water and carbon dioxide'], correct: 0, hint: 'Acid + carbonate gives three products.', why: 'Acid + carbonate → salt + water + carbon dioxide. Nitric acid gives a nitrate salt. Hydrogen forms only with a metal, and “water only” is acid + base.' },
      { sub: 'C7.1', q: 'A solution turns methyl orange yellow and universal indicator purple. What is its pH likely to be?', options: ['1', '7', '13', '5'], correct: 2, hint: 'Both indicators are showing an alkali; purple means strong.', why: 'Methyl orange is yellow in alkali, and purple universal indicator means a strongly alkaline solution, about pH 12–14. pH 1 and 5 are acidic and 7 is neutral (green).' },
      { sub: 'C7.1', q: 'Which statement about bases and alkalis is correct?', options: ['All bases are soluble in water', 'Alkalis are soluble bases', 'Bases are oxides or hydroxides of non-metals', 'Copper(II) oxide is an alkali'], correct: 1, hint: 'Copper(II) oxide is a base that does not dissolve.', why: 'An alkali is a base that dissolves in water. Many bases (such as CuO) are insoluble, so they are not alkalis. Bases are oxides or hydroxides of metals, not non-metals.' },
      { sub: 'C7.1', q: 'Dilute sulfuric acid is added to four metals. Which one does NOT produce bubbles of hydrogen?', options: ['Magnesium', 'Zinc', 'Iron', 'Copper'], correct: 3, hint: 'Look at where each metal is in the reactivity series compared with hydrogen.', why: 'Copper is below hydrogen in the reactivity series, so it cannot displace hydrogen from acids. Magnesium, zinc and iron are above hydrogen and give hydrogen gas.' },
      { sub: 'C7.1', q: 'Sodium hydroxide solution is added a little at a time to dilute hydrochloric acid containing universal indicator. What colour sequence is seen?', options: ['Purple → green → red', 'Red → green → purple', 'Green → red → purple', 'Red → yellow → orange'], correct: 1, hint: 'The pH starts low and rises.', why: 'The acid starts red (pH about 1). As alkali is added the pH rises to 7 at neutralisation (green), then above 7 with excess alkali (blue, then purple). Option A is the reverse order, adding acid to alkali.' },
      { sub: 'C7.2', q: 'Which oxide is acidic?', options: ['Calcium oxide', 'Copper(II) oxide', 'Sulfur dioxide', 'Magnesium oxide'], correct: 2, hint: 'Acidic oxides are usually oxides of non-metals.', why: 'Sulfur is a non-metal, so sulfur dioxide is an acidic oxide (it reacts with alkalis and forms an acidic solution). Calcium, copper and magnesium are metals, so their oxides are basic.' },
      { sub: 'C7.2', q: 'An oxide X reacts with dilute hydrochloric acid and also with aqueous sodium hydroxide. In both reactions a salt and water form. What could X be?', options: ['Zinc oxide', 'Carbon dioxide', 'Calcium oxide', 'Carbon monoxide'], correct: 0, hint: 'An oxide that reacts with both acids and bases.', why: 'Reacting with both acids and bases makes X amphoteric; ZnO (and Al2O3) are amphoteric. CO2 reacts only with bases, CaO only with acids, and CO with neither.', sup: true },
      { sub: 'C7.2', q: 'Which statement about aluminium oxide is correct?', options: ['It is a neutral oxide', 'It is an acidic oxide only', 'It is a basic oxide only', 'It is amphoteric'], correct: 3, hint: 'It is one of the two oxides you need to classify specially.', why: 'Aluminium oxide reacts with both acids and bases to form a salt and water, so it is amphoteric. A neutral oxide (like CO) reacts with neither.', sup: true },
      { sub: 'C7.3', q: 'A student makes copper(II) sulfate crystals from copper(II) oxide and dilute sulfuric acid. Why is the copper(II) oxide added in excess?', options: ['To make the reaction exothermic', 'To make sure all the acid reacts', 'To make the crystals larger', 'To act as a catalyst'], correct: 1, hint: 'What would contaminate the salt if any were left over?', why: 'Excess copper(II) oxide makes sure all the sulfuric acid is used up, so no acid contaminates the salt. The leftover solid is easily removed by filtration. It is a reactant, not a catalyst.' },
      { sub: 'C7.3', q: 'Which pair of solutions would be best for making insoluble silver chloride by precipitation?', options: ['Silver nitrate and sodium chloride', 'Silver chloride and sodium nitrate', 'Silver and hydrochloric acid', 'Silver oxide and water'], correct: 0, hint: 'You need one solution containing Ag⁺ and one containing Cl⁻.', why: 'Mixing aqueous silver nitrate (Ag⁺) with aqueous sodium chloride (Cl⁻) precipitates AgCl. Silver chloride itself is insoluble, so it cannot be a starting solution, and silver metal does not react with dilute acid.', sup: true },
      { sub: 'C7.3', q: 'Which method should be used to make sodium sulfate from sodium hydroxide and sulfuric acid?', options: ['Add excess sodium hydroxide, filter, then crystallise the filtrate', 'Precipitation, then filter off the residue and wash and dry it', 'Titration, then repeat without indicator and crystallise', 'Add excess sulfuric acid, then evaporate the solution to dryness'], correct: 2, hint: 'Both reactants are soluble.', why: 'Sodium hydroxide is an alkali (soluble), so excess cannot be filtered off. Titration finds the exact volumes; repeating without indicator gives a pure solution to crystallise. Sodium sulfate is soluble, so precipitation does not work.' },
      { sub: 'C7.3', q: 'White anhydrous copper(II) sulfate turns blue when a liquid is added. What does this show?', options: ['The liquid is an acid', 'The liquid contains water', 'The liquid is pure water', 'The copper(II) sulfate has been reduced'], correct: 1, hint: 'Anhydrous means “without water”.', why: 'Water combines with anhydrous copper(II) sulfate to form the blue hydrated salt, so the liquid contains water. It does not prove the water is pure; that needs a melting or boiling point test.' },
      { sub: 'C7.3', q: 'Which step is used when making an insoluble salt but NOT when making a soluble salt from an insoluble base?', options: ['Filtering the reaction mixture through filter paper', 'Drying the product between sheets of filter paper', 'Heating the filtrate to its crystallisation point', 'Washing the residue on the filter paper as the product'], correct: 3, hint: 'Where does the product end up after filtering?', why: 'For an insoluble salt, the product is the residue on the filter paper, which is washed and dried. For a soluble salt from an insoluble base, the residue is the unwanted excess base and the product is in the filtrate. Both methods use filtering and drying, and crystallising is only for soluble salts.', sup: true },
      { sub: 'C7.1', q: 'What colour is litmus in an acid?', options: ['Blue', 'Purple', 'Red', 'Yellow'], correct: 2, hint: 'Acids turn blue litmus...', why: 'Acids turn litmus red; alkalis turn it blue.' },
      { sub: 'C7.1', q: 'What are the products when dilute hydrochloric acid reacts with magnesium?', options: ['Magnesium chloride and hydrogen', 'Magnesium chloride and water', 'Magnesium oxide and hydrogen', 'Magnesium chloride, water and carbon dioxide'], correct: 0, hint: 'Metal + acid →', why: 'Metal + acid → salt + hydrogen, so magnesium chloride and hydrogen. Water and carbon dioxide come from carbonates.' },
      { sub: 'C7.1', q: 'A solution has pH 13. How would you describe it?', options: ['Strongly acidic', 'Weakly acidic', 'Neutral', 'Strongly alkaline'], correct: 3, hint: 'pH above 7.', why: 'pH 7 is neutral; above 7 is alkaline, and the higher the number the more alkaline. pH 13 is strongly alkaline (universal indicator purple).' },
      { sub: 'C7.2', q: 'Calcium oxide reacts with acids to form a salt and water. What type of oxide is it?', options: ['Acidic', 'Basic', 'Neutral', 'Amphoteric'], correct: 1, hint: 'Metal oxides are usually...', why: 'Calcium oxide is a metal oxide that reacts with acids, so it is basic. Non-metal oxides such as SO₂ and CO₂ are acidic.' },
      { sub: 'C7.3', q: 'When making a soluble salt from an insoluble base, why is the base added in excess?', options: ['To make sure all the acid is used up', 'To speed up crystallisation', 'To make the salt insoluble', 'To act as a catalyst'], correct: 0, hint: 'What should be left over?', why: 'Adding excess base makes sure all the acid reacts; the unreacted base is then filtered off, leaving a solution of the salt only.' },
      { sub: 'C7.3', q: 'Which pair of reactants would make zinc chloride?', options: ['Zinc and dilute sulfuric acid', 'Zinc oxide and dilute nitric acid', 'Zinc carbonate and dilute hydrochloric acid', 'Zinc and sodium chloride solution'], correct: 2, hint: 'Chloride salts come from hydrochloric acid.', why: 'Hydrochloric acid gives chloride salts: zinc carbonate + hydrochloric acid → zinc chloride + water + carbon dioxide. Sulfuric acid gives sulfates and nitric acid nitrates.' },
      { sub: 'C7.2', q: 'An oxide of an element dissolves in water. The solution turns blue litmus paper red. What type of element is it?', options: ['A transition element', 'A non-metal', 'A Group I element', 'A metal'], correct: 1, hint: 'What does red litmus mean?', why: 'The solution is acidic, so the oxide is acidic. Acidic oxides are the oxides of non-metals, such as SO₂ and CO₂.' },
      { sub: 'C7.2', q: 'Sulfur dioxide is an acidic oxide. Which substance will it react with to form a salt and water?', options: ['Dilute sulfuric acid', 'Dilute hydrochloric acid', 'Aqueous sodium hydroxide', 'Carbon dioxide'], correct: 2, hint: 'An acidic oxide reacts with the opposite.', why: 'Acidic oxides react with bases and alkalis, such as sodium hydroxide, to make a salt and water.' },
      { sub: 'C7.2', q: 'Which list contains one acidic, one basic and one amphoteric oxide, in that order?', options: ['CO₂, CaO, Al₂O₃', 'SO₂, Al₂O₃, CuO', 'ZnO, CaO, CO₂', 'CuO, SO₂, ZnO'], correct: 0, hint: 'Non-metal oxide, metal oxide, then one of the two special ones.', why: 'CO₂ is the oxide of a non-metal (acidic), CaO is the oxide of a metal (basic), and Al₂O₃ is amphoteric, like ZnO.', sup: true }
    ],
    written: [
      { sub: 'C7.1', q: 'Describe what you would observe when dilute hydrochloric acid is added to (a) magnesium ribbon and (b) solid calcium carbonate. Name the gas made in each case and give a test for it.', marks: 6, markScheme: ['(a) Fizzing / bubbles; magnesium disappears / gets smaller', 'Gas: hydrogen', 'Test: lighted splint gives a squeaky pop', '(b) Fizzing / bubbles; solid disappears', 'Gas: carbon dioxide', 'Test: limewater turns milky / cloudy'] },
      { sub: 'C7.3', q: 'Describe how to make pure, dry crystals of magnesium sulfate starting from magnesium carbonate and dilute sulfuric acid.', marks: 6, markScheme: ['Add magnesium carbonate to (warm) dilute sulfuric acid', 'Add until in excess / until no more fizzing / some solid remains', 'Filter to remove excess magnesium carbonate', 'Heat / evaporate the filtrate until saturated / crystals start to form (on a glass rod)', 'Leave to cool and crystallise', 'Filter off crystals, wash with a little cold distilled water and dry (between filter papers)'] },
      { sub: 'C7.3', q: 'Barium sulfate is insoluble in water.\n(a) Name two solutions that could be mixed to make barium sulfate.\n(b) Write the ionic equation with state symbols.\n(c) Describe how a pure, dry sample of barium sulfate is obtained from the mixture.', marks: 5, markScheme: ['(a) A soluble barium salt, e.g. barium chloride / barium nitrate (aqueous)', 'And a soluble sulfate, e.g. sodium sulfate / dilute sulfuric acid', '(b) Ba²⁺(aq) + SO4²⁻(aq) → BaSO4(s)', '(c) Filter and keep the residue', 'Wash with distilled water and dry'], sup: true },
      { sub: 'C7.2', q: 'Zinc oxide is described as amphoteric.\n(a) State what is meant by an amphoteric oxide.\n(b) Name one other amphoteric oxide.\n(c) Classify calcium oxide and carbon dioxide as acidic or basic and explain.', marks: 4, markScheme: ['(a) Reacts with both acids and bases to give a salt and water', '(b) Aluminium oxide / Al2O3', '(c) Calcium oxide is basic because it is a metal oxide (reacts with acids)', 'Carbon dioxide is acidic because it is a non-metal oxide (reacts with bases)'], sup: true },
      { sub: 'C7.1', q: 'Describe how universal indicator can be used to compare the acidity of two acids of the same concentration, and state what is seen.', marks: 3, markScheme: ['Add (a few drops of) universal indicator to equal volumes of each acid', 'Compare the colour with a pH colour chart to find the pH', 'The acid with the lower pH / red rather than orange / yellow is more acidic'] },
      { sub: 'C7.3', q: 'Copper(II) sulfate crystals are blue and hydrated. When heated they turn white. Explain what is meant by hydrated and anhydrous, and what happens when water is added back to the white solid.', marks: 3, markScheme: ['Hydrated: chemically combined with water', 'Anhydrous: contains no water / heating removed the water', 'Adding water turns it blue again (and it gets hot)'] },
      { sub: 'C7.2', q: 'Copper(II) oxide is a black solid that does not dissolve in water. It reacts with warm dilute sulfuric acid.\n(a) State the type of oxide that copper(II) oxide is.\n(b) Name the salt that is formed.\n(c) Suggest why copper(II) oxide is not called an alkali.', marks: 3, markScheme: ['(a) Basic', '(b) Copper(II) sulfate', '(c) An alkali is a soluble base / copper(II) oxide is insoluble in water'], model: 'Copper(II) oxide is a basic oxide. The salt is copper(II) sulfate. An alkali is a soluble base, and copper(II) oxide does not dissolve in water, so it is not an alkali.' }
    ]
  },
  {
    id: 'C8', strand: 'chem', emoji: '🗂️',
    title: 'The Periodic Table',
    subtitle: 'Periods and groups, trends, Group I, Group VII and displacement, transition elements, noble gases',
    summary: 'The Periodic Table arranges the elements so that similar ones sit together. Knowing where an element is lets you predict how it behaves. This topic covers the arrangement of the table, the alkali metals, the halogens, the transition elements and the noble gases, and how to predict properties from trends.',
    subtopics: [
      {
        id: 'C8.1', title: 'Arrangement of elements',
        objectives: [
          'Describe the Periodic Table as an arrangement of elements in periods and groups and in order of increasing proton number/atomic number',
          'Describe the change from metallic to non-metallic character across a period',
          'Explain similarities in the chemical properties of elements in the same group of the Periodic Table in terms of their electronic configuration'
        ],
        supplement: [
          'Identify trends in groups, given information about the elements'
        ],
        notes: [
          {
            h: 'Periods and groups',
            body: 'The Periodic Table lists the elements in order of **increasing proton number** (atomic number).\n\n- A horizontal row is a **period**. The period number equals the number of occupied electron shells.\n- A vertical column is a **group**. Elements in the same group have the **same number of outer-shell electrons** (equal to the group number for Groups I–VII).\n\nGroup names: Group I = **alkali metals**; Group VII = **halogens**; Group VIII (sometimes called Group 0) = **noble gases**. The block in the middle contains the **transition elements**.\n\nMetals are on the **left** and in the middle; non-metals are on the **right**. A zig-zag line separates them.'
          },
          {
            h: 'Metallic to non-metallic across a period',
            body: 'Going **across a period** from left to right, the elements change from **metals** to **non-metals**.\n\nPeriod 3 shows this clearly:',
            table: { head: ['Element', 'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar'], rows: [['Outer electrons', '1', '2', '3', '4', '5', '6', '7', '8'], ['Character', 'Metal', 'Metal', 'Metal', 'Metalloid', 'Non-metal', 'Non-metal', 'Non-metal', 'Non-metal'], ['Oxide', 'Basic', 'Basic', 'Amphoteric', 'Acidic', 'Acidic', 'Acidic', 'Acidic', 'None']] }
          },
          {
            h: 'Why elements in a group behave alike',
            body: 'Chemical reactions involve the **outer-shell electrons**. Elements in the same group have the **same number of electrons in their outer shell**, so they react in **similar ways**.\n\nExamples:\n\n- Lithium (2,1), sodium (2,8,1) and potassium (2,8,8,1) each have **one** outer electron. Each loses it to form a **+1 ion**, and each reacts with water to form an alkaline hydroxide and hydrogen.\n- Chlorine (2,8,7) and bromine (2,8,18,7) each have **seven** outer electrons. Each gains one electron to form a **−1 ion**.\n\nThe properties are similar but not identical: there is a **trend** (gradual change) going down the group.'
          },
          {
            h: 'Spotting trends from data',
            sup: true,
            body: 'In the exam you may be given a table of data for elements in a group and asked to describe the trend or predict a missing value.\n\n- Look at whether each property **increases** or **decreases** going down the group.\n- To predict a missing value for an element in the middle, it should lie **between** the values above and below it.\n- To predict for an element at the bottom, **continue the pattern** (e.g. if each step adds about 30 °C, add about 30 °C again).\n- Describe trends using the group direction: “**down the group**, the melting point decreases”.\n\nDo not claim a perfectly regular change; trends are general.'
          }
        ],
        keyTerms: [
          ['Period', 'A horizontal row of the Periodic Table; elements in it have the same number of occupied electron shells.'],
          ['Group', 'A vertical column of the Periodic Table; elements in it have the same number of outer-shell electrons and similar chemical properties.'],
          ['Proton number', 'The number of protons in the nucleus; the Periodic Table is arranged in order of increasing proton number.'],
          ['Trend', 'A gradual change in a property going down a group or across a period.']
        ],
        worked: [
          { q: 'Element X has the electronic configuration 2,8,2. Without using a Periodic Table, state its group, its period, and whether it is a metal or a non-metal. (3 marks)', steps: ['Outer electrons give the group: 2 outer electrons, so Group II.', 'The number of shells gives the period: 3 shells, so Period 3.', 'Elements with few outer electrons are on the left of the table, so X is a metal.'], answer: 'Group II, Period 3, a metal (it is magnesium)' }
        ],
        mistakes: [
          'Saying the table is arranged by increasing mass number or relative atomic mass. It is by proton number.',
          'Explaining group similarity by “the same number of shells”. That describes a period; groups share the same number of outer electrons.'
        ],
        examTips: [
          'When explaining similar reactions, say “same number of outer-shell electrons”, not just “same group”.',
          'When predicting a value, give a single number or a narrow range and justify it from the trend.'
        ]
      },
      {
        id: 'C8.2', title: 'Group I properties',
        objectives: [
          'Describe the Group I alkali metals, lithium, sodium and potassium, as relatively soft metals with general trends down the group, limited to decreasing melting point, increasing density and increasing reactivity with water'
        ],
        supplement: [
          'Predict the properties of other elements in Group I, given information about the elements'
        ],
        notes: [
          {
            h: 'The alkali metals',
            body: 'Lithium, sodium and potassium are **Group I alkali metals**. They are:\n\n- **relatively soft**: they can be cut with a knife;\n- **shiny** when freshly cut, but quickly **tarnish** in air as they react with oxygen;\n- stored **under oil** to stop them reacting with air and water;\n- **low density**: lithium, sodium and potassium all float on water.\n\nGeneral trends **down the group** (Li → Na → K):\n\n- **melting point decreases**;\n- **density increases** (general trend; potassium is actually slightly less dense than sodium, but the trend across the whole group is upward);\n- **reactivity with water increases**.',
            table: { head: ['Metal', 'Melting point / °C', 'Density / g/cm³', 'Reaction with cold water'], rows: [['Lithium', '181', '0.53', 'Floats, fizzes steadily, slowly gets smaller'], ['Sodium', '98', '0.97', 'Floats, melts into a ball, moves around quickly, fizzes'], ['Potassium', '63', '0.86', 'Floats, melts, moves very quickly, lilac flame, may spark or explode']] }
          },
          {
            h: 'Reaction with water',
            body: 'All Group I metals react with cold water to form an **alkaline metal hydroxide** solution and **hydrogen** gas:\n\n2Li(s) + 2H2O(l) → 2LiOH(aq) + H2(g)\n\n2Na(s) + 2H2O(l) → 2NaOH(aq) + H2(g)\n\n2K(s) + 2H2O(l) → 2KOH(aq) + H2(g)\n\nAdding universal indicator to the water afterwards gives a **purple** (strongly alkaline) colour. The reaction gets **more vigorous down the group**: potassium reacts so fast that the hydrogen ignites with a lilac flame.\n\nThey react in the same way because each atom has **one outer electron**, which it loses to form a +1 ion. It is lost more easily further down the group, because the outer electron is further from the nucleus.'
          },
          {
            h: 'Predicting rubidium and caesium',
            sup: true,
            body: 'Rubidium (Rb) and caesium (Cs) are below potassium. Following the trends, you can predict that they:\n\n- are **soft** metals with **lower melting points** than potassium (Rb about 39 °C; Cs about 28 °C, which would melt on a hot day);\n- have **higher densities** (rubidium and caesium are denser than water, so they would sink);\n- react **even more violently** with water (explosively), forming RbOH or CsOH and hydrogen;\n- form **+1 ions** and compounds with similar formulas, e.g. RbCl, Cs2O.\n\nWhen predicting, state the property AND compare it with a named element above, e.g. “caesium reacts more vigorously than potassium”.'
          }
        ],
        keyTerms: [
          ['Alkali metals', 'The Group I elements (e.g. lithium, sodium, potassium): soft, reactive metals that react with water to form alkaline hydroxides and hydrogen.'],
          ['Tarnish', 'When a freshly cut shiny metal surface becomes dull because it reacts with air.']
        ],
        worked: [
          {
            sup: true, q: 'Rubidium is below potassium in Group I. Predict its reaction with water and its melting point compared with potassium (63 °C). (3 marks)',
            steps: [
              'Use the trends down Group I: reactivity with water increases, melting point decreases, density increases.',
              'So rubidium reacts more vigorously than potassium, forming rubidium hydroxide and hydrogen (it may explode).',
              'Its melting point is lower than 63 °C.'
            ],
            answer: 'Rubidium reacts more violently than potassium with water, giving rubidium hydroxide and hydrogen, and melts below 63 °C.'
          }
        ],
        mistakes: [
          'Saying Group I metals get harder down the group. They get softer (and melting point decreases).',
          'Writing NaOH2 or Na + H2O → NaO + H2. The hydroxide of a Group I metal is MOH, and the equation needs balancing with 2s.',
          'Saying reactivity decreases down Group I. That is Group VII; Group I is the opposite.'
        ],
        examTips: [
          'Observation marks for sodium + water: floats, melts into a ball, moves around, fizzes, gets smaller/disappears. Give at least three.',
          'For a “predict” question, link each prediction to the trend: “further down the group, so …”.'
        ]
      },
      {
        id: 'C8.3', title: 'Group VII properties',
        objectives: [
          'Describe the Group VII halogens, chlorine, bromine and iodine, as diatomic non-metals with general trends down the group, limited to increasing density and decreasing reactivity',
          'State the appearance of the halogens at r.t.p.: chlorine, a pale yellow-green gas; bromine, a red-brown liquid; iodine, a grey-black solid'
        ],
        supplement: [
          'Describe and explain the displacement reactions of halogens with other halide ions',
          'Predict the properties of other elements in Group VII, given information about the elements'
        ],
        notes: [
          {
            h: 'The halogens',
            body: 'The **halogens** are the Group VII elements. They are **non-metals** that exist as **diatomic molecules**: F2, Cl2, Br2, I2.\n\nDown the group (Cl → Br → I):\n\n- **density increases**;\n- **reactivity decreases**;\n- the colour gets darker and melting and boiling points increase, so the state changes from gas to liquid to solid.',
            table: { head: ['Halogen', 'Formula', 'Appearance at r.t.p.'], rows: [['Chlorine', 'Cl2', 'Pale yellow-green gas'], ['Bromine', 'Br2', 'Red-brown liquid'], ['Iodine', 'I2', 'Grey-black solid']] }
          },
          {
            h: 'Halogen displacement reactions',
            sup: true,
            body: 'A **more reactive halogen displaces a less reactive halogen** from a solution of its halide ions.\n\n- Chlorine + potassium bromide: Cl2(aq) + 2KBr(aq) → 2KCl(aq) + Br2(aq). The solution turns **orange/yellow-orange** as bromine forms.\n- Chlorine + potassium iodide: Cl2(aq) + 2KI(aq) → 2KCl(aq) + I2(aq). The solution turns **brown** as iodine forms.\n- Bromine + potassium iodide: Br2(aq) + 2KI(aq) → 2KBr(aq) + I2(aq). Orange to **brown**.\n- Iodine + potassium chloride or bromide: **no reaction**, because iodine is the least reactive.\n\nIonic equations (potassium ions are spectators): Cl2 + 2Br⁻ → 2Cl⁻ + Br2; Cl2 + 2I⁻ → 2Cl⁻ + I2; Br2 + 2I⁻ → 2Br⁻ + I2.\n\n**Explanation**: halogen atoms react by **gaining** an electron. The more reactive halogen gains electrons from the halide ions of the less reactive halogen. These are **redox** reactions: the halogen is reduced (gains electrons) and the halide ion is oxidised (loses electrons).',
            table: { head: ['', 'KCl(aq)', 'KBr(aq)', 'KI(aq)'], rows: [['Chlorine water', '—', 'Turns orange', 'Turns brown'], ['Bromine water', 'No change', '—', 'Turns brown'], ['Iodine solution', 'No change', 'No change', '—']] }
          },
          {
            h: 'Predicting fluorine and astatine',
            sup: true,
            body: 'Using the trends:\n\n- **Fluorine** (above chlorine) is predicted to be a **gas**, paler in colour (it is pale yellow), with a **lower density** and to be the **most reactive** halogen. It would displace chlorine, bromine and iodine from their halides.\n- **Astatine** (below iodine) is predicted to be a **black solid**, with a **higher density** and higher melting point than iodine, and to be the **least reactive** halogen. It would not displace any of the halogens above it. It would still form At⁻ ions and diatomic molecules, At2.'
          }
        ],
        keyTerms: [
          ['Halogens', 'The Group VII elements: non-metals that exist as diatomic molecules and become less reactive down the group.'],
          ['Diatomic', 'Made of molecules containing two atoms, e.g. Cl2.'],
          ['Halide ion', 'A negative ion formed by a halogen, e.g. Cl⁻, Br⁻, I⁻.'],
          ['Displacement reaction', 'A reaction in which a more reactive element takes the place of a less reactive element in a compound.']
        ],
        worked: [
          {
            sup: true, q: 'Chlorine water is added to aqueous potassium bromide. Predict and explain the result. (3 marks)',
            steps: [
              'Compare reactivity: chlorine is above bromine in Group VII, so chlorine is more reactive.',
              'A more reactive halogen displaces a less reactive one: chlorine + potassium bromide → potassium chloride + bromine.',
              'Observation: the colourless solution turns orange / yellow-brown as bromine forms.'
            ],
            answer: 'The solution turns orange because chlorine, being more reactive, displaces bromine from potassium bromide.'
          }
        ],
        mistakes: [
          'Saying chlorine displaces “bromine” from bromine water. Displacement happens with bromide IONS (e.g. potassium bromide).',
          'Mixing up halogen and halide: chlorine (Cl2) is the element; chloride (Cl⁻) is the ion.',
          'Saying reactivity increases down Group VII. It decreases.'
        ],
        examTips: [
          'Learn the exact appearance words from the syllabus: pale yellow-green gas, red-brown liquid, grey-black solid.',
          'For a displacement explanation, state which halogen is more reactive and that it displaces the less reactive one from its compound/halide ions.'
        ]
      },
      {
        id: 'C8.4', title: 'Transition elements',
        objectives: [
          'Describe the transition elements as metals that have high densities, have high melting points, form coloured compounds, and often act as catalysts as elements and in compounds'
        ],
        notes: [
          {
            h: 'Properties of transition elements',
            body: 'The **transition elements** are the block of metals in the middle of the Periodic Table, between Group II and Group III. Examples: iron, copper, nickel, chromium and manganese.\n\nCompared with Group I metals, transition elements:\n\n- have **high densities**;\n- have **high melting points** (iron 1538 °C compared with sodium 98 °C);\n- form **coloured compounds**;\n- often act as **catalysts**, both as the **elements** and in their **compounds**.\n\nThey are also harder and stronger and react much more slowly with water and oxygen than Group I metals.',
            table: { head: ['Property', 'Transition metal (e.g. iron)', 'Group I metal (e.g. sodium)'], rows: [['Density', 'High (7.9 g/cm³)', 'Low (0.97 g/cm³)'], ['Melting point', 'High (1538 °C)', 'Low (98 °C)'], ['Colour of compounds', 'Often coloured', 'White / colourless'], ['Catalyst?', 'Often', 'No']] }
          },
          {
            h: 'Coloured compounds and catalysts',
            body: '**Coloured compounds** (and their solutions):\n\n- copper(II) compounds are usually **blue** (e.g. copper(II) sulfate solution) or green;\n- iron(II) compounds are usually **pale green**;\n- iron(III) compounds are usually **yellow-brown / orange-brown**;\n- potassium manganate(VII) is **purple**.\n\nThese colours are used in tests for ions (see C12.5).\n\n**Catalysts**:\n\n- **iron** is the catalyst in the manufacture of ammonia;\n- **nickel** is the catalyst for adding hydrogen to alkenes (C11.5);\n- **manganese(IV) oxide** catalyses the decomposition of hydrogen peroxide.'
          }
        ],
        keyTerms: [
          ['Transition elements', 'The metals in the central block of the Periodic Table; they have high densities and melting points, form coloured compounds and often act as catalysts.'],
          ['Catalyst', 'A substance that increases the rate of a reaction and is unchanged at the end of the reaction.']
        ],
        worked: [
          { q: 'Metal A has a density of 0.86 g/cm³ and melts at 63 °C. Metal B has a density of 8.9 g/cm³ and melts at 1085 °C. One is potassium and one is copper. Which is which? Explain. (3 marks)', steps: ['Copper is a transition element, so it should have a high density and a high melting point. That matches B.', 'Potassium is in Group I, so it should have a low density and a low melting point. That matches A.', 'Check with something you know: potassium floats on water, so its density must be below 1 g/cm³.'], answer: 'A is potassium and B is copper.' }
        ],
        mistakes: [
          'Saying transition metals are coloured. It is their compounds that are coloured; most of the metals themselves are grey/silvery (copper is the exception).',
          'Saying transition metals are “catalysts in all reactions”. They often act as catalysts, in specific reactions.'
        ],
        examTips: [
          'When asked for properties of transition elements, choose from the four in the syllabus: high density, high melting point, coloured compounds, catalysts.',
          'A compound in a question that is coloured (e.g. blue, green, brown) is a strong clue it contains a transition element.'
        ]
      },
      {
        id: 'C8.5', title: 'Noble gases',
        objectives: [
          'Describe the Group VIII noble gases as unreactive, monatomic gases and explain this in terms of electronic configuration'
        ],
        notes: [
          {
            h: 'Unreactive and monatomic',
            body: 'The **noble gases** are in **Group VIII**: helium, neon, argon, krypton, xenon and radon.\n\n- They are **monatomic**: they exist as **single atoms** (He, Ne, Ar), not molecules.\n- They are **unreactive** (inert).\n\n**Explanation**: each noble gas atom has a **full outer shell** of electrons (helium 2; neon 2,8; argon 2,8,8). A full outer shell is very stable, so the atoms have **no tendency to lose, gain or share electrons**. They therefore do not form bonds with each other (so they are monatomic) or with other elements (so they are unreactive).'
          },
          {
            h: 'Uses linked to properties',
            body: 'Because they are unreactive, noble gases are useful where a reaction must be avoided:\n\n- **Argon** fills filament lamps and is used as an inert atmosphere in welding: the hot metal does not react with it.\n- **Helium** fills balloons and airships: it has a very low density and, unlike hydrogen, does not burn.\n- **Neon** is used in advertising signs: it glows when electricity passes through it.\n\nThe noble gases make up about 1% of the air (mostly argon).'
          }
        ],
        keyTerms: [
          ['Noble gases', 'The Group VIII elements: unreactive, monatomic gases with full outer electron shells.'],
          ['Monatomic', 'Existing as single, separate atoms.']
        ],
        worked: [
          { q: 'Neon has the electronic configuration 2,8. Explain why neon does not react with sodium, which has the configuration 2,8,1. (2 marks)', steps: ['Neon already has a full outer shell of 8 electrons.', 'So it does not gain, lose or share electrons. It has no reason to take the outer electron from sodium.'], answer: 'Neon has a full outer shell, so it does not gain, lose or share electrons.' }
        ],
        mistakes: [
          'Saying noble gases have “8 outer electrons” as the reason for all of them. Helium has only 2, which is still a full shell: say “full outer shell”.',
          'Writing noble gases as diatomic (He2, Ar2). They are monatomic.'
        ],
        examTips: [
          'Link the property to the structure: full outer shell → does not need to gain, lose or share electrons → unreactive and monatomic.'
        ]
      }
    ],
    questions: [
      { sub: 'C8.1', q: 'In what order are the elements arranged in the Periodic Table?', options: ['Increasing proton number', 'Increasing relative atomic mass', 'Increasing number of neutrons', 'Increasing reactivity'], correct: 0, hint: 'It is the number that defines each element.', why: 'The modern Periodic Table is arranged by increasing proton (atomic) number. Relative atomic mass mostly follows the same order but not always (argon is heavier than potassium). Neutron number and reactivity do not set the order.' },
      { sub: 'C8.1', q: 'Why do sodium and potassium have similar chemical properties?', options: ['They have the same number of electron shells', 'They have the same number of outer-shell electrons', 'They have the same number of neutrons', 'They are both in Period 3'], correct: 1, hint: 'Reactions involve the outer electrons.', why: 'Na (2,8,1) and K (2,8,8,1) both have one outer electron, so they react similarly. They have different numbers of shells (so they are in different periods: 3 and 4) and different numbers of neutrons.' },
      { sub: 'C8.1', q: 'Which element in Period 3 has the most metallic character?', options: ['Aluminium', 'Silicon', 'Sodium', 'Chlorine'], correct: 2, hint: 'Metallic character decreases from left to right.', why: 'Metallic character decreases across a period, so sodium, at the far left of Period 3 (Group I), is the most metallic. Chlorine is a non-metal and silicon is a metalloid.' },
      { sub: 'C8.2', q: 'Which statement describes the trends going down Group I from lithium to potassium?', options: ['Melting point decreases and reactivity increases', 'Melting point increases and reactivity increases', 'Melting point decreases and reactivity decreases', 'Melting point increases and density decreases'], correct: 0, hint: 'Potassium melts at a lower temperature than lithium and reacts more violently.', why: 'Down Group I the melting point decreases (181 → 98 → 63 °C) and reactivity with water increases. The general density trend is an increase. Options B, C and D each have at least one trend reversed.' },
      { sub: 'C8.2', q: 'A small piece of sodium is added to water containing universal indicator. Which observation is NOT expected?', options: ['The sodium floats on the surface of the water', 'The sodium melts into a shiny ball', 'The indicator turns purple around the sodium', 'The sodium sinks and a red colour forms'], correct: 3, hint: 'Sodium is less dense than water and forms an alkali.', why: 'Sodium is less dense than water, so it floats, and it forms sodium hydroxide, an alkali, so universal indicator turns purple, not red. Melting into a ball happens because the reaction is exothermic and sodium has a low melting point.' },
      { sub: 'C8.2', q: 'Caesium is below potassium in Group I. Which prediction about caesium is correct?', options: ['It reacts with water to form caesium hydroxide and hydrogen, more violently than potassium', 'It has a higher melting point than potassium, because its atoms are larger', 'It forms Cs²⁺ ions by losing two outer electrons when it reacts', 'It does not react with water because it is so far down the group'], correct: 0, hint: 'Continue the Group I trends.', why: 'Reactivity increases down Group I, so caesium reacts even more violently than potassium, forming CsOH and H2. Melting point decreases down the group, and Group I elements form +1 ions.', sup: true },
      { sub: 'C8.3', q: 'What is the appearance of bromine at room temperature and pressure?', options: ['Pale yellow-green gas', 'Grey-black solid', 'Red-brown liquid', 'Colourless gas'], correct: 2, hint: 'Bromine is one of only two elements that are liquid at room temperature.', why: 'Bromine is a red-brown liquid at r.t.p. A pale yellow-green gas is chlorine and a grey-black solid is iodine.' },
      { sub: 'C8.3', q: 'Chlorine water is added to aqueous potassium iodide. What is seen and why?', options: ['No change, because chlorine is less reactive than iodine', 'The solution turns brown, because chlorine displaces iodine', 'A white precipitate forms, because potassium chloride is insoluble', 'The solution turns orange, because bromine forms'], correct: 1, hint: 'Which halogen is more reactive?', why: 'Chlorine is more reactive than iodine, so it displaces iodine from iodide ions: Cl2 + 2I⁻ → 2Cl⁻ + I2. Iodine gives a brown solution. Potassium chloride is soluble, and there is no bromine in the mixture.', sup: true },
      { sub: 'C8.3', q: 'Which mixture would produce NO reaction?', options: ['Chlorine + aqueous sodium bromide', 'Bromine + aqueous potassium iodide', 'Chlorine + aqueous sodium iodide', 'Iodine + aqueous potassium bromide'], correct: 3, hint: 'A halogen can only displace one that is less reactive.', why: 'Iodine is less reactive than bromine, so it cannot displace bromide ions. In each of the other mixtures the free halogen is more reactive than the halide, so displacement happens.', sup: true },
      { sub: 'C8.3', q: 'In the reaction Br2 + 2I⁻ → 2Br⁻ + I2, which statement is correct?', options: ['Bromine is reduced because it gains electrons', 'Iodide ions are reduced because they gain electrons', 'Bromine is oxidised because it loses electrons', 'It is not a redox reaction'], correct: 0, hint: 'Write half-equations: what happens to Br2? To I⁻?', why: 'Br2 + 2e⁻ → 2Br⁻: bromine gains electrons, so it is reduced. 2I⁻ → I2 + 2e⁻: iodide ions lose electrons, so they are oxidised. So it is a redox reaction.', sup: true },
      { sub: 'C8.3', q: 'Astatine is below iodine in Group VII. Which prediction is most likely?', options: ['A pale yellow gas that is more reactive than iodine', 'A black solid that is less reactive than iodine', 'A red-brown liquid that is more reactive than chlorine', 'A colourless monatomic gas'], correct: 1, hint: 'Follow the trends in state, colour and reactivity.', why: 'Down Group VII the halogens get darker, change from gas to liquid to solid, and become less reactive. So astatine should be a dark (black) solid, less reactive than iodine. A colourless monatomic gas describes a noble gas.', sup: true },
      { sub: 'C8.4', q: 'Which property is typical of transition elements but NOT of Group I metals?', options: ['They conduct electricity', 'They form positive ions', 'They form coloured compounds', 'They are shiny when freshly cut'], correct: 2, hint: 'Think of copper(II) sulfate solution.', why: 'Transition elements form coloured compounds (e.g. blue copper(II) sulfate), while Group I compounds are white. All metals conduct electricity, form positive ions and are shiny when freshly cut.' },
      { sub: 'C8.4', q: 'Metal X has a density of 8.9 g/cm³, melts at 1455 °C and forms a green chloride. Which metal could X be?', options: ['Potassium', 'Nickel', 'Calcium', 'Lithium'], correct: 1, hint: 'High density, high melting point, coloured compound.', why: 'All three properties point to a transition element; nickel fits (nickel(II) compounds are green). Potassium, calcium and lithium have low densities, lower melting points and white compounds.' },
      { sub: 'C8.5', q: 'Why are the noble gases unreactive?', options: ['They are gases at room temperature', 'They have a full outer shell of electrons', 'They have no electrons', 'Their atoms are very small'], correct: 1, hint: 'Look at their electronic configurations.', why: 'Noble gas atoms have full outer shells (He 2, Ne 2,8, Ar 2,8,8), so they do not need to lose, gain or share electrons. Being a gas does not make something unreactive (chlorine is a very reactive gas).' },
      { sub: 'C8.5', q: 'Why is argon, rather than air, used inside some filament lamps?', options: ['It is unreactive, so the hot filament does not react with it', 'It is a good conductor of electricity', 'It glows brightly when heated', 'It makes the filament reach a higher temperature'], correct: 0, hint: 'What would oxygen do to a white-hot metal filament?', why: 'Argon is unreactive, so the very hot tungsten filament does not react with it. In air, oxygen would react with the filament and it would burn out. Argon is not a good conductor.' },
      { sub: 'C8.1', q: 'Elements in the same period have the same…', options: ['number of outer-shell electrons', 'number of occupied electron shells', 'chemical properties', 'number of neutrons'], correct: 1, hint: 'Periods are rows.', why: 'The period number equals the number of occupied shells. Elements in the same group have the same number of outer-shell electrons and similar chemical properties.' },
      { sub: 'C8.2', q: 'What are the products when potassium reacts with water?', options: ['Potassium oxide and hydrogen', 'Potassium hydroxide and oxygen', 'Potassium hydroxide and hydrogen', 'Potassium oxide and water'], correct: 2, hint: 'An alkali and a flammable gas.', why: 'Group I metals react with water to form a hydroxide (an alkali) and hydrogen: potassium + water → potassium hydroxide + hydrogen.' },
      { sub: 'C8.3', q: 'What is the trend in reactivity down Group VII?', options: ['Reactivity decreases', 'Reactivity increases', 'It stays the same', 'It increases then decreases'], correct: 0, hint: 'Chlorine displaces iodine.', why: 'Reactivity of the halogens decreases down the group, so a more reactive halogen (higher up) displaces a less reactive one from its salts.' },
      { sub: 'C8.3', q: 'What is the appearance of iodine at room temperature?', options: ['Pale yellow-green gas', 'Red-brown liquid', 'Colourless gas', 'Grey-black solid'], correct: 3, hint: 'It is the heaviest of the three.', why: 'Iodine is a grey-black solid at r.t.p. Chlorine is a pale yellow-green gas and bromine a red-brown liquid.' },
      { sub: 'C8.4', q: 'Which is a property of transition elements?', options: ['Low density', 'They form coloured compounds', 'Low melting points', 'They react vigorously with cold water'], correct: 1, hint: 'Copper(II) sulfate is blue.', why: 'Transition elements have high densities and melting points, form coloured compounds and often act as catalysts.' },
      { sub: 'C8.5', q: 'Which statement about helium is correct?', options: ['It is monatomic and unreactive because its outer shell is full', 'It forms diatomic molecules', 'It reacts with metals to form salts', 'It has one electron in its outer shell'], correct: 0, hint: 'Noble gas.', why: 'Helium has a full outer shell (2 electrons), so it does not need to gain, lose or share electrons and exists as single atoms.' },
      { sub: 'C8.1', q: 'Element E is a dull solid at room temperature. It does not conduct electricity and its oxide is acidic. Where is E in the Periodic Table?', options: ['In Group I', 'On the left-hand side', 'In the middle block', 'On the right-hand side'], correct: 3, hint: 'Is it a metal or a non-metal?', why: 'These are the properties of a non-metal. Non-metals are on the right-hand side of the Periodic Table.' },
      { sub: 'C8.1', q: 'Which two elements have similar chemical properties? (The proton number is in brackets.)', options: ['Oxygen (8) and fluorine (9)', 'Fluorine (9) and chlorine (17)', 'Sodium (11) and magnesium (12)', 'Neon (10) and sodium (11)'], correct: 1, hint: 'Work out the electronic configurations.', why: 'F is 2,7 and Cl is 2,8,7. Both have seven outer electrons, so both are in Group VII and react in similar ways.' },
      { sub: 'C8.1', q: 'Going down one group of the Periodic Table, the first three elements melt at −101 °C, −7 °C and 114 °C. Which melting point is most likely for the fourth element?', options: ['−220 °C', '−50 °C', '60 °C', '302 °C'], correct: 3, hint: 'Decide which way the trend goes, then continue it.', why: 'The melting points increase down the group: −101, −7, 114. The next value should be higher than 114 °C, so 302 °C fits the trend.', sup: true },
      { sub: 'C8.2', q: 'Why is potassium stored under oil?', options: ['It dissolves slowly in air', 'It gives off a poisonous gas in the dark', 'It reacts quickly with water and with oxygen in the air', 'It would melt at room temperature'], correct: 2, hint: 'What would air bring into contact with the metal?', why: 'The Group I metals are very reactive. The oil keeps out air and water.' },
      { sub: 'C8.2', q: 'Lithium, sodium and potassium each have one electron in the outer shell. What does this explain?', options: ['Why they have similar chemical reactions', 'Why they have different densities', 'Why they form coloured compounds', 'Why their melting points are the same'], correct: 0, hint: 'Chemical properties depend on the outer electrons.', why: 'Elements in the same group have the same number of outer electrons, so their reactions are similar.' },
      { sub: 'C8.2', q: 'Francium is at the bottom of Group I. Which prediction about francium is most sensible?', options: ['It reacts more slowly than lithium', 'It is a gas', 'It has a higher melting point than sodium', 'It reacts explosively with water'], correct: 3, hint: 'Continue the trend in reactivity.', why: 'Reactivity increases down Group I, so francium should react even more violently than potassium. Its melting point should be low.', sup: true },
      { sub: 'C8.4', q: 'A solid compound is dark green. Which metal is most likely to be in it?', options: ['Potassium', 'Chromium', 'Sodium', 'Calcium'], correct: 1, hint: 'Which one is a transition element?', why: 'Transition elements form coloured compounds. Compounds of Group I and Group II metals are usually white.' },
      { sub: 'C8.4', q: 'Which set of properties belongs to a transition element?', options: ['Density 0.86 g/cm³, melting point 63 °C', 'Density 0.97 g/cm³, melting point 98 °C', 'Density 7.9 g/cm³, melting point 1538 °C', 'Density 2.1 g/cm³, melting point 115 °C'], correct: 2, hint: 'High or low?', why: 'Transition elements have high densities and high melting points. These values are for iron.' },
      { sub: 'C8.4', q: 'A small amount of a black transition metal oxide is added to hydrogen peroxide. Oxygen bubbles off quickly and the black solid is left at the end with the same mass. What is the job of the oxide?', options: ['It is a catalyst', 'It is an indicator', 'It is a reactant that is used up', 'It is a solvent'], correct: 0, hint: 'The mass has not changed.', why: 'A catalyst increases the rate of a reaction and is unchanged at the end. Transition elements and their compounds often act as catalysts.' },
      { sub: 'C8.5', q: 'What is the electronic configuration of an atom of argon (proton number 18)?', options: ['2,8,18', '2,8,7', '2,8,6', '2,8,8'], correct: 3, hint: 'Fill the shells in order: 2, then 8, then 8.', why: '2 + 8 + 8 = 18. The outer shell is full, so argon is unreactive.' },
      { sub: 'C8.5', q: 'What does "monatomic" mean?', options: ['Has one electron', 'Exists as single atoms', 'Forms one bond', 'Has one proton'], correct: 1, hint: 'Mono means one.', why: 'Noble gases are monatomic: their particles are single atoms, because they do not need to share or transfer electrons.' },
      { sub: 'C8.5', q: 'Which gas is made of molecules, not single atoms?', options: ['Helium', 'Neon', 'Nitrogen', 'Argon'], correct: 2, hint: 'Which one is not in Group VIII?', why: 'Nitrogen exists as N₂ molecules. Neon, helium and argon are noble gases and exist as single atoms.' }
    ],
    written: [
      { sub: 'C8.2', q: 'The table shows data for three Group I metals.\nLithium: melting point 181 °C; reaction with water: fizzes steadily.\nSodium: melting point 98 °C; reaction with water: fizzes quickly, melts into a ball.\nPotassium: melting point 63 °C; reaction with water: very fast, lilac flame.\n(a) Describe the trend in melting point.\n(b) Predict the melting point and reaction with water of rubidium, which is below potassium.\n(c) Write a balanced equation with state symbols for potassium reacting with water.', marks: 5, markScheme: ['(a) Melting point decreases down the group', '(b) Melting point lower than 63 °C (accept any value roughly 30–50 °C)', 'Reacts more vigorously / violently / explosively than potassium', '(c) 2K + 2H2O → 2KOH + H2 (correct formulas and balanced)', 'State symbols: K(s), H2O(l), KOH(aq), H2(g)'], sup: true },
      { sub: 'C8.3', q: 'A student adds bromine water to separate test tubes of aqueous potassium chloride and aqueous potassium iodide.\n(a) Describe what is observed in each tube.\n(b) Explain these observations.\n(c) Write an ionic equation for the reaction that occurs.', marks: 5, markScheme: ['(a) Potassium chloride: no change / stays orange', 'Potassium iodide: turns brown / darker', '(b) Bromine is less reactive than chlorine so cannot displace it', 'Bromine is more reactive than iodine so displaces iodine (from iodide)', '(c) Br2 + 2I⁻ → 2Br⁻ + I2'], sup: true },
      { sub: 'C8.4', q: 'Iron is a transition element and sodium is a Group I metal. Give three ways in which the properties of iron differ from those of sodium.', marks: 3, markScheme: ['Iron has a higher density', 'Iron has a higher melting point', 'Iron forms coloured compounds', 'Iron (or its compounds) can act as a catalyst', 'Iron is harder / less reactive with water'] },
      { sub: 'C8.5', q: 'Explain, in terms of electronic configuration, why argon exists as single atoms and is unreactive.', marks: 3, markScheme: ['Argon has electronic configuration 2,8,8', 'Full outer shell (stable)', 'Does not need to gain, lose or share electrons, so forms no bonds (monatomic and unreactive)'] },
      { sub: 'C8.3', q: 'Aqueous bromine is added to aqueous potassium iodide. Describe what is seen, write a word equation and explain why the reaction happens.', marks: 4, markScheme: ['Solution turns (from colourless to) brown / darker', 'bromine + potassium iodide → potassium bromide + iodine', 'Bromine is more reactive than iodine', 'so it displaces iodine from its compound'], sup: true },
      { sub: 'C8.2', q: 'Describe what is seen when a small piece of lithium is added to water containing universal indicator, and compare it with sodium.', marks: 4, markScheme: ['Lithium floats / moves on the surface', 'Fizzes / bubbles (of hydrogen)', 'Indicator turns blue / purple (alkali formed)', 'Sodium reacts more vigorously / melts into a ball / moves faster, because reactivity increases down the group'] },
      { sub: 'C8.1', q: 'The proton numbers of four elements are: carbon 6, nitrogen 7, silicon 14, phosphorus 15.\n(a) Give the electronic configurations of nitrogen and phosphorus.\n(b) Use your answer to explain why nitrogen and phosphorus have similar chemical properties.\n(c) State how the character of the elements changes across Period 3 from sodium to chlorine.', marks: 4, markScheme: ['(a) Nitrogen 2,5', 'Phosphorus 2,8,5', '(b) Both have the same number of outer electrons (5) / both are in Group V', '(c) Changes from metallic to non-metallic / from metals to non-metals'], model: 'Nitrogen is 2,5 and phosphorus is 2,8,5. Both have the same number of outer electrons, 5, so they react in similar ways. Across Period 3 the elements change from metallic to non-metallic.' },
      { sub: 'C8.1', q: 'The table shows the densities of four elements in the same group.\n(a) Describe the trend in density down this group.\n(b) Predict the density of element 3 and explain how you got your answer.\n(c) State what the elements of one group have in common in their electronic configurations.', marks: 4, markScheme: ['(a) Density increases down the group', '(b) A value from 2.1 to 3.4 g/cm³ (accept 2.6)', 'It must be between the values above and below it / it fits the trend', '(c) The same number of electrons in the outer shell'], model: 'The density increases down the group. Element 3 should be about 2.6 g/cm³, because its value must be between the values of element 2 above it and element 4 below it. All the elements in a group have the same number of electrons in the outer shell.', table: { head: ['Element (in order down the group)', 'Density / g/cm³'], rows: [['1', '1.7'], ['2', '2.0'], ['3', '?'], ['4', '3.5']] }, sup: true },
      { sub: 'C8.4', q: 'Metal M is a hard metal with a density of 8.9 g/cm³. It melts at 1455 °C. Its sulfate forms a green solution.\n(a) Give three pieces of evidence that M is a transition element.\n(b) A small amount of M speeds up the reaction between hydrogen and a vegetable oil. M is not used up. State the name given to a substance that acts in this way.', marks: 4, markScheme: ['(a) High density', 'High melting point', 'Forms a coloured compound / green solution', '(b) Catalyst'], model: 'M has a high density and a high melting point, and it forms a coloured compound because its sulfate solution is green. M is acting as a catalyst.' },
      { sub: 'C8.5', q: 'Airships were once filled with hydrogen. Today they are filled with helium.\n(a) State one property that makes both gases suitable for an airship.\n(b) Explain, in terms of electrons, why helium is safer than hydrogen.\n(c) State the name of the group that helium belongs to.', marks: 4, markScheme: ['(a) Low density / less dense than air / lighter than air', '(b) Helium has a full outer shell of electrons', 'so it is unreactive / does not burn (hydrogen is flammable)', '(c) Noble gases / Group VIII'], model: 'Both gases have a low density, so the airship floats in air. Helium has a full outer shell of electrons, so it is unreactive and does not burn, but hydrogen is flammable. Helium is one of the noble gases, Group VIII.' }
    ]
  },
  {
    id: 'C9', strand: 'chem', emoji: '🔩',
    title: 'Metals',
    subtitle: 'Properties and uses of metals, alloys, the reactivity series, rusting and extraction',
    summary: 'Metals are everywhere, from wires to aircraft. This topic compares metals with non-metals, links uses to properties, explains why alloys are stronger, builds the reactivity series from experiments, shows how to stop iron rusting, and explains how metals are extracted from their ores, including iron in the blast furnace.',
    subtopics: [
      {
        id: 'C9.1', title: 'Properties of metals',
        objectives: [
          'Compare the general physical properties of metals and non-metals, including thermal conductivity, electrical conductivity, malleability and ductility, and melting points and boiling points',
          'Describe the general chemical properties of metals, limited to their reactions with dilute acids and with cold water and steam'
        ],
        notes: [
          {
            h: 'Metals compared with non-metals',
            body: 'Most metals share a set of physical properties that most non-metals do not have.',
            table: { head: ['Property', 'Metals', 'Non-metals'], rows: [['Thermal conductivity', 'Good conductors of heat', 'Poor conductors (insulators)'], ['Electrical conductivity', 'Good conductors', 'Poor conductors (except graphite)'], ['Malleability and ductility', 'Malleable (can be hammered into shape) and ductile (can be drawn into wires)', 'Brittle when solid'], ['Melting and boiling points', 'Usually high', 'Usually low (many are gases)'], ['Appearance', 'Shiny', 'Usually dull'], ['Density', 'Usually high', 'Usually low']] }
          },
          {
            h: 'Metals with dilute acids',
            body: 'Metals above hydrogen in the reactivity series react with dilute acids to form a **salt and hydrogen**:\n\nmetal + acid → salt + hydrogen\n\n- Zn(s) + H2SO4(aq) → ZnSO4(aq) + H2(g)\n- Fe(s) + 2HCl(aq) → FeCl2(aq) + H2(g)\n\nThe more reactive the metal, the faster the fizzing. Magnesium fizzes rapidly; zinc and iron fizz steadily or slowly. **Copper, silver and gold do not react** with dilute acids.\n\nTest the gas: a **lighted splint** gives a **squeaky pop** with hydrogen.'
          },
          {
            h: 'Metals with cold water and steam',
            body: 'Very reactive metals react with **cold water** to form a **metal hydroxide and hydrogen**:\n\n- 2Na(s) + 2H2O(l) → 2NaOH(aq) + H2(g)\n- Ca(s) + 2H2O(l) → Ca(OH)2(aq) + H2(g) (calcium sinks and fizzes steadily; the solution goes cloudy because calcium hydroxide is only slightly soluble)\n\nLess reactive metals react only with **steam**, forming a **metal oxide and hydrogen**:\n\n- Mg(s) + H2O(g) → MgO(s) + H2(g) (magnesium glows brightly and leaves a white solid)\n- Zn(s) + H2O(g) → ZnO(s) + H2(g)\n\nIron reacts slowly with steam when strongly heated. **Copper does not react with water or steam.**\n\nNote: magnesium does react very slowly with cold water, but its reaction with steam is much faster.'
          }
        ],
        keyTerms: [
          ['Malleable', 'Able to be hammered or pressed into different shapes without breaking.'],
          ['Ductile', 'Able to be drawn out into wires.'],
          ['Thermal conductivity', 'The ability of a material to transfer thermal energy (heat).']
        ],
        worked: [
          {
            q: 'Magnesium reacts slowly with cold water but quickly with steam. Write word equations for both. (3 marks)',
            steps: [
              'With cold water a metal forms a hydroxide and hydrogen: magnesium + water → magnesium hydroxide + hydrogen (very slow).',
              'With steam a metal forms an oxide and hydrogen.',
              'magnesium + steam → magnesium oxide + hydrogen (fast, with a bright white glow).'
            ],
            answer: 'magnesium + water → magnesium hydroxide + hydrogen; magnesium + steam → magnesium oxide + hydrogen.'
          }
        ],
        mistakes: [
          'Saying a metal + water always gives a hydroxide. With steam the product is the metal OXIDE.',
          'Saying all metals react with dilute acids. Copper, silver and gold do not.',
          'Saying all non-metals are insulators. Graphite (carbon) conducts electricity.'
        ],
        examTips: [
          'Give both products: “salt and hydrogen” for acids; “hydroxide and hydrogen” for cold water; “oxide and hydrogen” for steam.',
          'In comparison questions, write paired statements, e.g. “metals have high melting points but non-metals usually have low melting points”.'
        ]
      },
      {
        id: 'C9.2', title: 'Uses of metals',
        objectives: [
          'Describe the uses of metals in terms of their physical properties, including aluminium in aircraft (low density), aluminium in overhead electrical cables (low density and good electrical conductivity), aluminium in food containers (resistance to corrosion) and copper in electrical wiring (good electrical conductivity)'
        ],
        notes: [
          {
            h: 'Matching uses to properties',
            body: 'Engineers choose a metal for a job because of its **properties**. Always link the use to a specific property.',
            table: { head: ['Metal', 'Use', 'Property that makes it suitable'], rows: [['Aluminium', 'Aircraft bodies', 'Low density (light) and strong (as an alloy)'], ['Aluminium', 'Overhead electrical cables (with a steel core for strength)', 'Low density and good electrical conductivity'], ['Aluminium', 'Food containers, drinks cans, foil', 'Resistant to corrosion (and non-toxic)'], ['Copper', 'Electrical wiring', 'Very good electrical conductivity (and ductile)']] }
          },
          {
            h: 'Why aluminium resists corrosion',
            body: 'Aluminium is quite **high** in the reactivity series, so you might expect it to corrode quickly. In fact, aluminium is protected by a **thin, tough layer of aluminium oxide** that forms on its surface straight away. This layer **sticks firmly** to the metal and stops air and water reaching the aluminium underneath.\n\nThis is why aluminium is used for food containers and why it seems less reactive than it really is in some experiments (e.g. slow reaction with dilute acid at first).\n\nCopper is used for wiring rather than aluminium in homes because it is an even **better conductor** and is very **ductile**, so it is easily drawn into thin wires. For long overhead cables, aluminium wins because its **low density** means the cables are lighter, so fewer, cheaper pylons are needed.'
          }
        ],
        keyTerms: [
          ['Density', 'Mass per unit volume; a low-density metal is light for its size.'],
          ['Corrosion', 'The slow reaction of a metal with substances in its surroundings (such as oxygen and water), which damages the metal.']
        ],
        worked: [
          { q: 'Explain why saucepans are often made from aluminium with a plastic handle. (3 marks)', steps: ['Aluminium is a good conductor of thermal energy, so heat passes quickly to the food.', 'It resists corrosion and has a low density, so the pan lasts and is light to lift.', 'Plastic is a poor conductor, so the handle stays cool enough to hold.'], answer: 'Aluminium conducts heat well, resists corrosion and is light. Plastic is a poor conductor, so the handle stays cool.' }
        ],
        mistakes: [
          'Saying aluminium is used in cables “because it conducts heat”. The property needed is electrical conductivity (plus low density).',
          'Saying aluminium resists corrosion because it is unreactive. It is reactive, but its oxide layer protects it.'
        ],
        examTips: [
          'Use the exact property words: “low density”, “good electrical conductivity”, “resistant to corrosion”. Avoid vague words like “light” or “strong” on their own.'
        ]
      },
      {
        id: 'C9.3', title: 'Alloys and their properties',
        objectives: [
          'Describe alloys as mixtures of a metal with other elements, including brass as a mixture of copper and zinc, and stainless steel as a mixture of iron and other elements such as chromium, nickel and carbon',
          'State that alloys can be harder and stronger than the pure metals and are more useful',
          'Describe the use of alloys in terms of their physical properties, including stainless steel in cutlery because of its hardness and resistance to rusting',
          'Identify representations of alloys from diagrams of structure'
        ],
        supplement: [
          'Explain in terms of structure how alloys can be harder and stronger than the pure metals because the different sized atoms in alloys mean the layers can no longer slide over each other'
        ],
        notes: [
          {
            h: 'What alloys are',
            body: 'An **alloy** is a **mixture of a metal with other elements** (usually other metals, sometimes carbon).\n\n- **Brass** = **copper + zinc**. It is harder than copper, resists corrosion and is golden in colour; used for musical instruments, door handles and electrical plugs.\n- **Stainless steel** = **iron + chromium, nickel and carbon**. It is **hard** and **resistant to rusting**; used for **cutlery**, sinks and surgical instruments.\n\nAlloys can be **harder and stronger** than the pure metals, which makes them **more useful**. Pure iron and pure copper are quite soft.'
          },
          {
            h: 'Alloys in diagrams',
            body: 'In a diagram of a **pure metal**, all the atoms are the **same size** and are arranged in **regular layers**.\n\nIn a diagram of an **alloy**, you will see **atoms of a different size** (larger or smaller circles) **mixed in among** the main metal atoms, so the layers are **distorted**.\n\nA diagram where two kinds of atoms are joined in fixed pairs or molecules shows a compound, not an alloy. A diagram where the two kinds are in separate regions is not a uniform alloy either.'
          },
          {
            h: 'Why alloys are harder',
            sup: true,
            body: 'In a pure metal, the positive ions are all the same size and are arranged in **regular layers**. When a force is applied, the **layers slide over each other** easily, so the metal is soft and bends.\n\nIn an alloy, the **atoms of the other element are a different size**. They **disrupt the regular layers**, so the layers **can no longer slide over each other** easily. A larger force is needed to change the shape, so the alloy is **harder and stronger**.'
          }
        ],
        keyTerms: [
          ['Alloy', 'A mixture of a metal with other elements, usually other metals or carbon.'],
          ['Brass', 'An alloy of copper and zinc.'],
          ['Stainless steel', 'An alloy of iron with chromium, nickel and carbon; hard and resistant to rusting.']
        ],
        worked: [
          {
            sup: true, q: 'Explain why brass is harder than pure copper. (3 marks)',
            steps: [
              'Brass is an alloy: a mixture of copper and zinc.',
              'In pure copper all the atoms are the same size, so the layers slide over each other easily.',
              'In brass the zinc atoms are a different size and disrupt the layers, so they cannot slide over each other so easily: the alloy is harder.'
            ],
            answer: 'The different-sized zinc atoms disrupt the regular layers of copper atoms, so the layers cannot slide as easily.'
          }
        ],
        mistakes: [
          'Calling an alloy a compound. The elements are mixed, not chemically bonded in a fixed ratio.',
          'Saying alloys are harder because “the bonds are stronger”. The reason is that different sized atoms stop the layers sliding.'
        ],
        examTips: [
          'For the Supplement explanation, use three ideas: different sized atoms → layers disrupted/distorted → layers cannot slide easily.',
          'For stainless steel cutlery, give both properties: hard AND resistant to rusting.'
        ]
      },
      {
        id: 'C9.4', title: 'Reactivity series',
        objectives: [
          'State the order of the reactivity series as: potassium, sodium, calcium, magnesium, aluminium, carbon, zinc, iron, hydrogen, copper, silver, gold',
          'Describe the reactions, if any, of potassium, sodium and calcium with cold water, magnesium with steam, and magnesium, zinc, iron, copper, silver and gold with dilute hydrochloric acid, and explain these reactions in terms of the position of the metals in the reactivity series',
          'Deduce an order of reactivity from a given set of experimental results'
        ],
        supplement: [
          'Describe the relative reactivities of metals in terms of their tendency to form positive ions, by displacement reactions, if any, with the aqueous ions of magnesium, zinc, iron, copper and silver'
        ],
        notes: [
          {
            h: 'The reactivity series',
            body: 'The **reactivity series** lists metals from most to least reactive. Carbon and hydrogen are included as reference points.\n\n**Most reactive**: potassium, sodium, calcium, magnesium, aluminium, **[carbon]**, zinc, iron, **[hydrogen]**, copper, silver, gold: **least reactive**.\n\nMemory aid: “**P**lease **S**end **C**ats **M**onkeys **A**nd **C**ute **Z**ebras **I**nto **H**ot **C**ountries **S**igned **G**ordon”.\n\n- Metals **above hydrogen** react with dilute acids to give hydrogen.\n- Metals **below carbon** can be extracted by heating their oxides with carbon.',
            table: { head: ['Metal', 'Cold water', 'Steam', 'Dilute hydrochloric acid'], rows: [['Potassium', 'Violent; lilac flame', '(explosive)', '(explosive, not done)'], ['Sodium', 'Vigorous; floats and fizzes', '(explosive)', '(explosive, not done)'], ['Calcium', 'Steady fizzing', '—', '(very vigorous)'], ['Magnesium', 'Very slow', 'Burns with bright white glow → MgO + H2', 'Rapid fizzing'], ['Zinc', 'No reaction', 'Reacts when heated', 'Steady fizzing'], ['Iron', 'No reaction (rusts slowly)', 'Slow, when red hot', 'Slow fizzing'], ['Copper', 'No reaction', 'No reaction', 'No reaction'], ['Silver, gold', 'No reaction', 'No reaction', 'No reaction']] }
          },
          {
            h: 'Deducing reactivity from experiments',
            body: 'To put metals in order from experimental results, look for the **most vigorous** reaction (most bubbles, biggest temperature rise, fastest disappearance of the metal) and the **least vigorous**.\n\nFair test: use the **same mass and form** of metal (e.g. powder or same-size pieces), the **same volume and concentration of acid**, and the **same starting temperature**.\n\nA reliable measure is the **temperature rise** in a fixed time or the **volume of hydrogen** collected in a fixed time: the bigger the value, the more reactive the metal.'
          },
          {
            h: 'Tendency to form positive ions',
            sup: true,
            body: 'Metals react by **losing electrons to form positive ions**. The **more reactive** a metal is, the **greater its tendency to form positive ions**. For example, magnesium forms Mg²⁺ much more readily than copper forms Cu²⁺.'
          },
          {
            h: 'Displacement reactions of metals',
            sup: true,
            body: 'A **more reactive metal displaces a less reactive metal** from an aqueous solution of its ions. The more reactive metal **loses electrons** (is oxidised) and the ions of the less reactive metal **gain electrons** (are reduced).\n\nExample: magnesium in copper(II) sulfate solution:\n\nMg(s) + CuSO4(aq) → MgSO4(aq) + Cu(s)\n\nIonic: Mg(s) + Cu²⁺(aq) → Mg²⁺(aq) + Cu(s)\n\nObservations: a **pink-brown solid** (copper) forms on the magnesium, the **blue colour fades**, and the mixture gets **warm**.\n\nOther examples: Zn + Fe²⁺ → Zn²⁺ + Fe; Cu + 2Ag⁺ → Cu²⁺ + 2Ag (shiny grey/silver crystals on the copper; solution turns blue). Silver does not react with any of the other ions; magnesium displaces all of them.',
            table: { head: ['Metal ↓ / solution →', 'Mg²⁺(aq)', 'Zn²⁺(aq)', 'Fe²⁺(aq)', 'Cu²⁺(aq)', 'Ag⁺(aq)'], rows: [['Magnesium', '—', '✓', '✓', '✓', '✓'], ['Zinc', '✗', '—', '✓', '✓', '✓'], ['Iron', '✗', '✗', '—', '✓', '✓'], ['Copper', '✗', '✗', '✗', '—', '✓'], ['Silver', '✗', '✗', '✗', '✗', '—']] }
          }
        ],
        keyTerms: [
          ['Reactivity series', 'A list of metals (with carbon and hydrogen) in order of how readily they react.'],
          ['Displacement reaction', 'A reaction in which a more reactive metal takes the place of a less reactive metal in a compound or solution of its ions.'],
          ['Oxidation', 'Loss of electrons; the more reactive metal is oxidised in a displacement reaction.']
        ],
        worked: [
          {
            q: 'Metals W, X, Y and Z were each added to solutions of the others’ nitrates. W displaced X and Z. Y displaced W, X and Z. Z displaced X. Put the metals in order of reactivity, most reactive first.',
            steps: [
              'Y displaces all three others, so Y is the most reactive.',
              'W displaces two (X and Z), so W comes next.',
              'Z displaces one (X).',
              'X displaces none, so X is the least reactive.'
            ],
            answer: 'Y > W > Z > X'
          },
          {
            sup: true, q: 'Predict whether a reaction happens, and write an ionic equation if it does: (a) iron filings in aqueous copper(II) sulfate; (b) copper in aqueous zinc sulfate.',
            steps: [
              '(a) Iron is above copper in the reactivity series, so iron displaces copper.',
              'Iron forms Fe²⁺: Fe(s) + Cu²⁺(aq) → Fe²⁺(aq) + Cu(s). Blue colour fades (becomes pale green); pink-brown copper forms.',
              '(b) Copper is below zinc, so copper cannot displace zinc.'
            ],
            answer: '(a) Fe(s) + Cu²⁺(aq) → Fe²⁺(aq) + Cu(s); (b) no reaction'
          }
        ],
        mistakes: [
          'Saying a displaced metal is “dissolved”. The displaced metal comes OUT of solution as a solid; the more reactive metal goes into solution as ions.',
          'Forgetting that aluminium looks unreactive in experiments because of its oxide layer.',
          'Saying copper reacts slowly with dilute hydrochloric acid. It does not react at all.'
        ],
        examTips: [
          'In displacement questions, describe colour changes and the solid formed, not just “a reaction happens”.',
          'For “deduce the order” questions, count how many other metals each one displaces.'
        ]
      },
      {
        id: 'C9.5', title: 'Corrosion of metals',
        objectives: [
          'State the conditions required for the rusting of iron (presence of oxygen and water)',
          'State some common barrier methods, including painting, greasing and coating with plastic',
          'Describe how barrier methods prevent rusting by excluding oxygen and water'
        ],
        supplement: [
          'Describe the use of zinc in galvanising steel as an example of a barrier method and sacrificial protection',
          'Explain sacrificial protection in terms of the reactivity series and in terms of electron loss'
        ],
        notes: [
          {
            h: 'What iron needs to rust',
            body: '**Rusting** is the corrosion of **iron and steel**. Rust is **hydrated iron(III) oxide**.\n\nIron rusts only when **both oxygen (air) and water** are present. Salt water speeds rusting up.\n\nA classic experiment uses three test tubes with iron nails:\n\n- Tube 1: air and water → **rusts**.\n- Tube 2: boiled water (no dissolved air) with a layer of oil on top → **does not rust** (no oxygen).\n- Tube 3: dry air with anhydrous calcium chloride to absorb moisture → **does not rust** (no water).\n\nRusting is an **oxidation** reaction: iron gains oxygen.'
          },
          {
            h: 'Barrier methods',
            body: 'A **barrier method** covers the iron so that **oxygen and water cannot reach its surface**.\n\n- **Painting**: cars, bridges, gates.\n- **Greasing / oiling**: moving parts such as bicycle chains and machinery (paint would crack).\n- **Coating with plastic**: garden furniture, dish racks, wire fences.\n\nThe weakness of a simple barrier: if it is **scratched or damaged**, oxygen and water reach the iron and it **starts to rust**.'
          },
          {
            h: 'Galvanising and sacrificial protection',
            sup: true,
            body: '**Galvanising** means coating steel with a layer of **zinc**. It protects the steel in **two ways**:\n\n- **Barrier**: the zinc layer keeps oxygen and water away from the iron.\n- **Sacrificial protection**: even if the zinc is scratched and the iron is exposed, the iron still does not rust. **Zinc is more reactive than iron**, so zinc **loses electrons more readily** and is oxidised instead of the iron:\n\nZn → Zn²⁺ + 2e⁻\n\nThe zinc corrodes (is “sacrificed”) and the iron is left unharmed.\n\nThe same idea is used to protect ships’ hulls and underground pipes: blocks of **magnesium or zinc** are attached to the steel. They corrode first and are replaced from time to time. A less reactive metal (e.g. copper or tin) would **not** give sacrificial protection; if a tin coating is scratched, the iron actually rusts faster.'
          }
        ],
        keyTerms: [
          ['Rusting', 'The corrosion of iron or steel in the presence of oxygen and water to form hydrated iron(III) oxide.'],
          ['Barrier method', 'A way of preventing rusting by covering the iron to exclude oxygen and water, e.g. paint, grease, plastic.'],
          ['Galvanising', 'Coating iron or steel with a layer of zinc.'],
          ['Sacrificial protection', 'Protecting iron by attaching a more reactive metal, which loses electrons and corrodes instead of the iron.']
        ],
        worked: [
          { q: 'A steel gate can be painted or galvanised. After a year, both gates are scratched so that bare steel shows. Which gate rusts, and why? (3 marks)', steps: ['The paint is only a barrier. Once it is scratched, oxygen and water reach the steel, so the painted gate rusts at the scratch.', 'Galvanised steel is coated with zinc, which is more reactive than iron.', 'The zinc loses electrons and corrodes instead of the iron (sacrificial protection), so the galvanised gate does not rust.'], answer: 'The painted gate rusts. The zinc on the galvanised gate is more reactive than iron and protects it even when scratched.', sup: true }
        ],
        mistakes: [
          'Saying iron rusts with “air or water”. It needs BOTH oxygen and water.',
          'Saying galvanising works “because zinc is less reactive”. Zinc is MORE reactive than iron, so it corrodes first.',
          'Using “rust” for other metals. Only iron and steel rust; other metals corrode.'
        ],
        examTips: [
          'For barrier methods, always finish with “excludes oxygen and water”.',
          'Sacrificial protection answers need: zinc more reactive than iron + zinc loses electrons / is oxidised instead of iron.'
        ]
      },
      {
        id: 'C9.6', title: 'Extraction of metals',
        objectives: [
          'Describe the ease in obtaining metals from their ores, related to the position of the metal in the reactivity series',
          'State that iron from hematite is extracted by reduction of iron(III) oxide in the blast furnace',
          'State that the main ore of aluminium is bauxite and that aluminium is extracted by electrolysis'
        ],
        supplement: [
          'Describe the extraction of iron from hematite in the blast furnace, limited to: the burning of carbon (coke) to provide heat and produce carbon dioxide, C + O2 → CO2; the reduction of carbon dioxide to carbon monoxide, C + CO2 → 2CO; the reduction of iron(III) oxide by carbon monoxide, Fe2O3 + 3CO → 2Fe + 3CO2; the thermal decomposition of calcium carbonate/limestone to produce calcium oxide, CaCO3 → CaO + CO2; and the formation of slag, CaO + SiO2 → CaSiO3'
        ],
        notes: [
          {
            h: 'Reactivity decides the extraction method',
            body: 'An **ore** is a rock containing enough of a metal compound to make extraction worthwhile. Extraction means **reducing** the metal compound to the metal.\n\n- **Very unreactive metals** (gold, some silver) are found **uncombined** (native) and just need separating from rock.\n- Metals **below carbon** in the reactivity series (zinc, iron, copper) can be extracted by **heating the oxide with carbon**. Carbon is more reactive, so it removes the oxygen (reduction).\n- Metals **above carbon** (potassium, sodium, calcium, magnesium, aluminium) **cannot** be reduced by carbon. They are extracted by **electrolysis** of the molten compound, which needs a lot of electricity, so it is **expensive**.\n\nThe **more reactive** the metal, the **harder** (and more expensive) it is to extract. This is why reactive metals such as aluminium were discovered much later than copper or iron.'
          },
          {
            h: 'Iron and aluminium: the two key examples',
            body: '- **Iron** is extracted from **hematite** (iron(III) oxide, Fe2O3) by **reduction** with carbon (as carbon monoxide) in the **blast furnace**.\n- **Aluminium** is extracted from **bauxite** (impure aluminium oxide, Al2O3) by **electrolysis**. Aluminium is above carbon in the reactivity series, so carbon cannot reduce aluminium oxide. Aluminium forms at the cathode and oxygen at the anode.'
          },
          {
            h: 'Inside the blast furnace',
            sup: true,
            body: 'Raw materials added at the top: **hematite** (iron ore), **coke** (carbon) and **limestone** (calcium carbonate). **Hot air** is blown in near the bottom.\n\n**1. Coke burns** in the hot air, giving out heat (exothermic) and making carbon dioxide:\n\nC + O2 → CO2\n\n**2. Carbon dioxide is reduced** by more coke to carbon monoxide:\n\nC + CO2 → 2CO\n\n**3. Carbon monoxide reduces iron(III) oxide** to iron:\n\nFe2O3 + 3CO → 2Fe + 3CO2\n\nThe molten iron trickles to the bottom and is tapped off.\n\n**4. Limestone decomposes** in the heat (thermal decomposition):\n\nCaCO3 → CaO + CO2\n\n**5. Calcium oxide removes the sandy impurity** silicon(IV) oxide, forming **slag** (calcium silicate):\n\nCaO + SiO2 → CaSiO3\n\nCalcium oxide is a basic oxide and silicon dioxide is acidic, so this is a neutralisation. Molten slag is less dense than molten iron, so it **floats on the iron** and is tapped off separately.'
          }
        ],
        keyTerms: [
          ['Ore', 'A rock containing a metal compound in sufficient quantity to make extraction of the metal worthwhile.'],
          ['Hematite', 'The main ore of iron, containing iron(III) oxide, Fe2O3.'],
          ['Bauxite', 'The main ore of aluminium, containing aluminium oxide.'],
          ['Slag', 'Calcium silicate, CaSiO3, formed in the blast furnace when calcium oxide reacts with silicon(IV) oxide impurities.'],
          ['Reduction', 'Loss of oxygen (or gain of electrons); extracting a metal from its oxide is a reduction.']
        ],
        worked: [
          {
            q: 'Explain why aluminium cannot be extracted in a blast furnace but iron can.',
            steps: [
              'In the blast furnace, the metal oxide is reduced by carbon / carbon monoxide.',
              'Iron is below carbon in the reactivity series, so carbon can remove oxygen from iron(III) oxide.',
              'Aluminium is above carbon, so carbon cannot remove oxygen from aluminium oxide.'
            ],
            answer: 'Aluminium is more reactive than carbon, so it must be extracted by electrolysis of molten aluminium oxide instead.'
          },
          { q: 'In a blast furnace, 320 tonnes of iron(III) oxide is reduced: Fe₂O₃ + 3CO → 2Fe + 3CO₂. Calculate the mass of iron made. (Mr: Fe₂O₃ = 160; Ar: Fe = 56)', steps: ['From the equation, 1 mol of Fe₂O₃ makes 2 mol of Fe.', 'In mass: 160 tonnes of Fe₂O₃ makes 2 × 56 = 112 tonnes of Fe.', '320 ÷ 160 = 2, so the mass of iron = 2 × 112 = 224 tonnes.'], answer: '224 tonnes', sup: true }
        ],
        mistakes: [
          'Saying coke reduces iron(III) oxide directly in the main reaction. In the syllabus equation, the reducing agent is carbon monoxide.',
          'Saying limestone “removes impurities”. Limestone decomposes to calcium oxide, and the CALCIUM OXIDE reacts with silicon dioxide to form slag.',
          'Saying aluminium is extracted by electrolysis because it is “unreactive”. It is because it is MORE reactive than carbon.'
        ],
        examTips: [
          'Learn the five blast furnace equations in order; each can be a mark, and the syllabus gives them exactly.',
          'When asked what is oxidised and reduced in Fe2O3 + 3CO → 2Fe + 3CO2: Fe2O3 is reduced (loses oxygen), CO is oxidised (gains oxygen).'
        ]
      }
    ],
    questions: [
      { sub: 'C9.1', q: 'Which property is shown by most non-metals?', options: ['Low melting point', 'Good thermal conductivity', 'Malleable', 'Good electrical conductivity'], correct: 0, hint: 'Many non-metals are gases at room temperature.', why: 'Most non-metals have low melting and boiling points (many are gases). Good conductivity and malleability are typical of metals.' },
      { sub: 'C9.1', q: 'What are the products when magnesium is heated in steam?', options: ['Magnesium hydroxide and hydrogen', 'Magnesium oxide and oxygen', 'Magnesium oxide and hydrogen', 'Magnesium hydroxide and oxygen'], correct: 2, hint: 'Steam reactions give a different metal compound from cold water reactions.', why: 'With steam, metals form the metal oxide and hydrogen: Mg + H2O → MgO + H2. A hydroxide forms with cold water. Oxygen is never a product of a metal reacting with water.' },
      { sub: 'C9.2', q: 'Why is aluminium used for overhead power cables?', options: ['It has a high density and conducts heat well', 'It is the best electrical conductor of all metals', 'It is magnetic and strong', 'It has a low density and is a good electrical conductor'], correct: 3, hint: 'The cables hang between pylons.', why: 'Aluminium is a good electrical conductor with a low density, so long cables are light. Silver and copper are better conductors, but copper is heavier and both cost more. Aluminium is not magnetic.' },
      { sub: 'C9.2', q: 'Aluminium is fairly high in the reactivity series, but it is used for drinks cans. Why does it not corrode?', options: ['It is coated with a thin, protective layer of aluminium oxide', 'It is below hydrogen in the reactivity series, so it is unreactive', 'It is mixed with zinc to make a corrosion-proof alloy', 'It does not react with oxygen or water at room temperature'], correct: 0, hint: 'Something forms on its surface straight away.', why: 'An aluminium oxide layer forms on the surface and stops air and water reaching the metal underneath. Aluminium is above hydrogen and does react with oxygen, which is how the protective layer forms.' },
      { sub: 'C9.3', q: 'What is brass?', options: ['A compound of copper and tin', 'An alloy of copper and zinc', 'An alloy of iron and carbon', 'A pure element'], correct: 1, hint: 'It is a golden-coloured alloy.', why: 'Brass is an alloy (mixture) of copper and zinc. Iron with carbon is steel. An alloy is a mixture, not a compound.' },
      { sub: 'C9.3', q: 'Why is stainless steel used for cutlery?', options: ['It is hard and resistant to rusting', 'It is soft and easy to shape', 'It has a low melting point', 'It conducts electricity well'], correct: 0, hint: 'Cutlery is washed often and must not bend.', why: 'The syllabus reason is that stainless steel is hard and resists rusting. Being soft or having a low melting point would be disadvantages, and electrical conductivity is irrelevant for cutlery.' },
      { sub: 'C9.3', q: 'Why is an alloy usually harder than the pure metal it is made from?', options: ['The atoms are all the same size so they pack tightly', 'Its covalent bonds are stronger than the metallic bonds in the pure metal', 'It has no delocalised electrons, so the layers are held more tightly', 'Atoms of different sizes disrupt the layers so they cannot slide easily'], correct: 3, hint: 'Think about what happens to the layers in a pure metal when it bends.', why: 'In an alloy, atoms of a different size distort the regular layers, so the layers can no longer slide over each other easily. Pure metals have same-size atoms in regular layers that slide easily. Alloys still have metallic bonding with delocalised electrons, not covalent bonds.', sup: true },
      { sub: 'C9.4', q: 'Which metal reacts with cold water?', options: ['Copper', 'Zinc', 'Calcium', 'Iron'], correct: 2, hint: 'Only the metals at the top of the series react with cold water.', why: 'Calcium is near the top of the reactivity series and reacts steadily with cold water to give calcium hydroxide and hydrogen. Zinc and iron react only with steam, and copper does not react with water at all.' },
      { sub: 'C9.4', q: 'A piece of zinc is placed in aqueous copper(II) sulfate. What is observed?', options: ['No change', 'A pink-brown solid forms and the blue colour fades', 'Bubbles of hydrogen form', 'A white precipitate forms and the solution turns blue'], correct: 1, hint: 'Zinc is more reactive than copper.', why: 'Zinc displaces copper: Zn + Cu²⁺ → Zn²⁺ + Cu. Pink-brown copper appears and the blue Cu²⁺ is removed, so the colour fades. Zinc sulfate solution is colourless.', sup: true },
      { sub: 'C9.4', q: 'Which ionic equation shows a reaction that does NOT happen?', options: ['Mg + Zn²⁺ → Mg²⁺ + Zn', 'Fe + Cu²⁺ → Fe²⁺ + Cu', 'Cu + 2Ag⁺ → Cu²⁺ + 2Ag', 'Cu + Fe²⁺ → Cu²⁺ + Fe'], correct: 3, hint: 'A metal can only displace one below it.', why: 'Copper is less reactive than iron, so it cannot displace iron from Fe²⁺ ions. In the other three, the free metal is more reactive than the metal in the ions, so displacement happens.', sup: true },
      { sub: 'C9.4', q: 'Four metals are added to dilute hydrochloric acid. Results: P: steady bubbles; Q: no bubbles; R: rapid bubbles; S: very slow bubbles. What is the order of reactivity, most reactive first?', options: ['R, P, S, Q', 'Q, S, P, R', 'R, S, P, Q', 'P, R, S, Q'], correct: 0, hint: 'More bubbles means more reactive.', why: 'The fastest reaction is the most reactive: R (rapid), then P (steady), then S (very slow), then Q (none). Option B is the order reversed.' },
      { sub: 'C9.4', q: 'In terms of ions, why is magnesium more reactive than copper?', options: ['Magnesium atoms gain electrons more easily', 'Magnesium has a greater tendency to form positive ions', 'Magnesium has more protons', 'Copper forms negative ions'], correct: 1, hint: 'Metals react by losing electrons.', why: 'The more reactive a metal, the more readily it loses electrons to form positive ions. Magnesium does this more readily than copper. Metals do not gain electrons or form negative ions, and copper has more protons than magnesium.', sup: true },
      { sub: 'C9.5', q: 'In which test tube would an iron nail rust fastest?', options: ['In dry air with anhydrous calcium chloride', 'In boiled water covered with a layer of oil', 'In salty water open to the air', 'In a sealed tube of dry nitrogen'], correct: 2, hint: 'Rusting needs oxygen and water; salt speeds it up.', why: 'Salt water open to the air provides both water and oxygen, and dissolved salt speeds rusting. Dry air lacks water, boiled water under oil lacks oxygen, and dry nitrogen lacks both.' },
      { sub: 'C9.5', q: 'Steel buckets are galvanised. Even when the zinc coating is scratched, the steel does not rust. Why?', options: ['Zinc is less reactive than iron, so it protects it', 'Zinc is more reactive than iron, so zinc loses electrons instead of iron', 'Zinc forms an alloy with the iron', 'Zinc reacts with water to form a protective layer of rust'], correct: 1, hint: 'This is sacrificial protection.', why: 'Zinc is above iron in the reactivity series, so it is oxidised (loses electrons: Zn → Zn²⁺ + 2e⁻) in preference to iron. A less reactive metal could not do this. Zinc does not form rust; only iron rusts.', sup: true },
      { sub: 'C9.6', q: 'Which metal must be extracted from its ore by electrolysis rather than by heating with carbon?', options: ['Aluminium', 'Iron', 'Zinc', 'Copper'], correct: 0, hint: 'Compare each metal with carbon in the reactivity series.', why: 'Aluminium is above carbon in the reactivity series, so carbon cannot reduce aluminium oxide; electrolysis is needed. Zinc, iron and copper are below carbon and can be extracted by reduction with carbon.' },
      { sub: 'C9.6', q: 'In the blast furnace, what is the purpose of the limestone?', options: ['To reduce the iron(III) oxide to molten iron at the bottom of the furnace', 'To provide heat by burning in the hot air blown into the furnace', 'To produce carbon monoxide, which then reduces the iron ore', 'To decompose into calcium oxide, which removes silicon dioxide as slag'], correct: 3, hint: 'Think about the sandy impurities in the ore.', why: 'CaCO3 → CaO + CO2; then CaO + SiO2 → CaSiO3 (slag). Coke provides heat and makes CO; CO reduces the iron(III) oxide.', sup: true },
      { sub: 'C9.6', q: 'Which equation shows the reduction of iron(III) oxide in the blast furnace?', options: ['C + O2 → CO2', 'Fe2O3 + 3CO → 2Fe + 3CO2', 'CaO + SiO2 → CaSiO3', 'C + CO2 → 2CO'], correct: 1, hint: 'Look for the iron(III) oxide losing its oxygen.', why: 'In Fe2O3 + 3CO → 2Fe + 3CO2 the iron(III) oxide loses oxygen to carbon monoxide, so it is reduced. The other equations show coke burning, slag forming and carbon dioxide being reduced to carbon monoxide.', sup: true },
      { sub: 'C9.1', q: 'Which property is typical of metals?', options: ['Brittle', 'Low melting point', 'Poor conductor of heat', 'Malleable'], correct: 3, hint: 'They can be hammered into shape.', why: 'Metals are malleable and ductile, good conductors of heat and electricity, and usually have high melting points. Non-metals are often brittle.' },
      { sub: 'C9.2', q: 'Why is copper used for electrical wiring?', options: ['It has a low density', 'It is a good electrical conductor and ductile', 'It is magnetic', 'It is cheap and brittle'], correct: 1, hint: 'Two properties needed for wires.', why: 'Copper conducts electricity very well and can be drawn into wires (ductile).' },
      { sub: 'C9.3', q: 'Which elements are mixed with iron to make stainless steel?', options: ['Copper and zinc', 'Tin and lead', 'Chromium, nickel and carbon', 'Aluminium and magnesium'], correct: 2, hint: 'It resists rusting.', why: 'Stainless steel is iron with other elements such as chromium, nickel and carbon. Brass is copper and zinc.' },
      { sub: 'C9.4', q: 'Which metal does NOT react with dilute hydrochloric acid?', options: ['Magnesium', 'Zinc', 'Iron', 'Copper'], correct: 3, hint: 'It is below hydrogen in the reactivity series.', why: 'Copper is below hydrogen in the reactivity series, so it does not react with dilute hydrochloric acid. Magnesium, zinc and iron do, giving hydrogen.' },
      { sub: 'C9.5', q: 'Why does painting a steel gate prevent rusting?', options: ['It keeps oxygen and water away from the iron', 'The paint reacts with oxygen instead of the iron', 'Paint makes the iron more reactive', 'Paint removes rust'], correct: 0, hint: 'Barrier method.', why: 'Paint is a barrier that excludes oxygen and water, both of which are needed for iron to rust.' },
      { sub: 'C9.6', q: 'Why is aluminium extracted by electrolysis and not by heating its oxide with carbon?', options: ['Aluminium is below carbon in the reactivity series', 'Aluminium is more reactive than carbon', 'Aluminium oxide is a gas', 'Carbon is too expensive'], correct: 1, hint: 'Carbon can only reduce oxides of less reactive metals.', why: 'Aluminium is above carbon in the reactivity series, so carbon cannot reduce aluminium oxide. Electrolysis of the molten ore (bauxite) is used.' },
      { sub: 'C9.1', q: 'Which metal reacts with dilute hydrochloric acid to give a salt and hydrogen?', options: ['Zinc', 'Gold', 'Copper', 'Silver'], correct: 0, hint: 'The metal must be above hydrogen in the reactivity series.', why: 'Zinc is above hydrogen, so it reacts: zinc + hydrochloric acid → zinc chloride + hydrogen. The other three are below hydrogen.' },
      { sub: 'C9.1', q: 'What are the products when calcium reacts with cold water?', options: ['Calcium oxide and oxygen', 'Calcium oxide and hydrogen', 'Calcium hydroxide and oxygen', 'Calcium hydroxide and hydrogen'], correct: 3, hint: 'With cold water a hydroxide forms. With steam an oxide forms.', why: 'calcium + water → calcium hydroxide + hydrogen. Fizzing is seen because hydrogen is given off.' },
      { sub: 'C9.1', q: 'A solid is dull, breaks when hit with a hammer and does not conduct electricity. What is it most likely to be?', options: ['An alloy such as brass', 'A non-metal such as sulfur', 'A Group I metal', 'A metal such as copper'], correct: 1, hint: 'Metals are shiny, malleable and conduct.', why: 'Dull, brittle and non-conducting are properties of a non-metal.' },
      { sub: 'C9.1', q: 'What does "ductile" mean?', options: ['Lets thermal energy pass through', 'Can be hammered into shape', 'Can be drawn into wires', 'Makes a ringing sound when hit'], correct: 2, hint: 'Think of how copper wire is made.', why: 'Ductile means it can be pulled into a wire. Malleable means it can be hammered or pressed into shape.' },
      { sub: 'C9.2', q: 'Which property of aluminium makes it useful for the body of an aircraft?', options: ['Low density', 'High reactivity with acids', 'Low melting point', 'High density'], correct: 0, hint: 'An aircraft must be light.', why: 'Aluminium has a low density, so the aircraft is lighter and needs less fuel. It is made stronger by mixing it into an alloy.' },
      { sub: 'C9.2', q: 'Food can be stored in aluminium containers for a long time. Which property is most important for this use?', options: ['High melting point', 'Good electrical conductivity', 'It can be drawn into wires', 'Resistance to corrosion'], correct: 3, hint: 'The food may be wet and acidic.', why: 'Aluminium has a thin layer of aluminium oxide on its surface that protects it, so it resists corrosion.' },
      { sub: 'C9.2', q: 'Copper costs more than aluminium. Why is copper still used for the wiring in houses?', options: ['It has a lower density', 'It is a better electrical conductor', 'It has a lower melting point', 'It is more reactive'], correct: 1, hint: 'What must wiring do well?', why: 'Copper is a very good electrical conductor and is ductile, so it makes good wires.' },
      { sub: 'C9.3', q: 'Which description matches a diagram of an alloy?', options: ['Positive and negative ions that alternate', 'Pairs of atoms far apart', 'Rows of atoms of one size with some atoms of a different size mixed in', 'Rows of atoms that are all the same size'], correct: 2, hint: 'An alloy is a mixture of a metal with other elements.', why: 'In an alloy, atoms of other elements are mixed in with the atoms of the metal, so the particles are of different sizes.' },
      { sub: 'C9.3', q: 'Pure gold is soft. Why is copper often mixed with the gold in a ring?', options: ['To make the ring harder and stronger', 'To turn the gold into a compound', 'To make the ring melt more easily in water', 'To make the gold more reactive'], correct: 0, hint: 'Compare alloys with pure metals.', why: 'Alloys are usually harder and stronger than the pure metal, so the ring keeps its shape.' },
      { sub: 'C9.3', q: 'Why is an alloy a mixture and not a compound?', options: ['It has a sharp melting point', 'It contains only metals', 'It always has the same formula', 'The elements are not chemically combined and can be in different proportions'], correct: 3, hint: 'Is there a fixed formula for brass?', why: 'The elements in an alloy are mixed, not chemically combined, and the amounts can vary.' },
      { sub: 'C9.5', q: 'Which two substances are both needed for iron to rust?', options: ['Oxygen and carbon dioxide', 'Oxygen and water', 'Water and nitrogen', 'Water and salt'], correct: 1, hint: 'Both are found in damp air.', why: 'Iron rusts only when both oxygen and water are present. Salt makes rusting faster but is not required.' },
      { sub: 'C9.5', q: 'An iron nail is kept in boiled water with a layer of oil on top. It does not rust. Why?', options: ['Boiling makes the water too hot to react for ever', 'There is no water touching the nail', 'There is no oxygen, because boiling removes dissolved air and the oil keeps air out', 'The oil makes the nail less reactive'], correct: 2, hint: 'What does boiling remove from water?', why: 'Boiling removes dissolved oxygen, and the oil stops more from dissolving. Without oxygen, iron does not rust.' },
      { sub: 'C9.5', q: 'Which method would be best to stop the chain of a bicycle rusting?', options: ['Greasing it', 'Covering it with plastic', 'Painting it', 'Keeping it wet'], correct: 0, hint: 'The chain has moving parts.', why: 'Grease keeps out oxygen and water, and it also lets the links move. Paint and plastic would crack or rub off.' },
      { sub: 'C9.5', q: 'Which metal could be used for the sacrificial protection of a steel pipe?', options: ['Silver', 'Tin', 'Copper', 'Magnesium'], correct: 3, hint: 'It must be more reactive than iron.', why: 'Magnesium is above iron in the reactivity series, so it loses electrons and corrodes instead of the iron. The other metals are less reactive than iron.', sup: true },
      { sub: 'C9.6', q: 'Gold is found in the ground as the pure metal. Why?', options: ['It has a low density', 'It is very unreactive', 'It is very reactive', 'It melts underground'], correct: 1, hint: 'Look at the bottom of the reactivity series.', why: 'Gold is at the bottom of the reactivity series, so it does not react with oxygen or water. Reactive metals are found as compounds in ores.' },
      { sub: 'C9.6', q: 'What is the main ore of aluminium?', options: ['Limestone', 'Coke', 'Bauxite', 'Hematite'], correct: 2, hint: 'Hematite is the ore of a different metal.', why: 'Bauxite is the main ore of aluminium. Hematite is an ore of iron. Limestone and coke are raw materials for the blast furnace.' },
      { sub: 'C9.6', q: 'Which metal can be extracted by heating its oxide with carbon?', options: ['Zinc', 'Sodium', 'Aluminium', 'Calcium'], correct: 0, hint: 'The metal must be below carbon in the reactivity series.', why: 'Carbon can remove oxygen only from the oxides of metals that are less reactive than carbon. Zinc is below carbon, and the other three are above it.' }
    ],
    written: [
      { sub: 'C9.4', q: 'A student adds small pieces of three metals, X, Y and Z, to solutions of each other’s sulfates. A tick means a reaction happened.\nX in Y sulfate: ✓; X in Z sulfate: ✓; Y in X sulfate: ✗; Y in Z sulfate: ✗; Z in X sulfate: ✗; Z in Y sulfate: ✓.\n(a) Put the metals in order of reactivity, most reactive first.\n(b) Suggest which metal could be copper, if the others are magnesium and zinc. Explain.\n(c) Explain in terms of electrons what happens to metal X when it reacts with Y sulfate.', marks: 5, markScheme: ['(a) X > Z > Y', '(b) Y is copper', 'Because it is the least reactive / displaces neither of the others', '(c) X atoms lose electrons / form positive ions', 'X is oxidised'], sup: true },
      { sub: 'C9.5', q: 'Describe an experiment to show that both oxygen and water are needed for iron to rust. State the expected results.', marks: 5, markScheme: ['Tube with iron nail in water open to air: rusts', 'Tube with nail in boiled water (to remove dissolved air) with layer of oil on top: no rust', 'Tube with nail in dry air with drying agent (anhydrous calcium chloride) and stopper: no rust', 'Leave for several days', 'Conclusion: rust only when both water and oxygen present'] },
      { sub: 'C9.5', q: 'Ships’ steel hulls have blocks of magnesium bolted to them. Explain how this prevents the steel rusting.', marks: 3, markScheme: ['Magnesium is more reactive than iron', 'Magnesium loses electrons / is oxidised instead of the iron (Mg → Mg²⁺ + 2e⁻)', 'Sacrificial protection: magnesium corrodes instead of iron / must be replaced'], sup: true },
      { sub: 'C9.6', q: 'Describe how iron is extracted from hematite in the blast furnace. Include equations for the reactions that (a) produce the reducing agent, (b) produce iron, and (c) remove the silicon dioxide impurity.', marks: 6, markScheme: ['Coke burns in hot air: C + O2 → CO2 (provides heat)', 'CO2 reduced by coke: C + CO2 → 2CO', 'Iron(III) oxide reduced by carbon monoxide: Fe2O3 + 3CO → 2Fe + 3CO2', 'Limestone decomposes: CaCO3 → CaO + CO2', 'Slag formation: CaO + SiO2 → CaSiO3', 'Molten iron collects at the bottom; slag floats on top and is tapped off'], sup: true },
      { sub: 'C9.4', q: 'Describe what you would see when (a) calcium and (b) magnesium are added to cold water, and use your answer to compare their reactivity.', marks: 4, markScheme: ['(a) Calcium: steady bubbling / fizzing', 'water turns cloudy / calcium disappears', '(b) Magnesium: very slow reaction / few bubbles (reacts with steam rather than cold water)', 'Calcium is more reactive than magnesium'] },
      { sub: 'C9.5', q: 'Explain how galvanising protects steel from rusting, even when the zinc is scratched.', marks: 4, markScheme: ['Zinc coating is a barrier that keeps out oxygen and water', 'When scratched, zinc is more reactive than iron', 'so zinc corrodes / loses electrons instead of the iron', 'sacrificial protection'], sup: true },
      { sub: 'C9.1', q: '(a) Give two physical properties, other than appearance, that are different for copper and sulfur. State the property for each element.\n(b) Zinc reacts with dilute sulfuric acid. Write the word equation for this reaction.', marks: 4, markScheme: ['(a) Copper conducts electricity / heat well; sulfur does not', 'Copper is malleable / ductile; sulfur is brittle (or copper has a high melting point; sulfur has a low melting point)', '(b) zinc + sulfuric acid → zinc sulfate', '+ hydrogen'], model: 'Copper is a good conductor of electricity but sulfur does not conduct. Copper is malleable but sulfur is brittle. The word equation is zinc + sulfuric acid → zinc sulfate + hydrogen.' },
      { sub: 'C9.1', q: 'Magnesium is heated in steam in a tube.\n(a) Write the balanced symbol equation for the reaction.\n(b) Describe what is seen.\n(c) Describe a test for the gas that is formed.', marks: 4, markScheme: ['(a) Mg + H₂O → MgO + H₂', '(b) Bright white light / glow or a white solid forms', '(c) Hold a lighted splint / lit splint in the gas', 'It burns with a squeaky pop'], model: 'Mg + H₂O → MgO + H₂. The magnesium glows with a bright white light and a white solid forms. To test the gas, hold a lighted splint at the end of the tube. It burns with a squeaky pop, which shows that it is hydrogen.' },
      { sub: 'C9.2', q: 'Overhead cables that carry electricity across the country are made of aluminium with a steel core.\n(a) Give two properties of aluminium that make it suitable for these cables.\n(b) Suggest why the cables have a steel core.\n(c) Explain why the aluminium does not corrode in the rain, although aluminium is a reactive metal.', marks: 4, markScheme: ['(a) Low density / light', 'Good electrical conductivity / conducts electricity', '(b) Steel is strong / stops the cable breaking or sagging', '(c) It has a protective layer of aluminium oxide on its surface'], model: 'Aluminium has a low density, so the cables are light, and it is a good conductor of electricity. The steel core is strong, so it stops the cable from breaking. Aluminium has a thin protective layer of aluminium oxide on its surface that keeps out water and air.' },
      { sub: 'C9.2', q: 'The table shows some properties of three metals.\nChoose the best metal for (a) the wires in a house, (b) the frame of a light racing bicycle. Give a reason for each choice, using the table.', marks: 3, markScheme: ['(a) Copper, because it has the best / highest electrical conductivity', '(b) Aluminium', 'because it has the lowest density / is lightest'], model: 'Copper is best for the wires because it has the highest electrical conductivity. Aluminium is best for the bicycle frame because it has the lowest density, so the bicycle is light.', table: { head: ['Metal', 'Density / g/cm³', 'Electrical conductivity compared with iron'], rows: [['Aluminium', '2.7', '3.8 times'], ['Copper', '8.9', '6.0 times'], ['Iron', '7.9', '1']] } },
      { sub: 'C9.3', q: 'Bronze is an alloy of copper and tin.\n(a) State what is meant by an alloy.\n(b) Explain, in terms of the arrangement of atoms, why pure copper is soft but bronze is hard.', marks: 5, markScheme: ['(a) A mixture of a metal with other elements', '(b) In pure copper the atoms are the same size / in regular layers', 'so the layers can slide over each other easily', 'Tin atoms are a different size', 'so the layers cannot slide over each other easily (in bronze) / they stop the layers sliding'], model: 'An alloy is a mixture of a metal with other elements. In pure copper all the atoms are the same size and are in regular layers, so the layers can slide over each other easily. In bronze the tin atoms are a different size. This means the layers can no longer slide over each other, so bronze is hard.', sup: true },
      { sub: 'C9.3', q: 'Stainless steel is used to make knives and forks.\n(a) Name one element, other than iron, that is in stainless steel.\n(b) Give two properties of stainless steel that make it better than pure iron for this use.', marks: 3, markScheme: ['(a) Chromium / nickel / carbon', '(b) Resistant to rusting / corrosion / does not rust', 'Harder / stronger'], model: 'Stainless steel contains chromium. It does not rust, and it is harder than pure iron, so the knives stay sharp.' },
      { sub: 'C9.6', q: 'Lead is below carbon in the reactivity series. Potassium is at the top.\n(a) Describe how lead can be obtained from lead(II) oxide, and name this type of chemical change to the lead(II) oxide.\n(b) State how potassium is extracted from its compounds, and explain why carbon cannot be used.', marks: 4, markScheme: ['(a) Heat it with carbon', 'Reduction / lead(II) oxide loses oxygen', '(b) Electrolysis (of the molten compound)', 'Potassium is more reactive than carbon'], model: 'Lead is obtained by heating lead(II) oxide with carbon. The lead(II) oxide loses oxygen, so this is reduction. Potassium is extracted by electrolysis of a molten compound, because potassium is more reactive than carbon.' }
    ]
  },
  {
    id: 'C10', strand: 'chem', emoji: '🌍',
    title: 'Chemistry of the environment',
    subtitle: 'Tests for water, water treatment, composition of air, air pollutants, acid rain and climate change',
    summary: 'Chemistry helps keep our water safe and our air clean. This topic covers tests for water and its purity, how drinking water is treated, what clean air contains, where the main air pollutants come from and what they do, and the chemistry behind acid rain, global warming and catalytic converters.',
    subtopics: [
      {
        id: 'C10.1', title: 'Water',
        objectives: [
          'Describe chemical tests for the presence of water using anhydrous cobalt(II) chloride and anhydrous copper(II) sulfate',
          'Describe how to test for the purity of water using melting point and boiling point',
          'State that distilled water is used in practical chemistry rather than tap water because it contains fewer chemical impurities',
          'Describe the treatment of the domestic water supply in terms of sedimentation and filtration to remove solids, use of carbon to remove tastes and odours, and chlorination to kill microbes (pathogens)'
        ],
        notes: [
          {
            h: 'Chemical tests for water',
            body: 'These tests show that **water is present** in a liquid. They do **not** show the water is pure.',
            table: { head: ['Test reagent', 'Colour before (anhydrous)', 'Colour after adding water (hydrated)'], rows: [['Anhydrous copper(II) sulfate', 'White', 'Blue'], ['Anhydrous cobalt(II) chloride (often on paper)', 'Blue', 'Pink']] }
          },
          {
            h: 'Testing whether water is pure',
            body: 'A **physical test** is used for **purity**. **Pure water**:\n\n- **boils at exactly 100 °C** (at normal atmospheric pressure);\n- **melts/freezes at exactly 0 °C**.\n\nIf water contains dissolved impurities (such as salt), it **boils above 100 °C** and **freezes below 0 °C**, and the change happens over a **range** of temperatures rather than at one sharp value.\n\n**Distilled water** is used in practical chemistry instead of tap water because it contains **fewer chemical impurities**. Tap water contains dissolved ions (e.g. Ca²⁺, Cl⁻) that could react with chemicals or give false results in tests (for example, chloride ions in tap water would give a precipitate with silver nitrate).'
          },
          {
            h: 'Treating the domestic water supply',
            body: 'Water from rivers and reservoirs is treated before it reaches homes:\n\n- **Sedimentation**: water is left to stand in tanks so that large insoluble particles (sand, grit) **settle** to the bottom.\n- **Filtration**: water passes through beds of sand and gravel to **remove smaller insoluble solids**.\n- **Carbon** (activated charcoal) **removes unpleasant tastes and odours** by adsorbing the substances that cause them.\n- **Chlorination**: a small amount of chlorine is added to **kill microbes (pathogens)**, such as bacteria that cause disease.\n\nNote: these steps do not remove dissolved salts, which is why tap water is not pure.'
          }
        ],
        keyTerms: [
          ['Anhydrous', 'Containing no water.'],
          ['Distilled water', 'Water purified by distillation, which contains far fewer dissolved impurities than tap water.'],
          ['Chlorination', 'Adding chlorine to water to kill microbes (pathogens).'],
          ['Sedimentation', 'Allowing insoluble solid particles to settle to the bottom of a liquid.']
        ],
        worked: [
          {
            q: 'Describe the three main stages in treating river water for drinking, and say what each does. (3 marks)',
            steps: [
              'Sedimentation and filtration: large particles settle out, then smaller insoluble solids are filtered off.',
              'Carbon: removes tastes and odours.',
              'Chlorination: chlorine kills microbes (pathogens).'
            ],
            answer: 'Sedimentation and filtration remove solids, carbon removes tastes and odours, and chlorination kills microbes.'
          }
        ],
        mistakes: [
          'Saying the copper(II) sulfate test proves water is pure. It only shows water is present; use boiling/melting point for purity.',
          'Getting the cobalt(II) chloride colours backwards: anhydrous is BLUE and turns PINK with water.',
          'Saying chlorine is added to “clean” the water. It kills microbes; filtration removes solids.'
        ],
        examTips: [
          'For a chemical test, give the reagent AND the colour change from … to …',
          'For water treatment, match each stage to its purpose using the syllabus words: solids, tastes and odours, microbes.'
        ]
      },
      {
        id: 'C10.2', title: 'Air quality and climate',
        objectives: [
          'State the composition of clean, dry air as approximately 78% nitrogen, 21% oxygen, and the remainder as a mixture of noble gases and carbon dioxide',
          'State the source of each of these air pollutants: carbon dioxide from the complete combustion of carbon-containing fuels; carbon monoxide and particulates from incomplete combustion; methane from decomposition of vegetation and waste gases from digestion in animals; oxides of nitrogen from car engines; sulfur dioxide from the combustion of fossil fuels which contain sulfur compounds',
          'State the adverse effect of these air pollutants: CO2 and methane cause increased global warming leading to climate change; CO is toxic; particulates increase the risk of respiratory problems and cancer; oxides of nitrogen cause acid rain and respiratory problems; sulfur dioxide causes acid rain',
          'State and explain strategies to reduce the effects of climate change: planting trees, reduction in livestock farming, decreasing use of fossil fuels, increasing use of hydrogen and renewable energy, e.g. wind, solar'
        ],
        supplement: [
          'State and explain strategies to reduce the effects of acid rain: reducing emissions of sulfur dioxide by using low-sulfur fuels and flue gas desulfurisation with calcium oxide',
          'Describe how the greenhouse gases carbon dioxide and methane cause global warming, limited to the absorption, reflection and emission of thermal energy, and reducing thermal energy loss to space',
          'Explain how oxides of nitrogen form in car engines and describe their removal by catalytic converters, limited to 2CO + 2NO → 2CO2 + N2'
        ],
        notes: [
          {
            h: 'Clean, dry air',
            body: 'Clean, dry air is a **mixture** of gases:\n\n- about **78% nitrogen**, N2;\n- about **21% oxygen**, O2;\n- the remaining ~1% is mainly **noble gases** (mostly argon) and a small amount of **carbon dioxide**, CO2 (about 0.04%).\n\n“Dry” is specified because the amount of water vapour varies from place to place.'
          },
          {
            h: 'Air pollutants: sources and effects',
            body: '**Complete combustion** of a carbon-containing fuel (plenty of oxygen) gives carbon dioxide and water. **Incomplete combustion** (limited oxygen) gives carbon monoxide and/or carbon particles (soot).',
            table: { head: ['Pollutant', 'Main source', 'Adverse effect'], rows: [['Carbon dioxide, CO2', 'Complete combustion of carbon-containing fuels', 'Increased global warming → climate change'], ['Carbon monoxide, CO', 'Incomplete combustion of carbon-containing fuels', 'Toxic gas (stops blood carrying oxygen)'], ['Particulates (e.g. soot)', 'Incomplete combustion of carbon-containing fuels', 'Increased risk of respiratory problems and cancer'], ['Methane, CH4', 'Decomposition of vegetation; waste gases from digestion in animals (e.g. cattle)', 'Increased global warming → climate change'], ['Oxides of nitrogen, NOx', 'Car engines', 'Acid rain; respiratory problems'], ['Sulfur dioxide, SO2', 'Combustion of fossil fuels containing sulfur compounds', 'Acid rain']] }
          },
          {
            h: 'Reducing climate change',
            body: 'Strategies and **why** they work:\n\n- **Planting trees**: trees **absorb carbon dioxide** from the air for photosynthesis.\n- **Reducing livestock farming**: fewer cattle and sheep means **less methane** from their digestion.\n- **Decreasing use of fossil fuels**: burning them releases **carbon dioxide**, so using less means lower CO2 emissions.\n- **Increasing use of hydrogen and renewable energy** (wind, solar): these produce electricity or power **without releasing carbon dioxide** when used (hydrogen produces only water).'
          },
          {
            h: 'How greenhouse gases cause global warming',
            sup: true,
            body: '- The Sun’s energy reaches the Earth as radiation. Some is **reflected** back into space; most passes through the atmosphere and is **absorbed** by the Earth’s surface, warming it.\n- The warm surface **emits thermal energy** (infrared radiation) back towards space.\n- **Greenhouse gases** such as **carbon dioxide** and **methane** **absorb** some of this thermal energy and then **re-emit** it **in all directions**, including back towards the Earth.\n- This **reduces the thermal energy lost to space**, so the lower atmosphere and the surface become warmer.\n\nHigher concentrations of CO2 and methane mean more thermal energy is trapped: this is **increased global warming**, which leads to **climate change** (more extreme weather, rising sea levels, melting ice).'
          },
          {
            h: 'Acid rain and oxides of nitrogen',
            sup: true,
            body: '**Acid rain**: sulfur dioxide and oxides of nitrogen dissolve in rainwater (and react with oxygen) to form acids. Acid rain damages buildings made of limestone, corrodes metals, and harms trees and aquatic life.\n\n**Reducing sulfur dioxide emissions**:\n\n- Use **low-sulfur fuels** (sulfur is removed from petrol and diesel at the refinery), so less SO2 forms on burning.\n- **Flue gas desulfurisation**: waste gases from power stations are passed through **calcium oxide** (a basic oxide), which reacts with the acidic sulfur dioxide and removes it: CaO + SO2 → CaSO3.\n\n**Oxides of nitrogen in car engines**: the temperature inside a car engine is **very high**, which makes **nitrogen and oxygen from the air react** together: N2 + O2 → 2NO. (At normal temperatures nitrogen is very unreactive.)\n\n**Catalytic converters** in car exhausts contain transition metal catalysts (e.g. platinum, rhodium). They convert harmful gases into less harmful ones:\n\n**2CO + 2NO → 2CO2 + N2**\n\nCarbon monoxide is oxidised and nitrogen monoxide is reduced.'
          }
        ],
        keyTerms: [
          ['Complete combustion', 'Burning a fuel in a plentiful supply of oxygen, producing carbon dioxide and water.'],
          ['Incomplete combustion', 'Burning a fuel in a limited supply of oxygen, producing carbon monoxide and/or carbon (soot) as well as water.'],
          ['Greenhouse gas', 'A gas, such as carbon dioxide or methane, that absorbs and re-emits thermal energy, reducing thermal energy loss to space.'],
          ['Acid rain', 'Rain with a low pH caused by dissolved sulfur dioxide and oxides of nitrogen.'],
          ['Flue gas desulfurisation', 'Removing sulfur dioxide from power station waste gases by reacting it with calcium oxide.'],
          ['Catalytic converter', 'A device in a car exhaust that uses a catalyst to convert CO and NO into CO2 and N2.']
        ],
        worked: [
          { q: 'A car engine produces carbon monoxide and nitrogen monoxide. Explain how a catalytic converter removes both, with an equation. (3 marks)', steps: ['Say what goes in: carbon monoxide and nitrogen monoxide in the hot exhaust gas pass over a catalyst.', 'Write the equation: 2CO + 2NO → 2CO₂ + N₂. Check it: 2 C, 4 O and 2 N on each side.', 'Say what comes out: carbon dioxide and nitrogen, which are not toxic. (Carbon dioxide is still a greenhouse gas.)'], answer: '2CO + 2NO → 2CO₂ + N₂. The toxic gases become carbon dioxide and nitrogen.', sup: true },
          { q: 'A flask holds 200 cm³ of clean, dry air. Calculate the volume of oxygen and the volume of nitrogen in it.', steps: ['Clean, dry air is about 21% oxygen and 78% nitrogen.', 'Oxygen: 21 ÷ 100 × 200 = 42 cm³.', 'Nitrogen: 78 ÷ 100 × 200 = 156 cm³.'], answer: '42 cm³ of oxygen and 156 cm³ of nitrogen' }
        ],
        mistakes: [
          'Saying greenhouse gases “reflect heat back to Earth” or “trap the Sun’s rays”. They ABSORB thermal energy emitted by the Earth and RE-EMIT it.',
          'Saying oxides of nitrogen come from the fuel. They form from nitrogen and oxygen in the air, at the high temperature in the engine.',
          'Confusing global warming with ozone depletion. They are different problems.',
          'Saying carbon monoxide causes global warming or acid rain. Its effect in the syllabus is that it is toxic.'
        ],
        examTips: [
          'For “state the source” questions, use the exact phrase, e.g. “incomplete combustion of carbon-containing fuels”, not just “cars”.',
          'For any strategy, the “explain” mark needs the link to the gas, e.g. “planting trees, because trees absorb carbon dioxide for photosynthesis”.',
          'Learn the catalytic converter equation exactly: 2CO + 2NO → 2CO2 + N2.'
        ]
      }
    ],
    questions: [
      { sub: 'C10.1', q: 'A liquid turns anhydrous cobalt(II) chloride paper from blue to pink. What can be concluded?', options: ['The liquid is pure water', 'The liquid contains water', 'The liquid is an acid', 'The liquid contains chloride ions'], correct: 1, hint: 'Chemical tests show presence, not purity.', why: 'The colour change shows only that water is present. To show the water is pure you must test its boiling point (100 °C) or melting point (0 °C).' },
      { sub: 'C10.1', q: 'How could you show that a sample of water is pure?', options: ['Add anhydrous copper(II) sulfate and see it turn blue', 'Check that it is colourless', 'Measure its boiling point: it should be exactly 100 °C', 'Measure its pH: it should be exactly 7'], correct: 2, hint: 'Purity is tested with a physical property.', why: 'Pure water boils at exactly 100 °C (and freezes at 0 °C); impurities raise the boiling point. Salt water is colourless and has a pH of 7, and it still turns copper(II) sulfate blue, so A, B and D cannot prove purity.' },
      { sub: 'C10.1', q: 'In water treatment, what is the purpose of chlorination?', options: ['To remove tastes and odours', 'To remove insoluble solids', 'To remove dissolved salts', 'To kill microbes'], correct: 3, hint: 'Chlorine is used in swimming pools for the same reason.', why: 'Chlorine kills microbes (pathogens). Carbon removes tastes and odours, and sedimentation and filtration remove insoluble solids. Normal treatment does not remove dissolved salts.' },
      { sub: 'C10.1', q: 'Why is distilled water rather than tap water used to make up solutions for chemical tests?', options: ['Distilled water contains fewer chemical impurities', 'Distilled water is cheaper than tap water to produce', 'Tap water is too acidic to use in chemical tests', 'Tap water contains microbes that react with the reagents'], correct: 0, hint: 'Tap water contains dissolved ions.', why: 'Tap water contains dissolved ions (such as chloride and calcium) that could react with reagents and give false results. Distilled water is more expensive, and tap water is close to neutral.' },
      { sub: 'C10.2', q: 'What is the approximate percentage of oxygen in clean, dry air?', options: ['78%', '1%', '0.04%', '21%'], correct: 3, hint: 'Nitrogen makes up most of the air.', why: 'Clean, dry air is about 78% nitrogen and 21% oxygen. The remaining ~1% is mostly argon, and carbon dioxide is about 0.04%.' },
      { sub: 'C10.2', q: 'Which pollutant is produced by the incomplete combustion of carbon-containing fuels?', options: ['Sulfur dioxide', 'Carbon monoxide', 'Oxides of nitrogen', 'Methane'], correct: 1, hint: 'Incomplete means not enough oxygen to make CO2.', why: 'With limited oxygen, carbon fuels produce carbon monoxide (and particulates). Sulfur dioxide comes from sulfur impurities, oxides of nitrogen from the high temperature in engines, and methane from decomposition and digestion.' },
      { sub: 'C10.2', q: 'Which pair of gases are both greenhouse gases that contribute to climate change?', options: ['Nitrogen and oxygen', 'Carbon monoxide and sulfur dioxide', 'Carbon dioxide and methane', 'Argon and nitrogen'], correct: 2, hint: 'One comes from burning fuels; the other from cattle.', why: 'Carbon dioxide and methane absorb and re-emit thermal energy, increasing global warming. CO is toxic and SO2 causes acid rain; nitrogen, oxygen and argon are not greenhouse gases.' },
      { sub: 'C10.2', q: 'How do oxides of nitrogen form in a car engine?', options: ['Nitrogen and oxygen from the air react at the high temperature in the engine', 'Nitrogen compounds in petrol burn when the fuel is ignited in the engine', 'Carbon monoxide reacts with nitrogen from the air in the hot exhaust', 'The catalytic converter produces them from unburnt fuel'], correct: 0, hint: 'Petrol is a hydrocarbon.', why: 'At the very high temperature in the engine, N2 and O2 from the air react: N2 + O2 → 2NO. Petrol is a mixture of hydrocarbons, and the catalytic converter removes NO rather than making it.', sup: true },
      { sub: 'C10.2', q: 'Which equation shows a reaction in a catalytic converter?', options: ['CH4 + 2O2 → CO2 + 2H2O', 'N2 + O2 → 2NO', 'CaO + SO2 → CaSO3', '2CO + 2NO → 2CO2 + N2'], correct: 3, hint: 'Two pollutants react with each other to make two less harmful gases.', why: 'The catalytic converter reaction in the syllabus is 2CO + 2NO → 2CO2 + N2. N2 + O2 → 2NO happens in the engine and makes the pollutant; CaO + SO2 is flue gas desulfurisation.', sup: true },
      { sub: 'C10.2', q: 'Which statement best describes how carbon dioxide causes global warming?', options: ['It reflects incoming sunlight back to space before it reaches the surface of the Earth', 'It destroys the ozone layer, letting more of the Sun’s energy reach the Earth', 'It absorbs thermal energy emitted by the Earth and re-emits it, reducing energy lost to space', 'It makes the Sun’s rays stronger as they pass through the atmosphere'], correct: 2, hint: 'The Earth’s surface emits thermal energy; what happens to it?', why: 'CO2 absorbs thermal (infrared) energy given off by the Earth’s surface and re-emits it in all directions, including back to Earth, so less escapes to space. Reflection of sunlight would cool the Earth, and ozone depletion is a different issue.', sup: true },
      { sub: 'C10.2', q: 'Why is calcium oxide used in flue gas desulfurisation?', options: ['It is an acidic oxide that reacts with nitrogen', 'It is a catalyst that converts SO2 into sulfur', 'It is a basic oxide that reacts with acidic sulfur dioxide', 'It absorbs carbon dioxide'], correct: 2, hint: 'Sulfur dioxide is an acidic oxide.', why: 'Calcium oxide is basic, so it neutralises the acidic gas sulfur dioxide (CaO + SO2 → CaSO3), removing it from waste gases. It is a reactant, not a catalyst, and it is not acidic.', sup: true },
      { sub: 'C10.2', q: 'Which strategy reduces climate change by lowering methane emissions?', options: ['Planting trees', 'Reducing livestock farming', 'Using low-sulfur fuels', 'Fitting catalytic converters'], correct: 1, hint: 'Where does a lot of methane come from?', why: 'Cattle and sheep release methane from digestion, so fewer livestock means less methane. Planting trees removes CO2, not methane; low-sulfur fuels and catalytic converters tackle acid rain and NOx/CO.' },
      { sub: 'C10.1', q: 'What colour change shows that water is present when it is added to anhydrous copper(II) sulfate?', options: ['Blue to white', 'White to blue', 'Pink to blue', 'Blue to pink'], correct: 1, hint: 'Anhydrous copper(II) sulfate is white.', why: 'Anhydrous copper(II) sulfate turns from white to blue with water. Anhydrous cobalt(II) chloride turns from blue to pink.' },
      { sub: 'C10.1', q: 'In water treatment, what is the purpose of filtration?', options: ['To kill microbes', 'To remove tastes and odours', 'To remove small insoluble solids', 'To add fluoride'], correct: 2, hint: 'A filter traps particles.', why: 'Filtration removes small insoluble particles after sedimentation. Chlorination kills microbes and carbon removes tastes and odours.' },
      { sub: 'C10.2', q: 'Which pollutant is mainly produced from the combustion of fossil fuels that contain sulfur compounds?', options: ['Carbon monoxide', 'Methane', 'Oxides of nitrogen', 'Sulfur dioxide'], correct: 3, hint: 'Its name gives it away.', why: 'Sulfur compounds in fossil fuels burn to form sulfur dioxide, which causes acid rain.' },
      { sub: 'C10.2', q: 'Why is carbon monoxide dangerous?', options: ['It is toxic', 'It causes acid rain', 'It is a greenhouse gas that causes most global warming', 'It forms particulates'], correct: 0, hint: 'It affects people directly.', why: 'Carbon monoxide is toxic. Acid rain comes from sulfur dioxide and oxides of nitrogen.' },
      { sub: 'C10.2', q: 'Which strategy reduces the effects of climate change?', options: ['Burning more coal', 'Cutting down forests', 'Increasing the use of wind and solar energy', 'Increasing livestock farming'], correct: 2, hint: 'Fewer greenhouse gas emissions.', why: 'Renewable energy reduces the burning of fossil fuels and so carbon dioxide emissions. The other actions increase greenhouse gases.' },
      { sub: 'C10.2', q: 'How do greenhouse gases cause global warming?', options: ['They reflect sunlight back into space', 'They absorb thermal energy emitted by the Earth and emit it in all directions, reducing heat loss to space', 'They make holes in the atmosphere', 'They react with oxygen to release heat'], correct: 1, hint: 'Think about energy going out from the Earth.', why: 'The Earth’s surface emits thermal (infrared) energy; greenhouse gases absorb it and emit it in all directions, including back towards the Earth, so less is lost to space.', sup: true }
    ],
    written: [
      { sub: 'C10.1', q: 'Describe how water from a river is treated to make it safe to drink. For each stage, state what it removes or does.', marks: 4, markScheme: ['Sedimentation: large insoluble particles settle out', 'Filtration (through sand/gravel): removes insoluble solids', 'Carbon / activated charcoal: removes tastes and odours', 'Chlorination: kills microbes / pathogens / bacteria'] },
      { sub: 'C10.1', q: 'A student is given a colourless liquid and told it is water.\n(a) Describe a chemical test to show that the liquid contains water, including the result.\n(b) Describe how the student could show whether the water is pure.', marks: 4, markScheme: ['(a) Add anhydrous copper(II) sulfate (or anhydrous cobalt(II) chloride)', 'Turns from white to blue (or blue to pink)', '(b) Measure boiling point (or melting point)', 'Pure water boils at exactly 100 °C (melts at 0 °C) / sharp value'] },
      { sub: 'C10.2', q: 'Coal contains carbon and small amounts of sulfur compounds. A power station burns coal.\n(a) Name two pollutant gases that could form and state their effects.\n(b) Describe two methods that could reduce the emission of sulfur dioxide.', marks: 6, markScheme: ['(a) Carbon dioxide: increased global warming / climate change', 'Sulfur dioxide: acid rain', 'Carbon monoxide (incomplete combustion): toxic (accept particulates: respiratory problems / cancer)', '(b) Use low-sulfur fuel / remove sulfur before burning', 'Flue gas desulfurisation: pass waste gases through calcium oxide', 'Calcium oxide is basic and reacts with / neutralises the acidic SO2'], sup: true },
      { sub: 'C10.2', q: 'Explain how increased levels of methane in the atmosphere lead to global warming. Refer to thermal energy in your answer.', marks: 4, markScheme: ['Earth’s surface absorbs energy from the Sun and emits thermal energy / infrared radiation', 'Methane absorbs some of this thermal energy', 'And re-emits it in all directions / back towards the Earth', 'Less thermal energy is lost to space, so the atmosphere/Earth gets warmer'], sup: true },
      { sub: 'C10.2', q: 'Explain how a catalytic converter reduces air pollution from car engines. Include an equation.', marks: 3, markScheme: ['Oxides of nitrogen form because N2 and O2 from air react at the high temperature in the engine', 'Catalytic converter converts CO and NO into less harmful CO2 and N2', '2CO + 2NO → 2CO2 + N2'], sup: true },
      { sub: 'C10.2', q: 'Name the source and one adverse effect of (a) particulates and (b) oxides of nitrogen.', marks: 4, markScheme: ['(a) Source: incomplete combustion of carbon-containing fuels', 'Effect: increased risk of respiratory problems / cancer', '(b) Source: car engines', 'Effect: acid rain / respiratory problems'] },
      { sub: 'C10.1', q: 'Explain why distilled water, not tap water, is used to make up solutions for experiments, and describe how to check that a sample of water is pure.', marks: 3, markScheme: ['Tap water contains (dissolved) chemical impurities / ions that could react or affect results', 'Pure water boils at exactly 100 °C', 'and melts / freezes at exactly 0 °C'] }
    ]
  },
  {
    id: 'C11', strand: 'chem', emoji: '🛢️',
    title: 'Organic chemistry',
    subtitle: 'Displayed formulas, naming, fuels and fractional distillation, alkanes, alkenes, cracking, ethanol and polymers',
    summary: 'Organic chemistry is the chemistry of carbon compounds, from the fuels in cars to the plastics in bottles. This topic covers how to draw and name simple organic molecules, how petroleum is separated into useful fractions, the reactions of alkanes, alkenes and ethanol, and how small molecules join to make polymers.',
    subtopics: [
      {
        id: 'C11.1', title: 'Formulas and terminology',
        objectives: [
          'Draw and interpret the displayed formula of a molecule to show all the atoms and all the bonds',
          'State that a saturated compound has molecules in which all carbon–carbon bonds are single bonds',
          'State that an unsaturated compound has molecules in which one or more carbon–carbon bonds are not single bonds'
        ],
        supplement: [
          'State that a homologous series is a family of similar compounds with similar chemical properties',
          'Describe the general characteristics of a homologous series as having the same general formula (recall of specific general formulas is not required) and displaying a trend in physical properties'
        ],
        notes: [
          {
            h: 'Displayed formulas',
            body: 'A **displayed formula** shows **every atom and every bond** in a molecule. Each bond is drawn as a line: a single bond as one line (C–H), a double bond as two lines (C=C).\n\nRules to check your drawing:\n\n- every **carbon** has **4** bonds;\n- every **hydrogen** has **1** bond;\n- every **oxygen** has **2** bonds.\n\nExample: ethane, C2H6, has a C–C single bond, and each carbon is also bonded to three hydrogen atoms. Ethene, C2H4, has a C=C double bond, and each carbon is bonded to two hydrogen atoms.',
            code: '   ethane            ethene             ethanol\n\n    H   H          H       H            H   H\n    |   |           \\     /             |   |\nH - C - C - H        C = C          H - C - C - O - H\n    |   |           /     \\             |   |\n    H   H          H       H            H   H'
          },
          {
            h: 'Saturated and unsaturated',
            body: '- A **saturated** compound has molecules in which **all carbon–carbon bonds are single bonds**. Example: ethane and all other alkanes.\n- An **unsaturated** compound has molecules in which **one or more carbon–carbon bonds are not single bonds** (e.g. a C=C double bond). Example: ethene and all other alkenes.\n\n“Saturated” means the molecule holds as many hydrogen atoms as possible; an unsaturated molecule could add more atoms across its double bond.'
          },
          {
            h: 'Homologous series',
            sup: true,
            body: 'A **homologous series** is a **family of similar compounds with similar chemical properties**. The alkanes, the alkenes and the alcohols are three homologous series.\n\nGeneral characteristics of a homologous series:\n\n- all members have the **same general formula** (for example, every alkane fits one formula linking the numbers of C and H atoms; you do not need to recall these formulas);\n- they have **similar chemical properties**, because they have the same **functional group** (e.g. C=C in alkenes, –OH in alcohols);\n- they show a **trend in physical properties**: as the chain gets longer, the **boiling point increases** (e.g. methane −162 °C, ethane −89 °C, propane −42 °C, butane −1 °C);\n- each member differs from the next by a **CH2** unit.'
          }
        ],
        keyTerms: [
          ['Displayed formula', 'A formula showing all the atoms and all the bonds in a molecule.'],
          ['Saturated', 'A compound whose molecules have only single carbon–carbon bonds.'],
          ['Unsaturated', 'A compound whose molecules contain one or more carbon–carbon bonds that are not single bonds (e.g. C=C).'],
          ['Homologous series', 'A family of similar compounds with similar chemical properties, the same general formula and a trend in physical properties.'],
          ['Hydrocarbon', 'A compound containing hydrogen and carbon only.']
        ],
        worked: [
          {
            q: 'Draw, in words, the displayed formula of ethene and say whether it is saturated or unsaturated. (2 marks)',
            steps: [
              'Ethene is C₂H₄: two carbon atoms joined by a double bond.',
              'Each carbon also bonds to two hydrogen atoms (each carbon has four bonds in total).',
              'Because there is a C=C double bond, ethene is unsaturated.'
            ],
            answer: 'H₂C=CH₂, drawn with every bond shown: each carbon bonded to two H atoms and to the other carbon by a double bond. It is unsaturated.'
          }
        ],
        mistakes: [
          'Leaving out the O–H bond in ethanol’s displayed formula (writing –OH without the bond line).',
          'Drawing a carbon with 3 or 5 bonds. Always count to 4.',
          'Saying “unsaturated means it has a double bond” without saying carbon–carbon. A C=O double bond does not make a compound unsaturated in this sense.'
        ],
        examTips: [
          'In a displayed formula, every bond must be drawn, including O–H.',
          'Homologous series definition: “a family of similar compounds with similar chemical properties”. Add same general formula and trend in physical properties for extra marks.'
        ]
      },
      {
        id: 'C11.2', title: 'Naming organic compounds',
        objectives: [
          'Name and draw the displayed formulas of methane and ethane, ethene, and ethanol',
          'State the type of compound present, given a chemical name ending in -ane, -ene or -ol, or from a molecular formula or displayed formula'
        ],
        supplement: [
          'Name and draw the structural formulas and displayed formulas of unbranched alkanes and alkenes, including but-1-ene and but-2-ene (not cis/trans), containing up to four carbon atoms per molecule'
        ],
        notes: [
          {
            h: 'Name endings and stems',
            body: 'An organic name has two parts.\n\nThe **stem** shows the **number of carbon atoms** in the chain:\n\n- **meth-** = 1 C; **eth-** = 2 C; **prop-** = 3 C; **but-** = 4 C.\n\nThe **ending** shows the **type of compound**:\n\n- **-ane** = **alkane** (only C–C single bonds), e.g. ethane.\n- **-ene** = **alkene** (contains C=C), e.g. ethene.\n- **-ol** = **alcohol** (contains –OH), e.g. ethanol.\n\nFrom a molecular formula: a hydrocarbon with formula CnH2n+2 (e.g. C3H8) is an alkane; CnH2n (e.g. C3H6) is an alkene; a formula containing O as –OH (e.g. C2H5OH) is an alcohol.'
          },
          {
            h: 'Structural and displayed formulas up to four carbons',
            sup: true,
            body: 'A **structural formula** shows the arrangement of atoms around each carbon without drawing every bond, e.g. CH3CH2CH3 for propane.\n\nFor **alkenes** with four or more carbons, the position of the C=C bond matters, so a **number** shows which carbon the double bond starts on:\n\n- **but-1-ene**: CH2=CHCH2CH3 (double bond between C1 and C2);\n- **but-2-ene**: CH3CH=CHCH3 (double bond between C2 and C3).\n\nThese two have the same molecular formula, C4H8, but different structures. Number the chain from the end that gives the double bond the lowest number, so CH3CH2CH=CH2 is also but-1-ene.',
            table: { head: ['Name', 'Molecular formula', 'Structural formula'], rows: [['Methane', 'CH4', 'CH4'], ['Ethane', 'C2H6', 'CH3CH3'], ['Propane', 'C3H8', 'CH3CH2CH3'], ['Butane', 'C4H10', 'CH3CH2CH2CH3'], ['Ethene', 'C2H4', 'CH2=CH2'], ['Propene', 'C3H6', 'CH2=CHCH3'], ['But-1-ene', 'C4H8', 'CH2=CHCH2CH3'], ['But-2-ene', 'C4H8', 'CH3CH=CHCH3'], ['Ethanol', 'C2H6O', 'CH3CH2OH']] }
          }
        ],
        keyTerms: [
          ['Alkane', 'A saturated hydrocarbon; its name ends in -ane.'],
          ['Alkene', 'An unsaturated hydrocarbon containing a C=C double bond; its name ends in -ene.'],
          ['Alcohol', 'A compound containing the –OH functional group; its name ends in -ol.'],
          ['Structural formula', 'A formula showing the arrangement of atoms in a molecule unambiguously, e.g. CH3CH2OH.']
        ],
        worked: [
          {
            sup: true, q: 'Name the compound CH3CH=CHCH3 and give its molecular formula.',
            steps: [
              'Count carbons: 4 → stem “but-”.',
              'There is a C=C double bond → alkene → ending “-ene”.',
              'Number the chain: the double bond is between C2 and C3 from either end, so it starts at carbon 2.',
              'Count hydrogens: 3 + 1 + 1 + 3 = 8.'
            ],
            answer: 'But-2-ene, C4H8'
          }
        ],
        mistakes: [
          'Calling C3H6 “propane”. Propane is C3H8 (an alkane); C3H6 is propene.',
          'Writing “but-3-ene”. Always number from the end nearer the double bond: but-1-ene.',
          'Thinking ethanol is a hydrocarbon. It contains oxygen, so it is not.'
        ],
        examTips: [
          'Learn meth/eth/prop/but = 1/2/3/4 carbons; it unlocks every naming question.',
          'If asked for a structural formula, a molecular formula like C4H8 will not score: it does not show the arrangement.'
        ]
      },
      {
        id: 'C11.3', title: 'Fuels',
        objectives: [
          'Name the fossil fuels: coal, natural gas and petroleum',
          'Name methane as the main constituent of natural gas',
          'State that hydrocarbons are compounds that contain hydrogen and carbon only',
          'State that petroleum is a mixture of hydrocarbons',
          'Describe the separation of petroleum into useful fractions by fractional distillation',
          'Name the uses of the fractions: refinery gas for heating and cooking; gasoline/petrol for fuel in cars; naphtha as a chemical feedstock; diesel oil/gas oil for fuel in diesel engines; bitumen for making roads'
        ],
        supplement: [
          'Describe how the properties of fractions obtained from petroleum change from the bottom to the top of the fractionating column, limited to decreasing chain length and lower boiling points'
        ],
        notes: [
          {
            h: 'Fossil fuels and hydrocarbons',
            body: 'The three **fossil fuels** are **coal**, **natural gas** and **petroleum** (crude oil). They formed over millions of years from the remains of living things, so they are **non-renewable**.\n\n- **Natural gas** is mainly **methane**, CH4.\n- **Petroleum** is a **mixture of hydrocarbons**.\n- A **hydrocarbon** is a compound that contains **hydrogen and carbon only**.\n\nPetroleum is not much use as it is. It is separated into **fractions**: groups of hydrocarbons with similar chain lengths and **similar boiling points**.'
          },
          {
            h: 'Fractional distillation of petroleum',
            body: '- Petroleum is **heated** until most of it **evaporates** (vaporises).\n- The vapour enters a tall **fractionating column**, which is **hot at the bottom and cooler at the top**.\n- The vapours rise up the column. Each hydrocarbon **condenses** when it reaches a level where the temperature is **below its boiling point**.\n- Different **fractions** are collected at different heights.\n- Hydrocarbons with **low boiling points** (small molecules) rise to the **top** and leave as gases. Hydrocarbons with **high boiling points** (large molecules) condense near the **bottom**; the residue (bitumen) is removed from the bottom.\n\nThis works because the hydrocarbons have **different boiling points**.'
          },
          {
            h: 'Fractions and their uses',
            body: 'Learn the five fractions in the syllabus, from the top of the column to the bottom:',
            table: { head: ['Fraction', 'Use'], rows: [['Refinery gas', 'Gas for heating and cooking'], ['Gasoline / petrol', 'Fuel for cars'], ['Naphtha', 'Chemical feedstock (raw material for making other chemicals, e.g. plastics)'], ['Diesel oil / gas oil', 'Fuel for diesel engines'], ['Bitumen', 'Making roads']] }
          },
          {
            h: 'How fractions change up the column',
            sup: true,
            body: 'Going **from the bottom to the top** of the fractionating column, the fractions have:\n\n- **decreasing chain length** (fewer carbon atoms per molecule);\n- **lower boiling points**.\n\nThe link: shorter molecules have **weaker forces of attraction between molecules**, so less energy is needed to separate them and they boil at lower temperatures. That is why they travel higher up the column before condensing.\n\n(Other trends you may meet: up the column, fractions are also more volatile, less viscous and burn more easily.)'
          }
        ],
        keyTerms: [
          ['Fossil fuel', 'A fuel formed from the remains of living things over millions of years: coal, natural gas or petroleum.'],
          ['Petroleum', 'A mixture of hydrocarbons; also called crude oil.'],
          ['Fraction', 'A group of hydrocarbons with similar boiling points and similar chain lengths, separated from petroleum.'],
          ['Fractional distillation', 'Separating a mixture of liquids with different boiling points by evaporating it and condensing the parts at different temperatures in a fractionating column.'],
          ['Chemical feedstock', 'A raw material used to make other chemicals.']
        ],
        worked: [
          {
            q: 'Describe how petroleum is separated by fractional distillation. (4 marks)',
            steps: [
              'Petroleum is heated so it evaporates and the vapour enters the fractionating column.',
              'The column is hot at the bottom and cooler at the top.',
              'Vapours rise until they reach a level cool enough for them to condense; each fraction condenses at a different height according to its boiling point.',
              'Fractions with short chains and low boiling points (refinery gas, gasoline) leave near the top; long chains with high boiling points (bitumen) at the bottom.'
            ],
            answer: 'Heat to vaporise; vapours rise up a column with a temperature gradient; each fraction condenses at the level matching its boiling point and is collected there.'
          }
        ],
        mistakes: [
          'Saying petroleum is a compound. It is a mixture of many hydrocarbon compounds.',
          'Saying the column is hottest at the top. It is hottest at the bottom.',
          'Saying fractions are “pure substances”. Each fraction is still a mixture of hydrocarbons with similar boiling points.',
          'Mixing up uses: naphtha is a chemical feedstock, not a car fuel.'
        ],
        examTips: [
          'For the method, mention: heat/evaporate, column with temperature gradient, vapours condense at different heights, because of different boiling points.',
          'The Supplement trend is “bottom to top: decreasing chain length and lower boiling point”. State the direction clearly.'
        ]
      },
      {
        id: 'C11.4', title: 'Alkanes',
        objectives: [
          'State that the bonding in alkanes is single covalent and that alkanes are saturated hydrocarbons',
          'Describe the properties of alkanes as being generally unreactive, except in terms of combustion'
        ],
        notes: [
          {
            h: 'Structure and reactivity of alkanes',
            body: '**Alkanes** are **saturated hydrocarbons**: they contain only carbon and hydrogen, and all their bonds are **single covalent bonds** (C–C and C–H).\n\nAlkanes are **generally unreactive**. They do not react with acids, alkalis or most other chemicals, and they do not decolourise bromine water. Their one important reaction is **combustion**: they are excellent **fuels**.'
          },
          {
            h: 'Combustion of alkanes',
            body: '**Complete combustion** (plenty of oxygen) produces **carbon dioxide and water** and releases a lot of thermal energy (exothermic):\n\n- CH4 + 2O2 → CO2 + 2H2O\n- C3H8 + 5O2 → 3CO2 + 4H2O\n\n**Incomplete combustion** (limited oxygen) produces **carbon monoxide** (toxic) and/or **carbon** (soot), plus water:\n\n- 2CH4 + 3O2 → 2CO + 4H2O\n- CH4 + O2 → C + 2H2O\n\nThis is why gas boilers and heaters need good ventilation and should be serviced: a faulty heater can produce carbon monoxide, which is colourless and odourless.'
          }
        ],
        keyTerms: [
          ['Alkane', 'A saturated hydrocarbon in which all the bonds are single covalent bonds.'],
          ['Combustion', 'A reaction in which a substance burns in oxygen, releasing thermal energy.'],
          ['Saturated hydrocarbon', 'A compound of carbon and hydrogen only, with only single carbon–carbon bonds.']
        ],
        worked: [
          {
            q: 'Write a balanced equation for the complete combustion of butane, C4H10.',
            steps: [
              'Products are CO2 and H2O. Balance C: 4CO2. Balance H: 10 H → 5H2O.',
              'Oxygen atoms needed on the right: 4 × 2 + 5 × 1 = 13, which is 6½ O2.',
              'Double everything to remove the fraction.'
            ],
            answer: '2C4H10 + 13O2 → 8CO2 + 10H2O'
          }
        ],
        mistakes: [
          'Saying alkanes are unreactive “so they do not burn”. Combustion is the exception.',
          'Forgetting water as a product of combustion.'
        ],
        examTips: [
          'When asked about incomplete combustion, name the product (carbon monoxide) and its effect (toxic).'
        ]
      },
      {
        id: 'C11.5', title: 'Alkenes',
        objectives: [
          'State that the bonding in alkenes includes a double carbon–carbon covalent bond and that alkenes are unsaturated hydrocarbons',
          'Describe the test to distinguish between saturated and unsaturated hydrocarbons by their reaction with aqueous bromine'
        ],
        supplement: [
          'Describe the manufacture of alkenes and hydrogen by the cracking of larger alkane molecules using a high temperature and a catalyst',
          'Describe the properties of alkenes in terms of addition reactions with bromine, hydrogen in the presence of a nickel catalyst, and steam in the presence of an acid catalyst'
        ],
        notes: [
          {
            h: 'Alkenes and the bromine water test',
            body: '**Alkenes** are **unsaturated hydrocarbons**: their molecules contain a **carbon–carbon double bond**, C=C. Examples: ethene, C2H4; propene, C3H6.\n\nThe double bond makes alkenes **much more reactive** than alkanes.\n\n**Test for unsaturation**: shake the hydrocarbon with **aqueous bromine** (bromine water), which is **orange**.\n\n- **Alkene** (unsaturated): bromine water turns from **orange to colourless** (it is decolourised).\n- **Alkane** (saturated): bromine water **stays orange**.'
          },
          {
            h: 'Cracking',
            sup: true,
            body: 'Fractional distillation gives more long-chain hydrocarbons than are needed, and not enough short-chain ones like petrol. **Cracking** breaks **larger alkane molecules** into **smaller, more useful molecules**.\n\n- Conditions: **high temperature** and a **catalyst**.\n- Products: **alkenes** and **hydrogen**, or alkenes and shorter alkanes.\n\nExamples:\n\n- C10H22 → C8H18 + C2H4 (decane → octane + ethene)\n- C2H6 → C2H4 + H2 (ethane → ethene + hydrogen)\n\nWhy crack? To make more **petrol** (high demand), to make **alkenes** for plastics and ethanol, and to make **hydrogen**.\n\nChecking a cracking equation: the numbers of C and H atoms must be the same on both sides, and at least one product must be an alkene (to keep the H count right).'
          },
          {
            h: 'Addition reactions of alkenes',
            sup: true,
            body: 'In an **addition reaction**, the **C=C double bond opens up** and atoms add across it, making a **single product**. The product is saturated.',
            table: { head: ['Reagent', 'Conditions', 'Product from ethene', 'Equation'], rows: [['Bromine', 'Room temperature (aqueous bromine)', '1,2-dibromoethane', 'C2H4 + Br2 → C2H4Br2'], ['Hydrogen', 'Nickel catalyst (heated)', 'Ethane', 'C2H4 + H2 → C2H6'], ['Steam', 'Acid catalyst (phosphoric acid), high temperature and pressure', 'Ethanol', 'C2H4 + H2O → C2H5OH']] }
          }
        ],
        keyTerms: [
          ['Alkene', 'An unsaturated hydrocarbon containing a carbon–carbon double bond.'],
          ['Cracking', 'Breaking larger alkane molecules into smaller alkanes, alkenes and hydrogen using a high temperature and a catalyst.'],
          ['Addition reaction', 'A reaction in which atoms add across a C=C double bond to form a single product.']
        ],
        worked: [
          {
            sup: true, q: 'Dodecane, C12H26, is cracked to give octane, C8H18, and one other product, which is an alkene. Write the equation and name the alkene.',
            steps: [
              'Carbon: 12 − 8 = 4 carbons left.',
              'Hydrogen: 26 − 18 = 8 hydrogens left.',
              'C4H8 has the alkene formula (twice as many H as C), so it is butene.'
            ],
            answer: 'C12H26 → C8H18 + C4H8 (butene)'
          }
        ],
        mistakes: [
          'Saying bromine water turns “clear”. Clear means see-through; the correct word is colourless.',
          'Saying cracking uses “heat and pressure”. The syllabus conditions are high temperature and a catalyst.',
          'Forgetting the catalyst for hydrogen (nickel) or steam (acid) additions.'
        ],
        examTips: [
          'Bromine water test: give the colour BEFORE and AFTER: “orange to colourless”.',
          'Addition reactions always give one product. If you have two products, you have written a different kind of reaction.'
        ]
      },
      {
        id: 'C11.6', title: 'Alcohols',
        objectives: [
          'Describe the complete combustion of ethanol',
          'State the uses of ethanol as a solvent and as a fuel'
        ],
        notes: [
          {
            h: 'Ethanol',
            body: '**Ethanol**, C2H5OH, is an **alcohol**: it contains the **–OH** group. Its displayed formula shows two carbons joined by a single bond, five C–H bonds, one C–O bond and one O–H bond.\n\nEthanol can be made by the **addition of steam to ethene** with an acid catalyst (see C11.5).\n\n**Uses of ethanol:**\n\n- as a **solvent**: it dissolves many substances that do not dissolve in water (e.g. in perfumes, inks, hand sanitisers and medicines);\n- as a **fuel**: it burns cleanly; it is used in some cars (often mixed with petrol) and in spirit burners.'
          },
          {
            h: 'Complete combustion of ethanol',
            body: 'Like hydrocarbons, ethanol burns in plenty of oxygen to form **carbon dioxide and water**, releasing thermal energy:\n\n**C2H5OH + 3O2 → 2CO2 + 3H2O**\n\nCheck the balance: C 2 = 2; H 6 = 6; O 1 + 6 = 7 on the left, 4 + 3 = 7 on the right.\n\nEthanol burns with a clean blue flame and produces little soot, which is one reason it is used as a fuel.'
          }
        ],
        keyTerms: [
          ['Alcohol', 'An organic compound containing the –OH functional group.'],
          ['Ethanol', 'The alcohol C2H5OH, used as a solvent and as a fuel.'],
          ['Solvent', 'A substance that dissolves a solute.']
        ],
        worked: [
          {
            q: 'Write the balanced equation for the complete combustion of ethanol. (2 marks)',
            steps: [
              'Reactants: ethanol, C₂H₅OH, and oxygen. Products of complete combustion: carbon dioxide and water.',
              'Balance carbon: 2 C, so 2CO₂. Balance hydrogen: 6 H, so 3H₂O.',
              'Balance oxygen: the right has 4 + 3 = 7 O atoms; ethanol has 1, so 6 more are needed from 3O₂.'
            ],
            answer: 'C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O'
          }
        ],
        mistakes: [
          'Writing the ethanol combustion equation with 2O2 or 7/2 O2. It needs 3O2.',
          'Calling ethanol a hydrocarbon. It contains oxygen.'
        ],
        examTips: [
          'Learn the balanced equation C2H5OH + 3O2 → 2CO2 + 3H2O by heart; it is a frequent 2-mark question.'
        ]
      },
      {
        id: 'C11.7', title: 'Polymers',
        objectives: [
          'Define polymers as large molecules built up from many smaller molecules called monomers',
          'Describe the formation of poly(ethene) as an example of addition polymerisation using ethene monomers'
        ],
        supplement: [
          'Identify the repeat units in addition polymers and in condensation polymers',
          'Deduce the structure or repeat unit of an addition polymer from a given alkene and vice versa',
          'Describe the differences between addition and condensation polymerisation',
          'Describe and draw the structure of nylon, a polyamide'
        ],
        notes: [
          {
            h: 'Monomers and polymers',
            body: '**Polymers** are **large molecules built up from many smaller molecules called monomers**.\n\n**Poly(ethene)** (polythene) is made from **ethene** monomers by **addition polymerisation**:\n\n- the **C=C double bond** in each ethene molecule **opens up**;\n- the monomers **join together** in a long chain;\n- the polymer is the **only product**.\n\nn CH2=CH2 → –(CH2–CH2)n–\n\nwhere **n** is a very large number. Poly(ethene) is used for plastic bags and bottles.',
            code: '     H   H              H   H\n     |   |              |   |\n n   C = C     →     –( C – C )n–\n     |   |              |   |\n     H   H              H   H\n   ethene            poly(ethene)'
          },
          {
            h: 'Repeat units of addition polymers',
            sup: true,
            body: 'The **repeat unit** is the smallest part of the chain that repeats. For an addition polymer it has **two carbons in the main chain**, matching the two C=C carbons of the monomer, with the double bond replaced by a single bond and **bonds extending out** at each side.\n\n**From monomer to repeat unit**: draw the two C=C carbons with their groups, change C=C to C–C, and add a bond sticking out of each end (in brackets with n).\n\n**From repeat unit to monomer**: take the two main-chain carbons with their groups, remove the extending bonds and put back the C=C.',
            table: { head: ['Monomer', 'Repeat unit (structural)', 'Polymer'], rows: [['Ethene, CH2=CH2', '–CH2–CH2–', 'Poly(ethene)'], ['Propene, CH2=CHCH3', '–CH2–CH(CH3)–', 'Poly(propene)'], ['Chloroethene, CH2=CHCl', '–CH2–CHCl–', 'Poly(chloroethene), PVC'], ['Tetrafluoroethene, CF2=CF2', '–CF2–CF2–', 'PTFE']] }
          },
          {
            h: 'Addition versus condensation polymerisation',
            sup: true,
            body: 'In **condensation polymerisation**, monomers with **two reactive groups each** join together, and **a small molecule** (usually **water**) is **eliminated** each time a link forms. Often **two different monomers** are used.',
            table: { head: ['', 'Addition polymerisation', 'Condensation polymerisation'], rows: [['Monomers', 'Contain a C=C double bond (alkenes)', 'Have two functional groups each (e.g. –COOH and –NH2)'], ['Number of products', 'One: the polymer only', 'Two: the polymer and a small molecule (e.g. water)'], ['Types of monomer', 'Usually one type', 'Often two different monomers'], ['Example', 'Poly(ethene)', 'Nylon (a polyamide)']] }
          },
          {
            h: 'Nylon, a polyamide',
            sup: true,
            body: '**Nylon** is a **polyamide**, made by **condensation polymerisation** of a **dicarboxylic acid** (two –COOH groups) and a **diamine** (two –NH2 groups). Each time a –COOH reacts with an –NH2, an **amide link**, –CO–NH–, forms and a molecule of **water** is eliminated.\n\nIn the structure, the carbon chains between the groups are usually shown as **blocks** (boxes). The repeat unit contains one block from each monomer and **two amide links**:\n\n–[CO–▭–CO–NH–▭–NH]–\n\nIn a displayed version, each amide link is drawn as C=O joined to N–H: the C has a double bond to O, and the N has a single bond to H.\n\nNylon is used for clothing, ropes and fishing lines because it is strong.',
            code: '    O           O   H           H\n    ||          ||  |           |\n -- C --[===]-- C --N --[===]-- N --\n\n    (repeat unit: [===] = carbon chain from each monomer)'
          }
        ],
        keyTerms: [
          ['Polymer', 'A large molecule built up from many smaller molecules called monomers.'],
          ['Monomer', 'A small molecule that joins with many others to form a polymer.'],
          ['Addition polymerisation', 'The joining of many monomers containing C=C bonds to form a polymer as the only product.'],
          ['Condensation polymerisation', 'The joining of monomers with two functional groups to form a polymer, with a small molecule such as water eliminated.'],
          ['Repeat unit', 'The smallest section of a polymer chain that repeats to make the whole polymer.'],
          ['Polyamide', 'A condensation polymer whose monomers are joined by amide links, –CO–NH–, e.g. nylon.']
        ],
        worked: [
          {
            sup: true, q: 'Draw (describe) the repeat unit of the addition polymer made from propene, CH2=CHCH3.',
            steps: [
              'Identify the two carbons of the C=C: CH2 and CH; the CH3 group hangs off the second carbon.',
              'Change the double bond to a single bond: –CH2–CH(CH3)–.',
              'Add a bond extending from each end and put brackets with n.'
            ],
            answer: '–[CH2–CH(CH3)]n–: a two-carbon chain with H, H on the first carbon and H, CH3 on the second, and bonds extending out of the brackets.'
          }
        ],
        mistakes: [
          'Drawing the poly(ethene) repeat unit with a C=C double bond. The double bond is gone in the polymer.',
          'Putting the CH3 of poly(propene) in the main chain. It is a side group; the main chain has only two carbons per repeat unit.',
          'Saying addition polymerisation releases water. Only condensation polymerisation releases a small molecule.',
          'Forgetting the extending bonds (“continuation bonds”) on a repeat unit.'
        ],
        examTips: [
          'The difference between addition and condensation: one product versus polymer + small molecule (water).',
          'In a nylon diagram, show the amide link correctly: C=O next to N–H. That link is the main mark.'
        ]
      }
    ],
    questions: [
      { sub: 'C11.1', q: 'Which statement defines an unsaturated compound?', options: ['It contains only single carbon–carbon bonds between its carbon atoms', 'It contains hydrogen and carbon only, and no other elements', 'It contains one or more carbon–carbon bonds that are not single bonds', 'It cannot burn in air, even when heated strongly'], correct: 2, hint: 'Think of ethene.', why: 'Unsaturated compounds have at least one C=C (or triple) bond. Only single C–C bonds means saturated. “Hydrogen and carbon only” defines a hydrocarbon, which can be saturated or unsaturated.' },
      { sub: 'C11.1', q: 'Which is a general characteristic of a homologous series?', options: ['All members have the same boiling point', 'All members have the same molecular formula', 'All members have different chemical properties', 'Members show a trend in physical properties'], correct: 3, hint: 'Methane, ethane and propane are similar but not identical.', why: 'Members of a homologous series have the same general formula, similar chemical properties and a trend in physical properties (e.g. boiling point rises with chain length). They do not share one molecular formula or boiling point.', sup: true },
      { sub: 'C11.2', q: 'A compound has the formula C3H8. What type of compound is it and what is its name?', options: ['Alkene, propene', 'Alcohol, propanol', 'Alkane, butane', 'Alkane, propane'], correct: 3, hint: '3 carbons = prop-; count the hydrogens.', why: 'C3H8 has the maximum number of H for 3 C atoms, so it is saturated: an alkane, propane. Propene is C3H6, butane is C4H10, and propanol contains oxygen.' },
      { sub: 'C11.2', q: 'What is the structural formula of but-2-ene?', options: ['CH3CH=CHCH3', 'CH2=CHCH2CH3', 'CH3CH2CH2CH3', 'CH2=CHCH3'], correct: 0, hint: 'The double bond starts at carbon 2.', why: 'In but-2-ene the C=C is between carbons 2 and 3: CH3CH=CHCH3. CH2=CHCH2CH3 is but-1-ene, CH3CH2CH2CH3 is butane and CH2=CHCH3 is propene.', sup: true },
      { sub: 'C11.3', q: 'What is the main constituent of natural gas?', options: ['Ethane', 'Butane', 'Methane', 'Hydrogen'], correct: 2, hint: 'It is the simplest alkane.', why: 'Natural gas is mainly methane, CH4. Ethane and butane are present only in small amounts, and hydrogen is not a significant part.' },
      { sub: 'C11.3', q: 'Which fraction from petroleum is used to make roads?', options: ['Bitumen', 'Naphtha', 'Diesel oil', 'Refinery gas'], correct: 0, hint: 'It is the thick, sticky residue at the bottom.', why: 'Bitumen is used for road surfaces. Naphtha is a chemical feedstock, diesel oil is a fuel for diesel engines and refinery gas is used for heating and cooking.' },
      { sub: 'C11.3', q: 'In the fractionating column, how do the fractions change from the bottom to the top?', options: ['Chain length increases and boiling point increases', 'Chain length decreases and boiling point decreases', 'Chain length decreases and boiling point increases', 'Chain length increases and boiling point decreases'], correct: 1, hint: 'Small molecules rise furthest.', why: 'The top of the column is coolest, so only the hydrocarbons with the lowest boiling points, the shortest chains, get that far. So chain length and boiling point both decrease going up.', sup: true },
      { sub: 'C11.3', q: 'Why can petroleum be separated by fractional distillation?', options: ['Its hydrocarbons have different boiling points', 'Its hydrocarbons have different colours', 'Some hydrocarbons are soluble in water', 'Its hydrocarbons react with each other when heated'], correct: 0, hint: 'Distillation separates by…', why: 'Fractional distillation separates liquids by their different boiling points: each fraction condenses at a different height of the column. Colour and solubility are not used, and no reaction takes place.' },
      { sub: 'C11.4', q: 'What are the products of the incomplete combustion of methane?', options: ['Carbon dioxide and water vapour only', 'Carbon monoxide and/or carbon, and water', 'Hydrogen gas and carbon dioxide gas', 'Methanol and water vapour'], correct: 1, hint: 'Not enough oxygen to form CO2.', why: 'With limited oxygen, carbon in the fuel forms carbon monoxide or soot (carbon), and the hydrogen still forms water. Carbon dioxide and water are the products of complete combustion.' },
      { sub: 'C11.5', q: 'Bromine water is shaken with hexane and, separately, with hexene. What is observed?', options: ['Both turn colourless', 'Hexane: colourless; hexene: stays orange', 'Neither changes colour', 'Hexane: stays orange; hexene: colourless'], correct: 3, hint: 'Which one is unsaturated?', why: 'Hexene has a C=C double bond, so bromine adds across it and the orange colour disappears. Hexane is saturated, so the bromine water stays orange. Option B gets them the wrong way round.' },
      { sub: 'C11.5', q: 'What are the conditions for cracking?', options: ['Low temperature and an acid catalyst', 'High temperature and a catalyst', 'Room temperature and ultraviolet light', 'High pressure and nickel catalyst only'], correct: 1, hint: 'Cracking breaks strong C–C bonds.', why: 'Cracking uses a high temperature and a catalyst to break large alkanes into smaller alkanes, alkenes and hydrogen. A nickel catalyst is for adding hydrogen to alkenes; an acid catalyst is for adding steam.', sup: true },
      { sub: 'C11.5', q: 'Which equation shows cracking?', options: ['C2H4 + H2O → C2H5OH', 'C2H4 + Br2 → C2H4Br2', 'C8H18 → C6H14 + C2H4', 'CH4 + 2O2 → CO2 + 2H2O'], correct: 2, hint: 'A large alkane breaks into smaller molecules.', why: 'C8H18 → C6H14 + C2H4 breaks a large alkane into a smaller alkane and an alkene (C: 8 = 6 + 2; H: 18 = 14 + 4). A and B are addition reactions and D is combustion.', sup: true },
      { sub: 'C11.5', q: 'Ethene reacts with steam in the presence of an acid catalyst. What is the product?', options: ['Ethane', 'Ethanol', 'Ethanoic acid', '1,2-dibromoethane'], correct: 1, hint: 'H and OH add across the double bond.', why: 'C2H4 + H2O → C2H5OH: steam adds across the C=C to make ethanol. Ethane forms with hydrogen (nickel catalyst), and 1,2-dibromoethane with bromine.', sup: true },
      { sub: 'C11.6', q: 'Which is the balanced equation for the complete combustion of ethanol?', options: ['C2H5OH + 2O2 → 2CO2 + 3H2O', 'C2H5OH + 3O2 → 2CO2 + 2H2O', 'C2H5OH + O2 → 2CO + 3H2O', 'C2H5OH + 3O2 → 2CO2 + 3H2O'], correct: 3, hint: 'Count the oxygen in ethanol too.', why: 'C: 2 = 2; H: 6 = 6; O: 1 + 6 = 7 on the left and 4 + 3 = 7 on the right. Option A is short of oxygen, B has the wrong number of H2O, and C shows incomplete combustion.' },
      { sub: 'C11.6', q: 'Ethanol is used in perfumes. What is its role?', options: ['A fuel', 'A catalyst', 'A solvent', 'An indicator'], correct: 2, hint: 'It dissolves the scent molecules.', why: 'Ethanol dissolves substances that do not dissolve well in water, so it is used as a solvent in perfumes. It is used as a fuel elsewhere, but that is not its role in a perfume.' },
      { sub: 'C11.7', q: 'Which monomer forms the addition polymer with repeat unit –CH2–CHCl–?', options: ['CH3–CH2Cl', 'CH2=CH2', 'CHCl=CHCl', 'CH2=CHCl'], correct: 3, hint: 'Put the double bond back between the two main-chain carbons.', why: 'Taking the two main-chain carbons and restoring the C=C gives CH2=CHCl (chloroethene). CH3–CH2Cl has no double bond so cannot polymerise by addition; CHCl=CHCl has one Cl too many on the first carbon.', sup: true },
      { sub: 'C11.7', q: 'Which is a difference between addition and condensation polymerisation?', options: ['Condensation polymerisation also produces a small molecule such as water', 'Addition polymerisation always needs two different types of monomer', 'Condensation polymers are made only from alkenes with C=C bonds', 'Addition polymerisation releases a molecule of water for each link'], correct: 0, hint: 'Think about how many products each makes.', why: 'Condensation polymerisation eliminates a small molecule (usually water) each time a link forms; addition polymerisation forms only the polymer. Addition polymers come from alkenes, usually one type of monomer.', sup: true },
      { sub: 'C11.7', q: 'Which link joins the monomers in nylon?', options: ['–O–', '–CO–O–', '–CO–NH–', '–C=C–'], correct: 2, hint: 'Nylon is a polyamide.', why: 'Nylon is a polyamide, so its monomers are joined by amide links, –CO–NH–, formed when –COOH reacts with –NH2 and water is eliminated. –CO–O– is an ester link.', sup: true },
      { sub: 'C11.1', q: 'What is a hydrocarbon?', options: ['A compound of hydrogen and oxygen', 'A compound containing hydrogen and carbon only', 'Any compound containing carbon', 'A mixture of hydrogen and carbon'], correct: 1, hint: 'Hydro-carbon.', why: 'A hydrocarbon is a compound that contains hydrogen and carbon only. Ethanol contains oxygen too, so it is not a hydrocarbon.' },
      { sub: 'C11.2', q: 'A compound has a name ending in -ol. Which type of compound is it?', options: ['Alkane', 'Alkene', 'Alcohol', 'Polymer'], correct: 2, hint: 'Ethanol.', why: 'Names ending in -ol are alcohols, such as ethanol. -ane means an alkane and -ene an alkene.' },
      { sub: 'C11.3', q: 'Which fraction from petroleum is used as a chemical feedstock?', options: ['Bitumen', 'Diesel oil', 'Refinery gas', 'Naphtha'], correct: 3, hint: 'It is used to make other chemicals.', why: 'Naphtha is used as a chemical feedstock. Refinery gas is for heating and cooking, diesel oil fuels diesel engines and bitumen is used for roads.' },
      { sub: 'C11.4', q: 'Why are alkanes described as generally unreactive?', options: ['They contain only single C–C and C–H bonds and react only in combustion', 'They contain double bonds', 'They are ionic', 'They do not burn'], correct: 0, hint: 'Saturated.', why: 'Alkanes are saturated: all bonds are single covalent bonds. They are generally unreactive apart from combustion.' },
      { sub: 'C11.5', q: 'Ethene reacts with hydrogen using a nickel catalyst. What is the product?', options: ['Ethanol', 'Ethane', 'Poly(ethene)', 'Methane'], correct: 1, hint: 'An addition reaction.', why: 'Hydrogen adds across the C=C double bond to give ethane, C₂H₆. Steam (with an acid catalyst) would give ethanol.', sup: true },
      { sub: 'C11.7', q: 'What is the monomer used to make poly(ethene)?', options: ['Ethane', 'Ethanol', 'Ethene', 'Methane'], correct: 2, hint: 'It must have a C=C double bond.', why: 'Poly(ethene) is made by addition polymerisation of ethene monomers, which have a C=C double bond. Ethane is saturated and cannot polymerise this way.' },
      { sub: 'C11.1', q: 'A molecule has the displayed formula of one carbon atom joined by single lines to four hydrogen atoms. What is its molecular formula?', options: ['C₂H₆', 'C₂H₄', 'C₄H', 'CH₄'], correct: 3, hint: 'Count each type of atom.', why: 'One carbon and four hydrogens gives CH₄, methane.' },
      { sub: 'C11.1', q: 'Which compound is saturated?', options: ['Ethene, C₂H₄', 'Ethane, C₂H₆', 'Butene, C₄H₈', 'Propene, C₃H₆'], correct: 1, hint: 'Look for the one with only single carbon–carbon bonds.', why: 'Ethane has a single C–C bond, so it is saturated. The names ending in -ene show a C=C double bond.' },
      { sub: 'C11.1', q: 'What does each line between two atoms show in a displayed formula?', options: ['One electron', 'One ion', 'One covalent bond', 'A weak force between molecules'], correct: 2, hint: 'One line is one shared pair of electrons.', why: 'Each line is a covalent bond, which is a shared pair of electrons. A double line is a double bond.' },
      { sub: 'C11.1', q: 'The boiling points of the first four alkanes are −162 °C, −89 °C, −42 °C and −1 °C. What does this show?', options: ['A trend in a physical property along a homologous series', 'That the alkanes are not related', 'That larger molecules have weaker forces between them', 'That the alkanes have different chemical properties'], correct: 0, hint: 'What changes steadily from one member to the next?', why: 'In a homologous series there is a trend in physical properties. Here the boiling point rises as the molecules get larger.', sup: true },
      { sub: 'C11.2', q: 'Which name belongs to an unsaturated hydrocarbon?', options: ['Methane', 'Ethane', 'Ethanol', 'Ethene'], correct: 3, hint: 'Look at the ending of each name.', why: 'The ending -ene shows an alkene, which has a C=C double bond, so it is unsaturated.' },
      { sub: 'C11.2', q: 'A compound has two carbon atoms, and one of them is bonded to an –OH group. What is its name?', options: ['Ethane', 'Ethanol', 'Ethene', 'Methanol'], correct: 1, hint: 'Two carbons gives the start of the name. The –OH group gives the end.', why: 'Eth- means two carbon atoms and -ol shows an alcohol, so it is ethanol, C₂H₅OH.' },
      { sub: 'C11.2', q: 'What is the name of CH₃CH₂CH₃?', options: ['Propene', 'Butane', 'Propane', 'Ethane'], correct: 2, hint: 'Count the carbon atoms, then look for a double bond.', why: 'Three carbon atoms gives prop-, and only single bonds gives -ane.', sup: true },
      { sub: 'C11.2', q: 'What is the molecular formula of but-1-ene?', options: ['C₄H₈', 'C₄H₁₀', 'C₂H₄', 'C₃H₆'], correct: 0, hint: 'But- means four carbon atoms. Alkenes have twice as many hydrogen atoms as carbon atoms.', why: 'CH₂=CHCH₂CH₃ has 4 carbon atoms and 8 hydrogen atoms.', sup: true },
      { sub: 'C11.3', q: 'Which property is used to separate petroleum into fractions?', options: ['Solubility in water', 'Electrical conductivity', 'Colour', 'Boiling point'], correct: 3, hint: 'The process is called fractional distillation.', why: 'Each fraction contains hydrocarbons with a different range of boiling points, so they condense at different heights in the column.' },
      { sub: 'C11.3', q: 'Which fraction is used as the fuel for cars with petrol engines, and which is used for heating and cooking?', options: ['Diesel oil for petrol cars, naphtha for heating and cooking', 'Gasoline for cars, refinery gas for heating and cooking', 'Naphtha for cars, bitumen for heating and cooking', 'Bitumen for cars, gasoline for heating and cooking'], correct: 1, hint: 'Gasoline is another word for petrol.', why: 'Refinery gas is used for heating and cooking, gasoline (petrol) for cars, naphtha as a chemical feedstock, diesel oil for diesel engines and bitumen for roads.' },
      { sub: 'C11.4', q: 'Which statement about propane, C₃H₈, is correct?', options: ['It contains a C=C double bond', 'It contains oxygen atoms', 'It is a saturated hydrocarbon', 'It decolourises aqueous bromine'], correct: 2, hint: 'It is an alkane.', why: 'Alkanes contain only carbon and hydrogen, with only single covalent bonds.' },
      { sub: 'C11.4', q: 'What number is needed in front of O₂ to balance: C₂H₆ + ? O₂ → 2CO₂ + 3H₂O', options: ['3½', '2', '5', '7'], correct: 0, hint: 'Count the oxygen atoms on the right.', why: 'On the right there are (2 × 2) + 3 = 7 oxygen atoms, which is 3½ O₂. In whole numbers: 2C₂H₆ + 7O₂ → 4CO₂ + 6H₂O.' },
      { sub: 'C11.4', q: 'A gas heater burns with a yellow, smoky flame. What does this show?', options: ['The gas contains no carbon', 'The gas is not a hydrocarbon', 'There is too much oxygen, so carbon dioxide forms', 'There is not enough oxygen, so poisonous carbon monoxide may form'], correct: 3, hint: 'Smoke is made of carbon.', why: 'A yellow, smoky flame shows incomplete combustion. Carbon (soot) and toxic carbon monoxide can form.' },
      { sub: 'C11.4', q: 'Butane is shaken with aqueous bromine. What is seen?', options: ['The mixture turns blue', 'The mixture stays orange', 'The mixture turns colourless', 'A white precipitate forms'], correct: 1, hint: 'Is butane saturated or unsaturated?', why: 'Butane is an alkane, so it is saturated and does not react with aqueous bromine. The orange colour stays.' },
      { sub: 'C11.5', q: 'Which formula shows an alkene?', options: ['C₂H₅OH', 'CH₄', 'C₃H₆', 'C₃H₈'], correct: 2, hint: 'Which one has fewer hydrogen atoms than the alkane with the same number of carbons?', why: 'Propene, C₃H₆, has a C=C double bond. C₃H₈ and CH₄ are alkanes and C₂H₅OH is an alcohol.' },
      { sub: 'C11.5', q: 'Why is bromine added to ethene called an addition reaction?', options: ['Two molecules join to make only one product', 'Bromine takes the place of a hydrogen atom', 'A small molecule such as water is removed', 'The ethene breaks into smaller molecules'], correct: 0, hint: 'How many products are there?', why: 'C₂H₄ + Br₂ → C₂H₄Br₂. The bromine adds across the double bond, and there is only one product.', sup: true },
      { sub: 'C11.6', q: 'Ethanol burns in a spirit burner with plenty of air. What are the products?', options: ['Ethene and water', 'Carbon and hydrogen', 'Carbon monoxide and hydrogen', 'Carbon dioxide and water'], correct: 3, hint: 'This is complete combustion.', why: 'C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O. The only products of complete combustion are carbon dioxide and water.' },
      { sub: 'C11.6', q: 'Which formula represents ethanol?', options: ['CH₃OH', 'C₂H₅OH', 'C₂H₄', 'C₂H₆'], correct: 1, hint: 'It has two carbon atoms and an –OH group.', why: 'Ethanol is C₂H₅OH. C₂H₆ is ethane, C₂H₄ is ethene, and CH₃OH is methanol.' },
      { sub: 'C11.6', q: 'A marker pen has ink that does not dissolve in water. Why can ethanol remove the ink?', options: ['Ethanol burns the ink', 'Ethanol is an acid', 'Ethanol is a solvent for the ink', 'Ethanol turns the ink into a gas'], correct: 2, hint: 'What are the two main uses of ethanol?', why: 'Ethanol is used as a solvent, because it dissolves many substances that water does not.' },
      { sub: 'C11.6', q: 'Which statement compares ethanol and ethane correctly?', options: ['Both burn to form carbon dioxide and water, but only ethanol contains oxygen', 'Both contain an –OH group', 'Both are hydrocarbons', 'Only ethane can be used as a fuel'], correct: 0, hint: 'Write out the two formulas.', why: 'Ethane is C₂H₆, a hydrocarbon. Ethanol is C₂H₅OH, which contains oxygen, so it is not a hydrocarbon. Both burn.' },
      { sub: 'C11.7', q: 'What happens to the double bond when ethene forms poly(ethene)?', options: ['It breaks completely and hydrogen is lost', 'It stays the same in the polymer', 'It becomes a triple bond', 'It opens, so that each molecule can join to the next one'], correct: 3, hint: 'Is there a double bond in the repeat unit –CH₂–CH₂–?', why: 'One of the two bonds in C=C breaks and is used to join to the next molecule. The polymer chain has only single C–C bonds.' },
      { sub: 'C11.7', q: 'A small molecule is lost each time two monomers join. What type of polymerisation is this?', options: ['Cracking', 'Condensation', 'Addition', 'Combustion'], correct: 1, hint: 'Nylon is made in this way.', why: 'In condensation polymerisation a small molecule, such as water, is formed as well as the polymer. In addition polymerisation the polymer is the only product.', sup: true },
      { sub: 'C11.7', q: 'A polymer has the repeat unit –CH₂–CH(C₂H₅)–. What is the monomer?', options: ['C₂H₅OH', 'CH₂=CH₂', 'CH₂=CHC₂H₅', 'CH₃CH₂C₂H₅'], correct: 2, hint: 'Put the double bond back between the two main-chain carbon atoms.', why: 'To go from the repeat unit to the monomer, take away the end bonds and put a double bond between the two carbon atoms. This monomer is but-1-ene.', sup: true }
    ],
    written: [
      { sub: 'C11.3', q: 'Petroleum is separated by fractional distillation.\n(a) Describe how fractional distillation separates petroleum into fractions.\n(b) Name one fraction and give its use.\n(c) State how the boiling point and chain length change from the bottom to the top of the column.', marks: 6, markScheme: ['(a) Petroleum is heated / vaporised', 'Column is hotter at the bottom and cooler at the top / temperature gradient', 'Vapours rise and condense at different heights', 'Because the hydrocarbons have different boiling points', '(b) Any correct fraction and use, e.g. naphtha – chemical feedstock; bitumen – roads; refinery gas – heating and cooking; gasoline – car fuel; diesel – diesel engines', '(c) Boiling point decreases and chain length decreases going up'], sup: true },
      { sub: 'C11.5', q: 'Decane, C10H22, can be cracked.\n(a) State the conditions used for cracking.\n(b) Complete the equation: C10H22 → C8H18 + ____\n(c) Describe a test that shows the product in (b) is unsaturated, and give the result.\n(d) Give one reason why cracking is carried out.', marks: 6, markScheme: ['(a) High temperature', 'Catalyst', '(b) C2H4', '(c) Add (shake with) aqueous bromine / bromine water', 'Turns from orange to colourless', '(d) To make more petrol / to make alkenes for polymers or ethanol / to make hydrogen / larger fractions have less demand'], sup: true },
      { sub: 'C11.7', q: 'Propene, CH2=CHCH3, forms an addition polymer.\n(a) Name the polymer.\n(b) Describe the repeat unit of this polymer.\n(c) Nylon is a condensation polymer. Give two differences between the formation of nylon and the formation of the polymer from propene.', marks: 5, markScheme: ['(a) Poly(propene)', '(b) Two-carbon main chain, single C–C bond, with CH3 as a side group: –CH2–CH(CH3)–', 'Continuation bonds at each end / in brackets with n', '(c) Condensation: water (small molecule) is also produced; addition: polymer is the only product', 'Nylon is made from two different monomers / monomers with two functional groups (not C=C); propene monomer has a C=C double bond'], sup: true },
      { sub: 'C11.6', q: 'Ethanol can be used as a fuel.\n(a) Write the balanced equation for the complete combustion of ethanol.\n(b) State one other use of ethanol.\n(c) Ethanol is not a hydrocarbon. Explain why.', marks: 4, markScheme: ['(a) Correct formulas: C2H5OH, O2, CO2, H2O', 'Balanced: C2H5OH + 3O2 → 2CO2 + 3H2O', '(b) Solvent', '(c) It contains oxygen (as well as carbon and hydrogen); hydrocarbons contain carbon and hydrogen only'] },
      { sub: 'C11.5', q: 'Describe a test to distinguish between ethane and ethene, giving the result for each.', marks: 3, markScheme: ['Add / shake with (aqueous) bromine / bromine water', 'Ethene: turns from orange (brown) to colourless', 'Ethane: stays orange (no change)'] },
      { sub: 'C11.3', q: 'Explain why the fractions collected at the top of a fractionating column have lower boiling points than those collected at the bottom.', marks: 3, markScheme: ['Column is hotter at the bottom and cooler at the top', 'Fractions at the top have shorter chain lengths / smaller molecules', 'weaker forces between molecules, so lower boiling points; they rise further before condensing'], sup: true },
      { sub: 'C11.1', q: '(a) State what is meant by a saturated compound.\n(b) Describe the displayed formula of ethane, C₂H₆, and use it to explain why ethane is saturated.', marks: 3, markScheme: ['(a) All the carbon–carbon bonds are single bonds', '(b) Two carbon atoms joined by a single bond', 'Each carbon is also bonded to three hydrogen atoms / there is no double bond'], model: 'A saturated compound has molecules in which all the carbon–carbon bonds are single bonds. In ethane two carbon atoms are joined by a single bond, and each carbon is also bonded to three hydrogen atoms. There is no double bond, so it is saturated.' },
      { sub: 'C11.1', q: 'The table shows some information about the first four members of a homologous series.\n(a) Give two features of all members of a homologous series.\n(b) Predict the molecular formula and the boiling point of the fourth member.', marks: 4, markScheme: ['(a) Similar chemical properties', 'Same general formula / trend in physical properties', '(b) C₄H₉OH / C₄H₁₀O', 'A temperature from 105 to 130 °C (accept 118)'], model: 'The members have similar chemical properties and the same general formula. The fourth member is C₄H₉OH, and its boiling point should be about 118 °C, which continues the trend.', table: { head: ['Member', 'Formula', 'Boiling point / °C'], rows: [['1', 'CH₃OH', '65'], ['2', 'C₂H₅OH', '78'], ['3', 'C₃H₇OH', '97'], ['4', '?', '?']] }, sup: true },
      { sub: 'C11.2', q: '(a) Name each of these compounds: CH₄, C₂H₆, C₂H₄, C₂H₅OH.\n(b) State which one is an alcohol, and which one is an alkene.', marks: 4, markScheme: ['(a) Methane and ethane (in that order)', 'Ethene and ethanol (in that order)', '(b) Ethanol / C₂H₅OH is the alcohol', 'Ethene / C₂H₄ is the alkene'], model: 'CH₄ is methane, C₂H₆ is ethane, C₂H₄ is ethene and C₂H₅OH is ethanol. The alcohol is ethanol and the alkene is ethene.' },
      { sub: 'C11.2', q: 'But-1-ene and but-2-ene both have the molecular formula C₄H₈.\n(a) Write the structural formula of each compound.\n(b) Explain what the numbers 1 and 2 in the names show.\n(c) State the type of compound that they both are.', marks: 4, markScheme: ['(a) But-1-ene: CH₂=CHCH₂CH₃', 'But-2-ene: CH₃CH=CHCH₃', '(b) The position of the double bond (which carbon atom it starts from)', '(c) Alkenes / unsaturated hydrocarbons'], model: 'But-1-ene is CH₂=CHCH₂CH₃ and but-2-ene is CH₃CH=CHCH₃. The numbers show the position of the double bond in the chain. They are both alkenes.', sup: true },
      { sub: 'C11.4', q: 'Methane is an alkane that is used as a fuel.\n(a) Describe the bonding in a molecule of methane.\n(b) Write the balanced symbol equation for the complete combustion of methane.\n(c) State why a room with a gas fire needs a good supply of air.', marks: 4, markScheme: ['(a) Single covalent bonds (between carbon and four hydrogen atoms)', '(b) Carbon dioxide and water / CO₂ and H₂O as the products', 'Balanced: CH₄ + 2O₂ → CO₂ + 2H₂O', '(c) To prevent incomplete combustion / carbon monoxide which is toxic'], model: 'In methane there are single covalent bonds between the carbon atom and four hydrogen atoms. CH₄ + 2O₂ → CO₂ + 2H₂O. A good supply of air prevents incomplete combustion, which would make carbon monoxide, a toxic gas.' },
      { sub: 'C11.4', q: 'A student has two hydrocarbons, C₄H₁₀ and C₄H₈.\n(a) State which one is an alkane.\n(b) State one chemical property of alkanes.\n(c) Complete combustion of C₄H₁₀ gives carbon dioxide and one other product. Name it.', marks: 3, markScheme: ['(a) C₄H₁₀ / butane', '(b) Generally unreactive / they burn (in oxygen) / used as fuels', '(c) Water'], model: 'C₄H₁₀ is the alkane. Alkanes are generally unreactive, except that they burn. The other product is water.' },
      { sub: 'C11.6', q: 'A student uses a spirit burner with ethanol to heat 100 cm³ of water. The temperature of the water rises from 21 °C to 54 °C.\n(a) Calculate the temperature rise.\n(b) State the type of energy change in this reaction, and how the results show it.\n(c) Give one reason, other than cost, why ethanol is a useful fuel.', marks: 4, markScheme: ['(a) 54 − 21 = 33 °C', '(b) Exothermic', 'The temperature of the water / surroundings increases (thermal energy is transferred to it) / the water gets hotter', '(c) Burns cleanly / little soot / renewable: can be made from plants / releases a lot of energy'], model: 'The temperature rise is 54 − 21 = 33 °C. The reaction is exothermic, because the temperature of the water increases as thermal energy is transferred to it. Ethanol burns cleanly with little soot.' },
      { sub: 'C11.7', q: 'Poly(ethene) is made from ethene.\n(a) State what is meant by a monomer and by a polymer.\n(b) Name the type of polymerisation that forms poly(ethene).', marks: 3, markScheme: ['(a) Monomer: a small molecule (that joins to others)', 'Polymer: a large molecule built up from many monomers', '(b) Addition'], model: 'A monomer is a small molecule that can join to many others. A polymer is a large molecule built up from many monomers. Poly(ethene) is made by addition polymerisation.' }
    ]
  },
  {
    id: 'C12', strand: 'chem', emoji: '🔬',
    title: 'Experimental techniques and chemical analysis',
    subtitle: 'Apparatus, solutions, titrations, chromatography and Rf, separation and purity, tests for ions and gases',
    summary: 'Chemistry is a practical subject. This topic covers the apparatus you use to measure things, the vocabulary of solutions, how to carry out a titration, how to separate and purify mixtures, how to use chromatography, and the tests that identify common ions and gases.',
    subtopics: [
      {
        id: 'C12.1', title: 'Experimental design',
        objectives: [
          'Name appropriate apparatus for the measurement of time, temperature, mass and volume, including stop-watches, thermometers, balances, burettes, volumetric pipettes, measuring cylinders and gas syringes',
          'Describe a solvent, solute, solution, saturated solution, residue and filtrate'
        ],
        notes: [
          {
            h: 'Choosing apparatus',
            body: 'Choose the apparatus that measures the quantity with suitable **accuracy**.',
            table: { head: ['Quantity', 'Apparatus', 'Notes'], rows: [['Time', 'Stop-watch', 'Usually to the nearest second (0.1 s on a digital display)'], ['Temperature', 'Thermometer', 'Usually read to the nearest 0.5 °C or 1 °C'], ['Mass', 'Balance', 'Often to 0.01 g; tare (zero) the container first'], ['Volume of liquid, accurately, variable amount', 'Burette', 'Reads to 0.05 cm³; used in titrations'], ['Fixed volume of liquid, very accurately', 'Volumetric pipette', 'e.g. exactly 25.0 cm³; use a pipette filler'], ['Volume of liquid, approximately', 'Measuring cylinder', 'Less accurate; quick to use'], ['Volume of gas', 'Gas syringe', 'e.g. up to 100 cm³; or an upturned measuring cylinder over water']] }
          },
          {
            h: 'Reading scales well',
            body: '- Read a liquid volume at the **bottom of the meniscus**, with your eye **level** with it.\n- A burette reads **downwards** from 0.00 at the top, so the volume added is the **final reading minus the initial reading**.\n- Record readings to the precision of the apparatus, e.g. burette readings to **two decimal places** ending in 0 or 5 (e.g. 23.45 cm³).\n- Repeat measurements and take an average to improve reliability.'
          },
          {
            h: 'The language of solutions',
            body: '- **Solvent**: a substance that **dissolves a solute** (e.g. water).\n- **Solute**: a substance that **is dissolved in a solvent** (e.g. salt).\n- **Solution**: a **mixture of one or more solutes dissolved in a solvent**.\n- **Saturated solution**: a solution containing the **maximum concentration of a solute** dissolved in the solvent **at a specified temperature**. No more solute will dissolve at that temperature.\n- **Residue**: a **solid substance that remains after evaporation, distillation, filtration** or any similar process (e.g. sand left on filter paper).\n- **Filtrate**: a **liquid or solution that has passed through a filter**.'
          }
        ],
        keyTerms: [
          ['Solvent', 'A substance that dissolves a solute.'],
          ['Solute', 'A substance that is dissolved in a solvent.'],
          ['Solution', 'A mixture of one or more solutes dissolved in a solvent.'],
          ['Saturated solution', 'A solution containing the maximum concentration of a solute dissolved in the solvent at a specified temperature.'],
          ['Residue', 'A solid substance that remains after evaporation, distillation, filtration or any similar process.'],
          ['Filtrate', 'A liquid or solution that has passed through a filter.']
        ],
        worked: [
          { q: 'A student heats 25 cm³ of acid in a beaker and measures its temperature every minute. State the apparatus for measuring the volume, the temperature and the time, and one way to improve the volume reading. (4 marks)', steps: ['Volume of about 25 cm³ of a liquid: a measuring cylinder.', 'Temperature: a thermometer. Time: a stop-watch.', 'A volumetric pipette or a burette measures the volume more accurately than a measuring cylinder.', 'With any of them, read the scale with your eye level with the bottom of the meniscus.'], answer: 'Measuring cylinder, thermometer and stop-watch. Use a 25 cm³ volumetric pipette for a more accurate volume.' }
        ],
        mistakes: [
          'Using a measuring cylinder when a question asks for an accurate volume. Use a burette or volumetric pipette.',
          'Leaving out “at a specified temperature” in the definition of a saturated solution.',
          'Calling the solid on filter paper the filtrate. The solid is the residue; the liquid that passes through is the filtrate.'
        ],
        examTips: [
          'When naming apparatus, use the exact names: “volumetric pipette”, “burette”, “gas syringe”. “Pipette” alone may be accepted, but “tube” or “cylinder” will not.'
        ]
      },
      {
        id: 'C12.2', title: 'Acid–base titrations',
        objectives: [
          'Describe an acid–base titration to include the use of a burette, a volumetric pipette and a suitable indicator',
          'Describe how to identify the end-point of a titration using an indicator'
        ],
        notes: [
          {
            h: 'Carrying out a titration',
            body: 'A **titration** finds the exact volume of one solution that reacts with a fixed volume of another.\n\n- Rinse a **volumetric pipette** with the alkali, then use it (with a pipette filler) to transfer exactly **25.0 cm³** of alkali into a **conical flask**.\n- Add a few drops of a **suitable indicator** (e.g. methyl orange, or thymolphthalein/phenolphthalein).\n- Rinse a **burette** with the acid, fill it, and record the **initial reading**.\n- Add acid from the burette to the flask, **swirling** all the time. Add it **drop by drop** near the end-point.\n- Stop at the **end-point**, when the indicator **just changes colour permanently**. Record the **final reading**.\n- **Titre** = final reading − initial reading.\n- Do a rough titration first, then repeat accurately until you get **concordant results** (titres within 0.10 cm³ of each other), and average them.'
          },
          {
            h: 'Identifying the end-point',
            body: 'The **end-point** is the point at which the indicator changes colour, showing the acid and alkali have **exactly reacted** (neutralisation is complete).\n\n- **Methyl orange** in the alkali is **yellow**; at the end-point (acid added) it turns **orange/red**. Stop at the first permanent orange.\n- **Thymolphthalein** is **blue** in alkali and turns **colourless** at the end-point.\n- **Phenolphthalein** is **pink** in alkali and turns **colourless**.\n\nA white tile under the flask makes the colour change easier to see. Universal indicator is **not** suitable, because it changes colour gradually through many colours, so there is no sharp end-point.',
            table: { head: ['Indicator', 'Colour in alkali', 'Colour at end-point / in acid'], rows: [['Methyl orange', 'Yellow', 'Orange → red'], ['Thymolphthalein', 'Blue', 'Colourless'], ['Phenolphthalein', 'Pink', 'Colourless']] }
          }
        ],
        keyTerms: [
          ['Titration', 'A method of finding the exact volume of one solution that reacts with a measured volume of another, using a burette, a volumetric pipette and an indicator.'],
          ['End-point', 'The point in a titration at which the indicator changes colour, showing the reaction is just complete.'],
          ['Titre', 'The volume of solution added from the burette to reach the end-point.'],
          ['Concordant results', 'Titres that agree closely, usually within 0.10 cm³.']
        ],
        worked: [
          {
            q: 'A student’s burette readings are: rough titre: initial 0.00, final 24.80; run 1: initial 0.50, final 24.65; run 2: initial 1.20, final 25.40; run 3: initial 0.00, final 24.10. Calculate the mean titre using concordant results.',
            steps: [
              'Titres: rough 24.80; run 1 = 24.65 − 0.50 = 24.15; run 2 = 25.40 − 1.20 = 24.20; run 3 = 24.10 − 0.00 = 24.10.',
              'Ignore the rough titre. Runs 1, 2 and 3 are all within 0.10 cm³ of each other, so all three are concordant.',
              'Mean = (24.15 + 24.20 + 24.10) ÷ 3 = 72.45 ÷ 3 = 24.15 cm³.'
            ],
            answer: 'Mean titre = 24.15 cm³'
          }
        ],
        mistakes: [
          'Using universal indicator for a titration. It has no sharp end-point.',
          'Including the rough titre in the average.',
          'Forgetting to swirl the flask, so the colour change happens too early in one spot.'
        ],
        examTips: [
          'Name all three pieces of equipment in a method: burette, volumetric pipette, and a named indicator with its colour change.',
          'Describe the end-point as the first PERMANENT colour change.'
        ]
      },
      {
        id: 'C12.3', title: 'Chromatography',
        objectives: [
          'Describe how paper chromatography is used to separate mixtures of soluble coloured substances, using a suitable solvent',
          'Interpret simple chromatograms to identify unknown substances by comparison with known substances, and pure and impure substances'
        ],
        supplement: [
          'State and use the equation for Rf: Rf = distance travelled by substance ÷ distance travelled by solvent'
        ],
        notes: [
          {
            h: 'Running a paper chromatogram',
            body: '- Draw a **start line in pencil** about 1–2 cm from the bottom of the chromatography paper. (Pencil does not dissolve in the solvent; ink would run.)\n- Put a small, concentrated **spot** of each sample on the line.\n- Stand the paper in a beaker containing a **suitable solvent** (e.g. water or ethanol). The **solvent level must be below the start line**, otherwise the spots dissolve into the solvent in the beaker.\n- Put a lid on the beaker to stop the solvent evaporating.\n- The solvent rises up the paper. Each substance moves at a **different rate** depending on how soluble it is in the solvent and how strongly it sticks to the paper, so the substances **separate**.\n- Remove the paper before the solvent reaches the top, and **mark the solvent front** in pencil.'
          },
          {
            h: 'Reading a chromatogram',
            body: '- A **pure substance** gives **one spot**.\n- An **impure substance** (a mixture) gives **two or more spots**.\n- An **unknown substance** is identified by comparing it with **known substances** run on the same paper: spots at the **same height** (same distance from the start line) show the same substance.\n- A spot that stays on the start line is insoluble in that solvent; you may need to try a different solvent.'
          },
          {
            h: 'Rf values',
            sup: true,
            body: 'The **Rf value** (retention factor) describes how far a substance travels compared with the solvent:\n\n**Rf = distance travelled by substance ÷ distance travelled by solvent**\n\nBoth distances are measured **from the start line**: to the **centre** of the spot and to the **solvent front**.\n\n- Rf has **no units** and is always **between 0 and 1**.\n- A particular substance has the **same Rf value** in the same solvent and conditions, so Rf values can identify substances by comparing with a data table.'
          }
        ],
        keyTerms: [
          ['Chromatography', 'A method for separating and identifying the components of a mixture of soluble substances using a solvent moving through paper.'],
          ['Chromatogram', 'The paper showing the separated spots after chromatography.'],
          ['Solvent front', 'The furthest point reached by the solvent on the chromatography paper.'],
          ['Rf value', 'Distance travelled by a substance divided by distance travelled by the solvent, both measured from the start line.']
        ],
        worked: [
          {
            sup: true, q: 'In a chromatogram, the solvent front is 8.0 cm above the start line. A red dye has travelled 6.0 cm and a blue dye 2.0 cm. Calculate the Rf value of each dye.',
            steps: [
              'Rf (red) = 6.0 ÷ 8.0 = 0.75.',
              'Rf (blue) = 2.0 ÷ 8.0 = 0.25.',
              'Both values are between 0 and 1 and have no units.'
            ],
            answer: 'Red: Rf = 0.75; blue: Rf = 0.25'
          }
        ],
        mistakes: [
          'Drawing the start line in ink. Ink dissolves and runs with the solvent.',
          'Putting the start line below the solvent level.',
          'Measuring distances from the bottom of the paper instead of the start line.',
          'Calculating Rf upside down (solvent ÷ substance), giving a value above 1.'
        ],
        examTips: [
          'Give the reason for each method detail: pencil (insoluble), solvent below line (spots would dissolve in the beaker), lid (prevents evaporation).',
          'If an Rf answer is bigger than 1, you have divided the wrong way.'
        ]
      },
      {
        id: 'C12.4', title: 'Separation and purification',
        objectives: [
          'Describe and explain methods of separation and purification using a suitable solvent, filtration, crystallisation, simple distillation and fractional distillation',
          'Suggest suitable separation and purification techniques, given information about the substances involved',
          'Identify substances and assess their purity from melting point and boiling point information'
        ],
        notes: [
          {
            h: 'The main separation methods',
            body: 'Choose a method based on the **properties** of the substances in the mixture.',
            table: { head: ['Method', 'Separates', 'How it works', 'Example'], rows: [['Using a suitable solvent', 'A soluble solid from an insoluble one', 'Add a solvent that dissolves only one substance, then filter', 'Salt from sand (water); sulfur is soluble in some organic solvents'], ['Filtration', 'An insoluble solid from a liquid', 'Solid stays on filter paper (residue); liquid passes through (filtrate)', 'Sand from salt solution'], ['Crystallisation', 'A dissolved solid from its solution', 'Heat to evaporate some solvent until saturated, then cool; crystals form', 'Copper(II) sulfate crystals from its solution'], ['Simple distillation', 'A solvent from a solution', 'Solvent boils, vapour is condensed and collected; solute stays behind', 'Pure water from sea water'], ['Fractional distillation', 'Miscible liquids with different boiling points', 'Column gives a temperature gradient; liquid with lowest boiling point distils first', 'Ethanol from water; petroleum fractions']] }
          },
          {
            h: 'Distillation in more detail',
            body: '**Simple distillation**: the solution is heated in a flask. The **solvent boils** and its vapour passes into a **condenser** (cooled by cold water flowing in at the bottom and out at the top), where it **condenses** back to a liquid, the **distillate**. The solute remains in the flask. The thermometer bulb is placed at the side arm to measure the temperature of the vapour.\n\n**Fractional distillation**: a **fractionating column** (packed with glass beads) sits on top of the flask. Vapours repeatedly condense and re-evaporate in the column. The liquid with the **lowest boiling point** reaches the top first and distils over while the thermometer reads its boiling point. When the temperature rises, the next liquid is distilling.\n\nExample: ethanol (bp 78 °C) and water (bp 100 °C). Ethanol distils first at about 78 °C.'
          },
          {
            h: 'Suggesting a method',
            body: 'Ask these questions:\n\n- Is one component an **insoluble solid** in a liquid? → **Filtration**.\n- Do you want a **dissolved solid** back? → **Crystallisation** (or evaporation).\n- Do you want the **liquid (solvent)** back from a solution? → **Simple distillation**.\n- Are there **two or more liquids that mix**, with different boiling points? → **Fractional distillation**.\n- Are there **two solids**, one soluble in a solvent and one not? → Add the **suitable solvent**, stir, **filter**, then crystallise the filtrate.\n- Is it a mixture of **coloured soluble substances** in small amounts? → **Chromatography**.\n\nMulti-step example: to get pure salt from rock salt (salt + sand): add water and stir (salt dissolves), filter (sand is the residue), then crystallise the filtrate.'
          },
          {
            h: 'Purity from melting and boiling points',
            body: 'A **pure substance** has a **sharp (fixed) melting point and boiling point** that match the data-book values. These values can be used to **identify** it.\n\nAn **impure substance**:\n\n- **melts at a lower temperature** and **over a range** of temperatures;\n- **boils at a higher temperature** and over a range.\n\nExample: a sample melts between 128 °C and 132 °C. The data book says the pure substance melts at 135 °C. The sample is **impure**: it melts below 135 °C and over a range.\n\nPurity matters for **food and drugs (medicines)**, where impurities could be harmful.'
          }
        ],
        keyTerms: [
          ['Filtration', 'Separating an insoluble solid from a liquid using filter paper.'],
          ['Crystallisation', 'Obtaining crystals of a solute by evaporating some of the solvent to make a saturated solution and then cooling it.'],
          ['Simple distillation', 'Separating a solvent from a solution by boiling the solvent and condensing the vapour.'],
          ['Fractional distillation', 'Separating miscible liquids with different boiling points using a fractionating column.'],
          ['Pure substance', 'A single substance with nothing else mixed in; it has a sharp melting point and boiling point.']
        ],
        worked: [
          {
            q: 'Suggest how to obtain dry sand and dry salt from a mixture of the two. (4 marks)',
            steps: [
              'Use the difference in solubility: salt dissolves in water, sand does not.',
              'Add water and stir to dissolve the salt. Filter: sand stays on the filter paper (residue), salt solution passes through (filtrate).',
              'Wash the sand with a little water and dry it.',
              'Heat the filtrate to evaporate some water, leave to crystallise, then filter off the crystals and dry them.'
            ],
            answer: 'Dissolve, filter (sand is the residue), wash and dry the sand, then crystallise the salt from the filtrate.'
          }
        ],
        mistakes: [
          'Using filtration to separate salt from salt solution. Dissolved substances pass through filter paper.',
          'Saying impurities raise the melting point. They lower it (and raise the boiling point).',
          'Evaporating to dryness when the question asks for crystals.'
        ],
        examTips: [
          'Always give a reason for the method based on a property, e.g. “fractional distillation, because the liquids have different boiling points”.',
          'For purity, use both ideas: value compared with the data-book value AND sharp versus range.'
        ]
      },
      {
        id: 'C12.5', title: 'Identification of ions and gases',
        objectives: [
          'Describe tests to identify the anions: carbonate (dilute acid, then test for carbon dioxide); chloride, bromide and iodide (acidify with dilute nitric acid, then add aqueous silver nitrate); nitrate (reduction with aluminium foil and aqueous sodium hydroxide, then test for ammonia); sulfate (acidify with dilute nitric acid, then add aqueous barium nitrate)',
          'Describe tests using aqueous sodium hydroxide and aqueous ammonia to identify the aqueous cations ammonium, calcium, copper(II), iron(II), iron(III) and zinc (formulas of complex ions are not required)',
          'Describe tests to identify the gases ammonia (damp red litmus), carbon dioxide (limewater), chlorine (damp litmus paper), hydrogen (lighted splint) and oxygen (glowing splint)',
          'Describe the use of a flame test to identify the cations lithium, sodium, potassium and copper(II)'
        ],
        notes: [
          {
            h: 'Tests for anions',
            body: 'Acidifying with dilute nitric acid first removes carbonate ions, which would otherwise also give a precipitate and a false positive.',
            table: { head: ['Anion', 'Test', 'Positive result'], rows: [['Carbonate, CO3²⁻', 'Add dilute acid; bubble the gas through limewater', 'Effervescence; carbon dioxide turns limewater milky'], ['Chloride, Cl⁻', 'Acidify with dilute nitric acid, then add aqueous silver nitrate', 'White precipitate (AgCl)'], ['Bromide, Br⁻', 'Acidify with dilute nitric acid, then add aqueous silver nitrate', 'Cream precipitate (AgBr)'], ['Iodide, I⁻', 'Acidify with dilute nitric acid, then add aqueous silver nitrate', 'Yellow precipitate (AgI)'], ['Nitrate, NO3⁻', 'Add aqueous sodium hydroxide and aluminium foil; warm', 'Ammonia gas given off; turns damp red litmus paper blue'], ['Sulfate, SO4²⁻', 'Acidify with dilute nitric acid, then add aqueous barium nitrate', 'White precipitate (BaSO4)']] }
          },
          {
            h: 'Tests for cations with NaOH(aq) and NH3(aq)',
            body: 'Add a few drops of the alkali, then **excess**. Note the colour of any precipitate and whether it **dissolves in excess**.',
            table: { head: ['Cation', 'Aqueous sodium hydroxide', 'Aqueous ammonia'], rows: [['Ammonium, NH4⁺', 'Ammonia produced on warming (turns damp red litmus blue)', '—'], ['Calcium, Ca²⁺', 'White precipitate, insoluble in excess', 'No precipitate or very slight white precipitate'], ['Copper(II), Cu²⁺', 'Light blue precipitate, insoluble in excess', 'Light blue precipitate, soluble in excess, giving a dark blue solution'], ['Iron(II), Fe²⁺', 'Green precipitate, insoluble in excess', 'Green precipitate, insoluble in excess'], ['Iron(III), Fe³⁺', 'Red-brown precipitate, insoluble in excess', 'Red-brown precipitate, insoluble in excess'], ['Zinc, Zn²⁺', 'White precipitate, soluble in excess, giving a colourless solution', 'White precipitate, soluble in excess, giving a colourless solution']] }
          },
          {
            h: 'Telling the white precipitates apart',
            body: 'Calcium and zinc both give a **white precipitate** with a little sodium hydroxide. To tell them apart:\n\n- add **excess sodium hydroxide**: the **zinc** precipitate **dissolves** (colourless solution); the **calcium** precipitate does **not**;\n- or use **aqueous ammonia**: zinc gives a white precipitate that dissolves in excess; calcium gives **no precipitate** (or only a very slight one).\n\nIron(II) precipitate (green) slowly turns red-brown at the surface on standing in air, because iron(II) is oxidised to iron(III).'
          },
          {
            h: 'Tests for gases',
            table: { head: ['Gas', 'Test', 'Positive result'], rows: [['Ammonia, NH3', 'Damp red litmus paper', 'Turns blue'], ['Carbon dioxide, CO2', 'Bubble through limewater', 'Limewater turns milky (cloudy white)'], ['Chlorine, Cl2', 'Damp litmus paper', 'Bleached (turns white); blue litmus may turn red first'], ['Hydrogen, H2', 'Lighted splint', 'Squeaky pop'], ['Oxygen, O2', 'Glowing splint', 'Relights']] },
            body: 'Remember: a **lighted** splint for hydrogen, a **glowing** splint for oxygen. Litmus paper for gases must be **damp**, because the gas has to dissolve to act on the indicator.'
          },
          {
            h: 'Flame tests',
            body: 'Dip a clean nichrome or platinum wire loop (cleaned in concentrated hydrochloric acid) into the solid, and hold it in a **hot, blue Bunsen flame**. Note the colour.',
            table: { head: ['Cation', 'Flame colour'], rows: [['Lithium, Li⁺', 'Red'], ['Sodium, Na⁺', 'Yellow'], ['Potassium, K⁺', 'Lilac'], ['Copper(II), Cu²⁺', 'Blue-green']] }
          }
        ],
        keyTerms: [
          ['Precipitate', 'An insoluble solid formed when two solutions are mixed.'],
          ['Anion', 'A negative ion, e.g. Cl⁻, SO4²⁻.'],
          ['Cation', 'A positive ion, e.g. Cu²⁺, NH4⁺.'],
          ['Flame test', 'A test in which a sample is held in a flame; the colour produced identifies certain metal ions.']
        ],
        worked: [
          {
            q: 'A white solid X gives a lilac flame. A solution of X, acidified with dilute nitric acid, gives a cream precipitate with aqueous silver nitrate. Identify X.',
            steps: [
              'Lilac flame → potassium ion, K⁺.',
              'Cream precipitate with acidified silver nitrate → bromide ion, Br⁻.',
              'Combine the cation and anion.'
            ],
            answer: 'X is potassium bromide, KBr.'
          },
          {
            q: 'A solution gives a white precipitate with a few drops of aqueous ammonia, and the precipitate dissolves in excess ammonia to give a colourless solution. Acidified barium nitrate gives a white precipitate. Identify the compound.',
            steps: [
              'White precipitate with ammonia that dissolves in excess → zinc ion, Zn²⁺ (calcium gives little or no precipitate with ammonia).',
              'White precipitate with acidified barium nitrate → sulfate ion, SO4²⁻.'
            ],
            answer: 'Zinc sulfate, ZnSO4'
          }
        ],
        mistakes: [
          'Saying “clear” for colourless. Clear means transparent; a blue solution is clear too.',
          'Using hydrochloric acid to acidify before the silver nitrate test. It adds chloride ions and gives a false white precipitate. Use nitric acid.',
          'Using dry litmus paper for gases. It must be damp.',
          'Mixing up glowing splint (oxygen, relights) and lighted splint (hydrogen, pops).'
        ],
        examTips: [
          'For cation tests, give the colour of the precipitate AND what happens in excess.',
          'Write the test, then the result. “Limewater” without “turns milky” scores nothing.',
          'In identification questions, name both ions and then the compound.'
        ]
      }
    ],
    questions: [
      { sub: 'C12.1', q: 'Which apparatus should be used to measure exactly 25.0 cm³ of a solution into a conical flask?', options: ['A beaker', 'A measuring cylinder', 'A gas syringe', 'A volumetric pipette'], correct: 3, hint: 'It delivers one fixed volume very accurately.', why: 'A volumetric pipette measures a fixed volume (e.g. 25.0 cm³) very accurately. A measuring cylinder is much less accurate, a beaker is only roughly marked, and a gas syringe measures gas volumes.' },
      { sub: 'C12.1', q: 'Sand and salt solution are filtered. What is the filtrate?', options: ['Sand', 'Salt solution', 'Pure water', 'Salt crystals'], correct: 1, hint: 'The filtrate is what passes through the filter paper.', why: 'Dissolved salt passes through the filter paper with the water, so the filtrate is salt solution. Sand is the residue. Pure water would need distillation.' },
      { sub: 'C12.2', q: 'Why is universal indicator not used in titrations?', options: ['It does not work in acids, so it cannot show the end-point', 'It changes colour gradually, so there is no sharp end-point', 'It reacts with the acid and changes the volume needed', 'It is too expensive to use for every titration'], correct: 1, hint: 'Think about how many colours it has.', why: 'Universal indicator passes through many colours as the pH changes, so you cannot see one sharp colour change at the end-point. Methyl orange or thymolphthalein change sharply.' },
      { sub: 'C12.2', q: 'Methyl orange is added to sodium hydroxide solution in a flask, and acid is added from a burette. What is the colour change at the end-point?', options: ['Yellow to orange/red', 'Red to yellow', 'Pink to colourless', 'Blue to colourless'], correct: 0, hint: 'Methyl orange starts in alkali here.', why: 'Methyl orange is yellow in alkali and turns orange (then red) when the acid is in slight excess. Pink to colourless is phenolphthalein; blue to colourless is thymolphthalein.' },
      { sub: 'C12.3', q: 'Why is the start line of a chromatogram drawn in pencil?', options: ['Pencil is easier to see on the paper than ink', 'Pencil (graphite) helps the solvent rise up the paper', 'Pencil (graphite) does not dissolve in the solvent', 'Pencil reacts with the dyes so they show up clearly'], correct: 2, hint: 'What would ink do?', why: 'Graphite is insoluble in the solvent, so the line stays put. Ink contains dyes that would dissolve and separate, confusing the chromatogram.' },
      { sub: 'C12.3', q: 'In a chromatogram, the solvent front is 12.0 cm from the start line and a spot is 3.0 cm from the start line. What is the Rf value?', options: ['4.0', '0.25', '0.30', '9.0'], correct: 1, hint: 'Rf = substance ÷ solvent.', why: 'Rf = 3.0 ÷ 12.0 = 0.25. 4.0 is the calculation upside down (Rf can never be above 1). 9.0 is the difference between the distances.', sup: true },
      { sub: 'C12.3', q: 'A food colouring gives three spots on a chromatogram. What does this show?', options: ['It is a pure substance', 'It contains at least three substances', 'It contains exactly one dye and two impurities that are insoluble', 'It is insoluble in the solvent'], correct: 1, hint: 'One spot = one substance.', why: 'Each spot is a different soluble substance, so the colouring is a mixture of at least three substances (some could share a spot or stay unseen). A pure substance gives one spot, and insoluble substances would stay on the start line.' },
      { sub: 'C12.4', q: 'Which method separates ethanol (bp 78 °C) from water (bp 100 °C)?', options: ['Filtration through filter paper', 'Evaporation and crystallisation', 'Paper chromatography', 'Fractional distillation'], correct: 3, hint: 'Two liquids that mix, with different boiling points.', why: 'Ethanol and water are miscible liquids with different boiling points, so fractional distillation separates them; ethanol distils first. Filtration and crystallisation are for solids.' },
      { sub: 'C12.4', q: 'A sample of a solid melts between 112 °C and 116 °C. The pure substance melts at 122 °C. What can you conclude?', options: ['The sample is pure', 'The sample is impure', 'The sample is a different, pure substance', 'The sample is a liquid at room temperature'], correct: 1, hint: 'Look at both the value and whether it melts sharply.', why: 'The sample melts below the pure value and over a range, which shows it is impure. A pure sample would melt sharply at 122 °C.' },
      { sub: 'C12.4', q: 'How can pure water be obtained from sea water?', options: ['Filtration', 'Crystallisation', 'Simple distillation', 'Chromatography'], correct: 2, hint: 'You want to keep the solvent, not the solute.', why: 'In simple distillation the water boils off and is condensed and collected; the salt stays behind. Filtration cannot remove dissolved salt, and crystallisation keeps the salt and loses the water.' },
      { sub: 'C12.5', q: 'A solution gives a light blue precipitate with aqueous ammonia, which dissolves in excess to form a dark blue solution. Which cation is present?', options: ['Iron(II)', 'Zinc', 'Copper(II)', 'Calcium'], correct: 2, hint: 'Only one cation gives a dark blue solution.', why: 'Copper(II) gives a light blue precipitate that dissolves in excess aqueous ammonia to give a dark blue solution. Iron(II) gives a green precipitate; zinc gives a white precipitate; calcium gives little or no precipitate.' },
      { sub: 'C12.5', q: 'Which test result shows the presence of sulfate ions?', options: ['White precipitate with acidified aqueous barium nitrate', 'White precipitate with acidified aqueous silver nitrate', 'Effervescence with dilute acid', 'Ammonia given off with sodium hydroxide and aluminium'], correct: 0, hint: 'The test reagent contains barium.', why: 'Sulfate gives a white precipitate of barium sulfate with acidified barium nitrate. B is chloride, C is carbonate and D is nitrate.' },
      { sub: 'C12.5', q: 'Which ion gives a red-brown precipitate with aqueous sodium hydroxide that does not dissolve in excess?', options: ['Iron(II)', 'Copper(II)', 'Zinc', 'Iron(III)'], correct: 3, hint: 'Think of the colour of rust.', why: 'Iron(III) gives a red-brown precipitate, insoluble in excess. Iron(II) gives green, copper(II) light blue, and zinc white (soluble in excess).' },
      { sub: 'C12.5', q: 'A gas relights a glowing splint. What is the gas?', options: ['Hydrogen', 'Carbon dioxide', 'Oxygen', 'Ammonia'], correct: 2, hint: 'This gas is needed for burning.', why: 'Oxygen relights a glowing splint. Hydrogen gives a squeaky pop with a lighted splint; carbon dioxide turns limewater milky; ammonia turns damp red litmus blue.' },
      { sub: 'C12.5', q: 'A solid gives a yellow flame and, after acidifying with dilute nitric acid, a yellow precipitate with aqueous silver nitrate. What is the solid?', options: ['Sodium iodide', 'Potassium iodide', 'Sodium chloride', 'Lithium bromide'], correct: 0, hint: 'Two clues: the flame colour and the precipitate colour.', why: 'A yellow flame shows sodium ions; a yellow precipitate with acidified silver nitrate shows iodide ions. So the solid is sodium iodide. Potassium gives a lilac flame, chloride a white precipitate and lithium a red flame.' },
      { sub: 'C12.5', q: 'Why is a solution acidified with dilute nitric acid, rather than hydrochloric acid, before adding silver nitrate in the halide test?', options: ['Nitric acid makes the precipitate bigger and much easier to see', 'Hydrochloric acid would add chloride ions, giving a false white precipitate', 'Hydrochloric acid reacts with the halide ions and removes them from the solution', 'Nitric acid changes the colour of the precipitate so it is easier to identify'], correct: 1, hint: 'What ion does hydrochloric acid contain?', why: 'HCl contains Cl⁻ ions, which would give a white silver chloride precipitate even if the sample had no chloride. Nitric acid removes carbonate ions without adding halide ions.' },
      { sub: 'C12.1', q: 'Which apparatus measures the volume of gas given off in a reaction most accurately?', options: ['Beaker', 'Gas syringe', 'Conical flask', 'Test tube'], correct: 1, hint: 'It has a scale and a plunger.', why: 'A gas syringe collects and measures the volume of a gas directly. Beakers and flasks have only rough scales.' },
      { sub: 'C12.1', q: 'What is a saturated solution?', options: ['A solution with no solute', 'A solution that contains water only', 'A solution containing the maximum amount of solute that can dissolve at that temperature', 'A solution that conducts electricity'], correct: 2, hint: 'No more will dissolve.', why: 'A saturated solution contains the maximum concentration of solute dissolved in the solvent at that temperature.' },
      { sub: 'C12.3', q: 'On a chromatogram, a spot from an unknown dye matches a known dye. What does this show?', options: ['The unknown dye contains the known dye', 'The unknown dye is impure', 'The solvent is wrong', 'The dyes are insoluble'], correct: 0, hint: 'Same distance travelled.', why: 'Spots that travel the same distance in the same solvent (same Rf) are likely to be the same substance.' },
      { sub: 'C12.4', q: 'Which method obtains salt crystals from salt solution?', options: ['Filtration', 'Chromatography', 'Fractional distillation', 'Crystallisation'], correct: 3, hint: 'Evaporate some water, then cool.', why: 'Heating to evaporate some water and then leaving the solution to cool forms crystals: crystallisation. Filtration separates insoluble solids.' },
      { sub: 'C12.5', q: 'Which gas turns damp red litmus paper blue?', options: ['Chlorine', 'Ammonia', 'Carbon dioxide', 'Hydrogen'], correct: 1, hint: 'It is alkaline.', why: 'Ammonia is alkaline and turns damp red litmus blue. Chlorine bleaches damp litmus.' },
      { sub: 'C12.5', q: 'Which ion gives a lilac flame colour?', options: ['Lithium', 'Sodium', 'Copper(II)', 'Potassium'], correct: 3, hint: 'Not red, yellow or blue-green.', why: 'Potassium gives a lilac flame, lithium red, sodium yellow and copper(II) blue-green.' },
      { sub: 'C12.1', q: 'Salt is stirred into water until no more dissolves and some solid is left at the bottom. What are the liquid and the salt called?', options: ['The liquid is a saturated solution and the salt is the solute', 'The liquid is a filtrate and the salt is the residue', 'The liquid is the residue and the salt is the solvent', 'The liquid is the solvent and the salt is the filtrate'], correct: 0, hint: 'No more will dissolve.', why: 'A saturated solution contains the maximum amount of dissolved solute at that temperature. Salt is the solute and water is the solvent.' },
      { sub: 'C12.1', q: 'A student needs about 50 cm³ of water, and the volume does not have to be accurate. Which is the most suitable apparatus?', options: ['Balance', 'Volumetric pipette', 'Gas syringe', 'Measuring cylinder'], correct: 3, hint: 'It is quick to use and has a scale.', why: 'A measuring cylinder is quick and good enough here. A pipette measures only one fixed volume, very accurately.' },
      { sub: 'C12.1', q: 'A muddy mixture is poured through filter paper. What is the mud left on the paper called?', options: ['Solvent', 'Residue', 'Filtrate', 'Solute'], correct: 1, hint: 'The liquid that passes through has a different name.', why: 'The residue is the solid left on the filter paper. The filtrate is the liquid that passes through.' },
      { sub: 'C12.2', q: 'Which piece of apparatus is used to add the acid a little at a time in a titration?', options: ['Volumetric pipette', 'Gas syringe', 'Burette', 'Measuring cylinder'], correct: 2, hint: 'It has a tap at the bottom.', why: 'A burette has a tap and a scale, so acid can be added drop by drop and the volume read. The pipette measures the fixed volume of alkali.' },
      { sub: 'C12.2', q: 'Why is a white tile put under the conical flask?', options: ['To make the colour change of the indicator easier to see', 'To keep the flask cool', 'To make the reaction faster', 'To stop the acid spilling'], correct: 0, hint: 'What are you watching for at the end-point?', why: 'The indicator changes colour at the end-point. The change is easier to see against a white background.' },
      { sub: 'C12.2', q: 'A burette reads 1.20 cm³ at the start of a titration and 25.70 cm³ at the end. What volume was added?', options: ['24.40 cm³', '24.50 cm³', '25.70 cm³', '26.90 cm³'], correct: 1, hint: 'Subtract the first reading from the last.', why: 'Volume added = 25.70 − 1.20 = 24.50 cm³.' },
      { sub: 'C12.2', q: 'The volumes added in four titrations are 25.40, 24.60, 24.50 and 24.55 cm³. The first one was a rough titration. What is the best value for the mean?', options: ['24.50 cm³', '24.55 cm³', '24.76 cm³', '25.40 cm³'], correct: 1, hint: 'Leave out the rough value.', why: 'The rough value is not used. (24.60 + 24.50 + 24.55) ÷ 3 = 73.65 ÷ 3 = 24.55 cm³.' },
      { sub: 'C12.2', q: 'Why should the acid be added drop by drop near the end of a titration?', options: ['So that the flask does not get hot', 'So that the indicator does not run out', 'So that the acid does not evaporate', 'So that the end-point is not passed'], correct: 3, hint: 'One extra drop can change the colour.', why: 'Near the end-point one drop can be enough to change the colour, so adding slowly gives an accurate volume.' },
      { sub: 'C12.3', q: 'In paper chromatography, why must the start line be above the level of the solvent?', options: ['So that the spots change colour', 'So that the spots do not dissolve into the solvent in the beaker', 'So that the paper stays dry', 'So that the solvent evaporates faster'], correct: 1, hint: 'What would happen to a spot under the solvent?', why: 'If the spots were under the solvent, they would wash off into it and would not travel up the paper.' },
      { sub: 'C12.3', q: 'A spot of ink is put on the start line. On the finished chromatogram there is only one spot, halfway up the paper. What does this suggest?', options: ['The ink is a mixture of dyes', 'The solvent did not move up the paper', 'The ink contains a single dye', 'The ink does not dissolve in the solvent'], correct: 2, hint: 'How many spots does a mixture give?', why: 'A pure substance gives one spot. A mixture gives more than one, if its parts travel different distances.' },
      { sub: 'C12.3', q: 'A dye has an Rf value of 0.60. The solvent front moves 9.0 cm from the start line. How far does the dye move?', options: ['0.067 cm', '5.4 cm', '8.4 cm', '15 cm'], correct: 1, hint: 'Rearrange: distance moved by dye = Rf × ?', why: 'Distance = 0.60 × 9.0 = 5.4 cm.', sup: true },
      { sub: 'C12.4', q: 'How can sand be separated from a mixture of sand and water?', options: ['Filtration', 'Crystallisation', 'Fractional distillation', 'Chromatography'], correct: 0, hint: 'Does sand dissolve in water?', why: 'Sand is insoluble, so it stays on the filter paper as the residue while the water passes through.' },
      { sub: 'C12.4', q: 'Substance T melts sharply at 80 °C. A second sample of T melts from 74 °C to 78 °C. What does this show about the second sample?', options: ['It is a different element', 'It is pure', 'It contains more water than T', 'It is impure'], correct: 3, hint: 'Pure substances have a sharp melting point.', why: 'Impurities lower the melting point and make the substance melt over a range of temperatures.' },
      { sub: 'C12.4', q: 'Four liquids boil at 65 °C, 78 °C, 97 °C and 118 °C. They mix completely. Which method separates them, and which one is collected first?', options: ['Fractional distillation; the one that boils at 118 °C', 'Fractional distillation; the one that boils at 65 °C', 'Crystallisation; the one that boils at 118 °C', 'Filtration; the one that boils at 65 °C'], correct: 1, hint: 'Which liquid turns to vapour most easily?', why: 'Fractional distillation separates liquids with different boiling points. The liquid with the lowest boiling point is collected first.' }
    ],
    written: [
      { sub: 'C12.4', q: 'A student has a mixture of sand and copper(II) sulfate crystals. Describe how to obtain a pure, dry sample of copper(II) sulfate crystals from the mixture.', marks: 5, markScheme: ['Add water and stir (warm) to dissolve the copper(II) sulfate', 'Filter to remove the sand (residue)', 'Heat the filtrate to evaporate some water until saturated / crystals form on a glass rod', 'Leave to cool so crystals form', 'Filter off / pat dry the crystals between filter papers'] },
      { sub: 'C12.3', q: 'A student uses paper chromatography to find out whether an orange drink contains dyes E110 and E102.\n(a) Describe how the chromatogram should be set up.\n(b) The drink gives two spots at the same heights as E110 and E102. What does this show?\n(c) The solvent front is 9.0 cm from the start line and the E102 spot is 5.4 cm from the start line. Calculate its Rf value.', marks: 6, markScheme: ['(a) Pencil start line near the bottom of the paper', 'Spots of the drink and of each known dye on the start line', 'Solvent level below the start line', '(beaker covered) Leave until the solvent has nearly reached the top / mark the solvent front', '(b) The drink contains both E110 and E102 (two substances / not pure)', '(c) 5.4 ÷ 9.0 = 0.60'], sup: true },
      { sub: 'C12.5', q: 'Solution Y contains one cation and one anion.\nTest 1: aqueous sodium hydroxide gives a green precipitate, insoluble in excess.\nTest 2: after acidifying with dilute nitric acid, aqueous silver nitrate gives a white precipitate.\n(a) Identify the cation and the anion.\n(b) Name solution Y.\n(c) Describe a test that would distinguish iron(III) ions from the cation in Y, giving results for both.', marks: 5, markScheme: ['(a) Iron(II) / Fe²⁺', 'Chloride / Cl⁻', '(b) Iron(II) chloride', '(c) Add aqueous sodium hydroxide (or aqueous ammonia)', 'Iron(III) gives a red-brown precipitate; iron(II) gives a green precipitate'] },
      { sub: 'C12.2', q: 'Describe how to carry out a titration to find the volume of dilute hydrochloric acid that exactly neutralises 25.0 cm³ of aqueous sodium hydroxide.', marks: 5, markScheme: ['Use a volumetric pipette to measure 25.0 cm³ of sodium hydroxide into a conical flask', 'Add a few drops of a suitable indicator, e.g. methyl orange / thymolphthalein', 'Add acid from a burette, swirling, (dropwise near the end-point)', 'Stop when the indicator just changes colour permanently (e.g. yellow to orange for methyl orange); record the volume used (final − initial reading)', 'Repeat until concordant results / within 0.10 cm³ and take the mean'] },
      { sub: 'C12.5', q: 'Describe a test for carbonate ions in a solid, and give the result.', marks: 3, markScheme: ['Add dilute acid', 'Effervescence / fizzing', 'Gas bubbled through limewater turns it milky / cloudy (carbon dioxide)'] },
      { sub: 'C12.4', q: 'A mixture contains salt and water. Describe how to obtain pure water from it, and explain how the method works.', marks: 4, markScheme: ['Simple distillation', 'Heat the solution: the water boils / evaporates', 'Vapour passes into a condenser, where it is cooled and condenses', 'Pure water (distillate) is collected; the salt stays in the flask'] },
      { sub: 'C12.1', q: 'Name the most suitable apparatus to measure each of these:\n(a) exactly 25.0 cm³ of an acid\n(b) the volume of acid added during a titration\n(c) the volume of carbon dioxide made in a reaction\n(d) the time taken for a reaction to finish.', marks: 4, markScheme: ['(a) Volumetric pipette', '(b) Burette', '(c) Gas syringe', '(d) Stop-watch / stopwatch / timer'], model: '(a) A volumetric pipette. (b) A burette. (c) A gas syringe. (d) A stopwatch.' },
      { sub: 'C12.1', q: 'A student adds sugar to 50 cm³ of water at 20 °C and stirs until no more dissolves. She filters the mixture.\n(a) Name the solute and the solvent.\n(b) State the name given to the liquid that passes through the filter paper.\n(c) Explain why this liquid is described as saturated.', marks: 4, markScheme: ['(a) Solute: sugar', 'Solvent: water', '(b) Filtrate', '(c) No more sugar / solute can dissolve in it (at this temperature)'], model: 'The solute is sugar and the solvent is water. The liquid that passes through the paper is the filtrate. It is saturated because no more sugar can dissolve in it at this temperature.' },
      { sub: 'C12.2', q: 'A student titrates 25.0 cm³ of aqueous potassium hydroxide with dilute nitric acid. Her burette readings are in the table.\n(a) Calculate the volume of acid added in each titration.\n(b) State which result should not be used to calculate the mean, and why.\n(c) Calculate the mean volume of acid.', marks: 5, markScheme: ['(a) 24.90, 24.20 and 24.30 cm³: titration 1 = 24.90', 'titration 2 = 24.20 and titration 3 = 24.30', '(b) Titration 1', 'because it is not close to the others / it is too different / it is a rough titration / anomalous', '(c) (24.20 + 24.30) ÷ 2 = 24.25 cm³'], model: 'Titration 1 is 24.90 − 0.00 = 24.90 cm³, titration 2 is 25.10 − 0.90 = 24.20 cm³ and titration 3 is 24.80 − 0.50 = 24.30 cm³. Titration 1 should not be used, because it is not close to the others. The mean is (24.20 + 24.30) ÷ 2 = 24.25 cm³.', table: { head: ['Titration', 'Final reading / cm³', 'Initial reading / cm³'], rows: [['1', '24.90', '0.00'], ['2', '25.10', '0.90'], ['3', '24.80', '0.50']] } },
      { sub: 'C12.3', q: 'A student puts spots of a red, a blue and a yellow dye and of a brown ink on the same piece of chromatography paper. The table shows the distance moved by each spot. The solvent front moved 10.0 cm.\n(a) Identify the dyes in the ink and explain your answer.\n(b) Calculate the Rf value of the red dye.', marks: 4, markScheme: ['(a) Red and yellow', 'The ink has spots at the same heights / distances as these two dyes', '(b) Rf = distance moved by dye ÷ distance moved by solvent', '3.5 ÷ 10.0 = 0.35'], model: 'The ink contains the red dye and the yellow dye, because it has spots at the same distances as these two dyes. Rf = distance moved by the dye ÷ distance moved by the solvent = 3.5 ÷ 10.0 = 0.35.', table: { head: ['Sample', 'Distance moved by spots / cm'], rows: [['Red dye', '3.5'], ['Blue dye', '5.0'], ['Yellow dye', '8.2'], ['Brown ink', '3.5 and 8.2']] }, sup: true }
    ]
  }
];
