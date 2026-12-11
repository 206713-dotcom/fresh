import * as standard from './trained-marker.js?v=prepared-answers-1';

export * from './trained-marker.js?v=prepared-answers-1';

function previewEnabled() {
  try {
    return localStorage.getItem('ecbiz-economics-discussion-preview') === 'true';
  } catch {
    return false;
  }
}

export async function evaluate(question, answer, report = () => {}) {
  if (question?.marks !== 8 || question.diagram || !answer?.trim() || answer.length > 1800 ||
      !previewEnabled() || standard.writtenAnswerLimit(question, answer) === 0) {
    return standard.evaluate(question, answer, report);
  }
  let grade;
  try {
    const preview = await import('./discussion-preview.mjs?v=1');
    await standard.unload();
    const score = await preview.scoreDiscussion(question, answer, report);
    const checked = score > 0 ? await standard.scoreWrittenAnswer(question, answer, report) : null;
    grade = checked && checked.score <= score ? checked : {
      score, provisional: true,
      feedback: score === 0 ? 'The discussion preview found no creditable material.'
        : 'The trained discussion preview estimated ' + score + ' of 8 marks.'
    };
  } catch {
    report('The discussion preview is unavailable. Using the standard marker…');
    return standard.evaluate(question, answer, report);
  }
  return standard.review(question, answer, { ...grade, discussionPreview: true }, report);
}

