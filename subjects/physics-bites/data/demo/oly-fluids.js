(window.PB_DEMO = window.PB_DEMO || {})['oly-fluids'] = [
  { after: 2, sim: 'plot', title: 'Why spinning water makes a parabola', spec: {
      x: [-10, 10], y: [0, 20], xl: 'distance from the axis r (cm)', yl: 'height of the water surface (cm)',
      params: [{ n: 'w', label: 'Spin rate ω', min: 2, max: 18, step: 0.5, v: 2, unit: 'rad/s' }],
      curves: [{ f: '10 + w*w*x*x/1960 - w*w/39.2', c: 'blue', label: 'z = ω²r²/2g + constant' }],
      area: 0, ghost: true,
      marks: [{ y: '10', label: 'level at rest', c: 'teal' }],
      dots: [{ x: '0', y: '10 - w*w/39.2', label: 'centre', c: 'yellow' }, { x: '10', y: '10 + w*w/39.2', c: 'yellow' }],
      read: [{ label: 'Edge rises and centre drops by', f: 'w*w/39.2', unit: 'cm', d: 2 }, { label: 'Focal length g/2ω²', f: '980/(2*w*w)', unit: 'cm', d: 1 }] },
    steps: [
      { say: 'A cylinder of water 20 centimetres across and 10 centimetres deep, turning slowly at 2 radians per second. The graph is a slice through it, and the surface is almost flat.', note: 'R = 10 cm, 10 cm deep, ω = 2 rad/s: nearly flat' },
      { say: 'Predict: spin it at 10 radians per second, about one and a half turns a second. Where does the water go, and what shape is the surface?', note: 'Predict: ω = 10 rad/s → what shape?' },
      { do: [{ set: { 'Spin rate': 10 } }], say: 'It climbs the wall. The edge rises by 2.55 centimetres, and the centre drops by exactly the same amount.', note: 'ω = 10: edge +2.55 cm, centre −2.55 cm' },
      { say: 'Ride with the water. Each bit feels gravity down and a centrifugal pull outwards of omega squared r. The surface settles at right angles to the total, so its slope is omega squared r over g. A slope that grows in proportion to r makes a parabola.', note: 'Slope dz/dr = ω²r/g ∝ r → z = ω²r²/2g' },
      { say: 'At the wall the slope is 1.02, about 45 degrees. Why are rise and drop equal? No water is added, so the average height stays 10. Averaged over the disc, r squared is half of R squared, so the surface is as far above 10 at the wall as below it at the centre.', note: 'Mean of r² over the disc = R²/2 → rise = drop = ω²R²/4g' },
      { do: [{ set: { 'Spin rate': 15 } }], say: 'One and a half times faster, and the rise is 2.25 times bigger, 5.74 centimetres. Density never appears, so mercury takes exactly the same shape: a perfect parabolic mirror, here with a focal length of 2.2 centimetres.', note: 'ω = 15: rise 5.74 cm (× 2.25). Mirror focal length g/2ω² = 2.2 cm' },
      { say: 'Liquid mirror telescopes spin slowly, a few turns a minute, because the focal length goes as 1 over omega squared and they need focal lengths of metres.', note: 'f = g/2ω²: slow spin → long focal length' }
    ] },
  { after: 4, sim: 'plot', title: 'Draining a tank: the last half takes longest', spec: {
      x: [0, 300], y: [0, 2.2], xl: 'time (s)', yl: 'depth of water h (m)',
      params: [{ n: 'h', label: 'Starting depth h₀', min: 0.2, max: 2, step: 0.1, v: 0.5, unit: 'm' }],
      curves: [
        { f: 'pow(max(0, sqrt(h) - sqrt(4.9)*x/400), 2)', c: 'blue', label: 'h(t), with v = √(2gh) at the hole' },
        { f: 'h - sqrt(19.6*h)*x/400', c: 'orange', dash: true, label: 'if the flow kept its starting rate' }],
      ghost: true,
      marks: [{ y: 'h/2', label: 'half full', c: 'teal' }],
      read: [{ label: 'Empty after', f: '400*sqrt(2*h/9.8)', unit: 's', d: 0 }, { label: 'Top half gone after', f: '(1-1/sqrt(2))*400*sqrt(2*h/9.8)', unit: 's', d: 0 }, { label: 'Jet speed at the start', f: 'sqrt(19.6*h)', unit: 'm/s', d: 2 }] },
    steps: [
      { say: 'A tank of water half a metre deep drains through a hole in its floor, 400 times smaller in area than the tank. The water leaves at the speed it would have after falling from the surface: 3.13 metres per second at first.', note: 'h₀ = 0.5 m, A/a = 400, jet √(2gh₀) = 3.13 m/s' },
      { say: 'Predict: the top half and the bottom half of the water are equal volumes. Which half takes longer to drain out?', note: 'Predict: top half or bottom half, which is slower?' },
      { say: 'The bottom half, by far. The top half is gone after 37 seconds, where the curve crosses the teal line, but the tank only empties after 128 seconds. As the level falls, so does the pressure pushing water out, and the jet slows.', note: 'Top half: 37 s. Bottom half: 128 − 37 = 91 s' },
      { say: 'The dashed orange line is the flow kept at its starting rate. It empties in 64 seconds, exactly half the real time. The depth falls as the square of the time left, and the tangent to such a curve always cuts the axis halfway.', note: 'h = h₀(1 − t/T)²: tangent at t = 0 hits zero at T/2 = 64 s' },
      { say: 'Predict: if the tank is four times deeper, how much longer will it take to empty?', note: 'Predict: h₀ × 4 → time × ?' },
      { do: [{ set: { 'Starting depth': 2 } }], say: 'Only twice as long, 256 seconds. There is four times the water, but it leaves twice as fast, because the jet speed goes as the square root of the depth.', note: 'h₀ = 2 m: T = 256 s (× 2), jet 6.26 m/s (× 2)' },
      { say: 'A real hole does worse: the jet narrows just after leaving it, so the flow is only about 60 percent of this, and a real tank takes about two thirds longer again.', note: 'Real jets contract: flow ≈ 0.6 a√(2gh), time ≈ T/0.6' }
    ] },
  { after: 6, sim: 'plot', title: 'Stokes’ law and where it stops working', spec: {
      x: [0, 6], y: [0, 40], xl: 'ball radius r (mm)', yl: 'terminal speed (cm/s)',
      params: [{ n: 'r', label: 'Ball radius r', min: 0.5, max: 6, step: 0.5, v: 1, unit: 'mm' },
               { n: 'e', label: 'Viscosity η', min: 0.2, max: 2, step: 0.1, v: 1.4, unit: 'Pa s' }],
      curves: [{ f: '2*pow(x/1000,2)*6540*9.8/(9*e)*100', c: 'blue', label: 'v_t = 2r²(ρ_s − ρ_f)g/9η' }],
      marks: [{ x: '1000*cbrt(9*e*e/(4*1260*6540*9.8))', label: 'Re = 1', c: 'red' }],
      dots: [{ x: 'r', y: '2*pow(r/1000,2)*6540*9.8/(9*e)*100', label: 'our ball', c: 'yellow' }],
      read: [{ label: 'Terminal speed', f: '2*pow(r/1000,2)*6540*9.8/(9*e)*100', unit: 'cm/s' }, { label: 'Re', f: '1260*(2*pow(r/1000,2)*6540*9.8/(9*e))*2*(r/1000)/e' }] },
    steps: [
      { say: 'Steel balls falling through glycerine, which has a viscosity of 1.4 pascal seconds. The curve is the terminal speed from Stokes’ law, against the radius. A ball 1 millimetre in radius falls at 1.02 centimetres per second.', note: 'Steel in glycerine, η = 1.4 Pa s: r = 1 mm → 1.02 cm/s' },
      { say: 'Predict: double the radius. How much faster will it fall?', note: 'Predict: r × 2 → v × ?' },
      { do: [{ set: { 'Ball radius': 2 } }], say: 'Four times faster, 4.07 centimetres per second. The weight less the buoyancy grows as the volume, r cubed, but Stokes drag grows only as r times v. To balance them, v must grow as r squared.', note: 'r = 2 mm: 4.07 cm/s. r³ ∝ rv → v ∝ r²' },
      { do: [{ set: { 'Viscosity': 0.7 } }], say: 'Halve the viscosity and the speed doubles, to 8.14. That is how viscosity is measured: time a falling ball over a marked distance, then turn Stokes’ law round.', note: 'η = 0.7 Pa s: 8.14 cm/s. Measure v_t → find η' },
      { do: [{ set: { 'Viscosity': 1.4, 'Ball radius': 5 } }], say: 'Back in glycerine with a big ball, 5 millimetres. The curve says 25.4 centimetres per second, but look at the Reynolds number in the readout: 2.29. Stokes’ law assumed it was much less than 1.', note: 'r = 5 mm: formula gives 25.4 cm/s, but Re = 2.29' },
      { say: 'Re grows as r cubed, because both the speed and the size grow. Beyond the red line, at 3.8 millimetres, inertia matters, the drag grows faster than Stokes says, and a real ball falls slower than the curve. Choose balls small enough to keep Re well under 1.', note: 'Re ∝ r³. Past Re = 1 (3.8 mm here) the real ball is slower' }
    ] }
];
