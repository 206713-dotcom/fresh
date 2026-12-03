import { scenarios } from './bank-scenarios.mjs';
import { imageNotes } from './bank-image-notes.mjs';

// Each new account has a distinct intervention, outcome, limitation and image.
const extraScenarios = [
  ['The seed exchange', 'Mina', 'two seed trays lost their labels', 'matched the packets to the stock list', 'set the unidentified packets on a separate table', 'visitors could still swap labelled seeds', 'the unlabelled seeds could not be distributed',
    'The empty stakes stood like tiny signposts to nowhere', '“Signposts to nowhere” makes the stakes look as if they should guide people, although the missing labels make them useless.'],
  ['The rooftop screening', 'Joel', 'a gust tore one corner of the screen', 'tested the wind in the stairwell', 'moved the projector into the sheltered courtyard', 'the final film could still be shown', 'the courtyard had room for fewer seats',
    'The loose corner snapped its teeth at the sky', '“Snapped its teeth” gives the cloth a sharp, repeated movement and makes the gust feel aggressive.'],
  ['The repair café', 'Ari', 'the workbench lamp failed halfway through the session', 'tested the socket with a spare bulb', 'moved delicate repairs beside the front window', 'the volunteers could finish the small repairs', 'large appliances could not be moved safely',
    'The late light laid a thin blade across the bench', '“Thin blade” makes the light seem narrow and sharply edged, so the reader can picture the limited working area.'],
  ['The canal exhibition', 'Noor', 'damp warped the display boards overnight', 'tested which boards would still stand', 'hung the surviving photographs from the railings', 'visitors saw the main photographs', 'several captions could no longer be read',
    'The boards bowed like wet playing cards', '“Wet playing cards” makes the stiff boards appear weak and curled, emphasising how completely the damp has altered them.'],
  ['The lunchtime concert', 'Eva', 'a drill drowned out the rehearsal', 'asked the builders when the quietest break would be', 'moved the shortest pieces into that gap', 'the audience heard the opening acts clearly', 'the final group had to perform after lunch',
    'The drill chewed through the first chord', '“Chewed through” gives the noise a destructive quality, as if it breaks the music into pieces.'],
  ['The school print room', 'Malik', 'the binding machine caught the corner of a booklet', 'unplugged the machine and checked the paper guide', 'bound the remaining copies by hand', 'the first group received its booklets', 'the second group had to share copies',
    'The trapped paper poked out like a white tongue', 'The image of a “white tongue” makes the paper seem conspicuous against the machine and turns a small fault into a vivid detail.'],
  ['The early produce stall', 'Ines', 'ice made the usual unloading ramp unsafe', 'tested the side entrance for grip', 'carried the light crates in through that entrance', 'the fruit stall opened on time', 'the heavier crates remained in the van',
    'The ramp wore a clear coat of glass', 'The “coat of glass” makes the ice look thin and almost invisible, which helps explain why the ramp is deceptively dangerous.'],
  ['The costume fitting', 'Sofia', 'a box of fasteners went missing before the fitting', 'checked the spare costumes for unused fasteners', 'pinned the unfinished seams temporarily', 'the cast could rehearse in costume', 'the costumes still needed permanent fastenings',
    'Loose threads trailed from the sleeves like roots', 'The “roots” comparison makes the threads appear tangled and trailing, drawing attention to the unfinished work.'],
  ['The cycle lesson', 'Tom', 'a puddle covered the markings in the training yard', 'walked the remaining dry strip to check its width', 'laid out a shorter route with cones', 'beginners could practise starting and stopping', 'there was no room for the turning exercise',
    'The cones floated orange in the reflected sky', '“Floated” blurs the boundary between the cones and their reflections, bringing out how much of the yard is covered by water.'],
  ['The town archive', 'Leila', 'a ceiling drip reached the display shelving', 'checked which folders had dry edges', 'moved the dry folders to a separate cabinet', 'the oldest records were protected', 'the public desk could lend out fewer folders',
    'Each drop struck the tray like a single plucked note', 'The “plucked note” comparison makes individual drops distinct and audible, drawing attention to the regular drip.'],
  ['The community kitchen', 'Ava', 'the main oven stopped heating before service', 'checked the temperature in the smaller oven', 'switched the menu to dishes that could finish on the hob', 'everyone who had booked received a meal', 'there was no spare capacity for walk-in guests',
    'The cold oven door was a square of dark water', 'The “dark water” metaphor makes the door look still and unlit, reinforcing the absence of heat and activity.'],
  ['The clay workshop', 'Samir', 'overnight frost cracked some of the drying bowls', 'tapped the remaining rims to check for damage', 'set out soft clay for visitors to repair their pieces', 'the class could complete the repair demonstration', 'the repaired pieces could not be fired that day',
    'Hairline cracks ran like little rivers from the rims', '“Little rivers” draws the eye along the fine, spreading cracks and makes the damage easy to picture.'],
  ['The station book swap', 'Nell', 'a burst pipe soaked the boxes beside the entrance', 'checked the higher shelves for dry books', 'shifted the surviving books to the ticket hall', 'commuters could still take a book', 'the children’s picture books were too wet to use',
    'The wet pages folded in on themselves like petals at dusk', 'The petals comparison suggests the pages curl together gradually, turning water damage into a close visual detail.'],
  ['The park astronomy evening', 'Ilya', 'low cloud covered the part of the sky needed for the demonstration', 'checked whether the western sky was clear', 'set up the telescopes on the other side of the park', 'visitors could still observe the Moon', 'the group missed the planned view of Saturn',
    'The cloud hung across the hill like a low grey curtain', '“Curtain” makes the cloud appear to block the view as a solid screen would, underscoring the limits of the change in location.'],
].map(([title,name,problem,check,action,benefit,limit,image,imageNote]) =>
  ({title,name,problem,check,action,benefit,limit,image,imageNote}));

