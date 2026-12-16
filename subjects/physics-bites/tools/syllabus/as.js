/* Physics Bites: 9702 AS statements still missing from the al- lessons (see README.md). Our own words. */
module.exports = {
  'al-units': {
    sec: [
      { h: 'A value is a number times a unit',
        p: ['A physical quantity is written as a number multiplied by a unit: $3.2\\ \\text{m}$ means 3.2 × (one metre), and $9.81\\ \\text{m s}^{-2}$ means 9.81 × (one metre per second squared). A number without its unit is incomplete: 3.2 could be metres, kilometres or seconds.',
          'Because the unit is a factor, a prefix is just a power of ten that can be written out: $4.7\\ \\mu\\text{F} = 4.7 \\times 10^{-6}\\ \\text{F}$. A prefix on a squared or cubed unit is squared or cubed with it: $1\\ \\text{cm}^2 = (10^{-2}\\ \\text{m})^2 = 10^{-4}\\ \\text{m}^2$, and $1\\ \\text{dm}^3 = (10^{-1}\\ \\text{m})^3 = 10^{-3}\\ \\text{m}^3$, one litre.'],
        warn: 'Writing 1 cm² = 10⁻² m². The prefix belongs to the unit before it is squared, so 1 cm² = 10⁻⁴ m².',
        ex: ['A wire’s cross-section is 0.50 square millimetres. One millimetre is ten to the minus three metres, so one square millimetre is ten to the minus six square metres, and the area is 5.0 × 10⁻⁷ m².',
          'The usual slip is to write 5.0 × 10⁻⁴ m², converting the millimetres but forgetting that the square applies to the prefix too.',
          'Writing the unit beside every number through a calculation catches slips like this, because the units have to come out right at the end.'] }
    ],
    fix: [
      ['milli m 10⁻³, centi c 10⁻².', 'milli m 10⁻³, centi c 10⁻², deci d 10⁻¹.'],
      ['m (10⁻³), k (10³)', 'm (10⁻³), c (10⁻²), d (10⁻¹), k (10³)']
    ]
  },

  'al-materials': {
    sec: [
      { h: 'Tension, compression and the limit of proportionality',
        p: ['The **load** is the force applied to a sample. Tensile forces pull its ends apart and stretch it; the increase in length from its original length is the **extension**. Compressive forces push its ends together and shorten it; the decrease in length from its original length is the **compression**.',
          'Stress and strain are defined in the same way for both: stress is the load divided by the original cross-sectional area, and strain is the extension or compression divided by the original length. Up to the **limit of proportionality** the change in length is proportional to the load, so the graph of load against extension (or compression) is a straight line through the origin; beyond it the line curves.',
          'Many metals have about the same Young modulus whether they are squashed or stretched. Concrete, stone and cast iron are far stronger in compression than in tension, which is why concrete beams have steel bars on the side that is stretched.'],
        box: 'Extension and compression are both changes in length, measured from the original length.',
        warn: 'Using the new length instead of the change in length. A 2.000 m rod squashed to 1.998 m has a compression of 2.0 mm and a strain of 1.0 × 10⁻³.',
        ex: ['A concrete pillar 3.0 m tall, with a cross-section of 0.040 square metres, holds up a load of 200 kilonewtons. The compressive stress is 200 000 ÷ 0.040 = 5.0 × 10⁶ Pa.',
          'With a Young modulus of about 3 × 10¹⁰ Pa for concrete, the strain is 1.7 × 10⁻⁴, so the pillar is about half a millimetre shorter than it would be unloaded.',
          'The same stress pulling instead of pushing would be likely to crack plain concrete, which is why floors and bridges put steel bars where the concrete is stretched.'] }
    ]
  },

  'al-waves': {
    sec: [
      { h: 'Seeing waves: ropes, springs and ripple tanks',
        p: ['Flick one end of a long rope or a stretched slinky spring sideways and a transverse pulse runs along it. Push and pull the end of the slinky along its length instead and a longitudinal pulse runs along: a region where the coils bunch up, followed by one where they spread out.',
          'A **ripple tank** is a shallow tray of water with a glass floor. A dipper on a small vibrating motor touches the surface: a point dipper makes circular ripples and a straight bar makes straight (plane) wavefronts. A lamp above the tank shines through the water, and each crest focuses the light like a lens, so the wavefronts show as bright lines on a screen or paper below. A stroboscope flashing at the dipper’s frequency makes the pattern seem to stand still, so the wavelength can be measured across several wavefronts.',
          'In all three, energy travels along but the medium does not: a cork on the water, or a marked coil of the spring, only oscillates about where it started.'],
        box: 'A wave carries energy from place to place; the medium only oscillates about fixed positions.',
        ex: ['Float a cork on a ripple tank and send waves past it: it bobs up and down in the same spot while the wavefronts sweep across the tank.',
          'If ten wavelengths span 15 cm on the screen, each is 1.5 cm there, but the lamp magnifies the shadow, so the true wavelength in the water is a little smaller.',
          'That is why a ruler is often laid on the tank itself: its shadow is magnified by the same amount as the waves.'] },
      { h: 'Reading a longitudinal wave from a graph',
        p: ['A longitudinal wave is often drawn as a graph of displacement against distance, just like a transverse one. The difference is what the displacement means: how far each particle has moved **along** the direction of travel, positive forwards and negative backwards, not sideways.',
          'A compression is where the particles on both sides have moved towards the same point: those behind it forwards (positive) and those ahead of it backwards (negative). So a compression sits where the displacement is zero and the graph slopes downwards, and a rarefaction where the displacement is zero and the graph slopes upwards. At the peaks and troughs the particles have their normal spacing.',
          'For example, if the graph of a 0.80 m wave starts at zero and rises, there are rarefactions at 0 and 0.80 m and compressions at 0.40 m and 1.20 m: half a wavelength apart.'],
        box: 'Compressions and rarefactions sit at the zeros of the displacement–distance graph, half a wavelength apart.',
        warn: 'Reading the peaks of the graph as compressions. The peaks are the particles that have moved furthest forwards; the bunching is at the zeros where the graph falls.',
        ex: ['Picture layers of air at their usual places. Move each one by the amount the graph says, forwards for positive and backwards for negative, and you see them crowd together where the graph crosses zero going down.',
          'Where it crosses zero going up, the layers on either side have moved apart, so that is a rarefaction.',
          'The peak at 0.20 m on a 0.80 m wave is not a compression: the air there has moved furthest forwards, but its layers are at their normal spacing.'] }
    ]
  },

  'al-stationary': {
    sec: [
      { h: 'Stationary waves on a string: the experiment',
        p: ['Tie one end of a string to a vibration generator driven by a signal generator. Run the other end over a pulley with masses hanging on it, so the tension is the weight of the masses. Start at a low frequency and turn it up slowly: at certain frequencies the string suddenly vibrates strongly in one loop, then two, three and so on.',
          'Measure across as many whole loops as possible, from one clear node to another, and divide by the number of loops: each loop is half a wavelength, so $\\lambda = 2 \\times$ (node-to-node distance). The frequency is read from the signal generator, so $v = f\\lambda$, which can be compared with $\\sqrt{T/\\mu}$.'],
        ex: ['Three loops span 1.20 m at 60 hertz. Each loop is 0.40 m, so the wavelength is 0.80 m and the wave speed is 60 × 0.80 = 48 m/s.',
          'Hang on more masses and the tension rises, so the waves travel faster and a higher frequency is needed to get the same three loops.',
          'The end at the vibrator moves a little, so it is almost a node rather than exactly one; that is why you measure between clear nodes, not from the vibrator.'] },
      { h: 'Building a stationary wave on paper',
        p: ['Draw the incident wave and its reflection on the same axes. They have the same amplitude $A$, frequency and wavelength, but travel in opposite directions. At $t = 0$ pick a moment when they line up exactly and add their displacements point by point: the resultant is a wave of amplitude $2A$.',
          'A quarter of a period later each wave has moved a quarter of a wavelength, one to the right and one to the left. Now every crest of one sits on a trough of the other, and the resultant is a flat line. After half a period each has moved half a wavelength; they line up again, upside down, and the resultant is the first shape inverted.',
          'Compare the drawings: some points are zero in all of them, the **nodes**, half a wavelength apart; the points midway swing between $+2A$ and $-2A$, the **antinodes**. The shape stays in place and only grows, shrinks and flips.'],
        ex: ['Sketch two identical sine waves on top of each other: added together, they make one wave twice as tall.',
          'Slide one a quarter wavelength right and the other a quarter wavelength left. Every crest now meets a trough, so for that instant the string is perfectly straight.',
          'The points that were zero in the first drawing stay zero in every drawing. Those are the nodes, and they never move.'] },
      { h: 'Diffraction in a ripple tank',
        p: ['A straight dipper sends plane waves towards two barriers with a gap between them. With a gap about as wide as the wavelength, the waves come through as nearly circular arcs that spread out behind the barriers. With a gap many wavelengths wide, most of the wave goes straight on, curving only near the edges.',
          'The spacing of the wavefronts is the same before and after the gap: diffraction changes the direction of travel, not the wavelength, because neither the frequency nor the speed changes. Keep the water the same depth everywhere, since the speed of ripples depends on the depth.'],
        box: 'Most spreading when the gap is about one wavelength wide; the wavelength itself does not change.',
        ex: ['Ripples of wavelength 1.5 cm reaching a 2 cm gap fan out widely behind it, almost as if the gap were a new point source.',
          'Widen the gap to 10 cm and the waves pass through as a straight-edged beam, spreading only slightly at its edges.',
          'This is why you can hear someone round a doorway but not see them: sound waves are roughly as long as the doorway is wide, while light waves are about a million times shorter.'] }
    ]
  },

  'al-interference': {
    sec: [
      { h: 'Two-source experiments with water, sound and microwaves',
        p: ['**Water.** Two point dippers fixed to the same vibrating bar make two sets of circular ripples that are always in step. Where they overlap, lines of almost calm water fan out from between the dippers, with lines of large waves between them: destructive and constructive interference.',
          '**Sound.** Two loudspeakers a metre or so apart are connected to the same signal generator, so they are coherent. Walking slowly along a line a few metres in front of them, or moving a microphone joined to an oscilloscope, you find loud and quiet regions in turn.',
          '**Microwaves.** One transmitter (λ about 3 cm) faces a metal sheet with two slits a few centimetres apart; the slits act as coherent sources because both are fed by the same wave. A probe detector moved along a line beyond the slits finds maxima and minima, and their spacing gives λ from $w = \\lambda D/d$.'],
        ex: ['Two speakers 1.5 m apart play a 680 hertz note, a wavelength of 0.50 m. Walking along a line 5 m away, you meet a loud region roughly every 1.7 m.',
          'Disconnect one speaker and the quiet places disappear: the pattern needs both sources.',
          'Two separate signal generators set to the same frequency do not work well: their phase difference drifts, so the loud and quiet places wander about.'] },
      { h: 'Measuring a wavelength with a grating',
        p: ['Shine monochromatic light (a laser, or a sodium lamp through a slit) at right angles onto a grating with a known number of lines per metre, $N$, so the line spacing is $d = 1/N$. Measure the angle between the $n$th-order maxima on the left and on the right of the straight-through beam, ideally with a spectrometer, and halve it to get $\\theta$. Then $\\lambda = d\\sin\\theta/n$.',
          'Halving the angle between the two sides means the straight-through direction need not be found exactly, and it partly cancels a small tilt of the grating. Use the highest order you can see: the angle is largest, so the same uncertainty in reading it is a smaller percentage. With a screen instead of a spectrometer, measure the distance $2y$ between the two $n$th-order spots and the distance $D$ to the screen, and use $\\tan\\theta = y/D$; the angles are too big for the small-angle shortcut.'],
        eq: '\\lambda = \\frac{d\\sin\\theta}{n},\\qquad d = \\frac{1}{N}',
        leg: [
          { s: 'λ', m: 'the wavelength of the light', u: 'm', us: 'metres' },
          { s: '<i>d</i>', m: 'the spacing between neighbouring lines of the grating', u: 'm', us: 'metres' },
          { s: 'θ', m: 'the angle of the maximum from the straight-through beam', u: '°', us: 'degrees' },
          { s: '<i>n</i>', m: 'the order of the maximum, a whole number', u: '', us: '' },
          { s: '<i>N</i>', m: 'the number of lines per metre', u: 'm⁻¹', us: 'per metre' }
        ],
        warn: 'Putting the angle between the two nth-order maxima straight into d sin θ = nλ. That angle is 2θ; halve it first.',
        ex: ['A grating has 600 lines per millimetre, so its lines are a six-hundredth of a millimetre apart, 1.67 × 10⁻⁶ m.',
          'The two second-order lines of a sodium lamp are 90.0 degrees apart, so each is 45.0 degrees from the centre, and the wavelength is 1.67 × 10⁻⁶ × sin 45.0° ÷ 2 = 5.89 × 10⁻⁷ m, which is 589 nm.',
          'Putting in 90 degrees instead would give sin 90° = 1 and a wavelength of 833 nm, far too long for yellow light.'] }
    ]
  },

  'al-dc-circuits': {
    sec: [
      { h: 'Circuit symbols',
        p: ['**Supplies, wires and switches.** A cell is a long thin line (the positive terminal) beside a short thick one; a battery is two or more cells in a row, or two cells joined by a dashed line. A power supply is drawn as its two terminals, small open circles; an a.c. supply has a wavy line (∼) between them. A dot marks a junction where wires join; wires that cross without a dot are not connected. A switch is a break in the wire with a hinged line lifted across it, and earth is a line ending in three parallel lines that get shorter.',
          '**Resistors and sensors.** A fixed resistor is a small rectangle. With an arrow drawn diagonally through it, it is a variable resistor; with an arrow pointing at its side (a sliding contact), a potentiometer. A thermistor is a rectangle crossed by a diagonal line with a short flat foot, and a light-dependent resistor is a rectangle with two arrows pointing at it. A heater is a rectangle divided into sections. A diode is a triangle pointing at a short bar (conventional current flows the way the triangle points); with two arrows pointing away from it, it is a light-emitting diode. A capacitor is two parallel plates with a gap.',
          '**Meters and outputs.** An ammeter is a circle with A, a voltmeter a circle with V, and a galvanometer (for tiny currents either way) a circle with an upright arrow; an oscilloscope is a circle with a trace in it. A lamp is a circle with a cross, a motor a circle with M, and a generator a square with G. A loudspeaker is a small rectangle with a cone opening from it, a microphone a circle with a line along one side, an electric bell a dome on two legs, and a buzzer a bowl on two legs.'],
        ex: ['A cell’s long thin line is the positive side. Conventional current leaves from there, goes round the circuit, and comes back to the short thick line.',
          'Two wires crossing on a diagram with no dot are like two roads on a bridge and an underpass: they do not meet.',
          'The variable resistor and the potentiometer are easy to mix up. An arrow through the rectangle means its whole resistance can be changed; an arrow touching its side means a contact sliding along it.'] },
      { h: 'Reading and drawing circuit diagrams',
        p: ['A circuit diagram shows what is connected to what, not where things sit on the bench: wires are drawn as straight lines with square corners, and the length of a wire changes nothing. To read one, follow each path from the positive terminal round to the negative, and note which components carry the same current (series) and which sit between the same two points (parallel).',
          'An **ammeter** goes in series, in the loop itself, so the current being measured flows through it; an ideal ammeter has zero resistance. A **voltmeter** goes in parallel, its leads on either side of the component; an ideal voltmeter has infinite resistance.',
          'Two circuits to know. To measure a cell’s internal resistance, the cell (drawn with a small resistor $r$ inside a dashed box) is in series with an ammeter and a variable resistor, and a voltmeter is across the cell’s terminals. A potential divider is two resistors in series across a supply, with the output taken across one of them.'],
        warn: 'Putting the voltmeter in series. Its huge resistance lets almost no current flow, and it reads nearly the full e.m.f. of the supply.',
        ex: ['Trace the internal-resistance circuit with your finger: from the cell, through the ammeter, through the variable resistor and back. It is one loop, so all three carry the same current.',
          'The voltmeter’s leads touch the two ends of the cell, so it is in parallel with the cell and reads its terminal p.d.',
          'Swap the two meters and the circuit stops working: the voltmeter in the loop blocks the current, and the ammeter across the cell nearly short-circuits it.'] },
      { h: 'Series and parallel resistors from Kirchhoff’s laws',
        p: ['**Series.** There is no junction between the resistors, so by Kirchhoff’s first law the same current $I$ flows through each. Kirchhoff’s second law round the loop says the total p.d. is the sum of the p.d.s: $V = V_1 + V_2 + V_3$. Write each p.d. as current times resistance: $IR = IR_1 + IR_2 + IR_3$. Divide by $I$: $R = R_1 + R_2 + R_3$.',
          '**Parallel.** Kirchhoff’s second law round the loop made by any two branches, which has no e.m.f. in it, gives $V_1 - V_2 = 0$, so every branch has the same p.d. $V$. Kirchhoff’s first law at the junction says $I = I_1 + I_2 + I_3$. Write each current as p.d. over resistance: $\\frac{V}{R} = \\frac{V}{R_1} + \\frac{V}{R_2} + \\frac{V}{R_3}$. Divide by $V$: $\\frac{1}{R} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\frac{1}{R_3}$.'],
        eq: 'R = R_1 + R_2 + \\dots\\ \\text{(series)},\\qquad \\frac{1}{R} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\dots\\ \\text{(parallel)}',
        leg: [
          { s: '<i>R</i>', m: 'the combined resistance', u: 'Ω', us: 'ohms' },
          { s: '<i>R</i><sub>1</sub>, <i>R</i><sub>2</sub>', m: 'the separate resistances', u: 'Ω', us: 'ohms' }
        ],
        ex: ['Put 4.0 ohms and 12 ohms in parallel across 6.0 volts. The branch currents are 1.5 A and 0.50 A, so 2.0 A flows from the supply, and the combined resistance is 6.0 ÷ 2.0 = 3.0 ohms.',
          'The formula agrees: one over R is a quarter plus a twelfth, which is a third, so R is 3.0 ohms.',
          'A common slip is to stop at one third and give the answer as 0.33 ohms: the last step, turning the fraction back over, is easy to forget.'] }
    ]
  },

  'al-particles': {
    sec: [
      { h: 'Alpha scattering and the nuclear atom',
        p: ['Geiger and Marsden fired a narrow beam of alpha particles at a very thin gold foil in a vacuum, and counted how many were scattered at each angle with a detector moved round the foil. Almost all went straight through or were turned by only a few degrees, so the atom is mostly empty space. A tiny fraction were turned through large angles, some by more than 90°, back towards the source. Only a very small region holding nearly all the atom’s mass and all its positive charge could repel them that strongly: the **nucleus**.',
          'In the nuclear model, a nucleus of protons and neutrons, about $10^{-14}$ m across or smaller, is surrounded by orbital electrons spread over a region about $10^{-10}$ m across. A neutral atom has as many electrons as protons.'],
        ex: ['If the nucleus were a marble one centimetre across, the whole atom would be at least a hundred metres across, the size of a football pitch.',
          'That is why almost every alpha particle gets through: it passes far from any nucleus, and the light electrons barely deflect it.',
          'The rare ones that bounce back must have come very close to a nucleus, where the repulsion between two positive charges is enormous.'] },
      { h: 'Nuclide notation and isotopes',
        p: ['A nuclide is written $^{A}_{Z}\\text{X}$, where X is the element’s symbol, $Z$ is the **proton number** and $A$ is the **nucleon number** (protons plus neutrons). The number of neutrons is $A - Z$: $^{235}_{92}\\text{U}$ has 92 protons and 143 neutrons.',
          '**Isotopes** are nuclides of the same element, so with the same number of protons, but with different numbers of neutrons. Carbon-12, $^{12}_{6}\\text{C}$, has 6 neutrons and carbon-14, $^{14}_{6}\\text{C}$, has 8. Their chemistry is the same, because it depends on the electrons, but their masses differ and carbon-14 is radioactive.'],
        eq: '{}^{A}_{Z}\\text{X},\\qquad N = A - Z',
        leg: [
          { s: '<i>A</i>', m: 'the nucleon number, protons plus neutrons', u: '', us: '' },
          { s: '<i>Z</i>', m: 'the proton number', u: '', us: '' },
          { s: '<i>N</i>', m: 'the number of neutrons', u: '', us: '' }
        ],
        ex: ['Uranium-238 and uranium-235 both have 92 protons, because both are uranium. Uranium-238 has 146 neutrons and uranium-235 has 143.',
          'Students sometimes take the top number as the number of neutrons. It counts all the nucleons, so subtract the bottom number to find the neutrons.'] },
      { h: 'Alpha, beta and gamma in decay equations',
        p: ['An **alpha** particle is 2 protons and 2 neutrons, a helium-4 nucleus: mass about 4 u, charge +2e. A **β⁻** particle is a fast electron: mass about 5.5 × 10⁻⁴ u, charge −e. A **β⁺** particle is a positron, the electron’s antiparticle: the same mass, charge +e. A **gamma** ray is a photon of electromagnetic radiation, with no mass and no charge, given off when a nucleus left excited by a decay drops to a lower energy. (1 u, the unified atomic mass unit, is $1.66 \\times 10^{-27}$ kg.)',
          'In a decay equation the nucleon numbers on top and the proton numbers below must each add up to the same on both sides. Alpha: ${}^{238}_{92}\\text{U} \\to {}^{234}_{90}\\text{Th} + {}^{4}_{2}\\alpha$. β⁻: ${}^{90}_{38}\\text{Sr} \\to {}^{90}_{39}\\text{Y} + {}^{0}_{-1}\\text{e} + \\bar{\\nu}_e$. β⁺: ${}^{11}_{6}\\text{C} \\to {}^{11}_{5}\\text{B} + {}^{0}_{+1}\\text{e} + \\nu_e$. A gamma ray changes neither number.'],
        ex: ['Uranium-238 gives out an alpha particle. Top numbers: 238 = 234 + 4. Bottom numbers: 92 = 90 + 2. So it becomes thorium-234.',
          'In beta-minus decay the electron is written with 0 on top and minus 1 below, so the new nucleus needs one more proton for the bottom row to balance: 38 = 39 − 1.',
          'Leaving out the antineutrino loses marks: it does not change either number, but energy and lepton number need it.'] }
    ]
  }
};
