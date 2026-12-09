import { comprehensionBank, comprehensionTask } from './comprehension.mjs';
import { languageEssays } from './large-practice.mjs';
import { extraDeskTasks } from './expanded-bank.mjs';
const harbour = `At six on Saturday, the harbour gates were already open. Volunteers had moved the repair workshop indoors after overnight rain. The new hall was harder to find, so Mina chalked arrows on the pavement. By noon, thirty bicycles had been repaired. She counted the untouched bicycles twice before deciding to keep the doors open another hour.

The harbour was usually quiet at that time on a Saturday. This morning chains clicked and wheels turned just inside the hall doors. The volunteers sorted jobs by the tools they needed rather than by the order in which they arrived. A puncture could be dealt with outside if the rain held off, but a bicycle with loose brakes had to stay where there was a stand and enough light to work.

Mina sent a helper back to the gate. Someone who followed the old notice would reach a locked shed and might go home without ever seeing the chalk marks. The arrows helped people who were already on the right pavement, while the helper could catch people arriving from the other direction. That distinction became obvious only when a man came in carrying a wheel under each arm. He had walked past the hall twice.

As the queue shortened, Mina asked what the remaining owners needed by Monday. One had no other way to get to work. Another was happy to leave a bicycle for next week if the team could keep it somewhere dry. The volunteers stopped promising an identical wait to everyone and started giving accurate times. When the last tool was put away, Mina left a notice at the gate explaining where the workshop would meet if it rained again.`;

const library = `The old station library extended its opening hours last winter. Students now have somewhere warm to work after school, and weekend shifts suit readers who work late. A small donation paid for improved lighting, which made the quiet room usable after dark. The library lends tablets as well as books, and its volunteers help people complete online forms. Residents with weak internet connections can reserve a desk. The station location means that people can visit without paying for a second bus journey. Book deliveries reach readers with limited mobility. Rather than charging for every activity, the library offers free workshops and lends tools for simple repairs. Its shelves used to crowd the entrance. They have been rearranged, making it easier to move between sections. The manager calls the service “a second front door into the town”. She welcomes higher attendance but worries that the council may assume the volunteers can maintain the service alone.

At the end of a wet afternoon, the station building fills gradually. A student sits near a socket. A man who used to make his council appointments in person asks for help reading a form on a screen. From the desk the two visits look similar: both people stay for twenty minutes and both borrow something before leaving. They have used the same room for quite different reasons.

There are still limits. The service does not have enough volunteers to deliver books every day, and the small room is busy when several people have booked desks at the same time. On those evenings the manager reminds visitors why the extended hours were introduced: to give people more ways to come, rather than to move the old queue to a later hour.

The library keeps a count of visits but also asks what made each visit possible. The manager wants those replies kept alongside the total when the council reviews the project. She is pleased that the station is becoming part of people’s routines. Her concern is that a fuller room may be read as a promise that the present team can do more with the same resources.`;

const storm = `At the crossing, the river shouldered through the arch, carrying branches like broken oars. The flood gauge was a thin red stitch on the far wall. I could see the village lights trembling in the water, and for a moment it looked as if the village itself were about to come undone. The barrier gave a dry click. I put down my bag and listened.

The bridge keeper, Alma, came from the hut with a lantern. She closed the footpath and called the council. The main road was still open, but waiting there meant missing the last bus. A shopkeeper offered to let passengers wait inside. By midnight the river was falling. Alma suggested putting a painted depth marker on the near wall and arranging a volunteer rota before winter.

I had been sure the closure would be the hardest decision. Once the footpath was closed, though, there was still the problem of what people should do with the next half hour. A notice on the barrier faced the crossing. Anyone coming down from the village saw only the blank back of it. Alma went up to meet the next group instead of waiting for them to reach the water. She left the lantern with me and asked me to keep it pointed at the barrier.

Inside the shop a passenger drew the route to the main road on the back of a receipt. The line wandered across the paper where the pavement narrowed and then stopped at the bus stop. Looking at it, I understood why saying that another road was open had not really answered anyone’s question. The people waiting needed to know when they could leave and whether they would have to stand outside.

By the time we returned to the crossing, the branches had caught against one another below the arch. The river had not stopped moving, but the lights no longer seemed to be breaking apart. Alma picked up the lantern, turned it towards the near wall, and showed me where she would put the new mark. It was somewhere a person could read it without having to step onto the path at all.`;

