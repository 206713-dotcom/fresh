/* Fresh IELTS Test Room: Practice Test 4. Original material written for Fresh; not taken from any published test. */
(function (r) { (r.IELTS_TESTS = r.IELTS_TESTS || []).push({
  id: 't4', title: 'Practice Test 4',

  listening: { parts: [
    /* ---------- Part 1 ---------- */
    {
      context: `You will hear a telephone conversation between an officer at a railway lost property office and a woman who has left something on a train.`,
      voices: { A: { name: 'Lost property officer', v: 'm' }, B: { name: 'Passenger', v: 'f', acc: 'AU' } },
      script: [
        { s: 'A', t: `Lost property office, good morning. How can I help?` },
        { s: 'B', t: `Oh, good morning. I left something on one of your trains this week, and I'm hoping somebody has handed it in.` },
        { s: 'A', t: `I'm sorry to hear that. Let me fill in a report, and then I can check it against what we have here. Could I have your name, please?` },
        { s: 'B', t: `Yes, it's Helen Brackley. That's B-R-A-C-K-L-E-Y.` },
        { s: 'A', t: `Thank you. And which day did you travel?` },
        { s: 'B', t: `It was Tuesday. So that would be 2 October.` },
        { s: 'A', t: `Tuesday was the third, I think. Yes, I'm looking at the calendar now.` },
        { s: 'B', t: `You're right, sorry. 3 October, then. I was on the quarter past five service, the one that goes along the coast.` },
        { s: 'A', t: `And did you stay on until the last stop?` },
        { s: 'B', t: `No, that train finishes at Harbour Road, but I got off two stops earlier, at Castle Park. I was reading, and I suddenly noticed where we were and jumped off. That's how I managed to forget my things.` },
        { s: 'A', t: `It happens to people every day, believe me. So, what exactly did you leave behind?` },
        { s: 'B', t: `My bag.` },
        { s: 'A', t: `Is that a handbag, or something bigger? We get a lot of bags.` },
        { s: 'B', t: `It's a rucksack. Not a huge one, just the kind you would take on a day's walk.` },
        { s: 'A', t: `And what does it look like?` },
        { s: 'B', t: `It's dark green, and there's a silver stripe down the front. It used to have a red label with my name on, but that came off ages ago, unfortunately.` },
        { s: 'A', t: `That's helpful, all the same. Now, can you tell me what was in it?` },
        { s: 'B', t: `Well, luckily my laptop was at the office that day, and I had my purse in my coat pocket. So there was a library book, my umbrella, and the thing I'm really worried about, which is a camera. It belongs to my sister. I'd only borrowed it for the weekend.` },
        { s: 'A', t: `Oh dear. Do you know roughly what it's worth? I have to put a figure on the form.` },
        { s: 'B', t: `She paid £200 for it when it was new, but that was a few years ago. I looked online last night, and you can get the same one second-hand for £120. So put £120, I suppose.` },
        { s: 'A', t: `Fine. And do you remember where in the carriage you left the bag? The cleaners sometimes miss things.` },
        { s: 'B', t: `I'd usually keep it on the seat beside me, but the train was full, so I had it under the table. I must have pushed it back with my feet.` },
        { s: 'A', t: `Under the table. That's all I need for the report. Give me a moment and I'll search the system. Right. Well, I can see two green bags from that line, and one of them does have a stripe on it. I can't promise it's yours, but it sounds hopeful.` },
        { s: 'B', t: `Oh, that would be wonderful! Can I come and have a look?` },
        { s: 'A', t: `Of course. We hold everything for thirty days, and after that it goes to a charity, so please don't leave it too long.` },
        { s: 'B', t: `I certainly won't. Is there anything to pay?` },
        { s: 'A', t: `There's no charge for looking, but if the bag is yours, there's a fee of £6 to take it home. It's £10 for larger items, bicycles and so on, but yours won't count as large.` },
        { s: 'B', t: `That seems reasonable. And I suppose I'll have to prove who I am?` },
        { s: 'A', t: `Yes, please bring your passport. We used to accept a driving licence as well, but we had some trouble with that, so I'm afraid that won't do any more.` },
        { s: 'B', t: `OK, I'll remember. And where are you, exactly? Are you inside the central station?` },
        { s: 'A', t: `We are, but we're not easy to find. Don't go up to the platforms. Stay on the ground floor, walk past the ticket machines, and you'll see a florist on the left. We're the blue door right beside it.` },
        { s: 'B', t: `Beside the florist. Lovely. And are you open every day?` },
        { s: 'A', t: `Every day except Sunday, from eight in the morning. We close at six on weekdays, and a bit earlier, at one, on Saturdays.` },
        { s: 'B', t: `I'll come straight after work today, then. Thank you so much for your help.` },
        { s: 'A', t: `You're welcome. I hope it turns out to be yours.` }
      ],
      groups: [
        { type: 'completion', variant: 'form', instr: `Complete the form below. Write ONE WORD AND/OR A NUMBER for each answer.`, limit: { words: 1, number: true },
          title: `Lost property report`,
          items: [
            { text: `Passenger's name: Helen ____`, a: ['Brackley'],
              why: `She spells it out: B-R-A-C-K-L-E-Y.` },
            { text: `Date of journey: ____`, a: ['3 October', 'October 3', '3rd October', 'October 3rd'],
              why: `She first says 2 October, but the officer checks the calendar and she corrects it: "You're right, sorry. 3 October, then."` },
            { text: `Type of bag lost: a ____`, a: ['rucksack'],
              why: `He asks whether it is a handbag and she answers "It's a rucksack".` },
            { text: `Appearance: dark green, with a ____ stripe`, a: ['silver'],
              why: `"There's a silver stripe down the front." Red was the colour of a label that is no longer on the bag.` },
            { text: `Contents: library book, umbrella and a ____`, a: ['camera'],
              why: `The camera is "the thing I'm really worried about". The laptop was at the office and the purse was in her coat, so neither was in the bag.` },
            { text: `Value of the most expensive item: ____`, a: ['£120', '120'],
              why: `£200 was the price when it was new. She decides on the second-hand price: "So put £120, I suppose."` },
            { text: `Where it was left: under the ____`, a: ['table'],
              why: `She usually keeps it on the seat, "but the train was full, so I had it under the table".` }
          ] },
        { type: 'completion', variant: 'note', instr: `Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.`, limit: { words: 1, number: true },
          title: `Collecting the item`,
          items: [
            { text: `Cost to collect the item: ____`, a: ['£6', '6'],
              why: `"There's a fee of £6 to take it home." £10 is for larger items such as bicycles.` },
            { text: `Bring as proof of identity: a ____`, a: ['passport'],
              why: `"Please bring your passport." A driving licence used to be accepted but "that won't do any more".` },
            { text: `Location of office: ground floor of the station, next to the ____`, a: ['florist'],
              why: `"You'll see a florist on the left. We're the blue door right beside it." The ticket machines are only passed on the way.` }
          ] }
      ]
    },

    /* ---------- Part 2 ---------- */
    {
      context: `You will hear a guide welcoming a group of visitors to a botanic garden.`,
      voices: { A: { name: 'Guide', v: 'f', acc: 'IE' } },
      script: [
        { s: 'A', t: `Hello, everybody, and welcome to Ravensholt Botanic Garden. My name's Orla, and I'll be your guide this morning. In a few minutes we'll set off for the glasshouse together, but after that you'll be free to explore by yourselves, so I want to tell you what's new here, and then explain where everything is.` },
        { s: 'A', t: `Some of you have been here before, I know, so let me start with what has changed this year. The great glasshouse, I'm glad to say, is exactly as you remember it. It's a hundred and forty years old and we would never dream of altering it. What you won't have seen is our audio tour, which we launched in April. You can listen to it on your own phone, and it's narrated by the gardeners themselves. People have been asking for something like that for years. We had also hoped to open a second car park this spring, but the ground turned out to be too wet, and that has been put off until next year. On the other hand, our evening openings have begun at last. On Thursdays from May to August you can now stay until nine o'clock, and the garden is especially beautiful at that time of day. Guided walks like this one, of course, are nothing new. We've been running them since the garden opened to the public.` },
        { s: 'A', t: `Now, just a couple of requests before we start. Please feel free to take as many photographs as you like, inside the glasshouse as well as outside. You're also welcome to walk on the grass, which surprises some people. But we do ask you not to feed the ducks on the lake. Bread is bad for them, and it spoils the water too. Dogs are welcome here, as long as they are on a lead at all times. That one is a strict rule, I'm afraid, because we have birds nesting on the ground. And there's no need to hurry back to return your maps at the end. They're yours to keep.` },
        { s: 'A', t: `Right, if you could all look at your map, I'll show you where things are. We're standing at the main entrance, at the bottom of the map, facing north towards the lake. The visitor centre, where you bought your tickets, is just here on your left.` },
        { s: 'A', t: `I expect a lot of you will want a coffee at some point. The café used to be inside the visitor centre, but it became so popular that we gave it a building of its own. It's directly across the main path from the visitor centre, so it's on your right as you come in.` },
        { s: 'A', t: `If you've brought children with you, they'll be keen to find the play area. Walk straight up the main path until you reach the lake, then turn left and follow the path that goes round the water. When you're about halfway along the western side, you'll see a smaller path leading off to the left. The play area is at the end of it.` },
        { s: 'A', t: `If you carry on round the lake from there, you'll come to the glasshouse, right at the northern end of the garden. My own favourite spot is the herb garden, which is close to it. You'll see that there's a woodland in the top left corner of your map. Well, the herb garden lies between the woodland and the glasshouse, and you'll probably smell it before you see it.` },
        { s: 'A', t: `For those of you who have brought lunch, there's a picnic area with tables. From the glasshouse, take the path that goes east. You'll pass a low building right beside the glasshouse, which is where our gardeners work, so please don't go in there. Keep going until you can't go any further, and the picnic area is in the far corner, up against the garden wall.` },
        { s: 'A', t: `The roses are at their very best this week, so do make time for the rose garden. It's next to the lake, on the eastern side. If you're at the play area, look straight across the water and you'll be looking right at it.` },
        { s: 'A', t: `And finally, before you go home, you might like to buy a plant or two to remember us by. The plant shop isn't in the visitor centre with the books and postcards. To find it, come back to the main entrance, walk past the café, and carry on in the same direction as far as the corner of the garden. There's a small gate there, too, so you can carry your plants straight out to your car.` },
        { s: 'A', t: `OK, I think that's everything. Shall we make our way up to the glasshouse?` }
      ],
      groups: [
        { type: 'multi', instr: `Choose TWO letters, A to E.`, q: `Which TWO things are new at the garden this year?`,
          o: [`the glasshouse`, `an audio tour`, `a second car park`, `evening opening hours`, `guided walks`], a: [1, 3],
          why: `The audio tour was "launched in April" and "our evening openings have begun at last". The glasshouse is 140 years old, the car park "has been put off until next year" and guided walks "are nothing new".` },
        { type: 'multi', instr: `Choose TWO letters, A to E.`, q: `Which TWO things must visitors NOT do?`,
          o: [`take photographs in the glasshouse`, `walk on the grass`, `give food to the ducks`, `let their dogs run free`, `take their maps home`], a: [2, 3],
          why: `"We do ask you not to feed the ducks", and dogs must be "on a lead at all times". Photographs and walking on the grass are allowed, and the maps are "yours to keep".` },
        { type: 'match', variant: 'map', instr: `Label the map below. Write the correct letter, A to H, next to each place.`,
          plan: { w: 640, h: 440, title: `Ravensholt Botanic Garden`, compass: [600, 150],
            areas: [
              { shape: 'ellipse', x: 320, y: 212, rx: 92, ry: 56, kind: 'water', t: `Lake` },
              { shape: 'rect', x: 18, y: 18, w: 120, h: 90, kind: 'wood', t: `Woodland` },
              { shape: 'rect', x: 262, y: 30, w: 116, h: 54, kind: 'room', t: `Glasshouse` },
              { shape: 'rect', x: 178, y: 350, w: 112, h: 54, kind: 'room', t: `Visitor\ncentre` }
            ],
            paths: [`M320 430V296`, `M320 296C205 296 200 250 200 212S205 128 320 128S440 174 440 212S435 296 320 296`, `M320 128V84`, `M200 212H122`, `M440 212H470`, `M378 57H556`, `M262 57H222`, `M290 377H352`, `M404 377H556`],
            start: { x: 320, y: 430, t: `Main entrance` },
            spots: [['A', 378, 377], ['B', 98, 212], ['C', 62, 377], ['D', 196, 57], ['E', 414, 57], ['F', 582, 57], ['G', 496, 212], ['H', 582, 377]] },
          options: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'].map(k => ({ k, t: '' })),
          items: [
            { q: `Café`, a: 'A',
              why: `It is "directly across the main path from the visitor centre", on the right as you come in. It is no longer inside the visitor centre.` },
            { q: `Play area`, a: 'B',
              why: `Turn left at the lake and take the smaller path "about halfway along the western side". B is at the end of that path.` },
            { q: `Herb garden`, a: 'D',
              why: `It "lies between the woodland and the glasshouse", and D is the only letter between those two places.` },
            { q: `Picnic area`, a: 'F',
              why: `Go east from the glasshouse and "keep going until you can't go any further", to the far corner. E is the building beside the glasshouse where the gardeners work.` },
            { q: `Rose garden`, a: 'G',
              why: `It is next to the lake "on the eastern side", straight across the water from the play area (B).` },
            { q: `Plant shop`, a: 'H',
              why: `From the entrance, walk past the café (A) and carry on "as far as the corner of the garden". That is the south-east corner. C is in the opposite corner, on the visitor centre side.` }
          ] }
      ]
    },

    /* ---------- Part 3 ---------- */
    {
      context: `You will hear two psychology students, Mia and Omar, discussing an experiment they are planning about background music and memory.`,
      voices: { M: { name: 'Mia', v: 'f', acc: 'US' }, O: { name: 'Omar', v: 'm' } },
      script: [
        { s: 'O', t: `Hi, Mia. Have you got time to go over the experiment before we hand in the plan on Friday?` },
        { s: 'M', t: `Yes, good idea. I've got the notes from our last meeting here. So, we want to know whether background music affects how well people remember what they read.` },
        { s: 'O', t: `Right. My flatmate asked me why we'd chosen that, and I said it was because everyone in our year seems to study with headphones on.` },
        { s: 'M', t: `They do, but that's not really why we chose it, is it? We picked it because when we looked at the published studies, half of them said music helps and half said it does harm. I thought, well, there's something here that needs sorting out.` },
        { s: 'O', t: `True. It was the disagreement that got us interested. I'd better put that in the introduction, then. Dr Lind did say she'd like to see more work on memory, but she never pushed us towards it.` },
        { s: 'M', t: `No. OK, next, the participants. We've got forty people who've agreed to take part. I was worried that was too few.` },
        { s: 'O', t: `I checked with Dr Lind, and she says forty is plenty for a study like this. What does bother me is that they're all psychology students. They might guess what we're testing.` },
        { s: 'M', t: `Hmm, you're right. And they've all done memory experiments before. We ought to find some people from other departments.` },
        { s: 'O', t: `Let's do that. I'll put up a notice in the science building. At least their ages don't matter much, since we're only claiming to say something about students.` },
        { s: 'M', t: `Agreed. Now, the music itself. I'd assumed we'd use something classical.` },
        { s: 'O', t: `That's what most of the studies did. But some people will know the pieces and some won't, and that could affect the results.` },
        { s: 'M', t: `So what about pop songs, with the words taken out?` },
        { s: 'O', t: `Same problem, they'd recognise the tunes. My brother writes music on his computer. He could make us something that nobody has ever heard before.` },
        { s: 'M', t: `Oh, that's perfect. Let's go with that.` },
        { s: 'O', t: `Great. I'll ask him tonight. Now, Dr Lind's comments on our first plan. She made quite a few.` },
        { s: 'M', t: `She did. What did we decide to change? She liked the text we'd chosen, about the history of chocolate, so that stays.` },
        { s: 'O', t: `Yes. But she thought the room was a problem. The seminar room's next to the main road, and you can hear the traffic, so we'll have to move to one of the labs.` },
        { s: 'M', t: `I've already booked one. And she asked if we needed to pay people, but we haven't any money, so we'll just have to rely on their kindness.` },
        { s: 'O', t: `What about the test at the end? She thought multiple-choice questions would be too easy to guess.` },
        { s: 'M', t: `I think she has a point. If we ask them to write short answers instead, we'll find out what they really remember. It'll take longer to mark, but never mind.` },
        { s: 'O', t: `Fine, let's change that. And I'd still like to keep the volume the same for everyone. She didn't object to that.` },
        { s: 'M', t: `Good. So, shall we go through the whole procedure, step by step? I'll write it down as a flow chart.` },
        { s: 'O', t: `OK. First, when people arrive, we give them an information sheet, and they have to sign a form giving their consent. We can't begin without that.` },
        { s: 'M', t: `Yes, the consent form comes first. Then we divide them into two groups, one with music and one in silence. How shall we do it? By alphabetical order?` },
        { s: 'O', t: `I think it has to be random, or people will say we did it unfairly. We could just toss a coin for each person.` },
        { s: 'M', t: `A coin, yes. Simple, and nobody can argue with it. After that, they all read the text. We said ten minutes, didn't we?` },
        { s: 'O', t: `We did. And then we need a gap before the test, because we don't want them simply to repeat what's still in their heads. I thought we could give them a puzzle to do for five minutes.` },
        { s: 'M', t: `Something with numbers would be best, so that it doesn't get mixed up with the words they've read. A number puzzle, then.` },
        { s: 'O', t: `Good. Then they take the test. And right at the end we ought to ask them about their usual habits. Do they normally listen to music when they study? That could explain a lot.` },
        { s: 'M', t: `Yes, a quick question about their habits. And the very last thing is to tell them the purpose of the experiment, because until then they won't know what it was about.` },
        { s: 'O', t: `That's only fair. Right, I'll type it up tonight and send it to you.` }
      ],
      groups: [
        { type: 'mcq', instr: `Choose the correct letter, A, B or C.`,
          items: [
            { q: `Why did the students choose this topic for their experiment?`,
              o: [`Their tutor recommended it.`, `Earlier studies did not agree with each other.`, `Many of their classmates study with music.`], a: 1,
              why: `Half the studies said music helps and half said it does harm: "It was the disagreement that got us interested." Omar told his flatmate it was the headphones, but Mia says that is "not really why", and Dr Lind "never pushed us towards it".` },
            { q: `What problem do the students agree on about their participants?`,
              o: [`They all study the same subject.`, `There are not enough of them.`, `They are all of a similar age.`], a: 0,
              why: `"What does bother me is that they're all psychology students", and Mia agrees they need people from other departments. Forty is "plenty", and the ages "don't matter much".` },
            { q: `What kind of music do they decide to use?`,
              o: [`well-known classical pieces`, `pop songs without the words`, `music written specially for the experiment`], a: 2,
              why: `Omar's brother will make "something that nobody has ever heard before", and Mia says "Let's go with that". Classical and pop are both rejected because some people would recognise them.` }
          ] },
        { type: 'multi', instr: `Choose TWO letters, A to E.`, q: `Which TWO things in their first plan do the students decide to change?`,
          o: [`the text that people will read`, `the room they will use`, `the payment for taking part`, `the type of questions in the test`, `the volume of the music`], a: [1, 3],
          why: `They will "move to one of the labs" and use short answers instead of multiple choice. The text "stays", there was never any money for payment, and the volume will be kept the same for everyone, as they planned.` },
        { type: 'completion', variant: 'flow', instr: `Complete the flow chart below. Write ONE WORD ONLY for each answer.`, limit: { words: 1 },
          title: `Procedure for the experiment`,
          items: [
            { text: `Participants read an information sheet and sign a ____ form.`, a: ['consent'],
              why: `They "have to sign a form giving their consent", and Mia then calls it "the consent form".` },
            { text: `Participants are divided into two groups by tossing a ____.`, a: ['coin'],
              why: `Alphabetical order is suggested and turned down. "We could just toss a coin for each person."` },
            { text: `Everyone reads the text for ten minutes. They then spend five minutes on a puzzle that uses ____.`, a: ['numbers'],
              why: `"Something with numbers would be best, so that it doesn't get mixed up with the words they've read."` },
            { text: `Participants take the test. They then answer a question about their study ____.`, a: ['habits'],
              why: `"We ought to ask them about their usual habits. Do they normally listen to music when they study?"` },
            { text: `Participants are told the ____ of the experiment.`, a: ['purpose'],
              why: `"The very last thing is to tell them the purpose of the experiment."` }
          ] }
      ]
    },

    /* ---------- Part 4 ---------- */
    {
      context: `You will hear part of a lecture about the international trade in natural ice in the nineteenth century.`,
      voices: { A: { name: 'Lecturer', v: 'm', acc: 'US' } },
      script: [
        { s: 'A', t: `Good morning, everyone. Last week we looked at some of the goods that crossed the oceans in the nineteenth century: cotton, tea, sugar and so on. Today I want to tell you about one that is almost forgotten, although in its time it was sold on nearly every continent. I mean ice. Not ice made by machines, but natural ice, cut from frozen lakes in winter and shipped to places that had never seen snow.` },
        { s: 'A', t: `The man usually given credit for starting this trade was Frederic Tudor, a young merchant from Boston, in the north-east of the United States. In 1806 he bought a ship, filled it with ice from a pond on his family's farm, and sent it to the island of Martinique in the Caribbean. The newspapers in Boston treated the whole thing as a joke. And that first voyage was indeed a commercial failure, but not for the reason they had expected. A good part of the ice survived the journey. The trouble was that nobody on the island had anywhere to store it, and most of the customers had no idea what it was for.` },
        { s: 'A', t: `So Tudor had two problems to solve, and the first was how to stop his product melting. At sea, and on land, he needed a material that would keep the heat out. He tried a number of things, including straw and wood shavings, and the best answer turned out to be sawdust. New England had a large timber industry, and the sawmills there were glad to give away what they regarded as waste. Packed tightly around the blocks, it kept them frozen for months.` },
        { s: 'A', t: `His other problem was to create a demand where none had existed. He did this in a way that will sound familiar to anyone who studies marketing. When he arrived in a new city, he would offer the owners of bars free ice for a period, so that customers would get used to cold drinks. Once they had, he said, they would never go back to warm ones. He also persuaded hospitals that ice could help to bring down a fever.` },
        { s: 'A', t: `The next step forward came in the 1820s, and it was the work of one of Tudor's suppliers, Nathaniel Wyeth. Until then, ice had been cut by hand with axes and saws, which was slow, and which produced pieces of all shapes and sizes. Wyeth invented a kind of cutter, rather like a farmer's plough, which was pulled across the frozen lake by a horse. It marked the surface into neat squares. The ice could now be harvested far more quickly, but just as important, the blocks were all the same shape. That meant they could be packed closely together in a ship with hardly any space between them, and so they melted much more slowly.` },
        { s: 'A', t: `With these improvements, the trade could reach much further. In 1833 a ship left Boston with 180 tons of ice for Calcutta, in India. The voyage took four months and crossed the equator twice, yet around 100 tons were still frozen on arrival. Crowds came down to the river to see it. The British residents there were so delighted that they paid for a special ice house to be built, and the cargo became a regular one. For a time, it was the most profitable part of Tudor's business.` },
        { s: 'A', t: `By the middle of the century the industry employed thousands of people. And it had begun to change ordinary life at home. Ice allowed fish to be sold far from the coast. Farmers could send butter to distant cities by rail without its going bad. Families in towns began to keep an insulated wooden box in the kitchen, and a man would call at the house with a fresh block every few days. In other words, people had got used to the idea that food should be kept cold, long before there were electric refrigerators to do it.` },
        { s: 'A', t: `What, then, brought the trade to an end? Machines that could make ice had existed for some time, and they gradually became cheaper and more reliable. That was certainly the main threat. But natural ice had developed a weakness of its own. As the towns of New England grew, many of the lakes and rivers became polluted, and doctors began to warn that the ice might carry disease. There were some unusually warm winters as well, when very little could be harvested. By the time of the First World War the industry was in rapid decline, and within a generation it had vanished.` },
        { s: 'A', t: `I think the story is worth remembering for one reason in particular. We tend to assume that an invention creates a need. Here, it was the other way round. The habit came first, and the machine arrived later to serve it. Next time, we'll look at how those early refrigerating machines worked.` }
      ],
      groups: [
        { type: 'completion', variant: 'note', instr: `Complete the notes below. Write ONE WORD ONLY for each answer.`, limit: { words: 1 },
          title: `The trade in natural ice`,
          items: [
            { text: `1806: Tudor's first cargo reached Martinique, but the islanders had no way to ____ the ice.`, a: ['store'],
              why: `"Nobody on the island had anywhere to store it." The ice itself had not all melted, which is what the newspapers had expected.` },
            { text: `The best material for keeping the ice frozen was ____.`, a: ['sawdust'],
              why: `Straw and wood shavings were also tried, but "the best answer turned out to be sawdust".` },
            { text: `Tudor gave free ice to people who owned ____.`, a: ['bars'],
              why: `"He would offer the owners of bars free ice for a period." Hospitals were persuaded to use ice for a different reason.` },
            { text: `Hospitals were told that ice could be used to treat ____.`, a: ['fever', 'fevers'],
              why: `He persuaded hospitals "that ice could help to bring down a fever".` },
            { text: `Wyeth's new ice cutter was pulled by a ____.`, a: ['horse'],
              why: `The cutter "was pulled across the frozen lake by a horse". The plough is only what it looked like.` },
            { text: `Blocks of the same ____ could be packed closely, so they melted slowly.`, a: ['shape'],
              why: `"The blocks were all the same shape. That meant they could be packed closely together."` }
          ] },
        { type: 'completion', variant: 'sentence', instr: `Complete the sentences below. Write ONE WORD AND/OR A NUMBER for each answer.`, limit: { words: 1, number: true },
          items: [
            { text: `About ____ tons of the ice sent to Calcutta in 1833 were still frozen when it arrived.`, a: ['100', 'hundred'],
              why: `The ship left with 180 tons, "yet around 100 tons were still frozen on arrival".` },
            { text: `Ice made it possible for farmers to send ____ to cities a long way away.`, a: ['butter'],
              why: `"Farmers could send butter to distant cities by rail." Fish is mentioned just before, but it was not sent by farmers.` },
            { text: `Natural ice came to be seen as unhealthy because the water it came from was ____.`, a: ['polluted'],
              why: `"Many of the lakes and rivers became polluted, and doctors began to warn that the ice might carry disease."` },
            { text: `The lecturer believes that the ____ of keeping things cold came before the machine.`, a: ['habit'],
              why: `"The habit came first, and the machine arrived later to serve it."` }
          ] }
      ]
    }
  ] },

  reading: { passages: [
    /* ---------- Passage 1 ---------- */
    {
      title: `The fever tree`,
      intro: `How the bark of a South American tree became one of the most valuable medicines in the world`,
      paras: [
        { k: 'A', t: `On the wet eastern slopes of the Andes grows a group of evergreen trees with glossy leaves and small, sweet-smelling flowers. There is little about them to attract a traveller's attention. Yet for three centuries people cut them down, smuggled their seeds and fought over their price, because the bark of these trees contains quinine, which for most of that time was the only effective treatment for malaria. The disease was not confined to the tropics. It was common in the marshlands of Italy, England and the Netherlands, and Rome was notorious for the fevers that struck its inhabitants every summer.` },
        { k: 'B', t: `Exactly how Europeans learned of the bark is uncertain. The traditional account says that in the 1630s the Countess of Chinchón, the wife of the Spanish governor of Peru, was cured of a fever by it and carried a supply home to Spain. The Swedish naturalist Linnaeus believed this, and in 1742 he named the tree Cinchona in her honour, accidentally leaving out a letter. Historians have since found that the governor's official diary, though it records his family's illnesses in detail, says nothing of any such cure. What is clear is that Jesuit priests working in South America observed local healers using the bark, and that by the middle of the seventeenth century they were sending it to Rome, where it soon proved its worth.` },
        { k: 'C', t: `Not everyone welcomed it. In Protestant countries a medicine known as "Jesuits' powder" was regarded with deep suspicion. In the 1670s an Englishman named Robert Talbor made a fortune by curing wealthy patients with a secret remedy, while warning the public against the dangers of the Jesuits' product. His patients included King Charles II of England and members of the French royal family, and Louis XIV paid him a large sum for the recipe on condition that it was not published until after his death. When it finally appeared, the secret ingredient turned out to be the very bark he had told people to avoid, mixed with wine to disguise its bitter taste.` },
        { k: 'D', t: `A real difficulty with the bark was that no two loads were alike. Some contained a great deal of the active substance and others almost none, so doctors could never be sure what dose they were giving. This was solved in 1820, when two French chemists, Pierre Pelletier and Joseph Caventou, succeeded in extracting the substance itself, which they called quinine. They made no attempt to patent the process and described it openly so that others could use it. Factories to produce the drug were soon operating in several countries. Attempts to make it artificially were less successful, although one of them had an unexpected result. In 1856 an English student, William Perkin, was trying to produce quinine from coal tar when he obtained instead a brilliant purple liquid. It became the first commercially successful synthetic dye, and the foundation of a new industry.` },
        { k: 'E', t: `Quinine made it far easier for Europeans to live in tropical regions, and as their empires expanded, so did their need for the drug. The forests of the Andes were being stripped to supply it, and the countries that owned them, aware of what they stood to lose, tried to prevent seeds from leaving. In 1865, however, Charles Ledger, an English trader living in Peru, obtained some from Manuel Incra Mamani, a Bolivian who had worked with him for years and who knew better than anyone which trees gave the strongest bark. The British government, which had already set up plantations in India with a different variety, declined to buy the seeds. The Dutch took a small quantity for their colony of Java, and paid very little for them. When the trees matured, their bark proved to contain up to 13 per cent quinine, several times as much as other kinds. Mamani himself gained nothing. In 1871, while he was out collecting more seeds, he was arrested and beaten so severely that he died of his injuries.` },
        { k: 'F', t: `The Dutch improved their stock with great care, and by the 1930s Java was supplying more than nine-tenths of the world's quinine. The danger of depending on a single source became obvious in 1942, when Japanese forces occupied the island and the supply to the Allied countries was cut off almost overnight. American scientists tested thousands of compounds in the search for a substitute. Chemists did at last succeed in building the quinine molecule in 1944, but the method was far too expensive to be of practical use. The future belonged instead to simpler synthetic drugs, above all chloroquine, which was cheap, safe and needed to be taken only once a week to give protection.` },
        { k: 'G', t: `For a decade or so it seemed that quinine had become a thing of the past. Then, in the late 1950s, malaria parasites that could survive chloroquine were reported in South-East Asia and in South America, and in the following decades they spread to Africa. Doctors turned back to the old remedy, and it saved many lives. Today it has largely given way to drugs based on artemisinin, a substance which, like quinine, comes from a plant with a long history in traditional medicine, in this case that of China. Quinine is still prescribed when nothing better is available. Most people, however, will meet it only in tonic water, which contains a very small amount of it: too little to cure anyone, but enough to give the drink the bitterness that Talbor once tried so hard to hide.` }
      ],
      groups: [
        { type: 'tfng', variant: 'tfng', instr: `Do the following statements agree with the information given in the passage? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.`,
          items: [
            { q: `Malaria was once found in parts of northern Europe.`, a: 'T',
              why: `Paragraph A: the disease "was common in the marshlands of Italy, England and the Netherlands".` },
            { q: `The Spanish governor's diary supports the story of the Countess of Chinchón.`, a: 'F',
              why: `Paragraph B: the diary records the family's illnesses in detail but "says nothing of any such cure", so it casts doubt on the story.` },
            { q: `Local people in South America refused to tell the Jesuits how the bark was prepared.`, a: 'NG',
              why: `Paragraph B says the priests "observed local healers using the bark". It does not say whether the healers were willing or unwilling to explain it.` },
            { q: `Robert Talbor's remedy contained a substance that he had advised people not to use.`, a: 'T',
              why: `Paragraph C: "the secret ingredient turned out to be the very bark he had told people to avoid".` },
            { q: `Pelletier and Caventou became rich as a result of their discovery.`, a: 'NG',
              why: `Paragraph D says they did not try to patent the process. It says nothing about how much money they made or had.` },
            { q: `The British government bought some of the seeds that Ledger offered.`, a: 'F',
              why: `Paragraph E: the British government "declined to buy the seeds". It was the Dutch who bought some.` },
            { q: `Chloroquine cost less to produce than the synthetic quinine that was first made in 1944.`, a: 'T',
              why: `Paragraph F: the 1944 method "was far too expensive to be of practical use", whereas chloroquine "was cheap".` }
          ] },
        { type: 'completion', variant: 'table', instr: `Complete the table below. Choose ONE WORD ONLY from the passage for each answer.`, limit: { words: 1 },
          title: `Events in the history of quinine`,
          head: [`Date`, `Event`, `Result`],
          rows: [
            [`1856`, `Perkin tries to make quinine from coal tar`, 0],
            [`1865`, 1, `The Dutch grow the trees in Java`],
            [`1942`, `Japanese forces take control of Java`, 2],
            [`Late 1950s`, 3, `Doctors use quinine again`],
            [`Today`, 4, 5]
          ],
          items: [
            { text: `By accident, he makes the first synthetic ____ to be a commercial success`, a: ['dye'],
              why: `Paragraph D: the purple liquid "became the first commercially successful synthetic dye".` },
            { text: `Ledger obtains ____ from Mamani`, a: ['seeds'],
              why: `Paragraph E: the countries tried "to prevent seeds from leaving", but Ledger "obtained some from Manuel Incra Mamani".` },
            { text: `The Allies' ____ of quinine suddenly stops`, a: ['supply'],
              why: `Paragraph F: "the supply to the Allied countries was cut off almost overnight".` },
            { text: `Malaria ____ are found that chloroquine cannot kill`, a: ['parasites'],
              why: `Paragraph G: "malaria parasites that could survive chloroquine were reported".` },
            { text: `Main treatment comes from a plant used in the traditional medicine of ____`, a: ['China'],
              why: `Paragraph G: artemisinin comes from a plant with a long history in traditional medicine, "in this case that of China".` },
            { text: `A little quinine is still added to tonic water for its ____`, a: ['bitterness'],
              why: `Paragraph G: there is "enough to give the drink the bitterness". "Bitter" is an adjective and would not fit after "its".` }
          ] }
      ]
    },

    /* ---------- Passage 2 ---------- */
    {
      title: `Reading the rings`,
      intro: `What the inside of a tree can tell us about the past`,
      paras: [
        { k: 'A', t: `Anyone who has looked at the stump of a felled tree knows that its age can be found by counting the rings. In regions with distinct seasons, a tree adds a layer of pale wood in spring, when growth is fast, and a thinner, darker layer in late summer, when growth slows. Together the two make up one ring, and one ring makes one year. That much has been understood for centuries; Leonardo da Vinci mentioned it in his notebooks. It took far longer for anybody to see that the rings might be used to discover the age of something other than the tree itself.` },
        { k: 'B', t: `The person who did so was neither a botanist nor an archaeologist. Andrew Ellicott Douglass was an astronomer who worked in Arizona at the beginning of the twentieth century and was interested in sunspots, the dark patches whose number rises and falls over a cycle of about eleven years. Douglass suspected that this cycle affected the weather on Earth, but reliable weather records did not go back far enough to test the idea. Then it struck him that in a dry region the trees might have been keeping records of their own. A wet year ought to produce a wide ring, and a year of drought a narrow one. He never managed to prove his theory about the sun to the satisfaction of other scientists. He did, however, create a new branch of science along the way.` },
        { k: 'C', t: `What Douglass noticed was that trees growing many kilometres apart showed the same sequence of wide and narrow rings. Because no two long stretches of weather are identical, such a sequence is as distinctive as a fingerprint. This makes it possible to work backwards. Suppose that the early rings of a living tree match the outer rings of an old roof beam. The two can then be overlapped, and the record extended to the year in which the beam's tree began to grow. An older beam may overlap with that one, and so on. The technique is known as cross-dating, and by repeating it many times researchers in central Europe have built an unbroken record, made up largely of oak and pine, that is more than 12,000 years long.` },
        { k: 'D', t: `Its power was first demonstrated in the American south-west. The region is full of impressive ruins, among them villages built into the sides of cliffs, and in the 1920s nobody knew how old they were. Douglass had one record that ran back from the present and another, made from the timbers of the ruins, that covered nearly six centuries but was not attached to any date. Between the two lay a gap of unknown length. In the summer of 1929 his team dug up a charred piece of beam in the small town of Show Low. That evening, by lamplight, he found that its rings overlapped both records. In a few hours the ages of dozens of ruins, which had been argued over for years, were settled. The same rings also showed that a severe drought had struck the region at the end of the thirteenth century, just when many of the villages were abandoned.` },
        { k: 'E', t: `Archaeologists elsewhere gained in a less direct way. Radiocarbon dating, invented in the late 1940s, estimates the age of once-living material from the amount of a certain kind of carbon left in it. The method assumed that the quantity of this carbon in the atmosphere had always been the same. When scientists tested wood whose true age was known from its rings, they found that this was not so, and that many dates more than about 3,000 years old had come out centuries too young. Once the figures were adjusted, some accepted ideas had to be given up. The great stone tombs of western Europe, long assumed to be copies of buildings in the eastern Mediterranean, turned out to be older than the buildings they were supposed to have imitated.` },
        { k: 'F', t: `The method has its limits. Many trees in the wet tropics, where one month is much like another, form no clear annual rings. Where water is always plentiful, trees produce rings of much the same width every year, and a pattern without variation is of no use. A sample normally needs to have at least fifty rings or so if it is to be matched with confidence. And the date it gives is that of the wood, not of the object. If the bark and outer rings have been trimmed off, only the earliest possible date for the felling can be given, and a carpenter may in any case have used timber that was already old.` },
        { k: 'G', t: `Even so, new uses continue to be found. Paintings on wooden panels and valuable violins have been examined to see whether they could be as old as their owners claim. In 2021 researchers studying the remains of a Norse settlement in Newfoundland, on the Atlantic coast of Canada, made use of a sudden burst of radiation from space that is known to have left its mark on trees all over the world in the year 993. Finding that mark in three pieces of wood cut with metal tools, they had only to count the rings between it and the bark. All three trees had been felled in the year 1021. It had long been accepted that Norse sailors reached America around a thousand years ago. Now, for the first time, there was an exact year in which they were known to be there.` }
      ],
      groups: [
        { type: 'match', variant: 'headings', instr: `The passage has seven paragraphs, A to G. Choose the correct heading for paragraphs B to G from the list of headings below.`,
          options: [
            { k: 'i', t: `Linking one piece of wood to the next` },
            { k: 'ii', t: `An error revealed in another method` },
            { k: 'iii', t: `How weather records were first collected` },
            { k: 'iv', t: `When rings cannot give a clear answer` },
            { k: 'v', t: `A discovery made while looking for something else` },
            { k: 'vi', t: `The missing piece of a puzzle` },
            { k: 'vii', t: `Disagreement over the value of tree rings` },
            { k: 'viii', t: `Pinning an event down to a single year` },
            { k: 'ix', t: `Why some trees live longer than others` }
          ],
          items: [
            { q: `Paragraph B`, a: 'v',
              why: `Douglass wanted to prove an idea about the sun. He failed, but "he did, however, create a new branch of science along the way". Heading iii is tempting, but B says reliable weather records did not go back far enough, not how they were collected.` },
            { q: `Paragraph C`, a: 'i',
              why: `C explains cross-dating: the rings of a living tree overlap with an old beam, that beam overlaps with an older one, "and so on".` },
            { q: `Paragraph D`, a: 'vi',
              why: `There was "a gap of unknown length" between two records, and the beam from Show Low filled it.` },
            { q: `Paragraph E`, a: 'ii',
              why: `The other method is radiocarbon dating. Wood of known age showed that many of its dates "had come out centuries too young".` },
            { q: `Paragraph F`, a: 'iv',
              why: `F begins "The method has its limits" and lists cases where rings are unclear, too similar, too few or missing. It does not report people disagreeing, so vii does not fit.` },
            { q: `Paragraph G`, a: 'viii',
              why: `The main example ends "there was an exact year in which they were known to be there": 1021.` }
          ] },
        { type: 'completion', variant: 'summary', instr: `Complete the summary below. Choose ONE WORD ONLY from the passage for each answer.`, limit: { words: 1 },
          title: `The work of A. E. Douglass`,
          items: [
            { text: `Douglass studied sunspots and wanted to know whether they influenced the ____.`, a: ['weather'],
              why: `Paragraph B: he "suspected that this cycle affected the weather on Earth".` },
            { text: `He realised that in dry places a narrow ring would show that there had been a ____ in that year.`, a: ['drought'],
              why: `Paragraph B: "A wet year ought to produce a wide ring, and a year of drought a narrow one."` },
            { text: `He also saw that trees a long way apart had the same pattern of rings, and that each pattern was as easy to recognise as a ____.`, a: ['fingerprint'],
              why: `Paragraph C: "such a sequence is as distinctive as a fingerprint".` }
          ] },
        { type: 'multi', instr: `Choose TWO letters, A to E.`, q: `Which TWO of the following problems with tree-ring dating does the writer mention?`,
          o: [`Taking a sample can kill a living tree.`, `Some trees grow in places with too little change in conditions.`, `Few researchers have the necessary training.`, `The wood may be older than the object made from it.`, `Burnt wood cannot be used.`], a: [1, 3],
          why: `Paragraph F: trees in the wet tropics or with plentiful water give no useful pattern, and "a carpenter may in any case have used timber that was already old". Burnt wood can be used: the Show Low beam was "charred". Harm to trees and training are not mentioned.` },
        { type: 'mcq', instr: `Choose the correct letter, A, B, C or D.`,
          items: [
            { q: `What did the correction of radiocarbon dates show about the stone tombs of western Europe?`,
              o: [`They had been built by people from the eastern Mediterranean.`, `They could not have been based on eastern Mediterranean buildings.`, `They were built in imitation of wooden buildings.`, `They were not as old as had been thought.`], a: 1,
              why: `Paragraph E: the tombs "turned out to be older than the buildings they were supposed to have imitated", so they cannot be copies. The last option is the opposite of what was found.` },
            { q: `Why were the three pieces of wood from Newfoundland especially useful?`,
              o: [`They came from the oldest trees on the site.`, `They belonged to a type of tree that is found all over the world.`, `They contained a mark whose date was already known.`, `They had been cut by the local people of the area.`], a: 2,
              why: `Paragraph G: each had the mark of a burst of radiation in 993, so researchers "had only to count the rings between it and the bark". It is the mark, not the type of tree, that is found all over the world.` }
          ] }
      ]
    },

    /* ---------- Passage 3 ---------- */
    {
      title: `Broken, and worth it`,
      intro: `Why the things we own should be made to be mended`,
      paras: [
        { k: 'A', t: `My grandmother owned one electric food mixer in her life. It was older than I am, it weighed as much as a small dog, and when it stopped working, which it did three or four times, my grandfather took off the base with an ordinary screwdriver, replaced a part that cost less than a loaf of bread, and put it back on the shelf. Last winter my own mixer stopped too. I turned it over and found that there were no screws. The case had been glued. The manufacturer's website, after asking me several times whether I had plugged it in, offered me ten per cent off a new one.` },
        { k: 'B', t: `It is tempting to tell this as a story about wickedness, and there are episodes in business history that encourage us to. In the 1920s the world's leading makers of light bulbs secretly agreed to limit the life of their products to about 1,000 hours, and fined any member whose bulbs lasted much longer. But secret agreements of this kind are rare, and I doubt whether they explain very much. Glue is quicker to apply than screws. A sealed case is thinner, and keeps out water. Shoppers can compare prices and sizes in a moment, whereas no label tells them how hard a thing will be to mend. Nobody needed to plan a world of unrepairable objects. It was enough that each decision, taken separately, was cheap and sensible.` },
        { k: 'C', t: `The results are easy enough to see. Discarded electrical goods are among the fastest-growing kinds of waste, and only a minority of them are known to be properly recycled. Recycling is, in any case, a second-best solution. When a telephone is melted down, some of the metals can be recovered, but all the energy that went into shaping and assembling it is lost. For many small devices, most of the damage to the climate is done before the box is even opened. To keep such an object in use for a few extra years is therefore worth far more than to dispose of it responsibly.` },
        { k: 'D', t: `Several governments have begun to act. In the European Union the makers of certain household appliances must now supply spare parts for a number of years after a model is withdrawn, and France requires some products to carry a score that shows how easily they can be repaired. The industry's usual reply is that amateurs who open modern devices may injure themselves or damage them, and that access to repair information helps thieves and hackers. These concerns are not imaginary. A punctured battery can certainly start a fire. But we have allowed people to change their own car tyres for a century, and we have dealt with the danger by providing instructions, not by hiding the jack. I notice, too, that the companies most worried about our safety are generally those that charge the most for repairs.` },
        { k: 'E', t: `Laws, however, will do only part of the job. The harder question is why, when repair is possible, we so often do not bother. One reason is money. A washing machine is assembled in a factory where every movement has been studied; it is mended by one person kneeling on a kitchen floor. As long as labour is expensive and goods are cheap, repair will look like a poor bargain, and some countries have responded by reducing the tax on it. The other reason is harder to measure. Many of us have simply lost the habit. We no longer know what is inside the objects we depend on, and what we do not understand we are inclined to replace.` },
        { k: 'F', t: `That is why I have come to value the repair café that meets once a month in a church hall near my home. The idea, which began in Amsterdam in 2009 and has since been copied in thousands of places, is that people bring their broken possessions and volunteers help to mend them. Notice the word "help". The owner is expected to sit down, hold the torch and pass the pliers. Not everything is saved, and a hard-headed economist would point out that the hours spent on a single toaster could never be justified. The economist would be missing the point. I have watched a teenager discover that the lamp he was about to throw away had nothing worse than a loose wire. He will not look at a lamp in the same way again.` },
        { k: 'G', t: `I do not want to be sentimental about this. My grandparents mended things because they had to, and my grandmother, I suspect, would have been delighted by a mixer that weighed less. New machines are often better than old ones, and some, such as very old refrigerators, waste so much electricity that they really should be replaced. All I ask is that the decision should be ours. To own a thing ought to mean being able to open it, to understand it and, within reason, to put it right. An object that only its maker can mend is not entirely the property of the person who paid for it. As for my own mixer, I did get it open in the end. It cost me an afternoon, a kitchen knife and most of my patience, and the part I needed was one my grandfather would have recognised.` }
      ],
      groups: [
        { type: 'mcq', instr: `Choose the correct letter, A, B, C or D.`,
          items: [
            { q: `The writer compares two food mixers in paragraph A in order to show that`,
              o: [`older machines broke down less often than modern ones.`, `products used to be easier for their owners to repair.`, `modern machines are heavier than they need to be.`, `spare parts have become more expensive.`], a: 1,
              why: `The grandparents' mixer opened with "an ordinary screwdriver", but the writer's was glued shut. The old one stopped working "three or four times", so it was not more reliable.` },
            { q: `What is the writer's main point in paragraph B?`,
              o: [`Companies regularly make secret agreements about their products.`, `Customers prefer products that are well sealed.`, `Products became hard to repair without anybody intending it.`, `The life of a product should be shown on its label.`], a: 2,
              why: `"Nobody needed to plan a world of unrepairable objects." The light bulb agreement was real, but "secret agreements of this kind are rare".` },
            { q: `The writer mentions changing car tyres in paragraph D in order to`,
              o: [`argue that risk is no reason to prevent people from doing repairs.`, `show that repairs have become more dangerous.`, `suggest that cars are better designed than other products.`, `explain why people need more training.`], a: 0,
              why: `With tyres, "we have dealt with the danger by providing instructions, not by hiding the jack". The writer uses this to answer the industry's safety argument.` },
            { q: `What does the writer suggest about the teenager in paragraph F?`,
              o: [`He would have preferred to buy a new lamp.`, `He became a volunteer at the repair café.`, `He was disappointed that the lamp had so little wrong with it.`, `He learned something that will change his attitude to objects.`], a: 3,
              why: `"He will not look at a lamp in the same way again." The writer's point is that the value of repair is in what the owner learns, not in the lamp itself.` }
          ] },
        { type: 'tfng', variant: 'ynng', instr: `Do the following statements agree with the views of the writer in the passage? Write YES if the statement agrees with the views of the writer, NO if the statement contradicts the views of the writer, or NOT GIVEN if it is impossible to say what the writer thinks about this.`,
          items: [
            { q: `Recycling a device is better than making it last longer.`, a: 'N',
              why: `Paragraph C calls recycling "a second-best solution" and says keeping an object in use is "worth far more".` },
            { q: `The French repair score has led people to buy different products.`, a: 'NG',
              why: `Paragraph D says that some products in France must carry a score, but nothing about its effect on what people buy.` },
            { q: `There is some truth in the industry's warnings about safety.`, a: 'Y',
              why: `Paragraph D: "These concerns are not imaginary. A punctured battery can certainly start a fire."` },
            { q: `The work of repair cafés should be judged by how much money it saves.`, a: 'N',
              why: `Paragraph F: an economist who said the hours could not be justified "would be missing the point".` },
            { q: `Some old machines use so much power that people are right to replace them.`, a: 'Y',
              why: `Paragraph G: some, "such as very old refrigerators, waste so much electricity that they really should be replaced".` }
          ] },
        { type: 'match', variant: 'wordlist', instr: `Complete the summary using the list of words, A to I, below. Write the correct letter, A to I.`,
          title: `Why we do not repair things`,
          options: [{ k: 'A', t: `ownership` }, { k: 'B', t: `labour` }, { k: 'C', t: `design` }, { k: 'D', t: `taxes` }, { k: 'E', t: `advertising` }, { k: 'F', t: `knowledge` }, { k: 'G', t: `factories` }, { k: 'H', t: `safety` }, { k: 'I', t: `materials` }],
          items: [
            { q: `Manufacturers often defend sealed products by saying that they are worried about ____.`, a: 'H',
              why: `Paragraph D: the industry says amateurs "may injure themselves", and the writer mentions "the companies most worried about our safety".` },
            { q: `According to the writer, new laws are not enough. Repairs often seem bad value because of the high cost of ____.`, a: 'B',
              why: `Paragraph E: "As long as labour is expensive and goods are cheap, repair will look like a poor bargain."` },
            { q: `For this reason, certain countries have lowered ____ on repair work.`, a: 'D',
              why: `Paragraph E: "some countries have responded by reducing the tax on it".` },
            { q: `A second reason is that people have lost their ____ of how everyday objects work.`, a: 'F',
              why: `Paragraph E: "We no longer know what is inside the objects we depend on, and what we do not understand we are inclined to replace."` },
            { q: `In the writer's view, being able to open and mend a thing is part of what ____ should mean.`, a: 'A',
              why: `Paragraph G: "To own a thing ought to mean being able to open it, to understand it and, within reason, to put it right."` }
          ] }
      ]
    }
  ] },

  writing: {
    task1: {
      prompt: `The charts below show the sources of the electricity produced in the country of Marovia in 2000 and in 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.`,
      chart: {
        type: 'pie', title: `Electricity produced in Marovia, by source, 2000 and 2020`, unit: '% of the total',
        x: ['Coal', 'Gas', 'Nuclear', 'Hydropower', 'Wind and solar'],
        series: [
          { name: '2000', data: [48, 26, 10, 9, 7] },
          { name: '2020', data: [18, 30, 9, 9, 34] }
        ]
      },
      features: [
        `Overview: coal lost its leading position, while wind and solar grew from the smallest source to the largest.`,
        `Coal supplied almost half of the electricity in 2000 (48%) but only 18% in 2020.`,
        `Wind and solar rose from 7% to 34%, almost five times the earlier share.`,
        `Gas was second in both years and rose slightly, from 26% to 30%.`,
        `Nuclear power (10% and 9%) and hydropower (9% in both years) hardly changed.`,
        `Coal and gas together fell from 74% to 48%, so by 2020 they produced less than half of the total.`
      ],
      model: `The two pie charts compare the sources from which electricity was generated in Marovia in 2000 and 2020.\n\nOverall, the country moved away from coal, which had been by far the most important source at the start of the period, towards wind and solar power, which had become the largest by the end. The shares of the other three sources changed relatively little.\n\nIn 2000, coal accounted for almost half of all electricity (48%), nearly twice as much as gas, which was in second place at 26%. Twenty years later, the figure for coal had fallen dramatically to just 18%. Gas, by contrast, rose slightly to 30% and remained the second largest source. As a result, these two fuels together supplied less than half of the total in 2020, compared with roughly three quarters in 2000.\n\nThe most striking increase was in wind and solar power. While they produced only 7% of the country's electricity in 2000, less than any other source, their share had risen almost fivefold to 34% by 2020. Nuclear power, on the other hand, slipped from 10% to 9%, and hydropower remained unchanged at 9%.`
    },
    task2: {
      type: 'problem',
      prompt: `In many towns that are popular with tourists, life is becoming more difficult for the people who live there. What problems does tourism cause for local residents, and what can be done to reduce them?`,
      ideas: [
        `Homes are turned into holiday lets, so rents rise and young people have to move away.`,
        `Shops for residents, such as bakers and hardware shops, are replaced by souvenir shops and cafés.`,
        `Streets, buses and beaches are overcrowded, and noise and litter increase, especially in summer.`,
        `Councils can limit or license short-term holiday lets and tax empty second homes.`,
        `A small charge on overnight visitors can pay for cleaning, buses and affordable housing.`,
        `Visitors can be spread out: daily limits, timed tickets, and promoting quieter places and seasons.`
      ],
      model: `Tourism brings income and employment to many towns, but it can also make them less pleasant places in which to live. In my view, the most serious problems are the rising cost of housing and the pressure on public space, and both can be reduced if local authorities are prepared to act.\n\nThe first problem is housing. When owners discover that they can earn more from a week of holiday visitors than from a month's rent, ordinary flats disappear from the market. Rents rise for those that remain, and the people who suffer most are young families and the workers on whom the tourist industry itself depends. The second problem is overcrowding. In the busiest months, residents may find that buses are full, streets are noisy at night and shops which once sold bread or tools now offer nothing but souvenirs. Over time, a living community can turn into little more than a stage for visitors.\n\nHowever, there are practical measures that could help. To protect housing, councils could require a licence for every short-term let and limit the number issued in each district. Where this is done strictly, at least some homes should return to local tenants. In addition, a modest charge could be added to each night that a tourist spends in the town, provided that the money is used for things residents need, such as street cleaning, public transport and affordable homes. Finally, visitors themselves can be spread more evenly. For example, popular sights could sell a fixed number of timed tickets each day, while advertising could draw attention to quieter areas and to the months outside the summer.\n\nIn conclusion, although tourism often drives up housing costs and overcrowds the places it depends on, these effects are not inevitable. With sensible limits on holiday lets and a fair contribution from visitors, a town can welcome tourists and still belong to the people who live there.`
    }
  },

  speaking: {
    part1: [
      { topic: `Getting around`, qs: [
        `How do you usually travel to school or work?`,
        `Do you enjoy that journey? Why, or why not?`,
        `Is public transport good where you live?`,
        `Would you like to travel by bicycle more often?`
      ] },
      { topic: `Photographs`, qs: [
        `Do you take a lot of photographs?`,
        `What do you like to take photographs of?`,
        `Do you ever print your photographs, or do you keep them on your phone?`,
        `Do you like being in photographs yourself?`
      ] },
      { topic: `Shopping`, qs: [
        `Do you enjoy shopping?`,
        `Do you prefer to buy things online or in a shop?`,
        `What was the last thing you bought for yourself?`
      ] }
    ],
    part2: {
      card: `Describe something you own that would be difficult to replace.`,
      points: [
        `what it is`,
        `how you got it`,
        `how often you use it or look at it`,
        `and explain why it would be difficult to replace.`
      ],
      model: `I'm going to talk about a wristwatch that used to belong to my grandfather. It isn't valuable in terms of money. In fact, I doubt anyone would pay very much for it. It's a plain steel watch with a brown leather strap, and there's a scratch across the glass that he always said he'd get fixed.

He gave it to me about three years ago, on the day I started at a new school. I remember being quite nervous that morning, and he took it off his own wrist and told me that he'd worn it on his first day at work. I didn't know what to say, really. I just put it on, and it was far too big for me.

I don't wear it every day, because I'm terrified of losing it. But I always put it on for exams and other important occasions, and it's become a bit of a ritual. I have to wind it up by hand, which most people of my age have never done, and I find that strangely calming.

As for why it would be hard to replace, well, you could probably find a similar watch in a second-hand shop. But it wouldn't have that scratch, and it wouldn't have been his. He passed away last year, so now, whenever I look at it, I think of him handing it to me in the kitchen. What makes it special isn't the object itself but the story that comes with it, and you can't buy that anywhere.`,
      follow: [
        `Do you think you will still have it in twenty years?`,
        `Are you usually careful with your possessions?`
      ]
    },
    part3: [
      `What kinds of possessions do people in your country value most?`,
      `Why do some people keep things that they never use?`,
      `Do you think people today buy more than they need? Why?`,
      `Should companies be made to produce things that last longer?`,
      `How has online shopping changed people's attitudes to what they own?`,
      `Is it better to spend money on experiences than on objects?`
    ]
  }
}); })(typeof window !== 'undefined' ? window : globalThis);
