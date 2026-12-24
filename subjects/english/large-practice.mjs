import { scenarios } from './bank-scenarios.mjs';

export const essayCount = 400;
export const quizCount = 5000;
export const languageSections = {
  reading: 'Reading',
  directed: 'Directed writing',
  description: 'Descriptive writing',
  narrative: 'Narrative writing',
};
export const literatureSections = {
  poetry: 'Poetry',
  prose: 'Prose',
  drama: 'Drama',
  unseen: 'Unseen literature',
};

const witnesses = [
  ['a visitor', 'access', 'wait', 'I nearly turned back before finding help.'],
  ['a volunteer', 'staffing', 'queue', 'We managed this time because someone stayed late.'],
  ['a first-time organiser', 'instructions', 'notice', 'I had assumed everyone knew where to go.'],
  ['a regular attendee', 'continuity', 'schedule', 'The new arrangement worked, but it changed my plans.'],
  ['a nearby resident', 'local impact', 'noise', 'Nobody had told us what would happen outside.'],
  ['an observer', 'evidence', 'record', 'One successful afternoon tells us very little about next week.'],
  ['a budget officer', 'cost', 'estimate', 'Before repeating this, I would ask who pays for it.'],
  ['a group leader', 'clear communication', 'message', 'My group heard two different versions of the plan.'],
  ['a returning participant', 'reliability', 'delay', 'I would come again if I knew what to expect.'],
  ['a duty manager', 'risk', 'report', 'The remaining problem belongs in the handover.'],
];

const sentence = text => text[0].toUpperCase() + text.slice(1) + '.';

function caseAt(index) {
  const scenario = scenarios[index % scenarios.length];
  const [role, concern, object, comment] = witnesses[Math.floor(index / scenarios.length)];
  return { ...scenario, role, concern, object, comment };
}

export function languageSource(s) {
  return `Text A · Organiser’s account
During preparations, ${s.problem}. ${s.image}. The programme had been circulated in advance, so those who arrived early were expecting to follow the printed instructions. The immediate difficulty was to respond without making people guess what the new arrangements meant for them.

${s.name} first ${s.check}, then ${s.action}. Those were separate decisions. The first established what could still be done; the second changed what people actually had to do. Some participants were able to adapt immediately, while others needed an explanation before they could decide whether to wait. A clear update also meant that helpers could give the same answer instead of improvising different instructions.

The result was that ${s.benefit}. That was worth recording, especially since an abandoned session would have offered no help to those already there. For another occasion, the organisers could nominate someone to check arrangements before the busiest period and keep a short record of what changed. A good plan needs a way to explain a decision as well as a way to make one.

Text B · Account from ${s.role}
“${s.comment}” What the organiser saw as a practical recovery could look different to someone who had already made plans around the original arrangements. The report confirms that ${s.limit}. A positive outcome for those who stayed does not tell us whether the people who left, or who never arrived, could have taken part.

Future plans should account for ${s.concern}. Before repeating the arrangement, I would ask people at different stages of the event what they understood and when they heard it. A brief record of the ${s.object} could help someone reconstruct the sequence later. It would also distinguish two questions that tend to become confused: did the response solve the immediate problem, and would it work again without the same people stepping in?

I would keep what helped and change one thing at a time. Give people a reliable place to check the latest information and agree who will respond if the arrangement fails. Then compare similar occasions before deciding whether the change deserves to become permanent.`;
}