const market = `Text A · A stallholder
The market closes just as most office workers finish. A trial last summer brought in a younger crowd and gave local musicians a place to play. Extra lighting would cost money, but stallholders could share the bill if the trial ran on Fridays only.

We already pay towards the daytime collection and would contribute to a published end-of-evening check. Some traders can stay only if they know when the last delivery and collection will happen. That is why I would rather agree one evening and publish clear times than allow every stall to decide separately. The visitors we want are those who cannot get here in the day, not simply people who already come on Saturdays.

There should be a record of what the later opening achieves. A busy square and a useful market are not exactly the same. Ask stallholders whether trading covers the extra costs and ask first-time shoppers why the earlier hours did not suit them. If late opening brings people into the market who would otherwise be unable to come, that is a good reason to continue the trial.

Text B · A resident
The summer trial left litter outside our building and made it hard for my father to sleep. The council counted visitors but never asked neighbours what had changed. I would support a shorter trial if stalls faced away from homes and council staff monitored noise and collected rubbish before midnight.

The street made a different impression at six the next morning from the one in the council photographs. The pictures showed lights and people enjoying themselves; by morning paper cups had caught along the railings and delivery vans were trying to use the same space as the cleaners. We were told to send comments through an online form, but several of the older residents did not know that it existed.

I understand why traders want customers who work until late. A shorter trial seems fair if the council also publishes the closing times and asks someone to deal with complaints while the stalls are still open. Test the arrangements first on the part of the square farthest from the flats. A successful evening should mean that traders can earn enough to stay and that people living beside them can still use their homes as usual.`;

export const papers = [
  { id: 'p1', title: 'Reading', markScheme: 'https://www.cambridgeinternational.org/Images/718838-2027-specimen-paper-1-mark-scheme.pdf' },
  { id: 'p2', title: 'Directed Writing & Composition', markScheme: 'https://www.cambridgeinternational.org/Images/718839-2027-specimen-paper-2-mark-scheme.pdf' },
];

