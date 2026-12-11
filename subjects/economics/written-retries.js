const writtenRetryDelay = 3 * 86400000;
const writtenRetryKey = 'written-retries';
const activeWrittenRetries = new Set();

function writtenRetryEntries(now = Date.now()) {
  const saved = readPracticeAnswers();
  const previous = revisionState(writtenRetryKey, {});
  const seen = new Set([...Object.keys(saved).filter(id => saved[id]?.answer),
    ...Object.values(previous).map(item => item.question)]);
  const entries = [];
  const activeIds = new Set();
  const add = (id, q, attempt, at, source, href) => {
    const { score, answer } = attempt;
    if (!q.topic || !Number.isInteger(score) || score < 0 || score >= q.marks) return;
    const retry = previous[id];
    const firstSeen = Number.isFinite(at) ? at : 0;
    activeIds.add(id);
    entries.push(retry?.original ? { ...retry.original, id, retry } :
      { id, q, score, answer, firstSeen, due:firstSeen + writtenRetryDelay, source, href, retry });
    seen.add(q.id);
  };
  for (const q of questions) {
    if (q.options) continue;
    const version = revisionState('writing-' + q.id, []).at(-1);
    const practice = saved[q.id];
    const useReview = version?.grade && (!Number.isInteger(practice?.score) ||
      (version.at ?? 0) > (practice.at ?? 0));
    const attempt = useReview ? { answer:version.answer, score:version.grade.score, at:version.at } : practice;
    if (attempt) add('practice-' + q.id + '-' + (attempt.at ?? 0), q, attempt, attempt.at,
      'Written practice', (useReview ? '#revision-writing/' : '#practice/question/') + q.id);
  }
  for (const mock of mockHistory()) {
    if (mock.mode !== 'p2') continue;
    for (const item of mock.corrections ?? []) {
      if (item.score === null) continue;
      const q = mockQuestionDetails(mock, item.key);
      if (!q) continue;
      add('mock-' + mock.id + '-' + item.key, q, item, mock.at, revisionMockLabel(mock.mode, mock.paper),
        mockCorrectionHref(mock, item.key));
    }
  }
  for (const [id, retry] of Object.entries(previous)) {
    if (retry.original && !activeIds.has(id)) entries.push({ ...retry.original, id, retry });
  }
  return { seen, due: entries.filter(row => !row.retry?.finished && row.due <= now)
    .sort((a,b) => b.firstSeen-a.firstSeen || (b.q.marks-b.score)-(a.q.marks-a.score)),
    later: entries.filter(row => !row.retry?.finished && row.due > now).sort((a,b) => a.due-b.due),
    completed: entries.filter(row => row.retry?.finished).sort((a,b) => b.retry.finished-a.retry.finished) };
}

function writtenRetryQuestion(row, seen) {
  if (row.retry?.question) return questions.find(q => q.id === row.retry.question);
  const prompt = q => q.q ?? q.prompt;
  const original = new Set(prompt(row.q).toLowerCase().match(/[a-z]{4,}/g) ?? []);
  const command = prompt(row.q).match(/^[a-z]+/i)?.[0].toLowerCase();
  const fit = q => {
    const words = new Set(prompt(q).toLowerCase().match(/[a-z]{4,}/g) ?? []);
    const shared = [...words].filter(word => original.has(word)).length;
    return shared / Math.max(words.size, original.size, 1) + Number(prompt(q).match(/^[a-z]+/i)?.[0].toLowerCase() === command);
  };
  const candidates = questions.filter(q => !q.options && q.scheme && !seen.has(q.id) && q.topic === row.q.topic &&
    questionPattern(q) !== questionPattern(row.q) &&
    questionFingerprint(q) !== questionFingerprint(row.q));
  const sameMarks = candidates.filter(q => q.marks === row.q.marks);
  return (sameMarks.length ? sameMarks : candidates).sort((a,b) => fit(b)-fit(a))[0];
}

function writtenRetryHref(id) {
  return '#revision-written-retry/' + encodeURIComponent(id);
}

function writtenRetryList() {
  const queue = writtenRetryEntries();
  const rows = (items, label) => items.length ? '<h3>' + label + '</h3><ul>' + items.map(row =>
    '<li>' + link(studyTopicName(row.q.topic) + ' · ' + row.score + '/' + row.q.marks,
      writtenRetryHref(row.id), 'text-link') + ' <span class="muted">· ' + escapeHtml(row.source) +
      (row.due > Date.now() ? ' · Due ' + escapeHtml(new Date(row.due).toLocaleDateString()) : '') +
      '</span></li>').join('') + '</ul>' : '';
  return '<section class="panel revision-queue"><h2>Written retries</h2><p>Retry missed marks from written practice and Paper 2. Follow-up questions are due three days after your attempt.</p>' +
    (queue.due.length || queue.later.length || queue.completed.length
      ? rows(queue.due, 'Due now') + rows(queue.later, 'Coming up') + rows(queue.completed, 'Completed')
      : '<p class="muted">Marked written questions with missed marks will appear here.</p>') + '</section>';
}

