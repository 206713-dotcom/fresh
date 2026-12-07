import { read } from './progress.mjs';

const host = document.querySelector('#pe-progress-summary');
const drafts = Object.values(read('written-drafts', {})).filter(draft => draft.text?.trim()).length;
const missed = Object.keys(read('quiz-mistakes', {})).length;
const plan = read('coursework-plan:v1', {});
const activities = Array.from({ length: 4 }, (_, index) => plan['activity-' + index]).filter(Boolean).length;
const mock = read('paper1:full', {});
const parts = [drafts + ' written drafts', missed + ' quiz mistakes to review', activities + ' of 4 coursework activities selected'];
const completed = Object.values(read('lesson-progress', {})).filter(Boolean).length;
parts.unshift(completed + ' of 12 lessons reviewed');
if (mock.finished) parts.push('Paper 1 mock completed');
document.querySelector('#pe-progress-copy').textContent = parts.join(' · ');
const target = read('resume', 'learn.html#lesson-1');
document.querySelector('#pe-resume').href = 'physical-education/' + target;
host.hidden = false;
