// Fresh Class pack: English Language. Loaded by fresh-class.js only when the Class button is pressed.
window.FreshClass.register({
  id: 'english-language',
  name: 'English Language',
  points: 'english-language',
  theme: { bg: ['#1c0a17', '#3d1430'], accent: '#f0b49a', ink: '#fbf1f4', boss: '#c2416b', glyph: 'Aa', motif: 'chars', chars: 'AaBbQqRr&' },
  moves: ['Precise Verb', 'Perfect Semicolon', 'Sustained Metaphor'],
  bosses: [
    { name: 'The Comma Splice', attack: 'welds two sentences together with a comma', look: 'serpent', hp: 120, color: '#c2416b' },
    { name: 'Cliché Swarm', attack: 'buzzes "as quick as a flash" at your description', look: 'blob', hp: 170, color: '#9a5bb5' },
    { name: 'The Unseen Examiner', attack: 'stares at a summary copied word for word', look: 'eye', hp: 240, color: '#d9784f' },
  ],
  questions: [
    // Explicit and implicit meaning
    { t: 'Explicit & implicit', q: 'A question says "Identify" or "Give". What is it usually asking for?', a: 'An explicit detail stated directly in the text', w: ['An inference about hidden feelings', 'An analysis of the writer’s language', 'A personal opinion about the topic'], why: '"Identify" and "give" questions reward accurate retrieval of what is actually stated, so keep answers brief and precise.' },
    { t: 'Explicit & implicit', q: '"Mara’s hands would not stay still on the desk." What is the most defensible inference?', a: 'Mara is nervous or restless', w: ['Mara is cold', 'Mara is angry with someone', 'Mara is about to leave'], why: 'Restless hands are a common sign of nerves; the other options need evidence the sentence does not give.' },
    { t: 'Explicit & implicit', q: 'What does "implicit" meaning refer to?', a: 'Meaning suggested by details rather than stated outright', w: ['Meaning the writer states in the first line', 'Meaning found only in the title', 'Meaning that depends on the reader’s own experiences'], why: 'Implicit meaning is inferred from clues such as word choice, actions and tone; you must still support it with evidence.' },
    { t: 'Explicit & implicit', q: 'Asked to answer "in your own words", what should you do?', a: 'Rephrase the idea without lifting the text’s key words', w: ['Copy the key phrase in quotation marks', 'Write a longer version of the quotation', 'Leave out anything difficult to rephrase'], why: 'Own-words questions test understanding; lifting the key vocabulary shows you can find the idea but not that you understand it.' },
    { t: 'Explicit & implicit', q: '"The café’s sign had lost two letters and nobody had replaced them." What does this suggest about the café?', a: 'It is neglected or struggling', w: ['It has recently opened', 'It is the most popular café in town', 'It is closed for repairs'], why: 'The unrepaired sign hints at neglect, perhaps through lack of money or care; nothing suggests newness or popularity.' },
    { t: 'Explicit & implicit', q: 'Which answer best explains a writer’s attitude towards a place?', a: 'A clear attitude word supported by a short, relevant quotation', w: ['A summary of everything that happens there', 'A long quotation with no comment', 'A list of the writer’s adjectives'], why: 'Attitude answers need an interpretation (e.g. "nostalgic") and evidence; description or quotation alone does neither job.' },

    // Writer's effects
    { t: 'Writer’s effects', q: '"The traffic crawled through the town like a wounded animal." Which technique is used?', a: 'Simile', w: ['Metaphor', 'Onomatopoeia', 'Alliteration'], why: 'The comparison uses "like", which makes it a simile; a metaphor would say the traffic was a wounded animal.' },
    { t: 'Writer’s effects', q: 'In the writer’s effects question, what earns most credit?', a: 'Explaining the connotations of chosen words and their effect', w: ['Naming as many techniques as possible', 'Summarising what happens in the paragraph', 'Quoting whole sentences without comment'], why: 'Examiners reward how precisely you explain what words suggest; naming a technique earns little on its own.' },
    { t: 'Writer’s effects', q: '"The wind clawed at the windows." Which effect does "clawed" create?', a: 'It makes the wind seem violent and animal-like', w: ['It makes the wind seem calm and gentle', 'It shows the windows are made of wood', 'It suggests the storm is ending'], why: '"Clawed" personifies the wind as a predator, so the storm feels aggressive and threatening.' },
    { t: 'Writer’s effects', q: 'What is the usual effect of a very short sentence after several long ones?', a: 'It creates sudden emphasis or tension', w: ['It slows the pace and adds detail', 'It signals the start of a new topic', 'It makes the writing feel more formal'], why: 'The abrupt change in rhythm makes the short sentence stand out, often at a dramatic or important moment.' },
    { t: 'Writer’s effects', q: '"The market hissed, rattled and clanged." Which technique dominates?', a: 'Onomatopoeia', w: ['Oxymoron', 'Hyperbole', 'Pathetic fallacy'], why: 'The verbs imitate the sounds they describe, which immerses the reader in the noise of the market.' },
    { t: 'Writer’s effects', q: 'What is pathetic fallacy?', a: 'Weather or setting reflecting a character’s mood', w: ['Giving an object human feelings in a list', 'An exaggeration used for comic effect', 'A sad ending that the reader expects'], why: 'A grey drizzle on the day of a funeral is a classic example: the setting mirrors the emotion.' },
    { t: 'Writer’s effects', q: '"A deafening silence filled the hall." What is "deafening silence"?', a: 'An oxymoron', w: ['A simile', 'A rhetorical question', 'A tricolon'], why: 'An oxymoron joins contradictory words; here it suggests a silence so tense it feels overwhelming.' },

    // Summary
    { t: 'Summary', q: 'What is the first step when planning a summary?', a: 'Select only the points relevant to the question’s focus', w: ['Copy the opening paragraph', 'Count the words in the source', 'Write an introduction about the writer'], why: 'A summary is selective: anything outside the focus of the question earns nothing and wastes words.' },
    { t: 'Summary', q: 'Which feature should a summary avoid?', a: 'Personal comment and opinion', w: ['Using your own words', 'Combining related points in one sentence', 'Writing in continuous prose'], why: 'A summary reports the source’s ideas concisely; adding your views shifts it away from the task.' },
    { t: 'Summary', q: 'Two points in the source say the same thing in different words. What should you do?', a: 'Combine them into one point', w: ['Include both to reach the word count', 'Leave both out', 'Quote both directly'], why: 'Repeating a point earns no extra credit; merging ideas is a sign of a concise, well-organised summary.' },
    { t: 'Summary', q: 'Why does lifting long phrases from the source weaken a summary?', a: 'It fails to show understanding or concision', w: ['It always makes the summary too short', 'It counts as a spelling error', 'It is only allowed in the introduction'], why: 'Rewording shows you understand the idea and lets you express it more briefly than the original.' },
    { t: 'Summary', q: 'Which sentence is the best example of concise summary style?', a: 'Volunteers also cleaned the beach and planted dune grass.', w: ['I think the volunteers were really amazing people.', 'Firstly, the writer says, "We cleaned the beach."', 'The volunteers did lots of things, as the writer explains.'], why: 'It packs two points into one sentence, uses own words and adds no opinion or vague filler.' },

    // Directed writing
    { t: 'Directed writing', q: 'In directed writing, what must you base most of your content on?', a: 'Ideas from the reading texts, developed and evaluated', w: ['Your own invented facts and statistics', 'A story loosely linked to the topic', 'Quotations copied in the order they appear'], why: 'Directed writing tests how you use, evaluate and develop the source ideas in a new form and voice.' },
    { t: 'Directed writing', q: 'A task asks for a letter to a headteacher. What register fits best?', a: 'Formal and respectful, but persuasive', w: ['Casual and chatty, using slang', 'Detached and scientific', 'Poetic and descriptive'], why: 'Audience and purpose set the register: a headteacher expects polite, formal language that still argues a case.' },
    { t: 'Directed writing', q: 'What does "evaluating" the source ideas mean in directed writing?', a: 'Judging how convincing or valid they are', w: ['Counting how many ideas there are', 'Repeating each idea exactly', 'Ignoring ideas you disagree with'], why: 'Higher marks go to responses that question, weigh up and challenge the source ideas instead of simply repeating them.' },
    { t: 'Directed writing', q: 'Which opening suits a speech to Year 10 students?', a: '"Good morning, everyone. Picture your phone switched off for a week."', w: ['"Dear Sir or Madam, I write to complain."', '"Once upon a time there lived a phone."', '"This report examines phone use in three sections."'], why: 'A speech addresses its listeners directly and grabs attention; the others belong to a letter, a story and a report.' },
    { t: 'Directed writing', q: 'Why should you avoid copying long sections of the source in directed writing?', a: 'You need to reshape the ideas in your own voice', w: ['The examiner cannot read quotations', 'Copying is only allowed in summaries', 'The source is usually inaccurate'], why: 'The task rewards transforming the material for a new audience and purpose, not reproducing it.' },

    // Descriptive writing
    { t: 'Descriptive writing', q: 'What is the main aim of a descriptive composition?', a: 'To create a vivid impression of a place, person or moment', w: ['To tell a story with a twist ending', 'To persuade the reader to act', 'To explain a process step by step'], why: 'Description builds atmosphere and detail; it does not need a plot, though a little movement can help.' },
    { t: 'Descriptive writing', q: 'Which detail is the most original?', a: 'The streetlights blinked awake one by one.', w: ['The sun was as bright as gold.', 'It was a dark and stormy night.', 'The sky was very blue and nice.'], why: 'It uses fresh personification instead of clichés or vague adjectives such as "nice".' },
    { t: 'Descriptive writing', q: 'A strong way to structure a description is to…', a: 'Shift focus, e.g. from wide view to close detail, or across time', w: ['List every object in the room alphabetically', 'Describe only sounds', 'Repeat the same sentence opening for effect throughout'], why: 'A clear structural movement, like a camera zooming in or a time shift, gives description shape and progression.' },
    { t: 'Descriptive writing', q: 'Why is "show, don’t tell" useful in description?', a: 'Readers infer feelings from details, which is more vivid', w: ['It makes the writing shorter', 'It avoids using any adjectives', 'It removes the need for paragraphs'], why: '"Her coffee went cold beside the unopened letter" lets readers sense anxiety instead of being told "she was worried".' },
    { t: 'Descriptive writing', q: 'Which verb is the most precise replacement for "went" in "The cat went across the roof"?', a: 'prowled', w: ['moved', 'travelled', 'did'], why: '"Prowled" suggests a stealthy, watchful movement; the others are as vague as "went".' },

    // Narrative writing
    { t: 'Narrative writing', q: 'What makes a strong narrative opening?', a: 'Starting close to the action with a hook', w: ['Describing the character’s whole life first', 'Beginning with "One day I woke up"', 'Explaining the ending in advance'], why: 'Beginning in the middle of something (in medias res) creates questions that draw the reader in.' },
    { t: 'Narrative writing', q: 'In a 45-minute exam story, what is the best scope?', a: 'One main event with a few characters', w: ['Several years and many characters', 'A whole fantasy world with maps', 'A plot full of twists in every paragraph'], why: 'A tight focus leaves room for detail, tension and a convincing ending within the time and word limit.' },
    { t: 'Narrative writing', q: 'What is a cyclical structure?', a: 'The ending returns to an image or moment from the opening', w: ['The story is told backwards', 'Each paragraph begins with the same word', 'The narrator changes every section'], why: 'Echoing the opening at the end gives a sense of completion and can show how a character has changed.' },
    { t: 'Narrative writing', q: 'Which ending is usually weakest in an exam story?', a: '"Then I woke up and it was all a dream."', w: ['A quiet moment showing a character’s change', 'An unresolved but meaningful final image', 'A return to the opening setting'], why: 'The dream ending cancels the story’s events and feels like a shortcut, so it rarely satisfies a reader.' },
    { t: 'Narrative writing', q: 'How can a writer build tension in a narrative?', a: 'Slow the pace with detail just before a key moment', w: ['Reveal the outcome in the first line', 'Use only long, calm sentences', 'Avoid describing the setting'], why: 'Delaying the outcome with close detail makes the reader wait, which increases suspense.' },

    // Persuasive and argumentative writing
    { t: 'Persuasive writing', q: 'What is a counter-argument in persuasive writing?', a: 'An opposing view you acknowledge and then rebut', w: ['A second argument that agrees with you', 'An argument you copy from the source', 'The conclusion of the piece'], why: 'Raising and answering the other side makes your case look fair and harder to dismiss.' },
    { t: 'Persuasive writing', q: '"Can we really ignore the plastic on our beaches?" What is this?', a: 'A rhetorical question', w: ['A direct quotation', 'An anecdote', 'A statistic'], why: 'It is asked for effect, not for an answer, nudging the reader towards the writer’s view.' },
    { t: 'Persuasive writing', q: 'Which is an example of a tricolon?', a: 'It is cheaper, cleaner and safer.', w: ['It is very, very important.', 'Is it fair? Is it right?', 'Some say yes; others say no.'], why: 'A tricolon is a pattern of three parallel items, which sounds complete and memorable.' },
    { t: 'Persuasive writing', q: 'What is the difference between an argumentative and a persuasive piece?', a: 'Argument weighs both sides; persuasion pushes one view', w: ['Argument is always informal; persuasion is formal', 'Persuasion never uses evidence', 'Argument cannot reach a conclusion'], why: 'An argumentative or discursive piece balances views before concluding, while persuasion is openly one-sided.' },
    { t: 'Persuasive writing', q: 'Which of these is a fact rather than an opinion?', a: 'The school canteen opens at 7.30 a.m.', w: ['The canteen food is disgusting.', 'Breakfast is the best meal of the day.', 'Everyone should eat at the canteen.'], why: 'A fact can be checked and proved; the others are judgements that people can disagree with.' },

    // Grammar and punctuation
    { t: 'Grammar & punctuation', q: 'Which sentence contains a comma splice?', a: 'It was late, we kept walking.', w: ['It was late, so we kept walking.', 'It was late; we kept walking.', 'Although it was late, we kept walking.'], why: 'Two main clauses joined only by a comma form a splice; a conjunction, semicolon or subordinate clause fixes it.' },
    { t: 'Grammar & punctuation', q: 'Which use of the apostrophe is correct?', a: 'The team’s coach was furious.', w: ['The apple’s are on sale.', 'Its’ tail was wagging.', 'The two girl’s bags were wet.'], why: 'One team owns the coach, so the apostrophe goes before the s; plurals and "its" need no apostrophe.' },
    { t: 'Grammar & punctuation', q: 'When is a semicolon correctly used?', a: 'To join two closely related main clauses', w: ['To introduce a quotation', 'Before every "and"', 'After a greeting in a letter'], why: 'A semicolon links two complete sentences whose ideas are closely connected, e.g. "It rained; the match was off."' },
    { t: 'Grammar & punctuation', q: 'Which sentence is correct?', a: 'They’re leaving their bags over there.', w: ['There leaving they’re bags over their.', 'Their leaving there bags over they’re.', 'They’re leaving there bags over their.'], why: '"They’re" = they are, "their" shows possession and "there" is a place.' },
    { t: 'Grammar & punctuation', q: 'Which sentence uses a colon correctly?', a: 'She packed three things: a torch, a map and water.', w: ['She packed: a torch, a map and water.', 'She: packed a torch, a map and water.', 'She packed three things, a torch: a map and water.'], why: 'A colon follows a complete clause to introduce a list or explanation, not mid-clause.' },
    { t: 'Grammar & punctuation', q: 'Which is the best way to punctuate dialogue?', a: '"Wait," she said, "the bridge is out."', w: ['"Wait" she said "the bridge is out".', 'Wait, she said, "the bridge is out."', '"Wait, she said, the bridge is out."'], why: 'Spoken words go inside speech marks, with a comma before the reporting clause and punctuation inside the marks.' },
    { t: 'Grammar & punctuation', q: 'Which sentence avoids a subject–verb agreement error?', a: 'The box of old letters was hidden in the attic.', w: ['The box of old letters were hidden in the attic.', 'The boxes of old letters was hidden in the attic.', 'The box of old letters have been hidden in the attic.'], why: 'The subject is "box" (singular), so it takes "was"; "of old letters" does not change the number.' },
    { t: 'Grammar & punctuation', q: 'Which sentence is a complex sentence?', a: 'Because the bus was late, we missed the start.', w: ['The bus was late.', 'The bus was late and we missed the start.', 'Late bus. Missed start.'], why: 'A complex sentence has a main clause and a subordinate clause, here introduced by "because".' },
  ],
  activities: [
    { type: 'sort', title: 'Fact or opinion?', prompt: 'Sort each statement from a campaign leaflet about a new skate park.', groups: ['Fact', 'Opinion'],
      items: [
        ['The park will open in March.', 0],
        ['The site covers 1,200 square metres.', 0],
        ['Over 400 residents signed the petition.', 0],
        ['The council approved the plan last week.', 0],
        ['The nearest skate park is 12 km away.', 0],
        ['Skating is the best sport for teenagers.', 1],
        ['The design is stunning.', 1],
        ['Anyone who objects is being selfish.', 1],
        ['The town will be a happier place.', 1],
        ['It is a waste of public money.', 1],
      ] },
    { type: 'order', title: 'Build a persuasive speech', prompt: 'Put the sections of a persuasive speech in the most effective order.',
      items: [
        'Hook: a striking question or image to grab the audience',
        'Clear statement of your position',
        'First argument with evidence',
        'Second argument with an anecdote or example',
        'Counter-argument acknowledged and rebutted',
        'Call to action telling the audience what to do',
        'Memorable closing line that echoes the opening',
      ] },
    { type: 'match', title: 'Device and effect', prompt: 'Match each device to the effect it most often creates.',
      items: [
        ['Rhetorical question', 'Makes the reader reflect and agree'],
        ['Short sentence', 'Creates sudden emphasis or shock'],
        ['Pathetic fallacy', 'Setting mirrors a character’s mood'],
        ['Tricolon', 'Makes a point sound complete and memorable'],
        ['Personification', 'Brings an object to life, often threateningly'],
        ['Statistic', 'Adds authority with hard evidence'],
        ['Direct address', 'Draws the reader in personally'],
      ] },
  ],
  lesson: {
    title: 'Writer’s effects to writer’s craft: read it, then use it',
    steps: [
      { min: 5, name: 'Do Now', what: 'Five quick questions on screen while the class settles. Reveal answers and pick names at random to explain.', tool: 'tools' },
      { min: 8, name: 'Close reading in the Reading Lab', what: 'Students open a passage, annotate three phrases and write what each suggests. Share the strongest annotation.', link: 'subjects/english-reading-lab.html', linkText: 'Open Reading Lab' },
      { min: 7, name: 'Device and effect match', what: 'Pairs match devices to effects, then find one in their Reading Lab passage.', tool: 'activity' },
      { min: 12, name: 'Raid: Writer’s effects and grammar', what: 'Teams battle the bosses. Pause after each boss to unpick the hardest "why".', tool: 'raid' },
      { min: 13, name: 'Timed writing on the Practice Desk', what: 'Students attempt a timed task, then compare with the model answer and log one error in the Mistake Notebook.', link: 'subjects/english-language.html#practice', linkText: 'Open Practice Desk' },
      { min: 5, name: 'Exit ticket', what: 'Three-question exit ticket; students tick a confidence level on the syllabus checklist.', tool: 'tools' },
    ],
    ideas: [
      'Reading lesson: project a Reading Lab passage, let the class annotate in pairs, then run a Raid filtered to "Explicit & implicit" or "Writer’s effects" to check inference.',
      'Writing workshop: use the Practice Desk timer and model answer for a composition task, with the Skills Map worked examples as a mid-lesson benchmark.',
      'Accuracy clinic: start with the Raid on "Grammar & punctuation", then each student logs their own recurring error in the Mistake Notebook and revises one excerpt.',
      'Persuasion lesson: sort fact vs opinion, order the persuasive speech, then students draft a speech on the Practice Desk and peer-mark against the criteria.',
      'Revision lap: use the Course guide to recap Paper 1 and Paper 2, then the technique section quizzes for independent work while you conference with small groups.',
      'Starters and plenaries: Do Now and Exit ticket from Teacher tools, with random groups for team Raids that earn GIS Points.',
    ],
  },
});
