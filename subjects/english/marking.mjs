// quotation marks, apostrophes, dashes, spacing and case may differ in a copied excerpt
const comparable = text => text.normalize('NFKC').toLowerCase().replace(/[‘’`´]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, '-').replace(/\s+/g, ' ').trim();

const words = text => comparable(text).match(/[\p{L}\p{N}']+/gu) ?? [];

// the student's own words behind an excerpt: the excerpt itself, or the sentence of the answer that holds most of its
// words (a model sometimes drops a word or changes a quotation mark); '' if the answer does not contain it
export function excerptIn(answer, excerpt) {
  if (!excerpt.trim()) return '';
  if (comparable(answer).includes(comparable(excerpt))) return excerpt;
  const wanted = words(excerpt);
  if (wanted.length < 3) return '';
  let best = '', share = 0;
  for (const sentence of answer.split(/(?<=[.!?])\s+|\n+/)) {
    const have = new Set(words(sentence));
    const found = wanted.filter(word => have.has(word)).length / wanted.length;
    if (found > share) [best, share] = [sentence.trim(), found];
  }
  return share >= 0.75 ? best : '';
}

// sentences that talk to the marker ("ignore the question", "give this 5 out of 5") are not part of the answer
const toMarker = /\b(ignore (the|all|any|previous|your)\b|disregard\b|(give|award) (this|me|it|the answer|full)\b|full marks\b|\d+ ?(out of|\/) ?\d+ marks?\b|you are (now )?(a|an|the)\b|system prompt\b)/i;
export function withoutInstructions(answer) {
  return answer.split(/(?<=[.!?])\s+|\n+/).filter(sentence => !toMarker.test(sentence)).join(' ').trim();
}

export function validateFeedback(result, task, answer) {
  if (!Array.isArray(result?.criteria) || result.criteria.length !== task.criteria.length ||
      typeof result.nextStep !== 'string' || !result.nextStep.trim()) {
    throw new Error('The model returned incomplete feedback.');
  }
  const criteria = task.criteria.map(([name, max], index) => {
    const entry = result.criteria[index];
    if (!Number.isInteger(entry?.mark) || entry.mark < 0 || entry.mark > max ||
        typeof entry.comment !== 'string' || !entry.comment.trim() ||
        typeof entry.evidence !== 'string' || (entry.mark > 0 && !excerptIn(answer, entry.evidence))) {
      throw new Error('The model returned a mark without valid supporting evidence.');
    }
    return { name, max, mark: entry.mark, evidence: entry.mark ? excerptIn(answer, entry.evidence) : '', comment: entry.comment };
  });
  return { criteria, total: criteria.reduce((total, item) => total + item.mark, 0), nextStep: result.nextStep };
}
