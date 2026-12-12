import { renderQuestionPrompt } from './question-parts.mjs';
import { groupedQuestions, setupClearWriting, setupNewQuestion } from './question-controls.mjs?v=question-bank';
import { countWords, papers, rubricVersion, tasks } from './practice.mjs?v=q1-bank';
import { setupLearningTools, setupNotebook, setupReadingLab, updateMetrics } from './learning.mjs?v=notebook-followup';
import { read, write as writeStorage } from './storage.mjs';
import { setupWorkshop } from './workshop.mjs?v=notebook-followup';
import { setupTechniqueQuiz } from './technique-quiz.mjs?v=single-mcq';
import { wireSectionQuiz } from './section-quiz.mjs?v=integrated';
import { readAttempt, timeRemaining } from './exam.mjs';
import { mountSelfMark } from './self-mark.mjs';
import { mountPaperMocks } from './paper-mocks.mjs?v=paper-catalogue';

const get = id => document.getElementById(id);
const select = get('task');
const editor = get('response');
// AI feedback needs the on-device marker: until it is downloaded, the answer box opens the download pop-up (not in a timed attempt)
const aiGate = window.FreshAIGate?.essay('English Language', 'html:not([data-exam-active]) #response, #mark, #generate-example');
const feedback = get('feedback');
const status = get('mark-status');
const storage = get('storage');
let task;
let worker;
let timeout;
let remaining;
let deadline;
let interval;
let attempt;
let notebook;

const photoPanel = get('desk-photo-import');
const photoButton = get('desk-photo');
photoPanel.innerHTML = AnswerPhotoImport.markup('desk-ocr');
const resetPhoto = AnswerPhotoImport.wire(photoPanel, photoButton, editor, () => attempt ?? task);
photoButton.hidden = false;
window.addEventListener('hashchange', resetPhoto);

function write(key, value, messageTarget = storage) {
  writeStorage(key, value, messageTarget);
}

groupedQuestions(select, tasks, exercise => [
  exercise.group ?? papers.find(paper => paper.id === exercise.paper).title,
  exercise.id,
  exercise.group ? exercise.title : exercise.number + ' · ' + exercise.title,
]);

const showSelfMark = mountSelfMark(get('self-mark-checks'), editor, read, write);

function updateWords() {
  const count = countWords(editor.value);
  const target = task.target;
  const hint = !target ? '' : target[0] === 0 ? ' · maximum ' + target[1] : ' · target ' + target.join('–');
  get('words').textContent = count + (count === 1 ? ' word' : ' words') + hint;
  get('download').disabled = !editor.value;
  if (get('analysis').open) updateMetrics(get('metrics'), editor.value);
}

function updateCompletion() {
  const reviewed = read('review:' + task.id) === '1';
  get('reviewed').setAttribute('aria-pressed', String(reviewed));
  get('reviewed').textContent = reviewed ? 'Undo reviewed status' : 'Mark as reviewed';
  const total = tasks.filter(item => read('review:' + item.id) === '1').length;
  const summary = total + ' of ' + tasks.length + ' tasks reviewed';
  get('completion').textContent = summary;
  get('home-completion').textContent = summary;
}

function stopTimer() {
  clearInterval(interval);
  deadline = undefined;
  get('timer-toggle').textContent = 'Start timer';
}

function updateClock() {
  if (deadline) remaining = timeRemaining(deadline);
  const minutes = Math.floor(remaining / 60);
  const seconds = String(remaining % 60).padStart(2, '0');
  get('timer').textContent = remaining ? minutes + ':' + seconds : 'Time’s up';
  get('timer-toggle').disabled = !remaining;
  if (!remaining) {
    stopTimer();
    if (examActive()) submitAttempt();
  }
}

function resetTimer() {
  stopTimer();
  remaining = task.timing * 60;
  updateClock();
}

function cancelFeedback() {
  clearTimeout(timeout);
  worker?.terminate();
  worker = undefined;
  get('mark').disabled = false;
  get('generate-example').disabled = false;
  get('mark-cancel').hidden = true;
  get('example-cancel').hidden = true;
  get('example-status').textContent = '';
  feedback.replaceChildren();
  status.textContent = '';
}

const deskWorkspace = document.querySelector('.desk-workspace');
const deskSwitch = document.querySelector('.desk-switch');
const deskButtons = [...deskSwitch.querySelectorAll('button')];

function showDeskPane(pane) {
  deskWorkspace.dataset.pane = pane;
  for (const button of deskButtons) {
    button.setAttribute('aria-pressed', String(button.dataset.deskPane === pane));
  }
}

for (const button of deskButtons) {
  button.addEventListener('click', () => {
    if (button.dataset.deskPane === 'write') focusDeskEditor();
    else showDeskPane('source');
  });
}
showDeskPane('source');
deskSwitch.hidden = false;

