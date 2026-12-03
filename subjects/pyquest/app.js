import {LESSONS, QUIZZES, QUESTS} from './lessons.js';
import {LESSON_DEPTH} from './lesson-depth.js';
import {EXTRA_EXERCISES} from './lesson-practice.js';
import {lessonPreview, challengePreview} from './task-visuals.js';
// Keep existing questions at the same positions so prior progress remains valid.
import {TOPICS as LEVEL_TOPICS, QUESTIONS as LEVEL_QUESTIONS, TOTAL as LEVEL_TOTAL, studyPriority, studyPlan, scoreAnswers, strengthLabel, diagnosticPlacement, localDiagnosticFeedback} from './level-test-questions.js';
import {startLevelTest, stopLevelTest, levelTestState, beginLevelTest, finishLevelTest, readDraft, writeDraft} from './level-test.js';
import {RARITIES,SLOTS,CRATES,ITEMS,slotBuff,checkpointQuestions} from './game-items.js';
import {startGame,stopGame,gameState,awardProgress,awardCheckpoint,openCrate,sellGear,equipItem,removeEquipment} from './game-state.js?v=balanced';
import {avatarHTML,gameShopHTML,checkpointHTML,teamGamesHTML} from './game-ui.js?v=balanced';
import {startTeams,stopTeams,teamState,createRoom,joinRoomByCode,answerRoom,claimTeamReward} from './team-rooms.js?v=balanced';
import {activeLocalProfile,localProfiles,selectLocalProfile,selectTeamProfile,readCharacterStyle,saveCharacterStyle} from './local-preview.js';
import {
  browserStorageAvailable, createProfileBackup, decodeProfileBackup, maxBackupBytes, progressStorageKey, restoreProfileBackup
} from './local-profile-backup.js?v=balanced';

const $ = id => document.getElementById(id);
const escapeHTML = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const defaults = () => ({xp:0,completed:[],questDone:[],quizCorrect:[],igcseCorrect:[],runs:0,drafts:{},labCode:'print("Hello, Python!")'});
const studyMenu = [
  ['learn','▤','Lessons'],['lab','›_','Code Lab'],['leveltest','◎','Level Test'],
  ['quests','◇','Challenges'],['quiz','?','Quick Quiz']
];
const localMenu = [['home','⌂','Home'],...studyMenu,['game','◈','Game Zone'],['account','○','Local profile']];
const igcseSite = '../igcse-cs/';
const achievementFields={lesson:'completed',quest:'questDone',quiz:'quizCorrect',igcse:'igcseCorrect'};
let user = null;
const fixedLessonCount = LESSONS.length;
const courseUnitTitles = [
  'First programs', 'Loops, lists and functions', 'Text and logic', 'Collections and strings',
  'Iteration and errors', 'Modules and iteration', 'Sets, recursion and classes', 'Generators, patterns and JSON',
  'Testing, files and search', 'Number representations', 'Sorting and comprehensions', 'Patterns, files and search',
  'Iteration and unpacking', 'Summaries and text counts', 'JSON, dates and combinations', 'Conversions, files and exceptions'
];
let levelAnswers = Array(LEVEL_TOTAL).fill(null);
let levelQuestion = 0;
let levelBusy = false;
let questIndex = 0;
let data = load('guest');
let page = 'home';
let gameTab='closet', selectedCrate='helmet', selectedRoom=null;
let checkpointGroup=0, checkpointAnswers=Array(8).fill(null), checkpointFeedback='', checkpointBusy=false;
let activeExercise=0;
let lessonIndex = 0;
let labSelection = 'free';
let quizIndex = 0;
let quizChoice = null;
let quizChecked = false;
let quizScore = 0;
let quizFeedback = "";
let current = null;
let worker = null;
let workerReady = false;
let runId = 0;
let runTimer = null;
let toastTimer = null;
function normalize(raw) {
  const d = {...defaults(), ...(raw && typeof raw === 'object' ? raw : {})};
  d.completed = [...new Set((Array.isArray(d.completed)?d.completed:[]).filter(x=>typeof x==='string' && (LESSONS.some(l=>l.id===x) || /^custom-[A-Za-z0-9]{15,35}$/.test(x))))];
  d.questDone = [...new Set((Array.isArray(d.questDone)?d.questDone:[]).filter(x=>QUESTS.some(q=>q.id===x)))];
  d.quizCorrect = [...new Set((Array.isArray(d.quizCorrect)?d.quizCorrect:[]).filter(x=>Number.isInteger(x)&&x>=0&&x<QUIZZES.length))];
  d.igcseCorrect = [...new Set((Array.isArray(d.igcseCorrect)?d.igcseCorrect:[]).filter(x=>typeof x==='string' && /^\d+-\d+$/.test(x)))];
  d.drafts = d.drafts && typeof d.drafts==='object'&&!Array.isArray(d.drafts) ? d.drafts : {};
  d.labCode = typeof d.labCode==='string' ? d.labCode : defaults().labCode;
  d.runs = Math.max(0,Number(d.runs)||0);
  d.xp = d.completed.length*50 + d.quizCorrect.length*20 + d.questDone.length*120 + d.igcseCorrect.length*15;
  return d;
}
function startLocalStudent(profile) {
  stopWorker();
  user=profile;
  data=load(profile.uid);
  page='home';
  gameTab='closet';
  selectedRoom=null;
  labSelection='free';
  levelAnswers=readDraft(profile.uid);
  const unfinished=levelAnswers.findIndex(answer=>answer===null);
  levelQuestion=unfinished<0?LEVEL_TOTAL-1:unfinished;
  levelBusy=false;
  checkpointBusy=false;
  checkpointFeedback='';
  quizIndex=0;
  quizChoice=null;
  quizChecked=false;
  quizScore=0;
  quizFeedback='';
  void startGame(profile,localGameUpdated,()=>load(profile.uid));
  void startLevelTest(profile,levelTestUpdated);
  void startTeams(profile,()=>{if(page==='game'&&gameTab==='teams')renderPreservingFormValues();});
  syncLocation();
  render();
  void awardProgress().catch(error=>notify(error.message));
}
function load(key) {
  try { return normalize(JSON.parse(localStorage.getItem(progressStorageKey(key)))); }
  catch (_) { return defaults(); }
}
function applyLocalProgress(change) {
  const saved=load(user.uid);
  const field=achievementFields[change.type];
  if(field) saved[field].push(change.id);
  if(change.type==='draft'){
    let value=change.value;
    if(change.key.startsWith('practice:') && saved.drafts[change.key]){
      try {
        value=JSON.stringify([...new Set([...JSON.parse(saved.drafts[change.key]),...JSON.parse(value)])]);
      } catch { /* Keep the new practice marks when older data is malformed. */ }
    }
    saved.drafts[change.key]=value;
  }
  if(change.type==='lab')saved.labCode=change.value;
  if(change.type==='run')saved.runs++;
  return normalize(saved);
}
function save(change=null) {
  data=user&&change?applyLocalProgress(change):normalize(data);
  try { localStorage.setItem(progressStorageKey(user?.uid ?? 'guest'),JSON.stringify(data)); }
  catch (_){notify('Progress could not be saved on this device.');return;}
  if(change&&achievementFields[change.type])void awardProgress().catch(error=>notify(error.message));
}
function notify(message) {const t=$('toast');if(!t)return;t.textContent=message;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),3300);}
function visibleCompleted(){return LESSONS.filter(x=>data.completed.includes(x.id)).length;}
function checkpointPassed(group){return (gameState().passedCheckpoints||[]).includes(group)||(gameState().wallet?.claimed||[]).includes('checkpoint:'+group);}
const LESSONS_PER_CHECKPOINT=4;
const courseUnitCount = Math.floor(fixedLessonCount / LESSONS_PER_CHECKPOINT);
function savedPlacement(){
  const attempt=levelTestState().attempt;
  if(attempt?.status!=='completed'||attempt.version!==1)return null;
  // Recalculate from the saved ANSWERS, not a client-submitted score field.
  // Diagnostic placement is navigation only: never pay XP/GIS Points for it.
  try{return diagnosticPlacement(scoreAnswers(attempt.answers).scores);}catch{return null;}
}
function checkpointSkipped(group){return !!savedPlacement() && group<savedPlacement().skippedCheckpoints;}
function checkpointCleared(group){return checkpointSkipped(group)||checkpointPassed(group);}
function lessonAccess(i){
  if(i<0||i>=LESSONS.length)return false;
  if(i>=fixedLessonCount || data.completed.includes(LESSONS[i].id))return true;
  const required=Math.floor(i/LESSONS_PER_CHECKPOINT);
  for(let g=0;g<required;g++)if(!checkpointCleared(g))return false;
  return true;
}
function firstUnpassed(i){for(let g=0;g<Math.floor(i/LESSONS_PER_CHECKPOINT);g++)if(!checkpointCleared(g))return g;return -1;}
function nextLessonIndex(){
  const placement=savedPlacement();
  const start=placement?.index||0;
  let i=LESSONS.findIndex((l,idx)=>idx>=start&&!data.completed.includes(l.id)&&lessonAccess(idx));
  if(i<0)i=LESSONS.findIndex((l,idx)=>!data.completed.includes(l.id)&&lessonAccess(idx));
  return i<0?0:i;
}
function courseUnits() {
  const waivedCount = savedPlacement()?.skippedCheckpoints ?? 0;
  let requiredCheckpoint = null;
  return Array.from({length: courseUnitCount}, (_, group) => {
    const from = group * LESSONS_PER_CHECKPOINT;
    const end = from + LESSONS_PER_CHECKPOINT;
    const completed = LESSONS.slice(from, end).filter(lesson => data.completed.includes(lesson.id)).length;
    const passed = checkpointPassed(group);
    const waived = !passed && group < waivedCount;
    const ready = requiredCheckpoint === null && completed === LESSONS_PER_CHECKPOINT && !passed && !waived;
    const unit = {group, from, end, title: courseUnitTitles[group] ?? `Unit ${group + 1}`, completed, passed, waived, ready, requiredCheckpoint};
    if (requiredCheckpoint === null && !passed && !waived) requiredCheckpoint = group;
    return unit;
  });
}
function coursePlan() {
  const units = courseUnits();
  const checkpoint = units.find(unit => unit.ready);
  const lesson = nextLessonIndex();
  return {units, checkpoint, lesson, current: checkpoint ?? units[Math.floor(lesson / LESSONS_PER_CHECKPOINT)]};
}
function lessonDraftKey(id,step){return step===0?id:`practice-code:${id}:${step}`;}
function practiceKey(id){return 'practice:'+id;}
function practiceMarks(id){
  const old=data.drafts[practiceKey(id)];
  try{const marks=JSON.parse(old);if(Array.isArray(marks))return [0,1,2].map(n=>marks.includes(n));}catch(_){}
  return [data.completed.includes(id),false,false]; // Migrated users retain completed lessons.
}
function currentLessonTask(){
  const l=LESSONS[lessonIndex];
  if(activeExercise===0)return l;
  const extra=EXTRA_EXERCISES[l.id]?.[activeExercise-1];
  return extra?{...extra,id:l.id,kind:'lesson',context:'lesson'}:l;
}
function markPracticeStep(id,step){
  const marks=practiceMarks(id);if(marks[step])return false;
  marks[step]=true;
  data.drafts[practiceKey(id)]=JSON.stringify(marks.map((v,i)=>v?i:null).filter(x=>x!==null));
  save({type:'draft',key:practiceKey(id),value:data.drafts[practiceKey(id)]});
  return practiceMarks(id).every(Boolean);
}

