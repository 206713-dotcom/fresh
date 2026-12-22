/* Practice Desk bank (desk.html): original practice tasks for Cambridge IGCSE First Language English 0500 (2027–2029),
   a few per question part, each with its text, a mark scheme or levels, and a model answer. Written for Fresh; never
   copied from Cambridge papers, mark schemes or published guides. Check with: node subjects/english/desk-check.mjs

   A task is one of two kinds:
   - point-marked (`parts`): short questions, each with marks `m`, a model answer `a` and its mark-scheme points `pts`
     ({ a: the point, k: [patterns] }); one mark per point, up to `m`. `avoid`: the text's own words that an own-words
     answer should change.
   - level-marked (`levels`): keys of LEVELS (criteria with bands). `points` are the ideas a good answer uses (the
     summary's content points, a reading answer's ideas, a writing task's ideas from the texts, grouped by `b`).
   Patterns help the page spot a point in a student's answer; they are a guide, and the student confirms every tick.
   A pattern is groups joined by "+" (all needed), each group alternatives joined by "|" (one needed); an alternative
   matches at the start of a word ("expla" matches "explained"), or as a whole word when it ends in "=". */
import { texts } from './desk-texts.mjs?v=2';
import { more } from './desk-more.mjs?v=1';
export { texts };

const P = (a, ...k) => ({ a, k });

/* The levels: Fresh's own wording, following the shape of the 2027 specimen mark schemes. Cambridge's mark scheme is the authority. */
export const LEVELS = {
  sumR: { name: 'Reading', max: 10, bands: [
    ['9–10', 'A wide range of relevant points, well chosen and accurate. Nothing important missed; nothing irrelevant added.'],
    ['7–8', 'A good range of relevant points, with only small gaps or the odd detail that does not answer the question.'],
    ['5–6', 'Several relevant points, but some are missed, repeated, or mixed with examples and comment.'],
    ['3–4', 'A few relevant points; much of the answer retells the text instead of selecting from it.'],
    ['1–2', 'One or two relevant ideas, often lost among copied or irrelevant material.'],
    ['0', 'Nothing that answers the question.']] },
  sumW: { name: 'Writing', max: 5, bands: [
    ['5', 'Concise and fluent: related points grouped and linked in your own words, with no wasted words.'],
    ['4', 'Clear and mostly concise; mostly your own words, with a few phrases borrowed from the text.'],
    ['3', 'Generally clear, but wordy, list-like or leaning on the text’s wording in places.'],
    ['2', 'Uneven: lists, repetition or long copied stretches; sometimes unclear.'],
    ['1', 'Mostly copied, or hard to follow.'],
    ['0', 'Nothing creditable.']] },
  att5: { name: 'Reading', max: 5, bands: [
    ['5', 'Precise and complete: the attitude (or meaning) is named exactly, including any mixed or changing feelings, and every point is proved with a short detail that is explained.'],
    ['4', 'Clear and accurate, with relevant details that are mostly explained.'],
    ['3', 'Relevant, with some support, but general or only partly explained.'],
    ['2', 'A simple point, thinly supported.'],
    ['1', 'A vague idea, or details copied with no explanation.'],
    ['0', 'Nothing relevant.']] },
  eff10: { name: 'Reading', max: 10, bands: [
    ['9–10', 'Precise, well-chosen words and images from each part asked for; each explained exactly in context, with what it suggests and its effect on the reader explored, imagery included.'],
    ['7–8', 'Good choices with clear meanings in context and some convincing comment on effect; imagery attempted.'],
    ['5–6', 'Relevant choices, mostly explained, but effects are general (“it creates tension”) or some choices are too long to analyse.'],
    ['3–4', 'Some suitable choices, but the explanations are partial, repeat the quotation, or name techniques without explaining them.'],
    ['1–2', 'Few relevant choices, with little or no explanation.'],
    ['0', 'Nothing relevant.']] },
  extR: { name: 'Reading', max: 10, bands: [
    ['9–10', 'Every bullet covered fully; ideas from the text developed with sensible inference, in the character’s voice and your own words.'],
    ['7–8', 'Every bullet covered with relevant detail and some development beyond the obvious.'],
    ['5–6', 'The bullets covered, mostly by retelling the text, with little development; one may be thin.'],
    ['3–4', 'Some relevant ideas, but a bullet is missing, or the answer copies the text or strays from it.'],
    ['1–2', 'Very little that uses the text.'],
    ['0', 'Nothing relevant.']] },
  extW: { name: 'Writing', max: 10, bands: [
    ['9–10', 'A convincing voice and form for the reader; well organised; precise, varied and accurate English.'],
    ['7–8', 'Mostly the right voice and form; clearly organised; generally accurate.'],
    ['5–6', 'Plain but clear; the form and voice are partly kept; some errors.'],
    ['3–4', 'Inconsistent voice or form; awkward or unclear in places; frequent errors.'],
    ['1–2', 'Hard to follow, with little sense of form.'],
    ['0', 'Nothing creditable.']] },
  dirR: { name: 'Reading', max: 10, bands: [
    ['9–10', 'Ideas from both texts selected, compared and evaluated (weighed, questioned, tested against each other), leading to a well-reasoned view of your own.'],
    ['7–8', 'A good range of ideas from both texts, with some evaluation and development.'],
    ['5–6', 'Ideas from both texts used, but mostly repeated rather than judged; evaluation is brief.'],
    ['3–4', 'Some ideas, mainly from one text, with little evaluation.'],
    ['1–2', 'Little relevant use of the texts, or mostly copied.'],
    ['0', 'Nothing relevant.']] },
  dirW: { name: 'Writing', max: 25, bands: [
    ['22–25', 'Confident, persuasive and precisely judged for the reader; ideas build in a clear sequence; ambitious, accurate English.'],
    ['18–21', 'Effective and well organised; the register suits the reader; mostly accurate.'],
    ['14–17', 'Clear and organised; the register sometimes slips; some errors.'],
    ['10–13', 'Generally clear but uneven; simple structure; errors that do not block meaning.'],
    ['6–9', 'Limited control; weak organisation; frequent errors.'],
    ['1–5', 'Hard to follow.'],
    ['0', 'Nothing creditable.']] },
  compC: { name: 'Content and structure', max: 16, bands: [
    ['14–16', 'Original, convincing and fully developed; the shape is deliberate and controlled from the opening to the ending.'],
    ['11–13', 'Well developed, with a clear and effective structure.'],
    ['8–10', 'Relevant and reasonably developed; the structure is clear but predictable.'],
    ['5–7', 'Straightforward ideas; a simple or uneven structure.'],
    ['3–4', 'Limited content, with little sense of shape.'],
    ['1–2', 'Very little that is relevant or organised.'],
    ['0', 'Nothing creditable.']] },
  compS: { name: 'Style and accuracy', max: 24, bands: [
    ['21–24', 'Precise, well-chosen vocabulary and sentences varied for effect; a consistent register; very few errors.'],
    ['17–20', 'A wide vocabulary and varied sentences, mostly well controlled; few errors.'],
    ['13–16', 'Some precise words and varied sentences; generally accurate.'],
    ['9–12', 'Plain, mostly clear writing, with errors in places.'],
    ['5–8', 'Limited vocabulary and control; frequent errors.'],
    ['1–4', 'Errors make the meaning unclear.'],
    ['0', 'Nothing creditable.']] },
  shortR: { name: 'Reading', max: 5, bands: [
    ['4–5', 'Ideas from both texts used accurately, with a reasoned recommendation that weighs them.'],
    ['2–3', 'Some ideas from the texts, with a recommendation that is partly explained.'],
    ['1', 'A single relevant idea.'],
    ['0', 'Nothing relevant.']] },
  shortW: { name: 'Writing', max: 5, bands: [
    ['4–5', 'Clearly spoken to the audience, well organised and accurate.'],
    ['2–3', 'Mostly clear, with some sense of audience; some errors.'],
    ['1', 'Hard to follow.'],
    ['0', 'Nothing creditable.']] },
};

/* The question parts, in exam order. `lesson`: the Exam technique lesson (technique.html#l/<id>). */
export const PARTS = [
  { id: 'p1q1', paper: 1, q: 'Q1', name: 'Comprehension', marks: 20, minutes: 25, on: 'Text A', lesson: 'p1-q1-retrieve',
    look: 'Short questions on Text A, worth 20 marks in all. Most marks need one precise point each.',
    steps: ['Find the paragraph the question names before anything else.', 'Give one clear point for each mark: short and exact.', 'For “in your own words”, change every key word but keep the meaning exact.'] },
  { id: 'p1q2a', paper: 1, q: 'Q2(a)', name: 'Summary', marks: 15, minutes: 20, on: 'Text B', lesson: 'p1-q2a-summary',
    look: 'Select the points from Text B that answer the question and write them as continuous prose in your own words, in no more than 120 words (Reading 10, Writing 5).',
    steps: ['Underline the focus of the question, then list every relevant point in the text.', 'Group similar points; leave out examples, quotations and your own comments.', 'Write one fluent paragraph in your own words, then count: 120 words at most.'] },
  { id: 'p1q2b', paper: 1, q: 'Q2(b)', name: 'Writer’s attitude', marks: 5, minutes: 7, on: 'Text B', lesson: 'p1-q2b-attitude',
    look: 'Name the writer’s attitude precisely and prove it with short, explained details from Text B.',
    steps: ['Find an exact word for the attitude: not “positive” but “proud”, “wary” or “scornful”.', 'Look for a mix or a change of feeling, and say so.', 'Back each point with a short quotation and say what it shows.'] },
  { id: 'p1q3abc', paper: 1, q: 'Q3(a)–(c)', name: 'Short language questions', marks: 10, minutes: 15, on: 'Text C', lesson: 'p1-q3abc-short',
    look: 'Short questions on the language of Text C: what details suggest, what words mean in context, and what a character’s words and actions reveal.',
    steps: ['Answer only from the paragraph named.', 'For a word’s meaning, give one precise meaning that fits the sentence, in your own words.', 'For the longer part, make a point, give the detail and explain what it suggests, for each idea.'] },
  { id: 'p1q3d', paper: 1, q: 'Q3(d)', name: 'Writer’s use of language', marks: 10, minutes: 20, on: 'Text C', lesson: 'p1-q3d-effects',
    look: 'Choose powerful words and phrases, including imagery, from each paragraph named, and explain what each means in context and what effect it creates.',
    steps: ['Pick short choices, from one word to a short phrase, from each paragraph named.', 'For each: what it means here, what it suggests or makes you picture, and how it affects the reader.', 'End with how the choices work together across the paragraphs.'] },
  { id: 'p1q4', paper: 1, q: 'Q4', name: 'Extended response', marks: 20, minutes: 30, on: 'Text C', lesson: 'p1-q4-extended',
    look: 'Write in the voice and form the task gives, using and developing ideas from Text C for every bullet (Reading 10, Writing 10), about 250–300 words.',
    steps: ['Plan a short list of details from the text for each bullet.', 'Write as the character, to the named reader, in the form asked for.', 'Go beyond retelling: explain the feelings and reasons the text only hints at.'] },
  { id: 'p2q1a', paper: 2, q: 'Q1(a)', name: 'The reading question', marks: 5, minutes: 10, on: 'Texts A and B', lesson: 'p2-q1a',
    look: 'A short reading question on the texts. Answer exactly what is asked, with short quotations that you explain.',
    steps: ['Find the key word of the question: attitude, meaning, or how a phrase works.', 'Make three or four precise points, each with a short quotation.', 'Keep to about 10 minutes: it is worth 5 marks.'] },
  { id: 'p2q1b', paper: 2, q: 'Q1(b)', name: 'Directed writing', marks: 35, minutes: 45, on: 'Texts A and B', lesson: 'p2-q1b-evaluate',
    look: 'Write the letter, speech, article or report the task asks for, using ideas from both texts, judging them and reaching your own view (Reading 10, Writing 25), about 250–350 words.',
    steps: ['List the main ideas in each text, and note which are convincing and which are not, and why.', 'Plan a clear route: opening, both sides weighed, your recommendation.', 'Write in your own words, in a register that suits the reader. Never copy sentences.'] },
  { id: 'p2desc', paper: 2, q: 'Composition', name: 'Descriptive writing', marks: 40, minutes: 55, on: 'No text', lesson: 'p2-descriptive',
    look: 'Create a picture of a place or a moment (Content and structure 16, Style and accuracy 24), about 350–450 words. Describe, don’t tell a story: the reader should feel they are there.',
    steps: ['Choose a viewpoint and a short span of time.', 'Plan five or six paragraphs that move: near to far, or a change in light, weather or mood.', 'Use precise nouns and verbs, a few strong images, and sentences varied for effect.'] },
  { id: 'p2narr', paper: 2, q: 'Composition', name: 'Narrative writing', marks: 40, minutes: 55, on: 'No text', lesson: 'p2-narrative',
    look: 'Tell a story with a clear shape and a convincing character, built round one key event (Content and structure 16, Style and accuracy 24), about 350–450 words.',
    steps: ['Keep the cast small and the time short.', 'Plan the opening, the problem, the turning point and the ending before you write.', 'Show feelings through action and detail; end with a change, not a summary.'] },
];