const exercises = [
  comprehensionTask('comprehension', 'Comprehension', harbour, [
    ['Why was the repair workshop moved indoors?', 1, 'It had rained overnight.'],
    ['Explain in your own words why the chalk arrows alone were insufficient and how Mina responded.', 4, 'People following the old notice could reach the locked shed and never see the arrows. Mina sent a helper to the gate to redirect people arriving from the other direction.'],
    ['Give two details about what had happened by noon.', 2, 'Thirty bicycles had been repaired. Mina counted the untouched bicycles twice. Accept her decision to extend the session as an alternative.'],
    ['Give two reasons why work on loose brakes had to stay inside the hall.', 2, 'The volunteers needed a bicycle stand and enough light.'],
    ['Explain how the organisers adapted the workshop to different needs. Give three examples and explain why each was useful.', 6, 'The helper redirected people who could miss the arrows; Mina found out which owners needed bicycles by Monday, so urgent jobs could be identified; the team gave accurate times or stored a non-urgent bicycle somewhere dry, so owners could plan. Accept other supported examples.'],
    ['(i) Explain what the man with two wheels had done before reaching the hall [2]. (ii) What does his arrival help Mina and the reader understand about the directions? Explain using the text [3].', 5, 'He had walked past the hall twice while carrying the wheels. His experience makes it clear that signs only help people who see them. A person can get close to the right building and still miss the entrance, making direct help worthwhile.'],
  ]),
  { id: 'summary', paper: 'p1', number: '2(a)', title: 'Selective summary', marks: 15, timing: 18, target: [0,120], source: library,
    prompt: 'Summarise the ways the station library makes its services easier to access. Write in continuous prose, in your own words as far as possible, using no more than 120 words.',
    example: 'Later opening gives students a place to study and lets people who finish work late visit. Better lighting makes the study room usable at night. Visitors can borrow tablets, reserve desks when home internet is poor and get help with digital paperwork. The station location avoids an extra bus fare, and deliveries serve people who struggle to travel. Workshops are free, tools can be borrowed, and visitors can now move between shelves more easily.',
    criteria: [['Reading',10,'Reward a broad, accurate, selective account of access improvements across time, space, cost, technology and outreach. Treat the example as indicative.'],['Writing',5,'Assess concision, grouping and fluent continuous prose in own words. Use the 120-word limit as a task constraint.']] },
  { id: 'attitude', paper: 'p1', number: '2(b)', title: 'Attitude and opinion', marks: 5, timing: 6, source: library,
    prompt: 'How does the manager feel about the library’s growing popularity? Support your explanation with evidence from the text.',
    example: 'She is proud that it has become central to local life. Calling it a “second front door” suggests that people can turn to it as naturally as they would to their own homes. She also worries that popularity might lead the council to overlook the volunteers’ limited capacity.',
    criteria: [['Reading',5,'Reward a clear explanation of the manager’s mixed attitude with relevant textual support. Recognise pride in accessibility and concern about resourcing.']] },
  { id: 'short-language', paper: 'p1', number: '3(a–c)', title: 'Short answers', marks: 10, timing: 13, source: storm,
    prompt: '(a) State the two immediate actions Alma took to manage the danger. [2] (b) What problem did the travellers have, and what help was offered? [3] (c) Use one example from the first paragraph to explain how the writer makes the river seem dangerous. [5]',
    example: '(a) She shut the footpath and contacted the council. (b) They could still use the main road but would miss their last bus. The shopkeeper offered indoor shelter. (c) “Shouldered through” suggests a powerful body forcing itself through a narrow opening. It makes the flood seem capable of pushing aside anything in its path.',
    criteria: [['Immediate actions',2,'One mark each for closing the path and calling the council.'],['Travel and help',3,'One mark each for the main road remaining open, risk of missing the last bus, and indoor shelter.'],['Language analysis',5,'Assess the precision of the quotation and how clearly its effects are developed in context.']] },
  { id: 'language', paper: 'p1', number: '3(d)', title: 'Writer’s effects', marks: 10, timing: 20, target: [200,250], source: storm,
    prompt: 'Choose three powerful words or phrases from the first paragraph, including imagery, and explain how the writer makes the flood seem threatening. Write about 200–250 words.',
    example: 'The river “shouldered through the arch”. This ordinarily describes a person using a shoulder to force a passage. Here the river appears muscular and determined, as if a solid bridge could barely contain it. The branches are “like broken oars”. Oars ought to let a rower control a boat, but these float uselessly downstream. This hints at the loss of human control: the flood has more power than the equipment built to navigate water. When the village seems “about to come undone”, the wording evokes something stitched together that is starting to loosen. The reflection makes this danger visible in miniature. Buildings have not fallen, but the narrator briefly sees an entire community as something fragile. The three images move from direct pressure on the bridge to scattered evidence of damage and then to the possible destruction of a place where people live. The river begins as a force the narrator observes and ends as a threat to the village itself. That progression explains why the narrator stops to listen when the barrier clicks: its small, dry sound suddenly matters after such forceful images.',
    criteria: [['Reading',10,'Judge the quality and range of precise choices, contextual meanings, connotations and effects, including imagery. Credit plausible alternatives. Generic effect labels alone earn limited credit.']] },
  { id: 'extended', paper: 'p1', number: '4', title: 'Extended response', marks: 20, timing: 24, target: [250,300], source: storm,
    prompt: 'Write a report for the local council as Alma. Explain the risks during the flood, how people responded, and what should change before winter. Cover all three points using the source. Write about 250–300 words.',
    example: 'Report on the bridge closure\nThe river was carrying debris through the crossing and the gauge was difficult to read from the near bank. I closed the footpath and contacted the council. Although the main road stayed open, waiting there left passengers at risk of missing the last bus. The nearby shop provided temporary shelter. Before winter, paint a depth marker on our side so that staff can read it without crossing. A volunteer rota would also let the keeper contact the council while someone else directs passengers. Arrange an agreed waiting point with the shopkeeper and publish the diversion before the next flood.',
    criteria: [['Reading',10,'Look for accurate selection, inference and development across risks, actions and future improvements.'],['Writing',10,'Assess coherent sequencing, adaptation into report form, precise expression and appropriate register.']] },
  { id: 'evaluation', paper: 'p2', number: '1(a)', title: 'Source evaluation', marks: 5, timing: 8, source: market,
    prompt: 'Explain how the resident’s wording shows that their support for the market trial is conditional. Use evidence from the text.',
    example: '“I would support” leaves the possibility open, while “if” introduces the changes that must happen first. The resident’s specific demands on noise and litter link their support directly to avoiding a repeat of the first trial.',
    criteria: [['Reading',5,'Reward a clear account of the qualified position with relevant evidence and explanation of wording.']] },
  { id: 'directed', paper: 'p2', number: '1(b)', title: 'Directed writing', marks: 35, timing: 47, target: [250,350], source: market,
    prompt: 'You are writing on behalf of a neighbourhood association. Write a letter to the town council in which you evaluate the ideas in both texts about extending market hours and recommend whether and how the council should proceed. Use your own words and address both parts. Write about 250–350 words.',
    example: `Dear Council Members,

On behalf of the neighbourhood association, I recommend a short Friday trial of later market hours, provided the council publishes clear conditions before it begins. We want a market that people can visit after work and homes where people can sleep.

The stallholder is right that closing at the end of the working day shuts out some potential customers. The earlier trial also suggests that music can bring in visitors who might not otherwise come. That is a reason to test later opening, but a larger crowd on its own tells us little about whether the change benefits the neighbourhood. The council counted visitors last time without asking people nearby what the evening had been like for them. If we repeat the same evaluation, we risk mistaking popularity for success.

The resident’s concerns do not require us to abandon the idea altogether. Moving the stalls away from homes could reduce the disturbance, although a change of layout will achieve little if nobody checks the noise. I propose a four-week Friday trial with an agreed closing time, a named officer to record complaints and a clean-up before staff leave. Stallholders could share the extra lighting costs, but the council should establish who will pay for monitoring before approving the plan.

Please ask stallholders, shoppers and households to report what changes during the trial. If access improves and noise and litter stay manageable, consider extending the arrangement. If the problems recur, return to the current hours while working with traders on a different layout.

Yours faithfully,
Neighbourhood Association Representative`,
    criteria: [['Reading',10,'Assess how well ideas from both texts are selected, developed, weighed and applied to the recommendation.'],['Writing',25,'Assess register, organisation, range and precision of expression, audience engagement and technical accuracy.']] },
  { id: 'directed-workshop-speech', paper: 'p2', number: 'Short practice', title: 'Community workshop · Speech', group: 'Directed writing', marks: 10, timing: 12, target: [90,120],
    source: 'Text A · A volunteer\nThe free repair workshops have helped neighbours share tools and skills. Sessions fill up quickly, and local volunteers would run more if the council provided a room.\n\nText B · A council officer\nA dedicated room would reduce space for other groups. Attendance is high at the first session, but we need to know how many people come back before committing a room every week.',
    prompt: 'You are a workshop participant speaking at a public council meeting. Write a speech weighing the volunteer’s and officer’s views and recommending how the council should support the workshops. Use your own words and write about 90–120 words.',
    example: `Councillors and neighbours, how many useful tools are sitting unused in our cupboards? At the workshop, people share those tools and learn repairs they can do themselves. A full first session shows interest, but the officer is right that it does not tell us whether people will return.

Please offer the volunteers a room once a month for a trial period. That would leave space for other groups while giving the workshops a regular slot. Ask the organisers to record repeat visits and what people learn. Then we can decide whether more sessions would benefit the neighbourhood enough to justify the space.`,
    criteria: [['Reading',5,'Credit accurate use of both views and a reasoned recommendation that addresses the limits of the available evidence.'],['Writing',5,'Credit clear spoken organisation, direct engagement with the public meeting, appropriate register and accurate expression.']] },
  ...[
    ['descriptive', '2', 'Descriptive composition', 'Describe a railway platform just before the first train of the day.', 'The platform clock clicked. Under a lamp, a wet footprint shone for a moment before the light disappeared into morning.'],
    ['descriptive-room', '3', 'Descriptive composition', 'Describe a room immediately after a celebration has ended.', 'A ribbon hung from the lamp like a loose seam. A melting cube tipped into the gap between two abandoned glasses.'],
    ['narrative', '4', 'Narrative composition', 'Write a story titled “The second key”.', 'The first key opened the shed. The second had my name scratched into it, though I had never seen it before.'],
    ['narrative-promise', '5', 'Narrative composition', 'Write a story in which keeping a promise turns out to be difficult.', 'I had promised to leave the package on the step. By the time I reached the house, the name on the door had changed.'],
  ].map(([id,number,title,prompt,example]) => ({ id, paper: 'p2', number, title, marks: 40, timing: 60, target: [350,450], prompt, example,
    criteria: [['Content and structure',16, id.startsWith('descriptive') ? 'Assess developed detail, atmosphere, focal control and deliberate organisation.' : 'Assess developed character, convincing events, deliberate pacing and a satisfying resolution.'], ['Style and accuracy',24,'Assess vocabulary precision, deliberate sentence variety, register, spelling, punctuation and grammar.']] })),
];

