// One attempt per local profile, saved in this browser.
// Scores are a learning guide only; not an exam mark, grade or diagnosis.
import {TEST_VERSION, QUESTIONS, scoreAnswers, studyPlan} from './level-test-questions.js';
import {readLocal, mutateLocal, onLocalChange} from './local-preview.js';
let account=null, onUpdate=()=>{}, offTest=null;
const state={loading:false,attempt:null,error:''};
const report=()=>onUpdate({...state});
export const localTestKey = uid => 'level-test:' + uid;
export const levelDraftKey = uid => 'pyquest-level-test-draft-' + uid;
function refreshLocalTest(uid) {
  state.attempt=readLocal(localTestKey(uid), {}).attempt ?? null;
  state.loading=false;
  report();
}
export function levelTestState(){return state;}
export function stopLevelTest(){
  try{offTest?.();}catch(_){}
  offTest=null;account=null;onUpdate=()=>{};
  Object.assign(state,{loading:false,attempt:null,error:''});
}
export async function startLevelTest(user,change){
  stopLevelTest();account=user;onUpdate=change;
  refreshLocalTest(user.uid);
  offTest=onLocalChange(localTestKey(user.uid),()=>refreshLocalTest(user.uid));
}
export async function beginLevelTest(){
  if(!account)throw Error('Choose a local profile first.');
  const uid=account.uid;
  await mutateLocal(localTestKey(uid), {}, saved=>{
    saved.attempt ??= {version:TEST_VERSION,status:'started',startedAt:Date.now()};
  });
  if(account?.uid===uid)refreshLocalTest(uid);
}
export async function finishLevelTest(answers){
  if(!account)throw Error('Choose a local profile first.');
  const {scores,correct}=scoreAnswers(answers);
  const plan=studyPlan(scores);
  const uid=account.uid;
  await mutateLocal(localTestKey(uid), {}, saved=>{
    if(saved.attempt?.status==='completed')throw Error('This test was already submitted.');
    if(saved.attempt?.status!=='started' || saved.attempt.version!==TEST_VERSION)throw Error('Start the test first.');
    Object.assign(saved.attempt,{status:'completed',answers,correctCount:correct,scores,plan,completedAt:Date.now()});
  });
  try{localStorage.removeItem(levelDraftKey(uid));}catch(_){}
  if(account?.uid===uid)refreshLocalTest(uid);
  return {scores,correct,plan};
}
export function readDraft(uid){
  try{const draft=JSON.parse(localStorage.getItem(levelDraftKey(uid)));if(Array.isArray(draft)&&draft.length===QUESTIONS.length){return draft.map(x=>Number.isInteger(x)&&x>=0&&x<=3?x:null);}}catch(_){}
  return Array(QUESTIONS.length).fill(null);
}
export function writeDraft(uid,answers){
  try{localStorage.setItem(levelDraftKey(uid),JSON.stringify(answers));}catch(_){}
}
