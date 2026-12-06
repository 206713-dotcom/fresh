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
    return `<p class="set-text-byline">${book.author} · ${book.type} · ${textEligibility(book)}</p>`+
      setTextGuideView(id)+
      panel("Key moments",book.moments.map(([title,analysis])=>"<h3>"+title+"</h3><p>"+analysis+"</p>").join(""))+
      panel("Practice questions",list(topic.questions.slice(0,topic.taskCount).map((q,index)=>link("#timed/"+id+"/"+index,q.prompt))));
  }
  return '<div class="cards text-library">'+Object.entries(textLibrary).map(([key,book])=>
    '<a class="card" href="#texts/'+key+'"><span class="tile blue">'+icon("book")+'</span><h3>'+timedTopics[key].title+'</h3><p>'+book.author+' · '+book.type+'<br>'+setTextGuides[key].entries.length+(book.type === "Prose" ? ' chapters' : ' scenes')+' · illustrated video guide</p>'+textEligibility(book)+'</a>'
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
