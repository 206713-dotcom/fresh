/* EcBiz Economics local AI marker (subjects/economics/trained-marker.js): the parsing and post-processing that
 * turn the small model's reply into a student's mark and feedback. The replies below are real ones from the
 * browser that used to fail with "Marking didn't finish" or "The mark was invalid". No model is loaded here. */
import test from 'node:test';
import assert from 'node:assert/strict';

const { markingSteps: s } = await import('../subjects/economics/trained-marker.js');

const saving = {
  prompt: 'Explain two reasons why households may save part of their income.', marks: 4, context: '',
  scheme: 'Award up to 4 marks: 1 mark for each of two distinct relevant points and 1 for a linked explanation of each.\n\n' +
    '• Uncertainty about future income → precautionary saving provides an emergency fund → essential spending can continue after a loss of income.\n' +
    '• A future large purchase → saving accumulates funds → households can avoid some borrowing costs.\n' +
    '• Interest on deposits → postponing current consumption earns a return → future purchasing power may increase.',
  note: 'Accept other valid, relevant economic reasoning. Do not credit the same point twice.'
};
const fullAnswer = 'Uncertainty about future income, so precautionary saving provides an emergency fund. As a result, essential spending can continue after a loss of income.\n\n' +
  'A future large purchase, so saving accumulates funds. As a result, households can avoid some borrowing costs.';
const strongAnswer = 'One reason is to have money for emergencies. If someone loses their job, the savings let the family keep paying for food and bills.\n\n' +
  'Another reason is to earn interest. Putting money in the bank gives a return, so the household can afford more things in the future.';
const offTopic = 'My favourite football team won the cup last weekend and we celebrated with pizza and a movie at my friend’s house.';
// A model's mark counts only as far as its credits quote the student (subjects/economics/tests/marking-evidence.test.mjs):
// these are credits that do, one per mark.
const fullCredits = [
  { criterion: 'Precautionary saving', evidence: 'Uncertainty about future income' },
  { criterion: 'Linked: emergency fund', evidence: 'precautionary saving provides an emergency fund' },
  { criterion: 'Future large purchase', evidence: 'A future large purchase' },
  { criterion: 'Linked: avoids borrowing costs', evidence: 'households can avoid some borrowing costs' }
];
const strongCredits = [
  { criterion: 'Precautionary saving', evidence: 'money for emergencies' },
  { criterion: 'Linked: spending continues after a job loss', evidence: 'the savings let the family keep paying for food and bills' },
  { criterion: 'Interest on deposits', evidence: 'to earn interest' },
  { criterion: 'Linked: future purchasing power', evidence: 'the household can afford more things in the future' }
];

test('readGrade reads clean JSON, code fences and surrounding chatter', () => {
  assert.deepEqual(s.readGrade('{"score": 3, "feedback": "Both reasons are stated.", "credits": []}', 4),
    { score: 3, feedback: 'Both reasons are stated.', credits: [], recovered: false });
  assert.equal(s.readGrade('```json\n{"score": 2, "feedback": "x y z w"}\n```', 4).score, 2);
  assert.equal(s.readGrade('Here is the mark: {"score": "4", "feedback": "Fully linked."} Hope this helps.', 4).score, 4);
});

test('readGrade recovers the score from the real scrambled replies', () => {
  const a = s.readGrade('{"score": 4, "one: linked explanation of each", None, None}', 4);
  assert.equal(a.score, 4);
  assert.equal(a.feedback, '');
  assert.equal(a.recovered, true);
  const b = s.readGrade('{"score": 4, "oneFeedback": "Both reasons are explained with a linked consequence.", "credits": None}', 4);
  assert.equal(b.score, 4);
  assert.equal(b.feedback, 'Both reasons are explained with a linked consequence.');
  assert.deepEqual(b.credits, []);
  const c = s.readGrade('{"score": 2, "feedback": "Explain the second reason.", "credits": [{"criterion": "Precautionary saving", "evidence": "money for emergencies"}], True}', 4);
  assert.equal(c.score, 2);
  assert.equal(c.feedback, 'Explain the second reason.');
  assert.equal(c.credits.length, 1);
  assert.equal(s.readGrade("{'score': 1, 'feedback': None,}", 2)?.score ?? s.readGrade('{"score": 1, "feedback": None,}', 2).score, 1);
});

