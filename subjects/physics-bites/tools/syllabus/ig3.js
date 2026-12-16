/* Syllabus additions for Cambridge IGCSE 0625, topic 3 (waves, light, the electromagnetic spectrum). Format: README.md. */
module.exports = {
  'gcse-waves': {
    sec: [
      { h: 'The ripple tank',
        p: ['A ripple tank is a shallow tray with a glass bottom, holding about a centimetre of water. A motor makes a straight bar dip in and out of the surface, sending out straight ripples (a small ball on the bar makes circular ones). A lamp above the tank shines down through the water: each crest focuses the light a little, so bright and dark lines appear on a white screen or sheet of paper underneath, moving just like the waves.',
          '**Reflection:** stand a straight barrier in the water at an angle to the ripples; they bounce off it at the same angle. **Refraction:** lay a glass plate on the bottom to make a shallow region; the ripples slow down over it and their wavelength shortens, and if the edge of the plate is at an angle to them they change direction. **Diffraction:** leave a gap between two barriers and the ripples spread out beyond it, most when the gap is about one wavelength wide; a single barrier shows them curving round its edge.',
          'Keep the water the same depth everywhere (the tank must be level), or the speed changes where you do not want it to. Sloping foam or sponge round the edges stops ripples reflecting from the sides and confusing the pattern.'],
        ex: ['Ten bright lines on the screen span 15 cm, so each wavelength in the picture is 1.5 cm. If the bar dips 8 times a second, the waves on the screen move at 8 × 1.5 = 12 cm/s.',
          'The lamp makes the picture on the screen larger than the real ripples, so measure a known length on the screen to find the scale before quoting a real wavelength.',
          'Over the glass plate the lines crowd closer together: the water is shallower, the waves are slower, and with the same frequency they must be shorter.'] }
    ],
    fix: [['v = fλ assumes the speed does not depend on frequency.', 'v = fλ holds for every wave, but we often assume that every frequency travels at the same speed.']]
  },

  'gcse-reflection-refraction': {
    sec: [
      { h: 'Finding a mirror image by drawing',
        p: ['Draw two rays from a point on the object to the mirror. Where each one meets the mirror, draw the normal, measure the angle of incidence with a protractor, and draw the reflected ray at the same angle on the other side of the normal. Extend the two reflected rays backwards behind the mirror as dashed lines: the point where they cross is the image.',
          'Check the drawing: the image lies on the line through the object at right angles to the mirror, and as far behind the mirror as the object is in front.',
          'A ray that strikes a mirror at 25° to its surface has $i$ = 90° − 25° = 65°, so $r$ = 65° and the angle between the incoming and reflected rays is 65° + 65° = 130°.'],
        eq: 'i = r',
        warn: 'The dashed lines behind the mirror are not rays: no light goes there. They only show where the reflected rays seem to come from, which is why the image is virtual.',
        ex: ['Put a pin 6 cm in front of a mirror and two reflected rays, traced back, cross 6 cm behind it, straight opposite the pin.',
          'A ray hits a mirror at 40° to the surface. The angle of incidence is 50°, so the reflected ray also leaves at 50° to the normal, and the ray has turned through 80° in all.',
          'The usual slip is to measure from the mirror itself. Always draw the normal first, then measure both angles from it.'],
        leg: [{ s: '<i>i</i>', m: 'the angle of incidence, from the normal', u: '°', us: 'degrees' },
          { s: '<i>r</i>', m: 'the angle of reflection, from the normal', u: '°', us: 'degrees' }] },
      { h: 'Experiments with glass blocks',
        p: ['Lay a rectangular glass block on paper and draw round it. In a darkened room, aim a narrow ray from a ray box at one side at an angle, and mark the ray going in and the ray coming out with two crosses each, well apart. Take the block away, join the crosses to the outline to show the path through the glass, draw the normal where the ray enters and leaves, and measure the angles with a protractor. Repeating for several angles gives $n = \\sin i / \\sin r$ each time.',
          'A triangular prism bends the ray twice, both times towards its thicker end. A semicircular block lets you aim the ray through the curved face at the centre of the flat face: it travels along a radius, which is a normal, so it does not bend on the way in.',
          'Turn the semicircular block so the angle at the flat face grows. At first most of the light leaves, bent away from the normal, and a faint ray reflects inside: partial reflection. The ray outside moves towards the surface and dims while the reflected ray brightens; at the critical angle it skims along the flat face, and beyond it no light leaves at all: total internal reflection.'],
        warn: 'Aim the ray exactly at the centre of the flat face. Otherwise it also bends at the curved face, and the angle you measure is not the one at the flat face.',
        ex: ['For a glass block, a ray arriving at 50° to the normal might travel on at 31° inside, so n = sin 50° ÷ sin 31°, about 1.5.',
          'The ray leaving a rectangular block comes out parallel to the ray that went in, just shifted sideways, because the two faces are parallel.',
          'With a semicircular block of glass, the light stops escaping when the angle at the flat face passes about 42°, the critical angle for glass.'] }
    ]
  },

  'gcse-em-spectrum': {
    sec: [
      { h: 'The colours of visible light',
        p: ['A prism splits white light into seven traditional colours: red, orange, yellow, green, blue, indigo and violet. Red has the longest wavelength (about 700 nm) and the lowest frequency; violet has the shortest wavelength (about 400 nm) and the highest frequency. So in order of rising frequency the colours run from red to violet, and in order of rising wavelength from violet to red.',
          'Light of a single frequency, and so of a single colour, is called **monochromatic**. A laser gives almost monochromatic light; white light is a mixture of many frequencies.',
          'All electromagnetic waves travel at 3.0 × $10^{8}$ m/s in a vacuum, and at very nearly the same speed in air, which slows them by only about 0.03%. So the same value is used for both.'],
        box: 'Red to violet: the wavelength falls and the frequency rises.',
        ex: ['Red light of wavelength 700 nm has a frequency of 300 000 000 ÷ 0.000 000 7, about 4.3 × 10<sup>14</sup> Hz; violet at 400 nm is about 7.5 × 10<sup>14</sup> Hz.',
          'A red laser pointer gives a single sharp colour, and a prism leaves it as one red spot, because it is monochromatic; sunlight through the same prism spreads into a whole band of colours.',
          'Light from the Moon takes about 1.3 s to reach us through space, and passing through the air at the end adds less than a millionth of a second.'] },
      { h: 'Each region at work, and its dangers',
        p: ['Radio waves also carry signals from space to radio telescopes, and read RFID tags in contactless cards, library books and shop labels. Microwaves carry satellite television. Infrared cooks food under electric grills and sets off intruder alarms that sense the heat of a body. Visible light lights up rooms and streets. Ultraviolet makes special marks on genuine bank notes glow, so fakes can be spotted. X-rays look inside luggage in airport security scanners. Gamma rays sterilise food as well as medical equipment, and are used in hospitals both to detect cancer and to treat it.',
          'Too much of a region harms the body in its own way. Microwaves heat the cells inside the body. Infrared burns the skin. Ultraviolet damages the surface cells of the skin and the eyes, which can lead to skin cancer and eye conditions such as cataracts. X-rays and gamma rays pass deep into the body, where they can damage cells or cause mutations.'],
        ex: ['A contactless card has no battery: radio waves from the reader power a tiny chip, which sends its number back by radio.',
          'Under an ultraviolet lamp in a shop, a real bank note shows glowing marks while a photocopied fake stays dull.',
          'Microwaves and infrared harm by heating, like a burn from a grill. Ultraviolet, X-rays and gamma rays carry more energy in each photon, enough to damage cells and the DNA inside them.'] }
    ],
    cam: {
      'Communication: satellites, phones and signals': {
        ex: ['A geostationary satellite stays 36 000 km above the equator, so a satellite TV dish points at one spot in the sky and never moves. A low-orbit phone satellite is only around a thousand kilometres up and crosses the sky in minutes, so calls are handed from one satellite to the next.',
          'Wi-fi at 2.4 GHz has a wavelength of 300 000 000 ÷ 2 400 000 000, about 12.5 cm, which is why the aerial inside a phone can be only a few centimetres long.',
          'Amplify a crackly analogue signal and the crackle grows with it. A digital pulse only has to be read as a 1 or a 0, so a regenerator sends out clean new pulses and leaves the noise behind.',
          'A CD records sound digitally, measuring the sound wave 44 100 times every second and storing each measurement as a number in 1s and 0s.'] }
    }
  }
};