function menuItems(){return localMenu;}
function activeSection(){return ({lesson:'learn',checkpoint:'learn',quest:'quests'})[page]||page;}
function navButton(id,icon,title){
  const active=activeSection()===id;
  return `<button type="button" data-nav="${id}" ${active?'class="active" aria-current="page"':''}><span class="nav-icon" aria-hidden="true">${icon}</span><span>${title}</span></button>`;
}
function profileUI(){
  return `<button class="profile-button" type="button" data-nav="account" aria-label="${escapeHTML(user.label)}"><span class="profile-initial" aria-hidden="true">○</span><span>${escapeHTML(user.label)}</span></button>`;
}
function render(){
  if (user && page === 'home' && current?.context === 'home') return;
  const menus=menuItems();
  const primary=new Set(['home','learn','lab','game']);
  const more=menus.filter(([id])=>!primary.has(id));
  const menuGroupLabels={learn:'Study',game:'Play'};
  const menuHTML=menus.map(([id,icon,title])=>`${menuGroupLabels[id]?`<div class="nav-group-heading">${menuGroupLabels[id]}</div>`:''}${navButton(id,icon,title)}`).join('');
  const rootPage='home';
  const section=menus.find(([id])=>id===activeSection())?.[2]||'PyQuest';
  $('app').innerHTML=`<div class="layout workspace-layout">
  <aside class="sidebar"><a class="logo" href="#${rootPage}" data-nav="${rootPage}"><img class="school-logo" src="assets/garden-international-school-logo.png" alt="">PyQuest</a>
    <nav class="nav" aria-label="Main navigation">${menuHTML}</nav>
    <div class="side-bottom">Garden International School</div></aside>
  <main class="main"><header class="top"><span class="workspace-location">${section}</span><a href="#${rootPage}" data-nav="${rootPage}" class="top-title"><img class="top-mini-logo" src="assets/garden-international-school-logo.png" alt="">PyQuest</a><div class="top-right"><span id="sync-status" class="sync-status device">On this device</span><div class="xp" id="xp-total">${data.xp+Number(gameState().wallet?.bonusXp||0)} XP</div><div class="xp coins-top" id="coin-total">${Number(gameState().wallet?.coins||0)} <span>GIS Points</span></div>${profileUI()}</div></header>
  <div class="page page-${page}">${page==='account'?localProfileView():page==='game'?gameZoneView():page==='checkpoint'?checkpointHTML(checkpointGroup,LESSONS,checkpointAnswers,checkpointFeedback):page==='learn'?learnView():page==='lesson'?lessonView():page==='quests'?questsView():page==='leveltest'?levelTestView():page==='quest'?questView():page==='lab'?labView():page==='quiz'?quizView():homeView()}</div></main>
  </div><nav class="mobile-bar" aria-label="Mobile navigation">${menus.filter(([id])=>primary.has(id)).map(item=>navButton(...item)).join('')}${more.length?`<details class="mobile-more"><summary class="${more.some(([id])=>id===activeSection())?'active':''}"><span aria-hidden="true">···</span><span>More</span></summary><div class="mobile-more-menu">${more.map(item=>navButton(...item)).join('')}</div></details>`:''}</nav>`;
}
function exampleLine(line) {
  const tokens = line.split(/(#[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b(?:print|input|def|class|return|if|elif|else|for|while|in|import|from|try|except|with|as|True|False|None)\b)/g);
  return tokens.map((token, index) => {
    if (index % 2 === 0) return escapeHTML(token);
    const style = token.startsWith('#') ? 'comment' : ['"', "'"].includes(token[0]) ? 'string' : 'keyword';
    return `<span class="example-${style}">${escapeHTML(token)}</span>`;
  }).join('');
}

function workedExample(index, label = 'Worked example') {
  const example = String(LESSONS[index].example ?? '');
  const runnable = example && index < fixedLessonCount;
  return `<figure class="course-example">
    <figcaption class="course-example-caption"><span>${escapeHTML(label)}</span><code>example.py</code></figcaption>
    <pre tabindex="0" aria-label="Python example code"><code>${example.split('\n').map((line, i) =>
      `<span class="example-line"><span class="example-number" aria-hidden="true">${i + 1}</span><span>${exampleLine(line)}</span></span>`).join('\n')}</code></pre>
    ${example ? `<div class="course-example-footer"><span>Python 3</span><div class="example-controls">
      <button type="button" data-copy-example="${index}">Copy code</button>
      ${runnable ? `<button type="button" class="example-run" data-run-example="${index}"><span aria-hidden="true">▷</span> Run example</button><button type="button" id="stop-code" data-action="stop-code" hidden>Stop</button>` : ''}
    </div></div>` : ''}
    ${runnable ? '<div class="example-result"><span>Output</span><div id="output" class="example-output" role="status">Ready to run.</div></div>' : ''}
  </figure>`;
}

async function copyExample(index) {
  const example = LESSONS[index]?.example;
  if (!example) return;
  try {
    await navigator.clipboard.writeText(example);
    notify('Example copied.');
  } catch {
    notify('Select the example text to copy it.');
  }
}

function courseProgress() {
  const completed = visibleCompleted();
  return `<div class="course-progress">
    <div><strong>Course progress</strong><span>${completed} of ${LESSONS.length} lessons done</span></div>
    <progress max="${LESSONS.length}" value="${completed}" aria-label="Lessons completed"></progress>
  </div>`;
}

function courseLessonRows(from, end, recommended, requiredCheckpoint = null) {
  const rows = LESSONS.slice(from, end).map((lesson, offset) => {
    const index = from + offset;
    const done = data.completed.includes(lesson.id);
    const locked = requiredCheckpoint !== null && !done;
    const next = recommended === index && !done;
    const status = done ? 'Done' : locked ? 'Locked' : next ? 'Up next' : `${lesson.minutes} min`;
    return `<li><button type="button" class="course-lesson-row${next ? ' recommended' : ''}" data-lesson="${index}" ${locked ? 'disabled' : ''} ${next ? 'aria-current="step"' : ''}>
      <span class="course-lesson-number" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
      <span class="course-lesson-title">${escapeHTML(lesson.title)}</span>
      <span class="course-lesson-status${done ? ' done' : ''}">${status}</span>
      <span class="course-lesson-arrow" aria-hidden="true">${locked ? '' : '→'}</span>
    </button></li>`;
  }).join('');
  return `<ol class="course-lesson-list" start="${from + 1}">${rows}</ol>`;
}

function unitCheckpoint(unit) {
  let description = 'Finish the four lessons to take this checkpoint.';
  let action = '';
  if (unit.passed) {
    description = 'Passed';
    action = 'Review checkpoint';
  } else if (unit.waived) {
    description = 'Waived by your level test';
  } else if (unit.ready) {
    description = 'Answer at least 6 of 8 questions correctly.';
    action = 'Take checkpoint';
  } else if (unit.requiredCheckpoint !== null) {
    description = `Pass checkpoint ${unit.requiredCheckpoint + 1} to unlock this unit.`;
  }
  return `<div class="unit-checkpoint${unit.ready ? ' ready' : ''}">
    <div><strong>Checkpoint ${unit.group + 1}</strong><small>${description}</small></div>
    ${action ? `<button type="button" class="btn ${unit.ready ? 'btn-primary' : 'btn-light'}" data-checkpoint="${unit.group}">${action} <span aria-hidden="true">→</span></button>` : ''}
  </div>`;
}

function homeView() {
  const {checkpoint, lesson: next, current} = coursePlan();
  const lesson = LESSONS[next];
  const reviewing = visibleCompleted() === LESSONS.length;
  const started = data.drafts[lesson.id] != null || practiceMarks(lesson.id).some(Boolean);
  const lessonAction = reviewing ? 'Review lesson' : started ? 'Resume lesson' : 'Start lesson';
  const intro = lesson.id === 'hello' ? 'Write your first line of Python and see what it prints.' :
    (String(lesson.description ?? '').match(/^.+?[.!?](?=\s|$)/)?.[0] || lesson.tagline);
  return `<div class="course-page-head">
    <h1>Learn Python.</h1>
    ${courseProgress()}
  </div>
  <section class="home-intro" aria-labelledby="home-next-title">
    <div class="home-overview">
      <p class="course-label">${checkpoint ? `${escapeHTML(checkpoint.title)} · 8 questions` : `Lesson ${next + 1} of ${LESSONS.length} · ${lesson.minutes} min`}</p>
      <h2 id="home-next-title">${checkpoint ? `Checkpoint ${checkpoint.group + 1}` : escapeHTML(lesson.title)}</h2>
      <p class="home-intro-description">${checkpoint ? 'You’ve finished all four lessons in this unit. Get 6 of 8 questions right to pass.' : escapeHTML(intro)}</p>
      <div class="home-actions">
        <button type="button" class="btn btn-primary" ${checkpoint ? `data-checkpoint="${checkpoint.group}"` : `data-lesson="${next}"`}>${checkpoint ? 'Take checkpoint' : lessonAction} <span aria-hidden="true">→</span></button>
        <button type="button" class="btn btn-light" data-nav="learn">All lessons</button>
      </div>
    </div>
    ${checkpoint ? workedExample(checkpoint.end - 1, 'From this unit') : workedExample(next)}
  </section>
  <div class="home-sections">
    <section class="home-lessons">
      <div class="section-head"><h2>${escapeHTML(current?.title ?? 'School lessons')}</h2></div>
      <div class="home-unit">
        ${courseLessonRows(current?.from ?? fixedLessonCount, current?.end ?? LESSONS.length, checkpoint ? null : next, current?.requiredCheckpoint)}
        ${current ? unitCheckpoint(current) : ''}
      </div>
    </section>
    <section class="home-tools"><h2>Practice</h2><div class="home-tool-list">${homeLevelTestBanner()}
      <button class="home-tool" type="button" data-nav="lab"><span><strong>Code Lab</strong><small>Write and run your own Python</small></span><span aria-hidden="true">↗</span></button>
      <a class="home-tool" href="${igcseSite}"><span><strong>IGCSE Computer Science</strong><small>Now its own site — notes and exam practice</small></span><span aria-hidden="true">↗</span></a>
      <button class="home-tool" type="button" data-nav="game"><span><strong>Game Zone</strong><small>Team games, crates and your character</small></span><span aria-hidden="true">↗</span></button>
    </div></section>
  </div>`;
}
function levelTestUpdated(){
  const status=levelTestState();
  if(status.attempt?.status==='started' && user && !levelAnswers.some(x=>x!==null)){
    levelAnswers=readDraft(user.uid);
    const first=levelAnswers.findIndex(x=>x===null);
    levelQuestion=first<0?LEVEL_TOTAL-1:first;
  }
  if(user && (page==='home'||page==='leveltest'||page==='learn'))render();
}
function homeLevelTestBanner(){
  const t=levelTestState();
  const finished=t.attempt?.status==='completed';
  const underway=t.attempt?.status==='started';
  return `<button type="button" class="home-tool" data-nav="leveltest"><span><strong>${finished?'Your study plan':underway?'Resume level test':'Find your starting level'}</strong><small>${finished?'Review your scores and lesson placement':underway?'Continue your saved attempt':'One-time diagnostic · 24 questions'}</small></span><span aria-hidden="true">↗</span></button>`;
}
function levelTestView(){
  const t=levelTestState();
  if(t.loading)return `<div class="page-head"><div><h1>🎯 Your level test</h1><p>Checking your saved attempt…</p></div></div>`;
  if(t.error)return `<div class="page-head"><div><h1>🎯 Your level test</h1><p>Unable to check your one-time attempt.</p></div></div><section class="panel"><p class="feedback bad">${escapeHTML(t.error)}</p><button type="button" class="btn btn-light" data-nav="home">Back home</button></section>`;
  if(t.attempt?.status==='completed')return levelResultsView(t.attempt);
  if(!t.attempt)return `<div class="level-intro"><div class="level-intro-symbol">🎯</div><span class="level-eyebrow">YOUR PYTHON STARTING POINT</span><h1>Find your level. Find your path.</h1>
    <p>24 quick questions across 6 topics. We'll use your answers to show what to study first.</p>
    <div class="level-chips"><span>🐍 Python</span><span>💻 Computer systems</span><span>🧠 Algorithms</span><span>~12–15 minutes</span></div>
    <div class="level-warning"><strong>One attempt per profile.</strong> You can pause and resume until you submit. The result helps you pick lessons and carries no XP reward.</div>
    <button type="button" class="btn btn-primary level-start" data-action="level-begin" ${levelBusy?'disabled':''}>${levelBusy?'Starting…':'Start level test →'}</button><p class="fineprint muted">Your result is saved in this browser.</p>
    </div>`;
  const index=Math.max(0,Math.min(LEVEL_TOTAL-1,levelQuestion));
  const question=LEVEL_QUESTIONS[index];
  const selected=levelAnswers[index];
  const done=levelAnswers.filter(x=>x!==null).length;
  return `<div class="level-test-top"><div><span class="level-eyebrow">ONE-TIME LEVEL TEST · IN PROGRESS</span><h1>Question ${index+1} <span class="muted">/ ${LEVEL_TOTAL}</span></h1><p>${escapeHTML(LEVEL_TOPICS.find(x=>x.id===question.topic)?.label)}</p></div><span class="level-progress-num">${done} answered</span></div>
    <div class="level-track"><div style="width:${Math.round(done/LEVEL_TOTAL*100)}%"></div></div>
    <section class="panel level-question"><h2>${escapeHTML(question.q)}</h2><div class="level-choices">${question.a.map((option,n)=>`<button type="button" class="level-choice ${selected===n?'chosen':''}" data-level-choice="${n}" aria-pressed="${selected===n}"><span class="level-letter">${String.fromCharCode(65+n)}</span><span>${escapeHTML(option)}</span>${selected===n?'<span aria-hidden="true" class="level-chosen">✓</span>':''}</button>`).join('')}</div>
    <div class="level-controls"><button type="button" class="btn btn-light" data-action="level-prev" ${index===0?'disabled':''}>← Previous</button>${index<LEVEL_TOTAL-1?`<button type="button" class="btn btn-primary" data-action="level-next" ${selected===null?'disabled':''}>Next →</button>`:`<button type="button" class="btn btn-primary" data-action="level-finish" ${done!==LEVEL_TOTAL||levelBusy?'disabled':''}>${levelBusy?'Saving…':'Finish & save results →'}</button>`}</div>
    ${index===LEVEL_TOTAL-1&&done<LEVEL_TOTAL?`<p class="fineprint muted">${LEVEL_TOTAL-done} unanswered. Go back to finish the questions before submitting.</p>`:''}
    <p class="fineprint muted">No feedback until you finish, so the result reflects your starting point. Your answers are saved on this device during the test.</p></section>`;
}
function levelResultsView(attempt){
  const verified=Array.isArray(attempt.answers)?(()=>{try{return scoreAnswers(attempt.answers);}catch{return null;}})():null;
  const scores=verified?.scores||attempt.scores||{};
  const plan=studyPlan(scores);
  const placement=diagnosticPlacement(scores);
  const recommended=LESSONS[placement.index]||LESSONS[0];
  const coach=localDiagnosticFeedback(scores);
  const correct=verified?.correct??Number(attempt.correctCount||0);
  return `<div class="page-head level-results-head"><div><span class="level-eyebrow">🎯 LEVEL TEST COMPLETED · ONE ATTEMPT</span><h1>Your learning map</h1><p>Based on ${LEVEL_TOTAL} practice questions. You can revisit this page whenever you want.</p></div><span class="level-score-tag">${correct}/${LEVEL_TOTAL} correct</span></div>
    <section class="panel level-placement"><span class="level-eyebrow">YOUR RECOMMENDED STARTING POINT</span>
      <h2>Lesson ${placement.index+1}: ${escapeHTML(recommended.title)}</h2>
      <p>Based on your answers, you can start here. <strong>Lessons 1–${placement.index+1} are accessible now.</strong> ${placement.skippedCheckpoints?`The first ${placement.skippedCheckpoints} checkpoints are waived for access.`:'Start with Lesson 1; no checkpoint is required yet.'}</p>
      <p class="fineprint muted">Earlier lessons are unlocked for revision, but they are not marked complete and do not give XP or GIS Points. From this starting point onward, ordinary four-lesson checkpoints apply.</p>
      <button type="button" class="btn btn-primary" data-level-lesson="${escapeHTML(recommended.id)}">Start Lesson ${placement.index+1} →</button>
      <button type="button" class="btn btn-light" data-nav="learn">View all lessons</button>
    </section>
    <section class="panel level-results-panel"><h2>Your six topic scores</h2><p class="muted fineprint">Each area has 4 questions. These scores show where to start, not your ability or exam grade.</p><div class="level-score-grid">${LEVEL_TOPICS.map(topic=>{
      const score=Math.max(0,Math.min(4,Number(scores[topic.id]||0)));
      return `<div class="level-topic-row"><div class="level-topic-head"><strong>${topic.emoji} ${escapeHTML(topic.label)}</strong><span>${score}/4 · ${strengthLabel(score)}</span></div><div class="level-score-bar"><div style="width:${score/4*100}%"></div></div></div>`;
    }).join('')}</div></section>
    <section class="level-plan"><div class="section-head"><div><h2>Topics worth revisiting 📚</h2><p>These are optional focus areas based on the questions you missed. Your recommended main lesson is above.</p></div></div>
      <div class="level-plan-grid">${plan.map((item,i)=>{
        const topic=LEVEL_TOPICS.find(t=>t.id===item.topic);if(!topic)return '';
        const lesson=LESSONS.find(l=>l.id===item.lesson);
        return `<article class="level-plan-card"><span class="level-order">${i+1}</span><h3>${topic.emoji} ${escapeHTML(topic.label)}</h3><p>${escapeHTML(topic.focus)}</p>${lesson?`<button type="button" class="btn btn-primary btn-small" data-level-lesson="${escapeHTML(lesson.id)}">Study ${escapeHTML(lesson.title)} →</button>`:`<a class="btn btn-light btn-small" href="${igcseSite}">Explore this topic →</a>`}</article>`;
      }).join('')}</div></section>
    <section class="panel level-ai"><div class="section-head"><div><h2>Study coach</h2><p class="muted">Practice suggestions based on your topic scores.</p></div></div>
      <p class="level-ai-summary">${escapeHTML(coach.summary)}</p><div class="level-ai-tips">${coach.steps.map(x=>`<p><strong>${escapeHTML(LEVEL_TOPICS.find(t=>t.id===x.topic)?.label||'Study tip')}:</strong> ${escapeHTML(x.reason)}</p>`).join('')}</div>
      <p class="fineprint muted">A 24-question test cannot measure everything. Keep learning and ask a teacher if you need a deeper review.</p></section>`;
}
function learnView() {
  const {units, checkpoint, lesson, current} = coursePlan();
  const previous = $('app').querySelectorAll?.('.course-unit') ?? [];
  const unitsHTML = units.map(unit => {
    const recommended = unit === current;
    const old = previous[unit.group];
    const open = old && old.open !== (old.dataset.recommended === 'true') ? old.open : recommended;
    const status = unit.passed ? 'Checkpoint passed' : unit.waived ? 'Waived by level test' : unit.ready ? 'Checkpoint ready' :
      unit.requiredCheckpoint !== null ? 'Locked' : `${unit.completed} of ${LESSONS_PER_CHECKPOINT} done`;
    return `<details class="course-unit" data-recommended="${recommended}" ${open ? 'open' : ''}>
      <summary ${recommended ? 'id="current-course-unit"' : ''}>
        <span class="course-unit-index">${String(unit.group + 1).padStart(2, '0')}</span>
        <span class="course-unit-title"><strong>${escapeHTML(unit.title)}</strong><small>Lessons ${unit.from + 1}–${unit.end}</small></span>
        <span class="course-unit-status">${status}</span>
        <span class="course-unit-chevron" aria-hidden="true"></span>
      </summary>
      <div class="course-unit-content">
        ${courseLessonRows(unit.from, unit.end, checkpoint ? null : lesson, unit.requiredCheckpoint)}
        ${unitCheckpoint(unit)}
      </div>
    </details>`;
  }).join('');
  return `<div class="course-page-head">
    <div><h1>Python learning path</h1><p>Work through four lessons, then take the unit’s eight-question checkpoint.</p></div>
    ${courseProgress()}
  </div>
  ${current?.group > 0 ? `<button type="button" class="text-link current-unit-link" data-jump-target="current-course-unit">Jump to unit ${current.group + 1} <span aria-hidden="true">↓</span></button>` : ''}
  <section class="course-path" aria-label="Course units">${unitsHTML}</section>
  ${LESSONS.length > fixedLessonCount ? `<section class="school-lessons"><h2>School lessons</h2>${courseLessonRows(fixedLessonCount, LESSONS.length, checkpoint ? null : lesson)}</section>` : ''}`;
}

function taskPreviewHTML(steps, showTarget = false) {
  if (!steps.length) return '';
  const stages = [['start', 'Start'], ['work', 'Steps'], ['result', 'Result']];
  const result = steps.at(-1);
  return `<details class="task-preview" data-task-preview data-current-step="0">
    <summary><span>Visualize task</span><span class="task-preview-chevron" aria-hidden="true">⌄</span></summary>
    <div class="task-preview-content">
      <nav class="task-preview-stages" aria-label="Program preview stages">
        ${stages.map(([phase, name], i) => `<button type="button" data-preview-step="${steps.findIndex(step => step.phase === phase)}"
          data-preview-phase="${phase}" ${i === 0 ? 'aria-current="step"' : ''}>${name}</button>`).join('')}
      </nav>
      ${steps.map((step, i) => `<section class="task-preview-pane" data-preview-frame="${step.phase}" ${i ? 'hidden' : ''}>
        <h3>${escapeHTML(step.title)}</h3>
        ${step.values ? `<dl class="task-preview-values">${Object.entries(step.values).map(([name, value]) =>
          `<div><dt>${escapeHTML(name)}</dt><dd><code>${escapeHTML(value)}</code></dd></div>`
        ).join('')}</dl>` : ''}
        ${step.note ? `<p>${escapeHTML(step.note)}</p>` : ''}
        ${step.code ? `<pre class="task-preview-code" tabindex="0" aria-label="Worked code"><code>${escapeHTML(step.code)}</code></pre>` : ''}
        ${step.output !== undefined ? `<figure class="task-preview-console">
          <figcaption>${escapeHTML(step.outputLabel)}</figcaption>
          <pre><code>${escapeHTML(step.output)}</code></pre>
        </figure>` : ''}
      </section>`).join('')}
      <div class="task-preview-controls">
        <button type="button" class="btn btn-light" data-preview-move="-1" disabled>Previous step</button>
        <span data-preview-status role="status">Step 1 of ${steps.length}</span>
        <button type="button" class="btn btn-primary" data-preview-move="1">Next step</button>
      </div>
    </div>
  </details>${showTarget ? `<div class="target-output task-target-output"><strong>Expected output</strong><pre>${escapeHTML(result.output)}</pre></div>` : ''}`;
}

function showTaskPreviewStep(button) {
  const preview = button.closest('[data-task-preview]');
  if (!preview || button.disabled) return;
  const frames = [...preview.querySelectorAll('[data-preview-frame]')];
  const current = Number(preview.dataset.currentStep);
  const next = button.dataset.previewStep === undefined
    ? current + Number(button.dataset.previewMove)
    : Number(button.dataset.previewStep);
  if (!Number.isInteger(next) || next < 0 || next >= frames.length || next === current) return;

  preview.dataset.currentStep = String(next);
  frames[current].hidden = true;
  frames[next].hidden = false;
  for (const stage of preview.querySelectorAll('[data-preview-phase]')) {
    if (stage.dataset.previewPhase === frames[next].dataset.previewFrame) stage.setAttribute('aria-current', 'step');
    else stage.removeAttribute('aria-current');
  }
  preview.querySelector('[data-preview-move="-1"]').disabled = next === 0;
  preview.querySelector('[data-preview-move="1"]').disabled = next === frames.length - 1;
  preview.querySelector('[data-preview-status]').textContent = `Step ${next + 1} of ${frames.length}`;
  if (button.disabled) preview.querySelector('[aria-current="step"]')?.focus({preventScroll: true});
}

function editor(value, context) {
  const hasAnswer = context === 'lesson' || context === 'quest' || labSelection !== 'free';
  return `<div class="editor-heading"><label for="code-input">Your code</label><span aria-hidden="true">Ctrl / ⌘ + Enter to run</span></div>
    <p id="editor-keyboard-help" class="visually-hidden">Tab indents. Press Escape, then Tab, to leave the editor. Press Control or Command and Enter to run.</p>
    <div class="code-area">
      <div class="code-top"><span>main.py</span><span>Python 3</span></div>
      <textarea id="code-input" class="code-input" data-context="${context}" aria-describedby="editor-keyboard-help" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" wrap="off">${escapeHTML(value)}</textarea>
    </div>
    <div class="code-actions editor-controls">
      <button type="button" class="btn btn-primary" data-action="run"><span aria-hidden="true">▷</span> Run code</button>
      ${hasAnswer ? '<button type="button" class="btn btn-green" data-action="check">Check answer</button>' : ''}
      <button type="button" class="btn btn-light" id="stop-code" data-action="stop-code" hidden>Stop</button>
      <button type="button" class="btn btn-light reset-code" data-action="reset">Reset</button>
    </div>
    <p id="editor-output-label" class="editor-output-label">Output</p>
    <div id="output" class="output" role="status" aria-labelledby="editor-output-label">Click Run code to start.</div>
    <div id="feedback"></div>`;
}
function lessonView(){const l=LESSONS[lessonIndex];if(!l)return learnView();
  const d=LESSON_DEPTH[l.id];const activities=[l,...(EXTRA_EXERCISES[l.id]||[])];const marks=practiceMarks(l.id);const task=currentLessonTask();
  const group = Math.floor(lessonIndex / LESSONS_PER_CHECKPOINT);
  const unit = group < courseUnitCount ? courseUnits()[group] : null;
  const checkpointInstruction = unit && group + 1 < courseUnitCount
    ? `Pass checkpoint ${group + 1} to unlock lessons ${unit.end + 1}–${unit.end + LESSONS_PER_CHECKPOINT}.`
    : 'Pass the final checkpoint to finish the course.';
  return `<div class="page-head lesson-page-head">
    <div><p class="course-label">Lesson ${lessonIndex + 1} of ${LESSONS.length}${unit ? ` · ${escapeHTML(unit.title)}` : ''}</p><h1>${escapeHTML(l.title)}</h1></div>
    <div class="lesson-heading-actions">
      <button type="button" class="btn btn-light" data-action="back-lessons">All lessons</button>
      <button type="button" class="btn btn-light lesson-section-link" data-jump-target="lesson-notes">Lesson notes <span aria-hidden="true">↓</span></button>
    </div>
  </div>
  ${unit?.ready ? `<div class="lesson-checkpoint-notice"><strong>Unit complete.</strong> ${checkpointInstruction}<button type="button" class="btn btn-primary" data-checkpoint="${group}">Take checkpoint ${group + 1}</button></div>` : ''}
  <div class="lesson-practice-progress"><div><strong>${marks.filter(Boolean).length}/3 coding exercises passed</strong><small>${data.completed.includes(l.id)?'Lesson completion saved':"All three must pass to earn this lesson's XP"}</small></div><div class="lesson-progress-meter"><span style="width:${Math.round(marks.filter(Boolean).length/3*100)}%"></span></div></div>
  <div class="lesson-layout deeper-layout">
    <section class="panel lesson-editor-panel" aria-labelledby="lesson-exercises">
      <h2 id="lesson-exercises" tabindex="-1">Coding exercises</h2>
      <div class="lesson-activity-tabs" role="group" aria-label="Choose an exercise">${activities.map((x,i)=>`<button type="button" data-exercise="${i}" class="${activeExercise===i?'current':''} ${marks[i]?'passed':''}" aria-pressed="${activeExercise===i}"><span class="exercise-number" aria-hidden="true">${marks[i]?'✓':i+1}</span>${i===0?'Core task':escapeHTML(x.title)}<span class="exercise-completion visually-hidden" ${marks[i]?'':'hidden'}>completed</span></button>`).join('')}</div>
      <div class="lesson-task-detail">
        <p>${escapeHTML(task.prompt)}</p>
        ${taskPreviewHTML(lessonPreview(l, task, activeExercise, d?.worked), activeExercise > 0)}
        <button type="button" class="btn btn-quiet btn-small" data-action="hint" aria-controls="hint-text" aria-expanded="false">Show hint</button>
        <div id="hint-text" class="small-note" hidden>${escapeHTML(task.hint||l.hint)}</div>
      </div>
      ${editor(data.drafts[lessonDraftKey(l.id,activeExercise)] ?? task.starter,'lesson')}
      <div class="lesson-step-footer"><button type="button" class="btn btn-light" data-action="previous" ${lessonIndex===0?'disabled':''}>Previous lesson</button>${activeExercise<2?`<button type="button" class="btn btn-quiet" data-exercise="${activeExercise+1}">Next exercise</button>`:`<button type="button" class="btn btn-quiet" data-action="next">Next lesson</button>`}</div>
    </section>
    <aside class="guide lesson-reference" aria-labelledby="lesson-notes">
      <section class="panel lesson-teach-panel"><h2 id="lesson-notes" tabindex="-1">Lesson notes</h2><p class="concept">${escapeHTML(l.description)}</p><h3>First worked example</h3><pre class="sample">${escapeHTML(l.example)}</pre><p class="fineprint muted">Read each line and predict the output before you try the example.</p></section>
      ${d ? `<section class="panel lesson-teach-panel"><h2>Go deeper</h2><p class="concept">${escapeHTML(d.deep)}</p><h3>Second worked example</h3><pre class="sample">${escapeHTML(d.worked)}</pre><p class="lesson-mistake"><strong>Common mistake:</strong> ${escapeHTML(d.mistake)}</p></section>
      <section class="panel lesson-teach-panel"><h2>Quick check</h2><details class="lesson-thinking"><summary>${escapeHTML(d.check)}</summary><p>${escapeHTML(d.answer)}</p></details><p class="muted">Explain your answer in your own words, then test it with code.</p></section>` : ''}
      <button type="button" class="btn btn-light lesson-section-link" data-jump-target="lesson-exercises">Back to exercises <span aria-hidden="true">↑</span></button>
    </aside>
  </div>`;
}

function labTask(){return labSelection==='free'?null:LESSONS.find(l=>l.id===labSelection)||null;}
function labView(){const l=labTask();const code=l?(data.drafts['lab-'+l.id]??l.starter):data.labCode;return `<div class="page-head"><div><h1>Code Lab 💻</h1><p>Write Python. Press Run.</p></div><span class="tag">Python 3</span></div>
  <div class="code-layout"><div class="guide"><section class="panel"><h2>Choose a challenge</h2><select id="lab-select" class="selector" aria-label="Select a challenge"><option value="free">✨ Free coding</option>${LESSONS.map(x=>`<option value="${x.id}" ${x.id===labSelection?'selected':''}>${x.emoji} ${escapeHTML(x.title)}</option>`).join('')}</select>${l?`<p class="task-text">${escapeHTML(l.prompt)}</p>${taskPreviewHTML(lessonPreview(l), true)}<button class="btn btn-quiet" type="button" data-action="hint">💡 Hint</button><div id="hint-text" class="small-note" hidden>${escapeHTML(l.hint)}</div>`:'<p class="muted">Build anything you like.</p>'}</section></div><section class="panel">${editor(code,'lab')}</section></div>`;}
function quizView(){const n=QUIZZES.length;if(quizIndex>=n)return `<div class="quiz-shell"><div class="panel quiz-panel center"><div class="end-emoji">🏆</div><h2>Quiz complete!</h2><p class="muted">You got ${quizScore} out of ${n}.</p><div class="code-actions" style="justify-content:center"><button class="btn btn-primary" type="button" data-action="restart-quiz">Play again</button><button class="btn btn-light" type="button" data-nav="learn">Learn more</button></div></div></div>`;
 const q=QUIZZES[quizIndex];return `<div class="quiz-shell"><div class="page-head"><div><h1>Quick Quiz 🧠</h1><p>Choose the correct answer.</p></div></div><div class="quiz-progress"><span>Question ${quizIndex+1}/${n}</span><span>⚡ +20 XP for new correct answers</span></div><div class="progress-track"><div class="progress-fill" style="width:${quizIndex/n*100}%"></div></div><section class="panel quiz-panel"><h2>${escapeHTML(q.question)}</h2><div class="answers">${q.answers.map((a,i)=>`<button type="button" ${quizChecked?'disabled':''} data-choice="${i}" class="answer ${quizChecked?(i===q.correct?'correct':quizChoice===i?'wrong':''):quizChoice===i?'selected':''}"><span class="letter">${'ABCD'[i]}</span>${escapeHTML(a)}</button>`).join('')}</div>${quizChecked?`<div class="result">✅ Correct! ${escapeHTML(q.why)}</div>`:''}${quizFeedback?`<div class="feedback bad">💡 ${escapeHTML(quizFeedback)}</div>`:''}<div class="quiz-footer"><button type="button" class="btn btn-primary" data-action="${quizChecked?'next-question':'check-quiz'}" ${!quizChecked&&quizChoice===null?'disabled':''}>${quizChecked?(quizIndex===n-1?'See result →':'Next →'):'Check answer'}</button></div></section></div>`;
}

function questCards(limit=QUESTS.length){return `<div class="lesson-grid quest-grid">${QUESTS.slice(0,limit).map((q,i)=>`<a href="#challenge/${encodeURIComponent(q.id)}" class="lesson-card quest-card" data-quest="${i}" aria-label="Open challenge: ${escapeHTML(q.title)}"><div class="lesson-top"><span class="lesson-emoji">${q.emoji}</span><span class="lesson-check ${data.questDone.includes(q.id)?'done':''}">${data.questDone.includes(q.id)?'✓ Done':'★'.repeat(q.difficulty)}</span></div><h3>${escapeHTML(q.title)}</h3><p>${escapeHTML(q.tagline)}</p><small>${escapeHTML(q.topic)} · +120 XP</small></a>`).join('')}</div>`;}
function questsView(){return `<div class="page-head"><div><h1>Python Challenges 🏆</h1><p>Choose a challenge below. Click its card to open the Python editor, write your function and press Check answer.</p></div><span class="tag">${data.questDone.length}/${QUESTS.length} cleared</span></div>${questCards()}`;}
function questView(){const q=QUESTS[questIndex];const code=data.drafts['quest-'+q.id]??q.starter;return `<div class="page-head"><div><div class="eyebrow">HARD QUEST · ${'★'.repeat(q.difficulty)}</div><h1>${q.emoji} ${escapeHTML(q.title)}</h1></div><button class="btn btn-light" type="button" data-nav="quests">All quests</button></div><div class="lesson-layout"><div class="guide"><section class="panel"><span class="tag">${escapeHTML(q.topic)}</span><h2 style="margin-top:14px">Mission</h2><p class="task-text">${escapeHTML(q.prompt)}</p><p class="muted">${q.checks} hidden checks · +120 XP</p>${taskPreviewHTML(challengePreview(q.id))}</section><section class="panel"><h2>Small hints 💡</h2><p class="muted">Reveal one at a time.</p><div id="quest-hints">${q.hints.map((x,i)=>`<p class="hint-step" ${i>slotBuff(gameState().wallet?.equipped,'head')?'hidden':''}>${i+1}. ${escapeHTML(x)}</p>`).join('')}</div><button class="btn btn-quiet" type="button" data-action="quest-hint">Reveal hint</button></section></div><section class="panel">${editor(code,'quest')}</section></div>`;}
function hintForQuiz(q){return `Think about this topic: ${q.question.split(' ').slice(0,5).join(' ')}. Eliminate choices that contradict the definition.`;}
function feedbackHint(task,error,out,isQuest){
  if(error){if(/IndentationError|unindent/.test(error))return 'Python uses indentation to group code. Check the spaces after a colon.';if(/SyntaxError/.test(error))return 'Check colons, brackets and quotation marks on the line Python highlights.';if(/NameError/.test(error))return 'A variable or function name is missing or spelt differently. Check capital letters.';if(/TypeError/.test(error))return 'Check your data types and how arguments are passed to the function.';return 'Read the last error line, then test one smaller example.';}
  if(isQuest)return (task.hints?.[0] || 'Try empty inputs, boundary values and a short test case.')+(slotBuff(gameState().wallet?.equipped,'head')>0&&task.hints?.[1]?' Extra gear hint: '+task.hints[1]:'');
  if(!out)return 'Your code ran but printed nothing. Use print() to show the result.';
  return (task.hint || 'Compare your output with the required answer, including spaces and punctuation.')+(slotBuff(gameState().wallet?.equipped,'head')>0&&task.explain?' Extra gear hint: '+task.explain:'');
}
function gameZoneView(){const shop=gameShopHTML(gameTab,selectedCrate,readCharacterStyle(user.uid));
 if(gameTab!=='teams')return shop;
 return shop+teamGamesHTML(user,selectedRoom);
}
function updateTotals(){
  if($('xp-total'))$('xp-total').textContent=(data.xp+Number(gameState().wallet?.bonusXp||0))+' XP';
  if($('coin-total'))$('coin-total').firstChild.textContent=Number(gameState().wallet?.coins||0)+' ';
}
function localGameUpdated(){
  if(page==='game')renderPreservingFormValues();
  else if(['home','learn','checkpoint'].includes(page))refresh();
  else updateTotals();
}
function localProfileView() {
  const profiles = localProfiles();
  const storage = browserStorageAvailable();
  return `<div class="page-head"><div><h1>Local profile</h1><p>Manage your curriculum, saved progress and backups.</p></div></div>
  <div class="local-profile-grid">
    <section class="panel local-profile-card">
      <h2>Curriculum</h2>
      <p>Work through the Python course. IGCSE Computer Science revision now has its own site.</p>
      <div class="local-profile-actions">
        <button class="btn btn-light" type="button" data-nav="learn">Python lessons</button>
        <a class="btn btn-light" href="${igcseSite}">IGCSE Computer Science ↗</a>
      </div>
    </section>
    <section class="panel local-profile-card">
      <h2>${storage ? 'Saved in this browser' : 'Browser storage is unavailable'}</h2>
      <p>${storage
        ? 'Download your lessons, code drafts, test answers and gear. GIS Points stay in this browser.'
        : 'Download a backup of your progress before you close this tab.'}</p>
      <div class="local-profile-actions">
        <button class="btn btn-primary" type="button" data-action="download-profile-backup">Download backup</button>
        <button class="btn btn-light" type="button" data-action="choose-profile-backup">Restore backup</button>
      </div>
      <input id="profile-backup-file" type="file" accept=".json,application/json" aria-label="PyQuest backup file" hidden>
    </section>
  </div>
  ${profiles.length > 1 ? `<details class="panel local-profile-section">
    <summary>Saved profiles on this browser</summary>
    <div class="profile-list">${profiles.map(profile => `<div class="profile-row">
      <strong>${escapeHTML(profile.label)}</strong>
      ${profile.uid === user.uid ? '<span>This tab</span>' : `<button class="btn btn-light" type="button" data-local-profile="${escapeHTML(profile.uid)}" aria-label="Switch to ${escapeHTML(profile.label)}">Switch</button>`}
    </div>`).join('')}</div>
  </details>` : ''}`;
}

function downloadProfileBackup() {
  const progress = browserStorageAvailable() ? load(user.uid) : data;
  const file = new Blob([createProfileBackup(user.uid, progress)], {type: 'application/json'});
  const url = URL.createObjectURL(file);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'PyQuest-progress.json';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 3000);
  notify('Progress backup downloaded.');
}

async function importProfileBackup(file, profile) {
  if (file.size > maxBackupBytes) throw new Error('This backup is too large.');
  let backup;
  try {
    backup = decodeProfileBackup(await file.text());
  } catch (error) {
    if (error instanceof SyntaxError) throw new Error('Choose a valid PyQuest progress backup.');
    throw error;
  }
  if (user?.uid !== profile.uid || page !== 'account') return;
  if (!window.confirm('Restore this backup? It will replace this profile’s progress and gear. Your shared GIS Points stay as they are.')) return;
  await restoreProfileBackup(profile.uid, backup, normalize(backup.progress));
  if (user?.uid === profile.uid) {
    startLocalStudent(profile);
    focusPageHeading();
    notify('Progress backup restored.');
  }
}
function switchLocalProfile(uid){
  const profile=selectLocalProfile(uid);
  if(profile.uid===user.uid)return;
  history.replaceState(null,'','#home');
  startLocalStudent(profile);
  window.scrollTo(0,0);
}
function renderPreservingFormValues(){
 const controls=[...document.querySelectorAll('[data-preserve]')].map(el=>({id:el.id,value:el.value,checked:el.type==='checkbox'?el.checked:null}));
 render();
 for(const c of controls){const el=$(c.id);if(el){el.value=c.value;if(c.checked!==null)el.checked=c.checked;}}
}

function openQuest(i){if(!Number.isInteger(i)||i<0||i>=QUESTS.length){notify('Challenge not found.');return;}questIndex=i;showPage('quest','challenge/'+encodeURIComponent(QUESTS[i].id));}
async function tryAction(task){try{await task();}catch(err){notify(err?.message||'Action failed.');}}
function focusPageHeading() {
  const heading = document.querySelector?.('.workspace-layout .page h1');
  if (!heading) return;
  heading.tabIndex = -1;
  heading.focus({preventScroll: true});
}
function showPage(next,hash=next){
  if(current)stopWorker();
  page=next;
  if(location.hash!=='#'+hash)history.pushState(null,'','#'+hash);
  render();
  window.scrollTo(0,0);
  focusPageHeading();
}
function showGameTab(tab,room=selectedRoom){
  gameTab=tab;
  selectedRoom=room;
  showPage('game','game/'+tab+(tab==='teams'&&room?'/'+room:''));
}
function navigate(where){
  if(!user||!menuItems().some(([id])=>id===where))return;
  showPage(where,where==='game'?'game/'+gameTab:where);
}
// Individual lesson is a real route: rerenders must never replace the editor with the lesson list.
function openLesson(i){
  if(!Number.isInteger(i)||i<0||i>=LESSONS.length){notify('Lesson not found.');return;}
  if(!lessonAccess(i)){const needed=firstUnpassed(i);notify('Locked: complete checkpoint '+(needed+1)+' first.');navigate('learn');return;}
  lessonIndex=i;activeExercise=0;showPage('lesson','lesson/'+encodeURIComponent(LESSONS[i].id));
}
function syncLocation(){
  if(!user)return;
  let hash;
  try{hash=decodeURIComponent(location.hash.slice(1));}catch{hash='';}
  if(hash==='igcse'){location.replace(igcseSite);return;}
  if(current)stopWorker();
  if(hash.startsWith('game/')){
    const [,tab,room]=hash.split('/');
    if(['closet','crates','teams'].includes(tab)){
      gameTab=tab;
      selectedRoom=tab==='teams'&&/^[A-Z]{6}$/.test(room||'')?room:null;
      page='game';render();return;
    }
  }
  if(hash.startsWith('challenge/')){
    const i=QUESTS.findIndex(x=>x.id===hash.slice(10));
    if(i>=0){questIndex=i;page='quest';render();return;}
  }
  if(hash.startsWith('lesson/')){
    const i=LESSONS.findIndex(x=>x.id===hash.slice(7));
    if(i>=0){if(lessonAccess(i)){lessonIndex=i;activeExercise=0;page='lesson';}else page='learn';render();return;}
  }
  if(hash.startsWith('checkpoint/')){
    const g=/^checkpoint\/(?:[0-9]|1[0-5])$/.test(hash)?Number(hash.slice(11)):-1;
    if(Number.isInteger(g)&&g>=0&&g<16){
      const completed=LESSONS.slice(g*4,g*4+4).every(l=>data.completed.includes(l.id));
      const earlier=Array.from({length:g},(_,i)=>i).every(checkpointCleared);
      if(checkpointPassed(g)||(completed&&earlier&&!checkpointSkipped(g))){checkpointGroup=g;checkpointAnswers=Array(8).fill(null);checkpointFeedback='';page='checkpoint';render();return;}
    }
    page='learn';render();return;
  }
  page=menuItems().some(([id])=>id===hash)?hash:'home';
  render();
}

window.addEventListener('hashchange',syncLocation);
function refresh(){if(current&&document.getElementById('code-input'))return;render();}
function codeForTask(){if(page==='quest')return {...QUESTS[questIndex],kind:'quest'};return page==='lesson'?currentLessonTask():labTask();}
function editorValue(){return $('code-input')?.value || '';}
function reset(){if(current)stopWorker();const task=codeForTask();const code=task?.starter??defaults().labCode;const key=page==='quest'?'quest-'+task.id:page==='lesson'?lessonDraftKey(task.id,activeExercise):task?'lab-'+task.id:null;if(key)data.drafts[key]=code;else data.labCode=code;save(key?{type:'draft',key,value:code}:{type:'lab',value:code});$('code-input').value=code;$('output').classList.remove('error');$('output').textContent='Click Run code to start.';$('feedback').innerHTML='';}
function ensureWorker(){
  if(worker)return;
  workerReady=false;
  worker=new Worker('python-worker.js');
  worker.onmessage=handleWorker;
  worker.onerror=()=>{finishError('The Python runner could not start. Reload PyQuest and try again.');stopWorker();};
}
function stopWorker(){
  clearTimeout(runTimer);
  worker?.terminate();
  worker=null;workerReady=false;current=null;
  if($('stop-code'))$('stop-code').hidden=true;
}
function finishError(message){if($('output')){$('output').textContent=message;$('output').classList.add('error');}notify(message);current=null;}
function run(check = false, example = null) {
  if(current){notify('Python is already running.');return;}
  const output = $('output');
  if (!output) return;
  const code = example ?? editorValue();
  const task = example === null ? codeForTask() : null;
  ensureWorker();
  current={id:++runId,task,check,lessonStep:activeExercise,lessonId:page==='lesson'?LESSONS[lessonIndex]?.id:null,context:page};
  if (example === null) {
    data.runs++;
    save({type:'run'});
    $('feedback').replaceChildren();
  }
  output.classList.remove('error');
  output.textContent = workerReady ? 'Running…' : 'Starting Python…';
  $('stop-code').hidden=false;
  worker.postMessage({type:'run',requestId:current.id,code,tests:check&&task?.kind==='quest'?task.tests:null});
  clearTimeout(runTimer);runTimer=setTimeout(()=>{finishError('Python took too long to start or finish.');stopWorker();},45000);
}
function handleWorker({data:msg}){
  if(msg.type==='ready'){workerReady=true;return;}
  if(msg.type==='load-error'){finishError('Could not load the bundled Python runtime. Try refreshing PyQuest.');stopWorker();return;}
  if(msg.type==='running'){if(current?.id===msg.requestId){clearTimeout(runTimer);runTimer=setTimeout(()=>{finishError('Python took too long. Check for an endless loop.');stopWorker();},11000);}return;}
  if(msg.type!=='result'||!current||current.id!==msg.requestId)return;
  clearTimeout(runTimer);
  const running=current;current=null;
  const error=String(msg.errors||'').trim();const out=String(msg.output||'').trim();
  if(!$('output'))return;
  $('stop-code').hidden=true;
  $('output').classList.toggle('error',!!error);$('output').textContent=error?([out,error].filter(Boolean).join('\n')):out||'(No output)';
  if(!running.check||!running.task)return;
  const isQuest=running.task.kind==='quest';
  const good=isQuest?(!error&&msg.testsPassed===true):(!error&&out===running.task.expected.trim());
  if(good){
    if(running.context==='lab'){
      $('feedback').innerHTML='<div class="feedback">Correct output.</div>';
      return;
    }
    if(running.context==='lesson' && running.lessonId){
      const completedNow=markPracticeStep(running.lessonId,running.lessonStep);
      let freshLesson=false;
      if(completedNow && !data.completed.includes(running.lessonId)){
        data.completed.push(running.lessonId);data.xp+=50;save({type:'lesson',id:running.lessonId});freshLesson=true;
      }
      const marks=practiceMarks(running.lessonId);
      const message=freshLesson?'All three exercises passed! Lesson complete. +50 XP':`Exercise ${running.lessonStep+1} passed (${marks.filter(Boolean).length}/3).`;
      const group = Math.floor(lessonIndex / LESSONS_PER_CHECKPOINT);
      const unit = courseUnits()[group];
      const nextAction=unit?.ready?` <button type="button" class="btn btn-primary btn-small" data-checkpoint="${group}">Take checkpoint ${group+1} →</button>`:'';
      $('feedback').innerHTML=`<div class="feedback">${escapeHTML(message)} ${nextAction}</div>`;
      notify(message);
      updateTotals();
      document.querySelectorAll('.lesson-activity-tabs [data-exercise]').forEach((button, index) => {
        button.classList.toggle('passed', !!marks[index]);
        button.querySelector('.exercise-number').textContent = marks[index] ? '✓' : index + 1;
        button.querySelector('.exercise-completion').hidden = !marks[index];
      });
      const progress=document.querySelector('.lesson-practice-progress strong');if(progress)progress.textContent=`${marks.filter(Boolean).length}/3 coding exercises passed`;
      const completionNote = document.querySelector('.lesson-practice-progress small');
      if (freshLesson && completionNote) completionNote.textContent = 'Lesson completion saved';
      const bar=document.querySelector('.lesson-progress-meter span');if(bar)bar.style.width=Math.round(marks.filter(Boolean).length/3*100)+'%';
    }else{
      const first=!data.questDone.includes(running.task.id);
      if(first){data.questDone.push(running.task.id);data.xp+=120;save({type:'quest',id:running.task.id});}
      const message=first?'Quest cleared! +120 XP':'Correct! Already completed.';
      $('feedback').innerHTML=`<div class="feedback">${escapeHTML(message)}</div>`;notify(message);
      updateTotals();
    }
  }
  else { const h=feedbackHint(running.task,error,out,isQuest); $('feedback').innerHTML='<div class="feedback bad">💡 '+escapeHTML(h)+'</div>'; }
}
function quizCheck(){
  if(quizChecked||quizChoice===null)return;
  const q=QUIZZES[quizIndex];
  if(quizChoice!==q.correct){
    quizFeedback=q.hint||hintForQuiz(q);
    quizChoice=null;
  }else{
    quizChecked=true;
    quizFeedback='';
    quizScore++;
    if(!data.quizCorrect.includes(quizIndex)){data.quizCorrect.push(quizIndex);save({type:'quiz',id:quizIndex});}
  }
  render();
}
function handle(action){switch(action){
  case 'checkpoint-submit':{
    if(checkpointBusy)return;
    const qs=checkpointQuestions(checkpointGroup,LESSONS);if(checkpointAnswers.length!==qs.length||checkpointAnswers.some(x=>x===null))return;
    const score=qs.filter((q,i)=>q.correct===checkpointAnswers[i]).length;
    if(score>=6){const group=checkpointGroup;const answers=[...checkpointAnswers];checkpointBusy=true;checkpointFeedback='Saving your checkpoint…';render();
      void awardCheckpoint(group,answers).then(()=>{
        checkpointFeedback=`Passed ${score}/8! ${group===15?'You finished the final checkpoint.':'Your next four lessons are unlocked.'}`;
        notify('Checkpoint passed.');
      }).catch(err=>{checkpointFeedback='Could not save the checkpoint. '+err.message;})
      .finally(()=>{checkpointBusy=false;if(page==='checkpoint'&&checkpointGroup===group)render();});return;}
    const wrong=qs.findIndex((q,i)=>q.correct!==checkpointAnswers[i]);checkpointFeedback=`${score}/8 correct. You need at least 6/8. Review this topic: ${qs[wrong]?.why||'Review your lessons.'} Then try again.`;
    render();return;
  }
  case 'level-begin':{if(levelBusy)return;if(!confirm('Start your only level-test attempt? You can resume it if unfinished, but after submitting you cannot take it again.'))return;levelBusy=true;render();void beginLevelTest().catch(e=>notify('Could not start: '+e.message)).finally(()=>{levelBusy=false;if(page==='leveltest')render();});return;}
  case 'level-prev':levelQuestion=Math.max(0,levelQuestion-1);render();return;
  case 'level-next':if(levelAnswers[levelQuestion]===null)return;levelQuestion=Math.min(LEVEL_TOTAL-1,levelQuestion+1);render();return;
  case 'level-finish':{if(levelBusy||levelAnswers.some(x=>x===null))return;if(!confirm('Submit your one-time level test? After submission you cannot retake it.'))return;levelBusy=true;render();void finishLevelTest([...levelAnswers]).then(()=>notify('Your study plan is saved!')).catch(e=>notify('Could not save your test: '+e.message)).finally(()=>{levelBusy=false;if(page==='leveltest')render();});return;}
  case 'back-lessons':navigate('learn');return;
  case 'download-profile-backup':
    if (user && page === 'account') void tryAction(downloadProfileBackup);
    return;
  case 'choose-profile-backup':
    if (user && page === 'account') $('profile-backup-file')?.click();
    return;
  case 'quest-hint':{const steps=[...document.querySelectorAll('.hint-step')];const next=steps.find(x=>x.hidden);if(next)next.hidden=false;else notify('All hints are shown.');return;}
  case 'previous':openLesson(lessonIndex-1);return;
  case 'next':openLesson(Math.min(lessonIndex+1,LESSONS.length-1));return;
  case 'run':run(false);return;
  case 'check':run(true);return;
  case 'stop-code':stopWorker();$('output').textContent='Run stopped.';return;
  case 'reset':reset();return;
  case 'hint': {
    const hint = $('hint-text');
    if (!hint) return;
    hint.hidden = !hint.hidden;
    const toggle = document.querySelector('[data-action="hint"][aria-expanded]');
    if (toggle) {
      toggle.setAttribute('aria-expanded', String(!hint.hidden));
      toggle.textContent = hint.hidden ? 'Show hint' : 'Hide hint';
    }
    return;
  }
  case 'check-quiz':quizCheck();return;
  case 'next-question':quizIndex++;quizChoice=null;quizChecked=false;quizFeedback='';render();return;
  case 'restart-quiz':quizIndex=0;quizChoice=null;quizChecked=false;quizScore=0;quizFeedback='';render();return;
}}
document.addEventListener('click',event=>{
  const previewButton = event.target.closest('[data-preview-step], [data-preview-move]');
  if (previewButton) {
    showTaskPreviewStep(previewButton);
    return;
  }
  const jump = event.target.closest('[data-jump-target]');
  if (jump) {
    const target = $(jump.dataset.jumpTarget);
    target?.scrollIntoView({block: 'start'});
    target?.focus({preventScroll: true});
    return;
  }
  const copy = event.target.closest('[data-copy-example]');
  if (copy) {
    void copyExample(Number(copy.dataset.copyExample));
    return;
  }
  const exampleButton = event.target.closest('[data-run-example]');
  if (exampleButton && page === 'home') {
    const index = Number(exampleButton.dataset.runExample);
    const example = LESSONS[index]?.example;
    if (index < fixedLessonCount && example) run(false, example);
    return;
  }
  const levelChoice=event.target.closest('[data-level-choice]');if(levelChoice && page==='leveltest' && levelTestState().attempt?.status==='started' && !levelBusy){levelAnswers[levelQuestion]=Number(levelChoice.dataset.levelChoice);if(user)writeDraft(user.uid,levelAnswers);render();return;}
  const levelLesson=event.target.closest('[data-level-lesson]');if(levelLesson){const i=LESSONS.findIndex(l=>l.id===levelLesson.dataset.levelLesson);if(i>=0)openLesson(i);return;}
  const nav=event.target.closest('[data-nav]');if(nav){event.preventDefault();navigate(nav.dataset.nav);return;}
  const profile=event.target.closest('[data-local-profile]');if(profile){void tryAction(()=>switchLocalProfile(profile.dataset.localProfile));return;}
  const quest=event.target.closest('[data-quest]');if(quest){event.preventDefault();openQuest(Number(quest.dataset.quest));return;}
  const exerciseButton = event.target.closest('[data-exercise]');
  if (exerciseButton && page === 'lesson') {
    if (current) {
      notify('Finish running your code before switching exercises.');
      return;
    }
    const fromTab = exerciseButton.closest('.lesson-activity-tabs');
    activeExercise = Number(exerciseButton.dataset.exercise);
    render();
    if (fromTab) document.querySelector('.lesson-activity-tabs .current')?.focus({preventScroll: true});
    else $('lesson-exercises')?.focus();
    return;
  }
  const lesson=event.target.closest('[data-lesson]');if(lesson){openLesson(Number(lesson.dataset.lesson));return;}
  const choice=event.target.closest('[data-choice]');if(choice&&!quizChecked){quizChoice=Number(choice.dataset.choice);render();return;}
  const gameTabButton=event.target.closest('[data-game-tab]');if(gameTabButton){showGameTab(gameTabButton.dataset.gameTab);return;}
  const crateButton=event.target.closest('[data-crate]');if(crateButton){selectedCrate=crateButton.dataset.crate;showGameTab('crates');return;}
  const openCrateButton = event.target.closest('[data-open-crate]');
  if (openCrateButton) {
    const crate = CRATES.find(c => c.id === openCrateButton.dataset.openCrate);
    if (!crate || openCrateButton.disabled || !confirm(`Open ${crate.name} for ${crate.cost} GIS Points?`)) return;
    openCrateButton.disabled = true;
    void tryAction(async () => {
      try {
        const result = await openCrate(crate.id);
        const copies = result.quantity > 1 ? ` You now have ${result.quantity.toLocaleString()} copies.` : '';
        notify(`You got ${result.item.name} (${result.item.rarity}) for ${result.spent} GIS Points!${copies}`);
      } finally {
        openCrateButton.disabled = false;
      }
    });
    return;
  }
  const sellButton = event.target.closest('[data-sell-gear]');
  if (sellButton && user && page === 'game' && gameTab === 'closet' && !sellButton.disabled) {
    const {uid} = user;
    const restoreFocus = document.activeElement === sellButton;
    sellButton.disabled = true;
    void tryAction(async () => {
      try {
        const sale = await sellGear(sellButton.dataset.sellGear);
        if (user?.uid !== uid) return;
        notify(`Sold one ${sale.item.name} for ${sale.soldFor} GIS Points.`);
        if (restoreFocus && page === 'game' && gameTab === 'closet') {
          ($(sellButton.id) ?? $('collection-title'))?.focus({preventScroll: true});
        }
      } finally {
        sellButton.disabled = false;
      }
    });
    return;
  }
  const equipButton=event.target.closest('[data-equip]');if(equipButton){void tryAction(async()=>{await equipItem(equipButton.dataset.equip);notify('Equipped!');});return;}
  const unEq=event.target.closest('[data-unequip]');if(unEq){void tryAction(async()=>{await removeEquipment(unEq.dataset.unequip);notify('Unequipped.');});return;}
  const checkpoint=event.target.closest('[data-checkpoint]');if(checkpoint){const g=Number(checkpoint.dataset.checkpoint);const complete=LESSONS.slice(g*4,g*4+4).every(l=>data.completed.includes(l.id));const prev=Array.from({length:g},(_,i)=>i).every(checkpointCleared);if(checkpointSkipped(g)&&!checkpointPassed(g)){notify('This checkpoint is already waived by your level-test placement. Keep learning!');return;}if(!checkpointCleared(g)&&(!complete||!prev)){notify('Finish the previous lessons and checkpoints first.');return;}checkpointGroup=g;checkpointAnswers=Array(checkpointQuestions(g,LESSONS).length).fill(null);checkpointFeedback='';checkpointBusy=false;showPage('checkpoint','checkpoint/'+g);return;}
  const cpchoice=event.target.closest('[data-cp-choice]');if(cpchoice){const [i,j]=cpchoice.dataset.cpChoice.split('-').map(Number);checkpointAnswers[i]=j;render();return;}
  const teamRoom=event.target.closest('[data-team-room]');if(teamRoom){showGameTab('teams',teamRoom.dataset.teamRoom);return;}
  const teamAnswer=event.target.closest('[data-team-answer]');if(teamAnswer){const [id,question,n]=teamAnswer.dataset.teamAnswer.split(':');void tryAction(()=>answerRoom(id,Number(n),Number(question)));return;}
  const teamClaim=event.target.closest('[data-team-claim]');if(teamClaim){const room=teamState().rooms.find(x=>x.id===teamClaim.dataset.teamClaim);if(!room)return;void tryAction(async()=>{await claimTeamReward(room);notify('Team game reward claimed!');});return;}
  const action=event.target.closest('[data-action]');if(action)handle(action.dataset.action);
});
document.addEventListener('input',event=>{
  const input=event.target;
  if(input.id!=='code-input')return;
  let change;
  if(page==='quest'){const key='quest-'+QUESTS[questIndex].id;data.drafts[key]=input.value;change={type:'draft',key,value:input.value};}
  else if(page==='lesson'){const key=lessonDraftKey(LESSONS[lessonIndex].id,activeExercise);data.drafts[key]=input.value;change={type:'draft',key,value:input.value};}
  else if(labSelection==='free'){data.labCode=input.value;change={type:'lab',value:input.value};}
  else {const key='lab-'+labSelection;data.drafts[key]=input.value;change={type:'draft',key,value:input.value};}
  save(change);
});
document.addEventListener('submit',event=>{
  if(event.target.id==='team-create'){event.preventDefault();void tryAction(async()=>{const room=await createRoom($('team-mode')?.value);showGameTab('teams',room);notify('Room created. Your partner can join with the six-letter code.');});return;}
  if(event.target.id==='team-join'){event.preventDefault();void tryAction(async()=>{const room=await joinRoomByCode($('team-code')?.value);showGameTab('teams',room);notify('Joined room.');});return;}
});
document.addEventListener('change', event => {
  const control = event.target;
  if (control.id === 'profile-backup-file') {
    const file = control.files[0];
    control.value = '';
    if (user && page === 'account' && file) {
      const profile = user;
      void tryAction(() => importProfileBackup(file, profile));
    }
    return;
  }
  if (control.id === 'lab-select') {
    if (current) stopWorker();
    labSelection = control.value;
    render();
    return;
  }
  if (control.name !== 'character-style' || !control.checked || page !== 'game' || gameTab !== 'closet' || !user) return;
  try {
    saveCharacterStyle(user.uid, control.value);
  } catch (error) {
    const saved = readCharacterStyle(user.uid);
    const previous = document.querySelector(`input[name="character-style"][value="${saved}"]`);
    if (previous) {
      previous.checked = true;
      previous.focus();
    }
    notify(error.message);
    return;
  }
  const character = document.querySelector('.game-hero-card .character-stage');
  if (character) character.outerHTML = avatarHTML(gameState().wallet, control.value);
});
const editorExit = new WeakSet();
document.addEventListener('keydown', event => {
  const editor = event.target;
  if (editor.id !== 'code-input' || event.isComposing) return;
  if (event.key === 'Escape') {
    editorExit.add(editor);
    return;
  }
  const leaving = editorExit.delete(editor);
  if (event.key === 'Tab' && !leaving && !event.shiftKey && !event.ctrlKey && !event.metaKey && !event.altKey) {
    event.preventDefault();
    editor.setRangeText('    ', editor.selectionStart, editor.selectionEnd, 'end');
    editor.dispatchEvent(new Event('input', {bubbles: true}));
  }
  if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
    event.preventDefault();
    run(false);
  }
});
{
  let profile = activeLocalProfile();
  let error;
  const player = new URLSearchParams(location.search).get('player');
  if (player === '1' || player === '2') {
    const url = new URL(location.href);
    url.searchParams.delete('player');
    history.replaceState(null, '', url.href);
    try { profile = selectTeamProfile(player); }
    catch (failure) { error = failure; }
  }
  startLocalStudent(profile);
  if (error) notify(error.message);
}
