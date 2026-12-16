module.exports = {
  index: { s: 'W', t: 'Waves', d: 'Wave speed on a string, standing waves in strings and pipes, beats, the Doppler effect, decibels, and phase and group velocity.' },
  data: {
    ideas: [
      {
        h: 'How fast a wave runs along a string',
        p: [
          'A wave on a string is a shape that moves, while each bit of string only goes up and down. Two things set the speed: the tension <i>T</i>, which pulls a displaced bit back, and the mass per unit length μ, which resists being moved. A tighter string snaps back faster; a heavier string responds more slowly.',
          'Dimensions alone almost give the answer. Tension is a force, measured in kg m s⁻², and μ is measured in kg m⁻¹. The only way to combine them into a speed, in m s⁻¹, is the square root of <i>T</i> over μ. A full calculation with Newton’s second law shows that the number in front is exactly 1.'
        ],
        f: '<i>v</i> = √<span class="sq"><span class="fr"><span><i>T</i></span><span>μ</span></span></span>,<span class="q2"></span> <i>v</i> = <i>f</i>λ',
        x: {
          q: 'A string of length 0.650 m has a mass per unit length of 6.00 g/m and is under a tension of 150 N. Find the wave speed and the frequency of its fundamental.',
          s: [
            'Convert μ to SI: 6.00 g/m = 6.00 × 10⁻³ kg/m.',
            'v = √(T/μ) = √(150 ÷ 0.00600) = √25 000 = 158 m/s.',
            'In the fundamental the string is half a wavelength long, so λ = 2L = 1.30 m.',
            'f = v/λ = 158 ÷ 1.30 = 122 Hz.'
          ],
          a: '158 m/s; 122 Hz'
        }
      },
      {
        h: 'Standing waves: strings and pipes',
        p: [
          'Waves reflected back and forth between two ends add up to a standing wave, but only at frequencies where a whole number of loops fits. A fixed end of a string is a node. In a pipe, a closed end is a displacement node (the air cannot move into the wall) and an open end is a displacement antinode.',
          'A string fixed at both ends, or a pipe open at both ends, fits a whole number of half wavelengths, so every harmonic appears: f = nv/2L. A pipe closed at one end fits an odd number of quarter wavelengths, so only the odd harmonics appear: f = (2n − 1)v/4L.',
          'The antinode at an open end sits slightly outside the pipe, because the air just beyond the end still moves with the column. We allow for this with an end correction of about 0.6 times the radius of the pipe, added to the length for each open end.'
        ],
        f: '<i>f</i><sub><i>n</i></sub> = <span class="fr"><span><i>n</i><i>v</i></span><span>2<i>L</i></span></span><span class="q1"></span>(both ends alike),<span class="q2"></span> <i>f</i><sub><i>n</i></sub> = <span class="fr"><span>(2<i>n</i> − 1)<i>v</i></span><span>4<i>L</i></span></span><span class="q1"></span>(one end closed)',
        x: {
          q: 'A pipe 0.300 m long and 1.50 cm in radius is closed at one end. The speed of sound is 340 m/s. Find its fundamental frequency without and with the end correction.',
          s: [
            'The fundamental is a quarter wavelength, so without a correction f = v/4L = 340 ÷ 1.20 = 283 Hz.',
            'Only one end is open, so the effective length is L + 0.6r = 0.300 + 0.6 × 0.0150 = 0.309 m.',
            'f = 340 ÷ (4 × 0.309) = 275 Hz, about 3% lower.'
          ],
          a: '283 Hz without the correction; 275 Hz with it'
        }
      },
      {
        h: 'Beats: hearing a small difference in frequency',
        p: [
          'Two notes of nearly equal frequency drift in and out of step. When their crests line up the sound is loud; half a beat later they cancel. The loudness rises and falls at the difference of the two frequencies, so two notes at 440 Hz and 443 Hz give three beats every second.',
          'Beats tell you how far apart two frequencies are, but not which is higher. To find out, change one of them slightly in a known direction and see whether the beats speed up or slow down.'
        ],
        f: '<i>f</i><sub><span class="up">beat</span></sub> = |<i>f</i><sub>1</sub> − <i>f</i><sub>2</sub>|',
        x: {
          q: 'A string under a tension of 80.0 N gives 3 beats per second with a 440 Hz fork. Tightening it slightly makes the beats faster. What tension would put the string exactly in tune?',
          s: [
            'Tightening raises the string’s frequency. The beats got faster, so the string moved away from 440 Hz: it was already above, at 443 Hz.',
            'Since v = √(T/μ) and f is proportional to v, f is proportional to √T, so T is proportional to f².',
            'T = 80.0 × (440/443)² = 78.9 N.'
          ],
          a: 'Loosen it to 78.9 N'
        }
      },
      {
        h: 'The Doppler effect, and a double shift from a moving wall',
        p: [
          'Sound travels at a fixed speed v through the air, whoever made it. A source moving towards you squeezes its waves closer together, so the wavelength in the air shrinks to (v − u<sub>s</sub>)/f. An observer moving towards the source meets the crests more often, at a rate (v + u<sub>o</sub>)/λ. The two effects are different, so they need different formulas, and they combine as one fraction.',
          'A wall moving towards a stationary source and listener shifts the sound twice. First the wall is a moving observer that receives a raised frequency. Then it reflects that sound as a moving source, which raises it again. For a slow wall the total shift is close to 2u/v times the original frequency.'
        ],
        f: '<i>f</i>′ = <i>f</i> <span class="fr"><span><i>v</i> + <i>u</i><sub><span class="up">o</span></sub></span><span><i>v</i> − <i>u</i><sub><span class="up">s</span></sub></span></span><span class="q1"></span>(each moving towards the other),<span class="q2"></span> <i>f</i><sub><span class="up">echo</span></sub> = <i>f</i> <span class="fr"><span><i>v</i> + <i>u</i></span><span><i>v</i> − <i>u</i></span></span>',
        x: {
          q: 'A bat flies at 5.00 m/s straight towards a wall, calling at 40.0 kHz. The speed of sound is 340 m/s. What frequency does it hear in the echo?',
          s: [
            'The wall is a stationary observer of a moving source: it receives 40.0 × 340/(340 − 5.00) kHz.',
            'The wall re-emits this as a stationary source, and the bat is an observer moving towards it: multiply by (340 + 5.00)/340.',
            'The factors of 340 cancel, leaving f = 40.0 × 345/335 = 41.2 kHz.'
          ],
          a: '41.2 kHz, about 1.19 kHz above its call'
        }
      },
      {
        h: 'Intensity, the inverse-square law and decibels',
        p: [
          'Intensity is power per unit area. A small source radiating a power P evenly spreads it over a sphere of area 4πr², so the intensity falls as the inverse square of the distance.',
          'The ear responds to ratios of intensity, so we use a logarithmic scale. The sound level in decibels is ten times the logarithm of I over the threshold intensity of 10⁻¹² W/m². Multiplying the intensity by 10 adds 10 dB; doubling it adds 3 dB; doubling the distance from a point source takes off 6 dB.'
        ],
        f: '<i>I</i> = <span class="fr"><span><i>P</i></span><span>4π<i>r</i><sup>2</sup></span></span>,<span class="q2"></span> <i>L</i> = 10 <span class="up">log</span><sub>10</sub><span class="fr"><span><i>I</i></span><span><i>I</i><sub>0</sub></span></span>,<span class="q1"></span> <i>I</i><sub>0</sub> = 10<sup>−12</sup> W m<sup>−2</sup>',
        x: {
          q: 'A loudspeaker radiates 0.500 W of sound evenly in all directions. Find the sound level 10.0 m away.',
          s: [
            'I = P/(4πr²) = 0.500 ÷ (4π × 100) = 3.98 × 10⁻⁴ W/m².',
            'L = 10 log₁₀(3.98 × 10⁻⁴ ÷ 10⁻¹²) = 10 log₁₀(3.98 × 10⁸).',
            'L = 10 × 8.60 = 86.0 dB.'
          ],
          a: '86.0 dB'
        }
      },
      {
        h: 'Phase velocity and group velocity',
        p: [
          'A single endless sine wave moves at the phase velocity ω/k. But a real signal is a group of waves, and if the speed depends on the wavelength the medium is called dispersive. Then the envelope of the group, which carries the energy, moves at a different speed: the group velocity dω/dk.',
          'Waves on deep water obey ω² = gk. Then the phase velocity is √(g/k), and differentiating gives a group velocity of exactly half of it. Watch a group of waves from a boat: individual crests appear at the back of the group, run forward through it and die out at the front.'
        ],
        f: '<i>v</i><sub><span class="up">p</span></sub> = <span class="fr"><span>ω</span><span><i>k</i></span></span>,<span class="q1"></span> <i>v</i><sub><span class="up">g</span></sub> = <span class="fr"><span><span class="up">d</span>ω</span><span><span class="up">d</span><i>k</i></span></span>,<span class="q2"></span> ω = √<span class="sq"><i>g</i><i>k</i></span> ⇒ <i>v</i><sub><span class="up">g</span></sub> = ½<i>v</i><sub><span class="up">p</span></sub>',
        x: {
          q: 'Ocean swell on deep water has a period of 12.0 s. Find its wavelength, its phase velocity and its group velocity, and how long its energy takes to cross 1000 km.',
          s: [
            'Using ω = 2π/T and ω² = gk, the phase velocity is v = g/ω = gT/2π = 9.81 × 12.0 ÷ 6.283 = 18.7 m/s.',
            'λ = vT = gT²/2π = 225 m.',
            'The group velocity is half the phase velocity: 9.37 m/s.',
            'Time = 1.00 × 10⁶ ÷ 9.37 = 1.07 × 10⁵ s, which is about 29.7 hours.'
          ],
          a: '225 m; 18.7 m/s; 9.37 m/s; about 29.7 hours'
        }
      }
    ],
    qs: [
      {
        q: 'The tension in a stretched string is made four times as large. What happens to the speed of waves on it?',
        o: ['It doubles.', 'It is four times as large.', 'It halves.', 'It stays the same.'],
        a: 0,
        w: ['', 'The speed goes as the square root of the tension, not the tension itself.', 'More tension makes the string snap back faster, so the speed rises.', 'The speed depends on the tension through v = √(T/μ).'],
        e: 'v = √(T/μ), so four times the tension gives √4 = 2 times the speed.'
      },
      {
        q: 'A pipe closed at one end has a fundamental frequency of 200 Hz. Which of these is also one of its resonant frequencies?',
        o: ['600 Hz', '400 Hz', '300 Hz', '800 Hz'],
        a: 0,
        w: ['', 'A closed pipe has no even harmonics, so 400 Hz is missing.', 'Resonances are whole-number multiples of the fundamental, and 300 is 1.5 times 200.', 'A closed pipe has no even harmonics, so 800 Hz is missing.'],
        e: 'A closed pipe fits an odd number of quarter wavelengths, so its resonances are 200, 600, 1000 Hz and so on.'
      },
      {
        q: 'A source moving at speed u towards a still listener, or the listener moving at u towards a still source: which gives the higher pitch (u less than the speed of sound)?',
        o: ['The moving source.', 'The moving listener.', 'They give the same pitch.', 'It depends on the frequency of the source.'],
        a: 0,
        w: ['', 'The moving listener gets f(1 + u/v), which is less than f/(1 − u/v).', 'The air is a preferred frame for sound, so the two cases differ.', 'Both shifts are fixed fractions of the frequency.'],
        e: 'A moving source gives f/(1 − u/v); a moving listener gives f(1 + u/v). Since 1/(1 − x) is always bigger than 1 + x, the moving source wins.'
      },
      {
        q: 'Waves on deep water obey ω² = gk. How does the group velocity compare with the phase velocity?',
        o: ['It is half the phase velocity.', 'It equals the phase velocity.', 'It is twice the phase velocity.', 'It is √2 times the phase velocity.'],
        a: 0,
        w: ['', 'They are equal only when the medium is not dispersive.', 'On deep water the longer waves are faster, so the group falls behind its crests rather than running ahead of them.', 'Differentiating √(gk) gives a factor of a half, not √2.'],
        e: 'ω = √(gk), so dω/dk = ½√(g/k), which is half of ω/k = √(g/k).'
      }
    ]
  },
  lesson: {
    big: 'Every wave, from a guitar string to an ocean swell, is described by the same few ideas: a speed set by the medium, reflections that build standing waves, and shifts in frequency when things move. Olympiad problems mix these with care about which frame you are in and what exactly is moving.',
    sec: [
      {
        h: 'The wave equation and the speed of a wave on a string',
        p: [
          'Take a small piece of string of length Δx. If the string is curved, the tension pulls on the two ends of the piece in slightly different directions, and the net sideways force is T times the change in slope. Newton’s second law for the piece then gives μ ∂²y/∂t² = T ∂²y/∂x². This is the wave equation, and any shape that moves without changing at a speed √(T/μ) solves it.',
          'A quick check by dimensions is always worth doing. T/μ has units of (kg m s⁻²)/(kg m⁻¹) = m² s⁻², the square of a speed. Dimensional analysis cannot give the number in front, but here it turns out to be exactly 1.'
        ],
        eq: '<span class="fr"><span>∂<sup>2</sup><i>y</i></span><span>∂<i>t</i><sup>2</sup></span></span> = <i>v</i><sup>2</sup> <span class="fr"><span>∂<sup>2</sup><i>y</i></span><span>∂<i>x</i><sup>2</sup></span></span>,<span class="q2"></span> <i>v</i> = √<span class="sq"><span class="fr"><span><i>T</i></span><span>μ</span></span></span>'
      },
      {
        h: 'Standing waves on strings and in pipes',
        p: [
          'A standing wave is two equal waves travelling in opposite directions. Its nodes are half a wavelength apart, and so are its antinodes. The boundary conditions decide which wavelengths fit.',
          'A string fixed at both ends has nodes at both ends, so L = nλ/2 and f = nv/2L. A pipe open at both ends has antinodes at both ends, which gives the same rule. A pipe closed at one end has a node at the closed end and an antinode at the open end, so L = (2n − 1)λ/4, and only odd harmonics are present. This is why a closed pipe sounds hollow, like a clarinet.',
          'For an open end, add an end correction of about 0.6r to the length. In a resonance tube experiment, two successive resonance lengths differ by exactly half a wavelength, so the unknown end correction cancels in their difference.'
        ],
        eq: '<i>L</i> = <i>n</i><span class="fr"><span>λ</span><span>2</span></span><span class="q1"></span>(string, open pipe),<span class="q2"></span> <i>L</i> + 0.6<i>r</i> = (2<i>n</i> − 1)<span class="fr"><span>λ</span><span>4</span></span><span class="q1"></span>(closed pipe)',
        box: '<b>Quick test.</b> Count the quarter wavelengths. Two nodes or two antinodes at the ends means an even number of quarters, so every harmonic fits. A node at one end and an antinode at the other means an odd number, so only odd harmonics fit.'
      },
      {
        h: 'Beats',
        p: [
          'Adding two waves of frequencies f₁ and f₂ with equal amplitudes gives a wave at the average frequency, multiplied by a slow envelope cos(π(f₁ − f₂)t). The ear hears the loudness, which peaks twice in every cycle of that envelope, so the beat frequency is |f₁ − f₂|.',
          'Musicians tune by listening for the beats to slow down and vanish. To tell which note is higher, change one by a small known amount and see whether the beats speed up or slow down.'
        ],
        eq: '<span class="up">sin</span> 2π<i>f</i><sub>1</sub><i>t</i> + <span class="up">sin</span> 2π<i>f</i><sub>2</sub><i>t</i> = 2 <span class="up">cos</span> π(<i>f</i><sub>1</sub> − <i>f</i><sub>2</sub>)<i>t</i> · <span class="up">sin</span> π(<i>f</i><sub>1</sub> + <i>f</i><sub>2</sub>)<i>t</i>'
      },
      {
        h: 'The Doppler effect for sound',
        p: [
          'For sound there is a preferred frame: the air. A source moving at u<sub>s</sub> towards you emits each crest a distance u<sub>s</sub>/f closer than the last, so the wavelength in the air is (v − u<sub>s</sub>)/f. An observer moving at u<sub>o</sub> towards the source sweeps through the waves at a relative speed v + u<sub>o</sub>, so meets crests at (v + u<sub>o</sub>)/λ. Put the two together and you get one formula. Use the sign that raises the frequency when the two approach, and the other sign when they separate.',
          'Reflection from a moving object happens in two stages. First the reflector receives the sound as a moving observer, then it sends it back out as a moving source. For a reflector approaching at u, the factor is (v + u)/(v − u), which is about 1 + 2u/v when u is small. Bats, ultrasound scanners that measure blood flow, and police radar all use this double shift. The emitted and returning signals are mixed and the beat frequency gives the speed.',
          'Only the component of velocity along the line joining source and observer counts. A source moving across your line of sight gives no first-order shift at the moment it passes closest.'
        ],
        eq: '<i>f</i>′ = <i>f</i> <span class="fr"><span><i>v</i> ± <i>u</i><sub><span class="up">o</span></sub></span><span><i>v</i> ∓ <i>u</i><sub><span class="up">s</span></sub></span></span>,<span class="q2"></span> Δ<i>f</i><sub><span class="up">echo</span></sub> ≈ <span class="fr"><span>2<i>u</i></span><span><i>v</i></span></span> <i>f</i>',
        warn: '<b>Do not mix up source and observer.</b> The two formulas agree only to first order in u/v. Near the speed of sound they are completely different: a source moving at the speed of sound piles all its crests into a shock wave, while an observer moving at that speed just hears twice the frequency.'
      },
      {
        h: 'Intensity and decibels',
        p: [
          'A point source of power P spreads its energy over spheres, so the intensity at distance r is P/(4πr²). The amplitude of the wave falls as 1/r, because intensity goes as amplitude squared.',
          'The sound level is L = 10 log₁₀(I/I₀) with I₀ = 10⁻¹² W/m². Because it is a logarithm, levels do not simply add. Two equal sources that are not in step give twice the intensity, which is 3 dB more, not twice the decibels. A change in level ΔL means an intensity ratio of 10 to the power ΔL/10.'
        ],
        eq: '<i>L</i><sub>2</sub> − <i>L</i><sub>1</sub> = 10 <span class="up">log</span><sub>10</sub><span class="fr"><span><i>I</i><sub>2</sub></span><span><i>I</i><sub>1</sub></span></span> = 20 <span class="up">log</span><sub>10</sub><span class="fr"><span><i>r</i><sub>1</sub></span><span><i>r</i><sub>2</sub></span></span>'
      },
      {
        h: 'Dispersion: phase velocity and group velocity',
        p: [
          'Add two waves with slightly different values of ω and k. The result is a fast carrier wave moving at ω/k inside a slow envelope moving at Δω/Δk. In the limit, the envelope moves at the group velocity dω/dk, and that is the speed at which energy and information travel.',
          'For deep-water waves, ω² = gk, so the phase velocity is √(g/k) = gT/2π and the group velocity is half of that. Long waves travel fastest. After a distant storm, the longest-period swell arrives first and the shorter periods follow, and the delay between them tells you how far away the storm was.'
        ],
        eq: '<i>v</i><sub><span class="up">p</span></sub> = <span class="fr"><span><i>g</i><i>T</i></span><span>2π</span></span>,<span class="q2"></span> <i>v</i><sub><span class="up">g</span></sub> = <span class="fr"><span><i>g</i><i>T</i></span><span>4π</span></span>,<span class="q2"></span> λ = <span class="fr"><span><i>g</i><i>T</i><sup>2</sup></span><span>2π</span></span>'
      }
    ],
    derive: [
      { say: 'Ride along with a pulse on a string at its speed v. In this frame the pulse shape stands still, and the string flows through it at speed v to the left.', why: 'Newton’s laws hold in any frame moving at a steady velocity, and in this frame the motion is steady.' },
      { say: 'Near the top of the pulse, the string is curved like an arc of a circle of radius R. Take a short piece of it that subtends an angle 2θ at the centre. Its length is 2Rθ and its mass is 2μRθ.' },
      { say: 'This piece is moving at speed v round a circle of radius R, so it needs a net force of mass times v²/R towards the centre.', eq: '<i>F</i><sub><span class="up">needed</span></sub> = <span class="fr"><span>(2μ<i>R</i>θ)<i>v</i><sup>2</sup></span><span><i>R</i></span></span> = 2μθ<i>v</i><sup>2</sup>' },
      { say: 'The tension T pulls on each end of the piece along the string. Each pull is tilted by θ towards the centre, so together they give a net inward force of 2T sin θ, which is about 2Tθ for a small piece.', eq: '<i>F</i><sub><span class="up">tension</span></sub> = 2<i>T</i> <span class="up">sin</span>θ ≈ 2<i>T</i>θ' },
      { say: 'Set the two equal. The angle and the radius both cancel, so the result holds for any shape of pulse.', eq: '2<i>T</i>θ = 2μθ<i>v</i><sup>2</sup> ⇒ <i>v</i> = √<span class="sq"><span class="fr"><span><i>T</i></span><span>μ</span></span></span>', why: 'Every pulse travels at the same speed, so a pulse keeps its shape: the string is not dispersive.' }
    ],
    keys: [
      'The speed of waves on a string is <span class="m"><i>v</i> = √<span class="sq"><i>T</i>/μ</span></span>, and a dimensional argument gives the same form.',
      'A string, or a pipe open at both ends, has every harmonic, <span class="m"><i>f</i> = <i>n</i><i>v</i>/2<i>L</i></span>. A pipe closed at one end has only odd ones, <span class="m"><i>f</i> = (2<i>n</i> − 1)<i>v</i>/4<i>L</i></span>. Open ends need an end correction of about 0.6r.',
      'Beats occur at <span class="m">|<i>f</i><sub>1</sub> − <i>f</i><sub>2</sub>|</span>. Change one frequency slightly to learn which is higher.',
      'Doppler for sound: <span class="m"><i>f</i>′ = <i>f</i>(<i>v</i> ± <i>u</i><sub><span class="up">o</span></sub>)/(<i>v</i> ∓ <i>u</i><sub><span class="up">s</span></sub>)</span>. A moving reflector shifts the frequency twice, by about 2u/v.',
      'Intensity falls as 1/r² from a point source. Ten times the intensity is 10 dB more, double is 3 dB more, and doubling the distance costs 6 dB.',
      'Energy travels at the group velocity <span class="m">dω/d<i>k</i></span>. For deep water it is half the phase velocity.'
    ],
    worked: [
      {
        q: 'The A string of a bass guitar has a vibrating length of 0.648 m and a fundamental of 110 Hz. Its mass per unit length is 5.50 g/m. Find the tension, and say which harmonic of this string lies closest to 440 Hz.',
        steps: [
          'In the fundamental, λ = 2L = 1.296 m, so v = fλ = 110 × 1.296 = 143 m/s.',
          'From v = √(T/μ), T = μv² = 0.00550 × 142.6² = 112 N.',
          'Every harmonic is present on a string, at whole-number multiples of 110 Hz. Since 440 = 4 × 110, the fourth harmonic is exactly at 440 Hz.'
        ],
        ans: 'T = 112 N; the fourth harmonic is at 440 Hz.'
      },
      {
        q: 'An ultrasonic parking sensor at rest sends out 40.0 kHz and picks up the echo from a car driving straight towards it. The echo is at 42.0 kHz. The speed of sound is 340 m/s. How fast is the car moving?',
        steps: [
          'The car is a moving reflector, so the echo has the double shift: f<sub>echo</sub>/f = (v + u)/(v − u).',
          'Let r = 42.0/40.0 = 1.05. Then r(v − u) = v + u, which rearranges to u = v(r − 1)/(r + 1).',
          'u = 340 × 0.05 ÷ 2.05 = 8.29 m/s.',
          'Check with the small-speed rule: Δf/f ≈ 2u/v = 2 × 8.29 ÷ 340 = 0.049, close to the 0.050 measured.'
        ],
        ans: '8.29 m/s'
      },
      {
        q: 'After a storm far out at sea, swell of period 16.0 s reaches a beach. Swell of period 12.0 s from the same storm arrives 10.0 hours later. Treating the ocean as deep and the storm as a single event, how far away was the storm?',
        steps: [
          'Energy travels at the group velocity, which for deep water is v<sub>g</sub> = gT/4π. So the longer period arrives first.',
          'If the distance is D, the arrival times are 4πD/(gT). The difference is Δt = (4πD/g)(1/12.0 − 1/16.0) = (4πD/g) × (1/48.0).',
          'Rearrange: D = Δt × g × 48.0/(4π) = 36 000 × 9.81 × 48.0 ÷ 12.57.',
          'D = 1.35 × 10⁶ m, which is about 1350 km.'
        ],
        ans: 'About 1.35 × 10⁶ m (1350 km)'
      }
    ],
    mistakes: [
      ['Taking the wavelength of a string’s fundamental to be the length of the string.', 'The fundamental is half a wavelength, so λ = 2L. For a pipe closed at one end it is a quarter wavelength, so λ = 4L.'],
      ['Giving a pipe closed at one end every harmonic.', 'A node at one end and an antinode at the other fits only odd numbers of quarter wavelengths, so only odd harmonics exist.'],
      ['Using the same Doppler formula for a moving source and a moving observer.', 'For sound the air is a preferred frame. A moving source changes the wavelength; a moving observer changes the rate at which crests are met. The formulas differ beyond first order.'],
      ['Adding decibels: two 80 dB sources make 160 dB.', 'Add intensities, not levels. Doubling the intensity adds 10 log₁₀2 = 3 dB, so the pair gives 83 dB.'],
      ['Saying energy travels at the phase velocity.', 'Energy and signals travel with the envelope, at the group velocity dω/dk. For deep water that is half the phase velocity.']
    ],
    exam: [
      {
        q: 'A steel wire 0.500 m long with a mass of 1.50 g is clamped at both ends under a tension of 125 N. (a) Find the speed of transverse waves on the wire and its fundamental frequency. (b) The wire is sounded together with a 200 Hz tuning fork. What beat frequency is heard? (c) What tension would remove the beats? (d) A tube closed at its lower end resonates in its fundamental with the wire. Ignoring the end correction, how long is the air column? The speed of sound is 343 m/s.',
        m: 8,
        sol: [
          '(a) μ = 1.50 × 10⁻³ ÷ 0.500 = 3.00 × 10⁻³ kg/m. Then v = √(125 ÷ 0.00300) = 204 m/s.',
          'The fundamental has λ = 2L = 1.00 m, so f = v/λ = 204 Hz.',
          '(b) The beat frequency is 204.1 − 200 = 4.12 Hz.',
          '(c) Frequency is proportional to √T, so T = 125 × (200 ÷ 204.1)² = 120 N.',
          '(d) A closed tube in its fundamental holds a quarter wavelength of sound. λ = 343 ÷ 204.1 = 1.68 m, so L = λ/4 = 0.420 m.'
        ]
      },
      {
        q: 'A tuning fork of frequency 512 Hz is carried at 2.00 m/s directly away from a listener and towards a large flat wall. The speed of sound is 340 m/s. (a) Find the frequency the listener hears directly from the fork. (b) Find the frequency of the sound reflected from the wall, as heard by the listener. (c) Find the beat frequency. (d) Explain why the listener hears beats even though only one source is sounding. (e) Roughly how fast must the fork move for the beats to reach 10 Hz?',
        m: 9,
        sol: [
          '(a) The fork is a source moving away from the listener: f₁ = 512 × 340 ÷ (340 + 2.00) = 509 Hz.',
          '(b) The fork moves towards the wall, so the wall receives 512 × 340 ÷ (340 − 2.00) = 515 Hz. The wall and the listener are both at rest, so the listener hears 515 Hz in the reflection.',
          '(c) The beat frequency is 515.03 − 509.01 = 6.02 Hz.',
          '(d) The listener hears two waves: one straight from the fork, lowered because the fork recedes, and one from the wall, raised because the fork approaches the wall. They have slightly different frequencies, so they drift in and out of step and the loudness rises and falls.',
          '(e) For small speeds the beat frequency is about 2fu/v. Setting 2 × 512 × u ÷ 340 = 10 gives u = 3.32 m/s.'
        ]
      }
    ]
  },
  bank: [
    {
      t: 'mc', d: 1,
      q: 'A string has tension T and mass per unit length μ. Which combination has the dimensions of a speed?',
      o: ['√(T/μ)', '√(Tμ)', 'T/μ', '√(μ/T)'],
      k: 0,
      w: 'T is in kg m s⁻² and μ is in kg m⁻¹, so T/μ is in m² s⁻². Its square root is a speed.'
    },
    {
      t: 'mc', d: 2,
      q: 'A pipe 0.850 m long is closed at one end. The speed of sound is 340 m/s and end corrections are ignored. Which of these is not one of its resonant frequencies?',
      o: ['200 Hz', '100 Hz', '300 Hz', '500 Hz'],
      k: 0,
      w: 'The fundamental is v/4L = 340 ÷ 3.40 = 100 Hz, and only odd multiples follow: 100, 300, 500 Hz. 200 Hz would be the second harmonic, which a closed pipe does not have.'
    },
    {
      t: 'mc', d: 2,
      q: 'One machine on its own gives a sound level of 70.0 dB at a point. A second identical machine, not in step with the first, is switched on beside it. What is the new level?',
      o: ['73.0 dB', '140 dB', '76.0 dB', '70.0 dB'],
      k: 0,
      w: 'The intensities add, so the intensity doubles. The level rises by 10 log₁₀2 = 3.01 dB, giving 73.0 dB.'
    },
    {
      t: 'mc', d: 3,
      q: 'Two trains of deep-water waves have wavelengths λ and 4λ. What is the ratio of the group velocity of the longer waves to that of the shorter ones?',
      o: ['2', '4', '½', '1'],
      k: 0,
      w: 'For deep water, v_g = ½√(g/k) = ½√(gλ/2π), which is proportional to √λ. Four times the wavelength gives √4 = 2 times the group velocity.'
    },
    {
      t: 'sq', d: 1,
      q: 'A wire 0.900 m long with a mass of 4.50 g is fixed at both ends and stretched to a tension of 200 N.',
      p: [
        { q: 'Calculate the mass per unit length of the wire.', m: 1, ms: ['B1 μ = 4.50 × 10⁻³ ÷ 0.900 = 5.00 × 10⁻³ kg/m'], n: [0.005], u: 'kg/m' },
        { q: 'Calculate the speed of transverse waves on the wire.', m: 2, ms: ['M1 v = √(T/μ) = √(200 ÷ 0.00500)', 'A1 v = 200 m/s'], n: [200], u: 'm/s' },
        { q: 'Calculate the frequency of the third harmonic.', m: 2, ms: ['M1 f₃ = 3v/2L', 'A1 f₃ = 3 × 200 ÷ 1.80 = 333 Hz'], n: [333.3333333], u: 'Hz' }
      ]
    },
    {
      t: 'sq', d: 2,
      q: 'In a resonance tube experiment, a 480 Hz tuning fork is held over a tube whose lower end is closed by water. The first resonance is heard when the air column is 0.170 m long, and the second when it is 0.528 m long.',
      p: [
        { q: 'Calculate the wavelength of the sound.', m: 2, ms: ['M1 successive resonances differ by λ/2', 'A1 λ = 2 × (0.528 − 0.170) = 0.716 m'], n: [0.716], u: 'm' },
        { q: 'Calculate the speed of sound.', m: 1, ms: ['A1 v = fλ = 480 × 0.716 = 344 m/s'], n: [343.68], u: 'm/s' },
        { q: 'Calculate the end correction.', m: 2, ms: ['M1 L₁ + e = λ/4', 'A1 e = 0.179 − 0.170 = 0.00900 m'], n: [0.009], u: 'm' },
        { q: 'Explain why using the difference between the two lengths gives the speed of sound without knowing the end correction.', m: 2, ms: ['B1 the same end correction is added to both resonance lengths', 'B1 so it cancels when the lengths are subtracted, leaving exactly half a wavelength'] }
      ]
    },
    {
      t: 'sq', d: 2,
      q: 'A piano string is sounded with a 262 Hz tuning fork, and 4 beats per second are heard. A small piece of putty is stuck to the string, adding to its mass, and the beats slow to 2 per second.',
      p: [
        { q: 'Explain what the change in the beats shows, and state the original frequency of the string.', m: 3, ms: ['B1 adding mass increases μ and lowers the speed, so it lowers the frequency of the string', 'B1 the beats slowed, so the string moved closer to the fork and must have been above it', 'B1 the original frequency was 266 Hz'] },
        { q: 'Without the putty, by what percentage must the tension be reduced to tune the string to 262 Hz?', m: 2, ms: ['M1 T is proportional to f², so T_new/T = (262/266)² = 0.970', 'A1 a reduction of 2.98 %'], n: [2.9849], u: '%' }
      ]
    },
    {
      t: 'sq', d: 2,
      q: 'A train sounding a 600 Hz horn moves at 30.0 m/s along a straight track. A car drives at 20.0 m/s along a road beside the track, in the opposite direction, so that they approach, pass and then separate. The speed of sound is 340 m/s and the air is still.',
      p: [
        { q: 'Calculate the frequency heard in the car as they approach.', m: 2, ms: ['M1 f′ = f(v + u_o)/(v − u_s) = 600 × 360 ÷ 310', 'A1 f′ = 697 Hz'], n: [696.774], u: 'Hz' },
        { q: 'Calculate the frequency heard in the car after they have passed.', m: 2, ms: ['M1 f′ = f(v − u_o)/(v + u_s) = 600 × 320 ÷ 370', 'A1 f′ = 519 Hz'], n: [518.919], u: 'Hz' }
      ]
    },
    {
      t: 'sq', d: 3,
      q: 'A Doppler ultrasound probe sends 5.00 MHz waves into an artery and picks up the echo from blood cells moving at 0.200 m/s directly towards the probe. The speed of sound in blood is 1540 m/s.',
      p: [
        { q: 'Calculate the difference between the frequency of the echo and the frequency sent out.', m: 3, ms: ['M1 the moving cells reflect with a double shift, f_echo = f(v + u)/(v − u)', 'M1 Δf = f × 2u/(v − u)', 'A1 Δf = 1.30 × 10³ Hz'], n: [1298.87], u: 'Hz' },
        { q: 'The beam actually meets the flow at 60.0° to the direction of the blood. Explain how this changes the shift, and give its new value.', m: 2, ms: ['B1 only the component of velocity along the beam counts, u cos 60.0°', 'B1 so the shift halves, to about 649 Hz'] }
      ]
    },
    {
      t: 'sq', d: 2,
      q: 'A jet engine on a test stand gives a sound level of 120 dB at a distance of 50.0 m. Treat it as a point source radiating evenly in all directions, and ignore absorption by the air.',
      p: [
        { q: 'Calculate the intensity at 50.0 m.', m: 1, ms: ['A1 I = 10⁻¹² × 10¹² = 1.00 W/m²'], n: [1], u: 'W/m2' },
        { q: 'Calculate the total sound power of the engine.', m: 2, ms: ['M1 P = I × 4πr²', 'A1 P = 4π × 50.0² = 3.14 × 10⁴ W'], n: [31415.93], u: 'W' },
        { q: 'At what distance does the level fall to 80.0 dB?', m: 2, ms: ['M1 40 dB less is an intensity 10⁴ times smaller, so r is 10² times larger', 'A1 r = 5.00 × 10³ m'], n: [5000], u: 'm' }
      ]
    },
    {
      t: 'sq', d: 3,
      q: 'Waves of wavelength 100 m travel across deep ocean, where ω² = gk.',
      p: [
        { q: 'Calculate the phase velocity of the waves.', m: 2, ms: ['M1 v_p = √(g/k) = √(gλ/2π)', 'A1 v_p = 12.5 m/s'], n: [12.4952], u: 'm/s' },
        { q: 'Calculate their period.', m: 1, ms: ['A1 T = λ/v_p = 8.00 s'], n: [8.00305], u: 's' },
        { q: 'How long does the energy of these waves take to cross 500 km of ocean? Give your answer in hours.', m: 2, ms: ['M1 energy moves at v_g = ½v_p = 6.25 m/s', 'A1 t = 5.00 × 10⁵ ÷ 6.25 = 8.00 × 10⁴ s, about 22.2 hours'], n: [22.2307], u: 'h' },
        { q: 'A surfer watching a group of these waves sees crests appear at the back of the group and vanish at the front. Explain why.', m: 2, ms: ['B1 the crests move at the phase velocity, which is twice the group velocity', 'B1 so they overtake the envelope, growing at the back of the group and dying out at the front'] }
      ]
    },
    {
      t: 'sq', d: 3,
      q: 'A string 1.20 m long is fixed at both ends under a tension of 90.0 N. When it is driven at 120 Hz it vibrates in three loops.',
      p: [
        { q: 'Calculate the wavelength of the waves on the string.', m: 1, ms: ['B1 three loops make 1.5 wavelengths, so λ = 0.800 m'], n: [0.8], u: 'm' },
        { q: 'Calculate the wave speed.', m: 1, ms: ['B1 v = fλ = 120 × 0.800 = 96.0 m/s'], n: [96], u: 'm/s' },
        { q: 'Calculate the mass per unit length of the string.', m: 2, ms: ['M1 μ = T/v²', 'A1 μ = 90.0 ÷ 96.0² = 9.77 × 10⁻³ kg/m'], n: [0.009765625], u: 'kg/m' },
        { q: 'At what tension, with the same 120 Hz driver, would the string vibrate in two loops?', m: 2, ms: ['M1 two loops means λ = 1.20 m, so v = 144 m/s', 'A1 T = μv² = 0.009766 × 144² = 203 N'], n: [202.5], u: 'N' }
      ]
    }
  ]
};
