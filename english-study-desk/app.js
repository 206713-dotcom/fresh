const icons = {
  book:'<path d="M12 7C9 4 5 4 2.5 5.5v13C6 17 9 17 12 20c3-3 6-3 9.5-1.5v-13C19 4 15 4 12 7v13"/>',
  edit:'<path d="m4 16-1 5 5-1L20 8l-4-4L4 16zm9-9 4 4M15 5l2-2a2 2 0 0 1 3 0l1 1a2 2 0 0 1 0 3l-2 2"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',
  chart:'<path d="M4 4v16h16M8 15v-3m5 3V8m5 7V5"/>',
  map:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6m-6 4h6m-6 4h4"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',
  type:'<path d="m3 19 6-14 6 14M5 15h8m3-3h5v7m0-4h-3a2 2 0 0 0 0 4h3"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>'
};
const icon = name => '<svg viewBox="0 0 24 24" aria-hidden="true">'+icons[name]+'</svg>';
const $ = selector => document.querySelector(selector);
document.querySelectorAll('[data-icon]').forEach(el => el.innerHTML = icon(el.dataset.icon));

const titles = {home:"Home",syllabus:"Exam guide",skills:"Skills",texts:"Set texts",lessons:"Lessons & study guides",practice:"Practice exercises",quotes:"Quote and line practice",mcq:"Multiple-choice practice",anthology:"Songs of Ourselves",poem:"Line by line",timed:"Writing practice",writing:"Writing help & samples",reference:"Essay reference",strategies:"Exam strategies",resources:"Resources & downloads",about:"About & contact",progress:"My progress",mistakes:"Mistakes to fix",videos:"Video lessons",video:"Video lesson"};
const key = "english-study-desk-v1";
let saved = {lessons:[],scores:{},large:false,activity:{},examYear:2027};
try { saved = {...saved,...JSON.parse(localStorage.getItem(key))}; } catch {}
saved.lessons = saved.lessons.filter(id => lessons.some(item => item[1] === id));
// The essay quiz has new questions, so its old best score no longer applies.
if (saved.quizVersion !== 2) {
  saved.scores = {reading:saved.scores.reading};
  saved.quizVersion = 2;
}
let storageFailed = false;
function persist() {
  try { localStorage.setItem(key,JSON.stringify(saved)); }
  catch { storageFailed = true; }
}
function count(event) {
  saved.activity[event] = (saved.activity[event] || 0) + 1;
  persist();
}
function updateTextSize() {
  document.documentElement.classList.toggle("big",saved.large);
  $("#type").setAttribute("aria-pressed",String(saved.large));
}
updateTextSize();
$("#type").onclick = () => { saved.large = !saved.large; persist(); updateTextSize(); };
function applyTheme() {
  const dark = saved.theme ? saved.theme === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  $("#theme").textContent = dark ? "Light" : "Dark";
  $("#theme").setAttribute("aria-label",dark ? "Switch to light theme" : "Switch to dark theme");
  $('meta[name="theme-color"]').content = dark ? "#0c1f15" : "#e4f5e7";
}
applyTheme();
$("#theme").onclick = () => {
  saved.theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  persist();
  applyTheme();
};
$(".progress-link").setAttribute("aria-label","My progress");

const cat = id => categories.find(item => item.id === id);
const lesson = id => lessons.find(item => item[1] === id);
const categoryCards = (base) => '<div class="cards">'+categories.map(c => {
  const total = base === 'practice' ? quizzes[c.id].length+' questions' : lessons.filter(l=>l[0]===c.id).length+' lessons';
  return '<a class="card" href="#'+base+'/'+c.id+'"><span class="tile '+c.color+'">'+icon(c.icon)+'</span><h3>'+c.title+'</h3><p>'+c.desc+'</p><small>'+total+'</small></a>';
}).join("")+'</div>';
$("#home-cards").outerHTML = skillsCards();

const panel = (title,body) => '<section class="panel"><h2>'+title+'</h2>'+body+'</section>';
const list = (items,tag="ul") => '<'+tag+'>'+items.map(item=>'<li>'+item+'</li>').join("")+'</'+tag+'>';
const link = (href,label) => '<a href="'+href+'">'+label+'</a>';
const download = (file,label) => '<a href="downloads/'+file+'" download>'+label+'</a>';

