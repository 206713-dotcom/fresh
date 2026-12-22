// Lessons for the Learn chapter. The first option of every quiz question is the
// correct one; learn.js shuffles them. `sup` marks Supplement (Extended) content.
const T=String.raw;
export const COURSES=[
 {id:'igcse',name:'IGCSE',full:'Cambridge IGCSE Physics 0625, topic 6'},
 {id:'alevel',name:'A Level',full:'Cambridge A Level Physics 9702, topic 25'},
];
export const LESSONS=[
{id:'seasons',course:'igcse',ref:'6.1.1',name:'Day, night and seasons',scene:'seasons',
 lead:'One tilted, spinning planet explains sunrise, midnight and why June is summer in London but winter in Sydney.',
 controls:[
  {key:'day',label:'Date',min:0,max:365,step:1,value:92,format:'date'},
  {key:'latitude',label:'Latitude',min:-80,max:80,step:1,value:51,format:'latitude'}],
 notes:[
  {h:'Day and night',p:['The Earth spins on its axis once in about 24 hours. Half of it faces the Sun and has day. The other half faces away and has night.','The Sun looks as if it moves across the sky from east to west. It is really the Earth that is turning, from west to east.']},
  {h:'A year',p:['The Earth orbits the Sun once in about 365 days. That is one year.']},
  {h:'Why there are seasons',p:['The axis is tilted by about 23.4°, and it keeps pointing the same way all year. So for part of the orbit the northern hemisphere leans towards the Sun, and half a year later it leans away.','The hemisphere that leans towards the Sun gets sunlight that arrives more directly, so the same energy is spread over less ground. It also has more hours of daylight. That is summer.']},
  {h:'Watch out',warn:true,p:['Seasons are not caused by being nearer to the Sun. The Earth is actually closest to the Sun in early January, which is winter in the north.']}],
 tryit:'Set the latitude to 70° and play the year. In June the Sun never sets, and in December it never rises. Now try the Equator: every day is 12 hours long.',
 quiz:[
  {q:'What causes day and night?',o:['The Earth spinning on its axis','The Earth orbiting the Sun','The Moon passing in front of the Sun','The tilt of the Earth’s axis'],why:'The Earth turns once in about 24 hours, so each place is carried into sunlight and out of it again.'},
  {q:'It is summer in the northern hemisphere. What season is it in the southern hemisphere?',o:['Winter','Summer','Spring','Autumn'],why:'When the north leans towards the Sun, the south leans away from it, so the seasons are opposite.'},
  {q:'Why does the Sun appear to move from east to west across the sky?',o:['The Earth rotates from west to east','The Sun orbits the Earth','The Earth rotates from east to west','The Earth moves along its orbit'],why:'We are carried eastwards by the Earth’s spin, so the sky seems to slide the other way.'},
  {q:'Which two things make summer warmer than winter?',o:['More direct sunlight and longer days','Being nearer the Sun and longer days','More direct sunlight and a faster spin','Being nearer the Sun and a faster spin'],why:'The tilt gives a hemisphere more concentrated sunlight and more hours of it. The distance to the Sun barely changes.'},
  {q:'At which latitude is the length of the day almost the same all year?',o:['The Equator','The Arctic Circle','The North Pole','50° south'],why:'The line between day and night always cuts the Equator in half, so it always has about 12 hours of daylight.'}],
 exam:{marks:4,parts:[
  {q:'State what is meant by one day and by one year, in terms of the motion of the Earth.',points:['One day: the Earth rotates once on its axis.','One year: the Earth orbits the Sun once.']},
  {q:'Explain why countries in the northern hemisphere have summer in June.',points:['The Earth’s axis is tilted, and in June the northern hemisphere is tilted towards the Sun.','So sunlight arrives more directly (is less spread out), or there are more hours of daylight.']}]},
 see:[['See the Earth up close','#solar/earth']]},

{id:'moon',course:'igcse',ref:'6.1.1',name:'Phases of the Moon',scene:'moon',
 lead:'Half of the Moon is always lit. What changes over a month is how much of that lit half we can see.',
 controls:[{key:'day',label:'Days since new moon',min:0,max:29.5,step:.1,value:4,format:'days'}],
 notes:[
  {h:'The Moon’s orbit',p:['The Moon orbits the Earth in approximately one month. We see it because it reflects sunlight. It makes no light of its own.']},
  {h:'Why it has phases',p:['The Sun always lights one half of the Moon. As the Moon goes round us, we look at that lit half from different angles.','At new moon it lies between us and the Sun, so its lit half faces away. At full moon it is on the far side of the Earth from the Sun, so we see all of the lit half.']},
  {h:'The order',p:['New moon, crescent, first quarter, gibbous, full moon, gibbous, last quarter, crescent, then new again.','The lit part grows (waxes) for about two weeks, then shrinks (wanes) for two weeks.']},
  {h:'Watch out',warn:true,p:['Phases are not the Earth’s shadow. When the Earth’s shadow does fall on the Moon it is a lunar eclipse. That does not happen every month, because the Moon’s orbit is slightly tilted.']}],
 tryit:'Stop at first quarter. We see half a disc, although the Moon is a quarter of the way round its orbit. The name is about the orbit, not the shape.',
 note:'The small picture shows the Moon as seen from the northern hemisphere. From the south it is turned upside down.',
 quiz:[
  {q:'About how long does the Moon take to orbit the Earth?',o:['One month','One day','One week','One year'],why:'It takes about a month, which is where the word month comes from.'},
  {q:'Why can we see the Moon?',o:['It reflects light from the Sun','It gives out its own light','It reflects light from other stars','It is hot enough to glow'],why:'The Moon is not a light source. Sunlight bounces off its surface to our eyes.'},
  {q:'At full moon, where is the Moon?',o:['On the opposite side of the Earth from the Sun','Between the Earth and the Sun','At right angles to the Sun','Inside the Earth’s shadow every time'],why:'From the Earth we then look straight at the whole lit half.'},
  {q:'How much of the Moon does the Sun light up at new moon?',o:['Half of it','None of it','A quarter of it','All of it'],why:'Half is always lit. At new moon that half faces away from us.'},
  {q:'What comes about one week after new moon?',o:['First quarter','Full moon','Last quarter','Another new moon'],why:'A whole cycle takes about four weeks, so one week is a quarter of it.'}],
 exam:{marks:4,parts:[
  {q:'Explain why the Moon appears to change shape during a month.',points:['The Moon orbits the Earth (in about one month).','Half of the Moon is always lit by the Sun.','The amount of the lit half that can be seen from the Earth changes.']},
  {q:'Describe the positions of the Sun, Earth and Moon at new moon.',points:['The Moon is between the Sun and the Earth.']}]},
 see:[['Visit the Moon','#solar/moon'],['Walk on the Moon','./?launch=surface']]},

{id:'orbits',course:'igcse',ref:'6.1.1 and 6.1.2',name:'Orbits and speed',scene:'orbits',
 lead:'Gravity bends every planet’s path around the Sun. The further out a planet is, the weaker the pull and the slower it goes.',
 controls:[
  {key:'radius',label:'Distance from the Sun',min:.39,max:5.2,step:.01,value:1,format:'au'},
  {key:'e',label:'Stretch of the orbit',min:0,max:.8,step:.01,value:0,format:'number'}],
 notes:[
  {h:'What keeps planets in orbit',p:['The Sun holds most of the mass of the Solar System, so its gravitational field controls it. The force that keeps an object in orbit around the Sun is the gravitational attraction of the Sun.']},
  {h:'Orbital speed',sup:true,p:['In one orbital period T a planet travels all the way round a circle of radius r, a distance 2πr. So its average speed is:'],tex:[T`v=\frac{2\pi r}{T}`],after:['r is the average radius of the orbit, measured from the centre of the Sun. T must be in seconds if you want m/s.']},
  {h:'Worked example',sup:true,p:['The Earth’s orbit has r = 1.5 × 10¹¹ m and T = 365 days. First, T = 365 × 24 × 3600 = 3.15 × 10⁷ s.'],tex:[T`v=\frac{2\pi\times1.5\times10^{11}}{3.15\times10^{7}}=3.0\times10^{4}\ \mathrm{m/s}`]},
  {h:'Further out means slower',sup:true,p:['The Sun’s gravitational field gets weaker with distance, and the orbital speeds of the planets decrease with distance too.']},
  {h:'Ellipses',sup:true,p:['Planets, minor planets and comets have elliptical orbits, and the Sun is not at the centre of the ellipse. Many planets’ orbits are very nearly circular.','An object moves faster when it is closer to the Sun. As it falls inwards, energy is transferred from its gravitational potential store to its kinetic store. The total stays the same.']},
  {h:'Light travel time',p:['Light crosses space at 3.0 × 10⁸ m/s. For Sun to Earth, t = 1.5 × 10¹¹ ÷ 3.0 × 10⁸ = 500 s, which is a little over 8 minutes.']}],
 tryit:'Stretch the orbit to 0.7 and play. The planet races past the Sun and then crawls through the far side of its orbit.',
 quiz:[
  {q:'Which force keeps the planets in orbit around the Sun?',o:['Gravitational attraction','Magnetic attraction','Friction','Electrostatic attraction'],why:'The Sun’s gravity pulls each planet towards it and keeps bending its path into an orbit.'},
  {q:'A planet’s orbit has radius r and period T. What is its average speed?',o:['2πr / T','πr² / T','2πT / r','r / T'],why:'Speed is distance over time, and one orbit is the circumference 2πr in a time T.'},
  {q:'Which planet has the greatest orbital speed?',o:['Mercury','Earth','Jupiter','Neptune'],why:'Mercury is closest to the Sun, where the gravitational field is strongest.'},
  {q:'A comet moves from far away towards the Sun. What happens to its energy?',o:['Gravitational potential energy decreases and kinetic energy increases','Both increase','Kinetic energy decreases and gravitational potential energy increases','Both stay the same'],why:'Total energy is conserved. The comet falls towards the Sun and speeds up.'},
  {q:'Jupiter is 7.8 × 10¹¹ m from the Sun. How long does sunlight take to reach it?',o:['2600 s','260 s','500 s','26 000 s'],why:'t = d / c = 7.8 × 10¹¹ ÷ 3.0 × 10⁸ = 2600 s, about 43 minutes.'}],
 exam:{marks:6,parts:[
  {q:'Mars orbits the Sun at an average distance of 2.3 × 10¹¹ m. Its orbital period is 687 days. Calculate its average orbital speed.',points:['T = 687 × 24 × 3600 = 5.9 × 10⁷ s','v = 2πr / T, or 2π × 2.3 × 10¹¹ ÷ 5.9 × 10⁷','2.4 × 10⁴ m/s']},
  {q:'A comet has a very elliptical orbit. Describe and explain how its speed changes as it moves away from the Sun.',points:['Its speed decreases.','Its gravitational potential energy increases and its kinetic energy decreases.','Because the total energy is conserved.']}]},
 see:[['Watch the planets orbit','#solar'],['Track a comet','#motion/comet']]},

{id:'planets',course:'igcse',ref:'6.1.2',name:'The planets',scene:'planets',
 lead:'Four small rocky worlds, then four giants. The pattern goes back to how the Solar System was built.',
 controls:[{key:'planet',label:'Planet',options:['mercury','venus','earth','mars','jupiter','saturn','uranus','neptune'],value:'earth'}],
 notes:[
  {h:'What is in the Solar System',p:['One star, the Sun. Eight planets, in order: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.','Minor planets that orbit the Sun, including dwarf planets such as Pluto and the asteroids in the asteroid belt. Moons that orbit planets. Smaller bodies, including comets.']},
  {h:'Two kinds of planet',p:['The four planets nearest the Sun are rocky and small. The four furthest from the Sun are gaseous and large.']},
  {h:'Why: the accretion model',p:['The Solar System formed from a spinning cloud of gas and dust that contained many elements.','Gravity pulled the material inwards. As it collapsed its rotation spread it into a flat disc, called an accretion disc, with the Sun forming in the middle.','Near the young Sun it was too hot for light substances to stay solid, so only rock and metal could clump together. Further out it was cold enough for ices, and the large cores there pulled in hydrogen and helium.']},
  {h:'Gravity at the surface',p:['The gravitational field strength at a planet’s surface depends on the planet’s mass. Around a planet, the field gets weaker as you move further away.']},
  {h:'Reading planetary data',sup:true,data:true,p:['Exam questions give you a table and ask for patterns. Choose what to plot, then look for planets that break the trend.']}],
 tryit:'Plot surface temperature against distance. It falls as you go out, except for Venus, whose thick carbon dioxide atmosphere traps energy.',
 note:'Planet sizes are to scale with each other. The gaps between them are not.',
 quiz:[
  {q:'Which list has the planets in order from the Sun?',o:['Mercury, Venus, Earth, Mars','Venus, Mercury, Earth, Mars','Mercury, Earth, Venus, Mars','Mercury, Venus, Mars, Earth'],why:'The four rocky planets in order are Mercury, Venus, Earth and Mars.'},
  {q:'How do the four outer planets compare with the four inner planets?',o:['They are larger and gaseous','They are larger and rocky','They are smaller and gaseous','They are smaller and rocky'],why:'Jupiter, Saturn, Uranus and Neptune are large and made mostly of gases and other light materials.'},
  {q:'What does the accretion model say the Solar System formed from?',o:['A rotating cloud of gas and dust','Pieces of an exploded planet','Material thrown out by the Sun','A collision between two stars'],why:'Gravity collapsed a cloud of gas and dust, and its rotation spread it into a disc.'},
  {q:'What is Pluto?',o:['A dwarf planet, which is a kind of minor planet','A moon of Neptune','A comet','The ninth planet'],why:'Pluto orbits the Sun and is classed as a dwarf planet. There are eight planets.'},
  {q:'Venus is hotter than Mercury although it is further from the Sun. Why?',o:['Its thick atmosphere traps energy','It has a greater density','It spins faster','It has a shorter year'],why:'Venus has a dense carbon dioxide atmosphere with a strong greenhouse effect.'}],
 exam:{marks:5,parts:[
  {q:'State two differences between the four planets nearest the Sun and the four furthest from it.',points:['The nearest are small and the furthest are large.','The nearest are rocky and the furthest are gaseous.']},
  {q:'Describe how the Solar System formed, according to the accretion model.',points:['It began as a cloud of gas and dust (containing many elements).','Gravity pulled the material together.','The cloud was rotating, so the material formed an accretion disc.']}]},
 see:[['Tour the planets','#solar/jupiter'],['Look inside Earth','#solar/earth']]},

{id:'sun',course:'igcse',ref:'6.2.1',name:'The Sun as a star',scene:'sun',
 lead:'The Sun is a medium-sized star, held up by nuclear fusion. Gravity squeezes in and pressure pushes out.',
 controls:[{key:'power',label:'Fusion rate in the core',min:.6,max:1.4,step:.01,value:1,format:'times'}],
 notes:[
  {h:'What the Sun is',p:['The Sun is a star of medium size. It is mostly hydrogen and helium.','It radiates most of its energy in the infrared, visible and ultraviolet regions of the electromagnetic spectrum.']},
  {h:'Where the energy comes from',sup:true,p:['Stars are powered by nuclear reactions that release energy. In a stable star, hydrogen nuclei fuse to make helium nuclei.','Fusion needs very high temperature and pressure. The nuclei are all positive and repel, so they must be moving very fast to get close enough to join.']},
  {h:'Why it stays the same size',sup:true,p:['Gravity pulls the star’s material inwards. The hot gas in the core gives an outward force due to its high temperature. When the two balance, the star is stable.']},
  {h:'Watch out',warn:true,p:['The Sun is not burning. Burning is a chemical reaction with oxygen. Fusion joins nuclei together and releases millions of times more energy per kilogram.']}],
 tryit:'Turn the fusion rate down. The outward force drops, gravity wins and the star shrinks. In a real star, shrinking heats the core and fusion speeds up again, so it corrects itself.',
 note:'The change in size is exaggerated, and the three layers are not drawn to exact scale.',
 quiz:[
  {q:'Which two elements make up most of the Sun?',o:['Hydrogen and helium','Hydrogen and oxygen','Helium and carbon','Iron and nickel'],why:'The Sun is mostly hydrogen, with helium second.'},
  {q:'What happens in the core of a stable star?',o:['Hydrogen nuclei fuse to form helium','Helium nuclei split to form hydrogen','Hydrogen burns in oxygen','Uranium nuclei split'],why:'Fusion of hydrogen into helium powers every stable star.'},
  {q:'In which regions of the spectrum does the Sun radiate most of its energy?',o:['Infrared, visible and ultraviolet','Radio, microwave and infrared','X-ray and gamma','Visible only'],why:'The surface of the Sun is at about 5800 K, and that temperature puts most of the radiation in these three regions.'},
  {q:'A star is stable. What balances the inward pull of gravity?',o:['The outward force from its hot gas','The pull of its planets','Its spin','Its magnetic field'],why:'The high temperature inside the star produces an outward force that balances gravity.'},
  {q:'Compared with other stars, what size is the Sun?',o:['Medium','One of the largest','One of the smallest','It is not a star'],why:'Some stars are far larger and many are smaller. The Sun is medium-sized.'}],
 exam:{marks:4,parts:[
  {q:'State the name of the process that releases energy in the Sun, and describe what happens in it.',points:['Nuclear fusion.','Hydrogen nuclei join to form helium nuclei.']},
  {q:'Explain why a stable star neither expands nor collapses.',points:['There is an inward force due to gravity and an outward force due to the high temperature in the star.','These forces are balanced.']}]},
 see:[['Look inside the Sun','#solar/sun'],['See the Sun’s future','#future']]},

{id:'stars',course:'igcse',ref:'6.2.2',name:'The life of a star',scene:'stars',
 lead:'Every star begins in a cloud of gas and dust. How it ends depends on its mass.',
 controls:[
  {key:'mass',label:'Star',options:['sun','massive','heaviest'],value:'sun'},
  {key:'stage',label:'Life',min:0,max:1,step:.002,value:.36,format:'stage'}],
 notes:[
  {h:'Birth',sup:true,p:['A star forms from an interstellar cloud of gas and dust that contains hydrogen. The cloud collapses because of its own gravitational attraction, and its temperature rises. It is now a <b>protostar</b>.']},
  {h:'Stable life',sup:true,p:['The protostar becomes a <b>stable star</b> when the inward force of gravity is balanced by an outward force due to the high temperature in its centre. It fuses hydrogen into helium.','All stars eventually run out of hydrogen as fuel for fusion.']},
  {h:'Stars like the Sun',sup:true,p:['Most stars expand to form a <b>red giant</b>. It then sheds its outer layers as a <b>planetary nebula</b>, with a <b>white dwarf</b> left at its centre.']},
  {h:'More massive stars',sup:true,p:['A more massive star expands to form a <b>red supergiant</b>. This explodes as a <b>supernova</b>, forming a nebula that contains hydrogen and new heavier elements. It leaves behind a <b>neutron star</b> or, if it is massive enough, a <b>black hole</b>.']},
  {h:'Starting again',sup:true,p:['The nebula from a supernova may form new stars with orbiting planets. The iron in your blood was made inside stars.']},
  {h:'Watch out',warn:true,p:['A planetary nebula has nothing to do with planets. Early astronomers named it that because it looked round in a small telescope.']}],
 tryit:'Play the Sun’s life, then switch to a massive star and play it again. They match until the hydrogen runs out.',
 note:'Sizes and times are compressed. A real red supergiant would be hundreds of times wider than the star it came from, and massive stars live much shorter lives. Star colours are made stronger than they would look.',
 quiz:[
  {q:'What makes an interstellar cloud collapse to form a star?',o:['Its own gravitational attraction','Magnetic repulsion','Air pressure','Nuclear fusion'],why:'Gravity pulls the gas and dust together, and the cloud heats up as it collapses.'},
  {q:'What is the final stage in the life of a star like the Sun?',o:['White dwarf','Neutron star','Black hole','Red supergiant'],why:'A star like the Sun becomes a red giant, then leaves a white dwarf inside a planetary nebula.'},
  {q:'What does a red supergiant do at the end of its life?',o:['Explodes as a supernova','Becomes a planetary nebula','Turns into a protostar','Cools into a red giant'],why:'Red supergiants come from massive stars, and they end in a supernova.'},
  {q:'When does a star leave its stable stage?',o:['When the hydrogen in its core runs low','When it has made its first helium','When its planets have formed','When it reaches one million years old'],why:'Hydrogen fusion in the core keeps the star stable. Without enough hydrogen the balance is lost.'},
  {q:'What might be left after a supernova?',o:['A neutron star or a black hole','A white dwarf or a red giant','A protostar or a planet','A comet or an asteroid'],why:'The core left behind is a neutron star, or a black hole if the star was massive enough.'}],
 exam:{marks:7,parts:[
  {q:'Describe how a stable star forms from an interstellar cloud.',points:['The cloud of gas and dust collapses under its own gravitational attraction.','Its temperature increases and it becomes a protostar.','It is stable when the inward gravitational force is balanced by the outward force due to the high temperature at its centre.']},
  {q:'Describe what happens to a star much more massive than the Sun after it runs out of hydrogen.',points:['It expands to form a red supergiant.','It explodes as a supernova.','It forms a nebula containing hydrogen and new heavier elements.','It leaves a neutron star or a black hole at its centre.']}]},
 see:[['Follow the Sun’s next 100 billion years','#future'],['Explore a pulsar','#motion/pulsar'],['Orbit a black hole','#motion/blackhole']]},

{id:'galaxies',course:'igcse',ref:'6.2.2 and 6.2.3',name:'Galaxies and light-years',scene:'galaxy',
 lead:'Space is so big that we measure it by how far light gets in a year.',
 controls:[{key:'years',label:'Years since the light left the Sun',min:0,max:60000,step:100,value:12000,format:'years'}],
 notes:[
  {h:'Galaxies',p:['Galaxies are each made up of many billions of stars. The Sun is a star in the galaxy known as the Milky Way.','The other stars in the Milky Way are much further away from the Earth than the Sun is.']},
  {h:'Light-years',p:['Astronomical distances can be measured in light-years. One light-year is the distance travelled in the vacuum of space by light in one year. It is a distance, not a time.']},
  {h:'In metres',sup:true,p:['One light-year is 9.5 × 10¹⁵ m. You can check this:'],tex:[T`3.0\times10^{8}\ \mathrm{m/s}\times3.15\times10^{7}\ \mathrm{s}\approx9.5\times10^{15}\ \mathrm{m}`]},
  {h:'How big',p:['The diameter of the Milky Way is about 100 000 light-years. It is one of many billions of galaxies that make up the Universe.','The nearest star after the Sun is about 4.2 light-years away. The Andromeda galaxy is about 2.5 million light-years away.']},
  {h:'Looking back in time',p:['We see Andromeda as it was 2.5 million years ago, because that is how long its light has been travelling.']}],
 tryit:'Play it and watch the ring of light spread from the Sun. After 25 000 years it reaches the centre of the galaxy.',
 note:'This galaxy is a model. Nobody has photographed the Milky Way from outside.',
 quiz:[
  {q:'What is a light-year?',o:['The distance light travels in one year','The time light takes to cross the Solar System','The time the Earth takes to orbit the Sun','The speed of light'],why:'It sounds like a time, but it is a distance: about 9.5 × 10¹⁵ m.'},
  {q:'What is a galaxy made of?',o:['Many billions of stars','Eight planets and a star','A single very large star','Only gas and dust'],why:'Galaxies are huge groups of billions of stars, along with gas and dust.'},
  {q:'What is the diameter of the Milky Way?',o:['About 100 000 light-years','About 100 light-years','About 4 light-years','About 100 billion light-years'],why:'Light would take about 100 000 years to cross it.'},
  {q:'A star is 4.2 light-years away. How far is that in metres?',o:['4.0 × 10¹⁶ m','4.0 × 10¹⁵ m','2.3 × 10¹⁵ m','1.3 × 10⁹ m'],why:'4.2 × 9.5 × 10¹⁵ m = 4.0 × 10¹⁶ m.'},
  {q:'Why do other stars look so much dimmer than the Sun?',o:['They are much further away','They are all much cooler','They do not give out light','They are inside other galaxies'],why:'Many stars give out more light than the Sun. They look faint because they are so far away.'}],
 exam:{marks:4,parts:[
  {q:'State what is meant by a light-year.',points:['The distance travelled by light in one year, in the vacuum of space.']},
  {q:'A star is 8.6 light-years from the Earth. Calculate this distance in metres.',points:['8.6 × 9.5 × 10¹⁵','8.2 × 10¹⁶ m']},
  {q:'State the approximate diameter of the Milky Way.',points:['100 000 light-years.']}]},
 see:[['Fly through the Milky Way','#universe/milky-way'],['Meet the Local Group','#universe/local-group']]},

{id:'universe',course:'igcse',ref:'6.2.3',name:'The expanding Universe',scene:'universe',
 lead:'Light from distant galaxies arrives stretched towards red. The further away they are, the faster they are moving away.',
 controls:[
  {key:'distance',label:'Distance to galaxy',min:50,max:3000,step:10,value:1000,format:'mly'},
  {key:'scale',label:'Expansion of space',min:1,max:2,step:.005,value:1,format:'times'}],
 notes:[
  {h:'Redshift',p:['Redshift is an increase in the observed wavelength of electromagnetic radiation emitted from receding stars and galaxies. Receding means moving away.','The light emitted from distant galaxies appears redshifted in comparison with light emitted on the Earth.']},
  {h:'What it tells us',p:['Redshift in the light from distant galaxies is evidence that the Universe is expanding, and it supports the Big Bang Theory. Go back in time and everything was much closer together.']},
  {h:'Microwaves from everywhere',sup:true,p:['Microwave radiation of a specific frequency is observed at all points in space around us. It is called cosmic microwave background radiation, or CMBR.','It was produced shortly after the Universe was formed. As the Universe expanded, this radiation was stretched into the microwave region.']},
  {h:'The Hubble constant',sup:true,p:['The speed v of a galaxy moving away from us comes from the change in wavelength of its light. The distance d of a far galaxy can be found from the brightness of a supernova in it. Their ratio is the Hubble constant:'],tex:[T`H_0=\frac{v}{d}\approx2.2\times10^{-18}\ \text{per second}`]},
  {h:'The age of the Universe',sup:true,p:['A galaxy at distance d moving at speed v has been travelling for a time d/v. This is an estimate of the age of the Universe, and it is evidence for the idea that all the matter and energy in it was once at a single point:'],tex:[T`\frac{d}{v}=\frac{1}{H_0}=\frac{1}{2.2\times10^{-18}}=4.5\times10^{17}\ \mathrm{s}`],after:['That is about 14 billion years.']},
  {h:'Watch out',warn:true,p:['We are not at the centre. Every galaxy sees the others moving away, like raisins in rising dough.']}],
 tryit:'Drag the distance up and watch the dark lines slide towards the red end. Then play the expansion.',
 note:'The marked galaxy’s speed uses the simple rule v = H₀d. The colours in the 3D view are exaggerated.',
 quiz:[
  {q:'What is redshift?',o:['An increase in the observed wavelength of light from a receding object','A decrease in the observed wavelength of light from a receding object','Light turning red as it passes through dust','An increase in the speed of light'],why:'Moving away stretches the wavelength we observe, towards the red end of the spectrum.'},
  {q:'What does the redshift of distant galaxies show?',o:['The Universe is expanding','The Universe is shrinking','Galaxies are cooling','The Earth is at the centre of the Universe'],why:'Distant galaxies are all moving away from us, which is what an expanding Universe looks like.'},
  {q:'Where does cosmic microwave background radiation come from?',o:['All directions in space','The centre of the Milky Way','The Sun','Distant supernovae only'],why:'It fills the whole Universe, because it was produced everywhere shortly after the Universe formed.'},
  {q:'A galaxy is 2.0 × 10²⁴ m away. H₀ is 2.2 × 10⁻¹⁸ per second. How fast is it moving away?',o:['4.4 × 10⁶ m/s','9.1 × 10⁴¹ m/s','1.1 × 10⁶ m/s','4.4 × 10⁴² m/s'],why:'v = H₀d = 2.2 × 10⁻¹⁸ × 2.0 × 10²⁴ = 4.4 × 10⁶ m/s.'},
  {q:'Which expression estimates the age of the Universe?',o:['1 / H₀','H₀','H₀ × d','v × d'],why:'d / v is the time a galaxy has been travelling, and that equals 1 / H₀.'}],
 exam:{marks:6,parts:[
  {q:'Explain how light from distant galaxies supports the Big Bang Theory.',points:['The light is redshifted (its observed wavelength is increased).','This shows that the galaxies are moving away from us.','So the Universe is expanding, and was once much smaller.']},
  {q:'A galaxy is moving away at 1.1 × 10⁷ m/s. It is 5.0 × 10²⁴ m away. Calculate a value for the Hubble constant, and use it to estimate the age of the Universe in seconds.',points:['H₀ = v / d = 1.1 × 10⁷ ÷ 5.0 × 10²⁴','2.2 × 10⁻¹⁸ per second','Age = 1 / H₀ = 4.5 × 10¹⁷ s']}]},
 see:[['Zoom out to the cosmic web','#universe/cosmic-web'],['See the observable universe','#universe/observable-universe']]},

{id:'candles',course:'alevel',ref:'25.1',name:'Standard candles',scene:'candles',
 lead:'Know how bright something really is, measure how bright it looks, and you know how far away it is.',
 controls:[
  {key:'distance',label:'Distance d',min:1,max:3,step:.01,value:2,format:'d'},
  {key:'luminosity',label:'Luminosity',min:.25,max:4,step:.05,value:1,format:'suns'}],
 notes:[
  {h:'Luminosity',p:['Luminosity L is the total power of radiation emitted by a star. Its unit is the watt. It belongs to the star and does not depend on where you stand.']},
  {h:'Radiant flux intensity',p:['Radiant flux intensity F is the power received per unit area, measured in W m⁻². At a distance d the power has spread over a sphere of area 4πd²:'],tex:[T`F=\frac{L}{4\pi d^2}`],after:['This is an inverse square law. Double the distance and F falls to a quarter.']},
  {h:'Standard candles',p:['A standard candle is an object of known luminosity. Type Ia supernovae and Cepheid variable stars are the usual examples.','Measure F here on Earth, use the known L, and rearrange:'],tex:[T`d=\sqrt{\frac{L}{4\pi F}}`],after:['This is how the distances to galaxies are found.']},
  {h:'Worked example',p:['A Cepheid has L = 4.0 × 10³⁰ W and F = 3.2 × 10⁻¹⁵ W m⁻². Then:'],tex:[T`d=\sqrt{\frac{4.0\times10^{30}}{4\pi\times3.2\times10^{-15}}}=1.0\times10^{22}\ \mathrm{m}`]},
  {h:'What we assume',p:['The star radiates equally in all directions, and nothing between it and us absorbs the light. Dust makes a star look fainter, so its distance would be overestimated.']}],
 tryit:'Slide d from 1 to 2 to 3 and count the squares. The same light covers 1, then 4, then 9.',
 quiz:[
  {q:'What is luminosity?',o:['The total power of radiation emitted by a star','The power received per unit area','The energy emitted per unit area','The brightness of a star seen from the Earth'],why:'Luminosity is a total power in watts. Power received per unit area is radiant flux intensity.'},
  {q:'The distance to a star is trebled. What happens to its radiant flux intensity?',o:['It falls to one ninth','It falls to one third','It falls to one sixth','It does not change'],why:'F is proportional to 1/d², so trebling d divides F by 9.'},
  {q:'What makes an object a standard candle?',o:['Its luminosity is known','Its distance is known','It has the same luminosity as the Sun','It does not vary'],why:'Known luminosity plus measured flux gives the distance.'},
  {q:'What are the units of radiant flux intensity?',o:['W m⁻²','W','J m⁻²','W m²'],why:'It is power divided by area.'},
  {q:'Dust absorbs some of the light from a standard candle, and this is ignored. The calculated distance will be:',o:['too large','too small','correct','zero'],why:'F is measured as too small, and d = √(L / 4πF) then comes out too large.'}],
 exam:{marks:6,parts:[
  {q:'State what is meant by a standard candle.',points:['An (astronomical) object of known luminosity.']},
  {q:'A supernova of luminosity 1.0 × 10³⁶ W is seen in a distant galaxy. Its radiant flux intensity at the Earth is 5.0 × 10⁻¹⁴ W m⁻². Calculate the distance to the galaxy.',points:['F = L / 4πd²','d² = 1.0 × 10³⁶ ÷ (4π × 5.0 × 10⁻¹⁴) = 1.6 × 10⁴⁸','d = 1.3 × 10²⁴ m']},
  {q:'Another supernova of the same type has one quarter of this flux. State and explain its distance compared with the first.',points:['Twice as far away.','F is proportional to 1/d² (for the same L).']}]},
 see:[['Find real stars and their distances','#universe/nearby-stars']]},

{id:'radii',course:'alevel',ref:'25.2',name:'Stellar radii',scene:'radii',
 lead:'A star is too far away to measure with a ruler. Its colour and its power give its size away.',
 controls:[
  {key:'temperature',label:'Surface temperature',min:3000,max:12000,step:50,value:5800,format:'kelvin'},
  {key:'radius',label:'Radius',min:.3,max:3,step:.01,value:1,format:'solar'}],
 notes:[
  {h:'Wien’s displacement law',p:['The wavelength at which a star’s spectrum peaks is inversely proportional to its surface temperature in kelvin:'],tex:[T`\lambda_{\max}\propto\frac{1}{T}`],after:['Hot stars peak at short wavelengths and look blue. Cool stars look red. Compare with a star you know to get T:']},
  {h:'Using it',tex:[T`\frac{T_2}{T_1}=\frac{\lambda_{\max,1}}{\lambda_{\max,2}}`],p:['The Sun peaks at 500 nm with a surface temperature of 5800 K. A star that peaks at 250 nm is therefore at 11 600 K.']},
  {h:'The Stefan–Boltzmann law',p:['The luminosity of a star depends on its surface area and very strongly on its temperature:'],tex:[T`L=4\pi\sigma r^2T^4`],after:['σ is the Stefan–Boltzmann constant, 5.67 × 10⁻⁸ W m⁻² K⁻⁴.']},
  {h:'Finding the radius',p:['Use Wien’s law for T, and the flux and distance for L. Then:'],tex:[T`r=\sqrt{\frac{L}{4\pi\sigma T^4}}`]},
  {h:'Worked example',p:['For the Sun, L = 3.83 × 10²⁶ W and T = 5800 K:'],tex:[T`r=\sqrt{\frac{3.83\times10^{26}}{4\pi\times5.67\times10^{-8}\times5800^4}}=6.9\times10^{8}\ \mathrm{m}`]}],
 tryit:'Double the radius and L goes up 4 times. Put it back, then raise T from 5800 K to 11 600 K and L goes up 16 times.',
 note:'The curve assumes that the star radiates as a black body. The star’s colour is made stronger than it would look.',
 quiz:[
  {q:'Star X peaks at 400 nm and star Y at 800 nm. How do their surface temperatures compare?',o:['X is twice as hot as Y','Y is twice as hot as X','X is four times as hot as Y','They are the same'],why:'λmax is proportional to 1/T, so half the wavelength means twice the temperature.'},
  {q:'A star’s temperature doubles and its radius stays the same. By what factor does its luminosity change?',o:['16','2','4','8'],why:'L is proportional to T⁴, and 2⁴ = 16.'},
  {q:'Two stars have the same temperature. One is 9 times as luminous. What is the ratio of their radii?',o:['3','9','81','1.7'],why:'With T fixed, L is proportional to r², so the ratio of radii is √9 = 3.'},
  {q:'In L = 4πσr²T⁴, what must the unit of T be?',o:['kelvin','degrees Celsius','either kelvin or degrees Celsius','joule'],why:'The law uses thermodynamic temperature.'},
  {q:'A red giant is cooler than the Sun but far more luminous. Why?',o:['Its surface area is much larger','It is closer to us','Its peak wavelength is shorter','It has more hydrogen'],why:'The r² factor is so large that it outweighs the smaller T⁴.'}],
 exam:{marks:6,parts:[
  {q:'The spectrum of the Sun peaks at 500 nm and its surface temperature is 5800 K. A star’s spectrum peaks at 290 nm. Calculate the star’s surface temperature.',points:['λmax T is constant, or T = 5800 × 500 ÷ 290','1.0 × 10⁴ K']},
  {q:'The luminosity of the star is 9.7 × 10²⁷ W. Calculate its radius.',points:['L = 4πσr²T⁴','r² = 9.7 × 10²⁷ ÷ (4π × 5.67 × 10⁻⁸ × (1.0 × 10⁴)⁴)','r = 1.2 × 10⁹ m']},
  {q:'State one assumption made in this calculation.',points:['The star radiates as a black body (or: it is a sphere with a uniform surface temperature).']}]},
 see:[['Follow a changing star','#future']]},

{id:'hubble',course:'alevel',ref:'25.3',name:'Hubble’s law',scene:'universe',
 lead:'Measure one shifted line in a galaxy’s spectrum and you have its speed. Hubble’s law turns that into the story of the Universe.',
 controls:[
  {key:'mpc',label:'Distance',min:10,max:900,step:5,value:300,format:'mpc'},
  {key:'h0',label:'Hubble constant',min:60,max:80,step:.5,value:68,format:'h0'}],
 notes:[
  {h:'Redshift',p:['The lines in the emission and absorption spectra of distant objects show an increase in wavelength from their known values. For a galaxy moving at a speed v much less than c:'],tex:[T`\frac{\Delta\lambda}{\lambda}\approx\frac{\Delta f}{f}\approx\frac{v}{c}`],after:['Δλ is the change from the wavelength measured in the laboratory, and λ is that laboratory wavelength.']},
  {h:'Why it means expansion',p:['Almost all distant galaxies are redshifted, in every direction, and the furthest ones the most. That is what we would see if all the galaxies are moving apart.']},
  {h:'Hubble’s law',p:['The recession speed of a galaxy is proportional to its distance:'],tex:[T`v\approx H_0d`],after:['Cambridge uses SI units, so v is in m s⁻¹, d is in m and H₀ is in s⁻¹.']},
  {h:'The Big Bang',p:['If galaxies are moving apart now, they were closer together in the past. Since v is proportional to d, going back a time 1/H₀ brings every galaxy to the same place at the same moment. The Universe began in a hot, dense state and has been expanding since.']},
  {h:'Worked example',p:['A line with a laboratory wavelength of 656 nm is seen at 672 nm. Then Δλ = 16 nm, and:'],tex:[T`v\approx\frac{16}{656}\times3.0\times10^{8}=7.3\times10^{6}\ \mathrm{m\,s^{-1}}`,T`d\approx\frac{v}{H_0}=\frac{7.3\times10^{6}}{2.2\times10^{-18}}=3.3\times10^{24}\ \mathrm{m}`]}],
 tryit:'Raise the Hubble constant. A faster expansion means less time since the Big Bang, so the age goes down.',
 note:'1 Mpc is 3.1 × 10²² m. You do not need megaparsecs for the Cambridge exam, but news stories use them.',
 quiz:[
  {q:'A line at 500 nm in the laboratory is seen at 510 nm from a galaxy. What is the galaxy’s speed?',o:['6.0 × 10⁶ m s⁻¹','3.0 × 10⁶ m s⁻¹','5.9 × 10⁷ m s⁻¹','1.5 × 10¹⁰ m s⁻¹'],why:'v = c Δλ/λ = 3.0 × 10⁸ × 10/500 = 6.0 × 10⁶ m s⁻¹.'},
  {q:'What does Hubble’s law state?',o:['Recession speed is proportional to distance','Recession speed is inversely proportional to distance','Redshift is the same for all galaxies','Galaxies move at a constant distance'],why:'v ≈ H₀d, so a galaxy twice as far away recedes twice as fast.'},
  {q:'What is the SI unit of the Hubble constant?',o:['s⁻¹','m s⁻¹','m','s'],why:'H₀ = v/d, and m s⁻¹ divided by m is s⁻¹.'},
  {q:'In Δλ/λ ≈ v/c, what is λ?',o:['The wavelength measured from a source at rest','The wavelength observed from the galaxy','The change in wavelength','The average of the two wavelengths'],why:'λ is the known laboratory value, and Δλ is how much it has changed.'},
  {q:'What does a graph of v against d for distant galaxies look like?',o:['A straight line through the origin with gradient H₀','A straight line through the origin with gradient 1/H₀','A curve that levels off','A horizontal line'],why:'v = H₀d has the form y = mx, so the gradient is H₀.'}],
 exam:{marks:7,parts:[
  {q:'A hydrogen line has a wavelength of 486 nm in the laboratory. In light from a galaxy it is 500 nm. Show that the galaxy’s speed of recession is about 9 × 10⁶ m s⁻¹.',points:['Δλ = 14 nm','v = cΔλ/λ = 3.0 × 10⁸ × 14 ÷ 486 = 8.6 × 10⁶ m s⁻¹']},
  {q:'The Hubble constant is 2.3 × 10⁻¹⁸ s⁻¹. Calculate the distance to the galaxy.',points:['d = v / H₀','3.8 × 10²⁴ m']},
  {q:'Explain how Hubble’s law leads to the Big Bang theory.',points:['Galaxies are moving apart (the Universe is expanding).','So in the past they were closer together.','Speed is proportional to distance, so all matter was once at one point (at the same time).']}]},
 see:[['See the cosmic web','#universe/cosmic-web']]},
];
export const LESSON_MAP=Object.fromEntries(LESSONS.map(l=>[l.id,l]));
