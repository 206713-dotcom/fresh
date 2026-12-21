// Score Room Listening practice (#listening): Paper 1 under exam conditions.
// Each extract names its area of study, is played a limited number of times (3–5, as in the exam),
// and carries multiple-choice, short-answer, printed-music and descriptive questions marked like a mark scheme.
// Audio is either a YouTube recording played from a start to an end time, or a recording from the media repo.
// The extracts and questions are in listening-data.js (LP_EXTRACTS, LP_PAPER).

const LP={order:{},mode:null,list:[],at:0,answers:{},plays:{},self:{},started:0,timer:null,player:null,poll:null,ytReady:null};

function lpArea(n){const id=AREA_ORDER[n-1];return {id,n,name:lessons.find(l=>l.id===id)?.title||'',color:AREAS[id]?.color||'#7a4fc4'};}
function lpMarks(x){return x.questions.reduce((s,q)=>s+q.m,0);}
function lpClean(){
 clearInterval(LP.timer);clearInterval(LP.poll);LP.timer=LP.poll=null;
 if(LP.player){try{LP.player.pauseVideo?LP.player.pauseVideo():LP.player.pause?.();}catch{}}
 LP.player=null;
}

// ------------------------------------------------------------------ the page
function listeningPage(){
 const total=LP_PAPER.reduce((s,i)=>s+lpMarks(LP_EXTRACTS[i]),0);
 return '<article class="lp-room" id="lp-room"><section class="lp-intro">'+
  '<div class="lp-intro-copy"><p class="lp-kicker">Cambridge IGCSE Music 0410 · Paper 1</p><h1>Listening practice</h1>'+
  '<p class="lp-lede">Real recordings, exam timing and a mark scheme. Each extract tells you its area of study, as the real paper does. You only get as many hearings as the exam would give you, so read the questions first, then listen with a purpose.</p>'+
  '<ul class="lp-facts"><li><b>'+LP_PAPER.length+'</b><span>extracts</span></li><li><b>'+total+'</b><span>marks</span></li><li><b>75</b><span>minutes</span></li><li><b>3–5</b><span>hearings each</span></li></ul>'+
  '<div class="lp-start"><button type="button" class="lp-go" data-lp-start="paper">Sit the full paper</button><span class="small">or practise one area</span></div>'+
  '<div class="lp-areas">'+AREA_ORDER.map((id,i)=>{const a=lpArea(i+1),n=LP_EXTRACTS.filter(x=>x.area===i+1).length;return '<button type="button" style="--c:'+a.color+'" data-lp-start="area" data-area="'+(i+1)+'"'+(n?'':' disabled')+'><span>'+(i+1)+'</span>'+a.name+'<small>'+n+' extract'+(n===1?'':'s')+'</small></button>';}).join('')+'</div><p class="lp-more">Want more? The <a href="#aural">Listening workshop</a> writes a new exam-style extract every time, with printed music to complete.</p></div>'+
  '<div class="lp-intro-art" aria-hidden="true">'+Array.from({length:28},(_,i)=>'<i style="--i:'+i+';--h:'+(20+i*37%150)+'px"></i>').join('')+'</div></section>'+
  '<section class="lp-how"><h2>How Paper 1 works</h2><div class="lp-how-grid">'+
  [['Eight extracts','At least one from each area of study. Each is worth 6 to 16 marks.'],['Three to five hearings','The number depends on how demanding the questions are.'],['Mostly short answers','Multiple choice, short answers, printed music to follow, intervals, keys, chords and structure.'],['One descriptive question','One extract asks you to write about the features of the music. Make each point a separate, precise feature.']].map(([h,p])=>'<div><b>'+h+'</b><p>'+p+'</p></div>').join('')+
  '</div><p class="small muted">The questions are original practice questions written for this site, in the style of Paper 1. They are not Cambridge questions. Recordings play from YouTube or from openly licensed archives.</p></section></article>';
}
function setupListening(){
 SIM_CLEAN.push(lpClean);
 document.querySelector('#lp-room').addEventListener('click',e=>{
  const s=e.target.closest('[data-lp-start]');
  if(s){lpBegin(s.dataset.lpStart,+s.dataset.area||0);return;}
 });
}
function lpBegin(mode,area){
 lpClean();
 LP.mode=mode;LP.at=0;LP.order={};LP.answers={};LP.plays={};LP.self={};LP.started=Date.now();
 LP.list=mode==='paper'?[...LP_PAPER]:LP_EXTRACTS.map((x,i)=>x.area===area?i:-1).filter(i=>i>=0);
 const room=document.querySelector('#lp-room');
 room.innerHTML='<div class="lp-bar"><div class="lp-bar-title"><b>'+(mode==='paper'?'Paper 1 · Listening':'Area '+area+' · '+lpArea(area).name)+'</b><span id="lp-progress"></span></div>'+
  '<nav class="lp-tabs" aria-label="Extracts">'+LP.list.map((x,i)=>'<button type="button" data-lp-go="'+i+'" style="--c:'+lpArea(LP_EXTRACTS[x].area).color+'">'+(i+1)+'</button>').join('')+'</nav>'+
  '<div class="lp-clock" id="lp-clock" aria-live="off"></div><button type="button" class="lp-finish" id="lp-finish">Finish and mark</button></div><div id="lp-sheet"></div>';
 room.classList.add('is-sitting');
 room.querySelector('.lp-tabs').onclick=e=>{const b=e.target.closest('[data-lp-go]');if(b){lpSave();lpShow(+b.dataset.lpGo);}};
 room.querySelector('#lp-finish').onclick=()=>{lpSave();lpResults();};
 const limit=mode==='paper'?75*60:0;
 const tick=()=>{
  const used=Math.floor((Date.now()-LP.started)/1000),left=limit-used,t=limit?Math.max(0,left):used,c=document.querySelector('#lp-clock');
  if(!c)return;
  c.textContent=(limit?'':'⏱ ')+String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0');
  c.classList.toggle('is-low',!!limit&&left<=300);
  if(limit&&left===0)c.textContent='Time’s up';
 };
 tick();LP.timer=setInterval(tick,1000);
 lpShow(0);
 room.scrollIntoView({block:'start'});
}

