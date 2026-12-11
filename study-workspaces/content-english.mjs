const story = { id:'A', title:'The ticket machine · original fiction', genre:'Fiction', difficulty:'Core',
  text:'Jia reached for the ticket machine. It blinked twice, as if considering her request. It had already swallowed the edge of her ticket once and given it back. Now she kept her thumb on the corner in case it took a second bite. In the bright strip of the screen she could see the reflection of the last passenger passing behind her. She heard the bag brush against a post and then heard nothing she could follow.\n\nBeyond the glass the last bus sighed. The sound came down the length of the shelter and seemed to make the space around her larger. She had never noticed how much of a bus stop belonged to the sounds of people about to leave: the zip of a coat, a coin passed from hand to hand, a warning that someone was standing too near the door. Tonight every sound was distinct. She heard the driver tap a coin against the steering wheel. She thought of raising her hand, but from where he sat the light behind her made the glass look almost black. The ticket machine gave one last bright blink. The paper was in her hand before she understood that she had been waiting for the wrong thing. Then the doors folded shut.' };
const tram = { id:'A', title:'A late bus trial · original report', genre:'Report', difficulty:'Core',
  text:'A school trialled a late bus on Tuesdays. Club attendance rose from sixteen to twenty-four in the first month. The pilot ran during the dry season. The school did not track attendance on days without the bus.\n\nTwo students said the later bus let them take part for the first time. The trial cost more per passenger than the regular service. The late vehicle returned to the depot with fewer passengers than the earlier bus normally carried. Some journeys needed an extra hour of a driver’s time. The school is considering whether nearby schools could share the same service.\n\nThe first month gave organisers a useful starting point, but the monitoring period was short. Coaches adopted new attendance sheets at the same time and one club moved indoors. A fuller review would record whether students attend regularly, whether the bus is also useful during rainy weather and how the cost changes if more passengers use it.' };
const local = { id:'B', title:'Parent survey · original scenario', genre:'Survey', difficulty:'Stretch',
  text:'Seventeen families responded to a survey. Eleven preferred spending on a late bus. Four wanted equipment loans, and two asked for earlier club sessions.\n\nFamilies already attending clubs were more likely to receive the survey. Most invitations went through existing club mailing lists. Four families specifically mentioned that no adult was available to drive after work. A parent who preferred equipment loans thought a bus would help some pupils but would do nothing about the cost of joining.\n\nThe families who chose earlier sessions were mostly concerned about the walk home after dark. Their replies suggest that more than one barrier is present. The survey did not ask how regularly each family would use a bus. A second survey could ask what prevents students from joining now, and follow up with families who did not receive the first invitation.' };

export const language = {
  code:'First Language English · 0500', title:'Reading and writing workshop', home:'../subjects/english-language.html',
  intro:'Read for evidence, build a draft, and revise one decision at a time.',
  resume:'../subjects/english-language.html#practice', exam:'../subjects/english-language.html#paper-mocks',
  resources:[['Reading Lab','../subjects/english-language.html#reading-lab'],['Mistake Notebook','../subjects/english-language.html#notebook'],['Skills Map','../subjects/english-language.html#workshop']],
  groups:[
    {id:'desk',title:'Source and draft desk',tool:'language-library',intro:'Choose a source by genre, level or length. Annotate at sentence level and insert references into your saved draft.'},
    {id:'summary',title:'Summary compression lab',sources:[tram],prompt:'In at most 45 words, summarise what the bus trial revealed about access, its limits, and cost. Combine overlapping points.',
      examples:[['Notes','Attendance rose. More students took part. Two students had not been able to join before. The trial did not compare days without a bus. The late bus cost more per passenger.'],['Compressed response','The bus may have improved access: participation rose and two students joined for the first time. However, there was no comparison with days without the bus, and the service cost more per passenger.']],
      notes:[['Keep the qualification','A higher headcount alone cannot prove what caused the increase. Do not change “may have improved” to “proved”.']] },
    {id:'effects',title:'Writer’s effects workshop',sources:[story],prompt:'Explain the effect of “the last bus sighed” in its context. Consider what this implies about the bus and how it affects Jia’s situation.',
      examples:[['Generic answer','The writer uses personification to make the reader interested.'],['Developed answer','Calling the sound a “sigh” makes the bus seem weary or impatient, as though it has finished waiting. Against Jia’s hesitation at the machine, this makes the closing doors feel inevitable.']] },
    {id:'directed',title:'Directed writing simulator',sources:[tram,local],
      prompt:'Write a short speech to the school council recommending what to do next. Select evidence from both sources and evaluate at least one limit before making a recommendation.',
      notes:[['Planning sequence','Identify the audience and desired decision. Compare what each source measures, select a strong point from each, and decide how to qualify your conclusion.']],
      examples:[['Illustrative practice excerpt','The trial suggests that a bus could help students who are currently excluded. Before funding a permanent service, we should track attendance on comparable days and ask families who have not yet joined a club.']] },
    {id:'register',title:'Audience and register switcher',tool:'register',prompt:'Adapt this message: “The club times are difficult for students who depend on the bus. Please move one session earlier.”' },
    {id:'composition',title:'Composition planner',tool:'composition',intro:'Plan the order of a narrative or the movement of attention in a description.' },
    {id:'rewrite',title:'Targeted rewrite and error practice',tool:'language-review',
      prompt:'Revise this opening to make the recommendation specific and connect it to evidence: “Lots of people use it. It is good and we should do it.”',
      examples:[['Specific revision','Keep the late bus for a six-week trial and collect comparable attendance figures. In the first month, club attendance rose from sixteen to twenty-four, but the school did not track days without the service.']] },
    {id:'exemplars',title:'Annotated answer comparisons',
      notes:[['Summary · detail selection','“The bus made attendance rise” is too certain. “Attendance rose during the trial” reports exactly what was measured.'],
        ['Directed writing · organisation','Organise by recommendation, evidence and limitation. This suits a council making a decision better than going through each source in sequence.'],
        ['Composition · sentence control','“The doors folded shut.” A short sentence lands clearly after the sensory details and gives the moment a definite ending.']],
      prompt:'Choose one example and write an improved version for a different audience or context.' },
    {id:'paper-review',title:'Paper review and task-family progress',tool:'language-progress',intro:'Find a skill to revisit, based on your completed workshop tasks and existing mock attempts.' }
  ]
};