function writtenRetryView(route) {
  const [id, origin] = route?.split('~') ?? [];
  const goBack = origin === 'today' ? '#revision-review' : '#revision-mistakes';
  const back = link(origin === 'today' ? '← Revise today' : '← Mistakes log', goBack, 'text-link');
  const queue = writtenRetryEntries();
  const row = [...queue.due, ...queue.later, ...queue.completed].find(item => item.id === id);
  if (!row) return back + revisionHeading('', 'Written retry', 'This attempt is unavailable in this browser.');
  const question = writtenRetryQuestion(row, queue.seen);
  const intro = back + revisionHeading('', 'Written retry', escapeHtml(studyTopicName(row.q.topic) + ' · ' + row.q.marks + ' marks'));
  if (!question) return intro + '<section class="panel"><p>There is no fresh written question on this topic. Use the original feedback to rewrite your answer.</p>' +
    link('Open original question', row.href, 'button primary') + '</section>';
  const retry = row.retry;
  const original = '<h2>Original answer · ' + row.score + '/' + row.q.marks + '</h2><p><strong>' +
    escapeHtml(row.q.q ?? row.q.prompt) + '</strong></p><p class="mark-scheme">' +
    escapeHtml(row.answer || 'No written answer was saved.') + '</p>' + link('Open original question', row.href, 'text-link');
  const finished = retry?.finished;
  const followUp = '<h2>Follow-up question' + (!finished ? ' · ' + question.marks + ' marks' : '') + (finished ? ' · ' + (retry.grade ? retry.grade.score + '/' + question.marks : 'Self-checked') : '') +
    '</h2>' + (question.case ? '<p>' + escapeHtml(question.case) + '</p>' : '') +
    '<p><strong>' + escapeHtml(question.q) + '</strong></p>' +
    (finished ? '<p class="mark-scheme">' + escapeHtml(retry.answer) + '</p>' +
      (retry.grade ? EconPractice.resultHtml(retry.grade, question) : '') : '');
  const scheme = '<details><summary>Mark scheme</summary><p class="mark-scheme">' + escapeHtml(question.scheme) + '</p></details>';
  if (finished) return intro + '<div class="writing-review-layout"><section class="panel">' + original +
    '</section><section class="panel">' + followUp + scheme + '</section></div>' +
    '<p>' + link('Continue revision', goBack, 'button primary') + '</p>';
  return intro + '<form id="written-retry" class="panel"><input type="hidden" name="question" value="' + escapeHtml(question.id) + '">' +
    followUp + '<label class="field">Your answer<textarea name="answer" required maxlength="8000">' +
    escapeHtml(retry?.answer ?? '') + '</textarea></label><div class="row"><button class="primary" name="method" value="mark">Mark and compare</button>' +
    '<button name="method" value="self">Save and self-check</button></div><p id="revision-save-status" role="status"></p></form>';
}

function setupWrittenRetry(route) {
  const form = document.querySelector('#written-retry');
  if (!form) return;
  const [id] = route.split('~');
  const question = questions.find(q => q.id === form.elements.question.value);
  const queue = writtenRetryEntries();
  const row = [...queue.due, ...queue.later].find(item => item.id === id);
  if (!question || !row) return;
  const status = form.querySelector('[role="status"]');
  const answer = form.elements.answer;
  const original = { ...row, q:{ id:row.q.id, q:row.q.q ?? row.q.prompt, marks:row.q.marks, topic:row.q.topic } };
  delete original.retry;
  delete original.id;
  const save = patch => {
    const current = revisionState(writtenRetryKey, {});
    if (current[id]?.finished || (current[id]?.question && current[id].question !== question.id)) return false;
    return saveRevisionState(writtenRetryKey, { ...current,
      [id]:{ question:question.id, original, answer:answer.value, ...patch } });
  };
  if (activeWrittenRetries.has(id)) {
    answer.readOnly = true;
    for (const button of form.querySelectorAll('button')) button.disabled = true;
    status.textContent = 'This answer is already being marked. Reopen the retry when marking finishes.';
    return;
  }
  answer.oninput = () => save({});
  form.onsubmit = async event => {
    event.preventDefault();
    const response = answer.value.trim();
    if (!response) {
      status.textContent = 'Write an answer first.';
      return;
    }
    if (activeWrittenRetries.has(id)) {
      status.textContent = 'This answer is already being marked. Reopen the retry when marking finishes.';
      return;
    }
    if (!save({})) return;
    activeWrittenRetries.add(id);
    const buttons = [...form.querySelectorAll('button')];
    buttons.forEach(button => button.disabled = true);
    answer.readOnly = true;
    status.textContent = 'Saving your answer…';
    try {
      const grade = event.submitter?.value === 'self' ? null :
        await EconPractice.mark(question, response, message => { status.textContent = message; });
      if (save({ grade, finished:Date.now() }) && form.isConnected) render();
    } catch (error) {
      status.textContent = (error.message || 'Marking did not finish.') + ' Your answer is saved. You can retry or self-check.';
    } finally {
      activeWrittenRetries.delete(id);
      buttons.forEach(button => button.disabled = false);
      answer.readOnly = false;
    }
  };
}
