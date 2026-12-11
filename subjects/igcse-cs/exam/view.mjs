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
    `<a href="#/exam/${id}"${id === section ? ' aria-current="page"' : ''}>${text}</a>`).join('');
  return `<section class="cs-practice" aria-labelledby="cs-practice-title">
    <header class="cs-hero">
      <p>Cambridge IGCSE Computer Science · 0478</p>
      <h1 id="cs-practice-title">Exam Practice Desk</h1>
      <p>Work through original practice questions and check your answers against explanations or worked solutions.</p>
    </header>
    <div class="cs-desk-settings">
      <label for="cs-exam-year">Exam year</label>
      <select id="cs-exam-year"><option>2026</option><option selected>2027</option><option>2028</option></select>
      <p>The desk remembers your scenario language for each exam year.</p>
    </div>
    <nav class="cs-tabs" aria-label="Practice sections">${tabs}</nav>
    <section class="cs-card" aria-labelledby="cs-task-title">
      <h2 id="cs-task-title">${title}</h2>
      <p>${description}</p>
      <div id="cs-practice-work" aria-busy="true"><p role="status">Loading questions…</p></div>
    </section>
  </section>`;
}
