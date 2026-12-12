(window.PB_DEMO = window.PB_DEMO || {})['al-spectra'] = [
  { after: 1, sim: 'plot', title: 'Hydrogen’s energy levels and the lines they make', spec: {
      x: [0.8, 7], y: [-14.5, 1], xl: 'level number n', yl: 'energy E (eV)',
      params: [{ n: 'u', label: 'Electron falls from level', min: 2, max: 6, step: 1, v: 3 }, { n: 'l', label: 'down to level', min: 1, max: 5, step: 1, v: 2 }],
      curves: [{ f: '-13.6/(x*x)', c: 'blue', dash: true, label: 'E = −13.6 eV / n²' }],
      marks: [{ y: '-13.6', label: 'n = 1, ground state' }, { y: '-3.4', label: 'n = 2' }, { y: '-1.51', label: 'n = 3' }, { y: '0', label: 'free electron, E = 0' }],
      dots: [{ x: 'u', y: '-13.6/(u*u)', label: 'from', c: 'orange' }, { x: 'l', y: '-13.6/(l*l)', label: 'to', c: 'green' }],
      read: [{ label: 'Photon energy', f: '13.6*(1/(l*l) - 1/(u*u))', unit: 'eV', d: 2 }, { label: 'Wavelength', f: '1240/(13.6*(1/(l*l) - 1/(u*u)))', unit: 'nm', d: 0 }] },
    steps: [
      { say: 'The dashed curve is hydrogen’s energy, minus 13.6 electronvolts divided by n squared, and the levels sit where n is a whole number. They crowd together as they climb towards zero, the energy of a free electron.', note: 'E<sub>n</sub> = −13.6 eV / n²: levels crowd towards 0' },
      { say: 'An electron drops from level 3 to level 2. The atom loses 1.89 electronvolts, and all of it leaves as a single photon.', note: '3 → 2: hf = E₃ − E₂ = 1.89 eV' },
      { say: 'Its wavelength is 1240 divided by 1.89: 656 nanometres, the red line that makes glowing hydrogen pink.', note: 'λ = 1240 ÷ 1.89 = 656 nm: red' },
      { say: 'Predict: will a drop from level 4 to level 2 give a redder line or a bluer one?', note: 'Predict: 4 → 2?' },
      { do: [{ set: { 'Electron falls': 4 } }], wait: 1, say: 'Bluer. The drop is bigger, 2.55 electronvolts, so the photon has more energy and a shorter wavelength: 486 nanometres, blue-green.', note: '4 → 2: 2.55 eV, 486 nm' },
      { do: [{ set: { 'Electron falls': 2, 'down to': 1 } }], wait: 1, say: 'Every drop to the ground state is far bigger. Even the smallest, from 2 to 1, is 10.2 electronvolts, 122 nanometres, deep in the ultraviolet.', note: '2 → 1: 10.2 eV, 122 nm (ultraviolet)' },
      { say: 'That is why cool hydrogen, with its electrons in the ground state, absorbs no visible light at all: its smallest possible jump needs an ultraviolet photon.', note: 'Ground-state hydrogen absorbs only ultraviolet' }
    ] },
  { after: 4, sim: 'plot', title: 'The same lines, shifted: what a star is doing', spec: {
      x: [380, 720], y: [0, 1.2], xl: 'wavelength (nm)', yl: 'brightness of the starlight',
      params: [{ n: 'z', label: 'Shift Δλ/λ', min: 0, max: 0.03, step: 0.005, v: 0 }],
      curves: [{ f: '1 - 0.85*(exp(-pow((x - 656.3*(1 + z))/2.5, 2)) + exp(-pow((x - 486.1*(1 + z))/2.5, 2)) + exp(-pow((x - 434.0*(1 + z))/2.5, 2)) + exp(-pow((x - 410.2*(1 + z))/2.5, 2)))', c: 'blue', label: 'starlight with hydrogen absorption' }],
      marks: [{ x: '656.3', label: '656.3', c: 'red' }, { x: '486.1', label: '486.1', c: 'teal' }, { x: '434.0', label: '434.0', c: 'purple' }, { x: '410.2', label: '410.2', c: 'purple' }],
      read: [{ label: 'Red line seen at', f: '656.3*(1 + z)', unit: 'nm', d: 1 }, { label: 'Violet line seen at', f: '410.2*(1 + z)', unit: 'nm', d: 1 }, { label: 'Speed away', f: 'z*300000', unit: 'km/s', d: 0 }] },
    steps: [
      { say: 'Light from a star, after passing through hydrogen in its outer layers. The dark dips are where hydrogen atoms absorbed: at 656, 486, 434 and 410 nanometres, exactly where hydrogen’s bright emission lines are, because the same jumps work in both directions.', note: 'Absorption lines at the same λ as the emission lines' },
      { say: 'Why dark? The atoms do give those photons out again, but in every direction, so far fewer carry on towards us.', note: 'Re-emitted in all directions → dark lines' },
      { say: 'The dashed lines mark where the lines sit in a laboratory. Here they match, so this star is not moving towards us or away.', note: 'Lines at the laboratory wavelengths: no motion' },
      { say: 'Predict what happens to the pattern if the star moves away from us.', note: 'Predict: a receding star?' },
      { do: [{ set: { 'Shift': 0.02 } }], wait: 1, say: 'Every line slides towards the red end by the same fraction, 2 percent. The red line moves from 656.3 to 669.4 nanometres, and the violet one only from 410.2 to 418.4.', note: 'Δλ/λ = 0.02 for every line: 656.3 → 669.4 nm' },
      { say: 'Because each line shifts in proportion to its own wavelength, the pattern stays recognisable: it is still hydrogen, and the fraction gives the speed, 2 percent of the speed of light, 6000 kilometres per second.', note: 'v ≈ (Δλ/λ)c = 0.02 × 3 × 10⁵ km/s = 6000 km/s' },
      { say: 'So one spectrum tells us two things: what the star is made of, from the pattern of lines, and how it moves, from their shift.', note: 'Pattern → elements; shift → motion' }
    ] }
];