function syllabus() {
  const modern = saved.examYear >= 2028;
  const papers = modern ? [
    "<strong>Paper 1 · Poetry and Prose.</strong> 90 minutes, 50 marks, open text. Answer one poetry question and one prose essay.",
    "<strong>Paper 2 · Drama and Unseen.</strong> 120 minutes, 50 marks, open text. Choose a drama passage question or essay and an unseen poem or prose extract.",
    "<strong>Component 3 · Coursework.</strong> The alternative to Paper 2. Submit one essay comparing complete texts and one comparing poems."
  ] : [
    "<strong>Paper 1 · Poetry and Prose.</strong> 90 minutes, 50 marks, closed text. Answer one poetry and one prose question.",
    "<strong>Paper 2 · Drama.</strong> 90 minutes, 50 marks, closed text. This route has two drama questions on two texts.",
    "<strong>Paper 3 · Drama (Open Text).</strong> 45 minutes, 25 marks. Your school may pair it with Paper 4 Unseen (75 minutes, 25 marks) or Component 5 Coursework."
  ];
  const pdf = official.pdfs[modern ? 2 : saved.examYear === 2026 ? 0 : 1];
  return panel("Your exam route",examYearPicker()+'<p>Everyone takes Paper 1. Confirm your other components and permitted materials with your school.</p>'+list(papers))+
    panel("Plan your time",'<p>On the 90-minute Paper 1, a practice split is about 45 minutes per response, including reading, planning and checking. Use the opening minutes to identify the question’s focus and pick evidence.</p><p>Avoid retelling the plot. For example, instead of stopping at “Elizabeth reads Darcy’s letter”, explain how the letter gives him space to challenge the reader’s earlier impression.</p>')+
    panel("Official Cambridge materials",list([link(cambridge+"Images/"+pdf[1],pdf[0]+" (PDF)"),link(official.lit,"Syllabus updates and permitted materials"),link(official.lit+"past-papers/","Past papers, specimen papers and mark schemes")]));
}

function lessonView(id) {
  const [category,lessonId,title,explanation,example,prompt,answer] = lesson(id);
  const complete = saved.lessons.includes(lessonId);
  const steps = lessonTeaching[lessonId];
  const teaching = steps ? '<h3>How to apply it</h3><ol>' + steps.map(step=>'<li><p>'+step+'</p></li>').join("") + '</ol>' : '';
  return panel("Learn the skill",'<p>'+explanation+'</p>'+teaching+'<h3>Worked example</h3><div class="example lesson-worked">'+example+'</div><h3>Try it</h3><p>'+prompt+'</p><details><summary>Reveal a sample response</summary><p>'+answer+'</p></details><p id="lesson-status" aria-live="polite">'+(complete?"Completed":"")+'</p><div class="actions"><button id="complete" class="primary" type="button" '+(complete?"disabled":"")+'>Mark complete</button><a class="secondary" href="#practice/'+category+'">Practise '+cat(category).title.toLowerCase()+'</a></div>')+lessonExtrasHtml(lessonId);
}

// Long pages get a row of jump links to their sections.
function addPageJumps() {
  const page = $("#page");
  const heads = [...page.querySelectorAll(":scope > .panel > h2, :scope > section > h2, :scope > .panel > header > h2")].filter(h=>h.textContent.trim());
  if (heads.length < 4) return;
  const links = heads.map((h,i)=>{
    h.id ||= "part-"+i+"-"+h.textContent.trim().toLowerCase().replace(/[^a-z0-9]+/g,"-").slice(0,40);
    return '<a href="#'+location.hash.slice(1)+'" data-jump="'+h.id+'">'+h.textContent.trim()+'</a>';
  }).join("");
  page.querySelector(".lk-band").insertAdjacentHTML("afterend",'<nav class="page-jumps" aria-label="On this page"><span>On this page</span>'+links+'</nav>');
  page.querySelector(".page-jumps").addEventListener("click",event=>{
    const jump = event.target.closest("[data-jump]");
    if (!jump) return;
    event.preventDefault();
    const target = document.getElementById(jump.dataset.jump);
    target.setAttribute("tabindex","-1");
    target.scrollIntoView({behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block:"start"});
    target.focus({preventScroll:true});
  });
}

