(window.PB_EX = window.PB_EX || {})['al-damping'] = { sec: [
  { ex: [
    'The same pendulum swings for minutes in air, stops after a few swings in water, and in thick syrup creeps back to the middle without swinging at all: light, close to critical, and heavy damping.',
    'The lost energy is not destroyed: it heats the air or water around the pendulum by a tiny amount.',
    'Light damping barely changes the period, so a pendulum clock keeps time even as its swing slowly shrinks.'
  ] },
  { ex: [
    'Hold a spring with a mass whose natural frequency is 2 Hz and move your hand up and down once a second: the mass soon moves once a second too, in step with your hand.',
    'Shake your hand at 4 Hz instead and the mass still follows at 4 Hz, but with a small amplitude and moving the opposite way to your hand.',
    'Right at 2 Hz the mass lags your hand by a quarter of a cycle, which puts the driving force in step with the velocity, so every push does positive work.'
  ] },
  { ex: [
    'A 0.40 kg mass on a spring with k = 40 N/m has a natural frequency of 1.59 Hz, so shaking its support at about 1.6 Hz makes it swing widely.',
    'Do not mix up f and ω: here the square root of k over m is 10 rad/s, which is ω, and you must divide by 2π to get the frequency in hertz.',
    'Adding damping, by putting a piece of card on the mass to catch the air, makes the peak lower and wider and moves it slightly below 1.59 Hz.'
  ], leg: [
    { s: '<i>f</i><sub>0</sub>', m: 'the natural frequency', u: 'Hz', us: 'hertz' },
    { s: '<i>k</i>', m: 'the spring constant', u: 'N/m', us: 'newtons per metre' },
    { s: '<i>m</i>', m: 'the oscillating mass', u: 'kg', us: 'kilograms' }
  ] },
  { ex: [
    'A radio tunes in one station by adjusting a circuit until its natural frequency matches that station’s frequency, so that signal builds up while all the others stay tiny.',
    'An MRI scanner makes hydrogen nuclei resonate: in a 1.5 T magnet they respond to radio waves of about 64 MHz and to nothing else.',
    'In the 1985 Mexico City earthquake the soft ground shook with a period of about 2 s, and medium-height buildings, whose natural periods were similar, suffered the worst damage while many lower and taller ones survived.'
  ] },
  { ex: [
    'If the amplitude falls by 10% every cycle, after 10 cycles it is 0.9 to the power 10, about 35% of where it started, while the energy is down to about 12%.',
    'After one time constant τ the amplitude is 37% of its starting value, but the energy, which goes as amplitude squared, is only 13.5%.',
    'The test for this kind of decay is a constant ratio: successive peaks of 8.0, 6.4 and 5.1 cm each fall by the same factor of 0.8, not by the same number of centimetres.'
  ] }
] };
