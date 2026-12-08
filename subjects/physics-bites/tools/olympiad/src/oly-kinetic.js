// Olympiad: kinetic theory and heat transfer
const I = (s) => '<i>' + s + '</i>';
const M = (s) => '<span class="m">' + s + '</span>';
const FR = (a, b) => '<span class="fr"><span>' + a + '</span><span>' + b + '</span></span>';
const SQ = (s) => '√<span class="sq">' + s + '</span>';
const UP = (s) => '<span class="up">' + s + '</span>';
const Q1 = '<span class="q1"></span>', Q2 = '<span class="q2"></span>';
const crms = I('c') + '<sub>' + UP('rms') + '</sub>';

module.exports = {
  index: { s: 'T', t: 'Kinetic theory and heat transfer', d: 'Pressure from molecular collisions, temperature as molecular energy, and how heat moves by conduction and radiation, from composite walls to the temperature of a planet.' },
  data: {
    ideas: [
      {
        h: 'Pressure is a hail of molecular collisions',
        p: [
          'A gas pushes on its container because billions of molecules hit the walls every nanosecond. Each collision reverses the part of a molecule’s velocity that points into the wall, so the wall must supply a change of momentum of 2mv for every hit. Add up all the hits per second over an area and you get a steady force per unit area: the pressure.',
          'Counting the hits carefully gives pV = ⅓Nm⟨c²⟩, where N is the number of molecules, m the mass of one, and ⟨c²⟩ the mean of the squared speeds. The one third appears because the motion is shared equally between three directions. Since Nm/V is the density ρ, this is also p = ⅓ρ⟨c²⟩, so a pressure and a density tell you the molecular speed without knowing anything about the molecules.'
        ],
        f: I('pV') + ' = ' + FR('1', '3') + I('Nm') + '⟨' + I('c') + '<sup>2</sup>⟩' + Q2 + I('p') + ' = ' + FR('1', '3') + 'ρ⟨' + I('c') + '<sup>2</sup>⟩',
        x: {
          q: 'Helium at a pressure of 1.00 × 10⁵ Pa has a density of 0.160 kg/m³. Find the root mean square speed of its atoms.',
          s: [
            'From p = ⅓ρ⟨c²⟩, the mean square speed is ⟨c²⟩ = 3p/ρ = 3 × 1.00 × 10⁵ ÷ 0.160 = 1.875 × 10⁶ m²/s².',
            'The root mean square speed is the square root of this: √(1.875 × 10⁶) = 1.37 × 10³ m/s.',
            'That is about four times the speed of sound in air, which is typical of a very light gas.'
          ],
          a: '1.37 × 10³ m/s'
        }
      },
      {
        h: 'Temperature measures the mean kinetic energy',
        p: [
          'Comparing pV = ⅓Nm⟨c²⟩ with the ideal gas law pV = NkT shows that the mean translational kinetic energy of a molecule is ½m⟨c²⟩ = 3/2 kT. Temperature is nothing more than a measure of how much kinetic energy each molecule has on average.',
          'Rearranging gives the root mean square speed, c_rms = √(3kT/m) = √(3RT/M), where M is the molar mass in kilograms per mole. At the same temperature every gas has the same mean kinetic energy, so lighter molecules move faster, in proportion to one over the square root of their mass.'
        ],
        f: FR('1', '2') + I('m') + '⟨' + I('c') + '<sup>2</sup>⟩ = ' + FR('3', '2') + I('kT') + Q2 + crms + ' = ' + SQ(FR('3' + I('RT'), I('M'))),
        x: {
          q: 'Uranium is enriched by letting uranium hexafluoride gas diffuse through porous barriers. The two molecules have molar masses of 349 g/mol (uranium-235) and 352 g/mol (uranium-238). At the same temperature, what is the ratio of their root mean square speeds?',
          s: [
            'At the same temperature both molecules have the same mean kinetic energy, so c_rms is proportional to 1/√M.',
            'The ratio is c_rms(235) ÷ c_rms(238) = √(352 ÷ 349) = 1.0043.',
            'The lighter molecule is only 0.43 % faster, which is why enrichment needs many hundreds of stages one after another.'
          ],
          a: '1.0043 (the lighter molecule is 0.43 % faster)'
        }
      },
      {
        h: 'Equipartition: ½kT for every way of storing energy',
        p: [
          'In thermal equilibrium, every independent quadratic term in a molecule’s energy holds on average ½kT. These terms are called degrees of freedom. A single atom can only move in three directions, so it has three, and its mean energy is 3/2 kT.',
          'A diatomic molecule such as nitrogen can also rotate about two axes, which gives five degrees of freedom at room temperature, and a mean energy of 5/2 kT. Its vibration needs a large quantum of energy, so it stays frozen out until the gas is very hot. For f degrees of freedom the molar heat capacity at constant volume is C_V = (f/2)R, at constant pressure C_p = C_V + R, and their ratio is γ = 1 + 2/f.'
        ],
        f: I('U') + ' = ' + FR(I('f'), '2') + I('nRT') + Q2 + I('C<sub>V</sub>') + ' = ' + FR(I('f'), '2') + I('R') + Q2 + 'γ = 1 + ' + FR('2', I('f')),
        x: {
          q: 'One mole of helium is mixed with one mole of nitrogen at room temperature. Find the ratio of heat capacities γ for the mixture.',
          s: [
            'Heat capacities add. Helium has C_V = 3/2 R and nitrogen has C_V = 5/2 R, so the mixture has C_V = 4R for the two moles.',
            'For each mole C_p = C_V + R, so the mixture has C_p = 4R + 2R = 6R.',
            'The ratio is γ = 6R ÷ 4R = 1.50, between helium’s 1.67 and nitrogen’s 1.40. Notice that you cannot simply average the two values of γ.'
          ],
          a: 'γ = 1.50'
        }
      },
      {
        h: 'Conduction: heat flow, thermal resistance and composite walls',
        p: [
          'Heat flows through a slab at a rate P = kAΔT/L, where k is the thermal conductivity, A the area, L the thickness and ΔT the temperature difference across it. This is Fourier’s law. It looks exactly like Ohm’s law if you read the temperature difference as a voltage and the heat flow as a current.',
          'So each slab has a thermal resistance R = L/(kA), measured in kelvin per watt. Layers one after another add like resistors in series, and paths side by side, such as a wall and a window, combine like resistors in parallel. In the steady state the same heat flows through every layer in series, so the temperature drop across each layer is in proportion to its thermal resistance. That is how you find the temperature at an interface.'
        ],
        f: I('P') + ' = ' + FR(I('kA') + 'Δ' + I('T'), I('L')) + Q2 + I('R') + '<sub>' + UP('th') + '</sub> = ' + FR(I('L'), I('kA')) + Q2 + 'Δ' + I('T') + ' = ' + I('P') + I('R') + '<sub>' + UP('th') + '</sub>',
        x: {
          q: 'A wall of area 10.0 m² is made of 0.100 m of brick (k = 0.700 W m⁻¹ K⁻¹) covered on the outside by 0.0500 m of insulation (k = 0.0400 W m⁻¹ K⁻¹). The inside surface is at 20.0 °C and the outside surface at 0 °C. Find the rate of heat loss and the temperature where the brick meets the insulation.',
          s: [
            'The brick’s thermal resistance is 0.100 ÷ (0.700 × 10.0) = 0.0143 K/W. The insulation’s is 0.0500 ÷ (0.0400 × 10.0) = 0.125 K/W.',
            'In series the total is 0.139 K/W, so the heat flow is P = 20.0 ÷ 0.139 = 144 W.',
            'The temperature drop across the brick is 144 × 0.0143 = 2.05 K, so the interface is at 20.0 − 2.05 = 17.9 °C.',
            'Almost all of the temperature drop happens across the insulation, because it has almost all of the resistance.'
          ],
          a: '144 W; 17.9 °C'
        }
      },
      {
        h: 'Radiation: Stefan, Wien and the temperature of a planet',
        p: [
          'Every surface radiates. A black body of area A at temperature T emits a power σAT⁴, where σ = 5.67 × 10⁻⁸ W m⁻² K⁻⁴ is the Stefan–Boltzmann constant. A real surface emits a fraction ε of this, its emissivity, and a good emitter is equally a good absorber. The spectrum peaks at a wavelength λ_max = b/T, with b = 2.90 × 10⁻³ m K. This is Wien’s law.',
          'A star of radius R_s and temperature T_s sends out a power 4πR_s²σT_s⁴. At a distance d this is spread over a sphere of area 4πd², so the flux falls as one over d squared. A planet of radius r catches this flux on its cross-section πr², reflects a fraction called the albedo, and radiates from its whole surface 4πr². Setting absorbed power equal to emitted power gives T = T_s √(R_s/2d) (1 − albedo)^¼. The planet’s own radius cancels.'
        ],
        f: I('P') + ' = εσ' + I('AT') + '<sup>4</sup>' + Q2 + 'λ<sub>' + UP('max') + '</sub> = ' + FR(I('b'), I('T')) + Q2 + I('T') + '<sub>' + UP('p') + '</sub> = ' + I('T') + '<sub>' + UP('s') + '</sub>' + SQ(FR(I('R') + '<sub>' + UP('s') + '</sub>', '2' + I('d'))) + '(1 − ' + I('a') + ')<sup>1/4</sup>',
        x: {
          q: 'The Sun has a surface temperature of 5780 K and a radius of 6.96 × 10⁸ m. Earth orbits at 1.50 × 10¹¹ m and reflects 30 % of the sunlight that reaches it. Find Earth’s equilibrium temperature without any greenhouse effect.',
          s: [
            'Use T = T_s √(R_s/2d) (1 − albedo)^¼ with an albedo of 0.30.',
            'R_s/2d = 6.96 × 10⁸ ÷ 3.00 × 10¹¹ = 2.32 × 10⁻³, and its square root is 0.0482.',
            '(1 − 0.30)^¼ = 0.915, so T = 5780 × 0.0482 × 0.915 = 255 K.',
            'That is about −18 °C. The real average surface temperature is about 288 K, and the difference of about 33 K is the greenhouse effect.'
          ],
          a: '255 K'
        }
      },
      {
        h: 'Newton’s law of cooling is an exponential',
        p: [
          'When an object is only a little hotter than its surroundings, the rate at which it loses heat is proportional to the temperature difference θ. Its temperature therefore falls at a rate proportional to θ, so θ decays exponentially: θ = θ₀ e^(−t/τ). The time constant τ is the heat capacity of the object divided by the heat loss per kelvin of difference.',
          'Exponential decay has a useful property: equal times reduce the temperature difference by equal factors. So once you know how long it takes to halve the difference, you know it halves again in the same time. Radiation obeys this law too for small differences, because σ(T⁴ − T₀⁴) is close to 4σT₀³ times (T − T₀).'
        ],
        f: 'θ = θ<sub>0</sub>' + I('e') + '<sup>−' + I('t') + '/τ</sup>' + Q2 + 'τ = ' + FR(I('C'), I('hA')),
        x: {
          q: 'A mug of tea at 90 °C stands in a room at 20 °C. It cools to 60 °C in 5.0 minutes. How long after it was poured does it reach 40 °C?',
          s: [
            'Work with the temperature difference from the room. It starts at 70 K and falls to 40 K in 5.0 minutes.',
            'So 1/τ = ln(70/40) ÷ 5.0 = 0.112 per minute.',
            'At 40 °C the difference is 20 K, so t = τ ln(70/20) = ln 3.5 ÷ 0.112 = 11.2 minutes after pouring.'
          ],
          a: '11.2 minutes'
        }
      }
    ],
    qs: [
      {
        q: 'The absolute temperature of an ideal gas is doubled. By what factor does the root mean square speed of its molecules change?',
        o: ['It doubles.', 'It increases by a factor of √2.', 'It increases by a factor of 4.', 'It does not change.'],
        a: 1,
        w: ['Doubling T doubles the mean kinetic energy, which is proportional to c², not c.', '', 'A factor of 4 would need the temperature to rise by a factor of 16.', 'The speed depends on temperature, so it must change.'],
        e: 'The mean kinetic energy ½m⟨c²⟩ = 3/2 kT is proportional to T, so c_rms is proportional to √T. Doubling T multiplies c_rms by √2, about 1.41.'
      },
      {
        q: 'Two slabs of equal thickness are pressed together. Slab A has twice the thermal conductivity of slab B. In the steady state, what fraction of the total temperature drop occurs across slab B?',
        o: ['One third', 'One half', 'Two thirds', 'One quarter'],
        a: 2,
        w: ['That is the share across the better conductor, slab A.', 'Equal drops would need equal thermal resistances.', '', 'A quarter would need slab B to have one third of the total resistance.'],
        e: 'The same heat flows through both slabs, so the drop across each is in proportion to its thermal resistance L/(kA). Slab B has half the conductivity, so twice the resistance, and it takes two thirds of the drop.'
      },
      {
        q: 'A planet is moved to twice its distance from its star, with no change in albedo. What happens to its equilibrium temperature?',
        o: ['It halves.', 'It falls to a quarter.', 'It falls by a factor of √2.', 'It falls by a factor of 2^¼.'],
        a: 2,
        w: ['The temperature goes as the fourth root of the flux, not the flux itself.', 'The flux falls to a quarter, but the temperature goes as its fourth root.', '', 'That would be the change if the flux only halved.'],
        e: 'The flux falls to a quarter, and the emitted power σT⁴ must match it, so T⁴ falls to a quarter and T falls by a factor of 4^¼ = √2. The formula T = T_s √(R_s/2d) shows the same dependence.'
      },
      {
        q: 'According to equipartition, what is the mean total kinetic energy of a nitrogen molecule at room temperature?',
        o: ['3/2 kT', '5/2 kT', '7/2 kT', 'kT'],
        a: 1,
        w: ['That counts only the three directions of motion, as for a single atom.', '', 'That would include vibration, which is frozen out at room temperature.', 'This is too small: each degree of freedom carries ½kT and there are more than two.'],
        e: 'A diatomic molecule has three translational and two rotational degrees of freedom at room temperature. Each holds ½kT, so the total is 5/2 kT.'
      }
    ]
  },
  lesson: {
    big: 'Kinetic theory explains pressure and temperature from the motion of molecules, and the same ideas tell you how heat moves. Olympiad problems love this topic because a single clear model, such as a slab with a thermal resistance or a planet balancing sunlight against its own glow, gives a sharp numerical answer from very little data.',
    sec: [
      {
        h: 'Pressure from molecular impacts',
        p: [
          'Picture a single molecule bouncing back and forth in a cube of side L. Every time it hits the right-hand wall, the x-component of its velocity reverses, so it delivers momentum 2mv_x to the wall. It comes back to the same wall after travelling 2L, so it hits it v_x/2L times a second. The mean force from this one molecule is therefore m v_x²/L.',
          'Adding up all N molecules and dividing by the wall area L² gives p = Nm⟨v_x²⟩/V. Because no direction is special, ⟨v_x²⟩ is one third of ⟨c²⟩. The derivation below goes through this step by step. Collisions between molecules do not spoil the result, because they swap momentum between molecules without changing the total.'
        ],
        eq: I('pV') + ' = ' + FR('1', '3') + I('Nm') + '⟨' + I('c') + '<sup>2</sup>⟩'
      },
      {
        h: 'Temperature, speeds and the Maxwell distribution',
        p: [
          'Combining the kinetic result with pV = NkT gives the most important single fact of kinetic theory: the mean translational kinetic energy of a molecule is 3/2 kT, whatever the gas. At 300 K this is 6.21 × 10⁻²¹ J per molecule.',
          'The molecules do not all have the same speed. Their speeds follow the Maxwell distribution, which rises from zero, peaks, and has a long tail at high speeds. The root mean square speed √(3kT/m) is a little higher than the mean speed, which is a little higher than the most probable speed. For olympiad estimates any of them will do, but use the root mean square speed when energy is involved.'
        ],
        eq: crms + ' = ' + SQ(FR('3' + I('kT'), I('m'))) + ' = ' + SQ(FR('3' + I('RT'), I('M')))
      },
      {
        h: 'Equipartition and degrees of freedom',
        p: [
          'Equipartition says that each quadratic term in the energy of a molecule holds, on average, ½kT. Three directions of motion give 3/2 kT. A diatomic molecule adds two rotations, and a molecule that is not in a straight line, such as water, adds three. A vibration counts twice, once for its kinetic energy and once for its potential energy.',
          'Quantum mechanics adds a twist: a mode only takes its share once kT is comparable with the spacing of its energy levels. Rotations of nitrogen are fully active at room temperature, but its vibration is not, so nitrogen has f = 5 and γ = 7/5. At several thousand kelvin the vibration wakes up and f becomes 7.'
        ],
        eq: I('C<sub>V</sub>') + ' = ' + FR(I('f'), '2') + I('R') + Q2 + I('C<sub>p</sub>') + ' = ' + I('C<sub>V</sub>') + ' + ' + I('R') + Q2 + 'γ = ' + FR(I('C<sub>p</sub>'), I('C<sub>V</sub>')) + ' = 1 + ' + FR('2', I('f'))
      },
      {
        h: 'The mean free path',
        p: [
          'A molecule of diameter d sweeps out a cylinder of cross-section πd² as it moves. It collides with any molecule whose centre lies inside that cylinder. With n molecules per cubic metre, it travels on average a distance λ = 1/(√2 nπd²) between collisions. The √2 corrects for the fact that the other molecules are moving too.',
          'For air at room conditions n is about 2.4 × 10²⁵ per cubic metre and d about 3.7 × 10⁻¹⁰ m, so λ is about 7 × 10⁻⁸ m, a few hundred molecular diameters. A molecule is knocked off course several billion times a second. That is why a smell takes minutes to cross a still room: the molecules perform a random walk, and the distance covered grows only as the square root of the number of steps.'
        ],
        eq: 'λ = ' + FR('1', SQ('2') + ' ' + I('n') + 'π' + I('d') + '<sup>2</sup>') + ' = ' + FR(I('kT'), SQ('2') + ' π' + I('d') + '<sup>2</sup>' + I('p'))
      },
      {
        h: 'Conduction and thermal resistance',
        p: [
          'Fourier’s law says the heat flow through a slab is P = kAΔT/L. Treat each layer as a thermal resistance L/(kA). Layers in series add. Paths in parallel combine by adding their conductances, the reciprocals of their resistances. Then the total heat flow is the overall temperature difference divided by the total resistance, exactly as a current is a voltage divided by a resistance.',
          'In the steady state no heat piles up anywhere, so the same power flows through each layer of a series wall. The temperature drop across each layer is that power times the layer’s resistance. A thin layer of a poor conductor, such as foam or still air, can therefore hold almost the whole temperature difference.'
        ],
        eq: I('R') + '<sub>' + UP('series') + '</sub> = ' + I('R') + '<sub>1</sub> + ' + I('R') + '<sub>2</sub>' + Q2 + FR('1', I('R') + '<sub>' + UP('parallel') + '</sub>') + ' = ' + FR('1', I('R') + '<sub>1</sub>') + ' + ' + FR('1', I('R') + '<sub>2</sub>'),
        box: '<b>The trick.</b> Draw the thermal circuit. Temperatures are voltages, heat flows are currents, and every slab is a resistor. Then everything you know about circuits applies.'
      },
      {
        h: 'Radiation from stars and planets',
        p: [
          'A body at temperature T radiates εσAT⁴ and absorbs radiation from its surroundings in the same way. The net loss of a body at T in surroundings at T₀ is εσA(T⁴ − T₀⁴). Wien’s law λ_max T = 2.90 × 10⁻³ m K tells you where the spectrum peaks: about 500 nm for the Sun, and about 10 μm for anything near room temperature.',
          'For a planet, balance the sunlight it absorbs on its cross-section against the infrared it emits from its whole surface. If the planet spins fast and spreads the heat around, T = T_s √(R_s/2d)(1 − albedo)^¼. If one side always faces the star and keeps its heat, the dayside only has half the area to radiate from, and its temperature is higher by a factor of 2^¼.'
        ],
        eq: '(1 − ' + I('a') + ')π' + I('r') + '<sup>2</sup>' + FR(I('L') + '<sub>' + UP('s') + '</sub>', '4π' + I('d') + '<sup>2</sup>') + ' = 4π' + I('r') + '<sup>2</sup>σ' + I('T') + '<sup>4</sup>',
        warn: '<b>Careful.</b> The absorbing area is the disc πr², but the emitting area is the whole sphere 4πr². Mixing them up gives a temperature that is wrong by a factor of √2.'
      },
      {
        h: 'Newton’s law of cooling',
        p: [
          'If heat is lost at a rate hA(T − T₀), with h a heat transfer coefficient, then an object of heat capacity C obeys C dT/dt = −hA(T − T₀). The temperature difference decays as an exponential with time constant τ = C/(hA).',
          'This works for convection and for radiation when the temperature difference is small. It fails when the difference is large, because radiation goes as T⁴, and when the object is so large that its inside is much hotter than its surface.'
        ],
        eq: I('T') + ' − ' + I('T') + '<sub>0</sub> = (' + I('T') + '<sub>1</sub> − ' + I('T') + '<sub>0</sub>)' + I('e') + '<sup>−' + I('t') + '/τ</sup>'
      }
    ],
    derive: [
      { say: 'Take one molecule of mass m in a cube of side L. When it hits the wall at x = L, its x-velocity reverses, so the wall receives momentum 2mv_x.', eq: 'Δ' + I('p') + ' = 2' + I('mv<sub>x</sub>') },
      { say: 'It returns to the same wall after travelling a distance 2L in the x-direction, so the time between hits is 2L/v_x.', eq: 'Δ' + I('t') + ' = ' + FR('2' + I('L'), I('v<sub>x</sub>')) },
      { say: 'The mean force it exerts is the momentum delivered per hit divided by the time between hits.', eq: I('F') + ' = ' + FR('2' + I('mv<sub>x</sub>'), '2' + I('L') + '/' + I('v<sub>x</sub>')) + ' = ' + FR(I('mv<sub>x</sub>') + '<sup>2</sup>', I('L')) },
      { say: 'Add up all N molecules and divide by the wall’s area L². Since L³ is the volume V, the pressure depends on the mean of v_x squared.', eq: I('p') + ' = ' + FR(I('Nm') + '⟨' + I('v<sub>x</sub>') + '<sup>2</sup>⟩', I('L') + '<sup>3</sup>') + ' = ' + FR(I('Nm') + '⟨' + I('v<sub>x</sub>') + '<sup>2</sup>⟩', I('V')) },
      { say: 'No direction is special, and c² = v_x² + v_y² + v_z², so the mean of v_x squared is one third of the mean of c squared.', eq: '⟨' + I('v<sub>x</sub>') + '<sup>2</sup>⟩ = ' + FR('1', '3') + '⟨' + I('c') + '<sup>2</sup>⟩', why: 'Collisions between molecules only share momentum out, so they do not change this average.' },
      { say: 'This gives the kinetic theory result. Comparing it with pV = NkT shows that the mean kinetic energy per molecule is three halves of kT.', eq: I('pV') + ' = ' + FR('1', '3') + I('Nm') + '⟨' + I('c') + '<sup>2</sup>⟩ = ' + I('NkT') + Q2 + '⇒' + Q2 + FR('1', '2') + I('m') + '⟨' + I('c') + '<sup>2</sup>⟩ = ' + FR('3', '2') + I('kT') }
    ],
    keys: [
      'Pressure comes from momentum delivered by collisions: ' + M(I('pV') + ' = ' + FR('1', '3') + I('Nm') + '⟨' + I('c') + '<sup>2</sup>⟩') + ', so ' + M(FR('1', '2') + I('m') + '⟨' + I('c') + '<sup>2</sup>⟩ = ' + FR('3', '2') + I('kT')) + ' and ' + M(crms + ' = ' + SQ('3' + I('RT') + '/' + I('M'))) + '.',
      'Equipartition gives ½kT per quadratic degree of freedom: 3 for an atom, 5 for a diatomic molecule at room temperature, and γ = 1 + 2/f.',
      'The mean free path is λ = 1/(√2 nπd²), about 70 nm in air, so molecules move by a slow random walk.',
      'Conduction follows P = kAΔT/L. Treat layers as thermal resistances L/(kA) in series and parallel, and find interface temperatures from the drop across each layer.',
      'Radiation follows P = εσAT⁴ and λ_max = b/T. A fast-spinning planet settles at T = T_s √(R_s/2d)(1 − albedo)^¼, whatever its size.',
      'For small temperature differences cooling is exponential, θ = θ₀e^(−t/τ), so equal times give equal fractional drops.'
    ],
    worked: [
      {
        q: 'A room has an outside wall of total area 15.0 m², of which 3.0 m² is a double-glazed window. The rest is 0.100 m of brick (k = 0.720 W m⁻¹ K⁻¹) on the inside covered by 0.0400 m of foam (k = 0.0300 W m⁻¹ K⁻¹) on the outside. The window is two panes of glass, each 4.0 mm thick (k = 1.00 W m⁻¹ K⁻¹), with a 10 mm layer of still air (k = 0.0250 W m⁻¹ K⁻¹) between them. The inside surfaces are at 21 °C and the outside surfaces at 1 °C. Find the total heat loss, the fraction lost through the window, and the temperature where the brick meets the foam.',
        steps: [
          'Wall, 12.0 m²: the brick has R = 0.100 ÷ (0.720 × 12.0) = 0.0116 K/W and the foam has R = 0.0400 ÷ (0.0300 × 12.0) = 0.111 K/W. In series that is 0.123 K/W.',
          'The heat through the wall is 20 ÷ 0.123 = 163 W.',
          'Window, 3.0 m²: the two panes of glass together give 0.0080 ÷ (1.00 × 3.0) = 0.0027 K/W and the air gap gives 0.010 ÷ (0.0250 × 3.0) = 0.133 K/W, a total of 0.136 K/W.',
          'The heat through the window is 20 ÷ 0.136 = 147 W. The wall and the window are in parallel, so the total is 163 + 147 = 310 W.',
          'The window is only a fifth of the area but loses 147 ÷ 310 = 47 % of the heat. Notice that the glass hardly matters: the still air does all the insulating.',
          'The drop across the brick is 163 × 0.0116 = 1.9 K, so the brick–foam interface is at 21 − 1.9 = 19.1 °C.'
        ],
        ans: '310 W in total; 47 % through the window; 19.1 °C at the interface'
      },
      {
        q: 'Mars orbits the Sun at 2.28 × 10¹¹ m and has an albedo of 0.25. Using a solar surface temperature of 5780 K and a solar radius of 6.96 × 10⁸ m, estimate the equilibrium temperature of Mars. Explain why the answer does not depend on the size of Mars.',
        steps: [
          'The Sun emits 4πR_s²σT_s⁴. At distance d the flux is this divided by 4πd², which is σT_s⁴(R_s/d)².',
          'Mars absorbs (1 − 0.25) of the flux falling on its cross-section πr², and radiates σT⁴ from its whole surface 4πr².',
          'Equating the two, the r² cancels and T⁴ = (1 − 0.25)T_s⁴R_s²/(4d²), so T = T_s √(R_s/2d)(0.75)^¼.',
          'R_s/2d = 6.96 × 10⁸ ÷ 4.56 × 10¹¹ = 1.53 × 10⁻³, with square root 0.0391. Also 0.75^¼ = 0.931.',
          'T = 5780 × 0.0391 × 0.931 = 210 K. Both the absorbed and the emitted power scale with r², so the size cancels.'
        ],
        ans: 'About 210 K; absorption and emission both scale with the square of the radius'
      },
      {
        q: 'A rigid 0.0500 m³ tank holds nitrogen at 2.00 × 10⁵ Pa and 350 K. Find the number of molecules, the root mean square speed (molar mass 0.0280 kg/mol) and the total internal energy of the gas.',
        steps: [
          'N = pV/kT = 2.00 × 10⁵ × 0.0500 ÷ (1.38 × 10⁻²³ × 350) = 2.07 × 10²⁴ molecules.',
          'c_rms = √(3RT/M) = √(3 × 8.31 × 350 ÷ 0.0280) = 558 m/s.',
          'Nitrogen has five degrees of freedom at this temperature, so U = 5/2 NkT = 5/2 pV.',
          'U = 2.5 × 2.00 × 10⁵ × 0.0500 = 2.50 × 10⁴ J.'
        ],
        ans: '2.07 × 10²⁴ molecules; 558 m/s; 2.50 × 10⁴ J'
      }
    ],
    mistakes: [
      ['Using the molar mass in grams per mole in c_rms = √(3RT/M).', 'M must be in kilograms per mole: 0.028 kg/mol for nitrogen, not 28. Using 28 gives a speed about 32 times too small.'],
      ['Saying the internal energy of any ideal gas is 3/2 nRT.', 'That is only true for a monatomic gas. A diatomic gas at room temperature has 5/2 nRT, because rotation also holds energy.'],
      ['Adding thermal conductivities when layers are in series.', 'Add the thermal resistances L/(kA). The poorest conductor dominates a series wall, just as the largest resistor dominates a series circuit.'],
      ['Using the whole surface area 4πr² for the sunlight a planet absorbs.', 'Sunlight falls on the cross-section πr². The planet emits from 4πr², which is where the factor 2 inside √(R_s/2d) comes from.'],
      ['Treating Newton’s law of cooling as a straight-line fall in temperature.', 'The rate of cooling falls as the object approaches room temperature, so the temperature difference decays exponentially.']
    ],
    exam: [
      {
        q: 'Two large parallel plates face each other across a vacuum. Plate 1 is held at 600 K and plate 2 at 300 K. Both behave as black bodies. (a) Find the net heat flux from plate 1 to plate 2. (b) A thin black metal sheet is placed between the plates, parallel to them. Find its steady temperature and the new net flux. (c) Show that n such sheets reduce the flux by a factor of n + 1.',
        m: 8,
        sol: [
          '(a) Each plate absorbs everything the other emits, so the net flux is σ(T₁⁴ − T₂⁴) = 5.67 × 10⁻⁸ × (600⁴ − 300⁴) = 6.89 × 10³ W m⁻².',
          '(b) The sheet emits from both faces. In the steady state it must lose as much as it gains: σT₁⁴ + σT₂⁴ = 2σT_s⁴.',
          'So T_s⁴ = (600⁴ + 300⁴)/2 and T_s = 512 K. Notice that this is not the average temperature of 450 K, because radiation goes as T⁴.',
          'The net flux is now σ(T₁⁴ − T_s⁴) = σ(T₁⁴ − T₂⁴)/2 = 3.44 × 10³ W m⁻², exactly half the flux without the sheet.',
          '(c) In the steady state the same flux F crosses every gap. Each gap has F = σ(T_i⁴ − T_(i+1)⁴), so the values of T⁴ fall in equal steps of F/σ.',
          'With n sheets there are n + 1 gaps, so the total fall σ(T₁⁴ − T₂⁴) equals (n + 1)F, and F is reduced by a factor of n + 1. This is how multi-layer insulation on spacecraft works.'
        ]
      },
      {
        q: 'A pond is covered by ice. The air above is at −10 °C, the water below is at 0 °C, and the top surface of the ice is at the air temperature. Ice has thermal conductivity 2.2 W m⁻¹ K⁻¹, density 917 kg m⁻³ and specific latent heat of fusion 3.34 × 10⁵ J kg⁻¹. (a) Show that the thickness x of the ice grows so that x² is proportional to time. (b) How long does the ice take to grow from nothing to 10 cm? (c) How much longer does it take to grow from 10 cm to 20 cm?',
        m: 8,
        sol: [
          '(a) Heat conducts up through the ice at a rate per unit area kΔT/x. This heat comes from water freezing at the bottom of the ice.',
          'In a time dt a layer dx freezes per unit area, releasing ρL dx of heat. So ρL dx/dt = kΔT/x.',
          'Separating the variables, x dx = (kΔT/ρL) dt, and integrating from zero thickness gives x² = 2kΔT t/(ρL). The ice grows quickly at first and then more and more slowly, because the thicker ice insulates the water.',
          '(b) t = ρLx²/(2kΔT) = 917 × 3.34 × 10⁵ × 0.10² ÷ (2 × 2.2 × 10) = 6.96 × 10⁴ s, about 19.3 hours.',
          '(c) Reaching 20 cm takes 2² = 4 times as long as reaching 10 cm, so the extra time is 3 × 6.96 × 10⁴ = 2.09 × 10⁵ s, about 58 hours.'
        ]
      }
    ]
  },
  bank: [
    { t: 'mc', d: 1, q: 'Oxygen (molar mass 32 g/mol) and hydrogen (molar mass 2 g/mol) are at the same temperature. What is the ratio of the root mean square speed of oxygen molecules to that of hydrogen molecules?', o: ['1/16', '1/4', '1', '4'], k: 1, w: 'Both have the same mean kinetic energy, so c_rms is proportional to 1/√M. The ratio is √(2/32) = 1/4.' },
    { t: 'mc', d: 2, q: 'The spectrum of a star peaks at a wavelength of 725 nm. Using Wien’s constant 2.90 × 10⁻³ m K, what is its surface temperature?', o: ['2100 K', '4000 K', '5800 K', '400 K'], k: 1, w: 'T = b/λ_max = 2.90 × 10⁻³ ÷ 725 × 10⁻⁹ = 4000 K.' },
    { t: 'mc', d: 2, q: 'Rod B is made of the same material as rod A, but is twice as long and has twice the diameter. The same temperature difference is applied across the ends of each rod, and their sides are insulated. What is the ratio of the heat flow through B to the heat flow through A?', o: ['1/2', '1', '2', '4'], k: 2, w: 'Doubling the diameter multiplies the area by 4. Doubling the length halves the flow. So P_B/P_A = 4/2 = 2.' },
    { t: 'mc', d: 3, q: 'A diatomic gas is heated until its vibration is fully active as well as its rotation. What is its ratio of heat capacities γ?', o: ['1.67', '1.40', '1.29', '1.33'], k: 2, w: 'Three translations, two rotations and one vibration counted twice (kinetic and potential) give f = 7. So γ = 1 + 2/7 = 9/7 = 1.29.' },
    { t: 'sq', d: 1, q: 'Argon (molar mass 0.0400 kg/mol) is held in a cylinder at 300 K. Take k = 1.38 × 10⁻²³ J/K and R = 8.31 J mol⁻¹ K⁻¹.', p: [
      { q: 'Calculate the mean translational kinetic energy of an argon atom.', m: 1, ms: ['A1 E = 3/2 kT = 1.5 × 1.38 × 10⁻²³ × 300 = 6.21 × 10⁻²¹ J'], n: [6.21e-21], u: 'J' },
      { q: 'Calculate the root mean square speed of the atoms.', m: 2, ms: ['M1 c_rms = √(3RT/M) with M in kg/mol', 'A1 c_rms = √(3 × 8.31 × 300 ÷ 0.0400) = 432 m/s'], n: [432.4], u: 'm/s' },
      { q: 'At what temperature would the root mean square speed be twice as large?', m: 2, ms: ['M1 c_rms is proportional to √T, so T must be multiplied by 4', 'A1 T = 1200 K'], n: [1200], u: 'K' }
    ] },
    { t: 'sq', d: 2, q: 'A cabin wall of area 2.00 m² is 25.0 mm of wood (k = 0.150 W m⁻¹ K⁻¹) on the inside and 50.0 mm of polystyrene (k = 0.0350 W m⁻¹ K⁻¹) on the outside. The inner surface is at 22.0 °C and the outer surface at −8.0 °C.', p: [
      { q: 'Calculate the total thermal resistance of the wall.', m: 2, ms: ['M1 R = L/(kA) for each layer: 0.0833 K/W and 0.714 K/W', 'A1 the total in series is 0.798 K/W'], n: [0.7976], u: 'K/W' },
      { q: 'Calculate the rate of heat flow through the wall.', m: 1, ms: ['A1 P = ΔT/R = 30.0 ÷ 0.798 = 37.6 W'], n: [37.61], u: 'W' },
      { q: 'Calculate the temperature where the wood meets the polystyrene.', m: 2, ms: ['M1 the drop across the wood is P × R_wood = 37.6 × 0.0833 = 3.13 K', 'A1 the interface is at 22.0 − 3.13 = 18.9 °C'], n: [18.87], u: '°C' }
    ] },
    { t: 'sq', d: 2, q: 'A lamp filament has a surface area of 5.0 × 10⁻⁵ m², an emissivity of 0.35 and a working temperature of 2800 K. Take σ = 5.67 × 10⁻⁸ W m⁻² K⁻⁴ and b = 2.90 × 10⁻³ m K.', p: [
      { q: 'Calculate the power radiated by the filament.', m: 2, ms: ['M1 P = εσAT⁴', 'A1 P = 0.35 × 5.67 × 10⁻⁸ × 5.0 × 10⁻⁵ × 2800⁴ = 61 W'], n: [60.99], u: 'W' },
      { q: 'Calculate the wavelength at which its spectrum peaks.', m: 1, ms: ['A1 λ = b/T = 2.90 × 10⁻³ ÷ 2800 = 1.04 × 10⁻⁶ m'], n: [1.0357e-6], u: 'm' },
      { q: 'Explain why a filament lamp is an inefficient source of visible light.', m: 2, ms: ['B1 the peak of the spectrum is in the infrared, beyond the visible range', 'B1 so most of the radiated energy is infrared and only a small fraction is visible light'] }
    ] },
    { t: 'sq', d: 3, q: 'An exoplanet orbits a star of surface temperature 4500 K and radius 4.87 × 10⁸ m at a distance of 7.50 × 10⁹ m. The planet’s albedo is 0.30.', p: [
      { q: 'Calculate the planet’s equilibrium temperature, assuming it spins fast enough to have the same temperature all over.', m: 3, ms: ['M1 absorbed power (1 − a)πr²σT_s⁴R_s²/d² equals emitted power 4πr²σT⁴', 'M1 T = T_s √(R_s/2d)(1 − a)^¼', 'A1 T = 742 K'], n: [741.7], u: 'K' },
      { q: 'Explain why the equilibrium temperature does not depend on the radius of the planet.', m: 2, ms: ['B1 the absorbed power is proportional to the cross-section πr²', 'B1 the emitted power is proportional to the surface area 4πr², so r² cancels'] },
      { q: 'The planet is in fact tidally locked, with one face always towards the star, and no heat reaches the night side. Estimate the dayside temperature.', m: 2, ms: ['M1 the dayside radiates from 2πr² instead of 4πr², so T⁴ doubles', 'A1 T = 742 × 2^¼ = 882 K'], n: [882.0], u: 'K' }
    ] },
    { t: 'sq', d: 2, q: 'A metal block at 80.0 °C is left in a room at 20.0 °C. It cools to 50.0 °C in 6.00 minutes. Assume Newton’s law of cooling.', p: [
      { q: 'Calculate the time constant of the cooling, in minutes.', m: 2, ms: ['M1 the temperature difference halves (60 K to 30 K) in 6.00 min, so 6.00 = τ ln 2', 'A1 τ = 8.66 min'], n: [8.656], u: 'min' },
      { q: 'What is the temperature of the block after a further 6.00 minutes?', m: 1, ms: ['A1 the difference halves again to 15.0 K, so the block is at 35.0 °C'], n: [35.0], u: '°C' },
      { q: 'How long after it was put down does the block reach 25.0 °C?', m: 2, ms: ['M1 t = τ ln(60/5)', 'A1 t = 21.5 min'], n: [21.51], u: 'min' }
    ] },
    { t: 'sq', d: 3, q: 'Nitrogen gas is at 1.00 × 10⁵ Pa and 300 K. Its molecules have an effective diameter of 3.7 × 10⁻¹⁰ m and a molar mass of 0.0280 kg/mol.', p: [
      { q: 'Calculate the number of molecules per cubic metre.', m: 1, ms: ['A1 n = p/kT = 1.00 × 10⁵ ÷ (1.38 × 10⁻²³ × 300) = 2.42 × 10²⁵'], n: [2.4155e25], u: '' },
      { q: 'Calculate the mean free path of a molecule.', m: 2, ms: ['M1 λ = 1/(√2 nπd²)', 'A1 λ = 6.8 × 10⁻⁸ m'], n: [6.807e-8], u: 'm' },
      { q: 'Using the root mean square speed, estimate the mean time between collisions.', m: 2, ms: ['M1 c_rms = √(3RT/M) = 517 m/s', 'A1 t = λ/c_rms = 1.3 × 10⁻¹⁰ s'], n: [1.317e-10], u: 's' },
      { q: 'Molecules move at hundreds of metres per second, yet a smell takes minutes to spread across a still room. Explain why.', m: 2, ms: ['B1 each molecule collides billions of times a second, so its direction keeps changing at random', 'B1 in a random walk the distance moved grows only as the square root of the number of steps, so the net progress is slow'] }
    ] },
    { t: 'sq', d: 3, q: 'Ice forms on a lake when the air is at −15.0 °C and the water beneath is at 0 °C. The top of the ice is at the air temperature. Ice has thermal conductivity 2.20 W m⁻¹ K⁻¹, density 917 kg m⁻³ and specific latent heat of fusion 3.34 × 10⁵ J kg⁻¹.', p: [
      { q: 'The thickness grows as x² = 2kΔT t/(ρL). Find the thickness after 24.0 hours, starting from open water.', m: 2, ms: ['M1 t = 24.0 × 3600 = 8.64 × 10⁴ s substituted into x² = 2kΔT t/(ρL)', 'A1 x = 0.136 m'], n: [0.13645], u: 'm' },
      { q: 'Find the rate at which the ice is thickening at that moment, in millimetres per hour.', m: 2, ms: ['M1 dx/dt = kΔT/(ρLx)', 'A1 dx/dt = 7.90 × 10⁻⁷ m/s = 2.84 mm/h'], n: [2.8427], u: 'mm/h' }
    ] },
    { t: 'sq', d: 2, q: 'A sample of 0.500 mol of nitrogen, a diatomic gas, is heated from 300 K to 400 K. Take R = 8.31 J mol⁻¹ K⁻¹.', p: [
      { q: 'Calculate the heat needed if the volume is kept constant.', m: 2, ms: ['M1 C_V = 5/2 R for a diatomic gas at these temperatures', 'A1 Q = 0.500 × 2.5 × 8.31 × 100 = 1.04 × 10³ J'], n: [1038.75], u: 'J' },
      { q: 'Calculate the heat needed if the pressure is kept constant instead.', m: 1, ms: ['A1 Q = n(7/2)RΔT = 1.45 × 10³ J'], n: [1454.25], u: 'J' },
      { q: 'Explain why more heat is needed at constant pressure.', m: 1, ms: ['B1 at constant pressure the gas expands and does work on its surroundings, nRΔT, as well as gaining internal energy'] }
    ] }
  ]
};
