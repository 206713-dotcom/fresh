module.exports = {
  index: { s: 'M', t: 'Dimensional analysis and estimation', d: 'Using the dimensions of quantities to check equations, find formulas up to a constant, see how things change with size and make sensible estimates.' },
  data: {
    ideas: [
      {
        h: 'Dimensions: what a quantity is made of',
        p: [
          'Every quantity in mechanics is built from three base dimensions: mass, written M, length, written L, and time, written T. Speed is a length divided by a time, so its dimensions are L T⁻¹. Force is mass times acceleration, so it is M L T⁻². Square brackets mean “the dimensions of”, so [<i>F</i>] = M L T⁻². Thermal physics adds temperature, Θ, and electricity adds current, I.',
          'An equation that describes nature must be <b>homogeneous</b>: every term that is added, subtracted or set equal must have the same dimensions. You cannot add a speed to an acceleration any more than you can add metres to seconds. The argument of a sine, a cosine, an exponential or a logarithm must have no dimensions at all, because these functions are long sums of powers of their argument, and you can only add powers together if they are pure numbers.',
          'Pure numbers such as 2, ½ and π have no dimensions, and neither do angles in radians, because an angle is an arc length divided by a radius. This is the one weakness of the method: dimensions can never tell you a numerical factor.'
        ],
        f: '[<i>F</i>] = M L T<sup>−2</sup>,<span class="q2"></span> [<i>E</i>] = M L<sup>2</sup> T<sup>−2</sup>,<span class="q2"></span> [<i>P</i>] = M L<sup>2</sup> T<sup>−3</sup>',
        x: {
          q: 'Newton’s law of gravitation says <i>F</i> = <i>G</i><i>m</i><sub>1</sub><i>m</i><sub>2</sub>/<i>r</i><sup>2</sup>. Find the dimensions of the gravitational constant <i>G</i>.',
          s: [
            'Rearrange for <i>G</i>: <i>G</i> = <i>F</i><i>r</i><sup>2</sup>/(<i>m</i><sub>1</sub><i>m</i><sub>2</sub>).',
            'Put in the dimensions: [<i>G</i>] = (M L T⁻²)(L²)/(M²).',
            'Collect the powers: mass 1 − 2 = −1, length 1 + 2 = 3, time −2.'
          ],
          a: '[<i>G</i>] = M⁻¹ L³ T⁻², so its SI unit is m³ kg⁻¹ s⁻².'
        }
      },
      {
        h: 'Finding a formula up to a constant',
        p: [
          'Suppose you believe a quantity depends only on a short list of others. Write it as a product of powers of them, with an unknown number in front. Then demand that the powers of M, L and T match on both sides. With three base dimensions you get three equations, so you can find up to three unknown powers. This is Rayleigh’s method.',
          'For a simple pendulum, suppose the period depends on the mass <i>m</i> of the bob, the length <i>l</i> and the gravitational field <i>g</i>. Write <i>T</i> = <i>C</i><i>m</i><sup><i>a</i></sup><i>l</i><sup><i>b</i></sup><i>g</i><sup><i>c</i></sup>. Mass appears only in <i>m</i>, so <i>a</i> = 0: the period cannot depend on the mass. Time appears only in <i>g</i>, which has T⁻², so −2<i>c</i> = 1 and <i>c</i> = −½. Length then needs <i>b</i> + <i>c</i> = 0, so <i>b</i> = ½. The answer is <i>T</i> = <i>C</i>√(<i>l</i>/<i>g</i>). Dimensions cannot give <i>C</i>; a full calculation gives 2π.',
          'The same reasoning works for waves. Deep-water waves are driven by gravity, so their speed can depend only on <i>g</i> and the wavelength λ. The only combination with the dimensions of a speed is √(<i>g</i>λ). Long waves are faster: that is why the long swell from a distant storm arrives at a beach before the short choppy waves.'
        ],
        f: '<i>T</i> = <i>C</i><i>m</i><sup><i>a</i></sup><i>l</i><sup><i>b</i></sup><i>g</i><sup><i>c</i></sup><span class="q1"></span>⇒<span class="q1"></span><i>T</i> = <i>C</i>√<span class="sq"><span class="fr"><span><i>l</i></span><span><i>g</i></span></span></span>',
        x: {
          q: 'The speed of deep-water waves turns out to be <i>v</i> = √(<i>g</i>λ/2π). How fast does a swell of wavelength 50 m travel?',
          s: [
            'Dimensional analysis gives <i>v</i> = <i>C</i>√(<i>g</i>λ); the full theory supplies <i>C</i> = 1/√(2π).',
            '<i>g</i>λ/2π = 9.81 × 50 ÷ 6.283 = 78.1 m² s⁻².',
            '<i>v</i> = √78.1 = 8.84 m/s.'
          ],
          a: '8.84 m/s, about 32 km per hour.'
        }
      },
      {
        h: 'Kepler’s third law and the Planck units',
        p: [
          'A planet’s orbital period can depend only on the orbit radius <i>r</i>, the Sun’s mass <i>M</i> and <i>G</i>. The mass of the planet itself cannot matter, because it cancels from <i>F</i> = <i>ma</i>. Matching dimensions gives <i>T</i> ∝ √(<i>r</i>³/<i>GM</i>), so <i>T</i>² ∝ <i>r</i>³. That is Kepler’s third law, found without solving a single orbit.',
          'Max Planck noticed that three constants of nature, the reduced Planck constant ħ = <i>h</i>/2π, the gravitational constant <i>G</i> and the speed of light <i>c</i>, can be combined into a length, a time and a mass. These <b>Planck units</b> mark the scale at which quantum mechanics and gravity both matter at once, and where our present theories stop working. The Planck length is about 10⁻³⁵ m, twenty orders of magnitude smaller than a proton.'
        ],
        f: '<i>l</i><sub>P</sub> = √<span class="sq"><span class="fr"><span>ħ<i>G</i></span><span><i>c</i><sup>3</sup></span></span></span>,<span class="q2"></span> <i>t</i><sub>P</sub> = √<span class="sq"><span class="fr"><span>ħ<i>G</i></span><span><i>c</i><sup>5</sup></span></span></span>,<span class="q2"></span> <i>m</i><sub>P</sub> = √<span class="sq"><span class="fr"><span>ħ<i>c</i></span><span><i>G</i></span></span></span>',
        x: {
          q: 'Find the Planck time, using ħ = 1.055 × 10⁻³⁴ J s, <i>G</i> = 6.67 × 10⁻¹¹ m³ kg⁻¹ s⁻² and <i>c</i> = 3.00 × 10⁸ m/s.',
          s: [
            'Check the dimensions first: [ħ] = M L² T⁻¹ and [<i>G</i>] = M⁻¹ L³ T⁻², so [ħ<i>G</i>] = L⁵ T⁻³. Dividing by [<i>c</i>⁵] = L⁵ T⁻⁵ leaves T², and the square root is a time.',
            'ħ<i>G</i> = 1.055 × 10⁻³⁴ × 6.67 × 10⁻¹¹ = 7.04 × 10⁻⁴⁵, and <i>c</i>⁵ = 2.43 × 10⁴².',
            'The ratio is 2.90 × 10⁻⁸⁷ s², and its square root is 5.38 × 10⁻⁴⁴ s.'
          ],
          a: 'About 5.38 × 10⁻⁴⁴ s.'
        }
      },
      {
        h: 'Dimensionless groups and the Reynolds number',
        p: [
          'Rayleigh’s method fails when there are more variables than base dimensions. The fix is to look for <b>dimensionless groups</b>: combinations of the variables with no dimensions at all. Buckingham’s theorem says that if a problem has <i>n</i> variables built from <i>k</i> base dimensions, the physics can be written as a relation between <i>n</i> − <i>k</i> dimensionless groups.',
          'The drag on a sphere moving through a fluid involves five quantities: the drag force <i>F</i> itself, the fluid’s density ρ and viscosity η, the speed <i>v</i> and the diameter <i>d</i>. That is five variables and three dimensions, so there are two groups. One is <i>F</i>/(ρ<i>v</i>²<i>d</i>²). The other is the <b>Reynolds number</b>, Re = ρ<i>v</i><i>d</i>/η, which compares the inertia of the fluid with its viscous stickiness. So the drag must have the form <i>F</i> = ρ<i>v</i>²<i>d</i>² multiplied by some function of Re.',
          'At large Reynolds number, for a car, a ball or a swimmer, viscosity hardly matters and the drag is close to ρ<i>v</i>²<i>d</i>² times a constant. At small Reynolds number, for a bacterium or a fine droplet, inertia hardly matters, ρ must drop out, and the drag becomes proportional to η<i>v</i><i>d</i>. Two flows with the same Reynolds number look the same, which is why engineers can test a small model in a wind tunnel.'
        ],
        f: 'Re = <span class="fr"><span>ρ<i>v</i><i>d</i></span><span>η</span></span>,<span class="q2"></span> <i>F</i> = ρ<i>v</i><sup>2</sup><i>d</i><sup>2</sup> φ(Re)',
        x: {
          q: 'Compare the Reynolds numbers of a bacterium 2 μm long swimming at 30 μm/s and a swimmer 0.5 m across moving at 1.5 m/s, both in water (ρ = 1000 kg/m³, η = 1.0 × 10⁻³ Pa s).',
          s: [
            'Bacterium: Re = 1000 × 3 × 10⁻⁵ × 2 × 10⁻⁶ ÷ 1.0 × 10⁻³ = 6 × 10⁻⁵.',
            'Swimmer: Re = 1000 × 1.5 × 0.5 ÷ 1.0 × 10⁻³ = 7.5 × 10⁵.',
            'The ratio is more than 10¹⁰. The bacterium lives in a world where water feels like thick syrup: if it stops swimming, it stops dead within a fraction of its own length.'
          ],
          a: 'About 6 × 10⁻⁵ against 7.5 × 10⁵: viscosity rules the bacterium, inertia rules the swimmer.'
        }
      },
      {
        h: 'Scaling laws: why size matters',
        p: [
          'Scale every length of an object by a factor <i>k</i> and keep its shape and material. Areas grow as <i>k</i>², and volumes and masses grow as <i>k</i>³. This is the square–cube law, and it explains a great deal of biology and engineering.',
          'The strength of a bone or a cable depends on its cross-sectional area, which grows as <i>k</i>², but the weight it carries grows as <i>k</i>³. So the stress grows as <i>k</i>: giant animals need thicker legs for their size, and there is a largest possible size for a land animal.',
          'A falling animal reaches a terminal speed when air drag, about ρ<sub>air</sub><i>v</i>²<i>A</i>, balances its weight <i>mg</i>. Weight grows as <i>k</i>³ but area only as <i>k</i>², so <i>v</i>² grows as <i>k</i> and the terminal speed as √<i>k</i>. Worse, the energy to be absorbed per unit area of body on landing grows even faster. A mouse can fall down a mine shaft and walk away; a horse cannot.',
          'Jumping height is a surprise. The work a muscle can do is proportional to its volume, so it grows as <i>k</i>³, just like the weight. The height <i>h</i> = <i>W</i>/<i>mg</i> is therefore roughly the same for all sizes: a flea, a grasshopper and a human all jump a few tens of centimetres to a metre. Heat is another case: an animal makes heat in proportion to its volume but loses it through its surface, so small animals must burn food much faster for their mass. Measured metabolic rates rise as about <i>M</i><sup>3/4</sup>, Kleiber’s law, which lies between the surface rule <i>M</i><sup>2/3</sup> and the volume rule <i>M</i>.'
        ],
        f: 'area ∝ <i>k</i><sup>2</sup>,<span class="q2"></span> mass ∝ <i>k</i><sup>3</sup>,<span class="q2"></span> stress ∝ <i>k</i>,<span class="q2"></span> <i>v</i><sub>terminal</sub> ∝ √<span class="sq"><i>k</i></span>'
      },
      {
        h: 'Fermi estimates: getting the order of magnitude',
        p: [
          'Enrico Fermi was famous for estimating things that seemed impossible to know, from a few rough facts and a chain of simple steps. The trick is to break a big unknown into factors you can each guess to within a factor of two or three. The errors are as likely to be too big as too small, so they partly cancel, and the final answer is usually within a factor of a few of the truth.',
          'When you can only say a quantity lies between a lower and an upper bound, take their geometric mean, the square root of their product, rather than the ordinary average. Between 1 and 100 the best guess is 10, not 50.',
          'Always say what the answer is: an order of magnitude, the nearest power of ten. Then sanity-check it against something you know.'
        ],
        x: {
          q: 'Estimate the number of air molecules in a classroom 10 m long, 8 m wide and 3 m high, at 20 °C and atmospheric pressure.',
          s: [
            'The volume is 10 × 8 × 3 = 240 m³.',
            'From <i>pV</i> = <i>NkT</i>, the number per cubic metre is <i>p</i>/<i>kT</i> = 1.0 × 10⁵ ÷ (1.38 × 10⁻²³ × 293) = 2.47 × 10²⁵ m⁻³.',
            'Multiply by the volume: 2.47 × 10²⁵ × 240 = 5.9 × 10²⁷.'
          ],
          a: 'About 6 × 10²⁷ molecules, of order 10²⁸.'
        }
      }
    ],
    qs: [
      {
        q: 'The energy of a photon is <i>E</i> = <i>hf</i>. What are the dimensions of the Planck constant <i>h</i>?',
        o: ['M L² T⁻¹', 'M L² T⁻²', 'M L T⁻¹', 'M L² T⁻³'],
        a: 0,
        w: ['', 'That is energy itself; dividing by a frequency multiplies by a time.', 'That is momentum, which is missing a length.', 'That is power, energy divided by time; the Planck constant is energy multiplied by time.'],
        e: 'Energy is M L² T⁻² and frequency is T⁻¹, so <i>h</i> = <i>E</i>/<i>f</i> has dimensions M L² T⁻¹, the same as angular momentum.'
      },
      {
        q: 'A wave travels along a string with tension <i>T</i> and mass per unit length μ. Which expression has the dimensions of a speed?',
        o: ['√(<i>T</i>μ)', '<i>T</i>/μ', '√(<i>T</i>/μ)', '√(μ/<i>T</i>)'],
        a: 2,
        w: ['This has dimensions M L⁰ T⁻¹, which is not a speed.', 'This has dimensions L² T⁻², the square of a speed.', '', 'This is the reciprocal of a speed.'],
        e: '[<i>T</i>] = M L T⁻² and [μ] = M L⁻¹, so [<i>T</i>/μ] = L² T⁻². Its square root, L T⁻¹, is a speed.'
      },
      {
        q: 'An animal is scaled up so that every length doubles, with the same shape and the same bone material. By what factor does the stress in its leg bones change when it stands still?',
        o: ['1', '2', '4', '8'],
        a: 1,
        w: ['The weight and the bone area do not grow at the same rate.', '', 'That is how the bone area grows, not the stress.', 'That is how the weight grows; it is shared over a bigger area.'],
        e: 'The weight grows as 2³ = 8 and the bone cross-section as 2² = 4, so the stress, weight divided by area, doubles.'
      },
      {
        q: 'Which of these combinations of fluid density ρ, speed <i>v</i>, length <i>d</i> and viscosity η (unit Pa s) is dimensionless?',
        o: ['ρ<i>v</i>η/<i>d</i>', 'ρ<i>v</i><i>d</i>/η', 'η<i>v</i><i>d</i>/ρ', 'ρ<i>v</i>²<i>d</i>/η'],
        a: 1,
        w: ['This has dimensions M² L⁻⁴ T⁻², not zero powers.', '', 'This has dimensions L⁴ T⁻², not zero powers.', 'This is the Reynolds number times a speed, so it has the dimensions of a speed.'],
        e: '[η] = M L⁻¹ T⁻¹ and [ρ<i>v</i><i>d</i>] = M L⁻³ × L T⁻¹ × L = M L⁻¹ T⁻¹. They cancel, so ρ<i>v</i><i>d</i>/η, the Reynolds number, is a pure number.'
      }
    ]
  },
  lesson: {
    big: 'Before you solve a hard problem, you can often guess most of the answer from the units alone. Dimensional analysis checks every equation you write, finds formulas up to a number, and tells you how things change when you make them bigger or smaller. Together with bold estimation, it is the first tool every olympiad physicist reaches for.',
    sec: [
      {
        h: 'Base dimensions and homogeneity',
        p: [
          'Mechanics needs only three base dimensions: mass M, length L and time T. Every other quantity is a product of their powers. Acceleration is L T⁻², pressure, a force per area, is M L⁻¹ T⁻², and viscosity, measured in pascal seconds, is M L⁻¹ T⁻¹.',
          'Every correct equation is homogeneous: each term has the same dimensions. Check every answer this way before you go on. If you find a length added to a time, there is a slip somewhere, and the check costs only seconds.',
          'Functions such as sin, cos, exp and log need pure numbers inside them. In a decaying oscillation <i>x</i> = <i>A</i>e<sup>−<i>t</i>/τ</sup>cos ω<i>t</i>, the products <i>t</i>/τ and ω<i>t</i> must both be dimensionless, which tells you at once that τ is a time and ω is a rate.'
        ],
        eq: '[<i>a</i>] = L T<sup>−2</sup>,<span class="q2"></span> [<i>p</i>] = M L<sup>−1</sup> T<sup>−2</sup>,<span class="q2"></span> [η] = M L<sup>−1</sup> T<sup>−1</sup>,<span class="q2"></span> [<i>G</i>] = M<sup>−1</sup> L<sup>3</sup> T<sup>−2</sup>',
        box: '<b>Quick check.</b> Units and dimensions are not quite the same. A joule and a newton metre of torque have the same dimensions, M L² T⁻², but describe different things. Dimensions only test whether an equation could be right; they never prove it is.'
      },
      {
        h: 'The method of dimensions',
        p: [
          'To find a formula, list every quantity the answer could depend on. Write the answer as a constant times a product of their powers. Match the powers of M, L and T on both sides and solve the equations.',
          'The hardest step is the list. Leave out something that matters and you will get nonsense or no solution. Put in something that does not matter and its power usually comes out as zero, which is itself useful: the pendulum’s period does not depend on the mass of the bob, because nothing else in the list contains mass to cancel it.',
          'With three base dimensions you can find at most three powers. If there are more quantities than that, you need the idea of dimensionless groups in the next section.'
        ],
        warn: 'Dimensions never give the number in front. The pendulum’s 2π, the ½ in kinetic energy and the 4π² in Kepler’s law all need real physics. In olympiad problems the constant is often close to 1, but it can be as big as 10 or as small as 0.1.'
      },
      {
        h: 'Dimensionless groups',
        p: [
          'With <i>n</i> variables and <i>k</i> base dimensions you can form <i>n</i> − <i>k</i> independent dimensionless groups, and any true law can be written as a relation between them. This is Buckingham’s pi theorem. It turns a function of five variables into a function of one, which can be measured in a single experiment.',
          'The Reynolds number, Re = ρ<i>v</i><i>d</i>/η, is the most famous group. It is roughly the ratio of the inertial force, ρ<i>v</i>²<i>d</i>², to the viscous force, η<i>v</i><i>d</i>. Water flowing past a swimmer has Re of about a million, and the flow is turbulent; a bacterium swims at Re of about 10⁻⁴, where there is no coasting at all.',
          'At high Re, drag does not depend on viscosity, so <i>F</i> ∝ ρ<i>v</i>²<i>d</i>². At low Re, it does not depend on density, so <i>F</i> ∝ η<i>v</i><i>d</i>. The full theory for a slow sphere of radius <i>r</i> gives Stokes’ law, <i>F</i> = 6πη<i>r</i><i>v</i>.'
        ],
        eq: 'Re = <span class="fr"><span>ρ<i>v</i><i>d</i></span><span>η</span></span>,<span class="q2"></span> high Re: <i>F</i> ≈ ½<i>C</i><sub>D</sub>ρ<i>A</i><i>v</i><sup>2</sup>,<span class="q2"></span> low Re: <i>F</i> = 6πη<i>r</i><i>v</i>'
      },
      {
        h: 'Natural units: the Planck scale',
        p: [
          'If the fundamental constants of nature can be combined into a length, that length is a scale that nature itself cares about. From ħ, <i>G</i> and <i>c</i> you can make exactly one length, one time and one mass. The Planck length is 1.6 × 10⁻³⁵ m, the Planck time is 5.4 × 10⁻⁴⁴ s and the Planck mass is 2.2 × 10⁻⁸ kg, about the mass of a small grain of sand.',
          'At these scales a particle’s quantum wavelength becomes as small as its own gravitational horizon, so quantum effects and gravity both matter, and neither general relativity nor quantum mechanics alone can be trusted.'
        ],
        eq: '<i>l</i><sub>P</sub> = √<span class="sq">ħ<i>G</i>/<i>c</i><sup>3</sup></span> = 1.6 × 10<sup>−35</sup> m,<span class="q2"></span> <i>t</i><sub>P</sub> = <i>l</i><sub>P</sub>/<i>c</i> = 5.4 × 10<sup>−44</sup> s'
      },
      {
        h: 'Scaling with size',
        p: [
          'If every length grows by a factor <i>k</i>, areas grow by <i>k</i>² and volumes by <i>k</i>³. Any quantity that is a ratio of a volume effect to an area effect therefore changes as <i>k</i>. The stress in a bone, the terminal speed squared of a falling body, and the time a body takes to cool all scale this way.',
          'Some quantities do not change at all. The height of a jump is muscle work, which scales as volume, divided by weight, which also scales as volume, so it is roughly the same for animals of every size. A bigger animal jumps no higher; it just jumps further in units of its own body length.',
          'A pendulum or a walking leg swings in a time proportional to √(<i>l</i>/<i>g</i>), so a natural walking speed scales as √(<i>gl</i>). A child with legs a quarter of an adult’s length walks naturally at about half the adult’s speed.'
        ],
        box: '<b>Froude number.</b> The dimensionless group <i>v</i>²/<i>gl</i> decides when walking turns into running. Humans, horses and dinosaur trackways all show the change at about the same value, close to 0.5.'
      },
      {
        h: 'Fermi estimates',
        p: [
          'An estimate is a calculation with honest rough inputs. Write down a chain of factors, give each a round value you can defend, and multiply. Keep one significant figure and the power of ten.',
          'Use quantities you know well as anchors: the density of water, atmospheric pressure of 10⁵ Pa, the radius of the Earth of 6.4 × 10⁶ m, a human power output of about 100 W, the number of seconds in a year, about π × 10⁷.',
          'Combine the estimate with dimensional analysis and you can say a lot about a problem before solving it. Olympiad papers often include a short estimation question for exactly this reason.'
        ]
      }
    ],
    derive: [
      { say: 'Suppose a fast object moves through a fluid, quickly enough that viscosity does not matter. The drag force can then depend only on the density of the fluid, the speed and the size of the object.', eq: '<i>F</i> = <i>C</i> ρ<sup><i>a</i></sup> <i>v</i><sup><i>b</i></sup> <i>d</i><sup><i>c</i></sup>' },
      { say: 'Write in the dimensions of each side.', eq: 'M L T<sup>−2</sup> = (M L<sup>−3</sup>)<sup><i>a</i></sup> (L T<sup>−1</sup>)<sup><i>b</i></sup> L<sup><i>c</i></sup>' },
      { say: 'Match the powers of mass, then time, then length.', eq: 'M: 1 = <i>a</i>,<span class="q1"></span> T: −2 = −<i>b</i>,<span class="q1"></span> L: 1 = −3<i>a</i> + <i>b</i> + <i>c</i>', why: 'Mass appears only in the density, and time only in the speed, so those two powers come straight out.' },
      { say: 'Solve: the density appears once, the speed squared and the size squared.', eq: '<i>a</i> = 1,<span class="q1"></span> <i>b</i> = 2,<span class="q1"></span> <i>c</i> = 2<span class="q1"></span>⇒<span class="q1"></span> <i>F</i> = <i>C</i>ρ<i>v</i><sup>2</sup><i>d</i><sup>2</sup>', why: 'This is the familiar quadratic drag. Doubling your speed on a bicycle quadruples the drag and needs eight times the power.' },
      { say: 'Now let viscosity in as well. Five variables and three dimensions leave two dimensionless groups, so the drag is ρ<i>v</i>²<i>d</i>² times a function of the Reynolds number.', eq: '<i>F</i> = ρ<i>v</i><sup>2</sup><i>d</i><sup>2</sup> φ(Re),<span class="q2"></span> Re = ρ<i>v</i><i>d</i>/η' },
      { say: 'At very low Reynolds number the density must drop out, because inertia no longer matters. The only way for ρ to cancel is for φ to be proportional to 1 over Re.', eq: '<i>F</i> ∝ ρ<i>v</i><sup>2</sup><i>d</i><sup>2</sup> × <span class="fr"><span>η</span><span>ρ<i>v</i><i>d</i></span></span> = η<i>v</i><i>d</i>', why: 'This is the form of Stokes’ law. Dimensional analysis found both limits of the drag force without solving any fluid flow.' }
    ],
    keys: [
      'Every term in a correct equation has the same dimensions, and the arguments of sin, cos, exp and log are pure numbers.',
      'To find a formula, write the answer as a constant times powers of the quantities it depends on, and match the powers of M, L and T. The constant itself cannot be found this way.',
      'With <i>n</i> variables and <i>k</i> base dimensions there are <i>n</i> − <i>k</i> dimensionless groups; the Reynolds number <span class="m">Re = ρ<i>v</i><i>d</i>/η</span> decides whether drag goes as <i>v</i>² or as <i>v</i>.',
      'Scaling every length by <i>k</i> scales areas by <i>k</i>² and masses by <i>k</i>³: stress grows as <i>k</i>, terminal speed as √<i>k</i>, and jump height hardly changes.',
      'A Fermi estimate breaks a big unknown into factors you can guess; give the answer as a power of ten and sanity-check it.'
    ],
    worked: [
      {
        q: 'A small drop of liquid wobbles about its spherical shape, held together by surface tension γ (unit N/m). Its frequency can depend only on γ, the density ρ and the radius <i>r</i>. (a) Find how the frequency depends on these. (b) The full theory gives <i>f</i> = (1/2π)√(8γ/ρ<i>r</i>³). Find <i>f</i> for a water drop of radius 2.0 mm, with γ = 0.072 N/m and ρ = 1000 kg/m³. (c) By what factor does <i>f</i> change if the radius doubles?',
        steps: [
          'The dimensions are [γ] = M T⁻², [ρ] = M L⁻³ and [<i>r</i>] = L. Write <i>f</i> = <i>C</i>γ<sup><i>a</i></sup>ρ<sup><i>b</i></sup><i>r</i><sup><i>c</i></sup>.',
          'Time: −1 = −2<i>a</i>, so <i>a</i> = ½. Mass: 0 = <i>a</i> + <i>b</i>, so <i>b</i> = −½. Length: 0 = −3<i>b</i> + <i>c</i>, so <i>c</i> = −3/2. Therefore <i>f</i> = <i>C</i>√(γ/ρ<i>r</i>³).',
          'For the drop, 8γ/ρ<i>r</i>³ = 8 × 0.072 ÷ (1000 × 8.0 × 10⁻⁹) = 7.2 × 10⁴ s⁻². Its square root is 268 rad/s, and dividing by 2π gives 42.7 Hz.',
          'Since <i>f</i> ∝ <i>r</i><sup>−3/2</sup>, doubling the radius divides the frequency by 2<sup>3/2</sup> = 2.83.'
        ],
        ans: '(a) <i>f</i> ∝ √(γ/ρ<i>r</i>³); (b) 42.7 Hz; (c) it falls by a factor of 2.83.'
      },
      {
        q: 'In shallow water, where the wavelength is much longer than the depth <i>h</i>, the wave speed depends only on <i>g</i> and <i>h</i>. A tsunami crosses an ocean 4000 m deep. Taking the constant as 1, find its speed and the time it takes to cross 6000 km of ocean.',
        steps: [
          'The only combination of <i>g</i> (L T⁻²) and <i>h</i> (L) with the dimensions of a speed is √(<i>gh</i>), so <i>v</i> = √(<i>gh</i>).',
          '<i>v</i> = √(9.81 × 4000) = 198 m/s, which is about 713 km per hour, the speed of a jet airliner.',
          'The time is 6.0 × 10⁶ ÷ 198 = 3.03 × 10⁴ s, which is 8.4 hours.'
        ],
        ans: '198 m/s; about 8.4 hours.'
      },
      {
        q: 'Estimate the mass of the Earth’s atmosphere and the number of molecules in it. Atmospheric pressure is 1.01 × 10⁵ Pa, the Earth’s radius is 6.37 × 10⁶ m, and air has a molar mass of 0.029 kg/mol.',
        steps: [
          'Atmospheric pressure is the weight of the air above each square metre, so the total weight is the pressure times the Earth’s surface area: <i>Mg</i> = <i>p</i> × 4π<i>R</i>².',
          '4π<i>R</i>² = 4π × (6.37 × 10⁶)² = 5.10 × 10¹⁴ m², so <i>M</i> = 1.01 × 10⁵ × 5.10 × 10¹⁴ ÷ 9.81 = 5.25 × 10¹⁸ kg.',
          'The number of moles is 5.25 × 10¹⁸ ÷ 0.029 = 1.81 × 10²⁰, and multiplying by the Avogadro constant gives 1.09 × 10⁴⁴ molecules.'
        ],
        ans: 'About 5 × 10¹⁸ kg and 10⁴⁴ molecules.'
      }
    ],
    mistakes: [
      ['Thinking that an equation with matching dimensions must be correct.', 'Dimensions can only rule an equation out. A missing factor of 2 or π, or a wrong sign, passes the test.'],
      ['Treating radians, or numbers like 2π, as if they carried dimensions.', 'Angles in radians are pure numbers. Dimensional analysis can never find a numerical constant, so do not try.'],
      ['Leaving out a quantity the answer depends on, or including mass in a problem where only weight matters.', 'Think about the physics before listing variables. If gravity drives the motion, include <i>g</i>; if inertia matters, include a mass or a density.'],
      ['Assuming everything scales in proportion when an object is made bigger.', 'Separate area effects (<i>k</i>²) from volume effects (<i>k</i>³). Strength, drag and heat loss go with area; weight, muscle work and heat production go with volume.'],
      ['Taking the ordinary average of two rough bounds in an estimate.', 'Use the geometric mean: between 10 and 1000, the best guess is 100, not 500.']
    ],
    exam: [
      {
        q: 'A planet of uniform density ρ spins about its axis. If it spins too fast, material at its equator flies off. (a) Use dimensional analysis to show that the shortest possible rotation period depends on <i>G</i> and ρ only as (<i>G</i>ρ)<sup>−1/2</sup>. (b) By balancing gravity and the centripetal force at the equator, find the constant. (c) Find the shortest period for a planet with the Earth’s mean density, 5510 kg/m³. (d) A pulsar spins 716 times per second. Find the least density it could have.',
        m: 10,
        sol: [
          '(a) [<i>G</i>] = M⁻¹ L³ T⁻² and [ρ] = M L⁻³, so [<i>G</i>ρ] = T⁻². The only time that can be made is <i>T</i> = <i>C</i>(<i>G</i>ρ)<sup>−1/2</sup>. The radius cannot appear, because nothing else contains length to cancel it.',
          '(b) At the equator, gravity must at least supply the centripetal force: <i>GM</i>/<i>R</i>² ≥ ω²<i>R</i>, with <i>M</i> = (4/3)π<i>R</i>³ρ.',
          'This gives ω² ≤ (4/3)π<i>G</i>ρ. Since <i>T</i> = 2π/ω, the shortest period is <i>T</i> = 2π/√((4/3)π<i>G</i>ρ) = √(3π/<i>G</i>ρ). The radius has indeed cancelled, and the constant is √(3π) = 3.07.',
          '(c) <i>T</i> = √(3π ÷ (6.67 × 10⁻¹¹ × 5510)) = 5.06 × 10³ s, about 1.4 hours. The Earth spins about seventeen times more slowly than this, so it is in no danger.',
          '(d) The period is 1/716 = 1.40 × 10⁻³ s. Rearranging, ρ ≥ 3π/(<i>G</i><i>T</i>²) = 3π ÷ (6.67 × 10⁻¹¹ × (1.40 × 10⁻³)²) = 7.2 × 10¹⁶ kg/m³.',
          'That is far denser than any ordinary matter, close to the density of an atomic nucleus. Arguments like this are how astronomers knew pulsars must be neutron stars.'
        ]
      },
      {
        q: 'Water droplets fall through air (density 1.2 kg/m³, viscosity 1.8 × 10⁻⁵ Pa s). (a) A cloud droplet of radius 10 μm falls slowly enough for Stokes’ law, <i>F</i> = 6πη<i>r</i><i>v</i>, to hold. Find its terminal speed and check its Reynolds number, using the diameter. (b) A raindrop of radius 2.0 mm feels quadratic drag, <i>F</i> = ½<i>C</i>ρ<sub>air</sub>π<i>r</i>²<i>v</i>² with <i>C</i> = 0.50. Find its terminal speed and Reynolds number. (c) Explain why the two drops need different drag laws.',
        m: 9,
        sol: [
          '(a) At terminal speed the weight balances the drag (buoyancy in air is negligible): (4/3)π<i>r</i>³ρ<sub>w</sub><i>g</i> = 6πη<i>r</i><i>v</i>, so <i>v</i> = 2<i>r</i>²ρ<sub>w</sub><i>g</i>/9η.',
          '<i>v</i> = 2 × (1.0 × 10⁻⁵)² × 1000 × 9.81 ÷ (9 × 1.8 × 10⁻⁵) = 0.0121 m/s, about a centimetre per second. This is why clouds seem to float.',
          'Re = ρ<sub>air</sub><i>v</i><i>d</i>/η = 1.2 × 0.0121 × 2.0 × 10⁻⁵ ÷ 1.8 × 10⁻⁵ = 0.016, much less than 1, so Stokes’ law was the right choice.',
          '(b) (4/3)π<i>r</i>³ρ<sub>w</sub><i>g</i> = ½<i>C</i>ρ<sub>air</sub>π<i>r</i>²<i>v</i>², so <i>v</i>² = 8<i>r</i>ρ<sub>w</sub><i>g</i>/(3<i>C</i>ρ<sub>air</sub>) = 8 × 0.0020 × 1000 × 9.81 ÷ (3 × 0.50 × 1.2) = 87.2 m² s⁻².',
          '<i>v</i> = 9.34 m/s, and Re = 1.2 × 9.34 × 0.0040 ÷ 1.8 × 10⁻⁵ = 2.5 × 10³, much greater than 1.',
          '(c) The Reynolds number compares inertial and viscous effects. For the tiny slow droplet viscosity dominates and the drag is proportional to <i>v</i>; for the big fast raindrop inertia dominates and the drag is proportional to <i>v</i>². The size changes by a factor of 200 but the Reynolds number by over 10⁵.'
        ]
      }
    ]
  },
  bank: [
    { t: 'mc', d: 1, q: 'What are the dimensions of power?', o: ['M L² T⁻²', 'M L² T⁻³', 'M L T⁻³', 'M L² T⁻¹'], k: 1, w: 'Power is energy per unit time. Energy is M L² T⁻², so power is M L² T⁻³.' },
    { t: 'mc', d: 2, q: 'The period <i>T</i> of a circular orbit depends only on the radius <i>r</i>, the central mass <i>M</i> and the constant <i>G</i>. How does <i>T</i> depend on <i>r</i>?', o: ['<i>T</i> ∝ <i>r</i>', '<i>T</i> ∝ <i>r</i><sup>3/2</sup>', '<i>T</i> ∝ <i>r</i><sup>2/3</sup>', '<i>T</i> ∝ <i>r</i><sup>1/2</sup>'], k: 1, w: '[<i>GM</i>] = L³ T⁻², so the only time that can be made is √(<i>r</i>³/<i>GM</i>), giving <i>T</i> ∝ <i>r</i><sup>3/2</sup>: Kepler’s third law.' },
    { t: 'mc', d: 2, q: 'Which combination of ħ, <i>G</i> and <i>c</i> has the dimensions of a mass?', o: ['√(ħ<i>G</i>/<i>c</i>)', '√(ħ<i>c</i>/<i>G</i>)', 'ħ<i>c</i>/<i>G</i>', '√(<i>G</i><i>c</i>/ħ)'], k: 1, w: '[ħ<i>c</i>] = M L³ T⁻² and [<i>G</i>] = M⁻¹ L³ T⁻², so ħ<i>c</i>/<i>G</i> = M². Its square root, the Planck mass, is about 2.2 × 10⁻⁸ kg.' },
    { t: 'mc', d: 3, q: 'A warm-blooded animal is scaled up by a factor of 3 in every length. If its heat production is proportional to its mass and its heat loss to its surface area, by what factor does the ratio of heat produced to heat lost change?', o: ['1', '3', '9', '27'], k: 1, w: 'Heat produced grows as 3³ = 27 and heat lost as 3² = 9, so the ratio grows by 3. Large animals keep warm easily; small ones must eat a lot for their size.' },
    {
      t: 'sq', d: 1,
      q: 'The speed of sound <i>v</i> in a gas depends only on the gas pressure <i>p</i> and density ρ.',
      p: [
        { q: 'Use dimensions to find the form of the relation between <i>v</i>, <i>p</i> and ρ.', m: 2, ms: ['M1 [p] = M L⁻¹ T⁻² and [ρ] = M L⁻³, so p/ρ has dimensions L² T⁻²', 'A1 v = C√(p/ρ), where C is a dimensionless constant'] },
        { q: 'The constant is √1.4 for air. Find the speed of sound in air at pressure 1.01 × 10⁵ Pa and density 1.20 kg/m³.', m: 2, ms: ['M1 v = √(1.4 × 1.01 × 10⁵ ÷ 1.20)', 'A1 v = 343 m/s'], n: [343.27], u: 'm/s' }
      ]
    },
    {
      t: 'sq', d: 2,
      q: 'At motorway speeds the drag on a car is proportional to ρ<i>v</i>²<i>A</i>. A car needs 8.0 kW to overcome drag at a steady 20 m/s.',
      p: [
        { q: 'Find the power needed to overcome drag at 30 m/s.', m: 2, ms: ['M1 P = Fv ∝ v³, so P = 8.0 kW × (30/20)³', 'A1 P = 27 kW'], n: [27000], u: 'W' },
        { q: 'Explain why the power depends on the cube of the speed even though the force depends on its square.', m: 2, ms: ['B1 the drag force is proportional to the speed squared', 'B1 power is force times speed, which adds one more power of speed'] }
      ]
    },
    {
      t: 'sq', d: 2,
      q: 'Dimensional analysis gives <i>T</i>² = <i>C</i><i>r</i>³/<i>GM</i> for a circular orbit, and a full treatment gives <i>C</i> = 4π². The Earth has mass 5.97 × 10²⁴ kg and turns once in 86 164 s.',
      p: [
        { q: 'Find the radius of a geostationary orbit, measured from the centre of the Earth.', m: 3, ms: ['C1 r³ = GMT²/4π²', 'M1 r³ = 6.67 × 10⁻¹¹ × 5.97 × 10²⁴ × 86164² ÷ 4π²', 'A1 r = 4.22 × 10⁷ m'], n: [4.215e7], u: 'm' }
      ]
    },
    {
      t: 'sq', d: 2,
      q: 'Blood (density 1060 kg/m³, viscosity 3.5 × 10⁻³ Pa s) flows through the aorta, of diameter 25 mm, at a mean speed of 0.30 m/s.',
      p: [
        { q: 'Calculate the Reynolds number of the flow.', m: 2, ms: ['M1 Re = ρvd/η = 1060 × 0.30 × 0.025 ÷ 3.5 × 10⁻³', 'A1 Re = 2.3 × 10³'], n: [2271.4], u: '' },
        { q: 'Explain what the Reynolds number tells you about a flow.', m: 2, ms: ['B1 it is the ratio of inertial forces to viscous forces in the flow', 'B1 a large value means the flow tends to be turbulent and a small value means smooth viscous flow'] }
      ]
    },
    {
      t: 'sq', d: 3,
      q: 'A 60 kg person crouches and jumps straight up. Their legs push with an average force of 1500 N while the body rises 0.40 m before the feet leave the ground.',
      p: [
        { q: 'Find how high the centre of mass rises after the feet leave the ground.', m: 3, ms: ['M1 kinetic energy at take-off = 1500 × 0.40 − 60 × 9.81 × 0.40 = 365 J', 'M1 height = kinetic energy ÷ mg', 'A1 h = 0.62 m'], n: [0.61937], u: 'm' },
        { q: 'Explain why an animal of the same shape but one hundredth of the size could, ignoring air resistance, jump to about the same height.', m: 3, ms: ['B1 muscle force is proportional to cross-sectional area, so it scales as the length squared', 'B1 the distance the legs push through scales as the length, so the work done scales as the length cubed', 'B1 the weight also scales as the length cubed, so the height, work divided by weight, stays the same'] }
      ]
    },
    {
      t: 'sq', d: 3,
      q: 'The Planck length combines the reduced Planck constant ħ = 1.055 × 10⁻³⁴ J s, <i>G</i> = 6.67 × 10⁻¹¹ m³ kg⁻¹ s⁻² and <i>c</i> = 3.00 × 10⁸ m/s.',
      p: [
        { q: 'Show that ħ<i>G</i>/<i>c</i>³ has the dimensions of an area.', m: 2, ms: ['M1 [ħG] = M L² T⁻¹ × M⁻¹ L³ T⁻² = L⁵ T⁻³', 'A1 dividing by [c³] = L³ T⁻³ leaves L²'] },
        { q: 'Calculate the Planck length.', m: 1, ms: ['A1 l = √(ħG/c³) = 1.61 × 10⁻³⁵ m'], n: [1.6145e-35], u: 'm' }
      ]
    },
    {
      t: 'sq', d: 2,
      q: 'The period of a simple pendulum might depend on the mass <i>m</i> of the bob, its length <i>l</i> and the gravitational field strength <i>g</i>.',
      p: [
        { q: 'Explain, using dimensions, why the period cannot depend on the mass of the bob.', m: 2, ms: ['B1 mass is the only quantity in the list that has the dimension of mass', 'B1 so nothing can cancel it, and its power must be zero'] },
        { q: 'With the constant equal to 2π, find the period of a pendulum 2.5 m long.', m: 1, ms: ['A1 T = 2π√(2.5 ÷ 9.81) = 3.17 s'], n: [3.1719], u: 's' }
      ]
    },
    {
      t: 'sq', d: 3,
      q: 'The basal metabolic rate of mammals rises roughly as the three-quarter power of body mass. A 70 kg human has a basal metabolic rate of about 80 W.',
      p: [
        { q: 'Estimate the basal metabolic rate of a 25 g mouse.', m: 2, ms: ['M1 P = 80 × (0.025 ÷ 70)^0.75', 'A1 P = 0.21 W'], n: [0.20784], u: 'W' },
        { q: 'Find how many times greater the mouse’s metabolic rate per kilogram is than the human’s.', m: 2, ms: ['M1 power per kilogram ∝ M^(−1/4), so the ratio is (70 ÷ 0.025)^0.25', 'A1 ratio = 7.3'], n: [7.2743], u: '' },
        { q: 'Explain why a simple surface-area argument predicts a power of two thirds instead.', m: 2, ms: ['B1 in a steady state the heat made equals the heat lost through the skin, which is proportional to surface area', 'B1 surface area scales as length squared and mass as length cubed, so area is proportional to mass to the power two thirds'] }
      ]
    }
  ]
};
