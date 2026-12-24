// Score Room learning kit: draws and plays the pictures and sounds in learning paths and questions,
// the learning path on each chapter, theory questions written fresh each time, and the Quiz room.

// ------------------------------------------------------------------ pictures and sounds from a small spec
const XREG=[];
function xStaff(s,width){
 const k=s.key||0,inKey=k?(k>0?'FCGDAEB':'BEADGCF').slice(0,Math.abs(k)):'';
 // with a key signature, leave out the sharps and flats it already gives, and add a natural where a note cancels it
 const notes=(s.notes||[]).map(n=>{if(typeof n==='object')return n;const fl=k<0||!!s.flats,sp=SR.spell(n,fl);if(!inKey.includes(sp.letter))return {midi:n,flats:fl};const keyAcc=k>0?'♯':'♭';return {midi:n,flats:fl,acc:sp.acc===keyAcc?'':sp.acc||'♮'};});
 const w=width||Math.min(560,Math.max(230,150+notes.length*48));
 const sw=s.chord||!notes.length?Math.max(200,w*.6):w;
 return '<div class="x-staff" style="flex-basis:'+Math.round(sw*1.05)+'px">'+SR.staff({clef:s.clef||'treble',notes,key:s.key||0,chord:!!s.chord,showNames:!!s.names&&!s.chord,width:sw,gap:9})+(s.names&&s.chord?'<small class="x-names">'+notes.map(n=>n.label||SR.spell(n.midi,n.flats).label).join(' · ')+'</small>':'')+'</div>';
}
function xHear(spec,label='▶ Hear it'){
 XREG.push(spec);
 return '<button type="button" class="secondary x-hear" data-x="'+(XREG.length-1)+'">'+label+'</button>';
}
function xPlay(spec){
 const beat=60/(spec.tempo||90),inst=spec.inst||'piano',perc=inst==='woodblock'||inst==='clave';
 let t=0;const ev=[];
 (spec.hear||[]).forEach(([m,b])=>{
  const len=(b||1)*beat;
  if(m!=null&&!(Array.isArray(m)&&!m.length))ev.push({t,midi:m,dur:perc?.12:len*.96,inst,vol:Array.isArray(m)?.62:.55});
  t+=len;
 });
 if(ev.length)SR.play(ev);
}
function xExtra(x){
 if(!x)return '';
 return '<div class="x-box">'+(x.staff?xStaff(x.staff):'')+(x.hear?xHear(x):'')+'</div>';
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-x]');if(b&&XREG[+b.dataset.x])xPlay(XREG[+b.dataset.x]);});