function focusDeskEditor() {
  showDeskPane('write');
  editor.focus();
}

const practiceEvidence = get('practice-evidence');
const practiceEvidenceHost = get('practice-evidence-host');
let evidenceGeneration = 0;
async function refreshPracticeEvidence() {
  const revision = ++evidenceGeneration;
  practiceEvidenceHost.replaceChildren();
  const available = Boolean(task?.source) && !examActive();
  practiceEvidence.hidden = !available;
  if (!available || !practiceEvidence.open) return;
  try {
    const { evidenceDesk } = await import('../../study-workspaces/evidence.mjs?v=numbered-lines');
    if (revision !== evidenceGeneration) return;
    evidenceDesk({
      subject: 'language', id: 'editor-' + task.id, mode: 'sentence',
      sources: [{ id: 'A', title: task.title + ' · original practice passage', text: task.source }],
      mount: practiceEvidenceHost, existingDraft: editor
    });
  } catch {
    if (revision === evidenceGeneration) practiceEvidenceHost.textContent = 'Annotations could not load. You can still use the source and write your answer.';
  }
}
practiceEvidence.addEventListener('toggle', refreshPracticeEvidence);

function showTask() {
  task = tasks.find(item => item.id === select.value) ?? tasks[0];
  get('task-title').textContent = task.title;
  get('task-meta').textContent = (task.paper === 'p1' ? 'Paper 1' : 'Paper 2') + ' · Question ' + task.number + ' · ' + task.marks + ' practice marks';
  renderQuestionPrompt(get('prompt'), task.prompt);
  get('task-objectives').textContent = 'Assessment objectives · ' + task.objectives.join(', ');
  get('rubric-version').textContent = rubricVersion;
  get('specimen-scheme').href = papers.find(paper => paper.id === task.paper).markScheme;
  get('source-panel').hidden = !task.source;
  get('source').textContent = task.source ?? '';
  refreshPracticeEvidence();
  editor.value = attempt?.answer ?? read('draft:' + task.id) ?? '';
  storage.textContent = editor.value ? 'Draft restored' : '';
  get('example').textContent = task.example;
  const minWords = task.target?.[0];
  get('example-note').textContent = minWords && countWords(task.example) < minWords
    ? 'Worked excerpt for this question. Generate another answer for a full response.'
    : 'Worked example for this question.';
  get('example-ai').replaceChildren();
  get('model-answer').open = false;
  get('show-example').setAttribute('aria-expanded','false');
  get('review').open = false;
  get('criteria').replaceChildren(...task.criteria.map(([name, max, guidance]) => {
    const text = document.createElement('p');
    text.textContent = name + ' · ' + max + ' marks. ' + guidance;
    return text;
  }));
  cancelFeedback();
  resetTimer();
  updateWords();
  updateCompletion();
  updateContinue();
  showAttempt();
  showAttemptList();
}

function updateContinue() {
  const previous = tasks.find(item => item.id === read('last-practice'));
  if (!previous) return;
  const title = previous.title + ' · Question ' + previous.number;
  get('continue-detail').textContent = title;
  get('home-practice-detail').textContent = title;
  get('home-resume-practice').textContent = 'Resume practice';
  get('continue-practice').textContent = 'Resume practice';
}

