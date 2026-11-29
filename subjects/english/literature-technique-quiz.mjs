// Each line is original. The accompanying prompt identifies the feature to inspect.
const techniques = [
  ['Simile', 'An explicit comparison using words such as “like” or “as”.', ['Metaphor','Personification'], [
    ['The moon hung like a lantern above the lane.', 'What technique compares the moon to a lantern?', '“Like” explicitly connects the moon and the lantern.'],
    ['The path was as narrow as a ribbon.', 'What technique links the path to a ribbon?', 'The “as … as” construction makes the comparison explicit.'],
  ]],
  ['Metaphor', 'A comparison that presents one thing as another.', ['Simile','Hyperbole'], [
    ['The classroom was a furnace by noon.', 'What technique presents the classroom as a furnace?', 'The sentence describes the classroom directly as a furnace, transferring the idea of intense heat.'],
    ['His apology was a bandage over a wound.', 'What technique presents the apology as a bandage?', 'The apology takes on the qualities of a bandage through direct comparison.'],
  ]],
  ['Personification', 'Attributing a human quality or action to something non-human.', ['Simile','Onomatopoeia'], [
    ['The gate complained when she pushed it open.', 'What technique gives the gate a human response?', 'Complaining is human behaviour applied to a gate.'],
    ['The staircase remembered every footstep.', 'What technique gives the staircase a human ability?', 'Remembering gives the staircase a human faculty.'],
  ]],
  ['Hyperbole', 'Deliberate exaggeration for emphasis or effect.', ['Understatement','Euphemism'], [
    ['I have asked you a million times to close that door.', 'What technique is used in “a million times”?', 'The number exaggerates the frequency to express frustration.'],
    ['That suitcase weighed a thousand tonnes.', 'What makes the stated weight deliberately implausible?', 'The weight is exaggerated to emphasise how heavy the suitcase felt.'],
  ]],
  ['Understatement', 'Deliberately presenting something as less serious or intense than it is.', ['Hyperbole','Euphemism'], [
    ['After the roof collapsed, the owner called it “a bit of a setback”.', 'How does “a bit of a setback” play down the scale of the event?', 'The mild description minimises the severity of a collapsed roof.'],
    ['With both tyres punctured and no spare, she said the trip might be “slightly delayed”.', 'What technique downplays the extent of the delay?', '“Slightly” makes a serious delay sound minor.'],
  ]],
  ['Euphemism', 'Replacing a blunt or uncomfortable expression with a less direct one.', ['Hyperbole','Antithesis'], [
    ['The company said it was “letting staff go”.', 'What technique softens the fact that employees are being dismissed?', '“Letting staff go” avoids the more direct wording “dismissing staff”.'],
    ['He told the child that her old dog had “passed away”.', 'What technique makes the reference to death less direct?', '“Passed away” substitutes gentler wording for “died”.'],
  ]],
  ['Alliteration', 'The repetition of an initial consonant sound in nearby words.', ['Assonance','End rhyme'], [
    ['Bold bakers brought baskets before dawn.', 'Which technique links the initial sounds of “bold”, “bakers”, “brought” and “baskets”?', 'The initial /b/ sound repeats in nearby words.'],
    ['Greta grabbed the grey gloves.', 'What technique links the opening consonant sounds?', 'The initial /g/ sound recurs in “Greta”, “grabbed”, “grey” and “gloves”.'],
  ]],
  ['Assonance', 'The repetition of vowel sounds in nearby words.', ['Alliteration','Consonance'], [
    ['The pale sail trailed behind the boat.', 'Which term describes the repeated vowel sound in “pale”, “sail” and “trailed”?', 'Each contains the same stressed vowel sound, even though the word endings differ.'],
    ['Go slow over the road.', 'Which technique links the long vowel sounds in “go”, “slow” and “road”?', 'The shared vowel sound is an example of assonance.'],
  ]],
  ['Consonance', 'The repetition of consonant sounds, including within or at the ends of words.', ['Assonance','End rhyme'], [
    ['Pack the thick book.', 'Which term describes the repeated final /k/ sound here?', 'The final consonant repeats across different vowel sounds.'],
    ['The small bell fell still.', 'Which term describes the /l/ heard at the ends of “small”, “bell” and “still”?', 'The words share a consonant sound while their vowels differ.'],
  ]],
  ['Sibilance', 'The repetition of hissing consonant sounds such as /s/ or /sh/.', ['Assonance','Onomatopoeia'], [
    ['Soft mist settles across the grass.', 'Which specific technique describes the repeated /s/ sound?', 'The repeated /s/ creates the hissing quality called sibilance.'],
    ['The sheep shifted across the shallow slope.', 'Which technique is created by the repeated /sh/ and /s/ sounds?', 'Both consonant sounds contribute a sustained hissing quality.'],
  ]],
  ['Onomatopoeia', 'The use of a word that imitates a sound.', ['Personification','Assonance'], [
    ['The twig snapped and the leaves rustled.', 'Which technique is used by sound-imitating words such as “snapped” and “rustled”?', 'The words echo the noises they describe.'],
    ['The clock ticked above the doorway.', 'Which technique makes the word “ticked” resemble the sound it names?', 'The hard, brief sound of “tick” imitates a clock’s noise.'],
  ]],
  ['End rhyme', 'Matching sounds at the ends of lines, beginning with the stressed vowel.', ['Enjambment','Assonance'], [
    ['We missed the final train\nAnd waited in the rain.', 'Which technique is created by “train” and “rain” at the line ends?', 'The matching sounds occur at the ends of the two lines.'],
    ['The hall grew still at night;\nOne window kept its light.', 'What technique links the endings “night” and “light”?', 'Their sounds match from the stressed vowel to the end of the word, at both line endings.'],
  ]],
  ['Enjambment', 'A phrase or sentence continuing past a line break without a syntactic pause.', ['Caesura','End-stopping'], [
    ['She carried the cup\nacross the silent room.', 'Which technique carries the first line directly into the next?', 'The phrase continues across the line break without a syntactic stop.'],
    ['He reached for the key\nthat hung beside the clock.', 'What technique keeps the meaning running across the break after “key”?', 'The relative clause continues the sentence into the next line.'],
  ]],
  ['Caesura', 'A marked pause within a line of verse.', ['Enjambment','End-stopping'], [
    ['I heard the step — then nothing moved.', 'What is the marked pause within this line of verse called?', 'The dash creates a distinct pause inside the line.'],
    ['No one replied. The candle flickered.', 'In this single line of verse, what does the pause after “replied” illustrate?', 'A full stop separates two units of sense within a single line.'],
  ]],
  ['End-stopping', 'Ending a line of verse where a clause or sentence comes to a natural stop.', ['Enjambment','Caesura'], [
    ['The kettle sang.\nShe turned it off.', 'What technique closes each line at the same point as its sentence?', 'Each line ends at a full syntactic stop.'],
    ['Leave the window open.\nI want to hear the rain.', 'What is the structural treatment of the first line’s ending?', 'The instruction is complete at the line break.'],
  ]],
  ['Anaphora', 'Repetition of a word or phrase at the start of successive clauses or lines.', ['Epistrophe','End rhyme'], [
    ['We counted the boxes. We counted the chairs. We counted the hours.', 'What is the repetition of “We counted” at the start of successive clauses called?', 'The repeated phrase occupies the opening position each time.'],
    ['Here is the map. Here is the key. Here is the note.', 'What technique repeats “Here is” at the start of each sentence?', 'The repeated opening is anaphora.'],
  ]],
  ['Epistrophe', 'Repetition of a word or phrase at the end of successive clauses or lines.', ['Anaphora','Caesura'], [
    ['They planned for rain, waited for rain, and finally left in the rain.', 'What is the repeated use of “rain” at the ends of successive clauses called?', 'The repetition occurs in the closing position.'],
    ['She waited by the door, slept by the door, woke by the door.', 'Which technique repeats the same phrase at the end of each clause?', 'The recurrence of “by the door” in final position is epistrophe.'],
  ]],
  ['Antithesis', 'The placement of contrasting ideas in balanced or parallel wording.', ['Anaphora','Oxymoron'], [
    ['In public he promised change; in private he resisted it.', 'What technique puts opposed attitudes into parallel clauses?', 'The matched clauses set public and private behaviour against each other.'],
    ['To her, the room meant safety; to him, it meant confinement.', 'What technique sets up the balanced opposition between safety and confinement?', 'The same sentence pattern is used to place two opposing judgments side by side.'],
  ]],
  ['Oxymoron', 'A compact expression that puts apparently contradictory words together.', ['Simile','Euphemism'], [
    ['A deafening silence filled the room.', 'What technique combines “deafening” and “silence”?', 'The two adjacent words carry apparently contradictory ideas.'],
    ['She held on to the bittersweet memory.', 'What technique combines apparently conflicting qualities in “bittersweet”?', 'Bitterness and sweetness are joined in a single expression.'],
  ]],
  ['Paradox', 'An apparently contradictory statement that may express a truth on reflection.', ['Oxymoron','Hyperbole'], [
    ['Only by admitting she was lost could she find her way.', 'What technique uses a whole statement that seems contradictory at first?', 'Admitting the problem lets her solve it, resolving the seeming contradiction.'],
    ['The more he learned, the less certain he became.', 'What technique makes apparent contradiction suggest an insight?', 'Learning exposes new uncertainties, so the seemingly incompatible claims can both be true.'],
  ]],
  ['Rhetorical question', 'A question posed for effect or reflection rather than to get an answer.', ['Anaphora','Understatement'], [
    ['At the rally she asked, “Who would choose dirty water for their children?” and continued her speech.', 'What is the function of the question when it expects no spoken answer?', 'It invites agreement and reinforces the speaker’s point.'],
    ['“Is that the best we can do?” he asked the empty room.', 'What technique uses an unanswered question to express dissatisfaction?', 'There is no respondent. The question communicates the speaker’s judgment.'],
  ]],
  ['Dramatic irony', 'A gap between what an audience knows and what a character knows.', ['Verbal irony','Foreshadowing'], [
    ['[The audience sees Len pocket the key.] Mara: “The key is safely in the drawer.”', 'What technique depends on the audience knowing more than Mara?', 'The audience saw Len take the key, so Mara’s confidence has a meaning she cannot detect.'],
    ['[The audience has read the letter.] Jo: “The train is running as usual. There is no need to check.”', 'What technique applies if the letter told the audience the train was cancelled?', 'The audience can recognise Jo’s mistake because it has information Jo lacks.'],
  ]],
  ['Verbal irony', 'Saying something that contrasts with the speaker’s intended meaning.', ['Dramatic irony','Euphemism'], [
    ['“Perfect timing,” she said as the bus pulled away without her.', 'What technique makes the literal praise communicate frustration?', 'The situation makes it clear that “perfect” means the opposite of what the speaker feels.'],
    ['“What a tidy desk,” he said, looking at the fallen pile of papers.', 'Which technique makes the apparent compliment a criticism?', 'The literal wording contrasts with the speaker’s intended judgment.'],
  ]],
  ['Foreshadowing', 'An early detail that hints at a later development.', ['Flashback','Dramatic irony'], [
    ['The frayed rope seemed unimportant in the opening chapter. It snapped during the rescue.', 'What is the narrative function of showing the rope in the opening?', 'The early clue prepares the reader for the later break.'],
    ['In the first scene she leaves the window unlocked. Much later, that is how the visitor enters.', 'What is the technique of planting this detail early called?', 'The earlier action prepares for a later event.'],
  ]],
  ['Flashback', 'A return to an earlier event within a narrative’s present sequence.', ['Foreshadowing','Dramatic irony'], [
    ['At the empty station he remembered his first arrival. Twenty years earlier, both platforms had been crowded.', 'What technique moves from the present scene into the remembered event?', 'The narration leaves the present to show an earlier moment.'],
    ['She opened the letter. In 1998, at this same table, she had written the reply she never sent.', 'What technique shifts the narrative into the earlier scene?', 'A specific event from the past is inserted into the present sequence.'],
  ]],
  ['Asyndeton', 'Omitting conjunctions between words, phrases or clauses in a series.', ['Polysyndeton','End rhyme'], [
    ['He packed shirts, socks, books, maps.', 'What technique omits conjunctions in this list?', 'The items are placed next to each other without the expected final “and”.'],
    ['The door slammed, the glass shook, the room fell quiet.', 'What technique makes these clauses accumulate without conjunctions?', 'The clauses are linked by commas rather than coordinating conjunctions.'],
  ]],
  ['Polysyndeton', 'Repeating conjunctions more often than ordinary grammar requires.', ['Asyndeton','Caesura'], [
    ['There were cups and books and shoes and blankets in every corner.', 'What is the repeated use of “and” between the items called?', 'The list repeats the conjunction where commas would normally suffice.'],
    ['She rang and waited and rang and waited until the light went out.', 'Which technique keeps adding the same conjunction between actions?', 'Repeating “and” gives each successive action a separate beat.'],
  ]],
  ['Motif', 'A recurring detail, image or idea that develops meaning across a work.', ['Foreshadowing','Flashback'], [
    ['A locked door appears at each moment when the protagonist is excluded.', 'What is the recurring door image called in this pattern?', 'Its repeated appearance develops the recurring idea of exclusion.'],
    ['At several turning points, the same tune marks a change in what the narrator remembers.', 'What technique describes the tune’s repeated use across the work?', 'The repeated detail develops an association with memory over several scenes.'],
  ]],
  ['Volta', 'A significant turn in the direction of a poem’s argument or feeling.', ['Caesura','End rhyme'], [
    ['For three stanzas the speaker praises the town. The final stanza begins, “Yet I could not stay.”', 'What is the change in argument beginning with “Yet” called?', 'The final stanza turns praise into a more complicated feeling about leaving.'],
    ['The poem begins as an accusation, then turns in its closing lines to an apology.', 'What describes that decisive turn in the speaker’s attitude?', 'A volta changes how the poem’s position or feeling develops.'],
  ]],
  ['Semantic field', 'A group of words connected by a shared area of meaning.', ['End rhyme','Anaphora'], [
    ['The office was full of battles, campaigns and retreats.', 'What links “battles”, “campaigns” and “retreats” as a group?', 'All three words draw on the vocabulary of military conflict.'],
    ['The passage describes roots, branches and leaves.', 'What term describes these words’ shared area of meaning?', 'The vocabulary belongs to the shared field of plants.'],
  ]],
];

export const techniqueSections = {
  'technique-lines': 'Techniques in lines',
  'technique-meanings': 'Technique meanings',
};

const lineQuestions = techniques.flatMap(([term,,distractors,examples]) =>
  examples.map(([passage,prompt,explanation])=>({title:'Read the example',passage,prompt,explanation,answers:[term,...distractors]})));
const definitions = new Map(techniques.map(([term,definition])=>[term,definition]));
const meaningQuestions = techniques.map(([term,definition,distractors])=>({
  title:'Literary technique', passage:term, prompt:'Which definition matches this term?',
  explanation:definition, answers:[definition,...distractors.map(name=>definitions.get(name))],
}));
const quizSets = {'technique-lines':lineQuestions,'technique-meanings':meaningQuestions};

export function techniqueQuestionCount(section) {
  return quizSets[section].length;
}

export function techniqueQuestion(section,index) {
  const {answers,...question} = quizSets[section][index];
  const [answer,...options] = answers;
  const correct = index % answers.length;
  options.splice(correct,0,answer);
  return {...question,options,correct};
}
