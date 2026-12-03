// Fresh Class pack: English Literature. Loaded by fresh-class.js only when the Class button is pressed.
window.FreshClass.register({
  id: 'english-literature',
  name: 'English Literature',
  points: 'english-literature',
  theme: { bg: ['#170c08', '#3a1a12'], accent: '#e8c27a', ink: '#fbf4e6', boss: '#8e2a22', glyph: '¶', motif: 'chars', chars: '“”¶§❦' },
  moves: ['Close Reading', 'Embedded Quotation', 'Thesis Unleashed'],
  bosses: [
    { name: 'The Narrating Eye', attack: 'retells the plot instead of analysing it', look: 'eye', hp: 120, color: '#8e2a22' },
    { name: 'The Feature Spotter', attack: 'names a technique and explains nothing', look: 'serpent', hp: 170, color: '#6b3f8f' },
    { name: 'The Unseen Shard', attack: 'hurls an unfamiliar poem with no context', look: 'crystal', hp: 240, color: '#2f6f73' },
  ],
  questions: [
    // Imagery and language
    { t: 'Imagery & language', q: '"Her voice was a blade drawn slowly." Which technique is this?', a: 'Metaphor', w: ['Simile', 'Personification', 'Onomatopoeia'], why: 'It states her voice is a blade without "like" or "as", so it is a metaphor suggesting quiet threat.' },
    { t: 'Imagery & language', q: 'A poem describes a wealthy house as "a cage of golden bars". What does the image suggest?', a: 'Luxury that also traps the people inside', w: ['The house is literally a zoo', 'The family is generous to visitors', 'The house is being redecorated'], why: '"Golden" suggests wealth while "cage" suggests confinement, so the image presents privilege and imprisonment together.' },
    { t: 'Imagery & language', q: 'What is an extended metaphor?', a: 'A comparison developed over several lines or a whole text', w: ['A metaphor with more than three adjectives', 'A simile that uses both "like" and "as"', 'A metaphor that appears in the title only'], why: 'Returning to and building one comparison lets a writer explore an idea in depth, e.g. life presented as a long voyage.' },
    { t: 'Imagery & language', q: 'What are the connotations of a word?', a: 'The associations and feelings it suggests beyond its literal meaning', w: ['Its dictionary definition', 'The number of syllables it has', 'Its origin in another language'], why: '"Home" and "house" denote similar things, but "home" connotes warmth and belonging; analysis lives in connotations.' },
    { t: 'Imagery & language', q: 'A character’s room is described in cold blues and greys. What is the most likely purpose?', a: 'To reflect the character’s emotional state', w: ['To show the writer’s favourite colours', 'To give practical information about the decor', 'To prove the story is set in winter'], why: 'Colour imagery often works symbolically, mirroring mood such as loneliness or sadness.' },
    { t: 'Imagery & language', q: 'What is a motif?', a: 'An image or idea that recurs and gains meaning across a text', w: ['The main character’s motive for acting', 'The final line of a poem', 'A summary of the plot at the start'], why: 'Recurring images, such as birds or locked doors, build significance each time they reappear.' },
    { t: 'Imagery & language', q: 'Which is the strongest analytical comment on "the sea gnawed the cliffs"?', a: '"Gnawed" makes the sea seem hungry and relentless, wearing the land away', w: ['This is a good use of personification', 'The writer uses a verb to describe the sea', 'The sea is next to the cliffs'], why: 'It zooms in on a word and explains its connotations and effect; the others only identify or describe.' },

    // Structure and form
    { t: 'Structure & form', q: 'What is enjambment?', a: 'A sentence running on past the end of a line of poetry', w: ['A pause in the middle of a line', 'Two lines that rhyme together', 'A repeated line at the end of each stanza'], why: 'Running over the line break can create momentum, surprise or a sense of something overflowing.' },
    { t: 'Structure & form', q: 'What is a caesura?', a: 'A pause or break within a line of poetry', w: ['A line that runs on into the next', 'The first stanza of a poem', 'A pair of rhyming lines'], why: 'Often marked by punctuation, a caesura can slow the pace or isolate a word for emphasis.' },
    { t: 'Structure & form', q: 'A traditional sonnet has how many lines?', a: 'Fourteen', w: ['Twelve', 'Sixteen', 'Ten'], why: 'Sonnets have fourteen lines and are traditionally linked with love, so writers often play with that expectation.' },
    { t: 'Structure & form', q: 'What is a volta?', a: 'A turn in thought or tone, often in a sonnet', w: ['A type of rhyme scheme', 'A speech by one character alone', 'A stage direction about lighting'], why: 'The volta marks a shift in argument or feeling, for example from problem to resolution.' },
    { t: 'Structure & form', q: 'A poem moves from "we" to "I" in its final stanza. What is one possible effect?', a: 'It narrows the focus and may suggest isolation', w: ['It makes the poem a sonnet', 'It shows the poem has no speaker', 'It always signals a happy ending'], why: 'The shift from group to individual can make the speaker seem separated from others by the end.' },
    { t: 'Structure & form', q: 'What is a dramatic monologue?', a: 'A poem spoken by a character to a silent listener', w: ['A play with only one act', 'A poem with no punctuation', 'Dialogue between two narrators'], why: 'The speaker reveals more about themselves than they intend, so readers judge them as they listen.' },
    { t: 'Structure & form', q: 'Why might a writer use a non-linear structure such as flashback?', a: 'To reveal the past at a moment that adds meaning or tension', w: ['To make the story shorter', 'Because the events have no order', 'To avoid writing an ending'], why: 'Withholding then revealing past events controls what readers know and when, shaping suspense and sympathy.' },
    { t: 'Structure & form', q: 'What is free verse?', a: 'Poetry without a regular rhyme scheme or metre', w: ['Poetry that is free to read online', 'Poetry written in fourteen lines', 'Poetry that uses only rhyming couplets'], why: 'Free verse can mimic natural speech or thought, giving a conversational or unpredictable feel.' },

    // Prose and narrative voice
    { t: 'Prose & narrative', q: 'What is a first-person narrator?', a: 'A narrator who tells the story as "I" from inside it', w: ['A narrator who knows every character’s thoughts', 'The author speaking in a preface', 'A narrator who addresses the reader as "you"'], why: 'First person creates intimacy but limits the view to one character’s knowledge and bias.' },
    { t: 'Prose & narrative', q: 'What makes a narrator "unreliable"?', a: 'Their account cannot be fully trusted because of bias or limited knowledge', w: ['They forget to describe the setting', 'They tell the story in the present tense', 'They appear only in the final chapter'], why: 'Readers must read between the lines, noticing gaps between what the narrator says and what seems true.' },
    { t: 'Prose & narrative', q: 'What is an omniscient narrator?', a: 'A third-person narrator who knows all characters’ thoughts', w: ['A character who narrates their own diary', 'A narrator who only describes actions', 'A narrator who never comments on events'], why: 'Omniscience lets the writer move between minds and comment on events, guiding the reader’s judgement.' },
    { t: 'Prose & narrative', q: 'What is foreshadowing?', a: 'Hints early in a text of events to come', w: ['A summary of the plot at the end', 'A description of shadows in the setting', 'A character remembering the past'], why: 'Foreshadowing builds anticipation and can make a tragic outcome feel inevitable.' },
    { t: 'Prose & narrative', q: 'What is free indirect discourse?', a: 'Third-person narration that slips into a character’s thoughts and voice', w: ['Dialogue written without speech marks', 'A letter included within a novel', 'Narration that addresses the reader directly'], why: 'It blends narrator and character, letting readers share a character’s feelings while keeping some distance.' },
    { t: 'Prose & narrative', q: 'How should you write about a character in an essay?', a: 'As a construct the writer uses to explore ideas', w: ['As a real person you have met', 'Only by retelling what they do', 'By guessing what happens after the book ends'], why: 'Strong essays ask why the writer presents a character in a certain way and what that achieves.' },

    // Drama
    { t: 'Drama', q: 'What is dramatic irony?', a: 'The audience knows something a character does not', w: ['A character says the opposite of what they mean', 'An unexpected twist at the end', 'A joke told by a minor character'], why: 'The gap in knowledge creates tension or discomfort as we watch characters act without the full picture.' },
    { t: 'Drama', q: 'What is a soliloquy?', a: 'A speech a character makes alone, revealing their thoughts', w: ['A conversation between two characters', 'A line spoken directly by the playwright', 'A song performed at the end of a play'], why: 'Because the character is alone, the audience hears their private feelings and intentions.' },
    { t: 'Drama', q: 'What is an aside?', a: 'A brief remark to the audience that other characters do not hear', w: ['A long speech to an empty stage', 'A stage direction in brackets', 'A scene set offstage'], why: 'Asides make the audience complicit, sharing secrets that the other characters miss.' },
    { t: 'Drama', q: 'A character says "Of course" after a long pause. What might the pause suggest?', a: 'Reluctance or doubt behind the agreement', w: ['Complete and eager agreement', 'That the actor has forgotten the line', 'A change of scene'], why: 'Delay undercuts the words, letting the audience hear hesitation or resentment.' },
    { t: 'Drama', q: 'Why are stage directions important in a drama essay?', a: 'They shape how the audience sees and hears a moment', w: ['They are never performed so can be ignored', 'They only tell actors where to stand', 'They show the exact date of performance'], why: 'Directions about movement, tone, lighting or sound guide interpretation, so analyse them like dialogue.' },
    { t: 'Drama', q: 'What is a tragic hero’s "fatal flaw" often called?', a: 'Hamartia', w: ['Catharsis', 'Hubris', 'Peripeteia'], why: 'Hamartia is the flaw or error that leads to downfall; hubris (excessive pride) is one common type.' },
    { t: 'Drama', q: 'What is catharsis?', a: 'The release of emotion the audience feels at the end of a tragedy', w: ['The moment the hero realises their mistake', 'A reversal of fortune', 'A comic scene that lightens the mood'], why: 'Watching pity and fear play out on stage leaves the audience emotionally purged.' },

    // Context
    { t: 'Context', q: 'How should context be used in a Literature essay?', a: 'Briefly, linked to how it shapes meaning in the text', w: ['As a separate paragraph of history', 'Instead of quotations', 'Only in the conclusion as a fact list'], why: 'Context earns credit when it illuminates the writing, e.g. why a character’s choices are risky in that society.' },
    { t: 'Context', q: 'Which context comment is most effective?', a: 'In a society with rigid class roles, her defiance seems especially daring.', w: ['The writer was born in a large city.', 'The book was published a long time ago.', 'People had different clothes back then.'], why: 'It connects the social context directly to the reader’s view of a character, rather than giving a stray fact.' },
    { t: 'Context', q: 'What does "reception context" refer to?', a: 'How readers in different times may respond to a text', w: ['Where the writer was living when it was written', 'How many copies the book sold', 'The place where a play was first performed'], why: 'A modern reader may react differently from the original audience, which can open up alternative interpretations.' },

    // Unseen texts
    { t: 'Unseen', q: 'What should you do first with an unseen poem?', a: 'Read it through for overall meaning and tone before annotating', w: ['Count the syllables in every line', 'Start writing straight away', 'Look only at the title'], why: 'A first read for sense gives you a view to build on; detailed annotation then supports that view.' },
    { t: 'Unseen', q: 'How should an unseen response be organised?', a: 'Around ideas or impressions, supported by close analysis', w: ['Line by line, describing each one', 'Technique by technique, with a list of devices', 'By summarising the poem then giving an opinion'], why: 'Idea-led paragraphs show understanding of the whole text and avoid "feature spotting".' },
    { t: 'Unseen', q: 'You are unsure what a line means in an unseen extract. What is best?', a: 'Offer a tentative reading, e.g. "this may suggest…"', w: ['Ignore the line completely', 'Say the line has no meaning', 'Copy it out without comment'], why: 'Tentative language shows you are exploring possible meanings, which examiners value.' },
    { t: 'Unseen', q: 'Why look closely at an unseen poem’s title and final lines?', a: 'They often frame or shift the meaning of the whole poem', w: ['They always contain the rhyme scheme', 'They are the only parts that are examined', 'They state the poet’s biography'], why: 'Titles set expectations and endings often resolve or overturn them, so both are rich for analysis.' },

    // Essay writing
    { t: 'Essay writing', q: 'What is a thesis statement?', a: 'A clear, arguable answer to the question that guides the essay', w: ['A summary of the plot', 'A list of techniques you will mention', 'A quotation used to open the essay'], why: 'A thesis gives every paragraph a direction, so the essay argues rather than drifts.' },
    { t: 'Essay writing', q: 'What does "embedding" a quotation mean?', a: 'Weaving a short quotation into your own sentence', w: ['Putting a long quotation on its own line', 'Writing the quotation from memory', 'Placing quotations only in the introduction'], why: 'Short embedded quotations keep the focus on your argument and make your analysis precise.' },
    { t: 'Essay writing', q: 'Which sentence shows analysis rather than narration?', a: 'By ending on "alone", the writer leaves isolation as the final impression.', w: ['At the end, the speaker is alone.', 'Then the speaker walks home alone.', 'The poem has the word "alone" at the end.'], why: 'It explains a writer’s choice and its effect; the others only report what happens.' },
    { t: 'Essay writing', q: 'In an essay, "the writer" is better than "the book" because it…', a: 'Keeps the focus on deliberate choices and their effects', w: ['Makes the essay longer', 'Shows you know the author’s life', 'Is required by the spelling rules'], why: 'Literature essays reward awareness of authorial craft: texts are made, not just told.' },
    { t: 'Essay writing', q: 'What should a strong conclusion do?', a: 'Pull the argument together and answer the question directly', w: ['Introduce a brand-new point', 'Repeat the introduction word for word', 'Retell the ending of the text'], why: 'A conclusion confirms your overall judgement, perhaps with a final insight, without starting new arguments.' },
    { t: 'Essay writing', q: 'What does offering "alternative interpretations" show?', a: 'An informed personal response that sees more than one meaning', w: ['That you are unsure of the answer', 'That the text has no clear meaning', 'That you have not read the text'], why: 'Weighing two readings of a word or moment shows sophistication and a personal engagement with the text.' },
    { t: 'Essay writing', q: 'In a passage-based question, where should most of your evidence come from?', a: 'The printed extract, with links to the wider text', w: ['Only other chapters of the text', 'The writer’s biography', 'Film adaptations of the text'], why: 'Passage-based questions focus on close reading of the extract; brief wider references add context.' },
  ],
  activities: [
    { type: 'match', title: 'Literary terms', prompt: 'Match each term to its definition.',
      items: [
        ['Enjambment', 'A sentence running past the end of a line'],
        ['Caesura', 'A pause within a line of poetry'],
        ['Dramatic irony', 'The audience knows more than a character'],
        ['Soliloquy', 'A character alone, voicing private thoughts'],
        ['Motif', 'A recurring image or idea'],
        ['Unreliable narrator', 'A storyteller we cannot fully trust'],
        ['Volta', 'A turn in thought or tone'],
        ['Pathetic fallacy', 'Weather mirroring human feelings'],
      ] },
    { type: 'order', title: 'Build an analytical paragraph', prompt: 'Put the parts of a PEEL paragraph in order.',
      items: [
        'Point: a clear idea that answers the question',
        'Evidence: a short, embedded quotation',
        'Explain: zoom in on a key word and its connotations',
        'Explore: offer an alternative interpretation',
        'Context: link to the period or the writer’s purpose',
        'Link: tie the idea back to the question',
      ] },
    { type: 'sort', title: 'Poetry, prose or drama?', prompt: 'Sort each feature into the form it belongs to most.', groups: ['Poetry', 'Prose', 'Drama'],
      items: [
        ['Stanzas and line breaks', 0],
        ['Rhyme scheme and metre', 0],
        ['Enjambment and caesura', 0],
        ['Volta in a sonnet', 0],
        ['Chapters and narrative voice', 1],
        ['Omniscient narrator', 1],
        ['Free indirect discourse', 1],
        ['Flashback across chapters', 1],
        ['Stage directions', 2],
        ['Soliloquy and aside', 2],
        ['Acts and scenes', 2],
        ['Dialogue performed to an audience', 2],
      ] },
  ],
  lesson: {
    title: 'From spotting features to building arguments',
    steps: [
      { min: 5, name: 'Do Now', what: 'Five quick questions from Teacher tools to recall key terms. Pick names at random to explain answers.', tool: 'tools' },
      { min: 8, name: 'Imagery mini-lesson', what: 'Project the Imagery topic on the Literature page. Students try the quick practice, then compare with the worked example.', link: 'subjects/english-literature.html#topic-1', linkText: 'Open Imagery' },
      { min: 7, name: 'Literary terms match', what: 'Pairs match terms to definitions, then sort features into poetry, prose or drama.', tool: 'activity' },
      { min: 10, name: 'Raid: technique to meaning', what: 'Teams battle the bosses. After each boss, ask a student to turn one answer into a full analytical sentence.', tool: 'raid' },
      { min: 15, name: 'Quote and line practice', what: 'Students analyse one quotation on the Study Desk, self-mark, then order the PEEL paragraph and write their own.', link: 'english-study-desk/#quotes', linkText: 'Open quote practice' },
      { min: 5, name: 'Exit ticket', what: 'Three-question exit ticket; students note one term they will use in their next essay.', tool: 'tools' },
    ],
    ideas: [
      'Poetry lesson: open the Songs of Ourselves anthology on the Study Desk, read a poem together, then run a Raid filtered to "Structure & form" before a timed poetry question.',
      'Unseen lesson: use the Study Desk timed unseen practice for a 20-minute write, with the PEEL ordering activity as a planning scaffold first.',
      'Drama lesson: project the Drama topic on the Literature page, have pairs perform "Of course" with different pauses, then Raid on the "Drama" topic.',
      'Essay skills: use the Essay reference models and templates, then students write one paragraph and peer-check it against the PEEL order activity.',
      'Revision lap: the Study Desk MCQ bank for independent work while you run small-group quote practice, with team Raids at the end for GIS Points.',
      'Starters and plenaries: Do Now and Exit ticket from Teacher tools, random groups for team Raids, and the timer for timed writing.',
    ],
  },
});
