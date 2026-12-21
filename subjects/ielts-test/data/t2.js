/* Fresh IELTS Test Room: Practice Test 2. Original material written for Fresh; not taken from any published test. */
(function (r) { (r.IELTS_TESTS = r.IELTS_TESTS || []).push({
  id: 't2', title: 'Practice Test 2',

  listening: { parts: [
    {
      context: 'You will hear a telephone conversation between a travel company agent and a customer who is asking about a guided cycling holiday.',
      voices: { A: { name: 'Agent', v: 'f' }, B: { name: 'Customer', v: 'm' } },
      script: [
        { s: 'A', t: `Good morning, Trailways Holidays, Helen speaking. How can I help you?` },
        { s: 'B', t: `Oh, hello. I saw your guided cycling holidays online, and I'd like to ask a few questions about the Northern Coast tour, if that's all right.` },
        { s: 'A', t: `Of course. Have you been on a cycling holiday before?` },
        { s: 'B', t: `No, never. I ride to work most days, but that's only twenty minutes each way. I noticed there are two versions of the tour, and I was looking at the one that lasts 8 days.` },
        { s: 'A', t: `Right. I should say that the 8-day version goes inland over the hills, and we really recommend it for experienced riders. For a first trip, most people choose the shorter one, which is 6 days and stays close to the sea, so it's much flatter.` },
        { s: 'B', t: `That sounds more sensible. I'll go for the shorter one, then. How far would we ride each day?` },
        { s: 'A', t: `It varies a little. The longest day is 58 kilometres, but that's the exception. On average it's about 45 kilometres a day, and there's no rush. You stop for coffee, for lunch and for photographs.` },
        { s: 'B', t: `I think I can manage that. And where does the tour start?` },
        { s: 'A', t: `It starts in a small harbour town called Penrow. That's P-E-N-R-O-W. There's a railway station there, so it's easy to reach, and you finish in the city of Marsham, where there are direct trains home.` },
        { s: 'B', t: `Good. When is the next one? I was hoping to go in May.` },
        { s: 'A', t: `Let me check. I'm afraid the departure on 17 May is already full. The next one with places left is 21 June.` },
        { s: 'B', t: `June is fine, actually. The weather might even be better. And how much does it cost?` },
        { s: 'A', t: `It's £580 per person if you share a twin room. If you'd like a room to yourself, the price goes up to £640.` },
        { s: 'B', t: `I'll be travelling with my brother, so we're happy to share. What does the price cover?` },
        { s: 'A', t: `Your hotels, and breakfast every morning. Lunch and dinner aren't included, I'm afraid, because people like to choose where they eat. Oh, and we transport your luggage. A van takes it from hotel to hotel, so you only carry what you need for the day.` },
        { s: 'B', t: `That's a relief. What about bikes? I'd rather not bring my own on the train.` },
        { s: 'A', t: `There's no need. A hybrid bike is included in the price, and it suits the route perfectly. Some people ask for a mountain bike, but the paths are well surfaced, so you really don't need one. We have electric bikes too, but those cost an extra £90.` },
        { s: 'B', t: `The hybrid will do for me. Do you supply helmets as well?` },
        { s: 'A', t: `We used to, but not any more. We ask everyone to bring their own helmet, so that it fits properly. We do give you a water bottle and a map on the first morning.` },
        { s: 'B', t: `OK, I'll make a note of that. Is every day spent in the saddle?` },
        { s: 'A', t: `Not quite. The third day is a rest day in a fishing village. We used to offer a coach trip to the lighthouse, but hardly anyone wanted it. Now the optional extra is a boat trip to see the seals, which is very popular. You pay for that on the day.` },
        { s: 'B', t: `Lovely. And how many people are in a group? I wouldn't want to be part of a crowd.` },
        { s: 'A', t: `You won't be. We need at least five people for a tour to run, and we never take more than 12, plus the guide.` },
        { s: 'B', t: `That's a good size. What are the guides like?` },
        { s: 'A', t: `They're all local people who know the area well, and they're trained in first aid and basic bike repair, so if you get a flat tyre you won't be left by the roadside.` },
        { s: 'B', t: `Great. So how do I book?` },
        { s: 'A', t: `I can send you a booking form by email today. To hold your places we ask for a small deposit, and the rest is due four weeks before you travel.` },
        { s: 'B', t: `Perfect. Please do send it. Thank you, you've been very helpful.` },
        { s: 'A', t: `My pleasure. I hope you both enjoy the trip.` }
      ],
      groups: [
        { type: 'completion', variant: 'note', instr: 'Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.', limit: { words: 1, number: true },
          title: 'Trailways Holidays: Northern Coast cycling tour',
          items: [
            { text: 'Length of the tour chosen: ____ days', a: ['6'], why: 'He first looks at the 8-day version, but the agent says that one is for experienced riders, and he chooses the shorter tour of 6 days.' },
            { text: 'Average distance each day: about ____ kilometres', a: ['45'], why: 'The agent says "on average it\'s about 45 kilometres a day". 58 is only the longest day.' },
            { text: 'Starting point: the town of ____', a: ['Penrow'], why: 'The tour "starts in a small harbour town called Penrow", spelt P-E-N-R-O-W. Marsham is where it finishes.' },
            { text: 'Next departure with places: ____', a: ['21 June', 'June 21', '21st June', 'June 21st'], why: 'The 17 May departure is full; "the next one with places left is 21 June".' },
            { text: 'Price per person (shared room): ____', a: ['£580', '580'], why: 'It is £580 if you share a twin room, and he will share with his brother. £640 is for a single room.' },
            { text: 'Price includes hotels, breakfast and transport of ____', a: ['luggage'], why: '"We transport your luggage" from hotel to hotel. Lunch and dinner are mentioned but are not included.' },
            { text: 'Bike included in the price: a ____ bike', a: ['hybrid'], why: '"A hybrid bike is included in the price." A mountain bike is not needed, and an electric bike costs £90 extra.' },
            { text: 'Riders must bring their own ____', a: ['helmet', 'helmets'], why: 'The company no longer supplies them: "we ask everyone to bring their own helmet". The water bottle and map are given out.' },
            { text: 'Rest day: optional ____ trip to see seals', a: ['boat'], why: 'The coach trip to the lighthouse is no longer offered; "now the optional extra is a boat trip to see the seals".' },
            { text: 'Largest group size: ____ people (plus the guide)', a: ['12'], why: '"We never take more than 12, plus the guide." Five is the smallest number needed for the tour to run.' }
          ] }
      ]
    },
    {
      context: 'You will hear the manager of a new sports and leisure centre talking about it on a local radio programme.',
      voices: { P: { name: 'Presenter', v: 'm' }, M: { name: 'Manager', v: 'f' } },
      script: [
        { s: 'P', t: `Now, if you've driven along the river road lately, you'll have seen that the new Riverside Sports and Leisure Centre is finally finished. Its manager, Priya Nair, is here to tell us what's inside. Priya, welcome.` },
        { s: 'M', t: `Thank you. Yes, we open to the public a week on Monday, and I'm delighted to give your listeners a quick tour. First, a question I'm asked all the time: why build a new centre at all? A lot of people assume it's because the town has grown, and it has, but the old centre on Mill Lane could have coped with the numbers. The real problem was the building itself. The roof and the pool machinery were worn out, and putting them right would have cost more than starting again. The riverside site is closer to the bus station, which is a nice bonus, but that wasn't the reason for the move.` },
        { s: 'M', t: `So what is the new building like? Visitors always comment on the views of the river from upstairs, and the architects are very pleased with the glass roof, which fills the place with daylight. But what I'm proudest of is something you can't see. With solar panels and a system that reuses heat from the pool water, the centre needs about half the energy of the old one.` },
        { s: 'M', t: `Now, opening week. We want as many people as possible to come and try things. The original idea was to let children in free, and then someone suggested it should be free for anyone with a local resident's card. In the end the council agreed that nobody will pay anything that week, wherever they live. The only thing we ask is that you're patient if there's a queue.` },
        { s: 'M', t: `A word about getting here. There are racks for bicycles by the main entrance, and the number 7 bus stops right outside. If you drive, the car park is at the back. I know some of you were hoping the first two hours would be free, and we did look at that, and at free parking for members. I'm sorry to say the council decided that every driver will have to pay, members included. The charge is small, and the money goes towards the upkeep of the riverside path.` },
        { s: 'M', t: `If it's your first visit, the building can seem like a maze. We do run guided tours, but only on Saturday mornings, and they fill up fast. You could also come in the middle of the afternoon, when it's quieter, though that doesn't suit everyone. What I'd really suggest is downloading our app before you set off. It has a map of every floor and the full timetable.` },
        { s: 'M', t: `Right, let me walk you through the building. As you come in, the main pool is straight ahead, behind a glass wall. It's 25 metres long, with eight lanes. For general swimming you don't need to book, you simply turn up, and thanks to a grant from the council, anyone under 16 swims without paying, all year round, not just in opening week.` },
        { s: 'M', t: `Beside the pool is the climbing wall, which I think will be our star attraction. People keep asking whether it's reserved for members. It isn't: anybody aged eight or over can climb. What you must do first, though, is complete a one-hour introductory session with one of our instructors, for obvious safety reasons.` },
        { s: 'M', t: `Upstairs you'll find the gym, with over sixty machines. This is the one area that is kept for members, so you'll need your membership card to get through the door. You don't have to do any course beforehand, because a member of staff is always on hand to show you how the equipment works, and there's no need to book a time.` },
        { s: 'M', t: `Along the corridor is the sports hall, which is marked out for badminton, basketball and five-a-side football. It's open to everybody, but courts have to be reserved beforehand, either on the app or at the front desk, because we expect demand to be high. A few people have asked about hiring the hall for birthday parties. That isn't possible at the moment, I'm afraid.` },
        { s: 'M', t: `Finally, on the top floor, there's the café, with those river views I mentioned. Now, I have to be honest: it won't be serving on opening day. Some of the kitchen equipment arrived late, so the café will open about a month after everything else. Until then there are drinks machines on each floor. When it does open, it will be for everyone, seven days a week, and you won't need to be a member or even be using the sports facilities.` },
        { s: 'P', t: `Priya Nair, thank you very much. We'll have the travel news after this.` }
      ],
      groups: [
        { type: 'mcq', instr: 'Choose the correct letter, A, B or C.', items: [
          { q: 'The main reason the old centre was replaced was that', o: ['it was too small for the growing town.', 'repairing it would have been too expensive.', 'it was hard to reach by public transport.'], a: 1,
            why: 'Putting the roof and pool machinery right "would have cost more than starting again". She says the old centre could have coped with the numbers, and being nearer the bus station was only "a nice bonus".' },
          { q: 'Which feature of the new building is the manager most proud of?', o: ['its low energy use', 'the amount of natural light', 'the views from the upper floor'], a: 0,
            why: 'Visitors like the views and the architects like the glass roof, but "what I\'m proudest of" is that the centre needs about half the energy of the old one.' },
          { q: 'During the opening week, the centre will be free for', o: ['children only.', 'people who live locally.', 'all visitors.'], a: 2,
            why: 'Free entry for children and for holders of a resident\'s card were earlier ideas. In the end "nobody will pay anything that week, wherever they live".' },
          { q: 'What does the manager say about the car park?', o: ['Everyone who uses it will be charged.', 'Members will be able to park without paying.', 'There will be no charge for the first two hours.'], a: 0,
            why: 'Two free hours and free parking for members were both considered, but "every driver will have to pay, members included".' },
          { q: 'What does the manager advise people to do before their first visit?', o: ['join a guided tour', 'choose a quiet time of day', 'get the centre\'s app'], a: 2,
            why: 'Tours are only on Saturdays and fill up fast, and the quiet afternoon "doesn\'t suit everyone". "What I\'d really suggest is downloading our app."' }
        ] },
        { type: 'match', variant: 'match', instr: 'What does the manager say about each of the following parts of the centre? Choose FIVE answers from the box and write the correct letter, A to G, next to each question.', reuse: false,
          options: [
            { k: 'A', t: 'It must be reserved in advance.' },
            { k: 'B', t: 'It is not ready for use yet.' },
            { k: 'C', t: 'It is for members only.' },
            { k: 'D', t: 'It is free of charge for under-16s.' },
            { k: 'E', t: 'It can be used only after a training session.' },
            { k: 'F', t: 'It is open only at weekends.' },
            { k: 'G', t: 'It can be hired for private parties.' }
          ],
          items: [
            { q: 'the main pool', a: 'D', why: '"Anyone under 16 swims without paying, all year round." Booking is mentioned, but only to say it is not needed.' },
            { q: 'the climbing wall', a: 'E', why: 'It is not reserved for members, but first you must "complete a one-hour introductory session with one of our instructors".' },
            { q: 'the gym', a: 'C', why: 'It is "the one area that is kept for members". No course beforehand and no booking are needed, so E and A are wrong.' },
            { q: 'the sports hall', a: 'A', why: '"Courts have to be reserved beforehand." Hiring the hall for parties is mentioned but "isn\'t possible at the moment".' },
            { q: 'the café', a: 'B', why: 'It "won\'t be serving on opening day" and will open about a month later. Once open it is for everyone, seven days a week.' }
          ] }
      ]
    },
    {
      context: 'You will hear two students, Maya and Leo, talking to their tutor about a class presentation on plastic packaging.',
      voices: { T: { name: 'Tutor', v: 'f' }, M: { name: 'Maya', v: 'f' }, L: { name: 'Leo', v: 'm' } },
      script: [
        { s: 'T', t: `Come in, both of you. So, your presentation is next Friday. How far have you got?` },
        { s: 'M', t: `Quite far, we think. We've settled on plastic packaging as the topic.` },
        { s: 'T', t: `Good. Was that from the list of suggestions I gave out?` },
        { s: 'M', t: `Not exactly. Your list just said recycling, which felt too wide.` },
        { s: 'L', t: `And I did a project on ocean pollution at my last school, but we didn't want to repeat that.` },
        { s: 'M', t: `No. We narrowed it down to packaging because everyone in the class handles it and throws it away every single day, so they should care about it.` },
        { s: 'T', t: `That's a sound reason. And what have you found in your reading?` },
        { s: 'L', t: `Well, the low recycling figures didn't surprise either of us. We'd seen those before.` },
        { s: 'M', t: `No. What I didn't expect was that plastic sometimes comes out better than the alternatives. A glass bottle is so much heavier that moving it around by lorry can use more fuel overall. I'd always taken it for granted that plastic was the worst choice in every case.` },
        { s: 'T', t: `A useful thing to challenge. And the plan itself: are you happy with it?` },
        { s: 'L', t: `Honestly, my worry is that there's too much in it. We've only got ten minutes, and we've listed five sections.` },
        { s: 'M', t: `I thought you were going to say we haven't got any local examples.` },
        { s: 'L', t: `No, those will be easy to find. The supermarket on Station Road has just started a refill scheme. And we haven't made the slides yet, so there's nothing to criticise there. It's the amount of material that bothers me.` },
        { s: 'T', t: `I agree with Leo. Ten minutes goes very quickly. Now, what about the survey you did?` },
        { s: 'M', t: `We asked people in our year how much packaging they throw away in a week. Only eighteen answered, though. Should we leave it out?` },
        { s: 'T', t: `I wouldn't. It's your own data, and that's worth having. But don't dress it up with an impressive chart, because that would make it look more reliable than it is. Just tell the audience plainly that it was a small group and all from one school.` },
        { s: 'L', t: `OK. Now, what else goes in? I'd like to show a short video. There's a good one about a sorting factory.` },
        { s: 'M', t: `I'm not sure, Leo. It's four minutes long, and if the sound doesn't work, we're stuck.` },
        { s: 'L', t: `Fair enough, we'll drop it. What about starting with the history of plastics?` },
        { s: 'T', t: `If you need to cut something, that's the section I'd lose. It's interesting, but it isn't your subject.` },
        { s: 'M', t: `Agreed, that can go. I did write to the manager of the supermarket to ask for an interview, but she hasn't replied, so we can't rely on that either.` },
        { s: 'L', t: `No. What I do like is your idea of a quiz. Three quick questions at the start, to get people guessing.` },
        { s: 'M', t: `Yes, let's definitely do that. And could we bring in some real packaging? A few items from one shopping bag, so people can look at the labels.` },
        { s: 'L', t: `Great idea. That's far better than photographs. So that's two things decided.` },
        { s: 'T', t: `Good. Now, who is doing what?` },
        { s: 'L', t: `I could write the introduction.` },
        { s: 'M', t: `Actually, would you mind if I did? You said yourself that my opening was the best part of our last talk.` },
        { s: 'L', t: `True. It's yours.` },
        { s: 'M', t: `And I've started a template for the slides.` },
        { s: 'L', t: `Yes, but I've got proper design software at home, and it would take me half the time. Send me what you've done and I'll take over.` },
        { s: 'M', t: `Fine by me.` },
        { s: 'T', t: `Make sure the figures you quote on recycling come from reliable sources, and that you both understand them.` },
        { s: 'M', t: `We thought we'd go through those in the library on Thursday, the two of us, so that either of us can answer questions.` },
        { s: 'T', t: `Sensible. And will there be a handout?` },
        { s: 'M', t: `I said I'd do one, but I've got a history essay due on Wednesday.` },
        { s: 'L', t: `Leave it with me, then. It's only one page.` },
        { s: 'T', t: `Excellent. Send me your outline by Tuesday, and good luck.` }
      ],
      groups: [
        { type: 'mcq', instr: 'Choose the correct letter, A, B or C.', items: [
          { q: 'Why did the students choose plastic packaging as their topic?', o: ['It was on the tutor\'s list of suggestions.', 'Leo had studied a similar subject before.', 'It is part of their classmates\' everyday lives.'], a: 2,
            why: 'Maya says everyone in the class "handles it and throws it away every single day". The tutor\'s list only said recycling, and they did not want to repeat Leo\'s ocean pollution project.' },
          { q: 'What surprised Maya in the reading she did?', o: ['how little plastic is recycled', 'that plastic is not always the most harmful material', 'that glass bottles are rarely used again'], a: 1,
            why: 'She "didn\'t expect" that plastic "sometimes comes out better than the alternatives". The low recycling figures "didn\'t surprise either of us".' },
          { q: 'What does Leo think is the main weakness of their plan?', o: ['There is too much to cover in the time.', 'It lacks examples from the local area.', 'The slides contain too much detail.'], a: 0,
            why: 'Leo: "my worry is that there\'s too much in it". He says local examples will be easy to find and the slides have not been made yet.' },
          { q: 'What does the tutor advise the students to do about their survey?', o: ['leave it out of the presentation', 'present the results in a chart', 'explain its limitations to the audience'], a: 2,
            why: 'The tutor would not leave it out and warns against an impressive chart: "tell the audience plainly that it was a small group and all from one school".' }
        ] },
        { type: 'multi', instr: 'Choose TWO letters, A to E.', q: 'Which TWO things do the students agree to include in their presentation?',
          o: ['a video about a sorting factory', 'a quiz for the audience', 'examples of real packaging', 'a section on the history of plastics', 'an interview with a shop manager'], a: [1, 2],
          why: 'They agree on the quiz ("let\'s definitely do that") and on bringing real packaging ("Great idea"). The video is dropped, the history section is cut, and the manager has not replied about an interview.' },
        { type: 'match', variant: 'match', instr: 'Who will be responsible for each of the following tasks? Write the correct letter, A, B or C, next to each question. You may use any letter more than once.', reuse: true,
          options: [{ k: 'A', t: 'Maya' }, { k: 'B', t: 'Leo' }, { k: 'C', t: 'both Maya and Leo' }],
          items: [
            { q: 'writing the introduction', a: 'A', why: 'Leo offers first, but Maya asks to do it and he agrees: "It\'s yours."' },
            { q: 'designing the slides', a: 'B', why: 'Maya has started a template, but Leo has design software and says "I\'ll take over".' },
            { q: 'checking the figures on recycling', a: 'C', why: 'Maya says they will go through them in the library "the two of us".' },
            { q: 'producing the handout', a: 'B', why: 'Maya had said she would, but she has an essay due, so Leo says "Leave it with me".' }
          ] }
      ]
    },
    {
      context: 'You will hear part of a lecture on the history of map-making.',
      voices: { A: { name: 'Lecturer', v: 'm' } },
      script: [
        { s: 'A', t: `Good morning, everyone. Today I want to take you quickly through the history of map-making, from the ancient world to the phone in your pocket. As we go, notice that every map is made for a purpose, and that the purpose decides what is put in and what is left out.` },
        { s: 'A', t: `The oldest maps we can be confident about come from ancient Mesopotamia, in what is now Iraq. They were not drawn on paper, which did not exist there, or on animal skin, but scratched into tablets of clay. Most are plans of fields and towns, probably made to record who owned what. The most famous, usually called the Babylonian Map of the World, is about two and a half thousand years old. It shows the world as a flat disc, with Babylon near the middle and a ring of water all the way round it.` },
        { s: 'A', t: `The ancient Greeks approached the problem as mathematicians. They knew that the Earth was a sphere, and in the third century BC a scholar called Eratosthenes, who worked at the library in Alexandria, estimated the distance around it. He did this by measuring the shadow of a vertical stick at midday, and comparing the result with a town further south where, on the same day, the sun was directly overhead. His answer was surprisingly close to the true figure. About four hundred years later another scholar in Alexandria, Ptolemy, wrote a guide to drawing maps. His great contribution was the idea of laying a grid over the world, lines running across and lines running up and down, so that the position of any place could be given in numbers.` },
        { s: 'A', t: `In medieval Europe, map-making went in a different direction. The great world maps made for churches were not meant to help anyone travel. Their purpose was religious, and they showed the world as a kind of story, with Jerusalem at the centre. If you look at one, you may be confused, because north is not at the top, as we expect. Nor is south, which was the choice of many Arab geographers of the same period. On these European maps it is the east that is placed at the top.` },
        { s: 'A', t: `Practical maps came back with trade. From the thirteenth century, sailors in the Mediterranean used sea charts drawn from experience and from compass readings. These charts show coastlines and harbours in remarkable detail, with every port named. But their makers were only concerned with what a ship's captain needed, so the interior of each country was often left completely empty.` },
        { s: 'A', t: `Two developments then changed everything. The first was printing. Before printing, every map had to be copied by hand, and every copy introduced new errors. A printed map could be reproduced hundreds of times, exactly. The second development was the age of exploration, which created a demand for maps of the whole globe. In 1569 the map-maker Gerard Mercator published a world map drawn in a new way. On his map, a course that keeps to one compass direction is a straight line, which was exactly what navigators wanted. The price is distortion. Lands near the equator are shown fairly accurately, but lands near the poles are stretched, so that Greenland looks about as large as Africa, when Africa is in fact many times bigger.` },
        { s: 'A', t: `One problem remained for ships: fixing their position on the open sea. How far north or south you were could be found from the height of the sun or the stars. How far you had travelled around the globe was much harder. Astronomers hoped to solve it by observing the moon, but the practical answer, in the eighteenth century, was a clock accurate enough to keep the time of the home port through a long voyage.` },
        { s: 'A', t: `On land, the eighteenth century was the age of the national survey. France was first, mapped over several generations by measuring one line on the ground very carefully and then calculating everything else from angles. Britain followed in the 1790s. We tend to think of the British national survey today as something for walkers, but its origins were military: the government feared an invasion and wanted accurate maps of the south coast of England.` },
        { s: 'A', t: `In the twentieth century, map-makers left the ground. From the First World War onwards, photographs taken from aircraft allowed large areas to be mapped quickly, and later satellites did the same for the entire planet. Today a satellite signal tells us where we are, and digital maps are corrected continually, partly by the people who use them. But my opening point still holds. The map on your phone was built for a purpose too, and it shows you what its makers think you want to see.` }
      ],
      groups: [
        { type: 'completion', variant: 'note', instr: 'Complete the notes below. Write ONE WORD ONLY for each answer.', limit: { words: 1 },
          title: 'The history of map-making',
          items: [
            { text: 'Ancient world: the earliest known maps, from Mesopotamia, were made on tablets of ____', a: ['clay'], why: 'They were "scratched into tablets of clay". Paper and animal skin are mentioned only as materials that were not used.' },
            { text: 'Ancient world: Eratosthenes estimated the size of the Earth by measuring the ____ of a stick', a: ['shadow'], why: 'He did it "by measuring the shadow of a vertical stick at midday".' },
            { text: 'Ancient world: Ptolemy introduced the idea of placing a ____ over the world to fix positions', a: ['grid'], why: 'His "great contribution was the idea of laying a grid over the world" so that positions could be given in numbers.' },
            { text: 'Medieval Europe: world maps had a religious purpose and were drawn with ____ at the top', a: ['east'], why: '"It is the east that is placed at the top." North is what we expect today, and south was used by Arab geographers.' },
            { text: 'Sea charts: showed coasts and ports in detail, but the ____ of a country was usually left blank', a: ['interior'], why: '"The interior of each country was often left completely empty." Coastlines and harbours were the parts shown in detail.' },
            { text: '15th and 16th centuries: printing ended the problem of ____ caused by copying maps by hand', a: ['errors'], why: 'Before printing, "every copy introduced new errors"; a printed map could be reproduced exactly.' },
            { text: '15th and 16th centuries: Mercator\'s map helped navigators but made land near the ____ look too big', a: ['poles'], why: '"Lands near the poles are stretched." Lands near the equator are shown fairly accurately.' },
            { text: '18th century: the problem of finding a ship\'s position was solved by a very accurate ____', a: ['clock'], why: 'Observing the moon was the astronomers\' hope, "but the practical answer" was "a clock accurate enough to keep the time of the home port".' },
            { text: '18th century: Britain\'s national survey was started for ____ reasons', a: ['military'], why: 'We think of it as something for walkers, "but its origins were military": the government feared an invasion.' },
            { text: '20th century: large areas were mapped quickly using ____ taken from aircraft', a: ['photographs', 'photos'], why: '"Photographs taken from aircraft allowed large areas to be mapped quickly." Satellites came later.' }
          ] }
      ]
    }
  ] },

  reading: { passages: [
    {
      title: 'The dance language of the honeybee',
      paras: [
        { k: 'A', t: `When a honeybee finds a rich patch of flowers, she does not keep the discovery to herself. Back in the hive, she performs a series of movements that tell her sisters where to go. This behaviour, known as the waggle dance, is one of the most remarkable examples of communication among animals other than humans. Naturalists had long noticed that a returning forager sometimes moved in an odd, agitated way and attracted a crowd of followers, but most took this for nothing more than excitement. It was the Austrian zoologist Karl von Frisch who, after decades of patient observation in the first half of the twentieth century, worked out that the movements carried a message. In 1973 he shared a Nobel Prize for this work.` },
        { k: 'B', t: `Von Frisch found that foragers perform two main dances. When food lies close to the hive, the forager runs in small circles, reversing her direction every turn or two. This round dance announces that there is something worth collecting nearby, and the scent clinging to her body tells the followers which flowers to look for, but it gives them little or no guidance about which way to fly. For food that is further away she performs the waggle dance itself. She runs forward in a straight line, shaking her abdomen rapidly from side to side, then circles back to her starting point and repeats the run, returning alternately to the left and to the right, so that the path she traces resembles a figure of eight.` },
        { k: 'C', t: `The straight run is the part that carries the information, and its first message concerns direction. The inside of a hive is dark, and the wax combs on which the bees dance hang vertically, so a dancer cannot simply point towards the food. Instead she translates. The angle between her straight run and a line pointing directly upwards matches the angle between the food and the sun, as seen from the hive entrance. A run aimed straight up the comb means "fly towards the sun"; a run aimed straight down means "fly directly away from it"; a run sixty degrees to the right of vertical means that the food lies sixty degrees to the right of the sun. On the comb, in other words, gravity stands in for the sun.` },
        { k: 'D', t: `The second message is distance, and it is carried by the length of time the straight run lasts. The further away the flowers are, the longer the dancer waggles. In one widely studied variety of honeybee, a run lasting about a second corresponds to a flight of roughly a kilometre, although the exact scale differs from one variety to another. How the bee measures the distance in the first place was long debated. It was once supposed that she kept track of the energy she used during the flight. Experiments in which bees were trained to fly through narrow tunnels lined with patterns showed otherwise: bees judge distance by how much scenery streams past their eyes. Those that had flown only a few metres through a densely patterned tunnel danced as though they had travelled many times further.` },
        { k: 'E', t: `One difficulty with using the sun as a signpost is that it moves across the sky. A forager may go on dancing for a long time, and her followers may not leave at once. Bees deal with this by means of an internal clock: a dancer gradually shifts the angle of her run as the minutes pass, so that the direction she indicates stays correct. Nor does the method fail in poor weather. On days when the sun itself is hidden by cloud, bees can still work out where it is from the pattern of polarised light in patches of clear sky, a pattern that is invisible to human eyes.` },
        { k: 'F', t: `Since the hive is dark, the followers cannot watch the dance. They crowd closely around the dancer, keeping in touch with her through their antennae and sensing the vibrations made by her wings. From time to time she pauses to hand out small samples of the nectar she has collected, so that the followers learn the taste as well as the smell of what they are being sent to find. Not all dances are equal, either. A forager returning from an especially rewarding patch dances for longer and with more energy, and so attracts more recruits, while a poor source may produce no dance at all. In this way the colony's workforce shifts towards the best flowers available without any individual being in charge.` },
        { k: 'G', t: `For many years some scientists doubted von Frisch's account. They argued that recruits found the food simply by following its odour, and that the dance was a by-product with no meaning. The matter was settled by two kinds of evidence. First, researchers built a mechanical model of a bee that could be made to dance inside a hive. Real bees that attended its dances flew off in the direction it indicated, although the model had never visited a flower. Later, radar transponders were attached to recruits as they left the hive, and their flights were followed. The bees flew directly to the area the dance had described and only then began to search, using scent and sight to find the flowers themselves. Both sides, it turned out, had been partly right: the dance brings a recruit to the right neighbourhood, and odour does the rest.` }
      ],
      groups: [
        { type: 'tfng', variant: 'tfng', instr: 'Do the following statements agree with the information given in the passage? Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.', items: [
          { q: 'Before von Frisch began his research, nobody had noticed the unusual movements of returning foragers.', a: 'F', why: 'Paragraph A: "Naturalists had long noticed" the movements; they simply took them for excitement.' },
          { q: 'Von Frisch carried out most of his observations of bees in Austria.', a: 'NG', why: 'Paragraph A calls him an "Austrian zoologist" but never says where the observations were made.' },
          { q: 'A forager performs the round dance when she has found food a short distance from the hive.', a: 'T', why: 'Paragraph B: "When food lies close to the hive, the forager runs in small circles".' },
          { q: 'After each straight run of the waggle dance, the bee turns back in the same direction.', a: 'F', why: 'Paragraph B: she returns "alternately to the left and to the right", which is what makes the figure of eight.' },
          { q: 'A straight run pointing down the comb tells followers to fly in the opposite direction from the sun.', a: 'T', why: 'Paragraph C: "a run aimed straight down means fly directly away from it".' },
          { q: 'Bees flew more slowly through the tunnels that had dense patterns on their walls.', a: 'NG', why: 'Paragraph D says how the bees danced after flying through the patterned tunnels, but says nothing about the speed of their flight.' },
          { q: 'Honeybees are able to locate the sun when cloud prevents them from seeing it directly.', a: 'T', why: 'Paragraph E: when the sun is "hidden by cloud, bees can still work out where it is from the pattern of polarised light".' }
        ] },
        { type: 'completion', variant: 'note', instr: 'Complete the notes below. Choose ONE WORD ONLY from the passage for each answer.', limit: { words: 1 },
          title: 'How the waggle dance works and how it was confirmed',
          items: [
            { text: 'During the straight run, the dancer moves her ____ quickly from one side to the other.', a: ['abdomen'], why: 'Paragraph B: "shaking her abdomen rapidly from side to side".' },
            { text: 'Because the comb is upright, ____ is used in place of the sun as the reference for direction.', a: ['gravity'], why: 'Paragraph C: "On the comb, in other words, gravity stands in for the sun."' },
            { text: 'In the dark, the bees around the dancer stay in contact with her by using their ____.', a: ['antennae'], why: 'Paragraph F: "keeping in touch with her through their antennae". The vibrations come from her wings, not from the followers.' },
            { text: 'The dancer stops now and then to share a little of the ____ she has brought back.', a: ['nectar'], why: 'Paragraph F: "she pauses to hand out small samples of the nectar she has collected".' },
            { text: 'Bees flew where they were directed by a ____ model that had never been to a flower.', a: ['mechanical'], why: 'Paragraph G: "a mechanical model of a bee that could be made to dance".' },
            { text: 'Later, ____ equipment fixed to bees showed that they flew straight to the area described.', a: ['radar'], why: 'Paragraph G: "radar transponders were attached to recruits ... and their flights were followed".' }
          ] }
      ]
    },
    {
      title: 'Lighting the city',
      paras: [
        { k: 'A', t: `For most of history, a city after sunset was a different place from the same city by day. In the towns of medieval and early modern Europe, the gates were locked at dusk, and in many places a bell told households to cover their fires and stay indoors. Anyone with business outside was expected to carry a lantern, less in order to see than to be seen: a person moving through the streets without a light was assumed to be up to no good. Those who could afford it hired a boy with a torch to walk ahead of them. Otherwise the streets were left to the night watchmen and to the people they were looking for.` },
        { k: 'B', t: `Change came in the second half of the seventeenth century, when Paris, Amsterdam, London and other cities began to hang lanterns along their main streets. It is tempting to see this as a service to citizens, but the motive was largely one of control. In Paris, the lanterns were introduced on the orders of the official responsible for policing the city, and householders were taxed to pay for them. A lit street was a street that could be watched. Not everyone welcomed this. Lanterns were a favourite target for vandals, and in periods of unrest, smashing them became a gesture of defiance against those in power.` },
        { k: 'C', t: `The candles and oil lamps of these first schemes were feeble, each one a separate flame that had to be filled, trimmed and lit by hand. Gas, introduced in London in the early nineteenth century and soon afterwards elsewhere, was different in kind as well as in degree. It was manufactured from coal at a central works and carried beneath the streets through pipes to every lamp. For the first time, light was delivered by a system rather than held in a container of fuel, and all the lamps of a district depended on one distant source. The result was steadier than oil light and several times brighter. Critics worried about explosions and complained about the smell, but within a few decades gas lamps lined the streets of most large towns in Europe and North America.` },
        { k: 'D', t: `The consequences went far beyond visibility. Shopkeepers, who had traditionally closed at dusk, found that customers would stroll past well into the evening, and they installed large windows of plate glass in which goods could be displayed under gas light. Theatres put on later performances; cafés and restaurants multiplied. Walking the streets after dark, once a sign of doubtful character, became a respectable leisure activity for the middle classes. What we now call nightlife is, in large part, a product of the gas lamp. Yet the same light served other purposes too. Factories lit by gas no longer had to stop when daylight failed, and for the people employed in them the new brightness frequently meant longer shifts rather than more leisure.` },
        { k: 'E', t: `Electric light arrived in the streets in the late 1870s in the form of the arc lamp, which produced its light by passing a current across a gap between two carbon rods. It was dazzling: far more intense than any gas flame, and far too intense to be placed at eye level. The engineers' first answer was to raise the lamps high above the ground. Several American cities built tall towers, each carrying a cluster of arc lamps intended to bathe a whole district in a kind of artificial moonlight; a few of these towers still stand in Austin, Texas. The results were disappointing, with harsh glare in some places and deep shadow in others. It was the gentler incandescent bulb, spreading from the 1880s onwards, that eventually made electric street lighting practical, by returning to the older arrangement of many modest lamps set at regular intervals.` },
        { k: 'F', t: `Neither gas nor electricity reached everyone at once. Lamps were installed first where the wealthy lived and shopped, and where visitors would form their impression of a town. Working-class districts and outlying suburbs commonly waited years, sometimes decades, and a well-lit street became a mark of a neighbourhood's standing. The pattern mattered because lighting was promoted, then as now, as a guard against crime. Whether it works in this way is less certain than is often assumed: modern studies have reached mixed conclusions, some finding that better lighting reduces offences and others finding little effect. What lighting does seem to change is how safe people feel, and that feeling, too, was handed out according to income.` },
        { k: 'G', t: `Today the question is no longer how to obtain more light but whether we have too much of it. Most people in Europe and North America now live under skies so bright that the Milky Way cannot be seen. Artificial light at night also disturbs wildlife: migrating birds are drawn off course by lit buildings, newly hatched sea turtles crawl towards street lamps instead of the sea, and insects circle lamps until they are exhausted. Modern LED lamps use far less electricity than older types, but because they are cheap to run there is a temptation simply to install more of them. In response, some towns now dim or switch off lamps in the small hours, or shield them so that light falls only downwards, and a number of areas have been set aside as dark-sky reserves. After three centuries spent pushing back the night, cities are beginning to treat darkness as something worth protecting.` }
      ],
      groups: [
        { type: 'match', variant: 'headings', instr: 'The passage has seven paragraphs, A to G. Choose the correct heading for each paragraph from the list of headings below.', reuse: false,
          options: [
            { k: 'i', t: 'A technology that was at first too powerful' },
            { k: 'ii', t: 'Light as a means of keeping order' },
            { k: 'iii', t: 'The end of the night watchman' },
            { k: 'iv', t: 'Benefits that were unevenly shared' },
            { k: 'v', t: 'A city that shut down at dusk' },
            { k: 'vi', t: 'From separate flames to a single supply' },
            { k: 'vii', t: 'Second thoughts about brightness' },
            { k: 'viii', t: 'New ways of spending the evening' },
            { k: 'ix', t: 'Proof that lighting prevents crime' },
            { k: 'x', t: 'Public opposition halts a new invention' }
          ],
          items: [
            { q: 'Paragraph A', a: 'v', why: 'Gates "were locked at dusk" and households were told to "stay indoors". Watchmen are mentioned, but nothing is said about their disappearance, so iii is wrong.' },
            { q: 'Paragraph B', a: 'ii', why: '"The motive was largely one of control ... A lit street was a street that could be watched." The vandalism did not stop the lanterns, so x is wrong.' },
            { q: 'Paragraph C', a: 'vi', why: 'Each early lamp was "a separate flame"; gas came from "a central works" so that all lamps "depended on one distant source". Critics are mentioned, but gas spread anyway.' },
            { q: 'Paragraph D', a: 'viii', why: 'Evening shopping, later theatre performances, cafés and walking after dark: "What we now call nightlife is ... a product of the gas lamp."' },
            { q: 'Paragraph E', a: 'i', why: 'The arc lamp was "far too intense to be placed at eye level", and only the gentler bulb made electric lighting practical.' },
            { q: 'Paragraph F', a: 'iv', why: 'Lamps went "first where the wealthy lived", and feeling safe "was handed out according to income". The studies of crime are mixed, so ix is wrong.' },
            { q: 'Paragraph G', a: 'vii', why: 'The question now is "whether we have too much" light, and cities are dimming and shielding their lamps.' }
          ] },
        { type: 'completion', variant: 'summary', instr: 'Complete the summary below. Choose ONE WORD ONLY from the passage for each answer.', limit: { words: 1 },
          title: 'The arrival of gas lighting',
          items: [
            { text: 'Unlike earlier lamps, gas lamps did not hold their own fuel. The gas was made in one place and reached the lamps through underground ____.', a: ['pipes'], why: 'Paragraph C: gas was "carried beneath the streets through pipes to every lamp".' },
            { text: 'Shops began to stay open after dark, and their owners fitted big ____ so that passers-by could see what was for sale.', a: ['windows'], why: 'Paragraph D: "they installed large windows of plate glass in which goods could be displayed".' },
            { text: 'Entertainment changed as well: ____ were able to schedule shows for a later hour, and more places to eat and drink opened.', a: ['theatres'], why: 'Paragraph D: "Theatres put on later performances; cafés and restaurants multiplied."' },
            { text: 'Not everyone gained free time, however. For factory workers, gas light often led to ____ that went on for longer.', a: ['shifts'], why: 'Paragraph D: for those employed in factories the brightness "frequently meant longer shifts rather than more leisure".' }
          ] },
        { type: 'mcq', instr: 'Choose the correct letter, A, B, C or D.', items: [
          { q: 'According to the writer, what was the difficulty with the first electric street lamps?', o: ['They cost far more to run than gas lamps.', 'They were too bright to be used close to the ground.', 'They often stopped working in bad weather.', 'They could not light more than a single street.'], a: 1,
            why: 'Paragraph E: the arc lamp was "far too intense to be placed at eye level". Cost and weather are not mentioned, and the towers were meant to light "a whole district".' },
          { q: 'What point does the writer make about lighting in the final paragraph?', o: ['LED lamps have raised the amount cities spend on electricity.', 'Residents have generally objected to lamps being switched off.', 'Some cities have started to see darkness as valuable.', 'The harm done to animals by lighting has been overstated.'], a: 2,
            why: 'Paragraph G ends: "cities are beginning to treat darkness as something worth protecting". LEDs use less electricity, residents\' views are not given, and the harm to wildlife is presented as real.' }
        ] }
      ]
    },
    {
      title: 'Does your language shape your thoughts?',
      paras: [
        { k: 'A', t: `The idea that speakers of different languages live in different mental worlds has an obvious appeal. Popular articles regularly announce that some group of people cannot grasp a certain idea because their language has no word for it, or that another group sees the world more richly because theirs has many. The idea is attractive, I think, because it flatters both our curiosity about other cultures and our feeling that our own language is special. Whether it is true is another matter, and the honest answer is: a little, in particular ways, and much less than its enthusiasts suggest.` },
        { k: 'B', t: `In its modern form the idea is associated with the American linguist Edward Sapir and, above all, with his student Benjamin Lee Whorf, who studied Native American languages in his spare time while working for a fire insurance company. In the 1930s, Whorf argued that the grammar of Hopi contained no means of referring to time as something that flows, and that Hopi speakers therefore experienced time quite differently from speakers of English. From this he drew a general conclusion: the categories of our mother tongue set the limits of what we are able to think.` },
        { k: 'C', t: `That strong claim did not survive careful examination. A linguist who later spent years documenting Hopi showed that it has plenty of ways of talking about time. Whorf's reasoning was also circular: his evidence that the Hopi thought differently was simply that they spoke differently. And everyday experience counts against him. We often struggle to find the words for a thought that we plainly already have, and translators, though not without effort, manage to carry ideas from one language into another. If language were a prison, neither of these things would be possible. By the 1970s, most researchers regarded the question as closed.` },
        { k: 'D', t: `The best-known example of all, the claim that Arctic peoples have dozens or even hundreds of words for snow, shows how such ideas spread. The number has grown with each retelling, and it depends in any case on how one counts words in languages that build very long words out of many parts. Even if the figure were accurate, it would prove little. English-speaking skiers talk of powder, crust and slush. People who need to make distinctions invent the vocabulary to do so; the vocabulary follows their interests, it does not create them.` },
        { k: 'E', t: `Since the 1990s, however, researchers have returned to the question, and this time, to their credit, with carefully controlled experiments in place of travellers' tales. Take colour. Russian has two everyday words for blue, one for lighter shades and one for darker, and a speaker must choose between them. In laboratory tests, Russian speakers are slightly quicker than English speakers at telling two shades apart when the shades fall on opposite sides of that boundary. The effect is real, but it is measured in fractions of a second, and it vanishes when the participants are given a verbal task to perform at the same moment. That suggests that language is lending a hand while the judgement is being made, rather than permanently altering what Russian speakers see.` },
        { k: 'F', t: `Space offers a more impressive case. Some languages, among them Guugu Yimithirr in northern Australia, make little use of words such as left and right. Their speakers say instead that the cup is to the north of the plate, or ask someone to move a little to the west. To speak such a language at all, you must know at every moment where the compass points lie, and its speakers do: researchers have found that they can point accurately towards distant places even when indoors or in unfamiliar surroundings. Here a habit of speech does seem to train a habit of attention. But notice what this does not show. An English speaker is not incapable of keeping track of north; sailors and mountain guides learn to do so. The language makes a skill routine. It does not make the lack of that skill inevitable for everybody else.` },
        { k: 'G', t: `The strongest case, in my view, involves number. A few languages, such as that of the Pirahã people of the Amazon, have no words for exact numbers beyond the very smallest. Asked to lay out the same number of objects as they have just been shown, speakers of such languages do well with two or three items but become steadily less accurate as the quantity rises. This has nothing to do with intelligence. Number words are a tool, like a ruler, and without the tool exact quantities are hard to keep hold of. But that is precisely the point. Here language is not a lens that colours experience. It is an invention, comparable to writing, that extends what minds can do.` },
        { k: 'H', t: `So where does this leave us? Language is neither a prison nor a neutral code. A better image is a set of well-worn paths: it is easier to think along the lines that our language marks out for us every day, but we are able to leave them. I suspect that the popularity of the stronger claims owes more to their charm than to the evidence. The real findings, small and specific as they are, seem to me interesting enough. They are also a good reason to learn another language: not because it will give you a new mind, but because it will give you new habits of attention.` }
      ],
      groups: [
        { type: 'mcq', instr: 'Choose the correct letter, A, B, C or D.', items: [
          { q: 'In the first paragraph, the writer suggests that the idea is popular because', o: ['it has been confirmed by a large number of studies.', 'it explains why some ideas are difficult to translate.', 'it is regularly taught in schools.', 'it appeals to the way people like to see themselves and others.'], a: 3,
            why: 'Paragraph A: it "flatters both our curiosity about other cultures and our feeling that our own language is special". The writer doubts that it is true, so A is wrong.' },
          { q: 'What did Whorf claim about speakers of Hopi?', o: ['Their language had no grammatical rules.', 'Their language caused them to experience time in an unusual way.', 'They had little interest in the past or the future.', 'They were unable to learn English properly.'], a: 1,
            why: 'Paragraph B: Hopi grammar had no way of referring to flowing time, and speakers "therefore experienced time quite differently". He said it lacked one feature, not all grammar.' },
          { q: 'The writer refers to the difficulty of finding words for a thought in order to show that', o: ['thinking can take place without the words to express it.', 'some languages have a smaller vocabulary than others.', 'translators often make mistakes in their work.', 'Whorf had a limited knowledge of Hopi.'], a: 0,
            why: 'Paragraph C: we struggle to find words "for a thought that we plainly already have", which would be impossible "if language were a prison".' },
          { q: 'What is the writer\'s main point about words for snow?', o: ['Arctic languages are richer than English.', 'People in the Arctic notice differences that skiers miss.', 'Vocabulary is a result of what people need to talk about, not a cause.', 'English has borrowed its snow terms from other languages.'], a: 2,
            why: 'Paragraph D: "the vocabulary follows their interests, it does not create them". Skiers are given as an example of English speakers doing the same thing.' }
        ] },
        { type: 'tfng', variant: 'ynng', instr: 'Do the following statements agree with the views of the writer in the passage? Write YES if the statement agrees with the views of the writer, NO if the statement contradicts the views of the writer, or NOT GIVEN if it is impossible to say what the writer thinks about this.', items: [
          { q: 'The research carried out since the 1990s uses better methods than the earlier work did.', a: 'Y', why: 'Paragraph E: researchers returned "to their credit, with carefully controlled experiments in place of travellers\' tales".' },
          { q: 'The colour experiments prove that Russian speakers see blue differently at all times.', a: 'N', why: 'Paragraph E: the effect vanishes during a verbal task, so language helps in the moment "rather than permanently altering what Russian speakers see".' },
          { q: 'Children who speak Guugu Yimithirr master compass directions before they start school.', a: 'NG', why: 'Paragraph F describes what speakers can do but says nothing about children or the age at which the skill is learnt.' },
          { q: 'Speakers of English could not learn to keep track of direction as Guugu Yimithirr speakers do.', a: 'N', why: 'Paragraph F: "An English speaker is not incapable of keeping track of north; sailors and mountain guides learn to do so."' },
          { q: 'The evidence about number is the most convincing example of language affecting thought.', a: 'Y', why: 'Paragraph G opens: "The strongest case, in my view, involves number."' },
          { q: 'The Pirahã people have shown little interest in learning to count.', a: 'NG', why: 'Paragraph G describes how speakers perform on a matching task but gives no information about their attitude to learning numbers.' }
        ] },
        { type: 'match', variant: 'info', instr: 'The passage has eight paragraphs, A to H. Which paragraph contains the following information? Write the correct letter, A to H.',
          items: [
            { q: 'a reference to the job by which Whorf earned his living', a: 'B', why: 'Paragraph B: he studied languages "in his spare time while working for a fire insurance company".' },
            { q: 'a claim whose details have changed as it has been repeated', a: 'D', why: 'Paragraph D: the number of words for snow "has grown with each retelling".' },
            { q: 'a description of people who always know which way they are facing', a: 'F', why: 'Paragraph F: speakers "must know at every moment where the compass points lie, and its speakers do".' },
            { q: 'a comparison between a type of word and a measuring instrument', a: 'G', why: 'Paragraph G: "Number words are a tool, like a ruler". The prison and paths images in C and H are not measuring instruments.' }
          ] }
      ]
    }
  ] },

  writing: {
    task1: {
      prompt: 'The chart below shows the average amount of money that households spent each week on six categories of goods and services in two countries, Norland and Sudavia, in one year. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
      chart: { type: 'bar', title: 'Average weekly household spending in Norland and Sudavia', unit: 'dollars per week',
        x: ['Housing', 'Food', 'Transport', 'Leisure', 'Clothing', 'Health'],
        series: [
          { name: 'Norland', data: [210, 150, 120, 95, 40, 25] },
          { name: 'Sudavia', data: [120, 170, 60, 45, 35, 50] }
        ] },
      features: [
        'Overview: households in Norland spent more in total ($640 a week against $480), and more than Sudavian households in four of the six categories.',
        'The largest item was housing in Norland ($210) but food in Sudavia ($170).',
        'Sudavia spent more than Norland in only two categories: food ($170 against $150) and health ($50 against $25, twice as much).',
        'Norland spent about twice as much as Sudavia on transport ($120 against $60) and on leisure ($95 against $45).',
        'Clothing was low and almost the same in both countries ($40 and $35).',
        'The smallest item was health in Norland ($25) but clothing in Sudavia ($35).'
      ],
      model: `The bar chart compares how much an average household spent each week on six categories of goods and services in two countries, Norland and Sudavia.

Overall, households in Norland spent more in total, and their largest expense was housing, whereas in Sudavia food took the biggest share. Sudavian households outspent those in Norland in only two categories, food and health.

In Norland, housing cost $210 a week, far more than the $120 paid in Sudavia. The gap was equally striking for transport, where Norland's figure of $120 was exactly double Sudavia's $60, and for leisure, at $95 compared with $45.

Food was the one major category in which Sudavia led, at $170 a week against $150 in Norland. Spending on clothing was low and almost identical in the two countries, at $40 and $35 respectively. Health was the smallest item in Norland at just $25, but Sudavian households spent twice as much, $50, which put health above both clothing and leisure there.

In total, weekly spending came to $640 in Norland and $480 in Sudavia.`
    },
    task2: {
      type: 'discussion',
      prompt: 'Some people believe that children should begin formal schooling as early as possible, at the age of four or even younger. Others think that it is better for children to start school later, at six or seven. Discuss both views and give your own opinion.',
      ideas: [
        'Young children learn quickly, so early lessons in reading and number may give them a head start.',
        'Early schooling can reduce the gap between children from different home backgrounds, and it helps working parents with the cost of childcare.',
        'Many four-year-olds are not ready to sit still and concentrate; being pushed too soon may put them off school.',
        'Play develops language, imagination and cooperation, which later learning depends on.',
        'Some countries that start formal lessons at six or seven still achieve good results.',
        'A middle position: good nursery education first, with formal lessons delayed.'
      ],
      model: `The age at which children should enter formal education is a matter on which parents and governments disagree. While some argue that the earlier a child starts school the better, others maintain that the first years of life are better spent in play. This essay will consider both positions before explaining why I favour a later start.

Supporters of early schooling point out that young children learn quickly. If reading and number skills are introduced at four, pupils will have a head start that benefits them throughout their education. Early schooling may also help to reduce inequality, since children from homes with few books receive the same teaching as everyone else. In addition, it is a practical help to working parents, for whom childcare is a major expense.

On the other hand, those who prefer a later start believe that formal lessons do not suit very young children. At four or five, many find it hard to sit still and concentrate, and being asked to read before they are ready may leave them feeling that they have failed. Play, by contrast, develops language, imagination and the ability to cooperate, which are the foundations of later learning. It is often noted that in Finland, where compulsory schooling begins at seven, pupils go on to achieve good results.

In my view, the stronger case lies with a later start to formal lessons, provided that high-quality nursery education is available beforehand. This would give all children a rich environment in which to play and talk, while leaving desks and tests until they are mature enough to cope. The advantage of an early start seems to me to be short-lived, whereas a dislike of school formed at four can last for years.

In conclusion, although early schooling has practical attractions, I believe children gain more when formal teaching waits until six or seven and the years before are devoted to well-organised play.`
    }
  },

  speaking: {
    part1: [
      { topic: 'Your studies', qs: ['What subjects are you studying at the moment?', 'Which subject do you find most interesting? Why?', 'Do you prefer to study alone or with other people?', 'Is there anything you would like to change about the way you study?'] },
      { topic: 'The weather', qs: ['What is the weather usually like where you live?', 'What kind of weather do you like best?', 'Does the weather ever change what you plan to do?', 'Have you ever been caught outside in very bad weather?'] },
      { topic: 'Music', qs: ['What kind of music do you listen to?', 'When do you usually listen to music?', 'Have you ever learned to play a musical instrument?', 'Do you think your taste in music will change as you get older?'] }
    ],
    part2: {
      card: 'Describe a place you like to visit in your free time.',
      points: ['where this place is', 'how often you go there', 'what you do there', 'and explain why you like visiting this place.'],
      follow: ['Do your friends like this place too?', 'Would you recommend it to a visitor to your area?'],
      model: `A place I really like going to in my free time is a small botanical garden on the edge of my city. It isn't famous at all, and a lot of people who live nearby have never even been inside.

I go there about twice a month, usually on a Sunday morning, because that's when it's quietest. It only takes me twenty minutes on the bus, which makes it easy to get to.

What do I do there? Well, not very much, and that's partly the point. I usually walk slowly round the paths, and there's a big glasshouse full of tropical plants that's warm even in winter, so I often sit in there and read for an hour. Sometimes I take my sketchbook and try to draw some of the stranger plants, although I'm not a very good artist. There's also a little café by the pond, and I normally finish with a hot chocolate there.

The main reason I like it is that it's so calm. My week is usually busy with school and exams, and there's always noise at home because I have two younger brothers. In the garden, though, nobody expects anything from me, and I find that after a couple of hours there I can think much more clearly.

I also like the fact that it changes with the seasons. Every time I go, something different is in flower, so it never feels quite the same twice. I suppose it's become my way of switching off.`
    },
    part3: [
      'Why do you think some places attract large numbers of tourists while others do not?',
      'In what ways can tourism change a town or a city, for better or for worse?',
      'Should popular places limit the number of visitors they accept? Why, or why not?',
      'What makes a public space, such as a park or a square, a pleasant place to spend time?',
      'Who should pay for parks, libraries and other public places: the government or the people who use them?',
      'Do you think people will spend more or less of their free time in public places in the future?'
    ]
  }
}); })(typeof window !== 'undefined' ? window : globalThis);
