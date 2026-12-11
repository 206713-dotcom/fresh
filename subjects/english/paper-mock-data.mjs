import { additionalMocks } from './additional-mocks.mjs';

const archive = `1. The town of Calder keeps its earliest photographs in a converted fire station. The collection began when school pupils asked older neighbours to name the people in a photograph of a street party. Their teacher had expected a list of names. Instead, she received accounts of shops that had disappeared, streets that had changed names and families that had moved away. The pupils called the project the Memory Map. They were soon given permission to make a display, but the project grew when people began to ask about places they had known rather than streets they had been told were historically important. Each new photograph seemed to bring a question from somewhere else in the town.

2. At first, volunteers expected to scan the borrowed photographs at the public library. The scanner was available only on weekday mornings, however, and many owners were reluctant to leave fragile originals overnight. The fire station offered a room with a lockable cupboard, and a local repair shop lent a scanner that could be used in the evenings. A volunteer could now make a copy while the owner waited.

3. The work involved more than making digital copies. One volunteer might identify a tram stop from the number on a vehicle; another might recognise a hill in the background. Sometimes two people gave different dates for the same event. Rather than choose the most confident speaker, the team compared the memories with newspaper reports, shop opening dates and maps. It kept both accounts on record when the available evidence failed to settle the question. That could disappoint owners who hoped for a definite answer. The volunteers explained that a doubtful date was itself useful information: it stopped the next visitor treating an unchecked memory as a fact.

4. Some owners had expected to be asked about famous buildings. Instead, the volunteers were especially interested in ordinary routines. A blurred photograph of a queue outside a grocer’s shop led to an account of how food was delivered in winter. A picture of a school gate showed the corner where pupils used to exchange books. Neither photograph looked important on its own. Both became useful once people could explain what was happening outside the frame.

5. The Memory Map is available online, but the team prints a small selection each month for people without internet access. Each print carries a card inviting readers to add a name or a correction. Several people who contributed nothing online have become regular visitors to the display.

6. The fire station no longer houses an engine. At the opening of the exhibition, however, the project organiser described the building as “a lantern we can carry into the parts of town memory has left in shadow”. By the door, a visitor stopped over a photograph of a vacant lot and quietly began pointing to houses that had once stood there. The volunteer beside him did not ask for an exact date immediately. She watched as he traced the position of a doorway with his finger and then asked who had used it. People who had passed the empty lot each morning began to stop and listen.`;

const repairs = `Last spring, a machine for making bread arrived at our repair café with a missing screw and an owner convinced it needed replacing. A volunteer tightened a loose contact and the machine came back to life. In the next room, a woman learned to shorten a school skirt. These are honest successes. The difficulty starts when such examples are used to promise that community repair can solve the whole problem of waste.

A library hall costs money to heat. Testing equipment has to be checked and insured. On a good morning the café can look inexpensive because the venue, spare parts and expert time are donated, but a regular service cannot assume that those gifts will always be available. The busiest weekends can also leave people waiting for several hours, which is difficult if they depend on a lift or cannot leave work.

Even a skilled volunteer may refuse a repair. Some products are sealed shut; others have no replacement parts on the market. An appliance that looks safe can still fail an electrical check, and a volunteer cannot responsibly send it home on the strength of a hopeful guess. We have learned to tell people what we cannot take on before they carry heavy items across town. When a manufacturer makes parts unavailable, keeping the wiring diagram or a written record of the fault is little consolation to someone who needs the appliance that evening. One café can teach a skill. It cannot change the conditions in which every product is sold.

Most damaged objects eventually need to be disposed of. A successful repair can postpone that day, but it does not automatically create a collection service or persuade manufacturers to make longer-lasting products. Measuring success by how many items come through the door can be misleading: it counts a toaster that leaves unchanged in the same way as a bicycle that can now be ridden to work. The café also cannot tell what would have happened without its help. Some owners would have found a repair elsewhere, while others would have managed without buying anything new. A tally is a starting point for judging the benefit rather than an explanation of it.

I will keep opening the hall on Saturdays. The café is a place to learn and it sometimes saves a family from an expense it can scarcely afford. I would rather see it funded for the work it actually does than praised as a substitute for every other part of the waste service.`;

