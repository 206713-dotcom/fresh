import { banks, writtenBank, writtenMarks } from './bank.mjs';
import { pythonModels } from './python-models.mjs';
import { books } from './skills.mjs';
import { wireCodeEditor } from './editor.mjs';
import { markAnswer } from './marking.mjs?v=qwen3-10';
import { markPoints } from './mark-points.mjs?v=6';

// only AI marking waits for the download (fresh-ai-gate.js): writing and Mark it myself (../../self-mark.js) never do
window.FreshAIGate?.essay('Computer Science', '[data-ai-mark]');



function node(tag, text = '') {
  const element = document.createElement(tag);
  element.textContent = text;
  return element;
}

function button(text) {
  const element = node('button', text);
  element.type = 'button';
  element.className = 'cs-action';
  return element;
}

function selectControl(label, options) {
  const wrapper = node('label', label);
  const select = node('select');
  for (const [value, title] of options) {
    const option = node('option', title);
    option.value = value;
    select.append(option);
  }
  wrapper.append(select);
  return { wrapper, select };
}

function details(label, content) {
  const element = node('details');
  element.append(node('summary', label), content);
  return element;
}

function editor(label, key, language) {
  const wrapper = node('label', label);
  const input = node('textarea');
  input.spellcheck = false;
  const status = node('small');
  status.setAttribute('role', 'status');
  try {
    input.value = localStorage.getItem(key) ?? '';
  } catch {
    status.textContent = 'Draft storage is unavailable.';
  }
  input.addEventListener('input', () => {
    try {
      localStorage.setItem(key, input.value);
    } catch {
      status.textContent = 'Draft storage is unavailable.';
    }
  });
  wrapper.append(input, status);
  if (!language) return { wrapper, input };
  const shell = node('div');
  shell.className = 'cs-editor';
  shell.append(wireCodeEditor(input, language), wrapper);
  return { wrapper: shell, input };
}

function mountBank(output, bank, render, extraControl) {
  const previous = button('Previous');
  const next = button('Next');
  const random = button('Random question');
  const form = node('form');
  form.className = 'cs-controls';
  const label = node('label', 'Question number');
  const number = node('input');
  number.type = 'number';
  number.min = 1;
  number.max = bank.length;
  number.required = true;
  label.append(number);
  const go = node('button', 'Go');
  go.type = 'submit';
  go.className = 'cs-action';
  form.append(label, go);
  const { wrapper, select } = selectControl('Question list', [
    ...bank.originals.map((item, index) => [index, item.title ?? item[0]]),
    ['generated', 'Generated practice questions'],
  ]);
  const status = node('p');
  status.setAttribute('role', 'status');
  const buttons = node('div');
  buttons.className = 'cs-controls';
  buttons.append(previous, next, random);
  const body = node('div');
  const controls = node('div');
  controls.className = 'cs-question-tools';
  controls.append(wrapper, form);
  if (extraControl) controls.append(extraControl.wrapper);
  status.className = 'cs-question-position';
  output.append(controls, buttons, status, body);
  let index = 0;
  function show(value) {
    index = Math.min(bank.length - 1, Math.max(0, value));
    select.value = index < bank.originals.length ? index : 'generated';
    number.value = index + 1;
    status.textContent = 'Question ' + (index + 1).toLocaleString() + ' of ' + bank.length.toLocaleString();
    previous.disabled = index === 0;
    next.disabled = index === bank.length - 1;
    body.replaceChildren(...render(bank.get(index), index));
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    show(number.valueAsNumber - 1);
  });
  select.addEventListener('change', () => show(select.value === 'generated' ? bank.originals.length : Number(select.value)));
  previous.addEventListener('click', () => show(index - 1));
  next.addEventListener('click', () => show(index + 1));
  random.addEventListener('click', () => {
    const draw = Math.floor(Math.random() * (bank.length - 1));
    show(draw >= index ? draw + 1 : draw);
  });
  extraControl?.select.addEventListener('change', () => show(index));
  show(0);
}

function renderDrill([title, prompt, code, expected, solution], index) {
  const body = node('div');
  body.append(node('h3', title), node('p', prompt));
  if (!code) {
    const draft = editor('Your pseudocode', index === 5 ? 'fresh:0478:drill-loop' : 'fresh:0478:drill:' + index, 'Pseudocode');
    body.append(draft.wrapper, details('Show worked solution', node('pre', solution)));
    return [body];
  }
  const label = node('label', 'Output');
  const input = node('input');
  input.type = 'text';
  input.className = 'cs-output';
  input.autocomplete = 'off';
  input.autocapitalize = 'off';
  input.spellcheck = false;
  if (/^-?\d+$/.test(expected)) input.inputMode = 'numeric';
  label.append(input);
  const check = button('Check output');
  const status = node('p');
  status.setAttribute('role', 'status');
  function checkOutput() {
    const value = input.value.trim().replace(/^["']|["']$/g, '');
    status.textContent = !value ? 'Enter your predicted output first.'
      : value.toLowerCase() === expected.toLowerCase() ? 'Correct. ' + solution
      : 'Try again. Trace each line or open the explanation.';
  }
  check.addEventListener('click', checkOutput);
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') checkOutput();
  });
  body.append(node('pre', code), label, check, status, details('Show explanation', node('p', solution)));
  return [body];
}

