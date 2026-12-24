import {pageHead} from '../page.js?v=3';

export const practiceSections = {
  pseudocode: ['Pseudocode training', 'Trace the values line by line or write an algorithm of your own.'],
  scenario: ['15-mark scenarios', 'Choose Cambridge-style pseudocode or Python. Each language has its own draft and worked solution.'],
  written: ['Longer answers', 'Choose a mark value and practise giving distinct points and explanations.'],
  'trace-tables': ['Trace tables', 'Record the changes in variables as each iteration runs.'],
  flowcharts: ['Flowcharts', 'Complete the decisions and branches.'],
  'truth-tables': ['Truth tables', 'Work through each combination of inputs and check intermediate results.'],
  sql: ['SQL', 'Write a query using the supplied table, then compare the expected output.'],
};

export function practiceView(section) {
  const [title, description] = practiceSections[section];
  const tabs = Object.entries(practiceSections).map(([id, [text]]) =>
    `<a class="chip${id === section ? ' is-on' : ''}" href="#/exam/${id}"${id === section ? ' aria-current="page"' : ''}>${text}</a>`).join('');
  return `<div class="cs-practice">
    ${pageHead({path: ['Exam practice desk'], kicker: 'Papers 1 and 2 · 0478', title: 'Exam practice desk', lead: 'Original questions in the style of the exam, each with an explanation or a worked solution.', pic: 'exam', id: 'cs-practice-title'})}
    <nav class="chips cs-tabs" aria-label="Kinds of question">${tabs}</nav>
    <section class="cs-card panel" aria-labelledby="cs-task-title">
      <div class="cs-task-head"><div><h2 id="cs-task-title">${title}</h2><p>${description}</p></div>
        <div class="cs-desk-settings"><label for="cs-exam-year">Exam year</label><select id="cs-exam-year" title="The desk remembers your scenario language for each exam year"><option>2026</option><option selected>2027</option><option>2028</option></select></div></div>
      <div id="cs-practice-work" aria-busy="true"><p role="status">Loading questions…</p></div>
    </section>
  </div>`;
}