const ferry = `1. The tide had covered the bottom of the landing steps by the time I reached the river. The ferry bell swung once without sounding. Across the water the workshop lights came on, one square at a time, and I thought about how easily I might have been standing under one of them instead of waiting beside a crate of tools in the dark. I had offered to get the old crossing notice painted before morning. Now even the brush seemed heavier than it had in daylight.

2. The keeper, Ren, came out of his hut holding a key the size of my hand. He asked what I was carrying. When I told him, he put the key back in his coat and looked at the sky. No ferry, he said, until the mist lifted. He did not sound cross. He reached down, moved the crate two steps higher and folded a strip of sacking beneath it so the wood would stay dry. I asked whether the notice could wait. Ren said the writing might, but the people looking for the crossing in the morning would not.

3. Mist packed itself against the railings. On the far bank the lights thinned to pinholes, and the little water between us and the landing seemed to be opening into miles. I took a step and the chain snapped tight behind me. Ren pressed a lamp into my free hand. Its yellow circle held a few steps of wet stone steady while everything beyond it drifted. Along the rail, beads of water gathered into a thin chain of their own. A noise that might have been a boat reached us from upstream, but the mist changed its distance every time I turned my head. Ren waited until the last ripple had run under the step.

4. We went back to the hut. Inside, a kettle rattled irritably on the stove, and the wall clock made a patient, deliberate click. Ren cleared a table without saying that he was helping. I spread the notice face down, scraped away the soaked paper and started again. The harder I tried to make the letters straight, the more my hand shook. Ren put his coat around my shoulders. By the time I wrote the last line, the kettle was silent and the clock seemed to be keeping time for the brush. The hut was small enough for a sleeve to touch the stove wall if I turned too quickly. Yet it felt larger than the landing, where the darkness had left room for only the narrow circle of the lamp. I put the brush down and heard the wooden handle settle against the table.

5. At first light the mist broke. A woman in a blue hat was already standing on the far landing with a bicycle. Ren wedged the notice upright on a crate and turned it so she could read it. She leaned the bicycle against a rail and waved. When the ferry nosed out of its shelter, I realised he had put the notice on his own crate. Mine was behind me in the hut, warm to the touch, with the tools packed for the journey home.`;

const cyclists = `Proposal from the youth cycling group

The old service road beside the canal is wide, level and unused at weekends. We want the council to open it to young cyclists on Saturday mornings and train volunteers to run free repair sessions. Several of our members learned to ride only after a neighbour lent them a bicycle. Hiring a bike in town is too expensive for their families, and the nearby sports ground charges admission. This site could give those riders both space and practical help.

We propose a one-month trial with a steward at each entrance, a marked slow zone and a register that records bicycles repaired as well as visitors. The group can borrow cones and tools from the school. We can run in daylight and close early enough for residents to enjoy a quiet afternoon. The important thing is that travel by bicycle should feel possible to people who have never had a safe place to practise.

The trial would use sessions of different lengths. Someone who needs a tyre pumped should not have to wait through a lesson for new riders; someone who is nervous on a bicycle needs time to try a manoeuvre without a queue forming behind them. We would take bookings for the longer sessions and keep a few places free for people who arrive without internet access.

At the end, publish repair figures and ask riders who have not used the road before what helped them take part. There should also be an opportunity for other users to say what changed for them. We would rather alter the trial in the second week than spend the whole month defending a problem we could have fixed sooner.`;

const neighbour = `Letter from a canal resident

I support teaching people to repair bicycles. I learned on a borrowed bike myself. But calling the service road unused is convenient. People take it to the allotments; two neighbours use it because the footbridge steps are impossible with a walking frame. The cyclists’ drawing ends exactly where the route becomes narrow. A pair of cones there would be about as useful as a paper umbrella in a storm.

The group promises stewards, but one month tells us very little if the busiest weeks come in summer. Who locks away the tools and answers complaints after the organisers have gone? The council should ask regular users what would make them feel safe and test any changes with them present. I would try a small repair station beside the wider entrance. A scheme that teaches cyclists to use a shared route must show that it can share the route itself.

A small repair station would let the council discover who wants the service before making a decision about the whole road. It would make the equipment easier to supervise and leave the narrow section available to people going to their plots. It would still need a signed route and somebody responsible for closing up.

Do not measure the trial only by how many bicycles are registered. Count complaints and observe whether people on foot can still pass without leaving the path. Give people who avoid the area during the trial a way to tell you why. If the arrangement improves access for one group by making it difficult for another, the attendance figures will tell only part of the story.`;

const compositionGuide = 'Assess content and structure out of 16 and style and accuracy out of 24. Look for developed material, deliberate organisation, precise choices and control of sentences and punctuation.';