test('readGrade rejects replies with no usable score, or a score above the cap', () => {
  for (const raw of ['', 'I cannot mark this.', '{"feedback": "Good answer."}', '{"score": 5, "feedback": "Over the cap."}',
    '{"score": -1}', '{"score": 2.5}', '{"score": "four"}']) assert.equal(s.readGrade(raw, 4), null, raw);
});

test('a usable score without feedback still gives a mark and a short, specific comment', () => {
  const grade = s.readGrade('{"score": 4, "one: linked explanation of each", None, None}', 4);
  // the scrambled reply lost its credits, so nothing it claims is quoted from the student: no marks, and a comment saying so
  const lost = s.finishGrade(saving, fullAnswer, grade);
  assert.equal(lost.score, 0);
  assert.match(lost.feedback, /No creditable point/);
  assert.deepEqual(lost.credits, []);
  // with its credits the same reply earns its mark, and the missing feedback is written for it
  const result = s.finishGrade(saving, fullAnswer, { ...grade, credits: fullCredits });
  assert.equal(result.score, 4);
  assert.match(result.feedback, /full marks/);
  assert.equal(result.credits.length, 4);
});

test('the score stays within the cap and the verified mark-scheme result wins when it is at least as high', () => {
  assert.equal(s.finishGrade(saving, fullAnswer, { score: 9, feedback: '', credits: [...fullCredits, { criterion: 'Extra', evidence: 'saving accumulates funds' }] }).score, 4);
  const verified = { score: 3, feedback: 'Credited: a; b; c.', credits: [], provisional: true };
  assert.equal(s.finishGrade(saving, fullAnswer, { score: 2, feedback: 'x', credits: fullCredits }, verified), verified);
  assert.equal(s.finishGrade(saving, fullAnswer, { score: 4, feedback: '', credits: fullCredits }, verified).score, 4);
});

test('credits must quote the student; an invented point earns no credit line', () => {
  const grade = { score: 2, feedback: 'Explain the second reason.', credits: [
    { criterion: 'Precautionary saving', evidence: 'money for emergencies' },
    { criterion: 'Interest on deposits', evidence: 'postponing current consumption earns a return' }, // not in the answer
    { criterion: 'Question restated', evidence: 'save part of their income' },
    { criterion: '', evidence: 'earn interest' }
  ] };
  const result = s.finishGrade(saving, strongAnswer, grade);
  assert.deepEqual(result.credits.map(c => c.criterion), ['Precautionary saving']);
  assert.deepEqual(s.finishGrade(saving, offTopic, { score: 0, feedback: '', credits: grade.credits }).credits, []);
});

test('garbled, scheme-copied or appended feedback is replaced or trimmed', () => {
  assert.equal(s.cleanFeedback('No response to questionprecedented economic conditions', saving, offTopic, 0), '');
  assert.equal(s.cleanFeedback('one: linked explanation of each', saving, fullAnswer, 4), '');
  const trimmed = s.cleanFeedback('Connect the reason to the next point by explaining how future purchasing power may increase. ' +
    'Credit: A future expenditure rather than an income source. Next steps: Keep the economic reasoning explicit.', saving, fullAnswer, 2);
  assert.equal(trimmed, 'Connect the reason to the next point by explaining how future purchasing power may increase.');
  assert.equal(s.cleanFeedback('Good use of economic terms throughout.', saving, offTopic, 0), '');
  const off = s.finishGrade(saving, offTopic, { score: 0, feedback: 'No response to questionprecedented economic conditions', credits: [] });
  assert.equal(off.score, 0);
  assert.match(off.feedback, /No creditable point/);
});

