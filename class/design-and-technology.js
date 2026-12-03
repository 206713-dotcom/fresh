// Fresh Class pack: Design & Technology. Loaded by fresh-class.js only when the Class button is pressed.
window.FreshClass.register({
  id: 'design-and-technology',
  name: 'Design & Technology',
  points: 'design-and-technology',
  theme: { bg: ['#131619', '#2c333a'], accent: '#ffd400', ink: '#f6f7f8', boss: '#ff5a36', glyph: '◇', motif: 'gears' },
  moves: ['Measure Twice', 'Triangulate', 'Precision Engineered'],
  bosses: [
    { name: 'The Rusting Automaton', attack: 'Corrosion Clamp', look: 'machine', hp: 120, color: '#c8643a' },
    { name: 'The Untempered Crystal', attack: 'Brittle Shatter', look: 'crystal', hp: 170, color: '#9fd0ff' },
    { name: 'The Stress Serpent', attack: 'Shear Coil', look: 'serpent', hp: 240, color: '#7ed957' },
  ],
  questions: [
    // Materials
    { t: 'Materials', q: 'Which of these timbers is a hardwood?', a: 'Oak', w: ['Scots pine', 'Spruce', 'Larch'], why: 'Hardwoods come from broad-leaved (deciduous) trees such as oak, beech and ash. Pine, spruce and larch are conifers, so softwoods.' },
    { t: 'Materials', q: 'Which metal is ferrous?', a: 'Mild steel', w: ['Aluminium', 'Copper', 'Brass'], why: 'Ferrous metals contain iron. Mild steel is iron with a little carbon, so it is ferrous and will rust if unprotected.' },
    { t: 'Materials', q: 'Brass is an alloy of which two metals?', a: 'Copper and zinc', w: ['Copper and tin', 'Iron and carbon', 'Aluminium and copper'], why: 'Brass is copper and zinc. Copper and tin make bronze; iron and carbon make steel.' },
    { t: 'Materials', q: 'Which polymer is a thermoplastic?', a: 'Acrylic (PMMA)', w: ['Urea formaldehyde', 'Epoxy resin', 'Melamine formaldehyde'], why: 'Acrylic softens when heated and can be reshaped, for example by line bending. The other three are thermosetting polymers.' },
    { t: 'Materials', q: 'Why are saucepan handles often made from a thermosetting polymer?', a: 'Its cross-links stop it softening when it gets hot', w: ['It can be remoulded many times', 'It conducts heat well to the hand', 'It is easy to recycle after use'], why: 'Thermosets form permanent cross-links when they cure, so they resist heat and are good insulators. They cannot be reshaped or easily recycled.' },
    { t: 'Materials', q: 'Which manufactured board is made from fine wood fibres and resin, giving a smooth, even surface?', a: 'MDF', w: ['Plywood', 'Blockboard', 'Chipboard'], why: 'MDF is compressed fine fibres with resin, so it has no grain and a smooth surface that paints well. Chipboard uses larger particles.' },
    { t: 'Materials', q: 'Why are the veneers in plywood glued with their grain at 90° to each other?', a: 'To give strength in all directions and resist warping', w: ['To make the board lighter than solid wood', 'To make the surface easier to paint', 'To let the board bend easily in one direction'], why: 'Alternating the grain direction stops the board splitting along the grain and balances movement, so it stays flat and strong.' },
    { t: 'Materials', q: 'Why is timber seasoned before use?', a: 'To reduce its moisture content so it is more stable', w: ['To change its colour to suit the product', 'To make it softer and easier to bend', 'To kill the tree before it is felled'], why: 'Seasoning dries timber to a suitable moisture content, reducing shrinkage, warping and rot once it is made into a product.' },
    { t: 'Materials', q: 'Which property describes a material’s ability to be drawn out into a wire?', a: 'Ductility', w: ['Malleability', 'Hardness', 'Toughness'], why: 'Ductile materials can be stretched into wire. Malleability is the ability to be hammered or pressed into shape.' },
    { t: 'Materials', q: 'Which property is a material’s resistance to scratching and indentation?', a: 'Hardness', w: ['Toughness', 'Elasticity', 'Plasticity'], why: 'Hardness resists surface wear and dents. Toughness is the ability to absorb impact without breaking.' },
    { t: 'Materials', q: 'Why is aluminium used for drinks cans and bike frames?', a: 'It is lightweight and resists corrosion', w: ['It is the hardest common metal', 'It is magnetic and easy to sort', 'It is cheaper than any ferrous metal'], why: 'Aluminium has a low density and forms a protective oxide layer, so it is light and does not rust.' },
    { t: 'Materials', q: 'Which of these is a smart material?', a: 'Shape memory alloy (nitinol)', w: ['Mild steel', 'Beech', 'MDF'], why: 'Smart materials change a property in response to a stimulus. Nitinol returns to a remembered shape when heated.' },
    { t: 'Materials', q: 'What kind of material is glass reinforced plastic (GRP)?', a: 'A composite', w: ['A ferrous alloy', 'A natural timber', 'A smart material'], why: 'GRP combines glass fibres with a polyester resin, so the finished material is stronger than either part alone: a composite.' },

    // Heat treatment
    { t: 'Heat treatment', q: 'What does annealing do to a metal?', a: 'It makes it softer and less brittle, so easier to work', w: ['It makes it harder and more brittle', 'It adds a hard skin to the surface', 'It coats it with zinc to stop rust'], why: 'Annealing heats the metal and cools it slowly, relieving internal stresses built up by working it.' },
    { t: 'Heat treatment', q: 'Why is a hardened steel chisel then tempered?', a: 'To reduce brittleness while keeping most of its hardness', w: ['To make it as hard as possible', 'To soften it fully for bending', 'To remove the carbon from the steel'], why: 'Hardened tool steel is very brittle. Reheating to a lower temperature (tempering) trades a little hardness for toughness.' },
    { t: 'Heat treatment', q: 'What does case hardening give a piece of mild steel?', a: 'A hard outer skin with a tough core', w: ['A soft skin with a hard core', 'The same hardness all the way through', 'A rust-proof zinc coating'], why: 'Mild steel has too little carbon to harden. Case hardening adds carbon to the surface only, so the outside wears well and the core stays tough.' },
    { t: 'Heat treatment', q: 'Copper sheet is hammered repeatedly while being shaped. What happens to it?', a: 'It becomes harder and more brittle (work hardened)', w: ['It becomes softer and more ductile', 'Its colour changes permanently', 'It becomes magnetic'], why: 'Cold working distorts the grain structure, so the metal work hardens and may crack unless it is annealed again.' },

    // Processes
    { t: 'Processes', q: 'Which material is most suitable for vacuum forming in a school workshop?', a: 'HIPS sheet', w: ['Melamine formaldehyde sheet', 'Mild steel sheet', 'Plywood sheet'], why: 'Vacuum forming needs a thermoplastic sheet that softens when heated. High impact polystyrene is cheap and forms well.' },
    { t: 'Processes', q: 'Which product is most likely to be made by injection moulding?', a: 'A plastic bottle cap', w: ['A plastic drinks bottle', 'A length of plastic pipe', 'An acrylic sign cut from sheet'], why: 'Injection moulding makes detailed solid parts in large numbers. Bottles are blow moulded, pipe is extruded and signs are laser cut.' },
    { t: 'Processes', q: 'Which process is used to make a PET drinks bottle?', a: 'Blow moulding', w: ['Extrusion', 'Line bending', 'Sand casting'], why: 'A heated parison is blown out against the inside of a mould, making a hollow shape with thin walls.' },
    { t: 'Processes', q: 'Which process makes lengths with a constant cross-section, such as plastic pipe?', a: 'Extrusion', w: ['Injection moulding', 'Vacuum forming', 'Press moulding'], why: 'In extrusion, softened material is forced through a shaped die, like toothpaste from a tube, giving a continuous profile.' },
    { t: 'Processes', q: 'How is acrylic bent along a straight line?', a: 'A strip heater softens it along the bend line', w: ['It is soaked in water until it bends', 'It is hammered cold over a former', 'It is clamped and left in the sun'], why: 'A strip heater (line bender) heats a narrow strip so only that line softens, then the sheet is bent in a jig and cooled.' },
    { t: 'Processes', q: 'In sand casting, what is the pattern used for?', a: 'To make the cavity in the sand that the metal fills', w: ['To pour the molten metal into the mould', 'To let gases escape from the mould', 'To finish the casting after it cools'], why: 'The pattern is a copy of the final shape. It is packed in sand and removed, leaving a cavity. The sprue and risers handle pouring and gases.' },
    { t: 'Processes', q: 'Which machine is used to turn a cylindrical aluminium handle?', a: 'A centre lathe', w: ['A pillar drill', 'A scroll saw', 'A laser cutter'], why: 'A centre lathe spins the work while a cutting tool removes material, producing round parts such as handles and shafts.' },
    { t: 'Processes', q: 'What is an advantage of using a laser cutter instead of hand tools?', a: 'Accurate, repeatable parts cut straight from a CAD file', w: ['It needs no computer drawing to work', 'It can cut any thickness of steel', 'It leaves no heat marks on the edges'], why: 'CAM machines follow the CAD drawing exactly, so every part is identical. Laser cutters can scorch edges and have thickness limits.' },

    // Joining
    { t: 'Joining', q: 'Which wood joint is traditionally used for the strong corners of a drawer front?', a: 'Dovetail joint', w: ['Butt joint', 'Housing joint', 'Mitre joint'], why: 'Interlocking dovetails resist being pulled apart in one direction, which is exactly the force when a drawer is opened.' },
    { t: 'Joining', q: 'What is a mortise and tenon joint typically used for?', a: 'Frames, such as joining table legs to rails', w: ['Joining sheets of acrylic edge to edge', 'Fixing shelves into the sides of a cabinet', 'Joining two metal tubes end to end'], why: 'A tenon fits into a mortise cut in the leg, giving a large gluing area and a strong frame joint.' },
    { t: 'Joining', q: 'Why are knock-down fittings used in flat-pack furniture?', a: 'They allow easy assembly and disassembly with simple tools', w: ['They are permanent and cannot be undone', 'They are invisible once the glue sets', 'They make joints stronger than dovetails'], why: 'Knock-down fittings are temporary, so furniture can be shipped flat, assembled at home and taken apart again.' },
    { t: 'Joining', q: 'Which adhesive is usually best for joining wood to wood in a school workshop?', a: 'PVA', w: ['Tensol cement', 'Polystyrene cement', 'Superglue'], why: 'PVA is cheap, safe and strong for wood. Tensol is for acrylic and polystyrene cement is for polystyrene.' },
    { t: 'Joining', q: 'Which adhesive is used to bond acrylic to acrylic?', a: 'Tensol cement', w: ['PVA', 'Animal glue', 'Synthetic resin (Cascamite)'], why: 'Tensol is a solvent cement that softens the surfaces of the acrylic so they fuse together.' },
    { t: 'Joining', q: 'How does brazing differ from soft soldering?', a: 'It uses a higher temperature and a brass filler', w: ['It uses a lower temperature and a tin filler', 'It melts the two parent metals together', 'It uses no heat, only pressure'], why: 'Soft solder (mainly tin) melts at about 200 °C. Brazing uses brass spelter at around 900 °C and makes a stronger joint. Welding melts the parent metal.' },
    { t: 'Joining', q: 'Which is a permanent mechanical fixing for joining two metal sheets?', a: 'A pop rivet', w: ['A machine screw and nut', 'A hexagon head bolt', 'A knock-down fitting'], why: 'A pop rivet is set by deforming it, so it cannot be removed without drilling it out. Screws, bolts and KD fittings are temporary.' },

    // Finishes
    { t: 'Finishes', q: 'How does galvanising protect steel?', a: 'It coats the steel in a layer of zinc', w: ['It hardens the surface with carbon', 'It coats the steel in clear varnish', 'It removes the iron from the surface'], why: 'Dipping steel in molten zinc seals it from air and water. Zinc corrodes in preference to steel, so even scratches stay protected.' },
    { t: 'Finishes', q: 'Why is varnish applied to a pine shelf?', a: 'To protect it from moisture and wear', w: ['To make it stronger in bending', 'To stop the wood from expanding with heat', 'To make it lighter in weight'], why: 'Varnish seals the surface against water, dirt and scratches while showing the grain.' },
    { t: 'Finishes', q: 'Why do many injection-moulded products need no extra finish?', a: 'The mould gives them a finished surface and colour', w: ['Plastics cannot be painted or coated', 'The finish is added later by the customer', 'They are sanded smooth by the machine'], why: 'Polymers are self-finishing: colour is added to the granules and the mould surface gives the texture or gloss.' },

    // Mechanisms
    { t: 'Mechanisms', q: 'Which class of lever is a wheelbarrow?', a: 'Second class', w: ['First class', 'Third class', 'Fourth class'], why: 'The wheel is the fulcrum at one end, the effort at the handles and the load in between. Load in the middle means second class.' },
    { t: 'Mechanisms', q: 'A lever lifts a 400 N load with an effort of 100 N. What is its mechanical advantage?', a: '4', w: ['0.25', '300', '40,000'], why: 'Mechanical advantage = load ÷ effort = 400 ÷ 100 = 4. It has no units because it is a ratio.' },
    { t: 'Mechanisms', q: 'A driver gear with 20 teeth meshes with a driven gear with 60 teeth. What is the gear ratio?', a: '3 : 1, so the driven gear turns slower', w: ['1 : 3, so the driven gear turns faster', '20 : 60, with no change in speed', '6 : 1, so the driven gear turns slower'], why: 'Gear ratio = driven teeth ÷ driver teeth = 60 ÷ 20 = 3. The driven gear turns once for every three turns of the driver.' },
    { t: 'Mechanisms', q: 'A 30-tooth driver gear turning at 120 rpm drives a 10-tooth gear. How fast does the driven gear turn?', a: '360 rpm', w: ['40 rpm', '120 rpm', '1,200 rpm'], why: 'Output speed = input speed × driver teeth ÷ driven teeth = 120 × 30 ÷ 10 = 360 rpm. A smaller driven gear turns faster.' },
    { t: 'Mechanisms', q: 'What does a cam and follower do?', a: 'Converts rotary motion into reciprocating motion', w: ['Converts linear motion into rotary motion', 'Increases torque between two shafts', 'Transfers rotary motion through 90°'], why: 'As the cam rotates, its profile pushes the follower up and down, as in an engine’s valves or a moving toy.' },

    // Structures and electronics
    { t: 'Structures & electronics', q: 'What is the force that stretches a structural member?', a: 'Tension', w: ['Compression', 'Torsion', 'Shear'], why: 'Tension pulls a member apart. Compression squashes, torsion twists and shear slides layers past each other.' },
    { t: 'Structures & electronics', q: 'Why are triangles used in frame structures such as roof trusses?', a: 'A triangle keeps its shape under load, making the frame rigid', w: ['Triangles use more material, so they are heavier', 'Triangles allow the frame to fold flat', 'Triangles look better than squares'], why: 'A square frame can collapse into a parallelogram; adding a diagonal (triangulation) locks its shape.' },
    { t: 'Structures & electronics', q: 'Which component’s resistance falls as light levels rise?', a: 'LDR (light dependent resistor)', w: ['Thermistor', 'Diode', 'Capacitor'], why: 'An LDR’s resistance drops in bright light, so it is used as a light sensor, for example in night lights.' },
    { t: 'Structures & electronics', q: 'A 9 V supply drives a current of 0.03 A through a resistor. What is its resistance?', a: '300 Ω', w: ['0.27 Ω', '30 Ω', '3,000 Ω'], why: 'Ohm’s law: R = V ÷ I = 9 ÷ 0.03 = 300 Ω.' },

    // Designing
    { t: 'Designing', q: 'What is a design specification?', a: 'A list of measurable criteria the final product must meet', w: ['A detailed drawing of the final product', 'A short statement of the design problem', 'A record of tests on the final product'], why: 'The specification turns research into measurable targets. The short statement of the problem is the design brief.' },
    { t: 'Designing', q: 'Why do designers usually use the 5th to 95th percentile of anthropometric data?', a: 'So the product suits 90% of the target users', w: ['So the product suits every possible user', 'So the product suits the average user only', 'So the product is cheaper to manufacture'], why: 'Designing for everyone is rarely possible. The 5th–95th range covers the middle 90%, excluding only the extremes.' },
    { t: 'Designing', q: 'In third angle orthographic projection, where is the plan view drawn?', a: 'Above the front view', w: ['Below the front view', 'To the left of the front view', 'In place of the end view'], why: 'In third angle, each view is drawn on the side it is seen from, so the plan goes above. In first angle it goes below.' },
    { t: 'Designing', q: 'A workshop makes 500 identical chairs for a hotel chain, then moves on to a different order. What scale of production is this?', a: 'Batch production', w: ['One-off production', 'Mass production', 'Continuous production'], why: 'A set quantity of identical products is made before the workshop changes over, which is batch production.' },
    { t: 'Designing', q: 'Which of the 6Rs means designing a product so it can be mended instead of replaced?', a: 'Repair', w: ['Rethink', 'Reduce', 'Refuse'], why: 'Repair extends a product’s life, for example with replaceable parts and screws instead of glue.' },
  ],
  activities: [
    {
      type: 'sort', title: 'Thermoplastic or thermoset?',
      prompt: 'Sort each polymer: can it be reheated and reshaped, or is it set for good?',
      groups: ['Thermoplastic', 'Thermosetting polymer'],
      items: [
        ['Acrylic (PMMA)', 0], ['HIPS', 0], ['Polypropylene (PP)', 0], ['PVC', 0], ['Nylon', 0], ['ABS', 0], ['PET', 0],
        ['Polyester resin', 1], ['Epoxy resin', 1], ['Urea formaldehyde', 1], ['Melamine formaldehyde', 1], ['Phenol formaldehyde', 1],
      ],
    },
    {
      type: 'order', title: 'The design process',
      prompt: 'Put the stages of the design process in order.',
      items: [
        'Identify the need or problem',
        'Write the design brief',
        'Research the users and existing products',
        'Write the specification',
        'Generate and annotate ideas',
        'Develop and model the chosen idea',
        'Plan and make the product',
        'Test and evaluate against the specification',
      ],
    },
    {
      type: 'match', title: 'Tools and their jobs',
      prompt: 'Match each tool or machine to what it is used for.',
      items: [
        ['Tenon saw', 'Straight cuts in wood, such as joints'],
        ['Coping saw', 'Curved cuts in thin wood or plastic'],
        ['Hacksaw', 'Cutting metal bar and tube'],
        ['Try square', 'Marking and checking right angles'],
        ['Centre punch', 'Makes a dent so a drill starts accurately'],
        ['Pillar drill', 'Drilling accurate vertical holes'],
        ['Strip heater', 'Softens acrylic along a line for bending'],
        ['Vacuum former', 'Shapes heated plastic sheet over a mould'],
      ],
    },
  ],
  lesson: {
    title: 'Materials: choosing the right one for the job',
    steps: [
      { min: 5, name: 'Do Now', what: 'Project a 5-question Do Now from Teacher tools. Students answer on whiteboards and justify one answer with a property.', tool: 'tools' },
      { min: 10, name: 'Materials explorer', what: 'Open the Materials explorer in the Workshop. Compare oak, pine, MDF, mild steel and aluminium side by side and ask which suits a garden bench and why.', link: 'subjects/design-and-technology/index.html#lab/materials', linkText: 'Materials explorer' },
      { min: 8, name: 'Thermoplastic or thermoset sort', what: 'Pairs complete the polymer sort, then name one product for each polymer and the property that makes it suitable.', tool: 'activity' },
      { min: 12, name: 'Written questions, marked on the device', what: 'Students answer two written materials questions. The on-device marker checks them against the mark-scheme points; they add the missing point and resubmit.', link: 'subjects/design-and-technology/index.html#practise/written', linkText: 'Written questions' },
      { min: 12, name: 'Team Raid', what: 'Make teams with the group maker and run a Raid filtered to Materials, then Heat treatment. A team that answers must name the property involved.', tool: 'raid' },
      { min: 3, name: 'Exit ticket', what: 'Run the 3-question Exit ticket from Teacher tools and collect one material choice per student for a product of their own.', tool: 'tools' },
    ],
    ideas: [
      'Sketching lesson: teach crating with the Sketch Studio on the board, students draw an isometric product idea, then label materials and justify them; finish with a Designing Raid.',
      'Mechanisms practical: open the Mechanisms lab to show levers and gear trains live, set gear ratio problems on whiteboards, then run a Raid filtered to Mechanisms.',
      'Film flip: play a Blueprint film on a making process before the workshop session, pause for predictions, then use the Tools and their jobs match to check understanding.',
      'Mock paper prep: set a timed mini paper from Practise, mark the written parts on the device, and use the scoreboard to track which team gains most marks on the retry.',
      'Projection Lab lesson: students build third angle views in the Projection Lab, then race the design process order activity and a Raid on Designing.',
      'Workshop safety start of term: open Health & safety in the Workshop, discuss PPE for each machine, then use the random picker for students to explain one safety rule each.',
    ],
  },
});
