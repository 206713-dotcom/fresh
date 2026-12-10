import { mountQuizPages } from '../english/quiz-pages.mjs?v=pe-pager';
import { randomQuestionIndex } from './random-question.mjs';
import { diagnostic, drills } from './studio-data.mjs';
import { read, write, downloadBackup, exportStudy, restoreStudy } from './progress.mjs';
import { buildMcqs, units } from './question-bank.mjs';

const byId = id => document.getElementById(id);
function element(tag, text) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  return node;
}
function link(text, href) {
  const node = element('a', text);
  node.href = href;
  return node;
}

const tabs = [...document.querySelectorAll('.pe-studio-tabs a')];
function navigate(focus = false) {
  const tab = tabs.find(item => item.hash === location.hash) || tabs[0];
  for (const item of tabs) {
    const section = byId(item.hash.slice(1));
    section.hidden = item !== tab;
    if (item === tab) item.setAttribute('aria-current', 'location');
    else item.removeAttribute('aria-current');
  }
  if (focus) byId(tab.hash.slice(1)).querySelector('h2').focus();
}
navigate(Boolean(location.hash));
window.addEventListener('hashchange', () => navigate(true));

const phases = [
  { name: 'Ready', points: [163, 144, 155, 99], action: 'The elbows are bent and the ball is held close to the chest.', label: 'The elbow is flexed. Prepare to extend the arm.' },
  { name: 'Push', points: [172, 120, 208, 98], action: 'The hands move forward as the angle at the elbow increases.', label: 'Elbow extension. The triceps is the agonist for the active push.' },
  { name: 'Release', points: [179, 91, 237, 86], action: 'The ball leaves the hands near the end of the arm extension.', label: 'The elbows are near extension. The pass continues after the ball leaves the hands.' }
];
const phase = byId('pose-phase');
const play = byId('pose-play');
let playback;
function draw() {
  const { points: [x, y, handX, handY], name, action, label } = phases[Number(phase.value)];
  byId('pose-arm').setAttribute('d', 'M121 92 L' + x + ' ' + y + ' L' + handX + ' ' + handY);
  byId('pose-joint').setAttribute('cx', x);
  byId('pose-joint').setAttribute('cy', y);
  byId('pose-ball').setAttribute('cx', handX + (name === 'Release' ? 45 : 15));
  byId('pose-ball').setAttribute('cy', handY - 5);
  phase.setAttribute('aria-valuetext', name);
  byId('pose-caption').textContent = name + ' · ' + action;
  byId('pose-feedback').textContent = label;
}
function stop() {
  clearInterval(playback);
  playback = undefined;
  play.textContent = 'Play phases slowly';
}
phase.addEventListener('input', () => { stop(); draw(); });
byId('pose-labels').addEventListener('change', event => { byId('pose-feedback').hidden = !event.target.checked; });
play.addEventListener('click', () => {
  if (playback) { stop(); return; }
  phase.value = '0';
  draw();
  play.textContent = 'Pause';
  playback = setInterval(() => {
    phase.value = String(Number(phase.value) + 1);
    draw();
    if (phase.value === phase.max) stop();
  }, 1200);
});
window.addEventListener('hashchange', stop);
draw();

const dataPicker = byId('data-picker');
drills.forEach((drill, index) => dataPicker.add(new Option(drill.name, index)));
function renderDrill() {
  const { name, columns, rows, prompt, answer, unit, explanation } = drills[Number(dataPicker.value)];
  const table = element('table');
  table.className = 'pe-lab-table';
  table.append(element('caption', name));
  const header = element('tr');
  columns.forEach(value => { const cell = element('th', value); cell.scope = 'col'; header.append(cell); });
  const head = element('thead');
  head.append(header);
  const body = element('tbody');
  for (const values of rows) {
    const row = element('tr');
    values.forEach((value, index) => {
      const cell = element(index ? 'td' : 'th', value);
      if (!index) cell.scope = 'row';
      row.append(cell);
    });
    body.append(row);
  }
  table.append(head, body);
  const form = element('form');
  form.className = 'pe-controls';
  const label = element('label', 'Your answer (' + unit + ')');
  const input = element('input');
  input.type = 'number';
  input.step = 'any';
  input.required = true;
  label.append(input);
  const submit = element('button', 'Check calculation');
  submit.className = 'pe-button';
  const feedback = element('p');
  feedback.setAttribute('role', 'status');
  form.addEventListener('submit', event => {
    event.preventDefault();
    feedback.textContent = Math.abs(Number(input.value) - answer) < 0.011
      ? 'Correct. ' + explanation : 'Compare the two relevant values and subtract the smaller from the larger.';
  });
  const worked = element('details');
  worked.className = 'pe-worked';
  worked.append(element('summary', 'Show the worked answer'), element('p', explanation));
  form.append(label, submit);
  byId('data-task').replaceChildren(table, element('p', prompt), form, feedback, worked);
}
dataPicker.addEventListener('change', renderDrill);
byId('data-random').addEventListener('click', () => {
  dataPicker.selectedIndex = randomQuestionIndex(drills.length, dataPicker.selectedIndex);
  renderDrill();
});
renderDrill();