test('coaching sections differ, and "what worked" quotes only the student', () => {
  const sections = c => [c.strengths, c.gaps, c.next];
  const distinct = c => new Set(sections(c).map(t => t.toLowerCase().replace(/[^a-z]/g, ''))).size === 3;
  const partial = s.finishGrade(saving, 'One reason is to have money for emergencies. If someone loses their job, the savings let the family keep paying for food and bills.',
    { score: 2, feedback: 'Give a second reason.', credits: strongCredits.slice(0, 2) });
  assert.equal(partial.score, 2);
  const c1 = s.schemeCoaching(saving, partial, 'One reason is to have money for emergencies. If someone loses their job, the savings let the family keep paying for food and bills.');
  assert.ok(distinct(c1), JSON.stringify(c1));
  for (const line of c1.strengths.split('\n')) {
    const text = line.replace(/^“|”$/g, '');
    assert.ok(/earned/.test(text) || 'One reason is to have money for emergencies. If someone loses their job, the savings let the family keep paying for food and bills.'.includes(text), line);
  }
  // a scrambled reply whose feedback was lost no longer repeats one mark-scheme sentence three times
  const c2 = s.schemeCoaching(saving, s.finishGrade(saving, fullAnswer, { score: 3, feedback: '', credits: fullCredits }), fullAnswer);
  assert.ok(distinct(c2), JSON.stringify(c2));
  const c3 = s.schemeCoaching(saving, { score: 0, feedback: 'No creditable point from the mark scheme was found in this answer.' }, 'Inflation.');
  assert.ok(distinct(c3), JSON.stringify(c3));
  const c4 = s.schemeCoaching(saving, { score: 4, feedback: 'Your answer covers what the mark scheme requires for full marks.', credits: [] }, fullAnswer);
  assert.ok(distinct(c4), JSON.stringify(c4));
});

test('model coaching is accepted without its stray "Next steps", and a repeated section is replaced', () => {
  const base = s.schemeCoaching(saving, { score: 2, feedback: 'Give a second reason.', credits: [] }, strongAnswer);
  const commentary = 'What worked: The household saves for emergencies.\nWhat to improve: The second reason does not explain how interest raises future purchasing power.\n' +
    'How to reach full marks: Explain causal links that link both points. Next steps: Keep the economic reasoning explicit and respond to every command word.';
  const accepted = s.acceptedCommentary(commentary, base, saving, strongAnswer);
  assert.equal(accepted.gaps, 'The second reason does not explain how interest raises future purchasing power.');
  assert.equal(accepted.next, 'Explain causal links that link both points.');
  assert.equal(accepted.strengths, base.strengths);
  const repeated = 'What worked: x\nWhat to improve: Explain how interest raises future purchasing power.\nHow to reach full marks: Explain how interest raises future purchasing power.';
  assert.equal(s.acceptedCommentary(repeated, base, saving, strongAnswer).next, base.next);
  assert.equal(s.acceptedCommentary('What to improve: No response to questionprecedented economic conditions\nHow to reach full marks: x y', base, saving, strongAnswer), undefined);
});

test('the mark scheme written as prose with connectives earns its exact linked credit', () => {
  const spec = s.matchingSchemeRoutes(saving);
  const grade = s.exactRouteGrade(saving, fullAnswer, spec);
  assert.equal(grade?.score, 4);
  // unrelated text still blocks direct credit, leaving the answer to the model
  assert.equal(s.exactRouteGrade(saving, fullAnswer + '\n\nAlso I like pizza.', spec), undefined);
});

