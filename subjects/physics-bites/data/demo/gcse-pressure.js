(window.PB_DEMO = window.PB_DEMO || {})['gcse-pressure'] = [
  { after: 0, sim: 'plot', title: 'Same force, different area', spec: {
      x: [0, 0.12], y: [0, 60], xl: 'contact area A (m²)', yl: 'pressure p (kPa)',
      params: [{ n: 'F', label: 'Weight of the student', min: 300, max: 900, step: 50, v: 600, unit: 'N' }],
      curves: [{ f: 'F/x/1000', c: 'blue', label: 'p = F ÷ A' }],
      dots: [{ x: '0.04', y: 'F/0.04/1000', label: 'two feet' }, { x: '0.02', y: 'F/0.02/1000', label: 'one foot' }, { x: '0.1', y: 'F/0.1/1000', label: 'snowshoes' }],
      read: [{ label: 'Two feet (0.04 m²)', f: 'F/0.04/1000', unit: 'kPa', d: 1 }, { label: 'one foot', f: 'F/0.02/1000', unit: 'kPa', d: 1 }, { label: 'snowshoes (0.1 m²)', f: 'F/0.1/1000', unit: 'kPa', d: 1 }],
      trace: 0, ghost: true, xn: 'A', xu: 'm²', yn: 'p', yu: 'kPa' },
    steps: [
      { say: 'A student who weighs 600 newtons stands on the floor. The curve shows the pressure under her feet against the area in contact with the floor.', note: 'Force F = 600 N' },
      { say: 'On both feet, with 0.04 square metres of shoe touching the floor, the pressure is 600 divided by 0.04: 15 000 pascals, or 15 kilopascals.', note: 'p = 600 ÷ 0.04 = 15 000 Pa = 15 kPa' },
      { say: 'Predict: what happens to the pressure if she stands on one foot?', note: 'Predict: one foot?' },
      { say: 'Half the area, so twice the pressure: 30 kilopascals. Her weight has not changed; it is squeezed onto half as much floor.', note: 'p = 600 ÷ 0.02 = 30 kPa' },
      { say: 'Follow the curve to the right. Snowshoes with 0.1 square metres in contact bring the pressure down to 6 kilopascals, so she does not sink into soft snow.', note: 'Snowshoes: 600 ÷ 0.1 = 6 kPa' },
      { say: 'Follow it to the left and the pressure shoots up. A knife edge or the point of a drawing pin has a tiny area, so even a small force gives an enormous pressure.', note: 'Tiny area → huge pressure: knives, pins' },
      { do: [{ set: { 'Weight': 900 } }], say: 'A heavier person, 900 newtons, raises the pressure at every area by half as much again: 22.5 kilopascals on two feet.', note: 'F = 900 N → 900 ÷ 0.04 = 22.5 kPa' }
    ] },
  { after: 2, sim: 'plot', title: 'Pressure grows steadily with depth', spec: {
      x: [0, 10], y: [0, 140], xl: 'depth below the surface h (m)', yl: 'pressure from the liquid (kPa)',
      params: [{ n: 'r', label: 'Liquid density', min: 700, max: 1400, step: 10, v: 1000, unit: 'kg/m³' }],
      curves: [{ f: 'r*9.8*x/1000', c: 'blue', label: 'Δp = ρgΔh' }],
      dots: [{ x: '2', y: 'r*9.8*2/1000', label: '2.0 m' }],
      read: [{ label: 'Pressure from the liquid at 2.0 m', f: 'r*9.8*2/1000', unit: 'kPa', d: 1 }, { label: 'rise for each metre', f: 'r*9.8/1000', unit: 'kPa', d: 1 }],
      trace: 0, ghost: true, xn: 'h', xu: 'm', yn: 'Δp', yu: 'kPa' },
    steps: [
      { say: 'This line shows the extra pressure from the water against depth, in fresh water with a density of 1000 kilograms per cubic metre.', note: 'Fresh water: ρ = 1000 kg/m³' },
      { say: 'At the bottom of a 2 metre pool, the water adds 1000 times 9.8 times 2: 19 600 pascals, or 19.6 kilopascals.', note: 'Δp = 1000 × 9.8 × 2.0 = 19 600 Pa' },
      { say: 'Why a straight line? Each metre deeper there is one more metre of water above you, adding the same weight on every square metre. So the pressure rises by the same 9.8 kilopascals every metre.', note: 'Each metre adds the same weight above: +9.8 kPa' },
      { say: 'Predict: in sea water, which is denser, will the line be steeper or flatter?', note: 'Predict: denser sea water?' },
      { do: [{ set: { 'Liquid density': 1030 } }], say: 'Steeper. Each metre of sea water has more mass, so it presses down harder: 20.2 kilopascals at 2 metres.', note: 'ρ = 1030 kg/m³ → 20.2 kPa at 2.0 m' },
      { do: [{ set: { 'Liquid density': 800 } }], say: 'A less dense liquid, such as oil at 800, gives a flatter line: 15.7 kilopascals at 2 metres.', note: 'ρ = 800 kg/m³ → 15.7 kPa at 2.0 m' },
      { say: 'Only the density and the depth appear. The width and shape of the container do not, so a thin vase and a wide bath filled to the same depth have the same pressure at the bottom.', note: 'Shape and width do not matter: only ρ and h' }
    ] },
  { after: 3, sim: 'plot', title: 'A diver under the atmosphere and the water', spec: {
      x: [0, 30], y: [0, 450], xl: 'depth h (m)', yl: 'pressure (kPa)',
      params: [{ n: 'd', label: 'Depth of the diver', min: 0, max: 30, step: 1, v: 0, unit: 'm' }],
      curves: [{ f: '101 + 9.8*x', c: 'blue', label: 'total pressure' }, { f: '9.8*x', c: 'teal', dash: true, label: 'from the water alone' }],
      marks: [{ y: '101', label: 'atmosphere 101 kPa', c: 'yellow' }],
      dots: [{ x: 'd', y: '101 + 9.8*d', label: 'diver' }],
      read: [{ label: 'Total pressure on the diver', f: '101 + 9.8*d', unit: 'kPa', d: 0 }, { label: 'times the surface pressure', f: '(101 + 9.8*d)/101', unit: '', d: 1 }] },
    steps: [
      { say: 'Now add the air. At the surface the atmosphere already presses with about 101 kilopascals, so the total pressure line starts there, not at zero.', note: 'At the surface: p = 101 kPa (the atmosphere)' },
      { say: 'The dashed line is the water’s part alone, rising 9.8 kilopascals every metre. The total is always 101 kilopascals more.', note: 'p total = p atm + ρgh' },
      { say: 'Predict: how deep must a diver go for the total pressure to double?', note: 'Predict: where does the pressure double?' },
      { do: [{ set: { 'Depth': 10 }, secs: 2 }], say: 'About 10 metres. There the water adds 98 kilopascals, almost another atmosphere, so the total is 199 kilopascals, about twice the surface value.', note: '10 m: 101 + 98 = 199 kPa ≈ 2 atmospheres' },
      { do: [{ set: { 'Depth': 20 }, secs: 2 }], say: 'At 20 metres the total is 297 kilopascals, almost three times the surface pressure. Every 10 metres of water adds about one more atmosphere.', note: '20 m: 101 + 196 = 297 kPa ≈ 3 atmospheres' },
      { say: 'We never feel the 101 kilopascals of air, because the pressure inside our bodies pushes back equally. What a diver feels on her ears is the extra pressure of the water.', note: 'We feel only the extra pressure from the water' }
    ] }
];