// ------------------------------------------------------------------ the learning path on each chapter
const PATH_KEY='score-room-path';
const pathDone=()=>{try{return JSON.parse(localStorage.getItem(PATH_KEY))||{};}catch{return {};}};
function pathSection(l){
 const steps=typeof PATHS!=='undefined'&&PATHS[l.id];
 if(!steps||!steps.length)return '';
 const done=pathDone()[l.id]||[],first=Math.max(0,steps.findIndex((_,i)=>!done.includes(i)));
 return '<section class="lp" id="learning-path" data-chapter="'+l.id+'"><div class="lp-head"><div><p class="kicker">Learning path</p><h2>Step by step, '+steps.length+' steps</h2><p class="small muted">Read a step, look and listen, then answer its check to tick it off.</p></div><div class="lp-meter"><span id="lp-count">'+done.length+' of '+steps.length+' done</span><div class="meter"><i id="lp-bar" style="width:'+Math.round(done.length/steps.length*100)+'%"></i></div></div></div>'+
  '<nav class="lp-pick" aria-label="Steps">'+steps.map((s,i)=>'<button type="button" data-lp-go-step="'+i+'" aria-label="Step '+(i+1)+': '+s.h.replace(/<[^>]+>/g,'').replace(/"/g,'&quot;')+'"'+(done.includes(i)?' class="done"':'')+(i===first?' aria-current="step"':'')+'>'+(i+1)+'</button>').join('')+'</nav>'+
  '<ol class="lp-steps">'+steps.map((s,i)=>{
   const vis=(s.staff?xStaff(s.staff):'')+(s.hear?xHear(s):'');
   const tbl=s.table?'<div class="lp-table"><table><thead><tr>'+s.table[0].map(c=>'<th>'+c+'</th>').join('')+'</tr></thead><tbody>'+s.table.slice(1).map(r=>'<tr>'+r.map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>':'';
   const [q,opts]=s.check;
   return '<li class="lp-step'+(done.includes(i)?' done':'')+'" id="lp-'+i+'"'+(i===first?'':' hidden')+'><div class="lp-n" aria-hidden="true">'+(i+1)+'</div><div class="lp-body"><h3>'+s.h+'</h3>'+s.p.map(p=>'<p>'+p+'</p>').join('')+
    (vis?'<div class="x-box">'+vis+'</div>':'')+tbl+(s.tip?'<p class="lp-tip"><b>Exam tip</b> '+s.tip+'</p>':'')+
    '<div class="lp-check"><p><b>Check:</b> '+q+'</p><div class="lp-opts">'+opts.map((o,j)=>'<button type="button" data-lp="'+i+'" data-opt="'+j+'">'+o+'</button>').join('')+'</div><p class="lp-fb" aria-live="polite"></p></div>'+(i<steps.length-1?'<button type="button" class="lp-next secondary" data-lp-go-step="'+(i+1)+'">Next step</button>':'')+'</div></li>';
  }).join('')+'</ol></section>';
}
document.addEventListener('click',e=>{
 const go=e.target.closest('[data-lp-go-step]');
 if(go){
  const lp=go.closest('.lp'),n=+go.dataset.lpGoStep;SR.stop();
  lp.querySelectorAll('.lp-step').forEach((x,i)=>{x.hidden=i!==n;});
  lp.querySelectorAll('.lp-pick button').forEach((x,i)=>{if(i===n)x.setAttribute('aria-current','step');else x.removeAttribute('aria-current');});
  if(go.classList.contains('lp-next'))lp.scrollIntoView();
  return;
 }
 const b=e.target.closest('[data-lp]');if(!b)return;
 const sec=b.closest('.lp'),id=sec.dataset.chapter,steps=PATHS[id],i=+b.dataset.lp,j=+b.dataset.opt,[q,opts,right,why]=steps[i].check;
 const li=b.closest('.lp-step'),fb=li.querySelector('.lp-fb'),ok=j===right;
 li.querySelectorAll('[data-lp]').forEach((x,k)=>{x.classList.toggle('right',ok&&k===right);x.classList.toggle('wrong',!ok&&x===b);});
 fb.className='lp-fb '+(ok?'good':'bad');fb.textContent=(ok?'Correct. ':'Not quite. Try again, or read the step once more. ')+(ok?why:'');
 if(ok){
  const all=pathDone(),list=new Set(all[id]||[]);list.add(i);all[id]=[...list];localStorage.setItem(PATH_KEY,JSON.stringify(all));
  li.classList.add('done');sec.querySelectorAll('.lp-pick button')[i].classList.add('done');
  sec.querySelector('#lp-count').textContent=list.size+' of '+steps.length+' done';sec.querySelector('#lp-bar').style.width=Math.round(list.size/steps.length*100)+'%';
 }else if(typeof recordAttempt==='function'){const l=lessons.find(x=>x.id===id);recordAttempt((l?.title||'Chapter')+' · learning path',q,opts[j],0,1,opts[right]+'. '+why);}
});

// ------------------------------------------------------------------ theory questions written fresh each time
const GEN_LET='CDEFGAB';
const genPick=a=>a[Math.floor(Math.random()*a.length)];
function genOpts(right,wrongs){
 const opts=SR.shuffle([right,...SR.shuffle([...new Set(wrongs)].filter(w=>w!==right)).slice(0,3)]);
 return [opts,opts.indexOf(right)];
}
const GENS={
 note(){
  const clef=genPick(['treble','treble','bass','bass','alto']),lo={treble:60,bass:40,alto:50}[clef],hi={treble:81,bass:62,alto:71}[clef];
  const whites=[];for(let m=lo;m<=hi;m++)if(SR.SHARP[m%12].length===1)whites.push(m);
  const m=genPick(whites),sp=SR.spell(m),near=whites.filter(x=>Math.abs(x-m)<=5&&x!==m).map(x=>SR.spell(x).label);
  const [opts,r]=genOpts(sp.label,[...near,SR.spell(m+12).label,SR.spell(m-12).label]);
  return ['Name this note in the '+clef+' clef.',opts,r,sp.label+(m===60?' is middle C':'')+'. '+({treble:'Treble lines read E G B D F from the bottom.',bass:'Bass lines read G B D F A from the bottom.',alto:'In the alto clef the middle line is middle C.'})[clef],{staff:{clef,notes:[m]}}];
 },
 keysig(){
  const n=genPick([-5,-4,-3,-2,-1,0,1,2,3,4,5]),maj=['C♭','G♭','D♭','A♭','E♭','B♭','F','C','G','D','A','E','B','F♯','C♯'][n+7],min=['A♭','E♭','B♭','F','C','G','D','A','E','B','F♯','C♯','G♯','D♯','A♯'][n+7];
  const minor=Math.random()<.4,right=minor?min+' minor':maj+' major';
  const others=[-2,-1,1,2].map(d=>n+d).filter(x=>x>=-6&&x<=6).map(x=>minor?['A♭','E♭','B♭','F','C','G','D','A','E','B','F♯','C♯','G♯','D♯','A♯'][x+7]+' minor':['C♭','G♭','D♭','A♭','E♭','B♭','F','C','G','D','A','E','B','F♯','C♯'][x+7]+' major');
  const [opts,r]=genOpts(right,[...others,minor?maj+' major':min+' minor']);
  return ['Which '+(minor?'minor':'major')+' key has this key signature?',opts,r,(n?Math.abs(n)+(n>0?' sharp':' flat')+(Math.abs(n)>1?'s':''):'No sharps or flats')+' is the key signature of '+maj+' major and its relative minor, '+min+' minor.',{staff:{clef:'treble',notes:[],key:n}}];
 },
 interval(){
  const IV=[['minor 2nd',1,1],['major 2nd',2,1],['minor 3rd',3,2],['major 3rd',4,2],['perfect 4th',5,3],['perfect 5th',7,4],['minor 6th',8,5],['major 6th',9,5],['minor 7th',10,6],['major 7th',11,6],['octave',12,7]];
  const [name,semi,lets]=genPick(IV),root=genPick([60,62,64,65,67,69]),top=SR.spellUp(root,semi,lets);
  const [opts,r]=genOpts(name,IV.filter(x=>Math.abs(x[2]-lets)<=1).map(x=>x[0]));
  const rs=SR.spell(root);
  return ['What is the interval between these two notes?',opts,r,rs.label+' up to '+top.label+': count the letters ('+(lets+1)+') for the number, then '+semi+' semitones for the quality.',{staff:{clef:'treble',notes:[{midi:root,step:rs.step,acc:''},top]},hear:[[root,1],[root+semi,1],[[root,root+semi],2]],tempo:80}];
 },
 chord(){
  const Q=[['major',[0,4,7]],['minor',[0,3,7]],['diminished',[0,3,6]],['augmented',[0,4,8]]];
  const [q,iv]=genPick(Q.slice(0,Math.random()<.8?3:4)),root=genPick([60,62,64,65,67]),rs=SR.spell(root);
  const notes=iv.map((s,k)=>k?SR.spellUp(root,s,k*2):{midi:root,step:rs.step,acc:''});
  const right=rs.letter+' '+q,[opts,r]=genOpts(right,Q.map(x=>rs.letter+' '+x[0]));
  return ['Which triad is written here?',opts,r,'Root '+rs.letter+': '+(iv[1]===4?'a major 3rd':'a minor 3rd')+' up to the third, and '+(iv[2]===7?'a perfect 5th':iv[2]===6?'a diminished 5th':'an augmented 5th')+' up to the fifth make it '+q+'.',{staff:{clef:'treble',notes,chord:true},hear:[[root+iv[0],.6],[root+iv[1],.6],[root+iv[2],.6],[iv.map(s=>root+s),2]],tempo:90}];
 },
 degree(){
  const K=[['C',0,'CDEFGAB'],['G',7,'GABCDEF♯'],['D',2,'DEF♯GABC♯'],['F',5,'FGAB♭CDE'],['B♭',10,'B♭CDE♭FGA'],['A',9,'ABC♯DEF♯G♯']];
  const [k,,sc]=genPick(K),deg=sc.match(/[A-G][♯♭]?/g),D=[['tonic','I'],['supertonic','II'],['mediant','III'],['subdominant','IV'],['dominant','V'],['submediant','VI'],['leading note','VII']];
  const i=genPick([0,1,2,3,4,5,6]),[opts,r]=genOpts(deg[i],deg.filter((_,j)=>j!==i));
  return ['In '+k+' major, which note is the '+D[i][0]+' (degree '+D[i][1]+')?',opts,r,'The scale of '+k+' major is '+deg.join(' ')+'. Degree '+D[i][1]+', the '+D[i][0]+', is '+deg[i]+'.'];
 },
 cadence(){
  const C=[['Perfect',[[43,55,62,71],[36,52,60,67]],'V to I: it sounds finished.'],['Plagal',[[41,57,60,65],[36,55,60,64]],'IV to I: the “Amen” ending.'],['Imperfect',[[41,57,60,69],[43,55,62,71]],'It ends on V, so it sounds unfinished.'],['Interrupted',[[43,55,62,71],[45,57,60,69]],'V to vi: the expected tonic is replaced by a minor chord.']];
  const [name,[a,b],why]=genPick(C),[opts,r]=genOpts(name,C.map(x=>x[0]));
  return ['Listen to the last two chords. Which cadence is it?',opts,r,why,{hear:[[[48,55,64,72],1.5],[[53,57,65,72],1.5],[a,1.5],[b,3]],tempo:84}];
 },
 bar(){
  const T=[['2/4',4],['3/4',6],['4/4',8],['6/8',6],['3/8',3]],V=[['semibreve',8],['dotted minim',6],['minim',4],['dotted crotchet',3],['crotchet',2],['quaver',1]];
  for(;;){
   const [ts,q]=genPick(T),parts=[];let left=q;
   while(left>0&&parts.length<2){const c=V.filter(v=>v[1]<left);if(!c.length)break;const v=genPick(c);parts.push(v[0]);left-=v[1];}
   const fit=V.find(v=>v[1]===left);if(!parts.length||!fit)continue;
   const [opts,r]=genOpts(fit[0],V.map(v=>v[0]));
   return ['A bar of '+ts+' already has: '+parts.join(' + ')+'. Which single note completes it?',opts,r,'Count in quavers: '+ts+' holds '+q+'. The notes given use '+(q-left)+', so '+left+' quaver'+(left>1?'s':'')+' remain: a '+fit[0]+'.'];
  }
 }
};
const GEN_NAMES={note:'Name the note',keysig:'Key signatures',interval:'Intervals',chord:'Triads',degree:'Scale degrees',cadence:'Cadences by ear',bar:'Complete the bar'};
function genQuestion(kind){return GENS[kind||genPick(Object.keys(GENS))]();}

// ------------------------------------------------------------------ the Quiz room
const QZ_KEY='score-room-quiz';
const qzStats=()=>{try{return JSON.parse(localStorage.getItem(QZ_KEY))||{};}catch{return {};}};
const bankFor=id=>typeof BANK!=='undefined'&&BANK[id]||[];
function bankCount(){return lessons.reduce((n,l)=>n+bankFor(l.id).length+l.practice.length,0);}
function quizPage(part){
 const st=qzStats(),pct=k=>st[k]?.n?Math.round(st[k].r/st[k].n*100)+'%':'';
 const chip=(k,name,n,c)=>'<button type="button" class="qz-pick" data-qz="'+k+'"'+(c?' style="--c:'+c+'"':'')+' aria-pressed="'+(part===k)+'"><strong>'+name+'</strong><small>'+n+(pct(k)?' · '+pct(k)+' right':'')+'</small></button>';
 return '<article class="inner sr-page qz"><h1>Quiz room</h1><p class="lede">'+bankCount()+' questions across every chapter, plus theory questions written fresh each time you play. Rounds of ten, with an explanation after every answer.</p>'+
  '<div class="qz-grid"><aside class="qz-side"><h2>Choose a set</h2>'+chip('mix','Mixed: everything',bankCount()+' questions')+chip('gen','Theory generator','Never runs out','#219a7f')+
  '<p class="kicker">Theory</p>'+lessons.filter(l=>l.group==='Theory essentials').map(l=>chip(l.id,l.title,(bankFor(l.id).length+l.practice.length)+' questions')).join('')+
  '<p class="kicker">Areas of study</p>'+AREA_ORDER.map(id=>{const l=lessons.find(x=>x.id===id);return chip(id,l.title,(bankFor(id).length+l.practice.length)+' questions',AREAS[id].color);}).join('')+
  '<p class="kicker">Generator drills</p>'+Object.entries(GEN_NAMES).map(([k,n])=>chip('g-'+k,n,'Endless','#219a7f')).join('')+
  '</aside><section class="qz-stage" id="qz-stage" aria-live="polite"></section></div></article>';
}
function setupQuiz(part){
 const stage=document.querySelector('#qz-stage');
 let set=part&&(part==='mix'||part==='gen'||part.startsWith('g-')||lessons.some(l=>l.id===part))?part:'mix',round=[],at=0,right=0,missed=[];
 const pool=k=>{
  if(k==='gen'||k.startsWith('g-'))return null;
  const ids=k==='mix'?lessons.map(l=>l.id):[k];
  return ids.flatMap(id=>{const l=lessons.find(x=>x.id===id);return [...l.practice,...bankFor(id)].map(q=>[...q.slice(0,4),q[4]||null,l.title,id]);});
 };
 const mixOpts=q=>{const o=SR.shuffle(q[1]);return [q[0],o,o.indexOf(q[1][q[2]]),q[3],q[4],q[5],q[6]];};
 const start=()=>{
  const p=pool(set);
  if(p)round=SR.shuffle(p).slice(0,10).map(mixOpts);
  else round=Array.from({length:10},()=>{const g=genQuestion(set.startsWith('g-')?set.slice(2):null);return [g[0],g[1],g[2],g[3],g[4]||null,'Theory generator','gen'];});
  at=0;right=0;missed=[];show();
  document.querySelectorAll('.qz-pick').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.qz===set)));
 };
 const show=()=>{
  const [q,opts,,,x,from]=round[at];
  stage.innerHTML='<div class="qz-top"><span class="kicker">'+from+'</span><span class="small muted">Question '+(at+1)+' of '+round.length+' · '+right+' right</span></div><div class="meter"><i style="width:'+(at/round.length*100)+'%"></i></div><h2 class="qz-q">'+q+'</h2>'+xExtra(x)+
   '<div class="qz-opts">'+opts.map((o,j)=>'<button type="button" data-qo="'+j+'">'+o+'</button>').join('')+'</div><div class="qz-fb"></div>';
  if(x&&x.hear&&!x.staff)xPlay(x);
 };
 const finish=()=>{
  const st=qzStats();st[set]={n:(st[set]?.n||0)+round.length,r:(st[set]?.r||0)+right};localStorage.setItem(QZ_KEY,JSON.stringify(st));
  stage.innerHTML='<div class="qz-end"><p class="kicker">Round finished</p><h2>'+right+' out of '+round.length+'</h2><p>'+(right>=9?'Excellent: exam-ready on this set.':right>=7?'Good. Look over the ones you missed.':right>=5?'Getting there. Read the explanations, then play again.':'Worth revisiting the chapter first.')+'</p>'+
   (missed.length?'<h3>To look at again</h3><ul class="qz-missed">'+missed.map(([q,a,why,id])=>'<li><b>'+q+'</b><span>Answer: '+a+'. '+why+'</span>'+(id!=='gen'?'<a href="#'+id+'">Open the chapter</a>':'')+'</li>').join('')+'</ul>':'')+
   '<div class="row"><button type="button" class="button" id="qz-again">Another round</button><a class="button secondary" href="#review">Question Bank</a></div></div>';
  stage.querySelector('#qz-again').onclick=start;
  const pick=document.querySelector('.qz-pick[data-qz="'+set+'"] small');if(pick){const s=qzStats()[set];pick.textContent=pick.textContent.replace(/ · \d+% right$/,'')+' · '+Math.round(s.r/s.n*100)+'% right';}
 };
 stage.addEventListener('click',e=>{
  const b=e.target.closest('[data-qo]');
  if(b&&!stage.querySelector('.qz-opts').classList.contains('done')){
   const [q,opts,r,why,,from,id]=round[at],j=+b.dataset.qo,ok=j===r;
   stage.querySelector('.qz-opts').classList.add('done');
   stage.querySelectorAll('[data-qo]').forEach((x,k)=>{x.classList.toggle('right',k===r);x.classList.toggle('wrong',x===b&&!ok);x.disabled=true;});
   if(ok)right++;else{missed.push([q,opts[r],why,id]);if(typeof recordAttempt==='function')recordAttempt(from,q,opts[j],0,1,opts[r]+'. '+why);}
   stage.querySelector('.qz-fb').innerHTML='<p class="'+(ok?'good':'bad')+'"><b>'+(ok?'Correct.':'The answer is '+opts[r]+'.')+'</b> '+why+'</p><button type="button" class="button" id="qz-next">'+(at+1<round.length?'Next question':'See your score')+'</button>';
   stage.querySelector('#qz-next').focus();
  }
  if(e.target.id==='qz-next'){at++;at<round.length?show():finish();}
 });
 document.querySelector('.qz-side').addEventListener('click',e=>{const b=e.target.closest('[data-qz]');if(!b)return;set=b.dataset.qz;history.replaceState(null,'','#quiz.'+set);start();if(innerWidth<980)stage.scrollIntoView({behavior:'smooth'});});
 start();
}

