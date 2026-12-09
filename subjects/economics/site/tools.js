/* Shared helpers for the revision, mock and progress renderers. */
const notesUrl = 'https://www.savemyexams.com/igcse/economics/cie/25/revision-notes/';
const syllabus = 'https://www.cambridgeinternational.org/Images/718148-2027-2029-syllabus.pdf';
const papers = 'https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-igcse-economics-0455/past-papers/';
const lessons = catalog.flatMap((chapter, index) => chapter.groups.flatMap(group => group.lessons.map(lesson => ({...lesson, chapter:index}))));
const link = (label, href, cls = 'button') => '<a class="' + cls + '" href="' + escapeHtml(href.startsWith('#') ? '#' + EcBizRoutes.canonical(href.slice(1)) : href) + '">' + escapeHtml(label) + '</a>';
const heading = (label, title, desc) => '<div class="eyebrow">' + label + '</div><h1 class="page-title">' + title + '</h1><p class="muted">' + desc + '</p>';
const pad = n => String(n).padStart(2,'0');
function lessonLink(l) {
  return '<a class="lesson-link" href="#l'+l.id+'"><span>'+escapeHtml(l.title)+'</span><small>'+(flashcardDecks[l.id] ? 'Notes + cards' : 'Source lesson')+' ↗</small></a>';
}
function readPracticeAnswers() {
  return EconPractice.saved();
}

const outcomeLabels = {
  correct: ['✓', 'Correct'], incorrect: ['✕', 'Incorrect'],
  unanswered: ['–', 'Unanswered'], partial: ['◐', 'Partial credit']
};

function outcomeBadge(outcome, label = outcomeLabels[outcome][1]) {
  return '<strong class="result-badge" data-outcome="' + outcome + '">' +
    '<span aria-hidden="true">' + outcomeLabels[outcome][0] + '</span> ' + escapeHtml(label) + '</strong>';
}

function mcqOutcome(selected, expected) {
  return selected === String(expected) ? 'correct' : selected ? 'incorrect' : 'unanswered';
}

function choiceOutcome(option, selected, expected) {
  if (option === String(expected)) return ['correct', option === selected ? 'Correct · your answer' : 'Correct answer'];
  if (option === selected) return ['incorrect', 'Incorrect · your answer'];
  return null;
}

function paintAnswerChoices(form, selected, expected) {
  for (const input of form.querySelectorAll('.choice input[type="radio"]')) {
    const label = input.closest('.choice');
    const outcome = expected != null ? choiceOutcome(input.value, selected, expected) : null;
    delete label.dataset.outcome;
    label.querySelector('.result-badge')?.remove();
    if (outcome) {
      label.dataset.outcome = outcome[0];
      label.insertAdjacentHTML('beforeend', outcomeBadge(...outcome));
    }
  }
}
const feedbackTextKey = text => String(text ?? '').toLowerCase().replace(/\s+/g, ' ').trim().replace(/[.!?]+$/, '');
function syllabusGuide() {
  const entries = Object.entries(syllabusNotes);
  const codes = [...new Set(entries.flatMap(([,note])=>note.codes))];
  return heading('Cambridge 0455 · 2027–2029','Syllabus coverage',codes.length+' numbered subject-content requirements mapped to the EcBiz notes.')+
    '<div class="row">'+link('Official syllabus PDF ↗',syllabus)+link('Official Cambridge course page ↗','https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-igcse-economics-0455/')+'</div>'+
    catalog.slice(0,6).map((chapter,index)=>'<section class="group"><h2>'+escapeHtml(chapter.title)+'</h2>'+codes.filter(code=>code.startsWith((index+1)+'.')).map(code=>{
      const matches = entries.filter(([,note])=>note.codes.includes(code));
      return '<div class="coverage-row"><strong>'+code+'</strong><div>'+matches.map(([id])=>link(lessons.find(lesson=>lesson.id===Number(id)).title,'#lesson/'+id,'coverage-link')).join('')+'</div></div>';
    }).join('')+'</section>').join('')+
    '<section class="group"><h2>Assessment guidance</h2>'+lessons.filter(lesson=>lesson.chapter===6).map(lessonLink).join('')+'</section>';
}
function sources() {
  return heading('Cambridge IGCSE · 0455','Sources and coverage','Lesson sources, the syllabus and past papers.')+'<article class="panel"><h2>Lesson library</h2><p>The '+lessons.length+' lessons include notes, flashcards and links to Save My Exams.</p>'+link('Save My Exams lesson index ↗',notesUrl)+'<h2>Cambridge 0455 from 2027</h2><ul><li>Paper 1 · Multiple choice · 40 marks · 1 hour</li><li>Paper 2 · Structured questions · 80 marks · 2 hours</li></ul><p>The practice bank contains '+questions.length+' questions. Cambridge publishes selected past papers, mark schemes and specimen papers.</p><div class="row">'+link('Syllabus coverage','#syllabus')+link('Official syllabus ↗',syllabus)+link('Papers and mark schemes ↗',papers)+'</div></article>';
}

