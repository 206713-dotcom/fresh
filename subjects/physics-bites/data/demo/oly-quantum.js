(window.PB_DEMO = window.PB_DEMO || {})['oly-quantum'] = [
  { after: 1, sim: 'photo', title: 'One photon, one electron', steps: [
    { do: [{ choose: 'na' }, { set: { 'Wavelength': 700, 'Intensity': 100 }, secs: 2 }], say: 'Red light, 700 nanometres, at full brightness, on sodium. Each photon carries only 1.77 electronvolts, less than the 2.28 needed to free an electron, so nothing comes out.', note: 'Red, 700 nm: hf = 1.77 eV < φ = 2.28 eV' },
    { wait: 2, say: 'A wave picture says: wait long enough and the energy will build up. Does it? No electrons, however long we wait. One electron absorbs one photon, all or nothing, and the energy of different photons does not add up.', note: 'No waiting it out: one photon per electron' },
    { do: [{ set: { 'Wavelength': 450, 'Intensity': 20 }, secs: 2 }], wait: 1, say: 'Now dim blue light at 450 nanometres, with photons of 2.76 electronvolts. Electrons come out at once, with up to 0.48 electronvolts of kinetic energy.', note: 'Dim blue, 450 nm: hf = 2.76 eV, KE<sub>max</sub> = 0.48 eV' },
    { do: [{ set: { 'Intensity': 100 }, secs: 1.5 }], wait: 1, say: 'Make it five times brighter: five times as many electrons, but the fastest still has 0.48 electronvolts. Brightness is the number of photons, not the energy of each one.', note: 'Brighter: more electrons, same KE<sub>max</sub> = 0.48 eV' },
    { do: [{ set: { 'Wavelength': 250 }, secs: 2 }], wait: 1, say: 'Ultraviolet at 250 nanometres: 4.96 electronvolts per photon, and the fastest electrons now carry 2.68. It would take a stopping voltage of 2.68 volts to hold them back.', note: 'UV, 250 nm: hf = 4.96 eV, KE<sub>max</sub> = 2.68 eV → V<sub>s</sub> = 2.68 V' },
    { do: [{ choose: 'zn' }], wait: 1, say: 'Switch to zinc, with a work function of 4.3. The same photons now leave only 0.66 electronvolts for the electron. On a graph of stopping voltage against frequency, a new metal shifts the line sideways but keeps its slope, h over e.', note: 'Zinc: 4.96 − 4.3 = 0.66 eV. Same slope h/e, new intercept' }
  ] },
  { after: 3, sim: 'plot', title: 'An electron in a box', spec: {
      x: [0, 2], y: [-1.2, 1.2], xl: 'position (nm)', yl: 'wave ψ and probability ψ² (relative)',
      params: [{ n: 'n', label: 'Level n', min: 1, max: 5, step: 1, v: 1 },
               { n: 'L', label: 'Box width L', min: 0.5, max: 2, step: 0.1, v: 1, unit: 'nm' }],
      curves: [{ f: 'x <= L ? sin(n*PI*x/L) : 0', c: 'blue', label: 'wave ψ' },
               { f: 'x <= L ? pow(sin(n*PI*x/L), 2) : 0', c: 'orange', label: 'probability ψ²' }],
      area: 1,
      marks: [{ x: 'L', c: 'red' }],
      read: [{ label: 'Wavelength 2L/n', f: '2*L/n', unit: 'nm', d: 2 }, { label: 'Energy n²h²/8mL²', f: '0.3760*n*n/(L*L)', unit: 'eV', d: 3 }] },
    steps: [
      { say: 'An electron trapped in a box 1 nanometre wide. Its wave must vanish at both walls, like a string fixed at both ends, so the longest wave that fits is twice the width, 2 nanometres.', note: 'ψ = 0 at the walls: λ = 2L/n, longest 2 nm' },
      { say: 'The orange curve, the wave squared, shows where the electron is likely to be: most often in the middle, never at the walls. Its energy is 0.376 electronvolts, and it can never be lower. A trapped particle can never be at rest.', note: 'n = 1: E₁ = 0.376 eV, never zero' },
      { do: [{ set: { 'Level': 2 } }], say: 'The next level fits one whole wavelength. The wavelength halves, so the momentum, h over lambda, doubles, and the energy, which goes as momentum squared, is 4 times bigger: 1.504 electronvolts. There is now a node in the middle, where the electron is never found.', note: 'n = 2: λ ÷ 2 → p × 2 → E × 4 = 1.504 eV' },
      { do: [{ set: { 'Level': 3 } }], say: 'Level 3 is 9 times the lowest energy, 3.384 electronvolts. The levels spread further apart as n squared, so the gaps grow as you go up.', note: 'n = 3: E = 9E₁ = 3.384 eV, Eₙ ∝ n²' },
      { do: [{ set: { 'Level': 1 } }], say: 'Back to the lowest level. If I halve the box to half a nanometre, predict what happens to its energy.', note: 'Predict: L = 0.5 nm' },
      { do: [{ set: { 'Box width': 0.5 }, secs: 2 }], say: 'It quadruples, to 1.504 electronvolts: half the width, half the wavelength, twice the momentum. Energy goes as 1 over m L squared, which is why nucleons, heavier and squeezed into a box 100 thousand times smaller, have energies of MeV.', note: 'L ÷ 2 → E × 4 = 1.504 eV. E ∝ 1/mL²: atoms eV, nuclei MeV' }
    ] },
  { after: 5, sim: 'plot', title: 'Why atoms do not collapse', spec: {
      x: [0, 0.25], y: [-60, 40], xl: 'size of the electron\'s region r (nm)', yl: 'energy (eV)',
      params: [{ n: 'r', label: 'Size r', min: 0.01, max: 0.25, step: 0.001, v: 0.2, unit: 'nm' },
               { n: 'Z', label: 'Nuclear charge Z', min: 1, max: 3, step: 1, v: 1 }],
      curves: [{ f: '0.0381/(x*x)', c: 'orange', dash: true, label: 'kinetic ħ²/2mr²' },
               { f: '-1.44*Z/x', c: 'green', dash: true, label: 'potential −Zke²/r' },
               { f: '0.0381/(x*x) - 1.44*Z/x', c: 'blue', label: 'total' }],
      dots: [{ x: 'r', y: '0.0381/(r*r) - 1.44*Z/r', c: 'yellow' }],
      marks: [{ x: '2*0.0381/(1.44*Z)', c: 'yellow' }],
      read: [{ label: 'Kinetic at r', f: '0.0381/(r*r)', unit: 'eV', d: 1 }, { label: 'Total at r', f: '0.0381/(r*r) - 1.44*Z/r', unit: 'eV', d: 1 },
             { label: 'Lowest at r', f: '2*0.0381/(1.44*Z)', unit: 'nm', d: 4 }, { label: 'Lowest energy', f: '-1.44*1.44*Z*Z/(4*0.0381)', unit: 'eV', d: 1 }] },
    steps: [
      { say: 'Squeezing an electron into a region of size r gives it a momentum of about h bar over r, and so a kinetic energy h bar squared over 2 m r squared, the orange curve. The green curve is its electric potential energy near a proton.', note: 'p ≈ ħ/r → KE ≈ ħ²/2mr² (orange); PE = −ke²/r (green)' },
      { say: 'At 0.2 nanometres the kinetic energy is only 1 electronvolt, and the total, in blue, is minus 6.2. The attraction wins, so the atom would gain energy by shrinking.', note: 'r = 0.2 nm: KE 1.0 eV, total −6.2 eV, shrink!' },
      { do: [{ set: { 'Size': 0.025 }, secs: 3 }], say: 'At 0.025 nanometres the kinetic energy has shot up to 61 electronvolts, more than the attraction, and the total is plus 3.4. At small r, 1 over r squared always beats 1 over r.', note: 'r = 0.025 nm: KE 61.0 eV, total +3.4 eV' },
      { do: [{ set: { 'Size': 0.053 }, secs: 2 }], say: 'In between is a minimum, at 0.0529 nanometres and minus 13.6 electronvolts: Bohr\'s radius and hydrogen\'s ionisation energy, from one line of algebra. The atom sits where squeezing further costs as much kinetic energy as it gains in potential energy.', note: 'Minimum: r = 0.0529 nm, E = −13.6 eV, Bohr\'s values' },
      { say: 'This is why atoms do not collapse. Classically the electron could spiral in to r equal to zero, but confining a wave that tightly would cost unlimited kinetic energy.', note: 'No collapse: confinement costs KE ∝ 1/r²' },
      { say: 'Predict for a helium ion, with one electron but twice the nuclear charge.', note: 'Predict: Z = 2' },
      { do: [{ set: { 'Nuclear charge': 2 } }], say: 'The pull doubles, so the minimum moves in to half the radius, 0.0265 nanometres, and the energy is 4 times deeper, minus 54.4 electronvolts. Size goes as 1 over Z and energy as Z squared.', note: 'Z = 2: r = 0.0265 nm, E = −54.4 eV (r ∝ 1/Z, E ∝ Z²)' }
    ] }
];
