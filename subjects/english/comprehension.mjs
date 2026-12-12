import { scenarios } from './bank-scenarios.mjs';
import { imageNotes } from './bank-image-notes.mjs';
import { passage } from './expanded-bank.mjs';

const objectives = ['R1', 'R2', 'R5'];

export function comprehensionParts(s, variant = 0) {
  const first = variant & 1
    ? ['Who assessed the situation when the original plan was interrupted?', 1, s.name + '.']
    : [`What interrupted preparations for “${s.title}”?`, 1, s.problem + '.'];
  const middle = variant & 2
    ? [`Using your own words, explain why the helpers had to communicate the new plan and how the revised plan helped them respond to questions.`, 4,
      'Some newcomers had missed the discussion and the old instructions still described an outdated plan. The helpers could explain what was now available and give practical directions based on a shared decision.']
    : [`Using your own words, explain why people arriving separately might have been confused and how the two steps taken by ${s.name} helped.`, 4,
      `They missed the discussion and the instructions mixed current and outdated information. ${s.name} first ${s.check}, then ${s.action}. Credit one mark per distinct point, with the actions paraphrased where possible.`];
  const ending = variant & 4
    ? ['Explain what the organisers could find out by collecting the three kinds of information suggested in the final paragraph. Use evidence from the text.', 6,
      'What people heard shows whether they received accurate instructions; who stayed shows who could use the arrangement; gaps in the information show what the next team needs to communicate. Award one mark for each detail and one for each explanation.']
    : [`Explain how ${s.name}’s response was useful, why it was only a partial success, and why the record should cover more than the improvement. Use details from the text.`, 6,
      `The change helped because ${s.benefit}. Even so, ${s.limit}. A record needs to include the people who left, the information they received and any gaps, so future teams know which parts of the response actually made the improvement possible. Credit up to two marks for each strand.`];
  return [
    first,
    middle,
    [`Give two things ${s.name} did in response to the disruption.`, 2, `${s.name} ${s.check}; ${s.name} ${s.action}. One mark each.`],
    ['Give two different opinions the helpers expressed about what to tell people.', 2, 'One wanted people to move on and receive an explanation later. The other felt people would wait more patiently if they knew why.'],
    ending,
    [`Reread “${s.image}”. (i) Explain in your own words what is happening literally [2]. (ii) Explain what one word or phrase makes the reader picture and why it suits the situation [3].`, 5,
      `(i) Credit an accurate plain-language description of what is depicted. (ii) ${imageNotes[s.id]} Credit a precise choice, contextual meaning and a developed effect.`],
  ];
}

export function comprehensionTask(id, title, source, parts, group) {
  return {
    id, title, source, group, paper:'p1', number:'1(a–f)', marks:20, timing:25, objectives,
    prompt:parts.map(([question, marks], i) => `(${'abcdef'[i]}) ${question}${i === 5 ? '' : ` [${marks}]`}`).join('\n'),
    example:parts.map(([, , answer], i) => `(${'abcdef'[i]}) ${answer}`).join('\n\n'),
    criteria:parts.map(([, marks, answer], i) => [`Part ${'abcdef'[i]}`, marks, answer]),
  };
}

export function comprehensionBank() {
  const group = 'Question 1 · Comprehension (A–F)';
  return scenarios.flatMap(s => {
    const source = passage(s);
    return Array.from({length:8}, (_, variant) => comprehensionTask(
      `comprehension-${s.id}-${variant + 1}`, `${s.title} · Set ${variant + 1}`, source, comprehensionParts(s, variant), group));
  });
}