function literatureSource(section, s) {
  const image = s.image[0].toLowerCase() + s.image.slice(1);
  if (section === 'poetry') return `Before we moved, ${image}.
We waited for a word from ${s.name}.
The minutes had no edges then,
just the small noises of people
pretending that waiting was a kind of work.

Someone opened a hand, then closed it.
Someone began to explain
what everyone had understood yesterday.
A voice ran ahead of the speaker
and found that nobody was following.

Then came the ${s.object}.

For a moment we all looked
in the same direction.
It was such a little thing
to hold so many eyes.

Afterwards, ${s.benefit};
we had something to put beside the word success.
The voices became voices again.
People remembered where they were going.

I stayed long enough to hear
the place when it was no longer ours.
There was room at last to move,
but I could not forget what still needed doing.`;
  if (section === 'drama') return `[At the entrance. ${s.image}. ${s.name} looks towards the door. The other speaker waits just outside.]

${s.name.toUpperCase()}: We can begin again. I ${s.action}.
${s.role.toUpperCase()}: ${s.comment}
${s.name.toUpperCase()}: At least ${s.benefit}.

[The door opens a little. Neither speaker goes through it.]

${s.role.toUpperCase()}: You keep telling me what happened after you decided. I am trying to tell you what it was like before anyone told us.
${s.name.toUpperCase()}: If I had waited until everyone understood, we would still be standing here.
${s.role.toUpperCase()}: We are still standing here.

[${s.name} looks down at the ${s.object}, then turns it towards the other speaker.]

${s.name.toUpperCase()}: Here. Can you see it now?
${s.role.toUpperCase()}: Yes. Ask somebody on the other side of the door if they can.
${s.name.toUpperCase()}: There is nobody there.
${s.role.toUpperCase()}: There was.

[They listen. A small sound outside could be someone returning, or the door shifting on its hinge.]

${s.name.toUpperCase()}: Shall I leave it open?
${s.role.toUpperCase()}: That depends. Is that an invitation or are you waiting for me to go?

[A pause. Neither moves. ${sentence(s.limit)}]`;
  if (section === 'unseen') return `The ${s.object} was the first thing I noticed. ${s.image}. ${s.name} said ${s.benefit}, and at first that seemed enough. I liked the sound of a story with a clean ending. It meant I could hear the rest without having to decide which details mattered.

I stood where I could see the people who had been there from the beginning. They seemed to move with the confidence of a group who had already discussed what to do. I took their silence for agreement. Later, I remembered a hand raised briefly and then lowered, as if the person had realised no one was waiting for their answer.

Then I heard ${s.role} say, “${s.comment}” The comment sounded small in the noise around us. I expected ${s.name} to answer immediately, but instead there was a space in which someone farther away could be heard asking what had happened. Two people gave almost the same reply. They differed about when it had happened, and for the person asking, that turned out to be the important part.

On the way out I looked back for the ${s.object}. From where I stood then, I could see why I had noticed it immediately, and why somebody coming from the other direction might never have seen it at all. I had been describing the whole place from one convenient corner. Only afterwards did I learn that ${s.limit}.`;
  return `${s.image}. ${s.name} had already ${s.check} and ${s.action}. Surely that would be enough. There was satisfaction in a sequence that could be repeated aloud: first this, then that. A person hearing it later would know exactly why the decision had seemed reasonable.

The place looked different once people began to move again. Sounds that had seemed urgent became ordinary. Someone picked up the ${s.object}, considered it, and set it down in almost the same place. ${s.name} was about to say something reassuring, but the face of the person nearest the door made the words feel premature.

Then ${s.role} said, “${s.comment}” The words lingered after everyone left. They were not especially loud. What made them difficult to forget was that they had arrived just when it seemed safe to stop thinking about what had happened. ${s.name} rehearsed an answer silently. In each version the first half was a defence, the second an admission that the defence answered a slightly different question.

Afterwards it was possible to put things away and leave the place more or less as it had been. It was also possible to tell the story without the interruption, provided nobody asked what another person might have seen from the doorway. That seemed, suddenly, a fairly large thing to leave out. There had been a result: ${s.benefit}. Even so, ${s.limit}.`;
}

const forms = [
  ['letter', 'a neighbourhood representative', 'the organiser'],
  ['speech', 'a participant', 'a public meeting'],
  ['article', 'a local reporter', 'readers of a local magazine'],
  ['email', 'a volunteer', 'the project coordinator'],
  ['letter', 'a visitor', 'the council’s events officer'],
  ['speech', 'a group leader', 'other participants'],
  ['article', 'a student reporter', 'the school community'],
  ['email', 'a duty manager', 'the next shift leader'],
];
const descriptiveFocus = [
  'just before people arrive', 'at the moment activity stops', 'from the edge of the scene',
  'as people begin to leave', 'during a sudden change of atmosphere', 'from two contrasting viewpoints',
  'through changing sounds', 'after the last person has left',
];
const narrativeFocus = [
  'someone must choose between helping and keeping a promise',
  'a small oversight has an unexpected consequence',
  'someone changes their mind after hearing another account',
  'a decision taken in haste needs to be put right',
  'an ordinary object becomes unexpectedly important',
  'a misunderstanding changes what two people do next',
  'help arrives from an unexpected person',
  'a plan succeeds at a cost the main character did not expect',
];