// Adapted from the published 2027 specimen mark schemes, version 2.
const shortBands = '4–5: clear and supported. 2–3: some relevant understanding. 1: limited. 0: no creditable content.';
const bandGuides = {
  summary: [
    '9–10: wide, well-selected range. 7–8: competent selection across a good range. 5–6: some range with uneven selection. 3–4: basic understanding of relevant ideas. 1–2: limited understanding. 0: no creditable content.',
    '4–5: clear, fluent, concise and mostly independently phrased. 2–3: generally clear but uneven or sometimes reliant on source wording. 1: unclear or substantially copied. 0: no creditable content.',
  ],
  attitude: [shortBands],
  'short-language': ['', '', shortBands],
  language: ['9–10: precise choices explored for contextual meanings, associations and imagery. 7–8: secure explanations and some analysis. 5–6: relevant choices with mainly straightforward explanations. 3–4: partial or generic explanation. 1–2: mostly irrelevant choices or little explanation. 0: no creditable content.'],
  extended: [
    '9–10: thorough, sustained interpretation and development across the task. 7–8: competent reading and some development. 5–6: sound basic reading with uneven development. 3–4: general understanding with little assimilation. 1–2: minimal engagement. 0: no creditable content.',
    '9–10: effective style, organisation and register. 7–8: mostly clear and appropriate, sometimes effective. 5–6: plain, clear expression. 3–4: inconsistent or awkward. 1–2: unclear expression. 0: no creditable content.',
  ],
  evaluation: [shortBands],
  directed: [
    '9–10: wide range applied with sustained evaluation. 7–8: good range with meaningful development and some evaluation. 5–6: straightforward range and some development. 3–4: brief explicit references with little evaluation. 1–2: minimal or copied. 0: no creditable content.',
    '22–25: subtle, controlled, engaging and highly accurate. 18–21: effective style and organisation with mostly accurate expression. 14–17: sometimes effective with some control. 10–13: inconsistent but generally intelligible. 6–9: limited control. 1–5: unclear expression. 0: no creditable content.',
  ],
};
const compositionBands = [
  '14–16: developed, convincing material and deliberate structure. 11–13: effective development and secure structure. 8–10: clear development and generally coherent structure. 5–7: straightforward content and simple structure. 3–4: limited material and uneven structure. 1–2: minimal or unclear. 0: no creditable content.',
  '21–24: precise vocabulary, purposeful sentence variety, consistent register and high accuracy. 17–20: mostly precise and accurate with range. 13–16: some precision and variety with generally secure control. 9–12: straightforward expression with uneven control. 5–8: limited range and frequent errors. 1–4: substantial imprecision or errors impede meaning. 0: no creditable content.',
];

