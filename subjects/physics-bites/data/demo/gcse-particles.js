(window.PB_DEMO = window.PB_DEMO || {})['gcse-particles'] = [
  { after: 3, sim: 'gas', title: 'Heat a gas: faster particles, more pressure', steps: [
      { say: 'Sixty gas particles fly about in a closed box at 300 kelvin, which is 27 degrees Celsius. The gauge on the right reads about 100 kilopascals.', note: '300 K, 2 L: pressure ≈ 100 kPa' },
      { say: 'Each time a particle bounces off a wall, it gives the wall a tiny push. Together, all these pushes on each part of the wall make the pressure. The count at the top left is the number of hits each second.', note: 'Pressure = the pushes of particles hitting the walls' },
      { say: 'Predict: if I heat the gas to 600 kelvin, keeping the volume the same, what happens to the pressure?', note: 'Predict: heat to 600 K, same volume?' },
      { do: [{ set: { 'Temperature': 600 } }], wait: 4, say: 'The particles speed up. They hit the walls more often, and harder each time, so the gauge climbs towards 200 kilopascals, the black mark.', note: '600 K: faster particles → p ≈ 200 kPa' },
      { say: 'Doubling the temperature in kelvin doubles the pressure here. The number of hits each second went up, but by less than double: the rest comes from each hit being harder.', note: 'More hits per second AND harder hits' },
      { do: [{ set: { 'Temperature': 150 } }], wait: 4, say: 'Cool it to 150 kelvin. The particles slow down, the hits are fewer and gentler, and the pressure falls to about 50 kilopascals.', note: '150 K: slower particles → p ≈ 50 kPa' },
      { say: 'Keep cooling towards absolute zero, minus 273 degrees Celsius, and the particles would have the least motion possible, so the pressure would head towards zero.', note: 'Towards 0 K: least motion, pressure → 0' }
    ] },
  { after: 4, sim: 'gas', title: 'Squash a gas: Boyle’s law', steps: [
      { say: 'The gas is at 300 kelvin in a volume of 2 litres, and its pressure is about 100 kilopascals.', note: 'Start: V = 2 L, p ≈ 100 kPa, 300 K' },
      { say: 'Predict: if I push the piston in to half the volume, keeping the temperature the same, what will the pressure be?', note: 'Predict: half the volume?' },
      { do: [{ set: { 'Volume': 1 } }], wait: 4, say: 'About 200 kilopascals. The particles move just as fast as before, but in half the space each part of the wall is hit twice as often.', note: 'V = 1 L → p ≈ 200 kPa' },
      { say: 'Pressure times volume: 200 times 1 is 200, the same as 100 times 2 before. That is Boyle’s law: p times V stays constant.', note: 'p₁V₁ = 100 × 2 = 200 · p₂V₂ = 200 × 1 = 200' },
      { do: [{ set: { 'Volume': 3 } }], wait: 4, say: 'Pull the piston out to 3 litres and the hits are spread over more wall, so the pressure drops to about 67 kilopascals. And 67 times 3 is again about 200.', note: 'V = 3 L → p ≈ 67 kPa · 67 × 3 ≈ 200' },
      { say: 'The temperature stayed fixed throughout, so the particles never changed speed. Only how often they reach each part of the wall changed.', note: 'Same temperature → same speed; only the hit rate changes' }
    ] }
];
