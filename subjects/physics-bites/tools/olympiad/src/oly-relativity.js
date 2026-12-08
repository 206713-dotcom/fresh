module.exports = {
  index: { s: 'Q', t: 'Special relativity', d: 'Time dilation, length contraction, the Lorentz transformation, velocity addition, relativistic energy and momentum, threshold energies and the relativistic Doppler shift.' },
  data: {
    ideas: [
      {
        h: 'Two postulates, and moving clocks run slow',
        p: [
          'Special relativity rests on two statements. The laws of physics are the same in every inertial frame. And the speed of light in a vacuum, c, is the same for every inertial observer, however fast the source moves. Everything else follows from these.',
          'Picture a clock made of light bouncing between two mirrors. Seen from a frame where the clock moves, the light has to travel along longer diagonal paths at the same speed c, so each tick takes longer. A clock moving at speed v ticks slow by the Lorentz factor γ. The time measured by a clock present at both events is the proper time τ, and every other inertial observer measures a longer time γτ.'
        ],
        f: 'γ = <span class="fr"><span>1</span><span>√<span class="sq">1 − β<sup>2</sup></span></span></span>,<span class="q1"></span> β = <span class="fr"><span><i>v</i></span><span><i>c</i></span></span>,<span class="q2"></span> Δ<i>t</i> = γΔτ',
        x: {
          q: 'Muons are made 15.0 km up and fall at 0.995c. Their mean lifetime at rest is 2.20 μs. What fraction reach the ground?',
          s: [
            'γ = 1/√(1 − 0.995²) = 10.0.',
            'In the Earth frame the trip takes 15 000 ÷ (0.995 × 3.00 × 10⁸) = 5.03 × 10⁻⁵ s.',
            'The muon’s own clock records only 5.03 × 10⁻⁵ ÷ 10.0 = 5.02 × 10⁻⁶ s, which is 2.28 lifetimes.',
            'The surviving fraction is e to the power −2.28, which is 0.102. Without time dilation it would be e to the power −22.8, effectively none.'
          ],
          a: 'About 0.102, roughly one muon in ten'
        }
      },
      {
        h: 'Moving rulers are shorter',
        p: [
          'An object’s length in its own rest frame is its proper length L₀. In a frame where it moves along its length at speed v, it is shorter by the factor γ. Lengths across the direction of motion do not change.',
          'Length contraction and time dilation always tell the same story from different frames. In the Earth frame the muon lives longer. In the muon’s frame it lives its normal lifetime, but the atmosphere rushing past it is contracted, so it has less distance to cover.'
        ],
        f: '<i>L</i> = <span class="fr"><span><i>L</i><sub>0</sub></span><span>γ</span></span>',
        x: {
          q: 'In the frame of the muon above, how thick is the 15.0 km of atmosphere, and how long does it take to pass?',
          s: [
            'The atmosphere moves at 0.995c, so L = 15.0 km ÷ 10.0 = 1.50 km.',
            'Time to pass = 1500 ÷ (0.995 × 3.00 × 10⁸) = 5.02 × 10⁻⁶ s.',
            'This is the same proper time as before, so the same fraction survives. Both frames agree.'
          ],
          a: '1.50 km; 5.02 μs'
        }
      },
      {
        h: 'The Lorentz transformation and the relativity of simultaneity',
        p: [
          'If frame S′ moves at speed v along the x axis of frame S, an event at (x, t) in S is at x′ = γ(x − vt) and t′ = γ(t − vx/c²) in S′. Time dilation and length contraction both follow from these two equations.',
          'The term vx/c² in t′ is the surprise. Two events at the same time t in S but at different places are not simultaneous in S′: they differ by Δt′ = −γvΔx/c². Events that happen at the same place and the same time are simultaneous for everyone.',
          'One quantity is the same in every frame: the interval s² = (cΔt)² − Δx². If it is positive, one event can cause the other. If it is negative, no signal can link them, and different observers even disagree about their order.'
        ],
        f: '<i>x</i>′ = γ(<i>x</i> − <i>v</i><i>t</i>),<span class="q1"></span> <i>t</i>′ = γ(<i>t</i> − <span class="fr"><span><i>v</i><i>x</i></span><span><i>c</i><sup>2</sup></span></span>),<span class="q2"></span> (<i>c</i>Δ<i>t</i>)<sup>2</sup> − Δ<i>x</i><sup>2</sup> <span class="up">is invariant</span>',
        x: {
          q: 'Two lightning strikes hit the ground 600 m apart at the same moment in the ground frame. A train passes at 0.600c along the line joining them. How far apart in time are the strikes for the train?',
          s: [
            'γ = 1/√(1 − 0.36) = 1.25.',
            'Δt′ = γ(Δt − vΔx/c²) with Δt = 0, so |Δt′| = γvΔx/c².',
            '|Δt′| = 1.25 × 0.600 × 600 ÷ 3.00 × 10⁸ = 1.50 × 10⁻⁶ s. The strike towards which the train is moving happens first in the train frame.'
          ],
          a: '1.50 μs apart'
        }
      },
      {
        h: 'Adding velocities',
        p: [
          'If an object moves at u′ in frame S′, and S′ moves at v relative to S in the same direction, the object’s speed in S is not u′ + v. Dividing the Lorentz equations for dx and dt gives u = (u′ + v)/(1 + u′v/c²).',
          'This never gives more than c. Put u′ = c and the answer is exactly c, whatever v is, which is the second postulate. For everyday speeds the correction term u′v/c² is tiny, and the familiar rule of simply adding returns.'
        ],
        f: '<i>u</i> = <span class="fr"><span><i>u</i>′ + <i>v</i></span><span>1 + <i>u</i>′<i>v</i>/<i>c</i><sup>2</sup></span></span>',
        x: {
          q: 'A spaceship moving at 0.600c relative to the Earth fires a probe forward at 0.800c relative to the ship. How fast is the probe moving relative to the Earth?',
          s: [
            'u = (0.800 + 0.600)c ÷ (1 + 0.800 × 0.600).',
            'u = 1.400c ÷ 1.480.',
            'u = 0.946c, less than c, as it must be.'
          ],
          a: '0.946c'
        }
      },
      {
        h: 'Energy and momentum',
        p: [
          'For momentum to be conserved in every frame, it must be p = γmv. The total energy is E = γmc², which includes the rest energy mc² that a particle has even when it is still. The kinetic energy is the rest: K = (γ − 1)mc².',
          'Squaring and subtracting removes γ and gives E² = (pc)² + (mc²)². This is the most useful equation in particle problems. For a photon, m = 0, so E = pc. Particle physicists measure energies in MeV and momenta as pc in MeV, which keeps the numbers simple: the electron’s rest energy is 0.511 MeV and the proton’s is 938 MeV.'
        ],
        f: '<i>E</i> = γ<i>m</i><i>c</i><sup>2</sup>,<span class="q1"></span> <i>p</i> = γ<i>m</i><i>v</i>,<span class="q1"></span> <i>E</i><sup>2</sup> = (<i>p</i><i>c</i>)<sup>2</sup> + (<i>m</i><i>c</i><sup>2</sup>)<sup>2</sup>,<span class="q1"></span> <i>K</i> = (γ − 1)<i>m</i><i>c</i><sup>2</sup>',
        x: {
          q: 'An electron (rest energy 0.511 MeV) is accelerated from rest through 1.00 MV. Find its γ, its speed and its momentum.',
          s: [
            'K = 1.00 MeV, so E = K + mc² = 1.511 MeV and γ = 1.511 ÷ 0.511 = 2.96.',
            'β = √(1 − 1/γ²) = 0.941, so v = 0.941c.',
            'pc = √(E² − (mc²)²) = √(1.511² − 0.511²) = 1.42 MeV, so p = 1.42 MeV/c.'
          ],
          a: 'γ = 2.96; v = 0.941c; p = 1.42 MeV/c'
        }
      },
      {
        h: 'Invariant mass and threshold energies',
        p: [
          'For any system of particles, (ΣE)² − (Σpc)² takes the same value in every frame. Its square root is the invariant mass of the system, times c². It is not the sum of the masses: two photons moving apart have an invariant mass even though each has none.',
          'To create new particles in a collision, the products must at least be made at rest in the centre-of-momentum frame. So the invariant mass of the colliding pair must at least equal the total mass of the products. For a beam particle of energy E hitting a target of mass M at rest, the invariant mass squared is m²c⁴ + M²c⁴ + 2EMc², which gives the threshold. Much of the beam energy is wasted on moving the products along, which is why physicists prefer colliding beams.'
        ],
        f: '(<i>M</i><i>c</i><sup>2</sup>)<sup>2</sup> = (Σ<i>E</i>)<sup>2</sup> − (Σ<i>p</i><i>c</i>)<sup>2</sup>,<span class="q2"></span> <i>E</i><sub><span class="up">th</span></sub> = <span class="fr"><span>(Σ<i>m</i><sub><span class="up">out</span></sub>)<sup>2</sup> − <i>m</i><sup>2</sup> − <i>M</i><sup>2</sup></span><span>2<i>M</i></span></span> <i>c</i><sup>2</sup>',
        x: {
          q: 'A proton beam hits protons at rest and makes neutral pions: p + p → p + p + π⁰. Take m<sub>p</sub>c² = 938 MeV and m<sub>π</sub>c² = 135 MeV. Find the threshold kinetic energy of the beam.',
          s: [
            'At threshold the invariant mass equals the total mass of the products: 2 × 938 + 135 = 2011 MeV.',
            'Invariant mass squared for the beam and target: (E + 938)² − (pc)² = 938² + 938² + 2 × 938E.',
            'Set equal: 2011² = 2 × 938² + 1876E, so E = (4 044 121 − 1 759 688) ÷ 1876 = 1218 MeV.',
            'K = E − 938 = 280 MeV, about twice the mass of the pion being made.'
          ],
          a: 'About 280 MeV'
        }
      }
    ],
    qs: [
      {
        q: 'An unstable particle is created and later decays in a laboratory. Who measures the proper time between the two events?',
        o: ['An observer moving with the particle.', 'An observer at rest in the laboratory.', 'Any observer, because all measure the same time.', 'An observer moving at c.'],
        a: 0,
        w: ['', 'In the laboratory the two events happen at different places, so laboratory clocks measure a dilated time.', 'Time between events at different places in a frame depends on the frame.', 'No observer can move at c.'],
        e: 'Proper time is measured by one clock present at both events, which here means a clock moving with the particle.'
      },
      {
        q: 'A spaceship moving at 0.5c switches on a headlight pointing forwards. How fast does an observer on Earth measure the light to travel?',
        o: ['c', '1.5c', '0.5c', '0.75c'],
        a: 0,
        w: ['', 'Velocities do not simply add: (c + 0.5c)/(1 + 0.5) = c.', 'That would be c minus the speed of the ship, which is wrong too.', 'There is no reason to take an average.'],
        e: 'The second postulate says every inertial observer measures light at c, and velocity addition confirms it.'
      },
      {
        q: 'A particle has γ = 2. What is its kinetic energy?',
        o: ['mc²', '2mc²', '½mc²', 'mc²/√3'],
        a: 0,
        w: ['', '2mc² is the total energy, which includes the rest energy.', 'That is the classical formula with v = c, which does not apply.', 'There is no reason for a factor of √3 here.'],
        e: 'K = (γ − 1)mc² = (2 − 1)mc² = mc².'
      },
      {
        q: 'Two events happen at the same time but at different places along the x axis of frame S. In a frame moving along x relative to S, the events are',
        o: ['not simultaneous', 'still simultaneous', 'at the same place', 'separated by a smaller distance and still simultaneous'],
        a: 0,
        w: ['', 'Δt′ = −γvΔx/c², which is not zero when Δx is not zero.', 'They are at different places in S, and in S′ they are further apart, by a factor γ.', 'They lose simultaneity, and the separation grows rather than shrinks.'],
        e: 'Simultaneity is relative. Only events at the same place and the same time are simultaneous in every frame.'
      }
    ]
  },
  lesson: {
    big: 'Special relativity replaces absolute time with one fixed speed, c, and that single change rewrites how we add velocities and what energy and momentum mean. Every particle accelerator, every GPS satellite and every cosmic-ray shower is a daily test of it. Olympiad problems reward choosing the right frame and using invariants rather than heavy algebra.',
    sec: [
      {
        h: 'The postulates and the light clock',
        p: [
          'The principle of relativity says no experiment can tell whether you are at rest or moving at a steady velocity. Maxwell’s equations predict light moving at c, so if they hold in every frame, light must move at c in every frame. Accepting this means giving up the idea that all observers share one time.',
          'The light clock makes this concrete. In its rest frame, light crosses between mirrors a distance L apart, so a tick is 2L/c. In a frame where the clock moves sideways at v, the light travels diagonally, further, at the same speed, so the tick is longer by γ. Any other clock moving with the light clock must agree with it, otherwise you could tell which frame was moving. So all moving clocks, including biological ones, run slow.'
        ],
        eq: 'γ = <span class="fr"><span>1</span><span>√<span class="sq">1 − <i>v</i><sup>2</sup>/<i>c</i><sup>2</sup></span></span></span>,<span class="q2"></span> Δ<i>t</i> = γΔτ'
      },
      {
        h: 'Length contraction and the muon',
        p: [
          'To measure a moving rod, you must mark both ends at the same time in your frame. Using the Lorentz transformation, this gives a length L₀/γ. The contraction is only along the direction of motion.',
          'Muons from cosmic rays are the classic test. At 0.995c, γ is about 10. On the ground we see their lifetime stretched ten times. Riding with a muon, we see the atmosphere squashed ten times. Both give the same number of muons reaching the ground, as they must, because counting muons is something every observer agrees on.'
        ],
        eq: '<i>L</i> = <span class="fr"><span><i>L</i><sub>0</sub></span><span>γ</span></span>'
      },
      {
        h: 'Lorentz transformation, simultaneity and velocity addition',
        p: [
          'The Lorentz transformation links the coordinates of one event in two frames. Its inverse is the same with v replaced by −v. Many paradoxes, such as a pole that seems both to fit and not to fit inside a barn, dissolve once you notice that the two ends are measured at times that are simultaneous in one frame but not in the other.',
          'The interval (cΔt)² − Δx² is the same in every frame. It is the relativistic version of a length. Positive means timelike, so one event can influence the other. Negative means spacelike, so no signal can link them. Zero means lightlike, so only a light signal can.',
          'Velocities along the direction of motion combine as (u′ + v)/(1 + u′v/c²). Two ships approaching Earth from opposite sides at 0.700c each see each other at 0.940c, not 1.4c.'
        ],
        eq: '<i>x</i>′ = γ(<i>x</i> − <i>v</i><i>t</i>),<span class="q1"></span> <i>t</i>′ = γ(<i>t</i> − <i>v</i><i>x</i>/<i>c</i><sup>2</sup>),<span class="q2"></span> <i>u</i> = <span class="fr"><span><i>u</i>′ + <i>v</i></span><span>1 + <i>u</i>′<i>v</i>/<i>c</i><sup>2</sup></span></span>',
        warn: '<b>Which clock is proper?</b> Time dilation applies to the time between two events at the same place in one frame. If the events are at different places in both frames, use the full Lorentz transformation, not Δt = γΔτ.'
      },
      {
        h: 'Relativistic energy and momentum',
        p: [
          'Momentum p = γmv grows without limit as v approaches c, so no finite force can push a massive particle to c. The total energy is E = γmc², and the kinetic energy is (γ − 1)mc². At low speed, (γ − 1)mc² is close to ½mv², so Newton’s formula is the first approximation.',
          'Since γ²(1 − β²) = 1, multiplying by (mc²)² gives E² − (pc)² = (mc²)². Also, β = pc/E. These two relations let you go between energy, momentum and speed without ever finding γ, which is often the cleanest route.'
        ],
        eq: '<i>E</i><sup>2</sup> = (<i>p</i><i>c</i>)<sup>2</sup> + (<i>m</i><i>c</i><sup>2</sup>)<sup>2</sup>,<span class="q2"></span> β = <span class="fr"><span><i>p</i><i>c</i></span><span><i>E</i></span></span>,<span class="q2"></span> <i>K</i> = (γ − 1)<i>m</i><i>c</i><sup>2</sup>'
      },
      {
        h: 'Invariant mass and thresholds',
        p: [
          'In a collision, total energy and total momentum are both conserved, but mass on its own is not. What is conserved and frame-independent is the invariant mass of the whole system. Compute it in whichever frame is easiest, often the laboratory before the collision, and use it in the centre-of-momentum frame after.',
          'At threshold, the products are all at rest in the centre-of-momentum frame, so the invariant mass equals the sum of the product masses. For a beam on a fixed target this gives E<sub>th</sub> = ((Σm<sub>out</sub>)² − m² − M²)c²/2M. Producing an antiproton in p + p → p + p + p + p̄ needs a beam kinetic energy of 6m<sub>p</sub>c², about 5.6 GeV, even though only 2m<sub>p</sub>c² of new mass is made.'
        ],
        box: '<b>Use invariants.</b> Write (ΣE)² − (Σpc)² before and after. One frame makes the left side easy, another frame makes the right side easy, and they must be equal.'
      },
      {
        h: 'The relativistic Doppler effect',
        p: [
          'For light there is no medium, so only the relative velocity matters. A source moving directly away at βc sends out crests further and further apart, and on top of this its clock runs slow by γ. Together these give f = f₀√((1 − β)/(1 + β)). For an approaching source, swap the signs.',
          'The wavelength is stretched by the inverse factor. Astronomers measure this redshift to find how fast galaxies recede. For small β the shift is about β, as for sound, but at high speed the two formulas differ.'
        ],
        eq: '<i>f</i> = <i>f</i><sub>0</sub>√<span class="sq"><span class="fr"><span>1 − β</span><span>1 + β</span></span></span><span class="q1"></span>(receding),<span class="q2"></span> <span class="fr"><span>λ</span><span>λ<sub>0</sub></span></span> = √<span class="sq"><span class="fr"><span>1 + β</span><span>1 − β</span></span></span>'
      }
    ],
    derive: [
      { say: 'Build a clock from two mirrors a distance L apart, with a pulse of light bouncing between them. In the clock’s rest frame one tick, there and back, takes Δτ = 2L/c.', eq: 'Δτ = <span class="fr"><span>2<i>L</i></span><span><i>c</i></span></span>' },
      { say: 'Now watch the clock move sideways at speed v. One tick takes a time Δt, during which the clock moves vΔt. The light goes up a diagonal and down another.', why: 'The mirror separation is across the motion, so it is the same L in both frames.' },
      { say: 'By the second postulate the light still moves at c. Each diagonal has length cΔt/2, and Pythagoras links it to L and the sideways shift vΔt/2.', eq: '(<span class="fr"><span><i>c</i>Δ<i>t</i></span><span>2</span></span>)<sup>2</sup> = <i>L</i><sup>2</sup> + (<span class="fr"><span><i>v</i>Δ<i>t</i></span><span>2</span></span>)<sup>2</sup>' },
      { say: 'Solve for Δt.', eq: 'Δ<i>t</i><sup>2</sup>(<i>c</i><sup>2</sup> − <i>v</i><sup>2</sup>) = 4<i>L</i><sup>2</sup> ⇒ Δ<i>t</i> = <span class="fr"><span>2<i>L</i>/<i>c</i></span><span>√<span class="sq">1 − <i>v</i><sup>2</sup>/<i>c</i><sup>2</sup></span></span></span>' },
      { say: 'Replace 2L/c by the proper time Δτ. A moving clock takes longer per tick by the Lorentz factor.', eq: 'Δ<i>t</i> = γΔτ,<span class="q1"></span> γ = <span class="fr"><span>1</span><span>√<span class="sq">1 − <i>v</i><sup>2</sup>/<i>c</i><sup>2</sup></span></span></span>', why: 'Any clock riding with the light clock must keep step with it, or you could tell which frame is moving. So this holds for all clocks.' }
    ],
    keys: [
      'The laws of physics, and the speed of light, are the same in all inertial frames.',
      'Moving clocks run slow, <span class="m">Δ<i>t</i> = γΔτ</span>, and moving lengths contract along the motion, <span class="m"><i>L</i> = <i>L</i><sub>0</sub>/γ</span>. Proper time is read by one clock present at both events.',
      'Lorentz: <span class="m"><i>x</i>′ = γ(<i>x</i> − <i>v</i><i>t</i>)</span>, <span class="m"><i>t</i>′ = γ(<i>t</i> − <i>v</i><i>x</i>/<i>c</i><sup>2</sup>)</span>. Simultaneity is relative, and velocities add as <span class="m">(<i>u</i>′ + <i>v</i>)/(1 + <i>u</i>′<i>v</i>/<i>c</i><sup>2</sup>)</span>.',
      '<span class="m"><i>E</i> = γ<i>m</i><i>c</i><sup>2</sup></span>, <span class="m"><i>p</i> = γ<i>m</i><i>v</i></span>, <span class="m"><i>E</i><sup>2</sup> = (<i>p</i><i>c</i>)<sup>2</sup> + (<i>m</i><i>c</i><sup>2</sup>)<sup>2</sup></span>, and the kinetic energy is <span class="m">(γ − 1)<i>m</i><i>c</i><sup>2</sup></span>.',
      'The invariant mass of a system is the same in every frame. At a threshold it equals the total mass of the products.',
      'Light from a receding source: <span class="m"><i>f</i> = <i>f</i><sub>0</sub>√<span class="sq">(1 − β)/(1 + β)</span></span>.'
    ],
    worked: [
      {
        q: 'A beam of charged pions, each with kinetic energy 1.00 GeV, leaves a target. The pion’s rest energy is 140 MeV and its mean lifetime at rest is 26.0 ns. Find the mean distance a pion travels before decaying, and the fraction still left after 30.0 m.',
        steps: [
          'γ = 1 + K/mc² = 1 + 1000 ÷ 140 = 8.14.',
          'β = √(1 − 1/γ²) = 0.992.',
          'In the laboratory the mean lifetime is γτ, so the mean decay length is γβcτ = 8.14 × 0.992 × 3.00 × 10⁸ × 26.0 × 10⁻⁹ = 63.0 m.',
          'The fraction left after 30.0 m is e to the power −30.0/63.0, which is 0.621.'
        ],
        ans: 'Mean decay length 63.0 m; about 0.621 survive 30.0 m'
      },
      {
        q: 'The hydrogen line emitted at 656.3 nm is seen at 700.0 nm in the light of a distant galaxy. Treating the shift as a relativistic Doppler shift, how fast is the galaxy receding?',
        steps: [
          'For a receding source, λ/λ₀ = √((1 + β)/(1 − β)). Call the ratio r = 700.0 ÷ 656.3 = 1.0666.',
          'Square: r² = (1 + β)/(1 − β), which rearranges to β = (r² − 1)/(r² + 1).',
          'r² = 1.1376, so β = 0.1376 ÷ 2.1376 = 0.0644.',
          'v = 0.0644 × 3.00 × 10⁸ = 1.93 × 10⁷ m/s. The simple rule β ≈ Δλ/λ₀ = 0.0666 is close but not exact.'
        ],
        ans: '1.93 × 10⁷ m/s, about 0.0644c'
      },
      {
        q: 'A neutral kaon (rest energy 498 MeV) at rest decays into two charged pions (rest energy 140 MeV each). Find the momentum and the speed of each pion.',
        steps: [
          'The kaon is at rest, so the pions fly apart with equal and opposite momenta and, having equal masses, share the energy equally: E = 498 ÷ 2 = 249 MeV each.',
          'pc = √(E² − (mc²)²) = √(249² − 140²) = √42 401 = 206 MeV, so p = 206 MeV/c.',
          'β = pc/E = 206 ÷ 249 = 0.827, so each pion moves at 0.827c.'
        ],
        ans: 'p = 206 MeV/c each; v = 0.827c'
      }
    ],
    mistakes: [
      ['Putting γ on the wrong side of the time-dilation equation.', 'The proper time, read by a clock present at both events, is always the shortest. Every other observer measures γ times longer.'],
      ['Adding velocities as u′ + v.', 'Use (u′ + v)/(1 + u′v/c²). The answer never exceeds c, and light always comes out at exactly c.'],
      ['Using ½mv² or γmc² as the kinetic energy.', 'Kinetic energy is (γ − 1)mc². The total energy γmc² includes the rest energy.'],
      ['Adding the masses of particles to get the mass of a system.', 'The mass of a system is its invariant mass, from (ΣE)² − (Σpc)². Two photons have zero mass each but can have a large invariant mass together.'],
      ['Assuming two events simultaneous in one frame are simultaneous in all.', 'Only events at the same place keep their simultaneity. Otherwise Δt′ = −γvΔx/c².']
    ],
    exam: [
      {
        q: 'A spaceship travels from the Earth to a star 8.00 light-years away, as measured in the Earth’s frame, at a steady 0.800c. (a) How long does the trip take in the Earth’s frame? (b) How long does it take by the ship’s clocks? (c) How far is the star in the ship’s frame? (d) On the way, the ship sends a radio pulse back to the Earth once every year of ship time. How often do the pulses arrive at the Earth? (e) The ship fires a probe forward at 0.500c relative to itself. How fast does the Earth see the probe moving?',
        m: 10,
        sol: [
          '(a) t = 8.00 ly ÷ 0.800c = 10.0 years.',
          '(b) γ = 1/√(1 − 0.64) = 1.667. The ship’s clock is present at both departure and arrival, so it reads the proper time: 10.0 ÷ 1.667 = 6.00 years.',
          '(c) The distance is contracted in the ship’s frame: 8.00 ÷ 1.667 = 4.80 light-years. Check: 4.80 ÷ 0.800 = 6.00 years, the same as (b).',
          '(d) The ship is receding, so the period of the pulses is stretched by √((1 + β)/(1 − β)) = √(1.8 ÷ 0.2) = 3.00.',
          'The pulses arrive once every 3.00 years. This includes both time dilation and the growing distance each pulse must cover.',
          '(e) u = (0.500 + 0.800)c ÷ (1 + 0.400) = 1.300c ÷ 1.400 = 0.929c.'
        ]
      },
      {
        q: 'Take m<sub>p</sub>c² = 938 MeV and m<sub>π</sub>c² = 135 MeV. (a) A gamma-ray photon strikes a proton at rest and makes a neutral pion: γ + p → p + π⁰. Find the threshold energy of the photon. (b) Explain why this threshold is larger than 135 MeV. (c) Explain why a single photon cannot turn into an electron and a positron in empty space, however much energy it has.',
        m: 8,
        sol: [
          '(a) Before: the photon has E<sub>γ</sub> and momentum E<sub>γ</sub>/c; the proton has energy 938 MeV and no momentum. Invariant mass squared = (E<sub>γ</sub> + 938)² − E<sub>γ</sub>² = 938² + 2 × 938E<sub>γ</sub>.',
          'At threshold this equals (938 + 135)² = 1073².',
          'E<sub>γ</sub> = (1073² − 938²) ÷ (2 × 938) = 271 485 ÷ 1876 = 145 MeV.',
          '(b) The photon brings momentum, and momentum is conserved, so the proton and pion cannot be left at rest. Some of the photon’s energy must go into their kinetic energy, so it needs more than the 135 MeV of the new pion.',
          '(c) A single photon has E = pc, so its invariant mass is zero in every frame. An electron and a positron together have an invariant mass of at least 2 × 0.511 MeV. Invariant mass cannot change, so the process is impossible on its own. Near a nucleus it can happen, because the nucleus takes up some momentum.'
        ]
      }
    ]
  },
  bank: [
    {
      t: 'mc', d: 1,
      q: 'Which of these is one of the two postulates of special relativity?',
      o: ['The speed of light in a vacuum is the same for all inertial observers.', 'Mass and energy are equivalent.', 'Moving clocks run slow.', 'Nothing can travel faster than sound in air.'],
      k: 0,
      w: 'The postulates are the principle of relativity and the constancy of c. Mass–energy equivalence and time dilation are consequences, not postulates.'
    },
    {
      t: 'mc', d: 2,
      q: 'A rod 1.00 m long in its rest frame moves along its length at 0.600c. What length does a laboratory observer measure?',
      o: ['0.800 m', '1.25 m', '0.600 m', '0.640 m'],
      k: 0,
      w: 'γ = 1.25, so L = 1.00 ÷ 1.25 = 0.800 m. 1.25 m would be a stretch, and 0.640 m is L₀/γ².'
    },
    {
      t: 'mc', d: 2,
      q: 'An electron (rest energy 0.511 MeV) moves at 0.800c. What is its kinetic energy?',
      o: ['0.341 MeV', '0.852 MeV', '0.164 MeV', '0.511 MeV'],
      k: 0,
      w: 'γ = 1/0.600 = 1.667, so K = (γ − 1)mc² = 0.667 × 0.511 = 0.341 MeV. 0.852 MeV is the total energy, and 0.164 MeV is ½mv², which is wrong at this speed.'
    },
    {
      t: 'mc', d: 3,
      q: 'Two photons, each of energy 3.00 MeV, travel at 90° to each other. What is the invariant mass of the pair, times c²?',
      o: ['4.24 MeV', '6.00 MeV', '0', '3.00 MeV'],
      k: 0,
      w: '(Mc²)² = (ΣE)² − (Σpc)² = 6.00² − (3.00² + 3.00²) = 18.0, so Mc² = 4.24 MeV. Photons moving in the same direction would give 0, and opposite directions would give 6.00 MeV.'
    },
    {
      t: 'sq', d: 1,
      q: 'A particle with a mean lifetime of 2.60 × 10⁻⁸ s at rest moves through a laboratory at 0.980c.',
      p: [
        { q: 'Calculate the Lorentz factor γ.', m: 1, ms: ['A1 γ = 1/√(1 − 0.980²) = 5.03'], n: [5.025189], u: '' },
        { q: 'Calculate its mean lifetime as measured in the laboratory.', m: 1, ms: ['A1 γτ = 5.03 × 2.60 × 10⁻⁸ = 1.31 × 10⁻⁷ s'], n: [1.306549e-7], u: 's' },
        { q: 'Calculate the mean distance it travels in the laboratory before decaying.', m: 2, ms: ['M1 distance = v × γτ', 'A1 = 0.980 × 3.00 × 10⁸ × 1.31 × 10⁻⁷ = 38.4 m'], n: [38.4125], u: 'm' }
      ]
    },
    {
      t: 'sq', d: 2,
      q: 'In frame S, event A is at x = 0, t = 0, and event B is at x = 900 m, t = 2.00 μs. Frame S′ moves at 0.600c along the positive x direction, and its origin matches that of S at event A.',
      p: [
        { q: 'Calculate the time of event B in S′.', m: 2, ms: ['M1 t′ = γ(t − vx/c²) with γ = 1.25', 'A1 t′ = 1.25 × (2.00 × 10⁻⁶ − 1.80 × 10⁻⁶) = 2.50 × 10⁻⁷ s'], n: [2.5e-7], u: 's' },
        { q: 'Calculate the position of event B in S′.', m: 2, ms: ['M1 x′ = γ(x − vt)', 'A1 x′ = 1.25 × (900 − 360) = 675 m'], n: [675], u: 'm' },
        { q: 'Could event A have caused event B? Explain using the interval between them.', m: 2, ms: ['B1 the interval (cΔt)² − Δx² = 600² − 900² is negative, so the separation is spacelike', 'B1 light could not travel 900 m in 2.00 μs, so no signal could link them and A cannot have caused B'] }
      ]
    },
    {
      t: 'sq', d: 2,
      q: 'Two spaceships approach the Earth from opposite directions, each moving at 0.700c relative to the Earth.',
      p: [
        { q: 'Calculate the speed of one ship as measured from the other, as a fraction of c.', m: 2, ms: ['M1 u = (0.700 + 0.700)/(1 + 0.700 × 0.700)', 'A1 u = 0.940c'], n: [0.939597], u: '' },
        { q: 'Light travels through still water at c/n, with n = 1.33. Using the velocity-addition formula, by how much does the speed of light increase, as seen from the bank, when the water flows at 5.00 m/s in the same direction as the light?', m: 2, ms: ['M1 u = (c/n + v)/(1 + v/(nc)), which is close to c/n + v(1 − 1/n²)', 'A1 the increase is 2.17 m/s'], n: [2.17338], u: 'm/s' }
      ]
    },
    {
      t: 'sq', d: 3,
      q: 'A gamma-ray photon strikes a proton at rest and makes a neutral pion: γ + p → p + π⁰. Take m<sub>p</sub>c² = 938 MeV and m<sub>π</sub>c² = 135 MeV.',
      p: [
        { q: 'Calculate the threshold energy of the photon.', m: 3, ms: ['M1 invariant mass squared before the collision: 938² + 2 × 938E', 'M1 set equal to (938 + 135)²', 'A1 E = 145 MeV'], n: [144.7148], u: 'MeV' },
        { q: 'Explain why the threshold energy is greater than the rest energy of the pion.', m: 2, ms: ['B1 the photon carries momentum, which must be conserved', 'B1 so the products must move after the collision, and part of the energy becomes their kinetic energy'] }
      ]
    },
    {
      t: 'sq', d: 3,
      q: 'An electron (rest energy 0.511 MeV) is accelerated from rest through a potential difference of 2.00 MV.',
      p: [
        { q: 'Calculate its Lorentz factor γ.', m: 1, ms: ['A1 γ = 1 + 2.00/0.511 = 4.91'], n: [4.913894], u: '' },
        { q: 'Calculate its speed as a fraction of c.', m: 1, ms: ['A1 β = √(1 − 1/γ²) = 0.979'], n: [0.979074], u: '' },
        { q: 'Calculate pc for the electron, in MeV.', m: 2, ms: ['M1 (pc)² = E² − (mc²)² with E = 2.511 MeV', 'A1 pc = 2.46 MeV'], n: [2.458455], u: 'MeV' }
      ]
    },
    {
      t: 'sq', d: 2,
      q: 'Light from a quasar shows a spectral line that is emitted at 121.6 nm in the laboratory. Treat the quasar as receding directly from us at 0.300c and use the relativistic Doppler shift.',
      p: [
        { q: 'Calculate the wavelength at which the line is observed.', m: 2, ms: ['M1 λ = λ₀√((1 + β)/(1 − β))', 'A1 λ = 121.6 × √(1.3/0.7) = 166 nm'], n: [165.7129], u: 'nm' },
        { q: 'Calculate the observed frequency of the line.', m: 1, ms: ['A1 f = c/λ = 1.81 × 10¹⁵ Hz'], n: [1.810360e15], u: 'Hz' }
      ]
    },
    {
      t: 'sq', d: 3,
      q: 'A pole 10.0 m long in its rest frame is carried at speed v along its length into a barn 8.00 m long, which has doors at both ends.',
      p: [
        { q: 'Calculate the speed, as a fraction of c, at which the pole is exactly 8.00 m long in the barn’s frame.', m: 2, ms: ['M1 γ = 10.0/8.00 = 1.25', 'A1 β = √(1 − 1/1.25²) = 0.600'], n: [0.6], u: '' },
        { q: 'In the pole’s frame the barn is only 6.40 m long, so the pole can never fit. Explain how both frames can be right about whether both doors can be shut at once with the pole inside.', m: 3, ms: ['B1 in the barn frame the two doors are shut at the same time, with the pole inside', 'B1 these two events are at different places, so in the pole frame they are not simultaneous', 'B1 in the pole frame the far door shuts and reopens as the front of the pole reaches it, and the near door shuts later, as the back enters, so the doors are never shut at the same time in that frame and both frames agree on every event'] }
      ]
    },
    {
      t: 'sq', d: 3,
      q: 'A positive pion at rest decays into a muon and a neutrino: π⁺ → μ⁺ + ν. Take m<sub>π</sub>c² = 139.6 MeV and m<sub>μ</sub>c² = 105.7 MeV, and treat the neutrino as massless.',
      p: [
        { q: 'Show that pc for each product is (m<sub>π</sub>² − m<sub>μ</sub>²)c²/2m<sub>π</sub>, and calculate it in MeV.', m: 3, ms: ['M1 equal and opposite momenta, with E_ν = pc', 'M1 energy: √((pc)² + (m_μc²)²) + pc = m_πc², then square to remove the root', 'A1 pc = 29.8 MeV'], n: [29.78392], u: 'MeV' },
        { q: 'Calculate the kinetic energy of the muon.', m: 2, ms: ['M1 E_μ = √(29.8² + 105.7²) = 109.8 MeV', 'A1 K = 109.8 − 105.7 = 4.12 MeV'], n: [4.116082], u: 'MeV' }
      ]
    }
  ]
};
