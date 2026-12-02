const dailyRevisionKey = 'daily-revision';
const dailyCardRatings = ['Again', 'Hard', 'Good', 'Easy'];

function revisionDay(now = new Date()) {
  return [now.getFullYear(), now.getMonth() + 1, now.getDate()].map(n => String(n).padStart(2, '0')).join('-');
}

function dailyCardProgress() {
  try { return JSON.parse(localStorage.getItem('econ.cards')) ?? {}; }
  catch { return {}; }
}

function chooseDailyQuestions(pool, seen, gaps) {
  // Rotate the starting chapter for students who have no results yet.
  const day = Math.floor(Date.now() / 86400000);
  if (!pool.length) return { ids:[] };
  const chapter = q => Number(q.topic[0]);
  const fresh = pool.filter(q => !seen.has(q.id));
  const candidates = fresh.length ? fresh : pool;
  for (const gap of gaps) {
    const question = candidates.find(q => q.topic === gap.code);
    if (question) return { topic:gap.code, ids:[question.id] };
  }
  const chapters = [...new Set(candidates.map(chapter))].sort();
  const start = day % chapters.length;
  const ids = [...chapters.slice(start), ...chapters.slice(0, start)].slice(0, 3)
    .map(number => candidates.find(q => chapter(q) === number).id);
  return { ids };
}

function createDailyRevision() {
  const now = Date.now();
  const saved = readPracticeAnswers();
  const checks = revisionState('topic-check-results', {});
  const seen = new Set([...Object.keys(saved), ...Object.keys(checks)]);
  const history = mockHistory();
  history.forEach(mock => mock.ids?.forEach(id => seen.add(id)));
  const gaps = topicEvidence(saved, history, checks, questions).filter(row => row.earned < row.max);
  const pool = questions.filter(q => q.options && /^[1-6]\.\d+$/.test(q.topic));
  const previous = dailyCardProgress();
  const cards = window.ECON.cardList().filter(card => previous[card.id]?.due <= now)
    .sort((a,b) => previous[a.id].due-previous[b.id].due).slice(0, 3).map(card => card.id);
  const written = writtenRetryEntries(now);
  const due = written.due.find(row => writtenRetryQuestion(row, written.seen));
  const misses = revisionState('mistakes', {});
  const wrong = pool.filter(q => (saved[q.id]?.score ?? checks[q.id]?.score) === 0 ||
    (misses[q.id] && saved[q.id]?.score !== 1 && checks[q.id]?.score !== 1))
    .sort((a,b) => (saved[b.id]?.at ?? 0) - (saved[a.id]?.at ?? 0))[0];
  const topic = revisionLab.topics.find(item => misses['topic-' + item.code]);
  return { day:revisionDay(), step:0, card:0, cards, answers:[],
    retry:due ? ['written', due.id] : wrong ? ['mcq', wrong.id] : topic ? ['topic', topic.code] : null,
    check:chooseDailyQuestions(pool, seen, gaps) };
}

function dailyQuestion(plan) {
  if (plan.step === 1 && plan.retry?.[0] === 'topic') {
    const topic = revisionLab.topics.find(item => item.code === plan.retry[1]);
    return topic && { id:'topic-' + topic.code, topic:topic.code, q:topic.prompt, answer:topic.answer,
      options:topic.options.map(([option]) => option), why:topic.options[topic.answer][1] };
  }
  const id = plan.step === 1 ? plan.retry?.[1] : plan.check.ids[plan.answers.length];
  return questions.find(q => q.id === id);
}

function dailyQuestionForm(question) {
  return '<form id="daily-question"><p><strong>' + escapeHtml(question.q) + '</strong></p>' +
    (question.case ? '<p>' + escapeHtml(question.case) + '</p>' : '') +
    question.options.map((option, i) => '<label class="choice"><input type="radio" required name="answer" value="' + i + '"> ' +
      escapeHtml(option) + '</label>').join('') + '<button class="primary">Check answer</button></form>';
}

