/* Olympiad: fluids (original questions). */
const M = (s) => '<span class="m">' + s + '</span>';
const FR = (a, b) => '<span class="fr"><span>' + a + '</span><span>' + b + '</span></span>';
const SQ = (s) => '√<span class="sq">' + s + '</span>';
const UP = (s) => '<span class="up">' + s + '</span>';
const Q2 = '<span class="q2"></span>';

module.exports = {
  index: { s: 'M', t: 'Fluids', d: 'Pressure in accelerating and spinning liquids, buoyancy and stability, Bernoulli and jets, surface tension and viscous drag.' },
  data: {
    ideas: [
      {
        h: 'Liquids in accelerating containers',
        p: [
          'In a container that accelerates at a, it is easiest to work in the container’s own frame. There, every bit of liquid feels its real weight plus a fictitious force −ma, so the liquid behaves as if gravity were g_eff = g − a, a vector sum.',
          'A liquid at rest always has its free surface at right angles to the gravity it feels. For a horizontal acceleration a, the surface therefore tilts at an angle with tan θ = a/g, rising at the back. Pressure still rises with depth, at the rate ρg_eff measured along g_eff.'
        ],
        f: UP('tan') + 'θ = ' + FR('<i>a</i>', '<i>g</i>') + ',' + Q2 + '<b><i>g</i></b><sub>eff</sub> = <b><i>g</i></b> − <b><i>a</i></b>',
        x: {
          q: 'A tank 2.0 m long, partly filled with water, accelerates horizontally at 2.5 m/s². At what angle is the surface, and how much higher is the water at the back than at the front?',
          s: [
            'tan θ = a/g = 2.5 ÷ 9.81 = 0.255, so θ = 14.3°.',
            'Across the 2.0 m length the surface rises by 2.0 × tan θ = 2.0 × 0.255 = 0.51 m.',
            'The water piles up at the back, as a passenger is pressed back into their seat.'
          ],
          a: '14.3°; the back is 0.51 m higher'
        }
      },
      {
        h: 'The rotating bucket: a parabolic surface',
        p: [
          'Spin a bucket of water about its vertical axis at angular speed ω and wait until the water turns with it. In the rotating frame each bit of water at radius r feels an outward centrifugal acceleration ω²r as well as g.',
          'The surface is at right angles to this effective gravity, so its slope is dz/dr = ω²r/g. Integrating gives a paraboloid: z = ω²r²/2g above the lowest point. Because the volume of water is fixed, the centre drops below the original level by exactly as much as the edge rises above it.'
        ],
        f: '<i>z</i>(<i>r</i>) = ' + FR('ω<sup>2</sup><i>r</i><sup>2</sup>', '2<i>g</i>'),
        x: {
          q: 'A cylindrical bucket of radius 0.15 m spins at 2.0 revolutions per second. How much higher is the water at the wall than at the centre, and how far has the centre dropped?',
          s: [
            'ω = 2π × 2.0 = 12.6 rad/s.',
            'The height difference is ω²R²/2g = 12.6² × 0.15² ÷ 19.62 = 0.181 m.',
            'The paraboloid holds half the volume of the cylinder around it, so the centre drops by half of this, 0.091 m, and the wall rises by 0.091 m.'
          ],
          a: '0.181 m higher at the wall; the centre drops 0.091 m'
        }
      },
      {
        h: 'Buoyancy and whether a floating body is stable',
        p: [
          'Archimedes’ principle follows from pressure rising with depth: the fluid pushes up on the bottom of a body harder than it pushes down on the top, and the difference equals the weight of fluid displaced. A floating body displaces its own weight of fluid.',
          'Floating is not enough; the body must also float the right way up. The buoyant force acts at the centre of the displaced fluid, the centre of buoyancy. When the body tilts, this point moves sideways. If the new line of the buoyant force crosses the centre line above the centre of mass, at a point called the metacentre, the torque turns the body back: it is stable. Wide, low bodies are stable; tall, thin ones roll over.'
        ],
        f: '<i>F</i><sub>B</sub> = ρ<sub>fluid</sub><i>V</i><sub>sub</sub><i>g</i>,' + Q2 + '<i>BM</i> = ' + FR('<i>I</i><sub>waterline</sub>', '<i>V</i><sub>sub</sub>'),
        x: {
          q: 'A wooden cube of density 800 kg/m³ floats at the boundary between water (1000 kg/m³) and a deep layer of oil (700 kg/m³) on top of it, completely covered by the oil. What fraction of the cube is in the water?',
          s: [
            'Let x be the fraction in the water. The cube is fully submerged, part in oil and part in water.',
            'The buoyant force equals the weight: 1000x + 700(1 − x) = 800, per unit volume of the cube times g.',
            'So 300x = 100, and x = 1/3.'
          ],
          a: 'One third of the cube is in the water'
        }
      },
      {
        h: 'Bernoulli, Torricelli and how far a jet reaches',
        p: [
          'For steady flow of an incompressible liquid without friction, two laws hold along a streamline. Continuity: the volume flow rate Av is the same everywhere, so the liquid speeds up where the pipe narrows. Bernoulli: p + ½ρv² + ρgh is constant, which is conservation of energy per unit volume.',
          'Apply Bernoulli between the open surface of a wide tank and a small hole a depth h below it. Both are at atmospheric pressure, and the surface barely moves, so the jet leaves at v = √(2gh), the speed of a stone dropped from the surface. This is Torricelli’s law. If the hole is a height y above the ground, the jet lands a distance 2√(hy) away.'
        ],
        f: '<i>p</i> + ' + FR('1', '2') + 'ρ<i>v</i><sup>2</sup> + ρ<i>g</i><i>h</i> = constant,' + Q2 + '<i>v</i> = ' + SQ('2<i>g</i><i>h</i>') + ',' + Q2 + '<i>x</i> = 2' + SQ('<i>h</i><i>y</i>'),
        x: {
          q: 'A tank stands on the ground with water 1.60 m deep. A small hole is made 0.40 m below the surface. Find the speed of the jet and where it lands. Where should the hole be to send the jet furthest?',
          s: [
            'v = √(2 × 9.81 × 0.40) = 2.80 m/s.',
            'The hole is y = 1.20 m above the ground, so the range is 2√(0.40 × 1.20) = 1.39 m.',
            'The range 2√(h(H − h)) is largest when h = H/2, half way down. Then the range equals the depth H, 1.60 m.'
          ],
          a: '2.80 m/s, landing 1.39 m away; a hole half way down gives 1.60 m'
        }
      },
      {
        h: 'Surface tension: drops, bubbles and capillary rise',
        p: [
          'A liquid surface behaves like a stretched skin with tension γ, a force per unit length or an energy per unit area. A curved surface therefore pushes inwards, and the pressure inside a drop of radius r is higher than outside by 2γ/r. A soap bubble has two surfaces, inside and outside, so its excess pressure is 4γ/r.',
          'In a narrow tube the liquid meets the glass at a contact angle θ. The surface tension around the rim pulls up with a force 2πrγ cos θ, which holds up a column of weight πr²hρg. So the liquid rises to h = 2γ cos θ/(ρgr): the narrower the tube, the higher. Mercury, with θ above 90°, is pushed down instead.'
        ],
        f: 'Δ<i>p</i><sub>drop</sub> = ' + FR('2γ', '<i>r</i>') + ',' + Q2 + 'Δ<i>p</i><sub>bubble</sub> = ' + FR('4γ', '<i>r</i>') + ',' + Q2 + '<i>h</i> = ' + FR('2γ ' + UP('cos') + 'θ', 'ρ<i>g</i><i>r</i>'),
        x: {
          q: 'How high does water (γ = 0.072 N/m, contact angle zero) rise in a clean glass tube of radius 0.25 mm? What is the excess pressure inside a soap bubble of radius 2.0 cm, with γ = 0.025 N/m?',
          s: [
            'h = 2γ/(ρgr) = 2 × 0.072 ÷ (1000 × 9.81 × 0.25 × 10⁻³) = 0.0587 m, almost 6 cm.',
            'The bubble has two surfaces: Δp = 4γ/r = 4 × 0.025 ÷ 0.020 = 5.0 Pa.',
            'That is tiny compared with atmospheric pressure, which is why bubbles are so easy to blow.'
          ],
          a: '5.87 cm; 5.0 Pa'
        }
      },
      {
        h: 'Viscosity, Stokes’ law and terminal velocity',
        p: [
          'Viscosity η measures how strongly a fluid resists layers sliding past each other. A small sphere moving slowly through a fluid feels a drag force 6πηrv, which is Stokes’ law. It holds when the Reynolds number ρvd/η is much less than 1, so the flow is smooth and slow.',
          'A small sphere falling through a fluid speeds up until drag plus buoyancy balance its weight. Setting 6πηrv equal to (4/3)πr³(ρ_s − ρ_f)g gives the terminal velocity, which grows as r². That is why fog droplets hang in the air while raindrops fall.'
        ],
        f: '<i>F</i> = 6πη<i>r</i><i>v</i>,' + Q2 + '<i>v</i><sub>t</sub> = ' + FR('2<i>r</i><sup>2</sup>(ρ<sub>s</sub> − ρ<sub>f</sub>)<i>g</i>', '9η'),
        x: {
          q: 'A steel ball bearing (density 7800 kg/m³) of radius 1.0 mm falls through glycerol (density 1260 kg/m³, viscosity 1.40 Pa s). Find its terminal velocity, and check that Stokes’ law applies.',
          s: [
            'v = 2 × (1.0 × 10⁻³)² × (7800 − 1260) × 9.81 ÷ (9 × 1.40) = 0.0102 m/s, about 1 cm per second.',
            'Reynolds number: ρ_f v d/η = 1260 × 0.0102 × 0.0020 ÷ 1.40 = 0.018.',
            'This is much less than 1, so the flow is smooth and Stokes’ law is a good model.'
          ],
          a: '1.02 cm/s; Reynolds number 0.018'
        }
      }
    ],
    qs: [
      {
        q: 'A helium balloon floats on a string inside a closed car. The car accelerates forwards. Which way does the balloon move?',
        o: ['Backwards, like the passengers', 'Forwards, in the direction of the acceleration', 'It stays exactly where it is', 'Straight up'],
        a: 1,
        w: ['Dense objects lean backwards; a balloon is less dense than the air around it.', '', 'The air inside the car is pushed to the back, so the pressure there rises and pushes the balloon.', 'Its string stays taut at an angle; it does not simply rise.'],
        e: 'The air behaves as if gravity were g_eff = g − a, which points backwards and down. A buoyant body moves against g_eff, so the balloon tilts forwards, exactly as it rises against ordinary gravity.'
      },
      {
        q: 'A water drop and a soap bubble have the same radius and the same surface tension. The excess pressure inside the bubble is',
        o: ['the same as inside the drop', 'half that inside the drop', 'twice that inside the drop', 'four times that inside the drop'],
        a: 2,
        w: ['The bubble’s film has two surfaces, not one.', 'Having two surfaces raises the pressure, it does not lower it.', '', 'Each surface contributes 2γ/r, so the total is 4γ/r, only twice 2γ/r.'],
        e: 'A drop has one surface, giving 2γ/r. A soap film has an inner and an outer surface, giving 4γ/r.'
      },
      {
        q: 'A tall tank stands on the ground, filled with water to a depth H. Where should a small hole be made to send the jet furthest along the ground?',
        o: ['Near the bottom, where the jet is fastest', 'Near the top, where the jet falls furthest', 'Half way down, and the jet then lands a distance H away', 'A quarter of the way down'],
        a: 2,
        w: ['Near the bottom the jet is fast but has almost no time to fall, so it lands close.', 'Near the top the jet has plenty of time to fall but leaves very slowly.', '', 'The range 2√(h(H − h)) is symmetric about h = H/2, so a quarter of the way is not best.'],
        e: 'The speed is √(2gh) and the fall time is √(2(H − h)/g), so the range is 2√(h(H − h)). This is largest at h = H/2, where it equals H.'
      },
      {
        q: 'Water rises 3.0 cm in a capillary tube. How high does it rise in a tube of half the radius?',
        o: ['1.5 cm', '3.0 cm', '6.0 cm', '12 cm'],
        a: 2,
        w: ['A narrower tube lifts the liquid higher, not lower.', 'The height depends on the radius.', '', 'That would need the height to go as 1/r², but it goes as 1/r.'],
        e: 'h = 2γ cos θ/(ρgr): the force around the rim goes as r and the weight of the column as r²h, so h is proportional to 1/r. Halving r doubles h.'
      }
    ]
  },
  lesson: {
    big: 'Fluids obey Newton’s laws like everything else, but they flow, so the laws appear as pressure, buoyancy and energy per unit volume. Olympiad problems love fluids because a single clever choice, such as the accelerating frame or Bernoulli along one streamline, turns a messy situation into a line of algebra.',
    sec: [
      {
        h: 'Pressure in a fluid at rest',
        p: [
          'Pressure at a point acts equally in all directions. In a fluid at rest, a thin horizontal slab must balance its own weight against the pressure difference across it, which gives dp/dz = −ρg. For a liquid of constant density, p = p₀ + ρgh at depth h, whatever the shape of the container.',
          'More generally, the pressure gradient balances the effective gravity: ∇p = ρg_eff. Surfaces of constant pressure, including the free surface, are at right angles to g_eff.'
        ],
        eq: '<i>p</i> = <i>p</i><sub>0</sub> + ρ<i>g</i><i>h</i>,' + Q2 + '∇<i>p</i> = ρ<b><i>g</i></b><sub>eff</sub>'
      },
      {
        h: 'Accelerating containers',
        p: [
          'In a container accelerating at a, replace g by g_eff = g − a. A horizontal acceleration tilts the surface by tan θ = a/g. A lift accelerating upwards at a makes the pressure at depth h equal to ρ(g + a)h; in free fall the pressure difference vanishes completely and nothing floats or sinks.',
          'With a horizontal acceleration, the vertical part of g_eff is still g, so the pressure at a point is still ρg times its vertical depth below the tilted surface. The extra depth at the back wall is what pushes the water forwards.'
        ],
        box: 'Anything less dense than the fluid moves against g_eff. That is why a helium balloon in an accelerating car moves forwards.'
      },
      {
        h: 'Rotating containers',
        p: [
          'Liquid turning steadily with its container at ω feels, in the rotating frame, an outward acceleration ω²r. The free surface is at right angles to the combination, so its slope is ω²r/g and its shape is the paraboloid z = ω²r²/2g.',
          'The pressure at radius r and depth below the lowest point of the surface rises in both directions: p = p₀ + ρgz′ + ½ρω²r², where z′ is the depth below the lowest point of the surface. A spinning mercury surface makes a perfect parabolic mirror; liquid mirror telescopes use exactly this.'
        ],
        eq: '<i>z</i> = ' + FR('ω<sup>2</sup><i>r</i><sup>2</sup>', '2<i>g</i>') + ',' + Q2 + 'Δ<i>h</i><sub>centre</sub> = Δ<i>h</i><sub>edge</sub> = ' + FR('ω<sup>2</sup><i>R</i><sup>2</sup>', '4<i>g</i>')
      },
      {
        h: 'Buoyancy and stability',
        p: [
          'The buoyant force equals the weight of the displaced fluid and acts through the centre of buoyancy B, the centre of mass of the displaced fluid. For a fully submerged body, stability needs B above the centre of mass G.',
          'A floating body is subtler, because tilting it changes the shape of the displaced volume and moves B sideways. The height of the metacentre M above B is BM = I/V, where I is the second moment of area of the waterline shape about the tilt axis and V the submerged volume. The body is stable if M is above G. A plank floating flat is stable; the same plank on its edge falls over.'
        ],
        eq: '<i>BM</i> = ' + FR('<i>I</i>', '<i>V</i>') + ',' + Q2 + 'stable if <i>GM</i> = <i>BM</i> − <i>BG</i> > 0'
      },
      {
        h: 'Flow: continuity and Bernoulli',
        p: [
          'For an incompressible liquid, what flows into a section of pipe must flow out, so A₁v₁ = A₂v₂. Bernoulli’s equation is the work–energy theorem per unit volume: the pressure does work pushing the liquid along, which shows up as kinetic and gravitational energy.',
          'So fast-moving liquid is at lower pressure. A Venturi meter measures the flow from the pressure drop at a narrowing. Torricelli’s law, v = √(2gh) from a hole at depth h, is Bernoulli between the surface and the hole. Its time to empty a tank follows from A dh/dt = −a√(2gh).'
        ],
        eq: '<i>A</i><sub>1</sub><i>v</i><sub>1</sub> = <i>A</i><sub>2</sub><i>v</i><sub>2</sub>,' + Q2 + '<i>p</i><sub>1</sub> + ' + FR('1', '2') + 'ρ<i>v</i><sub>1</sub><sup>2</sup> + ρ<i>g</i><i>h</i><sub>1</sub> = <i>p</i><sub>2</sub> + ' + FR('1', '2') + 'ρ<i>v</i><sub>2</sub><sup>2</sup> + ρ<i>g</i><i>h</i><sub>2</sub>',
        warn: 'Bernoulli needs steady, frictionless, incompressible flow along a streamline. Real jets narrow just after the hole, so the actual flow rate is usually only about 60% of a√(2gh).'
      },
      {
        h: 'Surface tension',
        p: [
          'Molecules at a surface have fewer neighbours, so creating surface costs energy γ per unit area. This energy acts like a tension γ per unit length along any line in the surface.',
          'Cut a drop in half: the tension around the cut, 2πrγ, holds the halves together against the pressure difference on the cut, πr²Δp. So Δp = 2γ/r. For a bubble with two surfaces, 4γ/r. The same balance at the rim of a narrow tube gives the capillary rise h = 2γ cos θ/(ρgr).'
        ],
        eq: 'Δ<i>p</i> = ' + FR('2γ', '<i>r</i>') + ',' + Q2 + '<i>h</i> = ' + FR('2γ ' + UP('cos') + 'θ', 'ρ<i>g</i><i>r</i>')
      },
      {
        h: 'Viscosity and Stokes’ law',
        p: [
          'Viscous stress is η times the velocity gradient between layers. For a sphere of radius r moving slowly at speed v, the drag is 6πηrv. The Reynolds number Re = ρvd/η compares inertia with viscosity; Stokes’ law needs Re much less than 1.',
          'Balancing weight, buoyancy and Stokes drag gives the terminal velocity 2r²(ρ_s − ρ_f)g/9η. Timing a falling ball is a standard way to measure viscosity. Fast, large objects instead feel a drag that goes roughly as ½ρv²A.'
        ],
        eq: '<i>v</i><sub>t</sub> = ' + FR('2<i>r</i><sup>2</sup>(ρ<sub>s</sub> − ρ<sub>f</sub>)<i>g</i>', '9η') + ',' + Q2 + '<i>Re</i> = ' + FR('ρ<i>v</i><i>d</i>', 'η')
      }
    ],
    derive: [
      { say: 'Liquid turns with its container at a steady angular speed ω. In the rotating frame, a small piece of the surface at radius r is at rest.', eq: 'forces per unit mass: <i>g</i> downwards, ω<sup>2</sup><i>r</i> outwards' },
      { say: 'A liquid surface at rest is at right angles to the effective gravity, because otherwise liquid would slide along it.', eq: UP('tan') + 'α = ' + FR('ω<sup>2</sup><i>r</i>', '<i>g</i>'), why: 'α is the angle between the surface and the horizontal at radius r.' },
      { say: 'The tangent of the slope angle is the gradient of the surface height z(r).', eq: FR('d<i>z</i>', 'd<i>r</i>') + ' = ' + FR('ω<sup>2</sup><i>r</i>', '<i>g</i>') },
      { say: 'Integrate from the centre, where we measure z from the lowest point of the surface.', eq: '<i>z</i>(<i>r</i>) = ' + FR('ω<sup>2</sup><i>r</i><sup>2</sup>', '2<i>g</i>'), why: 'A parabola rotated about the axis: a paraboloid.' },
      { say: 'The volume under the paraboloid up to the rim height is exactly half the cylinder around it. So the water level at the centre falls by half the total height difference, and the level at the wall rises by the other half.', eq: 'Δ<i>h</i><sub>centre</sub> = Δ<i>h</i><sub>wall</sub> = ' + FR('ω<sup>2</sup><i>R</i><sup>2</sup>', '4<i>g</i>') },
      { say: 'The same answer comes from energy: in the rotating frame the effective potential energy per unit mass is gz − ½ω²r², and the surface is a line of constant potential.', eq: '<i>g</i><i>z</i> − ' + FR('1', '2') + 'ω<sup>2</sup><i>r</i><sup>2</sup> = constant' }
    ],
    keys: [
      'In an accelerating container use ' + M('<b><i>g</i></b><sub>eff</sub> = <b><i>g</i></b> − <b><i>a</i></b>') + ': the surface tilts by ' + M(UP('tan') + 'θ = <i>a</i>/<i>g</i>') + '.',
      'A rotating liquid has a parabolic surface ' + M('<i>z</i> = ω<sup>2</sup><i>r</i><sup>2</sup>/2<i>g</i>') + '; the centre falls as much as the edge rises.',
      'A floating body displaces its own weight and is stable if its metacentre is above its centre of mass.',
      'Continuity ' + M('<i>A</i><i>v</i> = constant') + ' and Bernoulli ' + M('<i>p</i> + ½ρ<i>v</i><sup>2</sup> + ρ<i>g</i><i>h</i> = constant') + '; Torricelli ' + M('<i>v</i> = ' + SQ('2<i>g</i><i>h</i>')) + '.',
      'Surface tension: ' + M('2γ/<i>r</i>') + ' in a drop, ' + M('4γ/<i>r</i>') + ' in a bubble, capillary rise ' + M('<i>h</i> = 2γ' + UP('cos') + 'θ/ρ<i>g</i><i>r</i>') + '.',
      'Stokes drag ' + M('6πη<i>r</i><i>v</i>') + ' for Reynolds number much less than 1; terminal velocity grows as ' + M('<i>r</i><sup>2</sup>') + '.'
    ],
    worked: [
      {
        q: 'Water flows along a horizontal pipe that narrows from 4.0 cm to 2.0 cm in diameter. The pressure in the narrow part is 3.0 kPa lower than in the wide part. Find the speed in the wide part and the volume flow rate.',
        steps: [
          'Halving the diameter quarters the area, so by continuity the speed in the narrow part is v₂ = 4v₁.',
          'Bernoulli at the same height: Δp = ½ρ(v₂² − v₁²) = ½ρ × 15v₁².',
          'v₁ = √(2Δp/15ρ) = √(2 × 3000 ÷ (15 × 1000)) = 0.632 m/s.',
          'Flow rate Q = A₁v₁ = π × 0.020² × 0.632 = 7.95 × 10⁻⁴ m³/s, which is about 0.8 litres per second.'
        ],
        ans: '0.632 m/s; 7.95 × 10⁻⁴ m³/s'
      },
      {
        q: 'An open cylinder of radius 0.10 m and height 0.35 m holds water 0.20 m deep. It is spun about its axis. At what angular speed does water start to spill over the rim? Does the bottom become dry first?',
        steps: [
          'The wall level rises by ω²R²/4g above the original level, and the centre falls by the same amount.',
          'Spilling starts when the rise equals 0.35 − 0.20 = 0.15 m: ω² = 4g × 0.15/R² = 4 × 9.81 × 0.15 ÷ 0.010 = 589 s⁻².',
          'So ω = 24.3 rad/s, about 3.9 revolutions per second.',
          'At that speed the centre has fallen by 0.15 m, leaving 0.05 m of water above the bottom, so the bottom is still covered.'
        ],
        ans: '24.3 rad/s; the bottom is still covered, with 5 cm of water at the centre.'
      },
      {
        q: 'A fog droplet of water has radius 10 μm. Find its terminal velocity in air (viscosity 1.8 × 10⁻⁵ Pa s, density of air negligible) and the excess pressure inside it (γ = 0.072 N/m).',
        steps: [
          'v = 2r²ρg/9η = 2 × (1.0 × 10⁻⁵)² × 1000 × 9.81 ÷ (9 × 1.8 × 10⁻⁵) = 0.0121 m/s, about 1.2 cm per second.',
          'Check the Reynolds number with air density 1.2 kg/m³: 1.2 × 0.0121 × 2.0 × 10⁻⁵ ÷ 1.8 × 10⁻⁵ = 0.016, so Stokes’ law holds.',
          'Excess pressure: 2γ/r = 2 × 0.072 ÷ 1.0 × 10⁻⁵ = 1.44 × 10⁴ Pa, about a seventh of an atmosphere.'
        ],
        ans: '1.21 cm/s; 1.44 × 10⁴ Pa'
      }
    ],
    mistakes: [
      ['Thinking the surface of water in an accelerating tank stays horizontal.', 'In the tank’s frame the effective gravity is g − a, and the surface is at right angles to it, tilted by tan θ = a/g.'],
      ['Using 2γ/r for a soap bubble.', 'A soap film has two surfaces, so the excess pressure is 4γ/r.'],
      ['Applying Bernoulli between points on different streamlines, or in viscous flow.', 'Bernoulli holds along one streamline in steady, frictionless, incompressible flow.'],
      ['Thinking the fastest jet goes furthest.', 'Range depends on speed and time of fall: 2√(h(H − h)) is largest half way down.'],
      ['Using Stokes’ law for a falling raindrop or a football.', 'Stokes needs a Reynolds number much less than 1; large, fast objects feel drag of about ½ρv²A instead.']
    ],
    exam: [
      {
        q: 'An open rectangular tank, 3.0 m long and 1.5 m high, sits on a lorry with its long side along the road. At rest it holds water 1.0 m deep. The lorry accelerates forwards at a constant rate a. (a) Explain why the water surface becomes a tilted plane, and give its angle in terms of a and g. (b) Find the largest acceleration for which no water spills. (c) At this acceleration, find the gauge pressure at the bottom of the back wall and at the bottom of the front wall. (d) By working out the forces of the water on the two end walls per metre of tank width, show that they give the water the acceleration from part (b).',
        m: 11,
        sol: [
          '(a) In the lorry’s frame the water is at rest under an effective gravity g − a, which has a vertical part g and a backward part a. The free surface is at right angles to it, so it is a plane tilted with tan θ = a/g, higher at the back.',
          '(b) The volume is fixed, so the surface pivots about the middle of the tank. The back rises by (L/2) tan θ = 1.5 tan θ.',
          'Spilling starts when this rise is 1.5 − 1.0 = 0.5 m, so tan θ = 1/3 and a = g/3 = 3.27 m/s².',
          '(c) The vertical part of g_eff is still g, so the gauge pressure is ρg times the vertical depth below the surface.',
          'Back wall: depth 1.5 m, so p = 1000 × 9.81 × 1.5 = 1.47 × 10⁴ Pa. Front wall: depth 0.5 m, so p = 4.91 × 10³ Pa.',
          '(d) The pressure on each wall rises linearly from zero, so the force per metre width is ½ρgd².',
          'Back: ½ × 1000 × 9.81 × 1.5² = 1.10 × 10⁴ N. Front: ½ × 1000 × 9.81 × 0.5² = 1.23 × 10³ N. The net forward force is 9.81 × 10³ N per metre.',
          'The water per metre width has mass 1000 × 3.0 × 1.0 = 3000 kg, so its acceleration is 9810 ÷ 3000 = 3.27 m/s², as it should be.'
        ]
      },
      {
        q: 'A cylindrical water tank of diameter 0.50 m stands on the ground, filled to a depth of 1.20 m. A hole of diameter 1.0 cm is opened in the bottom. (a) Find the speed of the water leaving the hole at first. (b) Show that the depth h obeys dh/dt = −(a/A)√(2gh), where a and A are the areas of the hole and the tank. (c) Hence find how long the tank takes to empty. (d) Explain why a real tank takes longer.',
        m: 9,
        sol: [
          '(a) Torricelli: v = √(2gh) = √(2 × 9.81 × 1.20) = 4.85 m/s.',
          '(b) The volume leaving per second is a√(2gh), and this equals the rate of fall of the level times the tank area, −A dh/dt.',
          'So dh/dt = −(a/A)√(2gh). We have assumed the surface moves slowly, which holds because A/a = 2500.',
          '(c) Separate the variables: dh/√h = −(a/A)√(2g) dt. Integrating from h = H to 0 gives 2√H = (a/A)√(2g) t.',
          'So t = (A/a)√(2H/g) = 2500 × √(2 × 1.20 ÷ 9.81) = 2500 × 0.495 = 1.24 × 10³ s, about 21 minutes.',
          '(d) The jet contracts just after the hole, the vena contracta, so the effective area is smaller than the hole.',
          'Viscous losses near the hole also reduce the speed below √(2gh). Both reduce the flow, so the tank takes longer to empty.'
        ]
      }
    ]
  },
  bank: [
    { t: 'mc', d: 1, q: 'A bucket of water of depth h is in a lift accelerating upwards at a. The gauge pressure at the bottom of the bucket is', o: ['ρgh', 'ρ(g + a)h', 'ρ(g − a)h', 'ρah'], k: 1, w: 'In the lift’s frame the effective gravity is g + a downwards, so the water weighs more and the pressure at depth h is ρ(g + a)h.' },
    { t: 'mc', d: 1, q: 'A soap film has surface tension γ. What is the excess pressure inside a soap bubble of radius r?', o: ['γ/r', '2γ/r', '4γ/r', '8γ/r'], k: 2, w: 'Each of the film’s two surfaces contributes 2γ/r, giving 4γ/r.' },
    { t: 'mc', d: 2, q: 'A cork is held under water by a string tied to the bottom of a closed jar. The jar accelerates to the right. Which way does the cork lean?', o: ['To the left', 'To the right', 'It stays vertical', 'It depends on the density of the cork only'], k: 1, w: 'The effective gravity in the jar is g − a, pointing down and to the left. Buoyancy acts against it, so the cork leans to the right, in the direction of the acceleration.' },
    { t: 'mc', d: 3, q: 'Two small steel spheres fall at terminal velocity through oil, in the Stokes regime. One has twice the radius of the other. The ratio of their terminal velocities is', o: ['2', '√2', '4', '8'], k: 2, w: 'The weight minus buoyancy goes as r³ and the drag as rv, so the terminal velocity goes as r². Doubling r multiplies it by 4.' },
    { t: 'sq', d: 1, q: 'A clean glass capillary tube of internal radius 0.40 mm stands upright in water. The surface tension of water is 0.072 N/m and the contact angle is zero.', p: [
      { q: 'Calculate the height to which the water rises.', m: 2, ms: ['M1 h = 2γ cos θ/(ρgr)', 'A1 h = 0.0367 m'], n: [0.036697], u: 'm' },
      { q: 'The tube is placed in mercury instead. Explain why the mercury level in the tube is below the level outside.', m: 2, ms: ['B1 the contact angle for mercury on glass is more than 90°, because mercury atoms attract each other more strongly than they attract the glass', 'B1 so cos θ is negative and the surface tension pulls the column down'] }
    ] },
    { t: 'sq', d: 2, q: 'A cylindrical bucket of radius 0.12 m containing water turns steadily about its vertical axis at 90 revolutions per minute.', p: [
      { q: 'Calculate how much higher the water is at the wall than at the centre.', m: 2, ms: ['C1 ω = 90 × 2π/60 = 9.42 rad/s', 'A1 Δz = ω²R²/2g = 0.0652 m'], n: [0.065194], u: 'm' },
      { q: 'Calculate the angular speed needed for a height difference of 0.10 m.', m: 1, ms: ['A1 ω = √(2gΔz)/R = 11.7 rad/s'], n: [11.673], u: 'rad/s' },
      { q: 'Explain why the surface is curved, and steeper further from the axis.', m: 2, ms: ['B1 in the rotating frame the water feels gravity plus an outward centrifugal acceleration ω²r, and the surface is at right angles to their resultant', 'B1 the outward part grows with r, so the slope ω²r/g increases with r'] }
    ] },
    { t: 'sq', d: 2, q: 'The water surface in a wide tank is 2.40 m above the ground. A small hole is made in the side 0.90 m below the surface.', p: [
      { q: 'Calculate the speed of the water as it leaves the hole.', m: 1, ms: ['A1 v = √(2gh) = 4.20 m/s'], n: [4.2021], u: 'm/s' },
      { q: 'Calculate how far from the tank the jet lands.', m: 2, ms: ['M1 fall time √(2 × 1.50/9.81) = 0.553 s', 'A1 range = 2.32 m'], n: [2.3238], u: 'm' },
      { q: 'Calculate the greatest range that a hole in this tank could give.', m: 2, ms: ['M1 best hole half way down, 1.20 m below the surface', 'A1 range = 2.40 m'], n: [2.4], u: 'm' }
    ] },
    { t: 'sq', d: 2, q: 'Water flows at 2.0 litres per second along a horizontal pipe that narrows from 6.0 cm to 3.0 cm in diameter.', p: [
      { q: 'Calculate the speed of the water in the wide part.', m: 1, ms: ['A1 v = Q/A = 0.0020/(π × 0.030²) = 0.707 m/s'], n: [0.70736], u: 'm/s' },
      { q: 'Calculate the pressure difference between the wide and narrow parts.', m: 3, ms: ['C1 v₂ = 4v₁ = 2.83 m/s', 'M1 Δp = ½ρ(v₂² − v₁²)', 'A1 Δp = 3.75 × 10³ Pa'], n: [3752.6], u: 'Pa' }
    ] },
    { t: 'sq', d: 3, q: 'In a falling-ball viscometer, a steel sphere (density 7800 kg/m³) of radius 1.5 mm falls through oil of density 900 kg/m³ at a steady 0.045 m/s.', p: [
      { q: 'Calculate the viscosity of the oil.', m: 3, ms: ['M1 6πηrv = (4/3)πr³(ρ_s − ρ_f)g', 'M1 η = 2r²(ρ_s − ρ_f)g/(9v)', 'A1 η = 0.752 Pa s'], n: [0.7521], u: 'Pa s' },
      { q: 'Calculate the Reynolds number of the flow, using the sphere’s diameter.', m: 1, ms: ['A1 Re = ρvd/η = 0.16'], n: [0.16155], u: '' },
      { q: 'Explain why the Reynolds number must be checked before trusting the result.', m: 2, ms: ['B1 Stokes’ law is only valid when the Reynolds number is much less than 1, when viscous forces dominate inertia', 'B1 at larger Reynolds numbers the drag is larger than 6πηrv, so the viscosity would be overestimated'] }
    ] },
    { t: 'sq', d: 3, q: 'A long log with a square cross-section of side 0.30 m and uniform density 600 kg/m³ floats in water with one face horizontal.', p: [
      { q: 'Calculate the depth to which it sinks.', m: 1, ms: ['A1 d = 0.6 × 0.30 = 0.18 m'], n: [0.18], u: 'm' },
      { q: 'For rolling about its long axis, the height of the metacentre above the centre of buoyancy is BM = w²/(12d). Calculate the metacentric height GM.', m: 3, ms: ['C1 BM = 0.30²/(12 × 0.18) = 0.0417 m', 'C1 BG = (0.30 − 0.18)/2 = 0.060 m', 'A1 GM = BM − BG = −0.0183 m'], n: [-0.018333], u: 'm' },
      { q: 'State what the log does and explain why.', m: 2, ms: ['B1 the metacentre is below the centre of mass, so it is unstable and rolls over', 'B1 it settles tilted, with a corner pointing down, where it is stable'] }
    ] },
    { t: 'sq', d: 3, q: 'In a cloud, 1000 identical water droplets of radius 1.0 μm merge to form one drop. The surface tension of water is 0.072 N/m and its specific heat capacity is 4200 J kg⁻¹ K⁻¹.', p: [
      { q: 'Calculate the surface energy released.', m: 3, ms: ['C1 the new drop has radius 10 μm, because the volume is 1000 times larger', 'M1 energy = γ × 4π(1000r² − (10r)²) = γ × 4π × 900r²', 'A1 8.14 × 10⁻¹⁰ J'], n: [8.143e-10], u: 'J' },
      { q: 'If all of this energy heats the water, calculate the temperature rise.', m: 2, ms: ['M1 ΔT = E/(mc), with m = 1000 × (4/3)πr³ρ', 'A1 ΔT = 0.0463 K'], n: [0.046286], u: 'K' }
    ] }
  ]
};
