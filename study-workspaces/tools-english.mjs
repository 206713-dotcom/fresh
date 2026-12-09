import { el, label, link, button, select, textarea, input, table, details, status } from './dom.mjs';
import { get, write, key } from './storage.mjs';
import { evidenceDesk } from './evidence.mjs?v=numbered-lines';
import { language } from './content-english.mjs';
import { read as languageRead } from '../subjects/english/storage.mjs';

const library=language.groups.flatMap(group=>group.sources||[]).filter((source,i,all)=>all.findIndex(item=>item.title===source.title)===i);
function sourceLibrary({mount}) {
  const genre=select([['all','All genres'],...new Set(library.map(item=>item.genre))].map(item=>Array.isArray(item)?item:[item,item]));
  const level=select([['all','All levels'],['Core','Core'],['Stretch','Stretch']]);
  const length=select([['all','Any length'],['short','Under 200 words'],['long','200 words or more']]);
  const focus=select([['Inference','Inference'],['Writer’s effect','Writer’s effect'],['Evidence','Evidence selection']]);
  const choose=select([]);
  const controls=el('div',undefined,'sw-controls');
  const output=el('div');
  controls.append(label('Genre',genre),label('Level',level),label('Length',length),label('Skill',focus),label('Passage',choose));
  function render() {
    output.replaceChildren();
    const item=library[Number(choose.value)];
    if (!item || !choose.options.length) {output.append(el('p','No passage matches those filters.'));return;}
    const prompts={Inference:'Explain what a reader can infer. Support your reading with a precise detail.',
      'Writer’s effect':'Choose one phrase and explain its effect in this passage.',Evidence:'Select two pieces of evidence that support the same conclusion and explain why they are useful.'};
    evidenceDesk({subject:'language',id:'library-'+choose.value,sources:[item],prompt:prompts[focus.value],mode:'sentence',mount:output});
  }
  function filter() {
    choose.replaceChildren();
    library.forEach((item,index)=>{
      const short=item.text.split(/\s+/).length<200;
      if ((genre.value==='all'||genre.value===item.genre)&&(level.value==='all'||level.value===item.difficulty)&&
        (length.value==='all'||(length.value==='short')===short)) choose.add(new Option(item.title,index));
    });
    render();
  }
  [genre,level,length].forEach(field=>field.addEventListener('change',filter));
  [choose,focus].forEach(field=>field.addEventListener('change',render));filter();
  mount.append(controls,output);
}
function register({mount}) {
  const prompts={
    Speech:'Address the school council aloud. Open with a clear request, signpost your reasons, and close with a concrete decision.',
    Letter:'Write to the headteacher. State your reason for writing, support it with a practical example, and close formally.',
    Article:'Write for a student newsletter. Give readers a reason to keep reading and show how the change affects them.',
    Report:'Write for the activities coordinator. Separate findings from recommendations and keep each claim tied to evidence.'
  };
  const picker=select(Object.keys(prompts).map(name=>[name,name]));
  const task=el('div');
  function render() {
    task.replaceChildren();
    evidenceDesk({subject:'language',id:'register-'+picker.value.toLowerCase(),sources:[],
      prompt:prompts[picker.value]+' Adapt the request about club times and the late bus.',mount:task});
  }
  picker.addEventListener('change',render);render();
  mount.append(label('Writing format',picker),task);
}
function notebook({mount}) {
  let records=[];
  try{records=JSON.parse(languageRead('mistakes')||'[]');}catch{}
  if (!Array.isArray(records)) records=[];
  const recent=records.filter(item=>!item.resolved).slice(-6).reverse();
  if (!recent.length){mount.append(el('p','Save a mistake in the English Language Notebook to get a link back here.'),link('Open Mistake Notebook','../subjects/english-language.html#notebook'));return;}
  const list=el('ul');
  for(const item of recent){
    const row=el('li');
    const follow=String(item.skill||'').startsWith('R')?'Read the source again and replace a general claim with evidence tied to a precise line.':
      'Rewrite a sentence to make its subject, main verb and intended effect clear.';
    row.append(el('p',follow),link('Return to the original draft',item.task?'../subjects/english-language.html?task='+encodeURIComponent(item.task)+'#practice':'../subjects/english-language.html#practice'));
    list.append(row);
  }
  mount.append(el('h4','Follow up a saved mistake'),list);
}
const familyLinks=[
  ['Summary','summary'],['Inference','desk'],['Writer’s effects','effects'],['Directed writing','directed'],['Narrative and description','composition']
];
function progress({mount}) {
  const list=el('ul');
  for (const [name,id] of familyLinks) {
    let found=0,reviewed=0;
    for(let index=0;index<localStorage.length;index++){
      const entry=localStorage.key(index);
      if (!entry?.startsWith('fresh-workspace:language:task:'+id)) continue;
      const data=get(entry,{});
      if (data.draft?.trim()) found++;
      if (data.reviewed) reviewed++;
    }
    const task=el('li');
    task.append(link(name,'#'+id),' · '+found+' drafts · '+reviewed+' reviewed');
    list.append(task);
  }
  mount.append(list);
  for(const [id,title] of [['reading','Paper 1 · Reading'],['writing','Paper 2 · Directed Writing and Composition']]){
    let attempt;
    try{attempt=JSON.parse(languageRead('paper-mock:'+id)||'null');}catch{}
    if (!attempt?.submittedAt) continue;
    const marks=Object.entries(attempt.marks||{});
    const results=el('ul');
    for(const [qid,mark] of marks) {
      const next=id==='reading'?(qid==='2'?'effects':qid==='3'?'summary':'desk'):(qid==='1'?'directed':'composition');
      const task=el('li');task.append('Question '+qid+' · '+(Number.isFinite(mark)?mark+' recorded marks':'Review your marks')+' · ',link('Practise this skill','#'+next));results.append(task);
    }
    mount.append(el('h4',title),results);
  }
  mount.append(link('Open full-paper attempts','../subjects/english-language.html#paper-mocks'));
}
const textRooms=[
  {id:'midsummer', title:'A Midsummer Night’s Dream', author:'William Shakespeare', years:['2026','2027'], style:'Drama',
    features:'Scene guides, illustrated readings and passage-to-whole-text practice'},
  {id:'hullabaloo', title:'Hullabaloo in the Guava Orchard', author:'Kiran Desai', years:['2026','2027','2028'],style:'Prose',
    features:'Chapter guides, narrated coverage and evidence practice'}
];
function coverage({mount}) {
  const year=select(['2026','2027','2028','2029','2030'].map(item=>[item,item]));
  year.value=String(get('english-study-desk-v1',{}).examYear||2027);
  const room=el('div',undefined,'sw-grid');
  function draw(){
    room.replaceChildren(...textRooms.map(book=>{
      const card=el('article',undefined,'sw-source');
      card.dataset.book=book.id;
      card.append(el('p',book.style,'sw-meta'),el('h4',book.title),el('p',book.author),
        el('p',book.years.includes(year.value)?'Listed by the Study Desk for '+year.value+'.':'Use as a study resource. Verify your set texts for '+year.value+'.'),
        el('p',book.features),link('Open the text guide','../english-study-desk/#texts/'+book.id));
      return card;
    }));
  }
  year.addEventListener('change',draw);draw();
  mount.append(label('Exam year',year),room,link('Check Cambridge’s official set-text list','https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-igcse-english-literature-0475/'));
}
const trails={
  'Puck and the lovers':[
    ['Act 2 Scene 2','Puck mistakes Lysander for Demetrius. His confident intervention increases the confusion.'],
    ['Act 3 Scene 2','The lovers’ relationships become unstable. The audience can see how magic makes certainty unreliable.'],
    ['Act 5 Scene 1','Puck addresses the audience directly and offers a way to interpret the confusion as a dream.']
  ],
  'Sampath and the orchard':[
    ['Sampath leaves Shahkot','Distance from the town gives him room to escape familiar expectations.'],
    ['Visitors arrive','The orchard becomes a public destination. Others reinterpret Sampath’s retreat as a role for him to perform.'],
    ['The monkeys draw attention','The conflict draws officials and townspeople back into the story, making public control more visible.']
  ]
};
function trail({mount}) {
  const picker=select(Object.keys(trails).map(name=>[name,name]));
  const output=el('div');
  function render() {
    output.replaceChildren(...trails[picker.value].map(([title,text],index)=>{
      const item=details(title,text);item.open=index===0;return item;
    }),link('Collect evidence for this theme','#evidence'));
  }
  picker.addEventListener('change',render);render();mount.append(label('Relationship or theme',picker),output);
}
function performance({mount}) {
  const lines=['If we shadows have offended,','Think but this, and all is mended,','That you have but slumber’d here','While these visions did appear.'];
  const version=select([['reassure','Reassuring delivery'],['doubt','Unsettling delivery']]);
  const line=select(lines.map((_,i)=>[i,'Line '+(i+1)]));
  const output=status();
  const show=()=>{
    const index=Number(line.value);
    const cue=version.value==='reassure'?['gentle apology','stress “mended”','slow down','soft ending']:['pause after “shadows”','quicken the pace','stress “slumber’d”','leave a pause'];
    output.textContent=lines[index]+' · Suggested direction: '+cue[index]+'.';
  };
  const rate=select([['0.75','Slower'],['1','Normal'],['1.25','Faster']]);
  const play=button('Read selected line aloud',()=>{
    if (!('speechSynthesis' in window)){output.textContent='This browser cannot read the line aloud. Try the directions with the displayed text.';return;}
    speechSynthesis.cancel();
    const utterance=new SpeechSynthesisUtterance(lines[Number(line.value)]);
    utterance.lang='en-GB';utterance.rate=Number(rate.value)*(version.value==='doubt'?0.93:1);
    speechSynthesis.speak(utterance);
  });
  const stop=button('Stop reading',()=>window.speechSynthesis?.cancel(),true);
  [version,line].forEach(field=>field.addEventListener('change',show));show();
  const controls=el('div',undefined,'sw-controls');
  controls.append(label('Delivery',version),label('Line',line),label('Playback speed',rate),play,stop);
  mount.append(controls,output,el('p','The spoken line uses your browser’s voice. The delivery cues are reading suggestions for you to try.'),
    link('Open the narrated scene guide','../english-study-desk/#texts/midsummer'));
}
function recall({mount}) {
  const answer=input();
  const output=status();
  const expected='think but this and all is mended';
  const normalise=value=>value.toLowerCase().replace(/[^a-z ]/g,'').trim().replace(/\s+/g,' ');
  mount.append(el('p','Complete Puck’s line after “If we shadows have offended”.'),label('Your quotation',answer),
    button('Check the wording',()=>{output.textContent=normalise(answer.value)===expected?'Correct. Puck offers to “mend” the offence by asking the audience to reconsider it.':'Compare with the original wording and try again.';}),
    output,details('Reveal the line and context','“Think but this, and all is mended,” — A Midsummer Night’s Dream, Act 5 Scene 1. Puck addresses the audience directly.'),
    link('More quotation practice','../english-study-desk/#quotes'));
}
export const englishTools={
  'language-library':sourceLibrary,register,'language-review':notebook,'language-progress':progress,
  'literature-coverage':coverage,'literature-trails':trail,'literature-performance':performance,'literature-recall':recall
};
