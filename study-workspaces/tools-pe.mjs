import { el, label, button, select, input, link, table, details, status } from './dom.mjs';
import { get, write, key } from './storage.mjs';
import { sets } from '../subjects/physical-education/mock-data.mjs';
import { units } from '../subjects/physical-education/question-bank.mjs';

const ns = 'http://www.w3.org/2000/svg';
function svg(tag, attrs) {
  const node = document.createElementNS(ns,tag);
  for (const [name,value] of Object.entries(attrs)) node.setAttribute(name,value);
  return node;
}
const movementData = {
  Throw:[
    ['Ready','Elbow flexed; the ball is near the chest.',[85,40,130,91,137,45]],
    ['Push','Active elbow extension; the triceps is the agonist.',[85,40,146,64,193,46]],
    ['Release','The hands continue forward as the ball leaves them.',[85,40,149,42,216,38]]
  ],
  Jump:[
    ['Prepare','Hip and knee flexion lower the body.',[92,35,143,71,134,130]],
    ['Take-off','The quadriceps help extend the knee. The ground reaction force acts upward.',[90,30,110,79,137,129]],
    ['Land','The hips and knees flex as the body absorbs the landing.',[95,35,143,77,135,131]]
  ],
  'Change of direction':[
    ['Approach','The athlete prepares to brake before planting a foot.',[84,35,112,79,146,132]],
    ['Plant','The athlete applies force against the ground to change velocity.',[94,34,127,76,176,129]],
    ['Drive','The athlete pushes off toward the new direction.',[105,30,119,77,147,129]]
  ],
  'Sprint start':[
    ['Set','The legs are flexed in the starting position.',[82,37,130,83,172,129]],
    ['Drive','The legs extend and push back against the blocks.',[96,37,115,77,170,128]],
    ['Step','One leg moves forward to prepare for the first ground contact.',[104,34,160,67,184,118]]
  ]
};
const clips = [
  ['Sprint start trial A','sprint-narrow.mp4','Effect-of-a-Wide-Stance-on-Block-Start-Performance-in-Sprint-Running-pone.0142230.s001.ogv','Otsuka, Kurihara and Isaka · CC BY 4.0'],
  ['Sprint start trial B','sprint-wide.mp4','Effect-of-a-Wide-Stance-on-Block-Start-Performance-in-Sprint-Running-pone.0142230.s002.ogv','Otsuka, Kurihara and Isaka · CC BY 4.0'],
  ['Long jump motion study','long-jump.mp4','Saut_en_longueur_par_Sweeney_(champion_americain)_%C3%A0_la_station_physiologique_(1900).webm','Étienne-Jules Marey · Public domain'],
  ['Basketball passing and changes of direction','basketball-play.mp4','Basketpass.webm','Benoît Prieur · CC0']
];
function trace(host, title) {
  const figure = el('figure');
  const drawing = svg('svg',{viewBox:'0 0 260 155',role:'img','aria-label':title});
  const baseline=svg('path',{d:'M15 140 H245',stroke:'#687b69',fill:'none'});
  const line=svg('polyline',{fill:'none',stroke:'#2d674c','stroke-width':9,'stroke-linecap':'round','stroke-linejoin':'round'});
  const joint=svg('circle',{r:7,fill:'#a15128'});
  drawing.append(baseline,line,joint);
  const caption=el('figcaption');
  figure.append(drawing,caption);
  host.append(figure);
  return ([phase,note,points])=>{
    line.setAttribute('points',points.reduce((text,value,i)=>text+value+(i%2?' ':','),''));
    joint.setAttribute('cx',points[2]); joint.setAttribute('cy',points[3]);
    caption.textContent=phase+' · '+note;
  };
}
function movement({ mount }) {
  const stage=el('div',undefined,'sw-grid');
  const action = select(Object.keys(movementData).map(name=>[name,name]));
  const comparison=select(Object.keys(movementData).map(name=>[name,name]));
  comparison.value='Jump';
  const phase=input('0','range'); phase.min='0'; phase.max='2'; phase.step='1';
  const drawFirst=trace(stage,'Selected movement trace');
  const drawSecond=trace(stage,'Comparison movement trace');
  function draw() {
    const steps=movementData[action.value];
    drawFirst(steps[Number(phase.value)]);
    drawSecond(movementData[comparison.value][Number(phase.value)]);
    phase.setAttribute('aria-valuetext',steps[Number(phase.value)][0]);
  }
  [action,comparison,phase].forEach(control=>control.addEventListener('input',draw));
  const controls=el('div',undefined,'sw-controls');
  controls.append(label('Movement',action),label('Compare with',comparison),label('Phase',phase));
  mount.append(controls,stage);
  draw();
  const videos=el('div',undefined,'sw-grid');
  for (const [title,file,commons,credit] of clips) {
    const pane=el('figure');
    const video=el('video');
    video.src='./media/'+file; video.preload='none'; video.controls=true; video.playsInline=true; video.width=400;
    video.setAttribute('aria-label',title);
    const caption=el('figcaption',title+' · Original research footage, muted and transcoded · ');
    caption.append(link(credit,'https://commons.wikimedia.org/wiki/File:'+commons));
    pane.append(video,caption); videos.append(pane);
  }
  const speed=select([['1','Normal speed'],['0.5','Half speed'],['0.25','Quarter speed']]);
  speed.addEventListener('change',()=>videos.querySelectorAll('video').forEach(video=>{video.playbackRate=Number(speed.value);}));
  mount.append(el('h3','Compare recorded performances'),el('p','Compare the two sprint starts. For the long jump, find the take-off and landing. For basketball, follow one player and identify when the player changes direction to receive or defend a pass. The traces above offer a simpler view of each movement.'),label('Playback speed',speed),videos);
}
function levers({mount}) {
  const values=['Effort','Fulcrum','Load'];
  const choices=values.map((name,index)=>{const control=select(values.map(value=>[value,value]));control.value=name;return control;});
  const output=status();
  const picture=el('ol',undefined,'sw-lever');
  function update() {
    const order=choices.map(control=>control.value);
    picture.replaceChildren(...order.map(value=>el('li',value)));
    const classification={Fulcrum:'First class',Load:'Second class',Effort:'Third class'};
    output.textContent=new Set(order).size===3?classification[order[1]]+' · '+order[1]+' is in the middle.':'Place each of the three parts exactly once.';
  }
  const form=el('div',undefined,'sw-controls');
  choices.forEach((choice,index)=>{choice.addEventListener('change',update);form.append(label('Position '+(index+1),choice));});
  mount.append(form,picture,output,details('Sporting examples','Head extension can illustrate a first-class lever, rising onto the toes a second-class lever, and a biceps curl a third-class lever.'));
  update();
}
function training({mount}) {
  const record=key('pe','training');
  const saved=get(record,{method:'Intervals',work:'20',rest:'20',progress:'',measure:''});
  const method=select(['Intervals','Continuous','Fartlek'].map(name=>[name,name]));
  method.value=saved.method;
  const work=input(saved.work,'number');work.min='5';work.max='3600';
  const rest=input(saved.rest,'number');rest.min='0';rest.max='3600';
  const progress=input(saved.progress);const measure=input(saved.measure);
  const output=status();
  const form=el('form',undefined,'sw-controls');
  const submit=el('button','Compare my plan');
  form.append(label('Training method',method),label('Work, seconds',work),label('Recovery, seconds',rest),
    label('Progression',progress),label('Monitoring measure',measure),submit);
  form.addEventListener('submit',event=>{
    event.preventDefault();
    const value={method:method.value,work:work.value,rest:rest.value,progress:progress.value,measure:measure.value};
    write(record,value);
    output.textContent=value.method==='Intervals' && Number(value.rest)>0 ?
      'Intervals can match the repeat-effort demands. Check that the movement and recovery also resemble the rallies.' :
      'This could help general conditioning. To target repeated rallies, explain how the work and recovery mirror court movement.';
    if (!value.progress.trim() || !value.measure.trim()) output.textContent+=' Add a way to progress and monitor the session.';
  });
  mount.append(form,output,details('Compare two defensible sessions','Use brief repeated court movements with standard rest to work on rally-specific fatigue. Use a continuous lower-intensity session to develop base endurance if the player is returning to regular exercise. Choose according to the evidence.'));
}
function numericResult(value) {
  const match=/^\s*(-?\d+(?:\.\d+)?)\s*(.*)$/.exec(value);
  return match?[Number(match[1]),match[2].toLowerCase().trim()]:null;
}
function coursework({mount}) {
  const saved=get('fresh:pe:coursework-plan:v1',{});
  const trials=get('fresh:pe:coursework-trials',{});
  const sampleGroups={
    Games:['Association Football','Badminton','Basketball','Baseball, Rounders or Softball','Cricket','Golf','Handball','Hockey','Lacrosse','Netball','Rugby League or Rugby Union','Squash','Table Tennis','Tennis','Volleyball'],
    Swimming:['Competitive Swimming','Life Saving or Personal Survival','Water Polo'],
    Athletics:['Cross-Country Running','Cycling','Rowing and Sculling','Track and Field Athletics','Weight Training for Fitness'],
    Gymnastics:['Artistic Gymnastics (Floor and Vault) or Rhythmic Gymnastics','Individual Figure Skating','Trampolining'],
    Dance:['Dance'], Outdoor:['Canoeing','Hill Walking or Orienteering','Horse Riding','Mountain Biking','Rock Climbing','Sailing','Skiing or Snowboarding','Windsurfing'],
    Combat:['Judo or Taekwondo']
  };
  const activities=new Map(Object.entries(sampleGroups).flatMap(([category,values])=>values.map(value=>[value,category])));
  const left=Array.from({length:4},(_,i)=>saved['activity-'+i]||'');
  const record=key('pe','plan-comparison');
  const right=get(record,left);
  const options=[['','Choose activity'],...[...activities].map(([name,category])=>[name,name+' · '+category])];
  const year=select(['2025','2026','2027','2028'].map(value=>[value,value]));year.value=saved.year||'2027';
  const reference=link('Check Cambridge’s published syllabus','');
  function updateYear() { reference.href=year.value<'2027'?'https://www.cambridgeinternational.org/Images/664604-2025-2026-syllabus.pdf':'https://www.cambridgeinternational.org/Images/721298-2027-2028-syllabus.pdf'; }
  year.addEventListener('change',updateYear);updateYear();
  const score=status();
  const compare=el('div',undefined,'sw-grid');
  const panelA=el('div',undefined,'sw-source'); const panelB=el('div',undefined,'sw-source');
  const list=el('ol');
  left.forEach(name=>list.append(el('li',name||'Unselected')));
  panelA.append(el('h4','Saved plan'),list);
  panelB.append(el('h4','Alternative plan'));
  const picks=left.map((_,index)=>{
    const field=select(options);field.value=right[index]||'';panelB.append(label('Alternative activity '+(index+1),field));return field;
  });
  function qualification(values) {
    const names=values.filter(Boolean);
    const count=new Set(names.map(name=>activities.get(name))).size;
    return names.length+' activities · '+count+' categories · '+(names.length===4&&count>=2&&new Set(names).size===4?'meets the activity combination rules':'check four different activities from at least two categories');
  }
  function update() {
    const selected=picks.map(field=>field.value);
    score.textContent='Saved: '+qualification(left)+' / Alternative: '+qualification(selected);
    write(record,selected);
  }
  picks.forEach(field=>field.addEventListener('change',update));update();
  compare.append(panelA,panelB);
  mount.append(label('Exam year',year),reference,compare,score,el('p','Confirm school facilities, equipment, evidence requirements and assessment dates before replacing an activity.'),
    link('Open coursework planner and teacher check-in','../subjects/physical-education/coursework.html'));
  const rows=Object.entries(trials);
  if (!rows.length) {mount.append(el('p','Save repeat measurements in the coursework planner to see a trend here.'));return;}
  const pick=select(rows.map(([id])=>[id,id.slice(id.indexOf(':')+1)]));
  const output=el('div');
  function show() {
    const values=trials[pick.value];
    output.replaceChildren(table([['Date','Result and unit','Conditions'],...values.map(entry=>[entry.date,entry.result,entry.conditions])]));
    const numbers=values.map(entry=>numericResult(entry.result));
    if (numbers.every(value=>value&&value[1]===numbers[0][1])) {
      const canvas=svg('svg',{viewBox:'0 0 500 140',role:'img','aria-label':'Measurement trend; exact values are in the table'});
      const max=Math.max(...numbers.map(([value])=>value)),min=Math.min(...numbers.map(([value])=>value));
      const points=numbers.map(([value],i)=>[30+440*i/Math.max(1,numbers.length-1),110-80*(value-min)/Math.max(1e-6,max-min)]);
      canvas.append(svg('polyline',{points:points.map(point=>point.join(',')).join(' '),stroke:'#2d674c',fill:'none','stroke-width':4}));
      points.forEach(([x,y])=>canvas.append(svg('circle',{cx:x,cy:y,r:5,fill:'#a15128'})));
      const figure=el('figure');figure.append(canvas,el('figcaption','All plotted measurements use '+(numbers[0][1]||'the same unspecified unit')+'.'));output.append(figure);
    } else output.append(el('p','Use a consistent numerical result and unit, such as 18.4 s, to plot a trend.'));
    if (new Set(values.map(item=>item.conditions.toLowerCase().trim())).size>1) output.append(el('p','Recorded test conditions differ. Check comparability before interpreting changes.'));
  }
  pick.addEventListener('change',show);show();
  mount.append(el('h3','Repeat measurements'),label('Activity measurements',pick),output);
}
function mocks({mount}) {
  const picker=select(Object.entries(sets).map(([id,{label}])=>[id,label]));
  const output=el('div');
  function render() {
    const set=sets[picker.value];
    const list=el('ul');
    const last=get('fresh:pe:paper1:'+picker.value,{});
    const rows=set.questions.map((question,index)=>[String(index+1),units[question.unit].title,question.skill,String(question.points.length)]);
    set.questions.forEach((question,index)=>{
      const category=last?.feedback?.[index];
      if (!category) return;
      const row=el('li');
      const href={calculation:'?subject=pe#data',concept:'../subjects/physical-education/learn.html#lesson-'+(question.unit+1)}[category]||
        '../subjects/physical-education/written.html?lesson='+question.unit;
      row.append(link('Question '+(index+1)+' · '+question.skill,href));
      list.append(row);
    });
    output.replaceChildren(table([['Question','Lesson','Skill','Marks'],...rows]),
      link('Open this practice set','../subjects/physical-education/mock.html?set='+picker.value,'sw-button'));
    if (list.childElementCount) output.append(el('h4','Drills from your recent feedback'),list);
  }
  picker.addEventListener('change',render);render();mount.append(label('Practice set',picker),output);
}
const diagrams={
  Joint:['Bone','Cartilage','Synovial fluid','Ligament'],
  Lever:['Fulcrum','Effort','Load'],
  Breathing:['Airways','Alveoli','Lung capillaries'],
  Circulation:['Heart','Arteries','Capillaries','Veins'],
  Arousal:['Arousal increases','Optimum performance','Excessive arousal']
};
const anatomy = {
  Joint: {
    shapes:[['path',{d:'M48 65 H166 Q202 65 223 97 Q200 123 165 123 H48Z',fill:'#d3ad78'}],
      ['path',{d:'M472 65 H354 Q318 65 297 97 Q320 123 355 123 H472Z',fill:'#d3ad78'}],
      ['path',{d:'M214 79 Q237 97 214 114 M305 79 Q282 97 305 114',stroke:'#5c8f7a','stroke-width':9,fill:'none'}],
      ['ellipse',{cx:260,cy:98,rx:24,ry:18,fill:'#acc8df'}],
      ['path',{d:'M175 69 Q257 15 344 69',stroke:'#94613e','stroke-width':8,fill:'none'}]],
    marks:[[99,89],[221,81],[260,104],[343,60]]
  },
  Breathing: {
    shapes:[['path',{d:'M260 13V49 M260 49L203 75 M260 49L317 75',stroke:'#567768','stroke-width':11,fill:'none'}],
      ['ellipse',{cx:187,cy:90,rx:72,ry:45,fill:'#ddb0a7'}],['ellipse',{cx:333,cy:90,rx:72,ry:45,fill:'#ddb0a7'}],
      ['path',{d:'M317 75l28 17 m-25-3l12 22',stroke:'#567768','stroke-width':6,fill:'none'}],
      ['circle',{cx:354,cy:104,r:15,fill:'#f4d6ca'}],['path',{d:'M334 114Q354 137 377 113',stroke:'#8b485c','stroke-width':4,fill:'none'}]],
    marks:[[260,22],[353,105],[374,118]]
  },
  Circulation: {
    shapes:[['path',{d:'M129 90Q260 10 391 90',stroke:'#ac554e','stroke-width':10,fill:'none'}],
      ['path',{d:'M391 90Q260 151 129 90',stroke:'#426b95','stroke-width':10,fill:'none'}],
      ['path',{d:'M130 119C60 74 110 49 130 78C157 49 197 80 130 119Z',fill:'#b4484e'}],
      ['path',{d:'M391 81l24 -10m-24 17l31 0m-31 7l24 10',stroke:'#846387','stroke-width':6,fill:'none'}]],
    marks:[[129,85],[246,49],[418,87],[249,118]]
  }
};
function atlas({mount}) {
  const choice=select(Object.keys(diagrams).map(item=>[item,item]));
  const figure=el('figure');
  const hide=button('Hide labels',()=>{
    const blank=figure.classList.toggle('sw-blank-diagram');
    hide.textContent=blank?'Show labels':'Hide labels';
    hide.setAttribute('aria-pressed',String(blank));
  },true);
  hide.setAttribute('aria-pressed','false');
  function show() {
    const names=diagrams[choice.value];
    const drawing=svg('svg',{viewBox:'0 0 520 145',role:'img','aria-label':choice.value+' schematic. Labels are also available in the answer list.'});
    const plot=choice.value==='Arousal';
    const shape=anatomy[choice.value];
    if(shape) drawing.append(...shape.shapes.map(([tag,attrs])=>svg(tag,attrs)));
    else drawing.append(svg('path',{d:plot?'M38 108 C122 104 148 16 254 23 S395 98 475 109':'M35 70 H485',stroke:'#34634d','stroke-width':4,fill:'none'}));
    const list=el('ol');
    names.forEach((name,i)=>{
      const [x,y]=shape?.marks[i] || [60+400*i/Math.max(1,names.length-1),plot?(i===1?26:105):70];
      const marker=svg('circle',{cx:x,cy:y,r:shape?9:10,fill:'#a15128'});
      const text=svg('text',{x,y:shape?y+4:plot?Math.min(135,y+24):103,'text-anchor':'middle',class:'sw-diagram-label',fill:shape?'#fff':'#20352e','font-size':13});
      text.textContent=shape?i+1:name;drawing.append(marker,text);list.append(el('li',name));
    });
    const caption=el('figcaption',choice.value+' revision schematic');
    figure.replaceChildren(drawing,caption,details('Check the labels',list));
  }
  choice.addEventListener('change',show);show();
  mount.append(label('Diagram',choice),hide,figure,link('Open theory lesson diagrams','../subjects/physical-education/learn.html'));
}
export const peTools={movement,levers,training,'pe-coursework':coursework,'pe-mock':mocks,atlas};
