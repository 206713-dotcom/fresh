module.exports = {
  index: { s: 'W', t: 'Optics', d: 'Fermat’s principle, refraction and optical fibres, lenses and instruments, thin films, slits and gratings, and the limit of resolution.' },
  data: {
    ideas: [
      {
        h: 'Fermat’s principle: light takes the quickest path',
        p: [
          'Light travels from one point to another along the path that takes the least time. More exactly, the time is stationary: a small change in the path does not change the time to first order. This one principle gives both laws of geometrical optics.',
          'For reflection, the quickest route from A to a mirror and on to B is a straight line to the mirror image of B, which makes the angles of incidence and reflection equal. For refraction, light in a slower medium is worth avoiding, so the path bends to spend less distance there. Minimising the time gives Snell’s law, with the refractive index n = c/v.'
        ],
        f: '<i>n</i><sub>1</sub> <span class="up">sin</span>θ<sub>1</sub> = <i>n</i><sub>2</sub> <span class="up">sin</span>θ<sub>2</sub>,<span class="q2"></span> <i>n</i> = <span class="fr"><span><i>c</i></span><span><i>v</i></span></span>',
        x: {
          q: 'A ray in air meets a water surface (n = 1.33) at 40.0° to the normal. Find the angle of refraction and the speed of light in the water.',
          s: [
            'Snell’s law: sin θ₂ = sin 40.0° ÷ 1.33 = 0.643 ÷ 1.33 = 0.483.',
            'θ₂ = 28.9°, so the ray bends towards the normal.',
            'v = c/n = 3.00 × 10⁸ ÷ 1.33 = 2.26 × 10⁸ m/s.'
          ],
          a: '28.9°; 2.26 × 10⁸ m/s'
        }
      },
      {
        h: 'Total internal reflection and optical fibres',
        p: [
          'Going from a denser medium to a less dense one, the ray bends away from the normal. At the critical angle the refracted ray skims along the surface, and beyond it all the light is reflected. The critical angle satisfies sin θ<sub>c</sub> = n₂/n₁, which only makes sense when n₁ is bigger than n₂.',
          'An optical fibre has a core of index n₁ inside a cladding of slightly lower index n₂. A ray entering the end face is trapped only if it then meets the side wall beyond the critical angle. Working back through Snell’s law at the end face, the largest acceptance angle in air satisfies sin θ<sub>max</sub> = √(n₁² − n₂²). This number is called the numerical aperture.'
        ],
        f: '<span class="up">sin</span>θ<sub><span class="up">c</span></sub> = <span class="fr"><span><i>n</i><sub>2</sub></span><span><i>n</i><sub>1</sub></span></span>,<span class="q2"></span> <span class="up">NA</span> = <span class="up">sin</span>θ<sub><span class="up">max</span></sub> = √<span class="sq"><i>n</i><sub>1</sub><sup>2</sup> − <i>n</i><sub>2</sub><sup>2</sup></span>',
        x: {
          q: 'A fibre has a core of index 1.48 and a cladding of index 1.46. Find the critical angle at the core–cladding boundary, the numerical aperture and the acceptance angle in air.',
          s: [
            'sin θ<sub>c</sub> = 1.46 ÷ 1.48 = 0.986, so θ<sub>c</sub> = 80.6°. Rays must hit the wall at a glancing angle.',
            'NA = √(1.48² − 1.46²) = √(2.1904 − 2.1316) = √0.0588 = 0.242.',
            'θ<sub>max</sub> = sin⁻¹ 0.242 = 14.0°.'
          ],
          a: '80.6°; 0.242; 14.0°'
        }
      },
      {
        h: 'Thin lenses and mirrors, with a clear sign convention',
        p: [
          'We use the real-is-positive convention. Distances from the lens or mirror to real objects and real images are positive; distances to virtual ones are negative. A converging lens and a concave mirror have a positive focal length; a diverging lens and a convex mirror have a negative one. A mirror’s focal length is half its radius of curvature.',
          'With this convention one equation serves for all of them: 1/u + 1/v = 1/f. The linear magnification is m = −v/u, and a negative m means the image is upside down. For two lenses in a row, the image formed by the first lens is the object for the second. If that image lies beyond the second lens, it is a virtual object, and its distance is negative.'
        ],
        f: '<span class="fr"><span>1</span><span><i>u</i></span></span> + <span class="fr"><span>1</span><span><i>v</i></span></span> = <span class="fr"><span>1</span><span><i>f</i></span></span>,<span class="q2"></span> <i>m</i> = −<span class="fr"><span><i>v</i></span><span><i>u</i></span></span>',
        x: {
          q: 'A converging lens of focal length 10.0 cm is placed 40.0 cm in front of a second converging lens of focal length 20.0 cm. An object stands 15.0 cm in front of the first lens. Find the final image and the overall magnification.',
          s: [
            'First lens: 1/v₁ = 1/10.0 − 1/15.0 = 1/30.0, so v₁ = 30.0 cm, a real image with m₁ = −30.0/15.0 = −2.00.',
            'This image is 40.0 − 30.0 = 10.0 cm in front of the second lens, so u₂ = 10.0 cm.',
            'Second lens: 1/v₂ = 1/20.0 − 1/10.0 = −1/20.0, so v₂ = −20.0 cm. The image is virtual, 20.0 cm in front of the second lens.',
            'm₂ = −(−20.0)/10.0 = +2.00, so the overall magnification is m₁m₂ = −4.00: four times the size and upside down.'
          ],
          a: 'A virtual image 20.0 cm in front of the second lens, magnified −4.00'
        }
      },
      {
        h: 'The magnifying glass and the telescope',
        p: [
          'What matters for the eye is the angle an object takes up, not its size. Without help, the best you can do is hold the object at the near point, D = 25 cm. A converging lens of focal length f lets you hold it at the focal point instead, and the image goes to infinity. The angular magnification is then D/f.',
          'An astronomical telescope uses an objective of long focal length f<sub>o</sub> to form a real image of a distant object at its focal point, and an eyepiece of short focal length f<sub>e</sub> as a magnifying glass to view it. In normal adjustment the final image is at infinity, the lenses are f<sub>o</sub> + f<sub>e</sub> apart, and the angular magnification is f<sub>o</sub>/f<sub>e</sub>.'
        ],
        f: '<i>M</i><sub><span class="up">glass</span></sub> = <span class="fr"><span><i>D</i></span><span><i>f</i></span></span>,<span class="q2"></span> <i>M</i><sub><span class="up">telescope</span></sub> = <span class="fr"><span><i>f</i><sub><span class="up">o</span></sub></span><span><i>f</i><sub><span class="up">e</span></sub></span></span>',
        x: {
          q: 'A telescope has an objective of focal length 1.20 m and an eyepiece of focal length 2.50 cm. The Moon takes up 0.52° to the naked eye. How long is the telescope in normal adjustment, and how big does the Moon look through it?',
          s: [
            'Length = f<sub>o</sub> + f<sub>e</sub> = 1.20 + 0.025 = 1.23 m (1.225 m).',
            'M = f<sub>o</sub>/f<sub>e</sub> = 1.20 ÷ 0.0250 = 48.0.',
            'The Moon’s image takes up 48.0 × 0.52° = 25°.'
          ],
          a: '1.23 m long; the Moon appears about 25° across'
        }
      },
      {
        h: 'Thin films and the half-wave rule',
        p: [
          'Light reflected from the top and from the bottom of a thin film interferes. The second ray travels an extra distance 2t inside the film, which is an extra optical path of 2nt at normal incidence.',
          'There is one more effect. A reflection off a medium of higher refractive index flips the wave over, which is the same as an extra half wavelength of path. A reflection off a lower index does not. So count the flips. If exactly one of the two reflections is flipped, bright reflection needs 2nt = (m + ½)λ. If both or neither are flipped, bright reflection needs 2nt = mλ.'
        ],
        f: '<span class="up">one flip:</span> 2<i>n</i><i>t</i> = (<i>m</i> + ½)λ <span class="up">bright</span>,<span class="q2"></span> <span class="up">two flips or none:</span> 2<i>n</i><i>t</i> = <i>m</i>λ <span class="up">bright</span>',
        x: {
          q: 'A camera lens (n = 1.52) is coated with magnesium fluoride (n = 1.38) to stop reflection of 550 nm light. What is the thinnest coating that works?',
          s: [
            'Air to coating: higher index, so flipped. Coating to glass: higher index again, so also flipped. Both flips cancel.',
            'For the two reflections to cancel, the extra path must be half a wavelength: 2nt = λ/2.',
            't = λ/(4n) = 550 ÷ (4 × 1.38) = 99.6 nm.'
          ],
          a: '99.6 nm, a quarter of the wavelength inside the coating'
        }
      },
      {
        h: 'Slits, gratings and the limit of resolution',
        p: [
          'Two slits a distance d apart make bright fringes where the path difference d sin θ is a whole number of wavelengths. On a screen a distance D away, at small angles, the fringes are λD/d apart. A grating has thousands of slits, which makes its maxima very sharp and bright: d sin θ = mλ, where d is the spacing of the lines.',
          'Any aperture spreads light by diffraction. A circular aperture of diameter D makes the image of a point a small disc, and two points can just be told apart when the centre of one image falls on the first dark ring of the other. This is the Rayleigh criterion, θ ≈ 1.22λ/D in radians.'
        ],
        f: '<i>d</i> <span class="up">sin</span>θ = <i>m</i>λ,<span class="q2"></span> <i>w</i> = <span class="fr"><span>λ<i>D</i></span><span><i>d</i></span></span>,<span class="q2"></span> θ<sub><span class="up">min</span></sub> ≈ 1.22 <span class="fr"><span>λ</span><span><i>D</i></span></span>',
        x: {
          q: 'Light of wavelength 589 nm falls normally on a grating with 600 lines per millimetre. Find the line spacing, the highest order seen and the angle of the second order.',
          s: [
            'd = 1 mm ÷ 600 = 1.67 × 10⁻⁶ m.',
            'The largest possible sin θ is 1, so m ≤ d/λ = 1.667 × 10⁻⁶ ÷ 589 × 10⁻⁹ = 2.83. The highest order is 2.',
            'sin θ₂ = 2 × 589 × 10⁻⁹ ÷ 1.667 × 10⁻⁶ = 0.707, so θ₂ = 45.0°.'
          ],
          a: 'd = 1.67 μm; second order is the highest; θ₂ = 45.0°'
        }
      }
    ],
    qs: [
      {
        q: 'Light passes from water (n = 1.33) into glass (n = 1.50). What happens to the ray?',
        o: ['It bends towards the normal and slows down.', 'It bends away from the normal and speeds up.', 'It can be totally internally reflected if the angle is large enough.', 'It goes straight on, because both are transparent.'],
        a: 0,
        w: ['', 'Glass has the higher index, so the light slows down and bends towards the normal.', 'Total internal reflection only happens going into a lower index.', 'Any change of index bends a ray that is not along the normal.'],
        e: 'n₁ sin θ₁ = n₂ sin θ₂ with n₂ > n₁ gives θ₂ < θ₁, and v = c/n is smaller in glass.'
      },
      {
        q: 'The cladding of an optical fibre is changed to one with a refractive index closer to that of the core. What happens to the acceptance angle?',
        o: ['It gets smaller.', 'It gets larger.', 'It stays the same.', 'It becomes 90°, so all light is accepted.'],
        a: 0,
        w: ['', 'NA = √(n₁² − n₂²) falls as n₂ approaches n₁.', 'The acceptance angle depends on both indices.', 'An acceptance angle of 90° would need a large difference between the indices, not a small one.'],
        e: 'With n₂ closer to n₁ the critical angle grows, fewer rays are trapped, and the numerical aperture √(n₁² − n₂²) shrinks.'
      },
      {
        q: 'A thin film of oil (n = 1.45) floats on water (n = 1.33). Under white light seen from above, a region looks bright at wavelength λ when',
        o: ['2nt = (m + ½)λ', '2nt = mλ', 'nt = mλ', '2t = mλ'],
        a: 0,
        w: ['', 'That rule needs both reflections flipped or neither, but only the top reflection is flipped here.', 'The second ray crosses the film twice, so the path difference is 2nt.', 'Inside the film the wavelength is λ/n, so the optical path is 2nt, not 2t.'],
        e: 'The air–oil reflection is flipped (higher index); the oil–water reflection is not (lower index). One flip adds half a wavelength, so bright needs 2nt = (m + ½)λ.'
      },
      {
        q: 'A telescope’s objective is replaced by one of twice the diameter. What happens to the smallest angle it can resolve?',
        o: ['It halves.', 'It doubles.', 'It is unchanged.', 'It falls to a quarter.'],
        a: 0,
        w: ['', 'A wider aperture diffracts less, so finer detail is resolved.', 'The Rayleigh limit depends on the aperture.', 'The limit goes as 1/D, not 1/D². A quarter is how the area changes.'],
        e: 'θ ≈ 1.22λ/D, so doubling D halves the smallest resolvable angle.'
      }
    ]
  },
  lesson: {
    big: 'Optics is where a single principle, that light takes the quickest path, gives the laws of reflection, refraction, lenses and fibres, while the wave nature of light adds interference and a hard limit on how sharp any image can be. Olympiad problems test whether you can combine ray geometry, careful signs and wave reasoning.',
    sec: [
      {
        h: 'Fermat’s principle',
        p: [
          'Fermat’s principle says light follows a path for which the travel time is stationary. Usually that means a minimum. It explains why light goes in straight lines in a uniform medium, and it gives the laws of reflection and refraction with no extra assumptions.',
          'For reflection, replace the far point B by its mirror image B′. Any path from A to the mirror and on to B has the same length as a path from A to the mirror and on to B′. The shortest of these is a straight line from A to B′, and that line makes the angle of incidence equal to the angle of reflection.',
          'The refractive index n = c/v measures how much slower light is in a medium. The optical path, n times the distance, is the distance light would have covered in a vacuum in the same time. Fermat’s principle says light takes the path of least optical path.'
        ],
        eq: '<i>t</i> = <span class="fr"><span>1</span><span><i>c</i></span></span>∫<i>n</i> <span class="up">d</span><i>s</i><span class="q2"></span><span class="up">is stationary</span>'
      },
      {
        h: 'Snell’s law, total internal reflection and fibres',
        p: [
          'Snell’s law, n₁ sin θ₁ = n₂ sin θ₂, says that n sin θ is the same on both sides of a boundary. In a stack of parallel layers, n sin θ stays constant all the way through, so you can jump straight from the first layer to the last.',
          'Going into a lower index, the ray bends away from the normal until, at the critical angle, sin θ<sub>c</sub> = n₂/n₁, it no longer gets out. Beyond that angle all the light is reflected. Fibres use this. The numerical aperture √(n₁² − n₂²) gives the widest cone of light the fibre accepts.',
          'Rays that zigzag at steep angles travel further than rays along the axis, so a short pulse spreads out over a long fibre. The slowest trapped ray meets the wall just at the critical angle, and its path is longer by a factor n₁/n₂. This modal dispersion limits how fast data can be sent.'
        ],
        eq: 'Δ<i>t</i> = <span class="fr"><span><i>L</i><i>n</i><sub>1</sub></span><span><i>c</i></span></span><span class="q1"></span>(<span class="fr"><span><i>n</i><sub>1</sub></span><span><i>n</i><sub>2</sub></span></span> − 1)'
      },
      {
        h: 'Apparent depth',
        p: [
          'An object under water looks closer to the surface than it is. Rays from it bend away from the normal as they leave, and the eye traces them back to a point higher up. For a view from almost straight above, the small-angle forms of Snell’s law give an apparent depth equal to the real depth divided by n.',
          'Seen at a slant the object appears higher still, which is why a pool looks shallow at its far end. At the critical angle the image rises all the way to the surface.'
        ],
        eq: '<i>d</i><sub><span class="up">apparent</span></sub> = <span class="fr"><span><i>d</i><sub><span class="up">real</span></sub></span><span><i>n</i></span></span><span class="q1"></span>(near the normal)'
      },
      {
        h: 'Lenses and mirrors',
        p: [
          'State your sign convention and keep to it. Here it is real-is-positive. Real objects and real images have positive distances, and virtual ones have negative distances. Converging lenses and concave mirrors have positive focal lengths. Then 1/u + 1/v = 1/f for every thin lens and every curved mirror, and m = −v/u.',
          'For a system of lenses, work one lens at a time. The image from the first lens becomes the object for the second. Measure its distance from the second lens, and make it negative if the light reaches the second lens before it reaches that image. Overall magnifications multiply.',
          'A magnifying glass of focal length f gives an angular magnification D/f when the image is at infinity, with D = 25 cm. A telescope in normal adjustment has M = f<sub>o</sub>/f<sub>e</sub>, and the eye should be placed at the eye ring, the image of the objective made by the eyepiece. There all the light through the telescope passes through a small circle, the objective’s diameter divided by M.'
        ],
        eq: '<span class="fr"><span>1</span><span><i>u</i></span></span> + <span class="fr"><span>1</span><span><i>v</i></span></span> = <span class="fr"><span>1</span><span><i>f</i></span></span>,<span class="q1"></span> <i>m</i> = −<span class="fr"><span><i>v</i></span><span><i>u</i></span></span>,<span class="q1"></span> <i>M</i> = <span class="fr"><span><i>f</i><sub><span class="up">o</span></sub></span><span><i>f</i><sub><span class="up">e</span></sub></span></span>',
        warn: '<b>Other books use other conventions.</b> The Cartesian convention measures every distance in the direction of the light and writes 1/v − 1/u = 1/f. Both give the same physics. Mixing them in one problem is the commonest source of wrong answers.'
      },
      {
        h: 'Thin-film interference',
        p: [
          'A film of thickness t and index n sends back two reflections. At normal incidence their optical paths differ by 2nt. A reflection off a higher index adds a half-wavelength flip; a reflection off a lower index does not.',
          'A soap film in air has one flip, so it reflects strongly where 2nt = (m + ½)λ, and it looks black where it is much thinner than a wavelength. An anti-reflection coating with an index between those of air and glass has two flips, so it cancels reflection when 2nt = λ/2, a quarter wavelength in the coating. A thin wedge of air between two glass plates gives straight fringes, with a dark fringe where the plates touch.'
        ],
        box: '<b>Count the flips first.</b> One flip: bright when 2nt = (m + ½)λ and dark when 2nt = mλ. Zero or two flips: the other way round.'
      },
      {
        h: 'Young’s slits and the diffraction grating',
        p: [
          'Two slits are two coherent sources. At angle θ their path difference is d sin θ, so bright fringes appear at d sin θ = mλ. For a screen at distance D, the spacing is λD/d. A thin sheet of index n and thickness t over one slit adds an optical path (n − 1)t, which shifts the whole pattern towards that slit by (n − 1)t/λ fringes.',
          'A grating obeys the same rule, d sin θ = mλ, but with many slits the maxima become very narrow. The number of orders is limited by sin θ ≤ 1, so the highest order is the whole number just below d/λ. Different wavelengths go to different angles, which is how a spectrometer works.'
        ],
        eq: '<i>d</i> <span class="up">sin</span>θ = <i>m</i>λ,<span class="q2"></span> <i>m</i><sub><span class="up">max</span></sub> < <span class="fr"><span><i>d</i></span><span>λ</span></span>'
      },
      {
        h: 'The Rayleigh criterion',
        p: [
          'Light through a circular aperture of diameter D spreads into a central disc with a first dark ring at an angle of 1.22λ/D. Two point sources are just resolved when the centre of one disc lies on the first dark ring of the other.',
          'To see fine detail you need a large aperture or a short wavelength. That is why big telescopes are big, and why electron microscopes, with wavelengths far shorter than light, see so much more detail. Multiply the angle by the distance to get the smallest separation that can be seen.'
        ],
        eq: 'θ<sub><span class="up">min</span></sub> ≈ 1.22 <span class="fr"><span>λ</span><span><i>D</i></span></span>,<span class="q2"></span> <i>s</i><sub><span class="up">min</span></sub> ≈ <i>L</i>θ<sub><span class="up">min</span></sub>'
      }
    ],
    derive: [
      { say: 'Light goes from point A, a height a above a flat boundary, to point B, a depth b below it. The horizontal distance between them is d. The speeds are v₁ above and v₂ below. Let the ray cross the boundary a horizontal distance x from A.' },
      { say: 'Add the times for the two straight pieces.', eq: '<i>t</i>(<i>x</i>) = <span class="fr"><span>√<span class="sq"><i>a</i><sup>2</sup> + <i>x</i><sup>2</sup></span></span><span><i>v</i><sub>1</sub></span></span> + <span class="fr"><span>√<span class="sq"><i>b</i><sup>2</sup> + (<i>d</i> − <i>x</i>)<sup>2</sup></span></span><span><i>v</i><sub>2</sub></span></span>' },
      { say: 'Fermat’s principle says the time is stationary, so set dt/dx to zero.', eq: '<span class="fr"><span><i>x</i></span><span><i>v</i><sub>1</sub>√<span class="sq"><i>a</i><sup>2</sup> + <i>x</i><sup>2</sup></span></span></span> − <span class="fr"><span><i>d</i> − <i>x</i></span><span><i>v</i><sub>2</sub>√<span class="sq"><i>b</i><sup>2</sup> + (<i>d</i> − <i>x</i>)<sup>2</sup></span></span></span> = 0' },
      { say: 'Each fraction of lengths is the sine of an angle measured from the normal: the first is sin θ₁ and the second is sin θ₂.', eq: '<span class="fr"><span><span class="up">sin</span>θ<sub>1</sub></span><span><i>v</i><sub>1</sub></span></span> = <span class="fr"><span><span class="up">sin</span>θ<sub>2</sub></span><span><i>v</i><sub>2</sub></span></span>' },
      { say: 'Multiply both sides by c and use n = c/v. This is Snell’s law.', eq: '<i>n</i><sub>1</sub> <span class="up">sin</span>θ<sub>1</sub> = <i>n</i><sub>2</sub> <span class="up">sin</span>θ<sub>2</sub>', why: 'The ray spends less time in the slow medium by entering it more steeply. Snell’s law is the best trade between a shorter total path and less time in the slow region.' }
    ],
    keys: [
      'Fermat’s principle: light takes a path of stationary, usually least, time. It gives equal angles for reflection and <span class="m"><i>n</i><sub>1</sub> <span class="up">sin</span>θ<sub>1</sub> = <i>n</i><sub>2</sub> <span class="up">sin</span>θ<sub>2</sub></span> for refraction.',
      'Total internal reflection needs a lower index beyond the boundary: <span class="m"><span class="up">sin</span>θ<sub><span class="up">c</span></sub> = <i>n</i><sub>2</sub>/<i>n</i><sub>1</sub></span>. A fibre accepts light within <span class="m"><span class="up">sin</span>θ = √<span class="sq"><i>n</i><sub>1</sub><sup>2</sup> − <i>n</i><sub>2</sub><sup>2</sup></span></span>. Apparent depth is the real depth divided by n.',
      'Real-is-positive: <span class="m">1/<i>u</i> + 1/<i>v</i> = 1/<i>f</i></span> and <span class="m"><i>m</i> = −<i>v</i>/<i>u</i></span>, with virtual distances negative. A telescope magnifies by <span class="m"><i>f</i><sub><span class="up">o</span></sub>/<i>f</i><sub><span class="up">e</span></sub></span> and a magnifying glass by D/f.',
      'Thin films: the path difference is 2nt, plus half a wavelength for each reflection off a higher index. Count the flips before choosing the condition.',
      'Slits and gratings: <span class="m"><i>d</i> <span class="up">sin</span>θ = <i>m</i>λ</span>, fringe spacing <span class="m">λ<i>D</i>/<i>d</i></span>. Resolution: <span class="m">θ ≈ 1.22λ/<i>D</i></span>.'
    ],
    worked: [
      {
        q: 'A step-index fibre has a core of index 1.50 and a cladding of index 1.48. Find its acceptance angle in air, and how much a very short pulse spreads out over 1.00 km.',
        steps: [
          'NA = √(1.50² − 1.48²) = √(2.2500 − 2.1904) = √0.0596 = 0.244, so the acceptance angle is sin⁻¹ 0.244 = 14.1°.',
          'The fastest ray goes straight along the axis and takes t₁ = Ln₁/c = 1000 × 1.50 ÷ 3.00 × 10⁸ = 5.00 μs.',
          'The slowest trapped ray meets the wall at the critical angle. Its path is longer by a factor 1/sin θ<sub>c</sub> = n₁/n₂, so it takes t₁ × 1.50/1.48.',
          'Δt = 5.00 μs × (1.50/1.48 − 1) = 5.00 μs × 0.0135 = 6.76 × 10⁻⁸ s, which is 67.6 ns.'
        ],
        ans: '14.1°; the pulse spreads by 67.6 ns'
      },
      {
        q: 'A telescope with an objective of focal length 1.00 m and diameter 80.0 mm has an eyepiece of focal length 5.00 cm and is used in normal adjustment. Find the angular magnification, the length of the telescope, and the position and diameter of the eye ring.',
        steps: [
          'M = f<sub>o</sub>/f<sub>e</sub> = 1.00 ÷ 0.0500 = 20.0, and the length is f<sub>o</sub> + f<sub>e</sub> = 1.05 m.',
          'The eye ring is the image of the objective made by the eyepiece. The objective is u = 1.05 m from the eyepiece, so 1/v = 1/0.0500 − 1/1.05, which gives v = 0.0525 m.',
          'The eyepiece magnifies the objective by v/u = 0.0525 ÷ 1.05 = 0.0500, so the eye ring is 80.0 × 0.0500 = 4.00 mm across.',
          'That is the objective’s diameter divided by M, as expected. It is about the size of the pupil of the eye at night, so no light is wasted.'
        ],
        ans: 'M = 20.0; length 1.05 m; eye ring 5.25 cm behind the eyepiece, 4.00 mm across'
      },
      {
        q: 'The Hubble Space Telescope has a mirror 2.40 m across. Using light of wavelength 500 nm, what is the smallest crater it could resolve on the Moon, 3.84 × 10⁸ m away?',
        steps: [
          'Rayleigh: θ = 1.22λ/D = 1.22 × 500 × 10⁻⁹ ÷ 2.40 = 2.54 × 10⁻⁷ rad.',
          'Smallest separation = distance × angle = 3.84 × 10⁸ × 2.54 × 10⁻⁷.',
          's = 97.6 m. Anything smaller, such as a lander left on the surface, cannot be seen as more than a blur.'
        ],
        ans: 'About 97.6 m'
      }
    ],
    mistakes: [
      ['Looking for total internal reflection when light goes into a denser medium.', 'Total internal reflection needs n₂ < n₁. Going from water into glass, every ray gets through.'],
      ['Forgetting the half-wavelength flip, or adding it at every reflection.', 'Only a reflection off a higher index flips the wave. Count the flips and choose the bright and dark conditions to match.'],
      ['Mixing sign conventions within one problem.', 'State the convention at the start. With real-is-positive, virtual images and virtual objects have negative distances, and 1/u + 1/v = 1/f always.'],
      ['Writing a telescope’s magnification as f<sub>e</sub>/f<sub>o</sub>.', 'The long objective over the short eyepiece: M = f<sub>o</sub>/f<sub>e</sub>, which is bigger than 1.'],
      ['Using the number of lines per millimetre as the grating spacing d.', 'd is the reciprocal: 600 lines per mm means d = 1/600 mm = 1.67 μm.']
    ],
    exam: [
      {
        q: 'A small lamp sits on the bottom of a swimming pool 1.50 m deep, and the water has n = 1.33. (a) Explain why light from the lamp leaves the water only through a circle on the surface, and find the radius of that circle. (b) How deep does the lamp appear to someone looking straight down from above? (c) Ignoring partial reflection, what fraction of the light from the lamp escapes from the water? The fraction of a sphere inside a cone of half-angle α is (1 − cos α)/2.',
        m: 8,
        sol: [
          '(a) Rays that meet the surface beyond the critical angle are totally reflected, so light escapes only within a cone of half-angle θ<sub>c</sub> about the vertical.',
          'sin θ<sub>c</sub> = 1/1.33 = 0.752, so θ<sub>c</sub> = 48.8°.',
          'Radius r = h tan θ<sub>c</sub> = 1.50 × tan 48.8° = 1.50 × 1.14 = 1.71 m.',
          '(b) Near the normal, apparent depth = 1.50 ÷ 1.33 = 1.13 m.',
          '(c) The lamp sends light in all directions. Only the cone of half-angle 48.8° escapes, which is (1 − cos 48.8°)/2 of the full sphere.',
          'cos 48.8° = 0.660, so the fraction is (1 − 0.660) ÷ 2 = 0.170, about 17%.'
        ]
      },
      {
        q: 'In a Young’s double-slit experiment, light of wavelength 600 nm falls on two slits 0.250 mm apart, and the fringes form on a screen 1.50 m away. (a) Find the fringe spacing. (b) A thin sheet of plastic of index 1.50 is laid over one slit, and the central bright fringe moves along by exactly 5 fringe spacings. Find the thickness of the sheet. (c) In which direction does the pattern move? Explain why.',
        m: 7,
        sol: [
          '(a) w = λD/d = 600 × 10⁻⁹ × 1.50 ÷ 0.250 × 10⁻³ = 3.60 × 10⁻³ m, which is 3.60 mm.',
          '(b) The sheet replaces a thickness t of air with plastic, adding an optical path (n − 1)t to the light through that slit.',
          'A shift of 5 fringes means the added path is 5 wavelengths: (n − 1)t = 5λ.',
          't = 5 × 600 × 10⁻⁹ ÷ 0.500 = 6.00 × 10⁻⁶ m, which is 6.00 μm.',
          '(c) The central fringe is where the two optical paths are equal. The path through the covered slit is now longer, so the geometric path from that slit must be shorter. The central fringe moves towards the covered slit, and the whole pattern moves with it.'
        ]
      }
    ]
  },
  bank: [
    {
      t: 'mc', d: 1,
      q: 'Fermat’s principle states that light travelling between two points follows the path for which',
      o: ['the travel time is stationary, usually a minimum', 'the geometric distance is shortest', 'the number of reflections is least', 'the speed of light is greatest'],
      k: 0,
      w: 'It is the time, not the distance, that is least. Refraction bends the path so that less of it lies in the slow medium.'
    },
    {
      t: 'mc', d: 2,
      q: 'A glass block (n = 1.50) is under water (n = 1.33). What is the critical angle for light inside the glass meeting the glass–water boundary?',
      o: ['62.5°', '41.8°', '48.8°', 'There is none.'],
      k: 0,
      w: 'sin θc = n₂/n₁ = 1.33 ÷ 1.50 = 0.887, so θc = 62.5°. The value 41.8° is for glass and air, and 48.8° is for water and air.'
    },
    {
      t: 'mc', d: 2,
      q: 'An anti-reflection coating of index 1.38 is laid on glass of index 1.52. For light of wavelength λ in air, its least thickness is',
      o: ['λ/(4 × 1.38)', 'λ/(2 × 1.38)', 'λ/4', 'λ/(4 × 1.52)'],
      k: 0,
      w: 'Both reflections are off a higher index, so both flip and the flips cancel. Cancelling needs a path difference of λ/2: 2nt = λ/2, so t = λ/4n with n the index of the coating.'
    },
    {
      t: 'mc', d: 3,
      q: 'A telescope has an objective of focal length 900 mm and an eyepiece of focal length 10.0 mm, used in normal adjustment. Two stars are 1.00 arc minute apart in the sky. How far apart do they appear through the telescope?',
      o: ['1.50°', '0.0111°', '90.0°', '9.00 arc minutes'],
      k: 0,
      w: 'M = 900 ÷ 10.0 = 90.0, so they appear 90.0 arc minutes = 1.50° apart.'
    },
    {
      t: 'sq', d: 1,
      q: 'A fish is 1.20 m below the still surface of a pond (n = 1.33).',
      p: [
        { q: 'How deep does the fish appear to someone looking straight down?', m: 2, ms: ['M1 apparent depth = real depth ÷ n', 'A1 1.20 ÷ 1.33 = 0.902 m'], n: [0.902256], u: 'm' },
        { q: 'A ray from the fish meets the surface at 30.0° to the normal. At what angle to the normal does it leave the water?', m: 2, ms: ['M1 1.33 sin 30.0° = sin θ', 'A1 θ = 41.7°'], n: [41.6823], u: '°' },
        { q: 'Explain why the fish cannot see out of the water at all through parts of the surface far from it.', m: 2, ms: ['B1 rays meeting the surface beyond the critical angle of 48.8° are totally internally reflected', 'B1 so the fish sees the outside world only through a circle above it, and beyond it sees reflections of the pond'] }
      ]
    },
    {
      t: 'sq', d: 2,
      q: 'A converging lens has a focal length of 20.0 cm. Use the real-is-positive convention.',
      p: [
        { q: 'An object is 30.0 cm from the lens. Find the image distance.', m: 2, ms: ['M1 1/v = 1/20.0 − 1/30.0', 'A1 v = 60.0 cm'], n: [60], u: 'cm' },
        { q: 'Find the magnification of this image.', m: 1, ms: ['A1 m = −v/u = −2.00'], n: [-2], u: '' },
        { q: 'The object is moved to 15.0 cm from the lens. Find the image distance.', m: 2, ms: ['M1 1/v = 1/20.0 − 1/15.0', 'A1 v = −60.0 cm'], n: [-60], u: 'cm' },
        { q: 'Describe the image in the second case and explain what the sign of v tells you.', m: 2, ms: ['B1 the negative v means the image is virtual, on the same side as the object', 'B1 it is upright and magnified, with m = +4.00, as in a magnifying glass'] }
      ]
    },
    {
      t: 'sq', d: 2,
      q: 'A step-index fibre 5.00 km long has a core of index 1.46 and a cladding of index 1.44.',
      p: [
        { q: 'Calculate the numerical aperture.', m: 1, ms: ['A1 NA = √(1.46² − 1.44²) = 0.241'], n: [0.240832], u: '' },
        { q: 'Calculate the largest angle to the axis, in air, at which light can enter and stay trapped.', m: 1, ms: ['A1 θ = sin⁻¹ 0.241 = 13.9°'], n: [13.9356], u: '°' },
        { q: 'Calculate the difference in travel time between the fastest and slowest trapped rays.', m: 3, ms: ['M1 axial time Ln₁/c = 2.43 × 10⁻⁵ s', 'M1 slowest ray has a path longer by n₁/n₂', 'A1 Δt = 2.43 × 10⁻⁵ × (1.46/1.44 − 1) = 3.38 × 10⁻⁷ s'], n: [3.37963e-7], u: 's' }
      ]
    },
    {
      t: 'sq', d: 2,
      q: 'Light falls normally on a grating with 500 lines per millimetre. The second-order maximum is at 36.0° to the straight-through direction.',
      p: [
        { q: 'Calculate the wavelength.', m: 2, ms: ['M1 d = 1/500 mm = 2.00 × 10⁻⁶ m and λ = d sin θ/2', 'A1 λ = 588 nm'], n: [587.785], u: 'nm' },
        { q: 'What is the highest order that can be seen?', m: 2, ms: ['M1 m ≤ d/λ = 3.40', 'A1 the third order'], n: [3], u: '' }
      ]
    },
    {
      t: 'sq', d: 3,
      q: 'Two flat glass plates 8.00 cm long touch along one edge and are held apart at the other edge by a hair 50.0 μm thick, making a thin wedge of air. Light of wavelength 600 nm falls on them from above, and the reflected light is viewed.',
      p: [
        { q: 'Calculate the spacing of the bright fringes.', m: 3, ms: ['M1 the angle of the wedge is 50.0 × 10⁻⁶ ÷ 0.0800 = 6.25 × 10⁻⁴ rad', 'M1 neighbouring fringes differ in air thickness by λ/2, so the spacing is λ/(2α)', 'A1 spacing = 4.80 × 10⁻⁴ m'], n: [4.8e-4], u: 'm' },
        { q: 'Explain why the line where the plates touch is dark.', m: 2, ms: ['B1 the reflection off the lower plate is off a higher index and flipped, while the reflection off the upper plate is not', 'B1 at zero thickness there is no path difference, so the flip alone makes the two reflections cancel'] }
      ]
    },
    {
      t: 'sq', d: 3,
      q: 'An imaging satellite orbits 400 km above the ground. Its camera has a circular aperture of diameter 0.300 m and works at a wavelength of 550 nm.',
      p: [
        { q: 'Calculate the smallest angle the camera can resolve.', m: 1, ms: ['A1 θ = 1.22 × 550 × 10⁻⁹ ÷ 0.300 = 2.24 × 10⁻⁶ rad'], n: [2.23667e-6], u: 'rad' },
        { q: 'Calculate the size of the smallest detail it can resolve on the ground directly below.', m: 2, ms: ['M1 s = Lθ', 'A1 s = 4.00 × 10⁵ × 2.24 × 10⁻⁶ = 0.895 m'], n: [0.894667], u: 'm' }
      ]
    },
    {
      t: 'sq', d: 2,
      q: 'In a Young’s double-slit experiment the slits are 0.300 mm apart and the screen is 1.20 m away. The bright fringes are 2.40 mm apart.',
      p: [
        { q: 'Calculate the wavelength of the light.', m: 2, ms: ['M1 λ = wd/D', 'A1 λ = 2.40 × 10⁻³ × 0.300 × 10⁻³ ÷ 1.20 = 6.00 × 10⁻⁷ m'], n: [6e-7], u: 'm' },
        { q: 'The whole apparatus is put under water (n = 1.33). Calculate the new fringe spacing.', m: 2, ms: ['M1 the wavelength in water is λ/n', 'A1 w = 2.40 ÷ 1.33 = 1.80 mm'], n: [1.804511], u: 'mm' }
      ]
    }
  ]
};