const imageNote = scenario => scenario.imageNote ?? imageNotes[scenario.id];

const sentence = text => text[0].toUpperCase() + text.slice(1) + '.';
const response = s => s.name + ' ' + s.action + '.';
const precaution = s => s.name + ' ' + s.check + '.';

function evidence(s) {
  return `${s.title}
${sentence(s.problem)} ${precaution(s)} ${response(s)} ${sentence(s.benefit)} ${sentence(s.limit)}
“${s.image}.”`;
}

const exercises = {
  comprehension: (a,b) => [
    ['Which pair identifies the original disruption in each account, in order?',
      [a.problem, b.problem], [a.limit, b.problem], [a.problem, b.benefit],
      'A disruption sets the events in motion. A benefit or remaining problem comes after the response.'],
    ['Which pair is the strongest evidence that both organisers assessed the situation before acting?',
      [precaution(a), precaution(b)], [response(a), response(b)], [a.limit, b.limit],
      'The initial checks show what each organiser did to understand the situation before responding.'],
    ['Which details support the inference that both responses helped in some way?',
      [a.benefit, b.benefit], [a.problem, b.benefit], [a.benefit, b.limit],
      'Use the reported results to establish what improved. An initial or remaining problem cannot establish that.'],
    ['Which pair explains why neither response was a complete solution?',
      [a.limit, b.limit], [a.benefit, b.limit], [a.limit, b.problem],
      'Both details describe what was still unresolved after the response.']
  ],
  summary: (a,b) => [
    ['The summary question asks what triggered each response. Which pair belongs?',
      [a.problem,b.problem], [a.image,b.problem], [a.problem,b.limit],
      'The question asks for causes. A sensory description or limitation serves a different purpose.'],
    ['Which pair gives two distinct results for a summary of what improved?',
      [a.benefit,b.benefit], [a.benefit,a.benefit], [a.limit,b.benefit],
      'Keep the two outcomes and omit repetition or points outside the summary focus.'],
    ['A summary must include both actions and omit preparatory checks. Which is the best selection?',
      [response(a),response(b)], [precaution(a),response(b)], [response(a),precaution(b)],
      'Both selected details need to describe the response itself. The checks came before those actions.'],
    ['Which combined note preserves one gain and one unresolved issue from each account?',
      [`${a.benefit}, though ${a.limit}`,`${b.benefit}, though ${b.limit}`],
      [a.benefit,b.benefit], [a.limit,b.limit],
      'A balanced summary retains both the gain and its qualification for each account.']
  ],
  language: (a,b) => [
    [`Which commentary accurately analyses the quoted wording in both accounts?`,
      [imageNote(a),imageNote(b)], [imageNote(b),imageNote(a)], [a.image,b.image],
      'Match the explanation to the actual wording in each account. Repeating the evidence leaves the effect unexplained.'],
    [`Which pairing selects a vivid quotation from ${a.title.toLowerCase()} and explains the choice in ${b.title.toLowerCase()}?`,
      [a.image,imageNote(b)], [a.problem,imageNote(b)], [a.image,b.image],
      'A vivid quotation gives you a precise image to analyse. An explanation then identifies the impression the wording creates.'],
    ['Which pair selects exact wording in both accounts for an analysis of how the places look, sound or feel?',
      [a.image,b.image], [a.problem,b.image], [a.image,b.limit],
      'The quoted sensory lines give you deliberate language choices to unpack in both accounts.'],
    [`In a paragraph on ${a.title.toLowerCase()}, which pairing connects the quoted evidence to a specific reading?`,
      [a.image,imageNote(a)], [a.image,imageNote(b)], [a.image,'The writer uses effective words.'],
      'The analysis has to fit the quoted words and describe the particular impression they create.']
  ],
  extended: (a,b) => [
    ['Which pair transforms the accounts accurately into the organisers’ first-person reports?',
      [`I ${a.action}.`,`I ${b.action}.`], [response(a),response(b)], [`I ${b.action}.`,`I ${a.action}.`],
      'Adapt the viewpoint while keeping the action attributed to the correct person.'],
    ['Which pair belongs under “Action taken” in two reports?',
      [response(a),response(b)], [precaution(a),precaution(b)], [sentence(a.limit),sentence(b.limit)],
      'Report the practical step in this section. The earlier checks and follow-up issues belong under other headings.'],
    ['Which pair would support a plausible follow-up request from each organiser?',
      [a.limit,b.limit], [a.image,b.image], [a.limit,b.benefit],
      'A follow-up request should develop a remaining issue that the source supports.'],
    ['A report must cover a check, an action and a result. Which plans meet all three requirements?',
      [`${a.check} → ${a.action} → ${a.benefit}`,`${b.check} → ${b.action} → ${b.benefit}`],
      [`${a.check} → ${a.image}`,`${b.check} → ${b.image}`],
      [`${a.action} → ${a.benefit}`,`${b.action} → ${b.benefit}`],
      'A complete plan assigns distinct evidence to each part of the brief.']
  ],
  directed: (a,b) => [
    ['Which evidence should a recommendation weigh before calling both responses successful?',
      [`${a.benefit}; ${a.limit}`,`${b.benefit}; ${b.limit}`], [a.benefit,b.benefit], [a.limit,b.limit],
      'A defensible judgment weighs what worked alongside what remained unresolved.'],
    ['Which pair would support retaining one part of each arrangement on a trial basis?',
      [a.benefit,b.benefit], [a.image,b.image], [a.benefit,b.problem],
      'Observed benefits support retaining part of the response. They do not establish that the entire plan should become permanent.'],
    ['Which points should the decision-makers address before repeating the arrangements?',
      [a.limit,b.limit], [a.benefit,b.benefit], [a.image,b.limit],
      'Unresolved problems give the decision-makers concrete issues to address in a follow-up.'],
    ['Which pair frames an appropriate purpose for two formal recommendations?',
      [`Review ${a.title.toLowerCase()} and propose safeguards.`,`Review ${b.title.toLowerCase()} and propose safeguards.`],
      [a.image,b.image], [`Celebrate ${a.title.toLowerCase()}.`,`Ignore the problem at ${b.title.toLowerCase()}.`],
      'A recommendation should establish its purpose and move towards a practical decision.']
  ],
  descriptive: (a,b) => [
    ['Which pair offers specific openings for two descriptive pieces?',
      [a.image,b.image], [a.benefit,b.benefit], [a.limit,b.image],
      'A sensory image offers a point of focus early in a description.'],
    ['Which events could become disruptions in two stories based on the accounts?',
      [a.problem,b.problem], [a.benefit,b.benefit], [a.image,b.problem],
      'A disruption gives each character an immediate problem to respond to.'],
    ['Which evidence supplies a turning point driven by each character’s decision?',
      [response(a),response(b)], [a.image,b.image], [a.problem,b.problem],
      'The practical decisions change what happens next. The problems establish the situation that prompts those decisions.'],
    ['Which pair uses a conjunction to join complete clauses and express a contrast?',
      [`${sentence(a.benefit).slice(0,-1)}, but ${a.limit}.`,`${sentence(b.benefit).slice(0,-1)}, but ${b.limit}.`],
      [`${sentence(a.benefit).slice(0,-1)}, ${a.limit}.`,`${sentence(b.benefit).slice(0,-1)}, ${b.limit}.`],
      [`Although ${a.benefit}.`,`Although ${b.benefit}.`],
      'A comma and “but” can connect the clauses and make the contrast clear. A comma alone creates a splice, while an isolated “although” clause is a fragment.']
  ],
};

