import * as standard from './trained-marker.js?v=model-answer-1';

export * from './trained-marker.js?v=model-answer-1';

function previewEnabled() {
  try {
    return localStorage.getItem('ecbiz-economics-discussion-preview') === 'true';
  } catch {
    return false;
  }
}

export async function evaluate(question, answer, report = () => {}) {
  if (question?.marks !== 8 || question.diagram || !answer?.trim() || answer.length > 1800 || !previewEnabled()) {
    return standard.evaluate(question, answer, report);
  }
  let score;
  try {
    const preview = await import('./discussion-preview.mjs?v=1');
    await standard.unload();
    score = await preview.scoreDiscussion(question, answer, report);
  } catch {
    report('The discussion preview is unavailable. Using the standard marker…');
    return standard.evaluate(question, answer, report);
  }
  const feedback = score === 0 ? 'The discussion preview found no creditable material.' :
    'The trained discussion preview estimated ' + score + ' of 8 marks.';
  return standard.review(question, answer, { score, provisional: true, discussionPreview: true, feedback }, report);
}