// ------------------------------------------------------------------ one extract
function lpShow(i){
 lpStop();
 LP.at=i;
 const xi=LP.list[i],x=LP_EXTRACTS[xi],a=lpArea(x.area),used=LP.plays[xi]||0,ans=LP.answers[xi]||{};
 document.querySelectorAll('[data-lp-go]').forEach((b,j)=>{b.setAttribute('aria-current',j===i?'step':'false');b.classList.toggle('is-done',!!LP.answers[LP.list[j]]&&Object.values(LP.answers[LP.list[j]]).some(v=>v!==''&&v!=null));});
 document.querySelector('#lp-progress').textContent='Extract '+(i+1)+' of '+LP.list.length;
 const sheet=document.querySelector('#lp-sheet');
 sheet.style.setProperty('--c',a.color);
 sheet.innerHTML='<section class="lp-stage"><div class="lp-stage-head"><p class="lp-kicker">Extract '+(i+1)+' · Area of study '+a.n+': '+a.name+'</p><h2>'+x.context+'</h2><p class="lp-marks">'+lpMarks(x)+' marks · played up to '+x.plays+' times</p></div>'+
  '<div class="lp-deck"><button type="button" class="lp-play" id="lp-play"><span class="lp-play-icon" aria-hidden="true"></span><span id="lp-play-label"></span></button>'+
  '<div class="lp-hearings" aria-label="Hearings used">'+Array.from({length:x.plays},(_,k)=>'<i class="'+(k<used?'used':'')+'"></i>').join('')+'</div>'+
  '<div class="lp-viz" aria-hidden="true">'+Array.from({length:32},(_,k)=>'<i style="--k:'+k+';--h:'+(30+k*23%70)+'%"></i>').join('')+'</div>'+
  '<div class="lp-media" id="lp-media"></div></div><p class="lp-status" id="lp-status" role="status"></p></section>'+
  (x.insert?'<section class="lp-insert"><p class="lp-kicker">Insert</p>'+x.insert+'</section>':'')+
  '<ol class="lp-questions">'+x.questions.map((q,k)=>lpQuestion(q,k,ans[k],xi+'-'+k)).join('')+'</ol>'+
  '<div class="lp-nav">'+(i>0?'<button type="button" class="secondary" data-lp-go="'+(i-1)+'">← Extract '+i+'</button>':'<span></span>')+(i<LP.list.length-1?'<button type="button" data-lp-go="'+(i+1)+'">Extract '+(i+2)+' →</button>':'<button type="button" id="lp-done">Finish and mark</button>')+'</div>';
 lpPlayLabel();
 sheet.querySelector('#lp-play').onclick=lpPlay;
 sheet.querySelector('.lp-nav').onclick=e=>{const b=e.target.closest('[data-lp-go]');if(b){lpSave();lpShow(+b.dataset.lpGo);scrollTo({top:document.querySelector('#lp-room').offsetTop});}if(e.target.id==='lp-done'){lpSave();lpResults();}};
 sheet.querySelectorAll('.lp-opts').forEach(g=>g.onclick=e=>{const b=e.target.closest('button');if(!b)return;g.querySelectorAll('button').forEach(o=>o.setAttribute('aria-pressed',String(o===b)));lpSave();});
 sheet.querySelectorAll('input,textarea').forEach(f=>f.oninput=lpSave);
}
function lpQuestion(q,k,v,key){
 const head='<div class="lp-q-head"><span class="lp-q-n">'+String.fromCharCode(97+k)+'</span><p>'+q.q+'</p><span class="lp-q-m">['+q.m+']</span></div>'+(q.score?'<div class="lp-score">'+xStaff(q.score)+'</div>':'');
 if(q.t==='mc')return '<li class="lp-q" data-q="'+k+'">'+head+'<div class="lp-opts" role="group">'+(LP.order[key]||=shuffle(q.opts.map((_,j)=>j))).map(j=>'<button type="button" data-opt="'+j+'" aria-pressed="'+(v===j)+'">'+q.opts[j]+'</button>').join('')+'</div></li>';
 if(q.t==='short')return '<li class="lp-q" data-q="'+k+'">'+head+'<input type="text" autocomplete="off" spellcheck="false" aria-label="Your answer" value="'+htmlEscape(v||'')+'"></li>';
 return '<li class="lp-q lp-desc" data-q="'+k+'">'+head+'<textarea rows="7" aria-label="Your answer" placeholder="Write one precise feature per sentence: melody, rhythm, texture, instruments, structure…">'+htmlEscape(v||'')+'</textarea></li>';
}
function lpSave(){
 const sheet=document.querySelector('#lp-sheet');if(!sheet)return;
 const xi=LP.list[LP.at],ans={};
 sheet.querySelectorAll('.lp-q').forEach(li=>{const k=+li.dataset.q,p=li.querySelector('[aria-pressed="true"]'),f=li.querySelector('input,textarea');ans[k]=p?+p.dataset.opt:f?f.value:'';});
 LP.answers[xi]=ans;
 const tab=document.querySelectorAll('[data-lp-go]')[LP.at];if(tab)tab.classList.toggle('is-done',Object.values(ans).some(v=>v!==''&&v!=null));
}