function questionView(task, coding, language) {
  const view = node('article');
  const draft = editor(coding ? 'Your solution' : 'Your answer', 'fresh:0478:' + task.id + (language === 'Python' ? ':python' : ''), coding ? language : undefined);
  const model = language === 'Python' ? (task.python ?? pythonModels[task.id]) : task.model;
  const mark = button('Mark with AI');
  const self = button('Mark it myself');
  self.hidden = !window.SelfMark;
  const actions = node('div');
  actions.className = 'cs-controls';
  actions.append(self, mark);
  draft.input.dataset.aiAnswer = '';
  mark.dataset.aiMark = '';
  const status = node('p');
  status.setAttribute('role', 'status');
  const results = node('div');
  const rubric = node('ul');
  for (const [name, cap] of task.criteria) rubric.append(node('li', name + ' · ' + cap + ' marks'));
  draft.input.addEventListener('input', () => {
    results.replaceChildren();
    if (!mark.disabled) status.textContent = '';
  });
  // one part per criterion: its mark-scheme points to tick, or (code) the marks to choose
  const pointText = point => [].concat(point).join(' / ').replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
  self.addEventListener('click', () => {
    if (!draft.input.value.trim()) { status.textContent = 'Write an answer first.'; draft.input.focus(); return; }
    const id = 'desk:' + task.id, points = coding ? null : markPoints[task.id];
    status.textContent = '';
    window.SelfMark.start(id);
    results.innerHTML = window.SelfMark.html(id, {
      max: task.marks, button: 'cs-action',
      groups: task.criteria.map(([title, max], i) => ({ title, max, points: (points?.[i] ?? []).map(pointText) })),
      save: () => {},
    });
  });
  mark.addEventListener('click', async () => {
    const answer = draft.input.value.trim();
    if (!answer || answer.length > 10000) {
      status.textContent = answer ? 'Keep your answer under 10,000 characters for marking.' : 'Write an answer first.';
      return;
    }
    results.replaceChildren();
    mark.disabled = true;
    status.textContent = 'Starting the on-device marker…';
    try {
      const result = await markAnswer({
        subject: 'computer-science', prompt: task.prompt, criteria: task.criteria,
        example: model, points: coding ? undefined : markPoints[task.id], target: coding ? 'Paper 2 scenario algorithm written in ' + language + '.' : 'Extended written answer.'
      }, answer, (message) => { status.textContent = message; });
      if (draft.input.value.trim() !== answer) {
        status.textContent = 'Your draft changed during marking. Submit it again for updated feedback.';
        return;
      }
      status.textContent = 'AI practice estimate · ' + result.total + '/' + task.marks;
      for (const item of result.criteria) {
        results.append(node('p', item.name + ' · ' + item.mark + '/' + item.max + '. ' + item.comment));
        if (item.evidence) results.append(node('blockquote', item.evidence));
      }
      results.append(node('p', 'Next step: ' + result.nextStep));
    } catch (error) {
      status.textContent = error.message;
    } finally {
      mark.disabled = false;
    }
  });
  view.append(node('h3', task.title + ' · ' + task.marks + ' marks'), node('p', task.prompt),
    draft.wrapper, actions, node('p', 'Mark it myself needs no download. AI marking requires WebGPU and downloads a model on first use. Your draft is marked on your device.'),
    status, results, details(coding ? 'Show ' + language + ' model answer' : 'Show model answer', node(coding ? 'pre' : 'p', model)),
    details('Show practice rubric', rubric));
  return view;
}

function dataTable(headers, rows, cellContent = (value) => String(value)) {
  const table = node('table');
  const head = node('thead');
  const headings = node('tr');
  for (const header of headers) {
    const cell = node('th', header);
    cell.scope = 'col';
    headings.append(cell);
  }
  head.append(headings);
  const body = node('tbody');
  rows.forEach((row, rowIndex) => {
    const tr = node('tr');
    row.forEach((value, column) => {
      const cell = node('td');
      cell.append(cellContent(value, rowIndex, column));
      tr.append(cell);
    });
    body.append(tr);
  });
  table.append(head, body);
  const scroll = node('div');
  scroll.className = 'cs-table';
  scroll.append(table);
  return scroll;
}

