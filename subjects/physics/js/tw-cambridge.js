/* Twistor — the Cambridge edition.
   IGCSE follows Cambridge IGCSE Physics 0625 (syllabus for 2026–2028); AS & A Level follows Cambridge International
   AS & A Level Physics 9702 (syllabus for 2025–2027; the 2028–2030 syllabus has no changes that affect teaching).
   This file runs after the course data and before the pages are built. It renames the two stages, puts their topics
   in syllabus order, groups them by the syllabus's own numbered topics, gives every topic its syllabus reference,
   adds the one topic the old course lacked (0625 4.1, magnetism), and marks the parts of older notes that go beyond
   the Cambridge syllabus so that nobody revises them by mistake. */
(function () {
  const WL = (window.WL = window.WL || {});

  /* ---------- the two stages ---------- */
  const STAGE = {
    gcse: { short: 'IGCSE', name: 'Cambridge IGCSE Physics', ages: 'Years 10–11 · syllabus 0625 (2026–2028)', blurb: 'Motion, energy, thermal physics, waves, electricity, magnetism, the nucleus and space: every point of syllabus 0625, Core and Supplement.' },
    alevel: { short: 'AS & A Level', name: 'Cambridge AS & A Level Physics', ages: 'Years 12–13 · syllabus 9702 (2025–2030)', blurb: 'Every topic of syllabus 9702: AS topics 1–11, then A Level topics 12–25.' }
  };
  (WL.stages || []).forEach((s) => { if (STAGE[s.id]) Object.assign(s, STAGE[s.id]); });

  /* ---------- the syllabus topics, in order. [number, title, strand, [[topic id, reference]]] ---------- */
  const U = {
    gcse: [
      ['1', 'Motion, forces and energy', 'M', [['gcse-measurement', '1.1'], ['gcse-suvat', '1.2'], ['gcse-mass-weight', '1.3–1.4'], ['gcse-forces', '1.5.1'], ['gcse-moments', '1.5.2–1.5.3'], ['gcse-newton', '1.6'], ['gcse-energy', '1.7.1'], ['gcse-work-power', '1.7.2, 1.7.4'], ['gcse-resources', '1.7.3'], ['gcse-pressure', '1.8']]],
      ['2', 'Thermal physics', 'T', [['gcse-particles', '2.1'], ['gcse-expansion', '2.2.1'], ['gcse-shc', '2.2.2–2.2.3'], ['gcse-heat-transfer', '2.3']]],
      ['3', 'Waves', 'W', [['gcse-waves', '3.1'], ['gcse-reflection-refraction', '3.2.1–3.2.2'], ['gcse-lenses', '3.2.3'], ['gcse-em-spectrum', '3.2.4, 3.3'], ['gcse-sound', '3.4']]],
      ['4', 'Electricity and magnetism', 'E', [['gcse-magnets', '4.1'], ['gcse-static', '4.2.1'], ['gcse-current-pd', '4.2.2–4.2.3'], ['gcse-circuits', '4.2.4'], ['gcse-power-cost', '4.2.5'], ['gcse-series-parallel', '4.3'], ['gcse-safety', '4.4'], ['gcse-induction', '4.5.1–4.5.2'], ['gcse-electromagnets', '4.5.3'], ['gcse-magnetism', '4.5.4'], ['gcse-motor', '4.5.5'], ['gcse-transformer', '4.5.6']]],
      ['5', 'Nuclear physics', 'Q', [['gcse-atom', '5.1'], ['gcse-radiation', '5.2.1–5.2.2, 5.2.5'], ['gcse-radioactivity', '5.2.3–5.2.4']]],
      ['6', 'Space physics', 'S', [['gcse-earth-moon', '6.1.1'], ['gcse-solar-system', '6.1.2'], ['gcse-stars', '6.2.1–6.2.2'], ['gcse-orbits', '6.2.3']]]
    ],
    alevel: [
      ['1', 'Physical quantities and units', 'M', [['al-units', '1.1–1.4']], 'AS'],
      ['2', 'Kinematics', 'M', [['al-kinematics', '2.1'], ['al-projectile', '2.1']], 'AS'],
      ['3', 'Dynamics', 'M', [['al-dynamics', '3.1–3.2'], ['al-momentum', '3.3']], 'AS'],
      ['4', 'Forces, density and pressure', 'M', [['al-equilibrium', '4.1–4.2'], ['al-fluids', '4.3']], 'AS'],
      ['5', 'Work, energy and power', 'M', [['al-energy', '5.1–5.2']], 'AS'],
      ['6', 'Deformation of solids', 'M', [['al-materials', '6.1–6.2']], 'AS'],
      ['7', 'Waves', 'W', [['al-waves', '7.1–7.2'], ['al-doppler', '7.3'], ['al-polarisation', '7.4–7.5']], 'AS'],
      ['8', 'Superposition', 'W', [['al-stationary', '8.1–8.2'], ['al-interference', '8.3–8.4']], 'AS'],
      ['9', 'Electricity', 'E', [['al-current', '9.1–9.2'], ['al-resistivity', '9.3']], 'AS'],
      ['10', 'D.C. circuits', 'E', [['al-dc-circuits', '10.1–10.2'], ['al-potential-divider', '10.3']], 'AS'],
      ['11', 'Particle physics', 'Q', [['al-particles', '11.1–11.2']], 'AS'],
      ['12', 'Motion in a circle', 'M', [['al-circular', '12.1–12.2']], 'A'],
      ['13', 'Gravitational fields', 'S', [['al-gravfields', '13.1–13.4']], 'A'],
      ['14', 'Temperature', 'T', [['al-temperature', '14.1–14.3']], 'A'],
      ['15', 'Ideal gases', 'T', [['al-ideal-gas', '15.1–15.3']], 'A'],
      ['16', 'Thermodynamics', 'T', [['al-thermodynamics', '16.1–16.2']], 'A'],
      ['17', 'Oscillations', 'M', [['al-shm', '17.1–17.2'], ['al-damping', '17.3']], 'A'],
      ['18', 'Electric fields', 'E', [['al-efields', '18.1–18.5']], 'A'],
      ['19', 'Capacitance', 'E', [['al-capacitors', '19.1–19.3']], 'A'],
      ['20', 'Magnetic fields', 'E', [['al-bfields', '20.1–20.4'], ['al-induction', '20.5']], 'A'],
      ['21', 'Alternating currents', 'E', [['al-ac', '21.1–21.2']], 'A'],
      ['22', 'Quantum physics', 'Q', [['al-photons', '22.1, 22.3'], ['al-photoelectric', '22.2'], ['al-spectra', '22.4']], 'A'],
      ['23', 'Nuclear physics', 'Q', [['al-nuclear', '23.1'], ['al-decay', '23.2']], 'A'],
      ['24', 'Medical physics', 'Q', [['al-medical', '24.1–24.3']], 'A'],
      ['25', 'Astronomy and cosmology', 'S', [['al-astro', '25.1–25.2'], ['al-cosmology', '25.3']], 'A']
    ]
  };
  const CODE = { gcse: '0625', alevel: '9702' };

  /* ---------- titles and summaries in the syllabus's terms ---------- */
  const T = {
    'gcse-suvat': ['Motion: Speed, Velocity & Acceleration', 'Speed, velocity and acceleration, read straight off distance–time and speed–time graphs: the gradient gives speed or acceleration, the area gives distance.'],
    'gcse-newton': ['Momentum & Impulse', 'Momentum p = mv, impulse FΔt = Δ(mv), and why the total momentum stays the same when objects collide or push apart.'],
    'gcse-energy': ['Energy: Stores, Transfers & Conservation', 'The seven energy stores, the four ways energy is transferred, and why the total never changes: Eₖ = ½mv² and ΔEₚ = mgΔh.'],
    'gcse-shc': ['Specific Heat Capacity, Melting & Boiling', 'Heating raises internal energy: c = ΔE/(mΔθ). At melting and boiling the energy goes in with no rise in temperature, and evaporation cools.'],
    'gcse-em-spectrum': ['Dispersion & the Electromagnetic Spectrum', 'A prism spreads white light into seven colours; the whole family of electromagnetic waves, their uses, their dangers and how they carry our signals.'],
    'gcse-circuits': ['Resistance & I–V Graphs', 'R = V/I, how a wire’s length and thickness set its resistance, and the I–V graphs of a resistor, a filament lamp and a diode.'],
    'gcse-magnetism': ['Force on a Current-Carrying Conductor', 'A wire carrying a current across a magnetic field is pushed sideways. Reverse the current or the field and the push reverses: Fleming’s left-hand rule.'],
    'gcse-current-pd': ['Current, e.m.f. & Potential Difference', 'Current is charge flowing per second, I = Q/t; e.m.f. and p.d. are energy per unit charge, E = W/Q and V = W/Q.'],
    'gcse-power-cost': ['Electrical Energy, Power & Cost', 'P = IV and E = IVt; the kilowatt-hour, and what an appliance costs to run.'],
    'gcse-transformer': ['The Transformer', 'A changing current in one coil induces an e.m.f. in another: Vₚ/Vₛ = Nₚ/Nₛ, and why the grid sends power at high voltage.'],
    'gcse-orbits': ['The Universe: Redshift, CMBR & the Big Bang', 'Light from distant galaxies is redshifted: the Universe is expanding. H₀ = v/d ≈ 2.2 × 10⁻¹⁸ s⁻¹ gives its age, and the microwave background is the Big Bang’s afterglow.'],
    'gcse-earth-moon': ['The Earth: Days, Seasons & the Moon', 'Why we have day and night, seasons and the phases of the Moon, and the average orbital speed v = 2πr/T.'],
    'gcse-radiation': ['Detecting Radiation: α, β, γ & Safety', 'Background radiation and count rates; the nature, ionising power and penetration of α, β and γ; and how to work safely with sources.'],
    'al-interference': ['Interference & the Diffraction Grating', 'Coherent waves add up or cancel: two-source interference, Young’s double slits λ = ax/D, and the diffraction grating d sin θ = nλ.'],
    'al-current': ['Electric Current, Potential Difference & Power', 'Current as flowing charge carriers, I = Anvq; potential difference as energy per unit charge; power P = VI = I²R = V²/R.'],
    'al-resistivity': ['Resistance & Resistivity', 'R = V/I, the I–V characteristics of a resistor, filament lamp, diode, thermistor and LDR, and R = ρL/A.'],
    'al-dc-circuits': ['Practical Circuits & Kirchhoff’s Laws', 'e.m.f. and internal resistance, terminal p.d. V = E − Ir, and Kirchhoff’s two laws for any circuit.'],
    'al-gravfields': ['Gravitational Fields', 'Newton’s law F = Gm₁m₂/r², field strength g = GM/r², gravitational potential φ = −GM/r, circular orbits and geostationary satellites.'],
    'al-capacitors': ['Capacitance', 'C = Q/V, capacitors in series and parallel, energy W = ½QV, and the exponential discharge with time constant RC.'],
    'al-induction': ['Electromagnetic Induction', 'Magnetic flux and flux linkage, Faraday’s law E = −d(NΦ)/dt, and Lenz’s law.'],
    'al-nuclear': ['Mass Defect & Binding Energy', 'E = mc², the mass defect, binding energy per nucleon, and why fission and fusion both release energy.'],
    'al-astro': ['Standard Candles & Stellar Radii', 'Luminosity and radiant flux F = L/(4πd²), standard candles, Wien’s law and the Stefan–Boltzmann law L = 4πσr²T⁴.'],
    'al-materials': ['Deformation of Solids: Stress, Strain & the Young Modulus', 'Stress, strain and the Young modulus E = σ/ε; elastic and plastic behaviour; elastic potential energy as the area under a force–extension graph.'],
    'al-medical': ['Medical Physics: Ultrasound, X-rays & PET', 'Ultrasound echoes and acoustic impedance, X-ray attenuation I = I₀e^{−μx}, and PET scanning by positron annihilation.']
  };

  /* ---------- the new topic: 0625 4.1 Simple phenomena of magnetism ---------- */
  if (Array.isArray(WL.stubs) && !WL.stubs.some((n) => n.id === 'gcse-magnets')) {
    WL.stubs.push({ id: 'gcse-magnets', stage: 'gcse', strand: 'E', title: 'Magnets & Magnetic Fields', summary: 'Poles that attract and repel, induced magnetism, soft iron and steel, and the field lines that show where a magnet pushes.',
      maths: [['Reading a diagram', ''], ['Direction on a map', '']], outline: ['Poles, attraction and repulsion', 'Induced magnetism; temporary and permanent magnets', 'Magnetic fields and field lines', 'Plotting a field with a compass', 'Uses of magnets'], stub: true });
  }
  /* its derivation, a reason for every line: from the definition of a field to the rules for poles (app.js reads WL.derive for notes-only topics) */
  WL.derive = WL.derive || {};
  if (!WL.derive['gcse-magnets']) WL.derive['gcse-magnets'] = {
    steps: [
      { say: 'A compass needle is a small magnet that is free to turn.', tex: '\\text{N end of a compass} \\to \\text{points along the field}', why: 'Its north pole is pushed one way and its south pole the other, so the needle turns until it lies along the field.' },
      { say: 'Define the direction of a magnetic field as the direction of the force on a north pole.', tex: '\\text{field direction} = \\text{direction of the force on a N pole}', why: 'This is a convention. Experiment shows that a north pole is pushed away from the north pole of a magnet and towards its south pole, so with this choice field lines leave a north pole and enter a south pole.' },
      { say: 'Two north poles: each sits in a field pointing away from the other.', tex: '\\text{N} \\leftarrow\\; \\to \\text{N} \\;\\Rightarrow\\; \\text{repel}', why: 'Each north pole is pushed along the other pole’s field, which points away from it; between them the fields cancel at a neutral point.' },
      { say: 'A north and a south pole: the field runs from one straight into the other.', tex: '\\text{N} \\to\\to\\to \\text{S} \\;\\Rightarrow\\; \\text{attract}', why: 'The north pole is pushed along the field towards the south pole, and the south pole is pushed the opposite way, towards the north pole.' },
      { say: 'Bring a pole near unmagnetised iron: the near end becomes the opposite pole.', tex: '\\text{N pole} \\Rightarrow \\text{near end of the iron becomes S}', why: 'The domains in the iron line up with the field. The near end is always the opposite pole, so induced magnetism always attracts.' },
      { say: 'Take the magnet away again.', tex: '\\text{soft iron: temporary magnet}, \\quad \\text{steel: permanent magnet}', why: 'In soft iron the domains fall back out of line at once; in steel they stay lined up.' }
    ],
    result: '\\text{Like poles repel; unlike poles attract; field lines run from N to S.}',
    assume: ['The rules for poles come from experiment, not from the field picture: the field is defined by the force on a north pole, so the picture describes the rules in one consistent way rather than proving them.', 'Poles always come in pairs: cut a bar magnet in half and each half has its own north and south pole. No single magnetic pole has ever been found.', 'Field lines are a picture, not real threads: the field exists everywhere between them; the lines only show its direction and, by how close they are, its strength.', 'Heating a magnet strongly (above about 770 °C for iron) or hammering it destroys its magnetism, because the domains are knocked out of line.', 'In everyday fields only iron, steel, nickel and cobalt respond. In very strong fields, such as an MRI scanner’s, almost everything responds a little, and water is even weakly repelled.']
  };
  WL.notes = WL.notes || {};
  if (!WL.notes['gcse-magnets']) WL.notes['gcse-magnets'] = {
    big: 'A magnet has two poles. Like poles repel and unlike poles attract, and a magnet attracts iron, steel, nickel and cobalt by first making them into magnets. The space round a magnet where another pole feels a force is its magnetic field, and field lines show its shape and direction: out of the north pole, round, and into the south pole.',
    sec: [
      { h: 'Poles and forces', p: ['Every magnet has a north pole and a south pole. Bring two magnets together: two north poles repel, two south poles repel, and a north pole attracts a south pole. Like poles repel; unlike poles attract.', 'Repulsion is the only sure test that something is a magnet. A magnet attracts an unmagnetised piece of iron too, so attraction alone cannot tell a magnet from a plain magnetic material.'], box: 'Like poles repel, unlike poles attract. Only repulsion proves an object is a magnet.' },
      { h: 'Magnetic and non-magnetic materials', p: ['Magnetic materials are attracted by a magnet and can be magnetised: iron, steel, nickel and cobalt. Everything else is non-magnetic: copper, aluminium, wood, plastic, glass.'], list: ['Magnetised: the material has its own north and south poles.', 'Unmagnetised: a magnetic material that is not a magnet yet, so it is attracted by either pole.'] },
      { h: 'Induced magnetism', p: ['Hold an iron nail near the north pole of a magnet. The end of the nail nearest the magnet becomes a south pole and the far end a north pole, so the nail is attracted, and it can now pick up a paper clip. The magnet has induced magnetism in the nail.', 'Induced magnetism always makes attraction, which is why a magnet attracts an unmagnetised magnetic material with either of its poles.'] },
      { h: 'Temporary and permanent magnets', p: ['Soft iron is magnetised easily and loses its magnetism as soon as the magnet is taken away: it makes a temporary magnet. That is what an electromagnet’s core, a relay and a transformer core need.', 'Steel is harder to magnetise but keeps its magnetism: it makes a permanent magnet, used in loudspeakers, motors, compasses and fridge-door seals.'], box: 'Soft iron: temporary magnet, easy to magnetise and demagnetise. Steel: permanent magnet.' },
      { h: 'The magnetic field', p: ['A magnetic field is a region in which a magnetic pole experiences a force. We draw it with field lines. The direction of the field at a point is the direction of the force on a north pole placed there, so field lines leave the north pole of a magnet and enter its south pole.', 'Field lines never cross. Where they are close together the field is strong; where they spread out it is weak. Round a bar magnet they crowd at the poles, so the field is strongest there.', 'The force between two magnets comes from their fields interacting: between two like poles the lines push apart and there is a neutral point where the fields cancel.'] },
      { h: 'Plotting a field', p: ['Put a bar magnet under a sheet of paper. Place a small plotting compass near the north pole and mark the point its needle points to; move the compass to that mark and repeat. Joining the dots gives one field line, with the compass needle showing its direction. Start again from other points round the pole to draw more lines.', 'Iron filings sprinkled on card over a magnet show the whole pattern at once, but not the direction: that needs a compass.'] },
      { h: 'Uses of magnets', list: ['Permanent magnets: compasses, loudspeakers and microphones, electric motors and generators, fridge-door seals, magnetic catches.', 'Electromagnets, which can be switched on and off and made stronger: scrap-yard cranes, relays, electric bells, circuit breakers, MRI scanners and maglev trains.'] }
    ],
    how: ['Decide which poles face each other: like repel, unlike attract.', 'For an unmagnetised magnetic material, either pole attracts it by induced magnetism.', 'Draw field lines leaving N and entering S, never crossing, closest together where the field is strongest.', 'Use a compass for direction: its north end points along the field.'],
    sum: ['Like poles repel; unlike poles attract.', 'Iron, steel, nickel and cobalt are magnetic; most other materials are not.', 'A magnet induces magnetism in a magnetic material, so it always attracts it.', 'Soft iron makes temporary magnets; steel makes permanent magnets.', 'A magnetic field is a region where a pole feels a force; its direction is the force on a north pole.', 'Field lines run from N to S outside a magnet; closer lines mean a stronger field.', 'Plot a field with a compass (direction) or iron filings (pattern).'],
    probs: [
      { l: 1, q: 'A student brings the north pole of a bar magnet near one end of an iron rod and the rod is attracted. She turns the magnet round and brings the south pole near the same end. What happens, and why?', a: 'The rod is attracted again.', s: ['The rod is unmagnetised iron, a magnetic material.', 'Either pole induces the opposite pole in the near end of the rod.', 'Unlike poles attract, so the rod is attracted by both poles.'] },
      { l: 1, q: 'Which material would you choose for the core of an electromagnet that must release scrap iron when the current is switched off: soft iron or steel? Explain.', a: 'Soft iron.', s: ['The core must stop being a magnet as soon as the current stops.', 'Soft iron is a temporary magnet: it loses its magnetism straight away.', 'Steel would stay magnetised and keep holding the scrap.'] },
      { l: 2, q: 'Two bar magnets lie in a line with their north poles 6 cm apart. Describe the field between them, and say where a compass would show no definite direction.', a: 'Field lines from each north pole curve away from the other; at the midpoint there is a neutral point.', s: ['Field lines leave each north pole.', 'Between two like poles the lines repel and bend away sideways.', 'Midway the two fields are equal and opposite, so they cancel: a neutral point, where the compass needle shows no definite direction.'] },
      { l: 2, q: 'How can you test whether a steel bar is a magnet, using only a known magnet?', a: 'Bring one pole of the known magnet near each end of the bar in turn: if one end is repelled, the bar is a magnet.', s: ['Attraction does not prove anything: a magnet also attracts unmagnetised steel.', 'Only a magnet can be repelled.', 'So look for repulsion at one end.'] },
      { l: 1, q: 'Which of these are attracted by a magnet: copper, nickel, aluminium, steel, cobalt, glass?', a: 'Nickel, steel and cobalt.', s: ['The magnetic materials are iron (and steel, which is mostly iron), nickel and cobalt.', 'Copper, aluminium and glass are non-magnetic, even though copper and aluminium are metals.'] },
      { l: 2, q: 'A plotting compass is placed first near the north pole of a bar magnet and then near its south pole. Which way does the north end of the compass point each time?', a: 'Away from the north pole; towards the south pole.', s: ['The north end of a compass points along the field.', 'Field lines leave the north pole, so near it the compass points away from the magnet.', 'Field lines enter the south pole, so near it the compass points towards the magnet.'] },
      { l: 2, q: 'A steel paper clip hangs from the north pole of a magnet, and a second clip hangs from the first. Explain why the second clip is held.', a: 'The first clip has become a magnet by induced magnetism, and it attracts the second.', s: ['The magnet induces magnetism in the first clip: its top becomes a south pole and its bottom a north pole.', 'The first clip, now a magnet, induces magnetism in the second clip in the same way.', 'Unlike poles attract at each join, so the chain hangs together. Take the first clip off the magnet and the steel keeps some magnetism, so the chain may hold weakly.'] },
      { l: 3, q: 'A student says: “The field of a bar magnet is strongest in the middle of the magnet, because that is where most of the metal is.” Use field lines to say whether she is right.', a: 'She is wrong: the field is strongest at the poles, where the field lines crowd together.', s: ['The strength of a field is shown by how close together its field lines are.', 'Round a bar magnet the lines crowd together at the two poles and spread out along the sides.', 'So the field is strongest near the poles and weakest beside the middle of the magnet.'] }
    ]
  };

  /* ---------- sections and equations of the older notes that go beyond the Cambridge syllabus ---------- */
  const BEYOND = {
    gcse: {
      'gcse-suvat': ['The four equations and where they come from', 'Stopping distances'],
      'gcse-newton': ['Third law: forces come in pairs'],
      'gcse-shc': ['Specific latent heat'],
      'gcse-magnetism': ['The force on a moving charge', 'The tesla', 'How a motor works'],
      'gcse-pressure': ['Atmospheric pressure', 'Using pressure: hydraulics'],
      'gcse-safety': ['Protecting people, not just wiring'],
      'gcse-current-pd': ['How fast does electricity travel?'],
      'gcse-expansion': ['Water is strange'],
      'gcse-earth-moon': ['Why 29.5 days and not 27.3?'],
      'gcse-static': ['Static at work and as a danger'],
      'gcse-orbits': ['Spectral fingerprints', 'Space itself is stretching'],
      'gcse-em-spectrum': ['Why the ray bends: Snell’s law']
    }
  };
  const BEYOND_EQ = {
    'gcse-suvat': ['v = u + at', 's = ut', 's = \\tfrac12(u', 'v^2 = u^2'],
    'gcse-magnetism': ['F = BIL', 'F = qvB', '\\tau'],
    'gcse-shc': ['L ='],
    'gcse-orbits': ['z =', 'v \\approx c', '1 + z'],
    'gcse-em-spectrum': ['n_1\\sin']
  };
  Object.entries(BEYOND).forEach(([st, M]) => Object.entries(M).forEach(([id, hs]) => {
    const n = WL.notes[id]; if (!n || !n.sec) return;
    n.sec.forEach((s) => { if (hs.includes(s.h)) s.beyond = st === 'gcse' ? 'Beyond the IGCSE syllabus' : 'Beyond the syllabus'; });
  }));
  Object.entries(BEYOND_EQ).forEach(([id, starts]) => {
    const n = WL.notes[id]; if (!n || !n.eqs) return;
    n.eqs.forEach((e) => { if (starts.some((s) => String(e[0]).startsWith(s)) && !/beyond/i.test(e[1] || '')) e[1] = (e[1] ? e[1] + ' · ' : '') + 'beyond the IGCSE syllabus'; });
  });

  /* ---------- what the Cambridge syllabus asks for that the older notes did not cover ---------- */
  const ADD = {
    'gcse-suvat': [
      { h: 'Distance–time graphs', p: ['On a distance–time graph the gradient is the speed. A horizontal line means the object is at rest; a straight sloping line means constant speed; a curve that gets steeper means it is speeding up (accelerating), and one that flattens out means it is slowing down (decelerating).', 'Speed from a straight section: speed = change in distance ÷ change in time = the gradient. Average speed over a whole journey = total distance ÷ total time, whatever happened in between.'], eq: 'v = \\frac{s}{t}', box: 'd–t graph: gradient = speed. s–t (speed–time) graph: gradient = acceleration, area = distance.' },
      { h: 'Speed–time graphs and acceleration', p: ['Acceleration is the change in velocity per unit time, a = Δv/Δt, in m/s². On a speed–time graph it is the gradient: a horizontal line means constant speed, a straight rising line constant acceleration, a falling line deceleration (a negative acceleration).', 'The area under a speed–time graph is the distance travelled. For a rectangle (constant speed) it is speed × time; for a triangle (constant acceleration from rest) it is ½ × base × height.', 'A curved speed–time graph means the acceleration is changing: a curve that flattens out shows the acceleration getting smaller, as for a falling object approaching terminal velocity.'], eq: 'a = \\frac{\\Delta v}{\\Delta t}' }
    ],
    'gcse-circuits': [
      { h: 'Resistance of a wire: length and thickness', p: ['For a metal wire at constant temperature the resistance is directly proportional to its length: double the length, double the resistance (R ∝ L). Each extra centimetre is more wire for the electrons to get through.', 'It is inversely proportional to the cross-sectional area: double the area, half the resistance (R ∝ 1/A). A thicker wire is like several thin wires side by side.', 'To find a wire’s resistance, connect it in series with an ammeter and a power supply, with a voltmeter across it. Measure V and I for several lengths, and plot R = V/I against length: a straight line through the origin.'], box: 'R ∝ L (same area); R ∝ 1/A (same length).' },
      { h: 'I–V graphs: resistor, lamp and diode', list: ['Fixed resistor (at constant temperature): a straight line through the origin. The current is proportional to the p.d., so the resistance is constant.', 'Filament lamp: a curve that bends over towards the V axis. As the current grows the filament gets hotter and its resistance increases.', 'Diode: almost no current in the reverse direction; in the forward direction the current rises steeply once the p.d. passes about 0.6 V. It lets current through one way only.'] }
    ],
    'gcse-em-spectrum': [
      { h: 'Communication: satellites, phones and signals', p: ['Satellite communication uses microwaves. Some satellite phones use satellites in low orbits; others, and direct-broadcast satellite television, use geostationary satellites that stay above one point on the equator.', 'Mobile phones and wireless internet use microwaves, which pass through some walls and need only a short aerial. Bluetooth uses radio waves, which pass through walls but grow weaker. Optical fibres carry cable television and high-speed broadband as visible light or infrared, because glass is transparent to them.', 'An analogue signal varies continuously, like the sound wave it represents; a digital signal has only two values, on and off (1 and 0). Sound can be sent either way. Digital signals can carry more data each second, and because noise can be stripped off when the signal is regenerated, they can be sent over longer distances without losing quality.'] }
    ],
    'gcse-orbits': [
      { h: 'Hubble’s law in the IGCSE form', p: ['The Hubble constant H₀ is the ratio of a galaxy’s recession speed v to its distance d from the Earth: H₀ = v/d. The recession speed comes from the redshift of its light; the distance comes from how bright a supernova in it appears.', 'The current estimate is H₀ = 2.2 × 10⁻¹⁸ per second. Then d/v = 1/H₀ = 4.5 × 10¹⁷ s, about 14 billion years: an estimate of the age of the Universe, and evidence that all the matter in it was once at a single point.', 'Microwave radiation of a particular frequency arrives from every direction in space: the cosmic microwave background radiation (CMBR). It was produced shortly after the Universe began and has been stretched into the microwave region as the Universe expanded.'], eq: 'H_0 = \\frac{v}{d} \\approx 2.2\\times10^{-18}\\ \\text{s}^{-1}' }
    ]
  };
  Object.entries(ADD).forEach(([id, secs]) => {
    const n = WL.notes[id]; if (!n || !n.sec) return;
    let at = id === 'gcse-suvat' ? 0 : n.sec.length;   /* motion graphs come first; other additions go at the end */
    secs.forEach((s) => { if (!n.sec.some((x) => x.h === s.h)) { s.cam = true; n.sec.splice(at, 0, s); at++; } });
  });
  if (WL.notes['gcse-suvat']) WL.notes['gcse-suvat'].big = 'Motion is described by speed, velocity and acceleration, and two graphs tell the whole story. On a distance–time graph the gradient is the speed. On a speed–time graph the gradient is the acceleration and the area underneath is the distance travelled. Near the Earth’s surface a falling object accelerates at g = 9.8 m/s² until air resistance balances its weight. (Beyond the IGCSE syllabus, the same speed–time picture gives four equations of motion.)';
  if (WL.notes['gcse-orbits'] && WL.notes['gcse-orbits'].eqs && !WL.notes['gcse-orbits'].eqs.some((e) => /2\.2/.test(e[0]))) WL.notes['gcse-orbits'].eqs.unshift(['H_0 = \\frac{v}{d} \\approx 2.2\\times10^{-18}\\ \\text{s}^{-1}', 'Hubble constant, the IGCSE value (per second)'], ['t \\approx \\frac{1}{H_0} \\approx 4.5\\times10^{17}\\ \\text{s}', 'age of the Universe, about 14 billion years']);
  if (WL.notes['gcse-circuits'] && WL.notes['gcse-circuits'].eqs && !WL.notes['gcse-circuits'].eqs.some((e) => /\\propto L/.test(e[0]))) WL.notes['gcse-circuits'].eqs.push(['R \\propto L,\\quad R \\propto \\frac{1}{A}', 'resistance of a metal wire: length L, cross-sectional area A']);

  /* ---------- apply: titles, references, order ---------- */
  const node = (id) => (WL.topics && WL.topics[id]) || (WL.stubs || []).find((n) => n.id === id);
  const setTitle = (id, title, summary) => {
    if (WL.topics && WL.topics[id]) { WL.topics[id].title = title; if (summary) WL.topics[id].summary = summary; }
    (WL.stubs || []).forEach((n) => { if (n.id === id) { n.title = title; if (summary) n.summary = summary; } });
  };
  Object.entries(T).forEach(([id, [title, summary]]) => setTitle(id, title, summary));
  WL.cam = { units: {}, ref: {}, unitOf: {}, code: CODE };
  Object.entries(U).forEach(([st, units]) => {
    WL.cam.units[st] = units.map(([n, name, strand, rows, level]) => {
      const ids = rows.map(([id]) => id).filter((id) => node(id));
      rows.forEach(([id, ref]) => { WL.cam.ref[id] = `${CODE[st]} · ${ref}`; WL.cam.unitOf[id] = n; });
      ids.forEach((id) => { const t = node(id); if (t && t.strand !== strand && st === 'gcse' && id === 'gcse-magnets') t.strand = strand; });
      return { key: `${st}:${n}`, n, name, strand, ids, level: level || '' };
    });
  });
  if (Array.isArray(WL.order)) {
    const seq = (st) => WL.cam.units[st].flatMap((u) => u.ids);
    const camIds = new Set([...seq('gcse'), ...seq('alevel')]);
    const out = [];
    let placedG = false, placedA = false;
    WL.order.forEach((id) => {
      const t = node(id), st = t && t.stage;
      if (st === 'gcse' || camIds.has(id) && id.startsWith('gcse-')) { if (!placedG) { out.push(...seq('gcse')); placedG = true; } if (!camIds.has(id)) out.push(id); return; }
      if (st === 'alevel' || camIds.has(id) && id.startsWith('al-')) { if (!placedA) { out.push(...seq('alevel')); placedA = true; } if (!camIds.has(id)) out.push(id); return; }
      out.push(id);
    });
    if (!placedG) out.push(...seq('gcse'));
    if (!placedA) out.push(...seq('alevel'));
    WL.order = [...new Set(out)];
  }
  /* the syllabus-coverage map points 0625 4.1 at the new topic */
  (WL.syllabi || []).forEach((S) => { if (S.id === '0625') S.items.forEach((it) => { if (it[0] === '4.1') it[2] = 'gcse-magnets'; if (it[0] === '4.5.4') it[2] = 'gcse-magnetism'; }); });
})();
