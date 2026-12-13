(window.PB_DEMO = window.PB_DEMO || {})['gcse-waves'] = [
  { after: 0, sim: 'waves', title: 'What moves in a wave, and what does not', steps: [
      { do: [{ choose: 't' }, { set: { 'Frequency': 1, 'Amplitude': 0.3 } }], say: 'This is a transverse wave travelling along a rope, with a frequency of 1 hertz and an amplitude of 0.3 metres.', note: 'f = 1.0 Hz · amplitude 0.3 m' },
      { wait: 2, say: 'Watch the big highlighted bead. It only moves up and down, while the wave travels to the right. The wave carries energy along the rope, but the rope itself stays where it is.', note: 'The bead bobs; the wave travels on' },
      { say: 'The bracket at the top marks one wavelength: 2 metres, from one crest to the next.', note: 'Wavelength λ = 2.0 m, crest to crest' },
      { say: 'With a frequency of 1 hertz, the bead makes one full up and down every second, so the period is 1 second.', note: 'T = 1 ÷ f = 1 ÷ 1.0 = 1.0 s' },
      { say: 'Predict: if I make the amplitude bigger, does the wavelength change?', note: 'Predict: bigger amplitude?' },
      { do: [{ set: { 'Amplitude': 0.5 } }], wait: 2, say: 'No. The bead swings further from the middle line, 0.5 metres, and the wave carries more energy, but the crests are still 2 metres apart.', note: 'Amplitude 0.5 m: taller wave, same λ = 2.0 m' },
      { say: 'Remember, the amplitude is measured from the middle line to a crest, not from a trough to a crest.', note: 'Amplitude: middle line to crest' }
    ] },
  { after: 1, sim: 'waves', title: 'Why v = fλ', steps: [
      { do: [{ choose: 't' }, { set: { 'Frequency': 1 } }], say: 'This wave travels at 2 metres per second. That speed is set by the rope, not by the hand shaking it.', note: 'Wave speed v = 2.0 m/s, set by the rope' },
      { wait: 1, say: 'At 1 hertz the wavelength is 2 metres. In one period, 1 second, the wave moves forward exactly one wavelength. That is why the speed is frequency times wavelength.', note: 'v = fλ = 1.0 × 2.0 = 2.0 m/s' },
      { say: 'Predict: if I double the frequency to 2 hertz, what happens to the wavelength?', note: 'Predict: double the frequency?' },
      { do: [{ set: { 'Frequency': 2 } }], wait: 2, say: 'The wavelength halves, to 1 metre. Two waves now leave the source every second, but they still travel at only 2 metres per second, so each one must be half as long.', note: 'f = 2.0 Hz → λ = 1.0 m' },
      { say: 'The readout checks it: 2 hertz times 1 metre is still 2 metres per second.', note: 'v = 2.0 × 1.0 = 2.0 m/s: unchanged' },
      { do: [{ set: { 'Frequency': 0.5 } }], wait: 2, say: 'Slow the source to 0.5 hertz and the wavelength stretches to 4 metres, the whole width of the picture. The speed never changed.', note: 'f = 0.5 Hz → λ = 4.0 m, v still 2.0 m/s' }
    ] },
  { after: 2, sim: 'waves', title: 'Transverse and longitudinal waves', steps: [
      { do: [{ choose: 't' }, { set: { 'Frequency': 1 } }], wait: 1, say: 'In a transverse wave, the beads move up and down, at right angles to the direction the wave travels.', note: 'Transverse: oscillation ⟂ direction of travel' },
      { do: [{ choose: 'l' }], wait: 2, say: 'Here is a longitudinal wave, like sound. Each layer moves back and forth, along the direction of travel.', note: 'Longitudinal: oscillation ∥ direction of travel' },
      { say: 'Where the layers bunch up is a compression, marked C. Where they spread apart is a rarefaction, marked R.', note: 'C = compression · R = rarefaction' },
      { wait: 2, say: 'Watch the highlighted layer. It never travels along with the wave: it shuffles back and forth around one place, while the compressions move on past it.', note: 'The layer stays put; the pattern moves' },
      { say: 'From one compression to the next is one wavelength, here 2 metres, just like crest to crest on a transverse wave.', note: 'λ = compression to compression = 2.0 m' },
      { say: 'Predict: if I raise the frequency to 2 hertz, what happens to the gap between compressions?', note: 'Predict: f = 2.0 Hz?' },
      { do: [{ set: { 'Frequency': 2 } }], wait: 2, say: 'It halves to 1 metre, exactly as for the transverse wave. Both kinds obey the same wave equation.', note: 'λ = 1.0 m: v = fλ holds for both kinds' }
    ] }
];