function checkAnswers(entries) {
  const check = button('Check answers');
  const status = node('p');
  status.setAttribute('role', 'status');
  check.addEventListener('click', () => {
    let correct = 0;
    for (const [input, expected] of entries) {
      const matches = input.value.trim() === String(expected);
      if (matches) correct++;
      if (matches) input.removeAttribute('aria-invalid');
      else input.setAttribute('aria-invalid', 'true');
    }
    status.textContent = correct + ' of ' + entries.length + ' correct.' +
      (correct === entries.length ? '' : ' Recheck the highlighted answers.');
  });
  return [check, status];
}

function renderTable(id, [, prompt, code, headers, rows, explanation]) {
  const entries = [];
  const table = dataTable(headers, rows, (value, row, column) => {
    const heading = headers[column];
    const trace = id === 'trace-tables';
    if (trace ? heading === 'I' : !['X', 'Y', 'Q'].includes(heading)) return String(value);
    const input = node('input');
    input.inputMode = 'numeric';
    input.setAttribute('aria-label', heading + ', row ' + (row + 1));
    entries.push([input, value]);
    return input;
  });
  const worked = node('div');
  worked.append(dataTable(headers, rows), node('p', explanation));
  return [node('p', prompt), node('pre', code), table, ...checkAnswers(entries), details('Show completed table', worked)];
}

function renderFlowchart({ prompt, steps, explanation }) {
  const chart = node('ol');
  chart.className = 'cs-flowchart';
  const entries = [];
  for (const [label, shape, choices] of steps) {
    const step = node('li');
    step.className = 'cs-flow-' + shape;
    if (label.endsWith(' branch')) step.classList.add('cs-flow-branch');
    if (choices) {
      const options = choices.map((answer, index) => [String(index), answer]);
      if (label === 'Yes branch') options.reverse();
      const { wrapper, select } = selectControl(label, [['', 'Choose a step'], ...options]);
      step.append(wrapper);
      entries.push([select, '0']);
    } else step.append(node('span', label));
    chart.append(step);
  }
  const worked = node('ol');
  for (const [label, , choices] of steps) worked.append(node('li', choices ? label + ' · ' + choices[0] : label));
  const solution = node('div');
  solution.append(worked, node('p', explanation));
  return [node('p', prompt), chart, ...checkAnswers(entries), details('Show worked flowchart', solution)];
}

function renderSql([, prompt, query, headers, rows, source = books], index) {
  const draft = editor('Your SQL query', 'fresh:0478:sql:' + index, 'SQL');
  const worked = node('div');
  worked.append(node('pre', query), node('h3', 'Expected output'), dataTable(headers, rows));
  return [node('p', prompt), node('h3', 'Books table'), dataTable(['Title', 'Category', 'Price'], source),
    draft.wrapper, details('Show model query and expected output', worked)];
}

const preferenceKey = 'fresh:0478:practice-settings';
const examYears = ['2026', '2027', '2028'];
let preferences = { year: '2027', languages: {} };
try {
  const saved = JSON.parse(localStorage.getItem(preferenceKey));
  if (examYears.includes(saved?.year)) preferences.year = saved.year;
  if (saved?.languages && typeof saved.languages === 'object') preferences.languages = saved.languages;
} catch {
  // The desk still works when settings storage is unavailable.
}

function savePreferences() {
  try { localStorage.setItem(preferenceKey, JSON.stringify(preferences)); } catch { /* Storage is optional. */ }
}

export function mountPractice(output, section) {
  const year = output.closest('.cs-practice').querySelector('#cs-exam-year');
  year.value = preferences.year;
  year.addEventListener('change', () => {
    preferences.year = year.value;
    savePreferences();
  });

  if (section === 'written') {
    const marks = selectControl('Marks per question', writtenMarks.map(mark => [mark, mark + ' marks']));
    const body = node('div');
    output.replaceChildren(marks.wrapper, body);
    function showMarks() {
      body.replaceChildren();
      mountBank(body, writtenBank(Number(marks.select.value)), task => [questionView(task, false)]);
    }
    marks.select.addEventListener('change', showMarks);
    showMarks();
  } else if (section === 'scenario') {
    const language = selectControl('Answer language', [['Pseudocode', 'Pseudocode'], ['Python', 'Python']]);
    const preferredLanguage = () => preferences.languages[year.value] === 'Python' ? 'Python' : 'Pseudocode';
    language.select.value = preferredLanguage();
    language.select.addEventListener('change', () => {
      preferences.languages[year.value] = language.select.value;
      savePreferences();
    });
    year.addEventListener('change', () => {
      language.select.value = preferredLanguage();
      language.select.dispatchEvent(new Event('change'));
    });
    mountBank(output, banks.scenario, task => [questionView(task, true, language.select.value)], language);
  } else {
    const render = {
      pseudocode: renderDrill,
      'trace-tables': task => renderTable(section, task),
      'truth-tables': task => renderTable(section, task),
      flowcharts: renderFlowchart,
      sql: renderSql,
    };
    mountBank(output, banks[section], render[section]);
  }
}
