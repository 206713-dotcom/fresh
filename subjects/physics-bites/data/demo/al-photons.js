(window.PB_DEMO = window.PB_DEMO || {})['al-photons'] = [
  { after: 1, sim: 'photo', title: 'Brighter means more photons, not bigger ones', steps: [
      { do: [{ choose: 'zn' }, { set: { 'Wavelength': 700, 'Intensity': 20 } }], say: 'A dim red lamp at 700 nanometres shines on a zinc plate. Each little wiggle is one photon, and the readout gives the energy of each: 1.77 electronvolts.', note: 'λ = 700 nm: E = hc/λ = 1.77 eV per photon' },
      { do: [{ set: { 'Intensity': 100 } }], wait: 2, say: 'Turn the brightness up five times. Five times as many photons arrive each second, but each one still carries 1.77 electronvolts.', note: 'Brighter: more photons per second, same energy each' },
      { say: 'The zinc stays quiet. Freeing an electron from zinc takes 4.3 electronvolts, and no single red photon has that much, however many of them arrive.', note: 'No photon reaches zinc’s 4.3 eV: no electrons' },
      { say: 'Predict what happens to the energy of each photon if I change the colour to violet, 400 nanometres.', note: 'Predict: λ = 400 nm?' },
      { do: [{ set: { 'Wavelength': 400 } }], wait: 1, say: 'It rises to 3.10 electronvolts, almost twice as much. Energy is h c over lambda, so a shorter wavelength means a bigger packet of energy.', note: 'E = hc/λ: 400 nm → 3.10 eV' },
      { say: 'In joules, multiply by 1.60 times ten to the minus 19: 3.10 electronvolts is 5.0 times ten to the minus 19 joules.', note: '3.10 eV × 1.60 × 10⁻¹⁹ = 5.0 × 10⁻¹⁹ J' },
      { do: [{ set: { 'Wavelength': 200 } }], wait: 2, say: 'Into the ultraviolet, 200 nanometres: 6.20 electronvolts per photon, enough to free electrons from zinc at last. The quick rule is 1240 divided by the wavelength in nanometres.', note: 'E (eV) ≈ 1240 ÷ λ (nm): 200 nm → 6.20 eV' }
    ] },
  { after: 4, sim: 'plot', title: 'The de Broglie wavelength of an electron', spec: {
      x: [0, 5000], y: [0, 0.15], xl: 'accelerating voltage V (V)', yl: 'wavelength λ (nm)',
      params: [{ n: 'V', label: 'Accelerating voltage', min: 100, max: 5000, step: 100, v: 1000, unit: 'V' }],
      curves: [{ f: '1.226/sqrt(x)', c: 'blue', label: 'λ = h/√(2meV)' }],
      dots: [{ x: 'V', y: '1.226/sqrt(V)' }],
      read: [{ label: 'λ', f: '1.226/sqrt(V)', unit: 'nm', d: 4 }, { label: 'Momentum p', f: '0.540*sqrt(V)', unit: '× 10⁻²⁴ kg m/s', d: 1 }] },
    steps: [
      { say: 'The de Broglie wavelength of an electron, against the voltage that accelerates it from rest. The dot is at 1000 volts, where the wavelength is 0.0388 nanometres.', note: 'V = 1000 V: λ = 0.0388 nm' },
      { say: 'Why does it fall? The electron gains kinetic energy e V, so its momentum is the square root of 2 m e V, and the wavelength is h divided by that momentum.', note: 'eV = p²/2m → p = √(2meV) → λ = h/p' },
      { say: 'Before I raise the voltage four times, to 4000 volts, predict the new wavelength.', note: 'Predict: V × 4?' },
      { do: [{ set: { 'Accelerating voltage': 4000 } }], wait: 1, say: 'It halves, to 0.0194 nanometres: four times the energy gives only twice the momentum. In a diffraction tube, the rings shrink as the voltage goes up.', note: 'V × 4 → p × 2 → λ ÷ 2 = 0.0194 nm' },
      { do: [{ set: { 'Accelerating voltage': 100 } }], wait: 1, say: 'Down at 100 volts it is 0.1226 nanometres, about the spacing of atoms in a crystal. That is why crystals diffract electrons so well.', note: 'V = 100 V: λ = 0.123 nm ≈ atomic spacing' },
      { say: 'A proton through the same 100 volts gains the same energy, but it is 1836 times heavier, so it has about 43 times the momentum and a wavelength 43 times shorter.', note: 'Proton: p × √1836 ≈ 43, so λ ÷ 43' }
    ] }
];
