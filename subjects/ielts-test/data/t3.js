/* Fresh IELTS Test Room: Practice Test 3. Original material written for Fresh; not taken from any published test. */
(function (r) { (r.IELTS_TESTS = r.IELTS_TESTS || []).push({
  id: 't3', title: 'Practice Test 3',

  listening: { parts: [
    {
      context: 'You will hear a telephone conversation between an assistant at an adult education centre and a man who wants to join an evening course.',
      voices: { A: { name: 'Assistant', v: 'f' }, B: { name: 'Caller', v: 'm' } },
      script: [
        { s: 'A', t: `Good afternoon, Riverside Adult Education, Joanna speaking. How can I help you?` },
        { s: 'B', t: `Hello. I'd like to sign up for one of your evening courses, if there are still places. It's the photography course for beginners.` },
        { s: 'A', t: `Let me have a look. Yes, there are a few places left on the beginners' course. I can take your details over the phone now, if you like. Could I have your name, please?` },
        { s: 'B', t: `Sure. It's Thomas Kerridge. That's K-E-R-R-I-D-G-E.` },
        { s: 'A', t: `Thank you, Mr Kerridge. And what's your address?` },
        { s: 'B', t: `I've just moved, actually, so I need to remember the new one. I used to be on Oak Street, but now it's Flat 4, 27 Elm Road, in Ashford.` },
        { s: 'A', t: `Elm Road. Got it. We also ask for your occupation, just for our records.` },
        { s: 'B', t: `I worked in a bank for six years, but I retrained, and I'm a nurse now. That's partly why it has to be an evening course. My shifts finish at five.` },
        { s: 'A', t: `That's fine. Now, the course runs on two evenings, Tuesdays and Thursdays, and you choose one of them. Oh, I'm sorry, I've just seen that the Tuesday group is completely full. So it would have to be Thursday.` },
        { s: 'B', t: `Thursday suits me better anyway. When does it start?` },
        { s: 'A', t: `The Thursday group starts on 9 October and runs for ten weeks, finishing just before the winter break.` },
        { s: 'B', t: `And how much is it?` },
        { s: 'A', t: `The fee for the ten weeks is £165. Some people pay a £20 deposit now and the rest later, but you can pay the whole amount at once if you prefer.` },
        { s: 'B', t: `I'll pay it all now, I think. Do I need any special equipment? I'm not sure my phone is good enough.` },
        { s: 'A', t: `For this course the tutor asks everyone to bring a digital camera rather than a phone, because you'll be learning to change the settings by hand. It doesn't need to be an expensive one. Some people borrow one from a friend.` },
        { s: 'B', t: `My brother has one he never uses. I'll ask him. Anything else for the first evening?` },
        { s: 'A', t: `Just bring a notebook. The first session is mostly about how the camera works, and people like to write things down. You won't be taking photos until week two.` },
        { s: 'B', t: `Right. And where is it held? Is it in the main building?` },
        { s: 'A', t: `It is. Most of our art courses are in Room 8, but that's being repainted this term, so photography has moved to Room 12B on the first floor. There's a lift if you need it.` },
        { s: 'B', t: `12B. OK. Just one more thing. Is there anywhere to park?` },
        { s: 'A', t: `There's a small car park behind the building, but it fills up quickly in the evening. A lot of people use the supermarket car park across the road, which is free after six.` },
        { s: 'B', t: `That's useful to know.` },
        { s: 'A', t: `And finally, we always ask how people heard about the course. Was it from a friend, or did you see a poster?` },
        { s: 'B', t: `Well, my sister did one of your courses last year, but it was a pottery course. I found this one on your website when I was looking for something to do in the winter.` },
        { s: 'A', t: `Lovely. I'll put that down. You'll get an email confirming everything within the hour, Mr Kerridge.` },
        { s: 'B', t: `Thank you very much for your help.` }
      ],
      groups: [
        { type: 'completion', variant: 'form', instr: 'Complete the form below. Write ONE WORD AND/OR A NUMBER for each answer.', limit: { words: 1, number: true },
          title: 'Riverside Adult Education: course enrolment form',
          items: [
            { text: 'Surname: ____', a: ['Kerridge'], why: 'He spells it out: K-E-R-R-I-D-G-E.' },
            { text: 'Address: Flat 4, 27 ____ Road, Ashford', a: ['Elm'], why: 'He used to live on Oak Street, but "now it\'s Flat 4, 27 Elm Road".' },
            { text: 'Occupation: ____', a: ['nurse'], why: 'He worked in a bank before he retrained: "I\'m a nurse now".' },
            { text: 'Course evening: ____', a: ['Thursday', 'Thursdays'], why: 'The Tuesday group is full, "so it would have to be Thursday".' },
            { text: 'Start date: ____', a: ['9 October', 'October 9', '9th October', 'October 9th'], why: '"The Thursday group starts on 9 October".' },
            { text: 'Fee for the course: ____', a: ['£165', '165'], why: 'The fee is £165. £20 is only the deposit some people pay first.' },
            { text: 'Equipment: a ____ camera (not a phone)', a: ['digital'], why: 'The tutor asks everyone "to bring a digital camera rather than a phone".' },
            { text: 'Bring to the first session: a ____', a: ['notebook'], why: '"Just bring a notebook." Photos are not taken until week two.' },
            { text: 'Room: ____ (first floor)', a: ['12B'], why: 'Room 8 is being repainted, so photography "has moved to Room 12B".' },
            { text: 'Found the course on the ____', a: ['website'], why: 'His sister did a pottery course, but he "found this one on your website".' }
          ] }
      ]
    },
    {
      context: 'You will hear a warden giving a group of visitors an introduction to a wetland nature reserve.',
      voices: { W: { name: 'Warden', v: 'm' } },
      script: [
        { s: 'W', t: `Good morning, everyone, and welcome to Marshfield Wetland Reserve. My name is Owen, and I'm one of the wardens here. Before you set off, I'd like to tell you a little about the reserve and how to make the most of your visit.` },
        { s: 'W', t: `Some of you may know that this whole area was once a gravel quarry. When the digging stopped about thirty years ago, the pits filled with water, and people assumed they would simply become fishing lakes. In fact, it was a group of local birdwatchers who saw what the site could become. They raised the money to buy it, and the reserve has been run by a charity ever since. We get no money from the council, so the entrance fee and the café keep us going.` },
        { s: 'W', t: `Now, people often ask me what the best time of year is to visit. Spring is lovely, of course, with all the birds nesting, and the summer brings dragonflies. But if you ask the wardens, we'll all tell you the same thing: come in winter. That's when thousands of ducks and geese arrive from the north, and on a cold, clear morning the lakes are absolutely full of birds.` },
        { s: 'W', t: `A few rules, if I may. The paths are flat and suitable for wheelchairs, and you're welcome to bring children, but please keep them on the paths. Dogs aren't allowed on the reserve at all, I'm afraid, except assistance dogs, because they disturb the birds that nest on the ground. And while the hides are quiet places, you don't need to whisper the whole time. The main thing is not to bang the windows, because that sound carries across the water.` },
        { s: 'W', t: `We've recently made one change that I'm particularly pleased about. Until last year, the paths through the reed beds were closed from April to July to protect nesting birds. Now we've built a raised boardwalk, so those paths can stay open all year without disturbing anything underneath.` },
        { s: 'W', t: `Right, if you look at the map on the board here, I'll point out a few places. Just past the visitor centre is Heron Hide, the largest of our hides. It's the one I'd recommend for anyone who's new to birdwatching, because there's a volunteer in there every day to tell you what you're looking at, and there are telescopes you can use free of charge.` },
        { s: 'W', t: `Further along the main path you come to the Willow Hide. It's small and very quiet, and it looks over the reed beds. This is where you have the best chance of seeing an otter. They're shy animals, so you'll need patience, and early morning is best.` },
        { s: 'W', t: `If you turn left at the end of the lake, you'll reach the pond-dipping platform. This is really for families. Children can use our nets to catch tiny creatures from the pond and look at them under a magnifying glass, and then put them back, of course. The nets are kept in a box on the platform, so there's no need to bring your own.` },
        { s: 'W', t: `Beyond that is the wildflower meadow. There's nothing to book there and no building, but in summer it's full of butterflies, and there are benches all round the edge. It's a lovely spot for a picnic, and it's the only place on the reserve where we ask you to eat, so that food doesn't attract rats near the water.` },
        { s: 'W', t: `On the far side of the reserve is the Tower Hide, which is two floors high. From the top you can see right across all four lakes. It's the best place for photographs, but it is up a steep staircase, so it isn't suitable for everyone.` },
        { s: 'W', t: `And lastly, back here by the car park, there's the woodland trail. It's a short circular walk, about twenty minutes, and along the way you'll find nest boxes with small cameras inside. In spring you can watch the chicks on a screen at the end of the trail without disturbing them at all.` },
        { s: 'W', t: `So, that's the reserve. The café opens at ten, and I'll be in the visitor centre all day if you have any questions. Enjoy your visit.` }
      ],
      groups: [
        { type: 'mcq', instr: 'Choose the correct letter, A, B or C.', items: [
          { q: 'The reserve was created because', o: ['the council wanted to protect the area.', 'local birdwatchers saw its potential.', 'fishermen asked for the lakes to be kept.'], a: 1,
            why: '"It was a group of local birdwatchers who saw what the site could become." People expected fishing lakes, and the council gives no money.' },
          { q: 'The wardens think the best time to visit is', o: ['spring.', 'summer.', 'winter.'], a: 2,
            why: 'Spring and summer are mentioned, but "if you ask the wardens, we\'ll all tell you the same thing: come in winter".' },
          { q: 'What does the warden say about behaviour in the hides?', o: ['Visitors must stay completely silent.', 'Visitors should avoid banging the windows.', 'Children are not allowed inside.'], a: 1,
            why: '"You don\'t need to whisper the whole time. The main thing is not to bang the windows." Children are welcome.' },
          { q: 'Which change has the reserve made recently?', o: ['The reed-bed paths are now open all year.', 'Dogs are now allowed on some paths.', 'A new café has been built.'], a: 0,
            why: 'A raised boardwalk means "those paths can stay open all year". Dogs are still not allowed.' },
          { q: 'Visitors are asked to eat their food', o: ['in the café only.', 'in the wildflower meadow.', 'in the car park.'], a: 1,
            why: 'The meadow is "the only place on the reserve where we ask you to eat".' }
        ] },
        { type: 'match', variant: 'match', instr: 'What does the warden say about each of the following places? Choose FIVE answers from the box and write the correct letter, A to G, next to each place.', reuse: false,
          options: [
            { k: 'A', t: 'is the best place to see otters' },
            { k: 'B', t: 'has equipment that visitors can use for free' },
            { k: 'C', t: 'lets visitors watch young birds on a screen' },
            { k: 'D', t: 'is closed for part of the year' },
            { k: 'E', t: 'gives the widest view of the reserve' },
            { k: 'F', t: 'is mainly intended for families with children' },
            { k: 'G', t: 'must be booked in advance' }
          ],
          items: [
            { q: 'Heron Hide', a: 'B', why: 'There are "telescopes you can use free of charge" and a volunteer to help.' },
            { q: 'Willow Hide', a: 'A', why: '"This is where you have the best chance of seeing an otter."' },
            { q: 'Pond-dipping platform', a: 'F', why: '"This is really for families." The nets are provided.' },
            { q: 'Tower Hide', a: 'E', why: '"From the top you can see right across all four lakes."' },
            { q: 'Woodland trail', a: 'C', why: 'The nest boxes have cameras, and "you can watch the chicks on a screen".' }
          ] }
      ]
    },
    {
      context: 'You will hear two students, Hana and Sam, talking to their tutor, Dr Price, about a research project on food waste in their college canteen.',
      voices: { T: { name: 'Dr Price', v: 'f' }, H: { name: 'Hana', v: 'f' }, S: { name: 'Sam', v: 'm' } },
      script: [
        { s: 'T', t: `Come in, both of you. So, you've sent me your plan for the food waste project. Tell me how it's going.` },
        { s: 'H', t: `Well, we've finished the first week of measuring. Every day after lunch we weighed what was left on the plates that came back to the kitchen.` },
        { s: 'T', t: `And what surprised you most?` },
        { s: 'S', t: `I expected the biggest waste to be vegetables, because, you know, students. But vegetables were actually quite low. The thing that was left most often was bread. The canteen gives everyone a roll with their meal whether they ask for it or not, and about half of them come back untouched.` },
        { s: 'H', t: `And the amount varied a lot from day to day. On Fridays the waste was almost double, but we think that's because the Friday menu is fish, and a lot of people don't like it.` },
        { s: 'T', t: `That's interesting. One week is quite short, though. Are you going to carry on measuring?` },
        { s: 'S', t: `We'd planned to do one more week, but now we think three more would be better, so we've got a whole month. It's the only way to tell whether Fridays are really different or just a one-off.` },
        { s: 'T', t: `I agree. Now, the other part of your plan was a questionnaire for students. How is that coming along?` },
        { s: 'H', t: `We've written it, but we're not sure how to give it out. Sam wanted to put it online.` },
        { s: 'S', t: `It's quicker, and the answers are counted automatically.` },
        { s: 'H', t: `But I'm worried that only the people who care about waste will bother to fill it in. If we stand by the canteen door at lunchtime with paper copies, we'll get a much wider range of people.` },
        { s: 'T', t: `Hana has a point. A self-selected sample can be very misleading. It takes longer, but I think the paper version is the right choice for this project.` },
        { s: 'S', t: `OK, I'm convinced. Paper it is.` },
        { s: 'T', t: `What are you hoping to find out from the questionnaire?` },
        { s: 'H', t: `Mainly why people leave food. We've got questions about portion size and about whether they like the taste. We had a question about price as well, but we took it out, because the price doesn't really change how much people leave.` },
        { s: 'S', t: `And we added one about time. Some students only have twenty minutes for lunch, and we think that might be a bigger reason than anyone realises.` },
        { s: 'T', t: `Good. Now, let's think about the final report. Have you decided who is doing what?` },
        { s: 'S', t: `Roughly. I'm going to do the graphs, because I'm better with the spreadsheet software.` },
        { s: 'H', t: `And I'll write the introduction, explaining why food waste matters. I've already found some good sources for that.` },
        { s: 'T', t: `What about the interview with the canteen manager? Who's arranging that?` },
        { s: 'S', t: `We'll both go, because one of us needs to take notes. But Hana's going to contact her, since she's met her before.` },
        { s: 'H', t: `Yes, I'll email her this week.` },
        { s: 'T', t: `And the recommendations at the end?` },
        { s: 'H', t: `We thought we'd write those together, once we have all the results. It wouldn't make sense for one person to decide.` },
        { s: 'T', t: `Sensible. One last thing: the presentation to the class. I'd keep that short, no more than ten minutes, and focus on one or two clear findings.` },
        { s: 'S', t: `The bread, definitely. Everyone will be surprised by that.` }
      ],
      groups: [
        { type: 'mcq', instr: 'Choose the correct letter, A, B or C.', items: [
          { q: 'What was the food most often left on plates?', o: ['vegetables', 'bread', 'fish'], a: 1,
            why: 'Sam expected vegetables, but "the thing that was left most often was bread". Fish explains the Friday figures only.' },
          { q: 'Why do the students think waste was higher on Fridays?', o: ['Fewer students eat in the canteen that day.', 'The portions are larger on Fridays.', 'Many students dislike the main dish that day.'], a: 2,
            why: '"The Friday menu is fish, and a lot of people don\'t like it."' },
          { q: 'How much longer will they continue measuring?', o: ['one week', 'three weeks', 'a month'], a: 1,
            why: 'They had planned one more week, "but now we think three more would be better". The whole study, with the first week, will then be a month.' },
          { q: 'Why does the tutor prefer paper questionnaires?', o: ['They will reach a more varied group of students.', 'They are faster to analyse.', 'Students are more honest on paper.'], a: 0,
            why: 'Hana says an online survey would reach only those who care about waste; at the door they will "get a much wider range of people", and the tutor agrees that a self-selected sample misleads.' }
        ] },
        { type: 'multi', instr: 'Choose TWO letters, A to E.', q: 'Which TWO topics will the final questionnaire ask about?',
          o: ['the price of meals', 'the size of portions', 'the variety of dishes', 'the time students have for lunch', 'the cleanliness of the canteen'], a: [1, 3],
          why: 'They have questions about portion size and taste, and Sam "added one about time". The question about price was taken out.' },
        { type: 'match', variant: 'match', instr: 'Who will be responsible for each of the following tasks? Write the correct letter, A, B or C, next to each task. You may use any letter more than once.', reuse: true,
          options: [{ k: 'A', t: 'Hana' }, { k: 'B', t: 'Sam' }, { k: 'C', t: 'both Hana and Sam' }],
          items: [
            { q: 'making the graphs', a: 'B', why: 'Sam: "I\'m going to do the graphs, because I\'m better with the spreadsheet software."' },
            { q: 'writing the introduction', a: 'A', why: 'Hana: "I\'ll write the introduction".' },
            { q: 'contacting the canteen manager', a: 'A', why: 'They will both go to the interview, but "Hana\'s going to contact her".' },
            { q: 'writing the recommendations', a: 'C', why: '"We thought we\'d write those together".' }
          ] }
      ]
    },
    {
      context: 'You will hear part of a lecture about why cities are warmer than the countryside around them.',
      voices: { L: { name: 'Lecturer', v: 'f' } },
      script: [
        { s: 'L', t: `Good morning. Today I want to look at a feature of city climates that affects millions of people and that is likely to matter more and more as the world warms. It's known as the urban heat island: the simple fact that a city is usually warmer than the countryside around it.` },
        { s: 'L', t: `The effect is not a new discovery. In the early nineteenth century, an English chemist called Luke Howard, who is better remembered today for giving clouds their names, kept careful temperature records in and around London. He noticed that the city was regularly warmer than the surrounding fields, and that the difference was greatest not during the day, as you might expect, but at night.` },
        { s: 'L', t: `So why does this happen? There are several causes, and they work together. The first is the materials that cities are built from. Roads, pavements and roofs are often dark in colour, and materials such as asphalt and concrete absorb a great deal of the sun's energy during the day. They then release that stored heat slowly after sunset, which is why the city stays warm long into the night.` },
        { s: 'L', t: `The second cause is the shape of the city. Where tall buildings line narrow streets, they form what are called urban canyons. Heat radiating from the ground is trapped between the walls instead of escaping to the sky, and the buildings also slow down the wind that might otherwise carry the warm air away.` },
        { s: 'L', t: `The third cause is a lack of vegetation. In the countryside, plants release water through their leaves, and as that water evaporates it cools the air, in much the same way as sweat cools your skin. Replace fields and trees with hard surfaces, and you lose that natural cooling. Rain also drains away quickly into pipes instead of soaking into the soil, so there is less water to evaporate.` },
        { s: 'L', t: `Finally, cities produce heat themselves. Vehicles, factories and, ironically, air-conditioning units all give off waste heat. Air conditioning is a particular problem, because the hotter the city becomes, the more people use it, and the more heat is pumped into the streets outside.` },
        { s: 'L', t: `Why does this matter? Above all, it matters for health. During a heatwave, a city that cannot cool down at night gives people's bodies no chance to recover, and elderly people living alone are among those most at risk. There is also an economic cost, because the demand for electricity rises sharply.` },
        { s: 'L', t: `So what can be done? One of the cheapest solutions is the so-called cool roof. Simply painting a roof white, or covering it with a reflective material, means that much more sunlight is reflected rather than absorbed. Some cities now require cool roofs on new buildings.` },
        { s: 'L', t: `A second approach is the green roof, where the roof is covered with soil and plants. These are more expensive to build, but they do more than cool the building: they also hold rainwater and provide a home for insects.` },
        { s: 'L', t: `At street level, the most effective measure is probably the oldest one: planting trees. A tree cools in two ways at once, through shade and through the water it releases. Researchers have found that a street with a full canopy of trees can be several degrees cooler in summer than a similar street without one. The difficulty is that trees take many years to grow, so planting has to start long before the benefit is felt.` },
        { s: 'L', t: `Next week we'll look at how some cities have combined these approaches, and at the question of who should pay for them.` }
      ],
      groups: [
        { type: 'completion', variant: 'note', instr: 'Complete the notes below. Write ONE WORD ONLY for each answer.', limit: { words: 1 },
          title: 'The urban heat island',
          items: [
            { text: 'Luke Howard is best known for naming ____.', a: ['clouds'], why: 'He "is better remembered today for giving clouds their names".' },
            { text: 'He found that the difference in temperature was greatest at ____.', a: ['night'], why: 'The difference was greatest "not during the day, as you might expect, but at night".' },
            { text: 'Roads, pavements and roofs are often ____ in colour, so they absorb a lot of energy.', a: ['dark'], why: '"Roads, pavements and roofs are often dark in colour", and they release the stored heat slowly after sunset.' },
            { text: 'Tall buildings along narrow streets form urban ____.', a: ['canyons'], why: 'They "form what are called urban canyons".' },
            { text: 'Buildings also reduce the ____, which could carry warm air away.', a: ['wind'], why: 'The buildings "slow down the wind that might otherwise carry the warm air away".' },
            { text: 'Water released by plants cools the air as it ____.', a: ['evaporates'], why: '"As that water evaporates it cools the air".' },
            { text: 'Waste heat comes from vehicles, factories and air-____ units.', a: ['conditioning'], why: '"Vehicles, factories and, ironically, air-conditioning units all give off waste heat."' },
            { text: 'In heatwaves, ____ people living alone are among those most at risk.', a: ['elderly'], why: '"Elderly people living alone are among those most at risk."' },
            { text: 'Cool roofs are painted white or covered with a ____ material.', a: ['reflective'], why: '"Covering it with a reflective material".' },
            { text: 'Green roofs also hold rainwater and give a home to ____.', a: ['insects'], why: 'They "hold rainwater and provide a home for insects".' }
          ] }
      ]
    }
  ] },

  reading: { passages: [
    {
      title: 'The long road to the modern bicycle',
      paras: [
        { k: 'A', t: `The bicycle seems such a simple machine that it is easy to assume it was invented all at once. In fact, the familiar design took most of the nineteenth century to emerge, and it passed through several forms that look strange today. Each stage solved one problem and created another, and the story shows how inventions often develop through a series of small, practical improvements rather than a single flash of genius.` },
        { k: 'B', t: `The first machine that could fairly be called a bicycle was built in 1817 by Karl Drais, a forestry official in the German city of Mannheim. His "running machine" had two wheels in a line, a seat and a way of steering the front wheel, but no pedals. The rider sat astride it and pushed along the ground with his feet, rather like a child on a modern balance bike. Some historians have suggested that Drais was looking for an alternative to the horse after a series of poor harvests had made animal feed expensive, though there is no direct evidence of his reasons. The machine enjoyed a brief fashion among wealthy young men, but it was heavy, it was hard on shoes, and riders who used the pavement to avoid rough roads soon found themselves banned from doing so in several cities.` },
        { k: 'C', t: `For several decades, interest moved to machines with three or four wheels. Then, in the 1860s, makers in France began to attach pedals and cranks directly to the front wheel. The result, known as the velocipede, could at last be ridden with the feet off the ground. It was a sensation, and riding schools opened in Paris and other cities. Yet it earned the nickname "boneshaker" in English, and for good reason: it had a heavy iron frame and wooden wheels with iron tyres, and on the cobbled streets of the time the ride was extremely uncomfortable.` },
        { k: 'D', t: `Because the pedals were fixed to the front wheel, one turn of the pedals produced exactly one turn of the wheel. The only way to go faster, therefore, was to make the front wheel bigger, and in the 1870s makers did just that. The high-wheeler, later called the penny-farthing, could have a front wheel more than a metre and a half across, with a tiny wheel behind. It was lighter and faster than the boneshaker, and on smooth roads it was a thrilling machine. But the rider sat high above the front wheel, and a sudden stop could throw him forward over the handlebars, an accident so common that it acquired its own name, "taking a header". The high-wheeler was, in effect, a machine for daring young men.` },
        { k: 'E', t: `The solution came from England in the 1880s. The "safety bicycle", of which John Kemp Starley's Rover of 1885 was the most influential example, had two wheels of similar size and a chain that connected the pedals to the rear wheel. Because the chain could turn the back wheel faster than the pedals turned, the wheel no longer needed to be enormous. The rider sat lower, between the wheels, and could put a foot down easily. Only one important problem remained: solid rubber tyres still gave a hard ride.` },
        { k: 'F', t: `That was solved in 1888, when John Boyd Dunlop, a vet working in Belfast, made air-filled tyres for his young son's tricycle. Dunlop was not the first person to have the idea, and his patent was later found to be invalid because an earlier one existed, but his tyres reached the market at exactly the right moment. Combined with the safety bicycle, the pneumatic tyre produced a machine that was comfortable, safe and fast, and its basic design has hardly changed since.` },
        { k: 'G', t: `The result was a cycling boom in the 1890s, and its effects reached far beyond transport. For the first time, ordinary people could travel several miles cheaply and under their own power. The bicycle had a particular significance for women, who adopted it enthusiastically, and the need to ride comfortably encouraged a move towards less restrictive clothing. In 1896 the American campaigner Susan B. Anthony remarked that the bicycle had done more to emancipate women than anything else in the world. It is a striking claim for a machine that had begun, eighty years earlier, as a wooden frame pushed along by its rider's feet.` }
      ],
      groups: [
        { type: 'tfng', variant: 'tfng', instr: 'Do the following statements agree with the information given in the passage? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.', items: [
          { q: 'Karl Drais\'s machine was moved forward by the rider\'s feet pushing against the ground.', a: 'T', why: 'Paragraph B: "The rider sat astride it and pushed along the ground with his feet".' },
          { q: 'Drais wrote that he built his machine because horses had become too expensive to feed.', a: 'F', why: 'Paragraph B: this is only a suggestion by "some historians", and "there is no direct evidence of his reasons".' },
          { q: 'Riders of Drais\'s machine were not allowed to use the pavement in some cities.', a: 'T', why: 'Paragraph B: riders who used the pavement "soon found themselves banned from doing so in several cities".' },
          { q: 'The velocipede was first made in Germany.', a: 'F', why: 'Paragraph C: "makers in France began to attach pedals and cranks directly to the front wheel".' },
          { q: 'Riding schools in Paris taught more women than men.', a: 'NG', why: 'Paragraph C says riding schools opened in Paris, but nothing about who their pupils were.' },
          { q: 'The high-wheeler was faster than the boneshaker.', a: 'T', why: 'Paragraph D: "It was lighter and faster than the boneshaker".' },
          { q: 'Starley\'s Rover was the first bicycle to use a chain.', a: 'NG', why: 'Paragraph E calls the Rover "the most influential example" of the safety bicycle, but does not say whether it was the first with a chain.' }
        ] },
        { type: 'completion', variant: 'note', instr: 'Complete the notes below. Choose ONE WORD ONLY from the passage for each answer.', limit: { words: 1 },
          title: 'From the boneshaker to the safety bicycle',
          items: [
            { text: 'The boneshaker had a frame made of ____ and wooden wheels.', a: ['iron'], why: 'Paragraph C: "it had a heavy iron frame and wooden wheels".' },
            { text: 'On the high-wheeler, a sudden stop could throw the rider over the ____.', a: ['handlebars'], why: 'Paragraph D: "a sudden stop could throw him forward over the handlebars".' },
            { text: 'On the safety bicycle, the pedals turned the ____ wheel by means of a chain.', a: ['rear'], why: 'Paragraph E: "a chain that connected the pedals to the rear wheel".' },
            { text: 'Even the safety bicycle gave a hard ride because of its solid ____ tyres.', a: ['rubber'], why: 'Paragraph E: "solid rubber tyres still gave a hard ride".' },
            { text: 'Dunlop first made air-filled tyres for a ____ ridden by his son.', a: ['tricycle'], why: 'Paragraph F: "for his young son\'s tricycle".' },
            { text: 'Dunlop\'s ____ turned out not to be valid because of an earlier one.', a: ['patent'], why: 'Paragraph F: "his patent was later found to be invalid because an earlier one existed".' }
          ] }
      ]
    },
    {
      title: 'Bringing back the dark',
      paras: [
        { k: 'A', t: `For almost all of human history, night was dark. Away from a fire or a candle, people looked up at a sky crowded with stars, and the pale band of the Milky Way was a familiar sight to anyone who stepped outside. Today, for a large share of the world's population, that view has gone. The glow of streetlights, buildings and advertising spreads upwards and outwards, and over many cities the night sky is a dull orange or grey in which only the brightest stars can be seen. This brightening of the night sky, known as skyglow, is the most visible form of what has come to be called light pollution.` },
        { k: 'B', t: `For astronomers, the problem became obvious early. Many observatories built in the first half of the twentieth century near growing cities found their views slowly washed out, and new telescopes have increasingly been placed on remote mountains far from any town. To help observers describe the conditions at a site, the American amateur astronomer John Bortle published a nine-point scale in 2001, running from class 1, an excellent dark site, to class 9, the sky of an inner city. Few people in wealthy countries now live anywhere near a class 1 sky.` },
        { k: 'C', t: `It would be easy to treat the loss of the stars as an aesthetic matter, a pity but no more. Biologists, however, have shown that artificial light at night has real effects on living things. Many animals rely on the natural cycle of light and dark to time their behaviour. Sea turtle hatchlings, for example, emerge from their nests at night and find the sea by heading towards the brightest horizon, which on a natural beach is the sky over the water. On a beach backed by hotels and roads, many crawl the wrong way. Migrating birds, which often fly at night, can be drawn towards brightly lit buildings and collide with them, and vast numbers of insects die circling streetlights.` },
        { k: 'D', t: `Humans are not exempt. Our bodies also follow a daily rhythm, and light in the evening, particularly light with a strong blue component, suppresses the hormone melatonin, which helps to prepare us for sleep. Researchers are still debating how much outdoor lighting, as opposed to screens and indoor lights, contributes to poor sleep, but few doubt that the modern night is brighter than our biology expects.` },
        { k: 'E', t: `Paradoxically, one of the technologies that should have helped has in some places made matters worse. Light-emitting diodes, or LEDs, use far less electricity than older street lamps, and many cities have replaced their lighting to cut costs and carbon emissions. But early LED streetlights often gave a harsh, bluish-white light, and because lighting became so cheap to run, some places simply installed more of it. The money saved on each lamp was, in effect, spent on brightness.` },
        { k: 'F', t: `The encouraging news is that light pollution is unusually easy to reduce. Unlike many forms of pollution, it disappears the moment the source is switched off or redirected. Much of it comes from fittings that send light sideways or upwards, where it is not needed. A shielded fitting, which directs all its light downwards onto the road or path, can light the ground just as well while adding far less to the glow of the sky. Using warmer colours of light, and dimming or switching off lights in the small hours when streets are empty, reduces the problem further.` },
        { k: 'G', t: `Some communities have gone further and made darkness something to be proud of. In 2001, Flagstaff in Arizona, a city with a long history of astronomy, was recognised as the world's first International Dark Sky City, after decades of local rules on outdoor lighting. Since then, many parks and reserves around the world have sought similar recognition, and some now attract visitors who travel specifically to see a truly dark sky. What was once ordinary has become, for many people, a rare and memorable experience.` }
      ],
      groups: [
        { type: 'match', variant: 'headings', instr: 'The passage has seven paragraphs, A to G. Choose the correct heading for paragraphs B to G from the list of headings below.', reuse: false,
          options: [
            { k: 'i', t: 'Effects on human health' },
            { k: 'ii', t: 'A problem that can be quickly reversed' },
            { k: 'iii', t: 'The first group to notice the change' },
            { k: 'iv', t: 'Why darkness costs more than light' },
            { k: 'v', t: 'More than a question of beauty' },
            { k: 'vi', t: 'An efficient solution with an unexpected result' },
            { k: 'vii', t: 'Places that value the dark' },
            { k: 'viii', t: 'A new law for every country' }
          ],
          items: [
            { q: 'Paragraph B', a: 'iii', why: 'Paragraph B: "For astronomers, the problem became obvious early."' },
            { q: 'Paragraph C', a: 'v', why: 'Paragraph C: it is "easy to treat the loss of the stars as an aesthetic matter", but light at night "has real effects on living things".' },
            { q: 'Paragraph D', a: 'i', why: 'Paragraph D is about melatonin and human sleep: "Humans are not exempt."' },
            { q: 'Paragraph E', a: 'vi', why: 'Paragraph E: LEDs save electricity, but "the money saved on each lamp was, in effect, spent on brightness".' },
            { q: 'Paragraph F', a: 'ii', why: 'Paragraph F: light pollution "disappears the moment the source is switched off or redirected".' },
            { q: 'Paragraph G', a: 'vii', why: 'Paragraph G: communities that have "made darkness something to be proud of".' }
          ] },
        { type: 'mcq', instr: 'Choose the correct letter, A, B, C or D.', items: [
          { q: 'What does the writer say about the Bortle scale?', o: ['It was designed by a professional observatory.', 'It describes how dark the sky is at a particular place.', 'It is used to decide where cities may be built.', 'It shows that most people live under class 1 skies.'], a: 1,
            why: 'Paragraph B: it helps "observers describe the conditions at a site", from an excellent dark site to an inner-city sky. Bortle was an amateur, and few people live near a class 1 sky.' },
          { q: 'Sea turtle hatchlings go the wrong way because', o: ['they emerge during the day.', 'the sand on developed beaches is too hot.', 'they move towards the brightest horizon.', 'their nests are destroyed by building work.'], a: 2,
            why: 'Paragraph C: they find the sea "by heading towards the brightest horizon", so lights behind a beach mislead them.' },
          { q: 'What does the writer say about the link between outdoor lighting and poor sleep?', o: ['It has been firmly established.', 'It is still being discussed by researchers.', 'It affects only people who use screens.', 'It has been shown not to exist.'], a: 1,
            why: 'Paragraph D: "Researchers are still debating how much outdoor lighting ... contributes to poor sleep".' },
          { q: 'Why was Flagstaff given its recognition?', o: ['It had controlled outdoor lighting for many years.', 'It built the first observatory in Arizona.', 'It switched off all its streetlights.', 'It attracted the most tourists.'], a: 0,
            why: 'Paragraph G: it was recognised "after decades of local rules on outdoor lighting".' }
        ] },
        { type: 'completion', variant: 'summary', instr: 'Complete the summary below. Choose ONE WORD ONLY from the passage for each answer.', limit: { words: 1 },
          title: 'Reducing light pollution',
          items: [
            { text: 'Much light pollution comes from fittings that send light sideways or upwards. A ____ fitting sends all its light down onto the ground.', a: ['shielded'], why: 'Paragraph F: "A shielded fitting, which directs all its light downwards".' },
            { text: 'Choosing ____ colours of light also helps.', a: ['warmer'], why: 'Paragraph F: "Using warmer colours of light".' },
            { text: 'So does dimming or switching off lights in the small hours, when the streets are ____.', a: ['empty'], why: 'Paragraph F: "in the small hours when streets are empty".' }
          ] }
      ]
    },
    {
      title: 'Who looks after what everyone owns?',
      paras: [
        { k: 'A', t: `In 1968 the American ecologist Garrett Hardin published an essay in the journal Science with a memorable title: "The Tragedy of the Commons". His argument was built around a simple picture. Imagine a pasture open to all, on which a number of herders graze their cattle. Each herder gains the full benefit of adding one more animal, while the cost of the extra grazing is shared by everyone. Each, acting sensibly from his own point of view, therefore keeps adding animals, until the pasture is ruined for all. Freedom in a commons, Hardin concluded, brings ruin to all.` },
        { k: 'B', t: `The idea was not entirely new. More than a century earlier, in 1833, the English economist William Forster Lloyd had used the example of common grazing land in a lecture on population, and Hardin acknowledged his debt. But Hardin's essay arrived at a moment of growing alarm about overfishing, pollution and population growth, and its central image proved extraordinarily powerful. It seemed to explain why fish stocks collapsed, why rivers were poisoned and why forests disappeared.` },
        { k: 'C', t: `Hardin's own conclusion was that a commons could be saved in only two ways. Either it must be divided up and turned into private property, so that each owner bears the cost of his own overuse, or it must be controlled by an outside authority, usually the state, with the power to set and enforce limits. For decades, much policy on natural resources followed this line of thinking, and in many parts of the world traditional shared lands were either fenced off for private owners or taken over by government agencies.` },
        { k: 'D', t: `The most influential challenge to this view came from the American political economist Elinor Ostrom. Ostrom did not deny that commons could be destroyed; plenty clearly had been. What she questioned was the assumption that the people who use a shared resource are trapped, unable to escape the tragedy without help from outside. Rather than starting with a model, she started with cases, gathering detailed studies of communities around the world that had managed shared resources, sometimes for centuries.` },
        { k: 'E', t: `The examples she collected were varied. In the Swiss village of Törbel, farmers had grazed cattle on communal alpine meadows for hundreds of years under rules that, among other things, limited the number of cows each family could send up to the summer pastures to the number it could feed through the winter. In Japan, villages managed shared forests and meadows with detailed rules about who could cut what and when. In parts of Spain, irrigation communities shared water from rivers according to long-standing customs, with their own officials to settle disputes. None of these communities had turned the resource into private property, and none relied mainly on a distant government. Yet the resources had survived.` },
        { k: 'F', t: `From these and many other cases, Ostrom drew out a set of what she called design principles: features that long-lasting commons tended to share. The boundaries of the resource, and the group entitled to use it, were clearly defined. The rules suited local conditions, and the people affected by them had a say in making and changing them. Use was monitored, often by the users themselves, and those who broke the rules faced penalties that started small and grew for repeated offences. There were cheap and quick ways of settling conflicts, and outside authorities recognised the community's right to organise itself.` },
        { k: 'G', t: `Ostrom's work, summarised in her 1990 book Governing the Commons, changed the debate, and in 2009 she became the first woman to receive the Nobel Memorial Prize in Economic Sciences. Her findings did not mean that every shared resource can be left to its users. Her principles fit best with small communities whose members know one another and depend on the same resource for a long time. Problems such as the pollution of the atmosphere, shared by billions of people who will never meet, are far harder to manage in this way.` },
        { k: 'H', t: `In my view, the lasting lesson of this debate is not that Hardin was simply wrong. His picture captures something real about how individual choices can add up to collective harm. Where he went too far was in treating it as an iron law. The evidence suggests that people are capable of far more cooperation than his herders, and that policies which ignore existing local arrangements can destroy the very institutions that were keeping a resource alive. Before deciding that a commons needs an owner or a ruler, it is worth asking whether its users have already found a better answer.` }
      ],
      groups: [
        { type: 'match', variant: 'features', instr: 'Look at the following statements and the list of people below. Match each statement with the correct person, A, B or C. You may use any letter more than once.', reuse: true,
          options: [{ k: 'A', t: 'William Forster Lloyd' }, { k: 'B', t: 'Garrett Hardin' }, { k: 'C', t: 'Elinor Ostrom' }],
          items: [
            { q: 'used the example of shared grazing land in a lecture about population', a: 'A', why: 'Paragraph B: in 1833, Lloyd "had used the example of common grazing land in a lecture on population".' },
            { q: 'argued that a commons should be privatised or controlled by the state', a: 'B', why: 'Paragraph C: Hardin\'s "own conclusion" was private property or "an outside authority, usually the state".' },
            { q: 'based conclusions on studies of real communities rather than on a model', a: 'C', why: 'Paragraph D: "Rather than starting with a model, she started with cases".' },
            { q: 'identified features shared by commons that lasted a long time', a: 'C', why: 'Paragraph F: Ostrom\'s "design principles: features that long-lasting commons tended to share".' },
            { q: 'wrote in a period of public concern about the environment and population', a: 'B', why: 'Paragraph B: Hardin\'s essay "arrived at a moment of growing alarm about overfishing, pollution and population growth".' }
          ] },
        { type: 'completion', variant: 'sentence', instr: 'Complete the sentences below. Choose NO MORE THAN TWO WORDS from the passage for each answer.', limit: { words: 2 },
          items: [
            { text: 'In Törbel, each family could send to the summer pastures only as many cows as it could feed during the ____.', a: ['winter'], why: 'Paragraph E: the number "it could feed through the winter".' },
            { text: 'In parts of Spain, irrigation communities had their own ____ to settle disputes.', a: ['officials'], why: 'Paragraph E: "with their own officials to settle disputes".' },
            { text: 'Under Ostrom\'s principles, penalties for breaking the rules start small and increase for ____.', a: ['repeated offences'], why: 'Paragraph F: penalties "that started small and grew for repeated offences".' },
            { text: 'Ostrom\'s ideas work best for small communities whose members ____ one another.', a: ['know'], why: 'Paragraph G: "small communities whose members know one another".' }
          ] },
        { type: 'tfng', variant: 'ynng', instr: 'Do the following statements agree with the views of the writer in the passage? Write YES if the statement agrees with the views of the writer, NO if the statement contradicts the views of the writer, or NOT GIVEN if it is impossible to say what the writer thinks about this.', items: [
          { q: 'Hardin\'s picture of the commons describes nothing that happens in reality.', a: 'N', why: 'Paragraph H: "His picture captures something real about how individual choices can add up to collective harm."' },
          { q: 'Hardin was wrong to present the tragedy of the commons as a rule without exceptions.', a: 'Y', why: 'Paragraph H: "Where he went too far was in treating it as an iron law."' },
          { q: 'Ostrom\'s design principles could easily solve the problem of atmospheric pollution.', a: 'N', why: 'Paragraph G: such problems "are far harder to manage in this way".' },
          { q: 'Governments should pay communities to manage their own resources.', a: 'NG', why: 'The writer says outside authorities should recognise communities and not destroy their arrangements, but says nothing about paying them.' },
          { q: 'Policies that ignore local arrangements can harm the resources they are meant to protect.', a: 'Y', why: 'Paragraph H: such policies "can destroy the very institutions that were keeping a resource alive".' }
        ] }
      ]
    }
  ] },

  writing: {
    task1: {
      prompt: 'The table below shows the number of visitors to four museums in the city of Westport in 2000, 2010 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
      chart: { type: 'table', title: 'Visitors to four museums in Westport (thousands)', unit: 'thousands of visitors',
        x: ['2000', '2010', '2020'],
        series: [
          { name: 'Science Museum', data: [420, 510, 640] },
          { name: 'Art Gallery', data: [380, 350, 300] },
          { name: 'Maritime Museum', data: [150, 260, 310] },
          { name: 'Toy Museum', data: [90, 95, 60] }
        ] },
      features: [
        'Overview: the Science Museum was the most visited throughout and grew the most, while the Art Gallery and the Toy Museum lost visitors.',
        'The Science Museum rose steadily from 420,000 to 640,000.',
        'The Maritime Museum more than doubled, from 150,000 to 310,000, overtaking the Art Gallery by 2020.',
        'The Art Gallery fell from 380,000 to 300,000.',
        'The Toy Museum, always the least visited, rose slightly to 95,000 in 2010 and then fell to 60,000.',
        'Total visits rose from 1,040,000 in 2000 to 1,310,000 in 2020.'
      ],
      model: `The table shows how many people visited four museums in Westport in 2000, 2010 and 2020.

Overall, the Science Museum was the most popular museum in every year and saw the largest increase, while the Maritime Museum also grew strongly. By contrast, the Art Gallery and the Toy Museum attracted fewer visitors at the end of the period than at the start.

The Science Museum's figures rose steadily, from 420,000 visitors in 2000 to 510,000 in 2010 and 640,000 in 2020. The most dramatic change, however, was at the Maritime Museum, where numbers more than doubled from 150,000 to 310,000. As a result, it overtook the Art Gallery to become the second most visited museum in 2020.

The Art Gallery, which had been second in 2000 with 380,000 visitors, declined gradually to 300,000. The Toy Museum remained by far the smallest of the four: after a slight rise from 90,000 to 95,000 in 2010, its visitor numbers fell sharply to just 60,000 in 2020.

Taken together, the four museums welcomed considerably more visitors at the end of the period than at the start, although the growth came almost entirely from two of them.`
    },
    task2: {
      type: 'advantages',
      prompt: 'In many countries, more and more people now work from home for some or all of the week. Do the advantages of this development outweigh the disadvantages?',
      ideas: [
        'Time and money saved on commuting, and less traffic and pollution.',
        'More flexibility for parents and carers, and for people who live far from cities.',
        'Employers can save on office space and recruit from a wider area.',
        'Isolation and loneliness; fewer chances to learn from colleagues, especially for young workers.',
        'Work and home life can blur, leading to longer hours.',
        'Not every job can be done at home, which may divide workers; a mix of home and office may balance the two.'
      ],
      model: `Over the past few years, working from home has changed from a rare privilege into a normal arrangement for millions of employees. Although this development has some real drawbacks, I believe that its advantages are greater, provided that it is managed sensibly.

The most obvious benefit is the time saved on commuting. Someone who travels an hour each way gains ten hours a week, which can be spent with family, on exercise or simply resting. Less commuting also means less traffic and lower emissions, a gain for the whole community. Furthermore, home working gives flexibility to people who have often been shut out of the workplace, such as parents of young children, carers and those who live far from major cities. Employers benefit too, since they can recruit from a much wider area and spend less on office space.

On the other hand, the disadvantages should not be underestimated. Working alone can be isolating, and young employees in particular may miss the informal learning that happens when they sit beside experienced colleagues. There is also a risk that work spreads into every part of the day, so that people never fully switch off. For example, many home workers report answering emails late into the evening.

In my view, however, these problems are largely a matter of how home working is organised rather than reasons to reject it. A mixed arrangement, in which staff spend two or three days in the office, preserves contact with colleagues, while clear rules about working hours can protect people's private time.

In conclusion, while working from home is not suitable for every job or every person, its benefits for individuals, employers and the environment outweigh its disadvantages, especially when it is combined with regular time in the workplace.`
    }
  },

  speaking: {
    part1: [
      { topic: 'Your home town', qs: ['Where is your home town?', 'What do you like most about it?', 'Has it changed much since you were a child?', 'Would you like to live there in the future? Why, or why not?'] },
      { topic: 'Food', qs: ['What kind of food do you enjoy most?', 'Do you often cook for yourself?', 'Is there any food you did not like as a child but enjoy now?', 'Do you prefer eating at home or in restaurants?'] },
      { topic: 'Mornings', qs: ['Do you usually get up early?', 'What is the first thing you do in the morning?', 'Is the morning a good time for you to study?', 'How do you spend your mornings at the weekend?'] }
    ],
    part2: {
      card: 'Describe a skill you learned outside school.',
      points: ['what the skill is', 'who you learned it from', 'how long it took you to learn it', 'and explain why this skill is important to you.'],
      follow: ['Do you still use this skill now?', 'Would you like to teach it to someone else?'],
      model: `I'd like to talk about learning to cook, which is something I didn't learn at school at all, but at home from my grandmother.

When I was about thirteen, my parents both started working late, and on two or three evenings a week I was at my grandmother's flat after school. She's an excellent cook, and at first I just watched her, but after a while she started giving me small jobs, like peeling vegetables or watching the rice. I remember the first dish she let me make on my own was a simple chicken soup. I added far too much salt, and she ate it anyway and said it was delicious, which made me want to try again.

It took me about two years before I felt confident, I'd say. The difficult part wasn't following a recipe, it was learning to judge things for myself, like when something is cooked, or how much spice to add, because my grandmother never measured anything.

The reason this skill matters to me is partly practical. I'll be going to university next year, and I know a lot of students live on instant noodles, so I think I'll eat better and save money. But it's also about my family. Whenever I cook one of her dishes, it reminds me of those evenings in her kitchen, and now that she's older, I sometimes cook for her, which feels like a nice way of saying thank you.`
    },
    part3: [
      'Which practical skills do you think every young person should learn?',
      'Is it better to learn a skill from a family member or from a professional teacher? Why?',
      'Some people say that schools focus too much on exams and not enough on practical skills. Do you agree?',
      'How has technology changed the way people learn new skills?',
      'Do you think some traditional skills will disappear in the future?',
      'Should employers pay for their workers to learn new skills, or is that the workers\' own responsibility?'
    ]
  }
}); })(typeof window !== 'undefined' ? window : globalThis);