test('off-topic text is recognised without flagging real answers, figures or short economic answers', () => {
  const trade = {
    prompt: 'Explain two benefits to consumers of free trade.', marks: 4, context: '',
    scheme: 'Award up to 4 marks: 1 mark for each of two distinct relevant points and 1 for a linked explanation of each.\n\n' +
      '• Lower costs of importing → import prices may fall → consumers can buy more at an unchanged income.\n' +
      '• More imported varieties → consumers can choose from more products → their preferences may be better met.\n' +
      '• Greater competition → domestic firms may reduce costs or improve quality → buyers may gain better value.',
    note: 'Accept other valid, relevant economic reasoning. Do not credit the same point twice.'
  };
  // the meaning checker once credited "Greater competition" to this football answer
  assert.equal(s.isOffTopic(trade, offTopic), true);
  assert.equal(s.isOffTopic(saving, offTopic), true);
  assert.equal(s.isOffTopic(trade, 'Consumers may pay lower prices. Without tariffs, imports become cheaper, so consumers can buy more with the same income.'), false);
  assert.equal(s.isOffTopic(saving, strongAnswer), false);
  assert.equal(s.isOffTopic({ prompt: 'Calculate the unemployment rate. Show your working.', marks: 2, scheme: 'Award 2 marks for 8%.' }, '8%.'), false);
});

test('full marks from the second reading do not keep feedback written for a lower mark', () => {
  const raised = s.finishGrade(saving, strongAnswer, { score: 4, raised: true, credits: strongCredits,
    feedback: 'Connect the economic point to a real limitation, such as spending on luxury items.' });
  assert.equal(raised.score, 4);
  assert.match(raised.feedback, /full marks/);
  const partial = s.finishGrade(saving, strongAnswer, { score: 3, raised: true, credits: strongCredits,
    feedback: 'Explain how interest raises future purchasing power.' });
  assert.equal(partial.feedback, 'Explain how interest raises future purchasing power.');
});

test('repairs leave words inside the feedback alone, and feedback that denies the answer is dropped', () => {
  assert.equal(s.readGrade('{"score": 1, "feedback": "None of the two reasons is explained.", "credits": None,}', 4).feedback,
    'None of the two reasons is explained.');
  const minimum = {
    prompt: 'Use the schedules to analyse what would happen if a legal minimum price of $12 were introduced for pottery lessons.',
    marks: 4, context: 'Price per lesson → places demanded / places supplied each week: $6 → 100 / 50; $9 → 80 / 80; $12 → 60 / 110.',
    scheme: 'Award 1 mark for finding the original equilibrium at $9 or at 80 places, 1 for recognising that $12 is above equilibrium and binding, ' +
      '1 for identifying 50 places of excess supply (110 − 60), and 1 for concluding that at most 60 places will be sold if quantity demanded limits sales. Credit equivalent wording.',
    note: ''
  };
  const partial = 'The original equilibrium is at $9, where 80 places are demanded and supplied. The minimum price of $12 is above this.';
  // a real reply about this partial answer
  assert.equal(s.cleanFeedback('No original equilibrium was stated. Identify it to understand why the price exceeds equilibrium.', minimum, partial, 2), '');
  assert.deepEqual(s.schemePoints(minimum), ['finding the original equilibrium at $9 or at 80 places',
    'recognising that $12 is above equilibrium and binding', 'identifying 50 places of excess supply (110 − 60)',
    'concluding that at most 60 places will be sold if quantity demanded limits sales']);
  const coaching = s.schemeCoaching(minimum, { score: 2, feedback: 'x', credits: [] }, partial);
  assert.match(coaching.strengths, /original equilibrium is at \$9/);
  assert.notEqual(coaching.gaps, coaching.next);
});

/* Every reply below came from the browser test run (24 questions x 5 answer types) and was rejected by the
 * original strict JSON.parse check, which showed "Marking didn't finish" or "The mark was invalid". */