const dawn = {id:'A',title:'Platform at dawn · original poem',text:'The lamps fold their small suns away.\nA train shakes loose the waiting dark.\n\nBy noon nobody will remember\nwho stood still long enough to hear it leave.'};
const stage = {id:'B',title:'Puck asks the audience · Shakespeare, Act 5 Scene 1',text:'If we shadows have offended,\nThink but this, and all is mended,\nThat you have but slumber’d here\nWhile these visions did appear.',href:'https://www.folger.edu/explore/shakespeares-works/a-midsummer-nights-dream/read/5/1/'};
const orchard = {id:'C',title:'Sampath and the orchard · original study note',text:'At first, the orchard offers Sampath distance from the routines of Shahkot. As his public reputation grows, the same place draws a crowd and gives other people a stake in his choices.'};

export const literature = {
  code:'Literature in English · 0475',title:'Reading and evidence room',home:'../english-study-desk/',
  intro:'Follow the detail that changes your reading. Save the evidence and use it to build an argument.',
  resume:'../english-study-desk/#texts',exam:'../english-study-desk/#timed',
  resources:[['Set texts and recordings','../english-study-desk/#texts'],['Quotation practice','../english-study-desk/#quotes'],['Essay reference','../english-study-desk/#reference']],
  groups:[
    {id:'coverage',title:'Set-text reading rooms',tool:'literature-coverage',intro:'Use these book-specific routes with your school’s chosen texts.'},
    {id:'evidence',title:'Text-to-essay evidence tray',sources:[stage,orchard,dawn],
      prompt:'Choose an image or moment, explain how it shapes a reading, and bring the evidence into your essay plan.'},
    {id:'relationships',title:'Character relationships and theme trails',tool:'literature-trails',intro:'Follow changes in relationships and control of space. Later moments are hidden until you choose to reveal them.'},
    {id:'readings',title:'Compare two plausible readings',sources:[stage],
      prompt:'Does Puck’s final address mainly reassure the audience or make them question what they have just seen? Weigh a detail that supports each reading.',
      examples:[['Reassurance','The conditional apology invites forgiveness and lets the audience leave the confusion of the play behind.'],['Uncertainty','Calling the actors “shadows” and the play a dream makes the audience reconsider how securely they can distinguish theatre from experience.']] },
    {id:'performance',title:'Performance interpretation',tool:'literature-performance',sources:[stage],
      prompt:'Choose one delivery and explain how the pause or stress changes the audience’s response.' },
    {id:'poetry',title:'Poetry sound and structure',sources:[dawn],
      prompt:'Explain how the shift from the train’s movement to the people who “stood still” changes the poem’s focus.',
      notes:[['Read across the break','Read the last two lines once without a pause and once pausing after “remember”. Notice how the second delivery can suspend the identity of the person being remembered.']] },
    {id:'unseen',title:'Timed unseen interpretation',tool:'timer',sources:[dawn],
      prompt:'Spend two minutes reading the poem. Then write a short response on how the ordinary departure becomes memorable.',
      notes:[['Check after writing','Identify a shift. Select precise evidence. Explain its effect in this poem. Test a possible alternative reading.']] },
    {id:'selection',title:'Evidence selection under pressure',sources:[dawn,stage,orchard],
      checks:[['Which detail most directly supports a claim that observation requires stillness?', ['“small suns”','“stood still long enough to hear”','“the waiting dark”'], 1, 'The phrase directly connects stillness to noticing. “Waiting dark” might help explain the atmosphere around that observation.']],
      prompt:'Choose a second detail that complicates your claim. Explain why it still belongs in the paragraph.' },
    {id:'cross-text',title:'One technique across three forms',sources:[dawn,stage,orchard],
      prompt:'Compare a shift in attention across the poem, the speech and the prose study note. Explain why the form changes how that shift reaches the reader or audience.' },
    {id:'essay',title:'Passage-to-whole-text essay plan',tool:'argument',sources:[stage],
      prompt:'Connect the final address to an earlier confusion in the play. How does the earlier scene complicate your thesis?',
      examples:[['Question restatement','Shakespeare makes the ending about dreams.'],['Defensible thesis','Shakespeare gives the audience a comforting exit from the confusion, but the final address also keeps the distinction between a dream and the theatre unstable.']] },
    {id:'paragraphs',title:'Paragraph progression',tool:'paragraphs',intro:'Give each paragraph a unique role in an argument and test it against the question.' },
    {id:'recall',title:'Quotation accuracy and context',tool:'literature-recall',intro:'Retrieve the line, then connect the wording to its scene and audience.' }
  ]
};
