import { randomQuestionIndex } from './random-question.mjs';
import { sets } from './mock-data.mjs';
import { read, write } from './progress.mjs';

const byId = id => document.getElementById(id);
const picker = byId('mock-set');
const status = byId('mock-status');
const output = byId('mock-questions');
const finish = byId('mock-finish');
const restart = byId('mock-restart');
const random = byId('mock-random');
let lastRandomQuestion = -1;
let timer;
let run;
let summary;
const feedbackTypes = {
  concept: ['Concept or definition', 'learn.html#lesson-'],
  application: ['Application to the sport', 'written.html?lesson='],
  explanation: ['Incomplete explanation', 'written.html?lesson='],
  calculation: ['Calculation or units', 'studio.html#data']
};

const storageKey = () => 'paper1:' + picker.value;
const set = () => sets[picker.value];

function element(tag, text) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  return node;
}
function persist() {
  if (!write(storageKey(), run)) status.textContent = 'Browser storage is unavailable. This attempt is available for this visit.';
}
function updateClock() {
  const left = Math.max(0, Math.ceil((run.deadline - Date.now()) / 1000));
  if (!left) {
    complete('Time is up. Self-mark your answers below.');
    return;
  }
  status.textContent = Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0') + ' remaining';
  status.setAttribute('aria-live', left === 60 ? 'polite' : 'off');
}
function complete(message) {
  run.finished = true;
  run.finishedAt = Date.now();
  persist();
  render();
  status.setAttribute('aria-live', 'polite');
  status.textContent = message;
  status.focus();
}
function showScore() {
  const totals = new Map();
  for (const [index, question] of set().questions.entries()) {
    const entry = totals.get(question.skill) || { score: 0, total: 0, unit: question.unit };
    entry.score += run.marks[index]?.length || 0;
    entry.total += question.points.length;
    totals.set(question.skill, entry);
  }
  const values = [...totals.values()];
  summary.replaceChildren(element('h2', 'Self-marked score · ' +
    values.reduce((sum, value) => sum + value.score, 0) + ' / ' + values.reduce((sum, value) => sum + value.total, 0)));
  const list = element('ul');
  for (const [skill, { score, total, unit }] of totals) {
    const row = element('li', skill + ' · ' + score + ' / ' + total + ' · ');
    const link = element('a', 'Review a related lesson');
    link.href = 'learn.html#lesson-' + (unit + 1);
    row.append(link);
    list.append(row);
  }
  summary.append(list);
  const review = element('ul');
  for (const [index, question] of set().questions.entries()) {
    const category = run.feedback?.[index];
    if (!category && (run.marks[index]?.length || 0) === question.points.length) continue;
    const reason = feedbackTypes[category];
    const item = element('li', 'Question ' + (index + 1) + ' · ' + (reason?.[0] || (run.answers[index]?.trim() ? 'Check your marking points' : 'Unanswered')) + ' · ');
    const href = reason?.[1] === 'studio.html#data' ? reason[1] :
      reason?.[1] === 'written.html?lesson=' ? reason[1] + question.unit : 'learn.html#lesson-' + (question.unit + 1);
    const next = element('a', 'Practise this topic');
    next.href = href;
    item.append(next);
    review.append(item);
  }
  if (review.childElementCount) summary.append(element('h3', 'What to work on next'), review);
  const comparison = element('ul');
  for (const [id, exam] of Object.entries(sets)) {
    if (id !== 'full' && id !== 'transfer') continue;
    const attempt = read('paper1:' + id, null);
    const archive = read('paper1-history', {})[id] || [];
    if (!attempt?.finished && !archive.length) continue;
    const score = attempt?.finished ? Object.values(attempt.marks).reduce((total, values) => total + values.length, 0) : null;
    const row = element('li', exam.label + (score === null ? '' : ' · current: ' + score + ' / 100') +
      (archive.length ? ' · earlier: ' + archive.map(entry => entry.score + ' / 100').join(', ') : ''));
    if (archive.some(entry => entry.attempt?.answers)) {
      const detail = element('details');
      detail.append(element('summary', 'Read archived answers'));
      for (const entry of archive.filter(item => item.attempt?.answers)) {
        const record = element('details');
        record.append(element('summary', new Date(entry.date).toLocaleDateString() + ' · ' + entry.score + ' marks'));
        for (const [index, answer] of Object.entries(entry.attempt.answers)) {
          const question = exam.questions[index];
          if (!question) continue;
          const selected = entry.attempt.marks?.[index]?.length || 0;
          record.append(element('h4', 'Question ' + (Number(index) + 1) + ' · ' + selected + '/' + question.points.length),
            element('p', question.prompt), element('blockquote', answer));
          const feedback = feedbackTypes[entry.attempt.feedback?.[index]];
          if (feedback) record.append(element('p', feedback[0]));
        }
        detail.append(record);
      }
      row.append(detail);
    }
    comparison.append(row);
  }
  if (comparison.childElementCount) summary.append(element('h3', 'Compare your papers'), comparison);
}
function renderQuestions(print = false) {
  output.replaceChildren();
  summary = element('section');
  if (run?.finished && !print) {
    showScore();
    output.append(summary);
  }
  for (const [index, question] of set().questions.entries()) {
    const card = element('article');
    card.className = 'pe-panel pe-mock-question';
    const number = 'Question ' + (index + 1) + ' · ' + question.points.length + ' marks';
    const heading = element('h2', number);
    const prompt = element('p', question.prompt);
    card.append(heading, prompt);
    if (!print) {
      const label = element('label', 'Answer to question ' + (index + 1));
      const answer = element('textarea');
      answer.rows = 4;
      answer.maxLength = 8000;
      answer.value = run.answers[index] || '';
      answer.readOnly = run.finished;
      answer.addEventListener('input', () => { run.answers[index] = answer.value; persist(); });
      label.append(answer);
      card.append(label);
    }
    if (run?.finished || print) {
      const scheme = element('details');
      scheme.className = 'pe-mock-marking';
      scheme.open = print;
      scheme.append(element('summary', 'Marking points for question ' + (index + 1)));
      const list = element('ul');
      question.points.forEach((point, pointIndex) => {
        const item = element('li');
        if (print) item.textContent = point;
        else {
          const label = element('label');
          const check = element('input');
          check.type = 'checkbox';
          check.checked = (run.marks[index] || []).includes(pointIndex);
          check.addEventListener('change', () => {
            const selected = new Set(run.marks[index] || []);
            if (check.checked) selected.add(pointIndex);
            else selected.delete(pointIndex);
            run.marks[index] = [...selected];
            persist();
            showScore();
          });
          label.append(check, ' ' + point);
          item.append(label);
        }
        list.append(item);
      });
      scheme.append(list);
      if (!print) {
        const label = element('label', 'What held this answer back? ');
        const feedback = element('select');
        feedback.add(new Option('Choose if useful', ''));
        for (const [value, [name]] of Object.entries(feedbackTypes)) feedback.add(new Option(name, value));
        feedback.value = run.feedback?.[index] || '';
        feedback.addEventListener('change', () => {
          (run.feedback ??= {})[index] = feedback.value;
          persist();
          showScore();
        });
        label.append(feedback);
        scheme.append(label);
      }
      card.append(scheme);
    }
    output.append(card);
  }
}
function render() {
  clearInterval(timer);
  run = read(storageKey(), null);
  if (run?.deadline && !run.finished && run.deadline <= Date.now()) {
    run.finished = true;
    persist();
  }
  const { label, questions, minutes } = set();
  byId('mock-details').textContent = label + ' · ' + minutes + ' minutes · ' +
    questions.reduce((sum, question) => sum + question.points.length, 0) + ' marks';
  for (const id of ['mock-timed', 'mock-untimed']) byId(id).hidden = Boolean(run);
  finish.hidden = !run || run.finished;
  restart.hidden = !run?.finished;
  status.setAttribute('aria-live', 'polite');
  output.replaceChildren();
  random.hidden = !run;
  random.disabled = questions.length < 2;
  lastRandomQuestion = -1;
  status.textContent = '';
  if (!run) return;
  renderQuestions();
  if (run.finished) status.textContent = 'Attempt complete. Use the marking points below.';
  else if (run.deadline) {
    updateClock();
    timer = setInterval(updateClock, 1000);
  } else status.textContent = 'Untimed attempt';
}
function start(timed) {
  run = { answers: {}, marks: {}, deadline: timed ? Date.now() + set().minutes * 60000 : null, finished: false };
  persist();
  render();
  output.querySelector('textarea')?.focus();
}
for (const [id, { label }] of Object.entries(sets)) picker.add(new Option(label, id));
const selected = new URLSearchParams(location.search).get('set') || read('mock-selected', 'full');
if (Object.hasOwn(sets, selected)) picker.value = selected;
picker.addEventListener('change', () => { write('mock-selected', picker.value); render(); });
random.addEventListener('click', () => {
  const cards = output.querySelectorAll('.pe-mock-question');
  lastRandomQuestion = randomQuestionIndex(cards.length, lastRandomQuestion);
  const heading = cards[lastRandomQuestion]?.querySelector('h2');
  if (heading) {
    heading.tabIndex = -1;
    heading.focus();
  }
});
byId('mock-timed').addEventListener('click', () => start(true));
byId('mock-untimed').addEventListener('click', () => start(false));
finish.addEventListener('click', () => {
  const missing = set().questions.length - Object.values(run.answers).filter(answer => answer.trim()).length;
  if (missing && !window.confirm(missing + ' answers are blank. Finish and see the marking points?')) return;
  complete('Attempt complete. Self-mark your answers below.');
});
restart.addEventListener('click', () => {
  if (!window.confirm('Save this score to your history and start a new attempt?')) return;
  const archive = read('paper1-history', {});
  const previous = archive[picker.value] ??= [];
  previous.unshift({ date: run.finishedAt || Date.now(),
    score: Object.values(run.marks).reduce((total, values) => total + values.length, 0),
    attempt: { answers: run.answers, marks: run.marks, feedback: run.feedback } });
  write('paper1-history', archive);
  write(storageKey(), null);
  render();
  byId('mock-timed').focus();
});
for (const [id, type] of [['mock-print', 'questions'], ['mock-scheme', 'scheme']]) {
  byId(id).addEventListener('click', () => {
    document.body.dataset.pePrint = type;
    renderQuestions(true);
    try { window.print(); }
    finally { delete document.body.dataset.pePrint; render(); }
  });
}
byId('mock-setup').hidden = false;
render();
