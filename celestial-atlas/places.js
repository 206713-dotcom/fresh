// Addresses for things inside a chapter, such as #solar/mars or #learn/moon.
import {BODY_MAP,WORLDS} from './astronomy-data.js';
import {COSMIC_OBJECTS,COSMIC_SCALES,FUTURE_STAGES} from './cosmic-data.js';
import {LAB_MAP} from './motion-data.js';
import {LESSON_MAP} from './learn-data.js';

// The Sun and the eight planets open in the planet viewer.
const PORTRAITS=new Set(WORLDS.slice(0,9).map(b=>b.id));
const slug=text=>text.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const SCALES=COSMIC_SCALES.map(s=>slug(s.name));
const ERAS=['today','brighter-sun','core-changes','red-giant','stellar-winds','white-dwarf','cooling-star'];

export function parsePlace(hash){
 let text=hash.replace(/^#/,'');
 try{text=decodeURIComponent(text);}catch{return {scene:'',part:''};}
 const [scene,...rest]=text.split('/');
 return {scene,part:rest.join('/')};
}
export function placeOf(scene,chapter){
 const now=chapter.read();
 switch(scene){
  case 'solar':return now.selectedBody||'';
  case 'universe':return now.selectedObject||SCALES[COSMIC_SCALES.findIndex(s=>s.id===now.scale)];
  case 'future':return ERAS[FUTURE_STAGES.findIndex(s=>s.title===now.stage)];
  case 'motion':return now.experiment;
  case 'learn':return now.lesson;
 }
 return '';
}
// Returns false for an address that names nothing, and leaves the chapter as it is.
export function openPlace(scene,chapter,part){
 if(scene==='solar'&&Object.hasOwn(BODY_MAP,part)){if(PORTRAITS.has(part))chapter.showGallery(part);else chapter.selectBody(part);return true;}
 if(scene==='universe'){
  const level=SCALES.indexOf(part);
  if(level>=0){chapter.setLevel(level);return true;}
  if(COSMIC_OBJECTS.some(o=>o.id===part)){chapter.select(part);return true;}
 }
 if(scene==='future'&&ERAS.includes(part)){chapter.jump(FUTURE_STAGES[ERAS.indexOf(part)].from);return true;}
 if(scene==='motion'&&Object.hasOwn(LAB_MAP,part)){chapter.select(part);return true;}
 if(scene==='learn'&&Object.hasOwn(LESSON_MAP,part)){chapter.select(part);return true;}
 return false;
}
