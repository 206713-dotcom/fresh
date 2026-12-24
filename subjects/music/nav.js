// Score Room navigation: five sections and A Level along the bar, one Menu with every other page, a trail on every page,
// and one search box.
// The Listening workshop's skills (aural.js, loaded only when opened, has the same list)
const AURAL_DRILLS=[['rhythm','Complete the rhythm','Fill in a missing beat from the note values you hear'],['melody','Missing notes','Put the notes you hear on the stave'],['differ','Spot the difference','Which printed bar is not what you hear?'],['cadence','Cadences in a phrase','Phrase endings inside real music'],['keys','Keys and modulation','Where does the second phrase go?'],['devices','Devices','Sequence, ostinato, pedal, imitation'],['metre','Time signatures','2/4, 3/4, 4/4 or 6/8 in a piece'],['tempo','Tempo and dynamics','What changes as the music goes on?'],['accomp','Accompaniments','Alberti bass, block or broken chords, oom-pah']];
// Every page that is not a chapter: its name and one sentence. The Menu, the cards and the search all read this list.
const PAGES={
 desk:['Theory desk','A keyboard, the staff, chords in any key and the circle of fifths.'],
 notation:['Notation guide','Note values, rests, time signatures, dynamics and signs, drawn out.'],
 forms:['Forms and structure','Binary to sonata form as pictures you can play.'],
 glossary:['Glossary','Every key term, many with an example to hear.'],
 timeline:['Periods','Medieval to film music: what each period sounds like.'],
 world:['World traditions','Rāga, tāla, maqām, sizhu and clave, with recordings.'],
 eras:['Period rooms','Hear Baroque, Classical and Romantic performances.'],
 ensembles:['Ensemble studio','Solo and mute the parts of an ensemble.'],
 listening:['Listening practice','Paper 1 with real recordings and a mark scheme.'],
 aural:['Listening workshop','New exam-style extracts every time, with printed music.'],
 ear:['Ear gym','Seven short drills, from intervals to texture.'],
 sims:['Simulations','The orchestra, sound waves, rhythm, texture, form and chords.'],
 instruments:['Instrument gallery','See the parts of each instrument and hear its timbre.'],
 lab:['Listening lab','Staff, scales, metre, cadences and clave side by side.'],
 challenges:['Listening challenges','Name the instrument, the era or the tradition.'],
 compose:['Write your score','Write on a grand staff and hear it.'],
 composing:['Composing guide','From the brief to the final score.'],
 performing:['Performing guide','Choosing pieces, rehearsing and recording.'],
 repertoire:['Sheet music library','Solo and ensemble pieces, Grades 1 to 6.'],
 quiz:['Quiz room','Questions on every chapter, in rounds of ten.'],
 mock:['Exam-style listening','Four extracts, 43 marks, with mark schemes.'],
 technique:['Exam technique','Command words, timing and model answers.'],
 examcoach:['Paper 1 coach','Cambridge’s specimen paper with worked feedback.'],
 practice:['Practice questions','Mixed questions, matching and flashcards.'],
 review:['Question Bank','Your past answers, to look at again.'],
 'sim-chords':['Chord looper','Try progressions and improvise over them.'],
 'sim-beats':['Beat lab','Build grooves in any metre.'],
 'sim-form':['Form builder','Arrange sections and hear the shape.']
};
const SECTIONS={
 learn:{name:'Theory',lede:'Eight short chapters in the order of the syllabus. Open any part.',pages:['desk','notation','forms','glossary']},
 areas:{name:'Areas of study',lede:'Paper 1 takes its eight extracts from these seven areas.',pages:['timeline','world','eras','ensembles']},
 listen:{name:'Listening',lede:'Train your ears for Paper 1, from single intervals to a full paper.',pages:['listening','aural','ear','sims','instruments','lab','challenges']},
 create:{name:'Compose & perform',lede:'Components 2 and 3 are 60% of the grade.',pages:['compose','composing','performing','repertoire']},
 exam:{name:'Exam',lede:'One written paper and two coursework parts. See how each works, then practise.',pages:['quiz','technique','mock','examcoach','practice','review']}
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
function pageName(id){
 const base=String(id).split('.')[0];
 return lessons.find(x=>x.id===base)?.title||PAGES[base]?.[0]||(base==='sources'?'Sources':'')||(typeof SIMS!=='undefined'&&SIMS[base]?.name)||explorePages[base]?.[0]||'';
}
function crumbs(id){
 const s=sectionOf(id);
 if(!s||SECTIONS[id]||!pageName(id))return '';
 const sim=String(id).startsWith('sim-');
 return '<nav class="crumbs" aria-label="You are here"><a href="#home">Score Room</a><span>›</span><a href="#'+s+'">'+SECTIONS[s].name+'</a>'+(sim?'<span>›</span><a href="#sims">Simulations</a>':'')+'<span>›</span><b>'+pageName(id)+'</b></nav>';
}
// The bar, the bar along the bottom on phones and the Menu are the same on every page. The Menu lists every other page (PAGES)
// under its section, so a new page needs one line there and its id in SECTIONS.
function navUpdate(id){
 const s=id&&id!=='home'?sectionOf(id):'',base=String(id).split('.')[0];
 document.querySelectorAll('#bar a,#dock a,#menu a').forEach(a=>{if(a.hash&&(a.hash==='#'+s||a.hash==='#'+base)&&!a.pathname.includes('key-notes'))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
 menuOpen(false);
}
function menuOpen(on){
 const m=document.querySelector('#menu');if(!m||m.hidden===!on)return;
 m.hidden=!on;document.documentElement.classList.toggle('menu-on',on);
 document.querySelectorAll('[data-menu]').forEach(b=>b.setAttribute('aria-expanded',String(on)));
 if(on)m.querySelector('a').focus({preventScroll:true});
}
function menuSetup(){
 const m=document.querySelector('#menu'),link=(h,t)=>'<li><a href="'+h+'">'+t+'</a></li>',col=(t,items)=>'<section><h2>'+t+'</h2><ul>'+items+'</ul></section>';
 m.innerHTML='<div class="menu-in">'+Object.entries(SECTIONS).map(([k,s])=>col('<a href="#'+k+'">'+s.name+'</a>',s.pages.map(id=>link('#'+id,PAGES[id][0])).join(''))).join('')+
  col('More',link('#a-level','A Level')+link('../../planner.html','Planner')+link('../key-notes/#music','Key notes')+link('#sources','Sources')+link('../../','All Fresh subjects'))+'</div>';
 let from=null;
 document.addEventListener('click',e=>{
  const b=e.target.closest('[data-menu]');
  if(b){from=b;menuOpen(m.hidden);return;}
  if(!m.hidden&&(!e.target.closest('.menu-in')||e.target.closest('#menu a')))menuOpen(false);
 });
 addEventListener('keydown',e=>{if(e.key==='Escape'&&!m.hidden){menuOpen(false);from?.focus();}});
}
// On a phone a long list of choices (the parts of a chapter, the drills, the instruments) folds into one line that says what is open.
const narrow=matchMedia('(max-width:980px)');
const foldSync=()=>document.querySelectorAll('details.fold').forEach(d=>{d.open=!narrow.matches;});
narrow.addEventListener('change',foldSync);
function foldName(d){const on=d.querySelector('[aria-pressed=true],[aria-current]');d.querySelector('summary b').textContent=on?(on.querySelector('strong')||on).textContent.trim():'Search results';}
function folds(){
 [['.sr-tabs.gl','Topic'],['.sr-drills','Drill'],['.qz-side','Set'],['.au-side','Skill'],['#instrument-list','Instrument']].forEach(([sel,label])=>{
  const el=main.querySelector(sel);if(!el||el.closest('details.fold'))return;
  const d=document.createElement('details');d.className='fold';d.innerHTML='<summary><span>'+label+'</span><b></b></summary>';el.before(d);d.append(el);
  foldName(d);
  d.addEventListener('click',e=>{if(e.target.closest('summary')||!e.target.closest('button,a'))return;setTimeout(()=>{foldName(d);if(narrow.matches)d.open=false;});});
 });
 foldSync();
}

// ------------------------------------------------------------------ search
let searchIndex=null;
function buildIndex(){
 const out=[];
 lessons.forEach(l=>out.push({t:l.title,d:l.intro.replace(/^Area \d · /,''),h:l.id,k:l.group==='Areas of study'?'Area of study':'Chapter',x:l.cards.map(c=>c[0]+' '+c[1]).join(' ')}));
 Object.entries(SECTIONS).forEach(([k,s])=>{out.push({t:s.name,d:s.lede,h:k,k:'Section'});s.pages.forEach(h=>out.push({t:PAGES[h][0],d:PAGES[h][1],h,k:'Page'}));});
 lessons.forEach(l=>l.cards.forEach((c,i)=>out.push({t:partName(c[0]),d:l.title,h:l.id+'/'+(i+1),k:'Notes',x:[].concat(c[1]).join(' ')})));
 out.push({t:'Sources',d:'',h:'sources',k:'Page'},{t:'A Level Music',d:'AS and A Level lessons and practice',h:'a-level',k:'Section'});
 Object.entries(SIMS).forEach(([h,v])=>out.push({t:v.name,d:v.sub,h,k:'Simulation'}));
 Object.entries(DRILLS).forEach(([k,d])=>out.push({t:d.name+' drill',d:d.sub,h:'ear.'+k,k:'Ear gym'}));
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
 if(!window.FreshNav)addEventListener('keydown',e=>{if(e.key==='/'&&!/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)){e.preventDefault();q.focus();}});
}

// Every page opens on a set: its trail, title and one sentence on the left, its instruments (art.js) on the stage beside them.
function stageHead(id){
 const h=main.querySelector('h1'),base=String(id||'learn').split('.')[0];
 main.style.setProperty('--wall',SRART.wall(base));document.documentElement.style.setProperty('--tone',SRART.wall(base));
 if(!h||main.classList.contains('is-home')||h.closest('.set'))return;
 const box=document.createElement('div'),near=[],parent=h.parentElement,hero=h.closest('.explore-hero,.au-hero');
 box.className='set'+(SECTIONS[base]?' is-section':'');
 box.innerHTML='<div class="set-in"><div class="set-copy"></div><div class="set-art">'+SRART.scene(base,'fit')+'</div></div><i class="set-curt is-l"></i><i class="set-curt"></i>';
 const before=h.previousElementSibling;
 // the name of the site is already in the trail above
 if(before?.matches('.eyebrow,.kicker')){if(/^Score Room/.test(before.textContent))before.remove();else near.push(before);}
 near.push(h);
 let n=h.nextElementSibling;
 while(n&&(n.matches('.lede,.sr-focus')||parent.closest('.explore-hero'))){near.push(n);n=n.nextElementSibling;}
 const copy=box.querySelector('.set-copy'),trail=main.querySelector('.trail');
 if(trail)copy.append(trail);
 copy.append(...near);
 const start=hero?.querySelector('.au-start');if(start)hero.after(start);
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
