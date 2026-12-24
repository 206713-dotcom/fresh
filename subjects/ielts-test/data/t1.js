/* Fresh IELTS Test Room: Practice Test 1. Original material written for Fresh; not taken from any published test. */
(function (r) { (r.IELTS_TESTS = r.IELTS_TESTS || []).push({
  id: 't1', title: 'Practice Test 1',

  listening: { parts: [
    /* ---------- Part 1 ---------- */
    {
      context: `You will hear a telephone conversation between a receptionist at a community centre and a man who wants to book a room for a birthday party.`,
      voices: { A: { name: 'Receptionist', v: 'f' }, B: { name: 'Caller', v: 'm' } },
      script: [
        { s: 'A', t: `Good morning, Fernley Community Centre, Diane speaking. How can I help you?` },
        { s: 'B', t: `Oh, hello. I'd like to book a room for a children's birthday party, if that's possible.` },
        { s: 'A', t: `Of course. Let me open a booking form. Can I take your surname first, please?` },
        { s: 'B', t: `Yes, it's Pargeter. That's P-A-R-G-E-T-E-R.` },
        { s: 'A', t: `Thank you, Mr Pargeter. And who is the party for?` },
        { s: 'B', t: `It's for my daughter, Molly. She's going to be 9.` },
        { s: 'A', t: `How lovely. And how many children are you expecting?` },
        { s: 'B', t: `Well, we invited her whole class, which is 32 children, but 24 have said they can come, and I don't think that will change now.` },
        { s: 'A', t: `So I'll put 24 children on the form. And there'll be some adults too, I suppose?` },
        { s: 'B', t: `Just five or six of us, helping out.` },
        { s: 'A', t: `That's fine. What date did you have in mind?` },
        { s: 'B', t: `Her actual birthday is 15 May, but that's a Thursday and everyone will be at school, so we were hoping for the Saturday of that week, which is 17 May. In the afternoon, if possible.` },
        { s: 'A', t: `Let me check the diary. Yes, the afternoon of 17 May is free. Now, we have two spaces you could use. The Main Hall takes up to 150 people, which is probably far more than you need, and it costs £120 for an afternoon.` },
        { s: 'B', t: `That does sound rather big for us. The children would get lost in it.` },
        { s: 'A', t: `The other possibility is the Garden Room. It's called that because its doors open straight onto a small lawn, so the children can run about outside if the weather is dry. It holds 40 people.` },
        { s: 'B', t: `That sounds ideal. We'll take the Garden Room. How much is that one?` },
        { s: 'A', t: `At weekends it's £95 for the afternoon. Do you live in Fernley yourself?` },
        { s: 'B', t: `Yes, we're in Mill Lane, just round the corner.` },
        { s: 'A', t: `Then you get the residents' discount, which is £10, so you would pay £85.` },
        { s: 'B', t: `Oh, that's good news. Do I need to pay all of it now?` },
        { s: 'A', t: `No, we only ask for a deposit of £30 to hold the booking. You can pay the rest on the day.` },
        { s: 'B', t: `Fine. I'll pay the deposit by card in a moment, then.` },
        { s: 'A', t: `Perfect. Before we do that, let me tell you a few things about the room. There's a small kitchen next door, which you're welcome to use. It has a fridge, a kettle and a microwave. What it doesn't have is an oven, so if you were planning any hot food, you would need to bring it already cooked.` },
        { s: 'B', t: `That's no problem. It will mostly be sandwiches and a cake. Are there enough tables and chairs?` },
        { s: 'A', t: `Plenty. They're kept in the cupboard at the end of the room. We just ask you to put them back afterwards.` },
        { s: 'B', t: `Sure. And what about decorations? Molly wants balloons everywhere.` },
        { s: 'A', t: `Balloons are fine, and so are banners. There are hooks along the walls to hang things from. The one thing we do ask is that nobody uses confetti. It gets into the carpet and takes our cleaner hours to remove.` },
        { s: 'B', t: `Understood, no confetti. Now, is there somewhere for the parents to park? I remember there being only a few spaces at the front of the building.` },
        { s: 'A', t: `That's right, and those are kept for staff and for disabled visitors. Please tell your guests to use the public car park behind the library. It's free at weekends and it's only a two-minute walk from here.` },
        { s: 'B', t: `Behind the library. OK, I'll put that on the invitations. And how do we get in on the day? Will you be at the desk?` },
        { s: 'A', t: `I'm afraid the office is closed on Saturdays, so I won't be here. You will need to collect the key from the caretaker. He lives in the house next to the centre, and I'll let him know to expect you. Just hand it back to him when you've locked up.` },
        { s: 'B', t: `From the caretaker. Got it. That all sounds very straightforward.` },
        { s: 'A', t: `Good. I'll send you an email confirming everything we've discussed. Now, if you have your card ready, I'll take that deposit.` },
        { s: 'B', t: `Yes, I've got it here.` }
      ],
      groups: [
        { type: 'completion', variant: 'form', instr: `Complete the form below. Write ONE WORD AND/OR A NUMBER for each answer.`, limit: { words: 1, number: true },
          title: `Fernley Community Centre: room booking form`,
          items: [
            { text: `Caller's surname: ____`, a: ['Pargeter'],
              why: `The caller spells it out: P-A-R-G-E-T-E-R. Names in Part 1 are always spelt, so write the letters as you hear them.` },
            { text: `Event: daughter's birthday party. Number of children: ____`, a: ['24'],
              why: `He says 24 children have said they can come. 32 is the size of the whole class that was invited, and 9 is his daughter's age.` },
            { text: `Date of party: ____`, a: ['17 May', 'May 17', '17th May', 'May 17th'],
              why: `15 May is the actual birthday, a Thursday, so they choose the Saturday, 17 May, and the receptionist confirms that date is free.` },
            { text: `Room booked: the ____ Room`, a: ['Garden'],
              why: `The Main Hall is mentioned first but he says it is too big. He then says "We'll take the Garden Room".` },
            { text: `Cost of room: ____`, a: ['£85', '85'],
              why: `£95 is the normal weekend price, but he lives in Fernley and gets £10 off, so he pays £85. £120 is the price of the Main Hall.` },
            { text: `Deposit to pay now: ____`, a: ['£30', '30'],
              why: `The receptionist asks for "a deposit of £30 to hold the booking", with the rest paid on the day.` }
          ] },
        { type: 'completion', variant: 'note', instr: `Complete the notes below. Write ONE WORD ONLY for each answer.`, limit: { words: 1 },
          title: `Information about the room`,
          items: [
            { text: `Kitchen: has a fridge, a kettle and a microwave, but no ____`, a: ['oven'],
              why: `"What it doesn't have is an oven." The fridge, kettle and microwave are the things the kitchen does have.` },
            { text: `Decorations: balloons and banners are allowed, but not ____`, a: ['confetti'],
              why: `"The one thing we do ask is that nobody uses confetti." Balloons and banners are both said to be fine.` },
            { text: `Parking: guests should use the car park behind the ____`, a: ['library'],
              why: `The spaces at the front are for staff and disabled visitors. Guests are told to use "the public car park behind the library".` },
            { text: `On the day: collect the key from the ____`, a: ['caretaker'],
              why: `The office is closed on Saturdays, so the receptionist will not be there. The key comes from the caretaker, who lives next door.` }
          ] }
      ]
    },

    /* ---------- Part 2 ---------- */
    {
      context: `You will hear the volunteer coordinator at a museum talking to a group of new volunteers about the museum's volunteering programme.`,
      voices: { A: { name: 'Volunteer coordinator', v: 'f' } },
      script: [
        { s: 'A', t: `Good morning, everyone, and welcome to the Harwell Museum. My name's Sandra Mills and I'm the volunteer coordinator here, which means I'm the person you'll see most of over the coming months. Before we go on a tour of the building, I'd like to tell you a little about the volunteering programme and what you can expect from it.` },
        { s: 'A', t: `Let me begin with how it all started. People often assume the programme was set up to save the museum money on staff. In fact, it began twelve years ago, when a group of local residents wrote to the director asking how they could get involved in the museum's work. He didn't have an answer for them at the time, so he had to invent one. The programme has grown a great deal since then, particularly after the new wing opened, but that letter is where it all came from.` },
        { s: 'A', t: `So who volunteers here? You might expect most of our volunteers to be retired, and we certainly have many retired people, who tend to be our most loyal members. People with full-time jobs are a much smaller group, as you would imagine. But the largest group these days, just over half of the total, is students, from the college and from the two secondary schools nearby.` },
        { s: 'A', t: `Now, how much time do we ask for? We used to ask everyone to do one session every week, and we found that this put a lot of good people off. So the rule now is a minimum of two sessions a month. If you would like to come in weekly, we'd be delighted, but nobody will chase you for more than that.` },
        { s: 'A', t: `I'm often asked what volunteers get in return. I'm afraid we can't pay travel expenses, because the budget simply doesn't allow it. And there's no discount in the café either, I'm sorry to say, although tea and coffee in the staff room are free. What every volunteer does receive is a pass that lets you and your family into all our special exhibitions without paying, and those tickets are not cheap.` },
        { s: 'A', t: `As for getting started, the safety talk, which everyone has to attend, will take place this morning, straight after the tour, so that will be out of the way. It means that on your first real day you'll simply be paired with an experienced volunteer and follow them around to see how things are done. You won't need a uniform, by the way. We just ask you to wear your name badge, which we will post to you this week.` },
        { s: 'A', t: `Right, let me say something about the different roles, because you'll be asked to choose one at the end of today. First, gallery guides. These are the volunteers who stand in the galleries and answer visitors' questions. It's a lovely role if you enjoy talking to people, but you do need to know your subject, so before you begin you have to complete a six-week training course, which runs on Tuesday evenings.` },
        { s: 'A', t: `Then there are collections assistants, who help our curators to clean, label and photograph objects in the store. You'll always be working as part of a small team, never by yourself, and you don't need any special computer skills. This is the role that almost everyone asks for, and all the places are taken at present, so if you're interested, the most I can do is add your name to the waiting list.` },
        { s: 'A', t: `Family activities helpers assist at our craft tables and story sessions for young children. People sometimes think these only happen at weekends, but they run on weekdays throughout the school holidays as well. It's noisy and messy and great fun, and it's the area where we are shortest of people by far. We could take a dozen new helpers tomorrow.` },
        { s: 'A', t: `Shop assistants serve customers in the museum shop and keep the shelves tidy. Because the role involves handling money, our insurance says that you have to be at least 18, so I'm sorry, the younger ones among you will have to choose something else for now.` },
        { s: 'A', t: `And finally, the garden team, who look after the courtyard garden and the vegetable beds behind the museum. The gardener who supervises them doesn't work here during the week, so the team meets on Saturday and Sunday mornings and at no other time. OK, are there any questions before we set off on the tour?` }
      ],
      groups: [
        { type: 'mcq', instr: `Choose the correct letter, A, B or C.`,
          items: [
            { q: `The volunteering programme was first set up because`,
              o: [`the museum could not afford enough staff.`, `local people asked to take part in the museum's work.`, `a new wing of the museum was opened.`], a: 1,
              why: `It began "when a group of local residents wrote to the director asking how they could get involved". Saving money is what people wrongly assume, and the new wing came later.` },
            { q: `Most of the museum's volunteers are`,
              o: [`retired people.`, `people with full-time jobs.`, `students.`], a: 2,
              why: `"The largest group these days, just over half of the total, is students." Retired people are many but not the majority, and full-time workers are "a much smaller group".` },
            { q: `What is the least that volunteers are now asked to do?`,
              o: [`one session a week`, `two sessions a month`, `one session a month`], a: 1,
              why: `"The rule now is a minimum of two sessions a month." One session a week is what the museum used to ask.` },
            { q: `What do all volunteers receive?`,
              o: [`free entry to special exhibitions`, `cheaper food and drink in the café`, `the cost of their travel`], a: 0,
              why: `Every volunteer gets "a pass that lets you and your family into all our special exhibitions without paying". She says the museum cannot pay travel expenses and there is no café discount.` },
            { q: `On their first day of volunteering, the new volunteers will`,
              o: [`attend a talk about safety.`, `be given a uniform to wear.`, `accompany an experienced volunteer.`], a: 2,
              why: `On the first real day "you'll simply be paired with an experienced volunteer and follow them around". The safety talk is today, after the tour, and there is no uniform, only a badge.` }
          ] },
        { type: 'match', variant: 'match', instr: `What does the speaker say about each of the following volunteer roles? Choose FIVE answers from the box and write the correct letter, A to G, next to each role.`,
          options: [
            { k: 'A', t: `It needs the most new volunteers.` },
            { k: 'B', t: `It requires a training course first.` },
            { k: 'C', t: `It is only done at weekends.` },
            { k: 'D', t: `It involves working alone.` },
            { k: 'E', t: `It is not open to people under 18.` },
            { k: 'F', t: `It has no places available at the moment.` },
            { k: 'G', t: `It requires good computer skills.` }
          ],
          items: [
            { q: `Gallery guides`, a: 'B',
              why: `"Before you begin you have to complete a six-week training course." The Tuesday evenings are when the course runs, not when guides work.` },
            { q: `Collections assistants`, a: 'F',
              why: `"All the places are taken at present", so she can only add names to the waiting list. She says you never work by yourself and need no special computer skills, which rules out D and G.` },
            { q: `Family activities helpers`, a: 'A',
              why: `"It's the area where we are shortest of people by far." She says the sessions are not only at weekends, so C is the trap.` },
            { q: `Shop assistants`, a: 'E',
              why: `Because of handling money, "our insurance says that you have to be at least 18".` },
            { q: `Garden team`, a: 'C',
              why: `The team "meets on Saturday and Sunday mornings and at no other time", because the gardener does not work there during the week.` }
          ] }
      ]
    },

    /* ---------- Part 3 ---------- */
    {
      context: `You will hear two geography students, Priya and Daniel, talking to their tutor, Dr Hale, about the draft of their report on a river field trip.`,
      voices: { T: { name: 'Dr Hale (tutor)', v: 'm' }, P: { name: 'Priya', v: 'f' }, D: { name: 'Daniel', v: 'm' } },
      script: [
        { s: 'T', t: `Come in, both of you, and sit down. So, I've read the draft of your report on the River Wend field trip. Shall we go through it?` },
        { s: 'P', t: `Yes, please, Dr Hale. We weren't sure whether it was any good, to be honest.` },
        { s: 'T', t: `It's a promising draft, Priya. I've seen reports with a lot more data in them than yours, and your diagrams need some work, which we'll come to. But what impressed me most is how clearly it is organised. Each section leads naturally into the next, and that is rarer than you might think.` },
        { s: 'D', t: `That's a relief. We spent ages on the plan.` },
        { s: 'T', t: `It shows, Daniel. Now, you say in the method that you intended to take measurements at eight sites but only managed five. What happened? Did you run out of time?` },
        { s: 'D', t: `Everyone asks that. No, we actually finished early.` },
        { s: 'P', t: `The trouble was the rain the night before. At the three sites furthest downstream, the water was too deep to stand in safely, so the field centre staff wouldn't let us go in.` },
        { s: 'D', t: `The flow meter was also playing up in the morning, but we got it working again, so that didn't lose us any sites.` },
        { s: 'T', t: `Fine, but make that clear in the report. Now, your velocity results. What did you make of them?` },
        { s: 'D', t: `Well, velocity increased as we went downstream, which is exactly what we had predicted at the start. So I'd say they back up our hypothesis.` },
        { s: 'P', t: `I agree. In fact they fitted so neatly that I wondered whether we had copied some figures down wrongly. So I went back and checked them against the field sheets, and they're all correct.` },
        { s: 'T', t: `Good. And you don't feel you would need to go back and repeat them?` },
        { s: 'P', t: `No. We took three readings at every site and they were very close each time.` },
        { s: 'D', t: `Yes, I think we can trust them.` },
        { s: 'T', t: `So do I. That brings me to your conclusion.` },
        { s: 'P', t: `Is it too long? It's nearly a page.` },
        { s: 'T', t: `The length is about right. What's missing is any admission of what your study couldn't show. Five sites, on one day, after heavy rain. Say so, and say how that limits what you can claim.` },
        { s: 'D', t: `Should we also compare our results there with published studies of other rivers?` },
        { s: 'T', t: `That belongs in the discussion, and you've already done it there, so no.` },
        { s: 'P', t: `OK, so we add the limitations.` },
        { s: 'T', t: `Exactly. Now, the diagrams. Your location map has no scale on it, so the reader has no idea how far apart the sites are.` },
        { s: 'P', t: `Oh, how silly of us. I'll put one in.` },
        { s: 'D', t: `What about the cross-sections of the channel? I drew those by hand, and I was thinking of doing them again on the computer.` },
        { s: 'T', t: `I wouldn't. They're accurate and clear, and I rather like seeing hand-drawn ones. Leave them.` },
        { s: 'D', t: `And would it help to use colour in the graphs?` },
        { s: 'T', t: `The reports are printed in black and white, so colour would be wasted. But there is something you could do with the graphs. You have width on one and depth on another. They would tell the reader far more on a single set of axes.` },
        { s: 'D', t: `That makes sense. We'll merge those two.` },
        { s: 'P', t: `We also wondered about adding a photograph of each site.` },
        { s: 'T', t: `You have a page limit, remember.` },
        { s: 'P', t: `True. We'll leave the photos out, then.` },
        { s: 'T', t: `Let's finish by going through the sections quickly. The introduction first. You've written nearly two pages on the history of the valley, and most of it isn't relevant to your question.` },
        { s: 'P', t: `Could we move the history into an appendix?` },
        { s: 'T', t: `No, just cut it. Half the current length would be plenty.` },
        { s: 'D', t: `OK. And the method?` },
        { s: 'T', t: `The content is all there. But you've written it as a list of instructions: measure the width, place the meter, and so on. A report describes what you did, so it should all be in the past tense.` },
        { s: 'D', t: `Should we split it into two parts as well, equipment and procedure?` },
        { s: 'T', t: `It's short enough to stay as one. Now, the risk assessment.` },
        { s: 'D', t: `I thought that part was fine as it was.` },
        { s: 'T', t: `What it says is fine. But sitting in the middle of the report, it interrupts your argument. Put it in an appendix at the back.` },
        { s: 'P', t: `And the references? We followed the department guide.` },
        { s: 'T', t: `You did, mostly. But several of the entries have no year of publication, and for the journal articles you haven't given page numbers. Those need to go in.` },
        { s: 'P', t: `I'll go through and fill in the missing details.` },
        { s: 'T', t: `Good. Send me the revised version by the end of next week, and well done, both of you.` },
        { s: 'D', t: `Thanks, Dr Hale. We will.` }
      ],
      groups: [
        { type: 'mcq', instr: `Choose the correct letter, A, B or C.`,
          items: [
            { q: `What does the tutor like most about the draft report?`,
              o: [`its clear structure`, `the quality of its diagrams`, `the amount of data in it`], a: 0,
              why: `"What impressed me most is how clearly it is organised." He says other reports have more data and that the diagrams "need some work".` },
            { q: `Why did the students take measurements at only five sites?`,
              o: [`They did not have enough time.`, `The river was too deep at some sites.`, `A piece of equipment stopped working.`], a: 1,
              why: `After the rain, "the water was too deep to stand in safely" at three sites. They finished early, and the flow meter was repaired without losing any sites.` },
            { q: `Priya and Daniel agree that their velocity results`,
              o: [`ought to be measured again.`, `contain some copying mistakes.`, `support their hypothesis.`], a: 2,
              why: `Daniel says the results "back up our hypothesis" and Priya says "I agree". Priya only wondered about copying errors, then checked and found none, and both say no repeat is needed.` },
            { q: `The tutor says that the conclusion would be improved by`,
              o: [`making it shorter.`, `comparing the results with other studies.`, `explaining the limitations of the study.`], a: 2,
              why: `"What's missing is any admission of what your study couldn't show." He says the length is about right and that comparisons belong in the discussion.` }
          ] },
        { type: 'multi', instr: `Choose TWO letters, A to E.`,
          q: `Which TWO changes will the students make to their diagrams?`,
          o: [`adding a scale to the map`, `redrawing the cross-sections on a computer`, `using colour in the graphs`, `combining two of the graphs`, `including a photograph of each site`],
          a: [0, 3],
          why: `Priya will "put one in" (a scale) and Daniel says "We'll merge those two" graphs. The tutor tells them to leave the hand-drawn cross-sections, says colour would be wasted, and the photos are left out because of the page limit.` },
        { type: 'match', variant: 'match', instr: `What is decided about each of the following sections of the report? Choose FOUR answers from the box and write the correct letter, A to F, next to each section.`,
          options: [
            { k: 'A', t: `It needs to be shortened.` },
            { k: 'B', t: `It should be moved to an appendix.` },
            { k: 'C', t: `It should be left exactly as it is.` },
            { k: 'D', t: `It needs information added.` },
            { k: 'E', t: `It should be written in a different tense.` },
            { k: 'F', t: `It should be divided into two parts.` }
          ],
          items: [
            { q: `Introduction`, a: 'A',
              why: `"Just cut it. Half the current length would be plenty." Priya suggests an appendix, but the tutor says no.` },
            { q: `Method`, a: 'E',
              why: `It is written as instructions and "should all be in the past tense". He says the content is all there and it should stay as one part, so D and F are wrong.` },
            { q: `Risk assessment`, a: 'B',
              why: `"Put it in an appendix at the back." Daniel thought it was fine as it was, but the tutor says it interrupts the argument where it is.` },
            { q: `References`, a: 'D',
              why: `Several entries have no year of publication and the articles have no page numbers: "Those need to go in."` }
          ] }
      ]
    },

    /* ---------- Part 4 ---------- */
    {
      context: `You will hear part of a lecture about the history and practice of keeping bees in cities.`,
      voices: { A: { name: 'Lecturer', v: 'm' } },
      script: [
        { s: 'A', t: `Good afternoon. In today's lecture I want to look at a practice that most people associate with the countryside, but which has become increasingly common in towns: the keeping of honeybees. I'll start with a brief history of beekeeping, then consider why cities turn out to suit bees rather well, and finish with some of the problems that urban beekeeping has created.` },
        { s: 'A', t: `People have kept bees for several thousand years. Some of the earliest evidence comes from ancient Egypt, where pictures on the walls of temples and tombs show workers removing honey from hives. These hives were not wooden boxes of the kind you would see today. They were long tubes made of clay, laid on their sides and stacked one on top of another. Later accounts also describe beekeepers loading their hives onto boats and moving them along the Nile, so that the bees could follow the crops as they came into flower.` },
        { s: 'A', t: `In medieval Europe, bees were kept on almost every farm and in every monastery. Honey was the main sweetener, since sugar was a rare luxury. But the wax was just as valuable as the honey. It was used for polishing and for sealing letters, but above all it was needed to make candles, which churches burned in enormous quantities. The hive of this period was a simple upturned basket woven from straw. It was cheap and it was warm, but it had one great disadvantage. The beekeeper could not get at the honey without breaking up the combs inside, and this usually meant destroying the colony.` },
        { s: 'A', t: `The answer came in the middle of the nineteenth century, when an American clergyman, Lorenzo Langstroth, designed a wooden hive containing a row of frames, which hung side by side and could be lifted out one at a time. The beekeeper could now inspect the bees and take honey while leaving the colony unharmed. Almost all modern hives are still based on his design.` },
        { s: 'A', t: `Let's turn now to the city. Hives on rooftops may seem a modern fashion, but bees have been kept on the roof of the opera house in Paris, for example, for several decades. And cities do have real advantages for bees. The first is that, because buildings and roads hold heat, cities have slightly higher temperatures than the land around them. As a result, urban bees can be active for more of the year. The second advantage concerns food. You might expect the countryside to offer more, but large areas of farmland are often planted with a single crop, which blooms for a few weeks and then offers nothing. City gardens, parks and railway banks, by contrast, contain a much greater variety of plants, with something in bloom from early spring until late autumn. Thirdly, there is often less use of pesticides in towns than on intensively farmed land.` },
        { s: 'A', t: `However, the popularity of urban beekeeping has brought difficulties. In some city centres, the number of hives has risen so quickly that there is no longer enough food to go round. Honeybees are not the ones that suffer most. A single hive holds tens of thousands of insects, and they can take the nectar and pollen that wild bees depend on. Many of those species are already in decline. For this reason, a number of conservation organisations now argue that adding more hives does nothing to save the bees, and that people who want to help should grow more flowers instead.` },
        { s: 'A', t: `There are also problems with inexperienced keepers. A colony that is not well managed may swarm, and although a swarm is rarely dangerous, thousands of bees settling on a street lamp can cause real alarm among the neighbours. Poorly kept hives can also spread disease to others nearby. The usual advice, therefore, is that anyone thinking of keeping bees should join a local association and complete a course before buying any bees at all.` },
        { s: 'A', t: `To sum up, then, bees can do very well in cities, but only when their numbers are matched to the food available and when their keepers know what they are doing. Next week we'll look in more detail at the life of the colony itself.` }
      ],
      groups: [
        { type: 'completion', variant: 'note', instr: `Complete the notes below. Write ONE WORD ONLY for each answer.`, limit: { words: 1 },
          title: `Keeping bees in cities`,
          items: [
            { text: `History of beekeeping. Ancient Egypt: hives were long tubes made of ____`, a: ['clay'],
              why: `"They were long tubes made of clay." He says they were not wooden boxes like the hives of today, so wood is the trap.` },
            { text: `Ancient Egypt: hives were moved on ____ so that bees could reach flowering crops`, a: ['boats'],
              why: `Later accounts describe "beekeepers loading their hives onto boats and moving them along the Nile".` },
            { text: `Medieval Europe: wax was needed most of all for making ____`, a: ['candles'],
              why: `Wax was used for polishing and sealing letters, "but above all it was needed to make candles".` },
            { text: `Medieval Europe: the hive was a basket made of ____`, a: ['straw'],
              why: `"A simple upturned basket woven from straw."` },
            { text: `19th century: a wooden hive with ____ that could be taken out separately`, a: ['frames'],
              why: `Langstroth's hive contained "a row of frames, which hung side by side and could be lifted out one at a time".` },
            { text: `Advantages of cities. Slightly higher ____ allow bees to be active for longer`, a: ['temperatures', 'temperature'],
              why: `"Cities have slightly higher temperatures than the land around them. As a result, urban bees can be active for more of the year."` },
            { text: `Advantages of cities. Gardens and parks have a greater ____ of plants than farmland`, a: ['variety'],
              why: `City gardens and parks "contain a much greater variety of plants", while farmland often has a single crop.` },
            { text: `Advantages of cities. There is often less use of ____`, a: ['pesticides'],
              why: `"There is often less use of pesticides in towns than on intensively farmed land."` },
            { text: `Problems. Honeybees take food needed by ____ bees`, a: ['wild'],
              why: `Honeybees "can take the nectar and pollen that wild bees depend on". The honeybees themselves "are not the ones that suffer most".` },
            { text: `Problems. New beekeepers are advised to do a ____ before they buy bees`, a: ['course'],
              why: `They "should join a local association and complete a course before buying any bees at all". "Association" does not fit the gap after "do a".` }
          ] }
      ]
    }
  ] },

  reading: { passages: [
    /* ---------- Passage 1 ---------- */
    {
      title: `The box that changed the world`,
      intro: `How the shipping container transformed international trade`,
      paras: [
        { k: 'A', t: `On 26 April 1956 a converted oil tanker, the Ideal X, left the port of Newark in New Jersey, bound for Houston in Texas. On its deck stood 58 metal boxes, each of which had been lifted from a lorry by crane in a matter of minutes. Few of the people watching from the quayside thought they were seeing anything of importance. Yet the idea behind that voyage, that goods should be packed once into a standard box and not touched again until they reach their destination, would go on to reshape the world economy more thoroughly than many more celebrated inventions.` },
        { k: 'B', t: `To see why, consider how cargo was handled before. Goods arrived at the docks in an assortment of sacks, barrels, crates and bundles, known in the trade as break-bulk cargo. Gangs of dockworkers carried or winched each item into the hold of the ship and fitted it into place by hand, a skilled but slow and sometimes dangerous job. A ship could easily spend as long tied up in port as it did at sea. Goods were frequently damaged, and theft was so common that it was treated as a normal cost of doing business. For many products, the expense of moving them through a port at each end of the journey was greater than the cost of carrying them across the ocean, and so it often made no sense to sell them abroad at all.` },
        { k: 'C', t: `The man behind the Ideal X, Malcolm McLean, was not a shipping man. He had built up a road haulage company in North Carolina, starting with a single lorry, and he looked at ships with the eyes of an outsider. Others had experimented with boxes before him, on railways and at sea. What McLean grasped was that the box alone was not the point. What mattered was a complete system in which lorries, cranes, ships and quaysides were all designed around it. He sold his haulage firm and bought a shipping line in order to try the idea out, and the savings were dramatic: loading a ship with containers cost a small fraction of what it cost to load loose cargo by hand.` },
        { k: 'D', t: `For some years, however, the system was far from universal. Each company used boxes of its own preferred size, so that a container belonging to one line could not be carried on the ships of another or lifted by its cranes. During the 1960s, after long argument, international standards were agreed, both for the length of containers, of which 20 and 40 feet became the most common, and for the steel fittings at each corner by which they are lifted and locked together. The design for these corner fittings belonged to McLean's company, which agreed to let the whole industry use it without payment. From then on, any container could travel on any suitable ship, train or lorry in the world, and containers could be stacked many layers high.` },
        { k: 'E', t: `The new system spread unevenly. It received a major push in the late 1960s, when the United States military began using containers to supply its forces in Vietnam. Ships that would otherwise have sailed home empty called at Japan on the way and returned with manufactured goods for American shops. Dockworkers' unions in many countries resisted the change, fearing, rightly, that most of their jobs would disappear. In some ports, agreement was reached only when workers were offered payments or a guaranteed income in return for accepting the machines. Many of the old ports did not survive at all. The docks of London and the piers of Manhattan lay in crowded city centres, with no room for the vast yards that a container terminal needs. Trade moved instead to new sites with deep water, open land and good road and rail connections.` },
        { k: 'F', t: `The consequences went far beyond the waterfront. Once shipping had become a minor part of the price of most goods, it no longer mattered very much where a thing was made. Manufacturers could place their factories wherever labour and materials were cheapest, and could split production between several countries, with parts made in one, assembled in another and sold in a third. Because deliveries became reliable enough to plan around, retailers could hold less stock and order more often. Shoppers in rich countries gained cheaper clothing, electronics and furniture, while some of the factory towns in those same countries lost out, and parts of Asia industrialised at remarkable speed. Economists still debate how much of the growth in world trade was due to the container and how much to falling tariffs on imported goods. Few doubt, however, that the container was a necessary condition.` },
        { k: 'G', t: `Today the largest container ships carry more than 20,000 boxes and are run by crews of only about two dozen people. The system is not without its problems. Containers are lost overboard in storms. Because only a small proportion of them can ever be opened and inspected, they are regularly used for smuggling. And the sheer size of modern ships means that a single accident in a narrow waterway can hold up trade for days. Even so, it is hard to imagine modern life without the plain steel box. Its success is a reminder that an innovation does not have to be technically clever. The container has no moving parts. What it required was not invention but agreement.` }
      ],
      groups: [
        { type: 'tfng', variant: 'tfng', instr: `Do the following statements agree with the information given in the passage? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.`,
          items: [
            { q: `The Ideal X had originally been built to carry a different kind of cargo.`, a: 'T',
              why: `Paragraph A calls it "a converted oil tanker", so it was first built to carry oil, not boxes.` },
            { q: `Those who watched the Ideal X leave Newark understood how significant the voyage was.`, a: 'F',
              why: `Paragraph A: "Few of the people watching from the quayside thought they were seeing anything of importance."` },
            { q: `Before containers were introduced, dockworkers earned less than other manual workers.`, a: 'NG',
              why: `Paragraph B describes the work as skilled, slow and sometimes dangerous, but says nothing about how much dockworkers were paid.` },
            { q: `Before containers, getting goods through the ports could cost more than the sea voyage itself.`, a: 'T',
              why: `Paragraph B: the expense of moving goods "through a port at each end of the journey was greater than the cost of carrying them across the ocean".` },
            { q: `McLean was the first person to transport goods in boxes.`, a: 'F',
              why: `Paragraph C: "Others had experimented with boxes before him, on railways and at sea."` },
            { q: `McLean's shipping line lost money during its first years.`, a: 'NG',
              why: `Paragraph C says the savings in loading were dramatic, but the passage never says whether the company itself made a profit or a loss.` },
            { q: `Other companies were allowed to use the corner-fitting design free of charge.`, a: 'T',
              why: `Paragraph D: McLean's company "agreed to let the whole industry use it without payment".` }
          ] },
        { type: 'completion', variant: 'note', instr: `Complete the notes below. Choose ONE WORD ONLY from the passage for each answer.`, limit: { words: 1 },
          title: `The spread of the container and its effects`,
          items: [
            { text: `Late 1960s: ships supplying the military came back from Japan carrying ____ goods`, a: ['manufactured'],
              why: `Paragraph E: the ships "called at Japan on the way and returned with manufactured goods for American shops".` },
            { text: `Some dockworkers accepted the change in exchange for payments or a secure ____`, a: ['income'],
              why: `Paragraph E: workers "were offered payments or a guaranteed income in return for accepting the machines". "Secure" paraphrases "guaranteed".` },
            { text: `Ports in city centres did not have space for the huge ____ that were required`, a: ['yards'],
              why: `Paragraph E: the old docks had "no room for the vast yards that a container terminal needs".` },
            { text: `With dependable deliveries, shops did not need to keep as much ____`, a: ['stock'],
              why: `Paragraph F: "retailers could hold less stock and order more often".` },
            { text: `Experts disagree about how far trade grew because of lower ____ rather than containers`, a: ['tariffs'],
              why: `Paragraph F: economists debate how much was due to the container "and how much to falling tariffs". "Lower" paraphrases "falling".` },
            { text: `Few containers are checked, which makes them useful for ____`, a: ['smuggling'],
              why: `Paragraph G: because only a small proportion can be inspected, "they are regularly used for smuggling".` }
          ] }
      ]
    },

    /* ---------- Passage 2 ---------- */
    {
      title: `Why do we sleep?`,
      paras: [
        { k: 'A', t: `Human beings spend roughly a third of their lives asleep, and yet science cannot give a single agreed answer to the question of why. This is not for want of trying. Sleep has been studied in laboratories for the best part of a century, and researchers can now describe in fine detail what happens in the sleeping brain. What they cannot yet do is say with confidence what all this activity is for. The difficulty is not a shortage of explanations but a surplus of them: there are several plausible theories, each supported by good evidence, and none of them able to account for everything.` },
        { k: 'B', t: `From the standpoint of evolution, sleep is a puzzle. A sleeping animal cannot feed, cannot look after its young and cannot watch for predators. If sleep were merely a way of passing the hours, natural selection would be expected to have removed it, or reduced it to almost nothing, in at least some species. Instead, every animal that has been studied closely appears to sleep in some form. Dolphins, which must come to the surface to breathe, rest one half of the brain at a time while the other half stays alert. Even jellyfish, which have no brain at all, have been shown to enter a sleep-like state. A behaviour so costly and yet so widespread must be doing something essential.` },
        { k: 'C', t: `The earliest scientific suggestion was that sleep exists to save energy. The body cools slightly and its demand for fuel falls, at a time of day when searching for food would be inefficient or dangerous. There is something in this, but the saving turns out to be surprisingly modest when a night of sleep is compared with a night spent lying awake and still. Nor does the theory explain why we have to lose consciousness. An animal could save nearly as much simply by resting quietly, while remaining able to respond to danger.` },
        { k: 'D', t: `A second group of theories holds that sleep is a time for repair. During deep sleep the body releases much of its growth hormone, and tissues such as muscle are rebuilt. People who are short of sleep also seem to fall ill more easily. Yet these are needs of the body, and the body can recover reasonably well during quiet rest. It is the brain that suffers most obviously when sleep is lost. Attention wanders, judgement fails and mood darkens long before the muscles show any effect. Observations of this kind have led most researchers to conclude that, whatever else it does, sleep is chiefly for the benefit of the brain.` },
        { k: 'E', t: `One thing the sleeping brain appears to do is to work on memories. In experiments, people who learn a list of words or a new physical skill and then sleep generally perform better afterwards than people who stay awake for the same length of time. Recordings from rats offer a clue to how this happens. Patterns of brain-cell activity seen while an animal explored a maze were later repeated, at a faster speed, while it slept, as though the route were being rehearsed. The current view is that sleep does not simply strengthen every memory. Rather, it selects: experiences that matter are transferred to long-term storage, while trivial details are allowed to fade.` },
        { k: 'F', t: `Two more recent proposals concern the upkeep of the brain itself. The first is that sleep is when the brain is cleaned. Studies of mice have found that the fluid surrounding brain cells flows more freely during sleep, washing away waste that builds up during waking hours. Some of these substances are the same ones that accumulate in certain brain diseases of old age, although whether poor sleep contributes to such diseases in humans has not been established. The second proposal starts from the fact that learning strengthens the connections between brain cells throughout the day, at a cost in energy and space that cannot go on rising indefinitely. Sleep, on this account, scales the connections back down again, so that the brain begins each morning with room to learn.` },
        { k: 'G', t: `Which of these theories is right? Quite possibly several of them. A growing number of researchers suspect that sleep first evolved for one purpose, perhaps a very basic one, given that it is found in creatures as simple as jellyfish, and that other functions were added over millions of years because a regular period of inactivity was a convenient time to carry them out. On this view, asking for the function of sleep is rather like asking for the function of the night shift in a factory. It is when the cleaning, the repairs and the stocktaking are done, because that is when the machines are quiet. If this is so, the search for a single explanation is mistaken. The practical message, however, is the same whichever theory one prefers: none of these jobs can be put off for long without a cost, as anyone who has gone without a night of sleep already knows.` }
      ],
      groups: [
        { type: 'match', variant: 'headings', instr: `The passage has seven paragraphs, A to G. Choose the correct heading for paragraphs B to G from the list of headings below.`,
          options: [
            { k: 'i', t: `The danger of relying on experiments with animals` },
            { k: 'ii', t: `An early explanation that leaves too much unexplained` },
            { k: 'iii', t: `Several functions collected over time` },
            { k: 'iv', t: `A risk that every species seems to take` },
            { k: 'v', t: `What dreams reveal about the mind` },
            { k: 'vi', t: `Keeping some experiences and letting others go` },
            { k: 'vii', t: `Evidence that points to the brain rather than the body` },
            { k: 'viii', t: `Clearing out and cutting back` },
            { k: 'ix', t: `Why humans need more sleep than other animals` }
          ],
          items: [
            { q: `Paragraph B`, a: 'iv',
              why: `B lists the dangers of sleeping (no feeding, no watching for predators) and says "every animal that has been studied closely appears to sleep in some form".` },
            { q: `Paragraph C`, a: 'ii',
              why: `C gives "the earliest scientific suggestion", energy saving, and then its gaps: the saving is "surprisingly modest" and it does not "explain why we have to lose consciousness".` },
            { q: `Paragraph D`, a: 'vii',
              why: `D starts with bodily repair but concludes "It is the brain that suffers most obviously" and that sleep is "chiefly for the benefit of the brain".` },
            { q: `Paragraph E`, a: 'vi',
              why: `E ends: sleep "selects: experiences that matter are transferred to long-term storage, while trivial details are allowed to fade". The rats are only supporting evidence, so heading i does not fit.` },
            { q: `Paragraph F`, a: 'viii',
              why: `F has two ideas: waste is washed away (clearing out) and connections between cells are scaled "back down again" (cutting back).` },
            { q: `Paragraph G`, a: 'iii',
              why: `G suggests sleep evolved for one purpose "and that other functions were added over millions of years".` }
          ] },
        { type: 'completion', variant: 'summary', instr: `Complete the summary below. Choose ONE WORD ONLY from the passage for each answer.`, limit: { words: 1 },
          title: `Sleep and the brain`,
          items: [
            { text: `Tests on people show that sleeping after learning improves later performance. In rats, the brain activity recorded while they moved through a ____ was replayed more quickly during sleep.`, a: ['maze'],
              why: `Paragraph E: activity "seen while an animal explored a maze" was "later repeated, at a faster speed, while it slept".` },
            { text: `It is now thought that sleep moves important memories into long-term ____ and lets minor ones disappear.`, a: ['storage'],
              why: `Paragraph E: "experiences that matter are transferred to long-term storage".` },
            { text: `Research on mice suggests that, during sleep, the ____ around brain cells moves more easily.`, a: ['fluid'],
              why: `Paragraph F: "the fluid surrounding brain cells flows more freely during sleep".` },
            { text: `As it moves, it carries off the ____ that has collected while the animal was awake.`, a: ['waste'],
              why: `Paragraph F: "washing away waste that builds up during waking hours". "Substances" is plural and would not fit "has collected".` }
          ] },
        { type: 'mcq', instr: `Choose the correct letter, A, B, C or D.`,
          items: [
            { q: `According to paragraph A, what is the main difficulty for scientists who study sleep?`,
              o: [`There is too little laboratory data about the sleeping brain.`, `There are several convincing theories and none is complete.`, `The activity of the sleeping brain cannot be observed.`, `Serious research on the subject began only recently.`], a: 1,
              why: `Paragraph A: "not a shortage of explanations but a surplus of them", with none "able to account for everything". The brain's activity can be described "in fine detail", after nearly a century of study.` },
            { q: `What criticism does the writer make of the idea that sleep exists to save energy?`,
              o: [`It applies only to animals that are in danger at night.`, `It has been disproved by measurements of body temperature.`, `Resting while awake would save almost as much energy.`, `The body in fact uses more energy asleep than awake.`], a: 2,
              why: `Paragraph C: "An animal could save nearly as much simply by resting quietly." The writer accepts that some energy is saved, so the last option goes too far.` },
            { q: `What does the writer say about the practical importance of sleep in the final paragraph?`,
              o: [`It does not depend on which theory proves correct.`, `It will be understood only when one theory is accepted.`, `It is greater for simple animals than for humans.`, `It has been exaggerated by researchers.`], a: 0,
              why: `Paragraph G: "The practical message, however, is the same whichever theory one prefers: none of these jobs can be put off for long without a cost."` }
          ] }
      ]
    },

    /* ---------- Passage 3 ---------- */
    {
      title: `Letting go: the promise and limits of rewilding`,
      paras: [
        { k: 'A', t: `Few ideas in conservation have travelled as fast as rewilding. Twenty years ago the word was known mainly to specialists; today it appears in government strategies, in newspaper headlines and in the brochures of country estates. In essence it means stepping back. Instead of managing a piece of land towards a chosen result, a certain number of a rare bird, say, one restores the natural processes that are missing, such as grazing by wild animals or the free movement of a river, and then allows the land to develop as it will. I find the idea attractive. I also think it is being asked to carry more hope than it can bear.` },
        { k: 'B', t: `The appeal is easy to understand. In many countries, traditional conservation has been a long defensive struggle. Nature reserves are small and isolated, and keeping them in the desired state demands constant labour: volunteers must cut back the bushes every winter so that a meadow remains a meadow. Despite all this effort, wildlife has continued to decline. Rewilding offers something that conservation has rarely been able to offer, a story of recovery rather than of loss, and its supporters add that it will be cheaper in the long run, since nature does the work.` },
        { k: 'C', t: `The best-known example is the return of wolves to Yellowstone National Park in the United States in 1995. According to the popular account, the wolves reduced the numbers of elk, a large deer, and frightened the rest away from the valleys. Young trees were then able to grow along the rivers, which brought back birds and beavers, and so on, down to the shape of the riverbanks themselves. It is a wonderful story, and films telling it have been watched by millions. Unfortunately, later research suggests that it is too neat. Trees have recovered in some valleys and not in others, and drought and hunting by humans outside the park seem to have played a part as well. That does not mean the wolves made no difference. It means that natural systems are complicated, and that supporters who repeat the simple version weaken their own case when the complications come out.` },
        { k: 'D', t: `More convincing, to my mind, are the humbler cases. Beavers, hunted out of much of Europe centuries ago, have now been released again in a number of countries. Their dams hold water back in the upper streams, creating pools and wet woodland that fill rapidly with insects, frogs and fish, and there is reasonable evidence that they reduce flooding further downstream. They also flood the corners of fields and cut down trees that somebody valued, and farmers' complaints about them are not imaginary. But these are problems of a manageable size, and where landowners have been helped to protect particular trees or drain a flooded corner, opposition has generally faded.` },
        { k: 'E', t: `The commonest objection to rewilding is that a crowded world cannot afford to take land out of food production. This is weaker than it sounds. The land proposed for rewilding is seldom the fertile lowland that grows wheat and vegetables. It is mostly poor hill pasture, whose contribution to the food supply is small and which in many countries is farmed only with the help of public subsidy. Letting some of it return to woodland and bog would cost little in food and might gain a good deal in stored carbon and cleaner water.` },
        { k: 'F', t: `A more serious objection is social. Hill farms may produce little, but they are homes, and the communities around them have their own skills, history and attachment to the place. When a rewilding scheme is announced by a distant charity or a wealthy buyer, local people can reasonably feel that their landscape is being treated as if it were empty. I have sat in village halls where the anger was unmistakable, and it was not the anger of people who dislike nature. The projects that have prospered are, almost without exception, those in which local people had a real say from the start and now share in the income, for example from visitors.` },
        { k: 'G', t: `There is also a difficulty in the word itself. "Wild" suggests a return to a time before human influence, but nobody can say which time is meant, and in most of Europe none is available: the climate has shifted, some species have died out and others have arrived. In one Dutch reserve where herds of large grazing animals were left unmanaged inside a fence, a hard winter led to mass starvation and a public outcry, and the managers now control the numbers. The lesson, I would argue, is not that the experiment was wrong but that "letting nature take its course" is always a human decision, taken within boundaries that humans have drawn.` },
        { k: 'H', t: `Where does this leave us? Rewilding deserves a place among the tools of conservation, alongside the patient management of small reserves and not instead of it, for those reserves still hold species found nowhere else. Its supporters would do better to promise less: not paradise regained but, in some places, a richer, messier and more self-willed countryside, negotiated with the people who live there. That is a smaller claim than the movement likes to make. It has the advantage of being one that can be kept.` }
      ],
      groups: [
        { type: 'tfng', variant: 'ynng', instr: `Do the following statements agree with the views of the writer in the passage? Write YES if the statement agrees with the views of the writer, NO if the statement contradicts the views of the writer, or NOT GIVEN if it is impossible to say what the writer thinks about this.`,
          items: [
            { q: `The term "rewilding" has become widely used only in recent years.`, a: 'Y',
              why: `Paragraph A: "Twenty years ago the word was known mainly to specialists; today it appears in government strategies, in newspaper headlines".` },
            { q: `Traditional conservation has managed to stop the decline of wildlife.`, a: 'N',
              why: `Paragraph B: "Despite all this effort, wildlife has continued to decline."` },
            { q: `It is becoming harder to find volunteers for conservation work.`, a: 'NG',
              why: `Paragraph B mentions volunteers cutting back bushes, but the writer says nothing about how easy or hard they are to find.` },
            { q: `The popular account of the Yellowstone wolves makes events seem simpler than they were.`, a: 'Y',
              why: `Paragraph C: "later research suggests that it is too neat", and the writer calls it "the simple version".` },
            { q: `The return of wolves had no real effect on Yellowstone.`, a: 'N',
              why: `Paragraph C: "That does not mean the wolves made no difference."` },
            { q: `Releasing beavers has cost more than was originally expected.`, a: 'NG',
              why: `Paragraph D discusses the benefits and the damage beavers cause, but gives no information about what the releases cost or were expected to cost.` }
          ] },
        { type: 'mcq', instr: `Choose the correct letter, A, B, C or D.`,
          items: [
            { q: `How does the writer answer the argument that rewilding threatens food production?`,
              o: [`Food can be imported from countries with more farmland.`, `Rewilded land can still be used to produce some food.`, `The land concerned produces little food in any case.`, `The demand for food is likely to fall in the future.`], a: 2,
              why: `Paragraph E: the land is "mostly poor hill pasture, whose contribution to the food supply is small". None of the other three ideas is mentioned.` },
            { q: `According to paragraph F, rewilding projects tend to succeed when`,
              o: [`local people take part in decisions and benefit financially.`, `they are paid for by wealthy individuals.`, `they are located where nobody lives or farms.`, `they are run by large national charities.`], a: 0,
              why: `Paragraph F: the projects that prospered are those "in which local people had a real say from the start and now share in the income". Distant charities and wealthy buyers are given as the cause of anger.` },
            { q: `The writer describes the Dutch reserve in order to show that`,
              o: [`fences prevent animals from behaving naturally.`, `large grazing animals are unsuitable for rewilding.`, `the public knows too little about how nature works.`, `leaving nature alone is itself a choice made by people.`], a: 3,
              why: `Paragraph G: the lesson is "not that the experiment was wrong but that letting nature take its course is always a human decision".` },
            { q: `What is the writer's overall conclusion about rewilding?`,
              o: [`It should gradually take the place of small nature reserves.`, `It is worthwhile, but its supporters should claim less for it.`, `It should be delayed until more research has been done.`, `It has failed to live up to any of its promises.`], a: 1,
              why: `Paragraph H: rewilding "deserves a place among the tools of conservation", alongside reserves "and not instead of" them, and "its supporters would do better to promise less".` }
          ] },
        { type: 'match', variant: 'info', instr: `The passage has eight paragraphs, A to H. Which paragraph contains the following information? Write the correct letter, A to H.`,
          items: [
            { q: `a description of regular work that is needed to keep a habitat from changing`, a: 'B',
              why: `Paragraph B: "volunteers must cut back the bushes every winter so that a meadow remains a meadow".` },
            { q: `a mention of how one example became known to a very large audience`, a: 'C',
              why: `Paragraph C: "films telling it have been watched by millions".` },
            { q: `examples of practical assistance that reduced people's objections`, a: 'D',
              why: `Paragraph D: "where landowners have been helped to protect particular trees or drain a flooded corner, opposition has generally faded". Paragraph F is about a say in decisions and income, not practical help.` },
            { q: `reasons why it is impossible to return to an earlier natural state`, a: 'G',
              why: `Paragraph G: "the climate has shifted, some species have died out and others have arrived", so no earlier time "is available".` }
          ] }
      ]
    }
  ] },

  writing: {
    task1: {
      prompt: `The chart below shows the percentage of people in the city of Calderbrook who travelled to work by four different means of transport between 1995 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.`,
      chart: {
        type: 'line', title: `How people in Calderbrook travelled to work, 1995 to 2020`, unit: '%',
        x: ['1995', '2000', '2005', '2010', '2015', '2020'],
        series: [
          { name: 'Car', data: [62, 60, 55, 48, 42, 36] },
          { name: 'Bus', data: [22, 21, 17, 16, 15, 14] },
          { name: 'Train', data: [10, 12, 18, 22, 25, 27] },
          { name: 'Bicycle', data: [6, 7, 10, 14, 18, 23] }
        ]
      },
      features: [
        `Overview: car and bus use fell while train and bicycle use rose, so the four were far more evenly balanced by 2020.`,
        `The car stayed the most common means of transport throughout, but its share dropped from 62% to 36%.`,
        `Train use almost tripled, from 10% to 27%, and overtook the bus in 2005.`,
        `Cycling was the least used in 1995 (6%) but rose almost fourfold to 23%, passing the bus by 2015.`,
        `Bus use fell from 22% to 14%, most sharply between 2000 and 2005, and was the least used by 2015.`,
        `There was very little change in any of the four between 1995 and 2000.`
      ],
      model: `The line chart illustrates the proportion of commuters in Calderbrook who used four different means of transport to get to work, at five-year intervals from 1995 to 2020.\n\nOverall, although the car remained the most common way of travelling throughout the period, its share fell considerably, as did that of the bus. By contrast, travel by train and by bicycle grew markedly, so that by 2020 the four were far more evenly balanced.\n\nIn 1995, 62% of workers drove to work, compared with 22% who took the bus. Car use changed little by 2000 but then declined steadily to 36% in 2020. Bus travel dropped most sharply between 2000 and 2005, from 21% to 17%, before slipping gradually to 14%, the lowest figure for any form of transport in the final year.\n\nTrain use rose from just 10% to 18% in the first decade, overtaking the bus in 2005, and reached 27% by 2020. Cycling began as the least popular option at 6% and grew slowly at first. From 2005, however, it climbed by four or five percentage points every five years, passing the bus by 2015 and finishing at 23%, almost four times its original level.`
    },
    task2: {
      type: 'opinion',
      prompt: `Some people think that the main purpose of universities should be to teach students the skills that employers need. To what extent do you agree or disagree?`,
      ideas: [
        `Degrees are expensive, so students reasonably expect them to lead to a job.`,
        `Employers often say graduates lack practical skills such as clear writing and teamwork; placements and projects can help.`,
        `The skills employers want now may be out of date in ten years, while critical thinking and independent learning last.`,
        `Deep study of any academic subject trains the mind, which is itself good preparation for work.`,
        `Universities also serve society: research with no immediate commercial use, and educated citizens.`,
        `Subjects such as philosophy or pure mathematics could disappear if every course had to prove its usefulness to business.`
      ],
      model: `It is often argued that, since most students go to university in order to improve their career prospects, degree courses should concentrate on the skills that employers are looking for. While I accept that preparing graduates for work is an important responsibility, I disagree that it should be the main purpose of higher education.\n\nThere are understandable reasons for wanting universities to be more practical. A degree is expensive, and students who leave without useful abilities may struggle to find work that justifies the cost. Employers, for their part, frequently complain that new graduates cannot write a clear report or work effectively in a team. It is therefore reasonable to expect courses to include such transferable skills, together with work placements where possible.\n\nHowever, designing courses mainly around employers' current needs would be short-sighted. The skills in demand today may be out of date within a decade, as technology changes the nature of many jobs. What lasts far longer is the ability to think critically, to weigh evidence and to learn independently, and these qualities are developed through the deep study of an academic subject, whether that is history or physics. In this sense, a demanding traditional degree is itself excellent preparation for working life.\n\nFurthermore, universities serve society as a whole, not only the labour market. They carry out research whose value may not be clear for many years, and they educate citizens who can take part thoughtfully in public life. If every course had to prove its immediate usefulness to business, subjects such as philosophy or pure mathematics might disappear, and society would be poorer for it.\n\nIn conclusion, although universities should certainly help students to become employable, I believe their central task is to develop knowledge and independent minds. Graduates educated in this way are likely to serve both employers and society better in the long term.`
    }
  },

  speaking: {
    part1: [
      { topic: `Where you live`, qs: [
        `Do you live in a house or a flat?`,
        `Which room in your home do you spend the most time in? Why?`,
        `What do you like about the area where you live?`,
        `Is there anything you would like to change about your home?`
      ] },
      { topic: `Reading`, qs: [
        `Do you enjoy reading? Why, or why not?`,
        `What kinds of things do you usually read?`,
        `Do you prefer reading on paper or on a screen?`,
        `Did you read much when you were a young child?`
      ] },
      { topic: `Weekends`, qs: [
        `What do you usually do at the weekend?`,
        `Do you prefer to spend your weekends with other people or by yourself?`,
        `Is there anything you would like to do at weekends but don't have time for?`
      ] }
    ],
    part2: {
      card: `Describe a teacher who has influenced you.`,
      points: [
        `who this teacher is`,
        `what subject he or she taught you`,
        `what his or her lessons were like`,
        `and explain how this teacher has influenced you.`
      ],
      model: `The teacher I'd like to talk about is Mrs Okafor, who taught me history for two years when I was about fourteen.

Before her lessons, I honestly thought history was just a list of dates to memorise, and I wasn't very interested. But from the very first lesson she did things differently. She'd usually start with a single object, like an old letter or a photograph, and ask us what we could work out from it before she told us anything. So instead of being given the answers, we felt like detectives putting a story together.

Her lessons were lively, but they were also quite demanding. She never accepted an answer like "because it was important". She'd always ask, "How do you know?" and make us point to the evidence. At the time I found that a bit frustrating, to be honest, because it meant we couldn't get away with vague answers.

Looking back, though, that question is exactly how she influenced me. I've got into the habit of asking where information comes from, whether it's a news story online or a claim someone makes in a discussion. It's made me much more careful about what I believe, and I think it's helped me in subjects that have nothing to do with history, like science.

She also showed me that a teacher can be strict and kind at the same time. She remembered everyone's names in the first week, and she always had time to talk after class. If I ever become a teacher myself, I'd like to be like her.`,
      follow: [
        `Are you still in contact with this teacher?`,
        `Do your friends feel the same way about this teacher?`
      ]
    },
    part3: [
      `What qualities do you think a good teacher needs?`,
      `Is it more important for a teacher to be kind or to be strict? Why?`,
      `How has the job of a teacher changed since your parents were at school?`,
      `Do you think technology could ever replace teachers in the classroom?`,
      `Why do you think some countries find it difficult to attract people into teaching?`,
      `Should schools teach practical life skills, such as managing money, as well as academic subjects?`
    ]
  }
}); })(typeof window !== 'undefined' ? window : globalThis);
