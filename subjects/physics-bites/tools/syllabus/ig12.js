/* Physics Bites: additions for Cambridge IGCSE 0625 topics 1 and 2 (motion, forces, energy, thermal physics).
   Format in README.md. Written in our own words. */
module.exports = {
  'gcse-measurement': {
    sec: [
      { h: 'Choosing a timer',
        p: ['Pick the timer to suit the interval. A clock or watch is fine for minutes or hours, such as a liquid cooling, and a stopwatch reading to 0.01 s suits intervals from a few seconds upwards, as long as you remember that your reaction time is far larger than its smallest reading.',
          'For very short intervals, such as a trolley passing a point or a ball falling half a metre, use a **digital timer** that starts and stops by itself: from a **light gate**, whose beam the object cuts, or from a switch or sound trigger. There is no reaction time, and it can read to 0.001 s.'],
        box: 'Long intervals: a clock or stopwatch. Very short intervals: a digital timer with light gates, which removes reaction time.',
        ex: ['Timing a cup of tea cooling over twenty minutes, a reaction time of 0.3 s hardly matters, so a clock or stopwatch is fine.',
          'A ball dropped from 1.0 m takes only about 0.45 s to land, so the same 0.3 s would be most of the answer. Two light gates and a digital timer do the job instead.',
          'A light gate can also time how long a card of known length blocks its beam. A 5.0 cm card that blocks it for 0.025 s is moving at 0.050 ÷ 0.025 = 2.0 m/s.'] }
    ],
    fix: [['Speed is distance per time; velocity is displacement per time.', 'Speed is the distance travelled per unit time; velocity is speed in a given direction (displacement per unit time).']]
  },

  'gcse-suvat': {
    cam: {
      'Distance–time graphs': {
        ex: ['A cyclist rides 600 m in 200 s, waits 100 s at the lights, then rides 1800 m in 300 s. On the distance–time graph the first part has a gradient of 600 ÷ 200 = 3.0 m/s, the wait is a flat line, and the last part is twice as steep, 6.0 m/s.',
          'The average speed is the total distance over the total time, 2400 m ÷ 600 s = 4.0 m/s. The mean of 3.0 and 6.0 m/s is 4.5 m/s, which is wrong: it leaves out the stop and counts the short ride as much as the long one.',
          'This graph gives speed, not velocity. Velocity is speed in a given direction, so a runner going round a track at a steady 5 m/s has a constant speed but a changing velocity.'],
        leg: [
          { s: '<i>v</i>', m: 'the speed', u: 'm/s', us: 'metres per second' },
          { s: '<i>s</i>', m: 'the distance travelled', u: 'm', us: 'metres' },
          { s: '<i>t</i>', m: 'the time taken', u: 's', us: 'seconds' }
        ] },
      'Speed–time graphs and acceleration': {
        ex: ['A bus pulls away from a stop and reaches 12 m/s in 8.0 s. Its acceleration is 12 ÷ 8.0 = 1.5 m/s², and the triangle under the line, ½ × 8.0 × 12 = 48 m, is how far it went while speeding up.',
          'A skydiver’s speed–time graph starts steep and then bends over until it is flat. The gradient, the acceleration, shrinks as air resistance grows, and is zero at terminal velocity.',
          'A common slip is to read a flat line as standing still. On a speed–time graph a flat line means a steady speed; the object is at rest only where the line lies along the time axis.'],
        leg: [
          { s: '<i>a</i>', m: 'the acceleration', u: 'm/s²', us: 'metres per second squared' },
          { s: 'Δ<i>v</i>', m: 'the change in velocity', u: 'm/s', us: 'metres per second' },
          { s: 'Δ<i>t</i>', m: 'the time the change takes', u: 's', us: 'seconds' }
        ] }
    }
  },

  'gcse-forces': {
    sec: [
      { h: 'Measuring how a spring stretches',
        p: ['Clamp the spring to a stand with a metre rule held vertically beside it, and fix a pointer, such as a pin, to the bottom of the spring. Read the pointer against the rule to get the original length with no load.',
          'Add masses in equal steps, say 100 g (about 1 N) at a time, and read the new length each time with your eye level with the pointer. The extension is the new length minus the original length. Plot load against extension and draw the line of best fit; its straight part shows where Hooke’s law holds.'],
        box: 'Extension = new length − original length. Read at eye level, and plot load against extension.',
        warn: 'Plotting the total length instead of the extension gives a line that does not pass through the origin, which hides the fact that load and extension are proportional.',
        ex: ['A spring is 5.0 cm long with no load. With 2.0 N on it the pointer reads 9.0 cm, so the extension is 4.0 cm, not 9.0 cm, and k = 2.0 ÷ 0.040 = 50 N/m.',
          'Taking the masses off again one by one is a useful check: if the lengths come back to the same readings, the spring has not passed its elastic limit.',
          'Put a tray of sand or a cushion under the masses, in case the spring snaps or they slip off.'] }
    ]
  },

  'gcse-moments': {
    sec: [
      { h: 'Showing the principle of moments by experiment',
        p: ['Balance a metre rule on a pivot, such as a knife edge, at its centre, so that its own weight has no moment about the pivot. Hang a known weight on one side and another on the other side, and slide one of them until the rule balances level again.',
          'Record each force and its distance from the pivot. In every balanced arrangement, force × distance on the clockwise side equals force × distance on the anticlockwise side, within the uncertainty of the readings. Repeat with different weights and distances, and with more than one weight on a side.'],
        ex: ['With 2.0 N hung 30 cm to the left of the pivot, the rule balances when 3.0 N is 20 cm to the right: 2.0 × 0.30 = 0.60 N m each way.',
          'Hang the weights from loops of thread rather than hooks, so that the distance from the pivot is easy to read where the thread crosses the rule.',
          'If the rule does not balance by itself at 50 cm, find the point where it does and use that as the pivot; otherwise its own weight adds a moment you have not counted.'] }
    ]
  },

  'gcse-newton': {
    fix: [
      ['Force × time equals the change in momentum, the impulse.', 'The impulse of a force is the force multiplied by the time for which it acts, FΔt, and it equals the change in momentum, Δ(mv).'],
      ['Force × time equals the change in momentum (the **impulse**).', 'The **impulse** of a force is the force multiplied by the time for which it acts, and it equals the change in momentum.']
    ]
  },

  'gcse-energy': {
    sec: [
      { h: 'How energy moves, and flow diagrams',
        p: ['Energy moves between stores in four ways: **mechanical work**, when a force moves something; **electrical work**, when a current flows through a component; **heating**, from hotter to colder; and **waves**, which means electromagnetic waves such as light and infrared, sound, and other waves.',
          'A flow diagram shows a change as boxes for the stores, joined by arrows labelled with the way the energy moves. A ball dropped to the floor: gravitational store of the ball → (work done by gravity) → kinetic store of the ball → (heating and sound on impact) → thermal store of the ball, floor and air. The energy in the last boxes adds up to what left the first one.'],
        ex: ['In a torch, the chemical store of the battery goes down. The current does electrical work on the lamp, which sends energy out as light and also warms up; in the end it all reaches the thermal store of the surroundings.',
          'A ball dropped with 4.0 J in its gravitational store has almost 4.0 J in its kinetic store just before it lands. On impact, that energy goes by heating and as sound into the thermal store of the ball, the floor and the air.',
          'Heating, work and sound are ways energy moves, not stores. Drawing a box for heat energy or sound energy is the usual slip: they belong on the arrows.'] }
    ]
  },

  'gcse-work-power': {
    sec: [
      { h: 'Electrical work',
        p: ['A current does work too. When charge flows through a component, the electrical work done is the energy transferred: in a heater it goes to the thermal store, in a motor to the kinetic store of whatever it turns. Mechanical or electrical, the work done always equals the energy transferred.'],
        ex: ['A 2000 W kettle switched on for 60 s has 120 000 J of electrical work done on it by the current, and that 120 000 J goes into the thermal store of the element and the water.',
          'A motor lifting a 10 N load through 3.0 m does 30 J of mechanical work on the load. If the current did 50 J of electrical work on the motor, the other 20 J heated the motor and its surroundings, an efficiency of 60%.'] }
    ]
  },

  'gcse-resources': {
    sec: [
      { h: 'Scale and where each one works',
        p: ['**Scale** is how much power a method can supply and how much space it needs. One large coal, gas or nuclear power station gives 1000 MW or more from a site of a few square kilometres. Matching that with wind takes hundreds of large turbines over a wide area, while solar panels on a roof or a small hydroelectric scheme suit a single building or village.',
          '**Availability** depends on the place: hydroelectric power needs high ground and plenty of rain, tidal power a coast with a large rise and fall of the tide, geothermal power hot rock near the surface, and solar power a sunny climate.'],
        ex: ['One large gas power station gives about 1000 MW. Wind turbines rated at 3 MW average about a third of that, so it would take around a thousand of them, spread over many square kilometres, to supply the same.',
          'Solar panels on a school roof cannot power a city, but they need no fuel and suit a remote village far from any power lines.',
          'Iceland makes close to a third of its electricity from geothermal stations because hot rock lies near the surface there; in most countries it is too deep to reach cheaply.'] },
      { h: 'Geothermal, biofuels and waves',
        p: ['**Geothermal**: renewable, works day and night whatever the weather, and gives out little carbon dioxide, but only a few places have hot rock near enough the surface, and drilling is costly. **Biofuels** (wood, plant oils, ethanol from sugar cane) are renewable and can be stored and burned when needed; the plants take in carbon dioxide as they grow, but growing them needs land that could grow food. **Waves**: renewable with no fuel to buy, but they vary with the weather, the machines must survive storms, and so far they supply only small amounts.'],
        ex: ['Ethanol from sugar cane fuels many cars in Brazil. Burning it releases carbon dioxide, but the next crop takes much of it back in as it grows, unlike coal, whose carbon was locked away for millions of years.',
          'A wave machine must cope with gentle swells on most days and huge storm waves on a few, which is a big reason why wave power is still small scale.'] }
    ]
  },

  'gcse-particles': {
    sec: [
      { h: 'Drawing particle diagrams',
        p: ['Draw each particle as a small circle of the same size inside a box. **Solid**: circles touching in neat rows, a regular pattern. **Liquid**: circles still mostly touching but jumbled, with no pattern and a few small gaps. **Gas**: only a few circles, far apart and scattered at random, with short arrows to show fast motion in all directions.'],
        ex: ['In a liquid diagram the particles should take up about as much room as in the solid, since a liquid is only a little less dense than its solid. Spreading them out is the usual slip.',
          'A gas diagram needs only a handful of particles in the same box: in air at room temperature the gaps between molecules are about ten times the size of the molecules.',
          'Draw the particles the same size in all three boxes. Melting and boiling change how the particles are arranged and move, not the particles themselves.'] },
      { h: 'Boyle’s law on a graph',
        p: ['Plot pressure against volume for a fixed mass of gas at constant temperature and you get a curve that falls more and more gently: double the volume and the pressure halves. It never meets either axis.',
          'Plot pressure against $\\frac{1}{V}$ instead and the points lie on a straight line through the origin, which shows that $p$ is inversely proportional to $V$.'],
        ex: ['Air in a syringe at 100 kPa and 40 cm³ is squeezed to 20 cm³ and then to 10 cm³. The pressure rises to 200 kPa and then 400 kPa, and pressure times volume is 4000 each time.',
          'On a graph of pressure against volume those three points lie on a curve. Against one over the volume, 0.025, 0.05 and 0.1 per cm³, they lie on a straight line through the origin.',
          'A straight rising line on a graph of pressure against volume would be wrong: it would mean the pressure goes up as the gas expands.'] }
    ]
  },

  'gcse-shc': {
    sec: [
      { h: 'Condensing and solidifying',
        p: ['When a gas condenses, its particles lose energy and slow down until the attractions between them pull them close together: they now slide past one another as a liquid. When a liquid solidifies, the particles lose more energy and the attractions hold them in fixed positions in a regular pattern, where they can only vibrate.',
          'Both changes give out energy, the same latent heat that melting or boiling took in, and the temperature stays constant until the change is complete.'],
        ex: ['Steam at 100 °C scalds worse than water at 100 °C: each kilogram that condenses on your skin gives out 2 260 000 J before it even starts to cool.',
          'Stearic acid cooling in a test tube stays at about 69 °C for several minutes while it solidifies, because the latent heat it gives out makes up for what it loses to the room.'] },
      { h: 'Evaporation and cooling',
        p: ['The particles in a liquid move at a range of speeds. Some near the surface move fast enough, outwards, to escape the pull of their neighbours and leave as a gas. That is **evaporation**, and it happens at any temperature, not only at the boiling point.',
          'The particles that escape are the most energetic ones, so those left behind have a lower average kinetic energy: evaporation cools the liquid. Anything touching it is then warmer than the liquid, so thermal energy flows from the object into the liquid, and the object cools too. That is how sweat cools your skin, and why a drop of alcohol feels cold on your hand.'],
        ex: ['A puddle dries up on a day at 20 °C, far below 100 °C, because every moment a few of its fastest water molecules escape from the surface.',
          'Sweat cools you because its fastest molecules leave, the sweat left behind becomes cooler than your skin, and energy flows from your skin into it. On a humid day less evaporates, so you feel hotter.',
          'Saying that evaporation cools a liquid because it loses heat to the air misses the point. It cools because the most energetic particles leave, lowering the average kinetic energy of the rest.'] },
      { h: 'Evaporation and boiling compared',
        p: ['**Evaporation** happens at any temperature, only at the surface, with no bubbles, and cools the liquid left behind. **Boiling** happens only at the boiling point, all through the liquid, with bubbles of vapour forming inside it, and the temperature stays constant while energy is supplied.',
          'Evaporation is faster at a higher temperature, because more particles have enough energy to escape; with a larger surface area, because more particles are at the surface; and with air moving over the surface, because it carries escaped particles away before they can return to the liquid.'],
        ex: ['Washing dries fastest on a warm, windy day, hung out spread wide rather than bundled up: a higher temperature, more air movement and a larger surface area all speed up evaporation.',
          'A pan of water on a sunny windowsill slowly evaporates at 25 °C without a single bubble. On a stove it boils at 100 °C with bubbles rising through it, and it stays at 100 °C however high the flame.',
          'Blowing on hot soup cools it faster because the moving air carries away the water molecules that have escaped, so more can leave.'] }
    ]
  },

  'gcse-heat-transfer': {
    sec: [
      { h: 'Comparing conductors, and why fluids conduct poorly',
        p: ['To compare conductors, take rods of the same length and thickness made of different materials, such as copper, steel, glass and wood, and fix a drawing pin to the top of each with the same small blob of wax. Stand their lower ends in the same beaker of hot water. The pin on the best conductor falls first; on a good insulator it may not fall at all.',
          'Gases are poor conductors because their particles are far apart, so collisions that pass energy along are rare. Most liquids are poor conductors too: their particles are close but loosely held, and, like gases, they have no free electrons to carry energy quickly.'],
        ex: ['Put a copper rod and a glass rod of the same size into the same beaker of hot water, each with a drawing pin waxed to its top. The pin on the copper rod drops long before the one on the glass rod.',
          'For a fair test the rods need the same length and thickness and the blobs of wax the same size; otherwise the race says more about the wax than the material.',
          'Water conducts so poorly that you can boil the water at the top of a test tube while an ice cube, held down at the bottom by gauze, stays frozen.'] },
      { h: 'Testing absorbers of infrared',
        p: ['Stand two identical metal plates facing a radiant heater, at the same distance on either side of it: one painted dull black, the other shiny. Fix a drawing pin to the back of each with the same amount of wax, or attach a thermometer to each. Switch on the heater: the pin on the dull black plate falls first, and its thermometer rises faster, because it absorbs more of the infrared.'],
        ex: ['Both plates must be the same size and the same distance from the heater, so that they receive the same infrared and only the surface differs.',
          'This is the absorber test; the Leslie cube is the emitter test. Dull black wins both, because a good absorber of infrared is also a good emitter.',
          'Solar water heating panels are painted dull black so that they absorb as much of the Sun’s radiation as possible.'] },
      { h: 'When several transfers matter at once',
        p: ['In a **fire burning wood or coal**, most of the warmth you feel arrives as infrared radiated from the flames and glowing fuel. Hot gases rise up the chimney by convection, drawing in fresh air to feed the fire and carrying a lot of energy away. Air in the room circulates in convection currents, and the grate and hearth warm up by conduction.',
          'A **car radiator** carries thermal energy away from the engine. A pump sends hot coolant from the engine through the radiator’s thin tubes, so the moving liquid carries the energy (convection). It conducts through the metal walls into thin fins with a large surface area, and air pushed past them by the car’s motion or a fan carries it away by convection. Despite the name, radiation plays only a small part.'],
        ex: ['Sit in front of an open fire and your face is warm while your back stays cool. That one-sided warmth is radiation; warm air from convection would surround you.',
          'An open fire sends much of its energy up the chimney with the rising hot gases, which is why a closed stove heats a room far better.',
          'A car stuck in a traffic jam can overheat because no air is being pushed through the radiator, which is when its electric fan switches on.'] }
    ],
    fix: [
      ['“Black is a good emitter” really means “a good emitter of infrared”, and many surfaces look different there: white paint, skin and snow are almost perfect infrared emitters and absorbers despite looking white. Shiny metal really is poor in both. Judging infrared behaviour by eye is a hidden assumption that often fails.',
        'It is tempting to think a bright, shiny surface gives out more radiation, but it is the other way round. Dull, matt black surfaces are good emitters and good absorbers of infrared; white and shiny surfaces are poor emitters and poor absorbers, and good reflectors. A good absorber is always a good emitter.'],
      ['**Colour in visible light is not colour in infrared.**', '**A good reflector is a poor emitter.**'],
      ['Colour in visible light is a poor guide to infrared. White paint emits infrared almost as well as black paint (about 0.9 against 0.95); it is a shiny metal surface (below 0.1) that emits badly. Exam questions still expect "dull black emits best, shiny silver worst".',
        'A good absorber is also a good emitter: a dull black can of hot water cools faster than a shiny silver one, and a dull black can of cold water warms up faster in the sunshine.'],
      ['Metals are good thermal conductors; wood, plastic, glass and especially air are poor conductors (insulators).',
        'Metals are good thermal conductors; wood, plastic and especially air are poor conductors (insulators). Many solids, such as glass, brick and concrete, lie in between: they conduct better than insulators but far less well than metals.'],
      ['Wood, plastic, glass and especially air are poor conductors: **insulators**.', 'Wood, plastic and especially air are poor conductors: **insulators**. Many solids, such as glass, brick and concrete, lie in between.']
    ]
  }
};
