(window.PB_DEMO = window.PB_DEMO || {})['al-particles'] = [
  { after: 0, sim: 'plot', title: 'Decays as moves on a chart of nuclei', spec: {
      x: [84, 96], y: [136, 150], xl: 'proton number Z', yl: 'neutron number N',
      params: [{ n: 'Z', label: 'Protons Z', min: 86, max: 94, step: 1, v: 92 },
               { n: 'N', label: 'Neutrons N', min: 138, max: 148, step: 1, v: 146 }],
      curves: [{ f: 'Z + N - x', c: 'teal', dash: true, label: 'same mass number A' }, { f: 'Z + N - 4 - x', c: 'purple', dash: true, label: 'mass number A − 4' }],
      dots: [{ x: 'Z', y: 'N', label: 'parent', c: 'yellow' }, { x: 'Z - 2', y: 'N - 2', label: 'after α', c: 'orange' },
             { x: 'Z + 1', y: 'N - 1', label: 'after β⁻', c: 'blue' }, { x: 'Z - 1', y: 'N + 1', label: 'after β⁺', c: 'green' }],
      read: [{ label: 'Mass number A', f: 'Z + N', d: 0 }] },
    steps: [
      { say: 'This chart places each nucleus by its number of protons, across, and its number of neutrons, up. The parent here is uranium 238, with 92 protons and 146 neutrons.', note: 'U-238: Z = 92, N = 146, A = 238' },
      { say: 'In alpha decay it throws out a helium nucleus: 2 protons and 2 neutrons together. So it moves 2 left and 2 down, to thorium 234, onto the purple line, where the mass number is 4 less.', note: 'α: Z − 2, N − 2 → Th-234 (A − 4)' },
      { say: 'In beta minus decay, a neutron turns into a proton: one step down and one step right. The mass number does not change, so the nucleus slides along the dashed line of constant A.', note: 'β⁻: n → p, so N − 1, Z + 1, A unchanged' },
      { say: 'Beta plus is the reverse: a proton becomes a neutron, one step left and one step up, along the same line.', note: 'β⁺: p → n, so Z − 1, N + 1, A unchanged' },
      { say: 'Predict: thorium 234 decays by beta minus emission. Where does it go?', note: 'Predict: Th-234 decays by β⁻' },
      { do: [{ set: { 'Protons': 90, 'Neutrons': 144 } }], wait: 1, say: 'With thorium 234 as the parent, beta minus takes it one step right and one down, to 91 protons and 143 neutrons: protactinium 234. The mass number is still 234.', note: 'Th-234 → Pa-234: Z = 91, N = 143, A = 234' },
      { say: 'In the uranium chain these moves repeat: each alpha decay drops the mass number by 4, and beta decays turn neutrons into protons at a fixed mass number, until the chain ends at stable lead.', note: 'Chains: α drops A by 4; β⁻ moves across at fixed A' }
    ] },
  { after: 1, sim: 'plot', title: 'The beta spectrum needs a third particle', spec: {
      x: [0, 1.2], y: [0, 1.2], xl: 'kinetic energy of the electron (MeV)', yl: 'number of electrons (relative)',
      params: [{ n: 'E', label: 'Electron energy', min: 0.05, max: 1, step: 0.05, v: 0.3, unit: 'MeV' }],
      curves: [{ f: 'x < 1 ? sqrt(x)*pow(1 - x, 2)/(sqrt(0.2)*0.64) : 0', c: 'blue', label: 'measured β⁻ electrons' }, { f: 'exp(-pow((x - 1)/0.012, 2))', c: 'orange', dash: true, label: 'if only two particles came out' }],
      area: 0,
      marks: [{ x: 'E' }],
      dots: [{ x: 'E', y: 'sqrt(E)*pow(1 - E, 2)/(sqrt(0.2)*0.64)' }],
      read: [{ label: 'Electron', f: 'E', unit: 'MeV', d: 2 }, { label: 'Antineutrino', f: '1 - E', unit: 'MeV', d: 2 }] },
    steps: [
      { say: 'In each beta decay of this nucleus, 1 mega electronvolt of energy is released. If only two particles came out, the electron and the new nucleus, conservation of energy and momentum would give every electron the same energy: the orange spike. That is what happens in alpha decay.', note: 'Two products only → one fixed energy (orange spike)' },
      { say: 'But real beta electrons come out with every energy from zero up to 1 mega electronvolt: the blue curve. Most have much less than the maximum.', note: 'Measured: a continuous spread from 0 up to 1 MeV' },
      { say: 'This puzzled physicists in the 1920s: was energy not conserved after all? Predict where the missing energy could go.', note: 'Predict: where is the missing energy?' },
      { say: 'Pauli\'s answer was a third particle, now called the antineutrino, which carries off the rest. An electron with 0.3 mega electronvolts leaves 0.7 for the antineutrino.', note: 'Electron 0.30 MeV → antineutrino 0.70 MeV' },
      { do: [{ set: { 'Electron energy': 0.9 } }], say: 'This electron got 0.9, and its antineutrino only 0.1. Three particles can share the energy in any proportion, so the electron energies spread out into a smooth curve.', note: 'Electron 0.90 MeV → antineutrino 0.10 MeV' },
      { say: 'Only at the very end of the curve does the electron get it all. The antineutrino has no charge and almost no mass, and hardly interacts, which is why none was detected until 1956.', note: 'Maximum: electron takes all 1 MeV. ν̄ first detected in 1956' }
    ] }
];
