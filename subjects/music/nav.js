// Score Room navigation, laid out like Quilio's: five sections along the bar (Learn, Areas of study, Listen,
// Create, Exam), each with a hub page that maps everything in it, a trail on every page, and one search box.
const ICON={
 desk:'M3 5h18v14H3zM8 5v9M13 5v9M18 5v9M6.5 5v5M10.5 5v5M15.5 5v5',
 sims:'M4 12h3l2-6 4 12 2-6h5',
 glossary:'M5 4h11l3 3v13H5zM9 9h7M9 13h7M9 17h4',
 review:'M4 5h16v14H4zM8 9h8M8 13h5M15 15l2 2 3-4',
 ear:'M4 14v-3a8 8 0 0 1 16 0v3M4 14h3v6H4zM17 14h3v6h-3z',
 notation:'M8 18V5l10-2v13M8 18a3 3 0 1 1-3-3 3 3 0 0 1 3 3zM18 16a3 3 0 1 1-3-3 3 3 0 0 1 3 3z',
 forms:'M3 6h6v12H3zM10 6h4v12h-4zM15 6h6v12h-6z',
 timeline:'M3 12h18M6 8v8M12 6v12M18 9v6',
 world:'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
 rooms:'M4 20V9l8-5 8 5v11M9 20v-6h6v6',
 lab:'M4 18V8M8 18V5M12 18v-7M16 18V7M20 18v-4',
 gallery:'M8 3c2 3 2 6 0 9s-2 6 0 9M16 3c-2 3-2 6 0 9s2 6 0 9M8 12h8',
 compose:'M4 20l4-1 11-11-3-3L5 16zM14 6l3 3',
 perform:'M12 3v12M12 3c3 1 5 3 5 6M8 21h8M10 15a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
 score:'M6 3h9l4 4v14H6zM9 10h7M9 14h7M9 18h4',
 mock:'M5 4h14v16H5zM9 8h6M9 12h6M9 16h3',
 coach:'M12 3l2.5 5 5.5.8-4 3.9.9 5.5L12 15.6 7.1 18.2l.9-5.5-4-3.9L9.5 8z',
 practice:'M5 12l4 4 10-10',
 quiz:'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5V14M12 17h.01',
 technique:'M4 6h16M4 12h10M4 18h7M17 15l3 3-3 3'
};
const icon=k=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+(ICON[k]||ICON.score)+'"/></svg>';
// The Listening workshop's skills (aural.js, loaded only when opened, has the same list)
const AURAL_DRILLS=[['rhythm','Complete the rhythm','Fill in a missing beat from the note values you hear'],['melody','Missing notes','Put the notes you hear on the stave'],['differ','Spot the difference','Which printed bar is not what you hear?'],['cadence','Cadences in a phrase','Phrase endings inside real music'],['keys','Keys and modulation','Where does the second phrase go?'],['devices','Devices','Sequence, ostinato, pedal, imitation'],['metre','Time signatures','2/4, 3/4, 4/4 or 6/8 in a piece'],['tempo','Tempo and dynamics','What changes as the music goes on?'],['accomp','Accompaniments','Alberti bass, block or broken chords, oom-pah']];
const SECTIONS={
 learn:{name:'Learn',h:'Theory first, one chapter at a time.',lede:'Eight theory chapters in the order of the 0410 syllabus, the notation and forms you need to name, and a keyboard to try every idea on.',
  cards:[['desk','Theory desk','Keyboard, staff, chords in any key and the circle of fifths.','desk'],['notation','Notation guide','Note values, rests, time signatures, dynamics, articulation and repeats, drawn out.','notation'],['forms','Forms and structure','Binary to sonata form as pictures you can play.','forms'],['glossary','Glossary','Every key term, many with an example to hear.','glossary']]},
 areas:{name:'Areas of study',h:'Seven areas, one listening paper.',lede:'Paper 1 draws its eight extracts from all seven areas. Each area has its sound, its focus works and the words to describe them.',
  cards:[['timeline','Periods','Medieval to film music: what each period sounds like.','timeline'],['world','World traditions','Rāga, tāla, maqām, sizhu and clave, with recordings.','world'],['eras','Period rooms','Hear Baroque, Classical and Romantic performances.','rooms'],['ensembles','Ensemble studio','Solo and mute the parts of real ensembles.','lab']]},
 listen:{name:'Listen',h:'Train your ears for Paper 1.',lede:'Drills that play recorded instruments, simulations that show what you hear, and rooms with real performances.',
  cards:[['listening','Listening practice','Paper 1 with real recordings, limited hearings and a mark scheme.','ear'],['aural','Listening workshop','New music every time: complete the rhythm, fill in notes, spot the bar, name what you hear.','score'],['ear','Ear gym','Seven drills: intervals to texture, with explanations.','ear'],['sims','Simulations','The orchestra, sound waves, rhythm, texture, form and chords.','sims'],['instruments','Instrument gallery','Turn 3D instruments and hear their timbre.','gallery'],['lab','Listening lab','Staff, scales, metre, cadences and clave side by side.','lab']]},
 create:{name:'Create',h:'Compose, perform, then explain your choices.',lede:'Components 2 and 3 are 60% of the grade. Plan your pieces, write and hear your own score, and find music to perform.',
  cards:[['compose','Compose','Write on a grand staff, add parts and hear them.','compose'],['composing','Composing guide','From the brief to the final score, step by step.','score'],['performing','Performing guide','Choosing pieces, rehearsing and recording.','perform'],['repertoire','Sheet music library','Solo and ensemble pieces, Grades 1–6.','score']]},
 exam:{name:'Exam',h:'Know the papers, then practise them.',lede:'Paper 1 Listening is 40% of the grade and the only written paper. Learn how its questions work, then practise under exam conditions.',
  cards:[['listening','Listening practice','Sit Paper 1: eight extracts, 75 minutes, marked.','mock'],['aural','Exam-style extracts','A new extract every time, with printed music and a mark scheme.','score'],['quiz','Quiz room','Hundreds of questions on every chapter, in rounds of ten.','quiz'],['mock','Exam-style listening','Four extracts, 43 marks, with mark schemes.','mock'],['technique','Exam technique','Command words, timing and model answers.','technique'],['examcoach','Paper 1 coach','Cambridge’s specimen with worked feedback.','coach']]}
};
// Which section a page belongs to
function sectionOf(id){
 const base=String(id).split('.')[0];
 if(SECTIONS[base])return base;
 const l=lessons.find(x=>x.id===base);
 if(l)return l.group==='Areas of study'?'areas':'learn';
 if(['desk','notation','forms','glossary'].includes(base))return 'learn';
 if(['timeline','world','eras','ensembles'].includes(base))return 'areas';
 if(['listening','aural','ear','lab','sims','instruments','challenges','explore'].includes(base)||base.startsWith('sim-'))return 'listen';
 if(['compose','composing','performing','repertoire'].includes(base))return 'create';
 if(['mock','examcoach','practice','review','technique','quiz'].includes(base))return 'exam';
 return '';
}
const PAGE_NAMES={listening:'Listening practice',aural:'Listening workshop',quiz:'Quiz room',desk:'Theory desk',notation:'Notation guide',forms:'Forms and structure',glossary:'Glossary',timeline:'Periods',world:'World traditions',ear:'Ear gym',lab:'Listening lab',sims:'Simulations',composing:'Composing guide',performing:'Performing guide',technique:'Exam technique',practice:'Practice questions',review:'Question Bank',compose:'Compose',sources:'Sources'};
function pageName(id){
 const base=String(id).split('.')[0];
 return lessons.find(x=>x.id===base)?.title||PAGE_NAMES[base]||(typeof SIMS!=='undefined'&&SIMS[base]?.name)||explorePages[base]?.[0]||'';
}
function crumbs(id){
 const s=sectionOf(id);
 if(!s||SECTIONS[id]||!pageName(id))return '';
 const sim=String(id).startsWith('sim-');
 return '<nav class="crumbs" aria-label="You are here"><a href="#home">Score Room</a><span>›</span><a href="#'+s+'">'+SECTIONS[s].name+'</a>'+(sim?'<span>›</span><a href="#sims">Simulations</a>':'')+'<span>›</span><b>'+pageName(id)+'</b></nav>';
}
function sectionPage(key){
 const s=SECTIONS[key];
 const list=(title,items)=>'<section class="map-col"><h2>'+title+'</h2><ol>'+items.map(([h,t,sub,c,n])=>'<li><a href="#'+h+'"'+(c?' style="--c:'+c+'"':'')+'><span class="n">'+(n??'')+'</span><span><strong>'+t+'</strong>'+(sub?'<small>'+sub+'</small>':'')+'</span></a></li>').join('')+'</ol></section>';
 let cols='';
 if(key==='learn')cols=list('Notation guide',NOTATION.map((n,i)=>['notation.'+n[0],n[1],'','',i+1]))+list('Forms and structure',FORMS.map((f,i)=>['forms.'+f.id,f.name,f.shape,'',i+1]));
 if(key==='areas')cols=list('Focus works and starting points',AREA_ORDER.map(id=>[id,AREAS[id].focus,lessons.find(l=>l.id===id).title,AREAS[id].color,AREAS[id].n]))+list('Periods in order',ERAS.map((e,i)=>['timeline',e.name,e.from+'–'+(e.to===2026?'now':e.to),e.color,i+1]));
 if(key==='listen')cols=list('Listening workshop',[['aural.x','Exam-style extract','About ten marks, printed music'],...AURAL_DRILLS.map(([k,t,sub])=>['aural.'+k,t,sub])].map((x,i)=>[...x,'',i+1]))+list('Ear gym drills',Object.entries(DRILLS).map(([k,d],i)=>['ear.'+k,d.name,d.sub,'',i+1]))+list('Simulations',Object.entries(SIMS).map(([k,v],i)=>[k,v.name,v.sub,'',i+1]))+list('Listening rooms',['eras','instruments','ensembles','challenges'].map((k,i)=>[k,explorePages[k][0],explorePages[k][1],'',i+1]));
 if(key==='create')cols=list('Composing, step by step',COMPOSE_STEPS.map((c,i)=>['composing',c[0],c[1].split('. ')[0]+'.','',i+1]))+list('Tools for composing',[['sim-chords','Chord looper','Try progressions and improvise over them.'],['sim-beats','Beat lab','Build grooves in any metre.'],['sim-form','Form builder','Arrange sections and hear the shape.'],['compose','Compose','Write and hear your own score.']].map((x,i)=>[...x,'',i+1]))+list('Performing',PERFORM_STEPS.map((p,i)=>['performing',p[0],'','',i+1]));
 if(key==='exam')cols=list('The three components',[['technique','Paper 1 · Listening','40% · about 1 h 15 min · 70 marks'],['performing','Component 2 · Performing','30% · coursework · 50 marks'],['composing','Component 3 · Composing','30% · coursework · 50 marks']].map((x,i)=>[...x,'',i+1]))+list('Exam technique',TECHNIQUE.map((t,i)=>['technique',t[0],'','',i+1]))+list('Practise',[['quiz','Quiz room','Rounds of ten on any chapter'],['mock','Exam-style listening','Four extracts with mark schemes'],['examcoach','Paper 1 coach','The official specimen, guided'],['practice','Practice questions','Mixed topics with explanations'],['challenges','Listening challenges','Mystery timbres, era and style']].map((x,i)=>[...x,'',i+1]));
 return '<article class="hub-page"><p class="kicker">Score Room · '+s.name+'</p><h1>'+s.h+'</h1><p class="lede">'+s.lede+'</p>'+
  (key==='areas'?areaCards():key==='learn'?chapterCards():'')+
  '<div class="feature-row">'+s.cards.map(([h,t,d,ic])=>'<a href="#'+h+'" style="--wall:'+SRART.wall(h)+'"><span class="set-pic">'+SRART.scene(h)+'</span>'+icon(ic)+'<strong>'+t+'</strong><small>'+d+'</small></a>').join('')+'</div>'+
  '<div class="map-cols">'+cols+'</div></article>';
}
function navUpdate(id){
 const s=id&&id!=='home'?sectionOf(id):'';
 document.querySelectorAll('#bar .tabs a').forEach(a=>{if(a.hash==='#'+s)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
 const base=String(id).split('.')[0];
 document.querySelectorAll('#bar .tool').forEach(a=>{if(a.hash==='#'+base||(base.startsWith('sim-')&&a.hash==='#sims'))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
 const now=document.querySelector('#bar .tabs [aria-current]');
 if(now)now.parentElement.scrollTo({left:now.offsetLeft-now.parentElement.offsetLeft-12});
}

// ------------------------------------------------------------------ search
let searchIndex=null;
function buildIndex(){
 const out=[];
 lessons.forEach(l=>out.push({t:l.title,d:l.intro.replace(/^Area \d · /,''),h:l.id,k:l.group==='Areas of study'?'Area of study':'Chapter',x:l.cards.map(c=>c[0]+' '+c[1]).join(' ')}));
 Object.entries(SECTIONS).forEach(([k,s])=>{out.push({t:s.name,d:s.h,h:k,k:'Section'});s.cards.forEach(([h,t,d])=>out.push({t,d,h,k:'Page'}));});
 [['quiz','Quiz room'],['desk','Theory desk'],['ear','Ear gym'],['sims','Simulations'],['practice','Practice questions'],['exam','Exam overview'],['sources','Sources'],['explore','All rooms']].forEach(([h,t])=>out.push({t,d:'',h,k:'Page'}));
 Object.entries(SIMS).forEach(([h,v])=>out.push({t:v.name,d:v.sub,h,k:'Simulation'}));
 Object.entries(DRILLS).forEach(([k,d])=>out.push({t:d.name+' drill',d:d.sub,h:'ear.'+k,k:'Ear gym'}));
 out.push({t:'Listening workshop',d:'Exam-style extracts and listening skills, new music every time',h:'aural',k:'Page'});
 AURAL_DRILLS.forEach(([k,t,sub])=>out.push({t,d:sub,h:'aural.'+k,k:'Listening workshop'}));
 GLOSS.forEach(([g,t,d])=>out.push({t,d,h:'glossary.'+t.toLowerCase(),k:'Term · '+g}));
 NOTATION.forEach(n=>out.push({t:n[1],d:n[2],h:'notation.'+n[0],k:'Notation'}));
 FORMS.forEach(f=>out.push({t:f.name,d:f.shape,h:'forms.'+f.id,k:'Form'}));
 AREA_ORDER.forEach(id=>out.push({t:AREAS[id].focus,d:'Focus works, Area '+AREAS[id].n,h:id,k:'Focus works'}));
 return out;
}
function searchSetup(){
 const q=document.querySelector('#site-q'),box=document.querySelector('#site-results');
 if(!q)return;
 let hits=[],sel=0;
 const draw=()=>{
  const v=q.value.trim().toLowerCase();
  if(!v){box.hidden=true;return;}
  searchIndex||=buildIndex();
  const words=v.split(/\s+/);
  hits=searchIndex.map(e=>{const t=e.t.toLowerCase(),all=(e.t+' '+e.d+' '+(e.x||'')).toLowerCase();if(!words.every(w=>all.includes(w)))return null;return [e,(t.startsWith(v)?0:t.includes(v)?1:2)];}).filter(Boolean).sort((a,b)=>a[1]-b[1]).slice(0,8).map(x=>x[0]);
  sel=0;
  box.innerHTML=hits.length?hits.map((e,i)=>'<a href="#'+e.h+'" class="'+(i===sel?'on':'')+'"><b>'+SR.esc(e.t)+'</b><span>'+SR.esc(e.k)+(e.d?' · '+SR.esc(e.d.slice(0,80)):'')+'</span></a>').join(''):'<p>Nothing found for “'+SR.esc(q.value)+'”.</p>';
  box.hidden=false;
 };
 q.addEventListener('input',draw);
 q.addEventListener('focus',draw);
 q.addEventListener('keydown',e=>{
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();sel=(sel+(e.key==='ArrowDown'?1:-1)+hits.length)%Math.max(1,hits.length);box.querySelectorAll('a').forEach((a,i)=>a.classList.toggle('on',i===sel));}
  if(e.key==='Enter'&&hits[sel]){location.hash=hits[sel].h;q.value='';box.hidden=true;q.blur();}
  if(e.key==='Escape'){q.value='';box.hidden=true;q.blur();}
 });
 box.addEventListener('click',()=>{q.value='';box.hidden=true;});
 document.addEventListener('pointerdown',e=>{if(!e.target.closest('.search'))box.hidden=true;});
 addEventListener('keydown',e=>{if(e.key==='/'&&!/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)){e.preventDefault();q.focus();}});
}

// Every page opens on a set: its title and trail on the left, its instruments (art.js) on the stage beside them.
function stageHead(id){
 const h=main.querySelector('h1');
 main.style.setProperty('--wall',SRART.wall(String(id||'learn').split('.')[0]));
 if(!h||main.classList.contains('is-home')||h.closest('.set'))return;
 // Listening practice brings its own set (listening.js): only the trail moves in
 if(h.closest('.lp-room')){const t=main.querySelector('.trail');if(t)h.parentElement.prepend(t);return;}
 const base=String(id).split('.')[0],box=document.createElement('div'),near=[],parent=h.parentElement;
 box.className='set'+(lessons.some(l=>l.id===base)?' is-lesson':SECTIONS[base]?' is-section':'');
 box.style.setProperty('--wall',SRART.wall(base));
 box.innerHTML='<div class="set-in"><div class="set-copy"></div><div class="set-art">'+SRART.scene(base,'fit')+'</div></div>';
 const before=h.previousElementSibling;
 // the name of the site is already in the trail above
 if(before?.matches('.eyebrow,.kicker')){if(/^Score Room/.test(before.textContent))before.remove();else near.push(before);}
 near.push(h);
 let n=h.nextElementSibling;
 while(n&&(n.matches('.lede,.sr-focus')||parent.closest('.explore-hero'))){near.push(n);n=n.nextElementSibling;}
 const copy=box.querySelector('.set-copy'),trail=main.querySelector('.trail'),hero=h.closest('.explore-hero,.au-hero');
 if(trail)copy.append(trail);
 copy.append(...near);
 const start=hero?.querySelector('.au-start');if(start)copy.append(start);
 if(hero)hero.remove();
 main.prepend(box);
}
// Quick questions say in words if an answer was right: show it on the answers themselves too.
document.addEventListener('click',e=>main.querySelectorAll('.answers').forEach(box=>{
 const said=box.parentElement.querySelector('.feedback')?.textContent.trim()||'',ok=/^Correct\.( |$)/.test(said),no=said.startsWith('Correct answer: ');
 if(!ok&&!no)box._pick=null;
 else if(!box._pick&&box.contains(e.target))box._pick=e.target.closest('button');
 box.querySelectorAll('button').forEach(b=>{
  const pick=b===box._pick;
  b.classList.toggle('right',ok&&pick||no&&said.startsWith('Correct answer: '+b.textContent.trim()+'.'));
  b.classList.toggle('wrong',no&&pick);
 });
}));