const CHECK = {
  short: ['I answered from the paragraph named in each part.', 'I gave one point for each mark.', 'My own-words answers change the text’s key words.'],
  summary: ['Every point answers the focus of the question.', 'I grouped related points and left out examples and quotations.', 'It is one paragraph of continuous prose, in my own words.', 'It is 120 words or fewer.'],
  attitude: ['I named the attitude with a precise word.', 'I showed any mixed or changing feelings.', 'Each point is backed by a short quotation that I explained.'],
  effects: ['My choices come from each paragraph named.', 'Each choice is short enough to analyse closely.', 'I explained what each choice means in context.', 'I explained the effect on the reader, including imagery.', 'I ended with how the choices work together.'],
  extended: ['I covered every bullet.', 'I wrote as the character, to the right reader, in the right form.', 'I developed ideas instead of just retelling.', 'I used my own words throughout.'],
  reading: ['I answered exactly what the question asks.', 'I used short quotations and explained each one.', 'I kept it brief: about 10 minutes.'],
  directed: ['I used ideas from both texts.', 'I judged the ideas instead of just repeating them.', 'I gave a clear view of my own, with reasons.', 'The form and register suit the reader.', 'I used my own words; I copied no sentences.'],
  descriptive: ['It describes; it is not a story.', 'It has a clear viewpoint and a shape that moves.', 'I chose precise words and a few strong images.', 'I varied my sentences on purpose.', 'I checked spelling and punctuation.'],
  narrative: ['One key event, with a small cast.', 'A clear opening, turning point and ending.', 'Character shown through action, thought and speech.', 'Sentences varied for pace and tension.', 'I checked spelling and punctuation, including speech marks.'],
};