export function languageEssays() {
  return Object.entries(languageSections).flatMap(([section, group]) =>
    Array.from({ length: essayCount }, (_, index) => {
      const s = caseAt(index);
      const focus = Math.floor(index / scenarios.length);
      const id = `section-0500-${section}-${index + 1}`;
      const title = `${s.title} · ${focus + 1}`;
      if (section === 'reading' || section === 'directed') {
        const [form, role, audience] = forms[focus];
        const reading = section === 'reading';
        return {
          id, title, group: `Section bank · ${group}`, paper: reading ? 'p1' : 'p2',
          number: 'Section practice', marks: reading ? 20 : 35, timing: 40,
          target: [250, 350], source: languageSource(s),
          prompt: reading
            ? `You are ${role}. Write a ${form} for ${audience} about ${s.title.toLowerCase()}. Explain what changed, how people responded and what remained unresolved, using details from both accounts. Write 250–350 words.`
            : `You are ${role}. Write a ${form} for ${audience} about ${s.title.toLowerCase()}. Evaluate both accounts and recommend a justified next step, taking ${s.concern} into account. Use your own words and write 250–350 words.`,
          example: reading
            ? `After the interruption, ${s.name} ${s.check} and then ${s.action}. This helped because ${s.benefit}. The second account qualifies that result: ${s.limit}. A complete response would develop why the limitation matters for ${s.role} and organise the details for ${audience}.`
            : `The case for keeping the arrangement is that ${s.benefit}. However, ${s.limit}. A sensible next step is a limited repeat with a clear check on ${s.concern}. Explain what evidence would justify retaining the arrangement before recommending a permanent change.`,
          objectives: reading ? ['R1','R2','R5','W1','W2','W4'] : ['R3','R5','W2','W4','W5'],
          criteria: [
            ['Reading', 10, reading ? 'Credit accurate selection, inference and development across all three instructions.' : 'Credit evaluation of both accounts, weighing implications and developing a justified recommendation.'],
            ['Writing', reading ? 10 : 25, 'Assess organisation, the assigned form, audience, register and technical accuracy.'],
          ],
        };
      }
      const descriptive = section === 'description';
      return {
        id, title, group: `Section bank · ${group}`, paper: 'p2', number: 'Section practice',
        marks: 40, timing: 60, target: [350, 450], objectives: ['W1','W2','W3','W5'],
        prompt: descriptive
          ? `Describe a scene inspired by “${s.title}” ${descriptiveFocus[focus]}. Write 350–450 words.`
          : `Write a story set around “${s.title}” in which ${narrativeFocus[focus]}. Write 350–450 words.`,
        example: descriptive
          ? `${s.image}. Begin with a small detail in the foreground, then shift to what can be seen or heard farther away. Let the contrast carry the atmosphere.`
          : `When ${s.problem}, ${s.name} ${s.check}. Build the next decision from what this check reveals, then show a consequence that tests whether the choice was worthwhile.`,
        criteria: [
          ['Content and structure', 16, descriptive ? 'Assess atmosphere, specific detail and purposeful shifts in focus.' : 'Assess motivation, development, turning point and consequences.'],
          ['Style and accuracy', 24, 'Assess precise vocabulary, sentence control, register and technical accuracy.'],
        ],
      };
    }));
}

const literatureAngles = {
  poetry: ['opening image', 'movement from “we” to “I”', 'placing the object on its own line', 'contrast between result and feeling', 'the ending', 'sequence of images', 'the speaker’s perspective', 'the change after waiting'],
  prose: ['opening image', 'narrative perspective', 'placement of the spoken comment', 'contrast between expectation and outcome', 'the closing sentence', 'the order of events', 'the character’s response to the comment', 'the setting and mood'],
  drama: ['opening stage direction', 'the reply to the first speech', 'the final pause', 'contrast between what is said and what is shown', 'the last stage direction', 'the order of the speeches', 'the relationship between the speakers', 'what the audience anticipates'],
  unseen: ['opening detail', 'the narrator’s first impression', 'the spoken interruption', 'contrast between first and later impressions', 'the ending', 'the timing of new information', 'the narrator’s limited knowledge', 'how the setting establishes uncertainty'],
};

