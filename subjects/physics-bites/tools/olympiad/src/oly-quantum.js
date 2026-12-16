module.exports = {
  index: { s: 'Q', t: 'Quantum and modern physics', d: 'Photons and their momentum, the photoelectric and Compton effects, matter waves, the Bohr atom, uncertainty estimates and nuclear binding energy.' },
  data: {
    ideas: [
      {
        h: 'Photons carry energy and momentum',
        p: [
          'Light comes in packets, called photons. Each has energy E = hf = hc/λ, and since a photon has no mass, E = pc gives it a momentum p = h/λ. A handy number: hc = 1240 eV nm, so a 500 nm photon carries about 2.5 eV.',
          'A beam of intensity I delivers momentum at a rate I/c per unit area. If the surface absorbs the light, that is the pressure on it. If it reflects the light straight back, the momentum of each photon is reversed, so the change is twice as big and the pressure is 2I/c.'
        ],
        f: '<i>E</i> = <i>h</i><i>f</i> = <span class="fr"><span><i>h</i><i>c</i></span><span>λ</span></span>,<span class="q1"></span> <i>p</i> = <span class="fr"><span><i>h</i></span><span>λ</span></span>,<span class="q2"></span> <i>P</i><sub><span class="up">rad</span></sub> = <span class="fr"><span><i>I</i></span><span><i>c</i></span></span> <span class="up">(absorbed)</span>, <span class="fr"><span>2<i>I</i></span><span><i>c</i></span></span> <span class="up">(reflected)</span>',
        x: {
          q: 'A solar sail of area 100 m² faces the Sun near the Earth, where the intensity is 1.36 kW/m². It reflects all the light straight back. Find the force on it, and the acceleration of a 10.0 kg craft.',
          s: [
            'For a perfect reflector the pressure is 2I/c = 2 × 1360 ÷ 3.00 × 10⁸ = 9.07 × 10⁻⁶ Pa.',
            'F = pressure × area = 9.07 × 10⁻⁶ × 100 = 9.07 × 10⁻⁴ N.',
            'a = F/m = 9.07 × 10⁻⁵ m/s². That is tiny, but it never stops, so after a year the craft would be moving about 2.9 km/s faster.'
          ],
          a: '9.07 × 10⁻⁴ N; 9.07 × 10⁻⁵ m/s²'
        }
      },
      {
        h: 'The photoelectric effect',
        p: [
          'Light shining on a metal can knock out electrons, but only if its frequency is above a threshold, however bright it is. Einstein explained this: one photon gives all its energy to one electron. The electron needs at least the work function φ to escape, and the rest is kinetic energy.',
          'The fastest electrons are stopped by a reverse voltage V<sub>s</sub> with eV<sub>s</sub> equal to their kinetic energy. A brighter beam has more photons, so more electrons, but each still has the same maximum energy. A graph of V<sub>s</sub> against f is a straight line of gradient h/e.'
        ],
        f: '<i>h</i><i>f</i> = φ + <i>e</i><i>V</i><sub><span class="up">s</span></sub>',
        x: {
          q: 'Light of wavelength 250 nm falls on a metal with a work function of 2.30 eV. Find the stopping potential.',
          s: [
            'Photon energy: E = hc/λ = 1243 eV nm ÷ 250 nm = 4.97 eV.',
            'Maximum kinetic energy: 4.97 − 2.30 = 2.67 eV.',
            'An electron with 2.67 eV is stopped by 2.67 V, so V<sub>s</sub> = 2.67 V.'
          ],
          a: '2.67 V'
        }
      },
      {
        h: 'Compton scattering: photons bounce off electrons',
        p: [
          'When X-rays scatter off nearly free electrons, the scattered X-rays have a longer wavelength. Treat it as a collision between a photon and an electron at rest, conserving energy and momentum relativistically. The shift depends only on the scattering angle θ.',
          'The constant h/m<sub>e</sub>c = 2.43 pm is called the Compton wavelength of the electron. The largest shift, twice this, comes from scattering straight back. The shift is the same for all wavelengths, so it only stands out for X-rays and gamma rays, whose wavelengths are a few picometres.'
        ],
        f: 'Δλ = <span class="fr"><span><i>h</i></span><span><i>m</i><sub><span class="up">e</span></sub><i>c</i></span></span>(1 − <span class="up">cos</span>θ)',
        x: {
          q: 'X-rays of wavelength 71.0 pm scatter off electrons at 90.0°. Find the scattered wavelength and the kinetic energy of the recoiling electron.',
          s: [
            'At 90.0°, cos θ = 0, so Δλ = h/m<sub>e</sub>c = 6.63 × 10⁻³⁴ ÷ (9.11 × 10⁻³¹ × 3.00 × 10⁸) = 2.43 pm. The new wavelength is 73.4 pm.',
            'The electron gets the energy the photon lost: K = hc(1/λ − 1/λ′).',
            'K = 1.99 × 10⁻²⁵ × (1/71.0 × 10⁻¹² − 1/73.4 × 10⁻¹²) = 9.26 × 10⁻¹⁷ J, which is 578 eV.'
          ],
          a: '73.4 pm; about 578 eV'
        }
      },
      {
        h: 'Matter waves and the particle in a box',
        p: [
          'De Broglie proposed that particles have a wavelength too, λ = h/p. An electron accelerated from rest through a potential difference V has kinetic energy eV, so p = √(2m<sub>e</sub>eV). At 100 V, λ is about 0.12 nm, similar to the spacing of atoms in a crystal, which is why crystals diffract electrons.',
          'Trap a particle in a box of width L and its wave must have nodes at the walls, like a string fixed at both ends. So λ = 2L/n, p = nh/2L, and the energy p²/2m can only take the values n²h²/8mL². Squeezing a particle into a smaller box raises its lowest energy. That is the confinement energy.'
        ],
        f: 'λ = <span class="fr"><span><i>h</i></span><span><i>p</i></span></span> = <span class="fr"><span><i>h</i></span><span>√<span class="sq">2<i>m</i><i>e</i><i>V</i></span></span></span>,<span class="q2"></span> <i>E</i><sub><i>n</i></sub> = <span class="fr"><span><i>n</i><sup>2</sup><i>h</i><sup>2</sup></span><span>8<i>m</i><i>L</i><sup>2</sup></span></span>',
        x: {
          q: 'Find the de Broglie wavelength of an electron accelerated from rest through 100 V.',
          s: [
            'K = eV = 1.60 × 10⁻¹⁹ × 100 = 1.60 × 10⁻¹⁷ J.',
            'p = √(2m<sub>e</sub>K) = √(2 × 9.11 × 10⁻³¹ × 1.60 × 10⁻¹⁷) = 5.40 × 10⁻²⁴ kg m/s.',
            'λ = h/p = 6.63 × 10⁻³⁴ ÷ 5.40 × 10⁻²⁴ = 1.23 × 10⁻¹⁰ m, which is 0.123 nm.'
          ],
          a: '0.123 nm'
        }
      },
      {
        h: 'The Bohr model of hydrogen',
        p: [
          'Bohr kept the electron on a circular orbit held by the Coulomb force, but allowed only orbits whose angular momentum is a whole number of ħ = h/2π. This gives radii r<sub>n</sub> = n²a₀, with a₀ = 0.0529 nm, and energies E<sub>n</sub> = −13.6 eV/n².',
          'The electron gives out a photon when it drops from a higher level to a lower one, with hf equal to the difference in energy. Drops to n = 1 give the ultraviolet Lyman series, and drops to n = 2 give the visible Balmer series. For a nucleus of charge Ze with one electron, every energy is multiplied by Z².'
        ],
        f: '<i>E</i><sub><i>n</i></sub> = −<span class="fr"><span>13.6 eV</span><span><i>n</i><sup>2</sup></span></span> <i>Z</i><sup>2</sup>,<span class="q1"></span> <i>r</i><sub><i>n</i></sub> = <span class="fr"><span><i>n</i><sup>2</sup></span><span><i>Z</i></span></span><i>a</i><sub>0</sub>,<span class="q2"></span> <i>h</i><i>f</i> = <i>E</i><sub><span class="up">upper</span></sub> − <i>E</i><sub><span class="up">lower</span></sub>',
        x: {
          q: 'Find the wavelength of the photon emitted when a hydrogen atom drops from n = 3 to n = 2.',
          s: [
            'ΔE = 13.6 × (1/2² − 1/3²) = 13.6 × 5/36 = 1.89 eV.',
            'λ = hc/ΔE = 1243 eV nm ÷ 1.89 eV = 658 nm.',
            'This is the red hydrogen-alpha line. The measured value is 656 nm; the small difference comes from rounding the constants and from the motion of the proton.'
          ],
          a: 'About 658 nm, in the red'
        }
      },
      {
        h: 'Uncertainty estimates and nuclear binding',
        p: [
          'Heisenberg’s principle, Δx Δp ≥ ħ/2, says a particle confined to a region of size r must have a momentum of at least about ħ/r, and so a kinetic energy of about ħ²/2mr². This gives quick estimates. An electron squeezed near a proton has its kinetic energy rise as 1/r² while its potential energy falls as −1/r, and the best compromise is the size and energy of the hydrogen atom.',
          'A nucleon trapped in a nucleus a few femtometres across has a confinement energy of a few MeV, which is why nuclear energies are measured in MeV. The mass of a nucleus is less than the total mass of its separate protons and neutrons. This mass defect, times c², is the binding energy, the energy needed to pull the nucleus apart. One atomic mass unit is worth 931.5 MeV.'
        ],
        f: 'Δ<i>x</i> Δ<i>p</i> ≥ <span class="fr"><span>ħ</span><span>2</span></span>,<span class="q2"></span> <i>B</i> = [<i>Z</i><i>m</i><sub><span class="up">H</span></sub> + (<i>A</i> − <i>Z</i>)<i>m</i><sub><span class="up">n</span></sub> − <i>m</i><sub><span class="up">atom</span></sub>]<i>c</i><sup>2</sup>',
        x: {
          q: 'A helium-4 atom has a mass of 4.002603 u. A hydrogen-1 atom has a mass of 1.007825 u and a neutron 1.008665 u. Find the binding energy of the helium-4 nucleus and the binding energy per nucleon.',
          s: [
            'Using atomic masses, the electrons cancel: two hydrogen atoms and two neutrons have a mass of 2 × 1.007825 + 2 × 1.008665 = 4.032980 u.',
            'Mass defect = 4.032980 − 4.002603 = 0.030377 u.',
            'B = 0.030377 × 931.5 MeV = 28.3 MeV, which is 7.07 MeV per nucleon.'
          ],
          a: '28.3 MeV; 7.07 MeV per nucleon'
        }
      }
    ],
    qs: [
      {
        q: 'Light of one frequency, above the threshold, falls on a metal. The light is made brighter. What happens?',
        o: ['More electrons are emitted, with the same maximum kinetic energy.', 'The same number of electrons are emitted, but faster.', 'More electrons are emitted, and faster.', 'Nothing changes.'],
        a: 0,
        w: ['', 'Each electron still takes the energy of one photon, which depends only on the frequency.', 'Brightness means more photons, not more energetic ones, so the maximum speed is unchanged.', 'More photons per second release more electrons per second.'],
        e: 'Brighter light has more photons of the same energy hf. Each photon frees at most one electron, with at most hf − φ of kinetic energy.'
      },
      {
        q: 'At which scattering angle is the Compton shift largest?',
        o: ['180°', '90°', '0°', '45°'],
        a: 0,
        w: ['', 'At 90° the shift is h/mc, only half the largest value.', 'At 0° the photon carries straight on with no shift.', 'At 45° the shift is only 0.29h/mc.'],
        e: 'Δλ = (h/mc)(1 − cos θ) is largest when cos θ = −1, that is when the photon bounces straight back, giving 2h/mc.'
      },
      {
        q: 'An electron and a proton have the same kinetic energy, well below their rest energies. Which has the shorter de Broglie wavelength?',
        o: ['The proton', 'The electron', 'They are equal.', 'It depends on the energy.'],
        a: 0,
        w: ['', 'The electron, being lighter, has less momentum at the same energy, so a longer wavelength.', 'Equal energies do not mean equal momenta: p = √(2mK).', 'The ratio of the wavelengths is √(m_p/m_e) whatever the energy, as long as it is non-relativistic.'],
        e: 'λ = h/√(2mK). At the same K, the heavier proton has about 43 times more momentum and so a wavelength about 43 times shorter.'
      },
      {
        q: 'In the Bohr model of hydrogen, how do the orbit radius and the energy depend on n?',
        o: ['r ∝ n², E ∝ −1/n²', 'r ∝ n, E ∝ −1/n', 'r ∝ n², E ∝ −n²', 'r ∝ 1/n², E ∝ −1/n²'],
        a: 0,
        w: ['', 'Quantising the angular momentum gives r growing as n², not n.', 'Higher levels are less tightly bound, so E rises towards zero as n grows.', 'Orbits get bigger, not smaller, for higher n.'],
        e: 'From mvr = nħ and the Coulomb force, r<sub>n</sub> = n²a₀ and E<sub>n</sub> = −13.6 eV/n².'
      }
    ]
  },
  lesson: {
    big: 'At small scales light behaves as particles and particles behave as waves. A handful of relations, E = hf, p = h/λ and the uncertainty principle, explain why metals emit electrons, why atoms have sharp spectral lines, how big atoms are and why nuclear energies are a million times larger than chemical ones. Olympiad problems test whether you can combine these with conservation laws and quick estimates.',
    sec: [
      {
        h: 'Photons, momentum and radiation pressure',
        p: [
          'A photon of wavelength λ has energy hc/λ and momentum h/λ. Remember hc ≈ 1240 eV nm, because it turns wavelengths in nanometres straight into energies in electronvolts.',
          'A beam of power P carries momentum at a rate P/c. Absorbed, it pushes with force P/c; reflected straight back, with 2P/c. At an angle θ to the normal, a mirror of area A in a beam of intensity I catches a power IA cos θ, and only the normal part of each photon’s momentum is reversed. So the force is 2IA cos²θ/c: one cos θ for the light caught and one for the part of the momentum that changes.'
        ],
        eq: '<i>F</i><sub><span class="up">absorbed</span></sub> = <span class="fr"><span><i>P</i></span><span><i>c</i></span></span>,<span class="q2"></span> <i>F</i><sub><span class="up">reflected</span></sub> = <span class="fr"><span>2<i>P</i></span><span><i>c</i></span></span>'
      },
      {
        h: 'The photoelectric effect',
        p: [
          'Three facts could not be explained by waves. There is a threshold frequency below which nothing happens, however intense the light. The maximum kinetic energy depends on the frequency but not on the intensity. And emission starts at once, without the delay a wave would need to build up enough energy.',
          'Einstein’s equation hf = φ + eV<sub>s</sub> explains all three. Plot V<sub>s</sub> against f: the gradient is h/e, and the intercept on the frequency axis is the threshold frequency φ/h. Two measurements at different wavelengths are enough to find both h and φ.'
        ],
        eq: '<i>V</i><sub><span class="up">s</span></sub> = <span class="fr"><span><i>h</i></span><span><i>e</i></span></span><i>f</i> − <span class="fr"><span>φ</span><span><i>e</i></span></span>'
      },
      {
        h: 'Compton scattering',
        p: [
          'A photon of wavelength λ collides with an electron at rest and leaves at angle θ with wavelength λ′. Conserving energy and both components of momentum, with relativistic expressions for the electron, gives the Compton formula. It was the experiment that convinced physicists that photons carry momentum.',
          'Written in energies, the same result reads 1/E′ − 1/E = (1 − cos θ)/m<sub>e</sub>c². A photon whose energy is much less than 0.511 MeV hardly changes. A gamma ray of 0.511 MeV bouncing straight back keeps only a third of its energy.'
        ],
        eq: 'λ′ − λ = <span class="fr"><span><i>h</i></span><span><i>m</i><sub><span class="up">e</span></sub><i>c</i></span></span>(1 − <span class="up">cos</span>θ),<span class="q2"></span> <span class="fr"><span>1</span><span><i>E</i>′</span></span> − <span class="fr"><span>1</span><span><i>E</i></span></span> = <span class="fr"><span>1 − <span class="up">cos</span>θ</span><span><i>m</i><sub><span class="up">e</span></sub><i>c</i><sup>2</sup></span></span>'
      },
      {
        h: 'Matter waves',
        p: [
          'Every particle has a de Broglie wavelength h/p. Electrons accelerated through a few hundred volts have wavelengths around 0.1 nm and diffract from crystals. Above about 100 kV the electron becomes relativistic, and you must use pc = √(K² + 2Km<sub>e</sub>c²) instead of √(2m<sub>e</sub>K).',
          'A particle confined to a box of width L can only have wavelengths 2L/n, so its energy is quantised: E<sub>n</sub> = n²h²/8mL². The levels get further apart as the box shrinks or the particle gets lighter. That is why electrons in atoms have energies of electronvolts while nucleons in nuclei have energies of MeV.'
        ],
        eq: 'λ = <span class="fr"><span><i>h</i></span><span><i>p</i></span></span>,<span class="q2"></span> <i>E</i><sub><i>n</i></sub> = <span class="fr"><span><i>n</i><sup>2</sup><i>h</i><sup>2</sup></span><span>8<i>m</i><i>L</i><sup>2</sup></span></span>'
      },
      {
        h: 'The Bohr atom',
        p: [
          'Bohr’s rule, that angular momentum comes in whole numbers of ħ, is the same as saying a whole number of de Broglie wavelengths fits round the orbit, since 2πr = nλ with λ = h/mv. Combined with the Coulomb force, it gives the radii and energies of hydrogen, and so its spectrum.',
          'Emitted wavelengths follow 1/λ = R(1/n<sub>lower</sub>² − 1/n<sub>upper</sub>²), with R about 1.10 × 10⁷ m⁻¹. The series limit, a drop from very high n, has the shortest wavelength in each series. The model is exact for one electron, so for a hydrogen-like ion of charge Ze all energies are Z² times larger and all radii Z times smaller.'
        ],
        eq: '<span class="fr"><span>1</span><span>λ</span></span> = <i>R</i><i>Z</i><sup>2</sup>(<span class="fr"><span>1</span><span><i>n</i><sub>1</sub><sup>2</sup></span></span> − <span class="fr"><span>1</span><span><i>n</i><sub>2</sub><sup>2</sup></span></span>)'
      },
      {
        h: 'The uncertainty principle as an estimating tool',
        p: [
          'Δx Δp ≥ ħ/2 is not about clumsy measurement. It is a property of waves: a wave confined to a small region must contain a wide spread of wavelengths. For estimates, set the momentum to about ħ/r for a particle confined within r.',
          'For hydrogen, write E(r) = ħ²/2m<sub>e</sub>r² − ke²/r and find the minimum. The answer is r = ħ²/(m<sub>e</sub>ke²) = 0.0529 nm and E = −13.6 eV, almost exactly Bohr’s values. The atom is as small as it can be before squeezing the electron costs more kinetic energy than it gains in potential energy. This is why atoms do not collapse.'
        ],
        box: '<b>Estimates are about orders of magnitude.</b> Whether you use ħ, ħ/2 or h changes the answer by a factor of a few. Say which you used, and do not quote more than one or two significant figures.'
      },
      {
        h: 'Mass defect and binding energy',
        p: [
          'A nucleus weighs less than its parts. The difference, the mass defect, times c² is the binding energy B. With atomic masses, use the mass of a hydrogen atom for each proton so that the electrons cancel.',
          'The binding energy per nucleon rises steeply for light nuclei, peaks near iron at about 8.8 MeV, and falls slowly for heavy ones. Joining light nuclei (fusion) or splitting heavy ones (fission) moves towards the peak, and the increase in total binding energy is released.'
        ],
        eq: '<i>B</i> = Δ<i>m</i> <i>c</i><sup>2</sup>,<span class="q2"></span> 1 u ≙ 931.5 MeV'
      }
    ],
    derive: [
      { say: 'An electron of mass m moves at speed v on a circle of radius r around a proton. The Coulomb attraction provides the centripetal force.', eq: '<span class="fr"><span><i>m</i><i>v</i><sup>2</sup></span><span><i>r</i></span></span> = <span class="fr"><span><i>k</i><i>e</i><sup>2</sup></span><span><i>r</i><sup>2</sup></span></span>' },
      { say: 'Bohr’s condition: the angular momentum is a whole number of ħ.', eq: '<i>m</i><i>v</i><i>r</i> = <i>n</i>ħ', why: 'Equivalently, a whole number of de Broglie wavelengths fits round the orbit.' },
      { say: 'From the second equation v = nħ/mr. Put this into the first and solve for r.', eq: '<i>r</i><sub><i>n</i></sub> = <span class="fr"><span><i>n</i><sup>2</sup>ħ<sup>2</sup></span><span><i>m</i><i>k</i><i>e</i><sup>2</sup></span></span> = <i>n</i><sup>2</sup><i>a</i><sub>0</sub>' },
      { say: 'The first equation also says the kinetic energy ½mv² is ke²/2r, half the size of the potential energy −ke²/r. So the total energy is −ke²/2r.', eq: '<i>E</i> = ½<i>m</i><i>v</i><sup>2</sup> − <span class="fr"><span><i>k</i><i>e</i><sup>2</sup></span><span><i>r</i></span></span> = −<span class="fr"><span><i>k</i><i>e</i><sup>2</sup></span><span>2<i>r</i></span></span>' },
      { say: 'Substitute the radius. The constants combine to 13.6 eV.', eq: '<i>E</i><sub><i>n</i></sub> = −<span class="fr"><span><i>m</i><i>k</i><sup>2</sup><i>e</i><sup>4</sup></span><span>2ħ<sup>2</sup></span></span> · <span class="fr"><span>1</span><span><i>n</i><sup>2</sup></span></span> = −<span class="fr"><span>13.6 eV</span><span><i>n</i><sup>2</sup></span></span>' },
      { say: 'A photon emitted in a drop from level n₂ to level n₁ carries away the difference in energy.', eq: '<i>h</i><i>f</i> = 13.6 eV (<span class="fr"><span>1</span><span><i>n</i><sub>1</sub><sup>2</sup></span></span> − <span class="fr"><span>1</span><span><i>n</i><sub>2</sub><sup>2</sup></span></span>)', why: 'This reproduces the measured Balmer and Lyman series, which was the model’s great success.' }
    ],
    keys: [
      'Photons: <span class="m"><i>E</i> = <i>h</i><i>f</i> = <i>h</i><i>c</i>/λ</span>, <span class="m"><i>p</i> = <i>h</i>/λ</span>; radiation pressure is I/c if absorbed and 2I/c if reflected. Use hc ≈ 1240 eV nm.',
      'Photoelectric effect: <span class="m"><i>h</i><i>f</i> = φ + <i>e</i><i>V</i><sub><span class="up">s</span></sub></span>. Intensity changes the number of electrons, not their maximum energy.',
      'Compton: <span class="m">Δλ = (<i>h</i>/<i>m</i><i>c</i>)(1 − <span class="up">cos</span>θ)</span>, with h/mc = 2.43 pm for an electron.',
      'De Broglie: <span class="m">λ = <i>h</i>/<i>p</i></span>. A particle in a box has <span class="m"><i>E</i><sub><i>n</i></sub> = <i>n</i><sup>2</sup><i>h</i><sup>2</sup>/8<i>m</i><i>L</i><sup>2</sup></span>.',
      'Bohr: <span class="m"><i>m</i><i>v</i><i>r</i> = <i>n</i>ħ</span> gives <span class="m"><i>r</i><sub><i>n</i></sub> = <i>n</i><sup>2</sup><i>a</i><sub>0</sub></span> and <span class="m"><i>E</i><sub><i>n</i></sub> = −13.6 eV/<i>n</i><sup>2</sup></span>, times Z² for a hydrogen-like ion.',
      'Uncertainty estimates use p ≈ ħ/r. Binding energy is the mass defect times c², with 1 u worth 931.5 MeV.'
    ],
    worked: [
      {
        q: 'In a photoelectric experiment, light of wavelength 300 nm gives a stopping potential of 1.94 V, and light of 400 nm gives 0.908 V. Find Planck’s constant and the work function from these results.',
        steps: [
          'Write eV<sub>s</sub> = hf − φ for both and subtract: e(V₁ − V₂) = h(f₁ − f₂).',
          'f₁ − f₂ = c(1/300 nm − 1/400 nm) = 3.00 × 10⁸ × 8.33 × 10⁵ = 2.50 × 10¹⁴ Hz.',
          'h = 1.60 × 10⁻¹⁹ × (1.94 − 0.908) ÷ 2.50 × 10¹⁴ = 6.60 × 10⁻³⁴ J s.',
          'Then φ = hf₁ − eV₁ = 6.60 × 10⁻³⁴ × 1.00 × 10¹⁵ − 1.60 × 10⁻¹⁹ × 1.94 = 3.50 × 10⁻¹⁹ J, which is 2.19 eV.'
        ],
        ans: 'h = 6.60 × 10⁻³⁴ J s; φ = 2.19 eV'
      },
      {
        q: 'Use the uncertainty principle to estimate the size and the ground-state energy of the hydrogen atom.',
        steps: [
          'Confine the electron within a distance r of the proton. Its momentum is then at least about ħ/r, so its kinetic energy is about ħ²/2m<sub>e</sub>r². The total energy is E(r) = ħ²/2m<sub>e</sub>r² − ke²/r.',
          'Find the minimum: dE/dr = −ħ²/m<sub>e</sub>r³ + ke²/r² = 0, so r = ħ²/(m<sub>e</sub>ke²).',
          'With ħ = 1.055 × 10⁻³⁴ J s: r = (1.055 × 10⁻³⁴)² ÷ (9.11 × 10⁻³¹ × 8.99 × 10⁹ × (1.602 × 10⁻¹⁹)²) = 5.30 × 10⁻¹¹ m.',
          'At this r, the kinetic energy is half the size of the potential energy, so E = −ke²/2r = −2.18 × 10⁻¹⁸ J, which is −13.6 eV.'
        ],
        ans: 'r ≈ 5.3 × 10⁻¹¹ m and E ≈ −13.6 eV, matching the Bohr values'
      },
      {
        q: 'A neutron is confined in a nucleus of width 1.0 × 10⁻¹⁴ m. Model it as a particle in a box and find its lowest energy. Then show that an electron could not be held in such a nucleus.',
        steps: [
          'E₁ = h²/8mL² = (6.63 × 10⁻³⁴)² ÷ (8 × 1.67 × 10⁻²⁷ × (1.0 × 10⁻¹⁴)²) = 3.29 × 10⁻¹³ J, which is 2.06 MeV. Nuclear energies are indeed a few MeV.',
          'For an electron, the same box needs p = h/2L, so pc = hc/2L = 1243 MeV fm ÷ 20 fm = 62 MeV.',
          'That is far above the electron’s rest energy of 0.511 MeV, so the electron would be highly relativistic, with an energy of about 62 MeV. Nuclear forces bind particles by only about 8 MeV per nucleon, and electrons do not feel the nuclear force at all, so no electron can stay in a nucleus. The electrons of beta decay are created at the moment of decay.'
        ],
        ans: 'About 2.1 MeV for the neutron; an electron would need about 62 MeV'
      }
    ],
    mistakes: [
      ['Thinking brighter light gives faster photoelectrons.', 'The maximum kinetic energy depends only on the frequency. Intensity sets the number of photons, and so the number of electrons.'],
      ['Using λ = h/√(2meV) for electrons accelerated through hundreds of kilovolts.', 'Above about 100 kV the electron is relativistic. Use pc = √(K² + 2Kmc²) and λ = h/p.'],
      ['Writing mvr = nh in the Bohr model, or using h where ħ belongs.', 'The rule is mvr = nħ, with ħ = h/2π. Mixing h and ħ gives answers out by a factor of 2π or 4π².'],
      ['Taking the radiation pressure on a mirror as I/c.', 'Reflection reverses the photons’ momentum, so the change in momentum is doubled: the pressure is 2I/c.'],
      ['Thinking a larger binding energy means a nucleus has more energy stored inside it.', 'Binding energy is the energy needed to take the nucleus apart. A larger binding energy per nucleon means a more stable, lower-energy nucleus.']
    ],
    exam: [
      {
        q: 'A singly ionised helium atom, He⁺, has one electron and a nucleus of charge +2e. (a) Using the Bohr model, find the energy of the photon emitted when the electron drops from n = 2 to n = 1. (b) Find its wavelength. (c) This photon falls on a metal with a work function of 4.50 eV. Find the maximum kinetic energy of the emitted electrons. (d) Find the de Broglie wavelength of the fastest of these electrons.',
        m: 9,
        sol: [
          '(a) For a nucleus of charge Ze the energies are −13.6Z²/n² eV. With Z = 2, E<sub>n</sub> = −54.4/n² eV.',
          'ΔE = 54.4 × (1 − 1/4) = 40.8 eV.',
          '(b) λ = hc/ΔE = 1243 eV nm ÷ 40.8 eV = 30.5 nm, in the extreme ultraviolet.',
          '(c) K<sub>max</sub> = 40.8 − 4.50 = 36.3 eV.',
          '(d) p = √(2m<sub>e</sub>K) = √(2 × 9.11 × 10⁻³¹ × 36.3 × 1.60 × 10⁻¹⁹) = 3.25 × 10⁻²⁴ kg m/s.',
          'λ = h/p = 6.63 × 10⁻³⁴ ÷ 3.25 × 10⁻²⁴ = 2.04 × 10⁻¹⁰ m, which is 0.204 nm.'
        ]
      },
      {
        q: 'Gamma rays of energy 0.511 MeV, from electron–positron annihilation, Compton-scatter off free electrons at rest. (a) Show that the energy of a photon scattered through θ is E′ = E/(1 + (E/m<sub>e</sub>c²)(1 − cos θ)). (b) Find the energy of a photon scattered straight back. (c) Find the kinetic energy of the recoiling electron in that case. (d) Explain why the Compton effect is not noticed with visible light.',
        m: 8,
        sol: [
          '(a) Put λ = hc/E and λ′ = hc/E′ into Δλ = (h/m<sub>e</sub>c)(1 − cos θ) and divide by hc: 1/E′ − 1/E = (1 − cos θ)/m<sub>e</sub>c².',
          'Multiply by E and rearrange: E/E′ = 1 + (E/m<sub>e</sub>c²)(1 − cos θ), which is the result.',
          '(b) Here E/m<sub>e</sub>c² = 1 and 1 − cos 180° = 2, so E′ = 0.511 ÷ 3 = 0.170 MeV.',
          '(c) Energy is conserved, so the electron gains 0.511 − 0.170 = 0.341 MeV.',
          '(d) The largest shift is 2h/m<sub>e</sub>c = 4.85 pm. Visible light has a wavelength of about 500 nm, so the change is about one part in 10⁵, far too small to notice. For gamma rays, whose wavelength is about 2.4 pm, the shift is as large as the wavelength itself.'
        ]
      }
    ]
  },
  bank: [
    {
      t: 'mc', d: 1,
      q: 'What is the momentum of a photon of wavelength 500 nm?',
      o: ['1.33 × 10⁻²⁷ kg m/s', '3.98 × 10⁻¹⁹ kg m/s', '4.42 × 10⁻³⁶ kg m/s', '1.33 × 10⁻³⁰ kg m/s'],
      k: 0,
      w: 'p = h/λ = 6.63 × 10⁻³⁴ ÷ 500 × 10⁻⁹ = 1.33 × 10⁻²⁷ kg m/s. 3.98 × 10⁻¹⁹ is the photon’s energy in joules.'
    },
    {
      t: 'mc', d: 2,
      q: 'In the Bohr model, how much energy is needed to ionise a hydrogen atom whose electron is in the n = 3 level?',
      o: ['1.51 eV', '13.6 eV', '4.53 eV', '12.1 eV'],
      k: 0,
      w: 'E₃ = −13.6/9 = −1.51 eV, so 1.51 eV lifts the electron to zero energy. 12.1 eV is the energy to raise it from n = 1 to n = 3.'
    },
    {
      t: 'mc', d: 2,
      q: 'What is the largest possible change in wavelength when a photon Compton-scatters off a free electron?',
      o: ['4.85 pm', '2.43 pm', '1.21 pm', 'It depends on the wavelength of the photon.'],
      k: 0,
      w: 'Δλ = (h/m_ec)(1 − cos θ) is largest at θ = 180°, giving 2 × 2.43 = 4.85 pm, the same for every incoming wavelength.'
    },
    {
      t: 'mc', d: 3,
      q: 'An electron is trapped in a one-dimensional box. The width of the box is halved. By what factor does the energy of the photon emitted in the drop from n = 2 to n = 1 change?',
      o: ['It is multiplied by 4.', 'It is multiplied by 2.', 'It is halved.', 'It is unchanged.'],
      k: 0,
      w: 'All levels go as 1/L², so halving L multiplies every level, and every difference between levels, by 4.'
    },
    {
      t: 'sq', d: 1,
      q: 'Ultraviolet light of wavelength 200 nm falls on a clean zinc surface, whose work function is 4.30 eV.',
      p: [
        { q: 'Calculate the energy of one photon, in eV.', m: 1, ms: ['A1 E = hc/λ = 6.22 eV'], n: [6.215625], u: 'eV' },
        { q: 'Calculate the stopping potential.', m: 1, ms: ['A1 V_s = 6.22 − 4.30 = 1.92 V'], n: [1.915625], u: 'V' },
        { q: 'Calculate the maximum speed of the emitted electrons.', m: 2, ms: ['M1 ½m_ev² = 1.92 × 1.60 × 10⁻¹⁹ J', 'A1 v = 8.20 × 10⁵ m/s'], n: [820296.86], u: 'm/s' },
        { q: 'Red light, however bright, releases no electrons from zinc. Explain why.', m: 2, ms: ['B1 each electron absorbs the energy of a single photon', 'B1 a red photon has less energy than the 4.30 eV work function, and more photons cannot add their energies'] }
      ]
    },
    {
      t: 'sq', d: 2,
      q: 'A laser beam of power 2.00 W falls at normal incidence on a small surface.',
      p: [
        { q: 'Calculate the force on the surface if it absorbs all the light.', m: 2, ms: ['M1 F = rate of change of momentum = P/c', 'A1 F = 6.67 × 10⁻⁹ N'], n: [6.6667e-9], u: 'N' },
        { q: 'Calculate the force if the surface is a perfect mirror.', m: 1, ms: ['A1 F = 2P/c = 1.33 × 10⁻⁸ N'], n: [1.33333e-8], u: 'N' },
        { q: 'Explain why the force on the mirror is twice the force on the absorber.', m: 2, ms: ['B1 an absorbed photon’s momentum changes from h/λ to zero', 'B1 a reflected photon’s momentum is reversed, a change of 2h/λ, so twice the momentum is delivered each second'] }
      ]
    },
    {
      t: 'sq', d: 2,
      q: 'Electrons are accelerated from rest through a potential difference of 150 V.',
      p: [
        { q: 'Calculate their de Broglie wavelength.', m: 2, ms: ['M1 p = √(2m_eeV)', 'A1 λ = h/p = 1.00 × 10⁻¹⁰ m'], n: [1.002614e-10], u: 'm' },
        { q: 'Protons are accelerated through the same potential difference. Calculate their de Broglie wavelength.', m: 2, ms: ['M1 λ ∝ 1/√m at the same kinetic energy, so it is √(m_p/m_e) = 42.8 times smaller', 'A1 λ = 2.34 × 10⁻¹² m'], n: [2.341718e-12], u: 'm' }
      ]
    },
    {
      t: 'sq', d: 2,
      q: 'The visible Balmer series of hydrogen comes from drops to the n = 2 level. Use E<sub>n</sub> = −13.6 eV/n².',
      p: [
        { q: 'Calculate the wavelength of the line from n = 4 to n = 2.', m: 2, ms: ['M1 ΔE = 13.6 × (1/4 − 1/16) = 2.55 eV', 'A1 λ = hc/ΔE = 488 nm'], n: [487.5], u: 'nm' },
        { q: 'Calculate the shortest wavelength in the Balmer series.', m: 2, ms: ['M1 the series limit is a drop from n = ∞, so ΔE = 13.6/4 = 3.40 eV', 'A1 λ = 366 nm'], n: [365.625], u: 'nm' }
      ]
    },
    {
      t: 'sq', d: 3,
      q: 'X-rays of wavelength 0.100 nm Compton-scatter off free electrons at rest. Some are detected at 60.0° to the original beam.',
      p: [
        { q: 'Calculate the change in wavelength.', m: 2, ms: ['M1 Δλ = (h/m_ec)(1 − cos 60.0°) = 2.43 pm × 0.500', 'A1 Δλ = 1.21 × 10⁻¹² m'], n: [1.212953e-12], u: 'm' },
        { q: 'Calculate the kinetic energy given to the electron, in eV.', m: 2, ms: ['M1 K = hc(1/λ − 1/λ′)', 'A1 K = 149 eV'], n: [148.978], u: 'eV' }
      ]
    },
    {
      t: 'sq', d: 3,
      q: 'An electron is modelled as a particle in a one-dimensional box of width 0.200 nm.',
      p: [
        { q: 'Calculate its lowest energy, in eV.', m: 2, ms: ['M1 E₁ = h²/8m_eL²', 'A1 E₁ = 1.51 × 10⁻¹⁸ J = 9.42 eV'], n: [9.424075], u: 'eV' },
        { q: 'Calculate the wavelength of the photon emitted in the drop from n = 2 to n = 1.', m: 2, ms: ['M1 ΔE = (4 − 1)E₁ = 28.3 eV', 'A1 λ = hc/ΔE = 44.0 nm'], n: [43.96983], u: 'nm' }
      ]
    },
    {
      t: 'sq', d: 3,
      q: 'A carbon-12 atom has a mass of exactly 12.000000 u. A hydrogen-1 atom has a mass of 1.007825 u and a neutron 1.008665 u. Take 1 u as 931.5 MeV.',
      p: [
        { q: 'Calculate the mass defect of carbon-12.', m: 1, ms: ['A1 Δm = 6 × 1.007825 + 6 × 1.008665 − 12.000000 = 0.09894 u'], n: [0.09894], u: 'u' },
        { q: 'Calculate the binding energy per nucleon.', m: 2, ms: ['M1 B = 0.09894 × 931.5 = 92.2 MeV', 'A1 B/A = 7.68 MeV'], n: [7.680217], u: 'MeV' },
        { q: 'Helium-4 has 7.07 MeV per nucleon. Explain why fusing three helium-4 nuclei into carbon-12 releases energy.', m: 2, ms: ['B1 carbon-12 has the larger binding energy per nucleon, so the same twelve nucleons are more tightly bound in carbon', 'B1 the total binding energy rises by 12 × (7.68 − 7.07) = 7.3 MeV, and this energy is released'] }
      ]
    }
  ]
};
