import {CRATES,itemById} from './game-items.js';
import {readLocalGame,watchLocalGame,syncLocalRewards,passLocalCheckpoint,openLocalCrate,equipLocalItem,removeLocalEquipment,sellLocalGear} from './local-game.js?v=balanced';
let account,unsubscribe,change=()=>{};
let state={ready:false,error:'',wallet:null,checkpointsReady:false,checkpointError:'',passedCheckpoints:[]};
let localProgress;
export function gameState(){return state;}
function emit(){change({...state,wallet:state.wallet?{...state.wallet}:null,passedCheckpoints:[...state.passedCheckpoints]});}
export function stopGame(){unsubscribe?.();unsubscribe=null;account=null;state={ready:false,error:'',wallet:null,checkpointsReady:false,checkpointError:'',passedCheckpoints:[]};emit();}
function refreshLocalGame(uid) {
  Object.assign(state, readLocalGame(uid), {ready:true,checkpointsReady:true});
  emit();
}
async function localGameAction(task) {
  const uid=account.uid;
  const result=await task(uid);
  if (account?.uid===uid) refreshLocalGame(uid);
  return result;
}
export async function startGame(user,onChange,progress){stopGame();account=user;change=onChange;
  localProgress=progress;
  refreshLocalGame(user.uid);
  unsubscribe=watchLocalGame(user.uid,()=>refreshLocalGame(user.uid));
}
function requireReady(){if(!account)throw Error('Choose a local profile to save your game progress.');}
export async function awardProgress(){
  requireReady();
  return localGameAction(uid=>syncLocalRewards(uid,localProgress));
}
export async function awardCheckpoint(group,answers){requireReady();
  if(!Number.isInteger(group)||group<0||group>15)throw Error('Invalid checkpoint.');
  if(!Array.isArray(answers)||answers.length!==8||answers.some(a=>!Number.isInteger(a)||a<0||a>3))throw Error('Complete all eight checkpoint questions first.');
  return localGameAction(uid=>passLocalCheckpoint(uid,group,answers,localProgress));
}
export async function awardTeam(){
  return awardProgress();
}
export async function openCrate(crateId){
  requireReady();
  if(!CRATES.some(c=>c.id===crateId))throw Error('Unknown crate.');
  return localGameAction(uid=>openLocalCrate(uid,crateId));
}
export async function sellGear(id) {
  requireReady();
  return localGameAction(uid => sellLocalGear(uid, id));
}
export async function equipItem(id){requireReady();const item=itemById(id);if(!item)throw Error('Cosmetic not found.');
  return localGameAction(uid=>equipLocalItem(uid,id));
}
export async function removeEquipment(slot){requireReady();const allowed=['head','body','hands','legs','back','aura'];if(!allowed.includes(slot))return;
  return localGameAction(uid=>removeLocalEquipment(uid,slot));
}
