import { el, link, label, button, select, input, textarea, table, details, status } from './dom.mjs';
import { get, write, key } from './storage.mjs';
import { evidenceDesk } from './evidence.mjs';
import { documentSets } from '../subjects/history-mock-sources.js';
import { sources2028 } from '../subjects/history-2028-sources.js';
import { core, prescribed } from '../subjects/history-content.js';
import { studyTopics } from '../subjects/history-study.js';
import { paperOneMocks, paperFourMocks } from '../subjects/history-mocks.js';
import { gallerySources } from '../subjects/history-gallery-content.js';
const packs={...documentSets,...sources2028};
const titles=Object.fromEntries([...core.A,...core.B].map(([id,title])=>[id,title]));
function sourceDesk({mount}) {
  const state=get('fresh.history.0470.v1',{});
  const topic=select(Object.entries(packs).map(([id,pack])=>[id,pack.title]));
  const initial=new URLSearchParams(location.search).get('pack') || prescribed[state.course?.year]?.[state.course?.series]?.[state.course?.core];
  if (Object.hasOwn(packs,initial)) topic.value=initial;
  const question=select([]);
  const output=el('div');
  function draw() {
    const pack=packs[topic.value];
    const part=Number(question.value);
    const [points,prompt,answer]=pack.parts[part];
    output.replaceChildren(el('p',pack.background));
    evidenceDesk({subject:'history',id:'paper2-'+topic.value+'-'+part,
      sources:pack.sources.map(([origin,text,href],i)=>({id:String.fromCharCode(65+i),title:origin+' · adapted',text,href})),
      prompt:prompt+' ['+points+' marks]',mount:output});
    output.append(details('Check indicative marking guidance',answer));
  }
  function choose() {
    question.replaceChildren(...packs[topic.value].parts.map(([points,prompt],i)=>new Option(String.fromCharCode(97+i)+'. '+prompt+' ['+points+']',i)));
    const part=Number(new URLSearchParams(location.search).get('part'));
    if (Number.isInteger(part) && part>=0 && part<question.options.length) question.value=String(part);
    draw();
  }
  topic.addEventListener('change',choose);question.addEventListener('change',draw);choose();
  mount.append(label('Document pack',topic),label('Question',question),output);
}
const treaty='The total number of military effectives in the German Army shall not exceed one hundred thousand men, including officers and establishments of depots.\n\nThe Army shall be devoted exclusively to the maintenance of order within the territory and to the control of the frontiers.';
function archive({mount}) {
  const choice=select([['versailles','Versailles treaty signatures'],['usa','Migrant Mother · Dorothea Lange'],['league','Covenant of the League of Nations']]);
  const output=el('div');
  function show() {
    const item=gallerySources[choice.value];
    const figure=el('figure');
    const source=choice.value==='versailles'?'./media/versailles-signatures.webp':item.image;
    if (source) {
      const img=el('img');
      img.src=source; img.loading='lazy';
      img.alt=choice.value==='versailles'?'A page of handwritten signatures on the Treaty of Versailles dated 28 June 1919.':item.alt;
      const a=link('','');a.href=source;a.target='_blank';a.rel='noopener';a.setAttribute('aria-label','Open a larger archival image');a.append(img);figure.append(a);
    }
    const caption=el('figcaption',choice.value==='versailles'?'Treaty signatures, page 213 · Public domain · Wikimedia Commons':item.credit);
    if (choice.value==='versailles') caption.append(' · ',link('Image record','https://commons.wikimedia.org/wiki/File:Signatures_du_trait%C3%A9_de_Versailles_28_juin_1919_-_page_213.jpg'));
    figure.append(caption);
    output.replaceChildren(el('h4',item.title),figure,link('Open the source record',item.url),el('p',item.prompt));
    if (choice.value==='versailles') {
      output.append(el('h4','Article 160 · selected English text'),
        el('p','This transcription is from the treaty’s military clauses. The scan above shows a separate signature page.'),
        el('p',treaty,'sw-copy sw-source'));
    }
    if (choice.value==='league') output.append(el('p','The UN archive provides the Covenant’s English text. Read Articles 10 and 16 together and mark where the responsibilities differ.'));
  }
  choice.addEventListener('change',show);show();mount.append(label('Archival item',choice),output);
}
const events=[
  ['1936','German troops enter the Rhineland.','Rhineland remilitarised.','Germany takes a risk while Britain and France do not use force.','Rhineland'],
  ['September 1938','Britain, France, Germany and Italy agree at Munich.','The Sudetenland is transferred to Germany.','Czechoslovakia is not a signatory to the agreement determining the transfer.','Sudetenland'],
  ['March 1939','Britain subsequently guarantees Polish independence.','Germany occupies Prague.','The occupation undermines the idea that demands concerned only German-speaking areas.','Prague'],
  ['September 1939','Britain and France declare war on Germany.','Germany invades Poland.','The pact signed in August reduced Germany’s immediate risk of Soviet opposition.','Poland']
];
function timeline({mount}) {
  const picker=select(events.map(([date],i)=>[i,date]));
  const tracks=el('div');
  const figure=el('figure');
  const nodes=[['Rhineland',106,110],['Sudetenland',208,106],['Prague',255,134],['Poland',337,68]];
  const enabled=[['Diplomacy',1],['Territorial change',2],['Political decision',3]].map(([name,i])=>{
    const check=input('','checkbox');check.checked=true;check.addEventListener('change',draw);return {check,name,i};
  });
  function draw() {
    const event=events[Number(picker.value)];
    tracks.replaceChildren(table([['Track',event[0]],...enabled.filter(item=>item.check.checked).map(({name,i})=>[name,event[i]])]));
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox','0 0 430 205');svg.setAttribute('role','img');svg.setAttribute('aria-label',event[4]+' highlighted on a schematic map of Central Europe');
    const make=(tag,attrs)=>{
      const node=document.createElementNS(svg.namespaceURI,tag);
      Object.entries(attrs).forEach(([k,v])=>node.setAttribute(k,v));return node;
    };
    svg.append(make('path',{d:'M32 55L118 24L212 43L302 24L397 36L401 137L340 182L237 177L163 170L61 175Z',fill:'#dfc8a6',stroke:'#88674b'}));
    for (const [name,x,y] of nodes) {
      const current=name===event[4];
      svg.append(make('circle',{cx:x,cy:y,r:current?10:5,fill:current?'#883f2f':'#695741'}));
      const text=make('text',{x,y:y-15,'text-anchor':'middle','font-size':14,fill:'#30261e'});text.textContent=name;svg.append(text);
    }
    figure.replaceChildren(svg,el('figcaption','Schematic locations · '+event[0]+'. Positions are approximate and the outline does not represent national borders.'));
  }
  picker.addEventListener('change',draw);draw();
  const controls=el('div',undefined,'sw-controls');
  controls.append(label('Date',picker),...enabled.map(item=>label(item.name,item.check)));
  mount.append(controls,figure,tracks,details('Read the chronology as a list',table([['Date','Diplomacy','Territorial change','Political decision'],...events.map(event=>event.slice(0,4))])),
    link('Munich Agreement · Yale Avalon Project','https://avalon.law.yale.edu/imt/munich1.asp'),
    el('p','Reference for the 1938 territorial changes shown in the timeline.'));
}
function evidence({mount}) {
  const selector=select(Object.entries(studyTopics).map(([id])=>[id,titles[id]||id]));
  const query=input('','search');
  const output=el('ul',undefined,'sw-evidence');
  const cards=el('div');
  const name=key('history','evidence-cards');
  const saved=get(name,[]);
  function renderCards() {
    cards.replaceChildren(el('h4','Saved retrieval cards'));
    for (const card of saved) cards.append(details(card.prompt,card.answer+' — '+card.explanation));
  }
  function render() {
    const term=query.value.trim().toLowerCase();
    output.replaceChildren();
    const topic=selector.value;
    studyTopics[topic].forEach(({title,facts},section)=>{
      for (const fact of facts.filter(item=>[item.answer,item.explanation,item.prompt].join(' ').toLowerCase().includes(term))) {
        const row=el('li');
        const card={prompt:fact.prompt,answer:fact.answer,explanation:fact.explanation};
        row.append(el('strong',fact.answer),el('p',fact.explanation),link(title,'../subjects/history.html#history-topic-'+topic+'/section-'+(section+1)),
          button('Save retrieval card',event=>{
            if (!saved.some(item=>item.prompt===card.prompt)) {saved.push(card);write(name,saved);renderCards();}
            event.currentTarget.textContent='Card saved';
          },true));
        output.append(row);
      }
    });
    if (!output.childElementCount) output.append(el('li','No evidence matched this search.'));
  }
  selector.addEventListener('change',render);query.addEventListener('input',render);render();renderCards();
  mount.append(label('Topic',selector),label('Search evidence',query),output,cards);
}
function series({mount}) {
  const list=[];
  for (const [year,series] of Object.entries(prescribed)) {
    for (const [exam,choices] of Object.entries(series)) {
      for (const [option,topic] of Object.entries(choices)) list.push([year,exam,option,topic]);
    }
  }
  const year=select([['all','All available years'],...Object.keys(prescribed).map(value=>[value,value])]);
  const results=el('ul');
  function draw() {
    results.replaceChildren();
    for (const [y,exam,option,topic] of list.filter(([y])=>year.value==='all'||y===year.value)) {
      const row=el('li');
      row.append(el('strong',y+' · '+exam+' · Core '+option+' · '+titles[topic]),el('p','Notes and original source practice available.'),link('Open notes','../subjects/history.html#history-topic-'+topic),' · ',link('Open source practice','?subject=history&pack='+encodeURIComponent(topic)+'#paper2'));
      results.append(row);
    }
  }
  year.addEventListener('change',draw);draw();
  const coverage = [
    ['Practice paper','Available sets','Coverage'],
    ['Paper 1',String(paperOneMocks.length),'Core content and depth-study questions'],
    ['Paper 4',String(paperFourMocks.length),'Depth-study questions'],
    ['Paper 2',String(list.length/2),'Year-specific series and both Core options']
  ];
  mount.append(label('Exam year',year),results,table(coverage),link('Open all mock papers','../subjects/history.html#history-mocks'),link('Cambridge syllabus and assessment information','https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-igcse-history-0470/'));
}
export const historyTools={'history-sources':sourceDesk,archive,'history-timeline':timeline,'history-evidence':evidence,'history-series':series};
