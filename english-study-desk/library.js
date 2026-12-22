const textLibrary = {
  hullabaloo:{
    author:"Kiran Desai", type:"Prose", years:[2026,2027,2028],
    moments:[
      ["Sampath moves to the tree","The orchard offers physical space and distance from town. Contrast the freedom of the move with the growing presence of visitors. The same setting changes meaning as more people claim a stake in it."],
      ["The monkeys become a public problem","Compare how different groups react to the monkeys. Desai’s shifting attention makes a problem at the orchard expose competing priorities across Shahkot."]
    ]
  },
  midsummer:{
    author:"William Shakespeare", type:"Drama", years:[2026,2027],
    moments:[
      ["Puck mistakes Lysander for Demetrius","The audience can recognise the error as it happens. Describe how the gap between intention and action shapes the comedy of the next scene."],
      ["The mechanicals perform Pyramus and Thisbe","Consider their explanations of props and staging alongside the court’s interruptions. Shakespeare lets two audiences experience the same performance at once."]
    ]
  }
};

const skillPaths = [
  {id:"poetry",title:"Poetry",icon:"book",color:"blue",desc:"Trace imagery, sound and changes in tone.",lessons:["poetry-sound","poetry-structure"],practice:"poetry"},
  {id:"prose",title:"Prose",icon:"eye",color:"purple",desc:"Follow perspective, character and setting.",lessons:["prose-perspective","prose-setting"],practice:"hullabaloo"},
  {id:"drama",title:"Drama",icon:"type",color:"green",desc:"Read dialogue as something an audience hears and sees.",lessons:["stagecraft","dramatic-irony"],practice:"midsummer"},
  {id:"unseen",title:"Unseen",icon:"map",color:"amber",desc:"Build a reading of a passage you have just met.",lessons:["inference","unseen-shifts"],practice:"unseen"}
];

function skillsCards() {
  return '<div class="cards">'+skillPaths.map(path=>
    '<a class="card" href="#skills/'+path.id+'"><span class="tile '+path.color+'">'+icon(path.icon)+'</span><h3>'+path.title+'</h3><p>'+path.desc+'</p></a>'
  ).join("")+'</div>';
}

function skillCard(path) {
  const lessons = path.lessons.map(id=>link("#lesson/"+id,lesson(id)[2]));
  return `<section class="skill-path skill-${path.color}">
    <header><span class="tile ${path.color}" aria-hidden="true">${icon(path.icon)}</span><h2>${path.title}</h2></header>
    <p>${path.desc}</p>
    ${list(lessons)}
    <div class="actions">
      <a class="primary" href="#timed/${path.practice}">Practise ${path.title.toLowerCase()}</a>
      ${Object.hasOwn(timedTopics,"bank-"+path.id) ? link("#timed/bank-"+path.id,"Essay bank") : ""}
    </div>
  </section>`;
}

function skillsView(id) {
  const path = /^\d$/.test(id) ? skillPaths[Number(id)] : skillPaths.find(item=>item.id===id);
  if (path) return '<p>'+link("#skills","All skills")+'</p>'+skillCard(path);
  return '<div class="skill-paths">'+skillPaths.map(skillCard).join("")+'</div>'+
    panel("Essay technique",'<p>Build and support an argument across a response.</p>'+list(["literary-essay","essay-structure"].map(id=>link("#lesson/"+id,lesson(id)[2])))+'<p>'+link("#lessons","Browse all lessons")+" · "+link("#reference","Essay reference")+'</p>');
}

function textsView(id) {
  if (Object.hasOwn(textLibrary,id)) {
    const book = textLibrary[id];
    const topic = timedTopics[id];
    return examYearPicker()+`<p class="set-text-byline">${book.author} · ${book.type} · ${textEligibility(book)}</p>`+
      setTextGuideView(id)+setTextCoverageView(id)+
      '<p><a href="../study-workspaces/?subject=literature#evidence">Collect evidence for an essay</a> · <a href="../study-workspaces/?subject=literature#relationships">Follow a theme or relationship</a></p>'+
      panel("Key moments",book.moments.map(([title,analysis])=>"<h3>"+title+"</h3><p>"+analysis+"</p>").join(""))+
      panel("Practice questions",list(topic.questions.slice(0,topic.taskCount).map((q,index)=>link("#timed/"+id+"/"+index,q.prompt))));
  }
  return examYearPicker()+'<div class="cards text-library">'+Object.entries(textLibrary).map(([key,book])=>
    '<a class="card lk-text" href="#texts/'+key+'"><span class="lk-text-art" aria-hidden="true">'+LitArt.scene({hullabaloo:"novel",midsummer:"play"}[key])+'</span><h3>'+timedTopics[key].title+'</h3><p>'+book.author+' · '+book.type+'<br>'+setTextGuides[key].entries.length+(book.type === "Prose" ? ' chapters' : ' scenes')+' · illustrated video guide</p>'+textEligibility(book)+'</a>'
  ).join("")+'</div>';
}

function textEligibility(book) {
  const year = saved.examYear;
  const listed = book.years.includes(year);
  return '<small>'+(listed ? "Listed for "+year : "Study resource · check the "+year+" set-text list")+'</small>';
}

function examYearPicker() {
  return '<label class="exam-choice">Exam year <select class="exam-year">'+[2026,2027,2028,2029,2030].map(year=>
    '<option value="'+year+'"'+(year===saved.examYear?" selected":"")+'>'+year+'</option>'
  ).join("")+'</select></label>';
}

