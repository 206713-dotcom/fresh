(window.PB_EX = window.PB_EX || {})['al-medical'] = { sec: [
  { ex: [
    'At 3.5 MHz in soft tissue, where sound travels at 1540 m/s, the wavelength is 0.44 mm, which sets roughly the smallest detail the scan can show.',
    'Higher frequencies show finer detail but are absorbed faster, so a scanner might use about 7.5 MHz for shallow structures and about 3 MHz to see deep inside the abdomen.',
    'The crystal sends a pulse only a few cycles long and then listens, because it cannot measure an echo while it is still sending.'
  ] },
  { ex: [
    'Between air and soft tissue, about 400 and 1.63 × 10⁶ kg m⁻² s⁻¹, the reflected fraction works out at 0.999, so without gel 99.9% of the ultrasound would bounce straight back off the skin.',
    'Between muscle and fat, about 1.70 × 10⁶ and 1.38 × 10⁶, only about 1% reflects, which is enough for a weak but useful echo while most of the beam goes on deeper.',
    'Only the difference between the two impedances matters for the reflection, not which one comes first, because the difference is squared.'
  ], leg: [
    { s: '<i>Z</i>', m: 'the acoustic impedance', u: 'kg m⁻² s⁻¹', us: 'kilograms per square metre per second' },
    { s: 'ρ', m: 'the density of the material', u: 'kg/m³', us: 'kilograms per cubic metre' },
    { s: '<i>c</i>', m: 'the speed of sound in the material', u: 'm/s', us: 'metres per second' },
    { s: '<i>I</i><sub><i>R</i></sub>', m: 'the reflected intensity', u: 'W/m²', us: 'watts per square metre' },
    { s: '<i>I</i><sub>0</sub>', m: 'the incident intensity', u: 'W/m²', us: 'watts per square metre' },
    { s: '<i>Z</i><sub>2</sub>', m: 'the acoustic impedance of the second material', u: 'kg m⁻² s⁻¹', us: 'kilograms per square metre per second' },
    { s: '<i>Z</i><sub>1</sub>', m: 'the acoustic impedance of the first material', u: 'kg m⁻² s⁻¹', us: 'kilograms per square metre per second' }
  ] },
  { ex: [
    'A tube running at 100 kV makes photons of at most 100 keV, so its shortest wavelength is about 0.012 nm.',
    'If 100 kV drives 10 mA, the tube takes 1000 W, and with about 1% becoming X-rays roughly 990 W is left as heat in the anode.',
    'Suppose bone has μ = 0.60 cm⁻¹ and soft tissue 0.20 cm⁻¹: 2.0 cm of bone lets through about 30% of the beam but 2.0 cm of tissue about 67%, and that difference is the image.'
  ], leg: [
    { s: 'λ<sub>min</sub>', m: 'the shortest X-ray wavelength produced', u: 'm', us: 'metres' },
    { s: '<i>e</i>', m: 'the elementary charge', u: 'C', us: 'coulombs' },
    { s: '<i>V</i>', m: 'the accelerating voltage of the tube', u: 'V', us: 'volts' },
    { s: '<i>I</i>', m: 'the transmitted intensity', u: 'W/m²', us: 'watts per square metre' },
    { s: '<i>I</i><sub>0</sub>', m: 'the incident intensity', u: 'W/m²', us: 'watts per square metre' },
    { s: 'μ', m: 'the attenuation coefficient', u: 'm⁻¹', us: 'per metre' },
    { s: '<i>x</i>', m: 'the thickness of material', u: 'm', us: 'metres' }
  ] },
  { ex: [
    'An ordinary X-ray squashes the whole body into one flat shadow, so the heart, ribs and spine overlap; CT separates them by imaging one thin slice at a time.',
    'For each slice, the computer works out which pattern of attenuation in every small voxel would produce all the readings taken from hundreds of directions.',
    'A CT scan of the chest gives a dose of several millisieverts, dozens of times that of a single chest X-ray, so it is used only when the extra detail is needed.'
  ] },
  { ex: [
    'The electron and positron are nearly at rest when they meet, so their total momentum is about zero and the two photons must fly off in opposite directions with equal energy.',
    'If the annihilation happens 15 cm from the centre between two detectors, one photon travels 30 cm further than the other and arrives 1.0 ns later, and modern scanners use that delay to pin down the position.',
    'Fluorine-18 has a half-life of about 110 minutes, so the tracer must be made nearby and used within hours.'
  ], leg: [
    { s: '<i>E</i><sub>γ</sub>', m: 'the energy of each gamma photon', u: 'J', us: 'joules' },
    { s: '<i>m</i><sub><i>e</i></sub>', m: 'the rest mass of an electron', u: 'kg', us: 'kilograms' },
    { s: '<i>c</i>', m: 'the speed of light', u: 'm/s', us: 'metres per second' }
  ] }
] };