// Richer teaching for a lesson (lesson-extras.js): key terms, a weak and a strong answer, common mistakes, a check and set poems.
function lessonExtrasHtml(id) {
  const x = typeof lessonExtras === "object" ? lessonExtras[id] : null;
  if (!x) return "";
  const m = x.model;
  return (x.terms?.length ? panel("Key terms",'<dl class="lesson-terms">'+x.terms.map(([term,meaning])=>'<div><dt>'+term+'</dt><dd>'+meaning+'</dd></div>').join("")+'</dl>') : "")+
    (m ? panel("Weak answer, strong answer",'<figure class="lesson-extract"><blockquote>'+m.extract.split("\n").join("<br>")+'</blockquote><figcaption>'+m.source+'</figcaption></figure><p class="lesson-question"><b>Question:</b> '+m.question+'</p>'+
      '<div class="lesson-compare"><div class="lesson-weak"><h3>Weak</h3><p>'+m.weak+'</p></div><div class="lesson-strong"><h3>Strong</h3><p>'+m.strong+'</p></div></div><h3>Why the strong one scores higher</h3>'+list(m.why)) : "")+
    (x.mistakes?.length ? '<section class="panel lesson-mistakes"><h2>Watch out: common mistakes</h2>'+list(x.mistakes)+'</section>' : "")+
    (x.check?.length ? '<section class="panel lesson-check" aria-live="polite"><h2>Check your understanding</h2><div class="lesson-check-body"></div></section>' : "")+
    (x.poems?.length ? panel("Use it on a set poem",'<ul class="lesson-poems">'+x.poems.map(p=>'<li>'+link("#poem/"+p.key,p.label)+'</li>').join("")+'</ul>') : "");
}

function wireLessonCheck(id) {
  const items = typeof lessonExtras === "object" ? lessonExtras[id]?.check : null;
  const host = document.querySelector(".lesson-check-body");
  if (!items || !host) return;
  let at = 0, right = 0;
  const show = () => {
    if (at >= items.length) {
      host.innerHTML = '<p class="lesson-check-score">'+right+' / '+items.length+'</p><p>'+(right===items.length?"All correct.":"Reread the steps and key terms for the ones you missed.")+'</p><button type="button" class="secondary" data-check="again">Try again</button>';
      return;
    }
    const item = items[at];
    host.innerHTML = '<p class="lesson-check-meta">Question '+(at+1)+' of '+items.length+'</p><fieldset><legend>'+item.q+'</legend>'+item.options.map((o,i)=>'<button type="button" class="lesson-check-option" data-option="'+i+'">'+o+'</button>').join("")+'</fieldset><p class="lesson-check-why" hidden></p>';
  };
  host.onclick = event => {
    const button = event.target.closest("button");
    if (!button) return;
    if (button.dataset.check === "again") { at = 0; right = 0; return show(); }
    if (button.dataset.check === "next") { at++; return show(); }
    const item = items[at];
    const pick = Number(button.dataset.option);
    if (pick === item.answer) right++;
    const les = lesson(id);
    if (window.LitMistakes) LitMistakes.record({src:"lesson/"+id, where:"Lesson · "+(les ? les[2] : id), href:"#lesson/"+id, q:item.q, options:item.options, answer:item.answer, chosen:pick, why:item.why});
    host.querySelectorAll(".lesson-check-option").forEach((option,i)=>{
      option.disabled = true;
      if (i === item.answer) option.dataset.result = "correct";
      else if (i === pick) option.dataset.result = "incorrect";
    });
    const why = host.querySelector(".lesson-check-why");
    why.hidden = false;
    why.innerHTML = '<b>'+(pick===item.answer?"Correct.":"Not quite.")+'</b> '+item.why;
    why.insertAdjacentHTML("afterend",'<button type="button" class="primary" data-check="next">'+(at+1<items.length?"Next question":"See your score")+'</button>');
  };
  show();
}

function lessonList(category) {
  if (!category) return categoryCards("lessons");
  return '<ol class="lesson-rows">'+lessons.filter(l=>l[0]===category).map((l,i)=>{
    const done = saved.lessons.includes(l[1]);
    return '<li><a href="#lesson/'+l[1]+'"'+(done?' data-done':'')+'><b aria-hidden="true">'+(i+1)+'</b><span><strong>'+l[2]+'</strong><small>'+l[3]+'</small></span><i>'+(done?"Done · review":"Start")+' <span aria-hidden="true">→</span></i></a></li>';
  }).join("")+'</ol>';
}
function practice(category) {
  if (!category) return panel("Quote and line practice",'<p>Write a short analysis of a single quote or line and mark it out of three.</p><a class="primary" href="#quotes">Practise a quote</a>')+panel("Writing practice",'<p>Practise a poetry or set-text response with a timer and word counter.</p><div class="actions"><a class="primary" href="#timed/poetry">Poetry skills</a><a class="secondary" href="#timed/texts">Set-text skills</a><a class="secondary" href="#timed/unseen">Unseen prose</a><a class="secondary" href="#anthology">Songs of Ourselves</a><a class="secondary" href="#mcq">Multiple-choice practice</a></div>')+categoryCards("practice")+panel("Exam-style practice",'<p>Start with a topic quiz, then apply the skill to an original timed prompt or a Cambridge paper from your exam series.</p>'+list([download("timed-practice.txt","Timed practice prompts by topic"),link("#resources","Official past papers and mark schemes")]));
  return quizForm(quizzes[category]);
}

