import { pe } from './content-pe.mjs';
import { history } from './content-history.mjs';
import { language, literature } from './content-english.mjs';
import { el, link, label, button, input, status, details, table } from './dom.mjs';
import { get, write, key, download } from './storage.mjs';
import { evidenceDesk } from './evidence.mjs?v=numbered-lines';
import { listJump, backupPanel, planner, practiceSets, offlinePack, generics } from './shared-tools.mjs';

const all={pe,history,language,literature};
const names={pe:'PE',history:'History',language:'English Language',literature:'English Literature'};
const params=new URLSearchParams(location.search);
const selected=params.get('subject');
const subject=Object.hasOwn(all,selected)?selected:'pe';
const site=all[subject];
const byId=id=>document.getElementById(id);
const host=byId('sw-content');
const index=byId('sw-index');
const catalog=Object.entries(all).flatMap(([subject,data])=>data.groups.map(group=>({
  id:subject+'-'+group.id,context:names[subject],subject,group,title:group.title,url:'?subject='+subject+'#'+group.id,
  searchable:[group.title,group.intro,group.prompt,...(group.notes||[]).flat(),...(group.sources||[]).map(source=>source.title)].filter(Boolean).join(' ').toLowerCase()
})));
document.body.dataset.subject=subject;
document.title=site.title+' | Fresh';
byId('sw-code').textContent=site.code;
byId('sw-title').textContent=site.title;
byId('sw-intro').textContent=site.intro;
document.querySelector('[data-subject="'+subject+'"]').setAttribute('aria-current','page');
byId('sw-links').append(link('Subject home',site.home,'sw-button sw-secondary'),link('Continue studying',site.resume,'sw-button sw-secondary'),
  link('Exam practice',site.exam,'sw-button sw-secondary'));
