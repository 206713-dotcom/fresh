import { sets } from './mock-data.mjs';
import { read, write } from './progress.mjs';

const byId = id => document.getElementById(id);
const picker = byId('mock-set');
const status = byId('mock-status');
const output = byId('mock-questions');
const finish = byId('mock-finish');
const restart = byId('mock-restart');
let timer;
let run;
let summary;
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
byId('mock-timed').addEventListener('click', () => start(true));
byId('mock-untimed').addEventListener('click', () => start(false));
finish.addEventListener('click', () => {
  const missing = set().questions.length - Object.values(run.answers).filter(answer => answer.trim()).length;
  if (missing && !window.confirm(missing + ' answers are blank. Finish and see the marking points?')) return;
  complete('Attempt complete. Self-mark your answers below.');
});
restart.addEventListener('click', () => {
  if (!window.confirm('Replace the saved attempt for this practice set?')) return;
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