const variedEssayPrompts = {
  poetry: [
    ["What does the opening image make you expect, and how does the last line complicate that impression?", "Set the first image beside the speaker’s final hesitation."],
    ["Compare the effect of the collective voice at the start with the individual voice at the end.", "Trace the change from ‘we’ to ‘I’ and explain what it does to the speaker’s relationship with the group."],
    ["Consider the short line beginning ‘Then came’. What does its position make the reader notice?", "Look at what the speakers were waiting for and why the new detail breaks that pattern."],
    ["To what extent does the poem present the practical outcome as a success?", "Distinguish the reported improvement from the feeling with which the poem ends."],
    ["Why might the poem end with an unresolved thought? Develop a reading of the last line in context.", "Return to details the speaker remembers or cannot put aside."],
    ["Trace the movement from the first line to the object that appears later. How does the change in focus work?", "Compare a descriptive detail with the much shorter line that introduces the object."],
    ["What does the poem reveal about the speaker’s attitude towards the group?", "Compare how the speaker initially includes themselves with what only they voice at the end."],
    ["Explore how waiting shapes the movement and pace of this poem.", "Compare what happens before and after the moment introduced by ‘Then’."],
  ],
  prose: [
    ["Explain how the first image prepares the reader for the way the episode ends.", "Choose a detail from the opening image and test the impression it creates against the final sentence."],
    ["Whose perspective does the passage bring closest to the reader, and how does that affect our judgment?", "Compare the certainty of ‘Surely’ with the more complicated account that follows."],
    ["What changes when another voice interrupts the account? Discuss the effect of the spoken comment.", "Compare what the character thinks will happen with the concern raised by the other speaker."],
    ["‘The character’s confidence is understandable but incomplete.’ How far do you agree?", "Set the actions the character has already taken beside what those actions leave unresolved."],
    ["How does the closing sentence qualify the impression left by the preceding sentence?", "Analyse the transition into ‘Even so’ and explain how it changes the weight of the reported result."],
    ["Why does the writer reveal the events in this order? Explain how that sequence shapes the reader’s response.", "Consider how the earlier actions, the interruption and the result would feel if told in a different order."],
    ["What does the lingering effect of the spoken comment suggest about the character’s situation?", "Pay attention to the time that passes and to what the passage leaves unstated."],
    ["Explore the relationship between setting and mood. Where does the atmosphere change most noticeably?", "Use precise evidence from the setting and compare it with the mood after the conversation."],
  ],
};

export function literatureEssayTopic(section) {
  return {
    title: literatureSections[section] + ' · Original practice',
    questions: Array.from({ length: essayCount }, (_, index) => {
      const s = caseAt(index);
      const variant = Math.floor(index / scenarios.length);
      const angle = literatureAngles[section][variant];
      const varied = variedEssayPrompts[section]?.[variant];
      return {
        skill: literatureSections[section] + ' · ' + s.title,
        markPaper: section,
        passage: literatureSource(section, s),
        prompt: varied ? varied[0] + ` Refer to “${s.title}”.` : `In this extract, “${s.title}”, how does the writer use ${angle.startsWith('the ') ? angle : 'the ' + angle} to shape your response to the situation? Support your interpretation with precise details from the passage.`,
        hint: varied?.[1] || `Consider the contrast between the practical improvement (${s.benefit}) and the doubt that remains. Select evidence relevant to ${angle} and explain what changes for the reader or audience.`,
      };
    }),
  };
}

function readingItems(s, other) {
  return [
    ['What interrupted the plans?', s.problem, other.problem, s.limit, 'The organiser states the interruption at the start.'],
    ['What did the organiser do first?', s.check, s.action, other.check, 'The order is explicit in the organiser’s account.'],
    ['What did the organiser do after that first check?', s.action, s.check, other.action, 'The second action follows the check.'],
    ['What result supports the claim that the response helped?', s.benefit, s.limit, other.benefit, 'This is the actual benefit reported in Text A.'],
    ['Which detail shows that the response only partly helped?', s.limit, s.benefit, other.limit, 'Text B identifies a problem that remained.'],
    ['Which detail would you quote to discuss how the scene is pictured?', s.image, s.problem, s.check, 'The description of the scene provides language to analyse.'],
    ['What should future plans account for according to Text B?', s.concern, other.concern, 'Nobody’s experience', 'Text B names the concern explicitly.'],
    ['How does Text B develop the account?', 'It adds a perspective and a remaining problem.', 'It repeats the organiser’s account in full.', 'It proves that the improvement never happened.', 'The two accounts can both be true.'],
    ['Which is the most balanced summary?', `Although ${s.benefit}, ${s.limit}.`, sentence(s.benefit), sentence(s.limit), 'A balanced summary includes the improvement and the limitation.'],
    ['What can be inferred from the check preceding the action?', `${s.name} took a precaution before acting.`, `${s.name} acted before gathering information.`, `${s.name} left immediately.`, 'The order supports a cautious or deliberate interpretation.'],
  ];
}