const FIRST = [
  /* ================= Paper 1 · Q1 · Comprehension (Text A) ================= */
  { id: 'comprehension', part: 'p1q1', text: 'harbour', checklist: CHECK.short,
    parts: [
      { q: 'Why had the repair workshop been moved indoors? [1]', m: 1, a: 'Because it had rained overnight.', pts: [P('It had rained overnight.', 'rain')] },
      { q: 'Give two things Mina did to help people find the new hall. [2]', m: 2, a: 'She chalked arrows on the pavement. She sent a helper back to the gate.',
        pts: [P('She chalked arrows on the pavement.', 'chalk|arrow'), P('She sent a helper back to the gate.', 'helper|gate|someone back|volunteer back')] },
      { q: 'Give two reasons why a bicycle with loose brakes had to be repaired inside the hall. [2]', m: 2, a: 'There was a stand to hold it, and there was enough light to work.',
        pts: [P('There was a stand inside.', 'stand'), P('There was enough light to work.', 'light')] },
      { q: 'Using your own words, explain how the volunteers decided which jobs to do first (paragraph 2). [2]', m: 2, avoid: ['tools', 'order in which', 'arrived'],
        a: 'They grouped repairs by the equipment each one needed, rather than dealing with people in the sequence they came in.',
        pts: [P('By the equipment each repair needed.', 'equipment|kit|instrument|tool|what each|what was needed|needed|required|type of repair|kind of repair|type of job|kind of job|similar'),
          P('Not in the sequence people came in (not first come, first served).', 'not+first|turn|queue|sequence|came|who came|when people', 'rather than|instead+first|turn|queue|sequence|came|who came|when people')] },
      { q: 'Using your own words, explain why the chalk arrows on their own were not enough (paragraph 3). [3]', m: 3, avoid: ['old notice', 'locked shed', 'right pavement', 'chalk marks'],
        a: 'Anyone who went by the earlier sign would end up at a building that was shut, and might give up and leave without spotting the arrows. The arrows only guided people who were already on the correct side of the street.',
        pts: [P('People going by the old sign went to the wrong place.', 'old+sign|notice|direction|information|instruction|place', 'wrong place|wrong building|previous|former|earlier'),
          P('They would find it shut.', 'shut|closed|lock|nobody there|empty'),
          P('They might leave without seeing the arrows.', 'leave|give up|go home|turn back|left|walk away+never see|not see|miss|without seeing|without spotting|without noticing|not notice'),
          P('The arrows only helped people already on the right side, coming that way.', 'already|right side|correct side|same side|one direction|other direction|right street|correct street|other way')] },
      { q: 'What did the man carrying two wheels help Mina and the reader to understand? [2]', m: 2,
        a: 'He had walked past the hall twice, which showed that people could be close and still miss it, so signs alone were not enough and someone needed to guide people.',
        pts: [P('Even people near the hall could miss it: he walked past twice.', 'walk+past|twice|by', 'miss|could not find|couldn|hard to find|easy to miss'),
          P('Signs alone are not enough; people need guiding in person.', 'sign|arrow|chalk|direction+person|helper|someone|not enough|alone|on their own|only|guid')] },
      { q: 'Explain how the volunteers changed the way they dealt with the remaining owners in paragraph 4, and why. [4]', m: 4,
        a: 'They asked each owner what they needed by Monday, so the person who had no other way to get to work could be helped first. They also gave honest, individual waiting times instead of promising everyone the same wait, so owners could plan, for example by leaving a bicycle to be stored somewhere dry.',
        pts: [P('They asked what each owner needed by Monday (how urgent it was).', 'monday|urgen|how soon|by when'),
          P('So someone who needed a bicycle for work could be helped first.', 'work|job|commut+first|priorit|before|sooner|urgen|depend|no other|only way'),
          P('They gave accurate, individual times instead of the same wait for all.', 'accurate|honest|real|correct|exact|precise|true|realistic|individual+time|wait|estimate'),
          P('So owners could plan, or leave a bicycle to be stored dry.', 'plan|decide|arrange|choose|dry|stor|next week')] },
      { q: 'What does the notice Mina leaves at the gate suggest about her? [4]', m: 4,
        a: 'It suggests she learns from problems: she has realised people got lost today. It shows she plans ahead for the next wet day, and that she is considerate, thinking of people who might otherwise be stranded. It also shows she is responsible, finishing the job properly.',
        pts: [P('She learns from problems.', 'learn|lesson|experience|mistake|problem|realis'),
          P('She plans ahead.', 'plan|ahead|future|prepar|next time|again|forward'),
          P('She is considerate towards people who might get lost.', 'consider|caring|cares|thoughtful|others|kind|lost|confus|stranded'),
          P('She is responsible and thorough.', 'responsib|organis|organiz|thorough|careful|conscientious|reliab|efficient|properly')] },
    ] },

  { id: 'comprehension-bakery', part: 'p1q1', text: 'bakery', checklist: CHECK.short,
    parts: [
      { q: 'Give two details from paragraph 1 which show that Rosa starts work very early. [2]', m: 2, a: 'Her light comes on at ten past three. She arrives before her alarm goes off.',
        pts: [P('Her light comes on at ten past three, while the street sleeps.', 'three|3|asleep|sleep'), P('She arrives before her alarm goes off.', 'alarm'), P('The first trays are in the ovens by four.', 'four|4')] },
      { q: 'What did Rosa keep from her uncle’s bakery? [1]', m: 1, a: 'His sourdough starter.', pts: [P('His sourdough starter.', 'starter|sourdough|jar')] },
      { q: 'Give two of the changes Rosa made to what the bakery sells. [2]', m: 2, a: 'She added rolls for the school and cakes for the weekend.',
        pts: [P('Rolls for the school.', 'roll'), P('Cakes for the weekend.', 'cake'), P('A wholemeal loaf with less salt.', 'wholemeal|salt|doctor')] },
      { q: 'Using your own words, explain what Rosa means when she says the hardest part of the job is “the guessing” (paragraph 3). [2]', m: 2, avoid: ['guess', 'hardest'],
        a: 'She has to predict how much bread customers will want each day, and if she gets it wrong the unsold loaves are wasted money.',
        pts: [P('She must predict how much will be bought each day.', 'predict|estimat|forecast|judge|work out|calculat|anticipat|decid+how much|how many|amount|quantit|number|demand|want|buy|sell'),
          P('Unsold bread is wasted money, so mistakes are costly.', 'waste|lose|lost|loss|unsold|left over|leftover|cost|money|profit|stale|not keep|does not last|doesn')] },
      { q: 'Explain how Rosa uses the weather forecast to plan her baking. [3]', m: 3,
        a: 'She studies it very carefully every day. If rain is coming she bakes less, because fewer people walk past. If a sunny Saturday is forecast she makes far more rolls, because people buy them for picnics.',
        pts: [P('She studies it closely, like a farmer.', 'carefully|closely|farmer|studies|study|every day|daily'),
          P('Rain: fewer people walk past, so she bakes less.', 'rain|wet+fewer|less|not as many|smaller|reduce'),
          P('Sunny Saturday: picnics, so twice as many rolls.', 'sun|picnic|fine|warm|good weather+more|twice|double|extra|increase')] },
      { q: 'Explain what Rosa’s response to Teo’s ideas suggests about her. [4]', m: 4,
        a: 'She let him try the app, which shows she is open to new ideas and willing to listen. But she refused the second shop because she believes the bread is only hers if she is there, which shows her personal pride in her work.',
        pts: [P('She let him try the app.', 'app'), P('So she is open to new ideas and willing to listen.', 'open|willing|listen|flexib|accept|adapt|prepared to'),
          P('She refused the second shop.', 'refus|reject|said no|turn+down|would not|wouldn|second shop|another shop'),
          P('Because of personal pride: it is only her bread if she is there.', 'pride|proud|personal|herself|own bread|her bread|be there|being there|present|quality|standards|involved|hands')] },
      { q: 'Explain how the writer suggests, in paragraphs 3 to 5, that the bakery matters to people in the town for more than its bread. Use three details. [6]', m: 6,
        a: 'Leftover bread goes to a shelter, so the bakery helps people in need. Customers complain cheerfully when Rosa is away, which shows they come for her company and she is part of their lives. An old man stays twenty minutes to talk, so for him the bakery is a place to feel less alone.',
        pts: [P('Leftover bread goes to a shelter.', 'shelter|leftover|left over|given away|give+away|donat|charity'),
          P('So it helps people in need.', 'need|poor|homeless|hungry|help others|helps others|vulnerable|less fortunate'),
          P('Customers come to see Rosa and complain when she is away.', 'complain|come in to see|come to see|see her|miss her|away'),
          P('So she is part of their lives; they are fond of her.', 'friend|fond|like her|affection|part of|relationship|connect|warm|loyal|company'),
          P('An old man stays twenty minutes to talk.', 'old man|twenty|talk|chat|convers'),
          P('So it is a place for company, less loneliness.', 'company|lonel|social|meet|community|alone|someone to talk'),
          P('Rosa knows customers by name.', 'name|knows')] },
    ] },

  { id: 'comprehension-trees', part: 'p1q1', text: 'trees', checklist: CHECK.short,
    parts: [
      { q: 'Give two examples of the people who volunteered for this year’s count (paragraph 1). [2]', m: 2, a: 'A retired postman and a nurse.',
        pts: [P('A retired postman.', 'postman|post'), P('Two sisters still at school.', 'sister|school|student|pupil|girls'), P('A nurse.', 'nurse')] },
      { q: 'What event led to the survey starting? [1]', m: 1, a: 'A row of lime trees was cut down to widen a road.', pts: [P('A row of lime trees was cut down to widen a road.', 'cut|fell|chop|remov|lime|widen')] },
      { q: 'Using your own words, explain what Mirela discovered when she wrote to the council (paragraph 2). [2]', m: 2, avoid: ['list'],
        a: 'She found that the council kept no record of the trees, so nobody knew how many there were or how old they were.',
        pts: [P('The council kept no record of its trees.', 'record|register|inventory|catalogue|data|information|database|track|knowledge|idea|details'),
          P('So nobody knew how many trees there were, or their age.', 'how many|number|age|old|which trees|what trees|what was growing')] },
      { q: 'Give three things the volunteers record about each tree. [3]', m: 3, a: 'Its species, the width of its trunk and its health.',
        pts: [P('A number.', 'number'), P('Its species.', 'species|type|kind'), P('The width of the trunk at chest height.', 'trunk|width|wide|thick|girth|chest'),
          P('The spread of its branches.', 'spread|branch|crown|canopy'), P('Its health.', 'health|condition|disease|damage|split|mushroom|dead')] },
      { q: 'Explain why Mirela insists that nobody guesses a species. [2]', m: 2,
        a: 'The volunteers are not experts, so a guess could easily be wrong, and the records need to be accurate because the council uses them to make decisions.',
        pts: [P('The records must be accurate.', 'accura|reliab|correct|trust|precise|wrong|mistake|error'), P('The volunteers are not experts.', 'expert|botanist|trained|amateur|specialist|professional|ordinary'),
          P('Others rely on the records for decisions.', 'council|decision|depend|rely|evidence|officer')] },
      { q: 'Explain why Mirela “does not mind” that the work is slow on busy streets. [3]', m: 3,
        a: 'Passers-by stop to ask what the volunteers are doing, and many of them then join in. One even runs a count in the next district now, so the project spreads.',
        pts: [P('Passers-by stop and ask.', 'ask|question|curious|interest|stop'), P('Many become volunteers.', 'volunteer|join|sign up|recruit|take part'),
          P('One runs a count in another district: the idea spreads.', 'district|another area|other area|spread|elsewhere|own count|expand|next')] },
      { q: 'Using two examples from paragraph 5, explain how the survey has made a difference to the city. [4]', m: 4,
        a: 'Its records showed that the plane trees by the station were healthy and among the oldest in the city, so the council changed its plan and they were saved. It also showed which streets had fewest trees, so new trees now go where they are most needed.',
        pts: [P('Records showed the plane trees by the station were healthy and old.', 'plane|station|healthy|oldest'), P('So the plan was changed and the trees were saved.', 'saved|kept|not removed|not cut|chang+plan|mind|decision|cancel|stopped|spared|protect'),
          P('New trees go first to streets with the fewest.', 'fewest|fewer|least'), P('So planting is fairer, going where it is most needed.', 'need|fair|evenly|balance|deserv|benefit|lack|shortage|bare')] },
      { q: 'What does June’s comment in paragraph 6 suggest about how the survey has changed her? [3]', m: 3,
        a: 'She now pays attention to trees, and sees each one as individual and worth something rather than “just a tree”. She would feel the loss if one disappeared.',
        pts: [P('She notices trees now.', 'notic|attention|aware|observ|look at|attentive'), P('She sees each tree as individual and valuable.', 'individual|unique|different|special|value|worth|importan|appreciat|matter|each one'),
          P('She would care if one were lost.', 'missing|loss|lose|lost|gone|care|upset|sad|absence|disappear')] },
    ] },

  /* ================= Paper 1 · Q2(a) · Summary (Text B) ================= */
  { id: 'summary', part: 'p1q2a', text: 'library', levels: ['sumR', 'sumW'], target: [0, 120], checklist: CHECK.summary,
    prompt: 'Summarise the ways in which the station library makes its services easier to use, as described in Text B. Write your summary in continuous prose, in your own words as far as possible, and in no more than 120 words. [15]',
    points: [
      P('Longer hours give students a warm place to work after school.', 'student|study|after school|warm'),
      P('Weekend opening suits people who work late.', 'weekend|work late|shift|working late|workers'),
      P('Better lighting makes the room usable after dark.', 'light+dark|evening|night|usable|use'),
      P('It lends tablets.', 'tablet|device|computer|technology'),
      P('Volunteers help with online forms.', 'form|paperwork|online|digital'),
      P('People with poor internet can book a desk.', 'desk|internet|connection|wifi|wi-fi|reserve'),
      P('The station location saves a second bus fare.', 'station|bus|fare|journey|transport'),
      P('Books are delivered to people who cannot travel easily.', 'deliver|mobility|housebound|disab|elderly'),
      P('Workshops are free.', 'workshop|cost nothing|no charge|free'),
      P('It lends tools for simple repairs.', 'tool|repair|fix'),
      P('The shelves have been rearranged so it is easier to move around.', 'shel|move around|move between|layout|rearrang|entrance|get around'),
    ],
    model: 'The library has made itself easier to use in many ways. Longer opening hours give students a warm place to study after school, weekend sessions suit people who work late, and brighter lighting means the room can be used in the evening. It lends tablets, not just books; volunteers help people fill in forms online, and residents with poor internet can book a desk. Being at the station saves visitors an extra bus fare, and books are delivered to people who find travelling difficult. Workshops cost nothing, tools can be borrowed for small repairs, and the rearranged shelves make the building easier to move around.' },

  { id: 'summary-walking', part: 'p1q2a', text: 'walking', levels: ['sumR', 'sumW'], target: [0, 120], checklist: CHECK.summary,
    prompt: 'Summarise the benefits of walking to school, as described in Text B. Write your summary in continuous prose, in your own words as far as possible, and in no more than 120 words. [15]',
    points: [
      P('Exercise.', 'exercise|movement|active|fit|health|physical'),
      P('Children arrive awake and alert.', 'awake|alert|fresh|energ|less tired|not tired|sleepy'),
      P('They settle to work more quickly.', 'settle|concentrat|focus|ready to learn|ready to work'),
      P('They learn road safety (crossing, judging speed).', 'road|cross|safe|cyclist|speed'),
      P('They get to know their local area.', 'street|area|neighbourhood|local|shortcut|route|surroundings'),
      P('They feel they belong to the town.', 'belong|part of|connect|community'),
      P('Parents and children talk more.', 'talk|conversation|chat|open up|confide|worr'),
      P('It is sociable: families meet and children walk together.', 'sociab|social|families|friend|together|meet'),
      P('Parents take turns, so some mornings off.', 'turn|share the|rota|time off|morning off|break'),
      P('The road outside school is calmer.', 'calm|quieter|less traffic|fewer cars|congestion|less busy'),
      P('The air is cleaner.', 'air|pollution|fumes|emission'),
      P('It costs nothing.', 'free|cost nothing|costs nothing|no cost|money'),
      P('It is never stuck in traffic.', 'stuck|delay|jam|held up|reliab|on time'),
    ],
    model: 'Walking to school gives children regular exercise, so they arrive alert and settle to work faster. They learn road sense, such as crossing safely and judging how fast a cyclist is moving, and they get to know their local area, which makes them feel part of the town. Walking also gives parents and children time to talk about things they would not otherwise discuss. It can be sociable too: families meet up and children finish the journey together, while parents share the walk and sometimes get a morning off. Fewer cars make the road outside school calmer and the air cleaner. Finally, walking is free and is never held up by traffic.' },

  { id: 'summary-cello', part: 'p1q2a', text: 'cello', levels: ['sumR', 'sumW'], target: [0, 120], checklist: CHECK.summary,
    prompt: 'Summarise what the writer has gained from learning the cello as an adult, as described in Text B. Write your summary in continuous prose, in your own words as far as possible, and in no more than 120 words. [15]',
    points: [
      P('She can now play a simple piece.', 'simple piece|play a|piece without|can now play|achiev'),
      P('Patience.', 'patien'),
      P('The habit of daily practice.', 'practi|disciplin|routine|every day|daily|habit'),
      P('Time away from her phone.', 'phone|screen|scroll'),
      P('Focus on one thing at a time.', 'focus|concentrat|one thing|absorb'),
      P('She feels calmer.', 'calm|relax|peace|stress'),
      P('Her memory works harder; she forgets fewer names.', 'memor|names|by heart|sharper'),
      P('She has learned to accept correction.', 'correct|criticis|accept|humil|humble|feedback'),
      P('She is a kinder manager who understands beginners.', 'kind|manager|empath|staff|colleagues|understanding'),
      P('New friends through the orchestra.', 'friend|orchestra|people|met'),
      P('People of very different ages and backgrounds.', 'different|ages|backgrounds|variety|range|judge|teenager'),
      P('A social life.', 'social|noodle|fun|night out|went out|belong'),
      P('The satisfaction of doing something difficult.', 'difficult|challeng|still learning|keep learning|hard thing'),
    ],
    model: 'Learning the cello as an adult has brought the writer far more than the ability to play a simple piece. Practising every day taught her patience, and her practice time keeps her away from her phone, letting her focus on one thing and leave calmer. Reading and memorising music has exercised her memory. Being a beginner has taught her to accept correction from a much younger teacher and made her more understanding towards her own staff. Playing in an amateur orchestra has given her friends of all ages and backgrounds, as well as a new social life. Above all, she values the challenge of learning something difficult.' },

  /* ================= Paper 1 · Q2(b) · Writer's attitude (Text B) ================= */
  { id: 'attitude', part: 'p1q2b', text: 'library', levels: ['att5'], checklist: CHECK.attitude, quotesOk: true,
    prompt: 'What is the manager’s attitude towards the library’s growing popularity? Support your answer with details from Text B. [5]',
    points: [
      P('Pleased, even proud.', 'pleased|proud|pride|happy|glad|delight|welcome'),
      P('“A second front door” shows she sees it as welcoming and central.', 'front door|welcom|central|heart|gateway'),
      P('Glad it is part of people’s routines.', 'routine|daily life|everyday'),
      P('But worried.', 'worr|concern|anxious|uneasy|fear|wary'),
      P('That the council will expect volunteers to do more with the same resources.', 'council|volunteer|resource|funding|money'),
      P('So she wants the reasons for visits reported, not just numbers.', 'reason|repl|number|count|total|figure'),
      P('Her feelings are mixed.', 'mixed|both|however|although|but='),
    ],
    model: 'The manager is pleased, even proud, that more people use the library: calling it “a second front door into the town” shows that she sees it as a welcoming way into community life, and she is glad it is “becoming part of people’s routines”. However, her pride is mixed with worry. She fears that a busier room may persuade the council that the volunteers can manage more “with the same resources”, so she wants the reasons for each visit reported alongside the total, not just the number of visitors.' },

  { id: 'attitude-walking', part: 'p1q2b', text: 'walking', levels: ['att5'], checklist: CHECK.attitude, quotesOk: true,
    prompt: 'What is the writer’s attitude towards parents who drive their children to school? Support your answer with details from Text B. [5]',
    points: [
      P('Critical of driving out of habit.', 'critic|disapprov|frustrat|irritat|annoy|negative|scorn|mock|habit'),
      P('“Delivered … like parcels” makes the school run seem thoughtless.', 'parcel|object|deliver'),
      P('She was one of them, so she is not superior.', 'one of those|was one|used to drive|herself|not superior|smug|honest'),
      P('She accepts that some have genuine reasons.', 'too far|drive to work|no safe|genuine|valid|reasons|fair'),
      P('Nobody should feel guilty.', 'guilt|blame|judg'),
      P('She challenges those who live close and drive from habit.', 'mile|question|challeng|rhetorical|time'),
    ],
    model: 'The writer is critical of parents who drive out of habit, but she is not superior about it. Describing children “delivered to the gate like parcels” mocks the school run as thoughtless and impersonal, and the idling engines and horns make it sound unpleasant. Yet she admits she was “one of those drivers” herself, which makes her criticism feel honest rather than smug. She is also fair: she accepts that some families live too far from school or must drive on to work, and says “Nobody should be made to feel guilty for that.” Her real target is parents nearby who drive “out of habit”, whom she challenges with a pointed question about whether the car really saves time.' },

  { id: 'attitude-cello', part: 'p1q2b', text: 'cello', levels: ['att5'], checklist: CHECK.attitude, quotesOk: true,
    prompt: 'What is the writer’s attitude towards being a beginner? Support your answer with details from Text B. [5]',
    points: [
      P('It was uncomfortable at first: she felt hopeless.', 'hopeless|uncomfortable|frustrat|struggl|at first|hard'),
      P('She now values it.', 'value|good for|grateful|appreciat|embrace|positive'),
      P('She accepts correction from a young teacher.', 'correct|teacher|twenty-four|accept|humble|humil'),
      P('It made her kinder and more understanding.', 'kind|manager|empath|understand'),
      P('She is self-mocking and humorous.', 'humour|humor|joke|laugh|self-mock|wry|light-hearted'),
      P('She is realistic: she will never be great.', 'never be a great|great cellist|realis|modest|not the point'),
      P('The difficulty itself is what she values.', 'difficult|challeng|still learning'),
    ],
    model: 'The writer has come to value being a beginner, although it was uncomfortable at first. Used to being “competent” at work, she admits that at the cello she was “hopeless”, and the slow progress tested her patience. She now accepts correction from a twenty-four-year-old teacher “with the same cheerful firmness she uses on her nine-year-old pupils”, which shows humility and a sense of humour about herself. She sees real benefits: it has made her “a kinder manager” because she remembers being “the person who doesn’t know”. Her attitude is realistic rather than starry-eyed: she says she “will never be a great cellist”, and it is the difficulty itself that she values most.' },

  /* ================= Paper 1 · Q3(a)–(c) · Short language questions (Text C) ================= */
  { id: 'short-language', part: 'p1q3abc', text: 'storm', checklist: CHECK.short,
    parts: [
      { q: '(a) Give two things Alma did in paragraph 2 to deal with the flood. [2]', m: 2, a: 'She closed the footpath and called the council.',
        pts: [P('She closed the footpath.', 'footpath|path|closed|shut'), P('She called the council.', 'council|phone|call|rang')] },
      { q: '(b) Using your own words, explain what the writer means by each of the words in italics: (i) The line *wandered* across the paper (paragraph 4) (ii) saw only the *blank* back of it (paragraph 3) (iii) the river was *falling* (paragraph 2). [3]', m: 3, avoid: ['wander', 'blank', 'falling'],
        a: '(i) It curved about rather than going straight. (ii) It had nothing written on it. (iii) The water level was going down.',
        pts: [P('(i) It curved this way and that, not in a straight line.', 'curv|wind|wiggl|zigzag|not straight|meander|uneven|twist|bend|irregular|aimless|drift'),
          P('(ii) It had nothing written on it.', 'nothing|empty|plain|no writing|no words|no message|bare|unmarked'),
          P('(iii) The water level was going down.', 'level|lower|going down|went down|drop|subsid|reced|decreas|shallow|sinking|ebb')] },
      { q: '(c) Explain what Alma’s actions in paragraph 3 suggest about her. Use two details from the paragraph. [5]', m: 5,
        a: 'She went up to meet the next group instead of waiting for them, which suggests she thinks ahead and acts before danger arrives. It shows that people’s safety comes first for her. She left the lantern with the narrator and asked for it to be pointed at the barrier, which suggests she trusts the narrator and thinks practically about making the danger visible.',
        pts: [P('She went up to meet the next group instead of waiting.', 'meet|went up|instead of waiting|did not wait|didn'),
          P('She thinks ahead and acts early.', 'proactiv|ahead|initiative|anticipat|prevent|before|early'),
          P('She puts people’s safety first.', 'safe|care|protect|concern|responsib|others|welfare'),
          P('She left the lantern with the narrator: she trusts them.', 'trust|lantern|rely|depend|confiden|delegat'),
          P('She is practical: she makes the barrier visible.', 'visible|practical|sensible|pointed|resourceful|see the barrier'),
          P('She is observant: she noticed the sign faced the wrong way.', 'observ|notic|realis|aware|sign|notice')] },
    ] },

  { id: 'short-language-kitchen', part: 'p1q3abc', text: 'kitchen', checklist: CHECK.short,
    parts: [
      { q: '(a) Give two details from paragraph 1 which suggest that the kitchen was very busy. [2]', m: 2, a: 'Six gas flames were roaring under six pans, and the order slips hung in a long line above the counter.',
        pts: [P('Six flames under six pans.', 'six|flame|pan|burner'), P('Order slips hung in a long line.', 'order|slip|tongue'), P('It was a machine running at full speed.', 'machine|full speed'), P('Mum moved between stoves without looking, calling out dishes.', 'without looking|moved between|calling|call')] },
      { q: '(b) Using your own words, explain what the writer means by each of the words in italics: (i) the extractor fan *droned* (paragraph 1) (ii) Faisal *frozen* with a tray of rice (paragraph 3) (iii) the bright light felt almost *rude* (paragraph 5). [3]', m: 3, avoid: ['droned', 'frozen', 'rude'],
        a: '(i) It made a continuous low humming noise. (ii) He stood completely still, unable to move. (iii) It felt harsh and unwelcome, as if it had interrupted something pleasant.',
        pts: [P('(i) Made a continuous low humming noise.', 'hum|buzz|low|continu|constant|steady|monoton'),
          P('(ii) Stood completely still.', 'still|motionless|not mov|unable to move|could not move|couldn|stopped|stiff|rigid|paralys'),
          P('(iii) Harsh and unwelcome; it spoiled the mood.', 'unwelcome|harsh|intrus|interrupt|spoil|ruin|jarring|abrupt|unpleasant|disturb|impolite|glaring|offensive')] },
      { q: '(c) Explain what Mum’s words and actions in paragraph 3 suggest about her. Use two details from the paragraph. [5]', m: 5,
        a: 'She says “Nobody move” quietly, never needing to be loud, which suggests she is calm and has natural authority over her staff. She finds the torch as if she had rehearsed it, so she is prepared and thinks quickly in a crisis. “Gas still works. So we still cook” shows she is practical and determined to keep going.',
        pts: [P('Calm: she does not raise her voice.', 'calm|not loud|quiet|composed|steady|cool|never needed'),
          P('Natural authority; her staff obey her.', 'authority|respect|in charge|in control|command|leader|obey|listen'),
          P('Prepared: she finds the torch as if rehearsed.', 'torch|rehears|prepar|organis|ready|knew where'),
          P('Practical and determined: they will keep cooking.', 'gas|still cook|determin|practical|resilien|keep going|carry on|resourceful|give up|decisive'),
          P('Quick-thinking in a crisis.', 'quick|fast|immediately|instantly|crisis|emergency|pressure')] },
    ] },

  { id: 'short-language-glasshouse', part: 'p1q3abc', text: 'glasshouse', checklist: CHECK.short,
    parts: [
      { q: '(a) Give two details from paragraph 1 which show that the hailstorm was sudden or violent. [2]', m: 2, a: 'The sky had been blue at lunchtime, and the lawn became a field of ice marbles.',
        pts: [P('The sky had been blue at lunchtime.', 'blue|lunch|clear sky|sunny'), P('The hail came hard.', 'hard'), P('The lawn became a field of ice marbles.', 'marble|field|lawn|covered')] },
      { q: '(b) Using your own words, explain what the writer means by each of the words in italics: (i) a banana plant that had been *slashed* into ribbons (paragraph 3) (ii) the *patched* roof (paragraph 5) (iii) the roof *rattled* softly (paragraph 5). [3]', m: 3, avoid: ['slashed', 'patched', 'rattled'],
        a: '(i) Cut with long, violent cuts. (ii) Temporarily repaired, with the holes covered over. (iii) Made a series of small knocking sounds as it shook.',
        pts: [P('(i) Cut violently with long cuts.', 'cut|rip|tore|torn|shred|gash|sliced|hack|slit'),
          P('(ii) Mended for now, with the holes covered.', 'mend|repair|cover|fix|temporar|sealed'),
          P('(iii) Shook with small knocking sounds.', 'shook|shake|knock|clatter|tap|vibrat|clink|jiggl|shudder')] },
      { q: '(c) Explain what Mr Okafor’s actions and words in paragraph 3 suggest about his feelings for the glasshouse and the way he deals with the damage. Use two details from the paragraph. [5]', m: 5,
        a: 'He stands very still and does not speak, which suggests he is shocked and upset by the damage. He touches the banana leaf gently, “as though checking a child for fever”, which shows he loves the plants and feels protective of them, like a parent. Then he gives short orders, “Gloves… Quickly”, which shows he is practical and acts urgently to save what he can.',
        pts: [P('He stands still and silent.', 'still|silent|not speak|did not speak|quiet|speechless'),
          P('He is shocked and upset.', 'shock|upset|grief|griev|sad|stunned|devastat|heartbroken|distress'),
          P('He touches the leaf gently, like checking a child.', 'gentl|child|fever|touch|tender'),
          P('He loves and protects the plants like family.', 'love|care|family|relative|protect|devot|parent|affection'),
          P('Short urgent orders: practical and decisive.', 'quick|urgent|cold|immediately|practical|decisive|order|command|instruction|gloves|brush'),
          P('He knows what to do; experienced and focused.', 'experien|knows what|expert|focus|in control|takes charge|composed')] },
    ] },

  /* ================= Paper 1 · Q3(d) · Writer's use of language (Text C) ================= */
  { id: 'language', part: 'p1q3d', text: 'storm', levels: ['eff10'], target: [200, 250], paras: [1, 5], need: 6, checklist: CHECK.effects, quotesOk: true,
    prompt: 'Re-read paragraphs 1 and 5. Explain how the writer uses language to convey the power of the flood and the narrator’s changing view of it. Choose three examples of words and phrases from each paragraph, including imagery, to support your answer. Write about 200–250 words. [10]',
    model: `In paragraph 1 the river is made to seem alive and aggressive. It “shouldered through the arch”, a verb for a person forcing a way through a crowd, so the water seems muscular and determined to push past anything built to hold it. The branches it carries are “like broken oars”: oars should give people control on water, so the simile hints that human control has already been smashed. Watching the reflections, the narrator fears the village is “about to come undone”, as if it were stitched together and the flood were pulling at the seams; the danger feels personal, not just physical.

In paragraph 5 the images change. The branches have “locked together below the arch like the ribs of a wrecked boat”, a picture of wreckage that is grim but now still, as if the worst is over. The river “muttered and heaved against the stone”: it is still restless, but muttering is a low grumble rather than a roar, so its threat seems smaller. Finally the lights lie “like the rungs of a ladder”, something ordered and steady that you could climb out on, which suggests the narrator’s fear has turned to calm. The language moves from violent force to tired stillness, mirroring the narrator’s relief.` },

  { id: 'language-kitchen', part: 'p1q3d', text: 'kitchen', levels: ['eff10'], target: [200, 250], paras: [2, 4], need: 6, checklist: CHECK.effects, quotesOk: true,
    prompt: 'Re-read paragraphs 2 and 4. Explain how the writer uses language to convey the narrator’s experience of the power cut. Choose three examples of words and phrases from each paragraph, including imagery, to support your answer. Write about 200–250 words. [10]',
    model: `In paragraph 2 the power cut is sudden and shocking. The lights “died”, a blunt, final verb that makes the kitchen seem like a living thing killed in an instant. In the darkness the narrator sees only “the blue crowns of the gas flames floating in the dark”: crowns are delicate, almost beautiful, and “floating” makes them look unreal, as if the familiar kitchen has become a strange dream. The silence of the fridge is “like a held breath”, which suggests everyone waiting, tense, for what happens next.

In paragraph 4 the mood becomes intense rather than frightening. The kitchen “shrank to a cave of gold and shadow”: “shrank” shows the space closing in and “cave” suggests something primitive and enclosed, yet “gold” makes it warm and rich, so the hour feels both oppressive and magical. The heat “thickened”, as though the air had become something the narrator could almost touch. Finally, “my hands shook so much that the flames trembled” links the narrator’s nerves to the candlelight, so the trembling flames make an invisible fear visible. Together the images move from shock and suspense to a hot, close and strangely beautiful hour.` },

  { id: 'language-glasshouse', part: 'p1q3d', text: 'glasshouse', levels: ['eff10'], target: [200, 250], paras: [2, 4], need: 6, checklist: CHECK.effects, quotesOk: true,
    prompt: 'Re-read paragraphs 2 and 4. Explain how the writer uses language to convey the damage to the glasshouse and the threat to its plants. Choose three examples of words and phrases from each paragraph, including imagery, to support your answer. Write about 200–250 words. [10]',
    model: `In paragraph 2 the damage is both beautiful and dangerous. Light falls “in clean bright blades” where the panes used to be: “blades” turns sunlight into something sharp, reminding us of the broken glass and suggesting the building has been cut open. Glass caught in the ferns is “like frost that would not melt”, which makes the shards glitter prettily but also hints at cold and at a problem that will not simply go away. Falling pieces burst “with a sound like a bell breaking”; a bell should ring whole and clear, so each crash sounds final and sad, like something precious being ruined.

In paragraph 4 the threat moves from the glass to the cold. The evening air seems to “creep in like a thief”, secretive and criminal, stealing the warmth the plants depend on. The orchids “drooped as if they were tired”: personification makes them seem weak and vulnerable, like exhausted people, so we feel for them. Even the clearing up is heard: “the glass sang under the brush”, almost musical, yet a constant reminder of how much glass there is. Together the images show a fragile, living place under attack, and make the clearing up feel urgent.` },

  /* ================= Paper 1 · Q4 · Extended response (Text C) ================= */
  { id: 'extended', part: 'p1q4', text: 'storm', levels: ['extR', 'extW'], target: [250, 300], form: 'report', checklist: CHECK.extended,
    prompt: 'You are Alma, the bridge keeper. The next morning you write a report for the local council about the night of the flood. In your report you should: describe the dangers at the crossing that night; explain what you did and how people responded; suggest what should change before winter, and why. Base your report on what you have read in Text C, but be careful to use your own words. Address each of the bullet points. Write about 250–300 words. [20]',
    bullets: ['The dangers that night', 'What you did and how people responded', 'What should change before winter'],
    points: [
      { ...P('The river was powerful and full of branches.', 'branch|debris|wood|current|powerful|force|swollen|fast'), b: 1 },
      { ...P('The gauge on the far wall was hard to read.', 'gauge|far wall|far side|depth'), b: 1 },
      { ...P('The notice could not be read from the village side.', 'notice|sign|back of|blank|wrong way'), b: 1 },
      { ...P('Passengers risked missing the last bus.', 'last bus|miss|stranded'), b: 1 },
      { ...P('She closed the footpath.', 'footpath|closed the path|closed the crossing'), b: 2 },
      { ...P('She called the council.', 'council|telephon|phone|rang|contact'), b: 2 },
      { ...P('She went up to meet people coming down.', 'went up|walked up|meet|warn'), b: 2 },
      { ...P('A lantern was kept on the barrier.', 'lantern|lamp|torch'), b: 2 },
      { ...P('The shopkeeper let people wait inside.', 'shop|shelter|indoors|inside'), b: 2 },
      { ...P('A passenger drew the route to the main road.', 'route|map|receipt|drew'), b: 2 },
      { ...P('A painted depth marker on the near wall.', 'marker|mark|paint|near wall'), b: 3 },
      { ...P('A volunteer rota.', 'rota|volunteer|second person|helper'), b: 3 },
      { ...P('A sign readable from both directions, with bus times.', 'both directions|both ways|both sides|second sign|bus times|timetable|how long'), b: 3 },
      { ...P('An agreed place to wait.', 'agreement|agreed|waiting room|arrangement|arrange'), b: 3 },
    ],
    model: `Report on the closure of the river crossing
To: the Council
From: Alma, bridge keeper

The dangers
On the night of the flood the river was running higher and faster than I have seen it, forcing its way through the arch and carrying whole branches with it. From our side, the gauge on the far wall was almost impossible to read in the dark, so I could not judge the depth with confidence. The greatest risk, though, was to people: the warning notice on the barrier could not be read by anyone walking down from the village, and many passengers were anxious about the last bus.

What I did and how people responded
I closed the footpath at once and telephoned the council. I then walked up the hill to meet people before they reached the water, leaving a young helper to keep a lantern shining on the barrier. People accepted the closure calmly once someone explained it. The shopkeeper kindly opened her shop as a waiting room, and one passenger drew a route to the main road for the others. Even so, telling people that the road was open did not help them much: what they wanted to know was how long they would wait, and whether in the cold.

What should change before winter
First, a depth marker painted on the near wall, so that the level can be read without stepping onto the path. Second, a volunteer rota, so that one person can warn walkers while another contacts the council. Third, a notice that can be read from both directions, giving clear bus times. Finally, I recommend a written agreement with the shop, so that shelter is ready the next time the river rises.` },

  { id: 'extended-kitchen', part: 'p1q4', text: 'kitchen', levels: ['extR', 'extW'], target: [250, 300], form: 'letter', checklist: CHECK.extended,
    prompt: 'You are the narrator’s mother. That night, after the restaurant has closed, you write a letter to your sister. In your letter you should: describe what happened in the kitchen and the dining room when the power failed; explain the decisions you made, and why you made them; reflect on how the evening turned out and what you learned about your staff and your child. Base your letter on what you have read in Text C, but be careful to use your own words. Address each of the bullet points. Write about 250–300 words. [20]',
    bullets: ['What happened when the power failed', 'The decisions you made, and why', 'How it turned out, and what you learned'],
    points: [
      { ...P('A busy Saturday, every stove going.', 'busy|full|saturday|six'), b: 1 },
      { ...P('The lights and the fan went off.', 'dark|lights|fan|power'), b: 1 },
      { ...P('A glass broke and a child cried.', 'glass|child|cry|wail'), b: 1 },
      { ...P('The heat built up.', 'heat|hot|sweat|stuffy'), b: 1 },
      { ...P('She told everyone to stay still.', 'still|move|panic'), b: 2 },
      { ...P('She found the torch.', 'torch'), b: 2 },
      { ...P('The gas still worked, so they kept cooking.', 'gas|carried on|carry on|kept cooking|keep cooking'), b: 2 },
      { ...P('She turned off some stoves.', 'turn+off|switch+off|three|burner|fewer'), b: 2 },
      { ...P('She changed the menu to stews and bread.', 'menu|stew|bread|fry|grill'), b: 2 },
      { ...P('Candles everywhere.', 'candle'), b: 2 },
      { ...P('She sent her child out to the diners with candles, smiling.', 'smile|reassur|diners|tables'), b: 2 },
      { ...P('The diners loved the candlelight.', 'loved|enjoy|atmosphere|cosy|softer'), b: 3 },
      { ...P('The man who had complained thanked her.', 'complain|thank|grumbl'), b: 3 },
      { ...P('People groaned when the power returned.', 'groan|came back|returned'), b: 3 },
      { ...P('Her staff coped well.', 'faisal|grace|staff|team'), b: 3 },
      { ...P('Her child was brave despite being frightened.', 'brave|proud|shak|shook|nervous|courage'), b: 3 },
      { ...P('What she will do next time.', 'learn|next time|tomorrow|spare|prepared|buy'), b: 3 },
    ],
    model: `Dear Leila,

You will not believe the night I have had. It was Saturday, so every table was full and all six burners were going when, at half past eight, the power went. The lights and the fan cut out together, and in the dark I heard a glass smash and a child crying in the dining room.

My first thought was to stop anyone panicking or getting burned, so I told everyone to stay still while I fetched the torch. The gas was still working, and I was not going to send a full room home hungry, so we carried on. Without the fan the heat was unbearable, so I switched off half the burners and rewrote the menu: no frying or grilling, just stews that could bubble away slowly and the loaves already baked. We put candles on every shelf. Then I sent my eldest out with a tray of candles for the tables and told them to smile, because a calm face does more than any apology.

And do you know, the diners loved it. The room looked softer in the candlelight, and people leaned in and talked quietly. Even the man who had grumbled about the wait asked my name so he could thank me. When the lights came back at ten, somebody actually groaned!

I learned a lot tonight. Faisal and Grace never once complained, though they were working blind; I am lucky to have them. And my eldest, whose hands were shaking so much the candles trembled, went out there anyway. I have never been prouder. Tomorrow I am buying more candles and a spare torch.

All my love,
Nadia` },

  { id: 'extended-glasshouse', part: 'p1q4', text: 'glasshouse', levels: ['extR', 'extW'], target: [250, 300], form: 'report', checklist: CHECK.extended,
    prompt: 'You are Mr Okafor. The next morning you write a report for the trustees who run the botanical garden. In your report you should: describe the damage the hailstorm caused; explain what you and your young helper did that evening, and why; suggest what should happen next and what the garden could learn from the storm. Base your report on what you have read in Text C, but be careful to use your own words. Address each of the bullet points. Write about 250–300 words. [20]',
    bullets: ['The damage', 'What you did that evening, and why', 'What happens next, and what the garden can learn'],
    points: [
      { ...P('A sudden, short, violent hailstorm.', 'six minutes|sudden|short'), b: 1 },
      { ...P('Roof panes were broken.', 'pane|roof|hole'), b: 1 },
      { ...P('Glass on the paths, in the pond and in the ferns.', 'path|pond|fern'), b: 1 },
      { ...P('Loose pieces kept falling: dangerous.', 'loose|falling|danger|unsafe'), b: 1 },
      { ...P('The banana plant was shredded.', 'banana|shred|slash|ribbon'), b: 1 },
      { ...P('Cold air got in; the orchids wilted.', 'orchid|cold|droop|wilt|temperature'), b: 1 },
      { ...P('They swept up the glass.', 'swept|sweep|brush|clear'), b: 2 },
      { ...P('They covered the holes with plastic, tape and wire.', 'plastic|tape|wire|sheet'), b: 2 },
      { ...P('He switched on the heaters.', 'heater'), b: 2 },
      { ...P('They worked until dark.', 'dark|nine|late'), b: 2 },
      { ...P('Why: to keep the cold out and protect tender plants.', 'protect|save|tender|cold out|temperature|lost in'), b: 2 },
      { ...P('The helper worked hard without complaining.', 'helper|volunteer|complain|tireless'), b: 2 },
      { ...P('Some plants will be lost; a list will follow.', 'lose|lost|die|recover|list'), b: 3 },
      { ...P('The roof must be inspected and repaired properly.', 'replace|repair|inspect|survey|glaz'), b: 3 },
      { ...P('Keep an emergency store of materials.', 'store|kit|supply|emergency|stock|ready'), b: 3 },
      { ...P('Watch the forecasts; consider stronger glass.', 'forecast|warning|stronger|toughen'), b: 3 },
      { ...P('Thank or recognise the helper.', 'thank|recognis|credit|praise'), b: 3 },
    ],
    model: `Report to the Trustees: hail damage to the Great Glasshouse

What happened
At four o’clock yesterday a sudden hailstorm, lasting only six minutes, broke a large number of roof panes. Glass fell across the paths, into the pond and into the tree ferns, and loose pieces went on dropping from the roof for some time, so the building was unsafe to walk through. The banana plant was badly shredded, and once the holes let in the cold evening air, the orchids nearest the broken panes began to wilt.

What we did, and why
Our first concern was the temperature, since tropical plants can be lost in a single cold night. With a young volunteer, I swept up the glass, then fixed plastic sheeting across the holes with tape and wire. At nine o’clock, when the worst openings were covered, I switched on the heaters. My helper worked until dark without a word of complaint, and deserves the trustees’ thanks.

Next steps
Most plants should recover, but I expect to lose several, including some of the orchids; I will send a full list. The plastic is only a temporary repair: the roof must be properly inspected and the broken panes replaced as soon as possible, and until then visitors should be kept out.

What we can learn
We were fortunate that two people were on hand. I recommend that the garden keeps an emergency store of sheeting, tape and gloves by the doors, that someone checks the weather warnings each day, and that the trustees consider stronger glass above the most delicate plants.` },

  /* ================= Paper 2 · Q1(a) · The reading question ================= */
  { id: 'evaluation', part: 'p2q1a', texts: ['market-a', 'market-b'], levels: ['att5'], checklist: CHECK.reading, quotesOk: true,
    prompt: 'Explain how the resident’s wording in Text B shows that their support for a new trial is conditional. Use evidence from Text B. [5]',
    points: [
      P('“would support” makes the support hypothetical.', 'would'),
      P('“if” introduces the conditions.', 'if=|condition'),
      P('Stalls must face away from homes.', 'face away|away from homes'),
      P('Noise and rubbish must be dealt with before midnight.', 'noise|rubbish|midnight|monitor'),
      P('“seems fair if” repeats the pattern.', 'seems fair|fair'),
      P('Success must include the neighbours as well as traders.', 'success|both|homes as usual|neighbours'),
    ],
    model: 'The resident’s support depends entirely on conditions. “I would support a shorter trial” uses “would”, which makes the support hypothetical rather than definite, and “shorter” already limits it. The word “if” then introduces the terms: stalls must face away from homes, and the council must watch the noise and collect rubbish “before midnight”. Later, “seems fair if” repeats the pattern, so the reader sees that agreement is always followed by a demand. Finally, the resident defines success in a way that includes both sides: traders earning enough and neighbours using “their homes as usual”.' },

  { id: 'evaluation-start', part: 'p2q1a', texts: ['start-a', 'start-b'], levels: ['att5'], checklist: CHECK.reading, quotesOk: true,
    prompt: 'What is the parent’s attitude towards the planned later start in Text B? Support your answer with details from Text B. [5]',
    points: [
      P('Worried and dismayed (“a sinking heart”).', 'sinking|worr|dismay|disappoint|concern|anxious|unhappy|sceptic'),
      P('Agrees teenagers are tired: shares the aim.', 'agree|tired|accept|sympath|share'),
      P('Feels families were not consulted.', 'asked|consult|ignored|left out|families like'),
      P('Points to practical problems.', 'shift|bus|ring road|drop|sister|football|dark|practical'),
      P('Constructive: offers alternatives and conditions.', 'alternative|homework|phone|one day|opt out|publish|constructive|reasonable'),
      P('Sceptical that six weeks is long enough.', 'six weeks|too short|long enough|autumn'),
    ],
    model: 'The parent is worried and frustrated, but not hostile. Reading the plan “with a sinking heart” shows dismay, yet they agree that teenagers are tired (“mine certainly are”), so they share the school’s concern. Their main complaint is that families were not consulted: “I wonder whether anyone asked” sounds polite but is pointedly critical. They list practical problems, such as an early shift and the ring road, to show the plan ignores real lives. Even so, the attitude is constructive: they suggest alternatives and would “support a trial” if families could opt out and the results were published, though they doubt that six weeks is long enough.' },

  { id: 'evaluation-park', part: 'p2q1a', texts: ['park-a', 'park-b'], levels: ['att5'], checklist: CHECK.reading, quotesOk: true,
    prompt: 'Explain what the shop owner means when he says that the council “has fallen in love with a drawing”, and how this phrase supports his argument in Text B. [5]',
    points: [
      P('The council is attracted by a plan on paper.', 'plan|design|picture|image|paper|attractive|appealing'),
      P('Feeling, not judgement: it cannot see the faults.', 'emotion|feeling|judgement|unrealistic|impractical|carried away|blind|faults|reality|realistic|idealis'),
      P('A drawing leaves out the practical problems he goes on to list.', 'customer|ladder|parking|weed|saturday|detail|problem|practical'),
      P('His tone is gently mocking, not hostile to trees.', 'trees as much|mock|gentle|humour|sarcas|iron|wry|tone|reasonable'),
      P('It undermines the council’s case before he gives evidence.', 'credib|undermin|trust|evidence|figures|argument|sets up'),
    ],
    model: 'The shop owner means that the council has been won over by an attractive plan on paper rather than by how the car park is really used. “Fallen in love” suggests feeling, not judgement: people in love overlook faults, so the phrase hints that the council cannot see the plan’s problems. A “drawing” is neat, idealised and lifeless; it has no customers carrying ladders, no busy Saturdays and no weeds. The phrase therefore sets up the rest of his argument, which brings in exactly those practical details. Its tone is gently mocking rather than angry, which fits his claim that he likes “trees as much as anyone” and makes him sound reasonable.' },

  /* ================= Paper 2 · Q1(b) · Directed writing ================= */
  { id: 'directed', part: 'p2q1b', texts: ['market-a', 'market-b'], levels: ['dirR', 'dirW'], target: [250, 350], form: 'letter', checklist: CHECK.directed,
    prompt: 'You are writing on behalf of a neighbourhood association. Write a letter to the town council in which you evaluate the ideas in both texts about extending the market’s hours, and recommend whether and how the council should go ahead. Base your letter on what you have read in both texts, but be careful to use your own words. Write about 250–350 words. [35]',
    points: [
      { ...P('Later hours reach people who work in the day.', 'after work|work late|finish work|office|working hours|in the day'), b: 'A' },
      { ...P('The trial brought younger visitors and music.', 'young|music|musician'), b: 'A' },
      { ...P('Traders could share lighting costs on Fridays.', 'light|friday|share'), b: 'A' },
      { ...P('Traders would pay towards an evening clean-up check.', 'clean|collection|end-of-evening|check'), b: 'A' },
      { ...P('One agreed evening with published times.', 'publish|clear times|agreed|one evening|closing time'), b: 'A' },
      { ...P('Record what it achieves; ask traders and new shoppers.', 'record|measure|ask|survey|first-time|evaluat'), b: 'A' },
      { ...P('Litter after the last trial.', 'litter|rubbish|cups'), b: 'B' },
      { ...P('Noise kept people awake.', 'noise|sleep'), b: 'B' },
      { ...P('The council counted visitors, not neighbours’ views.', 'counted|visitor|numbers|photograph|popular'), b: 'B' },
      { ...P('Vans and cleaners competed for space.', 'van|deliver|cleaner'), b: 'B' },
      { ...P('The online form left older residents out.', 'online|form|older|elderly'), b: 'B' },
      { ...P('Stalls should face away from homes; test the far side.', 'face away|farthest|far side|away from homes|layout'), b: 'B' },
      { ...P('Someone to deal with complaints while open.', 'complaint|officer|monitor|staff'), b: 'B' },
      { ...P('A shorter trial.', 'short'), b: 'B' },
    ],
    model: `Dear Council Members,

On behalf of the neighbourhood association, I recommend a short Friday trial of later market hours, provided the council publishes clear conditions before it begins. We want a market that people can visit after work, and homes where people can sleep.

The stallholder is right that closing at the end of the working day shuts out some potential customers. The earlier trial also suggests that music can bring in visitors who might not otherwise come. That is a reason to test later opening, but a larger crowd on its own tells us little about whether the change benefits the neighbourhood. The council counted visitors last time without asking people nearby what the evening had been like for them. If we repeat the same evaluation, we risk mistaking popularity for success.

The resident’s concerns do not require us to abandon the idea altogether. Moving the stalls away from homes could reduce the disturbance, although a change of layout will achieve little if nobody checks the noise. I propose a four-week Friday trial with an agreed closing time, a named officer to record complaints and a clean-up before staff leave. Stallholders could share the extra lighting costs, but the council should establish who will pay for monitoring before approving the plan.

Please ask stallholders, shoppers and households to report what changes during the trial, and accept replies on paper as well as online, so that older residents are heard. If access improves and noise and litter stay manageable, consider extending the arrangement. If the problems recur, return to the current hours while working with traders on a different layout.

Yours faithfully,
Neighbourhood Association Representative` },

  { id: 'directed-start', part: 'p2q1b', texts: ['start-a', 'start-b'], levels: ['dirR', 'dirW'], target: [250, 350], form: 'speech', checklist: CHECK.directed,
    prompt: 'You are a member of Westbrook School’s student council. Write a speech to be given at a meeting of students, parents and teachers, in which you evaluate the views in both texts and give your own view on whether the later start should go ahead. Base your speech on what you have read in both texts, but be careful to use your own words. Write about 250–350 words. [35]',
    points: [
      { ...P('The first lesson is the hardest; students arrive tired.', 'tired|first lesson|morning lesson|first period'), b: 'A' },
      { ...P('Some students miss breakfast.', 'breakfast'), b: 'A' },
      { ...P('Researchers say teenagers fall asleep later.', 'research|fall asleep|body clock|scientist'), b: 'A' },
      { ...P('The head promises no miracles.', 'miracle|not a scientist|modest|cautious'), b: 'A' },
      { ...P('The day finishes later, at 4.10.', 'finish|4.10|ten past four|fifty minutes'), b: 'A' },
      { ...P('The library opens at 8.00 for early arrivals.', 'library|8.00|eight|early arriv'), b: 'A' },
      { ...P('Clubs and fixtures move later.', 'club|fixture|sport'), b: 'A' },
      { ...P('Judged on attendance, punctuality and families’ views.', 'attendance|punctual|judge|measure|evidence'), b: 'A' },
      { ...P('The school will go back if it fails.', 'return|go back|old times|abandon'), b: 'A' },
      { ...P('Parents’ shifts and drop-offs.', 'shift|drop|lift|drive'), b: 'B' },
      { ...P('Waiting, or crossing the ring road alone.', 'ring road|wait|alone|safe'), b: 'B' },
      { ...P('Younger siblings start at different times.', 'sister|sibling|brother|primary|two starts'), b: 'B' },
      { ...P('Evening football and activities clash.', 'football|training|activit'), b: 'B' },
      { ...P('Walking home in the dark in winter.', 'dark|winter'), b: 'B' },
      { ...P('Alternatives: less homework, no phones in bedrooms, one late day.', 'homework|phone|one day|alternative'), b: 'B' },
      { ...P('Families should be able to opt out.', 'opt out|opt-out|penalty'), b: 'B' },
      { ...P('Publish the results, good or bad.', 'publish|results|good or bad'), b: 'B' },
      { ...P('Six weeks in autumn is too short.', 'six weeks|too short|full term|longer'), b: 'B' },
    ],
    model: `Good evening, everyone. I’m speaking for the student council, and I want to start with a confession: most of us are tired in first period. So when the head teacher proposed a later start, plenty of students cheered. But a good idea for some of us is not automatically a good idea for all of us, and tonight I want to weigh both sides fairly.

The head teacher’s case is a serious one. Teachers find morning lessons the hardest, some of us skip breakfast, and she points to researchers who suggest that teenagers naturally fall asleep later. I respect the fact that she doesn’t promise miracles, and that the trial will be judged on attendance, punctuality and, above all, what families say. She has also thought about early arrivals: the library and breakfast club will still open at eight.

However, the parent who wrote to the newsletter raises problems that a timetable cannot solve. Parents who work early shifts can no longer drop their children off, which leaves students either waiting outside for an hour or crossing the ring road alone. Families with younger children at primary school will have two different starts. And a later finish means walking home in the dark in winter, and missing evening training.

So what should we do? I believe the trial should go ahead, because without one we are only guessing. But it should run with three changes. First, families who would struggle should be able to opt out without any penalty. Second, six weeks in autumn is too short; let’s trial it for a full term. Third, the school should publish the results, good or bad, as the parent asks.

If we do that, we will find out whether a later start really helps us learn, and we will have listened to every family on the way. Thank you.` },

  { id: 'directed-park', part: 'p2q1b', texts: ['park-a', 'park-b'], levels: ['dirR', 'dirW'], target: [250, 350], form: 'report', checklist: CHECK.directed,
    prompt: 'You are a member of the town’s youth forum. Write a report for the town council in which you evaluate the views in both texts and recommend what should happen to the Mill Street car park. Base your report on what you have read in both texts, but be careful to use your own words. Write about 250–350 words. [35]',
    points: [
      { ...P('The centre has no green space; families have nowhere to sit.', 'green space|nowhere to sit|families|children'), b: 'A' },
      { ...P('Trees would give shade; tarmac makes streets hotter.', 'shade|heat|hot|tarmac|cool|warm'), b: 'A' },
      { ...P('Planting would stop flooding.', 'flood|rain|drain'), b: 'A' },
      { ...P('Visitors would stay longer and spend more.', 'stay longer|linger|spend|café|footfall|trade'), b: 'A' },
      { ...P('The car park is rarely more than half full on weekdays.', 'half full|half empty|weekday'), b: 'A' },
      { ...P('The multi-storey is four minutes away.', 'multi-storey|station road|four minutes'), b: 'A' },
      { ...P('Disabled bays and a loading area would stay.', 'disabled|loading'), b: 'A' },
      { ...P('Heavy goods cannot be carried far.', 'ladder|paint|compost|timber|heavy|carry'), b: 'B' },
      { ...P('Customers will drive to the retail park.', 'retail park|bypass|free parking|elsewhere'), b: 'B' },
      { ...P('Full on Saturdays and before festivals.', 'saturday|festival|full by|weekend'), b: 'B' },
      { ...P('The council’s figures are selective.', 'figures|selective|counted|suited|tuesday'), b: 'B' },
      { ...P('Will the park be looked after? The library beds are full of weeds.', 'weed|maintain|maintenance|look after|looked after|neglect'), b: 'B' },
      { ...P('Litter, bins and problems at night.', 'litter|bin|night'), b: 'B' },
      { ...P('A compromise: half green, half short-stay.', 'half|compromise|short-stay|short stay'), b: 'B' },
      { ...P('A trial on market days first.', 'trial|market day|test'), b: 'B' },
    ],
    model: `Report to the Town Council on the future of the Mill Street car park
From: the Youth Forum

Purpose
This report weighs the council’s plan to turn Mill Street car park into Green Square against the concerns of local traders, and recommends a way forward.

The case for a park
The council is right that the town centre has nowhere green to sit, which matters most to families with young children. Trees would provide shade on hot days, when the tarmac makes nearby streets warmer, and planting would help rainwater drain away rather than flood the street. A pleasant square might also persuade visitors to stay longer and spend more in local cafés and shops.

The concerns
However, the hardware shop owner makes points that the plan does not answer. His customers buy heavy, awkward goods such as timber and paint, which nobody will carry from a multi-storey four minutes away; they may simply drive to the retail park, where parking is free. He also questions the council’s figures: the car park may be half empty on a weekday, but it is full on Saturdays and before festivals. Finally, the neglected flower beds by the library raise a fair question about who would look after a park, clear its litter and handle trouble after dark.

Recommendation
We recommend a compromise. Half the site should become a small green space, while the other half keeps short-stay spaces for shoppers and loading. Before any digging, the council should run a trial on market days, count use on Saturdays as well as weekdays, and publish a funded plan for maintenance. If the trial shows that the green space is used and that local shops do not lose trade, the rest of the car park could follow.` },

  { id: 'directed-workshop-speech', part: 'p2q1b', texts: ['workshop-a', 'workshop-b'], warmup: true, levels: ['shortR', 'shortW'], target: [90, 120], form: 'speech', minutes: 12,
    title: 'Warm-up: a short speech', checklist: CHECK.directed,
    prompt: 'You are a workshop participant speaking at a public council meeting. Write a short speech weighing the volunteer’s and the officer’s views and recommending how the council should support the workshops. Use your own words. Write about 90–120 words. [10]',
    points: [
      { ...P('Workshops help neighbours share tools and skills.', 'share|tool|skill'), b: 'A' },
      { ...P('Sessions fill quickly; volunteers would run more with a room.', 'fill|full|room|more sessions'), b: 'A' },
      { ...P('A dedicated room takes space from other groups.', 'other groups|space'), b: 'B' },
      { ...P('First-session numbers do not show whether people return.', 'return|come back|repeat|first session'), b: 'B' },
    ],
    model: `Councillors and neighbours, how many useful tools are sitting unused in our cupboards? At the workshop, people share those tools and learn repairs they can do themselves. A full first session shows interest, but the officer is right that it does not tell us whether people will return.

Please offer the volunteers a room once a month for a trial period. That would leave space for other groups while giving the workshops a regular slot. Ask the organisers to record repeat visits and what people learn. Then we can decide whether more sessions would benefit the neighbourhood enough to justify the space.` },

  /* ================= Paper 2 · Composition · Descriptive ================= */
  { id: 'descriptive', title: 'The first train', part: 'p2desc', levels: ['compC', 'compS'], target: [350, 450], checklist: CHECK.descriptive,
    prompt: 'Describe a railway platform in the last few minutes before the first train of the day arrives. [40]',
    plan: ['Viewpoint: one person waiting on the platform; time: about ten minutes before the train.', 'Open close up: the cold, the wet edge, the lamps reflected in a puddle.', 'Widen out: the few other people waiting, each in a small detail.', 'Sound and stillness: the machines, the quiet, a whispered voice.', 'The sky beginning to lighten; the signal still red.', 'End with the train’s lights: the scene changes, and the waiting stops.'],
    modelNote: 'A full model answer.',
    model: `The platform clock clicks forward. Ten to six. Nobody looks up.

Under the canopy the light is the colour of weak tea, and the concrete still holds the night’s cold, breathing it up through the soles of my shoes. Rain has left a thin skin of water along the edge, and every lamp lies broken in it, a row of trembling yellow coins. Somewhere above, a pigeon rearranges itself on a girder, and a single feather spirals down, taking its time, as if there were no timetable at all.

There are four of us. A man in a high-visibility jacket leans against a pillar with his eyes shut, a paper cup steaming in his fist like a small chimney. Two nurses share a bench without speaking, their shoulders almost touching, their shoes white and sensible. A girl in a school blazer mouths French verbs at the rails. Each of us stands inside our own small circle of breath.

The vending machine hums. It is the loudest thing here, a long, patient note, and when it shudders and falls silent the quiet that follows feels enormous. I can hear the girl’s whisper now, je suis, tu es, and the faint tick of the rails cooling, or warming; I can never tell which.

Beyond the end of the platform the sky is beginning to come apart. A seam of grey opens above the warehouse roofs, then a thread of pink along it, so thin that I am not sure I have seen it. The signal at the end of the line is still red, a single unblinking eye.

Then the rails begin to sing. It starts as a hiss, almost nothing, a sound you feel in your teeth before you hear it. The man by the pillar opens his eyes. The nurses stand together, as if they have rehearsed it. The pigeon lifts off in a clatter of wings. The signal blinks to green.

Out of the dark, two lights grow, steady and white, and the whole platform leans towards them. The puddle of coins shivers and breaks into a hundred pieces. For a moment longer the four of us stand very still in the cold and the coming light, as if we were the last people waiting for the day to begin.` },

  { id: 'descriptive-room', title: 'After the celebration', part: 'p2desc', levels: ['compC', 'compS'], target: [350, 450], checklist: CHECK.descriptive,
    prompt: 'Describe a room in the hour after a celebration has ended. [40]',
    plan: ['Viewpoint: the last person left in the room, or an unseen observer.', 'Open on the silence after the noise: what has just stopped.', 'Move from object to object: balloons, the table, a forgotten crown, two glasses.', 'Use the light: lamps still on, then the first grey of morning or a street lamp outside.', 'Let the room tell the story of the party without telling it as a story.', 'End on one small detail that sums up the mood: tired, happy, or a little sad.'],
    modelNote: 'A model opening: carry it on yourself.',
    model: `The last guest has gone, and the room breathes out.

Balloons that were tight as drums an hour ago have begun to sag against the ceiling, their strings hanging like the tails of tired kites. Someone has left a paper crown on the arm of the sofa, crumpled in the middle as if it had been sat on and forgiven. On the table the cake is a ruined castle: one tower still standing, the rest collapsed into cream and crumbs, a plastic candle sunk to its waist.

The music has stopped, but the room has not quite noticed. A ribbon lifts in the draught from the open window and settles again. Two glasses stand side by side at the edge of the shelf, a little lemonade in one, a slice of lime in the other, like two people who have stayed behind to finish a conversation.` },

  { id: 'descriptive-market', title: 'Rain on the market', part: 'p2desc', levels: ['compC', 'compS'], target: [350, 450], checklist: CHECK.descriptive,
    prompt: 'Describe a busy covered market at the moment heavy rain begins to fall. [40]',
    plan: ['Viewpoint: a shopper or stallholder under the roof.', 'Before: the market’s usual sounds, smells and colours, briefly.', 'The first drops on the roof, then the downpour: sound first.', 'People crowding in: wet coats, shaken umbrellas, stallholders covering goods.', 'The street outside disappearing behind the rain; the light changing.', 'End as the rain eases or settles into a rhythm, and the market starts up again.'],
    modelNote: 'A model opening: carry it on yourself.',
    model: `For a moment nobody notices the first drops. They tap the tin roof one at a time, politely, like someone knocking at a door they are not sure they should open.

Then the sky lets go.

The noise is enormous, a drumroll that swallows every voice. Under the roof the market draws inwards: shoppers crowd into the aisles between the stalls, shaking out hair and newspapers, and the smell of wet coats rises to meet the smell of fried dough and oranges. At the open end of the hall the rain hangs in a grey curtain so thick that the street beyond has disappeared. A fish seller laughs and throws a tarpaulin over his ice, and the silver eyes of the mackerel vanish one by one.` },

  { id: 'descriptive-day-night', title: 'Dawn and midnight', part: 'p2desc', levels: ['compC', 'compS'], target: [350, 450], checklist: CHECK.descriptive,
    prompt: 'Describe the same street at dawn and at midnight. [40]',
    plan: ['Choose one street you can picture exactly; keep the same viewpoint both times.', 'Dawn: quiet, cold light, a few early workers, shops half open.', 'A short bridge between the two halves: a single line, or a detail that appears in both.', 'Midnight: artificial light, different people and sounds, what has changed.', 'Repeat one detail (a shop sign, a bench, a cat) so the reader feels the contrast.', 'End by returning to that detail.'],
    modelNote: 'A model opening: carry it on yourself.',
    model: `At dawn, Mercer Street is still deciding what it will be. The shutter on the bakery is half raised, like a heavy eyelid, and a yellow slice of light falls across the pavement. A street sweeper moves along the gutter with slow, patient strokes, and the only other sound is a radio somewhere upstairs, murmuring the news to an empty kitchen. The air is cold and clean and smells faintly of bread.

At midnight the same street belongs to someone else. The bakery is a dark mouth. Neon from the late-night pharmacy paints the wet road green, flickers, and paints it again. On the bench where the sweeper rested his broom, two students share a carton of chips, their laughter too loud for the hour.` },

  /* ================= Paper 2 · Composition · Narrative ================= */
  { id: 'narrative', title: 'The Second Key', part: 'p2narr', levels: ['compC', 'compS'], target: [350, 450], checklist: CHECK.narrative,
    prompt: 'Write a story with the title ‘The Second Key’. [40]',
    plan: ['Opening: the ordinary first key, and who it belonged to.', 'Problem: a mysterious second key with the narrator’s name on it.', 'Search: it fits nothing, which builds the reader’s curiosity.', 'Turning point: the stopped clock, and the lock behind it.', 'Ending: what is inside changes how the narrator and her mother grieve.'],
    modelNote: 'A full model answer.',
    model: `The first key opened the shed. Everyone knew that. It hung on a hook by the back door with a faded red tag, and Grandad used it every morning of his life.

The second key was different. I found it a week after his funeral, taped to the underside of his workbench, where you would only feel it if you were sweeping up on your knees. It was small and brass and old, and someone had scratched three letters into it with the point of a nail: JEN.

My name is Jen.

I didn’t tell Mum. She had spent the week sorting his clothes into boxes with a face like a closed door, and I didn’t want to give her one more thing to open. Instead, I tried the key in every lock I could find. It was too small for the house and too big for his toolbox. It didn’t fit the padlock on the bike, or the tin where he kept seeds, or the drawer in his desk, which turned out to be unlocked and full of rubber bands.

On the last day before the house was sold, I went into the shed one final time. It smelled of oil and sawdust and him. That was when I noticed the clock.

It had hung above the workbench all my life, stopped at twenty past four, and I had never once wondered why he hadn’t fixed it, a man who could fix anything. I climbed onto the stool and lifted it down. On the back, behind the pendulum, was a tiny brass lock.

The key turned as if it had been waiting.

Inside was not money, or a secret, or anything that anyone else would have wanted. It was a stack of paper, folded small. Drawings. My drawings: a purple horse, a house with a smiling sun, a rocket with GRANDAD written along the side in letters that slid downhill. Under them was a note in his careful capitals: FOR WHEN YOU’RE OLD ENOUGH TO THINK THESE ARE SILLY. THEY’RE NOT.

I sat on the floor of the shed for a long time.

When Mum came looking for me, I didn’t hide the box. I handed her the rocket. She looked at it, and at the letters sliding downhill, and something in her face finally opened. We stayed there together until the light went, and neither of us said a word about the clock, which I took home and have never fixed.` },

  { id: 'narrative-promise', title: 'A hard promise', part: 'p2narr', levels: ['compC', 'compS'], target: [350, 450], checklist: CHECK.narrative,
    prompt: 'Write a story in which keeping a promise turns out to be harder than expected. [40]',
    plan: ['Opening: an easy-sounding promise, made lightly.', 'Problem: something small goes wrong, then something stranger.', 'Rising tension: the narrator tries harder and the promise costs more.', 'Turning point: a choice between keeping the promise and something else that matters.', 'Ending: what keeping (or breaking) it teaches the narrator.'],
    modelNote: 'A model opening: carry it on yourself.',
    model: `I had promised Mrs Adeyemi that I would feed her cat for a week. It seemed like the easiest promise in the world. She gave me the key, a list of instructions in handwriting so neat it looked printed, and a tin of biscuits for my trouble. ‘He’s no bother,’ she said. ‘He just likes to be talked to.’

On the first day, the cat was not there.

I filled his bowl anyway and talked to the empty kitchen, feeling foolish. On the second day the food was untouched. On the third day I found the back window open an inch, and on the sill, in the dust, a single muddy pawprint, pointing out.` },

  { id: 'narrative-wrong-stop', title: 'The wrong stop', part: 'p2narr', levels: ['compC', 'compS'], target: [350, 450], checklist: CHECK.narrative,
    prompt: 'Write a story that begins: ‘Nobody noticed when I got off at the wrong stop.’ [40]',
    plan: ['Opening: the line given, then where the narrator is and why it matters.', 'Problem: no phone battery, no timetable, darkness coming.', 'Complication: a meeting, a choice, or a place that is not what it seems.', 'Turning point: the narrator makes a decision that changes things.', 'Ending: getting home, or not, and how the narrator has changed.'],
    modelNote: 'A model opening: carry it on yourself.',
    model: `Nobody noticed when I got off at the wrong stop. That was the first problem. The second was that I didn’t notice either, not until the bus had pulled away in a cloud of grey breath and left me beside a field of wet cabbages in the last of the light.

I checked my phone. Three per cent. I checked the timetable fixed to the pole. Someone had scratched out the times, all of them, so that the only thing left was the name of the stop: Hollow Lane.

I had never heard of Hollow Lane. Behind me, at the end of a track, a single window was lit.` },

  { id: 'narrative-discovery', title: 'A family discovery', part: 'p2narr', levels: ['compC', 'compS'], target: [350, 450], checklist: CHECK.narrative,
    prompt: 'Write a story about a discovery that changes how a character sees someone in their family. [40]',
    plan: ['Opening: how the narrator sees the family member now, in one clear detail.', 'The discovery: an object, a photograph, a letter or an overheard remark.', 'Doubt: the narrator tries to fit it with what they thought they knew.', 'Turning point: they ask, or they see the person in a new way.', 'Ending: one small moment that shows the changed relationship.'],
    modelNote: 'A model opening: carry it on yourself.',
    model: `My father has never cried in front of me, and he has never, as far as I knew, played the piano. So when I found the photograph, I thought at first that it must be someone else.

It was tucked inside a music book in the box marked KITCHEN, which is how my father labels things he does not want to think about. A young man sat at a piano in a hall full of folding chairs, his hands lifted, his eyes closed. He had my father’s ears. He had my father’s terrible jumper. And he was smiling in a way I had never seen my father smile at anything.` },
];

/* Every task, in exam order: each question part's first tasks, then the later ones (desk-more.mjs), a warm-up last. */
const EVERY = [...FIRST, ...more(P, CHECK)];
export const TASKS = PARTS.flatMap((p) => EVERY.filter((t) => t.part === p.id).sort((a, b) => !!a.warmup - !!b.warmup));

/* the Practice Desk task ids that older links and the Planner use; unknown old ids are mapped by kind in desk.js */
export const taskById = (id) => TASKS.find((t) => t.id === id);
export const partById = (id) => PARTS.find((p) => p.id === id);
