/* Olympiad: thermodynamic processes and engines (original questions). */
const M = (s) => '<span class="m">' + s + '</span>';
const FR = (a, b) => '<span class="fr"><span>' + a + '</span><span>' + b + '</span></span>';
const UP = (s) => '<span class="up">' + s + '</span>';
const Q2 = '<span class="q2"></span>';

module.exports = {
  index: { s: 'T', t: 'Thermodynamic processes and engines', d: 'The first law with careful signs, ideal-gas processes and their work, heat capacities, engine cycles, the Carnot limit, heat pumps and entropy.' },
  data: {
    ideas: [
      {
        h: 'The first law, with the signs made clear',
        p: [
          'Energy is conserved: the change in a gas’s internal energy equals the heat put into it minus the work it does on its surroundings, ΔU = Q − W. Here Q is positive when heat flows in, and W is positive when the gas expands and pushes outwards. Some books use the work done on the gas instead, and write ΔU = Q + W; always check which one a problem means.',
          'For an ideal gas, U depends only on temperature: U = nC_vT. So ΔU = nC_vΔT for any process at all, even one at constant pressure. That one fact unlocks most problems.'
        ],
        f: 'Δ<i>U</i> = <i>Q</i> − <i>W</i><sub>by gas</sub>,' + Q2 + 'Δ<i>U</i> = <i>n</i><i>C</i><sub>V</sub>Δ<i>T</i>',
        x: {
          q: '2.00 mol of a monatomic ideal gas is heated at constant pressure from 300 K to 400 K. Find the work done by the gas, the change in internal energy and the heat supplied.',
          s: [
            'At constant pressure, W = pΔV = nRΔT = 2.00 × 8.31 × 100 = 1662 J.',
            'ΔU = nC_vΔT = 2.00 × 1.5 × 8.31 × 100 = 2493 J.',
            'Q = ΔU + W = 2493 + 1662 = 4155 J. Only 60% of the heat raised the temperature; the rest did work.'
          ],
          a: 'W = 1.66 kJ; ΔU = 2.49 kJ; Q = 4.16 kJ'
        }
      },
      {
        h: 'Work is the area under the pV curve',
        p: [
          'When a gas expands by a small volume dV against pressure p, it does work p dV. Over a whole process the work is the area under the curve on a graph of p against V. At constant volume no work is done; at constant pressure W = pΔV.',
          'At constant temperature, p = nRT/V, and integrating gives W = nRT ln(V₂/V₁). Since U does not change, all the heat that flows in comes straight out again as work.'
        ],
        f: '<i>W</i> = ∫<i>p</i> d<i>V</i>,' + Q2 + '<i>W</i><sub>isothermal</sub> = <i>n</i><i>R</i><i>T</i> ' + UP('ln') + FR('<i>V</i><sub>2</sub>', '<i>V</i><sub>1</sub>'),
        x: {
          q: '1.00 mol of ideal gas at 300 K expands slowly at constant temperature until its volume doubles. How much work does it do, and how much heat does it absorb?',
          s: [
            'W = nRT ln(V₂/V₁) = 1.00 × 8.31 × 300 × ln 2.',
            'ln 2 = 0.693, so W = 1728 J.',
            'The temperature is constant, so ΔU = 0 and Q = W = 1728 J.'
          ],
          a: '1.73 kJ of work; 1.73 kJ of heat absorbed'
        }
      },
      {
        h: 'Heat capacities: why C_p is bigger than C_v',
        p: [
          'Each way a molecule can store energy in a squared term, such as ½mv_x² or ½Iω², holds ½kT on average. This is equipartition. A monatomic gas has three such terms per molecule, all translation, so C_v = (3/2)R per mole. A diatomic gas at room temperature can also rotate about two axes, giving C_v = (5/2)R. Vibration only joins in at high temperatures.',
          'At constant pressure the gas expands as it warms, doing extra work pΔV = nRΔT. So C_p = C_v + R, and the ratio γ = C_p/C_v is 5/3 for monatomic and 7/5 for diatomic gases.'
        ],
        f: '<i>C</i><sub>p</sub> = <i>C</i><sub>V</sub> + <i>R</i>,' + Q2 + 'γ = ' + FR('<i>C</i><sub>p</sub>', '<i>C</i><sub>V</sub>') + ' = ' + FR('5', '3') + ' or ' + FR('7', '5'),
        x: {
          q: 'How much heat is needed to warm 0.50 mol of nitrogen by 40 K, first at constant volume, then at constant pressure?',
          s: [
            'Nitrogen is diatomic, so C_v = (5/2)R and C_p = (7/2)R.',
            'At constant volume, Q = nC_vΔT = 0.50 × 2.5 × 8.31 × 40 = 416 J.',
            'At constant pressure, Q = nC_pΔT = 0.50 × 3.5 × 8.31 × 40 = 582 J. The extra 166 J is the work done pushing back the surroundings.'
          ],
          a: '416 J and 582 J'
        }
      },
      {
        h: 'Adiabatic processes: no heat in or out',
        p: [
          'If a gas is compressed so quickly, or so well insulated, that no heat flows, all the work done on it goes into internal energy and it warms up. For a slow, reversible adiabatic change of an ideal gas, pV^γ stays constant, and so does TV^(γ−1).',
          'On a pV diagram an adiabat is steeper than an isotherm through the same point, because the pressure rises for two reasons at once: less volume and a higher temperature. The work done by the gas is −ΔU = nC_v(T₁ − T₂).'
        ],
        f: '<i>p</i><i>V</i><sup>γ</sup> = constant,' + Q2 + '<i>T</i><i>V</i><sup>γ−1</sup> = constant',
        x: {
          q: 'In a diesel engine, air at 300 K is compressed adiabatically to one eighteenth of its volume. Taking γ = 1.40, find its final temperature and the factor by which its pressure rises.',
          s: [
            'TV^(γ−1) is constant, so T₂ = T₁ × (V₁/V₂)^(γ−1) = 300 × 18^0.40.',
            '18^0.40 = 3.18, so T₂ = 953 K, about 680 °C: hot enough to ignite the fuel without a spark.',
            'pV^γ is constant, so the pressure rises by 18^1.40 = 57.2.'
          ],
          a: '953 K; the pressure rises 57 times'
        }
      },
      {
        h: 'Engines, cycles and the Carnot limit',
        p: [
          'A heat engine takes a gas round a closed cycle. Over a cycle ΔU = 0, so the net work equals the net heat absorbed, and it is the area enclosed on the pV diagram. The efficiency is the net work divided by the heat taken in, Q_in, counting only the stages where heat flows in.',
          'The second law sets a ceiling. No engine working between a hot reservoir at T_h and a cold one at T_c can beat a reversible Carnot engine, whose efficiency is 1 − T_c/T_h, with temperatures in kelvin. If one could, it could drive a Carnot engine backwards as a heat pump and move heat from cold to hot with no other effect, which never happens.'
        ],
        f: 'η = ' + FR('<i>W</i><sub>net</sub>', '<i>Q</i><sub>in</sub>') + ' ≤ 1 − ' + FR('<i>T</i><sub>c</sub>', '<i>T</i><sub>h</sub>'),
        x: {
          q: 'A monatomic ideal gas goes round a rectangle on a pV diagram: from (p₀, V₀) up to (2p₀, V₀), across to (2p₀, 2V₀), down to (p₀, 2V₀) and back. Find its efficiency, and the Carnot efficiency between its hottest and coldest temperatures.',
          s: [
            'The net work is the enclosed area: p₀V₀.',
            'Heat flows in on the first two stages. At constant volume, Q = (3/2)VΔp = 1.5p₀V₀. At constant pressure, Q = (5/2)pΔV = 2.5 × 2p₀ × V₀ = 5p₀V₀. So Q_in = 6.5p₀V₀.',
            'η = 1 ÷ 6.5 = 15.4%.',
            'pV, and so T, ranges from p₀V₀ to 4p₀V₀, a factor of 4. The Carnot efficiency is 1 − 1/4 = 75%.'
          ],
          a: '15.4%, against a Carnot limit of 75%'
        }
      },
      {
        h: 'Refrigerators, heat pumps and entropy',
        p: [
          'Run an engine backwards and work W moves heat Q_c out of a cold place and dumps Q_h = Q_c + W in a hot one. A refrigerator is judged by Q_c/W and a heat pump by Q_h/W; these coefficients of performance can be much bigger than 1. Their Carnot limits are T_c/(T_h − T_c) and T_h/(T_h − T_c).',
          'Entropy makes the second law quantitative. When heat Q flows into a reservoir at temperature T, the reservoir’s entropy rises by Q/T. When an ideal gas changes volume at constant temperature, its entropy changes by nR ln(V₂/V₁). The total entropy of everything involved never falls; it stays the same only in a reversible process.'
        ],
        f: '<i>COP</i><sub>hp</sub> ≤ ' + FR('<i>T</i><sub>h</sub>', '<i>T</i><sub>h</sub> − <i>T</i><sub>c</sub>') + ',' + Q2 + 'Δ<i>S</i> = ' + FR('<i>Q</i>', '<i>T</i>') + ',' + Q2 + 'Δ<i>S</i> = <i>n</i><i>R</i> ' + UP('ln') + FR('<i>V</i><sub>2</sub>', '<i>V</i><sub>1</sub>'),
        x: {
          q: 'What is the best possible coefficient of performance of a heat pump warming a house to 20 °C from outdoor air at 5 °C? Separately, 2000 J of heat leaks from a reservoir at 400 K to one at 300 K. Find the total entropy change.',
          s: [
            'In kelvin, T_h = 293 K and T_c = 278 K, so the best COP is 293 ÷ 15 = 19.5.',
            'The hot reservoir loses 2000 ÷ 400 = 5.00 J/K of entropy; the cold one gains 2000 ÷ 300 = 6.67 J/K.',
            'The total change is +1.67 J/K. It is positive, as it must be for heat flowing on its own from hot to cold.'
          ],
          a: 'COP 19.5; ΔS = +1.67 J/K'
        }
      }
    ],
    qs: [
      {
        q: 'An ideal gas is compressed quickly in an insulated cylinder. What happens to its temperature?',
        o: ['It stays the same, because no heat flows', 'It rises, because the work done on it raises its internal energy', 'It falls, because the gas loses energy', 'It rises only if heat is supplied'],
        a: 1,
        w: ['No heat flows, but work is done, and ΔU = Q − W is not zero.', '', 'Work is done on the gas, so its energy goes up, not down.', 'Here the temperature rises with no heat at all.'],
        e: 'Q = 0 and the gas does negative work, so ΔU = −W is positive. For an ideal gas a rise in U means a rise in T.'
      },
      {
        q: 'An ideal gas in one half of an insulated box expands freely into a vacuum in the other half. Which statement is right?',
        o: ['Its temperature falls and its entropy is unchanged', 'Its temperature is unchanged and its entropy rises by nR ln 2', 'Its temperature rises and its entropy falls', 'Both its temperature and its entropy stay the same'],
        a: 1,
        w: ['It does no work pushing into a vacuum, so it does not cool.', '', 'No energy enters, so the temperature cannot rise, and entropy never falls in an isolated system.', 'The process is irreversible, so the entropy must rise.'],
        e: 'Q = 0 and W = 0, so ΔU = 0 and T is unchanged. Entropy is a function of state, so its change is the same as for a reversible isothermal doubling: nR ln 2.'
      },
      {
        q: 'An inventor claims an engine with an efficiency of 45% working between reservoirs at 500 K and 300 K. What should you say?',
        o: ['It is possible, as it is less than 100%', 'It is impossible: the limit is 40%', 'It is possible only with a monatomic gas', 'It is impossible: the limit is 60%'],
        a: 1,
        w: ['The second law sets a much lower limit than 100%.', '', 'The Carnot limit does not depend on the working substance.', 'The Carnot limit is 1 − T_c/T_h, not T_c/T_h.'],
        e: 'The Carnot efficiency is 1 − 300/500 = 40%. No engine between these reservoirs can do better.'
      },
      {
        q: 'Which gas has the largest ratio of heat capacities γ = C_p/C_v at room temperature?',
        o: ['Helium', 'Nitrogen', 'Oxygen', 'Carbon dioxide'],
        a: 0,
        w: ['', 'A diatomic molecule can also rotate, so C_v is larger and γ is only 7/5.', 'Oxygen is diatomic too, with γ = 7/5.', 'A molecule with more ways to store energy has a larger C_v and a smaller γ.'],
        e: 'γ = 1 + R/C_v. Helium has the smallest C_v, (3/2)R, so the largest γ, 5/3.'
      }
    ]
  },
  lesson: {
    big: 'Thermodynamics explains why engines need a cold side, why a heat pump can deliver more heat than the electricity it uses, and why some processes only go one way. With the first law, the ideal gas law and the Carnot limit, you can analyse any cycle on a pV diagram, which is exactly what olympiad problems ask.',
    sec: [
      {
        h: 'The first law and its sign conventions',
        p: [
          'ΔU = Q − W, with Q the heat into the gas and W the work done by the gas. Heat and work are ways energy moves; internal energy is what the gas has. So U is a function of state, but Q and W depend on the path between two states.',
          'For an ideal gas, U = nC_vT. This is true whatever the process, so always find ΔU from the temperature change first.'
        ],
        eq: 'Δ<i>U</i> = <i>Q</i> − <i>W</i>,' + Q2 + '<i>p</i><i>V</i> = <i>n</i><i>R</i><i>T</i>',
        box: 'If a problem gives the work done on the gas, its sign is the opposite of W here. Write down which convention you use at the start.'
      },
      {
        h: 'The four standard processes',
        p: [
          'Isochoric, at constant volume: W = 0, so Q = ΔU = nC_vΔT. Isobaric, at constant pressure: W = pΔV = nRΔT and Q = nC_pΔT. Isothermal, at constant temperature: ΔU = 0 and Q = W = nRT ln(V₂/V₁). Adiabatic: Q = 0 and W = −ΔU = nC_v(T₁ − T₂).',
          'On a pV diagram, isochores are vertical lines, isobars horizontal lines, isotherms the curves pV = constant, and adiabats steeper curves pV^γ = constant.'
        ],
        eq: '<i>W</i><sub>adiabatic</sub> = ' + FR('<i>p</i><sub>1</sub><i>V</i><sub>1</sub> − <i>p</i><sub>2</sub><i>V</i><sub>2</sub>', 'γ − 1')
      },
      {
        h: 'Heat capacities and equipartition',
        p: [
          'Each quadratic term in a molecule’s energy carries ½kT on average. Three translational terms give C_v = (3/2)R for a monatomic gas. Two more rotational terms give (5/2)R for a diatomic gas at room temperature. Its vibration needs much more energy to start, so it only adds to C_v when the gas is hot.',
          'Mayer’s relation C_p − C_v = R holds for every ideal gas, because at constant pressure the extra heat does the work pΔV = nRΔT.'
        ],
        eq: '<i>C</i><sub>V</sub> = ' + FR('<i>f</i>', '2') + '<i>R</i>,' + Q2 + 'γ = 1 + ' + FR('2', '<i>f</i>')
      },
      {
        h: 'Adiabatic processes',
        p: [
          'With no heat flow, the work done on the gas all becomes internal energy. For a reversible adiabatic change, pV^γ, TV^(γ−1) and T^γp^(1−γ) are all constant. Sound waves, bicycle pumps, diesel engines and rising air in the atmosphere are all close to adiabatic, because there is no time for heat to flow.',
          'Air rising in the atmosphere expands and cools adiabatically by about 10 K for every kilometre, which is why mountain tops are cold.'
        ]
      },
      {
        h: 'Cycles on a pV diagram',
        p: [
          'Going clockwise round a closed loop on a pV diagram, the gas does net work equal to the enclosed area. To find the efficiency, find the heat on each stage, add up only the positive values to get Q_in, and divide the net work by it.',
          'A useful trick: the temperature at each corner follows from pV/nR, so you rarely need to know n. Express everything in units of p₀V₀.'
        ],
        box: 'Never divide by the heat rejected or by the total heat. Efficiency is net work over heat taken in.'
      },
      {
        h: 'The Carnot limit, refrigerators and heat pumps',
        p: [
          'A Carnot cycle has two isotherms and two adiabats. Heat enters only at T_h and leaves only at T_c, and every step is reversible. Its efficiency 1 − T_c/T_h is the most any engine can achieve between those temperatures. Any real cycle takes in some heat below T_h or rejects some above T_c, so it does worse.',
          'Run backwards, the same cycle is the best refrigerator or heat pump. A heat pump with a COP of 4 delivers 4 J of heat to a house for every joule of electricity, by moving 3 J in from outside.'
        ],
        eq: 'η<sub>C</sub> = 1 − ' + FR('<i>T</i><sub>c</sub>', '<i>T</i><sub>h</sub>') + ',' + Q2 + '<i>COP</i><sub>fridge</sub> ≤ ' + FR('<i>T</i><sub>c</sub>', '<i>T</i><sub>h</sub> − <i>T</i><sub>c</sub>') + ',' + Q2 + '<i>COP</i><sub>hp</sub> ≤ ' + FR('<i>T</i><sub>h</sub>', '<i>T</i><sub>h</sub> − <i>T</i><sub>c</sub>')
      },
      {
        h: 'Entropy',
        p: [
          'For a reversible change, the entropy change is dS = dQ/T. A large reservoir at fixed T that gains heat Q gains entropy Q/T. An ideal gas taken from V₁ to V₂ at constant temperature gains nR ln(V₂/V₁). Entropy is a function of state, so an irreversible change between the same two states has the same ΔS for the gas.',
          'The second law says the entropy of an isolated system never decreases. In a Carnot engine, Q_h/T_h = Q_c/T_c, so the total entropy change is zero. Any real engine rejects more heat than this, and the extra entropy it creates is a measure of the work it has wasted.'
        ],
        eq: 'Δ<i>S</i> = ' + FR('<i>Q</i>', '<i>T</i>') + ',' + Q2 + 'Δ<i>S</i><sub>total</sub> ≥ 0'
      }
    ],
    derive: [
      { say: 'Take a small reversible adiabatic step. No heat flows, so the first law says the change in internal energy is minus the work done by the gas.', eq: '<i>n</i><i>C</i><sub>V</sub>d<i>T</i> = −<i>p</i> d<i>V</i>' },
      { say: 'Differentiate the ideal gas law to link dT to changes in p and V.', eq: '<i>p</i> d<i>V</i> + <i>V</i> d<i>p</i> = <i>n</i><i>R</i> d<i>T</i>' },
      { say: 'Eliminate n dT between the two equations.', eq: FR('<i>C</i><sub>V</sub>', '<i>R</i>') + '(<i>p</i> d<i>V</i> + <i>V</i> d<i>p</i>) = −<i>p</i> d<i>V</i>' },
      { say: 'Multiply by R and collect the dV terms, using C_v + R = C_p.', eq: '<i>C</i><sub>p</sub><i>p</i> d<i>V</i> + <i>C</i><sub>V</sub><i>V</i> d<i>p</i> = 0' },
      { say: 'Divide by C_v pV, so each term contains only one variable.', eq: 'γ' + FR('d<i>V</i>', '<i>V</i>') + ' + ' + FR('d<i>p</i>', '<i>p</i>') + ' = 0' },
      { say: 'Integrate: γ ln V + ln p is constant, which means pV^γ is constant. Using pV = nRT turns this into TV^(γ−1) constant.', eq: '<i>p</i><i>V</i><sup>γ</sup> = constant,' + Q2 + '<i>T</i><i>V</i><sup>γ−1</sup> = constant', why: 'The relation needs a reversible process: the pressure must be well defined at every step.' }
    ],
    keys: [
      'First law ' + M('Δ<i>U</i> = <i>Q</i> − <i>W</i>') + ', with W the work done by the gas; for an ideal gas ' + M('Δ<i>U</i> = <i>n</i><i>C</i><sub>V</sub>Δ<i>T</i>') + ' always.',
      'Work is the area under the pV curve: ' + M('<i>p</i>Δ<i>V</i>') + ' at constant pressure, ' + M('<i>n</i><i>R</i><i>T</i> ' + UP('ln') + '(<i>V</i><sub>2</sub>/<i>V</i><sub>1</sub>)') + ' at constant temperature, zero at constant volume.',
      M('<i>C</i><sub>V</sub> = 3<i>R</i>/2') + ' (monatomic) or ' + M('5<i>R</i>/2') + ' (diatomic); ' + M('<i>C</i><sub>p</sub> = <i>C</i><sub>V</sub> + <i>R</i>') + ', so γ is 5/3 or 7/5.',
      'Reversible adiabatic: ' + M('<i>p</i><i>V</i><sup>γ</sup>') + ' and ' + M('<i>T</i><i>V</i><sup>γ−1</sup>') + ' are constant.',
      'Efficiency is net work over heat taken in, and can never beat ' + M('1 − <i>T</i><sub>c</sub>/<i>T</i><sub>h</sub>') + '. Heat pumps reach ' + M('<i>T</i><sub>h</sub>/(<i>T</i><sub>h</sub> − <i>T</i><sub>c</sub>)') + '.',
      'Entropy: ' + M('<i>Q</i>/<i>T</i>') + ' for a reservoir, ' + M('<i>n</i><i>R</i> ' + UP('ln') + '(<i>V</i><sub>2</sub>/<i>V</i><sub>1</sub>)') + ' for an isothermal gas; the total never falls.'
    ],
    worked: [
      {
        q: '1.00 mol of monatomic ideal gas runs a cycle of two isotherms and two constant-volume stages. It expands at 600 K from V to 2V, cools at constant volume to 300 K, is compressed at 300 K back to V, and is heated at constant volume to 600 K. Find its efficiency, and compare it with the Carnot efficiency.',
        steps: [
          'Net work: the two isotherms give nR(600 − 300) ln 2 = 8.31 × 300 × 0.693 = 1728 J. The constant-volume stages do no work.',
          'Heat in: the hot isotherm takes in nR × 600 × ln 2 = 3456 J, and heating at constant volume takes in nC_v × 300 = 1.5 × 8.31 × 300 = 3740 J. So Q_in = 7196 J.',
          'η = 1728 ÷ 7196 = 24.0%, while the Carnot efficiency between 600 K and 300 K is 50%.',
          'The heat given out on cooling at constant volume is exactly the heat needed for heating at constant volume. If a regenerator stores it and hands it back, Q_in falls to 3456 J and the efficiency reaches the Carnot value of 50%.'
        ],
        ans: '24.0%, against 50% for Carnot; a perfect regenerator would reach 50%.'
      },
      {
        q: '0.100 mol of a diatomic gas at 1.00 × 10⁵ Pa and 300 K is compressed reversibly and adiabatically to one tenth of its volume. Find its final temperature and pressure, and the work done on it.',
        steps: [
          'γ = 7/5, so T₂ = 300 × 10^0.40 = 754 K.',
          'p₂ = 1.00 × 10⁵ × 10^1.40 = 2.51 × 10⁶ Pa.',
          'No heat flows, so the work done on the gas equals its rise in internal energy: nC_vΔT = 0.100 × 2.5 × 8.31 × 454 = 942 J.'
        ],
        ans: '754 K; 2.51 × 10⁶ Pa; 942 J of work done on the gas'
      },
      {
        q: 'A house needs 10.0 kW of heat to stay at 20 °C when it is 0 °C outside. A heat pump with half the Carnot coefficient of performance supplies it. Taking 0 °C as 273 K, find the electrical power used and the rate at which entropy is created.',
        steps: [
          'The Carnot COP is T_h/(T_h − T_c) = 293 ÷ 20 = 14.65, so the real COP is 7.33.',
          'Electrical power = 10.0 kW ÷ 7.33 = 1.37 kW. The rest, 8.63 kW, is drawn from the outside air.',
          'Entropy gained by the house: 10 000 ÷ 293 = 34.1 W/K. Entropy lost by the outside: 8635 ÷ 273 = 31.6 W/K.',
          'Entropy is created at 34.1 − 31.6 = 2.50 W/K. A perfect heat pump would create none.'
        ],
        ans: '1.37 kW; entropy is created at 2.50 W/K'
      }
    ],
    mistakes: [
      ['Mixing up the work done by the gas with the work done on it.', 'Decide on one convention. With W done by the gas, ΔU = Q − W; with work done on the gas, ΔU = Q + W.'],
      ['Using ΔU = nC_pΔT at constant pressure.', 'For an ideal gas ΔU = nC_vΔT in every process. C_p belongs in the heat, Q = nC_pΔT, at constant pressure only.'],
      ['Putting temperatures in degrees Celsius into Carnot efficiencies or TV^(γ−1).', 'Always use kelvin; only temperature differences can stay in °C.'],
      ['Dividing the net work by the total heat or by the heat rejected.', 'Efficiency is net work divided by the heat taken in on the stages where Q is positive.'],
      ['Saying that the entropy of a gas does not change in a free expansion because no heat flows.', 'ΔS = ∫dQ/T only along a reversible path. Entropy is a function of state, so ΔS = nR ln(V₂/V₁) for any path between the same states.']
    ],
    exam: [
      {
        q: '0.500 mol of a diatomic ideal gas goes round a rectangular cycle: A (1.00 × 10⁵ Pa, 0.0100 m³) to B (3.00 × 10⁵ Pa, 0.0100 m³) to C (3.00 × 10⁵ Pa, 0.0200 m³) to D (1.00 × 10⁵ Pa, 0.0200 m³) and back to A. (a) Find the temperature at each corner. (b) Find the net work done per cycle. (c) Find the heat taken in per cycle, and the efficiency. (d) Find the Carnot efficiency between the highest and lowest temperatures, and explain why the cycle cannot reach it.',
        m: 12,
        sol: [
          '(a) T = pV/nR, with nR = 4.155 J/K. T_A = 1000 ÷ 4.155 = 241 K, T_B = 722 K, T_C = 1444 K and T_D = 481 K.',
          '(b) The net work is the area of the rectangle: (3.00 − 1.00) × 10⁵ × (0.0200 − 0.0100) = 2000 J.',
          '(c) A to B, constant volume: Q = nC_vΔT = (5/2)VΔp = 2.5 × 0.0100 × 2.00 × 10⁵ = 5000 J, taken in.',
          'B to C, constant pressure: Q = nC_pΔT = (7/2)pΔV = 3.5 × 3.00 × 10⁵ × 0.0100 = 10 500 J, taken in.',
          'C to D and D to A both have falling temperature, so heat leaves. Q_in = 15 500 J.',
          'η = 2000 ÷ 15 500 = 12.9%.',
          '(d) Carnot between 1444 K and 241 K: 1 − 241/1444 = 83.3%.',
          'The cycle takes in much of its heat while the gas is well below its highest temperature, and rejects much of it well above its lowest. Heat flowing across these large temperature differences is irreversible, creates entropy, and wastes the chance to do work.'
        ]
      },
      {
        q: '1.00 mol of monatomic ideal gas at 300 K doubles its volume in three different ways. (a) Slowly at constant temperature, in contact with a reservoir at 300 K: find the work done, the heat absorbed, and the entropy change of the gas, of the reservoir and in total. (b) By a free expansion into a vacuum, in an insulated container: find the final temperature and the same three entropy changes. (c) Reversibly and adiabatically: find the final temperature, the work done and the entropy change of the gas.',
        m: 10,
        sol: [
          '(a) W = Q = nRT ln 2 = 8.31 × 300 × 0.693 = 1728 J.',
          'The gas gains ΔS = nR ln 2 = 5.76 J/K; the reservoir loses 1728 ÷ 300 = 5.76 J/K. The total is zero, because the process is reversible.',
          '(b) No work and no heat, so ΔU = 0 and the temperature stays at 300 K.',
          'Entropy is a function of state: the gas has the same start and end as in (a), so it still gains 5.76 J/K. No reservoir is involved, so the total rises by 5.76 J/K: the process is irreversible.',
          '(c) TV^(γ−1) is constant with γ − 1 = 2/3, so T₂ = 300 × 2^(−2/3) = 189 K.',
          'The work done by the gas is −ΔU = nC_v(T₁ − T₂) = 1.5 × 8.31 × 111 = 1384 J.',
          'No heat flows and the process is reversible, so the gas’s entropy does not change: the cooling exactly cancels the entropy gained from the extra volume.'
        ]
      }
    ]
  },
  bank: [
    { t: 'mc', d: 1, q: 'A gas absorbs 500 J of heat and does 200 J of work on its surroundings. What is the change in its internal energy?', o: ['+700 J', '+300 J', '−300 J', '−700 J'], k: 1, w: 'ΔU = Q − W = 500 − 200 = +300 J, with W the work done by the gas.' },
    { t: 'mc', d: 1, q: 'What is the ratio of heat capacities γ for a diatomic ideal gas at room temperature?', o: ['5/3', '7/5', '9/7', '4/3'], k: 1, w: 'Three translational and two rotational terms give C_v = (5/2)R and C_p = (7/2)R, so γ = 7/5.' },
    { t: 'mc', d: 2, q: 'What is the greatest possible efficiency of an engine working between reservoirs at 327 °C and 27 °C?', o: ['92%', '50%', '33%', '8%'], k: 1, w: 'In kelvin the temperatures are 600 K and 300 K, so the Carnot efficiency is 1 − 300/600 = 50%. Using °C gives the wrong answer of 92%.' },
    { t: 'mc', d: 3, q: 'n moles of ideal gas expand freely into a vacuum, doubling their volume in an insulated box. The entropy of the gas', o: ['does not change, because no heat flows', 'rises by nR ln 2', 'falls by nR ln 2', 'rises by nR'], k: 1, w: 'Entropy is a function of state. The end states match a reversible isothermal doubling, for which ΔS = nR ln 2.' },
    { t: 'sq', d: 1, q: '3.00 mol of a diatomic ideal gas is heated at a constant pressure of 2.00 × 10⁵ Pa from 280 K to 380 K.', p: [
      { q: 'Calculate the work done by the gas.', m: 1, ms: ['A1 W = nRΔT = 2.49 × 10³ J'], n: [2493], u: 'J' },
      { q: 'Calculate the change in internal energy.', m: 1, ms: ['A1 ΔU = n(5/2)RΔT = 6.23 × 10³ J'], n: [6232.5], u: 'J' },
      { q: 'Calculate the heat supplied.', m: 1, ms: ['A1 Q = ΔU + W = 8.73 × 10³ J'], n: [8725.5], u: 'J' },
      { q: 'Explain why more heat is needed to raise the temperature at constant pressure than at constant volume.', m: 2, ms: ['B1 at constant pressure the gas expands and does work on its surroundings', 'B1 so the heat must supply this work as well as the rise in internal energy, which is the same in both cases'] }
    ] },
    { t: 'sq', d: 2, q: '0.200 mol of an ideal gas at 350 K is compressed slowly at constant temperature from 5.0 litres to 2.0 litres.', p: [
      { q: 'Calculate the work done on the gas.', m: 2, ms: ['M1 W = nRT ln(V₁/V₂)', 'A1 W = 533 J'], n: [533.01], u: 'J' },
      { q: 'How much heat flows out of the gas?', m: 1, ms: ['A1 ΔU = 0, so 533 J flows out'], n: [533.01], u: 'J' },
      { q: 'Calculate the entropy change of the gas.', m: 2, ms: ['M1 ΔS = nR ln(V₂/V₁)', 'A1 ΔS = −1.52 J/K'], n: [-1.5229], u: 'J/K' }
    ] },
    { t: 'sq', d: 2, q: 'Air (γ = 1.40) at 290 K and 1.00 × 10⁵ Pa in a bicycle pump is pushed in quickly to one third of its volume.', p: [
      { q: 'Calculate the final temperature, assuming the compression is adiabatic and reversible.', m: 2, ms: ['M1 T₂ = T₁(V₁/V₂)^(γ−1)', 'A1 T₂ = 450 K'], n: [450.04], u: 'K' },
      { q: 'Calculate the final pressure.', m: 1, ms: ['A1 p₂ = p₁ × 3^1.4 = 4.66 × 10⁵ Pa'], n: [465550], u: 'Pa' },
      { q: 'Explain why a quick compression is close to adiabatic, and what happens if the pump is then held still.', m: 2, ms: ['B1 heat flow to the walls takes time, so in a quick stroke very little heat escapes', 'B1 if held still, heat flows out, the gas cools towards room temperature and its pressure falls'] }
    ] },
    { t: 'sq', d: 2, q: 'A refrigerator keeps its inside at 4 °C in a kitchen at 25 °C. It removes heat from the inside at 120 W and uses 40 W of electrical power.', p: [
      { q: 'Calculate the Carnot (best possible) coefficient of performance.', m: 2, ms: ['M1 COP = T_c/(T_h − T_c) with temperatures in kelvin', 'A1 COP = 277/21 = 13.2'], n: [13.198], u: '' },
      { q: 'Calculate the rate at which heat is delivered to the kitchen.', m: 1, ms: ['A1 120 + 40 = 160 W'], n: [160], u: 'W' },
      { q: 'Calculate the rate at which the refrigerator creates entropy.', m: 2, ms: ['M1 160/298 − 120/277', 'A1 0.104 W/K'], n: [0.10366], u: 'W/K' }
    ] },
    { t: 'sq', d: 3, q: '1.00 mol of monatomic ideal gas starts at 300 K and volume V₀. It expands at constant pressure to 2V₀, cools at constant volume back to 300 K, then is compressed at constant temperature back to V₀.', p: [
      { q: 'Calculate the heat taken in per cycle.', m: 2, ms: ['M1 heat enters only on the constant-pressure stage, where T rises from 300 K to 600 K', 'A1 Q_in = (5/2)R × 300 = 6.23 × 10³ J'], n: [6232.5], u: 'J' },
      { q: 'Calculate the net work done per cycle.', m: 3, ms: ['M1 expansion: W = R × 300 = 2493 J', 'M1 isothermal compression: W = −R × 300 × ln 2 = −1728 J', 'A1 net 765 J'], n: [764.98], u: 'J' },
      { q: 'Calculate the efficiency.', m: 1, ms: ['A1 η = 765/6233 = 12.3%'], n: [12.274], u: '%' }
    ] },
    { t: 'sq', d: 3, q: 'A metal rod joins a large reservoir at 500 K to another at 250 K. In a certain time, 5000 J of heat flows along it.', p: [
      { q: 'Calculate the total entropy change of the two reservoirs.', m: 2, ms: ['M1 ΔS = −5000/500 + 5000/250', 'A1 ΔS = +10.0 J/K'], n: [10], u: 'J/K' },
      { q: 'Calculate the work a Carnot engine could have done with the same heat from the hot reservoir.', m: 1, ms: ['A1 W = 5000 × (1 − 250/500) = 2500 J'], n: [2500], u: 'J' },
      { q: 'Show that the work lost equals the cold reservoir temperature times the entropy created, and explain what this means.', m: 2, ms: ['B1 250 K × 10.0 J/K = 2500 J, the same as the work lost', 'B1 creating entropy by an irreversible process throws away the chance to do work'] }
    ] },
    { t: 'sq', d: 3, q: 'A petrol engine is modelled by the Otto cycle, using air with γ = 1.40 and a compression ratio of 9.0.', p: [
      { q: 'The efficiency of the Otto cycle is 1 − r^(1−γ), where r is the compression ratio. Calculate it.', m: 1, ms: ['A1 1 − 9^(−0.40) = 58.5%'], n: [58.476], u: '%' },
      { q: 'Air enters at 300 K. Calculate its temperature at the end of the compression stroke.', m: 2, ms: ['M1 T = 300 × 9^0.40', 'A1 T = 722 K'], n: [722.47], u: 'K' },
      { q: 'Give two reasons why a real petrol engine is much less efficient than this.', m: 2, ms: ['B1 friction and heat lost through the cylinder walls', 'B1 the burning is not instant and the processes are not reversible, and the gas is not ideal with a constant γ'] }
    ] }
  ]
};