function resumePractice() {
  const previous = tasks.find(item => item.id === read('last-practice'));
  if (previous && !attempt && previous.id !== task.id) {
    select.value = previous.id;
    showTask();
  }
}
get('continue-practice').addEventListener('click', resumePractice);
get('home-resume-practice').addEventListener('click', resumePractice);
select.addEventListener('change', () => {
  write('last-practice', select.value, null);
  showTask();
});
setupNewQuestion(get('desk-new-question'), select);
setupClearWriting(get('desk-clear'), [editor]);
get('analysis').addEventListener('toggle', () => {
  if (get('analysis').open) updateMetrics(get('metrics'), editor.value);
});
editor.addEventListener('input', () => {
  write('last-practice', task.id, null);
  updateContinue();
  if (examActive()) {
    if (!timeRemaining(attempt.endsAt)) {
      editor.value = attempt.answer;
      submitAttempt();
      return;
    }
    attempt.answer = editor.value;
    saveAttempt();
  } else if (!attempt) {
    write('draft:' + task.id, editor.value);
  }
  updateWords();
  if (!get('mark').disabled) {
    feedback.replaceChildren();
    status.textContent = '';
  }
});
get('reviewed').addEventListener('click', () => {
  const reviewed = read('review:' + task.id) !== '1';
  write('review:' + task.id, reviewed ? '1' : '0');
  if (reviewed && editor.value.trim()) {
    void window.FreshPoints?.earn('First Language English', 10, 'Written response reviewed', 'review:' + task.id);
  }
  updateCompletion();
});
get('timer-toggle').addEventListener('click', () => {
  if (deadline) {
    updateClock();
    stopTimer();
  } else {
    deadline = Date.now() + remaining * 1000;
    get('timer-toggle').textContent = 'Pause timer';
    interval = setInterval(updateClock, 250);
  }
});
get('timer-reset').addEventListener('click', resetTimer);
get('download').addEventListener('click', () => {
  const url = URL.createObjectURL(new Blob([task.prompt, '\n\n', editor.value], { type: 'text/plain' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = task.id + '-draft.txt';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

function appendText(parent, tag, text) {
  const item = document.createElement(tag);
  item.textContent = text;
  parent.append(item);
}

get('mark-cancel').addEventListener('click', () => {
  cancelFeedback();
  status.textContent = 'Marking cancelled. Your response is still available.';
  get('mark').focus();
});
const modelDetails = get('model-answer');
const showModel = get('show-example');
showModel.addEventListener('click',()=>{
  if (examActive()) return;
  modelDetails.open = true;
  modelDetails.querySelector('summary').focus();
});
modelDetails.addEventListener('toggle',()=>showModel.setAttribute('aria-expanded',String(modelDetails.open)));
get('example-cancel').addEventListener('click',()=>{
  cancelFeedback();
  get('example-status').textContent = 'Model answer request cancelled.';
  get('generate-example').focus();
});

function requestAI(mode) {
  if (examActive() || get('mark').disabled) return;
  const generating = mode === 'example';
  const notice = generating ? get('example-status') : status;
  const answer = generating ? '' : editor.value.trim();
  if (!generating && !answer) {
    notice.textContent = 'Write a response before requesting feedback.';
    focusDeskEditor();
    return;
  }
  if (!navigator.gpu) {
    notice.textContent = 'WebGPU is unavailable in this browser. Use the worked example or try a compatible device.';
    return;
  }
  const markButton = get('mark');
  const generateButton = get('generate-example');
  const stop = get(generating ? 'example-cancel' : 'mark-cancel');
  markButton.disabled = generateButton.disabled = true;
  stop.hidden = false;
  const destination = generating ? get('example-ai') : feedback;
  destination.replaceChildren();
  notice.textContent = 'Starting the on-device model…';
  const fail = message => {
    cancelFeedback();
    notice.textContent = message + ' The worked example is still available.';
  };
  try {
    worker ??= new Worker(new URL('./marker-worker.mjs?v=qwen3-16', import.meta.url), { type: 'module', name: 'English Language' });
    worker.onerror = () => fail('The model could not load.');
    worker.onmessage = ({ data }) => {
      if (data.progress) {
        notice.textContent = data.progress;
        return;
      }
      clearTimeout(timeout);
      if (data.error || (generating ? !data.modelAnswer : !data.result)) {
        fail(data.error || 'The model returned no response.');
        return;
      }
      markButton.disabled = generateButton.disabled = false;
      stop.hidden = true;
      if (generating) {
        notice.textContent = 'Model answer ready.';
        appendText(destination, 'h4', 'AI-generated model answer');
        const text = document.createElement('p');
        text.className = 'model-prose';
        text.textContent = data.modelAnswer;
        destination.append(text);
        return;
      }
      if (editor.value.trim() !== answer) {
        notice.textContent = 'The draft changed during marking. Request feedback on the revised draft.';
        return;
      }
      const {total,criteria,nextStep} = data.result;
      notice.textContent = '';
      appendText(destination, 'h4', 'Estimated practice mark · ' + total + '/' + task.marks);
      for (const {name,max,mark,evidence,comment} of criteria) {
        const item = document.createElement('section');
        appendText(item,'strong',name+' · '+mark+'/'+max);
        appendText(item,'p',comment);
        if (evidence) appendText(item,'blockquote',evidence);
        notebook.addFeedbackAction(item, task, { name, evidence, comment, nextStep });
        destination.append(item);
      }
      appendText(destination,'p','Next step · '+nextStep);
    };
    timeout = setTimeout(()=>fail('The model timed out.'),300000);
    worker.postMessage({task,answer,mode});
  } catch {
    fail('The model could not start.');
  }
}
get('mark').addEventListener('click',()=>requestAI('mark'));
get('generate-example').addEventListener('click',()=>requestAI('example'));

function examActive() {
  return attempt?.submittedAt === null;
}

function saveAttempt() {
  write('active-attempt', JSON.stringify(attempt));
}

function showAttempt() {
  stopTimer();
  const active = examActive();
  document.documentElement.toggleAttribute('data-exam-active', active);
  select.disabled = Boolean(attempt);
  get('desk-new-question').disabled = select.disabled;
  editor.readOnly = Boolean(attempt && !active);
  get('response-label').textContent = editor.readOnly ? 'Submitted response · read only' : 'Your response';
  resetPhoto();
  get('desk-clear').disabled = editor.readOnly;
  aiGate?.relock();
  showSelfMark(task, attempt);
  editor.spellcheck = !attempt;
  editor.setAttribute('autocorrect', attempt ? 'off' : 'on');
  get('exam-start').hidden = Boolean(attempt);
  get('exam-submit').hidden = !active;
  get('exam-return').hidden = !attempt || active;
  get('timer-toggle').hidden = Boolean(attempt);
  get('timer-reset').hidden = Boolean(attempt);
  get('download').hidden = active;
  get('exam-status').textContent = active
    ? 'Timed attempt in progress. Submit it to unlock examples and feedback.'
    : attempt
      ? 'Attempt submitted. Review your response or return to your saved practice draft.'
      : 'Timed question attempts start with a blank answer. Your practice draft is kept.';
  if (active) {
    deadline = attempt.endsAt;
    interval = setInterval(updateClock, 250);
    updateClock();
  } else if (attempt) {
    get('timer').textContent = 'Submitted';
  }
}

function submitAttempt() {
  if (!examActive()) return;
  attempt.submittedAt = Math.min(Date.now(), attempt.endsAt);
  if (location.hash !== '#practice') history.replaceState(null, '', '#practice');
  saveAttempt();
  write('submitted:' + task.id, JSON.stringify(attempt), null);
  showAttempt();
  showAttemptList();
  get('review').querySelector('summary').focus();
}

get('exam-start').addEventListener('click', () => {
  if (document.documentElement.hasAttribute('data-paper-active')) return;
  write('last-practice', task.id, null);
  attempt = { task:task.id, answer:'', endsAt:Date.now() + task.timing * 60_000, submittedAt:null };
  get('analysis').open = false;
  saveAttempt();
  showTask();
  focusDeskEditor();
});
get('exam-submit').addEventListener('click', submitAttempt);
get('exam-return').addEventListener('click', () => {
  attempt = null;
  saveAttempt();
  showTask();
  select.focus();
});

function showAttemptList() {
  const list = get('attempt-list');
  const saved = tasks.map(item => readAttempt(read('submitted:' + item.id), tasks))
    .filter(item => item?.submittedAt != null)
    .sort((a,b) => b.submittedAt - a.submittedAt);
  list.replaceChildren();
  if (!saved.length) appendText(list, 'li', 'Completed exam-style attempts will appear here.');
  for (const item of saved) {
    const exercise = tasks.find(entry => entry.id === item.task);
    const row = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = 'Review ' + exercise.title + ' · Question ' + exercise.number;
    button.addEventListener('click', () => {
      attempt = item;
      saveAttempt();
      select.value = item.task;
      get('saved-attempts').open = false;
      showTask();
      focusDeskEditor();
    });
    row.append(button, ' · ' + new Date(item.submittedAt).toLocaleDateString());
    list.append(row);
  }
}

const savedAttempt = readAttempt(read('active-attempt'), tasks);
if (savedAttempt?.submittedAt === null) {
  if (timeRemaining(savedAttempt.endsAt)) attempt = savedAttempt;
  else write('submitted:' + savedAttempt.task, JSON.stringify({...savedAttempt, submittedAt:savedAttempt.endsAt}), null);
}
if (savedAttempt && !attempt) write('active-attempt', 'null', null);
const query = new URLSearchParams(location.search);
const initialTask = attempt?.task ?? query.get('task') ?? (location.hash === '#notebook' ? read('last-practice') : null);
if (tasks.some(item => item.id === initialTask)) select.value = initialTask;
showTask();
setupLearningTools({ read, write });
setupWorkshop(read, write);
setupTechniqueQuiz({read,write});
wireSectionQuiz(get('mcq-bank'),'language',query.get('section'),'mcq-');
setupReadingLab(read, write);
notebook = setupNotebook(read, write, () => task.id);
mountPaperMocks(get('paper-mock-app'), read, write, examActive);

document.addEventListener('click', event => {
  const link = event.target.closest('a[href]');
  if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey ||
      event.ctrlKey || event.shiftKey || event.altKey) return;
  const url = new URL(link.href);
  if (url.origin !== location.origin || url.pathname !== location.pathname || url.hash !== '#practice') return;
  const requested = url.searchParams.get('task');
  if (!tasks.some(item => item.id === requested)) return;
  event.preventDefault();
  if (attempt) return;
  select.value = requested;
  select.dispatchEvent(new Event('change'));
  history.replaceState(null, '', url.pathname + url.search + location.hash);
  if (location.hash !== url.hash) location.hash = url.hash;
});
