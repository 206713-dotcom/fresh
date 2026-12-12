(window.PB_DEMO = window.PB_DEMO || {})['al-photoelectric'] = [
  { after: 2, sim: 'photo', title: 'One photon, one electron', steps: [
      { do: [{ choose: 'na' }, { set: { 'Wavelength': 650, 'Intensity': 20 } }], wait: 1, say: 'Dim red light at 650 nanometres on sodium, whose work function is 2.28 electronvolts. Each red photon brings 1.91 electronvolts, and no electrons come out.', note: 'Red, 650 nm: hf = 1.91 eV < φ = 2.28 eV' },
      { say: 'In a wave picture, brighter light delivers more energy to every electron, so enough brightness should do it. Predict what happens if I make the light five times brighter.', note: 'Predict: five times brighter red light?' },
      { do: [{ set: { 'Intensity': 100 } }], wait: 2, say: 'Still nothing, however long we wait. More photons arrive each second, but each one is still too small, and an electron cannot save up energy from several photons.', note: 'More photons, none big enough: still no electrons' },
      { do: [{ set: { 'Wavelength': 450, 'Intensity': 20 } }], wait: 2, say: 'Now dim blue light, 450 nanometres. Each photon brings 2.76 electronvolts, more than the work function, and electrons fly out at once, even in this dim light.', note: 'Blue, 450 nm: hf = 2.76 eV > φ: emission at once' },
      { say: 'One photon gives all its energy to one electron. The electron spends at least 2.28 electronvolts escaping and leaves with at most the rest: 2.76 minus 2.28 is 0.48 electronvolts, the readout’s maximum kinetic energy.', note: 'KE<sub>max</sub> = hf − φ = 2.76 − 2.28 = 0.48 eV' },
      { do: [{ set: { 'Intensity': 100 } }], wait: 2, say: 'Brighter blue light gives more electrons every second, not faster ones. The maximum kinetic energy stays at 0.48 electronvolts.', note: 'Intensity sets how many electrons, not their energy' },
      { do: [{ choose: 'zn' }], wait: 1, say: 'Switch the plate to zinc, with a work function of 4.3 electronvolts. The same blue photons can no longer free a single electron.', note: 'Zinc: φ = 4.3 eV > 2.76 eV: no electrons' }
    ] },
  { after: 3, sim: 'plot', title: 'Stopping potential against frequency', spec: {
      x: [0, 20], y: [0, 5], xl: 'frequency f (× 10¹⁴ Hz)', yl: 'stopping potential Vs (V)',
      params: [{ n: 'f', label: 'Frequency of the light', min: 5, max: 20, step: 0.5, v: 10, unit: '× 10¹⁴ Hz' }],
      curves: [{ f: '0.4136*x - 2.28', c: 'blue', label: 'sodium, φ = 2.28 eV' }, { f: '0.4136*x - 4.3', c: 'orange', label: 'zinc, φ = 4.3 eV' }],
      marks: [{ x: 'f' }],
      dots: [{ x: 'f', y: '0.4136*f - 2.28', c: 'blue' }, { x: 'f', y: '0.4136*f - 4.3', c: 'orange' }],
      read: [{ label: 'Photon energy hf', f: '0.4136*f', unit: 'eV', d: 2 }, { label: 'V<sub>s</sub> sodium', f: 'max(0, 0.4136*f - 2.28)', unit: 'V', d: 2 }, { label: 'V<sub>s</sub> zinc', f: 'max(0, 0.4136*f - 4.3)', unit: 'V', d: 2 }] },
    steps: [
      { say: 'This graph shows the stopping potential, the reverse voltage that just stops the fastest electrons, against the frequency of the light. Blue is sodium, orange is zinc.', note: 'eV<sub>s</sub> = KE<sub>max</sub> = hf − φ' },
      { say: 'Both are straight lines with the same slope, h over e, 4.1 times ten to the minus 15 volt seconds. The slope comes from the photon, so it is the same for every metal.', note: 'Same gradient h/e for every metal' },
      { say: 'Each line starts at its threshold frequency: 5.5 times ten to the 14 hertz for sodium and 10.4 for zinc. Below that, no electrons at all.', note: 'f₀ = φ/h: 5.5 × 10¹⁴ Hz (Na), 10.4 × 10¹⁴ Hz (Zn)' },
      { say: 'At 10 times ten to the 14 hertz, ultraviolet of 300 nanometres, each photon brings 4.14 electronvolts. Sodium gives a stopping potential of 1.86 volts: 4.14 minus 2.28.', note: 'f = 10 × 10¹⁴ Hz: V<sub>s</sub> = 4.14 − 2.28 = 1.86 V' },
      { say: 'Predict the stopping potential for zinc at this frequency.', note: 'Predict: zinc at 10 × 10¹⁴ Hz?' },
      { say: 'Zero. Zinc has not even started emitting, because 4.14 electronvolts is less than its work function of 4.3.', note: 'hf = 4.14 eV < 4.3 eV: no emission from zinc' },
      { do: [{ set: { 'Frequency': 15 } }], wait: 1, say: 'At 15 times ten to the 14 hertz both lines have climbed: sodium to 3.92 volts, zinc to 1.90. Extended backwards, each line would cut the voltage axis at minus the work function over e, which is how Millikan measured both h and the work function.', note: 'Gradient → h; intercept → −φ/e' }
    ] }
];
