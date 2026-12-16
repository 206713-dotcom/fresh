(window.PB_DEMO = window.PB_DEMO || {})['al-decay'] = [
  { after: 0, sim: 'decay', title: 'Random for one nucleus, predictable for many', steps: [
      { do: [{ set: { 'Half-life': 2 } }], say: 'Here are 400 identical nuclei, each with a half-life of 2 seconds.', note: '400 nuclei, t½ = 2 s' },
      { say: 'Before it starts, predict which nucleus will decay first.', note: 'Predict: which one goes first?' },
      { do: [{ press: 'Start' }], wait: 2, say: 'There is no way to tell. Each orange flash is one decay, scattered with no pattern at all.', note: 'Decays scattered at random' },
      { say: 'Every undecayed nucleus has the same chance of decaying in each second, and it has no memory: a nucleus that has survived a long time is no more likely to go next.', note: 'Same probability per second for every nucleus, no memory' },
      { say: 'Yet the graph is smooth and predictable. With hundreds of nuclei the randomness of each one averages out, and in every 2 seconds about half of those left decay.', note: 'Many nuclei: the randomness averages out' },
      { say: 'Look closely and the blue line wobbles about the grey curve. Those wobbles are the randomness showing, and with only a handful of nuclei left near the end, they become large.', note: 'Wobbles about the smooth curve = randomness' },
      { do: [{ set: { 'Half-life': 2 } }, { press: 'Start' }], wait: 3, say: 'Run it again: a different set of flashes and a slightly different line, but the same half-life.', note: 'A new run: different details, same half-life' }
    ] },
  { after: 3, sim: 'decay', title: 'Half, and half again', steps: [
      { do: [{ set: { 'Half-life': 4 } }], say: 'Now a half-life of 4 seconds. The dashed lines across the graph mark 200, 100 and 50 nuclei, and the time axis is marked every half-life.', note: 't½ = 4 s; dashed lines at 200, 100, 50' },
      { say: 'Predict: if about 200 are left after 4 seconds, how many will be left after 8?', note: 'Predict: N after 2 half-lives?' },
      { do: [{ press: 'Start' }], wait: 4, say: 'Watch the count in the readout fall.', note: 'Running' },
      { wait: 1, say: 'About 200 after the first half-life. After the next 4 seconds, not zero but about 100: half of what was left, not half of the 400 we started with.', note: '400 → 200 → 100: half of what is left each time' },
      { say: 'Each nucleus has the same chance of decaying in every 4 seconds, so the same time always removes the same fraction. After n half-lives, one half to the power n is left.', note: 'N = N₀(½)<sup>n</sup>' },
      { wait: 2, say: 'At the end, after five half-lives, about 12 or 13 are left: one thirty-second of 400.', note: 'After 5 half-lives: 400 ÷ 32 ≈ 12.5' },
      { say: 'The decay constant is the natural log of 2 divided by the half-life: 0.693 over 4 seconds, about 0.17 per second. It is the probability per unit time that any one nucleus decays.', note: 'λ = ln 2 / t½ = 0.693 ÷ 4 = 0.17 s⁻¹' }
    ] }
];
