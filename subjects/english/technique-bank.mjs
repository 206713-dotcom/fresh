import { scenarios } from './bank-scenarios.mjs';
import { imageNotes } from './bank-image-notes.mjs';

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
      [imageNotes[a.id],imageNotes[b.id]], [imageNotes[b.id],imageNotes[a.id]], [a.image,b.image],
      'Match the explanation to the actual wording in each account. Repeating the evidence leaves the effect unexplained.'],
    [`Which pairing selects a vivid quotation from ${a.title.toLowerCase()} and explains the choice in ${b.title.toLowerCase()}?`,
      [a.image,imageNotes[b.id]], [a.problem,imageNotes[b.id]], [a.image,b.image],
      'A vivid quotation gives you a precise image to analyse. An explanation then identifies the impression the wording creates.'],
    ['Which pair selects exact wording in both accounts for an analysis of how the places look, sound or feel?',
      [a.image,b.image], [a.problem,b.image], [a.image,b.limit],
      'The quoted sensory lines give you deliberate language choices to unpack in both accounts.'],
    [`In a paragraph on ${a.title.toLowerCase()}, which pairing connects the quoted evidence to a specific reading?`,
      [a.image,imageNotes[a.id]], [a.image,imageNotes[b.id]], [a.image,'The writer uses effective words.'],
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

export const techniqueTotal = 800;
export const techniqueSetSize = 4;

export function techniqueSet(topic, setIndex) {
  if (setIndex === 0) return {context:'', items:topic.questions};
  const index = setIndex - 1;
  const first = scenarios[index % scenarios.length];
  const offset = 1 + Math.floor(index / scenarios.length) * 11;
  const second = scenarios[(index + offset) % scenarios.length];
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
