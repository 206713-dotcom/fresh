import { renderQuestionPrompt } from './question-parts.mjs';
import { timeRemaining } from './exam.mjs';
import { paperMocks } from './paper-mock-data.mjs?v=paper-catalogue';
import { countWords, papers } from './practice.mjs?v=desk-2';

const duration = 120 * 60 * 1000;
const storageKey = paper => 'paper-mock:' + paper.id;

function readPaper(read, paper) {
  try {
    const value = JSON.parse(read(storageKey(paper)));
    if (Number.isFinite(value?.endsAt) && (value.submittedAt === null || Number.isFinite(value.submittedAt)) &&
        value.answers && typeof value.answers === 'object' && value.marks && typeof value.marks === 'object') return value;
  } catch {}
  return null;
}

export function mountPaperMocks(host, read, write, questionExamActive) {
  host.innerHTML = `
    <p>${paperMocks.length} original practice papers for the 2027–2029 format. Each paper has 80 marks and one two-hour timer.</p>
    <div class="ls-covers" data-covers role="group" aria-label="Paper 1 or Paper 2">
      <button type="button" data-kind="p1" data-part="p1q1"><span aria-hidden="true">1</span><span><b>Paper 1</b><small>Reading. Three texts, four questions of 20 marks.</small></span></button>
      <button type="button" data-kind="p2" data-part="p2q1b"><span aria-hidden="true">2</span><span><b>Paper 2</b><small>Directed writing, 40 marks, and one composition, 40 marks.</small></span></button>
    </div>
    <div class="actions">
      <label>Choose a paper <select data-paper></select></label>
      <button type="button" data-start>Start paper</button>
      <button type="button" data-submit hidden>Submit paper</button>
    </div>
    <p data-paper-status role="status"></p>
    <div data-paper-workspace hidden>
      <div class="actions">
        <label>Question <select data-question></select></label>
        <span data-clock role="timer" aria-label="Paper time remaining"></span>
        <span data-paper-progress></span>
      </div>
      <div class="workspace">
        <article class="panel">
          <h3 data-question-title></h3><div data-question-prompt id="mock-question-prompt" class="paper-text"></div>
          <fieldset data-composition hidden><legend>Choose one composition title</legend></fieldset>
          <div data-paper-sources></div>
        </article>
        <article class="panel">
          <label data-paper-answer-label for="mock-paper-answer">Your response</label>
          <textarea id="mock-paper-answer" rows="12" maxlength="9000"></textarea>
          <output data-paper-words for="mock-paper-answer"></output>
          <button type="button" data-paper-photo>Import answer photo</button>
          <div data-paper-photo-import></div>
          <details data-paper-review hidden>
            <summary>Review this answer</summary>
            <p data-paper-guidance></p>
            <p><a data-paper-specimen>Cambridge specimen mark scheme</a></p>
            <label>My estimated mark <input data-paper-mark type="number" min="0" step="1"></label>
            <output data-paper-total></output>
          </details>
        </article>
      </div>
    </div>`;
  const get = selector => host.querySelector(selector);
  const paperSelect = get('[data-paper]');
  const questionSelect = get('[data-question]');
  const start = get('[data-start]');
  const submit = get('[data-submit]');
  const editor = get('#mock-paper-answer');
  const status = get('[data-paper-status]');
  const photoPanel = get('[data-paper-photo-import]');
  const photoButton = get('[data-paper-photo]');
  photoPanel.innerHTML = AnswerPhotoImport.markup('mock-ocr');
  const resetPhoto = AnswerPhotoImport.wire(photoPanel, photoButton, editor,
    () => paper.id + ':' + (attempt?.endsAt || '') + ':' + question.id);
  const review = get('[data-paper-review]');
  const mark = get('[data-paper-mark]');
  const clock = get('[data-clock]');
  const attempts = new Map(paperMocks.map(paper => [paper.id, readPaper(read, paper)]));
  let paper = paperMocks[0];
  let attempt;
  let question = paper.questions[0];
  let interval;
  for (const definition of papers) {
    const group = document.createElement('optgroup');
    group.label = (definition.id === 'p1' ? 'Paper 1 · ' : 'Paper 2 · ') + definition.title;
    group.append(...paperMocks.filter(item => item.kind === definition.id).map(item => new Option(item.title, item.id)));
    paperSelect.append(group);
  }

  function active() {
    return attempt?.submittedAt === null;
  }
  function save(message) {
    write(storageKey(paper), JSON.stringify(attempt), message);
  }
  function showWords() {
    const words = countWords(editor.value);
    const guidance = question.limit
      ? ' / ' + question.limit + ' words' + (words > question.limit ? ' · Over limit' : '')
      : ' words' + (question.target ? ' · Target ' + question.target : '');
    get('[data-paper-words]').textContent = words + guidance;
  }
  function showProgress() {
    const answered = paper.questions.filter(item => attempt.answers[item.id]?.trim() &&
      (!item.options || Number.isInteger(attempt.composition))).length;
    get('[data-paper-progress]').textContent = answered + '/' + paper.questions.length + ' answered';
    const total = Object.values(attempt.marks).reduce((sum, value) => sum + value, 0);
    get('[data-paper-total]').textContent = 'Estimated total: ' + total + '/80';
  }

  function showQuestion() {
    question = paper.questions.find(item => item.id === questionSelect.value) || paper.questions[0];
    get('[data-question-title]').textContent = question.title + ' · ' + question.marks + ' marks';
    renderQuestionPrompt(get('[data-question-prompt]'), question.prompt || 'Write one composition.');
    const options = get('[data-composition]');
    options.hidden = !question.options;
    options.replaceChildren(options.firstElementChild, ...(question.options || []).map((text,index) => {
      const label = document.createElement('label');
      const radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = 'mock-composition';
      radio.checked = attempt.composition === index;
      radio.disabled = !active();
      radio.addEventListener('change', () => {
        if (!active() || !timeRemaining(attempt.endsAt)) return;
        attempt.composition = index;
        save();
        showProgress();
      });
      label.append(radio, ' ' + text);
      return label;
    }));
    const sourceIds = question.source === 'both' ? Object.keys(paper.sources) : question.source ? [question.source] : [];
    get('[data-paper-sources]').replaceChildren(...sourceIds.map(id => {
      const heading = document.createElement('summary');
      heading.textContent = 'Text ' + id;
      const passage = document.createElement('p');
      passage.className = 'source paper-text';
      // Keep the source string stable for saved ink and retain paragraph references in the question.
      for (const line of paper.sources[id].split(/(?<=\n)/)) {
        const prefix = /^\d+\. /.exec(line)?.[0];
        if (!prefix) { passage.append(line); continue; }
        const number = document.createElement('span');
        number.hidden = true;
        number.textContent = prefix;
        passage.append(number,line.slice(prefix.length));
      }
      const section = document.createElement('details');
      section.open = true;
      section.append(heading, passage);
      return section;
    }));
    editor.value = attempt.answers[question.id] || '';
    editor.readOnly = !active();
    get('[data-paper-answer-label]').textContent = editor.readOnly ? 'Submitted response · read only' : 'Your response';
    editor.spellcheck = false;
    resetPhoto();
    photoButton.hidden = !active();
    review.hidden = active();
    review.open = false;
    get('[data-paper-guidance]').textContent = question.review;
    get('[data-paper-specimen]').href = papers.find(definition => definition.id === paper.kind).markScheme;
    mark.max = question.marks;
    mark.value = attempt.marks[question.id] ?? '';
    showWords();
    showProgress();
  }

  function finish(timedOut) {
    if (!active()) return;
    attempt.submittedAt = Math.min(Date.now(), attempt.endsAt);
    if (location.hash !== '#paper-mocks') history.replaceState(null, '', '#paper-mocks');
    save();
    showPaper();
    status.textContent = timedOut ? 'Time is up. Your saved answers were submitted.' : 'Paper submitted. Review your responses and enter your estimated marks.';
    review.open = true;
  }

  function tick() {
    const seconds = timeRemaining(attempt.endsAt);
    clock.textContent = Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
    if (!seconds) finish(true);
  }

  function showPaper() {
    clearInterval(interval);
    const previousQuestion = questionSelect.value;
    attempt = attempts.get(paper.id);
    const running = active();
    document.documentElement.toggleAttribute('data-paper-active', running);
    paperSelect.disabled = running;
    get('[data-covers]').hidden = running;
    for (const cover of host.querySelectorAll('[data-kind]')) cover.setAttribute('aria-pressed', String(cover.dataset.kind === paper.kind));
    get('[data-paper-workspace]').hidden = !attempt;
    start.hidden = running;
    start.textContent = attempt ? 'Start a new attempt' : 'Start paper';
    submit.hidden = !running;
    clock.hidden = !running;
    status.textContent = attempt && !running ? 'Submitted attempt · review your answers below.' : '';
    paperSelect.value = paper.id;
    questionSelect.replaceChildren(...paper.questions.map(item => new Option(item.title + ' · ' + item.marks + ' marks', item.id)));
    if (paper.questions.some(item => item.id === previousQuestion)) questionSelect.value = previousQuestion;
    if (attempt) showQuestion();
    if (running) {
      interval = setInterval(tick, 250);
      tick();
    }
  }

  // a cover chooses the next paper of its kind that has not been tried
  const covers = [...host.querySelectorAll('[data-kind]')];
  for (const cover of covers) cover.addEventListener('click', () => {
    const own = paperMocks.filter(item => item.kind === cover.dataset.kind);
    if (paper.kind !== cover.dataset.kind) {
      paper = own.find(item => !attempts.get(item.id)) || own[0];
      showPaper();
    }
    paperSelect.focus();
  });

  paperSelect.onchange = () => {
    paper = paperMocks.find(item => item.id === paperSelect.value);
    showPaper();
  };
  questionSelect.onchange = showQuestion;
  start.onclick = () => {
    if (questionExamActive()) {
      status.textContent = 'Submit your timed question attempt before starting a full paper.';
      return;
    }
    if (active()) return;
    if (attempt && !window.confirm('Start a new attempt and replace the saved attempt for this paper?')) return;
    attempt = { answers: {}, marks: {}, endsAt: Date.now() + duration, submittedAt: null };
    attempts.set(paper.id, attempt);
    questionSelect.value = paper.questions[0].id;
    save();
    showPaper();
    editor.focus();
  };
  submit.onclick = () => {
    if (window.confirm('Submit this paper? You can review your answers after submission.')) finish(false);
  };
  editor.addEventListener('input', () => {
    if (!active()) return;
    if (!timeRemaining(attempt.endsAt)) {
      finish(true);
      return;
    }
    attempt.answers[question.id] = editor.value;
    save();
    showWords();
    showProgress();
  });
  mark.addEventListener('change', () => {
    if (active()) return;
    if (!mark.value) delete attempt.marks[question.id];
    else if (mark.validity.valid) attempt.marks[question.id] = mark.valueAsNumber;
    else mark.value = attempt.marks[question.id] ?? '';
    save();
    showProgress();
  });
  const running = paperMocks.find(item => attempts.get(item.id)?.submittedAt === null);
  if (running) paper = running;
  showPaper();
}
