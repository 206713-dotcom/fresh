import { scenarios } from './bank-scenarios.mjs';
import { passage } from './expanded-bank.mjs';
import { comprehensionParts, comprehensionTask } from './comprehension.mjs';
import { imageNotes } from './bank-image-notes.mjs';
import { languageSource } from './large-practice.mjs';

function summarySource(s) {
  return `The volunteers behind ${s.title.toLowerCase()} wanted the next event to be easier to attend. At the previous one, ${s.problem}. It was the sort of interruption people remembered long after forgetting how well the programme itself had gone. ${s.name} argued that the next event needed improvements people would notice before they even arrived.

This time, the programme gives a telephone number as well as a website. It can be collected in large print from the library, and a short version is available at bus stops. The organisers have staggered arrival times so that visitors do not all queue at once. People can still turn up without a booking, but group leaders are asked to reserve a slot if they expect to bring more than six visitors. There is a separate sheltered waiting area with seats, and someone checks it regularly instead of leaving visitors to find a member of staff.

The organisers moved the welcome desk to the entrance and made a map showing step-free routes as well as shortcuts. They allow a companion to come in free. They also arranged for the first session to be interpreted and kept an earlier slot for people who cannot stay after dark. A volunteer calls ahead if the advertised arrangements change. At the end, visitors can make suggestions on paper or by telephone rather than having to complete a form online.

I am glad we made these changes. One visitor told me she had spent less time finding the entrance than she used to spend deciding whether to set out at all. But that single account cannot tell us how well the arrangements work for everyone. There is still no evening bus, the interpreter has only been booked for part of the day, and someone needs to pay for the extra staff next year. I want the project to continue, and I would rather it kept a few promises that it can reliably fulfil than announced five more services it may be unable to sustain.`;
}

function narrativeSource(s) {
  return `1. I had promised to help with ${s.title.toLowerCase().replace(/^the /, '')} before anyone else arrived. Then ${s.problem}. I was halfway through repeating the usual instructions when I realised nobody was moving. ${s.image}. For a moment I felt absurdly attached to the plan, as if keeping the paper dry could make everything written on it come true.

2. ${s.name} ${s.check}, then ${s.action}. Nobody shouted instructions across the space. Instead, ${s.name} explained the change to the first two people and waited while they turned and passed it on. I offered to explain what had gone wrong. “First tell them where they're going,” ${s.name} said, handing me the old notice. I folded it so only the useful half was showing.

3. Outside, voices ricocheted between people who had heard entirely different versions of the same news. The queue kinked and tightened like a rope pulled from both ends. An unanswered question hung in the air; each new arrival seemed to catch it and hand it on. I tried to raise my voice, then stopped when I saw that the person nearest me was straining to hear somebody behind me.

4. At the new meeting point there was a patch of stillness. The first clear direction cut a narrow window through the noise. Conversations dropped to a murmur, and people began untying themselves from the queue in ones and twos. The folded notice, damp at the edges, seemed suddenly less like an apology and more like a small door I could hold open.

5. Afterwards, ${s.benefit}. Still, ${s.limit}. We could not put that right during the session, but we could avoid passing it on as a surprise. Before I went home I copied the revised instructions onto a clean sheet and left space at the bottom for whatever the next person needed to add. I had come expecting to deliver a finished plan; I left having learned how much trouble a little room to change it could save.`;
}

const summaryKey = 'Credit any ten eligible points: phone and website; large print; information at bus stops; staggered arrivals; walk-ins; group booking; sheltered seating; staffed waiting area; desk at entrance; step-free routes; free companion; interpreting; earlier session; calls about changes; paper or phone feedback. Award up to five writing marks for concise, connected prose in the student’s own words.';
const effectsKey = 'Paragraph 3: “ricocheted” suggests the news bouncing unpredictably; the rope simile conveys opposing pressures and a line tightening; “hung” and “catch it” make uncertainty seem impossible to avoid. Paragraph 4: “cut a narrow window” suggests a limited but useful break in confusion; “untying” reverses the rope image; the notice becomes a “small door”, suggesting practical access and the narrator’s willingness to help. Credit other supported readings.';
const writingForms = [
  ['a letter', 'the committee responsible for the next event'],
  ['a speech', 'a meeting of residents and organisers'],
  ['an article', 'readers of a community magazine'],
  ['an email', 'the person coordinating the next event'],
];

