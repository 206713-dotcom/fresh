(window.PB_DEMO = window.PB_DEMO || {})['al-medical'] = [
  { after: 1, sim: 'plot', title: 'Echoes come from a mismatch in impedance', spec: {
      x: [0, 9], y: [0, 1.4], xl: 'acoustic impedance of the second material Z₂ (× 10⁶ kg m⁻² s⁻¹)', yl: 'fraction of intensity reflected',
      params: [{ n: 'Z', label: 'Impedance Z₁ of the first material', min: 1.3, max: 1.8, step: 0.01, v: 1.63, unit: '× 10⁶' }],
      curves: [{ f: 'pow((x - Z)/(x + Z), 2)', c: 'blue', label: 'reflected fraction (Z₂ − Z₁)²/(Z₂ + Z₁)²' }],
      marks: [{ x: 'Z' }],
      dots: [{ x: '0.0004', y: 'pow((0.0004 - Z)/(0.0004 + Z), 2)', label: 'air', c: 'orange' }, { x: '1.38', y: 'pow((1.38 - Z)/(1.38 + Z), 2)', label: 'fat', c: 'orange' }, { x: '7.8', y: 'pow((7.8 - Z)/(7.8 + Z), 2)', label: 'bone', c: 'orange' }],
      read: [{ label: 'Reflected at air', f: '100*pow((0.0004 - Z)/(0.0004 + Z), 2)', unit: '%', d: 1 }, { label: 'at fat', f: '100*pow((1.38 - Z)/(1.38 + Z), 2)', unit: '%', d: 1 }, { label: 'at bone', f: '100*pow((7.8 - Z)/(7.8 + Z), 2)', unit: '%', d: 0 }] },
    steps: [
      { say: 'The fraction of ultrasound intensity reflected at a boundary, against the acoustic impedance of the material beyond it. The beam is travelling in soft tissue, impedance 1.63 times ten to the 6.', note: 'Beam in soft tissue: Z₁ = 1.63 × 10⁶ kg m⁻² s⁻¹' },
      { say: 'Where the second material matches the first, at the dashed line, the curve touches zero: nothing reflects. An echo needs a mismatch.', note: 'Z₂ = Z₁: no reflection' },
      { say: 'Fat, at 1.38, is close, so only 0.7 percent reflects: a weak echo, but most of the beam carries on to show deeper layers.', note: 'Tissue to fat: 0.7% reflected, 99.3% goes on' },
      { say: 'Bone, at 7.8, reflects 43 percent, which is why bone throws a shadow on an ultrasound scan: little of the beam gets past it.', note: 'Tissue to bone: 43% reflected' },
      { say: 'Air has an impedance of only 400. Predict how much reflects at a boundary between skin and air.', note: 'Predict: tissue to air?' },
      { say: 'The readout says 99.9 percent: almost nothing would get into the body. That is why the probe is coupled with gel, which fills the air gap with something close to skin.', note: 'Tissue to air: 99.9% reflected → use coupling gel' },
      { do: [{ set: { 'Impedance': 1.7 } }], wait: 1, say: 'Start from muscle instead, at 1.70, and the echo from fat rises to 1.1 percent. Only the size of the difference matters, because it is squared.', note: 'Muscle to fat: 1.1%' }
    ] },
  { after: 2, sim: 'plot', title: 'Why bone shows up on an X-ray', spec: {
      x: [0, 10], y: [0, 1], xl: 'thickness x (cm)', yl: 'fraction of the beam getting through I/I₀',
      params: [{ n: 'd', label: 'Thickness', min: 0.5, max: 10, step: 0.5, v: 2, unit: 'cm' }],
      curves: [{ f: 'exp(-0.2*x)', c: 'blue', label: 'soft tissue, μ = 0.20 cm⁻¹' }, { f: 'exp(-0.6*x)', c: 'orange', label: 'bone, μ = 0.60 cm⁻¹' }],
      marks: [{ x: 'd' }],
      dots: [{ x: 'd', y: 'exp(-0.2*d)', c: 'blue' }, { x: 'd', y: 'exp(-0.6*d)', c: 'orange' }],
      read: [{ label: 'Through tissue', f: '100*exp(-0.2*d)', unit: '%', d: 1 }, { label: 'through bone', f: '100*exp(-0.6*d)', unit: '%', d: 1 }, { label: 'Bone halves the beam every', f: 'log(2)/0.6', unit: 'cm', d: 2 }] },
    steps: [
      { say: 'The fraction of an X-ray beam that gets through, against thickness. Blue is soft tissue, with an attenuation coefficient of 0.20 per centimetre; orange is bone, at 0.60 per centimetre.', note: 'I = I₀e<sup>−μx</sup>: tissue μ = 0.20, bone μ = 0.60 cm⁻¹' },
      { say: 'Both fall exponentially. Each photon has the same chance of being absorbed or scattered in every centimetre, so each centimetre removes the same fraction of whatever is left.', note: 'Same fraction lost per cm → exponential' },
      { say: 'Through 2 centimetres, 67 percent gets through tissue but only 30 percent through bone. That difference is the picture: behind bone the detector gets less, and bone shows up pale.', note: '2 cm: tissue 67%, bone 30% → contrast' },
      { say: 'Every 1.16 centimetres of bone halves the beam: the natural log of 2 divided by mu. That is its half-value thickness.', note: 'x½ = ln 2 / μ = 0.693 ÷ 0.60 = 1.16 cm' },
      { say: 'Predict: through 8 centimetres of tissue, how much of the beam is left?', note: 'Predict: 8 cm of tissue?' },
      { do: [{ set: { 'Thickness': 8 } }], wait: 1, say: 'Only 20 percent, and through 8 centimetres of bone, less than 1 percent. Thick parts of the body need a more intense or more penetrating beam, which means a bigger dose.', note: '8 cm: tissue 20%, bone 0.8%' }
    ] }
];
