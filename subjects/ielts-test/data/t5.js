/* Fresh IELTS Test Room: Practice Test 5. Original material written for Fresh; not taken from any published test. */
(function (r) { (r.IELTS_TESTS = r.IELTS_TESTS || []).push({
  id: 't5', title: 'Practice Test 5',

  listening: { parts: [
    /* ---------- Part 1 ---------- */
    {
      context: `You will hear a telephone conversation between a student who is looking for a room to rent and a woman who works in a university accommodation office.`,
      voices: { A: { name: 'Accommodation officer', v: 'f' }, B: { name: 'Student', v: 'm', acc: 'US' } },
      script: [
        { s: 'A', t: `Good afternoon, university accommodation office. This is Janet speaking.` },
        { s: 'B', t: `Hi there. I'm starting a master's course in January, and I'm looking for a room in a shared house. Somebody told me you keep a list.` },
        { s: 'A', t: `We do, yes. It's rather short at this time of year, but let me have a look. Do you have a maximum rent in mind?` },
        { s: 'B', t: `I was hoping to stay under £550 a month.` },
        { s: 'A', t: `Right. Well, there are three that might suit you. Have you got something to write with?` },
        { s: 'B', t: `Yes, go ahead.` },
        { s: 'A', t: `The first is in Park Street. It's the cheapest of the three. It was £430 last year, but the landlord has brought it down a little, to £410.` },
        { s: 'B', t: `£410. That's a lot less than I expected. What's wrong with it?` },
        { s: 'A', t: `Nothing's wrong with it, exactly. It's in a great position. You could be at the main library in five minutes, on foot.` },
        { s: 'B', t: `Oh, that would be handy.` },
        { s: 'A', t: `It would, but I do have to warn you about the noise. There's a bakery on the ground floor, and they start work at four in the morning. The last student who lived there said it smelled wonderful, but he never got a full night's sleep.` },
        { s: 'B', t: `Hmm. I'm a pretty light sleeper. What's the second one?` },
        { s: 'A', t: `The second is in Thorley Road. That's T-H-O-R-L-E-Y. The rent is £465.` },
        { s: 'B', t: `Thorley Road. OK. And what's that like?` },
        { s: 'A', t: `It's a big old house with four students in it already, all very friendly, I'm told. What people like about it is the garden. It's enormous, and in summer they eat out there nearly every evening.` },
        { s: 'B', t: `Sounds nice. Is it close to the campus?` },
        { s: 'A', t: `I'm afraid not. That's the drawback. It's right on the edge of the city. You'd have to catch a bus, and at busy times it takes 45 minutes.` },
        { s: 'B', t: `Wow, OK. That's quite a long way. And the third one?` },
        { s: 'A', t: `The third is in a modern building called Canal Court. It's more expensive, at £530, but that does include all your bills, so you wouldn't be paying extra for heating or water.` },
        { s: 'B', t: `Or for the internet?` },
        { s: 'A', t: `No, that's included as well. And there's a gym in the basement, which residents can use without paying anything.` },
        { s: 'B', t: `A free gym? I'm paying £30 a month for one at the moment. So is there a catch?` },
        { s: 'A', t: `Only a small one. You'd have your own bathroom, but the kitchen is shared with five other people. It can get a bit crowded around dinner time, apparently.` },
        { s: 'B', t: `I can live with that. I don't cook very much. You know, I think I'd like to see Canal Court first.` },
        { s: 'A', t: `Good choice. I can arrange a visit for you. The manager shows people round on Wednesdays and Fridays. Would this Wednesday suit you?` },
        { s: 'B', t: `I'm working on Wednesday. Could we make it Friday?` },
        { s: 'A', t: `Friday it is. Shall we say half past two?` },
        { s: 'B', t: `Perfect. Who should I ask for?` },
        { s: 'A', t: `His name is Mr Ashdown. I'll spell it for you: A-S-H-D-O-W-N. He'll meet you at the front door.` },
        { s: 'B', t: `Great. Do I need to bring anything with me? Some kind of ID?` },
        { s: 'A', t: `He won't need to see any ID at this stage. But if you decide you want the room, he'll ask for a reference, so it's a good idea to have that with you. A letter from an employer or a previous landlord would be fine.` },
        { s: 'B', t: `I can get a reference from my boss. And would I have to pay a deposit there and then?` },
        { s: 'A', t: `No, not on the day. That comes later, when you sign the contract.` },
        { s: 'B', t: `That's really helpful. Thanks, Janet.` },
        { s: 'A', t: `You're very welcome. Do ring me again if it doesn't work out.` }
      ],
      groups: [
        { type: 'completion', variant: 'table', instr: `Complete the table below. Write ONE WORD AND/OR A NUMBER for each answer.`, limit: { words: 1, number: true },
          title: `Rooms available from January`,
          head: [`Address`, `Rent per month (£)`, `Good point`, `Problem`],
          rows: [
            [`Park Street`, 0, `Close to the library`, 1],
            [2, `465`, 3, 4],
            [`Canal Court`, `530, including bills`, 5, 6]
          ],
          items: [
            { text: `____`, a: ['410', '£410'],
              why: `"It was £430 last year, but the landlord has brought it down a little, to £410."` },
            { text: `Noise early in the morning from the ____`, a: ['bakery'],
              why: `"There's a bakery on the ground floor, and they start work at four in the morning."` },
            { text: `____ Road`, a: ['Thorley'],
              why: `The name is spelt out: T-H-O-R-L-E-Y.` },
            { text: `Very large ____`, a: ['garden'],
              why: `"What people like about it is the garden. It's enormous." The house is big too, but it is the garden that people like about it.` },
            { text: `The journey by bus can take ____ minutes`, a: ['45'],
              why: `"You'd have to catch a bus, and at busy times it takes 45 minutes."` },
            { text: `Free use of the ____`, a: ['gym'],
              why: `"There's a gym in the basement, which residents can use without paying anything."` },
            { text: `The ____ is shared with five other people`, a: ['kitchen'],
              why: `"You'd have your own bathroom, but the kitchen is shared with five other people."` }
          ] },
        { type: 'completion', variant: 'note', instr: `Complete the notes below. Write ONE WORD ONLY for each answer.`, limit: { words: 1 },
          title: `Visit to Canal Court`,
          items: [
            { text: `Day: ____, at 2.30`, a: ['Friday'],
              why: `The manager is there on Wednesdays and Fridays. The student is working on Wednesday, so they agree on Friday.` },
            { text: `Ask for: Mr ____`, a: ['Ashdown'],
              why: `The name is spelt out: A-S-H-D-O-W-N.` },
            { text: `Bring: a ____`, a: ['reference'],
              why: `If he wants the room "he'll ask for a reference, so it's a good idea to have that with you". No ID is needed at this stage, and the deposit comes later. The "letter" is only one form a reference can take.` }
          ] }
      ]
    },

    /* ---------- Part 2 ---------- */
    {
      context: `You will hear the volunteer manager of a film festival speaking to people who will be helping at the event.`,
      voices: { A: { name: 'Volunteer manager', v: 'm', acc: 'AU' } },
      script: [
        { s: 'A', t: `Good evening, everyone, and thank you all for coming. My name's Marcus Webb, and I look after the volunteers here at the Westmere Film Festival. We open in just over a week, so tonight I'd like to give you some background, go through a few practical matters, and then tell you about the four places where we'll be showing films.` },
        { s: 'A', t: `First, a bit of history. The festival is fifteen years old this year. These days we show films from more than forty countries, and people assume that was always the plan. In fact it started when the town's only cinema was about to be knocked down. A few residents put on a weekend of films to raise money to save it. They succeeded, as it happens, and they'd enjoyed themselves so much that they did the same again the following year. The famous directors only started to come much later.` },
        { s: 'A', t: `So what's special about this year? We're not bigger than before. We're showing about ninety films, the same as last time, and we're running for ten days, as usual. The thing I'm proudest of is that well over half of our films are by directors who have never made a full-length film before. We've always tried to include one or two, but never on this scale, and I think it's going to be very exciting.` },
        { s: 'A', t: `Now, your shifts. When you filled in the form, a lot of you asked for evenings, and I'm sorry that not all of you have got what you wanted. If you can't manage a shift you've been given, please don't just stay at home, and please don't ring the office, because the phones will be ringing all day. What we'd like you to do is find another volunteer to swap with, and then let us know by email. There's a group page where you can post messages to each other.` },
        { s: 'A', t: `People always want to know whether they'll be able to see the films. Of course you will, though not while you're on duty. For every shift you work, we'll give you a ticket for a film of your choice. The only ones you can't use it for are the opening and closing nights, since those are already sold out. I'm sorry to say we can't give you tickets for friends as well.` },
        { s: 'A', t: `There are a couple of things to bring with you on your first day. We'll give you a festival T-shirt when you arrive, so don't worry about what to wear, and there'll be sandwiches and hot drinks in the volunteers' room. But some of you will be showing people to their seats in the dark, so do bring a torch. A small one is fine. And we shall need to take a copy of your photo ID before we can give you a pass, so please don't forget that, or you'll have to go home and fetch it. Pens, maps, programmes and so on will all be waiting for you.` },
        { s: 'A', t: `OK, on to the venues. We have four this year, and they're all quite different. The Regent is our main cinema, the one that was saved all those years ago. It's a beautiful building, but it was built in 1928, and the entrance is up a flight of steps, with no lift. We do have a side door for wheelchair users, but nobody can open it from the outside. So if you're working there, please keep an eye out for anyone who needs help getting in.` },
        { s: 'A', t: `Then there's the Harbour Studio. It's very small, with only sixty seats, and it's where we show the short films. Tickets there aren't numbered, so people can sit wherever they like. That means a queue forms outside, often an hour before the film, and your main job will be to keep it orderly and make sure it doesn't block the pavement.` },
        { s: 'A', t: `The third venue is the University Theatre. It's the largest, and it's also where we hold our question and answer sessions, when the directors come and talk about their work after the film. We need volunteers there to carry microphones round to people in the audience who want to ask something. If you're shy, don't worry, you won't have to say anything yourself.` },
        { s: 'A', t: `And finally, there's the Market Square. This is something people really love. We put up a big screen and show family films in the open air, free of charge. You'll be giving out blankets, because it does get cold after dark, even in June. Everything there depends on the weather, of course. If there's heavy rain we'll have to call it off, so look at your messages before you leave home.` },
        { s: 'A', t: `Right, does anybody have any questions?` }
      ],
      groups: [
        { type: 'mcq', instr: `Choose the correct letter, A, B or C.`,
          items: [
            { q: `The festival was first held in order to`,
              o: [`bring foreign films to the town.`, `prevent a building from being destroyed.`, `attract well-known directors.`], a: 1,
              why: `The cinema "was about to be knocked down" and residents showed films "to raise money to save it". Foreign films and famous directors came later.` },
            { q: `What is different about the festival this year?`,
              o: [`It will last longer.`, `It will show more films.`, `It will include more work by new directors.`], a: 2,
              why: `"Well over half of our films are by directors who have never made a full-length film before", which has never happened "on this scale". The number of films and the ten days are the same as usual.` },
            { q: `Volunteers who cannot work one of their shifts should first`,
              o: [`find someone to change with.`, `telephone the festival office.`, `send an email to the manager.`], a: 0,
              why: `"Find another volunteer to swap with, and then let us know by email." The email comes second, and he asks people not to ring.` },
            { q: `What will volunteers be given for each shift that they work?`,
              o: [`a ticket for the closing night`, `a free ticket for one film`, `tickets for themselves and a friend`], a: 1,
              why: `"For every shift you work, we'll give you a ticket for a film of your choice." It cannot be used for the opening or closing night, and there are none for friends.` }
          ] },
        { type: 'multi', instr: `Choose TWO letters, A to E.`, q: `Which TWO things must volunteers bring on their first day?`,
          o: [`identification`, `food and drink`, `a torch`, `a pen`, `a map`], a: [0, 2],
          why: `"Do bring a torch", and they "need to take a copy of your photo ID". Sandwiches and hot drinks are provided, and pens and maps "will all be waiting for you".` },
        { type: 'match', variant: 'match', instr: `What does the speaker say about each of the following places? Choose FOUR answers from the box and write the correct letter, A to F, next to each place.`,
          options: [
            { k: 'A', t: `Films there may be cancelled.` },
            { k: 'B', t: `People may have to wait outside in a line.` },
            { k: 'C', t: `Volunteers will need to speak to the audience.` },
            { k: 'D', t: `Some visitors will need help to enter.` },
            { k: 'E', t: `There is a lift for visitors.` },
            { k: 'F', t: `Members of the audience can take part.` }
          ],
          items: [
            { q: `The Regent`, a: 'D',
              why: `The entrance is up steps "with no lift", so E is wrong. The side door for wheelchair users cannot be opened from outside: "keep an eye out for anyone who needs help getting in".` },
            { q: `Harbour Studio`, a: 'B',
              why: `"A queue forms outside, often an hour before the film."` },
            { q: `University Theatre`, a: 'F',
              why: `At the question and answer sessions, volunteers take microphones "to people in the audience who want to ask something". C is wrong because "you won't have to say anything yourself".` },
            { q: `Market Square`, a: 'A',
              why: `The films are shown in the open air. "If there's heavy rain we'll have to call it off."` }
          ] }
      ]
    },

    /* ---------- Part 3 ---------- */
    {
      context: `You will hear two education students, Rosa and Ben, talking about an essay they are writing together on children's playgrounds.`,
      voices: { R: { name: 'Rosa', v: 'f' }, B: { name: 'Ben', v: 'm' } },
      script: [
        { s: 'B', t: `Rosa, have you had a chance to think about our essay on playgrounds?` },
        { s: 'R', t: `I have. I spent Saturday morning just watching children in the playground near my flat. I took my nephew, so I didn't look too strange.` },
        { s: 'B', t: `Good idea. Did you notice anything useful?` },
        { s: 'R', t: `Well, I was expecting them to fight over the swings, or else to stare at their phones. What I didn't expect was how little time they spent on any of the equipment. They'd go down the slide once or twice and then run off to play with sticks and mud under the trees.` },
        { s: 'B', t: `That's interesting. It fits in with what I've been reading, actually. OK, so shall we decide what the essay is going to argue? The title's very broad.` },
        { s: 'R', t: `It is. We could write about the history of playgrounds, but I think that's been done to death. And there isn't much we can say about cost without proper figures.` },
        { s: 'B', t: `What about risk? Whether playgrounds have become so safe that children don't learn anything from them?` },
        { s: 'R', t: `Yes, I like that much better. Let's make that our main question.` },
        { s: 'B', t: `Great. In that case we need to say something about the 1990s, when so many playgrounds were rebuilt with rubber floors and lower climbing frames.` },
        { s: 'R', t: `Right. I'd always thought that was because the number of accidents was going up.` },
        { s: 'B', t: `Everyone thinks so. But the figures hardly changed. It was local councils being afraid that parents would take them to court.` },
        { s: 'R', t: `So it was legal, really, rather than medical. And were the parents themselves asking for it?` },
        { s: 'B', t: `Not that I can find. OK, how shall we collect our own information? We've got to have some for this module. Interviews?` },
        { s: 'R', t: `We'd need permission from the parents to interview children, and that would take weeks. I suppose we could send the parents a questionnaire instead.` },
        { s: 'B', t: `Nobody ever fills them in. What you did on Saturday, though, watching and making notes. Why don't we do that properly, in three or four different playgrounds?` },
        { s: 'R', t: `Actually, yes. We could draw a plan of each one and mark where the children go. That would be really clear.` },
        { s: 'B', t: `Perfect. And Dr Amin wants us to hand in something by the end of next week, doesn't he? Is it the introduction?` },
        { s: 'R', t: `No, that was the other group. He's seen our outline already and he was happy with it. It's the list of sources he wants, with a sentence or two about each one.` },
        { s: 'B', t: `Oh, yes. Well, let's go through them now, then. I've got five here. The first is the book by Holloway.` },
        { s: 'R', t: `I've read that one. All of the ideas are there, but goodness, it's hard work. I had to read some paragraphs three times.` },
        { s: 'B', t: `Me too. The sentences go on for ever. Still, we can't leave it out. Then there's the article by Petrov, the one about playgrounds in Norway.` },
        { s: 'R', t: `I thought it was really well done. My only worry is that he visited just two playgrounds, and they were both in the same town.` },
        { s: 'B', t: `Yes, you can't say much about a whole country from that. We'll have to be careful how we use it. What did you make of the report from the city council?` },
        { s: 'R', t: `It's full of good photographs. But hang on, didn't the council build most of those playgrounds?` },
        { s: 'B', t: `They did, so they were hardly going to say anything bad about them.` },
        { s: 'R', t: `Exactly. It only tells one side of the story. Right, number four, the paper by Lindqvist on how children climb.` },
        { s: 'B', t: `That's from 1987. I nearly left it off the list. But do you know, everything I've read since then says the same thing. Nobody's improved on it.` },
        { s: 'R', t: `I agree. It might be old, but it could have been written yesterday. We should definitely use it. And the last one's the website, Play Today.` },
        { s: 'B', t: `I found some great statistics on it. The trouble is, it doesn't say where any of them come from.` },
        { s: 'R', t: `No, I looked as well. There are no references at all, and there isn't even a name on it. I don't think Dr Amin would accept that.` },
        { s: 'B', t: `No. Let's look for the original figures somewhere else, then. Shall we meet again on Thursday?` },
        { s: 'R', t: `Thursday's fine. See you then.` }
      ],
      groups: [
        { type: 'mcq', instr: `Choose the correct letter, A, B or C.`,
          items: [
            { q: `What surprised Rosa when she watched children in a playground?`,
              o: [`They argued about the equipment.`, `They were not very interested in the equipment.`, `They spent a lot of time looking at their phones.`], a: 1,
              why: `"What I didn't expect was how little time they spent on any of the equipment." Fighting over swings and staring at phones are what she had expected to see.` },
            { q: `What will be the main subject of the essay?`,
              o: [`how playgrounds have changed over time`, `how much playgrounds cost`, `whether playgrounds should be less safe`], a: 2,
              why: `Ben suggests the question of whether playgrounds are "so safe that children don't learn anything", and Rosa says "Let's make that our main question". History has been "done to death" and they have no figures for cost.` },
            { q: `According to Ben, playgrounds were rebuilt in the 1990s because`,
              o: [`councils were worried about legal action.`, `the number of accidents had increased.`, `parents were demanding changes.`], a: 0,
              why: `Councils were "afraid that parents would take them to court". Accident figures "hardly changed", and he cannot find that parents were asking for changes.` },
            { q: `How will the students collect their own information?`,
              o: [`by interviewing children`, `by sending questions to parents`, `by observing children at play`], a: 2,
              why: `They will do "properly" what Rosa did on Saturday, "watching and making notes". Interviews need permission, and nobody fills in questionnaires.` },
            { q: `What do the students have to give Dr Amin next week?`,
              o: [`the introduction to their essay`, `an outline of their essay`, `notes on what they have read`], a: 2,
              why: `"It's the list of sources he wants, with a sentence or two about each one." The introduction was for another group, and he has already seen the outline.` }
          ] },
        { type: 'match', variant: 'match', instr: `What opinion do the students give about each of the following sources? Choose FIVE answers from the box and write the correct letter, A to G, next to each source.`,
          options: [
            { k: 'A', t: `It is difficult to read.` },
            { k: 'B', t: `It is still reliable today.` },
            { k: 'C', t: `It contains too many pictures.` },
            { k: 'D', t: `It is not balanced.` },
            { k: 'E', t: `It is based on too few examples.` },
            { k: 'F', t: `It repeats the ideas of other writers.` },
            { k: 'G', t: `It does not show where its information comes from.` }
          ],
          items: [
            { q: `The book by Holloway`, a: 'A',
              why: `"It's hard work. I had to read some paragraphs three times", and Ben adds that the sentences "go on for ever".` },
            { q: `The article by Petrov`, a: 'E',
              why: `He "visited just two playgrounds, and they were both in the same town".` },
            { q: `The city council report`, a: 'D',
              why: `The council built the playgrounds itself, so the report "only tells one side of the story". Rosa likes the photographs, so C is wrong.` },
            { q: `The paper by Lindqvist`, a: 'B',
              why: `It is from 1987 but "it could have been written yesterday". Later writers say the same thing as Lindqvist, not the other way round, so F is wrong.` },
            { q: `The Play Today website`, a: 'G',
              why: `"It doesn't say where any of them come from", and "there are no references at all".` }
          ] }
      ]
    },

    /* ---------- Part 4 ---------- */
    {
      context: `You will hear part of a lecture about the history of vanilla.`,
      voices: { A: { name: 'Lecturer', v: 'f', acc: 'AU' } },
      script: [
        { s: 'A', t: `Good afternoon. We use the word "vanilla" in English to mean something plain or ordinary. I hope that by the end of today's lecture you'll agree that this is very unfair, because real vanilla is one of the most difficult crops in the world to produce, and it has a remarkable history.` },
        { s: 'A', t: `Let's begin with the plant itself. Vanilla comes from an orchid. There are more than twenty-five thousand kinds of orchid, and they're grown for their flowers, but this is just about the only one that is of any importance as a food. It grows as a vine, climbing up the trunks of trees, and in the wild it can reach a length of thirty metres. What we call a vanilla pod is really its fruit, and it's full of thousands of tiny black seeds.` },
        { s: 'A', t: `The plant is native to Mexico and Central America. The first people known to have grown it were the Totonac, who lived near the Gulf coast. In the fifteenth century they were conquered by the Aztecs, and they had to pay them a tax in the form of vanilla. The Aztec nobles used it to flavour a drink made from chocolate, and it was in that drink that the Spanish first came across it. For a long time after that, Europeans thought of vanilla as something you added to chocolate, and nothing more.` },
        { s: 'A', t: `Before long, people in Europe wanted to grow it for themselves. They took plants to their glasshouses at home, and to their tropical colonies. The vines grew beautifully. They even flowered. But, year after year, they produced no pods, and for about three hundred years Mexico remained the only place that could supply the world. The explanation, when it came, was a simple one. In Mexico the flowers were visited by certain local bees, and these bees didn't exist anywhere else. Without insects to carry the pollen, there was no fruit.` },
        { s: 'A', t: `The person who broke Mexico's hold on the trade was not a scientist. In 1841, on the French island of Réunion, in the Indian Ocean, a twelve-year-old boy called Edmond Albius discovered that he could pollinate the flower by hand. Edmond was enslaved, and he had never been to school, though he had learned a lot about plants from the man who owned the estate. Using nothing but his thumb and a thin stick, he lifted the small flap that separates the male and female parts of the flower and pressed the two together. It took a few seconds. Others had managed it before him in laboratories, but their methods were too slow to be of any use to farmers. Edmond's is still the one used today.` },
        { s: 'A', t: `I wish I could say that it made him rich. He was given his freedom when slavery was abolished on the island in 1848, but he received no share of the profits, and he died in poverty in 1880. Meanwhile, his technique had spread to Madagascar, which now grows more vanilla than any other country.` },
        { s: 'A', t: `So why does it cost so much? The main reason is labour. Each flower opens for just one day, usually in the morning, so workers have to go through the plantation every single day in the flowering season, and pollinate each one by hand. The pods then stay on the vine for about nine months. When they're picked, they're green, and they have no smell at all. To bring out the flavour, they're put in hot water for a few minutes, and then, over several weeks, they're laid out in the sun by day and wrapped in blankets at night. Finally they're left in wooden boxes for some months. Theft is such a problem that some farmers mark their pods with a pattern of tiny holes, so that they can prove who they belong to.` },
        { s: 'A', t: `Not surprisingly, people looked for something cheaper. In 1874 two German chemists succeeded in making vanillin, the main substance that gives vanilla its flavour, and they made it from a material found in pine trees. Since then it's been produced from wood waste left over from making paper, and nowadays most of it is made from oil. By far the greater part of the vanilla flavour we eat has never been anywhere near an orchid. But real vanilla contains several hundred other substances as well, and that is why, for the best chefs, nothing else will do.` }
      ],
      groups: [
        { type: 'completion', variant: 'note', instr: `Complete the notes below. Write ONE WORD ONLY for each answer.`, limit: { words: 1 },
          title: `The history of vanilla`,
          items: [
            { text: `The plant: a type of orchid that climbs trees. A vanilla pod is the plant's ____.`, a: ['fruit'],
              why: `"What we call a vanilla pod is really its fruit." The seeds are inside it.` },
            { text: `Mexico: the Totonac people had to give vanilla to the Aztecs as a ____.`, a: ['tax'],
              why: `"They had to pay them a tax in the form of vanilla."` },
            { text: `Europeans first met vanilla in a drink that contained ____.`, a: ['chocolate'],
              why: `The Aztecs flavoured "a drink made from chocolate, and it was in that drink that the Spanish first came across it".` },
            { text: `For about 300 years the plant gave no pods outside Mexico because the right ____ did not live elsewhere.`, a: ['bees', 'insects'],
              why: `The flowers "were visited by certain local bees, and these bees didn't exist anywhere else". She also calls them insects.` },
            { text: `1841: Edmond Albius found a way to pollinate the flower using his thumb and a ____.`, a: ['stick'],
              why: `"Using nothing but his thumb and a thin stick."` },
            { text: `Earlier methods were too ____ for farmers to use.`, a: ['slow'],
              why: `"Others had managed it before him in laboratories, but their methods were too slow to be of any use to farmers."` },
            { text: `Today the country that grows the most vanilla is ____.`, a: ['Madagascar'],
              why: `The technique spread "to Madagascar, which now grows more vanilla than any other country".` }
          ] },
        { type: 'completion', variant: 'short', instr: `Answer the questions below. Write ONE WORD AND/OR A NUMBER for each answer.`, limit: { words: 1, number: true },
          items: [
            { text: `For how many months do the pods stay on the vine?`, a: ['nine', '9'],
              why: `"The pods then stay on the vine for about nine months." The other periods she gives are for treating the pods after they are picked.` },
            { text: `What are the pods wrapped in at night?`, a: ['blankets'],
              why: `They are "laid out in the sun by day and wrapped in blankets at night". The wooden boxes come later.` },
            { text: `What is most artificial vanillin made from today?`, a: ['oil'],
              why: `"Nowadays most of it is made from oil." Pine trees and wood waste were used earlier.` }
          ] }
      ]
    }
  ] },

  reading: { passages: [
    /* ---------- Passage 1 ---------- */
    {
      title: `The thread across the ocean`,
      intro: `How Europe and North America were first joined by telegraph`,
      paras: [
        { k: 'A', t: `In the early 1850s a telegraph message could travel between the cities of the eastern United States, or across much of western Europe, in minutes, but news from one continent to the other still travelled at the speed of a ship. A letter from London took at least ten days to reach New York, and an answer took ten more. Merchants bought and sold in ignorance of prices, and governments made decisions on the basis of events that had long since changed. The solution seemed obvious: a wire on the bed of the Atlantic. Many engineers considered it a fantasy. The ocean was over 3,000 kilometres wide and in places about four kilometres deep, and nobody had ever made, let alone laid, a cable of such a length.` },
        { k: 'B', t: `The first difficulty was to keep the electricity in and the water out. Rubber, the obvious choice, was found to rot in the sea. The answer came from the forests of South-East Asia. A tree which grew in the Malay Peninsula and the neighbouring islands produced a milky sap called gutta-percha, which local people had long used to make the handles of tools. It became soft in hot water, so that it could be pressed into any shape, and when it cooled it set hard. A surgeon in Singapore, William Montgomerie, sent samples to London in the 1840s, thinking that it might be useful for medical instruments. It proved to be an excellent insulator, and what was more, it lasted for years in cold salt water. In 1851 a cable covered with it was successfully laid between England and France.` },
        { k: 'C', t: `The driving force behind the Atlantic project was Cyrus Field, a New Yorker who had made a fortune in paper, retired at the age of 33 and knew nothing whatever about electricity. What he did have was energy and a gift for persuading people to part with their money. After a failure in 1857, when the cable snapped and sank, a new method was tried the following summer. Two ships, the Agamemnon and the Niagara, met in the middle of the ocean, each carrying half of the cable. The ends were joined, and the ships set off in opposite directions. Even then the line broke several times, and the crews had to return and start again. At last, on 5 August 1858, both ends were ashore.` },
        { k: 'D', t: `The public reaction was extraordinary. In New York there were processions and church services, and fireworks launched in celebration set fire to the roof of the City Hall. A famous jeweller sold short lengths of left-over cable as souvenirs. Yet all was not well. The signals were so weak that Queen Victoria's greeting to the American president, which was only 98 words long, took about sixteen hours to send. The company said nothing of this to the newspapers. After about three weeks the messages became unreadable, and then stopped altogether. The mood changed at once, and some people claimed that the whole thing had been a trick, and that no message had ever crossed the ocean.` },
        { k: 'E', t: `Much of the blame fell on the company's chief electrician, Wildman Whitehouse, a doctor by training. Believing that a long cable needed a powerful push, he had applied as much as 2,000 volts to it, which probably destroyed insulation that was already faulty. One of the directors, the Scottish physicist William Thomson, had argued for the opposite approach. A thicker copper wire would carry the signal more easily, he said, and if the current was tiny then the receiving instrument should be made more sensitive. He had even designed one, in which a beam of light reflected from a small mirror magnified the slightest movement. An official inquiry was held. It heard from dozens of witnesses, and its report, published in 1861, came down firmly on Thomson's side.` },
        { k: 'F', t: `The American Civil War delayed any further attempt until 1865. By then there was a ship big enough to carry the entire cable on its own. The Great Eastern, designed to take 4,000 passengers to Australia without refuelling, had been a commercial disaster, and her owners were happy to find a use for her. On the first voyage the cable broke when two-thirds of it had been laid, and the end disappeared into deep water. The following year she tried again, with an improved cable and better machinery, and on 27 July 1866 she reached a small fishing village in Newfoundland with the line intact. Then she did something even more remarkable. She went back to the spot where the 1865 cable had been lost, managed to catch it with a hook at the end of several kilometres of rope, joined a new length to it and completed that one too. The two continents now had not one link but two.` },
        { k: 'G', t: `They have never been cut off from each other since. In the beginning only governments, newspapers and large businesses could afford the service, for even the shortest message cost £20, more than a labourer earned in several months. Within a few decades, cables had reached India, Australia and Japan. One group of people, however, had little reason to celebrate. To obtain gutta-percha quickly, collectors usually cut down the whole tree, and each one yielded only a small quantity. Millions were destroyed, and by the 1890s the species had almost vanished from large areas of the Malay Peninsula. Today nearly all the data that passes between continents still travels along the sea bed. The wires are made of glass, and the insulation is plastic, but many of the routes would be familiar to a Victorian engineer.` }
      ],
      groups: [
        { type: 'tfng', variant: 'tfng', instr: `Do the following statements agree with the information given in the passage? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.`,
          items: [
            { q: `Gutta-percha was unknown to the people of South-East Asia before Europeans arrived.`, a: 'F',
              why: `Paragraph B: "local people had long used" it "to make the handles of tools".` },
            { q: `The cable laid in 1851 was longer than any laid before it.`, a: 'NG',
              why: `Paragraph B says it ran between England and France and was laid successfully. It does not compare its length with that of earlier cables.` },
            { q: `Cyrus Field had no scientific knowledge of the telegraph when he became involved.`, a: 'T',
              why: `Paragraph C: he "knew nothing whatever about electricity".` },
            { q: `The company informed the public that the 1858 cable was working slowly.`, a: 'F',
              why: `Paragraph D: after describing how slow the signals were, it says "The company said nothing of this to the newspapers."` },
            { q: `Whitehouse lost his job because of the failure of the 1858 cable.`, a: 'NG',
              why: `Paragraph E says that much of the blame fell on him. What happened to his job is not mentioned.` },
            { q: `The Great Eastern was built for a different purpose.`, a: 'T',
              why: `Paragraph F: she was "designed to take 4,000 passengers to Australia", not to lay cables.` }
          ] },
        { type: 'completion', variant: 'short', instr: `Answer the questions below. Choose NO MORE THAN TWO WORDS from the passage for each answer.`, limit: { words: 2 },
          items: [
            { text: `What did Montgomerie think gutta-percha could be used to make?`, a: ['medical instruments'],
              why: `Paragraph B: he sent samples "thinking that it might be useful for medical instruments". The handles of tools were what local people made.` },
            { text: `In which industry had Cyrus Field become rich?`, a: ['paper'],
              why: `Paragraph C: he "had made a fortune in paper".` },
            { text: `Which building in New York was damaged during the celebrations?`, a: ['City Hall'],
              why: `Paragraph D: fireworks "set fire to the roof of the City Hall".` }
          ] },
        { type: 'completion', variant: 'note', instr: `Complete the notes below. Choose ONE WORD ONLY from the passage for each answer.`, limit: { words: 1 },
          title: `After the failure of 1858`,
          items: [
            { text: `Thomson's receiving instrument used a beam of light and a ____`, a: ['mirror'],
              why: `Paragraph E: "a beam of light reflected from a small mirror magnified the slightest movement".` },
            { text: `1866: the lost cable was found and picked up with a ____ on a long rope`, a: ['hook'],
              why: `Paragraph F: the ship "managed to catch it with a hook at the end of several kilometres of rope".` },
            { text: `Effect on nature: the ____ that gave gutta-percha almost disappeared from parts of the Malay Peninsula`, a: ['species', 'tree'],
              why: `Paragraph G: "the species had almost vanished from large areas of the Malay Peninsula". "Tree" also fits, because it is the same thing.` },
            { text: `Modern cables: wires of glass, with ____ in place of gutta-percha`, a: ['plastic'],
              why: `Paragraph G: "The wires are made of glass, and the insulation is plastic."` }
          ] }
      ]
    },

    /* ---------- Passage 2 ---------- */
    {
      title: `Following our noses`,
      intro: `The human sense of smell may be far better than we have been told`,
      paras: [
        { k: 'A', t: `Ask people which of their senses they would give up most willingly, and the majority will choose smell. It is easy to see why. We think of ourselves as creatures of sight and sound, who find their way by signs and faces and leave the business of sniffing to dogs. Science seemed for a long time to support this opinion. Textbooks repeated that human beings have a feeble sense of smell, left over from a more primitive stage of life and slowly fading away. In the past few decades, however, researchers have looked more carefully at the evidence for this belief, and have found that there was very little of it.` },
        { k: 'B', t: `The idea can be traced back to Paul Broca, a French anatomist of the nineteenth century. Broca observed that in humans the olfactory bulb, the part of the brain that first receives signals from the nose, is tiny in relation to the brain as a whole. In many other mammals it takes up a far larger share. He did not test anybody's ability to smell. He simply concluded that humans, having developed reason and free will, were no longer ruled by their noses as animals were, and he placed them in a separate group. Later writers turned what had been an argument about behaviour into a statement about ability, and the statement hardened into fact.` },
        { k: 'C', t: `In 2017 the American neuroscientist John McGann went back over this history. Measured on its own, he pointed out, the human olfactory bulb is not small at all. It is actually larger than that of a mouse. It seems small only because the rest of the human brain is so big. What is more, when scientists counted the nerve cells in the bulbs of different mammals, they found surprisingly similar numbers, although the animals themselves ranged in size from mice to monkeys and human beings. Comparing the size of one part of the brain with the size of the whole, McGann argued, tells us nothing useful about how well that part does its job.` },
        { k: 'D', t: `A second line of evidence appeared to be stronger. In 1991 Linda Buck and Richard Axel identified the large family of genes that allow the nose to detect smells, work for which they later received the Nobel Prize. A mouse has around 1,000 kinds of working smell receptor, while human beings have only about 400. This sounds like a crushing defeat. But a single smell usually activates several receptors at once, and it is the combination that the brain recognises, in much the same way that a few dozen letters are enough to write any number of words. Four hundred receptors can therefore produce an enormous number of combinations. How many different smells we can really tell apart is still disputed, but the figure of 10,000 that was quoted for most of the twentieth century was never the result of an experiment, and few scientists would defend it now.` },
        { k: 'E', t: `If our equipment is so good, can we use it? A team at the University of California, led by Noam Sobel, decided to find out by asking people to behave like dogs. They laid a trail of chocolate scent across a field of grass, and then asked 32 people to follow it on their hands and knees, wearing blindfolds, earmuffs and thick gloves so that no other sense could help them. Two-thirds of them managed it. They even moved from side to side across the trail, just as a dog does. A few who agreed to practise for several days became more than twice as fast. Nobody was suggesting that a human could compete with a trained bloodhound, whose nose is built to take in far more air. What the experiment did suggest was that most of us are poor at this simply because we never try.` },
        { k: 'F', t: `Another argument against the human nose is that we find it so hard to describe what it tells us. Give English speakers a common smell such as cinnamon, and they will hesitate, disagree with one another and usually end by naming an object: it smells like a cake, or like my aunt's house. The linguist Asifa Majid wondered whether this was true of everyone. With a colleague, Niclas Burenhult, she worked with the Jahai, a group of hunter-gatherers who live in the rainforest of the Malay Peninsula. Their language has about a dozen words used purely for qualities of smell. One of them, for example, describes something shared by petrol, smoke and bat droppings. In tests the Jahai found it as easy to name smells as to name colours. The difficulty, it seems, is not in the human brain but in certain human cultures, which have given smell little attention and few words.` },
        { k: 'G', t: `We tend to discover the value of this sense only when it is gone. During the pandemic that began in 2020, millions of people temporarily lost their sense of smell, and some have never fully recovered it. Many reported that food had become dull, since much of what we call taste is in fact smell. Others were anxious that they would not notice a gas leak or a fire. More unexpected was the number who spoke of feeling cut off from other people and even from their own memories. There is no reliable drug for the condition. One treatment that has shown promise was developed by a German doctor, Thomas Hummel, years before the pandemic. Patients sniff the same four strong scents, among them lemon and rose, twice a day for several months. It does not work for everybody. But the principle behind it is encouraging: the nose, like a muscle, seems to respond to being used.` }
      ],
      groups: [
        { type: 'match', variant: 'info', instr: `The passage has seven paragraphs, A to G. Which paragraph contains the following information? Write the correct letter, A to G.`,
          items: [
            { q: `a comparison between smells and a system of writing`, a: 'D',
              why: `Paragraph D: the brain recognises combinations "in much the same way that a few dozen letters are enough to write any number of words".` },
            { q: `examples of ways in which losing the sense of smell affects people's lives`, a: 'G',
              why: `Paragraph G lists dull food, the fear of not noticing a gas leak or fire, and feeling cut off from people and memories.` },
            { q: `a reference to what most people believe about the importance of smell`, a: 'A',
              why: `Paragraph A: asked which sense they would give up, "the majority will choose smell".` },
            { q: `a description of how people were prevented from using their other senses`, a: 'E',
              why: `Paragraph E: the people following the trail wore "blindfolds, earmuffs and thick gloves so that no other sense could help them".` }
          ] },
        { type: 'match', variant: 'features', instr: `Look at the following statements and the list of researchers below. Match each statement with the correct researcher, A to F.`,
          options: [{ k: 'A', t: `Paul Broca` }, { k: 'B', t: `John McGann` }, { k: 'C', t: `Linda Buck` }, { k: 'D', t: `Noam Sobel` }, { k: 'E', t: `Asifa Majid` }, { k: 'F', t: `Thomas Hummel` }],
          items: [
            { q: `This researcher showed that the ability to talk about smells depends on culture.`, a: 'E',
              why: `Paragraph F: the Jahai named smells easily, so the difficulty is "not in the human brain but in certain human cultures".` },
            { q: `This researcher found that people could improve their sense of smell through practice in an experiment outdoors.`, a: 'D',
              why: `Paragraph E: in Sobel's test in a field, those who practised "became more than twice as fast". Hummel's patients also practise, but by sniffing four scents twice a day as a treatment, not in an outdoor experiment.` },
            { q: `This researcher drew a conclusion about humans from the relative size of a part of the brain.`, a: 'A',
              why: `Paragraph B: Broca saw that the olfactory bulb is "tiny in relation to the brain as a whole". McGann argued against drawing conclusions in this way.` },
            { q: `This researcher helped to discover how the nose is able to detect smells.`, a: 'C',
              why: `Paragraph D: Buck and Axel "identified the large family of genes that allow the nose to detect smells".` },
            { q: `This researcher questioned a belief by looking again at how it had begun.`, a: 'B',
              why: `Paragraph C: McGann "went back over this history" of the idea that humans smell badly, and argued that the reasoning behind it was wrong.` }
          ] },
        { type: 'completion', variant: 'summary', instr: `Complete the summary below. Choose ONE WORD ONLY from the passage for each answer.`, limit: { words: 1 },
          title: `Putting smells into words`,
          items: [
            { text: `When English speakers are asked about a smell, they normally compare it to an ____.`, a: ['object'],
              why: `Paragraph F: they "usually end by naming an object: it smells like a cake, or like my aunt's house".` },
            { text: `The Jahai, who live in the ____ of the Malay Peninsula, have words that are used only for smells.`, a: ['rainforest'],
              why: `Paragraph F: they are "hunter-gatherers who live in the rainforest of the Malay Peninsula".` },
            { text: `Tests showed that they could name a smell just as well as they could name ____.`, a: ['colours'],
              why: `Paragraph F: "the Jahai found it as easy to name smells as to name colours".` },
            { text: `This suggests that some cultures have simply not paid much ____ to the sense of smell.`, a: ['attention'],
              why: `Paragraph F: certain cultures "have given smell little attention and few words".` }
          ] }
      ]
    },

    /* ---------- Passage 3 ---------- */
    {
      title: `The office without walls`,
      intro: `Open-plan offices were supposed to bring people together. What went wrong?`,
      paras: [
        { k: 'A', t: `Every weekday morning, tens of millions of people sit down in a large room full of other people, put on a pair of headphones and try to pretend that they are alone. If a visitor from another century asked us to explain this, I am not sure that we could. We might say that the open-plan office is cheap, which is true. More probably we would repeat what we have been told: that it encourages conversation, breaks down barriers and allows ideas to flow. It is a charming theory. I have worked in five such offices, and I have come to believe that it is almost exactly wrong.` },
        { k: 'B', t: `The people who invented the modern open office were not trying to save money, and it would be unjust to blame them for what came later. In the late 1950s two brothers in Germany, Wolfgang and Eberhard Schnelle, looked at the typical office of their day, in which clerks sat in straight rows like pupils under the eye of a teacher, and managers hid behind closed doors. They proposed a landscape instead. Desks were to be arranged in irregular groups according to who needed to speak to whom, with plants and screens between them, and the bosses were to sit among everybody else. Whatever one thinks of the results, the intention was democratic.` },
        { k: 'C', t: `In America, Robert Propst had a similar ambition. The furniture system that he designed in the 1960s gave each worker several surfaces to work at, some of them for standing, and movable panels that could be opened out to give a view or pulled in to give privacy. Companies were delighted with the panels and ignored the rest. They discovered that if you set them at right angles and pushed them together, you could fit a great many people into a very small space. The result was the cubicle, repeated by the hundred under strip lighting. Propst lived long enough to see it, and called it "monolithic insanity". When the panels were finally taken away in the 1990s and after, it was announced as a liberation. It also happened to be cheaper still.` },
        { k: 'D', t: `Do open offices make people talk to each other? Until recently the claim was rarely tested, because it seemed too obvious to need testing. In 2018 two researchers at Harvard, Ethan Bernstein and Stephen Turban, published a study of two large companies that were removing the walls from their headquarters. Employees agreed to wear small electronic badges that recorded when they spoke to one another face to face, though not what they said. After the change, the time spent in such conversation did not increase. It fell by around 70 per cent, while the number of emails and messages rose. Deprived of walls, people had built new ones out of silence.` },
        { k: 'E', t: `I was not surprised by this, and I doubt that anyone who has worked in such a place would be. To have a real conversation you need to be able to say something foolish, or doubtful, or critical, and it is hard to do so in front of forty people who are trying to concentrate. So we send a message to somebody sitting three metres away. The noise itself does harm, too. It is not the loudness that matters. The hum of a machine is soon forgotten, but the human brain cannot help following speech, and half a telephone conversation is worse than a whole one, because we are forced to guess at the other half. Study after study has found that workers in open offices are less satisfied with their surroundings than those with rooms of their own, and there is some evidence that they take more days off sick.` },
        { k: 'F', t: `Defenders of the open plan have a reasonable reply. Not all work is the same, they say, and nobody wants to go back to long corridors of closed doors. I agree with them. A newspaper on the night of an election, or a team racing to finish a design, may be all the better for the noise and the crowd. There are young people, too, who live alone and for whom a busy office is a pleasure, and who learn a good deal by overhearing those with more experience. My quarrel is not with open rooms but with the idea that one room can serve every purpose. We do not cook, sleep and wash in the same space at home if we can avoid it, and nobody calls the bathroom door a barrier to communication.` },
        { k: 'G', t: `What would be better? The most sensible buildings I have visited offer a mixture: quiet rooms where talking is forbidden, small rooms where a door can be shut, and lively spaces for those who want them. This costs more for each person, and that, I suspect, is the real objection to it. But the calculation is usually done badly. For most firms, rent is a small expense beside salaries, and it makes little sense to save a few square metres if the well-paid person who sits there cannot think. Now that many employees can do their quiet work at home, they will come to the office only if it gives them something that home does not. The companies that understand this will stop asking how many people a floor can hold, and begin to ask what each of them is there to do.` }
      ],
      groups: [
        { type: 'mcq', instr: `Choose the correct letter, A, B, C or D.`,
          items: [
            { q: `In paragraph A, the writer mentions headphones in order to show that`,
              o: [`people in open offices try to avoid contact with each other.`, `modern offices are full of technology.`, `music helps some people to concentrate.`, `office workers have changed little over the centuries.`], a: 0,
              why: `People in a crowded room put on headphones "and try to pretend that they are alone", which is the opposite of what the open office is meant to achieve.` },
            { q: `What does the writer think of the Schnelle brothers?`,
              o: [`They were mainly interested in reducing costs.`, `They failed to understand how managers worked.`, `Their aims were good, even if the later results were not.`, `Their ideas were copied from the classroom.`], a: 2,
              why: `Paragraph B: "it would be unjust to blame them for what came later" and "the intention was democratic". The classroom is what the older offices looked like, not their design.` },
            { q: `According to paragraph C, companies that bought Propst's furniture`,
              o: [`complained that it was too expensive.`, `used it in a way that he had not intended.`, `gave their workers too much privacy.`, `preferred the surfaces designed for standing.`], a: 1,
              why: `They "were delighted with the panels and ignored the rest", and used them to pack people in. Propst called the result "monolithic insanity".` },
            { q: `The writer refers to a bathroom door in paragraph F in order to`,
              o: [`complain about the lack of facilities in modern offices.`, `describe a problem with working at home.`, `suggest that old office buildings should be brought back.`, `make the point that different activities need different spaces.`], a: 3,
              why: `The quarrel is "with the idea that one room can serve every purpose". The comparison with home supports this. The writer agrees that nobody wants the old corridors back.` }
          ] },
        { type: 'match', variant: 'endings', instr: `Complete each sentence with the correct ending, A to G, below. Write the correct letter, A to G.`,
          options: [
            { k: 'A', t: `because they can be heard by many other people.` },
            { k: 'B', t: `because they want to save space.` },
            { k: 'C', t: `because it was believed to be plainly true.` },
            { k: 'D', t: `because they have to imagine what they cannot hear.` },
            { k: 'E', t: `because it is louder than a machine.` },
            { k: 'F', t: `because they can pick up knowledge from colleagues.` },
            { k: 'G', t: `because the companies would not allow it.` }
          ],
          items: [
            { q: `The effect of open offices on conversation was seldom studied`, a: 'C',
              why: `Paragraph D: the claim "was rarely tested, because it seemed too obvious to need testing".` },
            { q: `Workers in open offices avoid honest discussion`, a: 'A',
              why: `Paragraph E: it is hard to say something foolish, doubtful or critical "in front of forty people".` },
            { q: `People are disturbed by one side of a telephone conversation`, a: 'D',
              why: `Paragraph E: half a conversation is worse "because we are forced to guess at the other half". The writer says that loudness is not what matters, so E is wrong.` },
            { q: `A busy office can be good for younger workers`, a: 'F',
              why: `Paragraph F: they "learn a good deal by overhearing those with more experience".` }
          ] },
        { type: 'tfng', variant: 'ynng', instr: `Do the following statements agree with the views of the writer in the passage? Write YES if the statement agrees with the views of the writer, NO if the statement contradicts the views of the writer, or NOT GIVEN if it is impossible to say what the writer thinks about this.`,
          items: [
            { q: `Removing the panels between desks was presented as something positive for workers.`, a: 'Y',
              why: `Paragraph C: when the panels were taken away "it was announced as a liberation".` },
            { q: `The employees in the Harvard study were unhappy about wearing electronic badges.`, a: 'NG',
              why: `Paragraph D says they agreed to wear the badges. It does not say how they felt about it.` },
            { q: `The findings of the Harvard study were unexpected.`, a: 'N',
              why: `Paragraph E: "I was not surprised by this, and I doubt that anyone who has worked in such a place would be."` },
            { q: `There are some kinds of work for which an open office is suitable.`, a: 'Y',
              why: `Paragraph F: a newspaper on election night or a team racing to finish a design "may be all the better for the noise and the crowd".` },
            { q: `Companies are right to think that they save money by giving each worker less space.`, a: 'N',
              why: `Paragraph G: "the calculation is usually done badly", because rent is small beside salaries and "it makes little sense" to save a few square metres if a well-paid person cannot think.` },
            { q: `Employees who work at home should be paid less than those who come to the office.`, a: 'NG',
              why: `Paragraph G mentions employees doing quiet work at home and the cost of salaries, but the writer never says how people who work at home should be paid.` }
          ] }
      ]
    }
  ] },

  writing: {
    task1: {
      prompt: `The diagram below shows how olive oil is produced. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.`,
      chart: {
        type: 'process', title: `How olive oil is produced`, unit: '', x: [], series: [],
        steps: [
          { i: 'tree', t: `Olives harvested`, n: `October to December` },
          { i: 'truck', t: `Taken to the mill`, n: `within 24 hours` },
          { i: 'wash', t: `Leaves removed, olives washed`, n: `` },
          { i: 'crush', t: `Crushed into a paste`, n: `with the stones inside` },
          { i: 'stir', t: `Paste stirred slowly`, n: `30 to 40 minutes, below 27°C` },
          { i: 'spin', t: `Paste spun at high speed`, n: `separates into:`, out: [`oil`, `water`, `solids, burned as fuel`] },
          { i: 'filter', t: `Oil filtered`, n: `` },
          { i: 'tank', t: `Stored in steel tanks`, n: `away from light and air` },
          { i: 'bottle', t: `Put into dark glass bottles`, n: `` }
        ]
      },
      features: [
        `Overview: a nine-stage process in a straight line, from the harvest to bottling, in which the olives are turned into a paste and the oil is then separated from it.`,
        `The olives are harvested between October and December and reach the mill within 24 hours.`,
        `Leaves are removed and the fruit is washed before it is crushed, stones included, into a paste.`,
        `The paste is stirred slowly for 30 to 40 minutes at a temperature below 27°C.`,
        `Spinning at high speed separates it into oil, water and solids, and the solids are burned as fuel.`,
        `The oil is filtered, stored in steel tanks away from light and air, and put into dark glass bottles.`
      ],
      model: `The diagram illustrates the stages by which olive oil is made, from the picking of the fruit to the finished bottle.\n\nOverall, the process consists of nine stages, beginning with the harvest and ending with bottling. In the first half, the fruit is prepared and turned into a paste, whereas in the second half the oil is separated, cleaned and stored.\n\nFirst, the olives are harvested between October and December and transported to a mill within 24 hours. There, the leaves are removed and the fruit is washed. The olives are then crushed, with the stones still inside, to produce a paste. Once this has been done, the paste is stirred slowly for 30 to 40 minutes, while the temperature is kept below 27°C.\n\nAt the next stage, the mixture is spun at high speed, which separates it into three parts: oil, water and solids. The solids are not wasted, as they are burned as fuel. The oil, meanwhile, is filtered and then stored in steel tanks, where it is protected from light and air. Finally, it is put into bottles made of dark glass.`
    },
    task2: {
      type: 'two-part',
      prompt: `More and more adults are taking courses and learning new skills long after they have left school or university. Why is this happening? Is it a positive or a negative development?`,
      ideas: [
        `Jobs change quickly: technology replaces some tasks and creates others, so people must retrain.`,
        `People work for longer and change career more often than their parents did.`,
        `Online courses are cheap and can be followed in the evening, so study is easier to fit round work and family.`,
        `Some people study for pleasure or company, especially after they retire.`,
        `Benefits: confidence, better pay, an active mind, and an economy that can adapt.`,
        `A danger: employers may leave workers to train at their own cost and in their own time.`
      ],
      model: `In the past, education was regarded as something that ended when working life began. Today, however, it is common for people in their thirties, fifties or even seventies to be studying. This essay will look at the reasons for the change and explain why I believe it is largely a positive one.\n\nThe main cause is the speed at which work is changing. Because new technology keeps replacing some tasks and creating others, skills that were valuable ten years ago may no longer be enough, and employees who want to keep their jobs, or find better ones, have to retrain. A second reason is that study has become much more convenient. An accountant with small children, for example, can now follow a course in design from her kitchen table in the evening, at a fraction of the cost of a traditional college. Finally, people are living longer and healthier lives, and many who have retired take up a language or a musical instrument simply because they enjoy it.\n\nIn my opinion, this is a welcome development. For individuals, learning brings confidence and a wider choice of work, and it keeps the mind active in later life. Society gains as well, since a country whose workers can adapt is less likely to suffer when an old industry closes. It is true that there is a danger. Some employers may expect their staff to pay for training themselves and to complete it in their free time, which is particularly unfair to those on low incomes. Nevertheless, this is an argument for giving workers proper support, such as paid study leave, rather than an argument against learning.\n\nIn conclusion, adults are returning to education because their jobs demand it, because it has become easier, and because they find it rewarding. As long as the cost does not fall only on the learners, I am convinced that the benefits are far greater than the drawbacks.`
    }
  },

  speaking: {
    part1: [
      { topic: `Languages`, qs: [
        `How many languages can you speak?`,
        `How did you learn English?`,
        `Do you find learning languages difficult?`,
        `Is there another language you would like to learn? Why?`
      ] },
      { topic: `Sport and exercise`, qs: [
        `Do you do any sport or exercise?`,
        `Which sports are popular in your country?`,
        `Do you prefer to watch sport or to play it?`,
        `Did you enjoy sport at primary school?`
      ] },
      { topic: `Plants and gardens`, qs: [
        `Are there any plants in your home?`,
        `Do you like spending time in parks or gardens?`,
        `Have you ever grown anything yourself?`
      ] }
    ],
    part2: {
      card: `Describe a time when you helped someone you did not know.`,
      points: [
        `who the person was`,
        `where you were`,
        `how you helped them`,
        `and explain how you felt afterwards.`
      ],
      model: `I'd like to tell you about something that happened last summer, when I helped an elderly man at a bus station. I never found out his name, unfortunately, but I still think about him from time to time.

I was waiting for a bus home after visiting my cousin, and I noticed this man walking up and down, looking at the timetable and then at a piece of paper. He seemed quite worried. Everybody else was busy with their phones, so eventually I went over and asked if he was all right.

It turned out that he was trying to get to the hospital, because his daughter had just had a baby. He'd come from a village a long way away, and he'd been given the number of a bus that had stopped running the year before. So I looked up the route on my phone, and I found that he'd have to change buses halfway. It sounded complicated, and I could see he was getting confused, so in the end I decided to go with him as far as the second stop. While we were travelling he told me all about his family, and he showed me the tiny jumper his wife had knitted.

I got home about an hour late, but I didn't mind in the least. I felt really happy, to be honest, and a little ashamed that nobody had spoken to him earlier, including me. If I'd been in his position, I'd have wanted somebody to stop. Since then I've tried to look up from my phone a bit more often.`,
      follow: [
        `Do you often help people you do not know?`,
        `Do you find it easy to ask other people for help?`
      ]
    },
    part3: [
      `In what situations do people usually help strangers?`,
      `Are people in small towns more helpful than people in big cities?`,
      `Should schools teach children to help others? How?`,
      `Why do some people give their time to do voluntary work?`,
      `Has technology made people more or less willing to help each other?`,
      `Should looking after people in need be the job of the government or of families?`
    ]
  }
}); })(typeof window !== 'undefined' ? window : globalThis);