export function additionalMocks(compositionGuide) {
  const reading = scenarios.map((s, i) => {
    const b = scenarios[(i + 17) % scenarios.length];
    const c = scenarios[(i + 33) % scenarios.length];
    const q1 = comprehensionTask('', '', '', comprehensionParts(s, i % 8));
    return {
      id:`reading-${s.id}`, kind:'p1', title:`${i + 2} · ${s.title}`,
      sources:{A:passage(s), B:summarySource(b), C:narrativeSource(c)},
      questions:[
        {id:'1', source:'A', marks:20, title:'1(a–f) · Comprehension', prompt:q1.prompt, review:q1.example},
        {id:'2a', source:'B', marks:15, title:'2(a) · Selective summary', limit:120,
          prompt:'Summarise the steps the organisers took to make the next event more accessible. Use continuous prose and your own words as far as possible. Write no more than 120 words.',
          review:summaryKey},
        {id:'2b', source:'B', marks:5, title:'2(b) · Attitude',
          prompt:'What is the writer’s attitude towards continuing the changes? Explain the writer’s position using details from the final paragraph.',
          review:'Credit satisfaction that the changes helped a visitor, caution about relying on a single account, recognition of continuing barriers and costs, and a preference for sustainable promises. Reward explanations anchored in the writer’s wording.'},
        {id:'3abc', source:'C', marks:10, title:'3(a–c) · Short language questions',
          prompt:`(a) State what interrupted the original plan and name the person who responded in paragraph 2. [2]
(b) Explain in your own words what “ricocheted”, “straining” and “murmur” mean here. [3]
(c) Reread paragraph 1. Explain how the writer presents the moment the plan starts to fail. Refer to two details. [5]`,
          review:`(a) ${c.problem}; ${c.name}. (b) Bounced back and forth; making an effort; a low sound of voices. (c) ${imageNotes[c.id]} Other evidence includes the contrast between repeating the usual instructions and people failing to move, or the narrator treating the written plan as if it could control events.`},
        {id:'3d', source:'C', marks:10, title:'3(d) · Writer’s effects', target:'200–250 words',
          prompt:'Explain how the writer uses language to contrast the confusion outside in paragraph 3 with the new meeting point in paragraph 4. Choose three examples from each paragraph, including imagery. Write about 200–250 words.',
          review:effectsKey},
        {id:'4', source:'C', marks:20, title:'4 · Extended response', target:'250–300 words',
          prompt:`As the narrator, write a report about “${c.title}” for the people running the next session. Explain what went wrong, how the response helped, and what the team should do differently next time. Use your own words and write about 250–300 words.`,
          review:`Reading /10: develop the initial disruption (${c.problem}), the steps taken and their impact (${c.benefit}), and the remaining issue (${c.limit}). Draw on the different announcements, the folded notice and the narrator’s revised instructions. Writing /10: organise a clear report for the next team with practical recommendations and an appropriate register.`},
      ],
    };
  });

  const writing = scenarios.map((s, i) => {
    const [form, audience] = writingForms[i % writingForms.length];
    const [a, b] = languageSource({...s, role:'a visitor', concern:'people who miss the first announcement',
      object:'announcement', comment:'I heard about the change only after I had decided to leave.'}).split('\n\nText B · Account from a visitor\n');
    return {
      id:`writing-${s.id}`, kind:'p2', title:`${i + 2} · ${s.title}`,
      sources:{A:a.replace(/^Text A[^\n]*\n/, ''), B:b},
      questions:[
        {id:'1a', source:'B', marks:5, title:'1(a) · Source evaluation',
          prompt:'Explain how the visitor’s account challenges the organiser’s view of the recovery. In your answer, comment on the distinction between solving the immediate problem and repeating the response.',
          review:`Credit the visitor’s late discovery of the change; the gap between people who stayed and those who left; the remaining limitation (${s.limit}); and the visitor’s argument for checking whether the arrangement could be repeated reliably.`},
        {id:'1b', source:'both', marks:35, title:'1(b) · Directed writing', target:'250–350 words',
          prompt:`Write ${form} for ${audience} evaluating the response in “${s.title}”. Explain which steps should be retained, which concerns matter most and how success should be judged next time. Use ideas from both texts, in your own words, and write about 250–350 words.`,
          review:`Reading /10: evaluate the response (${s.check}; ${s.action}), the benefit (${s.benefit}) and the unresolved issue (${s.limit}). Weigh the visitor’s experience and develop a testable recommendation. Writing /25: adapt form, structure and register for ${audience}.`},
        {id:'composition', marks:40, title:'2–5 · Composition', target:'350–450 words', options:[
          `2 · Describe the setting of “${s.title}” shortly before it opens to the public.`,
          `3 · Describe a place at the moment something changes. Use this image as a starting point: “${s.image}”.`,
          `4 · Write a story in which the main character has to respond when ${s.problem}.`,
          `5 · Write a story that begins with ${s.name} hearing two conflicting versions of what happened.`,
        ], review:compositionGuide},
      ],
    };
  });
  return [...reading, ...writing];
}