const form = byId('diagnostic-form');
const results = byId('diagnostic-results');
diagnostic.forEach(([, skill, prompt, options], index) => {
  const group = element('fieldset');
  group.className = 'pe-diag-item';
  group.append(element('legend', (index + 1) + '. ' + prompt));
  options.forEach((text, value) => {
    const label = element('label');
    const input = element('input');
    input.type = 'radio';
    input.name = String(index);
    input.value = String(value);
    label.append(input, text);
    group.append(label);
  });
  group.append(element('p'));
  group.dataset.skill = skill;
  form.append(group);
});
const assess = element('button', 'Build my revision plan');
assess.className = 'pe-button';
assess.type = 'submit';
form.append(assess);
mountQuizPages(form, [...form.querySelectorAll('fieldset')], 1, randomQuestionIndex);
function task(label, href) {
  const item = element('li');
  item.append(link(label, href));
  return item;
}
form.addEventListener('submit', event => {
  event.preventDefault();
  const answers = new FormData(form);
  const misses = [];
  diagnostic.forEach(([unit, skill, , , answer, explanation], index) => {
    const correct = Number(answers.get(String(index))) === answer;
    const feedback = form.querySelectorAll('fieldset')[index].lastElementChild;
    feedback.className = 'pe-diagnostic-feedback';
    feedback.textContent = (correct ? 'Correct. ' : skill + ' to revisit. ') + explanation;
    if (!correct) misses.push([unit, skill]);
  });
  write('diagnostic', { misses, taken: Date.now() });
  const plan = element('ol');
  for (const [unit, skill] of misses) {
    const href = skill === 'Concept' ? 'learn.html#lesson-' + (unit + 1) :
      ['Test quality', 'Data'].includes(skill) ? '#data' : 'written.html?lesson=' + unit;
    plan.append(task(skill + ' · ' + units[unit].title, href));
  }
  if (!misses.length) plan.append(task('Try a timed practice set', 'mock.html?set=quick'));
  results.replaceChildren(element('h3', diagnostic.length - misses.length + ' / ' + diagnostic.length + ' correct'), plan);
  results.focus();
  renderReview();
});

const share = byId('share-topic');
units.forEach(({ title }, index) => share.add(new Option(title, index)));
byId('share-build').addEventListener('click', () => {
  const questions = buildMcqs(share.value);
  const families = new Set();
  const picked = [];
  for (const question of questions) {
    if (families.has(question.family)) continue;
    families.add(question.family);
    picked.push(question.id);
    if (picked.length === 10) break;
  }
  const url = new URL('quiz.html', location.href);
  url.searchParams.set('questions', picked.join(','));
  const output = byId('share-result');
  const copy = element('button', 'Copy link');
  copy.type = 'button';
  copy.className = 'pe-button pe-secondary';
  copy.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(url.href); copy.textContent = 'Link copied'; }
    catch { copy.textContent = 'Copy the link from Open shared set'; }
  });
  output.replaceChildren(link('Open shared set', url.href), copy);
});

function renderReview() {
  const tasks = byId('review-tasks');
  const mistakes = Object.keys(read('quiz-mistakes', {})).length;
  const drafts = Object.entries(read('written-drafts', {})).filter(([, value]) => (value.text || '').trim());
  const self = read('written-assessments', {});
  const unfinished = drafts.find(([id]) => !(self[id]?.length));
  const entries = [];
  if (mistakes) entries.push(task('Retry ' + mistakes + ' saved quiz mistakes', 'quiz.html?review=1'));
  if (unfinished) entries.push(task('Self-mark an unfinished written answer', 'written.html#' + unfinished[0]));
  for (const id of ['full', 'transfer']) {
    const record = read('paper1:' + id, {});
    if (record.answers && !record.finished) entries.push(task('Resume Mock ' + (id === 'full' ? 'A' : 'B'), 'mock.html?set=' + id));
    if (record.finished) entries.push(task('Review feedback for Mock ' + (id === 'full' ? 'A' : 'B'), 'mock.html?set=' + id));
  }
  const recent = read('diagnostic', {});
  for (const [unit, skill] of (recent.misses || []).slice(0, 4)) entries.push(task(skill + ' · ' + units[unit].title, 'learn.html#lesson-' + (unit + 1)));
  if (!entries.length) entries.push(task('Start with the eight-question diagnostic', '#diagnostic'));
  tasks.replaceChildren(...entries);
}
renderReview();

byId('studio-export').addEventListener('click', () => downloadBackup('fresh-pe-study-backup.json', exportStudy()));
const file = byId('studio-backup');
byId('studio-restore').addEventListener('click', () => file.click());
file.addEventListener('change', async () => {
  const selected = file.files[0];
  file.value = '';
  if (!selected) return;
  try {
    if (selected.size > 5 * 1024 * 1024) throw new Error('This backup is larger than the browser storage limit.');
    const data = JSON.parse(await selected.text());
    if (!window.confirm('Restore the saved PE work from this backup on this device?')) return;
    restoreStudy(data);
    location.reload();
  } catch (error) {
    byId('backup-status').textContent = error instanceof SyntaxError ? 'This file is not a readable PE backup.' : error.message;
  }
});