// ------------------------------------------------------------------ playing an extract
function lpPlayLabel(){
 const xi=LP.list[LP.at],x=LP_EXTRACTS[xi],used=LP.plays[xi]||0,label=document.querySelector('#lp-play-label'),btn=document.querySelector('#lp-play');
 if(!label)return;
 const playing=btn.classList.contains('is-playing');
 label.textContent=playing?'Stop':used>=x.plays?'No hearings left':used?'Play hearing '+(used+1)+' of '+x.plays:'Play the extract';
 btn.disabled=!playing&&used>=x.plays;
 document.querySelectorAll('.lp-hearings i').forEach((d,k)=>d.classList.toggle('used',k<used));
}
function lpStatus(t){const s=document.querySelector('#lp-status');if(s)s.textContent=t;}
function lpStop(){
 clearInterval(LP.poll);LP.poll=null;
 const p=LP.player;
 if(p){try{p.pauseVideo?p.pauseVideo():p.pause?.();}catch{}}
 document.querySelector('#lp-play')?.classList.remove('is-playing');
 document.querySelector('.lp-stage')?.classList.remove('is-playing');
 lpPlayLabel();
}
function lpPlay(){
 const btn=document.querySelector('#lp-play'),xi=LP.list[LP.at],x=LP_EXTRACTS[xi];
 if(btn.classList.contains('is-playing')){lpStop();return;}
 if((LP.plays[xi]||0)>=x.plays)return;
 lpStatus('Loading the recording…');
 const go=()=>{
  LP.plays[xi]=(LP.plays[xi]||0)+1;
  btn.classList.add('is-playing');document.querySelector('.lp-stage').classList.add('is-playing');lpPlayLabel();
  lpStatus('Hearing '+LP.plays[xi]+' of '+x.plays+'.');
  const startAt=Date.now(),len=(x.end-x.start)*1000;
  LP.poll=setInterval(()=>{
   let t=0;try{t=LP.player.getCurrentTime?LP.player.getCurrentTime():LP.player.currentTime;}catch{}
   if(t>=x.end-.15||Date.now()-startAt>len+15000){lpStop();lpStatus(LP.plays[xi]<x.plays?'Hearing '+LP.plays[xi]+' finished. Write what you can, then play it again.':'That was the last hearing. Finish your answers.');}
  },200);
 };
 if(x.yt)lpYouTube(x).then(p=>{if(LP.list[LP.at]!==xi)return;LP.player=p;p.seekTo(x.start,true);p.playVideo();go();}).catch(()=>lpStatus('The recording could not load. Check your connection, then try again.'));
 else{
  if(!(LP.player instanceof Audio)||LP.player._id!==x.rec){LP.player=new Audio(SR.MEDIA+x.rec+'.mp3');LP.player._id=x.rec;LP.player.preload='auto';}
  const p=LP.player;
  const start=()=>{p.currentTime=x.start;p.play().then(go).catch(()=>lpStatus('The recording could not play. Press play again.'));};
  if(p.readyState>=1)start();else{p.addEventListener('loadedmetadata',start,{once:true});p.addEventListener('error',()=>lpStatus('The recording could not load. Check your connection.'),{once:true});p.load();}
 }
}
function lpYouTube(x){
 if(!LP.ytReady)LP.ytReady=new Promise((res,rej)=>{
  if(window.YT?.Player)return res();
  window.onYouTubeIframeAPIReady=()=>res();
  const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';s.onerror=()=>{LP.ytReady=null;rej();};document.head.append(s);
 });
 return LP.ytReady.then(()=>new Promise((res,rej)=>{
  const host=document.querySelector('#lp-media');
  if(LP.player?.getVideoData&&LP.player._id===x.yt&&host.querySelector('iframe'))return res(LP.player);
  host.innerHTML='<div id="lp-yt"></div>';
  const p=new YT.Player('lp-yt',{host:'https://www.youtube-nocookie.com',videoId:x.yt,width:320,height:180,
   playerVars:{start:Math.floor(x.start),controls:0,disablekb:1,rel:0,playsinline:1,iv_load_policy:3,fs:0},
   events:{onReady:()=>{p._id=x.yt;res(p);},onError:()=>rej()}});
 }));
}

