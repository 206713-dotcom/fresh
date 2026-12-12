(window.PB_DEMO = window.PB_DEMO || {})['gcse-reflection-refraction'] = [
  { after: 1, sim: 'refraction', title: 'Light bending into glass', steps: [
      { do: [{ choose: 'in' }, { choose: 'glass' }, { set: { 'Angle of incidence': 40 } }], say: 'A ray of light goes from air into glass, with a refractive index of 1.5, at 40 degrees to the normal.', note: 'Air → glass (n = 1.50) · i = 40°' },
      { say: 'It bends towards the normal: the angle of refraction is 25.4 degrees.', note: 'r = 25.4°: towards the normal' },
      { say: 'Why? Light slows down in glass. The side of the beam that reaches the glass first slows down first, so the beam swings round, towards the normal.', note: 'One side slows first → the beam turns' },
      { say: 'Predict: what happens if the ray arrives along the normal, at 0 degrees?', note: 'Predict: i = 0°?' },
      { do: [{ set: { 'Angle of incidence': 0 } }], say: 'It goes straight through. It still slows down, but the whole beam slows at the same moment, so nothing swings it round.', note: 'i = 0° → r = 0°: slows, but does not bend' },
      { do: [{ set: { 'Angle of incidence': 60 } }], say: 'At 60 degrees, the ray refracts to 35.3 degrees in glass.', note: 'Glass: i = 60° → r = 35.3°' },
      { do: [{ choose: 'diamond' }], say: 'In diamond, with a refractive index of 2.42, the same ray bends much more, to 21.0 degrees, because light slows down much more in diamond.', note: 'Diamond (n = 2.42): r = 21.0°' },
      { say: 'Check it with the formula: sine 60 is 0.866, divided by 2.42 is 0.358, and the angle with that sine is 21.0 degrees.', note: 'sin r = sin 60° ÷ 2.42 = 0.358 → r = 21.0°' }
    ] },
  { after: 2, sim: 'refraction', title: 'The critical angle and total internal reflection', steps: [
      { do: [{ choose: 'out' }, { choose: 'glass' }, { set: { 'Angle of incidence': 20 } }], say: 'Now the light starts inside the glass and comes out into air. At 20 degrees it escapes, bending away from the normal, to 30.9 degrees.', note: 'Glass → air · i = 20° → r = 30.9°, away from normal' },
      { say: 'Notice the faint ray reflected back into the glass. A little light always reflects at a boundary.', note: 'A weak reflected ray as well' },
      { say: 'Predict: as I increase the angle inside the glass, what happens to the ray that escapes?', note: 'Predict: bigger angle inside the glass?' },
      { do: [{ set: { 'Angle of incidence': 41 }, secs: 3 }], say: 'It bends ever closer to the surface, and the reflected ray grows brighter. At 41 degrees the escaping ray is at 79.8 degrees, almost skimming along the surface.', note: 'i = 41° → r = 79.8°: nearly along the surface' },
      { do: [{ set: { 'Angle of incidence': 45 } }], say: 'Past the critical angle, 41.8 degrees for glass, no light gets out at all. All of it reflects back inside: total internal reflection.', note: 'i = 45° > c = 41.8° → total internal reflection' },
      { say: 'The reflected ray leaves at 45 degrees on the other side of the normal, equal to the angle of incidence: the law of reflection still holds.', note: 'Angle of reflection = angle of incidence = 45°' },
      { do: [{ choose: 'diamond' }], say: 'Diamond’s critical angle is only 24.4 degrees, so light inside it is trapped very easily. It reflects many times before escaping, which is why a cut diamond sparkles.', note: 'Diamond: c = 24.4°: light trapped easily' },
      { do: [{ choose: 'in' }, { choose: 'glass' }, { set: { 'Angle of incidence': 89 } }], say: 'And going from air into glass it can never happen: even at 89 degrees, the ray enters, at 41.8 degrees.', note: 'Air → glass: always enters (i = 89° → r = 41.8°)' }
    ] },
  { after: 3, sim: 'refraction', title: 'How an optical fibre traps light', steps: [
      { do: [{ choose: 'out' }, { choose: 'glass' }, { set: { 'Angle of incidence': 70 } }], say: 'Inside an optical fibre, light hits the side of the glass core at a large angle, here 70 degrees. That is well past the critical angle, so all of it reflects back in.', note: 'i = 70° > c = 41.8° → reflects back into the core' },
      { say: 'It crosses to the opposite side, meets it at the same 70 degrees, reflects again, and so on, zigzagging along the fibre without escaping, even round gentle bends.', note: 'Zigzag along the fibre: no light escapes' },
      { say: 'Predict: what happens if the fibre is kinked so sharply that the light meets the side at only 35 degrees?', note: 'Predict: a sharp kink, i = 35°?' },
      { do: [{ set: { 'Angle of incidence': 35 }, secs: 2 }], say: '35 degrees is less than the critical angle, so much of the light escapes out of the side, at 59.4 degrees, and the signal is lost. That is why fibre cables must never be kinked.', note: 'i = 35° < 41.8° → light leaks out at 59.4°' },
      { say: 'Here the outside is air. In a real fibre the core is wrapped in cladding of slightly lower refractive index, but the idea is the same.', note: 'Real fibres: core inside lower-n cladding' }
    ] }
];