const baseTools=generics();
const moduleLoaders={
  pe:()=>import('./tools-pe.mjs').then(module=>module.peTools),
  history:()=>import('./tools-history.mjs').then(module=>module.historyTools),
  language:()=>import('./tools-english.mjs?v=numbered-lines').then(module=>module.englishTools),
  literature:()=>import('./tools-english.mjs?v=numbered-lines').then(module=>module.englishTools)
};
const nativeResources = Object.entries(all).flatMap(([subject,data])=>data.resources.map(([title,url])=>({
  title,url,context:names[subject],searchable:title.toLowerCase()
})));
const query=byId('sw-search');
let revision=0;
let organised=false;
function addChecks(panel,group) {
  if(!group.checks?.length)return;
  const form=el('form');
  const selected=key(subject,'check:'+group.id);
  const current=get(selected,[]);
  group.checks.forEach(([prompt,options],i)=>{
    const box=el('fieldset');
    box.append(el('legend',prompt));
    options.forEach((choice,n)=>{
      const radio=input(String(n),'radio');radio.name='answer-'+i;radio.required=true;radio.checked=Number(current[i])===n&&current[i]!==undefined;
      const line=el('label',undefined,'sw-radio');line.append(radio,choice);box.append(line);
    });
    box.append(el('p',undefined,'sw-status'));form.append(box);
  });
  const submit=el('button','Check my answers');
  const total=status();
  form.append(submit,total);
  form.addEventListener('submit',event=>{
    event.preventDefault();
    const data=new FormData(form);
    const answers=group.checks.map((_,i)=>Number(data.get('answer-'+i)));
    let score=0;
    [...form.querySelectorAll('fieldset')].forEach((box,i)=>{
      const [,options,answer,why]=group.checks[i];
      const correct=answers[i]===answer;
      score+=Number(correct);
      box.lastElementChild.textContent=(correct?'Correct. ':'Check your answer: '+options[answer]+'. ')+why;
    });
    write(selected,answers);
    total.textContent=score+' / '+group.checks.length+' correct.';
  });
  panel.append(form);
}
function overview() {
  const panel=el('section',undefined,'sw-panel');
  panel.append(el('h2','Choose a study task'),
    listJump(catalog.filter(task=>task.subject===subject)),
    el('h3','More resources'),listJump(site.resources.map(([title,url])=>({title,url}))));
  host.replaceChildren(panel);
}
async function navigate(focus=false) {
  const active=++revision;
  const hash=location.hash.slice(1);
  const organise=byId('organise');
  organise.hidden=hash!=='organise';
  host.closest('.sw-shell').hidden=hash==='organise';
  byId('organise-link').toggleAttribute('aria-current',hash==='organise');
  if(hash==='organise'){
    if(!organised) {
      const target=byId('sw-organise');
      planner(target,catalog);practiceSets(target,catalog,params);backupPanel(target);organised=true;
    }
    if(focus)byId('organise-title').focus();
    return;
  }
  if(query.value.trim()){search();return;}
  const group=site.groups.find(item=>item.id===hash);
  index.replaceChildren(...site.groups.map(item=>{
    const a=link(item.title,'#'+item.id);
    if(item.id===hash)a.setAttribute('aria-current','location');
    return a;
  }));
  if(!group){overview();return;}
  const panel=el('section',undefined,'sw-panel');
  const title=el('h2',group.title);
  title.tabIndex=-1;
  panel.append(title);
  if(group.intro)panel.append(el('p',group.intro,'sw-prose'));
  if(group.table)panel.append(table(group.table));
  if(group.notes?.length) {
    const notes=el('div',undefined,'sw-grid');
    for(const [heading,text] of group.notes)notes.append(details(heading,text));
    panel.append(notes);
  }
  addChecks(panel,group);
  const tools=el('div');
  panel.append(tools);
  if(group.prompt||group.sources?.length) {
    evidenceDesk({subject,id:group.id,sources:group.sources||[],mode:subject==='language'?'sentence':'paragraph',prompt:group.prompt,mount:panel});
  }
  if(group.examples?.length) {
    const worked=el('section',undefined,'sw-optional');
    worked.append(el('h3','Compare worked examples'));
    for(const [name,text] of group.examples)worked.append(details(name,text));
    panel.append(worked);
  }
  const actions=el('div',undefined,'sw-actions sw-no-print');
  actions.append(button('Focus mode',event=>event.currentTarget.setAttribute('aria-pressed',String(panel.classList.toggle('sw-focused'))),true),
    button('Print this activity',()=>window.print(),true),
    button('Download for offline study',()=>{
      const tables=[...tools.querySelectorAll('table')].map(item=>[...item.rows].map(row=>[...row.cells].map(cell=>cell.textContent)));
      const extra=[...tools.querySelectorAll('h3,h4,p,figcaption,details > summary')].filter(item=>!item.closest('.sw-view,[role=status]')).map(item=>item.textContent.trim()).filter(Boolean).slice(0,30);
      const snapshot={...group,table:group.table||tables[0],
        notes:[...(group.notes||[]),...(extra.length?[['Interactive activity notes',extra.join('\n')]]:[])]};
      download(group.id+'.html',offlinePack(group.title,[{title:group.title,subject:names[subject],group:snapshot}],true),'text/html');
    },true),
    link('Report an issue','https://github.com/206713-dotcom/fresh/issues/new?title='+encodeURIComponent('Fresh '+names[subject]+' · '+group.id)));
  panel.append(actions);
  host.replaceChildren(panel);
  if(focus)title.focus();
  if(!group.tool)return;
  try {
    const run=baseTools[group.tool] || (await moduleLoaders[subject]())[group.tool];
    if(active!==revision)return;
    if(!run)throw new Error('Missing tool');
    run({mount:tools,subject,id:group.id,group});
  } catch(error) {
    if(active===revision)tools.replaceChildren(el('p','This interactive tool could not be loaded. Try reloading the page.'),link('Return to the subject site',site.home));
    console.error(error);
  }
}
function search() {
  revision++;
  const value=query.value.trim().toLowerCase();
  if(!value){navigate();return;}
  byId('organise').hidden=true;
  host.closest('.sw-shell').hidden=false;
  const matches=[...catalog,...nativeResources].filter(task=>value.split(/\s+/).every(word=>(task.context.toLowerCase()+' '+task.searchable).includes(word)));
  const panel=el('section',undefined,'sw-panel');
  panel.append(el('h2','Search results'),el('p',matches.length+' matching tasks across Fresh.'));
  if(matches.length)panel.append(listJump(matches));
  host.replaceChildren(panel);
}
query.addEventListener('input',search);
window.addEventListener('hashchange',()=>{query.value='';navigate(true);});
navigate(Boolean(location.hash));
