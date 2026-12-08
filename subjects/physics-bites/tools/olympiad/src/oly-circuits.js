// Olympiad: circuit tricks
const I = (s) => '<i>' + s + '</i>';
const M = (s) => '<span class="m">' + s + '</span>';
const FR = (a, b) => '<span class="fr"><span>' + a + '</span><span>' + b + '</span></span>';
const SQ = (s) => '√<span class="sq">' + s + '</span>';
const UP = (s) => '<span class="up">' + s + '</span>';
const Q2 = '<span class="q2"></span>';

module.exports = {
  index: { s: 'E', t: 'Circuit tricks', d: 'Kirchhoff’s laws, symmetry and equipotentials, infinite ladders, Thevenin equivalents and maximum power, real meters, and the energy bookkeeping of RC circuits.' },
  data: {
    ideas: [
      {
        h: 'Kirchhoff’s laws and node voltages',
        p: [
          'Kirchhoff’s first law says that the currents into any junction add up to the currents out, because charge is conserved. His second law says that the EMFs round any closed loop add up to the potential drops, because energy is conserved: a charge that goes round a loop and comes back to where it started has the same potential energy as before.',
          'The quickest way to use them is often to call the voltage at a junction V, write each branch current as a voltage difference over a resistance, and make the currents into the junction add to zero. One unknown and one equation often solves a circuit that would need three loop equations.'
        ],
        f: 'Σ' + I('I') + '<sub>' + UP('in') + '</sub> = Σ' + I('I') + '<sub>' + UP('out') + '</sub>' + Q2 + 'Σℰ = Σ' + I('IR') + ' round a loop',
        x: {
          q: 'A 12.0 V battery with internal resistance 1.00 Ω and a 9.00 V battery with internal resistance 2.00 Ω are connected in parallel, positive to positive, across a 6.00 Ω resistor. Find the current in the resistor and the current in the 9.00 V battery.',
          s: [
            'Call the voltage across the resistor V. The currents into the top junction are (12.0 − V)/1.00 from the first battery and (9.00 − V)/2.00 from the second, and V/6.00 leaves through the resistor.',
            'So (12.0 − V) + (9.00 − V)/2.00 = V/6.00. Multiplying by 6 gives 72.0 − 6V + 27.0 − 3V = V, so V = 9.90 V.',
            'The resistor carries 9.90 ÷ 6.00 = 1.65 A.',
            'The 9.00 V battery carries (9.00 − 9.90) ÷ 2.00 = −0.450 A. The minus sign means 0.450 A flows into its positive terminal: the stronger battery is charging it.'
          ],
          a: '1.65 A in the resistor; 0.450 A into the 9.00 V battery'
        }
      },
      {
        h: 'Symmetry finds equal potentials',
        p: [
          'If a circuit looks the same after a reflection or a rotation that keeps the input and output terminals fixed, then points that swap places must be at the same potential. No current flows in a resistor joining two such points, so you may remove it. You may also join points at the same potential with a wire, because no current would flow in it.',
          'For a cube of twelve equal resistors R, the current entering at one corner splits equally three ways by symmetry. Following the current to the opposite corner gives a resistance of 5R/6 across a body diagonal. The same kind of argument gives 3R/4 across a face diagonal and 7R/12 along an edge.'
        ],
        f: I('R') + '<sub>' + UP('body') + '</sub> = ' + FR('5', '6') + I('R') + Q2 + I('R') + '<sub>' + UP('face') + '</sub> = ' + FR('3', '4') + I('R') + Q2 + I('R') + '<sub>' + UP('edge') + '</sub> = ' + FR('7', '12') + I('R'),
        x: {
          q: 'Show that a cube of equal resistors R has a resistance of 5R/6 between opposite corners.',
          s: [
            'A current I enters at one corner. The three edges leaving it are identical by symmetry, so each carries I/3.',
            'Each of the three corners reached has two further edges leading onwards, and again by symmetry each carries I/6. That makes six edges with I/6.',
            'These six currents meet at three corners next to the exit, and each of those sends I/3 down its last edge.',
            'Along any path from entry to exit the potential drop is IR/3 + IR/6 + IR/3 = 5IR/6, so the resistance is 5R/6.'
          ],
          a: '5R/6'
        }
      },
      {
        h: 'Infinite ladders: the network contains itself',
        p: [
          'An infinite ladder looks exactly the same after you remove its first rung. So if the whole ladder has resistance R_eq, the part after the first section also has resistance R_eq. This gives an equation for R_eq in terms of itself, which you can solve.',
          'For a ladder with a series resistor r and a shunt resistor R in each section, the first section is r in series with R in parallel with the rest. That gives the quadratic R_eq² − rR_eq − rR = 0, and you keep the positive root, because a resistance cannot be negative.'
        ],
        f: I('R') + '<sub>' + UP('eq') + '</sub> = ' + I('r') + ' + ' + FR(I('R') + I('R') + '<sub>' + UP('eq') + '</sub>', I('R') + ' + ' + I('R') + '<sub>' + UP('eq') + '</sub>') + Q2 + '⇒' + Q2 + I('R') + '<sub>' + UP('eq') + '</sub> = ' + FR(I('r') + ' + ' + SQ(I('r') + '<sup>2</sup> + 4' + I('rR')), '2'),
        x: {
          q: 'An infinite ladder has a 10.0 Ω resistor in series and a 10.0 Ω resistor across in every section. Find its input resistance.',
          s: [
            'With r = R = 10.0 Ω, the equation becomes R_eq² − 10.0R_eq − 100 = 0.',
            'The positive root is R_eq = (10.0 + √(100 + 400)) ÷ 2 = (10.0 + 22.4) ÷ 2.',
            'R_eq = 16.2 Ω, which is 10.0 Ω times the golden ratio (1 + √5)/2.'
          ],
          a: '16.2 Ω'
        }
      },
      {
        h: 'Thevenin equivalents and maximum power',
        p: [
          'Any network of batteries and resistors, seen from two terminals, behaves exactly like a single EMF in series with a single resistance. The EMF is the voltage across the terminals with nothing connected. The resistance is what you measure between the terminals with every battery replaced by its internal resistance.',
          'A source of EMF E and internal resistance r delivers the most power to a load when the load resistance equals r. The power is then E²/4r, and the efficiency is only 50 %, because the source wastes as much as it delivers. This is why loudspeakers are matched to amplifiers, but power stations are not matched to homes.'
        ],
        f: I('P') + ' = ' + FR(I('E') + '<sup>2</sup>' + I('R'), '(' + I('R') + ' + ' + I('r') + ')<sup>2</sup>') + Q2 + I('P') + '<sub>' + UP('max') + '</sub> = ' + FR(I('E') + '<sup>2</sup>', '4' + I('r')) + ' when ' + I('R') + ' = ' + I('r'),
        x: {
          q: 'A 12.0 V supply with no internal resistance is connected across a 4.00 Ω resistor in series with a 12.0 Ω resistor. A load is connected across the 12.0 Ω resistor. What is the greatest power the load can receive?',
          s: [
            'With no load, the output is the voltage across the 12.0 Ω resistor: V_th = 12.0 × 12.0 ÷ 16.0 = 9.00 V.',
            'With the supply replaced by a wire, the two resistors are in parallel as seen from the output: R_th = 4.00 × 12.0 ÷ 16.0 = 3.00 Ω.',
            'Maximum power needs a 3.00 Ω load and gives P = V_th²/(4R_th) = 81.0 ÷ 12.0 = 6.75 W.'
          ],
          a: '6.75 W, with a 3.00 Ω load'
        }
      },
      {
        h: 'Real meters change what they measure',
        p: [
          'A real voltmeter has a large but finite resistance, so it draws a little current and lowers the voltage it is connected across. A real ammeter has a small resistance, so it slightly reduces the current it measures. In most circuits these effects are tiny, but they matter when the resistances in the circuit are similar to the meter’s own.',
          'To work out what a meter reads, draw it as a resistor, solve the new circuit, and read off the voltage across it or the current through it.'
        ],
        x: {
          q: 'Two 100 kΩ resistors are in series across a 10.0 V supply. A voltmeter of resistance 200 kΩ is connected across one of them. What does it read?',
          s: [
            'The voltmeter in parallel with 100 kΩ gives 100 × 200 ÷ 300 = 66.7 kΩ.',
            'The supply now sees 100 kΩ in series with 66.7 kΩ, so the voltmeter gets 10.0 × 66.7 ÷ 166.7 = 4.00 V.',
            'Without the meter the voltage would be 5.00 V, so the meter reads 20 % low.'
          ],
          a: '4.00 V'
        }
      },
      {
        h: 'RC circuits and the missing energy',
        p: [
          'When a capacitor C charges through a resistor R from a battery of EMF E, the current starts at E/R and falls exponentially with time constant RC. The battery pushes charge CE through its EMF, so it supplies CE² of energy. The capacitor ends up storing only ½CE². The other half is turned into heat in the resistor, whatever the size of R.',
          'The same thing happens when a charged capacitor shares its charge with an uncharged one. Charge is conserved, so the final voltage is easy to find, but energy is lost in the connecting wires. With a smaller resistance the current is larger for a shorter time, and the heat comes out the same.'
        ],
        f: I('Q') + ' = ' + I('CE') + '(1 − ' + I('e') + '<sup>−' + I('t') + '/' + I('RC') + '</sup>)' + Q2 + 'Δ' + I('E') + '<sub>' + UP('lost') + '</sub> = ' + FR('1', '2') + FR(I('C') + '<sub>1</sub>' + I('C') + '<sub>2</sub>', I('C') + '<sub>1</sub> + ' + I('C') + '<sub>2</sub>') + I('V') + '<sub>0</sub><sup>2</sup>',
        x: {
          q: 'A 100 μF capacitor charged to 20.0 V is connected to an uncharged 50.0 μF capacitor. Find the final voltage and the energy lost.',
          s: [
            'Charge is conserved: 100 × 10⁻⁶ × 20.0 = 2.00 × 10⁻³ C is shared over 150 μF, so the final voltage is 13.3 V.',
            'The energy before is ½ × 100 × 10⁻⁶ × 20.0² = 0.0200 J. The energy after is ½ × 150 × 10⁻⁶ × 13.3² = 0.0133 J.',
            'So 6.67 × 10⁻³ J is lost, one third of the original energy. It agrees with ½ × (C₁C₂/(C₁ + C₂)) × V₀².'
          ],
          a: '13.3 V; 6.67 mJ lost'
        }
      }
    ],
    qs: [
      {
        q: 'Twelve equal resistors R form the edges of a cube. What is the resistance between the two ends of one edge?',
        o: ['R', '7R/12', '3R/4', '5R/6'],
        a: 1,
        w: ['The rest of the cube is in parallel with that edge, so the resistance must be less than R.', '', 'That is the resistance across a face diagonal.', 'That is the resistance across a body diagonal.'],
        e: 'The edge itself is in parallel with all the other paths through the cube, so the answer is less than R. Using symmetry to find equal potentials gives 7R/12.'
      },
      {
        q: 'A source is delivering the greatest possible power to a load. What fraction of the total power produced by the source is delivered to the load?',
        o: ['100 %', '75 %', '50 %', '25 %'],
        a: 2,
        w: ['The internal resistance always wastes some power.', 'That would need the load to be three times the internal resistance, which is not the case at maximum power.', '', 'This is too low: at maximum power the load and the source share the power equally.'],
        e: 'Maximum power transfer needs the load resistance to equal the internal resistance. The same current flows through both, so they dissipate equal powers and the efficiency is 50 %.'
      },
      {
        q: 'An uncharged capacitor is charged fully from a battery through a resistor. How does the energy turned into heat in the resistor compare with the energy finally stored in the capacitor?',
        o: ['It is equal to it, whatever the resistance.', 'It is half of it.', 'It is smaller for a smaller resistance.', 'It is zero for an ideal resistor.'],
        a: 0,
        w: ['', 'The battery supplies CE², twice the stored energy, so the heat equals the stored energy.', 'A smaller resistance gives a larger current for a shorter time, and the heat comes out the same.', 'Every real resistor that carries a current turns electrical energy into heat.'],
        e: 'The battery moves charge CE through its EMF E, supplying CE². The capacitor stores ½CE², so the other ½CE² must be heat in the resistor, independent of R.'
      },
      {
        q: 'A voltmeter with a resistance of 1 MΩ is connected across one of two equal 1 MΩ resistors in series with a 12 V supply. What does it read?',
        o: ['6 V', '4 V', '8 V', '3 V'],
        a: 1,
        w: ['That is the voltage before the meter is connected.', '', 'The meter lowers the voltage across the resistor it is connected to, it does not raise it.', 'That would need the parallel combination to be a third of the other resistor.'],
        e: 'The meter in parallel with 1 MΩ makes 0.5 MΩ. In series with the other 1 MΩ, it takes one third of 12 V, which is 4 V.'
      }
    ]
  },
  lesson: {
    big: 'Olympiad circuit problems are rarely about long calculations. They reward spotting the trick: a symmetry that makes two points equipotential, a network that contains a copy of itself, or an energy argument that gives an answer without ever solving for the current. Learn the tricks and many problems take three lines.',
    sec: [
      {
        h: 'Kirchhoff’s laws, efficiently',
        p: [
          'Kirchhoff’s junction law is charge conservation, and his loop law is energy conservation. In principle they solve every circuit of batteries and resistors. In practice, choose the unknowns that give the fewest equations.',
          'Node analysis is usually best. Pick one junction as zero volts, call the voltages at the other junctions V₁, V₂ and so on, and write each branch current as a voltage difference divided by a resistance. Batteries simply shift the voltage by their EMF. At each junction the currents must add to zero.'
        ],
        eq: 'Σ ' + FR(I('V<sub>j</sub>') + ' − ' + I('V<sub>i</sub>') + ' + ℰ<sub>' + I('ij') + '</sub>', I('R<sub>ij</sub>')) + ' = 0 at each junction ' + I('i')
      },
      {
        h: 'Symmetry and equipotential points',
        p: [
          'Look for a symmetry of the network that leaves the input and output where they are. Points that the symmetry swaps are at the same potential. You can join them with a wire or cut a resistor between them, whichever makes the network simpler.',
          'Some networks also have an antisymmetry: a reflection that swaps the input and the output. Every point on the mirror plane is then at exactly half the applied voltage, so resistors lying in that plane carry no current. For a cube measured across a face diagonal, the four corners equidistant from the two terminals all sit at half the voltage, and the network falls apart into simple series and parallel pieces.'
        ],
        box: '<b>The trick.</b> Inject a current I and follow it. Wherever symmetry says paths are identical, split the current equally between them. Then add up the potential drops along any one route from input to output.'
      },
      {
        h: 'Infinite networks',
        p: [
          'An infinite ladder is unchanged when you remove one section, so its resistance satisfies an equation in terms of itself. Each section also reduces the voltage by the same factor, so the voltage along the ladder falls geometrically, like a signal on a long cable.',
          'An infinite square grid of equal resistors R needs a different trick, superposition. Feed a current I into one node and let it flow out to infinity: by symmetry, I/4 goes along each of the four resistors at that node. Separately, draw I out of a neighbouring node from infinity: again I/4 comes along each of its resistors. Add the two situations, and the resistor joining the two nodes carries I/2, so the voltage between them is IR/2 and the resistance is R/2.'
        ],
        eq: I('R') + '<sub>' + UP('adjacent') + '</sub> = ' + FR(I('R'), '2') + ' for an infinite square grid'
      },
      {
        h: 'Thevenin’s theorem and maximum power',
        p: [
          'Whatever is inside a box of batteries and resistors, at its two terminals it behaves as an EMF V_th in series with a resistance R_th. Find V_th as the voltage across the open terminals. Find R_th by replacing each ideal battery with a wire and working out the resistance between the terminals. Then any load is easy to analyse.',
          'The power into a load R is E²R/(R + r)². Differentiating and setting the result to zero gives R = r. At that point the power is E²/4r and the efficiency is 50 %. A larger load wastes less but receives less power. A smaller load draws more current but most of the power goes into the source.'
        ],
        eq: I('V') + '<sub>' + UP('th') + '</sub> = open-circuit voltage' + Q2 + I('R') + '<sub>' + UP('th') + '</sub> = resistance with batteries replaced by wires'
      },
      {
        h: 'Real ammeters and voltmeters',
        p: [
          'An ideal voltmeter has infinite resistance and an ideal ammeter has none. A real voltmeter in parallel with a resistor R reduces the combined resistance, so it reads low. The error is small only when the meter’s resistance is much larger than the resistances around it.',
          'When you measure a resistance with an ammeter and a voltmeter, you can put the voltmeter across the resistor alone, which includes the voltmeter’s current in the ammeter reading, or across the resistor and ammeter together, which includes the ammeter’s voltage in the voltmeter reading. The first is better for small resistances, the second for large ones.'
        ]
      },
      {
        h: 'RC circuits: charging, discharging and time constants',
        p: [
          'While a capacitor charges through R from a battery of EMF E, the loop law gives E = IR + Q/C. The current falls as the capacitor fills, so I = (E/R)e^(−t/RC) and the capacitor voltage is E(1 − e^(−t/RC)). Discharging, everything decays as e^(−t/RC). The time constant RC is the time for the current to fall to 1/e, about 37 %, of its starting value.',
          'Useful numbers: after one time constant a charging capacitor is at 63 % of its final voltage, after three it is at 95 %, and after five it is at more than 99 %. To find when the voltage reaches a value V, solve E − V = Ee^(−t/RC), so t = RC ln(E/(E − V)).'
        ],
        eq: I('V<sub>C</sub>') + ' = ' + I('E') + '(1 − ' + I('e') + '<sup>−' + I('t') + '/' + I('RC') + '</sup>)' + Q2 + I('I') + ' = ' + FR(I('E'), I('R')) + I('e') + '<sup>−' + I('t') + '/' + I('RC') + '</sup>'
      },
      {
        h: 'Energy bookkeeping with capacitors',
        p: [
          'Charging from a battery through any resistance, half the energy supplied is stored and half becomes heat. When two capacitors share charge, the charge is conserved but energy is not: the loss is ½C₁C₂V₀²/(C₁ + C₂), whatever the resistance of the connecting wires.',
          'If the wires had truly zero resistance, the energy would still go somewhere. The current would oscillate because of the circuit’s inductance, and the energy would be radiated away as electromagnetic waves. Charging in many small steps, from a series of batteries of increasing EMF, reduces the loss, because each step has only a small voltage difference.'
        ],
        warn: '<b>Careful.</b> Never assume energy is conserved when capacitors at different voltages are connected. Conserve charge, then compute the energy afterwards.'
      }
    ],
    derive: [
      { say: 'Charge an uncharged capacitor C through a resistor R from a battery of EMF E. The current starts at E over R and decays exponentially with time constant RC.', eq: I('I') + ' = ' + FR(I('E'), I('R')) + I('e') + '<sup>−' + I('t') + '/' + I('RC') + '</sup>' },
      { say: 'The power turned into heat in the resistor is I squared R.', eq: I('P') + ' = ' + I('I') + '<sup>2</sup>' + I('R') + ' = ' + FR(I('E') + '<sup>2</sup>', I('R')) + I('e') + '<sup>−2' + I('t') + '/' + I('RC') + '</sup>' },
      { say: 'Integrate from the start to the end of charging. The integral of e^(−2t/RC) from zero to infinity is RC/2.', eq: I('H') + ' = ' + FR(I('E') + '<sup>2</sup>', I('R')) + ' ∫<sub>0</sub><sup>∞</sup> ' + I('e') + '<sup>−2' + I('t') + '/' + I('RC') + '</sup>' + I('dt') + ' = ' + FR(I('E') + '<sup>2</sup>', I('R')) + ' · ' + FR(I('RC'), '2') + ' = ' + FR('1', '2') + I('CE') + '<sup>2</sup>' },
      { say: 'The resistance has cancelled. Now count the energy from the battery: it pushes the final charge CE through its EMF E.', eq: I('W') + '<sub>' + UP('battery') + '</sub> = ' + I('QE') + ' = ' + I('CE') + '<sup>2</sup>' },
      { say: 'The capacitor stores one half of C E squared, so exactly half the energy from the battery is stored and half is lost as heat.', eq: I('CE') + '<sup>2</sup> = ' + FR('1', '2') + I('CE') + '<sup>2</sup> (stored) + ' + FR('1', '2') + I('CE') + '<sup>2</sup> (heat)', why: 'A smaller resistance gives a larger current for a shorter time; the heat is the same.' }
    ],
    keys: [
      'Kirchhoff’s laws are charge and energy conservation. Node voltages usually give the fewest equations.',
      'Symmetry makes points equipotential: join them or remove resistors between them. A cube of R gives 5R/6, 3R/4 and 7R/12 across a body diagonal, a face diagonal and an edge.',
      'An infinite ladder contains itself: solve ' + M(I('R') + '<sub>' + UP('eq') + '</sub> = ' + I('r') + ' + ' + I('R') + '∥' + I('R') + '<sub>' + UP('eq') + '</sub>') + ' and take the positive root.',
      'Any two-terminal network is an EMF in series with a resistance. Maximum power, ' + M(I('E') + '<sup>2</sup>/4' + I('r')) + ', flows into a load equal to the internal resistance, at 50 % efficiency.',
      'Real meters are resistors: draw them in and solve again.',
      'Charging through R from a battery loses ' + M('½' + I('CE') + '<sup>2</sup>') + ' as heat, independent of R. Sharing charge between capacitors loses ' + M('½' + I('C') + '<sub>1</sub>' + I('C') + '<sub>2</sub>' + I('V') + '<sub>0</sub><sup>2</sup>/(' + I('C') + '<sub>1</sub> + ' + I('C') + '<sub>2</sub>)') + '.'
    ],
    worked: [
      {
        q: 'Twelve 12.0 Ω resistors form the edges of a cube. Find the resistance between two corners at opposite ends of a diagonal of one face.',
        steps: [
          'Call the terminals A and C, on the bottom face, and the other two bottom corners B and D. Above them on the top face are A′, B′, C′ and D′.',
          'Reflecting the cube in the plane through B, D, B′ and D′ swaps A and C. With the voltages also swapped, the circuit is unchanged, so every point on that plane is at half the applied voltage. B, D, B′ and D′ are all at the same potential, and the edges BB′ and DD′ carry no current, so remove them.',
          'Bottom route: A to B or D is two resistors in parallel, R/2, and then on to C is another R/2. That is R in total.',
          'Top route: A to A′ is R, then A′ to B′ or D′ is R/2, then on to C′ is R/2, then C′ to C is R. That is 3R in total.',
          'The two routes are in parallel: R × 3R ÷ 4R = 3R/4 = 3 × 12.0 ÷ 4 = 9.00 Ω.'
        ],
        ans: '9.00 Ω, which is 3R/4'
      },
      {
        q: 'An infinite ladder has a 2.00 Ω resistor in series and a 6.00 Ω resistor across in every section. Find its input resistance, and the factor by which the voltage falls from one section to the next.',
        steps: [
          'Removing the first section leaves the same ladder, so R_eq = 2.00 + 6.00R_eq/(6.00 + R_eq).',
          'Multiplying out gives R_eq² − 2.00R_eq − 12.0 = 0, so R_eq = (2.00 + √(4.00 + 48.0)) ÷ 2 = 4.61 Ω.',
          'The rest of the ladder in parallel with the 6.00 Ω rung has resistance R_eq − 2.00 = 2.61 Ω.',
          'The 2.00 Ω series resistor and this 2.61 Ω form a potential divider, so the next section receives 2.61 ÷ 4.61 = 0.566 of the voltage.',
          'Every section reduces the voltage by the same factor, 0.566.'
        ],
        ans: '4.61 Ω; each section passes on 0.566 of the voltage'
      },
      {
        q: 'A 220 μF capacitor is charged through a 10.0 kΩ resistor from a 9.00 V battery. How long does it take to reach 6.00 V, and how much heat is produced in the resistor during the whole charging process?',
        steps: [
          'The time constant is RC = 10.0 × 10³ × 220 × 10⁻⁶ = 2.20 s.',
          'V = E(1 − e^(−t/RC)), so 6.00 = 9.00(1 − e^(−t/2.20)) and e^(−t/2.20) = 1/3.',
          't = 2.20 × ln 3 = 2.42 s.',
          'Charging fully, the heat produced equals the final stored energy: ½CE² = ½ × 220 × 10⁻⁶ × 9.00² = 8.91 × 10⁻³ J.'
        ],
        ans: '2.42 s; 8.91 mJ'
      }
    ],
    mistakes: [
      ['Expecting energy to be conserved when two capacitors are connected.', 'Only charge is conserved. Find the final voltage from charge conservation, then calculate the energy, which is always less.'],
      ['Thinking the heat lost while charging a capacitor depends on the resistance.', 'The heat is ½CE² for any R. The resistance only sets how quickly it happens.'],
      ['Assuming maximum power also means maximum efficiency.', 'At maximum power the efficiency is only 50 %. Efficiency rises towards 100 % as the load resistance grows, but the power falls.'],
      ['Keeping the negative root when solving the ladder equation.', 'A resistance must be positive. The negative root has no physical meaning.'],
      ['Treating meters as ideal when the circuit resistances are comparable with the meter’s.', 'Draw the meter as a resistor and solve the new circuit.']
    ],
    exam: [
      {
        q: 'A Wheatstone bridge is made from four resistors. A 10.0 V supply of negligible internal resistance is connected between corners A and C. From A, a 100 Ω resistor runs to corner B and a 300 Ω resistor runs to corner D. From B a 200 Ω resistor runs to C, and from D a 400 Ω resistor runs to C. A galvanometer of resistance 50.0 Ω is connected between B and D. (a) Find the voltages at B and D, relative to C, with the galvanometer removed. (b) Find the Thevenin resistance between B and D. (c) Find the current through the galvanometer and its direction. (d) What single change to the 400 Ω resistor would balance the bridge?',
        m: 9,
        sol: [
          '(a) With no galvanometer, the two sides are separate potential dividers. V_B = 10.0 × 200 ÷ 300 = 6.67 V and V_D = 10.0 × 400 ÷ 700 = 5.71 V.',
          'So the Thevenin EMF between B and D is 6.67 − 5.71 = 0.952 V, with B higher.',
          '(b) Replace the ideal supply by a wire, joining A to C. Then between B and D we have 100 Ω in parallel with 200 Ω, in series with 300 Ω in parallel with 400 Ω.',
          'R_th = 66.7 + 171.4 = 238 Ω.',
          '(c) I = 0.952 ÷ (238 + 50.0) = 3.31 × 10⁻³ A, flowing through the galvanometer from B to D.',
          '(d) Balance needs 100/200 = 300/S, so S = 600 Ω. The 400 Ω resistor must be replaced by 600 Ω.'
        ]
      },
      {
        q: 'A 20.0 μF capacitor charged to 50.0 V is connected through a 1.00 kΩ resistor to an uncharged 30.0 μF capacitor. (a) Find the final common voltage. (b) Show that the current decays exponentially, and find the initial current and the time constant. (c) Find the heat produced in the resistor by integrating I²R, and check it against the change in stored energy. (d) Explain why the answer to (c) does not depend on the resistance.',
        m: 10,
        sol: [
          '(a) The charge 20.0 × 10⁻⁶ × 50.0 = 1.00 × 10⁻³ C spreads over 50.0 μF, so the final voltage is 20.0 V.',
          '(b) The loop law gives IR = Q₁/C₁ − Q₂/C₂. Differentiating, with dQ₁/dt = −I and dQ₂/dt = +I, gives R dI/dt = −I(1/C₁ + 1/C₂). So I decays exponentially with time constant RC_s, where C_s = C₁C₂/(C₁ + C₂) = 12.0 μF.',
          'The initial current is 50.0 ÷ 1000 = 0.0500 A, and the time constant is 1000 × 12.0 × 10⁻⁶ = 0.0120 s.',
          '(c) H = ∫ I²R dt = (V₀²/R) × RC_s/2 = ½C_sV₀² = ½ × 12.0 × 10⁻⁶ × 50.0² = 0.0150 J.',
          'Check: the energy before is ½ × 20.0 × 10⁻⁶ × 50.0² = 0.0250 J, and after it is ½ × 50.0 × 10⁻⁶ × 20.0² = 0.0100 J. The difference is 0.0150 J, as found.',
          '(d) The initial and final states are fixed by charge conservation alone, so the energy difference is fixed too. The resistance only changes how fast the energy is lost: a smaller R gives a larger current for a shorter time.'
        ]
      }
    ]
  },
  bank: [
    { t: 'mc', d: 1, q: 'A battery has an EMF of 12 V and an internal resistance of 2.0 Ω. What is the greatest power it can deliver to an external resistor?', o: ['72 W', '36 W', '18 W', '9 W'], k: 2, w: 'Maximum power needs a 2.0 Ω load. Then P = E²/4r = 144 ÷ 8.0 = 18 W.' },
    { t: 'mc', d: 2, q: 'Twelve 12 Ω resistors form the edges of a cube. What is the resistance between opposite corners of the cube?', o: ['10 Ω', '9 Ω', '7 Ω', '24 Ω'], k: 0, w: 'Across a body diagonal the resistance is 5R/6 = 10 Ω. A face diagonal gives 9 Ω and an edge 7 Ω.' },
    { t: 'mc', d: 2, q: 'An infinite ladder has a resistor R in series and a resistor R across in every section. What is its input resistance?', o: ['R', '2R', 'R(1 + √5)/2', 'R√2'], k: 2, w: 'R_eq = R + R R_eq/(R + R_eq) gives R_eq² − RR_eq − R² = 0, whose positive root is R(1 + √5)/2, about 1.62R.' },
    { t: 'mc', d: 3, q: 'An infinite flat square grid is made of identical resistors R. What is the resistance between two neighbouring nodes?', o: ['R', 'R/2', 'R/4', '2R'], k: 1, w: 'Feed I into one node: by symmetry I/4 leaves along each of its four resistors. Take I out of the neighbour: I/4 arrives along each of its resistors. Superposing, the resistor between them carries I/2, so V = IR/2 and the resistance is R/2.' },
    { t: 'sq', d: 1, q: 'A 6.00 V battery of internal resistance 0.500 Ω and a 4.50 V battery of internal resistance 1.50 Ω are connected in parallel, positive to positive, across a 3.00 Ω resistor.', p: [
      { q: 'Calculate the voltage across the 3.00 Ω resistor.', m: 2, ms: ['M1 junction law: (6.00 − V)/0.500 + (4.50 − V)/1.50 = V/3.00', 'A1 V = 5.00 V'], n: [5.0], u: 'V' },
      { q: 'Calculate the current in the 4.50 V battery.', m: 1, ms: ['A1 I = (4.50 − 5.00)/1.50 = −0.333 A, so 0.333 A flows into its positive terminal'], n: [0.3333], u: 'A' },
      { q: 'Describe what is happening to the 4.50 V battery, and explain why.', m: 2, ms: ['B1 it is being charged by the 6.00 V battery, because current flows into its positive terminal', 'B1 the voltage across it (5.00 V) is greater than its own EMF'] }
    ] },
    { t: 'sq', d: 2, q: 'Two 470 kΩ resistors are connected in series across a 12.0 V supply of negligible internal resistance. A voltmeter of resistance 1.00 MΩ is connected across one of them.', p: [
      { q: 'Calculate the reading on the voltmeter.', m: 2, ms: ['M1 470 kΩ in parallel with 1.00 MΩ is 320 kΩ', 'A1 V = 12.0 × 320 ÷ (470 + 320) = 4.86 V'], n: [4.858], u: 'V' },
      { q: 'Calculate the percentage by which this reading is below the true voltage without the meter.', m: 1, ms: ['A1 (6.00 − 4.86)/6.00 = 19.0 %'], n: [19.03], u: '%' },
      { q: 'Explain why connecting the voltmeter lowers the voltage it is measuring.', m: 2, ms: ['B1 the meter draws current, so it lowers the resistance of that part of the circuit', 'B1 that part then takes a smaller share of the supply voltage'] }
    ] },
    { t: 'sq', d: 2, q: 'An 18.0 V supply of negligible internal resistance is connected across a 6.00 Ω resistor in series with a 3.00 Ω resistor. The output terminals are the two ends of the 3.00 Ω resistor.', p: [
      { q: 'Calculate the Thevenin EMF at the output terminals.', m: 1, ms: ['A1 V_th = 18.0 × 3.00 ÷ 9.00 = 6.00 V'], n: [6.0], u: 'V' },
      { q: 'Calculate the Thevenin resistance.', m: 1, ms: ['A1 R_th = 6.00 × 3.00 ÷ 9.00 = 2.00 Ω'], n: [2.0], u: 'Ω' },
      { q: 'Calculate the greatest power that can be delivered to a load connected across the output.', m: 2, ms: ['M1 load resistance equal to R_th = 2.00 Ω', 'A1 P = V_th²/(4R_th) = 36.0 ÷ 8.00 = 4.50 W'], n: [4.5], u: 'W' }
    ] },
    { t: 'sq', d: 2, q: 'A 470 μF capacitor, initially uncharged, is connected through a 2.20 kΩ resistor to a 12.0 V battery.', p: [
      { q: 'Calculate the time constant.', m: 1, ms: ['A1 RC = 2200 × 470 × 10⁻⁶ = 1.03 s'], n: [1.034], u: 's' },
      { q: 'Calculate the time taken for the capacitor voltage to reach 9.00 V.', m: 2, ms: ['M1 9.00 = 12.0(1 − e^(−t/RC)), so e^(−t/RC) = 1/4', 'A1 t = RC ln 4 = 1.43 s'], n: [1.4334], u: 's' },
      { q: 'Calculate the total heat produced in the resistor while the capacitor charges fully.', m: 1, ms: ['A1 heat = ½CE² = ½ × 470 × 10⁻⁶ × 12.0² = 0.0338 J'], n: [0.03384], u: 'J' },
      { q: 'Explain why the heat produced does not depend on the value of the resistor.', m: 2, ms: ['B1 the battery always supplies CE² and the capacitor always stores ½CE², so the heat is always ½CE²', 'B1 a smaller resistance gives a larger current for a shorter time'] }
    ] },
    { t: 'sq', d: 3, q: 'A 47.0 μF capacitor charged to 24.0 V is connected through a switch and wires to an uncharged 22.0 μF capacitor.', p: [
      { q: 'Calculate the final voltage across the capacitors.', m: 2, ms: ['M1 charge is conserved: 47.0 × 24.0 = (47.0 + 22.0)V', 'A1 V = 16.3 V'], n: [16.348], u: 'V' },
      { q: 'Calculate the energy lost.', m: 2, ms: ['M1 energy before ½ × 47.0 × 10⁻⁶ × 24.0² = 0.0135 J and after ½ × 69.0 × 10⁻⁶ × 16.3² = 0.00922 J, or use ½C₁C₂V₀²/(C₁ + C₂)', 'A1 4.32 × 10⁻³ J'], n: [4.3158e-3], u: 'J' },
      { q: 'The wires have very little resistance. State where the lost energy goes.', m: 1, ms: ['B1 it becomes heat in the small resistance of the wires and switch, together with electromagnetic radiation from the brief large current'] }
    ] },
    { t: 'sq', d: 3, q: 'An infinite ladder network has a 1.00 Ω resistor in series and a 12.0 Ω resistor across in every section. A 10.0 V supply is connected to its input.', p: [
      { q: 'Calculate the input resistance of the ladder.', m: 2, ms: ['M1 R_eq = 1.00 + 12.0R_eq/(12.0 + R_eq), so R_eq² − R_eq − 12.0 = 0', 'A1 R_eq = 4.00 Ω'], n: [4.0], u: 'Ω' },
      { q: 'Calculate the fraction of the voltage passed on from one section to the next.', m: 1, ms: ['A1 (R_eq − 1.00)/R_eq = 3.00/4.00 = 0.750'], n: [0.75], u: '' },
      { q: 'Calculate the voltage at the input of the fourth section, after three sections.', m: 1, ms: ['A1 10.0 × 0.750³ = 4.22 V'], n: [4.21875], u: 'V' }
    ] },
    { t: 'sq', d: 3, q: 'Six 10.0 Ω resistors form the edges of a tetrahedron, so that every pair of its four corners is joined by one resistor. A supply is connected across corners P and Q.', p: [
      { q: 'Explain why the resistor joining the other two corners, S and T, carries no current.', m: 2, ms: ['B1 S and T are each joined in the same way to P and to Q, so by symmetry they are at the same potential', 'B1 no potential difference across ST means no current, so it can be removed'] },
      { q: 'Calculate the resistance between P and Q.', m: 2, ms: ['M1 without ST: the direct 10.0 Ω in parallel with two paths of 20.0 Ω', 'A1 R = 5.00 Ω'], n: [5.0], u: 'Ω' }
    ] }
  ]
};
