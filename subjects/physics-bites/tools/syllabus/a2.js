/* Physics Bites: additions for Cambridge 9702 A Level statements still missing from the al-* lessons (slice a2).
   Written in our own words; format in README.md. */
module.exports = {
  'al-gravfields': {
    sec: [
      { h: 'A field of force, drawn with field lines',
        p: ['A gravitational field is a region of space in which a mass feels a force. It is a **field of force**, and its strength at a point is defined as the **force per unit mass** on a small mass placed there: $g = F/m$, in N kg⁻¹.',
          'Field lines show the direction of the force on a mass. Around a planet or a point mass they are radial and point inwards, towards the centre, and they spread apart further out, where the field is weaker. Close to the Earth’s surface, over a small region, they are parallel, evenly spaced and vertical: the field there is uniform.'],
        eq: 'g = \\frac{F}{m}',
        warn: 'Gravitational field lines always point towards the mass. There is no repulsion, so they never point outwards.',
        ex: ['A 2.0 kg bag of sugar feels a pull of 19.6 N at the Earth’s surface, so the field strength there is 19.6 ÷ 2.0 = 9.8 newtons per kilogram, whatever the mass you use to test it.',
          'Draw the Earth as a circle with arrows pointing straight in from all sides: the arrows crowd together near the surface and fan out far away, because the field gets weaker.',
          'Zoom in on one playground and the same lines look parallel and evenly spaced, all pointing straight down: a uniform field.'],
        leg: [{ s: '<i>g</i>', m: 'the gravitational field strength', u: 'N kg⁻¹', us: 'newtons per kilogram' },
          { s: '<i>F</i>', m: 'the gravitational force on the mass', u: 'N', us: 'newtons' },
          { s: '<i>m</i>', m: 'the mass placed in the field', u: 'kg', us: 'kilograms' }] },
      { h: 'Why g is almost constant near the surface',
        p: ['At a height $h$ above a planet of radius $R$, the distance from the centre is $r = R + h$, so $g = GM/(R + h)^2$. For everyday heights $h$ is tiny compared with $R$ (6400 km for the Earth), so $r$ hardly changes and neither does $g$.',
          'That is why $g$ is treated as constant, 9.81 N kg⁻¹, for falling objects and projectiles near the ground. It only falls noticeably when $h$ is a sizeable fraction of $R$.'],
        ex: ['Climb 1 km up a mountain and your distance from the Earth’s centre goes from 6400 km to 6401 km, so g falls by only about 0.03 percent.',
          'At the International Space Station, about 400 km up, g is still close to 8.7 newtons per kilogram, roughly nine tenths of its value on the ground.',
          'The slip is to think g is zero in orbit. Astronauts float because they are falling freely with their station, not because gravity has gone.'] }
    ]
  },

  'al-temperature': {
    sec: [
      { h: 'More thermometric properties',
        p: ['Any property that changes steadily and measurably with temperature can be used to make a thermometer. Besides those above, two more are the **density of a liquid** (it falls as the liquid expands) and the **volume of a gas kept at constant pressure** (it rises with temperature).',
          'Each kind of thermometer is calibrated against the same fixed points; between them, different properties need not agree, which is why the thermodynamic scale is defined without reference to any one substance.'],
        ex: ['In a mercury thermometer the same mass of liquid takes up more room when it is warmer, so its density falls and the thread climbs the narrow tube.',
          'Trap some air under a bead of liquid in a thin tube open to the air: the pressure stays constant, and the length of the air column grows as it warms.',
          'A resistance thermometer and a gas thermometer can agree at 0 and 100 degrees Celsius and still differ slightly at 50, because their properties do not change in exactly the same way.'] },
      { h: 'Latent heat of fusion and of vaporisation',
        p: ['The **specific latent heat of fusion** is the energy needed to change unit mass of a substance from solid to liquid without a change of temperature. The **specific latent heat of vaporisation** is the energy needed to change unit mass from liquid to gas without a change of temperature. In both cases $E = mL$.',
          'Vaporisation needs far more energy than fusion: the molecules must be pulled completely apart, with a large increase in their separation, and the gas must push back the atmosphere as it expands.'],
        eq: 'E = mL',
        warn: 'There is no temperature change in $E = mL$. Do not put a $\\Delta\\theta$ in it.',
        ex: ['Melting 0.50 kilograms of ice at 0 degrees Celsius takes 0.50 × 334 000 = 167 000 joules, and the water is still at 0 degrees Celsius at the end.',
          'Boiling away the same 0.50 kilograms of water at 100 degrees Celsius takes 0.50 × 2 260 000 = 1 130 000 joules, nearly seven times as much.',
          'That is why steam at 100 degrees Celsius scalds worse than water at 100 degrees Celsius: as it condenses on your skin it gives out its latent heat as well.'],
        leg: [{ s: '<i>E</i>', m: 'the energy needed for the change of state', u: 'J', us: 'joules' },
          { s: '<i>m</i>', m: 'the mass that changes state', u: 'kg', us: 'kilograms' },
          { s: '<i>L</i>', m: 'the specific latent heat of fusion or of vaporisation', u: 'J kg⁻¹', us: 'joules per kilogram' }] }
    ]
  },

  'al-ideal-gas': {
    sec: [
      { h: 'What an ideal gas is',
        p: ['An ideal gas is one that obeys $pV \\propto T$ exactly, at all pressures, volumes and temperatures, where $T$ is the thermodynamic temperature in kelvin. For $n$ moles this is $pV = nRT$.',
          'Real gases behave almost ideally at low pressure and at temperatures well above the point where they would liquefy.'],
        eq: 'pV = nRT',
        ex: ['One mole of gas at 273 kelvin and 100 kilopascals takes up 8.31 × 273 ÷ 100 000 = 0.0227 cubic metres, about 23 litres.',
          'Heat it to 546 kelvin at the same pressure and the volume doubles, because pV is proportional to the kelvin temperature.',
          'The usual slip is to use degrees Celsius: going from 10 to 20 degrees Celsius does not double the volume, since 283 kelvin to 293 kelvin is a rise of only about 3.5 percent.'],
        leg: [{ s: '<i>p</i>', m: 'the pressure of the gas', u: 'Pa', us: 'pascals' },
          { s: '<i>V</i>', m: 'the volume of the gas', u: 'm³', us: 'cubic metres' },
          { s: '<i>n</i>', m: 'the amount of gas', u: 'mol', us: 'moles' },
          { s: '<i>R</i>', m: 'the molar gas constant, 8.31', u: 'J mol⁻¹ K⁻¹', us: 'joules per mole per kelvin' },
          { s: '<i>T</i>', m: 'the thermodynamic temperature', u: 'K', us: 'kelvin' }] },
      { h: 'Deriving the pressure: one molecule',
        p: ['Take a cube of side $L$ holding one molecule of mass $m$ whose velocity component towards one wall is $c_x$. It hits the wall elastically, so its momentum changes from $+mc_x$ to $-mc_x$: a change of $2mc_x$, given to the wall.',
          'It crosses the box and back, a distance $2L$, before hitting the same wall again, so the time between hits is $2L/c_x$. The average force on the wall is the rate of change of momentum: $F = 2mc_x \\div (2L/c_x) = mc_x^2/L$.',
          'Pressure is force per unit area, so this molecule gives $p = F/L^2 = mc_x^2/L^3 = mc_x^2/V$.'],
        ex: ['A nitrogen molecule of mass 4.65 × 10⁻²⁶ kilograms moving at 500 metres per second towards a wall bounces straight back, so the wall gains 2 × 4.65 × 10⁻²⁶ × 500, about 4.7 × 10⁻²³ kilogram metres per second, from each hit.',
          'In a box 0.10 metres wide it comes back every 0.20 ÷ 500 = 4 × 10⁻⁴ seconds, so on average it pushes on the wall with about 1.2 × 10⁻¹⁹ newtons.',
          'The usual slip is to take the momentum change as mc instead of 2mc: the molecule stops and then moves off again just as fast.'] },
      { h: 'Deriving the pressure: all N molecules',
        p: ['Adding up all $N$ molecules, each with its own $c_x$: $p = \\frac{m}{V}(c_{x1}^2 + c_{x2}^2 + \\dots) = \\frac{Nm\\langle c_x^2\\rangle}{V}$, where $\\langle c_x^2\\rangle$ is the mean of $c_x^2$.',
          'For each molecule $c^2 = c_x^2 + c_y^2 + c_z^2$. The motion is random, so no direction is special and the three means are equal: $\\langle c_x^2\\rangle = \\frac{1}{3}\\langle c^2\\rangle$.',
          'So $p = \\frac{Nm\\langle c^2\\rangle}{3V}$, which gives $pV = \\frac{1}{3}Nm\\langle c^2\\rangle$. Since $Nm/V$ is the density, this is also $p = \\frac{1}{3}\\rho\\langle c^2\\rangle$.'],
        eq: 'pV = \\frac{1}{3}Nm\\langle c^2\\rangle',
        box: 'Momentum change $2mc_x$, time between hits $2L/c_x$, force $mc_x^2/L$, pressure $mc_x^2/V$; sum over $N$ and use $\\langle c_x^2\\rangle = \\frac{1}{3}\\langle c^2\\rangle$.',
        ex: ['Air has a density of about 1.2 kilograms per cubic metre at a pressure of 100 kilopascals, so the mean square speed is 3 × 100 000 ÷ 1.2 = 250 000, and the root mean square speed is 500 metres per second.',
          'The factor of one third comes from sharing the motion equally between three directions: only the part of each molecule’s velocity towards a wall pushes on that wall.',
          'Mean square speed means square each speed first, then take the mean. Squaring the mean speed gives a smaller, wrong answer.'],
        leg: [{ s: '<i>p</i>', m: 'the pressure of the gas', u: 'Pa', us: 'pascals' },
          { s: '<i>V</i>', m: 'the volume of the container', u: 'm³', us: 'cubic metres' },
          { s: '<i>N</i>', m: 'the number of molecules', u: '', us: '' },
          { s: '<i>m</i>', m: 'the mass of one molecule', u: 'kg', us: 'kilograms' },
          { s: '⟨<i>c</i><sup>2</sup>⟩', m: 'the mean square speed of the molecules', u: 'm² s⁻²', us: 'square metres per second squared' }] }
    ]
  },

  'al-shm': {
    sec: [
      { h: 'The words for an oscillation',
        p: ['The **displacement** $x$ is the distance from the equilibrium position, in a given direction. The **amplitude** $x_0$ is the largest displacement. The **period** $T$ is the time for one complete oscillation, and the **frequency** $f$ is the number of oscillations per unit time, so $f = 1/T$.',
          'The **angular frequency** $\\omega$ is $2\\pi$ times the frequency, in rad s⁻¹: one oscillation counts as $2\\pi$ radians. The **phase difference** between two oscillations of the same frequency is how far one is ahead of the other, as a fraction of a cycle written as an angle: a time lag $\\Delta t$ gives $2\\pi\\,\\Delta t/T$ radians, or $360^\\circ \\times \\Delta t/T$.'],
        eq: '\\omega = 2\\pi f = \\frac{2\\pi}{T}',
        ex: ['A child on a swing takes 2.5 seconds for each full swing, so the frequency is 0.40 hertz and the angular frequency is 2π × 0.40, about 2.5 radians per second.',
          'Two pendulums with the same period, one reaching the end of its swing a quarter of a period after the other, are π over 2 radians, or 90 degrees, out of phase.',
          'Half a period apart is π radians: they move in opposite directions at every moment, which is called antiphase.'],
        leg: [{ s: 'ω', m: 'the angular frequency', u: 'rad s⁻¹', us: 'radians per second' },
          { s: '<i>f</i>', m: 'the frequency', u: 'Hz', us: 'hertz' },
          { s: '<i>T</i>', m: 'the period', u: 's', us: 'seconds' }] },
      { h: 'Starting the clock at the centre',
        p: ['If timing starts as the object passes through equilibrium, the displacement is $x = x_0\\sin\\omega t$. Its velocity is then $v = v_0\\cos\\omega t$, with maximum speed $v_0 = \\omega x_0$ at the centre.',
          'If timing starts at an extreme, $x = x_0\\cos\\omega t$ and $v = -v_0\\sin\\omega t$. Either way, at displacement $x$ the speed is $v = \\pm\\omega\\sqrt{x_0^2 - x^2}$: largest at $x = 0$ and zero at $x = \\pm x_0$.'],
        eq: 'v = v_0\\cos\\omega t',
        ex: ['A mass oscillates with amplitude 0.050 metres and angular frequency 20 radians per second, timed from the centre. Its maximum speed is 20 × 0.050 = 1.0 metre per second.',
          'After 0.050 seconds, ωt is 1.0 radian, so the speed is 1.0 × cos 1.0, about 0.54 metres per second.',
          'Set your calculator to radians: ωt is an angle in radians, and degrees give nonsense.'],
        leg: [{ s: '<i>v</i>', m: 'the velocity at time <i>t</i>', u: 'm/s', us: 'metres per second' },
          { s: '<i>v</i><sub>0</sub>', m: 'the maximum speed, ω<i>x</i><sub>0</sub>', u: 'm/s', us: 'metres per second' },
          { s: 'ω', m: 'the angular frequency', u: 'rad s⁻¹', us: 'radians per second' },
          { s: '<i>t</i>', m: 'the time since passing the centre', u: 's', us: 'seconds' },
          { s: '<i>x</i><sub>0</sub>', m: 'the amplitude', u: 'm', us: 'metres' }] },
      { h: 'Graphs of SHM',
        p: ['Against time, displacement, velocity and acceleration are all sine or cosine curves with the same period. Velocity is the gradient of the displacement–time graph, so it is a quarter of a cycle ($\\pi/2$) ahead of the displacement. Acceleration is the gradient of the velocity–time graph, a further $\\pi/2$ ahead, so it is in antiphase with the displacement.',
          'Plotted against displacement, the acceleration is a straight line through the origin with a negative gradient, $-\\omega^2$, running from $x = -x_0$ to $x = +x_0$. That straight line is the test for SHM.'],
        ex: ['Where the displacement graph peaks, its gradient is zero, so the velocity is zero there, and the acceleration is at its most negative.',
          'Where the displacement graph crosses zero it is steepest, so the speed is greatest and the acceleration is zero.',
          'On an acceleration against displacement graph with a gradient of minus 400, ω squared is 400, so ω is 20 radians per second and the period is 2π ÷ 20, about 0.31 seconds.'] }
    ]
  },

  'al-efields': {
    sec: [
      { h: 'A field of force',
        p: ['An electric field is a region of space in which a charge feels a force. Like a gravitational field it is a **field of force**, but it acts on charge rather than mass, and it can attract or repel. Its strength is defined as the force per unit positive charge: $E = F/q$.'],
        ex: ['A charge of 2.0 microcoulombs feels a force of 0.010 newtons at a point, so the field strength there is 0.010 ÷ 0.0000020 = 5000 newtons per coulomb.',
          'A negative charge at the same point feels a force of the same size the other way, against the field lines.',
          'The field is there whether or not you put a charge in it; the test charge only shows it up.'] }
    ]
  },

  'al-capacitors': {
    sec: [
      { h: 'Capacitance, and the isolated sphere',
        p: ['Capacitance is the charge stored per unit potential difference: $C = Q/V$. For a parallel-plate capacitor, $Q$ is the charge on one plate and $V$ the p.d. between the plates.',
          'A single isolated conducting sphere also has a capacitance. A charge $Q$ on a sphere of radius $r$ acts, from outside, like a point charge at its centre, so the sphere’s potential, measured from zero at infinity, is $V = Q/(4\\pi\\varepsilon_0 r)$. Then $C = Q/V = 4\\pi\\varepsilon_0 r$: it grows with the radius.'],
        eq: 'C = 4\\pi\\varepsilon_0 r',
        ex: ['A metal sphere of radius 10 centimetres has a capacitance of 4π × 8.85 × 10⁻¹² × 0.10, about 11 picofarads.',
          'Charge it to 20 000 volts, like the dome of a small Van de Graaff generator, and it holds only about 0.22 microcoulombs.',
          'Even the whole Earth, treated as a sphere of radius 6400 kilometres, has a capacitance of only about 0.7 millifarads.'],
        leg: [{ s: '<i>C</i>', m: 'the capacitance of the sphere', u: 'F', us: 'farads' },
          { s: 'ε<sub>0</sub>', m: 'the permittivity of free space, 8.85 × 10⁻¹²', u: 'F m⁻¹', us: 'farads per metre' },
          { s: '<i>r</i>', m: 'the radius of the sphere', u: 'm', us: 'metres' }] },
      { h: 'Deriving the rules for combining capacitors',
        p: ['**In parallel**, every capacitor has the same p.d. $V$ across it. The total charge stored is the sum: $Q = Q_1 + Q_2 = C_1V + C_2V$. Dividing by $V$, the combined capacitance is $C = Q/V = C_1 + C_2$.',
          '**In series**, the same charge $Q$ is on each capacitor: the plates joined between them are isolated, so the charge pushed onto one is matched by an equal and opposite charge on the other. The p.d.s add: $V = V_1 + V_2 = Q/C_1 + Q/C_2$. Dividing by $Q$, $1/C = V/Q = 1/C_1 + 1/C_2$.'],
        box: 'Parallel: same $V$, charges add, $C = C_1 + C_2$. Series: same $Q$, p.d.s add, $1/C = 1/C_1 + 1/C_2$.',
        ex: ['Put a 2.0 microfarad and a 3.0 microfarad capacitor in parallel across 10 volts: they store 20 and 30 microcoulombs, 50 in all, so together they act as 5.0 microfarads.',
          'In series across the same 10 volts, they each hold the same charge, and 1 over C is a half plus a third, so C is 1.2 microfarads and each holds 12 microcoulombs.',
          'Check the series answer: 12 ÷ 2.0 is 6 volts and 12 ÷ 3.0 is 4 volts, which add to the 10 volts of the supply.'] }
    ]
  },

  'al-bfields': {
    sec: [
      { h: 'Magnetic fields and flux density',
        p: ['A magnetic field is a region of space in which a moving charge, a current-carrying conductor or a magnetic pole feels a force. It is a **field of force**, produced by moving charges (electric currents) or by permanent magnets.',
          'The **magnetic flux density** $B$ is the force per unit current per unit length on a straight wire placed at right angles to the field: $B = F/(IL)$. Its unit is the tesla, T, equal to N A⁻¹ m⁻¹.'],
        eq: 'B = \\frac{F}{IL}',
        ex: ['A 0.20 metre wire carrying 3.0 amps at right angles to a field feels a force of 0.030 newtons, so the flux density is 0.030 ÷ (3.0 × 0.20) = 0.050 teslas.',
          'Turn the wire to lie along the field and the force drops to zero, which is why the definition insists on right angles.',
          'A fridge magnet gives a few millitesla close up; the Earth’s field is only about 50 microtesla.'],
        leg: [{ s: '<i>B</i>', m: 'the magnetic flux density', u: 'T', us: 'teslas' },
          { s: '<i>F</i>', m: 'the force on the wire', u: 'N', us: 'newtons' },
          { s: '<i>I</i>', m: 'the current in the wire', u: 'A', us: 'amps' },
          { s: '<i>L</i>', m: 'the length of wire in the field', u: 'm', us: 'metres' }] },
      { h: 'Measuring B with a Hall probe',
        p: ['A Hall probe is a thin slice of semiconductor with a constant current through it. Held in a field, it gives a Hall voltage $V_H = BI/(ntq)$, so at constant current $V_H$ is proportional to $B$.',
          'Hold the probe with its flat face at right angles to the field: turn it until the reading is largest, since it only measures the part of $B$ perpendicular to the face. It is calibrated beforehand in a known field. A semiconductor is used because its number density of charge carriers $n$ is small, so the carriers drift faster and $V_H$ is large enough to measure.'],
        ex: ['Move a Hall probe slowly into the gap of a magnet and watch the reading rise; rotate it and the reading falls to zero when the face lies along the field lines.',
          'If the probe reads 6.0 millivolts in a calibration field of 0.20 teslas, a reading of 4.5 millivolts at the same current means 0.15 teslas.',
          'In a copper slice the same current gives a Hall voltage thousands of times smaller, because copper has so many more free electrons per cubic metre.'] },
      { h: 'Why parallel currents attract',
        p: ['Each current-carrying wire sits in the magnetic field of the other. The field lines of a long straight wire are circles around it (right-hand grip rule), so at the second wire that field is at right angles to its current, and it feels a force $F = BIL$. Fleming’s left-hand rule gives the direction.',
          'Example: two vertical wires on the page, both carrying current upwards. The left wire’s field at the right wire points into the page, so with current up and field into the page the left-hand rule gives a force to the left: towards the other wire. By the same reasoning, or Newton’s third law, the left wire is pulled to the right. Currents in the same direction attract; reverse one and they repel.'],
        ex: ['Two long wires 5.0 centimetres apart each carry 10 amps the same way. The first wire’s field at the second is about 40 microtesla, so each metre of the second wire is pulled towards the first with about 0.4 millinewtons.',
          'Reverse one current and the field at the other wire is unchanged, but its current now runs the other way, so the left-hand rule turns the force round: they push apart.',
          'The forces on the two wires are equal and opposite even if the currents are different, as Newton’s third law requires.'] }
    ]
  },

  'al-induction': {
    sec: [
      { h: 'Showing induction in the lab',
        p: ['Connect a coil to a sensitive centre-zero galvanometer and push a bar magnet into it. The needle flicks one way while the magnet moves, returns to zero when the magnet is held still, and flicks the other way as it is pulled out. An e.m.f. is induced only while the flux linking the coil is changing.',
          'Use Lenz’s law on the direction: as a north pole goes in, the current makes the near end of the coil a north pole, which repels the magnet, so you must do work to push it. The size of the e.m.f. grows with the speed of the magnet (the rate of change of flux), the strength of the magnet, the number of turns and the area of the coil.'],
        ex: ['Push the magnet in slowly and the needle barely moves; push it in fast and the needle swings much further, though the same total flux has changed.',
          'Hold the magnet still deep inside the coil and the reading is zero, however strong the magnet: no change, no e.m.f.',
          'Double the number of turns and the deflection doubles for the same movement, because the flux linkage changes twice as fast.'] }
    ]
  },

  'al-photoelectric': {
    sec: [
      { h: 'Threshold wavelength',
        p: ['The threshold frequency $f_0 = \\phi/h$ is the lowest frequency that can release photoelectrons. The matching **threshold wavelength** $\\lambda_0$ is the longest wavelength that can release them: $\\lambda_0 = c/f_0 = hc/\\phi$. Longer wavelengths mean lower-energy photons, so light with $\\lambda > \\lambda_0$ frees no electrons, however intense it is.'],
        eq: '\\lambda_0 = \\frac{hc}{\\phi}',
        ex: ['Sodium has a work function of 2.3 electronvolts, 3.7 × 10⁻¹⁹ joules, so its threshold wavelength is 6.63 × 10⁻³⁴ × 3.00 × 10⁸ ÷ 3.7 × 10⁻¹⁹, about 540 nanometres.',
          'Blue light at 450 nanometres frees electrons from sodium, but red light at 650 nanometres does not, however bright the lamp.',
          'Watch the direction: the threshold frequency is a minimum, but the threshold wavelength is a maximum.'],
        leg: [{ s: 'λ<sub>0</sub>', m: 'the threshold wavelength', u: 'm', us: 'metres' },
          { s: '<i>h</i>', m: 'the Planck constant', u: 'J s', us: 'joule seconds' },
          { s: '<i>c</i>', m: 'the speed of light', u: 'm/s', us: 'metres per second' },
          { s: 'φ', m: 'the work function of the metal', u: 'J', us: 'joules' }] }
    ],
    fix: [['**What the experiment does and does not prove.** It proves that light and electrons exchange energy in lumps of hf. It does not by itself prove that light consists of particles: treating the light as a classical wave and only the electrons quantum-mechanically also predicts a threshold and prompt emission (Lamb and Scully, 1969). The decisive evidence for photons came later, from experiments such as antibunching (1977), where a classical wave gives the wrong statistics.',
      '**Particle or wave?** The photoelectric effect is the evidence that electromagnetic radiation has a particulate nature: it arrives as photons, each of energy hf, and one photon is absorbed by one electron. Interference and diffraction are the evidence that it also has a wave nature. Neither picture on its own explains everything light does.']],
    // its model answer says the effect does not show photons; 9702 takes it as the evidence for them
    drop: ['Does the photoelectric effect on its own prove that light is made of photons?']
  },

  'al-nuclear': {
    sec: [
      { h: 'Nuclear equations',
        p: ['A nuclear reaction is written with each nucleus labelled by its nucleon number $A$ at the top and its proton number $Z$ at the bottom, $^{A}_{Z}\\mathrm{X}$. Rutherford’s first artificial transmutation, alpha particles striking nitrogen, is $^{14}_{7}\\mathrm{N} + ^{4}_{2}\\mathrm{He} \\to\\ ^{17}_{8}\\mathrm{O} + ^{1}_{1}\\mathrm{H}$.',
          'Both numbers are conserved: the top numbers add to the same total on each side (14 + 4 = 17 + 1), and so do the bottom ones (7 + 2 = 8 + 1). Useful labels: a neutron $^{1}_{0}\\mathrm{n}$, a proton $^{1}_{1}\\mathrm{p}$, an alpha particle $^{4}_{2}\\mathrm{He}$, a beta-minus particle $^{0}_{-1}\\mathrm{e}$.'],
        box: 'Nucleon number and proton number are each conserved in a nuclear equation.',
        ex: ['Try this one: beryllium-9, proton number 4, is hit by an alpha particle and becomes carbon-12, proton number 6, plus one more particle.',
          'The top numbers give 9 + 4 = 12 + A, so A is 1; the bottom numbers give 4 + 2 = 6 + Z, so Z is 0. The missing particle is a neutron, which is how Chadwick found it in 1932.',
          'For fission, uranium-235 plus a neutron giving barium-141, krypton-92 and three neutrons balances too: 236 nucleons and 92 protons on each side.'] }
    ]
  },

  'al-medical': {
    sec: [
      { h: 'Ultrasound is attenuated too',
        p: ['Ultrasound loses intensity as it travels through tissue, by absorption and scattering, in the same exponential way as X-rays: $I = I_0e^{-\\mu x}$, where $\\mu$ is the attenuation coefficient of the tissue for ultrasound. It is larger at higher frequencies, so high-frequency scans show finer detail but cannot reach as deep.',
          'An echo from a boundary at depth $d$ has travelled $2d$ through tissue, so it is weakened twice over, on the way in and on the way back.'],
        eq: 'I = I_0e^{-\\mu x}',
        ex: ['Take soft tissue with an attenuation coefficient of 35 per metre. After 5.0 centimetres, the intensity has fallen to e to the power minus 35 × 0.050, which is e to the minus 1.75, about 17 percent.',
          'The echo from that depth travels 10 centimetres in all, so only about 3 percent comes back, before counting how little is reflected at the boundary.',
          'The slip is to use only the depth: the pulse goes there and back, so x is twice the depth.'],
        leg: [{ s: '<i>I</i>', m: 'the intensity after a thickness <i>x</i>', u: 'W m⁻²', us: 'watts per square metre' },
          { s: '<i>I</i><sub>0</sub>', m: 'the intensity going in', u: 'W m⁻²', us: 'watts per square metre' },
          { s: 'μ', m: 'the attenuation coefficient of the tissue', u: 'm⁻¹', us: 'per metre' },
          { s: '<i>x</i>', m: 'the distance travelled through the tissue', u: 'm', us: 'metres' }] },
      { h: 'Contrast in X-ray images',
        p: ['An X-ray image is a map of how much of the beam got through: where more X-rays reach the detector, the image is blacker. **Contrast** is the difference in the degree of blackening between neighbouring regions of the image. It is good when the tissues have very different attenuation coefficients, as bone and soft tissue do, and poor between soft tissues, whose coefficients are similar.',
          'To show soft organs, a **contrast medium** is used: a substance with a high proton number, which absorbs X-rays strongly. A barium meal outlines the stomach and intestines; an iodine compound injected into the blood outlines blood vessels.'],
        ex: ['On a chest X-ray the ribs look white and the lungs dark, because bone absorbs far more of the beam than air-filled lung tissue.',
          'The stomach wall barely shows against the organs around it, but after a barium meal the stomach lining stands out sharply in white.',
          'The usual slip is to say contrast means brightness. It is the difference in blackening between two areas, not how dark the whole image is.'] }
    ]
  }
};