function directedItems(s, other) {
  return [
    ['Which detail should a recommendation account for to avoid overstating success?', s.limit, s.image, other.problem, 'The unresolved issue qualifies the benefit.'],
    ['Which evidence supports retaining some part of the arrangement?', s.benefit, s.limit, other.benefit, 'This is the improvement recorded in the first account.'],
    ['What should a follow-up proposal measure?', s.concern, other.concern, 'The length of the article', 'The second account identifies this as relevant to future plans.'],
    ['Which opening best suits a short report for the organiser?', `This report evaluates the response to ${s.title.toLowerCase()} and proposes a next step.`, 'You lot will never believe what happened.', 'Once upon a time, a stranger appeared.', 'A report opens with a clear purpose and suitable register.'],
    ['Which sentence evaluates the response?', `The improvement matters, but ${s.limit}, so a repeat needs safeguards.`, `The organiser says ${s.benefit}.`, `${s.name} ${s.check}.`, 'Evaluation uses the detail to reach a reasoned judgment.'],
    ['Which approach best uses the two accounts?', 'Compare what each account can establish before deciding.', 'Give the second account priority because it comes last.', 'List both accounts without connecting them to the decision.', 'The task calls for comparison that informs the recommendation.'],
    ['Which information can be attributed to Text B?', s.comment, sentence(s.check), sentence(s.image), 'The quoted witness is introduced in Text B.'],
    ['What would make the recommendation actionable?', `Say who will monitor ${s.concern} and how it will affect the decision.`, 'Repeat the original claim more forcefully.', 'Leave any next step to the reader.', 'The reader needs an action and a decision criterion.'],
    ['How should the writer handle a plausible different view?', 'Acknowledge it, then explain how it affects the recommendation.', 'Omit it to keep the recommendation confident.', 'Treat it as a fact that disproves the first account.', 'Weighing a credible objection makes the judgment stronger.'],
    ['Which conclusion is supported by the accounts?', 'Test whether the benefit can be kept while addressing the limitation.', 'Repeat the plan indefinitely because one benefit was reported.', 'Assume the limitation makes every benefit irrelevant.', 'A conditional next step follows from the mixed evidence.'],
  ];
}

function compositionItems(s, other, descriptive) {
  const opening = sentence(s.image);
  return [
    ['Which opening supplies a specific image?', opening, sentence(s.benefit), 'Everything looked strange.', 'A concrete image gives the reader something to picture.'],
    ['Which detail belongs to this setting?', s.image, other.image, other.problem, 'The detail appears in the supplied material.'],
    ['Which detail could establish what disrupts the scene?', s.problem, s.benefit, other.problem, 'This event interrupts the preparations.'],
    ['Which action could establish that the character paused to assess the situation?', s.check, s.action, other.action, 'The check precedes the practical response.'],
    ['Which detail would let an ending keep a problem unresolved?', s.limit, s.benefit, other.benefit, 'The unresolved problem prevents an implausibly neat ending.'],
    ['Which choice best fits the intended form?', descriptive ? 'Move from a small sensory detail to a wider view.' : 'Develop a choice that changes what the character does next.', descriptive ? 'Summarise the events in chronological order without detail.' : 'Describe the place at length without developing an action.', 'List techniques used in the draft.', descriptive ? 'Description can be structured through changes in attention.' : 'Narrative structure makes choices and consequences matter.'],
    ['Which line could be developed to avoid a generic setting?', opening, 'It was nice.', 'A place was there.', 'Specific details give a starting point for development.'],
    ['Which plan gives the writing the clearest progression?', descriptive ? 'Start with a close detail, widen the view, and return to an altered detail.' : 'Establish a motive, develop the turning point, and show its consequence.', 'Introduce unrelated events in every paragraph.', 'Repeat the opening description with synonyms.', 'Each stage changes what the reader notices or understands.'],
    ['How could the writer use the quoted comment?', descriptive ? 'Let a nearby voice briefly interrupt the sensory impression.' : 'Let the comment challenge the character’s assumption and affect the next decision.', 'Treat the comment as proof that everyone agrees.', 'Insert it without identifying a speaker or purpose.', 'Speech can influence atmosphere or action when its placement has a purpose.'],
    ['Which approach best serves the final paragraph?', descriptive ? 'Return to a detail whose appearance or significance has changed.' : 'Show how the turning point changes what someone does or understands.', 'Add a new unrelated setting without development.', 'Explain every device used in the writing.', 'An ending earns its place by developing the passage.'],
  ];
}

