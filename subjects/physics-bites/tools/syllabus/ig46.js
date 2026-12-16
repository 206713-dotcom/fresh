/* Syllabus additions for Cambridge IGCSE 0625, topics 4 to 6 (electricity and magnetism, nuclear physics, space). Format: README.md. */
module.exports = {
  'gcse-static': {
    sec: [
      { h: 'Conductor or insulator? A simple test',
        p: ['Set up a series circuit with a cell, a lamp and two crocodile clips with a gap between them. Clip the sample into the gap. If the lamp lights, charge flows through the sample: it is a conductor. If the lamp stays dark, it is an insulator.',
          'Try a copper wire, a steel nail, a pencil lead (graphite), a plastic ruler, a rubber band and a dry wooden splint. The metals and the graphite conduct; the plastic, rubber and wood do not. Touch the two clips together first, to check that the circuit itself works.'],
        warn: 'A dark lamp does not prove that a material is an insulator: a poor conductor may pass too little current to light it. An ammeter in place of the lamp shows much smaller currents.',
        ex: ['Clip a steel paper clip into the gap and the lamp lights; swap it for a plastic straw and the lamp stays dark.',
          'The test works because a metal has free electrons that can drift round the circuit, while in plastic every electron is held by its own atom.',
          'Always join the clips together first. If the lamp stays dark even then, the fault is in the circuit, not the sample.'] },
      { h: 'The field round a charged sphere',
        p: ['Charge put on a conducting sphere spreads out evenly over its surface. Outside the sphere the field lines are straight and radial, just as if all the charge sat at a point at the centre. They meet the surface at right angles, pointing outwards from a positive sphere and inwards to a negative one.',
          'The lines spread apart as they go outwards, so the field gets weaker with distance from the sphere.'],
        ex: ['Picture the spokes of a wheel seen end on, all pointing straight out from the hub: those are the field lines round a positively charged metal dome.',
          'A small positive charge near a positive sphere is pushed straight away from its centre, along one of those lines.',
          'Draw every line meeting the surface at a right angle. Lines that leave the surface at a slant are the usual mistake.'] }
    ]
  },

  'gcse-series-parallel': {
    sec: [
      { h: 'Circuit symbols and what each part does',
        p: ['**Supplies.** A cell is a long thin line (its positive side) beside a short thick line; a battery is two or more cells joined in series. A power supply is drawn as two terminals, marked + and − for d.c., or with a ~ between them for a.c. A generator is a circle with G in it; it gives an alternating voltage when it turns.',
          '**Controlling the current.** A switch is a gap with a hinged line that can close it. A fixed resistor is a rectangle; a variable resistor has an arrow drawn diagonally through it, and turning it up lowers the current. A potential divider is a rectangle with an arrow touching its side: a sliding contact that picks off part of the supply voltage. A thermistor (NTC) is a rectangle crossed by a slanting line with a short flat end: its resistance falls as it warms up. A light-dependent resistor (LDR) is a rectangle with two arrows pointing in at it: its resistance falls in brighter light.',
          '**Outputs, meters and magnetic parts.** A lamp is a circle with a cross in it; a heater is a long rectangle divided into sections; a motor is a circle with M in it; an electric bell is a dome shape on two leads. An ammeter (a circle with A) goes in series with a component, and a voltmeter (a circle with V) goes across it. A magnetising coil is a row of loops, and makes a magnetic field when a current flows. A transformer is two coils with straight lines between them for the iron core; it changes the size of an alternating voltage. A relay is drawn as its coil beside the switch it works: a small current in the coil closes, or opens, a switch in a second circuit. A fuse is a small rectangle with a line through it from end to end; it melts and breaks the circuit if the current is too big.'],
        ex: ['Read a circuit diagram like a map: start at the long line of the cell, follow the wire through every symbol, and come back to the short line.',
          'A street light can have an LDR in a potential divider: as the evening gets dark, the voltage it feeds to a relay changes, and the relay switches the lamp on.',
          'The usual slip is drawing a voltmeter in series. Its resistance is so high that almost no current flows, and every lamp in the circuit goes out.'] },
      { h: 'Diodes and LEDs in a circuit',
        p: ['A diode is drawn as a triangle pointing at a short bar across the wire. A light-emitting diode (LED) is the same symbol with two small arrows pointing away from it, for the light it gives out. The triangle points the way conventional current can flow through it.',
          'When the triangle points round the circuit from the positive terminal of the supply towards the negative, the diode is **forward biased**: it conducts, and a lamp in series with it lights (an LED glows). Turn the diode round and it is **reverse biased**: it blocks the current, and nothing lights.'],
        warn: 'An LED needs a resistor in series with it. On its own across a battery it lets through so much current that it burns out.',
        ex: ['Put a diode and a lamp in series with a cell and the lamp lights. Turn the cell round and the lamp goes out, though nothing else has changed.',
          'Follow the arrowhead of the triangle: conventional current can only travel through the diode the way it points.',
          'A forward-biased diode still takes about 0.6 to 0.7 V of the supply, so a lamp in series with it is a little dimmer than on its own.'] }
    ]
  },

  'gcse-magnetism': {
    sec: [
      { h: 'Showing the force on a current',
        p: ['Lay two bare copper rails side by side and rest a light metal rod across them. Place a strong U-shaped magnet so that the rod lies between its poles, one pole above the rod and one below. Connect the rails to a low-voltage d.c. supply through a switch. When the current flows along the rod, the rod rolls along the rails: there is a force on it, at right angles to both the current and the field.',
          'Swap the supply connections to reverse the current, and the rod rolls the other way. Turn the magnet over to reverse the field, and the force reverses again.',
          'A loose wire hung between the poles shows the same thing: it jumps up or down when the current is switched on. Switch on only briefly, with a resistor in series, because the current is large and the rod gets hot.'],
        ex: ['Switch on and the rod rolls away from you; swap the leads on the supply and it rolls towards you.',
          'Fleming’s left-hand rule predicts it: field straight down between the poles, current along the rod, and the thumb points along the rails.',
          'Reverse the current and the field together and the rod rolls the original way, because the two reversals cancel.'] },
      { h: 'Beams of charged particles',
        p: ['A beam of charged particles is a current, so Fleming’s left-hand rule gives the force on it too. Point the second finger the way **positive** charge moves: along the beam for protons or alpha particles, but **against** the beam for electrons, because conventional current is opposite to the flow of electrons.',
          'For example, an electron beam travels from left to right across the page, through a magnetic field pointing into the page. The current is from right to left. With the first finger into the page and the second finger pointing left, the thumb points down the page, so the beam curves downwards. A beam of protons moving the same way curves upwards.'],
        ex: ['An alpha beam and an electron beam crossing the same field bend in opposite directions, because one is positive and the other negative.',
          'In an old television tube, magnetic coils round the neck steered the electron beam across the screen, line by line.',
          'The usual slip is to point the current finger along an electron beam. For electrons, point it backwards.'] }
    ]
  },

  'gcse-atom': {
    sec: [
      { h: 'The charge and mass of a nucleus',
        p: ['Each proton has a relative charge of +1 and each neutron 0, so a nucleus with proton number $Z$ has a relative charge of $+Z$. Each proton and each neutron has a relative mass of about 1, so a nucleus with nucleon number $A$ has a relative mass of about $A$.',
          'Uranium-235 ($Z$ = 92) has a nucleus of relative charge +92 and relative mass about 235. An alpha particle, a helium nucleus, has relative charge +2 and relative mass 4.'],
        box: 'Relative charge of a nucleus = $+Z$; relative mass ≈ $A$.',
        ex: ['A carbon-14 nucleus has 6 protons and 8 neutrons, so its relative charge is plus 6 and its relative mass is about 14.',
          'Neutrons add mass but no charge, which is why two isotopes of one element have the same charge but different masses.',
          'Do not give a nucleus a charge of A. Only the protons are charged, so the charge is Z.'] },
      { h: 'Mass and energy in fission and fusion',
        p: ['Compare the masses before and after a fission or a fusion: the products have slightly less mass than the particles you started with. The missing mass has been released as energy, mostly as the kinetic energy of the products, with some gamma radiation.',
          'The nucleon numbers still balance: no nucleons are lost, but in the products they are bound together more tightly, and each has a little less mass. The change in mass is tiny, yet it is worth so much energy that the fission of a kilogram of uranium-235 releases millions of times more energy than burning a kilogram of coal.'],
        ex: ['In the fission of uranium-235, the barium, the krypton and the three neutrons together have about a tenth of a percent less mass than the uranium nucleus and the neutron that split it.',
          'When hydrogen nuclei fuse into helium, a slightly bigger share of the mass is lost, still well under one percent.',
          'The usual slip is to think the nucleon numbers stop balancing. They balance exactly; it is the mass itself that drops a little.'] }
    ]
  },

  'gcse-radiation': {
    sec: [
      { h: 'Spontaneous and random',
        p: ['Radioactive emission is **spontaneous**: a nucleus decays by itself, and heating, cooling, squeezing or chemical reactions do not start it or stop it. It is also **random**: nobody can say when a particular nucleus will decay, or which way its alpha particle, beta particle or gamma ray will fly. A source sends its radiation out in all directions.'],
        ex: ['Move a Geiger–Müller tube round a source, keeping the same distance, and the count rate is about the same on every side, because the radiation goes out in all directions.',
          'Heat a radioactive sample or cool it right down and its count rate stays the same: nothing outside the nucleus starts or stops the decay.',
          'Count for ten seconds again and again and the numbers jump about, perhaps 23, then 31, then 26, because each decay happens at a random moment.'] },
      { h: 'Why alpha ionises most',
        p: ['Radiation ionises by pulling or knocking electrons off the atoms it passes, and each ionisation uses up a little of its energy. How strongly it ionises depends on its charge and on how fast it moves past each atom.',
          'An alpha particle has a charge of +2 and a large mass. It leaves the nucleus with a lot of kinetic energy, but because it is so heavy it moves relatively slowly, so it spends a long time near each atom and pulls hard on its electrons. It ionises almost every atom in its path and has used up all its kinetic energy within a few centimetres of air.',
          'A beta particle has a charge of only −1 and is very light, so it moves much faster: it spends less time near each atom, ionises far fewer of them, and travels further. Gamma rays have no charge, so they ionise only now and then, when a ray happens to hit an electron, and they penetrate furthest of all.'],
        ex: ['Picture a slow, heavy bowling ball rolling through a crowd of skittles: it knocks over everything near its path and soon stops. A beta particle is more like a fast, light marble that flies past most of them.',
          'Gamma rays can carry plenty of energy, but with no charge they hardly ionise at all, so it takes thick lead to reduce them.',
          'Strong ionising and short range go together: the more ions a radiation makes in each centimetre, the sooner its energy runs out.'] }
    ]
  },

  'gcse-radioactivity': {
    sec: [
      { h: 'Why a nucleus decays, and what decay does',
        p: ['A nucleus can be unstable for two reasons. It may have too many neutrons for its number of protons: such nuclei usually decay by beta emission. Or it may simply be too heavy, with too many nucleons altogether: very heavy nuclei, such as uranium and radium, often decay by alpha emission.',
          'Each decay leaves a nucleus that is more stable than before. In beta decay a neutron turns into a proton and an electron, so the nucleus has one neutron fewer and one proton more: its excess of neutrons goes down. Alpha decay makes the nucleus smaller and lighter. A nucleus is often left with spare energy after alpha or beta decay, and it gives this out as a gamma ray; its nucleon number and proton number do not change.'],
        box: 'Too many neutrons: beta decay. Too heavy: alpha decay. Gamma: the same nucleus, with less energy.',
        ex: ['Carbon-14 has 6 protons and 8 neutrons, two more neutrons than stable carbon-12, so it decays by beta emission to nitrogen-14, with 7 of each.',
          'Uranium-238 is too heavy to hold together for ever, so it gives out an alpha particle and becomes thorium-234, two protons and two neutrons lighter.',
          'A nucleus can still be unstable after one decay, so it decays again: uranium-238 goes through more than a dozen steps before it ends as stable lead-206.'] },
      { h: 'Choosing an isotope for the job',
        p: ['Two things decide which isotope is used: the type of radiation must suit the job, and the half-life must suit how long the source is needed.',
          '**Thickness control** for paper, plastic film or metal foil uses beta. The sheet absorbs part of it, so the count rate through the sheet shows how thick it is; alpha would be stopped completely, and gamma would pass almost unchanged (it is used for thick steel). The half-life is long, so the count does not fall during use.',
          '**Sterilising** medical equipment and **irradiating food** use gamma, which passes through the packaging and kills the bacteria inside without making anything radioactive. A source with a fairly long half-life, such as cobalt-60 (about 5 years), gives a steady dose without frequent replacement. **Cancer** is found and treated with gamma too: a tracer for a scan has a half-life of hours, long enough to take the pictures and soon gone; a source for treatment, aimed at the tumour from several directions, has a long half-life so its output stays steady.'],
        ex: ['A paper mill sends beta particles through the moving paper. If the count rate rises, the paper is too thin, so the rollers are moved apart slightly; if it falls, the paper is too thick.',
          'Alpha would be no use there: even thin paper stops all of it, so the count would read zero whatever the thickness.',
          'Gamma can sterilise syringes after they are sealed in their packets, so no germs can get back in, and the syringes do not become radioactive.'] }
    ]
  },

  'gcse-solar-system': {
    sec: [
      { h: 'Reading planetary data',
        p: ['Tables of planetary data give each planet’s distance from the Sun, orbital period, density, surface temperature and gravitational field strength at its surface. Look for the trends first, then for the exceptions.',
          '**Distance and period:** the further out a planet is, the longer its orbit takes, and the period grows faster than the distance: Mars, 1.5 times as far from the Sun as the Earth, takes 1.9 years; Neptune, 30 times as far, takes 165 years. **Surface temperature** mostly falls with distance, Venus being the exception. **Surface field strength** depends on a planet’s mass and size, not on its distance from the Sun: Uranus has about 15 times the Earth’s mass but, being 4 times as wide, a surface field of only 8.9 N/kg.',
          '**Density:** the four inner planets have densities of about 3.9 to 5.5 g/cm³ and the four giants about 0.7 to 1.6 g/cm³. The cloud of gas and dust the Solar System formed from held many elements, not only hydrogen and helium: earlier stars had made carbon, oxygen, silicon, iron and the rest. Near the hot young Sun only rock and metal made of the heavier elements could stay solid, so the inner planets are dense; the giants are mostly hydrogen and helium.'],
        ex: ['Mercury and Mars both have a surface field strength of about 3.7 N/kg, though Mars has about twice the mass, because Mars is also much wider.',
          'Saturn’s density is about 0.7 g/cm³, less than water’s 1.0 g/cm³, so in a big enough ocean it would float.',
          'When a question asks for a trend, describe it, then name the planet that breaks it and quote its numbers from the table.'] },
      { h: 'Gravity gets weaker away from a planet',
        p: ['A planet’s gravitational field strength is greatest at its surface and falls as you move away from it. At the height of the International Space Station, about 400 km up, the Earth’s field is still about 8.7 N/kg. Twice as far from the centre of the Earth as the surface, about 6400 km up, it is a quarter of its surface value, about 2.5 N/kg; at the Moon’s distance it is less than 0.003 N/kg.'],
        ex: ['Astronauts on the Space Station float not because there is no gravity there: at about 8.7 N/kg the pull is almost as strong as on the ground. They float because they and the station are falling round the Earth together.',
          'The same pull keeps the Moon in orbit nearly 400 000 km away, even though there it has dropped to less than three thousandths of a newton for each kilogram.'] }
    ]
  },

  'gcse-circuits': {
    cam: {
      'Resistance of a wire: length and thickness': {
        ex: ['A 1.0 m length of wire has a resistance of 4.0 Ω. A 2.5 m length of the same wire has 10 Ω, and a 50 cm length has 2.0 Ω.',
          'Double the diameter of a wire and its cross-sectional area becomes four times as big, so its resistance falls to a quarter: 4.0 Ω becomes 1.0 Ω.',
          'Use a variable resistor to take several pairs of readings of V and I for each length, and average the values of V divided by I. Switch off between readings, so the wire does not warm up and change its resistance.'] },
      'I–V graphs: resistor, lamp and diode': {
        ex: ['Double the p.d. across a 10 Ω resistor and the current doubles too, from 0.2 A at 2 V to 0.4 A at 4 V, so the graph is a straight line.',
          'A lamp drawing 0.25 A at 6 V has a resistance of 24 Ω, but at 1 V it might draw 0.10 A, only 10 Ω, because the filament is still cool.',
          'The lamp’s curve bends towards the voltage axis: each extra volt adds less current than the one before.',
          'Turn a diode round and the current drops to almost nothing: its resistance is low one way and very high the other.'] }
    }
  },

  'gcse-orbits': {
    cam: {
      'Hubble’s law in the IGCSE form': {
        ex: ['A supernova of a particular type always gives out about the same power, so it works as a standard candle: the dimmer it looks from the Earth, the further away its galaxy is.',
          'A galaxy 1.0 × 10<sup>24</sup> m away moves away at 2.2 × 10<sup>−18</sup> × 1.0 × 10<sup>24</sup> = 2.2 × 10<sup>6</sup> m/s, under one percent of the speed of light.',
          'One divided by 2.2 × 10<sup>−18</sup> is 4.5 × 10<sup>17</sup> s. Divide by about 3.2 × 10<sup>7</sup> seconds in a year and you get about 14 billion years.',
          'Keep to SI units: speed in metres per second and distance in metres, so that H<sub>0</sub> comes out per second.'],
        leg: [{ s: '<i>H</i><sub>0</sub>', m: 'the Hubble constant', u: 's⁻¹', us: 'per second' },
          { s: '<i>v</i>', m: 'the speed at which the galaxy moves away from the Earth', u: 'm/s', us: 'metres per second' },
          { s: '<i>d</i>', m: 'the distance of the galaxy from the Earth', u: 'm', us: 'metres' }] }
    },
    fix: [
      ['Space itself expands; the Big Bang happened everywhere at once.', 'Space itself expands. All the matter was once at a single point, but there was no space outside that point to explode into.'],
      ['The Big Bang was not an explosion into empty space with a centre.', 'The Big Bang was not an explosion into empty space. All the matter was once at a single point, but there was no space outside it, so the expansion has no centre today.']
    ]
  }
};