export const techniqueSetSize = 4;
const originalSetCount = 200;
const additionalSetCount = {
  comprehension:84, summary:84, language:83, extended:83, directed:83, descriptive:83,
};

export function techniqueSetCount(topic) {
  return originalSetCount + additionalSetCount[topic.task];
}

export function techniqueSet(topic, setIndex) {
  if (setIndex === 0) return {context:'', items:topic.questions};
  const index = setIndex - 1;
  let first, second;
  if (setIndex < originalSetCount) {
    first = scenarios[index % scenarios.length];
    const offset = 1 + Math.floor(index / scenarios.length) * 11;
    second = scenarios[(index + offset) % scenarios.length];
  } else {
    const added = setIndex - originalSetCount;
    first = extraScenarios[added % extraScenarios.length];
    const companion = (added % extraScenarios.length) + Math.floor(added / extraScenarios.length) * 7;
    second = scenarios[companion % scenarios.length];
  }
  return {
    context: evidence(first) + '\n\n' + evidence(second),
    items: exercises[topic.task](first, second).map(([prompt, answer, firstWrong, secondWrong, reason], position) => {
      const correct = (index + position) % 3;
      const options = [firstWrong, secondWrong];
      options.splice(correct, 0, answer);
      return [prompt, options.map(pair => pair.join(' / ')), correct, reason];
    }),
  };
}
