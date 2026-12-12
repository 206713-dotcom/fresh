(window.PB_DEMO = window.PB_DEMO || {})['gcse-stars'] = [
  { after: 1, sim: 'plot', title: 'How far is the nearest star, really?', spec: {
      x: [1, 100], y: [0, 500], xl: 'speed of the spacecraft (km/s)', yl: 'time to get there (thousand years)',
      params: [{ n: 'd', label: 'Distance to the star', min: 1, max: 10, step: 0.1, v: 4.2, unit: 'light-years' }],
      curves: [{ f: 'd*9.46e15/(x*1000)/3.156e7/1000', c: 'blue', label: 'journey time' }],
      dots: [{ x: '17', y: 'd*9.46e15/17000/3.156e7/1000', label: 'our fastest probes' }],
      trace: 0, ghost: true, xn: 'speed', xu: 'km/s', yn: 'time', yu: 'thousand years',
      read: [{ label: 'Light takes', f: 'd', unit: 'years', d: 1 }] },
    steps: [
      { say: 'Proxima Centauri, the nearest star after the Sun, is 4.2 light-years away. Light, at 300 thousand kilometres per second, takes 4.2 years to get there.', note: 'Proxima: 4.2 light-years ≈ 4.0 × 10¹⁶ m' },
      { say: 'This graph shows how long a spacecraft would take to get there, at different speeds.', note: 'Journey time against the spacecraft\'s speed' },
      { say: 'Our fastest probes leaving the Solar System travel at about 17 kilometres per second. At that speed, the trip would take about 74 thousand years.', note: '17 km/s → about 74 000 years' },
      { say: 'Even at 100 kilometres per second, far faster than anything we have built, it would take over 12 thousand years.', note: '100 km/s → still over 12 000 years' },
      { say: 'Sirius is 8.6 light-years away. Predict what happens to the curve.', note: 'Predict: a star 8.6 light-years away' },
      { do: [{ set: { 'Distance to the star': 8.6 } }], wait: 1, say: 'Every journey time roughly doubles, because the distance has roughly doubled. At 17 kilometres per second, Sirius is about 150 thousand years away.', note: '8.6 ly: about twice as long at every speed' },
      { say: 'A light-year is a distance, not a time. It also tells you how old the light is: we see Sirius as it was 8.6 years ago.', note: 'A light-year is a distance · we see the past' }
    ] },
  { after: 3, sim: 'plot', title: 'Bigger stars live faster and die harder', spec: {
      x: [0.5, 15], y: [0, 40], xl: 'mass of the star (Sun = 1)', yl: 'time on the main sequence (billion years)',
      curves: [{ f: '10*pow(x, -2.5)', c: 'orange', label: 'main sequence lifetime' }],
      marks: [{ y: '13.8', label: 'age of the Universe', c: 'teal' }, { x: '8', label: 'supernova above about 8', c: 'red' }],
      dots: [{ x: '1', y: '10', label: 'the Sun' }],
      trace: 0, xn: 'mass', xu: '× Sun', yn: 'lifetime', yu: 'billion years' },
    steps: [
      { say: 'This graph shows how long a star stays on the main sequence, fusing hydrogen in its core, against its mass.', note: 'Main sequence lifetime against mass' },
      { say: 'The Sun, mass 1, lasts about 10 billion years. It is now 4.6 billion years in, about halfway.', note: 'The Sun: about 10 billion years, 4.6 billion done' },
      { say: 'A star ten times the Sun\'s mass has ten times as much fuel. Will it last ten times longer? Predict.', note: 'Predict: a star of 10 solar masses' },
      { say: 'No: only about 30 million years. Its huge mass squeezes its core much harder, so the core is hotter and denser and fusion runs thousands of times faster. It burns through its fuel at a furious rate.', note: '10 × the Sun: about 30 million years' },
      { say: 'Small stars are the opposite. Below about nine tenths of the Sun\'s mass, a star lasts longer than the 13.8 billion years the Universe has existed, so every one ever made is still shining.', note: 'Below about 0.9 Suns: longer than the age of the Universe' },
      { say: 'Mass also decides the ending. Stars to the right of the red line, above about 8 times the Sun\'s mass, end as supernovae and leave neutron stars or black holes. The Sun will end as a white dwarf.', note: 'Above about 8 Suns: supernova · the Sun: white dwarf' }
    ] }
];
