(window.PB_DEMO = window.PB_DEMO || {})['oly-dimensions'] = [
  { after: 1, sim: 'spring', title: 'A period found from dimensions alone', steps: [
    { do: [{ set: { 'Damping': 0, 'Mass': 0.5, 'Spring constant': 20 } }, { press: 'Pull' }], say: 'Here is a mass of half a kilogram on a spring of stiffness 20 newtons per metre. Its period, in the readout, is 0.99 seconds.', note: 'm = 0.5 kg, k = 20 N/m → T = 0.99 s' },
    { say: 'Let us find the period without solving anything. It can only depend on the mass, in kilograms, and the stiffness, in newtons per metre, which is kilograms per second squared. The only way to make seconds is the square root of mass over stiffness.', note: '[m] = M, [k] = M T⁻² → T = C √(m/k)' },
    { say: 'So, before I make the mass four times bigger, predict the new period.', note: 'Predict: m × 4 → T × ?' },
    { do: [{ set: { 'Mass': 2 } }, { press: 'Pull' }], wait: 2, say: 'It is 1.99 seconds, twice as long. Four times the mass, the square root of four, twice the period, just as the dimensions said.', note: 'm = 2 kg → T = 1.99 s: × √4 = × 2' },
    { do: [{ set: { 'Spring constant': 80 } }, { press: 'Pull' }], wait: 2, say: 'Now four times the stiffness as well. Mass over stiffness is back where it started, and so is the period, 0.99 seconds, although the mass and the spring are both different.', note: 'm = 2, k = 80: m/k unchanged → T = 0.99 s again' },
    { say: 'Notice what is missing. Gravity only shifts where the mass hangs at rest, so it is not on the list. Then the size of the pull is the only length, and nothing can cancel it, so the period cannot depend on the amplitude.', note: 'The amplitude is a length that nothing can cancel: T cannot depend on it' },
    { say: 'Dimensions never give the number in front. Here 0.99 seconds times the square root of 20 over 0.5 is about 6.3, which is 2 pi. That needs the real equation of motion.', note: 'T √(k/m) = 0.99 × 6.32 ≈ 2π: the constant needs physics' }
  ] },
  { after: 2, sim: 'plot', title: 'Stokes or inertia? One number decides', spec: {
      x: [-4, 2], y: [-10, 4], xl: 'log₁₀ of speed (v in m/s)', yl: 'log₁₀ of drag (F in N)',
      params: [{ n: 'r', label: 'Sphere radius r', min: 0.5, max: 10, step: 0.5, v: 1, unit: 'mm' },
               { n: 'eta', label: 'Viscosity η', min: 1, max: 1000, step: 1, v: 1, unit: 'mPa s' }],
      curves: [
        { f: 'log10(6*PI*(eta/1000)*(r/1000)*pow(10,x) + 0.235*1000*PI*pow(r/1000,2)*pow(10,2*x))', c: 'blue', label: 'total drag' },
        { f: 'log10(6*PI*(eta/1000)*(r/1000)*pow(10,x))', c: 'green', dash: true, label: 'Stokes 6πηrv: slope 1' },
        { f: 'log10(0.235*1000*PI*pow(r/1000,2)*pow(10,2*x))', c: 'orange', dash: true, label: '½C_DρAv²: slope 2' }],
      marks: [{ x: 'log10(6*eta/(235*r))', label: 'the bend', c: 'yellow' }],
      read: [{ label: 'Bend at', f: '6*eta/(235*r)', unit: 'm/s' }, { label: 'Re at the bend', f: '1000*(6*eta/(235*r))*2*(r/1000)/(eta/1000)', d: 0 }] },
    steps: [
      { say: 'This is the drag on a ball 1 millimetre in radius moving through water. Both axes are logarithmic: one step along the bottom is ten times the speed, one step up the side is a hundred times the force.', note: 'Log–log: r = 1 mm sphere in water' },
      { say: 'On log scales a power law is a straight line whose slope is the power. The green line has slope 1, Stokes drag, proportional to speed. The orange line has slope 2, drag proportional to speed squared.', note: 'Slope 1: F ∝ v (viscous). Slope 2: F ∝ v² (inertial)' },
      { say: 'The blue curve, the total, follows whichever is bigger. The yellow bend is where viscosity stops mattering. For this ball it comes at about 0.026 metres per second.', note: 'The bend: v ≈ 0.026 m/s for this ball' },
      { say: 'Predict: if the liquid is a thousand times more viscous, about as thick as glycerine, which way does the bend move?', note: 'Predict: η × 1000 → the bend moves which way?' },
      { do: [{ set: { 'Viscosity': 1000 } }], wait: 1, say: 'The green line jumps up by a factor of a thousand. The orange line does not move at all, because inertia does not care about viscosity. So the bend slides a thousand times faster, to 25.5 metres per second.', note: 'Only the Stokes line moves: bend at 25.5 m/s' },
      { do: [{ set: { 'Sphere radius': 10 } }], wait: 1, say: 'Now make the ball ten times bigger. Both lines rise, but the orange one more, so the bend moves back down, to 2.55 metres per second.', note: 'r = 10 mm: bend at 2.55 m/s' },
      { say: 'Now read the Reynolds number at the bend: 51, every time. The ratio of the two drags is exactly Re divided by 51, so size, speed and liquid only matter through that one group. That is Buckingham at work.', note: 'Re at the bend = 51 always: F_inertial / F_viscous = Re/51' }
    ] },
  { after: 4, sim: 'plot', title: 'Why giants break: the square–cube law', spec: {
      x: [0, 6], y: [0, 40], xl: 'scale factor k (every length × k)', yl: 'compared with the original (× )',
      params: [{ n: 'k', label: 'Scale factor k', min: 1, max: 6, step: 0.5, v: 1 }],
      curves: [
        { f: 'x*x', c: 'orange', label: 'bone strength ∝ area: k²' },
        { f: 'x*x*x', c: 'red', label: 'weight ∝ volume: k³' },
        { f: 'x', c: 'blue', label: 'stress in the bone: k³/k² = k' },
        { f: '1', c: 'green', dash: true, label: 'jump height: k³/k³ = 1' }],
      marks: [{ y: '5', label: 'bone breaks (safety factor 5)', c: 'yellow' }],
      dots: [{ x: 'k', y: 'k*k*k', c: 'red' }, { x: 'k', y: 'k*k', c: 'orange' }, { x: 'k', y: 'k', label: 'stress', c: 'blue' }],
      read: [{ label: 'Weight ×', f: 'k*k*k', d: 1 }, { label: 'Strength ×', f: 'k*k', d: 1 }, { label: 'Stress ×', f: 'k', d: 1 }] },
    steps: [
      { say: 'Every line here compares a scaled up animal with the original, at scale factor 1. Every length is multiplied by k, including the thickness of the bones.', note: 'Scale every length by k (k = 1 is the original)' },
      { say: 'Predict: make the animal three times taller, with bones three times thicker. Is it just as strong for its size?', note: 'Predict: k = 3. Just as safe?' },
      { do: [{ set: { 'Scale factor': 3 } }], say: 'Its weight, in red, is 27 times bigger, because weight goes with volume. But a bone is as strong as its cross section, an area, so it is only 9 times stronger.', note: 'Weight × 27 (k³), strength × 9 (k²)' },
      { say: 'So the stress in its bones, in blue, is 27 divided by 9, three times higher. Stress is a volume effect divided by an area effect, so it grows in proportion to size.', note: 'Stress × 27/9 = 3: grows as k' },
      { do: [{ set: { 'Scale factor': 5 } }], say: 'Suppose a bone breaks at five times the stress of everyday life. Scale up by five and the blue line reaches the yellow one: the giant breaks its legs just standing. That is why an elephant has far thicker legs for its size than a gazelle.', note: 'k = 5: stress × 5 reaches the breaking line' },
      { say: 'The dashed green line never moves. Jump height is muscle work, which goes as volume, divided by weight, which also goes as volume. A flea and a person both jump tens of centimetres, not the same number of body lengths.', note: 'Jump height = work/weight ∝ k³/k³: the same for all sizes' }
    ] }
];
