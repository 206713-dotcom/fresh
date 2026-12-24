import { makeHistoryTask } from './history-mark-rubric.mjs';

const instructions = {
  1: 'Answer two questions from Section A and one from Section B. Answer every part of each question you choose.',
  2: 'Choose one Core option and answer its five parts. Use details from the documents and relevant historical knowledge.',
  4: 'Choose one question from a depth study and answer both parts.'
};

function slotLimit(paper, section) {
  return paper === '1' && section.id.startsWith('core-') ? 2 : 1;
}

function slotFor(paper, section) {
  return paper === '1' && section.id.startsWith('core-') ? 'core' : 'main';
}

function formatTime(milliseconds) {
  const remaining = Math.max(0, Math.ceil(milliseconds / 1000));
  const hours = Math.floor(remaining / 3600);
  const minutes = Math.floor(remaining / 60) % 60;
  const seconds = String(remaining % 60).padStart(2, '0');
  return hours ? hours + ':' + String(minutes).padStart(2, '0') + ':' + seconds : minutes + ':' + seconds;
}

export function renderMockExams(exams, state, { element, action, link, reveal, save, topicSelector, writing, markingPanel }) {
  const wrapper = element('div', '', 'history-mock-player');
  const recommended = exams.find((exam) => exam.year === state.course.year && exam.series === state.course.series)?.id;
  const { field, select } = topicSelector(exams.map(({ id, label }) => [id, label]), 'Choose a mock',
    recommended || state.mockExam);
  const output = element('div', '', 'history-mock-paper');
  wrapper.append(field, output);
  let tick;
  const archives = state.mockArchive ??= {};
  wrapper.addEventListener('history-mock-link', event => {
    if (!exams.some(exam => exam.id === event.detail)) return;
    select.value = event.detail;
    render();
  });

  function render() {
    clearInterval(tick);
    const exam = exams.find(({ id }) => id === select.value);
    const run = state.mockRuns[exam.id];
    // the front of the paper: its name, the time and marks, and what to do
    const cover = element('header', '', 'history-mock-cover');
    const summary = element('p', '', 'history-mock-terms');
    summary.append(element('span', exam.minutes + ' minutes'), element('span', exam.marks + ' marks'));
    cover.append(element('h4', exam.label), summary, element('p', instructions[exam.paper]));
    output.replaceChildren(cover);
    if (exam.year && exam.year !== state.course.year) {
      output.append(element('p', 'Extra practice for ' + exam.year + '. Check your course settings for your prescribed topic.'));
    }
    const archive = archives[exam.id] ?? [];
    if (archive.length) {
      const history = element('details');
      history.append(element('summary', 'Previous attempts (' + archive.length + ')'));
      for (const attempt of archive) {
        const entry = element('details');
        entry.append(element('summary', new Date(attempt.saved).toLocaleDateString() + ' · ' + attempt.finished +
          (attempt.score ? ' · ' + attempt.score : '')));
        for (const [key, value] of Object.entries(attempt.drafts)) {
          entry.append(element('h5', 'Question ' + key.slice(('mock-' + exam.id + '-').length)), element('p', value));
        }
        history.append(entry);
      }
      output.append(history);
    }
    if (!run) {
      const actions = element('div', '', 'history-section-links');
      actions.append(
        action('Start timed mock', () => start(exam, 1)),
        action('Start with 25% extra time', () => start(exam, 1.25)),
        action('Start untimed mock', () => start(exam, 0))
      );
      for (const other of [...actions.children].slice(1)) other.classList.add('is-quiet');
      output.append(actions);
      return;
    }
    if (run.deadline && run.deadline <= Date.now() && !run.finished) {
      run.finished = 'Time is up.';
      save();
    }
    const header = element('div', '', 'history-section-links');
    const status = element('p');
    status.setAttribute('role', 'status');
    const timer = element('time');
    timer.setAttribute('aria-label', 'Time remaining');
    const finish = action('Finish mock and see guidance', () => {
      const selected = groups.filter(group => run.selected.includes(group.number));
      const missing = selected.flatMap(group => group.answers).filter(answer => !answer.querySelector('textarea').value.trim()).length;
      const required = exam.paper === '1' ? 3 : 1;
      const message = 'Selected ' + selected.length + ' of ' + required + ' required questions. ' +
        missing + ' selected parts are blank. Finish this mock?';
      if (window.confirm(message)) complete('Mock finished.');
    });
    if (!run.finished && run.deadline) header.append(timer);
    if (!run.finished) header.append(finish);
    if (run.finished) header.append(action('Archive attempt and start another', () => {
      const prefix = 'mock-' + exam.id + '-';
      const drafts = Object.fromEntries(Object.entries(state.drafts).filter(([key]) => key.startsWith(prefix)));
      (archives[exam.id] ??= []).unshift({ saved: Date.now(), finished: run.finished, drafts, score: run.score });
      for (const key of Object.keys(drafts)) delete state.drafts[key];
      delete state.mockRuns[exam.id];
      save();
      render();
      output.querySelector('button')?.focus();
    }));
    const batch = element('div', '', 'history-mock-batch');
    const batchStatus = element('p');
    batchStatus.setAttribute('role', 'status');
    // marking is the student's own, against each part's mark scheme: it works in every browser
    const markSelected = action('Add up my marks for the selected questions', assessSelected);
    batch.append(markSelected, batchStatus);
    output.append(header, status, batch);
    const groups = [];
    const firstCore = state.course.core || 'A';
    const firstDepth = state.course.depth || 'ww1';

    for (const section of exam.sections) {
      const panel = element('details', '', 'history-mock-section');
      panel.open = section.id === 'core-' + firstCore || section.id === firstDepth ||
        section.groups.some(({ number }) => run.selected.includes(number));
      panel.append(element('summary', section.title));
      for (const group of section.groups) {
        const card = element('section', '', 'history-mock-question');
        const title = element('h4', group.number + '. ' + group.title);
        const label = element('label', '', 'history-mock-choice');
        const checkbox = element('input');
        checkbox.type = 'checkbox';
        checkbox.checked = run.selected.includes(group.number);
        label.append(checkbox, ' Answer question ' + group.number);
        card.append(title, label);
        if (group.context) card.append(element('p', group.context));
        if (group.background) card.append(element('p', group.background));
        const workspace = element('div', '', group.sources ? 'history-source-workspace' : '');
        if (group.sources) {
          const sourceList = element('details', '', 'history-mock-sources');
          sourceList.append(element('summary', 'Read sources A–' + 'ABCDE'[group.sources.length - 1]));
          for (const [index, [provenance, excerpt, url]] of group.sources.entries()) {
            const figure = element('figure');
            figure.append(element('figcaption', 'Source ' + 'ABCDE'[index] + ' · Adapted · ' + provenance),
              element('blockquote', excerpt), link('View source reference', url));
            sourceList.append(figure);
          }
          sourceList.append(element('p', 'Source passages are adapted for this mock.'), action('Print source pack', () => {
            card.dataset.printSources = '';
            try { window.print(); }
            finally { delete card.dataset.printSources; }
          }));
          workspace.append(sourceList);
        }
        const parts = element('ol', '', 'history-mock-parts');
        parts.type = 'a';
        const answers = [];
        const schemes = [];
        const assessments = [];
        const sources = group.sources?.map(([provenance, passage], index) =>
          ({ label: 'ABCDE'[index], provenance, passage }));
        for (const part of group.parts) {
          const { letter, marks, prompt, guidance } = part;
          const item = element('li');
          const answer = writing('mock-' + exam.id + '-' + group.number + '-' + letter, 'Your answer (' + letter + ')');
          const scheme = reveal('Marking guidance (' + letter + ')', guidance);
          const task = makeHistoryTask(exam.paper, part, { background: group.background, sources });
          const assessment = markingPanel(answer, task);
          const question = element('p', prompt + ' ', 'history-mock-prompt');
          question.append(element('b', '[' + marks + ']'));
          item.append(question, answer, assessment.panel, scheme);
          if (run.finished && group.topic) {
            scheme.append(link('Review with the source annotation desk',
              '../study-workspaces/?subject=history&pack=' + encodeURIComponent(group.topic) +
              '&part=' + 'abcde'.indexOf(letter) + '#paper2'));
          }
          parts.append(item);
          answers.push(answer);
          schemes.push(scheme);
          assessments.push({ ...assessment, marks });
        }
        workspace.append(parts);
        card.append(workspace);
        const slot = slotFor(exam.paper, section);
        const limit = slotLimit(exam.paper, section);
        groups.push({ number: group.number, slot, limit, checkbox, answers, schemes, assessments });
        checkbox.addEventListener('change', () => {
          if (checkbox.checked) run.selected.push(group.number);
          else run.selected = run.selected.filter((number) => number !== group.number);
          update();
          save();
        });
        panel.append(card);
      }
      output.append(panel);
    }

    async function assessSelected() {
      markSelected.disabled = true;
      const selected = groups.filter(({ number }) => run.selected.includes(number)).flatMap(({ assessments }) => assessments);
      const scores = [];
      try {
        for (const [index, assessment] of selected.entries()) {
          if (!batch.isConnected) return;
          batchStatus.textContent = 'Adding up part ' + (index + 1) + ' of ' + selected.length + '…';
          scores.push(await assessment.assess());
          if (scores.at(-1) === null) {
            batchStatus.textContent = 'One part is not marked yet. Mark it, then add up your marks again.';
            return;
          }
        }
        const earned = scores.reduce((sum, mark) => sum + mark, 0);
        const maximum = selected.reduce((sum, part) => sum + part.marks, 0);
        run.score = earned + '/' + maximum;
        save();
        batchStatus.replaceChildren(document.createTextNode('Your marks for the selected questions · ' + run.score + ' '),
          link('Practice historical skills', '#history-skills'), document.createTextNode(' · '), link('Open review', '#history-review'));
      } finally {
        markSelected.disabled = false;
      }
    }

    function update() {
      batch.hidden = !run.finished || !run.selected.length;
      const picked = { core: 0, main: 0 };
      for (const item of groups) {
        if (run.selected.includes(item.number)) picked[item.slot]++;
      }
      for (const item of groups) {
        const selected = run.selected.includes(item.number);
        item.checkbox.disabled = Boolean(run.finished) || (!selected && picked[item.slot] >= item.limit);
        for (const answer of item.answers) {
          answer.hidden = !selected;
          answer.querySelector('textarea').readOnly = Boolean(run.finished);
          answer.querySelector('[data-history-photo]').disabled = Boolean(run.finished);
          if (run.finished || !selected) window.HandwrittenAnswerPhoto?.closeIn(answer);
        }
        for (const scheme of item.schemes) scheme.hidden = !run.finished;
        for (const { panel } of item.assessments) panel.hidden = !run.finished || !selected;
      }
      status.textContent = run.finished ? run.finished + ' Mark your answers or open the marking guidance.'
        : exam.paper === '1' ? picked.core + ' of 2 Core questions and ' + picked.main + ' of 1 depth-study question selected.'
          : picked.main + ' of 1 question selected.';
    }

    function complete(message) {
      clearInterval(tick);
      run.finished = message;
      save();
      const returnFocus = header.contains(document.activeElement) && !wrapper.closest('[hidden]');
      render();
      const result = output.querySelector('[role=status]');
      result.tabIndex = -1;
      if (returnFocus) result.focus();
    }

    function updateTimer() {
      if (!wrapper.isConnected) {
        clearInterval(tick);
        return;
      }
      const remaining = run.deadline - Date.now();
      if (remaining <= 0) {
        complete('Time is up.');
        return;
      }
      timer.textContent = formatTime(remaining);
    }

    update();
    if (!run.finished && run.deadline) {
      timer.textContent = formatTime(run.deadline - Date.now());
      tick = setInterval(updateTimer, 1000);
    }
  }

  function start(exam, timeMultiplier) {
    state.mockRuns[exam.id] = { selected: [], deadline: timeMultiplier ? Date.now() + exam.minutes * timeMultiplier * 60000 : null };
    save();
    render();
    output.querySelector('button').focus();
  }

  select.addEventListener('change', () => {
    state.mockExam = select.value;
    save();
    render();
  });
  render();
  return wrapper;
}