export const paperMocks = [
  {
    id: 'reading', kind:'p1', title: '1 · The Memory Map', sources: { A:archive, B:repairs, C:ferry },
    questions: [
      { id:'1', source:'A', marks:20, title:'Comprehension', prompt:`(a) Give the project’s name. [1]
(b) Explain in your own words why the library arrangements were unsuitable and how the fire station improved them. [4]
(c) Identify two clues volunteers used to locate a photograph. [2]
(d) Give two examples of evidence they used to check dates. [2]
(e) Explain three things the ordinary photographs revealed about town life, and how printed displays helped the project. Give three supported details for each. [6]
(f) Explain what the “lantern” represents [2] and how “left in shadow” develops the organiser’s point. [3]`,
        review:'(a) The Memory Map. (b) Limited hours and reluctance to leave originals; evening access and owners could wait for a scan. (c) Tram number and hill. (d) Any two of newspaper reports, shop opening dates or maps. (e) Credit explanations about winter food deliveries, exchanging books, and memories outside the frame; prints reach people offline, invite names or corrections and bring in new contributors. (f) A lantern helps people see; the image suggests recovering overlooked places and memories.' },
      { id:'2a', source:'B', marks:15, title:'Selective summary', limit:120, prompt:'Summarise the limits of community repair cafés described in Text B. Write in continuous prose, in your own words, using no more than 120 words.',
        review:'Reading /10: costs of premises, insurance and testing; reliance on donations; limited capacity and access; sealed products and scarce parts; safety limits; eventual disposal; no substitute for collection or manufacturing changes; raw visitor counts hide outcomes. Writing /5: grouped, concise and independently worded continuous prose.' },
      { id:'2b', source:'B', marks:5, title:'Attitude', prompt:'Assess the writer’s attitude towards the café. Support your answer with details from Text B.',
        review:'The writer values useful repairs, learning and lower costs, but resists claims that the café can replace wider services. The commitment to keep opening the hall makes the criticism practical rather than hostile.' },
      { id:'3abc', source:'C', marks:10, title:'Short language questions', prompt:`(a) What suggests the far bank is growing difficult to see? Why did the narrator bring the tools? [2]
(b) In your own words explain “wedged”, “nosed out” and “soaked”. [3]
(c) Explain what Ren’s actions in paragraph 2 suggest about his attitude towards the narrator and the crossing. Use two details. [5]`,
        review:'(a) Lights thin to pinholes; the narrator planned to paint the notice. (b) Fixed firmly in place, moved slowly forward, saturated with water. (c) His practical concern is shown by moving the crate and protecting it from water; his remark about morning travellers shows he takes the work seriously.' },
      { id:'3d', source:'C', marks:10, title:'Writer’s effects', target:'200–250 words', prompt:'Explain how the writer uses language in paragraphs 3 and 4 to present the experience outside and inside the hut. Choose three examples from each paragraph, including imagery.',
        review:'Explore “packed itself”, “pinholes”, “opening into miles”, “snapped” or the lamp holding the steps “steady”, and contrast those effects with the kettle’s irritation, the patient ticking or the clock keeping time for the brush. Reward precise contextual explanations rather than labels.' },
      { id:'4', source:'C', marks:20, title:'Extended response', target:'250–300 words', prompt:'You are the narrator. Write a letter to a friend explaining why the notice mattered, what happened that evening, and what you learned from Ren. Base your account on Text C and develop each point.',
        review:'Reading /10: help the morning travellers, explain the fog and reconstruction of the notice, and develop what Ren teaches about reliability or quiet practical help. Writing /10: a convincing personal voice and an organised account that develops details from the source.' }
    ]
  },
  {
    id:'writing', kind:'p2', title:'1 · The youth cycling scheme', sources:{ A:cyclists, B:neighbour },
    questions:[
      { id:'1a', source:'B', marks:5, title:'Source evaluation', prompt:'In Text B, what is the resident’s attitude to the proposed scheme? Explain what the comparison “as useful as a paper umbrella in a storm” contributes to that attitude.',
        review:'The resident supports repair and may accept a smaller trial, but doubts the full proposal protects current users. The comparison imagines protection failing under pressure and makes the cones sound inadequate at the point of greatest risk.' },
      { id:'1b', source:'both', marks:35, title:'Directed writing', target:'250–350 words', prompt:'Write an article for the town’s newsletter evaluating whether the council should trial the youth cycling scheme. Use both texts. Weigh the benefits and concerns, and make a reasoned recommendation.',
        review:'Reading /10: select and evaluate contrasting evidence about cost, access, safety, volunteers and the trial. Writing /25: a purposeful article with a clear position, appropriate register and developed recommendations.' },
      { id:'composition', marks:40, title:'Composition', target:'350–450 words', options:[
        '2 · Describe a familiar place from which most people have just left.',
        '3 · Describe a workshop just before and just after a power cut.',
        '4 · Write a story in which someone has to decide whether to return a key.',
        '5 · Write a story with the title “The Second Crossing”.'
      ], review:compositionGuide }
    ]
  },
  ...additionalMocks(compositionGuide),
];
