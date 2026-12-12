(window.PB_DEMO = window.PB_DEMO || {})['gcse-magnetism'] = [
  { after: 2, sim: 'motor', title: 'Which way does the wire jump?', steps: [
    { do: [{ set: { 'Current': 2, 'Field': 0.5 } }], say: 'Here is a single wire between the poles of a magnet, seen end on. The field runs from the north pole on the left to the south pole on the right, and 2 amps flows out of the screen towards you.', note: 'Field N → S (left to right) · I = 2 A out of the page ⊙' },
    { say: 'The orange arrow is the force: 0.1 newtons, straight up. It is at right angles to the field and at right angles to the current, not along either of them.', note: 'F = 0.10 N, up: at right angles to both B and I' },
    { say: 'Before I reverse the current, use your left hand. First finger to the right for the field, second finger into the screen for the current. Where does your thumb point?', note: 'Predict: current into the page. Which way is F?' },
    { do: [{ set: { 'Current': -2 } }], wait: 1, say: 'Your thumb points down, and so does the force. Reversing the current reverses the push on every moving charge in the wire, so the whole wire is pushed the other way.', note: 'Current reversed → force reversed (down)' },
    { do: [{ set: { 'Field': 0 } }], wait: 1, say: 'Now turn the field down to zero, as if the magnet were taken away. The arrow disappears: no field, no force, however big the current.', note: 'B = 0 → F = 0' },
    { do: [{ set: { 'Field': 1, 'Current': 5 } }], wait: 1, say: 'Turn the field up to 1 tesla and the current to 5 amps, flowing out of the screen again. The wire is pushed up with 0.5 newtons.', note: 'B = 1 T, I = 5 A → F = 0.50 N up' },
    { say: 'That is B times I times L: 1 tesla, times 5 amps, times the 0.1 metres of wire inside the field. Double the field and two and a half times the current gave five times the force.', note: 'F = BIL = 1 × 5 × 0.10 = 0.50 N' }
  ] },
  { after: 3, sim: 'motor', title: 'What one tesla means', steps: [
    { do: [{ set: { 'Field': 1, 'Current': 1 } }], say: 'Set the field to exactly 1 tesla and the current to exactly 1 amp.', note: 'B = 1 T, I = 1 A' },
    { say: 'The force is only 0.1 newtons, because only 0.1 metres of wire sits in the field. One tesla gives one newton on each metre of wire carrying one amp, so a tenth of a metre gets a tenth of a newton.', note: '1 T: 1 N per metre per amp → 0.10 m gives 0.10 N' },
    { do: [{ set: { 'Current': 5, 'Field': 0.5 } }], wait: 1, say: 'Now pretend we do not know the field. We pass 5 amps and measure the force: 0.25 newtons. What is B?', note: 'I = 5 A, F = 0.25 N. What is B?' },
    { say: 'Work backwards: B is the force divided by I times L. 5 amps times 0.1 metres is 0.5, and 0.25 divided by 0.5 gives 0.5 tesla, exactly what the slider says.', note: 'B = F ÷ (IL) = 0.25 ÷ (5 × 0.10) = 0.50 T' },
    { do: [{ set: { 'Field': 0.05 } }], wait: 1, say: 'Turn the field down to 0.05 tesla, still a strong magnet. The force drops to 0.025 newtons, a tiny arrow.', note: 'B = 0.05 T → F = 0.025 N' },
    { say: 'The Earth\'s field is only about 50 microtesla, twenty thousand times weaker than 1 tesla. On this wire it would push with about 25 millionths of a newton. That is why the tesla is called a big unit.', note: 'Earth, 50 μT: F ≈ 0.000025 N on this wire' }
  ] },
  { after: 5, sim: 'plot', title: 'Inside a loudspeaker: the current makes the music', spec: {
      x: [0, 10], y: [-1.2, 1.2], xl: 'time (ms)', yl: 'current in the coil (A)',
      params: [{ n: 'f', label: 'Frequency', min: 100, max: 1000, step: 20, v: 440, unit: 'Hz' }, { n: 'A', label: 'Loudness (peak current)', min: 0.2, max: 1, step: 0.1, v: 0.5, unit: 'A' }],
      curves: [{ f: 'A*sin(2*PI*f*x/1000)', c: 'blue', label: 'current, and so the force on the coil' }],
      ghost: true, read: [{ label: 'One cycle takes', f: '1000/f', unit: 'ms', d: 2 }] },
    steps: [
      { say: 'This is the current in a loudspeaker coil over 10 thousandths of a second, while it plays the note A, at 440 hertz.', note: 'Current in the coil: a 440 Hz note, over 10 ms' },
      { say: 'Above the line, the force on the coil pushes the cone out. Below the line the current has reversed, so the force reverses and pulls the cone back in. That is about four and a half pushes in 10 milliseconds.', note: 'Above zero: cone pushed out · below zero: pulled back in' },
      { say: 'What will a higher note look like? Predict before I double the frequency.', note: 'Predict: double the frequency' },
      { do: [{ set: { 'Frequency': 880 } }], wait: 1, say: 'At 880 hertz the waves are squeezed together. The current reverses twice as often, so the cone moves out and back 880 times a second, and the note is an octave higher.', note: '880 Hz: twice as many cycles → higher pitch' },
      { do: [{ set: { 'Loudness': 1 } }], wait: 1, say: 'Now make it louder. The current peaks at 1 amp instead of 0.5, so the force on the coil is twice as big, the cone moves further, and the sound is louder. The pitch does not change.', note: 'Bigger current → bigger force → bigger cone movement → louder' },
      { say: 'The magnet never moves. All the music is carried by the current, and the motor effect turns it into movement of the cone.', note: 'The same motor effect, F = BIL, following the current' }
    ] }
];