function quizForm(questions) {
  return '<form id="quiz" class="panel">'+questions.map(([question,answers],i)=>'<fieldset'+(i ? ' hidden' : '')+'><legend>'+(i+1)+'. '+question+'</legend>'+answers.map((a,j)=>'<label class="choice"><input type="radio" name="q'+i+'" value="'+j+'"> '+a+'</label>').join("")+'<p class="feedback" id="feedback-'+i+'"></p></fieldset>').join("")+'<div class="actions"><button class="primary" type="submit" disabled>Check answers</button><button class="secondary" type="reset">Try again</button></div><p id="quiz-result" role="status"></p></form>';
}

function progress() {
  const recent = saved.recentPractice;
  const question = recent && timedTopics[recent.topic]?.questions[recent.question];
  const practicePanel = panel("Writing review",'<p id="next-improvement"></p>'+(question?'<p>'+link("#timed/"+recent.topic+"/"+recent.question,question.prompt)+'</p>': '<p>'+link("#timed","Try a writing question")+'</p>'));

  const revisions = Object.entries(saved.paragraphRevisions || {}).flatMap(([id, records]) => {
    const [topic, number] = id.split("/");
    const prompt = timedTopics[topic]?.questions[number]?.prompt;
    return prompt && records.length ? [link("#timed/" + id, prompt) + " · " + records.length + " saved"] : [];
  });
  const revisionPanel = revisions.length ? panel("Paragraph revisions",list(revisions)) : "";
  const course = LitCourse.progress();
  const recallScores = Object.entries(recallTopics).filter(([id])=>saved.scores["recall/"+id]!==undefined);
  const recallPanel = recallScores.length ? panel("Text and poetry recall scores",list(recallScores.map(([id,topic])=>
    link("#mcq/"+id,topic.title)+" · "+saved.scores["recall/"+id]+" / "+topic.questions.length))) : "";
  const mine = typeof poemProgress === "function" ? poemProgress() : {};
  const poems = Object.entries(anthologySets).filter(([id,set])=>set.years.includes(saved.examYear) && (id==="volume-1" || Object.keys(mine).some(key=>key.startsWith(id+"/")))).flatMap(([id,set])=>set.poems.map(([author,title],i)=>({key:id+"/"+i,author,title})));
  const studied = poems.filter(p=>mine[p.key]);
  const poemPanel = panel("Poems line by line",'<p>'+studied.length+' of '+poems.length+' poems in your anthology studied.</p><progress aria-label="Poems studied" max="'+poems.length+'" value="'+studied.length+'"></progress>'+
    (studied.length?list(studied.map(p=>link("#poem/"+p.key,p.title)+" · "+(mine[p.key].out?"best quiz "+mine[p.key].best+" / "+mine[p.key].out:"quiz not tried yet"))):'<p><a href="#anthology">Open the anthology to start</a>.</p>'));
  const quizzed = studied.filter(p=>mine[p.key].out);
  const average = quizzed.length ? Math.round(100*quizzed.reduce((sum,p)=>sum+mine[p.key].best/mine[p.key].out,0)/quizzed.length) : null;
  const stat = (value,label,href) => '<a class="review-stat" href="'+href+'"><b>'+value+'</b><span>'+label+'</span></a>';
  const toFix = window.LitMistakes ? LitMistakes.count() : 0;
  const stats = '<div class="review-stats">'+stat(toFix,toFix===1?"mistake to fix":"mistakes to fix","#mistakes")+stat(course.done+"/"+course.total,"lessons done","#course")+stat(studied.length+"/"+poems.length,"poems studied","#anthology")+
    stat(quizzed.length,"poem quizzes taken","#anthology")+stat(average===null?"–":average+"%","average best poem quiz","#anthology")+'</div>';
  const topicPanel = panel("Your topics",'<ul class="lit-topics">'+course.topics.map(t=>'<li><a href="#t/'+t.id+'"><b>'+t.name+'</b><span>'+t.done+' / '+t.total+'</span><i style="--w:'+Math.round(t.done/t.total*100)+'%"></i></a>'+
    (t.next?'<small>'+(t.done?"Next: ":"Start with: ")+link("#l/"+t.next.id,t.next.title)+'</small>':'<small>All done. '+link("#cards/"+t.id,"Go over its flashcards")+'</small>')+'</li>').join("")+'</ul>');
  const timedStarted = Object.keys(timedDrafts).reverse().flatMap(id=>{
    const [topic, number] = id.split("/"), q = timedTopics[topic]?.questions[number];
    return q ? [link("#timed/"+id,q.prompt)] : [];
  }).slice(0,8);
  const drafts = [...course.drafts.map(d=>link("#l/"+d.id,d.title)+" · "+d.words+(d.words===1?" word":" words")),...timedStarted];
  const draftPanel = drafts.length ? panel("Answers you have started",list(drafts)) : "";
  return stats+topicPanel+draftPanel+practicePanel+revisionPanel+recallPanel+poemPanel+
    panel("Best quiz scores",list(categories.map(c=>link("#practice/"+c.id,c.title)+" · "+(saved.scores[c.id]===undefined?"Awaiting first attempt":saved.scores[c.id]+" / "+quizzes[c.id].length)))+'<p>'+(storageFailed?"Browser storage is unavailable. Progress will last for this session.":"Progress and study activity are stored in this browser.")+'</p><p>Lessons opened: '+(saved.activity.lessonViews||0)+' · Quizzes submitted: '+(saved.activity.quizSubmissions||0)+'</p>');
}

