// Cambridge IGCSE Co-ordinated Sciences (Double Award) 0654, syllabus for 2025–2027 – Physics, topics P1–P6
// Original study content. Topic and subtopic numbering, Core and Supplement split follow the official syllabus.
// Schema: topics → subtopics (objectives, supplement, notes, keyTerms, worked, mistakes, examTips), questions, written.

export const PHYS = [
  {
    id: 'P1', strand: 'phys', emoji: '🚀',
    title: 'Motion, forces and energy',
    subtitle: 'Measurement, motion graphs, mass and weight, density, forces, moments, energy, work, power and pressure',
    summary: 'This is the biggest physics topic and the base for everything else. You learn how to measure things accurately, how to describe motion with numbers and graphs, what forces do to objects, and how energy is stored, transferred and wasted. Most of the physics equations you must recall are in here.',
    subtopics: [
      {
        id: 'P1.1', title: 'Physical quantities and measurement techniques',
        objectives: [
          'Describe the use of rulers and measuring cylinders to find a length or a volume',
          'Describe how to measure a variety of time intervals using clocks and digital timers',
          'Determine an average value for a small distance and for a short interval of time by measuring multiples (including the period of oscillation of a pendulum)'
        ],
        supplement: [
          'Understand that a scalar quantity has magnitude (size) only and that a vector quantity has magnitude and direction',
          'Know that distance, speed, time, mass, energy and temperature are scalars',
          'Know that force, weight, velocity, acceleration and gravitational field strength are vectors'
        ],
        notes: [
          {
            h: 'Measuring length and volume',
            body: 'A **metre rule** or ruler measures lengths to the nearest millimetre. To read it accurately:\n\n- Put your eye directly above the mark you are reading, so you avoid **parallax error** (reading the scale at an angle).\n- Start from the 0 mark, or subtract the starting reading if the end of the rule is worn.\n- Hold the rule right against the object.\n\nA **measuring cylinder** measures the volume of a liquid. Put it on a flat surface, bring your eye level with the liquid surface, and read the bottom of the curved surface (the **meniscus**). Volumes are in cm³ (1 cm³ = 1 ml). Choose a cylinder whose scale has small enough divisions for the volume you are measuring.'
          },
          {
            h: 'Measuring time intervals',
            body: 'Use a **stopwatch** or **digital timer** for intervals of a few seconds or longer, and a clock for long intervals (minutes or hours). A hand-operated stopwatch reads to 0.01 s, but your **reaction time** (about 0.1–0.3 s) is the real limit on accuracy.\n\nFor very short intervals, use an electronic timer started and stopped by **light gates**, which removes reaction time. A data logger can also record time automatically.'
          },
          {
            h: 'Measuring multiples to get an average',
            body: 'Some things are too small or too quick to measure well one at a time. The trick is to **measure many of them together and divide**.\n\n- **Thickness of one sheet of paper:** measure the thickness of a stack of, say, 200 sheets with a ruler, then divide by 200.\n- **Period of a pendulum:** the period is the time for one complete oscillation (there and back). Time 20 oscillations, then divide by 20. Repeat and average.\n\nThis works because the reaction-time error happens only once (at the start and end), so it is shared over many oscillations. Start timing as the bob passes the **centre** of its swing, where it moves fastest and is easiest to judge; use a marker (fiducial mark) there.'
          },
          {
            h: 'Scalars and vectors',
            body: 'A **scalar** quantity has **magnitude (size) only**. A **vector** quantity has **magnitude and direction**.',
            table: { head: ['Scalars (size only)', 'Vectors (size and direction)'], rows: [['distance', 'force'], ['speed', 'weight'], ['time', 'velocity'], ['mass', 'acceleration'], ['energy', 'gravitational field strength'], ['temperature', '–']] },
            sup: true
          }
        ],
        keyTerms: [
          ['Parallax error', 'An error in reading a scale caused by looking at it from an angle instead of straight on.'],
          ['Period (of a pendulum)', 'The time taken for one complete oscillation.'],
          ['Meniscus', 'The curved surface of a liquid in a narrow tube; read the bottom of it for water.'],
          ['Scalar', 'A quantity that has magnitude (size) only.'],
          ['Vector', 'A quantity that has both magnitude and direction.']
        ],
        worked: [
          {
            q: 'A student times 20 complete oscillations of a pendulum. The stopwatch reads 31.6 s. Calculate the period.',
            steps: [
              'Period = total time ÷ number of oscillations.',
              'Period = 31.6 ÷ 20.',
              'Period = 1.58 s.'
            ],
            answer: '1.58 s'
          },
          {
            q: 'A stack of 250 sheets of paper is 2.5 cm thick. Find the thickness of one sheet in mm.',
            steps: [
              'Convert: 2.5 cm = 25 mm.',
              'One sheet = 25 ÷ 250.',
              'One sheet = 0.10 mm.'
            ],
            answer: '0.10 mm'
          }
        ],
        mistakes: [
          'Timing just one oscillation. Your reaction time is then a big fraction of the reading. Time at least 10–20 and divide.',
          'Counting “1” as you start the stopwatch. Count “0” at the start, then 1, 2, 3… for each completed oscillation.',
          'Calling weight a scalar. Weight is a force, so it is a vector (it acts downwards).'
        ],
        examTips: [
          'When asked how to improve accuracy of a timing, write: “time several (e.g. 20) oscillations and divide by the number of oscillations; repeat and take an average”.',
          'Speed is a scalar, velocity is a vector. If the direction matters in the question, use “velocity”.'
        ]
      },
      {
        id: 'P1.2', title: 'Motion',
        objectives: [
          'Define speed as distance travelled per unit time; recall and use v = s / t',
          'Recall and use average speed = total distance travelled ÷ total time taken',
          'Sketch, plot and interpret distance–time and speed–time graphs',
          'Know that an object with increasing speed is accelerating and one with decreasing speed is decelerating',
          'Determine, qualitatively, from the shape of a distance–time or speed–time graph when an object is at rest, moving with constant speed, accelerating or decelerating',
          'Calculate speed from the gradient of a straight-line section of a distance–time graph',
          'Calculate the area under a speed–time graph to find the distance travelled for constant speed and for constant acceleration'
        ],
        supplement: [
          'Define velocity as speed in a given direction',
          'Define acceleration as change in velocity per unit time; recall and use a = Δv / Δt',
          'Determine from given data or the shape of a speed–time graph when an object is moving with constant acceleration or changing acceleration',
          'Calculate acceleration from the gradient of a straight-line section of a speed–time graph',
          'Know that deceleration is a negative acceleration and use this in calculations',
          'Know that the acceleration of free fall g near the Earth’s surface is approximately constant and is approximately 9.8 m/s²'
        ],
        notes: [
          {
            h: 'Speed and average speed',
            body: '**Speed** is the distance travelled per unit time.\n\n`v = s / t`   (speed in m/s, distance in m, time in s)\n\nMost journeys do not happen at one steady speed, so we often use **average speed**:\n\n`average speed = total distance travelled ÷ total time taken`\n\nInclude every part of the journey in the total time, even stops. Other units are fine if they match, e.g. km/h with km and hours. To change km/h to m/s, divide by 3.6.'
          },
          {
            h: 'Distance–time graphs',
            body: 'On a distance–time graph the **gradient = speed**.\n\n- **Horizontal line:** distance not changing, so the object is **at rest**.\n- **Straight sloping line:** constant speed. A steeper line means a higher speed.\n- **Curve getting steeper:** speed increasing, so the object is **accelerating**.\n- **Curve getting less steep:** speed decreasing, so it is **decelerating**.\n\nTo find a speed, pick two points far apart on a straight section and use `gradient = change in distance ÷ change in time`.'
          },
          {
            h: 'Speed–time graphs',
            body: 'On a speed–time graph:\n\n- **Horizontal line:** constant speed (not at rest, unless the line is on the time axis).\n- **Straight line sloping up:** speeding up at a steady rate (constant acceleration).\n- **Straight line sloping down:** slowing down at a steady rate (constant deceleration).\n- **Line on the time axis:** at rest.\n\nThe **area under the graph = distance travelled**. Split the area into rectangles (constant speed: `distance = speed × time`) and triangles (constant acceleration from or to rest: `distance = ½ × base × height`).'
          },
          {
            h: 'Velocity and acceleration',
            body: '**Velocity** is speed in a given direction. Two cars at 20 m/s travelling in opposite directions have the same speed but different velocities.\n\n**Acceleration** is the change in velocity per unit time:\n\n`a = Δv / Δt`   (a in m/s², Δv in m/s, Δt in s)\n\nOn a speed–time graph, the **gradient of a straight section = acceleration**. A steeper line means a bigger acceleration.\n\nIf the object is slowing down, Δv is negative, so the acceleration is negative. A **deceleration is a negative acceleration**. For example, slowing from 20 m/s to 5 m/s in 3 s gives `a = (5 − 20) / 3 = −5 m/s²`, which is a deceleration of 5 m/s².',
            sup: true
          },
          {
            h: 'Constant and changing acceleration; free fall',
            body: 'On a speed–time graph:\n\n- a **straight sloping line** means **constant acceleration** (the gradient does not change);\n- a **curve** means **changing acceleration**. If the curve gets less steep, the acceleration is decreasing (e.g. a skydiver approaching terminal velocity).\n\nNear the Earth’s surface, every object falling freely (with no air resistance) has the same acceleration, the **acceleration of free fall g ≈ 9.8 m/s²**. It is approximately constant close to the surface. With air resistance, a falling object’s acceleration gets smaller as it speeds up, until it reaches a steady terminal speed.',
            sup: true
          }
        ],
        keyTerms: [
          ['Speed', 'Distance travelled per unit time.'],
          ['Average speed', 'Total distance travelled divided by total time taken.'],
          ['Velocity', 'Speed in a given direction.'],
          ['Acceleration', 'Change in velocity per unit time.'],
          ['Deceleration', 'A negative acceleration; the object is slowing down.'],
          ['Acceleration of free fall (g)', 'The acceleration of an object falling with no air resistance; about 9.8 m/s² near the Earth’s surface.']
        ],
        worked: [
          {
            q: 'A cyclist rides 3.6 km in 12 minutes. Calculate her average speed in m/s.',
            steps: [
              'Convert units: 3.6 km = 3600 m; 12 min = 12 × 60 = 720 s.',
              'Average speed = total distance ÷ total time.',
              'Average speed = 3600 ÷ 720 = 5.0 m/s.'
            ],
            answer: '5.0 m/s'
          },
          {
            q: 'A train speeds up uniformly from rest to 12 m/s in 6.0 s, then travels at 12 m/s for a further 10 s. Find the total distance travelled.',
            steps: [
              'Distance = area under the speed–time graph.',
              'Triangle (accelerating): ½ × 6.0 × 12 = 36 m.',
              'Rectangle (constant speed): 10 × 12 = 120 m.',
              'Total = 36 + 120 = 156 m.'
            ],
            answer: '156 m'
          },
          {
            sup: true, q: 'A car’s velocity increases from 4.0 m/s to 16 m/s in 5.0 s. Calculate its acceleration.',
            steps: [
              'a = Δv / Δt.',
              'Δv = 16 − 4.0 = 12 m/s.',
              'a = 12 / 5.0 = 2.4 m/s².'
            ],
            answer: '2.4 m/s²'
          },
          {
            sup: true, q: 'A bus travelling at 15 m/s brakes and stops in 6.0 s. Calculate its acceleration and state what the sign means.',
            steps: [
              'a = Δv / Δt = (0 − 15) / 6.0.',
              'a = −2.5 m/s².',
              'The minus sign shows it is a deceleration of 2.5 m/s².'
            ],
            answer: '−2.5 m/s² (a deceleration of 2.5 m/s²)'
          },
          { q: 'On a distance–time graph, a straight line goes from (4 s, 10 m) to (12 s, 58 m). Calculate the speed.', steps: ['Speed = gradient of a distance–time graph.', 'Gradient = change in distance ÷ change in time = (58 − 10) ÷ (12 − 4).', 'Speed = 48 ÷ 8 = 6.0 m/s.'], answer: '6.0 m/s' }
        ],
        mistakes: [
          'Reading a horizontal line on a speed–time graph as “at rest”. It means constant speed. Only a horizontal line on a distance–time graph means at rest.',
          'Finding distance from a speed–time graph using speed × time for a sloping section. Use the area of the triangle (½ × base × height).',
          'Forgetting to include stopped time when working out average speed.',
          'Using the final speed instead of the change in speed in a = Δv / Δt.'
        ],
        examTips: [
          'Write the equation first, then substitute, then give the answer with a unit. Each step can earn a mark.',
          'For “describe the motion” questions, use the exact words: at rest, constant speed, accelerating, decelerating, and quote values from the graph.',
          'Unit of acceleration is m/s² (not m/s). Many candidates lose the unit mark here.'
        ]
      },
      {
        id: 'P1.3', title: 'Mass and weight',
        objectives: [
          'State that mass is a measure of the quantity of matter in an object',
          'State that weight is the gravitational force on an object that has mass',
          'Define gravitational field strength g as the gravitational force per unit mass; recall and use g = W / m and know that near the Earth’s surface g is approximately 9.8 N/kg'
        ],
        supplement: [
          'Describe, and use the concept of, weight as the effect of a gravitational field on a mass',
          'Know that gravitational field strength is equivalent to the acceleration of free fall'
        ],
        notes: [
          {
            h: 'Mass is not weight',
            body: '**Mass** is a measure of the **quantity of matter** in an object. It is measured in **kilograms (kg)** and does not change when you move the object somewhere else.\n\n**Weight** is the **gravitational force** on an object that has mass. Because it is a force, it is measured in **newtons (N)** and it acts towards the centre of the Earth (downwards).\n\nAn astronaut on the Moon has the same mass as on Earth, but a smaller weight, because the Moon’s gravity is weaker.'
          },
          {
            h: 'Gravitational field strength',
            body: '**Gravitational field strength g** is the gravitational force per unit mass:\n\n`g = W / m`   so   `W = m × g`\n\n(W in N, m in kg, g in N/kg)\n\nNear the Earth’s surface **g ≈ 9.8 N/kg**: each kilogram is pulled down with a force of 9.8 N. On the Moon g is about 1.6 N/kg.\n\nYou can compare masses using a **balance**: two objects with equal weights in the same field have equal masses.'
          },
          {
            h: 'Weight as the effect of a field; g as an acceleration',
            body: 'A **gravitational field** is a region where a mass feels a force. Your weight is simply the effect of the Earth’s field acting on your mass. A different field (Moon, Mars) gives a different weight for the same mass.\n\nThe unit N/kg is the same as m/s², because 1 N = 1 kg m/s². So **gravitational field strength is equivalent to the acceleration of free fall**: on Earth, g = 9.8 N/kg means a freely falling object accelerates at 9.8 m/s².',
            sup: true
          }
        ],
        keyTerms: [
          ['Mass', 'A measure of the quantity of matter in an object.'],
          ['Weight', 'The gravitational force on an object that has mass.'],
          ['Gravitational field strength', 'The gravitational force per unit mass.'],
          ['Gravitational field', 'A region in which a mass experiences a force due to gravity.']
        ],
        worked: [
          {
            q: 'A student has a mass of 65 kg. Calculate her weight on Earth (g = 9.8 N/kg).',
            steps: [
              'W = m × g.',
              'W = 65 × 9.8.',
              'W = 637 N (≈ 640 N).'
            ],
            answer: '637 N'
          },
          {
            q: 'A rock weighs 37 N on Mars. Its mass is 10 kg. Calculate the gravitational field strength on Mars.',
            steps: [
              'g = W / m.',
              'g = 37 / 10.',
              'g = 3.7 N/kg.'
            ],
            answer: '3.7 N/kg'
          },
          { q: 'A suitcase weighs 186 N on Earth. The airline allows a mass of 20 kg. Is the suitcase within the limit? (g = 9.8 N/kg)', steps: ['Rearrange g = W ÷ m to give m = W ÷ g.', 'm = 186 ÷ 9.8 = 18.98 kg.', 'Compare: 19 kg is less than 20 kg.'], answer: 'Yes. Its mass is 19 kg.' }
        ],
        mistakes: [
          'Giving weight in kg. Weight is a force, so its unit is N.',
          'Saying mass changes on the Moon. Mass stays the same everywhere; only weight changes.'
        ],
        examTips: [
          'Definition of weight for full marks: “the gravitational force on an object that has mass”. Do not just write “how heavy something is”.',
          'Use g = 9.8 N/kg unless the question gives a different value.'
        ]
      },
      {
        id: 'P1.4', title: 'Density',
        objectives: [
          'Define density as mass per unit volume; recall and use ρ = m / V',
          'Describe how to determine the density of a liquid, of a regularly shaped solid and of an irregularly shaped solid which sinks in a liquid (volume by displacement), including appropriate calculations',
          'Determine whether an object floats or sinks based on density data'
        ],
        notes: [
          {
            h: 'What density means',
            body: '**Density** is mass per unit volume:\n\n`ρ = m / V`\n\nρ (the Greek letter rho) is in **g/cm³** when m is in g and V in cm³, or in **kg/m³** when m is in kg and V in m³. To convert, **1 g/cm³ = 1000 kg/m³**. Water has a density of about 1.0 g/cm³ (1000 kg/m³).\n\nDense materials (like lead, 11.3 g/cm³) pack a lot of mass into a small volume.'
          },
          {
            h: 'Measuring density',
            body: '**Regular solid (e.g. a block):** measure mass on a balance. Measure length, width and height with a ruler; `volume = l × w × h`. Then ρ = m / V.\n\n**Irregular solid that sinks (e.g. a stone):** measure mass on a balance. Part-fill a measuring cylinder with water and read the volume. Lower the stone in gently (on a thread) and read the new volume. **Volume of stone = new reading − first reading** (volume by displacement). A displacement (eureka) can is another way: collect the overflow water and measure its volume.\n\n**Liquid:** find the mass of an empty measuring cylinder, pour in a measured volume of liquid, find the new mass. **Mass of liquid = full − empty**. Then ρ = m / V.'
          },
          {
            h: 'Floating and sinking',
            body: 'Compare the density of the object with the density of the liquid:\n\n- object **less dense** than the liquid → it **floats**;\n- object **more dense** than the liquid → it **sinks**.\n\nThis also works for liquids that do not mix: the less dense liquid floats on top (oil floats on water). Ice (0.92 g/cm³) floats on water (1.0 g/cm³).'
          }
        ],
        keyTerms: [
          ['Density', 'Mass per unit volume.'],
          ['Displacement method', 'Finding the volume of an irregular solid by measuring the volume of liquid it pushes aside when fully submerged.']
        ],
        worked: [
          {
            q: 'A stone has a mass of 156 g. A measuring cylinder reads 50 cm³ of water; with the stone fully under water it reads 70 cm³. Calculate the density of the stone in g/cm³ and in kg/m³.',
            steps: [
              'Volume of stone = 70 − 50 = 20 cm³.',
              'ρ = m / V = 156 / 20 = 7.8 g/cm³.',
              'In kg/m³: 7.8 × 1000 = 7800 kg/m³.'
            ],
            answer: '7.8 g/cm³ = 7800 kg/m³'
          },
          {
            q: 'An empty measuring cylinder has a mass of 120 g. With 50 cm³ of cooking oil it has a mass of 166 g. Will a piece of wood of density 0.95 g/cm³ float on the oil?',
            steps: [
              'Mass of oil = 166 − 120 = 46 g.',
              'ρ of oil = 46 / 50 = 0.92 g/cm³.',
              'Wood (0.95 g/cm³) is denser than oil (0.92 g/cm³).',
              'So the wood sinks in the oil.'
            ],
            answer: 'Oil density 0.92 g/cm³; the wood sinks.'
          },
          { q: 'A glass block measures 11.0 cm by 6.0 cm by 2.0 cm. Its mass is 330 g. Calculate its density.', steps: ['Volume = length × width × height = 11.0 × 6.0 × 2.0 = 132 cm³.', 'Density = mass ÷ volume = 330 ÷ 132.', 'Density = 2.5 g/cm³.'], answer: '2.5 g/cm³' }
        ],
        mistakes: [
          'Using the total reading in the measuring cylinder as the stone’s volume. Subtract the starting volume.',
          'Mixing units, e.g. mass in kg with volume in cm³. Make them match first.',
          'Including the mass of the container when finding the mass of a liquid.'
        ],
        examTips: [
          'In “describe an experiment” questions, name the instrument for each measurement (balance for mass, ruler or measuring cylinder for volume) and give the equation you would use.',
          'For floating questions, always state the comparison: “the object is less dense than the water, so it floats”.'
        ]
      },
      {
        id: 'P1.5', title: 'Forces',
        objectives: [
          'Know that forces may produce changes in the size, shape and motion of an object',
          'Determine the resultant of two or more forces acting along the same straight line',
          'Describe friction as the force between two surfaces that may impede relative motion and produce heating',
          'Know that friction (drag) acts on an object moving through a liquid or a gas (e.g. air resistance)',
          'Know that an object either remains at rest or continues in a straight line at constant speed unless there is a resultant force on the object',
          'Describe the moment of a force as a measure of its turning effect and give everyday examples',
          'Define moment = force × perpendicular distance from the pivot; recall and use this equation',
          'State that, when there is no resultant force and no resultant moment, an object is in equilibrium',
          'Understand what is meant by centre of gravity and know its position for rectangular blocks, spheres and cylinders',
          'Describe an experiment to find the centre of gravity of an irregularly shaped plane lamina',
          'Describe, qualitatively, the effect of the position of the centre of gravity on the stability of simple objects'
        ],
        supplement: [
          'Recall and use F = ma and know that the resultant force and the acceleration are in the same direction',
          'Sketch, plot and interpret load–extension graphs for an elastic solid and describe the associated experimental procedures',
          'Define the spring constant as force per unit extension; recall and use k = F / x',
          'Define and use the term “limit of proportionality” for a load–extension graph and identify this point on the graph',
          'Apply the principle of moments to situations with one force each side of the pivot, including balancing of a beam'
        ],
        notes: [
          {
            h: 'P1.5.1 What forces do; resultant force',
            body: 'A force is a push or a pull, measured in **newtons (N)**. Forces can change an object’s **size**, **shape** and **motion** (its speed or direction).\n\nWhen several forces act along the same line, add them as vectors: forces in the same direction add; forces in opposite directions subtract. The single force that has the same effect as all of them is the **resultant force**.\n\n- 12 N right and 5 N left → resultant 7 N to the right.\n- 30 N up and 30 N down → resultant 0 N (the forces are **balanced**).\n\nIf the resultant force is zero, an object **stays at rest**, or **keeps moving in a straight line at constant speed**. Only a resultant force can change its speed or direction.'
          },
          {
            h: 'Friction and drag',
            body: '**Friction** is the force between two surfaces that **impedes (opposes) relative motion** and **produces heating**. Rub your hands together and they warm up: kinetic energy is transferred to thermal energy.\n\nFriction also acts on objects moving through fluids, where it is called **drag**:\n\n- through a **liquid**, e.g. water resistance on a swimmer;\n- through a **gas**, e.g. **air resistance** on a car or a skydiver.\n\nDrag gets bigger as the object goes faster. When drag equals the driving force (or weight, for a falling object), the resultant force is zero and the object moves at a steady **terminal velocity**.'
          },
          {
            h: 'F = ma and springs',
            body: 'A resultant force makes a mass accelerate:\n\n`F = m a`   (F in N, m in kg, a in m/s²)\n\nThe **acceleration is in the same direction as the resultant force**. Always use the resultant (overall) force, not just one of the forces.\n\n**Stretching a spring.** Hang a spring from a clamp, with a metre rule beside it. Record the length with no load. Add masses (loads) one at a time, recording the new length each time. **Extension = new length − original length**. Plot a **load–extension graph**.\n\nUp to the **limit of proportionality**, the graph is a straight line through the origin: extension is proportional to load. Beyond this point the graph curves. The **spring constant** k is the force per unit extension:\n\n`k = F / x`   (k in N/m or N/cm, F in N, x in m or cm)\n\nA stiffer spring has a bigger k (a steeper load–extension line).',
            sup: true
          },
          {
            h: 'P1.5.2 Moments (turning effects)',
            body: 'The **moment** of a force is a measure of its **turning effect** about a pivot:\n\n`moment = force × perpendicular distance from the pivot`   (N m)\n\nEveryday examples: opening a door (push far from the hinges), using a spanner, a see-saw, a wheelbarrow, a crowbar. A longer handle gives a bigger moment for the same force.\n\nAn object is in **equilibrium** when there is **no resultant force and no resultant moment**: it does not start to move or to turn.\n\n**Principle of moments** (Supplement): for a balanced object, **sum of clockwise moments = sum of anticlockwise moments** about the pivot. For one force on each side: `F₁ × d₁ = F₂ × d₂`.'
          },
          {
            h: 'P1.5.3 Centre of gravity and stability',
            body: 'The **centre of gravity** is the point through which the whole weight of an object seems to act. For a uniform **rectangular block, sphere or cylinder** it is at the geometric **centre**.\n\n**Finding it for an irregular flat shape (lamina):**\n\n- Make a small hole near the edge and hang the lamina from a pin so it swings freely.\n- Hang a **plumb line** from the same pin and draw a line along it.\n- Repeat from a second (and third) hole.\n- The centre of gravity is where the lines **cross**.\n\n**Stability:** an object is more stable (harder to topple) if it has a **low centre of gravity** and a **wide base**. It topples when its centre of gravity moves outside the edge of its base, because its weight then gives a moment that turns it further over.'
          }
        ],
        keyTerms: [
          ['Resultant force', 'The single force that has the same effect as all the forces acting on an object together.'],
          ['Friction', 'The force between two surfaces that impedes relative motion and produces heating.'],
          ['Drag', 'Friction acting on an object moving through a liquid or a gas (air resistance in air).'],
          ['Spring constant', 'Force per unit extension.'],
          ['Limit of proportionality', 'The point beyond which extension is no longer proportional to load (the load–extension graph stops being a straight line).'],
          ['Moment', 'Force × perpendicular distance from the pivot; a measure of the turning effect of a force.'],
          ['Equilibrium', 'The state of an object with no resultant force and no resultant moment acting on it.'],
          ['Centre of gravity', 'The point through which the weight of an object appears to act.']
        ],
        worked: [
          {
            sup: true, q: 'A car of mass 800 kg has a driving force of 4000 N and total resistive forces of 1600 N. Calculate its acceleration.',
            steps: [
              'Resultant force = 4000 − 1600 = 2400 N forwards.',
              'F = m a, so a = F / m.',
              'a = 2400 / 800 = 3.0 m/s² (forwards).'
            ],
            answer: '3.0 m/s²'
          },
          {
            sup: true, q: 'A spring stretches by 4.0 cm when a load of 6.0 N is hung on it (within the limit of proportionality). Calculate the spring constant in N/m, and the extension for a load of 9.0 N.',
            steps: [
              'x = 4.0 cm = 0.040 m.',
              'k = F / x = 6.0 / 0.040 = 150 N/m.',
              'For 9.0 N: x = F / k = 9.0 / 150 = 0.060 m.',
              'x = 6.0 cm.'
            ],
            answer: 'k = 150 N/m; extension 6.0 cm'
          },
          {
            sup: true, q: 'A child of weight 400 N sits 1.5 m from the pivot of a see-saw. Where must a child of weight 300 N sit on the other side to balance it?',
            steps: [
              'Principle of moments: clockwise moment = anticlockwise moment.',
              '400 × 1.5 = 300 × d.',
              '600 = 300 d.',
              'd = 2.0 m from the pivot.'
            ],
            answer: '2.0 m from the pivot'
          },
          {
            q: 'A force of 25 N is applied at right angles to the end of a 0.20 m spanner. Calculate the moment.',
            steps: [
              'moment = force × perpendicular distance from the pivot.',
              'moment = 25 × 0.20.',
              'moment = 5.0 N m.'
            ],
            answer: '5.0 N m'
          },
          { q: 'A box is pulled to the right with a force of 45 N. Friction is 18 N and air resistance is 2 N, both to the left. Find the resultant force and say what happens to the motion of the box.', steps: ['Add the forces that act in the same direction: 18 + 2 = 20 N to the left.', 'Take the smaller total from the larger: 45 − 20 = 25 N.', 'The larger total is to the right, so the resultant is to the right, and the box speeds up in that direction.'], answer: '25 N to the right; the box accelerates to the right.' }
        ],
        mistakes: [
          'Using one force in F = ma instead of the resultant force.',
          'Plotting length instead of extension on a load–extension graph. Extension = new length − original length.',
          'Using the distance along a slanted lever instead of the perpendicular distance from the pivot.',
          'Saying an object with no resultant force must be stationary. It can also move at constant velocity.'
        ],
        examTips: [
          'Moment unit is N m (newton metre). Do not write N/m.',
          'For the centre-of-gravity experiment, mark scheme points are: hang from a point, plumb line, draw line, repeat from another point, where lines cross.',
          'For stability, say “lower centre of gravity” and “wider base”; for toppling, say “the line of action of the weight falls outside the base”.'
        ]
      },
      {
        id: 'P1.6', title: 'Energy, work and power',
        objectives: [
          'State that energy may be stored as kinetic, gravitational potential, chemical, elastic (strain), nuclear, electrostatic and internal (thermal)',
          'Describe how energy is transferred between stores during events and processes, including by forces (mechanical work done), electrical currents (electrical work done), heating and by electromagnetic, sound and other waves',
          'Know the principle of conservation of energy and apply it to simple examples, including simple flow diagrams',
          'Understand that mechanical or electrical work done is equal to the energy transferred',
          'Recall and use W = Fd = ΔE',
          'Describe how useful energy or electrical power is obtained from fossil fuels, biofuels, water (waves, tides, hydroelectric dams), geothermal resources, nuclear fission, solar cells, solar thermal collectors and wind turbines, including boiler, turbine and generator where used',
          'Give advantages and disadvantages of each energy resource in terms of renewability, availability, reliability, scale and environmental impact',
          'Understand, qualitatively, the concept of efficiency of energy transfer',
          'Define power as work done per unit time and as energy transferred per unit time; recall and use P = W / t and P = ΔE / t'
        ],
        supplement: [
          'Recall and use Ek = ½mv²',
          'Recall and use ΔEp = mgΔh',
          'Know that radiation from the Sun is the main source of energy for all our energy resources except geothermal, nuclear and tidal',
          'Know that energy is released by nuclear fusion in the Sun',
          'Know that energy is released by nuclear fission in nuclear reactors',
          'Define efficiency as (useful energy output ÷ total energy input) × 100% and (useful power output ÷ total power input) × 100%; recall and use these equations'
        ],
        notes: [
          {
            h: 'P1.6.1 Energy stores and transfers',
            body: 'Energy is stored in different **stores**:',
            table: { head: ['Store', 'Example'], rows: [['kinetic', 'a moving car'], ['gravitational potential', 'a book on a high shelf'], ['chemical', 'food, fuel, a battery'], ['elastic (strain)', 'a stretched spring or bow'], ['nuclear', 'uranium in a reactor'], ['electrostatic', 'two charges held apart'], ['internal (thermal)', 'a hot cup of tea']] }
          },
          {
            h: 'How energy is transferred; conservation of energy',
            body: 'Energy moves between stores in four ways:\n\n- by **forces** doing mechanical work (a crane lifting a load);\n- by **electrical currents** doing electrical work (a kettle element);\n- by **heating** (a hot plate warming a pan);\n- by **waves**: electromagnetic (light from the Sun), sound and others.\n\n**Principle of conservation of energy:** energy cannot be created or destroyed, only transferred from one store to another. The total is always the same. In a real device, some energy goes into stores we do not want, usually thermal energy of the surroundings, so it is **wasted** (dissipated).\n\nA simple flow diagram: a torch: chemical store (battery) → electrical work → light (useful) + thermal energy of surroundings (wasted).'
          },
          {
            h: 'Kinetic and gravitational potential energy',
            body: 'Kinetic energy depends on mass and speed:\n\n`Ek = ½ m v²`   (J, kg, m/s)\n\nDoubling the speed makes Ek **four** times bigger.\n\nThe change in gravitational potential energy when an object moves up or down:\n\n`ΔEp = m g Δh`   (J, kg, N/kg, m)\n\nFor a falling object with no air resistance, all the Ep lost becomes Ek: `m g Δh = ½ m v²`. The mass cancels, so all objects fall the same way without air resistance.',
            sup: true
          },
          {
            h: 'P1.6.2 Work done',
            body: '**Work done** is energy transferred. When a force moves an object, mechanical work is done:\n\n`W = F d = ΔE`   (W in J, F in N, d in m measured in the direction of the force)\n\nOne **joule** is the work done when a force of 1 N moves through 1 m. Electrical work done is also equal to energy transferred: a current in a heater does work and the energy ends up in the thermal store.\n\nIf you push a wall and it does not move, d = 0, so no work is done on the wall.'
          },
          {
            h: 'P1.6.3 Energy resources',
            body: 'Many power stations use a **boiler** to heat water into steam; the steam turns a **turbine**, which turns a **generator** to produce electricity.',
            table: {
              head: ['Resource', 'How it works', 'For', 'Against'],
              rows: [
                ['Fossil fuels (coal, oil, gas)', 'burned in a boiler → steam → turbine → generator', 'reliable, large scale, available on demand', 'non-renewable; CO₂ (climate change); SO₂ (acid rain)'],
                ['Biofuels (wood, ethanol, biogas)', 'burned like fossil fuels', 'renewable; plants absorb CO₂ as they grow', 'land needed for crops; still releases CO₂ when burned'],
                ['Hydroelectric dam', 'water stored high up flows down through turbines', 'renewable, reliable, quick start-up, no fuel cost', 'floods valleys and habitats; few suitable sites; high build cost'],
                ['Tides', 'tidal barrage traps water; it flows through turbines', 'renewable, predictable', 'few suitable estuaries; affects wildlife; not constant through the day'],
                ['Waves', 'up-and-down motion of waves drives a generator', 'renewable, no fuel', 'unreliable (depends on weather); small scale; hazard to shipping'],
                ['Geothermal', 'hot rocks heat water to steam → turbine', 'renewable, reliable', 'only in volcanic areas; drilling is expensive'],
                ['Nuclear fission', 'fission heats water in a boiler → steam → turbine', 'large scale, reliable, no CO₂ when running', 'non-renewable; radioactive waste; risk of accidents'],
                ['Solar cells', 'light transferred directly to electricity', 'renewable, no pollution when running', 'no output at night; low output when cloudy; large area for big outputs'],
                ['Solar thermal collectors', 'infrared from the Sun heats water in pipes', 'renewable, cheap to run', 'only in sunny weather; heats water but does not generate much electricity'],
                ['Wind turbines', 'wind turns blades connected to a generator', 'renewable, no fuel cost', 'unreliable (wind varies); noisy; spoil the view; many needed']
              ]
            }
          },
          {
            h: 'Where the energy comes from',
            body: '**Radiation from the Sun is the main source of energy for all our energy resources except geothermal, nuclear and tidal.** Fossil fuels and biofuels store energy captured by photosynthesis; wind and waves are driven by uneven heating of the Earth by the Sun; hydroelectric power depends on rain from water evaporated by the Sun.\n\nThe exceptions: **geothermal** (heat from inside the Earth), **nuclear** (energy stored in nuclei) and **tidal** (mainly the gravitational pull of the Moon).\n\nThe Sun releases energy by **nuclear fusion** (light nuclei joining). Nuclear power stations release energy by **nuclear fission** (heavy nuclei splitting).',
            sup: true
          },
          {
            h: 'Efficiency',
            body: 'No device transfers all its input energy usefully. **Efficiency** tells you what fraction is useful. A more efficient device wastes less energy.\n\n`efficiency = (useful energy output ÷ total energy input) × 100%`\n\n`efficiency = (useful power output ÷ total power input) × 100%`\n\nEfficiency can never be more than 100%, because energy cannot be created.',
            sup: true
          },
          {
            h: 'P1.6.4 Power',
            body: '**Power** is the work done per unit time, or the energy transferred per unit time:\n\n`P = W / t`   and   `P = ΔE / t`\n\nPower is measured in **watts (W)**: 1 W = 1 J/s. 1 kW = 1000 W. A 2 kW kettle transfers 2000 J every second.'
          }
        ],
        keyTerms: [
          ['Principle of conservation of energy', 'Energy cannot be created or destroyed, only transferred between stores; the total stays the same.'],
          ['Work done', 'Energy transferred when a force moves through a distance (or when a current flows); W = Fd.'],
          ['Power', 'Work done per unit time, or energy transferred per unit time.'],
          ['Efficiency', 'The fraction (or percentage) of the total energy input that is transferred usefully.'],
          ['Renewable resource', 'An energy resource that is naturally replaced and will not run out.'],
          ['Kinetic energy', 'Energy stored in a moving object.']
        ],
        worked: [
          {
            q: 'A boy pushes a box 8.0 m across a floor with a force of 250 N. Calculate the work done.',
            steps: [
              'W = F d.',
              'W = 250 × 8.0.',
              'W = 2000 J.'
            ],
            answer: '2000 J (2.0 kJ)'
          },
          {
            q: 'A crane lifts a load, doing 24 000 J of work in 40 s. Calculate its useful power output.',
            steps: [
              'P = W / t.',
              'P = 24 000 / 40.',
              'P = 600 W.'
            ],
            answer: '600 W'
          },
          {
            sup: true, q: 'A 2.0 kg ball is dropped from 5.0 m. Ignoring air resistance, calculate the speed just before it hits the ground.',
            steps: [
              'Ep lost = m g Δh = 2.0 × 9.8 × 5.0 = 98 J.',
              'Ek gained = Ep lost = 98 J.',
              '½ m v² = 98, so ½ × 2.0 × v² = 98, v² = 98.',
              'v = √98 = 9.9 m/s.'
            ],
            answer: '9.9 m/s'
          },
          {
            sup: true, q: 'An electric motor takes in 800 J of energy and gives 600 J of useful kinetic energy. Calculate its efficiency.',
            steps: [
              'efficiency = useful energy output ÷ total energy input × 100%.',
              'efficiency = 600 / 800 × 100%.',
              'efficiency = 75%.'
            ],
            answer: '75%'
          },
          { q: 'A 1200 kg car travels at 15 m/s. Calculate its kinetic energy. The brakes stop the car in a distance of 45 m. Calculate the average braking force.', steps: ['Ek = ½mv² = ½ × 1200 × 15² = ½ × 1200 × 225 = 135 000 J.', 'The brakes do work equal to the kinetic energy transferred: W = Fd.', 'F = W ÷ d = 135 000 ÷ 45 = 3000 N.'], answer: '135 000 J; 3000 N', sup: true }
        ],
        mistakes: [
          'Forgetting to square v in Ek = ½mv², or squaring the ½m as well.',
          'Saying energy is “used up” or “lost”. Say it is transferred to the thermal store of the surroundings (wasted).',
          'Claiming nuclear power is renewable. It uses uranium, which is non-renewable.',
          'Listing “wind is free” as the only advantage. Exam answers need renewability, reliability, scale or environmental impact.'
        ],
        examTips: [
          'When comparing energy resources, use the five words from the syllabus: renewable, available, reliable, scale, environmental impact.',
          'For power stations, describe the chain: fuel heats water in a boiler → steam turns turbine → turbine turns generator.',
          'Give efficiency either as a percentage or a decimal, but never more than 100% (or 1).'
        ]
      },
      {
        id: 'P1.7', title: 'Pressure',
        objectives: [
          'Describe how pressure varies with force and area in the context of everyday examples',
          'Define pressure as force per unit area; recall and use p = F / A'
        ],
        notes: [
          {
            h: 'Pressure = force ÷ area',
            body: '**Pressure** is the force per unit area:\n\n`p = F / A`   (p in pascals, Pa; F in N; A in m²)\n\n**1 Pa = 1 N/m²**. If A is in cm², the pressure comes out in N/cm²; 1 N/cm² = 10 000 Pa.\n\n- A **bigger force** on the same area gives a **bigger pressure**.\n- The same force on a **smaller area** gives a **bigger pressure**.'
          },
          {
            h: 'Everyday examples',
            body: '**Small area → high pressure (to cut or pierce):** a sharp knife, a drawing pin point, stiletto heels that dent floors, a nail point.\n\n**Large area → low pressure (to stop sinking or damage):** snowshoes and skis, wide tyres on tractors, camel’s feet on sand, a wide strap on a heavy bag, railway sleepers spreading the train’s weight.\n\nA person lying on a bed of many nails is safe because the weight is spread over hundreds of points, so the pressure at each one is small.'
          }
        ],
        keyTerms: [
          ['Pressure', 'Force per unit area.'],
          ['Pascal (Pa)', 'The unit of pressure; 1 Pa = 1 N/m².']
        ],
        worked: [
          {
            q: 'A box of weight 600 N rests on a base of area 0.040 m². Calculate the pressure on the floor.',
            steps: [
              'p = F / A.',
              'p = 600 / 0.040.',
              'p = 15 000 Pa.'
            ],
            answer: '15 000 Pa (15 kPa)'
          },
          {
            q: 'An elephant of weight 50 000 N stands on four feet, each of area 0.10 m². Calculate the pressure under its feet.',
            steps: [
              'Total area = 4 × 0.10 = 0.40 m².',
              'p = F / A = 50 000 / 0.40.',
              'p = 125 000 Pa.'
            ],
            answer: '125 000 Pa (1.25 × 10⁵ Pa)'
          },
          { q: 'The ice on a pond can support a pressure of 8000 Pa before it breaks. A skater weighs 560 N and one boot has an area of 0.025 m². Is it safe to stand on both feet? Is it safe on one foot?', steps: ['Both feet: area = 2 × 0.025 = 0.050 m². p = 560 ÷ 0.050 = 11 200 Pa.', 'One foot: p = 560 ÷ 0.025 = 22 400 Pa.', 'Compare each value with 8000 Pa. Both are greater.', 'Find a safe area: A = F ÷ p = 560 ÷ 8000 = 0.070 m². Lying on a board would spread the weight over more than this.'], answer: 'Neither is safe: 11 200 Pa and 22 400 Pa are both more than 8000 Pa. The weight must be spread over at least 0.070 m².' }
        ],
        mistakes: [
          'Forgetting to add up the areas of all feet, wheels or legs that touch the ground.',
          'Using an area in cm² and giving the answer in Pa. Convert: 1 m² = 10 000 cm².'
        ],
        examTips: [
          'In “explain” questions, link all three: same force, smaller area, so greater pressure.'
        ]
      }
    ],
    questions: [
      { sub: 'P1.1', q: 'A student times 10 swings of a pendulum instead of one swing. What is the main reason?', options: ['It reduces the effect of reaction time on the measured period', 'It makes the pendulum swing faster, so each swing is shorter', 'It changes the effective length of the pendulum being timed', 'It removes the need to repeat readings and calculate an average'], correct: 0, hint: 'Which error happens only at the start and end of timing?', why: 'Reaction-time error happens once at the start and once at the end, so spreading it over 10 swings makes it ten times smaller per swing. Timing does not change how the pendulum swings or its length, and you should still repeat and average.' },
      { sub: 'P1.1', q: 'Which list contains only vector quantities?', options: ['speed, force, mass', 'weight, velocity, acceleration', 'distance, time, energy', 'temperature, weight, speed'], correct: 1, hint: 'A vector needs a direction. Weight is a force.', why: 'Weight (a force), velocity and acceleration all have direction, so they are vectors. Speed, mass, distance, time, energy and temperature are scalars, so every other option includes a scalar.', sup: true },
      { sub: 'P1.2', q: 'A runner completes 400 m in 50 s, rests for 30 s, then runs another 400 m in 80 s. What is her average speed for the whole time?', options: ['8.0 m/s', '6.2 m/s', '5.0 m/s', '6.7 m/s'], correct: 2, hint: 'Total distance ÷ total time, and the rest counts as time.', why: 'Total distance = 800 m; total time = 50 + 30 + 80 = 160 s; 800 ÷ 160 = 5.0 m/s. 6.2 m/s (800 ÷ 130) leaves out the rest, and 8.0 m/s is only the speed of the first lap.' },
      { sub: 'P1.2', q: 'On a speed–time graph, a section is a horizontal line above the time axis. What does this show?', options: ['The object is at rest, with zero speed', 'The object is accelerating at a constant rate', 'The object is decelerating at a steady rate', 'The object is moving at constant speed'], correct: 3, hint: 'What is not changing along that line?', why: 'A horizontal line means the speed is not changing, so the speed is constant. “At rest” would be a horizontal line on a distance–time graph, or a line along the time axis on a speed–time graph.' },
      { sub: 'P1.2', q: 'A car accelerates uniformly from rest to 20 m/s in 8.0 s. How far does it travel in this time?', options: ['80 m', '160 m', '2.5 m', '40 m'], correct: 0, hint: 'Find the area of a triangle on the speed–time graph.', why: 'Distance = area = ½ × 8.0 × 20 = 80 m. 160 m is 20 × 8.0, which wrongly assumes it went at 20 m/s the whole time; 2.5 m/s² is the acceleration, not a distance.' },
      { sub: 'P1.2', q: 'A lorry slows from 25 m/s to 10 m/s in 5.0 s. What is its acceleration?', options: ['+3.0 m/s²', '−3.0 m/s²', '−7.0 m/s²', '+2.0 m/s²'], correct: 1, hint: 'Δv = final − initial. Is it speeding up or slowing down?', why: 'a = (10 − 25) / 5.0 = −15 / 5.0 = −3.0 m/s². The negative sign shows deceleration. +3.0 m/s² has the wrong sign; +2.0 m/s² uses only the final speed (10 ÷ 5).', sup: true },
      { sub: 'P1.2', q: 'The speed–time graph of a skydiver is a curve that gets less and less steep until it becomes horizontal. What does this show?', options: ['Constant acceleration, then constant speed', 'Increasing acceleration, then rest', 'Decreasing acceleration, then constant speed', 'Constant deceleration, then rest'], correct: 2, hint: 'The gradient of a speed–time graph is the acceleration.', why: 'The gradient (acceleration) gets smaller as the curve flattens, so the acceleration decreases; when the line is horizontal the speed is constant (terminal velocity). A constant acceleration would be a straight sloping line.', sup: true },
      { sub: 'P1.3', q: 'An astronaut has a mass of 70 kg on Earth. On the Moon g = 1.6 N/kg. What are her mass and weight on the Moon?', options: ['70 kg and 686 N', '11.2 kg and 112 N', '70 kg and 44 N', '70 kg and 112 N'], correct: 3, hint: 'Mass does not change. W = m g.', why: 'Mass stays 70 kg everywhere. Weight on the Moon = 70 × 1.6 = 112 N. 686 N is her weight on Earth (70 × 9.8); 11.2 kg wrongly changes the mass.' },
      { sub: 'P1.4', q: 'A block measures 2.0 cm × 3.0 cm × 5.0 cm and has a mass of 81 g. What is its density?', options: ['2.7 g/cm³', '0.37 g/cm³', '8.1 g/cm³', '27 g/cm³'], correct: 0, hint: 'Find the volume first.', why: 'V = 2.0 × 3.0 × 5.0 = 30 cm³; ρ = 81 / 30 = 2.7 g/cm³. 0.37 g/cm³ is V ÷ m (upside down).' },
      { sub: 'P1.4', q: 'Liquid X has density 1.26 g/cm³. Which object will float in it?', options: ['A steel nut, density 7.8 g/cm³', 'A plastic bead, density 1.05 g/cm³', 'A glass marble, density 2.5 g/cm³', 'A rubber stopper, density 1.50 g/cm³'], correct: 1, hint: 'Floating needs the object to be less dense than the liquid.', why: 'Only the plastic bead (1.05 g/cm³) is less dense than liquid X (1.26 g/cm³), so it floats. All the others are denser, so they sink.' },
      { sub: 'P1.5', q: 'A boat engine pushes forwards with 900 N. Water resistance is 650 N and wind pushes backwards with 100 N. What is the resultant force?', options: ['1650 N forwards', '350 N forwards', '250 N backwards', '150 N forwards'], correct: 3, hint: 'Add the backward forces first.', why: 'Backward forces = 650 + 100 = 750 N. Resultant = 900 − 750 = 150 N forwards. 250 N ignores the wind; 1650 N wrongly adds all three.' },
      { sub: 'P1.5', q: 'A resultant force of 1500 N acts on a car of mass 1200 kg. What is its acceleration?', options: ['0.80 m/s²', '1.25 m/s²', '1.8 × 10⁶ m/s²', '300 m/s²'], correct: 1, hint: 'Rearrange F = m a.', why: 'a = F / m = 1500 / 1200 = 1.25 m/s². 0.80 m/s² is m ÷ F (upside down); 1.8 × 10⁶ multiplies them.', sup: true },
      { sub: 'P1.5', q: 'A spring has a spring constant of 40 N/m. What load produces an extension of 15 cm (within the limit of proportionality)?', options: ['600 N', '2.7 N', '6.0 N', '0.375 N'], correct: 2, hint: 'Convert cm to m before using F = k x.', why: 'x = 0.15 m, so F = k x = 40 × 0.15 = 6.0 N. 600 N uses x = 15 (cm not converted); 2.7 N divides instead of multiplying.', sup: true },
      { sub: 'P1.5', q: 'A uniform metre rule is pivoted at its centre. A 3.0 N weight hangs 20 cm left of the pivot. Where must a 2.0 N weight hang to balance it?', options: ['30 cm right of the pivot', '13 cm right of the pivot', '20 cm right of the pivot', '30 cm left of the pivot'], correct: 0, hint: 'Clockwise moment = anticlockwise moment.', why: '3.0 × 20 = 60 N cm, so 2.0 × d = 60 and d = 30 cm. It must be on the right to give the opposite turning effect. 13 cm comes from 2.0 × 20 ÷ 3.0 (inverted ratio).', sup: true },
      { sub: 'P1.5', q: 'Which change makes a table lamp more stable?', options: ['Make the base of the lamp narrower', 'Put a heavy weight in the base', 'Make the stem of the lamp taller', 'Move the bulb higher up the stem'], correct: 1, hint: 'Stability depends on the centre of gravity and the base.', why: 'A heavy base lowers the centre of gravity, so the lamp must tip further before its centre of gravity moves outside the base. A narrower base, taller stem or higher bulb all make it less stable.' },
      { sub: 'P1.6', q: 'A 0.50 kg ball moves at 6.0 m/s. What is its kinetic energy?', options: ['1.5 J', '18 J', '3.0 J', '9.0 J'], correct: 3, hint: 'Ek = ½ m v². Square only the speed.', why: 'Ek = ½ × 0.50 × 6.0² = 0.25 × 36 = 9.0 J. 1.5 J forgets to square v; 18 J forgets the ½.', sup: true },
      { sub: 'P1.6', q: 'Which energy resource does NOT get its energy originally from the Sun?', options: ['Wind', 'Biofuel', 'Geothermal', 'Hydroelectric'], correct: 2, hint: 'Think about which one uses heat from inside the Earth.', why: 'Geothermal energy comes from hot rocks inside the Earth, not from the Sun. Wind and hydroelectric depend on the Sun heating air and evaporating water; biofuels store energy from photosynthesis.', sup: true },
      { sub: 'P1.6', q: 'A lamp takes in 60 J of electrical energy each second and gives out 9.0 J of light. What is its efficiency?', options: ['15%', '85%', '6.7%', '51%'], correct: 0, hint: 'useful output ÷ total input × 100%.', why: '9.0 / 60 × 100% = 15%. 85% is the percentage wasted; 6.7% is 60 ÷ 9.0 with the decimal misplaced.', sup: true },
      { sub: 'P1.6', q: 'A student of weight 500 N runs up stairs 4.0 m high in 5.0 s. What useful power does she develop?', options: ['2000 W', '100 W', '400 W', '10 000 W'], correct: 2, hint: 'Work done = weight × height; then divide by time.', why: 'W = F d = 500 × 4.0 = 2000 J; P = 2000 / 5.0 = 400 W. 2000 is the work done (J), not the power.' },
      { sub: 'P1.7', q: 'A force of 200 N acts on an area of 0.050 m². What is the pressure?', options: ['10 Pa', '4000 Pa', '0.00025 Pa', '250 Pa'], correct: 1, hint: 'p = F / A. Dividing by a small number gives a big answer.', why: 'p = 200 / 0.050 = 4000 Pa. 10 Pa multiplies F × A; 0.00025 divides A by F.' },
      { sub: 'P1.7', q: 'Why do tractors have very wide tyres?', options: ['To increase the force the tractor exerts on the ground', 'To increase the pressure on soft ground so the tyres grip better', 'To reduce the weight of the tractor acting on the soil', 'To spread the weight over a larger area and reduce the pressure'], correct: 3, hint: 'The weight cannot change, but the area can.', why: 'A larger area for the same weight gives lower pressure, so the tractor sinks less into soft soil. Wide tyres do not change the force or the weight.' },
      { sub: 'P1.2', q: 'A cyclist travels 3.6 km in 12 minutes. What is her average speed?', options: ['0.3 m/s', '5.0 m/s', '18 m/s', '300 m/s'], correct: 1, hint: 'Convert to metres and seconds first.', why: '3.6 km = 3600 m and 12 min = 720 s. Speed = 3600 ÷ 720 = 5.0 m/s.' },
      { sub: 'P1.2', q: 'On a distance–time graph, what does a horizontal line show?', options: ['Constant speed', 'Acceleration', 'The object is at rest', 'Deceleration'], correct: 2, hint: 'Distance is not changing.', why: 'A horizontal line on a distance–time graph means the distance stays the same, so the object is stationary. A straight sloping line shows constant speed.' },
      { sub: 'P1.3', q: 'A rock has a weight of 49 N on Earth (g = 9.8 N/kg). What is its mass?', options: ['0.2 kg', '5.0 kg', '49 kg', '480 kg'], correct: 1, hint: 'm = W ÷ g.', why: 'm = W ÷ g = 49 ÷ 9.8 = 5.0 kg. Mass is measured in kilograms, weight in newtons.' },
      { sub: 'P1.4', q: 'A stone of mass 60 g is lowered into a measuring cylinder. The water level rises from 40 cm³ to 64 cm³. What is the density of the stone?', options: ['0.40 g/cm³', '0.94 g/cm³', '1.5 g/cm³', '2.5 g/cm³'], correct: 3, hint: 'Volume = rise in water level.', why: 'Volume = 64 − 40 = 24 cm³. Density = 60 ÷ 24 = 2.5 g/cm³. Using 64 cm³ as the volume gives 0.94 g/cm³, a common slip.' },
      { sub: 'P1.5', q: 'A parachutist falls at constant speed. Which statement is correct?', options: ['Weight is greater than air resistance', 'Air resistance is greater than weight', 'There are no forces acting', 'Weight and air resistance are equal, so the resultant force is zero'], correct: 3, hint: 'Constant speed means no resultant force.', why: 'An object moving at constant speed in a straight line has no resultant force: the upward air resistance equals the downward weight.' },
      { sub: 'P1.5', q: 'A spanner is 0.25 m long. A force of 40 N is applied at right angles at its end. What is the moment about the nut?', options: ['10 N m', '160 N m', '0.0063 N m', '40 N m'], correct: 0, hint: 'moment = force × perpendicular distance.', why: 'Moment = 40 × 0.25 = 10 N m.' },
      { sub: 'P1.6', q: 'A 2.0 kg book is lifted 1.5 m onto a shelf. How much gravitational potential energy does it gain? (g = 9.8 N/kg)', options: ['3.0 J', '13 J', '29 J', '59 J'], correct: 2, hint: 'ΔEp = mgΔh.', why: 'ΔEp = 2.0 × 9.8 × 1.5 = 29.4 J ≈ 29 J.', sup: true },
      { sub: 'P1.6', q: 'A motor does 1200 J of work in 4.0 s. What is its power?', options: ['300 W', '4800 W', '0.0033 W', '1200 W'], correct: 0, hint: 'P = W ÷ t.', why: 'P = 1200 ÷ 4.0 = 300 W.' },
      { sub: 'P1.7', q: 'Why does a sharp knife cut more easily than a blunt one?', options: ['It has more force', 'Its edge has a smaller area, so the pressure is greater for the same force', 'Its edge has a larger area', 'It is made of a harder metal'], correct: 1, hint: 'p = F ÷ A.', why: 'The same force on a smaller area gives a greater pressure, so a sharp edge cuts more easily.' },
      { sub: 'P1.1', q: 'A student times 20 complete oscillations of a pendulum. The time is 28.0 s. What is the period?', options: ['0.71 s', '1.40 s', '2.80 s', '560 s'], correct: 1, hint: 'The period is the time for one oscillation.', why: 'Period = 28.0 ÷ 20 = 1.40 s.' },
      { sub: 'P1.1', q: 'A measuring cylinder is read with the eye above the level of the liquid. What happens?', options: ['The meniscus becomes flat', 'The reading is still correct', 'The reading is wrong because of parallax error', 'The liquid expands'], correct: 2, hint: 'Where should your eye be?', why: 'The eye must be level with the bottom of the meniscus. Looking from above or below gives a parallax error.' },
      { sub: 'P1.1', q: 'Which method gives the most accurate value for the thickness of one sheet of paper from a pack?', options: ['Measure 200 sheets together and divide by 200', 'Measure one sheet with a ruler', 'Measure the length of the pack and divide by the number of sheets', 'Measure one sheet three times with a ruler and take the average'], correct: 0, hint: 'One sheet is much thinner than 1 mm.', why: 'A single sheet is too thin for the scale of a ruler. Measuring many together makes the reading large, so the error in one sheet is very small.' },
      { sub: 'P1.1', q: 'Which instrument is best for measuring a time of about 0.05 s for a ball to pass a point?', options: ['A wall clock', 'A hand-held stop-watch', 'A calendar watch', 'An electronic timer with light gates'], correct: 3, hint: 'How long is a person’s reaction time?', why: 'Reaction time (about 0.2 s) is longer than the time being measured. Light gates start and stop the timer automatically.' },
      { sub: 'P1.1', q: 'A car drives north at 20 m/s. Which quantity has been described?', options: ['A speed, which is a scalar', 'A velocity, which is a vector', 'An acceleration, which is a vector', 'A distance, which is a scalar'], correct: 1, hint: 'Size and direction are both given.', why: 'A size with a direction (20 m/s, north) is a velocity. Velocity is a vector.', sup: true },
      { sub: 'P1.3', q: 'What is the weight of a 0.25 kg apple on Earth? (g = 9.8 N/kg)', options: ['0.026 N', '2.5 N', '39 N', '245 N'], correct: 1, hint: 'W = m × g', why: 'W = 0.25 × 9.8 = 2.45 N, which is 2.5 N to 2 significant figures.' },
      { sub: 'P1.3', q: 'A spacecraft travels from the Earth to a planet where g is 3.7 N/kg. What happens to the mass and weight of its equipment?', options: ['The mass decreases and the weight stays the same', 'Both decrease', 'The mass stays the same and the weight decreases', 'Both stay the same'], correct: 2, hint: 'Mass is the quantity of matter.', why: 'The quantity of matter does not change, so the mass is the same. The gravitational force per kilogram is smaller, so the weight is less.' },
      { sub: 'P1.3', q: 'What is the unit of gravitational field strength?', options: ['N/kg', 'N', 'kg', 'kg/N'], correct: 0, hint: 'g = W ÷ m. Put in the units.', why: 'Weight is in newtons and mass is in kilograms, so W ÷ m is in N/kg.' },
      { sub: 'P1.3', q: 'An object weighs 24 N on a planet where the gravitational field strength is 6.0 N/kg. What is its mass?', options: ['0.25 kg', '4.0 kg', '18 kg', '144 kg'], correct: 1, hint: 'Rearrange g = W ÷ m.', why: 'm = W ÷ g = 24 ÷ 6.0 = 4.0 kg.' },
      { sub: 'P1.3', q: 'A stone falls freely near the surface of Mars, where g = 3.7 N/kg. What is its acceleration?', options: ['37 m/s²', '9.8 m/s²', 'It depends on the mass of the stone', '3.7 m/s²'], correct: 3, hint: 'What is gravitational field strength equivalent to?', why: 'Gravitational field strength is equivalent to the acceleration of free fall, so 3.7 N/kg is the same as 3.7 m/s².', sup: true },
      { sub: 'P1.4', q: 'What is the mass of 200 cm³ of oil of density 0.90 g/cm³?', options: ['0.0045 g', '18 g', '180 g', '222 g'], correct: 2, hint: 'm = ρ × V', why: 'm = 0.90 × 200 = 180 g.' },
      { sub: 'P1.4', q: 'A metal has a density of 7.8 g/cm³. What is the volume of a 39 g piece?', options: ['0.20 cm³', '5.0 cm³', '31 cm³', '304 cm³'], correct: 1, hint: 'V = m ÷ ρ', why: 'V = 39 ÷ 7.8 = 5.0 cm³.' },
      { sub: 'P1.4', q: 'A block has a mass of 120 g and a volume of 150 cm³. It is put into water of density 1.0 g/cm³. What happens?', options: ['It floats, because its density is 1.25 g/cm³', 'It floats, because its density is 0.80 g/cm³', 'It sinks, because its density is 1.25 g/cm³', 'It sinks, because its mass is more than 100 g'], correct: 1, hint: 'Work out the density of the block first.', why: 'ρ = 120 ÷ 150 = 0.80 g/cm³. This is less than the density of water, so the block floats.' },
      { sub: 'P1.4', q: 'A copper cube is cut into two equal halves. What happens to the density of each half?', options: ['It depends on the shape of each half', 'It is twice as big', 'It stays the same as the whole cube', 'It is half as big'], correct: 2, hint: 'What happens to the mass and to the volume?', why: 'Each half has half the mass and half the volume, so mass ÷ volume is unchanged.' },
      { sub: 'P1.6', q: 'A battery-powered fan is switched on. Which energy transfer is useful?', options: ['Chemical energy in the battery to kinetic energy of the blades', 'Kinetic energy of the blades to chemical energy in the battery', 'Nuclear energy to thermal energy', 'Elastic energy to gravitational potential energy'], correct: 0, hint: 'What does the fan do for you?', why: 'The battery stores chemical energy. An electric current transfers it to the kinetic energy store of the blades. Some is also wasted as thermal energy.' },
      { sub: 'P1.6', q: 'An electric motor has a power of 250 W. How much energy does it transfer in 2.0 minutes?', options: ['125 J', '500 J', '15 000 J', '30 000 J'], correct: 3, hint: 'E = P × t. Change the time into seconds.', why: 'E = 250 × (2.0 × 60) = 250 × 120 = 30 000 J.' },
      { sub: 'P1.6', q: 'The speed of a car doubles. What happens to its kinetic energy?', options: ['It stays the same', 'It doubles', 'It halves', 'It becomes four times as big'], correct: 3, hint: 'The equation has v².', why: 'Ek = ½mv². If v doubles, v² becomes four times as big, so Ek becomes four times as big.', sup: true },
      { sub: 'P1.7', q: 'A box weighs 240 N. It rests on a face of area 0.30 m². What pressure does it put on the floor?', options: ['0.00125 Pa', '72 Pa', '240 Pa', '800 Pa'], correct: 3, hint: 'p = F ÷ A', why: 'p = 240 ÷ 0.30 = 800 Pa.' },
      { sub: 'P1.7', q: 'The same brick can rest on any of its three faces. When is the pressure on the ground greatest?', options: ['The pressure is the same each time', 'When it rests on its smallest face', 'When it rests on its largest face', 'When it rests on its middle-sized face'], correct: 1, hint: 'The weight does not change.', why: 'The force is always the weight of the brick. The smallest area gives the greatest pressure, because p = F ÷ A.' },
      { sub: 'P1.7', q: 'A pressure of 5000 Pa acts on a window of area 1.5 m². What force acts on the window?', options: ['0.0003 N', '3333 N', '5001.5 N', '7500 N'], correct: 3, hint: 'F = p × A', why: 'F = 5000 × 1.5 = 7500 N.' },
      { sub: 'P1.7', q: 'A person walks on snow in snowshoes. Why does the person sink less?', options: ['The snowshoes increase the pressure on the snow', 'The weight acts on a smaller area, so the pressure is lower', 'The weight acts on a larger area, so the pressure is lower', 'The snowshoes reduce the weight of the person'], correct: 2, hint: 'What do snowshoes change?', why: 'The weight is the same but the area is larger, so the pressure on the snow is smaller.' }
    ],
    written: [
      { sub: 'P1.2', q: 'A car starts from rest and accelerates uniformly to 18 m/s in 6.0 s. It then travels at 18 m/s for 10 s, and then decelerates uniformly to rest in 4.0 s.\n(a) Calculate the acceleration in the first 6.0 s.\n(b) Calculate the total distance travelled.\n(c) Calculate the average speed for the whole journey.', marks: 6, markScheme: ['(a) a = Δv / Δt = 18 / 6.0 (C1)', 'a = 3.0 m/s² (A1)', '(b) area of first triangle = ½ × 6.0 × 18 = 54 m and rectangle = 10 × 18 = 180 m (C1)', 'last triangle = ½ × 4.0 × 18 = 36 m; total = 270 m (A1)', '(c) total time = 20 s; average speed = 270 / 20 (C1)', 'average speed = 13.5 m/s (A1) [ecf from (b)]'], model: '(a) a = 18 ÷ 6.0 = 3.0 m/s². (b) 54 + 180 + 36 = 270 m. (c) 270 ÷ 20 = 13.5 m/s.', sup: true },
      { sub: 'P1.4', q: 'Describe how a student can find the density of a small irregular stone that sinks in water. Include the equipment, the readings taken and how the density is calculated.', marks: 5, markScheme: ['Measure the mass of the stone using a (top-pan) balance', 'Partly fill a measuring cylinder with water and record the volume', 'Lower the stone (on a thread) so it is fully submerged and record the new volume', 'Volume of stone = new reading − initial reading', 'Density = mass ÷ volume', 'Read the bottom of the meniscus at eye level / repeat and average'] },
      { sub: 'P1.5', q: 'A student hangs loads on a spring and measures its length.\n\nLoad / N: 0, 1.0, 2.0, 3.0, 4.0, 5.0\nLength / cm: 12.0, 14.0, 16.0, 18.0, 20.0, 23.5\n\n(a) Calculate the extension for a 3.0 N load.\n(b) Calculate the spring constant in N/cm.\n(c) State and explain which load is beyond the limit of proportionality.', marks: 5, markScheme: ['(a) extension = 18.0 − 12.0 = 6.0 cm (B1)', '(b) k = F / x = 3.0 / 6.0 (C1)', 'k = 0.50 N/cm (A1)', '(c) 5.0 N (B1)', 'extension at 5.0 N is 11.5 cm, not the 10.0 cm expected if proportional / extension increases by 3.5 cm instead of 2.0 cm per newton (B1)'], sup: true },
      { sub: 'P1.5', q: 'A uniform plank 4.0 m long is pivoted at its centre. A girl of weight 450 N sits 1.6 m to the left of the pivot. Her brother sits 1.8 m to the right of the pivot and the plank balances.\n(a) State the principle of moments.\n(b) Calculate the weight of the brother.', marks: 4, markScheme: ['(a) for an object in equilibrium, sum of clockwise moments = sum of anticlockwise moments (about the same point) (B1)', '(b) moment of girl = 450 × 1.6 = 720 N m (C1)', 'W × 1.8 = 720 (C1)', 'W = 400 N (A1)'], sup: true },
      { sub: 'P1.6', q: 'A pole-vaulter of mass 60 kg runs at 8.0 m/s and uses this speed to rise into the air.\n(a) Calculate her kinetic energy.\n(b) Assuming all this energy becomes gravitational potential energy, calculate the height her centre of gravity rises. (g = 9.8 N/kg)\n(c) Suggest why the real height is less.', marks: 5, markScheme: ['(a) Ek = ½ m v² = ½ × 60 × 8.0² (C1)', 'Ek = 1920 J (A1)', '(b) Δh = Ek / (m g) = 1920 / (60 × 9.8) (C1)', 'Δh = 3.3 m (A1) [ecf]', '(c) some energy transferred to thermal energy (by air resistance / friction) / not all kinetic energy is converted (she still moves forward over the bar) (B1)'], sup: true },
      { sub: 'P1.6', q: 'A town is choosing between a coal-fired power station and a wind farm. Give two advantages and two disadvantages of the wind farm compared with the coal-fired power station.', marks: 4, markScheme: ['Advantage: renewable / will not run out', 'Advantage: no CO₂ or polluting gases produced when generating / no fuel cost', 'Disadvantage: unreliable / no output when there is no wind or too much wind', 'Disadvantage: many turbines needed for same output / large land area / noise / visual impact / harm to birds'] },
      { sub: 'P1.5', q: 'A uniform beam is pivoted at its centre. A 6.0 N weight hangs 0.40 m to the left of the pivot. Calculate where a 4.0 N weight must hang to balance the beam, and state the principle you used.', marks: 4, markScheme: ['Principle of moments: clockwise moment = anticlockwise moment (for equilibrium)', 'Anticlockwise moment = 6.0 × 0.40 = 2.4 N m', '4.0 × d = 2.4', 'd = 0.60 m to the right of the pivot'], model: 'Principle of moments: when the beam is balanced, clockwise moment = anticlockwise moment. Anticlockwise moment = 6.0 × 0.40 = 2.4 N m. 4.0 × d = 2.4, so d = 0.60 m to the right of the pivot.', sup: true },
      { sub: 'P1.6', q: 'A 0.20 kg ball is dropped from a height of 5.0 m. Ignoring air resistance, calculate the speed with which it hits the ground. (g = 9.8 N/kg)', marks: 4, markScheme: ['ΔEp = mgΔh = 0.20 × 9.8 × 5.0 = 9.8 J', 'All GPE becomes kinetic energy: Ek = 9.8 J', '½ × 0.20 × v² = 9.8, so v² = 98', 'v = 9.9 m/s'], model: 'Ep = 0.20 × 9.8 × 5.0 = 9.8 J = ½ × 0.20 × v², so v² = 98 and v = 9.9 m/s.', sup: true },
      { sub: 'P1.1', q: 'Describe how a student can use a stop-watch to find an accurate value for the period of a pendulum. Include how the period is calculated.', marks: 4, markScheme: ['Measure the total time for several oscillations (e.g. 20)', 'Divide the total time by the number of oscillations', 'Repeat and take an average', 'Start and stop timing as the bob passes the centre / use a marker (fiducial mark) / count from zero'], model: 'Let the pendulum swing and measure the total time for 20 complete oscillations with the stop-watch. Divide the total time by the number of oscillations, 20, to find the period. Repeat this and take an average. Start and stop timing as the bob passes the centre of its swing, next to a marker.' },
      { sub: 'P1.1', q: '(a) State the difference between a scalar and a vector.\n(b) From this list, choose two scalars and two vectors: force, mass, temperature, velocity, energy, acceleration.', marks: 4, markScheme: ['(a) A scalar has magnitude / size only', 'A vector has magnitude and direction', '(b) Scalars: any two of mass, temperature, energy', 'Vectors: any two of force, velocity, acceleration'], model: 'A scalar has magnitude only. A vector has both magnitude and direction. Mass, temperature and energy are scalars. Force, velocity and acceleration are vectors.', sup: true },
      { sub: 'P1.2', q: 'The table shows the distance of a cyclist from home during a journey.\n(a) State what the cyclist is doing between 60 s and 90 s. Explain how you know.\n(b) Calculate the speed of the cyclist during the first 60 s.\n(c) Calculate the average speed for the whole 150 s journey.', marks: 5, markScheme: ['(a) At rest / stationary / stopped', 'because the distance stays constant / the distance stays the same', '(b) Speed = 480 ÷ 60 = 8.0 m/s', '(c) Average speed = total distance ÷ total time = 780 ÷ 150', '= 5.2 m/s'], model: 'Between 60 s and 90 s she is stationary, because the distance stays the same at 480 m. In the first 60 s her speed is 480 ÷ 60 = 8.0 m/s. The average speed is the total distance divided by the total time, 780 ÷ 150 = 5.2 m/s.', table: { head: ['Time / s', 'Distance from home / m'], rows: [['0', '0'], ['30', '240'], ['60', '480'], ['90', '480'], ['120', '630'], ['150', '780']] } },
      { sub: 'P1.3', q: 'A robot vehicle has a mass of 180 kg.\n(a) State the difference between mass and weight.\n(b) Calculate the weight of the robot on Earth. (g = 9.8 N/kg)\n(c) On another planet the robot weighs 666 N. Calculate the gravitational field strength there.', marks: 5, markScheme: ['(a) Mass is the quantity of matter in an object / amount of matter', 'Weight is the gravitational force on an object / force of gravity on it', '(b) W = 180 × 9.8 = 1764 N (accept 1760 or 1800)', '(c) g = W ÷ m = 666 ÷ 180', '= 3.7 N/kg'], model: 'Mass is the quantity of matter in an object. Weight is the gravitational force on it. On Earth W = mg = 180 × 9.8 = 1764 N. On the other planet g = W ÷ m = 666 ÷ 180 = 3.7 N/kg.' },
      { sub: 'P1.3', q: 'An astronaut drops a hammer on the Moon, where the gravitational field strength is 1.6 N/kg. There is no air.\n(a) State the acceleration of the hammer.\n(b) The hammer has a mass of 0.80 kg. Calculate its weight on the Moon.\n(c) A feather is dropped at the same time from the same height. State which one lands first.', marks: 3, markScheme: ['(a) 1.6 m/s²', '(b) 0.80 × 1.6 = 1.28 N (accept 1.3)', '(c) They land at the same time / together'], model: 'The acceleration is 1.6 m/s². The weight is 0.80 × 1.6 = 1.28 N. The hammer and the feather land at the same time.', sup: true },
      { sub: 'P1.4', q: 'An empty beaker has a mass of 85 g. A student pours 60 cm³ of a liquid into the beaker. The total mass is now 157 g.\n(a) Calculate the mass of the liquid.\n(b) Calculate the density of the liquid.\n(c) A plastic ball has a density of 1.05 g/cm³. State whether it floats or sinks in the liquid, and explain why.', marks: 5, markScheme: ['(a) 157 − 85 = 72 g', '(b) density = mass ÷ volume = 72 ÷ 60', '= 1.2 g/cm³', '(c) Floats', 'because its density is less than the density of the liquid'], model: 'The mass of the liquid is 157 − 85 = 72 g. Density = mass ÷ volume = 72 ÷ 60 = 1.2 g/cm³. The ball floats, because its density is less than the density of the liquid.' },
      { sub: 'P1.6', q: 'A crane lifts a load of mass 500 kg through a vertical height of 12 m in 40 s. (g = 9.8 N/kg)\n(a) Calculate the gain in gravitational potential energy of the load.\n(b) Calculate the useful output power of the crane.\n(c) The input power of the crane is 2100 W. Calculate its efficiency.', marks: 6, markScheme: ['(a) ΔEp = mgΔh = 500 × 9.8 × 12', '= 58 800 J', '(b) P = ΔE ÷ t = 58 800 ÷ 40', '= 1470 W', '(c) efficiency = useful power output ÷ total power input (× 100%)', '1470 ÷ 2100 × 100 = 70%'], model: 'ΔEp = mgΔh = 500 × 9.8 × 12 = 58 800 J. The useful power is P = ΔE ÷ t = 58 800 ÷ 40 = 1470 W. The efficiency is the useful power output divided by the total power input: 1470 ÷ 2100 × 100 = 70%.', sup: true },
      { sub: 'P1.6', q: 'A geothermal power station uses hot rocks under the ground to generate electricity.\n(a) Describe how the hot rocks are used to generate electricity.\n(b) Give one advantage of geothermal power compared with a gas-fired power station.', marks: 4, markScheme: ['(a) Water is pumped down and heated by the hot rocks to make steam', 'Steam turns a turbine', 'The turbine turns a generator', '(b) Renewable / no fuel is burned / little or no carbon dioxide released'], model: 'Cold water is pumped down to the hot rocks, where it is heated and turns into steam. The steam turns a turbine, and the turbine drives a generator that produces electricity. It is a renewable resource and it does not release carbon dioxide from burning fuel.' },
      { sub: 'P1.7', q: 'A drawing pin is pushed into a board with a force of 20 N. The point of the pin has an area of 0.10 mm². The head of the pin has an area of 100 mm².\n(a) Calculate the pressure on the board, in N/mm².\n(b) Calculate the pressure on the student’s thumb, in N/mm².\n(c) Use your answers to explain why the pin goes into the board but does not hurt the thumb.', marks: 4, markScheme: ['(a) 20 ÷ 0.10 = 200 N/mm²', '(b) 20 ÷ 100 = 0.20 N/mm²', '(c) The point has a small area so the pressure on the board is large', 'The head has a large area so the pressure on the thumb is small'], model: 'The pressure on the board is 20 ÷ 0.10 = 200 N/mm². The pressure on the thumb is 20 ÷ 100 = 0.20 N/mm². The force is the same on both. The point has a very small area, so the pressure on the board is large. The head has a large area, so the pressure on the thumb is small.' },
      { sub: 'P1.7', q: 'A tractor weighs 36 000 N. Each of its four tyres touches the ground over an area of 0.15 m².\n(a) Calculate the pressure of the tractor on the ground.\n(b) The farmer fits wider tyres. State and explain the effect on the pressure, and suggest why this is useful in a wet field.', marks: 4, markScheme: ['(a) Total area = 4 × 0.15 = 0.60 m²', 'p = 36 000 ÷ 0.60 = 60 000 Pa', '(b) Pressure decreases because the area is larger', 'so the tractor does not sink into the soft ground / mud'], model: 'The total area is 4 × 0.15 = 0.60 m². The pressure is p = F ÷ A = 36 000 ÷ 0.60 = 60 000 Pa. With wider tyres the pressure decreases, because the same weight acts on a larger area. This means that the tractor does not sink into the soft, wet ground.' }
    ]
  },
  {
    id: 'P2', strand: 'phys', emoji: '🌡️',
    title: 'Thermal physics',
    subtitle: 'Particle model, gas pressure, expansion, changes of state, conduction, convection and radiation',
    summary: 'Everything is made of tiny particles that are always moving. This topic uses that idea to explain solids, liquids and gases, why gases push on their containers, why things expand when heated, and the three ways thermal energy moves from hot places to cold ones.',
    subtopics: [
      {
        id: 'P2.1', title: 'Kinetic particle model of matter',
        objectives: [
          'State the distinguishing properties of solids, liquids and gases',
          'Know the terms for the changes in state between solids, liquids and gases (melting, freezing, boiling/evaporation, condensation)',
          'Describe the structure of solids, liquids and gases in terms of the arrangement, separation and motion of the particles, and represent these states using simple particle diagrams',
          'Describe the relationship between the motion of particles and temperature',
          'Know that the random motion of particles in a suspension (e.g. smoke particles or pollen grains seen with a light microscope) is evidence for the kinetic particle model of matter'
        ],
        supplement: [
          'Know that the forces and distances between particles and the motion of the particles affect the properties of solids, liquids and gases',
          'Describe and explain Brownian motion in terms of random collisions between particles in the suspension and the much smaller, fast-moving particles of the gas or liquid',
          'Describe the pressure of a gas in terms of the forces exerted by particles colliding with surfaces, creating a force per unit area',
          'Describe qualitatively, in terms of particles, the effect on the pressure of a fixed mass of gas of a change of temperature at constant volume and of a change of volume at constant temperature'
        ],
        notes: [
          {
            h: 'P2.1.1 States of matter',
            body: 'The three states have different properties:',
            table: {
              head: ['Property', 'Solid', 'Liquid', 'Gas'],
              rows: [
                ['Shape', 'fixed', 'takes the shape of its container', 'fills the whole container'],
                ['Volume', 'fixed', 'fixed', 'not fixed (fills container)'],
                ['Can it flow?', 'no', 'yes', 'yes'],
                ['Compressible?', 'almost not at all', 'almost not at all', 'easily compressed']
              ]
            }
          },
          {
            h: 'Changes of state',
            body: 'The names for the changes of state you need are:\n\n- **melting**: solid → liquid\n- **freezing (solidification)**: liquid → solid\n- **boiling** or **evaporation**: liquid → gas\n- **condensation**: gas → liquid\n\n(Changes directly between solid and gas are not required.)'
          },
          {
            h: 'P2.1.2 The particle model',
            body: '- **Solid:** particles are **close together** in a **regular pattern** (lattice). They **vibrate** about fixed positions.\n- **Liquid:** particles are **close together** but in an **irregular** arrangement. They **move around** each other (slide past each other).\n- **Gas:** particles are **far apart** in a random arrangement. They move **quickly** and **randomly** in all directions.\n\nIn a particle diagram, draw solids as touching circles in neat rows, liquids as mostly touching circles in a jumble, and gases as a few widely spaced circles.\n\n**Temperature and motion:** the higher the temperature, the faster the particles move (or vibrate). Their average kinetic energy increases as temperature rises.'
          },
          {
            h: 'Forces between particles and Brownian motion',
            body: 'The **forces** between particles and the **distances** between them explain the properties of each state. In a solid, strong attractive forces hold particles in fixed positions, so the shape is fixed. In a liquid the forces are still strong enough to keep particles close (fixed volume) but they can move past one another (flows). In a gas the particles are far apart and the forces are very weak, so the gas spreads out and is easy to compress.\n\n**Brownian motion:** look at smoke particles in air (or pollen grains in water) under a microscope and you see them jiggle about in a **random, zig-zag** path. This happens because the smoke particles are hit **randomly** by the **much smaller, fast-moving air molecules**, which are too small to see. At any moment more molecules hit one side than the other, so the smoke particle is pushed in a random direction. This is evidence that air molecules exist and are moving randomly.',
            sup: true
          },
          {
            h: 'Gas pressure in terms of particles',
            body: 'Gas particles move quickly and randomly. When they **collide with the walls** of their container they change direction, so they **exert a force** on the walls. Pressure is this **force per unit area**.\n\n**P2.1.3 Changing temperature (fixed volume):** heating the gas makes particles move **faster**. They hit the walls **more often** and **harder** (with more force), so the **pressure increases**.\n\n**Changing volume (fixed temperature):** if the gas is squashed into a smaller volume, the particles have less space, so they hit the walls **more often** (more collisions per second per unit area), and the **pressure increases**. The particles’ speed does not change because the temperature is the same.',
            sup: true
          }
        ],
        keyTerms: [
          ['Kinetic particle model', 'The model that all matter is made of tiny particles in constant motion.'],
          ['Brownian motion', 'The random, zig-zag movement of small particles in a fluid, caused by collisions with much smaller, fast-moving molecules.'],
          ['Gas pressure', 'The force per unit area exerted by gas particles colliding with the walls of a container.'],
          ['Melting', 'The change from solid to liquid.'],
          ['Condensation', 'The change from gas to liquid.']
        ],
        worked: [
          {
            sup: true, q: 'A gas syringe is sealed and the plunger is pushed in slowly so the temperature stays the same. Explain why the pressure rises. (3 marks)',
            steps: [
              'The same number of particles is squeezed into a smaller volume.',
              'So the particles hit the walls more often (more collisions per second on each unit area).',
              'More frequent collisions give a greater force per unit area: higher pressure. (The particles’ speed does not change, because the temperature is constant.)'
            ],
            answer: 'With a smaller volume the particles collide with the walls more frequently, so the force per unit area, the pressure, increases.'
          }
        ],
        mistakes: [
          'Saying particles in a solid do not move. They vibrate about fixed positions.',
          'Saying the gas particles “get bigger” or “expand” when heated. The particles stay the same size; they move faster and further apart.',
          'For Brownian motion, saying the smoke particles are moving on their own. They are pushed by invisible air molecules hitting them.',
          'For a gas squashed at constant temperature, saying particles move faster. Their speed is the same; they just hit the walls more often.'
        ],
        examTips: [
          'Gas pressure answers need: particles collide with walls → force → pressure is force per unit area. Then “more frequent collisions” and/or “harder collisions” for an increase.',
          'For Brownian motion, use the words “random”, “smaller”, “fast-moving” and “collisions”.'
        ]
      },
      {
        id: 'P2.2', title: 'Thermal properties and temperature',
        objectives: [
          'Describe, qualitatively, the thermal expansion of solids, liquids and gases at constant pressure',
          'Know the melting and boiling temperatures of water at standard atmospheric pressure (0 °C and 100 °C)',
          'Describe condensation and solidification (freezing) in terms of particles',
          'Describe evaporation in terms of the escape of the more energetic particles from the surface of a liquid',
          'Know that evaporation causes cooling of a liquid',
          'Describe melting and boiling in terms of energy input without a change in temperature'
        ],
        supplement: [
          'Explain some of the everyday applications and consequences of thermal expansion',
          'Describe the differences between boiling and evaporation',
          'Describe how temperature, surface area and air movement over a surface affect evaporation'
        ],
        notes: [
          {
            h: 'P2.2.1 Thermal expansion',
            body: 'Most materials **expand** (get bigger) when heated and contract when cooled. Heating makes the particles move or vibrate more, so they take up more space. The particles themselves do **not** get bigger.\n\nFor the same temperature rise:\n\n- **gases** expand the **most** (particles are far apart with very weak forces);\n- **liquids** expand more than solids;\n- **solids** expand the **least** (strong forces hold particles close together).'
          },
          {
            h: 'Uses and consequences of expansion',
            body: '- **Liquid-in-glass thermometers:** the liquid expands up the narrow tube as it heats.\n- **Bimetallic strips** in thermostats and fire alarms: two metals expand by different amounts, so the strip bends and opens or closes a switch.\n- **Loosening a jar lid:** run hot water over the metal lid; it expands more than the glass.\n- **Gaps in railway tracks and expansion joints in bridges:** leave room so the metal can expand on hot days without buckling.\n- **Power lines** are hung slack in summer so they do not snap when they contract in winter.\n- **Shrink-fitting:** a heated metal ring is fitted over an axle; it grips tightly as it cools and contracts.',
            sup: true
          },
          {
            h: 'P2.2.2 Melting and boiling: energy without temperature change',
            body: 'Pure water at standard atmospheric pressure **melts at 0 °C** and **boils at 100 °C**.\n\nWhile a substance is melting or boiling, its temperature **stays constant** even though energy is still being supplied. The energy is used to **break the forces (bonds) between particles** (to separate them), not to make them move faster. On a heating curve these show up as **flat sections**.\n\n**Condensation:** gas particles lose energy, slow down and move closer together until attractive forces hold them as a liquid.\n\n**Solidification (freezing):** liquid particles lose energy and settle into fixed positions in a regular pattern, held by attractive forces.'
          },
          {
            h: 'Evaporation and cooling',
            body: '**Evaporation** happens at the **surface** of a liquid, at any temperature. Particles in a liquid have a range of energies. The **more energetic** particles near the surface can **escape** the attraction of the others and leave as a gas.\n\nBecause the most energetic particles leave, the **average kinetic energy** of the particles left behind **decreases**, so the **liquid cools**. This is why sweating cools you down, and why a wet swimmer feels cold in a breeze.'
          },
          {
            h: 'Boiling versus evaporation; what speeds up evaporation',
            body: 'Differences between boiling and evaporation:',
            table: {
              head: ['Evaporation', 'Boiling'],
              rows: [
                ['happens at any temperature', 'happens only at the boiling point'],
                ['only at the surface', 'throughout the liquid (bubbles form inside)'],
                ['causes cooling of the liquid', 'temperature stays constant while energy is supplied'],
                ['slow', 'fast']
              ]
            },
            sup: true
          },
          {
            h: 'Factors that increase the rate of evaporation',
            body: '- **Higher temperature:** more particles have enough energy to escape.\n- **Larger surface area:** more particles are at the surface, so more can escape at once.\n- **Air movement (a draught or wind) over the surface:** escaped particles are carried away, so fewer return to the liquid.\n\nThis is why washing dries fastest on a warm, windy day when it is spread out.',
            sup: true
          }
        ],
        keyTerms: [
          ['Thermal expansion', 'The increase in size of a material when its temperature rises.'],
          ['Evaporation', 'The escape of more energetic particles from the surface of a liquid; it can happen at any temperature.'],
          ['Boiling', 'The change from liquid to gas that happens throughout the liquid at the boiling point.'],
          ['Melting point', 'The temperature at which a solid turns into a liquid; 0 °C for pure water at standard pressure.'],
          ['Boiling point', 'The temperature at which a liquid boils; 100 °C for pure water at standard pressure.']
        ],
        worked: [
          {
            q: 'Explain why water in a clay pot left in a breezy, sunny place stays cool. (3 marks)',
            steps: [
              'Water seeps to the outside of the pot and evaporates.',
              'The particles that escape are the more energetic ones, so the average kinetic energy of the particles left behind falls: the water cools.',
              'The breeze carries away the vapour and the warmth increases the rate, so evaporation (and cooling) is faster.'
            ],
            answer: 'Evaporation removes the most energetic particles, lowering the average energy of the water left; wind and warmth speed up evaporation, so the cooling is greater.'
          }
        ],
        mistakes: [
          'Saying particles expand when heated. Particles move further apart; they do not change size.',
          'Saying the temperature rises during melting. It stays constant until all the solid has melted.',
          'Explaining evaporative cooling as “the liquid loses heat”. Explain it with particles: the most energetic particles escape, so the average kinetic energy of those left falls.'
        ],
        examTips: [
          'Use the phrase “more energetic particles escape from the surface” for evaporation. Then: “average kinetic energy of remaining particles decreases, so temperature falls”.',
          'For a flat section of a heating curve, say “energy is used to separate the particles / overcome attractive forces, not to increase kinetic energy”.'
        ]
      },
      {
        id: 'P2.3', title: 'Transfer of thermal energy',
        objectives: [
          'Identify and give examples of typical good thermal conductors and bad thermal conductors (thermal insulators)',
          'Know that convection is an important method of energy transfer in liquids and gases',
          'Describe convection in liquids and gases',
          'Know that thermal energy transfer by thermal radiation does not require a medium and is mainly due to infrared radiation',
          'Describe the effect of surface colour (black or white) and texture (dull or shiny) on the emission, absorption and reflection of thermal radiation',
          'Identify and explain some of the basic everyday applications and consequences of conduction, convection and radiation'
        ],
        supplement: [
          'Describe thermal conduction in solids in terms of atomic or molecular lattice vibrations and in terms of the movement of delocalised (mobile) electrons in metallic conductors',
          'Explain convection in liquids and gases in terms of density changes',
          'Know that the temperature of the Earth is affected by the radiation absorbed by the Earth and the radiation emitted by the Earth',
          'Describe experiments to distinguish between good and bad emitters of thermal radiation',
          'Describe experiments to distinguish between good and bad absorbers of thermal radiation'
        ],
        notes: [
          {
            h: 'P2.3.1 Conduction',
            body: '**Conduction** is the transfer of thermal energy through a material without the material itself moving. It is most important in **solids**.\n\n- **Good thermal conductors:** metals, e.g. copper, aluminium, iron. Used for saucepans and radiators.\n- **Bad conductors (thermal insulators):** plastic, wood, glass, air, wool, polystyrene. Used for pan handles, oven gloves and loft insulation.\n\nTrapped air is an excellent insulator, which is why fur, feathers, double glazing and foam work well.'
          },
          {
            h: 'How conduction works',
            body: '**In all solids (lattice vibrations):** particles at the hot end vibrate more strongly. They pass the vibration on to neighbouring particles, which pass it on in turn. This is slow.\n\n**In metals (delocalised electrons):** metals also contain **delocalised (mobile) electrons** that move freely through the lattice. At the hot end they gain kinetic energy and **move quickly** to cooler parts, where they collide with particles and transfer energy. This is much faster, which is why metals are the best thermal conductors.',
            sup: true
          },
          {
            h: 'P2.3.2 Convection',
            body: '**Convection** is an important way thermal energy moves through **liquids and gases** (fluids). It cannot happen in solids because the particles cannot move from place to place.\n\nIn a convection current, warm fluid **rises** and cooler fluid **sinks** to take its place, so the fluid circulates. Examples: a room heated by a radiator, water heated in a kettle (the element is at the bottom), sea breezes.\n\n**Why it happens (density):** when part of a fluid is heated, its particles move faster and further apart, so it **expands** and its **density decreases**. The less dense warm fluid **rises**; the denser cold fluid **sinks** to replace it. The cold fluid is then heated, and the cycle repeats.'
          },
          {
            h: 'P2.3.3 Thermal radiation',
            body: '**Thermal radiation** is energy transfer by electromagnetic waves, mainly **infrared**. It is the only method that **does not need a medium**, so it can cross a vacuum; this is how energy reaches us from the Sun.\n\nAll objects emit and absorb thermal radiation. Hotter objects emit more.',
            table: {
              head: ['Surface', 'Emitting', 'Absorbing', 'Reflecting'],
              rows: [
                ['dull (matt) black', 'best emitter', 'best absorber', 'worst reflector'],
                ['shiny white or silver', 'worst emitter', 'worst absorber', 'best reflector']
              ]
            }
          },
          {
            h: 'Radiation experiments and the Earth’s temperature',
            body: '**Comparing emitters (Leslie cube):** fill a metal cube with very hot water. Its four sides are dull black, shiny black, dull white and shiny silver. Hold an infrared detector (or thermometer with a blackened bulb) the **same distance** from each face. The dull black face gives the highest reading, so it is the best emitter. Alternatively, fill two identical cans (one dull black, one shiny) with the same volume of hot water at the same starting temperature and record how fast each cools.\n\n**Comparing absorbers:** place two identical metal plates, one dull black and one shiny, the **same distance** from a radiant heater. Stick a cork or coin to the back of each with wax. The wax on the black plate melts first, so it is the better absorber. Keep everything else the same for a fair test.\n\n**Earth’s temperature:** the Earth absorbs radiation from the Sun and emits infrared radiation back into space. If it absorbs energy faster than it emits it, its temperature rises; if they balance, the temperature stays constant. Greenhouse gases reduce the infrared escaping, so the balance happens at a higher temperature.',
            sup: true
          },
          {
            h: 'P2.3.4 Everyday applications',
            body: '- **Vacuum flask:** the vacuum stops conduction and convection; silvered walls reduce radiation; a stopper reduces convection and evaporation from the top.\n- **Saucepan:** metal base conducts well; plastic or wooden handle is an insulator.\n- **Heater at the bottom of a kettle, freezer compartment at the top of a fridge:** placed to set up convection currents.\n- **Solar water panels** are painted dull black to absorb more radiation.\n- **Houses in hot countries** are painted white to reflect radiation.\n- **Loft insulation, cavity wall foam and double glazing** trap air to reduce conduction and convection.\n- A **car parked in the Sun** heats up quickly if it is dark-coloured.'
          }
        ],
        keyTerms: [
          ['Conduction', 'Transfer of thermal energy through a material by particle vibrations (and by delocalised electrons in metals), without the material moving.'],
          ['Convection', 'Transfer of thermal energy in a liquid or gas by the movement of the fluid itself, caused by density changes.'],
          ['Thermal radiation', 'Transfer of thermal energy by electromagnetic waves, mainly infrared; it needs no medium.'],
          ['Thermal insulator', 'A material that is a poor conductor of thermal energy.'],
          ['Convection current', 'The circulation of a fluid caused by warm, less dense fluid rising and cool, denser fluid sinking.']
        ],
        worked: [
          {
            q: 'A vacuum flask has a vacuum between two glass walls, silvered surfaces and a plastic stopper. Explain how each keeps a hot drink hot. (3 marks)',
            steps: [
              'Vacuum: there are no particles, so no conduction or convection across the gap.',
              'Shiny silvered surfaces: poor emitters and good reflectors of thermal radiation, so little energy is radiated.',
              'Plastic stopper: a poor conductor, and it stops warm air leaving by convection (and stops evaporation).'
            ],
            answer: 'The vacuum stops conduction and convection, the silvered walls reduce radiation, and the stopper reduces conduction, convection and evaporation at the top.'
          }
        ],
        mistakes: [
          'Saying “heat rises”. It is the warm, less dense fluid that rises.',
          'Saying particles in a hot fluid become less dense. A substance or a region of fluid has density; particles do not.',
          'Saying radiation needs air to travel. Thermal radiation travels through a vacuum.',
          'Saying white surfaces are good emitters. Dull black is the best emitter and absorber.'
        ],
        examTips: [
          'Convection mark schemes look for: fluid heated → expands → less dense → rises; cooler denser fluid sinks to replace it.',
          'In radiation experiments, always state the control variables: same distance from the source, same starting temperature, same volume of water, same size of surface.',
          'For a vacuum flask, link each feature to the transfer it reduces.'
        ]
      }
    ],
    questions: [
      { sub: 'P2.1', q: 'Which statement describes the particles in a liquid?', options: ['Close together, regular pattern, vibrate about fixed positions', 'Far apart, random arrangement, move quickly in all directions', 'Close together, irregular arrangement, move around each other', 'Far apart, regular pattern, move slowly'], correct: 2, hint: 'A liquid has a fixed volume but can flow.', why: 'Liquid particles are close (fixed volume) but irregular and able to slide past each other (flows). Option A describes a solid; option B describes a gas.' },
      { sub: 'P2.1', q: 'Smoke particles in air are seen through a microscope moving in a random, zig-zag way. What causes this?', options: ['Convection currents in the air', 'Collisions with much smaller, fast-moving air molecules', 'The smoke particles expanding as they warm up', 'Attraction between the smoke particles'], correct: 1, hint: 'Something too small to see is hitting the smoke particles.', why: 'This is Brownian motion: invisible air molecules hit the smoke particles randomly and unevenly, pushing them in random directions. Convection would give a steady drift, not random jiggling.', sup: true },
      { sub: 'P2.1', q: 'A sealed can of gas is heated. The volume of the can does not change. Why does the pressure increase?', options: ['The particles get bigger and take up more of the space inside', 'The number of particles increases, so more of them hit the walls', 'The particles move faster and hit the walls more often and harder', 'The particles move closer together and collide with each other more'], correct: 2, hint: 'What happens to particle speed as temperature rises?', why: 'Higher temperature means faster particles, which hit the walls more frequently and with more force, increasing force per unit area. The particles do not grow, their number is fixed, and in a fixed volume they do not move closer together.', sup: true },
      { sub: 'P2.1', q: 'A gas is slowly compressed to half its volume at constant temperature. Which statement is correct?', options: ['The particles hit the walls more often, so the pressure increases', 'The particles move faster, so the pressure increases', 'The particles move slower, so the pressure decreases', 'The pressure does not change because the temperature is constant'], correct: 0, hint: 'Same temperature means same particle speed. What changes?', why: 'At constant temperature the particle speed is unchanged, but with less space each part of the wall is hit more frequently, so the pressure rises. The particles do not speed up because the temperature is constant.', sup: true },
      { sub: 'P2.2', q: 'Ice at −10 °C is heated steadily until it is water at 20 °C. What happens to the temperature while the ice is melting?', options: ['It rises steadily', 'It falls', 'It rises quickly then slowly', 'It stays at 0 °C'], correct: 3, hint: 'Where does the energy go during a change of state?', why: 'During melting the energy breaks the forces between particles instead of increasing their kinetic energy, so the temperature stays at the melting point, 0 °C, until all the ice has melted.' },
      { sub: 'P2.2', q: 'Why does evaporation cool the liquid left behind?', options: ['The more energetic particles escape, so the average kinetic energy of the remaining particles falls', 'The liquid absorbs cold from the air above its surface, so its temperature falls', 'The particles left behind get smaller, so they have less kinetic energy', 'The least energetic particles escape from the surface, leaving the faster particles behind'], correct: 0, hint: 'Which particles have enough energy to leave?', why: 'Only the fastest, most energetic particles can escape from the surface. Removing them lowers the average kinetic energy of those left, so the temperature falls. “Cold” is not something that is absorbed.' },
      { sub: 'P2.2', q: 'Which change would make wet clothes dry most quickly?', options: ['Folding them in a pile in a warm room', 'Hanging them spread out in a warm, windy place', 'Hanging them spread out in a cold, still room', 'Leaving them in a closed bag in the sun'], correct: 1, hint: 'Think about temperature, surface area and air movement together.', why: 'Higher temperature, larger surface area and moving air all increase evaporation, and only this option has all three. Folding reduces surface area; a closed bag traps the vapour so it is not carried away.', sup: true },
      { sub: 'P2.2', q: 'Which is a difference between boiling and evaporation?', options: ['Evaporation happens throughout the liquid; boiling only at the surface', 'Boiling happens at any temperature; evaporation only at one temperature', 'Boiling causes the liquid to cool; evaporation does not', 'Evaporation happens at any temperature; boiling only at the boiling point'], correct: 3, hint: 'Puddles dry up on a cool day.', why: 'Evaporation occurs at the surface at any temperature; boiling happens throughout the liquid at a fixed boiling point. The other options swap the two processes round.', sup: true },
      { sub: 'P2.2', q: 'Gaps are left between sections of a railway track. Why?', options: ['To let rainwater drain away', 'To reduce the mass of steel used', 'To allow the steel to expand on hot days without buckling', 'To make the track more flexible for trains turning corners'], correct: 2, hint: 'What does steel do as it warms up?', why: 'Steel expands when heated. Without gaps the rails would push against each other and buckle on hot days.', sup: true },
      { sub: 'P2.3', q: 'Why are metals much better thermal conductors than plastics?', options: ['Metals contain delocalised electrons that carry energy quickly through the lattice', 'Metal particles are bigger, so they pass on vibrations more quickly', 'Metals have convection currents inside them that carry thermal energy', 'Metals absorb more infrared radiation from their surroundings'], correct: 0, hint: 'Metals have something extra that moves freely.', why: 'Mobile (delocalised) electrons gain energy at the hot end and move rapidly through the metal, transferring energy by collisions. Convection cannot happen in a solid, and particle size is not the reason.', sup: true },
      { sub: 'P2.3', q: 'A heater is fixed near the floor of a room. Which describes how the whole room warms?', options: ['Warm air near the heater becomes denser and sinks, pushing cool air up to the ceiling', 'Warm air near the heater expands, becomes less dense and rises; cool air sinks to replace it', 'Cold air rises from the floor and is heated at the ceiling, then sinks back down', 'The heater warms the air only by conduction through the air'], correct: 1, hint: 'Think about density changes and convection currents.', why: 'Heated air expands, its density falls and it rises; cooler, denser air sinks to take its place, setting up a convection current. Air is a poor conductor, so conduction alone would be very slow.' },
      { sub: 'P2.3', q: 'Energy from the Sun reaches the Earth through the vacuum of space. By which process?', options: ['Conduction through space', 'Convection currents in space', 'Evaporation', 'Thermal (infrared) radiation'], correct: 3, hint: 'Which transfer needs no particles at all?', why: 'Only radiation (electromagnetic waves, mainly infrared for thermal energy) can travel through a vacuum. Conduction and convection both need particles.' },
      { sub: 'P2.3', q: 'Which surface is the best absorber of thermal radiation?', options: ['Shiny silver', 'Dull black', 'Shiny white', 'Dull white'], correct: 1, hint: 'Good emitters are also good absorbers.', why: 'Dull black surfaces absorb the most radiation and reflect the least. Shiny silver is the best reflector and worst absorber.' },
      { sub: 'P2.1', q: 'What happens to the motion of the particles in a gas when its temperature rises?', options: ['They move faster on average', 'They move more slowly', 'They stop moving', 'They get bigger'], correct: 0, hint: 'Temperature is linked to kinetic energy.', why: 'A higher temperature means the particles have more kinetic energy, so they move faster on average. They do not change size.' },
      { sub: 'P2.1', q: 'Why does a gas exert a pressure on the walls of its container?', options: ['Gas particles are heavy', 'Particles collide with the walls and exert a force on them', 'The walls attract the particles', 'The particles are at rest against the walls'], correct: 1, hint: 'Pressure is force per unit area.', why: 'Gas particles hit the walls; each collision exerts a force, and the total force per unit area is the pressure.', sup: true },
      { sub: 'P2.2', q: 'At standard atmospheric pressure, what are the melting and boiling points of pure water?', options: ['0 °C and 50 °C', '−10 °C and 100 °C', '0 °C and 100 °C', '4 °C and 100 °C'], correct: 2, hint: 'You need to know these two values.', why: 'Pure water melts at 0 °C and boils at 100 °C at standard atmospheric pressure.' },
      { sub: 'P2.2', q: 'Why are overhead power cables left slack in summer?', options: ['To stop them rusting', 'So birds can sit on them', 'To make them carry more current', 'So that when they contract in cold weather they do not snap'], correct: 3, hint: 'Metals contract when cooled.', why: 'In cold weather the cables contract. Leaving them slack stops the tension becoming large enough to break them or pull down the pylons.', sup: true },
      { sub: 'P2.3', q: 'Which material is the best thermal insulator?', options: ['Copper', 'Air trapped in wool', 'Aluminium', 'Iron'], correct: 1, hint: 'Gases are poor conductors.', why: 'Trapped air is a very poor conductor and cannot move to transfer energy by convection, so it is a good insulator. Metals are good conductors.' },
      { sub: 'P2.3', q: 'Why are the cooling fins on the back of a fridge painted dull black?', options: ['Dull black surfaces are good emitters of thermal radiation', 'Black reflects heat', 'Black surfaces conduct better', 'Dull black stops convection'], correct: 0, hint: 'They need to lose energy.', why: 'Dull black surfaces are the best emitters of thermal radiation, so they help the fins transfer energy away.' }
    ],
    written: [
      { sub: 'P2.1', q: 'A bicycle tyre is pumped up on a cold morning. By the afternoon the air in the tyre is much warmer. The volume of the tyre does not change.\nExplain, in terms of particles, why the pressure of the air in the tyre increases.', marks: 4, markScheme: ['Particles (molecules) collide with the walls of the tyre, exerting a force', 'Pressure is force per unit area', 'At higher temperature the particles move faster / have more kinetic energy', 'So they collide with the walls more frequently', 'And with greater force (harder collisions)'], sup: true },
      { sub: 'P2.2', q: 'A student puts a drop of alcohol on the back of her hand. Her hand feels cold.\n(a) Explain, in terms of particles, why her hand feels cold.\n(b) State two changes that would make the alcohol evaporate faster.', marks: 5, markScheme: ['(a) The more energetic particles escape from the surface of the alcohol', 'The average kinetic energy of the remaining particles decreases', 'So the temperature of the liquid falls / the alcohol takes energy from her hand', '(b) Any two: higher temperature; larger surface area (spread it out); air moving over it (blow on it / fan)', '(second factor) (B1)'], sup: true },
      { sub: 'P2.3', q: 'Explain how the water in a kettle is heated by convection when the heating element is at the bottom.', marks: 4, markScheme: ['Water near the element is heated / its particles move faster and further apart', 'This water expands and becomes less dense', 'So it rises', 'Cooler, denser water sinks to take its place', 'A convection current is set up that circulates the water'], sup: true },
      { sub: 'P2.3', q: 'Describe an experiment to show which of two surfaces, dull black or shiny silver, is the better emitter of thermal radiation.', marks: 4, markScheme: ['Use two identical containers, one dull black and one shiny silver (or a Leslie cube)', 'Fill with the same volume of hot water at the same starting temperature', 'Measure the temperature of each after equal times / measure radiation with an infrared detector at the same distance from each surface', 'The one that cools faster (or gives the higher detector reading) is the better emitter', 'Result: the dull black surface is the better emitter'], sup: true },
      { sub: 'P2.3', q: 'Explain, in terms of particles, how thermal energy is conducted along a metal rod more quickly than along a glass rod.', marks: 4, markScheme: ['At the hot end particles / atoms vibrate more (with more energy)', 'They pass energy to neighbouring particles (lattice vibrations), in both materials', 'Metals have delocalised / free electrons', 'which move quickly through the metal carrying energy, so conduction is faster'], sup: true },
      { sub: 'P2.2', q: 'Describe two differences between boiling and evaporation.', marks: 2, markScheme: ['Boiling happens at one fixed temperature (the boiling point); evaporation happens at any temperature', 'Boiling happens throughout the liquid (bubbles form); evaporation only at the surface'], sup: true },
      { sub: 'P2.1', q: '(a) Compare the arrangement and the motion of the particles in a solid and in a liquid.\n(b) Smoke particles in air are seen to move in a random, jerky way. State what this tells us about the air.', marks: 4, markScheme: ['(a) Solid: particles in a regular pattern; liquid: arranged randomly / irregular', 'Solid: particles vibrate about fixed positions', 'Liquid: particles move around / slide past each other', '(b) Air is made of tiny / invisible particles that move (quickly and) randomly'], model: 'In a solid the particles are in a regular pattern and vibrate about fixed positions. In a liquid the arrangement is random, and the particles are still close together but can move around each other. The smoke shows that the air is made of tiny particles that move randomly and hit the smoke particles.' },
      { sub: 'P2.2', q: 'A student heats a beaker of crushed ice at a steady rate and records the temperature.\n(a) State the temperature at which the ice melts, and how the table shows this.\n(b) Explain why the temperature does not change between 2 and 42 minutes, although the heater is still on.\n(c) Suggest what the temperature will be if the water is heated until it boils at normal atmospheric pressure.', marks: 5, markScheme: ['(a) Ice melts at 0 °C', 'The temperature stays constant (at 0 °C) while it melts', '(b) Energy is used to change the solid to a liquid / melt the ice', 'to overcome the forces between particles / the kinetic energy of the particles does not increase', '(c) 100 °C'], model: 'The ice melts at 0 °C, because the temperature stays constant at this value. Between 2 and 42 minutes the energy supplied is used to melt the ice, by overcoming the forces between the particles, so their kinetic energy does not increase. When the water boils the temperature will be 100 °C.', table: { head: ['Time / min', 'Temperature / °C'], rows: [['0', '−8'], ['1', '−4'], ['2', '0'], ['22', '0'], ['42', '0'], ['47', '10'], ['52', '20']] } }
    ]
  },
  {
    id: 'P3', strand: 'phys', emoji: '🌊',
    title: 'Waves',
    subtitle: 'Wave properties, reflection, refraction, lenses, dispersion, the electromagnetic spectrum and sound',
    summary: 'Waves carry energy from place to place without carrying matter. This topic covers what all waves have in common, how light reflects, bends and is focused by lenses, the family of electromagnetic waves and their uses and dangers, and how sound is made and travels.',
    subtopics: [
      {
        id: 'P3.1', title: 'General properties of waves',
        objectives: [
          'Know that waves transfer energy without transferring matter',
          'Describe what is meant by wave motion as illustrated by vibration in ropes and springs and by experiments using water waves',
          'Describe the features of a wave in terms of wavelength, frequency, crest (peak), trough, amplitude and wave speed',
          'Describe how waves can undergo reflection at a plane surface and refraction due to a change of speed',
          'Recall and use the equation for wave speed v = f λ'
        ],
        supplement: [
          'Know that for a transverse wave the direction of vibration is at right angles to the direction of propagation, and that electromagnetic radiation, water waves and seismic S-waves are transverse',
          'Know that for a longitudinal wave the direction of vibration is parallel to the direction of propagation, and that sound waves and seismic P-waves are longitudinal',
          'Describe how waves undergo diffraction through a narrow gap',
          'Describe how wavelength and gap size affect diffraction through a gap'
        ],
        notes: [
          {
            h: 'What a wave is',
            body: 'A wave is a way of **transferring energy without transferring matter**. Flick one end of a rope and a pulse travels along it, but each bit of rope only moves up and down and returns to where it started. A cork on a pond bobs up and down as ripples pass; it does not travel with them.\n\nYou can show waves with a **rope**, a **slinky spring** and a **ripple tank** (a shallow tray of water lit from above, so the wave pattern appears on the floor or a screen beneath).'
          },
          {
            h: 'Describing a wave',
            body: '- **Crest (peak):** highest point of a wave. **Trough:** lowest point.\n- **Amplitude:** the maximum distance of a point from its rest (undisturbed) position. Measure from the middle line to a crest, **not** from trough to crest.\n- **Wavelength λ:** the distance between a point on one wave and the same point on the next wave, e.g. crest to crest (in m).\n- **Frequency f:** the number of waves passing a point per second (in **hertz, Hz**).\n- **Wave speed v:** the distance the wave travels per second (m/s).\n\nThese are linked by the **wave equation**:\n\n`v = f λ`   (m/s = Hz × m)'
          },
          {
            h: 'Reflection and refraction of waves',
            body: '**Reflection:** when water waves hit a flat (plane) barrier in a ripple tank, they bounce off. The angle at which they leave equals the angle at which they arrive. Wavelength, frequency and speed do not change.\n\n**Refraction:** when water waves pass from deep to shallow water they **slow down**. The frequency stays the same, so the **wavelength gets shorter**. If they meet the boundary at an angle, the change of speed makes them **change direction**. Refraction is caused by a **change of speed**.'
          },
          {
            h: 'Transverse and longitudinal waves',
            body: '**Transverse waves:** the vibrations are at **right angles** to the direction the wave travels (propagates). Examples: **all electromagnetic waves** (light, radio etc.), **water waves**, **seismic S-waves** (secondary). Shown by moving a rope or slinky side to side.\n\n**Longitudinal waves:** the vibrations are **parallel** to the direction the wave travels, forming compressions and rarefactions. Examples: **sound waves**, **seismic P-waves** (primary). Shown by pushing and pulling the end of a slinky along its length.',
            sup: true
          },
          {
            h: 'Diffraction',
            body: '**Diffraction** is the **spreading out** of waves as they pass through a gap or round the edge of an obstacle. The wavelength does not change.\n\n- The **narrower the gap** (compared with the wavelength), the **more** the waves spread.\n- Diffraction is greatest when the **gap is about the same size as the wavelength**.\n- If the gap is much wider than the wavelength, the waves pass almost straight through with very little spreading at the edges.\n\nThis is why you can hear someone round a doorway (sound wavelengths are about the size of a door) but cannot see them (light wavelengths are tiny).',
            sup: true
          }
        ],
        keyTerms: [
          ['Amplitude', 'The maximum displacement of a point on a wave from its rest position.'],
          ['Wavelength', 'The distance between a point on one wave and the equivalent point on the next wave, e.g. crest to crest.'],
          ['Frequency', 'The number of waves passing a point per second; unit hertz (Hz).'],
          ['Wave speed', 'The distance travelled by a wave per unit time.'],
          ['Transverse wave', 'A wave in which the vibrations are at right angles to the direction of propagation.'],
          ['Longitudinal wave', 'A wave in which the vibrations are parallel to the direction of propagation.'],
          ['Diffraction', 'The spreading of waves as they pass through a gap or round an obstacle.']
        ],
        worked: [
          {
            q: 'Water waves in a ripple tank have a frequency of 4.0 Hz and a wavelength of 2.5 cm. Calculate their speed in m/s.',
            steps: [
              'λ = 2.5 cm = 0.025 m.',
              'v = f λ = 4.0 × 0.025.',
              'v = 0.10 m/s.'
            ],
            answer: '0.10 m/s'
          },
          {
            q: 'A radio station broadcasts at 100 MHz. Radio waves travel at 3.0 × 10⁸ m/s. Calculate the wavelength.',
            steps: [
              'f = 100 MHz = 1.0 × 10⁸ Hz.',
              'λ = v / f = 3.0 × 10⁸ / 1.0 × 10⁸.',
              'λ = 3.0 m.'
            ],
            answer: '3.0 m'
          },
          { q: 'A fisherman sees that 8 wave crests pass his boat in 40 s. The crests are 6.0 m apart. Calculate the speed of the waves.', steps: ['Frequency = number of waves ÷ time = 8 ÷ 40 = 0.20 Hz.', 'The distance between neighbouring crests is the wavelength: 6.0 m.', 'v = f λ = 0.20 × 6.0 = 1.2 m/s.'], answer: '1.2 m/s' }
        ],
        mistakes: [
          'Measuring amplitude from trough to crest. That is twice the amplitude.',
          'Thinking the frequency changes when a wave refracts. Frequency stays the same; speed and wavelength change.',
          'Forgetting to convert MHz, kHz or cm before using v = f λ.'
        ],
        examTips: [
          'When drawing refracted waves going into shallower water, draw the wavefronts closer together (shorter wavelength) but the same number of them.',
          'For diffraction, the key phrase is: “most spreading when the gap is similar in size to the wavelength”.'
        ]
      },
      {
        id: 'P3.2', title: 'Light',
        objectives: [
          'Use ray diagrams to define the terms normal, angle of incidence and angle of reflection',
          'Describe the formation of an optical image by a vertical plane mirror and give its characteristics: same size, same distance from the mirror, laterally inverted',
          'State that for reflection the angle of incidence equals the angle of reflection; recall and use this relationship',
          'Define refraction as the change in direction of a light ray passing from one medium to another',
          'Define and use the terms normal, angle of incidence and angle of refraction using ray diagrams',
          'Describe the passage of light through a transparent material (limited to the boundaries between two media)',
          'Describe the action of a thin converging lens on a parallel beam of light; know that rays from a distant object can be assumed to be parallel',
          'Define and use the terms principal axis, principal focus (focal point) and focal length',
          'Draw and use ray diagrams for the formation of a real image by a thin converging lens',
          'Describe the characteristics of an image using the terms enlarged / same size / diminished and upright / inverted',
          'Describe the dispersion of light as illustrated by the refraction of white light by a glass prism',
          'Know the seven colours of the visible spectrum (red, orange, yellow, green, blue, indigo, violet) in order of frequency and of wavelength'
        ],
        supplement: [
          'Describe the formation of an optical image by a plane mirror and explain why it is virtual',
          'Use simple diagrams, measurements and calculations for reflection by plane mirrors',
          'Define refractive index n as the ratio of the speeds of a wave in two different regions',
          'Recall and use n = sin i / sin r',
          'Describe total internal reflection using ray diagrams',
          'Define the critical angle as the angle of incidence at which the angle of refraction is 90° and above which all light is totally internally reflected',
          'Describe total internal reflection in optical fibres and state some common applications of optical fibres',
          'Draw and use ray diagrams for the formation of a virtual image by a thin converging lens',
          'Describe the characteristics of an image using the terms real / virtual',
          'Describe the use of a single lens as a magnifying glass'
        ],
        notes: [
          {
            h: 'P3.2.1 Reflection and plane mirrors',
            body: 'The **normal** is a line drawn at **90°** to the surface where the ray hits it. Angles are always measured **from the normal**, not from the surface.\n\n- **Angle of incidence i:** between the incoming ray and the normal.\n- **Angle of reflection r:** between the reflected ray and the normal.\n\n**Law of reflection: angle of incidence = angle of reflection.**\n\nThe image in a vertical plane mirror is:\n\n- the **same size** as the object;\n- the **same distance behind** the mirror as the object is in front;\n- **laterally inverted** (left and right swapped);\n- upright.'
          },
          {
            h: 'Why a plane-mirror image is virtual',
            body: 'Rays from the object reflect off the mirror and spread out (diverge) towards your eye. Your brain assumes light travels in straight lines, so it traces the rays **back behind the mirror** to a point where they **seem** to come from. No light actually reaches that point, so the image **cannot be formed on a screen**: it is a **virtual image**.\n\nTo draw it: draw two rays from the object to the mirror, reflect each with i = r, then extend the reflected rays backwards as **dashed lines** until they meet behind the mirror.\n\nCalculations: if you stand 1.5 m in front of a mirror, your image is 1.5 m behind it, so it is **3.0 m from you**. If a ray hits a mirror at 30° to the **surface**, the angle of incidence is 60°.',
            sup: true
          },
          {
            h: 'P3.2.2 Refraction of light',
            body: '**Refraction** is the change in direction of a light ray as it passes from one medium to another. It happens because light changes speed.\n\n- Going **into a denser medium** (air → glass), light **slows down** and bends **towards the normal** (angle of refraction < angle of incidence).\n- Going **into a less dense medium** (glass → air), light **speeds up** and bends **away from the normal**.\n- A ray hitting the boundary **along the normal** (i = 0°) passes straight through without bending, though it still changes speed.\n\nThrough a rectangular glass block, the ray bends towards the normal on entering, away from the normal on leaving, and comes out **parallel** to the ray that went in (but shifted sideways).'
          },
          {
            h: 'Refractive index',
            body: 'The **refractive index n** of a material is the ratio of the speed of light in two regions, usually air (or vacuum) and the material:\n\n`n = speed of light in air ÷ speed of light in the material`\n\nIt is also given by the angles:\n\n`n = sin i / sin r`   (i in air, r in the material)\n\nn has **no unit** and is always greater than 1 for glass or water. Glass has n ≈ 1.5, so light travels at 3.0 × 10⁸ ÷ 1.5 = 2.0 × 10⁸ m/s in glass.',
            sup: true
          },
          {
            h: 'Total internal reflection and optical fibres',
            body: 'When light goes from glass (or water) towards air, it bends away from the normal. As the angle of incidence increases, the angle of refraction reaches 90°: the ray skims along the surface. This angle of incidence is the **critical angle c**.\n\n- i < c: most light refracts out (a little reflects).\n- i = c: angle of refraction is 90°.\n- i > c: **all** the light is reflected back inside: **total internal reflection (TIR)**.\n\nTIR only happens when light travels from a denser to a less dense medium **and** i is greater than c. For glass, c ≈ 42°.\n\n**Optical fibres** are thin glass fibres. Light inside hits the wall at more than the critical angle each time, so it is totally internally reflected along the fibre, even round bends, with little loss. Uses: **telecommunications** (internet and phone signals), **endoscopes** to see inside the body, decorative lights.',
            sup: true
          },
          {
            h: 'P3.2.3 Thin converging lens',
            body: 'A **converging (convex) lens** is thicker in the middle. It refracts parallel rays so they **converge** (meet) at a point.\n\n- **Principal axis:** the line through the centre of the lens at right angles to it.\n- **Principal focus (focal point) F:** the point where rays parallel to the principal axis meet after passing through the lens.\n- **Focal length f:** the distance from the centre of the lens to the principal focus.\n\nRays from a very distant object (e.g. the Sun) are assumed to be **parallel**, so they focus at F.\n\n**Ray diagram rules:**\n\n- a ray parallel to the principal axis passes through F on the other side;\n- a ray through the centre of the lens goes straight on, undeviated;\n- (a ray through F on the near side comes out parallel to the axis).\n\nWhere the rays cross on the far side, a **real image** forms. Describe it with: **enlarged / same size / diminished** and **upright / inverted**. Example: object beyond 2F → image between F and 2F, **inverted and diminished** (a camera). Object between F and 2F → image beyond 2F, **inverted and enlarged** (a projector). Object at 2F → image at 2F, inverted, same size.'
          },
          {
            h: 'Virtual images and the magnifying glass',
            body: 'A **real image** is formed where rays actually meet; it can be shown on a screen. A **virtual image** is where rays only **appear** to come from; it cannot be shown on a screen.\n\nWhen the object is **closer to the lens than F**, the rays leaving the lens still diverge. Trace them back (dashed lines) on the same side as the object: they meet at a point further away. The image is **virtual, upright and enlarged**.\n\nThis is how a **magnifying glass** works: hold the converging lens so the object is **within its focal length**, and look through the lens to see a large, upright, virtual image.',
            sup: true
          },
          {
            h: 'P3.2.4 Dispersion of light',
            body: 'When white light passes through a glass **prism**, it splits into a band of colours called a **spectrum**. This is **dispersion**. It happens because each colour (frequency) is refracted by a **slightly different amount**: violet is refracted the most and red the least.\n\nThe seven colours, in order of **increasing frequency** (decreasing wavelength): **red, orange, yellow, green, blue, indigo, violet**.\n\nSo red has the **longest wavelength** and **lowest frequency**; violet has the **shortest wavelength** and **highest frequency**.'
          }
        ],
        keyTerms: [
          ['Normal', 'A line at 90° to a surface at the point where a ray meets it.'],
          ['Refraction', 'The change in direction of a light ray passing from one medium to another.'],
          ['Refractive index', 'The ratio of the speeds of a wave in two different regions (e.g. speed in air ÷ speed in glass).'],
          ['Critical angle', 'The angle of incidence at which the angle of refraction is 90°; above it, all light is totally internally reflected.'],
          ['Principal focus', 'The point where rays parallel to the principal axis converge after passing through a converging lens.'],
          ['Focal length', 'The distance from the centre of a lens to its principal focus.'],
          ['Real image', 'An image formed where rays actually meet; it can be projected on a screen.'],
          ['Virtual image', 'An image from which rays only appear to come; it cannot be formed on a screen.'],
          ['Dispersion', 'The splitting of white light into its colours because different colours are refracted by different amounts.']
        ],
        worked: [
          {
            q: 'A ray of light hits a plane mirror at 25° to the mirror surface. Find the angle of reflection.',
            steps: [
              'Angles are measured from the normal, which is at 90° to the surface.',
              'Angle of incidence = 90° − 25° = 65°.',
              'Angle of reflection = angle of incidence = 65°.'
            ],
            answer: '65°'
          },
          {
            sup: true, q: 'Light passes from air into a plastic block. The angle of incidence is 40° and the angle of refraction is 25°. Calculate the refractive index.',
            steps: [
              'n = sin i / sin r.',
              'n = sin 40° / sin 25° = 0.643 / 0.423.',
              'n = 1.52 (no unit).'
            ],
            answer: '1.52'
          },
          {
            sup: true, q: 'Light enters glass of refractive index 1.50 at an angle of incidence of 30°. Calculate the angle of refraction and the speed of light in the glass. (Speed in air = 3.0 × 10⁸ m/s.)',
            steps: [
              'sin r = sin i / n = sin 30° / 1.50 = 0.500 / 1.50 = 0.333.',
              'r = sin⁻¹(0.333) = 19.5°.',
              'Speed in glass = speed in air / n = 3.0 × 10⁸ / 1.50.',
              'Speed in glass = 2.0 × 10⁸ m/s.'
            ],
            answer: 'r = 19.5°; speed = 2.0 × 10⁸ m/s'
          },
          { q: 'A 1.5 m tall girl stands 2.0 m in front of a plane mirror. State the height of her image and the distance between the girl and her image.', steps: ['The image in a plane mirror is the same size as the object, so it is 1.5 m tall.', 'The image is the same distance behind the mirror as the object is in front: 2.0 m behind.', 'Distance from girl to image = 2.0 + 2.0 = 4.0 m.'], answer: '1.5 m tall; 4.0 m from the girl' }
        ],
        mistakes: [
          'Measuring angles from the surface instead of the normal.',
          'Drawing the image in a plane mirror closer to or further from the mirror than the object.',
          'Saying total internal reflection happens when light goes from air into glass. It needs light going from the denser medium (glass) towards the less dense one (air).',
          'Calling a magnifying-glass image real. It is virtual, upright and enlarged.',
          'Getting the order of colours backwards. Red has the longest wavelength; violet has the highest frequency.'
        ],
        examTips: [
          'Use a ruler for every ray, put arrows on rays to show direction, and draw virtual rays as dashed lines.',
          'For TIR, two conditions: light travels from a more dense to a less dense medium, and the angle of incidence is greater than the critical angle.',
          'Describe a lens image with three words: real/virtual, upright/inverted, enlarged/same size/diminished.'
        ]
      },
      {
        id: 'P3.3', title: 'Electromagnetic spectrum',
        objectives: [
          'Know the main regions of the electromagnetic spectrum (radio, microwave, infrared, visible, ultraviolet, X-ray, gamma) in order of frequency and in order of wavelength',
          'Know that all electromagnetic waves travel at the same high speed in a vacuum',
          'Know some applications of each region: radio waves (radio and television transmissions, radar); microwaves (satellite television, mobile phones, microwave ovens); infrared (remote controllers, thermal imaging); visible light (vision, photography); ultraviolet (detecting fake bank notes); X-rays (medical scanning, security scanners); gamma rays (detection of cancer and its treatment)',
          'Describe the harmful effects on people of excessive exposure to electromagnetic radiation: ultraviolet (damage to surface cells and eyes, leading to skin cancer and eye conditions); X-rays and gamma rays (mutation or damage to cells in the body)'
        ],
        supplement: [
          'Know that the speed of electromagnetic waves in a vacuum is 3.0 × 10⁸ m/s and is approximately the same in air'
        ],
        notes: [
          {
            h: 'The spectrum in order',
            body: 'Electromagnetic (EM) waves are a family of **transverse** waves. They all travel at the **same high speed in a vacuum**. They differ in wavelength and frequency.',
            table: {
              head: ['Region', 'Wavelength', 'Frequency'],
              rows: [
                ['radio', 'longest', 'lowest'],
                ['microwave', '↓', '↑'],
                ['infrared', '↓', '↑'],
                ['visible light', '↓', '↑'],
                ['ultraviolet', '↓', '↑'],
                ['X-ray', '↓', '↑'],
                ['gamma', 'shortest', 'highest']
              ]
            }
          },
          {
            h: 'Uses of each region',
            body: '- **Radio waves:** radio and television transmissions; radar.\n- **Microwaves:** satellite television; mobile (cell) phones; microwave ovens (water molecules in food absorb them).\n- **Infrared:** TV remote controllers; thermal imaging cameras (warm objects emit more infrared).\n- **Visible light:** vision; photography.\n- **Ultraviolet:** detecting fake bank notes (real notes have marks that glow under UV).\n- **X-rays:** medical scanning (they pass through soft tissue but are absorbed by bone); airport security scanners.\n- **Gamma rays:** detecting cancer and treating it (killing cancer cells).\n\nMemory aid for the order: **R**aging **M**artians **I**nvaded **V**enus **U**sing **X**-ray **G**uns.'
          },
          {
            h: 'Harmful effects',
            body: 'Higher frequency EM waves carry more energy and can be more dangerous.\n\n- **Ultraviolet:** damages **surface cells** of the skin and the **eyes**, which can lead to **skin cancer** and **eye conditions** (e.g. cataracts). Protection: sunscreen, sunglasses.\n- **X-rays and gamma rays:** penetrate the body and can cause **mutation or damage to cells**, which can lead to cancer. Protection: limit exposure, lead shielding; radiographers stand behind screens.\n\n(Microwaves can cause internal heating of body tissue, which is why ovens have metal screens.)'
          },
          {
            h: 'Speed of EM waves',
            body: 'All electromagnetic waves travel at **3.0 × 10⁸ m/s in a vacuum**, and at approximately the same speed in air. Use this with `v = f λ`, for example a microwave of wavelength 0.12 m has frequency 3.0 × 10⁸ ÷ 0.12 = 2.5 × 10⁹ Hz (2.5 GHz).',
            sup: true
          }
        ],
        keyTerms: [
          ['Electromagnetic spectrum', 'The family of transverse waves (radio, microwave, infrared, visible, ultraviolet, X-ray, gamma) that all travel at the same speed in a vacuum.'],
          ['Infrared', 'EM radiation with wavelength just longer than visible red light; emitted by warm objects.'],
          ['Ultraviolet', 'EM radiation with wavelength just shorter than visible violet light.'],
          ['Gamma rays', 'The EM waves with the highest frequency and shortest wavelength.']
        ],
        worked: [
          {
            sup: true, q: 'A mobile phone uses microwaves of frequency 1.5 × 10⁹ Hz. Calculate their wavelength. (Speed = 3.0 × 10⁸ m/s.)',
            steps: [
              'λ = v / f.',
              'λ = 3.0 × 10⁸ / 1.5 × 10⁹.',
              'λ = 0.20 m.'
            ],
            answer: '0.20 m'
          },
          {
            sup: true, q: 'An X-ray has a wavelength of 1.0 × 10⁻¹⁰ m. Calculate its frequency.',
            steps: [
              'f = v / λ.',
              'f = 3.0 × 10⁸ / 1.0 × 10⁻¹⁰.',
              'f = 3.0 × 10¹⁸ Hz.'
            ],
            answer: '3.0 × 10¹⁸ Hz'
          }
        ],
        mistakes: [
          'Saying different EM waves travel at different speeds in a vacuum. They all travel at 3.0 × 10⁸ m/s.',
          'Mixing up the order of infrared and ultraviolet. Infrared is next to red (lower frequency); ultraviolet is beyond violet (higher frequency).',
          'Saying UV is used for medical scans. That is X-rays.'
        ],
        examTips: [
          'Learn one use and one danger for each region exactly as the syllabus lists them; examiners use these.',
          'If asked for a property shared by all EM waves: transverse, same speed in vacuum, can travel through a vacuum, transfer energy.'
        ]
      },
      {
        id: 'P3.4', title: 'Sound',
        objectives: [
          'Describe the production of sound by vibrating sources',
          'State the approximate range of frequencies audible to humans as 20 Hz to 20 kHz',
          'Know that a medium is needed to transmit sound waves',
          'Determine the speed of sound in air using a method involving a measurement of distance and time',
          'Describe how changes in amplitude and frequency affect the loudness and pitch of sound waves',
          'Describe an echo as the reflection of a sound wave',
          'Define ultrasound as sound with a frequency higher than 20 kHz'
        ],
        supplement: [
          'Describe the longitudinal nature of sound waves in air as a series of compressions and rarefactions',
          'Describe, qualitatively, compressions as regions of higher pressure due to particles being closer together and rarefactions as regions of lower pressure due to particles being spread further apart',
          'Know that, in general, sound travels faster in solids than in liquids and faster in liquids than in gases'
        ],
        notes: [
          {
            h: 'Making sound; the hearing range',
            body: 'All sounds are made by **vibrating** objects: a guitar string, a loudspeaker cone, your vocal cords. The vibrations push and pull on the air particles next to them, and the vibration is passed along.\n\nHumans can hear frequencies from about **20 Hz to 20 kHz** (20 000 Hz). This range gets smaller with age.\n\nSound **needs a medium** (solid, liquid or gas) to travel through. It **cannot** travel through a vacuum. In the bell-jar experiment, an electric bell is heard getting quieter as air is pumped out of the jar, even though you can still see the hammer vibrating.'
          },
          {
            h: 'Loudness and pitch',
            body: '- **Larger amplitude → louder** sound.\n- **Higher frequency → higher pitch.**\n\nOn an oscilloscope (CRO) trace, a louder sound has taller waves; a higher-pitched sound has more waves squeezed into the same width (they are closer together).'
          },
          {
            h: 'Echoes and measuring the speed of sound',
            body: 'An **echo** is a **reflection of a sound wave** from a hard surface such as a wall or a cliff.\n\n**Measuring the speed of sound in air (echo method):** stand a measured distance d (e.g. 100 m) from a large wall. Clap and time how long it takes for the echo to return, or clap in rhythm with the echoes and time 20 claps. The sound travels **to the wall and back**, so:\n\n`speed = 2d / t`\n\n**Direct method:** two people stand a long, measured distance apart (e.g. 400 m). One fires a starting pistol (or bangs cymbals). The other starts a stopwatch on seeing the flash/smoke and stops it on hearing the bang. `speed = distance / time`. Light arrives almost instantly. Repeat and average to reduce reaction-time error.\n\nThe speed of sound in air is about **330–340 m/s**.\n\n**Ultrasound** is sound with a frequency **higher than 20 kHz**, too high for humans to hear.'
          },
          {
            h: 'Sound as a longitudinal wave',
            body: 'Sound waves in air are **longitudinal**: the air particles vibrate **backwards and forwards parallel** to the direction the wave travels. This creates a series of:\n\n- **compressions:** regions where particles are **closer together**, so the **pressure is higher**;\n- **rarefactions:** regions where particles are **spread further apart**, so the **pressure is lower**.\n\nThe wavelength is the distance from one compression to the next.\n\n**Speed in different media:** in general sound travels **fastest in solids**, slower in liquids and **slowest in gases** (roughly 5000 m/s in steel, 1500 m/s in water, 330 m/s in air), because the particles are closer together and more strongly linked in solids.',
            sup: true
          }
        ],
        keyTerms: [
          ['Echo', 'A reflection of a sound wave.'],
          ['Ultrasound', 'Sound with a frequency higher than 20 kHz.'],
          ['Pitch', 'How high or low a sound is; determined by its frequency.'],
          ['Compression', 'A region of a longitudinal wave where particles are closer together and the pressure is higher.'],
          ['Rarefaction', 'A region of a longitudinal wave where particles are spread further apart and the pressure is lower.']
        ],
        worked: [
          {
            q: 'A student stands 85 m from a tall wall and claps. The echo is heard 0.50 s later. Calculate the speed of sound.',
            steps: [
              'The sound travels to the wall and back: distance = 2 × 85 = 170 m.',
              'speed = distance / time = 170 / 0.50.',
              'speed = 340 m/s.'
            ],
            answer: '340 m/s'
          },
          {
            q: 'A ship sends an ultrasound pulse to the sea bed. The echo returns after 0.80 s. Sound travels at 1500 m/s in sea water. How deep is the sea?',
            steps: [
              'Total distance = speed × time = 1500 × 0.80 = 1200 m.',
              'This is there and back, so depth = 1200 / 2.',
              'Depth = 600 m.'
            ],
            answer: '600 m'
          }
        ],
        mistakes: [
          'Forgetting to double the distance (or halve the time) for an echo.',
          'Saying sound travels fastest in gases. It is fastest in solids.',
          'Mixing up amplitude (loudness) and frequency (pitch).'
        ],
        examTips: [
          'For a speed-of-sound method, give: the distance measured (with a tape measure), the time measured (with a stopwatch), and the equation. Add a way to improve accuracy: large distance, repeat and average.',
          'Compressions = higher pressure, particles closer together. Rarefactions = lower pressure, particles further apart.'
        ]
      }
    ],
    questions: [
      { sub: 'P3.1', q: 'A wave has a frequency of 50 Hz and a wavelength of 6.0 m. What is its speed?', options: ['0.12 m/s', '8.3 m/s', '300 m/s', '56 m/s'], correct: 2, hint: 'v = f λ.', why: 'v = 50 × 6.0 = 300 m/s. 8.3 m/s is 50 ÷ 6.0, and 0.12 m/s is 6.0 ÷ 50, both wrong rearrangements.' },
      { sub: 'P3.1', q: 'Which of these is a longitudinal wave?', options: ['A light wave', 'A water wave', 'A seismic S-wave', 'A sound wave in air'], correct: 3, hint: 'In which wave do particles vibrate along the direction of travel?', why: 'Sound is longitudinal: air particles vibrate parallel to the direction of travel. Light (EM), water waves and S-waves are transverse.', sup: true },
      { sub: 'P3.1', q: 'Water waves pass from deep water into shallow water. Which quantity stays the same?', options: ['Frequency', 'Speed', 'Wavelength', 'Direction (when they meet the boundary at an angle)'], correct: 0, hint: 'The source is still making the same number of waves each second.', why: 'Frequency is set by the source, so it does not change. The waves slow down, so the wavelength gets shorter, and they change direction if they hit the boundary at an angle.' },
      { sub: 'P3.1', q: 'Water waves of wavelength 2 cm pass through gaps of different widths. Through which gap will they spread out (diffract) the most?', options: ['A 20 cm gap', 'A 10 cm gap', 'A 2 cm gap', 'A 50 cm gap'], correct: 2, hint: 'Compare each gap with the wavelength.', why: 'Diffraction is greatest when the gap is similar in size to the wavelength, so the 2 cm gap gives the most spreading. The wider gaps let the waves through with little spreading.', sup: true },
      { sub: 'P3.2', q: 'A ray strikes a plane mirror. The angle between the incident ray and the mirror surface is 35°. What is the angle of reflection?', options: ['35°', '55°', '70°', '145°'], correct: 1, hint: 'Angles are measured from the normal.', why: 'Angle of incidence = 90° − 35° = 55°, and the angle of reflection equals the angle of incidence, so 55°. 35° is measured from the surface, which is the common mistake.' },
      { sub: 'P3.2', q: 'A girl stands 2.0 m in front of a plane mirror. She walks 0.5 m towards it. How far is she now from her image?', options: ['1.5 m', '2.0 m', '4.0 m', '3.0 m'], correct: 3, hint: 'Find her new distance from the mirror first.', why: 'She is now 1.5 m from the mirror; the image is 1.5 m behind it; so the distance from her to the image is 1.5 + 1.5 = 3.0 m. 1.5 m is only the distance to the mirror.', sup: true },
      { sub: 'P3.2', q: 'Light passes from air into water. The angle of incidence is 50° and the angle of refraction is 35°. What is the refractive index of water?', options: ['1.34', '0.75', '1.43', '0.70'], correct: 0, hint: 'n = sin i / sin r, with i in air.', why: 'n = sin 50° / sin 35° = 0.766 / 0.574 = 1.34. 1.43 is 50 ÷ 35 (dividing the angles, not their sines); 0.75 is the ratio upside down.', sup: true },
      { sub: 'P3.2', q: 'Which condition is needed for total internal reflection?', options: ['Light travels from air into glass at a large angle', 'Light travels from glass towards air with the angle of incidence greater than the critical angle', 'Light travels from glass towards air with the angle of incidence less than the critical angle', 'Light hits the surface along the normal'], correct: 1, hint: 'Two conditions: direction of travel and size of angle.', why: 'TIR needs light going from a denser to a less dense medium and an angle of incidence greater than the critical angle. Going from air into glass, light always refracts in; below the critical angle most light refracts out.', sup: true },
      { sub: 'P3.2', q: 'An object is placed 30 cm from a converging lens of focal length 10 cm. What is the image like?', options: ['Real, inverted, diminished', 'Real, inverted, enlarged', 'Virtual, upright, enlarged', 'Real, upright, same size'], correct: 0, hint: '2F is 20 cm. Is the object beyond 2F?', why: 'The object is beyond 2F (20 cm), so the image is formed between F and 2F on the other side: real, inverted and diminished, as in a camera. Enlarged real images need the object between F and 2F; a virtual image needs the object inside F.' },
      { sub: 'P3.2', q: 'White light passes through a prism. Which colour is refracted the most?', options: ['Red', 'Green', 'Yellow', 'Violet'], correct: 3, hint: 'The colour with the highest frequency bends the most.', why: 'Violet has the highest frequency and shortest wavelength and is refracted the most; red is refracted the least.' },
      { sub: 'P3.3', q: 'Which list shows electromagnetic waves in order of increasing wavelength?', options: ['radio, microwave, infrared, visible', 'gamma, ultraviolet, visible, infrared', 'X-ray, gamma, ultraviolet, visible', 'infrared, visible, ultraviolet, X-ray'], correct: 1, hint: 'Gamma has the shortest wavelength; radio the longest.', why: 'Wavelength increases from gamma → X-ray → ultraviolet → visible → infrared → microwave → radio, so gamma, UV, visible, infrared is in increasing order. Option A is decreasing; option D is decreasing too; option C puts gamma after X-ray.' },
      { sub: 'P3.3', q: 'Which type of electromagnetic radiation is used in a TV remote control?', options: ['Ultraviolet', 'Microwave', 'Infrared', 'X-ray'], correct: 2, hint: 'Same region as thermal imaging.', why: 'TV remote controllers send pulses of infrared. Microwaves are used for satellite TV and phones; UV for detecting fake notes.' },
      { sub: 'P3.3', q: 'A radio wave has a frequency of 6.0 × 10⁶ Hz. What is its wavelength in air?', options: ['1.8 × 10¹⁵ m', '0.02 m', '500 m', '50 m'], correct: 3, hint: 'λ = v / f with v = 3.0 × 10⁸ m/s.', why: 'λ = 3.0 × 10⁸ / 6.0 × 10⁶ = 50 m. 1.8 × 10¹⁵ multiplies instead of dividing; 0.02 m is f ÷ v; 500 m is a power-of-ten slip.', sup: true },
      { sub: 'P3.4', q: 'Which frequency is ultrasound?', options: ['15 Hz', '2000 Hz', '15 000 Hz', '40 000 Hz'], correct: 3, hint: 'Ultrasound is above the upper limit of human hearing.', why: 'Ultrasound is above 20 kHz (20 000 Hz), so only 40 000 Hz qualifies. 15 Hz is below human hearing (infrasound); 2000 Hz and 15 000 Hz are audible.' },
      { sub: 'P3.4', q: 'A sound is made louder but its pitch is unchanged. What has changed?', options: ['Its amplitude has increased', 'Its frequency has increased', 'Its speed has increased', 'Its wavelength has increased'], correct: 0, hint: 'Loudness and pitch depend on different features.', why: 'Loudness depends on amplitude. Pitch depends on frequency, which is unchanged, so the wavelength and speed are unchanged too.' },
      { sub: 'P3.4', q: 'Which describes a rarefaction in a sound wave?', options: ['A region where particles are closer together and pressure is higher', 'A region where particles are further apart and pressure is lower', 'The highest point of the wave', 'A region with no particles at all'], correct: 1, hint: 'It is the opposite of a compression.', why: 'In a rarefaction particles are spread further apart, so the pressure is lower. A compression is the region of closer particles and higher pressure. Sound waves do not have crests; they are longitudinal.', sup: true },
      { sub: 'P3.1', q: 'What is the amplitude of a wave?', options: ['The distance between two crests', 'The number of waves per second', 'The speed of the wave', 'The maximum displacement from the rest position'], correct: 3, hint: 'Height from the middle.', why: 'Amplitude is the maximum displacement from the rest position. The distance between two crests is the wavelength; waves per second is the frequency.' },
      { sub: 'P3.1', q: 'A sound wave has a speed of 340 m/s and a frequency of 170 Hz. What is its wavelength?', options: ['0.5 m', '2.0 m', '510 m', '57 800 m'], correct: 1, hint: 'λ = v ÷ f.', why: 'λ = 340 ÷ 170 = 2.0 m.' },
      { sub: 'P3.2', q: 'What are the characteristics of an image in a plane mirror?', options: ['Real, inverted, smaller', 'Same size, same distance behind the mirror, laterally inverted', 'Enlarged and upright', 'Real and the same size'], correct: 1, hint: 'Think of your reflection.', why: 'A plane mirror image is the same size, the same distance behind the mirror as the object is in front, laterally inverted and virtual.' },
      { sub: 'P3.2', q: 'Light enters a glass block along the normal. What happens to its direction?', options: ['It bends towards the normal', 'It bends away from the normal', 'It does not change direction', 'It is totally internally reflected'], correct: 2, hint: 'The angle of incidence is 0°.', why: 'Along the normal the angle of incidence is 0°, so the ray slows down but does not change direction.' },
      { sub: 'P3.2', q: 'Which colour of visible light has the longest wavelength?', options: ['Violet', 'Green', 'Blue', 'Red'], correct: 3, hint: 'ROYGBIV, from longest to shortest.', why: 'Red has the longest wavelength and lowest frequency in the visible spectrum; violet has the shortest wavelength.' },
      { sub: 'P3.3', q: 'Which use is matched to the correct region of the electromagnetic spectrum?', options: ['Ultraviolet: detecting fake bank notes', 'Gamma rays: TV remote controls', 'Radio waves: thermal imaging', 'X-rays: microwave ovens'], correct: 0, hint: 'Fake notes glow differently.', why: 'Ultraviolet is used to detect fake bank notes. Remote controls and thermal imaging use infrared, and microwave ovens use microwaves.' },
      { sub: 'P3.4', q: 'Why can sound not travel through a vacuum?', options: ['Sound is an electromagnetic wave', 'A vacuum is too cold', 'Sound needs a medium (particles) to transmit its vibrations', 'Sound travels too fast'], correct: 2, hint: 'Sound is passed on by particles.', why: 'Sound is transmitted by vibrating particles; a vacuum has none. Light, an electromagnetic wave, does travel through a vacuum.' },
      { sub: 'P3.3', q: 'Which list puts these in order of increasing frequency?', options: ['Radio, infrared, ultraviolet, gamma', 'Radio, ultraviolet, infrared, gamma', 'Infrared, radio, gamma, ultraviolet', 'Gamma, ultraviolet, infrared, radio'], correct: 0, hint: 'The longest wavelength has the lowest frequency.', why: 'Radio waves have the lowest frequency and gamma rays have the highest.' },
      { sub: 'P3.3', q: 'Which radiation is used in security scanners at airports to see inside bags?', options: ['Ultraviolet', 'Microwaves', 'Radio waves', 'X-rays'], correct: 3, hint: 'It is also used to look at broken bones.', why: 'X-rays pass through soft materials but are absorbed by dense ones, so objects in a bag show up.' },
      { sub: 'P3.3', q: 'Which property is the same for all electromagnetic waves?', options: ['Their frequency', 'Their speed in a vacuum', 'Their wavelength', 'The amount of damage they cause to cells'], correct: 1, hint: 'Light and radio signals leave a star together. When do they arrive?', why: 'All electromagnetic waves travel at the same high speed in a vacuum. Their frequencies and wavelengths are different.' },
      { sub: 'P3.4', q: 'The frequency of a sound is increased, but its amplitude stays the same. How does the sound change?', options: ['It is louder with the same pitch', 'It has a lower pitch and is quieter', 'It has a higher pitch and the same loudness', 'It has a higher pitch and is louder'], correct: 2, hint: 'Frequency goes with pitch. Amplitude goes with loudness.', why: 'A higher frequency gives a higher pitch. The amplitude has not changed, so the loudness is the same.' },
      { sub: 'P3.4', q: 'A bat makes a sound of frequency 45 kHz. Which statement is correct?', options: ['It is ultrasound, and humans cannot hear it', 'It is ultrasound, and humans can hear it', 'It is in the normal range of human hearing', 'It is too low for humans to hear'], correct: 0, hint: 'The highest frequency most people hear is 20 kHz.', why: '45 kHz is higher than 20 kHz, so it is ultrasound and is outside the range of human hearing.' },
      { sub: 'P3.4', q: 'In which material does sound usually travel fastest?', options: ['Water', 'A vacuum', 'Air', 'Steel'], correct: 3, hint: 'Solids, liquids, gases: which has the closest, most strongly held particles?', why: 'In general, sound travels faster in solids than in liquids, and faster in liquids than in gases. It cannot travel through a vacuum.', sup: true }
    ],
    written: [
      { sub: 'P3.1', q: 'A boy makes waves on a long spring by moving one end from side to side 3 times every second. The distance between neighbouring crests is 0.40 m.\n(a) State the frequency of the waves.\n(b) Calculate the speed of the waves.\n(c) State whether these waves are transverse or longitudinal and explain your answer.', marks: 5, markScheme: ['(a) 3.0 Hz (B1)', '(b) v = f λ = 3.0 × 0.40 (C1)', 'v = 1.2 m/s (A1)', '(c) transverse (B1)', 'the coils vibrate at right angles to the direction the wave travels (B1)'], sup: true },
      { sub: 'P3.2', q: 'A ray of light in glass of refractive index 1.50 hits the glass–air boundary.\n(a) Define refractive index in terms of the speed of light.\n(b) Calculate the speed of light in the glass. (Speed of light in air = 3.0 × 10⁸ m/s.)\n(c) The critical angle for this glass is 42°. Describe what happens to the ray when its angle of incidence is (i) 30°, (ii) 60°.', marks: 6, markScheme: ['(a) n = speed of light in air (vacuum) ÷ speed of light in the glass (B1)', '(b) speed = 3.0 × 10⁸ ÷ 1.50 (C1)', '= 2.0 × 10⁸ m/s (A1)', '(c)(i) the ray refracts out into the air, bending away from the normal (B1)', '(some light is partly reflected) (B1)', '(c)(ii) total internal reflection: all the light is reflected back into the glass, with angle of reflection 60° (B1)'], sup: true },
      { sub: 'P3.2', q: 'An object 2.0 cm tall is placed 15 cm from a converging lens of focal length 10 cm.\n(a) Describe how you would draw a ray diagram to locate the image.\n(b) State three characteristics of the image.', marks: 5, markScheme: ['(a) draw a ray from the top of the object parallel to the principal axis, refracted through the principal focus on the far side', 'draw a ray from the top of the object straight through the centre of the lens, undeviated', 'the image (top) is where the rays cross', '(b) real', 'inverted', 'enlarged (image about 30 cm from the lens, about 4 cm tall)'] },
      { sub: 'P3.3', q: 'Ultraviolet radiation and gamma radiation are both parts of the electromagnetic spectrum.\n(a) State one use of each.\n(b) Describe one harmful effect on people of excessive exposure to each.\n(c) State one property that both types of radiation have in common.', marks: 5, markScheme: ['(a) UV: detecting fake bank notes (B1)', '(a) gamma: detecting cancer / treating cancer / sterilising equipment (B1)', '(b) UV: damage to surface cells / skin cancer / eye damage or eye conditions (B1)', '(b) gamma: mutation of cells / damage to cells in the body / cancer (B1)', '(c) same speed in a vacuum / transverse / can travel through a vacuum / transfer energy (B1)'] },
      { sub: 'P3.4', q: 'Describe how two students could measure the speed of sound in air outdoors. Include the equipment, the measurements and how the result is calculated, and one way to make the result more accurate.', marks: 5, markScheme: ['Students stand a large measured distance apart (e.g. 200 m or more) / one stands a measured distance from a large wall', 'Distance measured with a tape measure / trundle wheel', 'One makes a loud sound with a visible action (pistol, cymbals, clap); the other starts a stopwatch on seeing it and stops it on hearing it / time from clap to echo', 'speed = distance ÷ time (or 2 × distance ÷ time for an echo)', 'Repeat and average / use a larger distance / swap positions to cancel wind effects'] },
      { sub: 'P3.4', q: 'A ship sends an ultrasound pulse to the sea bed and receives the echo 0.40 s later. Sound travels at 1500 m/s in sea water. Calculate the depth of the sea, and explain why you halve the distance.', marks: 3, markScheme: ['Distance = speed × time = 1500 × 0.40 = 600 m', 'The pulse travels down and back up / the time is for the round trip', 'Depth = 600 ÷ 2 = 300 m'], model: '1500 × 0.40 = 600 m for the round trip, so the depth is 300 m.' },
      { sub: 'P3.2', q: 'Light travels from air into glass of refractive index 1.5 at an angle of incidence of 40°. Calculate the angle of refraction.', marks: 3, markScheme: ['n = sin i ÷ sin r', 'sin r = sin 40° ÷ 1.5 = 0.643 ÷ 1.5 = 0.429', 'r = 25° (25.4°)'], model: 'sin r = sin 40° ÷ 1.5 = 0.429, so r = 25°.', sup: true },
      { sub: 'P3.1', q: 'In a ripple tank, 12 waves pass a point in 4.0 s. The distance from the first crest to the sixth crest is 10 cm.\n(a) Calculate the frequency of the waves.\n(b) Calculate the wavelength.\n(c) Calculate the speed of the waves in cm/s.', marks: 5, markScheme: ['(a) f = 12 ÷ 4.0 = 3.0 Hz', '(b) There are 5 wavelengths between the first and sixth crests', 'wavelength = 10 ÷ 5 = 2.0 cm', '(c) v = f λ = 3.0 × 2.0', '= 6.0 cm/s'], model: 'The frequency is 12 ÷ 4.0 = 3.0 Hz. There are 5 wavelengths between the first crest and the sixth crest, so the wavelength is 10 ÷ 5 = 2.0 cm. The speed is v = f λ = 3.0 × 2.0 = 6.0 cm/s.' },
      { sub: 'P3.3', q: 'A hospital uses X-rays to take pictures of bones. The person who works the machine stands behind a lead screen.\n(a) Name one other use of X-rays.\n(b) Explain why the worker stands behind a screen but a patient can safely have one X-ray.\n(c) State the region of the electromagnetic spectrum with a frequency higher than that of X-rays.', marks: 4, markScheme: ['(a) Security scanners / airport scanning / airport security / finding cracks in metal', '(b) X-rays can damage cells / cause mutations / cancer', 'The worker would be exposed many times / every day; the patient gets only a small dose', '(c) Gamma rays'], model: 'X-rays are also used in security scanners at airports. X-rays can damage cells and cause mutations that lead to cancer. The patient gets only one small dose, but the worker would be exposed many times every day. Gamma rays have a higher frequency than X-rays.' },
      { sub: 'P3.4', q: 'A girl stands 170 m from a cliff. She claps her hands and hears the echo 1.0 s later.\n(a) State what is meant by an echo.\n(b) Calculate the speed of sound.\n(c) She walks closer to the cliff and claps again. State how the time between the clap and the echo changes.', marks: 4, markScheme: ['(a) Reflection of a sound wave', '(b) Distance travelled by the sound = 2 × 170 = 340 m', 'speed = 340 ÷ 1.0 = 340 m/s', '(c) The time is shorter / decreases / the echo comes sooner'], model: 'An echo is the reflection of a sound wave. The sound travels to the cliff and back, so the distance is 2 × 170 = 340 m, and the speed is 340 ÷ 1.0 = 340 m/s. When she is closer to the cliff, the time is shorter.' }
    ]
  },
  {
    id: 'P4', strand: 'phys', emoji: '⚡',
    title: 'Electricity and magnetism',
    subtitle: 'Magnets, charge, current, voltage, resistance, power, circuits, safety, motors, generators and transformers',
    summary: 'This topic explains magnets and electric charge, how current flows round a circuit and what controls it, and how to work out power, energy and cost. It covers series and parallel circuits, using mains electricity safely, and (Supplement) how electricity and magnetism work together in motors, generators and transformers.',
    subtopics: [
      {
        id: 'P4.1', title: 'Simple phenomena of magnetism',
        objectives: [
          'Describe the forces between magnetic poles and between magnets and magnetic materials, using the terms north pole (N pole), south pole (S pole), attraction, repulsion, magnetised and unmagnetised',
          'State the differences between the properties of temporary magnets (made of soft iron) and permanent magnets (made of steel)',
          'State the difference between magnetic and non-magnetic materials',
          'Describe how a permanent magnet differs from an electromagnet'
        ],
        supplement: [
          'Describe a magnetic field as a region in which a magnetic pole experiences a force',
          'State that the direction of a magnetic field at a point is the direction of the force on the N pole of a magnet at that point',
          'Describe induced magnetism'
        ],
        notes: [
          {
            h: 'Poles, attraction and repulsion',
            body: 'Every magnet has a **north pole (N)** and a **south pole (S)**. The magnetic forces are strongest at the poles.\n\n- **Like poles repel** (N–N or S–S push apart).\n- **Unlike poles attract** (N–S pull together).\n- A magnet **attracts** an **unmagnetised** magnetic material (e.g. an iron nail) from **either** pole.\n\nOnly **repulsion** proves that an object is a magnet, because a magnet attracts both other magnets and unmagnetised iron.'
          },
          {
            h: 'Magnetic materials; temporary and permanent magnets',
            body: '**Magnetic materials** are attracted by magnets and can be magnetised: **iron, steel, nickel and cobalt**. **Non-magnetic materials** (copper, aluminium, wood, plastic, glass) are not attracted.',
            table: {
              head: ['Soft iron (temporary magnet)', 'Steel (permanent magnet)'],
              rows: [
                ['easy to magnetise', 'harder to magnetise'],
                ['loses its magnetism easily (when the magnetising field is removed)', 'keeps its magnetism'],
                ['used in electromagnet cores, transformer cores, relays', 'used in fridge magnets, compasses, loudspeakers']
              ]
            }
          },
          {
            h: 'Permanent magnets and electromagnets',
            body: 'A **permanent magnet** is magnetic all the time and its strength is fixed.\n\nAn **electromagnet** is a coil of wire (usually round a soft-iron core) that is magnetic **only when a current flows**. Its advantages:\n\n- it can be **switched on and off**;\n- its **strength can be changed** (by changing the current or the number of turns);\n- its poles can be **reversed** by reversing the current.\n\nUses: scrapyard cranes lifting cars, electric door locks, relays, MRI scanners.'
          },
          {
            h: 'Magnetic fields and induced magnetism',
            body: 'A **magnetic field** is a **region in which a magnetic pole experiences a force**.\n\nThe **direction** of the field at a point is the direction of the force on a **N pole** placed there. So field lines point **from N to S** outside a magnet. Lines closer together show a stronger field. You can plot field lines with a small plotting compass or show the pattern with iron filings.\n\n**Induced magnetism:** when a piece of unmagnetised magnetic material (e.g. an iron nail) is placed near or touching a magnet, it **becomes a magnet itself**. The end nearest the magnet’s N pole becomes an S pole, which is why it is attracted. A chain of paper clips hanging from a magnet shows this: each clip is magnetised by the one above. Soft iron loses this induced magnetism when the magnet is removed; steel keeps some of it.',
            sup: true
          }
        ],
        keyTerms: [
          ['Magnetic material', 'A material that is attracted by a magnet and can be magnetised, e.g. iron, steel, nickel, cobalt.'],
          ['Magnetic field', 'A region in which a magnetic pole experiences a force.'],
          ['Electromagnet', 'A coil of wire, usually with a soft-iron core, that is magnetic only when a current flows through it.'],
          ['Induced magnetism', 'Magnetism produced in a magnetic material when it is placed in a magnetic field.'],
          ['Temporary magnet', 'A magnet (such as soft iron) that loses its magnetism easily when removed from a magnetic field.']
        ],
        worked: [
          {
            q: 'Explain why the core of an electromagnet is made of soft iron, while a fridge magnet is made of steel. (3 marks)',
            steps: [
              'Soft iron is a temporary magnet: it is easy to magnetise and loses its magnetism as soon as the current stops.',
              'This lets an electromagnet be switched on and off.',
              'Steel is a permanent magnet: it is harder to magnetise but keeps its magnetism, which is what a fridge magnet needs.'
            ],
            answer: 'Soft iron magnetises and demagnetises easily, so an electromagnet can be switched off; steel keeps its magnetism, so it makes a permanent magnet.'
          },
          { q: 'A student strokes a steel needle with a magnet, then hangs it from a thread. It always comes to rest pointing in the same direction, and one end is repelled by the N pole of a magnet. What has happened to the needle, and what pole is that end? (3 marks)', steps: ['The needle was unmagnetised steel. It has become a permanent magnet, because steel keeps its magnetism.', 'Repulsion proves that the needle is a magnet, because only two magnets can repel.', 'Like poles repel, so the end that is repelled by an N pole is itself an N pole.'], answer: 'The needle is now a permanent magnet, and that end is an N pole.' }
        ],
        mistakes: [
          'Saying all metals are magnetic. Only iron, steel, nickel and cobalt (and some alloys) are.',
          'Using attraction to prove something is a magnet. Attraction happens with unmagnetised iron too; only repulsion proves it.',
          'Drawing field lines going from S to N outside a magnet. They go from N to S.'
        ],
        examTips: [
          'When asked why soft iron is used in an electromagnet, write: “it is easily magnetised and loses its magnetism easily when the current is switched off”.',
          'Field lines must never cross, and must have arrows pointing N → S.'
        ]
      },
      {
        id: 'P4.2', title: 'Electrical quantities',
        objectives: [
          'State that there are positive and negative charges; like charges repel and unlike charges attract',
          'Describe electrostatic charging by friction, and simple methods to determine if an object is charged',
          'Know that charging of solids by friction involves only a transfer of negative charge (electrons)',
          'Distinguish between electrical conductors and insulators and give typical examples',
          'Know that electric current is related to the flow of charge, and that current in metals is related to the flow of electrons',
          'Describe the use of ammeters (analogue and digital) with different ranges',
          'Know the difference between direct current (d.c.) and alternating current (a.c.)',
          'Describe the voltage of the source as the cause of current in the circuit, and know that the voltage of the source is shared between the components in a series circuit',
          'Describe the use of voltmeters (analogue and digital) with different ranges',
          'Recall and use R = V / I; describe an experiment to determine resistance using a voltmeter and an ammeter and do the calculations',
          'Understand that electric circuits transfer energy from a source (cell or mains) to the components and then into the surroundings',
          'Recall and use P = IV and E = IVt',
          'Define the kilowatt-hour (kWh) and calculate the cost of using electrical appliances where the energy unit is the kWh'
        ],
        supplement: [
          'State that charge is measured in coulombs',
          'Describe an electric field as a region in which an electric charge experiences a force, and state that its direction is the direction of the force on a positive charge',
          'Define electric current as the charge passing a point per unit time; recall and use I = Q / t',
          'Describe electrical conduction in metals in terms of the movement of delocalised (mobile) electrons',
          'State that conventional current is from positive to negative and that the flow of electrons is from negative to positive',
          'Define electromotive force (e.m.f.) as the electrical work done by a source in moving a unit charge around a complete circuit; know that e.m.f. is measured in volts',
          'Define potential difference (p.d.) as the work done by a unit charge passing between two points in a circuit; know that p.d. is measured in volts',
          'Sketch and explain the current–voltage graph of a resistor of constant resistance',
          'Recall and use: resistance of a metallic conductor is directly proportional to its length and inversely proportional to its cross-sectional area'
        ],
        notes: [
          {
            h: 'P4.2.1 Electric charge',
            body: 'There are two kinds of charge: **positive** and **negative**. **Like charges repel; unlike charges attract.**\n\n**Charging by friction:** rub a polythene rod with a cloth. **Electrons** (negative) are rubbed off one material onto the other. The material that gains electrons becomes **negative**; the one that loses electrons becomes **positive** (it is left with more protons than electrons). Only **negative charge (electrons)** moves; positive charges in the nuclei stay put.\n\n**Is it charged?** Bring it near small pieces of paper (a charged object attracts them), or near a gold-leaf electroscope (the leaf rises), or near a suspended charged rod of known sign: **repulsion** shows it is charged with the same sign.\n\n**Conductors** let charge (electrons) flow through them easily: metals (copper, silver), graphite. **Insulators** do not: plastic, rubber, glass, dry wood. Insulators can be charged by friction because the charge stays where it is.'
          },
          {
            h: 'Electric fields and units of charge',
            body: 'Charge is measured in **coulombs (C)**.\n\nAn **electric field** is a **region in which an electric charge experiences a force**. The direction of the field at a point is the direction of the force on a **positive** charge placed there, so field lines point **away from positive** charges and **towards negative** charges.',
            sup: true
          },
          {
            h: 'P4.2.2 Electric current',
            body: 'An **electric current** is a **flow of charge**. In metal wires the charge carriers are **electrons**.\n\nCurrent is measured in **amperes (A)** with an **ammeter**, connected **in series** (in the loop, so the current flows through it). Choose a range bigger than the expected current but small enough to read accurately; on an analogue meter, read the scale straight on to avoid parallax. Digital meters show the value directly but you must pick a suitable range (e.g. 200 mA or 10 A).\n\n- **Direct current (d.c.):** flows in **one direction only**, e.g. from a cell or battery.\n- **Alternating current (a.c.):** **keeps reversing direction**, e.g. mains electricity (50 Hz in many countries).'
          },
          {
            h: 'Current as rate of flow of charge',
            body: 'Electric current is the **charge passing a point per unit time**:\n\n`I = Q / t`   (I in A, Q in C, t in s)\n\nSo 1 A = 1 C/s.\n\nIn a metal, the atoms form a lattice of positive ions with **delocalised (mobile) electrons** free to move between them. A voltage makes these electrons drift through the metal; that drift is the current.\n\n**Conventional current** is drawn from **positive to negative** (+ to −) round a circuit. This was chosen before electrons were discovered. **Electrons actually flow the other way, from negative to positive.**',
            sup: true
          },
          {
            h: 'P4.2.3 Voltage: e.m.f. and p.d.',
            body: 'The **voltage of the source** (cell, battery, power supply) is what **pushes the current** round the circuit. With no voltage there is no current. In a **series** circuit, the source voltage is **shared** between the components.\n\nVoltage is measured in **volts (V)** with a **voltmeter** connected **in parallel** (across the component). As with ammeters, choose a suitable range.\n\n**Supplement definitions:**\n\n- **Electromotive force (e.m.f.)** is the **electrical work done by a source in moving a unit charge around a complete circuit**. Unit: volt (V).\n- **Potential difference (p.d.)** is the **work done by a unit charge passing between two points** in a circuit. Unit: volt (V).\n\nSo 1 V = 1 J/C. A 9 V battery gives 9 J of energy to every coulomb of charge that passes through it.'
          },
          {
            h: 'P4.2.4 Resistance',
            body: '**Resistance** opposes current. It is measured in **ohms (Ω)**:\n\n`R = V / I`\n\n**Measuring resistance:** connect the resistor in series with an ammeter, a cell (or variable power supply) and a switch. Connect a voltmeter in parallel across the resistor. Record V and I; calculate R = V / I. Change the voltage (using a variable resistor or different numbers of cells) and repeat to get an average. Switch off between readings so the resistor does not heat up.\n\n**Current–voltage graph (Supplement):** for a resistor of constant resistance (at constant temperature), the I–V graph is a **straight line through the origin**: current is **directly proportional** to voltage. The gradient (I ÷ V) is 1/R, so a steeper line means a smaller resistance.\n\n**Size of the wire (Supplement):** for a metal wire,\n\n- resistance is **directly proportional to length** (double the length → double the resistance);\n- resistance is **inversely proportional to cross-sectional area** (double the area → half the resistance).\n\nA long, thin wire has a high resistance; a short, thick wire has a low resistance.'
          },
          {
            h: 'P4.2.5 Electrical energy, power and cost',
            body: 'Circuits transfer energy **from the source** (cell or mains) **to the components**, and from there into the **surroundings** (as light, thermal energy, sound, kinetic energy).\n\n`P = I V`   (power in W, current in A, voltage in V)\n\n`E = I V t`   (energy in J, time in s)\n\nFor the electricity bill, energy is measured in **kilowatt-hours (kWh)**. **1 kWh is the energy transferred by a 1 kW appliance in 1 hour** (= 3 600 000 J).\n\n`energy (kWh) = power (kW) × time (h)`\n\n`cost = energy (kWh) × price per kWh`'
          }
        ],
        keyTerms: [
          ['Electric current', 'The charge passing a point per unit time (a flow of charge).'],
          ['Electromotive force (e.m.f.)', 'The electrical work done by a source in moving a unit charge around a complete circuit.'],
          ['Potential difference (p.d.)', 'The work done by a unit charge passing between two points in a circuit.'],
          ['Resistance', 'The ratio of the p.d. across a component to the current in it (R = V / I); measured in ohms.'],
          ['Conductor', 'A material that allows charge to flow through it easily.'],
          ['Insulator', 'A material that does not allow charge to flow through it easily.'],
          ['Kilowatt-hour', 'The energy transferred by a 1 kW appliance in 1 hour; 1 kWh = 3.6 × 10⁶ J.'],
          ['Electric field', 'A region in which an electric charge experiences a force.']
        ],
        worked: [
          {
            sup: true, q: 'A current of 0.40 A flows through a lamp for 2.0 minutes. Calculate the charge that passes.',
            steps: [
              't = 2.0 × 60 = 120 s.',
              'Q = I t = 0.40 × 120.',
              'Q = 48 C.'
            ],
            answer: '48 C'
          },
          {
            q: 'A resistor has a p.d. of 6.0 V across it and a current of 0.25 A. Calculate its resistance.',
            steps: [
              'R = V / I.',
              'R = 6.0 / 0.25.',
              'R = 24 Ω.'
            ],
            answer: '24 Ω'
          },
          {
            sup: true, q: 'A 2.0 m length of wire has a resistance of 4.0 Ω. Find the resistance of (a) 5.0 m of the same wire, (b) 2.0 m of the same metal with double the cross-sectional area.',
            steps: [
              '(a) R ∝ length: 5.0 m is 2.5 × as long, so R = 2.5 × 4.0 = 10 Ω.',
              '(b) R ∝ 1/area: double the area halves R, so R = 4.0 / 2 = 2.0 Ω.'
            ],
            answer: '(a) 10 Ω  (b) 2.0 Ω'
          },
          {
            q: 'A 12 V motor draws a current of 0.50 A for 1.5 minutes. Calculate its power and the energy transferred.',
            steps: [
              'P = I V = 0.50 × 12 = 6.0 W.',
              't = 1.5 × 60 = 90 s.',
              'E = I V t = 0.50 × 12 × 90 = 540 J.'
            ],
            answer: '6.0 W; 540 J'
          },
          {
            q: 'A 2.5 kW heater is used for 4 hours a day for 30 days. Electricity costs 20 cents per kWh. Calculate the cost.',
            steps: [
              'Total time = 4 × 30 = 120 h.',
              'Energy = P × t = 2.5 × 120 = 300 kWh.',
              'Cost = 300 × 20 = 6000 cents.'
            ],
            answer: '6000 cents ($60)'
          },
          { q: 'A 230 V electric heater has a power of 1840 W. Calculate (a) the current and (b) the resistance of the heater.', steps: ['(a) P = IV, so I = P ÷ V = 1840 ÷ 230 = 8.0 A.', '(b) R = V ÷ I = 230 ÷ 8.0.', 'R = 28.75 Ω, which is 29 Ω to 2 significant figures.'], answer: '(a) 8.0 A, (b) 29 Ω' }
        ],
        mistakes: [
          'Saying positive charges move when a rod is rubbed. Only electrons move.',
          'Connecting the voltmeter in series or the ammeter in parallel. Ammeter in series; voltmeter in parallel.',
          'Using minutes or hours in E = IVt. Time must be in seconds for joules; use hours only with kW for kWh.',
          'Forgetting to convert W to kW (divide by 1000) before calculating kWh.'
        ],
        examTips: [
          'Learn the definitions of e.m.f. and p.d. word for word: they are different (“by a source… around a complete circuit” versus “between two points”).',
          'For an I–V graph question, the key phrase is “straight line through the origin, so current is directly proportional to p.d.”.',
          'In charging-by-friction answers, always say “electrons are transferred” and say which way.'
        ]
      },
      {
        id: 'P4.3', title: 'Electrical circuits',
        objectives: [
          'Draw and interpret circuit diagrams containing cells, batteries, power supplies, switches, resistors (fixed and variable), heaters, lamps, motors, ammeters, voltmeters and fuses, and know how these components behave in the circuit',
          'Know that the current at every point in a series circuit is the same',
          'Know how to construct and use series and parallel circuits',
          'Calculate the combined resistance of two or more resistors in series',
          'Know the advantages of connecting lamps in parallel in a circuit',
          'Know that, for a parallel circuit, the current from the source is larger than the current in each branch',
          'Know that the combined resistance of two resistors in parallel is less than that of either resistor by itself'
        ],
        supplement: [
          'Draw and interpret circuit diagrams containing generators and light-emitting diodes (LEDs), and know how these components behave in the circuit',
          'Recall and use in calculations that the sum of the currents entering a junction equals the sum of the currents leaving it',
          'Recall and use in calculations that the total p.d. across components in series equals the sum of the individual p.d.s',
          'Recall and use in calculations that the p.d. across each branch of a parallel arrangement is the p.d. across the whole arrangement',
          'Calculate the combined resistance of two resistors in parallel'
        ],
        notes: [
          {
            h: 'P4.3.1 Circuit components',
            body: 'Know the symbol and job of each component:',
            table: {
              head: ['Component', 'What it does'],
              rows: [
                ['cell / battery', 'source of e.m.f.; a battery is two or more cells'],
                ['power supply', 'source of e.m.f. (a.c. or d.c.), often adjustable'],
                ['switch', 'opens or closes the circuit'],
                ['fixed resistor', 'limits the current'],
                ['variable resistor', 'resistance can be changed to vary the current (e.g. a dimmer)'],
                ['heater', 'transfers electrical energy to thermal energy'],
                ['lamp', 'lights up; brighter with more current'],
                ['motor', 'transfers electrical energy to kinetic energy'],
                ['ammeter', 'measures current; connected in series'],
                ['voltmeter', 'measures p.d.; connected in parallel'],
                ['fuse', 'melts and breaks the circuit if the current is too large'],
                ['generator (Supplement)', 'a source of a.c. e.m.f.'],
                ['LED (Supplement)', 'a diode that lights up; lets current flow in one direction only']
              ]
            }
          },
          {
            h: 'Generators and LEDs',
            body: 'A **generator** produces an e.m.f. when it is turned; in a circuit diagram it acts as the source, usually of **a.c.**\n\nA **light-emitting diode (LED)** emits light when current flows through it **in the forward direction** (the way the arrow in its symbol points). Connected the other way round, it has a very high resistance, so **no current flows and it does not light**. LEDs are used as indicator lights and in efficient lighting. They usually need a series resistor to limit the current.',
            sup: true
          },
          {
            h: 'P4.3.2 Series circuits',
            body: 'In a **series** circuit there is **one loop**, so:\n\n- the **current is the same** at every point;\n- the **source voltage is shared** between the components: `V_total = V₁ + V₂ + …` (Supplement calculation);\n- the **total resistance is the sum**: `R_total = R₁ + R₂ + …`\n\nIf one lamp breaks, the circuit is broken and **all** the lamps go out. Adding more lamps in series makes them all dimmer.'
          },
          {
            h: 'Parallel circuits',
            body: 'In a **parallel** circuit there are **two or more branches**:\n\n- the **current from the source is larger than the current in each branch**; it splits at a junction: `I_total = I₁ + I₂` (Supplement: sum of currents into a junction = sum of currents out);\n- the **p.d. across each branch is the same** as the p.d. across the whole arrangement (Supplement);\n- the **combined resistance is less than either resistor alone**, because adding a branch gives the current another path.\n\n**Advantages of lamps in parallel** (as in house lighting): each lamp gets the full supply voltage, so they are all **bright**; each lamp can be **switched on and off separately**; if one lamp **fails, the others stay on**.\n\n**Two resistors in parallel (Supplement):**\n\n`1/R = 1/R₁ + 1/R₂`   or   `R = (R₁ × R₂) / (R₁ + R₂)`'
          }
        ],
        keyTerms: [
          ['Series circuit', 'A circuit in which components are connected one after another in a single loop.'],
          ['Parallel circuit', 'A circuit in which components are connected in separate branches between the same two points.'],
          ['Junction', 'A point in a circuit where the current splits or joins.'],
          ['Light-emitting diode (LED)', 'A diode that emits light when current flows through it in the forward direction.'],
          ['Variable resistor', 'A resistor whose resistance can be changed, used to control the current.']
        ],
        worked: [
          {
            q: 'A 4.0 Ω resistor and an 8.0 Ω resistor are connected in series to a 6.0 V battery. Calculate the current and the p.d. across each resistor.',
            steps: [
              'R_total = 4.0 + 8.0 = 12 Ω.',
              'I = V / R = 6.0 / 12 = 0.50 A (the same in both resistors).',
              'V across 4.0 Ω = I R = 0.50 × 4.0 = 2.0 V.',
              'V across 8.0 Ω = 0.50 × 8.0 = 4.0 V. Check: 2.0 + 4.0 = 6.0 V ✓'
            ],
            answer: '0.50 A; 2.0 V and 4.0 V'
          },
          {
            sup: true, q: 'A 6.0 Ω and a 3.0 Ω resistor are connected in parallel across a 12 V supply. Calculate the combined resistance and the current from the supply.',
            steps: [
              '1/R = 1/6.0 + 1/3.0 = 1/6.0 + 2/6.0 = 3/6.0.',
              'R = 6.0 / 3 = 2.0 Ω.',
              'I = V / R = 12 / 2.0 = 6.0 A.',
              'Check: branches carry 12/6.0 = 2.0 A and 12/3.0 = 4.0 A; 2.0 + 4.0 = 6.0 A ✓'
            ],
            answer: '2.0 Ω; 6.0 A'
          },
          { q: 'A 12 V battery is connected to a 24 Ω resistor and an 8.0 Ω resistor in parallel. Calculate the current in each resistor and the current from the battery.', steps: ['In a parallel circuit each branch has the full 12 V.', '24 Ω resistor: I = V ÷ R = 12 ÷ 24 = 0.50 A. 8.0 Ω resistor: I = 12 ÷ 8.0 = 1.5 A.', 'The current from the battery is the sum of the branch currents: 0.50 + 1.5 = 2.0 A.', 'Check: the combined resistance is 1 ÷ (1/24 + 1/8) = 6.0 Ω, and 12 ÷ 6.0 = 2.0 A.'], answer: '0.50 A, 1.5 A, and 2.0 A from the battery', sup: true }
        ],
        mistakes: [
          'Thinking current is “used up” by a lamp in series. The current is the same before and after each component.',
          'Adding parallel resistances like series ones. Two resistors in parallel always give less than the smaller one.',
          'Forgetting to take the reciprocal at the end of 1/R = 1/R₁ + 1/R₂.'
        ],
        examTips: [
          'Check a parallel resistance answer: it must be smaller than the smallest resistor.',
          'Draw circuit diagrams with a ruler, with no gaps in the wires, and use the exact syllabus symbols.'
        ]
      },
      {
        id: 'P4.4', title: 'Electrical safety',
        objectives: [
          'Describe the heating effect of current',
          'State the hazards of damaged insulation, overheating cables, damp conditions and excess current from overloading of plugs, extension leads, single and multiple sockets when using a mains supply',
          'Explain the use and operation of trip switches and fuses and choose appropriate fuse ratings and trip switch settings',
          'Explain why the outer casing of an electrical appliance must be either non-conducting (double-insulated) or earthed'
        ],
        notes: [
          {
            h: 'The heating effect of current',
            body: 'When a current flows through a resistance, **energy is transferred to the thermal store** of the wire, so it heats up. This is the **heating effect of current**. It is useful in kettles, toasters, heaters and irons. It is a hazard when cables carry too much current: they get hot, the insulation can melt, and a fire can start.'
          },
          {
            h: 'Mains hazards',
            body: '- **Damaged insulation:** exposed live wires can be touched, giving an **electric shock**; bare wires can also touch each other, causing a short circuit and fire.\n- **Overheating cables:** too much current, or cables that are too thin, get hot; insulation melts, causing **fire** risk.\n- **Damp conditions:** water conducts electricity, so wet hands or wet equipment can let current flow through a person, giving a **shock**.\n- **Overloading** plugs, extension leads, single and multiple sockets: plugging in too many appliances draws **excess current**, so the cables and sockets **overheat** and can start a **fire**.'
          },
          {
            h: 'Fuses and trip switches',
            body: 'A **fuse** is a thin wire in the **live** wire. If the current becomes **larger than the fuse rating**, the wire **heats up and melts**, breaking the circuit and stopping the current. This protects the cables from overheating and prevents fires.\n\nA **trip switch (circuit breaker)** does the same job but uses an electromagnet: if the current goes above its setting, the switch **opens automatically**. It can be **reset** with a button instead of being replaced, and it acts faster.\n\n**Choosing a fuse rating:** calculate the normal current using `I = P / V`, then choose the **next fuse rating above** it (common ratings: 3 A, 5 A, 13 A). Too low and it blows in normal use; too high and it will not protect the appliance.'
          },
          {
            h: 'Earthing and double insulation',
            body: 'If a live wire comes loose and touches a **metal casing**, the casing becomes live and anyone touching it could get a fatal shock. So the casing must be one of these:\n\n- **Earthed:** the metal case is connected to the **earth wire**. If the live wire touches the case, a large current flows to earth through the low-resistance earth wire. This large current **blows the fuse** (or trips the switch), cutting off the supply and making the appliance safe.\n- **Double-insulated:** the casing is made of **non-conducting plastic** (and the live parts are insulated twice), so the case can never become live. These appliances do not need an earth wire.'
          }
        ],
        keyTerms: [
          ['Fuse', 'A safety device containing a thin wire that melts and breaks the circuit when the current exceeds its rating.'],
          ['Trip switch (circuit breaker)', 'A safety switch that opens automatically when the current exceeds a set value and can be reset.'],
          ['Earth wire', 'A low-resistance wire that connects the metal casing of an appliance to the ground, for safety.'],
          ['Double insulation', 'Making the outer casing of an appliance from an insulating material so it cannot become live.'],
          ['Overloading', 'Drawing too much current from a socket or extension lead by connecting too many appliances.']
        ],
        worked: [
          {
            q: 'A hairdryer is rated 1100 W, 230 V. Fuses are available as 3 A, 5 A and 13 A. Which fuse should be used?',
            steps: [
              'I = P / V = 1100 / 230.',
              'I = 4.8 A.',
              'Choose the next rating above 4.8 A.'
            ],
            answer: '5 A fuse'
          },
          {
            q: 'A kettle rated 2.8 kW, 230 V is plugged into an extension lead that already supplies a 1.5 kW heater. The extension lead is rated at 13 A. Is it overloaded?',
            steps: [
              'Total power = 2.8 + 1.5 = 4.3 kW = 4300 W.',
              'I = P / V = 4300 / 230 = 18.7 A.',
              '18.7 A is greater than 13 A.'
            ],
            answer: 'Yes: 18.7 A exceeds the 13 A rating, so the lead could overheat.'
          }
        ],
        mistakes: [
          'Saying the fuse protects the person. Its main job is to protect the wiring and appliance from overheating; the earth wire plus fuse protects people from a live casing.',
          'Choosing a fuse rating exactly equal to or below the normal current. Choose the next one above.',
          'Saying the earth wire carries current all the time. It only carries current when there is a fault.'
        ],
        examTips: [
          'Earthing answer chain: live wire touches case → large current to earth → fuse melts / trip switch opens → supply disconnected → case no longer live.',
          'For fuses use the words “current exceeds rating”, “wire heats up and melts”, “circuit broken”.'
        ]
      },
      {
        id: 'P4.5', title: 'Electromagnetic effects',
        objectives: [
          'All of P4.5 is Supplement content: there are no Core learning outcomes in this subtopic. Extended candidates must learn every outcome listed under Supplement.'
        ],
        supplement: [
          'Know that a conductor moving across a magnetic field or a changing magnetic field linking with a conductor can induce an e.m.f. across the conductor',
          'State the factors affecting the magnitude of an induced e.m.f.',
          'Describe a simple form of a.c. generator (rotating coil) and the use of slip rings and brushes where needed',
          'Sketch and interpret graphs of e.m.f. against time for simple a.c. generators',
          'Describe the pattern and direction of the magnetic field due to currents in straight wires and in solenoids',
          'Describe the effect on the magnetic field around straight wires and solenoids of changing the magnitude and direction of the current',
          'Know that a force acts on a current-carrying conductor in a magnetic field, including the effect of reversing the current and the direction of the field',
          'Recall and use the relative directions of force, magnetic field and current',
          'Know that a current-carrying coil in a magnetic field may experience a turning effect, increased by increasing the number of turns, the current and the strength of the magnetic field',
          'Describe the operation of an electric motor, including the action of a split-ring commutator and brushes',
          'Describe the construction of a basic transformer with a soft-iron core, as used for voltage transformations',
          'Use the terms primary, secondary, step-up and step-down',
          'Recall and use Vp / Vs = Np / Ns',
          'Recall and use IpVp = IsVs for a 100% efficient transformer',
          'Describe the use of transformers in high-voltage transmission of electricity',
          'Recall and use P = I²R to explain why power losses in cables are smaller when the voltage is greater'
        ],
        notes: [
          {
            h: 'P4.5.1 Electromagnetic induction',
            body: 'An e.m.f. is **induced** across a conductor when:\n\n- the conductor **moves across** (cuts) a magnetic field, or\n- the **magnetic field linking** the conductor **changes** (e.g. a magnet is pushed into or pulled out of a coil).\n\nIf the conductor is part of a complete circuit, the induced e.m.f. drives a current. No movement (or no change in field) means no e.m.f.\n\n**The induced e.m.f. is bigger when:**\n\n- the conductor (or magnet) moves **faster**;\n- the magnetic field is **stronger**;\n- there are **more turns** on the coil.\n\nReversing the direction of motion (or the magnet’s poles) reverses the induced e.m.f.',
            sup: true
          },
          {
            h: 'P4.5.2 The a.c. generator',
            body: 'A simple **a.c. generator** is a **coil of wire rotating** between the poles of a magnet. As it turns, its sides cut the field lines, so an e.m.f. is induced.\n\nThe coil’s ends are joined to two **slip rings**, which turn with the coil. Carbon **brushes** press against the slip rings and connect the coil to the external circuit without the wires twisting.\n\n**e.m.f.–time graph:** a smooth **sine-shaped** wave that goes positive then negative.\n\n- The e.m.f. is **maximum** when the plane of the coil is **parallel** to the field lines (sides cutting the field fastest).\n- The e.m.f. is **zero** when the coil is **perpendicular** to the field (sides moving along the field lines, not cutting them).\n- It **reverses** every half turn, so the output is a.c.\n\nTurning the coil **faster** gives a **larger peak e.m.f.** and a **higher frequency** (more cycles per second, so peaks closer together on the graph).',
            sup: true
          },
          {
            h: 'P4.5.3 Magnetic effect of a current',
            body: 'A current in a wire produces a magnetic field around it.\n\n**Straight wire:** the field lines are **concentric circles** around the wire, closer together near the wire (stronger field). Direction: **right-hand grip rule**: grip the wire with your right thumb pointing along the conventional current; your fingers curl in the direction of the field.\n\n**Solenoid (long coil):** the field **inside** is strong and **uniform** (parallel, evenly spaced lines); outside it is like the field of a **bar magnet**. Grip the coil with your right hand so your fingers curl the way the current flows: your thumb points to the **N pole**.\n\n**Changing the current:** a **larger current** gives a **stronger field** (lines closer together). **Reversing the current reverses the direction** of the field (and swaps the N and S ends of a solenoid).',
            sup: true
          },
          {
            h: 'P4.5.4 Force on a current-carrying conductor',
            body: 'A wire carrying a current in a magnetic field feels a **force** (the motor effect), as long as the current is not parallel to the field. Reversing **either** the current **or** the field **reverses the force**; reversing both leaves it unchanged.\n\n**Fleming’s left-hand rule** gives the relative directions. Hold the thumb, first finger and second finger of your left hand at right angles:\n\n- **F**irst finger = **F**ield (N → S);\n- se**C**ond finger = **C**urrent (+ → −);\n- thu**M**b = **M**otion (force).',
            sup: true
          },
          {
            h: 'P4.5.5 The d.c. motor',
            body: 'A current-carrying **coil** in a magnetic field feels forces in **opposite directions** on its two sides, so it experiences a **turning effect**. The turning effect is **increased** by:\n\n- **more turns** on the coil;\n- a **larger current**;\n- a **stronger magnetic field**.\n\n**How a d.c. motor keeps turning:** the coil’s ends are connected to a **split-ring commutator**, which turns with the coil. Fixed carbon **brushes** press on it to supply the current. Every **half turn** (when the coil is vertical), the split ring **reverses the current** in the coil. This keeps the forces on each side acting in the same rotational direction, so the coil keeps spinning the same way. The coil’s momentum carries it past the vertical position where there is no turning effect.',
            sup: true
          },
          {
            h: 'P4.5.6 Transformers',
            body: 'A **transformer** has two coils, the **primary** and the **secondary**, wound on a **soft-iron core**. An **alternating** current in the primary makes a **changing magnetic field** in the core. This changing field passes through the secondary coil and **induces an alternating e.m.f.** in it. (Transformers do not work with steady d.c., because the field would not change.) Soft iron is used because it is easily magnetised and demagnetised.\n\n- **Step-up** transformer: more turns on the secondary, Vs > Vp.\n- **Step-down** transformer: fewer turns on the secondary, Vs < Vp.\n\n`Vp / Vs = Np / Ns`\n\nFor a **100% efficient** transformer, power in = power out:\n\n`Ip × Vp = Is × Vs`\n\nSo stepping up the voltage steps **down** the current by the same factor.',
            sup: true
          },
          {
            h: 'High-voltage transmission and P = I²R',
            body: 'Power stations send electricity across the country through cables that have resistance. The power wasted as heat in the cables is:\n\n`P = I² R`\n\nFor the same power transmitted (P = IV), a **higher voltage** means a **smaller current**. Because the loss depends on **current squared**, making the current 10 times smaller reduces the power loss **100 times**. Thinner, cheaper cables can also be used.\n\nSo a **step-up transformer** at the power station raises the voltage (to e.g. 400 000 V) for transmission, and **step-down transformers** near homes lower it to a safe mains voltage (e.g. 230 V).',
            sup: true
          }
        ],
        keyTerms: [
          ['Electromagnetic induction', 'The production of an e.m.f. across a conductor when it cuts a magnetic field or when the magnetic field linking it changes.'],
          ['Slip rings', 'Rings on an a.c. generator that rotate with the coil and, with brushes, connect it to the external circuit.'],
          ['Split-ring commutator', 'A split ring on a d.c. motor that reverses the current in the coil every half turn so it keeps rotating the same way.'],
          ['Solenoid', 'A long coil of wire that produces a magnetic field like a bar magnet when a current flows.'],
          ['Step-up transformer', 'A transformer with more turns on the secondary coil than the primary, so the output voltage is higher.'],
          ['Step-down transformer', 'A transformer with fewer turns on the secondary coil than the primary, so the output voltage is lower.']
        ],
        worked: [
          {
            sup: true, q: 'A transformer has 2000 turns on its primary and 100 turns on its secondary. The primary voltage is 230 V. Calculate the secondary voltage and state the type of transformer.',
            steps: [
              'Vp / Vs = Np / Ns, so Vs = Vp × Ns / Np.',
              'Vs = 230 × 100 / 2000.',
              'Vs = 11.5 V. The voltage goes down, so it is a step-down transformer.'
            ],
            answer: '11.5 V; step-down'
          },
          {
            sup: true, q: 'The transformer above is 100% efficient and the secondary current is 2.0 A. Calculate the primary current.',
            steps: [
              'Ip × Vp = Is × Vs.',
              'Ip × 230 = 2.0 × 11.5 = 23 W.',
              'Ip = 23 / 230 = 0.10 A.'
            ],
            answer: '0.10 A'
          },
          {
            sup: true, q: 'A cable of resistance 5.0 Ω carries 200 A. Calculate the power lost. If the transmission voltage is increased 10 times for the same power, what is the new power loss?',
            steps: [
              'P = I² R = 200² × 5.0 = 40 000 × 5.0 = 200 000 W.',
              'Voltage × 10 means current ÷ 10: I = 20 A.',
              'New P = 20² × 5.0 = 400 × 5.0 = 2000 W (100 times smaller).'
            ],
            answer: '200 kW, then 2.0 kW'
          }
        ],
        mistakes: [
          'Saying a transformer works with d.c. It needs a.c. to produce a changing magnetic field.',
          'Mixing up slip rings (a.c. generator) and split-ring commutator (d.c. motor).',
          'Saying high voltage reduces the resistance of the cables. It reduces the current; the resistance is unchanged.',
          'Using the right hand for the motor effect. Fleming’s left-hand rule is for motors.'
        ],
        examTips: [
          'Transformer explanation chain: a.c. in primary → changing magnetic field in soft-iron core → field links secondary → alternating e.m.f. induced in secondary.',
          'For “why transmit at high voltage”: same power, higher voltage, smaller current, P = I²R so much less power lost as heat in cables.',
          'On e.m.f.–time sketches for a faster generator, show both a taller peak and more cycles in the same time.'
        ]
      }
    ],
    questions: [
      { sub: 'P4.1', q: 'Which test proves that a metal bar is a permanent magnet?', options: ['It attracts an iron nail', 'It attracts the N pole of a compass', 'It repels one end of another magnet', 'It is attracted by a magnet'], correct: 2, hint: 'An unmagnetised iron bar would pass some of these tests too.', why: 'Only a magnet can repel another magnet (like poles). An unmagnetised iron bar would also attract a nail, attract a compass pole, and be attracted by a magnet.' },
      { sub: 'P4.1', q: 'Why is soft iron, not steel, used for the core of an electromagnet?', options: ['Soft iron is a better electrical conductor, so the current in the coil is larger', 'Soft iron is magnetised easily and loses its magnetism when the current is switched off', 'Soft iron keeps its magnetism permanently, even after the current is switched off', 'Soft iron is non-magnetic, so it is not attracted to the load'], correct: 1, hint: 'An electromagnet must switch off properly.', why: 'Soft iron is a temporary magnet: easily magnetised and easily demagnetised, so the electromagnet switches off. Steel keeps its magnetism, which would stop it releasing its load.' },
      { sub: 'P4.1', q: 'What is the direction of a magnetic field at a point?', options: ['The direction of the force on a N pole placed at that point', 'The direction of the force on a S pole placed at that point', 'Always from the S pole to the N pole', 'The direction a positive charge moves'], correct: 0, hint: 'It is defined using a north pole.', why: 'By definition, the field direction is the direction of the force on a N pole, so field lines go from N to S outside a magnet. A positive charge defines electric field direction, not magnetic.', sup: true },
      { sub: 'P4.2', q: 'A polythene rod becomes negatively charged when rubbed with a cloth. What has happened?', options: ['Protons moved from the rod to the cloth', 'Electrons moved from the cloth to the rod', 'Electrons moved from the rod to the cloth', 'Protons moved from the cloth to the rod'], correct: 1, hint: 'Only one type of charged particle moves in friction charging.', why: 'Only electrons move. The rod gained electrons, so it became negative, and the cloth lost them, becoming positive. Protons stay fixed in the nuclei.' },
      { sub: 'P4.2', q: 'A charge of 90 C flows through a heater in 30 s. What is the current?', options: ['2700 A', '0.33 A', '60 A', '3.0 A'], correct: 3, hint: 'I = Q / t.', why: 'I = 90 / 30 = 3.0 A. 2700 multiplies; 0.33 divides the wrong way.', sup: true },
      { sub: 'P4.2', q: 'Which statement about current in a metal wire is correct?', options: ['Conventional current flows from + to −; electrons flow from − to +', 'Conventional current and electrons both flow from + to −', 'Positive ions flow from + to −', 'Electrons flow from + to −; conventional current from − to +'], correct: 0, hint: 'Electrons are negative, so they are attracted to the positive terminal.', why: 'Conventional current is defined from positive to negative, but the charge carriers in metals are electrons, which move from negative to positive. The positive ions in the lattice do not flow.', sup: true },
      { sub: 'P4.2', q: 'Which is the definition of potential difference?', options: ['The charge passing a point per unit time', 'The work done by a source in moving unit charge around a complete circuit', 'The work done by a unit charge passing between two points in a circuit', 'The current per unit resistance'], correct: 2, hint: 'p.d. is between two points.', why: 'P.d. is the work done by a unit charge passing between two points. The work done by a source round the whole circuit is the e.m.f.; charge per unit time is current.', sup: true },
      { sub: 'P4.2', q: 'A wire has resistance 6.0 Ω. A second wire of the same metal is twice as long and has twice the cross-sectional area. What is its resistance?', options: ['3.0 Ω', '12 Ω', '24 Ω', '6.0 Ω'], correct: 3, hint: 'Apply the two effects one after the other.', why: 'Doubling the length doubles R to 12 Ω; doubling the area halves it back to 6.0 Ω. 12 Ω only allows for the length; 3.0 Ω only for the area.', sup: true },
      { sub: 'P4.2', q: 'A 1.5 kW air conditioner runs for 8 hours. Electricity costs 12 cents per kWh. What is the cost?', options: ['144 cents', '96 cents', '18 cents', '144 000 cents'], correct: 0, hint: 'Energy in kWh = kW × hours.', why: 'Energy = 1.5 × 8 = 12 kWh; cost = 12 × 12 = 144 cents. 144 000 uses 1500 W instead of 1.5 kW; 96 cents leaves out the power (8 × 12); 18 cents forgets the hours (1.5 × 12).' },
      { sub: 'P4.2', q: 'A lamp is connected to a 12 V supply and a current of 2.0 A flows for 10 s. How much energy is transferred?', options: ['24 J', '60 J', '240 J', '2.4 J'], correct: 2, hint: 'E = I V t.', why: 'E = 2.0 × 12 × 10 = 240 J. 24 J is the power (I V) only, missing the time.' },
      { sub: 'P4.3', q: 'Two identical lamps are connected in parallel to a battery. The current from the battery is 0.60 A. What is the current in each lamp?', options: ['0.60 A', '1.2 A', '0.15 A', '0.30 A'], correct: 3, hint: 'Current splits at a junction; the lamps are identical.', why: 'The current divides equally between identical branches: 0.60 ÷ 2 = 0.30 A each, and 0.30 + 0.30 = 0.60 A goes back into the battery.', sup: true },
      { sub: 'P4.3', q: 'A 10 Ω and a 15 Ω resistor are connected in parallel. What is the combined resistance?', options: ['25 Ω', '6.0 Ω', '12.5 Ω', '0.17 Ω'], correct: 1, hint: 'R = R₁R₂ / (R₁ + R₂).', why: 'R = (10 × 15) / (10 + 15) = 150 / 25 = 6.0 Ω, less than either resistor. 25 Ω is the series value; 0.17 is 1/R before taking the reciprocal.', sup: true },
      { sub: 'P4.3', q: 'Why are the lamps in a house wired in parallel?', options: ['So that each lamp can be switched on and off independently and stays bright', 'So that the same current flows through every lamp in the house', 'So that the total resistance of the lighting circuit is larger', 'So that the supply voltage is shared equally between all of the lamps'], correct: 0, hint: 'Think about what happens if one lamp is switched off.', why: 'In parallel, each lamp gets the full supply voltage (bright), can be switched separately, and keeps working if another fails. Sharing voltage and same current describe series circuits; parallel makes the total resistance smaller, not larger.' },
      { sub: 'P4.4', q: 'A 2.8 kW kettle runs on a 230 V supply. Fuses of 3 A, 5 A and 13 A are available. Which should be fitted?', options: ['3 A', '5 A', '13 A', 'No fuse is needed'], correct: 2, hint: 'Work out I = P / V first.', why: 'I = 2800 / 230 = 12.2 A, so the next rating above is 13 A. The 3 A and 5 A fuses would blow as soon as the kettle was switched on, and every mains appliance needs a fuse.' },
      { sub: 'P4.4', q: 'The live wire inside a metal toaster touches the earthed case. What happens?', options: ['The case becomes live and stays live', 'A large current flows to earth and the fuse melts', 'The current stops because the earth wire has a high resistance', 'The toaster works normally with no change'], correct: 1, hint: 'The earth wire has a very low resistance.', why: 'The low-resistance earth path lets a large current flow, which melts the fuse and disconnects the supply, so the case is no longer live. The earth wire has low, not high, resistance.' },
      { sub: 'P4.5', q: 'A magnet is held still inside a coil connected to a sensitive meter. What does the meter show?', options: ['A steady current', 'A current that keeps reversing', 'A current that increases slowly', 'No current'], correct: 3, hint: 'Induction needs something to change.', why: 'With no movement, the magnetic field linking the coil does not change, so no e.m.f. is induced and the meter reads zero. Moving the magnet in or out would induce an e.m.f.', sup: true },
      { sub: 'P4.5', q: 'A transformer steps 230 V down to 6.0 V. The primary coil has 920 turns. How many turns are on the secondary?', options: ['24', '35 000', '4', '153'], correct: 0, hint: 'Vp / Vs = Np / Ns.', why: 'Ns = Np × Vs / Vp = 920 × 6.0 / 230 = 24 turns. 35 000 uses the ratio upside down; 153 is 920 ÷ 6.0.', sup: true },
      { sub: 'P4.5', q: 'What is the job of the split-ring commutator in a d.c. motor?', options: ['It increases the strength of the magnetic field', 'It reverses the current in the coil every half turn', 'It changes a.c. into d.c. for the supply', 'It stops the wires from heating up'], correct: 1, hint: 'Without it, the coil would rock backwards and forwards.', why: 'The commutator reverses the current in the coil every half turn, so the forces keep turning the coil the same way. It does not affect field strength or heating.', sup: true },
      { sub: 'P4.5', q: 'Electricity is transmitted at very high voltage. What is the main reason?', options: ['The cables have less resistance at high voltage, so they heat up less', 'High voltage is safer for people living near the power lines', 'The current is smaller, so less power is wasted as heat in the cables', 'Transformers only work at high voltage, so it cannot be avoided'], correct: 2, hint: 'Power loss in cables = I²R.', why: 'For the same power, higher voltage means smaller current, and since loss = I²R, the wasted power drops greatly. The cable resistance does not change, and high voltage is more dangerous, not safer.', sup: true },
      { sub: 'P4.1', q: 'Two north poles of magnets are brought close together. What happens?', options: ['They attract', 'They repel', 'Nothing happens', 'They become unmagnetised'], correct: 1, hint: 'Like poles…', why: 'Like poles repel and unlike poles attract.' },
      { sub: 'P4.1', q: 'Which material is magnetic?', options: ['Copper', 'Aluminium', 'Iron', 'Plastic'], correct: 2, hint: 'It is attracted to a magnet.', why: 'Iron (and steel, nickel and cobalt) are magnetic materials. Copper, aluminium and plastic are not attracted to magnets.' },
      { sub: 'P4.2', q: 'A current of 0.50 A flows through a resistor when the p.d. across it is 6.0 V. What is its resistance?', options: ['3.0 Ω', '0.083 Ω', '6.5 Ω', '12 Ω'], correct: 3, hint: 'R = V ÷ I.', why: 'R = 6.0 ÷ 0.50 = 12 Ω.' },
      { sub: 'P4.2', q: 'A 60 W lamp is used on a 230 V supply. What current flows?', options: ['0.26 A', '3.8 A', '170 A', '13 800 A'], correct: 0, hint: 'I = P ÷ V.', why: 'P = IV, so I = 60 ÷ 230 = 0.26 A.' },
      { sub: 'P4.3', q: 'Three resistors of 2 Ω, 3 Ω and 5 Ω are connected in series. What is the combined resistance?', options: ['0.97 Ω', '5 Ω', '10 Ω', '30 Ω'], correct: 2, hint: 'In series, add them.', why: 'In series, R = 2 + 3 + 5 = 10 Ω.' },
      { sub: 'P4.4', q: 'What does a fuse do when the current is too large?', options: ['It increases the voltage', 'It earths the appliance', 'It melts and breaks the circuit', 'It stores the extra charge'], correct: 2, hint: 'It contains a thin wire.', why: 'The thin wire in a fuse heats up and melts when the current exceeds its rating, breaking the circuit and protecting the cable from overheating.' },
      { sub: 'P4.5', q: 'Which change would increase the e.m.f. induced when a magnet is pushed into a coil?', options: ['Pushing the magnet in more slowly', 'Using a coil with more turns', 'Using a weaker magnet', 'Holding the magnet still inside the coil'], correct: 1, hint: 'Faster change, more turns, stronger field.', why: 'More turns, a stronger magnet or moving it faster all increase the induced e.m.f. A stationary magnet induces no e.m.f.', sup: true },
      { sub: 'P4.5', q: 'A transformer has 200 turns on the primary coil and 1000 turns on the secondary. The input is 12 V a.c. What is the output voltage?', options: ['2.4 V', '12 V', '60 V', '240 V'], correct: 2, hint: 'Vs = Vp × Ns ÷ Np.', why: 'Vs = 12 × 1000 ÷ 200 = 60 V. It is a step-up transformer.', sup: true },
      { sub: 'P4.1', q: 'An iron nail touches the N pole of a strong magnet. What happens to the end of the nail that touches the magnet?', options: ['Nothing, because iron is not magnetic', 'It becomes an S pole by induced magnetism', 'It becomes positively charged', 'It becomes an N pole by induced magnetism'], correct: 1, hint: 'The nail is attracted. Which poles attract?', why: 'The magnet induces an opposite pole in the nearest end of the nail, so the nail is attracted.', sup: true },
      { sub: 'P4.1', q: 'A student has three bars. Bar X attracts bar Y at both ends. Bar X repels one end of bar Z. Which bars are certainly magnets?', options: ['X only', 'X and Y', 'X and Z', 'Y and Z'], correct: 2, hint: 'Only one of attraction and repulsion proves that both are magnets.', why: 'Repulsion happens only between two magnets, so X and Z are both magnets. Y is attracted at both ends, so it is an unmagnetised magnetic material.' },
      { sub: 'P4.3', q: 'A 6.0 Ω resistor and a 12 Ω resistor are connected in series to a 9.0 V battery. What is the current?', options: ['0.50 A', '0.75 A', '1.5 A', '2.0 A'], correct: 0, hint: 'Find the combined resistance first.', why: 'Total resistance = 6.0 + 12 = 18 Ω. I = V ÷ R = 9.0 ÷ 18 = 0.50 A.' },
      { sub: 'P4.3', q: 'The current from a battery is 1.2 A. It splits between two branches. The current in one branch is 0.45 A. What is the current in the other branch?', options: ['0.45 A', '0.60 A', '0.75 A', '1.65 A'], correct: 2, hint: 'What goes into a junction must come out.', why: 'The sum of the currents entering a junction equals the sum leaving it: 1.2 − 0.45 = 0.75 A.', sup: true },
      { sub: 'P4.3', q: 'Two lamps are in series with a 12 V battery. The voltage across the first lamp is 7.5 V. What is the voltage across the second lamp?', options: ['4.5 V', '7.5 V', '12 V', '19.5 V'], correct: 0, hint: 'The battery voltage is shared.', why: 'In a series circuit the voltage of the source is shared between the components: 12 − 7.5 = 4.5 V.', sup: true },
      { sub: 'P4.3', q: 'One lamp in a series circuit breaks. What happens to the other lamps?', options: ['They all go out', 'They stay the same', 'They all get brighter', 'Only the lamp next to it goes out'], correct: 0, hint: 'Is there still a complete path for the current?', why: 'A series circuit has only one path. The broken lamp leaves a gap, so there is no current anywhere in the circuit.' },
      { sub: 'P4.3', q: 'A 20 Ω resistor and a 30 Ω resistor are connected in parallel. Without working it out, which value could be the combined resistance?', options: ['12 Ω', '25 Ω', '30 Ω', '50 Ω'], correct: 0, hint: 'Compare it with the smaller resistor.', why: 'The combined resistance of two resistors in parallel is less than either resistor by itself, so it must be less than 20 Ω.' },
      { sub: 'P4.4', q: 'A lamp has a current of 0.26 A. Fuses of 1 A, 5 A and 13 A are available. Which is best?', options: ['5 A', '13 A', 'No fuse is needed', '1 A'], correct: 3, hint: 'Choose the one just above the normal current.', why: 'The fuse rating should be a little higher than the normal current. A 5 A or 13 A fuse would let a dangerous current flow before it melted.' },
      { sub: 'P4.4', q: 'Why is a hairdryer dangerous to use with wet hands?', options: ['Water melts the fuse', 'Water lets a current pass through the person more easily', 'Water turns a.c. into d.c.', 'Water makes the hairdryer use more power'], correct: 1, hint: 'Damp conditions are one of the hazards of mains electricity.', why: 'Water that is not pure conducts electricity and lowers the resistance of the skin, so a dangerous current could pass through the body.' },
      { sub: 'P4.4', q: 'What is an advantage of a trip switch compared with a fuse?', options: ['It makes the appliance use less energy', 'It never switches off', 'It can be reset and used again', 'It works without a current'], correct: 2, hint: 'What must you do after a fuse has melted?', why: 'A trip switch opens quickly when the current is too large and can be reset. A fuse melts and must be replaced.' },
      { sub: 'P4.4', q: 'A radio has a plastic case and no earth wire. Why is this safe?', options: ['The case is an insulator, so it cannot become live', 'The fuse is inside the case', 'The plastic conducts the current to the ground', 'The radio uses no current'], correct: 0, hint: 'This is called double insulation.', why: 'A plastic case does not conduct. Even if a live wire comes loose inside, a person who touches the case does not get a shock.' },
      { sub: 'P4.5', q: 'A transformer has 500 turns on the primary coil and 25 turns on the secondary coil. The primary voltage is 240 V. What is the secondary voltage?', options: ['0.083 V', '12 V', '20 V', '4800 V'], correct: 1, hint: 'Vp ÷ Vs = Np ÷ Ns', why: 'Vs = Vp × Ns ÷ Np = 240 × 25 ÷ 500 = 12 V. There are fewer turns on the secondary, so it is a step-down transformer.', sup: true },
      { sub: 'P4.5', q: 'Why does a transformer not work with direct current?', options: ['Direct current makes the turns ratio equal to one', 'Direct current cannot flow in a coil', 'Direct current melts the iron core', 'A steady current gives a magnetic field that does not change, so no e.m.f. is induced'], correct: 3, hint: 'What must the magnetic field in the core do?', why: 'An e.m.f. is induced in the secondary coil only when the magnetic field through it changes. Alternating current makes a field that changes all the time.', sup: true },
      { sub: 'P4.5', q: 'What is the shape of the magnetic field around a long straight wire that carries a current?', options: ['Straight lines along the wire', 'Circles around the wire', 'Straight lines out from the wire like spokes', 'The same shape as the field of a bar magnet'], correct: 1, hint: 'Use the right-hand grip rule.', why: 'The field lines are circles with the wire at the centre. The field of a solenoid has the same shape as that of a bar magnet.', sup: true },
      { sub: 'P4.5', q: 'A wire in a magnetic field feels an upward force when a current flows. The current and the magnetic field are both reversed. What is the direction of the force now?', options: ['Downwards', 'There is no force', 'Upwards', 'Along the wire'], correct: 2, hint: 'What does each reversal do on its own?', why: 'Reversing the current reverses the force. Reversing the field reverses it again. After both changes the force is in its first direction.', sup: true }
    ],
    written: [
      { sub: 'P4.2', q: 'A student wants to find the resistance of a length of wire.\n(a) Draw or describe the circuit she should use, including where the meters are connected.\n(b) She records a p.d. of 3.6 V and a current of 0.45 A. Calculate the resistance.\n(c) She now uses a wire of the same metal that is half the length and has twice the cross-sectional area. Predict its resistance.', marks: 6, markScheme: ['(a) wire in series with a cell/power supply and an ammeter (B1)', 'voltmeter connected in parallel across the wire (B1)', '(b) R = V / I = 3.6 / 0.45 (C1)', 'R = 8.0 Ω (A1)', '(c) half the length halves R; double the area halves R again (C1)', 'R = 2.0 Ω (A1) [ecf from (b)]'], sup: true },
      { sub: 'P4.2', q: 'A family uses a 2.2 kW electric shower for 30 minutes every day. The mains voltage is 230 V. Electricity costs 15 cents per kWh.\n(a) Calculate the current in the shower.\n(b) Calculate the cost of using the shower for one week.', marks: 5, markScheme: ['(a) I = P / V = 2200 / 230 (C1)', 'I = 9.6 A (A1)', '(b) energy per day = 2.2 × 0.5 = 1.1 kWh (C1)', 'energy per week = 7 × 1.1 = 7.7 kWh (C1)', 'cost = 7.7 × 15 = 115.5 cents ≈ 116 cents (A1)'] },
      { sub: 'P4.3', q: 'A 12 V battery is connected to a 4.0 Ω resistor R₁. Two resistors, R₂ = 6.0 Ω and R₃ = 12 Ω, connected in parallel with each other, are then joined in series with R₁.\n(a) Calculate the combined resistance of R₂ and R₃.\n(b) Calculate the current from the battery.\n(c) Calculate the p.d. across R₁ and the current in R₃.', marks: 6, markScheme: ['(a) R = (6.0 × 12) / (6.0 + 12) = 72 / 18 (C1)', '= 4.0 Ω (A1)', '(b) total R = 4.0 + 4.0 = 8.0 Ω; I = 12 / 8.0 = 1.5 A (A1)', '(c) p.d. across R₁ = 1.5 × 4.0 = 6.0 V (B1)', 'p.d. across parallel part = 12 − 6.0 = 6.0 V (C1)', 'current in R₃ = 6.0 / 12 = 0.50 A (A1)'], sup: true },
      { sub: 'P4.4', q: 'A washing machine has a metal case connected to the earth wire, and a fuse in the plug.\nExplain how the earth wire and the fuse together protect a user if the live wire comes loose and touches the case.', marks: 4, markScheme: ['The case would become live / the user would get an electric shock if they touched it', 'The earth wire provides a low-resistance path to earth', 'A large current flows (through the live wire and earth wire)', 'The fuse wire heats up and melts / the fuse blows, breaking the circuit', 'The case is no longer live / the supply is disconnected'] },
      { sub: 'P4.5', q: 'Describe how a simple a.c. generator produces an alternating e.m.f. Include the role of slip rings and brushes, and state two ways of increasing the peak e.m.f.', marks: 6, markScheme: ['A coil rotates in a magnetic field (between the poles of a magnet)', 'The sides of the coil cut the magnetic field lines, inducing an e.m.f.', 'The direction of the e.m.f. reverses every half turn (as each side moves up then down through the field), so it is alternating', 'Slip rings rotate with the coil and are connected to its ends', 'Brushes press on the slip rings to connect the coil to the external circuit without the wires twisting', 'Increase peak e.m.f.: turn the coil faster / use a stronger magnet / more turns on the coil (any two)'], sup: true },
      { sub: 'P4.5', q: 'A power station produces 50 MW. It is transmitted along cables of total resistance 8.0 Ω.\n(a) Calculate the current in the cables when the transmission voltage is 400 kV.\n(b) Calculate the power lost in the cables.\n(c) Explain why the power loss would be much greater if the electricity were transmitted at 25 kV.', marks: 5, markScheme: ['(a) I = P / V = 50 000 000 / 400 000 (C1)', 'I = 125 A (A1)', '(b) P = I² R = 125² × 8.0 = 125 000 W (125 kW) (A1)', '(c) at lower voltage the current must be larger for the same power (16 times larger, 2000 A) (B1)', 'power loss depends on I², so loss is 256 times greater (32 MW) (B1)'], sup: true },
      { sub: 'P4.3', q: 'Two lamps are connected in parallel to a 6.0 V battery. The current in lamp A is 0.30 A and in lamp B 0.20 A. (a) State the p.d. across each lamp. (b) Calculate the current from the battery. (c) Calculate the resistance of lamp A.', marks: 4, markScheme: ['(a) 6.0 V across each lamp', '(b) 0.30 + 0.20 = 0.50 A', '(c) R = V ÷ I = 6.0 ÷ 0.30', '= 20 Ω'], model: '(a) The p.d. across each lamp is 6.0 V. (b) 0.30 + 0.20 = 0.50 A. (c) R = V ÷ I = 6.0 ÷ 0.30 = 20 Ω.', sup: true },
      { sub: 'P4.4', q: 'Explain why an appliance with a metal case must be earthed, and how the earth wire and fuse work together to make it safe.', marks: 4, markScheme: ['If the live wire touches the metal case, the case becomes live / a person touching it could get a shock', 'The earth wire gives a low-resistance path to earth', 'A large current flows (through the earth wire)', 'The fuse melts / circuit breaks, disconnecting the live supply'] },
      { sub: 'P4.1', q: 'You have three metal bars that look the same. One is a magnet, one is unmagnetised iron and one is copper.\nDescribe how you could identify each bar using only another bar magnet with its poles marked.', marks: 4, markScheme: ['Bring each pole of the marked magnet to each bar / test both ends', 'The magnet is the bar that is repelled at one end', 'The iron is attracted by both poles / at both ends', 'The copper is not attracted (or repelled) / no effect'], model: 'Bring each pole of the marked magnet close to both ends of each bar. The bar that is repelled by one of the poles is the magnet. The iron is attracted by both poles. The copper is not attracted at all, because it is not magnetic.' },
      { sub: 'P4.1', q: 'An electromagnet is used in a scrapyard to lift old cars.\n(a) State one difference between an electromagnet and a permanent magnet.\n(b) Explain why the core is made of soft iron and not steel.\n(c) Suggest why the electromagnet would not lift an aluminium drinks can.\n(d) Name a metal, other than iron and steel, that is attracted to a magnet.', marks: 5, markScheme: ['(a) An electromagnet can be switched on and off / can be turned off / works only when there is a current / its strength can be changed', '(b) Soft iron loses its magnetism easily / is a temporary magnet', 'so the car drops when the current is switched off / the car is released / steel would stay magnetised', '(c) Aluminium is not a magnetic material', '(d) Nickel / cobalt'], model: 'An electromagnet can be switched on and off, but a permanent magnet is always magnetic. Soft iron loses its magnetism easily, so the car is dropped when the current is switched off. Steel would stay magnetised. Aluminium is a non-magnetic material, so the can is not attracted. Nickel is attracted to a magnet.' },
      { sub: 'P4.2', q: 'A phone charger is connected to a 5.0 V supply. The current in the cable is 2.0 A. The phone takes 1.5 hours to charge.\n(a) Calculate the power of the charger.\n(b) Calculate the energy transferred to the phone, in joules.\n(c) Calculate the energy in kWh.', marks: 5, markScheme: ['(a) P = IV = 2.0 × 5.0 = 10 W', '(b) Time = 1.5 × 3600 = 5400 s', 'E = P × t = 10 × 5400 = 54 000 J', '(c) Power = 0.010 kW (or uses 1 kWh = 3 600 000 J)', 'E = 0.010 × 1.5 = 0.015 kWh / 54 000 ÷ 3 600 000 = 0.015 kWh'], model: 'P = IV = 2.0 × 5.0 = 10 W. The time is 1.5 × 3600 = 5400 s, so the energy is E = Pt = 10 × 5400 = 54 000 J. In kilowatts the power is 0.010 kW, so the energy is 0.010 × 1.5 = 0.015 kWh.' },
      { sub: 'P4.2', q: 'A student measures the current in a resistor at different voltages.\n(a) Calculate the resistance of the resistor at 2.0 V and at 6.0 V.\n(b) Describe the shape of the current–voltage graph for this resistor, and state what this shows about its resistance.\n(c) Predict the current when the voltage is 10 V.', marks: 5, markScheme: ['(a) 2.0 ÷ 0.10 = 20 Ω at 2.0 V', '6.0 ÷ 0.30 = 20 Ω at 6.0 V', '(b) A straight line through the origin', 'Resistance is constant / current is directly proportional to voltage', '(c) 10 ÷ 20 = 0.50 A'], model: 'At 2.0 V, R = V ÷ I = 2.0 ÷ 0.10 = 20 Ω. At 6.0 V, R = 6.0 ÷ 0.30 = 20 Ω. The graph is a straight line through the origin, which shows that the resistance is constant. At 10 V the current is 10 ÷ 20 = 0.50 A.', table: { head: ['Voltage / V', 'Current / A'], rows: [['0', '0'], ['2.0', '0.10'], ['4.0', '0.20'], ['6.0', '0.30'], ['8.0', '0.40']] }, sup: true },
      { sub: 'P4.3', q: 'A set of 20 identical lamps for a party is connected in series to a 240 V supply. The current is 0.50 A.\n(a) Calculate the voltage across each lamp.\n(b) Calculate the resistance of one lamp.\n(c) Give one disadvantage of connecting the lamps in series, and state how they should be connected instead.', marks: 4, markScheme: ['(a) 240 ÷ 20 = 12 V', '(b) R = V ÷ I = 12 ÷ 0.50 = 24 Ω', '(c) If one lamp breaks they all go out / they cannot be switched separately / they are dimmer', 'Connect them in parallel'], model: 'The voltage is shared equally, so each lamp has 240 ÷ 20 = 12 V. The resistance is R = V ÷ I = 12 ÷ 0.50 = 24 Ω. In series, if one lamp breaks they all go out. They should be connected in parallel.', sup: true },
      { sub: 'P4.4', q: 'An extension lead has a 13 A fuse. It is connected to the 230 V mains. A 2300 W heater and a 1150 W iron are both plugged into it.\n(a) Calculate the current in the heater and the current in the iron.\n(b) Explain what happens when both are switched on.\n(c) State what might happen to the cable if there were no fuse.', marks: 5, markScheme: ['(a) Heater: 2300 ÷ 230 = 10 A', 'Iron: 1150 ÷ 230 = 5.0 A', '(b) Total current = 15 A, which is greater than 13 A', 'so the fuse melts / blows and breaks the circuit', '(c) The cable overheats / gets too hot / the insulation melts / causes a fire'], model: 'The current in the heater is 2300 ÷ 230 = 10 A and in the iron it is 1150 ÷ 230 = 5.0 A. The total current is 15 A, which is greater than 13 A, so the fuse melts and breaks the circuit. Without a fuse the cable would overheat and could cause a fire.' },
      { sub: 'P4.5', q: 'A transformer in a phone charger changes 230 V to 5.0 V. The primary coil has 1380 turns.\n(a) Calculate the number of turns on the secondary coil.\n(b) The current in the secondary coil is 1.84 A. The transformer is 100% efficient. Calculate the current in the primary coil.\n(c) State the material of the core, and explain why a transformer works only with alternating current.', marks: 6, markScheme: ['(a) Ns = Np × Vs ÷ Vp = 1380 × 5.0 ÷ 230', '= 30 turns', '(b) IpVp = IsVs, so Ip = 1.84 × 5.0 ÷ 230 = 0.040 A', '(c) Soft iron', 'a.c. produces a changing magnetic field (in the core)', 'which induces an e.m.f. in the secondary coil'], model: 'Ns = Np × Vs ÷ Vp = 1380 × 5.0 ÷ 230 = 30 turns. Since IpVp = IsVs, Ip = 1.84 × 5.0 ÷ 230 = 0.040 A. The core is made of soft iron. An alternating current produces a changing magnetic field in the core, and this changing field induces an e.m.f. in the secondary coil.', sup: true }
    ]
  },
  {
    id: 'P5', strand: 'phys', emoji: '☢️',
    title: 'Nuclear physics',
    subtitle: 'The nucleus, isotopes, background radiation, alpha, beta and gamma, decay equations, half-life and safety',
    summary: 'Atoms have a tiny nucleus made of protons and neutrons. Some nuclei are unstable and give out ionising radiation as they decay. This topic covers what is inside the nucleus, the three types of radiation and how they behave, how quickly radioactive materials decay, and how we use radiation safely.',
    subtopics: [
      {
        id: 'P5.1', title: 'The nucleus',
        objectives: [
          'Describe the composition of the nucleus in terms of protons and neutrons',
          'State the relative charges of protons, neutrons and electrons as +1, 0 and −1 respectively',
          'Define the terms proton number (atomic number) Z and nucleon number (mass number) A and be able to calculate the number of neutrons in a nucleus',
          'Use the nuclide notation ᴬ_Z X',
          'State that an element may have more than one isotope and know that some isotopes are radioactive'
        ],
        supplement: [
          'Know the relationship between the proton number and the relative charge on a nucleus',
          'Describe the processes of nuclear fission and nuclear fusion as the splitting and joining of nuclei'
        ],
        notes: [
          {
            h: 'Inside the atom',
            body: 'An atom has a tiny, dense, positively charged **nucleus** at its centre, with **electrons** moving around it. The nucleus is made of **protons** and **neutrons**, together called **nucleons**.',
            table: {
              head: ['Particle', 'Where', 'Relative charge'],
              rows: [
                ['proton', 'nucleus', '+1'],
                ['neutron', 'nucleus', '0'],
                ['electron', 'outside the nucleus', '−1']
              ]
            }
          },
          {
            h: 'Proton number, nucleon number and nuclide notation',
            body: '- **Proton number (atomic number) Z:** the number of protons in the nucleus. It decides which element the atom is.\n- **Nucleon number (mass number) A:** the total number of protons **and** neutrons in the nucleus.\n- **Number of neutrons = A − Z.**\n\n**Nuclide notation** writes the nucleon number at the top left and the proton number at the bottom left of the chemical symbol: ᴬ_Z X. For example, ²³⁵₉₂U has 92 protons and 235 − 92 = **143 neutrons**.\n\nIn a neutral atom, the number of electrons equals the number of protons.'
          },
          {
            h: 'Isotopes',
            body: '**Isotopes** are atoms of the **same element** (same number of protons) with **different numbers of neutrons**, so they have different nucleon numbers.\n\nExample: carbon-12 (¹²₆C, 6 neutrons) and carbon-14 (¹⁴₆C, 8 neutrons). Both are carbon because both have 6 protons.\n\nSome isotopes are **stable**; others have unstable nuclei and are **radioactive** (e.g. carbon-14). An element can have several isotopes.'
          },
          {
            h: 'Charge on a nucleus; fission and fusion',
            body: 'Each proton has a relative charge of +1 and neutrons have none, so the **relative charge on a nucleus equals its proton number Z**. A nucleus of ¹⁶₈O has a relative charge of +8.\n\n**Nuclear fission** is the **splitting** of a large, heavy nucleus (e.g. uranium-235) into two smaller nuclei, releasing energy (and a few neutrons). It happens in **nuclear reactors**.\n\n**Nuclear fusion** is the **joining** of two light nuclei (e.g. hydrogen) to form a heavier nucleus, releasing energy. It happens in **stars**, including the Sun.',
            sup: true
          }
        ],
        keyTerms: [
          ['Proton number (Z)', 'The number of protons in a nucleus.'],
          ['Nucleon number (A)', 'The total number of protons and neutrons in a nucleus.'],
          ['Isotopes', 'Atoms of the same element with the same number of protons but different numbers of neutrons.'],
          ['Nuclear fission', 'The splitting of a heavy nucleus into two smaller nuclei, releasing energy.'],
          ['Nuclear fusion', 'The joining of two light nuclei to form a heavier nucleus, releasing energy.'],
          ['Nucleon', 'A particle in the nucleus: a proton or a neutron.']
        ],
        worked: [
          {
            q: 'How many protons, neutrons and electrons are in a neutral atom of ⁵⁹₂₇Co?',
            steps: [
              'Protons = Z = 27.',
              'Neutrons = A − Z = 59 − 27 = 32.',
              'Neutral atom: electrons = protons = 27.'
            ],
            answer: '27 protons, 32 neutrons, 27 electrons'
          },
          {
            q: 'Chlorine has isotopes ³⁵₁₇Cl and ³⁷₁₇Cl. State what is the same and what is different about their nuclei.',
            steps: [
              'Both have Z = 17, so both have 17 protons.',
              '³⁵Cl has 35 − 17 = 18 neutrons; ³⁷Cl has 37 − 17 = 20 neutrons.'
            ],
            answer: 'Same number of protons (17); different numbers of neutrons (18 and 20).'
          }
        ],
        mistakes: [
          'Saying isotopes have different numbers of protons. Then they would be different elements.',
          'Taking the nucleon number as the number of neutrons. Subtract the proton number.',
          'Mixing up fission (splitting) and fusion (joining).'
        ],
        examTips: [
          'Definition of isotopes for full marks: “same number of protons, different number of neutrons” (both parts needed).',
          'Fission happens in nuclear power stations; fusion happens in the Sun and other stars.'
        ]
      },
      {
        id: 'P5.2', title: 'Radioactivity',
        objectives: [
          'Know what is meant by ionising nuclear radiation and background radiation',
          'Know the sources that make a significant contribution to background radiation: radon gas (in the air), rocks and buildings, food and drink, cosmic rays',
          'Know that ionising nuclear radiation can be measured using a detector connected to a counter',
          'Use count rate measured in counts/s or counts/minute',
          'Identify alpha (α), beta (β) and gamma (γ) emissions by recalling their nature, their relative ionising effects and their relative penetrating abilities',
          'Know that radioactive decay is a change in an unstable nucleus that can result in the emission of α-particles or β-particles and/or γ-radiation, and that these changes are spontaneous and random',
          'Know that during α-decay or β-decay the nucleus changes to that of a different element',
          'Know the change in the nucleus during β-emission: neutron → proton + electron',
          'Define the half-life of a particular isotope as the time taken for half the nuclei of that isotope in any sample to decay; recall and use this definition in simple calculations, which might involve information in tables or decay curves',
          'Know the applications of radioactivity: household fire (smoke) alarms, irradiating food to kill bacteria, sterilisation of equipment using gamma rays, measuring and controlling thicknesses of materials, diagnosis and treatment of cancer using gamma rays',
          'State the effects of ionising nuclear radiation on living things, including cell death, mutations and cancer',
          'Describe how radioactive materials are moved, used and stored in a safe way in terms of time, distance and shielding'
        ],
        supplement: [
          'Use decay equations, using nuclide notation, to show the emission of α-particles, β-particles and γ-radiation'
        ],
        notes: [
          {
            h: 'P5.2.1 Ionising radiation and background radiation',
            body: '**Ionising nuclear radiation** is radiation given out by unstable nuclei that has enough energy to knock electrons out of atoms, turning them into **ions**. This is what makes it harmful to living cells.\n\n**Background radiation** is the low level of ionising radiation that is **always around us**. Main sources:\n\n- **radon gas** in the air (seeps out of the ground);\n- **rocks and buildings** (e.g. granite);\n- **food and drink** (all living things contain some radioactive isotopes, such as potassium-40 and carbon-14);\n- **cosmic rays** from space.\n\nRadiation is measured with a **detector** (such as a Geiger–Müller tube) connected to a **counter**. The **count rate** is the number of counts per second (counts/s) or per minute (counts/min). In an experiment, measure the background count rate first (with no source) so you know how much of the reading is from the source.'
          },
          {
            h: 'P5.2.2 Alpha, beta and gamma',
            body: 'The three types of nuclear emission compared:',
            table: {
              head: ['', 'Alpha (α)', 'Beta (β)', 'Gamma (γ)'],
              rows: [
                ['Nature', 'helium nucleus: 2 protons + 2 neutrons', 'fast-moving electron from the nucleus', 'electromagnetic wave'],
                ['Charge', '+2', '−1', '0'],
                ['Ionising effect', 'strongly ionising', 'moderately ionising', 'weakly ionising'],
                ['Penetration', 'least: stopped by a sheet of paper or a few cm of air', 'medium: stopped by a few mm of aluminium', 'most: reduced by thick lead or very thick concrete'],
              ]
            }
          },
          {
            h: 'Ionising versus penetrating',
            body: 'The more strongly a radiation ionises, the **less penetrating** it is. Alpha particles are large and highly charged, so they collide with and ionise lots of atoms very quickly. They lose all their energy within a few centimetres of air. Gamma rays rarely interact with atoms, so they travel a long way and pass through most materials.\n\n**Identifying radiation from absorption data:** if paper stops most of the count, the source emits alpha. If the count drops sharply with a few mm of aluminium, it is beta. If a large count remains through aluminium and is only reduced by lead, gamma is present.'
          },
          {
            h: 'P5.2.3 Radioactive decay',
            body: '**Radioactive decay** is a change in an **unstable nucleus** that results in the emission of α-particles or β-particles and/or γ-radiation. Decay is:\n\n- **spontaneous:** it is not affected by temperature, pressure or chemical reactions;\n- **random:** you cannot predict which nucleus will decay next or when.\n\nIn **α-decay** or **β-decay** the number of protons changes, so the nucleus becomes a **different element**.\n\nIn **β-decay**, a **neutron** in the nucleus changes into a **proton** and an **electron**: `neutron → proton + electron`. The electron is shot out as the β-particle; the proton stays, so Z goes up by 1.\n\nGamma emission does not change the element; the nucleus just loses energy.'
          },
          {
            h: 'Decay equations',
            body: 'In every decay equation, the **top numbers (A) balance** and the **bottom numbers (Z) balance**.\n\n- **α-particle:** ⁴₂α (or ⁴₂He). A goes down by 4, Z goes down by 2.\n  ²²⁶₈₈Ra → ²²²₈₆Rn + ⁴₂α\n- **β-particle:** ⁰₋₁β (or ⁰₋₁e). A stays the same, Z goes up by 1.\n  ¹⁴₆C → ¹⁴₇N + ⁰₋₁β\n- **γ-radiation:** ⁰₀γ. A and Z do not change.\n  ⁶⁰₂₇Co* → ⁶⁰₂₇Co + ⁰₀γ\n\nCheck: 226 = 222 + 4 and 88 = 86 + 2 ✓; 14 = 14 + 0 and 6 = 7 + (−1) ✓.',
            sup: true
          },
          {
            h: 'P5.2.4 Half-life',
            body: 'The **half-life** of an isotope is the **time taken for half the nuclei of that isotope in any sample to decay**. After one half-life, the number of undecayed nuclei, the activity and the count rate (ignoring background) all halve.\n\nAfter n half-lives, the fraction left is `(½)ⁿ`: ½, ¼, ⅛, ¹⁄₁₆…\n\n**From a decay curve:** read the starting count rate, find half of it on the y-axis, go across to the curve and down to the time axis. That time is the half-life. Check by halving again: the next halving should take the same time.\n\nHalf-lives range from fractions of a second to billions of years.'
          },
          {
            h: 'P5.2.5 Uses, dangers and safety',
            body: '**Uses:**\n\n- **Smoke alarms:** an alpha source ionises air in a small gap so a tiny current flows. Smoke absorbs the alpha particles, the current falls and the alarm sounds. Alpha is used because it is easily absorbed by smoke and cannot get out of the alarm.\n- **Irradiating food** with gamma rays kills bacteria so food keeps longer (the food does **not** become radioactive).\n- **Sterilising medical equipment** with gamma rays, which pass through the sealed packaging.\n- **Measuring and controlling thickness** of paper, plastic or metal sheet: a source on one side and a detector on the other. If the count rate falls, the sheet is too thick. **Beta** is used for paper (alpha would be stopped completely; gamma would pass through almost unchanged); **gamma** for thick metal sheet.\n- **Diagnosis and treatment of cancer** with gamma rays: tracers to detect tumours; focused beams to kill cancer cells.\n\n**Effects on living things:** ionising radiation can cause **cell death**, **mutations** (changes to DNA) and **cancer**.\n\n**Safety: time, distance, shielding**\n\n- **Time:** keep exposure time as **short** as possible.\n- **Distance:** keep as **far** from the source as possible; handle sources with long **tongs**, never with hands; point them away from people.\n- **Shielding:** store sources in **lead-lined boxes**; use lead aprons or screens; move sources in shielded containers.'
          }
        ],
        keyTerms: [
          ['Background radiation', 'Ionising radiation that is always present in the environment from natural and artificial sources.'],
          ['Ionising radiation', 'Radiation with enough energy to remove electrons from atoms, forming ions.'],
          ['Count rate', 'The number of counts recorded by a detector per second or per minute.'],
          ['Alpha particle', 'A helium nucleus (2 protons and 2 neutrons) emitted from an unstable nucleus.'],
          ['Beta particle', 'A fast-moving electron emitted from a nucleus when a neutron changes into a proton.'],
          ['Gamma radiation', 'High-frequency electromagnetic radiation emitted from an unstable nucleus.'],
          ['Half-life', 'The time taken for half the nuclei of a particular isotope in any sample to decay.'],
          ['Random (decay)', 'It is impossible to predict which nucleus will decay next or exactly when.']
        ],
        worked: [
          {
            q: 'A sample contains 80 g of an isotope with a half-life of 6.0 hours. What mass of the isotope is left after 24 hours?',
            steps: [
              'Number of half-lives = 24 / 6.0 = 4.',
              '80 → 40 → 20 → 10 → 5 g.',
              'Or: 80 × (½)⁴ = 80 / 16 = 5.0 g.'
            ],
            answer: '5.0 g'
          },
          {
            q: 'The count rate from a source (background already subtracted) falls from 640 counts/min to 40 counts/min in 32 minutes. Find the half-life.',
            steps: [
              '640 → 320 → 160 → 80 → 40: that is 4 halvings.',
              '4 half-lives take 32 minutes.',
              'Half-life = 32 / 4 = 8.0 minutes.'
            ],
            answer: '8.0 minutes'
          },
          {
            sup: true, q: 'Polonium-210 (²¹⁰₈₄Po) decays by alpha emission to lead (Pb). Write the decay equation.',
            steps: [
              'Alpha particle: ⁴₂α.',
              'Nucleon number: 210 − 4 = 206.',
              'Proton number: 84 − 2 = 82.',
              '²¹⁰₈₄Po → ²⁰⁶₈₂Pb + ⁴₂α.'
            ],
            answer: '²¹⁰₈₄Po → ²⁰⁶₈₂Pb + ⁴₂α'
          },
          {
            sup: true, q: 'Strontium-90 (⁹⁰₃₈Sr) decays by beta emission to yttrium (Y). Write the decay equation.',
            steps: [
              'Beta particle: ⁰₋₁β. A neutron becomes a proton.',
              'Nucleon number unchanged: 90.',
              'Proton number: 38 + 1 = 39.',
              '⁹⁰₃₈Sr → ⁹⁰₃₉Y + ⁰₋₁β.'
            ],
            answer: '⁹⁰₃₈Sr → ⁹⁰₃₉Y + ⁰₋₁β'
          },
          { q: 'A hospital has 96 mg of a radioactive isotope with a half-life of 6.0 hours. Calculate (a) the mass of the isotope left after 24 hours and (b) the total time until only 3.0 mg is left.', steps: ['(a) Number of half-lives = 24 ÷ 6.0 = 4.', 'Halve the mass 4 times: 96 → 48 → 24 → 12 → 6.0 mg.', '(b) One more half-life takes 6.0 mg to 3.0 mg, so that is 5 half-lives in total.', 'Time = 5 × 6.0 = 30 hours.'], answer: '(a) 6.0 mg, (b) 30 hours' }
        ],
        mistakes: [
          'Saying gamma is the most ionising. Alpha is the most ionising; gamma is the most penetrating.',
          'Saying beta particles are electrons from the atom’s shells. They come from the nucleus, made when a neutron turns into a proton.',
          'Saying irradiated food becomes radioactive. It does not.',
          'In beta decay, decreasing Z by 1. Z increases by 1 because a neutron becomes a proton.',
          'Saying half-life is “half the time for the sample to decay”. It is the time for half the nuclei to decay.'
        ],
        examTips: [
          'Safety answers: use the three words time, distance, shielding, each with a practical example (tongs, lead-lined box, short exposure).',
          'For thickness gauges, explain the choice of radiation: it must be partly absorbed by the material, so the count rate changes measurably with thickness.',
          'In half-life calculations, draw the halving chain; it makes the method mark obvious.'
        ]
      }
    ],
    questions: [
      { sub: 'P5.1', q: 'How many neutrons are in a nucleus of ²³⁸₉₂U?', options: ['92', '238', '146', '330'], correct: 2, hint: 'Neutrons = nucleon number − proton number.', why: '238 − 92 = 146 neutrons. 92 is the number of protons; 238 is the total number of nucleons; 330 adds them.' },
      { sub: 'P5.1', q: 'Which pair of nuclei are isotopes of the same element?', options: ['¹⁴₆C and ¹⁴₇N', '¹²₆C and ¹⁴₆C', '⁴⁰₁₈Ar and ⁴⁰₂₀Ca', '¹⁶₈O and ¹⁶₈O'], correct: 1, hint: 'Isotopes: same Z, different A.', why: '¹²₆C and ¹⁴₆C both have 6 protons but different numbers of neutrons (6 and 8). The pairs with the same A but different Z are different elements; the last pair is identical.' },
      { sub: 'P5.1', q: 'What is the relative charge on a nucleus of ²⁷₁₃Al?', options: ['+13', '+27', '+14', '0'], correct: 0, hint: 'Only protons are charged in the nucleus.', why: 'Each proton is +1 and neutrons are neutral, so the charge equals Z = +13. +14 is the number of neutrons; +27 is the nucleon number.', sup: true },
      { sub: 'P5.1', q: 'Which statement describes nuclear fusion?', options: ['A heavy nucleus splits into two smaller nuclei', 'A neutron changes into a proton and an electron', 'An unstable nucleus emits a gamma ray', 'Two light nuclei join to form a heavier nucleus'], correct: 3, hint: 'Fusion happens in the Sun.', why: 'Fusion is the joining of light nuclei, releasing energy, as in stars. Splitting a heavy nucleus is fission; a neutron becoming a proton is beta decay.', sup: true },
      { sub: 'P5.2', q: 'Which is NOT a significant source of background radiation?', options: ['Radon gas in the air we breathe', 'Cosmic rays from outer space', 'Microwaves from mobile phones', 'Rocks and building materials'], correct: 2, hint: 'Background radiation is ionising nuclear radiation.', why: 'Microwaves are non-ionising electromagnetic waves, not nuclear radiation. Radon, cosmic rays, rocks and buildings, and food and drink are the main background sources.' },
      { sub: 'P5.2', q: 'A source is placed near a detector. A sheet of paper does not change the count rate, but 5 mm of aluminium reduces it to background level. What does the source emit?', options: ['Alpha only', 'Beta only', 'Gamma only', 'Alpha and gamma'], correct: 1, hint: 'Which radiation passes through paper but is stopped by a few mm of aluminium?', why: 'Paper has no effect, so there is no alpha. Aluminium stops it all, so there is no gamma (gamma would mostly pass through). It must be beta only.' },
      { sub: 'P5.2', q: 'Which radiation is the most strongly ionising?', options: ['Alpha', 'Beta', 'Gamma', 'All three are equally ionising'], correct: 0, hint: 'The most ionising is the least penetrating.', why: 'Alpha particles are large and carry +2 charge, so they ionise strongly and are stopped quickly. Gamma is the least ionising and most penetrating.' },
      { sub: 'P5.2', q: 'What happens in the nucleus during beta decay?', options: ['A proton changes into a neutron and an electron', 'Two protons and two neutrons are emitted', 'An electron from the shell falls into the nucleus', 'A neutron changes into a proton and an electron'], correct: 3, hint: 'The proton number goes up by 1.', why: 'In β-decay, neutron → proton + electron; the electron leaves as the β-particle and Z rises by 1. Emitting two protons and two neutrons is alpha decay.' },
      { sub: 'P5.2', q: 'Thorium-234 (²³⁴₉₀Th) decays by beta emission. What is the product nucleus?', options: ['²³⁴₉₁Pa', '²³⁰₈₈Ra', '²³⁴₈₉Ac', '²³³₉₁Pa'], correct: 0, hint: 'In beta decay A stays the same and Z goes up by 1.', why: 'A stays 234 and Z becomes 90 + 1 = 91 (protactinium). ²³⁰₈₈Ra would be alpha decay; ²³⁴₈₉Ac has Z going the wrong way.', sup: true },
      { sub: 'P5.2', q: 'An isotope has a half-life of 3 days. What fraction of the original nuclei is left undecayed after 9 days?', options: ['1/3', '1/9', '1/8', '1/6'], correct: 2, hint: 'How many half-lives is 9 days?', why: '9 ÷ 3 = 3 half-lives, so (½)³ = 1/8 remains. 1/3 and 1/9 wrongly divide by the number of days; 1/6 is ½ × ⅓.' },
      { sub: 'P5.2', q: 'A factory makes paper and uses a radioactive source and detector to control its thickness. Which source is most suitable?', options: ['An alpha source, because it is the most ionising and is easily detected', 'A gamma source, because it is the most penetrating and passes through the paper', 'A beta source, because paper absorbs some of it and the count changes with thickness', 'Any source, as long as its half-life is short so the paper stays safe'], correct: 2, hint: 'The count must change noticeably when the thickness changes.', why: 'Beta is partly absorbed by paper, so small changes in thickness change the count rate. Alpha would be completely stopped; gamma would pass through almost unchanged. A short half-life would make the count fall all the time, which would be wrongly read as thicker paper.' },
      { sub: 'P5.2', q: 'Which is the best way to handle a radioactive source safely in a school laboratory?', options: ['Pick it up with gloved hands and hold it close to your eyes so you can see it clearly', 'Use long tongs, keep it pointed away from people and return it to its lead-lined box quickly', 'Keep it out on the bench all lesson so it is ready to use whenever it is needed', 'Hold it in your hand behind a sheet of glass to block the radiation'], correct: 1, hint: 'Think: time, distance, shielding.', why: 'Tongs increase distance, short use reduces time, and the lead-lined box provides shielding. Gloves give no real protection from beta or gamma, and leaving it out increases exposure time.' },
      { sub: 'P5.1', q: 'What is the nucleon number of a nucleus?', options: ['The number of protons only', 'The number of neutrons only', 'The number of electrons', 'The total number of protons and neutrons'], correct: 3, hint: 'Nucleons are the particles in the nucleus.', why: 'The nucleon (mass) number A is the total number of protons and neutrons. The proton number Z is the number of protons.' },
      { sub: 'P5.1', q: 'What happens in nuclear fission?', options: ['A large nucleus splits into smaller nuclei, releasing energy', 'Two small nuclei join together', 'An electron leaves an atom', 'A nucleus absorbs light'], correct: 0, hint: 'Fission means splitting.', why: 'Fission is the splitting of a large nucleus (such as uranium-235) into smaller nuclei, releasing energy. Fusion is the joining of nuclei.', sup: true },
      { sub: 'P5.2', q: 'Which radiation is stopped by a few millimetres of aluminium but not by paper?', options: ['Alpha', 'Beta', 'Gamma', 'All three'], correct: 1, hint: 'The middle one.', why: 'Beta particles pass through paper but are stopped by a few mm of aluminium. Alpha is stopped by paper; gamma needs thick lead or concrete.' },
      { sub: 'P5.2', q: 'A sample has a count rate of 800 counts/min. Its half-life is 2 hours. What is the count rate after 6 hours (ignoring background)?', options: ['400 counts/min', '200 counts/min', '100 counts/min', '133 counts/min'], correct: 2, hint: 'How many half-lives in 6 hours?', why: '6 hours = 3 half-lives: 800 → 400 → 200 → 100 counts/min.' },
      { sub: 'P5.2', q: 'Why is gamma radiation used to sterilise medical equipment?', options: ['It makes the equipment radioactive', 'It is stopped by plastic packaging', 'It penetrates the packaging and kills bacteria', 'It heats the equipment'], correct: 2, hint: 'Gamma is very penetrating.', why: 'Gamma rays pass through the packaging and kill bacteria on the equipment. The equipment does not become radioactive.' },
      { sub: 'P5.2', q: 'What is meant by radioactive decay being random?', options: ['It is impossible to predict which nucleus will decay next or when', 'Every nucleus decays at the same moment', 'Decay can be speeded up by heating', 'Decay only happens in sunlight'], correct: 0, hint: 'You cannot say which one.', why: 'Decay is spontaneous and random: you cannot predict when a particular nucleus will decay, and it is not affected by temperature or light. Only the average behaviour (half-life) is predictable.' }
    ],
    written: [
      { sub: 'P5.1', q: 'Uranium-235 can be written as ²³⁵₉₂U.\n(a) State the number of protons and the number of neutrons in this nucleus.\n(b) Uranium-238 is another isotope of uranium. Explain what is meant by isotopes.\n(c) Describe what happens in nuclear fission.', marks: 5, markScheme: ['(a) 92 protons (B1)', '143 neutrons (B1)', '(b) atoms (nuclei) of the same element / same number of protons (B1)', 'with different numbers of neutrons (B1)', '(c) a (heavy) nucleus splits into two (smaller) nuclei, releasing energy (B1)'], sup: true },
      { sub: 'P5.2', q: 'A student measures the count rate from a radioactive source every 10 minutes. The background count rate has already been subtracted.\n\nTime / min: 0, 10, 20, 30, 40\nCount rate / counts per min: 800, 566, 400, 283, 200\n\n(a) Use the data to find the half-life. Show how you got your answer.\n(b) Predict the count rate at 60 minutes.\n(c) State why the readings would not fall perfectly smoothly if the student repeated them.', marks: 5, markScheme: ['(a) 800 halves to 400 (C1)', 'which takes 20 min, so half-life = 20 min (A1) (check: 400 → 200 also takes 20 min)', '(b) 60 min is 3 half-lives: 800 × (½)³ (C1)', '= 100 counts/min (A1)', '(c) radioactive decay is random (B1)'] },
      { sub: 'P5.2', q: '(a) Radium-226 (²²⁶₈₈Ra) decays by alpha emission to radon (Rn). Write the decay equation.\n(b) Explain why the product is a different element.\n(c) Explain why alpha radiation is less dangerous outside the body than inside it.', marks: 6, markScheme: ['(a) ²²⁶₈₈Ra → ²²²₈₆Rn + ⁴₂α: correct nucleon numbers 222 and 4 (B1)', 'correct proton numbers 86 and 2 (B1)', '(b) the number of protons (proton number) has changed / decreased by 2 (B1)', '(c) outside: alpha is stopped by the dead outer layer of skin / a few cm of air, so it does not reach living cells (B1)', 'inside: it is absorbed by living cells close to the source (B1)', 'alpha is strongly ionising, so it causes a lot of damage / cell death / mutation / cancer (B1)'], sup: true },
      { sub: 'P5.2', q: 'Explain how a hospital worker who uses gamma sources can reduce the radiation dose she receives. Use the ideas of time, distance and shielding.', marks: 3, markScheme: ['Time: spend as little time as possible near the source / limit exposure time', 'Distance: keep as far from the source as possible / handle with tongs or remote handling', 'Shielding: use lead (or thick concrete) screens / store sources in lead-lined containers / wear a lead apron'] },
      { sub: 'P5.2', q: 'Describe the nature of alpha, beta and gamma radiation and compare their ionising effects.', marks: 4, markScheme: ['Alpha: helium nucleus / 2 protons and 2 neutrons', 'Beta: (fast-moving) electron (from the nucleus)', 'Gamma: electromagnetic radiation / wave', 'Alpha most ionising, then beta, gamma least ionising'] },
      { sub: 'P5.2', q: 'Carbon-14 (¹⁴₆C) decays by beta emission to nitrogen. Write the decay equation and explain what happens in the nucleus.', marks: 3, markScheme: ['¹⁴₆C → ¹⁴₇N + ⁰₋₁e (β)', 'A neutron changes into a proton and an electron', 'The electron is emitted as the beta particle; proton number rises by 1, nucleon number unchanged'], sup: true },
      { sub: 'P5.1', q: 'An atom of iodine is written as ¹³¹₅₃I.\n(a) State the number of protons, neutrons and electrons in a neutral atom of this isotope.\n(b) State the relative charges of a proton and an electron.\n(c) Write, in nuclide notation, another isotope of iodine that has 74 neutrons.', marks: 5, markScheme: ['(a) 53 protons and 53 electrons', '131 − 53 = 78 neutrons', '(b) Proton +1', 'electron −1', '(c) ¹²⁷₅₃I / nucleon number 127 (53 + 74) and proton number 53'], model: 'There are 53 protons and 53 electrons, and 131 − 53 = 78 neutrons. The proton has a charge of +1 and the electron has a charge of −1. The other isotope has a nucleon number of 53 + 74 = 127 and a proton number of 53, so it is ¹²⁷₅₃I.' }
    ]
  },
  {
    id: 'P6', strand: 'phys', emoji: '🪐',
    title: 'Space physics',
    subtitle: 'The Solar System, the Sun as a star, orbits, light-years, life cycle of stars, galaxies and the Big Bang',
    summary: 'Physics works on the biggest scales too. This topic tours the Solar System, explains why planets orbit the Sun, measures huge distances in light-years, follows the life story of stars from cloud to white dwarf or black hole, and ends with galaxies and the Big Bang.',
    subtopics: [
      {
        id: 'P6.1', title: 'The Solar System',
        objectives: [
          'Describe the Solar System as containing one star, the Sun; the eight named planets in order from the Sun; minor planets that orbit the Sun, including dwarf planets such as Pluto and asteroids in the asteroid belt; and moons that orbit the planets'
        ],
        notes: [
          {
            h: 'What is in the Solar System',
            body: 'The Solar System contains:\n\n- **one star, the Sun**, at the centre;\n- **eight planets** orbiting the Sun;\n- **minor planets** that orbit the Sun, including **dwarf planets** such as **Pluto**, and **asteroids**, most of which are in the **asteroid belt** between Mars and Jupiter;\n- **moons**, natural satellites that orbit planets (the Earth has one; Jupiter and Saturn have dozens).\n\n(Comets also orbit the Sun, in very stretched elliptical orbits.)'
          },
          {
            h: 'The eight planets in order',
            body: 'In order from the Sun: **Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune**. Memory aid: **M**y **V**ery **E**asy **M**ethod **J**ust **S**peeds **U**p **N**aming.\n\nThe four **inner** planets (Mercury to Mars) are small and **rocky**. The four **outer** planets (Jupiter to Neptune) are huge **gas giants** (Uranus and Neptune are sometimes called ice giants). The asteroid belt separates the two groups.',
            table: {
              head: ['Planet', 'Type', 'Order from Sun'],
              rows: [
                ['Mercury', 'rocky', '1'],
                ['Venus', 'rocky', '2'],
                ['Earth', 'rocky', '3'],
                ['Mars', 'rocky', '4'],
                ['Jupiter', 'gas giant', '5'],
                ['Saturn', 'gas giant', '6'],
                ['Uranus', 'ice/gas giant', '7'],
                ['Neptune', 'ice/gas giant', '8']
              ]
            }
          }
        ],
        keyTerms: [
          ['Planet', 'A large body that orbits the Sun (a star) and has cleared its orbit of other objects.'],
          ['Dwarf planet', 'A minor planet that orbits the Sun and is roughly round but has not cleared its orbit, e.g. Pluto.'],
          ['Asteroid', 'A small rocky body orbiting the Sun, mostly in the asteroid belt between Mars and Jupiter.'],
          ['Moon', 'A natural satellite that orbits a planet.']
        ],
        worked: [
          {
            q: 'Describe what the Solar System contains. (4 marks)',
            steps: [
              'One star: the Sun, at the centre.',
              'Eight planets orbiting the Sun: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.',
              'Minor planets: dwarf planets such as Pluto, and asteroids, most of them in the asteroid belt between Mars and Jupiter.',
              'Moons that orbit the planets.'
            ],
            answer: 'The Sun, eight planets, minor planets (dwarf planets such as Pluto and asteroids) and moons orbiting the planets.'
          }
        ],
        mistakes: [
          'Listing Pluto as the ninth planet. It is a dwarf planet.',
          'Putting the asteroid belt between Jupiter and Saturn. It is between Mars and Jupiter.',
          'Saying moons orbit the Sun directly. Moons orbit planets.'
        ],
        examTips: [
          'Learn the planet order both ways; questions sometimes ask which planet is next furthest out or nearest in.'
        ]
      },
      {
        id: 'P6.2', title: 'Stars and the Universe',
        objectives: [
          'Know that the Sun is the closest star to the Earth',
          'Know that astronomical distances can be measured in light-years, where one light-year is the distance travelled in (the vacuum of) space by light in one year',
          'Calculate the time it takes light to travel a significant distance, such as between objects in the Solar System',
          'Know that the Sun contains most of the mass of the Solar System and this explains why the planets orbit the Sun',
          'Know that the force that keeps an object in orbit around the Sun is due to the gravitational attraction of the Sun',
          'Know that the Sun is a star of medium size, consisting mostly of hydrogen and helium, and that it radiates most of its energy in the infrared, visible and ultraviolet regions of the electromagnetic spectrum',
          'Know that stable stars are formed as protostars from interstellar clouds of gas and dust due to gravitational attraction',
          'Know that the next stages of a star’s life cycle depend on its mass: small mass (about the Sun’s): red giant → white dwarf + planetary nebula; large mass: red supergiant → supernova → neutron star; very large mass: red supergiant → supernova → black hole',
          'Know that galaxies are each made up of many billions of stars, that the Sun is a star in the Milky Way, and that other stars in the Milky Way are much further from the Earth than the Sun is',
          'Know that the Milky Way is one of many billions of galaxies making up the Universe and that its diameter is approximately 100 000 light-years'
        ],
        supplement: [
          'Define orbital speed from v = 2πr / T, where r is the orbit radius and T the orbital period; recall and use this equation',
          'Know that the strength of the Sun’s gravitational field decreases, and the orbital speeds of the planets decrease, as the distance from the Sun increases',
          'Know that stars are powered by nuclear reactions that release energy, and that in stable stars the nuclear reactions involve the fusion of hydrogen into helium',
          'Know that the nebula from a supernova may form new stars with orbiting planets',
          'Know that the Big Bang Theory is supported by many astronomical observations and states that the Universe expanded from a single point of high density and temperature, is still expanding, and is approximately 13.8 billion years old'
        ],
        notes: [
          {
            h: 'P6.2.1 The Sun as a star',
            body: 'The **Sun is the closest star** to the Earth. It is a **medium-sized** star made mostly of **hydrogen and helium**. It radiates most of its energy as **infrared, visible light and ultraviolet** radiation.\n\nThe Sun contains **most of the mass of the Solar System** (over 99%). Because of this huge mass, its **gravitational attraction** is what keeps the planets, asteroids and comets **in orbit** around it. Gravity provides the force that constantly pulls each planet towards the Sun, curving its path into an orbit instead of a straight line.'
          },
          {
            h: 'Light-years and light travel time',
            body: 'Distances in space are enormous, so astronomers use the **light-year**: the **distance light travels through (the vacuum of) space in one year**. It is a unit of **distance**, not time.\n\n`1 light-year = 3.0 × 10⁸ m/s × (365 × 24 × 3600 s) ≈ 9.5 × 10¹⁵ m`\n\nTo find how long light takes to travel a distance, use `time = distance ÷ speed` with speed = 3.0 × 10⁸ m/s. Light from the Sun takes about **8 minutes** to reach the Earth, so we see the Sun as it was 8 minutes ago.'
          },
          {
            h: 'Orbital speed and the Sun’s gravitational field',
            body: 'An object in a circular orbit travels one circumference (2πr) in one orbital period T:\n\n`v = 2πr / T`   (v in m/s, r in m, T in s)\n\nThe **strength of the Sun’s gravitational field decreases** as distance from the Sun increases. Planets further out feel a weaker pull, so they **move more slowly** in their orbits (lower orbital speed) and, having further to go, take much longer to complete one orbit. Mercury orbits at about 48 km/s; Neptune at about 5 km/s.\n\n**What powers stars:** stars release energy by **nuclear reactions**. In **stable** stars (like the Sun now), the reaction is the **fusion of hydrogen nuclei into helium**.',
            sup: true
          },
          {
            h: 'P6.2.2 The life cycle of a star',
            body: '**Birth:** a star forms from an **interstellar cloud of gas and dust** (a nebula). **Gravitational attraction** pulls the material together; it gets denser and hotter, forming a **protostar**. When it is hot enough for hydrogen fusion to start, it becomes a **stable star**: the inward pull of gravity is balanced by the outward pressure from the hot core.\n\nWhat happens when the hydrogen runs out depends on the star’s **mass**:',
            table: {
              head: ['Mass of star', 'Next stages'],
              rows: [
                ['small (about the Sun’s mass)', 'red giant → white dwarf + planetary nebula'],
                ['large', 'red supergiant → supernova → neutron star'],
                ['very large', 'red supergiant → supernova → black hole']
              ]
            }
          },
          {
            h: 'Recycling stars',
            body: 'A **supernova** is a huge explosion that blasts the outer layers of a massive star into space as a **nebula** of gas and dust. This nebula contains heavier elements made inside the star. Gravity can pull this material together to **form new stars with orbiting planets**. Our own Solar System formed from material like this, which is why the Earth contains heavy elements such as iron and gold.',
            sup: true
          },
          {
            h: 'P6.2.3 Galaxies and the Universe',
            body: 'A **galaxy** is a huge collection of **many billions of stars** held together by gravity.\n\n- The Sun is one star in the galaxy called the **Milky Way**.\n- The other stars of the Milky Way are **much further from the Earth than the Sun is** (the next nearest star is over 4 light-years away; the Sun is about 8 light-minutes away).\n- The Milky Way is about **100 000 light-years** across.\n- The **Universe** is made up of **many billions of galaxies**.'
          },
          {
            h: 'The Big Bang Theory',
            body: 'The **Big Bang Theory** is supported by many astronomical observations. It states that:\n\n- the Universe **expanded from a single point** of very **high density and temperature**;\n- the Universe is **still expanding**;\n- the Universe is about **13.8 billion years old**.',
            sup: true
          }
        ],
        keyTerms: [
          ['Light-year', 'The distance travelled by light in (the vacuum of) space in one year.'],
          ['Orbital speed', 'The speed of an object in orbit; v = 2πr / T for a circular orbit.'],
          ['Protostar', 'An early stage of a star, formed when gravity pulls together a cloud of gas and dust.'],
          ['Supernova', 'The huge explosion at the end of the life of a large star (red supergiant).'],
          ['Galaxy', 'A large collection of many billions of stars held together by gravity.'],
          ['Milky Way', 'The galaxy that contains the Sun; about 100 000 light-years across.'],
          ['Nebula', 'A cloud of gas and dust in space.']
        ],
        worked: [
          {
            q: 'The Sun is 1.5 × 10¹¹ m from the Earth. Calculate how long light takes to reach the Earth from the Sun.',
            steps: [
              'time = distance / speed.',
              'time = 1.5 × 10¹¹ / 3.0 × 10⁸.',
              'time = 500 s (about 8.3 minutes).'
            ],
            answer: '500 s'
          },
          {
            q: 'Calculate the distance of one light-year in metres. (Speed of light = 3.0 × 10⁸ m/s.)',
            steps: [
              'Seconds in one year = 365 × 24 × 3600 = 3.15 × 10⁷ s.',
              'distance = speed × time = 3.0 × 10⁸ × 3.15 × 10⁷.',
              'distance = 9.5 × 10¹⁵ m.'
            ],
            answer: '9.5 × 10¹⁵ m'
          },
          {
            sup: true, q: 'The Moon orbits the Earth at a radius of 3.84 × 10⁸ m with a period of 27.3 days. Calculate its orbital speed.',
            steps: [
              'T = 27.3 × 24 × 3600 = 2.36 × 10⁶ s.',
              'v = 2πr / T = 2 × 3.14 × 3.84 × 10⁸ / 2.36 × 10⁶.',
              'v = 2.41 × 10⁹ / 2.36 × 10⁶ = 1020 m/s.'
            ],
            answer: 'about 1.0 × 10³ m/s (1.0 km/s)'
          },
          { q: 'Saturn is 1.4 × 10¹² m from the Sun. The speed of light is 3.0 × 10⁸ m/s. Calculate the time, in minutes, for light from the Sun to reach Saturn.', steps: ['time = distance ÷ speed = 1.4 × 10¹² ÷ (3.0 × 10⁸).', 'time = 4670 s (to 3 significant figures).', 'Divide by 60: 4670 ÷ 60 = 78 minutes.'], answer: 'About 78 minutes' }
        ],
        mistakes: [
          'Calling a light-year a unit of time. It is a distance.',
          'Forgetting to convert days or years into seconds in v = 2πr / T.',
          'Saying the Sun will become a black hole or a neutron star. It is a small-mass star, so it will become a red giant, then a white dwarf with a planetary nebula.',
          'Saying planets further from the Sun move faster. They move more slowly because the Sun’s gravitational field is weaker there.'
        ],
        examTips: [
          'For star formation, the key words are “cloud of gas and dust”, “gravitational attraction” and “protostar”.',
          'For the Big Bang, give all three points: single point of high density and temperature, still expanding, about 13.8 billion years old.',
          'Write the life-cycle stages with arrows in the exact order; the end point depends on mass.'
        ]
      }
    ],
    questions: [
      { sub: 'P6.1', q: 'Which planet is directly after Mars, moving outwards from the Sun?', options: ['Earth', 'Saturn', 'Jupiter', 'Venus'], correct: 2, hint: 'The asteroid belt sits between Mars and this planet.', why: 'The order is Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune, so Jupiter comes next after Mars, beyond the asteroid belt.' },
      { sub: 'P6.1', q: 'Which statement about Pluto is correct?', options: ['It is the ninth planet from the Sun', 'It is a moon of Neptune in the outer Solar System', 'It is a small, distant star', 'It is a dwarf planet that orbits the Sun'], correct: 3, hint: 'Pluto is a minor planet.', why: 'Pluto is classed as a dwarf planet, a minor planet orbiting the Sun. There are only eight planets; Pluto does not orbit Neptune and is not a star.' },
      { sub: 'P6.1', q: 'Where are most asteroids in the Solar System found?', options: ['Between Mars and Jupiter', 'Between the Sun and Mercury', 'Between Earth and Mars', 'Beyond Neptune only'], correct: 0, hint: 'It separates the rocky planets from the gas giants.', why: 'The asteroid belt lies between Mars and Jupiter, dividing the inner rocky planets from the outer gas giants.' },
      { sub: 'P6.2', q: 'What is a light-year?', options: ['The time light takes to reach the Earth from the Sun', 'The distance light travels in space in one year', 'The time for the Earth to orbit the Sun', 'The speed of light in space'], correct: 1, hint: 'It is measured in metres, not seconds.', why: 'A light-year is a distance: how far light travels through the vacuum of space in one year (about 9.5 × 10¹⁵ m). It is not a time or a speed.' },
      { sub: 'P6.2', q: 'Light takes 4.3 years to reach us from the nearest star after the Sun. How far away is it in metres? (1 light-year = 9.5 × 10¹⁵ m)', options: ['2.2 × 10¹⁵ m', '9.5 × 10¹⁵ m', '1.3 × 10⁹ m', '4.1 × 10¹⁶ m'], correct: 3, hint: 'Distance in light-years × metres per light-year.', why: '4.3 × 9.5 × 10¹⁵ = 4.1 × 10¹⁶ m. 2.2 × 10¹⁵ divides instead of multiplying; 9.5 × 10¹⁵ is only one light-year.' },
      { sub: 'P6.2', q: 'Why do the planets orbit the Sun?', options: ['The Sun’s magnetic field pulls on them and keeps them moving in their orbits', 'The Sun contains most of the mass of the Solar System, and its gravitational attraction pulls on the planets', 'The planets are pushed around their orbits by the radiation and light given out by the Sun', 'The planets repel each other, so they keep moving around the Sun in separate orbits'], correct: 1, hint: 'Which force acts between masses?', why: 'The Sun has most of the mass of the Solar System, so its gravitational pull on each planet provides the force that keeps it in orbit. Magnetism and radiation pressure do not keep planets in orbit.' },
      { sub: 'P6.2', q: 'In which regions of the electromagnetic spectrum does the Sun radiate most of its energy?', options: ['Radio, microwave and infrared', 'X-ray and gamma', 'Infrared, visible and ultraviolet', 'Ultraviolet, X-ray and gamma'], correct: 2, hint: 'You feel it, see it and it can burn your skin.', why: 'The Sun emits most energy as infrared (felt as warmth), visible light and ultraviolet (causes sunburn). Very little reaches us as X-rays, gamma or radio.' },
      { sub: 'P6.2', q: 'A planet orbits a star at a radius of 1.2 × 10¹¹ m with a period of 2.0 × 10⁷ s. What is its orbital speed?', options: ['3.8 × 10⁴ m/s', '6.0 × 10³ m/s', '1.9 × 10⁴ m/s', '7.5 × 10¹⁸ m/s'], correct: 0, hint: 'v = 2πr / T.', why: 'v = 2 × 3.14 × 1.2 × 10¹¹ / 2.0 × 10⁷ = 7.54 × 10¹¹ / 2.0 × 10⁷ = 3.8 × 10⁴ m/s. 6.0 × 10³ forgets the 2π; 1.9 × 10⁴ uses π instead of 2π.', sup: true },
      { sub: 'P6.2', q: 'What nuclear reaction powers a stable star such as the Sun?', options: ['Fission of uranium into smaller nuclei', 'Fusion of hydrogen into helium', 'Alpha decay of helium', 'Burning of hydrogen gas with oxygen'], correct: 1, hint: 'Light nuclei join together.', why: 'Stable stars release energy by fusing hydrogen nuclei into helium. Fission happens in nuclear reactors; burning is a chemical reaction and could not supply the Sun’s energy.', sup: true },
      { sub: 'P6.2', q: 'What is the life cycle of a very large mass star after it leaves the stable stage?', options: ['Red giant → white dwarf + planetary nebula', 'Red supergiant → supernova → neutron star', 'Red giant → supernova → white dwarf', 'Red supergiant → supernova → black hole'], correct: 3, hint: 'The very largest stars leave the most extreme remnant.', why: 'A very large mass star becomes a red supergiant, explodes as a supernova and leaves a black hole. A large (but not very large) star leaves a neutron star; a Sun-like star becomes a red giant then a white dwarf.' },
      { sub: 'P6.2', q: 'How old is the Universe according to the Big Bang Theory?', options: ['About 13.8 billion years', 'About 4.6 billion years', 'About 100 000 years', 'About 13.8 million years'], correct: 0, hint: 'It is about three times the age of the Earth.', why: 'The Big Bang Theory gives an age of about 13.8 billion years. 4.6 billion years is the age of the Solar System; 100 000 is the Milky Way’s diameter in light-years.', sup: true },
      { sub: 'P6.2', q: 'How does the orbital speed of a planet change with its distance from the Sun?', options: ['It increases, because the Sun’s field is stronger further out', 'It stays the same for all planets', 'It decreases, because the Sun’s gravitational field is weaker further out', 'It increases, because the orbit is longer'], correct: 2, hint: 'Compare Mercury with Neptune.', why: 'The Sun’s gravitational field weakens with distance, so more distant planets orbit more slowly (Mercury about 48 km/s, Neptune about 5 km/s). A longer orbit means a longer period, not a higher speed.', sup: true },
      { sub: 'P6.1', q: 'Which planet is closest to the Sun?', options: ['Venus', 'Earth', 'Mars', 'Mercury'], correct: 3, hint: 'My Very Easy Method…', why: 'The order from the Sun is Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.' },
      { sub: 'P6.1', q: 'What is a moon?', options: ['A small star', 'A natural object that orbits a planet', 'A planet that orbits another star', 'A comet'], correct: 1, hint: 'Our Moon orbits the Earth.', why: 'A moon is a natural satellite that orbits a planet.' },
      { sub: 'P6.2', q: 'Light from the Sun takes about 500 s to reach the Earth. The speed of light is 3.0 × 10⁸ m/s. About how far is the Earth from the Sun?', options: ['1.5 × 10¹¹ m', '6.0 × 10⁵ m', '1.5 × 10⁸ m', '6.0 × 10¹⁰ m'], correct: 0, hint: 'distance = speed × time.', why: '3.0 × 10⁸ × 500 = 1.5 × 10¹¹ m.' },
      { sub: 'P6.2', q: 'What are the next stages in the life of a star about the mass of the Sun after its stable stage?', options: ['Red supergiant, supernova, black hole', 'Red giant, then white dwarf and planetary nebula', 'Protostar, then supernova', 'Neutron star, then red giant'], correct: 1, hint: 'Small-mass stars do not explode.', why: 'A star of about the Sun’s mass becomes a red giant, then a white dwarf with a planetary nebula. Large-mass stars become red supergiants and explode as supernovae.' },
      { sub: 'P6.2', q: 'What is the Milky Way?', options: ['A single star', 'A cloud of gas in the Solar System', 'The galaxy containing the Sun, made of many billions of stars', 'The only galaxy in the Universe'], correct: 2, hint: 'It is one of many.', why: 'The Milky Way is our galaxy, made up of many billions of stars; it is one of many billions of galaxies in the Universe, about 100 000 light-years across.' },
      { sub: 'P6.2', q: 'How are stable stars like the Sun formed?', options: ['From the explosion of planets', 'By collisions between moons', 'From interstellar clouds of gas and dust pulled together by gravity, forming protostars', 'From black holes'], correct: 2, hint: 'Gravity pulls material together.', why: 'Stars form when gravitational attraction pulls together clouds of gas and dust, forming a protostar that becomes a stable star when fusion starts.' },
      { sub: 'P6.1', q: 'Which of these is a dwarf planet?', options: ['Pluto', 'The Moon', 'Mercury', 'Neptune'], correct: 0, hint: 'It was once called the ninth planet.', why: 'Pluto is a minor planet called a dwarf planet. Neptune and Mercury are planets, and the Moon orbits the Earth.' },
      { sub: 'P6.1', q: 'Which object in the Solar System is a star?', options: ['Venus', 'Pluto', 'Jupiter', 'The Sun'], correct: 3, hint: 'It gives out its own light.', why: 'The Sun is the only star in the Solar System. Planets are seen because they reflect sunlight.' }
    ],
    written: [
      { sub: 'P6.2', q: 'Mars is 2.3 × 10¹¹ m from the Sun and takes 687 days to orbit it.\n(a) Calculate the time light takes to travel from the Sun to Mars. (Speed of light = 3.0 × 10⁸ m/s)\n(b) Calculate the orbital speed of Mars.\n(c) State how the orbital speed of Mars compares with that of the Earth, and explain why.', marks: 6, markScheme: ['(a) t = d / v = 2.3 × 10¹¹ / 3.0 × 10⁸ (C1)', 't = 770 s (accept 767 s) (A1)', '(b) T = 687 × 24 × 3600 = 5.94 × 10⁷ s (C1)', 'v = 2πr / T = 2π × 2.3 × 10¹¹ / 5.94 × 10⁷ = 2.4 × 10⁴ m/s (A1)', '(c) Mars is slower than the Earth (B1)', 'because it is further from the Sun, where the Sun’s gravitational field is weaker (B1)'], sup: true },
      { sub: 'P6.2', q: 'Describe how a star like the Sun forms, and describe what will happen to it after it stops being a stable star.', marks: 5, markScheme: ['A cloud of gas and dust (in space / interstellar)', 'is pulled together by gravitational attraction', 'forming a protostar', '(it becomes stable when fusion of hydrogen into helium starts) / then it becomes a red giant', 'then a white dwarf and a planetary nebula'] },
      { sub: 'P6.2', q: '(a) State three things that the Big Bang Theory says about the Universe.\n(b) Explain how the material from a supernova can end up as part of a new solar system.', marks: 5, markScheme: ['(a) the Universe expanded from a single point of high density and temperature (B1)', 'the Universe is still expanding (B1)', 'the Universe is about 13.8 billion years old (B1)', '(b) a supernova throws out a nebula of gas and dust (B1)', 'gravity pulls this material together to form new stars with orbiting planets (B1)'], sup: true },
      { sub: 'P6.2', q: 'Explain why the planets orbit the Sun, and why Neptune orbits more slowly than the Earth.', marks: 4, markScheme: ['The Sun contains most of the mass of the Solar System', 'Gravitational attraction of the Sun keeps the planets in orbit', 'The Sun’s gravitational field is weaker further from the Sun', 'so orbital speed decreases with distance: Neptune is further away, so it moves more slowly'], sup: true },
      { sub: 'P6.1', q: 'Name the eight planets in order from the Sun and state where the asteroid belt is.', marks: 3, markScheme: ['Mercury, Venus, Earth, Mars', 'Jupiter, Saturn, Uranus, Neptune (all in correct order)', 'Asteroid belt is between Mars and Jupiter'] },
      { sub: 'P6.1', q: '(a) State what a planet orbits and what a moon orbits.\n(b) Name the two planets whose orbits are next to the orbit of the Earth.\n(c) State one difference between the four inner planets and the four outer planets.', marks: 4, markScheme: ['(a) A planet orbits the Sun / a star', 'A moon orbits a planet', '(b) Venus and Mars', '(c) Inner planets are small and rocky; outer planets are large and made of gas / inner planets have shorter orbits / outer planets have more moons'], model: 'A planet orbits the Sun and a moon orbits a planet. The planets next to the Earth are Venus and Mars. The inner planets are small and rocky, but the outer planets are large and made of gas.' }
    ]
  }
];