function updateResume() {
  const entry = Object.keys(timedDrafts).reverse().find(key=>{
    const [topic,question] = key.split("/");
    return Object.hasOwn(timedTopics,topic) && timedTopics[topic].questions[question];
  });
  const resume = $("#resume-study");
  const [topic,question] = entry ? entry.split("/") : ["poetry","0"];
  resume.href = "#timed/"+topic+"/"+question;
  resume.textContent = entry ? "Resume draft" : "Try a poetry question";
  if (entry) $("#home-progress").textContent = timedTopics[topic].questions[question].prompt;
}

function setTextCoverageView(id) {
  const guide = setTextGuides[id];
  const essayLinks = timedTopics[id].questions.slice(0,timedTopics[id].taskCount)
    .map((item,index) => link("#timed/" + id + "/" + index, item.scope || item.skill));
  return panel("Study coverage for " + saved.examYear, `
    <p>${textEligibility(textLibrary[id])} · ${guide.entries.length} ${guide.unit.toLowerCase()}s with notes, recall, extract practice and an essay prompt.</p>
    <label for="coverage-unit">Choose a ${guide.unit.toLowerCase()}</label>
    <select id="coverage-unit">${guide.entries.map((entry,index) =>
      `<option value="${index}">${setTextLabel(guide,entry)} · ${entry[1]}</option>`).join("")}</select>
    <div id="coverage-content"></div>
    ${id === "hullabaloo" ? '<p>'+link("#timed/bank-hullabaloo","Open all 400 Hullabaloo chapter questions")+" · "+link("#quotes","Practise quotations")+'</p>' : ""}
    <h3>Whole-text essays</h3>${list(essayLinks)}
    <p>${link("#mcq/"+id,"Take the whole-text recall quiz")}</p>`);
}

function wireSetTextCoverage(id) {
  const guide = setTextGuides[id];
  const select = $("#coverage-unit");
  const host = $("#coverage-content");
  function show() {
    const [unit, title,,, summary, phrase, analysis] = guide.entries[select.value];
    const label = setTextLabel(guide, [unit]);
    const essay = guide.unit === "Scene"
      ? "How does Shakespeare make the change in relationships or expectations in " + label + " striking on stage?"
      : "How does Desai make the central event of Chapter " + unit + " change your view of a character or of the town?";
    const key = id + "/" + unit;
    const studyRoute = id === "hullabaloo" ? hullabalooStudyRoutes.find(([first,last]) => Number(unit) >= first && Number(unit) <= last) : null;
    const chapterNotes = studyRoute
      ? '<h4>'+studyRoute[2]+'</h4><p>'+studyRoute[3]+'</p><p>'+link("#timed/bank-hullabaloo/"+((Number(unit)-1)*hullabalooAngles.length),"Practise this chapter")+'</p>'
      : '<h4>From reading to performance</h4><p>Locate the speakers on stage and track who knows what at the start and the end of the scene. Read one exchange twice, changing the pause or movement. Explain which delivery the wording supports and what the audience learns from it.</p>';
    host.innerHTML = `<h3>${title}</h3>
      <details><summary>Read the notes and study method</summary><p>${summary}</p>${chapterNotes}<h4>Evidence to examine</h4><p>${analysis}</p></details>
      <details><summary>Try a recall question</summary><p>What changes in this ${guide.unit.toLowerCase()}, and what causes it?</p>
        <details><summary>Check against the summary</summary><p>${summary}</p></details></details>
      <details><summary>Practise extract analysis</summary><p>Open this ${guide.unit.toLowerCase()} in your copy of the text.</p>
        ${phrase ? `<blockquote>${phrase}</blockquote>` : ""}<p>${analysis}</p>
        <label>Write a short analysis<textarea rows="3" maxlength="4000" data-coverage-draft="extract"></textarea></label></details>
      <details><summary>Plan an essay on this part of the text</summary><p>${essay}</p>
        <p>Choose two details from this part and one connection to elsewhere in the text.</p>
        <label>Plan your response<textarea rows="4" maxlength="4000" data-coverage-draft="essay"></textarea></label>
        <details class="fresh-source-tools"><summary>Collect evidence for this essay</summary><div data-coverage-evidence></div></details></details>`;
    for (const field of host.querySelectorAll("[data-coverage-draft]")) {
      const draftKey = key + "/" + field.dataset.coverageDraft;
      field.value = saved.coverageDrafts?.[draftKey] || "";
      field.oninput = () => {
        saved.coverageDrafts ??= {};
        if (field.value.trim()) saved.coverageDrafts[draftKey] = field.value;
        else delete saved.coverageDrafts[draftKey];
        persist();
      };
    }
    const holder = host.querySelector('[data-coverage-evidence]');
    if (!holder) return;
    holder.parentElement.addEventListener('toggle', async () => {
      if (!holder.parentElement.open || holder.childElementCount) return;
      try {
        const { evidenceDesk } = await import('../study-workspaces/evidence.mjs');
        if (!holder.isConnected || holder.childElementCount) return;
        evidenceDesk({
          subject:'literature', id:'text-'+id+'-'+unit,
          sources:[{id:'A',title:title+' · original study notes',text:summary+'\n\n'+analysis}],
          mount:holder, existingDraft:host.querySelector('[data-coverage-draft="essay"]')
        });
      } catch { holder.textContent = 'Evidence tools could not load. Your essay plan remains available.'; }
    });
  }
  select.onchange = show;
  show();
}