function dailyRevisionView() {
  const saved = revisionState(dailyRevisionKey, null);
  const plan = saved?.day === revisionDay() ? saved : createDailyRevision();
  const card = window.ECON.cardList().find(item => item.id === plan.cards[plan.card]);
  const question = dailyQuestion(plan);
  const button = (label, action, primary = true) => '<button type="button"' + (primary ? ' class="primary"' : '') +
    ' data-daily-action="' + action + '">' + label + '</button>';
  const progress = ['Due flashcards', 'Retry a mistake', plan.check.topic ? 'Check a weak topic' : 'Mixed quiz'];
  let body;
  if (plan.feedback) {
    const { correct, answer, why } = plan.feedback;
    const outcome = correct ? 'correct' : 'incorrect';
    body = '<h2>Answer checked</h2><div class="feedback" data-outcome="' + outcome + '">' + outcomeBadge(outcome) +
      '<p><strong>' + escapeHtml(answer) + '</strong></p>' + (why ? '<p>' + escapeHtml(why) + '</p>' : '') +
      '</div>' + button('Continue', 'feedback');
  } else if (plan.step === 0) {
    body = '<h2>Due flashcards</h2>' + (card
      ? '<p>Card ' + (plan.card + 1) + ' of ' + plan.cards.length + '</p><p><strong>' + escapeHtml(card.front) +
        '</strong></p>' + (plan.revealed ? '<p class="feedback">' + escapeHtml(card.back) + '</p><div class="row" aria-label="Rate your recall">' +
        dailyCardRatings.map((rating, index) => button(rating, 'rate-' + index, rating === 'Good')).join('') + '</div>' :
        button('Reveal answer', 'reveal'))
      : '<p>' + (plan.cards.length ? 'You reviewed today’s selected cards.' : 'You have no flashcards due.') + '</p>' + button('Continue', 'next'));
  } else if (plan.step === 1) {
    const written = plan.retry?.[0] === 'written' && plan.retry[1];
    const checked = written && revisionState(writtenRetryKey, {})[written]?.finished;
    const canRetry = written && !checked && writtenRetryEntries().due.some(row => row.id === written);
    body = '<h2>Retry a mistake</h2>' + (canRetry ? '<p>Try a fresh written question on a topic where you lost marks, then compare your answers.</p><div class="row">' +
      link('Open written retry', writtenRetryHref(written) + '~today', 'button primary') + button('Skip for now', 'next', false) + '</div>' :
      question ? dailyQuestionForm(question) : '<p>' + (checked ? 'You completed your written retry.' : 'There is no mistake due in this session.') +
      '</p>' + button('Continue', 'next'));
  } else if (plan.step === 2) {
    body = '<h2>' + (plan.check.topic ? escapeHtml(studyTopicName(plan.check.topic)) : 'Mixed quiz') + '</h2>' +
      (question ? '<p>Question ' + (plan.answers.length + 1) + ' of ' + plan.check.ids.length + '</p>' + dailyQuestionForm(question) :
        '<p>There are no more questions in this session.</p>' + button('Finish review', 'next'));
  } else {
    const score = plan.answers.filter(Boolean).length;
    body = '<h2>Today’s review is complete</h2>' + (plan.answers.length ? '<p>Knowledge check: ' + score + '/' + plan.answers.length + ' correct.</p>' : '') +
      '<div class="row">' + link('Open mistakes log', '#revision-mistakes') + link('Practise another topic', '#revision-topics') + '</div>';
  }
  return revisionHeading('', 'Revise today', 'A short review based on your flashcards and recent results.') +
    '<ol class="daily-steps" aria-label="Review stages">' + progress.map((label, index) =>
      '<li' + (index === plan.step ? ' aria-current="step"' : '') + '>' + (index < plan.step ? '✓ ' : '') + escapeHtml(label) +
      '</li>').join('') + '</ol><section id="daily-revision" class="panel" data-plan="' +
    escapeHtml(JSON.stringify(plan)) + '">' + body + '<p id="revision-save-status" role="status"></p></section>';
}

function setupDailyRevision() {
  const panel = document.querySelector('#daily-revision');
  if (!panel) return;
  const plan = JSON.parse(panel.dataset.plan);
  const update = () => {
    if (!saveRevisionState(dailyRevisionKey, plan)) return;
    render();
    const heading = document.querySelector('#daily-revision h2');
    heading?.setAttribute('tabindex', '-1');
    heading?.focus();
  };
  saveRevisionState(dailyRevisionKey, plan);
  panel.onclick = event => {
    const action = event.target.closest('[data-daily-action]')?.dataset.dailyAction;
    if (!action) return;
    if (action === 'reveal') plan.revealed = true;
    else if (action === 'next') plan.step++;
    else if (action === 'feedback') {
      delete plan.feedback;
      if (plan.step === 1 || plan.answers.length >= plan.check.ids.length) plan.step++;
    } else if (action.startsWith('rate-')) {
      const rating = dailyCardRatings[Number(action.slice(5))];
      const id = plan.cards[plan.card];
      if (!rating || !id) return;
      const progress = dailyCardProgress();
      try {
        progress[id] = FreshCards.schedule(progress[id], rating);
        localStorage.setItem('econ.cards', JSON.stringify(progress));
      } catch {
        document.querySelector('#revision-save-status').textContent = 'This browser could not save your rating.';
        return;
      }
      plan.card++;
      plan.revealed = false;
      if (plan.card >= plan.cards.length) plan.step++;
    }
    update();
  };
  const form = panel.querySelector('#daily-question');
  if (!form) return;
  form.onsubmit = event => {
    event.preventDefault();
    const question = dailyQuestion(plan);
    const selected = new FormData(form).get('answer');
    if (!question || selected === null) return;
    const correct = selected === String(question.answer);
    const topicCheck = question.id.startsWith('topic-');
    if (topicCheck && !recordTopicCheck(question.id, question.topic, correct)) return;
    if (!topicCheck) EconPractice.saveAttempt(question.id, selected, Number(correct));
    const href = topicCheck ? '#revision-topics/' + question.topic : '#practice/question/' + question.id;
    recordRevisionMistake(question.id, question.q, href, !correct);
    if (plan.step === 2) plan.answers.push(correct);
    plan.feedback = { correct, answer:question.options[question.answer], why:question.why ?? '' };
    update();
  };
}
