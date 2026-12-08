import { el, link, label, button, input, select, textarea, status, details } from './dom.mjs';
import { get, write, key, collect, restore, download, subjects } from './storage.mjs';

export function listJump(tasks) {
  const list=el('ul');
  for (const task of tasks) {
    const row=el('li');
    row.append(link(task.title,task.url));
    if(task.context) row.append(' · '+task.context);
    list.append(row);
  }
  return list;
}

const safe=text=>String(text??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
export function offlinePack(title,tasks,answers=false) {
  const blocks=tasks.map(({title,group={},subject})=>{
    const {intro,prompt,sources=[],notes=[],checks=[],examples=[],table=[]}=group;
    const paragraphs=[intro,prompt,...sources.map(source=>source.title+'\n'+source.text),...notes.map(([a,b])=>a+'\n'+b)].filter(Boolean);
    return '<article><h2>'+safe(title)+'</h2><p>'+safe(subject)+'</p>'+paragraphs.map(p=>'<p>'+safe(p)+'</p>').join('')+
      (table.length?'<table>'+table.map(row=>'<tr>'+row.map(cell=>'<td>'+safe(cell)+'</td>').join('')+'</tr>').join('')+'</table>':'')+
      checks.map(([prompt,options,answer,explanation])=>'<p>'+safe(prompt)+'</p><ol>'+options.map(option=>'<li>'+safe(option)+'</li>').join('')+'</ol>'+
        (answers?'<p><strong>Answer:</strong> '+safe(options[answer])+' · '+safe(explanation)+'</p>':'')).join('')+
      (answers?examples.map(([a,b])=>'<p><strong>'+safe(a)+'</strong> '+safe(b)+'</p>').join(''):
        '<p class="lines">Your reasoning:</p>')+'</article>';
  }).join('');
  return '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+safe(title)+'</title>'+
    '<style>body{font:1rem/1.6 system-ui;color:#20352e;margin:2rem auto;max-width:62ch;padding:1rem}article{border-top:1px solid;margin:1.5rem 0;break-inside:avoid}p{white-space:pre-wrap}.lines{min-height:5rem;border-bottom:1px solid}td{padding:.35rem;border:1px solid #999} @media print{body{margin:0;max-width:none}}</style>'+
    '<h1>'+safe(title)+'</h1><p>Fresh · Original study practice. Interactive tools and video are available in the online workspace.</p>'+blocks+'</html>';
}

export function backupPanel(mount) {
  const controls=el('div',undefined,'sw-controls');
  const values=[...subjects,'shared'];
  const checkboxes=values.map(subject=>{
    const field=input(subject,'checkbox');field.checked=true;controls.append(label(subject==='shared'?'Planner and shared tools':subject==='language'?'English Language':subject==='literature'?'English Literature':subject==='pe'?'PE':'History',field));return field;
  });
  const chosen=()=>checkboxes.filter(field=>field.checked).map(field=>field.value);
  const notice=status();
  const file=input('','file');file.accept='.json,application/json';file.hidden=true;
  const actions=el('div',undefined,'sw-actions');
  actions.append(button('Export selected study work',()=>{
    try{
      const bundle=collect(chosen());
      download('fresh-study-backup.json',JSON.stringify(bundle,null,2),'application/json');
      notice.textContent=Object.keys(bundle.records).length+' records exported.';
    }catch{notice.textContent='Browser storage could not be read.';}
  }),button('Restore selected study work',()=>file.click(),true));
  file.addEventListener('change',async()=>{
    const selected=file.files[0];file.value='';if(!selected)return;
    try{
      if(selected.size>8*1024*1024) throw new Error('The backup exceeds the supported size.');
      const bundle=JSON.parse(await selected.text());
      if (!confirm('Replace matching records for the selected subjects on this device?')) return;
      const count=restore(bundle,chosen());
      notice.textContent=count+' records restored.';
      if (count) location.reload();
    }catch(error){notice.textContent=error instanceof SyntaxError?'Choose a readable Fresh Study backup.':error.message;}
  });
  mount.append(el('h3','Back up study work'),el('p','Save an offline copy of your drafts, progress, annotations, exams, and selected planner records. Restore replaces matching records in the selected subjects.'),controls,actions,file,notice);
}

export function planner(mount,catalog) {
  const examKey=key('shared','calendar');
  const dates=get(examKey,[]);
  const tasks=select(catalog.map(task=>[task.id,task.context+' · '+task.title]));
  const date=input('','date');date.required=true;
  const duration=input('20','number');duration.min='5';duration.max='120';duration.step='5';duration.required=true;
  const timer=el('form',undefined,'sw-controls');
  const submit=el('button','Add study session');
  const list=el('ul');
  const notice=status();
  function render() {
    list.replaceChildren();
    dates.sort((a,b)=>a.date.localeCompare(b.date));
    dates.forEach(item=>{
      const task=catalog.find(task=>task.id===item.id);
      if(!task)return;
      const row=el('li');const complete=input('','checkbox');complete.checked=Boolean(item.done);
      complete.addEventListener('change',()=>{item.done=complete.checked;write(examKey,dates);});
      row.append(el('strong',item.date+' · '+item.duration+' min '),link(task.title,task.url),
        label('Session completed',complete),button('Remove session',()=>{
          dates.splice(dates.indexOf(item),1);write(examKey,dates);render();tasks.focus();
        },true));
      list.append(row);
    });
    if(!list.childElementCount)list.append(el('li','Your study sessions will appear here.'));
  }
  timer.append(label('Topic to study',tasks),label('Session date',date),label('Minutes',duration),submit);
  timer.addEventListener('submit',event=>{
    event.preventDefault();
    dates.push({id:tasks.value,date:date.value,duration:Number(duration.value)});
    notice.textContent=write(examKey,dates)?'Session saved.':'Session is available for this visit.';
    render();
  });
  const exams=el('div',undefined,'sw-controls');
  const deadlineKey=key('shared','exam-dates');
  const examDates=get(deadlineKey,{});
  for(const subject of subjects){
    const field=input(examDates[subject]||'','date');
    field.addEventListener('change',()=>{examDates[subject]=field.value;write(deadlineKey,examDates);});
    exams.append(label((subject==='pe'?'PE':subject[0].toUpperCase()+subject.slice(1))+' exam date',field));
  }
  const follow=el('ul');
  for(const task of catalog) {
    const data=get(key(task.subject,'task:'+task.group?.id),{});
    if(data.draft?.trim()&&!data.reviewed){const row=el('li');row.append(link('Review draft · '+task.title,task.url));follow.append(row);}
  }
  const peMistakes=Object.keys(get('fresh:pe:quiz-mistakes',{})).length;
  const history=get('fresh.history.0470.v1',{});
  const historyDue=Object.values(history.flashcardRatings||{}).filter(card=>card?.due<=Date.now()).length;
  const historyMisses=Object.keys(history.quizMistakes||{}).length;
  for (const [count,title,href] of [
    [peMistakes,'PE quiz mistakes','../subjects/physical-education/quiz.html?review=1'],
    [historyDue,'History flashcards due','../subjects/history.html#history-flashcards/due'],
    [historyMisses,'History quiz mistakes','../subjects/history.html#history-quiz/missed']
  ]) {
    if(count){const row=el('li');row.append(link(count+' '+title,href));follow.append(row);}
  }
  if (!follow.childElementCount) follow.append(el('li','Unreviewed workspace drafts and due practice appear here.'));
  render();mount.append(el('h3','Exam dates'),exams,el('h3','Study calendar'),timer,notice,list,el('h3','Unfinished review'),follow);
}

export function practiceSets(mount,catalog,params) {
  const builder=el('fieldset');
  builder.append(el('legend','Choose exact tasks for a shared practice set'));
  const eligible=catalog.filter(task=>task.group&&(task.group.prompt||task.group.checks));
  const selected=new Set((params.get('set')||'').split(',').slice(0,30));
  const list=el('div',undefined,'sw-grid');
  eligible.forEach(task=>{
    const box=input(task.id,'checkbox');box.checked=selected.has(task.id);
    box.addEventListener('change',()=>{if(box.checked)selected.add(task.id);else selected.delete(task.id);});
    list.append(label(task.context+' · '+task.title,box));
  });
  const report=status();
  const output=el('div');
  const active=()=>[...selected].map(id=>eligible.find(task=>task.id===id)).filter(Boolean).slice(0,30);
  function render() {
    const picked=active();
    if(!picked.length){report.textContent='Choose at least one task.';output.replaceChildren();return;}
    const url=new URL(location.href);
    url.searchParams.set('set',picked.map(task=>task.id).join(','));
    url.hash='organise';
    output.replaceChildren(link('Open shareable practice set',url.href),
      listJump(picked.map(task=>({...task,context:task.context}))));
    report.textContent=picked.length+' selected tasks.';
  }
  const actions=el('div',undefined,'sw-actions');
  actions.append(button('Create practice link',render),button('Download questions for offline study',()=>{
    const tasks=active();if(!tasks.length){render();return;}
    download('fresh-practice.html',offlinePack('Fresh practice set',tasks), 'text/html');
  },true),button('Download answer sheet',()=>{
    const tasks=active();if(!tasks.length){render();return;}
    download('fresh-practice-answers.html',offlinePack('Fresh practice answers',tasks,true),'text/html');
  },true));
  builder.append(list,actions,report,output);
  mount.append(el('h3','Teacher practice sets'),builder);
  if(active().length)render();
}

export function generics() {
  function namedPlan({mount,subject,id,group},configs) {
    const storage=key(subject,id+'-plan');
    const fieldset=el('div');
    const selector=select(configs.map(([name])=>[name,name]));
    const records=get(storage,{});
    const notice=status();
    function render() {
      fieldset.replaceChildren();
      const fields=configs.find(([name])=>name===selector.value)[1];
      const saved=records[selector.value]||{};
      for(const name of fields){
        const answer=textarea(saved[name]||'',3);
        answer.addEventListener('input',()=>{
          (records[selector.value]??={})[name]=answer.value;
          notice.textContent=write(storage,records)?'Plan saved.':'Plan available this visit.';
        });
        fieldset.append(label(name,answer));
      }
    }
    selector.addEventListener('change',render);render();
    mount.append(label(group.title,selector),fieldset,notice,button('Download plan',()=>download(id+'-plan.txt',
      Object.entries(records[selector.value]||{}).map(([name,value])=>name+'\n'+value).join('\n\n')),true));
  }
  return {
    argument:context=>namedPlan(context,[['Argument 1',['Claim or thesis','Supporting detail and reference','Counterevidence or limitation','How the evidence changes your judgment','Bibliography or linked moment']],['Argument 2',['Claim or thesis','Supporting detail and reference','Counterevidence or limitation','How the evidence changes your judgment','Bibliography or linked moment']]]),
    composition:context=>namedPlan(context,[['Narrative',['Opening situation','Escalation and turning point','Change of focus or pace','Ending and connection to the opening']],['Description',['First impression','Change of focus','Sensory detail','Deliberate final image']]]),
    paragraphs:context=>namedPlan(context,[['Essay outline',['Thesis','Paragraph 1: establish the reading','Paragraph 2: extend or test it','Paragraph 3: refine the judgment','Do two paragraphs repeat a point?']]]),
    rank:({mount,subject,id,group})=>{
      const storage=key(subject,id+'-rank');
      const value=get(storage,group.factors);
      const list=el('ol');
      const notice=status();
      function render() {
        list.replaceChildren(...value.map((factor,i)=>{
          const item=el('li',factor+' ');
          for(const [direction,offset] of [['up',-1],['down',1]]){
            const move=button('Move '+factor+' '+direction,()=>{
              [value[i],value[i+offset]]=[value[i+offset],value[i]];
              write(storage,value);render();list.children[i+offset].querySelector('button:not(:disabled)')?.focus();
              notice.textContent=factor+' is now position '+(i+offset+1)+'.';
            },true);
            move.disabled=i+offset<0||i+offset>=value.length;item.append(move);
          }
          return item;
        }));
      }
      render();mount.append(list,notice);
    },
    timer:({mount,subject,id})=>{
      const storage=key(subject,id+'-timer');
      const text=status();
      const clock=el('p');clock.setAttribute('role','timer');clock.setAttribute('aria-label','Reading time left');
      let interval;
      function update(){
        const until=get(storage,0);
        const seconds=Math.max(0,Math.ceil((until-Date.now())/1000));
        clock.textContent=Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
        if(seconds===30)text.textContent='Thirty seconds of reading time remain.';
        if(!seconds){clearInterval(interval);if(until)text.textContent='Reading time is up. Start your response.';}
        if(!mount.isConnected)clearInterval(interval);
      }
      const begin=button('Start two-minute reading timer',()=>{
        write(storage,Date.now()+120000);text.textContent='Two-minute reading timer started.';
        clearInterval(interval);interval=setInterval(update,1000);update();
      });
      if(get(storage,0)>Date.now())interval=setInterval(update,1000);
      clock.textContent='2:00';if(interval)update();
      mount.append(begin,clock,text);
    }
  };
}
