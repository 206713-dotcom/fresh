// Cambridge 0470 practice rubrics. Paper 2 ladders are adaptations for the site's own
// document questions; Cambridge's actual Paper 2 levels depend on the individual question.
const paperOneRecall = 'A fact is one distinct accurate detail relevant to the exact question. Credit a genuinely new elaboration, and accept paraphrase and valid alternatives.';
const explanation = 'A developed explanation must show how or why the named factor produced the outcome. Specific support means accurate contextual evidence that strengthens that link.';
export const rubrics = {
  'p1-describe': {
    max: 4, levels: [[0, 0], [1, 1], [2, 2], [3, 3], [4, 4]],
    guidance: paperOneRecall + ' Identify up to four distinct facts. A general introduction, restatement or example outside the requested dates earns no point.'
  },
  'p1-explain': {
    max: 6, levels: [[0, 0], [1, 1], [2, 3], [4, 5], [6, 6]],
    guidance: explanation + ' Separate a general relevant point, identified reasons, and fully explained reasons. One supported explanation can reach 5; two distinct developed reasons reach 6.'
  },
  'p1-evaluate': {
    max: 10, levels: [[0, 0], [1, 1], [2, 3], [4, 6], [7, 9], [10, 10]],
    guidance: explanation + ' Code each developed explanation for the stated case as explanation and each distinct developed alternative as counter. Credit the highest judgement only when it explicitly weighs the explained cases.'
  },
  'p2-compare': {
    max: 7, levels: [[0, 0], [1, 1], [2, 2], [3, 4], [5, 6], [7, 7]],
    guidance: 'L1 attempted comparison; L2 provenance or unmatched content; L3 compares a specific detail in both sources; L4 develops agreements and differences or compares a substantiated common overall message; L5 develops a supported comparison of the overall viewpoints, including their material qualification or difference. For an 8-mark comparison, the top level is 8; L4 can run to 7.'
  },
  'p2-purpose': {
    max: 8, levels: [[0, 0], [1, 1], [2, 2], [3, 4], [5, 6], [7, 8]],
    guidance: 'L1 a generic observation; L2 relevant context or a source paraphrase; L3 explains its message or why the event mattered at the time; L4 explains an intended effect on the audience with context or source detail; L5 connects message, intended effect, audience and specific timing with source support. Describing what it says is not explaining why it was produced.'
  },
  'p2-crosscheck': {
    max: 8, levels: [[0, 0], [1, 1], [2, 2], [3, 4], [5, 6], [7, 8]],
    guidance: 'L1 generic reaction; L2 paraphrase, context or provenance alone; L3 valid explanation based mainly on one source; L4 uses both sources to substantiate a comparison that answers the question; L5 evaluates a source using contextual knowledge, purpose or corroboration to explain the comparison and give a supported verdict.'
  },
  'p2-utility': {
    max: 8, levels: [[0, 0], [1, 1], [2, 2], [3, 4], [5, 6], [7, 8]],
    guidance: 'L1 generic usefulness claim; L2 relevant content or provenance without a link to usefulness; L3 explains what the source reveals for the enquiry; L4 evaluates a specific strength or limitation using origin, purpose, context or corroboration; L5 reaches a supported judgement of usefulness for this exact enquiry, weighing the strength and limitation or the relative usefulness of named sources.'
  },
  'p2-synthesis': {
    max: 9, levels: [[0, 0], [1, 1], [2, 2], [3, 5], [6, 9]],
    guidance: 'L1 relevant background only; L2 references sources without testing the claim; L3 uses identifiable source detail to test the claim on one side; L4 uses source detail to test it on both sides. Within L4, consider the breadth and depth of supported source use and pertinent source evaluation. A list of source letters is insufficient.'
  },
  'p4-account': {
    max: 15, levels: [[0, 0], [1, 5], [6, 10], [11, 15]],
    guidance: 'L1 isolated relevant knowledge with limited focus; L2 describes some relevant developments with mostly accurate support and some structure; L3 directly covers the main developments with consistent accurate detail in a logical sequence. This is an account: an argument or judgement is not required.'
  },
  'p4-discuss': {
    max: 25, levels: [[0, 0], [1, 5], [6, 10], [11, 15], [16, 20], [21, 25]],
    guidance: 'L1 general knowledge and limited focus; L2 assertions about significance with little development; L3 explains one facet; L4 explains multiple facets, with any judgement partly supported; L5 uses well-supported explanations of multiple facets and reaches a clear, evidenced judgement about their relative importance.'
  }
};

export function makeHistoryTask(paper, part, context = {}) {
  const { marks, letter, prompt, guidance } = part;
  let type;
  if (paper === '1') type = { 4: 'p1-describe', 6: 'p1-explain', 10: 'p1-evaluate' }[marks];
  if (paper === '2') {
    type = { a: 'p2-compare', b: 'p2-purpose', c: 'p2-crosscheck', d: 'p2-utility', e: 'p2-synthesis' }[letter];
    if (letter === 'd' && /^Compare\b/i.test(prompt)) type = 'p2-compare';
  }
  if (paper === '4') type = marks === 15 ? 'p4-account' : marks === 25 ? 'p4-discuss' : undefined;
  if (!rubrics[type] || (marks !== rubrics[type].max && !(type === 'p2-compare' && marks === 8))) {
    throw new Error('Unknown History practice rubric.');
  }
  return { type, marks, prompt, guidance, ...context };
}

export function levelsFor({ type, marks }) {
  return type === 'p2-compare' && marks === 8
    ? [[0, 0], [1, 1], [2, 2], [3, 4], [5, 7], [8, 8]]
    : rubrics[type].levels;
}