// ------------------------------------------------------------------ marking
const lpNorm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[’']/g,'');
function lpHits(text,groups){const t=lpNorm(text);return groups.map(g=>g.some(w=>t.includes(lpNorm(w))));}
function lpMark(q,v,selfTicks){
 if(q.t==='mc')return v===q.a?q.m:0;
 if(q.t==='short')return Math.min(q.m,lpHits(v,q.accept).filter(Boolean).length);
 const ticks=selfTicks||lpHits(v,q.keys||[]);
 return Math.min(q.m,ticks.filter(Boolean).length);
}
function lpResults(){
 lpStop();clearInterval(LP.timer);LP.timer=null;
 const room=document.querySelector('#lp-room');
 let got=0,max=0;
 const rows=LP.list.map((xi,i)=>{
  const x=LP_EXTRACTS[xi],ans=LP.answers[xi]||{},a=lpArea(x.area);let g=0;
  const qs=x.questions.map((q,k)=>{
   const v=ans[k],key=xi+'-'+k;
   if(q.t==='desc'&&!LP.self[key])LP.self[key]=lpHits(v,q.keys||[]);
   const m=lpMark(q,v,LP.self[key]);g+=m;
   const yours=q.t==='mc'?(v==null||v===''?'—':q.opts[v]):(v||'—');
   if(typeof recordAttempt==='function'&&v!==''&&v!=null)recordAttempt('Listening practice',x.context+' · '+q.q.replace(/<[^>]+>/g,''),q.t==='mc'?q.opts[v]:v,m,q.m,q.t==='mc'?q.opts[q.a]+'. '+(q.why||''):(q.ms||[]).join(' '),q.t==='desc');
   return '<li class="lp-r-q '+(m===q.m?'full':m?'part':'none')+'"><div class="lp-q-head"><span class="lp-q-n">'+String.fromCharCode(97+k)+'</span><p>'+q.q+'</p><span class="lp-q-m">'+m+'/'+q.m+'</span></div>'+
    '<p class="lp-yours"><span>Your answer</span> '+htmlEscape(yours)+'</p>'+
    (q.t==='mc'?'<p class="lp-ms"><span>Answer</span> '+q.opts[q.a]+(q.why?'. '+q.why:'')+'</p>':
     q.t==='short'?'<div class="lp-ms"><span>Mark scheme</span><ul>'+q.ms.map(p=>'<li>'+p+'</li>').join('')+'</ul>'+(q.why?'<p>'+q.why+'</p>':'')+'</div>':
     '<div class="lp-ms"><span>Mark scheme · tick each point you made (one mark each, up to '+q.m+')</span><ul class="lp-ticks">'+q.ms.map((p,j)=>'<li><label><input type="checkbox" data-tick="'+key+'" data-j="'+j+'"'+(LP.self[key][j]?' checked':'')+'> '+p+'</label></li>').join('')+'</ul>'+(q.model?'<p class="lp-model"><b>Model answer</b> '+q.model+'</p>':'')+'</div>')+'</li>';
  }).join('');
  got+=g;max+=lpMarks(x);
  return '<section class="lp-r-x" style="--c:'+a.color+'"><div class="lp-r-head"><p class="lp-kicker">Extract '+(i+1)+' · Area '+a.n+': '+a.name+'</p><h3>'+x.piece+'</h3><b class="lp-r-score">'+g+' / '+lpMarks(x)+'</b></div>'+(x.about?'<p class="small">'+x.about+'</p>':'')+'<p class="small muted">Recording: '+(x.credit||'')+'</p><ol>'+qs+'</ol></section>';
 }).join('');
 const pct=max?Math.round(got/max*100):0,mins=Math.round((Date.now()-LP.started)/60000);
 room.innerHTML='<section class="lp-result-head"><p class="lp-kicker">'+(LP.mode==='paper'?'Paper 1 · Listening':'Area practice')+' · marked</p><div class="lp-ring" style="--p:'+pct+'"><b>'+got+'</b><span>of '+max+'</span></div>'+
  '<p class="lp-lede">'+pct+'% in '+mins+' minute'+(mins===1?'':'s')+'. Short answers are marked by the key words in the mark scheme, so check any answer you think says the same thing in other words. For the descriptive answer, tick the points you really made and your total updates.</p>'+
  '<div class="lp-start"><button type="button" class="lp-go" id="lp-again">Try again</button><button type="button" class="secondary" id="lp-home">All listening practice</button></div></section>'+rows;
 room.classList.remove('is-sitting');
 room.querySelector('#lp-again').onclick=()=>lpBegin(LP.mode,LP_EXTRACTS[LP.list[0]].area);
 room.querySelector('#lp-home').onclick=()=>{room.outerHTML=listeningPage();setupListening();};
 room.onchange=e=>{const c=e.target.closest('[data-tick]');if(!c)return;LP.self[c.dataset.tick][+c.dataset.j]=c.checked;const [xi,k]=c.dataset.tick.split('-').map(Number);
  const sec=c.closest('.lp-r-x'),x=LP_EXTRACTS[xi],q=x.questions[k],m=lpMark(q,null,LP.self[c.dataset.tick]);c.closest('.lp-r-q').querySelector('.lp-q-m').textContent=m+'/'+q.m;
  const g=x.questions.reduce((s,qq,kk)=>s+lpMark(qq,(LP.answers[xi]||{})[kk],LP.self[xi+'-'+kk]),0);sec.querySelector('.lp-r-score').textContent=g+' / '+lpMarks(x);
  const all=LP.list.reduce((s,xx)=>s+LP_EXTRACTS[xx].questions.reduce((t,qq,kk)=>t+lpMark(qq,(LP.answers[xx]||{})[kk],LP.self[xx+'-'+kk]),0),0);
  room.querySelector('.lp-ring b').textContent=all;room.querySelector('.lp-ring').style.setProperty('--p',Math.round(all/max*100));};
 scrollTo({top:room.offsetTop});
}