function resources() {
  return panel("Official Cambridge materials",list([
    link(official.lit+"past-papers/","0475 past papers, mark schemes and specimen materials"),
    link(official.lit+"endorsed-resources/","0475 endorsed books and resources"),
    link("#syllabus","Syllabus PDFs by exam year")
  ])+'<p>Match the syllabus code, exam series and component on the paper and mark scheme before starting.</p>')+
  panel("Printable downloads",list([
    download("revision-notes.txt","Revision notes"),
    download("writing-templates.txt","Literature response templates"),
    download("revision-timetable.csv","Weekly revision timetable"),
    download("timed-practice.txt","Timed practice prompts")
  ]))+panel("Glossary",'<dl>'+glossary.map(([term,meaning])=>'<dt><strong>'+term+'</strong></dt><dd>'+meaning+'</dd>').join("")+'</dl>');
}

const descriptions = {
  syllabus:"Find the assessment route and official syllabus for Literature in English (0475) and your exam year.",
  lessons:"Study a skill, read a worked example and try it yourself.",
  timed:"Choose a poetry or set-text question and write a timed response. Check your exam-year syllabus for your set texts.",
  quotes:"Analyse one detail at a time and check your evidence, explanation and interpretation.",
  practice:"Answer topic questions and get feedback as soon as you submit.",
  reference:"Look up literary techniques, analytical vocabulary and structures for different essay tasks.",
  writing:"See how a task becomes a structured response, then use a template to draft your own.",
  strategies:"Make a revision plan and practise the decisions you will face under exam conditions.",
  resources:"Find official exam materials and print study resources for offline revision.",
  about:"English Study Desk is an independent revision site for students, teachers and families.",
  progress:"What you have done, topic by topic, and what to open next. Saved on this device.",
  mistakes:"Every multiple-choice question you got wrong, in the quizzes, lesson checks and poem quizzes. Get one right and it leaves the list."
};
const views = {
  syllabus,
  anthology:anthologyView,
  reference:writingReferenceView,
  mcq:mcqView,
  skills:skillsView,
  texts:textsView,
  lessons:lessonList,
  practice,
  quotes:quotePracticeView,
  timed:timedView,
  writing:() => models.map(([title,track,prompt,model,reason])=>panel(title,'<p><strong>'+track+'</strong></p><p>'+prompt+'</p><div class="example model">'+model+'</div><p>'+reason+'</p>')).join("")+panel("Writing templates",'<p>'+download("writing-templates.txt","Download literature response templates")+'</p>'),
  strategies:() => panel("Before the exam",list([
    "Confirm your syllabus code, exam year and route. For 0475, check which texts you will answer on and what you can bring into the room.",
    "Practise with one timed task at a time. Mark it with the corresponding Cambridge mark scheme, then rewrite the weakest paragraph.",
    "Space out review. Revisit a difficult skill later in the week and test yourself from memory."
  ],"ol"))+panel("During the exam",list([
    "Allocate time using the marks and instructions on your paper. Leave a short window at the end to check for omissions.",
    "For literature, use the question’s focus to shape your argument. Avoid plot retelling and explain how details support your reading.",
    "For poetry and prose, explain how a significant word, image or structural shift shapes meaning.",
    "For drama, consider what an audience sees or hears. Link dialogue and stagecraft to your interpretation.",
    "For unseen commentary, read twice if time allows. Identify a shift and select details that support your reading."
  ])+'<p>'+download("revision-timetable.csv","Download the revision timetable")+'</p>'),
  resources,
  progress,
  mistakes:() => '<div class="lit-mis-host"></div>',
  about:() => panel("About the study desk",'<p>English Study Desk was created as an independent, self-paced resource for Literature in English (0475). Cambridge International provides the official syllabus, specimen papers and mark schemes linked here.</p>')+panel("Share feedback",'<p>Prepare a feedback draft to share with a teacher or the person who gave you this site link.</p><p>Questions, ideas or a mistake to report? '+link("https://docs.google.com/forms/d/e/1FAIpQLSf57McBEJnYkM99qsrUHeWS54umPlMcRUQtXr7GAxyG388Tew/viewform","Send feedback with the Literature in English contact form")+'</p><p>'+link("https://www.youtube.com/@CambridgeInt","Cambridge International on YouTube")+'</p>')
};

