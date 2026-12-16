(window.PB_DEMO = window.PB_DEMO || {})['al-fluids'] = [
  { after: 1, sim: 'plot', title: 'Pressure grows steadily with depth', spec: {
      x: [0, 20], y: [0, 400], xl: 'depth h (m)', yl: 'pressure (kPa)',
      params: [{ n: 'rho', label: 'Liquid density ρ', min: 600, max: 1400, step: 100, v: 1000, unit: 'kg/m³' },
               { n: 'h', label: 'Depth', min: 0, max: 20, step: 1, v: 10, unit: 'm' }],
      curves: [{ f: '101 + rho*9.81*x/1000', c: 'blue', label: 'total pressure' }, { f: 'rho*9.81*x/1000', c: 'orange', dash: true, label: 'extra from the liquid, ρgh' }],
      ghost: true,
      marks: [{ x: 'h' }, { y: '101', label: 'atmosphere', c: 'green' }],
      dots: [{ x: 'h', y: '101 + rho*9.81*h/1000', c: 'blue' }, { x: 'h', y: 'rho*9.81*h/1000', c: 'orange' }],
      read: [{ label: 'ρgh', f: 'rho*9.81*h/1000', unit: 'kPa', d: 1 }, { label: 'Total', f: '101 + rho*9.81*h/1000', unit: 'kPa', d: 1 }] },
    steps: [
      { say: 'This is the pressure under water against depth. At the surface it is not zero: the atmosphere already presses down with about 101 kilopascals.', note: 'At the surface: atmospheric pressure ≈ 101 kPa' },
      { say: 'Each metre down adds the weight of another metre of water on every square metre: rho times g, which is 9.81 kilopascals per metre. The same amount every metre, so the line is straight.', note: 'Each metre adds ρg = 1000 × 9.81 Pa = 9.81 kPa' },
      { say: 'At 10 metres the water alone adds 98.1 kilopascals, almost another whole atmosphere, and the total is 199.1, about double the pressure at the surface.', note: 'h = 10 m: ρgh = 98.1 kPa; total 199.1 kPa' },
      { say: 'Predict: how would the line change in a less dense liquid, such as oil?', note: 'Predict: a less dense liquid' },
      { do: [{ set: { 'Liquid density': 800 } }], say: 'It is less steep. Oil of density 800 adds only 78.5 kilopascals at 10 metres, because each metre of it weighs less.', note: 'ρ = 800 kg/m³: ρgh = 78.5 kPa at 10 m' },
      { say: 'Notice what is not on this graph: the width or shape of the container. Pressure depends only on depth and density, so a thin pipe of water 10 metres tall presses on its base exactly as hard as a lake 10 metres deep.', note: 'Only depth and density: the container\'s shape does not matter' }
    ] },
  { after: 2, sim: 'plot', title: 'Upthrust is a difference of pressures', spec: {
      x: [0, 3], y: [0, 4000], xl: 'depth of the block\'s top face h (m)', yl: 'force (N)',
      params: [{ n: 'L', label: 'Block height', min: 0.2, max: 1, step: 0.1, v: 0.5, unit: 'm' },
               { n: 'h', label: 'Depth of the top', min: 0, max: 3, step: 0.5, v: 0.5, unit: 'm' }],
      curves: [{ f: '1000*9.81*(x + L)*0.1', c: 'blue', label: 'water pushing up on the bottom' }, { f: '1000*9.81*x*0.1', c: 'orange', label: 'water pushing down on the top' }, { f: '1000*9.81*L*0.1', c: 'green', label: 'difference = upthrust' }],
      marks: [{ x: 'h' }],
      dots: [{ x: 'h', y: '1000*9.81*(h + L)*0.1', c: 'blue' }, { x: 'h', y: '1000*9.81*h*0.1', c: 'orange' }],
      read: [{ label: 'Up on the bottom', f: '981*(h + L)', unit: 'N', d: 1 }, { label: 'Down on the top', f: '981*h', unit: 'N', d: 1 }, { label: 'Upthrust', f: '981*L', unit: 'N', d: 1 }] },
    steps: [
      { say: 'A block 0.5 metres tall, with top and bottom faces of 0.1 square metres, is held under water. The water pushes down on its top face and up on its bottom face.', note: 'Block: height 0.5 m, faces of area 0.1 m²' },
      { say: 'Both forces grow with depth, because pressure does. But the bottom is always 0.5 metres deeper than the top, so the push up always beats the push down.', note: 'The bottom is always 0.5 m deeper → pushes harder' },
      { do: [{ set: { 'Depth of the top': 2.5 }, secs: 2 }], wait: 1, say: 'Sink it deeper. Both pushes grow, but the gap between the blue and orange lines stays the same. The green line, the upthrust, is flat at 490.5 newtons.', note: 'Same gap at every depth: upthrust 490.5 N' },
      { say: 'That number is the weight of the water the block has pushed aside. 0.05 cubic metres of water has a mass of 50 kilograms, and a weight of 490.5 newtons. Archimedes\' principle comes straight out of the pressure difference.', note: 'Displaced water: 0.05 m³ × 1000 kg/m³ × 9.81 N/kg = 490.5 N' },
      { say: 'Predict: what happens to the upthrust if the block is twice as tall?', note: 'Predict: a block twice as tall' },
      { do: [{ set: { 'Block height': 1 } }], say: 'The gap doubles, to 981 newtons, and it is still the same at every depth. Upthrust depends on the volume of liquid displaced, not on how deep the object is.', note: 'L = 1.0 m: upthrust 981.0 N, at any depth' }
    ] },
  { after: 3, sim: 'plot', title: 'How much of a floating object is under?', spec: {
      x: [0, 1500], y: [0, 1.2], xl: 'density of the object (kg/m³)', yl: 'fraction of its volume under the surface',
      params: [{ n: 'rf', label: 'Liquid density', min: 700, max: 1300, step: 10, v: 1000, unit: 'kg/m³' },
               { n: 'rb', label: 'Object density', min: 100, max: 1500, step: 10, v: 920, unit: 'kg/m³' }],
      curves: [{ f: 'min(x/rf, 1)', c: 'blue', label: 'fraction submerged = ρ_object / ρ_liquid' }],
      ghost: true,
      marks: [{ x: 'rf', label: 'liquid\'s density', c: 'green' }],
      dots: [{ x: 'rb', y: 'min(rb/rf, 1)', label: 'ice', c: 'orange' }],
      read: [{ label: 'Ice under the surface', f: '100*min(rb/rf, 1)', unit: '%', d: 1 }] },
    steps: [
      { say: 'A block of ice, density 920 kilograms per cubic metre, floats in fresh water. The readout says 92 percent of it is under the surface.', note: 'Ice (920 kg/m³) in water: 92.0% submerged' },
      { say: 'Why 92? It sinks until the water it pushes aside weighs as much as the whole block. Water is denser than ice, so only 920 parts in 1000 of the block need to be under.', note: 'Floats when the displaced liquid weighs as much as it does' },
      { do: [{ set: { 'Liquid density': 1030 } }], say: 'In sea water, of density 1030, the ice floats a little higher, with 89.3 percent under. A denser liquid needs less volume displaced to give the same upthrust.', note: 'Sea water (1030 kg/m³): 89.3% submerged' },
      { say: 'Predict: what happens to ice in a liquid of density 800, such as oil?', note: 'Predict: ice in a liquid of 800 kg/m³' },
      { do: [{ set: { 'Liquid density': 800 } }], say: 'It sinks. The ice is now denser than the liquid, so even completely under, the liquid it displaces weighs less than the ice. The blue line reaches 100 percent at the liquid\'s own density, marked in green.', note: 'ρ_object > ρ_liquid: it sinks' },
      { say: 'A hydrometer uses exactly this. It floats deeper in a less dense liquid, so the level on its stem reads the density.', note: 'Hydrometer: floats deeper in less dense liquids' }
    ] }
];
