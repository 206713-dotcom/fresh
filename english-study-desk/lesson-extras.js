// Richer teaching for each lesson: key terms, a weak and a strong answer, common mistakes, a five-question check and set poems.
// Rendered by lessonExtrasHtml() in app.js. Extracts are public domain or written for the lesson.
const lessonExtras = {
  "poetry-sound": {
    terms: [
      ["Alliteration", "The same consonant sound at the start of nearby words; it can bind words together, add emphasis or imitate a repeated action."],
      ["Sibilance", "Repeated ‘s’, ‘sh’ or soft ‘c’ sounds; depending on context it can sound hushed and soothing, secretive, cold or menacing."],
      ["Plosives", "Hard ‘b’, ‘p’, ‘t’, ‘d’, ‘k’ and ‘g’ sounds made by a burst of air; they often suggest impact, anger or sharpness."],
      ["Assonance", "Repeated vowel sounds inside nearby words, such as ‘a low, slow moan’; long vowels often slow the line and add a mournful or dreamy tone."],
      ["Onomatopoeia", "A word that imitates the sound it describes, such as ‘hiss’ or ‘crash’; it lets the reader hear the scene."],
      ["Rhythm", "The pattern of stressed and unstressed syllables; a regular beat can feel calm or song-like, while a broken one can suggest disruption."]
    ],
    model: {
      extract: "So through the darkness and the cold we flew,\nAnd not a voice was idle: with the din\nSmitten, the precipices rang aloud;\nThe leafless trees and every icy crag\nTinkled like iron; while far-distant hills\nInto the tumult sent an alien sound",
      source: "William Wordsworth, from The Prelude, lines 14–19 of the anthology extract",
      question: "How does Wordsworth use sound to bring the skating scene to life?",
      weak: "Wordsworth uses lots of sound in this extract. There is onomatopoeia in ‘din’ and ‘rang aloud’ and a simile ‘like iron’. This makes the reader feel like they are there and makes it more interesting to read. The poet also uses alliteration. This shows that the boys were happy and having fun on the ice. It creates a vivid image in the reader’s mind.",
      strong: "Wordsworth makes the evening sound loud and hard, so the reader hears the boys’ excitement echoing back from the landscape. The blunt monosyllable ‘din’ and the personified cliffs that ‘rang aloud’ suggest that the children’s shouting is powerful enough to fill the valley. The simile ‘Tinkled like iron’ is more surprising: frozen trees are compared to metal, and the light, clipped ‘t’ and ‘k’ sounds make the ice seem brittle and sharp, like the steel of the skates. Yet the sentence does not stop there. It runs on into the softer, longer phrase ‘an alien sound’, which slows the reading. Sound therefore does two jobs: it captures the thrill of the game, then hints that nature answers the boys with something stranger and sadder.",
      why: [
        "It names the actual sounds (‘t’ and ‘k’, a monosyllable) instead of just saying ‘alliteration’.",
        "Every sound is tied to the scene: the cold, the ice and the boys’ noise.",
        "It notices how the sound changes at ‘an alien sound’, so the analysis follows the poem’s movement.",
        "The last sentence answers the question directly instead of saying ‘it makes it interesting’."
      ]
    },
    mistakes: [
      "Naming a device without evidence of the sound: say which letters repeat and in which words, such as the hard ‘k’ in ‘crag’ and ‘Tinkled’.",
      "Calling every ‘s’ sound ‘snake-like’: decide from the context whether sibilance sounds soothing, secretive, cold or threatening.",
      "Saying a sound ‘makes it flow’ or ‘adds effect’: name the precise effect, such as speed, impact, hesitation or calm, and link it to what is happening.",
      "Analysing sound on its own: connect it to meaning, because a harsh sound in a gentle scene is a clue that something is wrong."
    ],
    check: [
      {q: "Which phrase is the clearest example of sibilance?", options: ["‘the cold black crag’", "‘bang, crash, thud’", "‘soft summer seas sighing’", "‘a low, slow moan’"], answer: 2, why: "Sibilance is a cluster of ‘s’ sounds in nearby words. The others show hard consonants, onomatopoeia and assonance."},
      {q: "‘A low, slow moan’ repeats a long ‘o’ vowel. What is this called?", options: ["Assonance", "Alliteration", "Onomatopoeia", "Caesura"], answer: 0, why: "Assonance is repeated vowel sounds inside words. Alliteration repeats consonants at the start of words."},
      {q: "In The Prelude, the skaters ‘hissed along the polished ice’. What does ‘hissed’ add?", options: ["It shows the boys are angry", "It imitates the blades cutting the ice and suggests speed", "It makes the ice seem warm", "It slows the line to show tiredness"], answer: 1, why: "‘Hissed’ is onomatopoeic: the reader hears the steel on the ice, which conveys fast, smooth movement."},
      {q: "A poem about a quiet funeral is full of hard ‘k’ and ‘t’ sounds. What is the best first step?", options: ["Call it alliteration and move on", "Assume the sounds create a cheerful mood", "Ignore it, because sound only matters in loud scenes", "Ask why harsh sounds break into a quiet scene"], answer: 3, why: "A clash between sound and subject is meaningful. It might suggest anger or grief that the calm surface is hiding."},
      {q: "Which sentence gives the most precise analysis of sound?", options: ["The alliteration makes the poem more interesting.", "The poet uses sound to create an effect.", "The plosive ‘b’ and ‘p’ in ‘beat’ and ‘pounding’ imitate each blow of the rain.", "The sounds make the reader feel like they are there."], answer: 2, why: "It names the sounds, quotes the words and states a specific effect linked to the scene."}
    ],
    poems: [
      {key: "volume-3/6", label: "from The Prelude: ‘hissed’ and ‘Tinkled like iron’ (lines 10–18)"},
      {key: "volume-1/14", label: "Hunting Snake: soft sibilance, then heavy monosyllables (lines 1–4)"},
      {key: "volume-2-part-3/11", label: "Rich and Poor: a jaunty song rhythm that mocks hypocrisy"}
    ]
  },
  "poetry-structure": {
    terms: [
      ["Volta", "A turn in thought, argument or feeling, often marked by a word such as ‘But’, ‘Yet’ or ‘So’; in a sonnet it usually comes at line 9 or in the couplet."],
      ["Stanza", "A group of lines separated by a gap; a change in stanza length or pattern can signal a change in mood or idea."],
      ["Enjambment", "A sentence running over a line ending without punctuation; it can create momentum, suspense or a sense of overflowing feeling."],
      ["End-stopped line", "A line that ends with punctuation and a complete thought; it can sound firm, controlled or final."],
      ["Caesura", "A strong pause inside a line, usually shown by punctuation; it can create hesitation, emphasis or a sudden break."],
      ["Rhyming couplet", "Two consecutive lines that rhyme; at the end of a poem it often sums up, resolves or twists the argument."]
    ],
    model: {
      extract: "And every fair from fair sometime declines,\nBy chance or nature’s changing course untrimmed.\nBut thy eternal summer shall not fade\nNor lose possession of that fair thou ow’st,\nNor shall Death brag thou wand’rest in his shade,\nWhen in eternal lines to time thou grow’st.\nSo long as men can breathe or eyes can see,\nSo long lives this, and this gives life to thee.",
      source: "William Shakespeare, Sonnet 18, lines 7–14",
      question: "How does Shakespeare use the structure of the sonnet to change the poem’s argument?",
      weak: "Sonnet 18 is a sonnet with 14 lines in iambic pentameter. It has three quatrains and a couplet with the rhyme scheme ABAB CDCD EFEF GG. At line 9 there is a volta. The couplet at the end rhymes ‘see’ and ‘thee’. Shakespeare uses this structure to show his love for the person, which is very effective.",
      strong: "Shakespeare uses the sonnet’s turn to move from loss to defiance. Lines 7–8 sound like a general law: ‘every fair from fair sometime declines’, so every beautiful thing seems doomed to fade. The volta at line 9, marked by ‘But’, overturns this law: the beloved has an ‘eternal summer’, a paradox, because a real summer is exactly what the first eight lines showed ending. The confident future tense of ‘shall not fade’ and ‘Nor shall Death brag’ turns the argument into a promise. The final couplet explains how that promise works. Its repeated ‘So long’ and the firm rhyme of ‘see’ and ‘thee’ close the argument decisively, as if the poem itself is the proof that the beloved will outlast time.",
      why: [
        "It explains what the structure does to the argument instead of only describing the form.",
        "It pinpoints the turn (line 9, ‘But’) and compares the ideas before and after it.",
        "It links small features, such as tense, repetition and rhyme, to the larger shift.",
        "It ends with the effect on the reader, which answers ‘how’."
      ]
    },
    mistakes: [
      "Listing the rhyme scheme and metre as the whole answer: mention form only when you can say what it does to meaning.",
      "Writing ‘the poem has a volta’ without explaining the change: describe the attitude before and after the turn.",
      "Treating the poem as separate lines: track how the opening attitude develops so you can show the poem’s journey.",
      "Ignoring the ending: test your reading against the last line, which often confirms, reverses or complicates the turn."
    ],
    check: [
      {q: "What is a volta?", options: ["A rhyme at the end of two lines", "A turn in thought or feeling", "A line of ten syllables", "A pause in the middle of a line"], answer: 1, why: "A volta is the poem’s turning point. A pause inside a line is a caesura."},
      {q: "In Sonnet 18, which word marks the turn at line 9?", options: ["So", "Nor", "When", "But"], answer: 3, why: "‘But thy eternal summer shall not fade’ turns from summer’s faults to the beloved’s lasting beauty."},
      {q: "A sentence runs over a line ending with no punctuation. What is this, and what can it do?", options: ["Enjambment: it can create momentum or suspense", "Caesura: it stops the line abruptly", "End-stopping: it makes each line feel complete", "Refrain: it repeats an idea"], answer: 0, why: "Enjambment carries the sense across the line break, which can speed the reading or leave a word hanging."},
      {q: "A poem moves from ‘our garden’ in stanza 1 to ‘their garden’ in the last stanza. Which comment is best?", options: ["The poet changes pronouns to avoid repetition", "Pronouns are not part of structure", "The shift in pronoun suggests the speaker no longer belongs", "The garden has been sold, so the poem is about money"], answer: 2, why: "A small change across the poem can carry the whole shift in feeling, here from belonging to exclusion."},
      {q: "Which is the strongest comment on a final one-line stanza after two long stanzas?", options: ["The last stanza is shorter than the others.", "It rhymes with the stanza before.", "It has one line, which is a feature of structure.", "Isolated after long stanzas, the line forces a pause and makes its thought feel final."], answer: 3, why: "It explains what the layout does to the reader, rather than only describing it."}
    ],
    poems: [
      {key: "volume-1/13", label: "Sonnet 18: the volta at line 9 and the closing couplet"},
      {key: "volume-1/2", label: "The Chimney-Sweeper: from an observer’s voice to the child’s at line 4"},
      {key: "volume-1/7", label: "Follower: the tense shift and role reversal in lines 21–24"}
    ]
  },
  "prose-perspective": {
    terms: [
      ["First-person narrator", "A character who tells the story as ‘I’; we see only what they notice, believe or choose to tell."],
      ["Third-person narrator", "A narrator outside the story who uses ‘he’, ‘she’ and ‘they’; it may stay close to one character or range widely."],
      ["Omniscient narrator", "A third-person narrator who can reveal any character’s thoughts and comment on events, often with authority or irony."],
      ["Free indirect style", "Third-person narration that slips into a character’s own words and attitudes without quotation marks, so judgements may be theirs, not the narrator’s."],
      ["Unreliable narrator", "A narrator whose account the reader has reason to doubt, because of ignorance, bias, youth or self-deception."],
      ["Retrospective narration", "An older narrator looking back on earlier events; it allows hindsight, regret or gentle humour about a younger self."]
    ],
    model: {
      extract: "A fearful man, all in coarse grey, with a great iron on his leg. A man with no hat, and with broken shoes, and with an old rag tied round his head. A man who had been soaked in water, and smothered in mud, and lamed by stones, and cut by flints, and stung by nettles, and torn by briars; who limped, and shivered, and glared and growled; and whose teeth chattered in his head as he seized me by the chin.",
      source: "Charles Dickens, Great Expectations (1861), Chapter 1",
      question: "How does Dickens use Pip’s perspective to make the convict frightening?",
      weak: "In this extract Dickens describes the convict. He has ‘a great iron on his leg’, which shows he is a prisoner. He is also wet and muddy. Dickens uses a list to describe him. This makes the reader feel scared. Pip is the narrator and he is a child, so he is scared of the man. The convict is a frightening character.",
      strong: "Dickens filters the convict through a terrified child’s eyes, so the reader meets a monster before a man. The repeated sentence opening ‘A man…’ builds a breathless list, as though Pip’s panic makes him register one detail after another without understanding them. The participles ‘soaked’, ‘smothered’, ‘lamed’, ‘cut’, ‘stung’ and ‘torn’ show that the man has suffered as much as he threatens, a hint the child is too frightened to notice but the older narrator lets the reader see. The list then turns to active verbs, ‘glared and growled’, which make him sound like an animal, and ends with sudden contact as he ‘seized me by the chin’. The perspective therefore creates fear while quietly planting sympathy for the convict.",
      why: [
        "It names the perspective and explains what it does: a child’s fear shapes what we see.",
        "It analyses short quotations, such as the verb lists, rather than paraphrasing the description.",
        "It spots the gap between what young Pip notices and what the reader can infer.",
        "It stays on the question of fear throughout and ends with a clear judgement."
      ]
    },
    mistakes: [
      "Treating the narrator as the writer: write ‘Dickens makes Pip seem…’, not ‘Dickens is scared’.",
      "Taking every judgement as fact: ask whether a description reveals the observer’s fear, bias or limited knowledge.",
      "Forgetting the older narrator in first-person novels: look for hints of hindsight, regret or humour about a younger self.",
      "In Hullabaloo, judging a character without checking whose view a passage follows: note whether the narration sits with Sampath, his family or the crowd."
    ],
    check: [
      {q: "‘She smiled too sweetly, as if she had already decided.’ What does this sentence mainly reveal?", options: ["Only facts about the woman", "The observer’s suspicion of the woman", "That the narrator is omniscient", "That the woman is definitely lying"], answer: 1, why: "‘Too sweetly’ and ‘as if’ are judgements, so they tell us about the observer as much as the woman."},
      {q: "Which describes close third-person narration?", options: ["‘I’ tells the story", "The narrator addresses ‘you’ throughout", "‘He’ or ‘she’ is used, but we mostly share one character’s thoughts", "Every character’s thoughts are shown equally"], answer: 2, why: "Close third person uses third-person pronouns while staying near one character’s mind."},
      {q: "Why might a writer use a child’s point of view?", options: ["Because children are always reliable", "To avoid describing settings", "To make the story shorter", "To let readers understand more than the narrator does"], answer: 3, why: "A child may misread adult situations, so the reader can see what the narrator misses."},
      {q: "Pip says the convict ‘glared and growled’. What do these verbs do?", options: ["Make the man sound animal and threatening", "Show the man is cold", "Show Pip is calm", "Describe the weather"], answer: 0, why: "Both verbs suggest a wild animal, which fits how a terrified child would see him."},
      {q: "In Hullabaloo, the town treats Sampath’s remarks as mysterious wisdom. Why do readers react differently?", options: ["Readers have never met Sampath", "Readers know he learned private details from reading letters at the post office", "The narrator says he is a saint", "Sampath explains his trick to the crowd"], answer: 1, why: "The narration has already shown where his knowledge comes from, so readers see a gap between the crowd’s view and the truth."}
    ],
    poems: [
      {key: "volume-1/2", label: "The Chimney-Sweeper: an observer’s view, then the child’s own voice"},
      {key: "volume-1/7", label: "Follower: an adult looking back on a child’s view of his father"}
    ]
  },
  "prose-setting": {
    terms: [
      ["Setting", "The time and place of a scene; in close analysis, also who is present and what the place allows or prevents."],
      ["Atmosphere", "The mood a place creates for the reader, such as tension, comfort or dread, built from details of light, sound and weather."],
      ["Pathetic fallacy", "Giving human feelings to weather or nature so that it seems to reflect a character’s mood or the events."],
      ["Symbolic setting", "A place that stands for an idea beyond itself, such as a locked room for confinement or a garden for freedom."],
      ["Enclosed space", "A small or shut-in place; it can offer safety and privacy or trap a character."],
      ["Contrast of settings", "Placing two places side by side, such as home and refuge, to show what each one gives or takes away."]
    ],
    model: {
      extract: "…having drawn the red moreen curtain nearly close, I was shrined in double retirement.\nFolds of scarlet drapery shut in my view to the right hand; to the left were the clear panes of glass, protecting, but not separating me from the drear November day. At intervals, while turning over the leaves of my book, I studied the aspect of that winter afternoon. Afar, it offered a pale blank of mist and cloud; near a scene of wet lawn and storm-beat shrub, with ceaseless rain sweeping away wildly before a long and lamentable blast.",
      source: "Charlotte Brontë, Jane Eyre (1847), Chapter 1",
      question: "How does Brontë use the setting to show Jane’s situation in the Reed household?",
      weak: "The setting is a window-seat in a big house on a rainy November day. The weather is bad, with ‘ceaseless rain’, which is pathetic fallacy and shows Jane is sad. The red curtain is described as well. Brontë uses lots of description to create atmosphere. This makes the reader feel sorry for Jane and shows the setting is important.",
      strong: "Brontë makes the window-seat a fragile refuge, showing that Jane can only feel safe when she is hidden. ‘Shrined in double retirement’ is striking: ‘shrined’ suggests a sacred, protected place, and ‘double’ shows she needs two barriers, the curtain and the glass, to escape the family. Yet the glass is ‘protecting, but not separating’ her from the ‘drear November day’. The qualification matters. The storm, with its ‘ceaseless’ rain and ‘lamentable blast’, is kept off her body but not out of her sight, much as Jane cannot fully escape the coldness of the Reeds. The setting therefore does more than create a gloomy mood. It shows how little space a dependent child has, and it prepares us for the moment her hiding place is discovered.",
      why: [
        "It makes a claim about what the setting lets Jane do (hide) and what it cannot do.",
        "It analyses precise words such as ‘shrined’ and ‘double’ instead of listing the weather.",
        "It uses pathetic fallacy as part of a bigger argument about her position, not as a label.",
        "It links the place to relationships and to what happens next."
      ]
    },
    mistakes: [
      "Describing the setting instead of analysing it: ask what the place lets characters do, hide or say.",
      "Labelling all weather as pathetic fallacy: check whether the weather mirrors a character’s feelings, contrasts with them or simply sets the scene.",
      "Ignoring change: compare how the same place works earlier and later, as the orchard in Hullabaloo does once crowds and business arrive.",
      "Forgetting who else is present: listeners, crowds or officials change what characters can safely say."
    ],
    check: [
      {q: "What is pathetic fallacy?", options: ["Giving human feelings to weather or nature, often to reflect a mood", "Any description of a place", "A sad ending", "Comparing two settings"], answer: 0, why: "Pathetic fallacy makes the natural world seem to share or comment on human feelings."},
      {q: "Jane’s window is ‘protecting, but not separating’ her from the November day. What does this suggest?", options: ["She is completely safe", "She enjoys the storm", "Her refuge is only partial: she is sheltered but cannot shut out the bleakness", "The window is broken"], answer: 2, why: "The qualification shows the limits of her hiding place, which mirrors her position in the house."},
      {q: "Which question gets the most out of a setting?", options: ["What colour is the room?", "What does this place let the characters do, say or hide?", "Is the weather good or bad?", "How long is the description?"], answer: 1, why: "Analysing what a setting makes possible links it to character and relationships."},
      {q: "How does the orchard change across Hullabaloo in the Guava Orchard?", options: ["It is cut down at the start", "It stays a peaceful hideaway throughout", "It is crowded from the first chapter", "It begins as an escape and fills with visitors, business and officials"], answer: 3, why: "The orchard gives Sampath distance from Shahkot at first, then the town’s pressures follow him there."},
      {q: "A tense argument takes place in a crowded dining room. Which comment on the setting is best?", options: ["The room is large and well furnished", "Being overheard raises the social cost, so characters may speak indirectly", "Dining rooms are usually happy places", "The setting does not affect the dialogue"], answer: 1, why: "The presence of listeners shapes what can be said and how, which creates tension."}
    ],
    poems: [
      {key: "volume-1/3", label: "Where I Come From: city and country shaping the people in them"},
      {key: "volume-2-part-3/6", label: "Boxes: cramped rooms measured in steps (lines 4–5)"}
    ]
  },
  "writer-effect": {
    terms: [
      ["Connotation", "The associations a word carries beyond its dictionary meaning; ‘lair’ and ‘home’ both mean a dwelling, but ‘lair’ suggests danger."],
      ["Diction", "The writer’s choice of words; a pattern of formal, violent or childlike words shapes tone and character."],
      ["Imagery", "Language that appeals to the senses, helping the reader see, hear, feel, smell or taste a scene."],
      ["Metaphor", "Describing one thing as if it were another, without ‘like’ or ‘as’, so qualities transfer from one to the other."],
      ["Personification", "Giving human actions or feelings to something non-human, which can make it seem alive, friendly or threatening."],
      ["Semantic field", "A group of words from the same area of meaning, such as illness or war, that builds a single impression across a passage."]
    ],
    model: {
      extract: "Fog everywhere. Fog up the river, where it flows among green aits and meadows; fog down the river, where it rolls defiled among the tiers of shipping and the waterside pollutions of a great (and dirty) city. Fog on the Essex marshes, fog on the Kentish heights. Fog creeping into the cabooses of collier-brigs; fog lying out on the yards and hovering in the rigging of great ships; fog drooping on the gunwales of barges and small boats.",
      source: "Charles Dickens, Bleak House (1853), Chapter 1",
      question: "How does Dickens make the fog seem powerful and unpleasant?",
      weak: "Dickens repeats the word ‘fog’ lots of times. This is repetition and it shows that there is a lot of fog. He also uses personification in ‘fog creeping’. The word ‘dirty’ shows the city is dirty. These techniques make the description very effective and help the reader imagine the scene. Dickens makes the fog seem powerful.",
      strong: "Dickens makes the fog seem like a living presence that nothing in London can escape. The relentless repetition of ‘fog’ at the start of phrase after phrase, beginning with the verbless sentence ‘Fog everywhere’, gives it the same grip on the prose as on the city. His verbs then personify it: it is ‘creeping’ into ships and ‘hovering’ in the rigging, as though it sneaks and watches. ‘Defiled’ is the most damning word. It means made impure, with moral and even religious connotations, so the river is not just misty but spoiled. The bracketed aside ‘(and dirty)’ sounds like the narrator’s disgust breaking through. Together these choices make the fog oppressive and almost deliberate, preparing readers for a novel about a corrupt city.",
      why: [
        "It opens with an interpretation, not a technique.",
        "It zooms in on single words, such as ‘defiled’ and ‘creeping’, and explains their connotations.",
        "It shows how sentence structure copies the fog’s spread across the city.",
        "It builds to an overall effect that answers both parts of the question: powerful and unpleasant."
      ]
    },
    mistakes: [
      "Writing ‘this is effective’ or ‘this makes the reader want to read on’: say exactly what the reader sees, feels or suspects.",
      "Quoting a whole sentence: choose the two or three words doing the work and analyse those.",
      "Hunting for techniques first: start from the impression, then explain which words create it.",
      "Giving only the dictionary meaning: add the connotations the word brings in this context, and compare it with a plainer alternative."
    ],
    check: [
      {q: "What is connotation?", options: ["The dictionary meaning of a word", "The associations a word carries beyond its literal meaning", "A comparison using ‘like’ or ‘as’", "The number of syllables in a word"], answer: 1, why: "Connotations are the feelings and ideas a word brings with it, which is where most analysis happens."},
      {q: "‘The gate groaned in the wind.’ Which comment is strongest?", options: ["‘Groaned’ is personification.", "It is a good word choice.", "‘Groaned’ gives the gate a sound of pain or effort, making the place feel neglected and uneasy.", "This sentence is short."], answer: 2, why: "It explains the word’s associations and links them to the atmosphere of the place."},
      {q: "Why might Dickens choose ‘defiled’ rather than ‘dirty’ for the river?", options: ["‘Defiled’ suggests something pure has been spoiled, adding moral disgust", "The words mean exactly the same", "‘Defiled’ is the shorter word", "‘Defiled’ sounds more cheerful"], answer: 0, why: "‘Defiled’ carries ideas of corruption and sacrilege that ‘dirty’ does not."},
      {q: "Which quotation is best for word-level analysis?", options: ["A whole paragraph about the storm", "Three sentences about the river", "The title of the novel", "‘fog creeping into the cabooses’"], answer: 3, why: "A short quotation lets you focus on a precise word, here the verb ‘creeping’."},
      {q: "‘The crowd swallowed him.’ What is the main effect of ‘swallowed’?", options: ["The crowd is eating", "He disappears completely, as if consumed by something larger and alive", "The crowd is small", "He is hungry"], answer: 1, why: "The metaphor turns the crowd into a creature and makes his disappearance sudden and total."}
    ],
    poems: [
      {key: "volume-1/14", label: "Hunting Snake: the verbs ‘reeling’ and ‘quested’ (lines 4–6)"},
      {key: "volume-3/0", label: "Insects: ‘tiny loiterers’ and the velvet hedge-rose (lines 1–7)"},
      {key: "volume-1/5", label: "Lament: the cormorant’s ‘funeral silk’ (lines 4–6)"}
    ]
  },
  "literary-essay": {
    terms: [
      ["Argument", "Your overall answer to the question, which every paragraph should develop; examiners reward a clear, sustained line of thought."],
      ["Topic sentence", "The first sentence of a paragraph, stating the point it will prove in the words of the question."],
      ["Embedded quotation", "A short quotation woven into your own sentence, so evidence and explanation flow together."],
      ["Analysis", "Explaining how specific words, images or structures create meaning and effect, rather than what happens."],
      ["Personal response", "Your own considered view of the text, supported by evidence, such as finding a moment unsettling or ironic."],
      ["Alternative interpretation", "A second plausible reading of the same detail, introduced with ‘alternatively’ or ‘it could also suggest’, to show critical understanding."]
    ],
    model: {
      extract: "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.\nHowever little known the feelings or views of such a man may be on his first entering a neighbourhood, this truth is so well fixed in the minds of the surrounding families, that he is considered as the rightful property of some one or other of their daughters.",
      source: "Jane Austen, Pride and Prejudice (1813), Chapter 1",
      question: "How does Austen make the opening of the novel amusing?",
      weak: "Austen starts the novel by saying ‘It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.’ This means that rich men need wives. This is a very famous opening line. Then she says that families think he is their daughters’ property. This is funny and makes the reader want to read on.",
      strong: "Austen makes the opening amusing by announcing a grand ‘truth’ and then quietly showing that it is nothing of the kind. ‘Universally acknowledged’ sounds weighty and philosophical, yet the claim concerns marriage gossip, so the inflated language becomes mock-serious. The second sentence exposes the irony. The man’s own ‘feelings or views’ are ‘little known’, so the ‘truth’ really belongs to the ‘surrounding families’: they want him, not the other way round. Calling him ‘the rightful property’ of their daughters reverses expectations, since in Austen’s time it was wives who were treated almost as possessions. The humour comes from the gap between the narrator’s solemn tone and the greedy social reality it reveals, and readers are invited to share the narrator’s amused judgement.",
      why: [
        "The first sentence answers ‘how’ with a clear claim about irony.",
        "Quotations are short and embedded in the student’s own sentences.",
        "Each quotation is followed by analysis of specific words, not a paraphrase.",
        "Context is used in one clause to sharpen the point, not as a history lesson."
      ]
    },
    mistakes: [
      "Retelling the plot: every sentence should help prove your argument, so cut summary the examiner already knows.",
      "Copying long quotations: embed two to six words and analyse them.",
      "Opening each paragraph with a technique, such as ‘Austen uses irony’: open with an idea that answers the question.",
      "Ending paragraphs with ‘this makes the reader want to read on’: end by linking back to the key word in the question."
    ],
    check: [
      {q: "Which is the best topic sentence for ‘How does Austen make the opening amusing?’", options: ["Austen uses lots of techniques in the opening.", "Pride and Prejudice was published in 1813.", "Austen creates humour by dressing up local gossip as a solemn universal truth.", "The first line is about a man with a fortune."], answer: 2, why: "It answers the question with an arguable idea that the paragraph can then prove."},
      {q: "What is an embedded quotation?", options: ["A short quotation woven into your own sentence", "A quotation of more than five lines", "A quotation from a critic", "A quotation placed in its own paragraph"], answer: 0, why: "Embedding keeps quotations short and makes your analysis flow."},
      {q: "Which sentence shows personal response best?", options: ["I really liked this book.", "In my opinion the writer is good.", "I think this part is interesting.", "The mock-serious tone invites us to laugh at the families, though it is unsettling how openly a person is treated as property."], answer: 3, why: "Personal response is a supported judgement about the text, not a statement of liking."},
      {q: "What should usually come straight after a quotation?", options: ["Another quotation", "Analysis of how specific words create meaning", "A summary of the next chapter", "Facts about the writer’s life"], answer: 1, why: "Evidence only earns marks when you explain how it supports your point."},
      {q: "What should the last sentence of an analytical paragraph usually do?", options: ["Introduce a new quotation", "Retell the plot", "Link the analysis back to the question", "Apologise for the length"], answer: 2, why: "Linking back keeps the argument focused on the task and shows control."}
    ],
    poems: [
      {key: "volume-3/12", label: "from My Heart and I: argue about weariness through the varied refrain (lines 1, 8, 15 and 21)"},
      {key: "volume-3/10", label: "To the Ladies: how description becomes a warning at line 21"}
    ]
  },
  "poetry-drama": {
    terms: [
      ["Blank verse", "Unrhymed iambic pentameter; in Shakespeare it is the usual form for noble or serious speech."],
      ["Iambic pentameter", "A line of ten syllables in five unstressed-stressed pairs; changes to the pattern can signal strain or emphasis."],
      ["Rhyming couplet", "Two rhyming lines in a row; in drama they can make speech sound neat, proverbial, artificial or final."],
      ["Soliloquy", "A speech made by a character alone on stage, revealing private thoughts to the audience."],
      ["Aside", "A brief remark to the audience or to oneself that other characters on stage do not hear."],
      ["Prose in drama", "Speech without metre; Shakespeare often gives it to comic or ordinary characters, such as Bottom and the mechanicals."]
    ],
    model: {
      extract: "But what of that? Demetrius thinks not so;\nHe will not know what all but he do know.\nAnd as he errs, doting on Hermia’s eyes,\nSo I, admiring of his qualities.\nThings base and vile, holding no quantity,\nLove can transpose to form and dignity.\nLove looks not with the eyes, but with the mind;\nAnd therefore is wing’d Cupid painted blind.",
      source: "William Shakespeare, A Midsummer Night’s Dream, Act 1 Scene 1 (Helena, alone on stage)",
      question: "How does Shakespeare use Helena’s soliloquy to show her feelings about love?",
      weak: "Helena is sad because Demetrius loves Hermia and not her. She says ‘Love looks not with the eyes, but with the mind’, which means love is blind. Shakespeare uses rhyming couplets and iambic pentameter. This is a soliloquy, so the audience knows what she is thinking. It shows she is jealous of Hermia.",
      strong: "Shakespeare gives Helena a soliloquy in rhyming couplets, so her pain sounds both sincere and slightly too neat, which suits a comedy that teases its lovers. Alone on stage, she tells the audience what she cannot say to Demetrius. The line ‘He will not know what all but he do know’ circles back on ‘know’, showing her frustration that he alone is blind to her worth. She then turns personal hurt into a general rule: ‘Love looks not with the eyes, but with the mind’. The caesura splits the line between ‘eyes’ and ‘mind’, and the rhyme with ‘blind’ clicks shut like a proverb. The audience sympathises, yet blind Cupid also foreshadows the forest, where love will be decided by magic juice squeezed on sleeping eyes.",
      why: [
        "It connects the verse form (couplets) to tone instead of only naming it.",
        "It explains what the soliloquy lets the audience know.",
        "It analyses one line closely, including the caesura and rhyme.",
        "It links the moment to the wider play, showing critical understanding."
      ]
    },
    mistakes: [
      "Reading a play like a novel: it is performed, so comment on what an audience sees and hears.",
      "Naming iambic pentameter without a purpose: point out where the rhythm breaks or a rhyme clicks shut and explain why it matters there.",
      "Ignoring who is on stage: the same words mean something different in a soliloquy and in a speech to a rival.",
      "Reading a poem line by line and ignoring its sentences: follow the punctuation to see where an idea really ends."
    ],
    check: [
      {q: "What is a soliloquy?", options: ["A speech made alone on stage that reveals thoughts to the audience", "A conversation between two characters", "A quick remark while others are on stage", "A stage direction"], answer: 0, why: "A soliloquy gives the audience direct access to a character’s private thoughts."},
      {q: "How does an aside differ from a soliloquy?", options: ["There is no difference", "An aside is always in prose", "An aside is a brief remark others on stage do not hear; a soliloquy is spoken alone", "A soliloquy is spoken to another character"], answer: 2, why: "Both share thoughts with the audience, but an aside happens while other characters are present."},
      {q: "The lovers in A Midsummer Night’s Dream often speak in rhyming couplets. What effect can this have?", options: ["It makes them sound like servants", "It can make their passion sound neat, artificial and comic", "It proves they are lying", "It has no effect"], answer: 1, why: "The tidy rhymes can undercut how seriously the lovers take themselves."},
      {q: "A poem reads ‘I held my breath / and waited’. Why does the line break matter?", options: ["The poet ran out of space", "Line breaks always show sadness", "It changes the rhyme scheme", "It leaves the reader suspended, imitating the held breath"], answer: 3, why: "The enjambment creates a pause that mirrors the action in the words."},
      {q: "A character says ‘Please stay’ while turning away. Which comment reads it as drama?", options: ["‘Please’ is a polite word", "The audience sees the body contradict the words, suggesting pride or fear of rejection", "The character is tired", "This line is in iambic pentameter"], answer: 1, why: "It considers what the audience sees as well as hears, which is central to drama."}
    ],
    poems: [
      {key: "volume-1/2", label: "The Chimney-Sweeper: two voices, like a short scene (lines 1–4)"},
      {key: "volume-1/8", label: "Storyteller: a performance in words, built on the image of spinning (lines 15–20)"}
    ]
  },
  "essay-structure": {
    terms: [
      ["Thesis", "A one-sentence answer to the question that your whole essay sets out to prove."],
      ["Introduction", "Two or three sentences that answer the question and signal the route your argument will take."],
      ["Line of argument", "The thread connecting your paragraphs, so each one develops, tests or complicates the thesis."],
      ["Topic sentence", "The opening of a paragraph that states its point and links it to the question."],
      ["Discourse markers", "Linking words such as ‘however’, ‘moreover’ and ‘by the end’ that show how ideas relate."],
      ["Conclusion", "A short ending that states what your analysis has shown more precisely than the introduction did."]
    ],
    model: {
      extract: "Wife and Servant are the same,\nBut only differ in the Name:\nFor when that fatal Knot is ty’d,\nWhich nothing, nothing can divide:\nWhen she the word obey has said,\nAnd Man by Law supreme has made,\nThen all that’s kind is laid aside,\nAnd nothing left but State and Pride:",
      source: "Lady Mary Chudleigh, To the Ladies (1703), lines 1–8",
      question: "How does Chudleigh strongly criticise marriage in To the Ladies? (The model is an opening paragraph.)",
      weak: "In this essay I am going to write about how Chudleigh criticises marriage. The poem is called To the Ladies and was written a long time ago. It is about marriage. Chudleigh uses lots of techniques such as metaphor, repetition and rhyme. First I will talk about metaphor, then repetition, then rhyme. In conclusion, she criticises marriage strongly.",
      strong: "Chudleigh criticises marriage by presenting it as a legal trap that turns a wife into a servant, and the poem moves from shocking statement, to explanation, to direct warning. The first line makes the accusation without softening it: ‘Wife and Servant are the same’. The flat, declarative tone and neat couplet make it sound like a proven fact rather than an opinion. She then explains how the trap closes. The ‘fatal Knot’ turns the wedding into something deadly, and the repetition in ‘nothing, nothing can divide’ stresses that there is no escape, at a time when divorce was almost impossible. By the time ‘all that’s kind is laid aside’, the poem has prepared us for its final advice to women to avoid marriage altogether.",
      why: [
        "The opening sentence gives a thesis and a route through the poem at once.",
        "The steps (statement, explanation, warning) follow the poem’s movement, so the structure is an argument, not a list of techniques.",
        "Context is one short clause that sharpens the point.",
        "The final sentence points forward, linking naturally to the next paragraph."
      ]
    },
    mistakes: [
      "Announcing what you will do (‘In this essay I will…’): open with your answer to the question.",
      "Organising paragraphs by technique, one on metaphor and one on rhyme: organise by idea or by stages of the text.",
      "Writing a long introduction: two or three sentences that answer the question are enough in an exam.",
      "Repeating the introduction as the conclusion: say what your analysis has shown more precisely, or end on the text’s final effect."
    ],
    check: [
      {q: "Which is the strongest thesis for ‘How does the poet present marriage?’", options: ["The poet presents marriage in lots of ways.", "Marriage is presented through metaphor, simile and rhyme.", "Marriage is presented as a trap that begins with a promise and ends in silence.", "This poem is about marriage."], answer: 2, why: "It is an arguable answer with a direction, so it gives the essay something to prove."},
      {q: "What is usually the best way to organise body paragraphs?", options: ["By idea or stage of the argument", "One technique per paragraph", "In alphabetical order of quotations", "By length of quotation"], answer: 0, why: "Idea-led paragraphs build an argument; technique-led ones become a list."},
      {q: "What should a topic sentence do?", options: ["Give a quotation and nothing else", "State the paragraph’s point in relation to the question", "Summarise the plot so far", "Name the poet’s birthplace"], answer: 1, why: "A clear topic sentence keeps each paragraph tied to the task."},
      {q: "In a timed exam essay, how long should the introduction be?", options: ["A full page", "One word", "There should be no introduction", "Two or three sentences that answer the question"], answer: 3, why: "A short, direct introduction saves time for analysis, which is where marks are earned."},
      {q: "Which conclusion is best?", options: ["In conclusion, the poet uses many techniques.", "The closing advice turns the poem’s bitterness into self-respect: women must value themselves before anyone else will.", "That is the end of my essay.", "In conclusion, I have shown that marriage is criticised."], answer: 1, why: "It sharpens the argument by showing what the ending adds, instead of repeating the thesis."}
    ],
    poems: [
      {key: "volume-3/10", label: "To the Ladies: description in lines 1–20, then the turn to advice at line 21"},
      {key: "volume-1/10", label: "A Married State: an argument in three stages, ending in direct advice (lines 13–16)"}
    ]
  },
  "inference": {
    terms: [
      ["Explicit meaning", "What the text states directly, such as an action, an object or a line of speech."],
      ["Implicit meaning", "What the text suggests without saying, which the reader works out from clues."],
      ["Inference", "A reasoned conclusion drawn from evidence in the text, going one step beyond what is stated."],
      ["Subtext", "Feelings or ideas beneath what characters say or do, often the opposite of the surface."],
      ["Tentative language", "Words such as ‘suggests’, ‘perhaps’ and ‘could imply’ that show a reading is supported but not certain."],
      ["Telling detail", "A small, concrete detail, such as one fork instead of two, chosen to reveal something larger."]
    ],
    model: {
      extract: "Gran had laid two places at the table, as she did every Sunday. She ate slowly, listening to the clock. When the pudding was finished she covered the second plate with a clean cloth and set it in the oven, low, the way he had liked it. Then she washed one fork, one knife, one spoon.",
      source: "Short extract written for this lesson",
      question: "What do you infer about Gran’s feelings, and how does the writer suggest them?",
      weak: "Gran is having Sunday lunch. She sets two places but eats on her own. She puts the second plate in the oven to keep it warm. Then she washes up one fork, one knife and one spoon. This shows that she is lonely. The writer uses repetition to show this. The reader feels sad for her.",
      strong: "The writer suggests that Gran is grieving but cannot yet accept her loss. She lays ‘two places’ as she does ‘every Sunday’, so a habit carries on in a life that has changed. The key clue is ‘the way he had liked it’: the past perfect implies that ‘he’, perhaps her husband, is no longer there to like anything. Keeping his food warm becomes an act of love with nowhere to go. The final sentence is the most painful. The repeated ‘one fork, one knife, one spoon’ makes the single number impossible to ignore, quietly revealing what Gran will not say. Because the writer never names death, the reader has to work it out, which makes her loneliness feel private and more moving.",
      why: [
        "It separates what is stated (two places, one fork) from what is implied (loss).",
        "It tests the inference against more than one clue before committing to it.",
        "It uses tentative language (‘perhaps’) where the text leaves room.",
        "It explains why the writer implies rather than states, which answers ‘how’."
      ]
    },
    mistakes: [
      "Retelling what happens and calling it inference: go one step beyond the text and say what it implies.",
      "Building a reading on one detail: test the inference against a second clue before you commit.",
      "Stating guesses as facts: use ‘suggests’, ‘perhaps’ or ‘could imply’ when the text leaves things open.",
      "Forgetting the writer: explain why the clue is shown rather than told, and what that does for the reader."
    ],
    check: [
      {q: "‘Noah checked the clock for the third time.’ Which statement is an inference?", options: ["Noah looked at the clock", "There is a clock in the room", "Noah may be anxious or impatient", "It is three o’clock"], answer: 2, why: "The first two restate the text and the last misreads it. The inference goes beyond what is stated."},
      {q: "What is the difference between explicit and implicit meaning?", options: ["Explicit is stated directly; implicit is suggested", "Explicit is in poetry; implicit is in prose", "They mean the same thing", "Implicit means the writer made a mistake"], answer: 0, why: "Explicit meaning is on the surface. Implicit meaning has to be inferred from clues."},
      {q: "Which phrase best introduces a reading the text does not settle?", options: ["This proves that…", "This might suggest that…", "It is obvious that…", "Everyone knows that…"], answer: 1, why: "Tentative phrasing shows careful judgement when more than one reading is possible."},
      {q: "A character hides a medal before a friend arrives. What should you do next?", options: ["Decide at once that she is ashamed", "Ignore it as a minor detail", "Assume the medal is stolen", "Look for another clue to test what the hiding suggests"], answer: 3, why: "A second clue, such as how she treats the friend, helps you choose between possible readings."},
      {q: "Why might a writer imply grief instead of stating it?", options: ["To fill space", "So the reader works it out, making the feeling more private and powerful", "Because grief cannot be written about", "To confuse the reader on purpose"], answer: 1, why: "Implication involves the reader and can make emotion feel truer than a direct statement."}
    ],
    poems: [
      {key: "volume-1/7", label: "Follower: what the ending implies about father and son (lines 21–24)"},
      {key: "volume-3/13", label: "The Widower in the Country: grief implied through everyday routine"}
    ]
  },
  "unseen-shifts": {
    terms: [
      ["Shift", "A point where a text changes direction in mood, imagery, voice, time or pace."],
      ["Tone", "The attitude a text conveys, such as bitter, playful or tender; shifts often show up as a change in tone."],
      ["Signal words", "Words such as ‘But’, ‘Yet’, ‘Then’ or ‘At once’ that often mark a turn."],
      ["Contrast", "Setting two opposites side by side, such as noise and silence, so that each sharpens the other."],
      ["Pace", "The speed at which a text reads; long flowing sentences followed by a short one can create a sudden jolt."],
      ["Ambivalence", "Mixed or uncertain feelings; many shifts complicate a mood rather than simply reversing it."]
    ],
    model: {
      extract: "At once a voice arose among\nThe bleak twigs overhead\nIn a full-hearted evensong\nOf joy illimited;\nAn aged thrush, frail, gaunt, and small,\nIn blast-beruffled plume,\nHad chosen thus to fling his soul\nUpon the growing gloom.",
      source: "Thomas Hardy, The Darkling Thrush (1900), stanza 3",
      question: "The first two stanzas describe a bleak, lifeless winter landscape. How does Hardy change the mood in this stanza?",
      weak: "In this stanza a thrush starts singing. Before this the poem was sad and about winter, but now it is happy. The thrush is old and small. Hardy uses alliteration in ‘growing gloom’. This shows that there is hope. The poem changes from sad to happy, which is effective because it surprises the reader.",
      strong: "Hardy shifts suddenly from a dead landscape to unexpected song, but he keeps the darkness close enough that the hope feels fragile. ‘At once’ signals the change abruptly, and the ‘full-hearted evensong / Of joy illimited’ uses religious, boundless language after stanzas of bleakness. Yet the singer is ‘aged’, ‘frail, gaunt, and small’: the list of adjectives makes him as worn out as the winter around him. The verb ‘fling’ is the most energetic word in the stanza, suggesting a reckless, generous act, as if the bird throws his whole self against the dark. The stanza ends on ‘the growing gloom’, where the soft alliteration lets the darkness return. The shift therefore does not cancel despair; it sets one small voice against it, which is more moving than simple happiness.",
      why: [
        "It names the shift and qualifies it: hope, but fragile.",
        "It quotes from both sides of the change, the song and the ‘gloom’.",
        "It notices the signal phrase (‘At once’) and how the stanza ends.",
        "It explains why the shift matters for the poem’s overall meaning."
      ]
    },
    mistakes: [
      "Calling every shift ‘sad to happy’: describe the tones precisely, such as from desolate to defiant or from playful to uneasy.",
      "Quoting only after the shift: use evidence from both sides so the contrast is clear.",
      "Leaving the shift until the end of your answer: in an unseen it usually belongs in your opening, because it shapes your whole reading.",
      "Ignoring the final lines: check whether the ending completes the shift or pulls back from it."
    ],
    check: [
      {q: "Which word most often signals a shift?", options: ["‘And’", "‘The’", "‘Very’", "‘Yet’ or ‘But’"], answer: 3, why: "Contrasting conjunctions often mark the point where a text turns."},
      {q: "Long descriptive sentences are followed by ‘Then the latch lifted.’ What changes?", options: ["The pace tightens and attention narrows to one tense moment", "Nothing changes", "The mood becomes more relaxed", "The setting moves abroad"], answer: 0, why: "The short sentence breaks the rhythm and creates suspense about who is entering."},
      {q: "Why should you quote from both sides of a shift?", options: ["To use more quotations", "Because examiners count quotations", "To show the contrast that makes the shift meaningful", "It is not necessary"], answer: 2, why: "A shift only means something in relation to what came before it."},
      {q: "In The Darkling Thrush, why does it matter that the thrush is ‘aged’ and ‘frail’?", options: ["It shows the bird is about to die", "It makes its song of joy more surprising and fragile", "It makes the bird a symbol of summer", "It shows the speaker dislikes birds"], answer: 1, why: "A worn-out bird singing joyfully makes the hope feel unexpected and hard-won."},
      {q: "Which is the best opening sentence for an unseen poetry answer?", options: ["This poem has five stanzas.", "The poem is written by a poet.", "I am going to analyse this poem.", "The poem moves from a busy market to a single silent stall, turning celebration into a sense of absence."], answer: 3, why: "It gives an overview of the poem’s movement and an interpretation straight away."}
    ],
    poems: [
      {key: "volume-3/6", label: "from The Prelude: from loud joy to ‘an alien sound’ (lines 17–22)"},
      {key: "volume-3/0", label: "Insects: the turn into fantasy at ‘One almost fancies’ (line 19)"}
    ]
  },
  "stagecraft": {
    terms: [
      ["Stage direction", "An instruction in the script about entrances, exits, movement, sound or setting; Shakespeare gives few, so many are implied by the dialogue."],
      ["Entrance and exit", "When characters come on or leave; timing can interrupt a scene, change who is listening or create surprise."],
      ["Blocking", "Where actors stand and move on stage; distance and position can show power, closeness or conflict."],
      ["Prop", "An object used on stage, such as a letter or the love-juice flower, that the audience can follow."],
      ["Overhearing", "A character listening unseen; the audience shares the listener’s secret position, which creates tension or comedy."],
      ["Stage picture", "What the audience sees at a given moment: who is present, where they are and what they are doing."]
    ],
    model: {
      extract: "OBERON: But who comes here? I am invisible;\nAnd I will overhear their conference.\n[Enter DEMETRIUS, HELENA following him]\nDEMETRIUS: I love thee not, therefore pursue me not.\nWhere is Lysander and fair Hermia?",
      source: "William Shakespeare, A Midsummer Night’s Dream, Act 2 Scene 1",
      question: "How does Shakespeare use staging to make this moment interesting for an audience?",
      weak: "Oberon says he is invisible and will listen to Demetrius and Helena. Demetrius tells Helena that he does not love her and asks where Lysander and Hermia are. There is a stage direction. Shakespeare uses this to create tension. The audience will be interested because they want to know what happens next between Demetrius and Helena.",
      strong: "Shakespeare creates a layered stage picture in which the audience watches someone watching. Oberon’s ‘I am invisible’ is a theatrical agreement: he stays in full view, but the lovers behave as if he is not there, so we share his secret position. The direction ‘HELENA following him’ shows their relationship before a word is spoken: Demetrius walks ahead, refusing to face her, while she trails behind. His blunt line ‘I love thee not, therefore pursue me not’ uses the repeated ‘not’ to push her away, yet the movement continues as she follows. Because the audience knows Oberon is listening and has just sent Puck for the love-flower, the cruelty also becomes suspense: we expect magic to intervene, so the scene is painful and comic at once.",
      why: [
        "It imagines the stage picture: who is visible and who follows whom.",
        "It treats the stage direction as evidence, not decoration.",
        "It explains the effect on an audience who know more than the lovers do.",
        "It shows how movement and dialogue pull against each other."
      ]
    },
    mistakes: [
      "Skipping stage directions: they show movement, positions and props that shape the meaning of the lines.",
      "Writing about ‘the reader’ throughout: a play is watched, so think about what the audience sees across the whole stage.",
      "Forgetting silent characters: someone listening or reacting on stage changes how a line lands.",
      "Claiming there is only one way to stage a moment: explain how a particular delivery or movement supports your interpretation."
    ],
    check: [
      {q: "What is a stage direction?", options: ["A line of dialogue", "An instruction about movement, entrances, sound or setting", "A speech made alone", "The title of a scene"], answer: 1, why: "Stage directions tell actors and directors what happens physically on stage."},
      {q: "Oberon says ‘I am invisible’ but stays on stage. What is the effect?", options: ["The audience forgets him", "He leaves the scene", "The audience watches the lovers aware of his secret presence", "The lovers can see him"], answer: 2, why: "His visible presence reminds the audience that the lovers are being watched and may be manipulated."},
      {q: "‘Enter DEMETRIUS, HELENA following him.’ What does the movement suggest?", options: ["Helena pursues a man who keeps walking away from her", "They are equals", "Demetrius is chasing Helena", "They are lost together"], answer: 0, why: "The physical pursuit shows the one-sided relationship before either speaks."},
      {q: "A character says ‘Take it’ while pulling a letter back. What is the best reading?", options: ["The character is generous", "The letter is unimportant", "The audience cannot see the letter", "The gesture contradicts the words, suggesting reluctance or a wish to keep control"], answer: 3, why: "When action and words clash, the audience senses the feeling beneath the line."},
      {q: "Why is a prop such as the love-juice flower useful on stage?", options: ["It fills empty space", "It gives the audience something visible to track, so they see exactly when magic is used", "It replaces the need for dialogue", "It shows the time of day"], answer: 1, why: "A visible prop lets the audience follow the plot device and anticipate its effects."}
    ],
    poems: [
      {key: "volume-1/8", label: "Storyteller: picture the storyteller at work, as if staging the scene (lines 1–8)"},
      {key: "volume-2-part-3/3", label: "At the Bus Station: imperatives that direct the reader like stage directions (lines 1–5)"}
    ]
  },
  "dramatic-irony": {
    terms: [
      ["Dramatic irony", "When the audience knows something a character does not, so the character’s words or actions carry an extra meaning."],
      ["Situational irony", "When the outcome is the opposite of what was expected or intended."],
      ["Verbal irony", "When a character says the opposite of what they mean; sarcasm is a harsh form of it."],
      ["Comic irony", "Dramatic irony used for laughter, as when a character confidently misreads a situation the audience understands."],
      ["Tension", "The audience’s anxious anticipation of what will happen, often increased by knowing more than the characters."],
      ["Foreshadowing", "A hint of later events; once the audience recognises it, later lines can become ironic."]
    ],
    model: {
      extract: "Content with Hermia? No, I do repent\nThe tedious minutes I with her have spent.\nNot Hermia, but Helena I love.\nWho will not change a raven for a dove?\nThe will of man is by his reason sway’d,\nAnd reason says you are the worthier maid.",
      source: "William Shakespeare, A Midsummer Night’s Dream, Act 2 Scene 2 (Lysander, just woken)",
      question: "How does Shakespeare use dramatic irony to make this moment comic?",
      weak: "Lysander wakes up and falls in love with Helena because Puck put the love potion on his eyes. He says ‘Not Hermia, but Helena I love’. This is dramatic irony because the audience knows about the potion. It is funny. Lysander says Hermia is a raven and Helena is a dove. This makes the audience laugh.",
      strong: "Shakespeare makes Lysander’s speech comic because the audience knows exactly why he has changed his mind, while he believes he is being perfectly sensible. We have just watched Puck squeeze the love-juice onto the wrong Athenian, so Lysander’s claim that ‘The will of man is by his reason sway’d’ is absurd: his ‘reason’ is a flower’s juice. The more logical he sounds, the funnier he becomes, and the neat rhyming couplets make his new passion sound rehearsed and certain. Calling Hermia a ‘raven’ beside Helena’s ‘dove’ is also cruel, since he has just run away with Hermia to marry her. The gap in knowledge lets the audience laugh at his confidence while dreading what Hermia will find when she wakes, so the irony creates both comedy and suspense.",
      why: [
        "It defines the irony through this moment: what the audience knows against what Lysander believes.",
        "It picks out the word ‘reason’, which means something different to the audience.",
        "It explains a second effect, cruelty and suspense, as well as comedy.",
        "It uses the earlier action on stage as evidence of what the audience knows."
      ]
    },
    mistakes: [
      "Confusing dramatic irony with sarcasm: dramatic irony is about the audience knowing more than a character, not about saying the opposite of what you mean.",
      "Just writing ‘this is dramatic irony’: state exactly what the audience knows and which word changes meaning because of it.",
      "Assuming it always creates tension: it can create comedy, suspense, pity or dread, depending on what is at stake.",
      "Forgetting where the audience learned the secret: point to the earlier scene or action that gives them the knowledge."
    ],
    check: [
      {q: "What is dramatic irony?", options: ["When a character is sarcastic", "When the audience knows something a character does not", "When the ending is a surprise", "When two characters argue"], answer: 1, why: "It depends on a gap in knowledge between audience and character."},
      {q: "Lysander says his love is guided by ‘reason’. Why is this ironic?", options: ["The audience knows the love-juice, not reason, changed his feelings", "Lysander is a very reasonable man", "Helena has tricked him", "He is joking"], answer: 0, why: "The audience saw Puck use the flower, so his confident claim exposes his ignorance."},
      {q: "In Act 3 Scene 1, Bottom says his friends want ‘to make an ass of me’. Why does the audience laugh?", options: ["He is being modest", "He is speaking in verse", "His friends have gone home", "He has an ass’s head that he cannot see"], answer: 3, why: "He means it as an idiom, but the audience can see it is literally true."},
      {q: "An audience knows a letter is forged, but a character trusts it. What is the main effect?", options: ["Relief", "Boredom", "Tension as the audience anticipates the consequences", "Confusion about the plot"], answer: 2, why: "Knowing what the character does not, the audience waits anxiously for the trust to be betrayed."},
      {q: "Which sentence best analyses dramatic irony?", options: ["This is dramatic irony, which is effective.", "The audience knows Puck anointed the wrong man, so Lysander’s confident ‘reason’ becomes laughable.", "Lysander now loves Helena.", "Shakespeare uses dramatic irony to create an effect."], answer: 1, why: "It states what the audience knows, names the key word and explains the effect."}
    ],
    poems: [
      {key: "volume-1/2", label: "The Chimney-Sweeper: the parents ‘think they have done me no injury’ (line 10)"},
      {key: "volume-1/6", label: "The Cockroach: irony and the twist in the last line (lines 10–14)"}
    ]
  }
};