function updateExamYear(event) {
  saved.examYear = Number(event.target.value);
  persist();
  render();
  $(/^#(?:syllabus|anthology|texts)/.test(location.hash) ? "#page .exam-year" : "#home-exam-year .exam-year").focus();
}

function render() {
  stopSetTextPlayer();
  clearInterval(timerInterval);
  const [raw, sub, detail] = location.hash.slice(1).split("/");
  if (typeof LitCourse === "object" && LitCourse.render(raw, sub, detail)) return;
  const route = raw === "lesson" && lesson(sub) ? "lesson" : Object.hasOwn(titles,raw) ? raw : "home";
  const currentLesson = route === "lesson" ? lesson(sub) : null;
  const category = ["practice","lessons"].includes(route) ? cat(sub) : null;
  const guide = route === "texts" && Object.hasOwn(setTextGuides, sub) ? setTextGuides[sub] : null;
  const poemEntry = route === "poem" ? poemEntryFor(sub, detail) : null;
  const videoTitle = route === "video" && typeof LitVideo === "object" ? LitVideo.titleFor(sub, Number(detail)) : null;
  if (route === "video" && !videoTitle) { location.replace("#videos"); return; }
  const title = currentLesson?.[2] || category?.title || guide?.title || poemEntry?.poem[1] || videoTitle || titles[route];
  document.title = route==="home" ? "Literature Desk · IGCSE Literature in English (0475) | Fresh" : title+" | Literature Desk";
  document.querySelectorAll(".nav nav a").forEach(a=>{
    if (a.hash==="#"+(route==="lesson"?"lessons":route==="video"?"videos":["timed","quotes"].includes(route)?"practice":route)) a.setAttribute("aria-current","page");
    else a.removeAttribute("aria-current");
  });
  document.body.dataset.litRoute = route;
  $("#home").hidden = route !== "home";
  $("#page").hidden = route === "home";
  const course = LitCourse.progress();
  $("#home-progress").textContent = course.done ? course.done+" of "+course.total+" lessons done." : "Your lesson and quiz progress will appear here.";
  const lastPoem = typeof poemProgress === "function" ? Object.entries(poemProgress()).filter(([,mine])=>mine.seen).sort((a,b)=>b[1].seen-a[1].seen)[0] : null;
  const lastEntry = lastPoem && anthologySets[lastPoem[0].split("/")[0]]?.poems[lastPoem[0].split("/")[1]];
  const resume = $("#lit-resume");
  if (resume) { // the last lesson or line-by-line poem, whichever was opened later
    const last = lastEntry && !(course.last?.at > lastPoem[1].seen) ? {href:"#poem/"+lastPoem[0],name:lastEntry[1]+" · "+lastEntry[0]}
      : course.last ? {href:"#l/"+course.last.id,name:course.last.title+(course.last.poet ? " · "+course.last.poet : "")} : null;
    resume.hidden = !last;
    if (last) { resume.href = last.href; resume.querySelector("b").textContent = last.name; }
  }
  $("#home-exam-year").innerHTML = examYearPicker();
  $("#home-exam-year .exam-year").onchange = updateExamYear;
  updateResume();
  if (route === "home") return;
  const trail = currentLesson
    ? " / "+link("#lessons","Lessons")+" / "+link("#lessons/"+currentLesson[0],cat(currentLesson[0]).title)
    : category || guide ? " / "+link("#"+route,titles[route])
    : route === "poem" ? " / "+link("#anthology",titles.anthology)
    : route === "video" ? " / "+link("#videos",titles.videos)+" / "+link("#texts/"+sub,setTextGuides[sub].title) : "";
  if (currentLesson) count("lessonViews");
  $("#page").innerHTML = LitLook.band('<div class="crumb" aria-label="Breadcrumb">'+link("#home","Home")+trail+' / '+title+'</div><h1 class="page-title" tabindex="-1">'+title+'</h1>'+(guide || ["poem","video","videos"].includes(route) || !descriptions[route] ? '' : '<p class="intro">'+descriptions[route]+'</p>'),
    {plate:poemEntry ? LitLook.lessonPlate({"volume-1":"v1-","volume-2-part-3":"v2-","volume-3":"v3-"}[sub]+Number(detail)) : ""})+
    (currentLesson ? lessonView(sub) : route === "poem" ? poemLinesView(sub, detail) : route === "videos" ? LitVideo.hub(sub) : route === "video" ? LitVideo.lessonView(sub, Number(detail)) : views[route](["skills","texts","mcq"].includes(route) ? sub : category?.id));
  if (currentLesson) wireLessonCheck(sub);
  if (currentLesson) $("#complete").onclick = () => {
    saved.lessons.push(sub);
    persist();
    $("#complete").disabled = true;
    $("#lesson-status").textContent = storageFailed ? "Completed for this session" : "Completed";
  };
  if (route==="practice" && category) wireQuiz(category.id);
  if (route==="mcq" && sub==="bank") wireLiteratureBank(detail);
  if (route==="mcq" && Object.hasOwn(recallTopics,sub)) wireQuiz("recall/"+sub,recallTopics[sub].questions);
  if (route==="quotes") wireQuotePractice();
  if (route==="timed") wireTimed(detail === undefined ? sub : sub+"/"+detail);
  if (route==="anthology") wireAnthology();
  if (route==="poem") wirePoemLines(sub, detail);
  if (route==="video") LitVideo.wireLesson(sub, Number(detail));
  if ((route==="texts" && sub) || route==="reference") addPageJumps();
  if (route==="reference") wireWritingReference();
  if (guide) {
    wireSetTextPlayer(sub);
    wireSetTextCoverage(sub);
  }
  if (route==="syllabus" || route==="anthology" || route==="texts") $("#page .exam-year").onchange = updateExamYear;
  if (route==="mistakes" && window.LitMistakes) LitMistakes.wire($("#page"));
  if (route==="progress") $("#next-improvement").textContent = saved.improvement || "Save an improvement after reviewing a response.";
}
async function wireQuiz(category,questions = quizzes[category]) {
  const form = $("#quiz");
  const {mountQuizPages} = await import("../subjects/english/quiz-pages.mjs");
  if (!form.isConnected) return;
  mountQuizPages(form, [...form.querySelectorAll("fieldset")]);
  form.onsubmit = event => {
    event.preventDefault();
    const answers = new FormData(form);
    let score = 0;
    questions.forEach(([,options,correct,explanation],i)=>{
      const answer = answers.get("q"+i);
      const right = answer !== null && Number(answer) === correct;
      score += Number(right);
      if (answer !== null && window.LitMistakes) {
        const recall = category.startsWith("recall/"), topic = recall ? recallTopics[category.slice(7)] : null, cat = recall ? null : categories.find(c => c.id === category);
        LitMistakes.record({src:category, where:(recall ? topic && topic.title : cat && cat.title)+" quiz", href:recall ? "#mcq/"+category.slice(7) : "#practice/"+category, q:questions[i][0], options:questions[i][1], answer:correct, chosen:Number(answer), why:explanation});
      }
      const response = $("#feedback-"+i);
      response.dataset.result = right ? "correct" : "incorrect";
      response.textContent = (right ? "Correct. " : "Incorrect. Correct answer: "+options[correct]+" ") + explanation;
      response.parentNode.querySelectorAll(".choice").forEach((label,j)=>{ if (j === correct) label.dataset.result = "right"; else if (answer !== null && j === Number(answer)) label.dataset.result = "wrong"; else delete label.dataset.result; });
    });
    saved.scores[category] = Math.max(saved.scores[category] || 0,score);
    count("quizSubmissions");
    $("#quiz-result").textContent = "You scored "+score+" out of "+questions.length+". "+(storageFailed?"Score saved for this session.":"Your best score is saved.");
  };
  // a new answer to a marked question takes its marks away until it is checked again
  form.onchange = event => event.target.closest("fieldset")?.querySelectorAll(".choice").forEach(label => delete label.dataset.result);
  form.onreset = () => {
    form.querySelectorAll(".choice").forEach(label => delete label.dataset.result);
    form.querySelectorAll(".feedback").forEach(el=>{
      el.textContent="";
      delete el.dataset.result;
    });
    $("#quiz-result").textContent = "";
  };
}
const search = $("#search");
const dialog = $("#search-dialog");
const index = [
  ...Object.entries(titles).filter(([id])=>id!=="poem").map(([id,title])=>[id,title,descriptions[id]||""]),
  ...Object.keys(textLibrary).map(id=>["texts/"+id,timedTopics[id].title,textLibrary[id].author+" plot characters themes chapters scenes analysis video"]),
  ...Object.entries(anthologySets).flatMap(([id,set])=>set.poems.map(([author,title],i)=>["poem/"+id+"/"+i,title+" · line by line",author+" Songs of Ourselves "+set.title+" poem notes analysis"])),
  ["mcq/bank","Literature question bank","Multiple-choice poetry prose drama unseen"],
  ...Object.entries(recallTopics).map(([id,topic])=>["mcq/"+id,topic.title+" quiz","MCQ recall multiple choice"]),
  ["timed/poetry","Poetry skills writing practice","Unseen poetry imagery sound structure timer word counter"],
  ["timed/texts","Set-text writing practice","Hullabaloo in the Guava Orchard A Midsummer Night’s Dream"],
  ["syllabus/0475","0475 literature papers","paper 1 poetry prose paper 2 drama unseen coursework"],
  ...(typeof LitCourse === "object" ? [["course","Course: every topic and lesson","lessons poetry prose drama unseen essays"],["cards","Flashcards","cards recall spaced review"],...LitCourse.ALL.map(l=>["l/"+l.id,l.code+" "+l.title,(l.poet||"")+" "+LitCourse.T[l.topic].name+" lesson film notes exam question"])] : lessons.map(([id,slug,title,desc])=>["lesson/"+slug,title,id+" "+desc])),
  ...categories.map(c=>["practice/"+c.id,c.title+" quiz",c.desc]),
  ...glossary.map(([term,meaning])=>["resources",term+" · Glossary",meaning])
];
function suggestions() {
  const words = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const results = words.length ? index.filter(x=>words.every(w=>x.join(" ").toLowerCase().includes(w))).slice(0,8) : index.slice(1,6);
  $("#suggestions").innerHTML = results.length ? results.map(([id,title])=>link("#"+id,title)).join("") : "<p>No matching study resources.</p>";
}
$("#search-open").onclick = () => { search.value=""; suggestions(); dialog.showModal(); search.focus(); };
$("#search-close").onclick = () => dialog.close();
search.oninput = suggestions;
dialog.addEventListener("click",event=>{ if(event.target.closest("#suggestions a")) dialog.close(); });
dialog.addEventListener("keydown",event=>{
  const links = [...$("#suggestions").querySelectorAll("a")];
  const active = links.indexOf(document.activeElement);
  if (event.key==="ArrowDown" && links.length) { event.preventDefault(); links[(active+1)%links.length].focus(); }
  if (event.key==="ArrowUp" && active>=0) { event.preventDefault(); (links[active-1]||search).focus(); }
  if (event.key==="Enter" && document.activeElement===search && links.length) { event.preventDefault(); links[0].click(); }
});
window.addEventListener("hashchange",()=>{
  if (location.hash === "#main") return;
  render();
  window.scrollTo(0,0);
  ($("#page").hidden ? $("#main") : $(".page-title"))?.focus({preventScroll:true});
});
literatureSectionBank.then(render, render);