function literatureItems(section, s, other) {
  const drama = section === 'drama';
  const poetry = section === 'poetry';
  const prose = section === 'prose';
  const feature = drama ? 'The last stage direction' : poetry ? 'The move from “we” to “I”' : prose ? 'The shift from “Surely” to “Even so”' : 'The phrase “Only afterwards”';
  const effect = drama ? 'It allows the audience to see hesitation after the optimistic speech.'
    : poetry ? 'It moves from a shared experience to a more private response.'
    : prose ? 'It sets initial confidence against a limit the narrator cannot dismiss.'
    : 'It delays important information and revises the narrator’s first judgment.';
  return [
    ['Which detail points to a practical improvement?', s.benefit, s.limit, other.benefit, 'The passage distinguishes an improvement from what remains unresolved.'],
    ['What is the effect of the final shift?', effect, 'It proves that the characters agree about everything.', 'It shows that the opening situation never changes.', `${feature} changes how we understand the outcome.`],
    ['Which feature most directly creates that shift?', feature, 'A flashback to childhood', 'A switch to a completely new setting', 'The change can be located in the wording or stage action.'],
    ['Which reading best accounts for the ending?', 'Success is qualified by a more doubtful or uneasy response.', 'The initial success resolves every concern.', 'The characters dismiss the earlier events as imaginary.', 'The final movement introduces an unresolved element.'],
    ['What is the contribution of the opening image?', 'It gives the setting a perceptible quality before the response is explained.', 'It supplies an objective total of all the results.', 'It guarantees a happy ending.', 'Sensory selection shapes expectations before the outcome is known.'],
    ['Which phrase most clearly describes the shift in focus?', poetry ? 'From a group to an individual speaker' : drama ? 'From words to what the audience sees' : prose ? 'From an expected result to a complication' : 'From immediate perception to later understanding', 'From an older narrator to a childhood flashback', 'From a rural scene to a city scene', 'The change is formal as well as thematic.'],
    ['Which response explains a method and its effect?', effect, `The scene is about ${s.title.toLowerCase()}.`, 'The writer uses structure and language.', 'It connects a choice to a specific effect.'],
    ['What does the order of ideas encourage the reader or audience to do?', 'Reconsider the optimistic detail in light of the ending.', 'Ignore what comes after the opening image.', 'Assume the setting no longer matters.', 'Later information changes the significance of the earlier material.'],
    ['Which pair of concerns is most useful for interpreting the passage?', 'Practical success and lingering uncertainty', 'Childhood and ageing', 'Competition and public reward', 'The passage places a reported gain beside a difficulty or doubt.'],
    ['Which approach would make an analytical paragraph strongest?', `Use a brief detail from the opening and explain how ${feature.toLowerCase()} changes its significance.`, 'List the events and finish by naming a technique.', 'State the author’s intentions without citing the passage.', 'Precise evidence supports a defensible interpretation.'],
  ];
}

export function quizQuestion(course, section, index) {
  const s = caseAt(Math.floor(index / 10));
  const other = caseAt((Math.floor(index / 10) + scenarios.length + 1) % (scenarios.length * witnesses.length));
  const item = course === 'literature' ? literatureItems(section, s, other)[index % 10]
    : section === 'reading' ? readingItems(s, other)[index % 10]
    : section === 'directed' ? directedItems(s, other)[index % 10]
    : compositionItems(s, other, section === 'description')[index % 10];
  const [prompt, answer, first, second, explanation] = item;
  const correct = (index + Math.floor(index / 10)) % 3;
  const options = [first, second];
  options.splice(correct, 0, answer);
  return {
    title: s.title, prompt, options, correct, explanation,
    passage: course === 'literature' ? literatureSource(section, s) : languageSource(s),
  };
}