const EconTools = (() => {
  const scripts = new Map();
  function load(file, type = 'text/javascript') {
    if (!scripts.has(file)) {
      const request = new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.type = type;
        script.src = file;
        script.onload = resolve;
        script.onerror = () => {
          script.remove();
          reject(new Error('Could not load ' + file));
        };
        document.head.append(script);
      }).catch(error => {
        scripts.delete(file);
        throw error;
      });
      scripts.set(file, request);
    }
    return scripts.get(file);
  }

  const revisionFiles = [
    'study-improvements.js?v=native-tools-1',
    'study-tools.js?v=paper1-rebuild-1',
    'written-retries.js?v=1',
    'daily-revision.js?v=paper1-rebuild-1',
    'source-drills.js?v=1',
    'mock-workspace.js?v=full-extracts-1',
    'mock-corrections.js?v=prepared-answers-1',
    'revision-lab.js?v=paper1-rebuild-1',
    'progress.js?v=paper1-rebuild-1'
  ];
  const gameFiles = ['games-campaign.js?v=1', 'games-missions.js?v=1', 'games.js?v=native-tools-1', 'games-guis.js?v=native-tools-1'];
  const needsMocks = new Set(['revision-test', 'revision-retry', 'revision-corrections']);
  const needsQuestions = new Set(['progress', 'progress-weak-topics', 'revision-review', 'revision-history', 'revision-writing', 'revision-mistakes', 'revision-written-retry', 'sources']);
  const usesMarker = new Set(['revision-test', 'revision-retry', 'revision-writing', 'revision-corrections', 'revision-written-retry']);
  let session;

  async function loadMockBanks() {
    await Promise.all([
      load('mock-paper-1.js?v=paper1-rebuild-1'), load('mock-paper-2-choices.js?v=1'),
      load('mock-source-extensions.js?v=1')
    ]);
    await load('mock-paper-2.js?v=paper-source-1');
  }

  async function mount(host, route, loadQuestions) {
    const [page, id] = route.split('/');
    if (page === 'games') {
      for (const file of gameFiles) await load(file);
      if (host.isConnected) window.EconGames.show(host, id);
      return;
    }
    for (const file of revisionFiles) await load(file);
    const lastTest = revisionState('test', null);
    const reviewingMistakes = ['revision-review', 'revision-mistakes', 'revision-written-retry'].includes(page);
    const archivedPaper2 = reviewingMistakes && revisionState('mock-history', []).some(item => item.mode === 'p2' && item.corrections?.length);
    const needsMockBanks = needsMocks.has(page) || archivedPaper2 ||
      (needsQuestions.has(page) && lastTest?.finished && ['p1', 'p2'].includes(lastTest.mode));
    const needsPracticeBank = page === 'revision-test'
      ? lastTest && lastTest.mode !== 'p2'
      : needsMockBanks || needsQuestions.has(page);
    await Promise.all([
      needsMockBanks ? loadMockBanks() : null,
      needsMockBanks || page === 'revision-topics' ? window.ECON.loadPaper1() : null,
      needsPracticeBank ? loadQuestions() : null
    ]);
    if (usesMarker.has(page) && page !== 'revision-test' && page !== 'revision-written-retry') await loadEconomicsMarker();
    if (['progress', 'progress-weak-topics', 'revision-checklist'].includes(page)) {
      await load('progress-export.js?v=1', 'module');
      if (page !== 'revision-checklist') await load('progress-backup.js?v=practice-bookmarks-1', 'module');
    }
    if (!host.isConnected) return;
    session = { host, page, id, loadQuestions };
    renderMounted();
    if (page === 'revision-test' && lastTest?.finished && typeof ecbizMarking === 'undefined') {
      void loadEconomicsMarker().then(() => {
        const current = revisionState('test', null);
        if (session.host === host && host.isConnected && current?.finished &&
            current.attemptId === lastTest.attemptId && !pendingRevisionTests.has(current.attemptId)) {
          renderMounted(false);
        }
      }).catch(error => console.warn('Economics mock feedback renderer unavailable', error));
    }
    if (page === 'progress-weak-topics') {
      const weak = host.querySelector('#progress-weak-topics');
      weak?.focus({ preventScroll: true });
      weak?.scrollIntoView({ block: 'start' });
    }
  }

  function renderMounted(autoMark = true) {
    if (!session?.host.isConnected) return;
    const { host, page, id, loadQuestions } = session;
    const standard = { progress: economicsProgress, 'progress-weak-topics': economicsProgress, 'flashcard-review': dailyFlashcards, sources, syllabus: syllabusGuide };
    if (!Object.hasOwn(revisionRoutes, page) && !Object.hasOwn(standard, page)) {
      host.innerHTML = '<h1>Tool unavailable</h1><a class="btn" href="#tools">All tools</a>';
      return;
    }
    host.innerHTML = Object.hasOwn(revisionRoutes, page)
      ? renderRevisionTool(page, id)
      : standard[page]();
    for (const anchor of host.querySelectorAll('a[href^="#"]')) anchor.hash = EcBizRoutes.canonical(anchor.hash.slice(1));
    revisionSetups[page]?.(id, autoMark, loadQuestions);
    if (page === 'flashcard-review') setupDailyFlashcards();
  }

  function loadEconomicsMarker() {
    return load('local-marker.js?v=prepared-answers-1');
  }

  return { mount, renderMounted, loadEconomicsMarker, usesMarker };
})();

/* Tool event handlers re-render their current view when saved state changes. */
function render(autoMark) {
  EconTools.renderMounted(autoMark);
}

function loadEconomicsMarker() {
  return EconTools.loadEconomicsMarker();
}

