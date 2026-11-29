import {mountBiology} from './src/index.js?v=balanced';
import {createRouter,createLessonReward} from './bridge.js?v=balanced';
const host=document.querySelector('#biology-section');
const loading=document.querySelector('#biology-loading');
try {
 // inside the new Fresh Biology site (subjects/biology/index.html) the site provides the navigation
const framed=document.documentElement.classList.contains('fresh-embed');
 const bio=mountBiology(host,{router:createRouter(window),localNavigation:!framed,localHeader:!framed,onLessonCompleted:createLessonReward(()=>window.FreshPoints),
   onPracticeCorrect: id => window.FreshPoints?.earn('Biology',3,'Correct practice answer','question:'+id),
   onCardRecalled: id => window.FreshPoints?.earn('Biology',2,'Flashcard recalled','flashcard:'+id)});
 loading?.remove();
 window.addEventListener('pagehide',e=>{if(!e.persisted)bio.unmount()});
} catch(error) {if(loading)loading.textContent='Biology could not load. Refresh or return to All subjects.';console.error(error);}
