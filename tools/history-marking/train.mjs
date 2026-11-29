import { createWriteStream, writeFileSync } from 'node:fs';
import { once } from 'node:events';
import { examples, examinerCases } from './examples.mjs';
import { rubrics } from '../../subjects/history-mark-rubric.mjs';

const exampleCount = 1000;
const corpusPath = process.argv[2];
const corpus = corpusPath ? createWriteStream(corpusPath) : null;
const weights = {};
const statistics = {};
const referenceExamples = {};

const openings = [
  '', 'My answer is as follows. ', 'What I remember is this. ', 'I would explain it like this. ',
  'From what I understand, ', 'As I remember it, ', 'Here is my response. ', 'The way I see it, ',
  'I think this is the answer. ', 'In my view, ', 'I would put it this way. ', 'As far as I can tell, ',
  'This is how I understand it. ', 'I would answer like this. ', 'My understanding is this. '
];
const endings = [
  '', 'That is how I understand it.', 'That is what I can remember.', 'That is my answer.',
  'I would leave it there.', 'That is my understanding of it.', 'That is all I have time for.',
  'That is what I meant.', 'I cannot think of anything else to add.', 'That is what I would write.',
  'This is as far as I got.', 'Those are the points I wanted to make.', 'I think that is the answer.',
  'That is what I could put down.', 'I would finish there.', 'That is what I understood.',
  'This is the answer I would give.', 'I hope I have answered it.', 'That is my view.',
  'That is all I wrote down.', 'I will leave my answer there.', 'That is all I could say.',
  'I would end my answer here.', "That's all I have to say.", 'That’s my understanding.'
];
const separators = [' ', '\n', '\n\n', '\n  '];

// Preserve the creditable content in each anchor. Vary paragraphing, expression and
// test-taking style while keeping the adjudicated rubric placement fixed.
function augment(answer, run) {
  const opening = openings[run % openings.length];
  const ending = endings[Math.floor(run / openings.length) % endings.length];
  const separator = separators[Math.floor(run / (openings.length * endings.length)) % separators.length];
  const text = opening.endsWith(', ') ? answer[0].toLowerCase() + answer.slice(1) : answer;
  const body = text.replace(/(?<=[.!?]) +(?=[A-Z])/g, separator);
  return [opening + body, ending].filter(Boolean).join(separator);
}

// Use the same scale as the browser evidence rater: tentative, low, adequate,
// strong and convincing. Mark-band widths differ between question types.
function annotatedStrength(type, band, mark) {
  if (type === 'p2-synthesis' && band === 4) return [0, 1, 3, 4][mark - 6];
  const [low, high] = rubrics[type].levels[band];
  return high === low ? 0 : Math.round(4 * (mark - low) / (high - low));
}

function fit(rows, priorSlope = 1, priorIntercept = 0, priorWeight = 4) {
  // Least-squares fit with endpoint priors from the Cambridge best-fit guidance.
  let sumX = priorWeight;
  let sumY = priorWeight * (2 * priorIntercept + priorSlope);
  let sumXX = priorWeight;
  let sumXY = priorWeight * (priorIntercept + priorSlope);
  const n = rows.length + 2 * priorWeight;
  for (const { x, y } of rows) {
    sumX += x;
    sumY += y;
    sumXX += x * x;
    sumXY += x * y;
  }
  const slope = Math.max(0, (n * sumXY - sumX * sumY) / (n * sumXX - sumX ** 2));
  return { intercept: (sumY - slope * sumX) / n, slope };
}

for (const [type, { prompt, bands }] of Object.entries(examples)) {
  const levels = rubrics[type].levels;
  const rowsByBand = levels.map(() => []);
  const histogram = {};
  const unique = new Set();
  const anchors = [...bands.map(([mark, seed]) => [prompt, mark, seed]), examinerCases[type]];
  for (let index = 0; index < exampleCount; index++) {
    const anchor = index % anchors.length;
    const [question, mark, seed] = anchors[anchor];
    const band = levels.findIndex(([low, high]) => low <= mark && mark <= high);
    if (band < 0) throw new Error('Out-of-range training mark for ' + type);
    const [low, high] = levels[band];
    const strength = annotatedStrength(type, band, mark);
    const response = augment(seed, Math.floor(index / anchors.length));
    if (unique.has(response)) throw new Error('Duplicate training answer for ' + type);
    unique.add(response);
    histogram[mark] = (histogram[mark] || 0) + 1;
    if (high > low) rowsByBand[band].push({ x: strength / 4, y: (mark - low) / (high - low) });
    if (corpus && !corpus.write(JSON.stringify({ type, prompt: question, response, mark, band, strength, anchor }) + '\n')) {
      await once(corpus, 'drain');
    }
  }
  for (let mark = 0; mark <= rubrics[type].max; mark++) {
    if (!histogram[mark]) throw new Error('Missing mark ' + mark + ' for ' + type);
  }
  // Each subgroup borrows strength from the rest of the same task type.
  const pooled = fit(rowsByBand.flat());
  weights[type] = rowsByBand.map((rows, band) => {
    const [low, high] = levels[band];
    if (low === high) return [0, 0, 0, 0, 0];
    const learned = fit(rows, pooled.slope, pooled.intercept, 24);
    return Array.from({ length: 5 }, (_, strength) =>
      Number(Math.min(1, Math.max(0, learned.intercept + strength / 4 * learned.slope)).toFixed(4)));
  });
  const contrast = [Math.ceil(rubrics[type].max / 2), rubrics[type].max];
  referenceExamples[type] = contrast.map((mark) => {
    const [question, , answer] = anchors.find(([, label]) => label === mark);
    const band = levels.findIndex(([low, high]) => low <= mark && mark <= high);
    return { question, answer, band, strength: annotatedStrength(type, band, mark) };
  });
  statistics[type] = { count: unique.size, marks: histogram, authoredAnchors: anchors.length };
}
if (corpus) {
  corpus.end();
  await once(corpus, 'finish');
}

writeFileSync(new URL('../../subjects/history-mark-weights.mjs', import.meta.url),
  '// Generated by tools/history-marking/train.mjs.\nexport const calibration = ' + JSON.stringify(weights, null, 2) + ';\n\n' +
  'export const referenceExamples = ' + JSON.stringify(referenceExamples, null, 2) + ';\n');
console.log(JSON.stringify(statistics, null, 2));