// ------------------------------------------------------------------ the drawn instrument atlas (atlas.js)
function atlasCard(id,name,group){
 const a=typeof ATLAS!=='undefined'&&ATLAS[id];
 if(!a)return '';
 const vb=a.view.split(/\s+/).map(Number),r=Math.max(vb[2],vb[3])/48;
 return '<section class="atlas-card"><div class="atlas-pic"><svg viewBox="'+a.view+'" role="img" aria-label="Drawing of a '+name.toLowerCase()+' with its parts numbered">'+a.art+
  a.parts.map(([x,y],i)=>'<g class="atlas-dot" data-part="'+i+'"><circle cx="'+x+'" cy="'+y+'" r="'+r+'"/><text x="'+x+'" y="'+(y+r*.36)+'" font-size="'+(r*1.05)+'" text-anchor="middle">'+(i+1)+'</text></g>').join('')+
  '</svg></div><div class="atlas-side"><p class="kicker">'+group+'</p><h2>'+name+'</h2><ol class="atlas-parts">'+a.parts.map(([,,n,d],i)=>'<li data-part="'+i+'"><b>'+n+'</b><span>'+d+'</span></li>').join('')+'</ol><button type="button" class="secondary" data-model3d>Turn the 3D model</button></div></section>';
}
document.addEventListener('pointerover',e=>{
 const p=e.target.closest('.atlas-card [data-part]');if(!p)return;
 const card=p.closest('.atlas-card'),i=p.dataset.part;
 card.querySelectorAll('[data-part]').forEach(x=>x.classList.toggle('on',x.dataset.part===i));
});
document.addEventListener('click',e=>{
 const p=e.target.closest('.atlas-card [data-part]');if(!p)return;
 const card=p.closest('.atlas-card'),i=p.dataset.part;
 card.querySelectorAll('[data-part]').forEach(x=>x.classList.toggle('on',x.dataset.part===i));
});