const realReplies = [
  [6, 6, '{"score": 6, "one": "Training access to more occupations → improved employment prospects.", "two": "Higher productivity → workers can contribute more output → employers may offer higher wages." next steps. ) • Workers transferable skills make their jobs transferable to other jobs. Next steps: Training both covers the economic chains'],
  [2, 1, '{"score": 1, "feedback": "Credit: A higher price may make sales more profitable (1). Next steps: Sellers may increase quantity supplied (1).")'],
  [2, 0, '{"score": 0, "credit1": None, "credit2": None, "credits": None}'],
  [6, 6, '{"score": 6, "oneFeedback": "All linked economic arguments are present and the rubric is met. Credit for equivalent economic reasoning. Next steps: None. Explain causal links in different words. Compare with a diagram as evidence. Keep normal mark limits."}'],
  [4, 0, '{"score": 0, "credit1": None, "credit2": None, "credits": 0}'],
  [6, 6, '{"score": 6, "oneFeedback": "All economic points are clearly linked and identify a relevant limitation. Credit where it says particular things that express this.)", "credits": None, " rubric": "Lack of required qualifications → workers cannot enter some occupations → funded qualifications can widen access. Next steps: Existing skills do not transfer easily"}'],
  [4, 0, '{"score": 0, "credentials": None, "feedback": None}'],
  [4, 0, '{"score": 0, "credit": None, "feedback": "No relevant point from this synthetic rubric was made. Next steps: A link to higher-income households pay a larger share → disposable incomes may become less unequal → relative poverty may fall if the revenue funds support."}'],
  [6, 6, '{"score": 6, "oneFeedback": "All economic points are clearly linked and demonstrate the expected causal chain. No credit is needed in this rubric. Next steps: Arefactorina revenue shift to cover operating costs."}'],
  [4, 3, '{"score": 3, "feedback": "More words can be used to express both economic chains and differences between countries. Credit: A link from the first point to the next.".}'],
  [2, 1, '{"score": 1, "feedback": "Credit this to the next step by explaining why A fall in its price or demand can sharply reduce national income (1).", "credits": 1)'],
  [4, 0, '{"score": 0, "credit1": None, "credit2": None, "credit3": None}'],
  [6, 6, '{"score": 6, "oneFeedback": "All economic points are clearly stated and linked. Credit: Greater competition → domestic firms may reduce costs or improve quality → buyers may gain better value."}'],
  // the two replies quoted in the original bug report
  [4, 4, '{"score": 4, "one: linked explanation of each", None, None}'],
  [4, 4, '{"score": 4, "oneFeedback": "Both reasons are explained with a linked consequence.", "credits": None}']
];

test('every real reply the strict parser rejected now gives a score within the cap and clean feedback', () => {
  for (const [marks, expected, raw] of realReplies) {
    const grade = s.readGrade(raw, marks);
    assert.ok(grade, raw);
    assert.equal(grade.score, expected, raw);
    const question = { ...saving, marks };
    const result = s.finishGrade(question, strongAnswer, grade);
    assert.ok(result.score >= 0 && result.score <= marks, raw);
    assert.ok(result.feedback.length > 10, raw);
    assert.doesNotMatch(result.feedback, /→|\(1\)|Next steps|rubric|synthetic|^Credit\b/i, raw);
  }
});

test('pasted scheme chains, another script and advice-free coaching are not shown', () => {
  // real reply to a strong answer: the scheme chain pasted back with arrows
  const pasted = 'Connect higher-income households\' larger pay for a larger share → disposable incomes may become less unequal → relative poverty may fall if the revenue funds support. Next, explain causal links rather than relying on a different economic point.';
  assert.equal(s.cleanFeedback(pasted, saving, strongAnswer, 2), '');
  assert.equal(s.cleanFeedback('Explain how buyers may gain better value from an alternative货币政策.', saving, strongAnswer, 2), '');
  const base = s.schemeCoaching(saving, { score: 2, feedback: 'Give a second reason.', credits: [] }, strongAnswer);
  const nounPhrase = 'What worked: x\nWhat to improve: The economic point that covers both national averages and differences in prices.\nHow to reach full marks: Explain the causal link between interest and future purchasing power.';
  assert.equal(s.acceptedCommentary(nounPhrase, base, saving, strongAnswer), undefined);
  const filler = 'What worked: x\nWhat to improve: Explain how interest earns a return for the household. Explain causal links rather than relying on a different economic principle.\nHow to reach full marks: Price can rise, fall or stay unchanged.';
  const accepted = s.acceptedCommentary(filler, base, saving, strongAnswer);
  assert.equal(accepted.gaps, 'Explain how interest earns a return for the household.');
  assert.equal(accepted.next, base.next);
});