export const rubricVersion = 'Fresh 0500 practice · 2027 specimen v3 adaptation';
const objectiveMap = {
  comprehension: ['R1','R2','R5'],
  summary: ['R1','R2','R5','W1','W2','W3'],
  attitude: ['R2','R3'],
  'short-language': ['R1','R2','R4'],
  language: ['R1','R2','R4'],
  extended: ['R1','R2','R3','R5','W1','W2','W3','W4'],
  evaluation: ['R3','R4'],
  'directed-workshop-speech': ['R3','W2','W4','W5'],
  directed: ['R1','R2','R3','R5','W1','W2','W3','W4','W5'],
};
const compositionObjectives = ['W1','W2','W3','W4','W5'];

export const tasks = [...exercises, ...comprehensionBank(), ...extraDeskTasks, ...languageEssays()].map(task => {
  const bands = task.marks === 40 ? compositionBands : bandGuides[task.id]
    ?? (task.id.startsWith('section-0500-directed-') ? bandGuides.directed : []);
  return {
    ...task,
    objectives: task.objectives ?? objectiveMap[task.id] ?? compositionObjectives,
    criteria: task.criteria.map(([name, max, guidance], index) =>
      [name, max, [guidance, bands[index]].filter(Boolean).join(' ')]),
  };
});

export function countWords(value) {
  return (value.match(/[\p{L}\p{N}]+(?:[’'-][\p{L}\p{N}]+)*/gu) || []).length;
}
